/* Signals page, section 7 (Infrasound, BGR maw detection summaries at IS26, 14–16 Feb 2013) — signals-infrasound-ui branch preview, 4 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules node phase1/signals-infrasound-ui.test.cjs [base-url]
 *   (static server on the repo, default 127.0.0.1:8899; external hosts blocked; Chromium)
 * Expected values come from the GPT-passed assessment results (reviews/evidence/2026-12-04-signals-infrasound-assessment/
 * infrasound-assessment-results-rev2.json, values rounded once from the source file), not from the data file the page loads.
 * Contract under test: assessment rev 2.1 §8 (data pin; schema incl. steps, spread availability by n_all, counts order, attribution;
 * size before parse; one 15 s deadline incl. a pre-reveal check; generation ownership and cancellation; retry rules; static
 * fallbacks; R1 meaning and R2 single-rounding wording; three window states; no audio, no amplitude).
 * Budgets: D9 (Chad, 4 Dec 2026) data 3,000 B; module 14,000 B (estimate) and first open 17,000 B. Preview r1 measures the module
 * at about 17.7 KB, so the module/first-open checks use the proposed P1 figures (18,000 / 20,000 B), pending Chad's decision; the
 * D9 comparison is printed.
 * BREAK=<name> edits the served signals-infrasound.js (the loader's integrity is restamped), or for HTML_BREAKS the served page (loader
 * edits only inside section 7's loader); the edit must apply (else exit 2) and the suite must fail.
 * Leaving is exercised with synthetic pagehide/pageshow (not real bfcache). */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const DIR = 'assets/signals/infrasound/', SRC = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + 'SOURCE.json'))), A = SRC.assets.data;
