/* Sun idle pausing (WP3) preview: the real-HTTP-cache check named in SUN-COMPLETION-ASSESSMENT rev 2 §2.2, adapted from
 * phase1/sun-tiles-rc-cache.cjs (same site server, local HTTPS hub/CDN fixture and max-age=600 headers; host-resolver rules, so the
 * browser's own HTTP cache decides). That harness assumed all three module URLs change; here only sunglobe.js's cache key changes,
 * so unchanged modules coming from cache is correct and is reported, not failed.
 * "Pausing active" = the NEW sunglobe.js is running: with the globe hidden (viewer: Parker tile; full page: scrolled away) the
 * renderer draws <= 2 frames in 2 s after a 1.5 s settle. Released (main) sunglobe.js keeps drawing (>= 30).
 * Trees: <main export> <negative control: candidate tree with main's sun.html (new sunglobe.js bytes behind the OLD key)> <candidate>.
 * Run: node phase1/sun-pause-cache.cjs <main> <neg> <candidate> > out.json   (Playwright via NODE_PATH; certs in /tmp/certs; no proxy vars) */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const http = require('http'); const https = require('https'); const cp = require('child_process');
const [MAIN, PREV, RC] = process.argv.slice(2).map(p => path.resolve(p)); const ROOT = path.join(__dirname, '..');
const TREES = { main: MAIN, neg: PREV, cand: RC }; let tree = 'main', log = [];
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
let ok = (sc, name, cond, detail) => { (res.scenarios[sc].checks ||= []).push({ name, ok: !!cond, detail: detail === undefined ? null : detail }); cond ? pass++ : fail++; console.error(`${cond ? 'PASS' : 'FAIL'}  [${sc}] ${name}${cond ? '' : '  ' + JSON.stringify(detail)}`); };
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
  const prime = async ctx => { tree = 'main'; log = []; const p = await ctx.newPage(); await p.goto(URL0); await settle(p);
    await p.evaluate(() => document.getElementById('wispr-still').scrollIntoView()); await p.waitForFunction(() => document.getElementById('wispr-still').dataset.ready === '1', null, { timeout: 20000 }).catch(() => {});
    return log.filter(u => MODS.some(f => u.startsWith('/' + f))); };
  const frames2s = p => p.evaluate(async () => { const r = SunGlobe._probe().globe.renderer(), a = r.info.render.frame; await new Promise(z => setTimeout(z, 2000)); return r.info.render.frame - a; });
  const hideGlobe = async (p, full) => { await p.evaluate(f => { if (f) window.scrollTo(0, document.documentElement.scrollHeight); else document.querySelector('.st-tile[data-v="parker"]').click(); }, full); await p.waitForTimeout(1500); };
  const pausing = async (sc, p, full, want) => { const shown = await frames2s(p); await hideGlobe(p, full); const hidden = await frames2s(p); res.scenarios[sc].frames = { shown, hidden };
    ok(sc, want ? 'pausing active (the new sunglobe.js is running): shown >= 30, hidden <= 2' : 'pausing NOT active (the released sunglobe.js is running): hidden still draws >= 30', want ? shown >= 30 && hidden <= 2 : hidden >= 30, { shown, hidden }); };
  const urls = (sc, served, t) => { const sg = V[t]['sunglobe.js']; ok(sc, `sunglobe.js fetched at the ${t} URL (?v=${sg})`, hit(served, 'sunglobe.js', sg), served.filter(u => u.startsWith('/sunglobe.js')));
    res.scenarios[sc].unchanged_modules_fetched = ['wisprstill.js', 'parkerdata.js'].map(f => [f, hit(served, f, V[t][f])]); };
  const ctxOpts = { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' };
  ok = ((o) => (sc, ...a) => { res.scenarios[sc] = res.scenarios[sc] || {}; return o(sc, ...a); })(ok);
  { const ctx = await b.newContext(ctxOpts); const { p, served } = await phase('A fresh candidate', ctx, 'cand', p => p.goto(URL0), 'new context, candidate, no cache'); urls('A fresh candidate', served, 'cand'); await pausing('A fresh candidate', p, false, true); await ctx.close(); }
  { const ctx = await b.newContext(ctxOpts); res.primed = await prime(ctx);
    const { p, served } = await phase('B old cache, reload, candidate', ctx, 'cand', p => p.reload(), 'main primed, site switched to the candidate, reload');
    ok('B old cache, reload, candidate', 'the page itself was revalidated (sun.html served)', served.includes('/sun.html'), served.slice(0, 4)); urls('B old cache, reload, candidate', served, 'cand'); await pausing('B old cache, reload, candidate', p, false, true); await ctx.close(); }
  { const ctx = await b.newContext(ctxOpts); await prime(ctx);
    const { p, served } = await phase('C old cache, new URL, candidate', ctx, 'cand', p => p.goto(URL0 + '?t=2024-12-24T12:00:00Z'), 'main primed, candidate, navigation to a new page URL'); urls('C old cache, new URL, candidate', served, 'cand'); await pausing('C old cache, new URL, candidate', p, false, true); await ctx.close(); }
  { const ctx = await b.newContext(ctxOpts); const { p, st, served } = await phase('D fresh ?design=full, candidate', ctx, 'cand', p => p.goto(URL0 + '?design=full'), 'new context, candidate, real ?design=full');
    ok('D fresh ?design=full, candidate', 'released page: no viewer, no host files', !st.viewer && !served.some(u => /sun-tiles\./.test(u)), served.filter(u => /sun-tiles/.test(u))); urls('D fresh ?design=full, candidate', served, 'cand'); await pausing('D fresh ?design=full, candidate', p, true, true); await ctx.close(); }
  { const ctx = await b.newContext(ctxOpts); await prime(ctx);
    const { p, st, served } = await phase('E old cache, ?design=full, candidate', ctx, 'cand', p => p.goto(URL0 + '?design=full'), 'main primed, candidate, real ?design=full');
    ok('E old cache, ?design=full, candidate', 'released page: no viewer', !st.viewer, st.viewer); urls('E old cache, ?design=full, candidate', served, 'cand'); await pausing('E old cache, ?design=full, candidate', p, true, true); await ctx.close(); }
  { const ctx = await b.newContext(ctxOpts); await prime(ctx); const sc = 'N negative control: old key, old cache, reload';
    const { p, served } = await phase(sc, ctx, 'neg', p => p.reload(), 'as B, but sun.html keeps the old sunglobe.js key while the site serves the new bytes');
    ok(sc, 'the cached released sunglobe.js is reused (its URL not re-fetched)', !hit(served, 'sunglobe.js', V.neg['sunglobe.js']), served.filter(u => u.startsWith('/sunglobe.js')));
    await pausing(sc, p, false, false); await ctx.close(); }
  { const ctx = await b.newContext(ctxOpts); await prime(ctx); const sc = 'F old page still cached';
    const { p, served } = await phase(sc, ctx, 'cand', p => p.goto(URL0), 'main primed, candidate, same URL within max-age');
    ok(sc, 'nothing re-fetched: the visitor still has exact main, whole', !served.includes('/sun.html') && !served.some(u => u.startsWith('/sunglobe.js')), served);
    await pausing(sc, p, false, false); await ctx.close(); }
  await b.close(); site.close(); fx.close();
  res.total = { pass, fail }; console.log(JSON.stringify(res, null, 1)); console.error(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
