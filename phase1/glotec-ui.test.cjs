/* Mother Earth — GloTEC dated-frame preview (glotec-preview; assessment rev 2 §8 B1–B9). Real globe.gl 2.45.0 (SwiftShader),
 * hub routed to fixtures, GIBS = a uniform dark-ocean PNG. Runs against the committed asset (assets/glotec/) whose source stays private.
 * Expected tap values come from phase1/glotec/expected-taps.json, read on the Mac directly from NOAA's NetCDF by nearest grid point —
 * never from the asset or the page. Builder-side invalid-source controls: phase1/glotec/builder_controls.py (run on the Mac).
 * Run: NODE_PATH=/opt/npm-tools/node_modules node phase1/glotec-ui.test.cjs   (python3 -m http.server 8899 in the repo; /home/claude/spike
 *      with globe.gl@2.45.0 + pngjs)
 * Code breaks (each must make this suite fail): BREAK=no-clamp|no-wrap|round-pick|flip-rows|no-hash|no-range|no-stats|no-gen|
 *      tec-off-by-one|pickable|zero-as-support|no-inspector-refresh
 */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { PNG } = require('/home/claude/spike/node_modules/pngjs');
const BASE = process.env.ME_BASE || 'http://127.0.0.1:8899', HUB = 'https://mother-earth.chadoberholzer.workers.dev';
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const EXP = JSON.parse(fs.readFileSync(path.join(__dirname, 'glotec/expected-taps.json'), 'utf8'));
const MAN_PATH = '/assets/glotec/glotec-20261215T1205Z.json', BIN_PATH = '/assets/glotec/glotec-20261215T1205Z.bin';
const MAN = fs.readFileSync(path.join(ROOT, MAN_PATH)), BIN = fs.readFileSync(path.join(ROOT, BIN_PATH));
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex');
const ocean = new PNG({ width: 64, height: 32 }); for (let i = 0; i < ocean.data.length; i += 4) { ocean.data[i] = 16; ocean.data[i + 1] = 35; ocean.data[i + 2] = 58; ocean.data[i + 3] = 255; }
const OCEAN_PNG = PNG.sync.write(ocean);
const RUN = new Date(Date.now() - 60e3).toISOString();
let pass = 0, fail = 0; const ok = (n, c, got) => { if (c) pass++; else { fail++; console.log(`FAIL  ${n}${got !== undefined ? `\n      got: ${JSON.stringify(got).slice(0, 600)}` : ''}`); } };
const wd = setTimeout(() => { console.log('FAIL  suite exceeded 15 min — failure, not a hang'); process.exit(1); }, 15 * 60e3);

// ---------- the contract, reimplemented here from the manifest and the assessment (not imported from the page)
const TEC_EDGES = [0, 10, 20, 30, 40, 50, 60, 70];
const TEC_COL = ['#440154', '#443983', '#31688e', '#21918c', '#35b779', '#90d743', '#fde725', '#ffffff'];
const SUP_COL = ['#59616d', '#c6dbef', '#9ecae1', '#6baed6', '#3182bd', '#08519c'];
const rgb = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const clsOf = v => { let k = -1; for (let j = 0; j < TEC_EDGES.length; j++) if (v >= TEC_EDGES[j]) k = j; return k; };
const binRule = (lat, lng) => ({ row: Math.min(71, Math.max(0, Math.floor((lat + 90) / 2.5))), col: Math.floor((((lng + 180) % 360) + 360) % 360 / 5) % 72 });
const decodeBin = b => { const tec = [], sup = []; for (let i = 0; i < 5184; i++) tec.push(b.readUInt16LE(2 * i)); for (let i = 0; i < 5184; i++) sup.push(b[10368 + i]); return { tec, sup }; };
const DEC = decodeBin(BIN);

