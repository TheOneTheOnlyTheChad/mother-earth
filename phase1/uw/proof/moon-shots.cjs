// Stage 2.b — renders of the Moon proof (and released) page for review: widths 1280, 1000, 390; optional state.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..'), BASE = process.env.BASE || 'http://127.0.0.1:8896', HUB = 'https://mother-earth.chadoberholzer.workers.dev', O = process.argv[2];
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8'), R1B = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-moon-2026-06-R1.json'));
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); fs.mkdirSync(O, { recursive: true });
  for (const [mode, q] of [['proof', '?uw=proof&t=2026-06-10T12:00:00Z'], ['released', '?t=2026-06-10T12:00:00Z']]) for (const w of [1280, 1000, 390]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 1000 }, reducedMotion: 'reduce' });
    await ctx.route(/fonts\.googleapis/, r => r.abort()); await ctx.route(HUB + '/**', r => new URL(r.request().url()).pathname === '/catalogue/skycraft/craft-moon-2026-06-R1' ? r.fulfill({ status: 200, contentType: 'application/json', body: R1B }) : r.fulfill({ status: 404, body: '' }));
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto(BASE + '/moon.html' + q); await p.waitForTimeout(5000);
    if (process.env.STATE === 'height') { await p.evaluate(() => { document.getElementById('mg-lit').click(); }); await p.waitForTimeout(800); await p.evaluate(() => document.getElementById('mg-height').click()); await p.waitForTimeout(6000); }
    const sec = await p.$('#moon-globe'); await sec.screenshot({ path: `${O}/${mode}-${w}${process.env.STATE ? '-' + process.env.STATE : ''}.jpg`, type: 'jpeg', quality: 70 });
    const info = await p.evaluate(() => ({ ov: document.documentElement.scrollWidth - document.documentElement.clientWidth, gw: document.getElementById('mg-globe').getBoundingClientRect().width, cw: (document.querySelector('#mg-globe canvas') || {}).width }));
    console.log(mode, w, JSON.stringify(info), errs.slice(0, 2)); await ctx.close(); }
  await b.close(); })();
