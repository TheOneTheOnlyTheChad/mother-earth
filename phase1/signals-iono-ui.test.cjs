/* Signals page, section 9 ionosphere (one ionogram image with separate labels) — signals-iono-ui preview, 6 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-iono-ui.test.cjs
 *   IONO_PAYLOAD=<private pending-payload dir> ... (local runs only; default is the committed SYNTHETIC fixture)
 * Builds a base export (git archive HEAD) and an ENABLED export with phase1/signals/build_iono.py, then serves each from disk
 * through Playwright routes (external hosts blocked; Chromium). Expected values come from the payload's content.json and the
 * build's own pins, never from what the page loads.
 * Contract (assessment rev 2.1, D1–D11 as GPT recommended; Chad 6 Dec): nothing fetched before Open; static description, label
 * key, values table with kinds and credit available without loading; one Open = module + one image; length and sha256 before
 * decode; dimension check; one 15 s deadline; integrity failures terminal, network failures retryable; nothing partial shown;
 * labels drawn separately and switchable; no request to the provider's hosts; D9 budgets (first open 26,000 B, all new requested
 * bytes; static growth 14,000 B). The disabled side is phase1/signals-iono-disabled.test.cjs.
 * Since 8 Dec 2026 (activation preview): on an activated HEAD the base is HEAD with the feature removed (build_iono.py disable); the
 * GR13L activation itself is proved by phase1/signals-iono-activated.test.cjs.
 * BREAK=<name> edits the enabled export's module (loader SRI restamped); the edit must apply (else exit 2) and the suite must fail. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'), os = require('os');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const PAYLOAD = process.env.IONO_PAYLOAD || path.join(ROOT, 'phase1/fixtures/signals-iono-synthetic');
const SYNTH = !process.env.IONO_PAYLOAD;
const C = JSON.parse(fs.readFileSync(path.join(PAYLOAD, 'content.json'), 'utf8'));
const BUDGET = { firstOpen: 26000, staticGrowth: 14000 };
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'iono-ui-')), HEADX = path.join(TMP, 'head'), BASE = path.join(TMP, 'base'), EN = path.join(TMP, 'enabled');
fs.mkdirSync(HEADX); execFileSync('sh', ['-c', `git -C "${ROOT}" archive HEAD | tar -x -C "${HEADX}"`]);
// Since the activation (8 Dec 2026) HEAD may already carry the GR13L feature: the base is then HEAD with it removed by the builder's
// own inverse (build_iono.py disable), so this lifecycle suite keeps building the synthetic fixture onto a feature-free page.
const ACTIVATED = fs.existsSync(path.join(HEADX, 'signals-iono.js'));
if (ACTIVATED) execFileSync('python3', ['-I', path.join(ROOT, 'phase1/signals/build_iono.py'), 'disable', '--tree', HEADX, '--payload', path.join(HEADX, 'phase1/signals/iono/gr13l'), '--out', BASE]);
else fs.renameSync(HEADX, BASE);
for (const f of ['phase1/signals/build_iono.py', 'phase1/signals/iono/signals-iono.src.js', 'phase1/signals/iono/section.tpl.html', 'phase1/signals/iono/loader.tpl.html'])
  { fs.mkdirSync(path.dirname(path.join(BASE, f)), { recursive: true }); fs.copyFileSync(path.join(ROOT, f), path.join(BASE, f)); }   // the working tree's tooling under test
const BUILD = JSON.parse(execFileSync('python3', ['-I', path.join(BASE, 'phase1/signals/build_iono.py'), 'enable', '--tree', BASE, '--payload', PAYLOAD, '--out', EN, '--key', '202612061000']).toString().trim().split('\n').pop());
const BREAKS = {
  'eager-load': [["window.__sgIono = Object.freeze({ open });", "setTimeout(() => open(performance.now()), 0); window.__sgIono = Object.freeze({ open });"]],
  'no-hash': [["if (buf.byteLength !== bytes || await hex(buf) !== sha)", "if (false)"]],
  'no-cap': [["const buf = await readCapped(r, bytes);", "const buf = await r.arrayBuffer();"]],
  'no-dims-check': [["if (img.naturalWidth !== P.img[4] || img.naturalHeight !== P.img[5])", "if (false)"]],
  'retry-after-integrity': [["const again = kind !== 'integrity';", "const again = true;"]],
  'no-retry-network': [["const again = kind !== 'integrity';", "const again = false;"]],
  'stale-adopt': [["const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;", "const alive = () => true;"]],
  'no-prereveal-check': [["    if (left() < 0) throw E(LATE, 'timeout');\n", "\n"]],
  'no-leave-reset': [["  if (S.state === 'idle') return;\n  retire();", "  return;\n  retire();"]],
  'labels-not-switchable': [["$('io-svg').style.display = e.target.checked ? '' : 'none';", "void 0;"]],
  'mark-moved': [["<circle cx=\"${x}\" cy=\"${y}\"", "<circle cx=\"${x + 40}\" cy=\"${y}\""]],
  'anchor-moved': [["x2=\"${ax}\" y2=\"${ay}\"", "x2=\"${ax + 25}\" y2=\"${ay}\""]],
  'no-leader': [["<line x1=\"${x}\" y1=\"${y}\" x2=\"${ax}\" y2=\"${ay}\"/>", ""]],
};
if (BREAK && !BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let JS = fs.readFileSync(path.join(EN, 'signals-iono.js'), 'utf8');
if (BREAK) { for (const [a, z] of BREAKS[BREAK]) { const i = JS.indexOf(a); if (i < 0) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); } JS = JS.slice(0, i) + z + JS.slice(i + a.length); }
  console.log(`BREAK applied (pattern found): ${BREAK}`); }
const HTML_EN = fs.readFileSync(path.join(EN, 'signals.html'), 'utf8').replace(/(s\.src='signals-iono\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(JS)}'`);
const HTML_BASE = fs.readFileSync(path.join(BASE, 'signals.html'), 'utf8');
const IMG = fs.readFileSync(path.join(EN, 'assets/signals/ionosphere', C.image[0]));
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };

// 0. build-level checks (no browser)
ok('0a payload image equals its pins', IMG.length === C.image[1] && sha256(IMG) === C.image[2]);
ok('0b build reports first open = module + image', BUILD.first_open_bytes === Buffer.byteLength(fs.readFileSync(path.join(EN, 'signals-iono.js'))) + C.image[1], BUILD);
ok(`0c first open within ${BUDGET.firstOpen} B (D9)`, BUILD.first_open_bytes <= BUDGET.firstOpen, BUILD.first_open_bytes);
const growth = Buffer.byteLength(fs.readFileSync(path.join(EN, 'signals.html'))) - Buffer.byteLength(HTML_BASE);
ok(`0d signals.html static growth within ${BUDGET.staticGrowth} B (D9)`, growth > 0 && growth <= BUDGET.staticGrowth, growth);
ok('0e module carries coordinates only: no label text, alt text or provider hosts', !C.marks.some(m => JS.includes(m[4])) && !JS.includes(C.alt) && !/lgdc|giro\.uml/i.test(JS));
const FORBID = SYNTH ? [] : [C.image[2]];   // the committed synthetic fixture is allowed in the tree; a private payload's image never is
const dis = (t) => { try { execFileSync('python3', ['-I', path.join(BASE, 'phase1/signals/build_iono.py'), 'check-disabled', '--tree', t, '--forbid-sha', ...FORBID]); return true; } catch (e) { return false; } };
ok('0f the base export passes the disabled check', dis(BASE));
ok('0g the enabled export fails the disabled check (the checker bites)', !dis(EN));
ok('0h every anchor verified by the builder against the image (class, window, ratio/below rules)', Array.isArray(BUILD.anchors) && BUILD.anchors.length === C.marks.length && BUILD.anchors.every((a, i) => a.mark === C.marks[i][0] && a.anchor[0] === C.marks[i][5] && a.anchor[1] === C.marks[i][6]), BUILD.anchors);
const enableWith = (mut) => { const d = fs.mkdtempSync(path.join(TMP, 'mut-')), c = JSON.parse(JSON.stringify(C)); mut(c);
  fs.writeFileSync(path.join(d, 'content.json'), JSON.stringify(c)); fs.copyFileSync(path.join(PAYLOAD, C.image[0]), path.join(d, C.image[0]));
  try { execFileSync('python3', ['-I', path.join(BASE, 'phase1/signals/build_iono.py'), 'enable', '--tree', BASE, '--payload', d, '--out', path.join(d, 'out'), '--key', 'x']); return 'built'; }
  catch (e) { return String(e.stdout || ''); } };
const blank = (() => { for (let y = 5; y < C.image[5] - 5; y += 7) for (let x = 5; x < C.image[4] - 5; x += 7) { const r = enableWith(c => { c.marks[0][5] = x; c.marks[0][6] = y; }); if (/is not on a/.test(r)) return r; } return 'no blank found'; })();
ok('0i control: an anchor moved off its feature is refused by the builder', /mark 1: anchor .* is not on a/.test(blank), blank.slice(0, 120));
ok('0j control: a badge placed on the anchored feature is refused (would cover classified pixels)', /badge at .* would cover/.test(enableWith(c => { c.marks[0][1] = c.marks[0][5]; c.marks[0][2] = c.marks[0][6]; })));
const rk = C.marks.findIndex(m => m[7].ratio_to);
ok('0k control: a repeated-trip anchor whose same-band ratio is outside its window is refused', rk < 0 || /ratio .* outside/.test(enableWith(c => { c.marks[rk][7].ratio = [3.5, 4.5]; })));
console.log('measured: module', BUILD.module[1], 'image', C.image[1], 'first open', BUILD.first_open_bytes, 'static growth', growth, SYNTH ? '(synthetic fixture)' : '(private payload)');

async function page(opts = {}) {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
  const log = { mod: 0, img: 0, ext: [], bytes: {} }, errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('request', r => { const u = r.url(); if (!u.startsWith('http://localhost/')) log.ext.push(u); });
  await p.route('**/*', async r => {
    const u = new URL(r.request().url());
    if (u.host !== 'localhost') return r.abort();
    const rel = decodeURIComponent(u.pathname.slice(1)) || 'index.html';
    if (rel === 'signals.html') return r.fulfill({ contentType: 'text/html', body: HTML_EN });
    if (rel === 'signals-iono.js') { log.mod++; log.bytes.mod = Buffer.byteLength(JS); return r.fulfill({ contentType: 'application/javascript', body: JS }); }
    if (rel.startsWith('assets/signals/ionosphere/')) { log.img++; const n = log.img;
      if (opts.http && !(opts.httpOnce && n > 1)) return r.fulfill({ status: opts.http, body: 'unavailable' });
      let body = opts.body || IMG; if (opts.tamper) { body = Buffer.from(body); body[body.length - 30] ^= 1; }
      if (opts.delay) await new Promise(z => setTimeout(z, opts.delay));
      log.bytes.img = body.length; try { await r.fulfill({ body, contentType: 'image/webp' }); } catch (e) { /* aborted */ } return; }
    const f = path.join(EN, rel); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
    return r.fulfill({ body: fs.readFileSync(f) });
  });
  if (opts.init) await p.addInitScript(opts.init);
  await p.goto('http://localhost/signals.html?design=full'); await p.waitForTimeout(300);
  return { b, p, log, errs };
}
const settle = p => p.waitForFunction(() => window.__sgIonoState && ['ready', 'failed'].includes(window.__sgIonoState.state), null, { timeout: 30000 });
const St = p => p.evaluate(() => { const s = window.__sgIonoState; return { state: s.state, why: s.why, kind: s.kind, gen: s.gen }; });
const ui = p => p.evaluate(() => ({ btnHidden: document.getElementById('io-open').hidden, btnText: document.getElementById('io-open').textContent,
  status: document.getElementById('io-status').textContent, viewEmpty: document.getElementById('io-view').hidden && document.getElementById('io-view').innerHTML === '' }));

