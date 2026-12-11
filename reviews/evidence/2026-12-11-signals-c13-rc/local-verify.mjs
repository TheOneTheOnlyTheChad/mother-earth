// Local run of the pinned verifier against a clean export (only SITE replaced), plus negative controls served by this runner. (C13 RC copy of the C8 RC runner: modes for the C13 module, the C13 manifest and signals.html (C8's page); the C8 data modes kept as controls on unchanged files.)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = process.argv[2], VER = process.argv[3], MODE = process.argv[4] || 'clean';
const srv = http.createServer((q, r) => { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname).slice(1); const f = path.join(ROOT, p);
  if (!fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); return r.end(); }
  let b = fs.readFileSync(f);
  if (MODE === 'flip-module' && p === 'signals-bandplan.js') { b = Buffer.from(b); b[1000] ^= 1; }
  if (MODE === 'flip-manifest' && p.endsWith('-rc-manifest.json') && p.includes('signals-c13-rc')) { b = Buffer.from(b); b[500] ^= 1; }
  if (MODE === 'missing-data' && p === 'assets/signals/soundscape/nrs11-20201115-hmd-day-r160.bin') { r.writeHead(404); return r.end(); }
  if (MODE === 'missing-module' && p === 'signals-bandplan.js') { r.writeHead(404); return r.end(); }
  if (MODE === 'flip-json' && p === 'assets/signals/soundscape/nrs11-20201115-hmd-clip-vs-day.json') { b = Buffer.from(b); b[200] ^= 1; }
  if (MODE === 'old-page' && p === 'signals.html') { b = fs.readFileSync(process.env.OLD_PAGE); }
  if (MODE === 'missing-image' && p.endsWith('.webp') && p.includes('ionosphere')) { r.writeHead(404); return r.end(); }
  r.writeHead(200); r.end(b); });
srv.listen(0, '127.0.0.1', async () => { const site = `http://127.0.0.1:${srv.address().port}/`;
  let src = fs.readFileSync(VER, 'utf8'); const n = (src.match(/const SITE = "https:\/\/theonetheonlythechad\.github\.io\/mother-earth\/"/g) || []).length;
  if (n !== 1) { console.log('SITE constant not found once'); process.exit(2); }
  src = src.replace('const SITE = "https://theonetheonlythechad.github.io/mother-earth/"', `const SITE = "${site}"`);
  const log = console.log; console.log = () => {}; const rep = await eval(src); console.log = log;
  console.log(JSON.stringify({ mode: MODE, at_utc: new Date().toISOString(), manifest_ok: rep.manifest_ok, checked: rep.checked, ok: rep.ok, bad: rep.bad.map(b => b.path) }));
  srv.close(); });
