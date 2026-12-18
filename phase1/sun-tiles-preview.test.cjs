/* Sun viewer (tiles host) preview: focused suite for docs/concepts/SUN-LAYOUT-ASSESSMENT.md rev 2.1 (A1-A11, K1-K12).
 * Real globe.gl 2.45.0 under SwiftShader, real Sun assets from the repo. The hub is a pinned fixture served by this file:
 * the Parker example (phase1/skycraft/catalogue), a skycraft read made by phase1/skycraft-fixture.mjs for 13 Nov 2026 05:07 UTC
 * (hourly 12-20 Nov 2026), and a sunface pointer whose picture is painted here (an orange disc, pngjs).
 * Run: NODE_PATH=... node phase1/sun-tiles-preview.test.cjs [base-url]   (static server on the repo, default 127.0.0.1:8899)
 * BREAK=<name> must FAIL: badge (badge from the requested mode), caveat (drawn mode's caveat moved into an inspector), pdread
 *   (#pd-read left with the charts), tiledate (the tile's date placed in the stage), noexpiry (globe changes ignored while another
 *   stage shows), noresize (renderer not resized on reveal), syncemit (me:sun-map before the module's words), noinitial (initial
 *   drawn() not read), split (one radio moved into an inspector), orphan (the radio fieldset moved out of #sg-opts),
 *   stalehref (full-page href not kept current), push (tiles add history entries), fetch (a tile starts the WISPR load);
 *   rev 2 (GPT preview R1/R2): focusdrop (WISPR Show drops focus to the body), nofocusrescue (focus lost from a hidden globe control
 *   not moved to the stage heading), nochartobs (a late chart failure not repainted).
 * ONLY=new runs only the rev 2 R1/R2 block. REVIEWED_HEAD=<commit> serves sun-tiles.js and wisprstill.js from that commit (the
 *   reviewed preview) so the new checks can be shown to fail there. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const crypto = require('crypto'); const cp = require('child_process');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', HUB = 'https://mother-earth.chadoberholzer.workers.dev', BREAK = process.env.BREAK || '';
const ROOT = path.join(__dirname, '..');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const { PNG } = require('/home/claude/spike/node_modules/pngjs');
const CAT = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-sun-2024-12-R1.json'));
const FX = JSON.parse(cp.execFileSync('node', ['--no-warnings', path.join(ROOT, 'phase1/skycraft-fixture.mjs'), '2026-11-13T05:07:00Z'], { encoding: 'utf8' }));
const SUNPNG = (() => { const W = 1024, p = new PNG({ width: W, height: W }); for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, d = Math.hypot(x - 512, y - 512) <= 480;
  p.data[i] = d ? 255 : 0; p.data[i + 1] = d ? 150 : 0; p.data[i + 2] = d ? 40 : 0; p.data[i + 3] = 255; } return PNG.sync.write(p); })();
const HOST = fs.readFileSync(path.join(ROOT, 'sun-tiles.js'), 'utf8'), HTML = fs.readFileSync(path.join(ROOT, 'sun.html'), 'utf8');
const MOD = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const BREAKS = {   // [file, from, to]
  badge: ['sun-tiles.js', "return g.committed === 'reference' ? 'on the globe'", "return g.requested === 'reference' ? 'on the globe'"],
  caveat: ['sun-tiles.js', "move(PD, $('st-pd'));", "move(PD, $('st-pd')); move(GL.querySelector(':scope > .cscale'), $('st-pd'));"],
  pdread: ['sun-tiles.js', "move($('pd-read'), st('drawing')); ", ''],
  tiledate: ['sun-tiles.js', "move(WS, st('still'));", "move(WS, st('still')); for (const s of ['globe', 'drawing', 'still']) st(s).prepend(el('p', { class: 'st-x' }, '')); D.addEventListener('click', () => { for (const x of D.querySelectorAll('.st-x')) x.textContent = $('st-meta').textContent; });"],
  noexpiry: ['sun-tiles.js', "D.addEventListener('me:sun-map', e => { if (dead) return;", "D.addEventListener('me:sun-map', e => { if (dead || T !== 'globe') return;"],
  noresize: ['sun-tiles.js', "if (W.ResizeObserver) new ResizeObserver", "if (false) new ResizeObserver"],
  syncemit: ['sunglobe.js', "const queue = () => { if (emitQ) return; emitQ = true; queueMicrotask(() => {", "const queue = () => { if (emitQ) return; emitQ = true; (f => f())(() => {"],
  noinitial: ['sun-tiles.js', '  G = sg();\n', '  G = null;\n'],
  split: ['sun-tiles.js', "move(PD, $('st-pd'));", "move(PD, $('st-pd')); move(D.querySelector('#sg-opts .sgmode label:nth-of-type(2)'), $('st-pd'));"],
  orphan: ['sun-tiles.js', "move(PD, $('st-pd'));", "move(PD, $('st-pd')); move(D.querySelector('#sg-opts .sgmode'), GL, $('sg-state'));"],
  stalehref: ['sun-tiles.js', "const updFull = () => { const a = $('st-full'); if (a)", "let fullOnce = 0; const updFull = () => { const a = $('st-full'); if (a && !fullOnce++)"],
  push: ['sun-tiles.js', "history.replaceState(history.state, '', location.pathname + location.search + '#' + v)", "history.pushState(history.state, '', location.pathname + location.search + '#' + v)"],
  fetch: ['sun-tiles.js', "if (how.focus) $('st-title').focus();", "if (how.focus) $('st-title').focus(); if (v === 'wispr' && W.WisprStill) W.WisprStill.load();"],
  focusdrop: ['wisprstill.js', " if (f) { const h = $('ws-h'); h.tabIndex = -1; h.focus(); }", ''],
  nofocusrescue: ['sun-tiles.js', "if ((!a || a === D.body || !vis(a)) && lastF", "if ((a && a !== D.body && !vis(a)) && lastF"],
  nochartobs: ['sun-tiles.js', "  new MutationObserver(() => { if (!dead) paint(); }).observe(PD, { attributes: true, attributeFilter: ['data-ready'] });\n", ''],
};
const SRC = { 'sun-tiles.js': HOST, 'sunglobe.js': MOD('sunglobe.js'), 'wisprstill.js': MOD('wisprstill.js') };
if (process.env.REVIEWED_HEAD) for (const f of ['sun-tiles.js', 'wisprstill.js']) SRC[f] = cp.execFileSync('git', ['-C', ROOT, 'show', process.env.REVIEWED_HEAD + ':' + f], { encoding: 'utf8' });
if (BREAK) { const b = BREAKS[BREAK]; if (!b || !SRC[b[0]].includes(b[1])) { console.log('FAIL  break did not apply: ' + BREAK); process.exit(1); } SRC[b[0]] = SRC[b[0]].replace(b[1], b[2]); }
const sri = s => 'sha384-' + crypto.createHash('sha384').update(s).digest('base64');
const htmlFor = js => HTML.replace(/s\.integrity='sha384-[^']+'/, `s.integrity='${sri(js)}'`);
let pass = 0, fail = 0; const ok = (n, c, got) => { if (c) pass++; else { fail++; console.log(`FAIL  ${n}${got !== undefined ? '\n      got: ' + JSON.stringify(got).slice(0, 500) : ''}`); if (BREAK && process.env.STOP_FIRST) { console.log(`\nBREAK=${BREAK} caught after ${pass} passes`); process.exit(1); } } };
for (const ev of ['uncaughtException', 'unhandledRejection']) process.on(ev, e => { console.log('FAIL  suite stopped on an error: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); process.exit(1); });
const MEAS = {};
const REF_CAVEAT = 'Reference composite — not the Sun now.', RECENT_CAVEAT = 'Recent Earth-facing picture.';

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mk = async (q = '', o = {}) => {
    const ctx = await b.newContext({ viewport: o.vp || { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const H = { 'access-control-allow-origin': '*' };
    await ctx.route(/fonts\.googleapis/, r => r.abort());
    await ctx.route('**/unpkg.com/globe.gl**', async r => { if (o.libFail !== undefined) { await new Promise(z => setTimeout(z, o.libFail)); return r.abort(); } r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }); });
    let page = null; const hub = { sun: o.sun === undefined ? 'fresh' : o.sun };
    await ctx.route(HUB + '/**', async r => { const u = new URL(r.request().url()).pathname;
      if (u === '/catalogue/skycraft/craft-sun-2024-12-R1') return o.failCat ? r.fulfill({ status: 500, headers: H, body: '' }) : r.fulfill({ status: 200, headers: H, contentType: 'application/json', body: CAT });
      if (u === '/snapshot/skycraft/meta') return r.fulfill({ status: 200, headers: H, contentType: 'application/json', body: FX.meta });
      if (u.startsWith('/snapshot/skycraft/')) return r.fulfill({ status: 200, headers: H, contentType: 'application/json', body: Buffer.from(FX.snapshot, 'base64') });
      if (u === '/snapshot/sunface/meta') { if (hub.sun === 'down') return r.fulfill({ status: 503, headers: H, body: '' });
        const now = Date.now(), age = hub.sun === 'expiring' ? (10800 - (o.expireIn || 12)) * 1000 : 1800000, iso = ms => new Date(ms).toISOString();
        const im = { id: 'FX1', file: 'sun.jpg', path: '/snapshot/sunface/FX1/sun.jpg', type: 'image/png', bytes: SUNPNG.length, sha256: 'x', w: 1024, h: 1024, observed_at: null, file_updated: iso(now - age), retrieved_at: iso(now - age + 60000) };
        return r.fulfill({ status: 200, headers: H, contentType: 'application/json', body: JSON.stringify({ schema: 1, layer: 'sunface', image: im, previous: null, last_checked: iso(now), last_attempt: null, age_limit_s: 10800, now: iso(now) }) }); }
      if (u === '/snapshot/sunface/FX1/sun.jpg') return r.fulfill({ status: 200, headers: H, contentType: 'image/png', body: SUNPNG });
      return r.fulfill({ status: 404, headers: H, body: '' }); });
    const js = o.js || SRC['sun-tiles.js'];
    await ctx.route(/\/sun\.html(\?|#|$)/, r => r.fulfill({ status: 200, contentType: 'text/html', body: o.html || htmlFor(js) }));
    await ctx.route('**/sun-tiles.js*', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: js }));
    await ctx.route('**/sunglobe.js*', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: SRC['sunglobe.js'] }));
    await ctx.route('**/wisprstill.js*', async r => { if (o.wisprDelay) await new Promise(z => setTimeout(z, o.wisprDelay)); r.fulfill({ status: 200, contentType: 'application/javascript', body: SRC['wisprstill.js'] }); });
    if (o.css) await ctx.route('**/sun-tiles.css*', o.css);
    if (o.hold) await ctx.route(o.hold.re, async r => { await o.hold.gate; o.hold.fail ? r.fulfill({ status: 500, body: '' }) : r.continue(); });
    for (const f of o.fail || []) await ctx.route(f, r => r.fulfill({ status: 500, body: '' }));
    if (o.sky) await ctx.route(/\/index\.html$/, r => r.fulfill({ status: 200, contentType: 'text/html', body: `<!doctype html><title>Sky stub</title><a id="go" href="sun.html?t=${o.sky}">Explore the Sun</a>` }));
    if (o.init) await ctx.addInitScript(o.init);
    const p = await ctx.newPage(); page = p; const errs = [], reqs = [];
    if (o.noWebGL) await p.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; });
    await p.addInitScript(() => { window.__ev = []; document.addEventListener('me:sun-map', e => { const s = document.getElementById('sg-state'); window.__ev.push({ d: e.detail, state: s ? s.textContent : null }); }); });
    p.on('pageerror', e => errs.push(String(e))); p.on('request', rq => { if (!/fonts\.googleapis/.test(rq.url())) reqs.push(rq.url()); });
    if (o.sky) { await p.goto(BASE + '/index.html'); await p.evaluate(() => sessionStorage.setItem('me.sky.out', '1')); await p.click('#go'); }
    else await p.goto(BASE + '/sun.html' + q, { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => window.ME && ME.craftState && ME.craftState().status === 'ready', null, { timeout: 15000 }).catch(() => {});
    if (!o.noWait) await p.waitForFunction(() => { const g = document.getElementById('sg-globe'); return g && (g.dataset.map === 'reference' || g.dataset.map === 'plain' && window.SunGlobe && SunGlobe.refState() !== 'loading') || (window.SunGlobe && SunGlobe.drawn && !SunGlobe.drawn().available); }, null, { timeout: 30000 }).catch(() => {});
    await p.waitForTimeout(500);
    return { ctx, p, errs, reqs, hub };
  };
  const T = p => p.evaluate(() => window.__stTiles ? window.__stTiles.state() : null);
  const tile = (p, v) => p.click(`.st-tile[data-v="${v}"]`);
  const vis = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); return !!e && !e.closest('[hidden]') && e.getClientRects().length > 0; }, sel);
  const txt = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); return e ? e.textContent.trim() : null; }, sel);
  const badgeOf = (p, v) => p.evaluate(v => { const b = document.querySelector(`.st-tile[data-v="${v}"] .st-g`); return b && !b.hidden ? b.textContent : ''; }, v);
  const stage = p => p.evaluate(() => { const s = [...document.querySelectorAll('.st-stage')].find(x => !x.hidden); return s ? s.dataset.s : null; });
  const caveatVisible = (p, lead) => p.evaluate(l => [...document.querySelectorAll('#sun-globe > .cscale')].some(c => c.textContent.includes(l) && !c.closest('[hidden]') && c.closest('.st-stage') && c.getClientRects().length > 0), lead);
  const stageText = p => p.evaluate(() => { const s = [...document.querySelectorAll('.st-stage')].find(x => !x.hidden); return s ? s.innerText : ''; });
  const hist = p => p.evaluate(() => ({ len: history.length, url: location.pathname.split('/').pop() + location.search + location.hash }));
  const waitMap = (p, re) => p.waitForFunction(r => new RegExp(r).test(document.getElementById('sg-globe').dataset.map || ''), re.source, { timeout: 30000 }).catch(() => {});
  const ids = p => p.evaluate(() => { const c = {}; for (const e of document.querySelectorAll('[id]')) c[e.id] = (c[e.id] || 0) + 1; return c; });

  // ---- rev 2 (GPT preview review): R1 focus when an acted-on control disappears; R2 a late chart failure repaints its badge
  const act = p => p.evaluate(() => { const a = document.activeElement; return a ? (a.id || a.tagName) : null; });
  for (const key of ['Enter', ' ']) {
    const o = await mk('#wispr'); await o.p.focus('#ws-show'); await o.p.keyboard.press(key); await o.p.waitForTimeout(50);
    const during = await act(o.p);
    await o.p.waitForFunction(() => WisprStill.state() === 'shown', null, { timeout: 15000 }).catch(() => {});
    ok(`R1 WISPR Show by ${key === ' ' ? 'Space' : 'Enter'}: focus on the visible still heading while loading`, during === 'ws-h', during);
    ok(`R1 WISPR Show by ${key === ' ' ? 'Space' : 'Enter'}: focus still there after success; image shown`, await act(o.p) === 'ws-h' && await o.p.evaluate(() => WisprStill.state()) === 'shown', await act(o.p));
    await o.ctx.close(); }
  { const o = await mk('#wispr', { fail: [/wispr-inner-20241224T115047\.webp/] }); await o.p.focus('#ws-show'); await o.p.keyboard.press('Enter');
    await o.p.waitForFunction(() => WisprStill.state() === 'failed', null, { timeout: 20000 }).catch(() => {});
    ok('R1 WISPR Show then failure: focus on the visible still heading, not the body', await act(o.p) === 'ws-h', await act(o.p)); await o.ctx.close(); }
  { let open; const gate = new Promise(z => { open = z; });
    const o = await mk('#wispr', { hold: { re: /wispr-inner-20241224T115047\.webp/, gate } }); await o.p.focus('#ws-show'); await o.p.keyboard.press('Enter'); await o.p.waitForTimeout(100);
    await tile(o.p, 'reference'); const f0 = await act(o.p); open();
    await o.p.waitForFunction(() => WisprStill.state() === 'shown', null, { timeout: 15000 }).catch(() => {}); await o.p.waitForTimeout(200);
    ok('R1 still finishing while another stage is selected: focus stays where the reader put it', f0 === 'st-title' && await act(o.p) === 'st-title' && (await T(o.p)).S === 'reference', [f0, await act(o.p)]); await o.ctx.close(); }
  { const o = await mk('', { libFail: 3000, noWait: true }); await o.p.waitForFunction(() => !!window.__stTiles, null, { timeout: 10000 }).catch(() => {});
    await o.p.focus('input[name="sg-mode"][value="recent"]'); const f0 = await act(o.p);
    await o.p.waitForFunction(() => !SunGlobe.drawn().available, null, { timeout: 20000 }).catch(() => {}); await o.p.waitForTimeout(200);
    ok('R1 focused globe control hidden by a late globe failure: focus moves to the visible globe heading', f0 !== null && await act(o.p) === 'sg-h', [f0, await act(o.p)]); await o.ctx.close(); }
  // Browsers that blur a control as it is hidden (focus fix-up) leave focus on the body; this Chromium keeps it on the hidden
  // control, so the blur is emulated by a listener that runs before the host's when the globe reports failure.
  { const init = () => document.addEventListener('me:sun-map', () => { const a = document.activeElement;
      if (window.SunGlobe && !SunGlobe.drawn().available && a && a !== document.body && !(a.offsetWidth || a.offsetHeight || a.getClientRects().length)) { window.__blurred = a.name || a.id; a.blur(); } });
    const o = await mk('', { libFail: 3000, noWait: true, init }); await o.p.waitForFunction(() => !!window.__stTiles, null, { timeout: 10000 }).catch(() => {});
    await o.p.focus('input[name="sg-mode"][value="recent"]');
    await o.p.waitForFunction(() => !SunGlobe.drawn().available, null, { timeout: 20000 }).catch(() => {}); await o.p.waitForTimeout(200);
    const bl = await o.p.evaluate(() => window.__blurred || null);
    ok('R1 same, where the browser blurs the hidden control to the body (emulated): focus moves to the globe heading', bl === 'sg-mode' && await act(o.p) === 'sg-h', [bl, await act(o.p)]); await o.ctx.close(); }
  { const o = await mk('', { libFail: 3000, noWait: true }); await o.p.waitForFunction(() => !!window.__stTiles, null, { timeout: 10000 }).catch(() => {});
    await tile(o.p, 'parker'); await o.p.waitForFunction(() => !SunGlobe.drawn().available, null, { timeout: 20000 }).catch(() => {}); await o.p.waitForTimeout(200);
    ok('R1 late globe failure while another stage is selected: focus not moved', await act(o.p) === 'st-title', await act(o.p)); await o.ctx.close(); }
  for (const [where, q, sel] of [['Measured already selected', '#measured', 'measured'], ['another stage selected', '#reference', 'reference']]) {
    let open; const gate = new Promise(z => { open = z; });
    const o = await mk(q, { hold: { re: /parker-coho-2024-12-22_27\.json/, gate, fail: true } });
    await o.p.waitForTimeout(1500);   // host, drawing and Reference globe settled; the chart file still held
    const b0 = await badgeOf(o.p, 'measured'), f0 = await act(o.p), marker0 = await o.p.evaluate(() => !!document.querySelector('#craft-svg .cm'));
    open(); await o.p.waitForFunction(() => document.getElementById('parker-data').dataset.ready === 'failed', null, { timeout: 15000 }).catch(() => {}); await o.p.waitForTimeout(200);
    ok(`R2 late chart failure (${where}): module words "Measurements unavailable"`, await txt(o.p, '#pd-state') === 'Measurements unavailable');
    ok(`R2 late chart failure (${where}): the measured badge becomes "unavailable" with no click`, b0 === '' && await badgeOf(o.p, 'measured') === 'unavailable', [b0, await badgeOf(o.p, 'measured')]);
    ok(`R2 late chart failure (${where}): selection, focus and drawing unchanged`, (await T(o.p)).S === sel && await act(o.p) === f0 && marker0 && await o.p.evaluate(() => !!document.querySelector('#craft-svg .cm')), [(await T(o.p)).S, f0, await act(o.p)]);
    await o.ctx.close(); }
  if (process.env.ONLY === 'new') { console.log(`\n${pass} passed, ${fail} failed${BREAK ? ' (BREAK=' + BREAK + ')' : ''}${process.env.REVIEWED_HEAD ? ' (REVIEWED_HEAD=' + process.env.REVIEWED_HEAD + ')' : ''} [rev 2 R1/R2 block only]`); await b.close(); process.exit(fail ? 1 : 0); }

  // ---- T0 start, A1 preservation
  { const full = await mk('?design=full'), host = await mk();
    const fi = await ids(full.p), hi = await ids(host.p);
    ok('T0 host started', (await T(host.p) || {}).S === 'reference', await T(host.p));
    ok('T0 full page has no host and no deferral', !(await full.p.evaluate(() => document.body.classList.contains('st-on') || !!window.ME_WISPR_DEFER)) && !full.reqs.some(u => /sun-tiles/.test(u)));
    ok('A1 every released id present exactly once with the host', Object.keys(fi).every(k => hi[k] === 1), Object.keys(fi).filter(k => hi[k] !== 1));
    ok('A1 no duplicate ids with the host', Object.values(hi).every(n => n === 1));
    const whole = await host.p.evaluate(() => ({ g: !!document.querySelector('.st-stage[data-s=globe] > #sun-globe'), d: !!document.querySelector('.st-stage[data-s=drawing] > #craft-view'),
      w: !!document.querySelector('.st-stage[data-s=still] > #wispr-still'), pd: ['pd-state', 'pd-read'].every(i => document.getElementById(i).parentNode.dataset.s === 'drawing'),
      pdnote: !!document.querySelector('.st-stage[data-s=drawing] > .cscale'), charts: !!document.querySelector('#st-pd > #parker-data > #pd-charts'),
      opts: !!document.querySelector('#sun-globe > #sg-opts > .sgmode') && !!document.querySelector('#sg-opts > #sg-craftrow > #sg-key') && document.querySelectorAll('#sg-opts .sgmode input[name=sg-mode]').length === 2 && [...document.querySelectorAll('input[name=sg-mode]')].every(r => !r.closest('[hidden]') && r.getClientRects().length > 0), ctl: !!document.querySelector('#sun-globe > #sg-ctl'),
      cav: document.querySelectorAll('#sun-globe > .cscale').length, mission: !document.getElementById('craft-missions').closest('.st-shell') && !document.getElementById('craft-sources').closest('.st-shell') }));
    ok('A1 stages are the released sections moved whole (globe, drawing + #pd-state/#pd-read/measurement caveat, still; charts in the inspector; Mission and Sources outside)', Object.values(whole).every(v => v === true || v === 2), whole);
    const T1 = await full.p.evaluate(() => [...document.querySelectorAll('#sun-globe .cscale, #wispr-still .cscale, #parker-data .cscale, #craft-sources')].map(e => e.textContent));
    const T2 = await host.p.evaluate(() => [...document.querySelectorAll('#sun-globe .cscale, #wispr-still .cscale, .st-stage[data-s=drawing] > .cscale, #craft-sources')].map(e => e.textContent));
    ok('A1 science text identical between the full page and the viewer', JSON.stringify(T1) === JSON.stringify(T2));
    ok('T0 no page errors (full, viewer)', !full.errs.length && !host.errs.length, [full.errs, host.errs]);
    const fs0 = await full.p.evaluate(() => [...document.querySelectorAll('#craft-main > *')].map(e => e.id || e.className));
    MEAS.fullOrder = fs0; await full.ctx.close();
    // A2: navigation actions cause no requests and no scene change
    const before = host.reqs.length, g0 = JSON.stringify(await host.p.evaluate(() => SunGlobe.drawn())), c0 = await host.p.evaluate(() => JSON.stringify(ME.craftState())), w0 = await host.p.evaluate(() => WisprStill.state()), h0 = await hist(host.p);
    for (const v of ['recent', 'spacecraft', 'parker', 'measured', 'wispr', 'reference']) { await tile(host.p, v); await host.p.waitForTimeout(150); }
    for (const h of ['#parker', '#wispr-still', '#parker-data', '#sun-globe', '#nonsense', '#craft-controls']) { await host.p.evaluate(h => { location.hash = h; }, h); await host.p.waitForTimeout(150); }
    await host.p.click('#st-ms'); await host.p.waitForTimeout(150);
    const fresh = host.reqs.slice(before);
    ok('A2 tiles, fragments, hashchange and Mission/Sources jump: zero requests', fresh.length === 0, fresh);
    ok('A2 ... and no change to G, C or W', JSON.stringify(await host.p.evaluate(() => SunGlobe.drawn())) === g0 && await host.p.evaluate(() => JSON.stringify(ME.craftState())) === c0 && await host.p.evaluate(() => WisprStill.state()) === w0 && w0 === 'not-requested');
    ok('A3 tile moves add no history entries (hand-typed fragments may)', (await hist(host.p)).len - h0.len <= 6, [h0, await hist(host.p)]);
    await host.ctx.close(); }

  // ---- A3 routing
  { const r = await mk();
    const h0 = (await hist(r.p)).len;
    for (const [v, s] of [['recent', 'globe'], ['parker', 'drawing'], ['measured', 'drawing'], ['wispr', 'still'], ['spacecraft', 'globe'], ['reference', 'globe']]) {
      await tile(r.p, v); const t = await T(r.p);
      ok(`A4(d) tile ${v}: its own date line is not placed in the stage`, !(await stageText(r.p)).includes(await txt(r.p, '#st-meta')), await txt(r.p, '#st-meta'));
      ok(`A3 tile ${v}: S=${v}, stage ${s}, URL #${v}, focus on the title`, t.S === v && await stage(r.p) === s && (await hist(r.p)).url.endsWith('#' + v) && await r.p.evaluate(() => document.activeElement.id) === 'st-title', [t, await hist(r.p)]); }
    ok('A3 six tile moves: history.length unchanged', (await hist(r.p)).len === h0);
    await r.ctx.close();
    for (const [h, v, extra] of [['#parker', 'parker'], ['#measured', 'measured'], ['#wispr', 'wispr'], ['#recent', 'recent'], ['#craft-view', 'parker'], ['#parker-data', 'measured'], ['#wispr-still', 'wispr'], ['#sun-globe', 'reference'], ['#zzz', 'reference'], ['#craft-controls', 'parker', 'range']]) {
      const o = await mk('?t=2024-12-23T06:10:00Z&x=1' + h); const t = await T(o.p);
      ok(`A3 opening ${h} selects ${v}, keeps ?t and x, never loads`, t && t.S === v && /\?t=2024-12-23T06:10:00Z&x=1/.test((await hist(o.p)).url) && await o.p.evaluate(() => WisprStill.state()) === 'not-requested', [t, await hist(o.p)]);
      if (extra) ok('A3 #craft-controls focuses the slider', await o.p.evaluate(() => document.activeElement.id) === 'craft-range');
      await o.ctx.close(); }
    const a = await mk('#all'); ok('A3 #all opens the full page (design=full)', /design=full/.test(a.p.url()) && !(await a.p.evaluate(() => document.body.classList.contains('st-on'))), a.p.url()); await a.ctx.close(); }

  // ---- K1, K1b, K1c (R1)
  { const o = await mk();
    await tile(o.p, 'recent');
    ok('K1 Reference drawn, Recent selected: globe still Reference', (await o.p.evaluate(() => SunGlobe.drawn())).committed === 'reference');
    ok('K1 status and 2012 times visible with the globe', await txt(o.p, '#sg-state') === 'Reference composite — not the Sun now' && /Observed 1 June 2012/.test(await txt(o.p, '#sg-times')) && await vis(o.p, '#sg-times'));
    ok('K1 Reference caveat visible in the globe stage', await caveatVisible(o.p, REF_CAVEAT));
    ok('K1 Recent inspector says what is on the globe and points to the radios', /On the globe now: the reference picture/.test(await txt(o.p, '#st-now')) && /Picture on the globe/.test(await txt(o.p, '#st-ptr')), await txt(o.p, '#st-now'));
    ok('K1 badges: reference on the globe, recent none', await badgeOf(o.p, 'reference') === 'on the globe' && await badgeOf(o.p, 'recent') === '');
    // K1b
    await o.p.check('input[name="sg-mode"][value="recent"]'); await waitMap(o.p, /^recent:/);
    await tile(o.p, 'reference');
    ok('K1b Recent drawn, Reference selected: file time and age shown', /File updated at/.test(await txt(o.p, '#sg-times')) && await vis(o.p, '#sg-times'), await txt(o.p, '#sg-times'));
    ok('K1b Recent caveat visible in the globe stage', await caveatVisible(o.p, RECENT_CAVEAT));
    ok('K1b Reference inspector says the recent picture is on the globe; S unchanged', /On the globe now: the recent picture/.test(await txt(o.p, '#st-now')) && (await T(o.p)).S === 'reference');
    ok('K1b badges: recent on the globe, reference none', await badgeOf(o.p, 'recent') === 'on the globe' && await badgeOf(o.p, 'reference') === '');
    // K1c
    await o.p.check('input[name="sg-mode"][value="reference"]'); await waitMap(o.p, /^reference$/);
    await tile(o.p, 'spacecraft');
    ok('K1c spacecraft row shown by the module (reference ready)', await vis(o.p, '#sg-craftrow'));
    await o.p.check('#sg-craft'); await o.p.waitForTimeout(300);
    ok('K1c colouring on: key visible inside #sg-craftrow, snapshot craft true, badge on', await vis(o.p, '#sg-craftrow #sg-key') && (await o.p.evaluate(() => SunGlobe.drawn())).craft === true && await badgeOf(o.p, 'spacecraft') === 'on' && /coloured by spacecraft/.test(await txt(o.p, '#st-now')));
    await o.p.uncheck('#sg-craft'); await o.p.waitForTimeout(300);
    ok('K1c colouring off: key hidden, snapshot craft false', !(await vis(o.p, '#sg-key')) && (await o.p.evaluate(() => SunGlobe.drawn())).craft === false && await badgeOf(o.p, 'spacecraft') === '');
    ok('K1c Reference caveat visible throughout', await caveatVisible(o.p, REF_CAVEAT));
    // K2
    await o.p.check('input[name="sg-mode"][value="recent"]'); await waitMap(o.p, /^recent:/); await tile(o.p, 'wispr');
    const st0 = await stageText(o.p);
    ok('K2 still stage before Show: no 2012 or 2026 date', await stage(o.p) === 'still' && !/2012|2026/.test(st0), st0.slice(0, 300));
    await o.p.click('#ws-show'); await o.p.waitForFunction(() => WisprStill.state() === 'shown', null, { timeout: 15000 }).catch(() => {});
    const st = await stageText(o.p);
    ok('K2 still stage shown: its own date only, no 2012 or 2026 date', /24 Dec 2024/.test(st) && !/2012|2026/.test(st), st.slice(0, 300));
    ok('K2 Recent badge says on the globe while the still shows', await badgeOf(o.p, 'recent') === 'on the globe');
    // A4(g): every me:sun-map event was coherent with the module's own words
    const ev = await o.p.evaluate(() => window.__ev);
    const bad = ev.filter(e => (e.d.committed === 'reference' && e.state !== 'Reference composite — not the Sun now') || (e.d.committed.startsWith('recent:') && !/^The Sun · drag/.test(e.state)) || (!e.d.available && e.state !== 'Sun globe unavailable'));
    ok('A4(g) every me:sun-map arrived after the module wrote its words', ev.length > 0 && bad.length === 0, bad.slice(0, 3));
    ok('A4 no duplicate consecutive events (deduplicated)', ev.every((e, i) => !i || JSON.stringify(e.d) !== JSON.stringify(ev[i - 1].d)));
    ok('A4 no page errors', !o.errs.length, o.errs); await o.ctx.close(); }

  // ---- K1d (late reference commit while Recent is selected) and K8 (released cancel)
  { let open; const gate = new Promise(z => { open = z; });
    const o = await mk('', { hold: { re: /sun-ref-2012-06-01-euv\.jpg/, gate }, noWait: true });
    await o.p.waitForFunction(() => window.SunGlobe && SunGlobe.drawn && SunGlobe.drawn().reference === 'loading', null, { timeout: 20000 }).catch(() => {});
    await tile(o.p, 'recent');
    ok('K1d while loading: "Loading the reference picture…", reference badge loading', await txt(o.p, '#sg-state') === 'Loading the reference picture…' && await badgeOf(o.p, 'reference') === 'loading', [await txt(o.p, '#sg-state'), await badgeOf(o.p, 'reference')]);
    ok('K1d caveats visible while loading', await caveatVisible(o.p, REF_CAVEAT) && await caveatVisible(o.p, RECENT_CAVEAT));
    open(); await waitMap(o.p, /^reference$/); await o.p.waitForTimeout(400);
    ok('K1d late commit: S stays Recent; status updated; badge on the globe', (await T(o.p)).S === 'recent' && await txt(o.p, '#sg-state') === 'Reference composite — not the Sun now' && await badgeOf(o.p, 'reference') === 'on the globe');
    ok('K1d one polite announcement of the commit', /the reference picture/.test(await txt(o.p, '#st-live')), await txt(o.p, '#st-live'));
    const ev = await o.p.evaluate(() => window.__ev);
    ok('A4(g) K1d events coherent (no "reference" commit while the words still say loading)', ev.every(e => e.d.committed !== 'reference' || e.state === 'Reference composite — not the Sun now'), ev.map(e => [e.d.committed, e.state]));
    await o.ctx.close();
    let open2; const gate2 = new Promise(z => { open2 = z; });
    const k = await mk('', { hold: { re: /sun-ref-2012-06-01-euv\.jpg/, gate: gate2 }, noWait: true });
    await k.p.waitForFunction(() => window.SunGlobe && SunGlobe.drawn && SunGlobe.drawn().reference === 'loading', null, { timeout: 20000 }).catch(() => {});
    await k.p.check('input[name="sg-mode"][value="recent"]'); await waitMap(k.p, /^recent:/);
    ok('K8 Recent chosen during the load: recent drawn, words for recent', /^The Sun · drag/.test(await txt(k.p, '#sg-state')));
    await k.p.check('input[name="sg-mode"][value="reference"]'); await k.p.waitForTimeout(300);
    ok('K8 Reference chosen again: loading, no stale picture', await txt(k.p, '#sg-state') === 'Loading the reference picture…' && (await k.p.evaluate(() => SunGlobe.drawn())).committed !== 'reference');
    open2(); await waitMap(k.p, /^reference$/);
    ok('K8 the new load commits; words truthful', await txt(k.p, '#sg-state') === 'Reference composite — not the Sun now');
    await k.ctx.close(); }

  // ---- K3 expiry while another stage shows
  { const o = await mk('', { sun: 'expiring', expireIn: 14 });
    await o.p.check('input[name="sg-mode"][value="recent"]'); await waitMap(o.p, /^recent:/);
    await tile(o.p, 'parker');
    ok('K3 before expiry: recent on the globe', await badgeOf(o.p, 'recent') === 'on the globe');
    await o.p.waitForFunction(() => SunGlobe.drawn().recent === 'expired', null, { timeout: 30000 }).catch(() => {});
    ok('K3 expiry while the drawing shows: recent badge "expired"', await badgeOf(o.p, 'recent') === 'expired', await badgeOf(o.p, 'recent'));
    await tile(o.p, 'recent');
    ok('K3 back on the globe: "No recent picture" and its note already written; texture freed', await txt(o.p, '#sg-state') === 'No recent picture' && /more than 3 hours ago/.test(await txt(o.p, '#sg-times')) && !(await o.p.evaluate(() => SunGlobe.recentTexLive())));
    await o.ctx.close(); }

  // ---- K4 globe hidden at start; A7/A9 sizes
  for (const [vp, want] of [[{ width: 1440, height: 900 }, 560], [{ width: 390, height: 844 }, 320]]) {
    const o = await mk('#parker', { vp });
    await tile(o.p, 'reference'); const t0 = Date.now();
    await o.p.waitForFunction(() => { const c = document.querySelector('#sg-globe canvas'), e = document.getElementById('sg-globe'); return c && c.clientWidth === e.clientWidth && e.clientWidth > 0; }, null, { timeout: 3000 }).catch(() => {});
    (MEAS.k4 = MEAS.k4 || {})[vp.width] = Date.now() - t0;
    const sz = await o.p.evaluate(() => { const c = document.querySelector('#sg-globe canvas'), e = document.getElementById('sg-globe'), r = e.getBoundingClientRect(); return { box: [Math.round(r.width), Math.round(r.height)], inner: e.clientWidth, canvas: c ? [c.clientWidth, c.clientHeight] : null }; });
    ok(`K4 globe hidden at start (${vp.width}px), revealed: box ${want} and the renderer fills it`, sz.canvas && sz.box[0] === want && sz.canvas[0] === sz.inner && sz.canvas[1] === sz.inner, sz);
    await o.p.click('#sg-east'); await o.p.waitForTimeout(200);
    ok(`K4 (${vp.width}px) buttons work after reveal; reference committed`, (await o.p.evaluate(() => SunGlobe.drawn())).committed === 'reference' && /Carrington longitude/.test(await txt(o.p, '#sg-read')));
    await o.ctx.close(); }

  // ---- K5 slider, measured, arc, history; A9 hidden redraw
  { const o = await mk(); const h0 = (await hist(o.p)).len;
    await tile(o.p, 'parker');
    await o.p.evaluate(() => { const r = document.getElementById('craft-range'); r.value = String(ME.craftState().i - 179); r.dispatchEvent(new Event('input', { bubbles: true })); });
    await o.p.waitForTimeout(300);
    const u = (await hist(o.p)).url;
    ok('K5 slider moved to 23 Dec 06:10: ?t rewritten', /t=2024-12-23T06%3A10%3A00Z|t=2024-12-23T06:10:00Z/.test(u), u);
    for (const v of ['measured', 'parker']) { await tile(o.p, v);
      ok(`K5 (${v}) #pd-read and the measurement caveat under the drawing name 06:00–07:00`, await vis(o.p, '.st-stage[data-s=drawing] > #pd-read') && /06:00 to 07:00/.test(await txt(o.p, '#pd-read')) && await vis(o.p, '.st-stage[data-s=drawing] > .cscale'), await txt(o.p, '#pd-read'));
      ok(`K5 (${v}) arc drawn on the orbit`, await o.p.evaluate(() => !!document.querySelector('#craft-svg .parc'))); }
    ok('K5 measured: charts visible in the inspector', (await tile(o.p, 'measured'), await vis(o.p, '#pd-charts .pdchart')));
    ok('K5 history.length unchanged; ?t kept through tile moves', (await hist(o.p)).len === h0 && /t=2024-12-23T06/.test((await hist(o.p)).url));
    await tile(o.p, 'reference'); await tile(o.p, 'parker');
    const dr = await o.p.evaluate(() => ({ n: document.querySelectorAll('#craft-svg *').length, w: Math.round(document.getElementById('craft-svg').getBoundingClientRect().width), marker: !!document.querySelector('#craft-svg .cm') }));
    ok('A9 drawing redrawn after hide and show', dr.n > 5 && dr.w > 300 && dr.marker, dr);
    await tile(o.p, 'reference'); await o.p.waitForFunction(() => { const c = document.querySelector('#sg-globe canvas'), e = document.getElementById('sg-globe'); return c && c.clientWidth === e.clientWidth; }, null, { timeout: 3000 }).catch(() => {});
    ok('A9 globe renderer fills its 560 px box after hide and show', await o.p.evaluate(() => { const e = document.getElementById('sg-globe'); return e.getBoundingClientRect().width === 560 && document.querySelector('#sg-globe canvas').clientWidth === e.clientWidth; }));
    ok('K5 no page errors', !o.errs.length, o.errs); await o.ctx.close(); }

  // ---- K6 Sky, unsupported time, Back to Earth
  { const o = await mk('', { sky: '2026-01-01T00%3A00%3A00Z' }); await o.p.waitForTimeout(500);
    const h0 = (await hist(o.p)).len;
    await tile(o.p, 'parker');
    ok('K6 unsupported time: "Position unavailable for this time" with "View a dated example"', await txt(o.p, '#craft-state') === 'Position unavailable for this time.' && await vis(o.p, '#craft-example'));
    for (const v of ['measured', 'wispr', 'reference']) await tile(o.p, v);
    await o.p.click('#craft-back'); await o.p.waitForURL(/index\.html/, { timeout: 8000 }).catch(() => {});
    ok('K6 Back to Earth lands on the Sky; history.length unchanged by the tiles', /index\.html$/.test(o.p.url()) && await o.p.evaluate(() => history.length) === h0, [o.p.url(), h0]);
    await o.ctx.close(); }

  // ---- K7 predicted sample inside the pinned fixture
  { const o = await mk('?t=2026-11-13T00:00:00Z#measured'), before = o.reqs.length;
    ok('K7 drawing "Predicted position"; charts not attached; no arc', /^Predicted position — 13 Nov 2026, 00:00 UTC/.test(await txt(o.p, '#craft-state')) && /not attached/.test(await txt(o.p, '#pd-read')) && !(await o.p.evaluate(() => !!document.querySelector('#craft-svg .parc'))) && (await T(o.p)).S === 'measured', await txt(o.p, '#craft-state'));
    ok('K7 parker badge "predicted"', await badgeOf(o.p, 'parker') === 'predicted');
    await o.p.evaluate(() => { location.hash = '#parker'; }); await o.p.waitForTimeout(200);
    ok('K7 fragment change: 0 requests', o.reqs.length === before);
    await o.ctx.close(); }

  // ---- K9 globe failure, early and late (R2, D9)
  for (const [name, opt] of [['a: no WebGL, before the host starts', { noWebGL: true }], ['b: library fails after the host started, Recent selected', { libFail: 2500, noWait: true }]]) {
    const o = await mk('', opt);
    if (opt.libFail) { await tile(o.p, 'recent'); await o.p.waitForFunction(() => !SunGlobe.drawn().available, null, { timeout: 20000 }).catch(() => {}); await o.p.waitForTimeout(300); }
    const v = await o.p.evaluate(() => { const vis = i => { const e = document.getElementById(i); return !!e && !e.closest('[hidden]') && e.getClientRects().length > 0; };
      return { opts: vis('sg-opts'), radios: [...document.querySelectorAll('input[name=sg-mode]')].some(r => r.closest('[hidden]') === null && r.getClientRects().length > 0), craft: vis('sg-craftrow'), ctl: vis('sg-ctl'), read: vis('sg-read'), times: vis('sg-times'), why: vis('sg-why'), whyText: document.getElementById('sg-why').textContent }; });
    ok(`K9${name}: controls hidden together by the module, reason visible`, !v.opts && !v.radios && !v.craft && !v.ctl && !v.read && !v.times && v.why && /does not need it/.test(v.whyText), v);
    ok(`K9${name}: viewer runs; globe tiles "unavailable"`, (await T(o.p)) && await badgeOf(o.p, 'reference') === 'unavailable' && await badgeOf(o.p, 'recent') === 'unavailable' && await badgeOf(o.p, 'spacecraft') === 'unavailable', [await badgeOf(o.p, 'reference'), await T(o.p)]);
    ok(`K9${name}: inspector line says the globe is unavailable`, /globe is unavailable/.test(await txt(o.p, '#st-now')) || (await T(o.p)).S === 'reference' && (await tile(o.p, 'reference'), /globe is unavailable/.test(await txt(o.p, '#st-now'))));
    await tile(o.p, 'parker');
    ok(`K9${name}: drawing still works`, await vis(o.p, '#craft-range') && /Historical snapshot/.test(await txt(o.p, '#craft-state')));
    await tile(o.p, 'wispr'); await o.p.click('#ws-show'); await o.p.waitForFunction(() => WisprStill.state() === 'shown', null, { timeout: 15000 }).catch(() => {});
    ok(`K9${name}: WISPR still works`, await o.p.evaluate(() => WisprStill.state()) === 'shown');
    const foc = await o.p.evaluate(() => [...document.querySelectorAll('input,button,a,[tabindex]')].filter(e => e.closest('[hidden]') && document.activeElement === e).length);
    ok(`K9${name}: nothing hidden holds focus`, foc === 0);
    await o.ctx.close(); }

  // ---- K10 WISPR Show (D4(a))
  { const o = await mk('#wispr'), r0 = o.reqs.filter(u => /wispr/.test(u) && !/wisprstill\.js/.test(u)).length;
    await o.p.waitForTimeout(800);
    ok('K10 before Show: 0 WISPR requests; "Not loaded." never "loading…"', r0 === 0 && o.reqs.filter(u => /assets\/sun\/wispr/.test(u)).length === 0 && /^Not loaded/.test(await txt(o.p, '#ws-state')) && await o.p.evaluate(() => WisprStill.state()) === 'not-requested', [await txt(o.p, '#ws-state')]);
    ok('K10 the Show button is in the still stage', await vis(o.p, '.st-stage[data-s=still] #ws-show'));
    await o.p.click('#ws-show'); await o.p.evaluate(() => WisprStill.load());
    await tile(o.p, 'reference');
    await o.p.waitForFunction(() => WisprStill.state() === 'shown', null, { timeout: 15000 }).catch(() => {});
    ok('K10 exactly two requests (JSON, WebP); a second Show is a no-op', o.reqs.filter(u => /assets\/sun\/wispr/.test(u)).length === 2, o.reqs.filter(u => /wispr/.test(u)));
    ok('K10 late decode while the globe shows: badge "shown"; S unchanged', await badgeOf(o.p, 'wispr') === 'shown' && (await T(o.p)).S === 'reference');
    await tile(o.p, 'wispr');
    ok('K10 the still is shown with its date', await vis(o.p, '#ws-img') && /24 Dec 2024, 11:50:47 UTC/.test(await txt(o.p, '#ws-state')));
    await o.ctx.close();
    const f = await mk('#wispr', { fail: [/wispr-inner-20241224T115047\.webp/] });
    await f.p.click('#ws-show'); await f.p.waitForFunction(() => WisprStill.state() === 'failed', null, { timeout: 20000 }).catch(() => {});
    ok('K10 failure: "Image unavailable"; no Show offered again; badge unavailable', await txt(f.p, '#ws-state') === 'Image unavailable' && !(await f.p.$('#ws-show')) && await badgeOf(f.p, 'wispr') === 'unavailable');
    await f.p.evaluate(() => WisprStill.load()); await f.p.waitForTimeout(300);
    ok('K10 no retry after failure (terminal per page)', await f.p.evaluate(() => WisprStill.state()) === 'failed');
    await f.ctx.close();
    const full = await mk('?design=full');
    ok('K10 full page: no Show button, released "loading…"', !(await full.p.$('#ws-show')) && await txt(full.p, '#ws-state') === 'loading…');
    await full.p.evaluate(() => document.getElementById('wispr-still').scrollIntoView()); await full.p.waitForFunction(() => WisprStill.state() === 'shown', null, { timeout: 15000 }).catch(() => {});
    ok('K10 full page loads on scroll, as released', await full.p.evaluate(() => WisprStill.state()) === 'shown');
    await full.ctx.close(); }

  // ---- K11 full-page href (R3)
  { const o = await mk('?t=2020-01-01T00:00:00Z&x=1#measured');
    const href = () => o.p.evaluate(() => document.getElementById('st-full').getAttribute('href'));
    const want = t => `/sun.html?t=${t}&x=1&design=full#parker-data`;
    ok('K11 initial href: unsupported time verbatim, x kept, design=full, fragment translated', (await href()) === want('2020-01-01T00:00:00Z'), await href());
    await tile(o.p, 'parker'); await o.p.click('#craft-example'); await o.p.waitForTimeout(300);
    const t1 = await o.p.evaluate(() => new URLSearchParams(location.search).get('t'));
    ok('K11 after "View a dated example": href carries the new time', (await href()).includes('t=' + encodeURIComponent(t1).replace(/%3A/g, '%3A')) || decodeURIComponent(await href()).includes('t=' + t1), [await href(), t1]);
    const seen = [];
    for (let k = 0; k < 3; k++) { await o.p.click('#craft-next'); await o.p.waitForTimeout(200);
      const [h, t] = [await href(), await o.p.evaluate(() => new URLSearchParams(location.search).get('t'))]; seen.push([h, t]);
      ok(`K11 slider step ${k + 1}: href current without hover or focus`, decodeURIComponent(h).includes('t=' + t) && /&x=1&design=full#craft-view$/.test(h), [h, t]); }
    const h = await href();
    const tab = await o.ctx.newPage(); await tab.goto(BASE + h, { waitUntil: 'domcontentloaded' }); await tab.waitForFunction(() => window.ME && ME.craftState && ME.craftState().status === 'ready', null, { timeout: 15000 }).catch(() => {});
    ok('K11 new-tab arrival: full page, same time, no viewer', !(await tab.evaluate(() => document.body.classList.contains('st-on'))) && (await tab.evaluate(() => ME.craftState().t)) === seen[2][1], [await tab.evaluate(() => ME.craftState().t), seen[2][1]]);
    await tab.close();
    const len = await o.p.evaluate(() => history.length);
    await o.p.click('#st-full'); await o.p.waitForURL(/design=full/, { timeout: 8000 }).catch(() => {}); await o.p.waitForTimeout(1200);
    ok('K11 same-tab click: full page at the same time; no history entry added', /design=full/.test(o.p.url()) && await o.p.evaluate(() => history.length) === len && await o.p.evaluate(() => ME.craftState().t) === seen[2][1], [o.p.url(), len]);
    await o.ctx.close(); }

  // ---- K12 keyboard: radio group from either inspector (R2); A8
  { const o = await mk();
    for (const v of ['reference', 'spacecraft']) {
      await tile(o.p, v);
      const cur = await o.p.evaluate(() => SunGlobe.mode());
      await o.p.focus(`input[name="sg-mode"][value="${cur}"]`); await o.p.keyboard.press('ArrowDown'); await o.p.waitForTimeout(400);
      const other = cur === 'reference' ? 'recent' : 'reference';
      ok(`K12 from the ${v} inspector: arrow selects ${other}; checked = requested; S unchanged`, await o.p.evaluate(o => document.querySelector(`input[name="sg-mode"][value="${o}"]`).checked && SunGlobe.mode() === o, other) && (await T(o.p)).S === v, [await o.p.evaluate(() => SunGlobe.mode()), (await T(o.p)).S]); }
    await o.p.check('input[name="sg-mode"][value="reference"]'); await waitMap(o.p, /^reference$/);
    await tile(o.p, 'parker');
    const hid = await o.p.evaluate(async () => { const seen = []; for (let k = 0; k < 40; k++) { const e = document.activeElement; if (e && e.closest('[hidden]')) seen.push(e.id || e.tagName); await new Promise(r => setTimeout(r, 0)); } return seen; });
    for (let k = 0; k < 25; k++) await o.p.keyboard.press('Tab');
    ok('A8 tabbing never lands on a hidden control', await o.p.evaluate(() => !document.activeElement.closest('[hidden]')) && hid.length === 0);
    await o.ctx.close(); }

  // ---- A5 failures, retries only where released
  { const o = await mk('', { fail: [/sun-ref-2012-06-01-euv\.jpg/], noWait: true });
    await o.p.waitForFunction(() => window.SunGlobe && SunGlobe.drawn && SunGlobe.drawn().reference === 'failed', null, { timeout: 25000 }).catch(() => {});
    ok('A5 reference failure: released words; tile unavailable; S unchanged', await txt(o.p, '#sg-state') === 'Reference picture unavailable' && /could not be shown/.test(await txt(o.p, '#sg-times')) && await badgeOf(o.p, 'reference') === 'unavailable' && (await T(o.p)).S === 'reference');
    await o.ctx.unroute(/sun-ref-2012-06-01-euv\.jpg/); await o.p.click('input[name="sg-mode"][value="reference"]'); await waitMap(o.p, /^reference$/);
    ok('A5 reference retry by re-choosing (released)', (await o.p.evaluate(() => SunGlobe.drawn())).committed === 'reference');
    await o.ctx.close(); }
  { const o = await mk('', { sun: 'down' }); await o.p.check('input[name="sg-mode"][value="recent"]'); await o.p.waitForTimeout(500);
    ok('A5 recent hub failure: "No recent picture" with the module note', await txt(o.p, '#sg-state') === 'No recent picture' && /could not be reached/.test(await txt(o.p, '#sg-times'))); await o.ctx.close(); }
  { const o = await mk('', { failCat: true, fail: [/parker-coho-2024-12-22_27\.json/] }); await tile(o.p, 'measured');
    ok('A5 example failure: craft words; chart failure: "Measurements unavailable"; measured badge unavailable', /Geometry unavailable|Predicted position/.test(await txt(o.p, '#craft-state')) && await txt(o.p, '#pd-state') === 'Measurements unavailable' && await badgeOf(o.p, 'measured') === 'unavailable', [await txt(o.p, '#craft-state'), await txt(o.p, '#pd-state')]);
    await tile(o.p, 'reference'); ok('A5 the globe unaffected by the Parker failures', (await o.p.evaluate(() => SunGlobe.drawn())).committed === 'reference'); await o.ctx.close(); }

  // ---- A6 fallback (incl. WISPR start order)
  for (const [name, opt, early] of [
    ['style sheet 404, before WISPR initialized', { css: r => r.fulfill({ status: 404, body: '' }), wisprDelay: 1500 }, true],
    ['script fingerprint wrong', { html: HTML.replace(/s\.integrity='sha384-[^']+'/, "s.integrity='sha384-AAAA'") }, false],
    ['host fault after moves', { js: SRC['sun-tiles.js'].replace("move(PD, $('st-pd'));", "move(PD, $('st-pd')); throw new Error('test fault after moves');") }, false]]) {
    const o = await mk('', opt); await o.p.waitForTimeout(600);
    const order = await o.p.evaluate(() => [...document.querySelectorAll('#craft-main > *')].map(e => e.id || e.className));
    ok(`A6 ${name}: released page (no viewer, released order)`, !(await o.p.evaluate(() => document.body.classList.contains('st-on'))) && JSON.stringify(order) === JSON.stringify(MEAS.fullOrder) && !(await o.p.$('.st-shell')), order);
    ok(`A6 ${name}: WISPR back to released scroll loading`, !(await o.p.$('#ws-show')) && await txt(o.p, '#ws-state') === 'loading…' && await o.p.evaluate(() => !window.ME_WISPR_DEFER));
    await o.p.evaluate(() => document.getElementById('wispr-still').scrollIntoView()); await o.p.waitForFunction(() => WisprStill.state() === 'shown', null, { timeout: 15000 }).catch(() => {});
    ok(`A6 ${name}: the still loads on scroll`, await o.p.evaluate(() => WisprStill.state()) === 'shown');
    await o.p.evaluate(() => { window.__stFallback && window.__stFallback('again'); WisprStill.auto(); WisprStill.auto(); }); await o.p.waitForTimeout(300);
    ok(`A6 ${name}: repeated fallback/auto adds nothing (still shown, two WISPR files)`, await o.p.evaluate(() => WisprStill.state()) === 'shown' && o.reqs.filter(u => /assets\/sun\/wispr/.test(u)).length === 2);
    await o.ctx.close(); }
  { const o = await mk('#wispr'); await o.p.click('#ws-show'); await o.p.evaluate(() => { window.__stFallback('late'); WisprStill.auto(); });
    await o.p.waitForFunction(() => WisprStill.state() === 'shown', null, { timeout: 15000 }).catch(() => {});
    ok('A6 fallback after Show (in flight): no restart; one load', await o.p.evaluate(() => WisprStill.state()) === 'shown' && o.reqs.filter(u => /assets\/sun\/wispr/.test(u)).length === 2); await o.ctx.close(); }

  // ---- A7 layout, and measurements (single desktop-Chromium observations)
  MEAS.layout = {};
  for (const w of [1440, 1280, 1200, 1199, 1024, 900, 899, 390, 360]) {
    const o = await mk('', { vp: { width: w, height: w > 600 ? 900 : 844 } });
    const m = async () => o.p.evaluate(() => { const r = s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.top + scrollY), Math.round(b.height), Math.round(b.width)]; };
      return { ovf: document.documentElement.scrollWidth > innerWidth, docH: document.documentElement.scrollHeight, viewer: r('.st-viewer'), stage: r('.st-stage:not([hidden])'), globe: r('#sg-globe'),
        firstTile: r('.st-tile'), jump: r('#st-jump'), insp: r('.st-insp'), tilesH: r('#st-tiles-h') }; });
    const g = await m();
    await tile(o.p, 'parker'); const d = await m(); await tile(o.p, 'measured'); const me = await m(); const charts = await o.p.evaluate(() => { const b = document.getElementById('pd-charts').getBoundingClientRect(); return Math.round(b.top + scrollY); });
    await tile(o.p, 'wispr'); await o.p.click('#ws-show'); await o.p.waitForFunction(() => WisprStill.state() === 'shown', null, { timeout: 15000 }).catch(() => {}); const s = await m();
    MEAS.layout[w] = { globe: g, drawing: d, measured: { ...me, chartsTop: charts }, still: s };
    ok(`A7 ${w}px: no horizontal overflow (globe, drawing, still)`, !g.ovf && !d.ovf && !s.ovf);
    ok(`A7 ${w}px: viewer top unchanged by stage switches`, g.viewer[0] === d.viewer[0] && d.viewer[0] === s.viewer[0]);
    if (w >= 1200 || w === 390) ok(`A7 ${w}px: globe square at its released size`, g.globe[1] === g.globe[2] && g.globe[2] === (w >= 1200 ? 560 : Math.min(560, Math.round(w * 0.82))), g.globe);
    if (w < 900) ok(`A7 ${w}px: jump link visible; viewer first, tiles after it`, g.jump && g.jump[1] > 0 && g.firstTile[0] > g.viewer[0] + g.viewer[1] - 1, g);
    await o.ctx.close(); }

  fs.writeFileSync(process.env.MEASURE_OUT || '/tmp/sun-tiles-measure.json', JSON.stringify(MEAS, null, 1));
  console.log(`\n${pass} passed, ${fail} failed${BREAK ? ' (BREAK=' + BREAK + ')' : ''}`);
  await b.close(); process.exit(fail ? 1 : 0);
})();
