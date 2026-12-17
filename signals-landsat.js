/* Mother Earth · Signals §1 Electromagnetic frequencies: one Landsat 9 overpass of Cape Town in four views (branch preview).
 * Loaded on Open only (pinned SRI). Assessment rev 2.3 (GPT R1-R4 closed, R5 answered); Chad's decisions and build go, 3 Dec 2026:
 * D1-D9, D11 Mark; caps module 30,000 B, first open 300,000 B. Lifecycle as sections 6 and 10: nothing fetched before Open; one
 * generation; a 20 s deadline; bodies capped at 1.25 x their pinned size; every file sha256-checked before use; abort on leave;
 * stale results rejected; one retry on a network failure only. Composition (8.6): reasons underlay, then the view picture
 * (excluded cells transparent), then the high-aerosol overlay drawn only over opaque optical pixels (source-atop); never on thermal.
 * An optical view is shown only when its picture and the aerosol overlay are both loaded, checked and decoded.
 * C7 bridge (assessment C7 rev 2.3 §7.1): a read-only 'sg:landsat' event on document carrying a frozen snapshot
 * {gen, state, view, vstate, sel, released}, sent on open, after each committed render, place selection, failure and pagehide;
 * the latest snapshot is kept as __sgLandsatState.snapshot. Nothing outside this module writes its state. */
