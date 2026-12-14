// Stage 2.b — globe library unavailable (unpkg blocked): the proof shows the same page controls as the released page, apart from the
// four section-bar buttons and the proof banner's link back to the released page, and its groups hide with the globe controls (no globe button reachable without a globe).
//   BASE=http://127.0.0.1:8896 node moon-globe-fail.cjs OUT.json
const { chromium } = require('playwright'); const fs = require('fs'); const BASE = process.env.BASE || 'http://127.0.0.1:8896';
(async () => { const b = await chromium.launch(); const got = {};
  for (const [k, q] of [['released', ''], ['proof', '?uw=proof']]) { const c = await b.newContext({ viewport: { width: 1280, height: 800 } });
    await c.route(/fonts\.googleapis|unpkg|workers\.dev|earthdata/, r => r.abort()); const p = await c.newPage(); await p.goto(BASE + '/moon.html' + q); await p.waitForTimeout(2500);
    got[k] = await p.evaluate(() => ({ unavailable: /unavailable/.test(document.getElementById('craft-main').innerText), ctl: [...document.querySelectorAll('#craft-main button, #craft-main input, #craft-main a[href]')].filter(e => e.checkVisibility() && !e.closest('.uwm-bar, .uwm-banner')).map(e => e.id || e.textContent.trim().slice(0, 30)) })); await c.close(); }
  const same = got.released.unavailable && got.proof.unavailable && JSON.stringify(got.released.ctl) === JSON.stringify(got.proof.ctl);
  fs.writeFileSync(process.argv[2], JSON.stringify({ result: same ? 'PASS' : 'FAIL', ...got }, null, 1)); console.log('globe-fail', same ? 'PASS' : 'FAIL', JSON.stringify(got)); await b.close(); process.exit(same ? 0 : 1); })();
