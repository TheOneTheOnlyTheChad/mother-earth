/* D-1 proof: first-open byte costs per hosted subject, retained resources, and renders of the real proof page.
 *   NODE_PATH=/opt/npm-tools/node_modules node reviews/evidence/2026-12-17-signals-tiles-proof/measure-and-render.cjs [base-url]
 * Headless Chromium, local python http.server (no compression), external hosts blocked. Figures describe that environment only. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'), { execSync } = require('child_process');
const BASE = (process.argv[2] || 'http://127.0.0.1:8766').replace(/\/$/, ''), OUT = __dirname;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const wait = async (p, fn, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await p.evaluate(fn)) return true; } catch (e) { /* not defined yet */ } await sleep(100); } return false; };
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); const R = { environment: 'headless Chromium (Playwright), python http.server, no compression, 1440x900 unless stated' };
  const page = async (vp = { width: 1440, height: 900 }) => { const ctx = await b.newContext({ viewport: vp }); const p = await ctx.newPage(); const bytes = []; 
    await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev/, r => r.abort());
    p.on('response', async r => { try { bytes.push([r.url().replace(BASE + '/', ''), (await r.body()).length]); } catch (e) {} }); return { ctx, p, bytes }; };
  const heap = async (ctx, p) => { const c = await ctx.newCDPSession(p); await c.send('HeapProfiler.collectGarbage'); return (await c.send('Runtime.getHeapUsage')).usedSize; };
  const dom = p => p.evaluate(() => ({ audio: document.querySelectorAll('audio').length, canvases: document.querySelectorAll('canvas').length,
    canvasPixels: [...document.querySelectorAll('canvas')].reduce((s, c) => s + c.width * c.height, 0), images: document.querySelectorAll('img').length }));
  // host overhead on the flagged page, before any subject
  { const { ctx, p, bytes } = await page(); await p.goto(BASE + '/signals.html?design=tiles'); await wait(p, () => !!window.__sgTiles);
    R.hostOverhead = bytes.filter(([u]) => /signals-tiles/.test(u)); R.heapHostIdle = await heap(ctx, p); R.domHostIdle = await dom(p); await ctx.close(); }
  { const { ctx, p } = await page(); await p.goto(BASE + '/signals.html'); await sleep(500); R.heapReleasedPageIdle = await heap(ctx, p); await ctx.close(); }
  // first-open cost and retained resources per subject, each in a fresh page
  const steps = { em: [['#em-open', () => __sgLandsatState.state === 'ready'], ['#s2-open', () => window.__sgS2pairState && __sgS2pairState.state === 'ready'], ['#s1-open', () => window.__sgS1pairState && __sgS1pairState.state === 'ready']],
    sound: [['#sd-open', () => window.__sgSoundState && __sgSoundState.state === 'ready'], ['#sd-play', () => __sgSoundState.playing]],
    gw: [['#gw-open', () => window.__sgGwState && __sgGwState.state === 'ready'], ['#gw-play', () => __sgGwState.playing]] };
  R.subjects = {};
  for (const k of ['em', 'sound', 'gw']) { const { ctx, p, bytes } = await page(); await p.goto(BASE + '/signals.html?design=tiles#' + k); await wait(p, () => !!window.__sgTiles);
    const h0 = await heap(ctx, p), n0 = bytes.length; const per = [];
    for (const [sel, ready] of steps[k]) { const n = bytes.length; await p.click(sel); await wait(p, ready); await sleep(500); per.push([sel, bytes.slice(n).reduce((s, [, x]) => s + x, 0), bytes.slice(n).length]); }
    R.subjects[k] = { steps: per, totalBytes: bytes.slice(n0).reduce((s, [, x]) => s + x, 0), requests: bytes.length - n0, heapDelta: (await heap(ctx, p)) - h0, dom: await dom(p) };
    await ctx.close(); }
  // all three retained in one page, then each released (cap=1 walk)
  { const { ctx, p } = await page(); await p.goto(BASE + '/signals.html?design=tiles#em'); await wait(p, () => !!window.__sgTiles); const h0 = await heap(ctx, p);
    for (const k of ['em', 'sound', 'gw']) { await p.click(`.st-tile[data-s=${k}]`); await sleep(200); for (const [sel, ready] of steps[k]) { await p.click(sel); await wait(p, ready); } }
    await p.click('.st-tile[data-s=em]'); await sleep(500); R.allThree = { heapDelta: (await heap(ctx, p)) - h0, dom: await dom(p), playing: await p.evaluate(() => __sgTiles.playing()) }; await ctx.close(); }
  { const { ctx, p } = await page(); await p.goto(BASE + '/signals.html?design=tiles&cap=1#em'); await wait(p, () => !!window.__sgTiles); const h0 = await heap(ctx, p);
    for (const k of ['em', 'sound', 'gw']) { await p.click(`.st-tile[data-s=${k}]`); await sleep(200); for (const [sel, ready] of steps[k]) { await p.click(sel); await wait(p, ready); } }
    await sleep(500); R.capOneAfterThree = { heapDelta: (await heap(ctx, p)) - h0, dom: await dom(p), loaded: await p.evaluate(() => ['em', 'sound', 'gw'].filter(k => __sgTiles.loaded(k))) }; await ctx.close(); }
  const ROOT = path.join(__dirname, '../../..'), sha = f => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, f))).digest('hex');
  R.codeIdentity = { head: execSync(`git -C ${ROOT} rev-parse HEAD`).toString().trim(), worktreeClean: execSync(`git -C ${ROOT} status --porcelain -- signals-tiles.js signals-tiles.css signals.html`).toString() === '',
    'signals-tiles.js': sha('signals-tiles.js'), 'signals-tiles.css': sha('signals-tiles.css'), 'signals.html': sha('signals.html') };
  fs.writeFileSync(path.join(OUT, 'measure-costs.json'), JSON.stringify(R, null, 1) + '\n');
  // renders of the real proof page
  const pick = async p => { await (await p.$('#em-view .em-tab button:has-text("Kirstenbosch")')).click(); };
  const shots = [['layout-1440-satellite-thermal', 1440, 900, 'em', async p => { await p.click('#em-open'); await wait(p, () => __sgLandsatState.state === 'ready'); await pick(p); await p.click('#em-view .em-vb:nth-child(4)'); await sleep(800); await p.evaluate(() => scrollTo(0, 0)); await sleep(300); }],
    ['layout-1440-satellite-nir', 1440, 900, 'em', async p => { await p.click('#em-open'); await wait(p, () => __sgLandsatState.state === 'ready'); await pick(p); await p.click('#em-view .em-vb:nth-child(2)'); await sleep(800); await p.evaluate(() => scrollTo(0, 0)); await sleep(300); }],
    ['layout-1280-satellite-with-s2', 1280, 800, 'em', async p => { await p.click('#em-open'); await wait(p, () => __sgLandsatState.state === 'ready'); await p.click('#s2-open'); await wait(p, () => window.__sgS2pairState && __sgS2pairState.state === 'ready'); await sleep(500); }],
    ['layout-1440-sound-paused', 1440, 900, 'sound', async p => { await p.click('#sd-open'); await wait(p, () => window.__sgSoundState && __sgSoundState.state === 'ready'); await p.click('#sd-play'); await sleep(2500); await p.click('.st-tile[data-s=em]'); await sleep(300); await p.click('.st-tile[data-s=sound]'); await sleep(500); }],
    ['layout-1440-gw', 1440, 900, 'gw', async p => { await p.click('#gw-open'); await wait(p, () => window.__sgGwState && __sgGwState.state === 'ready'); await sleep(500); await p.evaluate(() => scrollTo(0, 0)); await sleep(300); }],
    ['layout-1024-satellite', 1024, 768, 'em', async p => { await p.click('#em-open'); await wait(p, () => __sgLandsatState.state === 'ready'); await sleep(500); await p.evaluate(() => scrollTo(0, 0)); await sleep(300); }],
    ['layout-390-satellite', 390, 844, 'em', async p => { await p.click('#em-open'); await wait(p, () => __sgLandsatState.state === 'ready'); await pick(p); await sleep(500); await p.evaluate(() => scrollTo(0, 0)); await sleep(300); }],
    ['layout-390-sound', 390, 844, 'sound', async p => { await p.click('#sd-open'); await wait(p, () => window.__sgSoundState && __sgSoundState.state === 'ready'); await sleep(500); await p.evaluate(() => scrollTo(0, 0)); await sleep(300); }]];
  for (const [n, w, h, k, act] of shots) { const { ctx, p } = await page({ width: w, height: h }); await p.goto(BASE + '/signals.html?design=tiles' + (k ? '#' + k : '')); await wait(p, () => !!window.__sgTiles); await act(p);
    await p.screenshot({ path: path.join(OUT, n + '.png'), fullPage: w < 900 ? false : false }); await ctx.close(); }
  await b.close(); console.log(JSON.stringify(R, null, 1));
})();
