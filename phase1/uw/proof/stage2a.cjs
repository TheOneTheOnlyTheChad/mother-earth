// Unified Workspace — Stage 2.a proof harness (internal proof branch). Real modules, real loaders, real network timing
// controlled only by route delays on the local server; no synthetic lifecycle events are dispatched by the tests or the host.
//   BASE=http://127.0.0.1:8899 node phase1/uw/proof/stage2a.cjs OUT.json [test ...]
// Audio: Chromium runs with --autoplay-policy=no-user-gesture-required, so a late play() that the host failed to stop
// WOULD be heard; that makes the late-audio checks stricter than a default browser (which might silently block it).
'use strict';
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:8899', MODE = process.env.MODE || 'proof';   // MODE=baseline: no host (section hidden by attribute)
const URL0 = BASE + (MODE === 'proof' ? '/signals.html?uw=proof' : '/signals.html');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'];
let browser;
async function page(opts = {}) {
  const ctx = await browser.newContext({ viewport: opts.viewport || { width: 1280, height: 900 } });
  const p = await ctx.newPage(); const reqs = [], errs = [];
  // errors are classified (GPT proof review R1): blocked external hosts and page-initiated cancellations are expected and
  // recorded; anything else (an uncaught page error, a console error that is not a resource-load line, a same-origin
  // request that failed other than by the page's own abort) is unexpected and fails the test
  const ex = { blockedExternal: [], cancelledByPage: [], resourceLines: 0 }; p.ex = ex;
  p.on('request', r => reqs.push({ url: r.url().replace(BASE, ''), t: Date.now() })); p.on('pageerror', e => errs.push('pageerror: ' + e.message));
  p.on('requestfailed', r => { const u = r.url(), f = (r.failure() || {}).errorText || '';
    if (!u.startsWith(BASE)) ex.blockedExternal.push(u.split('?')[0]); else if (/ERR_ABORTED/.test(f)) ex.cancelledByPage.push(u.replace(BASE, '')); else errs.push(`same-origin request failed: ${u.replace(BASE, '')} ${f}`); });
  p.on('console', m => { if (m.type() !== 'error') return; if (/^Failed to load resource/.test(m.text())) ex.resourceLines++; else errs.push('console: ' + m.text()); });
  await p.addInitScript(() => { window.__plays = []; document.addEventListener('play', e => window.__plays.push([performance.now(), e.target.currentSrc ? 'blob' : '?', e.target.closest('section') && e.target.closest('section').id]), true); });
  await p.route(/^https?:\/\/(?!127\.0\.0\.1|unpkg\.com|fonts\.)/, r => r.abort());
  const delays = []; p.delay = async (re, ms) => { const h = async r => { await sleep(ms); try { await r.continue(); } catch (e) { /* page gone */ } }; delays.push([re, h]); await p.route(re, h); };
  p.undelay = async () => { for (const [re, h] of delays.splice(0)) await p.unroute(re, h); };
  p.reqs = reqs; p.errs = errs; p.ctx = ctx; return p;
}
const go = async (p, hash) => { await p.goto(URL0 + (hash ? '#' + hash : '')); await p.waitForTimeout(600); };
// switch subject the way a visitor does: the subject link (proof), or the baseline equivalent (hide the section by attribute)
const to = async (p, k) => { if (MODE === 'proof') { await p.evaluate(k => { const a = document.querySelector(`.uw-subj a[href="#${k}"]`); a.click(); }, k); }
  else await p.evaluate(k => { for (const s of document.querySelectorAll('section.sg-obs')) s.hidden = s.id !== k; location.hash = '#' + k; }, k); await p.waitForTimeout(250); };
const S = (p, f, a) => p.evaluate(f, a);
const waitFor = async (p, fn, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await p.evaluate(fn)) return true; } catch (e) { /* module not there yet */ } await sleep(150); } return false; };
const plays = p => S(p, () => window.__plays.length);
const anyPlaying = p => S(p, () => [...document.querySelectorAll('audio')].some(a => !a.paused));
const loops = p => S(p, () => ({ sound: window.__sgSoundState ? window.__sgSoundState.loopOn : null }));
const count = (p, re) => p.reqs.filter(r => re.test(r.url)).length;
const collect = (...ps) => { const o = { blockedExternal: [], cancelledByPage: [], resourceLines: 0 }; for (const p of ps) if (p && p.ex) { o.blockedExternal.push(...new Set(p.ex.blockedExternal)); o.cancelledByPage.push(...p.ex.cancelledByPage); o.resourceLines += p.ex.resourceLines; } return o; };
const T = {};
const check = (out, name, ok, detail) => { out.checks.push({ name, ok: !!ok, detail }); };

