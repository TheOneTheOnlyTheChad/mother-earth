/* D-2 measurements: the cost of one scripted first-opening sequence per subject (the controls in PLAN below: e.g. one animal
 * recording, the satellite with both comparisons, GW detector data without its lazy audio; not every recording or optional asset,
 * not a session ceiling or a full-cache total), retained resources after walks at cap 15 (measurement only), 3 and 1, and renders.
 *   NODE_PATH=/opt/npm-tools/node_modules node reviews/evidence/2026-12-17-signals-tiles-d2/measure-d2.cjs [base-url]
 * Headless Chromium, local python http.server (no compression), external hosts blocked. Canvas pixels and JS heap are an
 * inventory, not process, GPU or media memory. Figures describe that environment only. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'), { execSync } = require('child_process');
const BASE = (process.argv[2] || 'http://127.0.0.1:8766').replace(/\/$/, ''), OUT = __dirname, ROOT = path.join(__dirname, '../../..');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const wait = async (p, fn, ms = 20000, a) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await p.evaluate(fn, a)) return true; } catch (e) { /* not yet */ } await sleep(100); } return false; };
const PLAN = { overview: ['#ov-open'], em: ['#em-open', '#s2-open', '#s1-open'], spectral: ['#sf-open'], swell: ['#sw-open', '#swd-open'], sound: ['#sd-open', '#sd-v2'],
  calls: ['.sa-open'], seismic: ['#ss-open', '#sc-open', '#nm-open'], infrasound: ['#si-open'], schumann: ['#sr-open', '#sr-v2'], magnetic: ['#sm-open'],
  ionosphere: ['#io-open'], solar: ['#sx-open'], radioastro: ['#mk-open'], gw: ['#gw-open'], radio: ['#ra-open', '#bp-open'] };
