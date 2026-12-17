/* Mother Earth · Signals §9 Earth's magnetic field: Hermanus (HER) one-minute X, Y, Z, 10-12 May 2024 UTC (branch preview; loaded on Open, SRI-pinned).
 * Assessment rev 2 (GPT recheck PASS); Chad's D1-D11, 4 Dec 2026. Lifecycle as section 7: one 15 s deadline (rechecked before reveal), capped
 * read, length and hash before parse, then schema; one generation per Open; integrity/schema failures terminal, network/timeout/draw retryable.
 * Values are integer tenths of a nT, delta-coded; every entry must be a safe integer and the file is gap-free (no gap encoding). */
(() => {
'use strict';
const $ = id => document.getElementById(id);
/* BEGIN BUILDER DATA */
const PINS = {"data":["her-2024-05-10-12-min.json",38500,"d413cb518d8c356ed135ae2757a3cc3ea8b23b7b268c5c1ca006446319596fb9"]};
/* END BUILDER DATA */
const DIR = 'assets/signals/magnetic/', DEADLINE_MS = 15000, N = 4320, SPAN = 6000, T0 = Date.UTC(2024, 4, 10);
const KEYS = '["schema","source","interval","cadence_s","units","encoding","n","components","position","summary","x","y","z"]';
const SOURCE = '{"observatory":"HER","station":"Hermanus, South Africa","institute":"South African National Space Agency (SANSA) Space Science","via":"INTERMAGNET data portal (BGS Edinburgh GIN)","licence":"CC-BY-NC-4.0","state":"definitive","publication_date":"2025-07-01","request":"https://imag-data.bgs.ac.uk/GIN_V1/GINServices?Request=GetData&format=iaga2002&testObsys=0&observatoryIagaCode=HER&samplesPerDay=minute&orientation=Native&recordTermination=UNIX&dataStartDate=2024-05-10&dataDuration=3&publicationState=definitive","raw_sha256":"39a4fe09eb6810da6b8b8d14176ea467dc7144afc3802c0273f0c91b77b96376"}';
const IDENT = '{"interval":["2024-05-10T00:00Z","2024-05-12T23:59Z"],"cadence_s":60,"units":"nT","encoding":"delta-int-0.1nT","n":4320,"components":{"x":"X, geographic north","y":"Y, geographic east","z":"Z, vertically down"},"position":{"lat":-34.425,"lon":19.225,"elev_m":26,"basis":"as reported in the provider\'s file header"}}';
const COMP = [['x', 'X (north)', '#6fb7ef'], ['y', 'Y (east)', '#e2b65e'], ['z', 'Z (down)', '#9ad28a']];
const S = { state: 'idle', why: '', kind: '', gen: 0, ctl: null, V: null, sel: 0, hmin: 0 };
window.__sgMagneticState = Object.freeze({ get state() { return S.state; }, get why() { return S.why; }, get kind() { return S.kind; },
  get gen() { return S.gen; }, get sel() { return S.sel; }, get hmin() { return S.hmin; } });
const btn = $('sm-open'), status = $('sm-status'), view = $('sm-view'), LABEL = btn.textContent;
const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
const lo600 = (mn, mx) => Math.floor(((mn + mx) / 2 - SPAN / 2) / 100) * 100;   // window's lower edge, 0.1 nT units, floored to 10 nT

// ---------- schema and decoding (rev 2 §7.3), before anything is shown
function checkData(D) {
  const bad = w => { throw Object.assign(new Error(`the data file is not valid (${w})`), { kind: 'schema' }); };
  if (!D || typeof D !== 'object' || Array.isArray(D)) bad('not an object');
  if (JSON.stringify(Object.keys(D)) !== KEYS) bad('keys');
  if (D.schema !== 'me-signals-magnetic-1' || JSON.stringify(D.source) !== SOURCE) bad('identity');
  const id = JSON.stringify({ interval: D.interval, cadence_s: D.cadence_s, units: D.units, encoding: D.encoding, n: D.n, components: D.components, position: D.position });
  if (id !== IDENT) bad('interval, cadence, units, encoding or position');
  if (!D.summary || typeof D.summary !== 'object' || JSON.stringify(Object.keys(D.summary)) !== '["x","y","z"]') bad('summary');
  const V = {};
  for (const [c] of COMP) {
    const a = D[c];
    if (!Array.isArray(a) || a.length !== N) bad(c + ' count');
    const out = new Array(N); let s = 0, mn = Infinity, mx = -Infinity;
    for (let i = 0; i < N; i++) {
      if (!Number.isSafeInteger(a[i])) bad(`${c}[${i}] is not a whole number (gap or bad value)`);
      s += a[i]; if (!Number.isSafeInteger(s)) bad(`${c}[${i}] decodes outside the safe range`);
      out[i] = s; if (s < mn) mn = s; if (s > mx) mx = s;
    }
    const sm = D.summary[c];
    if (!Array.isArray(sm) || sm.length !== 4 || sm[0] !== out[0] || sm[1] !== out[N - 1] || sm[2] !== mn || sm[3] !== mx) bad(c + ' decoded values differ from its summary');
    const lo = lo600(mn, mx); if (mn < lo || mx > lo + SPAN) bad(c + ' does not fit the 600 nT span');
    V[c] = out; V[c + 'lo'] = lo;
  }
  let h = 0, best = Infinity;
  for (let i = 0; i < N; i++) { const q = V.x[i] * V.x[i] + V.y[i] * V.y[i]; if (q < best) { best = q; h = i; } }   // lowest H = sqrt(X²+Y²), first if tied
  V.hmin = h; return V;
}

// ---------- lifecycle (as section 7)
function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }
function clearView() { view.hidden = true; view.inert = false; view.style.visibility = ''; view.innerHTML = ''; S.V = null; }
function fail(gen, why, kind) {
  if (gen !== S.gen) return;
  retire(); clearView(); S.state = 'failed'; S.why = why; S.kind = kind;
  const again = kind !== 'integrity' && kind !== 'schema';
  status.textContent = kind === 'draw' ? `Drawing failed (${why}). The chart is not shown; the description and table stay available.`
    : `Couldn’t load the magnetic-field data (${why}). Nothing is drawn.` + (again ? '' : ' The same file would fail again, so there is no retry; reloading the page checks it once more.');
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
  btn.disabled = true; btn.hidden = false; status.textContent = 'Loading the measurements (one file, about 39 KB)…';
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
    const V = checkData(D);
    if (!alive()) return;
    S.V = V; S.hmin = V.hmin; S.sel = V.hmin;
    try { view.style.visibility = 'hidden'; view.inert = true; view.hidden = false; build(); draw(); }
    catch (e) { throw Object.assign(new Error('the chart could not be drawn'), { kind: 'draw' }); }
    if (!alive()) return;
    if (left() < 0) throw Object.assign(new Error(LATE), { kind: 'timeout' });
    clearTimeout(timer); S.ctl = null; S.state = 'ready';
    view.style.visibility = ''; view.inert = false; btn.hidden = true;   // commit
    status.textContent = 'Loaded: three days of one-minute magnetic-field values at Hermanus (definitive, INTERMAGNET).';
  } catch (e) {
    clearTimeout(timer);
    if (!alive()) return;
    fail(gen, e.message || 'the measurements could not be shown', e.kind || 'network');
  }
}

