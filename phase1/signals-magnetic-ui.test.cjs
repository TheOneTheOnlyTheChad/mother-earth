/* Signals page, section 9 (Earth's magnetic field: Hermanus HER, one-minute X/Y/Z, 10–12 May 2024) — signals-magnetic-ui branch preview, 4 Dec 2026.
 *   SIGNALS_MAGNETIC_SRC=<retained _source-data/signals-magnetic/> NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules \
 *     node phase1/signals-magnetic-ui.test.cjs [base-url]     (static server on the repo, default 127.0.0.1:8899; external hosts blocked; Chromium)
 * Expected values come from the retained raw IAGA-2002 file (sha256-pinned), parsed here, and from the GPT-passed assessment results
 * (reviews/evidence/2026-12-04-signals-magnetic-assessment/magnetic-assessment-results-rev2.json), not from the data file the page loads.
 * Contract under test: assessment rev 2 §7 (D1–D11): data pin; identity; 4,320 safe-integer deltas per component, decoded summaries,
 * 600 nT fit, no gaps; capped read; length+hash before parse; one 15 s deadline incl. a pre-reveal check; generation ownership and
 * cancellation; terminal integrity/schema vs retryable network/timeout/draw; equal 600 nT spans and plot heights; H-minimum default;
 * static fallbacks and wording; no audio, no spectrum, no fourth column.
 * Budgets: D9 (Chad, 4 Dec 2026) data 42,000 B; module 18,000 B; first open 60,000 B.
 * BREAK=<name> edits the served signals-magnetic.js (the loader's integrity is restamped), or for HTML_BREAKS the served page (loader
 * edits only inside section 9's loader); the edit must apply (else exit 2) and the suite must fail.
 * Leaving is exercised with synthetic pagehide/pageshow (not real bfcache). */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const DIR = 'assets/signals/magnetic/', SRC = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + 'SOURCE.json'))), A = SRC.assets.data;
