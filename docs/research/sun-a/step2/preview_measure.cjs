/* Sun branch preview: measurements and screenshots for the review packet (SwiftShader software renderer, headless Chromium).
 * Run: node docs/research/sun-a/step2/preview_measure.cjs <base-url> <out-dir>
 * Records: requests and bytes by origin on first load (fonts and globe.gl stubbed from the local kit, the hub mocked with the dated
 * example only), time to the reference picture, renderer texture counts, and screenshots of the views reviewed. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', OUT = process.argv[3] || '/tmp/sun-preview';
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const CAT = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-sun-2024-12-R1.json'));
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const run = async (w, h) => {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
    await ctx.route(/fonts\.googleapis/, r => r.abort());
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    await ctx.route(/workers\.dev/, r => { const p = new URL(r.request().url()).pathname, H = { 'access-control-allow-origin': '*' };
      if (p === '/catalogue/skycraft/craft-sun-2024-12-R1') return r.fulfill({ status: 200, contentType: 'application/json', headers: H, body: CAT });
      return r.fulfill({ status: 503, headers: H, body: '{}' }); });
    const p = await ctx.newPage(), reqs = [];
    p.on('response', async res => { try { const u = new URL(res.url()); const body = await res.body().catch(() => Buffer.alloc(0)); reqs.push({ host: u.host, path: u.pathname, status: res.status(), bytes: body.length }); } catch (_) {} });
    const t0 = Date.now(); await p.goto(BASE + '/sun.html', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => window.SunGlobe && SunGlobe.refState && SunGlobe.refState() === 'ready', null, { timeout: 40000 });
    const ready = Date.now() - t0; await p.waitForTimeout(1500);
    return { ctx, p, reqs, ready };
  };
  const o = await run(1000, 1000);
  const info = await o.p.evaluate(() => { const g = SunGlobe._probe().globe, r = g.renderer(); return { textures: r.info.memory.textures, geometries: r.info.memory.geometries, programs: (r.info.programs || []).length, calls: r.info.render.calls, stats: SunRef.stats() }; });
  const byHost = {}; for (const q of o.reqs) { const k = q.host; byHost[k] = byHost[k] || { n: 0, bytes: 0 }; byHost[k].n++; byHost[k].bytes += q.bytes; }
  const own = o.reqs.filter(q => q.host.startsWith('127.0.0.1')).map(q => `${q.path} ${q.status} ${q.bytes}`);
  const shot = async (name, sel) => { const buf = await o.p.locator(sel).screenshot(); fs.writeFileSync(path.join(OUT, name), buf); return name; };
  const files = [];
  files.push(await shot('ref-default.png', '#sg-globe'));
  await o.p.check('#sg-craft'); await o.p.waitForTimeout(400); files.push(await shot('ref-which-spacecraft.png', '#sg-globe'));
  await o.p.evaluate(() => SunGlobe.point(60, 214.19 - 180)); await o.p.waitForTimeout(400); files.push(await shot('ref-which-spacecraft-join.png', '#sg-globe'));
  await o.p.uncheck('#sg-craft'); await o.p.evaluate(() => SunGlobe._probe().globe.pointOfView({ lat: 70, lng: 120, altitude: 0.6 }, 0)); await o.p.waitForTimeout(400); files.push(await shot('ref-north-gap-close.png', '#sg-globe'));
  await o.p.evaluate(() => SunGlobe.point(-0.6, 92.86)); await o.p.waitForTimeout(300);
  files.push(await shot('sun-globe-section.png', '#sun-globe'));
  await o.p.evaluate(() => { const r = document.getElementById('craft-range'); r.value = 75; r.dispatchEvent(new Event('input')); }); await o.p.waitForTimeout(200);
  files.push(await shot('parker-partial-hour.png', '#parker-data'));
  await o.p.evaluate(() => { const r = document.getElementById('craft-range'); r.value = 400; r.dispatchEvent(new Event('input')); }); await o.p.waitForTimeout(200);
  files.push(await shot('craft-arc-26dec.png', '#craft-svg'));
  await o.p.evaluate(() => { const r = document.getElementById('craft-range'); r.value = 720; r.dispatchEvent(new Event('input')); }); await o.p.waitForTimeout(200);
  files.push(await shot('craft-last-row.png', '#craft-svg'));
  await o.p.click('input[name="sg-mode"][value="recent"]'); await o.p.waitForTimeout(400); files.push(await shot('recent-mode-no-picture.png', '#sun-globe'));
  const after = await o.p.evaluate(() => ({ textures: SunGlobe._probe().globe.renderer().info.memory.textures, stats: SunRef.stats() }));
  await o.ctx.close();
  const n = await run(360, 800); fs.writeFileSync(path.join(OUT, 'phone-360.png'), await n.p.screenshot({ fullPage: false })); files.push('phone-360.png'); await n.ctx.close();
  const out = { measured_utc: new Date().toISOString(), base: BASE, renderer: 'SwiftShader (software), headless Chromium', viewport: '1000x1000',
    ms_to_reference_ready: o.ready, requests_by_host: byHost, same_origin: own, renderer_info_reference: info, renderer_after_recent_switch: after,
    gpu_bytes_estimate: { reference_picture_2048x1024_rgba_with_mipmaps: Math.round(2048 * 1024 * 4 * 4 / 3), reference_mask_no_mipmaps: 2048 * 1024 * 4, plain_body_with_mipmaps: Math.round(2048 * 1024 * 4 * 4 / 3), note: 'texture bytes as uploaded (RGBA8); the GPU may store them differently' },
    screenshots: files };
  fs.writeFileSync(path.join(OUT, 'measure.json'), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out, null, 1));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
