/* Signals §10 C1 (SUVI images on the X-ray cursor), private preview build, 12 Dec 2026.
 *   node phase1/signals/suvi-preview-server.mjs <private dir> 8898 &
 *   SUVI_PRIVATE=<private dir> NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-suvi-ui.test.cjs [base-url]
 * The private dir holds the builder's index-R1.json and frames/ (never in the repository). Chromium; external hosts blocked.
 * Faults are injected at the network layer (route) or by editing the served module (signals.html's integrity restamped).
 * BREAK=<name> applies one module fault for the whole run; the suite must then fail (negative controls). */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto');
const BASE = process.argv[2] || 'http://127.0.0.1:8898', ROOT = path.join(__dirname, '..'), PRIV = process.env.SUVI_PRIVATE, BREAK = process.env.BREAK || '';
if (!PRIV) { console.log('set SUVI_PRIVATE'); process.exit(2); }
const JS = fs.readFileSync(path.join(ROOT, 'signals-suvi.js'), 'utf8'), HTML = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const SOLAR = fs.readFileSync(path.join(ROOT, 'signals-solar.js'), 'utf8');
const IDX_RAW = fs.readFileSync(path.join(PRIV, 'index-R1.json')), IDX = JSON.parse(IDX_RAW);
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const BUDGET = { module: 30000, firstOpen: 50000 };
const BREAKS = {
  'nearest-window': [["const k = Math.floor(n.sel / 4);\n  if (k === S.k)", "const k = Math.round(n.sel / 4);\n  if (k === S.k)"]],
  'no-hash': [["if (await hex(buf) !== w.sha256)", "if (false)"]],
  'no-exact': [["if (exact && tot !== cap)", "if (false)"]],
  'stale-commit': [["function alive(tok) {", "function alive(tok) { return true;"]],
  'no-close': [["finally { if (bmp) { bmp.close(); S.decoded--; } }", "finally { }"]],
  'retry-on-any': [["if (!(e instanceof TypeError) || tok !== S.tok || left() < 0 || S.ra < 1) throw e;", "if (tok !== S.tok || left() < 0 || S.ra < 1) throw e;"]],
  'no-off': [["abort(); if (S.on) { B.off(onParent); S.on = false; }", "abort(); if (S.on) { S.on = false; }"]],
  'keep-old-image': [["  else { if (old) old.remove(); $('su-ph').hidden = false; }", "  else { $('su-ph').hidden = false; }"]],
  'no-late-check': [["const late = () => performance.now() - S.t0 >= LIMIT;", "const late = () => false;"]],
  'unbounded-decode': [["  while (S.dp) { await S.dp.catch(() => {}); if (tok !== S.tok) return null; if (late()) throw err('it took longer than 20 seconds'); }\n", ""]],
  'no-prep-check': [["    if (late()) throw err('it took longer than 20 seconds');   // checked after preparation, immediately before the commit\n", ""]],
  'events-only-section': [["const away = () => !!location.hash && location.hash !== '#solar' && location.hash !== S.h0;", "const away = () => false;"]],
  'withheld-strict': [["if (w.state === 'withheld') { if (typeof w.reason !== 'string' || !w.reason || ['path', 'bytes', 'sha256'].some(f => f in w)) return false; }", "if (w.state === 'withheld') return false;"]],
  'retry-per-request': [[" || S.ra < 1) throw e; S.ra--;", ") throw e;"]],
};
if (BREAK && !BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 300) : ''); } };
const p2 = n => String(n).padStart(2, '0'), hm = m => `${p2(8 + Math.floor(m / 60))}:${p2(m % 60)}`, win = k => `${hm(4 * k)}–${hm(4 * k + 4)}`;
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---------- static checks (C4, C5, C26, C30)
ok('0a index: 60 windows, k = j, path/start/header windows agree', IDX.windows.length === 60 && IDX.windows.every((w, j) => w.k === j && w.start === hm(4 * j)
  && w.path === `frames/ci131-${hm(4 * j).replace(':', '')}.webp` && w.header['DATE-BEG'] === `2025-11-11T${hm(4 * j)}:00.000` && w.header['DATE-OBS'].startsWith(`2025-11-11T${hm(4 * j)}`)));
ok('0b frames on disk match the index (size, sha256)', IDX.windows.every(w => { const b = fs.readFileSync(path.join(PRIV, w.path)); return b.length === w.bytes && sha256(b) === w.sha256; }));
ok('0c module pins the index', JS.includes(`"index-R1.json", ${IDX_RAW.length}, "${sha256(IDX_RAW)}"`));
ok('0d loader integrity matches both modules', HTML.includes(sri(JS)) && HTML.includes(sri(SOLAR)));
ok('0e one fixed transform (C26): v1 L and H in the index', IDX.transform.id === 'C1-SUVI-DISPLAY-v1' && IDX.transform.L === 0.014231356270611286 && IDX.transform.H === 2480.9722595214844);
const C1HTML = HTML.slice(HTML.indexOf('<h4 id="su-h">'), HTML.indexOf('<p class="dim">Credit: NOAA NCEI, GOES-R XRS')), words = (C1HTML + JS).toLowerCase();
ok('0f no forbidden phrases (C5)', !/same moments|brighter means|more emission|radiance|w m-2 sr|w m⁻² sr|brightness ratio/.test(words));
ok('0g fault sentence, credit, DOI and NCEI link present (C5)', /reports a fault, from may 2025/.test(words) && words.includes('10.25921/d60q-g238') && words.includes('ncei.noaa.gov/products/goes-r-solar-ultraviolet-imager-suvi'));
const tracked = require('child_process').execSync('git ls-files', { cwd: ROOT }).toString().split('\n');
ok('0h release boundary: no FITS, frames or index in Git (C30)', !tracked.some(f => /\.fits$|assets\/signals\/suvi\/|ci131-\d{4}\.webp|index-R1\.json$/.test(f)), tracked.filter(f => /suvi/.test(f)));