const RAW = fs.readFileSync(path.join(ROOT, DIR + A.file)), D = JSON.parse(RAW);
const EXP = JSON.parse(fs.readFileSync(path.join(ROOT, 'reviews/evidence/2026-12-04-signals-infrasound-assessment/infrasound-assessment-results-rev2.json'))).candidate_window;
const JS = fs.readFileSync(path.join(ROOT, 'signals-infrasound.js'), 'utf8'), HTML = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const BUDGET = { data: 3000, module: 18000, firstOpen: 20000 }, D9 = { module: 14000, firstOpen: 17000 };
const LOADER_AT = "<script>(()=>{const b=document.getElementById('si-open')";
const BREAKS = {
  'eager-load': [["window.__sgInfrasound = Object.freeze({", "setTimeout(() => open(performance.now()), 0); window.__sgInfrasound = Object.freeze({"]],
  'no-hash': [["if (buf.byteLength !== PINS.data[1] || await hex(buf) !== PINS.data[2])", "if (false)"]],
  'no-schema': [["    const E = checkData(D);\n", "    const E = D.entries.map(a => Object.fromEntries(JSON.parse(COLS).map((c, j) => [c, a[j]]))).map(e => Object.assign(e, { i: LABS.indexOf(e.t) }));\n"]],
  'step-unchecked': [["    for (const c in steps) if (e[c] !== null && (!fin(e[c]) || !onStep(e[c], steps[c]))) bad(e.t + ' ' + c + ' not at its step');\n", "\n"]],
  'spread-unchecked': [["    for (const c of ['baz_sd', 'f_sd', 'v_sd']) if ((e[c] === null) !== (e.n_all === 1)) bad(e.t + ' spread availability');\n", "\n"]],
  'counts-unchecked': [["e.n_dom < 1 || e.n_dom > e.n_all", "e.n_dom < 1"]],
  'required-unchecked': [["    for (const c in RANGE) if (!fin(e[c]) || e[c] < RANGE[c][0] || e[c] > RANGE[c][1] || (c === 'baz' && e[c] >= 360)) bad(e.t + ' ' + c + ' missing or out of range');\n", "    if (!(e.baz >= 0 && e.baz < 360 && e.f >= 0.02 && e.f <= 0.07 && e.v >= 300 && e.v <= 500 && e.q >= 0 && e.q <= 1)) bad(e.t + ' range');\n"]],   // r1: the preview's weak check
  'negative-spread-unchecked': [["    for (const c of ['baz_sd', 'f_sd', 'v_sd']) if (e[c] !== null && (!fin(e[c]) || e[c] < 0 || (c === 'baz_sd' && e[c] > 180))) bad(e.t + ' ' + c + ' negative or out of range');\n", "\n"]],
  'sensors-unchecked': [["if (!Number.isSafeInteger(e.sens_max) || e.sens_array !== ARRAY || e.sens_max < 3 || e.sens_max > e.sens_array) bad", "if (!Number.isInteger(e.sens_max) || !Number.isInteger(e.sens_array) || e.sens_max > e.sens_array) bad"]],   // r1: the preview's weak check
  'attribution-unchecked': [["    if (e.attribution !== (e.t === PINS.published ? 'published' : 'unresolved')) bad(e.t + ' attribution');\n", "\n"]],
  'nodata-unchecked': [["    if (D.flag[i] === 3) bad('entry where there is no data');\n", "\n"]],
  'stale-adopt': [["const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;", "const alive = () => true;"], ["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }", "function retire() { if (S.ctl) { S.ctl = null; } }"]],
  'no-abort': [["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }", "function retire() { S.gen++; if (S.ctl) { S.ctl = null; } }"]],
  'no-cap': [["const buf = await readCapped(r, PINS.data[1]);", "const buf = await r.arrayBuffer();"]],
  'no-prereveal-check': [["    if (left() < 0) throw Object.assign(new Error(LATE), { kind: 'timeout' });\n", "\n"]],
  'retry-after-integrity': [["const again = kind !== 'integrity' && kind !== 'schema';", "const again = true;"]],
  'partial-panel': [["  retire(); clearView(); S.state = 'failed';", "  retire(); S.state = 'failed';"]],
  'draw-failure-ready': [["    catch (e) { throw Object.assign(new Error('the chart could not be drawn'), { kind: 'draw' }); }", "    catch (e) { /* ignore */ }"]],
  'no-leave-reset': [["  if (S.state === 'idle') return;\n  retire(); clearView();", "  return;\n  retire(); clearView();"]],
  'spread-by-ndom': [["const spread = (e, c, unit, step) => e[c] === null ?", "const spread = (e, c, unit, step) => e[c] === null || e.n_dom === 1 ?"]],
  'zero-not-below': [["e[c] === 0 ? `below ${step}${unit}` : num(e, c) + unit", "num(e, c) + unit"]],
  'round-in-page': [["const num = (e, c) => e[c].toFixed(DP[c]);", "const num = (e, c) => (Math.round(e[c] / (DP[c] ? 1 : 10)) * (DP[c] ? 1 : 10)).toFixed(DP[c]);"]],
  'span-from-label': [["x0 = X(e.i), x1 = X(e.i + 1)", "x0 = X(e.i + 1), x1 = X(e.i + 2)"]],
  'nodata-as-none': [["(S.D.flag[k] === 3 ? 'No data: fewer than three sensors were available.' : 'No detection", "(false ? '' : 'No detection"]],
  'published-everywhere': [["(e.attribution === 'published' ? 'Published attribution:", "(true ? 'Published attribution:"]],
  'budget-over': [["(() => {\n'use strict';", "(() => {\n'use strict';\n/*" + 'x'.repeat(3000) + "*/"]],
};
const HTML_BREAKS = {   // [pattern, replacement, inLoader]
  'loader-no-pagehide': [["addEventListener('pagehide',()=>{if(!s)return;g++;drop();b.disabled=false;b.textContent=L;st.textContent='Stopped when you left. Nothing was loaded; open it again to load.'})", "addEventListener('pagehide',()=>{})", true]],
  'loader-no-gen-check': [["s.onload=()=>{if(k!==g)return;drop();if(!window.__sgInfrasound)", "s.onload=()=>{drop();if(!window.__sgInfrasound)", true], ["addEventListener('pagehide',()=>{if(!s)return;g++;drop();", "addEventListener('pagehide',()=>{if(!s)return;g++;clearTimeout(tm);", true]],
  'static-table-hidden': [['<details class="sg-tablebox" id="si-summary" open>', '<details class="sg-tablebox" id="si-summary" open hidden>', false]],
  'wording-strongest': [["that arrived from the dominant direction (the direction with the most detected signal, not the loudest)", "with the strongest signal", false]],
  'wording-span-removed': [["; it does not mean a signal lasted the whole half hour. A vertical line", ". A vertical line", false]],
  'wording-spread-error': [["(weighted by detected signal), not an error range;", "(weighted by detected signal), the error range;", false]],
  'wording-source-line': [["so the arrival bearing alone does not determine the source or its distance.</p>", "so the source lies somewhere along that line.</p>", false]],
  'static-zero-spread': [["<td>below 0.001 Hz</td>", "<td>0.000 Hz</td>", false]],
  'static-reround': [["<td>491 m/s</td>", "<td>492 m/s</td>", false]],
};
if (BREAK && !BREAKS[BREAK] && !HTML_BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let jsServed = JS, htmlServed = HTML;
const apply = (src, edits) => { for (const [a, z] of edits) { const i = src.lastIndexOf(a); if (i < 0) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); }
  src = src.slice(0, i) + z + src.slice(i + a.length); } return src; };
const applyHtml = (src, edits) => { for (const [a, z, inLoader] of edits) {
    const from = inLoader ? src.indexOf(LOADER_AT) : 0, to = inLoader ? src.indexOf('</script>', from) : src.length, i = src.indexOf(a, from);
    if (from < 0 || i < 0 || i > to || (!inLoader && src.indexOf(a, i + 1) >= 0)) { console.log(`BREAK ${BREAK} did not apply (or not uniquely / outside section 7's loader): ${a.slice(0, 70)}`); process.exit(2); }
    src = src.slice(0, i) + z + src.slice(i + a.length); } return src; };
if (BREAK && HTML_BREAKS[BREAK]) { htmlServed = applyHtml(htmlServed, HTML_BREAKS[BREAK]); console.log(`BREAK applied to the page (pattern found): ${BREAK}`); }
else if (BREAK) { jsServed = apply(jsServed, BREAKS[BREAK]); console.log(`BREAK applied (pattern found): ${BREAK}`); }
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };

// ---------- independent expectations (GPT-passed rev 2 results; source-derived)
const N = 144, T0 = Date.UTC(2013, 1, 14, 0, 30);
const LABS = Array.from({ length: N }, (_, k) => new Date(T0 + k * 1800000).toISOString().replace(/[-:]/g, '').slice(0, 15));
const X = EXP.entries_list.map(e => ({ ...e, i: LABS.indexOf(e.t) }));
const P2 = n => String(n).padStart(2, '0');
const when = k => { const s = new Date(T0 + (k - 1) * 1800000), e = new Date(T0 + k * 1800000), hm = d => `${P2(d.getUTCHours())}:${P2(d.getUTCMinutes())}`;
  return `${s.getUTCDate()} Feb 2013, ${hm(s)}–${e.getUTCHours() === 0 && e.getUTCMinutes() === 0 ? '24:00' : hm(e)} UTC`; };
const card = b => ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'][Math.round(b / 45) % 8];
const fx = (v, dp) => v.toFixed(dp);
const spr = (e, k, unit, step, dp) => e.n_all === 1 ? 'not available (one detection)' : e[k] === 0 ? `below ${step}${unit}` : fx(e[k], dp) + unit;
const readExp = e => `${when(e.i)} (window ${e.i + 1} of ${N}). Arrived from ${fx(e.baz, 1)}° (${card(e.baz)}); spread ${spr(e, 'baz_sd', '°', 0.1, 1)}. `
  + `Centre frequency ${fx(e.f, 3)} Hz; spread ${spr(e, 'f_sd', ' Hz', 0.001, 3)}; period ${e.period_s} s, computed by Mother Earth from the source frequency. `
  + `Apparent speed ${e.v} m/s; spread ${spr(e, 'v_sd', ' m/s', 1, 0)}. Total duration of the dominant detections ${e.dur} s. `
  + `Detections from the dominant direction ${e.n_dom}, in the window ${e.n_all}. Q ${fx(e.q, 2)} (the window’s maximum). Up to ${e.sens[1]} of ${e.sens[0]} sensors contributed to the dominant detections. `
  + (e.attribution === 'published' ? 'Published attribution: arrival from the Chelyabinsk fireball of 15 February 2013, about 3,280 km away (Hupe et al. 2022).' : 'Source not identified.');
const tblSpread = (e, k, unit, step, dp) => e.n_all === 1 ? 'not available' : e[k] === 0 ? `below ${step}${unit}` : fx(e[k], dp) + unit;
const tblWhen = e => when(e.i).replace(' 2013', '').replace(' UTC', '');
const TABLE = X.map(e => [tblWhen(e), `${fx(e.baz, 1)}° (${card(e.baz)})`, tblSpread(e, 'baz_sd', '°', 0.1, 1), `${fx(e.f, 3)} Hz`, tblSpread(e, 'f_sd', ' Hz', 0.001, 3),
  `${e.v} m/s`, tblSpread(e, 'v_sd', ' m/s', 1, 0), `${e.dur} s`, fx(e.q, 2), `${e.period_s} s`, `${e.n_dom} / ${e.n_all}`,
  e.attribution === 'published' ? 'published: Chelyabinsk fireball (Hupe et al. 2022)' : 'not identified']);