// T1 §4 audio: play, leave, return → paused at the same position, no restart, no animation; leave during the main load
// (audio decode included) → usable Open, nothing late; return and open works.
T.T1_sound_pause_no_restart = async () => { const out = { checks: [] }; const p = await page(); await go(p, 'sound');
  await p.click('#sd-open'); check(out, 'loaded', await waitFor(p, () => window.__sgSoundState.state === 'ready'));
  await p.click('#sd-play'); await p.waitForTimeout(900); const before = await S(p, () => __sgSoundState.position);
  await to(p, 'gw'); await p.waitForTimeout(1200);
  const hid = await S(p, () => ({ playing: __sgSoundState.playing, pos: __sgSoundState.position, loop: __sgSoundState.loopOn, state: __sgSoundState.state }));
  check(out, 'left: not playing, loop stopped, still loaded', !hid.playing && !hid.loop && hid.state === 'ready', hid);
  await to(p, 'sound'); await p.waitForTimeout(800);
  const back = await S(p, () => ({ playing: __sgSoundState.playing, pos: __sgSoundState.position, msg: document.getElementById('sd-pmsg').textContent, cv: document.getElementById('sd-canvas').width }));
  check(out, 'returned: paused at the same position (no restart)', !back.playing && Math.abs(back.pos - hid.pos) < 0.01 && back.pos > 0.3, { before, ...back });
  await p.click('#sd-play'); await p.waitForTimeout(500); check(out, 'Play continues from the position', await S(p, () => __sgSoundState.playing && __sgSoundState.position > 0.3));
  // main load + decode pending: delay the FLAC, leave during it
  const p2 = await page(); await go(p2, 'sound'); await p2.delay(/nrs11-.*\.flac/, 3000);
  await p2.click('#sd-open'); await p2.waitForTimeout(600); await to(p2, 'gw'); await p2.waitForTimeout(4500);
  const c = await S(p2, () => ({ state: __sgSoundState.state, btn: !document.getElementById('sd-open').disabled && !document.getElementById('sd-open').hidden, status: document.getElementById('sd-status').textContent, plays: __plays.length, audio: document.querySelectorAll('#sd-view audio').length }));
  check(out, 'left during load: Open usable, nothing late (no audio element, no play)', c.state === 'idle' && c.btn && c.plays === 0 && c.audio === 0, c);
  await p2.undelay(); await to(p2, 'sound'); await p2.click('#sd-open'); check(out, 'return and Open again works', await waitFor(p2, () => __sgSoundState.state === 'ready'));
  out.errors = [...p.errs, ...p2.errs]; out.expectedErrors = collect(p,p2); await p.ctx.close(); await p2.ctx.close(); return out; };

// T2 loader pending: the module script is delayed; leaving cancels the loader; the late script evaluates but opens nothing;
// return offers Open; a retry adopts the cancelled script (one request, one initialiser) or uses the evaluated module.
T.T2_loader_pending = async () => { const out = { checks: [] }; const p = await page(); await go(p, 'gw');
  await p.delay(/signals-gw\.js/, 3000); await p.click('#gw-open'); await p.waitForTimeout(400); await to(p, 'sound'); await p.waitForTimeout(4000);
  const a = await S(p, () => ({ mod: !!window.__sgGw, state: window.__sgGwState && __sgGwState.state, view: document.getElementById('gw-view').hidden, btn: document.getElementById('gw-open').disabled, st: document.getElementById('gw-status').textContent }));
  check(out, 'late script evaluated but opened nothing; Open usable', a.mod && a.state === 'idle' && a.view && !a.btn, a);
  await to(p, 'gw'); await p.click('#gw-open'); check(out, 'return: Open works with the evaluated module', await waitFor(p, () => __sgGwState.state === 'ready'));
  check(out, 'one request for the module script', count(p, /signals-gw\.js/) === 1, count(p, /signals-gw\.js/));
  // adopt case: leave and return while the script is still in flight, then Open
  const q = await page(); await go(q, 'em'); await q.delay(/signals-landsat\.js/, 3000); await q.click('#em-open'); await q.waitForTimeout(300);
  await to(q, 'gw'); await q.waitForTimeout(300); await to(q, 'em'); await q.click('#em-open');
  check(out, 'retry while in flight adopts the cancelled script and opens', await waitFor(q, () => window.__sgLandsatState && __sgLandsatState.state === 'ready'));
  check(out, 'adopt: one script request, one script element', count(q, /signals-landsat\.js/) === 1 && await S(q, () => document.querySelectorAll('script[src*="signals-landsat.js"]').length <= 1), count(q, /signals-landsat\.js/));
  out.errors = [...p.errs, ...q.errs]; out.expectedErrors = collect(p,q); await p.ctx.close(); await q.ctx.close(); return out; };

