/* Signals §6 Earth's normal modes (C6: II.SUR.00.LHZ, Tohoku 2011) — signals-c6-build branch preview, 13 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-seismic-modes-ui.test.cjs [base-url]   (static server on the repo, default 127.0.0.1:8899)
 * Expectations come from the committed files and the reviewed result (reviews/evidence/2026-12-13-signals-c6-real-run/real-run-result.json),
 * not from the module; the frozen test is recomputed here, independently, from the served float32 spectra.
 * Contract: docs/concepts/SIGNALS-C6-NORMAL-MODES-ASSESSMENT.md rev 2.1 §3, §5.4, §5.5, §8, A10-A12.
 * BREAK=<name> edits the served module or page (the page's integrity is restamped for the served module); the edit must apply
 * (else exit 2) and the suite must fail. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'); const { execSync } = require('child_process');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const DIR = 'assets/signals/seismic-modes/', rd = f => fs.readFileSync(path.join(ROOT, f));
const JS = rd('signals-seismic-modes.js').toString(), HTML = rd('signals.html').toString(), SRC = JSON.parse(rd(DIR + 'SOURCE.json'));
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const PINS = JSON.parse(JS.match(/const PINS = (\{.*\});/)[1]).files, KEYS = ['json', 'spec', 'env'];
const FILE = k => rd(DIR + PINS[k][0]), J = JSON.parse(FILE('json'));
const RUN = JSON.parse(rd('reviews/evidence/2026-12-13-signals-c6-real-run/real-run-result.json')), BANDS = JSON.parse(rd('phase1/signals/c6-mode-bands.json'));
const BUDGET = { open: 45000, requests: 4, module: 16000, spec: 15000, env: 7000, json: 6500, html: 2500, sources: 3000, source: 3500, deadline: 20000 };   // assessment §8 (accepted by Chad)
const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = s => s.replace(/(\d)([ST])(\d)/g, (m, a, t, b) => SUB[a] + t + SUB[b]);
const BREAKS = {
  'eager-load': { js: [["EX('__sgSeismicModes', Object.freeze({", "setTimeout(() => open(performance.now()), 0); EX('__sgSeismicModes', Object.freeze({"]] },
  'no-single-guard': { js: [["if ('__sgSeismicModes' in window || '__sgSeismicModesState' in window) return;", ""]] },
  'reads-other-state': { js: [["const btn = $('nm-open')", "const other = window.__sgSeismicCompareState && window.__sgSeismicCompareState.state; const btn = $('nm-open')"]] },
  'no-hash': { js: [["if (hs[i] !== PINS.files[k][2]) throw", "if (false) throw"]] },
  'spectra-unpinned': { js: [["KEYS.forEach((k, i) => { if (hs[i] !== PINS.files[k][2])", "KEYS.forEach((k, i) => { if (k !== 'spec' && hs[i] !== PINS.files[k][2])"]] },
  'schema-unchecked': { js: [["  if (!ok) throw new Error('the results file does not have the expected shape');", "  void ok;"]] },
  'extra-request': { js: [["return Promise.all(KEYS.map(async k => {", "fetch(DIR + PINS.files.json[0], { cache: 'no-cache' }); return Promise.all(KEYS.map(async k => {"]] },
  'budget-over': { js: [["(() => {\n'use strict';", "(() => {\n'use strict';\n/*" + 'x'.repeat(200) + "*/"]] },
  'deadline-per-fetch': { js: [["const gen = S.gen, left = () => DL - (performance.now() - t0)", "t0 = performance.now(); const gen = S.gen, left = () => DL - (performance.now() - t0)"]] },
  'retry-on-non-network-failure': { js: [["e.net = r.status >= 500; throw e;", "e.net = true; throw e;"]] },
  'partial-reveal': { js: [["view.style.visibility = 'hidden'; view.inert = true; view.hidden = false;", "view.hidden = false;"]] },
  'stale-adopt': { js: [["alive = () => gen === S.gen && S.state === 'loading';", "alive = () => true;"]] },
  'no-abort': { js: [["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }", "function retire() { S.gen++; if (S.ctl) { S.ctl = null; } }"]] },
  'late-module-commits': { html: [["if(performance.now()-t0>=20000)return f(k,T);g++;window.__sgSeismicModes.open(t0)}", "g++;window.__sgSeismicModes.open(t0)}"],
    ["T='it took longer than 20 seconds';let g=0,s=null,tm=0;\nconst drop=()=>{clearTimeout(tm);if(s){s.onload=s.onerror=null;s.remove();s=null}};", "T='it took longer than 20 seconds';let g=0,s=null,tm=0;\nconst drop=()=>{clearTimeout(tm);if(s){s=null}};"],
    ["s.onload=()=>{if(k!==g)return;drop();if(!window.__sgSeismicModes)", "s.onload=()=>{drop();if(!window.__sgSeismicModes)"]] },
  'fail-relabelled-as-pass': { js: [["x.result === (x.pass ? 'enhanced peak consistent with ' + x.label : 'not established by this test'))", "true)"], ["<td>${b.pass ? '<b>' + sub(b.result) + '</b>' : b.result}</td>", "<td><b>enhanced peak consistent with ${sub(b.label)}</b></td>"]] },
  'six-rows': { js: [["<tbody>${B.map(row).join('')}</tbody>", "<tbody>${B.slice(0, 6).map(row).join('')}</tbody>"]] },
  'ambiguous-as-3S1': { js: [["${b.pass ? '<b>' + sub(b.result) + '</b>' : b.result}", "${b.pass ? '<b>' + sub(b.result.replace(' / 1S3 region (ambiguous)', '')) + '</b>' : b.result}"]] },
  'fail-as-absent': { js: [["`<tr><th scope=\"row\">${sub(b.label)}</th>", "`<tr data-x=\"${b.pass ? '' : (b.result = 'absent')}\"><th scope=\"row\">${sub(b.label)}</th>"]] },
  'background-swapped': { js: [["S.A = { ev: A.subarray(0, 1832), bg: A.subarray(1832) }", "S.A = { bg: A.subarray(0, 1832), ev: A.subarray(1832) }"]] },
  'frequency-shifted': { js: [["mhz = k => (S.J.grid.k0 + k) / S.J.grid.nfft * 1e3", "mhz = k => (S.J.grid.k0 + k + 1) / S.J.grid.nfft * 1e3"]] },
  'no-log-toggle': { js: [["r.addEventListener('change', () => { S.log = r.value === 'log'; draw(); })", "r.addEventListener('change', () => {})"]] },
  'no-hidden-stop': { js: [["document.addEventListener('visibilitychange', () => { if (document.hidden && S.state === 'loading')", "document.addEventListener('visibilitychange', () => { if (false)"]],
                      html: [["document.addEventListener('visibilitychange',()=>{if(document.hidden)stop(", "document.addEventListener('visibilitychange',()=>{if(false)stop("]] },
  'audio-added': { js: [["function retire() {", "new (window.AudioContext || window.webkitAudioContext)(); function retire() {"]] },
};
if (BREAK && !BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let jsServed = JS, htmlServed = HTML;
if (BREAK) { for (const [kind, list] of Object.entries(BREAKS[BREAK])) for (const [a, z] of list) {
  const b4 = kind === 'js' ? jsServed : htmlServed; const af = b4.replace(a, z); if (af === b4) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); }
  if (kind === 'js') jsServed = af; else htmlServed = af; } console.log(`BREAK applied (pattern found): ${BREAK}`); }
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };

