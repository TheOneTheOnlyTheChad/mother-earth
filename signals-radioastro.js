/* Mother Earth · Signals §12A radio astronomy: one MeerKAT continuum image of the Galactic Centre (branch preview; loaded on Open, SRI-pinned).
 * Assessment rev 2.1 (GPT PASS); Chad's D1–D12, 7 Dec 2026. Source: SARAO, The 1.28 GHz MeerKAT Galactic Center Mosaic v1.0, doi:10.48479/fyst-hj47
 * (CC BY-NC 4.0); cropped, 2×2 averaged, asinh-stretched and 8-bit encoded by Mother Earth (phase1/signals/build_radioastro.py).
 * Contract (§6.4): one image, read capped, exact length and SHA-256 before decode, decoded size checked; one 20 s deadline from Open to reveal,
 * rechecked with the generation just before reveal. Fatal failures never reveal. The only degraded state: an authenticated image whose decoded
 * pixels don't hash to the canonical raster is shown with the brightness readout disabled. Geometry (§6.3a): displayed pixel centre (u, v),
 * v = 0 at the top ↔ unflipped averaged pixel (u, 817 − v); canvas/SVG coordinates are pixel centre + 0.5. */
(() => {
'use strict';
if (window.__sgRadioAstro) return;   // one instance: a retired Open's script may still execute after it was removed (R1)
const $ = id => document.getElementById(id);
/* BEGIN BUILDER DATA */
const PINS = {"img":["gc-mk-1284-818.webp",184656,"8c4b6a750e6d18c7f0084c9c25aae70431fdd24212d646d8b7e4fe6cf9124200",818,818,"950de3634d77d24418584ecb220138491ac322d0a4179a65f937341b34e626c6"],"wcs":{"crval":[266.366790598,-29.2213778092],"crpix":[577.0,-84.0],"cdelt":[-0.000611112,0.000611112]},"stretch":[-0.001,0.71,0.002],"ticks":[[-0.001,0.0],[0,0.07328],[0.001,0.13422],[0.003,0.21984],[0.01,0.3664],[0.03,0.5231],[0.1,0.70282],[0.3,0.8691],[0.7,0.99784]]};
/* END BUILDER DATA */
const DIR = 'assets/signals/radioastro/', MS = 20000, M = 818, LATE = 'it took longer than 20 seconds';
const D2R = Math.PI / 180, [VMIN, VMAX, SOFT] = PINS.stretch, AS = Math.asinh((VMAX - VMIN) / SOFT);
const W = PINS.wcs, A0 = W.crval[0] * D2R, D0 = W.crval[1] * D2R;
const REF = [266.4168246, -29.0078196];   // Sgr A*: SIMBAD ICRS 17h45m40.03599s −29°00′28.1699″ (2011AJ....142...35P), in FK5 J2000
const GAL = [[-0.0548755604, -0.8734370902, -0.4838350155], [0.4941094279, -0.4448296300, 0.7469822445], [-0.8676661490, -0.1980763734, 0.4559837762]];
const S = { state: 'idle', why: '', kind: '', gen: 0, ctl: null, raster: null, readout: 'none', grid: false, cur: null, bmp: null };
window.__sgRadioAstroState = Object.freeze({ get state() { return S.state; }, get why() { return S.why; }, get kind() { return S.kind; }, get gen() { return S.gen; },
  get readout() { return S.readout; }, get grid() { return S.grid; }, get cur() { return S.cur && S.cur.slice(); },
  geo: Object.freeze({ pix2sky: (u, v) => pix2sky(u, v), sky2pix: (a, d) => sky2pix(a, d), eq2gal: (a, d) => eq2gal(a, d), bin: k => bin(k) }) });
const btn = $('mk-open'), status = $('mk-status'), view = $('mk-view'), LABEL = btn.textContent;
const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
const E = (m, kind) => Object.assign(new Error(m), { kind });

// ---------- geometry: TAN (gnomonic) on the averaged grid, FK5 J2000; Galactic by the J2000 rotation
function pix2sky(u, v) {
  const x = W.cdelt[0] * (u + 1 - W.crpix[0]) * D2R, y = W.cdelt[1] * ((M - 1 - v) + 1 - W.crpix[1]) * D2R;
  const den = Math.cos(D0) - y * Math.sin(D0), a = A0 + Math.atan2(x, den);
  return [((a / D2R) % 360 + 360) % 360, Math.atan2((Math.sin(D0) + y * Math.cos(D0)) * Math.cos(a - A0), den) / D2R];
}
function sky2pix(ra, de) {
  const a = ra * D2R, d = de * D2R, c = Math.sin(D0) * Math.sin(d) + Math.cos(D0) * Math.cos(d) * Math.cos(a - A0);
  const x = Math.cos(d) * Math.sin(a - A0) / c, y = (Math.cos(D0) * Math.sin(d) - Math.sin(D0) * Math.cos(d) * Math.cos(a - A0)) / c;
  return [x / (W.cdelt[0] * D2R) + W.crpix[0] - 1, (M - 1) - (y / (W.cdelt[1] * D2R) + W.crpix[1] - 1)];
}
const vec = (l, b) => [Math.cos(b) * Math.cos(l), Math.cos(b) * Math.sin(l), Math.sin(b)];
function eq2gal(ra, de) {
  const v = vec(ra * D2R, de * D2R), g = GAL.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
  return [(((Math.atan2(g[1], g[0]) / D2R) + 540) % 360) - 180, Math.asin(g[2]) / D2R];
}
function gal2eq(l, b) {
  const g = vec(l * D2R, b * D2R), v = [0, 1, 2].map(c => GAL[0][c] * g[0] + GAL[1][c] * g[1] + GAL[2][c] * g[2]);
  return [((Math.atan2(v[1], v[0]) / D2R) + 360) % 360, Math.asin(v[2]) / D2R];
}
// ---------- readout: the 8-bit code's encoding bin, endpoints rounded outward to 3 significant figures (mJy/beam)
const inv = t => VMIN + SOFT * Math.sinh(t * AS);
const out = (x, up) => { if (x === 0) return 0; const f = 10 ** (Math.floor(Math.log10(Math.abs(x))) - 2); return Number(((up ? Math.ceil(x / f) : Math.floor(x / f)) * f).toPrecision(3)); };
function bin(k) { return [out(inv(Math.max(k - 0.5, 0) / 255) * 1000, false), out(inv(Math.min(k + 0.5, 255) / 255) * 1000, true)]; }
const fmtRA = ra => { let s = ra / 15 * 3600; const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60); s -= m * 60;
  return `${h}h${String(m).padStart(2, '0')}m${s.toFixed(1).padStart(4, '0')}s`; };
const fmtDE = de => { const g = de < 0 ? '−' : '+'; let s = Math.round(Math.abs(de) * 3600); const d = Math.floor(s / 3600); s -= d * 3600; const m = Math.floor(s / 60); s -= m * 60;
  return `${g}${d}°${String(m).padStart(2, '0')}′${String(s).padStart(2, '0')}″`; };
const num = x => (x < 0 ? '−' : '') + String(Math.abs(x));
function readAt(u, v) {
  const [ra, de] = pix2sky(u, v), [l, b] = eq2gal(ra, de);
  const sg = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(4);
  let t = `RA ${fmtRA(ra)}, Dec ${fmtDE(de)} (FK5 J2000) · Galactic l ${sg(l)}°, b ${sg(b)}°`;
  if (S.readout === 'verified') { const [lo, hi] = bin(S.raster[v * M + u]); t += ` · ${num(lo)} to ${num(hi)} mJy/beam (encoding range of the 2 × 2 mean)`; }
  else t += ' · brightness readout unavailable: this browser’s decoded pixels could not be verified';
  return t;
}

// ---------- capped, hashed read
async function readPinned(pin, signal) {
  let r; try { r = await fetch(DIR + pin[0], { signal, cache: 'no-cache' }); } catch (e) { throw E(e.name === 'AbortError' ? 'the request was cancelled' : 'the image could not be fetched', 'network'); }
  if (r.status !== 200) throw E(`the image: HTTP ${r.status}`, 'network');
  const big = () => E('stopped reading the image: larger than expected', 'integrity');
  if (+r.headers.get('content-length') > pin[1]) { try { await r.body.cancel(); } catch (e) { /* ignore */ } throw big(); }
  const rd = r.body.getReader(), parts = []; let tot = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; tot += value.byteLength;
    if (tot > pin[1]) { try { await rd.cancel(); } catch (e) { /* ignore */ } throw big(); } parts.push(value); }
  const u = new Uint8Array(tot); let o = 0; for (const p of parts) { u.set(p, o); o += p.byteLength; }
  if (tot !== pin[1] || await hex(u.buffer) !== pin[2]) throw E('the image does not match its fingerprint', 'integrity');
  return u;
}

