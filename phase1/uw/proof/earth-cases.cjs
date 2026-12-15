// Stage 2.d (trimmed) — what the RELEASED page shows today when a layer is switched on but nothing is drawn, case by case.
// The real index.html and modules (released bytes), globe.gl local, GIBS aborted, hub = earth-fixtures.cjs with one edit per case.
// Records, per case, after pressing the layer's switch: the switch (aria-checked/busy), the card's state word, its hover-only title
// (the reason), the observation and value lines, every visible line on the card, the globe legend line, "No layer data is drawn",
// the Key's drawn list and the Layers button label. Run: node earth-cases.cjs OUT.json [base] [width]
'use strict';
const { chromium } = require('playwright'); const fs = require('fs');
const { hubRoute, HUB } = require('./earth-fixtures.cjs');
const OUT = process.argv[2], BASE = process.argv[3] || 'http://127.0.0.1:8898', W = +(process.argv[4] || 1280), Q = process.env.Q || '';
const NM = '/home/claude/spike/node_modules/', GLOBE_JS = fs.readFileSync(NM + 'globe.gl/dist/globe.gl.min.js', 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms)); const ago = ms => new Date(Date.now() - ms).toISOString();
const CASES = [
  ['N0 drawn (control): earthquakes on, fresh data', 'usgs', {}, 1500],
  ['L1 loading: buoys on, hub answers after 20 s', 'drifters', { delay: { drifters: 20000 } }, 1500],
  ['U1 unavailable: buoys on, hub has no buoy snapshot (404)', 'drifters', {}, 3000],
  ['U2 unavailable: wind on, hub has no wind run (404)', 'wind', {}, 3000],
  ['F1 feed failed: earthquakes on, hub answers HTTP 500', 'usgs', { fail: { usgs: 500 } }, 1500],
  ['S1 stale: earthquakes on, our copy retrieved 2 h ago (limit 15 min)', 'usgs', { edit: F => { for (const k of ['snap', 'cells']) { F.L.usgs[k].retrieved_at = ago(2 * 3600e3); F.L.usgs[k].window_end = ago(2 * 3600e3); } } }, 1500],
  ['D1 source down: ships on, the collector reports the source down', 'ships', { edit: F => { for (const k of ['snap', 'cells']) Object.assign(F.L.ships[k], { source_status: 'down', note: 'ingested down: Error: websocket error: ', records: [], cells: {}, record_fields: [] }); } }, 1500],
  ['W1 withheld: earthquakes on, records and counts from different collector runs', 'usgs', { split: ['usgs'] }, 1500],
  ['E1 valid empty: earthquakes on, fresh, no M2.5+ events in the window', 'usgs', { edit: F => { F.L.usgs.snap.records = []; F.L.usgs.snap.cells = {}; F.L.usgs.cells.cells = {}; } }, 1500],
  ['E2 not yet: fires on, today (UTC) has no detections processed yet', 'firms', { edit: F => { for (const k of ['snap', 'cells']) Object.assign(F.L.firms[k], { raw_bytes: 200, cells: {} }); F.L.firms.snap.records = []; } }, 1500],
];
const SW = { usgs: 'tgl-usgs', firms: 'tgl-firms', ships: 'tgl-ships', drifters: 'tgl-drifters', wind: 'tgl-wind' };
const CARD = { usgs: 'card-usgs', firms: 'card-firms', ships: 'card-ships', drifters: 'card-drifters', wind: 'card-wind' };
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const out = [];
  for (const [label, layer, opt, wait] of CASES) {
    const ctx = await b.newContext({ viewport: { width: W, height: W <= 720 ? 844 : 900 }, reducedMotion: 'reduce' });
    await ctx.route(/fonts\./, r => r.abort()); await ctx.route('**/gibs.earthdata.nasa.gov/**', r => r.abort());
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    await ctx.route(HUB + '/**', hubRoute(opt));
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE + '/index.html' + Q);
    const t0 = Date.now(); while (Date.now() - t0 < 30000) { if (await p.evaluate(() => window.ME && ME.layers && !/loading/.test(document.getElementById('s-usgs').textContent)).catch(() => false)) break; await sleep(250); }
    await sleep(800);
    await p.evaluate(id => { const e = document.getElementById(id); e.scrollIntoView({ block: 'center' }); e.click(); }, SW[layer]); await sleep(wait);
    const r = await p.evaluate(([sw, cid, layer]) => { const norm = s => (s || '').replace(/\s+/g, ' ').trim(); const t = document.getElementById(sw), c = document.getElementById(cid);
      const vis = e => e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && e.getBoundingClientRect().width > 0;
      const st = document.getElementById('s-' + (layer === 'wind' ? 'wind' : layer));
      const lines = [...c.querySelectorAll('*')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && vis(e) && !e.closest('details:not([open]) > :not(summary)')).map(e => norm(e.innerText)).filter((x, i, a) => x && a.indexOf(x) === i);
      return { switch: [t.getAttribute('aria-checked'), t.getAttribute('aria-busy')], word: st && norm(st.textContent), wordClass: st && st.className, title: st && st.title, lines,
        legend: ME.legendState().line, legendEmpty: ME.legendState().empty, drawn: ME.keyState().drawn, keyLabel: norm(document.getElementById('key-btn').textContent), layersLabel: norm(document.getElementById('layers-btn').textContent) }; }, [SW[layer], CARD[layer], layer]);
    out.push({ label, layer, ...r, errors: errs }); await ctx.close();
    console.log(label, '|', r.switch.join('/'), '|', r.word, '|', (r.title || '').slice(0, 90), '| drawn', JSON.stringify(r.drawn), '| legend', (r.legend || '').slice(0, 60)); }
  fs.writeFileSync(OUT, JSON.stringify({ when: new Date().toISOString(), base: BASE, width: W, cases: out }, null, 1)); await b.close(); })().catch(e => { console.log('FAIL', e.stack); process.exit(1); });