// ---------- static: pins, reviewed values, independence from §6 and C5, budgets
const BASEC = '7f74e26804aef1177c0499323222da0a0670818d', git = f => execSync(`git -C ${ROOT} show ${BASEC}:${f}`, { maxBuffer: 1 << 26 });
for (const k of KEYS) ok(`0 pin ${k}`, sha256(FILE(k)) === PINS[k][2] && FILE(k).length === PINS[k][1]);
ok('0 SOURCE.json lists exactly the three files with the module’s pins', Object.keys(SRC.assets).length === 3 && KEYS.every(k => JSON.stringify(SRC.assets[PINS[k][0]]) === JSON.stringify([PINS[k][1], PINS[k][2]])));
ok('0 folder holds only the three files and SOURCE.json', fs.readdirSync(path.join(ROOT, DIR)).sort().join() === ['SOURCE.json', ...KEYS.map(k => PINS[k][0])].sort().join());
ok('0 results JSON pins the two data files', J.files.spectra[2] === PINS.spec[2] && J.files.envelope[2] === PINS.env[2]);
ok('0 all seven rows equal the reviewed result exactly', J.bands.length === 7 && RUN.peak_test.length === 7 && J.bands.every((b, i) => { const r = RUN.peak_test[i];
  return r.band === b.label && r.label === b.result && r.peak_mHz === b.peak_mHz && r.peak_nm_s2 === b.peak_nm_s2 && r.C1_dB === b.C1_dB && r.C2_dB === b.C2_dB; }));
ok('0 bands equal the frozen bands', J.bands.every((b, i) => { const f = BANDS.bands[i]; return f.id === b.id && f.band_lo_mHz === b.lo_mHz && f.band_hi_mHz === b.hi_mHz && f.rem1d_fobs_mHz === b.rem1d_mHz
  && Math.min(...f.published_singlets_mHz) === b.singlets_mHz[0] && Math.max(...f.published_singlets_mHz) === b.singlets_mHz[1]; }));
ok('0 five pass, two not established, the region ambiguous', J.bands.filter(b => b.pass).map(b => b.id).join() === '0S2,0S3,0S4,0S0,3S1'
  && J.bands.filter(b => !b.pass).map(b => b.result).join() === 'not established by this test,not established by this test'
  && J.bands[6].label === '3S1 / 1S3 region (ambiguous)' && J.bands[6].result === 'enhanced peak consistent with 3S1 / 1S3 region (ambiguous)');
