// Unified Workspace Stage 2.d — Earth preservation census (before any Earth coding). The real index.html and its released modules,
// globe.gl 2.45.0 and satellite.js 6.0.2 from the local test environment, fonts blocked, GIBS imagery aborted (the page shows its own
// failure text), the hub routed to earth-fixtures.cjs. Walks the page through its states by operating it as a visitor would and records
// at each state:
//   controls: id (or role+name inside the nearest id ancestor), role, accessible name, disabled / aria-disabled, aria-checked,
//             aria-pressed, aria-expanded, aria-busy, href, visible
//   text: every visible element that has its own (direct) text, keyed by text + nearest id (contract rev 1.1 rule from Animals)
//   layer state: per switch aria-checked/busy; ME.layers.state(); ME.keyState().drawn; each card's state word and on/off class
// Run: node earth-census.cjs OUT.json [base] [width] [path]   (default base http://127.0.0.1:8899, width 1280, path /index.html)
// MODE=proof adds ?uw=proof to the page URL (the proof run), FAULT=<name> applies a preservation fault in the proof host (proof only).
'use strict';
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const { hubRoute, HUB } = require('./earth-fixtures.cjs');
const OUT = process.argv[2], BASE = process.argv[3] || 'http://127.0.0.1:8899', W = +(process.argv[4] || 1280), PATHN = process.argv[5] || '/index.html';
const MODE = process.env.MODE || 'released', H = W <= 720 ? 844 : 900;
const NM = '/home/claude/spike/node_modules/';
const GLOBE_JS = fs.readFileSync(NM + 'globe.gl/dist/globe.gl.min.js', 'utf8'), SATJS = fs.readFileSync(NM + 'satellite.js/dist/satellite.min.js', 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const URLQ = MODE === 'proof' ? '?uw=proof' : '';
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const states = [], errs = [];
  const openPage = async fail => { const ctx = await b.newContext({ viewport: { width: W, height: H }, reducedMotion: 'reduce' });
    await ctx.route(/fonts\.googleapis|fonts\.gstatic/, r => r.abort());
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    await ctx.route('**/cdn.jsdelivr.net/npm/satellite.js**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: SATJS, headers: { 'Access-Control-Allow-Origin': '*' } }));
    await ctx.route('**/gibs.earthdata.nasa.gov/**', r => r.abort());
    await ctx.route(HUB + '/**', hubRoute({ fail }));
    if (process.env.FAULT) await require('./earth-faults.cjs').route(ctx, BASE, process.env.FAULT, path.join(__dirname, '..', '..', '..'));
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message.slice(0, 200)));
    await p.goto(BASE + PATHN + URLQ);
    const t0 = Date.now(); while (Date.now() - t0 < 30000) { const ok = await p.evaluate(() => window.ME && ME.layers && ['usgs', 'seaice'].every(k => { const e = document.getElementById('s-' + k); return e && !/loading/.test(e.textContent); })).catch(() => false); if (ok) break; await sleep(250); }
    await sleep(1500); return { ctx, p }; };
  const snap = p => p.evaluate(() => { const norm = s => (s || '').replace(/\s+/g, ' ').trim();
    const vis = e => e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && e.getBoundingClientRect().width > 0;
    const name = e => norm(e.getAttribute('aria-label') || (e.labels && e.labels[0] && e.labels[0].textContent) || e.textContent || e.value);
    const ctl = [...document.body.querySelectorAll('button,a[href],input,select,textarea,summary,[role=switch],[role=slider],[role=button],[tabindex]:not([tabindex="-1"])')].filter(e => !e.closest('[data-uw]')).map(e => ({
      id: e.id || '', anc: e.id ? '' : ((e.parentElement && e.parentElement.closest('[id]')) || {}).id || '',
      tag: e.tagName.toLowerCase(), type: e.type || '', role: e.getAttribute('role') || '', name: name(e).slice(0, 140), href: e.getAttribute('href'),
      disabled: !!e.disabled || e.getAttribute('aria-disabled') === 'true', checked: e.getAttribute('aria-checked'), pressed: e.getAttribute('aria-pressed'), expanded: e.getAttribute('aria-expanded'), busy: e.getAttribute('aria-busy'), visible: vis(e) }));
    const text = []; for (const e of document.body.querySelectorAll('*')) { if (/^(SCRIPT|STYLE|SVG|svg|NOSCRIPT|TEMPLATE)$/.test(e.tagName) || e.closest('[data-uw]')) continue;
      if (![...e.childNodes].some(c => c.nodeType === 3 && c.textContent.trim())) continue; if (!vis(e)) continue;
      const t = norm(e.innerText); if (t) text.push({ text: t.slice(0, 600), tag: e.tagName.toLowerCase(), id: e.id || (e.closest('[id]') || {}).id || '' }); }
    const added = [...document.querySelectorAll('[data-uw]')].filter(vis).map(e => ({ id: e.id || '', tag: e.tagName.toLowerCase(), text: norm(e.innerText).slice(0, 200) }));
    const cards = [...document.querySelectorAll('.card[id]')].map(c => [c.id, c.classList.contains('off') ? 'off' : c.classList.contains('toggle') ? 'on' : '', norm((c.querySelector('.state') || {}).textContent)]);
    const sw = [...document.querySelectorAll('[role=switch]')].filter(e => !e.closest('#layers-list')).map(e => [e.id || e.dataset.g || '', e.getAttribute('aria-checked'), e.getAttribute('aria-busy')]);
    return { ctl, text, added, layer: { panel: ME.layers.state(), drawn: ME.keyState().drawn, cards, sw, sheet: (document.getElementById('sheet-btn') || {}).getAttribute && document.getElementById('sheet-btn').getAttribute('aria-expanded') } }; });
  const rec = async (p, label) => { const s = await snap(p); states.push({ label, ...s }); };
  const press = async (p, sel) => { await p.evaluate(s => { const e = document.querySelector(s); e.scrollIntoView({ block: 'center' }); e.click(); }, sel); await sleep(900); };
  { const { ctx, p } = await openPage();
    await rec(p, 'S0 opened (bare Earth)');
    await press(p, '#layers-btn'); await rec(p, 'S1 Layers panel open');
    await press(p, '#layers-list [data-for="#tgl-usgs"]'); await sleep(800); await rec(p, 'S2 Earthquakes switched on from the panel');
    await p.keyboard.press('Escape'); await sleep(400);
    await press(p, '#tgl-firms'); await press(p, '#tgl-ships'); await sleep(800); await rec(p, 'S3 Fires and Ships switched on from their cards');
    await press(p, '#tgl-drifters'); await sleep(3000); await rec(p, 'S4 Drifting buoys requested (hub has none: unavailable)');
    await press(p, '#tgl-night'); await sleep(1500); await rec(p, 'S5 Day/night pressed (refused here: no imagery in this test, the card says why)');
    await press(p, '#layers-btn'); await rec(p, 'S6 Layers panel open with layers on');
    await press(p, '#layers-off'); await sleep(800); await rec(p, 'S7 Switch everything off');
    await p.keyboard.press('Escape'); await sleep(400);
    await p.evaluate(() => { const d = document.querySelector('#card-seaice details'); d.scrollIntoView({ block: 'center' }); d.open = true; }); await sleep(400); await rec(p, 'S8 Sea ice details opened (reading-only product)');
    await ctx.close(); }
  { const { ctx, p } = await openPage({ usgs: 500, seaice: 500 });
    await rec(p, 'F0 hub fails earthquakes and sea ice');
    await press(p, '#tgl-usgs'); await sleep(1500); await rec(p, 'F1 Earthquakes switched on while its feed failed');
    await ctx.close(); }
  const C = new Map(), T = new Map();
  for (const s of states) { const st = s.label.split(' ')[0];
    for (const c of s.ctl) { const k = c.id ? '#' + c.id : `${c.tag}${c.type ? '[' + c.type + ']' : ''} “${c.name}” in #${c.anc}`; const e = C.get(k) || { key: k, ...c, seen: [], visibleIn: [], states: {} };
      e.seen.push(st); if (c.visible) e.visibleIn.push(st); e.states[st] = { disabled: c.disabled, checked: c.checked, pressed: c.pressed, expanded: c.expanded, busy: c.busy, visible: c.visible }; C.set(k, e); }
    for (const t of s.text) { const k = t.text + '\u0000' + t.id; const e = T.get(k) || { ...t, visibleIn: [] }; if (!e.visibleIn.includes(st)) e.visibleIn.push(st); T.set(k, e); } }
  const out = { added: states.map(s => [s.label.split(' ')[0], s.added]), when: new Date().toISOString(), base: BASE, path: PATHN, mode: MODE, width: W, height: H, states: states.map(s => s.label), layerAt: states.map(s => [s.label.split(' ')[0], s.layer]), errors: errs, controls: [...C.values()], text: [...T.values()] };
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1));
  console.log(`earth census ${MODE} ${W}px ${PATHN}: states ${states.length}; controls ${out.controls.length}; text blocks ${out.text.length}; errors ${errs.length}`, errs.slice(0, 3));
  await b.close(); })().catch(e => { console.log('CENSUS FAIL', e && e.stack); process.exit(1); });