// T3 GW counterexample (signals-gw.js clip job): Play with the clip delayed, leave before it can play → no play event ever,
// job cancelled; return → Play loads and plays.
T.T3_gw_late_clip = async () => { const out = { checks: [] }; const p = await page(); await go(p, 'gw');
  await p.click('#gw-open'); check(out, 'loaded', await waitFor(p, () => __sgGwState.state === 'ready'));
  await p.delay(/gw150914-H1-orig-8k\.flac/, 2500); await p.click('#gw-play'); await p.waitForTimeout(400);
  const j = await S(p, () => __sgGwState.job); await to(p, 'sound'); await p.waitForTimeout(3500);
  const a = await S(p, () => ({ job: __sgGwState.job, plays: __plays.length, playing: [...document.querySelectorAll('audio')].some(x => !x.paused), clips: __sgGwState.clips, msg: document.getElementById('gw-pmsg') && document.getElementById('gw-pmsg').textContent }));
  check(out, 'clip job was pending when leaving', j === true, j);
  check(out, 'no late audio: no play event, nothing playing', a.plays === 0 && !a.playing, a);
  if (MODE === 'proof') check(out, 'job cancelled, clip back to none', a.job === false && a.clips.H1_orig === 'none', a);
  if (MODE === 'proof') { await p.undelay(); await to(p, 'gw'); await p.click('#gw-play'); check(out, 'return: Play loads and plays', await waitFor(p, () => [...document.querySelectorAll('#gw audio')].some(x => !x.paused))); }
  out.errors = p.errs; out.expectedErrors = collect(p); await p.ctx.close(); return out; };

// T4 §3 → C4: leaving with C4 loading cancels C4 (usable); ready C4 is kept (same record, no refetch) and C4 is paused first.
T.T4_swell_c4 = async () => { const out = { checks: [] }; const p = await page(); await go(p, 'swell');
  await p.click('#sw-open'); check(out, '§3 loaded', await waitFor(p, () => __signals.state === 'ready'));
  await p.delay(/swelldir\/.*\.json/, 3000); await p.click('#swd-open'); await p.waitForTimeout(500); await to(p, 'gw'); await p.waitForTimeout(3500);
  const a = await S(p, () => ({ c4: window.__sgSwellDirState && __sgSwellDirState.state, sw: __signals.state, btn: !document.getElementById('swd-open').disabled, st: document.getElementById('swd-status').textContent }));
  check(out, 'C4 cancelled to usable, §3 kept', a.c4 === 'idle' && a.sw === 'ready' && a.btn, a);
  if (MODE === 'proof') { const log = await S(p, () => __uwHost.log.map(x => x[1]).filter(x => /^pause (C4|§3)/.test(x)).slice(-2)); check(out, 'C4 paused before §3', log.length === 2 && /C4/.test(log[0]) && /§3/.test(log[1]), log); }
  await p.undelay(); await to(p, 'swell'); await p.click('#swd-open'); check(out, 'C4 opens after return', await waitFor(p, () => __sgSwellDirState.state === 'ready'));
  const sel = await S(p, () => ({ sel: __signals.sel, pgen: __sgSwellDirState.pgen })), n0 = count(p, /swelldir\/.*\.json|swell\/.*\.json/);
  await to(p, 'gw'); await p.waitForTimeout(500); await to(p, 'swell'); await p.waitForTimeout(500);
  const b = await S(p, () => ({ sel: __signals.sel, pgen: __sgSwellDirState.pgen, c4: __sgSwellDirState.state, sw: __signals.state }));
  check(out, 'ready pair kept: same record, no refetch', b.c4 === 'ready' && b.sw === 'ready' && b.sel === sel.sel && b.pgen === sel.pgen && count(p, /swelldir\/.*\.json|swell\/.*\.json/) === n0, { sel, b });
  out.errors = p.errs; out.expectedErrors = collect(p); await p.ctx.close(); return out; };

