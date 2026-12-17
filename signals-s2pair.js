/* Mother Earth · Signals §1: Sentinel-2C beside Landsat 9 (C7 preview; assessment C7 rev 2.3; D1-D12). */
(() => {
'use strict';
if (window.__sgS2pair) return;
const $ = id => document.getElementById(id);
/* BEGIN BUILDER DATA */
const PINS = {"a":{"natural-60m.webp":[237624,"05c4f75c049325c63ce39133be2d3b68e838b1cd0370c60cd471375797ed142d"],"nir-60m.webp":[210050,"9485cf27cd8a0f5f564f77eadfbbeeda71e08685d1db93cc2da7e7912ef8207b"],"swir-60m.webp":[223260,"167f78cfe59dd65b78a2cd99e62549070c0006417518987a3a62c540bb7740a1"],"reasons-natural-60m.png":[3431,"ce503c2a3e1840000eb42890058a0a75c47f4d323d4f3e83cdfdd327e87d31ca"],"reasons-nir-60m.png":[3411,"6232ee56807e6c2709a13648f511c99120d55c8890f9dc8a76f362eca010988c"],"reasons-swir-60m.png":[7288,"c3f6696a9008a2066437fe466325979e22205f98253720c42525e6b15e9a64b2"],"places.json":[6016,"039deb99033bd7620e5de57e58bd871f61fe03fcc24cf962eed916b4d05dbcd9"]},"ex":{"natural":1847,"nir":1837,"swir":5229},"mk":{"natural":6362,"nir":6362,"swir":6319},"pal":["#ff00ff","#ff8c00","#b07cff","#ffffff","#5a5a5a","#c8d8e8","#00c8ff"]};
/* END BUILDER DATA */
const DIR = 'assets/signals/s2pair/', MS = 20000, CW = 827, CH = 1139, LATE = 'it took longer than 20 seconds';
const VW = { natural: ['Natural colour', 'Red B04 (665 nm), green B03 (560 nm), blue B02 (490 nm); fixed stretch 0 to 0.30'],
  nir: ['Near infrared', 'Red B8A (865 nm), green B04, blue B03; fixed stretch 0 to 0.45'], swir: ['Shortwave infrared', 'Red B12 (2,190 nm), green B11 (1,610 nm), blue B04; fixed stretch 0 to 0.45'] };
const BANDS = ['B02', 'B03', 'B04', 'B8A', 'B11', 'B12'], PROD = { N: 'northern product', S: 'southern product' };
const S = { state: 'idle', gen: 0, ctl: null, sw: null, hgen: -1, view: '', want: '', pics: {}, rb: {}, T: null, bOn: false, sel: -1, bytes: {}, retries: 0, why: '' };
const btn = $('s2-open'), st = $('s2-status'), root = $('s2-view');
const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
const nf = n => n.toLocaleString('en-GB'), esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const host = () => (window.__sgLandsatState && window.__sgLandsatState.snapshot) || null;
const target = v => (VW[v] ? v : 'natural'), lo = v => VW[v][0].toLowerCase();
async function body(r, cap, n) {
  const big = () => new Error(`${n} is larger than expected`);
  if (+r.headers.get('content-length') > cap) { try { await r.body.cancel(); } catch {} throw big(); }
  const rd = r.body.getReader(), parts = []; let t = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; t += value.byteLength;
    if (t > cap) { try { await rd.cancel(); } catch {} throw big(); } parts.push(value); }
  const o = new Uint8Array(t); let i = 0; for (const p of parts) { o.set(p, i); i += p.byteLength; } return o.buffer;
}
async function get(n, sig) {
  const [size, sum] = PINS.a[n];
  const one = async () => { const r = await fetch(DIR + n, { signal: sig, cache: 'no-cache' }); if (!r.ok) throw new Error(`${n}: HTTP ${r.status}`); return body(r, Math.floor(size * 1.25), n); };
  let b; try { b = await one(); } catch (e) { if (!(e instanceof TypeError) || sig.aborted) throw e; S.retries++; b = await one(); }
  if (await hex(b) !== sum) throw new Error(`${n} does not match its fingerprint`);
  S.bytes[n] = b.byteLength; return b;
}
async function dec(b, type, what) {
  let m; try { m = await createImageBitmap(new Blob([b], { type }), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); }
  catch { throw new Error(`${what} could not be decoded`); }
  if (m.width !== CW || m.height !== CH) { m.close(); throw new Error(`${what} has the wrong size`); }
  return m;
}
const shut = m => { try { m.close(); } catch {} };
async function compose(v, sig, alive) {
  let pic = S.pics[v];
  if (!pic) {
    for (const k of Object.keys(S.pics)) if (k !== S.view) { shut(S.pics[k]); delete S.pics[k]; }
    pic = await dec(await get(`${v}-60m.webp`, sig), 'image/webp', 'the picture'); if (!alive()) { shut(pic); return null; }
    S.pics[v] = pic;
  }
  if (!S.rb[v]) S.rb[v] = await get(`reasons-${v}-60m.png`, sig);
  const und = await dec(S.rb[v], 'image/png', 'the quality reasons');
  try { if (!alive()) return null;
    const c = document.createElement('canvas'); c.width = CW; c.height = CH; c.id = 's2-cv'; c.setAttribute('role', 'img');
    const x = c.getContext('2d'); x.drawImage(und, 0, 0); x.drawImage(pic, 0, 0); return c; } finally { shut(und); }
}
function retire() { S.gen++; for (const c of [S.ctl, S.sw]) if (c) c.abort(); S.ctl = S.sw = null; }
function clear() {
  for (const c of root.querySelectorAll('canvas')) c.width = c.height = 0;
  root.hidden = true; root.inert = false; root.style.visibility = ''; root.innerHTML = '';
  for (const k of Object.keys(S.pics)) shut(S.pics[k]); S.pics = {}; S.rb = {}; S.T = null; S.view = S.want = S.nw = ''; S.sel = -1; S.bOn = false;
}
function idle(why) {   // §7.2
  const h = host(), k = h && !h.released ? h.state : 'idle';
  if (!why && S.state === 'failed' && k === 'ready') why = `Couldn’t load the Sentinel-2C comparison (${S.why}). Nothing is shown.`;
  btn.hidden = false; btn.disabled = k !== 'ready'; btn.textContent = S.state === 'failed' && k === 'ready' ? 'Try again' : 'Compare with Sentinel-2C';
  st.textContent = (why ? why + ' ' : '') + ({ ready: S.state === 'failed' ? '' : 'Not loaded. Nothing is fetched until you ask (four files, about 0.27 MB).',
    loading: 'Waiting for Landsat…', failed: 'Landsat couldn’t load; the comparison needs it.' }[k] || 'Open the Landsat comparison first.');
}
function fail(gen, why) { if (gen !== S.gen) return; retire(); clear(); S.state = 'failed'; S.why = why; idle(`Couldn’t load the Sentinel-2C comparison (${why}). Nothing is shown.`); }
const CSS = `.s2-fig{position:relative;max-width:${CW}px}.s2-fig canvas{display:block;width:100%;height:auto;image-rendering:pixelated}
#s2-bd,#s2-mk{position:absolute;left:0;top:0}.s2-rs{display:flex;flex-wrap:wrap;gap:4px 14px;list-style:none;padding:0;margin:4px 0}
.s2-sw{display:inline-block;width:12px;height:12px;border:1px solid #888;margin-right:5px;vertical-align:-1px}#s2-bt[aria-pressed=true]{outline:2px solid #ff5ea8}
.s2-tab{border-collapse:collapse;font-size:13px}.s2-tab :is(th,td){padding:2px 6px;border-bottom:1px solid #2a3440;text-align:left}
@media(min-width:1100px){.s2-pair{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}}`;
function build() {
  if (!$('s2-css')) { const s = document.createElement('style'); s.id = 's2-css'; s.textContent = CSS; document.head.appendChild(s); }
  const pal = PINS.pal.map((c, i) => `<li><span class="s2-sw" style="background:${c}"></span>${esc(S.T.reasons[i + 1])}</li>`).join('');
  root.innerHTML = `<h4 id="s2-h">Sentinel-2C, same morning</h4>
<p>Sentinel-2C MSI Level-2A, tile 34HBH, two ESA products: about 14 minutes after Landsat (≈ 08:50 UTC, 25 November 2025). Same morning, not the same moment. UTM zone 34 S, its own 60 m grid.</p>
<p id="s2-vs" role="status" aria-live="polite"></p><p id="s2-th" hidden>Sentinel-2 has no thermal band; showing natural colour.</p>
<div class="s2-fig" id="s2-fig"><canvas id="s2-cv" width="${CW}" height="${CH}" role="img"></canvas><canvas id="s2-bd" width="${CW}" height="${CH}" aria-hidden="true"></canvas><canvas id="s2-mk" width="${CW}" height="${CH}" aria-hidden="true"></canvas></div>
<p id="s2-vt"></p><ul class="s2-rs">${pal}</ul><p id="s2-ex"></p>
<p><button type="button" id="s2-bt" aria-pressed="false">Show product boundary</button> <span id="s2-note">This pass was delivered as two ESA products. Where they overlap, the northern one reads slightly darker in visible light (median 0.006 reflectance in blue, about 5 of 255 display steps); no brightness matching is applied.</span></p>
<p>Estimated median relative offset from the Landsat picture: about ${Math.round(S.T.offset_m)} m in tested land windows; no shift applied. Not a measure of either satellite's absolute accuracy.</p>
<div id="s2-ro" aria-live="polite"></div>
<p class="dim">Contains modified Copernicus Sentinel data 2025 (ESA; L2A DOI 10.5270/S2_-znk9xsj), processed by Mother Earth. <a href="sources.html#signals-em-s2">Sources &amp; Details</a></p>`;
  $('s2-bt').addEventListener('click', () => { S.bOn = !S.bOn; drawB(); });
}
function drawB() {
  const b = $('s2-bt'), c = $('s2-bd'); if (!b || !c) return; b.setAttribute('aria-pressed', String(S.bOn));
  const x = c.getContext('2d'); x.clearRect(0, 0, CW, CH); if (!S.bOn) return;
  const [r0, d] = S.T.boundary; let r = r0; x.beginPath(); x.moveTo(0, r / 3);
  for (let i = 0; i <= d.length; i++) { x.lineTo((i + 1) / 3, r / 3); if (i < d.length) { r += 'abcdefghijklmnopq'.indexOf(d[i]) - 6; x.lineTo((i + 1) / 3, r / 3); } }
  x.lineWidth = 3; x.strokeStyle = '#000'; x.stroke(); x.lineWidth = 1.5; x.strokeStyle = '#ff5ea8'; x.stroke();
}
function labels() {
  const v = S.view, [name, bands] = VW[v], h = host(), ex = PINS.ex[v], n = CW * CH, lc = lo(v);
  if (!S.sw) $('s2-vs').textContent = S.nw && VW[S.want] && S.want !== v ? `Still showing ${lc}: the ${lo(S.want)} view couldn’t be loaded (${S.nw}).` : `Showing ${lc}.`; $('s2-th').hidden = !(h && h.view === 'thermal');
  $('s2-vt').textContent = `${name}, reflected sunlight. ${bands}; values beyond it are clipped in the picture only.`;
  $('s2-ex').textContent = `${(ex / n * 100).toFixed(2)} % of cells excluded in this view (${nf(ex)} of ${nf(n)}), shown by reason underneath; ${nf(PINS.mk[v])} shown cells include cast shadow or unclassified pixels.`;
  $('s2-cv').setAttribute('aria-label', `${name} picture of Cape Town, Sentinel-2C, 25 November 2025 about 08:50 UTC. ${bands}.`);
}
function readout() {
  const m = $('s2-mk'), ro = $('s2-ro'); if (!m) return; const x = m.getContext('2d'); x.clearRect(0, 0, CW, CH);
  const h = host(); S.sel = h ? h.sel : -1;
  if (S.sel < 0 || !S.T.places[S.sel]) { ro.textContent = 'Choose a place in the Landsat table to see its Sentinel-2C values here.'; return; }
  const p = S.T.places[S.sel], [r, c] = p.child, cx = (c + 0.5) / 3, cy = (r + 0.5) / 3, why = p.reason60[S.view];
  x.lineWidth = 2; for (const [k, rad] of [['#000', 9], ['#ff5ea8', 7]]) { x.strokeStyle = k; x.beginPath(); x.arc(cx, cy, rad, 0, 2 * Math.PI); x.stroke(); }
  const rows = BANDS.map(b => `<tr><th scope="row">${b}</th><td>${p.dn[b]}</td><td>${p.refl[b].toFixed(4)}</td><td>${why ? '—' : p.mean60[b].toFixed(4)}</td></tr>`).join('');
  ro.innerHTML = `<table class="s2-tab"><caption>${esc(p.place)}: the 20 m pixel holding the Landsat pixel's centre (row ${r}, column ${c}), ${PROD[p.product]}, class “${esc(S.T.scl[p.scl])}”. 20 m pixel values; the picture shows 60 m averages.</caption>
<thead><tr><th scope="col">Band</th><th scope="col">DN</th><th scope="col">Reflectance (20 m)</th><th scope="col">60 m cell mean</th></tr></thead><tbody>${rows}</tbody></table>`
    + (why ? `<p>Its 60 m cell is excluded in this view (${esc(S.T.reasons[why])}).</p>` : '');
}
function swapIn(c, v) { const old = $('s2-cv'); old.replaceWith(c); old.width = old.height = 0; S.view = v; labels(); readout(); }
async function open(t0) {
  const h = host(); if (!h || h.released || h.state !== 'ready') { idle(); return; }
  retire(); clear(); const gen = S.gen, ctl = new AbortController(); S.ctl = ctl; S.state = 'loading'; S.hgen = h.gen; S.bytes = {}; S.retries = 0;
  btn.disabled = true; st.textContent = 'Loading Sentinel-2C…';
  const alive = () => gen === S.gen && !ctl.signal.aborted, left = () => MS - (performance.now() - t0), v = target(h.view);
  const timer = setTimeout(() => fail(gen, LATE), Math.max(0, left()));
  try {
    const [tb, c] = await Promise.all([get('places.json', ctl.signal), compose(v, ctl.signal, alive)]); if (!alive() || !c) return;
    const T = JSON.parse(new TextDecoder().decode(tb));
    if (!T || T.v !== 1 || !Array.isArray(T.places) || T.places.length !== 8 || !Array.isArray(T.boundary) || T.boundary[1].length !== CW * 3 - 1 || !Array.isArray(T.reasons)
      || T.places.some(p => !p.dn || !p.refl || !p.mean60 || !p.reason60 || !Array.isArray(p.child) || !PROD[p.product])) throw new Error('the place table has the wrong shape');
    if (left() < 0) throw new Error(LATE);
    S.T = T; S.want = v; root.style.visibility = 'hidden'; root.inert = true; root.hidden = false;
    build(); swapIn(c, v); drawB();
    if (!alive()) return; if (left() < 0) throw new Error(LATE);
    clearTimeout(timer); S.ctl = null; S.state = 'ready';
    root.style.visibility = ''; root.inert = false; btn.hidden = true;   // commit
    st.textContent = 'Loaded: Sentinel-2C, following the Landsat view, with values at the same eight places.';
    const n = host(); if (n && target(n.view) !== v) follow(target(n.view), performance.now()).catch(() => {});
  } catch (e) { clearTimeout(timer); if (!alive()) return; fail(gen, e.name === 'AbortError' ? 'cancelled' : (e.message || 'it could not be shown')); }
}
async function follow(v, t0) {
  if (S.sw) S.sw.abort(); S.sw = null; S.want = v; S.nw = ''; if (v === S.view) { labels(); return; }
  const gen = S.gen, ctl = new AbortController(); S.sw = ctl; $('s2-vs').textContent = `Loading ${lo(v)}…`;
  const alive = () => gen === S.gen && S.sw === ctl && !ctl.signal.aborted && performance.now() - t0 <= MS;
  const timer = setTimeout(() => { if (S.sw === ctl) { ctl.abort(); S.sw = null; note(v, LATE); } }, Math.max(0, MS - (performance.now() - t0)));
  try { const c = await compose(v, ctl.signal, alive); if (!c || !alive()) { if (c) c.width = 0; return; } clearTimeout(timer); S.sw = null; swapIn(c, v); drawB(); }
  catch (e) { clearTimeout(timer); if (gen !== S.gen || S.sw !== ctl) return; S.sw = null; note(v, e.message || 'it could not be loaded'); }
}
function note(v, why) { if (S.state === 'ready') { S.nw = why; labels(); } }
document.addEventListener('sg:landsat', e => {
  const h = e.detail, t0 = performance.now();
  if (S.state === 'ready' || S.state === 'loading') {
    if (h.released || h.gen !== S.hgen || h.state !== 'ready') { retire(); clear(); S.state = 'idle'; idle('Released; open again to reload.'); return; }
    if (S.state === 'ready') { const v = target(h.view); if (v !== S.want) follow(v, t0).catch(() => {}); else labels(); readout(); }
  } else idle();
});
// Tiles-host lifecycle adapter (ported 17 Dec 2026 from the paused UW Stage 2.a proof; re-reviewed) (host calls only these). Dependent on §1: the host pauses C7 before Landsat.
function releaseAll(msg) { if (S.state === 'idle') return; retire(); clear(); S.state = 'idle'; idle(msg || 'Released when you left the page; open again to reload.'); }
// pause: a load in progress is cancelled to a usable state; on a ready pair a pending view switch is cancelled and
// the wanted view is kept, so resume fetches it again rather than leaving "Loading…" behind
function pause() {
  S.paused = true;
  if (S.state === 'loading') { retire(); clear(); S.state = 'idle'; idle('Stopped when you left this subject. Nothing was loaded.'); return; }
  if (S.state === 'ready' && S.sw) { S.sw.abort(); S.sw = null; }
}
function resume() { S.paused = false; if (S.state === 'ready' && S.want && S.want !== S.view && !S.sw) follow(S.want, performance.now()).catch(() => {}); }
addEventListener('pagehide', () => releaseAll());
window.__sgS2pairState = Object.freeze({ get state() { return S.state; }, get view() { return S.view; }, get gen() { return S.gen; },
  get pics() { return Object.keys(S.pics); }, get bytes() { return Object.assign({}, S.bytes); }, get retries() { return S.retries; },
  get paused() { return !!S.paused; }, get want() { return S.want; }, get switching() { return !!S.sw; } });
window.__sgS2pair = Object.freeze({ open: t0 => { S.paused = false; open(typeof t0 === 'number' ? t0 : performance.now()); }, pause, resume, release: msg => releaseAll(msg) });
})();
