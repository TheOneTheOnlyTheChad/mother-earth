/* Mother Earth · Signals §8 Schumann resonances: 11 days of Nagycenk peak frequencies, modes 1-3 (branch preview). Loaded on Open only
 * (pinned SRI). Assessment rev 2.1 (GPT PASS, R1-R2 closed); Chad's decisions D1-D9 and build go, 4 Dec 2026. Contract (§8.3, the
 * section 2 lifecycle): one 15 s deadline from the click over module, fetch, size, hash, parse, schema and drawing, rechecked just
 * before reveal; a body over the pinned length is not read to the end; hash then schema before anything is shown; one generation per
 * Open, aborted on close/leave, stale results dropped; "Try again" after a timeout, network or drawing failure, none after an integrity
 * or schema failure. Values are drawn at the source's 30-minute UT labels (start_utc is the label-axis origin; the averaging interval's
 * position is not documented); lines join consecutive valid labels only; the three missing labels stay separate breaks. The intro,
 * wording, diagram and table are static HTML and stay whatever happens here. */
(() => {
'use strict';
const $ = id => document.getElementById(id);
/* BEGIN BUILDER DATA */
const PINS = {"data":["nck-2023-02-10-20-freq.json",9655,"6ae49fab8d2e8803290b5d7726ad4538a559fbedcdb908290a5796374b00d6cd"],"nulls":[469,470,475]};
/* END BUILDER DATA */
const DIR = 'assets/signals/schumann/', DEADLINE_MS = 15000, N = 528, PER_DAY = 48;
const SOURCE = '{"doi":"10.5281/zenodo.13220677","version":"2.0","licence":"CC-BY-4.0","station":"NCK 47.6N 16.7E","component":"Ez"}';
const BASIS = 'nominal source UT label; averaging-interval position not documented';
const M = [   // key, label, range (Hz), axis (Hz), decimals (source resolution), colour, axis ticks (Hz, exact)
  ['f1', 'Mode 1', [7, 9], [7.70, 8.10], 3, '#e2b65e', [7.70, 7.90, 8.10]],
  ['f2', 'Mode 2', [13, 15], [13.75, 14.50], 2, '#6fb7ef', [13.75, 14.00, 14.25, 14.50]],
  ['f3', 'Mode 3', [19, 21], [19.30, 20.10], 2, '#c58bef', [19.30, 19.70, 20.10]]];
const S = { state: 'idle', why: '', kind: '', gen: 0, ctl: null, D: null, sel: 0 };
window.__sgSchumannState = Object.freeze({ get state() { return S.state; }, get why() { return S.why; }, get kind() { return S.kind; },
  get gen() { return S.gen; }, get sel() { return S.sel; } });
const btn = $('sr-open'), status = $('sr-status'), view = $('sr-view'), LABEL = btn.textContent;
const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
const fin = x => typeof x === 'number' && Number.isFinite(x);

// ---------- schema (§8.3), before anything is shown
function checkData(D) {
  const bad = w => { throw Object.assign(new Error(`the data file is not valid (${w})`), { kind: 'schema' }); };
  if (!D || typeof D !== 'object' || Array.isArray(D)) bad('not an object');
  if (JSON.stringify(Object.keys(D)) !== '["schema","source","start_utc","time_label_basis","step_min","n","units","modes"]') bad('keys');
  if (D.schema !== 'me-signals-schumann-1' || JSON.stringify(D.source) !== SOURCE) bad('identity');
  if (D.start_utc !== '2023-02-10T00:00Z' || D.time_label_basis !== BASIS || D.step_min !== 30 || D.n !== N || D.units !== 'Hz') bad('time axis');
  if (!D.modes || JSON.stringify(Object.keys(D.modes)) !== '["f1","f2","f3"]') bad('modes');
  for (const [k, , [lo, hi]] of M) {
    const a = D.modes[k];
    if (!Array.isArray(a) || a.length !== N) bad(k + ' length');
    const nul = [];
    for (let i = 0; i < N; i++) {
      if (a[i] === null) { nul.push(i); continue; }
      if (!fin(a[i]) || a[i] < lo || a[i] > hi) bad(k + ' value outside ' + lo + '–' + hi + ' Hz');
    }
    if (JSON.stringify(nul) !== JSON.stringify(PINS.nulls)) bad(k + ' missing labels');
  }
}

// ---------- lifecycle (as section 2)
function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }
function clearView() { view.hidden = true; view.inert = false; view.style.visibility = ''; view.innerHTML = ''; S.D = null; }
function fail(gen, why, kind) {
  if (gen !== S.gen) return;
  retire(); clearView(); S.state = 'failed'; S.why = why; S.kind = kind;
  const again = kind !== 'integrity' && kind !== 'schema';
  status.textContent = kind === 'draw' ? `Drawing failed (${why}). The chart is not shown; the description, diagram and table stay available.`
    : `Couldn’t load the frequencies (${why}). Nothing is drawn.` + (again ? '' : ' The same file would fail again, so there is no retry; reloading the page checks it once more.');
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
  btn.disabled = true; btn.hidden = false; status.textContent = 'Loading the frequencies (one file, about 10 KB)…';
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
    checkData(D);
    if (!alive()) return;
    S.D = D; S.sel = 0;
    try { view.style.visibility = 'hidden'; view.inert = true; view.hidden = false; build(); draw(); }
    catch (e) { throw Object.assign(new Error('the chart could not be drawn'), { kind: 'draw' }); }
    if (!alive()) return;
    if (left() < 0) throw Object.assign(new Error(LATE), { kind: 'timeout' });
    clearTimeout(timer); S.ctl = null; S.state = 'ready';
    view.style.visibility = ''; view.inert = false; btn.hidden = true;   // commit
    status.textContent = 'Loaded: 11 days of Schumann-resonance peak frequencies at Nagycenk, modes 1–3 (Zenodo 13220677 v2.0).';
  } catch (e) {
    clearTimeout(timer);
    if (!alive()) return;
    fail(gen, e.message || 'the frequencies could not be shown', e.kind || 'network');
  }
}

