/* Signals page, section 2 (Spectral fingerprints, three USGS laboratory spectra) — signals-spectral-ui branch preview, 4 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules node phase1/signals-spectral-ui.test.cjs [base-url]
 *   (static server on the repo, default 127.0.0.1:8899; external hosts blocked; Chromium)
 * Expectations are recomputed here from the committed data file (valid runs, values, minima, channel positions), not from the module.
 * Contract under test: assessment rev 2.1 §8.4 (data pin, schema, size before parse, one 15 s deadline incl. a pre-reveal check,
 * generation ownership and cancellation, retry rules, static fallbacks, caps 26,500 / 18,500 / 45,000 B).
 * BREAK=<name> edits the served signals-spectral.js (the loader's integrity is restamped), or for HTML_BREAKS the served loader;
 * the edit must apply (else exit 2) and the suite must fail. Leaving is exercised with synthetic pagehide/pageshow (not real bfcache).
 * r1 (GPT preview review R1, 4 Dec 2026): 8c/8d (band on, leave, reopen; off control) and 13b (band on, drawing failure, Try again)
 * check that each fresh Open starts with the band off and that checkbox, state and drawing agree. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const DIR = 'assets/signals/spectral/', SRC = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + 'SOURCE.json'))), A = SRC.assets.data;
const RAW = fs.readFileSync(path.join(ROOT, DIR + A.file)), D = JSON.parse(RAW);
const JS = fs.readFileSync(path.join(ROOT, 'signals-spectral.js'), 'utf8'), HTML = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const BUDGET = { data: 26500, module: 19000, firstOpen: 45000 };   // module 19,000 B: Chad's accepted cap, 17 Dec 2026 (SIGNALS tiles);   // D7, accepted by Chad 4 Dec 2026 (module figure: preview target)
const BREAKS = {
  'eager-load': [["window.__sgSpectral = Object.freeze({", "setTimeout(() => open(performance.now()), 0); window.__sgSpectral = Object.freeze({"]],
  'no-hash': [["if (buf.byteLength !== PINS.data[1] || await hex(buf) !== PINS.data[2])", "if (false)"]],
  'no-schema': [["    checkData(D);\n", "\n"]],
  'err-on-deleted-allowed': [["if (s[i] !== null) bad(k + ' uncertainty on a deleted channel');", ""]],
  'null-count-unchecked': [["if (nul !== PINS.nulls[j]) bad(k + ' deleted count');", ""]],
  'stale-adopt': [["const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;", "const alive = () => true;"], ["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }", "function retire() { if (S.ctl) { S.ctl = null; } }"]],
  'no-abort': [["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }", "function retire() { S.gen++; if (S.ctl) { S.ctl = null; } }"]],
  'no-cap': [["const buf = await readCapped(r, PINS.data[1]);", "const buf = await r.arrayBuffer();"]],
  'no-prereveal-check': [["    if (left() < 0) throw Object.assign(new Error(LATE), { kind: 'timeout' });\n", "\n"]],
  'retry-after-integrity': [["const again = kind !== 'integrity' && kind !== 'schema';", "const again = true;"]],
  'join-gaps': [["      if (r[i] === null) continue;\n      d += (i > 0 && r[i - 1] !== null ? 'L' : 'M')", "      if (r[i] === null) continue;\n      d += (d ? 'L' : 'M')"]],
  'band-default-on': [["S.D = null; S.band = false; }", "S.D = null; S.band = true; }"]],   // r1: retargeted to the per-open reset (the old initial-value edit is now masked by it)
  'band-state-retained': [["S.D = null; S.band = false; }", "S.D = null; }"], ["  $('sf-band').checked = S.band;\n", ""]],   // r1: restores GPT's R1 defect (state kept across Opens, checkbox built unchecked)
  'band-label-spread': [["Show the error band: USGS standard deviation of the mean; not total uncertainty", "Show the error band: spread of repeat measurements"]],
  'thz-off': [["(299.792458 / w).toFixed(1)", "(299792.458 / w).toFixed(1)"]],
  'partial-panel': [["  retire(); clearView(); S.state = 'failed';", "  retire(); S.state = 'failed';"]],
  'draw-failure-ready': [["    catch (e) { throw Object.assign(new Error('the graph could not be drawn'), { kind: 'draw' }); }", "    catch (e) { /* ignore */ }"]],
  'no-leave-reset': [["  if (S.state === 'idle') return;\n  retire(); clearView();", "  return;\n  retire(); clearView();"]],
  'budget-over': [["(() => {\n'use strict';", "(() => {\n'use strict';\n/*" + 'x'.repeat(5000) + "*/"]],
};
const HTML_BREAKS = {
  'loader-no-pagehide': [["addEventListener('pagehide',()=>{if(!s)return;g++;drop();b.disabled=false;b.textContent=L;st.textContent='Stopped when you left. Nothing was loaded; open it again to load.'})", "addEventListener('pagehide',()=>{})"]],
  'loader-no-gen-check': [["s.onload=()=>{if(k!==g)return;drop();if(!window.__sgSpectral)", "s.onload=()=>{drop();if(!window.__sgSpectral)"], ["addEventListener('pagehide',()=>{if(!s)return;g++;drop();b.disabled=false;b.textContent=L;st.textContent='Stopped when you left. Nothing was loaded; open it again to load.'})", "addEventListener('pagehide',()=>{if(!s)return;g++;clearTimeout(tm);b.disabled=false;b.textContent=L;st.textContent='Stopped when you left. Nothing was loaded; open it again to load.'})"]],
  'static-table-in-module': [['<details class="sg-tablebox" id="sf-features">', '<details class="sg-tablebox" id="sf-features" hidden>']],
};
if (BREAK && !BREAKS[BREAK] && !HTML_BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let jsServed = JS, htmlServed = HTML;
// Edits apply to the LAST occurrence: section 2's loader is the last on the page and repeats code that earlier loaders share.
const apply = (src, edits) => { for (const [a, z] of edits) { const i = src.lastIndexOf(a); if (i < 0) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); }
  src = src.slice(0, i) + z + src.slice(i + a.length); } return src; };
