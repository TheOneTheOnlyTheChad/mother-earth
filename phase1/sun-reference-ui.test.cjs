/* Reference Sun on sun.html (sunref.js + sunglobe.js modes) — real globe.gl 2.45.0 under SwiftShader. Sun step 2 rev 2 §5.1 and §5.3,
 * with GPT's two build qualifications (reviews/2026-11-30-sun-step2-rev2-gpt-recheck.md):
 *  (1) unsampled areas stay plain in the ACTUAL rendered views: every check below is made on pixels the GPU drew, and the texel each
 *      pixel used is read back from the GPU itself (a texel-index pass, same camera, nearest filtering), so no one-texel bound is assumed;
 *  (2) the 15 s deadline covers fetch and preparation, with an absolute check before commit, generations in both directions, and
 *      cleanup through partial failure (texture counts from SunRef.stats()).
 *  A. modes, labels, defaults, Reset (never moves the Parker slider)
 *  B. pair validation: missing, corrupt, wrong-size and unknown-value files; retry on the next selection
 *  C. no gap bleed in rendered views (both poles, near and far zoom, through Carrington 0/360), with and without "which spacecraft"
 *  D. orientation: Earth-facing side, rendered centre = the texture's texel, readout, rotation through 0/360
 *  E. lifecycle: delayed picture or mask in both directions, late results discarded and disposed, one load at a time, 15 s deadline
 *  F. recent picture: its age rule runs while Reference is shown or loading; a recent load never changes the reference globe
 *  G. keyboard, focus, reduced motion, 360 px, no WebGL
 * Run: node phase1/sun-reference-ui.test.cjs [base-url]   (the site served at base-url)
 *  H. failure paths (rev 2): map placement and texture configuration failures contained and freed once; a failed file cancels its sibling
 * BREAK=no-shader|linear-mask|no-rewrite|mirror|lng-offset|no-gen|no-abort|no-deadline|hidden-no-expiry|recent-paints|reset-default|
 *   no-contain|old-texfrom|no-inner-abort|no-sibling-abort|no-bitmap-close must each fail
 * (no-gen takes away the cancel as well; see BREAKS). */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const crypto = require('crypto');
