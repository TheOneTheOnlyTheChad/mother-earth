/* Animals viewer RC: real-HTTP-cache delivery checks (GPT's preview PASS: real-cache delivery at RC). Adapted from
 * phase1/animals-viewer-rc-cache.cjs: a real local site server with cache-control max-age=600 (GitHub Pages' header) and NO Playwright
 * routes (routing disables the browser cache), so Chromium's own HTTP cache decides what is re-fetched. globe.gl 2.45.0 comes from a local
 * HTTPS fixture mapped to unpkg.com with --host-resolver-rules; Google Fonts and NASA GIBS resolve to nothing (the backdrop's released
 * failure line shows in every scenario alike). The page is served from http://127.0.0.1, a secure context, as the modules need.
 *   node phase1/animals-viewer-rc-cache.cjs <main export> <RC export> <dir with altered host bytes> > out.json
 *   (Playwright via NODE_PATH; certificate pair in $CERTS (k.pem, c.pem); globe.gl via NODE_PATH; no proxy variables.)
 * "Host on"  = window.__anv.state 'on', body.anv-on, six tiles, the stage holding the globe column and the rail, the journeys panel in the
 *              inspector, the journeys text in the reading view, the phone link pointing at the tiles.
 * "Released" = no body.anv-on, no tiles, the released stage (globe column, journeys panel, corridor panel), the journeys text in main, the
 *              phone link at #an-panel (host absent or retired).
 * Every scenario must be exactly one of those two (never a mixed state), and a journey must switch on and replay. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const http = require('http'); const https = require('https');
const [MAIN, RC, BAD] = process.argv.slice(2).map(p => path.resolve(p)); const CERTS = process.env.CERTS || '/tmp/certs';
if (!MAIN || !RC || !BAD) { console.error('usage: <main export> <RC export> <dir with altered animals-viewer.js/.css>'); process.exit(2); }
const EXP = { main: MAIN, rc: RC, bad: BAD };
const TREES = {   // [base export, { path: export name | null (absent) }]
  main: ['main', {}], rc: ['rc', {}],
  neg: ['rc', { 'animals.html': 'main' }],                                      // negative control: main's page while the site serves the RC (host files present)
  nohost: ['rc', { 'animals-viewer.js': null, 'animals-viewer.css': null }],    // host files not served
  nojs: ['rc', { 'animals-viewer.js': null }],                                 // style sheet served, script missing
  badjs: ['rc', { 'animals-viewer.js': 'bad' }],                               // script bytes differ from the page's SRI
  badcss: ['rc', { 'animals-viewer.css': 'bad' }],                             // style sheet bytes differ from the page's SRI
};
const NP = (process.env.NODE_PATH || '').split(':'); const LIB = fs.readFileSync(NP.map(d => path.join(d, 'globe.gl/dist/globe.gl.min.js')).find(f => fs.existsSync(f)));
let tree = 'main', log = [];
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.jpg': 'image/jpeg' };
const resolve = rel => { const [b, ov] = TREES[tree]; const src = rel in ov ? ov[rel] : b; if (src === null) return null; const base = EXP[src], p = path.join(base, rel);
  return p.startsWith(base) && fs.existsSync(p) && fs.statSync(p).isFile() ? p : null; };
const site = http.createServer((q, r) => { const u = new URL(q.url, 'http://x'); log.push(u.pathname + u.search); const p = resolve(decodeURIComponent(u.pathname).slice(1));
  if (!p) { r.writeHead(404, { 'cache-control': 'no-store' }); return r.end(); }
  r.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream', 'cache-control': 'max-age=600' }); r.end(fs.readFileSync(p)); }).listen(8899, '127.0.0.1');
const fx = https.createServer({ key: fs.readFileSync(path.join(CERTS, 'k.pem')), cert: fs.readFileSync(path.join(CERTS, 'c.pem')) }, (q, r) => {
  if (/globe\.gl@2\.45\.0\/dist\/globe\.gl\.min\.js/.test(q.url)) { r.writeHead(200, { 'content-type': 'text/javascript', 'cache-control': 'max-age=600', 'access-control-allow-origin': '*' }); return r.end(LIB); }
  r.writeHead(404); r.end(); }).listen(8443, '127.0.0.1');
const keyOf = (t, f) => { const o = tree; tree = t; const p = resolve('animals.html'); tree = o; return (fs.readFileSync(p, 'utf8').match(new RegExp(f.replace(/[.-]/g, '\\$&') + '\\?v=(\\d+)')) || [])[1] || null; };
const KEYS = Object.fromEntries(['main', 'rc'].map(t => [t, Object.fromEntries(['animals-globe.js', 'animals-journey.js', 'animals.js', 'animals-census.js', 'animals-corridor.js', 'animals-context.js', 'animals-assessment.js', 'animals-viewer.js', 'animals-viewer.css'].map(f => [f, keyOf(t, f)]))]));
const res = { keys: KEYS, scenarios: {} }; let pass = 0, fail = 0;
const ok = (sc, name, cond, detail) => { (res.scenarios[sc].checks ||= []).push({ name, ok: !!cond, detail: detail === undefined ? null : detail }); cond ? pass++ : fail++; console.error(`${cond ? 'PASS' : 'FAIL'}  [${sc}] ${name}${cond ? '' : '  ' + JSON.stringify(detail).slice(0, 500)}`); };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--ignore-certificate-errors', '--no-proxy-server',
    '--host-resolver-rules=MAP unpkg.com 127.0.0.1:8443, MAP fonts.googleapis.com ~NOTFOUND, MAP fonts.gstatic.com ~NOTFOUND, MAP gibs.earthdata.nasa.gov ~NOTFOUND'] });
  const URL0 = 'http://127.0.0.1:8899/animals.html';
  const wait = async p => { await p.waitForFunction(() => window.ME && ME.animalsGlobe && ME.animalsGlobe.state().globe !== 'starting' && ME.census && ME.census.state().status !== 'loading', null, { timeout: 30000 }).catch(() => {}); await p.waitForTimeout(2500); };
  const state = p => p.evaluate(() => { const par = id => { const e = document.getElementById(id); return e && e.parentElement ? (e.parentElement.id || e.parentElement.className) : null; };
    return { host: window.__anv ? window.__anv.state : 'absent', why: window.__anv ? window.__anv.why : null, on: document.body.classList.contains('anv-on'),
    tiles: document.querySelectorAll('.anv-tile').length, rails: document.querySelectorAll('.anv-rail').length, reads: document.querySelectorAll('.anv-read').length, lives: document.querySelectorAll('.anv-live').length,
    panelIn: par('an-panel'), corIn: par('cor-panel'), docIn: document.querySelector('.an-doc').parentElement.className, jump: document.querySelector('.an-toswitches a').getAttribute('href'),
    hidden: document.querySelectorAll('.anv-x').length, globe: window.ME && ME.animalsGlobe ? ME.animalsGlobe.state().globe : null,
    bootstrap: /Animals viewer \(layout host\)/.test([...document.scripts].map(s => s.textContent).join('')), stageMargin: getComputedStyle(document.getElementById('an-stage')).marginBottom }; });
  const isOn = s => s.host === 'on' && s.on && s.tiles === 6 && s.rails === 1 && s.reads === 1 && s.lives === 1 && s.panelIn === 'anv-insp' && s.corIn === 'anv-insp' && s.docIn === 'anv-read' && s.jump === '#anv-choose';
  const isReleased = s => s.host !== 'on' && !s.on && s.tiles === 0 && s.rails === 0 && s.reads === 0 && s.lives === 0 && s.panelIn === 'an-stage' && s.corIn === 'an-stage' && s.docIn !== 'anv-read' && s.jump === '#an-panel' && s.hidden === 0;
  const controls = async (sc, p) => { const on = await p.evaluate(() => !!(window.__anv && __anv.state === 'on')); if (on) await p.click('.anv-tile[data-s="zebra-botswana-Z3866"]');
    await p.click('#tgl-zebra-botswana-Z3866'); await p.waitForFunction(() => ME.journey.state().status === 'ready', null, { timeout: 30000 }).catch(() => {});
    const r = await p.evaluate(() => [ME.journey.state().choice, ME.journey.state().status, document.getElementById('replay').hidden]);
    ok(sc, 'a journey switches on and replays (zebra, ready, replay bar shown)', r[0] === 'zebra-botswana-Z3866' && r[1] === 'ready' && r[2] === false, r); };
  const coherent = (sc, s) => ok(sc, 'coherent: exactly the host-on page or exactly the released page (never mixed)', isOn(s) !== isReleased(s), s);
  const phase = async (sc, ctx, t, go, desc, primed) => { tree = t; log = []; res.scenarios[sc] = { tree: t, desc, primed: primed || null }; const p = ctx.pages()[0] || await ctx.newPage();
    await go(p); await wait(p); const st = await state(p); res.scenarios[sc].state = st; res.scenarios[sc].served = log.filter(u => /\.(js|css|html)(\?|$)/.test(u)); return { p, st, served: res.scenarios[sc].served }; };
  const prime = async (ctx, t, url) => { tree = t; log = []; const p = await ctx.newPage(); await p.goto(url || URL0); await wait(p); return log.filter(u => /\.(js|css|html)(\?|$)/.test(u)); };
  const fetched = (sv, f, k) => sv.includes(`/${f}?v=${k}`);
  const V = w => ({ viewport: { width: w, height: w <= 720 ? 844 : 900 } });
  const run = async (sc, w, t, how, desc, primeWith, body, ctxExtra) => { const ctx = await b.newContext({ ...V(w), ...(ctxExtra || {}) });
    if (ctxExtra && ctxExtra.noWebGL) await ctx.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t2, ...a) { return /webgl/i.test(t2) ? null : g.call(this, t2, ...a); }; });
    let pr = null; if (primeWith) pr = await prime(ctx, primeWith[0], primeWith[1]);
    const go = how === 'reload' ? p => p.reload() : how === 'same' ? p => p.goto(URL0) : p => p.goto(URL0 + how);
    const { p, st, served } = await phase(sc, ctx, t, go, desc, pr && { tree: primeWith[0], url: primeWith[1] || URL0, served: pr }); await body(p, st, served); await ctx.close(); };
  const hostOn = (sc, st, sv) => { ok(sc, `host on and fetched at the page's keys (?v=${KEYS.rc['animals-viewer.js']})`, isOn(st) && fetched(sv, 'animals-viewer.css', KEYS.rc['animals-viewer.css']) && fetched(sv, 'animals-viewer.js', KEYS.rc['animals-viewer.js']), { st, sv }); };
  const releasedNoHost = (sc, st, sv) => ok(sc, 'released page and no host file requested', isReleased(st) && !sv.some(u => /animals-viewer\./.test(u)), { st, host: sv.filter(u => /animals-viewer/.test(u)) });

  // A: the candidate as a fresh visitor gets it
  for (const w of [1440, 1024, 390]) await run(`A fresh RC, ${w}`, w, 'rc', '', 'new context, RC, no cache', null, async (p, st, sv) => { const sc = `A fresh RC, ${w}`;
    ok(sc, 'the RC page with its bootstrap', st.bootstrap); hostOn(sc, st, sv); ok(sc, 'globe running', st.globe === 'ok', st.globe); coherent(sc, st); await controls(sc, p); });
  await run('A4 fresh RC, 1440, no WebGL', 1440, 'rc', '', 'new context, RC, WebGL refused', null, async (p, st, sv) => { const sc = 'A4 fresh RC, 1440, no WebGL';
    hostOn(sc, st, sv); ok(sc, 'no WebGL: released globe failure state under the host', st.globe !== 'ok', st.globe); coherent(sc, st);
    const r = await p.evaluate(() => { document.querySelector('.anv-tile[data-s="zebra-botswana-Z3866"]').click(); return [document.querySelector('.anv-tile[data-s="zebra-botswana-Z3866"]').getAttribute('aria-pressed'), document.getElementById('an-panel').checkVisibility()]; });
    ok(sc, 'tiles still choose: the zebra tile is pressed and the journeys panel shown', r[0] === 'true' && r[1] === true, r); }, { noWebGL: true });
  // B, C: old cache (main) then the RC
  await run('B old cache (main), reload, RC', 1440, 'rc', 'reload', 'main primed, site switched to the RC, reload', ['main'], async (p, st, sv) => { const sc = 'B old cache (main), reload, RC';
    ok(sc, 'the page itself was revalidated (animals.html served)', sv.includes('/animals.html'), sv.slice(0, 4)); hostOn(sc, st, sv); coherent(sc, st); await controls(sc, p); });
  await run('C old cache (main), new page URL, RC', 1440, 'rc', '?from=cache-check', 'main primed, RC, navigation to a new page URL', ['main'], async (p, st, sv) => { const sc = 'C old cache (main), new page URL, RC';
    hostOn(sc, st, sv); coherent(sc, st); await controls(sc, p); });
  await run('C2 old cache (main), new page URL, RC, 390', 390, 'rc', '?from=cache-check-390', 'main primed at 390, RC, navigation to a new page URL', ['main'], async (p, st, sv) => { const sc = 'C2 old cache (main), new page URL, RC, 390';
    hostOn(sc, st, sv); coherent(sc, st); await controls(sc, p); });
  // D, E: ?design=full
  await run('D fresh ?design=full, 1440', 1440, 'rc', '?design=full', 'new context, RC, ?design=full', null, async (p, st, sv) => { const sc = 'D fresh ?design=full, 1440'; releasedNoHost(sc, st, sv); coherent(sc, st); await controls(sc, p); });
  await run('E ?design=full, main cached', 1440, 'rc', '?design=full', 'main primed, RC, ?design=full', ['main'], async (p, st, sv) => { const sc = 'E ?design=full, main cached'; releasedNoHost(sc, st, sv); coherent(sc, st); await controls(sc, p); });
  await run('E2 ?design=full, RC host cached', 1440, 'rc', '?design=full', 'RC primed (host cached), then ?design=full', ['rc'], async (p, st, sv) => { const sc = 'E2 ?design=full, RC host cached';
    ok(sc, 'released page; no host code runs although its files are cached', isReleased(st) && st.host === 'absent', st); coherent(sc, st); await controls(sc, p); });
  // F: main page still cached at the same URL within max-age (navigation, not reload): the visitor keeps exact main, whole
  await run('F main page still cached, same URL, RC on the site', 1440, 'rc', 'same', 'main primed, RC on the site, navigation to the same URL within max-age', ['main'], async (p, st, sv) => { const sc = 'F main page still cached, same URL, RC on the site';
    ok(sc, 'nothing re-fetched; the cached main page runs whole: no bootstrap, released page', !sv.includes('/animals.html') && !st.bootstrap && isReleased(st) && st.host === 'absent', { st, sv }); coherent(sc, st); await controls(sc, p); });
  // N: negative control: main's page with the RC's files on the site
  await run('N negative control: main page, RC files on the site', 1440, 'neg', '', 'new context, main animals.html while the host files exist', null, async (p, st, sv) => { const sc = 'N negative control: main page, RC files on the site';
    releasedNoHost(sc, st, sv); ok(sc, 'so the bootstrap is what delivers the host', !st.bootstrap); coherent(sc, st); await controls(sc, p); });
  // R: rollback shape: main page after the RC host was cached
  await run('R main page after the RC host was cached (rollback shape)', 1440, 'main', '?from=rollback', 'RC primed (host cached), site switched to main, new page URL', ['rc'], async (p, st, sv) => { const sc = 'R main page after the RC host was cached (rollback shape)';
    ok(sc, 'released page; cached host files are never used without the bootstrap', isReleased(st) && st.host === 'absent' && !sv.some(u => /animals-viewer/.test(u)), { st, sv }); coherent(sc, st); await controls(sc, p); });
  // I, J, K, L: missing or altered host files (expected fallback, not a mixed state)
  for (const w of [1440, 390]) await run(`I host files missing, ${w}`, w, 'nohost', '', 'RC page, both host files 404', null, async (p, st, sv) => { const sc = `I host files missing, ${w}`;
    ok(sc, 'expected fallback: released page; the script is never requested (it waits for the style sheet)', isReleased(st) && !sv.includes(`/animals-viewer.js?v=${KEYS.rc['animals-viewer.js']}`), { st, sv: sv.filter(u => /animals-viewer/.test(u)) }); coherent(sc, st); await controls(sc, p); });
  await run('J host script bytes differ (SRI)', 1440, 'badjs', '', 'RC page, script bytes altered', null, async (p, st, sv) => { const sc = 'J host script bytes differ (SRI)';
    ok(sc, 'expected fallback: script requested and refused by SRI; released page; style sheet inert', isReleased(st) && st.host === 'absent' && sv.includes(`/animals-viewer.js?v=${KEYS.rc['animals-viewer.js']}`), { st }); coherent(sc, st); await controls(sc, p); });
  await run('K host style sheet bytes differ (SRI)', 1440, 'badcss', '', 'RC page, style sheet bytes altered', null, async (p, st, sv) => { const sc = 'K host style sheet bytes differ (SRI)';
    ok(sc, 'expected fallback: style sheet refused; the script is never requested; released page', isReleased(st) && st.host === 'absent' && !sv.includes(`/animals-viewer.js?v=${KEYS.rc['animals-viewer.js']}`), { st, sv: sv.filter(u => /animals-viewer/.test(u)) }); coherent(sc, st); await controls(sc, p); });
  await run('L style sheet served, script missing', 1440, 'nojs', '', 'RC page, script 404', null, async (p, st, sv) => { const sc = 'L style sheet served, script missing';
    ok(sc, 'expected fallback: the style sheet alone changes nothing (stage margin as released, no class)', isReleased(st) && st.host === 'absent' && st.stageMargin === '28px', st); coherent(sc, st); await controls(sc, p); });
  res.summary = { pass, fail }; console.log(JSON.stringify(res, null, 1)); console.error(`\n${pass} passed, ${fail} failed`);
  await b.close(); site.close(); fx.close(); process.exit(fail ? 1 : 0);
})();
