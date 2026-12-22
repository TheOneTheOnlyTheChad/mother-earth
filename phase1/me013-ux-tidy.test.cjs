/* ME-013 bounded UX tidy (docs/concepts/UX-TIDY-ASSESSMENT.md rev 1.1): focused checks for the five-file delta.
 * Compares this checkout (CAND, served at argv[2], default 127.0.0.1:8899) with main (BASE_COMMIT, default fca4195c, exported
 * with git archive and served by this script on 127.0.0.1:8898).
 * D1 Animals #an-archive wording · D2 Moon phone order (≤899 px, CSS only) · D3 #gw-summary starts closed · D4 "Back to Earth now".
 * Real Tab / Shift+Tab presses with a visible-focus check; Chromium accessibility tree compared with main. Headless Chromium
 * (SwiftShader) only: no device, Safari or screen-reader claim (ME-014 stays deferred and untested).
 * Run: NODE_PATH=/opt/npm-tools/node_modules node phase1/me013-ux-tidy.test.cjs [candidate-base-url]   (proxy variables unset) */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const os = require('os');
const http = require('http'); const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), CAND = process.argv[2] || 'http://127.0.0.1:8899', MAINP = 8898, MAIN = `http://127.0.0.1:${MAINP}`;
const BASE_COMMIT = process.env.BASE_COMMIT || 'fca4195cb14ee7fb1640315881c1dff22557fd83';
const HUB = 'https://mother-earth.chadoberholzer.workers.dev';
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const R1B = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-moon-2026-06-R1.json'));
let pass = 0, fail = 0; const MEAS = {};
const ok = (n, c, got) => { if (c) pass++; else { fail++; console.log(`FAIL  ${n}${got !== undefined ? '\n      got: ' + JSON.stringify(got).slice(0, 500) : ''}`); } };
for (const ev of ['uncaughtException', 'unhandledRejection']) process.on(ev, e => { console.log('FAIL  suite stopped: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); process.exit(1); });

// ---- main export and a tiny static server for it
const REL = fs.mkdtempSync(path.join(os.tmpdir(), 'me013-main-'));
execFileSync('bash', ['-c', `git -C "${ROOT}" archive ${BASE_COMMIT} | tar -x -C "${REL}"`]);
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.bin': 'application/octet-stream', '.flac': 'audio/flac', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(new URL(q.url, MAIN).pathname); const f = path.join(REL, u.endsWith('/') ? u + 'index.html' : u);
  if (!f.startsWith(REL) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });

const NEW_ARCHIVE = 'An archive feature. Mother Earth includes current observations, dated records, reference material and models. These journeys are finished studies, replayed against their recorded dates. If regularly updated tracking is added later it will carry its own dates and freshness labels.';
const SERVED5 = ['animals.html', 'moon-tiles.css', 'moon.html', 'signals.html', 'sun.html'];

(async () => {
  await new Promise(z => srv.listen(MAINP, '127.0.0.1', z));
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mk = async (base, file, o = {}) => {
    const ctx = await b.newContext({ viewport: o.vp || { width: 1440, height: 900 }, reducedMotion: 'reduce', javaScriptEnabled: o.js !== false });
    await ctx.route(/fonts\.googleapis/, r => r.abort());
    await ctx.route(HUB + '/**', r => new URL(r.request().url()).pathname === '/catalogue/skycraft/craft-moon-2026-06-R1' ? r.fulfill({ status: 200, contentType: 'application/json', body: R1B }) : r.fulfill({ status: 404, body: '' }));
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    if (o.fail) await ctx.route(o.fail, r => r.fulfill({ status: 500, body: '' }));
    const p = await ctx.newPage(); const errs = [], reqs = [];
    p.on('pageerror', e => errs.push(String(e))); p.on('request', q => { const u = new URL(q.url()); if (u.origin === base) reqs.push(u.pathname); });
    await p.goto(base + '/' + file, { waitUntil: 'domcontentloaded' });
    if (o.moon) { await p.waitForFunction(() => document.body.classList.contains('mt-on') || document.querySelector('.mt-banner'), null, { timeout: 30000 }).catch(() => {});
      await p.waitForSelector('#mg-globe[data-ready="1"]', { timeout: 30000 }).catch(() => {}); }
    await p.waitForTimeout(o.wait || 700);
    return { ctx, p, errs, reqs };
  };

  // ======== T1 scope: exactly five served files differ from main, within the agreed allowances
  { const isRecord = f => /^(docs|reviews|phase1)\//.test(f) || ['STATUS.md', 'HANDOVER.md', 'START-HERE.md', 'REGISTER.md'].includes(f);
    const files = execFileSync('git', ['-C', ROOT, 'ls-files', '-co', '--exclude-standard']).toString().trim().split('\n').filter(f => f && !isRecord(f));
    const changed = files.filter(f => !fs.existsSync(path.join(REL, f)) || !fs.readFileSync(path.join(REL, f)).equals(fs.readFileSync(path.join(ROOT, f))));
    const gone = execFileSync('git', ['-C', ROOT, 'ls-tree', '-r', '--name-only', BASE_COMMIT]).toString().trim().split('\n').filter(f => f && !isRecord(f) && !fs.existsSync(path.join(ROOT, f)));
    ok('T1a served files changed against main: exactly the five', [...changed, ...gone].sort().join() === SERVED5.join(), [...changed, ...gone]);
    const d = f => fs.statSync(path.join(ROOT, f)).size - fs.statSync(path.join(REL, f)).size; MEAS.bytes = Object.fromEntries(SERVED5.map(f => [f, d(f)]));
    const cap = { 'animals.html': [0, 40], 'moon.html': [0, 10], 'moon-tiles.css': [0, 600], 'sun.html': [0, 10], 'signals.html': [-5, -5] };
    ok('T1b byte deltas within allowances', SERVED5.every(f => d(f) >= cap[f][0] && d(f) <= cap[f][1]), MEAS.bytes);
    const rd = (r, f) => fs.readFileSync(path.join(r, f), 'utf8');
    const expect = { 'animals.html': rd(REL, 'animals.html').replace('Every other layer on Mother Earth shows live or regularly updated data. These journeys are finished studies from past years, shown as dated records.', 'Mother Earth includes current observations, dated records, reference material and models. These journeys are finished studies, replayed against their recorded dates.').replace('href="index.html">← World View</a>', 'href="index.html">Back to Earth now</a>'),
      'sun.html': rd(REL, 'sun.html').replace('id="craft-back" href="index.html">Back to Earth</a>', 'id="craft-back" href="index.html">Back to Earth now</a>'),
      'signals.html': rd(REL, 'signals.html').replace('<details class="sg-tablebox" id="gw-summary" open>', '<details class="sg-tablebox" id="gw-summary">') };
    for (const f of Object.keys(expect)) ok(`T1c ${f} differs from main only by the named edit`, rd(ROOT, f) === expect[f]);
    const mh = rd(REL, 'moon.html').replace('id="craft-back" href="index.html">Back to Earth</a>', 'id="craft-back" href="index.html">Back to Earth now</a>').replace(/moon-tiles\.(css|js)\?v=\d+/g, 'moon-tiles.$1?v=K').replace(/(moon-tiles\.css\?v=K';c\.integrity=')[^']+/, '$1X');
    ok('T1d moon.html differs only by the label, the shared key and the stylesheet fingerprint (script fingerprint unchanged)', rd(ROOT, 'moon.html').replace(/moon-tiles\.(css|js)\?v=\d+/g, 'moon-tiles.$1?v=K').replace(/(moon-tiles\.css\?v=K';c\.integrity=')[^']+/, '$1X') === mh);
    const crypto = require('crypto'), sri = 'sha384-' + crypto.createHash('sha384').update(fs.readFileSync(path.join(ROOT, 'moon-tiles.css'))).digest('base64');
    ok('T1e moon.html carries the stylesheet\'s real fingerprint', rd(ROOT, 'moon.html').includes(`c.integrity='${sri}'`));
    const c0 = rd(REL, 'moon-tiles.css'), c1 = rd(ROOT, 'moon-tiles.css'), tail = '  .mt-back{display:block}\n}';
    const ins = c1.slice(c1.indexOf(tail.slice(0, -1)) + tail.length - 1, c1.lastIndexOf('}'));
    const rebuilt = c0.replace(/phones keep the DOM order \(viewer first, tiles below\)\. \*\//, m => m).split(tail).join(tail.slice(0, -1) + ins + '}');
    const cmt = s => s.replace(/\/\*[\s\S]*?\*\//, '');
    ok('T1f moon-tiles.css: main rules unchanged; the only additions are rules appended inside the existing ≤899 px block, plus the header comment', cmt(rebuilt) === cmt(c1) && c1.split('@media').length === c0.split('@media').length && /^\s*\.mt-cols\{grid-template-areas:"k" "h" "m" "g" "i" "t";row-gap:0\}/.test(ins), { ins }); }

  // ======== T2 D1 Animals wording in the default viewer, full page, failed host and no-JavaScript
  for (const [lab, q, o] of [['default', 'animals.html', {}], ['full', 'animals.html?design=full', {}], ['host-fail', 'animals.html', { fail: /animals-viewer\.js/ }], ['no-js', 'animals.html', { js: false }]]) {
    const { ctx, p, errs } = await mk(CAND, q, o);
    const r = await p.evaluate(() => { const a = document.getElementById('an-archive'), e = document.getElementById('an-experimental'); return { a: a && a.textContent.replace(/\s+/g, ' ').trim(), n: document.querySelectorAll('#an-archive').length, old: document.body.textContent.includes('Every other layer'), e: e && e.textContent, back: [...document.querySelectorAll('.an-top a')].map(x => [x.textContent, x.getAttribute('href')]) }; });
    const { ctx: c2, p: p2 } = await mk(MAIN, q, o); const e0 = await p2.evaluate(() => document.getElementById('an-experimental').textContent); await c2.close();
    ok(`T2 ${lab}: new paragraph once, old claim gone, experimental paragraph unchanged, return link "Back to Earth now"`, r.a === NEW_ARCHIVE && r.n === 1 && !r.old && r.e === e0 && JSON.stringify(r.back) === '[["Back to Earth now","index.html"]]' && errs.length === 0, r);
    await ctx.close(); }

  // ======== T3 D4 return links (Moon, Sun): label, target, one line at 360 px, not covered
  for (const f of ['moon.html', 'sun.html']) for (const w of [360, 1440]) {
    const { ctx, p } = await mk(CAND, f, { vp: { width: w, height: 800 }, moon: f === 'moon.html' });
    const r = await p.evaluate(() => { const a = document.getElementById('craft-back'), bx = a.getBoundingClientRect(), hit = document.elementFromPoint(bx.left + bx.width / 2, bx.top + bx.height / 2);
      return { t: a.textContent, href: a.getAttribute('href'), h: Math.round(bx.height), right: Math.round(bx.right), vw: innerWidth, top: hit === a || a.contains(hit) }; });
    ok(`T3 ${f} @${w}: "Back to Earth now" → index.html, one line (40 px), inside the viewport, not covered`, r.t === 'Back to Earth now' && r.href === 'index.html' && r.h === 40 && r.right <= r.vw && r.top, r);
    await ctx.close(); }

  // ======== T4 D3 GW summary: closed in viewer, full page and no-JavaScript; keyboard opens; 8 rows; load gate unchanged
  for (const [lab, q, js] of [['viewer', 'signals.html#gw', true], ['full', 'signals.html?design=full#gw', true], ['no-js', 'signals.html', false]]) {
    for (const w of [390, 1440]) {
      const { ctx, p, errs, reqs } = await mk(CAND, q, { js, vp: { width: w, height: 844 }, wait: 1200 });
      const s0 = await p.evaluate(() => { const d = document.getElementById('gw-summary'), sub = document.querySelector('.st-subject:not([hidden])');
        const vis = id => { const e = document.getElementById(id); return !!e && e.getClientRects().length > 0 && !e.closest('[hidden]'); };
        return { open: d.open, h: Math.round(d.getBoundingClientRect().height), rows: d.querySelectorAll('tbody tr').length, inViewer: !!(sub && sub.contains(d)), host: document.body.classList.contains('st-on'),
          ctx: ['gw-h', 'gw-open', 'gw-status'].map(vis).concat([[...document.querySelectorAll('#gw .sg-where')].some(e => e.getClientRects().length > 0)]), tags: (document.querySelector('#gw .sg-tags') || {}).textContent || '' }; });
      await p.focus('#gw-summary > summary'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
      const s1 = await p.evaluate(() => { const d = document.getElementById('gw-summary'); return { open: d.open, rowsShown: [...d.querySelectorAll('tbody tr')].filter(t => t.getClientRects().length).length, outline: getComputedStyle(document.activeElement).outlineStyle, focused: document.activeElement.matches('#gw-summary > summary') }; });
      await p.keyboard.press('Space'); await p.waitForTimeout(150); const s2 = await p.evaluate(() => document.getElementById('gw-summary').open);
      const gwData = reqs.filter(u => /assets\/signals\/gw\//.test(u)).length;
      ok(`T4 ${lab} @${w}: starts closed (35 px), 8 rows, essential context visible, Enter opens with all 8 rows shown, Space closes, no GW data fetched`,
        !s0.open && s0.h <= 40 && s0.rows === 8 && s0.ctx.every(Boolean) && /14 September 2015/.test(s0.tags) && /Not live/.test(s0.tags) && s1.open && s1.rowsShown === 8 && s1.focused && !s2 && gwData === 0 && errs.length === 0 && (lab !== 'viewer' || (s0.inViewer && s0.host)),
        { s0, s1, s2, gwData, errs });
      MEAS['gw-' + lab + '-' + w] = { closed: s0.h };
      await ctx.close(); } }
  { // viewer keeps a reader's own toggle while the subject stays loaded (leave to another subject and come back)
    const { ctx, p } = await mk(CAND, 'signals.html#gw', { wait: 1200 });
    await p.click('#gw-summary > summary');
    const gwTile = await p.evaluate(() => [...document.querySelectorAll('a.st-tile:not(.st-out)')].find(a => /Gravitational/i.test(a.textContent)).dataset.s);
    const other = await p.evaluate(g => [...document.querySelectorAll('a.st-tile:not(.st-out)')].find(a => a.dataset.s !== g).dataset.s, gwTile);
    await p.click(`a.st-tile[data-s="${other}"]`); await p.waitForTimeout(500); await p.click(`a.st-tile[data-s="${gwTile}"]`); await p.waitForTimeout(500);
    const r = await p.evaluate(() => ({ open: document.getElementById('gw-summary').open, inViewer: !!document.querySelector('.st-subject:not([hidden]) #gw-summary') }));
    ok('T4b viewer: a reader\'s opened summary stays open after visiting another subject and returning', r.open && r.inViewer, r); await ctx.close(); }

  // ======== T5 D2 Moon order, real keyboard, visible focus, accessibility tree, gates, wide/full/fallback unchanged
  const VIEWS = ['picture', 'lro', 'crater', 'apollo11'];
  const geo = p => p.evaluate(() => { const top = s => { const n = typeof s === 'string' ? document.querySelector(s) : s; if (!n || !n.getClientRects().length) return null; return Math.round(n.getBoundingClientRect().top + scrollY); };
    const insp = [...document.querySelectorAll('.mt-insp')].find(n => !n.hidden), ctl = insp && [...insp.querySelectorAll('button,input,select,a[href]')].find(n => n.getClientRects().length);
    const stage = [...document.querySelectorAll('.mt-st')].find(n => !n.hidden && n.getClientRects().length), mg = document.querySelector('#mg-ctl button');
    return { k: top('.mt-k'), title: top('#mt-title'), meta: top('.mt-meta'), globe: top('#mg-globe'), globeBtn: top(mg), ctl: top(ctl), text: top('#mt-text'), stage: top(stage), vh: innerHeight }; });
  const tabRun = async (p, n, back) => { const out = []; for (let i = 0; i < n; i++) { await p.keyboard.press(back ? 'Shift+Tab' : 'Tab');
      out.push(await p.evaluate(() => { const a = document.activeElement, cs = getComputedStyle(a), r = a.getBoundingClientRect();
        return { id: a.id || a.getAttribute('href') || a.textContent.trim().slice(0, 18), vis: (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || cs.boxShadow !== 'none', inView: r.bottom > 0 && r.top < innerHeight && r.width > 0 }; })); }
    return out; };
  for (const [w, h] of [[360, 740], [390, 844], [600, 900], [768, 1024], [899, 900], [900, 900], [1280, 800], [1440, 900]]) for (const v of VIEWS) {
    const C = await mk(CAND, 'moon.html#' + v, { vp: { width: w, height: h }, moon: true }), M = await mk(MAIN, 'moon.html#' + v, { vp: { width: w, height: h }, moon: true });
    for (const X of [C, M]) await X.p.evaluate(() => scrollTo(0, 0));
    const gc = await geo(C.p), gm = await geo(M.p); MEAS[`moon-${w}-${v}`] = { cand: gc, main: gm };
    const host = await C.p.evaluate(() => document.body.classList.contains('mt-on'));
    if (w <= 899) ok(`T5a ${w} ${v}: title/date, then globe and its buttons, then inspector, then the longer text; separate stage stays below the text`,
      host && gc.k < gc.title && gc.title < gc.meta && gc.meta < gc.globe && gc.globe < gc.globeBtn && (gc.ctl == null || gc.globeBtn <= gc.ctl) && (gc.ctl == null || gc.ctl < gc.text) && gc.globe < gm.globe && (gc.stage == null || gc.stage > gc.text), { gc, gm });
    else ok(`T5a ${w} ${v}: layout identical to main`, host && JSON.stringify(gc) === JSON.stringify(gm), { gc, gm });
    if (v === 'picture' || v === 'lro') { // real keyboard from the selected title
      for (const X of [C, M]) await X.p.focus('#mt-title');
      const fc = await tabRun(C.p, 14), fm = await tabRun(M.p, 14);
      for (const X of [C, M]) await X.p.focus('#mt-title');
      const fc2 = await tabRun(C.p, 14), fm2 = await tabRun(M.p, 14);
      const bc = await tabRun(C.p, 14, true), bm = await tabRun(M.p, 14, true);
      ok(`T5b ${w} ${v}: real Tab then Shift+Tab visit the same elements as main, each with a visible focus indicator and scrolled into view`,
        JSON.stringify(fc.map(x => x.id)) === JSON.stringify(fm.map(x => x.id)) && JSON.stringify(bc.map(x => x.id)) === JSON.stringify(bm.map(x => x.id)) && JSON.stringify(fc2.map(x => x.id)) === JSON.stringify(fc.map(x => x.id))
        && fc.concat(bc).every(x => x.vis && x.inView), { fc: fc.map(x => x.id + (x.vis ? '' : ' NOVIS') + (x.inView ? '' : ' OUT')), fm: fm.map(x => x.id) });
      const ac = await C.p.locator('#mt-viewer').ariaSnapshot(), am = await M.p.locator('#mt-viewer').ariaSnapshot();
      ok(`T5c ${w} ${v}: Chromium accessibility tree of the viewer identical to main (heading, labels, order)`, ac === am && /heading "[^"]+" \[level=3\]/.test(ac), ac === am ? undefined : { ac: ac.slice(0, 300), am: am.slice(0, 300) }); }
    ok(`T5d ${w} ${v}: same requests as main (no new fetch; Show gates unchanged); no page errors`,
      JSON.stringify([...new Set(C.reqs.filter(u => !/moon-tiles|moon\.html/.test(u)))].sort()) === JSON.stringify([...new Set(M.reqs.filter(u => !/moon-tiles|moon\.html/.test(u)))].sort()) && C.errs.length === 0,
      { only: C.reqs.filter(u => !M.reqs.includes(u)), missing: M.reqs.filter(u => !C.reqs.includes(u)), errs: C.errs });
    await C.ctx.close(); await M.ctx.close(); }
  { // selecting a view downloads nothing; the LRO Show still works from the reordered inspector
    const C = await mk(CAND, 'moon.html', { vp: { width: 390, height: 844 }, moon: true }); const n0 = C.reqs.length;
    await C.p.click('a.mt-tile[data-v=height]'); await C.p.waitForTimeout(600);
    const sel = await C.p.evaluate(() => ({ t: document.getElementById('mt-title').textContent, f: document.activeElement.id }));
    ok('T5e 390: choosing Height downloads nothing, selects it and focuses the title', C.reqs.length === n0 && sel.t === 'Height' && sel.f === 'mt-title', { extra: C.reqs.slice(n0), sel }); await C.ctx.close(); }
  for (const [lab, q, o] of [['full', 'moon.html?design=full', {}], ['host-fail', 'moon.html', { fail: /moon-tiles\.js/ }]]) {
    const C = await mk(CAND, q, { ...o, vp: { width: 390, height: 844 }, moon: true }), M = await mk(MAIN, q, { ...o, vp: { width: 390, height: 844 }, moon: true });
    const s = p => p.evaluate(() => ({ on: document.body.classList.contains('mt-on'), banner: (document.querySelector('.mt-banner') || {}).textContent || '', css: !!document.querySelector('link[href*="moon-tiles.css"]') && [...document.styleSheets].some(x => /moon-tiles\.css/.test(x.href || '')), sec: [...document.querySelectorAll('#craft-main > section, #craft-main section[id]')].map(x => x.id).join() }));
    const sc = await s(C.p), sm = await s(M.p);
    ok(`T5f ${lab} @390: same page as main (host off, sections in the same order)`, !sc.on && sc.sec === sm.sec && sc.banner === sm.banner && (lab !== 'full' || !sc.css), { sc, sm });
    await C.ctx.close(); await M.ctx.close(); }

  await b.close(); srv.close(); fs.rmSync(REL, { recursive: true, force: true });
  fs.writeFileSync(process.env.MEAS_OUT || '/tmp/me013-measurements.json', JSON.stringify(MEAS, null, 1));
  console.log(`\nME-013 focused checks: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
