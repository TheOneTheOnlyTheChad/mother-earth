/* Mother Earth · Signals §12B gravitational waves: GW150914 detector strain, LIGO H1 and L1 (branch preview; loaded on Open, SRI-pinned).
 * Assessment rev 2 (GPT recheck PASS); Chad's D1-D12, 5 Dec 2026. One reference: T_EVENT = GPS 1126259462.4 (09:50:45.4 UTC).
 * Contract (rev 2 §7.3): every asset is read capped, checked for exact length and SHA-256 before use, then parsed/decoded; the data file
 * is schema-checked. Data + series + table gate the panel (15 s deadline, rechecked before reveal); the two grids load alongside and fail
 * locally; each clip is fetched on its first Play as its own job (15 s). Integrity/schema/decode failures are terminal; network/timeout/
 * draw failures retryable. One generation per Open; leaving retires everything. Measured strain, processed views and the model differ. */
(() => {
'use strict';
if (window.__sgGw) return;   // a second evaluation (a script re-requested after a cancel) adds nothing (tiles host)
const $ = id => document.getElementById(id);
/* BEGIN BUILDER DATA */
const PINS = {"data":["gw150914-R1.json",24031,"950f8875ce709314ee6a343d74630e2a681ac131f8ec4de6f6266d1ce74f5842"],"grid_H1":["gw150914-grid-H1.png",9639,"9f9b5aab9d1974a2ec0125f9d01233a95e885880656ea594a5361b458b3c1273"],"grid_L1":["gw150914-grid-L1.png",9252,"72be52a04e4f07ab918a2149de37e10f7378945aa52ecf30f7cb12d6e7139d60"],"H1_orig":["gw150914-H1-orig-8k.flac",15106,"a429ff1aed2d774c685556601c0c10ec53a7e4fb8f744ad1391d336ee6cdbe51"],"L1_orig":["gw150914-L1-orig-8k.flac",16044,"47dc49ff6cf68817ec4deaccb9642ac7b88ee5d026b6594e28cf152707f84eca"],"H1_ssb400":["gw150914-H1-ssb400-8k.flac",19469,"3e92ed6971d2c7ba00632642c2dabf9822544d013dbfa15f73ac68b6874dddaa"],"L1_ssb400":["gw150914-L1-ssb400-8k.flac",21498,"5335de53cb475f608b8646a59ff5fc9094f498fc36d0114e5ba8ba747bb0f7d0"]};
/* END BUILDER DATA */
const DIR = 'assets/signals/gw/', MS = 15000, TE = 1126259462.4, N = 1639, DT = 1 / 2048, W = [1126259461.8, 1126259462.6];
const KEYS = '["schema","event","event_version","catalog","doi","detectors","t_event_gps","gps_minus_utc_s","sources","window_gps","series","model","peaks","quiet_interval_rel_s","align","grids","audio"]';
const IDENT = '["me-signals-gw-data-1","GW150914","GW150914-v3","GWTC-1-confident","10.7935/82H3-HH23",["H1","L1"],1126259462.4,17]';
const SRCS = '{"S1":["H-H1_GWOSC_4KHZ_R1-1126259447-32.hdf5","c5ea87beced5094b56b4d694f3a36e6d59f74d3a46e546b980a6a199d1f252a9"],"S2":["L-L1_GWOSC_4KHZ_R1-1126259447-32.hdf5","9d65bde82f7ec035bea4c02228bce4acb3dcaae774c047edce71ef2ad64f1cc4"],"N1":["H-H1_GWOSC_4KHZ_R1-1126257415-4096.hdf5","8ef8b762cff53b422429c474b1e35a6d9bfa86f3ed0c0d3e855f599781390a27"],"N2":["L-L1_GWOSC_4KHZ_R1-1126257415-4096.hdf5","bdd2dca270ad5205355b35d1a0da764c3927650917d971a10ecc6113efe4ebf4"],"F3":["fig1-waveform-H.txt","720a2ae7d4d0cfbe3af29ed42d1450ec8f312e4ec15e7fd1df80d5a3ca134c97"],"F4":["fig1-waveform-L.txt","35615f652c9dda90a947ccf2c6e97835dd784b563ded5ebe4d6810de09db6e0c"]}';
const ST0 = 1126259461.8000488, MT0 = { H1: 1126259462.2500498, L1: 1126259462.2500079 }, MN = { H1: 430, L1: 431 }, C0 = 1126259460.4001465;
const UNITS = { strain_filtered: 'strain', whitened: 'quiet-interval sigma' };
const CLIP = { H1_orig: ['H1', 'none', 'H1 (Hanford), original pitch and speed', '35–350 Hz, as processed'],
  L1_orig: ['L1', 'none', 'L1 (Livingston), original pitch and speed', '35–350 Hz, as processed'],
  H1_ssb400: ['H1', 'ssb+400Hz', 'H1, every frequency raised by 400 Hz (transformed)', '35–350 Hz heard as 435–750 Hz; timing unchanged'],
  L1_ssb400: ['L1', 'ssb+400Hz', 'L1, every frequency raised by 400 Hz (transformed)', '35–350 Hz heard as 435–750 Hz; timing unchanged'] };
const S = { state: 'idle', why: '', kind: '', gen: 0, ctl: null, V: null, sel: 0, view: 'strain_filtered', model: false, align: false, spec: 'H1',
  gs: { H1: 'none', L1: 'none' }, gc: {}, codes: {}, clip: 'H1_orig', el: {}, cs: {}, job: null, urls: [], paused: false, dirty: false };
window.__sgGwState = Object.freeze({ get state() { return S.state; }, get why() { return S.why; }, get kind() { return S.kind; }, get gen() { return S.gen; },
  get sel() { return S.sel; }, get view() { return S.view; }, get model() { return S.model; }, get align() { return S.align; }, get spec() { return S.spec; },
  get grids() { return { ...S.gs }; }, get clips() { return { ...S.cs }; }, get urls() { return S.urls.length; }, get job() { return !!S.job; },
  get paused() { return S.paused; }, get dirty() { return S.dirty; }, get playing() { return Object.values(S.el).some(a => !a.paused); } });
const btn = $('gw-open'), status = $('gw-status'), view = $('gw-view'), LABEL = btn.textContent;
const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
const E = (m, kind) => Object.assign(new Error(m), { kind });

// ---------- schema (rev 2 §7.3): exact identity, finite numbers, safe counts, decoded byte lengths, containment; no coercion
const fin = x => typeof x === 'number' && Number.isFinite(x), near = (a, b, e) => fin(a) && Math.abs(a - b) <= e;
function i16(s, n, bad) {
  if (typeof s !== 'string' || !/^[A-Za-z0-9+/]*={0,2}$/.test(s)) bad('series encoding');
  let b; try { b = atob(s); } catch (e) { bad('series encoding'); }
  if (b.length !== 2 * n) bad('decoded byte length');
  const out = new Float64Array(n); for (let i = 0; i < n; i++) { const v = b.charCodeAt(2 * i) | b.charCodeAt(2 * i + 1) << 8; out[i] = v > 32767 ? v - 65536 : v; }
  return out;
}
function checkData(D) {
  const bad = w => { throw E(`the data file is not valid (${w})`, 'schema'); };
  if (!D || typeof D !== 'object' || Array.isArray(D) || JSON.stringify(Object.keys(D)) !== KEYS) bad('keys');
  if (JSON.stringify([D.schema, D.event, D.event_version, D.catalog, D.doi, D.detectors, D.t_event_gps, D.gps_minus_utc_s]) !== IDENT) bad('identity');
  const sr = {}; if (!D.sources || typeof D.sources !== 'object') bad('sources');
  for (const k in D.sources) { const s = D.sources[k]; sr[k] = [s && s.file, s && s.sha256]; }
  if (JSON.stringify(sr) !== SRCS) bad('sources');
  if (!Array.isArray(D.window_gps) || D.window_gps.length !== 2 || !near(D.window_gps[0], W[0], 1e-6) || !near(D.window_gps[1], W[1], 1e-6)) bad('window');
  if (JSON.stringify(D.quiet_interval_rel_s) !== '[-12,-4]' || !D.align || D.align.ms !== 6.9 || D.align.invert !== true) bad('quiet interval or alignment');
  const V = { s: {}, m: {}, pk: {} };
  for (const det of ['H1', 'L1']) {
    const g = D.series && D.series[det]; if (!g || JSON.stringify(Object.keys(g)) !== '["strain_filtered","whitened"]') bad(det + ' series');
    V.s[det] = {};
    for (const v of ['strain_filtered', 'whitened']) {
      const s = g[v];
      if (!s || JSON.stringify(Object.keys(s)) !== '["t0_gps","dt_s","n","scale","units","data"]') bad(`${det} ${v} keys`);
      if (!near(s.t0_gps, ST0, 1e-6) || s.dt_s !== DT || !Number.isSafeInteger(s.n) || s.n !== N || !fin(s.scale) || !(s.scale > 0) || s.units !== UNITS[v]) bad(`${det} ${v} times, count, scale or units`);
      const a = i16(s.data, N, bad); for (let i = 0; i < N; i++) a[i] *= s.scale; V.s[det][v] = a;
    }
    const m = D.model && D.model[det];
    if (!m || JSON.stringify(Object.keys(m)) !== '["t0_gps","dt_s","n","scale","units","data"]') bad(det + ' model keys');
    if (!near(m.t0_gps, MT0[det], 1e-6) || m.dt_s !== DT || !Number.isSafeInteger(m.n) || m.n !== MN[det] || !fin(m.scale) || !(m.scale > 0) || m.units !== 'strain') bad(det + ' model times, count, scale or units');
    const a = i16(m.data, m.n, bad); for (let i = 0; i < m.n; i++) a[i] *= m.scale; V.m[det] = { t0: m.t0_gps, v: a };
    const p = D.peaks && D.peaks[det]; if (!p || !fin(p.gps) || !fin(p.sigma) || p.gps < W[0] || p.gps >= W[1]) bad(det + ' peak');
    V.pk[det] = p;
    const q = D.grids && D.grids[det], pin = PINS['grid_' + det];
    if (!q || q.file !== pin[0] || q.bytes !== pin[1] || q.sha256 !== pin[2] || q.rows !== 32 || q.cols !== 615 || q.f_first_hz !== 16 || q.f_last_hz !== 512 || q.df_hz !== 16
      || !near(q.c0_gps, C0, 1e-6) || q.hop_s !== 1 / 256 || q.window_s !== 1 / 16 || q.lo !== 0 || q.hi !== 25 || !q.codes || Object.keys(q.codes).length !== 3 || q.codes['0'] !== 'below' || q.codes['1-254'] !== 'linear' || q.codes['255'] !== 'above') bad(det + ' grid');
  }
  if (!near(V.pk.H1.gps, TE, 0.05) || !(TE <= ST0 + N * DT)) bad('event outside the window');
  if (!D.audio || JSON.stringify(Object.keys(D.audio)) !== JSON.stringify(Object.keys(CLIP))) bad('audio keys');
  for (const k in CLIP) { const a = D.audio[k], pin = PINS[k];
    if (!a || a.file !== pin[0] || a.bytes !== pin[1] || a.sha256 !== pin[2] || a.rate_hz !== 8000 || a.samples !== 32000 || a.seconds !== 4 || a.detector !== CLIP[k][0] || a.transform !== CLIP[k][1]
      || !near(a.start_gps, TE - 2, 1e-6) || !near(a.end_gps, TE + 2, 1e-6)) bad(k + ' audio'); }
  return V;
}

// ---------- capped, hashed reads (every asset)
async function readPinned(pin, signal) {
  let r; try { r = await fetch(DIR + pin[0], { signal, cache: 'no-cache' }); } catch (e) { throw E(e.name === 'AbortError' ? 'the request was cancelled' : `${pin[0]} could not be fetched`, 'network'); }
  if (!r.ok) throw E(`${pin[0]}: HTTP ${r.status}`, 'network');
  const big = () => E(`stopped reading ${pin[0]}: larger than expected`, 'integrity');
  if (+r.headers.get('content-length') > pin[1]) { try { await r.body.cancel(); } catch (e) { /* ignore */ } throw big(); }
  let buf;
  if (!r.body || !r.body.getReader) { buf = await r.arrayBuffer(); if (buf.byteLength > pin[1]) throw big(); }
  else { const rd = r.body.getReader(), parts = []; let tot = 0;
    for (;;) { const { done, value } = await rd.read(); if (done) break; tot += value.byteLength;
      if (tot > pin[1]) { try { await rd.cancel(); } catch (e) { /* ignore */ } throw big(); } parts.push(value); }
    const u = new Uint8Array(tot); let o = 0; for (const v of parts) { u.set(v, o); o += v.byteLength; } buf = u.buffer; }
  if (buf.byteLength !== pin[1] || await hex(buf) !== pin[2]) throw E(`${pin[0]} does not match its fingerprint`, 'integrity');
  return buf;
}

// ---------- lifecycle
function dropEl(a) { if (!a) return; try { a.pause(); } catch (e) { /* ignore */ } a.removeAttribute('src'); try { a.load(); } catch (e) { /* ignore */ } a.remove(); }
function cancelJob() { const j = S.job; if (!j) return; S.job = null; j.dead = true; clearTimeout(j.tm); j.ctl.abort(); dropEl(j.el); if (j.url) { URL.revokeObjectURL(j.url); S.urls = S.urls.filter(x => x !== j.url); } if (S.cs[j.k] === 'loading') S.cs[j.k] = 'none'; }
function retire() {
  S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } for (const d in S.gc) { clearTimeout(S.gc[d].tm); S.gc[d].ctl.abort(); } S.gc = {}; cancelJob();
  for (const k in S.el) dropEl(S.el[k]); S.el = {}; for (const u of S.urls) URL.revokeObjectURL(u); S.urls = [];
  S.gs = { H1: 'none', L1: 'none' }; S.codes = {}; S.cs = {};
}
function clearView() { view.hidden = true; view.inert = false; view.style.visibility = ''; view.innerHTML = ''; S.V = null; }
function fail(gen, why, kind) {
  if (gen !== S.gen) return;
  retire(); clearView(); S.state = 'failed'; S.why = why; S.kind = kind;
  const again = kind !== 'integrity' && kind !== 'schema';
  status.textContent = kind === 'draw' ? `Drawing failed (${why}). The chart is not shown; the description and tables stay available.`
    : `Couldn’t load the detector data (${why}). Nothing is drawn.` + (again ? '' : ' The same file would fail again, so there is no retry; reloading the page checks it once more.');
  btn.hidden = !again; btn.disabled = false; btn.textContent = 'Try again';
}
async function open(t0) {
  retire(); clearView();
  const gen = S.gen, ctl = new AbortController(); S.ctl = ctl; S.state = 'loading'; S.why = ''; S.kind = ''; S.view = 'strain_filtered'; S.model = false; S.align = false; S.spec = 'H1'; S.clip = 'H1_orig';
  btn.disabled = true; btn.hidden = false; status.textContent = 'Loading the detector data and two spectrogram pictures (about 43 KB)…';
  const LATE = 'it took longer than 15 seconds', left = () => MS - (performance.now() - t0);
  const timer = setTimeout(() => fail(gen, LATE, 'timeout'), Math.max(0, left()));
  const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;
  loadGrids(gen, t0);
  try {
    const buf = await readPinned(PINS.data, ctl.signal);
    if (!alive()) return;
    let D; try { D = JSON.parse(new TextDecoder().decode(buf)); } catch (e) { throw E('the data file is not valid (parse)', 'schema'); }
    const V = checkData(D);
    if (!alive()) return;
    S.V = V; S.sel = Math.round((V.pk.H1.gps - ST0) / DT);
    try { view.style.visibility = 'hidden'; view.inert = true; view.hidden = false; build(); draw(); drawSpec(); }
    catch (e) { throw E('the chart could not be drawn', 'draw'); }
    if (!alive()) return;
    if (left() < 0) throw E(LATE, 'timeout');
    clearTimeout(timer); S.ctl = null; S.state = 'ready';
    view.style.visibility = ''; view.inert = false; btn.hidden = true;   // commit
    status.textContent = 'Loaded: GW150914 as measured by LIGO Hanford (H1) and Livingston (L1), processed for display. Historical data, not live.';
  } catch (e) {
    clearTimeout(timer);
    if (!alive()) return;
    fail(gen, e.message || 'the data could not be shown', e.kind || 'network');
  }
}

// ---------- grids: alongside the data; one job per grid (own controller, timer and absolute deadline); failures stay local
function loadGrids(gen, t0, only) {
  for (const d of only || ['H1', 'L1']) {
    const o = S.gc[d]; if (o) { clearTimeout(o.tm); o.ctl.abort(); }
    const ctl = new AbortController(), dl = t0 + MS, j = S.gc[d] = { ctl, tm: 0 }, mine = () => gen === S.gen && S.gc[d] === j;
    const late = () => { if (performance.now() > dl) throw E('', 'timeout'); };
    const end = st => { if (!mine()) return; clearTimeout(j.tm); ctl.abort(); delete S.gc[d]; S.gs[d] = st;
      try { drawSpec(); } catch (e) { S.gs[d] = 'failed:draw'; drawSpec(); } };
    j.tm = setTimeout(() => end('failed:timeout'), Math.max(0, dl - performance.now()));
    S.gs[d] = 'loading';
    (async () => {
      let st;
      try {
        const buf = await readPinned(PINS['grid_' + d], ctl.signal);
        if (!mine()) return; late();
        let bm; try { bm = await createImageBitmap(new Blob([buf], { type: 'image/png' })); } catch (e) { throw E('', 'decode'); }
        try {
          if (!mine()) return; late();
          if (bm.width !== 615 || bm.height !== 32) throw E('', 'decode');
          const c = document.createElement('canvas'); c.width = 615; c.height = 32; const cx = c.getContext('2d'); cx.drawImage(bm, 0, 0);
          const p = cx.getImageData(0, 0, 615, 32).data, out = new Uint8Array(615 * 32);
          for (let i = 0; i < out.length; i++) { const r = p[4 * i]; if (p[4 * i + 1] !== r || p[4 * i + 2] !== r || p[4 * i + 3] !== 255) throw E('', 'decode'); out[i] = r; }
          late(); S.codes[d] = out; st = 'ready';
        } finally { bm.close(); }
      } catch (e) { st = 'failed:' + (e.kind || 'network'); }
      end(st);
    })();
  }
}

// ---------- view
const f1 = x => x.toFixed(1);
function build() {
  const r = (n, v, l, c) => `<label><input type="radio" name="${n}" value="${v}"${c ? ' checked' : ''}> ${l}</label>`;
  view.innerHTML = `
<div class="sg-fig"><p class="sg-figh">GW150914, 14 Sep 2015: the strain measured by the two LIGO detectors, 0.6 s before to 0.2 s after 09:50:45.4 UTC.</p>
<div class="gw-ctl" role="group" aria-label="View">${r('gw-view', 'strain_filtered', 'Measured strain, filtered', 1)}${r('gw-view', 'whitened', 'Processed: whitened')}
<label><input type="checkbox" id="gw-model"> Show the model</label><label><input type="checkbox" id="gw-align" disabled> Align L1 to H1 (6.9 ms, inverted)</label></div>
<p class="dim" id="gw-vnote"></p>
<div class="gw-box" id="gw-box"><svg id="gw-svg" tabindex="0" role="application" aria-label="Detector strain: arrows move one sample, Page Up/Down 20 ms, Home/End the ends." aria-describedby="gw-read"></svg></div>
<p class="gw-read" id="gw-read" aria-live="polite"></p></div>
<div class="sg-fig"><p class="sg-figh">Spectrogram of the whitened strain, 2.0 s before to 0.4 s after 09:50:45.4 UTC, 16–512 Hz. Colour: power ÷ average noise power, fixed scale 0–25 (white: above 25).</p>
<div class="gw-ctl" role="group" aria-label="Detector">${r('gw-spec', 'H1', 'H1 (Hanford)', 1)}${r('gw-spec', 'L1', 'L1 (Livingston)')}</div>
<canvas id="gw-spec" width="615" height="32" role="img" aria-label="Spectrogram"></canvas><p class="dim" id="gw-smsg"></p></div>
<div class="sg-fig"><p class="sg-figh">Listen: detector strain turned into sound. Not a recording; no sound travelled from the black holes.</p>
<div class="gw-ctl" role="group" aria-label="Clip">${Object.keys(CLIP).map((k, i) => r('gw-clip', k, CLIP[k][2], !i)).join('')}</div>
<div class="sd-player"><button type="button" id="gw-play">Play</button><button type="button" id="gw-stop" disabled>Stop</button><label>Volume <input type="range" id="gw-vol" min="0" max="1" step="0.05" value="0.8"></label></div>
<p class="dim" id="gw-pmsg" aria-live="polite">Nothing is loaded until you press Play. Each clip is 4 s with the merger near the middle, whitened and filtered 35–350 Hz, levelled to its own peak (relative loudness only).</p></div>`;
  for (const e of view.querySelectorAll('input[name=gw-view]')) e.addEventListener('change', () => { S.view = e.value; draw(); });
  $('gw-model').addEventListener('change', e => { S.model = e.target.checked; draw(); });
  $('gw-align').addEventListener('change', e => { S.align = e.target.checked; draw(); });
  for (const e of view.querySelectorAll('input[name=gw-spec]')) e.addEventListener('change', () => { S.spec = e.value; drawSpec(); });
  for (const e of view.querySelectorAll('input[name=gw-clip]')) e.addEventListener('change', () => { cancelJob(); for (const k in S.el) S.el[k].pause(); S.clip = e.value; $('gw-stop').disabled = !S.el[S.clip]; note(); });
  $('gw-play').addEventListener('click', play); $('gw-stop').addEventListener('click', stop);
  $('gw-vol').addEventListener('input', () => { for (const k in S.el) S.el[k].volume = +$('gw-vol').value; });
  const svg = $('gw-svg'); svg.addEventListener('keydown', onKey); svg.addEventListener('pointerdown', onPointer);
}
function geom() { const w = Math.max(320, Math.round($('gw-box').getBoundingClientRect().width) || 720), L = 52, R = 10, T = 8, ph = 130, gap = 20, B = 34; return { w, L, R, T, ph, gap, B, pw: w - L - R, h: T + 2 * ph + gap + B }; }
function scaleOf() { const V = S.V, v = S.view; let m = 0; for (const d of ['H1', 'L1']) for (const x of V.s[d][v]) m = Math.max(m, Math.abs(x));
  if (v === 'strain_filtered') { if (S.model) for (const d of ['H1', 'L1']) for (const x of V.m[d].v) m = Math.max(m, Math.abs(x)); return Math.ceil(m * 1e21 * 2) / 2 / 1e21; } return Math.ceil(m); }
function draw() {
  const V = S.V, g = S.g = geom(), svg = $('gw-svg'), v = S.view, Y0 = scaleOf(), wh = v === 'whitened';
  $('gw-model').disabled = wh; $('gw-align').disabled = !wh;
  $('gw-vnote').textContent = wh ? 'Processed: each detector’s noise flattened (whitened), filtered 35–350 Hz and scaled to the noise in a quiet stretch 12 to 4 s before (σ). This σ is not the detection significance.'
    : 'Measured strain (dimensionless, shown ×10⁻²¹), processed for display: filtered 35–350 Hz with selected narrow spectral peaks attenuated.' + (S.model ? ' Dashed: the model, a numerical-relativity waveform published with the detection paper’s Figure 1, not a measurement.' : '');
  svg.setAttribute('viewBox', `0 0 ${g.w} ${g.h}`);
  const X = t => g.L + (t - W[0]) / (W[1] - W[0]) * g.pw, out = [], yb = g.T + 2 * g.ph + g.gap;
  ['H1', 'L1'].forEach((d, j) => {
    const top = g.T + j * (g.ph + g.gap), Y = y => top + (0.5 - y / (2 * Y0)) * g.ph, flip = wh && S.align && d === 'L1', sh = flip ? 0.0069 : 0;
    out.push(`<g class="gw-panel" data-d="${d}" data-top="${top}" data-h="${g.ph}" data-y0="${Y0}"><rect x="${g.L}" y="${top}" width="${f1(g.pw)}" height="${g.ph}" fill="none" stroke="#1d2531"/><line x1="${g.L}" x2="${f1(g.L + g.pw)}" y1="${f1(Y(0))}" y2="${f1(Y(0))}" stroke="#1d2531"/>`);
    const lab = y => wh ? y + ' σ' : (y * 1e21).toFixed(1);
    out.push(`<text x="${g.L - 4}" y="${top + 10}" text-anchor="end">${lab(Y0)}</text><text x="${g.L - 4}" y="${top + g.ph}" text-anchor="end">${lab(-Y0)}</text>`);
    const a = V.s[d][v], pts = []; for (let i = 0; i < N; i++) pts.push(f1(X(ST0 + i * DT + sh)) + ',' + f1(Y(flip ? -a[i] : a[i])));
    out.push(`<polyline class="gw-trace" points="${pts.join(' ')}" fill="none" stroke="${j ? '#6fb7ef' : '#e2b65e'}" stroke-width="1"/>`);
    if (!wh && S.model) { const m = V.m[d], q = []; for (let i = 0; i < m.v.length; i++) q.push(f1(X(m.t0 + i * DT)) + ',' + f1(Y(m.v[i])));
      out.push(`<polyline class="gw-model" points="${q.join(' ')}" fill="none" stroke="#c38fe8" stroke-width="1.5" stroke-dasharray="4 3"/>`); }
    out.push(`<text x="${g.L + 6}" y="${top + 14}">${d === 'H1' ? 'H1 Hanford' : 'L1 Livingston' + (flip ? ' (shifted 6.9 ms later, inverted)' : '')}, ${wh ? 'σ' : 'strain ×10⁻²¹'}</text></g>`);
  });
  const nar = g.pw < 480;
  for (let k = -6; k <= 2; k++) { const x = X(TE + k / 10); out.push(`<line x1="${f1(x)}" x2="${f1(x)}" y1="${g.T}" y2="${yb}" stroke="${k ? '#161d27' : '#2a3442'}"/>`);
    if (!nar || k % 2 === 0) out.push(`<text class="gw-tick" x="${f1(x)}" y="${yb + 14}" text-anchor="${k === -6 ? 'start' : k === 2 ? 'end' : 'middle'}">${k ? (k > 0 ? '+' : '−') + Math.abs(k / 10).toFixed(1) : '0'}${nar ? '' : ' s'}</text>`); }
  out.push(`<text x="${g.L}" y="${yb + 28}">seconds from 09:50:45.4 UTC, 14 Sep 2015${nar ? '' : ' (GPS 1126259462.4)'}</text><line id="gw-cur" x1="0" x2="0" y1="${g.T}" y2="${yb}" stroke="#d8dee6" stroke-dasharray="3 3"/>`);
  svg.innerHTML = out.join(''); select(S.sel);
}
const COL = [[68, 1, 84], [59, 82, 139], [33, 145, 140], [94, 201, 98], [253, 231, 37]];
function drawSpec() {
  const c = $('gw-spec'), m = $('gw-smsg'); if (!c || !S.V) return;
  const d = S.spec, st = S.gs[d], cx = c.getContext && c.getContext('2d');
  if (!cx) { m.textContent = 'The spectrogram can’t be drawn in this browser (no 2D canvas). The chart and tables hold the observation.'; return; }
  cx.clearRect(0, 0, 615, 32); delete c.dataset.d;
  if (st !== 'ready') { const k = st.split(':')[1], term = k === 'integrity' || k === 'decode';
    m.textContent = st === 'loading' ? 'Loading the spectrogram…' : `Spectrogram unavailable (${k === 'integrity' ? 'the file does not match its fingerprint' : k === 'decode' ? 'the picture could not be read' : k === 'timeout' ? 'it took longer than 15 seconds' : k === 'draw' ? 'drawing failed' : k === 'cancelled' ? 'loading stopped when you left this subject' : 'it could not be fetched'}).`
      + (term ? ' The same file would fail again; the chart and tables are unaffected.' : ' The chart and tables are unaffected.');
    if (st.startsWith('failed:') && !term) { const b = document.createElement('button'); b.type = 'button'; b.id = 'gw-sretry'; b.textContent = 'Try the spectrogram again';
      b.addEventListener('click', () => { if (S.state !== 'ready') return; loadGrids(S.gen, performance.now(), ['H1', 'L1'].filter(x => S.gs[x].startsWith('failed:') && !/integrity|decode/.test(S.gs[x]))); drawSpec(); }); m.append(' ', b); }
    return; }
  const id = cx.createImageData(615, 32), z = S.codes[d];
  for (let i = 0; i < z.length; i++) { const v = z[i], o = 4 * i; let rgb;
    if (v === 255) rgb = [255, 255, 255]; else if (v === 0) rgb = [0, 0, 0];
    else { const f = (v - 1) / 253 * 4, k = Math.min(3, Math.floor(f)), u = f - k; rgb = COL[k].map((a, j) => Math.round(a + (COL[k + 1][j] - a) * u)); }
    id.data[o] = rgb[0]; id.data[o + 1] = rgb[1]; id.data[o + 2] = rgb[2]; id.data[o + 3] = 255; }
  cx.putImageData(id, 0, 0); c.dataset.d = d;
  m.textContent = `${d === 'H1' ? 'H1 (Hanford)' : 'L1 (Livingston)'}: time runs left to right from −2.0 to +0.4 s, frequency upwards from 16 to 512 Hz (bins 16 Hz apart). The bright rising streak just after 0 s is the chirp.`;
}
const utc = t => { const s = 45.4 + (t - TE); return `09:50:${s < 10 ? '0' : ''}${s.toFixed(3)} UTC`; };
function readout() {
  const V = S.V, i = S.sel, t = ST0 + i * DT, wh = S.view === 'whitened', rel = t - TE;
  const al = wh && S.align, f = i - 0.0069 / DT, sg = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(wh ? 1 : 2) + (wh ? ' σ' : ' ×10⁻²¹');
  const val = d => { const a = V.s[d][S.view]; if (!(al && d === 'L1')) return sg(wh ? a[i] : a[i] * 1e21);
    if (f < 0) return 'no sample here (its record starts 6.9 ms later once shifted)';
    const k = Math.floor(f), u = f - k; return sg(-(a[k] + (k + 1 < N ? (a[k + 1] - a[k]) * u : 0))); };
  let mod = ''; if (!wh && S.model) mod = ' Model: ' + ['H1', 'L1'].map(d => { const m = V.m[d], k = Math.round((t - m.t0) / DT); return k < 0 || k >= m.v.length ? d + ' outside the model' : `${d} ${(m.v[k] < 0 ? '−' : '') + Math.abs(m.v[k] * 1e21).toFixed(2)} ×10⁻²¹`; }).join('; ') + '.';
  $('gw-read').textContent = `${rel < 0 ? '−' : '+'}${Math.abs(rel).toFixed(4)} s (${utc(t)}; GPS ${t.toFixed(4)}), sample ${i + 1} of ${N}. ${wh ? 'Whitened' : 'Filtered strain'}: H1 ${val('H1')}; L1 ${al ? `(shifted 6.9 ms, inverted; detector time GPS ${(t - 0.0069).toFixed(4)}, interpolated) ` : ''}${val('L1')}.${mod}`
    + (wh ? ' σ here is the quiet-stretch noise level, not the detection significance.' : '');
}
function select(i) {
  S.sel = Math.max(0, Math.min(N - 1, i)); const c = $('gw-cur'), g = S.g;
  if (c) { const x = f1(g.L + (S.sel * DT + ST0 - W[0]) / (W[1] - W[0]) * g.pw); c.setAttribute('x1', x); c.setAttribute('x2', x); }
  readout();
}
function onKey(ev) { const s = { ArrowRight: 1, ArrowLeft: -1, PageUp: 41, PageDown: -41 }[ev.key];
  if (s !== undefined) { ev.preventDefault(); select(S.sel + s); } else if (ev.key === 'Home') { ev.preventDefault(); select(0); } else if (ev.key === 'End') { ev.preventDefault(); select(N - 1); } }
function onPointer(ev) { const b = $('gw-svg').getBoundingClientRect(), g = S.g, t = W[0] + ((ev.clientX - b.left) / b.width * g.w - g.L) / g.pw * (W[1] - W[0]); select(Math.round((t - ST0) / DT)); $('gw-svg').focus(); }

// ---------- audio: one clip per job, fetched on first Play; one player across sections
function note(msg) { const k = S.clip; $('gw-pmsg').textContent = msg || `${CLIP[k][2]}: ${CLIP[k][3]}. 4 s around the merger; detector strain rendered as sound, not a recording.`; }
function pauseOthers(mine) { for (const a of document.querySelectorAll('audio')) if (a !== mine && !a.paused) { try { a.pause(); } catch (e) { /* ignore */ } } }
document.addEventListener('play', ev => { for (const k in S.el) { const a = S.el[k]; if (ev.target !== a && !a.paused) { a.pause(); note('Paused because another recording started.'); } } }, true);
function start(k) { const a = S.el[k]; if (S.paused) return note('Loaded. Press Play to listen.'); if (document.hidden) return note('Loaded. Press Play to listen.'); pauseOthers(a); a.volume = +$('gw-vol').value; a.currentTime = 0; $('gw-stop').disabled = false;
  const p = a.play(); note(`Playing: ${CLIP[k][2]} (${CLIP[k][3]}).`); if (p && p.catch) p.catch(e => note(`Loaded. The browser needs another press (${e && e.name || 'blocked'}): press Play again.`)); }
function play() {
  if (S.state !== 'ready' || S.paused) return; const k = S.clip;
  if (S.el[k]) return start(k);
  if (S.cs[k] && /^failed:(integrity|decode)/.test(S.cs[k])) return note(`This clip is unavailable (${S.cs[k].slice(7)}); the same file would fail again. The chart and tables hold the observation.`);
  if (S.job) return;
  const gen = S.gen, ctl = new AbortController(), j = { k, ctl, dead: false, el: null, url: null, tm: 0, dl: performance.now() + MS }; S.job = j; S.cs[k] = 'loading';
  note(`Loading ${CLIP[k][2]} (about ${Math.round(PINS[k][1] / 1000)} KB)…`);
  const live = () => !j.dead && gen === S.gen && S.job === j, LATE = 'it took longer than 15 seconds';
  const bad = (why, kind) => { if (!live()) return; cancelJob(); S.cs[k] = 'failed:' + kind; note(`Sound unavailable (${why}).` + (/integrity|decode/.test(kind) ? ' The same file would fail again.' : ' Press Play to try again.')); };
  j.tm = setTimeout(() => bad(LATE, 'timeout'), MS);
  (async () => {
    try {
      const buf = await readPinned(PINS[k], ctl.signal); if (!live()) return; if (performance.now() > j.dl) return bad(LATE, 'timeout');
      const a = document.createElement('audio');
      if (!a.canPlayType || !a.canPlayType('audio/flac')) return bad('this browser does not play FLAC', 'decode');
      const u = URL.createObjectURL(new Blob([buf], { type: 'audio/flac' })); j.url = u; j.el = a; S.urls.push(u);
      a.preload = 'auto'; a.hidden = true;
      a.oncanplay = () => { if (!live()) return; a.oncanplay = a.onerror = null;
        if (performance.now() > j.dl) return bad(LATE, 'timeout');
        if (Math.abs(a.duration - 4) > 0.05) return bad('the decoded sound has an unexpected length', 'decode');
        clearTimeout(j.tm); S.el[k] = a; S.cs[k] = 'ready'; j.el = null; j.url = null; S.job = null;
        a.addEventListener('ended', () => note()); if (S.clip === k) start(k); };
      a.onerror = () => bad('the sound could not be decoded in this browser', 'decode');
      a.src = u; a.load(); view.appendChild(a);
    } catch (e) { bad(e.message, e.kind || 'network'); }
  })();
}
function stop() { const a = S.el[S.clip]; if (!a) return; a.pause(); a.currentTime = 0; note('Stopped.'); }
document.addEventListener('visibilitychange', () => { if (!document.hidden) return;
  if (S.job) { cancelJob(); note('Stopped loading because the page was hidden. Press Play to load it.'); }
  for (const k in S.el) if (!S.el[k].paused) { S.el[k].pause(); note('Paused because the page was hidden. Press Play to continue.'); } });
// Tiles-host lifecycle adapter (ported 17 Dec 2026 from the paused UW Stage 2.a proof; re-reviewed) (host calls only these; no synthetic lifecycle events).
// release: leave nothing that looks ready: release everything, offer a working Open again (pagehide and host eviction).
function releaseAll(msg) {
  if (S.state === 'idle') return;
  retire(); clearView(); S.state = 'idle'; S.why = ''; S.kind = ''; S.dirty = false;
  btn.hidden = false; btn.disabled = false; btn.textContent = LABEL;
  status.textContent = msg || 'Released when you left the page. Nothing is loaded or playing; open it again to reload.';
}
// pause (subject hidden): a main load in progress is cancelled to a usable Open; on a ready chart the pending clip job
// is cancelled (its late canplay can no longer start sound: live() fails and start() refuses while paused), playing clips
// pause in place, pending spectrogram pictures are cancelled to a retryable state, redraws are deferred.
function pause() {
  S.paused = true;
  if (S.state === 'loading') { retire(); clearView(); S.state = 'idle'; S.why = ''; S.kind = ''; S.dirty = false;
    btn.hidden = false; btn.disabled = false; btn.textContent = LABEL;
    status.textContent = 'Stopped when you left this subject. Nothing was loaded; open it again to load.'; return; }
  if (S.state !== 'ready') return;
  if (S.job) { cancelJob(); note(`Stopped loading the sound when you left this subject. Press Play to load it.`); }
  for (const k in S.el) if (!S.el[k].paused) { S.el[k].pause(); note('Paused because you left this subject. Press Play to continue.'); }
  let g = false; for (const d in S.gc) { clearTimeout(S.gc[d].tm); S.gc[d].ctl.abort(); delete S.gc[d]; S.gs[d] = 'failed:cancelled'; g = true; }
  if (g) { try { drawSpec(); } catch (e) { /* the retry stays offered */ } }
}
function resume() {
  S.paused = false;
  if (S.dirty && S.V && view.clientWidth) { S.dirty = false; try { draw(); } catch (e) { fail(S.gen, 'the chart could not be drawn', 'draw'); } }
}
addEventListener('pagehide', () => releaseAll());
// zero-size (hidden subject) or paused: defer the redraw; it runs on resume or on the next real size
let rz = 0; if (window.ResizeObserver) new ResizeObserver(() => { if (rz || S.state !== 'ready') return; if (S.paused || !view.clientWidth) { S.dirty = true; return; }
  rz = requestAnimationFrame(() => { rz = 0; if (!S.V) return; if (S.paused || !view.clientWidth) { S.dirty = true; return; } S.dirty = false; try { draw(); } catch (e) { fail(S.gen, 'the chart could not be drawn', 'draw'); } }); }).observe(view);

window.__sgGw = Object.freeze({ open: t0 => { S.paused = false; open(typeof t0 === 'number' ? t0 : performance.now()); }, pause, resume, release: msg => releaseAll(msg) });
})();
