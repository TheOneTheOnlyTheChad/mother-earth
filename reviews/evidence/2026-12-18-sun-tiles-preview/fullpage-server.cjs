// Serves the repo tree; sun.html with the viewer bootstrap removed (= what ?design=full runs). For the released Sun suites (A11).
const http = require('http'), fs = require('fs'), path = require('path'), ROOT = '/home/claude/mother-earth';
const T = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };
http.createServer((q, r) => { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname); const f = path.join(ROOT, u === '/' ? 'index.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  let b = fs.readFileSync(f); if (u === '/sun.html') { const s = b.toString().replace(/<script>\/\* Sun viewer \(tiles host\)[\s\S]*?<\/script>\n/, ''); if (s.length === b.length) throw new Error('bootstrap not found'); b = Buffer.from(s); }
  r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(b); }).listen(+(process.env.PORT||8902), '127.0.0.1');
