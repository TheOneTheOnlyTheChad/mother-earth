/* Mother Earth · Signals §2 Landsat 8 OLI band overlay (C2); loaded on first use, SRI-pinned. */
(() => {
'use strict';
const SM = [['kaolinite-cm9', 1841, '#e2b65e', 'Kaolinite CM9'], ['hematite-gds27', 1521, '#ef6b5b', 'Hematite GDS27'], ['grass-gds91', 6927, '#6fd16f', 'Lawn grass GDS91']];
const NK = ['kaolinite', 'hematite', 'grass'], IDS = ['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7'];
const fin = x => typeof x === 'number' && Number.isFinite(x), f = (x, d) => x.toFixed(d), u01 = v => fin(v) && v >= 0 && v <= 1;
const keys = (o, k) => o && typeof o === 'object' && Object.keys(o).join() === k;
const E = (m, kind) => Object.assign(new Error(m), { kind });

function check(D) {
  const bad = w => { throw new Error(`the band file is not valid (${w})`); };
  if (!keys(D, 'schema,instrument,responses,values,not,bands,samples') || D.schema !== 'me-signals-spectral-oli-1' || D.instrument !== 'Landsat 8 OLI'
    || D.not !== 'Not Landsat 9 OLI-2 responses; not satellite measurements') bad('schema');
  if (!Array.isArray(D.bands) || D.bands.map(b => b && b.id).join() !== IDS.join()) bad('bands');
  for (const b of D.bands) {
    const [lo, hi] = b.halfmax_um || [], [p0, p1] = b.positive_um || [], r = b.response, s0 = b.response_start_um;
    if (!keys(b, 'id,name,usgs_centre_um,usgs_fwhm_um,halfmax_um,positive_um,outside_halfmax_share,response_start_um,response_step_um,response')
      || ![lo, hi, p0, p1, b.usgs_centre_um, b.usgs_fwhm_um, s0].every(fin) || !Array.isArray(r) || r.length < 3 || b.response_step_um !== 0.001
      || !r.every(u01) || Math.max(...r) !== 1 || !(lo < hi && p0 <= lo && hi <= p1 && s0 <= p0 && p1 <= s0 + (r.length - 1) * 0.001 + 1e-9)
      || !u01(b.outside_halfmax_share) || b.outside_halfmax_share === 1) bad(b.id);
  }
  if (!Array.isArray(D.samples) || D.samples.length !== 3) bad('samples');
  let nw = 0;
  D.samples.forEach((s, j) => {
    if (!keys(s, 'id,record,value,errorbar,centre_estimate,withheld') || s.id !== SM[j][0] || s.record !== SM[j][1]
      || ![s.value, s.errorbar, s.centre_estimate].every(a => Array.isArray(a) && a.length === 7) || !Array.isArray(s.withheld)) bad(SM[j][0]);
    const wh = s.withheld.map(w => w.band);
    IDS.forEach((id, k) => { const v = s.value[k], c = s.centre_estimate[k];
      if ((wh.includes(id) ? v !== null : !u01(v)) || !fin(s.errorbar[k]) || s.errorbar[k] < 0 || !(c === null || u01(c))) bad(s.id + ' ' + id); });
    for (const w of s.withheld) { nw++; if (!keys(w, 'band,coverage,usgs_value') || !(w.coverage > 0 && w.coverage < 1) || !fin(w.usgs_value)) bad(s.id + ' withheld'); }
  });
  if (nw !== 1 || (D.samples[0].withheld[0] || {}).band !== 'B5') bad('withheld');
}

async function load(url, pin, signal, cap, hex, alive) {   // cap, length, hash, parse, schema
  let r; try { r = await fetch(url, { signal, cache: 'no-cache' }); } catch (e) { throw E('the band file could not be fetched', 'network'); }
  if (!r.ok) throw E(`HTTP ${r.status}`, 'network');
  const buf = await cap(r, pin[1]); if (!alive()) return null;
  if (buf.byteLength !== pin[1] || await hex(buf) !== pin[2]) throw E('the band file does not match its fingerprint', 'integrity');
  if (!alive()) return null;
  let D; try { D = JSON.parse(new TextDecoder().decode(buf)); check(D); } catch (e) { throw E(e instanceof SyntaxError ? 'the band file is not valid (parse)' : e.message, 'schema'); }
  return D;
}

const bar = (a, z, y, c, h, cls, k) => `<path class="${cls}" data-k="${k}" d="M${a} ${y}H${z}M${a} ${y - h}v${2 * h}M${z} ${y - h}v${2 * h}" stroke="${c}" stroke-width="2"/>`;
const tx = (x, y, t, a = 'middle') => `<text x="${f(x, 1)}" y="${f(y, 1)}" text-anchor="${a}">${t}</text>`;

// D5: bars only on intervals >= 8 px
function layers(D, g, X0, X1, sel) {
  const X = x => g.L + (x - X0) / (X1 - X0) * g.pw, Y = v => f(g.T + (1 - v) * g.ph, 1);
  let u = '', o = '', last = -99;
  D.bands.forEach((b, k) => {
    const a = X(b.halfmax_um[0]), z = X(b.halfmax_um[1]), c = (a + z) / 2;
    u += `<rect class="sf-oli-iv" data-b="${b.id}" x="${f(a, 2)}" y="${g.T}" width="${f(z - a, 2)}" height="${g.ph}" fill="#8a94a3" fill-opacity="${b.id === sel ? 0.34 : 0.17}"/>`;
    if (z - a >= 8) D.samples.forEach((s, j) => { if (s.value[k] !== null) o += bar(f(a, 1), f(z, 1), +Y(s.value[k]), SM[j][2], 3, `sf-oli-bar" data-b="${b.id}`, NK[j]); });
    if (c - last >= 18) { o += tx(c, g.T + 11, b.id).replace('<text', '<text class="sf-oli-lab"'); last = c; }
  });
  return [u, o];
}

// band panel
function panel(D, N, sel, width) {
  const k = IDS.indexOf(sel), b = D.bands[k], [p0, p1] = b.positive_um, m = (p1 - p0) / 10, x0 = p0 - m, x1 = p1 + m;
  const W = Math.max(280, width | 0), H = 230, L = 40, R = 44, T = 10, ph = H - T - 34, pw = W - L - R;
  const X = x => L + (x - x0) / (x1 - x0) * pw, Y = v => T + (1 - v) * ph, ha = X(b.halfmax_um[0]), hz = X(b.halfmax_um[1]);
  let s = `<rect class="sf-oli-piv" x="${f(ha, 2)}" y="${T}" width="${f(hz - ha, 2)}" height="${ph}" fill="#8a94a3" fill-opacity=".25"/>`;
  for (let v = 0; v <= 1; v += 0.25) s += `<path d="M${L} ${f(Y(v), 1)}H${W - R}" stroke="#1d2531"/>` + tx(L - 5, Y(v) + 4, f(v, 2), 'end') + tx(W - R + 5, Y(v) + 4, f(v, 2), 'start');
  for (let i = 0; i <= 4; i++) s += tx(X(x0 + (x1 - x0) * i / 4), H - 18, f(x0 + (x1 - x0) * i / 4, 3));
  s += tx(L + pw / 2, H - 3, 'wavelength (µm)');
  let rp = ''; b.response.forEach((v, i) => { const x = b.response_start_um + i * 0.001; if (x >= x0 && x <= x1) rp += (rp ? 'L' : 'M') + f(X(x), 1) + ' ' + f(Y(v), 1); });
  s += `<path class="sf-oli-resp" d="${rp}" fill="none" stroke="#c8ced6" stroke-dasharray="4 3"/>`;
  const w = N.wavelength_um;
  NK.forEach((key, j) => {
    const r = N[key].reflectance, c = SM[j][2]; let d = '', dots = '', prev = false;
    for (let i = 0; i < w.length; i++) { const on = w[i] >= x0 && w[i] <= x1 && r[i] !== null;
      if (on) { const p = f(X(w[i]), 1) + ' ' + f(Y(r[i]), 1); d += (prev ? 'L' : 'M') + p; dots += `M${p}h0`; } prev = on; }
    s += `<path class="sf-oli-nat" data-k="${key}" d="${d}" fill="none" stroke="${c}"/><path class="sf-oli-dot" data-k="${key}" d="${dots}" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`;
    const v = D.samples[j].value[k]; if (v !== null) s += bar(f(ha, 1), f(hz, 1), +f(Y(v), 1), c, 4, 'sf-oli-pbar', key);
  });
  const cx = X(b.usgs_centre_um);
  s += `<path class="sf-oli-ctr" d="M${f(cx, 1)} ${T + ph}v-8" stroke="#d8dee6" stroke-width="1.5"/>` + tx(cx, T + ph - 11, 'USGS centre');
  return `<div role="group" aria-label="OLI band">${IDS.map(x => `<button type="button" data-band="${x}" aria-pressed="${x === sel}"${x === sel ? ' style="outline:2px solid"' : ''}>${x}</button> `).join('')}</div>`
    + `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto" role="img" aria-label="${b.id} detail"><g font-size="10" font-family="monospace" fill="#aab2bd">${s}</g></svg>`
    + `<p class="sf-key" aria-live="polite">${readout(D, sel)}</p><p class="sf-key">Grey: ≥ half the peak response (measured). Dashed: OLI response, peak 1, right axis (negatives drawn as 0). Tick: USGS centre. Bars: USGS resamplings of the lab spectra, not satellite measurements. Dots: lab channels; gaps kept.</p>`;
}

function readout(D, sel) {
  const k = IDS.indexOf(sel), b = D.bands[k];
  let t = `${b.id} ${b.name} (Landsat 8 OLI): USGS centre ${f(b.usgs_centre_um, 5)} µm, FWHM ${f(b.usgs_fwhm_um, 5)} µm; at least half its peak from ${f(b.halfmax_um[0], 5)} to ${f(b.halfmax_um[1], 5)} µm; responds from ${f(b.positive_um[0], 3)} to ${f(b.positive_um[1], 3)} µm, ${f(b.outside_halfmax_share * 100, 1)} % of the response outside it.`;
  D.samples.forEach((s, j) => {
    const v = s.value[k], c = s.centre_estimate[k], w = s.withheld.find(x => x.band === b.id);
    t += ` ${SM[j][3]}: ` + (v === null ? `no band value drawn; ${f(w.coverage * 100, 1)} % of this band’s response falls on measured channels. USGS publishes ${f(w.usgs_value, 5)}; how USGS treated the deleted channels at 0.835–0.843 µm is not documented.`
      : `band value ${f(v, 5)} ± ${f(s.errorbar[k], 5)}; curve at the USGS centre ` + (c === null ? 'none (a gap).' : `about ${f(c, 5)}; difference ${(c - v >= 0 ? '+' : '−') + f(Math.abs(c - v), 5)}.`));
  });
  return t + ' (±: USGS’s band error bar, method not documented, not total uncertainty. Centre values: linear estimates between neighbouring measured channels.)';
}

// layers; panel into p (hidden while pending); focus kept on the band button
function draw(D, N, sel, g, X0, X1, p, pend, onPick) {
  const L = layers(D, g, X0, X1, sel), a = document.activeElement, fb = p.contains(a) && a.dataset.band;
  p.innerHTML = panel(D, N, sel, g.w); p.hidden = !!pend; if (fb) p.querySelector(`[data-band="${fb}"]`).focus();
  p.onclick = e => { const t = e.target.closest('[data-band]'); if (t) onPick(t.dataset.band); };
  return pend ? L.map(x => `<g visibility="hidden">${x}</g>`) : L;
}

window.__sgSpectralOli = Object.freeze({ load, check, draw });
})();