const readyAll = (p, k) => wait(p, k => { const s = __sgTiles.state(k); return !s.some(x => x[1] === 'loading') && !Object.values(window.__sgLoaders).some(l => l.pending); }, 25000, k);
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const R = { environment: 'headless Chromium (Playwright), python http.server, no compression, 1440x900 unless stated', subjects: {} };
  const page = async (vp = { width: 1440, height: 900 }) => { const ctx = await b.newContext({ viewport: vp }); const p = await ctx.newPage(); const bytes = [];
    await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev/, r => r.abort());
    p.on('response', async r => { try { bytes.push([r.url().replace(BASE + '/', ''), (await r.body()).length]); } catch (e) {} }); return { ctx, p, bytes }; };
  const heap = async (ctx, p) => { const c = await ctx.newCDPSession(p); await c.send('HeapProfiler.collectGarbage'); return (await c.send('Runtime.getHeapUsage')).usedSize; };
  const dom = p => p.evaluate(() => ({ audio: document.querySelectorAll('audio').length, canvases: document.querySelectorAll('canvas').length,
    canvasPixels: [...document.querySelectorAll('canvas')].reduce((s, c) => s + c.width * c.height, 0), svgNodes: document.querySelectorAll('svg *').length, images: document.querySelectorAll('img').length }));
  { const { ctx, p, bytes } = await page(); await p.goto(BASE + '/signals.html?design=tiles'); await wait(p, () => !!window.__sgTiles);
    R.hostOverhead = bytes.filter(([u]) => /signals-tiles/.test(u)); R.heapHostIdle = await heap(ctx, p); R.domHostIdle = await dom(p); await ctx.close(); }
  { const { ctx, p } = await page(); await p.goto(BASE + '/signals.html'); await sleep(500); R.heapReleasedPageIdle = await heap(ctx, p); R.domReleasedPageIdle = await dom(p); await ctx.close(); }
  // each subject alone, opening the controls listed in PLAN (sound's whole day and em's comparisons included; see the header)
  for (const k in PLAN) { const { ctx, p, bytes } = await page(); await p.goto(BASE + '/signals.html?design=tiles#' + k); await wait(p, () => !!window.__sgTiles);
    const d0 = await dom(p), h0 = await heap(ctx, p), n0 = bytes.length;
    for (const sel of PLAN[k]) { await p.click(sel + ':visible'); await sleep(300); await readyAll(p, k); await sleep(300); }
    const got = bytes.slice(n0), d1 = await dom(p);
    R.subjects[k] = { states: await p.evaluate(k => __sgTiles.state(k), k), firstOpenBytes: got.reduce((s, [, x]) => s + x, 0), requests: got.length,
      code: got.filter(([u]) => /^signals-.*\.js/.test(u)).reduce((s, [, x]) => s + x, 0), data: got.filter(([u]) => /^assets\//.test(u)).reduce((s, [, x]) => s + x, 0),
      heapDelta: (await heap(ctx, p)) - h0, canvases: d1.canvases - d0.canvases, canvasPixels: d1.canvasPixels - d0.canvasPixels, svgNodes: d1.svgNodes - d0.svgNodes, audio: d1.audio - d0.audio };
    await ctx.close(); }
  // retained totals after visiting and opening every subject in one page: cap=15 (nothing evicted; measurement only), the
  // provisional cap=3, and cap=1
  for (const cap of [15, 3, 1]) { const { ctx, p } = await page(); await p.goto(BASE + `/signals.html?design=tiles&cap=${cap}`); await wait(p, () => !!window.__sgTiles); const h0 = await heap(ctx, p), d0 = await dom(p);
    for (const k in PLAN) { await p.evaluate(k => { location.hash = '#' + k; }, k); await sleep(250); for (const sel of PLAN[k]) { await p.click(sel + ':visible'); await sleep(250); await readyAll(p, k); } }
    await sleep(800); const d1 = await dom(p);
    R['walkCap' + cap] = { heapDelta: (await heap(ctx, p)) - h0, canvases: d1.canvases - d0.canvases, canvasPixels: d1.canvasPixels - d0.canvasPixels, svgNodes: d1.svgNodes - d0.svgNodes, audio: d1.audio,
      loadedSubjects: await p.evaluate(ks => ks.filter(k => __sgTiles.loaded(k)), Object.keys(PLAN)), evictions: (await p.evaluate(() => __sgTiles.evictions)).length };
    await ctx.close(); }
  const sha = f => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, f))).digest('hex');
  const FILES = ['signals-tiles.js', 'signals-tiles.css', 'signals.html', 'signals.js', ...fs.readdirSync(ROOT).filter(f => /^signals-.*\.js$/.test(f) && f !== 'signals-tiles.js')];
  R.files = Object.fromEntries(FILES.map(f => [f, fs.statSync(path.join(ROOT, f)).size]));
  R.codeIdentity = { head: execSync(`git -C ${ROOT} rev-parse HEAD`).toString().trim(), worktreeClean: execSync(`git -C ${ROOT} status --porcelain -- ${FILES.join(' ')}`).toString() === '',
    ...Object.fromEntries(FILES.map(f => [f, sha(f)])) };
  fs.writeFileSync(path.join(OUT, 'measure-d2.json'), JSON.stringify(R, null, 1) + '\n');
  // renders of the real preview, at the position the visitor is left in
  const shots = [['d2-1440-welcome', 1440, 900, '', []], ['d2-1440-overview', 1440, 900, 'overview', ['#ov-open']], ['d2-1440-spectral', 1440, 900, 'spectral', ['#sf-open']],
    ['d2-1440-swell', 1440, 900, 'swell', ['#sw-open', '#swd-open']], ['d2-1440-calls', 1440, 900, 'calls', ['.sa-open']], ['d2-1440-seismic', 1440, 900, 'seismic', ['#ss-open']],
    ['d2-1440-infrasound', 1440, 900, 'infrasound', ['#si-open']], ['d2-1440-schumann', 1440, 900, 'schumann', ['#sr-open']], ['d2-1440-magnetic', 1440, 900, 'magnetic', ['#sm-open']],
    /* no render of the opened ionogram: the permitted image may exist only once, at its own path (check-activated) */ ['d2-1440-glotec-anchor', 1440, 900, 'glotec', []], ['d2-1440-solar', 1440, 900, 'solar', ['#sx-open']],
    ['d2-1440-radioastro', 1440, 900, 'radioastro', ['#mk-open']], ['d2-1440-radio', 1440, 900, 'radio', ['#ra-open']], ['d2-390-calls', 390, 844, 'calls', ['.sa-open']],
    ['d2-390-magnetic', 390, 844, 'magnetic', ['#sm-open']]];
  for (const [n, w, h, k, act] of shots) { const { ctx, p } = await page({ width: w, height: h }); await p.goto(BASE + '/signals.html?design=tiles' + (k ? '#' + k : '')); await wait(p, () => !!window.__sgTiles);
    for (const sel of act) { await p.click(sel + ':visible'); await sleep(300); await readyAll(p, k === 'glotec' ? 'ionosphere' : k); }
    await sleep(600); await p.screenshot({ path: path.join(OUT, n + '.png') }); await ctx.close(); }
  await b.close(); console.log(JSON.stringify(R, null, 1));
})();
