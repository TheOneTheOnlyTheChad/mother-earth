/* Mother Earth · Signals §10 Solar frequencies: GOES-18 X-rays (branch preview). Loaded on Open only (pinned SRI); assessment rev 2
 * (GPT PASS, R1-R2 closed), Chad's build go 3 Dec 2026. Section 6's lifecycle contract: nothing fetched before Open; one generation,
 * a 20 s deadline, a body cap of 1.25 × the pinned size, a 10 s preparation limit, abort on leave, stale results rejected, one retry
 * on a network failure only; hash then schema checked before anything is shown; no partial panel. Values are the file's float32
 * (shortest round-trip decimals); the XRS-B level of each minute is the builder's, never recomputed here; flare classes are NOAA's. */
(() => {
'use strict';
const $ = id => document.getElementById(id);
/* BEGIN BUILDER DATA */
const PINS = {"data":["goes18-xrs-20251111T0800-240m-R1.json",16255,"119e0586557610016713a3cae954c35ce625b41e502a9bb966dfc25270cd35ca"]};
/* END BUILDER DATA */
const DIR = 'assets/signals/solar/', DEADLINE_MS = 20000, PREP_MS = 10000, N = 240;
const T0 = Date.UTC(2025, 10, 11, 8, 0, 0), LO = -9, HI = -3;   // fixed log axis 10^-9 .. 10^-3 W m^-2
const COL = { b: '#ffb347', a: '#6cc4ff' };
const BANDS = { b: 'XRS-B, 0.1–0.8 nm', a: 'XRS-A, 0.05–0.4 nm' };
const LEVEL_RE = /^(?:[ABCM]\d\.\d|X\d+\.\d|below A1\.0)$/, CLASS_RE = /^(?:[ABCM]\d\.\d|X\d+\.\d)$/;
const STATUSES = ['EVENT_START', 'EVENT_PEAK', 'EVENT_END', 'POST_EVENT'];
const CARD = [
  ['Observation', 'sig-10-goes18-xrs-avg1m-20251111T0800Z-240min'],
  ['Instrument', 'X-Ray Sensor (XRS) on NOAA’s GOES-18, in geostationary orbit. Two channels, each the irradiance integrated over its band: XRS-A 0.05–0.4 nm (photon energies 3.1–24.8 keV; frequencies 7.5 × 10¹⁷–6.0 × 10¹⁸ Hz) and XRS-B 0.1–0.8 nm (1.55–12.4 keV; 3.75 × 10¹⁷–3.0 × 10¹⁸ Hz). Not a spectrum: no detail inside a band.'],
  ['Data', 'NOAA NCEI GOES-R XRS Level 2, 1-minute averages, science quality, data version 2-2-2: file sci_xrsf-l2-avg1m_g18_d20251111_v2-2-2.nc (300,960 bytes, sha256 81394ea3…050a), and the flare summary sci_xrsf-l2-flsum_g18_d20251111_v2-2-2.nc (45,953 bytes, cc36df6b…d47f). Retrieved 3 Dec 2026.'],
  ['Interval', '11 Nov 2025, 08:00–12:00 UTC: 240 one-minute records. Each time is the start of its minute (UTC, leap seconds not counted; the file counts seconds from 1 Jan 2000 12:00 UTC).'],
  ['Quantity', 'Corrected irradiance in W m⁻²: NOAA’s observed value minus its estimate of electron contamination, as received at GOES-18. Not normalised to 1 AU (the file’s 1-AU factor here is 0.980). True physical units, without the old “SWPC scaling factor”.'],
  ['Encoding', 'Every value is the shortest decimal (up to 9 significant figures) that reads back as the file’s own 32-bit number. The XRS-B level of each minute was computed by Mother Earth’s builder from that exact value and truncated (NOAA’s rule); this page never recomputes it from a rounded readout.'],
  ['Flares', 'Start, peak and end times and the classes M1.4, C6.8 and X5.1 are NOAA’s flare-detection algorithm’s, copied verbatim. “End” is NOAA’s threshold: XRS-B halfway back to the pre-flare background, not the end of all emission.'],
  ['Cross-check', 'GOES-19 measured the same minutes: minute by minute, GOES-18’s XRS-B is 0.974–0.998 times GOES-19’s (median 0.988), so the two differ by up to about 2.6 %, with the same peak minute. That is a consistency check between two instruments with shared processing, not a measure of absolute accuracy. It is described in Sources and not drawn here.'],
  ['Rights', 'Each NOAA file states: “These data may be redistributed and used without restriction.” Display, readouts and tables by Mother Earth; no NOAA endorsement implied.'],
  ['References', 'Woods et al. (2024), GOES-R Series X-Ray Sensor (XRS): 1. Design and Pre-Flight Calibration, doi:10.1029/2024JA032925; Machol et al. (2026), 2. On-Orbit Measurements and Calibrations, doi:10.1029/2026JA035181.']];

const S = { state: 'idle', why: '', gen: 0, ctl: null, D: null, sel: 124, marks: [], retries: 0 };
window.__sgSolarState = Object.freeze({ get state() { return S.state; }, get why() { return S.why; }, get gen() { return S.gen; },
  get sel() { return S.sel; }, get marks() { return S.marks.map(m => m.key); }, get retries() { return S.retries; } });

const btn = $('sx-open'), status = $('sx-status'), view = $('sx-view');
const LS = new Set(), snap = () => { const r = S.state === 'ready', F = Object.freeze; return F({ generation: S.gen, state: S.state, sel: r ? S.sel : null,
  minute_start_utc: r ? new Date(T0 + S.sel * 6e4).toISOString() : null, n: r ? N : 0, source: r ? F({ id: CARD[0][1], sha256: PINS.data[2] }) : null }); };
const notify = t => { const n = snap(); LS.forEach(f => { try { f(t, n); } catch (e) {} }); }; 
const p2 = n => String(n).padStart(2, '0');
const hm = (i, off = 0) => { const d = new Date(T0 + i * 60000 + off * 3600000); return `${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}`; };
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const sup = n => String(n).split('').map(c => SUP[c]).join('');
const sci = v => { const [m, e] = v.toExponential(3).split('e'); return `${m} × 10${sup(+e)}`; };   // display only: 4 significant figures, always marked ≈
const hex = async buf => [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map(b => b.toString(16).padStart(2, '0')).join('');

// ---------- quality states (bits as the file's flag_masks; anything else is unknown)
function flagState(f) {
  if (f === 255 || (f & ~7)) return 'unknown';
  if (f & 1) return 'eclipse'; if (f & 2) return 'bad'; if (f & 4) return 'interp'; return 'good';
}
function valState(v) { return v === -9999 ? 'fill' : v <= 1e-9 ? 'floor' : 'ok'; }
const drawable = (ch, i) => { const C = S.D.channels[ch], f = flagState(C.flag[i]), v = valState(C.flux[i]); return (f === 'good' || f === 'interp') && v === 'ok'; };
const FLAG_TEXT = { good: 'good', interp: 'interpolated by NOAA', eclipse: 'flagged eclipse (gap)', bad: 'flagged bad (gap)', unknown: 'quality unknown (gap)' };
function exclText(m) {
  if (m === 0) return ''; if (m === 65535) return 'dropped seconds: flags unknown';
  const n = Object.entries(S.D.flag_meanings.excluded_bits).filter(([b]) => m & +b).map(([, x]) => x.replace(/_/g, ' '));
  return `dropped seconds carried: ${n.join(', ')}`;
}
function chanQual(ch, i) {
  const C = S.D.channels[ch], f = flagState(C.flag[i]), v = valState(C.flux[i]), num = C.num[i];
  const parts = [v === 'fill' ? 'no value (fill)' : v === 'floor' ? 'at the 10⁻⁹ floor (not a measurement)' : FLAG_TEXT[f]];
  parts.push(num === 255 ? 'seconds used unknown' : `${num} of 60 s used`); const x = exclText(C.excluded_mask[i]); if (x) parts.push(x);
  return parts.join(', ');
}
function ecfText(v) {
  if (v === 65535) return 'electron correction: unknown'; const t = [];
  t.push(v & 1 ? 'electron correction invalid' : (v & 6) === 2 ? 'electron correction interpolated' : (v & 6) === 4 ? 'electron correction decaying' : 'electron correction valid');
  if (v & 8) t.push('XRS-A electron contamination over 50 % of the signal'); if (v & 16) t.push('XRS-B electron contamination over 50 % of the signal');
  return t.join('; ');
}
function senText(v) {
  if (!v) return 'sensors: unknown';
  const a = { 1: 'A1', 2: 'A2', 3: 'A1+A2' }[v & 3] || '?', b = { 4: 'B1', 8: 'B2', 12: 'B1+B2' }[v & 12] || '?';
  return `sensors ${a}, ${b}`;
}

// ---------- schema (R2: every field the panel uses, before anything is shown)
function checkData(D) {
  const ints = (a, lo, hi) => Array.isArray(a) && a.length === N && a.every(x => Number.isInteger(x) && x >= lo && x <= hi);
  const ch = c => { const C = D.channels && D.channels[c]; return C && Array.isArray(C.flux) && C.flux.length === N && C.flux.every(v => Number.isFinite(v) && (v > 0 || v === -9999))
    && ints(C.flag, 0, 255) && ints(C.num, 0, 255) && ints(C.excluded_mask, 0, 65535); };
  const ok = D && D.schema === 'me-signals-solar-xrs-1' && D.source && D.source.spacecraft === 'GOES-18' && D.source.data_version === '2-2-2'
    && D.time && D.time.t0 === '2025-11-11T08:00:00Z' && D.time.step_s === 60 && D.time.n === N && D.units === 'W m-2'
    && ch('a') && ch('b') && Array.isArray(D.channels.b.b_level) && D.channels.b.b_level.length === N && D.channels.b.b_level.every(s => typeof s === 'string' && LEVEL_RE.test(s))
    && D.shared && ints(D.shared.electron_correction_flag, 0, 65535) && ints(D.shared.xrs_primary_chan, 0, 255)
    && D.flag_meanings && D.flag_meanings.excluded_bits && Object.keys(D.flag_meanings.excluded_bits).length === 10
    && Array.isArray(D.events) && D.events.length >= 1 && D.events.every(e => e && STATUSES.includes(e.status) && /^(0[89]|1[01]):[0-5]\d$/.test(e.t)
      && Number.isInteger(e.flare_id) && e.spacecraft === 'GOES-18' && (e.status === 'EVENT_PEAK' ? CLASS_RE.test(e.class || '') : e.class === null));
  if (!ok) throw new Error('the data file does not have the expected shape');
  const marks = markersOf(D); if (marks.length !== 5) throw new Error('the flare list does not give the expected five markers');
  return marks;
}
const idxOf = t => (+t.slice(0, 2) - 8) * 60 + +t.slice(3);
const rank = c => 'ABCMX'.indexOf(c[0]) * 1000 + parseFloat(c.slice(1));
function markersOf(D) {   // the largest flare: start, peak, end; every other flare: its peak only (Chad's D2; five markers here)
  const peaks = D.events.filter(e => e.status === 'EVENT_PEAK'); if (!peaks.length) return [];
  const top = peaks.reduce((a, e) => rank(e.class) > rank(a.class) ? e : a);
  return D.events.filter(e => e.status === 'EVENT_PEAK' || (e.flare_id === top.flare_id && (e.status === 'EVENT_START' || e.status === 'EVENT_END')))
    .map(e => ({ i: idxOf(e.t), kind: e.status, main: e.flare_id === top.flare_id, cls: e.class || top.class, key: `${e.status === 'EVENT_PEAK' ? e.class : top.class} ${e.status.slice(6).toLowerCase()} ${e.t}` }));
}

// ---------- styles (shipped with the module)
if (!$('sx-style')) { const st = document.createElement('style'); st.id = 'sx-style'; st.textContent = `
#solar .sx-box{position:relative;border:1px solid var(--line);background:#05070b;height:340px;min-width:0}
#solar .sx-box svg{position:absolute;inset:0;width:100%;height:100%;display:block}
#solar .sx-box svg:focus-visible{outline:2px solid var(--accent)}
#solar .sx-box text{font:11px var(--mono,monospace);fill:#aab2bd}
#solar .sx-read{font-size:14px;margin:8px 0;padding:6px 10px;border:1px solid var(--line);background:var(--card)}
#solar .sx-key{font-size:13px;color:var(--dim)}#solar .sx-chip{display:inline-block;width:18px;height:0;border-top:3px solid;margin:0 5px 3px 10px;vertical-align:middle}
#solar .sx-chip.d{border-top-style:dashed}#solar .sx-tbl{max-height:340px;overflow:auto}`; document.head.appendChild(st); }

// ---------- lifecycle
function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }
function clearView() { view.hidden = true; view.inert = false; view.style.visibility = ''; view.innerHTML = ''; S.D = null; S.marks = []; }
function fail(gen, why) {
  if (gen !== S.gen) return;
  retire(); clearView(); S.state = 'failed'; S.why = why;
  status.textContent = `Couldn’t load the X-ray record (${why}). Nothing is shown.`;
  btn.hidden = false; btn.disabled = false; btn.textContent = 'Try again'; notify('failed');
}
async function readCapped(r, cap) {
  const big = () => new Error('stopped reading the data file: larger than expected');
  const n = +r.headers.get('content-length'); if (n > cap) { try { await r.body.cancel(); } catch (e) { /* ignore */ } throw big(); }
  if (!r.body || !r.body.getReader) { const b = await r.arrayBuffer(); if (b.byteLength > cap) throw big(); return b; }
  const rd = r.body.getReader(), parts = []; let tot = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; tot += value.byteLength;
    if (tot > cap) { try { await rd.cancel(); } catch (e) { /* ignore */ } throw big(); } parts.push(value); }
  const out = new Uint8Array(tot); let o = 0; for (const v of parts) { out.set(v, o); o += v.byteLength; } return out.buffer;
}
async function open(t0) {
  retire(); clearView();
  const gen = S.gen, ctl = new AbortController(); S.ctl = ctl; S.state = 'loading'; S.why = ''; S.retries = 0;
  btn.disabled = true; status.textContent = 'Loading the X-ray record (one file, about 16 KB)…'; notify('cleared');
  const LATE = 'it took longer than 20 seconds', left = () => DEADLINE_MS - (performance.now() - t0);
  const timer = setTimeout(() => fail(gen, LATE), Math.max(0, left()));
  const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;
  try {
    const get = async () => { const r = await fetch(DIR + PINS.data[0], { signal: ctl.signal, cache: 'no-cache' }); if (!r.ok) throw new Error(`data file: HTTP ${r.status}`);
      return readCapped(r, Math.floor(PINS.data[1] * 1.25)); };
    let buf;
    try { buf = await get(); } catch (e) {   // one retry, on a network failure only (never on HTTP, size, hash or schema)
      if (!(e instanceof TypeError) || !alive() || left() < 0) throw e; S.retries = 1; buf = await get(); }
    if (!alive()) return;
    if (await hex(buf) !== PINS.data[2]) throw new Error('the data file does not match its fingerprint');
    if (!alive()) return;
    const tp = performance.now(), D = JSON.parse(new TextDecoder().decode(buf)), marks = checkData(D);
    S.D = D; S.marks = marks; S.sel = marks.find(m => m.main && m.kind === 'EVENT_PEAK').i;
    try { view.style.visibility = 'hidden'; view.inert = true; view.hidden = false; build(); draw(); } catch (e) { throw new Error('the observation could not be shown'); }
    if (!alive()) return;
    if (performance.now() - tp > PREP_MS) throw new Error('preparing it took longer than 10 seconds');
    if (left() < 0) throw new Error(LATE);
    clearTimeout(timer); S.ctl = null; S.state = 'ready';
    view.style.visibility = ''; view.inert = false; btn.hidden = true;   // commit
    status.textContent = 'Loaded: four hours of GOES-18 X-ray measurements around the X5.1 flare of 11 November 2025.'; notify('ready');
  } catch (e) {
    clearTimeout(timer);
    if (!alive()) return;
    fail(gen, e.name === 'AbortError' ? 'the request was cancelled' : (e.message || 'the observation could not be shown'));
  }
}

// ---------- view
function build() {
  const D = S.D;
  view.innerHTML = `
<div class="sg-fig"><p class="sg-figh">X-ray irradiance received at GOES-18, 11 Nov 2025, 08:00–12:00 UTC (one value per minute; logarithmic scale)</p>
<p class="sx-key"><span class="sx-chip" style="border-color:${COL.b}"></span>${BANDS.b} <span class="sx-chip" style="border-color:${COL.a}"></span>${BANDS.a} <span class="sx-chip d" style="border-color:#aab2bd"></span>interpolated by NOAA · gaps are not joined</p>
<div class="sx-box" id="sx-box"><svg id="sx-svg" tabindex="0" role="application" aria-label="X-ray chart: left and right arrows move the selected minute; Page Up and Page Down ten minutes; Home and End the first and last minute." aria-describedby="sx-read"></svg></div>
<p class="sx-read" id="sx-read" aria-live="polite"></p>
<p class="dim">The letters on the right are NOAA’s flare classes. They apply to XRS-B (0.1–0.8 nm) only, never to XRS-A. Each minute’s “XRS-B level” uses the same scale; it is not a separate flare. Flare lines are from NOAA’s flare-detection algorithm: start, peak and end of the X5.1 flare, and the peaks of the M1.4 and C6.8 flares before it.</p></div>
<details class="sg-tablebox"><summary>Table: NOAA’s flare list for these four hours (${D.events.length} rows)</summary><div class="sx-tbl"><table class="sg-table" id="sx-etable">
<caption>GOES-18 flare summary rows, as NOAA gives them (classes and times verbatim)</caption>
<thead><tr><th scope="col">Time (UTC)</th><th scope="col">NOAA status</th><th scope="col">Flare</th><th scope="col">Class</th><th scope="col">XRS-B at that minute</th><th scope="col">Background</th></tr></thead><tbody id="sx-ebody"></tbody></table></div></details>
<details class="sg-tablebox"><summary>Table: every minute, both channels, with quality (240 rows)</summary><div class="sx-tbl"><table class="sg-table" id="sx-table">
<caption>One-minute values (≈ four significant figures shown; the file holds more), the XRS-B level, and NOAA’s quality fields</caption>
<thead><tr><th scope="col">Minute (UTC)</th><th scope="col">XRS-B (W m⁻²)</th><th scope="col">XRS-B level</th><th scope="col">XRS-A (W m⁻²)</th><th scope="col">Quality</th></tr></thead><tbody id="sx-tbody"></tbody></table></div></details>
<details class="sg-about"><summary>What this is, and what it isn’t</summary><ul>
<li><b>It is</b> four hours of X-ray irradiance measured by GOES-18 as the Sun produced an X5.1 flare, with NOAA’s own quality fields and flare list.</li>
<li><b>Integrated over the band</b>: each line is the total in its wavelength band, not a spectrum. The bands, as frequencies, are 3.75 × 10¹⁷–3.0 × 10¹⁸ Hz (XRS-B) and 7.5 × 10¹⁷–6.0 × 10¹⁸ Hz (XRS-A).</li>
<li><b>Received at the spacecraft</b>, not normalised to 1 AU. XRS-A (0.05–0.4 nm) is not comparable to pre-2017 GOES values without adjustment (GOES-R XRS-A reads about 1.41 times GOES-15’s); NOAA reports no such discrepancy for XRS-B.</li>
<li><b>Quality</b>: NOAA flags all 480 values here good. A good flag is NOAA’s processing status, not proof of perfect accuracy. Electron contamination has been estimated and removed; there is no dark-radiation correction for proton contamination during solar energetic particle events. Minutes where a second or more was dropped (for example a particle spike) are kept, and the readout says so.</li>
<li><b>Not live</b>: a fixed historical replay, 11 November 2025. Today’s values differ, and NOAA’s real-time values are a different (operational) product.</li></ul>
<dl class="sg-card">${CARD.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></details>`;
  $('sx-svg').addEventListener('keydown', onKey); $('sx-svg').addEventListener('pointerdown', onPointer);
  fillTables();
}
const ESC = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
function fillTables() {
  const D = S.D, num = v => v === null ? '—' : sci(v);
  $('sx-ebody').innerHTML = D.events.map(e => `<tr><td>${e.t}</td><td>${ESC(e.status)}</td><td>${e.flare_id}</td><td>${e.class ? ESC(e.class) : ''}</td><td>≈ ${num(e.xrsb_flux)}</td><td>${e.background_flux === null ? 'not given' : '≈ ' + num(e.background_flux)}</td></tr>`).join('');
  const rows = []; for (let i = 0; i < N; i++) { const b = D.channels.b.flux[i], a = D.channels.a.flux[i];
    rows.push(`<tr><td>${hm(i)}</td><td>${valState(b) === 'ok' ? '≈ ' + sci(b) : '—'}</td><td>${D.channels.b.b_level[i]}</td><td>${valState(a) === 'ok' ? '≈ ' + sci(a) : '—'}</td><td>B: ${chanQual('b', i)}; A: ${chanQual('a', i)}; ${ecfText(D.shared.electron_correction_flag[i])}; ${senText(D.shared.xrs_primary_chan[i])}</td></tr>`); }
  $('sx-tbody').innerHTML = rows.join('');
}
function geom() { const b = $('sx-box'), w = Math.max(280, Math.round(b.clientWidth)), h = Math.round(b.clientHeight) || 340;
  const L = 58, R = w < 480 ? 30 : 40, T = 34, B = 26; return { w, h, L, R, T, B, pw: w - L - R, ph: h - T - B }; }
const X = (g, i) => g.L + (i / (N - 1)) * g.pw;
const Y = (g, v) => g.T + (HI - Math.log10(v)) / (HI - LO) * g.ph;
function draw() {
  if (!S.D || !$('sx-svg')) return;
  const g = geom(), svg = $('sx-svg'), D = S.D, out = [];
  svg.setAttribute('viewBox', `0 0 ${g.w} ${g.h}`);
  for (let e = LO; e <= HI; e++) { const y = Y(g, 10 ** e).toFixed(1);
    out.push(`<line x1="${g.L}" x2="${g.w - g.R}" y1="${y}" y2="${y}" stroke="#1d2531"/><text x="${g.L - 6}" y="${+y + 4}" text-anchor="end">10${sup(e)}</text>`); }
  out.push(`<text x="${g.L - 6}" y="${g.h - 8}" text-anchor="end">W m⁻²</text>`);
  for (let e = -8; e <= -4; e++) { const y = (Y(g, 10 ** e) + Y(g, 10 ** (e + 1))) / 2, L = 'ABCMX'[e + 8];
    out.push(`<text x="${g.w - g.R + 14}" y="${y + 4}" text-anchor="middle" fill="${COL.b}" style="fill:${COL.b}">${L}</text>`);
    out.push(`<line x1="${g.w - g.R + 4}" x2="${g.w - g.R + 24}" y1="${Y(g, 10 ** e)}" y2="${Y(g, 10 ** e)}" stroke="${COL.b}" stroke-opacity=".5"/>`); }
  out.push(`<text x="${g.w - 2}" y="${g.T - 20}" text-anchor="end" style="fill:${COL.b}">XRS-B class</text>`);
  for (let k = 0; k <= 8; k++) { const i = Math.min(N - 1, k * 30), x = X(g, k * 30 > N - 1 ? N - 1 : i);
    if (g.w < 480 && k % 2) continue;
    out.push(`<line x1="${x}" x2="${x}" y1="${g.T}" y2="${g.T + g.ph}" stroke="#141a23"/><text x="${k === 8 ? X(g, N - 1) : x}" y="${g.h - 8}" text-anchor="${k === 0 ? 'start' : k === 8 ? 'end' : 'middle'}">${k === 8 ? '11:59' : hm(i)}</text>`); }
  for (const m of S.marks) { const x = X(g, m.i).toFixed(1), top = m.kind === 'EVENT_PEAK' ? 1 : 0;   // peaks on the upper row, start/end below
    const lab = m.kind === 'EVENT_PEAK' ? (g.w < 600 && !m.main ? m.cls : `${m.cls} peak`) : m.kind === 'EVENT_START' ? 'start' : 'end';
    out.push(`<line class="sx-mark" data-key="${ESC(m.key)}" x1="${x}" x2="${x}" y1="${g.T}" y2="${g.T + g.ph}" stroke="#e8e8e8" stroke-opacity="${m.kind === 'EVENT_PEAK' ? .8 : .5}" ${m.kind === 'EVENT_PEAK' ? '' : 'stroke-dasharray="4 4"'}/>`);
    const anchor = m.kind === 'EVENT_START' ? 'end' : m.kind === 'EVENT_END' ? 'start' : 'middle', dx = m.kind === 'EVENT_START' ? -3 : m.kind === 'EVENT_END' ? 3 : 0;
    out.push(`<text x="${+x + dx}" y="${g.T - 6 - top * 12}" text-anchor="${anchor}" style="fill:#e8e8e8">${ESC(lab)}</text>`); }
  for (const ch of ['a', 'b']) {   // solid between two good minutes; dashed if either is interpolated; nothing across a gap
    const C = D.channels[ch]; let solid = '', dash = '';
    for (let i = 0; i < N - 1; i++) { if (!drawable(ch, i) || !drawable(ch, i + 1)) continue;
      const seg = `M${X(g, i).toFixed(1)},${Y(g, C.flux[i]).toFixed(1)}L${X(g, i + 1).toFixed(1)},${Y(g, C.flux[i + 1]).toFixed(1)}`;
      if (flagState(C.flag[i]) === 'interp' || flagState(C.flag[i + 1]) === 'interp') dash += seg; else solid += seg; }
    for (let i = 0; i < N; i++) { const f = flagState(C.flag[i]), v = valState(C.flux[i]);   // isolated good points and floor ticks
      if (drawable(ch, i) && !(i && drawable(ch, i - 1)) && !(i < N - 1 && drawable(ch, i + 1))) out.push(`<circle cx="${X(g, i)}" cy="${Y(g, C.flux[i])}" r="1.6" fill="${COL[ch]}"/>`);
      if (v === 'floor' && (f === 'good' || f === 'interp')) out.push(`<line class="sx-floor" x1="${X(g, i)}" x2="${X(g, i)}" y1="${g.T + g.ph - 6}" y2="${g.T + g.ph}" stroke="${COL[ch]}"/>`); }
    out.push(`<path class="sx-line" data-ch="${ch}" d="${solid}" fill="none" stroke="${COL[ch]}" stroke-width="1.6"/><path class="sx-dash" data-ch="${ch}" d="${dash}" fill="none" stroke="${COL[ch]}" stroke-width="1.6" stroke-dasharray="5 4"/>`); }
  out.push(`<line id="sx-cur" stroke="#ff5ea8" stroke-width="1.5" y1="${g.T}" y2="${g.T + g.ph}"/>`);
  svg.innerHTML = out.join(''); S.g = g; read();
}
function read() {
  const i = S.sel, D = S.D, g = S.g, c = $('sx-cur'); if (c) { c.setAttribute('x1', X(g, i)); c.setAttribute('x2', X(g, i)); }
  const v = (ch, nm) => { const x = D.channels[ch].flux[i]; return valState(x) === 'ok' ? `${nm} ≈ ${sci(x)} W m⁻²` : `${nm}: no measurement shown`; };
  const ev = D.events.filter(e => idxOf(e.t) === i).map(e => `NOAA flare list: ${e.status.replace('EVENT_', 'flare ').replace('POST_EVENT', 'after-flare record').toLowerCase()}${e.class ? ' ' + e.class : ''}`);
  $('sx-read').textContent = `Minute starting ${hm(i)} UTC (${hm(i, 2)} SAST) · ${v('b', 'XRS-B')} · XRS-B level ${D.channels.b.b_level[i]} · ${v('a', 'XRS-A')} · `
    + `XRS-B quality: ${chanQual('b', i)} · XRS-A quality: ${chanQual('a', i)} · ${ecfText(D.shared.electron_correction_flag[i])} · ${senText(D.shared.xrs_primary_chan[i])}${ev.length ? ' · ' + ev.join('; ') : ''}`;
}
function select(i) { S.sel = Math.max(0, Math.min(N - 1, i)); read(); notify('selection'); }
function onKey(ev) {
  const to = { ArrowRight: 1, ArrowLeft: -1, PageUp: 10, PageDown: -10 }[ev.key];
  if (to !== undefined) { ev.preventDefault(); select(S.sel + to); } else if (ev.key === 'Home') { ev.preventDefault(); select(0); } else if (ev.key === 'End') { ev.preventDefault(); select(N - 1); }
}
function onPointer(ev) {
  const b = $('sx-svg').getBoundingClientRect(), g = S.g, x = (ev.clientX - b.left) / b.width * g.w;
  select(Math.round((x - g.L) / g.pw * (N - 1))); $('sx-svg').focus();
}
addEventListener('pagehide', () => {   // leave nothing that looks ready: release everything, offer a working Open again
  if (S.state === 'idle') return;
  retire(); clearView(); S.state = 'idle'; S.why = '';
  btn.hidden = false; btn.disabled = false; btn.textContent = 'Show the X-ray record again';
  status.textContent = 'Released when you left the page. Nothing is loaded; open it again to reload.'; notify('cleared');
});
let rz = 0; if (window.ResizeObserver) new ResizeObserver(() => { if (rz || !S.D) return; rz = requestAnimationFrame(() => { rz = 0; if (S.D) { try { draw(); } catch (e) { fail(S.gen, 'the observation could not be shown'); } } }); }).observe(view);

window.__sgSolar = Object.freeze({ open: t0 => { open(typeof t0 === 'number' ? t0 : performance.now()); } });
window.__solarBridge = Object.freeze({ snapshot: snap, on(f) { LS.add(f); return snap(); }, off(f) { LS.delete(f); } }); document.dispatchEvent(new Event('sx-bridge'));
})();
