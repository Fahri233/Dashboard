import http from 'http';
import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';

const distDir = path.resolve('dist');
const artifactDir = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\d0b48374-d959-4d04-83c3-5cd0b872390f';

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
    filePath = path.join(distDir, 'index.html');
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

server.listen(4173, () => {
  const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const out1 = path.join(artifactDir, 'after-dashboard-light.png');

  // Run chrome with screenshot
  const cmd = `"${chrome}" --headless --no-sandbox --disable-gpu --window-size=1440,920 --screenshot="${out1}" http://localhost:4173/`;

  // Wait 1.5s for initial load then run
  setTimeout(() => {
    exec(cmd, (err, stdout, stderr) => {
      console.log('Light shot captured:', out1);
      server.close(() => process.exit(0));
    });
  }, 1500);
});