// T5 §1 → C7: a pending C7 view switch is cancelled on leave and requested again on return; releasing Landsat releases C7.
T.T5_landsat_c7 = async () => { const out = { checks: [] }; const p = await page(); await go(p, 'em');
  await p.click('#em-open'); check(out, '§1 loaded', await waitFor(p, () => __sgLandsatState.state === 'ready'));
  await p.click('#s2-open'); check(out, 'C7 loaded', await waitFor(p, () => window.__sgS2pairState && __sgS2pairState.state === 'ready'));
  await p.delay(/s2pair\/nir-60m\.webp|s2pair\/reasons-nir/, 3000);
  await p.evaluate(() => document.querySelector('.em-vb[data-v="nir"]').click()); await p.waitForTimeout(400);
  const sw = await S(p, () => __sgS2pairState.switching); await to(p, 'gw'); await p.waitForTimeout(500);
  const a = await S(p, () => ({ switching: __sgS2pairState.switching, want: __sgS2pairState.want, view: __sgS2pairState.view }));
  check(out, 'C7 switch pending, then cancelled on leave (wanted view kept)', sw === true && a.switching === false && a.want === 'nir', { sw, ...a });
  await p.undelay(); await to(p, 'em');
  check(out, 'return: C7 fetches the wanted view again and shows it', await waitFor(p, () => __sgS2pairState.view === 'nir' && !__sgS2pairState.switching));
  if (MODE === 'proof') { await p.evaluate(() => __sgLandsat.release('test release')); await p.waitForTimeout(300);
    const r = await S(p, () => ({ l: __sgLandsatState.state, c7: __sgS2pairState.state, st: document.getElementById('s2-status').textContent }));
    check(out, 'Landsat release releases C7 ("Released")', r.l === 'idle' && r.c7 === 'idle' && /Released/.test(r.st), r); }
  out.errors = p.errs; out.expectedErrors = collect(p); await p.ctx.close(); return out; };

// T8 deep links and history: cold #gw; three subjects by link; Back/Forward follow; no audio; no refetch within the cap.
T.T8_deeplink_history = async () => { const out = { checks: [] }; const p = await page(); await go(p, 'gw');
  check(out, 'cold deep link #gw shows only §12B', await S(p, () => __uwHost.active === 'gw' && [...document.querySelectorAll('#sg-main > section')].filter(s => !s.hidden).map(s => s.id).join() === 'gw'));
  await p.click('#gw-open'); await waitFor(p, () => __sgGwState.state === 'ready');
  await to(p, 'sound'); await p.click('#sd-open'); await waitFor(p, () => __sgSoundState.state === 'ready');
  await to(p, 'swell'); await p.click('#sw-open'); await waitFor(p, () => __signals.state === 'ready');
  const n0 = p.reqs.length; const seq = [];
  for (const d of ['back', 'back', 'forward', 'forward']) { if (d === 'back') await p.goBack(); else await p.goForward(); await p.waitForTimeout(500);
    seq.push(await S(p, () => [location.hash, __uwHost.active, [...document.querySelectorAll('#sg-main > section')].filter(s => !s.hidden).map(s => s.id).join()])); }
  check(out, 'Back/Forward follow the subject (hash = active = only visible section)', seq.every(([h, a, v]) => h === '#' + a && v === a) && seq.map(x => x[1]).join() === 'sound,gw,sound,swell', seq);
  check(out, 'no refetch across the three retained subjects', p.reqs.slice(n0).filter(r => /assets\/|signals-.*\.js/.test(r.url)).length === 0, p.reqs.slice(n0).map(r => r.url));
  check(out, 'no audio started', (await plays(p)) === 0);
  await p.goto(URL0 + '#ionosphere'); await p.waitForTimeout(500);
  check(out, 'a subject outside the proof is named, with a link to the full page', await S(p, () => __uwHost.active === 'other' && !document.getElementById('uw-other').hidden && !!document.querySelector('#uw-other a[href="signals.html#ionosphere"]')));
  out.errors = p.errs; out.expectedErrors = collect(p); await p.ctx.close(); return out; };