function breakJs(src) {
  const b = (from, to) => { if (!src.includes(from)) { console.log('BREAK pattern not found: ' + from.slice(0, 80)); process.exit(2); } src = src.split(from).join(to); };
  switch (BREAK) {
    case 'no-clamp': b('const row = Math.min(G.ROWS - 1, Math.max(0, Math.floor((lat + 90) / G.DLAT)));', 'const row = Math.floor((lat + 90) / G.DLAT);'); break;
    case 'no-wrap': b('const col = Math.floor(wrap360(lng + 180) / G.DLON) % G.COLS;', 'const col = Math.floor((lng + 180) / G.DLON);'); break;
    case 'round-pick': b('Math.floor((lat + 90) / G.DLAT)', 'Math.round((lat + 90) / G.DLAT)'); break;
    case 'flip-rows': b('o = ((G.ROWS - 1 - row) * G.COLS + col) * 4', 'o = (row * G.COLS + col) * 4'); break;
    case 'no-hash': b("if (hex(await crypto.subtle.digest('SHA-256', buf)) !== sha) throw", 'if (false) throw'); break;
    case 'no-range': b("if (s > 5) return { why:", "if (false) return { why:"); break;
    case 'no-stats': b("if (lo !== m.stats.tec_min_0p01 || hi !== m.stats.tec_max_0p01) return", "if (false) return"); b("if (counts[s] !== m.stats.support_counts[String(s)]) return", "if (false) return"); break;
    case 'no-gen': b("if (why === 'superseded' || gen !== st.gen || !st.on) return;", "if (why === 'superseded') return;"); b("if (gen !== st.gen) return null;", ''); b("if (gen !== st.gen) return 'superseded';", ''); break;
    case 'tec-off-by-one': b('const v = dv.getUint16(2 * i, true);', 'const v = dv.getUint16(2 * i, false);'); break;
    case 'pickable': b('mesh.raycast = () => { };          // never a pick target', ''); break;
    case 'no-inspector-refresh': b("    if (typeof ME.refreshInspectorTapRows === 'function') ME.refreshInspectorTapRows();", ''); break;
    case 'zero-as-support': b("? '0 — no F-region observations reported", "? '0 — no instruments nearby; pure background model; no F-region observations reported"); break;
  }
  return src;
}