const RAW = fs.readFileSync(path.join(ROOT, DIR + A.file)), D = JSON.parse(RAW);
const JS = fs.readFileSync(path.join(ROOT, 'signals-magnetic.js'), 'utf8'), HTML = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const BUDGET = { data: 42000, module: 18000, firstOpen: 60000 };
const LOADER_AT = "<script>(()=>{const b=document.getElementById('sm-open')";
const BREAKS = {
  'eager-load': [["window.__sgMagnetic = Object.freeze({", "setTimeout(() => open(performance.now()), 0); window.__sgMagnetic = Object.freeze({"]],
  'no-hash': [["if (buf.byteLength !== PINS.data[1] || await hex(buf) !== PINS.data[2])", "if (false)"]],
  'no-cap': [["const buf = await readCapped(r, PINS.data[1]);", "const buf = await r.arrayBuffer();"]],
  'no-schema': [["    const V = checkData(D);\n", "    const V = (() => { const V = {}; for (const [c] of COMP) { let s = 0; V[c] = D[c].map(d => (s += d)); const mn = Math.min(...V[c]), mx = Math.max(...V[c]); V[c + 'lo'] = lo600(mn, mx); } V.hmin = 1591; return V; })();\n"]],
  'coerce-entries': [["      if (!Number.isSafeInteger(a[i])) bad(`${c}[${i}] is not a whole number (gap or bad value)`);\n", "      a[i] = +a[i] || 0;\n"]],
  'no-summary-check': [["    if (!Array.isArray(sm) || sm.length !== 4 || sm[0] !== out[0] || sm[1] !== out[N - 1] || sm[2] !== mn || sm[3] !== mx) bad(c + ' decoded values differ from its summary');\n", "\n"]],
  'no-span-check': [["if (mn < lo || mx > lo + SPAN) bad(c + ' does not fit the 600 nT span');", ";"]],
  'no-identity-check': [["  if (id !== IDENT) bad('interval, cadence, units, encoding or position');\n", "\n"]],
  'no-count-check': [["if (!Array.isArray(a) || a.length !== N) bad(c + ' count');", "if (!Array.isArray(a)) bad(c + ' count');"]],
  'stale-adopt': [["const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;", "const alive = () => true;"], ["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }", "function retire() { if (S.ctl) { S.ctl = null; } }"]],
  'no-abort': [["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }", "function retire() { S.gen++; if (S.ctl) { S.ctl = null; } }"]],
  'no-prereveal-check': [["    if (left() < 0) throw Object.assign(new Error(LATE), { kind: 'timeout' });\n", "\n"]],
  'retry-after-integrity': [["const again = kind !== 'integrity' && kind !== 'schema';", "const again = true;"]],
  'no-retry-network': [["const again = kind !== 'integrity' && kind !== 'schema';", "const again = kind === 'draw';"]],
  'partial-panel': [["  retire(); clearView(); S.state = 'failed';", "  retire(); S.state = 'failed';"]],
  'draw-failure-ready': [["    catch (e) { throw Object.assign(new Error('the chart could not be drawn'), { kind: 'draw' }); }", "    catch (e) { /* ignore */ }"]],
  'no-leave-reset': [["  if (S.state === 'idle') return;\n  retire(); clearView();", "  return;\n  retire(); clearView();"]],
  'autoscale': [["lo = V[c + 'lo'], Y = v => top + (1 - (v - lo) / SPAN) * g.ph;", "mn = Math.min(...V[c]), mx = Math.max(...V[c]), lo = mn, Y = v => top + (1 - (v - lo) / (mx - mn)) * g.ph;"]],
  'unequal-heights': [["<rect x=\"${g.L}\" y=\"${top}\" width=\"${f1(g.pw)}\" height=\"${g.ph}\"", "<rect x=\"${g.L}\" y=\"${top}\" width=\"${f1(g.pw)}\" height=\"${g.ph + (j === 2 ? 20 : 0)}\""]],
  'default-x-min': [["const q = V.x[i] * V.x[i] + V.y[i] * V.y[i];", "const q = V.x[i];"]],
  'readout-rounded': [["const nt = v => (v < 0 ? '−' : '') + Math.floor(Math.abs(v) / 10) + '.' + (Math.abs(v) % 10);", "const nt = v => (v < 0 ? '−' : '') + Math.round(Math.abs(v) / 10) + '.0';"]],
  'readout-off-by-one': [["${when(k)}, minute ${k + 1} of ${N}. X (north) ${nt(V.x[k])} nT;", "${when(k)}, minute ${k + 1} of ${N}. X (north) ${nt(V.x[Math.min(N - 1, k + 1)])} nT;"]],
  'hmin-label-everywhere': [["+ (k === S.hmin ? ' Lowest horizontal", "+ (true ? ' Lowest horizontal"]],
  'pageup-day': [["PageUp: 60, PageDown: -60", "PageUp: 1440, PageDown: -1440"]],
  'budget-over': [["(() => {\n'use strict';", "(() => {\n'use strict';\n/*" + 'x'.repeat(5000) + "*/"]],
};
const HTML_BREAKS = {   // [pattern, replacement, inLoader]
  'loader-no-pagehide': [["addEventListener('pagehide',()=>{if(!s)return;g++;drop();b.disabled=false;b.textContent=L;st.textContent='Stopped when you left. Nothing was loaded; open it again to load.'})", "addEventListener('pagehide',()=>{})", true]],
  'loader-no-gen-check': [["s.onload=()=>{if(k!==g)return;drop();if(!window.__sgMagnetic)", "s.onload=()=>{drop();if(!window.__sgMagnetic)", true], ["addEventListener('pagehide',()=>{if(!s)return;g++;drop();", "addEventListener('pagehide',()=>{if(!s)return;g++;clearTimeout(tm);", true]],
  'static-table-hidden': [['<details class="sg-tablebox" id="sm-summary" open>', '<details class="sg-tablebox" id="sm-summary" open hidden>', false]],
  'static-wrong-value': [["<td>9217.4 nT (11 May, 02:36)</td>", "<td>9217.0 nT (11 May, 02:36)</td>", false]],
  'wording-not-every-component': [[" That is not the lowest value of every component.</p>", "</p>", false]],
  'wording-review-claimed': [["the individual review record for this station and year was not separately checked.", "they have not yet been reviewed by INTERMAGNET.", false]],
  'wording-g5-computed': [["That rating is not computed from these values.", "Hermanus measured a G5 storm.", false]],
  'wording-accuracy-claim': [["this record gives one-minute values reported to 0.1 nanotesla (nT). That is the reporting precision, not a statement of measurement accuracy.", "every minute, to a tenth of a nanotesla (nT).", false]],
  'catalogue-ionosphere-live': [["available: magnetic field, historical record (one station); ionosphere, one historical ionogram (one station)", "available: magnetic field and ionosphere", false]],   // since the §9 ionosphere activation (8 Dec 2026)
};
if (BREAK && !BREAKS[BREAK] && !HTML_BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let jsServed = JS, htmlServed = HTML;
const apply = (src, edits) => { for (const [a, z] of edits) { const i = src.lastIndexOf(a); if (i < 0) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); }
  src = src.slice(0, i) + z + src.slice(i + a.length); } return src; };
