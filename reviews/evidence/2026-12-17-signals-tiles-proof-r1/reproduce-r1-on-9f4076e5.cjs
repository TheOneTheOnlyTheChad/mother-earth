/* Reproduces GPT's D-1 review R1 on the reviewed head 9f4076e5 and runs the same injection on the patched head.
 *   NODE_PATH=/opt/npm-tools/node_modules node reviews/evidence/2026-12-17-signals-tiles-proof-r1/reproduce-r1-on-9f4076e5.cjs [base-url] [patched-ref]
 * A throw is injected immediately before `viewer.append(diag)` (after the sections moved and the originals were hidden),
 * and the HTML's host pin is re-pinned to the injected copy. No repository file is edited. */
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const crypto = require('crypto'), path = require('path');
const BASE = (process.argv[2] || 'http://127.0.0.1:8766').replace(/\/$/, ''), ROOT = path.join(__dirname, '../../..'), NEW = process.argv[3] || 'HEAD';
const sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const show = (ref, f) => execSync(`git -C ${ROOT} show ${ref}:${f}`, { maxBuffer: 1 << 26 }).toString();
(async () => {
  const b = await chromium.launch(); const out = {};
  for (const ref of ['9f4076e5af4fb05d8f27f8cf4b14881784b5b252', NEW]) {
    const js0 = show(ref, 'signals-tiles.js'), html0 = show(ref, 'signals.html');
    const find = '  viewer.append(diag);'; if (!js0.includes(find)) throw new Error('injection point missing in ' + ref);
    const js = js0.replace(find, "  throw new Error('injected');\n" + find), html = html0.replace(sri(js0), sri(js));
    const ctx = await b.newContext(); const p = await ctx.newPage(); await p.route(/fonts\.g/, r => r.abort());
    await p.route(/signals-tiles\.js/, r => r.fulfill({ contentType: 'application/javascript', body: js }));
    await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: html }));
    await p.goto(BASE + '/signals.html?design=tiles'); await p.waitForTimeout(600);
    out[ref] = await p.evaluate(() => ({ banner: (document.querySelector('.st-banner') || {}).textContent || '',
      visibleSections: [...document.querySelectorAll('#sg-main > section')].filter(s => !s.hidden).length,
      hostedInDocument: ['em', 'sound', 'gw'].filter(id => document.getElementById(id)), viewerInDocument: !!document.getElementById('st-viewer') }));
    await ctx.close();
  }
  await b.close(); console.log(JSON.stringify(out, null, 1));
})();
