const { chromium } = require('playwright');
const OUT = '/home/claude/mother-earth/reviews/evidence/2026-12-03-signals-landsat-ui-preview/';
(async () => {
  const b = await chromium.launch();
  async function go(w, failOverlay) {
    const ctx = await b.newContext({ viewport: { width: w, height: 1000 } }); const p = await ctx.newPage();
    await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis/, r => r.abort());
    if (failOverlay) await p.route(/aerosol-high-60m\.png/, r => r.fulfill({ status: 404, body: '' }));
    await p.goto('http://127.0.0.1:8899/signals.html#em'); await p.click('#em-open');
    await p.waitForFunction(() => window.__sgLandsatState && window.__sgLandsatState.vstate && window.__sgLandsatState.vstate !== 'loading', null, { timeout: 30000 });
    return { p, ctx };
  }
  { const { p, ctx } = await go(1280);
    for (const v of ['natural', 'nir', 'swir', 'thermal']) {
      await p.click(`.em-vb[data-v="${v}"]`); await p.waitForFunction(v => window.__sgLandsatState.view === v && window.__sgLandsatState.vstate === 'ready', v, { timeout: 30000 });
      await p.waitForTimeout(800); await (await p.$('#em')).screenshot({ path: OUT + `desktop-1280-${v}.png` }); }
    await ctx.close(); }
  { const { p, ctx } = await go(360); await p.waitForTimeout(800); await (await p.$('#em')).screenshot({ path: OUT + 'narrow-360-natural.png' }); await ctx.close(); }
  { const { p, ctx } = await go(1280, true); await p.waitForTimeout(800); await (await p.$('#em')).screenshot({ path: OUT + 'overlay-failed-withheld.png' });
    console.log(JSON.stringify(await p.evaluate(() => ({ ov: window.__sgLandsatState.ov, vs: document.getElementById('em-vs').textContent }))));
    await ctx.close(); }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