const A = new Float32Array(new Uint8Array(FILE('spec')).buffer.slice(0)), E = new Float32Array(new Uint8Array(FILE('env')).buffer.slice(0));
const EV = A.subarray(0, 1832), BG = A.subarray(1832), F = k => (329 + k) / 1728000 * 1e3;
{ // independent recomputation of the frozen test (c6-mode-bands.json .test) from the served float32 spectra
  const inb = BANDS.bands.map(b => k => F(k) >= b.band_lo_mHz && F(k) <= b.band_hi_mHz), any = k => inb.some(t => t(k));
  let worst = 0; const rows = BANDS.bands.map((b, j) => { let i = -1; for (let k = 0; k < 1832; k++) if (inb[j](k) && (i < 0 || EV[k] > EV[i])) i = k;
    const fl = []; for (let k = 0; k < 1832; k++) { const f = F(k); if (!any(k) && ((f >= b.band_lo_mHz - 0.025 && f < b.band_lo_mHz) || (f > b.band_hi_mHz && f <= b.band_hi_mHz + 0.025))) fl.push(EV[k]); }
    fl.sort((x, y) => x - y); const med = fl.length % 2 ? fl[(fl.length - 1) / 2] : (fl[fl.length / 2 - 1] + fl[fl.length / 2]) / 2;
    const c1 = 20 * Math.log10(EV[i] / BG[i]), c2 = 20 * Math.log10(EV[i] / med); worst = Math.max(worst, Math.abs(c1 - J.bands[j].C1_dB), Math.abs(c2 - J.bands[j].C2_dB));
    return { f: F(i), pass: c1 >= 10 && c2 >= 15, n: fl.length }; });
  ok('0 the frozen test recomputed here from the float32 spectra gives the same seven peaks and decisions', rows.every((r, j) => Math.abs(r.f - J.bands[j].peak_mHz) < 1e-12 && r.pass === J.bands[j].pass && r.n >= 20) && worst < 1e-4, [worst, rows]);
  console.log('measured: largest dB difference float32 vs reviewed float64', worst.toExponential(2)); }
ok('0 spectra finite and positive; envelope min <= max', [...A].every(v => v > 0 && Number.isFinite(v)) && E.every((v, i) => Number.isFinite(v) && (i % 2 === 0 || v >= E[i - 1])));
{ const m = [...HTML.matchAll(/s\.src='signals-seismic-modes\.js\?v=(\d{12})';s\.integrity='([^']+)'/g)];
  ok('0 page SRI equals the module on disk (one loader, new key)', m.length === 1 && m[0][2] === sri(JS) && !git('signals.html').toString().includes(m[0][1]), m.map(x => x[1])); }
// SIGNALS tiles RC (17 Dec 2026): a frozen-file identity gate is kept as a historical row (the original comparison, made on the file as
// released before the tiles release, from Git objects) plus a current successor: the file is that released file plus only the reviewed
// tiles lifecycle delta (phase1/signals/tiles/reviewed-deltas.json). Accepted size caps are Chad's (17 Dec).
const TD = require('./signals/tiles/reviewed-deltas.cjs'), REL = f => require('child_process').execFileSync('git', ['-C', ROOT, 'show', `${TD.BASE}:${f}`], { maxBuffer: 1 << 26 });   // the release before SIGNALS tiles
for (const f of ['signals-seismic.js', 'signals-seismic-compare.js', 'phase1/signals/build_seismic.py', 'assets/signals/seismic/SOURCE.json'])
  ok(`0 ${f} byte-identical to the base` + (/^signals-/.test(f) ? ' (historical, as released before the tiles release)' : ''), sha256(/^signals-/.test(f) ? REL(f) : rd(f)) === sha256(git(f)));
for (const f of ['signals-seismic.js', 'signals-seismic-compare.js']) ok(`0 ${f} (current successor) = its released file plus only the reviewed tiles delta`, TD.reviewedOnly(f, REL(f), rd(f)));
ok('0 §6 asset folder unchanged', fs.readdirSync(path.join(ROOT, 'assets/signals/seismic')).sort().join() === execSync(`git -C ${ROOT} ls-tree --name-only ${BASEC} assets/signals/seismic/`).toString().trim().split('\n').map(x => x.split('/').pop()).sort().join()
  && fs.readdirSync(path.join(ROOT, 'assets/signals/seismic')).every(f => sha256(rd('assets/signals/seismic/' + f)) === sha256(git('assets/signals/seismic/' + f))));
ok('0 §6 and C5 loader lines unchanged (historical, as released before the tiles release)', REL('signals.html').toString().includes("s.src='signals-seismic.js?v=202612081900';s.integrity='sha384-ej8hoVCUqKiSB7uIGN2stn1d1gPBOmFigCmrKm/xJLku+ufgiiqAUY9RR4V09hfe'")
  && REL('signals.html').toString().includes("s.src='signals-seismic-compare.js?v=202612122010';s.integrity='sha384-2C4WpoOgEpf7kwJXGg5dby8n8CXT/KIG/ODWC1v9tShmgTv3F8OjW+IC8z6D8XyH'"));
