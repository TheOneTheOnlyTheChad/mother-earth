/* Moon 12b: focused lifecycle tests for GPT's preview review R1 and R2 (moonpts.js), real globe.gl 2.45.0 under SwiftShader.
 *  L1 R1 cold load: preparation that crosses the 20 s limit (the page's clock is moved 21 s on inside the library's own object creation)
 *     is not shown, subscribes nothing and leaves no particle object; retry then succeeds; camera, science map, Lit as now, LRO path unchanged
 *  L2 R1 cached reopening: the same with the file already in memory
 *  L3 R1 + R2a held/partial preparation inside the library: its object creation fails part-way, so the drawing never completes; the
 *     (shortened) deadline settles it; objects already made are removed and freed; retry succeeds
 *  L4 R2a partial registration then a thrown step: the sets are handed over, then a later setter throws; everything handed over is taken
 *     back and freed; retry succeeds
 *  L5 R2b delayed removal: the library's removal of replaced objects is held 2.5 s (the old give-up horizon was about 0.6 s); old objects
 *     are not freed while still in the scene, and are each freed exactly once after they leave; the replacement stays valid
 *  L6 off then immediate reopen, and 25 rapid frame/return selections: subscriptions do not accumulate; every object made is current or
 *     freed exactly once; renderer geometries return to the one-drawing level; other layers unchanged
 *  L7 depth testing stays on for every marker set (only stacking order and depth writing differ)
 *  L8 the readout is not displayed when off (computed style, not only the hidden property)
 *  L9 colour bin rounding equals the height texture builder's (numpy half-to-even) for every whole metre −9,000..+11,000, tie included
 * Each object the library makes is counted at creation and its geometry's dispose events are counted, so "exactly once" is measured.
 * Run: node phase1/moon-lolapts-lifecycle.test.cjs [base-url]   BREAK=oldcommit|olddrawn|oldhorizon must each fail (the old faults). */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const { execFileSync } = require('child_process');
const BASE = process.argv[2] || 'http://127.0.0.1:8899'; const BREAK = process.env.BREAK || '';
const ROOT = path.join(__dirname, '..');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
let pass = 0, fail = 0;
const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 500) : ''); } };
const log = [];

