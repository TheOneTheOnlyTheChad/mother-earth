const { chromium } = require('playwright'); const fs = require('fs');
const V = fs.readFileSync('./reviews/evidence/2026-12-11-signals-c4-rc-live-verify.js', 'utf8');
(async () => { const b = await chromium.launch(); const out = {};
for (const [name, tamper] of [['clean', null], ['tampered-module', 'signals-swelldir.js'], ['tampered-json', 'assets/signals/swelldir/ndbc41025-2026-10-18_24-DIR-R1.json'], ['tampered-manifest', 'reviews/evidence/2026-12-11-signals-c4-rc-manifest.json']]) {
  const p = await b.newPage(); if (tamper) await p.route(new RegExp(tamper.replace(/[.]/g, '\\.').replace(/\//g, '\\/')), async r => { const resp = await r.fetch(); const body = Buffer.from(await resp.body()); body[10] ^= 1; r.fulfill({ response: resp, body }); });
  await p.goto('http://127.0.0.1:8898/signals.html'); const rep = await p.evaluate(V.replace('"https://theonetheonlythechad.github.io/mother-earth/"', '"http://127.0.0.1:8898/"'));
  out[name] = { manifest_ok: rep.manifest_ok, checked: rep.checked, ok: rep.ok, bad: rep.bad.map(x => x.path) }; await p.close(); }
console.log(JSON.stringify(out, null, 1)); await b.close(); })();
