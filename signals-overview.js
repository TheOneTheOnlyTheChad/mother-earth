/* Signals · "Timescales at a glance" figure from ROWS (phase1/signals/build_overview.mjs). Loaded on Show; no requests.
 * The loader in signals.html owns deadline, generations and retirement. No amplitude is encoded. */
(() => {
'use strict';
if (window.__sgOverview) return;
/* BEGIN ROWS (built by phase1/signals/build_overview.mjs) */
const ROWS = [{"p":"A","f":"Water waves","s":"swell","n":"§3","l":"Ocean swell (buoy 41025)","m":[["cov",0.0325,0.485]]},{"p":"A","f":"Sound in water","s":"sound","n":"§4","l":"Underwater sound (NRS11)","m":[["cov",12.20703,1999.512]]},{"p":"A","f":"Sound in water","s":"calls","n":"§5","l":"A blue whale","m":[["cov",10.74219,999.0234],["feat",14,56,1]]},{"p":"A","f":"Sound in water","s":"calls","n":"§5","l":"B humpback song","m":[["cov",11.71875,3996.094],["feat",100,1000,1]]},{"p":"A","f":"Sound in water","s":"calls","n":"§5","l":"C midshipman chorus","m":[["cov",14.64844,23997.07],["feat",98,500,1]]},{"p":"A","f":"Sound in water","s":"calls","n":"§5","l":"D dolphins (unidentified)","m":[["cov",23.4375,23976.56],["feat",4000,17000,1]]},{"p":"A","f":"Ground motion","s":"seismic","n":"§6","l":"Seismic (II.SUR, BHZ)","m":[["proc",0.008,8]]},{"p":"A","f":"Air pressure","s":"infrasound","n":"§7","l":"Infrasound (IS26)","m":[["proc",0.02,0.07]]},{"p":"A","f":"Electric field","s":"schumann","n":"§8","l":"Schumann resonances (Nagycenk)","m":[["proc",7,9],["feat",7.725,8.042],["proc",13,15],["feat",13.81,14.46],["proc",19,21],["feat",19.33,20.07]]},{"p":"A","f":"Spacetime strain","s":"gw","n":"§12B","l":"Gravitational waves (GW150914)","m":[["proc",35,350],["feat",35,150,1]]},{"p":"B","f":"Radio","s":"radioastro","n":"§12A","l":"MeerKAT (1.28 GHz image)","m":[["pass",856000000,1712000000],["pass",1284000000,1284000000]]},{"p":"B","f":"Radio","s":"radio","n":"§11","l":"Human-made radio (reference)","m":[["ref",1030000000,1030000000],["ref",1090000000,1090000000]]},{"p":"B","f":"Radio","s":"ionosphere","n":"§9","l":"Ionosonde (GR13L, one ionogram)","m":[["cov",1500000,16000000,1]]},{"p":"B","f":"Infrared and visible light","s":"em","n":"§1","l":"Landsat 9 (Cape Town)","m":[["pass",587828300000000,666205500000000],["pass",508122800000000,565646100000000],["pass",447451400000000,468425700000000],["pass",340673200000000,352697000000000],["pass",181692400000000,190950600000000],["pass",130913700000000,142081700000000],["pass",26791100000000,28282310000000]]},{"p":"B","f":"Infrared and visible light","s":"spectral","n":"§2","l":"Kaolinite CM9 (laboratory)","m":[["cov",736409900000000,1182147000000000],["cov",362068200000000,729244600000000],["cov",100736700000000,352282600000000]]},{"p":"B","f":"Infrared and visible light","s":"spectral","n":"§2","l":"Hematite GDS27 (laboratory)","m":[["cov",100736700000000,1182147000000000]]},{"p":"B","f":"Infrared and visible light","s":"spectral","n":"§2","l":"Lawn grass GDS91 (laboratory)","m":[["cov",740045600000000,982603900000000],["cov",106460400000000,726241400000000],["cov",100736700000000,104094600000000]]},{"p":"B","f":"X-rays","s":"solar","n":"§10","l":"GOES-18 XRS","m":[["pass",749481100000000000,5995849000000000000],["pass",374740600000000000,2997925000000000000]]},{"p":"C","f":"Spacetime strain","s":"gw","n":"§12B","l":"Gravitational waves","m":[["src",0.0002441406,0.0002441406],["plot",0.0004882813,0.0004882813]]},{"p":"C","f":"Sound in water","s":"calls","n":"§5","l":"A blue whale","m":[["src",0.0005,0.0005]]},{"p":"C","f":"Sound in water","s":"calls","n":"§5","l":"B humpback song","m":[["src",0.000125,0.000125]]},{"p":"C","f":"Sound in water","s":"calls","n":"§5","l":"C midshipman chorus","m":[["src",0.00002083333,0.00002083333]]},{"p":"C","f":"Sound in water","s":"calls","n":"§5","l":"D dolphins (unidentified)","m":[["src",0.00002083333,0.00002083333]]},{"p":"C","f":"Sound in water","s":"sound","n":"§4","l":"Underwater sound","m":[["src",0.0002,0.0002]]},{"p":"C","f":"Ground motion","s":"seismic","n":"§6","l":"Seismic","m":[["src",0.05,0.05],["plot",1,1]]},{"p":"C","f":"Magnetic field","s":"magnetic","n":"§9","l":"Magnetic field (Hermanus)","m":[["sum",60,60]]},{"p":"C","f":"X-rays","s":"solar","n":"§10","l":"GOES-18 XRS","m":[["sum",60,60]]},{"p":"C","f":"Water waves","s":"swell","n":"§3","l":"Ocean swell","m":[["sum",1800,1800]]},{"p":"C","f":"Air pressure","s":"infrasound","n":"§7","l":"Infrasound","m":[["sum",1800,1800]]},{"p":"C","f":"Electric field","s":"schumann","n":"§8","l":"Schumann resonances","m":[["sum",1800,1800]]},{"p":"D","f":"Spacetime strain","s":"gw","n":"§12B","l":"Gravitational waves","m":[["span",0.8,0.8]]},{"p":"D","f":"Sound in water","s":"calls","n":"§5","l":"A blue whale","m":[["span",60,60]]},{"p":"D","f":"Sound in water","s":"calls","n":"§5","l":"B humpback song","m":[["span",35.33163,35.33163]]},{"p":"D","f":"Sound in water","s":"calls","n":"§5","l":"C midshipman chorus","m":[["span",5.172417,5.172417]]},{"p":"D","f":"Sound in water","s":"calls","n":"§5","l":"D dolphins (unidentified)","m":[["span",5.041333,5.041333]]},{"p":"D","f":"Sound in water","s":"sound","n":"§4","l":"Underwater sound","m":[["span",60,60]]},{"p":"D","f":"Ground motion","s":"seismic","n":"§6","l":"Seismic","m":[["span",3600,3600]]},{"p":"D","f":"X-rays","s":"solar","n":"§10","l":"GOES-18 XRS","m":[["span",14400,14400]]},{"p":"D","f":"Air pressure","s":"infrasound","n":"§7","l":"Infrasound","m":[["span",259200,259200]]},{"p":"D","f":"Magnetic field","s":"magnetic","n":"§9","l":"Magnetic field","m":[["span",259140,259140]]},{"p":"D","f":"Water waves","s":"swell","n":"§3","l":"Ocean swell","m":[["span",603000,603000]]},{"p":"D","f":"Electric field","s":"schumann","n":"§8","l":"Schumann resonances","m":[["span",948600,948600]]}];
/* END ROWS */
const PANELS = [
  { p: 'A', t: 'A. Signal frequency shown in each section', u: 'Hz', lo: 0.005, hi: 30000, sec: 'period' },
  { p: 'B', t: 'B. Electromagnetic observing bands', u: 'Hz', lo: 1e6, hi: 1e19, sec: 'wavelength' },
  { p: 'C', t: 'C. Sampling and summary interval', u: 's', lo: 1e-5, hi: 1e4 },
  { p: 'D', t: 'D. Length of the displayed record', u: 's', lo: 0.1, hi: 2e6 }];
const TYPES = { cov: 'coverage', feat: 'observed feature', proc: 'processing or search range', pass: 'nominal passband', ref: 'reference (not measured)',
  src: 'source sample interval', plot: 'plotted interval', sum: 'summary step', span: 'record length' };
const C = 299792458, NS = 'http://www.w3.org/2000/svg';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sup = n => String(n).replace(/-/g, '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const fmtHz = v => v >= 1e9 ? (v / 1e9 >= 1000 ? '10' + sup(Math.round(Math.log10(v))) + ' Hz' : `${+(v / 1e9).toPrecision(3)} GHz`) : v >= 1e3 ? `${+(v / 1e3).toPrecision(3)} kHz` : `${+v.toPrecision(3)} Hz`;
const fmtT = v => v >= 1000 ? '10' + sup(Math.round(Math.log10(v))) + ' s' : v >= 1 ? `${+v.toPrecision(3)} s` : v >= 1e-3 ? `${+(v * 1e3).toPrecision(3)} ms` : `${+(v * 1e6).toPrecision(3)} µs`;
const fmtL = m => m >= 1 ? `${+m.toPrecision(2)} m` : m >= 1e-3 ? `${+(m * 1e3).toPrecision(2)} mm` : m >= 1e-6 ? `${+(m * 1e6).toPrecision(2)} µm` : `${+(m * 1e9).toPrecision(2)} nm`;
const NAMED = [[60, '1 min'], [3600, '1 h'], [86400, '1 day'], [604800, '1 week']];

function panelSvg(P, narrow) {
  const rows = ROWS.filter(r => r.p === P.p), W = narrow ? 360 : 760, X0 = narrow ? 16 : 272, X1 = W - 18;
  const used = [...new Set(rows.flatMap(r => r.m.map(k => k[0])))], lgl = narrow ? used.map(t => TYPES[t]) : [used.map(t => TYPES[t]).join(' · ')];
  const RH = narrow ? 46 : 30, FH = 20, hy = 30 + 13 * lgl.length, top = hy + (P.sec ? 34 : P.p === 'D' ? 26 : 8);
  const L0 = Math.log10(P.lo), L1 = Math.log10(P.hi), x = v => X0 + (Math.log10(v) - L0) / (L1 - L0) * (X1 - X0);
  let y = top, body = '', fam = '', n = 0;
  for (const r of rows) {
    if (r.f !== fam) { fam = r.f; body += `<text class="ov-fam" x="4" y="${y + 15}">${esc(fam)}</text>`; y += FH; }
    const types = [...new Set(r.m.map(k => TYPES[k[0]] + (k[3] ? ' (approx.)' : '')))].join(', ');
    const ly = narrow ? y + 12 : y + RH / 2 + 4, my = narrow ? y + 34 : y + RH / 2;
    body += `<a href="#${r.s}"><text class="ov-lab" x="${narrow ? 10 : 12}" y="${ly}">${esc(r.n + ' ' + r.l)}</text></a>`;
    body += narrow ? `<text class="ov-ty" x="10" y="${y + 24}">${esc(types)}</text>` : `<text class="ov-ty" x="12" y="${ly + 11}">${esc(types)}</text>`;
    for (const [t, a, b, ap] of r.m) {
      const xa = x(a), xb = x(b), w = Math.max(xb - xa, 2), one = a === b, tt = `<title>${esc(TYPES[t] + (ap ? ' (approximate)' : ''))}</title>`;
      let g;
      if (t === 'cov') g = one ? `<circle cx="${xa}" cy="${my}" r="4" fill="none" stroke="currentColor"/>` : `<rect x="${xa}" y="${my - 5}" width="${w}" height="10" fill="none" stroke="currentColor" stroke-width="1.4"/>`;
      else if (t === 'feat') g = one ? `<circle cx="${xa}" cy="${my}" r="4.5" fill="currentColor"/>` : `<rect x="${xa}" y="${my - 3.5}" width="${w}" height="7" fill="currentColor"/>`;
      else if (t === 'proc') g = `<path d="M${xa} ${my - 7}V${my + 7}M${xa} ${my}H${xa + w}M${xa + w} ${my - 7}V${my + 7}" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
      else if (t === 'pass') g = one ? `<path d="M${xa} ${my - 6}V${my + 6}" stroke="currentColor" stroke-width="3"/>` : `<rect x="${xa}" y="${my - 6}" width="${w}" height="12" fill="url(#ovh)" stroke="currentColor"/>`;
      else if (t === 'ref') g = `<path d="M${xa} ${my - 9}V${my + 9}" stroke="currentColor" stroke-width="2" stroke-dasharray="3 2"/>`;
      else if (t === 'src') g = `<circle cx="${xa}" cy="${my}" r="4.5" fill="currentColor"/>`;
      else if (t === 'plot') g = `<circle cx="${xa}" cy="${my}" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
      else if (t === 'sum') g = `<rect x="${xa - 4.5}" y="${my - 4.5}" width="9" height="9" fill="currentColor"/>`;
      else g = `<path d="M${xa} ${my - 6}L${xa + 6} ${my}L${xa} ${my + 6}L${xa - 6} ${my}Z" fill="currentColor"/>`;
      body += `<g class="ov-mk" data-type="${t}" data-a="${a}" data-b="${b}">${tt}${g}</g>`; n++;
    }
    y += RH;
  }
  let ax = `<path class="ov-ax" d="M${X0} ${y + 4}H${X1}" stroke="currentColor"/>`, sx = '';
  const dec = []; for (let e = Math.ceil(L0); e <= Math.floor(L1); e++) dec.push(10 ** e);
  const step = (narrow ? 2 : 1) * (P.p === 'B' ? 2 : 1);
  let lastB = -1e9, lastS = -1e9;
  dec.forEach((v, i) => { const xv = x(v); ax += `<path d="M${xv} ${y + 4}V${y + 9}" stroke="currentColor"/><path class="ov-grid" d="M${xv} ${top - 4}V${y + 4}"/>`;
    const an = xv - X0 < 24 ? 'start' : X1 - xv < 24 ? 'end' : 'middle';
    const lb = P.u === 'Hz' ? (P.p === 'B' ? '10' + sup(Math.log10(v)) : fmtHz(v)) : fmtT(v), ls = P.sec ? (P.sec === 'period' ? fmtT(1 / v) : fmtL(C / v)) : '';
    // label only if 8 px clear of the previous one (6.6 px/char estimate)
    const ext = s => { const w = s.length * 6.6; return an === 'start' ? [xv, xv + w] : an === 'end' ? [xv - w, xv] : [xv - w / 2, xv + w / 2]; }, eb = ext(lb), es = ext(ls);
    if (i % step === 0 && eb[0] >= lastB + 8 && (!P.sec || es[0] >= lastS + 8)) { lastB = eb[1]; lastS = es[1]; ax += `<text class="ov-tk" x="${xv}" y="${y + 21}" text-anchor="${an}">${lb}</text>`;
      if (P.sec) sx += `<text class="ov-tk" x="${xv}" y="${top - 10}" text-anchor="${an}">${ls}</text>`; } });
  if (P.p === 'D') NAMED.forEach(([v, s], i) => { const xv = x(v), e = X1 - xv < 50; ax += `<path d="M${xv} ${top - 4}V${y + 4}" class="ov-named"/><text class="ov-tk" x="${e ? xv - 3 : xv + 3}" y="${top - 6 - (i % 2 ? 15 : 0)}" text-anchor="${e ? 'end' : 'start'}">${s}</text>`; });
  const axT = `<text class="ov-at" x="${X1}" y="${y + 36}" text-anchor="end" data-unit="${P.u}">${P.u === 'Hz' ? 'frequency (Hz), logarithmic' : 'time (s), logarithmic'}</text>`;
  const secT = P.sec ? `<text class="ov-at" x="${X1}" y="${hy + 4}" text-anchor="end" data-unit="${P.sec === 'period' ? 's' : 'm'}">${P.sec === 'period' ? 'period (s) = 1 / frequency' : 'vacuum wavelength = c / frequency'}</text>` : '';
  const H = y + 44;
  return { n, svg: `<svg xmlns="${NS}" class="ov-svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-labelledby="ov-t${P.p} ov-cap" data-panel="${P.p}">` +
    `<defs><pattern id="ovh${P.p}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V5" stroke="currentColor" stroke-width="1.2"/></pattern></defs>` +
    `<text class="ov-pt" id="ov-t${P.p}" x="4" y="16">${esc(P.t)}</text>${lgl.map((s, i) => `<text class="ov-lg" x="4" y="${30 + 13 * i}">${i ? '' : 'Marks: '}${esc(s)}</text>`).join('')}${secT}${sx}` +
    body.replace(/url\(#ovh\)/g, `url(#ovh${P.p})`) + ax + axT + '</svg>' };
}

let host = null, mq = null;
function render() {
  const narrow = mq ? mq.matches : false; let n = 0, h = '';
  for (const P of PANELS) { const r = panelSvg(P, narrow); n += r.n; h += `<div class="ov-panel">${r.svg}</div>`; }
  host.innerHTML = h; host.dataset.layout = narrow ? 'narrow' : 'wide'; return n;
}
window.__sgOverview = Object.freeze({
  draw(el) { host = el; if (!mq && window.matchMedia) { mq = matchMedia('(max-width: 599px)'); mq.addEventListener('change', () => { if (host && !host.hidden && host.firstChild) render(); }); } return render(); },
  rows: () => ROWS.length });
})();