(async () => {
  const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mk = async (opt = {}) => {
    const ctx = await br.newContext({ viewport: { width: 1000, height: 900 }, reducedMotion: 'reduce' });
    await ctx.route(/fonts\.googleapis|workers\.dev/, r => r.abort());
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    await ctx.route('**/moonpts.js*', r => { let s = fs.readFileSync(path.join(ROOT, 'moonpts.js'), 'utf8');
      const B = (a, b) => { if (!s.includes(a)) throw new Error('break pattern missing: ' + a); s = s.replace(a, b); };
      if (opt.deadline) B('DEADLINE_MS = 20000', 'DEADLINE_MS = ' + opt.deadline);
      if (BREAK === 'oldcommit') { B(' await Promise.race([settled(gen, ctl, t0), deadline]);', '');
        B("      if (ctl.signal.aborted || performance.now() - t0 > DEADLINE_MS) throw new Why('it took longer than ' + DEADLINE_MS / 1000 + ' seconds');\n      S.state = 'shown';", "      S.state = 'shown';"); }
      if (BREAK === 'olddrawn') { B('S.live = s; S.sets = s.length; S.drawn = true;', 'S.live = s; S.sets = s.length;');
        B(".particlesColor('color'); kick(); }", ".particlesColor('color'); S.drawn = true; kick(); }");
        B('const had = S.live.length > 0 || (g && (g.particlesData() || []).some(d => d[MINE]));', 'const had = S.drawn;'); }
      if (BREAK === 'oldhorizon') { B('const kick = () => {', 'const kick = () => { S.tries = 0;');
        B('if (waiting || S.live.some(d => !objOf(d))) S.reapT', 'if ((waiting || S.live.some(d => !objOf(d))) && ++S.tries < 20) S.reapT'); }
      r.fulfill({ status: 200, contentType: 'application/javascript', body: s }); });
    // the page's monotonic clock can be moved on by the test (a stall without waiting 20 s of real time)
    await ctx.addInitScript(() => { const real = performance.now.bind(performance); window.__skew = 0; performance.now = () => real() + window.__skew; });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
    await p.goto(BASE + '/moon.html');
    await p.waitForFunction(() => document.getElementById('mg-globe').dataset.ready === '1', null, { timeout: 40000 });
    await p.waitForFunction(() => !document.getElementById('mg-pts').disabled, null, { timeout: 5000 });
    // instrument Object3D.add: count every particle object the library makes and every dispose of its geometry; optional faults
    await p.evaluate(() => { const g = window.MoonGlobe.globe(); const O3 = Object.getPrototypeOf(Object.getPrototypeOf(g.scene()));
      const T = window.__T = { made: [], stall: 0, throwAfter: -1, n: 0 }; const add0 = O3.add;
      O3.add = function (o) { if (o && o.__globeObjType === 'particles' && arguments.length === 1) {
          if (T.throwAfter >= 0 && T.n++ >= T.throwAfter) throw new Error('test: creation fails part-way');
          if (!o.__cnt) { o.__cnt = { disp: 0 }; T.made.push(o); if (o.geometry) o.geometry.addEventListener('dispose', () => o.__cnt.disp++); }
          if (T.stall) { window.__skew += T.stall; T.stall = 0; } }
        return add0.apply(this, arguments); }; });
    return { ctx, p, errs };
  };
  const st = p => p.evaluate(() => window.MoonPts.state());
  const click = async (p, id) => { await p.click('#' + id); };
  /** After a failure the button still reads "hide": one press closes, the next opens again (the page's retry). */
  const retry = async p => { await click(p, 'mg-pts'); await click(p, 'mg-pts'); await waitOpen(p); };
  const waitOpen = p => p.waitForFunction(() => window.MoonPts.state().state !== 'loading', null, { timeout: 40000 });
  /** Everything a test asks of the resources: made, in scene (ours), freed counts, double frees, current objects intact. */
  const res = p => p.evaluate(() => { const g = window.MoonGlobe.globe(), T = window.__T; const mine = o => o.__data && o.__data.__mgpts;
    let inScene = 0; g.scene().traverse(o => { if (o.__globeObjType === 'particles' && mine(o)) inScene++; });
    const live = new Set((g.particlesData() || []).filter(d => d.__mgpts).map(d => d.__threeObjParticles).filter(Boolean));
    const made = T.made.filter(mine); let freedOnce = 0, twice = 0, currentFreed = 0, stale = 0;
    for (const o of made) { if (o.__cnt.disp === 1) freedOnce++; if (o.__cnt.disp > 1) twice++; if (live.has(o) && o.__cnt.disp) currentFreed++; if (!live.has(o) && !o.__cnt.disp) stale++; }
    return { made: made.length, inScene, live: live.size, freedOnce, twice, currentFreed, stale, ourData: (g.particlesData() || []).filter(d => d.__mgpts).length,
      geoms: g.renderer().info.memory.geometries, subs: window.MoonGlobe.height.subscribers(), otherData: (g.particlesData() || []).filter(d => !d.__mgpts).length,
      depthTest: [...live].every(o => o.material && o.material.depthTest === true) }; });
  const others = p => p.evaluate(() => { const m = window.MoonGlobe, g = m.globe(); return JSON.stringify({ view: m.view(), light: m.light().state, lit: m.light().on,
    lro: m.lro().on, paths: g.pathsData().length, height: window.MoonHeight && window.MoonHeight.state().phase,
    map: g.globeMaterial().map && g.globeMaterial().map.uuid }); });
  const clean = (r, label) => { ok(label + ' no particle object of ours left in the scene or the data', r.inScene === 0 && r.ourData === 0 && r.live === 0, r);
    ok(label + ' every object made was freed exactly once', r.made > 0 && r.freedOnce === r.made && r.twice === 0, r); };

  // ---------- L1 cold load, preparation crosses the limit
  { const { ctx, p, errs } = await mk(); await p.waitForTimeout(500); const o0 = await others(p), g0 = (await res(p)).geoms;
    await p.evaluate(() => { window.__T.stall = 21000; }); await click(p, 'mg-pts'); await waitOpen(p);
    let s = await st(p); log.push({ L1: s });
    ok('L1 R1 cold: preparation past the limit is not shown', s.state === 'failed' && /longer than 20 seconds/.test(s.why) && !s.subscribed && !s.drawn, s);
    await p.waitForTimeout(600); let r = await res(p); clean(r, 'L1'); ok('L1 subscribers back to the height layer alone', r.subs === 1, r);
    ok('L1 renderer geometries back to before', r.geoms === g0, { g0, now: r.geoms });
    ok('L1 camera, science map, Lit as now, LRO path unchanged', (await others(p)) === o0);
    await retry(p); s = await st(p); await p.waitForTimeout(300); r = await res(p);
    ok('L1 retry succeeds', s.state === 'shown' && s.subscribed && r.live === s.sets && r.currentFreed === 0, { s, r });
    ok('L1 retry left the other layers unchanged', (await others(p)) === o0);
    ok('L7 depth testing on for every marker set', r.depthTest === true, r);
    ok('L1 no page errors', errs.length === 0, errs); await ctx.close(); }

  // ---------- L2 cached reopening, preparation crosses the limit
  { const { ctx, p, errs } = await mk(); const o0 = await others(p);
    await click(p, 'mg-pts'); await waitOpen(p); await click(p, 'mg-pts'); await p.waitForTimeout(600);
    const g0 = (await res(p)).geoms;
    await p.evaluate(() => { window.__T.stall = 21000; }); await click(p, 'mg-pts'); await waitOpen(p);
    let s = await st(p); log.push({ L2: s });
    ok('L2 R1 cached: preparation past the limit is not shown', s.cached && s.state === 'failed' && /longer than 20 seconds/.test(s.why) && !s.subscribed, s);
    await p.waitForTimeout(600); let r = await res(p); clean(r, 'L2'); ok('L2 geometries back to the closed level', r.geoms === g0, { g0, now: r.geoms });
    await retry(p); s = await st(p);
    ok('L2 retry succeeds; other layers unchanged', s.state === 'shown' && (await others(p)) === o0, s);
    const hid = await p.evaluate(() => { const e = document.getElementById('mg-pts-read'); return { h: e.hidden }; });
    await click(p, 'mg-pts'); await p.waitForTimeout(200);
    ok('L8 readout not displayed when off (computed style)', await p.evaluate(() => getComputedStyle(document.getElementById('mg-pts-read')).display === 'none'), hid);
    ok('L2 no page errors', errs.length === 0, errs); await ctx.close(); }

  // ---------- L3 creation fails part-way inside the library (held preparation); shortened deadline settles it
  { const { ctx, p, errs } = await mk({ deadline: 3000 }); await p.waitForTimeout(500); const o0 = await others(p), g0 = (await res(p)).geoms;
    await p.evaluate(() => { window.__T.throwAfter = 40; window.__T.n = 0; }); const t = Date.now(); await click(p, 'mg-pts'); await waitOpen(p);
    let s = await st(p); const took = Date.now() - t; log.push({ L3: s, took });
    ok('L3 held preparation: settled by the deadline, not shown', s.state === 'failed' && /longer than 3 seconds/.test(s.why) && !s.subscribed && took < 6000, { s, took });
    await p.evaluate(() => { window.__T.throwAfter = -1; }); await p.waitForTimeout(800); let r = await res(p);
    ok('L3 objects made before the failure existed (partial registration)', r.made >= 40, r); clean(r, 'L3');
    ok('L3 geometries back to before', r.geoms === g0, { g0, now: r.geoms });
    await retry(p); s = await st(p);
    ok('L3 retry succeeds; other layers unchanged', s.state === 'shown' && (await others(p)) === o0, s);
    ok('L3 only the injected creation failures as page errors', errs.every(e => /creation fails part-way/.test(e)), errs); await ctx.close(); }

  // ---------- L4 sets handed over, then a later step throws
  { const { ctx, p, errs } = await mk(); await p.waitForTimeout(500); const o0 = await others(p), g0 = (await res(p)).geoms;
    await p.evaluate(() => { const g = window.MoonGlobe.globe(), f = g.particlesColor; let once = true;
      g.particlesColor = function (...a) { if (a.length && once) { once = false; throw new Error('test: a later step fails'); } return f.apply(this, a); }; });
    await click(p, 'mg-pts'); await waitOpen(p); let s = await st(p); log.push({ L4: s });
    ok('L4 R2a a thrown step after registration: failed, nothing drawn', s.state === 'failed' && !s.drawn && s.sets === 0 && !s.subscribed, s);
    await p.waitForTimeout(800); let r = await res(p);
    // the sets were handed over before the throw; taken back before the library's next tick, so it made nothing (or freed what it made)
    ok('L4 everything handed over was taken back: none of ours in the data or the scene, anything made freed once', r.ourData === 0 && r.inScene === 0 && r.freedOnce === r.made && r.twice === 0, r);
    ok('L4 geometries back to before', r.geoms === g0, { g0, now: r.geoms });
    await retry(p); s = await st(p);
    ok('L4 retry succeeds; other layers unchanged', s.state === 'shown' && (await others(p)) === o0, s);
    ok('L4 no page errors', errs.length === 0, errs); await ctx.close(); }

  // ---------- L5 library removal held beyond the old horizon
  { const { ctx, p, errs } = await mk(); await click(p, 'mg-pts'); await waitOpen(p); await p.waitForTimeout(300);
    const base = await res(p);
    await p.evaluate(() => { const g = window.MoonGlobe.globe(); const old = (g.particlesData() || []).filter(d => d.__mgpts).map(d => d.__threeObjParticles);
      window.__old = old; const grp = old[0].parent, rm = grp.remove; window.__grp = grp; window.__rm = rm;
      grp.remove = function (...a) { setTimeout(() => rm.apply(grp, a), 2500); return this; }; });
    await click(p, 'mg-pts-next');
    await p.waitForTimeout(1000);
    const mid = await p.evaluate(() => ({ inScene: window.__old.filter(o => o.parent).length, disp: window.__old.reduce((a, o) => a + o.__cnt.disp, 0), n: window.__old.length }));
    ok('L5 R2b at 1 s (past the old horizon) the held old objects are still in the scene and not freed', mid.inScene === mid.n && mid.disp === 0, mid);
    await p.waitForTimeout(3500);
    const end = await p.evaluate(() => ({ inScene: window.__old.filter(o => o.parent).length, once: window.__old.filter(o => o.__cnt.disp === 1).length, n: window.__old.length }));
    ok('L5 after the late removal every old object left the scene and was freed exactly once', end.inScene === 0 && end.once === end.n, end);
    const r = await res(p), s = await st(p);
    ok('L5 the replacement stays valid (current objects in the scene, none freed)', s.state === 'shown' && r.live === s.sets && r.currentFreed === 0 && r.twice === 0 && r.stale === 0, { r, s });
    await p.evaluate(() => { window.__grp.remove = window.__rm; });
    ok('L5 no page errors', errs.length === 0, errs); await ctx.close(); }

  // ---------- L6 off then immediate reopen; rapid selections
  { const { ctx, p, errs } = await mk(); const o0 = await others(p);
    await click(p, 'mg-pts'); await waitOpen(p); await p.waitForTimeout(400); const one = await res(p);
    await click(p, 'mg-pts'); await click(p, 'mg-pts'); await waitOpen(p);
    for (let k = 0; k < 25; k++) { const ret = k % 3 === 2 && await p.evaluate(() => !document.getElementById('mg-pts-ret').disabled);
      await click(p, ret ? 'mg-pts-ret' : k % 5 === 4 ? 'mg-pts-prev' : 'mg-pts-next'); }
    await p.waitForTimeout(1200); const r = await res(p), s = await st(p);
    ok('L6 off + immediate reopen, then 25 selections: shown, one subscription', s.state === 'shown' && s.subscribed && r.subs === 2, { s, subs: r.subs });
    ok('L6 every object made is current or freed exactly once', r.stale === 0 && r.twice === 0 && r.currentFreed === 0 && r.freedOnce + r.live === r.made, r);
    ok('L6 owned objects equal the current sets', s.owned === s.sets && r.live === s.sets, { s, r });
    ok('L6 renderer geometries within the one-drawing level (selection adds the two ring sets)', r.geoms <= one.geoms + 2, { one: one.geoms, now: r.geoms });
    await click(p, 'mg-pts'); await p.waitForTimeout(800); const z = await res(p);
    ok('L6 closing frees everything; geometries below the first drawing', z.inScene === 0 && z.stale === 0 && z.twice === 0 && z.geoms < one.geoms && z.subs === 1, z);
    const nv = j => { const o = JSON.parse(j); delete o.view; return JSON.stringify(o); };   // frame stepping turns the globe by design (D9 note)
    ok('L6 other layers unchanged (the camera is turned by frame stepping)', nv(await others(p)) === nv(o0), [await others(p), o0]);
    ok('L6 no page errors', errs.length === 0, errs); await ctx.close(); }

  // ---------- L9 bin rounding, every whole metre, against numpy (the height texture builder's rule)
  { const js = fs.readFileSync(path.join(ROOT, 'moonpts.js'), 'utf8');
    const half = new Function(js.match(/const half = (.*?);\n/)[0] + js.match(/const lutIndex = (.*?);\n/)[0] + 'return lutIndex;')();
    const py = execFileSync('python3', ['-I', '-c', 'import numpy as np; h=np.arange(-9000,11001); print(",".join(map(str,np.clip(np.round((h+9000)/20000*253),0,253).astype(int))))'], { maxBuffer: 1 << 24 }).toString().trim().split(',').map(Number);
    let bad = 0; for (let h = -9000; h <= 11000; h++) if (half(h) !== py[h + 9000]) bad++;
    ok('L9 colour bin equals numpy half-to-even for all 20,001 whole metres (the +1,000 m tie → 126)', bad === 0 && half(1000) === 126, { bad, tie: half(1000) }); }

  await br.close();
  fs.writeFileSync('/tmp/lifecycle-states.json', JSON.stringify(log, null, 1));
  console.log(`${pass}/${pass + fail} passed`); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('FAIL harness', e && e.stack); process.exit(1); });
