/* What Parker measured (sun.html; parkerdata.js) — Sun step 2 rev 2 §5.2 and §5.3; Chad's go 30 Nov 2026 (D8: arc).
 * The hub is routed: the dated example = the committed catalogue file; the current position = what the REAL worker.js publishes
 * (phase1/skycraft-fixture.mjs). Expected rows, arcs and statuses are computed HERE from the slider index and the committed data file.
 *  A. load, captions, default selection
 *  B. every one of the 721 slider stops: row = floor(t to the hour); the arc from the hour's start to its end, clipped at 27 Dec 00:00
 *  C. per-series statuses (value, unavailable, partial), breaks in the lines (never bridged, never zero)
 *  D. never on the current marker; nothing for a time outside the example
 *  E. data-file failure: "Measurements unavailable"; the orbit and slider keep working
 *  F. 360 px
 *  G. (Sun additions A) the fourth chart: published radial proton temperature; 'q' at 22 Dec 12:00 (never density's 'p' wording),
 *     gaps identical to density, the explanatory note, the q hour drawn as its own dashed segment
 * Run: node phase1/parker-data-ui.test.cjs [base-url]
 * BREAK=round-bin|bridge|zero-fill|on-current|no-clip|no-integrity|q-as-p|q-joined|no-temp-note must each fail. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const cp = require('child_process');
const BASE = process.argv[2] || 'http://127.0.0.1:8899'; const BREAK = process.env.BREAK || '';
const ROOT = path.join(__dirname, '..');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const CAT = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-sun-2024-12-R1.json'));
const DATA_BYTES = fs.readFileSync(path.join(ROOT, 'assets/sun/parker-coho-2024-12-22_27.json')), DATA = JSON.parse(DATA_BYTES);
const fixture = now => JSON.parse(cp.execFileSync('node', ['--no-warnings', path.join(ROOT, 'phase1/skycraft-fixture.mjs'), now], { encoding: 'utf8' }));
const FX = fixture('2026-11-13T05:07:00Z');
// FX24: the same real hub read moved in time to start on 22 Dec 2024 (re-hashed in its meta), so a hub position exists for 24 Dec 2024
// and only the kind check keeps measurements off it
const FX24 = (() => { const snap = JSON.parse(Buffer.from(FX.snapshot, 'base64').toString()), n = snap.time.n, st = snap.time.step_s, a = Date.UTC(2024, 11, 22);
  snap.time.start = new Date(a).toISOString().replace('.000Z', 'Z'); snap.time.end = new Date(a + (n - 1) * st * 1000).toISOString().replace('.000Z', 'Z');
  const body = Buffer.from(JSON.stringify(snap)), meta = JSON.parse(FX.meta); meta.current.sha256 = require('crypto').createHash('sha256').update(body).digest('hex'); meta.current.bytes = body.length;
  return { meta: JSON.stringify(meta), snapshot: body.toString('base64') }; })();
const BREAKS = {
  'round-bin': ['const rowOf = ms => { const r = Math.floor((ms - T0) / HOUR);', 'const rowOf = ms => { const r = Math.round((ms - T0) / HOUR);'],
  bridge: ["      if (c === 'u') { flush(); continue; }", "      if (c === 'u') { if (!run.length && i > 0 && s.status[i - 1] !== 'u') run.push(`M${x0.toFixed(1)} ${Y(s.values[i - 1]).toFixed(1)}`); run.push('H' + x1.toFixed(1)); continue; }"],   // carries the last value across the gap
  'zero-fill': ["(c === 'u' ? `<span class=\"pdst\">${WORDS.u}</span>`", "(c === 'u' ? `<b>0 ${unit}</b>`"],
  'on-current': ["sel = d && d.kind === 'example' ? d : null;", 'sel = d || null;'],
  'no-clip': ['const i1 = Math.min(i0 + HOUR / STEP, last), pts = [];', 'const i1 = i0 + HOUR / STEP, pts = [];'],
  'no-integrity': ["if (sha !== SHA) throw new Error('integrity');", ''],
  // rev 2 (R5, Chad: halo + label inside)
  'no-halo': ["if (i1 > i0) { mk('polyline', { class: 'parch', points: P }); mk('polyline', { class: 'parc', points: P });", "if (i1 > i0) { mk('polyline', { class: 'parc', points: P });"],
  // label-out restores the old placement exactly (end-anchored 14 left of the point, 26 below, no clamp)
  'label-out': ["x: (pts[0][0] + (left ? -22 : 22)).toFixed(1), y: Math.min(Hh - 40, Math.max(18, pts[0][1] + 34)).toFixed(1), 'text-anchor': left ? 'end' : 'start' });", "x: (pts[0][0] - 14).toFixed(1), y: (pts[0][1] + 26).toFixed(1), 'text-anchor': 'end' });",
    "      try { const b = lab.getBBox();", "      try { const b = { x: 0, width: 0 };"],
  'long-ring-arc': ['const i1 = Math.min(i0 + HOUR / STEP, last), pts = [];', 'const i1 = Math.min(i0 + 2 * HOUR / STEP, last), pts = [];'],
  // Sun additions A
  'q-as-p': ["(c === 'p' || c === 'q' ? ` <span class=\"pdst\">— ${WORDS[c]}</span>` : '')", "(c === 'p' || c === 'q' ? ` <span class=\"pdst\">— ${WORDS.p}</span>` : '')"],
  'q-joined': ["if (c === 'p' || c === 'q') { flush();", "if (c === 'p') { flush();"],
  'no-temp-note': ["(note ? `<p class=\"pdnote\">${note}</p>` : '')", "''"],
  // GPT A1: the released code set the hidden PROPERTY on an SVG rect, which leaves the hidden attribute (display: none) in place
  'cursor-property': ["if (row < 0) { c.toggleAttribute('hidden', true); continue; }", 'if (row < 0) { c.hidden = true; continue; }', "c.toggleAttribute('hidden', false); c.setAttribute('x'", "c.hidden = false; c.setAttribute('x'"],
};
if (BREAK && !(BREAK in BREAKS)) { console.log('FAIL unknown break ' + BREAK); process.exit(1); }
let pass = 0, fail = 0;
const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 500) : ''); } };
const T0 = Date.UTC(2024, 11, 22), HOUR = 3600000;

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mk = async (opt = {}) => {
    const ctx = await b.newContext({ viewport: { width: opt.w || 1000, height: 1000 }, reducedMotion: 'reduce' });
    const errs = [];
    await ctx.route(/fonts\.googleapis/, r => r.abort());
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    await ctx.route('**/parkerdata.js*', r => { let s = fs.readFileSync(path.join(ROOT, 'parkerdata.js'), 'utf8'); if (BREAK) { const B = BREAKS[BREAK]; for (let k = 0; k + 1 < B.length; k += 2) { const a = B[k], c = B[k + 1]; if (!s.includes(a)) { console.log('FAIL break did not apply: ' + BREAK); process.exit(1); } s = s.replace(a, c); } } r.fulfill({ status: 200, contentType: 'application/javascript', body: s }); });
    if (opt.data) await ctx.route('**/assets/sun/parker-coho-2024-12-22_27.json', r => opt.data.status ? r.fulfill({ status: opt.data.status, body: 'no' }) : r.fulfill({ status: 200, contentType: 'application/json', body: opt.data.body }));
    await ctx.route(/workers\.dev/, r => { const p = new URL(r.request().url()).pathname, H = { 'access-control-allow-origin': '*' }, J = (s, body) => r.fulfill({ status: s, contentType: 'application/json', headers: H, body });
      if (p === '/catalogue/skycraft/craft-sun-2024-12-R1') return J(200, CAT);
      const fx = opt.fx || FX;
      if (p === '/snapshot/skycraft/meta') return J(200, fx.meta);   // the fixture prints meta as the served JSON text
      if (p.startsWith('/snapshot/skycraft/')) return J(200, Buffer.from(fx.snapshot, 'base64'));
      return J(503, '{}'); });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
    return { ctx, p, errs };
  };
  const open = async (o, q = '') => { await o.p.goto(BASE + '/sun.html' + q, { waitUntil: 'domcontentloaded' });
    await o.p.waitForFunction(() => window.ME && ME.craftState && ME.craftState().status === 'ready' && document.getElementById('parker-data').dataset.ready, null, { timeout: 25000 }).catch(() => {}); await o.p.waitForTimeout(200); };
  const D = o => o.p.evaluate(() => ({ ...document.getElementById('parker-data').dataset }));

  // ---------- A
  {
    const o = await mk(); await open(o);
    ok('A data loaded; four charts', (await D(o)).ready === '1' && (await o.p.locator('.pdchart').count()) === 4);
    const caps = await o.p.evaluate(() => [...document.querySelectorAll('.pdchart figcaption')].map(f => f.textContent));
    ok('A chart captions, exactly', caps.join('|') === 'Strength of the hour’s average field (nT) · FIELDS · hourly|Proton speed (km/s) · SPC · hourly|Proton density (cm⁻³) · SPC · hourly|Radial proton temperature (K) · SPC 1-D fit · hourly (published)', caps);
    ok('A the long plasma gap is labelled "SPC plasma values unavailable in this hourly product" on all three plasma charts, not on the field chart',
      (await o.p.evaluate(() => [...document.querySelectorAll('.pdchart')].map(f => f.querySelectorAll('.pdgt').length).join(','))) === '0,1,1,1');
    const st = await o.p.evaluate(() => ME.craftState()), d = await D(o);
    ok('A opens at the drawing\'s own default time (24 Dec 12:00): row 60, arc 360–366', st.kind === 'example' && st.i === 360 && d.row === '60' && d.arc === '360-366', { st, d });
    ok('A state says "Historical example: 22–27 Dec 2024"', /^Historical example: 22–27 Dec 2024/.test(await o.p.textContent('#pd-state')));
    const help = await o.p.textContent('#parker-data .cscale');
    ok('A help text: hourly averages, hour starts at its time, gap reason not stated, partial hour, not attached to a current position', /Each value belongs to the hour that starts at its time/.test(help) && /reason is not stated in the product/.test(help) && /about 13 minutes of data/.test(help) && /through 13:00 on 26 December \(inclusive\)/.test(help) && /values resume with the 14:00 row on 26 December/.test(help) && /we did not check every plasma quantity/.test(help) && /no value is attached to a current position/.test(help));
    ok('A no page errors', o.errs.length === 0, o.errs);
    await o.ctx.close();
  }

  // ---------- B. all 721 stops
  {
    const o = await mk(); await open(o);
    const res = await o.p.evaluate(() => { const r = document.getElementById('craft-range'), box = document.getElementById('parker-data'), svg = document.getElementById('craft-svg'), out = [];
      for (let i = 0; i <= 720; i++) { r.value = i; r.dispatchEvent(new Event('input'));
        const pl = svg.querySelector('.parc'), pt = svg.querySelector('.parcpt'), lab = svg.querySelector('.parcl');
        const halo = svg.querySelector('.parch'), rings = svg.querySelectorAll('.parcring').length, vb = svg.viewBox.baseVal, lb = lab ? lab.getBBox() : null;
        out.push([i, ME.craftState().i, ME.craftState().t, box.dataset.row, box.dataset.arc, pl ? pl.getAttribute('points').split(' ').length : 0, !!pt, lab ? lab.textContent : '', document.querySelector('#pd-read .pdh') ? document.querySelector('#pd-read .pdh').textContent : '',
          svg.lastElementChild.classList.contains('cm'), pl ? !!halo && halo.getAttribute('points') === pl.getAttribute('points') : !halo, rings,
          lb ? lb.x >= 0 && lb.y >= 0 && lb.x + lb.width <= vb.width && lb.y + lb.height <= vb.height : true]); }
      return out; });
    let bad = [];
    for (const [i, ci, t, row, arc, npts, pt, lab, head, top, haloSame, rings, inside] of res) {
      const ms = T0 + i * 600000, wantRow = Math.floor((ms - T0) / HOUR), i0 = wantRow * 6, i1 = Math.min(i0 + 6, 720);
      const d = new Date(T0 + wantRow * HOUR), hh = String(d.getUTCHours()).padStart(2, '0');
      const okRow = ci === i && t === new Date(ms).toISOString().replace('.000Z', 'Z') && row === String(wantRow) && arc === `${i0}-${i1}`;
      const okDraw = i1 > i0 ? npts === i1 - i0 + 1 && !pt && !lab : npts === 0 && pt && lab === 'hour continues beyond the checked path';
      const okHead = head.startsWith(`${d.getUTCDate()} Dec 2024, ${hh}:00 to `) && (wantRow === 120 ? / 01:00 on 27 Dec UTC$/.test(head) : head.endsWith(`${String((d.getUTCHours() + 1) % 24).padStart(2, '0')}:00 UTC`));
      if (!(okRow && okDraw && okHead && top && haloSame && rings === 1 && inside)) bad.push({ i, ci, row, arc, npts, pt, lab, head, top, haloSame, rings, inside });
    }
    ok('B all 721 stops: row = floor to the hour, arc = the hour (7 points), clipped at 27 Dec 00:00, the marker drawn on top', res.length === 721 && bad.length === 0, bad.slice(0, 4));
    ok('B (R5) at every stop: a dark halo under the arc on exactly the arc\'s points (never longer), one locating ring, and any label wholly inside the drawing', res.every(r => r[10] && r[11] === 1 && r[12]), res.filter(r => !(r[10] && r[11] === 1 && r[12])).slice(0, 3));
    ok('B both ends: 22 Dec 00:00 → row 0, arc 0–6; 27 Dec 00:00 → row 120, a point labelled "hour continues beyond the checked path"', res[0][3] === '0' && res[0][4] === '0-6' && res[720][3] === '120' && res[720][4] === '720-720' && res[720][7] === 'hour continues beyond the checked path');
    ok('B the stop before the end (26 Dec 23:50) → row 119, arc 714–720', res[719][3] === '119' && res[719][4] === '714-720');
    // cursor on the charts follows the row
    const cur = await o.p.evaluate(() => { const r = document.getElementById('craft-range'); r.value = 75; r.dispatchEvent(new Event('input')); return [...document.querySelectorAll('.pdcur')].map(c => [c.hasAttribute('hidden') || getComputedStyle(c).display === 'none', +c.getAttribute('x'), +c.getAttribute('width')]); });
    const X = ms => 52 + (ms - T0) / (121 * HOUR) * (600 - 52 - 8);
    ok('B the chart cursor covers the selected hour (12:00–13:00 on 22 Dec for stop 75; drawn to 0.1 unit) and is actually displayed on all four charts (no hidden attribute; computed display not none)', cur.length === 4 && cur.every(([h, x, w]) => !h && Math.abs(x - X(T0 + 12 * HOUR)) < 0.12 && Math.abs(x + w - X(T0 + 13 * HOUR)) < 0.12), cur);
    // the arc lies on the drawn path: its points are the path's own samples
    const on = await o.p.evaluate(() => { const r = document.getElementById('craft-range'); r.value = 400; r.dispatchEvent(new Event('input'));
      const arc = document.querySelector('#craft-svg .parc').getAttribute('points').split(' '), path = [...document.querySelectorAll('#craft-svg .cp')].flatMap(p => p.getAttribute('points').split(' '));
      return { arc, inPath: arc.every(p => path.includes(p)) }; });
    ok('B the arc\'s points are samples of the drawn orbit (one hour = seven 10-minute points)', on.inPath && on.arc.length === 7, on);
    await o.ctx.close();
  }

  // ---------- C. statuses and breaks
  {
    const o = await mk(); await open(o);
    const at = async i => o.p.evaluate(i => { const r = document.getElementById('craft-range'); r.value = i; r.dispatchEvent(new Event('input'));
      return [...document.querySelectorAll('#pd-read .pds[data-series]')].map(e => [e.dataset.series, e.dataset.status, e.textContent]); }, i);
    const fmt = (v, dp) => v.toLocaleString('en-GB', { minimumFractionDigits: dp, maximumFractionDigits: dp });
    for (const row of [0, 11, 12, 13, 60, 109, 110, 120]) {
      const got = await at(row * 6 + (row === 120 ? 0 : 3));
      const want = ['field', 'speed', 'density', 'temp'].map(k => { const s = DATA.series[k], c = s.status[row], v = s.values[row], dp = { field: 2, speed: 1, density: 1, temp: 0 }[k], unit = s.unit, name = { field: 'Field', speed: 'Proton speed', density: 'Proton density', temp: 'Radial proton temperature' }[k];
        return [k, c, c === 'u' ? `${name}: unavailable in this hourly product` : `${name}: ${fmt(v, dp)} ${unit}` + (c === 'p' ? ' — partial hour (about 13 min of records sampled)' : c === 'q' ? ' — published hourly value; temperature’s within-hour support not verified' : '')]; });
      ok(`C row ${row}: each series reads its own value and status from the file`, JSON.stringify(got) === JSON.stringify(want), { got, want });
    }
    ok('C the file: 22 Dec 12:00 is the partial hour; 13:00 on 22 Dec to 13:00 on 26 Dec unavailable (97 rows); field complete', DATA.series.speed.status.slice(12, 14) === 'pu' && DATA.series.speed.status.slice(13, 110) === 'u'.repeat(97) && DATA.series.speed.status[110] === 'v' && !DATA.series.field.status.includes('u'));
    const shape = await o.p.evaluate(() => Object.fromEntries([...document.querySelectorAll('.pdchart')].map(f => [f.dataset.series, {
      lines: [...f.querySelectorAll('.pdl')].map(p => p.getAttribute('d')), part: [...f.querySelectorAll('.pdp')].map(p => p.getAttribute('d')), gaps: [...f.querySelectorAll('.pdgap')].map(g => [+g.getAttribute('x'), +g.getAttribute('width')]) }])));
    const X = ms => 52 + (ms - T0) / (121 * HOUR) * (600 - 52 - 8), xs = d => [...d.matchAll(/[MH]\s*([\d.]+)/g)].map(m => +m[1]);
    ok('C field: one unbroken line, no gap', shape.field.lines.length === 1 && shape.field.part.length === 0 && shape.field.gaps.length === 0, shape.field);
    for (const k of ['speed', 'density']) {
      const s = shape[k], g = s.gaps[0], all = s.lines.flatMap(xs);
      ok(`C ${k}: two lines and one dashed partial hour; the gap shaded from 13:00 on 22 Dec to 13:00 on 26 Dec`, s.lines.length === 2 && s.part.length === 1 && s.gaps.length === 1 && Math.abs(g[0] - X(T0 + 13 * HOUR)) < 0.06 && Math.abs(g[0] + g[1] - X(T0 + 110 * HOUR)) < 0.06, s);
      ok(`C ${k}: no line crosses the gap or the partial hour (no bridging)`, all.every(x => x <= X(T0 + 12 * HOUR) + 0.06 || x >= X(T0 + 110 * HOUR) - 0.06), all.filter(x => x > X(T0 + 12 * HOUR) + 0.06 && x < X(T0 + 110 * HOUR) - 0.06));
      const ys = s.lines.flatMap(d => [...d.matchAll(/M\s*[\d.]+\s+([\d.]+)|V([\d.]+)/g)].map(m => +(m[1] || m[2])));
      ok(`C ${k}: no point drawn at zero`, ys.every(y => y < 132 - 24 - 0.5), ys.filter(y => y >= 132 - 24 - 0.5));
    }
    const ugap = await at(50 * 6);
    ok('C an unavailable hour shows words, never a number', ugap.filter(x => x[1] === 'u').every(x => !/\d/.test(x[2])) && ugap.filter(x => x[1] === 'u').length === 3, ugap);
    await o.ctx.close();
  }

  // ---------- G. the temperature chart (Sun additions A)
  {
    const o = await mk(); await open(o);
    const T = DATA.series.temp, Dn = DATA.series.density;
    ok('G the file: temperature status has v/u/q only; q exactly at row 12; 97 gaps, identical rows to density; values as published (182,754 K at 22 Dec 12:00; 198,392 K at 26 Dec 14:00)',
      /^[vuq]+$/.test(T.status) && T.status.indexOf('q') === 12 && T.status.lastIndexOf('q') === 12 && T.status.split('').filter(c => c === 'u').length === 97
      && [...T.status].every((c, i) => (c === 'u') === (Dn.status[i] === 'u')) && T.values[12] === 182754 && T.values[110] === 198392 && T.unit === 'K' && DATA.status_codes.q && DATA.hapi_info_sha256, { st: T.status.slice(0, 15) });
    ok('G the three earlier series never carry q', ['field', 'speed', 'density'].every(k => !DATA.series[k].status.includes('q')));
    const g = await o.p.evaluate(() => { const f = document.querySelector('.pdchart[data-series="temp"]');
      return { lines: [...f.querySelectorAll('.pdl')].length, part: [...f.querySelectorAll('.pdp')].map(p => p.dataset.status), note: (f.querySelector('.pdnote') || {}).textContent || '', aria: f.querySelector('svg').getAttribute('aria-label') }; });
    ok('G temperature chart: two lines, one dashed q hour (its own segment), never joined across the gap', g.lines === 2 && g.part.join() === 'q', g);
    ok('G temperature chart carries its note (radial temperature at the spacecraft; not the Sun’s surface or corona, not the spacecraft)', g.note === 'The protons’ radial temperature at the spacecraft, from the published hourly product — not the Sun’s surface or corona, and not the spacecraft.', g.note);
    ok('G temperature chart names its unit for screen readers', /unit K$/.test(g.aria), g.aria);
    const r12 = await o.p.evaluate(() => { const r = document.getElementById('craft-range'); r.value = 75; r.dispatchEvent(new Event('input')); const e = document.querySelector('#pd-read .pds[data-series="temp"]'); return [e.dataset.status, e.textContent]; });
    ok('G 22 Dec 12:00 reads the q wording, never density’s "about 13 min" wording', r12[0] === 'q' && r12[1] === 'Radial proton temperature: 182,754 K — published hourly value; temperature’s within-hour support not verified' && !/13 min/.test(r12[1]), r12);
    const help = await o.p.textContent('#parker-data .cscale');
    ok('G help text explains the radial temperature and that its averaging rule and conversion are not stated, and that its partial hour support is not verified', /Radial proton temperature: the published hourly value/.test(help) && /does not state its exact averaging rule or conversion/.test(help) && /for temperature that hour’s support is not verified/.test(help));
    ok('G no page errors', o.errs.length === 0, o.errs);
    await o.ctx.close();
  }

  // ---------- D. never on the current marker
  {
    const o = await mk(); await open(o, '?t=2026-11-13T06:00:00Z');
    const st = await o.p.evaluate(() => ME.craftState()), d = await D(o);
    ok('D a current (hub) position is drawn …', st.kind === 'hub' && st.i >= 0, st);
    ok('D … and no measurement is attached to it: no row, no arc, cursors hidden, words say so', d.row === '-1' && !d.arc && (await o.p.locator('#craft-svg .parc, #craft-svg .parcpt').count()) === 0 && (await o.p.evaluate(() => [...document.querySelectorAll('.pdcur')].every(c => c.hasAttribute('hidden') && getComputedStyle(c).display === 'none'))) && /not attached to it/.test(await o.p.textContent('#pd-read')) && /^Historical example: 22–27 Dec 2024$/.test(await o.p.textContent('#pd-state')), { d, r: await o.p.textContent('#pd-read') });
    // moving to the dated example attaches the hour again
    await o.p.evaluate(() => { const b = document.getElementById('craft-example'); if (b) b.click(); });
    await o.ctx.close();
    const h = await mk({ fx: FX24 }); await open(h, '?t=2024-12-24T12:00:00Z');
    const sh = await h.p.evaluate(() => ME.craftState()), dh = await D(h);
    ok('D a hub read that covers 24 Dec 2024 12:00 is the position drawn (hub first) …', sh.kind === 'hub' && sh.t === '2024-12-24T12:00:00Z', sh);
    ok('D … and even at that time no measurement is attached to it', dh.row === '-1' && !dh.arc && (await h.p.locator('#craft-svg .parc, #craft-svg .parcpt').count()) === 0 && /not attached to it/.test(await h.p.textContent('#pd-read')), dh);
    await h.ctx.close();
    const q = await mk(); await open(q, '?t=2025-03-01T00:00:00Z');
    const d2 = await D(q);
    ok('D a time outside the example with no position: no row, no arc', d2.row === '-1' && !d2.arc && (await q.p.locator('#craft-svg .parc').count()) === 0, d2);
    const b2 = await q.p.$('#craft-example'); if (b2) { await b2.click(); await q.p.waitForTimeout(200); }
    ok('D "View a dated example" brings the hour back (row 60)', (await D(q)).row === '60');
    const vis = () => q.p.evaluate(() => [...document.querySelectorAll('.pdcur')].map(c => !c.hasAttribute('hidden') && getComputedStyle(c).display !== 'none'));
    const v1 = await vis();
    await q.p.evaluate(() => document.dispatchEvent(new CustomEvent('me:craft-select', { detail: { kind: 'hub', t: '2026-11-13T06:00:00Z', i: 0 } })));
    const v2 = await vis();
    ok('D (A1) the four cursors are displayed for the dated hour, and hidden again (attribute and display) when the selection becomes a current position', v1.length === 4 && v1.every(Boolean) && v2.length === 4 && v2.every(x => !x), { v1, v2 });
    await q.ctx.close();
  }

  // ---------- E. data-file failure
  for (const [name, data] of [['missing (404)', { status: 404 }], ['corrupt (one byte changed)', { body: (() => { const x = Buffer.from(DATA_BYTES); x[200] = x[200] === 0x31 ? 0x32 : 0x31; return x; })() }], ['wrong shape (120 rows), however its sha', { body: Buffer.from(JSON.stringify({ ...DATA, time: { ...DATA.time, n: 120 } })) }]]) {
    const o = await mk({ data }); await open(o);
    await o.p.waitForFunction(() => document.getElementById('parker-data').dataset.ready, null, { timeout: 15000 }).catch(() => {});
    ok(`E data file ${name}: "Measurements unavailable", no charts`, (await o.p.textContent('#pd-state')) === 'Measurements unavailable' && (await o.p.locator('.pdchart').count()) === 0 && /orbit and the slider are unaffected/   /* D6 position-free wording (Sun viewer, 18 Dec 2026) */.test(await o.p.textContent('#pd-read')));
    await o.p.evaluate(() => { const r = document.getElementById('craft-range'); r.value = 500; r.dispatchEvent(new Event('input')); });
    ok(`E data file ${name}: the slider and orbit still work, and no arc is drawn`, (await o.p.evaluate(() => ME.craftState().i)) === 500 && (await o.p.locator('#craft-svg .cm').count()) === 1 && (await o.p.locator('#craft-svg .parc').count()) === 0);
    await o.ctx.close();
  }

  // ---------- F. 360 px
  {
    const o = await mk({ w: 360 }); await open(o);
    const m = await o.p.evaluate(() => ({ sw: document.documentElement.scrollWidth, charts: [...document.querySelectorAll('.pdchart svg')].map(s => s.getBoundingClientRect().right) }));
    ok('F 360 px: no sideways scroll; charts fit', m.sw <= 360 && m.charts.every(r => r <= 360), m);
    await o.ctx.close();
  }

  await b.close();
  console.log(`parker-data-ui: ${pass} passed, ${fail} failed${BREAK ? ' (BREAK=' + BREAK + ')' : ''}`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('FAIL crashed', e && e.stack); process.exit(1); });
