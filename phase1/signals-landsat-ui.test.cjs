/* Signals page, section 1 (Electromagnetic frequencies, Landsat 9 band comparison) — signals-landsat-ui branch preview, 3 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-landsat-ui.test.cjs [base-url]
 *   (static server on the repo, default 127.0.0.1:8899; external hosts blocked; Chromium)
 * Contract: docs/concepts/SIGNALS-SECTION1-ASSESSMENT-AND-PROPOSAL.md rev 2.3 §8 (8.6 aerosol marking) and Chad's decisions (D11 Mark;
 * caps module 30,000 B, first open 300,000 B).
 * Canvas expectations are recomputed in the page from the committed asset files, decoded independently of the module (own fetch,
 * own createImageBitmap, own hatch rule from the contract), then compared pixel by pixel with the module's canvas.
 * BREAK=<name> edits the served signals-landsat.js (signals.html's integrity is restamped for it), or, for HTML_BREAKS, the served
 * loader; the edit must apply (else exit 2) and the suite must fail. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const DIR = 'assets/signals/landsat/', SRC = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + 'SOURCE.json')));
const PL = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + 'places.json')));
const JS = fs.readFileSync(path.join(ROOT, 'signals-landsat.js'), 'utf8'), HTML = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const BUDGET = { module: 30000, firstOpen: 300000 };   // Chad, 3 Dec 2026
const FIRST = ['natural-60m.webp', 'reasons-60m.png', 'aerosol-high-60m.png', 'places.json'];
const BREAKS = {
  'eager-load': [["window.__sgLandsat = Object.freeze({", "setTimeout(() => open(performance.now()), 0); window.__sgLandsat = Object.freeze({"]],
  'no-hash': [["if (await hex(buf) !== sum)", "if (false)"]],
  'overlay-below': [["  if (v.optical && S.overlayOn) { lx.globalCompositeOperation = 'source-atop'; lx.drawImage(S.ovCanvas, 0, 0); lx.globalCompositeOperation = 'source-over'; }\n  x.drawImage(L, 0, 0);",
    "  if (v.optical && S.overlayOn) x.drawImage(S.ovCanvas, 0, 0);\n  x.drawImage(L, 0, 0);"]],
  'union-on-top': [["  if (S.underBmp) x.drawImage(S.underBmp, 0, 0);\n", ""], ["  x.drawImage(L, 0, 0);\n", "  x.drawImage(L, 0, 0); if (S.underBmp) x.drawImage(S.underBmp, 0, 0);\n"]],
  'overlay-on-thermal': [["if (v.optical && S.overlayOn) { lx.globalCompositeOperation", "if (S.overlayOn) { lx.globalCompositeOperation"]],
  'ready-before-overlay': [["const ready = S.bmp[S.view] && (!v.optical || S.ov === 'ok');", "const ready = S.bmp[S.view] && (!v.optical || S.ov !== 'pending');"],
    ["if (v.optical && S.overlayOn) { lx.globalCompositeOperation", "if (v.optical && S.overlayOn && S.ovCanvas) { lx.globalCompositeOperation"]],
  'overlay-fail-shows': [["const ready = S.bmp[S.view] && (!v.optical || S.ov === 'ok');", "const ready = S.bmp[S.view];"],
    ["if (v.optical && S.overlayOn) { lx.globalCompositeOperation", "if (v.optical && S.overlayOn && S.ovCanvas) { lx.globalCompositeOperation"]],
  'no-caution': [["${p.optical_caution ? ` — ${p.optical_caution}` : ''}", ""]],
  'mark-misplaced': [["cx = (p.col + 0.5) / 2, cy = (p.row + 0.5) / 2;", "cx = p.col / 2, cy = p.row / 2;"]],
  'legend-on-withheld': [["$('em-leg').hidden = !shown;", "$('em-leg').hidden = false;"]],
  'legend-stale': [["$('em-ovt').addEventListener('change', e => { S.overlayOn = e.target.checked; render(); });", "$('em-ovt').addEventListener('change', e => { S.overlayOn = e.target.checked; const k = $('em-aerot').textContent; render(); $('em-aerot').textContent = k; });"]],
  'no-under-note': [["$('em-un').textContent = S.un === 'failed' ?", "$('em-un').textContent = false ?"]],
  'no-leave-reset': [["  if (S.state === 'idle') return;\n  retire(); clearView();", "  return;\n  retire(); clearView();"]],
  'live-wording': [["Historical, one overpass: all four views are the same moment. Not live.", "Live: updated every pass."]],
  'band2-caveat-dropped': [["(band 2* — USGS advises against using band 2 for analysis)", ""]],
  'budget-over': [["(() => {\n'use strict';", "(() => {\n'use strict';\n/*" + 'x'.repeat(9000) + "*/"]],
};
const HTML_BREAKS = {
  'loader-no-pagehide': [["addEventListener('pagehide',()=>{if(!s)return;g++;drop();b.disabled=false;b.textContent=L;st.textContent='Stopped when you left. Nothing was loaded; open it again to load.'})})();</script>\n</body>", "})();</script>\n</body>"]],
};
if (BREAK && !BREAKS[BREAK] && !HTML_BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let jsServed = JS, htmlServed = HTML;
const apply = (src, list) => { for (const [a, z] of list) { const b4 = src; src = src.replace(a, z); if (src === b4) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); } } return src; };
if (BREAK && HTML_BREAKS[BREAK]) { htmlServed = apply(htmlServed, HTML_BREAKS[BREAK]); console.log(`BREAK applied to the loader: ${BREAK}`); }
else if (BREAK) { jsServed = apply(jsServed, BREAKS[BREAK]); console.log(`BREAK applied: ${BREAK}`); }
if (BREAK === 'budget-over') BUDGET.module = Math.min(BUDGET.module, Buffer.byteLength(JS) + 1000);
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 500) : ''); } };