// ---------- lifecycle
function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } if (S.bmp) { try { S.bmp.close(); } catch (e) { /* ignore */ } S.bmp = null; } S.raster = null; S.cur = null; S.readout = 'none'; }
function clearView() { view.hidden = true; view.inert = false; view.style.visibility = ''; view.innerHTML = ''; }
function fail(gen, why, kind) {
  if (gen !== S.gen) return;
  retire(); clearView(); S.state = 'failed'; S.why = why; S.kind = kind;
  status.textContent = `Couldn’t show the radio image (${why}). Nothing is shown; the description and table stay available.`;
  btn.hidden = false; btn.disabled = false; btn.textContent = 'Try again';
}
function release(msg) { if (S.state === 'idle') return; retire(); clearView(); S.state = 'idle'; S.why = ''; S.kind = ''; btn.hidden = false; btn.disabled = false; btn.textContent = LABEL; status.textContent = msg; }

const NS = 'http://www.w3.org/2000/svg';
const el = (tag, at, txt) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (txt != null) e.textContent = txt; return e; };
function build(bmp) {
  view.innerHTML = '<p class="mk-cap" id="mk-cap">Historical continuum image from 2018 observations; not live. Brightness in Jy/beam at nominal reference frequency 1.284 GHz, reconstructed from L-band observations.</p>'
    + '<div class="mk-wrap"><canvas id="mk-img" width="818" height="818" tabindex="0" aria-label="MeerKAT radio image of the Galactic Centre around Sgr A*, 0.5° across, north up. Arrow keys move the readout cursor."></canvas><svg id="mk-ov" viewBox="0 0 818 818" aria-hidden="true"></svg></div>'
    + '<p class="mk-ctl"><label><input type="checkbox" id="mk-grid"> Show the Galactic grid (every 0.1°) and the Sgr A* label</label></p>'
    + '<p class="mk-read" id="mk-read" role="status" aria-live="polite"></p><svg id="mk-bar" viewBox="0 0 420 56" role="img" aria-label="Colour bar: grey level against brightness in mJy/beam, asinh stretch from −1 to 710 mJy/beam"></svg>'
    + '<p class="dim mk-note">Colour bar: fixed asinh stretch from −1 to 710 mJy/beam (the ticks are the scale; it is not linear). Native restoring beam 4″; display averaged to 2.2″ cells. Grey means brightness, not frequency.</p>';
  $('mk-img').getContext('2d', { willReadFrequently: true }).drawImage(bmp, 0, 0);
}
function extract() {   // canonical raster: one channel (R) of the unscaled 818 × 818 draw; any failure here only disables the readout
  const id = $('mk-img').getContext('2d', { willReadFrequently: true }).getImageData(0, 0, M, M).data, r = new Uint8Array(M * M);
  for (let i = 0; i < r.length; i++) r[i] = id[4 * i];
  return r;
}
function overlay() {
  const ov = $('mk-ov'); if (!ov) return; ov.innerHTML = '';
  // beam (true size, radius 2″ = 0.91 cell) and a 1′ scale bar, always
  const cell = Math.abs(W.cdelt[1]) * 3600;
  ov.appendChild(el('rect', { x: 14, y: 760, width: 196, height: 46, class: 'mk-box' }));
  ov.appendChild(el('circle', { cx: 34, cy: 776, r: (2 / cell).toFixed(3), class: 'mk-beam' }));
  ov.appendChild(el('text', { x: 44, y: 780 }, 'beam 4″ (true size)'));
  ov.appendChild(el('line', { x1: 24, y1: 796, x2: (24 + 60 / cell).toFixed(2), y2: 796, class: 'mk-sc' }));
  ov.appendChild(el('text', { x: (30 + 60 / cell).toFixed(2), y: 800 }, '1′'));
  if (S.grid) {
    for (let l = -0.3; l <= 0.41; l += 0.1) {
      const L = Math.round(l * 10) / 10; let p = '', lab = null;
      for (let b = -0.5; b <= 0.5001; b += 0.01) { const [x, y] = sky2pix(...gal2eq(L, b)); p += `${(x + 0.5).toFixed(2)},${(y + 0.5).toFixed(2)} `;
        if (x > 4 && x < M - 60 && y > 14 && y < 740 && (!lab || x < lab[0])) lab = [x, y]; }   // leftmost point clear of the beam box
      ov.appendChild(el('polyline', { points: p.trim(), class: 'mk-gl' })); if (lab) ov.appendChild(el('text', { x: lab[0] + 3, y: lab[1] + 12, class: 'mk-gt' }, `l ${L < 0 ? '−' : ''}${Math.abs(L).toFixed(1)}°`));
    }
    for (let b = -0.4; b <= 0.41; b += 0.1) {
      const B = Math.round(b * 10) / 10; let p = '', lab = null;
      for (let l = -0.5; l <= 0.5001; l += 0.01) { const [x, y] = sky2pix(...gal2eq(l, B)); p += `${(x + 0.5).toFixed(2)},${(y + 0.5).toFixed(2)} `;
        if (x > 4 && x < M - 64 && y > 20 && y < M - 8 && (!lab || x > lab[0])) lab = [x, y]; }   // rightmost point
      ov.appendChild(el('polyline', { points: p.trim(), class: 'mk-gl' })); if (lab) ov.appendChild(el('text', { x: lab[0] + 3, y: lab[1] - 3, class: 'mk-gt' }, `b ${B < 0 ? '−' : ''}${Math.abs(B).toFixed(1)}°`));
    }
    const [x, y] = sky2pix(...REF);
    ov.appendChild(el('circle', { id: 'mk-sgra', cx: (x + 0.5).toFixed(3), cy: (y + 0.5).toFixed(3), r: 7, class: 'mk-lab' }));
    ov.appendChild(el('text', { x: (x + 11.5).toFixed(2), y: (y - 6.5).toFixed(2), class: 'mk-lt' }, 'Sgr A*'));
  }
  if (S.cur) { const [u, v] = S.cur; ov.appendChild(el('path', { d: `M${u + 0.5} ${v - 7.5}V${v - 2.5}M${u + 0.5} ${v + 3.5}V${v + 8.5}M${u - 7.5} ${v + 0.5}H${u - 2.5}M${u + 3.5} ${v + 0.5}H${u + 8.5}`, class: 'mk-x' })); }
}
function bar() {
  const b = $('mk-bar'); b.innerHTML = '<defs><linearGradient id="mk-gr"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>';
  b.appendChild(el('rect', { x: 10, y: 4, width: 400, height: 14, fill: 'url(#mk-gr)', stroke: '#556' }));
  for (const [v, t] of PINS.ticks) { const x = 10 + 400 * t; b.appendChild(el('line', { x1: x, y1: 18, x2: x, y2: 24, class: 'mk-sc' }));
    b.appendChild(el('text', { x, y: 36, 'text-anchor': 'middle' }, num(Number((v * 1000).toPrecision(3))))); }
  b.appendChild(el('text', { x: 10, y: 52 }, 'brightness, mJy/beam (asinh scale)'));
}
function setCur(u, v) {
  u = Math.max(0, Math.min(M - 1, u)); v = Math.max(0, Math.min(M - 1, v)); S.cur = [u, v];
  $('mk-read').textContent = readAt(u, v); overlay();
}
function wire() {
  const cv = $('mk-img');
  const cell = e => { const r = cv.getBoundingClientRect(); return [Math.floor((e.clientX - r.left) * M / r.width), Math.floor((e.clientY - r.top) * M / r.height)]; };
  cv.addEventListener('pointermove', e => setCur(...cell(e)));
  cv.addEventListener('pointerdown', e => setCur(...cell(e)));
  cv.addEventListener('keydown', e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return;
    e.preventDefault(); const k = e.shiftKey ? 10 : 1, c = S.cur || [Math.round(sky2pix(...REF)[0]), Math.round(sky2pix(...REF)[1])]; setCur(c[0] + d[0] * k, c[1] + d[1] * k); });
  $('mk-grid').addEventListener('change', e => { S.grid = e.target.checked; overlay(); });
}

