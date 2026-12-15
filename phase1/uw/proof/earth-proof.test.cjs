/* Unified Workspace Stage 2.d — the Earth Layers/card proof, its own rows (P1–P5), at 1280 / 1000 / 390 px on both routes.
 * The real index.html and modules, globe.gl local, fonts blocked, GIBS aborted, the hub answered by earth-fixtures.cjs.
 *  E0  released page (no ?uw=proof): no host node, no uw-earth request
 *  E1  banner in the Layers panel and the Readings sheet (P1)
 *  E2  every panel row has one state line, tied by aria-describedby, equal to what the layer's authority says (P2): the switch's
 *      aria-checked / aria-busy, ME.keyState().drawn and the card's own state word; the card line says the same state (P3)
 *  E3  a row switched on from the panel: both lines say "On the globe" when the Key counts it drawn
 *  E4  buoys requested with no hub data: both lines say "On — nothing drawn" while the Key does not count it (requested ≠ drawn)
 *  E5  "Readings only": exactly Kp, CO₂, sea ice; no switch there; the page's switch count and the panel's rows are unchanged (P5)
 *  E6  "Show its card": panel closed, sheet opened if collapsed, the card heading focused; no switch changed; no hash; no history (P4)
 *  E7  keyboard: Layers opens with focus on the first row (released); Tab reaches that row's "Show its card"; Escape closes and returns focus
 *  E8  Switch everything off: every line says Off; reading cards keep "its reading stays"
 *  E9  a failed feed (earthquakes 500): on → "On — nothing drawn", card word "unknown"
 * Run: node earth-proof.test.cjs [base]   (a static server on the repo; default http://127.0.0.1:8898)   BREAK=<earth-faults.cjs name> */
