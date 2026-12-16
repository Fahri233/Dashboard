import crypto from 'crypto';

const SESSION_COOKIE = 'sigap_k3_session';
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function getAuthSecret(): string {
  return process.env.AUTH_SECRET || 'sigap-k3-hmac-secret-tegalrejo-2026';
}

function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || 'sigap-k3-2026';
}

function parseCookies(cookieHeader?: string): Record<string, string> {
  if (!cookieHeader) return {};
  const result: Record<string, string> = {};
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const key = part.slice(0, idx).trim();
      const val = part.slice(idx + 1).trim();
      result[key] = decodeURIComponent(val);
    }
  }
  return result;
}

function signToken(payload: { role: string; exp: number }): string {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getAuthSecret())
    .update(data)
    .digest('base64url');
  return `${data}.${sig}`;
}

export function verifySessionToken(token?: string): { role: 'admin' } | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [data, sig] = parts;

  const expectedSig = crypto
    .createHmac('sha256', getAuthSecret())
    .update(data)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now()) {
      return { role: 'admin' };
    }
  } catch {
    return null;
  }
  return null;
}

function isSecureRequest(req: any): boolean {
  return req.headers?.['x-forwarded-proto'] === 'https' || process.env.NODE_ENV === 'production';
}

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'GET') {
    const cookies = parseCookies(req.headers?.cookie);
    const session = verifySessionToken(cookies[SESSION_COOKIE]);
    if (session) {
      return res.status(200).json({ authenticated: true, role: 'admin' });
    }
    return res.status(200).json({ authenticated: false, role: 'viewer' });
  }

  if (req.method === 'DELETE') {
    const secureFlag = isSecureRequest(req) ? '; Secure' : '';
    res.setHeader(
      'Set-Cookie',
      `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secureFlag}`
    );
    return res.status(200).json({ authenticated: false, role: 'viewer' });
  }

  if (req.method === 'POST') {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    if (body.action === 'logout') {
      const secureFlag = isSecureRequest(req) ? '; Secure' : '';
      res.setHeader(
        'Set-Cookie',
        `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secureFlag}`
      );
      return res.status(200).json({ authenticated: false, role: 'viewer' });
    }

    const inputPassword = String(body.password || '');
    const expectedHash = crypto.createHash('sha256').update(getAdminPassword()).digest();
    const inputHash = crypto.createHash('sha256').update(inputPassword).digest();

    if (!inputPassword || !crypto.timingSafeEqual(inputHash, expectedHash)) {
      return res.status(401).json({ error: 'Sandi Admin tidak sesuai.' });
    }

    const token = signToken({
      role: 'admin',
      exp: Date.now() + SESSION_MAX_AGE * 1000
    });
    const secureFlag = isSecureRequest(req) ? '; Secure' : '';
    res.setHeader(
      'Set-Cookie',
      `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_MAX_AGE}${secureFlag}`
    );
    return res.status(200).json({ authenticated: true, role: 'admin' });
  }

  return res.status(405).json({ error: 'Method tidak diizinkan' });
}
