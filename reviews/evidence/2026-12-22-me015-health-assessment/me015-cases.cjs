// ME-015 assessment, 22 Dec 2026. Fixture cases on the served files of main: what a reader sees at the globe and on the card when a
// layer is on. Hub answers come from earth-fixtures.cjs (from the retired uw-stage2d-earth branch); no live hub, no provider.
'use strict';
const { chromium } = require('playwright'); const fs = require('fs'); const { hubRoute, HUB } = require('./earth-fixtures.cjs');
const [,, OUT, BASE, W0] = process.argv, W = +W0; const NM = '/home/claude/spike/node_modules/', G = fs.readFileSync(NM + 'globe.gl/dist/globe.gl.min.js', 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms)), ago = ms => new Date(Date.now() - ms).toISOString();
const both = (F, l, o) => { for (const k of ['snap', 'cells']) Object.assign(F.L[l][k], typeof o === 'function' ? o() : o); };
const EMPTY = { source_status: 'down', records: [], cells: {}, record_fields: [], raw_bytes: 200 };
const CASES = [
 ['fires drawn (control)', ['firms'], {}],
 ['fires: empty source file, as 20-21 Dec', ['firms'], { edit: F => both(F, 'firms', { ...EMPTY, note: 'empty response (header only) at 10:xx UTC: not a validated zero' }) }],
 ['fires: before first pass of the day', ['firms'], { edit: F => both(F, 'firms', { ...EMPTY, note: 'no detections processed yet for today (UTC): FIRMS day_range=1 resets at 00:00 UTC and NRT runs ~2–3 h behind (header only)' }) }],
 ['fires: stale copy (50 min, limit 40)', ['firms'], { edit: F => { const t = ago(50 * 60e3); both(F, 'firms', { retrieved_at: t, window_end: t }); } }],
 ['fires: hub answers HTTP 500', ['firms'], { fail: { firms: 500 } }],
 ['fires: hub answers HTTP 404', ['firms'], { fail: { firms: 404 } }],
 ['fires: loading (answer held)', ['firms'], { delay: { firms: 25000 } }],
 ['fires: withheld (two runs)', ['firms'], { split: ['firms'] }],
 ['earthquakes: valid empty', ['usgs'], { edit: F => { F.L.usgs.snap.records = []; F.L.usgs.snap.cells = {}; F.L.usgs.cells.cells = {}; } }],
 ['ships: collector failed, nothing retained', ['ships'], { edit: F => both(F, 'ships', { ...EMPTY, note: 'connect timeout (15 s)', last_attempt: { run: ago(5 * 60e3), at: ago(4 * 60e3), status: 'down', reason: 'connect timeout (15 s)', consecutive: 7 } }) }],
 ['ships: retained sample over 3 h', ['ships'], { edit: F => { const t = ago(3.4 * 3600e3); both(F, 'ships', { retrieved_at: t, window_end: t, scheduled_for: t }); } }],
 ['ships: failed attempt, sample retained (drawn)', ['ships'], { edit: F => { const t = ago(40 * 60e3); both(F, 'ships', { retrieved_at: t, window_end: t, scheduled_for: t }); F.L.ships.cells.last_attempt = { run: ago(8 * 60e3), at: ago(7 * 60e3), status: 'down', reason: 'connect timeout (15 s)', consecutive: 1 }; } }],
 ['ships: 51 of 60 s, no gaps, as 22 Dec 10:08', ['ships'], { edit: F => both(F, 'ships', { source_status: 'degraded', connection_fraction_of_sample: 0.8505, message_gap_s: 0, socket_connected_s: 51, elapsed_wall_s: 60.1, overlong_sample: false }) }],
 ['mixed: ships drawn, fires empty', ['ships', 'firms'], { edit: F => both(F, 'firms', { ...EMPTY, note: 'empty response (header only) at 10:xx UTC: not a validated zero' }) }],
];
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), out = [];
 for (const [label, layers, opt] of CASES) {
  const ctx = await b.newContext({ viewport: { width: W, height: W <= 720 ? 844 : 900 }, reducedMotion: 'reduce' });
  await ctx.route(/fonts\.|gibs\.earthdata/, r => r.abort()); await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: G })); await ctx.route(HUB + '/**', hubRoute(opt));
  const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.goto(BASE + '/index.html');
  for (let i = 0; i < 80; i++) { if (await p.evaluate(() => window.ME && ME.layers && ME.legendState && ME.loadedAt).catch(() => 0)) break; await sleep(250); }
  await sleep(1500); for (const l of layers) { await p.evaluate(l => document.getElementById('tgl-' + l).click(), l); await sleep(300); } await sleep(1700);
  const L = layers[layers.length - 1]; await p.evaluate(() => scrollTo(0, 0)); await sleep(200);
  const read = () => p.evaluate(([L]) => { const n = s => (s || '').replace(/\s+/g, ' ').trim(), r = e => { const q = e.getBoundingClientRect(); return [q.left, q.top, q.right, q.bottom].map(Math.round); };
    const vis = e => e && e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && e.getBoundingClientRect().width > 0;
    const card = document.getElementById('card-' + L), m = document.getElementById('m-' + L), pn = document.getElementById('p-' + L), cv = document.querySelector('canvas'), st = document.getElementById('s-' + L);
    const inView = e => { if (!vis(e)) return false; const q = e.getBoundingClientRect(); if (q.bottom <= 0 || q.top >= innerHeight) return false; const t = document.elementFromPoint(Math.min(innerWidth - 2, Math.max(1, q.left + 12)), Math.min(innerHeight - 2, Math.max(1, q.top + q.height / 2))); return !!t && (e.contains(t) || t.contains(e)); };
    return { badge: n(st.textContent), title: st.title, value: n((document.getElementById('v-' + L) || {}).textContent), meta: n(m.innerText || m.textContent), withheld: pn && !pn.hidden ? n(pn.textContent) : '', legend: ME.legendState().line, legendInView: inView(document.getElementById('leg-line')), key: n(document.getElementById('key-btn').textContent), keyInView: inView(document.getElementById('key-btn')), layersBtn: n(document.getElementById('layers-btn').textContent), drawn: ME.keyState().drawn, globe: cv && r(cv), reasonBox: r(m), reasonInView: inView(m), vh: innerHeight }; }, [L]);
  const a = await read(); await p.evaluate(() => document.getElementById('layers-btn').click()).catch(() => {}); await sleep(500);
  const row = await p.evaluate(([L]) => { const n = s => (s || '').replace(/\s+/g, ' ').trim(); const c = [...document.querySelectorAll('[id^="lp-"],[class^="lp-"],[class*=" lp-"]')].filter(e => e.checkVisibility() && new RegExp({ firms: 'Fire', usgs: 'Earthquake', ships: 'Ships' }[L]).test(e.textContent)).sort((x, y) => x.textContent.length - y.textContent.length)[0]; return c ? { cls: c.className || c.id, text: n(c.innerText).slice(0, 200) } : null; }, [L]).catch(e => String(e));
  if (label.includes('drawn (control)') || label.includes('20-21') || label.includes('mixed')) { await p.evaluate(() => document.getElementById('layers-btn').click()); await sleep(300); await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: OUT.replace('.json', '-' + label.replace(/[^a-z0-9]+/gi, '-').slice(0, 34) + '.png') }); }
  out.push({ label, layers, ...a, layersPanelRow: row, errs }); await ctx.close();
  console.log(`\n[${W}] ${label}\n  badge=${a.badge} value=${a.value} drawn=${JSON.stringify(a.drawn)} legend="${a.legend}" (in view ${a.legendInView}) ${a.key} (${a.keyInView}) ${a.layersBtn}\n  reason in view=${a.reasonInView} box=${a.reasonBox} globe=${a.globe}\n  meta: ${a.meta.slice(0, 330)}${a.withheld ? '\n  ' + a.withheld : ''}\n  panel row: ${row && row.text}${errs.length ? '\n  ERR ' + errs[0] : ''}`); }
 fs.writeFileSync(OUT, JSON.stringify({ when: new Date().toISOString(), width: W, cases: out }, null, 1)); await b.close(); })().catch(e => { console.log('FAIL', e.stack); process.exit(1); });