const applyHtml = (src, edits) => { for (const [a, z, inLoader] of edits) {
    const from = inLoader ? src.indexOf(LOADER_AT) : 0, to = inLoader ? src.indexOf('</script>', from) : src.length, i = src.indexOf(a, from);
    if (from < 0 || i < 0 || i > to || (!inLoader && src.indexOf(a, i + 1) >= 0)) { console.log(`BREAK ${BREAK} did not apply (or not uniquely / outside section 9's loader): ${a.slice(0, 70)}`); process.exit(2); }
    src = src.slice(0, i) + z + src.slice(i + a.length); } return src; };
if (BREAK && HTML_BREAKS[BREAK]) { htmlServed = applyHtml(htmlServed, HTML_BREAKS[BREAK]); console.log(`BREAK applied to the page (pattern found): ${BREAK}`); }
else if (BREAK) { jsServed = apply(jsServed, BREAKS[BREAK]); console.log(`BREAK applied (pattern found): ${BREAK}`); }
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };

// ---------- independent expectations: the retained raw file (sha-pinned) and the GPT-passed assessment results
const RAWSRC = fs.readFileSync(path.join(process.env.SIGNALS_MAGNETIC_SRC || '', 'HER_20240510_3d_min_definitive.iaga2002.txt'));
const N = 4320, T0 = Date.UTC(2024, 4, 10);
const recs = RAWSRC.toString('ascii').split('\n').filter(l => /^\d{4}-/.test(l)).map(l => l.trim().split(/\s+/));
const str = (s) => s.replace(/0$/, '').replace(/^-/, '−');   // source "9638.80" -> "9638.8"; sign as on the page
const RX = recs.map(r => [str(r[3]), str(r[4]), str(r[5])]);
const RES = JSON.parse(fs.readFileSync(path.join(ROOT, 'reviews/evidence/2026-12-04-signals-magnetic-assessment/magnetic-assessment-results-rev2.json')));
const A1 = RES.files.find(f => f.file === 'HER_20240510_3d_min_definitive.iaga2002.txt');
const P2 = n => String(n).padStart(2, '0');
const when = k => { const u = new Date(T0 + k * 60000), s = new Date(T0 + k * 60000 + 7200000), hm = d => `${P2(d.getUTCHours())}:${P2(d.getUTCMinutes())}`;
  return `${u.getUTCDate()} May 2024, ${hm(u)} UTC (${hm(s)} SAST${s.getUTCDate() !== u.getUTCDate() ? ', ' + s.getUTCDate() + ' May' : ''})`; };
const HMIN = 1591;
const readExp = k => `${when(k)}, minute ${k + 1} of ${N}. X (north) ${RX[k][0]} nT; Y (east) ${RX[k][1]} nT; Z (down) ${RX[k][2]} nT.` + (k === HMIN ? ' Lowest horizontal intensity (H, computed from X and Y) in this interval.' : '');
const fmtT = iso => { const d = new Date(iso); return `${d.getUTCDate()} May, ${P2(d.getUTCHours())}:${P2(d.getUTCMinutes())}`; };
const v1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const TABLE = [['HERX', 'X (north)'], ['HERY', 'Y (east)'], ['HERZ', 'Z (down)']].map(([k, n]) => { const c = A1.components[k];
  return [n, `${v1(c.stats.min)} nT (${fmtT(c.min_at)})`, `${v1(c.stats.max)} nT (${fmtT(c.max_at)})`, `${c.stats.range.toFixed(1)} nT`]; });

