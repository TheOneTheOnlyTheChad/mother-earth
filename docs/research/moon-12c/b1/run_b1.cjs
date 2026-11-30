/* Moon 12c B-1: offline visual and cost comparison (assessment rev 2 §6, GPT's rev 2 recheck notes 1–3). Test container only.
 * The page is the unchanged moon.html on main, served locally; displacement is applied from OUTSIDE through the page's own test aid
 * (MoonGlobe.globe()) — no page or served file is changed. Real globe.gl 2.45.0 (pinned build from npm) under SwiftShader.
 *
 * Run (from the repo root, with `python3 -m http.server 8899 --bind 127.0.0.1` serving the tree):
 *   NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules node docs/research/moon-12c/b1/run_b1.cjs DISP.bin OUTDIR
 * DISP.bin = output of build_b1_disp.py (sha256 checked below). Writes OUTDIR/caps/*.png, OUTDIR/b1-results.json.
 * Stop rule (rev 2 §6.8): if the calibration shows displacement is not applied as declared, the run stops and reports.
 */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const crypto = require('crypto');
const { PNG } = require('pngjs');
const BASE = 'http://127.0.0.1:8899';
const [DISP, OUT] = process.argv.slice(2);
const DISP_SHA = '705b64b4ab05797a4202dc84e9850fbc4893996224a31ad49994a0a4b2ef4aa1';
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js');
const disp = fs.readFileSync(DISP);
if (crypto.createHash('sha256').update(disp).digest('hex') !== DISP_SHA) { console.error('displacement texture sha mismatch'); process.exit(2); }
fs.mkdirSync(path.join(OUT, 'caps'), { recursive: true });
const HMIN = -8729, HMAX = 10553, R_M = 1737400;
const CONDS = [ { id: 'base4', step: 4, E: 0 }, { id: 'ctl1', step: 1, E: 0 }, { id: 'ctl05', step: 0.5, E: 0 },
  { id: 'd1x1', step: 1, E: 1 }, { id: 'd1x5', step: 1, E: 5 }, { id: 'd1x10', step: 1, E: 10 },
  { id: 'd05x1', step: 0.5, E: 1 }, { id: 'd05x5', step: 0.5, E: 5 }, { id: 'd05x10', step: 0.5, E: 10 } ];
const ORIENT = [ ['near', 0, 0], ['far', 0, 180], ['south', -89, 0], ['north', 89, 0] ];
const PICS = [ ['appearance', null], ['height', 'assets/moon/lola/ldem8-v31-colour-R1.png?v=1'] ];
const VIEWPORTS = [
  { id: 'desktop', w: 1000, h: 900, setups: [['default', 2.2], ['intermediate', 1.65], ['closest', 0.5]], rotation: ['intermediate', 1.65] },
  { id: 'phone', w: 366, h: 800, setups: [['default', 2.6], ['intermediate', 1.95]] } ];
const res = { started_utc: new Date().toISOString(), disp_sha256: DISP_SHA, encoding: { HMIN, HMAX, R_M }, viewports: {}, calibration: null, timing: {}, cleanup: {}, payload: {}, captures: [] };

