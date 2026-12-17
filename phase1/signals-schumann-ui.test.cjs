/* Signals page, section 8 (Schumann resonances, Nagycenk peak frequencies 10–20 Feb 2023) — signals-schumann-ui branch preview, 4 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules node phase1/signals-schumann-ui.test.cjs [base-url]
 *   (static server on the repo, default 127.0.0.1:8899; external hosts blocked; Chromium)
 * Expectations are recomputed here from the committed data file (valid runs, values, min/max/mean, labels), not from the module.
 * Contract under test: assessment rev 2.1 §8 (data pin, schema incl. pinned missing labels and ranges, size before parse, one 15 s
 * deadline incl. a pre-reveal check, generation ownership and cancellation, retry rules, static fallbacks, wording from R1/R2,
 * caps D9: data 11,000 / module 16,000 (estimate) / first open 27,000 B).
 * BREAK=<name> edits the served signals-schumann.js (the loader's integrity is restamped), or for HTML_BREAKS the served page (loader
 * edits are applied inside section 8's loader only); the edit must apply (else exit 2) and the suite must fail.
 * Leaving is exercised with synthetic pagehide/pageshow (not real bfcache).
 * Test-debt repair R2 (9 Dec 2026): check 12 holds the page's ResizeObserver for the first-draw case and records every status/view
 *   change from before Open, so a brief ready commit is rejected and a later redraw cannot mask it; 12c tests the redraw route
 *   (break redraw-failure-ignored); 12d repeats the first Open with the redraw not held.
 * F1 signals-polish (8 Dec 2026): 15b–15f measure the axis caption's rendered box against the chart at six widths, with the fallback
 *   monospace and with the real IBM Plex Mono face (@fontsource/ibm-plex-mono under /home/claude/spike/node_modules); break caption-clips. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const DIR = 'assets/signals/schumann/', SRC = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + 'SOURCE.json'))), A = SRC.assets.data;
const RAW = fs.readFileSync(path.join(ROOT, DIR + A.file)), D = JSON.parse(RAW);
const JS = fs.readFileSync(path.join(ROOT, 'signals-schumann.js'), 'utf8'), HTML = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const BUDGET = { data: 11000, module: 16000, firstOpen: 27000 };   // D9, accepted by Chad 4 Dec 2026 (module figure: estimate / preview target)
const LOADER_AT = "<script>(()=>{const b=document.getElementById('sr-open')";
const BREAKS = {
  'eager-load': [["window.__sgSchumann = Object.freeze({", "setTimeout(() => open(performance.now()), 0); window.__sgSchumann = Object.freeze({"]],
  'no-hash': [["if (buf.byteLength !== PINS.data[1] || await hex(buf) !== PINS.data[2])", "if (false)"]],
  'no-schema': [["    checkData(D);\n", "\n"]],
  'gaps-unchecked': [["    if (JSON.stringify(nul) !== JSON.stringify(PINS.nulls)) bad(k + ' missing labels');\n", "\n"]],
  'range-unchecked': [["      if (!fin(a[i]) || a[i] < lo || a[i] > hi) bad(k + ' value outside ' + lo + '–' + hi + ' Hz');\n", "\n"]],
  'basis-unchecked': [["D.time_label_basis !== BASIS || ", ""]],
  'stale-adopt': [["const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;", "const alive = () => true;"], ["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }", "function retire() { if (S.ctl) { S.ctl = null; } }"]],
  'no-abort': [["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }", "function retire() { S.gen++; if (S.ctl) { S.ctl = null; } }"]],
  'no-cap': [["const buf = await readCapped(r, PINS.data[1]);", "const buf = await r.arrayBuffer();"]],
  'no-prereveal-check': [["    if (left() < 0) throw Object.assign(new Error(LATE), { kind: 'timeout' });\n", "\n"]],
  'retry-after-integrity': [["const again = kind !== 'integrity' && kind !== 'schema';", "const again = true;"]],
  'join-gaps': [["      d += (i > 0 && a[i - 1] !== null ? 'L' : 'M')", "      d += (d ? 'L' : 'M')"]],
  'precision-3dp': [["`${name}: ${v.toFixed(dp)} Hz`", "`${name}: ${v.toFixed(3)} Hz`"]],
  'label-shifted-15min': [["m = (i % PER_DAY) * 30;", "m = (i % PER_DAY) * 30 + 15;"]],
  'caption-start-hour': [["The averaging interval’s position relative to each label is not documented. Each mode", "Each value covers the half hour starting at its label. Each mode"]],
  'partial-panel': [["  retire(); clearView(); S.state = 'failed';", "  retire(); S.state = 'failed';"]],
  'draw-failure-ready': [["    catch (e) { throw Object.assign(new Error('the chart could not be drawn'), { kind: 'draw' }); }", "    catch (e) { /* ignore */ }"]],
  'redraw-failure-ignored': [["if (S.D) { try { draw(); } catch (e) { fail(S.gen, 'the chart could not be drawn', 'draw'); } }", "if (S.D) { try { draw(); } catch (e) { /* ignore */ } }"]],   // R2: the ResizeObserver route on its own (12c)
  'no-leave-reset': [["  if (S.state === 'idle') return;\n  retire(); clearView();", "  return;\n  retire(); clearView();"]],
  'caption-clips': [["two = w < CAP_W,", "two = false,"]],   // F1b (R12): the pre-fix single-line caption at every width
  'caption-below-edge': [['y="${g.h - 4}" text-anchor="middle">', 'y="${g.h - 2}" text-anchor="middle">'], ['y="${g.h - 4}">${CAP[1]}', 'y="${g.h - 2}">${CAP[1]}']],   // F1b: the pre-fix 2 px baseline
  'budget-over': [["(() => {\n'use strict';", "(() => {\n'use strict';\n/*" + 'x'.repeat(3000) + "*/"]],
};
const HTML_BREAKS = {   // [pattern, replacement, inLoader]
  'loader-no-pagehide': [["addEventListener('pagehide',()=>{if(!s)return;g++;drop();b.disabled=false;b.textContent=L;st.textContent='Stopped when you left. Nothing was loaded; open it again to load.'})", "addEventListener('pagehide',()=>{})", true]],
  'loader-no-gen-check': [["s.onload=()=>{if(k!==g)return;drop();if(!window.__sgSchumann)", "s.onload=()=>{drop();if(!window.__sgSchumann)", true], ["addEventListener('pagehide',()=>{if(!s)return;g++;drop();", "addEventListener('pagehide',()=>{if(!s)return;g++;clearTimeout(tm);", true]],
  'static-table-hidden': [['<details class="sg-tablebox" id="sr-summary" open>', '<details class="sg-tablebox" id="sr-summary" open hidden>', false]],
  'wording-sole-cause': [["lightning excites the Earth–ionosphere cavity. The peak frequencies estimated at this station depend on the lightning-source distribution and on conditions in the cavity.", "shifts in these frequencies follow where and when thunderstorms are active worldwide.", false]],
  'diagram-wavelength': [['<text x="172" y="44" text-anchor="middle">schematic path</text>', '<text x="172" y="44" text-anchor="middle">first mode: one wavelength</text>', false]],
  'sd-as-error-bars': [["They are not error bars for these 30-minute values and are not drawn on the chart.", "They are the error bars for each value.", false]],
};
if (BREAK && !BREAKS[BREAK] && !HTML_BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let jsServed = JS, htmlServed = HTML;
const apply = (src, edits) => { for (const [a, z] of edits) { const i = src.lastIndexOf(a); if (i < 0) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); }
  src = src.slice(0, i) + z + src.slice(i + a.length); } return src; };
