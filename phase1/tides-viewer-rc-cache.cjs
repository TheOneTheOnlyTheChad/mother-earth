/* Tides viewer RC: real-HTTP-cache delivery checks (GPT's preview review: fresh and old-cache reload and navigation, ?design=full,
 * the intended host actually running, integrity and missing-asset fallback, old page kept whole while cached, mixed states never shown).
 * Adapted from phase1/timeline-tiles-rc-cache.cjs: a real local site server with cache-control max-age=600 (GitHub Pages' header) and
 * NO Playwright routes (routing disables the browser cache), so Chromium's own HTTP cache decides what is re-fetched. globe.gl 2.45.0 comes
 * from a local HTTPS fixture mapped to unpkg.com with --host-resolver-rules; Google Fonts resolve to nothing.
 *   node phase1/tides-viewer-rc-cache.cjs <main export> <RC export> <dir with altered host bytes> > out.json
 *   (Playwright via NODE_PATH; certificate pair in $CERTS (k.pem, c.pem); globe.gl via NODE_PATH; no proxy variables.)
 * "Host on"  = window.__tdv.state 'on', body.tdv-on, the readout and explanation inside .tdv-say, the aside named "Cross-section".
 * "Released" = no body.tdv-on/tdv-flat, readout and explanation in the aside, its released name, no .tdv-say (host absent or dead).
 * Every scenario must be exactly one of those two (never a mixed state), and the controls must work (preset 90 → 90°, readout says so). */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const http = require('http'); const https = require('https');
