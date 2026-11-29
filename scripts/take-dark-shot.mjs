import http from 'http';
import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';

const distDir = path.resolve('dist');
const artifactDir = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\d0b48374-d959-4d04-83c3-5cd0b872390f';

const origHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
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
  '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  let urlPath = req.url.split('?')[0];
  let filePath = path.join(distDir, urlPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(distDir, 'dark.html');
  }

  const ext = path.extname(filePath);
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  try {
    const content = fs.readFileSync(filePath);
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  } catch (err) {
    res.writeHead(404);
    res.end();
  }
});

server.listen(4174, () => {
  const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const outDark = path.join(artifactDir, 'after-dashboard-dark.png');

  const cmd = `"${chrome}" --headless --no-sandbox --disable-gpu --window-size=1440,920 --screenshot="${outDark}" http://localhost:4174/dark.html`;

  setTimeout(() => {
    exec(cmd, (err, stdout, stderr) => {
      console.log('Dark shot captured:', outDark);
      if (fs.existsSync(path.join(distDir, 'dark.html'))) {
        fs.unlinkSync(path.join(distDir, 'dark.html'));
      }
      server.close(() => process.exit(0));
    });
  }, 1500);
});