(async () => {
  { const { b, p, log, errs } = await page(); try {
    await p.waitForTimeout(500); ok('1a nothing fetched before Open', log.mod === 0 && log.img === 0, log);
    const st = await p.evaluate(() => ({ steps: document.querySelectorAll('#io-steps li').length, words: (document.getElementById('io-words') || {}).textContent || '',
      key: [...document.querySelectorAll('#io-key li')].map(l => [l.value, l.textContent]), rows: [...document.querySelectorAll('#io-table tbody tr')].map(r => [...r.children].map(c => c.textContent)),
      credit: document.getElementById('io-credit').textContent, alt: document.getElementById('io-view').dataset.alt,
      cat: [...document.querySelectorAll('.sg-cat li, li')].map(l => l.textContent).find(t => /^9\.\s/.test(t.trim())) || '' }));
    ok('1b six explanation steps and a description in words, before any load', st.steps === 6 && st.words.length > 60, st);
    ok('1c static label key equals the payload marks (number, kind, text)', JSON.stringify(st.key.map(([n, t]) => [n, t])) === JSON.stringify(C.marks.map(m => [m[0], (m[3] === 'obs' ? 'observed echoes: ' : 'drawn by ARTIST (derived): ') + m[4]])), st.key);
    ok('1d static values table equals the payload rows, each value labelled autoscaled — not manually verified, with its kind', JSON.stringify(st.rows) === JSON.stringify(C.rows.map(([a, v, k]) => [a, v + ' (autoscaled — not manually verified)', k])), st.rows);
    ok('1e credit and alt text from the payload', st.credit.includes(C.credit_html.replace(/<[^>]+>/g, '').slice(0, 40)) && st.alt === C.alt);
    ok('1f catalogue entry 9 names the ionosphere example', st.cat.includes(C.catalogue_state), st.cat);
    await p.click('#io-open'); await settle(p); const s = await St(p);
    ok('1g ready, one generation for one Open', s.state === 'ready' && s.gen === 1, s);
    ok('1h exactly module + one image on Open', log.mod === 1 && log.img === 1, log);
    ok(`1i requested bytes on first open within ${BUDGET.firstOpen} B`, log.bytes.mod + log.bytes.img <= BUDGET.firstOpen, log.bytes);
    const v = await p.evaluate(() => { const i = document.getElementById('io-img'), svg = document.getElementById('io-svg');
      return { w: i && i.naturalWidth, h: i && i.naturalHeight, blob: i && i.src.startsWith('blob:'), alt: i && i.alt, vb: svg && svg.getAttribute('viewBox'),
        marks: [...document.querySelectorAll('#io-svg .io-m')].map(g => { const b = g.querySelector('circle:not(.io-end)'), e = g.querySelector('circle.io-end'), l = g.querySelector('line');
          return [+g.querySelector('text').textContent, +b.getAttribute('cx'), +b.getAttribute('cy'), g.classList.contains('io-der') ? 'der' : 'obs', +(e && e.getAttribute('cx')), +(e && e.getAttribute('cy')),
            !!l && +l.getAttribute('x1') === +b.getAttribute('cx') && +l.getAttribute('y1') === +b.getAttribute('cy') && +l.getAttribute('x2') === +(e && e.getAttribute('cx')) && +l.getAttribute('y2') === +(e && e.getAttribute('cy'))]; }),
        overImg: (() => { const a = i.getBoundingClientRect(), c = svg.getBoundingClientRect(); return Math.abs(a.left - c.left) < 1 && Math.abs(a.top - c.top) < 1 && Math.abs(a.width - c.width) < 1 && Math.abs(a.height - c.height) < 1; })() }; });
    ok('1j image decoded at the pinned size from verified bytes (blob URL), alt text set', v.w === C.image[4] && v.h === C.image[5] && v.blob && v.alt === C.alt, v);
    ok('1k labels drawn in a separate SVG over the image: badge at the payload position, leader line from badge to an endpoint dot at the verified anchor', v.vb === `0 0 ${C.image[4]} ${C.image[5]}` && v.overImg && JSON.stringify(v.marks) === JSON.stringify(C.marks.map(m => [m[0], m[1], m[2], m[3], m[5], m[6], true])), v);
    await p.click('#io-show'); const off = await p.evaluate(() => getComputedStyle(document.getElementById('io-svg')).display);
    await p.click('#io-show'); const on = await p.evaluate(() => getComputedStyle(document.getElementById('io-svg')).display);
    ok('1l labels switch off and on; the image stays', off === 'none' && on !== 'none' && await p.evaluate(() => !!document.getElementById('io-img')), [off, on]);
    const u = await ui(p); ok('1m button hidden after load; status names the source rendering', u.btnHidden && /as the source rendered it/.test(u.status), u);
    ok('1n no provider host contacted; the only outside requests are the site\'s existing web fonts', log.ext.every(u => /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u)) && !log.ext.some(u => /lgdc|giro|uml\.edu/i.test(u)), log.ext);
    ok('1o no page errors', errs.length === 0, errs);
  } finally { await b.close(); } }
  // 2. integrity failure is terminal and shows nothing
  { const { b, p } = await page({ tamper: true }); try { await p.click('#io-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('2a tampered image: failed (integrity), nothing shown, no retry', s.state === 'failed' && s.kind === 'integrity' && u.viewEmpty && u.btnHidden, [s, u]); } finally { await b.close(); } }
  { const { b, p } = await page({ body: Buffer.concat([IMG, Buffer.alloc(64)]) }); try { await p.click('#io-open'); await settle(p); const s = await St(p);
    ok('2b oversized image: stopped as integrity failure', s.state === 'failed' && s.kind === 'integrity' && /larger than expected/.test(s.why), s); } finally { await b.close(); } }
  // 3. network failure is retryable, and a retry succeeds
  { const { b, p, log } = await page({ http: 503, httpOnce: true }); try { await p.click('#io-open'); await settle(p); const s1 = await St(p), u1 = await ui(p);
    ok('3a HTTP 503: failed (network), retry offered, nothing shown', s1.state === 'failed' && s1.kind === 'network' && !u1.btnHidden && u1.btnText === 'Try again' && u1.viewEmpty, [s1, u1]);
    await p.click('#io-open'); await settle(p); const s2 = await St(p);
    ok('3b retry loads it (new generation)', s2.state === 'ready' && s2.gen > s1.gen && log.img === 2, [s2, log]); } finally { await b.close(); } }
  // 4. deadline
  { const { b, p } = await page({ delay: 16500 }); try { await p.click('#io-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('4a slower than 15 s: failed (timeout), nothing shown, retry offered', s.state === 'failed' && s.kind === 'timeout' && u.viewEmpty && !u.btnHidden, [s, u]); } finally { await b.close(); } }
  // 5. leaving while loading resets; a late answer is not adopted
  { const { b, p } = await page({ delay: 1500 }); try { await p.click('#io-open'); await p.waitForFunction(() => window.__sgIonoState && window.__sgIonoState.state === 'loading');
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))); await p.waitForTimeout(2500);
    const s = await St(p), u = await ui(p);
    ok('5a pagehide while loading: back to idle, nothing shown, late image not adopted', s.state === 'idle' && u.viewEmpty && !u.btnHidden, [s, u]); } finally { await b.close(); } }
  { const { b, p, log } = await page({ init: '(() => { const d = crypto.subtle.digest.bind(crypto.subtle); crypto.subtle.digest = async (a, b) => { window.__hashing = 1; await new Promise(z => setTimeout(z, 1500)); return d(a, b); }; })();' }); try { await p.click('#io-open');
    await p.waitForFunction(() => window.__hashing === 1); ok('5b setup: image fully fetched before leaving', log.img === 1);
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))); await p.waitForTimeout(2500);
    const s = await St(p), u = await ui(p);
    ok('5b pagehide after the fetch, while hashing: the finished load is not adopted (idle, nothing shown)', s.state === 'idle' && u.viewEmpty, [s, u]); } finally { await b.close(); } }
  // 4b. the deadline passing between decode and reveal (clock moved 20 s after hashing; the 15 s timer has not fired)
  { const { b, p } = await page({ init: '(() => { const n = performance.now.bind(performance); let k = 0; performance.now = () => n() + k; const d = crypto.subtle.digest.bind(crypto.subtle); crypto.subtle.digest = async (a, b) => { const r = await d(a, b); k = 20000; return r; }; })();' }); try { await p.click('#io-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('4b deadline passed before reveal: failed (timeout), nothing shown', s.state === 'failed' && s.kind === 'timeout' && u.viewEmpty, [s, u]); } finally { await b.close(); } }
  // 6. a module that does not match its pinned fingerprint is never run
  { const { b, p, log } = await page(); try { await p.route('**/signals-iono.js*', r => { log.mod++; r.fulfill({ contentType: 'application/javascript', body: JS + '\n//x' }); });
    await p.click('#io-open'); await p.waitForTimeout(1500); const u = await ui(p);
    ok('6a altered module refused by its integrity pin; no image fetched', log.img === 0 && /did not match its fingerprint/.test(u.status) && !(await p.evaluate(() => !!window.__sgIono)), [u, log]); } finally { await b.close(); } }
  // 7. wrong dimensions are refused (served bytes re-pinned to a different-size image)
  if (BREAK !== 'no-hash') { const { b, p } = await page(); try {
    const tiny = Buffer.from('UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA==', 'base64');   // a valid 1x1 lossless WebP
    {
      const js2 = JS.replace(`"${C.image[0]}",${C.image[1]},"${C.image[2]}"`, `"${C.image[0]}",${tiny.length},"${sha256(tiny)}"`);
      ok('7 setup: re-pinned module differs (pins replaced)', js2 !== JS);
      await p.route('**/signals.html*', r => r.fulfill({ contentType: 'text/html', body: HTML_EN.replace(/(s\.src='signals-iono\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(js2)}'`) }));
      await p.route('**/signals-iono.js*', r => r.fulfill({ contentType: 'application/javascript', body: js2 }));
      await p.route('**/assets/signals/ionosphere/**', r => r.fulfill({ body: tiny, contentType: 'image/webp' }));
      await p.goto('http://localhost/signals.html?design=full'); await p.click('#io-open'); await settle(p); const s = await St(p), u = await ui(p);
      ok('7a image with unexpected dimensions: failed (integrity), nothing shown', s.state === 'failed' && s.kind === 'integrity' && /dimensions/.test(s.why) && u.viewEmpty, [s, u]);
    } } finally { await b.close(); } }
  console.log(`signals-iono-ui: ${pass} passed, ${fail} failed`); fs.rmSync(TMP, { recursive: true, force: true }); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e && e.stack || e); process.exit(1); });
