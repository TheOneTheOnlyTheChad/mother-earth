const { chromium } = require('playwright'); const E = process.argv[2];
(async () => { const b = await chromium.launch(); for (const w of [1280, 390]) { const p = await b.newPage({ viewport: { width: w, height: 900 } });
 await p.route(/fonts\.g/, r => r.abort()); await p.goto('http://127.0.0.1:8899/signals.html');
 await p.addStyleTag({ content: '.top{position:static!important}' });   // evidence only: keep the sticky header out of element shots
 await p.locator('#solar').screenshot({ path: `${E}/solar-before-open-${w}.png` });
 await p.click('#sx-open'); await p.waitForFunction(() => window.__sgSolarState && window.__sgSolarState.state === 'ready');
 await p.locator('#solar').screenshot({ path: `${E}/solar-open-${w}.png` }); console.log('shot', w); await p.close(); } await b.close(); })();
