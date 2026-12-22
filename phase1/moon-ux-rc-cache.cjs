/* ME-013 UX tidy RC: fresh and old-cache delivery of the Moon viewer's changed stylesheet URL and integrity barrier
 * (GPT preview review, RC requirements). Adapted from phase1/sun-tiles-rc-cache.cjs.
 * A real HTTP site on 127.0.0.1:8899 (no Playwright request routing, which would switch the browser's HTTP cache off) serves one of
 * several trees, switchable between page loads: exact main, the RC candidate, and two fault variants of the RC (stylesheet bytes
 * altered; stylesheet missing). Every response carries GitHub Pages' header, cache-control: max-age=600, so Chromium's own HTTP cache
 * decides what is reused. The hub and the globe.gl CDN are a local HTTPS fixture reached through host-resolver rules; Google Fonts is
 * unresolvable. The site logs every request it receives, per phase: a URL absent from the log was served from the cache or never asked for.
 * Every scenario must end in exactly one coherent state, never a mix:
 *   new viewer  - body.mt-on, the RC stylesheet applied (narrow: About text drawn after the globe), both host files at the RC key;
 *   old viewer  - body.mt-on, main's stylesheet applied (narrow: About text before the globe), host files at main's key (held old page);
 *   released    - no mt-on, no .mt-cols, no banner unless the host failed, the full page with every part.
 * Run: node phase1/moon-ux-rc-cache.cjs <main export> <rc export>   (Playwright via NODE_PATH; certificates in /tmp/certs)  > out.json */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const http = require('http'); const https = require('https'); const crypto = require('crypto');