(() => {
'use strict';
if (window.__sgLandsat) return;   // a second evaluation (a script re-requested after a cancel) adds nothing (tiles host)
const $ = id => document.getElementById(id);
/* BEGIN BUILDER DATA */
const PINS = {"a":{"natural-60m.webp":["natural-60m.webp",220860,"364bca11883aa46c4d9e424ac1bba2c7a5072397e4836030c8531f3e2b45373b"],"nir-60m.webp":["nir-60m.webp",204140,"f590d4a9956af053f44612b3ce1d676c4ea1cfad77c2fe0a14e9bae75f08a8db"],"swir-60m.webp":["swir-60m.webp",231258,"b265994fa61a88405092026f79d768d245b859d024308de1532c364b6d9df9b7"],"thermal-60m.webp":["thermal-60m.webp",80406,"f84077bbd13181553b6c68237d407bd5e3eac44d4aebf97c034aaa478009f3af"],"reasons-60m.png":["reasons-60m.png",8234,"a964119733fb52caddf98e2e169c1020069c81eaff4f45b6fc88eef24080ab7f"],"aerosol-high-60m.png":["aerosol-high-60m.png",20578,"748c132c59464ba36a546805605258cf38dd5b1f95e16db7267c231e45b3481c"],"places.json":["places.json",4489,"6575c8b74f70073659bb2eca46d08014edb85d39a051693994d94c9918d1b8ab"]},"cb":["#00224e","#1a386f","#434e6c","#61656f","#7d7c78","#9a9376","#bbad6d","#ddc858","#fee838"],"ex":{"natural":17975,"nir":17948,"swir":17991,"thermal":17938},"hc":58996};
/* END BUILDER DATA */
const DIR = 'assets/signals/landsat/', DEADLINE_MS = 20000, CW = 826, CH = 1138, CELLS = CW * CH;
const VIEWS = {
  natural: { label: 'Natural colour', file: 'natural-60m.webp', optical: true, kind: 'Reflected sunlight',
    bands: 'Red = band 4 (0.64–0.67 µm, about 461 THz), green = band 3 (0.53–0.59 µm, about 535 THz), blue = band 2 (0.45–0.51 µm, about 625 THz).',
    stretch: 'Fixed stretch: surface reflectance 0 to 0.30. Values outside it are clipped in the picture only.' },
  nir: { label: 'Near infrared', file: 'nir-60m.webp', optical: true, kind: 'Reflected sunlight',
    bands: 'Red = band 5, near infrared (0.85–0.88 µm, about 349 THz), green = band 4 (red), blue = band 3 (green). Healthy vegetation reflects strongly in band 5, so it shows red.',
    stretch: 'Fixed stretch: surface reflectance 0 to 0.45. Values outside it are clipped in the picture only.' },
  swir: { label: 'Shortwave infrared', file: 'swir-60m.webp', optical: true, kind: 'Reflected sunlight',
    bands: 'Red = band 7 (2.11–2.29 µm, about 136 THz), green = band 6 (1.57–1.65 µm, about 187 THz), blue = band 4 (red).',
    stretch: 'Fixed stretch: surface reflectance 0 to 0.45. Values outside it are clipped in the picture only.' },
  thermal: { label: 'Thermal: surface temperature', file: 'thermal-60m.webp', optical: false, kind: 'Emitted heat',
    bands: 'Band 10, thermal infrared (10.6–11.19 µm, about 27.5 THz), measured at 100 m and delivered by USGS resampled to 30 m; shown here at 60 m. Neither grid adds independent thermal detail.',
    stretch: 'Fixed colour scale 280–335 K (6.9–61.9 °C). The temperature of the surface skin retrieved by USGS, not air temperature.' } };
const REASONS = [[1, 'missing data', '#ff00ff'], [2, 'cloud, dilated cloud or cirrus', '#ffffff'], [3, 'cloud shadow', '#5a5a5a'], [4, 'snow', '#00c8ff'], [5, 'saturated', '#ff8c00'], [6, 'terrain occlusion', '#a0a0a0']];
const YEL = [255, 230, 0], TINT = 115, AERO_LEGEND = 'Yellow hatching: USGS rates aerosol “high” here and cautions against using these reflectance values for analysis.';
const CARD = [
  ['Observation', 'sig-1-landsat9-c2l2-175084-20251125T083558Z, four views of one overpass'],
  ['Instrument', 'Landsat 9: the Operational Land Imager 2 (bands 2–7, reflected sunlight, 30 m) and the Thermal Infrared Sensor 2 (band 10, emitted heat, 100 m), on one spacecraft at one moment. Bands sample narrow ranges with gaps between them; nothing is observed in the gaps, so there is no wavelength slider.'],
  ['Data', 'USGS Landsat Collection 2 Level-2 Science Product LC09_L2SP_175084_20251125_20251126_02_T1 (Tier 1): surface reflectance (LaSRC 1.6.0 as stated in the product), surface temperature (st_1.5.0) with its estimated uncertainty, and the quality bands QA_PIXEL, QA_RADSAT and SR_QA_AEROSOL. Each file checked against USGS’s published SHA-512. Retrieved 3 Dec 2026.'],
  ['Time', '25 November 2025, scene centre 08:35:58 UTC (10:35:58 SAST). Historical, one overpass: all four views are the same moment. Not live.'],
  ['Area and grid', 'Native map grid UTM zone 34 S (EPSG:32634), grid north about 1.4° from true north; 49.6 × 68.3 km, edges x 250035–299595 m, y −3807585 to −3739305 m. Each picture cell is 60 m (2 × 2 of the 30 m product pixels), placed exactly on those edges.'],
  ['Quality', 'Excluded and shown by reason (conservatively: a 60 m cell is excluded if any of its four pixels is): missing data per band, cloud, dilated cloud, cirrus, cloud shadow, snow, terrain occlusion, and saturation in the bands that view uses. USGS notes its cloud and shadow flags can be wrong; many flags here lie along the shoreline. High-aerosol areas are kept and marked in the three reflected-light views.'],
  ['Caveats', 'Surface reflectance: corrections from band 2 should not be used for analysis (USGS); negative values over water are correction artefacts, not negative reflection; coastal areas next to large water and high aerosol can degrade the correction. Surface temperature: blocky over small targets, can be wrong where vegetation changed since 2000–2008, less reliable near clouds; ± values are USGS’s estimated uncertainty, not a proven error bound.'],
  ['Rights', 'Landsat data courtesy of the U.S. Geological Survey; no restrictions on use (dataset DOI 10.5066/P9OGBGM6). Pictures, readouts and tables by Mother Earth; no USGS endorsement implied.']];

const LATE = 'it took longer than 20 seconds';
const S = { state: 'idle', why: '', gen: 0, ctl: null, view: 'natural', vstate: 'idle', vwhy: '', ov: 'idle', ovWhy: '', un: 'idle', overlayOn: true,
  sel: -1, P: null, bmp: {}, fly: {}, ctl2: null, ovCanvas: null, underBmp: null, mark: null, retries: 0, bytes: {}, on: false, snap: null, paused: false };
const emit = (released = false) => { S.snap = Object.freeze({ gen: S.gen, state: S.state, view: S.view, vstate: S.vstate, sel: S.sel, released });
  document.dispatchEvent(new CustomEvent('sg:landsat', { detail: S.snap })); };
window.__sgLandsatState = Object.freeze({ get state() { return S.state; }, get why() { return S.why; }, get view() { return S.view; }, get vstate() { return S.vstate; },
  get vwhy() { return S.vwhy; }, get ov() { return S.ov; }, get ovWhy() { return S.ovWhy; }, get un() { return S.un; }, get overlayOn() { return S.overlayOn; },
  get sel() { return S.sel; }, get snapshot() { return S.snap; }, get mark() { return S.mark && S.mark.slice(); }, get gen() { return S.gen; }, get retries() { return S.retries; }, get bytes() { return Object.assign({}, S.bytes); },
  get paused() { return S.paused; }, get flying() { return Object.keys(S.fly); } });

const btn = $('em-open'), status = $('em-status'), root = $('em-view');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hex = async buf => [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map(b => b.toString(16).padStart(2, '0')).join('');
const num = (v, d) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(d);

async function readCapped(r, cap, name) {
  const big = () => new Error(`stopped reading ${name}: larger than expected`);
  const n = +r.headers.get('content-length'); if (n > cap) { try { await r.body.cancel(); } catch (e) { /* ignore */ } throw big(); }
  if (!r.body || !r.body.getReader) { const b = await r.arrayBuffer(); if (b.byteLength > cap) throw big(); return b; }
  const rd = r.body.getReader(), parts = []; let tot = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; tot += value.byteLength;
    if (tot > cap) { try { await rd.cancel(); } catch (e) { /* ignore */ } throw big(); } parts.push(value); }
  const out = new Uint8Array(tot); let o = 0; for (const v of parts) { out.set(v, o); o += v.byteLength; } return out.buffer;
}
// one pinned file: fetch, cap, retry once on a network failure only, sha256 check
async function getFile(name, signal) {
  const [f, size, sum] = PINS.a[name];
  const get = async () => { const r = await fetch(DIR + f, { signal, cache: 'no-cache' }); if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`); return readCapped(r, Math.floor(size * 1.25), name); };
  let buf;
  try { buf = await get(); } catch (e) { if (!(e instanceof TypeError) || signal.aborted) throw e; S.retries++; buf = await get(); }
  if (await hex(buf) !== sum) throw new Error(`${name} does not match its fingerprint`);
  S.bytes[name] = buf.byteLength; return buf;
}
async function decode(buf, type, what) {
  try { return await createImageBitmap(new Blob([buf], { type }), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); } catch (e) { throw new Error(`${what} could not be decoded${type === 'image/webp' ? ' (this browser may not show WebP pictures)' : ''}`); }
}
function overlayFrom(bmp) {   // 1-bit cells -> yellow tint (alpha 115) with a 2-in-6 diagonal hatch at full opacity
  const c = document.createElement('canvas'); c.width = CW; c.height = CH; const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(bmp, 0, 0); const im = x.getImageData(0, 0, CW, CH), d = im.data;
  for (let y = 0; y < CH; y++) for (let i = 0; i < CW; i++) { const k = (y * CW + i) * 4;
    if (d[k] > 127) { d[k] = YEL[0]; d[k + 1] = YEL[1]; d[k + 2] = YEL[2]; d[k + 3] = (i + y) % 6 < 2 ? 255 : TINT; } else d[k + 3] = 0; }
  x.putImageData(im, 0, 0); return c;
}

function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } if (S.ctl2) { S.ctl2.abort(); S.ctl2 = null; } }
function clearView() { S.on = false; root.hidden = true; root.inert = false; root.style.visibility = ''; root.innerHTML = '';
  for (const b of Object.values(S.bmp)) { try { b.close(); } catch (e) { /* ignore */ } }
  if (S.underBmp) { try { S.underBmp.close(); } catch (e) { /* ignore */ } }
  for (const f of Object.values(S.fly)) if (f && f.stop) f.stop();
  S.bmp = {}; S.fly = {}; S.P = null; S.ovCanvas = null; S.underBmp = null; S.mark = null; S.sel = -1; S.vstate = 'idle'; S.ov = 'idle'; S.un = 'idle'; S.ovWhy = ''; S.vwhy = ''; }
function fail(gen, why) {
  if (gen !== S.gen) return;
  retire(); clearView(); S.state = 'failed'; S.why = why;
  status.textContent = `Couldn’t load the band comparison (${why}). Nothing is shown.`;
  btn.hidden = false; btn.disabled = false; btn.textContent = 'Try again'; emit();
}

const CSS = `.em-sel{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.em-vb[aria-pressed=true]{outline:2px solid #ff5ea8}
.em-fig{position:relative;max-width:${CW}px}.em-fig canvas{display:block;width:100%;height:auto;image-rendering:pixelated}#em-mk{position:absolute;left:0;top:0}
#em-cv{background:#10161d}.em-leg p{margin:6px 0}.em-rs{display:flex;flex-wrap:wrap;gap:4px 14px;list-style:none;padding:0;margin:4px 0}
.em-sw{display:inline-block;width:12px;height:12px;border:1px solid #888;margin-right:5px;vertical-align:-1px}
.em-bar{display:block;height:12px;max-width:420px;border:1px solid #888}.em-cbl{display:flex;justify-content:space-between;max-width:420px;font-size:12px}
.em-tw{overflow-x:auto;margin-top:10px}.em-tab{border-collapse:collapse;font-size:13px}.em-tab th,.em-tab td{padding:3px 6px;border-bottom:1px solid #2a3440;text-align:left;vertical-align:top}
.em-tab tr.on{background:#2a1f2a}.em-caut .em-ae{color:#ffe600}.em-card dt{font-weight:600;margin-top:6px}.em-card dd{margin:0;overflow-wrap:anywhere}.em-sel-t,.em-leg p{overflow-wrap:anywhere}`;
function build() {
  if (!$('em-css')) { const st = document.createElement('style'); st.id = 'em-css'; st.textContent = CSS; document.head.appendChild(st); }
  const P = S.P, vb = Object.entries(VIEWS).map(([k, v]) => `<button type="button" class="em-vb" data-v="${k}" aria-pressed="false">${v.label}</button>`).join('');
  const rows = P.places.map((p, i) => {
    const r = p.refl, t = `${num(p.st_k - 273.15, 1)} ± ${num(p.st_qa_k, 1)} °C`;
    const fl = p.qa_flags.length ? p.qa_flags.join(', ') : 'none';
    const ae = `${p.aerosol_level}${p.optical_caution ? ` — ${p.optical_caution}` : ''}`;
    return `<tr data-i="${i}"${p.optical_caution ? ' class="em-caut"' : ''}><th scope="row"><button type="button" class="em-pl" data-i="${i}">${esc(p.place)}</button></th><td>${p.surface}</td>`
      + ['B2', 'B3', 'B4', 'B5', 'B6', 'B7'].map(b => `<td>${num(r[b], 4)}</td>`).join('') + `<td>${t}</td><td>${fl}</td><td class="em-ae">${esc(ae)}</td></tr>`; }).join('');
  const cb = PINS.cb.map((c, i) => `${c} ${(i / (PINS.cb.length - 1) * 100).toFixed(1)}%`).join(',');
  root.innerHTML = `<div class="em-sel" role="group" aria-label="View">${vb}</div>
<p class="em-vs" id="em-vs" role="status" aria-live="polite"></p>
<div class="em-fig" id="em-fig"><canvas id="em-cv" width="${CW}" height="${CH}" role="img"></canvas><canvas id="em-mk" width="${CW}" height="${CH}" aria-hidden="true"></canvas></div>
<div class="em-leg" id="em-leg">
 <p id="em-vtext"></p>
 <p id="em-cbar" hidden><span class="em-bar" style="background:linear-gradient(to right,${cb})"></span><span class="em-cbl"><span>280 K (6.9 °C)</span><span>307.5 K</span><span>335 K (61.9 °C)</span></span></p>
 <p id="em-aero"><label><input type="checkbox" id="em-ovt"${S.overlayOn ? ' checked' : ''}> Mark high-aerosol areas</label> — <span id="em-aerot"></span></p>
 <ul class="em-rs">${REASONS.map(([c, t, col]) => `<li><span class="em-sw" style="background:${col}"></span>${t}</li>`).join('')}</ul>
 <p id="em-ex"></p><p id="em-un"></p>
</div>
<div class="em-tw"><table class="em-tab"><caption>Values at eight places: one 30 m pixel each, 25 Nov 2025 08:36 UTC. Reflectance is unitless surface reflectance (band 2* — USGS advises against using band 2 for analysis). Choose a place to mark its pixel on the picture.</caption>
<thead><tr><th scope="col">Place</th><th scope="col">Surface</th><th scope="col">B2* blue</th><th scope="col">B3 green</th><th scope="col">B4 red</th><th scope="col">B5 NIR</th><th scope="col">B6 SWIR 1</th><th scope="col">B7 SWIR 2</th><th scope="col">Surface temperature ± USGS estimated uncertainty</th><th scope="col">Quality flags</th><th scope="col">Aerosol (USGS level)</th></tr></thead><tbody>${rows}</tbody></table></div>
<p class="em-sel-t" id="em-selt" aria-live="polite"></p>
<dl class="em-card">${CARD.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;
  for (const b of root.querySelectorAll('.em-vb')) b.addEventListener('click', () => show(b.dataset.v));
  for (const b of root.querySelectorAll('.em-pl')) b.addEventListener('click', () => select(+b.dataset.i));
  $('em-ovt').addEventListener('change', e => { S.overlayOn = e.target.checked; paint(); });
}

function legend() {
  const v = VIEWS[S.view], ex = PINS.ex[S.view];
  for (const b of root.querySelectorAll('.em-vb')) b.setAttribute('aria-pressed', String(b.dataset.v === S.view));
  $('em-vtext').textContent = `${v.label}. ${v.kind}. ${v.bands} ${v.stretch}`;
  const shown = S.vstate === 'ready';
  $('em-cbar').hidden = v.optical; $('em-aero').hidden = !v.optical; $('em-leg').hidden = !shown; // the legend describes a picture: none while loading, failed or withheld
  $('em-ovt').checked = S.overlayOn;   // the control always shows the state the picture is drawn from
  $('em-aerot').textContent = !v.optical ? '' : S.ov !== 'ok' ? '' : S.overlayOn ? AERO_LEGEND : 'High-aerosol marking hidden: those areas are not marked now.';
  $('em-ex').textContent = `${(ex / CELLS * 100).toFixed(2)} % of cells excluded in this view (${ex.toLocaleString('en-GB')} of ${CELLS.toLocaleString('en-GB')}); excluded areas show their reason underneath.`;
  $('em-un').textContent = S.un === 'failed' ? 'Quality reasons not loaded: excluded areas are shown without reasons.' : '';
  $('em-cv').setAttribute('aria-label', `${v.label} picture of Cape Town, Landsat 9, 25 November 2025 08:36 UTC. ${v.bands}`);
}
function render() {
  const v = VIEWS[S.view], cv = $('em-cv'), fig = $('em-fig'); if (!cv) return;
  const ready = S.bmp[S.view] && (!v.optical || S.ov === 'ok');
  if (!ready) {
    fig.hidden = true; S.vstate = S.bmp[S.view] === null ? 'failed' : v.optical && S.ov === 'failed' ? 'withheld' : 'loading';
    $('em-vs').textContent = S.vstate === 'failed' ? `This view couldn’t be loaded (${S.vwhy}). Choose another view or try again later.`
      : S.vstate === 'withheld' ? `Aerosol marking could not be loaded (${S.ovWhy}), so this view is withheld: areas USGS rates high-aerosol would appear unmarked. The table and the thermal view are still available.`
      : `Loading ${v.label.toLowerCase()}${v.optical ? ' and aerosol marking' : ''}…`;
    legend(); return;
  }
  fig.hidden = true; S.vstate = 'drawing';   // shown again only after a complete draw
  const x = cv.getContext('2d'); x.clearRect(0, 0, CW, CH);
  if (S.underBmp) x.drawImage(S.underBmp, 0, 0);
  const L = document.createElement('canvas'); L.width = CW; L.height = CH; const lx = L.getContext('2d');
  lx.drawImage(S.bmp[S.view], 0, 0);
  if (v.optical && S.overlayOn) { lx.globalCompositeOperation = 'source-atop'; lx.drawImage(S.ovCanvas, 0, 0); lx.globalCompositeOperation = 'source-over'; }
  x.drawImage(L, 0, 0);
  fig.hidden = false; S.vstate = 'ready'; $('em-vs').textContent = `Showing ${v.label.toLowerCase()}.`; legend(); drawMark();
}
// later draws (view loads, view switches, the aerosol toggle): a drawing failure fails this view only, never escapes
function paint() {
  try { render(); if (S.on) emit(); return; } catch (e) {
    const k = S.view, b = S.bmp[k]; if (b) { try { b.close(); } catch (e2) { /* ignore */ } }
    S.bmp[k] = null; S.vwhy = 'this view could not be drawn';
  }
  try { render(); } catch (e) { const f = $('em-fig'); if (f) f.hidden = true; S.vstate = 'failed'; }
  finally { if (S.on) emit(); }
}
function drawMark() {
  const m = $('em-mk'); if (!m) return; const x = m.getContext('2d'); x.clearRect(0, 0, CW, CH); S.mark = null;
  if (S.sel < 0) return; const p = S.P.places[S.sel], cx = (p.col + 0.5) / 2, cy = (p.row + 0.5) / 2;   // 30 m pixel centre in 60 m cell units
  S.mark = [cx, cy]; x.lineWidth = 2;
  for (const [col, r] of [['#000', 9], ['#ff5ea8', 7]]) { x.strokeStyle = col; x.beginPath(); x.arc(cx, cy, r, 0, 2 * Math.PI); x.stroke(); }
  x.fillStyle = '#ff5ea8'; x.fillRect(p.col / 2, p.row / 2, 0.5, 0.5);
}
function select(i) {
  S.sel = i; const p = S.P.places[i];
  for (const tr of root.querySelectorAll('tbody tr')) tr.classList.toggle('on', +tr.dataset.i === i);
  $('em-selt').textContent = `Marked: ${p.place}, the 30 m pixel at scene row ${p.scene_row}, column ${p.scene_col} (${Math.abs(p.lat).toFixed(4)}° S, ${p.lon.toFixed(4)}° E).${p.optical_caution ? ' Caution — ' + p.optical_caution + '.' : ''}`;
  drawMark(); if (S.on) emit();
}
// One view's picture: its own controller (also aborted with the panel's) and a 20 s deadline from t0. Expiry is final:
// the load is aborted and recorded as failed, and a late answer is closed, never adopted. Choosing the view again starts afresh.
async function loadView(k, gen, outer, t0) {
  if (S.bmp[k] || S.fly[k]) return;
  const vc = new AbortController(), stop = () => vc.abort(), tok = { stop };
  outer.addEventListener('abort', stop, { once: true });
  S.fly[k] = tok; delete S.bmp[k];
  const mine = () => gen === S.gen && S.fly[k] === tok && !vc.signal.aborted;
  const timer = setTimeout(() => {
    if (!mine()) return;
    delete S.fly[k]; vc.abort(); S.bmp[k] = null; S.vwhy = LATE;
    if (S.state === 'ready' && S.view === k) paint();
  }, Math.max(0, DEADLINE_MS - (performance.now() - t0)));
  try {
    const b = await decode(await getFile(VIEWS[k].file, vc.signal), 'image/webp', 'the picture');
    if (!mine()) { b.close(); return; }
    if (performance.now() - t0 > DEADLINE_MS) { b.close(); throw new Error(LATE); }
    S.bmp[k] = b;
  } catch (e) { if (!mine()) return; S.bmp[k] = null; S.vwhy = e.message || 'the picture could not be loaded'; }
  finally { clearTimeout(timer); outer.removeEventListener('abort', stop); if (S.fly[k] === tok) delete S.fly[k]; }
  if (gen === S.gen && S.state === 'ready' && S.view === k) {
    paint();
    // the deadline covers drawing too: if presenting crossed it (the timer could not run meanwhile), fail the view before it can stay revealed
    if (gen === S.gen && S.view === k && S.bmp[k] && performance.now() - t0 > DEADLINE_MS) {
      try { S.bmp[k].close(); } catch (e) { /* ignore */ } S.bmp[k] = null; S.vwhy = LATE; paint();
    }
  }
}
function show(k) {
  if (!VIEWS[k] || S.state !== 'ready') return; S.view = k;
  if (S.bmp[k] === null) delete S.bmp[k];
  paint(); if (!S.bmp[k] && !S.fly[k]) loadView(k, S.gen, S.ctl2.signal, performance.now()).catch(() => { /* contained inside */ });
}
async function open(t0) {
  retire(); clearView();
  const gen = S.gen, ctl = new AbortController(); S.ctl = ctl; S.state = 'loading'; S.why = ''; S.retries = 0; S.bytes = {}; S.view = 'natural'; S.overlayOn = true;
  btn.disabled = true; status.textContent = 'Loading the band comparison (four files, about 254 KB)…'; emit();
  const left = () => DEADLINE_MS - (performance.now() - t0);
  const timer = setTimeout(() => fail(gen, LATE), Math.max(0, left()));
  const alive = () => gen === S.gen && !ctl.signal.aborted;
  S.ov = 'pending'; S.un = 'pending';
  const ovP = getFile('aerosol-high-60m.png', ctl.signal).then(b => decode(b, 'image/png', 'the aerosol marking')).then(bm => { try { if (!alive()) return; S.ovCanvas = overlayFrom(bm); S.ov = 'ok'; } finally { bm.close(); } })
    .catch(e => { if (!alive()) return; S.ovCanvas = null; S.ov = 'failed'; S.ovWhy = e.message || 'the aerosol marking could not be prepared'; });
  const unP = getFile('reasons-60m.png', ctl.signal).then(b => decode(b, 'image/png', 'the quality reasons')).then(bm => { if (!alive()) { bm.close(); return; } S.underBmp = bm; S.un = 'ok'; },
    () => { if (!alive()) return; S.un = 'failed'; });
  const vP = loadView('natural', gen, ctl.signal, t0);
  try {
    const buf = await getFile('places.json', ctl.signal); if (!alive()) return;
    const P = JSON.parse(new TextDecoder().decode(buf));
    if (!P || !Array.isArray(P.places) || P.places.length !== 8 || P.places.some(p => !p.refl || typeof p.st_k !== 'number' || !('optical_caution' in p) || !('aerosol_level' in p)))
      throw new Error('the place table does not have the expected shape');
    await Promise.all([ovP, unP, vP]); if (!alive()) return;
    if (left() < 0) throw new Error(LATE);
    S.P = P; root.style.visibility = 'hidden'; root.inert = true; root.hidden = false;
    try { build(); S.state = 'ready'; render(); } catch (e) { S.state = 'loading'; throw new Error('the observation could not be shown'); }
    if (!alive()) return;
    if (left() < 0) { S.state = 'loading'; throw new Error(LATE); }   // preparation itself may cross the deadline while the timer cannot run
    clearTimeout(timer); S.ctl = null; S.ctl2 = new AbortController();
    root.style.visibility = ''; root.inert = false; btn.hidden = true; S.on = true;   // commit
    status.textContent = 'Loaded: one Landsat 9 overpass of Cape Town, 25 November 2025, in four views, with values at eight places.'; emit();
  } catch (e) {
    clearTimeout(timer); if (!alive()) return;
    fail(gen, e.name === 'AbortError' ? 'the request was cancelled' : (e.message || 'the observation could not be shown'));
  }
}
// Tiles-host lifecycle adapter (ported 17 Dec 2026 from the paused UW Stage 2.a proof; re-reviewed) (host calls only these; no synthetic lifecycle events). C7 follows the snapshot.
function releaseAll(msg) {
  if (S.state === 'idle') return;
  retire(); clearView(); S.state = 'idle'; S.why = '';
  btn.hidden = false; btn.disabled = false; btn.textContent = 'Show the band comparison again';
  status.textContent = msg || 'Released when you left the page. Nothing is loaded; open it again to reload.'; emit(true);
}
// pause (subject hidden): a load in progress is cancelled to a usable Open (snapshot idle, so C7 waits); on a ready panel
// only pending view pictures are cancelled; pictures, view, overlay and marked place stay; the snapshot does not change.
function pause() {
  S.paused = true;
  if (S.state === 'loading') { retire(); clearView(); S.state = 'idle'; S.why = '';
    btn.hidden = false; btn.disabled = false; btn.textContent = 'Show the band comparison (four files, about 254 KB)';
    status.textContent = 'Stopped when you left this subject. Nothing was loaded; open it again to load.'; emit(); return; }
  if (S.state === 'ready') for (const k of Object.keys(S.fly)) { const f = S.fly[k]; if (f && f.stop) f.stop(); }
}
// resume: a view whose picture was cancelled while hidden is requested again (a fresh 20 s deadline), never left loading
function resume() {
  S.paused = false;
  if (S.state === 'ready' && S.bmp[S.view] === undefined && !S.fly[S.view]) show(S.view);
}
addEventListener('pagehide', () => releaseAll());
window.__sgLandsat = Object.freeze({ open: t0 => { S.paused = false; open(typeof t0 === 'number' ? t0 : performance.now()); }, pause, resume, release: msg => releaseAll(msg) });
})();
