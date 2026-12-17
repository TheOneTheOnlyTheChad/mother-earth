/* Mother Earth · Signals §1: Sentinel-1A radar beside Landsat 9 (C7 radar preview; assessment rev 2.2 with amendment A1). */
(() => {
'use strict';
if (window.__sgS1pair) return;
const $ = id => document.getElementById(id);
/* BEGIN BUILDER DATA */
const PINS = {"a":{"vv-60m.webp":[234252,"65cdb76bf0b941c164199eecf04ddb214dcee2cfb2b2ea7933889cad1d8b6411"],"vh-60m.webp":[253062,"f4ae7272f0cfdcb08f0555a82d7d133aa6c97b37c74971a7b9baf1e68cf81fe6"],"reasons-vv-60m.png":[1762,"a02e8bdbd310fa80ac7a47c9591117228f55d6fd273c2e2dc3589cc04f3b405f"],"reasons-vh-60m.png":[1938,"bacd7d1caa996ded3190118f854da29bd48706afa6ab93b34e03ef6d63280ab4"],"places.json":[1165,"8cbc772fbb8f91eee39702e6b665e6aa7cd9d2efea6fd24293f65c3d1e678291"]},"ex":{"vv":1053,"vh":1132},"pal":["#ff00ff","#ff8c00","#b07cff","#ffffff","#00c8ff"]};
/* END BUILDER DATA */
const DIR = 'assets/signals/s1pair/', MS = 20000, CW = 827, CH = 1139, LATE = 'it took longer than 20 seconds';
const VW = { vv: ['VV', 'co-polarised: sent and received with vertical polarisation'], vh: ['VH', 'cross-polarised: sent vertical, received horizontal'] };
const S = { state: 'idle', gen: 0, ctl: null, sw: null, hgen: -1, view: '', want: '', nw: '', pics: {}, rb: {}, T: null, sel: -1, bytes: {}, retries: 0, why: '' };
const btn = $('s1-open'), st = $('s1-status'), root = $('s1-view');
const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
const nf = n => n.toLocaleString('en-GB'), esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const db = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(2) + ' dB';
const host = () => (window.__sgLandsatState && window.__sgLandsatState.snapshot) || null;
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
  if (!pic) { pic = await dec(await get(`${v}-60m.webp`, sig), 'image/webp', 'the picture'); if (!alive()) { shut(pic); return null; } S.pics[v] = pic; }
  if (!S.rb[v]) S.rb[v] = await get(`reasons-${v}-60m.png`, sig);
  const und = await dec(S.rb[v], 'image/png', 'the exclusion reasons');
  try { if (!alive()) return null;
    const c = document.createElement('canvas'); c.width = CW; c.height = CH; c.id = 's1-cv'; c.setAttribute('role', 'img');
    const x = c.getContext('2d'); x.drawImage(und, 0, 0); x.drawImage(pic, 0, 0); return c; } finally { shut(und); }
}
function retire() { S.gen++; for (const c of [S.ctl, S.sw]) if (c) c.abort(); S.ctl = S.sw = null; }
function clear() {
  for (const c of root.querySelectorAll('canvas')) c.width = c.height = 0;
  root.hidden = true; root.inert = false; root.style.visibility = ''; root.innerHTML = '';
  for (const k of Object.keys(S.pics)) shut(S.pics[k]); S.pics = {}; S.rb = {}; S.T = null; S.view = S.want = S.nw = ''; S.sel = -1;
}
function idle(why) {
  const h = host(), k = h && !h.released ? h.state : 'idle';
  if (!why && S.state === 'failed' && k === 'ready') why = `Couldn’t load the radar comparison (${S.why}). Nothing is shown.`;
  btn.hidden = false; btn.disabled = k !== 'ready'; btn.textContent = S.state === 'failed' && k === 'ready' ? 'Try again' : 'Compare with Sentinel-1A radar';
  st.textContent = (why ? why + ' ' : '') + ({ ready: S.state === 'failed' ? '' : 'Not loaded. Nothing is fetched until you ask (four files, about 0.25 MB; VH only when you choose it).',
    loading: 'Waiting for Landsat…', failed: 'Landsat couldn’t load; the comparison needs it.' }[k] || 'Open the Landsat comparison first.');
}
function fail(gen, why) { if (gen !== S.gen) return; retire(); clear(); S.state = 'failed'; S.why = why; idle(`Couldn’t load the radar comparison (${why}). Nothing is shown.`); }
const CSS = `.s1-fig{position:relative;max-width:${CW}px}.s1-fig canvas{display:block;width:100%;height:auto;image-rendering:pixelated}
#s1-mk{position:absolute;left:0;top:0}.s1-rs{display:flex;flex-wrap:wrap;gap:4px 14px;list-style:none;padding:0;margin:4px 0}
.s1-sw{display:inline-block;width:12px;height:12px;border:1px solid #888;margin-right:5px;vertical-align:-1px}.s1-vb[aria-pressed=true]{outline:2px solid #ff5ea8}
.s1-sc{display:flex;align-items:center;gap:8px;font-size:13px;margin:6px 0}.s1-sc i{flex:0 1 260px;height:12px;border:1px solid #888;background:linear-gradient(90deg,#000,#fff)}
.s1-tab{border-collapse:collapse;font-size:13px}.s1-tab :is(th,td){padding:2px 6px;border-bottom:1px solid #2a3440;text-align:left}`;
function build() {
  if (!$('s1-css')) { const s = document.createElement('style'); s.id = 's1-css'; s.textContent = CSS; document.head.appendChild(s); }
  const pal = PINS.pal.map((c, i) => `<li><span class="s1-sw" style="background:${c}"></span>${esc(S.T.reasons[i + 1])}</li>`).join('');
  root.innerHTML = `<h4 id="s1-h">Sentinel-1A radar, about 33 hours later</h4>
<p>Sentinel-1A observed about 33 hours after Landsat 9, on the evening of 26 November 2025 (≈ 17:34 UTC, 19:34 SAST). This compares kinds of measurement, not a change over time: land cover may look similar, but moisture, vegetation, the sea surface and tide, and anything moving can differ between the two observations.</p>
<p>How radar sees: the satellite transmits C-band microwaves at 5.405 GHz (wavelength ≈ 5.55 cm) and measures the returning echo, so sunlight and cloud don’t matter (this pass was in the evening). Smooth water sends the beam away (dark); rougher surfaces, vegetation and buildings send more back (brighter). This product is terrain-flattened, which evens out the brightness differences caused by slopes, but slopes facing the satellite are still compressed (foreshortening) and steep ones can fold over (layover). Layover isn’t masked; areas in or near radar shadow are left out.</p>
<p role="group" aria-label="Polarisation"><button type="button" class="s1-vb" data-v="vv" aria-pressed="false">VV</button> <button type="button" class="s1-vb" data-v="vh" aria-pressed="false">VH</button></p>
<p id="s1-vs" role="status" aria-live="polite"></p>
<div class="s1-fig"><canvas id="s1-cv" width="${CW}" height="${CH}" role="img"></canvas><canvas id="s1-mk" width="${CW}" height="${CH}" aria-hidden="true"></canvas></div>
<p class="s1-sc" aria-hidden="true"><span id="s1-lo"></span><i></i><span id="s1-hi"></span></p>
<p id="s1-vt"></p><ul class="s1-rs">${pal}</ul><p id="s1-ex"></p>
<p>Each 60 m value is the area mean of the delivered noise-corrected returns, zeros included, converted to decibels after averaging. Where the provider had already set below-noise results to zero, some upward bias remains. “Noise-corrected mean ≤ 0” marks a non-positive noise-corrected return, consistent with a weak signal near the noise floor.</p>
<p>Estimated median relative offset from the Landsat picture: about ${Math.round(S.T.offset_m)} m in tested land windows; no shift applied. Not a measure of either satellite's absolute accuracy.</p>
<div id="s1-ro" aria-live="polite"></div>
<p class="dim">Contains modified Copernicus Sentinel data 2025. Radar processing (s1_rtc) by Digital Earth Africa; terrain correction produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved. Resampling to 60 m, dB pictures and readouts by Mother Earth. <a href="sources.html#signals-em-s1">Sources &amp; Details</a></p>`;
  for (const b of root.querySelectorAll('.s1-vb')) b.addEventListener('click', () => pick(b.dataset.v, performance.now()));
}
function labels() {
  const v = S.view, [name, pol] = VW[v], [lo, hi] = S.T.ranges[v], [cl, ch] = S.T.clip_pct[v], ex = PINS.ex[v], n = CW * CH;
  for (const b of root.querySelectorAll('.s1-vb')) b.setAttribute('aria-pressed', String(b.dataset.v === v));
  if (!S.sw) $('s1-vs').textContent = S.nw && VW[S.want] && S.want !== v ? `Still showing ${name}: ${VW[S.want][0]} couldn’t be loaded (${S.nw}).` : `Showing ${name}.`;
  $('s1-lo').textContent = db(lo); $('s1-hi').textContent = db(hi);
  $('s1-vt').textContent = `${name}, ${pol}. Grey scale for ${name} only: black ${db(lo)} to white ${db(hi)}; about ${cl.toFixed(1)} % of cells lie below and ${ch.toFixed(1)} % above, clipped in the picture only. The two views use different scales, so equal greys do not mean equal dB.`;
  $('s1-ex').textContent = `${(ex / n * 100).toFixed(2)} % of cells excluded in ${name} (${nf(ex)} of ${nf(n)}), shown by reason underneath.`;
  $('s1-cv').setAttribute('aria-label', `${name} radar picture of Cape Town, Sentinel-1A, 26 November 2025 about 17:34 UTC, grey from ${db(lo)} to ${db(hi)}.`);
}
function readout() {
  const m = $('s1-mk'), ro = $('s1-ro'); if (!m) return; const x = m.getContext('2d'); x.clearRect(0, 0, CW, CH);
  const h = host(); S.sel = h ? h.sel : -1;
  if (S.sel < 0 || !S.T.places[S.sel]) { ro.textContent = 'Choose a place in the Landsat table to see its radar values here.'; return; }
  const p = S.T.places[S.sel], [r, c] = p.cell;
  x.lineWidth = 2; for (const [k, rad] of [['#000', 9], ['#ff5ea8', 7]]) { x.strokeStyle = k; x.beginPath(); x.arc(c + 0.5, r + 0.5, rad, 0, 2 * Math.PI); x.stroke(); }
  const row = v => `<tr><th scope="row">${VW[v][0]}</th><td>${p[v] === null ? '— (' + esc(S.T.reasons[p['r' + v]]) + ')' : db(p[v])}</td><td>${p['z' + v] === null ? '—' : Math.round(p['z' + v] * 100) + ' %'}</td></tr>`;
  ro.innerHTML = `<table class="s1-tab"><caption>${esc(p.place)}: the 60 m cell holding the Landsat pixel's centre (row ${r}, column ${c}).</caption>
<thead><tr><th scope="col">View</th><th scope="col">γ⁰, 60 m mean</th><th scope="col">Zero-valued share of its valid area</th></tr></thead><tbody>${row('vv')}${row('vh')}</tbody></table>`;
}
function swapIn(c, v) { const old = $('s1-cv'); old.replaceWith(c); old.width = old.height = 0; S.view = v; labels(); readout(); }
async function open(t0) {
  const h = host(); if (!h || h.released || h.state !== 'ready') { idle(); return; }
  retire(); clear(); const gen = S.gen, ctl = new AbortController(); S.ctl = ctl; S.state = 'loading'; S.hgen = h.gen; S.bytes = {}; S.retries = 0;
  btn.disabled = true; st.textContent = 'Loading the radar views…';
  const alive = () => gen === S.gen && !ctl.signal.aborted, left = () => MS - (performance.now() - t0), v = 'vv';
  const timer = setTimeout(() => fail(gen, LATE), Math.max(0, left()));
  try {
    const [tb, c] = await Promise.all([get('places.json', ctl.signal), compose(v, ctl.signal, alive)]); if (!alive() || !c) return;
    const T = JSON.parse(new TextDecoder().decode(tb));
    if (!T || T.v !== 1 || !Array.isArray(T.places) || T.places.length !== 8 || !Array.isArray(T.reasons) || T.reasons.length !== 6
      || !T.ranges || !T.clip_pct || T.places.some(p => !Array.isArray(p.cell) || !('vv' in p) || !('vh' in p))) throw new Error('the place table has the wrong shape');
    if (left() < 0) throw new Error(LATE);
    S.T = T; S.want = v; root.style.visibility = 'hidden'; root.inert = true; root.hidden = false;
    build(); swapIn(c, v);
    if (!alive()) return; if (left() < 0) throw new Error(LATE);
    clearTimeout(timer); S.ctl = null; S.state = 'ready';
    root.style.visibility = ''; root.inert = false; btn.hidden = true;
    st.textContent = 'Loaded: Sentinel-1A radar, VV first; choose VH to load it. Values at the same eight places.';
  } catch (e) { clearTimeout(timer); if (!alive()) return; fail(gen, e.name === 'AbortError' ? 'cancelled' : (e.message || 'it could not be shown')); }
}
async function pick(v, t0) {
  if (S.state !== 'ready' || !VW[v] || S.paused) return;
  if (S.sw) S.sw.abort(); S.sw = null; S.want = v; S.nw = ''; if (v === S.view) { labels(); return; }
  const gen = S.gen, ctl = new AbortController(); S.sw = ctl; $('s1-vs').textContent = `Loading ${VW[v][0]}…`;
  const alive = () => gen === S.gen && S.sw === ctl && !ctl.signal.aborted && performance.now() - t0 <= MS;
  const timer = setTimeout(() => { if (S.sw === ctl) { ctl.abort(); S.sw = null; note(LATE); } }, Math.max(0, MS - (performance.now() - t0)));
  try { const c = await compose(v, ctl.signal, alive); if (!c || !alive()) { if (c) c.width = 0; return; } clearTimeout(timer); S.sw = null; swapIn(c, v); }
  catch (e) { clearTimeout(timer); if (gen !== S.gen || S.sw !== ctl) return; S.sw = null; note(e.message || 'it could not be loaded'); }
}
function note(why) { if (S.state === 'ready') { S.nw = why; labels(); } }
document.addEventListener('sg:landsat', e => {
  const h = e.detail;
  if (S.state === 'ready' || S.state === 'loading') {
    if (h.released || h.gen !== S.hgen || h.state !== 'ready') { retire(); clear(); S.state = 'idle'; idle('Released; open again to reload.'); return; }
    if (S.state === 'ready') readout();
  } else idle();
});
// Tiles-host lifecycle adapter (new 17 Dec 2026, same contract as the ported Sentinel-2 adapter; host calls only these).
// Dependent on §1: the host pauses radar before Landsat. release: everything back to a usable Open (pagehide and eviction).
function releaseAll(msg) { if (S.state === 'idle') return; retire(); clear(); S.state = 'idle'; idle(msg || 'Released when you left the page; open again to reload.'); }
// pause: a load in progress is cancelled to a usable state; on a ready pair a pending VV/VH switch is cancelled and the
// wanted view is kept, so resume fetches it again (fresh deadline) rather than leaving "Loading…" behind; nothing else changes
function pause() {
  S.paused = true;
  if (S.state === 'loading') { retire(); clear(); S.state = 'idle'; idle('Stopped when you left this subject. Nothing was loaded.'); return; }
  if (S.state === 'ready' && S.sw) { S.sw.abort(); S.sw = null; labels(); }
}
function resume() { S.paused = false; if (S.state === 'ready' && S.want && S.want !== S.view && !S.sw) pick(S.want, performance.now()); }
addEventListener('pagehide', () => releaseAll());
window.__sgS1pairState = Object.freeze({ get state() { return S.state; }, get view() { return S.view; }, get gen() { return S.gen; },
  get pics() { return Object.keys(S.pics); }, get bytes() { return Object.assign({}, S.bytes); }, get retries() { return S.retries; },
  get paused() { return !!S.paused; }, get want() { return S.want; }, get switching() { return !!S.sw; } });
window.__sgS1pair = Object.freeze({ open: t0 => { S.paused = false; open(typeof t0 === 'number' ? t0 : performance.now()); }, pick: v => pick(v, performance.now()),
  pause, resume, release: msg => releaseAll(msg) });
})();
