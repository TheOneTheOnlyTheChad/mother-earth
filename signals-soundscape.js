/* Signals §4 C8 day view, lazy, SRI-pinned. Contract: C8 assessment rev 2 §5–§6; D1–D11 (10 Dec 2026). */
(() => {
'use strict';
if (window.__sgSoundscape) return;   // a second evaluation (a script re-requested after a cancel) adds nothing (Stage 2.a)
const $ = id => document.getElementById(id);
/* BEGIN BUILDER DATA */
const META = {"bin":["nrs11-20201115-hmd-day-r160.bin",230400,"e2884454db4edee2f646e58df4a0260c3847b61c15e7b791692e83c0ec88b426"],"json":["nrs11-20201115-hmd-clip-vs-day.json",17723,"f9b7c7c556c6c29ba2a0f904fe4c0d4f9d2e5e978c55abab434f28ef37a5d3d0"],"nb":"1211212112121212212122122212222222222223223223233233333333433443444445454555556566667677878789899:9::;;;<<<<=>>>???@??@?@??@?@??@??@?@??@??@?@??@?@??@??@?@??@??","chk":"2*113,1,0*46","short":[[194,57,""],[195,54,"03:15:06"],[413,59,""],[435,52,""],[675,51,""],[679,59,""],[863,59,""],[915,51,""],[1155,52,""],[1395,51,""]]};
/* END BUILDER DATA */
const DIR = 'assets/signals/soundscape/', DEADLINE_MS = 15000, NM = 1440, R = 160, NB = 1088, CLIP = 726, LO = 10, TOP = 10 ** 3.301, RH = 2;
const SRC = '{"doi":"10.25921/tr4q-xa94","file":"NRS11_H5R6.1.5000_20201115_DAILY_MILLIDEC_MinRes_v3.csv","station":"NRS11","date":"2020-11-15"}';
const RAMP = [[68,1,84],[71,44,122],[59,81,139],[44,113,142],[33,144,141],[39,173,129],[92,200,99],[170,220,50],[253,231,37]];
const C_BELOW = [42, 47, 56], C_ABOVE = [255, 255, 255], U = 'dB re 1 µPa²/Hz';
const S = { state: 'idle', why: '', kind: '', gen: 0, ctl: null, G: null, J: null, m: CLIP, r: 100, g: null, dirty: false };
window.__sgSoundscapeState = Object.freeze({ get state() { return S.state; }, get why() { return S.why; }, get kind() { return S.kind; },
  get gen() { return S.gen; }, get sel() { return { m: S.m, r: S.r }; }, get geom() { return S.g && { ...S.g }; } });
const status = $('sdd-status'), retry = $('sdd-retry'), view = $('sdd-view');
const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
const E = (m, kind) => Object.assign(new Error(m), { kind });
const level = c => c >= 1 && c <= 161 ? 40 + 0.5 * (c - 1) : null;
const rank = c => c === 255 ? 162 : c;   // loudest wins
function rgb(c) {
  if (c === 0) return C_BELOW; if (c === 255) return C_ABOVE;
  const x = (level(c) - 40) / 80 * 8, i = Math.min(7, Math.floor(x)), f = x - i;
  return RAMP[i].map((a, j) => Math.round(a + (RAMP[i + 1][j] - a) * f));
}
const edge = r => LO * (TOP / LO) ** (r / R);
const bandF = i => i < 425 ? 10 + i : 10 ** ((2639 + i - 425 - 0.5) / 1000);
const SHORT = new Map(META.short.map(([m, v, t]) => [m, [v, t]])), CHK = META.chk.split(',').flatMap(x => { const [v, n] = x.split('*'); return Array(+(n || 1)).fill(+v); });
const hhmm = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
const fq = f => f < 100 ? f.toFixed(1) : String(Math.round(f));

function check(G, J) {
  const bad = w => { throw E(`the data does not match its record (${w})`, 'schema'); };
  if (G.length !== NM * R) bad('grid size');
  for (let i = 0; i < G.length; i++) { const c = G[i]; if (c > 161 && c !== 255) bad('invalid code ' + c); }
  if (!J || typeof J !== 'object' || Object.keys(J).join() !== 'schema,source,units,scale,bands,clip_row,clip_time,clip,P5,P50,P95') bad('keys');
  if (J.schema !== 'me-signals-soundscape-1' || JSON.stringify(J.source) !== SRC || J.units !== 'dB re 1 uPa^2/Hz' || J.scale !== 0.1) bad('identity');
  if (J.bands !== NB || J.clip_row !== CLIP || J.clip_time !== '12:06') bad('axes');
  for (const k of ['clip', 'P5', 'P50', 'P95']) if (!Array.isArray(J[k]) || J[k].length !== NB || !J[k].every(v => Number.isInteger(v) && v >= 300 && v <= 1400)) bad(k);
  if (META.nb.length !== R || CHK.length !== R) bad('rows');
}
function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }
function clearView() { view.hidden = true; view.inert = false; view.style.visibility = ''; view.innerHTML = ''; S.G = S.J = S.g = null; }
function fail(gen, why, kind) {
  if (gen !== S.gen) return;
  retire(); clearView(); S.state = 'failed'; S.why = why; S.kind = kind;
  const again = kind !== 'integrity' && kind !== 'schema';
  status.textContent = kind === 'draw' ? `The day view could not be drawn (${why}); it has been withdrawn.`
    : again ? `The day view could not be loaded (${why}). Nothing is drawn.` : `The day view’s data did not match its record (${why}). Nothing is drawn; no retry.`;
  retry.hidden = !again; retry.disabled = false; retry.textContent = 'Try again';
}
function close(msg) {
  if (S.state === 'idle') return;
  retire(); clearView(); S.state = 'idle'; S.why = S.kind = '';
  retry.hidden = false; retry.disabled = false; retry.textContent = 'Show the whole day';
  status.textContent = msg || 'Released. Nothing is loaded.';
}
async function readCapped(r, cap) {
  const big = () => E('a data file is larger than expected', 'integrity');
  if (+r.headers.get('content-length') > cap) { try { await r.body.cancel(); } catch (e) { /* ignore */ } throw big(); }
  const rd = r.body.getReader(), parts = []; let tot = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; tot += value.byteLength;
    if (tot > cap) { try { await rd.cancel(); } catch (e) { /* ignore */ } throw big(); } parts.push(value); }
  const out = new Uint8Array(tot); let o = 0; for (const v of parts) { out.set(v, o); o += v.byteLength; } return out.buffer;
}
async function get(pin, ctl) {
  let r; try { r = await fetch(DIR + pin[0], { signal: ctl.signal, cache: 'no-cache' }); } catch (e) { throw E('a file could not be fetched', 'network'); }
  if (!r.ok) throw E(`data file: HTTP ${r.status}`, 'network');
  const b = await readCapped(r, pin[1]);
  if (b.byteLength !== pin[1] || await hex(b) !== pin[2]) throw E('a data file does not match its fingerprint', 'integrity');
  return b;
}
async function open(t0) {
  retire(); clearView();
  const gen = S.gen, ctl = new AbortController(); S.ctl = ctl; S.state = 'loading'; S.why = S.kind = '';
  retry.hidden = true; status.textContent = 'Loading the whole day (about 0.25 MB)…';
  const LATE = 'it took longer than 15 seconds', left = () => DEADLINE_MS - (performance.now() - t0);
  const timer = setTimeout(() => fail(gen, LATE, 'timeout'), Math.max(0, left()));
  const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;
  try {
    const [gb, jb] = await Promise.all([get(META.bin, ctl), get(META.json, ctl)]);
    if (!alive()) return;
    let J; try { J = JSON.parse(new TextDecoder().decode(jb)); } catch (e) { throw E('the data does not match its record (parse)', 'schema'); }
    const G = new Uint8Array(gb); check(G, J);
    if (!alive()) return;
    S.G = G; S.J = J; S.m = CLIP; S.r = 100;
    try { view.style.visibility = 'hidden'; view.inert = true; view.hidden = false; build(); draw(); spec(); }
    catch (e) { throw E('a drawing step failed', 'draw'); }
    if (!alive()) return;
    if (left() < 0) throw E(LATE, 'timeout');
    clearTimeout(timer); S.ctl = null; S.state = 'ready';
    view.style.visibility = ''; view.inert = false;
    status.textContent = 'Loaded: NOAA’s published levels for every minute of 15 November 2020 at NRS11 (HMD v3). Not the recording.';
  } catch (e) {
    clearTimeout(timer);
    if (!alive()) return;
    fail(gen, e.message || 'unknown error', e.kind || 'network');
  }
}

