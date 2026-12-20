/* Tides viewer RC (copied unchanged from the Timeline tiles RC tool, reviews/evidence/2026-12-19-timeline-tiles-rc/verifier_local_run.cjs, apart from this line): run the pinned live verifier, unchanged except its SITE constant, against a local HTTP server of a clean export of the
 * served candidate; then tamper each changed or added served path (and the manifest) one at a time and require exactly that path to
 * fail (the manifest tamper must give manifest_ok false). Usage:
 *   node verifier_local_run.cjs <export dir> <verifier.js> <port> <changed path>...   (Playwright via NODE_PATH)
 * Writes the summary JSON to stdout. Every tampered file is restored byte for byte before the next control. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const [EXP, VER, PORT, ...PATHS] = process.argv.slice(2);
const types = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json' };
const srv = http.createServer((q, r) => {
  const p = path.join(EXP, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (!p.startsWith(EXP) || !fs.existsSync(p) || !fs.statSync(p).isFile()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(fs.readFileSync(p));
}).listen(+PORT, '127.0.0.1');
const src = fs.readFileSync(VER, 'utf8');
const SITE_RE = /const SITE = "https:\/\/theonetheonlythechad\.github\.io\/mother-earth\/"/;
if (!SITE_RE.test(src)) { console.error('SITE constant not found'); process.exit(2); }
const local = src.replace(SITE_RE, `const SITE = "http://127.0.0.1:${PORT}/"`);
(async () => {
  const b = await chromium.launch(); const pg = await (await b.newContext()).newPage();
  await pg.goto(`http://127.0.0.1:${PORT}/sources.html`);
  const runV = async () => { const r = await pg.evaluate(local); return { manifest_ok: r.manifest_ok, checked: r.checked, ok: r.ok, bad: r.bad.map(x => x.path) }; };
  const out = { normal: await runV() };
  const man = (src.match(/MANIFEST = "([^"]+)"/) || [])[1];
  for (const p of [...PATHS, man]) {
    const f = path.join(EXP, p), orig = fs.readFileSync(f);
    fs.writeFileSync(f, Buffer.concat([orig, Buffer.from(' ')]));
    try { out['tamper ' + p] = await runV(); } finally { fs.writeFileSync(f, orig); }
  }
  out.after_restore = await runV();
  await b.close(); srv.close();
  console.log(JSON.stringify(out, null, 1));
})();