const applyHtml = (src, edits) => { for (const [a, z, inLoader] of edits) {
    const from = inLoader ? src.indexOf(LOADER_AT) : 0, to = inLoader ? src.indexOf('</script>', from) : src.length, i = src.indexOf(a, from);
    if (from < 0 || i < 0 || i > to || (!inLoader && src.indexOf(a, i + 1) >= 0)) { console.log(`BREAK ${BREAK} did not apply (or not uniquely / outside section 8's loader): ${a.slice(0, 70)}`); process.exit(2); }
    src = src.slice(0, i) + z + src.slice(i + a.length); } return src; };
if (BREAK && HTML_BREAKS[BREAK]) { htmlServed = applyHtml(htmlServed, HTML_BREAKS[BREAK]); console.log(`BREAK applied to the page (pattern found): ${BREAK}`); }
else if (BREAK) { jsServed = apply(jsServed, BREAKS[BREAK]); console.log(`BREAK applied (pattern found): ${BREAK}`); }
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };

// ---------- independent expectations from the data file
const N = 528, K = ['f1', 'f2', 'f3'], DP = { f1: 3, f2: 2, f3: 2 }, AX = { f1: [7.70, 8.10], f2: [13.75, 14.50], f3: [19.30, 20.10] };
const runs = k => { const a = D.modes[k], out = []; let i = 0; while (i < N) { if (a[i] === null) { i++; continue; } const s = i; while (i < N && a[i] !== null) i++; out.push([s, i - 1]); } return out; };
const RUNS = Object.fromEntries(K.map(k => [k, runs(k)])), VAL = Object.fromEntries(K.map(k => [k, D.modes[k].filter(x => x !== null)]));
const lab = i => { const d = 10 + Math.floor(i / 48), m = (i % 48) * 30; return `${d} Feb 2023, ${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')} UT`; };
const SUMMARY = K.map(k => { const v = VAL[k], mean = v.reduce((a, b) => a + b, 0) / v.length;
  return [Math.min(...v).toFixed(DP[k]) + ' Hz', Math.max(...v).toFixed(DP[k]) + ' Hz', mean.toFixed(3) + ' Hz']; });