// T9 retention: 4 subjects loaded → the least recently used inactive one is released (dependants first); the active
// subject and its dependency are never evicted; eviction explains itself and Open works; repeated cycles stay bounded.
T.T9_retention_lru = async () => { const out = { checks: [] }; const p = await page(); const cdp = await p.ctx.newCDPSession(p); await cdp.send('Performance.enable');
  const metrics = async () => { await cdp.send('HeapProfiler.collectGarbage'); const m = (await cdp.send('Performance.getMetrics')).metrics; const g = k => (m.find(x => x.name === k) || {}).value;
    return { heapMB: +(g('JSHeapUsedSize') / 1048576).toFixed(2), nodes: g('Nodes'), ...(await S(p, () => ({ canvases: document.querySelectorAll('canvas').length, audio: document.querySelectorAll('audio').length, held: __uwHost.held.join() }))) }; };
  await go(p, 'em'); const m0 = await metrics();
  await p.click('#em-open'); await waitFor(p, () => __sgLandsatState.state === 'ready'); await p.click('#s2-open'); await waitFor(p, () => __sgS2pairState.state === 'ready');
  await to(p, 'swell'); await p.click('#sw-open'); await waitFor(p, () => __signals.state === 'ready'); await p.click('#swd-open'); await waitFor(p, () => __sgSwellDirState.state === 'ready');
  await to(p, 'sound'); await p.click('#sd-open'); await waitFor(p, () => __sgSoundState.state === 'ready');
  const m3 = await metrics(); check(out, 'three subjects held', m3.held.split(',').length === 3, m3.held);
  await to(p, 'gw'); check(out, 'activating a 4th that holds nothing evicts nothing', (await S(p, () => __uwHost.evictions.length)) === 0);
  await p.click('#gw-open'); await waitFor(p, () => __sgGwState.state === 'ready'); await p.waitForTimeout(400);
  const e = await S(p, () => ({ ev: __uwHost.evictions, held: __uwHost.held, l: __sgLandsatState.state, c7: __sgS2pairState.state, emst: document.getElementById('em-status').textContent,
    note: document.getElementById('uw-note').textContent, log: __uwHost.log.map(x => x[1]).filter(x => /release/.test(x)) }));
  check(out, 'loading a 4th evicts the least recently used inactive subject (em), C7 before §1', e.ev.join() === 'em' && e.l === 'idle' && e.c7 === 'idle' && e.log.join() === 'release C7,release §1', e);
  check(out, 'eviction explains itself (status and host note)', /Released to keep at most three/.test(e.emst) && /Released/.test(e.note), e);
  check(out, 'active subject and the other two kept', e.held.join() === 'gw,sound,swell', e.held);
  const m4 = await metrics();
  await to(p, 'em'); await p.click('#em-open'); check(out, 'evicted subject reopens (reload)', await waitFor(p, () => __sgLandsatState.state === 'ready'));
  await p.waitForTimeout(400); check(out, 'reopening evicts the next least recently used (swell, C4 before §3)', (await S(p, () => __uwHost.evictions.join())) === 'em,swell' && (await S(p, () => __sgSwellDirState.state === 'idle' && __signals.state === 'idle')));
  // dependency inside the active subject is never evicted: with em active and C7 opened, C7 stays
  await p.click('#s2-open'); await waitFor(p, () => __sgS2pairState.state === 'ready'); await p.waitForTimeout(300);
  check(out, 'a dependency inside the active subject is not evicted', await S(p, () => __sgS2pairState.state === 'ready' && __uwHost.active === 'em'));
  const cyc = []; for (let i = 0; i < 3; i++) { for (const [k, o, w] of [['swell', '#sw-open', () => __signals.state === 'ready'], ['sound', '#sd-open', () => __sgSoundState.state === 'ready'], ['gw', '#gw-open', () => __sgGwState.state === 'ready'], ['em', '#em-open', () => __sgLandsatState.state === 'ready']]) {
    await to(p, k); if (!(await S(p, w))) { await p.click(o); await waitFor(p, w); } await p.waitForTimeout(200); } cyc.push(await metrics()); }
  check(out, 'never more than three held after cycles', cyc.every(c => c.held.split(',').length <= 3), cyc.map(c => c.held));
  check(out, 'canvases and audio elements bounded across cycles', cyc[2].canvases <= cyc[0].canvases + 1 && cyc[2].audio <= cyc[0].audio, cyc);
  out.measure = { empty: m0, threeHeld: m3, fourthLoadedAfterEviction: m4, cycles: cyc };
  out.errors = p.errs; out.expectedErrors = collect(p); await p.ctx.close(); return out; };

