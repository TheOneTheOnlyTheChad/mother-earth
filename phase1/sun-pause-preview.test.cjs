/* Sun globe idle pausing (SUN-COMPLETION-ASSESSMENT rev 2 §2.2, WP3; GPT recheck 19 Dec clarifications), preview suite.
 * Real sun.html / sun-tiles.js / sunglobe.js served from this tree on 8899; real globe.gl 2.45.0 (SwiftShader, headless desktop Chromium).
 * Hub routed to pinned fixtures (Parker example, skycraft read, a painted sunface picture). Nothing is fetched from the network.
 * What is measured, and how:
 *   frames   renderer.info.render.frame (three.js counts every render() call) read 2 s apart, after a SETTLED window: the canvas
 *            visibility the gate sets has been observed in the expected state, then 500 ms more. Thresholds: hidden <= 2, shown >= 30.
 *            A settled count says nothing about frames during a transition.
 *   reveal   from the reveal action (page clock, performance.now() taken just before it) to (a) the first ACTUAL renderer draw after it
 *            (renderer.render wrapped to timestamp its first call; the page's picture state recorded there) and (b) the first VISIBLE
 *            frame: the moment the gate shows the canvas again (a MutationObserver on its style), with canvas and container sizes and
 *            the picture state recorded there. Correct size and valid content are separate assertions.
 *   retained a MutationObserver on the globe stage records the canvas's visibility at the moment the stage is unhidden (before the
 *            browser can paint it): it must be 'hidden', so the last frame drawn before the pause cannot be shown.
 *   expiry   Playwright's clock (installed for the page): the picture is shown in Recent, the stage hidden, then the system time is
 *            jumped past the age limit WITHOUT running timers (a delayed background timer). The stale state must still be present
 *            before the reveal (proof the timers had not run), and gone at the first draw.
 *   hidden document  EMULATED (document.visibilityState overridden and a visibilitychange dispatched); not a real background tab.
 * Run: (python3 -m http.server 8899 --bind 127.0.0.1 &); NODE_PATH=/opt/npm-tools/node_modules node phase1/sun-pause-preview.test.cjs
 * BREAK=<name> serves a weakened sunglobe.js; each must fail: no-pause no-resume resume-before-fresh control-resumes canvas-shown
 *   width-only show-on-limit no-generation no-draw-wait slow-resume no-fail-stop
 * Rev 3 (GPT rev 2 recheck): after the exhausted-size failure the renderer stays stopped, through later page, tile, control and resize events.
 * Rev 2 (GPT preview review R1-R3): size/draw guard, superseded reveals and the exhausted-wait failure (section 6); no-IntersectionObserver
 *   recovery paths (section 7); timing asserted: first draw <= 100 ms everywhere; first visible frame <= 100 ms for ordinary reveals, and
 *   for the late-start first reveal <= 250 ms, a PROPOSED bounded exception pending Chad (not an accepted target). Missing times fail. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const cp = require('child_process');
const BASE = 'http://127.0.0.1:8899', HUB = 'https://mother-earth.chadoberholzer.workers.dev', BREAK = process.env.BREAK || '', ROOT = path.join(__dirname, '..');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const { PNG } = require('/home/claude/spike/node_modules/pngjs');
const CAT = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-sun-2024-12-R1.json'));
const FX = JSON.parse(cp.execFileSync('node', ['--no-warnings', path.join(ROOT, 'phase1/skycraft-fixture.mjs'), '2026-11-13T05:07:00Z'], { encoding: 'utf8' }));
const SUNPNG = (() => { const W = 1024, p = new PNG({ width: W, height: W }); for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, d = Math.hypot(x - 512, y - 512) <= 480;
  p.data[i] = d ? 255 : 0; p.data[i + 1] = d ? 150 : 0; p.data[i + 2] = d ? 40 : 0; p.data[i + 3] = 255; } return PNG.sync.write(p); })();
let SG = fs.readFileSync(path.join(ROOT, 'sunglobe.js'), 'utf8');
const BREAKS = {   // each: list of [from, to] edits to sunglobe.js
  'no-pause': [["if (!paused) { globe.pauseAnimation(); cv.style.visibility = 'hidden';", "if (!paused) { cv.style.visibility = 'hidden';"]],
  'no-resume': [["fit(); paused = 0; globe.resumeAnimation();", "fit(); paused = 0;"]],
  'resume-before-fresh': [["    tick(); if (dead) return;\n    const g = ++gen", "    const g = ++gen"], ["fit(); paused = 0; globe.resumeAnimation();", "fit(); paused = 0; globe.resumeAnimation(); tick();"]],
  'control-resumes': [["const set = (lat, lng, a) => { if (!globe) return;", "const set = (lat, lng, a) => { if (!globe) return; globe.resumeAnimation();"]],
  'canvas-shown': [["if (!paused) { globe.pauseAnimation(); cv.style.visibility = 'hidden';", "if (!paused) { globe.pauseAnimation();"]],
  'width-only': [[" && cv.clientHeight == el.clientHeight) {", ") {"]],
  'show-on-limit': [["return globe.pauseAnimation(), fail('The globe could not be sized.');", "return cv.style.visibility = '';"]],
  'no-generation': [["if (g - gen || paused || dead) return;", "if (paused || dead) return;"]],
  'no-draw-wait': [["if (f < 0) f = k; else if (k > f) return cv.style.visibility = '';", "return cv.style.visibility = '';"]],
  'no-fail-stop': [["return globe.pauseAnimation(), fail('The globe could not be sized.');", "return fail('The globe could not be sized.');"]],
  'slow-resume': [["fit(); paused = 0; globe.resumeAnimation();", "paused = 0; setTimeout(() => { fit(); globe.resumeAnimation(); }, 150);"]],
};
if (BREAK) { const b = BREAKS[BREAK]; if (!b) { console.log('FAIL  unknown break ' + BREAK); process.exit(1); }
  for (const [a, z] of b) { if (!SG.includes(a)) { console.log('FAIL  break did not apply: ' + BREAK); process.exit(1); } SG = SG.replace(a, z); } }
let pass = 0, fail = 0; const MEAS = {};
const ok = (n, c, got) => { if (c) pass++; else { fail++; console.log(`FAIL  ${n}${got !== undefined ? '\n      got: ' + JSON.stringify(got).slice(0, 500) : ''}`); } };
for (const ev of ['uncaughtException', 'unhandledRejection']) process.on(ev, e => { console.log('FAIL  suite stopped on an error: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); process.exit(1); });

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mk = async (q = '', o = {}) => {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }), H = { 'access-control-allow-origin': '*' };
    await ctx.route(/fonts\.googleapis/, r => r.abort());
    await ctx.route('**/unpkg.com/globe.gl**', async r => { if (o.libGate) await o.libGate; r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }); });
    const hub = { shift: 0, t0: Date.now() };   // the fixture hub's clock (moved with a page-clock jump) and a fixed file time
    await ctx.route(HUB + '/**', r => { const u = new URL(r.request().url()).pathname;
      if (u.startsWith('/catalogue/')) return r.fulfill({ status: 200, headers: H, contentType: 'application/json', body: CAT });
      if (u === '/snapshot/skycraft/meta') return r.fulfill({ status: 200, headers: H, contentType: 'application/json', body: FX.meta });
      if (u.startsWith('/snapshot/skycraft/')) return r.fulfill({ status: 200, headers: H, contentType: 'application/json', body: Buffer.from(FX.snapshot, 'base64') });
      if (u === '/snapshot/sunface/meta') { const now = Date.now() + hub.shift, fu = hub.t0 - (o.ageS || 1800) * 1000, iso = ms => new Date(ms).toISOString();
        const im = { id: 'FX1', file: 'sun.jpg', path: '/snapshot/sunface/FX1/sun.jpg', type: 'image/png', bytes: SUNPNG.length, sha256: 'x', w: 1024, h: 1024, observed_at: null, file_updated: iso(fu), retrieved_at: iso(fu + 60000) };
        return r.fulfill({ status: 200, headers: H, contentType: 'application/json', body: JSON.stringify({ schema: 1, layer: 'sunface', image: im, previous: null, last_checked: iso(now), last_attempt: null, age_limit_s: 10800, now: iso(now) }) }); }
      if (u === '/snapshot/sunface/FX1/sun.jpg') return r.fulfill({ status: 200, headers: H, contentType: 'image/png', body: SUNPNG });
      return r.fulfill({ status: 404, headers: H, body: '' }); });
    await ctx.route('**/sunglobe.js*', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: SG }));
    if (o.failTiles) await ctx.route('**/sun-tiles.js*', r => r.fulfill({ status: 500, body: '' }));
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 300)));
    if (o.clock) await p.clock.install({ time: new Date() });
    await p.addInitScript(noIO => {
      window.__vis = 'visible'; Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => window.__vis });
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => window.__vis === 'hidden' });
      if (noIO) delete window.IntersectionObserver;
    }, !!o.noIO);
    await p.goto(BASE + '/sun.html' + q, { waitUntil: 'domcontentloaded' });
    if (!o.noWait) await p.waitForFunction(() => { const g = document.getElementById('sg-globe'); return g && g.dataset.ready === '1' && window.SunGlobe && SunGlobe._probe && SunGlobe._probe(); }, null, { timeout: 30000 });
    if (!o.noWait) await p.waitForTimeout(800);
    return { ctx, p, errs, hub };
  };
  // page helpers
  const frame = p => p.evaluate(() => { const P = SunGlobe._probe(); return P ? P.globe.renderer().info.render.frame : -1; });
  const cvVis = p => p.evaluate(() => { const P = SunGlobe._probe(); return P ? P.globe.renderer().domElement.style.visibility : null; });
  const settle = async (p, want) => { await p.waitForFunction(w => { const P = SunGlobe._probe(); return P && (P.globe.renderer().domElement.style.visibility === 'hidden') === (w === 'hidden'); }, want, { timeout: 10000 }).catch(() => {}); await p.waitForTimeout(500); };
  const count = async p => { const a = await frame(p); await p.waitForTimeout(2000); return (await frame(p)) - a; };
  // tiles are chosen by a DOM click (no Playwright auto-scroll); choosing a globe tile also brings the globe into view in the same task,
  // so "reveal" means stage shown AND in the viewport (the gate's rule)
  const tile = (p, v) => p.evaluate(v => { document.querySelector(`.st-tile[data-v="${v}"]`).click();
    if (/^(reference|recent|spacecraft)$/.test(v)) document.getElementById('sg-globe').scrollIntoView({ block: 'center' }); }, v);
  // arm the reveal probe: t0 taken by the caller, t1 at the first actual draw; state and size at that draw; canvas visibility when the stage is unhidden
  const arm = p => p.evaluate(() => { const P = SunGlobe._probe(), r = P.globe.renderer(), el = document.getElementById('sg-globe'), stg = el.closest('.st-stage');
    const W = window.__rv = { t0: null, t1: null, t2: null, at: null, vis: null, unhide: null };
    if (stg) new MutationObserver((m, o) => { if (!stg.hidden) { W.unhide = r.domElement.style.visibility; o.disconnect(); } }).observe(stg, { attributes: true, attributeFilter: ['hidden'] });
    new MutationObserver((m, o) => { if (W.t0 !== null && W.t2 == null && r.domElement.style.visibility === '') { W.t2 = performance.now();
      W.vis = { image: el.dataset.image, state: document.getElementById('sg-state').textContent, map: el.dataset.map, cw: r.domElement.clientWidth, ch: r.domElement.clientHeight, ew: el.clientWidth, eh: el.clientHeight }; o.disconnect(); } })
      .observe(r.domElement, { attributes: true, attributeFilter: ['style'] });
    const orig = r.render; r.render = function (...a) { const out = orig.apply(this, a); if (W.t0 !== null && W.t1 === null) { W.t1 = performance.now();
      W.at = { image: el.dataset.image, state: document.getElementById('sg-state').textContent, map: el.dataset.map, cw: r.domElement.clientWidth, ch: r.domElement.clientHeight, ew: el.clientWidth, eh: el.clientHeight, visAtDraw: r.domElement.style.visibility }; r.render = orig; } return out; }; });
  const fin = v => typeof v === 'number' && Number.isFinite(v);
  const timing = (label, rv, visMax) => { const d = rv && fin(rv.t1) && fin(rv.t0) ? rv.t1 - rv.t0 : NaN, v = rv && fin(rv.t2) && fin(rv.t0) ? rv.t2 - rv.t0 : NaN;
    ok(`${label}: first actual draw <= 100 ms after the reveal`, fin(d) && d <= 100, d); ok(`${label}: first visible frame <= ${visMax} ms after the reveal`, fin(v) && v <= visMax, v); };
  const reveal = async (p, act) => { await arm(p); await p.evaluate(() => { window.__rv.t0 = performance.now(); }); await act(); await p.waitForFunction(() => window.__rv.t1 !== null && window.__rv.t2 !== null, null, { timeout: 10000 }).catch(() => {}); return p.evaluate(() => window.__rv); };

  // ---------- 1. Viewer: hide the globe's stage, reveal it, ten cycles
  { const { ctx, p, errs } = await mk();
    const shown0 = await count(p); MEAS.viewer_shown_2s = shown0; ok('1 viewer, globe shown: drawing continues (>= 30 frames in 2 s)', shown0 >= 30, shown0);
    await tile(p, 'parker'); await settle(p, 'hidden'); const hid = await count(p); MEAS.viewer_stage_hidden_2s = hid;
    ok('1 viewer, globe stage hidden (Parker tile): settled frames <= 2 in 2 s; canvas hidden', hid <= 2 && (await cvVis(p)) === 'hidden', [hid, await cvVis(p)]);
    const rv = await reveal(p, () => tile(p, 'reference')); MEAS.viewer_reveal = { first_draw_ms: rv.t1 !== null ? +(rv.t1 - rv.t0).toFixed(1) : null, first_visible_ms: rv.t2 !== null ? +(rv.t2 - rv.t0).toFixed(1) : null };
    ok('1 reveal: an actual renderer draw follows the reveal (timed on the page clock)', rv.t1 !== null, rv);
    ok('1 reveal: the canvas was still hidden when the stage was unhidden (the retained frame cannot be painted)', rv.unhide === 'hidden', rv.unhide);
    ok('1 reveal: at the first visible frame the canvas fills its container', rv.vis && rv.vis.cw === rv.vis.ew && rv.vis.ch === rv.vis.eh && rv.vis.cw > 0, rv.vis);
    timing('1 viewer reveal', rv, 100);
    await settle(p, 'shown'); const sh = await count(p); ok('1 after the reveal drawing continues (>= 30 frames in 2 s)', sh >= 30, sh);
    const cyc = []; for (let k = 0; k < 10; k++) { await tile(p, 'measured'); await settle(p, 'hidden'); const h = await count(p); await tile(p, 'reference'); await settle(p, 'shown'); const s = await count(p); cyc.push([h, s]); }
    MEAS.viewer_cycles = cyc; ok('1 ten stage hide/reveal cycles: each hidden <= 2, each shown >= 30', cyc.every(([h, s]) => h <= 2 && s >= 30), cyc);
    // controls while hidden must not resume; while shown they draw
    await tile(p, 'wispr'); await settle(p, 'hidden'); const f0 = await frame(p);
    await p.evaluate(() => { for (const id of ['sg-west', 'sg-zin', 'sg-near']) document.getElementById(id).click(); for (const r of document.querySelectorAll('input[name="sg-mode"]')) { r.click(); r.dispatchEvent(new Event('change', { bubbles: true })); } });
    await p.waitForTimeout(2500); const hc = (await frame(p)) - f0; MEAS.controls_while_hidden_frames_2_5s = hc;
    ok('1 controls used while the stage is hidden do not resume drawing (<= 2 frames)', hc <= 2 && (await cvVis(p)) === 'hidden', [hc, await cvVis(p)]);
    await p.evaluate(() => { const r = document.querySelector('input[name="sg-mode"][value="reference"]'); r.click(); });
    await tile(p, 'reference'); await settle(p, 'shown'); const pv0 = await p.evaluate(() => SunGlobe._probe().globe.pointOfView().lng);
    await p.click('#sg-west'); await p.waitForTimeout(300); const pv1 = await p.evaluate(() => SunGlobe._probe().globe.pointOfView().lng);
    ok('1 a control used while shown turns the globe and drawing continues', Math.abs(pv1 - pv0) > 1 && (await count(p)) >= 30, [pv0, pv1]);
    ok('1 no page error', errs.length === 0, errs); await ctx.close(); }

  // ---------- 2. Full page: scroll away and back, ten cycles
  { const { ctx, p, errs } = await mk('?design=full');
    const s0 = await count(p); ok('2 full page at the top: drawing (>= 30 frames in 2 s)', s0 >= 30, s0);
    const cyc = []; for (let k = 0; k < 10; k++) { await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await settle(p, 'hidden'); const h = await count(p);
      await p.evaluate(() => document.getElementById('sg-globe').scrollIntoView({ block: 'center' })); await settle(p, 'shown'); const s = await count(p); cyc.push([h, s]); }
    MEAS.full_scroll_cycles = cyc; ok('2 ten scroll-away/return cycles: scrolled away <= 2, returned >= 30', cyc.every(([h, s]) => h <= 2 && s >= 30), cyc);
    await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await settle(p, 'hidden');
    const rv = await reveal(p, () => p.evaluate(() => document.getElementById('sg-globe').scrollIntoView({ block: 'center' })));
    MEAS.full_reveal = { first_draw_ms: rv.t1 !== null ? +(rv.t1 - rv.t0).toFixed(1) : null, first_visible_ms: rv.t2 !== null ? +(rv.t2 - rv.t0).toFixed(1) : null };
    ok('2 return by scrolling: an actual draw follows, then the canvas is shown filling its container', rv.t1 !== null && rv.vis && rv.vis.cw === rv.vis.ew && rv.vis.ch === rv.vis.eh && rv.vis.cw > 0, rv);
    timing('2 scroll reveal', rv, 100);
    // emulated hidden document while the globe is in view
    await settle(p, 'shown'); await p.evaluate(() => { window.__vis = 'hidden'; document.dispatchEvent(new Event('visibilitychange')); }); await settle(p, 'hidden'); const dh = await count(p); MEAS.full_doc_hidden_emulated_2s = dh;
    ok('2 emulated hidden document: <= 2 frames (emulation, not a real background tab)', dh <= 2, dh);
    await p.evaluate(() => { window.__vis = 'visible'; document.dispatchEvent(new Event('visibilitychange')); }); await settle(p, 'shown'); const dv = await count(p);
    ok('2 emulated return to visible: drawing resumes (>= 30)', dv >= 30, dv);
    ok('2 no page error', errs.length === 0, errs); await ctx.close(); }

  // ---------- 3. Expiry while paused, with timers held (Playwright clock: system time jumped, no timer run)
  { const { ctx, p, errs, hub } = await mk('', { clock: true, ageS: 10800 - 300 });
    await p.evaluate(() => { const r = document.querySelector('input[name="sg-mode"][value="recent"]'); r.click(); });
    await p.waitForFunction(() => document.getElementById('sg-globe').dataset.image === 'FX1', null, { timeout: 15000 }).catch(() => {});
    ok('3 Recent picture shown before the pause', await p.evaluate(() => document.getElementById('sg-globe').dataset.image === 'FX1'));
    await tile(p, 'parker'); await settle(p, 'hidden');
    hub.shift = 10 * 60000; await p.clock.setSystemTime(new Date(Date.now() + 10 * 60000));   // ten minutes on (page and fixture hub): five past the limit; no timer runs
    const before = await p.evaluate(() => ({ image: document.getElementById('sg-globe').dataset.image, state: document.getElementById('sg-state').textContent }));
    ok('3 the stale state is still present before the reveal (the age timers had not run)', before.image === 'FX1', before);
    const rv = await reveal(p, () => tile(p, 'recent'));
    ok('3 at the first draw after the reveal the expired picture is gone: no image, "No recent picture", plain map', rv.at && rv.at.image === '' && /No recent picture/.test(rv.at.state) && rv.at.map === 'plain', rv.at);
    ok('3 at the first visible frame: still no expired picture, and the canvas fills its container', rv.vis && rv.vis.image === '' && rv.vis.map === 'plain' && rv.vis.cw === rv.vis.ew && rv.vis.cw > 0, rv.vis);
    ok('3 the canvas was hidden when the stage was unhidden', rv.unhide === 'hidden', rv.unhide);
    ok('3 no page error', errs.length === 0, errs); await ctx.close(); }

  // ---------- 4. Late start: the globe library arrives while the stage is hidden
  { let release; const libGate = new Promise(r => { release = r; });
    const { ctx, p, errs } = await mk('', { libGate, noWait: true });
    await p.waitForSelector('.st-tile[data-v="parker"]', { timeout: 15000 }); await tile(p, 'parker');
    release(); await p.waitForFunction(() => { const g = document.getElementById('sg-globe'); return g.dataset.ready === '1' && window.SunGlobe._probe && SunGlobe._probe(); }, null, { timeout: 30000 });
    await settle(p, 'hidden'); const h = await count(p); MEAS.late_start_hidden_2s = h;
    ok('4 started while hidden: settled frames <= 2, canvas hidden', h <= 2 && (await cvVis(p)) === 'hidden', h);
    const rv = await reveal(p, () => tile(p, 'reference'));
    MEAS.late_start_reveal = { first_draw_ms: rv.t1 !== null ? +(rv.t1 - rv.t0).toFixed(1) : null, first_visible_ms: rv.t2 !== null ? +(rv.t2 - rv.t0).toFixed(1) : null, size_at_first_draw: rv.at && [rv.at.cw, rv.at.ch], box: rv.at && [rv.at.ew, rv.at.eh] };
    ok('4 first reveal: an actual draw, then the first visible frame fills its container (a first draw at the old size stays hidden)', rv.t1 !== null && rv.vis && rv.vis.cw === rv.vis.ew && rv.vis.ch === rv.vis.eh && rv.vis.cw > 0, [rv.at, rv.vis]);
    timing('4 late-start first reveal (visible: proposed exception <= 250 ms, pending Chad)', rv, 250);
    ok('4 no page error', errs.length === 0, errs); await ctx.close(); }

  // ---------- 5. Fallbacks and the disclosed degraded case
  { const { ctx, p, errs } = await mk('', { failTiles: true });
    await p.waitForFunction(() => window.__stDead, null, { timeout: 20000 }).catch(() => {});
    const s = await count(p); ok('5 host fails to load: the full page is used and its globe draws (>= 30)', !!(await p.evaluate(() => window.__stDead)) && s >= 30, [await p.evaluate(() => window.__stDead), s]);
    ok('5 no page error', errs.length === 0, errs); await ctx.close(); }
  // ---------- 6. Size/draw guard (R1): height-only mismatch, superseded reveals, exhausted wait
  const visLog = p => p.evaluate(() => { const cv = SunGlobe._probe().globe.renderer().domElement; window.__shows = [];
    new MutationObserver(() => { if (cv.style.visibility === '') { const el = document.getElementById('sg-globe'); window.__shows.push({ t: performance.now(), cw: cv.clientWidth, ch: cv.clientHeight, ew: el.clientWidth, eh: el.clientHeight }); } }).observe(cv, { attributes: true, attributeFilter: ['style'] }); });
  const stub = (p, dims) => p.evaluate(d => { const g = SunGlobe._probe().globe; window.__orig = window.__orig || { w: g.width, h: g.height };
    for (const k of d) g[k] = function (v) { return v === undefined ? window.__orig[k === 'width' ? 'w' : 'h'].call(g) : g; }; }, dims);
  const unstub = p => p.evaluate(() => { const g = SunGlobe._probe().globe; g.width = window.__orig.w; g.height = window.__orig.h; });
  const jsTile = (p, v) => p.evaluate(v => { document.querySelector(`.st-tile[data-v="${v}"]`).click(); if (v === 'reference') document.getElementById('sg-globe').scrollIntoView({ block: 'center' }); }, v);
  { const { ctx, p, errs } = await mk(); await visLog(p);
    await jsTile(p, 'parker'); await settle(p, 'hidden');
    // both setters stubbed (globe.gl's width setter re-applies its stored height), then a height the fit cannot correct
    await stub(p, ['width', 'height']); await p.evaluate(() => SunGlobe._probe().globe.renderer().setSize(558, 900));
    await jsTile(p, 'reference'); await p.waitForTimeout(700);
    const mid = await p.evaluate(() => ({ vis: SunGlobe._probe().globe.renderer().domElement.style.visibility, shows: window.__shows.length, avail: SunGlobe.drawn().available }));
    ok('6 height-only mismatch: the canvas stays hidden while its height differs from its box (no wrong-size reveal)', mid.vis === 'hidden' && mid.shows === 0 && mid.avail, mid);
    await unstub(p); await p.evaluate(() => { const el = document.getElementById('sg-globe'); SunGlobe._probe().globe.renderer().setSize(el.clientWidth, el.clientHeight); });
    await p.waitForFunction(() => window.__shows.length > 0, null, { timeout: 5000 }).catch(() => {});
    const sh = await p.evaluate(() => window.__shows); MEAS.height_mismatch_then_fixed_first_show = sh[0] || null;
    ok('6 once the height is corrected, the canvas is shown, filling its box at that moment', sh.length >= 1 && sh[0].cw === sh[0].ew && sh[0].ch === sh[0].eh, sh);
    ok('6 no page error', errs.length === 0, errs); await ctx.close(); }
  { const { ctx, p } = await mk(); await visLog(p);   // superseded reveal: the earlier reveal's wait must not count towards the later one
    await jsTile(p, 'parker'); await settle(p, 'hidden'); await stub(p, ['width', 'height']); await p.evaluate(() => SunGlobe._probe().globe.renderer().setSize(1440, 900));
    await jsTile(p, 'reference'); await p.waitForTimeout(600);
    // pause and resume in ONE task (emulated page hidden, then visible): the first reveal's wait loop never sees the pause, so only the
    // generation check can retire it
    const f0 = await frame(p), t0 = Date.now();
    await p.evaluate(() => { window.__vis = 'hidden'; document.dispatchEvent(new Event('visibilitychange')); window.__vis = 'visible'; document.dispatchEvent(new Event('visibilitychange')); });
    await p.waitForFunction(() => !SunGlobe.drawn().available, null, { timeout: 8000 }).catch(() => {});
    const dt = Date.now() - t0, f1 = await frame(p), end = await p.evaluate(() => ({ avail: SunGlobe.drawn().available, state: document.getElementById('sg-state').textContent, why: document.getElementById('sg-why').textContent, shows: window.__shows.length }));
    MEAS.superseded_then_exhausted = { ms_after_second_reveal: dt, frames_after_second_reveal: f1 - f0, end };
    ok('6 exhausted wait: a globe that cannot be sized fails closed ("Sun globe unavailable", with the reason) and is never shown at the wrong size', !end.avail && /Sun globe unavailable/.test(end.state) && /could not be sized/.test(end.why) && end.shows === 0, end);
    ok('6 superseded reveal: the failure counts only the latest reveal\'s wait (>= 75 frames after it; the earlier reveal had waited about 36)', f1 - f0 >= 75, f1 - f0);
    // after the failure the renderer is stopped, and later events cannot restart it (GPT rev 2 recheck)
    await p.waitForTimeout(500); const a0 = await count(p);
    await p.evaluate(() => { window.__vis = 'hidden'; document.dispatchEvent(new Event('visibilitychange')); window.__vis = 'visible'; document.dispatchEvent(new Event('visibilitychange'));
      for (const v of ['parker', 'reference', 'recent', 'reference']) document.querySelector(`.st-tile[data-v="${v}"]`).click();
      for (const id of ['sg-west', 'sg-zin', 'sg-near']) document.getElementById(id).click();
      for (const r of document.querySelectorAll('input[name="sg-mode"]')) r.click();
      document.getElementById('sg-globe').scrollIntoView({ block: 'center' }); window.SunGlobe.resize(); });
    await p.setViewportSize({ width: 1300, height: 860 }); await p.waitForTimeout(400); await p.setViewportSize({ width: 1440, height: 900 }); await p.waitForTimeout(500);
    const a1 = await count(p), after = await p.evaluate(() => ({ avail: SunGlobe.drawn().available, state: document.getElementById('sg-state').textContent, shows: window.__shows.length }));
    MEAS.after_failure_frames_2s = { settled: a0, after_events: a1, after };
    ok('6 after the failure the renderer is stopped: 0 frames in a settled 2 s', a0 === 0, a0);
    ok('6 page hidden/visible, tile choices, controls, mode radios, SunGlobe.resize() and a window resize do not restart it (0 frames in 2 s; still unavailable; never shown)', a1 === 0 && !after.avail && after.shows === 0, [a1, after]);
    await ctx.close(); }

  // ---------- 7. Without IntersectionObserver (R2): the disclosed contract is page visibility only; recovery paths
  { const { ctx, p } = await mk('', { noIO: true });
    await tile(p, 'parker'); await p.waitForTimeout(1500); const h = await count(p); MEAS.no_io_stage_hidden_2s = h;
    ok('7 no IntersectionObserver: a hidden stage is NOT paused (as released)', h >= 30, h);
    await p.evaluate(() => { window.__vis = 'hidden'; document.dispatchEvent(new Event('visibilitychange')); }); await settle(p, 'hidden'); const dh = await count(p);
    ok('7 no IntersectionObserver: an (emulated) hidden document pauses (<= 2)', dh <= 2, dh);
    await p.evaluate(() => { window.__vis = 'visible'; document.dispatchEvent(new Event('visibilitychange')); }); await p.waitForTimeout(800);
    const mid = await p.evaluate(() => ({ vis: SunGlobe._probe().globe.renderer().domElement.style.visibility })); const md = await count(p);
    ok('7 no IntersectionObserver: document visible again while the stage is still hidden: drawing resumes, as released', md >= 30, [md, mid]);
    await tile(p, 'reference'); await p.waitForTimeout(800); const v = await p.evaluate(() => { const cv = SunGlobe._probe().globe.renderer().domElement, el = document.getElementById('sg-globe'); return { vis: cv.style.visibility, cw: cv.clientWidth, ch: cv.clientHeight, ew: el.clientWidth, eh: el.clientHeight }; });
    const s7 = await count(p); MEAS.no_io_doc_return_then_tile = { v, frames: s7 };
    ok('7 no IntersectionObserver: then choosing a globe tile (the visitor path, no test event) shows a drawing globe filling its box', v.vis === '' && v.cw === v.ew && v.ch === v.eh && v.cw > 0 && s7 >= 30, [v, s7]);
    await ctx.close(); }
  { let release; const libGate = new Promise(r => { release = r; });
    const { ctx, p } = await mk('', { libGate, noWait: true, noIO: true });
    await p.waitForSelector('.st-tile[data-v="parker"]', { timeout: 15000 }); await tile(p, 'parker');
    release(); await p.waitForFunction(() => document.getElementById('sg-globe').dataset.ready === '1' && window.SunGlobe._probe && SunGlobe._probe(), null, { timeout: 30000 });
    await p.waitForTimeout(800); const h = await count(p);
    ok('7 no IntersectionObserver, late start while the stage is hidden: not paused, not hidden (as released)', h >= 30 && (await cvVis(p)) !== 'hidden', [h, await cvVis(p)]);
    // As released: the host's resize sizes it. On exact main too, after a hidden late start globe.gl can ignore the first resize, and the
    // window-sized canvas stays until a later one (measured: about 4.3 s in a full-order run; about 150 ms in isolation). Pre-existing;
    // with IntersectionObserver the gate's guard re-fits and keeps it hidden instead (section 4). Bound here: 10 s.
    const t0 = Date.now(); await tile(p, 'reference');
    await p.waitForFunction(() => { const cv = SunGlobe._probe().globe.renderer().domElement, el = document.getElementById('sg-globe'); return cv.clientWidth === el.clientWidth && cv.clientHeight === el.clientHeight; }, null, { timeout: 10000 }).catch(() => {});
    const v = await p.evaluate(() => { const cv = SunGlobe._probe().globe.renderer().domElement, el = document.getElementById('sg-globe'); return { vis: cv.style.visibility, cw: cv.clientWidth, ch: cv.clientHeight, ew: el.clientWidth, eh: el.clientHeight }; });
    v.ms_to_size = Date.now() - t0; MEAS.no_io_late_start_tile = v;
    ok('7 no IntersectionObserver, late start then a globe tile (no test event): drawing, visible, filling its box within 10 s (as released)', v.vis !== 'hidden' && v.cw === v.ew && v.ch === v.eh && v.cw > 0 && (await count(p)) >= 30, v);
    await ctx.close(); }

  await b.close();
  console.log('MEASUREMENTS ' + JSON.stringify(MEAS));
  console.log(`${fail ? 'FAIL' : 'PASS'}  sun-pause-preview${BREAK ? ' [BREAK=' + BREAK + ']' : ''}: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
