/* Mother Earth · Signals §7 Infrasound: BGR "maw" detection summaries at IS26, 14-16 Feb 2013 (branch preview; loaded on Open, SRI-pinned).
 * Assessment rev 2.1 (GPT PASS); Chad's D1-D11, 4 Dec 2026. Lifecycle as sections 2/8: one 15 s deadline (rechecked before reveal), capped
 * read, hash then schema, one generation per Open, retry only after timeout/network/draw failures. Entries are drawn as the 30-min window
 * they summarise (label = window end); spread = dispersion of the window's detections (n_all >= 2); values shown as stored, never re-rounded. */
(() => {
'use strict';
const $ = id => document.getElementById(id);
/* BEGIN BUILDER DATA */
const PINS = {"data":["is26-2013-02-14-16-maw.json",1742,"9e139cdf0234050231f0cc0ce2cc9365b97fd6f0325bdb41161a1e92c3156d64"],"entries":["20130214T063000","20130214T070000","20130215T040000","20130215T073000","20130215T080000","20130215T163000","20130216T200000","20130216T203000","20130216T213000","20130216T223000"],"published":"20130215T073000"};
/* END BUILDER DATA */
const DIR = 'assets/signals/infrasound/', DEADLINE_MS = 15000, N = 144, PER_DAY = 48;
const SOURCE = '{"doi":"10.25928/bgrseis_bblf-ifsd","product":"maw 0.02-0.07 Hz, 30 min","version":"1.0","licence":"CC-BY-4.0","station":"IS26 48.85N 13.71E 1110 m"}';
const KEYS = '["schema","source","label_basis","first_label","last_label","step_min","n","rounding","steps","columns","flag","entries"]';
const COLS = '["t","baz","baz_sd","f","f_sd","v","v_sd","dur","q","period","n_dom","n_all","sens_max","sens_array","attribution"]';
const STEPS = '{"baz":0.1,"baz_sd":0.1,"f":0.001,"f_sd":0.001,"v":1,"v_sd":1,"dur":1,"q":0.01,"period":1}';
const DP = { baz: 1, baz_sd: 1, f: 3, f_sd: 3, v: 0, v_sd: 0, dur: 0, q: 2, period: 0 };
const RANGE = { baz: [0, 360], f: [0.02, 0.07], v: [300, 500], dur: [1, Infinity], q: [0, 1], period: [14, 50] }, ARRAY = 5;   // required, finite; period = 1/f in s; duration is a sum, no upper limit
const S = { state: 'idle', why: '', kind: '', gen: 0, ctl: null, D: null, E: null, sel: 0 };
window.__sgInfrasoundState = Object.freeze({ get state() { return S.state; }, get why() { return S.why; }, get kind() { return S.kind; },
  get gen() { return S.gen; }, get sel() { return S.sel; } });
const btn = $('si-open'), status = $('si-status'), view = $('si-view'), LABEL = btn.textContent;
const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
const fin = x => typeof x === 'number' && Number.isFinite(x);
const onStep = (v, s) => Math.abs(v / s - Math.round(v / s)) < 1e-9;   // decimal check of the stored quantised value (no binary remainder)
const p2 = n => String(n).padStart(2, '0');
const lab = k => { const m = 30 + 30 * k, r = m % 1440; return `201302${p2(14 + Math.floor(m / 1440))}T${p2(Math.floor(r / 60))}${p2(r % 60)}00`; };   // window k ends 14 Feb 00:30 + 30k min
const LABS = Array.from({ length: N }, (_, j) => lab(j));

// ---------- schema (§8.3), before anything is shown
function checkData(D) {
  const bad = w => { throw Object.assign(new Error(`the data file is not valid (${w})`), { kind: 'schema' }); };
  if (!D || typeof D !== 'object' || Array.isArray(D)) bad('not an object');
  if (JSON.stringify(Object.keys(D)) !== KEYS) bad('keys');
  if (D.schema !== 'me-signals-infrasound-1' || JSON.stringify(D.source) !== SOURCE) bad('identity');
  if (D.label_basis !== 'end of 30-min window, UTC' || D.first_label !== '20130214T003000' || D.last_label !== '20130217T000000' || D.step_min !== 30 || D.n !== N) bad('time axis');
  if (D.rounding !== 'once from the source value, half away from zero' || JSON.stringify(D.steps) !== STEPS || JSON.stringify(D.columns) !== COLS) bad('rounding');
  if (!Array.isArray(D.flag) || D.flag.length !== N || D.flag.some(f => f !== 1 && f !== 2 && f !== 3)) bad('flags');
  if (!Array.isArray(D.entries)) bad('entries');
  const cols = JSON.parse(COLS), steps = JSON.parse(STEPS), E = []; let prev = -1;
  for (const a of D.entries) {
    if (!Array.isArray(a) || a.length !== cols.length) bad('entry length');
    const e = Object.fromEntries(cols.map((c, j) => [c, a[j]])), k = PINS.entries.indexOf(e.t), i = LABS.indexOf(e.t);
    if (k < 0 || i <= prev) bad('entry label ' + e.t); prev = i; e.i = i;
    if (D.flag[i] === 3) bad('entry where there is no data');
    for (const c in RANGE) if (!fin(e[c]) || e[c] < RANGE[c][0] || e[c] > RANGE[c][1] || (c === 'baz' && e[c] >= 360)) bad(e.t + ' ' + c + ' missing or out of range');
    if (!Number.isSafeInteger(e.n_dom) || !Number.isSafeInteger(e.n_all) || e.n_dom < 1 || e.n_dom > e.n_all) bad(e.t + ' counts');
    if (!Number.isSafeInteger(e.sens_max) || e.sens_array !== ARRAY || e.sens_max < 3 || e.sens_max > e.sens_array) bad(e.t + ' sensors');
    for (const c of ['baz_sd', 'f_sd', 'v_sd']) if ((e[c] === null) !== (e.n_all === 1)) bad(e.t + ' spread availability');
    for (const c of ['baz_sd', 'f_sd', 'v_sd']) if (e[c] !== null && (!fin(e[c]) || e[c] < 0 || (c === 'baz_sd' && e[c] > 180))) bad(e.t + ' ' + c + ' negative or out of range');
    for (const c in steps) if (e[c] !== null && (!fin(e[c]) || !onStep(e[c], steps[c]))) bad(e.t + ' ' + c + ' not at its step');
    if (e.attribution !== (e.t === PINS.published ? 'published' : 'unresolved')) bad(e.t + ' attribution');
    E.push(e);
  }
  if (E.length !== PINS.entries.length) bad('entry count');
  return E;
}

// ---------- lifecycle (as sections 2 and 8)
function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }
function clearView() { view.hidden = true; view.inert = false; view.style.visibility = ''; view.innerHTML = ''; S.D = null; S.E = null; }
function fail(gen, why, kind) {
  if (gen !== S.gen) return;
  retire(); clearView(); S.state = 'failed'; S.why = why; S.kind = kind;
  const again = kind !== 'integrity' && kind !== 'schema';
  status.textContent = kind === 'draw' ? `Drawing failed (${why}). The chart is not shown; the description and table stay available.`
    : `Couldn’t load the detections (${why}). Nothing is drawn.` + (again ? '' : ' The same file would fail again, so there is no retry; reloading the page checks it once more.');
  btn.hidden = !again; btn.disabled = false; btn.textContent = 'Try again';
}
async function readCapped(r, cap) {
  const big = () => Object.assign(new Error('stopped reading the data file: larger than expected'), { kind: 'integrity' });
  const n = +r.headers.get('content-length'); if (n > cap) { try { await r.body.cancel(); } catch (e) { /* ignore */ } throw big(); }
  if (!r.body || !r.body.getReader) { const b = await r.arrayBuffer(); if (b.byteLength > cap) throw big(); return b; }
  const rd = r.body.getReader(), parts = []; let tot = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; tot += value.byteLength;
    if (tot > cap) { try { await rd.cancel(); } catch (e) { /* ignore */ } throw big(); } parts.push(value); }
  const out = new Uint8Array(tot); let o = 0; for (const v of parts) { out.set(v, o); o += v.byteLength; } return out.buffer;
}
async function open(t0) {
  retire(); clearView();
  const gen = S.gen, ctl = new AbortController(); S.ctl = ctl; S.state = 'loading'; S.why = ''; S.kind = '';
  btn.disabled = true; btn.hidden = false; status.textContent = 'Loading the detections (one file, about 2 KB)…';
  const LATE = 'it took longer than 15 seconds', left = () => DEADLINE_MS - (performance.now() - t0);
  const timer = setTimeout(() => fail(gen, LATE, 'timeout'), Math.max(0, left()));
  const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;
  try {
    let r;
    try { r = await fetch(DIR + PINS.data[0], { signal: ctl.signal, cache: 'no-cache' }); }
    catch (e) { throw Object.assign(new Error(e.name === 'AbortError' ? 'the request was cancelled' : 'the data file could not be fetched'), { kind: 'network' }); }
    if (!r.ok) throw Object.assign(new Error(`data file: HTTP ${r.status}`), { kind: 'network' });
    const buf = await readCapped(r, PINS.data[1]);
    if (!alive()) return;
    if (buf.byteLength !== PINS.data[1] || await hex(buf) !== PINS.data[2]) throw Object.assign(new Error('the data file does not match its fingerprint'), { kind: 'integrity' });
    if (!alive()) return;
    let D; try { D = JSON.parse(new TextDecoder().decode(buf)); } catch (e) { throw Object.assign(new Error('the data file is not valid (parse)'), { kind: 'schema' }); }
    const E = checkData(D);
    if (!alive()) return;
    S.D = D; S.E = E; S.sel = E.find(e => e.attribution === 'published').i;
    try { view.style.visibility = 'hidden'; view.inert = true; view.hidden = false; build(); draw(); }
    catch (e) { throw Object.assign(new Error('the chart could not be drawn'), { kind: 'draw' }); }
    if (!alive()) return;
    if (left() < 0) throw Object.assign(new Error(LATE), { kind: 'timeout' });
    clearTimeout(timer); S.ctl = null; S.state = 'ready';
    view.style.visibility = ''; view.inert = false; btn.hidden = true;   // commit
    status.textContent = 'Loaded: three days of infrasound detection summaries at IS26, Germany (BGR maw product v1.0).';
  } catch (e) {
    clearTimeout(timer);
    if (!alive()) return;
    fail(gen, e.message || 'the detections could not be shown', e.kind || 'network');
  }
}

