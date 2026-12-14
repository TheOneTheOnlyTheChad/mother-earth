// Unified Workspace — Stage 2.a measurements (GPT recheck §5). Local server, headless Chromium, fresh context per run.
//  cold   : new context, browser cache cleared over CDP, page loaded; every request counted (document, CSS, JS, fonts)
//  first-open : on a cold page, requests from one Open click until the viewer is ready
//  warm-nav   : same context, another page, then the Signals URL loaded again by navigation (not history): HTTP cache state
//               recorded per request (transferSize 0 = served from cache; >0 = fetched or revalidated)
//  bfcache    : history Back; whether the page was restored from bfcache is recorded (pageshow.persisted), not assumed
// Same-origin sizes from Resource Timing (encodedBodySize/decodedBodySize/transferSize). Cross-origin requests are counted;
// their sizes are "unknown" without Timing-Allow-Origin. External hosts are blocked here (environment): they are listed as
// blocked, never as zero bytes. The proof adds no external host.
//   PROOF=http://127.0.0.1:8899 BASELINE=http://127.0.0.1:8898 node measure2a.cjs OUT.json
'use strict';
const { chromium } = require('playwright'); const fs = require('fs');
const PROOF = process.env.PROOF || 'http://127.0.0.1:8899', BASELINE = process.env.BASELINE || 'http://127.0.0.1:8898';
const sleep = ms => new Promise(r => setTimeout(r, ms));
let b;
async function ctxPage(noRoute) { const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } }); const p = await ctx.newPage(); const blocked = [];
  // request routing disables Chromium's HTTP cache in Playwright, so the warm/back run uses no routing (external hosts fail at the proxy)
  if (!noRoute) await p.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => { blocked.push(r.request().url().split('?')[0]); r.abort(); });
  const cdp = await ctx.newCDPSession(p); await cdp.send('Network.enable'); await cdp.send('Network.clearBrowserCache'); await cdp.send('Performance.enable'); return { ctx, p, cdp, blocked }; }
const entries = (p, since = 0) => p.evaluate(s => { const o = location.origin; const nav = performance.getEntriesByType('navigation')[0];
  const rs = performance.getEntriesByType('resource').filter(e => e.startTime >= s).map(e => ({ name: e.name.replace(o, ''), same: e.name.startsWith(o), type: e.initiatorType, transfer: e.transferSize, encoded: e.encodedBodySize, decoded: e.decodedBodySize }));
  return { nav: nav && s === 0 ? { name: nav.name.replace(o, ''), transfer: nav.transferSize, encoded: nav.encodedBodySize, decoded: nav.decodedBodySize } : null, resources: rs }; }, since);
const sum = (e, blocked) => { const all = (e.nav ? [e.nav] : []).concat(e.resources.map(r => r)); const same = all.filter(r => r.same !== false);
  return { requests: all.length + blocked.length, sameOrigin: same.length, crossOriginBlocked: blocked.length, transfer: same.reduce((a, r) => a + r.transfer, 0), encoded: same.reduce((a, r) => a + r.encoded, 0), decoded: same.reduce((a, r) => a + r.decoded, 0) }; };
async function cold(base, path) { const { ctx, p, blocked } = await ctxPage(); await p.goto(base + path, { waitUntil: 'load' }); await sleep(1500); const e = await entries(p); const s = sum(e, blocked); await ctx.close();
  return { url: path, ...s, blocked: [...new Set(blocked)], files: e.resources.filter(r => r.same).map(r => `${r.name} ${r.encoded}/${r.decoded}`) }; }
async function firstOpen(base, hash, btn, ready) { const { ctx, p, cdp, blocked } = await ctxPage(); await p.goto(base + '/signals.html?uw=proof#' + hash); await sleep(800);
  const t0 = await p.evaluate(() => performance.now()); await p.click(btn); const t = Date.now(); while (Date.now() - t < 20000 && !(await p.evaluate(ready).catch(() => false))) await sleep(100);
  const ms = await p.evaluate(t0 => Math.round(performance.now() - t0), t0); await sleep(300); const e = await entries(p, t0); await cdp.send('HeapProfiler.collectGarbage');
  const m = (await cdp.send('Performance.getMetrics')).metrics, heap = +((m.find(x => x.name === 'JSHeapUsedSize') || {}).value / 1048576).toFixed(2);
  const r = { subject: hash, readyMs: ms, ...sum(e, []), heapMB: heap, files: e.resources.filter(x => x.same).map(x => `${x.name} ${x.encoded}/${x.decoded}`) }; await ctx.close(); return r; }
async function warmAndBack(base) { const { ctx, p } = await ctxPage(true); await p.addInitScript(() => addEventListener('pageshow', e => sessionStorage.setItem('persisted', String(e.persisted))));
  await p.goto(base + '/signals.html?uw=proof'); await sleep(1000); await p.goto(base + '/tides.html'); await sleep(800);
  await p.goto(base + '/signals.html?uw=proof'); await sleep(1000); const w = await entries(p);
  const warm = { requests: w.resources.length + 1, fromCache: w.resources.filter(r => r.same && r.transfer === 0).length, fetched: w.resources.filter(r => r.same && r.transfer > 0).map(r => `${r.name} ${r.transfer}`), navTransfer: w.nav && w.nav.transfer };
  await p.goto(base + '/tides.html'); await sleep(600); await p.goBack(); await sleep(900);
  const back = { persisted: await p.evaluate(() => sessionStorage.getItem('persisted')), host: await p.evaluate(() => !!window.__uwHost) }; await ctx.close(); return { warm, historyBack: back }; }
(async () => { b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); const out = { when: new Date().toISOString(), method: 'see file header', proof: PROOF, baseline: BASELINE };
  out.cold = { baselineReleased: await cold(BASELINE, '/signals.html'), proofBranchReleasedMode: await cold(PROOF, '/signals.html'), proofMode: await cold(PROOF, '/signals.html?uw=proof') };
  out.firstOpen = [];
  for (const [h, btn, ready] of [['em', '#em-open', () => __sgLandsatState.state === 'ready'], ['swell', '#sw-open', () => __signals.state === 'ready'], ['sound', '#sd-open', () => __sgSoundState.state === 'ready'], ['gw', '#gw-open', () => __sgGwState.state === 'ready']])
    out.firstOpen.push(await firstOpen(PROOF, h, btn, ready));
  out.navigation = await warmAndBack(PROOF);
  fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
  const c = out.cold; console.log('cold requests/encoded: baseline', c.baselineReleased.requests, c.baselineReleased.encoded, '| proof branch, released mode', c.proofBranchReleasedMode.requests, c.proofBranchReleasedMode.encoded, '| proof mode', c.proofMode.requests, c.proofMode.encoded);
  for (const f of out.firstOpen) console.log('first open', f.subject, f.readyMs + ' ms', f.requests, 'req', f.encoded, 'B enc', f.decoded, 'B dec', f.heapMB, 'MB heap');
  console.log('warm nav', JSON.stringify(out.navigation.warm).slice(0, 300)); console.log('history back', JSON.stringify(out.navigation.historyBack)); await b.close(); })();