if (BREAK && HTML_BREAKS[BREAK]) { const i = HTML.lastIndexOf(HTML_BREAKS[BREAK][0][0]); if (BREAK.startsWith('loader') && i < HTML.indexOf("s.src='signals-spectral.js")) { console.log('BREAK lands outside the section 2 loader'); process.exit(2); } }
if (BREAK && HTML_BREAKS[BREAK]) { htmlServed = apply(htmlServed, HTML_BREAKS[BREAK]); console.log(`BREAK applied to the page (pattern found): ${BREAK}`); }
else if (BREAK) { jsServed = apply(jsServed, BREAKS[BREAK]); console.log(`BREAK applied (pattern found): ${BREAK}`); }
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };

// ---------- independent expectations from the data file
const W = D.wavelength_um, KEYS = ['kaolinite', 'hematite', 'grass'];
const runs = k => { const r = D[k].reflectance, out = []; let i = 0; while (i < 480) { if (r[i] === null) { i++; continue; } const a = i; while (i < 480 && r[i] !== null) i++; out.push([a, i - 1]); } return out; };
const RUNS = Object.fromEntries(KEYS.map(k => [k, runs(k)])), VALID = Object.fromEntries(KEYS.map(k => [k, D[k].reflectance.filter(x => x !== null).length]));
const minAt = (k, lo, hi) => { let b = -1; for (let i = 0; i < 480; i++) { const v = D[k].reflectance[i]; if (v !== null && W[i] >= lo && W[i] <= hi && (b < 0 || v < D[k].reflectance[b])) b = i; } return b; };
const FEAT = [['kaolinite', 2.12, 2.18], ['kaolinite', 2.19, 2.23], ['kaolinite', 1.38, 1.42], ['hematite', 0.80, 0.95], ['grass', 0.62, 0.70], ['grass', 1.40, 1.50], ['grass', 1.88, 2.00]]
  .map(([k, lo, hi]) => { const i = minAt(k, lo, hi); return [W[i].toFixed(4), D[k].reflectance[i].toFixed(3)]; });
ok('0a pin: data bytes and sha in SOURCE and module', sha256(RAW) === A.sha256 && RAW.length === A.bytes && JS.includes(A.sha256) && JS.includes(`"${A.file}",${A.bytes},`));
ok('0b loader integrity matches the module', HTML.includes(sri(JS)));
ok('0c runs as assessed (kaolinite 3, hematite 1, grass 3) and nulls 10/6/23', RUNS.kaolinite.length === 3 && RUNS.hematite.length === 1 && RUNS.grass.length === 3 && VALID.kaolinite === 470 && VALID.hematite === 474 && VALID.grass === 457, [RUNS, VALID]);
ok('0d data within its cap', RAW.length <= BUDGET.data, RAW.length);