(async () => {
  ok('S setup: committed manifest pins the committed asset (sha256 and bytes)', JSON.parse(MAN).asset.sha256 === sha256(BIN) && BIN.length === 15552);
  ok('S setup: glotec.js pins the committed manifest', fs.readFileSync(path.join(ROOT, 'glotec.js'), 'utf8').includes(`MANIFEST_SHA256: '${sha256(MAN)}'`));
  ok('S setup: no NOAA source file in the repository', !fs.readdirSync(path.join(ROOT, 'assets/glotec')).some(f => /\.nc$|\.geojson$/.test(f)));
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  // mode: { man: Buffer, bin: Buffer, pin: sha | null, delayMs }
  const run = async (viewport, mode = {}) => {
    const ctx = await browser.newContext({ viewport, reducedMotion: 'reduce' });
    const hits = [];
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    await ctx.route('**/fonts.googleapis.com/**', r => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    await ctx.route('**/gibs.earthdata.nasa.gov/**', r => r.fulfill({ status: 200, contentType: 'image/png', body: OCEAN_PNG }));
    await ctx.route(BASE + '/**', async route => {
      const p = new URL(route.request().url()).pathname;
      if (p === '/glotec.js') {
        let src = fs.readFileSync(path.join(ROOT, 'glotec.js'), 'utf8');
        if (mode.pin) src = src.replace(/MANIFEST_SHA256: '[0-9a-f]{64}'/, `MANIFEST_SHA256: '${mode.pin}'`);
        return route.fulfill({ status: 200, contentType: 'application/javascript', body: breakJs(src) });
      }
      if (p === MAN_PATH || p === BIN_PATH) {
        hits.push(p);
        if (mode.delayMs) await new Promise(r => setTimeout(r, mode.delayMs));
        const body = p === MAN_PATH ? (mode.man || MAN) : (mode.bin || BIN);
        return route.fulfill({ status: 200, contentType: p.endsWith('.json') ? 'application/json' : 'application/octet-stream', body });
      }
      route.continue();
    });
    await ctx.route(HUB + '/**', route => {
      const p = new URL(route.request().url()).pathname;
      const body = p.startsWith('/snapshot/orbital') || p.startsWith('/elements') || p.startsWith('/place') ? null
        : { layer: p.split('/').pop(), retrieved_at: RUN, stale_after_s: 10800, cells: {}, quantity: 'i', sweep: { answered: 0, cells_total: 559, oldest_queried_at: RUN }, index: null };
      if (!body) return route.fulfill({ status: 404, body: '{}' });
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
    });
    const page = await ctx.newPage(); const perr = []; page.on('pageerror', e => perr.push(String(e).slice(0, 200)));
    await page.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.ME && ME.glotec && ME.globe && ME.globe() && ME.renderState && ME.renderState(), null, { timeout: 30000 });
    await page.waitForTimeout(1200);
    return { ctx, page, hits, perr };
  };
  const st = page => page.evaluate(() => ME.glotec.test.state());
  const enable = async page => {
    const t0 = Date.now();
    await page.click('#tgl-glotec');
    await page.waitForFunction(() => { const s = ME.glotec.test.state(); return s.status === 'ready' || s.status === 'unavailable'; }, null, { timeout: 60000 });
    return { s: await st(page), wallMs: Date.now() - t0 };
  };
  const rows = (page, lat, lng) => page.evaluate(([a, b]) => { const r = ME.glotec.rowsAt(a, b); return r ? Object.fromEntries(r.map(x => [x[0], x[1]])) : null; }, [lat, lng]);
  const tex = page => page.evaluate(() => { const m = ME.globe().scene().getObjectByProperty('__glotec', true) || (() => { let f = null; ME.globe().scene().traverse(o => { if (o.__glotec) f = o; }); return f; })();
    if (!m) return null; const cv = m.material.map.image; return { w: cv.width, h: cv.height, px: [...cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data], mag: m.material.map.magFilter, min: m.material.map.minFilter, mip: m.material.map.generateMipmaps,
      pickHits: m.raycast === Object.getPrototypeOf(m).raycast ? 1 : 0 }; });

  // ================= A. off on load
  let { ctx, page, hits, perr } = await run({ width: 1280, height: 860 });
  let s = await st(page);
  ok('A1 off on load: status off, no mesh, card key and legend hidden', s.status === 'off' && !s.mesh && await page.evaluate(() => document.getElementById('gt-legend').hidden && document.getElementById('glotec-key').hidden), s);
  ok('A1 off on load: ZERO GloTEC requests', hits.length === 0, hits);
  ok('A1 card names the frame time and says modelled, not live', await page.evaluate(() => { const c = document.getElementById('card-glotec').textContent; return /15 Dec 2026, 12:05 UTC/.test(c) && /Modelled/.test(c) && /not live/.test(c); }));
  ok('A1 Layers panel lists the switch under "Analysed and modelled"', await page.evaluate(() => { const r = document.querySelector('#layers-list [data-for="#tgl-glotec"]'); if (!r) return false; let g = r.previousElementSibling; while (g && !g.classList.contains('lp-g')) g = g.previousElementSibling; return !!g && g.textContent === 'Analysed and modelled'; }));
  const keyN0 = await page.evaluate(() => document.getElementById('key-n').textContent);
  const polys0 = await page.evaluate(() => [ME.globe().polygonsData().length, ME.globe().pointsData().length]);

  // ================= B. enable
  const en = await enable(page); s = en.s;
  ok('B1 enable → ready, mesh present', s.status === 'ready' && s.mesh, s);
  ok('B1 requests are exactly the manifest then the asset', JSON.stringify(hits) === JSON.stringify([MAN_PATH, BIN_PATH]), hits);
  ok('B1 bytes read: manifest 2,101 B and asset 15,552 B', s.bytes['glotec-20261215T1205Z.json'] === MAN.length && s.bytes['glotec-20261215T1205Z.bin'] === 15552, s.bytes);
  const T = await tex(page);
  ok('B2 texture 72 × 72, NEAREST filtering, no mipmaps', T && T.w === 72 && T.h === 72 && T.mag === 1003 && T.min === 1003 && T.mip === false, T && { w: T.w, h: T.h, mag: T.mag });
  ok('B2 overlay is never a pick target', T && T.pickHits === 0, T && T.pickHits);
  ok('B2 Key counts GloTEC as one layer; legend shows frame time and "modelled, not live"', await page.evaluate(k => document.getElementById('key-n').textContent !== k && /15 Dec 2026, 12:05 UTC/.test(document.getElementById('gt-legend').textContent) && /modelled, not live/.test(document.getElementById('gt-legend').textContent), keyN0));
  ok('B2 legend states grid points in display bins, not area averages', await page.evaluate(() => /grid-point values in Mother Earth's 2\.5° × 5° display bins; not area averages/.test(document.getElementById('gt-legend').textContent)));
  ok('B2 card status says day/night shows now, not the frame time', await page.evaluate(() => /Day\/night shading, if on, shows now, not this frame's time/.test(document.getElementById('o-glotec').textContent)));
  ok('B2 sibling layers unchanged: polygon and point counts the same with GloTEC on', JSON.stringify(polys0) === JSON.stringify(await page.evaluate(() => [ME.globe().polygonsData().length, ME.globe().pointsData().length])));
  console.log(`      measured (headless SwiftShader on a 2-core container; not a real GPU or phone): click→ready ${en.wallMs} ms; ${JSON.stringify(s.timings)}`);

  // every bin: the painted colour is the class of the asset value at that grid point (canvas row 0 = northernmost)
  let bad = T ? 0 : 5184; const firstBad = [];
  if (T) for (let row = 0; row < 72; row++) for (let col = 0; col < 72; col++) {
    const i = row * 72 + col, o = ((71 - row) * 72 + col) * 4, want = rgb(TEC_COL[clsOf(DEC.tec[i] / 100)]);
    if (Math.abs(T.px[o] - want[0]) > 2 || Math.abs(T.px[o + 1] - want[1]) > 2 || Math.abs(T.px[o + 2] - want[2]) > 2 || T.px[o + 3] !== 205) { bad++; if (firstBad.length < 3) firstBad.push({ row, col, got: T.px.slice(o, o + 4), want }); } }
  ok('B3 all 5,184 TEC bins painted with their grid point\'s fixed class (±2 per channel: canvas alpha premultiplication), northern row at the top', bad === 0, { bad, firstBad });
  const counts = {}; for (const v of DEC.tec) { const k = clsOf(v / 100); counts[k] = (counts[k] || 0) + 1; }
  ok('B3 class counts from the asset equal those of NOAA\'s values rounded to 0.01 (expected-taps.json)', Object.entries(EXP._class_counts_stored).every(([k, n]) => (counts[k] || 0) === n), { counts, src: EXP._class_counts_stored });
  ok('B3 exactly the 2 grid points the source file lists change class through 0.01 rounding, and the page paints them by the stored value', EXP._class_changed_by_quantisation.length === 2 && EXP._class_changed_by_quantisation.every(q => DEC.tec[q.row * 72 + q.col] === Math.round(q.stored * 100) && clsOf(DEC.tec[q.row * 72 + q.col] / 100) !== clsOf(q.source)));

  // ================= C. readout at named taps (expected values read from the NetCDF on the Mac)
  for (const [nm, e] of Object.entries(EXP)) { if (nm.startsWith('_')) continue;
    const r = await rows(page, e.tap[0], e.tap[1]);
    const shown = r && parseFloat(((r['Estimated vertical TEC'] || '').match(/^([0-9.]+) TECU/) || [])[1]);
    const fmtLat = a => `${Math.abs(a).toFixed(2)}°${a < 0 ? 'S' : 'N'}`, fmtLng = a => `${Math.abs(a).toFixed(1)}°${a < 0 ? 'W' : 'E'}`;
    ok(`C1 ${nm} (${e.tap}): grid point ${e.grid_lat}, ${e.grid_lon}; TEC ${e.tec_source.toFixed(3)} → shown to 0.01 within 0.0051; support ${e.support}`,
      r && r['NOAA grid point'] === `${fmtLat(e.grid_lat)}, ${fmtLng(e.grid_lon)}` && /^[0-9]+\.[0-9]{2} TECU/.test(r['Estimated vertical TEC']) && Math.abs(shown - e.tec_source) <= 0.0051 && r['Observation support'].startsWith(String(e.support)), r && { gp: r['NOAA grid point'], tec: r['Estimated vertical TEC'], sup: r['Observation support'] }); }
  const ct = await rows(page, -33.92, 18.42);
  ok('C2 readout rows: model time, retrieved, display bin wording, processing note, source', ct && /15 Dec 2026, 12:05 UTC/.test(ct['Model time']) && /16 Dec 2026, 04:03 UTC/.test(ct['Retrieved'])
    && /35°S–32\.5°S, 15°E–20°E/.test(ct['Display bin']) && /not an area average and not a NOAA cell/.test(ct['Display bin'])
    && ct['Processing'].startsWith('No numerical interpolation; each display bin uses one source grid-point value.') && /NOAA Space Weather Prediction Center/.test(ct['Source']), ct);
  ok('C3 support 0 wording: relies on the model, relaxes toward IRI-2016; never "no instruments nearby" or "pure background"', ct && /relies on the model, which relaxes toward its IRI-2016 background/.test(ct['Observation support']) && !/instruments nearby|pure background/i.test(ct['Observation support']));
  ok('C4 header says dated model frame, modelled — informed by observations, not live', ct && /dated model frame/.test(ct['Ionosphere TEC (GloTEC model) here']) && /modelled — informed by observations/.test(ct['Ionosphere TEC (GloTEC model) here']) && /not live/.test(ct['Ionosphere TEC (GloTEC model) here']));
  // the inspector really carries the rows after a globe tap (same path as a click on the globe)
  await page.evaluate(() => { const g = ME.globe(); g.controls().autoRotate = false; g.pointOfView({ lat: -33.92, lng: 18.42, altitude: 1.2 }, 0); }); await page.waitForTimeout(800);
  { const sp = await page.evaluate(() => ME.screenAt(-33.92, 18.42, 0)), bx = await page.locator('#globe').boundingBox(); await page.mouse.click(bx.x + sp.x, bx.y + sp.y); }
  await page.waitForTimeout(1500);
  const insp = await page.evaluate(() => document.getElementById('insp-dl').textContent);
  ok('C5 the inspector opened by a tap shows the GloTEC rows', /Estimated vertical TEC/.test(insp) && /NOAA grid point/.test(insp), insp.slice(0, 300));
  await page.keyboard.press('Escape');

  // ================= D. picking contract (assessment §6.2)
  const pick = (a, b) => page.evaluate(([x, y]) => ME.glotec.test.binAt(x, y), [a, b]);
  const D = [
    ['90°N → top row', 90, 10, 71, null], ['90°S → bottom row', -90, 10, 0, null], ['+180° → column 0', 5, 180, null, 0], ['−180° → column 0', 5, -180, null, 0],
    ['edge −87.5° → row north of it', -87.5, 10, 1, null], ['edge 0° lat → row 36', 0, 10, 36, null], ['edge −175° → column east of it', 5, -175, null, 1],
    ['edge 175° → column 71', 5, 175, null, 71], ['lng 540 wraps to column 72 % 72 = 0', 5, 540, null, 0], ['87.6°N inside top row', 87.6, 10, 71, null], ['−89.99 bottom row', -89.99, -179.99, 0, 0],
  ];
  for (const [nm, la, lo, r, c] of D) { const g = await pick(la, lo), w = binRule(la, lo);
    ok(`D1 ${nm}`, g && (r === null || g.row === r) && (c === null || g.col === c) && g.row === w.row && g.col === w.col, { g, w }); }
  // the readout's grid point is the grid point of the painted bin the tap falls in
  let mism = 0;
  for (let k = 0; k < 400; k++) { const la = -90 + Math.random() * 180, lo = -180 + Math.random() * 360;
    const v = await page.evaluate(([a, b]) => ME.glotec.test.valueAt(a, b), [la, lo]), w = binRule(la, lo), i = w.row * 72 + w.col;
    if (!v || v.row !== w.row || v.col !== w.col || Math.round(v.tec * 100) !== DEC.tec[i] || v.sup !== DEC.sup[i]) mism++; }
  ok('D2 400 random taps: readout bin, TEC and support equal the asset at the rule\'s bin', mism === 0, mism);

  // ================= E. support view
  await page.click('#glotec-view button[data-view="support"]');
  await page.waitForTimeout(300);
  const T2 = await tex(page); bad = 0;
  for (let row = 0; row < 72; row++) for (let col = 0; col < 72; col++) { const i = row * 72 + col, o = ((71 - row) * 72 + col) * 4, want = rgb(SUP_COL[DEC.sup[i]]); if (Math.abs(T2.px[o] - want[0]) > 2 || Math.abs(T2.px[o + 1] - want[1]) > 2 || Math.abs(T2.px[o + 2] - want[2]) > 2) bad++; }
  ok('E1 support view: every bin painted with its NOAA support integer\'s colour', bad === 0, bad);
  ok('E1 support key lists 0–5 with NOAA\'s meaning; no percentages or good/bad words', await page.evaluate(() => { const t = document.getElementById('glotec-key').textContent; return /0 — no F-region observations reported/.test(t) && /5 — top flag \(mean rounded up, capped at 5\)/.test(t) && !/%|good|poor|excellent|confidence/i.test(t); }));
  ok('E2 support radio checked, TEC unchecked; readout still carries TEC and support', await page.evaluate(() => document.querySelector('#glotec-view [data-view="support"]').getAttribute('aria-checked') === 'true' && document.querySelector('#glotec-view [data-view="tec"]').getAttribute('aria-checked') === 'false')
    && !!(await rows(page, 10, 10))['Estimated vertical TEC']);
  await page.click('#glotec-view button[data-view="tec"]');

  // ================= F. off again; rendered placement in the 3-D view
  await page.click('#tgl-glotec'); await page.waitForTimeout(300); s = await st(page);
  ok('F1 switch off: no mesh, legend hidden, no rows', s.status === 'off' && !s.mesh && await page.evaluate(() => document.getElementById('gt-legend').hidden) && (await rows(page, 0, 0)) === null, s);
  ok('F1 no page errors', perr.length === 0, perr);
  await ctx.close();

  // rendered: viewing straight down on a bin, the screen colour is nearer that bin's class colour than any other class colour
  ({ ctx, page, hits, perr } = await run({ width: 900, height: 700 }));
  await enable(page);
  await page.evaluate(() => { const g = ME.globe(); g.controls().autoRotate = false; });
  let near = 0, tried = 0;
  for (const [la, lo] of [[-1.25, 32.5], [41.25, -102.5], [-33.75, 17.5], [11.25, -62.5], [-21.25, 147.5], [61.25, 7.5]]) {
    await page.evaluate(([a, b]) => ME.globe().pointOfView({ lat: a, lng: b, altitude: 0.6 }, 0), [la, lo]); await page.waitForTimeout(900);
    const sp = await page.evaluate(([a, b]) => ME.screenAt(a, b, 0), [la, lo]);
    const shot = PNG.sync.read(await page.locator('#globe').screenshot());
    const x = Math.round(sp.x), y = Math.round(sp.y); let c = [0, 0, 0]; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const i = ((y + dy) * shot.width + (x + dx)) * 4; c[0] += shot.data[i] / 25; c[1] += shot.data[i + 1] / 25; c[2] += shot.data[i + 2] / 25; }
    const w = binRule(la, lo), k = clsOf(DEC.tec[w.row * 72 + w.col] / 100);
    // composite of the class colour (alpha 205/255) over the dark ocean texture
    const comp = j => rgb(TEC_COL[j]).map((v, n) => v * 205 / 255 + [16, 35, 58][n] * 50 / 255);
    const d = j => comp(j).reduce((a, v, n) => a + (v - c[n]) ** 2, 0);
    const best = TEC_COL.map((_, j) => j).sort((a, b) => d(a) - d(b))[0];
    tried++; if (best === k) near++; else console.log(`      rendered at ${la},${lo}: class ${k} expected, nearest ${best}, colour ${c.map(Math.round)}`);
  }
  console.log(`      rendered placement: ${near}/${tried} looked-down bins nearest their own class colour`);
  ok(`G1 rendered placement: ${near}/${tried} looked-down bins show their own class colour (globe lighting can shade; ≥ 5 of 6 required)`, near >= 5, { near, tried });
  await ctx.close();

  // ================= H. loader rejections (malformed assets): unavailable, nothing drawn, no value, never 0
  const variant = (mut) => { const m = JSON.parse(MAN); const b = Buffer.from(BIN); const out = mut(m, b) || {}; const bin = out.bin || b; m.asset.sha256 = sha256(bin); m.asset.bytes = out.bytes != null ? out.bytes : m.asset.bytes;
    const man = Buffer.from(JSON.stringify(m, null, 1) + '\n'); return { man, bin, pin: sha256(man) }; };
  const H = [
    ['tampered asset byte (pinned hash no longer matches)', { bin: (() => { const b = Buffer.from(BIN); b[100] ^= 0xff; return b; })() }, /not the pinned version/],
    ['tampered manifest (pin no longer matches)', { man: Buffer.from(MAN.toString().replace('"rows": 72', '"rows": 72 ')) }, /not the pinned version/],
    ['hash-consistent asset with support 6', variant((m, b) => { b[10368 + 5] = 6; }), /outside 0–5/],
    ['hash-consistent truncated asset', variant((m, b) => ({ bin: b.subarray(0, 15000) })), /15000 B, not 15552 B/],
    ['hash-consistent manifest for another frame time', variant(m => { m.frame.time = '2026-12-15T12:15:00Z'; }), /not for the pinned frame time/],
    ['hash-consistent big-endian layout claim', variant(m => { m.layout.tec.endian = 'big'; }), /unexpected TEC layout/],
    ['hash-consistent asset disagreeing with its summary (a value below the stated minimum)', variant((m, b) => { b.writeUInt16LE(100, 0); }), /disagrees with its manifest/],
    ['manifest with a wrong grid', variant(m => { m.grid.lat_first = 88.75; }), /unexpected grid/],
  ];
  for (const [nm, mode, re] of H) {
    ({ ctx, page, hits, perr } = await run({ width: 1000, height: 700 }, mode));
    const r = await enable(page);
    const t3 = await tex(page);
    ok(`H ${nm} → unavailable with its reason, nothing drawn, no rows, switch off`, r.s.status === 'unavailable' && re.test(r.s.why || '') && !r.s.mesh && !t3 && (await rows(page, 0, 0)) === null && !r.s.on
      && await page.evaluate(() => /^Unavailable — .*Nothing is drawn\.$/.test(document.getElementById('o-glotec').textContent) && document.getElementById('gt-legend').hidden && document.getElementById('tgl-glotec').getAttribute('aria-checked') === 'false'), { s: r.s });
    await ctx.close();
  }

  // ================= I. switched off while loading: never draws; a quick re-enable draws once
  ({ ctx, page, hits, perr } = await run({ width: 1000, height: 700 }, { delayMs: 1500 }));
  await page.click('#tgl-glotec'); await page.waitForTimeout(200); await page.click('#tgl-glotec'); await page.waitForTimeout(3500);
  s = await st(page);
  ok('I1 off during load: status off, no mesh after the load completes', s.status === 'off' && !s.mesh && !(await tex(page)), s);
  await page.click('#tgl-glotec'); await page.click('#tgl-glotec'); await page.click('#tgl-glotec');
  await page.waitForFunction(() => ME.glotec.test.state().status === 'ready', null, { timeout: 30000 });
  ok('I2 rapid on/off/on: exactly one GloTEC mesh in the scene', await page.evaluate(() => { let n = 0; ME.globe().scene().traverse(o => { if (o.__glotec) n++; }); return n; }) === 1);
  await ctx.close();

  // ================= J. phone-width viewport: the card and layer behave the same (layout only; not a phone test)
  ({ ctx, page, hits, perr } = await run({ width: 390, height: 844 }));
  const pj = await enable(page);
  ok('J1 390 px viewport: ready, same two requests (headless desktop Chromium at phone width — not a phone, Safari or touch test)', pj.s.status === 'ready' && hits.length === 2, pj.s);
  await ctx.close();

  // ================= L. (preview review R1) an OPEN inspector follows GloTEC's state without another tap
  {
    const mode = {};
    ({ ctx, page, hits, perr } = await run({ width: 1280, height: 860 }, mode));
    await enable(page);
    await page.evaluate(() => { const g = ME.globe(); g.controls().autoRotate = false; g.pointOfView({ lat: -8.75, lng: -47.5, altitude: 1.2 }, 0); }); await page.waitForTimeout(800);
    { const sp = await page.evaluate(() => ME.screenAt(-8.75, -47.5, 0)), bx = await page.locator('#globe').boundingBox(); await page.mouse.click(bx.x + sp.x, bx.y + sp.y); }
    await page.waitForTimeout(1500);
    const dom = () => page.evaluate(() => ({ open: document.getElementById('insp').classList.contains('show'), title: document.getElementById('insp-h').textContent,
      dl: document.getElementById('insp-dl').textContent, more: document.getElementById('insp-more').textContent,
      dts: [...document.querySelectorAll('#insp-dl dt')].map(d => d.textContent), focus: document.activeElement && (document.activeElement.id || document.activeElement.tagName),
      moreOpen: !!document.querySelector('#insp-more details[open]') }));
    const d0 = await dom();
    const gp0 = (d0.dl.match(/NOAA grid point([0-9.]+°[NS], [0-9.]+°[EW])/) || [])[1];
    ok('L1 a real click opens the readout with GloTEC rows', d0.open && /Estimated vertical TEC/.test(d0.dl) && !!gp0, d0);
    const base0 = d0.dts.slice(0, d0.dts.indexOf('Ionosphere TEC (GloTEC model) here'));   // GloTEC's rows are appended after every other row
    // switch off with the card switch, no other tap
    await page.click('#tgl-glotec'); await page.waitForTimeout(300);
    const d1 = await dom();
    ok('L2 switch off with the readout open: inspector stays open, same title, GloTEC rows GONE (DOM, not the accessor)', d1.open && d1.title === d0.title && !/Estimated vertical TEC|NOAA grid point|Ionosphere TEC \(GloTEC model\) here|Observation support|Display bin/.test(d1.dl) && !/GloTEC is NOAA/.test(d1.more), { title: d1.title, dts: d1.dts });
    ok('L2 the other rows of the readout are kept', JSON.stringify(d1.dts) === JSON.stringify(base0) && base0.length > 0, { before: base0, after: d1.dts });
    // re-enable: rows return at the same tapped point
    await page.click('#tgl-glotec'); await page.waitForFunction(() => ME.glotec.test.state().status === 'ready', null, { timeout: 30000 }); await page.waitForTimeout(200);
    const d2 = await dom();
    ok('L3 re-enable: the GloTEC rows return for the same grid point without another tap', d2.open && (d2.dl.match(/NOAA grid point([0-9.]+°[NS], [0-9.]+°[EW])/) || [])[1] === gp0, { gp0, dl: d2.dl.slice(0, 300) });
    // view change keeps an open "Method and full explanation" open and keeps keyboard focus on its summary
    await page.evaluate(() => { const det = document.querySelector('#insp-more details'); det.open = true; det.querySelector('summary').focus(); });
    await page.evaluate(() => ME.glotec.setView('support')); await page.waitForTimeout(200);
    const d3 = await dom();
    ok('L4 a view change while open: rows rebuilt, "Method and full explanation" still open, focus still on its summary', d3.moreOpen && d3.focus === 'SUMMARY' && /Estimated vertical TEC/.test(d3.dl), d3);
    await page.evaluate(() => { document.getElementById('insp-x').focus(); ME.glotec.setView('tec'); });
    ok('L4 focus on Close stays on Close through a refresh', (await dom()).focus === 'insp-x');
    // failure transition while open: off, then on against a tampered asset (slow): no GloTEC rows while loading, none after the failure
    await page.click('#tgl-glotec'); await page.waitForTimeout(200);
    mode.bin = (() => { const b = Buffer.from(BIN); b[100] ^= 0xff; return b; })(); mode.delayMs = 1500;
    await page.click('#tgl-glotec'); await page.waitForTimeout(400);
    const d4 = await dom(), s4 = await st(page);
    ok('L5 loading with the readout open: status loading, no GloTEC rows shown', s4.status === 'loading' && d4.open && !/Estimated vertical TEC/.test(d4.dl), { s4, dts: d4.dts });
    await page.waitForFunction(() => ME.glotec.test.state().status === 'unavailable', null, { timeout: 30000 }); await page.waitForTimeout(200);
    const d5 = await dom();
    ok('L5 failure with the readout open: unavailable, no GloTEC rows, other rows kept, inspector open', d5.open && !/Estimated vertical TEC|NOAA grid point/.test(d5.dl) && JSON.stringify(d5.dts) === JSON.stringify(base0), { dts: d5.dts });
    // ready → failure in one session (enable good, open, then a re-enable that fails) — the obsolete ready values never stay
    mode.bin = undefined; mode.delayMs = 0;
    await page.click('#tgl-glotec'); await page.waitForFunction(() => ME.glotec.test.state().status === 'ready', null, { timeout: 30000 }); await page.waitForTimeout(200);
    ok('L6 good again: rows back', /Estimated vertical TEC/.test((await dom()).dl));
    mode.bin = (() => { const b = Buffer.from(BIN); b[7] ^= 1; return b; })();
    await page.click('#tgl-glotec'); await page.waitForTimeout(150); await page.click('#tgl-glotec');
    await page.waitForFunction(() => ME.glotec.test.state().status === 'unavailable', null, { timeout: 30000 }); await page.waitForTimeout(200);
    ok('L6 ready → off → on → failure: no GloTEC values remain in the open readout', !/Estimated vertical TEC|NOAA grid point/.test((await dom()).dl));
    ok('L7 closing the inspector then toggling does not reopen it', await (async () => { await page.click('#insp-x'); mode.bin = undefined; await page.click('#tgl-glotec'); await page.waitForFunction(() => ME.glotec.test.state().status === 'ready', null, { timeout: 30000 }); return !(await dom()).open; })());
    ok('L no page errors', perr.length === 0, perr);
    await ctx.close();
  }

  // ================= K. SIGNALS §9 explanation: separate section after the ionogram; the ionogram section unchanged from main
  ({ ctx, page } = await (async () => { const c = await browser.newContext({ viewport: { width: 1280, height: 900 } }); await c.route('**/fonts.googleapis.com/**', r => r.fulfill({ status: 200, contentType: 'text/css', body: '' })); const p = await c.newPage(); await p.goto(BASE + '/signals.html', { waitUntil: 'domcontentloaded' }); return { ctx: c, page: p }; })());
  const k = await page.evaluate(() => { const g = document.getElementById('glotec'), io = document.getElementById('ionosphere'); return { exists: !!g, after: !!(g && io && io.nextElementSibling === g), text: g ? g.textContent : '', ionoHasTEC: io ? /GloTEC|total electron content/i.test(io.textContent) : null }; });
  ok('K1 SIGNALS §9: #glotec section directly after #ionosphere, marked Modelled, frame time, not live', k.exists && k.after && /Modelled/.test(k.text) && /15 December 2026, 12:05 UTC/.test(k.text) && /Not live/.test(k.text), k);
  ok('K1 the explanation keeps TEC separate from the ionogram and its permission; the ionogram section mentions no TEC', /not the ionogram’s quantity, and the ionogram’s permission does not extend to it/.test(k.text) && k.ionoHasTEC === false);
  const mainSig = require('child_process').execFileSync('git', ['show', '1476930533ab9d184ce5305bb32e53b0445a736d:signals.html'], { cwd: ROOT }).toString();
  const sec = h => { const a = h.indexOf('<section id="ionosphere"'), b = h.indexOf('</section>', a); return h.slice(a, b); };
  ok('K2 the ionogram section is byte-identical to main\'s', sec(mainSig) === sec(fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8')));
  await ctx.close();

  await browser.close(); clearTimeout(wd);
  console.log(`glotec-ui: ${pass} passed, ${fail} failed${BREAK ? ` (BREAK=${BREAK})` : ''}`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('FAIL  harness error: ' + (e && e.stack || e)); process.exit(1); });
