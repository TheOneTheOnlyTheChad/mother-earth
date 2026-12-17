/* Signals tiles host: D-1 branch-only proof (17 Dec 2026). Focused lifecycle, routing, focus and fault checks.
 *   NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-tiles-proof.test.cjs [base-url]
 *   (static server on the repo root, default http://127.0.0.1:8766; external hosts blocked; Chromium with autoplay allowed,
 *    so any play() that slipped through would really start sound and be caught)
 * Contract: docs/concepts/SIGNALS-TILES-CENTRAL-VIEWER-ASSESSMENT.md rev 2 §2, §5, §6; GPT rev 2 recheck refinements 1–4.
 * MEASURE=1 also writes measured retained resources and byte costs to reviews/evidence/2026-12-17-signals-tiles-proof/measure.json.
 * BREAK=<name> serves a deliberately broken host or module (re-pinned so it loads); the edit must apply (else exit 2) and the
 * suite must fail. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto');
const BASE = (process.argv[2] || 'http://127.0.0.1:8766').replace(/\/$/, ''), ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const MEASURE = process.env.MEASURE === '1';
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
// ---------- deliberate breaks: [file, [[find, replace], ...]]
const BREAKS = {
  'host-no-pause': ['signals-tiles.js', [["for (const v of HOSTED[k].views) { const m = v.mod(); if (m && m.pause) {", "for (const v of []) { const m = v.mod(); if (m && m.pause) {"]]],
  'host-no-cancel': ['signals-tiles.js', [["const l = L(v.loader); if (l && l.pending) { l.cancel(msg || LEFT);", "const l = null; if (l && l.pending) { l.cancel(msg || LEFT);"]]],
  'host-eager-open': ['signals-tiles.js', [["resumeSubject(k); enforceCap();", "resumeSubject(k); enforceCap(); const ob = $(HOSTED[k].sec).querySelector('.sg-load button'); if (ob && !ob.disabled) ob.click();"]]],
  'host-resume-plays': ['signals-tiles.js', [["function resumeSubject(k) {", "function resumeSubject(k) { for (const a of document.querySelectorAll('audio')) a.play().catch(() => {});"]]],
  'host-hides-unported': ['signals-tiles.js', [["href: hosted ? '#' + a : FULL(a)", "href: FULL(a)"]]],   // D-2: every tile must route in the host
  'host-no-focus': ['signals-tiles.js', [["function focusHead(k) { const h", "function focusHead(k) { return; const h"]]],
  'host-no-cap': ['signals-tiles.js', [["while (live.length > CAP) {", "while (false) {"]]],
  'skip-missing': ['signals-tiles.js', [["el('a', { href: '#st-choose', id: 'st-skip-choose', text: 'Choose a signal' })", "el('span', { id: 'st-skip-choose', text: '' })"]]],
  'status-static': ['signals-tiles.js', [["function statusText(k) {", "function statusText(k) { return k ? 'Ready' : '';"]]],
  'no-busy-guard': ['signals-tiles.js', [["if (busy()) {", "if (false) {"]]],
  'no-undo': ['signals-tiles.js', [["} catch (e) { undo(e); return; }", "} catch (e) { banner('The signal viewer could not start, so this is the full page, with every section.'); return; }"]]],
  'layout-css-off': ['signals-tiles.css', [["> #em-view.sg-view{display:grid;", "> #em-view.sg-view{display:block;"], ["body.st-on #sd-view>.sg-fig{display:grid;", "body.st-on #sd-view>.sg-fig{display:block;"], ["body.st-on #gw-view.sg-view{display:grid;", "body.st-on #gw-view.sg-view{display:block;"]]],
  'pick-wrong-column': ['signals-tiles.js', [["thermal: ['Surface temperature', 'Quality']", "thermal: ['B4', 'Quality']"]]],
  'about-stays': ['signals-tiles.js', [["function aboutAfterStage(sec) {", "function aboutAfterStage(sec) { return;"]]],
  'header-covers-bar': ['signals-tiles.js', [["h.focus({ preventScroll: true }); toBar(); }", "h.focus({ preventScroll: true }); $('st-viewer').scrollIntoView({ block: 'start' }); }"]]],
  'places-missing': ['signals-tiles.js', [["function placesGroup() {", "function placesGroup() { return;"]]],
  'places-off-by-one': ['signals-tiles.js', [["const t = view.querySelector('.em-tab .em-pl[data-i=\"' + s.value + '\"]');", "const t = view.querySelector('.em-tab .em-pl[data-i=\"' + ((+s.value + 1) % 8) + '\"]');"]]],
  'places-not-synced': ['signals-tiles.js', [["const v = on ? on.dataset.i : ''; if (s.value !== v) s.value = v;", ""]]],
  'no-place-prompt': ['signals-tiles.js', [["No place marked yet. Choose a reference place to mark its 30 m pixel on the picture and show its values here.", ""]]],
  'where-moved': ['signals-tiles.js', [["const isWhere = c => c.classList.contains('sg-where') && /^\\s*Where:/.test(c.textContent);", "const isWhere = c => false;"]]],
  'fit-off': ['signals-tiles.js', [["function fitStage() {", "function fitStage() { return;"]]],
  'fit-ignores-visitor': ['signals-tiles.js', [["const y0 = fit; fit = null; if (Math.abs(scrollY - y0) > 2) return;", "fit = null;"]]],
  'fit-every-draw': ['signals-tiles.js', [["const y0 = fit; fit = null; if (Math.abs(scrollY - y0) > 2) return;", "const y0 = fit; if (Math.abs(scrollY - y0) > 2) { fit = scrollY; return; }"]]],
  // D-2
  'd2-module-pause-noop': ['signals-magnetic.js', [["pause: () => { if (S.state === 'loading') rel(", "pause: () => { if (false) rel("]]],
  'd2-release-noop': ['signals-magnetic.js', [["resume() {}, release: m => rel(m) });", "resume() {}, release: m => {} });"]]],
  'd2-loader-cancel-noop': ['signals.html', [["(window.__sgLoaders=window.__sgLoaders||{}).sm=Object.freeze({get pending(){return!!s},cancel(m){if(!s)return false;", "(window.__sgLoaders=window.__sgLoaders||{}).sm=Object.freeze({get pending(){return false},cancel(m){return false;"]]],
  'd2-hidden-redraw-fails': ['signals-animals.js', [["if (S.codes && view.clientWidth) { try { drawAll(); }", "if (S.codes) { try { drawAll(); }"]]],
  'd2-audio-keeps-playing': ['signals-seismic.js', [["for (const a of [S.el, S.elx]) if (a && !a.paused) { a.pause(); if ($('ss-pmsg')) $('ss-pmsg').textContent = 'Paused because you left this subject.", "for (const a of []) if (a && !a.paused) { a.pause(); if ($('ss-pmsg')) $('ss-pmsg').textContent = 'Paused because you left this subject."]]],
  'd2-swell-pause-noop': ['signals.js', [["pause: () => stop('Stopped when you left this subject. Nothing was loaded; open it again to load.')", "pause: () => {}"]]],
  'd2-anchor-to-full': ['signals-tiles.js', [["if (s && SUBJ[s.id]) { show(SUBJ[s.id], false); if (focus) goTo(t); return; }", ""]]],
  'd2-about-without-stage': ['signals-tiles.js', [["if (!sec.querySelector('button, .sg-load, .sg-ctl')) return;", ""]]],
  'd2-fit-zero': ['signals-tiles.js', [["if (fit === null || H.active !== 'em') return;", "if (!fit || H.active !== 'em') return;"]]],
  'd2-second-section-hidden': ['signals-tiles.js', [["for (const id of HOSTED[k].secs) { const s = $(id); s.hidden = false;", "for (const id of HOSTED[k].secs.slice(0, 1)) { const s = $(id); s.hidden = false;"]]],
  // RC
  'rc-default-off': ['signals.html', [["(()=>{if(/(^|&)design=full(&|$)/.test(location.search.slice(1)))return;", "(()=>{if(!/(^|&)design=tiles(&|$)/.test(location.search.slice(1)))return;"]]],
  'rc-full-loads-viewer': ['signals.html', [["(()=>{if(/(^|&)design=full(&|$)/.test(location.search.slice(1)))return;", "(()=>{"]]],
  'rc-full-link-bare': ['signals-tiles.js', [["const FULL = a => 'signals.html?design=full' + (a ? '#' + a : '');", "const FULL = a => 'signals.html' + (a ? '#' + a : '');"]]],
  'rc-cap-unbounded': ['signals-tiles.js', [["const CAP = Math.min(3, Math.max(1,", "const CAP = Math.min(15, Math.max(1,"]]],
  'rc-css-no-barrier': ['signals.html', [["document.head.appendChild(c)})();</script>", "document.head.appendChild(c);c.onload()})();</script>"]]],
  'rc-css-error-ignored': ['signals.html', [["c.onerror=()=>{if(done)return;done=true;c.remove();note(", "c.onerror=()=>{if(done)return;done=true;c.onload&&(done=false,c.onload());note("]]],
  'n1-late-update': ['signals-tiles.js', [["if (raf) { cancelAnimationFrame(raf); raf = 0; }", ""], ["raf = requestAnimationFrame(() => { raf = 0; if (!live) return; track();", "raf = requestAnimationFrame(() => { raf = 0; track();"]]],
  'handlers-not-inert': ['signals-tiles.js', [["addEventListener('hashchange', () => { if (live) route(true); });", "addEventListener('hashchange', () => route(true));"]]],
  'restore-not-released': ['signals-tiles.js', [["for (const k of H.ever) if (!loaded(k)) H.released.add(k);", ""]]],
  'sound-no-pause': ['signals-sound.js', [["if (S.el && !S.el.paused) { S.el.pause(); if ($('sd-pmsg')) $('sd-pmsg').textContent = 'Paused because you left this subject.", "if (false) { S.el.pause(); if ($('sd-pmsg')) $('sd-pmsg').textContent = 'Paused because you left this subject."]]],
  'landsat-pause-keeps-load': ['signals-landsat.js', [["if (S.state === 'loading') { retire(); clearView(); S.state = 'idle'; S.why = '';\n    btn.hidden", "if (false) { retire(); clearView(); S.state = 'idle'; S.why = '';\n    btn.hidden"]]],
  's1-pause-noop': ['signals-s1pair.js', [["if (S.state === 'ready' && S.sw) { S.sw.abort(); S.sw = null; labels(); }", ""]]],
  'gw-resume-plays': ['signals-gw.js', [["function resume() {\n  S.paused = false;", "function resume() {\n  S.paused = false; for (const k in S.el) S.el[k].play().catch(() => {});"]]],
};
let served = {};   // file -> replaced text (the broken copy), with the html re-pinned
if (BREAK) {
  const b = BREAKS[BREAK]; if (!b) { console.error('unknown BREAK ' + BREAK); process.exit(2); }
  let t = read(b[0]); for (const [f, r] of b[1]) { if (!t.includes(f)) { console.error(`BREAK ${BREAK}: edit does not apply`); process.exit(2); } t = t.replace(f, r); }
  if (b[0] === 'signals.html' || b[0] === 'signals.js') served[b[0]] = t;   // no SRI pin of its own (the page; section 3's plain script)
  else { let h = read('signals.html'); const old = sri(read(b[0])); if (!h.includes(old)) { console.error('BREAK: pin not found'); process.exit(2); }
    served[b[0]] = t; served['signals.html'] = h.replace(old, sri(t)); }
}
let pass = 0, fail = 0; const fails = [];
// BREAK runs stop at the first detected failure (they only need to show the break is caught); normal runs check everything
const ok = (c, m) => { if (c) pass++; else { fail++; fails.push(m); console.log('  FAIL ' + m); if (BREAK) throw new Error('BREAK detected: ' + m); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const FLAG = '/signals.html', FULLP = '/signals.html?design=full', LEGACY = '/signals.html?design=tiles';   // RC: the viewer is the default; ?design=full is the full page
const HOSTED = ['em', 'sound', 'gw'], HEAD = { em: 'em-h', sound: 'sd-h', gw: 'gw-h' };
const UNPORTED = ['spectral', 'swell', 'calls', 'seismic', 'infrasound', 'schumann', 'magnetic', 'ionosphere', 'solar', 'radioastro', 'radio'];   // D-2: now hosted too
// D-2 plan: every subject, its released sections, heading, and each view's Open control, data path and code file (released order)
const D2 = {
  overview: { secs: ['overview'], head: 'ov-h', views: [['#ov-open', null, 'signals-overview', 'ov']] },
  em: { secs: ['em'], head: 'em-h', views: [['#em-open', /assets\/signals\/landsat\//, 'signals-landsat', 'em']] },
  spectral: { secs: ['spectral'], head: 'sf-h', views: [['#sf-open', /assets\/signals\/spectral\//, 'signals-spectral', 'sf']] },
  swell: { secs: ['swell'], head: 'sw-h', views: [['#sw-open', /assets\/signals\/swell\//, null, null], ['#swd-open', /assets\/signals\/swelldir\//, 'signals-swelldir', 'swd']] },
  sound: { secs: ['sound'], head: 'sd-h', views: [['#sd-open', /assets\/signals\/sound\//, 'signals-sound', 'sound']] },
  calls: { secs: ['calls'], head: 'sa-h', views: [['.sa-open', /assets\/signals\/animals\//, 'signals-animals', 'sa']] },
  seismic: { secs: ['seismic'], head: 'ss-h', views: [['#ss-open', /assets\/signals\/seismic\/sur-/, 'signals-seismic', 'ss'], ['#sc-open', /assets\/signals\/seismic\/mbar-/, 'signals-seismic-compare', 'sc'], ['#nm-open', /assets\/signals\/seismic-modes\//, 'signals-seismic-modes', 'nm']] },
  infrasound: { secs: ['infrasound'], head: 'si-h', views: [['#si-open', /assets\/signals\/infrasound\//, 'signals-infrasound', 'si']] },
  schumann: { secs: ['schumann'], head: 'sr-h', views: [['#sr-open', /assets\/signals\/schumann\//, 'signals-schumann', 'sr'], ['#sr-v2', /assets\/signals\/schumann-longterm\//, 'signals-schumann-longterm', 'sl']] },
  magnetic: { secs: ['magnetic'], head: 'sm-h', views: [['#sm-open', /assets\/signals\/magnetic\//, 'signals-magnetic', 'sm']] },
  ionosphere: { secs: ['glotec', 'ionosphere'], head: 'io-h', views: [['#io-open', /assets\/signals\/ionosphere\//, 'signals-iono', 'io']] },
  solar: { secs: ['solar'], head: 'sx-h', views: [['#sx-open', /assets\/signals\/solar\//, 'signals-solar', 'sx']] },
  radioastro: { secs: ['radioastro'], head: 'mk-h', views: [['#mk-open', /assets\/signals\/radioastro\//, 'signals-radioastro', 'mk']] },
  gw: { secs: ['gw'], head: 'gw-h', views: [['#gw-open', /assets\/signals\/gw\//, 'signals-gw', 'gw']] },
  radio: { secs: ['radio'], head: 'ra-h', views: [['#ra-open', null, 'signals-radio', 'ra'], ['#bp-open', null, 'signals-bandplan', 'bp']] } };
const D2KEYS = Object.keys(D2);

async function newPage(browser, vp = { width: 1440, height: 900 }) {
  const ctx = await browser.newContext({ viewport: vp });
  const p = await ctx.newPage();
  const log = { reqs: [], failed: [], errors: [], bytes: {} };
  p.on('pageerror', e => log.errors.push(e.message));
  p.on('request', r => log.reqs.push(r.url().replace(BASE + '/', '')));
  p.on('requestfailed', r => log.failed.push([r.url().replace(BASE + '/', ''), r.failure() && r.failure().errorText]));
  p.on('response', async r => { try { const u = r.url().replace(BASE + '/', ''); const b = await r.body(); log.bytes[u] = (log.bytes[u] || 0) + b.length; } catch (e) { /* aborted */ } });
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev/, r => r.abort());
  for (const f in served) { const re = new RegExp('/' + f.replace('.', '\\.') + '(\\?|$)'); await p.route(re, r => r.fulfill({ contentType: f.endsWith('.html') ? 'text/html' : f.endsWith('.css') ? 'text/css' : 'application/javascript', body: served[f] })); }
  return { p, ctx, log };
}
const T = p => p.evaluate(() => window.__sgTiles ? { active: __sgTiles.active, status: __sgTiles.status, mru: __sgTiles.mru, playing: __sgTiles.playing(), released: __sgTiles.released } : null);
const focusId = p => p.evaluate(() => { const a = document.activeElement; return a ? (a.id || (a.getAttribute('data-s') ? 'tile:' + a.getAttribute('data-s') : a.tagName)) : null; });
const subjectReqs = (log, from) => log.reqs.slice(from).filter(u => /^assets\/signals\/|^signals-(?!tiles)[a-z0-9-]+\.js/.test(u));
const waitFor = async (p, fn, ms = 15000, arg) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await p.evaluate(fn, arg)) return true; await sleep(100); } return false; };
const audioState = p => p.evaluate(() => [...document.querySelectorAll('audio')].map(a => ({ paused: a.paused, t: Math.round(a.currentTime * 100) / 100 })));
const visibleFocus = p => p.evaluate(() => { const a = document.activeElement; if (!a || a === document.body) return true; if (a.closest('[hidden]')) return false; const r = a.getBoundingClientRect(); return r.width > 0 && r.height > 0; });