'use strict';
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const { hubRoute, HUB } = require('./earth-fixtures.cjs'); const F = require('./earth-faults.cjs');
const BASE = process.argv[2] || 'http://127.0.0.1:8898', BREAK = process.env.BREAK || '', ROOT = path.join(__dirname, '..', '..', '..');
const NM = '/home/claude/spike/node_modules/', GLOBE_JS = fs.readFileSync(NM + 'globe.gl/dist/globe.gl.min.js', 'utf8'), SATJS = fs.readFileSync(NM + 'satellite.js/dist/satellite.min.js', 'utf8');
let pass = 0, fail = 0; const ok = (n, c, got) => { if (c) pass++; else { fail++; console.log(`FAIL  ${n}${got !== undefined ? '\n      got: ' + JSON.stringify(got).slice(0, 700) : ''}`); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const KEY = { '#tgl-usgs': 'usgs', '#tgl-firms': 'firms', '#tgl-ships': 'ships', '#tgl-forest': 'forest', '#tgl-drifters': 'drifters', '#tgl-plastic': 'plastic', '#tgl-air': 'aircraft', '#tgl-airdots': 'airdots', '#tgl-nl': 'nightlights', '#tgl-dustrgb': 'dustrgb', '#tgl-oh': 'oceanheat', '#tgl-wind': 'wind', '#tgl-soil': 'soil', '#tgl-night': 'daynight', '#orb-tgls [data-g="payload"]': 'orbital:payload', '#orb-tgls [data-g="rocket_body"]': 'orbital:rocket_body', '#orb-tgls [data-g="debris"]': 'orbital:debris' };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const open = async (W, route, q, fail) => { const ctx = await b.newContext({ viewport: { width: W, height: W <= 720 ? 844 : 900 }, reducedMotion: 'reduce' });
    await ctx.route(/fonts\.googleapis|fonts\.gstatic/, r => r.abort()); await ctx.route('**/gibs.earthdata.nasa.gov/**', r => r.abort());
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    await ctx.route('**/cdn.jsdelivr.net/npm/satellite.js**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: SATJS, headers: { 'Access-Control-Allow-Origin': '*' } }));
    await ctx.route(HUB + '/**', hubRoute({ fail }));
    if (BREAK) await F.route(ctx, BASE, BREAK, ROOT);
    const p = await ctx.newPage(); const errs = [], reqs = []; p.on('pageerror', e => errs.push(e.message)); p.on('request', r => reqs.push(r.url()));
    await p.goto(BASE + route + q);
    const t0 = Date.now(); while (Date.now() - t0 < 30000) { if (await p.evaluate(() => window.ME && ME.layers && !/loading/.test((document.getElementById('s-usgs') || {}).textContent || 'loading')).catch(() => false)) break; await sleep(250); }
    await sleep(1200); return { ctx, p, errs, reqs }; };
  // what the authority says, per row, and what the two lines say
  const read = p => p.evaluate(K => { const norm = s => (s || '').replace(/\s+/g, ' ').trim(); const drawn = ME.keyState().drawn;
    return [...document.querySelectorAll('#layers-list [data-for]')].map(r => { const sel = r.dataset.for, t = document.querySelector(sel), d = r.getAttribute('aria-describedby'), line = d && document.getElementById(d);
      const on = t && t.getAttribute('aria-checked') === 'true', busy = t && t.getAttribute('aria-busy') === 'true', isD = drawn.includes(K[sel]);
      const want = !on ? (busy ? 'Loading' : 'Off') : busy ? 'Loading' : isD ? 'On the globe' : 'On — nothing drawn';
      const cardLine = t && (sel.startsWith('#orb-tgls') ? document.getElementById('uwe-cs-orb') : document.getElementById('uwe-cs-' + t.id));
      return { sel, want, row: line ? norm(line.textContent) : null, lineInPanel: !!(line && line.closest('#layers-list')), card: cardLine ? norm(cardLine.textContent) : null }; }); }, KEY);
  const agrees = rows => rows.filter(x => !(x.row && x.row.startsWith(x.want) && x.lineInPanel && x.card && (x.sel.startsWith('#orb-tgls') ? x.card.includes(x.want === 'Off' ? 'Off the globe' : x.want) : x.card.startsWith(x.want === 'Off' ? 'Off the globe' : x.want))));
  const press = async (p, sel) => { await p.evaluate(s => { const e = document.querySelector(s); e.scrollIntoView({ block: 'center' }); e.click(); }, sel); await sleep(900); };
  const switches = p => p.evaluate(() => [...document.querySelectorAll('[role=switch]')].filter(e => !e.closest('#layers-list')).map(e => [e.id || e.dataset.g, e.getAttribute('aria-checked')]));
  // E0 released page
  { const { ctx, p, reqs } = await open(1280, '/index.html', '');
    ok('E0 released page: no host node and no uw-earth request', (await p.evaluate(() => document.querySelectorAll('[data-uw]').length === 0 && !window.__uwEarth)) && !reqs.some(u => /uw-earth/.test(u)), reqs.filter(u => /uw-/.test(u)));
    await ctx.close(); }
  for (const [W, route] of [[1280, '/index.html'], [1000, '/index.html'], [390, '/index.html'], [1280, '/'], [390, '/']]) { const T = `${W} px ${route}`;
    const { ctx, p, errs } = await open(W, route, '?uw=proof');
    ok(`${T} E1 the proof host is running, no page error`, await p.evaluate(() => !!window.__uwEarth), errs);
    ok(`${T} E1 banner at the top of the Readings sheet`, await p.evaluate(() => { const s = document.getElementById('sheet-scroll'); return !!s.firstElementChild && s.firstElementChild.matches('.uwe-banner[data-uw]') && /Stage 2\.d/.test(s.firstElementChild.textContent); }));
    const rows0 = await read(p);
    ok(`${T} E2 seventeen rows, each with one state line tied by aria-describedby, equal to the authority, and the same state on its card`, rows0.length === 17 && agrees(rows0).length === 0, agrees(rows0));
    ok(`${T} E2 off reading cards say the reading stays (earthquakes, fires, ships)`, await p.evaluate(() => ['tgl-usgs', 'tgl-firms', 'tgl-ships'].every(i => / — the reading on this card stays$/.test(document.getElementById('uwe-cs-' + i).textContent)) && !/reading/.test(document.getElementById('uwe-cs-tgl-forest').textContent)));
    await press(p, '#layers-btn');
    ok(`${T} E1 banner in the open Layers panel`, await p.evaluate(() => { const b = document.querySelector('#layers-panel .uwe-banner'); return !!b && b.checkVisibility(); }));
    const sw0 = await switches(p);
    // E5
    const rd = await p.evaluate(() => { const g = document.querySelector('#layers-panel .uwe-readings'); return { names: [...g.querySelectorAll('.uwe-rname')].map(e => e.textContent), switches: g.querySelectorAll('[role=switch],[aria-checked]').length, lines: [...g.querySelectorAll('.uwe-st')].map(e => e.textContent), rows: document.querySelectorAll('#layers-list [data-for]').length }; });
    ok(`${T} E5 Readings only: Kp index, CO₂, Sea ice; no switch; the card's state word quoted`, JSON.stringify(rd.names) === '["Kp index","CO₂","Sea ice"]' && rd.switches === 0 && rd.lines.every(l => /^Reading only · card: “fresh copy”$/.test(l)) && rd.rows === 17, rd);
    ok(`${T} E5 the page's switches are the released nineteen`, sw0.length === 19, sw0.length);
    // E3 from the panel row
    await press(p, '#layers-list [data-for="#tgl-usgs"]'); await sleep(600);
    let r = await read(p); const eq = r.find(x => x.sel === '#tgl-usgs');
    ok(`${T} E3 earthquakes on from the panel: row and card say "On the globe", the Key counts it`, eq.want === 'On the globe' && eq.row.startsWith('On the globe') && eq.card === 'On the globe' && agrees(r).length === 0, { eq, bad: agrees(r) });
    await p.keyboard.press('Escape'); await sleep(300);
    // E4 requested, not drawn
    await press(p, '#tgl-drifters'); await sleep(2500);
    r = await read(p); const dr = r.find(x => x.sel === '#tgl-drifters');
    ok(`${T} E4 buoys requested, nothing from the hub: both lines say "On — nothing drawn", the Key does not count it`, dr.want === 'On — nothing drawn' && dr.row.startsWith('On — nothing drawn') && dr.card.startsWith('On — nothing drawn') && !(await p.evaluate(() => ME.keyState().drawn.includes('drifters'))), dr);
    // E6 show its card
    if (W <= 720) { await p.evaluate(() => { const s = document.getElementById('sheet-btn'); if (s.getAttribute('aria-expanded') === 'true') s.click(); }); await sleep(400); }
    await press(p, '#layers-btn');
    const h0 = await p.evaluate(() => [location.hash, history.length]); const swA = await switches(p);
    await p.evaluate(() => { const g = [...document.querySelectorAll('#layers-list .uwe-go')]; g[1].click(); }); await sleep(700);   // the Fire detections row
    const s6 = await p.evaluate(() => ({ panel: document.getElementById('layers-panel').hidden, sheet: document.getElementById('sheet-btn').getAttribute('aria-expanded'), focus: document.activeElement && document.activeElement.closest('#card-firms') ? (document.activeElement.className || document.activeElement.tagName) : (document.activeElement || {}).id, hash: location.hash, hl: history.length,
      inView: (() => { const r = document.querySelector('#card-firms .head').getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; })() }));
    ok(`${T} E6 Show its card: panel closed, sheet open, Fire detections heading focused and on screen`, s6.panel === true && s6.sheet === 'true' && s6.focus === 'name' && s6.inView, s6);
    ok(`${T} E6 Show its card switched nothing and added no hash or history entry`, JSON.stringify(await switches(p)) === JSON.stringify(swA) && s6.hash === h0[0] && s6.hl === h0[1], { s6, h0 });
    // E7 keyboard
    await p.focus('#layers-btn'); await p.keyboard.press('Enter'); await sleep(400);
    const k1 = await p.evaluate(() => document.activeElement && document.activeElement.dataset.for);
    await p.keyboard.press('Tab'); const k2 = await p.evaluate(() => document.activeElement && document.activeElement.className);
    await p.keyboard.press('Escape'); await sleep(300); const k3 = await p.evaluate(() => [document.getElementById('layers-panel').hidden, document.activeElement && document.activeElement.id]);
    ok(`${T} E7 keyboard: first row focused on open, Tab to its "Show its card", Escape closes and returns focus to Layers`, k1 === '#tgl-usgs' && k2 === 'uwe-go' && k3[0] === true && k3[1] === 'layers-btn', [k1, k2, k3]);
    // E8 everything off
    await press(p, '#layers-btn'); await press(p, '#layers-off'); await sleep(600);
    r = await read(p);
    ok(`${T} E8 Switch everything off: every row and card line says Off, agreeing with the authority`, r.every(x => x.want === 'Off') && agrees(r).length === 0, agrees(r));
    await p.keyboard.press('Escape');
    await ctx.close(); }
  // E9 failed feed
  { const { ctx, p } = await open(1280, '/index.html', '?uw=proof', { usgs: 500 });
    await press(p, '#tgl-usgs'); await sleep(1500); const r = await read(p), eq = r.find(x => x.sel === '#tgl-usgs');
    ok('1280 px E9 earthquakes on while its feed fails: "On — nothing drawn", card word "unknown"', eq.row.startsWith('On — nothing drawn') && /card: “unknown”/.test(eq.row) && eq.card.startsWith('On — nothing drawn'), eq);
    await ctx.close(); }
  await b.close();
  console.log(`earth-proof${BREAK ? ' [BREAK=' + BREAK + ']' : ''}: ${pass} passed, ${fail} failed`); if (BREAK) console.log(fail ? `BREAK CAUGHT: ${BREAK}` : `BREAK MISSED: ${BREAK}`); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('SETUP FAIL', e && e.stack); process.exit(2); });
