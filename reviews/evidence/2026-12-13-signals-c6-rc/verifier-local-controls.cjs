// Runs the pinned C6 verifier unchanged (only SITE pointed at a local server of a clean export of the candidate) and tamper controls.
//   NODE_PATH=/opt/npm-tools/node_modules node verifier-local-controls.cjs <verifier.js> [port]
const { chromium } = require('playwright'); const fs = require('fs');
const V = fs.readFileSync(process.argv[2], 'utf8'), PORT = process.argv[3] || '8895';
const CASES = [['clean', null], ['tampered-module', 'signals-seismic-modes.js'], ['tampered-spectra', 'assets/signals/seismic-modes/sur-lhz-20110311T1200-modes-spectra-f32-R1.bin'],
  ['tampered-envelope', 'assets/signals/seismic-modes/sur-lhz-20110311T1200-acc-minmax-10min-R1.f32'], ['tampered-results-json', 'assets/signals/seismic-modes/sur-lhz-20110311T1200-modes-R1.json'],
  ['tampered-source-json', 'assets/signals/seismic-modes/SOURCE.json'], ['tampered-page', 'signals.html'], ['tampered-sources', 'sources.html'], ['tampered-manifest', 'reviews/evidence/2026-12-13-signals-c6-rc-manifest.json']];
(async () => { const b = await chromium.launch(); const out = {};
  for (const [name, tamper] of CASES) {
    const p = await b.newPage(); await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis/, r => r.abort());
    if (tamper) await p.route(new RegExp(tamper.replace(/[.]/g, '\\.').replace(/\//g, '\\/') + '(\\?|$)'), async r => { const resp = await r.fetch(); const body = Buffer.from(await resp.body()); body[10] ^= 1; r.fulfill({ status: 200, body, headers: resp.headers() }); });
    await p.goto(`http://127.0.0.1:${PORT}/signals.html`);
    const rep = await p.evaluate(V.replace('"https://theonetheonlythechad.github.io/mother-earth/"', `"http://127.0.0.1:${PORT}/"`));
    out[name] = { manifest_ok: rep.manifest_ok, checked: rep.checked, ok: rep.ok, bad: (rep.bad || []).map(x => x.path) }; await p.close(); }
  console.log(JSON.stringify(out, null, 1)); await b.close(); })();