(async () => {
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const M = {};
  try {
    // ---------- A. RC routes: signals.html is the viewer; ?design=full is the full page (the released page, without the host);
    // the preview's ?design=tiles still opens the viewer
    console.log('A. routes');
    { const { p, ctx, log } = await newPage(browser); await p.goto(BASE + FULLP + '#em'); await sleep(500);
      ok(!log.reqs.some(u => /signals-tiles/.test(u)), 'A1 ?design=full requests no viewer file');
      ok(await p.evaluate(() => !document.querySelector('.st-shell') && !window.__sgTiles), 'A2 no viewer on the full page');
      ok(await p.evaluate(() => [...document.querySelectorAll('#sg-main > section')].every(s => !s.hidden)), 'A3 every section visible on the full page');
      ok(log.errors.length === 0, 'A4 no page errors (' + log.errors.join('; ') + ')'); await ctx.close(); }
    for (const [route, tag] of [[FLAG, 'A5 signals.html (no query) is the viewer'], [LEGACY, 'A6 the preview route ?design=tiles still opens the viewer'], ['/signals.html?design=other', 'A7 any other design value opens the viewer']]) {
      const { p, ctx, log } = await newPage(browser); await p.goto(BASE + route + '#em'); const up = await waitFor(p, () => !!window.__sgTiles, 5000);
      ok(up && (await T(p)).active === 'em' && log.errors.length === 0, tag); await ctx.close(); }
    { const { p, ctx } = await newPage(browser); await p.goto(BASE + FLAG); await waitFor(p, () => !!window.__sgTiles, 5000);
      ok(await p.evaluate(() => [...document.querySelectorAll('#sg-main a[href]')].filter(a => /^signals\.html(\?|#|$)/.test(a.getAttribute('href'))).every(a => /^signals\.html\?design=full/.test(a.getAttribute('href')))), 'A8 every link in the viewer to the full page carries ?design=full (the site header\'s Signals tab opens the viewer)'); await ctx.close(); }
    // A9 the measurement override is bounded (Chad, 17 Dec: keep 1..3): ?cap=15 cannot raise retention above the default
    for (const [q, want] of [['?cap=15', 3], ['?cap=2', 2], ['?cap=1', 1], ['', 3]]) { const { p, ctx } = await newPage(browser); await p.goto(BASE + FLAG + q); await waitFor(p, () => !!window.__sgTiles, 5000);
      ok(await p.evaluate(w => __sgTiles.cap === w, want), `A9 ${q || 'no query'}: at most ${want} loaded subjects`); await ctx.close(); }
    // A10 accepted size cap (Chad, 17 Dec): viewer JS + CSS together within 42,000 B
    { const n = fs.statSync(path.join(ROOT, 'signals-tiles.js')).size + fs.statSync(path.join(ROOT, 'signals-tiles.css')).size; ok(n <= 42000, `A10 viewer JS + CSS ${n} B within the accepted 42,000 B`); }


    // ---------- L. viewer loading (GPT final RC review R1): the host starts only after its style sheet has loaded and passed
    // its fingerprint; a style sheet or script that cannot be fetched or fails its fingerprint leaves the full page, usable,
    // with an honest notice; while the style sheet is pending the full page is usable; one outcome only
    console.log('L. viewer loading');
    const fullPageUsable = async (p, log, tag) => {
      const r = await p.evaluate(() => ({ host: !!window.__sgTiles, shell: !!document.querySelector('.st-shell'), body: document.body.className,
        secs: [...document.querySelectorAll('#sg-main > section')].length, visible: [...document.querySelectorAll('#sg-main > section')].every(s => !s.hidden && s.getBoundingClientRect().height > 0) }));
      ok(!r.host && !r.shell && !/st-on/.test(r.body) && r.secs === 17 && r.visible, `${tag}: the full page, all 17 sections visible, no viewer ` + JSON.stringify(r));
      await p.click('#sg-main .sg-cat a[href="#calls"]'); await sleep(300);
      ok(await p.evaluate(() => location.hash === '#calls' && Math.abs(document.getElementById('calls').getBoundingClientRect().top) < innerHeight), `${tag}: section links work`);
      ok(subjectReqs(log, 0).filter(u => /^assets\//.test(u)).length === 0, `${tag}: no subject data requested before an Open`);
      const n = log.reqs.length; await p.click('#em-open'); const up = await waitFor(p, () => window.__sgLandsatState && __sgLandsatState.state === 'ready', 20000);
      ok(up && log.reqs.slice(n).some(u => /assets\/signals\/landsat\//.test(u)) && !(await p.evaluate(() => !!window.__sgTiles)), `${tag}: Open buttons work; still no viewer`); };
    const routeWith = async (p, re, fn) => p.route(re, fn);
    { const { p, ctx, log } = await newPage(browser); await p.goto(BASE + FLAG); const up = await waitFor(p, () => !!window.__sgTiles, 8000);
      const order = log.reqs.filter(u => /signals-tiles\.(css|js)/.test(u)).map(u => u.split('?')[0]);
      ok(up && JSON.stringify(order) === JSON.stringify(['signals-tiles.css', 'signals-tiles.js']) && !(await p.$('.st-banner')), 'L1 normal: style sheet first, then the script; viewer started; no notice ' + JSON.stringify(order));
      await p.reload(); ok(await waitFor(p, () => !!window.__sgTiles, 8000) && !(await p.$('.st-banner')), 'L2 warm cache (reload): viewer started; no notice');
      ok(log.errors.length === 0, 'L1/L2 no page errors'); await ctx.close(); }
    for (const [tag, kind] of [['L3 style sheet 404', '404'], ['L4 style sheet fails its fingerprint', 'sri']]) {
      const { p, ctx, log } = await newPage(browser);
      await routeWith(p, /signals-tiles\.css(\?|$)/, r => kind === '404' ? r.fulfill({ status: 404, body: '' }) : r.fulfill({ contentType: 'text/css', body: read('signals-tiles.css') + ' ' }));
      await p.goto(BASE + FLAG + '#em'); await sleep(1500);
      const b = await p.evaluate(() => (document.querySelector('.st-banner') || {}).textContent || '');
      ok(/could not be loaded \(its style sheet could not be fetched or did not match its fingerprint\)/.test(b) && /full page, with every section/.test(b), `${tag}: honest notice (${b})`);
      ok(!log.reqs.some(u => /signals-tiles\.js/.test(u)), `${tag}: the viewer script is never requested`);
      await fullPageUsable(p, log, tag); await sleep(1500);
      ok(!(await p.evaluate(() => !!window.__sgTiles)) && (await p.$$('.st-banner')).length === 1 && log.errors.length === 0, `${tag}: nothing starts later; one notice; no page errors (${log.errors.join('; ')})`); await ctx.close(); }
    { const { p, ctx, log } = await newPage(browser); let rel; const gate = new Promise(x => { rel = x; });
      await routeWith(p, /signals-tiles\.css(\?|$)/, async r => { await gate; try { await r.fallback(); } catch (e) { /* aborted */ } });
      await p.goto(BASE + FLAG, { waitUntil: 'domcontentloaded' }); await sleep(1500);   // the held style sheet delays the load event, not rendering
      const r = await p.evaluate(() => ({ host: !!window.__sgTiles, visible: [...document.querySelectorAll('#sg-main > section')].every(s => !s.hidden), banner: !!document.querySelector('.st-banner') }));
      ok(!r.host && r.visible && !r.banner && !log.reqs.some(u => /signals-tiles\.js/.test(u)), 'L5 style sheet delayed: meanwhile the full page is shown and the script is not requested ' + JSON.stringify(r));
      await p.click('#sg-main .sg-cat a[href="#calls"]'); await sleep(200);
      ok(await p.evaluate(() => location.hash === '#calls'), 'L5 meanwhile section links work');
      rel(); const up = await waitFor(p, () => !!window.__sgTiles, 8000);
      ok(up && (await T(p)).active === 'calls' && !(await p.$('.st-banner')), 'L5 once it arrives the viewer starts, on the anchor the visitor chose');
      ok(subjectReqs(log, 0).filter(u => /^assets\//.test(u)).length === 0 && log.errors.length === 0, 'L5 no subject data requested; no page errors'); await ctx.close(); }
    for (const [tag, kind] of [['L6 script 404', '404'], ['L7 script fails its fingerprint', 'sri']]) {
      const { p, ctx, log } = await newPage(browser);
      await routeWith(p, /signals-tiles\.js(\?|$)/, r => kind === '404' ? r.fulfill({ status: 404, body: '' }) : r.fulfill({ contentType: 'application/javascript', body: read('signals-tiles.js') + '\n' }));
      await p.goto(BASE + FLAG + '#em'); await sleep(1500);
      const b = await p.evaluate(() => (document.querySelector('.st-banner') || {}).textContent || '');
      ok(/could not be loaded \(its script could not be fetched or did not match its fingerprint\)/.test(b), `${tag}: honest notice (${b})`);
      await fullPageUsable(p, log, tag); ok(log.errors.length === 0, `${tag}: no page errors`); await ctx.close(); }
    // ---------- B. host start, no hash: compact welcome, tiles, links
    console.log('B. host start');
    { const { p, ctx, log } = await newPage(browser); await p.goto(BASE + FLAG); await waitFor(p, () => !!window.__sgTiles, 5000);
      const t = await T(p); ok(t && t.active === null, 'B1 no hash: no subject selected');
      ok(await p.evaluate(() => document.getElementById('st-viewer-h').textContent === 'Start here' && !document.getElementById('st-welcome').hidden), 'B2 welcome shown');
      ok(subjectReqs(log, 0).length === 0, 'B3 no subject data or module requested at start: ' + subjectReqs(log, 0).join(' '));
      const tiles = await p.evaluate(() => [...document.querySelectorAll('.st-tile')].map(a => [a.dataset.s, a.getAttribute('href'), a.closest('nav').id]));
      ok(tiles.length === 14, 'B4 14 tiles'); ok(tiles.filter(x => x[2] === 'st-rail-l').length === 7 && tiles.filter(x => x[2] === 'st-rail-r').length === 7, 'B5 7 + 7 rails');
      for (const h of HOSTED) ok(tiles.some(x => x[0] === h && x[1] === '#' + h), 'B6 hosted tile ' + h + ' routes in the host');
      for (const u of UNPORTED) ok(tiles.some(x => x[0] === u && x[1] === '#' + u), 'B7 (D-2) tile ' + u + ' routes in the host');
      ok(await p.evaluate(() => document.getElementById('st-glance').getAttribute('href') === '#overview' && document.getElementById('st-all').getAttribute('href') === 'signals.html?design=full'), 'B8 At a glance routes in the viewer; All sections opens the full page (?design=full)');
      const io = await p.evaluate(() => [...document.querySelector('.st-tile[data-s=ionosphere]').querySelectorAll('.st-row')].map(r => r.textContent));
      ok(io.length === 2 && /Observed/.test(io[0]) && /2 May 2024/.test(io[0]) && /Modelled/.test(io[1]) && /15 Dec 2026/.test(io[1]) && /Earth page/.test(io[1]), 'B9 ionosphere tile: two separately dated entries');
      ok(await p.evaluate(() => [...document.querySelectorAll('#sg-main section.sg-obs, #sg-main section.sg-ovw')].every(s => s.closest('#st-viewer') && s.hidden) && [...document.querySelectorAll('#sg-main section.sg-cat')].every(s => s.hidden && !s.closest('#st-viewer'))), 'B10 (D-2) every subject section in the viewer, hidden until chosen; the catalogue hidden, never moved');
      ok(await p.evaluate(() => [...document.querySelectorAll('.st-subject')].every(s => s.hidden)), 'B11 hosted subjects hidden until chosen');
      ok(log.errors.length === 0, 'B12 no page errors (' + log.errors.join('; ') + ')');
      await ctx.close(); }

    // ---------- C. tile selection: route, focus, no fetch, no sound
    console.log('C. selection');
    { const { p, ctx, log } = await newPage(browser); await p.goto(BASE + FLAG); await waitFor(p, () => !!window.__sgTiles, 5000);
      for (const h of HOSTED) { const n = log.reqs.length;
        await p.click(`.st-tile[data-s=${h}]`); await sleep(400);
        const t = await T(p); ok(t.active === h && (await p.evaluate(() => location.hash)) === '#' + h, `C1 ${h}: selected and routed`);
        ok((await focusId(p)) === HEAD[h], `C2 ${h}: focus on the subject heading (got ${await focusId(p)})`);
        ok(subjectReqs(log, n).length === 0, `C3 ${h}: no subject data or module request on selection: ${subjectReqs(log, n).join(' ')}`);
        ok((await p.evaluate(() => document.querySelectorAll('audio').length)) === 0, `C4 ${h}: no audio on selection`);
        ok(t.status === 'Not loaded', `C5 ${h}: status "Not loaded" (got "${t.status}")`);
        ok(await p.evaluate(h => [...document.querySelectorAll('.st-subject')].every(s => s.hidden === (s.id !== h)), h), `C6 ${h}: only its section shown`);
        ok(await p.evaluate(h => document.querySelector(`.st-tile[data-s=${h}]`).getAttribute('aria-current') === 'true' && document.querySelectorAll('.st-tile[aria-current]').length === 1, h), `C7 ${h}: one selected tile`); }
      await ctx.close(); }

    // ---------- D. skip links and keyboard order (desktop and phone)
    console.log('D. keyboard');
    for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      const tag = vp.width + 'px';
      const { p, ctx } = await newPage(browser, vp); await p.goto(BASE + FLAG); await waitFor(p, () => !!window.__sgTiles, 5000);
      await p.keyboard.press('Tab'); ok((await focusId(p)) === 'st-skip-viewer', `D1 ${tag}: first Tab reaches "Skip to viewer" (got ${await focusId(p)})`);
      ok(await p.evaluate(() => { const r = document.getElementById('st-skip-viewer').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && r.width > 0; }), `D2 ${tag}: skip link visible on focus`);
      await p.keyboard.press('Tab'); ok((await focusId(p)) === 'st-skip-choose', `D3 ${tag}: second Tab reaches "Choose a signal"`);
      await p.keyboard.press('Enter'); await sleep(200); ok((await focusId(p)) === 'st-choose', `D4 ${tag}: Choose a signal focuses the chooser`);
      await p.keyboard.press('Tab'); ok((await focusId(p)) === 'tile:em', `D5 ${tag}: next Tab is the first tile`);
      await p.keyboard.press('Enter'); await sleep(400); ok((await T(p)).active === 'em' && (await focusId(p)) === 'em-h', `D6 ${tag}: Enter on a tile selects it and focuses its heading`);
      await p.keyboard.press('Tab'); ok((await focusId(p)) === 'em-open', `D7 ${tag}: next Tab is the subject's first control (got ${await focusId(p)})`);
      let back = 0; for (; back < 60; back++) { await p.keyboard.press('Shift+Tab'); if ((await focusId(p)) === 'st-skip-viewer') break; }
      ok(back < 60, `D8 ${tag}: Shift+Tab reaches "Skip to viewer"`); await p.keyboard.press('Enter'); await sleep(200);
      ok((await focusId(p)) === 'em-h', `D9 ${tag}: Skip to viewer focuses the selected subject heading`);
      if (vp.width < 900) { await p.evaluate(() => window.scrollTo(0, 0)); await p.click('#st-jump'); await sleep(300);
        ok((await focusId(p)) === 'st-choose' && await p.evaluate(() => { const r = document.getElementById('st-choose').getBoundingClientRect(); return r.top >= 0 && r.top < innerHeight; }), `D10 ${tag}: the jump link moves focus and scrolls to the choices`); }
      // full Tab walk from the viewer heading: viewer controls, then left rail, then right rail; never into hidden content
      await p.focus('#em-h'); const seq = []; let hiddenHit = false;
      for (let i = 0; i < 70; i++) { await p.keyboard.press('Tab'); const f = await focusId(p); seq.push(f); if (!(await visibleFocus(p))) hiddenHit = true; if (f === 'tile:radio') break; }
      const il = seq.indexOf('tile:em'), ir = seq.indexOf('tile:schumann'), ie = seq.indexOf('tile:radio');
      ok(!hiddenHit, `D11 ${tag}: Tab never reaches hidden content`);
      ok(il > 0 && ir > il && ie > ir && seq.indexOf('em-open') < il, `D12 ${tag}: order viewer → left rail → right rail`);
      ok(!seq.some(x => /^(sd|gw|sw|ss|si)-/.test(x || '')), `D13 ${tag}: no control of another subject is focusable`);
      for (let i = 0; i < 3; i++) await p.keyboard.press('Shift+Tab'); ok(await visibleFocus(p), `D14 ${tag}: Shift+Tab stays on visible controls`);
      await ctx.close(); }

    // ---------- E. compact phone welcome at a real phone viewport
    console.log('E. phone welcome');
    { const { p, ctx } = await newPage(browser, { width: 390, height: 844 }); await p.goto(BASE + FLAG); await waitFor(p, () => !!window.__sgTiles, 5000);
      const r = await p.evaluate(() => ({ first: document.querySelector('.st-tile').getBoundingClientRect().top, keyOpen: document.querySelector('.st-key').open, sw: document.documentElement.scrollWidth }));
      ok(r.first < 844, `E1 the first tile is within the first 844 px screen (top ${Math.round(r.first)})`); ok(!r.keyOpen, 'E2 the tile key is an optional, closed disclosure');
      ok(r.sw <= 390, `E3 no horizontal overflow at 390 px (${r.sw})`);
      ok(await p.evaluate(() => getComputedStyle(document.getElementById('st-jump')).display === 'none' && getComputedStyle(document.getElementById('st-diag')).display === 'none'), 'E3b welcome: no duplicate jump link or diagnostics'); M.phoneWelcomeFirstTileTop = Math.round(r.first);
      await p.click('.st-tile[data-s=em]'); await sleep(300);
      const v = await p.evaluate(() => ({ open: document.getElementById('em-open').getBoundingClientRect().top + scrollY, sw: document.documentElement.scrollWidth }));
      ok(v.sw <= 390, 'E4 satellite subject: no horizontal overflow at 390 px'); M.phoneSatelliteOpenButtonY = Math.round(v.open);
      await ctx.close(); }

    // ---------- F. lifecycle
    console.log('F. lifecycle');
    { const { p, ctx, log } = await newPage(browser); let release = null;
      await p.route(/assets\/signals\/landsat\//, async r => { if (release) await release.p; try { await r.fallback(); } catch (e) { /* aborted */ } });
      await p.goto(BASE + FLAG + '#em'); await waitFor(p, () => !!window.__sgTiles, 5000);
      // F0 leave while the section's code is still loading: the loader is cancelled; its late code opens nothing
      { let relc; await p.route(/signals-landsat\.js/, async r => { await new Promise(x => { relc = x; }); try { await r.fallback(); } catch (e) { /* aborted */ } });
        const n0 = log.reqs.length; await p.click('#em-open'); await waitFor(p, () => (window.__sgLoaders.em || {}).pending, 5000);
        await p.click('.st-tile[data-s=gw]'); await sleep(300);
        ok(await p.evaluate(() => !__sgLoaders.em.pending), 'F0a leaving during code load: the loader is no longer pending');
        if (relc) relc(); await sleep(1500); await p.unroute(/signals-landsat\.js/);
        const c0 = await p.evaluate(() => ({ mod: !!window.__sgLandsat, st: window.__sgLandsatState ? __sgLandsatState.state : 'none', open: !document.getElementById('em-open').hidden && !document.getElementById('em-open').disabled }));
        ok(c0.st !== 'loading' && c0.st !== 'ready' && c0.open, 'F0b the late code opens nothing; Open stays usable ' + JSON.stringify(c0));
        ok(!log.reqs.slice(n0).some(u => /assets\/signals\/landsat\//.test(u)), 'F0c no Landsat data requested after leaving');
        await p.click('.st-tile[data-s=em]'); await sleep(200); }
      // F1 leave during load: held responses, then switch; nothing commits late
      let rel; release = { p: new Promise(r => { rel = r; }) };
      await p.click('#em-open'); await waitFor(p, () => window.__sgLandsatState && __sgLandsatState.state === 'loading', 8000);
      await p.click('.st-tile[data-s=gw]'); await sleep(300); rel(); release = null; await sleep(1500);
      const ls = await p.evaluate(() => ({ st: __sgLandsatState.state, paused: __sgLandsatState.paused, btn: document.getElementById('em-open').hidden, status: document.getElementById('em-status').textContent, cv: document.querySelectorAll('#em-view canvas, #em-view img').length }));
      ok(ls.st === 'idle' && !ls.btn && ls.cv === 0, `F1 leaving during load cancels; no late commit (${JSON.stringify(ls)})`);
      ok(/Stopped when you left this subject/.test(ls.status), 'F2 truthful "stopped" wording on the cancelled Open');
      // F3 open em fully with both comparisons, then switch away and back: paused while hidden, resumed, still ready
      await p.click('.st-tile[data-s=em]'); await sleep(200); await p.click('#em-open'); ok(await waitFor(p, () => __sgLandsatState.state === 'ready'), 'F3 Landsat ready');
      await p.click('#s2-open'); ok(await waitFor(p, () => window.__sgS2pairState && __sgS2pairState.state === 'ready'), 'F4 Sentinel-2C ready');
      await p.click('#s1-open'); ok(await waitFor(p, () => window.__sgS1pairState && __sgS1pairState.state === 'ready'), 'F5 radar ready');
      ok(await waitFor(p, () => __sgTiles.status === 'Ready', 3000), 'F6 status "Ready" (the status updates on the next frame)');
      await p.click('.st-tile[data-s=gw]'); await sleep(300);
      const hid = await p.evaluate(() => [__sgLandsatState.paused, __sgS2pairState.paused, __sgS1pairState.paused, __sgLandsatState.state, __sgS2pairState.state, __sgS1pairState.state]);
      ok(hid.slice(0, 3).every(Boolean) && hid.slice(3).every(s => s === 'ready'), 'F7 hidden satellite views paused, kept ready: ' + hid.join(','));
      // F8 radar: a pending VH switch while hidden is cancelled and fetched again on return
      await p.click('.st-tile[data-s=em]'); await sleep(200);
      let rel2; await p.route(/assets\/signals\/s1pair\/vh-60m\.webp/, async r => { await new Promise(x => { rel2 = x; }); try { await r.fallback(); } catch (e) { /* aborted */ } });
      const vhBefore = log.reqs.filter(u => /s1pair\/vh-60m/.test(u)).length;
      await p.click('#s1-view [data-v=vh], .s1-vb[data-v=vh]'); await waitFor(p, () => __sgS1pairState.switching, 5000);
      await p.click('.st-tile[data-s=gw]'); await sleep(300);
      const s1h = await p.evaluate(() => ({ sw: __sgS1pairState.switching, want: __sgS1pairState.want, view: __sgS1pairState.view }));
      ok(!s1h.sw && s1h.want === 'vh' && s1h.view === 'vv', 'F8 radar: pending VH cancelled while hidden, VV kept, VH still wanted ' + JSON.stringify(s1h));
      if (rel2) rel2(); await p.unroute(/assets\/signals\/s1pair\/vh-60m\.webp/);
      await p.click('.st-tile[data-s=em]'); ok(await waitFor(p, () => __sgS1pairState.view === 'vh', 10000), 'F9 radar: VH fetched again and shown on return');
      ok(log.reqs.filter(u => /s1pair\/vh-60m/.test(u)).length > vhBefore + 1, 'F10 radar: a fresh VH request on return');
      // F11 sound: play, leave, return — paused with its position, never resumed by itself; Stop rewinds
      await p.click('.st-tile[data-s=sound]'); await sleep(200); await p.click('#sd-open'); ok(await waitFor(p, () => window.__sgSoundState && __sgSoundState.state === 'ready' && __sgSoundState.hasAudio), 'F11 sound ready');
      await p.click('#sd-play'); ok(await waitFor(p, () => __sgSoundState.playing, 5000), 'F12 sound playing after Play');
      await sleep(1200); ok((await T(p)).status === 'Playing', 'F13 status "Playing"');
      await p.click('.st-tile[data-s=em]'); await sleep(400);
      const a1 = await audioState(p); ok(a1.length === 1 && a1[0].paused && a1[0].t > 0.5, 'F14 leaving pauses the recording and keeps its position ' + JSON.stringify(a1));
      ok((await T(p)).playing === 0, 'F15 nothing playing after the switch');
      await p.click('.st-tile[data-s=sound]'); await sleep(1500);
      const a2 = await audioState(p); ok(a2[0].paused && Math.abs(a2[0].t - a1[0].t) < 0.05, 'F16 return: still paused at the same position (no auto resume) ' + JSON.stringify(a2));
      ok(/^Paused at 0:0[1-9]/.test((await T(p)).status), `F17 status "Paused at m:ss" (got "${(await T(p)).status}")`);
      await p.click('#sd-stop'); await sleep(200); ok((await audioState(p))[0].t === 0, 'F18 Stop still rewinds to 0:00');
      // F19 gw: play a clip, switch away (paused), one audio at a time
      await p.click('.st-tile[data-s=gw]'); await sleep(200); await p.click('#gw-open'); ok(await waitFor(p, () => window.__sgGwState && __sgGwState.state === 'ready'), 'F19 gravitational waves ready');
      await p.click('#gw-play'); ok(await waitFor(p, () => __sgGwState.playing, 8000), 'F20 gw clip playing');
      await p.click('.st-tile[data-s=sound]'); await sleep(400);
      ok(await p.evaluate(() => !__sgGwState.playing) && (await T(p)).playing === 0, 'F21 leaving gw pauses its clip; nothing playing');
      await p.click('#sd-play'); await waitFor(p, () => __sgSoundState.playing, 5000); await p.click('.st-tile[data-s=gw]'); await sleep(1200);
      ok((await T(p)).playing === 0 && await p.evaluate(() => !__sgGwState.playing), 'F22 returning to gw resumes nothing; no overlap');
      ok(log.errors.length === 0, 'F23 no page errors (' + log.errors.join('; ') + ')');
      if (MEASURE) {
        const cdp = await ctx.newCDPSession(p); await cdp.send('HeapProfiler.collectGarbage');
        const heap = (await cdp.send('Runtime.getHeapUsage')).usedSize;
        M.allThreeRetained = await p.evaluate(() => ({ audio: document.querySelectorAll('audio').length, canvases: [...document.querySelectorAll('canvas')].length,
          canvasMpx: Math.round([...document.querySelectorAll('canvas')].reduce((s, c) => s + c.width * c.height, 0) / 1e4) / 100, loaded: ['em', 'sound', 'gw'].filter(k => __sgTiles.loaded(k)) }));
        M.allThreeRetained.jsHeapUsedBytes = heap; M.subjectBytes = { ...log.bytes };
      }
      await ctx.close(); }

    // ---------- F'. the whole day: leaving during its load
    console.log("F'. whole day");
    { const { p, ctx } = await newPage(browser); let rel;
      await p.route(/assets\/signals\/soundscape\//, async r => { await new Promise(x => { rel = x; }); try { await r.fallback(); } catch (e) { /* aborted */ } });
      await p.goto(BASE + FLAG + '#sound'); await waitFor(p, () => !!window.__sgTiles, 5000);
      await p.click('#sd-v2'); await p.click('#sdd-retry'); await sleep(800);
      await p.click('.st-tile[data-s=em]'); await sleep(300); if (rel) rel(); await sleep(1200);
      const d = await p.evaluate(() => ({ st: window.__sgSoundscapeState ? __sgSoundscapeState.state : 'no-module', pend: (window.__sgLoaders.sdd || {}).pending }));
      ok(d.st !== 'ready' && d.st !== 'loading' && !d.pend, "F'1 whole day: leaving during load leaves nothing loading or committed " + JSON.stringify(d));
      await ctx.close(); }

    // ---------- G. eviction (cap=1 test hook)
    console.log('G. eviction');
    { const { p, ctx } = await newPage(browser); await p.goto(BASE + FLAG + '?cap=1#em'); await waitFor(p, () => !!window.__sgTiles, 5000);
      await p.click('#em-open'); await waitFor(p, () => window.__sgLandsatState && __sgLandsatState.state === 'ready');
      let heapA = 0; const cdp = await ctx.newCDPSession(p); if (MEASURE) { await cdp.send('HeapProfiler.collectGarbage'); heapA = (await cdp.send('Runtime.getHeapUsage')).usedSize; }
      await p.click('.st-tile[data-s=sound]'); await sleep(200); await p.click('#sd-open'); await waitFor(p, () => window.__sgSoundState && __sgSoundState.state === 'ready');
      ok(await p.evaluate(() => __sgLandsatState.state === 'idle'), 'G1 cap 1: the inactive satellite subject is released');
      ok(await p.evaluate(() => __sgTiles.evictions.some(e => e.k === 'em')), 'G2 eviction recorded');
      await p.click('.st-tile[data-s=em]'); await sleep(300);
      ok(/^Released/.test((await T(p)).status) && await p.evaluate(() => !document.getElementById('em-open').hidden), 'G3 return: "Released" with a working Open');
      ok(await p.evaluate(() => __sgSoundState.state === 'idle' || __sgSoundState.paused), 'G4 cap 1: sound released or paused after switching');
      if (MEASURE) { await cdp.send('HeapProfiler.collectGarbage'); M.capOneHeapAfterSwitch = (await cdp.send('Runtime.getHeapUsage')).usedSize; M.capOneHeapSatelliteReady = heapA; }
      await ctx.close(); }

    // ---------- H. routing: Back/Forward, unported exit with sound, bfcache restore, reload path, unported hash
    console.log('H. routing');
    // real back/forward cache: Playwright disables it by default; the full Chromium build with that switch removed keeps it
    { const bf = await chromium.launch({ channel: 'chromium', ignoreDefaultArgs: ['--disable-back-forward-cache'], args: ['--autoplay-policy=no-user-gesture-required'] });
      const { p, ctx, log } = await newPage(bf); await p.goto(BASE + FLAG + '#em'); await waitFor(p, () => !!window.__sgTiles, 5000);
      await p.click('.st-tile[data-s=sound]'); await sleep(200); await p.click('.st-tile[data-s=gw]'); await sleep(200);
      await p.goBack(); await sleep(300); ok((await T(p)).active === 'sound', 'H1 Back: previous subject');
      await p.goBack(); await sleep(300); ok((await T(p)).active === 'em', 'H2 Back again');
      await p.goForward(); await sleep(300); ok((await T(p)).active === 'sound' && (await focusId(p)) === 'sd-h', 'H3 Forward, focus on its heading');
      await p.click('#sd-open'); await waitFor(p, () => window.__sgSoundState && __sgSoundState.state === 'ready'); await p.click('#sd-play'); await waitFor(p, () => __sgSoundState.playing, 5000);
      await p.evaluate(() => { window.__mark = 1; addEventListener('pageshow', e => { window.__persisted = e.persisted; }); });
      await Promise.all([p.waitForNavigation(), p.click('#st-all')]);
      ok(p.url() === BASE + FULLP, 'H4 All sections: same-tab full page ' + p.url());
      ok(await p.evaluate(() => !window.__sgTiles && !document.querySelector('.st-shell') && !document.getElementById('seismic').hidden), 'H5 the full page is the released page');
      const n = log.reqs.length; await p.goBack({ waitUntil: 'commit' }); await sleep(1000);
      const back = await p.evaluate(() => ({ mark: window.__mark === 1, persisted: window.__persisted === true }));
      M.bfcacheRestored = back.persisted && back.mark;
      const st = await T(p); const au = await audioState(p);
      ok(st && st.active === 'sound', 'H6 Back restores the selected subject (#sound)');
      ok(au.every(a => a.paused) && st.playing === 0, 'H7 no sound after Back');
      ok(/^(Released|Not loaded)/.test(st.status), `H8 truthful state after Back (got "${st.status}"; bfcache ${back.persisted})`);
      ok(back.persisted, 'H9a the Back really came from the back/forward cache'); ok(/^Released/.test(st.status), 'H9 bfcache restore says "Released"');
      ok(['sd-h', 'st-viewer-h'].includes(await focusId(p)), 'H10 focus on the subject heading after Back');
      await sleep(800); ok(subjectReqs(log, n).length === 0, 'H11 no request revived after Back: ' + subjectReqs(log, n).join(' '));
      await ctx.close(); await bf.close(); }
    { const b2 = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--disable-features=BackForwardCache'] });
      const { p, ctx } = await newPage(b2); await p.goto(BASE + FLAG + '#gw'); await waitFor(p, () => !!window.__sgTiles, 5000);
      await p.click('#gw-open'); await waitFor(p, () => window.__sgGwState && __sgGwState.state === 'ready');
      await Promise.all([p.waitForNavigation(), p.click('#st-all')]); await p.goBack(); await waitFor(p, () => !!window.__sgTiles, 5000); await sleep(300);
      const st = await T(p); ok(st.active === 'gw' && st.status === 'Not loaded' && (await focusId(p)) === 'gw-h', `H12 reload path (no bfcache): #gw, "Not loaded", focus on its heading (${st.status})`);
      await ctx.close(); await b2.close(); }
    { const { p, ctx } = await newPage(browser); await p.goto(BASE + FLAG + '#sg-cat-h'); await sleep(800);
      ok(p.url() === BASE + FULLP + '#sg-cat-h', 'H13 an anchor the viewer does not own (the catalogue) opens the full page'); await ctx.close(); }
    // H14 (D-2) anchors: every section anchor linked from other pages and every in-page link target in a hosted section opens
    // its subject with the target shown below the header (released anchors keep working)
    { const { p, ctx, log } = await newPage(browser); await p.goto(BASE + FLAG); await waitFor(p, () => !!window.__sgTiles, 5000);
      const targets = await p.evaluate(() => [...new Set([...document.querySelectorAll('#st-viewer a[href^="#"]')].map(a => a.getAttribute('href').slice(1)).filter(id => document.getElementById(id) && !/^st-/.test(id)))]);
      const inbound = ['swell', 'schumann', 'glotec', 'spectral', 'sound', 'solar', 'seismic', 'radioastro', 'radio', 'magnetic', 'ionosphere', 'infrasound', 'gw', 'em', 'calls', 'overview'];
      const all = [...new Set([...inbound, ...targets])]; let bad = [];
      for (const id of all) { await p.evaluate(id => { location.hash = '#' + id; }, id); await sleep(150);
        const r = await p.evaluate(id => { const t = document.getElementById(id), s = t && t.closest('.st-subject'), hb = document.querySelector('header.top').getBoundingClientRect().bottom, b = t && t.getBoundingClientRect();
          return { sub: s && s.id, shown: !!(s && !s.hidden), active: __sgTiles.active, onScreen: !!(b && b.top >= hb - 1 && b.top < innerHeight) }; }, id);
        if (!r.shown || !r.onScreen) bad.push(id + ':' + JSON.stringify(r)); }
      ok(all.length >= 16 && bad.length === 0, `H14 ${all.length} anchors (${inbound.length} inbound, ${targets.length} in-page) open their subject with the target on screen ` + bad.join(' '));
      ok(await p.evaluate(() => { location.hash = '#glotec'; return true; }) && (await sleep(200), await p.evaluate(() => __sgTiles.active === 'ionosphere' && !document.getElementById('glotec').hidden && !document.getElementById('ionosphere').hidden)), 'H15 #glotec opens the ionosphere subject with the GloTEC explanation and the ionogram');
      ok(subjectReqs(log, 0).length === 0 && log.errors.length === 0, 'H16 following anchors loads nothing and raises no error: ' + subjectReqs(log, 0).join(' ') + log.errors.join(';'));
      await ctx.close(); }

    // ---------- I. host fail-safes
    console.log('I. fail-safes');
    { const ctx = await browser.newContext(); const p = await ctx.newPage(); await p.route(/fonts\.googleapis|fonts\.gstatic/, r => r.abort());
      await p.route(/signals-tiles\.js/, r => r.fulfill({ contentType: 'application/javascript', body: '/* tampered */' + read('signals-tiles.js') }));
      await p.goto(BASE + FLAG + '#em'); await sleep(800);
      ok(await p.evaluate(() => !window.__sgTiles && !!document.querySelector('.st-banner') && [...document.querySelectorAll('#sg-main > section')].every(s => !s.hidden)), 'I1 host fingerprint mismatch: banner, released page');
      await ctx.close(); }
    { const { p, ctx } = await newPage(browser);
      const h = served['signals.html'] || read('signals.html');
      await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: h.replace('<main id="sg-main"', '<audio id="pre"></audio><main id="sg-main"') }));
      await p.goto(BASE + FLAG + '#em'); await sleep(800);
      ok(await p.evaluate(() => !window.__sgTiles && /did not start/.test((document.querySelector('.st-banner') || {}).textContent || '')), 'I2 something already running: host refuses, released page');
      await ctx.close(); }


    // ---------- K. central-viewer layout (layout step): picture beside its controls and readout; player under its
    // spectrogram; GW player beside its spectrogram; introduction after the stage; header never covers the subject bar
    console.log('K. layout');
    const R = (p, sel) => p.evaluate(sel => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width, h: r.height }; }, sel);
    const hdrB = p => p.evaluate(() => document.querySelector('header.top').getBoundingClientRect().bottom);
    // K0 statements preserved: the hosted sections hold the same texts as on the released page (before loading)
    { const texts = sel => `[...document.querySelectorAll('${sel} :is(p,li,dt,dd,h3,h4,summary,button,label,th,td,a)')].filter(e => !e.closest('.st-about-h') && !e.classList.contains('st-about-h')).map(e => e.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean).sort()`;
      const a = await newPage(browser); await a.p.goto(BASE + FULLP); await sleep(300);
      const b2 = await newPage(browser); await b2.p.goto(BASE + FLAG); await waitFor(b2.p, () => !!window.__sgTiles, 5000);
      for (const id of HOSTED) { const x = await a.p.evaluate(texts('#' + id)), y = await b2.p.evaluate(texts('#' + id));
        ok(JSON.stringify(x) === JSON.stringify(y) && x.length > 5, `K0 ${id}: every released text kept (${x.length} items)`);
        const o = await b2.p.evaluate(id => { const s = document.getElementById(id), ab = s.querySelector(':scope > .st-about'), st = s.querySelector(':scope > #em-load, :scope > #sd-rec, :scope > #gw-load'), cr = [...s.querySelectorAll(':scope > p.dim')].pop();
          return { one: s.querySelectorAll('.st-about').length === 1, after: !!(st && ab && (st.compareDocumentPosition(ab) & 4)), before: !!(cr && ab && (ab.compareDocumentPosition(cr) & 4)), n: ab ? ab.querySelectorAll(':scope > p').length : 0 }; }, id);
        ok(o.one && o.after && o.before && o.n >= 1, `K0b ${id}: introduction once, after the stage, before the credit ` + JSON.stringify(o));
        // K18 (GPT L2) statement-to-placement: the "Where:" line (instrument/recorder, place, what the place is) stays where it
        // was released, with the experience, above the stage; it is not moved into About
        const w = await b2.p.evaluate(id => { const s = document.getElementById(id), ps = [...s.querySelectorAll('p.sg-where')].filter(p => /^\s*Where:/.test(p.textContent));
          const st = s.querySelector(':scope > #em-load, :scope > #sd-rec, :scope > #gw-load'), tg = s.querySelector(':scope > p.sg-tags');
          return { n: ps.length, inAbout: ps.some(p => !!p.closest('.st-about')), direct: ps.every(p => p.parentNode === s), beforeStage: ps.every(p => st && (p.compareDocumentPosition(st) & 4)), afterTags: ps.every(p => tg && (tg.compareDocumentPosition(p) & 4)), text: ps.map(p => p.textContent.replace(/\s+/g, ' ').trim()).join(' ') }; }, id);
        ok(w.n === 1 && !w.inAbout && w.direct && w.beforeStage && w.afterTags, `K18 ${id}: the Where line stays with the experience, after the date line and before the stage ` + JSON.stringify({ ...w, text: w.text.slice(0, 60) }));
        if (id === 'sound') ok(/NRS11/.test(w.text) && /Cordell Bank/.test(w.text) && /500 m depth/.test(w.text) && /This is the recorder, not the source of any sound\./.test(w.text), 'K18b sound: recorder, place, depth and recorder-not-source statement in that line, unchanged'); }
      await a.ctx.close(); await b2.ctx.close(); }
    for (const vp of [{ width: 1440, height: 900 }, { width: 1280, height: 800 }, { width: 1280, height: 720 }]) {
      const tag = vp.width + 'x' + vp.height; const { p, ctx, log } = await newPage(browser, vp);
      await p.goto(BASE + FLAG + '#em'); await waitFor(p, () => !!window.__sgTiles, 5000); await p.click('#em-open'); await waitFor(p, () => window.__sgLandsatState && __sgLandsatState.state === 'ready');
      await waitFor(p, () => __sgLandsatState.vstate === 'ready'); await sleep(300);
      // K3 (GPT F1) position-aware: after Open, the whole first picture is on screen below the header, beside its controls
      { const f0 = await R(p, '#em-fig'), hb0 = await hdrB(p), vb0 = await R(p, '#em-view .em-sel');
        ok(f0.t >= hb0 - 0.5 && f0.b <= vp.height + 0.5 && vb0.t >= hb0 - 0.5, `K3 ${tag}: after Open the whole picture is in the window below the header (top ${Math.round(f0.t)} ≥ ${Math.round(hb0)}, bottom ${Math.round(f0.b)} ≤ ${vp.height}), view buttons visible`);
        // K19 (GPT L1) the eight reference places are offered beside the picture, under the view buttons; nothing is chosen for the visitor
        const pl = await R(p, '#st-places'), pk0 = await p.evaluate(() => ({ t: (document.getElementById('st-pick') || {}).textContent || '', v: document.getElementById('st-pl').value, n: document.getElementById('st-pl').options.length, sel: __sgLandsatState.sel, opts: [...document.getElementById('st-pl').options].slice(1).map(o => o.textContent).join('|'), tab: [...document.querySelectorAll('#em-view .em-tab .em-pl')].map(b => b.textContent).join('|') }));
        ok(pl && pl.l >= f0.r - 1 && pl.t >= vb0.b - 1 && pl.b <= vp.height && pk0.n === 9 && pk0.opts === pk0.tab, `K19 ${tag}: the table's eight places, same names and order, offered beside the picture under the view buttons`);
        ok(pk0.v === '' && pk0.sel === -1 && /No place marked yet/.test(pk0.t), `K19b ${tag}: no place chosen for the visitor; the readout says what to do`);
        // K20 choosing through the list marks the module's pixel, selects the table row and fills the readout; nothing is fetched
        const n0 = log.reqs.length;
        await p.focus('#st-pl'); await p.keyboard.press('ArrowDown'); await sleep(250);
        const a1 = await p.evaluate(() => ({ v: document.getElementById('st-pl').value, sel: __sgLandsatState.sel, row: (document.querySelector('#em-view .em-tab tr.on') || {}).dataset, mark: __sgLandsatState.mark, pk: (document.getElementById('st-pick') || {}).textContent || '', head: (document.querySelector('#em-view .em-tab tr.on th') || {}).textContent }));
        ok(a1.v === '0' && a1.sel === 0 && a1.row && a1.row.i === '0' && Array.isArray(a1.mark) && a1.pk.startsWith(a1.head + ':'), `K20 ${tag}: keyboard choice (first place) marks its pixel, selects its table row and fills the readout ` + JSON.stringify({ v: a1.v, sel: a1.sel, head: a1.head }));
        ok(log.reqs.length === n0, `K20b ${tag}: choosing a place fetches nothing (${log.reqs.slice(n0).join(', ')})`); }
      await p.click('#em-view .em-vb:nth-child(2)'); await sleep(500);
      let f = await R(p, '#em-fig'), s1 = await R(p, '#em-view .em-sel'), cv = await R(p, '#em-cv'), mk = await R(p, '#em-mk'), hb = await hdrB(p);
      ok(f.r <= s1.l + 1 && s1.t < f.b, `K1 ${tag}: the picture sits beside its view buttons`);
      ok(Math.abs(cv.w / cv.h - 826 / 1138) < 0.01 && Math.abs(mk.w - cv.w) < 1 && Math.abs(mk.h - cv.h) < 1, `K2 ${tag}: aspect kept (${(cv.w / cv.h).toFixed(4)}), marker layer matches`);
      ok(f.h <= vp.height - hb + 1, `K3 ${tag}: the whole picture fits the window below the header (${Math.round(f.h)} ≤ ${Math.round(vp.height - hb)})`);
      const y1 = await p.evaluate(() => scrollY);
      await p.selectOption('#st-pl', { label: 'Kirstenbosch Garden' }); await sleep(300);
      const st = await R(p, '#em-selt'), stx = await p.evaluate(() => document.getElementById('em-selt').textContent);
      ok(/Kirstenbosch/.test(stx) && st.l >= f.r - 1 && st.t < f.b, `K4 ${tag}: the selected-place readout sits beside the picture`);
      ok(await p.evaluate(() => scrollY) === y1, `K4c ${tag}: choosing a place and switching view do not move the page (F1 fit happens once, after Open)`);
      const pk2 = await p.evaluate(() => (document.getElementById('st-pick') || {}).textContent || '');
      ok(/B5 NIR/.test(pk2) && /0\.4390/.test(pk2) && /0\.0479/.test(pk2) && !/°C/.test(pk2), `K4b ${tag}: near-infrared readout shows that view's bands only (${pk2.slice(0, 100)})`);
      ok((await R(p, '#em-view .em-leg')).l >= f.r - 1, `K5 ${tag}: the legend and band explanation sit beside the picture`);
      await p.click('#em-view .em-vb:nth-child(4)'); await sleep(600);
      const vt = await p.evaluate(() => document.getElementById('em-vtext').textContent), pk = await p.evaluate(() => (document.getElementById('st-pick') || {}).textContent || ''), pr = await R(p, '#st-pick');
      ok(/100 m/.test(vt) && /not air temperature/.test(vt), `K6 ${tag}: thermal view keeps its 100 m and not-air-temperature context beside the picture`);
      ok(/Kirstenbosch/.test(pk) && /USGS estimated uncertainty/.test(pk) && /35\.6 ± 2\.4 °C/.test(pk) && pr && pr.l >= f.r - 1, `K6b ${tag}: thermal readout beside the picture, with the table's own uncertainty heading (${pk.slice(0, 120)})`);
      const tableCell = await p.evaluate(() => [...document.querySelector('#em-view .em-tab tr.on').children].map(c => c.textContent.trim()).find(t => /°C/.test(t)));
      ok(pk.includes(tableCell), 'K6c the readout value is the table row value, unchanged');
      // K21 a second reference in the thermal view: list, marker, table row and readout agree
      await p.selectOption('#st-pl', { label: 'Atlantic off Sea Point' }); await sleep(300);
      const a2 = await p.evaluate(() => { const on = document.querySelector('#em-view .em-tab tr.on'); return { v: document.getElementById('st-pl').value, sel: __sgLandsatState.sel, row: on && on.dataset.i, head: on && on.querySelector('th').textContent, cell: on && [...on.children].map(c => c.textContent.trim()).find(t => /°C/.test(t)), pk: document.getElementById('st-pick').textContent, mark: __sgLandsatState.mark }; });
      ok(a2.head === 'Atlantic off Sea Point' && a2.v === a2.row && String(a2.sel) === a2.row && a2.pk.startsWith('Atlantic off Sea Point:') && a2.pk.includes(a2.cell) && Array.isArray(a2.mark), `K21 ${tag}: second place in the thermal view: list, marker, table row and readout agree (${a2.cell})`);
      // K22 choosing in the table below still works and the list follows it
      await p.evaluate(() => document.querySelector('#em-view .em-tab .em-pl[data-i="5"]').click()); await sleep(250);
      ok(await p.evaluate(() => document.getElementById('st-pl').value === '5' && __sgLandsatState.sel === 5 && document.getElementById('st-pick').textContent.startsWith(document.querySelector('#em-view .em-tab tr.on th').textContent + ':')), `K22 ${tag}: a choice in the table is reflected in the list and readout`);
      await p.selectOption('#st-pl', { label: 'Kirstenbosch Garden' }); await sleep(250);
      // switching away and back keeps the arrangement and a drawn picture at its visible size
      await p.click('.st-tile[data-s=sound]'); await sleep(200); await p.click('.st-tile[data-s=em]'); await sleep(500);
      f = await R(p, '#em-fig'); s1 = await R(p, '#em-view .em-sel'); cv = await R(p, '#em-cv');
      ok(cv.w > 200 && f.r <= s1.l + 1, `K7 ${tag}: after a subject switch the picture is redrawn beside its controls`);
      ok(await p.evaluate(() => __sgLandsatState.sel === document.querySelector('#em-view .em-tab tr.on').dataset.i * 1 && document.querySelector('#em-view .em-tab tr.on th').textContent === 'Kirstenbosch Garden' && document.getElementById('st-pl').selectedOptions[0].textContent === 'Kirstenbosch Garden' && /^Kirstenbosch Garden:/.test(document.getElementById('st-pick').textContent)), `K23 ${tag}: returning from another subject keeps the chosen place in list, table and readout`);
      // with a comparison open, the released side-by-side pair stays usable, no sideways scroll
      await p.click('#s2-open'); await waitFor(p, () => window.__sgS2pairState && __sgS2pairState.state === 'ready');
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth) && (await R(p, '#s2-cv')).w > 100 && (await R(p, '#em-cv')).w > 100, `K8 ${tag}: with Sentinel-2C open both pictures show, no sideways scroll`);
      ok(log.errors.length === 0, `K9 ${tag}: no page errors (${log.errors.join('; ')})`);
      await ctx.close(); }
    // K24 (F1) the one fit after Open never fights the visitor: if they scroll while it loads, the page is left where they put it
    { const { p, ctx } = await newPage(browser, { width: 1280, height: 720 }); let rel; const gate = new Promise(x => { rel = x; });
      await p.route(/assets\/signals\/landsat\//, async r => { await gate; try { await r.fallback(); } catch (e) { /* aborted */ } });
      await p.goto(BASE + FLAG + '#em'); await waitFor(p, () => !!window.__sgTiles, 5000); await p.click('#em-open'); await sleep(400);
      await p.evaluate(() => scrollBy(0, 40)); await sleep(100); const y = await p.evaluate(() => scrollY); rel();
      await waitFor(p, () => window.__sgLandsatState && __sgLandsatState.state === 'ready' && __sgLandsatState.vstate === 'ready'); await sleep(400);
      ok(y > 0 && await p.evaluate(() => scrollY) === y, `K24 a visitor who scrolls during loading is not moved (${y})`); await ctx.close(); }
    { const { p, ctx } = await newPage(browser); await p.goto(BASE + FLAG + '#sound'); await waitFor(p, () => !!window.__sgTiles, 5000);
      await p.click('#sd-open'); await waitFor(p, () => window.__sgSoundState && __sgSoundState.state === 'ready'); await sleep(400);
      const w = await R(p, '#sd-view .sd-wrap'), pl = await R(p, '#sd-player'), rd = await R(p, '#sd-read');
      ok(pl.t >= w.b - 1 && pl.t < w.b + 80, `K10 the player sits directly under the spectrogram`);
      ok(rd.l >= w.r - 1 && rd.t < w.b, `K11 the cursor readout sits beside the spectrogram`);
      ok(await p.evaluate(() => /original speed/i.test(document.getElementById('sd-view').textContent)), 'K12 the transformation label stays with the player');
      await ctx.close(); }
    { const { p, ctx } = await newPage(browser); await p.goto(BASE + FLAG + '#gw'); await waitFor(p, () => !!window.__sgTiles, 5000);
      await p.click('#gw-open'); await waitFor(p, () => window.__sgGwState && __sgGwState.state === 'ready'); await sleep(400);
      const f1 = await R(p, '#gw-view > .sg-fig:nth-child(1)'), f2 = await R(p, '#gw-view > .sg-fig:nth-child(2)'), f3 = await R(p, '#gw-view > .sg-fig:nth-child(3)');
      ok(f2.t >= f1.b - 1 && Math.abs(f2.t - f3.t) < 2 && f3.r <= f2.l + 1, 'K13 the labelled player sits beside the spectrogram, under the strain chart');
      ok((await R(p, '#gw-box')).w > 600, 'K14 the strain chart keeps the full viewer width');
      await ctx.close(); }
    for (const vp of [{ width: 1024, height: 768 }, { width: 390, height: 844 }]) {
      const tag = vp.width + 'px'; const { p, ctx } = await newPage(browser, vp); await p.goto(BASE + FLAG + '#em'); await waitFor(p, () => !!window.__sgTiles, 5000);
      await p.click('#em-open'); await waitFor(p, () => window.__sgLandsatState && __sgLandsatState.state === 'ready'); await sleep(400);
      const f = await R(p, '#em-fig'), s1 = await R(p, '#em-view .em-sel'), vw = await R(p, '#st-viewer'), cv = await R(p, '#em-cv');
      ok(s1.b <= f.t + 1 && f.w <= vw.w && Math.abs(cv.w / cv.h - 826 / 1138) < 0.01, `K15 ${tag}: one column, controls above the picture, aspect kept`);
      const hb = await hdrB(p), pl = await R(p, '#st-places'), pk = await R(p, '#st-pick');
      ok(f.t >= hb - 0.5 && f.b <= vp.height + 0.5 && pl && pl.b <= f.t + 1 && pk && pk.t >= f.b - 1, `K15b ${tag}: after Open the whole picture is on screen; place list above it, readout directly after it`);
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `K16 ${tag}: no sideways scroll`);
      await ctx.close(); }
    // K17 the sticky header never covers the subject bar after a subject change; its links are really clickable there
    for (const vp of [{ width: 1440, height: 900 }, { width: 1280, height: 720 }, { width: 1024, height: 768 }, { width: 390, height: 844 }]) {
      const tag = vp.width + 'px'; const { p, ctx } = await newPage(browser, vp); await p.goto(BASE + FLAG); await waitFor(p, () => !!window.__sgTiles, 5000);
      for (const k of HOSTED) { await p.click(`.st-tile[data-s=${k}]`); await sleep(300);
        const r = await p.evaluate(() => { const hb = document.querySelector('header.top').getBoundingClientRect().bottom, bar = document.querySelector('.st-bar').getBoundingClientRect();
          const hit = id => { const e = document.getElementById(id); if (!e || getComputedStyle(e).display === 'none') return true; const b = e.getBoundingClientRect(); const at = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return at === e || e.contains(at); };
          return { clear: bar.top >= hb - 0.5, hits: ['st-glance', 'st-all', 'st-jump'].every(hit), focus: document.activeElement && document.activeElement.id };
        });
        ok(r.clear && r.hits, `K17 ${tag} ${k}: subject bar below the header, its links clickable ` + JSON.stringify(r)); } await ctx.close(); }

    // ---------- D2. every subject (D-2): each view opens in the host; leaving keeps it (or stops a load honestly); returning
    // redraws; leaving while code or data is in flight cancels it; eviction releases; audio pauses; text and Where lines kept
    console.log('D2. all subjects');
    const openView = async (p, sel) => { await p.click(sel + ':visible'); };
    const viewsUp = (p, k) => p.evaluate(k => __sgTiles.state(k).map(x => x[1]), k);
    const drawn = (p, k) => p.evaluate(secs => { const out = [];
      for (const id of secs) for (const c of document.getElementById(id).querySelectorAll('canvas, svg')) { const r = c.getBoundingClientRect(); if (!r.width || !r.height || c.closest('[hidden]')) continue;
        if (c.tagName === 'CANVAS') { let ink = false; try { const x = c.getContext('2d'), d = x && x.getImageData(0, 0, c.width, c.height).data; if (d) for (let i = 3; i < d.length; i += 4 * 97) if (d[i]) { ink = true; break; } } catch (e) { ink = true; }
          out.push(['canvas', c.id || '', ink]); } else out.push(['svg', c.id || '', c.querySelectorAll('path, rect, line, circle, polyline, text').length > 0]); }
      return out; }, D2[k].secs);
    const readyIn = (p, k, ms = 15000) => waitFor(p, k => !__sgTiles.state(k).some(x => x[1] === 'loading') && __sgTiles.state(k).some(x => x[1] === 'ready' || x[1] === 'paused'), ms, k);
    for (const k of D2KEYS) {
      const { p, ctx, log } = await newPage(browser); await p.goto(BASE + FLAG + '#' + k); await waitFor(p, () => !!window.__sgTiles, 5000);
      ok((await T(p)).active === k && (await focusId(p)) === D2[k].head, `D2a ${k}: routes in the host with focus on its heading`);
      const n0 = log.reqs.length; let all = true;
      for (const [sel] of D2[k].views) { await openView(p, sel); const okv = await waitFor(p, (a) => { const s = __sgTiles.state(a[0]); return s[s.length - 1 - a[1]] && ['ready', 'paused'].includes(s[s.length - 1 - a[1]][1]); }, 20000, [k, D2[k].views.findIndex(v => v[0] === sel)]); if (!okv) all = false; }
      await waitFor(p, () => __sgTiles.status.startsWith('Ready'), 3000);
      ok(all && (await T(p)).status.startsWith('Ready'), `D2b ${k}: every view opens and is ready inside the viewer (${JSON.stringify(await viewsUp(p, k))}, "${(await T(p)).status}")`);
      const d0 = await drawn(p, k), s0 = await p.evaluate(k => __sgTiles.state(k), k); ok(d0.length && d0.some(x => x[2]), `D2c ${k}: its pictures and charts are drawn ` + JSON.stringify(d0));
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `D2d ${k}: no sideways scroll at 1440 px`);
      const other = k === 'radio' ? 'gw' : 'radio';
      await p.click(`.st-tile[data-s=${other}]`); await sleep(500);
      const away = await p.evaluate(k => __sgTiles.state(k), k);
      // released rule kept: the 21-year Schumann grid stops when its section is left (its loader's own hashchange rule)
      const kept = away.every((x, i) => x[1] !== 'failed' && (!['ready', 'paused'].includes(s0[i][1]) || ['ready', 'paused'].includes(x[1]) || (k === 'schumann' && x[0] === '21 years')));
      ok(kept, `D2e ${k}: leaving keeps its loaded views; none fails while hidden ` + JSON.stringify(away));
      if (k === 'schumann') ok(away[0][1] === 'not loaded' && await p.evaluate(() => /Stopped: you left this section\./.test(document.getElementById('sl-status').textContent)), 'D2e schumann: the 21-year grid stops by its released rule and says so');
      await p.goto(BASE + FLAG + '#' + k).catch(() => {}); await p.evaluate(k => { location.hash = '#' + k; }, k); await sleep(800);
      const d1 = await drawn(p, k);
      const same = k === 'schumann' ? d1.some(x => x[2]) : JSON.stringify(d1) === JSON.stringify(d0);
      ok((await T(p)).status.startsWith('Ready') && same, `D2f ${k}: returning shows it ready and redrawn as before (${JSON.stringify(d1)})`);
      ok(log.errors.length === 0, `D2g ${k}: no page errors (${log.errors.join('; ')})`);
      await ctx.close(); }
    // D2h leaving while its data is in flight: the request is cancelled, the view says so and never becomes ready later
    for (const k of D2KEYS) for (const [sel, data, , lk] of D2[k].views) {
      if (!data || sel === '#swd-open' || sel === '#sr-v2') continue;   // dependants: covered below
      const { p, ctx, log } = await newPage(browser); let rel; const gate = new Promise(x => { rel = x; });
      await p.route(data, async r => { await gate; try { await r.fallback(); } catch (e) { /* aborted */ } });
      await p.goto(BASE + FLAG + '#' + k); await waitFor(p, () => !!window.__sgTiles, 5000);
      await openView(p, sel); await waitFor(p, (a) => __sgTiles.state(a).some(x => x[1] === 'loading'), 8000, k);
      await p.click(`.st-tile[data-s=${k === 'radio' ? 'gw' : 'radio'}]`); await sleep(300);
      const st0 = await p.evaluate(k => __sgTiles.state(k).map(x => x[1]), k);
      const msg = await p.evaluate(secs => secs.map(id => document.getElementById(id).textContent).join(' '), D2[k].secs);
      rel(); await sleep(1500);
      const st1 = await p.evaluate(k => __sgTiles.state(k).map(x => x[1]), k);
      ok(!st0.includes('loading') && /Stopped when you left this subject|Stopped: you left this section/.test(msg) && !st1.includes('ready'), `D2h ${k} ${sel}: leaving during its data load stops it honestly and it never turns ready later (${st0} → ${st1})`);
      ok(log.errors.length === 0, `D2h ${k} ${sel}: no page errors (${log.errors.join('; ')})`); await ctx.close(); }
    // D2i leaving while its code is in flight: the loader is cancelled, nothing opens later, and Open works afterwards
    for (const k of D2KEYS) for (const [sel, , code, lk] of D2[k].views) {
      if (!code || !lk || ['em', 'sound', 'gw'].includes(k) || sel === '#swd-open' || sel === '#sr-v2') continue;
      const { p, ctx, log } = await newPage(browser); let rel; const gate = new Promise(x => { rel = x; });
      await p.route(new RegExp(code + '\\.js'), async r => { await gate; try { await r.fallback(); } catch (e) { /* aborted */ } });
      await p.goto(BASE + FLAG + '#' + k); await waitFor(p, () => !!window.__sgTiles, 5000);
      await openView(p, sel); await waitFor(p, lk => window.__sgLoaders[lk] && __sgLoaders[lk].pending, 5000, lk);
      await p.click(`.st-tile[data-s=${k === 'radio' ? 'gw' : 'radio'}]`); await sleep(300);
      const pend = await p.evaluate(lk => __sgLoaders[lk].pending, lk);
      rel(); await sleep(1200); const n = log.reqs.length;
      const after = await p.evaluate(k => __sgTiles.state(k).map(x => x[1]), k);
      ok(!pend && !after.includes('ready') && !after.includes('loading'), `D2i ${k} ${sel}: leaving cancels its code load; nothing opens later (${after})`);
      await p.evaluate(k => { location.hash = '#' + k; }, k); await sleep(300); await openView(p, sel); const up = await readyIn(p, k, 20000);
      ok(up && log.errors.length === 0, `D2i ${k} ${sel}: Open works afterwards (${log.errors.join('; ')})`); await ctx.close(); }
    // D2j dependants: the swell directions and the 21-year Schumann grid stop when their subject is left during load
    for (const [k, first, sel, data] of [['swell', '#sw-open', '#swd-open', /assets\/signals\/swelldir\//], ['schumann', '#sr-open', '#sr-v2', /assets\/signals\/schumann-longterm\//]]) {
      const { p, ctx, log } = await newPage(browser); let rel; const gate = new Promise(x => { rel = x; });
      await p.goto(BASE + FLAG + '#' + k); await waitFor(p, () => !!window.__sgTiles, 5000); await openView(p, first); await readyIn(p, k);
      await p.route(data, async r => { await gate; try { await r.fallback(); } catch (e) { /* aborted */ } });
      await openView(p, sel); await sleep(500); await p.click('.st-tile[data-s=radio]'); await sleep(300); rel(); await sleep(1500);
      const s = await p.evaluate(k => __sgTiles.state(k), k);
      ok(s[0][1] === 'not loaded' && s[s.length - 1][1] === 'ready', `D2j ${k}: the dependent view stopped, the main view kept (${JSON.stringify(s)})`);
      ok(log.errors.length === 0, `D2j ${k}: no page errors`); await ctx.close(); }
    // D2k eviction (cap=1): the previous subject is released by its own release; returning says so; Open reloads it
    { const { p, ctx, log } = await newPage(browser); await p.goto(BASE + FLAG + '?cap=1#magnetic'); await waitFor(p, () => !!window.__sgTiles, 5000);
      let prev = null;
      for (const k of ['magnetic', 'infrasound', 'spectral', 'solar', 'swell', 'calls', 'seismic', 'schumann', 'ionosphere', 'radioastro', 'radio', 'overview']) {
        await p.evaluate(k => { location.hash = '#' + k; }, k); await sleep(250); await openView(p, D2[k].views[0][0]); await readyIn(p, k, 20000); await sleep(300);
        if (prev) { const s = await p.evaluate(k => __sgTiles.state(k).map(x => x[1]), prev);
          ok(s.every(x => x === 'not loaded') && (await p.evaluate(k => __sgTiles.released.includes(k), prev)), `D2k cap=1: ${prev} released when ${k} loaded (${s})`); }
        prev = k; }
      await p.evaluate(() => { location.hash = '#magnetic'; }); await sleep(300);
      ok((await T(p)).status === 'Released: open again to reload', 'D2k returning to a released subject says so');
      await openView(p, '#sm-open'); ok(await readyIn(p, 'magnetic'), 'D2k Open reloads a released subject');
      ok(log.errors.length === 0, `D2k no page errors (${log.errors.join('; ')})`); await ctx.close(); }
    // D2l sound: animal calls and the earthquake recording pause when their subject is left, and do not restart on return
    for (const [k, open, play, msgId] of [['calls', '.sa-open', '#sa-play', 'sa-pmsg'], ['seismic', '#ss-open', '#ss-play', 'ss-pmsg']]) {
      const { p, ctx, log } = await newPage(browser); await p.goto(BASE + FLAG + '#' + k); await waitFor(p, () => !!window.__sgTiles, 5000);
      await openView(p, open); await readyIn(p, k); await p.click(play); await waitFor(p, () => [...document.querySelectorAll('audio')].some(a => !a.paused), 6000); await sleep(400);
      ok((await T(p)).status === 'Playing', `D2l ${k}: playing`);
      await p.click('.st-tile[data-s=radio]'); await sleep(300);
      const au = await audioState(p), m = await p.evaluate(id => document.getElementById(id).textContent, msgId);
      ok(au.length && au.every(a => a.paused) && /Paused because you left this subject/.test(m), `D2l ${k}: leaving pauses it and says so (${m})`);
      await p.evaluate(k => { location.hash = '#' + k; }, k); await sleep(800);
      ok((await audioState(p)).every(a => a.paused) && (await T(p)).status !== 'Playing', `D2l ${k}: returning does not restart it`);
      ok(log.errors.length === 0, `D2l ${k}: no page errors`); await ctx.close(); }
    // D2m statements kept and placed: every released text of every subject section is on the flagged page; each "Where:" line
    // stays a direct child before its stage, never in About; explanation-only sections are not rearranged
    { const texts = sel => `[...document.querySelectorAll('${sel} :is(p,li,dt,dd,h3,h4,summary,button,label,th,td,a,caption,figcaption)')].filter(e => !e.closest('.st-about-h') && !e.classList.contains('st-about-h')).map(e => e.textContent.replace(/\\s+/g, ' ').trim()).filter(Boolean).sort()`;
      const a = await newPage(browser); await a.p.goto(BASE + FULLP); await sleep(300);
      const b2 = await newPage(browser); await b2.p.goto(BASE + FLAG); await waitFor(b2.p, () => !!window.__sgTiles, 5000);
      for (const k of D2KEYS) for (const id of D2[k].secs) {
        const x = await a.p.evaluate(texts('#' + id)), y = await b2.p.evaluate(texts('#' + id));
        ok(JSON.stringify(x) === JSON.stringify(y) && x.length > 3, `D2m ${id}: every released text kept (${x.length} items)`);
        const w = await b2.p.evaluate(id => { const s = document.getElementById(id), ps = [...s.querySelectorAll('p.sg-where')].filter(p => /^\\s*Where:/.test(p.textContent));
          return { n: ps.length, ok: ps.every(p => p.parentNode === s && !p.closest('.st-about')), about: s.querySelectorAll('.st-about').length, stage: !!s.querySelector('button, .sg-load, .sg-ctl') }; }, id);
        ok(w.ok && w.about <= 1 && (w.stage || w.about === 0), `D2m ${id}: Where lines in place (${w.n}); About only where there is a stage (${w.about})`); }
      await a.ctx.close(); await b2.ctx.close(); }
    // D2n phone width: each subject opens with no sideways scroll
    { const { p, ctx, log } = await newPage(browser, { width: 390, height: 844 }); await p.goto(BASE + FLAG); await waitFor(p, () => !!window.__sgTiles, 5000);
      const wide = [];
      for (const k of D2KEYS) { await p.evaluate(k => { location.hash = '#' + k; }, k); await sleep(200); await openView(p, D2[k].views[0][0]); await readyIn(p, k, 20000); await sleep(300);
        if (!(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth))) wide.push(k); }
      ok(wide.length === 0, 'D2n 390 px: no sideways scroll in any subject ' + wide.join(' ')); ok(log.errors.length === 0, `D2n no page errors (${log.errors.join('; ')})`); await ctx.close(); }
    // D2o the fit guard (GPT recheck note 2): a recorded position of 0 is still a pending fit
    { const { p, ctx } = await newPage(browser, { width: 1280, height: 720 }); await p.goto(BASE + FLAG + '#em'); await waitFor(p, () => !!window.__sgTiles, 5000);
      await p.evaluate(() => scrollTo(0, 0)); await sleep(100); ok(await p.evaluate(() => scrollY === 0), 'D2o page at the top before Open');
      await p.focus('#em-open'); await p.keyboard.press('Enter'); await waitFor(p, () => window.__sgLandsatState && __sgLandsatState.state === 'ready' && __sgLandsatState.vstate === 'ready'); await sleep(400);
      const f = await p.evaluate(() => { const r = document.getElementById('em-fig').getBoundingClientRect(); return { t: r.top, b: r.bottom, hb: document.querySelector('header.top').getBoundingClientRect().bottom, y: scrollY }; });
      ok(f.y > 0 && f.t >= f.hb - 0.5 && f.b <= 720.5, `D2o Open from scroll position 0 still fits the whole picture (${JSON.stringify(f)})`); await ctx.close(); }

    // ---------- J. partial start failure (GPT D-1 review R1): a fault at each setup stage must leave the released page intact
    console.log('J. partial start failure');
    { const base = served['signals-tiles.js'] || read('signals-tiles.js'), html0 = served['signals.html'] || read('signals.html');
      const FAULTS = [
        ['before-mutation', '', "for (const id in SUBJ) if (!$(id)) throw new Error('missing section ' + id);\n", "for (const id in SUBJ) if (!$(id)) throw new Error('missing section ' + id);\nthrow new Error('fault: before mutation');\n"],
        ['partial-move', '', "viewer.append(c); }\n  for (const id in SECKIDS) aboutAfterStage", "viewer.append(c); if (c.id === 'calls') throw new Error('fault: partial move'); }\n  for (const id in SECKIDS) aboutAfterStage"],
        ['after-hide', '', "  if (lede) lede.hidden = true;\n  viewer.append(diag);", "  throw new Error('fault: after hide');\n  if (lede) lede.hidden = true;\n  viewer.append(diag);"],
        ['after-insertion', '', "document.body.classList.add('st-on', 'st-home');\n", "document.body.classList.add('st-on', 'st-home');\nthrow new Error('fault: after insertion');\n"],
        ['before-route', '#em', "live = true;\nroute(!!location.hash);", "throw new Error('fault: before route');\nlive = true;\nroute(!!location.hash);"],
        ['after-route', '#sound', "route(!!location.hash);\n\nwindow.__sgTiles", "route(!!location.hash);\nthrow new Error('fault: after route');\nwindow.__sgTiles"]];
      // the released order of #sg-main's children, from the unflagged page
      let order; { const { p, ctx } = await newPage(browser); await p.goto(BASE + FULLP); await sleep(300);
        order = await p.evaluate(() => [...document.getElementById('sg-main').children].map(c => c.id || c.className || c.tagName)); await ctx.close(); }
      for (const [name, hash, find, rep] of FAULTS) {
        if (!base.includes(find)) { ok(false, `J ${name}: fault point not found in the served host`); continue; }
        const js = base.replace(find, rep), html = html0.replace(sri(base), sri(js));
        const { p, ctx, log } = await newPage(browser);
        await p.route(/signals-tiles\.js(\?|$)/, r => r.fulfill({ contentType: 'application/javascript', body: js }));
        await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: html }));
        await p.goto(BASE + FLAG + hash); await sleep(700);
        const r = await p.evaluate(() => ({ banner: (document.querySelector('.st-banner') || {}).textContent || '', host: !!window.__sgTiles,
          added: document.querySelectorAll('.st-shell, .st-skip, .st-bar, #st-viewer').length, body: document.body.className,
          kids: [...document.getElementById('sg-main').children].filter(c => !c.classList.contains('st-banner')).map(c => [c.id || c.className || c.tagName, c.hidden, c.classList.contains('st-subject'), c.dataset.stParked || '']),
          once: ['em', 'sound', 'gw', 'seismic', 'overview'].every(id => document.querySelectorAll('#' + id).length === 1),
          tabindex: ['em-h', 'sd-h', 'gw-h'].filter(id => !document.getElementById(id) || document.getElementById(id).hasAttribute('tabindex')),
          audio: document.querySelectorAll('audio').length, pending: Object.values(window.__sgLoaders || {}).filter(l => l.pending).length, mod: !!window.__sgLandsat }));
        ok(/could not start/.test(r.banner) && /full page, with every section/.test(r.banner), `J ${name}: honest notice (${r.banner})`);
        ok(!r.host && r.added === 0 && !/st-on|st-home/.test(r.body), `J ${name}: every host addition removed`);
        ok(JSON.stringify(r.kids.map(k => k[0])) === JSON.stringify(order), `J ${name}: original order of the page restored`);
        ok(r.kids.every(k => !k[1] && !k[2] && !k[3]), `J ${name}: every section visible, unmarked: ` + JSON.stringify(r.kids.filter(k => k[1] || k[2] || k[3])));
        ok(r.once && r.tabindex.length === 0, `J ${name}: one copy of each section; no leftover focus targets`);
        ok(r.audio === 0 && r.pending === 0 && !r.mod, `J ${name}: nothing loading or playing`);
        await sleep(300); ok(log.errors.length === 0, `J ${name}: no page error after rollback (no queued host update): ${log.errors.join('; ')}`);
        await p.evaluate(() => { location.hash = '#gw'; }); await sleep(300);
        ok(await p.evaluate(() => [...document.getElementById('sg-main').children].every(c => !c.hidden) && location.search === ''), `J ${name}: anchors work; no host reaction`);
        const n = log.reqs.length; if (!(await p.$('#em-open:visible'))) { ok(false, `J ${name}: the released Open action works (Open not on the page)`); await ctx.close(); continue; } await p.click('#em-open'); const got = await waitFor(p, () => window.__sgLandsatState && __sgLandsatState.state === 'ready', 15000);
        ok(got && log.reqs.slice(n).some(u => /assets\/signals\/landsat\//.test(u)), `J ${name}: the released Open action works`);
        await ctx.close(); }
    }
  } catch (e) { fail++; fails.push('exception: ' + e.message); console.log('  EXCEPTION ' + e.stack); }
  await browser.close();
  if (MEASURE) {
    const sz = f => fs.statSync(path.join(ROOT, f)).size;
    M.files = Object.fromEntries(['signals-tiles.js', 'signals-tiles.css', 'signals.html', 'signals-landsat.js', 'signals-s2pair.js', 'signals-s1pair.js', 'signals-sound.js', 'signals-soundscape.js', 'signals-gw.js'].map(f => [f, sz(f)]));
    const sha = f => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, f))).digest('hex');
    M.codeIdentity = { head: require('child_process').execSync(`git -C ${ROOT} rev-parse HEAD`).toString().trim(), worktreeClean: require('child_process').execSync(`git -C ${ROOT} status --porcelain -- signals-tiles.js signals-tiles.css signals.html`).toString() === '',
      'signals-tiles.js': sha('signals-tiles.js'), 'signals-tiles.css': sha('signals-tiles.css'), 'signals.html': sha('signals.html') };
    const out = path.join(ROOT, process.env.MEASURE_DIR || 'reviews/evidence/2026-12-17-signals-tiles-proof-r1'); fs.mkdirSync(out, { recursive: true });
    fs.writeFileSync(path.join(out, 'measure.json'), JSON.stringify(M, null, 1) + '\n');
  }
  console.log(`\n${pass} passed, ${fail} failed${BREAK ? ' (BREAK=' + BREAK + ')' : ''}`);
  if (fail) console.log(fails.map(f => ' - ' + f).join('\n'));
  process.exit(fail ? 1 : 0);
})();
