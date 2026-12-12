// Runs the pinned C5 verifier unchanged (only SITE pointed at a local server of a clean export of the candidate) and four tamper controls.
const { chromium } = require('playwright'); const fs = require('fs');
const V = fs.readFileSync(process.argv[2], 'utf8'), PORT = process.argv[3] || '8895';
(async () => { const b = await chromium.launch(); const out = {};
for (const [name, tamper] of [['clean', null], ['tampered-module', 'signals-seismic-compare.js'], ['tampered-mbar-envelope', 'assets/signals/seismic/mbar-bhz-20230206T0115-vel-minmax-1s-R1.f32'], ['tampered-compare-json', 'assets/signals/seismic/mbar-bhz-20230206T0115-compare-R1.json'], ['tampered-manifest', 'reviews/evidence/2026-12-12-signals-c5-rc-manifest.json']]) {
  const p = await b.newPage(); await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev/, r => r.abort());
  if (tamper) await p.route(new RegExp(tamper.replace(/[.]/g, '\\.').replace(/\//g, '\\/') + '(\\?|$)'), async r => { const resp = await r.fetch(); const body = Buffer.from(await resp.body()); body[10] ^= 1; r.fulfill({ response: resp, body }); });
  await p.goto(`http://127.0.0.1:${PORT}/signals.html`); const rep = await p.evaluate(V.replace('"https://theonetheonlythechad.github.io/mother-earth/"', `"http://127.0.0.1:${PORT}/"`));
  out[name] = { manifest_ok: rep.manifest_ok, checked: rep.checked, ok: rep.ok, bad: rep.bad.map(x => x.path) }; await p.close(); }
console.log(JSON.stringify(out, null, 1)); await b.close(); })();
