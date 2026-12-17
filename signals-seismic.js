/* Mother Earth · Signals §6 Seismic frequencies (branch preview). Loaded on Open only (pinned SRI); assessment rev 2 (GPT PASS), Chad's build go 2 Dec 2026.
 * One generation, one 20 s deadline; every asset hash-checked and schema-checked before anything is shown; optional files (raw counts,
 * P-wave excerpt) are owned, cancellable jobs whose pending media belong to the job (GPT preview review R1). The pointer readout
 * reports the pixel as drawn (max pooling; R3). One player across Signals sections 4, 5 and 6. */
(() => {
'use strict';
const $ = id => document.getElementById(id);
/* BEGIN BUILDER DATA */
const PINS = {"files":{"vel":["sur-bhz-20230206T0115-vel-minmax-1s-R1.f32",28800,"2ed0c84342cdea12cf83cc71995605bdf1c6b205f8956d2be38304c3aea4d2ad"],"counts":["sur-bhz-20230206T0115-counts-minmax-1s-R1.i32",28800,"456e795a8ead9575eec7746222471f7bec7f6f8c174d3c03992af902d40b4a5a"],"grid":["sur-bhz-20230206T0115-grid-w102-R1.png",74997,"23428355fee0e6e069d92a5d84e0af27d37fdd3ad56e4cd4661567a8538d171a"],"data":["sur-bhz-20230206T0115-data-R1.json",23712,"86151f02ca1c05d28f25ec082b9c096d59ec1b3be0d868ab6cfe3699144c4fca"],"audio":["sur-bhz-20230206T0115-x800-R1.flac",20502,"22413d7e08a76d7fcbf7b87d13c0b411fcff7d6b25d37de4a9fb1624509abe77"],"pexc":["sur-bhz-20230206T0128-P-x800-R1.flac",7741,"4726e3de5d1f2ff5b92353a448cec9b1b03b85abb0a612a750e3762999d3589d"]},"codes_sha256":"234c9b96cbf4f53b64808f7291361cad8e73caedc7da68ad6450c8613e3e7770","rows":819,"cols":137};
/* END BUILDER DATA */
const DIR = 'assets/signals/seismic/', DEADLINE_MS = 20000, OPT_MS = 20000;
const RAMP = ['#000004', '#1b0c41', '#4a0c6b', '#781c6d', '#a52c60', '#cf4446', '#ed6925', '#fb9b06', '#f7d13d', '#fcffa4'];
const C_BELOW = [30, 34, 44], C_ABOVE = [255, 255, 255];
const SPEC_COL = { before_p: '#9aa3ad', p_to_s: '#4ea1ff', surface: '#ff8a3d' };
const CARD = [
  ['Observation', 'sig-06-ii-sur-00-bhz-20230206T011500Z-3600s'],
  ['Station', 'II.SUR.00.BHZ: Global Seismograph Network, Sutherland, Northern Cape, South Africa. Vertical Streckeisen STS-1 (Metrozet E300), 20 samples/s. −32.3797, 20.8117, 1,770 m. The sensor, not the earthquake.'],
  ['Earthquake', 'M7.8 (Mww) Pazarcık earthquake, Kahramanmaraş sequence, Türkiye: 6 Feb 2023 01:17:34.342 UTC, 37.2256 N 37.0143 E, 10 km (USGS ComCat us6000jllz, reviewed). 7,887 km (70.9°) from the station. Magnitude describes the earthquake, not the motion at this station.'],
  ['Interval', '01:15:00.019536–02:14:59.969536 UTC: 72,000 samples (the provider’s sample times). Absolute UTC accuracy is not independently established; the record’s “timing quality 100” and clock-locked flag are reported metadata.'],
  ['Processing', 'An 80-minute window (01:05–02:25) was corrected first: demean, linear detrend, 5 % Hann time taper (outside this hour), ObsPy instrument-response removal to velocity with a frequency taper of 0.004 / 0.008 / 8 / 9.5 Hz (zero below 0.004 and from 9.5 Hz; transitions 0.004–0.008 and 8–9.5 Hz; unity 0.008–8 Hz), then cropped to this hour. Its raw samples are identical to the separately retained hour.'],
  ['Pictures', 'Waveform: minimum and maximum in each second. Spectrogram: one-sided power spectral density, Hann windows of 102.4 s every 25.6 s, frequency bins 0.0098 Hz apart. Spectra: Welch averages (102.4 s segments, half overlapping) over three windows.'],
  ['Sound', 'The processed velocity played 800× faster (20 samples/s played at 16,000): an hour in 4.5 s, 0.06 Hz heard as 47 Hz. One gain for the whole file (+59.58 dB full scale per 1 m/s; peak −1 dBFS), so relative loudness is kept. The P-wave excerpt is a separate file with its own gain, 30.89 dB louder.'],
  ['Quality', 'Indicator M (merged by the data centre). No gaps. No evidence of clipping in Mother Earth’s checks (peak 64 % of a 24-bit word); the digitiser’s full scale is not documented in the metadata.'],
  ['Rights', 'CC BY 4.0 (EarthScope’s licence for NSF facility data; no separate licence found for network II). Changes by Mother Earth: response removal, band-limiting, envelopes, spectrogram and spectra, speed-up and normalisation.'],
  ['Data citation', 'EarthScope Consortium. (1986). Global Seismograph Network - II [Data set]. International Federation of Digital Seismograph Networks. doi:10.7914/SN/II. Data were accessed from the NSF NGF data archive operated by EarthScope Consortium (NSF award 2435260). Retrieved 2 Dec 2026. Earthquake: U.S. Geological Survey, ComCat.']];

const S = { state: 'idle', why: '', gen: 0, ctl: null, urls: [], D: null, vel: null, cnt: null, codes: null, qty: 'vel', variant: 'full',
  el: null, elx: null, cjob: null, xjob: null, sel: { col: 60, row: 0, nocell: '' }, wsel: 2772, raf: 0, loopOn: false, mode: '' };
window.__sgSeismicState = Object.freeze({ get state() { return S.state; }, get why() { return S.why; }, get gen() { return S.gen; }, get qty() { return S.qty; },
  get variant() { return S.variant; }, get sel() { return Object.freeze({ ...S.sel }); }, get wsel() { return S.wsel; }, get loopOn() { return S.loopOn; },
  get urls() { return S.urls.length; }, get hasAudio() { return !!S.el; }, get hasExcerpt() { return !!S.elx; }, get hasCounts() { return !!S.cnt; }, get hasPool() { return !!S.pool; },
  get cjob() { return !!S.cjob; }, get xjob() { return !!S.xjob; }, get mode() { return S.mode; }, get utc() { return utc; } });

const btn = $('ss-open'), status = $('ss-status'), view = $('ss-view');
const hex = async buf => [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map(b => b.toString(16).padStart(2, '0')).join('');
const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const p2 = n => String(n).padStart(2, '0');
const T0 = Date.UTC(2023, 1, 6, 1, 15, 0) + 19.536;   // first sample, ms
const utc = (t, dp = 1) => { const step = 1000 / 10 ** dp, ms = Math.round((T0 + t * 1000) / step) * step, d = new Date(ms);   // round first, so carries reach minutes and hours
  const s = (d.getUTCSeconds() + d.getUTCMilliseconds() / 1000).toFixed(dp);
  return `${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}:${s.padStart(dp ? 3 + dp : 2, '0')}`; };
const url = k => DIR + PINS.files[k][0];
const G = () => S.D.grid;
const rowBin = r => G().k0 + G().rows - 1 - r;                 // row 0 = highest frequency
const rowEdges = r => { const k = rowBin(r), df = G().df; return [(k - 0.5) * df, (k + 0.5) * df]; };
const colEdges = c => { const m = G().c0 + c * G().cell; return [m - G().cell / 2, m + G().cell / 2]; };
const level = c => (c >= 1 && c <= 254) ? G().lo_db + (c - 1) * (G().hi_db - G().lo_db) / 253 : null;
const STEP = () => (G().hi_db - G().lo_db) / 253;
const mn = v => String(v).replace('-', '−');
const describe = c => c === 0 ? `below ${mn(G().lo_db.toFixed(0))} dB` : c === 255 ? `above ${mn(G().hi_db.toFixed(0))} dB` : `≈ ${mn(level(c).toFixed(1))} dB re 1 (m/s)²/Hz (${STEP().toFixed(2)} dB steps)`;
const fHz = f => f < 0.1 ? f.toFixed(4) : f < 1 ? f.toFixed(3) : f.toFixed(2);
const DUR = 3600;

// ---------- styles (shipped with the module; the page's initial CSS is unchanged)
if (!$('ss-style')) { const st = document.createElement('style'); st.id = 'ss-style'; st.textContent = `
#seismic .ss-box{position:relative;border:1px solid var(--line);background:#05070b;min-width:0}
#seismic .ss-box canvas{position:absolute;inset:0;width:100%;height:100%}
#seismic .ss-box canvas:focus-visible{outline:2px solid var(--accent)}
#seismic .ss-wbox{height:200px}#seismic .ss-gbox{height:300px}#seismic .ss-pbox{height:260px}
#seismic .ss-cur{position:absolute;top:0;bottom:0;width:2px;background:#ff5ea8;pointer-events:none;left:0;display:none}
#seismic .ss-sel{position:absolute;border:1px solid #fff;pointer-events:none;box-shadow:0 0 0 1px #000}
#seismic .ss-mark{position:absolute;top:0;bottom:0;border-left:1px dashed #c8ccd2;pointer-events:none}
#seismic .ss-mark.a{border-left-color:#ff6b6b}
#seismic .ss-mlab{position:absolute;top:2px;font-size:11px;color:#c8ccd2;background:rgba(5,7,11,.8);padding:0 3px;white-space:nowrap;pointer-events:none}
#seismic .ss-mlab.a{color:#ff9b9b}
#seismic .ss-player{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:10px 0}
#seismic .ss-player button{min-height:44px;padding:0 14px;border:1px solid var(--accent);background:var(--card);color:var(--accent);font:600 14px/1 var(--display);letter-spacing:.05em;text-transform:uppercase;cursor:pointer}
#seismic .ss-player button[disabled]{opacity:.5}
#seismic .ss-player label,#seismic .ss-opt label{font-size:13px;color:var(--dim)}
#seismic .ss-opt{border:1px solid var(--line);padding:4px 10px;margin:6px 0}
#seismic .ss-clock{font:500 14px var(--mono,monospace)}
#seismic .ss-wrap{display:grid;grid-template-columns:64px minmax(0,1fr);gap:6px}
#seismic .ss-yax{position:relative;font-size:11px;color:var(--dim)}
#seismic .ss-yax span{position:absolute;right:0;transform:translateY(-50%);white-space:nowrap}
#seismic .ss-xax{position:relative;height:18px;font-size:11px;color:var(--dim);margin-left:70px}
#seismic .ss-xax span{position:absolute;transform:translateX(-50%);white-space:nowrap}
#seismic .ss-read{font-size:14px;margin:8px 0;padding:6px 10px;border:1px solid var(--line);background:var(--card)}
#seismic .ss-chip{display:inline-block;width:14px;height:10px;margin:0 4px 0 10px}
#seismic .ss-tbl{max-height:320px;overflow:auto}`; document.head.appendChild(st); }

// ---------- generation control
function dropAudio(a) { if (!a) return; try { a.pause(); } catch (e) { /* ignore */ } a.removeAttribute('src'); try { a.load(); } catch (e) { /* ignore */ } a.remove(); }
function cancelJob(j) {   // synchronous: the job's timer, request and any pending media/URL it still owns are retired here
  if (!j) return; j.cancelled = true; clearTimeout(j.tm); j.ctl.abort();
  if (j.media) { const a = j.media; j.media = null; a.oncanplay = a.onerror = null; dropAudio(a); }
  if (j.url) { URL.revokeObjectURL(j.url); S.urls = S.urls.filter(u => u !== j.url); j.url = null; }
}
function release() {
  stopLoop(); cancelJob(S.cjob); S.cjob = null; cancelJob(S.xjob); S.xjob = null;
  dropAudio(S.el); S.el = null; dropAudio(S.elx); S.elx = null;
  for (const u of S.urls) URL.revokeObjectURL(u); S.urls = [];
}
function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } release(); }
function clearView() { view.hidden = true; view.style.visibility = ''; view.inert = false; view.innerHTML = ''; S.D = S.vel = S.cnt = S.codes = S.pool = null; S.qty = 'vel'; S.variant = 'full'; }
function fail(gen, why) {
  if (gen !== S.gen) return;
  retire(); clearView(); S.state = 'failed'; S.why = why;
  status.textContent = `Couldn’t load the earthquake recording (${why}). Nothing is shown.`;
  btn.hidden = false; btn.disabled = false; btn.textContent = 'Try again';
}

async function readCapped(r, cap, kind) {   // stop reading (and cancel the transfer) as soon as the body exceeds its cap
  const n = +r.headers.get('content-length'); if (n > cap) { try { await r.body.cancel(); } catch (e) { /* ignore */ } throw new Error(`stopped reading the ${kind}: larger than expected`); }
  if (!r.body || !r.body.getReader) { const b = await r.arrayBuffer(); if (b.byteLength > cap) throw new Error(`stopped reading the ${kind}: larger than expected`); return b; }
  const rd = r.body.getReader(), parts = []; let tot = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; tot += value.byteLength;
    if (tot > cap) { try { await rd.cancel(); } catch (e) { /* ignore */ } throw new Error(`stopped reading the ${kind}: larger than expected`); } parts.push(value); }
  const out = new Uint8Array(tot); let o = 0; for (const v of parts) { out.set(v, o); o += v.byteLength; } return out.buffer;
}
async function open(t0) {
  retire(); clearView();
  const gen = S.gen, ctl = new AbortController(); S.ctl = ctl; S.state = 'loading'; S.why = '';
  btn.disabled = true; status.textContent = 'Loading the recording, its pictures and its sound…';
  const LATE = 'it took longer than 20 seconds', left = () => DEADLINE_MS - (performance.now() - t0);
  const timer = setTimeout(() => fail(gen, LATE), Math.max(0, left()));
  const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;
  const gate = () => { if (!alive()) return false; if (left() < 0) { fail(gen, LATE); return false; } return true; };
  try {
    const get = async (k, kind) => { const r = await fetch(url(k), { signal: ctl.signal, cache: 'no-cache' }); if (!r.ok) throw new Error(`${kind}: HTTP ${r.status}`);
      return readCapped(r, Math.floor(PINS.files[k][1] * 1.25), kind); };
    const [vb, gb, db, ab] = await Promise.all([get('vel', 'waveform file'), get('grid', 'spectrogram file'), get('data', 'data file'), get('audio', 'audio file')]);
    if (!gate()) return;
    const hs = await Promise.all([hex(vb), hex(gb), hex(db), hex(ab)]);
    if (!gate()) return;
    const names = ['waveform file', 'spectrogram file', 'data file', 'audio file'];
    ['vel', 'grid', 'data', 'audio'].forEach((k, i) => { if (hs[i] !== PINS.files[k][2]) throw new Error(`the ${names[i]} does not match its fingerprint`); });
    const D = JSON.parse(new TextDecoder().decode(db));
    checkData(D);
    const vel = new Float32Array(vb);
    if (vel.length !== 2 * D.samples / D.rate_hz) throw new Error('the waveform file has an unexpected length');
    for (let i = 0; i < vel.length; i++) if (!Number.isFinite(vel[i])) throw new Error('the waveform file holds a non-finite value');
    if (!waveSummaryOK(D, vel)) throw new Error('the waveform does not match its summary');
    S.D = D; S.vel = vel;
    let codes = null; const plot = canPlot();
    if (plot) {
      try { codes = await decodeGrid(gb); } catch (e) { throw new Error('the spectrogram image could not be decoded'); }
      if (!gate()) return;
      if (await hex(codes.buffer) !== PINS.codes_sha256) throw new Error('the decoded spectrogram does not match its fingerprint');
      if (!gridSummaryOK(D, codes)) throw new Error('the spectrogram does not match its summary');
      if (!gate()) return;
    }
    S.codes = codes; S.mode = plot ? 'plot' : 'text';
    try { view.style.visibility = 'hidden'; view.inert = true; view.hidden = false; build(); if (plot) drawAll(); } catch (e) { throw new Error('the observation could not be shown'); }
    if (!gate()) return;
    clearTimeout(timer);
    let aud = await prepareAudio(ab, gen, left, D.audio.full.seconds, false);
    if (!alive()) return;
    if (aud.ok && left() < 0) { dropAudio(S.el); S.el = null; aud = { ok: false, why: LATE_AUDIO }; }
    S.ctl = null;
    S.state = plot ? (aud.ok ? 'ready' : 'visual-only') : 'text-only';
    setPlayer(aud.ok, aud.why);
    view.style.visibility = ''; view.inert = false; btn.hidden = true;   // commit
    status.textContent = !plot ? `Loaded the recording with text tables. The pictures can’t be drawn in this browser (no 2D canvas).${aud.ok ? '' : ` Sound unavailable (${aud.why}).`}`
      : aud.ok ? 'Loaded: one hour at Sutherland, its spectrogram, spectra and sound. Nothing plays until you press Play.'
      : `Loaded the pictures. Sound unavailable (${aud.why}); the pictures, readouts and tables are complete.`;
  } catch (e) {
    clearTimeout(timer);
    if (!alive()) return;
    fail(gen, e.name === 'AbortError' ? 'the request was cancelled' : (e.message || 'the observation could not be shown'));
  }
}
const LATE_AUDIO = 'the sound did not become ready within 20 seconds';
function checkData(D) {
  const ok = D && D.schema === 'me-signals-seismic-data-1' && D.samples === 72000 && D.rate_hz === 20 && D.seconds === DUR && D.first_sample_utc === '2023-02-06T01:15:00.019536Z'
    && D.grid && D.grid.rows === PINS.rows && D.grid.cols === PINS.cols && D.grid.lo_db < D.grid.hi_db && D.grid.cell > 0 && D.grid.df > 0
    && Array.isArray(D.marks) && D.marks.length === 3 && D.marks.every(m => Number.isFinite(m.t) && m.t >= 0 && m.t <= DUR && /predicted/.test(m.label))
    && D.spectra && ['before_p', 'p_to_s', 'surface'].every(k => { const w = D.spectra.windows[k]; return w && Array.isArray(w.db) && w.db.length > 100 && w.db.every(Number.isFinite) && w.k0 >= 1; })
    && Array.isArray(D.summary_wave) && D.summary_wave.length === 60 && Array.isArray(D.summary_grid) && D.summary_grid.length === 60
    && D.audio && D.audio.speed === 800 && D.audio.rate_hz === 16000 && D.audio.excerpt && Number.isFinite(D.audio.excerpt.gain_vs_full_db);
  if (!ok) throw new Error('the data file does not have the expected shape');
}
function waveSummaryOK(D, vel) {   // the builder's rule: peak |velocity| in each minute; the 1 s envelope must reach it
  for (let m = 0; m < 60; m++) { let best = 0, bs = -1;
    for (let s = m * 60; s < (m + 1) * 60; s++) { const v = Math.max(-vel[2 * s], vel[2 * s + 1]); if (v > best) { best = v; bs = s; } }
    const [um, t] = D.summary_wave[m]; if (Math.abs(best * 1e6 - um) > 0.0015 + um * 1e-6 || Math.floor(t) !== bs) return false; }
  return true;
}
function gridSummaryOK(D, codes) {   // the builder chose each minute's strongest cell from unrounded PSD; here: consistency only
  const g = D.grid, enc = db => db < g.lo_db ? 0 : db > g.hi_db ? 255 : 1 + (db - g.lo_db) / (g.hi_db - g.lo_db) * 253;
  for (let m = 0; m < 60; m++) { let mx = -1, any = false;
    for (let r = 0; r < g.rows; r++) for (let c = 0; c < g.cols; c++) { const tc = g.c0 + c * g.cell; if (tc < m * 60 || tc >= (m + 1) * 60) continue; any = true; mx = Math.max(mx, codes[r * g.cols + c]); }
    const [sr, sc, sv, sdb] = D.summary_grid[m];
    if (!any) { if (sr !== -1) return false; continue; }
    const tc = g.c0 + sc * g.cell; if (!(sr >= 0 && sr < g.rows && tc >= m * 60 && tc < (m + 1) * 60)) return false;
    if (codes[sr * g.cols + sc] !== sv || sv !== mx || !Number.isFinite(sdb)) return false;   // the true winner has the minute's highest code
    const e = enc(sdb); if (sv === 0 ? e !== 0 : sv === 255 ? e !== 255 : Math.abs(e - sv) > 0.62) return false; }
  return true;
}
function canPlot() { try { const c = document.createElement('canvas'); return !!(c.getContext && c.getContext('2d')) && typeof createImageBitmap === 'function'; } catch (e) { return false; } }
async function decodeGrid(buf) {
  const bmp = await createImageBitmap(new Blob([buf], { type: 'image/png' }), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
  if (bmp.width !== PINS.cols || bmp.height !== PINS.rows) throw new Error('size');
  const cv = document.createElement('canvas'); cv.width = PINS.cols; cv.height = PINS.rows;
  const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(bmp, 0, 0); bmp.close && bmp.close();
  const d = cx.getImageData(0, 0, PINS.cols, PINS.rows).data, out = new Uint8Array(PINS.cols * PINS.rows);
  for (let i = 0; i < out.length; i++) { const r = d[4 * i]; if (d[4 * i + 1] !== r || d[4 * i + 2] !== r || d[4 * i + 3] !== 255) throw new Error('not grey'); out[i] = r; }
  return out;
}
function vol() { const v = $('ss-vol'); return v ? Math.max(0, Math.min(1, +v.value)) : 1; }
function ended(a) { stopLoop(); drawCursor(); if (cur() === a && $('ss-pmsg')) $('ss-pmsg').textContent = 'Finished. Press Play to hear it again.'; }   // F1a: both variants
function prepareAudio(buf, gen, left, secs, excerpt) {
  return new Promise(resolve => {
    const a = document.createElement('audio');
    if (!a.canPlayType || !a.canPlayType('audio/flac')) return resolve({ ok: false, why: 'FLAC is not supported' });
    const u = URL.createObjectURL(new Blob([buf], { type: 'audio/flac' })); S.urls.push(u);
    let done = false; const finish = r => { if (done) return; done = true; clearTimeout(tm); a.oncanplay = a.onerror = null;
      if (gen !== S.gen || !r.ok) { dropAudio(a); S.urls = S.urls.filter(x => x !== u); URL.revokeObjectURL(u); return resolve(gen !== S.gen ? { ok: false, why: 'retired' } : r); }
      if (excerpt) S.elx = a; else S.el = a; resolve(r); };
    const tm = setTimeout(() => finish({ ok: false, why: LATE_AUDIO }), Math.max(0, left()));
    a.preload = 'auto';
    a.oncanplay = () => finish(left() < 0 ? { ok: false, why: LATE_AUDIO } : Math.abs(a.duration - secs) < 0.05 ? { ok: true } : { ok: false, why: 'the decoded sound has an unexpected length' });
    a.onerror = () => finish({ ok: false, why: 'the sound could not be decoded' });
    a.addEventListener('play', () => { pauseOthers(a); startLoop(); }); a.addEventListener('pause', () => { stopLoop(); drawCursor(); });
    a.addEventListener('ended', () => ended(a)); a.addEventListener('seeked', drawCursor);
    a.volume = vol(); a.src = u; a.load(); a.hidden = true; view.appendChild(a);
  });
}

// ---------- one player across sections 4, 5 and 6
function cur() { return S.variant === 'pexc' ? S.elx : S.el; }
function pauseOthers(mine) { for (const a of document.querySelectorAll('audio')) if (a !== mine && !a.paused) { try { a.pause(); } catch (e) { /* ignore */ } } }
document.addEventListener('play', ev => {
  for (const a of [S.el, S.elx]) if (a && ev.target !== a && !a.paused) { a.pause(); if ($('ss-pmsg')) $('ss-pmsg').textContent = 'Paused because another recording started.'; }
}, true);

// ---------- optional files: raw counts, P-wave excerpt (owned, cancellable, generation-checked; pending media belong to the job)
const live = (j, gen) => !j.cancelled && gen === S.gen;
function optJob(k, onBytes, onFail) {
  const gen = S.gen, ctl = new AbortController(), j = { ctl, cancelled: false, tm: 0, deadline: performance.now() + OPT_MS, media: null, url: null };
  j.tm = setTimeout(() => { if (j.cancelled) return; cancelJob(j); onFail(j, 'it took longer than 20 seconds'); }, OPT_MS);
  (async () => {
    try {
      const r = await fetch(url(k), { signal: ctl.signal, cache: 'no-cache' }); if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const b = await readCapped(r, Math.floor(PINS.files[k][1] * 1.25), 'file'); if (!live(j, gen)) return;
      if (await hex(b) !== PINS.files[k][2]) throw new Error('the file does not match its fingerprint');
      if (!live(j, gen)) return;
      await onBytes(b, j, gen);
    } catch (e) { if (live(j, gen)) { cancelJob(j); onFail(j, e.name === 'AbortError' ? 'the request was cancelled' : e.message); } }
  })();
  return j;
}
function jobAudio(buf, j, secs) {   // the element and URL are the job's until adopted; resolves within the job's remaining time
  return new Promise(resolve => {
    const a = document.createElement('audio');
    if (!a.canPlayType || !a.canPlayType('audio/flac')) return resolve({ ok: false, why: 'FLAC is not supported' });
    const u = URL.createObjectURL(new Blob([buf], { type: 'audio/flac' })); S.urls.push(u); j.media = a; j.url = u;
    let done = false; const tm = setTimeout(() => finish({ ok: false, why: 'it took longer than 20 seconds' }), Math.max(0, j.deadline - performance.now()));
    function finish(r) { if (done) return; done = true; clearTimeout(tm); if (j.media === a) { a.oncanplay = a.onerror = null; } resolve(r); }
    a.preload = 'auto';
    a.oncanplay = () => { if (j.media !== a) return; finish(Math.abs(a.duration - secs) < 0.05 ? { ok: true } : { ok: false, why: 'the decoded sound has an unexpected length' }); };
    a.onerror = () => { if (j.media === a) finish({ ok: false, why: 'the sound could not be decoded' }); };
    a.addEventListener('play', () => { pauseOthers(a); startLoop(); }); a.addEventListener('pause', () => { stopLoop(); drawCursor(); });
    a.addEventListener('ended', () => ended(a)); a.addEventListener('seeked', drawCursor);
    a.volume = vol(); a.src = u; a.load(); a.hidden = true; view.appendChild(a);
  });
}
function setQty(q) {
  if (q === 'counts' && !S.cnt) {
    if (S.cjob) return;
    $('ss-qmsg').textContent = 'Loading the raw counts (1 file, 0.03 MB)…';
    const j = optJob('counts', async (b, jj) => {
      if (S.cjob !== jj) return;
      const c = new Int32Array(b); if (c.length !== 7200) throw new Error('the counts file has an unexpected length');
      clearTimeout(jj.tm); S.cjob = null; S.cnt = c; if ($('ss-q-counts').checked) { S.qty = 'counts'; drawWave(); readWave(); } $('ss-qmsg').textContent = qtyNote();
    }, (jj, why) => { if (S.cjob !== jj) return; S.cjob = null; $('ss-q-vel').checked = true; S.qty = 'vel'; drawWave(); readWave(); $('ss-qmsg').textContent = `Raw counts unavailable (${why}). Showing velocity.`; });
    S.cjob = j; return;
  }
  if (q === 'vel') { cancelJob(S.cjob); S.cjob = null; }
  S.qty = q === 'counts' && S.cnt ? 'counts' : 'vel'; $('ss-qmsg').textContent = qtyNote(); drawWave(); readWave();
}
const qtyNote = () => S.qty === 'counts' ? 'Raw digitiser output in counts, as recorded: not ground motion and not corrected for the instrument.' : 'Vertical ground velocity after instrument correction, 0.008–8 Hz (the processed recording).';
function playable(on) { for (const id of ['ss-play', 'ss-stop']) if ($(id)) $(id).disabled = !on || !S.el; }
function setVariant(v) {
  for (const a of [S.el, S.elx]) if (a) { if (!a.paused) a.pause(); a.volume = vol(); }
  if (v === 'pexc' && !S.elx) {
    if (S.xjob) return;
    playable(false);   // while the chosen excerpt is pending, nothing else can be played from this panel
    $('ss-pmsg').textContent = 'Loading the P-wave excerpt (1 file, 0.01 MB)…';
    const j = optJob('pexc', async (b, jj, gen) => {
      if (S.xjob !== jj) return;
      const r = await jobAudio(b, jj, S.D.audio.excerpt.seconds);
      if (!live(jj, gen) || S.xjob !== jj) return;   // cancelled meanwhile: cancelJob already disposed its media
      if (!r.ok) { cancelJob(jj); S.xjob = null; $('ss-v-full').checked = true; setVariant('full'); $('ss-pmsg').textContent = `The excerpt is unavailable (${r.why}). The full recording still plays.`; return; }
      clearTimeout(jj.tm); S.elx = jj.media; jj.media = null; jj.url = null; S.xjob = null;   // adopt
      if ($('ss-v-pexc').checked) setVariant('pexc'); else playable(true);
    }, (jj, why) => { if (S.xjob !== jj) return; S.xjob = null; $('ss-v-full').checked = true; setVariant('full'); $('ss-pmsg').textContent = `The excerpt is unavailable (${why}). The full recording still plays.`; });
    S.xjob = j; return;
  }
  if (v !== 'pexc') { cancelJob(S.xjob); S.xjob = null; }
  S.variant = v === 'pexc' && S.elx ? 'pexc' : 'full'; playable(true); drawCursor();
  const A = S.D.audio;
  $('ss-pmsg').textContent = S.variant === 'pexc'
    ? `P-wave excerpt, ${utc(A.excerpt.offset_s, 0)}–${utc(A.excerpt.offset_s + A.excerpt.samples / 20, 0)} UTC, 800× faster (${A.excerpt.seconds} s). Separately levelled: ${A.excerpt.gain_vs_full_db.toFixed(2)} dB louder than the full recording, so its loudness can’t be compared with it.`
    : `Full hour, 800× faster (${A.full.seconds} s; 0.06 Hz heard as 47 Hz). One gain for the whole file, so relative loudness is kept: the P waves are very quiet next to the surface waves.`;
}

// ---------- view
function build() {
  const D = S.D, g = D.grid, plot = S.mode === 'plot';
  view.innerHTML = `
<div class="ss-player" id="ss-player"><button type="button" id="ss-play" disabled>Play</button><button type="button" id="ss-stop" disabled>Stop</button>
<label>Volume <input type="range" id="ss-vol" min="0" max="1" step="0.05" value="1" disabled></label><span class="ss-clock" id="ss-clock">0:00.0 / 0:04.5</span></div>
<fieldset class="ss-opt" id="ss-speed"><legend>Sound</legend><label><input type="radio" name="ss-v" id="ss-v-full" value="full" checked disabled> Full hour, 800× (4.5 s)</label>
<label><input type="radio" name="ss-v" id="ss-v-pexc" value="pexc" disabled> P-wave excerpt, 800×, separately levelled (+1 file, 0.01 MB)</label></fieldset>
<p class="dim" id="ss-pmsg">Transformed recording: the processed velocity played 800× faster. Nothing plays until you press Play.</p>
<div class="sg-fig"><p class="sg-figh">Waveform: the hour at Sutherland, 01:15–02:15 UTC (minimum and maximum in each second)</p>
<fieldset class="ss-opt"><legend>Quantity</legend><label><input type="radio" name="ss-q" id="ss-q-vel" value="vel" checked> Ground velocity (processed)</label>
<label><input type="radio" name="ss-q" id="ss-q-counts" value="counts"> Raw counts (+1 file, 0.03 MB)</label></fieldset>
<p class="dim" id="ss-qmsg">${qtyNote()}</p>
${plot ? `<div class="ss-wrap"><div class="ss-yax" id="ss-wy" aria-hidden="true"></div><div class="ss-box ss-wbox" id="ss-wbox">
<canvas id="ss-wcv" tabindex="0" role="application" aria-label="Waveform: left and right arrows move the selected second; Page Up/Down one minute; Home/End first/last second." aria-describedby="ss-wread"></canvas>
<div id="ss-marks"></div><div class="ss-sel" id="ss-wsel"></div><div class="ss-cur" id="ss-wcur"></div></div></div><div class="ss-xax" id="ss-wx" aria-hidden="true"></div>
<p class="ss-read" id="ss-wread" aria-live="polite"></p>` : ''}
<p class="dim">Dashed lines are <b>predicted</b> arrival times (iasp91 travel-time model from USGS’s earthquake locations), not measured picks. The red line is the predicted P wave of the M6.7 aftershock 11 minutes after the mainshock: from about 01:38 the record mixes the mainshock’s later waves with aftershock waves.</p></div>
<div class="sg-fig"><p class="sg-figh">Spectrogram: power by frequency (up, logarithmic) and time (across), computed by Mother Earth</p>
${plot ? `<div class="ss-wrap"><div class="ss-yax" id="ss-gy" aria-hidden="true"></div><div class="ss-box ss-gbox" id="ss-gbox">
<canvas id="ss-gcv" tabindex="0" role="application" aria-label="Spectrogram: arrow keys move the selected cell in time (left, right) and frequency (up, down); Page Up/Down twenty rows; Home/End first/last cell." aria-describedby="ss-gread"></canvas>
<div class="ss-sel" id="ss-gsel"></div><div class="ss-cur" id="ss-gcur"></div></div></div><div class="ss-xax" id="ss-gx" aria-hidden="true"></div>
<p class="ss-read" id="ss-gread" aria-live="polite"></p><div id="ss-legend"></div>` : `<p class="ss-read">The pictures can’t be drawn in this browser (no 2D canvas). The tables below hold the same verified data.</p>`}
<p class="dim">Each column is a 102.4 s analysis window, drawn as its ${g.cell} s step; the bottom and top rows reach slightly into the filter’s transition bands (${fHz(g.f_edges[0])}–0.008 Hz and 8–${fHz(g.f_edges[1])} Hz). Striped edges: no spectrogram cell. Frequencies below ${fHz(g.f_edges[0])} Hz and above ${fHz(g.f_edges[1])} Hz are not shown.</p></div>
<div class="sg-fig"><p class="sg-figh">Spectra: how power is spread over frequency in three windows (Welch averages)</p>
${plot ? `<div class="ss-wrap"><div class="ss-yax" id="ss-py" aria-hidden="true"></div><div class="ss-box ss-pbox" id="ss-pbox"><canvas id="ss-pcv" aria-hidden="true"></canvas></div></div><div class="ss-xax" id="ss-px" aria-hidden="true"></div>
<p class="sg-sw" id="ss-plegend"></p>` : ''}
<table class="sg-table" id="ss-ptable"><caption>Strongest frequency in each window (velocity power spectral density, one-sided)</caption>
<thead><tr><th scope="col">Window (UTC)</th><th scope="col">Peak frequency</th><th scope="col">Period</th><th scope="col">Level</th></tr></thead><tbody id="ss-ptbody"></tbody></table></div>
<details class="sg-tablebox"><summary>Table: each minute (a summary, not every detail)</summary><div class="ss-tbl"><table class="sg-table" id="ss-table"><caption>Largest velocity, and the strongest spectrogram cell by its unrounded power, in each minute (cells by their centre time)</caption>
<thead><tr><th scope="col">Minute (UTC)</th><th scope="col">Largest |velocity|</th><th scope="col">At (UTC)</th><th scope="col">Strongest cell</th></tr></thead><tbody id="ss-tbody"></tbody></table></div></details>
<details class="sg-about"><summary>What this is, and what it isn’t</summary><ul>
<li><b>It is</b> one hour of real ground motion at Sutherland, South Africa, as the M7.8 Türkiye earthquake’s waves arrived 7,887 km away, with Mother Earth’s pictures of it.</li>
<li><b>Peaks are of the processed recording</b> (0.008–8 Hz): the largest velocity was ${D.peaks_processed.vel_um_s.toFixed(1)} µm/s at ${utc(D.peaks_processed.vel_t, 0)} UTC. Not the total or permanent ground motion, and not the earthquake’s size.</li>
<li><b>Arrival lines are predictions</b> from a standard Earth model; the aftershock’s link to the waves near 01:39 is tentative.</li>
<li><b>Time</b>: the provider’s sample times; absolute UTC accuracy is not independently established.</li>
<li><b>Not live</b>: a fixed historical hour, 6 February 2023.</li>
<li><b>Hearing it</b>: the sound is the recording sped up 800×; small speakers reproduce little below ~100 Hz, so headphones help.</li></ul>
<dl class="sg-card">${CARD.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></details>`;
  if (plot) {
    $('ss-wcv').addEventListener('keydown', onWaveKey); $('ss-wcv').addEventListener('pointerdown', onWavePointer);
    $('ss-gcv').addEventListener('keydown', onKey); $('ss-gcv').addEventListener('pointerdown', onPointer);
  }
  $('ss-play').addEventListener('click', play); $('ss-stop').addEventListener('click', stop);
  $('ss-vol').addEventListener('input', () => { for (const a of [S.el, S.elx]) if (a) a.volume = vol(); });
  $('ss-q-vel').addEventListener('change', () => setQty('vel')); $('ss-q-counts').addEventListener('change', () => setQty('counts'));
  $('ss-v-full').addEventListener('change', () => setVariant('full')); $('ss-v-pexc').addEventListener('change', () => setVariant('pexc'));
  fillTables(); if (plot) { legend(); S.sel = { col: Math.round((S.D.peaks_processed.vel_t - g.c0) / g.cell), row: g.rows - 1 - Math.round(0.0586 / g.df - g.k0), nocell: '', px: null }; }
}
function setPlayer(ok, why) {
  for (const id of ['ss-play', 'ss-stop', 'ss-vol', 'ss-v-full', 'ss-v-pexc']) $(id).disabled = !ok;
  if (!ok) $('ss-pmsg').textContent = `Sound unavailable in this browser (${why}). ${S.mode === 'plot' ? 'The pictures, readouts and tables' : 'The tables'} hold the observation.`;
}

// ---------- drawing (on events only; a loop runs only while sound plays)
const lg = Math.log10;
const FA = () => G().f_edges[0], FB = () => G().f_edges[1];
const yOf = (f, h) => h * (1 - (lg(f) - lg(FA())) / (lg(FB()) - lg(FA())));
const xOf = (t, w) => t / DUR * w;
function rampRGB(L) {
  const t = Math.min(1, Math.max(0, (L - G().lo_db) / (G().hi_db - G().lo_db))), x = t * (RAMP.length - 1), i = Math.min(RAMP.length - 2, Math.floor(x)), f = x - i;
  const c = k => Math.round(parseInt(RAMP[i].substr(k, 2), 16) + (parseInt(RAMP[i + 1].substr(k, 2), 16) - parseInt(RAMP[i].substr(k, 2), 16)) * f);
  return [c(1), c(3), c(5)];
}
const colourOf = c => c === 0 ? C_BELOW : c === 255 ? C_ABOVE : rampRGB(level(c));
function drawAll() { drawWave(); drawGrid(); drawSpec(); axes(); drawSel(); readWave(); drawCursor(); }
function canvasFor(id, box) { const cv = $(id), b = $(box), w = Math.max(240, Math.round(b.clientWidth)), h = Math.round(b.clientHeight), d = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.round(w * d); cv.height = Math.round(h * d); return { cv, cx: cv.getContext('2d'), w, h, d }; }
function waveArr() { return S.qty === 'counts' && S.cnt ? S.cnt : S.vel; }
function waveScale() { const a = waveArr(); let m = 0; for (let i = 0; i < a.length; i++) m = Math.max(m, Math.abs(a[i])); return m * 1.05 || 1; }
function drawWave() {
  if (S.mode !== 'plot' || !$('ss-wcv')) return;
  const { cx, w, h, d } = canvasFor('ss-wcv', 'ss-wbox'), a = waveArr(), m = waveScale(), y = v => (h / 2 - v / m * h / 2) * d;
  cx.fillStyle = '#05070b'; cx.fillRect(0, 0, w * d, h * d); cx.strokeStyle = '#2b3442'; cx.beginPath(); cx.moveTo(0, h / 2 * d); cx.lineTo(w * d, h / 2 * d); cx.stroke();
  cx.strokeStyle = S.qty === 'counts' ? '#c8ccd2' : '#4ea1ff'; cx.lineWidth = Math.max(1, d * 0.8); cx.beginPath();
  for (let s = 0; s < DUR; s++) { const x = (s + 0.5) / DUR * w * d; cx.moveTo(x, y(a[2 * s])); cx.lineTo(x, y(a[2 * s + 1]) + 0.5); }
  cx.stroke();
  const SHORT = { P: ['P (predicted)', 2], S: ['S (predicted)', 18], A: ['Aftershock P (predicted)', 34] };
  $('ss-marks').innerHTML = S.D.marks.map(mk => { const l = (mk.t / DUR * 100).toFixed(2), cl = mk.kind === 'A' ? ' a' : '', [txt, top] = SHORT[mk.kind];
    return `<div class="ss-mark${cl}" style="left:${l}%"></div><span class="ss-mlab${cl}" title="${mk.label}" style="left:${l}%;margin-left:3px;top:${top}px">${txt}</span>`; }).join('');
  const ticks = S.qty === 'counts' ? [-1, -0.5, 0, 0.5, 1].map(f => [f * m / 1.05, `${(f * m / 1.05 / 1e6).toFixed(1)} M`]) : [-1, -0.5, 0, 0.5, 1].map(f => [f * m / 1.05, `${(f * m / 1.05 * 1e6).toFixed(0)} µm/s`]);
  $('ss-wy').innerHTML = ticks.map(([v, t]) => `<span style="top:${(h / 2 - v / m * h / 2).toFixed(1)}px">${t}</span>`).join('');
}
function readWave() {
  if (S.mode !== 'plot' || !$('ss-wread')) return;
  const s = S.wsel, a = waveArr(), box = $('ss-wbox'), el = $('ss-wsel'), w = box.clientWidth;
  el.style.left = xOf(s, w) + 'px'; el.style.width = Math.max(2, xOf(1, w)) + 'px'; el.style.top = '0'; el.style.height = box.clientHeight + 'px';
  const v = S.qty === 'counts' ? `raw counts min ${a[2 * s].toLocaleString('en-ZA')}, max ${a[2 * s + 1].toLocaleString('en-ZA')} (not ground motion)`
    : `velocity min ${(a[2 * s] * 1e6).toFixed(1)}, max ${(a[2 * s + 1] * 1e6).toFixed(1)} µm/s (processed recording, 0.008–8 Hz)`;
  $('ss-wread').textContent = `${utc(s, 0)}–${utc(s + 1, 0)} UTC (second ${s} of the hour) · ${v}`;
}
function gridGeom() { const b = $('ss-gbox'), w = Math.max(240, Math.round(b.clientWidth)), h = Math.round(b.clientHeight), d = Math.min(2, window.devicePixelRatio || 1); return { w, h, d }; }
const span = (a, b) => [Math.max(0, Math.floor(a)), Math.ceil(b) - 1];
function rowSpan(r, h, d) { const [lo, hi] = rowEdges(r); return span(yOf(hi, h) * d, yOf(lo, h) * d); }
function colSpan(c, w, d) { const [t0, t1] = colEdges(c); return span(xOf(t0, w) * d, xOf(t1, w) * d); }
function drawGrid() {   // device-pixel max pooling: each pixel shows the highest code among the cells overlapping it
  // (ties: earliest column, then highest-frequency row); no cell = stripes. The pointer readout uses the same winners (S.pool).
  const { cv, cx, w, h, d } = canvasFor('ss-gcv', 'ss-gbox'), W = cv.width, H = cv.height, g = G();
  for (let y = 0; y < H; y += 6 * d) { cx.fillStyle = (y / 6 / d) % 2 ? '#11161f' : '#2b3442'; cx.fillRect(0, y, W, 6 * d); }
  const rm = new Int16Array(H * g.cols).fill(-1), rr = new Int16Array(H * g.cols).fill(-1);
  for (let r = 0; r < g.rows; r++) { const [y0, y1] = rowSpan(r, h, d);
    for (let y = y0; y <= Math.min(y1, H - 1); y++) for (let c = 0; c < g.cols; c++) { const v = S.codes[r * g.cols + c], i = y * g.cols + c; if (v > rm[i]) { rm[i] = v; rr[i] = r; } } }
  const pc = new Int16Array(W * H).fill(-1), pr = new Int16Array(W * H).fill(-1), pcol = new Int16Array(W * H).fill(-1);
  for (let c = 0; c < g.cols; c++) { const [x0, x1] = colSpan(c, w, d);
    for (let y = 0; y < H; y++) { const i = y * g.cols + c, v = rm[i]; if (v < 0) continue;
      for (let x = x0; x <= Math.min(x1, W - 1); x++) { const j = y * W + x; if (v > pc[j]) { pc[j] = v; pr[j] = rr[i]; pcol[j] = c; } } } }
  const off = document.createElement('canvas'); off.width = W; off.height = H; const ox = off.getContext('2d'), id = ox.createImageData(W, H);
  for (let j = 0; j < W * H; j++) { const v = pc[j]; if (v < 0) continue; const k = colourOf(v); id.data[4 * j] = k[0]; id.data[4 * j + 1] = k[1]; id.data[4 * j + 2] = k[2]; id.data[4 * j + 3] = 255; }
  ox.putImageData(id, 0, 0); cx.drawImage(off, 0, 0);
  cx.setLineDash([4 * d, 4 * d]); cx.strokeStyle = 'rgba(255,255,255,.55)';
  for (const f of g.unity) { const y = yOf(f, h) * d; cx.beginPath(); cx.moveTo(0, y); cx.lineTo(W, y); cx.stroke(); }
  cx.setLineDash([]);
  S.pool = { W, H, w, h, d, pc, pr, pcol };
}
function drawSpec() {
  const { cx, w, h, d } = canvasFor('ss-pcv', 'ss-pbox'), sp = S.D.spectra, df = sp.df, f0 = df, f1 = 8;
  let lo = Infinity, hi = -Infinity; for (const k in sp.windows) for (const v of sp.windows[k].db) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
  lo = Math.floor(lo / 20) * 20; hi = Math.ceil(hi / 20) * 20; S.specRange = [lo, hi];
  const x = f => (lg(f) - lg(f0)) / (lg(f1) - lg(f0)) * w * d, y = v => (hi - v) / (hi - lo) * h * d;
  cx.fillStyle = '#05070b'; cx.fillRect(0, 0, w * d, h * d);
  for (const k of ['before_p', 'p_to_s', 'surface']) { const s = sp.windows[k]; cx.strokeStyle = SPEC_COL[k]; cx.lineWidth = 1.5 * d; cx.beginPath();
    s.db.forEach((v, i) => { const f = (s.k0 + i) * df; if (i) cx.lineTo(x(f), y(v)); else cx.moveTo(x(f), y(v)); }); cx.stroke(); }
  $('ss-py').innerHTML = []
    .concat(Array.from({ length: (hi - lo) / 20 + 1 }, (_, i) => lo + 20 * i)).map(v => `<span style="top:${((hi - v) / (hi - lo) * h).toFixed(1)}px">${v} dB</span>`).join('');
  $('ss-px').innerHTML = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5].map(f => `<span style="left:${((lg(f) - lg(f0)) / (lg(f1) - lg(f0)) * 100).toFixed(2)}%">${f} Hz</span>`).join('');
  $('ss-plegend').innerHTML = ['before_p', 'p_to_s', 'surface'].map(k => `<span class="ss-chip" style="background:${SPEC_COL[k]}"></span>${sp.windows[k].label}`).join(' ') + ' · dB re 1 (m/s)²/Hz';
}
function axes() {
  const h = $('ss-gbox').clientHeight;
  $('ss-gy').innerHTML = [0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5].map(f => `<span style="top:${yOf(f, h).toFixed(1)}px">${f} Hz</span>`).join('');
  const xt = [0, 600, 1200, 1800, 2400, 3000, 3600].map(t => `<span style="left:${(t / DUR * 100).toFixed(2)}%${t === 3600 ? ';transform:translateX(-100%)' : t === 0 ? ';transform:none' : ''}">${utc(t, 0).slice(0, 5)}</span>`).join('');
  $('ss-gx').innerHTML = xt; $('ss-wx').innerHTML = xt;
}
function legend() {
  const g = G(), grad = RAMP.map((c, i) => `${c} ${(i / (RAMP.length - 1) * 100).toFixed(1)}%`).join(',');
  const tv = []; for (let v = g.lo_db; v <= g.hi_db + 1e-9; v += 20) tv.push(v);
  $('ss-legend').innerHTML = `<div class="sg-bar"><span class="sg-grad" style="background:linear-gradient(90deg,${grad})"></span><span class="sg-ticks">${tv.map(v => `<i style="left:${((v - g.lo_db) / (g.hi_db - g.lo_db) * 100).toFixed(1)}%">${mn(v)}</i>`).join('')}</span></div>
<p class="sg-lt">Ground-velocity power spectral density, dB re 1 (m/s)²/Hz, one-sided, fixed ${mn(g.lo_db)} to ${mn(g.hi_db)} dB (${STEP().toFixed(2)} dB steps). Where several cells share a screen pixel, the highest is drawn; clicking reads that drawn value and its cell, and the arrow keys step through single cells.</p>
<p class="sg-sw"><span class="ss-chip" style="background:rgb(${C_BELOW})"></span>Below ${mn(g.lo_db)} dB <span class="ss-chip" style="background:rgb(${C_ABOVE})"></span>Above ${mn(g.hi_db)} dB <span class="ss-chip" style="background:repeating-linear-gradient(0deg,#11161f 0 3px,#2b3442 3px 6px)"></span>No spectrogram cell <span class="ss-chip" style="border-top:2px dashed #fff;height:0"></span>Filter unity band edges (0.008 and 8 Hz) <span class="ss-chip" style="background:#ff5ea8"></span>Playback position</p>`;
}
function cellText(r, c) {
  const [t0, t1] = colEdges(c), [f0, f1] = rowEdges(r), g = G(), fc = rowBin(r) * g.df, tc = g.c0 + c * g.cell;
  const edge = f0 < 0.008 ? ' · this bottom cell reaches into the 0.004–0.008 Hz filter transition' : f1 > 8 ? ' · this top cell reaches into the 8–9.5 Hz filter transition' : '';
  return `displayed ${utc(t0, 1)}–${utc(t1, 1)} UTC (its ${g.cell} s step; the value comes from the ${g.window_s} s window centred at ${utc(tc, 1)}) · ${fHz(f0)}–${fHz(f1)} Hz (bin centre ${fHz(fc)} Hz, period ${(1 / fc).toFixed(1)} s)${edge}`;
}
function drawSel() {
  if (S.mode !== 'plot') return;
  const box = $('ss-gbox'), w = box.clientWidth, h = box.clientHeight, s = S.sel, el = $('ss-gsel');
  if (s.nocell) { el.style.display = 'none'; $('ss-gread').textContent = s.nocell; return; }
  const [t0, t1] = colEdges(s.col), [f0, f1] = rowEdges(s.row), g = G();
  el.style.display = ''; el.style.left = xOf(t0, w) + 'px'; el.style.width = Math.max(3, xOf(t1, w) - xOf(t0, w)) + 'px';
  el.style.top = yOf(f1, h) + 'px'; el.style.height = Math.max(3, yOf(f0, h) - yOf(f1, h)) + 'px';
  const code = S.codes[s.row * g.cols + s.col];
  if (s.px) {   // pointer: the pixel as drawn (its highest overlapping cell), with the pixel's own extent
    const p = s.px;
    $('ss-gread').textContent = `Pixel: the highest of ${p.n} cell${p.n === 1 ? '' : 's'} drawn here (${fHz(p.fa)}–${fHz(p.fb)} Hz, ${utc(p.ta, 1)}–${utc(p.tb, 1)} UTC): ${describe(code)} · that cell: ${cellText(s.row, s.col)}`;
  } else {      // keyboard: one cell (one frequency bin); on screen it may share a pixel with others
    $('ss-gread').textContent = `Selected cell (keyboard, one frequency bin; on screen it may share a pixel with others, and the pixel shows the highest): ${describe(code)} · ${cellText(s.row, s.col)}`;
  }
}
function select(col, row) { S.sel = { col: Math.max(0, Math.min(G().cols - 1, col)), row: Math.max(0, Math.min(G().rows - 1, row)), nocell: '', px: null }; drawSel(); }
function onKey(ev) {
  if (!S.codes) return;
  const s = S.sel.nocell ? { col: 60, row: 400 } : S.sel, k = ev.key;
  const to = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], PageUp: [0, -20], PageDown: [0, 20] }[k];
  if (to) { ev.preventDefault(); select(s.col + to[0], s.row + to[1]); }
  else if (k === 'Home') { ev.preventDefault(); select(0, s.row); } else if (k === 'End') { ev.preventDefault(); select(G().cols - 1, s.row); }
}
function onPointer(ev) {
  if (!S.codes || !S.pool) return;
  const P = S.pool, g = G(), b = $('ss-gcv').getBoundingClientRect();
  const x = Math.min(P.W - 1, Math.max(0, Math.floor((ev.clientX - b.left) / b.width * P.W))), y = Math.min(P.H - 1, Math.max(0, Math.floor((ev.clientY - b.top) / b.height * P.H)));
  const t = (x + 0.5) / P.W * DUR, j = y * P.W + x;
  seekTo(t);
  if (P.pc[j] < 0) {
    const f = 10 ** (lg(FA()) + (1 - (y + 0.5) / P.H) * (lg(FB()) - lg(FA())));
    S.sel = { ...S.sel, px: null, nocell: `${utc(Math.max(0, Math.min(DUR, t)), 0)} UTC, ${fHz(f)} Hz: no spectrogram cell here (cells cover ${utc(g.c0 - g.cell / 2, 1)}–${utc(g.c0 + (g.cols - 1) * g.cell + g.cell / 2, 1)}). The waveform and sound still cover it.` };
  } else {
    let n = 0, fa = Infinity, fb = 0, ta = Infinity, tb = 0;
    const rows = [], cols = [];
    for (let r = 0; r < g.rows; r++) { const [y0, y1] = rowSpan(r, P.h, P.d); if (y >= y0 && y <= y1) rows.push(r); }
    for (let c = 0; c < g.cols; c++) { const [x0, x1] = colSpan(c, P.w, P.d); if (x >= x0 && x <= x1) cols.push(c); }
    n = rows.length * cols.length;
    for (const r of rows) { const [lo, hi] = rowEdges(r); fa = Math.min(fa, lo); fb = Math.max(fb, hi); }
    for (const c of cols) { const [t0, t1] = colEdges(c); ta = Math.min(ta, t0); tb = Math.max(tb, t1); }
    S.sel = { col: P.pcol[j], row: P.pr[j], nocell: '', px: { n, fa, fb, ta, tb } };
  }
  drawSel(); $('ss-gcv').focus();
}
function onWaveKey(ev) {
  const to = { ArrowRight: 1, ArrowLeft: -1, PageUp: 60, PageDown: -60 }[ev.key];
  if (to !== undefined) { ev.preventDefault(); S.wsel = Math.max(0, Math.min(DUR - 1, S.wsel + to)); readWave(); }
  else if (ev.key === 'Home') { ev.preventDefault(); S.wsel = 0; readWave(); } else if (ev.key === 'End') { ev.preventDefault(); S.wsel = DUR - 1; readWave(); }
}
function onWavePointer(ev) {
  const b = $('ss-wcv').getBoundingClientRect(), t = (ev.clientX - b.left) / b.width * DUR;
  S.wsel = Math.max(0, Math.min(DUR - 1, Math.floor(t))); readWave(); seekTo(t); $('ss-wcv').focus();
}
function fillTables() {
  const D = S.D, sp = D.spectra;
  $('ss-ptbody').innerHTML = ['before_p', 'p_to_s', 'surface'].map(k => { const s = sp.windows[k]; let bi = 0; s.db.forEach((v, i) => { if (v > s.db[bi]) bi = i; });
    const f = (s.k0 + bi) * sp.df; return `<tr><td>${s.label}: ${s.t0.slice(11, 19)}–${s.t1.slice(11, 19)}</td><td>${fHz(f)} Hz (bins ${sp.df.toFixed(4)} Hz apart)</td><td>${(1 / f).toFixed(1)} s</td><td>${s.db[bi].toFixed(1)} dB re 1 (m/s)²/Hz</td></tr>`; }).join('');
  const g = D.grid;
  $('ss-tbody').innerHTML = D.summary_wave.map(([um, t], m) => { const [r, c, v] = D.summary_grid[m];
    const db = D.summary_grid[m][3];
    const cell = r < 0 ? 'no cell centred in this minute' : (() => { const k = g.k0 + g.rows - 1 - r; return `${fHz((k - 0.5) * g.df)}–${fHz((k + 0.5) * g.df)} Hz, ${mn(db.toFixed(1))} dB${v === 0 ? ' (below the colour range)' : v === 255 ? ' (above the colour range)' : ''}`; })();
    return `<tr><td>${utc(m * 60, 0).slice(0, 5)}</td><td>${um.toFixed(1)} µm/s</td><td>${utc(t, 1)}</td><td>${cell}</td></tr>`; }).join('');
}

