/* C7 preview screenshots (13 Dec 2026): NODE_PATH=/opt/npm-tools/node_modules node reviews/evidence/2026-12-13-signals-c7-preview/capture-screenshots.cjs [base] */
const { chromium } = require('playwright'); const path = require('path'); const BASE = process.argv[2] || 'http://127.0.0.1:8899', OUT = __dirname;
(async () => { const br = await chromium.launch();
  const shot = async (p, name, id) => { await p.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'start' }), id); await p.evaluate(() => scrollBy(0, -70)); await p.screenshot({ path: path.join(OUT, name), type: 'jpeg', quality: 80 }); };
  const p = await br.newPage({ viewport: { width: 1400, height: 1000 } }); await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis/, r => r.abort());
  await p.goto(BASE + '/signals.html#em'); await p.click('#em-open'); await p.waitForFunction(() => window.__sgLandsatState && window.__sgLandsatState.state === 'ready');
  await p.click('#s2-open'); await p.waitForFunction(() => window.__sgS2pairState && window.__sgS2pairState.state === 'ready', null, { timeout: 25000 });
  await p.click('.em-pl[data-i="5"]'); await p.click('#s2-bt'); await p.waitForTimeout(300); await shot(p, 'desktop-1400-natural-boundary.jpg', 'em-fig');
  await shot(p, 'desktop-1400-readout-note.jpg', 's2-vt');
  await p.click('.em-vb[data-v="swir"]'); await p.waitForFunction(() => window.__sgS2pairState.view === 'swir', null, { timeout: 25000 }); await p.waitForTimeout(300); await shot(p, 'desktop-1400-swir.jpg', 'em-fig');
  await p.click('.em-vb[data-v="thermal"]'); await p.waitForFunction(() => window.__sgS2pairState.view === 'natural', null, { timeout: 25000 }); await p.waitForTimeout(300); await shot(p, 'desktop-1400-thermal-fallback.jpg', 's2-h');
  const q = await br.newPage({ viewport: { width: 390, height: 844 } }); await q.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis/, r => r.abort());
  await q.goto(BASE + '/signals.html#em'); await q.click('#em-open'); await q.waitForFunction(() => window.__sgLandsatState && window.__sgLandsatState.state === 'ready');
  await shot(q, 'narrow-390-button-ready.jpg', 's2-open');
  await q.click('#s2-open'); await q.waitForFunction(() => window.__sgS2pairState && window.__sgS2pairState.state === 'ready', null, { timeout: 25000 }); await shot(q, 'narrow-390-panel.jpg', 's2-h');
  await br.close(); })();
