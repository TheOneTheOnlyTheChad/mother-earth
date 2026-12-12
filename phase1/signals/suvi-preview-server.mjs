// Local test server for the C1 private preview: the repository, plus the PRIVATE SUVI outputs mounted at
// assets/signals/suvi/ from a directory outside the repository (never committed).
//   node phase1/signals/suvi-preview-server.mjs <private dir> [port=8898]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import url from 'node:url';
const ROOT = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '..', '..');
const PRIV = path.resolve(process.argv[2] || ''), PORT = +(process.argv[3] || 8898), PFX = '/assets/signals/suvi/';
if (!process.argv[2] || PRIV.startsWith(ROOT + path.sep)) { console.error('need a private directory outside the repository'); process.exit(2); }
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mjs': 'text/javascript' };
http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const base = p.startsWith(PFX) ? PRIV : ROOT, rel = p.startsWith(PFX) ? p.slice(PFX.length) : (p === '/' ? 'index.html' : p.slice(1));
  const f = path.resolve(base, rel);
  if (!f.startsWith(base + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('not found'); }
  const b = fs.readFileSync(f);
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'content-length': b.length, 'cache-control': 'no-store' });
  res.end(b);
}).listen(PORT, '127.0.0.1', () => console.log(`preview on http://127.0.0.1:${PORT}`));
