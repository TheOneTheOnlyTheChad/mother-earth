/* Diagnostics only, no pass or fail: how much of the phone globe do labels cover (GPT's final review, R1, 30 Dec 2026)?
 * Uses mobile-pass.test.cjs's own setup and its own measure, unchanged, at more heights; then logs every rectangle and adds what that measure leaves out:
 * the Layers button and the bare hint. "Zero" in either column means zero of the boxes it counts.
 *   serve a checkout on 127.0.0.1:8899, then   NODE_PATH=…  node phase1/nightsky-nav/coverage.cjs */
const fs = require('fs'), path = require('path'), f = path.join(__dirname, '../mobile-pass.test.cjs'), s = fs.readFileSync(f, 'utf8'), at = s.indexOf('  // ---------- portrait phones: measurements'); if (at < 0) throw new Error('mobile-pass has changed');
const extra = `
  const M2 = page => page.evaluate(() => { const g = document.getElementById('globe').getBoundingClientRect(), alt = ME.cameraAt().altitude, cx = g.x + g.width / 2, cy = g.y + g.height / 2, R = (g.height / 2) / Math.tan(25 * Math.PI / 180) / Math.sqrt((1 + alt) ** 2 - 1);
    const seen = e => e && !e.hidden && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden' && e.getBoundingClientRect().width, boxes = ['legend', 'imgdate', 'key-btn', 'layers-btn', 'bare-hint'].map(i => document.getElementById(i)).concat([...document.getElementById('persist').children]).filter(seen).map(e => { const b = e.getBoundingClientRect(); return [e.id, b.x, b.y, b.width, b.height]; });
    const cover = B => { let n = 0, c = 0; for (let x = g.x; x < g.right; x += 2) for (let y = g.y; y < g.bottom; y += 2) { if ((x - cx) ** 2 + (y - cy) ** 2 > R * R) continue; n++; if (B.some(b => x >= b[1] && x < b[1] + b[3] && y >= b[2] && y < b[2] + b[4])) c++; } return +(100 * c / n).toFixed(1); };
    return { all: cover(boxes), globe: [g.x, g.y, g.width, g.height].map(Math.round).join(','), radius: Math.round(R), readings: Math.round(document.getElementById('sheet').getBoundingClientRect().height), boxes: boxes.map(b => b[0] + ' ' + b.slice(1).map(v => Math.round(v)).join(',')).join(' · ') }; });
  console.log('window | state | mobile-pass measure % | with Layers button and hint % | globe x,y,w,h | radius | Readings px | boxes x,y,w,h');
  for (const [w, h] of [[360, 640], [360, 780], [390, 780], [390, 804], [390, 824], [390, 844], [430, 912], [430, 932], [600, 960], [712, 1138]]) { const { ctx, page } = await run({ width: w, height: h }); const row = async st => { const a = await M(page), b = await M2(page); console.log([w + 'x' + h, st, a.disc, b.all, b.globe, b.radius, b.readings, b.boxes].join(' | ')); };
    await row('as it opens'); await allOn(page); await row('every layer in the scenario'); await page.click('#sheet-btn'); await page.waitForTimeout(500); await row('the same, Readings shut'); await ctx.close(); }
  await browser.close(); clearTimeout(wd); process.exit(0); })();`;
const m = new module.constructor(f, module); m.filename = f; m.paths = module.paths; m._compile(s.slice(0, at) + extra, f);
