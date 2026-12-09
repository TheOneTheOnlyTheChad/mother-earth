// SIGNALS shared overview ("Timescales at a glance") builder, 8 Dec 2026.
// The single source of the overview's row definitions. Every value is derived here from released files
// (assets/signals/*/SOURCE.json, released data files, released page/module text); nothing is fetched.
// It writes three things from the same rows, so the figure and the static table cannot drift apart:
//   phase1/signals/overview_rows.json       (repository only, for review)
//   signals-overview.js                     (the ROWS constant between its markers)
//   signals.html                            (the static table between its markers; loader SRI/cache key)
//   node phase1/signals/build_overview.mjs --write KEY   (KEY = a new 12-digit cache key)
//   node phase1/signals/build_overview.mjs --check       (exit 1 if any output differs from a fresh build)
// Spec: docs/concepts/SIGNALS-OVERVIEW-PROPOSAL.md rev 2.1 on branch signals-overview-assess (GPT recheck PASS; O1–O6 per Chad).
import fs from 'fs'; import path from 'path'; import crypto from 'crypto'; import { fileURLToPath } from 'url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8'), J = p => JSON.parse(rd(p));
const C = 299792458;
const must = (cond, what) => { if (!cond) throw new Error('builder: ' + what); };
const num = (re, text, what) => { const m = text.match(re); must(m, what + ' not found in released text'); return m; };