// ---------- static expectations
for (const [f, a] of Object.entries(SRC.assets)) { const b = fs.readFileSync(path.join(ROOT, DIR + f)); ok(`0a pin ${f}`, sha256(b) === a.sha256 && b.length === a.bytes && JS.includes(a.sha256)); }
ok('0b loader integrity matches the module', HTML.includes(sri(JS)));
ok('0c Mitchells Plain is the one high-aerosol place, with a caution', PL.places.filter(p => p.optical_caution).map(p => p.place).join() === 'Mitchells Plain (Cape Flats)' && PL.places.find(p => p.optical_caution).aerosol_level === 'high');
ok('0d eight places', PL.places.length === 8);

const OPEN = [];
const blk = async (name, fn) => { try { await fn(); } catch (e) { ok(`${name}: block completed`, false, String(e.message).slice(0, 200)); } finally { for (const x of OPEN.splice(0)) await x.close().catch(() => {}); } };
async function page(opts = {}) {
  const b = await chromium.launch(); OPEN.push(b);
  const p = await b.newPage({ viewport: { width: opts.w || 1200, height: 900 } });
  const log = { mod: 0, a: [], bytes: {}, errs: [] };
  p.on('pageerror', e => log.errs.push(e.message));
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis/, r => r.abort());
  let js = opts.js || jsServed;
  const over = opts.over || {};   // file -> Buffer served instead (pin rewritten in the module unless keepPin)
  for (const [f, buf] of Object.entries(over)) if (!opts.keepPin) { const a = SRC.assets[f]; js = js.split(a.sha256).join(sha256(buf)).split(`"${f}",${a.bytes},`).join(`"${f}",${buf.length},`); }
  await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: htmlServed.replace(/(s\.src='signals-landsat\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(js)}'`) }));
  await p.route(/signals-landsat\.js(\?|$)/, async r => { log.mod++; log.bytes.module = Buffer.byteLength(js); if (opts.holdModule) await opts.holdModule;
    try { await r.fulfill({ contentType: 'application/javascript', body: js }); } catch (e) { /* page gone */ } });
  await p.route(/assets\/signals\/landsat\//, async r => {
    const f = r.request().url().split('/').pop().split('?')[0]; log.a.push(f);
    if (opts.hold && opts.hold[f]) await opts.hold[f];
    if (opts.http && opts.http[f]) return r.fulfill({ status: opts.http[f], body: 'unavailable' });
    let body = over[f] || fs.readFileSync(path.join(ROOT, DIR + f));
    if (opts.tamper && opts.tamper[f]) { body = Buffer.from(body); body[body.length - 30] ^= 1; }
    log.bytes[f] = body.length;
    try { await r.fulfill({ body, contentType: f.endsWith('.webp') ? 'image/webp' : f.endsWith('.png') ? 'image/png' : 'application/json' }); } catch (e) { /* aborted */ } });
  await p.goto(BASE + '/signals.html#em');
  return { b, p, log };
}
const st = p => p.evaluate(() => { const s = window.__sgLandsatState; return s ? { state: s.state, why: s.why, view: s.view, vstate: s.vstate, ov: s.ov, ovWhy: s.ovWhy, un: s.un, overlayOn: s.overlayOn, mark: s.mark, retries: s.retries } : null; });
const waitOpen = p => p.waitForFunction(() => window.__sgLandsatState && ['ready', 'failed'].includes(window.__sgLandsatState.state), null, { timeout: 25000 });
const waitView = (p, v) => p.waitForFunction(w => window.__sgLandsatState.view === w && window.__sgLandsatState.vstate !== 'loading', v, { timeout: 25000 });

// in-page independent composition check: returns mismatch counts for the current canvas against the contract
const COMPOSE = async ({ view, optical, overlayOn }) => {
  const dec = async f => { const r = await fetch('assets/signals/landsat/' + f, { cache: 'no-cache' }); const bm = await createImageBitmap(await r.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
    const c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height; const x = c.getContext('2d'); x.drawImage(bm, 0, 0); return x.getImageData(0, 0, bm.width, bm.height).data; };
  const pic = await dec(view + '-60m.webp'), und = await dec('reasons-60m.png'), ov = await dec('aerosol-high-60m.png');
  const cv = document.getElementById('em-cv'), got = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, W = cv.width;
  const r = { marked: 0, exact: 0, badExact: 0, badBlend: 0, badUnder: 0, under: 0, markedTransparent: 0, maxBlendErr: 0, n: W * cv.height };
  for (let k = 0, i = 0; k < got.length; k += 4, i++) {
    const x = i % W, y = (i / W) | 0;
    if (pic[k + 3] === 255) {
      const hi = ov[k] > 127 && optical && overlayOn;
      if (!hi) { r.exact++; if (got[k] !== pic[k] || got[k + 1] !== pic[k + 1] || got[k + 2] !== pic[k + 2] || got[k + 3] !== 255) r.badExact++; }
      else { r.marked++; const a = (x + y) % 6 < 2 ? 1 : 115 / 255; const Y = [255, 230, 0];
        let e = 0; for (let c = 0; c < 3; c++) e = Math.max(e, Math.abs(got[k + c] - (pic[k + c] * (1 - a) + Y[c] * a)));
        r.maxBlendErr = Math.max(r.maxBlendErr, e); if (e > 2 || got[k + 3] !== 255) r.badBlend++; }
    } else {
      if (ov[k] > 127 && optical) r.markedTransparent++;
      if (und[k + 3] === 255) { r.under++; if (got[k] !== und[k] || got[k + 1] !== und[k + 1] || got[k + 2] !== und[k + 2] || got[k + 3] !== 255) r.badUnder++; }
      else if (got[k + 3] !== 0) r.badUnder++;
    }
  }
  return r;
};
const EXP_MARKED = { natural: 55453, nir: 55480, swir: 55470 };   // r5-check.json (assessment rev 2.3 §8.6)

(async () => {
  // 1. nothing before Open; first open fetches exactly the module and four files; sizes within caps
  await blk('block 1', async () => { const { b, p, log } = await page();
    await p.waitForTimeout(400);
    ok('1a nothing fetched before Open', log.mod === 0 && log.a.length === 0, log);
    await p.click('#em-open'); await waitOpen(p);
    const s = await st(p);
    ok('1b ready, natural view ready, overlay and reasons ok', s.state === 'ready' && s.vstate === 'ready' && s.ov === 'ok' && s.un === 'ok', s);
    ok('1c first open fetched exactly the four files', JSON.stringify([...log.a].sort()) === JSON.stringify([...FIRST].sort()), log.a);
    const tot = log.bytes.module + FIRST.reduce((t, f) => t + log.bytes[f], 0);
    ok('1d module within 30,000 B', log.bytes.module <= BUDGET.module, log.bytes.module);
    ok('1e first open within 300,000 B', tot <= BUDGET.firstOpen, tot);
    console.log(`measured: module ${log.bytes.module} B; first open ${tot} B (${FIRST.map(f => f + ' ' + log.bytes[f]).join(', ')})`);
    // 2. composition: natural, overlay on
    let r = await p.evaluate(COMPOSE, { view: 'natural', optical: true, overlayOn: true });
    ok('2a natural: unmarked opaque pixels exactly the picture', r.badExact === 0 && r.exact > 800000, r);
    ok('2b natural: marked pixels = high ∧ opaque, blended per contract (±2)', r.badBlend === 0 && r.marked === EXP_MARKED.natural, r);
    ok('2c natural: excluded cells show their reason underneath', r.badUnder === 0 && r.under === SRC.excluded_cells.natural, r);
    // 3. toggle overlay off: picture exact everywhere opaque; legend says hidden
    await p.click('#em-ovt'); r = await p.evaluate(COMPOSE, { view: 'natural', optical: true, overlayOn: false });
    ok('3a overlay off: no marking, picture exact', r.badExact === 0 && r.marked === 0, r);
    ok('3b legend says marking hidden', /marking hidden/.test(await p.textContent('#em-aerot')));
    await p.click('#em-ovt');
    ok('3c legend back on', /USGS rates aerosol/.test(await p.textContent('#em-aerot')));
    // 4. other views fetched only on selection; each composes correctly; thermal never marked
    for (const v of ['nir', 'swir']) { const n0 = log.a.length; await p.click(`.em-vb[data-v="${v}"]`); await waitView(p, v);
      ok(`4a ${v} fetched one file on selection`, log.a.length === n0 + 1 && log.a[n0] === `${v}-60m.webp`, log.a);
      r = await p.evaluate(COMPOSE, { view: v, optical: true, overlayOn: true });
      ok(`4b ${v} composition`, r.badExact === 0 && r.badBlend === 0 && r.badUnder === 0 && r.marked === EXP_MARKED[v] && r.under === SRC.excluded_cells[v], r); }
    await p.click('.em-vb[data-v="thermal"]'); await waitView(p, 'thermal');
    r = await p.evaluate(COMPOSE, { view: 'thermal', optical: false, overlayOn: true });
    ok('4c thermal: no aerosol marking, picture exact, reasons under', r.marked === 0 && r.badExact === 0 && r.badUnder === 0 && r.under === SRC.excluded_cells.thermal, r);
    ok('4d thermal: aerosol legend hidden, colour bar shown', await p.evaluate(() => document.getElementById('em-aero').hidden && !document.getElementById('em-cbar').hidden));
    // 5. table and marker
    const cells = await p.$$eval('.em-tab tbody tr', trs => trs.map(tr => [...tr.children].map(td => td.textContent.trim())));
    const fmt = (v, d) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(d);
    const expRows = PL.places.map(q => [q.place, q.surface, ...['B2', 'B3', 'B4', 'B5', 'B6', 'B7'].map(bb => fmt(q.refl[bb], 4)), `${fmt(q.st_k - 273.15, 1)} ± ${fmt(q.st_qa_k, 1)} °C`, q.qa_flags.length ? q.qa_flags.join(', ') : 'none', q.aerosol_level + (q.optical_caution ? ' — ' + q.optical_caution : '')]);
    ok('5a table values from places.json', JSON.stringify(cells) === JSON.stringify(expRows), { cells: cells[4], exp: expRows[4] });
    const i = PL.places.findIndex(q => q.optical_caution); await p.click(`.em-pl[data-i="${i}"]`);
    const s5 = await st(p), q = PL.places[i];
    ok('5b marker at the 30 m pixel centre in 60 m cell units', s5.mark && s5.mark[0] === (q.col + 0.5) / 2 && s5.mark[1] === (q.row + 0.5) / 2, s5.mark);
    ok('5c marker drawn there', await p.evaluate(([cx, cy]) => { const d = document.getElementById('em-mk').getContext('2d').getImageData(Math.round(cx + 7) - 1, Math.round(cy) - 1, 3, 3).data; return [...d].some((v, k) => k % 4 === 3 && v > 0); }, s5.mark));
    ok('5d selection text carries the caution', /Caution — high aerosol/.test(await p.textContent('#em-selt')));
    // 6. wording
    const txt = await p.textContent('#em');
    for (const [k, re] of [['historical', /Historical, one overpass/], ['not live', /Not live/], ['band 2 caveat', /advises against using band 2 for analysis/], ['estimated uncertainty', /USGS estimated uncertainty/],
      ['100 m thermal', /measured at 100 m/], ['grid', /UTM zone 34 S/], ['credit', /courtesy of the U\.S\. Geological Survey/], ['no gaps observed', /nothing is observed in the gaps/]]) ok(`6 wording: ${k}`, re.test(txt));
    ok('6 no page errors', log.errs.length === 0, log.errs);
    await b.close(); });
  // 7. pending: overlay held -> nothing shown until it arrives
  await blk('block 2', async () => { let rel; const hold = new Promise(z => { rel = z; }); const { b, p } = await page({ hold: { 'aerosol-high-60m.png': hold } });
    await p.click('#em-open'); await p.waitForTimeout(1500);
    const s = await st(p), vis = await p.evaluate(() => { const v = document.getElementById('em-view'); return !v.hidden && v.style.visibility !== 'hidden'; });
    ok('7a while the overlay is pending, nothing is shown', s.state === 'loading' && !vis, { s, vis });
    rel(); await waitOpen(p); const s2 = await st(p);
    ok('7b after release: ready and marked', s2.state === 'ready' && s2.vstate === 'ready' && s2.ov === 'ok', s2);
    await b.close(); });
  // 8. overlay failures withhold the optical views (HTTP, hash, decode); table and thermal stay
  for (const [name, opts, re] of [['http', { http: { 'aerosol-high-60m.png': 500 } }, /HTTP 500/], ['hash', { tamper: { 'aerosol-high-60m.png': 1 } }, /fingerprint/],
    ['decode', { over: { 'aerosol-high-60m.png': Buffer.from('this is not a picture of anything at all') } }, /could not be decoded/]]) {
    await blk('overlay ' + name, async () => { const { b, p } = await page(opts); await p.click('#em-open'); await waitOpen(p);
    const s = await st(p);
    ok(`8a overlay ${name}: optical view withheld`, s.state === 'ready' && s.vstate === 'withheld' && s.ov === 'failed' && re.test(s.ovWhy), s);
    ok(`8b overlay ${name}: no picture shown`, await p.evaluate(() => document.getElementById('em-fig').hidden));
    ok(`8b2 overlay ${name}: no picture legend or aerosol toggle while withheld`, await p.evaluate(() => document.getElementById('em-leg').hidden && document.getElementById('em-leg').offsetParent === null));
    ok(`8c overlay ${name}: message explains`, /withheld: areas USGS rates high-aerosol would appear unmarked/.test(await p.textContent('#em-vs')));
    ok(`8d overlay ${name}: table with caution available`, /Caution|high — high aerosol/.test(await p.textContent('.em-tab')));
    await p.click('.em-vb[data-v="thermal"]'); await waitView(p, 'thermal');
    ok(`8e overlay ${name}: thermal still shown, with its legend`, (await st(p)).vstate === 'ready' && await p.evaluate(() => !document.getElementById('em-leg').hidden && !document.getElementById('em-cbar').hidden));
    await p.click('.em-vb[data-v="nir"]'); await p.waitForFunction(() => window.__sgLandsatState.vstate !== 'loading');
    ok(`8f overlay ${name}: other optical views withheld too`, (await st(p)).vstate === 'withheld');
    await b.close(); }); }
  // 9. reasons underlay failure: view shown, note visible, excluded cells transparent
  await blk('block 3', async () => { const { b, p } = await page({ http: { 'reasons-60m.png': 503 } }); await p.click('#em-open'); await waitOpen(p);
    const s = await st(p); ok('9a reasons failed: view ready', s.state === 'ready' && s.vstate === 'ready' && s.un === 'failed', s);
    ok('9b note says reasons not loaded', /Quality reasons not loaded/.test(await p.textContent('#em-un')));
    const tr = await p.evaluate(() => { const d = document.getElementById('em-cv').getContext('2d').getImageData(0, 0, 826, 1138).data; let n = 0; for (let k = 3; k < d.length; k += 4) if (d[k] === 0) n++; return n; });
    ok('9c excluded cells transparent', tr === SRC.excluded_cells.natural, tr);
    await b.close(); });
  // 10. a view's own failure; places failure fails the panel
  await blk('block 4', async () => { const { b, p } = await page({ http: { 'natural-60m.webp': 500 } }); await p.click('#em-open'); await waitOpen(p);
    const s = await st(p); ok('10a natural failed: message, others available', s.state === 'ready' && s.vstate === 'failed' && /couldn’t be loaded/.test(await p.textContent('#em-vs')), s);
    await p.click('.em-vb[data-v="swir"]'); await waitView(p, 'swir'); ok('10b swir shown', (await st(p)).vstate === 'ready');
    await b.close(); });
  await blk('block 5', async () => { const { b, p } = await page({ tamper: { 'places.json': 1 } }); await p.click('#em-open'); await waitOpen(p);
    const s = await st(p); ok('10c places tampered: panel failed, nothing shown', s.state === 'failed' && await p.evaluate(() => document.getElementById('em-view').hidden && document.getElementById('em-view').innerHTML === ''), s);
    await b.close(); });
  // 11. leaving the page releases everything; a pending module is owned by the loader
  await blk('block 6', async () => { const { b, p } = await page(); await p.click('#em-open'); await waitOpen(p);
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
    const s = await st(p); ok('11a pagehide releases the panel', s.state === 'idle' && await p.evaluate(() => document.getElementById('em-view').hidden && !document.getElementById('em-open').hidden && !document.getElementById('em-open').disabled), s);
    await b.close(); });
  await blk('block 7', async () => { let rel; const hm = new Promise(z => { rel = z; }); const { b, p, log } = await page({ holdModule: hm });
    await p.click('#em-open'); await p.waitForTimeout(300);
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
    rel(); await p.waitForTimeout(800);
    const s = await p.evaluate(() => ({ st: window.__sgLandsatState ? window.__sgLandsatState.state : 'no-module', btn: document.getElementById('em-open').disabled, txt: document.getElementById('em-status').textContent }));
    ok('11b module released after leaving is not opened', s.st !== 'loading' && s.st !== 'ready' && !s.btn && /Stopped when you left/.test(s.txt) && log.a.length === 0, { s, a: log.a });
    await b.close(); });
  // 12. narrow layout: no page-level horizontal overflow
  await blk('block 8', async () => { const { b, p } = await page({ w: 360 }); await p.click('#em-open'); await waitOpen(p);
    const o = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    ok('12 narrow (360 px): no horizontal page overflow', o <= 0, o); await b.close(); })
  console.log(`${BREAK ? 'BREAK ' + BREAK + ': ' : ''}${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e.message); process.exit(3); });
