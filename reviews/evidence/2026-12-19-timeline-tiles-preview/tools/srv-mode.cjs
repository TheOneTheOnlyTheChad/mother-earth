// node srv-mode.cjs ROOT PORT [full]: static server; "full" serves timeline.html with the host bootstrap returning at once (= ?design=full)
const { serve } = require('./serve.cjs'); const fs = require('fs'), path = require('path');
const [ROOT, PORT, mode] = process.argv.slice(2);
serve(path.resolve(ROOT), +PORT, { override: (u, r) => { if (mode !== 'full' || u !== '/timeline.html') return false;
  let h = fs.readFileSync(path.join(ROOT, 'timeline.html'), 'utf8'); const a = "(()=>{if(/(^|&)design=full(&|$)/.test(location.search.slice(1)))return;";
  if (!h.includes(a)) { r.writeHead(500); r.end('bootstrap not found'); return true; }
  h = h.replace(a, '(()=>{if(true)return;'); r.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }); r.end(h); return true; } });
