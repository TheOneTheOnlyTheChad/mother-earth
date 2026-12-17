/* Signals section 6 — targeted tests for GPT's preview review R1–R3 and the small corrections (2 Dec 2026).
 *   NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules node phase1/signals-seismic-targeted.test.cjs [base-url]
 * Written before the fixes and run against preview f526aff, where T1, T2, T3, T4 and T6 must fail (evidence kept).
 * T1 (R1): a cancelled excerpt job whose decode completes late must not touch a newer job's element.
 * T2 (R3): the pointer readout must give the value of the pixel as drawn (max pooling), at DPR 1 and 2 and in a narrow layout,
 *          including compressed high-frequency rows; expected values are recomputed here from the PNG and the drawing geometry.
 * T3: UTC formatting carries rounding into seconds, minutes and hours.
 * T4: an oversized body is stopped while reading.
 * T6: while a newly chosen excerpt is pending, Play cannot play the previous file. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'); const { PNG } = require('pngjs');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '', crypto = require('crypto');
const JS = fs.readFileSync(path.join(ROOT, 'signals-seismic.js'), 'utf8'), HTML = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const BREAKS = {   // each must make this suite fail (BREAK=<name>; the edit must apply, else exit 2)
  'adopt-unowned': [["if (!live(jj, gen) || S.xjob !== jj) return;   // cancelled meanwhile", "if (false) return;   // cancelled meanwhile"], ["a.oncanplay = () => { if (j.media !== a) return;", "a.oncanplay = () => {"]],
  'cancel-keeps-media': [["  if (j.media) { const a = j.media; j.media = null; a.oncanplay = a.onerror = null; dropAudio(a); }", ""]],
  'pending-play-enabled': [["    playable(false);   // while the chosen excerpt is pending", "    // while the chosen excerpt is pending"]],
  'pointer-unpooled': [["    S.sel = { col: P.pcol[j], row: P.pr[j], nocell: '', px: { n, fa, fb, ta, tb } };", "    const fq = 10 ** (lg(FA()) + (1 - (y + 0.5) / P.H) * (lg(FB()) - lg(FA()))); S.sel = { col: P.pcol[j], row: Math.max(0, Math.min(g.rows - 1, g.rows - 1 - (Math.round(fq / g.df) - g.k0))), nocell: '', px: { n, fa, fb, ta, tb } };"]],
  'pool-no-colmax': [["const j = y * W + x; if (v > pc[j]) {", "const j = y * W + x; if (true) {"]],
  'utc-no-round': [["ms = Math.round((T0 + t * 1000) / step) * step", "ms = T0 + t * 1000"]],
  'cap-after-read': [["  const n = +r.headers.get('content-length'); if (n > cap)", "  const b0 = await r.arrayBuffer(); if (b0.byteLength > cap) throw new Error('the file is larger than expected'); return b0; const n = 0; if (n > cap)"]],
};
if (BREAK && !BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let jsServed = JS;
if (BREAK) { for (const [a, z] of BREAKS[BREAK]) { const b4 = jsServed; jsServed = jsServed.replace(a, z); if (jsServed === b4) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); } } console.log(`BREAK applied (pattern found): ${BREAK}`); }
const DIR = 'assets/signals/seismic/', SRC = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + 'SOURCE.json'))), A = SRC.assets;
const D = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + A.data.file)));
const png = PNG.sync.read(fs.readFileSync(path.join(ROOT, DIR + A.grid.file))), COLS = png.width, ROWS = png.height, code = (r, c) => png.data[4 * (r * COLS + c)];
const G = D.grid, DF = G.df, K0 = G.k0, FA = G.f_edges[0], FB = G.f_edges[1], DUR = 3600;
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 500) : ''); } };
const HOLD = () => {   // canplay callbacks set through .oncanplay are held while window.__hold is true; release with __release(i)
  window.__hold = false; window.__q = [];
  const desc = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'oncanplay');
  Object.defineProperty(HTMLMediaElement.prototype, 'oncanplay', { configurable: true, get() { return this.__cpf || null; },
    set(fn) { this.__cpf = fn; if (!fn) return; if (!this.__cpl) { this.__cpl = true; this.addEventListener('canplay', () => { const f = this.__cpf; if (!f) return; if (window.__hold) window.__q.push([this, f]); else f.call(this); }); } } });
  window.__release = i => { const [el, f] = window.__q[i]; f.call(el); };
};
async function page(opts = {}) {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: opts.w || 1200, height: 900 }, deviceScaleFactor: opts.dpr || 1 });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev/, r => r.abort());
  if (opts.big) await p.route(new RegExp(A[opts.big].file.replace(/\./g, '\\.')), r => r.fulfill({ body: Buffer.concat([fs.readFileSync(path.join(ROOT, DIR + A[opts.big].file)), Buffer.alloc(400000)]), contentType: 'application/octet-stream' }));
  if (BREAK) {
    await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: HTML.replace(/(s\.src='signals-seismic\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(jsServed)}'`) }));
    await p.route(/signals-seismic\.js(\?|$)/, r => r.fulfill({ contentType: 'application/javascript', body: jsServed }));
  }
  await p.addInitScript(HOLD);
  await p.goto(BASE + '/signals.html?design=full'); await p.waitForTimeout(300);
  return { b, p, errs };
}
const settle = p => p.waitForFunction(() => window.__sgSeismicState && ['ready', 'visual-only', 'text-only', 'failed'].includes(window.__sgSeismicState.state), null, { timeout: 30000 });
const St = p => p.evaluate(() => ({ ...window.__sgSeismicState }));
const lvl = c => c === 0 ? `below ${String(G.lo_db).replace('-', '−')} dB` : c === 255 ? `above ${String(G.hi_db).replace('-', '−')} dB` : `≈ ${(G.lo_db + (c - 1) * (G.hi_db - G.lo_db) / 253).toFixed(1).replace('-', '−')} dB`;
const RAMP = ['#000004', '#1b0c41', '#4a0c6b', '#781c6d', '#a52c60', '#cf4446', '#ed6925', '#fb9b06', '#f7d13d', '#fcffa4'];
const rgb = c => c === 0 ? [30, 34, 44] : c === 255 ? [255, 255, 255] : (() => { const L = G.lo_db + (c - 1) * (G.hi_db - G.lo_db) / 253, q = Math.min(1, Math.max(0, (L - G.lo_db) / (G.hi_db - G.lo_db))), x = q * 9, i = Math.min(8, Math.floor(x)), f = x - i, h = (s, k) => parseInt(s.substr(k, 2), 16); return [1, 3, 5].map(k => Math.round(h(RAMP[i], k) + (h(RAMP[i + 1], k) - h(RAMP[i], k)) * f)); })();
// the drawing rule, independently: device pixel (x, y) shows the highest code among cells overlapping it; ties go to the
// highest-frequency row, then the earliest column
function pooled(w, h, d, x, y) {
  const lg = Math.log10, yOf = f => h * (1 - (lg(f) - lg(FA)) / (lg(FB) - lg(FA))), xOf = t => t / DUR * w;
  let best = -1, br = -1, bc = -1, n = 0;   // columns outer (earliest first), rows inner (top first), strict > keeps the first of ties
  for (let c = 0; c < COLS; c++) { const m = G.c0 + c * G.cell, x0 = Math.max(0, Math.floor(xOf(m - G.cell / 2) * d)), x1 = Math.ceil(xOf(m + G.cell / 2) * d) - 1; if (x < x0 || x > x1) continue;
    for (let r = 0; r < ROWS; r++) { const k = K0 + ROWS - 1 - r, lo = (k - 0.5) * DF, hi = (k + 0.5) * DF;
      const y0 = Math.max(0, Math.floor(yOf(hi) * d)), y1 = Math.ceil(yOf(lo) * d) - 1; if (y < y0 || y > y1) continue;
      n++; const v = code(r, c); if (v > best) { best = v; br = r; bc = c; } } }
  return { best, br, bc, n };
}
(async () => {
  // T1 + T6: excerpt decode race and pending-state Play
  { const { b, p, errs } = await page(); await p.click('#ss-open'); await settle(p);
    await p.evaluate(() => { window.__hold = true; });
    await p.check('#ss-v-pexc'); await p.waitForFunction(() => window.__q.length === 1, null, { timeout: 10000 });
    ok('T6 Play disabled while the chosen excerpt is pending', await p.evaluate(() => document.getElementById('ss-play').disabled), await p.evaluate(() => document.getElementById('ss-play').disabled));
    await p.check('#ss-v-full'); await p.check('#ss-v-pexc'); await p.waitForFunction(() => window.__q.length === 2, null, { timeout: 10000 }).catch(() => {});
    const nq = await p.evaluate(() => window.__q.length);
    if (nq === 2) { await p.evaluate(() => window.__release(1)); await p.waitForTimeout(200); await p.evaluate(() => window.__release(0)); await p.waitForTimeout(300); }
    const s = await St(p), els = await p.evaluate(() => document.querySelectorAll('#seismic audio').length);
    ok('T1a late cancelled decode does not unset the current excerpt', nq === 2 && s.variant === 'pexc' && s.hasExcerpt === true, { nq, s });
    ok('T1b exactly two owned audio elements (full + current excerpt)', els === 2, els);
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))); await p.waitForTimeout(200);
    const r = await St(p), left = await p.evaluate(() => document.querySelectorAll('audio').length);
    ok('T1c nothing survives release', r.urls === 0 && left === 0 && !r.hasAudio && !r.hasExcerpt, { r, left });
    ok('T1d no page errors', errs.length === 0, errs); await b.close(); }
  // T1e: cancellation during decode, then a timeout path: the pending element is disposed synchronously
  { const { b, p } = await page(); await p.click('#ss-open'); await settle(p);
    await p.evaluate(() => { window.__hold = true; }); await p.check('#ss-v-pexc'); await p.waitForFunction(() => window.__q.length === 1, null, { timeout: 10000 });
    await p.check('#ss-v-full'); await p.waitForTimeout(100);
    const n = await p.evaluate(() => document.querySelectorAll('#seismic audio').length), s = await St(p);
    ok('T1e cancelling during decode disposes the pending element', n === 1 && !s.xjob && s.variant === 'full', { n, s });
    await b.close(); }
  // T2: pooled pointer readout vs drawn pixel, three layouts
  for (const L of [{ dpr: 1, w: 1200 }, { dpr: 2, w: 1200 }, { dpr: 1, w: 600 }]) {
    const { b, p } = await page(L); await p.click('#ss-open'); await settle(p);
    await p.locator('#ss-gcv').scrollIntoViewIfNeeded(); await p.waitForTimeout(200); const bx = await p.locator('#ss-gcv').boundingBox(); const w = Math.max(240, Math.round(bx.width)), h = Math.round(bx.height), d = L.dpr;
    const rdBefore = await p.textContent('#ss-gread');
    for (const [x, y] of [[Math.round(w * d * 0.05), 4 * d], [Math.round(w * d * 0.06) + d, 5 * d], [Math.round(w * d * 0.52), 2 * d], [Math.round(w * d * 0.75), Math.round(h * d * 0.4)], [Math.round(w * d * 0.3), Math.round(h * d * 0.97)]]) {
      const e = pooled(w, h, d, x, y);
      const px = await p.evaluate(([x, y]) => [...document.getElementById('ss-gcv').getContext('2d').getImageData(x, y, 1, 1).data], [x, y]);
      ok(`T2 dpr${d} w${L.w} pixel ${x},${y}: drawn colour = colour of the independently pooled code`, e.best >= 0 && rgb(e.best).every((v, k) => Math.abs(v - px[k]) <= 2), { px, exp: rgb(e.best), e });
      await p.mouse.click(bx.x + (x + 0.5) / d, bx.y + (y + 0.5) / d); await p.waitForTimeout(50);
      const rd = await p.textContent('#ss-gread');
      ok(`T2 dpr${d} w${L.w} pixel ${x},${y}: the click reached the canvas (readout changed or cell found)`, rd !== rdBefore || /highest of/.test(rd), rd.slice(0, 80));
      const kk = K0 + ROWS - 1 - e.br, f0 = (kk - 0.5) * DF, f1 = (kk + 0.5) * DF, fmt = f => f < 0.1 ? f.toFixed(4) : f < 1 ? f.toFixed(3) : f.toFixed(2);
      ok(`T2 dpr${d} w${L.w} pixel ${x},${y}: readout = drawn pooled value and its winning cell`, e.best >= 0 && rd.includes(lvl(e.best)) && rd.includes(`${fmt(f0)}–${fmt(f1)} Hz`) && /highest of \d+ cells?/.test(rd), { e, rd });
    }
    await b.close(); }
  // T3: UTC rounding carries
  { const { b, p } = await page(); await p.click('#ss-open'); await settle(p);
    const r = await p.evaluate(() => { const u = window.__sgSeismicState.utc; return u ? [u(59.95, 0), u(59.95, 1), u(44 * 60 + 59.99, 0), u(2699.98, 1)] : null; });
    ok('T3 UTC formatting carries rounding (01:16:00, 01:16:00.0, 02:00:00, 02:00:00.0)', r && r[0] === '01:16:00' && r[1] === '01:16:00.0' && r[2] === '02:00:00' && r[3] === '02:00:00.0', r);
    await b.close(); }
  // T4: oversized body stopped while reading
  { const { b, p } = await page({ big: 'grid' }); await p.click('#ss-open'); await settle(p); const s = await St(p);
    ok('T4 oversized body: stopped while reading, nothing shown', s.state === 'failed' && /stopped reading/.test(s.why), s); await b.close(); }
  console.log(`signals-seismic-targeted: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e.stack); process.exit(1); });
