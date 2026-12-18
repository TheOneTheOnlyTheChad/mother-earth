/* Sun viewer RC: fresh loading, loading with old cached responses, and real ?design=full navigation (GPT rev 2 recheck, RC items 1-2).
 * A real HTTP site on 127.0.0.1 (no Playwright request routing, which would switch the browser's HTTP cache off) serves one of three
 * clean exports, switchable between page loads: exact main, the passed preview (old module URLs), the RC candidate. Every response
 * carries GitHub Pages' header, cache-control: max-age=600, so the browser's own HTTP cache decides what is reused. The hub and the
 * globe.gl CDN are a local HTTPS fixture reached through Chromium's host-resolver rules (same pinned fixtures as the focused suite);
 * Google Fonts is unresolvable. The site logs every request it receives, per phase, so "fetched from the network" is the server's log,
 * and a URL absent from it was served from the cache or never asked for.
 * Old-cache scenarios: prime one browser context with main's page (globe drawn, WISPR still scrolled into view and loaded), switch the
 * site to the new tree, then reload (Chromium revalidates the page itself and reuses cached subresources) or navigate.
 * Negative control: the same with the passed preview, whose sun.html keeps main's module URLs, must reproduce the stale composition.
 * Run: node phase1/sun-tiles-rc-cache.cjs <main export> <preview export> <rc export>   (Playwright via NODE_PATH)  > out.json */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const http = require('http'); const https = require('https'); const cp = require('child_process');