// ---------- view
const PUBC = '#e2b65e', ENTC = '#6fb7ef';
const when = k => { const m = 30 * k, r = m % 1440, hm = x => `${p2(Math.floor(x / 60))}:${p2(x % 60)}`;
  return `${14 + Math.floor(m / 1440)} Feb 2013, ${hm(r)}–${hm(r + 30)} UTC`; };   // window k: start-end (24:00 = midnight)
const card = b => ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'][Math.round(b / 45) % 8];
const num = (e, c) => e[c].toFixed(DP[c]);
const spread = (e, c, unit, step) => e[c] === null ? 'not available (one detection)' : e[c] === 0 ? `below ${step}${unit}` : num(e, c) + unit;
function build() {
  view.innerHTML = `
<div class="sg-fig"><p class="sg-figh">Arrival direction at IS26, 14–17 February 2013 (UTC). Each bar is the 30-minute window a summary covers, not a signal lasting the whole half hour. Vertical lines show how scattered the window’s detections were, not an error range. Gold: the one published source.</p>
<div class="si-wrap"><div class="si-box" id="si-box"><svg id="si-svg" tabindex="0" role="application" aria-label="Arrival-direction chart: arrows move one window, Shift+arrow to the next detection, Page Up/Down one day, Home/End the ends." aria-describedby="si-read"></svg></div>
<figure class="si-comp"><svg id="si-comp" viewBox="0 0 150 150" role="img" aria-label="Compass for the selected window"></svg><figcaption class="dim">Direction the signal arrived from at the station. The arrival bearing alone does not determine the source or its distance.</figcaption></figure></div>
<p class="si-read" id="si-read" aria-live="polite"></p></div>`;
  const svg = $('si-svg'); svg.addEventListener('keydown', onKey); svg.addEventListener('pointerdown', onPointer);
}
function geom() {
  const w = Math.max(320, Math.round($('si-box').getBoundingClientRect().width) || 720), h = 360, L = 52, R = 10, T = 10, B = 62;
  return { w, h, L, R, T, B, pw: w - L - R, ph: h - T - B };
}
function draw() {
  const D = S.D, g = S.g = geom(), svg = $('si-svg');
  const X = k => g.L + k / N * g.pw, Y = b => g.T + (1 - Math.max(0, Math.min(360, b)) / 360) * g.ph, f1 = x => x.toFixed(1);
  svg.setAttribute('viewBox', `0 0 ${g.w} ${g.h}`);
  const out = [`<rect x="${g.L}" y="${g.T}" width="${f1(g.pw)}" height="${f1(g.ph)}" fill="none" stroke="#1d2531"/>`];
  for (const [b, n] of [[0, 'N'], [90, 'E'], [180, 'S'], [270, 'W'], [360, 'N']])
    out.push(`<line x1="${g.L}" x2="${f1(g.L + g.pw)}" y1="${f1(Y(b))}" y2="${f1(Y(b))}" stroke="#1d2531"/><text x="${g.L - 5}" y="${f1(Y(b) + (b === 0 ? -2 : b === 360 ? 10 : 4))}" text-anchor="end">${n} ${b}°</text>`);
  const yb = g.T + g.ph, ys = yb + 20;
  for (let day = 0; day <= 3; day++) out.push(`<line x1="${f1(X(day * PER_DAY))}" x2="${f1(X(day * PER_DAY))}" y1="${g.T}" y2="${yb}" stroke="#1d2531"/><text x="${f1(X(day * PER_DAY))}" y="${yb + 13}" text-anchor="${day ? day === 3 ? 'end' : 'middle' : 'start'}">${14 + day} Feb</text>`);
  for (let k = 0; k < N; k++) {   // state strip
    const e = S.E.find(x => x.i === k), has = !!e, nd = D.flag[k] === 3;
    out.push(`<rect class="si-state" data-k="${k}" data-s="${has ? 'entry' : nd ? 'nodata' : 'none'}" x="${f1(X(k) + 0.3)}" y="${ys}" width="${f1(Math.max(0.6, g.pw / N - 0.6))}" height="8" fill="${has ? (e.attribution === 'published' ? PUBC : ENTC) : nd ? '#7a2a2a' : '#151c26'}"/>`);
  }
  out.push(`<text x="${g.L}" y="${ys + 22}">strip: entry · dark: no detection · red: no data</text>`);
  for (const e of S.E) {
    const c = e.attribution === 'published' ? PUBC : ENTC, x0 = X(e.i), x1 = X(e.i + 1), xm = (x0 + x1) / 2;
    if (e.baz_sd !== null && e.baz_sd > 0) out.push(`<line class="si-spread" data-t="${e.t}" x1="${f1(xm)}" x2="${f1(xm)}" y1="${f1(Y(e.baz + e.baz_sd))}" y2="${f1(Y(e.baz - e.baz_sd))}" stroke="${c}" stroke-width="1.2"/>`);
    out.push(`<rect class="si-entry" data-t="${e.t}" data-a="${e.attribution}" x="${f1(x0)}" y="${f1(Y(e.baz) - 2.5)}" width="${f1(Math.max(2, x1 - x0))}" height="5" fill="${c}"/>`);
  }
  out.push(`<rect id="si-cur" x="0" y="${g.T}" width="0" height="${f1(g.ph)}" fill="none" stroke="#d8dee6" stroke-dasharray="3 3"/>`);
  svg.innerHTML = out.join('');
  select(S.sel);
}
function compass(e) {
  const c = 75, r = 52, out = [`<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="#2a3442"/>`];
  for (const [b, n] of [[0, 'N'], [90, 'E'], [180, 'S'], [270, 'W']]) { const a = b * Math.PI / 180;
    out.push(`<text x="${(c + (r + 12) * Math.sin(a)).toFixed(1)}" y="${(c - (r + 12) * Math.cos(a) + 4).toFixed(1)}" text-anchor="middle">${n}</text>`); }
  out.push(`<circle cx="${c}" cy="${c}" r="3.5" fill="#d8dee6"/><text x="${c}" y="${c + 16}" text-anchor="middle">IS26</text>`);
  if (e) { const a = e.baz * Math.PI / 180, x = c + r * Math.sin(a), y = c - r * Math.cos(a), col = e.attribution === 'published' ? PUBC : ENTC;
    out.push(`<defs><marker id="si-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="${col}"/></marker></defs><line id="si-arrow" data-baz="${e.baz}" x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(c + 7 * Math.sin(a)).toFixed(1)}" y2="${(c - 7 * Math.cos(a)).toFixed(1)}" stroke="${col}" stroke-width="2" marker-end="url(#si-ah)"/>`); }
  else out.push(`<text x="${c}" y="${c - 14}" text-anchor="middle">no detection</text>`);
  $('si-comp').innerHTML = out.join('');
}
function readout() {
  const k = S.sel, e = S.E.find(x => x.i === k), head = `${when(k)} (window ${k + 1} of ${N}). `;
  compass(e);
  if (!e) { $('si-read').textContent = head + (S.D.flag[k] === 3 ? 'No data: fewer than three sensors were available.' : 'No detection in this band (0.02–0.07 Hz).'); return; }
  $('si-read').textContent = head + `Arrived from ${num(e, 'baz')}° (${card(e.baz)}); spread ${spread(e, 'baz_sd', '°', 0.1)}. `
    + `Centre frequency ${num(e, 'f')} Hz; spread ${spread(e, 'f_sd', ' Hz', 0.001)}; period ${num(e, 'period')} s, computed by Mother Earth from the source frequency. `
    + `Apparent speed ${num(e, 'v')} m/s; spread ${spread(e, 'v_sd', ' m/s', 1)}. Total duration of the dominant detections ${num(e, 'dur')} s. `
    + `Detections from the dominant direction ${e.n_dom}, in the window ${e.n_all}. Q ${num(e, 'q')} (the window’s maximum). Up to ${e.sens_max} of ${e.sens_array} sensors contributed to the dominant detections. `
    + (e.attribution === 'published' ? 'Published attribution: arrival from the Chelyabinsk fireball of 15 February 2013, about 3,280 km away (Hupe et al. 2022).' : 'Source not identified.');
}
function select(k) {
  S.sel = Math.max(0, Math.min(N - 1, k));
  const c = $('si-cur'), g = S.g; if (c) { c.setAttribute('x', (g.L + S.sel / N * g.pw).toFixed(1)); c.setAttribute('width', (g.pw / N).toFixed(1)); }
  readout();
}
function onKey(ev) {
  if (ev.shiftKey && (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft')) { ev.preventDefault();
    const nx = ev.key === 'ArrowRight' ? S.E.find(e => e.i > S.sel) : [...S.E].reverse().find(e => e.i < S.sel); if (nx) select(nx.i); return; }
  const step = { ArrowRight: 1, ArrowLeft: -1, PageUp: PER_DAY, PageDown: -PER_DAY }[ev.key];
  if (step !== undefined) { ev.preventDefault(); select(S.sel + step); } else if (ev.key === 'Home') { ev.preventDefault(); select(0); } else if (ev.key === 'End') { ev.preventDefault(); select(N - 1); }
}
function onPointer(ev) {
  const b = $('si-svg').getBoundingClientRect(), g = S.g, x = ((ev.clientX - b.left) / b.width * g.w - g.L) / g.pw * N;
  select(Math.floor(x)); $('si-svg').focus();
}
// tiles host (D-2): the same release, with the host's message; pagehide unchanged
const rel = m => {   // leave nothing that looks ready: release everything, offer a working Open again
  if (S.state === 'idle') return;
  retire(); clearView(); S.state = 'idle'; S.why = ''; S.kind = '';
  btn.hidden = false; btn.disabled = false; btn.textContent = LABEL;
  status.textContent = m || 'Released when you left the page. Nothing is loaded; open it again to reload.';
};
addEventListener('pagehide', () => rel());
let rz = 0; if (window.ResizeObserver) new ResizeObserver(() => { if (rz || S.state !== 'ready') return; rz = requestAnimationFrame(() => { rz = 0; if (S.D) { try { draw(); } catch (e) { fail(S.gen, 'the chart could not be drawn', 'draw'); } } }); }).observe(view);

window.__sgInfrasound = Object.freeze({ open: t0 => { open(typeof t0 === 'number' ? t0 : performance.now()); }, pause: () => { if (S.state === 'loading') rel('Stopped when you left this subject. Nothing was loaded; open it again to load.'); }, resume() {}, release: m => rel(m) });
})();
