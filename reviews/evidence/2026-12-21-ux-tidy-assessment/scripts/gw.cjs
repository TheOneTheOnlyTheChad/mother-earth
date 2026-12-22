const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
 for (const js of [true, false]) for (const q of ['?design=full', '']) for (const [w,h] of [[390,844],[1440,900]]) {
  if (!js && q) continue;
  const ctx = await b.newContext({ viewport: { width: w, height: h }, javaScriptEnabled: js }); await ctx.route(/fonts\.googleapis|unpkg|workers\.dev/, r => r.abort());
  const p = await ctx.newPage(); await p.goto('http://127.0.0.1:8899/signals.html' + q + '#gw', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1500);
  const m = await p.evaluate(() => { const d = document.getElementById('gw-summary'); const hgt = () => Math.round(d.getBoundingClientRect().height); const open = hgt(); d.open = false; const closed = hgt(); d.open = true; const sub = document.querySelector('.st-subject:not([hidden])'); return { tiles: document.body.className, visible: d.getClientRects().length > 0, open, closed, rows: d.querySelectorAll('tbody tr').length, inViewerSubject: !!(sub && sub.contains(d)) }; });
  console.log(js ? 'js' : 'nojs', q || 'default', w, JSON.stringify(m)); await ctx.close(); }
 await b.close(); })();