// ---------- view
const p2 = n => String(n).padStart(2, '0');
const nt = v => (v < 0 ? '−' : '') + Math.floor(Math.abs(v) / 10) + '.' + (Math.abs(v) % 10);   // tenths of a nT, shown as stored
const when = k => { const u = new Date(T0 + k * 60000), s = new Date(T0 + k * 60000 + 7200000), hm = d => `${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}`;
  return `${u.getUTCDate()} May 2024, ${hm(u)} UTC (${hm(s)} SAST${s.getUTCDate() !== u.getUTCDate() ? ', ' + s.getUTCDate() + ' May' : ''})`; };
function build() {
  view.innerHTML = `
<div class="sg-fig"><p class="sg-figh">Hermanus, 10–12 May 2024 (UTC): one-minute values of X (north), Y (east) and Z (down). Every trace spans exactly 600 nT, so a change of the same size looks the same in each; only the level differs.</p>
<div class="sm-box" id="sm-box"><svg id="sm-svg" tabindex="0" role="application" aria-label="Magnetic-field chart: arrows move one minute, Page Up/Down one hour, Home/End the ends." aria-describedby="sm-read"></svg></div>
<p class="sm-read" id="sm-read" aria-live="polite"></p></div>`;
  const svg = $('sm-svg'); svg.addEventListener('keydown', onKey); svg.addEventListener('pointerdown', onPointer);
}
function geom() {
  const w = Math.max(320, Math.round($('sm-box').getBoundingClientRect().width) || 720), L = 58, R = 10, T = 8, ph = 120, gap = 22, B = 34;
  return { w, L, R, T, ph, gap, B, pw: w - L - R, h: T + 3 * ph + 2 * gap + B };
}
function draw() {
  const V = S.V, g = S.g = geom(), svg = $('sm-svg'), f1 = x => x.toFixed(1), X = k => g.L + k / (N - 1) * g.pw;
  svg.setAttribute('viewBox', `0 0 ${g.w} ${g.h}`);
  const out = [], yb = g.T + 3 * g.ph + 2 * g.gap;
  COMP.forEach(([c, name, col], j) => {
    const top = g.T + j * (g.ph + g.gap), lo = V[c + 'lo'], Y = v => top + (1 - (v - lo) / SPAN) * g.ph;
    out.push(`<g class="sm-panel" data-c="${c}" data-lo="${lo}" data-top="${top}" data-h="${g.ph}"><rect x="${g.L}" y="${top}" width="${f1(g.pw)}" height="${g.ph}" fill="none" stroke="#1d2531"/>`);
    for (let v = Math.ceil(lo / 1000) * 1000; v <= lo + SPAN; v += 1000) out.push(`<line x1="${g.L}" x2="${f1(g.L + g.pw)}" y1="${f1(Y(v))}" y2="${f1(Y(v))}" stroke="#1d2531"/><text x="${g.L - 4}" y="${f1(Y(v) + 4)}" text-anchor="end">${nt(v).replace('.0', '')}</text>`);
    const pts = []; for (let k = 0; k < N; k++) pts.push(f1(X(k)) + ',' + f1(Y(V[c][k])));
    out.push(`<polyline class="sm-trace" data-c="${c}" points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="1"/><text x="${g.L + 6}" y="${top + 14}" fill="${col}">${name}, nT (600 nT tall)</text></g>`);
  });
  for (let h = 0; h <= 72; h += 6) { const x = X(Math.min(N - 1, h * 60)), day = h % 24 === 0;
    out.push(`<line x1="${f1(x)}" x2="${f1(x)}" y1="${g.T}" y2="${yb}" stroke="${day ? '#2a3442' : '#161d27'}"/>`);
    if (day && (h < 72 || g.w >= 600)) out.push(`<text x="${f1(x)}" y="${yb + 14}" text-anchor="${h ? h === 72 ? 'end' : 'middle' : 'start'}">${h === 72 ? '12 May 23:59' : (10 + h / 24) + ' May'}</text>`); }
  out.push(`<text x="${g.L}" y="${yb + 28}">UTC · one value a minute · not smoothed</text>`);
  out.push(`<line id="sm-cur" x1="0" x2="0" y1="${g.T}" y2="${yb}" stroke="#d8dee6" stroke-dasharray="3 3"/>`);
  svg.innerHTML = out.join('');
  select(S.sel);
}
function readout() {
  const k = S.sel, V = S.V;
  $('sm-read').textContent = `${when(k)}, minute ${k + 1} of ${N}. X (north) ${nt(V.x[k])} nT; Y (east) ${nt(V.y[k])} nT; Z (down) ${nt(V.z[k])} nT.`
    + (k === S.hmin ? ' Lowest horizontal intensity (H, computed from X and Y) in this interval.' : '');
}
function select(k) {
  S.sel = Math.max(0, Math.min(N - 1, k));
  const c = $('sm-cur'), g = S.g; if (c) { const x = (g.L + S.sel / (N - 1) * g.pw).toFixed(1); c.setAttribute('x1', x); c.setAttribute('x2', x); }
  readout();
}
function onKey(ev) {
  const step = { ArrowRight: 1, ArrowLeft: -1, PageUp: 60, PageDown: -60 }[ev.key];
  if (step !== undefined) { ev.preventDefault(); select(S.sel + step); } else if (ev.key === 'Home') { ev.preventDefault(); select(0); } else if (ev.key === 'End') { ev.preventDefault(); select(N - 1); }
}
function onPointer(ev) {
  const b = $('sm-svg').getBoundingClientRect(), g = S.g, x = ((ev.clientX - b.left) / b.width * g.w - g.L) / g.pw * (N - 1);
  select(Math.round(x)); $('sm-svg').focus();
}
// tiles host (D-2): the same release, with the host's message; pagehide unchanged
const rel = m => {   // leave nothing that looks ready: release everything, offer a working Open again
  if (S.state === 'idle') return;
  retire(); clearView(); S.state = 'idle'; S.why = ''; S.kind = '';
  btn.hidden = false; btn.disabled = false; btn.textContent = LABEL;
  status.textContent = m || 'Released when you left the page. Nothing is loaded; open it again to reload.';
};
addEventListener('pagehide', () => rel());
let rz = 0; if (window.ResizeObserver) new ResizeObserver(() => { if (rz || S.state !== 'ready') return; rz = requestAnimationFrame(() => { rz = 0; if (S.V) { try { draw(); } catch (e) { fail(S.gen, 'the chart could not be drawn', 'draw'); } } }); }).observe(view);

window.__sgMagnetic = Object.freeze({ open: t0 => { open(typeof t0 === 'number' ? t0 : performance.now()); }, pause: () => { if (S.state === 'loading') rel('Stopped when you left this subject. Nothing was loaded; open it again to load.'); }, resume() {}, release: m => rel(m) });
})();
