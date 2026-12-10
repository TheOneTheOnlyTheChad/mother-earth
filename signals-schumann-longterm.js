/* Signals §8 C3, lazy and SRI-pinned. Contract: C3 assessment rev 2 §5–§6; Chad's D1–D9 (10 Dec 2026). */
(() => {
'use strict';
const $ = id => document.getElementById(id);
/* BEGIN BUILDER DATA */
const PIN = ["nck-f1-1994-2014-monthly-hourly.json",36969,"606f92302fcdde9774efdb95256088c889d5c54da360fdd9944d13d954458bb2"];
/* END BUILDER DATA */
const DIR = 'assets/signals/schumann-longterm/', DEADLINE_MS = 15000, NM = 252, NH = 24, WIN = 84, LO = 7.74, HI = 8.06, WIDE_MIN = 756;
const SOURCE = '{"doi":"10.5281/zenodo.13220677","version":"2.0","file":"NCK_f1_1994-2014.txt","licence":"CC-BY-4.0","station":"NCK 47.6N 16.7E","component":"Ez","mode":1}';
const QTY = 'published monthly mean of the hourly mode-1 peak frequency, for each UT hour';
const WBY = 'Mother Earth (identical published monthly rows; the source material checked does not explain the match)';
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const key = m => `${1994 + Math.floor(m / 12)}-${String(m % 12 + 1).padStart(2, '0')}`, idx = k => (+k.slice(0, 4) - 1994) * 12 + +k.slice(5) - 1;
const name = m => `${MON[m % 12]} ${1994 + Math.floor(m / 12)}`, hh = h => String(h).padStart(2, '0') + ' UT';
const PAIRS = [['1994-12', '1998-12'], ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map(m => ['1995-0' + m, '1999-0' + m]), ['2008-02', '2008-03'], ['2012-08', '2012-09']];
const WH = JSON.stringify(PAIRS.flatMap(([a, b]) => [{ month: a, pair: b }, { month: b, pair: a }]).sort((x, y) => x.month < y.month ? -1 : 1));
const S = { state: 'idle', why: '', kind: '', gen: 0, ctl: null, D: null, pair: null, m: 0, h: 0, win: 0, wide: true, g: null };
window.__sgSchumannLTState = Object.freeze({ get state() { return S.state; }, get why() { return S.why; }, get kind() { return S.kind; },
  get gen() { return S.gen; }, get sel() { return { m: S.m, h: S.h }; }, get win() { return S.win; }, get wide() { return S.wide; } });
const status = $('sl-status'), retry = $('sl-retry'), view = $('sl-view');
const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
const E = (m, kind) => Object.assign(new Error(m), { kind });

function check(D) {   // schema before anything is shown
  const bad = w => { throw E(`the data file is not valid (${w})`, 'schema'); };
  if (!D || typeof D !== 'object' || Array.isArray(D)) bad('not an object');
  if (Object.keys(D).join() !== 'schema,source,quantity,units,first,months,hours,withheld_by,withheld,values') bad('keys');
  if (D.schema !== 'me-signals-schumann-longterm-1' || JSON.stringify(D.source) !== SOURCE || D.quantity !== QTY || D.withheld_by !== WBY) bad('identity');
  if (D.units !== 'Hz' || D.first !== '1994-01' || D.months !== NM || D.hours !== NH) bad('axes');
  if (JSON.stringify(D.withheld) !== WH) bad('withheld months');
  const w = new Set(D.withheld.map(x => x.month));
  if (!Array.isArray(D.values) || D.values.length !== NM) bad('rows');
  D.values.forEach((r, m) => {
    if (!Array.isArray(r) || r.length !== NH) bad(key(m) + ' length');
    if (w.has(key(m)) ? !r.every(v => v === null) : !r.every(v => typeof v === 'number' && Number.isFinite(v) && v >= 7 && v <= 9)) bad(key(m) + ' values');
  });
}

function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }
function clearView() { view.hidden = true; view.inert = false; view.style.visibility = ''; view.innerHTML = ''; S.D = null; S.g = null; }
function fail(gen, why, kind) {
  if (gen !== S.gen) return;
  retire(); clearView(); S.state = 'failed'; S.why = why; S.kind = kind;
  const again = kind !== 'integrity' && kind !== 'schema';
  status.textContent = kind === 'draw' ? `Drawing failed (${why}); the explanation and withheld list stay available.`
    : `Couldn’t load the 21 years (${why}). Nothing is drawn.` + (again ? '' : ' No retry: the same file would fail again.');
  retry.hidden = !again; retry.disabled = false; retry.textContent = 'Try again';
}
function close(msg) {   // switch, leave or pagehide: the outgoing attempt can no longer change anything
  if (S.state === 'idle') return;
  retire(); clearView(); S.state = 'idle'; S.why = ''; S.kind = '';
  retry.hidden = false; retry.disabled = false; retry.textContent = 'Show the 21 years';
  status.textContent = msg || 'Released. Nothing is loaded.';
}
async function readCapped(r, cap) {
  const big = () => E('stopped reading the data file: larger than expected', 'integrity');
  if (+r.headers.get('content-length') > cap) { try { await r.body.cancel(); } catch (e) { /* ignore */ } throw big(); }
  if (!r.body || !r.body.getReader) { const b = await r.arrayBuffer(); if (b.byteLength > cap) throw big(); return b; }
  const rd = r.body.getReader(), parts = []; let tot = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; tot += value.byteLength;
    if (tot > cap) { try { await rd.cancel(); } catch (e) { /* ignore */ } throw big(); } parts.push(value); }
  const out = new Uint8Array(tot); let o = 0; for (const v of parts) { out.set(v, o); o += v.byteLength; } return out.buffer;
}
async function open(t0) {
  retire(); clearView();
  const gen = S.gen, ctl = new AbortController(); S.ctl = ctl; S.state = 'loading'; S.why = ''; S.kind = '';
  retry.hidden = true; status.textContent = 'Loading 21 years of monthly values (about 37 KB)…';
  const LATE = 'it took longer than 15 seconds', left = () => DEADLINE_MS - (performance.now() - t0);
  const timer = setTimeout(() => fail(gen, LATE, 'timeout'), Math.max(0, left()));
  const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;
  try {
    let r;
    try { r = await fetch(DIR + PIN[0], { signal: ctl.signal, cache: 'no-cache' }); }
    catch (e) { throw E('the data file could not be fetched', 'network'); }
    if (!r.ok) throw E(`data file: HTTP ${r.status}`, 'network');
    const buf = await readCapped(r, PIN[1]);
    if (!alive()) return;
    if (buf.byteLength !== PIN[1] || await hex(buf) !== PIN[2]) throw E('the data file does not match its fingerprint', 'integrity');
    if (!alive()) return;
    let D; try { D = JSON.parse(new TextDecoder().decode(buf)); } catch (e) { throw E('the data file is not valid (parse)', 'schema'); }
    check(D);
    if (!alive()) return;
    S.D = D; S.pair = Object.fromEntries(D.withheld.map(x => [idx(x.month), idx(x.pair)])); S.m = 0; S.h = 0; S.win = 0;
    try { view.style.visibility = 'hidden'; view.inert = true; view.hidden = false; build(); draw(); }
    catch (e) { throw E('the grid could not be drawn', 'draw'); }
    if (!alive()) return;
    if (left() < 0) throw E(LATE, 'timeout');
    clearTimeout(timer); S.ctl = null; S.state = 'ready';
    view.style.visibility = ''; view.inert = false;   // commit
    status.textContent = 'Loaded: 21 years of published monthly means, mode 1, Nagycenk (Zenodo 13220677 v2.0); 24 months withheld by Mother Earth.';
  } catch (e) {
    clearTimeout(timer);
    if (!alive()) return;
    fail(gen, e.message || 'unknown error', e.kind || 'network');
  }
}