ok('0a pin: data bytes and sha in SOURCE and module', sha256(RAW) === A.sha256 && RAW.length === A.bytes && JS.includes(A.sha256) && JS.includes(`"${A.file}",${A.bytes},`));
ok('0b loader integrity matches the module', HTML.includes(sri(JS)));
ok('0c data: three valid runs per mode (0–468, 471–474, 476–527), 525 values each', K.every(k => JSON.stringify(RUNS[k]) === '[[0,468],[471,474],[476,527]]' && VAL[k].length === 525), RUNS);
ok('0d data within its cap', RAW.length <= BUDGET.data, RAW.length);
ok('0e section 8 loader comes before section 2’s (so section 2’s last-occurrence loader breaks stay in section 2)', HTML.indexOf(LOADER_AT) > 0 && HTML.indexOf(LOADER_AT) < HTML.indexOf("s.src='signals-spectral.js"));

const PLEX = () => ['400', '500'].map(w => `@font-face{font-family:"IBM Plex Mono";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`/home/claude/spike/node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-${w}-normal.woff2`).toString('base64')}) format("woff2")}`).join('');
async function page(opts = {}) {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: opts.w || 1200, height: 900 } });
  const log = { mod: 0, a: 0, bytes: {}, failed: [], reqs: 0 }, errs = [];
  p.on('requestfailed', r => log.failed.push([r.url().split('/').pop().split('?')[0], (r.failure() || {}).errorText]));
  p.on('pageerror', e => errs.push(e.message));
  await p.route(/fonts\.googleapis/, r => opts.fonts === 'real' ? r.fulfill({ contentType: 'text/css', body: PLEX() }) : r.abort());
  await p.route(/fonts\.gstatic|workers\.dev|storage\.googleapis|zenodo\.org/, r => r.abort());
  let js = opts.js || jsServed; const over = opts.dataOver ? Buffer.from(opts.dataOver) : null;
  if (over && !opts.keepPin) js = js.replace(A.sha256, sha256(over)).replace(`"${A.file}",${A.bytes},`, `"${A.file}",${over.length},`);
  await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: htmlServed.replace(/(s\.src='signals-schumann\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(js)}'`) }));
  await p.route(/signals-schumann\.js(\?|$)/, async r => { log.mod++; log.bytes.mod = Buffer.byteLength(js); if (opts.hold) await opts.hold;
    try { await r.fulfill({ contentType: 'application/javascript', body: js }); } catch (e) { log.modFulfil = String(e.message).slice(0, 80); } });
  await p.route(/assets\/signals\/schumann\//, async r => { log.a++; log.reqs++; const n = log.reqs;
    if (opts.http && !(opts.httpOnce && n > 1)) return r.fulfill({ status: opts.http, body: 'unavailable' });
    let body = over || RAW; log.bytes.data = body.length;
    if (opts.delay) await new Promise(z => setTimeout(z, opts.delay));
    if (opts.tamper) { body = Buffer.from(body); body[body.length - 20] ^= 1; }
    try { await r.fulfill({ body, contentType: 'application/json' }); } catch (e) { /* aborted */ } });
  if (opts.init) await p.addInitScript(opts.init);
  await p.goto(BASE + '/signals.html?design=full'); await p.waitForTimeout(300);
  return { b, p, log, errs };
}
const settle = p => p.waitForFunction(() => window.__sgSchumannState && ['ready', 'failed'].includes(window.__sgSchumannState.state), null, { timeout: 30000 });
const St = p => p.evaluate(() => { const s = window.__sgSchumannState; return { state: s.state, why: s.why, kind: s.kind, gen: s.gen, sel: s.sel }; });
const ui = p => p.evaluate(() => ({ btnHidden: document.getElementById('sr-open').hidden, btnText: document.getElementById('sr-open').textContent, btnDis: document.getElementById('sr-open').disabled,
  status: document.getElementById('sr-status').textContent, viewEmpty: document.getElementById('sr-view').hidden && document.getElementById('sr-view').innerHTML === '',
  staticOk: ['sr-explain', 'sr-figure', 'sr-summary', 'sr-gaps', 'sr-sd'].every(id => { const e = document.getElementById(id); return e && !e.hidden && e.getClientRects().length > 0 && e.textContent.trim().length > 60; }) && document.querySelectorAll('#sr-table tbody tr').length === 3 }));
const readAt = async (p, i) => { await p.focus('#sr-svg'); await p.keyboard.press('Home'); for (let k = 0; k < Math.floor(i / 48); k++) await p.keyboard.press('PageUp'); for (let k = 0; k < i % 48; k++) await p.keyboard.press('ArrowRight'); return p.textContent('#sr-read'); };
const leave = p => p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));

(async () => {
  // 1. before open; static content; open; requests; budgets
  { const { b, p, log, errs } = await page(); try {
    ok('1a catalogue entry 8 live and linked', /<li class="live"><span class="sg-n">8\.<\/span> <a href="#schumann">Schumann resonances: a genuine phenomenon we can explain properly<\/a>/.test(HTML));
    await p.waitForTimeout(600); ok('1b nothing fetched before Open', log.mod === 0 && log.a === 0, log);
    const u0 = await ui(p); ok('1c static explanation, diagram, three-row table, gap list and uncertainty note present before any load', u0.staticOk, u0);
    const tb = await p.$$eval('#sr-table tbody tr', rs => rs.map(r => [r.children[2].textContent, r.children[3].textContent, r.children[4].textContent]));
    ok('1d static table equals min/max/mean recomputed from the data file', JSON.stringify(tb) === JSON.stringify(SUMMARY), [tb, SUMMARY]);
    ok('1e static gap list names 19 Feb 18:30, 19:00, 21:30 (the data file’s missing labels)', K.every(k => [469, 470, 475].every(i => D.modes[k][i] === null)) && /19 February 2023, 18:30, 19:00 and 21:30 UT/.test(await p.textContent('#sr-gaps')) && [469, 470, 475].map(lab).join() === '19 Feb 2023, 18:30 UT,19 Feb 2023, 19:00 UT,19 Feb 2023, 21:30 UT');
    await p.click('#sr-open'); await settle(p); const s = await St(p);
    ok('1f ready, one generation for one Open', s.state === 'ready' && s.gen === 1, s);
    ok('1g exactly module + 1 asset on Open', log.mod === 1 && log.a === 1, log);
    const first = log.bytes.mod + log.bytes.data;
    ok('1h module within the 16,000 B target', log.bytes.mod <= BUDGET.module, log.bytes.mod);
    ok('1i first open within 27,000 B', first <= BUDGET.firstOpen, first);
    console.log('measured: module', log.bytes.mod, 'data', log.bytes.data, 'first open', first);
    const u1 = await ui(p); ok('1j open button hidden, static text intact', u1.btnHidden && u1.staticOk, u1);
    ok('1k no audio or video element', await p.evaluate(() => document.querySelectorAll('#schumann audio,#schumann video').length === 0));
    // 2. wording (R1, R2 and the required lines)
    const txt = (await p.textContent('#schumann')).replace(/\s+/g, ' ');
    for (const [name, re] of [['R1 caption', /Thirty-minute mean peak-frequency values, plotted at the source’s UT labels\. The averaging interval’s position relative to each label is not documented\./],
      ['R1 nothing shifted', /averaging interval’s position relative to each label is not documented, so nothing is shifted/],
      ['R1 hourly SDs qualified, not error bars', /standard deviations of hourly frequency averages under locally undisturbed conditions .*They are not error bars for these 30-minute values and are not drawn on the chart/],
      ['R1 resolution is not uncertainty', /is the resolution of the numbers in the file, not their uncertainty/],
      ['R1 computed means labelled', /calculated by Mother Earth from the 525 supplied values per mode \(not added source precision\)/],
      ['R2 qualified cause', /lightning excites the Earth–ionosphere cavity\. The peak frequencies estimated at this station depend on the lightning-source distribution and on conditions in the cavity\./],
      ['R2 diagram caption', /Illustrative diagram, not to scale and not data: .*It does not show a wavelength or the shape of any resonance mode\./],
      ['not loudness', /Peak frequency is not loudness/], ['missing records', /Missing half hours are missing records at this station, not a pause in the resonances/],
      ['not a health signal', /not evidence of effects on health, mood or consciousness/], ['one station', /not a global map/], ['not live', /Not live/],
      ['not a spectrogram', /not the electric-field waveform, not a spectrum and not a spectrogram/], ['amplitude a.u.', /amplitudes, in arbitrary units with no documented calibration, so they are not shown/],
      ['credit', /Sátori, G\., Bozóki, T\., Prácser, E\. \(2024\), Modeled and measured SR frequency data \(Ez, NCK, Hungary\), version 2\.0, Zenodo, doi:10\.5281\/zenodo\.13220677, licence CC BY 4\.0/],
      ['changes indicated', /Values reformatted by Mother Earth \(text to JSON\); numbers unchanged/]])
      ok('2 wording: ' + name, re.test(txt), name);
    for (const [name, re] of [['no "start hour"', /start hour|starting at its label/], ['no sole-cause line', /follow where and when thunderstorms/], ['no wavelength claim in the diagram', /one wavelength|first mode drawn/]])
      ok('2 wording: ' + name, !re.test(txt), name);
    const diag = await p.$$eval('#sr-figure svg text', t => t.map(x => x.textContent));
    ok('2 diagram labels only lightning, ground, lower ionosphere, schematic path, station', JSON.stringify(diag.sort()) === JSON.stringify(['ground', 'lightning', 'lower ionosphere', 'schematic path', 'station']), diag);
    // 3. readouts from the stored values at source precision
    const r0 = await p.textContent('#sr-read');
    ok('3a default readout: first label, three modes at source precision', r0 === `10 Feb 2023, 00:00 UT (source label; label 1 of 528). Mode 1: ${D.modes.f1[0].toFixed(3)} Hz; Mode 2: ${D.modes.f2[0].toFixed(2)} Hz; Mode 3: ${D.modes.f3[0].toFixed(2)} Hz.`, r0);
    for (const i of [47, 48, 254, 468, 469, 470, 471, 474, 475, 476, 527]) { const r = await readAt(p, i);
      const exp = K.map((k, j) => `Mode ${j + 1}: ` + (D.modes[k][i] === null ? 'no value in the source' : D.modes[k][i].toFixed(DP[k]) + ' Hz'));
      ok(`3b label ${i + 1} (${lab(i)}) readout`, r.startsWith(`${lab(i)} (source label; label ${i + 1} of 528). `) && exp.every(e => r.includes(e)), [r, exp]); }
    ok('3c a mode 2 value is shown to 0.01 Hz, not 0.001', /Mode 2: \d+\.\d\d Hz/.test(await readAt(p, 300)) && !/Mode 2: \d+\.\d\d\d Hz/.test(await readAt(p, 300)));
    await p.focus('#sr-svg'); await p.keyboard.press('End'); await p.keyboard.press('PageDown'); await p.keyboard.press('ArrowLeft'); ok('3d keys: End, Page Down (one day), left', (await St(p)).sel === 527 - 48 - 1);
    // 4. drawing: three line pieces per mode, 525 points per mode, gaps never joined; positions from labels and values
    const P = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('#sr-svg path')].map(e => [e.getAttribute('class') + ':' + e.dataset.k, e.getAttribute('d')])));
    for (const k of K) { const d = P['sr-line:' + k] || '', dots = P['sr-dots:' + k] || '';
      ok(`4a ${k}: 3 line pieces (one per valid run)`, (d.match(/M/g) || []).length === 3, (d.match(/M/g) || []).length);
      ok(`4b ${k}: 525 points`, (dots.match(/M/g) || []).length === 525, (dots.match(/M/g) || []).length); }
    const g = await p.evaluate(() => { const v = document.getElementById('sr-svg').viewBox.baseVal; return { w: v.width, h: v.height }; });
    const Lm = 54, pw = g.w - 54 - 12, ph = (420 - 10 - 34 - 52) / 3;
    for (const [j, k] of K.entries()) { const m = P['sr-line:' + k].match(/^M([\d.]+) ([\d.]+)/), top = 10 + j * (ph + 26), [y0, y1] = AX[k];
      ok(`4c ${k}: first point at label 1 and its value`, Math.abs(+m[1] - Lm) < 0.11 && Math.abs(+m[2] - (top + (1 - (D.modes[k][0] - y0) / (y1 - y0)) * ph)) < 0.11, [m, g]);
      const third = P['sr-line:' + k].split('M')[3], x476 = Lm + 476 / 527 * pw;
      ok(`4d ${k}: the third piece starts at label 477 (after 21:30 on 19 Feb)`, third && Math.abs(+third.split(' ')[0] - x476) < 0.11, third && third.slice(0, 20)); }
    // 5. pointer selects the nearest label
    const bx = await p.locator('#sr-svg').boundingBox(); const target = 300, x = Lm + target / 527 * pw;
    await p.mouse.click(bx.x + x / g.w * bx.width, bx.y + bx.height / 2); const sp = (await St(p)).sel;
    ok('5 pointer selects the label nearest the click', Math.abs(sp - target) <= 1, sp);
    ok('6 no page errors', errs.length === 0, errs);
    // 7. leave after ready: release everything, Open works again
    await leave(p); const u2 = await ui(p), s2 = await St(p);
    ok('7a pagehide releases the panel; static text intact', s2.state === 'idle' && u2.viewEmpty && !u2.btnHidden && !u2.btnDis && /Released when you left/.test(u2.status) && u2.staticOk, [s2, u2]);
    await p.click('#sr-open'); await settle(p); ok('7b open again works, selection back at the first label', (await St(p)).state === 'ready' && (await St(p)).sel === 0 && log.a === 2, log);
  } catch (e) { ok('1-7 block completed', false, String(e.message).slice(0, 200)); }
  await b.close(); }

  // 8. integrity failures: nothing drawn, no retry button, static text stays
  { const { b, p } = await page({ tamper: true }); await p.click('#sr-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('8a tampered file: integrity failure, nothing drawn', s.state === 'failed' && s.kind === 'integrity' && /fingerprint/.test(s.why) && u.viewEmpty, s);
    ok('8b no retry offered after an integrity failure; static text stays', u.btnHidden && /no retry/.test(u.status) && u.staticOk, u); await b.close(); }
  { const big = Buffer.concat([RAW, Buffer.alloc(64, 32)]); const { b, p } = await page({ dataOver: big, keepPin: true }); await p.click('#sr-open'); await settle(p); const s = await St(p);
    ok('8c a body longer than the pinned length is not read to the end', s.state === 'failed' && s.kind === 'integrity' && /larger than expected/.test(s.why), s); await b.close(); }
  // 9. schema failures (re-pinned so only the schema check can catch them), no retry
  const mut = f => { const x = JSON.parse(RAW); f(x); return JSON.stringify(x); };
  for (const [name, data] of [
    ['a gap filled with a value', mut(x => { x.modes.f2[470] = 14.1; })],
    ['an extra missing label', mut(x => { x.modes.f1[100] = null; })],
    ['a gap moved', mut(x => { x.modes.f3[475] = 19.8; x.modes.f3[477] = null; })],
    ['a value outside the mode’s range', mut(x => { x.modes.f1[10] = 9.5; })],
    ['zero for a value', mut(x => { x.modes.f2[11] = 0; })],
    ['527 labels', mut(x => { x.modes.f3.pop(); })],
    ['start_utc shifted', mut(x => { x.start_utc = '2023-02-10T00:15Z'; })],
    ['time-label basis changed', mut(x => { x.time_label_basis = 'start of each half hour'; })],
    ['licence changed', mut(x => { x.source.licence = 'CC0'; })],
    ['extra key', mut(x => { x.extra = 1; })]]) {
    const { b, p } = await page({ dataOver: data }); await p.click('#sr-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok(`9 schema: ${name} fails, nothing drawn, no retry`, s.state === 'failed' && s.kind === 'schema' && u.viewEmpty && u.btnHidden && u.staticOk, [s, u.btnHidden]); await b.close(); }
  // 10. network/HTTP failure: Try again offered and works; no automatic retry
  { const { b, p, log } = await page({ http: 503, httpOnce: true }); await p.click('#sr-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('10a HTTP 503: failed, one request, Try again offered', s.state === 'failed' && s.kind === 'network' && log.reqs === 1 && !u.btnHidden && u.btnText === 'Try again' && u.staticOk, [s, u, log.reqs]);
    await p.click('#sr-open'); await settle(p); ok('10b Try again loads', (await St(p)).state === 'ready' && log.reqs === 2); await b.close(); }
  // 11. the deadline: a slow file times out; a late finish past 15 s is caught by the pre-reveal check
  { const { b, p } = await page({ delay: 16500 }); await p.click('#sr-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('11a 15 s deadline: timeout, Try again offered, nothing drawn', s.state === 'failed' && s.kind === 'timeout' && /15 seconds/.test(s.why) && !u.btnHidden && u.viewEmpty, [s, u]); await b.close(); }
  { const init = `(() => { const pn = performance.now.bind(performance); let off = 0;
      const d = crypto.subtle.digest.bind(crypto.subtle); crypto.subtle.digest = async (...a) => { const r = await d(...a); if (a[1] && a[1].byteLength > 5000) off = 16000; return r; };
      performance.now = () => pn() + off; })();`;
    const { b, p } = await page({ init }); await p.click('#sr-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('11b clock past 15 s after hashing: the pre-reveal check refuses to show it', s.state === 'failed' && s.kind === 'timeout' && u.viewEmpty, [s, u]); await b.close(); }
  // 12. drawing failure (R2, 9 Dec 2026). The first-draw route is tested with the page's ResizeObserver HELD, so a later redraw cannot
  //     repair the state, and every status/view change is recorded by a MutationObserver started before Open (each text written is kept,
  //     even if overwritten in the same task), so even a brief "ready" commit is rejected. The redraw route is tested on its own (12c),
  //     and 12d repeats the first Open with the observer NOT held, the ordering in which a later redraw could mask the fault.
  const DRAW12 = (hold) => "(() => { window.__drawOk = false; const o = Element.prototype.setAttribute; Element.prototype.setAttribute = function (k, v) { if (k === 'viewBox' && this.id === 'sr-svg' && !window.__drawOk) throw new Error('x'); return o.call(this, k, v); };"
    + " window.__roHold = " + hold + "; window.__roHeld = 0; window.__roTargets = []; const RO = window.ResizeObserver;"
    + " window.ResizeObserver = class { constructor(cb) { this.cb = cb; this.ro = new RO((...a) => { if (window.__roHold) window.__roHeld++; else cb(...a); }); } observe(t, o) { window.__roTargets.push([this, t]); this.ro.observe(t, o); } unobserve(t) { this.ro.unobserve(t); } disconnect() { this.ro.disconnect(); } };"
    + " window.__roFire = () => { for (const [ro, t] of window.__roTargets) ro.cb([{ target: t }], ro); return window.__roTargets.length; };"
    + " window.__hist = []; const start = () => { const st = document.getElementById('sr-status'), v = document.getElementById('sr-view');"
    + "  window.__mo = new MutationObserver(ms => { for (const m of ms) { const texts = m.type === 'childList' ? [...m.addedNodes].map(n => n.textContent) : m.type === 'characterData' ? [m.target.data] : [];"
    + "   window.__hist.push({ type: m.type, texts, state: window.__sgSchumannState && window.__sgSchumannState.state, shown: !v.hidden && v.style.visibility !== 'hidden' && !v.inert }); } });"
    + "  window.__mo.observe(st, { childList: true, characterData: true, subtree: true }); window.__mo.observe(v, { attributes: true, attributeFilter: ['hidden', 'style', 'inert'] }); };"
    + " if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start(); })();";
  const hist = p => p.evaluate(() => { window.__mo.takeRecords(); return { n: window.__hist.length, loaded: window.__hist.some(h => h.texts.some(t => /^Loaded:/.test(t))), ready: window.__hist.some(h => h.state === 'ready'), shown: window.__hist.some(h => h.shown), held: window.__roHeld }; });
  { const { b, p } = await page({ init: DRAW12(true) });
    try { await p.click('#sr-open'); await settle(p); await p.waitForTimeout(300); const s = await St(p), u = await ui(p), h = await hist(p);
      ok('12a first-draw failure (redraw held): failed (draw), chart withdrawn, static text stays, Try again', s.state === 'failed' && s.kind === 'draw' && u.viewEmpty && /Drawing failed/.test(u.status) && u.staticOk && !u.btnHidden, [s, u]);
      ok('12a2 …and no transition ever reported ready (no "Loaded:" text, no ready state, chart never shown)', h.n > 0 && !h.loaded && !h.ready && !h.shown, h);
      await p.evaluate(() => { window.__mo.disconnect(); window.__drawOk = true; window.__roHold = false; });   // stop observing before the legitimate retry
      if (!u.btnHidden) { await p.click('#sr-open'); await settle(p); ok('12b Try again after a drawing failure loads', (await St(p)).state === 'ready'); }
      else ok('12b Try again after a drawing failure loads', false, 'no Try again button');
      // 12c the redraw route on its own: a ready chart whose next ResizeObserver redraw fails must fail as draw and withdraw the chart
      await p.evaluate(() => { window.__drawOk = false; }); const fired = await p.evaluate(() => window.__roFire()); await p.waitForTimeout(300);
      const s3 = await St(p), u3 = await ui(p);
      ok('12c redraw failure (ResizeObserver route): failed (draw), chart withdrawn, Try again', fired >= 1 && s3.state === 'failed' && s3.kind === 'draw' && u3.viewEmpty && !u3.btnHidden, [fired, s3, u3]);
    } catch (e) { ok('12 block completed', false, String(e.message).slice(0, 200)); }
    await b.close(); }
  { const { b, p } = await page({ init: DRAW12(false) });
    try { await p.click('#sr-open'); await settle(p); await p.waitForTimeout(600); const s = await St(p), h = await hist(p);
      ok('12d first-draw failure with the redraw NOT held: failed (draw) and no transition ever reported ready', s.state === 'failed' && s.kind === 'draw' && h.n > 0 && !h.loaded && !h.ready && !h.shown, [s, h]);
    } catch (e) { ok('12d block completed', false, String(e.message).slice(0, 200)); }
    await b.close(); }
  // 13. leave while the data is loading: aborted, never adopted
  { const { b, p, log } = await page({ delay: 1500 }); await p.click('#sr-open'); await p.waitForTimeout(300); await leave(p); await p.waitForTimeout(2500); const s = await St(p), u = await ui(p);
    ok('13a not adopted after leaving', s.state === 'idle' && u.viewEmpty && !u.btnHidden, [s, u]);
    ok('13b in-flight request aborted', log.failed.some(([f, e]) => f === A.file && /ABORTED/.test(e || '')), log.failed); await b.close(); }
  // 14. leave while the module itself is pending; release before / after return; then a fresh Open works
  for (const when of ['before-return', 'after-return']) {
    let release; const hold = new Promise(z => { release = z; });
    const { b, p, log, errs } = await page({ hold }); try {
      await p.click('#sr-open'); await p.waitForTimeout(300);
      ok(`14a ${when}: module requested, pending`, log.mod === 1 && log.a === 0 && await p.evaluate(() => !window.__sgSchumann), log);
      await leave(p); const u0 = await ui(p);
      ok(`14b ${when}: leaving retires the pending open`, !u0.btnDis && !u0.btnHidden && /^Show the frequencies/.test(u0.btnText) && /Stopped when you left/.test(u0.status) && u0.viewEmpty, u0);
      if (when === 'before-return') { release(); await p.waitForTimeout(1500); await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))); }
      else { await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))); release(); }
      await p.waitForTimeout(2000); const u1 = await ui(p), st = await p.evaluate(() => window.__sgSchumannState ? window.__sgSchumannState.state : 'no module');
      ok(`14c ${when}: the late module neither fetches data nor shows the panel`, log.a === 0 && u1.viewEmpty && st !== 'ready' && st !== 'loading', [u1, st, log.a]);
      await p.click('#sr-open'); await settle(p); ok(`14d ${when}: a fresh Open works`, (await St(p)).state === 'ready' && log.a === 1);
      ok(`14e ${when}: no page errors`, errs.length === 0, errs);
    } catch (e) { ok(`14 ${when} block completed`, false, String(e.message).slice(0, 200)); }
    await b.close(); }
  // 15. narrow screen
  { const { b, p } = await page({ w: 390 }); await p.click('#sr-open'); await settle(p);
    ok('15 no horizontal page overflow at 390 px', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await b.close(); }
  // 15b–15f (F1 signals-polish, R12): the axis caption fits inside the chart, keeps its wording, and clears the day-tick labels
  const CAPTION = 'February 2023, source UT labels (day ticks at 00:00)';
  for (const fonts of ['fallback', 'real']) for (const w of [320, 390, 414, 440, 460, 1200]) {
    const { b, p } = await page({ w, fonts }); const tag = `${fonts === 'real' ? 'IBM Plex Mono' : 'fallback mono'} ${w} px`;
    try { await p.click('#sr-open'); await settle(p); if (fonts === 'real') await p.evaluate(() => document.fonts.ready);
      if (fonts === 'real') { await p.evaluate(() => window.dispatchEvent(new Event('resize'))); await p.waitForTimeout(300); }
      const m = await p.evaluate(() => { const svg = document.getElementById('sr-svg'), s = svg.getBoundingClientRect(), cap = document.getElementById('sr-cap') || [...svg.querySelectorAll('text')].find(t => t.textContent.startsWith('February 2023'));   // by text too, so the check also runs on the pre-fix module
        if (!cap) return null; const c = cap.getBoundingClientRect(), ts = [...cap.querySelectorAll('tspan')];
        const ticks = [...svg.querySelectorAll('text')].filter(t => t !== cap && !cap.contains(t) && /^(1\d|20)$/.test(t.textContent)).map(t => t.getBoundingClientRect());
        return { L: c.left - s.left, R: s.right - c.right, Bm: s.bottom - c.bottom, top: c.top, tickBottom: Math.max(...ticks.map(r => r.bottom)), nTicks: ticks.length,
          lines: ts.length ? ts.map(t => t.textContent) : [cap.textContent], face: getComputedStyle(cap).fontFamily, plex: [...document.fonts].some(f => f.family.replace(/"/g, '') === 'IBM Plex Mono' && f.status === 'loaded') }; });
      ok(`15b ${tag}: caption inside the chart (left, right, bottom)`, m && m.L >= 0 && m.R >= 0 && m.Bm >= 0, m);
      ok(`15c ${tag}: caption wording unchanged`, m && m.lines.join(' ') === CAPTION, m && m.lines);
      ok(`15d ${tag}: caption clear of the eleven day-tick labels`, m && m.nTicks === 11 && m.top >= m.tickBottom - 0.5, m);
      ok(`15e ${tag}: ${fonts === 'real' ? 'measured with the real face loaded' : 'real face not loaded (fallback)'}`, m && m.plex === (fonts === 'real'), m && m.face);
      if (w === 390 || w === 1200) ok(`15f ${tag}: ${w === 390 ? 'two lines at 390 px' : 'one line at 1200 px (wide layout unchanged)'}`, m && m.lines.length === (w === 390 ? 2 : 1), m && m.lines);
    } catch (e) { ok(`15 ${tag} block completed`, false, String(e.message).slice(0, 200)); }
    await b.close(); }

  console.log(`signals-schumann-ui: ${pass} passed, ${fail} failed${BREAK ? ' (BREAK ' + BREAK + ')' : ''}`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e && e.stack || e); process.exit(1); });