for (const [id, f] of [['ss-open', 'signals-seismic.js'], ['sc-open', 'signals-seismic-compare.js']]) ok(`0 ${id} loader (current successor): released loader plus only the tiles cancel hook; its pin is the module on disk`, TD.loaderNorm(TD.loaderOf(HTML, id)) === TD.loaderNorm(TD.loaderOf(REL('signals.html'), id)) && TD.loaderOf(HTML, id).includes(sri(rd(f))));
// 0-insertions, 0-html, 0-sources are historical gates (15 Dec 2026, C7 radar preview): measured on the reviewed pair 12b9297 / 7f74e26 in
// phase1/signals/historical-gates.cjs (same predicates and caps; HIST_FAULT controls; missing history fails). This tree's growth against 7f74e26
// is printed below for information only.
for (const r of require('./signals/historical-gates.cjs').run('seismicmodes')) ok(r.name, r.pass, r.info);
ok('0 module reads no other section’s state; no audio', !/__sgSeismicState|__sgSeismicCompare|__sgSchumann/.test(jsServed) && !/AudioContext|<audio|\.flac|\.mp3|\.wav/.test(jsServed));
ok('0 no audio file in the folder', fs.readdirSync(path.join(ROOT, DIR)).every(f => !/\.(flac|wav|mp3|ogg)$/.test(f)));
const g = { html: Buffer.byteLength(HTML) - git('signals.html').length, sources: rd('sources.html').length - git('sources.html').length, source: rd(DIR + 'SOURCE.json').length };
console.log('information: this tree against 7f74e26: signals.html growth', g.html, 'B; sources.html growth', g.sources, 'B; SOURCE.json', g.source, 'B; files', KEYS.map(k => PINS[k][1]).join(' / '), 'B');
ok('0 SOURCE.json within 3,500 B', g.source <= BUDGET.source, g.source);
ok('0 data files within their caps', PINS.spec[1] <= BUDGET.spec && PINS.env[1] <= BUDGET.env && PINS.json[1] <= BUDGET.json);
ok('0 sources.html names the result, the ambiguity and the limits', /consistent with ₀S₂, ₀S₃, ₀S₄, ₀S₀ and the ₃S₁ \/ ₁S₃ region \(ambiguous\); ₂S₁ and ₁S₂ not established by this test/.test(rd('sources.html').toString())
  && /not Schumann resonances/.test(rd('sources.html').toString()) && /no forecast/.test(rd('sources.html').toString()));

