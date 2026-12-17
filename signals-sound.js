/* Mother Earth · Signals §4 Underwater sound (preview). Loaded on Open only (pinned SRI); assessment rev 2, Chad's D1-D8.
 * One generation, one 20 s deadline; integrity failure: nothing shown; audio-only failure: verified picture stays. */
(() => {
'use strict';
if (window.__sgSound) return;   // a second evaluation (a script re-requested after a cancel) adds nothing (tiles host)
const $ = id => document.getElementById(id);
const DIR = 'assets/signals/sound/';
const FLAC = DIR + 'nrs11-20201115T120600Z-60s-R1.flac', PIN_FLAC = '1903d76800cb0c4e62beb7d4dc0a9ca9c5963a8cd611a3f5901ca117a07cd1fc';
const GRID = DIR + 'nrs11-20201115T120600Z-60s-grid-R1.png', PIN_GRID = '40d91b495ded2216da7bff8b7a730d41cfb3871c06ab82409d8f2a6d86f8ab0f';
const PIN_CODES = '4d9a4b04efa6acfd21328f1873e1ab2e810272b45400f2bfb58a140e7ff31fd6';
const COLS = 584, ROWS = 407, HOP = 0.1024, C0 = 0.1024, DF = 5000 / 1024, K0 = 3;   // row 0 = bin K0 + ROWS - 1 (highest)
const T_EDGE = [C0 - HOP / 2, C0 + (COLS - 1) * HOP + HOP / 2], DUR = 60, FA = 10, FB = 2000;
const FLOOR = 40, STEP = 0.5, V0 = 2, V1 = 162, BELOW = 1, ABOVE = 255, MASKED = 0;
const SUMMARY = [[341,122],[405,131],[405,129],[405,124],[405,124],[336,140],[188,129],[187,135],[406,124],[405,130],[345,137],[344,131],[405,131],[405,134],[405,130],[343,139],[342,137],[405,126],[189,131],[404,132],[342,136],[342,144],[162,137],[173,137],[404,130],[405,130],[404,129],[405,124],[188,123],[187,126],[405,127],[343,136],[336,126],[405,126],[184,133],[405,129],[405,124],[338,148],[338,118],[404,132],[405,135],[405,130],[330,159],[330,130],[177,137],[174,131],[404,122],[330,149],[330,129],[405,130],[404,129],[405,128],[335,158],[333,144],[404,131],[405,130],[405,128],[329,153],[330,151],[405,122]];   // builder's 1 s summary, pinned with this module (SRI)
const DEADLINE_MS = 20000, UTC0 = Date.UTC(2020, 10, 15, 12, 6, 0);
const RAMP = ['#440154', '#472c7a', '#3b518b', '#2c718e', '#21908d', '#27ad81', '#5cc863', '#aadc32', '#fde725'];
const C_BELOW = [42, 47, 56], C_ABOVE = [255, 255, 255], C_MASK = [120, 40, 40];
const CARD = [
  ['Observation', 'sig-04-nrs11-20201115T120600Z-60s'],
  ['Station', 'NOAA Ocean Noise Reference Station NRS11, Cordell Bank, off California. Hydrophone H23/1004 (preamp H5R6), mooring, nominal depth 500 m, sea floor 550 m.'],
  ['Position', '37.88 N 123.44 W; three NOAA files differ by up to ~1.8 km (37.884/123.430; 37.88/123.45; 37.881/123.4353). The recorder, not a sound source.'],
  ['Interval', 'Nominal 15 Nov 2020, 12:06:00–12:07:00 UTC (source file name); agrees with NOAA’s minute product; absolute UTC accuracy not established. Clip time is exact (sample count).'],
  ['Source file', 'NRS11_20201115_111523.flac (76,833,975 B, sha256 788375681c1c…), samples 15,185,000–15,484,999; NOAA NCEI bucket noaa-passive-bioacoustic. Retrieved 1 Dec 2026.'],
  ['Audio', '5,000 samples/s, 16-bit, mono; lossless excerpt. Peak −16.7 dBFS, RMS −35.6 dBFS. Nothing above 2,500 Hz exists in it.'],
  ['Calibration', 'Computed by Mother Earth from NOAA’s calibrated recording with NOAA’s calibration curve (MANTA: sensor −192.3 dB re 1 V/µPa plus preamp curve, 2.5 V 0-to-peak). Checked against NOAA’s per-minute levels for 10–435 Hz only (this minute: worst 0.065 dB); not checked above 435 Hz. Absolute calibration accuracy is NOAA’s, not independently established.'],
  ['Quality (NOAA)', '0–2000 Hz good; 0–10 and 2000–2500 Hz unusable. “Reviewed by Navy. Data include Navy redactions.” How they appear is undocumented; this clip is not shown to be free of them.'],
  ['Spectrogram', 'Hann 1024 samples (0.2048 s), step 512 (0.1024 s), one-sided density, no detrend; 4.88 Hz rows on real edges (12.2–1999.5 Hz).'],
  ['Rights', 'NOAA PAD Open Data Policy: “the PAD are nonproprietary, publicly available, and with no restrictions placed upon their use.” Not a Creative Commons licence; NCEI liability disclaimers apply; no NOAA endorsement implied.'],
  ['Data citation', 'NOAA OAR Pacific Marine Environmental Laboratory, National Marine Fisheries Service, NOS Office of National Marine Sanctuaries, and DOI NPS Natural Resource Stewardship and Science Directorate. 2014. NOAA Ocean Noise Reference Station Network Raw Passive Acoustic Data. NOAA NCEI. doi:10.7289/V5M32T0D. Accessed 1 Dec 2026.']];

const S = { state: 'idle', why: '', audio: 'none', gen: 0, ctl: null, urls: [], el: null, codes: null, sel: { col: 416, row: ROWS - 1 - (79 - K0), nocell: '' },
  raf: 0, loopOn: false, mode: '', paused: false, dirty: false };
window.__sgSoundState = Object.freeze({ get state() { return S.state; }, get why() { return S.why; }, get audio() { return S.audio; }, get gen() { return S.gen; },
  get sel() { return Object.freeze({ ...S.sel }); }, get loopOn() { return S.loopOn; },
  get urls() { return S.urls.length; }, get hasAudio() { return !!S.el; }, get mode() { return S.mode; },
  get paused() { return S.paused; }, get dirty() { return S.dirty; }, get playing() { return !!(S.el && !S.el.paused); }, get position() { return S.el ? S.el.currentTime : 0; } });

const btn = $('sd-open'), status = $('sd-status'), view = $('sd-view');
const hex = async buf => [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map(b => b.toString(16).padStart(2, '0')).join('');
const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const p2 = n => String(n).padStart(2, '0');
const ftime = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
const utc = t => { const d = new Date(UTC0 + t * 1000); return `${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}:${p2(d.getUTCSeconds())}.${Math.floor((d.getUTCMilliseconds()) / 100)}`; };
const bin = row => K0 + ROWS - 1 - row;                     // row (0 = top) -> FFT bin
const rowEdges = row => { const c = bin(row) * DF; return [c - DF / 2, c + DF / 2]; };
const colEdges = col => [C0 + col * HOP - HOP / 2, C0 + col * HOP + HOP / 2];
const level = code => (code >= V0 && code <= V1) ? FLOOR + (code - V0) * STEP : null;
const describe = c => c === BELOW ? 'below 40.0 dB' : c === ABOVE ? 'above 120.0 dB' : c === MASKED ? 'no value (masked per NOAA)' : `≈ ${level(c).toFixed(1)} dB re 1 µPa²/Hz (0.5 dB steps)`;

// ---------- styles (shipped with the module, so the page's initial CSS is unchanged)
if (!$('sd-style')) { const st = document.createElement('style'); st.id = 'sd-style'; st.textContent = `
#sound .sd-box{position:relative;height:300px;border:1px solid var(--line);background:#05070b;min-width:0}
#sound .sd-box canvas{position:absolute;inset:0;width:100%;height:100%}
#sound .sd-box canvas:focus-visible{outline:2px solid var(--accent)}
#sound .sd-cur{position:absolute;top:0;bottom:0;width:2px;background:#ff5ea8;pointer-events:none;left:0}
#sound .sd-sel{position:absolute;border:1px solid #fff;pointer-events:none;box-shadow:0 0 0 1px #000}
#sound .sd-player{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:10px 0}
#sound .sd-player button{min-height:44px;padding:0 14px;border:1px solid var(--accent);background:var(--card);color:var(--accent);font:600 14px/1 var(--display);letter-spacing:.05em;text-transform:uppercase;cursor:pointer}
#sound .sd-player button[disabled]{opacity:.5}
#sound .sd-player label{font-size:13px;color:var(--dim)}
#sound .sd-clock{font:500 14px var(--mono,monospace)}
#sound .sd-xax{position:relative;height:18px;font-size:11px;color:var(--dim);margin-left:62px}
#sound .sd-xax span{position:absolute;transform:translateX(-50%);white-space:nowrap}
#sound .sd-wrap{display:grid;grid-template-columns:56px minmax(0,1fr);gap:6px}
#sound .sd-yax{position:relative;font-size:11px;color:var(--dim)}
#sound .sd-yax span{position:absolute;right:0;transform:translateY(-50%);white-space:nowrap}
#sound .sd-read{font-size:14px;margin:8px 0;padding:6px 10px;border:1px solid var(--line);background:var(--card)}
#sound .sd-chip{display:inline-block;width:14px;height:10px;margin:0 4px 0 10px}
#sound .sd-tbl{max-height:320px;overflow:auto}`; document.head.appendChild(st); }

// ---------- generation control
function release() {
  stopLoop();
  if (S.el) { const a = S.el; S.el = null; try { a.pause(); } catch (e) { /* ignore */ } a.removeAttribute('src'); try { a.load(); } catch (e) { /* ignore */ } a.remove(); }
  for (const u of S.urls) URL.revokeObjectURL(u); S.urls = [];
}
function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } release(); }
function clearView() { view.hidden = true; view.style.visibility = ''; view.inert = false; view.innerHTML = ''; S.codes = null; }
function fail(gen, why) {
  if (gen !== S.gen) return;
  retire(); clearView(); S.state = 'failed'; S.why = why; S.audio = 'none';
  status.textContent = `Couldn’t load the recording (${why}). Nothing is shown.`;
  btn.hidden = false; btn.disabled = false; btn.textContent = 'Try again';
}

async function open(t0) {
  retire(); clearView();
  const gen = S.gen, ctl = new AbortController(); S.ctl = ctl; S.state = 'loading'; S.why = ''; S.audio = 'none';
  btn.disabled = true; status.textContent = 'Loading the recording and its spectrogram…';
  const LATE = 'it took longer than 20 seconds', left = () => DEADLINE_MS - (performance.now() - t0);
  const timer = setTimeout(() => fail(gen, LATE), Math.max(0, left()));
  const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;
  const gate = () => { if (!alive()) return false; if (left() < 0) { fail(gen, LATE); return false; } return true; };
  try {
    const get = async (u, kind) => { const r = await fetch(u, { signal: ctl.signal, cache: 'no-cache' }); if (!r.ok) throw new Error(`${kind}: HTTP ${r.status}`); return r.arrayBuffer(); };
    const [fb, gb] = await Promise.all([get(FLAC, 'audio file'), get(GRID, 'spectrogram file')]);
    if (!gate()) return;
    const [hf, hg] = await Promise.all([hex(fb), hex(gb)]);
    if (!gate()) return;
    if (hf !== PIN_FLAC) throw new Error('the audio file does not match its fingerprint');
    if (hg !== PIN_GRID) throw new Error('the spectrogram file does not match its fingerprint');
    let codes = null;
    const plot = canPlot();   // no 2D canvas: the pinned text summary instead of the picture (not for a bad asset)
    if (plot) {
      try { codes = await decodeGrid(gb); } catch (e) { throw new Error('the spectrogram image could not be decoded'); }
      if (!gate()) return;
      if (await hex(codes.buffer) !== PIN_CODES) throw new Error('the decoded spectrogram does not match its fingerprint');
      for (let i = 0; i < codes.length; i++) { const c = codes[i]; if (c > V1 && c < ABOVE) throw new Error('the spectrogram holds an undeclared code'); }
      if (JSON.stringify(summarise(codes)) !== JSON.stringify(SUMMARY)) throw new Error('the spectrogram does not match its summary');
      if (!gate()) return;
    }
    // prepare out of sight (laid out for measuring, hidden and inert, controls disabled); exposed only at commit
    S.codes = codes; S.mode = plot ? 'plot' : 'text';
    try { view.style.visibility = 'hidden'; view.inert = true; view.hidden = false; build(); if (plot) drawAll(); } catch (e) { throw new Error('the observation could not be shown'); }
    if (!gate()) return;
    clearTimeout(timer);   // only audio can be late now: it degrades, never adopts after the deadline
    let aud = await prepareAudio(fb, gen, left);
    if (!alive()) return;
    if (aud.ok && left() < 0) { release(); aud = { ok: false, why: LATE_AUDIO }; }
    S.ctl = null;
    S.state = plot ? (aud.ok ? 'ready' : 'visual-only') : 'text-only'; S.audio = aud.ok ? 'ready' : 'unavailable';
    setPlayer(aud.ok, aud.why);
    view.style.visibility = ''; view.inert = false; btn.hidden = true;   // commit
    status.textContent = !plot ? `Loaded the sound and a text summary. The spectrogram can’t be drawn in this browser (no 2D canvas).${aud.ok ? '' : ` Audio unavailable (${aud.why}).`}`
      : aud.ok ? 'Loaded: 60 s of sound and its spectrogram. Nothing plays until you press Play.'
      : `Loaded the spectrogram. Audio unavailable (${aud.why}); picture, readout and table are complete.`;
  } catch (e) {
    clearTimeout(timer);
    if (!alive()) return;
    fail(gen, e.name === 'AbortError' ? 'the request was cancelled' : (e.message || 'the observation could not be shown'));
  }
}

const LATE_AUDIO = 'the audio did not become ready within 20 seconds';
function canPlot() { try { const c = document.createElement('canvas'); return !!(c.getContext && c.getContext('2d')) && typeof createImageBitmap === 'function'; } catch (e) { return false; } }
function summarise(codes) {   // the builder's rule: loudest cell whose centre is in [s, s+1)
  const out = [];
  for (let s = 0; s < DUR; s++) { let best = -1, br = -1, bc = -1, below = false;
    for (let c = 0; c < COLS; c++) { const tc = C0 + c * HOP; if (tc < s || tc >= s + 1) continue;
      for (let r = 0; r < ROWS; r++) { const k = codes[r * COLS + c]; if (k === BELOW) below = true; const lv = k === ABOVE ? 1e9 : level(k); if (lv !== null && lv > best) { best = lv; br = r; bc = c; } } }
    out.push(bc >= 0 ? [br, codes[br * COLS + bc]] : [-1, below ? BELOW : MASKED]); }
  return out;
}
async function decodeGrid(buf) {
  const blob = new Blob([buf], { type: 'image/png' });
  const bmp = await createImageBitmap(blob, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
  if (bmp.width !== COLS || bmp.height !== ROWS) throw new Error('size');
  const cv = document.createElement('canvas'); cv.width = COLS; cv.height = ROWS;
  const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(bmp, 0, 0); bmp.close && bmp.close();
  const d = cx.getImageData(0, 0, COLS, ROWS).data, out = new Uint8Array(COLS * ROWS);
  for (let i = 0; i < out.length; i++) { const r = d[4 * i]; if (d[4 * i + 1] !== r || d[4 * i + 2] !== r || d[4 * i + 3] !== 255) throw new Error('not grey'); out[i] = r; }
  return out;
}

function prepareAudio(fb, gen, left) {
  return new Promise(resolve => {
    const a = document.createElement('audio');
    if (!a.canPlayType || !a.canPlayType('audio/flac')) return resolve({ ok: false, why: 'FLAC is not supported' });
    const url = URL.createObjectURL(new Blob([fb], { type: 'audio/flac' })); S.urls.push(url);
    let done = false; const finish = r => { if (done) return; done = true; clearTimeout(tm); a.oncanplay = a.onerror = null;
      if (gen !== S.gen) { a.removeAttribute('src'); try { a.load(); } catch (e) { /* ignore */ } a.remove(); return resolve(r); }   // retired meanwhile: released; the caller's gate stops it
      if (!r.ok) { a.removeAttribute('src'); try { a.load(); } catch (e) { /* ignore */ } a.remove(); S.urls = S.urls.filter(u => u !== url); URL.revokeObjectURL(url); } else S.el = a;
      resolve(r); };
    const tm = setTimeout(() => finish({ ok: false, why: LATE_AUDIO }), Math.max(0, left()));
    a.preload = 'auto'; a.oncanplay = () => finish(left() < 0 ? { ok: false, why: LATE_AUDIO } : Math.abs(a.duration - DUR) < 0.05 ? { ok: true } : { ok: false, why: 'the decoded audio has an unexpected length' });
    a.onerror = () => finish({ ok: false, why: 'the audio could not be decoded' });
    a.addEventListener('play', startLoop); a.addEventListener('pause', () => { stopLoop(); drawCursor(); }); a.addEventListener('ended', () => { stopLoop(); drawCursor(); });
    a.addEventListener('seeked', drawCursor);
    a.src = url; a.load(); a.hidden = true; view.appendChild(a);
  });
}

// ---------- view
function build() {
  view.innerHTML = `
<div class="sg-fig"><p class="sg-figh">Spectrogram: sound level by frequency (up, logarithmic) and time (across), 60 s, computed by Mother Earth</p>
<div class="sd-player" id="sd-player"><button type="button" id="sd-play" disabled>Play</button><button type="button" id="sd-stop" disabled>Stop</button>
<label>Volume <input type="range" id="sd-vol" min="0" max="1" step="0.05" value="1" disabled></label><span class="sd-clock" id="sd-clock">0:00.0 / 1:00.0</span>
<span class="dim" id="sd-pmsg">Original recording, original speed, recorded level. Volume only turns it down; it is not the underwater sound pressure.</span></div>
${S.mode === 'plot' ? `<div class="sd-wrap"><div class="sd-yax" id="sd-yax" aria-hidden="true"></div>
<div class="sd-box" id="sd-box"><canvas id="sd-canvas" tabindex="0" role="application" aria-label="Spectrogram: arrow keys move the selected cell in time (left, right) and frequency (up, down); Page Up/Down ten rows; Home/End first/last cell." aria-describedby="sd-read"></canvas>
<div class="sd-sel" id="sd-sel"></div><div class="sd-cur" id="sd-cur"></div></div></div>
<div class="sd-xax" id="sd-xax" aria-hidden="true"></div>
<p class="sd-read" id="sd-read" aria-live="polite"></p>
<div id="sd-legend"></div>
<p class="dim">Click the picture or use its arrow keys to read a cell; a click also moves playback to that time. Striped edges: no spectrogram cell.</p></div>
` : `<p class="sd-read" id="sd-read">The spectrogram can’t be drawn in this browser (no 2D canvas), so individual cells can’t be read here. The table below gives the loudest cell in each second, from the same verified data.</p>`}<details class="sg-tablebox"><summary>Table: loudest cell in each second (a summary, not every detail)</summary><div class="sd-tbl"><table class="sg-table" id="sd-table"><caption>Loudest cell in each second of the clip (cells by their centre time), from the 0.5 dB grid</caption>
<thead><tr><th scope="col">Clip time (s)</th><th scope="col">Nominal UTC</th><th scope="col">Frequency (Hz)</th><th scope="col">Level</th></tr></thead><tbody id="sd-tbody"></tbody></table></div></details>
<details class="sg-about"><summary>What this is, and what it isn’t</summary><ul>
<li><b>It is</b> one minute of a NOAA hydrophone recording and Mother Earth’s spectrogram of it.</li>
<li><b>Source not identified:</b> repeated downward-sweeping tones near 300–1,200 Hz; NOAA gives no annotation, and Mother Earth does not guess at animals or vessels.</li>
<li><b>Levels include</b> recorder and mooring noise: not a separated animal, vessel or environmental level, and not comparable with in-air dB.</li>
<li><b>Time</b> is nominal (file name); absolute UTC accuracy not established.</li>
<li><b>Not live:</b> a fixed historical minute.</li>
<li><b>Hearing it:</b> small speakers reproduce little below ~100–150 Hz; headphones help. The low tones (15–45 Hz) may be inaudible.</li></ul>
<dl class="sg-card">${CARD.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></details>`;
  const cv = $('sd-canvas');
  if (cv) { cv.addEventListener('keydown', onKey); cv.addEventListener('pointerdown', onPointer); }
  $('sd-play').addEventListener('click', play); $('sd-stop').addEventListener('click', stop);
  $('sd-vol').addEventListener('input', ev => { if (S.el) S.el.volume = Math.max(0, Math.min(1, +ev.target.value)); });
  fillTable(); if (S.mode === 'plot') legend();
}
function setPlayer(ok, why) {
  $('sd-play').disabled = !ok; $('sd-stop').disabled = !ok; $('sd-vol').disabled = !ok;
  if (!ok) $('sd-pmsg').textContent = `Audio unavailable in this browser (${why}). ${S.mode === 'plot' ? 'The spectrogram, readout and table' : 'The table'} hold the observation.`;
}

// ---------- drawing (on events only; a loop runs only while sound plays)
const lg = Math.log10, yOf = (f, h) => h * (1 - (lg(f) - lg(FA)) / (lg(FB) - lg(FA))), xOf = (t, w) => t / DUR * w;
function rampRGB(L) {
  const t = Math.min(1, Math.max(0, (L - FLOOR) / 80)), x = t * (RAMP.length - 1), i = Math.min(RAMP.length - 2, Math.floor(x)), f = x - i;
  const c = k => Math.round(parseInt(RAMP[i].substr(k, 2), 16) + (parseInt(RAMP[i + 1].substr(k, 2), 16) - parseInt(RAMP[i].substr(k, 2), 16)) * f);
  return [c(1), c(3), c(5)];
}
function colourOf(code) { return code === BELOW ? C_BELOW : code === ABOVE ? C_ABOVE : code === MASKED ? C_MASK : rampRGB(level(code)); }
function drawAll() { drawGrid(); axes(); drawSel(); drawCursor(); }
function drawGrid() {   // device-pixel max pooling: where cells share a pixel, the loudest is shown; no cell = stripes
  const cv = $('sd-canvas'), box = $('sd-box'), w = Math.max(240, Math.round(box.clientWidth)), h = Math.round(box.clientHeight), d = Math.min(2, window.devicePixelRatio || 1);
  const W = cv.width = Math.round(w * d), H = cv.height = Math.round(h * d), cx = cv.getContext('2d');
  for (let y = 0; y < H; y += 6 * d) { cx.fillStyle = (y / 6 / d) % 2 ? '#11161f' : '#2b3442'; cx.fillRect(0, y, W, 6 * d); }
  const span = (a, b) => [Math.max(0, Math.floor(a)), Math.min(Math.ceil(b), 1e9) - 1];
  const rm = new Int16Array(H * COLS).fill(-1);
  for (let r = 0; r < ROWS; r++) { const [lo, hi] = rowEdges(r), [y0, y1] = span(yOf(hi, h) * d, yOf(lo, h) * d);
    for (let y = y0; y <= Math.min(y1, H - 1); y++) for (let c = 0; c < COLS; c++) { const v = S.codes[r * COLS + c], i = y * COLS + c; if (v > rm[i]) rm[i] = v; } }
  const pooled = new Int16Array(W * H), off = document.createElement('canvas'); off.width = W; off.height = H; const ox = off.getContext('2d'), id = ox.createImageData(W, H);
  for (let c = 0; c < COLS; c++) { const [t0, t1] = colEdges(c), [x0, x1] = span(xOf(t0, w) * d, xOf(t1, w) * d);
    for (let y = 0; y < H; y++) { const v = rm[y * COLS + c]; if (v < 0) continue;
      for (let x = x0; x <= Math.min(x1, W - 1); x++) { const j = 4 * (y * W + x); if (id.data[j + 3] && pooled[y * W + x] >= v) continue; pooled[y * W + x] = v; const k = colourOf(v); id.data[j] = k[0]; id.data[j + 1] = k[1]; id.data[j + 2] = k[2]; id.data[j + 3] = 255; } } }
  ox.putImageData(id, 0, 0); cx.drawImage(off, 0, 0);
}
function axes() {
  const h = $('sd-box').clientHeight;
  $('sd-yax').innerHTML = [10, 20, 50, 100, 200, 500, 1000, 2000].map(f => `<span style="top:${yOf(f, h).toFixed(1)}px">${f >= 1000 ? f / 1000 + ' kHz' : f + ' Hz'}</span>`).join('');
  $('sd-xax').innerHTML = [0, 10, 20, 30, 40, 50, 60].map(t => `<span style="left:${(t / DUR * 100).toFixed(2)}%${t === 60 ? ';transform:translateX(-100%)' : t === 0 ? ';transform:none' : ''}">${t} s</span>`).join('');
}
function legend() {
  const grad = RAMP.map((c, i) => `${c} ${(i / (RAMP.length - 1) * 100).toFixed(1)}%`).join(',');
  $('sd-legend').innerHTML = `<div class="sg-bar"><span class="sg-grad" style="background:linear-gradient(90deg,${grad})"></span><span class="sg-ticks">${[40, 60, 80, 100, 120].map(v => `<i style="left:${((v - 40) / 80 * 100).toFixed(1)}%">${v}</i>`).join('')}</span></div>
<p class="sg-lt">Sound pressure spectral density, dB re 1 µPa²/Hz, fixed 40–120 dB, 0.5 dB steps. Where cells share a screen pixel, the loudest is shown.</p>
<p class="sg-sw"><span class="sd-chip" style="background:rgb(${C_BELOW})"></span>Below 40 dB <span class="sd-chip" style="background:rgb(${C_ABOVE})"></span>Above 120 dB <span class="sd-chip" style="background:rgb(${C_MASK})"></span>Masked (unusable per NOAA) <span class="sd-chip" style="background:repeating-linear-gradient(0deg,#11161f 0 3px,#2b3442 3px 6px)"></span>No spectrogram cell <span class="sd-chip" style="background:#ff5ea8"></span>Playback position</p>`;
}
function drawSel() {
  const box = $('sd-box'), w = box.clientWidth, h = box.clientHeight, s = S.sel, el = $('sd-sel');
  if (s.nocell) { el.style.display = 'none'; $('sd-read').textContent = s.nocell; return; }
  const [t0, t1] = colEdges(s.col), [f0, f1] = rowEdges(s.row);
  el.style.display = ''; el.style.left = xOf(t0, w) + 'px'; el.style.width = Math.max(3, xOf(t1, w) - xOf(t0, w)) + 'px';
  el.style.top = yOf(f1, h) + 'px'; el.style.height = Math.max(3, yOf(f0, h) - yOf(f1, h)) + 'px';
  const code = S.codes[s.row * COLS + s.col];
  $('sd-read').textContent = `Clip time ${t0.toFixed(4)}–${t1.toFixed(4)} s (nominal UTC 12:06:${(C0 + s.col * HOP).toFixed(1).padStart(4, '0')}) · ${f0.toFixed(1)}–${f1.toFixed(1)} Hz · ${describe(code)}`;
}
function select(col, row) { S.sel = { col: Math.max(0, Math.min(COLS - 1, col)), row: Math.max(0, Math.min(ROWS - 1, row)), nocell: '' }; drawSel(); }
function onKey(ev) {
  if (S.state !== 'ready' && S.state !== 'visual-only') return;
  const s = S.sel.nocell ? { col: 416, row: 330 } : S.sel, k = ev.key;
  const to = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], PageUp: [0, -10], PageDown: [0, 10] }[k];
  if (to) { ev.preventDefault(); select(s.col + to[0], s.row + to[1]); }
  else if (k === 'Home') { ev.preventDefault(); select(0, s.row); } else if (k === 'End') { ev.preventDefault(); select(COLS - 1, s.row); }
}
function onPointer(ev) {
  if (S.state !== 'ready' && S.state !== 'visual-only') return;
  const b = $('sd-canvas').getBoundingClientRect(), t = (ev.clientX - b.left) / b.width * DUR, y = ev.clientY - b.top;
  const f = 10 ** (lg(FA) + (1 - y / b.height) * (lg(FB) - lg(FA)));
  if (S.el && t >= 0 && t <= DUR) { S.el.currentTime = Math.min(DUR, Math.max(0, t)); drawCursor(); }
  const col = Math.floor((t - T_EDGE[0]) / HOP), k = Math.round(f / DF), row = K0 + ROWS - 1 - k;
  if (t < T_EDGE[0] || t >= T_EDGE[1] || col < 0 || col >= COLS) S.sel = { ...S.sel, nocell: `Clip time ${t.toFixed(2)} s: no spectrogram cell here (outside 0.0512–59.8528 s). The audio still plays here.` };
  else if (f < rowEdges(ROWS - 1)[0] || f >= rowEdges(0)[1]) S.sel = { ...S.sel, nocell: `${f.toFixed(1)} Hz: no spectrogram cell here (outside 12.2–1999.5 Hz).` };
  else S.sel = { col, row, nocell: '' };
  drawSel(); $('sd-canvas').focus();
}
function fillTable() {   // from the pinned summary (checked against the decoded grid when there is one)
  $('sd-tbody').innerHTML = SUMMARY.map(([r, c], s) => { const t = `${s}–${s + 1}`, u = `12:06:${p2(s)}`;
    if (r < 0) return `<tr><td>${t}</td><td>${u}</td><td>—</td><td>${c === BELOW ? 'below 40.0 dB' : 'no cell'}</td></tr>`;
    const [f0, f1] = rowEdges(r); return `<tr><td>${t}</td><td>${u}</td><td>${f0.toFixed(1)}–${f1.toFixed(1)}</td><td>${describe(c)}</td></tr>`; }).join('');
}