ok('0a pin: data bytes and sha in SOURCE and module', sha256(RAW) === A.sha256 && RAW.length === A.bytes && JS.includes(A.sha256) && JS.includes(`"${A.file}",${A.bytes},`));
ok('0b loader integrity matches the module', HTML.includes(sri(JS)));
ok('0c raw source file is the pinned retained file (size and sha256)', RAWSRC.length === 308637 && sha256(RAWSRC) === '39a4fe09eb6810da6b8b8d14176ea467dc7144afc3802c0273f0c91b77b96376' && recs.length === N);
ok('0d data within its cap (42,000 B)', RAW.length <= BUDGET.data, RAW.length);
ok('0e expectations: H minimum at index 1591 (11 May 02:31 UTC) in the GPT-passed results; 600 nT covers every component range', A1.derived.H_from_XY.min_at === '2024-05-11T02:31:00Z' && ['HERX', 'HERY', 'HERZ'].every(k => A1.components[k].stats.range <= 600));
ok('0f no audio, player, spectrum or fourth column in the module', !/Audio|\.play\(|<audio|spectrum|fft|HERG|\bG\b/.test(JS));
ok('0g decoded data equal the raw file at every minute (all 12,960 values)', ['x', 'y', 'z'].every((c, j) => { let s = 0; return D[c].every((d, i) => { s += d; return (s < 0 ? '−' : '') + Math.floor(Math.abs(s) / 10) + '.' + (Math.abs(s) % 10) === RX[i][j]; }); }));

async function page(opts = {}) {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: opts.w || 1200, height: 900 } });
  const log = { mod: 0, a: 0, bytes: {}, failed: [], reqs: 0 }, errs = [];
  p.on('requestfailed', r => log.failed.push([r.url().split('/').pop().split('?')[0], (r.failure() || {}).errorText]));
  p.on('pageerror', e => errs.push(e.message));
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis|bgs\.ac\.uk|intermagnet/, r => r.abort());
  let js = opts.js || jsServed; const over = opts.dataOver ? Buffer.from(opts.dataOver) : null;
  if (over && !opts.keepPin) js = js.replace(A.sha256, sha256(over)).replace(`"${A.file}",${A.bytes},`, `"${A.file}",${over.length},`);
  await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: htmlServed.replace(/(s\.src='signals-magnetic\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(js)}'`) }));
  await p.route(/signals-magnetic\.js(\?|$)/, async r => { log.mod++; log.bytes.mod = Buffer.byteLength(js); if (opts.hold) await opts.hold;
    try { await r.fulfill({ contentType: 'application/javascript', body: js }); } catch (e) { log.modFulfil = String(e.message).slice(0, 80); } });
  await p.route(/assets\/signals\/magnetic\//, async r => { log.a++; log.reqs++; const n = log.reqs;
    if (opts.http && !(opts.httpOnce && n > 1)) return r.fulfill({ status: opts.http, body: 'unavailable' });
    let body = over || RAW; log.bytes.data = body.length;
    if (opts.delay) await new Promise(z => setTimeout(z, opts.delay));
    if (opts.tamper) { body = Buffer.from(body); body[body.length - 20] ^= 1; }
    try { await r.fulfill({ body, contentType: 'application/json' }); } catch (e) { /* aborted */ } });
  if (opts.init) await p.addInitScript(opts.init);
  await p.goto(BASE + '/signals.html?design=full'); await p.waitForTimeout(300);
  return { b, p, log, errs };
}
const settle = p => p.waitForFunction(() => window.__sgMagneticState && ['ready', 'failed'].includes(window.__sgMagneticState.state), null, { timeout: 30000 });
const St = p => p.evaluate(() => { const s = window.__sgMagneticState; return { state: s.state, why: s.why, kind: s.kind, gen: s.gen, sel: s.sel, hmin: s.hmin }; });
const ui = p => p.evaluate(() => ({ btnHidden: document.getElementById('sm-open').hidden, btnText: document.getElementById('sm-open').textContent, btnDis: document.getElementById('sm-open').disabled,
  status: document.getElementById('sm-status').textContent, viewEmpty: document.getElementById('sm-view').hidden && document.getElementById('sm-view').innerHTML === '',
  staticOk: ['sm-explain', 'sm-state', 'sm-summary', 'sm-hline'].every(id => { const e = document.getElementById(id); return e && !e.hidden && e.getClientRects().length > 0 && e.textContent.trim().length > 60; }) && document.querySelectorAll('#sm-table tbody tr').length === 3 }));
const goTo = async (p, k) => { await p.focus('#sm-svg'); await p.keyboard.press('Home'); for (let j = 0; j < Math.floor(k / 60); j++) await p.keyboard.press('PageUp'); for (let j = 0; j < k % 60; j++) await p.keyboard.press('ArrowRight'); return p.textContent('#sm-read'); };
const leave = p => p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
const mut = f => { const x = JSON.parse(RAW); f(x); return JSON.stringify(x); };

(async () => {
  // 1. before open; static content; open; requests; budgets
  { const { b, p, log, errs } = await page(); try {
    ok('1a catalogue entry 9 live and linked; the ionosphere part stated as its own one-ionogram example (since the 8 Dec 2026 activation)', /<li class="live"><span class="sg-n">9\.<\/span> <a href="#magnetic">Earth’s magnetic field and the ionosphere<\/a> <span class="sg-state on">available: magnetic field, historical record \(one station\); ionosphere, one historical ionogram \(one station\)<\/span>/.test(htmlServed));
    await p.waitForTimeout(600); ok('1b nothing fetched before Open', log.mod === 0 && log.a === 0, log);
    const u0 = await ui(p); ok('1c static explanation, state note, three-row table and H line present before any load', u0.staticOk, u0);
    const tb = await p.$$eval('#sm-table tbody tr', rs => rs.map(r => [...r.children].map(c => c.textContent.trim())));
    ok('1d static table equals the GPT-passed assessment results', JSON.stringify(tb) === JSON.stringify(TABLE), [tb, TABLE]);
    ok('1e static H line equals the assessment results (10434.75 nT at 11 May 02:31; range 457.8 nT)', A1.derived.H_from_XY.stats.min === 10434.75 && A1.derived.H_from_XY.stats.range === 457.8 && /lowest 10434\.75 nT at 11 May, 02:31 UTC; range 457\.8 nT/.test(await p.textContent('#sm-hline')));
    await p.click('#sm-open'); await settle(p); const s = await St(p);
    ok('1f ready, one generation for one Open', s.state === 'ready' && s.gen === 1, s);
    ok('1g exactly module + 1 asset on Open', log.mod === 1 && log.a === 1, log);
    const first = log.bytes.mod + log.bytes.data;
    ok(`1h module within ${BUDGET.module} B (D9)`, log.bytes.mod <= BUDGET.module, log.bytes.mod);
    ok(`1i first open within ${BUDGET.firstOpen} B (D9)`, first <= BUDGET.firstOpen, first);
    console.log('measured: module', log.bytes.mod, 'data', log.bytes.data, 'first open', first);
    const u1 = await ui(p); ok('1j open button hidden, static text intact', u1.btnHidden && u1.staticOk, u1);
    ok('1k no audio or video element in the section', await p.evaluate(() => document.querySelectorAll('#magnetic audio,#magnetic video').length === 0));
    // 2. wording
    const txt = (await p.textContent('#magnetic')).replace(/\s+/g, ' ');
    for (const [name, re] of [
      ['C1 reporting precision, not accuracy (RC)', /this record gives one-minute values reported to 0\.1 nanotesla \(nT\)\. That is the reporting precision, not a statement of measurement accuracy\./],
      ['not live', /It is not live\./], ['tags', /Historical record, 10–12 May 2024 · One station · One-minute values · Not live/],
      ['components and Z sign', /X is the part of the field pointing north, Y the part pointing east and Z the part pointing straight down \(negative at Hermanus/],
      ['equal 600 nT', /Each trace is exactly 600 nT tall, so a change of the same size looks the same in all three; only the level differs\./],
      ['default is H, not every component', /lowest horizontal intensity \(H, computed from X and Y\): 11 May 2024, 02:31 UTC\. That is not the lowest value of every component\./],
      ['R2 state wording', /distributed by INTERMAGNET and supplied by SANSA \(published 1 July 2025\)\. They are not part of the most recent INTERMAGNET reference data set with a DOI, which covers 1991–2020; the individual review record for this station and year was not separately checked\./],
      ['G5 context, not computed', /classified this storm as G5 \(extreme\)\. That rating is not computed from these values\./],
      ['Nyquist ceiling', /8\.3 mHz is the ceiling, not a tested limit/], ['fourth column left out', /A fourth column left out/],
      ['coverage', /That does not prove the instruments recorded without interruption/], ['minute alignment not claimed', /the file does not say how the minute is centred/],
      ['ionosphere separate', /The ionosphere is a separate part of this section: one ionogram, below\./],
      ['credit template 2', /the results presented rely on the data collected at Hermanus\. We thank the South African National Space Agency \(SANSA\) Space Science for supporting its operation and INTERMAGNET for promoting high standards of magnetic observatory practice \(www\.intermagnet\.org\)\. Data: INTERMAGNET data portal \(BGS Edinburgh GIN\), licence CC BY-NC 4\.0\./],
      ['not a map', /It is not a map, not a global storm index and nothing is interpolated between stations\./]])
      ok('2 wording: ' + name, re.test(txt), name);
    for (const [name, re] of [['no "unreviewed"', /not (yet )?(been )?reviewed|unreviewed/i], ['no "Hermanus measured G5"', /measured a G5|G5 at Hermanus/i], ['no accuracy claim (RC C1)', /to a tenth of a nanotesla|accurate to/i], ['no compliance claim', /(^|[^\d.])5 nT|quasi-definitive target|complian/i], ['no "live"', /live data|in real time/i]])
      ok('2 wording: ' + name, !re.test(txt), name);
    // 3. readouts: default is the H minimum; minutes against the raw file; keys
    ok('3a default selection: H minimum (index 1591, 11 May 02:31 UTC), exact readout', (await St(p)).sel === HMIN && (await St(p)).hmin === HMIN && await p.textContent('#sm-read') === readExp(HMIN), [await p.textContent('#sm-read'), readExp(HMIN)]);
    for (const k of [0, 1, 1020, 1596, 2000, 2731, 3226, 4319]) { const r = await goTo(p, k); ok(`3b minute ${k} readout equals the raw file`, r === readExp(k) && (await St(p)).sel === k, [r, readExp(k)]); }
    await p.keyboard.press('End'); ok('3c End: the last minute (12 May 23:59 UTC)', (await St(p)).sel === N - 1 && (await p.textContent('#sm-read')).startsWith('12 May 2024, 23:59 UTC (01:59 SAST, 13 May), minute 4320 of 4320.'));
    await p.keyboard.press('ArrowRight'); ok('3d stays at the end', (await St(p)).sel === N - 1);
    await p.keyboard.press('PageDown'); await p.keyboard.press('ArrowLeft'); ok('3e Page Down one hour, left one minute', (await St(p)).sel === N - 1 - 60 - 1, (await St(p)).sel);
    await p.keyboard.press('Home'); await p.keyboard.press('ArrowLeft'); ok('3f Home: the first minute, stays there', (await St(p)).sel === 0 && (await p.textContent('#sm-read')).startsWith('10 May 2024, 00:00 UTC (02:00 SAST), minute 1 of 4320.'));
    // 4. drawing: three traces of 4,320 points, equal heights, equal 600 nT spans; each point where the raw value puts it
    const G = await p.evaluate(() => { const v = document.getElementById('sm-svg').viewBox.baseVal;
      return { w: v.width, panels: [...document.querySelectorAll('#sm-svg .sm-panel')].map(g => ({ c: g.dataset.c, lo: +g.dataset.lo, top: +g.dataset.top, h: +g.dataset.h,
        rect: (r => [+r.getAttribute('y'), +r.getAttribute('height')])(g.querySelector('rect')), pts: g.querySelector('polyline').getAttribute('points').split(' ').map(s => s.split(',').map(Number)) })) }; });
    ok('4a three panels X, Y, Z in order', G.panels.map(q => q.c).join() === 'x,y,z', G.panels.map(q => q.c));
    ok('4b equal plot heights (rect height = 120 each)', G.panels.every(q => q.rect[1] === q.h && q.h === G.panels[0].h), G.panels.map(q => q.rect));
    ok('4c each trace has 4,320 points', G.panels.every(q => q.pts.length === N), G.panels.map(q => q.pts.length));
    const L = 58, pw = G.w - 58 - 10, tens = s => Math.round(parseFloat(s.replace('−', '-')) * 10);
    ok('4d every point at its minute and at its raw value on a 600 nT scale (±0.06 px)', G.panels.every((q, j) => q.pts.every(([x, y], k) => Math.abs(x - (L + k / (N - 1) * pw)) < 0.06
      && Math.abs(y - (q.top + (1 - (tens(RX[k][j]) - q.lo) / 6000) * q.h)) < 0.06)), G.panels.map(q => q.pts[HMIN]));
    ok('4e every trace inside its panel', G.panels.every(q => q.pts.every(([, y]) => y >= q.top - 0.06 && y <= q.top + q.h + 0.06)));
    // 5. pointer
    const bx = await p.locator('#sm-svg').boundingBox(), k = 2500, xm = L + k / (N - 1) * pw;
    await p.mouse.click(bx.x + xm / G.w * bx.width, bx.y + 60); ok('5 pointer selects the minute under the click (±1)', Math.abs((await St(p)).sel - k) <= 1, (await St(p)).sel);
    ok('6 no page errors', errs.length === 0, errs);
    // 7. leave after ready
    await leave(p); const u2 = await ui(p), s2 = await St(p);
    ok('7a pagehide releases the panel; static text intact', s2.state === 'idle' && u2.viewEmpty && !u2.btnHidden && !u2.btnDis && /Released when you left/.test(u2.status) && u2.staticOk, [s2, u2]);
    await p.click('#sm-open'); await settle(p); ok('7b open again works, selection back at the H minimum', (await St(p)).state === 'ready' && (await St(p)).sel === HMIN && log.a === 2, log);
  } catch (e) { ok('1-7 block completed', false, String(e.message).slice(0, 200)); }
  await b.close(); }

  // 8. integrity failures: nothing drawn, no retry button, static text stays
  { const { b, p } = await page({ tamper: true }); await p.click('#sm-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('8a tampered file: integrity failure, nothing drawn', s.state === 'failed' && s.kind === 'integrity' && /fingerprint/.test(s.why) && u.viewEmpty, s);
    ok('8b no retry offered after an integrity failure; static text stays', u.btnHidden && /no retry/.test(u.status) && u.staticOk, u); await b.close(); }
  { const big = Buffer.concat([RAW, Buffer.alloc(64, 32)]); const { b, p } = await page({ dataOver: big, keepPin: true }); await p.click('#sm-open'); await settle(p); const s = await St(p);
    ok('8c a body longer than the pinned length is not read to the end', s.state === 'failed' && s.kind === 'integrity' && /larger than expected/.test(s.why), s); await b.close(); }
  // 9. schema failures (re-pinned so only the schema check can catch them), no retry
  const at = (x, c, i, v) => { x[c][i] = v; };
  for (const [name, data] of [
    ['not JSON', '{"schema":'],
    ['extra key (the fourth column)', mut(x => { x.g = [1]; })],
    ['schema changed', mut(x => { x.schema = 'me-signals-magnetic-2'; })],
    ['observatory changed', mut(x => { x.source.observatory = 'HBK'; })],
    ['state quasi-definitive', mut(x => { x.source.state = 'quasi-definitive'; })],
    ['licence changed', mut(x => { x.source.licence = 'CC-BY-4.0'; })],
    ['raw sha changed', mut(x => { x.source.raw_sha256 = '0'.repeat(64); })],
    ['request URL changed (best-avail)', mut(x => { x.source.request = x.source.request.replace('definitive', 'best-avail'); })],
    ['interval shifted', mut(x => { x.interval = ['2024-05-10T00:01Z', '2024-05-13T00:00Z']; })],
    ['cadence 1 s', mut(x => { x.cadence_s = 1; })],
    ['units pT', mut(x => { x.units = 'pT'; })],
    ['encoding absolute', mut(x => { x.encoding = 'absolute-int-0.1nT'; })],
    ['position changed', mut(x => { x.position.lat = -34.43; })],
    ['x one value short', mut(x => { x.x.pop(); x.summary.x[1] -= 0; })],
    ['z one value extra', mut(x => { x.z.push(0); })],
    ['a null delta (gap)', mut(x => at(x, 'x', 100, null))],
    ['a boolean delta', mut(x => at(x, 'y', 100, true))],
    ['a string delta', mut(x => at(x, 'z', 100, '1'))],
    ['a fractional delta', mut(x => at(x, 'x', 100, 0.5))],
    ['an unsafe integer', mut(x => at(x, 'x', 5, 2 ** 60))],
    ['a decoded value outside the safe range', mut(x => { at(x, 'x', 1, 2 ** 53 - 1); at(x, 'x', 2, 2 ** 53 - 1); })],
    ['summary first value wrong', mut(x => { x.summary.x[0] += 1; })],
    ['summary minimum wrong', mut(x => { x.summary.y[2] -= 1; })],
    ['summary keys reordered', mut(x => { x.summary = { y: x.summary.y, x: x.summary.x, z: x.summary.z }; })],
    ['a jump making a trace taller than 600 nT (summary adjusted)', mut(x => { x.x[2000] += 7000; x.x[2001] -= 7000; x.summary.x[3] = Math.max(x.summary.x[3], (() => { let s = 0, m = -Infinity; x.x.forEach(d => { s += d; m = Math.max(m, s); }); return m; })()); })]]) {
    const { b, p } = await page({ dataOver: data }); await p.click('#sm-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok(`9 schema: ${name} fails, nothing drawn, no retry`, s.state === 'failed' && s.kind === 'schema' && u.viewEmpty && u.btnHidden && u.staticOk, [s, u.btnHidden]); await b.close(); }
  // 9p. positive control: an equivalent re-encoded valid file (same values) loads
  { const { b, p } = await page({ dataOver: JSON.stringify(D, null, 1) }); await p.click('#sm-open'); await settle(p);
    ok('9p valid: the same data with different whitespace (re-pinned) loads', (await St(p)).state === 'ready', await St(p)); await b.close(); }
  // 10. network/HTTP failure: Try again offered and works; no automatic retry
  { const { b, p, log } = await page({ http: 503, httpOnce: true }); await p.click('#sm-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('10a HTTP 503: failed, one request, Try again offered', s.state === 'failed' && s.kind === 'network' && log.reqs === 1 && !u.btnHidden && u.btnText === 'Try again' && u.staticOk, [s, u, log.reqs]);
    if (!u.btnHidden) { await p.click('#sm-open'); await settle(p); ok('10b Try again loads', (await St(p)).state === 'ready' && log.reqs === 2); }
    else ok('10b Try again loads', false, 'no Try again button'); await b.close(); }
  // 11. the deadline: a slow file times out; a late finish past 15 s is caught by the pre-reveal check
  { const { b, p } = await page({ delay: 16500 }); await p.click('#sm-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('11a 15 s deadline: timeout, Try again offered, nothing drawn', s.state === 'failed' && s.kind === 'timeout' && /15 seconds/.test(s.why) && !u.btnHidden && u.viewEmpty, [s, u]); await b.close(); }
  { const init = `(() => { const pn = performance.now.bind(performance); let off = 0;
      const d = crypto.subtle.digest.bind(crypto.subtle); crypto.subtle.digest = async (...a) => { const r = await d(...a); if (a[1] && a[1].byteLength > 1000) off = 16000; return r; };
      performance.now = () => pn() + off; })();`;
    const { b, p } = await page({ init }); await p.click('#sm-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('11b clock past 15 s after hashing: the pre-reveal check refuses to show it', s.state === 'failed' && s.kind === 'timeout' && u.viewEmpty, [s, u]); await b.close(); }
  // 12. drawing failure: chart withdrawn, never ready, static text stays, Try again offered and works
  { const init = "(() => { const o = Element.prototype.setAttribute; Element.prototype.setAttribute = function (k, v) { if (k === 'viewBox' && this.id === 'sm-svg' && !window.__drawOk) throw new Error('x'); return o.call(this, k, v); };"
      + " window.__seen = []; const t = setInterval(() => { const st = window.__sgMagneticState; if (st && window.__seen[window.__seen.length - 1] !== st.state) window.__seen.push(st.state); if (window.__drawOk) clearInterval(t); }, 1); })();";
    const { b, p } = await page({ init }); await p.click('#sm-open'); await settle(p); await p.waitForTimeout(300); const s = await St(p), u = await ui(p), seen = await p.evaluate(() => window.__seen.slice());
    ok('12a drawing failure: failed (draw), chart withdrawn, static text stays, Try again', s.state === 'failed' && s.kind === 'draw' && u.viewEmpty && /Drawing failed/.test(u.status) && u.staticOk && !u.btnHidden, [s, u]);
    ok('12c drawing failure: the state never passed through "ready"', !seen.includes('ready'), seen);
    await p.evaluate(() => { window.__drawOk = true; });
    if (!u.btnHidden) { await p.click('#sm-open'); await settle(p); ok('12b Try again after a drawing failure loads', (await St(p)).state === 'ready'); }
    else ok('12b Try again after a drawing failure loads', false, 'no Try again button'); await b.close(); }
  // 13. leave while the data is loading: aborted, never adopted
  { const { b, p, log } = await page({ delay: 1500 }); await p.click('#sm-open'); await p.waitForTimeout(300); await leave(p); await p.waitForTimeout(2500); const s = await St(p), u = await ui(p);
    ok('13a not adopted after leaving', s.state === 'idle' && u.viewEmpty && !u.btnHidden, [s, u]);
    ok('13b in-flight request aborted', log.failed.some(([f, e]) => f === A.file && /ABORTED/.test(e || '')), log.failed); await b.close(); }
  // 14. leave while the module itself is pending; release before / after return; then a fresh Open works
  for (const whenRel of ['before-return', 'after-return']) {
    let release; const hold = new Promise(z => { release = z; });
    const { b, p, log, errs } = await page({ hold }); try {
      await p.click('#sm-open'); await p.waitForTimeout(300);
      ok(`14a ${whenRel}: module requested, pending`, log.mod === 1 && log.a === 0 && await p.evaluate(() => !window.__sgMagnetic), log);
      await leave(p); const u0 = await ui(p);
      ok(`14b ${whenRel}: leaving retires the pending open`, !u0.btnDis && !u0.btnHidden && /^Show the measurements/.test(u0.btnText) && /Stopped when you left/.test(u0.status) && u0.viewEmpty, u0);
      if (whenRel === 'before-return') { release(); await p.waitForTimeout(1500); await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))); }
      else { await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))); release(); }
      await p.waitForTimeout(2000); const u1 = await ui(p), st = await p.evaluate(() => window.__sgMagneticState ? window.__sgMagneticState.state : 'no module');
      ok(`14c ${whenRel}: the late module neither fetches data nor shows the panel`, log.a === 0 && u1.viewEmpty && st !== 'ready' && st !== 'loading', [u1, st, log.a]);
      await p.click('#sm-open'); await settle(p); ok(`14d ${whenRel}: a fresh Open works`, (await St(p)).state === 'ready' && log.a === 1);
      ok(`14e ${whenRel}: no page errors`, errs.length === 0, errs);
    } catch (e) { ok(`14 ${whenRel} block completed`, false, String(e.message).slice(0, 200)); }
    await b.close(); }
  // 15. a second Open while loading: the first is cancelled and never adopted
  { const { b, p, log } = await page({ delay: 1200 }); await p.click('#sm-open'); await p.waitForTimeout(200);
    await p.evaluate(() => window.__sgMagnetic.open(performance.now())); await settle(p); const s = await St(p);
    ok('15 a second Open cancels the first: ready once, generation 2, the first request aborted', s.state === 'ready' && s.gen === 2 && log.failed.some(([f, e]) => f === A.file && /ABORTED/.test(e || '')), [s, log.failed]); await b.close(); }
  // 16. narrow screen
  { const { b, p } = await page({ w: 390 }); await p.click('#sm-open'); await settle(p);
    ok('16 no horizontal page overflow at 390 px', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await b.close(); }

  console.log(`signals-magnetic-ui: ${pass} passed, ${fail} failed${BREAK ? ' (BREAK ' + BREAK + ')' : ''}`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e && e.stack || e); process.exit(1); });