async function open(t0) {
  if (S.state === 'loading' || S.state === 'ready') return;
  if (document.hidden) { btn.disabled = false; btn.textContent = LABEL; status.textContent = 'Not started because the page was hidden. Nothing is shown; open it again to load.'; return; }
  retire(); clearView();
  const gen = S.gen, ctl = new AbortController(); S.ctl = ctl; S.state = 'loading'; S.why = ''; S.kind = ''; S.grid = false;
  btn.disabled = true; btn.hidden = false; status.textContent = 'Loading the radio image (about 185 KB)…';
  const left = () => MS - (performance.now() - t0), alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;
  const timer = setTimeout(() => fail(gen, LATE, 'timeout'), Math.max(0, left()));
  try {
    const bytes = await readPinned(PINS.img, ctl.signal);
    if (!alive()) return;
    let bmp; try { bmp = await createImageBitmap(new Blob([bytes], { type: 'image/webp' }), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); }
    catch (e) { throw E('the image could not be decoded in this browser', 'decode'); }
    if (!alive()) { try { bmp.close(); } catch (e) { /* ignore */ } return; }
    S.bmp = bmp;
    if (bmp.width !== PINS.img[3] || bmp.height !== PINS.img[4]) throw E('the image has the wrong size', 'integrity');
    try { view.style.visibility = 'hidden'; view.inert = true; view.hidden = false; build(bmp); bar(); }
    catch (e) { throw E('the image could not be drawn', 'draw'); }
    let r = null, ok = false; try { r = extract(); ok = await hex(r.buffer) === PINS.img[5]; } catch (e) { ok = false; }
    if (!alive()) return;
    S.raster = ok ? r : null; S.readout = ok ? 'verified' : 'disabled';
    try { wire(); overlay(); $('mk-read').textContent = ok ? 'Move over the image, or focus it and use the arrow keys, to read position and brightness.'
      : 'Position readout only. Brightness readout unavailable: this browser’s decoded pixels could not be verified.'; }
    catch (e) { throw E('the image could not be drawn', 'draw'); }
    if (!alive()) return;
    if (left() < 0) throw E(LATE, 'timeout');
    clearTimeout(timer); S.ctl = null; S.state = 'ready';
    view.style.visibility = ''; view.inert = false; btn.hidden = true;   // commit
    status.textContent = ok ? 'Shown: MeerKAT radio image of the Galactic Centre (2018 observations, historical, not live).'
      : 'Shown without brightness readout: the image passed its checks, but this browser’s decoded pixels could not be verified.';
  } catch (e) {
    clearTimeout(timer);
    if (!alive()) return;
    fail(gen, e.message || 'unexpected error', e.kind || 'network');
  }
}
document.addEventListener('visibilitychange', () => { if (document.hidden && S.state === 'loading') release('Stopped loading because the page was hidden. Nothing is shown; open it again to load.'); });
addEventListener('hashchange', () => { if (S.state === 'loading' && location.hash !== '#radioastro') release('Stopped loading when you moved to another section. Nothing is shown; open it again to load.'); });
addEventListener('pagehide', () => release('Released when you left the page. Nothing is loaded; open it again to reload.'));

window.__sgRadioAstro = Object.freeze({ open: t0 => { open(typeof t0 === 'number' ? t0 : performance.now()); }, pause: () => { if (S.state === 'loading') release('Stopped when you left this subject. Nothing was loaded; open it again to load.'); }, resume() {}, release: m => release(m || 'Released. Nothing is loaded; open it again to reload.') });
})();
