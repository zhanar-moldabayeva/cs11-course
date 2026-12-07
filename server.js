// Local development server: serves the static files and /api/course the same way Vercel does.
// Run: npm run dev  (reads .env; without Upstash variables, data is saved to ./.data/course.json)
import http from 'node:http';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import course from './api/course.js';

const PORT = Number(process.env.PORT) || 3000;
const ROOT = process.cwd();
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg' };

function wrapRes(res) {
  res.status = (c) => { res.statusCode = c; return res; };
  res.json = (o) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(o)); return res; };
  return res;
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (url.pathname === '/api/course') {
    req.query = Object.fromEntries(url.searchParams);
    let raw = '';
    for await (const chunk of req) { raw += chunk; if (raw.length > 5e6) { res.statusCode = 413; return res.end(); } }
    try { req.body = raw ? JSON.parse(raw) : undefined; } catch { req.body = undefined; }
    return course(req, wrapRes(res));
  }
  let p = decodeURIComponent(url.pathname);
  if (p === '/') p = '/index.html';
  const file = path.normalize(path.join(ROOT, p));
  if (!file.startsWith(ROOT) || /[\\/]\.|[\\/](api|lib|scripts)[\\/]/.test(file.slice(ROOT.length))) { res.statusCode = 404; return res.end('Not found'); }
  try {
    const data = await fs.readFile(file);
    res.setHeader('Content-Type', TYPES[path.extname(file)] || 'application/octet-stream');
    res.end(data);
  } catch { res.statusCode = 404; res.end('Not found'); }
}).listen(PORT, () => console.log(`CS 11 course running at http://localhost:${PORT}`));
