/* Timeline tiles RC (ME-045): real-HTTP-cache delivery checks (GPT's rev 2 recheck: fresh/old-cache reload and navigation,
 * ?design=full, the changed module actually executing, mismatched page/module/host combinations, fail-closed fallback).
 * Adapted from phase1/sun-pause-cache.cjs: a real local site server with cache-control max-age=600 and NO Playwright routes
 * (routing disables the browser cache), so Chromium's own HTTP cache decides what is re-fetched. The hub catalogue comes from a
 * local HTTPS fixture through --host-resolver-rules (the committed tl-2026-11-R4 bytes); Google Fonts resolve to nothing.
 * Trees are an exact export plus per-scenario path overrides (a file from another export, or absent):
 *   node phase1/timeline-tiles-rc-cache.cjs <main export> <rev 1 preview export> <RC export> > out.json
 *   (Playwright via NODE_PATH; certificate pair in $CERTS (k.pem, c.pem); no proxy variables.)
 * "New module running" = window.MeTimeline.reapply exists (added by this candidate's timeline.js; main has none).
 * "Host on" = body.tv-on with the viewer started (window.__tvTiles) and no window.__tvDead.
 * "Fail-closed" = window.__tvDead set, no body.tv-on, no host DOM left, released page working (an entry opens and closes). */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const http = require('http'); const https = require('https');
const [MAIN, PREV, RC] = process.argv.slice(2).map(p => path.resolve(p)); const CERTS = process.env.CERTS || '/tmp/certs';
if (!MAIN || !PREV || !RC) { console.error('usage: <main export> <rev 1 preview export> <RC export>'); process.exit(2); }
const EXP = { main: MAIN, prev: PREV, rc: RC };
// a tree: [base export, { path: export name | null (absent) }]
const TREES = {
  main: ['main', {}], prev: ['prev', {}], rc: ['rc', {}],
  neg: ['rc', { 'timeline.html': 'main' }],                     // negative control: main's page (old timeline.js key) while the site serves the new module bytes
  oldmod: ['rc', { 'timeline.js': 'main' }],                    // page new, module old at the new key (e.g. a stale edge copy of timeline.js only)
  nohost: ['rc', { 'timeline-tiles.js': null, 'timeline-tiles.css': null }],   // host files not (yet) served
  prevjs: ['rc', { 'timeline-tiles.js': 'prev' }],              // host script bytes differ from the page's SRI (rev 1 preview bytes, same URL key)
  prevcss: ['rc', { 'timeline-tiles.css': 'prev' }],            // host style sheet bytes differ from the page's SRI
};
let tree = 'main', log = [];
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
const resolve = rel => { const [b, ov] = TREES[tree]; const src = rel in ov ? ov[rel] : b; if (src === null) return null; const base = EXP[src], p = path.join(base, rel);
  return p.startsWith(base) && fs.existsSync(p) && fs.statSync(p).isFile() ? p : null; };