(async () => {
  const browser = await chromium.launch();
  let jsServed = JS;
  if (BREAK) { for (const [a, z] of BREAKS[BREAK]) { const b4 = jsServed; jsServed = jsServed.replace(a, z); if (b4 === jsServed) { console.log('BREAK did not apply: ' + a.slice(0, 60)); process.exit(2); } } console.log('BREAK applied: ' + BREAK); }
  async function fresh(opt = {}) {
    const ctx = await browser.newContext({ viewport: opt.viewport || { width: 1200, height: 900 } });
    await ctx.addInitScript(() => {   // listener accounting on the real bridge (test instrumentation only)
      let real = null; window.__lsN = 0; window.__bmp = { open: 0, max: 0 };
      Object.defineProperty(window, '__solarBridge', { configurable: true, get: () => real, set(v) { const act = new Set();
        real = Object.freeze({ snapshot: v.snapshot, on(f) { act.add(f); window.__lsN = act.size; return v.on(f); }, off(f) { act.delete(f); window.__lsN = act.size; return v.off(f); } }); } });
      window.__clockJump = 0; const pn = performance.now.bind(performance); performance.now = () => pn() + window.__clockJump;
    });
    const page = await ctx.newPage(), reqs = [], F = { delay: {}, hold: {}, net: {}, status: {}, body: {}, len: {} };
    let js = jsServed, html = HTML.replace(sri(JS), sri(jsServed));
    if (opt.edit) { for (const [a, z] of opt.edit) { const b4 = js; js = js.replace(a, z); if (b4 === js) throw new Error('edit did not apply ' + a.slice(0, 50)); } html = HTML.replace(sri(JS), sri(js)); }
    await page.route('**/*', async route => {
      const u = new URL(route.request().url());
      if (u.hostname !== '127.0.0.1') return route.abort();
      const p = u.pathname; reqs.push(p);
      const key = Object.keys(F.net).find(k => p.includes(k)); if (key && F.net[key] > 0) { F.net[key]--; return route.abort('failed'); }
      for (const k of Object.keys(F.hold)) if (p.includes(k)) await F.hold[k];
      for (const k of Object.keys(F.delay)) if (p.includes(k)) await sleep(F.delay[k]);
      if (p === '/signals.html') return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: html });
      if (p === '/signals-suvi.js') return route.fulfill({ status: 200, contentType: 'text/javascript', body: js });
      for (const k of Object.keys(F.status)) if (p.includes(k)) return route.fulfill({ status: F.status[k], body: 'x' });
      for (const k of Object.keys(F.body)) if (p.includes(k)) { const r = await route.fetch(); const b = F.body[k](await r.body());
        return route.fulfill({ status: 200, headers: { 'content-type': 'application/octet-stream', 'content-length': String(F.len[k] !== undefined ? F.len[k] : b.length) }, body: b }); }
      return route.continue();
    });
    await page.goto(BASE + '/signals.html#solar');
    return { ctx, page, reqs, F };
  }
  const IDXPIN = `"index-R1.json", ${IDX_RAW.length}, "${sha256(IDX_RAW)}"`;
  const withIndex = async (I, opt = {}) => { const ib = Buffer.from(JSON.stringify(I) + '\n'); const r = await fresh({ ...opt, edit: [[IDXPIN, `"index-R1.json", ${ib.length}, "${sha256(ib)}"`]] }); r.F.body['index-R1.json'] = () => ib; return r; };
  const holdDecodes = page => page.evaluate(() => { const c = window.createImageBitmap; window.__hd = { calls: 0, live: 0, max: 0, held: [] };
    window.createImageBitmap = (...a) => { __hd.calls++; __hd.live++; __hd.max = Math.max(__hd.max, __hd.live);
      return new Promise((res, rej) => __hd.held.push(() => c(...a).then(bm => { const cl = bm.close.bind(bm); bm.close = () => { __hd.live--; cl(); }; res(bm); }, e => { __hd.live--; rej(e); }))); };
    window.__release = () => { const h = __hd.held.splice(0); h.forEach(f => f()); return h.length; }; });
  const st = page => page.evaluate(() => window.__sgSuviState ? { st: __sgSuviState.st, k: __sgSuviState.k, dec: __sgSuviState.decoded, on: __sgSuviState.on, why: __sgSuviState.why, retries: __sgSuviState.retries } : null);
  const parts = page => page.evaluate(() => ({ cap: (document.getElementById('su-cap') || {}).textContent || '', min: (document.getElementById('su-min') || {}).textContent || '',
    img: !!document.querySelector('#su-box canvas'), status: document.getElementById('su-status').textContent, btn: document.getElementById('su-open').disabled, hidden: document.getElementById('su-open').hidden }));
  const solarReady = async page => { await page.click('#sx-open'); await page.waitForFunction(() => window.__sgSolarState && __sgSolarState.state === 'ready', null, { timeout: 15000 }); };
  const showing = (page, k) => page.waitForFunction(k => window.__sgSuviState && __sgSuviState.st === 'showing' && __sgSuviState.k === k && !!document.querySelector('#su-box canvas'), k, { timeout: 15000 });
  const keyTo = async (page, i) => { const cur = await page.evaluate(() => __sgSolarState.sel); await page.focus('#sx-svg'); const d = i - cur;
    for (let j = 0; j < Math.abs(d); j++) await page.keyboard.press(d > 0 ? 'ArrowRight' : 'ArrowLeft'); };
  const T = async (name, fn) => { try { await fn(); } catch (e) { ok(name + ' (threw)', false, String(e).slice(0, 200)); } };

  await T('C7/C1/C10', async () => {
    const { ctx, page, reqs } = await fresh();
    let p = await parts(page); ok('C7 disabled before §10 is ready, with its reason', p.btn && /once the X-ray record above is loaded/.test(p.status));
    await solarReady(page);
    const solarReqs = reqs.filter(r => /signals-solar|assets\/signals\/solar/.test(r)), suviBefore = reqs.filter(r => /suvi/.test(r));
    ok('C1 X-ray view: 2 requests, no SUVI request before the button', solarReqs.length === 2 && suviBefore.length === 0, { solarReqs, suviBefore });
    const solarBytes = fs.statSync(path.join(ROOT, 'signals-solar.js')).size + fs.statSync(path.join(ROOT, 'assets/signals/solar/goes18-xrs-20251111T0800-240m-R1.json')).size;
    ok('C1/C27 X-ray first open within 50,000 B and the module within 30,000 B', solarBytes <= BUDGET.firstOpen && fs.statSync(path.join(ROOT, 'signals-solar.js')).size <= BUDGET.module, solarBytes);
    console.log('measured: X-ray first open', solarBytes, 'B; bridge delta', fs.statSync(path.join(ROOT, 'signals-solar.js')).size - 24991, 'B');
    p = await parts(page); ok('C7 enabled once §10 is ready', !p.btn);
    await page.click('#su-open'); await showing(page, 31);
    p = await parts(page); const s = await st(page);
    ok('C10 opens on window ⌊124/4⌋ = 31 without moving the cursor', s.k === 31 && p.cap.startsWith(`Window ${win(31)} UTC`) && await page.evaluate(() => __sgSolarState.sel) === 124, p);
    ok('C4 caption exposures equal the index header', p.cap.includes(`${IDX.windows[31].header['DATE-OBS'].slice(11, 19)}–${IDX.windows[31].header['DATE-END'].slice(11, 19)} UTC`));
    ok('C5 minute line wording', p.min.startsWith('X-ray minute 10:04–10:05 UTC lies inside this image’s four-minute window') && /contains the exposures/.test(p.min), p.min);
    const suvi = reqs.filter(r => /suvi/.test(r)), bytes = fs.statSync(path.join(ROOT, 'signals-suvi.js')).size + IDX_RAW.length + IDX.windows[31].bytes;
    ok('C27 imagery first use: 3 requests', suvi.length === 3 && suvi[0] === '/signals-suvi.js' && /index-R1\.json$/.test(suvi[1]) && /ci131-1004\.webp$/.test(suvi[2]), suvi);
    console.log('measured: imagery first use', bytes, 'B (module', fs.statSync(path.join(ROOT, 'signals-suvi.js')).size, '+ index', IDX_RAW.length, '+ frame', IDX.windows[31].bytes, ')');
    ok('C31 canvas has an accessible label', await page.getAttribute('#su-box canvas', 'aria-label') === `GOES-18 SUVI 131 Å image of the Sun, window ${win(31)} UTC (illustrative)`);
    ok('table: 60 rows, the bright-limit column states the maximum is shown', await page.evaluate(() => document.querySelectorAll('#su-table tbody tr').length) === 60 && /it is shown, not clipped/.test(await page.textContent('#su-table caption')));
    await ctx.close();
  });

  await T('C3', async () => {
    const { ctx, page } = await fresh(); await solarReady(page); await page.click('#su-open'); await showing(page, 31);
    await page.focus('#sx-svg'); await page.keyboard.press('Home'); await showing(page, 0);
    let bad = [];
    for (let i = 0; i < 240; i++) {
      if (i) await page.keyboard.press('ArrowRight');
      const k = Math.floor(i / 4); if (i % 4 === 0) await showing(page, k);
      const p = await parts(page);
      if (!p.cap.startsWith(`Window ${win(k)} UTC`) || !p.min.startsWith(`X-ray minute ${hm(i)}–`)) bad.push([i, p.cap.slice(0, 20), p.min.slice(0, 26)]);
    }
    ok('C3 all 240 minutes show window ⌊i/4⌋', bad.length === 0, bad.slice(0, 3));
    await ctx.close();
  });

  await T('C14/C31 atomicity', async () => {
    const { ctx, page, F } = await fresh(); await solarReady(page); await page.click('#su-open'); await showing(page, 31);
    await page.evaluate(() => { window.__viol = []; window.__live = 0; const chk = () => { const c = document.querySelector('#su-box canvas'), cap = document.getElementById('su-cap').textContent, min = document.getElementById('su-min').textContent;
      if (!c) return; const wc = (cap.match(/^Window (\d\d:\d\d)/) || [])[1], mm = (min.match(/^X-ray minute (\d\d):(\d\d)/) || []); const m = (+mm[1] - 8) * 60 + +mm[2], ws = Math.floor(m / 4) * 4;
      const want = `${String(8 + Math.floor(ws / 60)).padStart(2, '0')}:${String(ws % 60).padStart(2, '0')}`; if (wc !== want || !/image loading|lies inside/.test(min) || /image loading/.test(min)) window.__viol.push([wc, min.slice(0, 20)]); };
      new MutationObserver(chk).observe(document.getElementById('su-view'), { subtree: true, childList: true, characterData: true });
      new MutationObserver(() => window.__live++).observe(document.getElementById('su-live'), { childList: true, characterData: true, subtree: true }); });
    F.delay['ci131-'] = 300;
    for (const i of [130, 131, 140, 141, 150]) { await keyTo(page, i); await showing(page, Math.floor(i / 4)); }
    ok('C14 no image shown with another window’s caption or minute', (await page.evaluate(() => window.__viol)).length === 0, await page.evaluate(() => window.__viol));
    const n0 = await page.evaluate(() => window.__live); await keyTo(page, 170); await showing(page, 42); await sleep(400);
    ok('C31 one live-region announcement per settle', await page.evaluate(() => window.__live) - n0 === 1, await page.evaluate(() => window.__live) - n0);
    await ctx.close();
  });

  await T('C11', async () => {
    const { ctx, page, F } = await fresh(); await solarReady(page);
    let rel; F.hold['index-R1.json'] = new Promise(r => { rel = r; });
    await page.click('#su-open'); await page.waitForFunction(() => window.__sgSuviState && __sgSuviState.st === 'loading');
    await keyTo(page, 133); rel(); await showing(page, 33);
    ok('C11 the committed image matches the selection at commit', (await parts(page)).cap.startsWith(`Window ${win(33)} UTC`));
    await ctx.close();
  });

  await T('C12', async () => {
    const { ctx, page, F, reqs } = await fresh(); await solarReady(page); await page.click('#su-open'); await showing(page, 31);
    let rel; F.hold['ci131-1012'] = new Promise(r => { rel = r; }); await keyTo(page, 128); await sleep(250);
    await page.evaluate(() => window.__sgSolar.open(performance.now()));   // §10 reopens: cleared, new generation
    let p = await parts(page), s = await st(page);
    ok('C12 parent reopen removes image, caption and minute; child idle', !p.img && !p.cap && s.st === 'idle', { p, s });
    rel(); await page.waitForFunction(() => __sgSolarState.state === 'ready'); await sleep(400);
    p = await parts(page); ok('C12 the old completion draws nothing', !p.img && (await st(page)).st === 'idle');
    ok('C7 button enabled again after §10 is ready', !p.btn, p);
    await page.click('#su-open'); await showing(page, 31); ok('C12 a new press works', (await parts(page)).img);
    await ctx.close();
  });

  await T('C13', async () => {
    const { ctx, page } = await fresh(); await solarReady(page); await page.click('#su-open'); await showing(page, 31);
    await page.evaluate(() => { location.hash = '#radio'; }); await sleep(100); await keyTo(page, 200);
    await page.evaluate(() => { location.hash = '#solar'; }); await showing(page, 50);
    const p = await parts(page); ok('C13 back on the section: the window equals the selection, no stale image', p.cap.startsWith(`Window ${win(50)} UTC`), p.cap.slice(0, 30));
    await ctx.close();
  });

  await T('C15', async () => {
    const { ctx, page } = await fresh(); await solarReady(page);
    for (let c = 0; c < 10; c++) { await page.click('#su-open'); await page.waitForFunction(() => window.__sgSuviState && __sgSuviState.st === 'showing'); await page.evaluate(() => window.__sgSolar.open(performance.now())); await page.waitForFunction(() => __sgSolarState.state === 'ready'); }
    const n = await page.evaluate(() => window.__lsN), s = await st(page);
    ok('C15 ten reopen cycles: only the loader’s listener remains, child unsubscribed', n === 1 && !s.on, { n, s });
    await ctx.close();
  });

  await T('C16', async () => {
    const { ctx, page, F, reqs } = await fresh(); await solarReady(page);
    let rel; F.hold['signals-suvi.js'] = new Promise(r => { rel = r; });
    await page.click('#su-open'); await sleep(100); await page.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
    rel(); await sleep(500);
    ok('C16 a late module load after pagehide does nothing', !reqs.some(r => /index-R1/.test(r)) && !(await parts(page)).img);
    await ctx.close();
  });

  await T('C17', async () => {
    for (const [where, hook] of [['hash', "const d = crypto.subtle.digest.bind(crypto.subtle); crypto.subtle.digest = async (a, b) => { const r = await d(a, b); if (b.byteLength > 30000) window.__clockJump = 21000; return r; };"],
      ['decode', "const c = window.createImageBitmap; window.createImageBitmap = async (...a) => { const r = await c(...a); window.__clockJump = 21000; return r; };"]]) {
      const { ctx, page } = await fresh(); await solarReady(page); await page.evaluate(hook);
      await page.click('#su-open'); await page.waitForFunction(() => window.__sgSuviState && __sgSuviState.st === 'failed', null, { timeout: 25000 });
      const p = await parts(page); ok(`C17 deadline exceeded during ${where}: failed, nothing shown`, !p.img && /longer than 20 seconds/.test(p.status), p.status);
      await ctx.close();
    }
  });

  await T('C18', async () => {
    const cap = Math.floor(IDX_RAW.length * 1.25);
    let { ctx, page, F } = await fresh(); await solarReady(page); F.body['index-R1.json'] = b => { const c = Buffer.from(b); c[100] ^= 1; return c; };
    await page.click('#su-open'); await page.waitForFunction(() => window.__sgSuviState && __sgSuviState.st === 'failed');
    ok('C18 corrupt index refused', /index does not match its fingerprint/.test((await parts(page)).status)); await ctx.close();
    ({ ctx, page, F } = await fresh()); await solarReady(page); F.body['index-R1.json'] = b => Buffer.concat([b, Buffer.alloc(cap + 1 - b.length, 32)]);
    await page.click('#su-open'); await page.waitForFunction(() => window.__sgSuviState && __sgSuviState.st === 'failed');
    ok('C18 oversized index refused at the cap', /larger than expected/.test((await parts(page)).status)); await ctx.close();
    const faults = { 'missing window': I => { I.windows.pop(); }, 'wrong order': I => { [I.windows[3], I.windows[4]] = [I.windows[4], I.windows[3]]; },
      'bad path ../x': I => { I.windows[5].path = '../x'; }, 'absolute URL': I => { I.windows[5].path = 'https://example.com/frames/ci131-0820.webp'; },
      'wrong dimensions': I => { I.windows[5].w = 320; }, 'withheld without a reason': I => { I.windows[5].state = 'withheld'; } };
    for (const [nm, mut] of Object.entries(faults)) {
      const I = JSON.parse(IDX_RAW), b = Buffer.from(JSON.stringify((mut(I), I)) + '\n');
      ({ ctx, page, F } = await fresh({ edit: [[`"index-R1.json", ${IDX_RAW.length}, "${sha256(IDX_RAW)}"`, `"index-R1.json", ${b.length}, "${sha256(b)}"`]] }));
      await solarReady(page); F.body['index-R1.json'] = () => b;
      await page.click('#su-open'); await page.waitForFunction(() => window.__sgSuviState && __sgSuviState.st === 'failed');
      ok(`C18 schema fault refused: ${nm}`, /expected shape/.test((await parts(page)).status), (await parts(page)).status); await ctx.close();
    }
  });

  await T('C19', async () => {
    const w = IDX.windows[31];
    for (const [nm, f, len, re] of [['corrupt', b => { const c = Buffer.from(b); c[500] ^= 1; return c; }, undefined, /fingerprint/], ['oversized', b => Buffer.concat([b, Buffer.from([0])]), undefined, /larger than expected/],
      ['truncated', b => b.subarray(0, b.length - 1), undefined, /shorter than expected/]]) {
      const { ctx, page, F } = await fresh(); await solarReady(page); F.body['ci131-1004'] = f;
      await page.click('#su-open'); await page.waitForFunction(() => window.__sgSuviState && __sgSuviState.st === 'failed');
      const p = await parts(page); ok(`C19 frame ${nm} refused, nothing shown`, re.test(p.status) && !p.img, p.status); await ctx.close();
    }
    // wrong dimensions after decode: a valid 320 × 320 WebP, indexed with its own size and hash
    const small = fs.readFileSync(path.join(PRIV, 'frames/ci131-1004.webp'));
    const { ctx, page, F } = await fresh(); await solarReady(page);
    const w320 = await page.evaluate(async b64 => { const bm = await createImageBitmap(await (await fetch('data:image/webp;base64,' + b64)).blob()); const c = new OffscreenCanvas(320, 320); c.getContext('2d').drawImage(bm, 0, 0, 320, 320);
      const bl = await c.convertToBlob({ type: 'image/webp', quality: 1 }); return [...new Uint8Array(await bl.arrayBuffer())]; }, small.toString('base64'));
    await ctx.close();
    const wb = Buffer.from(w320), I = JSON.parse(IDX_RAW); I.windows[31].bytes = wb.length; I.windows[31].sha256 = sha256(wb); const ib = Buffer.from(JSON.stringify(I) + '\n');
    const r = await fresh({ edit: [[`"index-R1.json", ${IDX_RAW.length}, "${sha256(IDX_RAW)}"`, `"index-R1.json", ${ib.length}, "${sha256(ib)}"`]] });
    await solarReady(r.page); r.F.body['index-R1.json'] = () => ib; r.F.body['ci131-1004'] = () => wb;
    await r.page.click('#su-open'); await r.page.waitForFunction(() => window.__sgSuviState && __sgSuviState.st === 'failed');
    ok('C19 wrong dimensions after decode refused', /wrong size/.test((await parts(r.page)).status), (await parts(r.page)).status);
    ok('C23 the refused bitmap is closed', (await st(r.page)).dec === 0); await r.ctx.close();
  });

  await T('C20', async () => {
    const { ctx, page } = await fresh(); await solarReady(page); await page.click('#su-open'); await showing(page, 31);
    await page.evaluate(() => { const c = window.createImageBitmap; let once = true; window.createImageBitmap = async (...a) => { const r = await c(...a);
      if (once) { once = false; document.getElementById('sx-svg').dispatchEvent(new KeyboardEvent('keydown', { key: 'PageUp', bubbles: true })); } return r; }; });
    await keyTo(page, 140); await showing(page, 37);
    const p = await parts(page), s = await st(page);
    ok('C20 a frame overtaken after decode is discarded and released; the current window loads', p.cap.startsWith(`Window ${win(37)} UTC`) && s.dec === 0 && await page.evaluate(() => __sgSolarState.sel) === 150, { cap: p.cap.slice(0, 25), s });
    await ctx.close();
  });

  await T('C21', async () => {
    let { ctx, page, F } = await fresh(); await solarReady(page); F.net['ci131-1004'] = 1;
    await page.click('#su-open'); await showing(page, 31); ok('C21 one retry on a network failure', (await st(page)).retries === 1); await ctx.close();
    ({ ctx, page, F } = await fresh()); await solarReady(page); F.net['ci131-1004'] = 2;
    await page.click('#su-open'); await page.waitForFunction(() => window.__sgSuviState && __sgSuviState.st === 'failed'); ok('C21 a second network failure fails', (await st(page)).retries === 1);
    F.net['ci131-1004'] = 0; await page.click('#su-open'); await showing(page, 31); ok('C21 Try again works', (await parts(page)).img); await ctx.close();
    ({ ctx, page, F } = await fresh()); await solarReady(page); F.status['ci131-1004'] = 500;
    await page.click('#su-open'); await page.waitForFunction(() => window.__sgSuviState && __sgSuviState.st === 'failed'); ok('C21 no retry on HTTP status', (await st(page)).retries === 0 && /HTTP 500/.test((await parts(page)).status)); await ctx.close();
  });

  await T('C22', async () => {
    const { ctx, page, F, reqs } = await fresh(); await solarReady(page); await page.click('#su-open'); await showing(page, 31);
    F.delay['ci131-1008'] = 600; await keyTo(page, 130); await sleep(250);
    await page.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' }); Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
    await sleep(800); let s = await st(page), p = await parts(page);
    ok('C22 hidden: in-flight work aborted, nothing committed', s.st === 'pending' && !p.img, { s, p: p.cap.slice(0, 30) });
    F.delay['ci131-1008'] = 0;
    await page.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' }); Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); });
    await showing(page, 32); ok('C22 visible again: the window is re-requested', (await parts(page)).cap.startsWith(`Window ${win(32)} UTC`));
    await ctx.close();
  });

  await T('C23/C24', async () => {
    const { ctx, page } = await fresh(); await solarReady(page); await page.click('#su-open'); await showing(page, 31);
    await page.evaluate(() => { const c = window.createImageBitmap; window.__bmp = { open: 0, max: 0 }; window.createImageBitmap = async (...a) => { const r = await c(...a); __bmp.open++; __bmp.max = Math.max(__bmp.max, __bmp.open);
      const cl = r.close.bind(r); r.close = () => { __bmp.open--; cl(); }; return r; }; });
    await page.focus('#sx-svg'); await page.keyboard.press('Home');
    for (let k = 0; k < 60; k++) { await showing(page, k); for (let j = 0; j < 4 && k < 59; j++) await page.keyboard.press('ArrowRight'); }
    const b = await page.evaluate(() => window.__bmp);
    ok('C24 walking all 60 windows holds at most two decoded frames', b.max <= 2 && b.open === 0, b);
    await page.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: false })));
    const s = await st(page), p = await parts(page), n = await page.evaluate(() => window.__lsN);
    ok('C23 after pagehide: no bitmaps, no image, child unsubscribed, idle', s.dec === 0 && !p.img && !s.on && s.st === 'idle' && n === 1, { s, n });
    await ctx.close();
  });

  await T('C6/C8/C9', async () => {
    const { ctx, page, F } = await fresh(); await solarReady(page); F.status['ci131-1004'] = 404;
    await page.click('#su-open'); await page.waitForFunction(() => window.__sgSuviState && __sgSuviState.st === 'failed');
    ok('C6 imagery failure leaves §10 ready, its chart, readout and tables', await page.evaluate(() => __sgSolarState.state === 'ready' && !!document.querySelector('#sx-svg path.sx-line') && !!document.getElementById('sx-read').textContent && !!document.getElementById('sx-table')));
    await page.evaluate(() => window.__solarBridge.on(() => { throw new Error('listener fault'); }));
    await keyTo(page, 60); ok('C8 a throwing listener leaves §10 ready and drawn', await page.evaluate(() => __sgSolarState.state === 'ready' && __sgSolarState.sel === 60 && /^Minute starting 09:00/.test(document.getElementById('sx-read').textContent)));
    ok('C9 the child never writes to §10: the bridge has no write method', await page.evaluate(() => Object.keys(window.__solarBridge).sort().join() === 'off,on,snapshot' && Object.isFrozen(window.__solarBridge.snapshot())));
    await ctx.close();
  });

  await T('C31 390 px', async () => {
    const { ctx, page } = await fresh({ viewport: { width: 390, height: 844 } }); await solarReady(page); await page.click('#su-open'); await showing(page, 31);
    const w = await page.evaluate(() => [document.getElementById('su-box').getBoundingClientRect().width, document.documentElement.scrollWidth]);
    ok('C31 fits 390 px without horizontal scroll', w[0] <= 390 && w[1] <= 390, w); await ctx.close();
  });

  await T('R1 bounded decode', async () => {
    let { ctx, page } = await fresh(); await solarReady(page); await page.click('#su-open'); await showing(page, 31);
    await holdDecodes(page);
    for (const i of [128, 132, 136, 140, 144]) { await keyTo(page, i); await sleep(220); }
    let hd = await page.evaluate(() => ({ calls: __hd.calls, live: __hd.live, max: __hd.max, dec: __sgSuviState.decoded }));
    ok('R1 rapid selection with held decodes: at most one decode started and two resources live', hd.calls <= 1 && hd.max <= 2 && hd.dec <= 2, hd);
    for (let n = 0; n < 6; n++) { await page.evaluate(() => __release()); await sleep(150); }
    await showing(page, 36); hd = await page.evaluate(() => ({ calls: __hd.calls, live: __hd.live, max: __hd.max, dec: __sgSuviState.decoded }));
    ok('R1 after release: the latest window shows, every bitmap closed, bound held throughout', hd.live === 0 && hd.max <= 2 && hd.dec === 0, hd);
    await keyTo(page, 150); await sleep(200); await page.evaluate(() => window.__sgSolar.open(performance.now())); await page.waitForFunction(() => __sgSolarState.state === 'ready');
    await page.evaluate(() => __release()); await sleep(300); hd = await page.evaluate(() => ({ live: __hd.live, max: __hd.max, dec: __sgSuviState.decoded, st: __sgSuviState.st }));
    ok('R1 retirement while a decode is held: released and closed, idle', hd.live === 0 && hd.max <= 2 && hd.dec === 0 && hd.st === 'idle', hd);
    await page.click('#su-open'); await sleep(400); await page.evaluate(() => { window.__clockJump = 21000; });
    await page.waitForFunction(() => __sgSuviState.st === 'failed', null, { timeout: 25000 }); await page.evaluate(() => { __release(); window.__clockJump = 0; }); await sleep(300);
    hd = await page.evaluate(() => ({ live: __hd.live, max: __hd.max, dec: __sgSuviState.decoded })); const p = await parts(page);
    ok('R1 timeout while a decode is held: failed, nothing shown, then closed', !p.img && hd.live === 0 && hd.max <= 2 && hd.dec === 0, hd);
    await page.click('#su-open'); await page.waitForFunction(() => window.__hd.held.length > 0); await page.evaluate(() => __release()); await showing(page, 31);
    ok('R1 reopening after timeout works', (await parts(page)).img); await ctx.close();
  });

  await T('R2 preparation deadline', async () => {
    const { ctx, page } = await fresh(); await solarReady(page);
    await page.evaluate(() => { const d = CanvasRenderingContext2D.prototype.drawImage; CanvasRenderingContext2D.prototype.drawImage = function (...a) { window.__clockJump = 21000; return d.apply(this, a); }; });
    await page.click('#su-open'); await page.waitForFunction(() => window.__sgSuviState && __sgSuviState.st === 'failed', null, { timeout: 25000 });
    const p = await parts(page); ok('R2 deadline passed during canvas preparation: failed, no image attached', !p.img && /longer than 20 seconds/.test(p.status), p.status);
    await ctx.close();
  });

  await T('R3 section', async () => {
    let { ctx, page, F, reqs } = await fresh(); await solarReady(page);
    let rel; F.hold['signals-suvi.js'] = new Promise(r => { rel = r; });
    await page.click('#su-open'); await sleep(100); await page.evaluate(() => { location.hash = '#radio'; }); await sleep(100); rel(); await sleep(600);
    let s = await st(page); ok('R3 module finishing after the user left: no index or frame request, nothing shown', !reqs.some(r => /index-R1|ci131/.test(r)) && !(await parts(page)).img && s && s.st === 'pending', { s, r: reqs.filter(r => /suvi/.test(r)) });
    await page.evaluate(() => { location.hash = '#solar'; }); await showing(page, 31);
    ok('R3 return to the section: loads the current window', (await parts(page)).cap.startsWith(`Window ${win(31)} UTC`)); await ctx.close();
    ({ ctx, page, F, reqs } = await fresh()); await solarReady(page); await page.evaluate(() => { location.hash = '#radio'; });
    await page.click('#su-open'); await showing(page, 31);
    ok('R3 explicit press while the address names another section: the press counts as presence and loads', (await parts(page)).img);
    F.delay['ci131-1008'] = 500; await keyTo(page, 130); await sleep(250); await page.evaluate(() => { location.hash = '#gw'; }); await sleep(800);
    s = await st(page); ok('R3 moving to a further section after the press pauses the load', s.st === 'pending' && !(await parts(page)).img, s); await ctx.close();
  });

  await T('R4 withheld', async () => {
    const I = JSON.parse(IDX_RAW), w = I.windows[5]; delete w.path; delete w.bytes; delete w.sha256; w.state = 'withheld'; w.reason = 'test: withheld after audit';
    let { ctx, page, reqs } = await withIndex(I); await solarReady(page); await page.click('#su-open'); await showing(page, 31);
    await keyTo(page, 21); await page.waitForFunction(() => __sgSuviState.st === 'showing' && __sgSuviState.k === 5);
    const p = await parts(page);
    ok('R4 a valid withheld entry is accepted, shown as withheld, and never fetched', /^No usable image for 08:20–08:24 UTC \(test: withheld after audit\)/.test(p.cap) && !p.img && !reqs.some(r => /ci131-0820/.test(r)), p.cap);
    ok('R4 the table lists it as withheld', /withheld: test: withheld after audit/.test(await page.textContent('#su-table'))); await ctx.close();
    for (const [nm, mut] of [['withheld still carrying an asset', J => { J.windows[5].state = 'withheld'; J.windows[5].reason = 'x'; }],
      ['shown without its sha256', J => { delete J.windows[5].sha256; }], ['withheld with an empty reason', J => { const v = J.windows[5]; delete v.path; delete v.bytes; delete v.sha256; v.state = 'withheld'; v.reason = ''; }]]) {
      const J = JSON.parse(IDX_RAW); mut(J); ({ ctx, page } = await withIndex(J)); await solarReady(page); await page.click('#su-open');
      await page.waitForFunction(() => window.__sgSuviState && __sgSuviState.st === 'failed');
      ok(`R4 malformed mixed entry refused: ${nm}`, /expected shape/.test((await parts(page)).status)); await ctx.close();
    }
  });

  await T('R5 one retry per attempt', async () => {
    let { ctx, page, F, reqs } = await fresh(); await solarReady(page); F.net['index-R1.json'] = 1; F.net['ci131-1004'] = 1;
    await page.click('#su-open'); await page.waitForFunction(() => window.__sgSuviState && __sgSuviState.st === 'failed');
    let s = await st(page); ok('R5 network failures at the index and the first frame of one opening: one retry, then failed', s.retries === 1 && reqs.filter(r => /index-R1/.test(r)).length === 2 && reqs.filter(r => /ci131-1004/.test(r)).length === 1, { s, r: reqs.filter(r => /suvi\//.test(r)) });
    await page.click('#su-open'); await showing(page, 31); ok('R5 Try again works', (await parts(page)).img);
    F.net['ci131-1008'] = 1; await keyTo(page, 130); await showing(page, 32); s = await st(page);
    ok('R5 a new frame attempt has its own single retry (counter reset by Try again; this attempt retried once and showed)', s.retries === 1 && (await parts(page)).img); await ctx.close();
    for (const [nm, set, re] of [['size', F2 => { F2.body['ci131-1004'] = b => Buffer.concat([b, Buffer.from([0])]); }, /larger than expected/],
      ['hash', F2 => { F2.body['ci131-1004'] = b => { const c = Buffer.from(b); c[600] ^= 1; return c; }; }, /fingerprint/]]) {
      ({ ctx, page, F } = await fresh()); await solarReady(page); set(F); await page.click('#su-open'); await page.waitForFunction(() => window.__sgSuviState && __sgSuviState.st === 'failed');
      ok(`R5 no retry on ${nm}`, (await st(page)).retries === 0 && re.test((await parts(page)).status)); await ctx.close();
    }
    const junk = Buffer.from('RIFF0000WEBPnot an image at all'), J = JSON.parse(IDX_RAW); J.windows[31].bytes = junk.length; J.windows[31].sha256 = sha256(junk);
    ({ ctx, page, F } = await withIndex(J)); await solarReady(page); F.body['ci131-1004'] = () => junk;
    await page.click('#su-open'); await page.waitForFunction(() => window.__sgSuviState && __sgSuviState.st === 'failed');
    ok('R5 no retry on a decode error; nothing held', (await st(page)).retries === 0 && (await st(page)).dec === 0, await st(page)); await ctx.close();
  });

  await browser.close();
  console.log(`signals-suvi-ui${BREAK ? ' BREAK=' + BREAK : ''}: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