// ---------- view
const STOPS = [[68, 1, 84], [59, 82, 139], [33, 144, 141], [93, 201, 99], [253, 231, 37]];
function colour(v) {
  const t = Math.max(0, Math.min(1, (v - LO) / (HI - LO))) * 4, i = Math.min(3, Math.floor(t)), f = t - i, a = STOPS[i], b = STOPS[i + 1];
  return '#' + a.map((x, j) => Math.round(x + (b[j] - x) * f).toString(16).padStart(2, '0')).join('');
}
const guard = f => ev => { if (S.state !== 'ready') return; try { f(ev); } catch (e) { fail(S.gen, 'the grid could not be drawn', 'draw'); } };
function build() {
  view.innerHTML = `
<div class="sg-fig">
<div class="sl-ctl" id="sl-win" hidden><button type="button" id="sl-prev">Earlier</button><span id="sl-wtext"></span><button type="button" id="sl-next">Later</button></div>
<div class="sl-box"><svg id="sl-svg" tabindex="0" role="application" aria-label="Monthly grid: left and right arrows move one month, up and down one UT hour, Page Up and Page Down twelve months, Home and End the first and last month shown." aria-describedby="sl-read"></svg></div>
<div class="sl-ctl"><button type="button" data-d="m-1">◀ Month</button><button type="button" data-d="m1">Month ▶</button><button type="button" data-d="h-1">▲ Hour</button><button type="button" data-d="h1">Hour ▼</button></div>
<p class="sl-read" id="sl-read" aria-live="polite"></p></div>`;
  const svg = $('sl-svg'), on = (e, t, f) => e.addEventListener(t, guard(f)); on(svg, 'keydown', onKey); on(svg, 'pointerdown', onPointer);
  on($('sl-prev'), 'click', () => setWin(S.win - 1)); on($('sl-next'), 'click', () => setWin(S.win + 1));
  view.querySelectorAll('[data-d]').forEach(b => on(b, 'click', () => { const d = b.dataset.d; d[0] === 'm' ? move(+d.slice(1), 0) : move(0, +d.slice(1)); }));
}
const span = () => S.wide ? [0, NM] : [S.win * WIN, S.win * WIN + WIN];
function geom() {
  const w = Math.max(300, Math.round(view.getBoundingClientRect().width) || 720), L = 44, R = 8, T = 8, rh = 10, pw = w - L - R;
  S.wide = pw >= WIDE_MIN;
  const [a, z] = span();
  return { w, h: T + NH * rh + 44, L, R, T, rh, pw, a, z, cw: pw / (z - a) };
}
function draw() {
  const D = S.D, g = S.g = geom(), svg = $('sl-svg'), out = [];
  svg.setAttribute('viewBox', `0 0 ${g.w} ${g.h}`);
  out.push('<defs><pattern id="sl-hatch" patternUnits="userSpaceOnUse" width="6" height="6"><rect width="6" height="6" fill="#20252d"/><path d="M0 6L6 0" stroke="#8a929c" stroke-width="1"/></pattern></defs>');
  for (let m = g.a; m < g.z; m++) {
    const x = g.L + (m - g.a) * g.cw, r = D.values[m];
    if (r[0] === null) { out.push(`<rect class="sl-wh" data-m="${m}" x="${x.toFixed(2)}" y="${g.T}" width="${g.cw.toFixed(2)}" height="${NH * g.rh}" fill="url(#sl-hatch)"/>`); continue; }
    for (let h = 0; h < NH; h++) out.push(`<rect x="${x.toFixed(2)}" y="${g.T + h * g.rh}" width="${(g.cw + 0.3).toFixed(2)}" height="${g.rh + 0.3}" fill="${colour(r[h])}"/>`);
  }
  for (let h = 0; h < NH; h += 3) out.push(`<text x="${g.L - 4}" y="${g.T + h * g.rh + 8}" text-anchor="end">${String(h).padStart(2, '0')} UT</text>`);
  const yb = g.T + NH * g.rh, step = g.cw * 12 >= 34 ? 1 : 3;
  for (let m = g.a; m < g.z; m += 12) { const y = 1994 + m / 12, x = g.L + (m - g.a) * g.cw;
    out.push(`<line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${yb}" y2="${yb + 4}" stroke="#aab2bd"/>`);
    if ((y - 1994) % step === 0) out.push(`<text x="${(x + 1).toFixed(1)}" y="${yb + 16}">${y}</text>`); }
  const kx = g.L, kw = Math.min(180, g.pw - 120), ky = yb + 24;
  out.push(`<defs><linearGradient id="sl-grad">${STOPS.map((c, i) => `<stop offset="${i / 4}" stop-color="rgb(${c})"/>`).join('')}</linearGradient></defs>`,
    `<rect x="${kx}" y="${ky}" width="${kw}" height="8" fill="url(#sl-grad)"/><text x="${kx}" y="${ky + 19}">${LO.toFixed(2)}</text><text x="${kx + kw}" y="${ky + 19}" text-anchor="end">${HI.toFixed(2)} Hz</text>`,
    `<rect x="${kx + kw + 12}" y="${ky}" width="12" height="8" fill="url(#sl-hatch)"/><text x="${kx + kw + 28}" y="${ky + 8}">withheld</text>`,
    '<rect id="sl-sel" fill="none" stroke="#fff" stroke-width="2"/><rect id="sl-sel2" fill="none" stroke="#000" stroke-width="1"/>');
  svg.innerHTML = out.join('');
  const wb = $('sl-win'); wb.hidden = S.wide;
  if (!S.wide) { $('sl-wtext').textContent = `Showing ${1994 + S.win * 7}–${2000 + S.win * 7}, window ${S.win + 1} of 3`; $('sl-prev').disabled = S.win === 0; $('sl-next').disabled = S.win === 2; }
  mark();
}
function mark() {
  const g = S.g, x = g.L + (S.m - g.a) * g.cw, y = g.T + S.h * g.rh, a = $('sl-sel'), b = $('sl-sel2'), r = S.D.values[S.m];
  const cw = Math.max(g.cw, 3);
  a.setAttribute('x', (x - 1).toFixed(2)); a.setAttribute('y', y - 1); a.setAttribute('width', (cw + 2).toFixed(2)); a.setAttribute('height', g.rh + 2);
  b.setAttribute('x', (x - 2.5).toFixed(2)); b.setAttribute('y', y - 2.5); b.setAttribute('width', (cw + 5).toFixed(2)); b.setAttribute('height', g.rh + 5);
  $('sl-read').textContent = r[0] === null
    ? `${name(S.m)}, ${hh(S.h)} (month ${S.m + 1} of ${NM}): Withheld by Mother Earth: this published monthly row is identical to ${name(S.pair[S.m])}; the source material checked does not explain the match.`
    : `${name(S.m)}, ${hh(S.h)} (month ${S.m + 1} of ${NM}): ${r[S.h].toFixed(3)} Hz (published monthly mean).`;
}
function setWin(w) { if (S.wide || w < 0 || w > 2 || w === S.win) return; S.win = w; S.m = w * WIN + (S.m % WIN); draw(); }
function select(m, h) {
  m = Math.max(0, Math.min(NM - 1, m)); h = Math.max(0, Math.min(NH - 1, h));
  const w = Math.floor(m / WIN); S.m = m; S.h = h;
  if (!S.wide && w !== S.win) { S.win = w; draw(); } else mark();
}
const move = (dm, dh) => select(S.m + dm, S.h + dh);
function onKey(ev) {
  const [a, z] = span(), k = ev.key, d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1], PageUp: [12, 0], PageDown: [-12, 0] }[k];
  if (d) { ev.preventDefault(); move(...d); } else if (k === 'Home') { ev.preventDefault(); select(a, S.h); } else if (k === 'End') { ev.preventDefault(); select(z - 1, S.h); }
}
function onPointer(ev) {
  const b = $('sl-svg').getBoundingClientRect(), g = S.g, x = (ev.clientX - b.left) / b.width * g.w, y = (ev.clientY - b.top) / b.height * g.h;
  if (x < g.L || y < g.T || y >= g.T + NH * g.rh) return;
  select(g.a + Math.min(g.z - g.a - 1, Math.floor((x - g.L) / g.cw)), Math.floor((y - g.T) / g.rh)); $('sl-svg').focus();
}
let rz = 0; if (window.ResizeObserver) new ResizeObserver(() => { if (rz || S.state !== 'ready') return; rz = requestAnimationFrame(() => { rz = 0;
  if (S.D) { try { const was = S.wide; draw(); if (was !== S.wide && !S.wide) { S.win = Math.floor(S.m / WIN); draw(); } } catch (e) { fail(S.gen, 'the grid could not be drawn', 'draw'); } } }); }).observe(view);

window.__sgSchumannLT = Object.freeze({ open: t0 => { open(typeof t0 === 'number' ? t0 : performance.now()); }, close });
})();