async function page(opts = {}) {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1200, height: 900 } }); const p = await ctx.newPage();
  const log = { mod: 0, a: {}, bytes: {}, aborted: 0, other: [] }, errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('requestfailed', r => { if (/assets\/signals\/seismic-modes\//.test(r.url()) && /ABORTED/.test((r.failure() || {}).errorText || '')) log.aborted++; });
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis|earthscope|usgs\.gov/, r => r.abort());
  let js = opts.js || jsServed; const jOver = opts.jOver ? Buffer.from(opts.jOver) : null;
  if (jOver) js = js.replace(PINS.json[2], sha256(jOver)).replace(`"${PINS.json[0]}",${PINS.json[1]},`, `"${PINS.json[0]}",${jOver.length},`);
  await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: htmlServed.replace(/(s\.src='signals-seismic-modes\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(js)}'`) }));
  await p.route(/signals-seismic-modes\.js(\?|$)/, async r => { log.mod++; log.bytes.mod = Buffer.byteLength(js);
    if (opts.delayModule) await new Promise(z => setTimeout(z, opts.delayModule));
    try { await r.fulfill({ contentType: 'application/javascript', body: js }); } catch (e) { /* page gone */ } });
  p.on('request', r => { if (/signals-seismic(-compare)?\.js|assets\/signals\/seismic\//.test(r.url())) log.other.push(r.url().split('/').pop().split('?')[0]); });
  let fails = opts.netFail || 0;
  await p.route(/assets\/signals\/seismic-modes\//, async r => { const f = r.request().url().split('/').pop().split('?')[0]; const k = KEYS.find(x => PINS[x][0] === f) || f;
    log.a[f] = (log.a[f] || 0) + 1;
    if (opts.netFail && k === 'spec' && fails > 0) { fails--; return r.abort('failed'); }
    if (opts.status && k === opts.status[0]) return r.fulfill({ status: opts.status[1], body: 'x' });
    let body = (jOver && k === 'json') ? jOver : rd(DIR + f);
    if (opts.delay && opts.delay[k]) await new Promise(z => setTimeout(z, opts.delay[k]));
    if (opts.tamper === k) { body = Buffer.from(body); body[body.length - 5] ^= 1; }
    log.bytes[f] = body.length;
    try { await r.fulfill({ body, contentType: f.endsWith('.json') ? 'application/json' : 'application/octet-stream' }); } catch (e) { /* page gone */ } });
  if (opts.init) await p.addInitScript(opts.init);
  await p.goto(BASE + '/signals.html?design=full'); await p.waitForTimeout(250);
  return { b, p, log, errs };
}
const St = p => p.evaluate(() => window.__sgSeismicModesState ? { ...window.__sgSeismicModesState } : null);
const settle = (p, ms = 30000) => p.waitForFunction(() => window.__sgSeismicModesState && window.__sgSeismicModesState.state !== 'loading', null, { timeout: ms });
const ready = p => p.waitForFunction(() => window.__sgSeismicModesState && window.__sgSeismicModesState.state === 'ready', null, { timeout: 25000 });
const shown = p => p.evaluate(() => { const v = document.getElementById('nm-view'); return !v.hidden && getComputedStyle(v).visibility !== 'hidden' && !v.inert && v.children.length > 0; });
const sum = log => Object.values(log.bytes).reduce((x, y) => x + y, 0);

(async () => {
  ok('P the button describes the first use: 4 files, about 0.04 MB', HTML.includes('>Earth ringing for days after Tohoku 2011 (first use: 4 files, about 0.04 MB)</button>'));
  ok('P Not Schumann note and the static intro are on the page before loading', /id="nm-schumann"><b>Not Schumann resonances:<\/b>/.test(HTML) && /<a href="#schumann">Schumann resonances \(section 8\)<\/a>/.test(HTML) && /not live; no sound/.test(HTML));
  // 1. nothing before the click; first open
  { const { b, p, log, errs } = await page();
    await p.waitForTimeout(600); ok('1a nothing fetched before the click', log.mod === 0 && Object.keys(log.a).length === 0, log);
    ok('1b view hidden, no state', !(await shown(p)) && (await St(p)) === null);
    const t0 = Date.now(); await p.click('#nm-open'); await ready(p).catch(() => {});
    const s = await St(p); ok('1c ready', s && s.state === 'ready', s);
    ok('1d exactly the module and the three pinned files, once each; no §6 or C5 request', log.mod === 1 && Object.keys(log.a).sort().join() === KEYS.map(k => PINS[k][0]).sort().join()
      && Object.values(log.a).every(n => n === 1) && log.other.length === 0, log);
    const total = sum(log); console.log('measured: module', log.bytes.mod, 'B; first open', total, 'B in', log.mod + Object.values(log.a).length, 'requests;', Date.now() - t0, 'ms');
    ok('1e four requests', log.mod + Object.values(log.a).reduce((x, y) => x + y, 0) === BUDGET.requests);
    ok('1f first open within 45,000 B', total <= BUDGET.open, total);
    ok('1g module within 16,000 B', log.bytes.mod <= BUDGET.module, log.bytes.mod);
    ok('1h all parts shown at once', await shown(p) && await p.$$eval('#nm-view canvas', c => c.length) === 2 && await p.$$eval('#nm-table tbody tr', r => r.length) === 7);
    ok('1i no page errors', errs.length === 0, errs);
    ok('1j status: 5 of 7 bands pass', /5 of 7 search bands pass the frozen test/.test(await p.textContent('#nm-status')));
    // 2. table: seven rows, exactly the reviewed values at display rounding, labels as §5.4
    const rows = await p.$$eval('#nm-table tbody tr', r => r.map(x => [...x.children].map(c => c.textContent)));
    const fx = (v, d) => v.toFixed(d).replace('-', '−');
    ok('2a seven rows with the reviewed values and labels', rows.length === 7 && rows.every((r, i) => { const b = J.bands[i];
      return r[0] === sub(b.label) && r[4] === b.peak_mHz.toFixed(4) && r[5] === fx(b.C1_dB, 1) && r[6] === fx(b.C2_dB, 1) && r[7] === sub(b.result)
        && r[2] === (b.singlets_mHz[0] === b.singlets_mHz[1] ? b.singlets_mHz[0].toFixed(4) : `${b.singlets_mHz[0].toFixed(4)}–${b.singlets_mHz[1].toFixed(4)}`) && r[3].startsWith(b.rem1d_mHz.toFixed(4)); }), rows);
    ok('2b nicknames only for ₀S₂ and ₀S₀', rows.map(r => r[1]).join('|') === 'football mode||||||breathing mode|' || rows.map(r => r[1]).join('|') === 'football mode|||||breathing mode|', rows.map(r => r[1]));
    const txt = (await p.innerText('#seismic')).replace(/\s+/g, ' ');
    for (const [name, re] of [['pass label', /enhanced peak consistent with ₀S₂/], ['region label', /enhanced peak consistent with ₃S₁ \/ ₁S₃ region \(ambiguous\)/],
      ['not established twice', /not established by this test[\s\S]*not established by this test/], ['failure is not absence', /“not established by this test” does not mean absent/],
      ['not identification', /not a unique identification or a significance level/], ['one station', /One station, one 120-hour window, one vertical channel/],
      ['not a forecast', /A past earthquake, not a forecast/], ['no sound', /No sound\./], ['background not quiet', /not quiet \(magnitude 6\.3–6\.5 earthquakes, 6–7 March\)/],
      ['aftershock disclosed', /M6\.5 aftershock, 12 Mar 01:47 UTC/], ['start after origin', /Starts 6 h 14 min after the earthquake \(05:46:24 UTC, 11 March\)/],
      ['taper disclosed', /tapers both ends to zero/], ['units', /nm\/s² \(window-averaged for decaying signals\)/], ['bands not identifications', /Band names name search regions, not identifications/],
      ['ambiguity note', /The ₃S₁ band also contains ₁S₃, so it is labelled only as an ambiguous region \(the singlet range shown is ₃S₁’s\)/], ['nothing modelled', /Nothing modelled is drawn as observed/], ['Not Schumann', /Not Schumann resonances/]])
      ok('2c wording: ' + name, re.test(txt));
    for (const [name, re] of [['no "detected"', /\bdetect(ed|s|ion)\b/i], ['no "proves"', /\bprov(es|en)\b/i], ['no prediction claim', /\bpredict(s|ed|ion)?\b/i], ['no "identified as"', /\bidentified\b/i]])
      ok('2d wording: ' + name, !re.test(txt), (txt.match(re) || [])[0]);
    // 3. readout: on the grid, from the served float32 values, with the band's result
    for (const j of [0, 1, 4, 6]) { const b = J.bands[j], k = Math.round(b.peak_mHz / 1e3 * 1728000) - 329;
      await p.focus('#nm-spec'); await p.keyboard.press('Home'); const s0 = (await St(p)).sel; let n = k - s0;
      for (; n >= 50; n -= 50) await p.keyboard.press('PageDown'); for (; n > 0; n--) await p.keyboard.press('ArrowRight');
      const s3 = await St(p), rdt = await p.textContent('#nm-read');
      ok(`3 readout at the ${b.id} peak`, s3.sel === k && rdt.startsWith(`${F(k).toFixed(4)} mHz`) && rdt.includes(`after the earthquake ${EV[k].toPrecision(3)} nm/s², a week before ${BG[k].toPrecision(3)} nm/s²`)
        && rdt.includes(`search band: ${sub(b.result)}`), [s3.sel, k, rdt]); }
    { await p.focus('#nm-spec'); await p.keyboard.press('Home'); const a = (await St(p)).sel; await p.keyboard.press('End'); const z = (await St(p)).sel;
      ok('3b Home/End span 0.2–1.2 mHz on the grid', F(a) >= 0.2 && F(a - 1) < 0.2 && F(z) <= 1.2 && F(z + 1) > 1.2, [F(a), F(z)]); }
    // 4. linear by default, log toggle labelled
    const yl = () => p.textContent('#nm-ys'); const y1 = await yl(); ok('4a linear by default, axis from 0', (await St(p)).log === false && /²0 nm\/s²$/.test(y1), y1);
    await p.check('input[name=nm-sc][value=log]'); const y2 = await yl(); ok('4b log toggle', (await St(p)).log === true && y2 !== y1 && !/²0 nm\/s²$/.test(y2), y2);
    // 5. close and reopen: three data files again, no module refetch
    await p.click('#nm-close'); const s5 = await St(p);
    ok('5a close: idle, nothing shown, button back with the reopen wording', s5.state === 'idle' && /^Closed\./.test(await p.textContent('#nm-status')) && !(await shown(p)) && (await p.textContent('#nm-open')) === 'Show Earth ringing again (3 data files, about 0.03 MB)');
    const before = { ...log.a }; await p.click('#nm-open'); await ready(p);
    ok('5b reopen: the three pinned files again, no module refetch', log.mod === 1 && KEYS.every(k => log.a[PINS[k][0]] === before[PINS[k][0]] + 1), log);
    await b.close(); }
  // 6. independence: §6 and the C5 comparison opened first keep their own requests; this view adds only its own four
  { const { b, p, log } = await page(); const t = []; p.on('request', r => { if (/assets\/signals\/seismic|signals-seismic/.test(r.url())) t.push(r.url().split('/').pop().split('?')[0]); });
    await p.click('#ss-open'); await p.waitForFunction(() => window.__sgSeismicState && ['ready', 'visual-only', 'text-only', 'failed'].includes(window.__sgSeismicState.state), null, { timeout: 30000 });
    await p.click('#sc-open'); await p.waitForFunction(() => window.__sgSeismicCompareState && window.__sgSeismicCompareState.state === 'ready', null, { timeout: 25000 });
    const n0 = t.length; await p.click('#nm-open'); await ready(p); const mine = t.slice(n0);
    ok('6a after §6 and C5: its own four requests only', mine.length === 4 && mine.includes('signals-seismic-modes.js') && mine.every(f => f === 'signals-seismic-modes.js' || KEYS.some(k => PINS[k][0] === f)), mine);
    ok('6b all three views shown together', await p.evaluate(() => ['ss-view', 'sc-view', 'nm-view'].every(id => !document.getElementById(id).hidden)));
    await p.click('#nm-close'); ok('6c closing this view leaves §6 and C5 as they were', await p.evaluate(() => window.__sgSeismicCompareState.state === 'ready' && !document.getElementById('ss-view').hidden));
    await b.close(); }
  // 7. faults
  const bad = { ...J, bands: J.bands.map((x, i) => i === 1 ? { ...x, pass: true, result: 'enhanced peak consistent with 2S1' } : x) };
  for (const [name, opts, want] of [['tampered spectra', { tamper: 'spec' }, { state: 'failed', tries: 1, why: /spectra file does not match its fingerprint/ }],
    ['tampered five-day file', { tamper: 'env' }, { state: 'failed', tries: 1, why: /five-day file does not match its fingerprint/ }],
    ['404 results file', { status: ['json', 404] }, { state: 'failed', tries: 1, why: /HTTP 404/ }],
    ['schema mismatch', { jOver: JSON.stringify({ ...J, schema: 'x' }) }, { state: 'failed', tries: 1, why: /expected shape/ }],
    ['a failed band relabelled as a pass', { jOver: JSON.stringify(bad) }, { state: 'failed', tries: 1, why: /expected shape/ }],
    ['six bands', { jOver: JSON.stringify({ ...J, bands: J.bands.slice(0, 6) }) }, { state: 'failed', tries: 1, why: /expected shape/ }],
    ['one network failure', { netFail: 1 }, { state: 'ready', tries: 2 }],
    ['two network failures', { netFail: 2 }, { state: 'failed', tries: 2 }]]) {
    const { b, p } = await page(opts); await p.click('#nm-open'); await settle(p);
    const s = await St(p); ok(`7 ${name}`, s.state === want.state && s.tries === want.tries && (!want.why || want.why.test(s.why)) && (want.state === 'ready') === (await shown(p)), s);
    if (want.state === 'failed') ok(`7 ${name}: nothing shown, try again`, !(await shown(p)) && (await p.textContent('#nm-open')) === 'Try again' && /Nothing is shown/.test(await p.textContent('#nm-status')));
    await b.close(); }
  // 8. one absolute deadline: module 12 s + body 10 s fails at 20 s from the click
  { const { b, p } = await page({ delayModule: 12000, delay: { json: 10000 } }); const c0 = Date.now(); await p.click('#nm-open');
    await p.waitForFunction(() => window.__sgSeismicModesState && window.__sgSeismicModesState.state === 'failed', null, { timeout: 30000 }).catch(() => {});
    const s = await St(p); ok('8 one deadline from the click (module + body)', s && s.state === 'failed' && /20 seconds/.test(s.why) && Date.now() - c0 < 21500 && !(await shown(p)), [s, Date.now() - c0]);
    await p.waitForTimeout(2500); ok('8b nothing revealed afterwards', !(await shown(p))); await b.close(); }
  // 9. late module: arrives after the loader's deadline: nothing opens
  { const { b, p, log } = await page({ delayModule: 21000 }); await p.click('#nm-open'); await p.waitForTimeout(20500);
    ok('9a loader timed out', /longer than 20 seconds/.test(await p.textContent('#nm-status')));
    await p.waitForTimeout(3000); const s = await St(p);
    ok('9b late module does nothing', (!s || s.state === 'idle') && !(await shown(p)) && Object.keys(log.a).length === 0, [s, log.a]); await b.close(); }
  // 10. delayed body, then close: never revealed; the request was aborted
  { const { b, p, log } = await page({ delay: { json: 4000 } }); await p.click('#nm-open');
    await p.waitForFunction(() => window.__sgSeismicModesState && window.__sgSeismicModesState.state === 'loading', null, { timeout: 15000 });
    await p.evaluate(() => window.__sgSeismicModes.close()); const g1 = (await St(p)).gen;
    await p.waitForTimeout(5000); ok('10a delayed body after close: nothing revealed', (await St(p)).state === 'idle' && !(await shown(p)) && (await St(p)).gen === g1);
    ok('10b the old request was aborted', log.aborted >= 1, log.aborted); await b.close(); }
  // 10c/10d. delayed hashing (all bodies already read): after Close nothing is revealed; after Close and reopen only the new load commits
  const SLOW = () => { const d = crypto.subtle.digest.bind(crypto.subtle); crypto.subtle.digest = async (a, x) => { if (window.__slow) await new Promise(z => setTimeout(z, window.__slow)); return d(a, x); }; };
  { const { b, p } = await page({ init: SLOW }); await p.evaluate(() => { window.__slow = 3000; }); await p.click('#nm-open');
    await p.waitForFunction(() => window.__sgSeismicModesState && window.__sgSeismicModesState.state === 'loading', null, { timeout: 15000 }); await p.waitForTimeout(1500);
    await p.evaluate(() => window.__sgSeismicModes.close()); await p.waitForTimeout(4000);
    ok('10c delayed hash after close: nothing revealed', (await St(p)).state === 'idle' && !(await shown(p)), await St(p)); await b.close(); }
  { const { b, p } = await page({ init: SLOW }); await p.click('#nm-open'); await ready(p); await p.click('#nm-close');
    await p.evaluate(() => { window.__slow = 3000; window.__sgSeismicModes.open(performance.now()); });
    await p.waitForTimeout(400); await p.evaluate(() => { window.__slow = 0; window.__sgSeismicModes.close(); window.__sgSeismicModes.open(performance.now()); });
    await ready(p); const g0 = (await St(p)).gen; await p.waitForTimeout(3500);
    ok('10d delayed hash after reopen: only the new generation committed', (await St(p)).state === 'ready' && (await St(p)).gen === g0 && await p.$$eval('#nm-view canvas', c => c.length) === 2 && await p.$$eval('#nm-close', c => c.length) === 1);
    await b.close(); }
  // 11. prepared inert before it is unhidden
  { const { b, p } = await page({ init: () => { window.__rec = []; new MutationObserver(rs => { for (const r of rs) if (r.target.id === 'nm-view') window.__rec.push([r.attributeName, r.oldValue]); })
      .observe(document, { subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ['hidden', 'inert'] }); } });
    await p.click('#nm-open'); await ready(p);
    const { rec, fin } = await p.evaluate(() => ({ rec: window.__rec, fin: { hidden: document.getElementById('nm-view').getAttribute('hidden'), inert: document.getElementById('nm-view').getAttribute('inert') } }));
    const nv = i => { const [a] = rec[i]; const j = rec.findIndex((r, k) => k > i && r[0] === a); return j < 0 ? fin[a] : rec[j][1]; };
    const ih = rec.findIndex((r, i) => r[0] === 'hidden' && r[1] !== null && nv(i) === null), ii = rec.findIndex((r, i) => r[0] === 'inert' && r[1] === null && nv(i) !== null);
    ok('11 prepared inert before it is unhidden', ii >= 0 && ih >= 0 && ii < ih, rec); await b.close(); }
  // 12. hidden page while loading stops; pagehide releases
  { const { b, p } = await page({ delay: { json: 3000 } }); await p.click('#nm-open');
    await p.waitForFunction(() => window.__sgSeismicModesState && window.__sgSeismicModesState.state === 'loading', null, { timeout: 15000 });
    await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
    ok('12a hidden page stops the load', (await St(p)).state === 'idle' && /hidden/.test(await p.textContent('#nm-status')));
    await p.waitForTimeout(3500); ok('12b nothing revealed after it', !(await shown(p))); await b.close(); }
  { const { b, p } = await page(); await p.click('#nm-open'); await ready(p);
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
    ok('12c pagehide releases the view', (await St(p)).state === 'idle' && !(await shown(p)) && /Stopped when you left/.test(await p.textContent('#nm-status'))); await b.close(); }
  // 13. one controller per page: a late duplicate evaluation changes nothing
  { const { b, p, log, errs } = await page(); await p.click('#nm-open'); await ready(p);
    await p.evaluate(() => { window.__c1 = window.__sgSeismicModes; }); const s0 = await St(p);
    await p.evaluate(t => { const s = document.createElement('script'); s.textContent = t; document.head.appendChild(s); }, jsServed);
    const s1 = await St(p);
    ok('13a re-evaluation: same controller, still ready, generation unchanged', await p.evaluate(() => window.__sgSeismicModes === window.__c1) && s1.state === 'ready' && s1.gen === s0.gen && await shown(p), [s0, s1]);
    await p.evaluate(() => window.__sgSeismicModes.close()); await p.click('#nm-open'); await ready(p);
    ok('13b reopen after it: one generation more per open/close, no module refetch', (await St(p)).gen === s0.gen + 2 && log.mod === 1, [await St(p), log.mod]);
    ok('13c no page error', errs.length === 0, errs); await b.close(); }
  // 14. narrow screen: the table scrolls inside its box or wraps; no page error
  { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis/, r => r.abort());
    await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: htmlServed.replace(/(s\.src='signals-seismic-modes\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(jsServed)}'`) }));
    await p.route(/signals-seismic-modes\.js(\?|$)/, r => r.fulfill({ contentType: 'application/javascript', body: jsServed }));
    await p.goto(BASE + '/signals.html?design=full'); await p.click('#nm-open'); await ready(p);
    ok('14 phone width: ready, canvases sized, no page error', await p.evaluate(() => [...document.querySelectorAll('#nm-view canvas')].every(c => c.width > 100)) && errs.length === 0, errs);
    await p.screenshot({ path: '/tmp/c6-phone.png', fullPage: false }); await b.close(); }
  console.log(`signals-seismic-modes-ui: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e.stack); process.exit(1); });
