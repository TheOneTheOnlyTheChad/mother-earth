/* Signals §3 C4 directions panel (NDBC 41025, 18–25 Oct 2026), lazy, SRI-pinned. Contract: C4 assessment rev 4 §3.5–§6.4; D1–D14. */
(() => {
'use strict';
const $ = id => document.getElementById(id), B = window.__swellBridge;
const ASSET = 'assets/signals/swelldir/ndbc41025-2026-10-18_24-DIR-R1.json', SIZE = 192506;
const PIN = '9d36bdca110c321a0287ac1f4748a4a4d17f0b16e4818b8e41cec2dddad38d59', SWELL = '1fb5fd1bf36798847e1e41c5eebbac3c90456a87c360974c972cb7fb390ab6bb';
const DEADLINE_MS = 15000, F0 = 0.030, F1 = 0.495, NB = 46, NS = 336, CMP = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
const S = { state: 'idle', why: '', gen: 0, pgen: null, ctl: null, A: null, band: 0, draws: 0, geom: null };
const ST = {}; for (const k of ['state', 'why', 'gen', 'pgen', 'band', 'draws', 'geom']) Object.defineProperty(ST, k, { get: () => S[k], enumerable: true });
window.__sgSwellDirState = Object.freeze(ST);
const btn = $('swd-open'), status = $('swd-status'), view = $('swd-view'), L0 = btn.textContent;
const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sig = r1 => Math.sqrt(2 * (1 - r1 * 0.01)) * 180 / Math.PI;   // Kuik et al. 1988 circular width, degrees
const compass = a => CMP[Math.round(a / 22.5) % 16], q = v => v.toFixed(1);

function check(A, p) {
  const bad = w => { throw new Error(`the directions file does not match its record (${w})`); };
  if (!A || A.schema !== 'me-signals-swelldir-1' || A.nslots !== NS || A.nbands !== NB || A.step_min !== 30) bad('identity');
  if (A.slot0 !== p.slot0 || p.nslots !== NS || !p.source || p.source.sha256 !== SWELL) bad('not aligned with the observation above');
  const sc = A.source && A.source.scale; if (!sc || sc.a1 !== 1 || sc.a2 !== 1 || sc.r1 !== 0.01 || sc.r2 !== 0.01) bad('scale');
  for (const [k, hi] of [['a1', 360], ['a2', 360], ['r1', 100], ['r2', 100]]) {
    if (!Array.isArray(A[k]) || A[k].length !== NS) bad(k);
    for (const r of A[k]) if (r !== null && (!Array.isArray(r) || r.length !== NB || !r.every(v => v === null || (Number.isInteger(v) && v >= 0 && v <= hi)))) bad(k);
  }
  for (let i = 0; i < NS; i++) if (['a2', 'r1', 'r2'].some(k => (A[k][i] === null) !== (A.a1[i] === null))) bad('absent slots');
}
function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }
function clearView() { view.hidden = true; view.innerHTML = ''; S.A = null; S.geom = null; }
function idle(msg, p) {
  retire(); clearView(); S.state = 'idle'; S.why = ''; S.pgen = null;
  btn.hidden = false; btn.textContent = L0; btn.disabled = !p || p.state !== 'ready';
  status.textContent = msg || (btn.disabled ? 'Available once the observation above is loaded.' : 'Not loaded.');
}
function fail(gen, why) {
  if (gen !== S.gen) return;
  retire(); clearView(); S.state = 'failed'; S.why = why;
  status.textContent = `Couldn’t show the wave directions (${why}). The observation above is unaffected.`;
  btn.hidden = false; btn.textContent = 'Try again'; btn.disabled = B.snapshot().state !== 'ready';
}

async function open(t0) {
  const p0 = B.snapshot();
  if (S.state === 'loading' || S.state === 'ready' || p0.state !== 'ready') return;
  retire(); const gen = S.gen, ctl = new AbortController(); S.ctl = ctl; S.state = 'loading'; S.why = ''; S.pgen = p0.generation;
  btn.disabled = true; status.textContent = 'Loading the wave directions…';
  const LATE = 'it took longer than 15 seconds', left = () => DEADLINE_MS - (performance.now() - t0);
  const timer = setTimeout(() => fail(gen, LATE), Math.max(0, left()));
  const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;
  const gate = () => { if (!alive()) return false; if (left() < 0) { fail(gen, LATE); return false; } return true; };
  try {
    const r = await fetch(ASSET, { signal: ctl.signal, cache: 'no-cache' });
    if (!gate()) return; if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const buf = await r.arrayBuffer(); if (!gate()) return;
    if (buf.byteLength !== SIZE || await hex(buf) !== PIN) throw new Error('the file does not match its fingerprint');
    if (!gate()) return;
    const p = B.snapshot();   // read at commit
    if (p.state !== 'ready' || p.generation !== S.pgen) { clearTimeout(timer); if (gen === S.gen) idle('', p); return; }
    const A = JSON.parse(new TextDecoder().decode(buf)); check(A, p); S.A = A; S.band = Math.max(0, peak(p.density));
    view.hidden = false;
    try { draw(p); } catch (e) { throw new Error('the panel could not be drawn'); }
    if (!gate()) return;
    clearTimeout(timer); S.ctl = null; S.state = 'ready'; btn.hidden = true;
    status.textContent = 'Wave directions loaded for the selected half-hour; they follow your selection above.';
  } catch (e) {
    clearTimeout(timer); if (!alive()) return;
    fail(gen, e.name === 'AbortError' ? 'the request was cancelled' : (e.message || 'it could not be shown'));
  }
}
const peak = d => { if (!d) return -1; let m = -1, k = -1; d.forEach((v, j) => { if (v > m) { m = v; k = j; } }); return m > 0 ? k : -1; };

// band state: none (no record), zpk (no positive density), z (reported 0.00), dim (<1 % of peak), ok
function bstate(d, j) { if (!d) return 'none'; const mx = Math.max(...d); if (!(mx > 0)) return 'zpk'; if (d[j] === 0) return 'z'; return d[j] / mx < 0.01 ? 'dim' : 'ok'; }
function cellOf(i, j) { const A = S.A, g = k => A[k][i] && A[k][i][j];
  const a1 = g('a1'), a2 = g('a2'), r1 = g('r1'), r2 = g('r2'); return { a1, a2, r1, r2, mean: a1 !== null && r1 !== 0, sp: a1 !== null && r1 !== null && r1 !== 0, pr: a2 !== null && r2 !== 0 }; }
function readout(p, j) {
  const b = p.bands[j], c = cellOf(p.sel, j), d = p.density, st = bstate(d, j), mx = d ? Math.max(...d) : 0;
  const spread = c.r1 === 0 ? 'mean undefined (r1 = 0)' : c.r1 === null ? 'spread not available' : `spread ${sig(c.r1).toFixed(0)}°`;
  const prin = c.a2 === null ? 'principal not available' : c.r2 === 0 ? 'principal direction undefined (r2 = 0)' : `principal ${c.a2}°`;
  const dens = st === 'zpk' ? 'no positive density in this record' : `density ${d[j].toFixed(2)} m²/Hz (${(d[j] / mx * 100).toFixed(d[j] / mx < 0.1 ? 1 : 0)} % of this record’s peak density)${st === 'z' ? ', reported 0.00' : ''}`;
  return `${b.centre.toFixed(4)} Hz (${q((1 / b.centre))} s): ${c.a1 === null ? 'no direction value' : `coming from ${c.a1}° (${compass(c.a1)})`}; ${spread}; ${prin}; ${dens}`;
}

function draw(p) {
  S.draws++; const ae = document.activeElement, fid = ae && ae !== view && view.contains(ae) ? ae.id : '', op0 = [...view.querySelectorAll('details')].map(d => d.open);
  if (p.density === null) { S.geom = null; view.innerHTML = `<p class="sg-time">No record for this half-hour in the source files. Nothing is filled in.</p>${about()}`; return; }
  const svgW = Math.max(260, (view.clientWidth || 600)), W = svgW, H = 250, L = 52, R = 12, T = 12, Bm = 38, iw = W - L - R, ih = H - T - Bm, per = p.axis === 'T';
  const x = per ? (f => L + (1 / f - 1 / F1) / (1 / F0 - 1 / F1) * iw) : (f => L + (f - F0) / (F1 - F0) * iw), y = a => T + a / 360 * ih;
  const showP = !!($('swd-prin') && $('swd-prin').checked), geom = [];
  let g = [0, 90, 180, 270, 360].map(a => `<line x1="${L}" x2="${W - R}" y1="${q(y(a))}" y2="${q(y(a))}" class="g"/><text x="${L - 6}" y="${q((y(a) + 4))}" text-anchor="end">${['N', 'E', 'S', 'W', 'N'][a / 90]} ${a}°</text>`).join('');
  p.bands.forEach((b, j) => {
    const lo = b.centre - b.width / 2, hi = b.centre + b.width / 2, xa = Math.min(x(lo), x(hi)), xb = Math.max(x(lo), x(hi)), xc = (xa + xb) / 2, c = cellOf(p.sel, j), st = bstate(p.density, j);
    const op = st === 'ok' || st === 'zpk' ? 1 : 0.3, rec = { j, xa, xb, st, mean: c.mean, segs: [], prin: false };
    if (j === S.band) g += `<rect x="${q(xa)}" y="${T}" width="${q((xb - xa))}" height="${ih}" fill="rgba(255,255,255,.08)"/>`;
    if (st === 'z') g += `<rect x="${q(xa)}" y="${T + ih + 2}" width="${q((xb - xa))}" height="3" fill="#5a6372"/>`;
    if (c.sp) { const s = sig(c.r1), lo2 = c.a1 - s, hi2 = c.a1 + s, segs = lo2 < 0 ? [[0, hi2], [360 + lo2, 360]] : hi2 > 360 ? [[lo2, 360], [0, hi2 - 360]] : [[lo2, hi2]];
      segs.forEach(([u, v]) => { g += `<line x1="${q(xc)}" x2="${q(xc)}" y1="${q(y(u))}" y2="${q(y(v))}" stroke="#5cc863" stroke-width="2" opacity="${op}"/>`; }); rec.segs = segs; }
    if (c.mean) g += `<circle cx="${q(xc)}" cy="${q(y(c.a1))}" r="3" fill="#fde725" opacity="${op}"/>`;
    if (showP && c.pr) { g += `<circle cx="${q(xc)}" cy="${q(y(c.a2))}" r="4" fill="none" stroke="#e7c98f" stroke-width="1.5" opacity="${op}"/>`; rec.prin = true; }
    if (c.a1 === null) g += `<text x="${q(xc)}" y="${T + ih - 4}" text-anchor="middle">×</text>`;
    geom.push(rec);
  });
  const narrow = W < 480, ticks = per ? (narrow ? [5, 10, 20, 30] : [5, 10, 15, 20, 25, 30]).map(t => [x(1 / t), `${t} s`]) : (narrow ? [0.1, 0.2, 0.3, 0.4] : [0.05, 0.1, 0.2, 0.3, 0.4]).map(f => [x(f), f.toFixed(2)]);
  S.geom = Object.freeze({ W, per, bands: geom });
  const t = new Date(Date.parse(p.slot0) + p.sel * p.step_min * 60000).toISOString().slice(0, 16).replace('T', ' ');
  view.innerHTML = `<p class="sg-figh">Where the waves were coming from, band by band, ${t} UTC</p>`
    + `<label class="dim"><input type="checkbox" id="swd-prin"${showP ? ' checked' : ''}> Show principal direction (hollow rings)</label>`
    + `<svg id="swd-svg" class="sg-spec" viewBox="0 0 ${W} ${H}" height="${H}" tabindex="0" role="img" aria-labelledby="swd-t" aria-describedby="swd-read"><title id="swd-t">Wave direction (coming from) by ${per ? 'period' : 'frequency'} at ${t} UTC</title>`
    + g + ticks.map(([px, l]) => `<text x="${q(px)}" y="${T + ih + 16}" text-anchor="middle">${l}</text>`).join('')
    + `<text x="${L + iw / 2}" y="${H - 4}" text-anchor="middle" class="al">${per ? 'Wave period (s)' : 'Frequency (Hz)'}</text></svg>`
    + `<p class="dim" id="swd-read" aria-live="polite">${esc(readout(p, S.band))}</p>`
    + `<p class="dim">Dots: mean direction the waves come <b>from</b> (degrees clockwise from true North). Green bars: width of the direction spread, not an error bar. Faded bands have less than 1 % of this record’s peak density: a display choice, not a quality grade. ← → step through bands.</p>`
    + table(p) + about();
  view.querySelectorAll('details').forEach((d, k) => { d.open = !!op0[k]; }); if (fid && $(fid)) $(fid).focus();
}
function table(p) {
  const mx = Math.max(...p.density), rows = p.bands.map((b, j) => { const c = cellOf(p.sel, j), st = bstate(p.density, j), f = v => v === null ? '—' : v;
    const note = [c.r1 === 0 ? 'mean undefined (r1 = 0)' : '', c.r2 === 0 ? 'principal direction undefined (r2 = 0)' : '', { z: 'density reported 0.00', dim: 'below 1 % of peak density', zpk: 'no positive density in this record', ok: '', none: '' }[st]].filter(Boolean).join('; ');
    return `<tr><td>${b.centre.toFixed(4)}</td><td>${b.width.toFixed(3)}</td><td>${f(c.a1)}</td><td>${f(c.a2)}</td><td>${f(c.r1)} (${c.r1 === null ? '—' : (c.r1 / 100).toFixed(2)})</td><td>${f(c.r2)} (${c.r2 === null ? '—' : (c.r2 / 100).toFixed(2)})</td><td>${c.sp ? sig(c.r1).toFixed(1) : '—'}</td><td>${p.density[j].toFixed(2)}</td><td>${mx > 0 ? q(p.density[j] / mx * 100) : '—'}</td><td>${note}</td></tr>`; }).join('');
  return `<details class="sg-tablebox"><summary>Table: this record’s directional values</summary><div id="swd-tw" role="region" aria-label="Directional values table (scrolls sideways)" tabindex="0" style="overflow-x:auto;max-width:100%"><table class="sg-table" id="swd-table"><thead><tr><th scope="col">Band centre (Hz)</th><th scope="col">Band width (Hz)</th><th scope="col">alpha1 (°)</th><th scope="col">alpha2 (°)</th><th scope="col">r1 printed (×0.01)</th><th scope="col">r2 printed (×0.01)</th><th scope="col">Spread (°, computed)</th><th scope="col">Density (m²/Hz)</th><th scope="col">Relative density (% of this record’s peak)</th><th scope="col">Notes</th></tr></thead><tbody>${rows}</tbody></table></div></details>`;
}
function about() {
  return `<details class="sg-about"><summary>About these directions</summary><ul>`
    + `<li>NOAA NDBC publishes four directional values per band. Two are angles: mean direction (alpha1) and principal direction (alpha2), in degrees from true North, clockwise, the direction the waves come <b>from</b>. Two are dimensionless: r1 and r2 (0 to 1), how concentrated the directions are; NDBC prints them in hundredths and they are scaled by 0.01 here.</li>`
    + `<li>The spread is computed by Mother Earth from NDBC’s r1: √(2(1 − r1)), the circular width of Kuik et al. (1988). It describes how widely directions were spread, not how accurate the mean is, and it is not an interval holding a fixed share of the energy. It is close to an ordinary angular spread only when directions are narrowly grouped about one direction.</li>`
    + `<li>The spread is bounded by about 81°. At that limit the first directional resultant is zero; this can happen for evenly spread directions or for opposing wave systems. This number alone does not tell the distribution’s shape. A second wave train from another direction can widen it and shift the mean; instrument noise and buoy motion can also widen it.</li>`
    + `<li>Where r1 is reported as 0, the mean is undefined and no dot is drawn. Where r2 is reported as 0, the principal direction is undefined and its ring is withheld.</li>`
    + `<li>alpha2 comes from the second moment and has a built-in 180° ambiguity, which NDBC resolves toward the mean direction. A principal mark that differs from the mean is not evidence of a second wave train.</li>`
    + `<li>NDBC’s sensor-accuracy page gives no direction accuracy for this buoy’s payload (SCOOP); for other payloads it lists ±10°.</li>`
    + `<li>Historical replay, 18–25 Oct 2026. Not current conditions. One buoy is not a forecast. Credit: NOAA NDBC; display and calculations by Mother Earth; no NOAA endorsement implied.</li></ul></details>`;
}
const guard = f => (...a) => { if (S.state !== 'ready') return; try { f(...a); } catch (e) { fail(S.gen, 'a drawing step failed'); } };
const redraw = guard(() => draw(B.snapshot()));
B.on((type, p) => {
  if (S.state === 'idle' || S.state === 'failed') { if (S.state === 'idle') idle('', p); else btn.disabled = p.state !== 'ready'; return; }
  if (p.state !== 'ready' || p.generation !== S.pgen) { idle(type === 'cleared' ? 'Stopped when the observation above was withdrawn.' : '', p); return; }
  if (S.state === 'ready' && (type === 'selection' || type === 'axis')) { if (type === 'selection') S.band = Math.max(0, peak(p.density)); redraw(); }
});
view.addEventListener('change', ev => { if (ev.target.id === 'swd-prin') redraw(); });
view.addEventListener('keydown', guard(ev => { if (ev.target.id !== 'swd-svg') return; const to = { ArrowRight: S.band + 1, ArrowLeft: S.band - 1, Home: 0, End: NB - 1 }[ev.key];
  if (to === undefined) return; ev.preventDefault(); S.band = Math.max(0, Math.min(NB - 1, to)); draw(B.snapshot()); }));
addEventListener('pagehide', () => { if (S.state === 'loading') idle('Stopped when you left the page. Nothing is shown; you can load it again.', B.snapshot()); });
let lw = 0; if (window.ResizeObserver) new ResizeObserver(() => { const w = view.clientWidth; if (S.state === 'ready' && w !== lw) { lw = w; redraw(); } }).observe(view);
window.__sgSwellDir = Object.freeze({ open, close: m => idle(m, B.snapshot()) });
})();
