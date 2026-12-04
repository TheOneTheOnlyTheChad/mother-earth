/* Mother Earth · Signals §2 Spectral fingerprints: three USGS laboratory reference spectra (branch preview). Loaded on Open only (pinned SRI).
 * Assessment rev 2.1 (GPT PASS, R1-R2 closed); Chad's decisions D1-D7 and build go, 4 Dec 2026. Contract (§8.4): one 15 s deadline from the
 * click over module, fetch, size, hash, parse, schema and drawing, rechecked just before reveal; a body over the pinned length is not read
 * to the end; hash then schema before anything is shown; one generation per Open, aborted on close/leave, stale results dropped; "Try
 * again" after a timeout, network or drawing failure, none after an integrity or schema failure. The page text, samples and feature
 * table are static HTML and stay whatever happens here. Values are drawn at their real channels; deleted channels stay gaps. */
(() => {
'use strict';
const $ = id => document.getElementById(id);
/* BEGIN BUILDER DATA */
const PINS = {"data":["usgs-splib07a-beck-3.json",26115,"5df38d2238c86bc2c69a0d9ebdf90cdcf8c7c79c77e2beebfb9a5b9412a18350"],"nulls":[10,6,23]};
/* END BUILDER DATA */
const DIR = 'assets/signals/spectral/', DEADLINE_MS = 15000, N = 480, X0 = 0.25, X1 = 3.0;
const SM = [
  ['kaolinite', 'kaolinite-cm9', 5976, 'b', 'Kaolinite CM9', '#e2b65e'],
  ['hematite', 'hematite-gds27', 4865, 'a', 'Hematite GDS27', '#ef6b5b'],
  ['grass', 'grass-gds91', 21373, 'a', 'Lawn grass GDS91 (green)', '#6fd16f']];
const S = { state: 'idle', why: '', kind: '', gen: 0, ctl: null, D: null, sel: 0, band: false };
window.__sgSpectralState = Object.freeze({ get state() { return S.state; }, get why() { return S.why; }, get kind() { return S.kind; },
  get gen() { return S.gen; }, get sel() { return S.sel; }, get band() { return S.band; } });
const btn = $('sf-open'), status = $('sf-status'), view = $('sf-view'), LABEL = btn.textContent;
const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
const fin = x => typeof x === 'number' && Number.isFinite(x);

// ---------- schema (§8.4), before anything is shown
function checkData(D) {
  const bad = w => { throw Object.assign(new Error(`the data file is not valid (${w})`), { kind: 'schema' }); };
  if (!D || typeof D !== 'object' || Array.isArray(D)) bad('not an object');
  if (JSON.stringify(Object.keys(D)) !== JSON.stringify(['schema', 'wavelength_um', ...SM.map(s => s[0])])) bad('keys');
  if (D.schema !== 'me-signals-spectral-1') bad('schema');
  const w = D.wavelength_um;
  if (!Array.isArray(w) || w.length !== N || !w.every(fin) || w[0] !== 0.2051 || w[N - 1] !== 2.976) bad('wavelengths');
  for (let i = 1; i < N; i++) if (!(w[i] > w[i - 1])) bad('wavelength order');
  SM.forEach(([k, id, rec, pur], j) => {
    const b = D[k];
    if (!b || JSON.stringify(Object.keys(b)) !== '["id","record","instrument","quantity","purity","reflectance","stdmean"]') bad(k + ' block');
    if (b.id !== id || b.record !== rec || b.instrument !== 'BECK' || b.quantity !== 'AREF' || b.purity !== pur) bad(k + ' identity');
    const r = b.reflectance, s = b.stdmean;
    if (!Array.isArray(r) || !Array.isArray(s) || r.length !== N || s.length !== N) bad(k + ' length');
    let nul = 0;
    for (let i = 0; i < N; i++) {
      if (r[i] === null) { nul++; if (s[i] !== null) bad(k + ' uncertainty on a deleted channel'); continue; }
      if (!fin(r[i]) || r[i] < 0 || r[i] > 1.5) bad(k + ' reflectance');
      if (!fin(s[i]) || s[i] < 0) bad(k + ' uncertainty');
    }
    if (nul !== PINS.nulls[j]) bad(k + ' deleted count');
  });
}

// ---------- lifecycle
function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }
function clearView() { view.hidden = true; view.inert = false; view.style.visibility = ''; view.innerHTML = ''; S.D = null; S.band = false; }   // R1: every fresh Open starts with the band off
function fail(gen, why, kind) {
  if (gen !== S.gen) return;
  retire(); clearView(); S.state = 'failed'; S.why = why; S.kind = kind;
  const again = kind !== 'integrity' && kind !== 'schema';
  status.textContent = kind === 'draw' ? `Drawing failed (${why}). The graph is not shown; the description, samples and feature table stay available.`
    : `Couldn’t load the spectra (${why}). Nothing is drawn.` + (again ? '' : ' The same file would fail again, so there is no retry; reloading the page checks it once more.');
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
  btn.disabled = true; btn.hidden = false; status.textContent = 'Loading the spectra (one file, about 26 KB)…';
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
    S.D = D; S.sel = D.wavelength_um.findIndex(x => x >= 2.2049);
    try { view.style.visibility = 'hidden'; view.inert = true; view.hidden = false; build(); draw(); }
    catch (e) { throw Object.assign(new Error('the graph could not be drawn'), { kind: 'draw' }); }
    if (!alive()) return;
    if (left() < 0) throw Object.assign(new Error(LATE), { kind: 'timeout' });
    clearTimeout(timer); S.ctl = null; S.state = 'ready';
    view.style.visibility = ''; view.inert = false; btn.hidden = true;   // commit
    status.textContent = 'Loaded: three laboratory reference spectra (USGS Spectral Library Version 7, Beckman 5270).';
  } catch (e) {
    clearTimeout(timer);
    if (!alive()) return;
    fail(gen, e.message || 'the spectra could not be shown', e.kind || 'network');
  }
}