// ---------- view
const MON = 'Feb', CAP = ['February 2023, source UT labels', '(day ticks at 00:00)'], CAP_W = 420;
const label = i => { const d = 10 + Math.floor(i / PER_DAY), m = (i % PER_DAY) * 30; return `${d} ${MON} 2023, ${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')} UT`; };
function css() {
  if ($('sr-css')) return; const st = document.createElement('style'); st.id = 'sr-css'; st.textContent = `
#schumann .sr-box{position:relative;border:1px solid var(--line);background:#05070b;height:420px;min-width:0}
#schumann .sr-box svg{position:absolute;inset:0;width:100%;height:100%;display:block}
#schumann .sr-box svg:focus-visible{outline:2px solid var(--accent)}
#schumann .sr-box text{font:11px var(--mono,monospace);fill:#aab2bd}
#schumann .sr-read{font-size:14px;margin:8px 0;padding:6px 10px;border:1px solid var(--line);background:var(--card)}`; document.head.appendChild(st); }
function build() {
  css();
  view.innerHTML = `
<div class="sg-fig"><p class="sg-figh">Peak frequency (Hz) of modes 1–3 at Nagycenk, 10–20 February 2023. Thirty-minute mean peak-frequency values, plotted at the source’s UT labels. The averaging interval’s position relative to each label is not documented. Each mode has its own frequency axis; gaps are labels with no value in the source.</p>
<div class="sr-box" id="sr-box"><svg id="sr-svg" tabindex="0" role="application" aria-label="Peak-frequency chart: left and right arrows move to the previous or next 30-minute label; Page Up and Page Down one day; Home and End the first and last." aria-describedby="sr-read"></svg></div>
<p class="sr-read" id="sr-read" aria-live="polite"></p></div>`;
  const svg = $('sr-svg'); svg.addEventListener('keydown', onKey); svg.addEventListener('pointerdown', onPointer);
}
function geom() {
  // F1b: the axis caption (≈ 357 px at 11 px monospace) is centred on the plot, 21 px right of the chart's centre, so one line needs
  // w ≥ ≈ 400; below CAP_W it is split into two lines, wording unchanged, and B grows by one line. Baselines sit 4 px above the
  // bottom edge (was 2 px, which put the descenders of "(" and ")" about 1 px outside the chart).
  const w = Math.max(320, Math.round($('sr-box').getBoundingClientRect().width) || 720), two = w < CAP_W, h = 420, L = 54, R = 12, T = 10, B = two ? 46 : 34, gap = 26;
  const ph = (h - T - B - 2 * gap) / 3;
  return { w, h, L, R, T, B, gap, pw: w - L - R, ph, two };
}
function draw() {
  const D = S.D, g = S.g = geom(), svg = $('sr-svg');
  const X = i => (g.L + i / (N - 1) * g.pw).toFixed(1);
  svg.setAttribute('viewBox', `0 0 ${g.w} ${g.h}`);
  const out = [];
  M.forEach(([k, name, , [y0, y1], , c, ticks], p) => {
    const top = g.T + p * (g.ph + g.gap), Y = v => (top + (1 - (v - y0) / (y1 - y0)) * g.ph).toFixed(1);
    out.push(`<rect x="${g.L}" y="${top.toFixed(1)}" width="${g.pw}" height="${g.ph.toFixed(1)}" fill="none" stroke="#1d2531"/>`);
    for (const v of ticks) out.push(`<text x="${g.L - 6}" y="${(+Y(v) + (v === y0 ? -2 : v === y1 ? 10 : 4)).toFixed(1)}" text-anchor="end">${v.toFixed(2)}</text>`);
    out.push(`<text x="${g.L + 6}" y="${(top + 13).toFixed(1)}">${name} (Hz)</text>`);
    let d = '', dots = '';
    const a = D.modes[k];
    for (let i = 0; i < N; i++) {
      if (a[i] === null) continue;
      d += (i > 0 && a[i - 1] !== null ? 'L' : 'M') + X(i) + ' ' + Y(a[i]);
      dots += `M${X(i)} ${Y(a[i])}h0`;
    }
    out.push(`<path class="sr-line" data-k="${k}" d="${d}" fill="none" stroke="${c}" stroke-width="1.2"/><path class="sr-dots" data-k="${k}" d="${dots}" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>`);
  });
  const yb = g.T + 3 * g.ph + 2 * g.gap;
  for (let day = 0; day < 11; day++) out.push(`<line x1="${X(day * PER_DAY)}" x2="${X(day * PER_DAY)}" y1="${g.T}" y2="${yb}" stroke="#1d2531"/><text x="${X(day * PER_DAY)}" y="${yb + 14}" text-anchor="${day ? 'middle' : 'start'}">${10 + day}</text>`);
  out.push(g.two ? `<text id="sr-cap" text-anchor="middle"><tspan x="${g.L + g.pw / 2}" y="${g.h - 16}">${CAP[0]}</tspan><tspan x="${g.L + g.pw / 2}" y="${g.h - 4}">${CAP[1]}</tspan></text>`
    : `<text id="sr-cap" x="${g.L + g.pw / 2}" y="${g.h - 4}" text-anchor="middle">${CAP.join(' ')}</text>`);
  out.push(`<line id="sr-cur" x1="${X(S.sel)}" x2="${X(S.sel)}" y1="${g.T}" y2="${yb}" stroke="#d8dee6" stroke-dasharray="3 3"/>`);
  svg.innerHTML = out.join('');
  readout();
}
function readout() {
  const D = S.D, i = S.sel;
  const parts = M.map(([k, name, , , dp]) => { const v = D.modes[k][i]; return v === null ? `${name}: no value in the source` : `${name}: ${v.toFixed(dp)} Hz`; });
  $('sr-read').textContent = `${label(i)} (source label; label ${i + 1} of ${N}). ` + parts.join('; ') + '.';
}
function select(i) {
  S.sel = Math.max(0, Math.min(N - 1, i));
  const c = $('sr-cur'), g = S.g, x = (g.L + S.sel / (N - 1) * g.pw).toFixed(1);
  if (c) { c.setAttribute('x1', x); c.setAttribute('x2', x); } readout();
}
function onKey(ev) {
  const step = { ArrowRight: 1, ArrowLeft: -1, PageUp: PER_DAY, PageDown: -PER_DAY }[ev.key];
  if (step !== undefined) { ev.preventDefault(); select(S.sel + step); } else if (ev.key === 'Home') { ev.preventDefault(); select(0); } else if (ev.key === 'End') { ev.preventDefault(); select(N - 1); }
}
function onPointer(ev) {
  const b = $('sr-svg').getBoundingClientRect(), g = S.g, x = ((ev.clientX - b.left) / b.width * g.w - g.L) / g.pw * (N - 1);
  select(Math.round(x)); $('sr-svg').focus();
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

window.__sgSchumann = Object.freeze({ open: t0 => { open(typeof t0 === 'number' ? t0 : performance.now()); }, pause: () => { if (S.state === 'loading') rel('Stopped when you left this subject. Nothing was loaded; open it again to load.'); }, resume() {}, release: m => rel(m) });
})();
