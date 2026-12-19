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
 * BREAK=<name> serves a weakened sunglobe.js; each must fail: no-pause no-resume resume-before-fresh control-resumes canvas-shown */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const cp = require('child_process');
const BASE = 'http://127.0.0.1:8899', HUB = 'https://mother-earth.chadoberholzer.workers.dev', BREAK = process.env.BREAK || '', ROOT = path.join(__dirname, '..');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const { PNG } = require('/home/claude/spike/node_modules/pngjs');
const CAT = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-sun-2024-12-R1.json'));
const FX = JSON.parse(cp.execFileSync('node', ['--no-warnings', path.join(ROOT, 'phase1/skycraft-fixture.mjs'), '2026-11-13T05:07:00Z'], { encoding: 'utf8' }));
const SUNPNG = (() => { const W = 1024, p = new PNG({ width: W, height: W }); for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, d = Math.hypot(x - 512, y - 512) <= 480;
  p.data[i] = d ? 255 : 0; p.data[i + 1] = d ? 150 : 0; p.data[i + 2] = d ? 40 : 0; p.data[i + 3] = 255; } return PNG.sync.write(p); })();
let SG = fs.readFileSync(path.join(ROOT, 'sunglobe.js'), 'utf8');
const BREAKS = {
  'no-pause': ["if (!paused) { globe.pauseAnimation(); cv.style.visibility = 'hidden'; paused = true; } return; }", "if (!paused) { cv.style.visibility = 'hidden'; paused = true; } return; }"],
  'no-resume': ["paused = false; globe.resumeAnimation();", "paused = false;"],
  'resume-before-fresh': ["    tick(); if (dead) return;\n    globe.width(W).height(el.clientHeight); paused = false; globe.resumeAnimation();\n",
    "    globe.width(W).height(el.clientHeight); paused = false; globe.resumeAnimation(); cv.style.visibility = ''; tick();\n"],
  'control-resumes': ["const set = (lat, lng, a) => { if (!globe) return;", "const set = (lat, lng, a) => { if (!globe) return; globe.resumeAnimation();"],
  'canvas-shown': ["if (!paused) { globe.pauseAnimation(); cv.style.visibility = 'hidden'; paused = true; } return; }", "if (!paused) { globe.pauseAnimation(); paused = true; } return; }"],
};
if (BREAK) { const b = BREAKS[BREAK]; if (!b || !SG.includes(b[0])) { console.log('FAIL  break did not apply: ' + BREAK); process.exit(1); } SG = SG.replace(b[0], b[1]); }
let pass = 0, fail = 0; const MEAS = {};
const ok = (n, c, got) => { if (c) pass++; else { fail++; console.log(`FAIL  ${n}${got !== undefined ? '\n      got: ' + JSON.stringify(got).slice(0, 500) : ''}`); } };
for (const ev of ['uncaughtException', 'unhandledRejection']) process.on(ev, e => { console.log('FAIL  suite stopped on an error: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); process.exit(1); });

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mk = async (q = '', o = {}) => {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }), H = { 'access-control-allow-origin': '*' };
    await ctx.route(/fonts\.googleapis/, r => r.abort());
    await ctx.route('**/unpkg.com/globe.gl**', async r => { if (o.libGate) await o.libGate; r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }); });
    await ctx.route(HUB + '/**', r => { const u = new URL(r.request().url()).pathname;
      if (u.startsWith('/catalogue/')) return r.fulfill({ status: 200, headers: H, contentType: 'application/json', body: CAT });
      if (u === '/snapshot/skycraft/meta') return r.fulfill({ status: 200, headers: H, contentType: 'application/json', body: FX.meta });
      if (u.startsWith('/snapshot/skycraft/')) return r.fulfill({ status: 200, headers: H, contentType: 'application/json', body: Buffer.from(FX.snapshot, 'base64') });
      if (u === '/snapshot/sunface/meta') { const now = Date.now(), age = (o.ageS || 1800) * 1000, iso = ms => new Date(ms).toISOString();
        const im = { id: 'FX1', file: 'sun.jpg', path: '/snapshot/sunface/FX1/sun.jpg', type: 'image/png', bytes: SUNPNG.length, sha256: 'x', w: 1024, h: 1024, observed_at: null, file_updated: iso(now - age), retrieved_at: iso(now - age + 60000) };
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
    return { ctx, p, errs };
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
    // emulated hidden document while the globe is in view
    await settle(p, 'shown'); await p.evaluate(() => { window.__vis = 'hidden'; document.dispatchEvent(new Event('visibilitychange')); }); await settle(p, 'hidden'); const dh = await count(p); MEAS.full_doc_hidden_emulated_2s = dh;
    ok('2 emulated hidden document: <= 2 frames (emulation, not a real background tab)', dh <= 2, dh);
    await p.evaluate(() => { window.__vis = 'visible'; document.dispatchEvent(new Event('visibilitychange')); }); await settle(p, 'shown'); const dv = await count(p);
    ok('2 emulated return to visible: drawing resumes (>= 30)', dv >= 30, dv);
    ok('2 no page error', errs.length === 0, errs); await ctx.close(); }

  // ---------- 3. Expiry while paused, with timers held (Playwright clock: system time jumped, no timer run)
  { const { ctx, p, errs } = await mk('', { clock: true, ageS: 10800 - 300 });
    await p.evaluate(() => { const r = document.querySelector('input[name="sg-mode"][value="recent"]'); r.click(); });
    await p.waitForFunction(() => document.getElementById('sg-globe').dataset.image === 'FX1', null, { timeout: 15000 }).catch(() => {});
    ok('3 Recent picture shown before the pause', await p.evaluate(() => document.getElementById('sg-globe').dataset.image === 'FX1'));
    await tile(p, 'parker'); await settle(p, 'hidden');
    await p.clock.setSystemTime(new Date(Date.now() + 10 * 60000));   // ten minutes on: five past the limit; no timer runs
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
    ok('4 no page error', errs.length === 0, errs); await ctx.close(); }

  // ---------- 5. Fallbacks and the disclosed degraded case
  { const { ctx, p, errs } = await mk('', { failTiles: true });
    await p.waitForFunction(() => window.__stDead, null, { timeout: 20000 }).catch(() => {});
    const s = await count(p); ok('5 host fails to load: the full page is used and its globe draws (>= 30)', !!(await p.evaluate(() => window.__stDead)) && s >= 30, [await p.evaluate(() => window.__stDead), s]);
    ok('5 no page error', errs.length === 0, errs); await ctx.close(); }
  { const { ctx, p } = await mk('', { noIO: true });
    await tile(p, 'parker'); await p.waitForTimeout(1500); const h = await count(p); MEAS.no_io_stage_hidden_2s = h;
    ok('5 without IntersectionObserver (disclosed degraded case): a hidden stage is NOT paused, as before this change', h >= 30, h);
    await p.evaluate(() => { window.__vis = 'hidden'; document.dispatchEvent(new Event('visibilitychange')); }); await settle(p, 'hidden'); const dh = await count(p);
    ok('5 without IntersectionObserver: an (emulated) hidden document still pauses (<= 2)', dh <= 2, dh); await ctx.close(); }

  await b.close();
  console.log('MEASUREMENTS ' + JSON.stringify(MEAS));
  console.log(`${fail ? 'FAIL' : 'PASS'}  sun-pause-preview${BREAK ? ' [BREAK=' + BREAK + ']' : ''}: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