// T10 zero-size and queued resize: loaded views hidden, the window resized while hidden, then shown → redrawn at the new
// size, nothing withdrawn. (Baseline: §4 recording and the whole-day view fail on a zero-size redraw.)
T.T10_zero_size_resize = async () => { const out = { checks: [] }; const p = await page(); await go(p, 'sound');
  await p.click('#sd-open'); await waitFor(p, () => __sgSoundState.state === 'ready');
  await p.click('#sd-v2'); await waitFor(p, () => window.__sgSoundscapeState && __sgSoundscapeState.state === 'ready');
  await p.click('#sd-v1'); await p.waitForTimeout(200);
  const w0 = await S(p, () => document.getElementById('sd-canvas').width);
  await to(p, 'gw'); await p.setViewportSize({ width: 900, height: 800 }); await p.waitForTimeout(600); await to(p, 'sound'); await p.waitForTimeout(700);
  const a = await S(p, () => ({ s: __sgSoundState.state, day: __sgSoundscapeState.state, w: document.getElementById('sd-canvas').width, box: document.getElementById('sd-box').clientWidth, status: document.getElementById('sd-status').textContent }));
  check(out, '§4 recording kept and redrawn at the new size', a.s === 'ready' && a.w !== w0 && a.w >= a.box, { w0, ...a });
  check(out, 'whole-day view state after leaving (existing behaviour: closed on hashchange away from #sound)', MODE === 'proof' ? a.day === 'idle' : true, a.day);
  // day view hidden by view switch inside §4 (no hashchange): resize while it is zero-size
  await p.click('#sd-v2'); await waitFor(p, () => __sgSoundscapeState.state === 'ready'); await p.click('#sd-v1'); await p.setViewportSize({ width: 1280, height: 900 }); await p.waitForTimeout(500);
  await p.click('#sd-v2'); await p.waitForTimeout(500);
  check(out, 'whole-day view survives a zero-size resize and redraws', await S(p, () => __sgSoundscapeState.state === 'ready' && document.getElementById('sdd-day').width > 0));
  out.errors = p.errs; out.expectedErrors = collect(p); await p.ctx.close(); return out; };