const site = http.createServer((q, r) => { const u = new URL(q.url, 'http://x'); log.push(u.pathname + u.search); const p = resolve(decodeURIComponent(u.pathname).slice(1));
  if (!p) { r.writeHead(404, { 'cache-control': 'no-store' }); return r.end(); }
  r.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream', 'cache-control': 'max-age=600' }); r.end(fs.readFileSync(p)); }).listen(8899, '127.0.0.1');
const CAT = fs.readFileSync(path.join(RC, 'phase1/timeline/catalogue/tl-2026-11-R4.json'));
const fx = https.createServer({ key: fs.readFileSync(path.join(CERTS, 'k.pem')), cert: fs.readFileSync(path.join(CERTS, 'c.pem')) }, (q, r) => {
  const u = new URL(q.url, 'https://x').pathname, H = { 'access-control-allow-origin': '*' };
  if (u.startsWith('/catalogue/timeline/')) { r.writeHead(200, { ...H, 'content-type': 'application/json' }); return r.end(CAT); }
  r.writeHead(404, H); r.end(); }).listen(8443, '127.0.0.1');
const keyOf = (t, f) => { const p = (() => { const o = tree; tree = t; const x = resolve('timeline.html'); tree = o; return x; })(); return (fs.readFileSync(p, 'utf8').match(new RegExp(f.replace(/[.-]/g, '\\$&') + '\\?v=(\\d+)')) || [])[1] || null; };
const KEYS = Object.fromEntries(Object.keys(TREES).map(t => [t, { 'timeline.js': keyOf(t, 'timeline.js'), 'timeline-tiles.js': keyOf(t, 'timeline-tiles.js'), 'timeline-tiles.css': keyOf(t, 'timeline-tiles.css') }]));
const res = { keys: KEYS, scenarios: {} }; let pass = 0, fail = 0;
const ok = (sc, name, cond, detail) => { (res.scenarios[sc].checks ||= []).push({ name, ok: !!cond, detail: detail === undefined ? null : detail }); cond ? pass++ : fail++; console.error(`${cond ? 'PASS' : 'FAIL'}  [${sc}] ${name}${cond ? '' : '  ' + JSON.stringify(detail).slice(0, 300)}`); };
(async () => {
  const b = await chromium.launch({ args: ['--ignore-certificate-errors', '--no-proxy-server',
    '--host-resolver-rules=MAP mother-earth.chadoberholzer.workers.dev 127.0.0.1:8443, MAP fonts.googleapis.com ~NOTFOUND, MAP fonts.gstatic.com ~NOTFOUND'] });
  const URL0 = 'http://127.0.0.1:8899/timeline.html';
  const wait = p => p.waitForFunction(() => (window.__tvTiles || window.__tvDead || document.readyState === 'complete') && window.TL_AXIS && window.TL_AXIS.state !== 'pending', null, { timeout: 20000 })
    .then(() => p.waitForTimeout(400), () => {});
  const state = p => p.evaluate(() => ({ newModule: !!(window.MeTimeline && typeof window.MeTimeline.reapply === 'function'), build: (document.querySelector('[data-build]') || { dataset: {} }).dataset.build || null,
    tvOn: document.body.classList.contains('tv-on'), viewer: !!window.__tvTiles, dead: window.__tvDead || null, hooks: !!window.ME_TL,
    hostDom: document.querySelectorAll('.tv-viewer,.tv-bar,.tv-tile,#tv-full').length, axis: window.TL_AXIS ? window.TL_AXIS.state : null, axisWhy: window.TL_AXIS ? window.TL_AXIS.reason : null,
    marks: document.querySelectorAll('#axis a.mk').length, lists: ['dated', 'finds', 'shelf', 'changes'].filter(id => { const s = document.getElementById(id); return s && !s.hidden && s.offsetParent; }) }));
  const entry = async (sc, p, mode, from) => {   // the released entry path still works (or the host's mode at this width); from: 'list' opens it from the Dated list
    const r = { opened: false, cls: null, closed: false, focus: null, from: from || 'axis' };
    const want = from === 'list' ? '#dated a[href="#e-big5-end-cretaceous"][data-opener="title"]' : '#axis a.mk[data-entry="e-big5-end-cretaceous"]';
    try { await p.click(want, { timeout: 5000 }); await p.waitForTimeout(300);
      Object.assign(r, await p.evaluate(() => { const d = document.getElementById('detail'); return { opened: !!d && !d.hidden, cls: d && d.className }; }));
      await p.click('#d-close', { timeout: 3000 }); await p.waitForTimeout(300);
      Object.assign(r, await p.evaluate(() => { const d = document.getElementById('detail'), a = document.activeElement; return { closed: !!d && d.hidden, focus: a && (a.getAttribute('data-entry') || a.id || a.tagName) }; }));
    } catch (e) { r.error = String(e.message || e).split('\n')[0]; }
    res.scenarios[sc].entry = r;
    ok(sc, `an entry opens${mode ? ' as ' + mode : ''} from the ${r.from} and closes, focus back on its opener`, r.opened && r.closed && r.focus === 'e-big5-end-cretaceous' && (!mode || (r.cls || '').includes(mode)), r); };
  const phase = async (sc, ctx, t, go, desc, prime) => { tree = t; log = []; res.scenarios[sc] = { tree: t, desc, primed: prime || null }; const p = ctx.pages()[0] || await ctx.newPage();
    await go(p); await wait(p); const st = await state(p); res.scenarios[sc].state = st; res.scenarios[sc].served = log.filter(u => /\.(js|css|html)(\?|$)/.test(u)); return { p, st, served: res.scenarios[sc].served }; };
  const prime = async (ctx, t) => { tree = t; log = []; const p = await ctx.newPage(); await p.goto(URL0); await wait(p); return log.filter(u => /\.(js|css|html)(\?|$)/.test(u)); };
  const fetched = (served, f, k) => served.includes(`/${f}?v=${k}`);
  const newRunning = (sc, st, served, t) => { ok(sc, `timeline.js fetched at this page's key (?v=${KEYS[t]['timeline.js']})`, fetched(served, 'timeline.js', KEYS[t]['timeline.js']), served.filter(u => u.startsWith('/timeline.js')));
    ok(sc, 'the new module is executing (MeTimeline.reapply present; data-build 202612192100)', st.newModule && st.build === '202612192100', { newModule: st.newModule, build: st.build }); };
  const hostOn = (sc, st) => ok(sc, 'host on: body.tv-on, viewer started, hooks installed, not retired', st.tvOn && st.viewer && st.hooks && !st.dead, st);
  const failClosed = (sc, st, why) => ok(sc, `fail-closed${why ? ' (' + why + ')' : ''}: host retired, no tv-on, no hooks, no host DOM, axis and lists as released`, !!st.dead && (!why || st.dead === why) && !st.tvOn && !st.hooks && st.hostDom === 0 && st.axis === 'on' && st.marks > 0 && st.lists.length === 4, st);
  const released = (sc, st, served) => ok(sc, 'released page: host files not requested, no viewer, no tv-on', !served.some(u => /timeline-tiles\./.test(u)) && !st.viewer && !st.tvOn && st.hostDom === 0, { served: served.filter(u => /timeline-tiles/.test(u)), st });
  const W = w => ({ viewport: { width: w, height: w <= 720 ? 844 : 900 }, reducedMotion: 'reduce' });
  const run = async (sc, w, t, how, desc, primeWith, body) => { const ctx = await b.newContext(W(w)); let pr = null; if (primeWith) { pr = await prime(ctx, primeWith); }
    const go = how === 'reload' ? p => p.reload() : p => p.goto(URL0 + how); const { p, st, served } = await phase(sc, ctx, t, go, desc, pr && { tree: primeWith, served: pr }); await body(p, st, served); await ctx.close(); };
  // A–E: the candidate as a visitor gets it
  await run('A fresh RC, 1440', 1440, 'rc', '', 'new context, RC, no cache', null, async (p, st, sv) => { newRunning('A fresh RC, 1440', st, sv, 'rc'); hostOn('A fresh RC, 1440', st);
    ok('A fresh RC, 1440', 'host files fetched at the page keys', fetched(sv, 'timeline-tiles.css', KEYS.rc['timeline-tiles.css']) && fetched(sv, 'timeline-tiles.js', KEYS.rc['timeline-tiles.js']), sv.filter(u => /timeline-tiles/.test(u))); await entry('A fresh RC, 1440', p, 'tlpanel'); });
  await run('A2 fresh RC, 1024', 1024, 'rc', '', 'new context, RC, no cache', null, async (p, st, sv) => { newRunning('A2 fresh RC, 1024', st, sv, 'rc'); hostOn('A2 fresh RC, 1024', st); await entry('A2 fresh RC, 1024', p, 'tlinline'); });
  await run('A3 fresh RC, 390', 390, 'rc', '', 'new context, RC, no cache', null, async (p, st, sv) => { newRunning('A3 fresh RC, 390', st, sv, 'rc'); hostOn('A3 fresh RC, 390', st); await entry('A3 fresh RC, 390', p, 'tlsheet'); });
  await run('B old cache (main), reload, RC', 1440, 'rc', 'reload', 'main primed, site switched to the RC, reload', 'main', async (p, st, sv) => { const sc = 'B old cache (main), reload, RC';
    ok(sc, 'the page itself was revalidated (timeline.html served)', sv.includes('/timeline.html'), sv.slice(0, 4)); newRunning(sc, st, sv, 'rc'); hostOn(sc, st); await entry(sc, p, 'tlpanel'); });
  await run('C old cache (main), new page URL, RC', 1440, 'rc', '?from=cache-check', 'main primed, RC, navigation to a new page URL', 'main', async (p, st, sv) => { const sc = 'C old cache (main), new page URL, RC';
    newRunning(sc, st, sv, 'rc'); hostOn(sc, st); await entry(sc, p, 'tlpanel'); });
  await run('D fresh ?design=full, RC', 1440, 'rc', '?design=full', 'new context, RC, real ?design=full', null, async (p, st, sv) => { const sc = 'D fresh ?design=full, RC';
    released(sc, st, sv); newRunning(sc, st, sv, 'rc'); await entry(sc, p, 'tlpanel'); });
  await run('D2 fresh ?design=full, RC, 1024', 1024, 'rc', '?design=full', 'new context, RC, real ?design=full at 1024 (released panel, not inline)', null, async (p, st, sv) => { const sc = 'D2 fresh ?design=full, RC, 1024';
    released(sc, st, sv); newRunning(sc, st, sv, 'rc'); await entry(sc, p, 'tlpanel'); });
  await run('E old cache (main), ?design=full, RC', 1440, 'rc', '?design=full', 'main primed, RC, real ?design=full', 'main', async (p, st, sv) => { const sc = 'E old cache (main), ?design=full, RC';
    released(sc, st, sv); newRunning(sc, st, sv, 'rc'); await entry(sc, p, 'tlpanel'); });
  await run('E2 old cache (RC host), ?design=full, RC', 1440, 'rc', '?design=full', 'RC primed (host files cached), real ?design=full', 'rc', async (p, st, sv) => { const sc = 'E2 old cache (RC host), ?design=full, RC';
    ok(sc, 'released page from cache: no host code runs, no viewer, no tv-on, no host DOM', !st.viewer && !st.tvOn && st.hostDom === 0 && !st.hooks, st); ok(sc, 'the new module is executing', st.newModule && st.build === '202612192100', st); await entry(sc, p, 'tlpanel'); });
  // F, N: what the cache can keep (attributed, expected old behaviour)
  await run('F old page still cached (main)', 1440, 'rc', '', 'main primed, RC, same URL within max-age', 'main', async (p, st, sv) => { const sc = 'F old page still cached (main)';
    ok(sc, 'nothing re-fetched: the visitor still has exact main, whole (old module, no host)', !sv.includes('/timeline.html') && !sv.some(u => u.startsWith('/timeline.js') || /timeline-tiles/.test(u)) && !st.newModule && !st.tvOn, { sv, st }); await entry(sc, p, 'tlpanel'); });
  await run('N negative control: old key, old cache, reload', 1440, 'neg', 'reload', "as B, but the page keeps main's timeline.js key while the site serves the new bytes", 'main', async (p, st, sv) => { const sc = 'N negative control: old key, old cache, reload';
    ok(sc, 'the cached released timeline.js is reused (its URL not re-fetched) and the new module is NOT running', !fetched(sv, 'timeline.js', KEYS.neg['timeline.js']) && !st.newModule, { sv: sv.filter(u => u.startsWith('/timeline.js')), st }); });
  // G–K: mismatched page / module / host combinations must fail closed to the released page
  await run('G page new, module old', 1440, 'oldmod', '', "RC page with main's timeline.js bytes at the new key", null, async (p, st, sv) => { const sc = 'G page new, module old';
    ok(sc, 'the old module is what runs (no MeTimeline)', !st.newModule, st);
    ok(sc, "host retired ('page structure': no MeTimeline), no tv-on, no hooks, no host DOM", st.dead === 'host: page structure' && !st.tvOn && !st.hooks && st.hostDom === 0, st);
    ok(sc, "released mismatch guard: axis off with reason 'build', all four lists shown (as timeline-mixed-assets 'new page + OLD script')", st.axis === 'off' && st.axisWhy === 'build' && st.lists.length === 4, st);
    await entry(sc, p, 'tlpanel', 'list'); });
  await run('H old private-preview cache (rev 1 host), reload, RC', 1440, 'rc', 'reload', 'rev 1 preview (1ee7d2aa) primed: same host keys, different bytes; site switched to the RC, reload', 'prev', async (p, st, sv) => { const sc = 'H old private-preview cache (rev 1 host), reload, RC';
    newRunning(sc, st, sv, 'rc'); res.scenarios[sc].host_refetched = sv.filter(u => /timeline-tiles/.test(u));
    ok(sc, 'host on with the RC host, or fail-closed if the rev 1 host bytes came from cache (SRI mismatch)', (st.tvOn && st.viewer && !st.dead) || (!!st.dead && !st.tvOn && st.hostDom === 0), { st, host: res.scenarios[sc].host_refetched }); await entry(sc, p, st.tvOn ? 'tlpanel' : 'tlpanel'); });
  await run('H2 old private-preview cache, same URL within max-age', 1440, 'rc', '?nav=2', 'rev 1 preview primed, RC, navigation to a new page URL (host URLs unchanged, may be served from cache)', 'prev', async (p, st, sv) => { const sc = 'H2 old private-preview cache, same URL within max-age';
    newRunning(sc, st, sv, 'rc'); res.scenarios[sc].host_refetched = sv.filter(u => /timeline-tiles/.test(u));
    const cached = !res.scenarios[sc].host_refetched.length;
    ok(sc, cached ? 'rev 1 host bytes from cache fail the RC page SRI: fail-closed (script or style sheet)' : 'host re-fetched: host on', cached ? (!!st.dead && !st.tvOn && st.hostDom === 0 && !st.hooks) : (st.tvOn && !st.dead), { st, host: res.scenarios[sc].host_refetched }); await entry(sc, p, 'tlpanel'); });
  await run('I host files missing', 1440, 'nohost', '', 'RC page and module; host files 404', null, async (p, st, sv) => { const sc = 'I host files missing'; newRunning(sc, st, sv, 'nohost'); failClosed(sc, st, 'style sheet'); await entry(sc, p, 'tlpanel'); });
  await run('I2 host files missing, 390', 390, 'nohost', '', 'as I at 390 (released sheet)', null, async (p, st, sv) => { const sc = 'I2 host files missing, 390'; failClosed(sc, st, 'style sheet'); await entry(sc, p, 'tlsheet'); });
  await run('J host script bytes differ (SRI)', 1440, 'prevjs', '', 'RC page; timeline-tiles.js = rev 1 bytes at the same key', null, async (p, st, sv) => { const sc = 'J host script bytes differ (SRI)'; newRunning(sc, st, sv, 'prevjs'); failClosed(sc, st, 'script'); await entry(sc, p, 'tlpanel'); });
  await run('K host style sheet bytes differ (SRI)', 1440, 'prevcss', '', 'RC page; timeline-tiles.css = rev 1 bytes at the same key', null, async (p, st, sv) => { const sc = 'K host style sheet bytes differ (SRI)'; newRunning(sc, st, sv, 'prevcss'); failClosed(sc, st, 'style sheet');
    ok(sc, 'the host script is never requested when its style sheet fails', !sv.some(u => u.startsWith('/timeline-tiles.js')), sv.filter(u => /timeline-tiles/.test(u))); await entry(sc, p, 'tlpanel'); });
  await b.close(); site.close(); fx.close();
  res.total = { pass, fail }; console.log(JSON.stringify(res, null, 1)); console.error(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