// ---------- playback (original time = offset + playback time × 800)
const origOf = t => (S.variant === 'pexc' ? S.D.audio.excerpt.offset_s : 0) + t * S.D.audio.speed;
function seekTo(t) {
  const a = cur(); if (!a || !S.D) return; const off = S.variant === 'pexc' ? S.D.audio.excerpt.offset_s : 0, span = a.duration * S.D.audio.speed;
  if (t >= off && t <= off + span) { a.currentTime = (t - off) / S.D.audio.speed; drawCursor(); }
}
function drawCursor() {
  if (!$('ss-clock') || !S.D) return;
  const a = cur(), t = a ? a.currentTime : 0, secs = S.variant === 'pexc' ? S.D.audio.excerpt.seconds : S.D.audio.full.seconds, o = origOf(t);
  for (const [cid, bid] of [['ss-wcur', 'ss-wbox'], ['ss-gcur', 'ss-gbox']]) { const el = $(cid); if (!el) continue;
    const shown = reduced() && a && !a.paused ? Math.floor(o / 60) * 60 : o; el.style.display = a && (t > 0 || !a.paused) ? '' : 'none'; el.style.left = (xOf(shown, $(bid).clientWidth) - 1) + 'px'; }
  $('ss-clock').textContent = `${t.toFixed(1)} / ${secs.toFixed(1)} s · ${utc(o, 0)} UTC`;
}
function tick() { S.raf = 0; if (!S.loopOn) return; drawCursor(); S.raf = requestAnimationFrame(tick); }
function startLoop() { if (S.loopOn) return; S.loopOn = true; S.raf = requestAnimationFrame(tick); }
function stopLoop() { S.loopOn = false; if (S.raf) cancelAnimationFrame(S.raf); S.raf = 0; }
function play() {
  const a = cur(); if (!a) return; const g = S.gen;
  a.volume = vol(); const p = a.play();
  $('ss-pmsg').textContent = S.variant === 'pexc' ? 'Playing the P-wave excerpt (800×, separately levelled).' : 'Playing the full hour (800×, one gain for the whole file).';
  if (p && p.catch) p.catch(e => { if (g !== S.gen || cur() !== a || !$('ss-pmsg')) return; $('ss-pmsg').textContent = `Playback was blocked by the browser (${e && e.name || 'unknown'}). Press Play again.`; });
}
function stop() { const a = cur(); if (!a) return; a.pause(); stopLoop(); a.currentTime = 0; drawCursor(); $('ss-pmsg').textContent = 'Stopped.'; }
document.addEventListener('visibilitychange', () => { if (!document.hidden) return; for (const a of [S.el, S.elx]) if (a && !a.paused) { a.pause(); if ($('ss-pmsg')) $('ss-pmsg').textContent = 'Paused because the page was hidden. Press Play to continue.'; } });
// tiles host (D-2): the same release, with the host's message; pagehide unchanged
const rel = m => {   // leave nothing that looks ready: release everything, offer a working Open again
  if (S.state === 'idle') return;
  retire(); clearView(); S.state = 'idle'; S.why = '';
  btn.hidden = false; btn.disabled = false; btn.textContent = 'Show the earthquake recording again';
  status.textContent = m || 'Released when you left the page. Nothing is loaded or playing; open it again to reload.';
};
addEventListener('pagehide', () => rel());
let rz = 0; if (window.ResizeObserver) new ResizeObserver(() => { if (rz || !S.codes) return; rz = requestAnimationFrame(() => { rz = 0; if (S.codes && view.clientWidth) { try { drawAll(); } catch (e) { fail(S.gen, 'the observation could not be shown'); } } }); }).observe(view);

window.__sgSeismic = Object.freeze({ open: t0 => { open(typeof t0 === 'number' ? t0 : performance.now()); }, pause: () => { if (S.state === 'loading') rel('Stopped when you left this subject. Nothing was loaded; open it again to load.'); for (const a of [S.el, S.elx]) if (a && !a.paused) { a.pause(); if ($('ss-pmsg')) $('ss-pmsg').textContent = 'Paused because you left this subject. Press Play to continue.'; } }, resume() {}, release: m => rel(m) });
})();