const [MAIN, RC] = process.argv.slice(2).map(p => path.resolve(p)); const ROOT = path.join(__dirname, '..');
const RCCSS = fs.readFileSync(path.join(RC, 'moon-tiles.css'));
const VARIANT = { badcss: Buffer.concat([RCCSS, Buffer.from('\n/* altered */')]) };
let tree = 'main', log = [];
const types = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.bin': 'application/octet-stream' };
const site = http.createServer((q, r) => { const u = new URL(q.url, 'http://x'); log.push(u.pathname + u.search);
  const base = tree === 'main' ? MAIN : RC, rel = decodeURIComponent(u.pathname);
  if (rel === '/moon-tiles.css' && tree === 'badcss') { r.writeHead(200, { 'content-type': 'text/css', 'cache-control': 'max-age=600' }); return r.end(VARIANT.badcss); }
  if (rel === '/moon-tiles.css' && tree === 'nocss') { r.writeHead(404, { 'cache-control': 'max-age=600' }); return r.end(); }
  const p = path.join(base, rel); if (!p.startsWith(base) || !fs.existsSync(p) || !fs.statSync(p).isFile()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream', 'cache-control': 'max-age=600' }); r.end(fs.readFileSync(p)); }).listen(8899, '127.0.0.1');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js');
const CAT = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-moon-2026-06-R1.json'));
const fx = https.createServer({ key: fs.readFileSync('/tmp/certs/k.pem'), cert: fs.readFileSync('/tmp/certs/c.pem') }, (q, r) => { const u = new URL(q.url, 'https://x').pathname, H = { 'access-control-allow-origin': '*' };
  if (/globe\.gl/.test(u)) { r.writeHead(200, { ...H, 'content-type': 'application/javascript' }); return r.end(GLOBE_JS); }
  if (u === '/catalogue/skycraft/craft-moon-2026-06-R1') { r.writeHead(200, { ...H, 'content-type': 'application/json' }); return r.end(CAT); }
  r.writeHead(404, H); r.end(); }).listen(8443, '127.0.0.1');
const keyOf = exp => (fs.readFileSync(path.join(exp, 'moon.html'), 'utf8').match(/moon-tiles\.css\?v=(\d+)/) || [])[1];
const K = { main: keyOf(MAIN), rc: keyOf(RC) };
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const res = { keys: K, script_bytes_equal_main: sha(fs.readFileSync(path.join(RC, 'moon-tiles.js'))) === sha(fs.readFileSync(path.join(MAIN, 'moon-tiles.js'))), scenarios: {} }; let pass = 0, fail = 0;
const ok = (sc, name, cond, detail) => { (res.scenarios[sc].checks ||= []).push({ name, ok: !!cond, detail: detail === undefined ? null : detail }); cond ? pass++ : fail++; console.error(`${cond ? 'PASS' : 'FAIL'}  [${sc}] ${name}${cond ? '' : '  ' + JSON.stringify(detail).slice(0, 300)}`); };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--ignore-certificate-errors', '--no-proxy-server',
    '--host-resolver-rules=MAP mother-earth.chadoberholzer.workers.dev 127.0.0.1:8443, MAP unpkg.com 127.0.0.1:8443, MAP fonts.googleapis.com ~NOTFOUND, MAP fonts.gstatic.com ~NOTFOUND'] });
  const URL0 = 'http://127.0.0.1:8899/moon.html';
  const state = p => p.evaluate(() => { const top = s => { const n = document.querySelector(s); return n && n.getClientRects().length ? Math.round(n.getBoundingClientRect().top + scrollY) : null; };
    const cols = document.querySelector('.mt-cols');
    return { on: document.body.classList.contains('mt-on'), started: !!(window.__mtTiles && window.__mtTiles.state().started), dead: !!(window.__mtTiles && window.__mtTiles.state().dead),
      cols: !!cols, areas: cols ? getComputedStyle(cols).gridTemplateAreas : null, banner: (document.querySelector('.mt-banner') || {}).textContent || '',
      globe: top('#mg-globe'), text: top('#mt-text'), title: (document.getElementById('mt-title') || {}).textContent || null,
      cback: (document.getElementById('craft-back') || {}).textContent || null, w: innerWidth }; });
  const settle = p => p.waitForFunction(() => document.body.classList.contains('mt-on') || document.querySelector('.mt-banner') || /design=full/.test(location.search), null, { timeout: 30000 })
    .then(() => p.waitForSelector('#mg-globe[data-ready="1"]', { timeout: 30000 })).then(() => p.waitForTimeout(700), () => p.waitForTimeout(700));
  const phase = async (sc, ctx, t, go, desc) => { tree = t; log = []; res.scenarios[sc] = { tree: t, desc }; const p = ctx.pages()[0] || await ctx.newPage(); await go(p); await settle(p);
    const st = await state(p); res.scenarios[sc].state = st; res.scenarios[sc].served = log.filter(u => /\.(js|css|html)(\?|$)/.test(u)); return { p, st, served: log.slice() }; };
  const hostReq = (served, k) => served.filter(u => u.startsWith('/moon-tiles.') && (!k || u.endsWith('?v=' + k)));
  const newViewer = (sc, st, served, narrow) => {
    ok(sc, `the RC stylesheet and script fetched at the RC key ?v=${K.rc}`, hostReq(served, K.rc).length === 2, hostReq(served));
    ok(sc, 'no request for main\'s host URLs', hostReq(served, K.main).length === 0, hostReq(served, K.main));
    ok(sc, 'new viewer running (mt-on, started, not torn down), "Back to Earth now"', st.on && st.started && !st.dead && !st.banner && st.cback === 'Back to Earth now', st);
    ok(sc, narrow ? 'narrow: RC stylesheet applied, About text drawn after the globe (no mixed layout)' : 'wide: two-column layout as main (globe beside About)',
      narrow ? /"k" "h" "m" "g" "i" "t"/.test(st.areas) && st.text > st.globe : /"g a"/.test(st.areas), st.areas); };
  const prime = async (ctx, t = 'main') => { tree = t; log = []; const p = await ctx.newPage(); await p.goto(URL0); await settle(p); return hostReq(log.slice()); };
  const narrow = { viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' }, wide = { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' };
  for (const [lab, o] of [['1440', wide], ['390', narrow]]) { const sc = `A fresh RC ${lab}`; const ctx = await b.newContext(o); const { st, served } = await phase(sc, ctx, 'rc', p => p.goto(URL0), 'new context, RC tree, no prior cache'); newViewer(sc, st, served, lab === '390'); await ctx.close(); }
  { const sc = 'B old cache, reload, RC'; const ctx = await b.newContext(narrow); res.primed = await prime(ctx);
    const { st, served } = await phase(sc, ctx, 'rc', p => p.reload(), 'main primed (host files at main\'s key cached), site switched to RC, page reloaded');
    ok(sc, 'the page itself was revalidated (new moon.html served)', served.includes('/moon.html'), served.slice(0, 4)); newViewer(sc, st, served, true); await ctx.close(); }
  { const sc = 'C old cache, navigation to a new page URL, RC'; const ctx = await b.newContext(narrow); await prime(ctx);
    const { st, served } = await phase(sc, ctx, 'rc', p => p.goto(URL0 + '?from=sky'), 'main primed, site switched to RC, navigation to a new page URL'); newViewer(sc, st, served, true); await ctx.close(); }
  for (const [sc, primeIt] of [['D fresh ?design=full, RC', false], ['E old cache, ?design=full, RC', true]]) { const ctx = await b.newContext(narrow); if (primeIt) await prime(ctx);
    const { st, served } = await phase(sc, ctx, 'rc', p => p.goto(URL0 + '?design=full'), primeIt ? 'main primed, site switched to RC, ?design=full' : 'new context, RC tree, ?design=full');
    ok(sc, 'released full page: no host, no .mt-cols, no banner, no host file requested', !st.on && !st.cols && !st.banner && hostReq(served).length === 0, [st, hostReq(served)]);
    ok(sc, 'full page carries "Back to Earth now" (new page served)', st.cback === 'Back to Earth now', st.cback); await ctx.close(); }
  { const sc = 'F old page still cached (same URL within max-age)'; const ctx = await b.newContext(narrow); await prime(ctx);
    const { st, served } = await phase(sc, ctx, 'rc', p => p.goto(URL0), 'main primed, site switched to RC, same URL navigated within max-age');
    ok(sc, 'nothing re-fetched from the site: the browser reuses main\'s page and host files', !served.includes('/moon.html') && hostReq(served).length === 0, served);
    ok(sc, 'coherent old viewer, wholly main (main stylesheet order, "Back to Earth"): expected until normal expiry, not a defect', st.on && st.started && /"a" "g" "i"/.test(st.areas) && st.text < st.globe && st.cback === 'Back to Earth', st); await ctx.close(); }
  for (const [sc, t, desc] of [['G RC page, stylesheet bytes altered (integrity barrier)', 'badcss', 'RC page; the site serves moon-tiles.css with one extra comment'], ['H RC page, stylesheet missing', 'nocss', 'RC page; moon-tiles.css answers 404']]) {
    for (const primeIt of [false, true]) { const name = sc + (primeIt ? ', after main primed' : ', fresh'); const ctx = await b.newContext(narrow); if (primeIt) await prime(ctx);
      const { st, served } = await phase(name, ctx, t, p => p.goto(URL0 + (primeIt ? '?n=2' : '')), desc + (primeIt ? '; main\'s host files cached at main\'s key' : ''));
      ok(name, 'stylesheet requested at the RC key; script never requested (it waits for the stylesheet)', hostReq(served).length === 1 && hostReq(served, K.rc)[0] === `/moon-tiles.css?v=${K.rc}`, hostReq(served));
      ok(name, 'released page, whole: no mt-on, no .mt-cols, nothing mixed; main\'s cached host files not used', !st.on && !st.cols && hostReq(served, K.main).length === 0, st);
      ok(name, 'new page text present ("Back to Earth now")', st.cback === 'Back to Earth now', st.cback); await ctx.close(); } }
  { const sc = 'R rollback shape: main page after the RC host was cached'; const ctx = await b.newContext(narrow); await prime(ctx, 'rc');
    const { st, served } = await phase(sc, ctx, 'main', p => p.goto(URL0 + '?n=3'), 'RC primed (host at the RC key cached), site switched to main, new page URL');
    ok(sc, 'main page fetches main\'s host URLs; the cached RC stylesheet is not used', hostReq(served, K.main).length === 2 && hostReq(served, K.rc).length === 0, hostReq(served));
    ok(sc, 'coherent main viewer (main order, "Back to Earth")', st.on && /"a" "g" "i"/.test(st.areas) && st.text < st.globe && st.cback === 'Back to Earth', st); await ctx.close(); }
  { res.scenarios['S script at the new URL'] = { desc: 'moon-tiles.js bytes in the RC tree versus main' };
    ok('S script at the new URL', 'moon-tiles.js at the RC key is byte-identical to main\'s released script (only its URL key changed)', res.script_bytes_equal_main); }
  await b.close(); site.close(); fx.close();
  res.total = { pass, fail }; console.log(JSON.stringify(res, null, 1)); console.error(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