// T11 repeated switching while loads are in flight: nothing stuck loading, nothing playing, every subject usable after.
T.T11_rapid_switching = async () => { const out = { checks: [] }; const p = await page(); await go(p, 'em');
  await p.delay(/assets\/signals\//, 700);
  const opens = { em: '#em-open', swell: '#sw-open', sound: '#sd-open', gw: '#gw-open' };
  for (let i = 0; i < 24; i++) { const k = ['em', 'swell', 'sound', 'gw'][i % 4]; await to(p, k); await p.evaluate(s => { const b = document.querySelector(s); if (b && !b.disabled && !b.hidden) b.click(); }, opens[k]); await p.waitForTimeout(120 + (i % 3) * 90); }
  await p.waitForTimeout(4000);
  const a = await S(p, () => ({ active: __uwHost.active, states: { em: window.__sgLandsatState && __sgLandsatState.state, swell: __signals.state, sound: window.__sgSoundState && __sgSoundState.state, gw: window.__sgGwState && __sgGwState.state }, held: __uwHost.held, plays: __plays.length }));
  const stuck = Object.entries(a.states).filter(([k, v]) => v === 'loading' && k !== a.active);
  check(out, 'no inactive subject left loading', stuck.length === 0, a);
  check(out, 'no audio started', a.plays === 0, a.plays); check(out, 'cap respected', a.held.length <= 3, a.held);
  await p.undelay(); const ok = [];
  for (const k of ['em', 'swell', 'sound', 'gw']) { await to(p, k); const sel = opens[k];
    const r = await p.evaluate(s => { const b = document.querySelector(s); return { visible: !!b && !b.hidden, enabled: !!b && !b.disabled }; }, sel);
    const st = await S(p, k => ({ em: window.__sgLandsatState && __sgLandsatState.state, swell: __signals.state, sound: window.__sgSoundState && __sgSoundState.state, gw: window.__sgGwState && __sgGwState.state })[k], k);
    ok.push([k, st, r]); }
  check(out, 'every subject usable afterwards (ready, or Open visible and enabled)', ok.every(([k, s, r]) => ['ready', 'visual-only'].includes(s) || (r.visible && r.enabled)), ok);
  out.errors = p.errs; out.expectedErrors = collect(p); await p.ctx.close(); return out; };

// T12 pagehide / pageshow / bfcache: leave the page and come back; record whether the browser restored from bfcache
// (headless Chromium may not); either way every viewer is usable and the active subject is the one left.
T.T12_pagehide_bfcache = async () => { const out = { checks: [] }; const p = await page(); await p.addInitScript(() => addEventListener('pageshow', e => sessionStorage.setItem('ps', String(e.persisted))));
  await go(p, 'sound'); await p.click('#sd-open'); await waitFor(p, () => __sgSoundState.state === 'ready'); await p.click('#sd-play'); await p.waitForTimeout(400);
  await p.goto(BASE + '/sources.html'); await p.waitForTimeout(400); await p.goBack(); await p.waitForTimeout(900);
  const a = await S(p, () => ({ persisted: sessionStorage.getItem('ps'), active: window.__uwHost && __uwHost.active, s: window.__sgSoundState ? __sgSoundState.state : 'no module', playing: [...document.querySelectorAll('audio')].some(x => !x.paused),
    btn: !document.getElementById('sd-open').hidden && !document.getElementById('sd-open').disabled, st: document.getElementById('sd-status').textContent, plays: __plays.length }));
  out.bfcache = a.persisted === 'true' ? 'restored from bfcache' : 'not restored from bfcache (fresh load)';
  check(out, 'returned to the subject left, nothing playing, Open usable', a.active === 'sound' && !a.playing && (a.s === 'idle' || a.s === 'no module') && a.btn, a);
  out.errors = p.errs; out.expectedErrors = collect(p); await p.ctx.close(); return out; };

const PENDING = { T6_animals_6x: 'outside Stage 2.a (§5 not adapted) — pending', T7_c5_c6_close_vs_hide: 'outside Stage 2.a (C5/C6 not adapted) — pending' };
(async () => { browser = await chromium.launch({ args: ARGS }); const want = process.argv.slice(3); const res = { mode: MODE, base: BASE, when: new Date().toISOString(), tests: {}, pending: PENDING };
  for (const [k, f] of Object.entries(T)) { if (want.length && !want.includes(k)) continue; const t0 = Date.now(); let r;
    try { r = await f(); } catch (e) { r = { checks: [{ name: 'harness', ok: false, detail: String(e.stack || e).slice(0, 600) }] }; }
    if (process.env.FORCE_FAIL === k) r.checks.push({ name: 'runner self-test: forced failing check (FORCE_FAIL)', ok: false });   // proves a failing row fails the run
    if (r.errors && r.errors.length) r.checks.push({ name: 'no unexpected page errors', ok: false, detail: r.errors });
    else r.checks.push({ name: 'no unexpected page errors', ok: true, detail: r.expectedErrors || 'none' });
    r.pass = r.checks.every(c => c.ok); r.ms = Date.now() - t0; res.tests[k] = r; console.log(`${r.pass ? 'PASS' : 'FAIL'} ${k} (${r.checks.filter(c => c.ok).length}/${r.checks.length})${r.pass ? '' : ' ' + JSON.stringify(r.checks.filter(c => !c.ok)).slice(0, 500)}`); }
  res.result = Object.values(res.tests).every(t => t.pass) ? 'PASS' : 'FAIL';
  fs.writeFileSync(process.argv[2], JSON.stringify(res, null, 1)); await browser.close(); console.log('stage2a:', res.result); process.exit(res.result === 'PASS' ? 0 : 1); })();
