/* ME-015 fixes A–D (23 Dec 2026, branch me015-fixes-preview; docs/concepts/ME-015-HEALTH-FRESHNESS-ASSESSMENT.md).
 *   A  a layer whose first load has not finished says "loading", never "no snapshot from the hub"; per layer, counts AND records
 *   B  beside the globe, one line per data layer that is on and shows no usable data, with the card's own reason; on phones outside the Key
 *   C  the ships reason states time connected and message gaps separately; a missing gap figure is never zero
 *   D  a header-only fires file later in the day is a file with no detections, not "collector reported down"; the run's note decides
 * Hub answers are fixtures; no live hub, no provider. The page is served by this file.
 * Run:   NODE_PATH=<playwright and globe.gl> node --no-warnings phase1/me015-fixes-ui.test.cjs
 * TREE=<dir>   run the same checks on another tree (old main must fail)
 * BREAK=<name> weaken one rule in the served page (see BREAKS); each must fail.
 * OUT=<file>   write every reading as JSON; SHOTS=<dir> save screenshots. */
'use strict';
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), http = require('http');
const TREE = path.resolve(process.env.TREE || path.join(__dirname, '..')), BREAK = process.env.BREAK || '', HUB = 'https://mother-earth.chadoberholzer.workers.dev';
const G = fs.readFileSync(require.resolve('globe.gl').replace(/dist.*$/, 'dist/globe.gl.min.js'), 'utf8');
let pass = 0, fail = 0; const failed = []; const ok = (n, c, got) => { if (c) pass++; else { fail++; failed.push(n); console.log(`FAIL  ${n}${got !== undefined ? '\n      got: ' + JSON.stringify(got).slice(0, 400) : ''}`); } };
const wd = setTimeout(() => { console.log('FAIL  suite exceeded 12 min'); process.exit(1); }, 12 * 60e3);
const files = { 'index.html': fs.readFileSync(path.join(TREE, 'index.html'), 'utf8'), 'app.js': fs.readFileSync(path.join(TREE, 'app.js'), 'utf8') };
const BREAKS = {
  'A-global': ['app.js', "return ME.tried[layer] ? {", "return ME.loadedAt ? {"],                                   // one global flag instead of per layer
'A-counts-only': ['index.html', "catch (e) { cells = null; }\n  try { snap", "catch (e) { cells = null; }\n  ME.tried[layer] = true; cards();\n  try { snap"],   // counts alone end the loading state, records still on their way
  'A-stuck': ['index.html', "finally { ME.tried[layer] = true; }", "finally { }"],                                 // a real failure never stops loading
  'B-off-layers': ['index.html', "DATA_LAYERS.filter(k => on[k] && !drawn", "DATA_LAYERS.filter(k => !drawn"],      // lines for layers that are off
  'B-any-drawn': ['index.html', "const missingLines = () => !globeOk ?", "const missingLines = () => !globeOk || drawnLayers().length ?"],   // silent once anything is drawn
  'B-zero-as-fault': ['index.html', "if (ME.total(s) === 0) return ZERO_OF[k];", ""],
  'B-key-only': ['index.html', "for (const id of ['why-legend', 'ps-why'])", "for (const id of ['why-legend'])"],     // phones: only inside the closed Key
  'C-gap-zero': ['app.js', "!hasG ? 'time lost to message gaps not reported' : g > 0", "g > 0"],
  'C-assume-gaps': ['app.js', "'time connected and message gaps not reported; '", "'(inferred from arrival gaps) '"],          // blames gaps with no evidence
  'C-hide-known-gap': ['app.js', "!hasC && !hasG", "!hasC"],                                                              // drops a reported gap because the connection figure is missing
  'D-clock': ['app.js', "ME.FIRMS_EMPTY.test((s && s.note) || '')", "new Date().getUTCHours() >= 4"],                 // the visitor's clock instead of the note: a failed fetch reads as an empty file
};
if (BREAK) { const b = BREAKS[BREAK]; if (!b || !files[b[0]].includes(b[1])) { console.log('FAIL  break did not apply'); process.exit(1); } files[b[0]] = files[b[0]].replace(b[1], b[2]); }
files.fast = files['app.js'].replace('5 * 60e3', '3e3'); ok('fast-poll variant applies', files.fast !== files['app.js']);

