/* Signals page, section 12A radio astronomy (MeerKAT Galactic Centre continuum image) — signals-radioastro-ui preview, 7 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-radioastro-ui.test.cjs
 * Serves `git archive HEAD` from disk through Playwright routes at http://localhost/ (external hosts blocked; Chromium).
 * Contract: assessment rev 2.1 (GPT PASS), Chad's D1–D12 (7 Dec). Expected values are NOT imported from signals-radioastro.js:
 *  - sky fixtures: reviews/evidence/2026-12-07-signals-radioastro-assessment/gc-assessment-results-rev2.json (Astropy, independent);
 *  - stretch constants and the outward-rounding rule: assessment §5 and §6.3, re-implemented here;
 *  - grey codes at sample cells: read from the built WebP with Pillow when this test was written (constants below).
 * Caps (D12): module ≤ 20,000 B; image ≤ 190,000 B; first Open ≤ 215,000 B (two requests); signals.html growth ≤ 7,500 B vs main
 * (0b, frozen 9 Dec 2026 to the reviewed pair 2622f9f / dc3f27d in phase1/signals/historical-gates.cjs; every other check examines HEAD).
 * BREAK=<name> edits the served module (loader SRI restamped) or, for loader-* names, the inline loader; the edit must apply (else exit 2) and the suite must fail. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'), os = require('os');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'radioastro-ui-')); execFileSync('sh', ['-c', `git -C "${ROOT}" archive HEAD | tar -x -C "${TMP}"`]);
const sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const RES = JSON.parse(fs.readFileSync(path.join(TMP, 'reviews/evidence/2026-12-07-signals-radioastro-assessment/gc-assessment-results-rev2.json')));
const FIX = RES.display_geometry_818.fixtures;
const EXP = { img: ['gc-mk-1284-818.webp', 184656, '8c4b6a750e6d18c7f0084c9c25aae70431fdd24212d646d8b7e4fe6cf9124200'], raster: '950de3634d77d24418584ecb220138491ac322d0a4179a65f937341b34e626c6',
  VMIN: -0.001, VMAX: 0.71, SOFT: 0.002, codes: { '0,0': 13, '817,817': 19, '504,552': 245, '409,409': 52, '100,700': 12, '700,100': 17, '300,200': 92 },
  examples: { 19: [-0.0108, 0.0471], 34: [0.947, 1.03], 93: [9.73, 10.1], 179: [98.1, 101], 254: [683, 701], 255: [700, 711] },
  cap: 'Historical continuum image from 2018 observations; not live. Brightness in Jy/beam at nominal reference frequency 1.284 GHz, reconstructed from L-band observations.',
  module: 20000, image: 190000, firstOpen: 215000, growth: 7500 };
const BREAKS = {
  'origin': [["W.cdelt[0] * (u + 1 - W.crpix[0])", "W.cdelt[0] * (u + 0.5 - W.crpix[0])"]],
  'no-flip': [["W.cdelt[1] * ((M - 1 - v) + 1 - W.crpix[1])", "W.cdelt[1] * (v + 1 - W.crpix[1])"]],
  'canvas-offset': [["cx: (x + 0.5).toFixed(3), cy: (y + 0.5).toFixed(3)", "cx: x.toFixed(3), cy: y.toFixed(3)"]],
  'cell-round': [["return [Math.floor((e.clientX - r.left) * M / r.width), Math.floor((e.clientY - r.top) * M / r.height)];", "return [Math.round((e.clientX - r.left) * M / r.width), Math.round((e.clientY - r.top) * M / r.height)];"]],
  'bin-inward': [["(up ? Math.ceil(x / f) : Math.floor(x / f))", "Math.round(x / f)"]],
  'hash-skip': [["if (tot !== pin[1] || await hex(u.buffer) !== pin[2])", "if (tot !== pin[1])"]],
  'size-skip': [["if (bmp.width !== PINS.img[3] || bmp.height !== PINS.img[4])", "if (false)"]],
  'raster-skip': [["ok = await hex(r.buffer) === PINS.img[5];", "ok = true;"]],
  'no-prereveal-check': [["    if (left() < 0) throw E(LATE, 'timeout');\n", "\n"]],
  'stale-adopt': [["const left = () => MS - (performance.now() - t0), alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;", "const left = () => MS - (performance.now() - t0), alive = () => true;"]],
  'no-leave-reset': [["addEventListener('hashchange', () => { if (S.state === 'loading' && location.hash !== '#radioastro')", "addEventListener('hashchange', () => { if (false)"]],
  'old-caption': [["Brightness in Jy/beam at nominal reference frequency 1.284 GHz, reconstructed from L-band observations.</p>", "Brightness in Jy/beam at 1.28 GHz averaged over 856–1712 MHz.</p>"]],
  'extra-request': [["const bytes = await readPinned(PINS.img, ctl.signal);", "fetch(DIR + 'SOURCE.json').catch(() => 0); const bytes = await readPinned(PINS.img, ctl.signal);"]],
  'deadline-long': [["MS = 20000", "MS = 60000"]],
  'no-singleton': [["if (window.__sgRadioAstro) return;", ""]],
  'no-hidden-guard': [["  if (document.hidden) { btn.disabled = false;", "  if (false) { btn.disabled = false;"]],
};
const HBREAKS = {   // applied to the inline loader in signals.html (R1, GPT preview review)
  'loader-no-leave': [["addEventListener('hashchange',()=>{if(location.hash!=='#radioastro')stop('when you left this section')});", ""]],
  'loader-no-hidden': [["document.addEventListener('visibilitychange',()=>{if(document.hidden)stop('because the page was hidden')})", "0"]],
  'loader-stale-onload': [["s.onload=()=>{if(k!==g)return;drop();if(!window.__sgRadioAstro)", "s.onload=()=>{drop();if(!window.__sgRadioAstro)"]],
  'loader-fresh-t0': [["g++;window.__sgRadioAstro.open(t0)};", "g++;window.__sgRadioAstro.open()};"]],
};
if (BREAK && !BREAKS[BREAK] && !HBREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let JS = fs.readFileSync(path.join(TMP, 'signals-radioastro.js'), 'utf8');
if (BREAKS[BREAK]) { for (const [a, z] of BREAKS[BREAK]) { const i = JS.indexOf(a); if (i < 0) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); } JS = JS.slice(0, i) + z + JS.slice(i + a.length); }
  console.log(`BREAK applied (pattern found): ${BREAK}`); }
const HTML_COMMITTED = fs.readFileSync(path.join(TMP, 'signals.html'), 'utf8');
let HTML_RAW = HTML_COMMITTED;
if (HBREAKS[BREAK]) { for (const [a, z] of HBREAKS[BREAK]) { const i = HTML_RAW.indexOf(a); if (i < 0) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); }
  HTML_RAW = HTML_RAW.slice(0, i) + z + HTML_RAW.slice(i + a.length); } console.log(`BREAK applied (pattern found, loader): ${BREAK}`); }
const RE = /(s\.src='signals-radioastro\.js\?v=[^']+';s\.integrity=')[^']+'/;
const withMod = js => HTML_RAW.replace(RE, `$1${sri(js)}'`);
const HTML = withMod(JS);
const IMG = fs.readFileSync(path.join(TMP, 'assets/signals/radioastro', EXP.img[0]));
// test-only variants of the (possibly broken) module: pins pointing at other bytes, a short deadline, the watchdog off
const pinsVariant = (js, f) => js.replace(/const PINS = (\{.*?\});\n/, (m, j) => { const P = JSON.parse(j); f(P); return `const PINS = ${JSON.stringify(P)};\n`; });
const shortMs = (js, ms) => js.replace('MS = 20000', `MS = ${ms}`);
const noAbort = js => js.replace('if (S.ctl) { S.ctl.abort(); S.ctl = null; }', 'S.ctl = null;');   // a fetch that completes despite being retired
const noWatchdog = js => js.replace("const timer = setTimeout(() => fail(gen, LATE, 'timeout'), Math.max(0, left()));", 'const timer = 0;');

let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));

// 0. build-level
const committed = fs.readFileSync(path.join(TMP, 'signals-radioastro.js'));
ok('0a committed loader SRI matches the committed module', (HTML_COMMITTED.match(RE) || [])[0] && HTML_COMMITTED.includes(`integrity='${sri(committed)}'`));
// 0b is a historical gate (9 Dec 2026): §12A's static growth is measured on its reviewed pair, RC head 2622f9f against base dc3f27d,
// from Git objects in phase1/signals/historical-gates.cjs (same > 0 and ≤ 7,500 B test; HIST_FAULT controls; missing history fails).
// Measured as "working tree against origin/main" it stopped being §12A's growth once §12A merged.
const HIST0B = require('./signals/historical-gates.cjs').run('radioastro'); for (const r of HIST0B) ok(r.name, r.pass, r.info);
ok(`0c module within ${EXP.module} B (D12)`, Buffer.byteLength(JS) <= EXP.module, Buffer.byteLength(JS));
ok('0d image: pinned length and SHA-256; within the cap', IMG.length === EXP.img[1] && sha(IMG) === EXP.img[2] && IMG.length <= EXP.image, [IMG.length, sha(IMG)]);
const P = JSON.parse(committed.toString().match(/const PINS = (\{.*?\});\n/)[1]);
ok('0e module pins equal the image bytes, 818 × 818 and the canonical raster', JSON.stringify(P.img) === JSON.stringify([...EXP.img, 818, 818, EXP.raster]), P.img);
ok('0f module pins the 20 s deadline and never names SOURCE.json or a provider host', /MS = 20000/.test(committed) && !/SOURCE\.json|kat\.ac\.za|sarao\.ac\.za|simbad/.test(committed));
ok('0g stretch constants equal assessment §5', JSON.stringify(P.stretch) === JSON.stringify([EXP.VMIN, EXP.VMAX, EXP.SOFT]), P.stretch);
const src = JSON.parse(fs.readFileSync(path.join(TMP, 'assets/signals/radioastro/SOURCE.json')));
ok('0h SOURCE.json carries the product, licence, DOI and the same pins', src.product.doi === '10.48479/fyst-hj47' && src.product.licence === 'CC BY-NC 4.0' && JSON.stringify(src.pins.img) === JSON.stringify(P.img));
console.log('measured: module', Buffer.byteLength(JS), 'B; image', IMG.length, 'B; first Open', Buffer.byteLength(JS) + IMG.length, 'B; signals.html growth (historical 0b, 2622f9f vs dc3f27d)', HIST0B[0].info, 'B');

async function page(opts = {}) {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: opts.viewport || { width: 1200, height: 900 }, javaScriptEnabled: opts.js !== false });
  const log = { mod: 0, img: 0, ext: [], reqs: [], bytes: 0 }, errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('request', r => { const u = r.url(); log.reqs.push(u); if (!u.startsWith('http://localhost/') && !/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u)) log.ext.push(u); });   // the page's own font link predates this section
  await p.route('**/*', async r => {
    const u = new URL(r.request().url());
    if (u.host !== 'localhost') return r.abort();
    const rel = decodeURIComponent(u.pathname.slice(1)) || 'index.html';
    if (rel === 'signals.html') return r.fulfill({ contentType: 'text/html', body: opts.html || (opts.mod ? withMod(opts.mod) : HTML) });
    if (rel === 'signals-radioastro.js') { const n = ++log.mod; if (opts.modDelay) await sleep(typeof opts.modDelay === 'function' ? opts.modDelay(n) : opts.modDelay); const body = opts.mod || JS; log.bytes += Buffer.byteLength(body);
      return r.fulfill({ contentType: 'application/javascript', body: opts.modServed || body }).catch(() => 0); }
    if (rel === 'assets/signals/radioastro/' + EXP.img[0]) { const n = ++log.img;
      if (opts.imgDelay) await sleep(typeof opts.imgDelay === 'function' ? opts.imgDelay(n) : opts.imgDelay);
      const st = opts.imgStatus ? opts.imgStatus(n) : 200; if (st !== 200) return r.fulfill({ status: st, body: '' }).catch(() => 0);
      const body = opts.imgBody || IMG; log.bytes += body.length; return r.fulfill({ contentType: 'image/webp', body }).catch(() => 0); }
    const f = path.join(TMP, rel); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
    return r.fulfill({ body: fs.readFileSync(f) });
  });
  await p.goto('http://localhost/signals.html?design=full'); await p.waitForTimeout(150);
  return { b, p, log, errs };
}
const st = p => p.evaluate(() => { const s = window.__sgRadioAstroState; return s ? { state: s.state, why: s.why, kind: s.kind, readout: s.readout, gen: s.gen } : null; });
const settle = async (p, ms = 12000) => { await p.waitForFunction(() => { const s = window.__sgRadioAstroState; return s && /ready|failed/.test(s.state) || /Couldn/.test(document.getElementById('mk-status').textContent); }, null, { timeout: ms }).catch(() => 0); };
const openAndWait = async (p, ms) => { await p.click('#mk-open'); await settle(p, ms); };
const visible = p => p.evaluate(() => { const v = document.getElementById('mk-view'); return !v.hidden && v.style.visibility !== 'hidden' && !!v.querySelector('#mk-img'); });
const outward = (x, up) => { if (x === 0) return 0; const e = Math.floor(Math.log10(Math.abs(x))) - 2; return Number(((up ? Math.ceil : Math.floor)(x / 10 ** e) * 10 ** e).toPrecision(3)); };
const AS = Math.asinh((EXP.VMAX - EXP.VMIN) / EXP.SOFT), inv = t => EXP.VMIN + EXP.SOFT * Math.sinh(t * AS);
const trueBin = k => [inv(Math.max(k - 0.5, 0) / 255) * 1000, inv(Math.min(k + 0.5, 255) / 255) * 1000];