// ---------- playback
function drawCursor() {
  if (!$('sd-clock')) return;
  const t = S.el ? S.el.currentTime : 0, shown = reduced() && S.el && !S.el.paused ? Math.floor(t) : t;
  if ($('sd-cur')) $('sd-cur').style.left = (xOf(shown, $('sd-box').clientWidth) - 1) + 'px';
  $('sd-clock').textContent = `${ftime(t)} / 1:00.0`;
}
function tick() { S.raf = 0; if (!S.loopOn) return; drawCursor(); S.raf = requestAnimationFrame(tick); }
function startLoop() { if (S.loopOn) return; S.loopOn = true; S.raf = requestAnimationFrame(tick); }
function stopLoop() { S.loopOn = false; if (S.raf) cancelAnimationFrame(S.raf); S.raf = 0; }
function play() {
  if ((S.state !== 'ready' && S.state !== 'text-only') || !S.el || S.paused) return;
  const p = S.el.play(); $('sd-pmsg').textContent = 'Playing: original recording, original speed, recorded digital level.';
  if (p && p.catch) p.catch(e => { $('sd-pmsg').textContent = `Playback was blocked by the browser (${e && e.name || 'unknown'}). Press Play again.`; });
}
function stop() { if (!S.el) return; S.el.pause(); stopLoop(); S.el.currentTime = 0; drawCursor(); $('sd-pmsg').textContent = 'Stopped.'; }
document.addEventListener('visibilitychange', () => { if (document.hidden && S.el && !S.el.paused) { S.el.pause(); if ($('sd-pmsg')) $('sd-pmsg').textContent = 'Paused because the page was hidden. Press Play to continue.'; } });
// Tiles-host lifecycle adapter (ported 17 Dec 2026 from the paused UW Stage 2.a proof; re-reviewed) (host calls only these; no synthetic lifecycle events).
// release: leave nothing that looks ready: release everything, offer a working Open again (pagehide and host eviction).
function releaseAll(msg) {
  if (S.state === 'idle') return;
  retire(); clearView(); S.state = 'idle'; S.audio = 'none'; S.why = ''; S.dirty = false;
  btn.hidden = false; btn.disabled = false; btn.textContent = 'Show the recording again';
  status.textContent = msg || 'Released when you left the page. Nothing is loaded or playing; open it again to reload.';
}
// pause (subject hidden): a load in progress is cancelled to a usable Open state; a loaded recording is kept with its
// position and selection, audio paused, no animation, redraws deferred. Nothing restarts on resume; Play is the only start.
function pause() {
  S.paused = true; stopLoop();
  if (S.state === 'loading') { retire(); clearView(); S.state = 'idle'; S.audio = 'none'; S.why = ''; S.dirty = false;
    btn.hidden = false; btn.disabled = false; btn.textContent = 'Show the recording (3 files, about 0.54 MB)';
    status.textContent = 'Stopped when you left this subject. Nothing was loaded; open it again to load.'; return; }
  if (S.el && !S.el.paused) { S.el.pause(); if ($('sd-pmsg')) $('sd-pmsg').textContent = 'Paused because you left this subject. Press Play to continue.'; }
}
function resume() {
  S.paused = false;
  if (S.dirty && S.codes && view.clientWidth) { S.dirty = false; try { drawAll(); } catch (e) { fail(S.gen, 'the observation could not be shown'); } }
  else if (S.codes) drawCursor();
}
addEventListener('pagehide', () => releaseAll());
// zero-size (hidden subject) or paused: defer the redraw; it runs on resume or on the next real size
let rz = 0; if (window.ResizeObserver) new ResizeObserver(() => { if (rz || !S.codes) return; if (S.paused || !view.clientWidth) { S.dirty = true; return; }
  rz = requestAnimationFrame(() => { rz = 0; if (!S.codes) return; if (S.paused || !view.clientWidth) { S.dirty = true; return; } S.dirty = false; try { drawAll(); } catch (e) { fail(S.gen, 'the observation could not be shown'); } }); }).observe(view);

window.__sgSound = Object.freeze({ open: t0 => { S.paused = false; open(typeof t0 === 'number' ? t0 : performance.now()); }, pause, resume, release: msg => releaseAll(msg) });
})();
