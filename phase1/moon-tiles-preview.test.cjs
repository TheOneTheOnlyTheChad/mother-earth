/* Moon viewer (tiles host) preview: focused suite for docs/concepts/MOON-LAYOUT-ASSESSMENT.md rev 2.1 (A1-A11, K1-K8).
 * Real globe.gl 2.45.0 under SwiftShader, real Moon assets from the repo, hub catalogue from phase1/skycraft/catalogue.
 * Run: node phase1/moon-tiles-preview.test.cjs [base-url]   (static server on the repo, default 127.0.0.1:8899)
 * BREAK=<name> serves a deliberately broken moon-tiles.js (moon.html's fingerprint rewritten to match) and must FAIL:
 *   nolate (scene key not updated on a late commit), legend (shown map's legend left in its hidden inspector),
 *   about (About line describes the shown map), both (combined-date note dropped), lrolink (no reveal before the
 *   released LRO handler), push (tiles push history entries), fetch (a fragment applies the map), noresize (globe
 *   renderer not resized). */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const crypto = require('crypto');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', HUB = 'https://mother-earth.chadoberholzer.workers.dev', BREAK = process.env.BREAK || '';
const ROOT = path.join(__dirname, '..');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const R1B = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-moon-2026-06-R1.json'));
const TILES = fs.readFileSync(path.join(ROOT, 'moon-tiles.js'), 'utf8'), HTML = fs.readFileSync(path.join(ROOT, 'moon.html'), 'utf8');
const BREAKS = {
  nolate: ["new MutationObserver(later).observe(D.querySelector('.mt-shell'), ", "void (later), ("],
  legend: ["move(mg.querySelector('.cscale'), how);", "move(mg.querySelector('.cscale'), how); move($('mg-height-leg'), insps.querySelector('[data-v=height]'));"],
  about: ["const t = onGlobe(S, c)", "if (c.M && $('mt-title').textContent !== MAPS[c.M][0]) $('mt-title').textContent = MAPS[c.M][0];\nconst t = onGlobe(S, c)"],
  both: ["move(mg.querySelector('.cscale'), how);", "move(mg.querySelector('.cscale'), how); move($('mg-both'), insps.querySelector('[data-v=lit]'));"],
  lrolink: ["if (!dead && e.target.closest('#mg-lro-go,#mg-lro-time'))", "if (false)"],
  push: ["history.replaceState(history.state, '', location.pathname", "history.pushState(history.state, '', location.pathname"],
  fetch: ["if (V[id]) { select(id);", "if (V[id]) { select(id); if (id === 'height' && !W.MoonScience.state().active) $('mg-height').click();"],
  noresize: ["w = g.clientWidth; tr(() => W.MoonGlobe.resize()); }).observe(g);", "w = g.clientWidth; }).observe(g);"],
  enabled: ["lro: r.on ? (r.drawn ? 'on' :", "lro: r.on ? ('on' ? 'on' :"],
  stale: ["{ subtree: true, childList: true, characterData: true, attributes: true,", "{ subtree: true, attributes: true,"],
  rebuild: ["let cur = ul.firstElementChild;", "const sig = JSON.stringify(it); if (ul.dataset.sig !== sig) { ul.dataset.sig = sig; ul.textContent = ''; } let cur = ul.firstElementChild;"],
  fault: ["lede.after(bar, shell, how); made.push(bar, shell, how);", "lede.after(bar, shell, how); made.push(bar, shell, how); throw new Error('test fault after moves');"]
};
let TJS = process.env.HOSTJS ? fs.readFileSync(process.env.HOSTJS, 'utf8') : TILES;   // HOSTJS: run against another host file (e.g. the previous head)
if (BREAK) { const b = BREAKS[BREAK]; if (!b || !TJS.includes(b[0])) { console.log('FAIL  break did not apply: ' + BREAK); process.exit(1); } TJS = TJS.replace(b[0], b[1]); }
const sri = s => 'sha384-' + crypto.createHash('sha384').update(s).digest('base64');
const htmlFor = js => HTML.replace(/s\.integrity='sha384-[^']+'/, `s.integrity='${sri(js)}'`);
let pass = 0, fail = 0; const ok = (n, c, got) => { if (c) pass++; else { fail++; console.log(`FAIL  ${n}${got !== undefined ? '\n      got: ' + JSON.stringify(got).slice(0, 400) : ''}`); } };
for (const ev of ['uncaughtException', 'unhandledRejection']) process.on(ev, e => { console.log('FAIL  suite stopped on an error: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); process.exit(1); });
const OWN = ['mg-ctl', 'mg-lit', 'mg-earth', 'mg-height', 'mg-height-centre', 'mg-temp', 'mg-temp-mode', 'mg-temp-centre', 'mg-lend', 'mg-lamp', 'mg-minirf', 'mg-lro', 'mg-lit-read', 'mg-height-leg', 'mg-height-read',
  'mg-temp-leg', 'mg-temp-read', 'mg-lend-leg', 'mg-lend-read', 'mg-lamp-leg', 'mg-lamp-read', 'mg-minirf-leg', 'mg-minirf-read', 'mg-both', 'mg-lro-read', 'mg-lroc-ctl', 'mg-lroc-loc', 'mg-lroc-panel',
  'mg-pts-ctl', 'mg-pts-both', 'mg-pts-leg', 'mg-pts-read', 'craft-view', 'cr-toggle', 'cr-panel', 'craft-missions', 'craft-sources'];

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mk = async (q = '', o = {}) => {
    const ctx = await b.newContext({ viewport: o.vp || { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    await ctx.route(/fonts\.googleapis/, r => r.abort());
    await ctx.route(HUB + '/**', r => new URL(r.request().url()).pathname === '/catalogue/skycraft/craft-moon-2026-06-R1' ? r.fulfill({ status: 200, contentType: 'application/json', body: R1B }) : r.fulfill({ status: 404, body: '' }));
    await ctx.route('**/unpkg.com/globe.gl**', async r => o.noLib ? (await new Promise(z => setTimeout(z, o.noLib)), r.abort()) : r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    const js = o.js || TJS;
    await ctx.route(/\/moon\.html(\?|$)/, r => r.fulfill({ status: 200, contentType: 'text/html', body: o.html || htmlFor(js) }));
    await ctx.route('**/moon-tiles.js*', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: js }));
    if (o.css) await ctx.route('**/moon-tiles.css*', o.css);
    if (o.hold) await ctx.route(o.hold.re, async r => { await o.hold.gate; o.hold.fail ? r.fulfill({ status: 500, body: '' }) : r.continue(); });
    if (o.fail) await ctx.route(o.fail, r => r.fulfill({ status: 500, body: '' }));
    if (o.sky) await ctx.route(/\/index\.html$/, r => r.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html><title>Sky stub</title><a id="go" href="moon.html">Explore the Moon</a>' }));
    const p = await ctx.newPage(); const errs = [], reqs = [];
    p.on('pageerror', e => errs.push(String(e))); p.on('request', rq => { if (!/fonts\.googleapis/.test(rq.url())) reqs.push(rq.url()); });
    if (o.sky) { await p.goto(BASE + '/index.html'); await p.evaluate(() => sessionStorage.setItem('me.sky.out', '1')); await p.click('#go'); }
    else await p.goto(BASE + '/moon.html' + q, { waitUntil: 'domcontentloaded' });
    if (!o.noLib) await p.waitForSelector('#mg-globe[data-ready="1"]', { timeout: 30000 }).catch(() => {});
    await p.waitForFunction(() => window.ME && ME.craftState && ME.craftState().status === 'ready', null, { timeout: 15000 }).catch(() => {});
    if (!o.noLib) await p.waitForFunction(() => window.MoonPts && !document.getElementById('mg-pts').disabled, null, { timeout: 15000 }).catch(() => {});
    await p.waitForTimeout(400);
    return { ctx, p, errs, reqs };
  };
  let BASELEN; { const { ctx, p } = await mk(); BASELEN = await p.evaluate(() => history.length); await ctx.close(); }
  const T = p => p.evaluate(() => window.__mtTiles ? window.__mtTiles.state() : null);
  const tile = (p, v) => p.click(`.mt-tile[data-v="${v}"]`);
  const vis = (p, id) => p.evaluate(i => { const e = document.getElementById(i); return !!e && !e.closest('[hidden]') && e.getClientRects().length > 0; }, id);
  const inside = (p, id, sel) => p.evaluate(([i, s]) => { const e = document.getElementById(i); return !!e && !!e.closest(s); }, [id, sel]);
  const sum = p => p.$$eval('#mt-sum li', l => l.map(x => x.textContent));
  const waitM = (p, m) => p.waitForFunction(m => (window.MoonScience.state().active || null) === m, m, { timeout: 30000 });
  const hist = p => p.evaluate(() => ({ len: history.length, state: history.state, url: location.pathname.split('/').pop() + location.search + location.hash }));

  // ---- T0 start, A1 preservation (released ids once, released text unchanged), A10 first load
  { const full = await mk('?design=full'), host = await mk();
    const ids = p => p.evaluate(() => { const c = {}; for (const e of document.querySelectorAll('[id]')) c[e.id] = (c[e.id] || 0) + 1; return c; });
    const fi = await ids(full.p), hi = await ids(host.p);
    ok('T0 host started', (await T(host.p) || {}).started === true, await T(host.p));
    ok('T0 full page has no host', !(await full.p.evaluate(() => document.body.classList.contains('mt-on'))) && !full.reqs.some(u => /moon-tiles/.test(u)));
    ok('A1 every released id is present exactly once with the host', Object.keys(fi).every(k => hi[k] === 1), Object.keys(fi).filter(k => hi[k] !== 1));
    ok('A1 no duplicate ids at all with the host', Object.values(hi).every(n => n === 1));
    const outer = (p, list) => p.evaluate(l => l.map(i => { const e = document.getElementById(i); return e ? e.outerHTML : null; }), list);
    const LEG = ['mg-height-leg', 'mg-temp-leg', 'mg-lend-leg', 'mg-lamp-leg', 'mg-minirf-leg', 'mg-pts-leg', 'mg-both', 'mg-pts-both', 'mg-lroc-panel', 'cr-panel', 'craft-sources', 'craft-missions'];
    const fo = await outer(full.p, LEG), ho = await outer(host.p, LEG);
    ok('A1 legends, notes, panels and Sources are byte-identical to the full page', LEG.every((_, i) => fo[i] === ho[i]), LEG.filter((_, i) => fo[i] !== ho[i]));
    ok('A1 cscale how-to text identical', (await full.p.textContent('#moon-globe .cscale')) === (await host.p.textContent('.mt-how .cscale')));
    const extra = host.reqs.filter(u => !full.reqs.some(f => f.split('?')[0] === u.split('?')[0])).map(u => u.split('/').pop());
    ok('A10 first load = released + moon-tiles.css + moon-tiles.js only', JSON.stringify(extra.map(u => u.split('?')[0]).sort()) === '["moon-tiles.css","moon-tiles.js"]', extra);
    ok('T0 no page errors', !host.errs.length && !full.errs.length, host.errs.concat(full.errs));
    for (const [v, ids2] of [['lit', ['mg-lit', 'mg-earth']], ['height', ['mg-height', 'mg-height-centre']], ['temperature', ['mg-temp', 'mg-temp-mode']], ['radar', ['mg-minirf']], ['lro', ['mg-lro']], ['crater', ['cr-toggle']], ['laser', ['mg-pts-ctl']], ['apollo11', ['mg-lroc-ctl']]])
      ok(`A1 ${v} inspector holds its released controls`, (await host.p.evaluate(([v, l]) => l.every(i => document.getElementById(i).closest('.mt-insp[data-v="' + v + '"]')), [v, ids2])));
    for (const i of ['mg-height-leg', 'mg-lit-read', 'mg-lro-read', 'mg-both', 'mg-pts-both', 'mg-pts-leg', 'mg-lroc-loc', 'mg-temp-read'])
      ok(`A1/rule 2 ${i} lives in the scene key (under the globe, outside every inspector)`, await host.p.evaluate(i => { const e = document.getElementById(i); return !!e.closest('#moon-globe') && !e.closest('.mt-insp'); }, i));
    ok('T0 default view Picture', (await T(host.p)).S === 'picture' && (await host.p.textContent('#mt-title')) === 'Picture');
    await full.ctx.close(); await host.ctx.close(); }

  // ---- A2 no silent loading; A3 routing and history; A8 focus
  { const { ctx, p, reqs } = await mk('?t=2026-06-10T12:00:00Z');
    await p.evaluate(() => history.replaceState({ keep: 1 }, '', location.href));
    const h0 = await hist(p), n0 = reqs.length;
    for (const v of ['lit', 'height', 'temperature', 'neutron', 'farUV', 'radar', 'lro', 'crater', 'laser', 'apollo11', 'picture']) {
      await tile(p, v); await p.waitForTimeout(60);
      const s = await T(p); ok(`A3 tile ${v} selects its inspector`, s.S === v, s.S);
      ok(`A8 focus on the About title after ${v}`, (await p.evaluate(() => document.activeElement && document.activeElement.id)) === 'mt-title');
      ok(`A2 tile ${v}: no scene change`, !s.scene.M && !s.scene.P && !s.scene.lit && !s.scene.lro && !s.scene.pts && !s.scene.lroc, s.scene);
    }
    await p.click('#mt-sum .mt-about-btn'); await p.waitForTimeout(50);
    const hs = await hist(p); ok('A3 history.state and ?t= kept by tiles and About this; no entries', hs.state && hs.state.keep === 1 && hs.len === h0.len && /t=2026-06-10/.test(hs.url) && /#picture$/.test(hs.url), hs);
    for (const h of ['#height', '#craft-controls', '#unknown-x', '#temperature']) { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(80); }
    await p.evaluate(() => history.go(-1)); await p.waitForTimeout(200);
    const s2 = await T(p); ok('A3 Back across a manual fragment selects again without a scene change', s2.S === 'picture' && !s2.scene.M, s2);   // #unknown-x -> Picture
    await p.evaluate(() => history.go(1)); await p.waitForTimeout(200);
    ok('A3 Forward to #temperature selects Temperature', (await T(p)).S === 'temperature');
    ok('A2 zero requests from tiles, About this, fragments and hashchange', reqs.length === n0, reqs.slice(n0));
    const h1 = await hist(p);
    ok('A3 query (?t=) survives host navigation', /\?t=2026-06-10T12%3A00%3A00Z|\?t=2026-06-10T12:00:00/.test(h1.url), h1);
    ok('A3 the 4 manual fragment changes are the only added entries', h1.len === h0.len + 4, [h0.len, h1.len]);
    const l2 = h1.len;
    await tile(p, 'neutron'); await p.click('.mt-tile.mt-link'); await p.waitForTimeout(80);
    ok('A3 Mission and sources jump focuses Sources, no entry', (await p.evaluate(() => document.activeElement.id)) === 'craft-sh' && (await hist(p)).len === l2);
    await p.evaluate(() => document.querySelector('#mg-temp-leg a[href="#craft-sources"]').click());   // a legend's in-page link (legend hidden: invoke directly)
    ok('A3 legend Sources link adds no entry', (await hist(p)).len === l2);
    ok('A2 still zero requests', reqs.length === n0, reqs.slice(n0));
    await ctx.close(); }
  for (const [frag, want] of [['#height', 'height'], ['#temperature', 'temperature'], ['#apollo11', 'apollo11'], ['#moon-globe', 'picture'], ['#craft-view', 'lro'], ['#craft-controls', 'lro'], ['#craft-sources', 'picture'], ['#nope', 'picture'], ['', 'picture']]) {
    const { ctx, p, reqs } = await mk(frag); const s = await T(p);
    ok(`A3 start fragment ${frag || '(none)'} -> ${want}`, s.S === want, s.S);
    ok(`A2 start fragment ${frag || '(none)'} applies no map and loads no optional data`, !s.scene.M && !s.scene.P && !reqs.some(u => /ldem8|gcp-tbol|lend-|lamp-|minirf-|lolapts|a11-|crater-good/.test(u)), reqs.filter(u => /assets\/moon/.test(u)).map(u => u.split('/').pop()));
    await ctx.close(); }
  { const { ctx, p } = await mk('?t=2026-06-10T12:00:00Z#all'); await p.waitForTimeout(300);
    ok('K8 #all replaces the URL with the full page (no host), query kept', /design=full/.test(p.url()) && /t=2026-06-10/.test(p.url()) && !(await p.evaluate(() => document.body.classList.contains('mt-on'))), p.url());
    ok('K8 #all adds no history entry', (await p.evaluate(() => history.length)) === BASELEN, [BASELEN, await p.evaluate(() => history.length)]);
    await ctx.close(); }

  // ---- K1 height shown, Temperature inspector selected
  { const { ctx, p, reqs } = await mk();
    await tile(p, 'height'); await p.click('#mg-height'); await waitM(p, 'height'); await p.waitForTimeout(200);
    const n0 = reqs.length; await tile(p, 'temperature'); await p.waitForTimeout(100);
    ok('K1 globe still shows height', (await T(p)).scene.M === 'height');
    ok('K1 height legend visible under the globe', await vis(p, 'mg-height-leg') && await inside(p, 'mg-height-leg', '#moon-globe'));
    ok('K1 legend carries the scale and the withheld key', /−9 km[\s\S]*\+11 km/.test(await p.textContent('#mg-height-leg')) && /Withheld \(north of 89\.5°N\)/.test(await p.textContent('#mg-height-leg')));
    ok('K1 scene key names height with its period', (await sum(p))[0].startsWith('Height · LOLA 2009–2016'), await sum(p));
    ok('K1 Temperature inspector says not on the globe', /^Not on the globe now\. Showing it replaces height\.$/.test(await p.textContent('#mt-on')), await p.textContent('#mt-on'));
    ok('K1 About line describes Temperature only', (await p.textContent('#mt-title')) === 'Temperature' && !(await p.textContent('#mt-about')).includes('LOLA'));
    ok('K1 temperature legend hidden', !(await vis(p, 'mg-temp-leg')));
    ok('K1 zero requests', reqs.length === n0, reqs.slice(n0));
    // K2 lit -> height -> ordinary Off
    await ctx.close(); }
  { const { ctx, p } = await mk();
    await tile(p, 'lit'); await p.click('#mg-lit'); await p.waitForFunction(() => MoonGlobe.light().state === 'on', null, { timeout: 15000 });
    await tile(p, 'height'); await p.click('#mg-height'); await waitM(p, 'height');
    ok('K2 lighting paused while the map is shown', (await sum(p)).some(t => t === 'Lit as now · paused while the map is shown' + 'About this'), await sum(p));
    await p.click('#mg-height'); await waitM(p, null); await p.waitForTimeout(300);
    const l = await p.evaluate(() => ({ on: MoonGlobe.light().on, dis: document.getElementById('mg-lit').disabled }));
    ok('K2 ordinary Off restores Lit as now and releases the lock', l.on && !l.dis, l);
    ok('K2 scene key shows the lit picture with its time', (await sum(p))[0].startsWith('The picture, lit as now'), await sum(p));
    ok('K2b reset omitted (D9): no "Turn everything off" control', !(await p.evaluate(() => /Turn everything off|plain picture/i.test(document.body.innerText))));
    await ctx.close(); }

  // ---- K3 pending height, LEND inspector, late success / failure / cancel
  for (const kind of ['success', 'fail', 'cancel']) {
    let open; const gate = new Promise(r => { open = r; });
    const { ctx, p } = await mk('', { hold: { re: /ldem8-v31-m-R1/, gate, fail: kind === 'fail' } });
    await tile(p, 'height'); await p.click('#mg-height'); await p.waitForTimeout(150);
    ok(`K3 ${kind}: pending shown with Cancel`, (await sum(p)).some(t => t.startsWith('Loading height…')) && await p.$('#mt-sum [data-act=cancel]') !== null, await sum(p));
    await tile(p, 'neutron');
    if (kind === 'cancel') { await p.click('#mt-sum [data-act=cancel]'); await p.waitForTimeout(100); }
    open(); await p.waitForTimeout(kind === 'success' ? 0 : 1500);
    if (kind === 'success') await waitM(p, 'height').catch(() => {});
    await p.waitForTimeout(300);
    const s = await T(p);
    ok(`K3 ${kind}: S stays Neutron record`, s.S === 'neutron', s.S);
    if (kind === 'success') { ok('K3 late success commits height and the scene key updates', s.scene.M === 'height' && (await sum(p))[0].startsWith('Height'), await sum(p));
      ok('K3 announced once', (await p.textContent('#mt-live')) === 'Height is now on the globe.'); }
    if (kind === 'fail') { ok('K3b failure: no map, readout shows the released failure under the globe', !s.scene.M && !s.scene.P && await vis(p, 'mg-height-read') && /not|could|fail/i.test(await p.textContent('#mg-height-read')), await p.textContent('#mg-height-read')); }
    if (kind === 'cancel') ok('K3c cancel: the late answer changes nothing', !s.scene.M && !s.scene.P, s.scene);
    await ctx.close(); }

  // ---- K4 mixed dates; K5 LRO links; A9 hidden redraw
  { const { ctx, p, reqs } = await mk('?t=2026-06-10T12:00:00Z');
    await tile(p, 'lit'); await p.click('#mg-lit'); await p.waitForFunction(() => MoonGlobe.light().state === 'on', null, { timeout: 15000 });
    await tile(p, 'lro'); await p.click('#mg-lro'); await p.waitForFunction(() => MoonGlobe.lro().drawn, null, { timeout: 15000 }).catch(() => {});
    await tile(p, 'laser'); await p.click('#mg-pts'); await p.waitForFunction(() => MoonPts.state().state === 'shown', null, { timeout: 30000 }).catch(() => {});
    await tile(p, 'apollo11'); await p.waitForTimeout(200);
    const s = (await sum(p)).join(' | ');
    ok('K4 scene key lists each with its own date', /current UTC minute/.test(s) && /10–11 June 2026/.test(s) && /4 Aug 2013/.test(s), s);
    ok('K4 combined-date notes visible under the globe', await vis(p, 'mg-both') && await vis(p, 'mg-pts-both'));
    ok('K4 About line is Apollo 11 only', (await p.textContent('#mt-title')) === 'Apollo 11 site');
    // K5: Height inspector, LRO stage hidden, click "change the time"
    await tile(p, 'height'); ok('K5 LRO stage hidden under Height', !(await vis(p, 'craft-range')));
    const h0 = await hist(p), n0 = reqs.length;
    await p.click('#mg-lro-time'); await p.waitForTimeout(150);
    ok('K5 change the time: LRO view, stage visible, slider focused', (await T(p)).S === 'lro' && await vis(p, 'craft-range') && (await p.evaluate(() => document.activeElement.id)) === 'craft-range', [(await T(p)).S, await p.evaluate(() => document.activeElement.id)]);
    const h1 = await hist(p); ok('K5 no history entry, ?t= kept, #lro', h1.len === h0.len && /t=2026/.test(h1.url) && /#lro$/.test(h1.url), h1);
    ok('K5 zero requests', reqs.length === n0, reqs.slice(n0));
    // A9: CRaTER chart and LROC panel survive hide/show
    await tile(p, 'crater'); await p.click('#cr-toggle'); await p.waitForFunction(() => !document.getElementById('cr-fig').hidden, null, { timeout: 15000 }).catch(() => {});
    await tile(p, 'height'); await p.waitForTimeout(300); await tile(p, 'crater'); await p.waitForTimeout(300);
    ok('A9 CRaTER chart still drawn after hide/show', await vis(p, 'cr-fig') && (await p.$$eval('#cr-svg line.crb', l => l.length)) > 100 && !(await vis(p, 'cr-retry')));
    await tile(p, 'apollo11'); await p.click('#mg-lroc'); await p.waitForFunction(() => MoonLroc.state().state === 'shown', null, { timeout: 15000 }).catch(() => {});
    await tile(p, 'picture'); await p.waitForTimeout(300); await tile(p, 'apollo11'); await p.waitForTimeout(300);
    ok('A9 LROC panel still shown after hide/show', (await p.evaluate(() => MoonLroc.state().state)) === 'shown' && await vis(p, 'mg-lroc-fig') && !(await vis(p, 'mg-lroc-retry')));
    // scene key Off buttons use the released actions
    for (const act of ['lroc', 'pts', 'lro', 'lit']) { await p.click(`#mt-sum [data-act=${act}]`); await p.waitForTimeout(250); }
    const c = (await T(p)).scene; ok('rule 4 scene key Off turns each off by the released action', !c.lit && !c.lro && !c.pts && !c.lroc, c);
    ok('rule 4 the released buttons agree', await p.evaluate(() => ['mg-lit', 'mg-lro', 'mg-pts', 'mg-lroc'].every(i => document.getElementById(i).getAttribute('aria-pressed') === 'false')));
    await ctx.close(); }
  { const { ctx, p } = await mk('?t=2026-07-01T00:00:00Z');
    await tile(p, 'lro'); await p.click('#mg-lro'); await p.waitForTimeout(300); await tile(p, 'height');
    const go = await p.$('#mg-lro-go');
    if (go) { await go.click(); await p.waitForTimeout(150);
      ok('K5b the spacecraft drawing: LRO view, example button focused, no entry', (await T(p)).S === 'lro' && (await p.evaluate(() => document.activeElement.id)) === 'craft-example' && (await p.evaluate(() => history.length)) === BASELEN, await p.evaluate(() => document.activeElement.id)); }
    else ok('K5b link present', false, await p.textContent('#mg-lro-read'));
    await ctx.close(); }

  // ---- K6 removed midnight alias
  { const { ctx, p, reqs } = await mk('#temperature-midnight');
    ok('K6 #temperature-midnight with temperature off -> Picture, nothing else', (await T(p)).S === 'picture' && !(await T(p)).scene.M);
    await tile(p, 'temperature'); await p.click('#mg-temp'); await waitM(p, 'temp-noon'); const n0 = reqs.length;
    await p.evaluate(() => { location.hash = '#temperature-midnight'; }); await p.waitForTimeout(300);
    const r = await p.evaluate(() => document.querySelector('input[name=mg-temp-mode]:checked').value);
    ok('K6 with noon on: S Picture, radio still noon, map still noon, zero requests', (await T(p)).S === 'picture' && r === 'noon' && (await T(p)).scene.M === 'temp-noon' && reqs.length === n0, [r, (await T(p)).scene.M, reqs.slice(n0)]);
    await ctx.close(); }

  // ---- K7 Sky -> Moon -> chooser -> tiles -> Sources -> back -> Back to Earth (phone)
  { const { ctx, p } = await mk('', { sky: true, vp: { width: 390, height: 844 } });
    const l0 = await p.evaluate(() => history.length);
    await p.click('.mt-bar .mt-jump'); ok('K7 chooser focuses the tiles heading', (await p.evaluate(() => document.activeElement.id)) === 'mt-tiles');
    for (const v of ['height', 'lro', 'laser']) await tile(p, v);
    await p.click('.mt-tile.mt-link'); await p.click('.mt-back a');
    ok('K7 back to the viewer focuses the title', (await p.evaluate(() => document.activeElement.id)) === 'mt-title');
    ok('K7 no entries added', (await p.evaluate(() => history.length)) === l0, [l0, await p.evaluate(() => history.length)]);
    await p.click('#craft-back'); await p.waitForURL(/index\.html$/, { timeout: 5000 }).catch(() => {});
    ok('K7 Back to Earth returns to the Sky (history.back)', /index\.html$/.test(p.url()) && (await p.evaluate(() => history.length)) === l0, p.url());
    await ctx.close(); }

  // ---- R1 (GPT preview review): requested vs drawn
  const badge = (p, v) => p.evaluate(v => !document.querySelector(`.mt-tile[data-v="${v}"] .mt-g`).hidden, v);
  const onl = p => p.textContent('#mt-on');
  { const { ctx, p } = await mk('?t=2026-07-01T00:00:00Z');
    await tile(p, 'lro'); await p.click('#mg-lro'); await p.waitForFunction(() => MoonGlobe.lro().loaded, null, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(200);
    ok('R1 unsupported time: no "on the globe" claim in the inspector', !/is on the globe now/.test(await onl(p)) && /no dated position/.test(await onl(p)), await onl(p));
    ok('R1 unsupported time: LRO tile badge hidden', !(await badge(p, 'lro')));
    ok('R1 unsupported time: scene key keeps the item with Off and says nothing is drawn', (await sum(p)).some(s => /LRO dated path .*nothing drawn/.test(s)) && (await p.$('#mt-sum [data-act=lro]')) !== null, await sum(p));
    ok('R1 unsupported time: the released no-position text and drawing link stay', /No dated position on the globe for this time/.test(await p.textContent('#mg-lro-read')) && await vis(p, 'mg-lro-go'));
    await tile(p, 'height'); await p.click('#mg-lro-go'); await p.waitForTimeout(200); await p.click('#craft-example'); await p.waitForFunction(() => MoonGlobe.lro().drawn, null, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(300);
    ok('R1 back to a valid dated time: labels follow the drawn state without another tile click', (await T(p)).S === 'lro' && /is on the globe now/.test(await onl(p)) && await badge(p, 'lro') && (await sum(p)).some(s => /^LRO dated path · 10–11 June 2026About this/.test(s)), [await onl(p), await sum(p)]);
    await ctx.close(); }
  { let open; const gate = new Promise(r => { open = r; });
    const { ctx, p } = await mk('?t=2026-06-10T12:00:00Z', { hold: { re: /craft-moon-me-2026-06-R1\.json/, gate, fail: true } });
    await tile(p, 'lro'); await p.click('#mg-lro'); await p.waitForTimeout(200);
    ok('R1 LRO file loading: loading, no claim, no badge', /loading/.test(await onl(p)) && !(await badge(p, 'lro')), await onl(p));
    await tile(p, 'height'); open(); await p.waitForFunction(() => MoonGlobe.lro().err, null, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(300);
    ok('R1 LRO file fails (late, other inspector): scene key says it could not be loaded, Off kept, no badge', (await sum(p)).some(s => /LRO dated path .*could not be loaded/.test(s)) && (await p.$('#mt-sum [data-act=lro]')) !== null && !(await badge(p, 'lro')), await sum(p));
    await ctx.close(); }
  { let open; const gate = new Promise(r => { open = r; });
    const { ctx, p } = await mk('', { hold: { re: /lolapts2-132161507/, gate, fail: true } });
    await tile(p, 'laser'); await p.click('#mg-pts'); await p.waitForTimeout(200);
    ok('R1 laser loading: no claim, no badge', /loading/.test(await onl(p)) && !(await badge(p, 'laser')), await onl(p));
    open(); await p.waitForFunction(() => MoonPts.state().state === 'failed', null, { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(200);
    ok('R1 laser failed: no claim, no badge, Off kept, released message under the globe', /could not be loaded/.test(await onl(p)) && !(await badge(p, 'laser')) && (await p.$('#mt-sum [data-act=pts]')) !== null && await vis(p, 'mg-pts-read'), [await onl(p), await p.textContent('#mg-pts-read')]);
    await ctx.close(); }
  { const { ctx, p } = await mk('', { fail: /moon-light-2026-06-R1\.json/ });
    await tile(p, 'lit'); await p.click('#mg-lit'); await p.waitForFunction(() => MoonGlobe.light().state === 'unavailable', null, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(200);
    ok('R1 lighting unavailable: no claim, no badge, picture evenly lit, Off kept, reason visible', /unavailable here/.test(await onl(p)) && !(await badge(p, 'lit')) && (await sum(p))[0].startsWith('The picture, evenly lit') && (await p.$('#mt-sum [data-act=lit]')) !== null && await vis(p, 'mg-lit-read'), [await onl(p), await sum(p)]);
    await ctx.close(); }

  // ---- R2 (GPT preview review): keyboard focus through scene-key updates
  const act = p => p.evaluate(() => { const a = document.activeElement; return a ? (a.id || a.getAttribute('aria-label') || a.tagName) : null; });
  const key = async (p, sel) => { await p.focus(sel); await p.keyboard.press('Enter'); await p.waitForTimeout(300); };
  { const { ctx, p } = await mk('?t=2026-06-10T12:00:00Z');
    await tile(p, 'lro'); await p.click('#mg-lro'); await tile(p, 'height');
    await key(p, '#mt-sum [data-act=lro]');
    ok('R2 keyboard Off on LRO: focus on the visible scene-key heading, Height still selected', (await act(p)) === 'mt-sk-h' && await vis(p, 'mt-sk-h') && (await T(p)).S === 'height', await act(p));
    await tile(p, 'height'); await p.click('#mg-height'); await waitM(p, 'height'); await tile(p, 'temperature');
    await key(p, '#mt-sum [data-act=map]'); await waitM(p, null);
    ok('R2 keyboard Off on height: focus on the heading, Temperature still selected, map off', (await act(p)) === 'mt-sk-h' && (await T(p)).S === 'temperature', await act(p));
    await tile(p, 'apollo11'); await p.click('#mg-lroc'); await p.waitForTimeout(500); await tile(p, 'picture');
    await key(p, '#mt-sum [data-act=lroc]');
    ok('R2 keyboard Off on the Apollo 11 site (released handler focuses a hidden button): focus on the heading', (await act(p)) === 'mt-sk-h', await act(p));
    await ctx.close(); }
  { let open; const gate = new Promise(r => { open = r; });
    const { ctx, p } = await mk('', { hold: { re: /ldem8-v31-m-R1/, gate } });
    await tile(p, 'height'); await p.click('#mg-height'); await p.waitForTimeout(150); await tile(p, 'neutron');
    await key(p, '#mt-sum [data-act=cancel]'); open();
    ok('R2 keyboard Cancel: focus on the heading, Neutron record still selected', (await act(p)) === 'mt-sk-h' && (await T(p)).S === 'neutron', await act(p));
    await ctx.close(); }
  { let open; const gate = new Promise(r => { open = r; });
    const { ctx, p } = await mk('?t=2026-06-10T12:00:00Z', { hold: { re: /lolapts2-132161507/, gate } });
    await tile(p, 'lro'); await p.click('#mg-lro'); await tile(p, 'laser'); await p.click('#mg-pts'); await p.waitForTimeout(200);
    await p.focus('#mt-sum li[data-k=lro] .mt-off'); await p.evaluate(() => { document.activeElement.dataset.mark = '1'; });
    open(); await p.waitForFunction(() => MoonPts.state().state === 'shown', null, { timeout: 30000 }).catch(() => {}); await p.waitForTimeout(300);
    ok('R2 asynchronous scene update keeps focus on a surviving scene control', await p.evaluate(() => document.activeElement && document.activeElement.dataset.mark === '1'), await act(p));
    ok('R2 ... and the laser item now reads as drawn', (await sum(p)).some(s => /^One laser pass · 4 Aug 2013About this/.test(s)), await sum(p));
    await ctx.close(); }

  // ---- A5 host failure visibility: each map, CRaTER and LROC (data file answers 500)
  for (const [v, btn, re, rd] of [['height', 'mg-height', /ldem8-v31-m-R1/, 'mg-height-read'], ['temperature', 'mg-temp', /gcp-tbol-nm-R1/, 'mg-temp-read'], ['neutron', 'mg-lend', /lend-alds-2011-2016-R1/, 'mg-lend-read'],
    ['farUV', 'mg-lamp', /lamp-lya-albedo/, 'mg-lamp-read'], ['radar', 'mg-minirf', /minirf-cpr-s-32ppd/, 'mg-minirf-read']]) {
    const { ctx, p } = await mk('', { fail: re });
    await tile(p, v); await p.click('#' + btn); await p.waitForFunction(() => !window.MoonScience.state().pending, null, { timeout: 30000 }).catch(() => {}); await p.waitForTimeout(200);
    const s = await T(p), txt = await p.textContent('#' + rd);
    ok(`A5 ${v} fails: no map, readout under the globe with the released message, S unchanged, no badge`, !s.scene.M && s.S === v && await vis(p, rd) && await inside(p, rd, '#moon-globe') && txt.length > 10 && !(await badge(p, v)), [s.scene, txt]);
    await ctx.close(); }
  { const { ctx, p } = await mk('', { fail: /crater-good-2026-06-10-R1/ });
    await tile(p, 'crater'); await p.click('#cr-toggle'); await p.waitForFunction(() => !document.getElementById('cr-retry').hidden, null, { timeout: 15000 }).catch(() => {});
    ok('A5 CRaTER fails: Retry and the reason visible in the viewer stage', await vis(p, 'cr-retry') && await inside(p, 'cr-retry', '#mt-stage') && (await p.textContent('#cr-state')).length > 5, await p.textContent('#cr-state'));
    await ctx.close(); }
  { const { ctx, p } = await mk('', { fail: /a11-area-4m\.jpg/ });
    await tile(p, 'apollo11'); await p.click('#mg-lroc'); await p.waitForFunction(() => !document.getElementById('mg-lroc-retry').hidden, null, { timeout: 30000 }).catch(() => {});
    ok('A5 LROC picture fails: Retry and the reason visible in the viewer stage', await vis(p, 'mg-lroc-retry') && await inside(p, 'mg-lroc-retry', '#mt-stage') && (await p.textContent('#mg-lroc-state')).length > 5, await p.textContent('#mg-lroc-state'));
    await ctx.close(); }

  // ---- K8 / A6 fallback
  const hiddenIds = p => p.evaluate(() => [...document.querySelectorAll('[hidden][id]')].map(e => e.id).sort());
  const order = p => p.evaluate(() => [...document.querySelectorAll('#craft-main [id]')].map(e => e.id).join(','));
  { const full = await mk('?design=full'); const fh = await hiddenIds(full.p), fo = await order(full.p); await full.ctx.close();
    for (const [name, o] of [['style sheet 404', { css: r => r.fulfill({ status: 404, body: '' }) }], ['style sheet fingerprint', { css: r => r.fulfill({ status: 200, contentType: 'text/css', body: '/* changed */' }) }],
      ['script fingerprint', { html: HTML.replace(/s\.integrity='sha384-[^']+'/, "s.integrity='sha384-AAAA'") }], ['fault after moves', { js: TILES.replace(BREAKS.fault[0], BREAKS.fault[1]) }]]) {
      const { ctx, p } = await mk('', o);
      ok(`A6 ${name}: banner and no host`, (await p.$('.mt-banner')) !== null && !(await p.evaluate(() => document.body.classList.contains('mt-on'))));
      ok(`A6 ${name}: released order, nothing newly hidden`, (await order(p)) === fo && JSON.stringify(await hiddenIds(p)) === JSON.stringify(fh), [(await hiddenIds(p)).filter(x => !fh.includes(x))]);
      await ctx.close(); }
    for (const delay of [1, 4000]) { const { ctx, p } = await mk('', { noLib: delay }); await p.waitForFunction(() => document.getElementById('mg-ctl').hidden, null, { timeout: 30000 }).catch(() => {}); await p.waitForTimeout(300);
      const ban = await p.evaluate(() => { const b = document.querySelector('.mt-banner'); return b ? b.textContent : ''; });
      ok(`A6 globe library fails (${delay} ms): no host, released page` + (delay > 1 ? ' restored with a notice' : ''), !(await p.evaluate(() => document.body.classList.contains('mt-on'))) && (await p.evaluate(() => document.getElementById('mg-ctl').hidden)) && (delay > 1 ? /needs the globe/.test(ban) : true), ban);
      ok(`A6 globe library fails (${delay} ms): released order`, (await order(p)) === fo);
      await ctx.close(); } }

  // ---- A7 layout, globe square and renderer size; toggle shift
  for (const w of [1440, 1280, 1200, 1199, 1024, 900, 899, 390, 360]) {
    const { ctx, p } = await mk('', { vp: { width: w, height: 900 } }); await p.waitForTimeout(400);
    const m = await p.evaluate(() => { const g = document.getElementById('mg-globe'), c = g.querySelector('canvas'), r = g.getBoundingClientRect();
      return { sw: document.documentElement.scrollWidth, iw: innerWidth, gw: Math.round(r.width), gh: Math.round(r.height), cw: c ? Math.round(c.getBoundingClientRect().width) : -1, tiles: Math.round(document.querySelector('.mt-tile').getBoundingClientRect().top + scrollY) }; });
    ok(`A7 ${w}: no horizontal overflow`, m.sw <= m.iw, m);
    ok(`A7 ${w}: globe square and renderer matches its box`, Math.abs(m.gw - m.gh) <= 1 && Math.abs(m.cw - m.gw) <= 2, m);
    if (w >= 1200) ok(`A7 ${w}: globe at its released 560 px`, m.gw === 558 || m.gw === 560, m);
    if (w === 1440) { await p.evaluate(() => { document.getElementById('moon-globe').style.maxWidth = '420px'; }); await p.waitForTimeout(500);
      const r = await p.evaluate(() => { const g = document.getElementById('mg-globe'); return [Math.round(g.getBoundingClientRect().width), Math.round(g.querySelector('canvas').getBoundingClientRect().width)]; });
      ok('A7 container change without a window resize: the existing renderer follows its box', r[0] === 420 && Math.abs(r[1] - r[0]) <= 2, r);
      await p.evaluate(() => { document.getElementById('moon-globe').style.maxWidth = ''; }); await p.waitForTimeout(400); }
    console.log(`  layout ${w}: globe ${m.gw} px, canvas ${m.cw} px, first tile at ${m.tiles} px`);
    if (w === 1440 || w === 390) {
      for (const [v, id] of [['lit', 'mg-lit'], ['lro', 'mg-lro'], ['radar', 'mg-minirf'], ['apollo11', 'mg-lroc']]) {
        await tile(p, v); await p.evaluate(() => scrollTo(0, 0)); const y0 = await p.evaluate(() => document.getElementById('mg-globe').getBoundingClientRect().top + scrollY);
        await p.click('#' + id); await p.waitForTimeout(900); const y1 = await p.evaluate(() => document.getElementById('mg-globe').getBoundingClientRect().top + scrollY);
        ok(`A7 ${w}: toggling ${id} shifts the globe ≤ 2 px`, Math.abs(y1 - y0) <= 2, [y0, y1]);
        await p.click('#' + id); await p.waitForTimeout(400); }
    }
    await ctx.close(); }

  await b.close();
  console.log(`\n${pass} passed, ${fail} failed${BREAK ? ' (BREAK=' + BREAK + ')' : ''}`); process.exit(fail ? 1 : 0);
})();