export function buildRows() {
  const S = n => J(`assets/signals/${n}/SOURCE.json`);
  const html = rd('signals.html'), animalsJs = rd('signals-animals.js'), landsatJs = rd('signals-landsat.js');
  const rows = [];
  const row = (p, fam, sec, n, label, marks, basis) => rows.push({ p, fam, sec, n, label, marks, basis });
  const m = (t, a, b, txt, extra = {}) => ({ t, a, b: b === undefined ? a : b, txt, ...extra });

  // ---------- Panel A: signal frequency (Hz)
  const sw = S('swell'); const swb = num(/centres ([\d.]+)–([\d.]+) Hz/, sw.bands, 'swell band centres');
  row('A', 'Water waves', 'swell', '§3', 'Ocean swell (buoy 41025)', [m('cov', +swb[1], +swb[2], `NDBC bands 2–47, centres ${swb[1]}–${swb[2]} Hz (periods ${(1 / +swb[2]).toFixed(2)}–${(1 / +swb[1]).toFixed(1)} s)`)],
    'swell SOURCE .bands');
  const sd = S('sound'); const [e0, e1] = sd.grid.freq_edges_Hz;
  must(sd.quality.length === 3, 'sound quality rows');
  row('A', 'Sound in water', 'sound', '§4', 'Underwater sound (NRS11)', [m('cov', e0, e1, `spectrogram ${e0.toFixed(1)}–${e1.toFixed(1)} Hz`)],
    `sound SOURCE .grid; NOAA quality: ${sd.quality.map(q => q.band_Hz.replace(' to ', '–') + ' Hz ' + q.quality).join(', ')}; so usable 10–2,000 Hz`);
  const an = S('animals').recordings;
  const hear = [...animalsJs.matchAll(/hear: '([^']+)'/g)].map(x => x[1]); must(hear.length === 4, 'four animal hear texts');
  const feats = [
    [14, 56, '~14–56 Hz', /at 14–56 Hz/],
    [100, 1000, '~100–1,000 Hz', /Mostly 100–1,000 Hz/],
    [98, 500, '~98 Hz hum, harmonics to ~500 Hz', /near 98 Hz with harmonics up to about 500 Hz/],
    [4000, 17000, 'whistles ~4–17 kHz', /Whistles at about 4–17 kHz/]];
  const names = { A: 'A blue whale', B: 'B humpback song', C: 'C midshipman chorus', D: 'D dolphins (unidentified)' };
  ['A', 'B', 'C', 'D'].forEach((k, i) => {
    const r = an[k], bands = r.bands; must(bands[0][2] === 'nocell' && bands[1][2] === 'nocell', `animals ${k} band layout`);
    const lo = bands[0][1], hi = bands[1][0];   // displayed grid = between the empty bottom and top cells (row-bin edges)
    must(feats[i][3].test(hear[i]), `animals ${k} hear text`);
    const blank = bands[2] ? `; ${bands[2][0] / 1000}–${bands[2][1] / 1000} kHz ${bands[2][2] === 'notinclip' ? 'not in the clip' : 'removed by the 8 kHz derivative'}` : '';
    // NOAA quality rows apply by date AND band: keep only rows whose interval overlaps this clip (start .. start + seconds)
    const c0 = Date.parse(r.nominal_start_utc), c1 = c0 + r.audio.seconds * 1000;
    const q = r.quality.map(x => { const [d0, d1] = x[3].split(' to ').map(s => Date.parse(s + 'Z')); return { x, d0, d1 }; })
      .filter(({ d0, d1 }) => d0 < c1 && d1 > c0)
      .map(({ x, d0, d1 }) => `${x[0]} ${(+x[1]).toLocaleString('en-US')}–${(+x[2]).toLocaleString('en-US')} Hz${d0 <= c0 && d1 >= c1 ? '' : ' (covers only part of the clip)'}`);
    must(q.length > 0, `animals ${k}: no quality row applies to the clip date`);
    row('A', 'Sound in water', 'calls', '§5', names[k], [
      m('cov', lo, hi, `displayed grid ${lo.toFixed(2)}–${hi.toFixed(2)} Hz${blank}`),
      m('feat', feats[i][0], feats[i][1], `${feats[i][2]} (this clip)`, { approx: 1 })],
      `animals SOURCE .recordings.${k}.bands; NOAA quality on the clip date (${r.nominal_start_utc.slice(0, 10)}): ${q.join(', ')}; feature: section text`);
  });
  const se = S('seismic'); const u = num(/^([\d.]+)-([\d.]+) Hz$/, se.processing.zones.unity, 'seismic unity');
  row('A', 'Ground motion', 'seismic', '§6', 'Seismic (II.SUR, BHZ)', [m('proc', +u[1], +u[2], `processed band ${u[1]}–${u[2]} Hz`)],
    `seismic SOURCE .processing.zones (transitions ${se.processing.zones.transition}, not drawn)`);
  const inf = S('infrasound'); const ib = num(/_(\d+)-(\d+)mHz_/, inf.input.file.name, 'infrasound band');
  row('A', 'Air pressure', 'infrasound', '§7', 'Infrasound (IS26)', [m('proc', ib[1] / 1000, ib[2] / 1000, `product band ${ib[1] / 1000}–${ib[2] / 1000} Hz`)],
    'infrasound SOURCE (file name)');
  const sc = S('schumann').modes, smarks = [];
  ['f1', 'f2', 'f3'].forEach((f, i) => { const md = sc[f];
    smarks.push(m('proc', md.range_hz[0], md.range_hz[1], `mode ${i + 1} search ${md.range_hz[0]}–${md.range_hz[1]} Hz`));
    smarks.push(m('feat', md.min, md.max, `mode ${i + 1} observed ${md.min}–${md.max} Hz`)); });
  row('A', 'Electric field', 'schumann', '§8', 'Schumann resonances (Nagycenk)', smarks, 'schumann SOURCE .modes');
  const gw = S('gw'); const bp = num(/(\d+)-(\d+) Hz/, gw.processing.bandpass, 'gw band-pass'); const sweep = num(/Rose from about (\d+) to (\d+) Hz/, html, 'gw sweep');
  row('A', 'Spacetime strain', 'gw', '§12B', 'Gravitational waves (GW150914)', [
    m('proc', +bp[1], +bp[2], `filter ${bp[1]}–${bp[2]} Hz`),
    m('feat', +sweep[1], +sweep[2], `the signal rose from ~${sweep[1]} to ~${sweep[2]} Hz (detection paper, as released)`, { approx: 1 })],
    'gw SOURCE .processing; section text');

  // ---------- Panel B: electromagnetic observing bands (Hz; wavelengths primary where the source gives them)
  const span = num(/receiver span (\d+)–(\d+) MHz/, html, 'MeerKAT span'), nom = num(/nominal reference frequency ([\d.]+) GHz/, html, 'MeerKAT nominal');
  row('B', 'Radio', 'radioastro', '§12A', 'MeerKAT (1.28 GHz image)', [
    m('pass', span[1] * 1e6, span[2] * 1e6, `receiver span ${span[1]}–${span[2]} MHz`),
    m('pass', nom[1] * 1e9, undefined, `nominal reference frequency ${nom[1]} GHz`)],
    'section text');
  must(/1030 MHz/.test(html) && /on 1090 MHz/.test(html), '1030/1090 MHz text');
  row('B', 'Radio', 'radio', '§11', 'Human-made radio (reference)', [
    m('ref', 1030e6, undefined, '1,030 MHz interrogation (reference)'), m('ref', 1090e6, undefined, '1,090 MHz replies and ADS-B (reference)')],
    'section text (reference only)');
  // §9 ionosphere (added 8 Dec 2026 with its activation, Chad's go): the ionogram's own transmitted-frequency axis, as the released
  // section states it. One sounding: no cadence and no record length exist for it, so it has no Panel C or D row. The row exists exactly
  // when the page carries the ionosphere section with that sentence (build_iono.py enable/disable rebuild the overview to match);
  // the suites require exactly one such row on the activated page, so it cannot disappear unnoticed.
  const io = /<section id="ionosphere"/.test(html) && html.match(/the frequency the ionosonde transmitted, in megahertz \(MHz\), from about ([\d.]+) to ([\d.]+) MHz/);
  if (io) must(fs.existsSync(path.join(ROOT, 'assets/signals/ionosphere/SOURCE.json')), 'ionosphere SOURCE.json');
  if (io) row('B', 'Radio', 'ionosphere', '§9', 'Ionosonde (GR13L, one ionogram)', [
    m('cov', io[1] * 1e6, io[2] * 1e6, `transmitted-frequency axis of the chart, ${io[1]}–${io[2]} MHz (one sounding; no cadence or record length is shown)`, { approx: 1 })],
    'section text (the chart’s frequency axis); assets/signals/ionosphere/SOURCE.json');
  const lb = [...landsatJs.matchAll(/[Bb]and (\d+)(?:, [a-z ]+)? \(([\d.]+)–([\d.]+) µm/g)].map(x => [+x[1], +x[2], +x[3]]);
  const lbu = [...new Map(lb.map(x => [x[0], x])).values()].sort((a, b) => a[0] - b[0]);
  must(JSON.stringify(lbu.map(x => x[0])) === '[2,3,4,5,6,7,10]', 'Landsat bands 2–7 and 10 in released text');
  row('B', 'Infrared and visible light', 'em', '§1', 'Landsat 9 (Cape Town)', lbu.map(([bn, a, b]) => m('pass', C / (b * 1e-6), C / (a * 1e-6), `B${bn} ${a}–${b} µm`)),
    'section text');
  const sp = J('assets/signals/spectral/usgs-splib07a-beck-3.json'), WL = sp.wavelength_um, PLOT = [0.25, 3.0];
  for (const [k, lab] of [['kaolinite', 'Kaolinite CM9'], ['hematite', 'Hematite GDS27'], ['grass', 'Lawn grass GDS91']]) {
    const R = sp[k].reflectance, runs = []; let s0 = -1;
    for (let i = 0; i <= WL.length; i++) { const ok = i < WL.length && R[i] !== null && WL[i] >= PLOT[0] && WL[i] <= PLOT[1];
      if (ok && s0 < 0) s0 = i; if (!ok && s0 >= 0) { runs.push([WL[s0], WL[i - 1]]); s0 = -1; } }
    const below = WL.filter((w, i) => R[i] !== null && w < PLOT[0]);
    row('B', 'Infrared and visible light', 'spectral', '§2', `${lab} (laboratory)`,
      runs.map(([a, b]) => m('cov', C / (b * 1e-6), C / (a * 1e-6), `${a}–${b} µm`, { um: [a, b] })),
      `spectral data (nulls = deleted channels); plot ${PLOT[0]}–${PLOT[1]} µm; ${runs.length - 1} gap(s) kept${below.length ? `; ${below.join(', ')} µm is below the plot, not drawn` : ''}`);
  }
  const xb = S('solar').quantity.bands, xm = t => num(/^([\d.]+)-([\d.]+) nm/, t, 'XRS band');
  const xa = xm(xb.xrsa), xbb = xm(xb.xrsb);
  row('B', 'X-rays', 'solar', '§10', 'GOES-18 XRS', [
    m('pass', C / (xa[2] * 1e-9), C / (xa[1] * 1e-9), `XRS-A ${xa[1]}–${xa[2]} nm`), m('pass', C / (xbb[2] * 1e-9), C / (xbb[1] * 1e-9), `XRS-B ${xbb[1]}–${xbb[2]} nm`)],
    'solar SOURCE .quantity.bands');

  // ---------- Panel C: sampling and summary interval (s)
  const gwd = J('assets/signals/gw/gw150914-R1.json'), gsr = +num(/, (\d+) Hz$/, gw.product, 'gw rate')[1], dt = gwd.series.H1.strain_filtered.dt_s;
  row('C', 'Spacetime strain', 'gw', '§12B', 'Gravitational waves', [m('src', 1 / gsr, undefined, `source 1/${gsr} s`), m('plot', dt, undefined, `plotted 1/${1 / dt} s`)],
    'gw SOURCE .product; data dt_s (clips rendered at 8,000/s, not drawn)');
  ['A', 'B', 'C', 'D'].forEach(k => { const a = an[k].audio;
    row('C', 'Sound in water', 'calls', '§5', names[k], [m('src', 1 / a.source_rate, undefined, `source 1/${a.source_rate} s`)],
      `animals SOURCE .audio${a.rate !== a.source_rate ? ` (playback resampled to ${a.rate}/s, not drawn; adds no bandwidth)` : ''}`); });
  row('C', 'Sound in water', 'sound', '§4', 'Underwater sound', [m('src', 1 / sd.audio.sample_rate_Hz, undefined, `source 1/${sd.audio.sample_rate_Hz} s`)], 'sound SOURCE .audio');
  const hr = num(/T(\d\d)(\d\d)(\d\d)-(\d\d)(\d\d)(\d\d)\.mseed$/, se.inputs.hour.file, 'seismic hour');
  const hourS = ((+hr[4] * 60 + +hr[5]) * 60 + +hr[6]) - ((+hr[1] * 60 + +hr[2]) * 60 + +hr[3]), srate = se.padded_comparison.crop_samples / hourS;
  must(/per 1 s/.test(se.assets.vel.content), 'seismic 1 s min/max');
  row('C', 'Ground motion', 'seismic', '§6', 'Seismic', [m('src', 1 / srate, undefined, `source 1/${srate} s`), m('plot', 1, undefined, 'plotted min/max per 1 s')],
    'seismic SOURCE');
  must(S('magnetic').input.header['Data Interval Type'] === '1-minute', 'magnetic interval');
  row('C', 'Magnetic field', 'magnetic', '§9', 'Magnetic field (Hermanus)', [m('sum', 60, undefined, 'published one-minute values (definitive)')], 'magnetic SOURCE .input.header');
  const sol = S('solar'); const solS = (Date.parse(sol.window.end_exclusive) - Date.parse(sol.window.start)) / 1000;
  row('C', 'X-rays', 'solar', '§10', 'GOES-18 XRS', [m('sum', solS / sol.window.records, undefined, 'one-minute averages, as distributed')], 'solar SOURCE .window');
  const swd = J('assets/signals/swell/ndbc41025-2026-10-18_24-R1.json');
  row('C', 'Water waves', 'swell', '§3', 'Ocean swell', [m('sum', swd.step_min * 60, undefined, `${swd.step_min}-minute records; stamp instant not established`)], 'swell data; SOURCE .cadence');
  must(/_30min\./.test(inf.input.file.name), 'infrasound 30 min');
  row('C', 'Air pressure', 'infrasound', '§7', 'Infrasound', [m('sum', 1800, undefined, '30-minute windows, each ending at its label')], 'infrasound SOURCE; section text');
  const shd = J('assets/signals/schumann/nck-2023-02-10-20-freq.json');
  row('C', 'Electric field', 'schumann', '§8', 'Schumann resonances', [m('sum', shd.step_min * 60, undefined, `one value per ${shd.step_min}-minute UT label; averaging position undocumented`)], 'schumann data');

  // ---------- Panel D: length of the displayed record (s)
  const [g0, g1] = gwd.window_gps;
  row('D', 'Spacetime strain', 'gw', '§12B', 'Gravitational waves', [m('span', +(g1 - g0).toFixed(6), undefined, `${(g1 - g0).toFixed(1)} s view (clips 4.0 s; files 32 s, not drawn)`)], 'gw data window_gps');
  ['A', 'B', 'C', 'D'].forEach(k => row('D', 'Sound in water', 'calls', '§5', names[k], [m('span', an[k].audio.seconds, undefined, `${an[k].audio.seconds} s clip`)], `animals SOURCE .audio.seconds`));
  row('D', 'Sound in water', 'sound', '§4', 'Underwater sound', [m('span', sd.interval.duration_s, undefined, `${sd.interval.duration_s} s (${sd.interval.samples.toLocaleString('en-US')} samples)`)], 'sound SOURCE .interval');
  row('D', 'Ground motion', 'seismic', '§6', 'Seismic', [m('span', se.padded_comparison.crop_samples / srate, undefined, `1 h (${se.padded_comparison.crop_samples.toLocaleString('en-US')} samples)`)], 'seismic SOURCE');
  row('D', 'X-rays', 'solar', '§10', 'GOES-18 XRS', [m('span', solS, undefined, `4 h, ${sol.window.start.slice(11, 16)}–${sol.window.end_exclusive.slice(11, 16)} UTC (end exclusive)`)], 'solar SOURCE .window');
  const sel = inf.selection;
  row('D', 'Air pressure', 'infrasound', '§7', 'Infrasound', [m('span', sel.windows * 1800, undefined, `3 days: ${sel.windows} windows, labels ${sel.first_label.slice(6, 8)}–${sel.last_label.slice(6, 8)} Feb 2013`)], 'infrasound SOURCE .selection');
  const mi = S('magnetic').selection.interval, mspan = (Date.parse(mi[1]) - Date.parse(mi[0])) / 1000;
  row('D', 'Magnetic field', 'magnetic', '§9', 'Magnetic field', [m('span', mspan, undefined, `3 days: labels ${mi[0].slice(0, 16).replace('T', ' ')} – ${mi[1].slice(0, 16).replace('T', ' ')} UTC`)], 'magnetic SOURCE (first to last label)');
  const swspan = (swd.nslots - 1) * swd.step_min * 60;
  row('D', 'Water waves', 'swell', '§3', 'Ocean swell', [m('span', swspan, undefined, `about 7 days: labels ${sw.interval_utc[0].replace('T', ' ')} – ${sw.interval_utc[1].replace('T', ' ')}`)], 'swell SOURCE (first to last label)');
  const shspan = (shd.n - 1) * shd.step_min * 60;
  row('D', 'Electric field', 'schumann', '§8', 'Schumann resonances', [m('span', shspan, undefined, `11 calendar days: ${shd.n} labels from ${shd.start_utc.replace('T', ' ')} UT`)], 'schumann data (first to last label)');
  return rows;
}

export const PANELS = [
  { p: 'A', title: 'A. Signal frequency shown in each section', unit: 'Hz', lo: 0.005, hi: 30000, second: 'period' },
  { p: 'B', title: 'B. Electromagnetic observing bands', unit: 'Hz', lo: 1e6, hi: 1e19, second: 'wavelength' },
  { p: 'C', title: 'C. Sampling and summary interval', unit: 's', lo: 1e-5, hi: 1e4 },
  { p: 'D', title: 'D. Length of the displayed record', unit: 's', lo: 0.1, hi: 2e6 }];
export const TYPES = { cov: 'coverage', feat: 'observed feature', proc: 'processing or search range', pass: 'nominal passband', ref: 'reference (not measured)',
  src: 'source sample interval', plot: 'plotted interval', sum: 'summary step', span: 'record length' };

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function tableHtml(rows) {
  const out = ['<!-- OVERVIEW TABLE BEGIN (built by phase1/signals/build_overview.mjs; do not edit by hand) -->',
    '<div class="ov-scroll"><table class="sg-table ov-table"><caption>Every value in the figure, with its basis (SOURCE = the section’s released assets/signals/…/SOURCE.json). ~ = approximate. Frequencies, bands and times only.</caption>',
    '<thead><tr><th scope="col">Section</th><th scope="col">Marks (type: value)</th><th scope="col">Basis</th></tr></thead>'];
  for (const P of PANELS) {
    out.push(`<tbody><tr><th scope="rowgroup" colspan="3">${esc(P.title)} (${P.unit})</th></tr>`);
    for (const r of rows.filter(x => x.p === P.p))
      out.push(`<tr><th scope="row"><a href="#${r.sec}">${esc(r.n + ' ' + r.label)}</a> <span class="dim">${esc(r.fam)}</span></th><td>${r.marks.map(k => `${TYPES[k.t]}${k.approx ? ' (approximate)' : ''}: ${esc(k.txt)}`).join('<br>')}</td><td>${esc(r.basis)}</td></tr>`);
    out.push('</tbody>');
  }
  out.push('</table></div>', '<!-- OVERVIEW TABLE END -->');
  return out.join('\n');
}
const compact = rows => rows.map(r => ({ p: r.p, f: r.fam, s: r.sec, n: r.n, l: r.label, m: r.marks.map(k => k.approx ? [k.t, +k.a.toPrecision(7), +k.b.toPrecision(7), 1] : [k.t, +k.a.toPrecision(7), +k.b.toPrecision(7)]) }));
export const moduleConst = rows => `/* BEGIN ROWS (built by phase1/signals/build_overview.mjs) */\nconst ROWS = ${JSON.stringify(compact(rows))};\n/* END ROWS */`;
// The Open button states the module's real size, rounded to whole decimal KB (G8 lesson: say what Open will load).
const RE_OPEN = /Show the figure \(about \d+ KB\)/;
export const openLabel = (html, bytes) => { must(RE_OPEN.test(html), 'Open label'); return html.replace(RE_OPEN, `Show the figure (about ${Math.round(bytes / 1000)} KB)`); };
const sri = b => 'sha384-' + crypto.createHash('sha384').update(b).digest('base64');
const RE_TABLE = /<!-- OVERVIEW TABLE BEGIN[\s\S]*?<!-- OVERVIEW TABLE END -->/, RE_ROWS = /\/\* BEGIN ROWS[\s\S]*?\/\* END ROWS \*\//, RE_LOADER = /s\.src='signals-overview\.js\?v=(\d+)';s\.integrity='([^']+)'/;

// T1 (9 Dec 2026): run as a command only when the file Node was asked to run IS this file. Node gives import.meta.url as the
// real path, while process.argv[1] keeps the path as typed, so through a symlink (macOS /var → /private/var temp folders, a linked
// checkout) the old string comparison was false and the command did nothing, silently. Compare real paths instead.
export const isMain = (argv1, self = fileURLToPath(import.meta.url)) => { if (!argv1) return false; try { return fs.realpathSync(argv1) === fs.realpathSync(self); } catch { return false; } };
if (isMain(process.argv[1])) {
  const rows = buildRows(), json = JSON.stringify(rows, null, 1) + '\n';
  let mod = rd('signals-overview.js'), page = rd('signals.html');
  const mod2 = mod.replace(RE_ROWS, moduleConst(rows)), page1 = page.replace(RE_TABLE, tableHtml(rows));
  must(RE_ROWS.test(mod) && RE_TABLE.test(page) && RE_LOADER.test(page), 'markers present');
  if (process.argv[2] === '--write') {
    const key = process.argv[3]; must(/^\d{12}$/.test(key || ''), 'give a 12-digit key');
    const page2 = openLabel(page1, Buffer.byteLength(mod2)).replace(RE_LOADER, `s.src='signals-overview.js?v=${key}';s.integrity='${sri(Buffer.from(mod2))}'`);
    fs.writeFileSync(path.join(ROOT, 'phase1/signals/overview_rows.json'), json); fs.writeFileSync(path.join(ROOT, 'signals-overview.js'), mod2); fs.writeFileSync(path.join(ROOT, 'signals.html'), page2);
    console.log(`written: ${rows.length} rows, ${rows.reduce((a, r) => a + r.marks.length, 0)} marks; key ${key}; ${sri(Buffer.from(mod2))}`);
  } else {
    const cur = page.match(RE_LOADER), jsonOk = fs.existsSync(path.join(ROOT, 'phase1/signals/overview_rows.json')) && rd('phase1/signals/overview_rows.json') === json;
    const okAll = mod2 === mod && openLabel(page1, Buffer.byteLength(mod)) === page && cur[2] === sri(Buffer.from(mod)) && jsonOk;
    console.log(okAll ? `OK: rows, module, table and SRI agree (${rows.length} rows; key ${cur[1]})` : `DIFFERS: module ${mod2 === mod} table ${page1 === page} sri ${cur[2] === sri(Buffer.from(mod))} json ${jsonOk}`);
    process.exit(okAll ? 0 : 1);
  }
}
