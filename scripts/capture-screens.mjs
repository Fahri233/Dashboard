import http from 'http';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const distDir = path.resolve('dist');
const artifactDir = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\d0b48374-d959-4d04-83c3-5cd0b872390f';

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  let urlPath = req.url.split('?')[0];
  let filePath = path.join(distDir, urlPath);

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(distDir, 'index.html');
  }

  const ext = path.extname(filePath);
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  try {
    const content = fs.readFileSync(filePath);
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  } catch (err) {
    res.writeHead(500);
    res.end('Error loading file');
  }
});

const PORT = 4173;
server.listen(PORT, async () => {
  console.log(`Server listening on port ${PORT}`);

  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

  // 1. Capture Dashboard Light
  const lightOut = path.join(artifactDir, 'after-dashboard-light.png');
  const cmdLight = `"${chromePath}" --headless=new --window-size=1440,920 --virtual-time-budget=3000 --screenshot="${lightOut}" http://localhost:${PORT}/`;
  try {
    execSync(cmdLight);
    console.log('Saved:', lightOut);
  } catch (e) {
    console.error('Error light:', e.message);
  }

  // To capture dark mode, we can create a temporary index-dark.html that adds class="dark" to <html>
  const origHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  const darkHtml = origHtml.replace('<html lang="id">', '<html lang="id" class="dark">').replace('<html lang="en">', '<html lang="en" class="dark">').replace('<html>', '<html class="dark">');
  fs.writeFileSync(path.join(distDir, 'dark.html'), darkHtml);

  // 2. Capture Dashboard Dark
  const darkOut = path.join(artifactDir, 'after-dashboard-dark.png');
  const cmdDark = `"${chromePath}" --headless=new --window-size=1440,920 --virtual-time-budget=3000 --screenshot="${darkOut}" http://localhost:${PORT}/dark.html`;
  try {
    execSync(cmdDark);
    console.log('Saved:', darkOut);
  } catch (e) {
    console.error('Error dark:', e.message);
  }

  // 3. Clean up temporary dark.html
  if (fs.existsSync(path.join(distDir, 'dark.html'))) {
    fs.unlinkSync(path.join(distDir, 'dark.html'));
  }

  server.close(() => {
    console.log('Server stopped.');
    process.exit(0);
  });
});