const [MAIN, RC, BAD] = process.argv.slice(2).map(p => path.resolve(p)); const CERTS = process.env.CERTS || '/tmp/certs';
if (!MAIN || !RC || !BAD) { console.error('usage: <main export> <RC export> <dir with altered tides-viewer.js/.css>'); process.exit(2); }
const EXP = { main: MAIN, rc: RC, bad: BAD };
const TREES = {   // [base export, { path: export name | null (absent) }]
  main: ['main', {}], rc: ['rc', {}],
  neg: ['rc', { 'tides.html': 'main' }],                                    // negative control: main's page while the site serves the RC (host files present)
  nohost: ['rc', { 'tides-viewer.js': null, 'tides-viewer.css': null }],    // host files not served
  nojs: ['rc', { 'tides-viewer.js': null }],                               // style sheet served, script missing
  badjs: ['rc', { 'tides-viewer.js': 'bad' }],                             // script bytes differ from the page's SRI
  badcss: ['rc', { 'tides-viewer.css': 'bad' }],                           // style sheet bytes differ from the page's SRI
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
const keyOf = (t, f) => { const o = tree; tree = t; const p = resolve('tides.html'); tree = o; return (fs.readFileSync(p, 'utf8').match(new RegExp(f.replace(/[.-]/g, '\\$&') + '\\?v=(\\d+)')) || [])[1] || null; };
const KEYS = Object.fromEntries(['main', 'rc'].map(t => [t, Object.fromEntries(['tides.js', 'tides-model.js', 'tides.css', 'tides-viewer.js', 'tides-viewer.css'].map(f => [f, keyOf(t, f)]))]));
const res = { keys: KEYS, scenarios: {} }; let pass = 0, fail = 0;
const ok = (sc, name, cond, detail) => { (res.scenarios[sc].checks ||= []).push({ name, ok: !!cond, detail: detail === undefined ? null : detail }); cond ? pass++ : fail++; console.error(`${cond ? 'PASS' : 'FAIL'}  [${sc}] ${name}${cond ? '' : '  ' + JSON.stringify(detail).slice(0, 500)}`); };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--ignore-certificate-errors', '--no-proxy-server',
    '--host-resolver-rules=MAP unpkg.com 127.0.0.1:8443, MAP fonts.googleapis.com ~NOTFOUND, MAP fonts.gstatic.com ~NOTFOUND'] });
  const URL0 = 'http://127.0.0.1:8899/tides.html';
  const wait = async p => { await p.waitForFunction(() => window.TIDES && TIDES.state().three !== 'starting', null, { timeout: 30000 }).catch(() => {}); await p.waitForTimeout(2500); };
  const state = p => p.evaluate(() => ({ host: window.__tdv ? window.__tdv.state : 'absent', why: window.__tdv ? window.__tdv.why : null, on: document.body.classList.contains('tdv-on'), flat: document.body.classList.contains('tdv-flat'),
    rd: document.getElementById('td-readout').parentElement.className, ex: document.getElementById('td-explain').parentElement.className, says: document.querySelectorAll('.tdv-say').length,
    label: document.querySelector('.td-side').getAttribute('aria-label'), three: window.TIDES ? TIDES.state().three : null, bootstrap: /Tides viewer \(layout host\)/.test([...document.scripts].map(s => s.textContent).join('')),
    cssApplied: getComputedStyle(document.querySelector('.tdmain')).maxWidth }));
  const isOn = s => s.host === 'on' && s.on && s.rd === 'tdv-say' && s.ex === 'tdv-say' && s.says === 1 && s.label === 'Cross-section';
  const isReleased = s => s.host !== 'on' && !s.on && !s.flat && s.rd === 'td-side' && s.ex === 'td-side' && s.says === 0 && s.label === 'Cross-section and explanation';
  const controls = async (sc, p) => { await p.click('[data-preset="90"]'); await p.waitForTimeout(300); const r = await p.evaluate(() => [TIDES.state().deg, document.getElementById('td-readout').textContent]);
    ok(sc, 'controls work: First quarter → 90°, readout says so', r[0] === 90 && /90°/.test(r[1]), r); };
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
  const hostOn = (sc, st, sv) => { ok(sc, `host on and fetched at the page's keys (?v=${KEYS.rc['tides-viewer.js']})`, isOn(st) && fetched(sv, 'tides-viewer.css', KEYS.rc['tides-viewer.css']) && fetched(sv, 'tides-viewer.js', KEYS.rc['tides-viewer.js']), { st, sv }); };
  const releasedNoHost = (sc, st, sv) => ok(sc, 'released page and no host file requested', isReleased(st) && !sv.some(u => /tides-viewer\./.test(u)), { st, host: sv.filter(u => /tides-viewer/.test(u)) });

  // A: the candidate as a fresh visitor gets it
  for (const w of [1440, 1024, 390]) await run(`A fresh RC, ${w}`, w, 'rc', '', 'new context, RC, no cache', null, async (p, st, sv) => { const sc = `A fresh RC, ${w}`;
    ok(sc, 'the RC page with its bootstrap', st.bootstrap); hostOn(sc, st, sv); ok(sc, '3-D scene running', st.three === 'ok', st.three); coherent(sc, st); await controls(sc, p); });
  await run('A4 fresh RC, 1440, no WebGL', 1440, 'rc', '', 'new context, RC, WebGL refused', null, async (p, st, sv) => { const sc = 'A4 fresh RC, 1440, no WebGL';
    hostOn(sc, st, sv); ok(sc, 'no-3-D: tdv-flat set', st.flat && st.three === 'none', st); coherent(sc, st); await controls(sc, p); }, { noWebGL: true });
  // B, C: old cache (main) then the RC
  await run('B old cache (main), reload, RC', 1440, 'rc', 'reload', 'main primed, site switched to the RC, reload', ['main'], async (p, st, sv) => { const sc = 'B old cache (main), reload, RC';
    ok(sc, 'the page itself was revalidated (tides.html served)', sv.includes('/tides.html'), sv.slice(0, 4)); hostOn(sc, st, sv); coherent(sc, st); await controls(sc, p); });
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
    ok(sc, 'nothing re-fetched; the cached main page runs whole: no bootstrap, released page', !sv.includes('/tides.html') && !st.bootstrap && isReleased(st) && st.host === 'absent', { st, sv }); coherent(sc, st); await controls(sc, p); });
  // N: negative control: main's page with the RC's files on the site
  await run('N negative control: main page, RC files on the site', 1440, 'neg', '', 'new context, main tides.html while the host files exist', null, async (p, st, sv) => { const sc = 'N negative control: main page, RC files on the site';
    releasedNoHost(sc, st, sv); ok(sc, 'so the bootstrap is what delivers the host', !st.bootstrap); coherent(sc, st); await controls(sc, p); });
  // R: rollback shape: main page after the RC host was cached
  await run('R main page after the RC host was cached (rollback shape)', 1440, 'main', '?from=rollback', 'RC primed (host cached), site switched to main, new page URL', ['rc'], async (p, st, sv) => { const sc = 'R main page after the RC host was cached (rollback shape)';
    ok(sc, 'released page; cached host files are never used without the bootstrap', isReleased(st) && st.host === 'absent' && !sv.some(u => /tides-viewer/.test(u)), { st, sv }); coherent(sc, st); await controls(sc, p); });
  // I, J, K, L: missing or altered host files (expected fallback, not a mixed state)
  for (const w of [1440, 390]) await run(`I host files missing, ${w}`, w, 'nohost', '', 'RC page, both host files 404', null, async (p, st, sv) => { const sc = `I host files missing, ${w}`;
    ok(sc, 'expected fallback: released page; the script is never requested (it waits for the style sheet)', isReleased(st) && !sv.includes(`/tides-viewer.js?v=${KEYS.rc['tides-viewer.js']}`), { st, sv: sv.filter(u => /tides-viewer/.test(u)) }); coherent(sc, st); await controls(sc, p); });
  await run('J host script bytes differ (SRI)', 1440, 'badjs', '', 'RC page, script bytes altered', null, async (p, st, sv) => { const sc = 'J host script bytes differ (SRI)';
    ok(sc, 'expected fallback: script requested and refused by SRI; released page; style sheet inert', isReleased(st) && st.host === 'absent' && sv.includes(`/tides-viewer.js?v=${KEYS.rc['tides-viewer.js']}`), { st }); coherent(sc, st); await controls(sc, p); });
  await run('K host style sheet bytes differ (SRI)', 1440, 'badcss', '', 'RC page, style sheet bytes altered', null, async (p, st, sv) => { const sc = 'K host style sheet bytes differ (SRI)';
    ok(sc, 'expected fallback: style sheet refused; the script is never requested; released page', isReleased(st) && st.host === 'absent' && !sv.includes(`/tides-viewer.js?v=${KEYS.rc['tides-viewer.js']}`), { st, sv: sv.filter(u => /tides-viewer/.test(u)) }); coherent(sc, st); await controls(sc, p); });
  await run('L style sheet served, script missing', 1440, 'nojs', '', 'RC page, script 404', null, async (p, st, sv) => { const sc = 'L style sheet served, script missing';
    ok(sc, 'expected fallback: the style sheet alone changes nothing (max-width as released, no class)', isReleased(st) && st.host === 'absent' && st.cssApplied === '1320px', st); coherent(sc, st); await controls(sc, p); });
  res.summary = { pass, fail }; console.log(JSON.stringify(res, null, 1)); console.error(`\n${pass} passed, ${fail} failed`);
  await b.close(); site.close(); fx.close(); process.exit(fail ? 1 : 0);
})();