// ---------- view
function css() {
  if ($('sf-css')) return; const st = document.createElement('style'); st.id = 'sf-css'; st.textContent = `
#spectral .sf-box{position:relative;border:1px solid var(--line);background:#05070b;height:340px;min-width:0}
#spectral .sf-box svg{position:absolute;inset:0;width:100%;height:100%;display:block}
#spectral .sf-box svg:focus-visible{outline:2px solid var(--accent)}
#spectral .sf-box text{font:11px var(--mono,monospace);fill:#aab2bd}
#spectral .sf-read{font-size:14px;margin:8px 0;padding:6px 10px;border:1px solid var(--line);background:var(--card)}
#spectral .sf-key{font-size:13px;color:var(--dim)}#spectral .sf-chip{display:inline-block;width:18px;height:0;border-top:3px solid;margin:0 5px 3px 10px;vertical-align:middle}
#spectral .sf-bandlab{display:block;font-size:13px;margin:4px 0 8px;min-height:32px}`; document.head.appendChild(st); }
function build() {
  css();
  view.innerHTML = `
<div class="sg-fig"><p class="sg-figh">Reflectance factor (dimensionless) against wavelength, 0.25–3.0 µm. Points are the instrument’s channels; gaps are channels USGS deleted.</p>
<p class="sf-key">${SM.map(s => `<span class="sf-chip" style="border-color:${s[5]}"></span>${s[4]}`).join(' ')}</p>
<label class="sf-bandlab"><input type="checkbox" id="sf-band"> Show the error band: USGS standard deviation of the mean; not total uncertainty</label>
<div class="sf-box" id="sf-box"><svg id="sf-svg" tabindex="0" role="application" aria-label="Spectra chart: left and right arrows move the selected channel; Page Up and Page Down ten channels; Home and End the first and last." aria-describedby="sf-read"></svg></div>
<p class="sf-read" id="sf-read" aria-live="polite"></p>
<p class="dim">Hematite’s first valid channel (0.2481 µm) lies just left of the axis; the readout reaches it. No curve is extended past its own first or last channel.</p></div>`;
  $('sf-band').checked = S.band;
  $('sf-band').addEventListener('change', e => { S.band = e.target.checked; try { draw(); } catch (x) { fail(S.gen, 'the graph could not be drawn', 'draw'); } });
  const svg = $('sf-svg'); svg.addEventListener('keydown', onKey); svg.addEventListener('pointerdown', onPointer);
}
function geom() {
  const w = Math.max(320, Math.round($('sf-box').getBoundingClientRect().width) || 720), h = 340, L = 46, R = 12, T = 12, B = 34;
  return { w, h, L, R, T, B, pw: w - L - R, ph: h - T - B };
}
function draw() {
  const D = S.D, g = S.g = geom(), w = D.wavelength_um, svg = $('sf-svg');
  const X = x => (g.L + (x - X0) / (X1 - X0) * g.pw).toFixed(1), Y = y => (g.T + (1 - y) * g.ph).toFixed(1);
  svg.setAttribute('viewBox', `0 0 ${g.w} ${g.h}`);
  const out = [`<defs><clipPath id="sf-clip"><rect x="${g.L}" y="${g.T}" width="${g.pw}" height="${g.ph}"/></clipPath></defs>`];
  for (let k = 0; k <= 5; k++) { const y = k / 5; out.push(`<line x1="${g.L}" x2="${g.w - g.R}" y1="${Y(y)}" y2="${Y(y)}" stroke="#1d2531"/><text x="${g.L - 6}" y="${+Y(y) + 4}" text-anchor="end">${y.toFixed(1)}</text>`); }
  for (const x of [0.5, 1, 1.5, 2, 2.5, 3]) out.push(`<line x1="${X(x)}" x2="${X(x)}" y1="${g.T}" y2="${g.T + g.ph}" stroke="#1d2531"/><text x="${X(x)}" y="${g.h - 16}" text-anchor="middle">${x}</text>`);
  out.push(`<text x="${g.L + g.pw / 2}" y="${g.h - 2}" text-anchor="middle">wavelength (µm)</text>`);
  out.push(`<g clip-path="url(#sf-clip)">`);
  for (const [k, , , , , c] of SM) {
    const r = D[k].reflectance, s = D[k].stdmean;
    if (S.band) {   // one polygon per valid run, ± one standard deviation of the mean
      let i = 0;
      while (i < N) { if (r[i] === null) { i++; continue; } const a = i; while (i < N && r[i] !== null) i++;
        if (i - a < 2) continue; const up = [], dn = [];
        for (let j = a; j < i; j++) { up.push(`${X(w[j])},${Y(r[j] + s[j])}`); dn.unshift(`${X(w[j])},${Y(Math.max(0, r[j] - s[j]))}`); }
        out.push(`<polygon class="sf-band" data-k="${k}" points="${up.concat(dn).join(' ')}" fill="${c}" fill-opacity="0.25" stroke="none"/>`); }
    }
    let d = '', dots = '';
    for (let i = 0; i < N; i++) {
      if (r[i] === null) continue;
      d += (i > 0 && r[i - 1] !== null ? 'L' : 'M') + X(w[i]) + ' ' + Y(r[i]);
      dots += `M${X(w[i])} ${Y(r[i])}h0`;
    }
    out.push(`<path class="sf-line" data-k="${k}" d="${d}" fill="none" stroke="${c}" stroke-width="1.4"/><path class="sf-dots" data-k="${k}" d="${dots}" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`);
  }
  out.push(`<line id="sf-cur" x1="${X(w[S.sel])}" x2="${X(w[S.sel])}" y1="${g.T}" y2="${g.T + g.ph}" stroke="#d8dee6" stroke-dasharray="3 3"/></g>`);
  svg.innerHTML = out.join('');
  readout();
}
function readout() {
  const D = S.D, i = S.sel, w = D.wavelength_um[i];
  const parts = SM.map(([k, , , , name]) => { const r = D[k].reflectance[i], s = D[k].stdmean[i];
    return r === null ? `${name}: deleted by USGS (no measurement)` : `${name}: ${r.toFixed(3)}` + (s > 0 ? ` (± ${s.toFixed(4)} standard deviation of the mean)` : ' (no error estimate)'); });
  $('sf-read').textContent = `Channel ${i + 1} of ${N}, ${w.toFixed(4)} µm (${(299.792458 / w).toFixed(1)} THz). ` + parts.join('; ') + '.';
}
function select(i) {
  S.sel = Math.max(0, Math.min(N - 1, i));
  const c = $('sf-cur'), g = S.g, x = (g.L + (S.D.wavelength_um[S.sel] - X0) / (X1 - X0) * g.pw).toFixed(1);
  if (c) { c.setAttribute('x1', x); c.setAttribute('x2', x); } readout();
}
function onKey(ev) {
  const step = { ArrowRight: 1, ArrowLeft: -1, PageUp: 10, PageDown: -10 }[ev.key];
  if (step !== undefined) { ev.preventDefault(); select(S.sel + step); } else if (ev.key === 'Home') { ev.preventDefault(); select(0); } else if (ev.key === 'End') { ev.preventDefault(); select(N - 1); }
}
function onPointer(ev) {
  const b = $('sf-svg').getBoundingClientRect(), g = S.g, x = X0 + ((ev.clientX - b.left) / b.width * g.w - g.L) / g.pw * (X1 - X0), w = S.D.wavelength_um;
  let best = 0; for (let i = 1; i < N; i++) if (Math.abs(w[i] - x) < Math.abs(w[best] - x)) best = i;
  select(best); $('sf-svg').focus();
}
addEventListener('pagehide', () => {   // leave nothing that looks ready: release everything, offer a working Open again
  if (S.state === 'idle') return;
  retire(); clearView(); S.state = 'idle'; S.why = ''; S.kind = '';
  btn.hidden = false; btn.disabled = false; btn.textContent = LABEL;
  status.textContent = 'Released when you left the page. Nothing is loaded; open it again to reload.';
});
let rz = 0; if (window.ResizeObserver) new ResizeObserver(() => { if (rz || S.state !== 'ready') return; rz = requestAnimationFrame(() => { rz = 0; if (S.D) { try { draw(); } catch (e) { fail(S.gen, 'the graph could not be drawn', 'draw'); } } }); }).observe(view);

window.__sgSpectral = Object.freeze({ open: t0 => { open(typeof t0 === 'number' ? t0 : performance.now()); } });
})();