const [MAIN, PREV, RC] = process.argv.slice(2).map(p => path.resolve(p)); const ROOT = path.join(__dirname, '..');
const TREES = { main: MAIN, preview: PREV, rc: RC }; let tree = 'main', log = [];
const types = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const site = http.createServer((q, r) => { const u = new URL(q.url, 'http://x'); log.push(u.pathname + u.search); const base = TREES[tree];
  const p = path.join(base, decodeURIComponent(u.pathname)); if (!p.startsWith(base) || !fs.existsSync(p) || !fs.statSync(p).isFile()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream', 'cache-control': 'max-age=600' }); r.end(fs.readFileSync(p)); }).listen(8899, '127.0.0.1');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js');
const { PNG } = require('/home/claude/spike/node_modules/pngjs');
const CAT = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-sun-2024-12-R1.json'));
const FX = JSON.parse(cp.execFileSync('node', ['--no-warnings', path.join(ROOT, 'phase1/skycraft-fixture.mjs'), '2026-11-13T05:07:00Z'], { encoding: 'utf8' }));
const SUNPNG = (() => { const W = 1024, p = new PNG({ width: W, height: W }); for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, d = Math.hypot(x - 512, y - 512) <= 480;
  p.data[i] = d ? 255 : 0; p.data[i + 1] = d ? 150 : 0; p.data[i + 2] = d ? 40 : 0; p.data[i + 3] = 255; } return PNG.sync.write(p); })();
const fx = https.createServer({ key: fs.readFileSync('/tmp/certs/k.pem'), cert: fs.readFileSync('/tmp/certs/c.pem') }, (q, r) => { const u = new URL(q.url, 'https://x').pathname, H = { 'access-control-allow-origin': '*' };
  const send = (b, t) => { r.writeHead(200, { ...H, 'content-type': t || 'application/json' }); r.end(b); };
  if (/globe\.gl/.test(u)) return send(GLOBE_JS, 'application/javascript');
  if (u.startsWith('/catalogue/')) return send(CAT);
  if (u === '/snapshot/skycraft/meta') return send(FX.meta);
  if (u.startsWith('/snapshot/skycraft/')) return send(Buffer.from(FX.snapshot, 'base64'));
  if (u === '/snapshot/sunface/meta') { const now = Date.now(), iso = ms => new Date(ms).toISOString();
    const im = { id: 'FX1', path: '/snapshot/sunface/FX1/sun.jpg', file_updated: iso(now - 1800000), retrieved_at: iso(now - 1740000), observed_at: null };
    return send(JSON.stringify({ schema: 1, layer: 'sunface', image: im, previous: null, age_limit_s: 10800, now: iso(now) })); }
  if (u === '/snapshot/sunface/FX1/sun.jpg') return send(SUNPNG, 'image/png');
  r.writeHead(404, H); r.end(); }).listen(8443, '127.0.0.1');
const MODS = ['sunglobe.js', 'wisprstill.js', 'parkerdata.js'];
const verOf = (exp, f) => (fs.readFileSync(path.join(exp, 'sun.html'), 'utf8').match(new RegExp(f.replace('.', '\\.') + '\\?v=(\\d+)')) || [])[1];
const V = Object.fromEntries(Object.entries(TREES).map(([k, e]) => [k, Object.fromEntries(MODS.map(f => [f, verOf(e, f)]))]));
const res = { versions: V, scenarios: {} }; let pass = 0, fail = 0;
const ok = (sc, name, cond, detail) => { (res.scenarios[sc].checks ||= []).push({ name, ok: !!cond, detail: detail === undefined ? null : detail }); cond ? pass++ : fail++; console.error(`${cond ? 'PASS' : 'FAIL'}  [${sc}] ${name}${cond ? '' : '  ' + JSON.stringify(detail)}`); };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--ignore-certificate-errors', '--no-proxy-server',
    '--host-resolver-rules=MAP mother-earth.chadoberholzer.workers.dev 127.0.0.1:8443, MAP unpkg.com 127.0.0.1:8443, MAP fonts.googleapis.com ~NOTFOUND, MAP fonts.gstatic.com ~NOTFOUND'] });
  const URL0 = 'http://127.0.0.1:8899/sun.html';
  const state = p => p.evaluate(() => { const t = s => (document.querySelector(s) || {}).textContent || null, body = document.body.innerText;
    return { viewer: !!(window.__stTiles && window.__stTiles.started), stOn: document.body.classList.contains('st-on'), drawnApi: !!(window.SunGlobe && typeof SunGlobe.drawn === 'function'),
      wisprApi: !!(window.WisprStill && typeof WisprStill.load === 'function'), map: document.getElementById('sg-globe').dataset.map || null,
      globeLine: (body.match(/On the globe now: [^\n]*/) || [null])[0], stillLine: (body.match(/The still now: [^\n]*/) || [null])[0],
      refBadge: t('.st-tile[data-v="reference"] .st-g'), show: !!document.getElementById('ws-show'), wisprReady: document.getElementById('wispr-still').dataset.ready || null,
      defer: !!window.ME_WISPR_DEFER, order: [...document.querySelectorAll('main > section[id], main section[id]')].map(s => s.id).slice(0, 8) }; });
  const settle = p => p.waitForFunction(() => document.getElementById('sg-globe').dataset.map === 'reference', null, { timeout: 30000 }).then(() => p.waitForTimeout(600), () => {});
  const phase = async (sc, ctx, t, go, desc) => { tree = t; log = []; res.scenarios[sc] = { tree: t, desc }; const p = ctx.pages()[0] || await ctx.newPage(); await go(p); await settle(p);
    const st = await state(p); res.scenarios[sc].state = st; res.scenarios[sc].served = log.filter(u => /\.(js|css|html)(\?|$)/.test(u)); return { p, st, served: log.slice() }; };
  const hit = (served, f, v) => served.includes(`/${f}?v=${v}`);
  const viewerChecks = async (sc, p, st, served, t) => {
    for (const f of MODS) { ok(sc, `${f}: the ${t} URL (?v=${V[t][f]}) fetched from the site`, hit(served, f, V[t][f]), served.filter(u => u.startsWith('/' + f))); }
    ok(sc, 'no request for any of main\'s three module URLs', !MODS.some(f => V.main[f] !== V[t][f] && hit(served, f, V.main[f])), served.filter(u => MODS.some(f => u.startsWith('/' + f))));
    ok(sc, 'viewer running with the new APIs (SunGlobe.drawn, WisprStill.load)', st.viewer && st.stOn && st.drawnApi && st.wisprApi, st);
    ok(sc, 'globe committed Reference and the scene line says so (not "starting")', st.map === 'reference' && st.globeLine && !/starting/.test(st.globeLine), st.globeLine);
    ok(sc, 'Reference badge filled from committed state', !!(st.refBadge && st.refBadge.trim()), st.refBadge);
    await p.click('.st-tile[data-v="wispr"]'); await p.waitForTimeout(400); const s1 = await state(p);
    ok(sc, 'WISPR tile selected: not loaded, the host says "not loaded", an explicit Show offered, nothing requested', s1.show && s1.wisprReady !== '1' && /not loaded/.test(s1.stillLine || '') && !log.some(u => /wispr-inner/.test(u)), [s1.show, s1.wisprReady, s1.stillLine]);
    await p.click('#ws-show'); await p.waitForFunction(() => document.getElementById('wispr-still').dataset.ready === '1', null, { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(300);
    const s2 = await state(p); ok(sc, 'Show loads the still and the host says "shown"', s2.wisprReady === '1' && /shown/.test(s2.stillLine || ''), [s2.wisprReady, s2.stillLine]); };
  const fullChecks = async (sc, p, st, served, t) => {
    for (const f of MODS) ok(sc, `${f}: the ${t} URL fetched`, hit(served, f, V[t][f]), served.filter(u => u.startsWith('/' + f)));
    ok(sc, 'released page: no viewer, no host files requested', !st.viewer && !st.stOn && !served.some(u => /sun-tiles\./.test(u)), served.filter(u => /sun-tiles/.test(u)));
    ok(sc, 'no deferral and no Show button (released WISPR behaviour)', !st.defer && !st.show, [st.defer, st.show]);
    ok(sc, 'globe committed Reference', st.map === 'reference', st.map);
    await p.evaluate(() => document.getElementById('wispr-still').scrollIntoView()); await p.waitForFunction(() => document.getElementById('wispr-still').dataset.ready === '1', null, { timeout: 20000 }).catch(() => {});
    ok(sc, 'the still loads on scroll, as released', (await state(p)).wisprReady === '1'); };
  const prime = async ctx => { tree = 'main'; log = []; const p = await ctx.newPage(); await p.goto(URL0); await settle(p);
    await p.evaluate(() => document.getElementById('wispr-still').scrollIntoView()); await p.waitForFunction(() => document.getElementById('wispr-still').dataset.ready === '1', null, { timeout: 20000 }).catch(() => {});
    return log.filter(u => MODS.some(f => u.startsWith('/' + f))); };
  const ctxOpts = { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' };
  { const ctx = await b.newContext(ctxOpts); const { p, st, served } = await phase('A fresh RC', ctx, 'rc', p => p.goto(URL0), 'new context, RC tree, no prior cache'); await viewerChecks('A fresh RC', p, st, served, 'rc'); await ctx.close(); }
  { const ctx = await b.newContext(ctxOpts); const pr = await prime(ctx); res.primed = pr;
    const { p, st, served } = await phase('B old cache, reload, RC', ctx, 'rc', p => p.reload(), 'main primed (modules at main URLs cached), site switched to RC, page reloaded');
    ok('B old cache, reload, RC', 'the page itself was revalidated (new sun.html served)', served.includes('/sun.html'), served.slice(0, 3)); await viewerChecks('B old cache, reload, RC', p, st, served, 'rc'); await ctx.close(); }
  { const ctx = await b.newContext(ctxOpts); await prime(ctx);
    const { p, st, served } = await phase('C old cache, fresh navigation, RC', ctx, 'rc', p => p.goto(URL0 + '?t=2024-12-24T12:00:00Z'), 'main primed, site switched to RC, navigation to a new page URL');
    await viewerChecks('C old cache, fresh navigation, RC', p, st, served, 'rc'); await ctx.close(); }
  { const ctx = await b.newContext(ctxOpts); await prime(ctx);
    const { st, served } = await phase('N negative control: old cache, reload, passed preview', ctx, 'preview', p => p.reload(), 'as B, but the preview tree, whose sun.html keeps main\'s module URLs');
    const sc = 'N negative control: old cache, reload, passed preview';
    ok(sc, 'cached main modules reused (their URLs not fetched)', MODS.every(f => !hit(served, f, V.preview[f])), served.filter(u => MODS.some(f => u.startsWith('/' + f))));
    ok(sc, 'stale composition reproduced: viewer running without the new APIs, scene line "starting", no Show', st.viewer && !st.drawnApi && /starting/.test(st.globeLine || '') && !st.show, st); await ctx.close(); }
  { const ctx = await b.newContext(ctxOpts); const { p, st, served } = await phase('D fresh ?design=full on RC', ctx, 'rc', p => p.goto(URL0 + '?design=full'), 'new context, RC tree, real ?design=full navigation'); await fullChecks('D fresh ?design=full on RC', p, st, served, 'rc'); await ctx.close(); }
  { const ctx = await b.newContext(ctxOpts); await prime(ctx);
    const { p, st, served } = await phase('E old cache, ?design=full on RC', ctx, 'rc', p => p.goto(URL0 + '?design=full'), 'main primed, site switched to RC, real ?design=full navigation'); await fullChecks('E old cache, ?design=full on RC', p, st, served, 'rc'); await ctx.close(); }
  { const ctx = await b.newContext(ctxOpts); await prime(ctx);
    const { st, served } = await phase('F old page still cached', ctx, 'rc', p => p.goto(URL0), 'main primed, site switched to RC, same URL navigated within max-age: the browser reuses main\'s page and modules');
    const sc = 'F old page still cached';
    ok(sc, 'nothing re-fetched: the visitor still has exact main, whole', served.length === 0 || !served.includes('/sun.html'), served);
    ok(sc, 'coherent released page (no viewer, no new APIs mixed in)', !st.viewer && !st.stOn && !st.drawnApi && st.map === 'reference', st); await ctx.close(); }
  await b.close(); site.close(); fx.close();
  res.total = { pass, fail }; console.log(JSON.stringify(res, null, 1)); console.error(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