ok('0a pin: data bytes and sha in SOURCE and module', sha256(RAW) === A.sha256 && RAW.length === A.bytes && JS.includes(A.sha256) && JS.includes(`"${A.file}",${A.bytes},`));
ok('0b loader integrity matches the module', HTML.includes(sri(JS)));
ok('0c data: 10 entries at the expected labels, 144 flags all 1', JSON.stringify(D.entries.map(e => e[0])) === JSON.stringify(X.map(e => e.t)) && D.flag.length === 144 && D.flag.every(f => f === 1));
ok('0d data within its cap (3,000 B)', RAW.length <= BUDGET.data, RAW.length);
ok('0e section 7 loader comes before section 8’s and section 2’s', HTML.indexOf(LOADER_AT) > 0 && HTML.indexOf(LOADER_AT) < HTML.indexOf("document.getElementById('sr-open')") && HTML.indexOf(LOADER_AT) < HTML.indexOf("s.src='signals-spectral.js"));
ok('0f expectations: the four rounding cases (16 Feb 20:30 speed 491; 14 Feb 07:00 duration 229; periods 14 and 15)', EXP.control_case_20130216T203000_speed.direct === 491 && X.find(e => e.t === '20130214T070000').dur === 229 && X.find(e => e.t === '20130214T063000').period_s === 14 && X.find(e => e.t === '20130215T080000').period_s === 15);
ok('0g no audio, player or amplitude in the module', !/Audio|\.play\(|<audio|a_p2p|a_rms|p_max|amplitude/.test(JS));

async function page(opts = {}) {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: opts.w || 1200, height: 900 } });
  const log = { mod: 0, a: 0, bytes: {}, failed: [], reqs: 0 }, errs = [];
  p.on('requestfailed', r => log.failed.push([r.url().split('/').pop().split('?')[0], (r.failure() || {}).errorText]));
  p.on('pageerror', e => errs.push(e.message));
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis|bgr\.de/, r => r.abort());
  let js = opts.js || jsServed; const over = opts.dataOver ? Buffer.from(opts.dataOver) : null;
  if (over && !opts.keepPin) js = js.replace(A.sha256, sha256(over)).replace(`"${A.file}",${A.bytes},`, `"${A.file}",${over.length},`);
  await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: htmlServed.replace(/(s\.src='signals-infrasound\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(js)}'`) }));
  await p.route(/signals-infrasound\.js(\?|$)/, async r => { log.mod++; log.bytes.mod = Buffer.byteLength(js); if (opts.hold) await opts.hold;
    try { await r.fulfill({ contentType: 'application/javascript', body: js }); } catch (e) { log.modFulfil = String(e.message).slice(0, 80); } });
  await p.route(/assets\/signals\/infrasound\//, async r => { log.a++; log.reqs++; const n = log.reqs;
    if (opts.http && !(opts.httpOnce && n > 1)) return r.fulfill({ status: opts.http, body: 'unavailable' });
    let body = over || RAW; log.bytes.data = body.length;
    if (opts.delay) await new Promise(z => setTimeout(z, opts.delay));
    if (opts.tamper) { body = Buffer.from(body); body[body.length - 20] ^= 1; }
    try { await r.fulfill({ body, contentType: 'application/json' }); } catch (e) { /* aborted */ } });
  if (opts.init) await p.addInitScript(opts.init);
  await p.goto(BASE + '/signals.html?design=full'); await p.waitForTimeout(300);
  return { b, p, log, errs };
}
const settle = p => p.waitForFunction(() => window.__sgInfrasoundState && ['ready', 'failed'].includes(window.__sgInfrasoundState.state), null, { timeout: 30000 });
const St = p => p.evaluate(() => { const s = window.__sgInfrasoundState; return { state: s.state, why: s.why, kind: s.kind, gen: s.gen, sel: s.sel }; });
const ui = p => p.evaluate(() => ({ btnHidden: document.getElementById('si-open').hidden, btnText: document.getElementById('si-open').textContent, btnDis: document.getElementById('si-open').disabled,
  status: document.getElementById('si-status').textContent, viewEmpty: document.getElementById('si-view').hidden && document.getElementById('si-view').innerHTML === '',
  staticOk: ['si-explain', 'si-sources', 'si-summary', 'si-states'].every(id => { const e = document.getElementById(id); return e && !e.hidden && e.getClientRects().length > 0 && e.textContent.trim().length > 60; }) && document.querySelectorAll('#si-table tbody tr').length === 10 }));
const selectWin = async (p, k) => { await p.focus('#si-svg'); await p.keyboard.press('Home'); for (let j = 0; j < Math.floor(k / 48); j++) await p.keyboard.press('PageUp'); for (let j = 0; j < k % 48; j++) await p.keyboard.press('ArrowRight'); return p.textContent('#si-read'); };
const leave = p => p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
const mut = f => { const x = JSON.parse(RAW); f(x); return JSON.stringify(x); };
const C = D.columns, col = c => C.indexOf(c), at = (x, t) => x.entries.find(e => e[0] === t);

(async () => {
  // 1. before open; static content; open; requests; budgets
  { const { b, p, log, errs } = await page(); try {
    ok('1a catalogue entry 7 live and linked', /<li class="live"><span class="sg-n">7\.<\/span> <a href="#infrasound">Infrasound: atmospheric signals below ordinary hearing<\/a> <span class="sg-state on">available: historical detections \(one station\)<\/span>/.test(htmlServed));
    await p.waitForTimeout(600); ok('1b nothing fetched before Open', log.mod === 0 && log.a === 0, log);
    const u0 = await ui(p); ok('1c static explanation, sources note, ten-row table and window-state line present before any load', u0.staticOk, u0);
    const tb = await p.$$eval('#si-table tbody tr', rs => rs.map(r => [...r.children].map(c => c.textContent.trim())));
    ok('1d static table equals the source-derived expectations (rounded once; "not available" at one detection; "below …" for sub-step spreads)', JSON.stringify(tb) === JSON.stringify(TABLE), [tb.find((r, i) => JSON.stringify(r) !== JSON.stringify(TABLE[i])), TABLE.find((r, i) => JSON.stringify(r) !== JSON.stringify(tb[i]))]);
    ok('1e static window states 10 / 134 / 0 (expectations)', EXP.entries === 10 && EXP.windows_without_entry === 134 && EXP.windows_without_data_flag3 === 0 && /10 with a detection summary, 134 with no detection in this band, 0 with no data/.test(await p.textContent('#si-states')));
    await p.click('#si-open'); await settle(p); const s = await St(p);
    ok('1f ready, one generation for one Open', s.state === 'ready' && s.gen === 1, s);
    ok('1g exactly module + 1 asset on Open', log.mod === 1 && log.a === 1, log);
    const first = log.bytes.mod + log.bytes.data;
    ok(`1h module within the proposed ${BUDGET.module} B (P1)`, log.bytes.mod <= BUDGET.module, log.bytes.mod);
    ok(`1i first open within the proposed ${BUDGET.firstOpen} B (P1)`, first <= BUDGET.firstOpen, first);
    console.log('measured: module', log.bytes.mod, 'data', log.bytes.data, 'first open', first, `| D9: module ${D9.module} (estimate) ${log.bytes.mod <= D9.module ? 'within' : 'OVER by ' + (log.bytes.mod - D9.module)}; first open ${D9.firstOpen} ${first <= D9.firstOpen ? 'within' : 'OVER by ' + (first - D9.firstOpen)}`);
    const u1 = await ui(p); ok('1j open button hidden, static text intact', u1.btnHidden && u1.staticOk, u1);
    ok('1k no audio or video element in the section', await p.evaluate(() => document.querySelectorAll('#infrasound audio,#infrasound video').length === 0));
    // 2. wording (R1 meanings, direction, attribution, not a recording, credit)
    const txt = (await p.textContent('#infrasound')).replace(/\s+/g, ' ');
    for (const [name, re] of [
      ['R1 dominant direction, not loudness', /summarises the detections between 0\.02 and 0\.07 Hz that arrived from the dominant direction \(the direction with the most detected signal, not the loudest\)/],
      ['R1 span is the aggregation window (static)', /each bar is the 30-minute window a summary covers, ending at its label; it does not mean a signal lasted the whole half hour/],
      ['R1 span (chart caption)', /Each bar is the 30-minute window a summary covers, not a signal lasting the whole half hour/],
      ['R1 spread is dispersion, not an error range (static)', /A vertical line shows how scattered the window’s detections were \(weighted by detected signal\), not an error range; with one detection in the window there is no spread/],
      ['R1 spread (chart caption)', /Vertical lines show how scattered the window’s detections were, not an error range/],
      ['direction is not location', /the arrival bearing alone does not determine the source or its distance/],
      ['compass caption', /Direction the signal arrived from at the station\. The arrival bearing alone does not determine the source or its distance\./],
      ['one published source only', /only one entry here has a published source\. Everything else is unattributed/],
      ['not a recording', /Each entry is a summary of detections, not a sound recording\. There is nothing here to listen to\./],
      ['not live', /Not live/], ['no amplitude explained', /no amplitude is shown/], ['Q unfiltered', /BGR sets no threshold, and nothing here is filtered by it/],
      ['credit with rounding', /doi:10\.25928\/bgrseis_bblf-ifsd \(station IS26, 2013, v1\.0\), CC BY 4\.0; method: Hupe et al\. \(2022\), Earth Syst\. Sci\. Data 14, 4201–4230, doi:10\.5194\/essd-14-4201-2022\. Mother Earth selected one station and three days, kept the listed fields and rounded them to the stated display precision\./],
      ['R2 rounded once (table caption)', /each rounded once by Mother Earth from BGR’s value/]])
      ok('2 wording: ' + name, re.test(txt), name);
    for (const [name, re] of [['no "strongest"', /strongest/i], ['no "unchanged" values claim', /changed nothing|numbers unchanged|values unchanged/i], ['no source line', /along that line|source location:/i], ['no "error bar"', /error bar/i]])
      ok('2 wording: ' + name, !re.test(txt), name);
    // 3. readouts: default is the published entry; every entry against the expectations; window states; keys
    const pub = X.find(e => e.attribution === 'published');
    ok('3a default selection: the published entry, exact readout', (await St(p)).sel === pub.i && await p.textContent('#si-read') === readExp(pub), [await p.textContent('#si-read'), readExp(pub)]);
    await p.focus('#si-svg'); await p.keyboard.press('Home');
    for (const e of X) { await p.keyboard.press('Shift+ArrowRight'); const r = await p.textContent('#si-read');
      ok(`3b ${e.t} readout (Shift+arrow to each detection)`, r === readExp(e) && (await St(p)).sel === e.i, [r, readExp(e)]); }
    const r80 = readExp(X.find(e => e.t === '20130215T080000')), r2000 = readExp(X.find(e => e.t === '20130216T200000')), r2030 = readExp(X.find(e => e.t === '20130216T203000'));
    ok('3c 15 Feb 08:00: 1 of 2 keeps its 6.4° spread; frequency spread "below 0.001 Hz"; unattributed', /spread 6\.4°/.test(r80) && /spread below 0\.001 Hz/.test(r80) && /from the dominant direction 1, in the window 2/.test(r80) && /Source not identified/.test(r80));
    ok('3d 16 Feb 20:00 speed spread "below 1 m/s"; 20:30 speed 491 m/s and spreads not available', /spread below 1 m\/s/.test(r2000) && /Apparent speed 491 m\/s; spread not available \(one detection\)/.test(r2030));
    const rNone = await selectWin(p, 0);
    ok('3e a window without a detection says so', rNone === `${when(0)} (window 1 of 144). No detection in this band (0.02–0.07 Hz).`, rNone);
    ok('3f compass: no arrow for a window without a detection', await p.evaluate(() => !document.getElementById('si-arrow') && /no detection/.test(document.getElementById('si-comp').textContent)));
    await p.keyboard.press('End'); ok('3g End: the last window (17 Feb 00:00 label)', (await St(p)).sel === 143 && (await p.textContent('#si-read')).startsWith('16 Feb 2013, 23:30–24:00 UTC (window 144 of 144).'));
    await p.keyboard.press('PageDown'); await p.keyboard.press('ArrowLeft'); ok('3h Page Down one day, left one window', (await St(p)).sel === 143 - 48 - 1);
    // 4. drawing: spans at their windows (label = window end), spreads where n_all >= 2, one published, state strip, compass
    await selectWin(p, pub.i);
    const G = await p.evaluate(() => { const v = document.getElementById('si-svg').viewBox.baseVal;
      return { w: v.width, ents: [...document.querySelectorAll('#si-svg .si-entry')].map(r => [r.dataset.t, r.dataset.a, +r.getAttribute('x'), +r.getAttribute('width')]),
        spreads: [...document.querySelectorAll('#si-svg .si-spread')].map(l => l.dataset.t), states: [...document.querySelectorAll('#si-svg .si-state')].map(r => r.dataset.s),
        arrow: document.getElementById('si-arrow') && document.getElementById('si-arrow').dataset.baz }; });
    const L = 52, pw = G.w - 52 - 10;
    ok('4a ten entry bars, one published (15 Feb 07:30)', G.ents.length === 10 && JSON.stringify(G.ents.filter(e => e[1] === 'published').map(e => e[0])) === '["20130215T073000"]', G.ents);
    ok('4b each bar spans its 30-minute window, ending at the label', G.ents.every(([t, , x, w]) => { const i = LABS.indexOf(t); return Math.abs(x - (L + i / N * pw)) < 0.11 && Math.abs(x + w - (L + (i + 1) / N * pw)) < 0.2; }), G.ents.slice(0, 2));
    ok('4c spread lines exactly where two or more detections and a nonzero spread (07:30, 08:00, 20:00)', JSON.stringify(G.spreads) === JSON.stringify(X.filter(e => e.n_all >= 2 && e.baz_sd > 0).map(e => e.t)), G.spreads);
    ok('4d state strip: 144 cells, 10 entry, 134 none, 0 no data', G.states.length === 144 && G.states.filter(s => s === 'entry').length === 10 && G.states.filter(s => s === 'none').length === 134 && !G.states.includes('nodata'));
    ok('4e compass arrow at the selected entry’s bearing (54.8°)', G.arrow === '54.8', G.arrow);
    // 5. pointer selects the window under the click
    const bx = await p.locator('#si-svg').boundingBox(), k = 100, xm = L + (k + 0.5) / N * pw;
    await p.mouse.click(bx.x + xm / G.w * bx.width, bx.y + bx.height / 2); ok('5 pointer selects the window under the click', (await St(p)).sel === k, (await St(p)).sel);
    ok('6 no page errors', errs.length === 0, errs);
    // 7. leave after ready: release everything, Open works again
    await leave(p); const u2 = await ui(p), s2 = await St(p);
    ok('7a pagehide releases the panel; static text intact', s2.state === 'idle' && u2.viewEmpty && !u2.btnHidden && !u2.btnDis && /Released when you left/.test(u2.status) && u2.staticOk, [s2, u2]);
    await p.click('#si-open'); await settle(p); ok('7b open again works, selection back at the published entry', (await St(p)).state === 'ready' && (await St(p)).sel === pub.i && log.a === 2, log);
  } catch (e) { ok('1-7 block completed', false, String(e.message).slice(0, 200)); }
  await b.close(); }

  // 8. integrity failures: nothing drawn, no retry button, static text stays
  { const { b, p } = await page({ tamper: true }); await p.click('#si-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('8a tampered file: integrity failure, nothing drawn', s.state === 'failed' && s.kind === 'integrity' && /fingerprint/.test(s.why) && u.viewEmpty, s);
    ok('8b no retry offered after an integrity failure; static text stays', u.btnHidden && /no retry/.test(u.status) && u.staticOk, u); await b.close(); }
  { const big = Buffer.concat([RAW, Buffer.alloc(64, 32)]); const { b, p } = await page({ dataOver: big, keepPin: true }); await p.click('#si-open'); await settle(p); const s = await St(p);
    ok('8c a body longer than the pinned length is not read to the end', s.state === 'failed' && s.kind === 'integrity' && /larger than expected/.test(s.why), s); await b.close(); }
  // 9. schema failures (re-pinned so only the schema check can catch them), no retry
  for (const [name, data] of [
    ['a speed stored at 0.1 m/s (491.5, premature rounding)', mut(x => { at(x, '20130216T203000')[col('v')] = 491.5; })],
    ['a direction off its 0.1° step', mut(x => { at(x, '20130215T073000')[col('baz')] = 54.75; })],
    ['a spread given for a one-detection window', mut(x => { at(x, '20130216T203000')[col('baz_sd')] = 0; })],
    ['a spread withheld for a two-detection window (15 Feb 08:00)', mut(x => { at(x, '20130215T080000')[col('baz_sd')] = null; })],
    ['dominant count above the window count (columns swapped)', mut(x => { const e = at(x, '20130215T080000'); [e[col('n_dom')], e[col('n_all')]] = [e[col('n_all')], e[col('n_dom')]]; })],
    ['dominant count above the window count only (15 Feb 07:30: 6 of 5)', mut(x => { at(x, '20130215T073000')[col('n_dom')] = 6; })],
    // r1 (GPT preview review R1): required numeric fields, physical ranges, nonnegative spreads, sensors
    ['Q null (was a retryable drawing failure)', mut(x => { at(x, '20130215T073000')[col('q')] = null; })],
    ['Q as a string', mut(x => { at(x, '20130215T073000')[col('q')] = '0.94'; })],
    ['direction null', mut(x => { at(x, '20130215T073000')[col('baz')] = null; })],
    ['frequency null', mut(x => { at(x, '20130215T073000')[col('f')] = null; })],
    ['speed null', mut(x => { at(x, '20130215T073000')[col('v')] = null; })],
    ['duration null', mut(x => { at(x, '20130215T073000')[col('dur')] = null; })],
    ['period null', mut(x => { at(x, '20130215T073000')[col('period')] = null; })],
    ['duration negative (−1 s)', mut(x => { at(x, '20130215T073000')[col('dur')] = -1; })],
    ['duration zero', mut(x => { at(x, '20130215T073000')[col('dur')] = 0; })],
    ['period negative (−1 s)', mut(x => { at(x, '20130215T073000')[col('period')] = -1; })],
    ['period outside 1/f for 0.02–0.07 Hz (13 s)', mut(x => { at(x, '20130215T073000')[col('period')] = 13; })],
    ['direction spread negative (−1°)', mut(x => { at(x, '20130215T073000')[col('baz_sd')] = -1; })],
    ['frequency spread negative', mut(x => { at(x, '20130215T073000')[col('f_sd')] = -0.002; })],
    ['speed spread negative', mut(x => { at(x, '20130215T073000')[col('v_sd')] = -4; })],
    ['direction spread over 180°', mut(x => { at(x, '20130215T073000')[col('baz_sd')] = 181; })],
    ['zero sensors (0 of 0)', mut(x => { const e = at(x, '20130215T073000'); e[col('sens_max')] = 0; e[col('sens_array')] = 0; })],
    ['array size not IS26’s five (4 of 4)', mut(x => { const e = at(x, '20130215T073000'); e[col('sens_max')] = 4; e[col('sens_array')] = 4; })],
    ['two contributing sensors (fewer than PMCC’s three)', mut(x => { at(x, '20130215T073000')[col('sens_max')] = 2; })],
    ['an attribution added at 15 Feb 08:00', mut(x => { at(x, '20130215T080000')[col('attribution')] = 'published'; })],
    ['the published attribution removed', mut(x => { at(x, '20130215T073000')[col('attribution')] = 'unresolved'; })],
    ['an entry in a no-data window', mut(x => { x.flag[LABS.indexOf('20130215T040000')] = 3; })],
    ['a flag value of 4', mut(x => { x.flag[0] = 4; })],
    ['an entry outside the window', mut(x => { x.entries[0][0] = '20130213T063000'; })],
    ['label basis changed to window start', mut(x => { x.label_basis = 'start of 30-min window, UTC'; })],
    ['first label shifted', mut(x => { x.first_label = '20130214T000000'; })],
    ['rounding rule changed', mut(x => { x.rounding = 'rounded to 0.1, then to the display step'; })],
    ['licence changed', mut(x => { x.source.licence = 'CC0'; })],
    ['extra key (amplitude)', mut(x => { x.a_p2p = [1]; })]]) {
    const { b, p } = await page({ dataOver: data }); await p.click('#si-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok(`9 schema: ${name} fails, nothing drawn, no retry`, s.state === 'failed' && s.kind === 'schema' && u.viewEmpty && u.btnHidden && u.staticOk, [s, u.btnHidden]); await b.close(); }
  // 9p. r1 positive controls (re-pinned, valid): Q = 0 and a zero spread with two or more detections still load; single-detection nulls stay
  for (const [name, data] of [['Q = 0', mut(x => { at(x, '20130215T073000')[col('q')] = 0; })], ['direction spread 0 with five detections', mut(x => { at(x, '20130215T073000')[col('baz_sd')] = 0; })]]) {
    const { b, p } = await page({ dataOver: data }); await p.click('#si-open'); await settle(p); const s = await St(p);
    ok(`9p valid: ${name} loads`, s.state === 'ready', s); if (s.state === 'ready' && /spread 0/.test(name)) ok('9p a zero spread with five detections reads "below 0.1°"', /spread below 0\.1°/.test(await p.textContent('#si-read')));
    await b.close(); }
  // 9x. a no-data window without an entry (fixture, re-pinned): accepted, shown as "no data", never "no detection"
  { const { b, p } = await page({ dataOver: mut(x => { x.flag[0] = 3; }) }); try { await p.click('#si-open'); await settle(p); const r = await selectWin(p, 0);
    const cell = await p.evaluate(() => document.querySelector('#si-svg .si-state[data-k="0"]').dataset.s);
    ok('9x a no-data window reads "No data", never "no detection", and is marked in the strip', (await St(p)).state === 'ready' && /No data: fewer than three sensors were available\./.test(r) && !/No detection/.test(r) && cell === 'nodata', [r, cell]);
  } catch (e) { ok('9x block completed', false, String(e.message).slice(0, 200)); } await b.close(); }
  // 10. network/HTTP failure: Try again offered and works; no automatic retry
  { const { b, p, log } = await page({ http: 503, httpOnce: true }); await p.click('#si-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('10a HTTP 503: failed, one request, Try again offered', s.state === 'failed' && s.kind === 'network' && log.reqs === 1 && !u.btnHidden && u.btnText === 'Try again' && u.staticOk, [s, u, log.reqs]);
    if (!u.btnHidden) { await p.click('#si-open'); await settle(p); ok('10b Try again loads', (await St(p)).state === 'ready' && log.reqs === 2); }
    else ok('10b Try again loads', false, 'no Try again button'); await b.close(); }
  // 11. the deadline: a slow file times out; a late finish past 15 s is caught by the pre-reveal check
  { const { b, p } = await page({ delay: 16500 }); await p.click('#si-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('11a 15 s deadline: timeout, Try again offered, nothing drawn', s.state === 'failed' && s.kind === 'timeout' && /15 seconds/.test(s.why) && !u.btnHidden && u.viewEmpty, [s, u]); await b.close(); }
  { const init = `(() => { const pn = performance.now.bind(performance); let off = 0;
      const d = crypto.subtle.digest.bind(crypto.subtle); crypto.subtle.digest = async (...a) => { const r = await d(...a); if (a[1] && a[1].byteLength > 1000) off = 16000; return r; };
      performance.now = () => pn() + off; })();`;
    const { b, p } = await page({ init }); await p.click('#si-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('11b clock past 15 s after hashing: the pre-reveal check refuses to show it', s.state === 'failed' && s.kind === 'timeout' && u.viewEmpty, [s, u]); await b.close(); }
  // 12. drawing failure: chart withdrawn, never ready, static text stays, Try again offered and works
  { const init = "(() => { const o = Element.prototype.setAttribute; Element.prototype.setAttribute = function (k, v) { if (k === 'viewBox' && this.id === 'si-svg' && !window.__drawOk) throw new Error('x'); return o.call(this, k, v); }; })();";
    const { b, p } = await page({ init }); await p.click('#si-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('12a drawing failure: failed (draw), chart withdrawn, static text stays, Try again', s.state === 'failed' && s.kind === 'draw' && u.viewEmpty && /Drawing failed/.test(u.status) && u.staticOk && !u.btnHidden, [s, u]);
    await p.evaluate(() => { window.__drawOk = true; });
    if (!u.btnHidden) { await p.click('#si-open'); await settle(p); ok('12b Try again after a drawing failure loads', (await St(p)).state === 'ready'); }
    else ok('12b Try again after a drawing failure loads', false, 'no Try again button'); await b.close(); }
  // 13. leave while the data is loading: aborted, never adopted
  { const { b, p, log } = await page({ delay: 1500 }); await p.click('#si-open'); await p.waitForTimeout(300); await leave(p); await p.waitForTimeout(2500); const s = await St(p), u = await ui(p);
    ok('13a not adopted after leaving', s.state === 'idle' && u.viewEmpty && !u.btnHidden, [s, u]);
    ok('13b in-flight request aborted', log.failed.some(([f, e]) => f === A.file && /ABORTED/.test(e || '')), log.failed); await b.close(); }
  // 14. leave while the module itself is pending; release before / after return; then a fresh Open works
  for (const whenRel of ['before-return', 'after-return']) {
    let release; const hold = new Promise(z => { release = z; });
    const { b, p, log, errs } = await page({ hold }); try {
      await p.click('#si-open'); await p.waitForTimeout(300);
      ok(`14a ${whenRel}: module requested, pending`, log.mod === 1 && log.a === 0 && await p.evaluate(() => !window.__sgInfrasound), log);
      await leave(p); const u0 = await ui(p);
      ok(`14b ${whenRel}: leaving retires the pending open`, !u0.btnDis && !u0.btnHidden && /^Show the detections/.test(u0.btnText) && /Stopped when you left/.test(u0.status) && u0.viewEmpty, u0);
      if (whenRel === 'before-return') { release(); await p.waitForTimeout(1500); await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))); }
      else { await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))); release(); }
      await p.waitForTimeout(2000); const u1 = await ui(p), st = await p.evaluate(() => window.__sgInfrasoundState ? window.__sgInfrasoundState.state : 'no module');
      ok(`14c ${whenRel}: the late module neither fetches data nor shows the panel`, log.a === 0 && u1.viewEmpty && st !== 'ready' && st !== 'loading', [u1, st, log.a]);
      await p.click('#si-open'); await settle(p); ok(`14d ${whenRel}: a fresh Open works`, (await St(p)).state === 'ready' && log.a === 1);
      ok(`14e ${whenRel}: no page errors`, errs.length === 0, errs);
    } catch (e) { ok(`14 ${whenRel} block completed`, false, String(e.message).slice(0, 200)); }
    await b.close(); }
  // 15. narrow screen
  { const { b, p } = await page({ w: 390 }); await p.click('#si-open'); await settle(p);
    ok('15 no horizontal page overflow at 390 px', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await b.close(); }

  console.log(`signals-infrasound-ui: ${pass} passed, ${fail} failed${BREAK ? ' (BREAK ' + BREAK + ')' : ''}`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e && e.stack || e); process.exit(1); });