// ---------- view
const guard = f => ev => { if (S.state !== 'ready') return; try { f(ev); } catch (e) { fail(S.gen, 'a drawing step failed', 'draw'); } };
function build() {
  view.innerHTML = `
<div class="sdd-box" id="sdd-box"><canvas id="sdd-day" tabindex="0" role="application" aria-label="Day picture. Arrows: a minute or a row; Shift+arrows: ten minutes; Page Up/Down: an hour; Home/End: first/last minute." aria-describedby="sdd-read"></canvas><div class="sdd-mk" id="sdd-clipmk" aria-hidden="true"></div><div class="sdd-mk sdd-selmk" id="sdd-selmk" aria-hidden="true"></div></div>
<div class="sdd-xax" aria-hidden="true">${[0, 6, 12, 18, 24].map(h => `<span style="left:${h / 24 * 100}%;transform:translateX(-${h / 24 * 100}%)">${String(h).padStart(2, '0')}:00</span>`).join('')}</div>
<div class="sdd-ctl"><button type="button" data-d="m-1">◀ Minute</button><button type="button" data-d="m1">Minute ▶</button><button type="button" data-d="r-1">▼ Row</button><button type="button" data-d="r1">Row ▲</button><button type="button" id="sdd-jump">Jump to the recording’s minute</button><button type="button" id="sdd-hear">Hear this minute</button></div>
<p class="sdd-read" id="sdd-read" aria-live="polite"></p>
<div class="sdd-spec"><svg id="sdd-spec" role="img" aria-label="The recording’s minute against the central 90 % of this day’s minute values"></svg></div>`;
  const on = (e, t, f) => e.addEventListener(t, guard(f)), c = $('sdd-day');
  on(c, 'keydown', onKey); on(c, 'pointerdown', onPointer);
  view.querySelectorAll('[data-d]').forEach(b => on(b, 'click', () => { const d = b.dataset.d; d[0] === 'm' ? select(S.m + +d.slice(1), S.r) : select(S.m, S.r + +d.slice(1)); }));
  on($('sdd-jump'), 'click', () => { select(CLIP, S.r); c.focus(); });
  on($('sdd-hear'), 'click', () => { const v = $('sd-v1'); if (v) v.click(); });
}
function geom() {
  const dpr = Math.max(1, Math.min(3, Math.round(window.devicePixelRatio || 1))), cw = Math.max(300, Math.floor($('sdd-box').getBoundingClientRect().width) || 720);
  const px = cw * dpr, rh = RH * dpr, strip = 6 * dpr;
  return { dpr, cw, px, rh, h: R * rh + strip, strip };
}
function draw() {
  const g = S.g = geom(), c = $('sdd-day'), G = S.G;
  c.width = g.px; c.height = g.h; c.style.width = g.cw + 'px'; c.style.height = g.h / g.dpr + 'px';
  const ctx = c.getContext('2d'); ctx.imageSmoothingEnabled = false;
  const img = ctx.createImageData(g.px, g.h), d = img.data;
  for (let x = 0; x < g.px; x++) {
    const m0 = Math.floor(x * NM / g.px), m1 = Math.max(m0, Math.floor((x + 1) * NM / g.px) - 1);
    for (let r = 0; r < R; r++) {
      let best = -1, code = 0;
      for (let m = m0; m <= m1; m++) { const v = G[m * R + r], k = rank(v); if (k > best) { best = k; code = v; } }
      const col = rgb(code), y0 = (R - 1 - r) * g.rh;
      for (let y = y0; y < y0 + g.rh; y++) { const j = 4 * (y * g.px + x); d[j] = col[0]; d[j + 1] = col[1]; d[j + 2] = col[2]; d[j + 3] = 255; }
    }
    let sh = false; for (let m = m0; m <= m1; m++) if (SHORT.has(m)) sh = true;
    for (let y = R * g.rh; y < g.h; y++) { const j = 4 * (y * g.px + x), v = sh && y > R * g.rh + g.dpr ? 230 : 5; d[j] = d[j + 1] = d[j + 2] = v; d[j + 3] = 255; }
  }
  ctx.putImageData(img, 0, 0);
  const cm = $('sdd-clipmk'); cm.style.left = (CLIP / NM * g.cw) + 'px'; cm.style.width = Math.max(1, g.cw / NM) + 'px'; cm.style.height = R * RH + 'px';
  S.dirty = false; mark();
}
function mark() {
  const g = S.g, sm = $('sdd-selmk'), m = S.m, r = S.r, code = S.G[m * R + r], n = META.nb.charCodeAt(r) - 48, ck = CHK[r], sh = SHORT.get(m);
  sm.style.left = (m / NM * g.cw - 2) + 'px'; sm.style.width = Math.max(1, g.cw / NM) + 4 + 'px';
  sm.style.top = ((R - 1 - r) * RH - 2) + 'px'; sm.style.height = RH + 4 + 'px';
  const L = level(code), avg = `Mother Earth’s average of ${n} NOAA band${n > 1 ? 's' : ''}`;
  const val = code === 0 ? `below 40 ${U} (${avg})` : code === 255 ? `above 120 ${U} (${avg})`
    : `${L.toFixed(1)} ${U} (${avg}, rounded to 0.5 dB; ±0.25 dB from rounding, separate from measurement and calibration uncertainty)`;
  const chk = ck === 2 ? 'within 10–435 Hz, where the recording was checked' : ck === 1 ? 'partly checked: this row mixes bands inside and above 10–435 Hz' : 'above 435 Hz: not checked against the recording';
  $('sdd-read').textContent = `${hhmm(m)} UTC (nominal${sh && sh[1] ? '; NOAA prints ' + sh[1] : ''})${m === CLIP ? ', the recording’s minute' : ''} · row ${fq(edge(r))}–${fq(edge(r + 1))} Hz: ${val} · ${chk} · unlabelled NOAA per-minute column: ${sh ? sh[0] : 60}`;
}
function spec() {
  const J = S.J, W = 640, H = 260, L = 44, Rr = 8, T = 10, B = 34, pw = W - L - Rr, ph = H - T - B;
  const X = f => L + Math.log(f / LO) / Math.log(2000 / LO) * pw, Y = v => T + (1 - (Math.max(40, Math.min(120, v / 10)) - 40) / 80) * ph;
  const pts = k => J[k].map((v, i) => `${X(bandF(i)).toFixed(1)},${Y(v).toFixed(1)}`);
  const out = [`<polygon points="${pts('P95').join(' ')} ${pts('P5').reverse().join(' ')}" fill="#3b518b" fill-opacity="0.55"/>`,
    `<polyline points="${pts('P50').join(' ')}" fill="none" stroke="#aab2bd" stroke-dasharray="4 3"/>`, `<polyline id="sdd-clipline" points="${pts('clip').join(' ')}" fill="none" stroke="#fde725" stroke-width="1.2"/>`];
  for (const v of [40, 60, 80, 100, 120]) out.push(`<line x1="${L}" x2="${W - Rr}" y1="${Y(v * 10)}" y2="${Y(v * 10)}" stroke="#2a2f38"/><text x="${L - 4}" y="${Y(v * 10) + 4}" text-anchor="end">${v}</text>`);
  for (const f of [10, 20, 50, 100, 200, 500, 1000, 2000]) out.push(`<text x="${X(f)}" y="${H - B + 14}" text-anchor="middle">${f < 1000 ? f : f / 1000 + 'k'}</text>`);
  const bx = X(435), by = H - B + 22;
  out.push(`<path id="sdd-bracket" d="M${X(10)} ${by - 4}V${by}H${bx}V${by - 4}" fill="none" stroke="#e2b65e"/><text x="${(X(10) + bx) / 2}" y="${by + 10}" text-anchor="middle" fill="#e2b65e">10–435 Hz: checked against the recording</text>`,
    `<text x="${L}" y="${T - 1}">${U} · Hz (log)</text>`);
  const s = $('sdd-spec'); s.setAttribute('viewBox', `0 0 ${W} ${H + 12}`); s.innerHTML = out.join('');
}
function select(m, r) { S.m = Math.max(0, Math.min(NM - 1, m)); S.r = Math.max(0, Math.min(R - 1, r)); mark(); }
function onKey(ev) {
  const k = ev.key, st = ev.shiftKey ? 10 : 1, d = { ArrowRight: [st, 0], ArrowLeft: [-st, 0], ArrowUp: [0, 1], ArrowDown: [0, -1], PageUp: [60, 0], PageDown: [-60, 0] }[k];
  if (d) { ev.preventDefault(); select(S.m + d[0], S.r + d[1]); } else if (k === 'Home') { ev.preventDefault(); select(0, S.r); } else if (k === 'End') { ev.preventDefault(); select(NM - 1, S.r); }
}
function onPointer(ev) {
  const b = $('sdd-day').getBoundingClientRect(), x = ev.clientX - b.left, y = ev.clientY - b.top;
  if (x < 0 || y < 0 || x >= b.width || y >= R * RH) return;
  select(Math.floor(x / b.width * NM), R - 1 - Math.floor(y / RH)); $('sdd-day').focus();
}
// zero-size (a hidden subject in the Unified Workspace host): defer; the next real size redraws (Stage 2.a)
let rz = 0; if (window.ResizeObserver) new ResizeObserver(() => { if (rz || S.state !== 'ready') return; if (!view.clientWidth) { S.dirty = true; return; } rz = requestAnimationFrame(() => { rz = 0;
  if (!view.clientWidth) { S.dirty = true; return; } if (document.hidden) { S.dirty = true; return; } S.dirty = false; if (S.G) { try { draw(); } catch (e) { fail(S.gen, 'a drawing step failed', 'draw'); } } }); }).observe(view);
document.addEventListener('visibilitychange', () => {
  if (document.hidden && S.state === 'loading') close('Stopped: the page was hidden. Nothing is drawn; open it again to load.');
  else if (!document.hidden && S.state === 'ready' && S.dirty && view.clientWidth) { S.dirty = false; try { draw(); } catch (e) { fail(S.gen, 'a drawing step failed', 'draw'); } }
});
window.__sgSoundscape = Object.freeze({ open: t0 => { open(typeof t0 === 'number' ? t0 : performance.now()); }, close });
})();
