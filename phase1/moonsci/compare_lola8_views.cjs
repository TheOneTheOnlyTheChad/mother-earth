/* 12a / P2 preview evidence tool (not a suite): fixed-view globe comparisons of the height layer.
 *  live   main's moonsci.js / moonglobe.js with the released V3.0 files (ldem4-*, texture 2048 x 1024)
 *  c2880  this branch as built (V3.1 8 px/deg, texture 2880 x 1440)
 *  c4096  this branch with the comparison texture (V3.1 8 px/deg, 4096 x 2048) swapped in by the test route only
 * Same camera views, viewport and renderer (globe.gl 2.45.0 under SwiftShader). Writes PNG crops and a JSON of timings to OUT.
 * Run: MAIN_SCI=<main moonsci.js> MAIN_GLOBE=<main moonglobe.js> TEX4096=<4096 png> node compare_lola8_views.cjs <out dir> [base-url] */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const crypto = require('crypto');
const OUT = process.argv[2]; const BASE = process.argv[3] || 'http://127.0.0.1:8899';
const ROOT = path.join(__dirname, '..', '..');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const T4096 = fs.readFileSync(process.env.TEX4096);
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const VIEWS = [['near_side_whole', 0, 0, null], ['tycho', -43.3, -11.2, 0.5], ['copernicus', 9.6, -20.1, 0.5], ['far_side_korolev', -4.4, -157.4, 0.5], ['south_80S_30E', -80, 30, 0.5]];
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const res = {};
  for (const variant of ['live', 'c2880', 'c4096']) {
    const ctx = await b.newContext({ viewport: { width: 1000, height: 900 }, reducedMotion: 'reduce' });
    await ctx.route(/fonts\.googleapis|workers\.dev/, r => r.abort());
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    if (variant === 'live') {
      await ctx.route('**/moonsci.js*', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(process.env.MAIN_SCI) }));
      await ctx.route('**/moonglobe.js*', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(process.env.MAIN_GLOBE) }));
    }
    if (variant === 'c4096') {
      await ctx.route('**/moonsci.js*', r => { let s = fs.readFileSync(path.join(ROOT, 'moonsci.js'), 'utf8');
        const a = "bytes: 2127537, sha: 'ec9294644236832fcbac9540dded41d89ba5a6c5f817377ff5e9489971f18952', w: 2880, h: 1440";
        if (!s.includes(a)) throw new Error('pattern missing'); s = s.replace(a, `bytes: ${T4096.length}, sha: '${sha(T4096)}', w: 4096, h: 2048`);
        r.fulfill({ status: 200, contentType: 'application/javascript', body: s }); });
      await ctx.route('**/assets/moon/lola/ldem8-v31-colour-R1.png*', r => r.fulfill({ status: 200, contentType: 'image/png', body: T4096 }));
    }
    const p = await ctx.newPage(); await p.goto(BASE + '/moon.html', { waitUntil: 'domcontentloaded' });
    await p.waitForSelector('#mg-globe[data-ready="1"]', { timeout: 30000 }); await p.waitForTimeout(1200);
    const t0 = await p.evaluate(() => performance.now());
    await p.evaluate(() => document.getElementById('mg-height').click());
    await p.waitForFunction(() => MoonHeight.state().phase === 'on', null, { timeout: 30000 });
    // time until the globe's material holds the new picture (upload happens on the next render after that)
    const ready = await p.evaluate(async t0 => { const m = MoonGlobe.globe().globeMaterial(); const s = performance.now();
      while (!(m.map && m.map.image && /^blob:/.test(m.map.image.src || '')) && performance.now() - s < 20000) await new Promise(r => setTimeout(r, 20));
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      return { commitToTextureMs: Math.round(performance.now() - s), clickToPaintedMs: Math.round(performance.now() - t0), imgW: m.map && m.map.image && m.map.image.width,
        info: (() => { const i = MoonGlobe.globe().renderer().info; return { textures: i.memory.textures, geometries: i.memory.geometries }; })(), st: MoonHeight.state() }; }, t0);
    res[variant] = { ready, heapMB: await p.evaluate(() => performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1e6) : null), views: {} };
    await p.evaluate(() => document.getElementById('mg-globe').scrollIntoView({ block: 'center' }));
    for (const [name, lat, lng, alt] of VIEWS) {
      await p.evaluate(([la, lo, al]) => { const g = MoonGlobe.globe(); const v = { lat: la, lng: lo }; if (al !== null) v.altitude = al; else MoonGlobe.point(la, lo); g.pointOfView(v, 0); }, [lat, lng, alt]);
      await p.waitForTimeout(900);
      const box = await p.evaluate(() => { const r = document.getElementById('mg-globe').getBoundingClientRect(); return { x: r.left, y: r.top, width: r.width, height: r.height }; });
      const f = `${name}_${variant}.png`; await p.screenshot({ path: path.join(OUT, f), clip: box });
      res[variant].views[name] = { file: f, pov: await p.evaluate(() => MoonGlobe.view()) };
    }
    await ctx.close();
  }
  await b.close();
  fs.writeFileSync(path.join(OUT, 'compare_lola8_views.json'), JSON.stringify(res, null, 1));
  console.log(JSON.stringify(Object.fromEntries(Object.entries(res).map(([k, v]) => [k, { ...v.ready, heapMB: v.heapMB }])), null, 1));
})().catch(e => { console.error(e); process.exit(2); });