const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const VP of VIEWPORTS) {
    const ctx = await b.newContext({ viewport: { width: VP.w, height: VP.h }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    await ctx.route(/fonts\.googleapis|workers\.dev/, r => r.abort());
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    await ctx.route('**/b1/disp.bin', r => r.fulfill({ status: 200, contentType: 'application/octet-stream', body: disp }));
    const p = await ctx.newPage();
    await p.goto(BASE + '/moon.html', { waitUntil: 'domcontentloaded' });
    await p.waitForSelector('#mg-globe[data-ready="1"]', { timeout: 30000 });
    // intro settled (12b lesson 1): globe group visible at rotation 0 and scale 1
    await p.waitForFunction(() => { const g = MoonGlobe.globe().scene().children.filter(c => c.type === 'Group');
      return g.length > 0 && g.every(c => c.visible && c.rotation.y === 0 && c.scale.x === 1); }, null, { timeout: 20000 });
    await sleep(300);
    // ---------- in-page helpers
    await p.evaluate(async () => {
      const g = MoonGlobe.globe(), R = g.renderer();
      const mesh = () => { let m = null; g.scene().traverse(o => { if (o.isMesh && o.parent && o.parent.__globeObjType === 'globe' && o.geometry && o.geometry.type === 'SphereGeometry') m = o; }); return m; };   // the globe mesh is the sphere child of the group tagged 'globe'
      const frames = n => new Promise(res => { let k = 0; const f = () => (++k >= n ? res() : requestAnimationFrame(f)); requestAnimationFrame(f); });
      const buf = new Uint8Array(await (await fetch('/b1/disp.bin')).arrayBuffer());
      let tex = null;
      const mkTex = data => { const T = mesh().material.map.constructor, t = new T(); t.image = { data, width: 2880, height: 1440 };
        t.isDataTexture = true; t.format = 1028; t.type = 1009; t.minFilter = 1006; t.magFilter = 1006; t.generateMipmaps = false;
        t.flipY = false; t.unpackAlignment = 1; t.wrapS = 1000; t.wrapT = 1001; t.needsUpdate = true; return t; };
      const bytes = geo => { let n = 0; for (const k in geo.attributes) n += geo.attributes[k].array.byteLength; const ix = geo.index ? geo.index.array.byteLength : 0;
        return { attributes: n, index: ix, total: n + ix, index_type: geo.index ? geo.index.array.constructor.name : null, vertices: geo.attributes.position.count,
          triangles: geo.index ? geo.index.count / 3 : geo.attributes.position.count / 3 }; };
      window.B1 = {
        mesh, frames,
        info: () => ({ geometries: R.info.memory.geometries, textures: R.info.memory.textures, programs: (R.info.programs || []).length }),
        async step(s) { const want = Math.round(360 / s); g.globeCurvatureResolution(s);
          for (let i = 0; i < 200; i++) { const m = mesh(); if (m && m.geometry.parameters && m.geometry.parameters.widthSegments === want) break; await new Promise(r => setTimeout(r, 25)); }
          await frames(3); const m = mesh(); return { segments: [m.geometry.parameters.widthSegments, m.geometry.parameters.heightSegments], ...bytes(m.geometry) }; },
        async disp(E, kind = 'grid', cal) { const mat = mesh().material;
          if (!E && !cal) { if (mat.displacementMap) { mat.displacementMap = null; mat.needsUpdate = true; } await frames(3); return null; }
          let data = buf; if (kind !== 'grid') { data = new Uint8Array(2880 * 1440).fill(kind === 'const255' ? 255 : 0); }
          if (kind !== 'grid' || !tex || tex.__kind !== 'grid') { if (tex) tex.dispose(); tex = mkTex(data); tex.__kind = kind; }
          mat.displacementMap = tex;
          if (cal) { mat.displacementScale = cal.scale; mat.displacementBias = cal.bias; }
          else { mat.displacementScale = E * (-8729 * -1 + 10553) * 100 / 1737400; mat.displacementBias = E * -8729 * 100 / 1737400; }
          mat.needsUpdate = true; const t0 = performance.now(); await frames(2); const first = performance.now() - t0; await frames(2);
          return { scale: mat.displacementScale, bias: mat.displacementBias, first_two_frames_ms: Math.round(first) }; },
        async pic(url, w) { MoonGlobe.height.texture(url);
          for (let i = 0; i < 400; i++) { const im = mesh().material.map && mesh().material.map.image; if (im && im.width === w && (im.complete === undefined || im.complete)) break; await new Promise(r => setTimeout(r, 25)); }
          await frames(3); return mesh().material.map.image.width; },
        async view(lat, lng, alt) { g.pointOfView({ lat, lng, altitude: alt }, 0); await frames(3); await new Promise(r => setTimeout(r, 120)); await frames(1);
          const v = g.pointOfView(); return { lat: v.lat, lng: v.lng, alt: v.altitude, fov: g.camera().fov, dist: g.camera().position.length() }; },
        async timing(warm = 3000, dur = 5000) { await new Promise(r => setTimeout(r, warm)); const d = []; let last = performance.now();
          await new Promise(res => { const t0 = last; const f = now => { d.push(now - last); last = now; if (now - t0 < dur) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
          d.shift(); d.sort((a, b) => a - b); const q = x => d[Math.min(d.length - 1, Math.floor(x * d.length))];
          return { frames: d.length, median_ms: +q(0.5).toFixed(2), p95_ms: +q(0.95).toFixed(2), calls: R.info.render.calls, triangles: R.info.render.triangles }; },
        construct(s) { const C = mesh().geometry.constructor, ws = Math.round(360 / s), out = [];
          for (let i = 0; i < 3; i++) { const t0 = performance.now(); const geo = new C(100, ws, ws / 2); out.push(performance.now() - t0); geo.dispose(); }
          out.sort((a, b) => a - b); return { runs_ms: out.map(x => +x.toFixed(1)), median_ms: +out[1].toFixed(1) }; },
        cleanup() { const mat = mesh().material; mat.displacementMap = null; mat.needsUpdate = true; if (tex) { tex.dispose(); tex = null; } },
        box: () => { const r = document.getElementById('mg-globe').getBoundingClientRect(); return { w: r.width, h: r.height }; },
      };
    });
    const box = await p.evaluate(() => B1.box());
    const VR = res.viewports[VP.id] = { viewport: [VP.w, VP.h], box, info_start: await p.evaluate(() => B1.info()) };
    const el = p.locator('#mg-globe');
    const shot = async name => { const buf = await el.screenshot(); fs.writeFileSync(path.join(OUT, 'caps', name + '.png'), buf); return name; };

    // ---------- calibration (GPT note 3): constant-height synthetic control, 1 deg mesh, default view, near side, appearance picture
    if (VP.id === 'desktop') {
      const cal = { mesh: await p.evaluate(() => B1.step(1)) };
      cal.view = await p.evaluate(() => B1.view(0, 0, 2.2));
      const radius = async name => { const png = PNG.sync.read(fs.readFileSync(path.join(OUT, 'caps', name + '.png')));
        const bg = [5, 7, 11], W = png.width, H = png.height, at = (x, y) => { const k = 4 * (y * W + x); return Math.max(Math.abs(png.data[k] - bg[0]), Math.abs(png.data[k + 1] - bg[1]), Math.abs(png.data[k + 2] - bg[2])); };
        const cy = Math.floor(H / 2), cx = Math.floor(W / 2); let l = -1, r = -1, t = -1, bt = -1;
        for (let x = 3; x < W - 3; x++) if (at(x, cy) > 12)   /* skip the box's 1 px border */ { if (l < 0) l = x; r = x; }
        for (let y = 3; y < H - 3; y++) if (at(cx, y) > 12) { if (t < 0) t = y; bt = y; }
        return { horizontal_px: (r - l + 1) / 2, vertical_px: (bt - t + 1) / 2, box: [W, H] }; };
      cal.control = { shot: await shot('cal-control'), ...(await radius('cal-control')) };
      cal.plus10 = { set: await p.evaluate(() => B1.disp(1, 'const255', { scale: 10, bias: 0 })), shot: await shot('cal-plus10'), ...(await radius('cal-plus10')) };
      cal.plus5bias = { set: await p.evaluate(() => B1.disp(1, 'const0', { scale: 10, bias: 5 })), shot: await shot('cal-plus5bias'), ...(await radius('cal-plus5bias')) };
      await p.evaluate(() => { B1.cleanup(); return B1.frames(3); });
      const f = (box.h / 2) / Math.tan(25 * Math.PI / 180), d = cal.view.dist, proj = s => f * s / Math.sqrt(d * d - s * s);
      cal.expected_px = { control: +proj(100).toFixed(2), plus10: +proj(110).toFixed(2), plus5bias: +proj(105).toFixed(2) };
      const near = (m, e) => Math.abs(m - e) <= 1.5;
      cal.pass = near(cal.control.horizontal_px, cal.expected_px.control) && near(cal.plus10.horizontal_px, cal.expected_px.plus10) && near(cal.plus5bias.horizontal_px, cal.expected_px.plus5bias)
        && near(cal.plus10.vertical_px, cal.expected_px.plus10);
      res.calibration = cal;
      console.log('calibration', JSON.stringify({ exp: cal.expected_px, ctl: cal.control.horizontal_px, p10: [cal.plus10.horizontal_px, cal.plus10.vertical_px], p5: cal.plus5bias.horizontal_px, pass: cal.pass }));
      if (!cal.pass) { fs.writeFileSync(path.join(OUT, 'b1-results.json'), JSON.stringify(res, null, 1)); console.log('STOP: calibration failed'); await b.close(); process.exit(3); }
    }

    // ---------- captures: picture outer, condition middle, view inner
    for (const [picId, url] of PICS) {
      await p.evaluate(([u, w]) => B1.pic(u, w), [url, url ? 2880 : 2048]);
      for (const C of CONDS) {
        const m = await p.evaluate(s => B1.step(s), C.step);
        const dset = await p.evaluate(E => B1.disp(E), C.E);
        if (picId === 'appearance') res.payload[`${VP.id}:${C.id}`] = { mesh: m, disp: dset, info: await p.evaluate(() => B1.info()) };
        const vs = VP.setups.map(([n, a]) => [n, a]); const list = [];
        for (const [sn, alt] of vs) for (const [on, la, ln] of ORIENT) list.push([`${sn}-${on}`, la, ln, alt]);
        if (VP.rotation) list.push([`${VP.rotation[0]}-near-rot5`, 0, 5, VP.rotation[1]]);
        for (const [vn, la, ln, alt] of list) { const v = await p.evaluate(([a, b2, c]) => B1.view(a, b2, c), [la, ln, alt]);
          const name = `${VP.id}_${picId}_${C.id}_${vn}`; await shot(name); res.captures.push({ name, vp: VP.id, pic: picId, cond: C.id, view: vn, cam: v }); }
        process.stdout.write('.');
      }
    }
    console.log(' captures', VP.id, res.captures.length);

    // ---------- timing (declared: default view, near side, appearance picture, desktop only): construction, first use, warmed frames x3
    if (VP.id === 'desktop') {
      await p.evaluate(([u, w]) => B1.pic(u, w), [null, 2048]);
      await p.evaluate(() => B1.view(0, 0, 2.2));
      for (const C of CONDS) {
        await p.evaluate(s => B1.step(s), C.step);
        const first = await p.evaluate(E => B1.disp(E), C.E);
        const reps = []; for (let i = 0; i < 3; i++) reps.push(await p.evaluate(() => B1.timing(3000, 5000)));
        res.timing[C.id] = { construct: await p.evaluate(s => B1.construct(s), C.step), first_use: first, repeats: reps };
        console.log('timing', C.id, JSON.stringify(reps.map(r => [r.median_ms, r.p95_ms, r.triangles])));
      }
      // ---------- cleanup counts
      res.cleanup.during = await p.evaluate(() => B1.info());
      await p.evaluate(() => { B1.cleanup(); return B1.step(4); });
      await p.evaluate(() => B1.frames(5));
      res.cleanup.after = await p.evaluate(() => B1.info());
      res.cleanup.mesh_after = await p.evaluate(() => { const g = B1.mesh().geometry; return { segments: [g.parameters.widthSegments, g.parameters.heightSegments], vertices: g.attributes.position.count, displacementMap: !!B1.mesh().material.displacementMap }; });
    }
    VR.info_end = await p.evaluate(() => B1.info());
    await ctx.close();
  }
  res.finished_utc = new Date().toISOString();
  fs.writeFileSync(path.join(OUT, 'b1-results.json'), JSON.stringify(res, null, 1));
  await b.close(); console.log('done', res.finished_utc);
})().catch(e => { console.error('ERROR', e); process.exit(1); });
