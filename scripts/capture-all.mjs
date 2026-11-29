import http from 'http';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const distDir = path.resolve('dist');
const artifactDir = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\d0b48374-d959-4d04-83c3-5cd0b872390f';

const origHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

// Light mode HTML: ensures light theme
const lightHtml = origHtml.replace(
  '<head>',
  '<head><script>localStorage.setItem("k3_theme", "light"); document.documentElement.classList.remove("dark");</script>'
);
fs.writeFileSync(path.join(distDir, 'light.html'), lightHtml);

// Dark mode HTML: ensures dark theme
const darkHtml = origHtml.replace(
  '<head>',
  '<head><script>localStorage.setItem("k3_theme", "dark"); document.documentElement.classList.add("dark");</script>'
);
fs.writeFileSync(path.join(distDir, 'dark.html'), darkHtml);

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

  // Map theme pages
  let filePath;
  if (urlPath === '/dark' || urlPath.startsWith('/dark/')) {
    filePath = path.join(distDir, 'dark.html');
  } else if (urlPath === '/light' || urlPath.startsWith('/light/')) {
    filePath = path.join(distDir, 'light.html');
  } else {
    filePath = path.join(distDir, urlPath);
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      filePath = path.join(distDir, 'light.html');
    }
  }

  const ext = path.extname(filePath);
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  try {
    const content = fs.readFileSync(filePath);
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  } catch (err) {
    res.writeHead(500);
    res.end('Error');
  }
});

const PORT = 4173;
server.listen(PORT, async () => {
  console.log(`Server started on http://localhost:${PORT}`);

  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

  const targets = [
    {
      url: `http://localhost:${PORT}/light`,
      out: path.join(artifactDir, 'after-dashboard-light.png'),
      name: 'Dashboard Light'
    },
    {
      url: `http://localhost:${PORT}/dark`,
      out: path.join(artifactDir, 'after-dashboard-dark.png'),
      name: 'Dashboard Dark'
    },
    {
      url: `http://localhost:${PORT}/dark/pengolahan`,
      out: path.join(artifactDir, 'after-pengolahan-dark.png'),
      name: 'Pengolahan Data Dark'
    },
    {
      url: `http://localhost:${PORT}/dark/database`,
      out: path.join(artifactDir, 'after-database-dark.png'),
      name: 'Database CRUD Dark'
    }
  ];

  for (const t of targets) {
    console.log(`Capturing ${t.name}...`);
    // cmd.exe /c with virtual time budget for animations
    const cmd = `cmd.exe /c ""${chromePath}" --headless --no-sandbox --disable-gpu --window-size=1440,920 --virtual-time-budget=2000 --screenshot="${t.out}" "${t.url}""`;
    try {
      execSync(cmd, { stdio: 'inherit' });
      console.log(`✓ Saved ${t.out}`);
    } catch (err) {
      console.error(`Failed ${t.name}:`, err.message);
    }
  }

  // Cleanup temporary html files
  if (fs.existsSync(path.join(distDir, 'light.html'))) fs.unlinkSync(path.join(distDir, 'light.html'));
  if (fs.existsSync(path.join(distDir, 'dark.html'))) fs.unlinkSync(path.join(distDir, 'dark.html'));

  server.close(() => {
    console.log('All captures done.');
    process.exit(0);
  });
});