async function page(opts = {}) {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: opts.w || 1200, height: 900 } });
  const log = { mod: 0, a: 0, bytes: {}, failed: [], reqs: 0 }, errs = [];
  p.on('requestfailed', r => log.failed.push([r.url().split('/').pop().split('?')[0], (r.failure() || {}).errorText]));
  p.on('pageerror', e => errs.push(e.message));
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis|usgs\.gov|sciencebase/, r => r.abort());
  let js = opts.js || jsServed; const over = opts.dataOver ? Buffer.from(opts.dataOver) : null;
  if (over && !opts.keepPin) js = js.replace(A.sha256, sha256(over)).replace(`"${A.file}",${A.bytes},`, `"${A.file}",${over.length},`);
  await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: htmlServed.replace(/(s\.src='signals-spectral\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(js)}'`) }));
  await p.route(/signals-spectral\.js(\?|$)/, async r => { log.mod++; log.bytes.mod = Buffer.byteLength(js); if (opts.hold) await opts.hold;
    try { await r.fulfill({ contentType: 'application/javascript', body: js }); } catch (e) { log.modFulfil = String(e.message).slice(0, 80); } });
  await p.route(/assets\/signals\/spectral\//, async r => { log.a++; log.reqs++; const n = log.reqs;
    if (opts.netFailFirst && n === 1) return r.abort('failed');
    if (opts.http && !(opts.httpOnce && n > 1)) return r.fulfill({ status: opts.http, body: 'unavailable' });
    let body = over || RAW; log.bytes.data = body.length;
    if (opts.delay) await new Promise(z => setTimeout(z, opts.delay));
    if (opts.tamper) { body = Buffer.from(body); body[body.length - 20] ^= 1; }
    try { await r.fulfill({ body, contentType: 'application/json' }); } catch (e) { /* aborted */ } });
  if (opts.init) await p.addInitScript(opts.init);
  await p.goto(BASE + '/signals.html?design=full'); await p.waitForTimeout(300);
  return { b, p, log, errs };
}
const settle = p => p.waitForFunction(() => window.__sgSpectralState && ['ready', 'failed'].includes(window.__sgSpectralState.state), null, { timeout: 30000 });
const St = p => p.evaluate(() => { const s = window.__sgSpectralState; return { state: s.state, why: s.why, kind: s.kind, gen: s.gen, sel: s.sel, band: s.band }; });
const ui = p => p.evaluate(() => ({ btnHidden: document.getElementById('sf-open').hidden, btnText: document.getElementById('sf-open').textContent, btnDis: document.getElementById('sf-open').disabled,
  status: document.getElementById('sf-status').textContent, viewEmpty: document.getElementById('sf-view').hidden && document.getElementById('sf-view').innerHTML === '',
  staticOk: ['sf-disclaimer', 'sf-samples', 'sf-features'].every(id => { const e = document.getElementById(id); return e && !e.hidden && e.textContent.trim().length > 100; }) && document.querySelectorAll('#sf-ftable tbody tr').length === 7 }));
const readAt = async (p, i) => { await p.focus('#sf-svg'); await p.keyboard.press('Home'); for (let k = 0; k < Math.floor(i / 10); k++) await p.keyboard.press('PageUp'); for (let k = 0; k < i % 10; k++) await p.keyboard.press('ArrowRight'); return p.textContent('#sf-read'); };
const leave = p => p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
const bandUi = p => p.evaluate(() => ({ state: window.__sgSpectralState.state, band: window.__sgSpectralState.band, box: document.getElementById('sf-band') ? document.getElementById('sf-band').checked : null, polys: document.querySelectorAll('.sf-band').length }));

(async () => {
  // 1. before open; static content; open; requests; budgets
  { const { b, p, log, errs } = await page(); try {
    ok('1a catalogue entry 2 live and linked', /<li class="live"><span class="sg-n">2\.<\/span> <a href="#spectral">Spectral fingerprints: identifying materials through their interaction with light<\/a>/.test(HTML));
    await p.waitForTimeout(600); ok('1b nothing fetched before Open', log.mod === 0 && log.a === 0, log);
    const u0 = await ui(p); ok('1c static disclaimer, samples and seven-row feature table present before any load', u0.staticOk, u0);
    const ft = await p.$$eval('#sf-ftable tbody tr', rs => rs.map(r => [r.children[3].textContent, r.children[4].textContent]));
    ok('1d static feature table equals the minima recomputed from the data file', JSON.stringify(ft) === JSON.stringify(FEAT), [ft, FEAT]);
    await p.click('#sf-open'); await settle(p); const s = await St(p);
    ok('1e ready, one generation for one Open', s.state === 'ready' && s.gen === 1, s);
    ok('1f exactly module + 1 asset on Open', log.mod === 1 && log.a === 1, log);
    const first = log.bytes.mod + log.bytes.data;
    ok(`1g module within ${BUDGET.module} B (accepted cap)`, log.bytes.mod <= BUDGET.module, log.bytes.mod);
    ok('1h first open within 45,000 B', first <= BUDGET.firstOpen, first);
    console.log('measured: module', log.bytes.mod, 'data', log.bytes.data, 'first open', first);
    const u1 = await ui(p); ok('1i open button hidden, static text intact', u1.btnHidden && u1.staticOk, u1);
    // 2. wording
    const txt = (await p.textContent('#spectral')).replace(/\s+/g, ' '), txt0 = txt;
    ok('2 wording: disclaimer lead-in "Reference only:" (C1)', /^Reference only: these are laboratory reference spectra/.test((await p.textContent('#sf-disclaimer')).trim()) && !/What this is not: laboratory/.test(txt0), (await p.textContent('#sf-disclaimer')).slice(0, 60));
    for (const [name, re] of [['not a place', /Not live, not a place/], ['identifies nothing', /nothing on this page identifies a material in a satellite image, including the Cape Town views in section 1/],
      ['band label', /Show the error band: USGS standard deviation of the mean; not total uncertainty/], ['not total uncertainty explained', /It is not total uncertainty: calibration, viewing geometry, sample variability and wavelength accuracy are not in it/],
      ['superseded 2003', /2003 description \(superseded in Version 7\)/], ['purity is spectral', /a spectral rating, not a chemical-purity guarantee/], ['grass geometry unknown', /how the grass was presented to the instrument is not stated/],
      ['reflectance factor', /Reflectance factor \(dimensionless\)/], ['gaps', /gaps are channels USGS deleted/], ['band average', /A satellite band records an average over its whole band, not the value at one wavelength/],
      ['not a detection', /does not show that a material occurs anywhere on Earth or Mars/], ['credit', /U\.S\. Geological Survey, USGS Spectral Library Version 7 Data/], ['public domain', /public domain/], ['no endorsement', /no USGS endorsement implied/]])
      ok('2 wording: ' + name, re.test(txt), name);
    ok('2 wording: no "spread of repeat measurements"', !/spread of repeat/.test(txt));
    // 3. readouts from the stored values
    const r0 = await p.textContent('#sf-read'), i0 = s.sel;
    ok('3a default channel is 2.2050 µm (kaolinite long OH member)', W[i0] === 2.205 && r0.includes('2.2050 µm (136.0 THz)') && r0.includes(`Kaolinite CM9: ${D.kaolinite.reflectance[i0].toFixed(3)}`), r0);
    for (const i of [0, 7, 120, 300, 479]) { const r = await readAt(p, i);
      const exp = KEYS.map(k => D[k].reflectance[i] === null ? 'deleted by USGS' : D[k].reflectance[i].toFixed(3));
      ok(`3b channel ${i + 1} (${W[i]} µm) readout`, r.includes(`Channel ${i + 1} of 480, ${W[i].toFixed(4)} µm (${(299.792458 / W[i]).toFixed(1)} THz)`) && exp.every(e => r.includes(e)), [r, exp]); }
    const kGap = RUNS.kaolinite[1][1] + 2;   // inside kaolinite's 0.835–0.843 µm gap
    const rg = await readAt(p, kGap); ok('3c a deleted kaolinite channel reads as deleted, others valued', /Kaolinite CM9: deleted by USGS \(no measurement\)/.test(rg) && rg.includes(`Hematite GDS27: ${D.hematite.reflectance[kGap].toFixed(3)}`), rg);
    const hFirst = RUNS.hematite[0][0]; const rh = await readAt(p, hFirst); ok('3d hematite’s first valid channel (0.2481 µm) is reachable', W[hFirst] === 0.2481 && rh.includes(`Hematite GDS27: ${D.hematite.reflectance[hFirst].toFixed(3)}`), rh);
    await p.focus('#sf-svg'); await p.keyboard.press('End'); await p.keyboard.press('PageDown'); await p.keyboard.press('ArrowLeft'); ok('3e keys: End, Page Down, left', (await St(p)).sel === 479 - 10 - 1);
    // 4. drawing: one subpath per valid run, one dot per valid channel, x from the real wavelength, gaps never joined
    const P = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('#sf-svg path')].map(e => [e.getAttribute('class') + ':' + e.dataset.k, e.getAttribute('d')])));
    for (const k of KEYS) { const d = P['sf-line:' + k] || '', dots = P['sf-dots:' + k] || '';
      ok(`4a ${k}: ${RUNS[k].length} line pieces (one per valid run)`, (d.match(/M/g) || []).length === RUNS[k].length, (d.match(/M/g) || []).length);
      ok(`4b ${k}: ${VALID[k]} channel points`, (dots.match(/M/g) || []).length === VALID[k], (dots.match(/M/g) || []).length); }
    const g = await p.evaluate(() => { const v = document.getElementById('sf-svg').viewBox.baseVal; return { w: v.width, h: v.height }; });
    const firstK = P['sf-line:kaolinite'].match(/^M([\d.]+) ([\d.]+)/), L = 46, pw = g.w - 46 - 12, ph = g.h - 12 - 34;
    ok('4c first kaolinite point at its real wavelength and value', Math.abs(+firstK[1] - (L + (W[RUNS.kaolinite[0][0]] - 0.25) / 2.75 * pw)) < 0.11 && Math.abs(+firstK[2] - (12 + (1 - D.kaolinite.reflectance[RUNS.kaolinite[0][0]]) * ph)) < 0.11, [firstK, g]);
    // 5. error band
    ok('5a error band off by default, no band drawn', !(await St(p)).band && (await p.$$('.sf-band')).length === 0);
    await p.check('#sf-band'); const nb = (await p.$$('.sf-band')).length, expB = KEYS.reduce((a, k) => a + RUNS[k].filter(([x, y]) => y > x).length, 0);
    ok('5b switched on: one band per valid run of two or more channels', nb === expB, [nb, expB]);
    await p.uncheck('#sf-band'); ok('5c switched off again', (await p.$$('.sf-band')).length === 0);
    // 6. pointer selects the nearest channel
    const bx = await p.locator('#sf-svg').boundingBox(); const target = 0.871, x = L + (target - 0.25) / 2.75 * pw;
    await p.mouse.click(bx.x + x / g.w * bx.width, bx.y + bx.height / 2); const sp = (await St(p)).sel;
    ok('6 pointer selects the channel nearest 0.871 µm', Math.abs(W[sp] - target) < 0.003, [sp, W[sp]]);
    ok('7 no page errors', errs.length === 0, errs);
    // 8. leave after ready: release everything, Open works again
    await leave(p); const u2 = await ui(p), s2 = await St(p);
    ok('8a pagehide releases the panel; static text intact', s2.state === 'idle' && u2.viewEmpty && !u2.btnHidden && !u2.btnDis && /Released when you left/.test(u2.status) && u2.staticOk, [s2, u2]);
    await p.click('#sf-open'); await settle(p); ok('8b open again works', (await St(p)).state === 'ready' && log.a === 2, log);
    // r1 (R1): off control, then band on, leave, reopen
    const c0 = await bandUi(p); ok('8c control: band off after an Open with it off (state, checkbox, drawing agree)', c0.state === 'ready' && !c0.band && c0.box === false && c0.polys === 0, c0);
    await p.check('#sf-band'); const c1 = await bandUi(p); ok('8d band on within an Open: state, checkbox and polygons agree', c1.band && c1.box === true && c1.polys > 0, c1);
    await leave(p); await p.click('#sf-open'); await settle(p); const c2 = await bandUi(p);
    ok('8e band on, leave, reopen: starts off again (state false, checkbox unchecked, no polygons)', c2.state === 'ready' && !c2.band && c2.box === false && c2.polys === 0, c2);
    await p.check('#sf-band'); await p.uncheck('#sf-band'); const c3 = await bandUi(p); ok('8f toggling after reopen still works', !c3.band && c3.box === false && c3.polys === 0, c3);
  } catch (e) { ok('1-8 block completed', false, String(e.message).slice(0, 200)); }
  await b.close(); }

  // 9. integrity failures: nothing drawn, no retry button, static text stays
  { const { b, p } = await page({ tamper: true }); await p.click('#sf-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('9a tampered file: integrity failure, nothing drawn', s.state === 'failed' && s.kind === 'integrity' && /fingerprint/.test(s.why) && u.viewEmpty, s);
    ok('9b no retry offered after an integrity failure; static text stays', u.btnHidden && /no retry/.test(u.status) && u.staticOk, u); await b.close(); }
  { const big = Buffer.concat([RAW, Buffer.alloc(64, 32)]); const { b, p } = await page({ dataOver: big, keepPin: true }); await p.click('#sf-open'); await settle(p); const s = await St(p);
    ok('9c a body longer than the pinned length is not read to the end', s.state === 'failed' && s.kind === 'integrity' && /larger than expected/.test(s.why), s); await b.close(); }
  // 10. schema failures (re-pinned so only the schema check can catch them), no retry
  const mut = f => { const x = JSON.parse(RAW); f(x); return JSON.stringify(x); };
  const kDel = D.kaolinite.reflectance.indexOf(null);
  for (const [name, data] of [
    ['uncertainty on a deleted channel', mut(x => { x.kaolinite.stdmean[kDel] = 0; })],
    ['deleted count differs', mut(x => { x.grass.reflectance[200] = null; x.grass.stdmean[200] = null; })],
    ['479-element array', mut(x => { x.hematite.reflectance.pop(); })],
    ['wavelengths not increasing', mut(x => { const t = x.wavelength_um[100]; x.wavelength_um[100] = x.wavelength_um[101]; x.wavelength_um[101] = t; })],
    ['wrong sample id', mut(x => { x.grass.id = 'grass-gds92'; })],
    ['wrong quantity', mut(x => { x.kaolinite.quantity = 'RREF'; })],
    ['reflectance out of range', mut(x => { x.hematite.reflectance[300] = 2; })],
    ['extra key', mut(x => { x.extra = 1; })]]) {
    const { b, p } = await page({ dataOver: data }); await p.click('#sf-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok(`10 schema: ${name} fails, nothing drawn, no retry`, s.state === 'failed' && s.kind === 'schema' && u.viewEmpty && u.btnHidden && u.staticOk, [s, u.btnHidden]); await b.close(); }
  // 11. network/HTTP failure: Try again offered and works; no automatic retry
  { const { b, p, log } = await page({ http: 503, httpOnce: true }); await p.click('#sf-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('11a HTTP 503: failed, one request, Try again offered', s.state === 'failed' && s.kind === 'network' && log.reqs === 1 && !u.btnHidden && u.btnText === 'Try again' && u.staticOk, [s, u, log.reqs]);
    await p.click('#sf-open'); await settle(p); ok('11b Try again loads', (await St(p)).state === 'ready' && log.reqs === 2); await b.close(); }
  // 12. the deadline: a slow file times out; a late finish past 15 s is caught by the pre-reveal check
  { const { b, p } = await page({ delay: 16500 }); await p.click('#sf-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('12a 15 s deadline: timeout, Try again offered, nothing drawn', s.state === 'failed' && s.kind === 'timeout' && /15 seconds/.test(s.why) && !u.btnHidden && u.viewEmpty, [s, u]); await b.close(); }
  { const init = `(() => { const pn = performance.now.bind(performance); let off = 0; window.__skew = () => { off = 16000; };
      const d = crypto.subtle.digest.bind(crypto.subtle); crypto.subtle.digest = async (...a) => { const r = await d(...a); if (a[1] && a[1].byteLength > 20000) off = 16000; return r; };
      performance.now = () => pn() + off; })();`;
    const { b, p } = await page({ init }); await p.click('#sf-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('12b clock past 15 s after hashing: the pre-reveal check refuses to show it', s.state === 'failed' && s.kind === 'timeout' && u.viewEmpty, [s, u]); await b.close(); }
  // 13. drawing failure: graph withdrawn, never ready, static text stays, Try again offered
  { const init = "(() => { const o = Element.prototype.setAttribute; Element.prototype.setAttribute = function (k, v) { if (k === 'viewBox' && this.id === 'sf-svg') throw new Error('x'); return o.call(this, k, v); }; })();";
    const { b, p } = await page({ init }); await p.click('#sf-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('13 drawing failure: failed (draw), graph withdrawn, static text stays, Try again', s.state === 'failed' && s.kind === 'draw' && u.viewEmpty && /Drawing failed/.test(u.status) && u.staticOk && !u.btnHidden, [s, u]); await b.close(); }
  // 13b (r1, R1): band on, then a drawing failure on redraw, then Try again: starts with the band off, everything consistent
  { const init = "(() => { const o = Element.prototype.setAttribute; Element.prototype.setAttribute = function (k, v) { if (k === 'viewBox' && this.id === 'sf-svg' && window.__breakDraw) throw new Error('x'); return o.call(this, k, v); }; })();";
    const { b, p } = await page({ init }); await p.click('#sf-open'); await settle(p); await p.check('#sf-band');
    const c1 = await bandUi(p); await p.evaluate(() => { window.__breakDraw = true; }); await p.setViewportSize({ width: 1000, height: 900 }); await p.waitForTimeout(800);
    const s1 = await St(p); await p.evaluate(() => { window.__breakDraw = false; });
    ok('13b-1 band was on, then a redraw failed (draw)', c1.band && c1.polys > 0 && s1.state === 'failed' && s1.kind === 'draw', [c1, s1]);
    await p.click('#sf-open'); await settle(p); const c2 = await bandUi(p);
    ok('13b-2 Try again after the drawing failure: band off (state false, checkbox unchecked, no polygons)', c2.state === 'ready' && !c2.band && c2.box === false && c2.polys === 0, c2); await b.close(); }
  // 14. leave while the data is loading: aborted, never adopted
  { const { b, p, log } = await page({ delay: 1500 }); await p.click('#sf-open'); await p.waitForTimeout(300); await leave(p); await p.waitForTimeout(2500); const s = await St(p), u = await ui(p);
    ok('14a not adopted after leaving', s.state === 'idle' && u.viewEmpty && !u.btnHidden, [s, u]);
    ok('14b in-flight request aborted', log.failed.some(([f, e]) => f === A.file && /ABORTED/.test(e || '')), log.failed); await b.close(); }
  // 15. leave while the module itself is pending; release before / after return; then a fresh Open works
  for (const when of ['before-return', 'after-return']) {
    let release; const hold = new Promise(z => { release = z; });
    const { b, p, log, errs } = await page({ hold }); try {
      await p.click('#sf-open'); await p.waitForTimeout(300);
      ok(`15a ${when}: module requested, pending`, log.mod === 1 && log.a === 0 && await p.evaluate(() => !window.__sgSpectral), log);
      await leave(p); const u0 = await ui(p);
      ok(`15b ${when}: leaving retires the pending open`, !u0.btnDis && !u0.btnHidden && /^Show the spectra/.test(u0.btnText) && /Stopped when you left/.test(u0.status) && u0.viewEmpty, u0);
      if (when === 'before-return') { release(); await p.waitForTimeout(1500); await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))); }
      else { await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))); release(); }
      await p.waitForTimeout(2000); const u1 = await ui(p), st = await p.evaluate(() => window.__sgSpectralState ? window.__sgSpectralState.state : 'no module');
      ok(`15c ${when}: the late module neither fetches data nor shows the panel`, log.a === 0 && u1.viewEmpty && st !== 'ready' && st !== 'loading', [u1, st, log.a]);
      await p.click('#sf-open'); await settle(p); ok(`15d ${when}: a fresh Open works`, (await St(p)).state === 'ready' && log.a === 1);
      ok(`15e ${when}: no page errors`, errs.length === 0, errs);
    } catch (e) { ok(`15 ${when} block completed`, false, String(e.message).slice(0, 200)); }
    await b.close(); }
  // 16. narrow screen
  { const { b, p } = await page({ w: 390 }); await p.click('#sf-open'); await settle(p);
    ok('16 no horizontal page overflow at 390 px', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await b.close(); }

  console.log(`signals-spectral-ui: ${pass} passed, ${fail} failed${BREAK ? ' (BREAK ' + BREAK + ')' : ''}`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e && e.stack || e); process.exit(1); });