// ---------- fixtures
const iso = ms => new Date(Date.now() - ms).toISOString(), H = 3600e3, M = 60e3;
const cellOf = (a, b) => `${Math.floor((a + 90) / 4)}_${Math.floor((b + 180) / 4)}`, cov = { grade: 'partial', evidence: 'e', observed_fraction: 1 };
function build() {
  const NOW = iso(M), OBS = iso(3 * H), env = (layer, x) => ({ schema_version: 1, collector_version: '0.6.26', layer, window_start: OBS, window_end: NOW, retrieved_at: NOW, scheduled_for: NOW, source_status: 'ok', interruptions: [], stale_after_s: 10800, cells: {}, quantity: 'q', record_format: 'rows', ...x });
  const mk = (layer, fields, recs, x) => { const cells = {}, a = fields.indexOf('lat'), b = fields.indexOf('lng'); for (const r of recs) { const k = cellOf(r[a], r[b]); (cells[k] = cells[k] || { count: 0, coverage: cov }).count++; } return { snap: env(layer, { record_fields: fields, records: recs, cells, ...x }), cells: env(layer, { cells, ...x }) }; };
  const tag = new Date(Math.floor((Date.now() - 3 * H) / (3 * H)) * 3 * H).toISOString().replace('.000', '');
  return {
    usgs: mk('usgs', ['id', 'lat', 'lng', 'depth_km', 'mag', 'mag_type', 'observed_at', 'title', 'src'], [['q1', -33.9, 18.4, 10, 3.1, 'ml', OBS, 'M 3.1 - off Cape Town', '']], { source_generated_at: NOW, source_age_s: 40, stale_after_s: 900 }),
    firms: mk('firms', ['lat', 'lng', 'observed_at', 'confidence', 'frp_mw', 'satellite', 'daynight'], [[-33.5, 18.9, OBS, 'n', 5.8, 'N20', 'D'], [-12.1, 25.2, OBS, 'n', 9.1, 'N20', 'D']], { scope: 'world', raw_bytes: 5000, stale_after_s: 2400 }),
    ships: mk('ships', ['mmsi', 'name', 'lat', 'lng', 'sog_kn', 'class', 'observed_at', 'received_at'], [['601000001', 'TEST VESSEL', -33.8, 18.5, 9.1, 'A', OBS, NOW]], { window_s: 60, class_a: 1, class_b: 0, socket_connected_s: 59, message_gap_s: 0, collected_by: 'mac' }),
    drifters: mk('drifters', ['id', 'lat', 'lng', 'observed_at', 'sst_c', 'platform_type', 'country'], [['1501695', -33.26, 17.71, OBS, 17.48, 'DRIFTING BUOYS', 'UK']], { stale_after_s: 14400 }),
    plastic: mk('plastic', ['id', 'lat', 'lng', 'sampled_on', 'pieces_m3', 'check', 'original', 'method', 'mesh_mm', 'depth_m'], [['p1', -33.1, 19.2, '2015-02-03', 1.2, 'reproduced', 1.2, 'manta', .33, .15]], { stale_after_s: 259200, window_start: '2011-01-01', window_end: '2024-10-31' }),
    forest: { cells: env('forest', { cells: { '22_46': { count: 12, confidence: { nominal: 9, high: 3, highest: 0 }, since: '2026-11-08', queried_at: NOW, version: 'v1', coverage: cov } }, sweep: { answered: 559, cells_total: 559, oldest_queried_at: OBS } }) },
    swpc: { cells: env('swpc', { stale_after_s: 7200, index: { name: 'planetary K-index', value: 2, time_tag: tag }, status_reason: null }) },
  }; }
