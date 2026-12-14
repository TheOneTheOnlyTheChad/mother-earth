// Stage 2.a pin fault in the browser: serve signals-gw.js with one byte changed → the loader must refuse it (SRI) and say so.
const { chromium } = require('playwright'); const fs = require('fs'); const BASE = process.env.BASE || 'http://127.0.0.1:8899';
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  await p.route(/signals-gw\.js/, async r => { const res = await r.fetch(); const body = (await res.text()) + ' '; await r.fulfill({ response: res, body }); });
  await p.goto(BASE + '/signals.html?uw=proof#gw'); await p.waitForTimeout(500); await p.click('#gw-open'); await p.waitForTimeout(1500);
  const r = await p.evaluate(() => ({ module: !!window.__sgGw, status: document.getElementById('gw-status').textContent, button: document.getElementById('gw-open').textContent }));
  const out = { case: 'signals-gw.js served with one extra byte', result: r, pass: !r.module && /did not match its fingerprint/.test(r.status) };
  fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1)); console.log(JSON.stringify(out)); await b.close(); process.exit(out.pass ? 0 : 1); })();