const BASE = process.argv[2] || 'http://127.0.0.1:8899'; const BREAK = process.env.BREAK || '';
const ROOT = path.join(__dirname, '..');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const CAT = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-sun-2024-12-R1.json'));
const ASSET = n => fs.readFileSync(path.join(ROOT, 'assets/sun', n));
const SRC = JSON.parse(ASSET('SOURCE.json'));
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const BREAKS = {
  'no-shader': ['sunglobe.js', 'U.meOn.value = on;', 'U.meOn.value = 0;'],
  'linear-mask': ['sunref.js', 'k.magFilter = 1003; k.minFilter = 1003;', 'k.magFilter = 1006; k.minFilter = 1006;'],
  'no-rewrite': ['sunref.js', 'if (!mask[i]) { pd.data[o] = PLAIN[0];', 'if (false) { pd.data[o] = PLAIN[0];'],
  mirror: ['sunref.js', 'pg.drawImage(pic, 0, 0);', 'pg.setTransform(-1, 0, 0, 1, W, 0); pg.drawImage(pic, 0, 0); pg.setTransform(1, 0, 0, 1, 0, 0);'],
  'lng-offset': ['sunglobe.js', 'REF_LNG = REF ? REF.EARTH_CARRINGTON - 180 : 0', 'REF_LNG = REF ? REF.EARTH_CARRINGTON - 90 : 0'],
  // no-gen removes the generation check AND the cancel on leaving: the cancel stops most late loads first, and the generation check is
  // the guard for a load that completes anyway, so it is shown by taking both away
  'no-gen': ['sunglobe.js', "if (gen !== refGen || mode !== 'reference') { res.dispose(); return; }", 'if (false) { res.dispose(); return; }', 'if (refCtl) { refCtl.abort(); refCtl = null; }   // leaving', 'if (false) { refCtl.abort(); refCtl = null; }   // leaving'],
  'no-abort': ['sunglobe.js', 'if (refCtl) { refCtl.abort(); refCtl = null; }   // leaving', 'if (false) { refCtl.abort(); refCtl = null; }   // leaving'],
  'no-deadline': ['sunglobe.js', 'const REF_WAIT_MS = 15000;', 'const REF_WAIT_MS = 600000;'],
  'hidden-no-expiry': ['sunglobe.js', '    if (shown && !valid(shown.image)) {', "    if (mode === 'recent' && shown && !valid(shown.image)) {"],
  'recent-paints': ['sunglobe.js', "      if (mode === 'recent') {\n        if (shown && badRecent !== shown.image.id) {", "      if (mode === 'recent' || shown) {\n        if (shown && badRecent !== shown.image.id) {"],   // rev 2: re-pointed after R1 rewrote applyMap
  'reset-default': ['sunglobe.js', "const d = REF ? 'reference' : 'recent';", "const d = 'recent';"],
  // rev 2 (GPT R1, R2): the old faults, restored
  'no-contain': ['sunglobe.js', "    } catch (e) {\n      try { place(plainTex, stubTex, 0); } catch (_) {}", "    } catch (e) {\n      throw e;\n      try { place(plainTex, stubTex, 0); } catch (_) {}"],
  'old-texfrom': ['sunglobe.js', "const texFrom = cv => { const t = new Tex(cv); try { t.colorSpace = 'srgb'; t.needsUpdate = true; return t; } catch (e) { t.dispose(); throw e; } };", "const texFrom = cv => { const t = new Tex(cv); t.colorSpace = 'srgb'; t.needsUpdate = true; return t; };"],
  'no-inner-abort': ['sunref.js', "      inner.abort(); if (signal) signal.removeEventListener('abort', relay);", "      if (signal) signal.removeEventListener('abort', relay);"],
  'no-sibling-abort': ['sunref.js', "      inner.abort(); if (signal) signal.removeEventListener('abort', relay);", "      if (signal) signal.removeEventListener('abort', relay);", ''],
  'no-bitmap-close': ['sunref.js', "try { b.close(); st.closed++; } catch (_) {}", "try { st.closed += 0; } catch (_) {}"],
  // RC (GPT rev 2 recheck, R1a): the words were left until the next tick after a failed switch to Recent
  'r1a-late-words': ['sunglobe.js', "tick(); if (!applyMap()) tick(); }   // tick() first", "tick(); applyMap(); }   // tick() first"],
};
if (BREAK && !(BREAK in BREAKS)) { console.log('FAIL unknown break ' + BREAK); process.exit(1); }
let pass = 0, fail = 0;
const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 500) : ''); } };
const iso = ms => new Date(ms).toISOString().replace('.000Z', 'Z');
const PLAIN = [38, 43, 51], CRAFT = { 1: [240, 170, 60], 2: [90, 160, 255], 3: [120, 220, 140] };

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const EXTRA = { 'no-sibling-abort': ['sunglobe.js', 'finally { clearTimeout(timer); if (!ctl.signal.aborted) ctl.abort();', 'finally { clearTimeout(timer);'] };   // a second file for one break
  const applied = new Set();
  const js = name => { let s = fs.readFileSync(path.join(ROOT, name), 'utf8');
    for (const spec of [BREAK && BREAKS[BREAK], BREAK && EXTRA[BREAK]]) { if (!spec || spec[0] !== name) continue; const [, ...pairs] = spec;
      for (let k = 0; k + 1 < pairs.length; k += 2) { const a = pairs[k], c = pairs[k + 1]; if (!s.includes(a)) { console.log('FAIL break did not apply: ' + BREAK); process.exit(1); } s = s.split(a).join(c); applied.add(name + ':' + k); } }
    return s; };
  /** opt: w, noGL, clock, asset: { name: { delay, status, body } }, srcSha (pinned SOURCE sha override), hubImage */
  const mk = async (opt = {}) => {
    const ctx = await b.newContext({ viewport: { width: opt.w || 1000, height: 1000 }, reducedMotion: 'reduce' });
    const errs = [];
    await ctx.route(/fonts\.googleapis/, r => r.abort());
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    for (const f of ['sunglobe.js', 'sunref.js']) await ctx.route(`**/${f}*`, r => { let s = js(f); if (f === 'sunref.js' && opt.srcSha) s = s.replace(SRC_SHA_LINE, opt.srcSha); r.fulfill({ status: 200, contentType: 'application/javascript', body: s }); });
    const A = opt.asset || {};
    const counts = { started: {}, pending: 0, maxPending: 0 };
    await ctx.route('**/assets/sun/*', async r => { const n = new URL(r.request().url()).pathname.split('/').pop(), a = A[n] || {};
      counts.started[n] = (counts.started[n] || 0) + 1; counts.pending++; counts.maxPending = Math.max(counts.maxPending, counts.pending);
      try { const d = typeof a.delay === 'function' ? a.delay() : a.delay; if (d) await new Promise(res => setTimeout(res, d));
        if (a.status) return await r.fulfill({ status: a.status, body: 'no' });
        await r.fulfill({ status: 200, body: a.body || ASSET(n), contentType: n.endsWith('.json') ? 'application/json' : n.endsWith('.png') ? 'image/png' : 'image/jpeg' });
      } catch (_) {} finally { counts.pending--; } });
    const hub = { meta: null, image: null, imgDelay: 0, hits: 0 };
    let page;
    await ctx.route(/workers\.dev/, async r => { const u = new URL(r.request().url()), H = { 'access-control-allow-origin': '*' };
      if (u.pathname === '/catalogue/skycraft/craft-sun-2024-12-R1') return r.fulfill({ status: 200, contentType: 'application/json', headers: H, body: CAT });
      if (u.pathname === '/snapshot/sunface/meta') { hub.hits++; if (!hub.meta) return r.fulfill({ status: 503, headers: H, body: '{}' }); const now = await page.evaluate(() => Date.now()); return r.fulfill({ status: 200, contentType: 'application/json', headers: H, body: JSON.stringify(hub.meta(now)) }); }
      if (/^\/snapshot\/sunface\/[^/]+\/sun\.jpg$/.test(u.pathname) && hub.image) { if (hub.imgDelay) await new Promise(res => setTimeout(res, hub.imgDelay)); return r.fulfill({ status: 200, contentType: 'image/png', headers: H, body: Buffer.from(hub.image, 'base64') }).catch(() => {}); }
      return r.fulfill({ status: 503, headers: H, body: '{}' }); });
    const p = await ctx.newPage(); page = p;
    p.on('pageerror', e => errs.push(e.message));
    if (opt.noGL) await p.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; });
    if (opt.clock !== undefined) await p.clock.install({ time: new Date(opt.clock) });
    return { ctx, p, hub, counts, errs };
  };
  const SRC_SHA_LINE = SRC_SHA_RE();
  function SRC_SHA_RE() { const m = /SOURCE_SHA = '([0-9a-f]{64})'/.exec(fs.readFileSync(path.join(ROOT, 'sunref.js'), 'utf8')); return m[1]; }
  const open = async (o, q = '') => { await o.p.goto(BASE + '/sun.html' + q, { waitUntil: 'domcontentloaded' }); await o.p.waitForSelector('#sg-globe[data-ready="1"]', { timeout: 30000 }).catch(() => {}); };
  const settled = (o, t = 30000) => o.p.waitForFunction(() => window.SunGlobe && SunGlobe.refState && SunGlobe.refState() !== 'loading', null, { timeout: t }).catch(() => {});
  const T = (o, sel) => o.p.textContent(sel);
  const stats = o => o.p.evaluate(() => SunRef.stats());
  const paintSun = p => p.evaluate(() => { const W = 1024, c = document.createElement('canvas'); c.width = W; c.height = W; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, W, W); g.fillStyle = 'rgb(255,150,40)'; g.beginPath(); g.arc(512, 512, 480, 0, 7); g.fill(); return c.toDataURL('image/png').split(',')[1]; });
  const recentMeta = (id, fileMs) => now => ({ schema: 1, layer: 'sunface', image: { id, file: 'sun.jpg', path: `/snapshot/sunface/${id}/sun.jpg`, type: 'image/jpeg', bytes: 1, sha256: 'x', w: 1024, h: 1024, observed_at: null, file_updated: iso(fileMs), retrieved_at: iso(fileMs + 60000) }, previous: null, last_checked: iso(now), last_attempt: null, age_limit_s: 10800, now: iso(now) });

  // Texture and mask as the test reads them, decoded in a blank page (independent of sunref.js)
  const ref = await (async () => { const o = await mk(); await o.p.goto(BASE + '/sources.html', { waitUntil: 'domcontentloaded' });
    const r = await o.p.evaluate(async ([j, m]) => { const dec = async (url) => { const bm = await createImageBitmap(await (await fetch(url)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); const c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(bm, 0, 0); return g.getImageData(0, 0, c.width, c.height).data; };
      const pic = await dec(j), msk = await dec(m), W = 2048, H = 1024, mask = new Uint8Array(W * H), rgb = new Uint8Array(W * H * 3);
      for (let i = 0; i < W * H; i++) { mask[i] = msk[4 * i]; rgb[3 * i] = pic[4 * i]; rgb[3 * i + 1] = pic[4 * i + 1]; rgb[3 * i + 2] = pic[4 * i + 2]; }
      const b64 = a => { let s = ''; for (let i = 0; i < a.length; i += 32768) s += String.fromCharCode.apply(null, a.subarray(i, i + 32768)); return btoa(s); };
      return { mask: b64(mask), rgb: b64(rgb) }; }, ['assets/sun/' + SRC.texture.file, 'assets/sun/' + SRC.mask.file]);
    await o.ctx.close(); return { mask: Buffer.from(r.mask, 'base64'), rgb: Buffer.from(r.rgb, 'base64') }; })();
  const W = 2048, H = 1024;
  ok('setup: the mask has all four categories and about 5.4% unsampled texels', (() => { const n = [0, 0, 0, 0]; for (const v of ref.mask) n[v]++; return n.every(x => x > 0) && n[0] / ref.mask.length > 0.04 && n[0] / ref.mask.length < 0.2; })());

  /** The GPU's own answer: one real frame, then two texel-index frames from the same camera (texel column, texel row; nearest
   * filtering, no mipmaps, linear output so codes survive exactly). Returns per-pixel real RGB and texel (i, j), bottom-up rows. */
  const PROBE = async (p) => p.evaluate(() => {
    const P = SunGlobe._probe(), g = P.globe, U = P.uniforms, r = g.renderer(), sc = g.scene(), cam = g.camera(), gl = r.getContext(), mat = g.globeMaterial();
    const grab = () => { r.render(sc, cam); const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, px = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px); return { w, h, px }; };
    const real = grab();
    const Tex = mat.map.constructor, W = 2048, H = 1024;
    const code = f => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), d = x.createImageData(W, H);
      for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const o = (j * W + i) * 4, v = f(i, j); d.data[o] = (v & 63) * 4 + 2; d.data[o + 1] = ((v >> 6) & 63) * 4 + 2; d.data[o + 2] = 254; d.data[o + 3] = 255; }
      x.putImageData(d, 0, 0); const t = new Tex(c); t.colorSpace = ''; t.magFilter = 1003; t.minFilter = 1003; t.generateMipmaps = false; t.needsUpdate = true; return t; };
    const keep = { map: mat.map, on: U.meOn.value, craft: U.meCraft.value, out: r.outputColorSpace };
    const pass = t => { mat.map = t; mat.needsUpdate = true; U.meOn.value = 0; U.meCraft.value = 0; r.outputColorSpace = 'srgb-linear'; const g2 = grab(); t.dispose(); return g2; };
    const A = pass(code(i => i)), B = pass(code((i, j) => j));
    mat.map = keep.map; mat.needsUpdate = true; U.meOn.value = keep.on; U.meCraft.value = keep.craft; r.outputColorSpace = keep.out; grab();
    const dec = (px, o) => { const a = px[o], b = px[o + 1], c = px[o + 2]; if (c < 250 || (a - 2) % 4 || (b - 2) % 4) return -1; return ((a - 2) >> 2) + (((b - 2) >> 2) << 6); };
    const n = real.w * real.h, ti = new Int32Array(n), tj = new Int32Array(n);
    for (let k = 0; k < n; k++) { ti[k] = dec(A.px, 4 * k); tj[k] = dec(B.px, 4 * k); }
    const b64 = a => { const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
    return { w: real.w, h: real.h, real: b64(real.px), ti: b64(ti), tj: b64(tj) };
  });
  /** Every globe pixel whose 3x3 neighbourhood decodes cleanly (not the limb, not a triangle edge) is judged against the texel it used. */
  const judge = async (p, craftOn) => {
    const r = await PROBE(p), real = Buffer.from(r.real, 'base64'), ti = new Int32Array(Buffer.from(r.ti, 'base64').buffer.slice(0)), tj = new Int32Array(Buffer.from(r.tj, 'base64').buffer.slice(0));
    const out = { pixels: 0, gap: 0, gapBad: 0, gapEdge: 0, sampled: 0, craftBad: 0, picBad: 0, worst: null };
    const near = (a, b, t) => Math.abs(a[0] - b[0]) <= t && Math.abs(a[1] - b[1]) <= t && Math.abs(a[2] - b[2]) <= t;
    for (let y = 1; y < r.h - 1; y++) for (let x = 1; x < r.w - 1; x++) {
      const k = y * r.w + x; if (ti[k] < 0 || tj[k] < 0 || ti[k] >= W || tj[k] >= H) continue;
      let clean = true; for (let dy = -1; dy <= 1 && clean; dy++) for (let dx = -1; dx <= 1; dx++) { const q = k + dy * r.w + dx; if (ti[q] < 0 || tj[q] < 0 || ti[q] >= W || tj[q] >= H) { clean = false; break; } }   // a blended (limb or triangle-edge) pixel does not decode
      if (!clean) continue;
      out.pixels++;
      const row = tj[k];   // the code IS the image row from the top (the index picture and the composite are uploaded the same way)
      const cat = ref.mask[row * W + ti[k]], c = [real[4 * k], real[4 * k + 1], real[4 * k + 2]];
      if (cat === 0) { out.gap++;
        let edge = false; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const jj = row + dj, ii = (ti[k] + di + W) % W; if (jj >= 0 && jj < H && ref.mask[jj * W + ii]) edge = true; }
        if (edge) out.gapEdge++;
        if (!near(c, PLAIN, 2)) { out.gapBad++; if (!out.worst) out.worst = { x, y, c, i: ti[k], row }; } }
      else { out.sampled++;
        if (craftOn && !near(c, CRAFT[cat], 2)) out.craftBad++;
        if (!craftOn) { const o = 3 * (row * W + ti[k]); if (!near(c, [ref.rgb[o], ref.rgb[o + 1], ref.rgb[o + 2]], 70)) out.picBad++; } }
    }
    return out;
  };

  // ---------- A. modes, labels, default, Reset
  {
    const o = await mk(); await open(o); await settled(o); await o.p.waitForTimeout(800);
    ok('A default mode is Reference (D7) and its radio is checked', (await o.p.evaluate(() => SunGlobe.mode())) === 'reference' && await o.p.isChecked('input[name="sg-mode"][value="reference"]'));
    ok('A the two radio labels', (await o.p.evaluate(() => [...document.querySelectorAll('input[name="sg-mode"]')].map(r => r.parentElement.textContent.trim()))).join('|') === 'Reference (EUV, 1 June 2012)|Recent Earth-facing picture');
    ok('A state reads "Reference composite — not the Sun now"', (await T(o, '#sg-state')) === 'Reference composite — not the Sun now', await T(o, '#sg-state'));
    const times = await T(o, '#sg-times');
    ok('A times: 1 June 2012, 00:05:30 to 00:06:09 UTC, a 38-second span, three spacecraft, not today', /1 June 2012, 00:05:30 to 00:06:09 UTC/.test(times) && /38-second span/.test(times) && /three spacecraft/.test(times) && /Not today’s Sun/.test(times), times);
    const notes = await o.p.evaluate(() => document.querySelector('#sun-globe').textContent.replace(/\s+/g, ' '));
    for (const w of ['Reference composite — not the Sun now.', 'SDO/AIA, 193 Å', 'EUVI, 195 Å', 'corona at about 1.5 million K; the recent mode shows the visible surface', 'EUV pictures for viewing; not calibrated brightness', '× 2.71 and × 2.45', 'false colour', 'drawn plain', '272.86°', 'viewing convention: not a reconstructed surface and not a temperature map', 'left as gaps'])
      ok('A help text says: ' + w, notes.includes(w));
    ok('A readout names the source under the centre (SDO from Earth\'s side) and Carrington longitude 273°', /Carrington longitude 273° · from SDO\/AIA 193 Å/.test(await T(o, '#sg-read')), await T(o, '#sg-read'));
    ok('A the which-spacecraft toggle is offered, off by default, key hidden', await o.p.isVisible('#sg-craft') && !(await o.p.isChecked('#sg-craft')) && await o.p.isHidden('#sg-key'));
    ok('A "Earth-facing side" is labelled for 1 June 2012 in this mode', (await T(o, '#sg-near')) === 'Earth-facing side on 1 June 2012');
    await o.p.click('input[name="sg-mode"][value="recent"]'); await o.p.waitForTimeout(500);
    ok('A Recent: the hub has no picture → "No recent picture"; plain globe; craft toggle hidden; button relabelled', (await T(o, '#sg-state')) === 'No recent picture' && (await o.p.evaluate(() => document.getElementById('sg-globe').dataset.map)) === 'plain' && await o.p.isHidden('#sg-craftrow') && (await T(o, '#sg-near')) === 'Earth-facing side');
    // Reset: default mode and camera, never the Parker slider
    await o.p.waitForFunction(() => window.ME && ME.craftState && ME.craftState().status === 'ready', null, { timeout: 15000 }).catch(() => {});
    await o.p.evaluate(() => { const r = document.getElementById('craft-range'); r.value = 100; r.dispatchEvent(new Event('input')); });
    const before = await o.p.evaluate(() => ({ v: document.getElementById('craft-range').value, url: location.search }));
    await o.p.evaluate(() => SunGlobe.point(40, -20)); await o.p.click('#sg-reset'); await settled(o); await o.p.waitForTimeout(500);
    const v = await o.p.evaluate(() => SunGlobe.view()), after = await o.p.evaluate(() => ({ v: document.getElementById('craft-range').value, url: location.search }));
    ok('A Reset: back to Reference at its home view (Earth-facing side on 1 June 2012)', (await o.p.evaluate(() => SunGlobe.mode())) === 'reference' && Math.abs(v.lng - 92.86) < 0.05 && Math.abs(v.lat - (await o.p.evaluate(() => SunGlobe.REF_B0))) < 0.05, v);
    ok('A Reset does not move the Parker slider or the link', before.v === after.v && before.url === after.url && before.v === '100', { before, after });
    ok('A no page errors', o.errs.length === 0, o.errs);
    await o.ctx.close();
  }

  // ---------- B. pair validation
  const mutate = async (kind) => {   // files made in a page; SOURCE.json updated to name their shas; its own sha pinned via the route
    const o = await mk(); await o.p.goto(BASE + '/sources.html', { waitUntil: 'domcontentloaded' });
    const out = await o.p.evaluate(async ([kind, mfile, tfile]) => {
      const dec = async url => createImageBitmap(await (await fetch(url)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
      const png = async (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); f(g, c); const bl = await new Promise(r => c.toBlob(r, kind === 'jpgsmall' ? 'image/jpeg' : 'image/png')); const u = new Uint8Array(await bl.arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
      if (kind === 'masksmall') return png(1024, 512, async g => g.drawImage(await dec(mfile), 0, 0, 1024, 512));
      if (kind === 'jpgsmall') { const bm = await dec(tfile); return png(1024, 512, g => g.drawImage(bm, 0, 0, 1024, 512)); }
      const bm = await dec(mfile); return png(2048, 1024, g => { g.drawImage(bm, 0, 0); const d = g.getImageData(0, 0, 2048, 1024); const o = (500 * 2048 + 1000) * 4; d.data[o] = d.data[o + 1] = d.data[o + 2] = 7; g.putImageData(d, 0, 0); });
    }, [kind === 'jpgsmall-pre' ? 'x' : kind, 'assets/sun/' + SRC.mask.file, 'assets/sun/' + SRC.texture.file]);
    await o.ctx.close();
    const body = Buffer.from(out, 'base64'), s = JSON.parse(JSON.stringify(SRC));
    if (kind === 'jpgsmall') s.texture.sha256 = sha(body); else s.mask.sha256 = sha(body);
    const sj = Buffer.from(JSON.stringify(s));
    return { asset: { 'SOURCE.json': { body: sj }, [kind === 'jpgsmall' ? SRC.texture.file : SRC.mask.file]: { body } }, srcSha: sha(sj) };
  };
  const cases = [
    ['mask missing (404)', { asset: { [SRC.mask.file]: { status: 404 } } }, /sun-ref-2012-06-01-mask\.png could not be loaded/],
    ['picture missing (404)', { asset: { [SRC.texture.file]: { status: 404 } } }, /sun-ref-2012-06-01-euv\.jpg could not be loaded/],
    ['description file missing (404)', { asset: { 'SOURCE.json': { status: 404 } } }, /SOURCE\.json could not be loaded/],
    ['mask corrupt (one byte changed)', { asset: { [SRC.mask.file]: { body: (() => { const x = Buffer.from(ASSET(SRC.mask.file)); x[x.length - 20] ^= 1; return x; })() } } }, /source mask failed its integrity check/],
    ['picture corrupt (one byte changed)', { asset: { [SRC.texture.file]: { body: (() => { const x = Buffer.from(ASSET(SRC.texture.file)); x[5000] ^= 1; return x; })() } } }, /picture failed its integrity check/],
    ['description file changed', { asset: { 'SOURCE.json': { body: Buffer.from(JSON.stringify({ ...SRC, title: 'x' })) } } }, /description file failed its integrity check/],
    ['mask of the wrong size (1024 × 512), shas consistent', await mutate('masksmall'), /not 2048 × 1024/],
    ['picture of the wrong size (1024 × 512), shas consistent', await mutate('jpgsmall'), /not 2048 × 1024/],
    ['mask with an unknown value (7), shas consistent', await mutate('maskvalue'), /not a known category/],
  ];
  for (const [name, opt, why] of cases) {
    const o = await mk(opt); await open(o); await settled(o); await o.p.waitForTimeout(300);
    const st = await T(o, '#sg-state'), t = await T(o, '#sg-times'), s = await stats(o);
    ok(`B ${name}: "Reference picture unavailable", the reason, nothing shown, no texture left`, st === 'Reference picture unavailable' && why.test(t) && (await o.p.evaluate(() => document.getElementById('sg-globe').dataset.map)) === 'plain' && s.live === 0 && /Choose “Reference” again to retry/.test(t), { st, t, s });
    ok(`B ${name}: explanatory help text kept`, (await o.p.evaluate(() => document.querySelector('#sun-globe .cscale').textContent)).includes('Reference composite — not the Sun now.'));
    await o.ctx.close();
  }
  { // retry only on the reader's next selection
    const A = { [SRC.mask.file]: { status: 404 } }, o = await mk({ asset: A }); await open(o); await settled(o);
    const n1 = o.counts.started[SRC.mask.file]; await o.p.waitForTimeout(2500);
    ok('B after a failure nothing retries by itself', o.counts.started[SRC.mask.file] === n1 && (await o.p.evaluate(() => SunGlobe.refState())) === 'failed');
    delete A[SRC.mask.file]; await o.p.click('input[name="sg-mode"][value="reference"]'); await settled(o); await o.p.waitForTimeout(300);
    ok('B choosing Reference again retries, and now shows the composite', (await o.p.evaluate(() => SunGlobe.refState())) === 'ready' && (await T(o, '#sg-state')) === 'Reference composite — not the Sun now' && o.counts.started[SRC.mask.file] === n1 + 1);
    await o.ctx.close();
  }

  // ---------- C. no gap bleed, in rendered views
  {
    const o = await mk(); await open(o); await settled(o); await o.p.waitForTimeout(600);
    const views = [['north pole region, default distance', 62, 92.86, null], ['south pole region, default distance', -62, -40, null], ['north, closest zoom', 72, 150, 0.5],
      ['south, closest zoom', -70, 10, 0.5], ['across Carrington 0/360, high latitude', 66, 180, 0.8], ['far zoom (mipmapped picture)', 45, 30, 2.2]];
    let gapEdgeTotal = 0;
    for (const [name, lat, lng, a] of views) {
      await o.p.evaluate(([la, ln, al]) => { const g = SunGlobe._probe().globe; g.pointOfView({ lat: la, lng: ln, altitude: al || g.pointOfView().altitude }, 0); }, [lat, lng, a]); await o.p.waitForTimeout(350);
      const j = await judge(o.p, false); gapEdgeTotal += j.gapEdge;
      ok(`C ${name}: every rendered pixel on an unsampled texel is the plain colour (±2), including texels touching sampled ones`, j.gap > 500 && j.gapBad === 0 && j.gapEdge > 20, j);
      ok(`C ${name}: sampled pixels show the picture (within 70 of the file's texel, filtering allowed, for 97%)`, j.sampled > 500 && j.picBad / j.sampled < 0.03, { sampled: j.sampled, picBad: j.picBad });
    }
    ok('C boundary coverage: thousands of judged pixels lie on unsampled texels that touch sampled ones', gapEdgeTotal > 1000, gapEdgeTotal);
    // which spacecraft: colours by source, clipped to sampled texels
    await o.p.check('#sg-craft'); await o.p.waitForTimeout(300);
    ok('C the toggle shows its key', await o.p.isVisible('#sg-key') && (await o.p.evaluate(() => document.getElementById('sg-globe').dataset.craft)) === '1');
    for (const [name, lat, lng, a] of [['craft colours, north', 60, -60, 0.6], ['craft colours, south, across 0/360', -60, 179, 0.9], ['craft colours, a three-way join near the equator', 5, 214.19 - 180, 0.5]]) {
      await o.p.evaluate(([la, ln, al]) => SunGlobe._probe().globe.pointOfView({ lat: la, lng: ln, altitude: al }, 0), [lat, lng, a]); await o.p.waitForTimeout(350);
      const j = await judge(o.p, true);
      ok(`C ${name}: gaps stay plain and every sampled pixel has exactly its own source's colour`, j.gapBad === 0 && j.craftBad === 0 && j.sampled > 500, j);
    }
    await o.p.uncheck('#sg-craft'); await o.p.waitForTimeout(200);
    ok('C toggle off restores the picture', (await o.p.evaluate(() => document.getElementById('sg-globe').dataset.craft)) === '0');
    // the decoded composite itself (belt and braces): every unsampled texel already plain before it reaches the GPU
    const gapIdx = []; for (let i = 0; i < W * H; i++) if (!ref.mask[i]) gapIdx.push(i);
    const { gaps, bad } = await o.p.evaluate(idx => { const c = SunGlobe._probe().globe.globeMaterial().map.image, d = c.getContext('2d').getImageData(0, 0, 2048, 1024).data; let bad = 0;
      for (const i of idx) if (d[4 * i] !== 38 || d[4 * i + 1] !== 43 || d[4 * i + 2] !== 51) bad++; return { gaps: idx.length, bad }; }, gapIdx);
    ok('C the composite handed to the globe has every unsampled texel set to the plain colour after decoding', gaps > 50000 && bad === 0, { gaps, bad });
    await o.ctx.close();
  }

  // ---------- D. orientation and rotation through 0/360
  {
    const o = await mk(); await open(o); await settled(o); await o.p.waitForTimeout(500);
    await o.p.click('#sg-near'); const v = await o.p.evaluate(() => SunGlobe.view());
    ok('D "Earth-facing side on 1 June 2012" turns to Carrington 272.86° (globe 92.86°) at B0 of that date, at once', Math.abs(v.lng - 92.86) < 0.01 && Math.abs(v.lat - -0.63) < 0.1, v);
    await o.p.click('#sg-far'); const f = await o.p.evaluate(() => SunGlobe.view());
    ok('D "Far side" turns to Carrington 92.86°', Math.abs(((f.lng + 180) % 360 + 360) % 360 - 92.86) < 0.01, f);
    // the rendered centre is the texture's own texel there (a mirror or an offset would put another texel under the centre)
    for (const [lat, carr] of [[0, 272.86], [10, 30], [-20, 150], [5, 359.95], [5, 0.05], [30, 214]]) {
      await o.p.evaluate(([la, c]) => SunGlobe._probe().globe.pointOfView({ lat: la, lng: c - 180, altitude: 0.5 }, 0), [lat, carr]); await o.p.waitForTimeout(300);
      const r = await PROBE(o.p), real = Buffer.from(r.real, 'base64'), ti = new Int32Array(Buffer.from(r.ti, 'base64').buffer.slice(0)), tj = new Int32Array(Buffer.from(r.tj, 'base64').buffer.slice(0));
      const k = Math.floor(r.h / 2) * r.w + Math.floor(r.w / 2), i = ti[k], row = tj[k], o3 = 3 * (row * W + i);
      const want = [Math.floor(carr / 360 * W) % W, Math.floor((90 - lat) / 180 * H)];
      ok(`D centre at Carrington ${carr}°, ${lat}°: the GPU uses texel column ${want[0]}, row ${want[1]} (±1)`, (Math.abs(i - want[0]) <= 1 || Math.abs(i - want[0]) >= W - 1) && Math.abs(row - want[1]) <= 1, { i, row, want });
      // and the colour drawn there is that texel's colour in the published file, averaged over a small patch
      let s = [0, 0, 0], sp = [0, 0, 0], n = 0; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const q = k + dy * r.w + dx, ii = ti[q], rr = tj[q]; if (ii < 0 || tj[q] < 0) continue; const oo = 3 * (rr * W + ii); for (let c = 0; c < 3; c++) { s[c] += real[4 * q + c]; sp[c] += ref.rgb[oo + c]; } n++; }
      ok(`D centre at Carrington ${carr}°, ${lat}°: drawn colour matches the file's texels there`, n > 20 && s.every((x, c) => Math.abs(x / n - sp[c] / n) < 14), { drawn: s.map(x => Math.round(x / n)), file: sp.map(x => Math.round(x / n)) });
      const rd = await T(o, '#sg-read'), cr = Math.round(carr) % 360;
      ok(`D readout at Carrington ${carr}° says ${cr}°`, rd.includes(`Carrington longitude ${cr}°`), rd);
    }
    // the mirror test: a feature EAST of the Earth-facing centre in the file appears LEFT of centre on screen (east is left)
    await o.p.evaluate(() => SunGlobe._probe().globe.pointOfView({ lat: 0, lng: 92.86, altitude: 0.5 }, 0)); await o.p.waitForTimeout(300);
    const r = await PROBE(o.p), ti = new Int32Array(Buffer.from(r.ti, 'base64').buffer.slice(0)), mid = Math.floor(r.h / 2) * r.w;
    ok('D west (higher Carrington longitude) is to the right on screen, east to the left', ti[mid + Math.floor(r.w / 2) + 60] > ti[mid + Math.floor(r.w / 2)] && ti[mid + Math.floor(r.w / 2) - 60] < ti[mid + Math.floor(r.w / 2)]);
    // rotation through 0/360 with the buttons
    await o.p.evaluate(() => SunGlobe._probe().globe.pointOfView({ lat: 0, lng: 172, altitude: 1 }, 0)); const reads = [];
    for (let s = 0; s < 3; s++) { await o.p.click('#sg-west'); reads.push((/Carrington longitude (\d+)°/.exec(await T(o, '#sg-read')) || [])[1]); }
    ok('D "West" three times from Carrington 352°: 7°, 22°, 37° (through 0/360, no jump)', reads.join(',') === '7,22,37', reads);
    for (let s = 0; s < 3; s++) await o.p.click('#sg-east');
    ok('D and back east: 352°', /Carrington longitude 352°/.test(await T(o, '#sg-read')), await T(o, '#sg-read'));
    ok('D the readout names "not seen by any of the three spacecraft" over a gap', await o.p.evaluate(() => { SunGlobe.point(85, 0); return /not seen by any of the three spacecraft/.test(document.getElementById('sg-read').textContent); }));
    await o.ctx.close();
  }

  // ---------- E. lifecycle
  { // E1 delayed mask; the reader leaves for Recent before it lands: discarded, disposed, never shown
    const A = { [SRC.mask.file]: { delay: 2500 } }, o = await mk({ asset: A }); await open(o);
    await o.p.waitForFunction(() => SunGlobe.refState() === 'loading', null, { timeout: 15000 });
    await o.p.waitForTimeout(400); await o.p.click('input[name="sg-mode"][value="recent"]');
    await o.p.waitForTimeout(3500);
    const s = await stats(o), m = await o.p.evaluate(() => ({ mode: SunGlobe.mode(), map: document.getElementById('sg-globe').dataset.map, on: SunGlobe.mapOn() }));
    ok('E1 a reference load that lands after the reader chose Recent is not shown', m.mode === 'recent' && m.map === 'plain' && m.on === 0 && (await T(o, '#sg-state')) === 'No recent picture', m);
    ok('E1 …and nothing of it is left (cancelled or disposed; no live texture)', s.live === 0 && s.ok === 0, s);
    // and the reverse: Reference chosen again, the old load is not reused or shown twice
    A[SRC.mask.file].delay = 0; await o.p.click('input[name="sg-mode"][value="reference"]'); await settled(o); await o.p.waitForTimeout(300);
    ok('E1 choosing Reference again loads afresh and shows it', (await o.p.evaluate(() => SunGlobe.refState())) === 'ready' && (await stats(o)).live === 2);
    ok('E1 no page errors', o.errs.length === 0, o.errs);
    await o.ctx.close();
  }
  { // E2 delayed picture, Recent first, then Reference, then Recent again before it lands (the other direction)
    const B = { [SRC.texture.file]: { delay: 2500 } }, q = await mk({ asset: B }); await q.p.goto(BASE + '/sun.html', { waitUntil: 'domcontentloaded' });
    await q.p.waitForSelector('#sg-globe[data-ready="1"]', { timeout: 30000 }).catch(() => {});
    await q.p.click('input[name="sg-mode"][value="recent"]'); await q.p.waitForTimeout(200);
    await q.p.click('input[name="sg-mode"][value="reference"]'); await q.p.waitForTimeout(400);
    await q.p.click('input[name="sg-mode"][value="recent"]'); await q.p.waitForTimeout(3500);
    const s = await stats(q);
    ok('E2 Recent → Reference → Recent with a slow picture: the late result is discarded and freed', (await q.p.evaluate(() => SunGlobe.mode())) === 'recent' && (await q.p.evaluate(() => document.getElementById('sg-globe').dataset.map)) === 'plain' && s.live === 0, s);
    // rapid switching: one load in flight at a time, and only the last selection completes
    B[SRC.texture.file].delay = 900;
    for (let k = 0; k < 4; k++) { await q.p.click('input[name="sg-mode"][value="reference"]'); await q.p.waitForTimeout(150); await q.p.click('input[name="sg-mode"][value="recent"]'); await q.p.waitForTimeout(150); }
    await q.p.click('input[name="sg-mode"][value="reference"]'); await settled(q); await q.p.waitForTimeout(1500);
    const s2 = await stats(q);
    ok('E2 rapid switching: every earlier load cancelled, only the last completes, two textures live', s2.ok === 1 && s2.live === 2 && (await q.p.evaluate(() => SunGlobe.refState())) === 'ready', s2);
    await q.ctx.close();
  }
  { // E3 the 15 s deadline covers the whole load
    const o = await mk({ asset: { [SRC.mask.file]: { delay: 17000 } } }); await open(o);
    const t0 = Date.now(); await settled(o, 40000); const dt = Date.now() - t0;
    const s = await stats(o);
    ok('E3 a mask that takes 17 s: "Reference picture unavailable" at 15 s, "took longer than 15 seconds", no texture left', (await T(o, '#sg-state')) === 'Reference picture unavailable' && /took longer than 15 seconds/.test(await T(o, '#sg-times')) && dt < 16500 && s.live === 0, { dt, s, t: await T(o, '#sg-times') });
    await o.p.waitForTimeout(2500);
    ok('E3 …and when it finally lands nothing changes', (await o.p.evaluate(() => SunGlobe.refState())) === 'failed' && (await stats(o)).live === 0);
    await o.ctx.close();
  }
  { // E4 the loader's own deadline, after each step (preparation included): SunRef.prepare called directly
    const o = await mk({ asset: { [SRC.mask.file]: { delay: 600 } } }); await open(o); await settled(o);
    const r = await o.p.evaluate(async () => { const Tex = SunGlobe._probe().globe.globeMaterial().map.constructor, out = [];
      for (const extra of [300, 900, 1400]) { const t = performance.now(); try { const x = await SunRef.prepare({ deadline: t + extra, Tex }); out.push({ extra, ok: true, ms: performance.now() - t }); x.dispose(); } catch (e) { out.push({ extra, ok: false, why: e.message, ms: performance.now() - t }); } }
      const c = new AbortController(); const p = SunRef.prepare({ signal: c.signal, deadline: performance.now() + 15000, Tex }); setTimeout(() => c.abort(), 200); try { await p; out.push({ abort: 'no' }); } catch (e) { out.push({ abort: e.message || e.name }); }
      return { out, stats: SunRef.stats() }; });
    ok('E4 a deadline that passes during the fetch is refused with "took longer than 15 seconds"', r.out[0].ok === false && /took longer/.test(r.out[0].why), r.out[0]);
    ok('E4 an abort is honoured, and every texture made along the way is freed (live = the page\'s own 2)', !!r.out[3].abort && r.out[3].abort !== 'no' && r.stats.live === 2, r);
    await o.ctx.close();
  }

  // ---------- F. the recent picture while Reference is shown
  {
    const SEP = Date.UTC(2026, 8, 8, 11, 0, 0), o = await mk({ clock: SEP + 3600000 });
    await o.p.goto(BASE + '/sources.html', { waitUntil: 'domcontentloaded' }); o.hub.image = await paintSun(o.p); o.hub.meta = recentMeta('A', SEP);
    await open(o); await settled(o);
    await o.p.waitForFunction(() => document.getElementById('sg-globe').dataset.image === 'A', null, { timeout: 25000 }).catch(() => {});
    await o.p.waitForTimeout(600);
    ok('F in Reference mode a recent picture is held but the globe still shows the reference', (await o.p.evaluate(() => document.getElementById('sg-globe').dataset.map)) === 'reference' && (await o.p.evaluate(() => SunGlobe.shown() && SunGlobe.shown().id)) === 'A' && (await T(o, '#sg-state')) === 'Reference composite — not the Sun now');
    await o.p.click('input[name="sg-mode"][value="recent"]'); await o.p.waitForTimeout(500);
    ok('F switching shows the recent picture with its own words, at its Earth-facing view', (await o.p.evaluate(() => document.getElementById('sg-globe').dataset.map)) === 'recent:A' && /^File updated at /.test(await T(o, '#sg-times')) && Math.abs((await o.p.evaluate(() => SunGlobe.view().lng))) < 0.01);
    await o.p.click('input[name="sg-mode"][value="reference"]'); await o.p.waitForTimeout(400);
    // the limit passes while the recent picture is hidden; the hub is silent
    o.hub.meta = null; await o.p.clock.fastForward(2 * 3600000 + 60000); await o.p.waitForTimeout(400);
    ok('F the three-hour limit passes while Reference is shown: the recent picture is dropped (and its texture freed) without being shown', (await o.p.evaluate(() => SunGlobe.shown())) === null && !(await o.p.evaluate(() => SunGlobe.recentTexLive())) && (await o.p.evaluate(() => SunGlobe.mode())) === 'reference', await o.p.evaluate(() => SunGlobe.shown()));
    await o.p.click('input[name="sg-mode"][value="recent"]'); await o.p.waitForTimeout(400);
    ok('F switching back: "No recent picture", with the expired file\'s time', (await T(o, '#sg-state')) === 'No recent picture' && /more than 3 hours ago/.test(await T(o, '#sg-times')) && (await o.p.evaluate(() => document.getElementById('sg-globe').dataset.map)) === 'plain', await T(o, '#sg-times'));
    await o.ctx.close();
  }
  { // F2 expiry while Reference is still loading; and a recent picture landing during a reference load does not touch the globe
    const SEP = Date.UTC(2026, 8, 8, 11, 0, 0), o = await mk({ clock: SEP + 3600000, asset: { [SRC.mask.file]: { delay: 9000 } } });
    await o.p.goto(BASE + '/sources.html', { waitUntil: 'domcontentloaded' }); o.hub.image = await paintSun(o.p); o.hub.meta = recentMeta('A', SEP);
    await open(o);
    await o.p.waitForFunction(() => document.getElementById('sg-globe').dataset.image === 'A', null, { timeout: 25000 }).catch(() => {});
    await o.p.waitForFunction(() => document.getElementById('sg-globe').dataset.map, null, { timeout: 8000 }).catch(() => {});
    const f2 = await o.p.evaluate(() => ({ st: SunGlobe.refState(), map: document.getElementById('sg-globe').dataset.map, img: document.getElementById('sg-globe').dataset.image }));
    ok('F2 a recent picture that lands while Reference is loading does not paint the globe', f2.st === 'loading' && f2.map === 'plain' && f2.img === 'A', f2);
    o.hub.meta = null; await o.p.clock.fastForward(2 * 3600000 + 60000); await o.p.waitForTimeout(300);
    ok('F2 its limit passes while Reference is loading: dropped', (await o.p.evaluate(() => SunGlobe.shown())) === null);
    await o.ctx.close();
  }

  // ---------- H. failure paths at the boundaries this code controls (rev 2: GPT R1, R2)
  /** In-page fault hooks, installed before the page's scripts: texture constructions and disposals counted on the library's own
   * Texture class; window.__fail.cfg makes setting an sRGB colour space throw; window.__fail.map makes binding a 2048-wide canvas
   * texture to the globe's material throw; unhandled rejections and errors are recorded. */
  const FAULTS = () => { window.__fail = { cfg: false, map: false }; window.__tx = { made: 0, freed: 0 }; window.__unhandled = [];
    addEventListener('unhandledrejection', e => window.__unhandled.push(String(e.reason && e.reason.message || e.reason)));
    addEventListener('error', e => window.__unhandled.push(String(e.message)));
    const iv = setInterval(() => { const P = window.SunGlobe && SunGlobe._probe && SunGlobe._probe(); if (!P) return; clearInterval(iv);
      const mat = P.globe.globeMaterial(), Tex = mat.map.constructor, proto = Tex.prototype;
      if (!proto.__hooked) { proto.__hooked = true; const d = proto.dispose; proto.dispose = function () { if (!this.__gone) { this.__gone = true; window.__tx.freed++; } return d.call(this); };
        Object.defineProperty(proto, 'colorSpace', { configurable: true, get() { return this.__cs; }, set(v) { if (this.__cs === undefined) window.__tx.made++; if (v === 'srgb' && window.__fail.cfg) { this.__cs = this.__cs || ''; throw new Error('injected colour-space failure'); } this.__cs = v; } }); }
      let m = mat.map; Object.defineProperty(mat, 'map', { configurable: true, get() { return m; }, set(v) { if (window.__fail.map && v && v.image && v.image.width === 2048 && v.image.tagName === 'CANVAS') throw new Error('injected map placement failure'); m = v; } });
      window.__hooked = true; }, 5); };
  const mkF = async opt => { const o = await mk(opt); await o.p.addInitScript(FAULTS); return o; };
  const hooked = o => o.p.waitForFunction(() => window.__hooked === true, null, { timeout: 30000 }).catch(() => {});
  { // H1 reference placement fails: contained, coherent, freed once, no unhandled rejection; retry works
    const A = { [SRC.mask.file]: { delay: 2500 } }, o = await mkF({ asset: A }); await open(o); await hooked(o);
    await o.p.evaluate(() => { window.__fail.map = true; });
    await settled(o); await o.p.waitForTimeout(400);
    const r = await o.p.evaluate(() => ({ st: SunGlobe.refState(), words: document.getElementById('sg-state').textContent, why: document.getElementById('sg-times').textContent, map: document.getElementById('sg-globe').dataset.map, on: SunGlobe.mapOn(), stats: SunRef.stats(), un: window.__unhandled }));
    ok('H1 placement failure: state "failed", "Reference picture unavailable" with the reason, plain globe, mask off', r.st === 'failed' && r.words === 'Reference picture unavailable' && /could not be placed on the globe: injected map placement failure/.test(r.why) && r.map === 'plain' && r.on === 0, r);
    ok('H1 …both prepared textures freed exactly once (made 2, freed 2), bitmaps closed, and no unhandled rejection', r.stats.made === 2 && r.stats.freed === 2 && r.stats.live === 0 && r.stats.openBitmaps === 0 && r.un.length === 0, r);
    await o.p.evaluate(() => { window.__fail.map = false; }); A[SRC.mask.file].delay = 0;
    await o.p.click('input[name="sg-mode"][value="reference"]'); await settled(o); await o.p.waitForTimeout(300);
    ok('H1 the next selection retries and shows the reference', (await o.p.evaluate(() => SunGlobe.refState())) === 'ready' && (await o.p.evaluate(() => document.getElementById('sg-globe').dataset.map)) === 'reference' && (await stats(o)).live === 2);
    await o.ctx.close();
  }
  { // H2 texture configuration fails inside the loader: textures made are freed, bitmaps closed
    const A = { [SRC.mask.file]: { delay: 2500 } }, o = await mkF({ asset: A }); await open(o); await hooked(o);
    await o.p.evaluate(() => { window.__fail.cfg = true; });
    await settled(o); await o.p.waitForTimeout(300);
    const r = await o.p.evaluate(() => ({ st: SunGlobe.refState(), why: document.getElementById('sg-times').textContent, stats: SunRef.stats(), un: window.__unhandled }));
    ok('H2 a texture that fails while being configured: "failed" with the reason, and the loader frees what it made (live 0, bitmaps closed)', r.st === 'failed' && /injected colour-space failure/.test(r.why) && r.stats.made >= 1 && r.stats.live === 0 && r.stats.openBitmaps === 0 && r.un.length === 0, r);
    await o.ctx.close();
  }
  { // H3 the recent picture's texture fails while being configured: freed from construction; plain globe; not retried every tick
    const SEP = Date.UTC(2026, 8, 8, 11, 0, 0), o = await mkF({ clock: SEP + 3600000 });
    await o.p.goto(BASE + '/sources.html', { waitUntil: 'domcontentloaded' }); o.hub.image = await paintSun(o.p); o.hub.meta = recentMeta('A', SEP);
    await open(o); await settled(o); await hooked(o);
    await o.p.waitForFunction(() => document.getElementById('sg-globe').dataset.image === 'A', null, { timeout: 25000 }).catch(() => {});
    const before = await o.p.evaluate(() => ({ ...window.__tx }));
    // R1a: the page's timers are paused before the switch, so no periodic or deadline tick can run; the words must be right at once
    await o.p.clock.pauseAt(new Date((await o.p.evaluate(() => Date.now())) + 1000));
    await o.p.evaluate(() => { window.__fail.cfg = true; }); await o.p.click('input[name="sg-mode"][value="recent"]');
    const now0 = await o.p.evaluate(() => ({ map: document.getElementById('sg-globe').dataset.map, st: document.getElementById('sg-state').textContent, t: document.getElementById('sg-times').textContent }));
    ok('H3 (R1a) straight after the failed switch, before any tick: plain globe and "No recent picture" with the reason, never the picture\'s file time', now0.map === 'plain' && now0.st === 'No recent picture' && /could not be placed on the globe here: injected colour-space failure/.test(now0.t) && !/^File updated at /.test(now0.t), now0);
    await o.p.clock.resume();
    await o.p.evaluate(() => SunGlobe.tick()); await o.p.evaluate(() => SunGlobe.tick());
    const r = await o.p.evaluate(() => ({ tx: { ...window.__tx }, map: document.getElementById('sg-globe').dataset.map, live: SunGlobe.recentTexLive(), st: document.getElementById('sg-state').textContent, t: document.getElementById('sg-times').textContent, un: window.__unhandled }));
    ok('H3 recent texture fails while being configured: plain globe, "No recent picture" with the reason, the texture freed (made = freed), tried once only', r.map === 'plain' && !r.live && r.st === 'No recent picture' && /could not be placed on the globe here: injected colour-space failure/.test(r.t) && r.tx.made - before.made === 1 && r.tx.freed - before.freed === 1 && r.un.length === 0, { before, r });
    await o.ctx.close();
  }
  { // H4 one file of the pair fails: its sibling request is cancelled, in both orders; late responses change nothing
    for (const [name, fast, slow] of [['picture fails, mask pending', SRC.texture.file, SRC.mask.file], ['mask fails, picture pending', SRC.mask.file, SRC.texture.file]]) {
      const A = { [fast]: { status: 404 }, [slow]: { delay: 5000 } }, o = await mk({ asset: A }); const aborted = []; o.ctx.on('requestfailed', q => { if (q.url().includes(slow)) aborted.push(q.failure() && q.failure().errorText); });
      await open(o); await settled(o); await o.p.waitForTimeout(700);
      const r1 = { aborted: [...aborted], st: await o.p.evaluate(() => SunGlobe.refState()), stats: await stats(o) };
      await o.p.waitForTimeout(5000);
      ok(`H4 ${name}: the sibling request is cancelled at once (net::ERR_ABORTED) and nothing is left (live 0, bitmaps closed)`, r1.st === 'failed' && r1.aborted.length === 1 && /ABORTED/.test(r1.aborted[0]) && r1.stats.live === 0 && r1.stats.openBitmaps === 0, r1);
      ok(`H4 ${name}: after the sibling's would-be arrival nothing changed`, (await o.p.evaluate(() => SunGlobe.refState())) === 'failed' && (await stats(o)).live === 0 && (await T(o, '#sg-state')) === 'Reference picture unavailable');
      await o.ctx.close();
    }
    // the loader on its own (no caller signal): its own controller cancels the sibling
    const A = { [SRC.texture.file]: { status: 404 }, [SRC.mask.file]: { delay: 5000 } }, o = await mk({ asset: A }); const aborted = [];
    o.ctx.on('requestfailed', q => { if (q.url().includes(SRC.mask.file)) aborted.push(q.failure() && q.failure().errorText); });
    await open(o); await settled(o); await o.p.waitForTimeout(700); aborted.length = 0;
    const r = await o.p.evaluate(async () => { const Tex = SunGlobe._probe().globe.globeMaterial().map.constructor; try { await SunRef.prepare({ deadline: performance.now() + 15000, Tex }); return 'resolved'; } catch (e) { return e.message; } });
    await o.p.waitForTimeout(700);
    ok('H4 SunRef.prepare called with no signal: the failed pair still cancels its sibling', /could not be loaded/.test(r) && aborted.length === 1 && /ABORTED/.test(aborted[0]) && (await stats(o)).openBitmaps === 0, { r, aborted });
    await o.ctx.close();
  }

  // ---------- G. keyboard, focus, reduced motion, narrow screen, no WebGL
  {
    const o = await mk(); await open(o); await settled(o);
    await o.p.focus('input[name="sg-mode"][value="reference"]'); await o.p.keyboard.press('ArrowRight'); await o.p.waitForTimeout(400);
    ok('G arrow key on the radios selects Recent; focus stays on the radio', (await o.p.evaluate(() => SunGlobe.mode())) === 'recent' && (await o.p.evaluate(() => document.activeElement.name + ':' + document.activeElement.value)) === 'sg-mode:recent');
    await o.p.keyboard.press('ArrowLeft'); await settled(o); await o.p.waitForTimeout(300);
    ok('G and back to Reference', (await o.p.evaluate(() => SunGlobe.mode())) === 'reference' && (await o.p.evaluate(() => SunGlobe.refState())) === 'ready');
    await o.p.focus('#sg-craft'); await o.p.keyboard.press('Space'); await o.p.waitForTimeout(200);
    ok('G the which-spacecraft toggle works from the keyboard', (await o.p.evaluate(() => SunGlobe.craft())) === true);
    await o.p.focus('#sg-reset'); await o.p.keyboard.press('Enter'); await o.p.waitForTimeout(200);
    ok('G Reset from the keyboard clears the toggle and keeps focus on Reset', (await o.p.evaluate(() => SunGlobe.craft())) === false && (await o.p.evaluate(() => document.activeElement.id)) === 'sg-reset');
    await o.p.evaluate(() => SunGlobe.point(30, 0)); await o.p.click('#sg-near');
    const v = await o.p.evaluate(() => SunGlobe.view());
    ok('G reduced motion (and always): the view jumps, no animation', Math.abs(v.lng - 92.86) < 0.01);
    await o.ctx.close();
  }
  {
    const o = await mk({ w: 360 }); await open(o); await settled(o); await o.p.waitForTimeout(400);
    const m = await o.p.evaluate(() => ({ sw: document.documentElement.scrollWidth, opts: document.getElementById('sg-opts').getBoundingClientRect().right, radios: [...document.querySelectorAll('#sg-opts label')].map(l => l.getBoundingClientRect().height) }));
    ok('G 360 px: no sideways scroll; the choices fit and are at least 40 px tall', m.sw <= 360 && m.opts <= 360 && m.radios.every(h => h >= 40), m);
    await o.ctx.close();
  }
  {
    const o = await mk({ noGL: true }); await o.p.goto(BASE + '/sun.html', { waitUntil: 'domcontentloaded' }); await o.p.waitForTimeout(1500);
    ok('G no WebGL: text only — globe and choices hidden, the reason given, the help text kept', (await T(o, '#sg-state')) === 'Sun globe unavailable' && await o.p.isHidden('#sg-globe') && await o.p.isHidden('#sg-opts') && /no WebGL/.test(await T(o, '#sg-why')) && (await o.p.evaluate(() => document.querySelector('#sun-globe .cscale').textContent)).includes('not calibrated brightness') && (await stats(o)).started === 0);
    await o.ctx.close();
  }

  await b.close();
  console.log(`sun-reference-ui: ${pass} passed, ${fail} failed${BREAK ? ' (BREAK=' + BREAK + ')' : ''}`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('FAIL crashed', e && e.stack); process.exit(1); });