const both = (F, l, o) => { for (const k of ['snap', 'cells']) if (F[l][k]) Object.assign(F[l][k], o); };
const DOWN = { source_status: 'down', records: [], record_fields: [], cells: {}, raw_bytes: 200 };
const NOTE_EMPTY = 'empty response (header only) at 10:xx UTC: not a validated zero', NOTE_EARLY = 'no detections processed yet for today (UTC): FIRMS day_range=1 resets at 00:00 UTC and NRT runs ~2–3 h behind (header only)', NOTE_FETCH = 'TypeError: fetch failed';
{ const W = fs.readFileSync(path.join(TREE, 'phase1/worker.js'), 'utf8'); ok('D: the hub publishes the header-only note this suite uses', W.includes('empty response (header only) at ${new Date().getUTCHours()}:xx UTC: not a validated zero')); }

const TYPES = { '.js': 'application/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/^\//, '') || 'index.html', f = path.join(TREE, p); if (!f.startsWith(TREE)) { r.writeHead(403); return r.end(); }
  const b = srv.fast && p === 'app.js' ? files.fast : files[p] !== undefined ? files[p] : fs.existsSync(f) && fs.statSync(f).isFile() ? fs.readFileSync(f) : null; if (b === null) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' }); r.end(b); });
const sleep = ms => new Promise(r => setTimeout(r, ms)), rows = [];

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const BASE = `http://127.0.0.1:${srv.address().port}`;
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  // F = fixtures (mutable); opt.fail = {'firms': 500} or {'snapshot/firms': 500}; opt.hold = layers (or 'snapshot/x') whose answers wait for release()
  const open = async (F, opt = {}) => { const ctx = await browser.newContext({ viewport: { width: opt.w || 1280, height: (opt.w || 1280) <= 720 ? 844 : 900 }, reducedMotion: 'reduce' });
    let free; const gate = new Promise(r => { free = r; }); const hold = new Set(opt.hold || []); opt.fail = opt.fail || {};
    await ctx.route(/fonts\.|gibs\.earthdata/, r => r.abort()); await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: G }));
    await ctx.route(HUB + '/**', async r => { const p = new URL(r.request().url()).pathname.slice(1), [kind, l] = p.split('/'), h = { 'access-control-allow-origin': '*' };
      if (hold.has(l) || hold.has(p)) await gate; const code = opt.fail[l] || opt.fail[p]; try { if (code === 'net') return await r.abort(); if (code) return await r.fulfill({ status: code, headers: h, body: '{}' });
      const x = F[l] && (kind === 'snapshot' ? F[l].snap : kind === 'cells' ? F[l].cells : null); return await r.fulfill(x ? { status: 200, contentType: 'application/json', headers: h, body: JSON.stringify(x) } : { status: 404, headers: h, body: '{}' }); } catch (_) { } });
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); srv.fast = !!opt.fast; await p.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded' }); await p.waitForFunction(() => window.ME && ME.legendState && ME.layers);
    if (!opt.hold) await p.waitForFunction(() => !/no snapshot|loading/.test(document.getElementById('o-swpc').textContent) && document.getElementById('o-ships').textContent !== 'loading…', null, { timeout: 30000 }).catch(() => { }); await sleep(opt.hold ? 1500 : 700);
    const press = async (...ls) => { for (const l of ls) await p.evaluate(l => document.getElementById('tgl-' + l).click(), l); await sleep(900); };
    const read = async name => { const v = await p.evaluate(() => { const n = s => (s || '').replace(/\s+/g, ' ').trim(), shown = e => !!e && e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && e.getBoundingClientRect().width > 0, box = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round); };
        const c = {}; for (const l of ['usgs', 'firms', 'ships', 'forest', 'drifters', 'plastic', 'swpc']) c[l] = { badge: n(document.getElementById('s-' + l).textContent), bad: document.getElementById('s-' + l).classList.contains('bad'), title: document.getElementById('s-' + l).title, value: n(document.getElementById('v-' + l).textContent), obs: n(document.getElementById('o-' + l).textContent), meta: n(document.getElementById('m-' + l).textContent) };
        const near = ['why-legend', 'ps-why'].map(id => document.getElementById(id)).filter(shown), e = near[0];
        const clash = e ? ['key-btn', 'layers-btn', 'imgdate'].filter(id => { const o = document.getElementById(id); if (!shown(o)) return false; const a = box(e), b = box(o); return a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3]; }) : [];
        return { c, near: near.length, lines: e ? [...e.children].map(x => n(x.textContent)) : [], box: e && box(e), clash, overflow: e ? e.scrollWidth > e.clientWidth + 1 : false, legend: ME.legendState().line, key: n(document.getElementById('key-btn').textContent), layers: n(document.getElementById('layers-btn').textContent), pageOverflow: document.documentElement.scrollWidth > innerWidth, vh: innerHeight }; });
      v.errs = errs.slice(); rows.push({ name, width: opt.w || 1280, ...v }); if (process.env.SHOTS && opt.shot) { await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: path.join(process.env.SHOTS, opt.shot + '-' + (opt.w || 1280) + '.png') }); } return v; };
    return { p, press, read, free, close: () => ctx.close() }; };
  const one = async (name, layers, edit, opt = {}) => { const F = build(); if (edit) edit(F); const s = await open(F, opt); await s.press(...layers); const v = await s.read(name); ok(`${name}: no page error`, !v.errs.length, v.errs); await s.close(); return v; };
  const line = (v, label) => v.lines.find(x => x.startsWith(label + ' ')) || '';

  // ---------- A
  for (const w of [1280, 390]) { const F = build(), s = await open(F, { hold: ['firms'], w }); let v = await s.read('A first load held');
    ok(`A ${w}: fires held → badge "loading", not a fault colour`, v.c.firms.badge === 'loading' && !v.c.firms.bad, v.c.firms);
    ok(`A ${w}: ships queued behind fires → "loading"`, v.c.ships.badge === 'loading', v.c.ships);
    ok(`A ${w}: no "no snapshot" while pending`, !/no snapshot/.test(JSON.stringify([v.c.firms, v.c.ships])), v.c.firms);
    ok(`A ${w}: a finished layer already reads normally`, v.c.usgs.badge === 'current' && v.c.swpc.badge === 'fresh copy', [v.c.usgs.badge, v.c.swpc.badge]);
    ok(`A ${w}: off optional layers read "off"`, v.c.drifters.badge === 'off' && v.c.plastic.badge === 'off');
    await s.press('firms'); v = await s.read('A fires on while held'); ok(`A+B ${w}: near the globe says still loading`, /not drawn: still loading/.test(line(v, 'Fire detections')), v.lines);
    s.free(); await s.p.waitForFunction(() => document.getElementById('s-ships').textContent === 'current', null, { timeout: 15000 }).catch(() => { }); await sleep(500); v = await s.read('A after the answer');
    ok(`A ${w}: after success → current, line gone`, v.c.firms.badge === 'current' && !v.lines.length && v.near === 0, [v.c.firms, v.lines]); await s.close(); }
  { const F = build(), s = await open(F, { hold: ['snapshot/firms'] }); const v = await s.read('A counts in, records held'); ok('A: counts answered but records still held → still "loading"', v.c.firms.badge === 'loading', v.c.firms); await s.close(); }
  for (const code of [404, 500, 'net']) { const v = await one(`A first load fails (${code})`, ['firms'], null, { fail: { firms: code } }); ok(`A: ${code} → unknown, "no snapshot from the hub"`, v.c.firms.badge === 'unknown' && v.c.firms.bad && /no snapshot from the hub/.test(v.c.firms.meta), v.c.firms); ok(`B: ${code} → the same reason near the globe`, /not drawn: no snapshot from the hub/.test(line(v, 'Fire detections')), v.lines); }
  { const v = await one('A records fail, counts fine', ['firms'], null, { fail: { 'snapshot/firms': 500 } }); ok('A: records failed → current count, records withheld, not loading', v.c.firms.badge === 'current' && /cell outlines only \(records withheld\)/.test(v.legend) && !v.lines.length, [v.c.firms.badge, v.legend, v.lines]); }
  { const F = build(), opt = { fast: true, fail: {} }, s = await open(F, opt); await s.press('firms'); const v1 = await s.read('A later failure: before'); opt.fail.firms = 500; await s.p.waitForFunction(() => document.getElementById('s-firms').textContent !== 'current', null, { timeout: 20000 }).catch(() => { }); await sleep(300); const v2 = await s.read('A later failure: after');
    ok('A: a later failed refresh → unknown, never back to loading', v1.c.firms.badge === 'current' && v2.c.firms.badge === 'unknown' && /no snapshot from the hub/.test(line(v2, 'Fire detections')), [v1.c.firms.badge, v2.c.firms, v2.lines]); await s.close(); }
  { const F = build(), s = await open(F, { hold: ['drifters'] }); await s.press('drifters'); let v = await s.read('A buoys on, held'); ok('A+B: an optional layer loads → card and globe both say loading', v.c.drifters.badge === 'loading' && /still loading/.test(line(v, 'Drifting buoys')), [v.c.drifters, v.lines]); await s.press('drifters'); v = await s.read('A buoys off again'); ok('A+B: switched off → off, no line', v.c.drifters.badge === 'off' && !v.lines.length, v.lines); await s.close(); }

  // ---------- B: every case, both widths
  const cases = [
    ['drawn (control)', ['firms'], null, 'Fire detections', null],
    ['valid empty', ['usgs'], F => { F.usgs.snap.records = []; F.usgs.snap.cells = {}; F.usgs.cells.cells = {}; }, 'Earthquakes', /not drawn: the count is 0: no M2\.5\+ earthquakes in the last 24 h\./],
    ['fires before the first pass', ['firms'], F => both(F, 'firms', { ...DOWN, note: NOTE_EARLY }), 'Fire detections', /not drawn: Today’s detections aren’t available yet\./],
    ['fires empty file later in the day', ['firms'], F => both(F, 'firms', { ...DOWN, note: NOTE_EMPTY }), 'Fire detections', /not drawn: the latest file from NASA FIRMS listed no detections; this is not a confirmed zero\./],
    ['fires failed fetch', ['firms'], F => both(F, 'firms', { ...DOWN, note: NOTE_FETCH }), 'Fire detections', /not drawn: collector reported down: TypeError: fetch failed\./],
    ['fires stale copy', ['firms'], F => both(F, 'firms', { retrieved_at: iso(50 * M), window_end: iso(50 * M) }), 'Fire detections', /outlines only: last snapshot is over 40 min old \(50 min ago\)\./],
    ['ships nothing kept', ['ships'], F => both(F, 'ships', { ...DOWN, note: 'connect timeout (15 s)' }), 'Ships', /not drawn: collector reported down: connect timeout \(15 s\)\./],
    ['ships sample over 3 h', ['ships'], F => both(F, 'ships', { retrieved_at: iso(3.4 * H), window_end: iso(3.4 * H) }), 'Ships', /outlines only: last sample is over 3 h old/],
    ['ships attempt failed, sample kept', ['ships'], F => { both(F, 'ships', { retrieved_at: iso(40 * M), window_end: iso(40 * M) }); F.ships.cells.last_attempt = { run: iso(8 * M), at: iso(7 * M), status: 'down', reason: 'connect timeout (15 s)', consecutive: 1 }; }, 'Ships', null],
    ['records withheld (two runs)', ['firms'], F => { F.firms.cells = { ...F.firms.cells, retrieved_at: iso(7 * M) }; }, 'Fire detections', null],
    ['ships drawn, fires empty', ['ships', 'firms'], F => both(F, 'firms', { ...DOWN, note: NOTE_EMPTY }), 'Fire detections', /not drawn: the latest file/],
    ['forest not swept', ['forest'], F => Object.assign(F.forest.cells, { cells: {}, sweep: { answered: 0, cells_total: 559 } }), 'Forest disturbance', /not drawn: no cell has answered yet/],
    ['buoys: no snapshot', ['drifters'], F => { delete F.drifters; }, 'Drifting buoys', /not drawn: no snapshot from the hub\./],
    ['microplastic withheld', ['plastic'], F => { F.plastic.cells = { ...F.plastic.cells, retrieved_at: iso(7 * M) }; }, 'Microplastic samples', /outlines only: records withheld: /],
  ];
  for (const w of [1280, 390]) for (const [name, on, edit, label, want] of cases) { const v = await one(`B ${w} ${name}`, on, edit, { w, shot: /later in the day|fires empty|valid empty/.test(name) ? 'B-' + name.replace(/\W+/g, '-') : '' });
    if (want) { ok(`B ${w} ${name}: its own reason near the globe`, want.test(line(v, label)), v.lines); ok(`B ${w} ${name}: exactly one place, one line`, v.near === 1 && v.lines.length === 1, [v.near, v.lines]);
      ok(`B ${w} ${name}: in view, no overlap, no overflow`, !!v.box && v.box[1] >= 0 && v.box[3] <= v.vh && !v.clash.length && !v.overflow && !v.pageOverflow, [v.box, v.clash, v.overflow]); }
    else ok(`B ${w} ${name}: drawn → no line`, !v.lines.length && v.near === 0, v.lines);
    if (/withheld \(two/.test(name)) ok(`B ${w}: the withheld legend entry is unchanged`, v.legend === 'Fire detections: cell outlines only (records withheld)', v.legend);
    if (/sample kept/.test(name)) ok(`B ${w}: the kept sample stays drawn with its own time`, v.legend === 'vessel (last sample)' && /Showing ships from the/.test(v.c.ships.meta), [v.legend, v.c.ships.meta]);
    if (/^valid empty/.test(name)) ok(`B ${w}: a valid zero keeps "current" and 0`, v.c.usgs.badge === 'current' && v.c.usgs.value === '0', v.c.usgs); }
  { const v = await one('B nothing on', [], F => both(F, 'firms', { ...DOWN, note: NOTE_EMPTY })); ok('B: layers that are off get no line', !v.lines.length && v.near === 0, v.lines); }
  for (const w of [1440, 900, 768, 721, 720, 390, 360, 320]) { const v = await one(`B six layers missing at ${w}`, ['usgs', 'firms', 'ships', 'forest', 'drifters', 'plastic'], F => { both(F, 'usgs', { retrieved_at: iso(2 * H) }); both(F, 'firms', { ...DOWN, note: NOTE_EMPTY }); both(F, 'ships', { ...DOWN, note: 'connect timeout (15 s)' }); delete F.forest; delete F.drifters; delete F.plastic; }, { w, shot: 'B-six' });
    ok(`B ${w}: six layers, six lines, no overlap or sideways overflow`, v.lines.length === 6 && v.near === 1 && !v.clash.length && !v.overflow && !v.pageOverflow, [v.lines, v.box, v.clash]); }

  // ---------- C
  const deg = x => F => { for (const k of ['snap', 'cells']) { delete F.ships[k].socket_connected_s; delete F.ships[k].message_gap_s; Object.assign(F.ships[k], { source_status: 'degraded', connection_fraction_of_sample: .8505, elapsed_wall_s: 60.1, overlong_sample: false }, x); } };
  const tail = 'below our 90% standard — our sampling standard, not a statement about the source or the sea';
  for (const [name, x, want] of [
    ['connection loss only (22 Dec 10:07 sample)', { socket_connected_s: 51, message_gap_s: 0 }, 'connected for 51 s of the 60 s sample; no message gaps over 10 s; messages flowed for 85% of the 60 s sample, ' + tail],
    ['gaps only', { socket_connected_s: 60, message_gap_s: 14, connection_fraction_of_sample: .7667 }, 'connected for 60 s of the 60 s sample; message gaps over 10 s added up to 14 s; messages flowed for 76.6% of the 60 s sample, ' + tail],
    ['both', { socket_connected_s: 51, message_gap_s: 12, connection_fraction_of_sample: .65 }, 'connected for 51 s of the 60 s sample; message gaps over 10 s added up to 12 s; messages flowed for 65% of the 60 s sample, ' + tail],
    ['gap figure missing', { socket_connected_s: 51 }, 'connected for 51 s of the 60 s sample; time lost to message gaps not reported; messages flowed for 85% of the 60 s sample, ' + tail],
    ['gaps reported, connection missing', { message_gap_s: 12, connection_fraction_of_sample: .8 }, 'time connected not reported; message gaps over 10 s added up to 12 s; messages flowed for 80% of the 60 s sample, ' + tail],
    ['zero gaps reported, connection missing', { message_gap_s: 0 }, 'time connected not reported; no message gaps over 10 s; messages flowed for 85% of the 60 s sample, ' + tail],
    ['older record, neither figure', {}, 'time connected and message gaps not reported; messages flowed for 85% of the 60 s sample, ' + tail],
    ['cloud reason code, neither figure', { collected_by: 'cloud', status_reason: { code: 'sample_flow_below_standard', fraction: .8367, window_s: 60 } }, 'time connected and message gaps not reported; messages flowed for 83.6% of the 60 s sample, ' + tail],
    ['cloud reason code', { collected_by: 'cloud', socket_connected_s: 50.2, message_gap_s: 0, status_reason: { code: 'sample_flow_below_standard', fraction: .8367, window_s: 60 } }, 'connected for 50.2 s of the 60 s sample; no message gaps over 10 s; messages flowed for 83.6% of the 60 s sample, ' + tail],
    ['overlong sample', { overlong_sample: true, elapsed_wall_s: 80, socket_connected_s: 51, message_gap_s: 0 }, 'the sample ran 80 s against a 60 s window, over our 75 s limit (1.25 × the window), so it is not counted as a full sample — our sampling standard, not a statement about the source or the sea'],
  ]) { const v = await one('C ' + name, ['ships'], deg(x)); ok(`C ${name}: reason`, v.c.ships.title === want, v.c.ships.title); ok(`C ${name}: badge and drawing unchanged`, v.c.ships.badge === 'degraded' && v.legend === 'vessel (last sample)' && !v.lines.length, [v.c.ships.badge, v.legend]); }

  // ---------- D: every surface that shares the wording, and the visitor's clock
  for (const [name, note, want, not] of [['header-only note', NOTE_EMPTY, 'the latest file from NASA FIRMS listed no detections; this is not a confirmed zero', /collector reported down/], ['failed fetch', NOTE_FETCH, 'collector reported down: TypeError: fetch failed', /listed no detections/], ['early-day note', NOTE_EARLY, 'Today’s detections aren’t available yet', /listed no detections|collector reported down/]]) {
    const F = build(); both(F, 'firms', { ...DOWN, note }); const s = await open(F); await s.press('firms'); const v = await s.read('D ' + name);
    const o = await s.p.evaluate(() => { const f = ME.state.firms; return { report: ME.report(ME.readings()), place: ME.placeRows({ cell: { id: '14_49', ref: 'x', south: -34, north: -30, west: 16, east: 20, area_km2: 1 }, statement: 's', layers: { firms: { ...f, state: 'withheld', why: 'w' } } }).find(r => r[0] === 'Fire detections')[1] }; });
    const all = { card: v.c.firms.meta, tooltip: v.c.firms.title, near: line(v, 'Fire detections'), report: typeof o.report === 'string' ? o.report : JSON.stringify(o.report), place: o.place };
    for (const [k, t] of Object.entries(all)) ok(`D ${name}: ${k}`, t.includes(want) && !not.test(k === 'report' ? (t.match(/fires: unknown[^.]*/) || [''])[0] : t), t.slice(0, 300)); ok(`D ${name}: still unknown, no count`, v.c.firms.badge === 'unknown' && v.c.firms.value === '–', v.c.firms); await s.close(); }

  await browser.close(); srv.close(); clearTimeout(wd); if (process.env.OUT) fs.writeFileSync(process.env.OUT, JSON.stringify({ when: new Date().toISOString(), tree: process.env.TREE ? 'other' : 'this', break: BREAK || null, pass, fail, failed, rows }, null, 1));
  console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('FAIL', e.stack); process.exit(1); });