(async () => {
  // 1. static, before Open, and with JS off
  { const { b, p, log } = await page();
    const t = await p.evaluate(() => ({ cat: [...document.querySelectorAll('#sg-list li')].find(l => /^\s*12A\./.test(l.textContent))?.textContent.replace(/\s+/g, ' '),
      sec: document.getElementById('radioastro')?.textContent.replace(/\s+/g, ' '), gw: document.getElementById('gw').textContent.replace(/\s+/g, ' '), hidden: document.getElementById('mk-view').hidden }));
    ok('1a catalogue line 12A links #radioastro and reads "historical continuum image (one field)"', /12A\. Radio astronomy available: historical continuum image \(one field\)/.test(t.cat || ''), t.cat);
    ok('1b nothing fetched before Open', log.mod === 0 && log.img === 0 && t.hidden === true);
    const need = ['continuum image', 'not a spectrum', 'multi-frequency-synthesis', '1.284 GHz', '856–1712 MHz', '23.35 cm', 'Jy/beam', '4″', '2.2″', 'May–July 2018', '0.5°',
      'FK5 J2000', '8.2 kpc', 'not the source', 'no map marker', 'asinh', '707 mJy/beam', '568 mJy/beam', 'integrated flux density', 'Petrov et al. 2011',
      '0.24″', 'deconvolution', 'single-dish', 'not a spectrum) is not shown', 'encoding range', 'doi:10.48479/fyst-hj47', 'CC BY-NC 4.0',
      'The MeerKAT telescope is operated by the South African Radio Astronomy Observatory, which is a facility of the National Research Foundation, an agency of the Department of Science and Innovation.',
      'cropped, 2 × 2 averaged, asinh-stretched and 8-bit encoded by Mother Earth', 'Not live'];
    const miss = need.filter(s => !t.sec.includes(s)); ok('1c static text carries the facts, limits and credit', miss.length === 0, miss);
    ok('1d no "averaged over 856–1712 MHz" wording; 12B now points to 12A', !/averaged over 856/.test(t.sec) && /12A, radio astronomy, is a separate part of this section, just above/.test(t.gw));
    await b.close(); }
  { const { b, p, log } = await page({ js: false });
    const sec = await p.evaluate(() => document.getElementById('radioastro').textContent);
    ok('1e with JavaScript off, the text and table are readable and nothing is fetched', /The image at a glance/.test(sec) && /Heywood et al\. 2022/.test(sec) && log.mod === 0 && log.img === 0);
    await b.close(); }

  // 2. Open: two requests, verified readout, caption, colour bar
  { const { b, p, log, errs } = await page();
    const before = log.reqs.length; await openAndWait(p);
    const s = await st(p), status = await p.textContent('#mk-status');
    ok('2a Open shows the image with a verified readout', s.state === 'ready' && s.readout === 'verified' && await visible(p) && /^Shown: MeerKAT/.test(status), [s, status]);
    const nr = log.reqs.slice(before);
    ok('2b Open requests exactly two files: the module and the image', nr.length === 2 && /signals-radioastro\.js\?v=/.test(nr[0]) && nr[1].endsWith('assets/signals/radioastro/' + EXP.img[0]), nr);
    ok(`2c first-Open bytes within ${EXP.firstOpen} B`, log.bytes > 0 && log.bytes <= EXP.firstOpen, log.bytes);
    const cap = await p.textContent('#mk-cap'); ok('2d caption is the rev 2.1 wording', cap === EXP.cap, cap);
    const ticks = await p.$$eval('#mk-bar text', ts => ts.map(t => t.textContent));
    ok('2e colour bar ticks in mJy/beam: −1 0 1 3 10 30 100 300 700', JSON.stringify(ticks) === JSON.stringify(['−1', '0', '1', '3', '10', '30', '100', '300', '700', 'brightness, mJy/beam (asinh scale)']), ticks);
    const tx = await p.$$eval('#mk-bar line', ls => ls.map(l => +l.getAttribute('x1')));
    const tpos = [-0.001, 0, 0.001, 0.003, 0.01, 0.03, 0.1, 0.3, 0.7].map(v => 10 + 400 * Math.asinh((Math.min(Math.max(v, EXP.VMIN), EXP.VMAX) - EXP.VMIN) / EXP.SOFT) / AS);
    ok('2f tick positions follow the fixed asinh stretch (independent)', tx.length === 9 && tx.every((x, i) => Math.abs(x - tpos[i]) < 0.01), [tx, tpos]);
    ok('2g no external hosts and no page errors', log.ext.length === 0 && errs.length === 0, [log.ext, errs]);
    // 3. geometry on the displayed 818 grid against the Astropy fixtures; label at pixel centre + 0.5
    const geo = await p.evaluate(F => { const g = window.__sgRadioAstroState.geo; const o = {};
      for (const k in F) { const [a, d] = g.pix2sky(F[k].u, F[k].v); const [l, b] = g.eq2gal(a, d); const [u, v] = g.sky2pix(F[k].fk5[0], F[k].fk5[1]); o[k] = [a, d, l, b, u, v]; } return o; }, FIX);
    let wsky = 0, wgal = 0, wpix = 0;
    for (const k in FIX) { const [a, d, l, bb, u, v] = geo[k], f = FIX[k];
      const sep = Math.hypot((a - f.fk5[0]) * Math.cos(f.fk5[1] * Math.PI / 180), d - f.fk5[1]) * 3600; wsky = Math.max(wsky, sep);
      wgal = Math.max(wgal, Math.abs(l - f.galactic[0]), Math.abs(bb - f.galactic[1])); wpix = Math.max(wpix, Math.hypot(u - f.u, v - f.v)); }
    ok('3a pixel → FK5 within 0.1″ at all ten fixtures (corners, edges, centre, Sgr A*)', wsky < 0.1, wsky);
    ok('3b FK5 → Galactic within 0.0001°', wgal < 1e-4, wgal);
    ok('3c FK5 → pixel round trip within 0.01 cell', wpix < 0.01, wpix);
    await p.check('#mk-grid'); await p.waitForTimeout(50);
    const lab = await p.evaluate(() => { const c = document.getElementById('mk-sgra'); return c && [+c.getAttribute('cx'), +c.getAttribute('cy')]; });
    const L = RES.display_geometry_818.sgr_a_star_label_display_uv;
    ok('3d Sgr A* label drawn at the reference cell centre + 0.5 (canvas/SVG convention)', lab && Math.abs(lab[0] - (L[0] + 0.5)) < 0.01 && Math.abs(lab[1] - (L[1] + 0.5)) < 0.01, [lab, L]);
    const gl = await p.$$eval('#mk-ov polyline', x => x.length); ok('3e grid toggle draws Galactic lines (off by default, on when checked)', gl >= 10, gl);
    await p.uncheck('#mk-grid'); await p.waitForTimeout(50);
    ok('3f grid and label removed when unchecked', await p.$$eval('#mk-ov polyline', x => x.length) === 0 && !(await p.$('#mk-sgra')));
    // containing-cell boundaries
    await p.setViewportSize({ width: 1200, height: 1000 }); await p.$eval('#mk-img', e => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(100);
    const box = await p.evaluate(() => { const r = document.getElementById('mk-img').getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; });
    ok('3g0 the image is fully on screen for the pointer tests (818 CSS px, scale 1)', box[1] >= 0 && box[1] + box[3] <= 1000 && Math.abs(box[2] - 818) < 0.5, box);
    const at = async (X, Y) => { await p.mouse.move(box[0] + X * box[2] / 818, box[1] + Y * box[3] / 818); await p.waitForTimeout(20); return p.evaluate(() => window.__sgRadioAstroState.cur); };
    const c1 = await at(300.02, 200.02), c2 = await at(299.98, 199.98);
    ok('3g containing cell: just inside (300, 200) is cell (300, 200); just before is (299, 199)', JSON.stringify(c1) === '[300,200]' && JSON.stringify(c2) === '[299,199]', [c1, c2]);
    // 4. readout: grey code of the containing cell → outward bin (independent)
    let bad = [];
    for (const k in EXP.codes) { const [u, v] = k.split(',').map(Number); await at(u + 0.5, v + 0.5);
      const t = await p.textContent('#mk-read'), m = t.match(/· (−?[\d.]+) to (−?[\d.]+) mJy\/beam \(encoding range of the 2 × 2 mean\)/);
      const [lo, hi] = trueBin(EXP.codes[k]), num = s => Number(s.replace('−', '-'));
      if (!m || num(m[1]) > lo + 1e-12 || num(m[2]) < hi - 1e-12 || num(m[1]) !== outward(lo, false) || num(m[2]) !== outward(hi, true)) bad.push([k, t]); }
    ok('4a readout at seven cells gives the containing cell’s encoding bin, printed outward', bad.length === 0, bad);
    const bins = await p.evaluate(() => [...Array(256).keys()].map(k => window.__sgRadioAstroState.geo.bin(k)));
    const cont = bins.filter((b2, k) => { const [lo, hi] = trueBin(k); return !(b2[0] <= lo && b2[1] >= hi && Number(b2[0].toPrecision(3)) === b2[0] && Number(b2[1].toPrecision(3)) === b2[1]); });
    ok('4b all 256 printed intervals contain their bin, at 3 significant figures', cont.length === 0, cont.slice(0, 3));
    ok('4c assessment examples reproduced', Object.entries(EXP.examples).every(([k, v]) => JSON.stringify(bins[k]) === JSON.stringify(v)), Object.keys(EXP.examples).map(k => bins[k]));
    await p.focus('#mk-img'); await p.keyboard.press('ArrowRight');
    const kc = await p.evaluate(() => window.__sgRadioAstroState.cur); const rt = await p.textContent('#mk-read');
    ok('4d keyboard moves the cursor one cell and the readout names FK5 J2000 and Galactic', kc && /FK5 J2000/.test(rt) && /Galactic l/.test(rt), [kc, rt]);
    await p.screenshot({ path: path.join(os.tmpdir(), 'radioastro-open.png'), fullPage: false }).catch(() => 0);
    await b.close(); }

  // 5. fatal failures: nothing revealed, static text stays, retryable
  const fatal = async (name, opts, re) => { const { b, p } = await page(opts); await openAndWait(p, 25000);
    const s = await st(p), status = await p.textContent('#mk-status'), vis = await visible(p), stat = await p.evaluate(() => /The image at a glance/.test(document.getElementById('radioastro').textContent));
    ok(name, s && s.state === 'failed' && re.test(s.why) && !vis && stat && /Try again/.test(await p.textContent('#mk-open')), [s, status]); await b.close(); };
  await fatal('5a HTTP 404 → fatal, retryable', { imgStatus: () => 404 }, /HTTP 404/);
  await fatal('5b longer body → stopped, fatal', { imgBody: Buffer.concat([IMG, Buffer.from([0])]) }, /larger than expected/);
  await fatal('5c shorter body → fingerprint, fatal', { imgBody: IMG.subarray(0, IMG.length - 1) }, /fingerprint/);
  { const B = Buffer.from(IMG); B[5000] ^= 1; await fatal('5d same length, one byte changed → fingerprint, fatal', { imgBody: B }, /fingerprint/); }
  { const junk = crypto.randomBytes(1000); await fatal('5e bytes that match their pins but are not an image → decode failure', { imgBody: junk, mod: pinsVariant(JS, P2 => { P2.img[1] = junk.length; P2.img[2] = sha(junk); }) }, /decoded/); }
  await fatal('5f decoded size differs from the pin → fatal', { mod: pinsVariant(JS, P2 => { P2.img[3] = 817; }) }, /wrong size/);
  await fatal('5g body completes after the deadline → fatal (deadline shortened to 1.5 s for the test)', { mod: shortMs(JS, 1500), imgDelay: 2500 }, /longer than/);
  await fatal('5h decode/raster finishing past the deadline is caught by the pre-reveal check (watchdog off for the test)', { mod: noWatchdog(shortMs(JS, 300)), imgDelay: 600 }, /longer than/);
  { const { b, p } = await page({ modServed: JS + '\n//x' }); await p.click('#mk-open'); await p.waitForTimeout(800);
    const t = await p.textContent('#mk-status'); ok('5i module that does not match its SRI → loader error, nothing shown', /did not match its fingerprint/.test(t) && !(await visible(p)), t); await b.close(); }
  { const { b, p, log } = await page({ imgStatus: n => n === 1 ? 503 : 200 }); await openAndWait(p); const s1 = await st(p);
    await p.click('#mk-open'); await settle(p); await p.waitForTimeout(200); const s2 = await st(p);
    ok('5j retry after a failure succeeds and reveals once', s1.state === 'failed' && s2.state === 'ready' && log.img === 2 && await p.$$eval('#mk-img', x => x.length) === 1, [s1, s2, log.img]); await b.close(); }

  // 6. degraded: authenticated image whose decoded pixels do not hash to the pin → image shown, readout disabled
  { const { b, p } = await page({ mod: pinsVariant(JS, P2 => { P2.img[5] = '0'.repeat(64); }) }); await openAndWait(p);
    const s = await st(p); await p.mouse.move(300, 300); const t = await p.textContent('#mk-read'), status = await p.textContent('#mk-status');
    ok('6a raster mismatch → image and coordinates shown, brightness readout disabled with the reason', s.state === 'ready' && s.readout === 'disabled' && await visible(p) && !/mJy\/beam \(/.test(t) && /could not be verified/.test(status), [s, t, status]);
    await b.close(); }

  // 7. lifecycle: leaving the section, hidden, pagehide, stale completion after reopen
  { const { b, p } = await page({ imgDelay: 1500 }); await p.click('#mk-open'); await p.waitForTimeout(400);
    await p.evaluate(() => { location.hash = '#gw'; }); await p.waitForTimeout(2000);
    const s = await st(p); ok('7a moving to another section while loading retires it: nothing shown, Open offered', s.state === 'idle' && !(await visible(p)) && !(await p.isDisabled('#mk-open')), s); await b.close(); }
  { const { b, p } = await page({ imgDelay: 1500 }); await p.click('#mk-open'); await p.waitForTimeout(400);
    await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); }); await p.waitForTimeout(2000);
    const s = await st(p); ok('7b page hidden while loading retires it', s.state === 'idle' && !(await visible(p)), s); await b.close(); }
  { const { b, p } = await page(); await openAndWait(p); await p.evaluate(() => dispatchEvent(new Event('pagehide')));
    const s = await st(p); ok('7c pagehide releases a shown image and offers Open again', s.state === 'idle' && !(await visible(p)) && /Released when you left/.test(await p.textContent('#mk-status')), s); await b.close(); }
  { const { b, p, log } = await page({ imgDelay: n => n === 1 ? 2500 : 300 }); await p.click('#mk-open'); await p.waitForTimeout(400);
    await p.evaluate(() => { location.hash = '#gw'; }); await p.waitForTimeout(200); await p.evaluate(() => { location.hash = '#radioastro'; });
    await p.click('#mk-open'); await settle(p); await p.waitForTimeout(3000);
    const s = await st(p), n = await p.$$eval('#mk-img', x => x.length);
    ok('7d a stale completion after reopen does not commit: one ready view from the second Open', s.state === 'ready' && n === 1 && s.gen >= 3 && log.img === 2, [s, n, log.img]); await b.close(); }

  { const { b, p, log } = await page({ mod: noAbort(JS), imgDelay: n => n === 1 ? 2500 : 300 }); await p.click('#mk-open'); await p.waitForTimeout(400);
    await p.evaluate(() => { location.hash = '#gw'; }); await p.waitForTimeout(200); await p.evaluate(() => { location.hash = '#radioastro'; });
    await p.click('#mk-open'); await settle(p); await p.evaluate(() => { document.getElementById('mk-img').dataset.second = '1'; }); await p.waitForTimeout(3200);
    const s = await st(p), kept = await p.evaluate(() => document.getElementById('mk-img')?.dataset.second === '1');
    ok('7e a retired load whose fetch still completes (abort neutralised for the test) is dropped by the generation check', s.state === 'ready' && kept && log.img === 2, [s, kept, log.img]); await b.close(); }

  // 9. R1 (GPT preview review): retire a pending MODULE when leaving the section or hiding the page; late callbacks never start the image
  const idleOk = async p => { const s = await st(p); return (!s || s.state === 'idle') && !(await visible(p)) && !(await p.isDisabled('#mk-open')) && (await p.textContent('#mk-open')) === 'Show the radio image (about 185 KB)'; };
  { const { b, p, log } = await page({ modDelay: n => n === 1 ? 1500 : 0 }); await p.click('#mk-open'); await p.waitForTimeout(300);
    await p.evaluate(() => { location.hash = '#gw'; }); await p.waitForTimeout(2600);
    const a = { img: log.img, idle: await idleOk(p), status: await p.textContent('#mk-status') };
    ok('9a module still pending when leaving the section: no image request, nothing shown, Open offered again', a.img === 0 && a.idle && /Stopped when you left this section/.test(a.status), a);
    await p.evaluate(() => { location.hash = '#radioastro'; }); await p.click('#mk-open'); await settle(p); const s = await st(p);
    ok('9b explicit reopen after leaving succeeds once', s.state === 'ready' && log.img === 1 && await p.$$eval('#mk-img', x => x.length) === 1, [s, log.img]); await b.close(); }
  { const { b, p, log } = await page({ modDelay: n => n === 1 ? 1500 : 0 }); await p.click('#mk-open'); await p.waitForTimeout(300);
    await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); }); await p.waitForTimeout(2600);
    const a = { img: log.img, idle: await idleOk(p), status: await p.textContent('#mk-status') };
    ok('9c module still pending when the page is hidden: no image request, nothing shown, Open offered again', a.img === 0 && a.idle && /Stopped because the page was hidden/.test(a.status), a);
    await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); });
    await p.click('#mk-open'); await settle(p); const s = await st(p);
    ok('9d explicit reopen after the page is shown again succeeds once', s.state === 'ready' && log.img === 1, [s, log.img]); await b.close(); }
  { const { b, p, log } = await page({ modDelay: 1200 }); await p.click('#mk-open'); await p.waitForTimeout(200);
    const cap = await p.evaluate(() => { const sc = document.querySelector('script[src*="signals-radioastro.js"]'); window.__cap = sc && sc.onload; return !!window.__cap; });
    await p.evaluate(() => { location.hash = '#gw'; }); await p.waitForTimeout(100); await p.evaluate(() => { location.hash = '#radioastro'; });
    await p.click('#mk-open'); await settle(p); await p.waitForTimeout(300); const before = log.img;
    await p.evaluate(() => { window.__cap && window.__cap(); }); await p.waitForTimeout(1500); const s = await st(p);
    ok('9e a captured late load callback from the retired Open, run after reopen, starts nothing', cap && before === 1 && log.img === 1 && s.state === 'ready' && await p.$$eval('#mk-img', x => x.length) === 1, [cap, before, log.img, s]); await b.close(); }
  { const { b, p, log } = await page({ modDelay: 800 }); await p.click('#mk-open'); await p.waitForTimeout(200);
    await p.evaluate(() => { const sc = document.querySelector('script[src*="signals-radioastro.js"]'); window.__cap = sc && sc.onload; });
    await p.evaluate(() => { location.hash = '#gw'; }); await p.waitForTimeout(1500);   // the retired module may arrive and even execute meanwhile
    await p.evaluate(() => { window.__cap && window.__cap(); }); await p.waitForTimeout(1200); const s = await st(p);
    ok('9h a captured late load callback run after retirement, before any reopen, starts nothing', log.img === 0 && (!s || s.state === 'idle') && !(await visible(p)), [log.img, s]); await b.close(); }
  await fatal('9f the 20 s deadline runs from the click through the module handoff (shortened to 1.5 s for the test: module 1 s late, image 0.7 s late)', { mod: shortMs(JS, 1500), modDelay: 1000, imgDelay: 700 }, /longer than/);
  { const { b, p, log } = await page({ modDelay: 1500 }); await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); });
    await p.evaluate(() => window.__sgRadioAstro === undefined); await p.click('#mk-open'); await p.waitForTimeout(2000);
    ok('9g module open() refuses to start while the page is hidden', log.img === 0 && !(await visible(p)), log.img); await b.close(); }

  // 8. narrow screen
  { const { b, p } = await page({ viewport: { width: 390, height: 800 } }); await openAndWait(p);
    const w = await p.evaluate(() => [document.getElementById('mk-img').getBoundingClientRect().width, document.documentElement.scrollWidth]);
    ok('8a on a 390 px screen the image fits without sideways scrolling', w[0] > 300 && w[0] <= 390 && w[1] <= 390, w); await b.close(); }

  console.log(`signals-radioastro-ui: ${pass}/${pass + fail} passed${BREAK ? ' (BREAK ' + BREAK + ')' : ''}`);
  process.exit(fail ? 1 : 0);
})();
