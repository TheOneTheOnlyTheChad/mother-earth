/* Signals §6 comparison (C5: II.MBAR beside II.SUR) — signals-c5-build branch preview, 12 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-seismic-compare-ui.test.cjs [base-url]   (static server on the repo, default 127.0.0.1:8899)
 * Expectations are recomputed here from the committed files (envelopes read as float32, marks and offsets from the comparison JSON),
 * not taken from the module. Contract: docs/concepts/SIGNALS-C5-SECOND-STATION-ASSESSMENT.md rev 2.1 §8.2-§10 (D1-D9).
 * BREAK=<name> edits the served module or page (signals.html's integrity is restamped for the served module); the edit must apply
 * (else exit 2) and the suite must fail. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'); const { execSync } = require('child_process');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const DIR = 'assets/signals/seismic/', rd = f => fs.readFileSync(path.join(ROOT, f));
const JS = rd('signals-seismic-compare.js').toString(), HTML = rd('signals.html').toString(), SRC = JSON.parse(rd(DIR + 'SOURCE.json'));
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const PINS = JSON.parse(JS.match(/const PINS = (\{.*\});/)[1]).files, KEYS = ['sur', 'mbar', 'cmp'];
const FILE = k => rd(DIR + PINS[k][0]), CMP = JSON.parse(FILE('cmp'));
const BUDGET = { open: 78800, requests: 4, module: 18000, deadline: 20000 };   // §9 / D8: 78,800 B and 4 requests binding; module 18,000 B: P1, recommended by GPT (preview review 12 Dec), Chad's decision
const BREAKS = {
  'eager-load': { js: [["EXPORT('__sgSeismicCompare', Object.freeze({", "setTimeout(() => open(performance.now()), 0); EXPORT('__sgSeismicCompare', Object.freeze({"]] },
  // R1 (GPT preview review): the reviewed controller, with no single-controller guard and replaceable exports
  'controller-replaceable': { js: [["if ('__sgSeismicCompare' in window || '__sgSeismicCompareState' in window) return;", ""], ["Object.defineProperty(window, k, { value: v, writable: false, configurable: false, enumerable: true })", "(window[k] = v)"]] },
  'no-single-guard': { js: [["if ('__sgSeismicCompare' in window || '__sgSeismicCompareState' in window) return;", ""]] },
  'parent-state-read': { js: [["const btn = $('sc-open')", "const parentState = window.__sgSeismicState && window.__sgSeismicState.state; const btn = $('sc-open')"]] },
  'sur-envelope-unpinned': { js: [["KEYS.forEach((k, i) => { if (hs[i] !== PINS.files[k][2])", "KEYS.forEach((k, i) => { if (k !== 'sur' && hs[i] !== PINS.files[k][2])"]] },
  'request-count-not-four': { js: [["return Promise.all(KEYS.map(async k => {", "fetch(DIR + PINS.files.cmp[0], { cache: 'no-cache' }); return Promise.all(KEYS.map(async k => {"]] },
  'no-hash': { js: [["if (hs[i] !== PINS.files[k][2]) throw", "if (false) throw"]] },
  'schema-unchecked': { js: [["  if (!ok) throw new Error('the comparison file does not have the expected shape');", "  void ok;"]] },
  'budget-over': { js: [["(() => {\n'use strict';", "(() => {\n'use strict';\n/*" + 'x'.repeat(4000) + "*/"]] },
  'deadline-per-fetch': { js: [["const gen = S.gen, left = () => DEADLINE_MS - (performance.now() - t0)", "t0 = performance.now(); const gen = S.gen, left = () => DEADLINE_MS - (performance.now() - t0)"]] },
  'retry-on-non-network-failure': { js: [["e.net = r.status >= 500; throw e;", "e.net = true; throw e;"]] },
  'partial-reveal': { js: [["view.style.visibility = 'hidden'; view.inert = true; view.hidden = false;", "view.hidden = false;"]] },
  'stale-adopt': { js: [["alive = () => gen === S.gen && S.state === 'loading';", "alive = () => true;"]] },
  'no-abort': { js: [["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }", "function retire() { S.gen++; if (S.ctl) { S.ctl = null; } }"]] },
  'late-module-commits': { html: [["if(performance.now()-t0>=20000)return f(k,'it took longer than 20 seconds');g++;window.__sgSeismicCompare.open(t0)}", "g++;window.__sgSeismicCompare.open(t0)}"], ["const drop=()=>{clearTimeout(tm);if(s){s.onload=s.onerror=null;s.remove();s=null}};\nconst f=(k,w)=>{if(k!==g)return;g++;drop();b.disabled=false;b.textContent='Try again';st.textContent='Couldn’t load the comparison ('", "const drop=()=>{clearTimeout(tm);if(s){s=null}};\nconst f=(k,w)=>{if(k!==g)return;g++;drop();b.disabled=false;b.textContent='Try again';st.textContent='Couldn’t load the comparison ('"], ["s.onload=()=>{if(k!==g)return;drop();if(!window.__sgSeismicCompare)", "s.onload=()=>{drop();if(!window.__sgSeismicCompare)"]] },
  'predicted-shown-as-pick': { js: [["`<span class=\"sc-ml\" style=\"left:calc(${(m.t_s / 36).toFixed(4)}% + 3px);top:${{ P: 2, S: 18, A: 34 }[m.kind]}px\">${m.label}</span>`", "`<span class=\"sc-ml\" style=\"left:calc(${(m.t_s / 36).toFixed(4)}% + 3px);top:${{ P: 2, S: 18, A: 34 }[m.kind]}px\">${m.label.replace(' (predicted)', ' arrival')}</span>`"]] },
  'observed-trigger-drawn': { js: [["const mk = k => C.marks[k].map(", "const mk = k => C.marks[k].concat([{ kind: 'T', label: 'automatic trigger', t_s: C.marks[k][0].t_s - 1 }]).map("]] },
  'scale-unlabelled': { js: [["<label><input type=\"radio\" name=\"sc-scale\" id=\"sc-s-own\" value=\"own\"> Each trace scaled to its own peak (amplitudes not comparable)</label>", "<label><input type=\"radio\" name=\"sc-scale\" id=\"sc-s-own\" value=\"own\"> Zoom</label>"]] },
  'counts-mixed-with-velocity': { js: [["const mms = v => (v * 1e3).toPrecision(3).replace('-', '−');", "const mms = v => (v * 5.69e9).toPrecision(3).replace('-', '−');"]] },
  'station-labels-swapped': { js: [["return `${k === 'sur' ? 'Sutherland' : 'Mbarara'} ${utc(", "return `${k === 'sur' ? 'Mbarara' : 'Sutherland'} ${utc("]] },
  'utc-offset-shifted': { js: [["const part = k => { const z = st(k), b = Math.floor(t - z.t0_s), e = S.E[k];", "const part = k => { const z = { ...st(k), t0_s: 0 }, b = Math.floor(t - z.t0_s), e = S.E[k];"], ["for (let b = Math.max(0, Math.floor(ta - t0)); b < DUR && t0 + b < tb; b++)", "for (let b = Math.max(0, Math.floor(ta - 0)); b < DUR && 0 + b < tb; b++)"]] },
  'readout-instant': { js: [["UTC: lowest ${mms(e[2 * b])}, highest ${mms(e[2 * b + 1])} mm/s within this second`; };", "UTC: ${mms(e[2 * b + 1])} mm/s at ${utc(t, 1)}`; };"]] },
  'overlap-note-missing': { js: [["<li>Aftershocks: from about", "<li hidden>Aftershocks: from about"]] },
  'distance-only-claim': { js: [["<li>The recordings differ for more than distance alone: the paths, the instruments, the sites and their responses differ too.</li>", "<li>The only difference between the recordings is the distance.</li>"]] },
  'source-location-claim': { js: [["<li>Two stations don’t locate the earthquake:", "<li>Together the two stations locate the earthquake:"]] },
  'timing-accuracy-claim': { js: [["Absolute UTC accuracy is not independently established at either station.", "Both clocks are verified to the millisecond."]] },
  'live-wording': { js: [["<li>Not live: a fixed historical hour, 6 February 2023.</li>", "<li>Live: updated continuously.</li>"]] },
  'no-hidden-stop': { js: [["document.addEventListener('visibilitychange', () => { if (document.hidden && S.state === 'loading')", "document.addEventListener('visibilitychange', () => { if (false)"]],
                      html: [["document.addEventListener('visibilitychange',()=>{if(document.hidden)stop(", "document.addEventListener('visibilitychange',()=>{if(false)stop("]] },
};
if (BREAK && !BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let jsServed = JS, htmlServed = HTML;
if (BREAK) { for (const [kind, list] of Object.entries(BREAKS[BREAK])) for (const [a, z] of list) {
  const b4 = kind === 'js' ? jsServed : htmlServed; const af = b4.replace(a, z); if (af === b4) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); }
  if (kind === 'js') jsServed = af; else htmlServed = af; } console.log(`BREAK applied (pattern found): ${BREAK}`); }
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };

// ---------- static: pins, §6 preserved byte for byte, independent expectations
const MAIN = '9cb17b1bd8ba563cc15d6936be70e4741d397068', git = f => execSync(`git -C ${ROOT} show ${MAIN}:${f}`, { maxBuffer: 1 << 26 });
for (const k of KEYS) ok(`pin ${k}`, sha256(FILE(k)) === PINS[k][2] && FILE(k).length === PINS[k][1]);
ok('pins agree with SOURCE.mbar and the comparison JSON', PINS.mbar[2] === SRC.mbar.assets.mbar_vel.sha256 && PINS.cmp[2] === SRC.mbar.assets.compare.sha256
  && CMP.stations[0].file[2] === PINS.sur[2] && CMP.stations[1].file[2] === PINS.mbar[2]);
ok('SUR envelope pin equals §6’s own pin', PINS.sur[2] === SRC.assets.vel.sha256);
// SIGNALS tiles RC (17 Dec 2026): a frozen-file identity gate is kept as a historical row (the original comparison, made on the file as
// released before the tiles release, from Git objects) plus a current successor: the file is that released file plus only the reviewed
// tiles lifecycle delta (phase1/signals/tiles/reviewed-deltas.json). Accepted size caps are Chad's (17 Dec).
const TD = require('./signals/tiles/reviewed-deltas.cjs'), REL = f => require('child_process').execFileSync('git', ['-C', ROOT, 'show', `${TD.BASE}:${f}`], { maxBuffer: 1 << 26 });   // the release before SIGNALS tiles
ok('§6 module byte-identical to main (historical, as released before the tiles release)', sha256(REL('signals-seismic.js')) === sha256(git('signals-seismic.js')));
ok('§6 module (current successor) = its released file plus only the reviewed tiles delta', TD.reviewedOnly('signals-seismic.js', REL('signals-seismic.js'), rd('signals-seismic.js')));
for (const f of ['vel', 'counts', 'grid', 'data', 'audio', 'pexc']) ok(`§6 asset ${f} byte-identical to main`, sha256(rd(DIR + SRC.assets[f].file)) === sha256(git(DIR + SRC.assets[f].file)));
{ const m = [...HTML.matchAll(/s\.src='signals-seismic-compare\.js\?v=(\d{12})';s\.integrity='([^']+)'/g)];   // the file on disk, not the restamped copy the routes serve
  ok('page SRI for the comparison module equals the module file on disk (one loader)', m.length === 1 && m[0][2] === sri(JS) && m[0][1] !== '202612121800', m.map(x => x[1])); }
ok('§6 loader line unchanged (historical, as released before the tiles release)', REL('signals.html').toString().includes("s.src='signals-seismic.js?v=202612081900';s.integrity='sha384-ej8hoVCUqKiSB7uIGN2stn1d1gPBOmFigCmrKm/xJLku+ufgiiqAUY9RR4V09hfe'"));
ok('§6 loader (current successor): released loader plus only the tiles cancel hook; its pin is the module on disk', TD.loaderNorm(TD.loaderOf(HTML, 'ss-open')) === TD.loaderNorm(TD.loaderOf(REL('signals.html'), 'ss-open')) && TD.loaderOf(HTML, 'ss-open').includes(sri(rd('signals-seismic.js'))));
ok('comparison module does not read §6 state', !/__sgSeismicState|__sgSeismic\./.test(jsServed));
ok('no automatic trigger in the comparison file', !/trigger/i.test(FILE('cmp').toString()));
const E = { sur: new Float32Array(new Uint8Array(FILE('sur')).buffer.slice(0)), mbar: new Float32Array(new Uint8Array(FILE('mbar')).buffer.slice(0)) };
const T0 = { sur: CMP.stations[0].t0_s, mbar: CMP.stations[1].t0_s };
ok('station offsets as measured', Math.abs(T0.sur - 0.019536) < 1e-9 && Math.abs(T0.mbar - 0.019538) < 1e-9 && CMP.stations[1].samples_per_bin === 40 && CMP.stations[0].samples_per_bin === 20, T0);
const p2 = n => String(n).padStart(2, '0');
const utc = (t, dp) => { const q = 10 ** dp, x = Math.round((4500 + t) * q) / q, h = Math.floor(x / 3600), m = Math.floor((x - 3600 * h) / 60); return `${p2(h)}:${p2(m)}:${(x - 3600 * h - 60 * m).toFixed(dp).padStart(dp ? 3 + dp : 2, '0')}`; };
const mms = v => (v * 1e3).toPrecision(3).replace('-', '−');
const htmlGrowth = Buffer.byteLength(HTML) - git('signals.html').length;   // bytes, not characters (the page has non-ASCII text)

async function page(opts = {}) {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1200, height: 900 } }); const p = await ctx.newPage();
  const log = { mod: 0, parent: 0, a: {}, bytes: {}, aborted: 0, order: [] }, errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('requestfailed', r => { if (/assets\/signals\/seismic\//.test(r.url()) && /ABORTED/.test((r.failure() || {}).errorText || '')) log.aborted++; });
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis|earthscope|usgs\.gov/, r => r.abort());
  let js = opts.js || jsServed; const cmpOver = opts.cmpOver ? Buffer.from(opts.cmpOver) : null;
  if (cmpOver) js = js.replace(PINS.cmp[2], sha256(cmpOver)).replace(`"${PINS.cmp[0]}",${PINS.cmp[1]},`, `"${PINS.cmp[0]}",${cmpOver.length},`);
  await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: htmlServed.replace(/(s\.src='signals-seismic-compare\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(js)}'`) }));
  await p.route(/signals-seismic-compare\.js(\?|$)/, async r => { log.mod++; log.bytes.mod = Buffer.byteLength(js); log.order.push('mod');
    if (opts.delayModule) await new Promise(z => setTimeout(z, opts.delayModule));
    try { await r.fulfill({ contentType: 'application/javascript', body: js }); } catch (e) { /* page gone */ } });
  await p.route(/signals-seismic\.js(\?|$)/, async r => { log.parent++; if (opts.parentFail) return r.abort(); r.continue(); });
  let fails = opts.netFail || 0;
  await p.route(/assets\/signals\/seismic\//, async r => { const f = r.request().url().split('/').pop().split('?')[0]; const k = KEYS.find(x => PINS[x][0] === f) || f;
    log.a[f] = (log.a[f] || 0) + 1; log.order.push(k);
    if (opts.netFail && k === 'mbar' && fails > 0) { fails--; return r.abort('failed'); }
    if (opts.status && k === opts.status[0]) return r.fulfill({ status: opts.status[1], body: 'x' });
    let body = (cmpOver && k === 'cmp') ? cmpOver : rd(DIR + f);
    if (opts.delay && opts.delay[k]) await new Promise(z => setTimeout(z, opts.delay[k]));
    if (opts.tamper === k) { body = Buffer.from(body); body[body.length - 5] ^= 1; }
    log.bytes[f] = body.length;
    try { await r.fulfill({ body, contentType: f.endsWith('.json') ? 'application/json' : 'application/octet-stream' }); } catch (e) { /* page gone */ } });
  if (opts.init) await p.addInitScript(opts.init);
  await p.goto(BASE + '/signals.html?design=full'); await p.waitForTimeout(250);
  return { b, p, log, errs };
}
const St = p => p.evaluate(() => window.__sgSeismicCompareState ? { ...window.__sgSeismicCompareState } : null);
const settle = (p, ms = 30000) => p.waitForFunction(() => window.__sgSeismicCompareState && ['ready', 'failed', 'idle'].includes(window.__sgSeismicCompareState.state) && window.__sgSeismicCompareState.state !== 'loading', null, { timeout: ms });
const shown = p => p.evaluate(() => { const v = document.getElementById('sc-view'); return !v.hidden && getComputedStyle(v).visibility !== 'hidden' && !v.inert && v.children.length > 0; });
const sum = log => Object.values(log.bytes).reduce((x, y) => x + y, 0);

(async () => {
ok('P2 the page button describes the first use: 4 files, about 0.08 MB', HTML.includes('>Compare with a second station (first use: 4 files, about 0.08 MB)</button>'));
  // 1. nothing before the click; first open: exactly four requests within budget
  { const { b, p, log, errs } = await page();
    await p.waitForTimeout(600); ok('1a nothing fetched before the click', log.mod === 0 && Object.keys(log.a).length === 0 && log.parent === 0, log);
    ok('1b view hidden, no state', !(await shown(p)) && (await St(p)) === null);
    const t0 = Date.now(); await p.click('#sc-open'); await p.waitForFunction(() => window.__sgSeismicCompareState && window.__sgSeismicCompareState.state === 'ready', null, { timeout: 25000 }).catch(() => {});
    const s = await St(p); ok('1c ready', s && s.state === 'ready', s);
    const files = Object.keys(log.a).sort().join(), want = [PINS.sur[0], PINS.mbar[0], PINS.cmp[0]].sort().join();
    ok('1d exactly the module and the three pinned files, once each', log.mod === 1 && files === want && Object.values(log.a).every(n => n === 1) && log.parent === 0, log);
    const total = sum(log); console.log('measured: module', log.bytes.mod, 'open total', total, 'requests', log.mod + Object.values(log.a).length, 'ms', Date.now() - t0);
    ok('1e four requests', log.mod + Object.values(log.a).reduce((x, y) => x + y, 0) === BUDGET.requests);
    ok('1f open within 78,800 B', total <= BUDGET.open, total);
    ok('1g module within its cap', log.bytes.mod <= BUDGET.module, log.bytes.mod);
    ok('1h view shown at once (all parts)', await shown(p) && await p.$$eval('#sc-view canvas', c => c.length) === 2 && !!(await p.$('#sc-delays')) && !!(await p.$('#sc-table')));
    ok('1i no page errors', errs.length === 0, errs);
    // 2. wording
    const txt = (await p.innerText('#seismic')).replace(/\s+/g, ' ');   // visible text only
    for (const [name, re] of [['predicted, not picks', /model predictions, not picks/], ['more than distance', /differ for more than distance alone/],
      ['aftershock overlap', /from about 01:34 UTC at Mbarara and 01:38 UTC at Sutherland/], ['no location', /Two stations don’t locate the earthquake/],
      ['timing', /Absolute UTC accuracy is not independently established at either station/], ['not live', /Not live: a fixed historical hour/],
      ['bins 20/40', /20 samples at Sutherland, 40 at Mbarara/], ['surface nominal speed', /nominal 3\.0 km\/s \(a speed, not a pick\)/],
      ['own sample times', /each at its own sample times/], ['scale labels', /each trace scaled to its own peak \(amplitudes not comparable\)/i]])
      ok('2 wording: ' + name, re.test(txt));
    ok('2b first-sample times to 0.1 ms', /first sample 01:15:00\.0195 UTC/.test(txt) && (txt.match(/first sample 01:15:00\.0195 UTC/g) || []).length === 2);
    // 3. marks: three per station, labelled predicted, at the JSON times
    const mk = await p.evaluate(() => ['sur', 'mbar'].map(k => [...document.getElementById('sc-cv-' + k).parentElement.querySelectorAll('.sc-mark')].map(e => parseFloat(e.style.left))));
    const ml = await p.$$eval('#sc-view .sc-ml', e => e.map(x => x.textContent));
    ok('3a three marks per station at the JSON times', ['sur', 'mbar'].every((k, i) => mk[i].length === 3 && CMP.marks[k].every((m, j) => Math.abs(mk[i][j] - m.t_s / 36) < 1e-3)), mk);
    ok('3b every mark labelled predicted', ml.length === 6 && ml.every(t => / \(predicted\)$/.test(t)), ml);
    // 4. readout: one-second bins on each station's own t0, values from the files
    for (const sel of [0, 593, 1898, 3599]) {
      await p.focus('#sc-cv-mbar'); await p.keyboard.press('Home'); for (let i = 0; i < Math.floor(sel / 60); i++) await p.keyboard.press('PageDown'); for (let i = 0; i < sel % 60; i++) await p.keyboard.press('ArrowRight');
      const s2 = await St(p), rdt = await p.textContent('#sc-read'), t = s2.sel + 0.5;
      const part = (k, name) => { const bb = Math.floor(t - T0[k]); return `${name} ${utc(T0[k] + bb, 3)}–${utc(T0[k] + bb + 1, 3)} UTC: lowest ${mms(E[k][2 * bb])}, highest ${mms(E[k][2 * bb + 1])} mm/s within this second`; };
      ok(`4 readout at second ${sel}`, s2.sel === sel && rdt.includes(part('sur', 'Sutherland')) && rdt.includes(part('mbar', 'Mbarara')) && /nearest prediction: .* \(predicted\) at /.test(rdt), [s2.sel, rdt]);
    }
    // 5. scale: shared by default, then per trace
    const yl = async () => p.evaluate(() => ['sur', 'mbar'].map(k => document.getElementById('sc-y-' + k).textContent));
    let y = await yl(); ok('5a shared scale by default', (await St(p)).scale === 'shared' && y[0] === y[1] && /shared scale/.test(await p.textContent('#sc-scalemsg')), y);
    await p.check('#sc-s-own'); y = await yl(); ok('5b per-trace scale labelled', (await St(p)).scale === 'own' && y[0] !== y[1] && /not comparable/.test(await p.textContent('#sc-scalemsg')), y);
    // 6. close and reopen: the module is not fetched again; only the three files
    await p.click('#sc-close'); const s6 = await St(p);
    ok('6a close: idle, nothing shown, button back', s6.state === 'idle' && !(await shown(p)) && !(await p.isHidden('#sc-open')) && /Closed/.test(await p.textContent('#sc-status')), s6);
    ok('6a2 P2: after Close the button describes the reopen (3 data files), not the first use', (await p.textContent('#sc-open')) === 'Compare with a second station again (3 data files, about 0.06 MB)', await p.textContent('#sc-open'));
    const before = { ...log.a }; await p.click('#sc-open'); await p.waitForFunction(() => window.__sgSeismicCompareState.state === 'ready', null, { timeout: 25000 });
    ok('6b reopen: the three pinned files again, no module refetch', log.mod === 1 && KEYS.every(k => log.a[PINS[k][0]] === before[PINS[k][0]] + 1), log);
    await b.close(); }
  // 7. §6 opened first: each keeps its own requests; §6 first open unchanged
  { const { b, p, log } = await page();
    const t = []; p.on('request', r => { if (/assets\/signals\/seismic\/|signals-seismic/.test(r.url())) t.push(r.url().split('/').pop().split('?')[0]); });
    await p.click('#ss-open'); await p.waitForFunction(() => window.__sgSeismicState && ['ready', 'visual-only', 'text-only', 'failed'].includes(window.__sgSeismicState.state), null, { timeout: 30000 });
    const six = t.slice(); ok('7a §6 first open: its module and four files only', six.length === 5 && six.includes('signals-seismic.js') && !six.some(f => /compare|mbar/.test(f)), six);
    await p.click('#sc-open'); await p.waitForFunction(() => window.__sgSeismicCompareState && window.__sgSeismicCompareState.state === 'ready', null, { timeout: 25000 });
    const cmp = t.slice(six.length); ok('7b comparison after §6: its own four requests', cmp.length === 4 && cmp.includes('signals-seismic-compare.js') && cmp.filter(f => f === PINS.sur[0]).length === 1, cmp);
    await b.close(); }
  // 8. §6 failed first: the comparison is unaffected
  { const { b, p } = await page({ parentFail: true });
    await p.click('#ss-open'); await p.waitForTimeout(1500);
    await p.click('#sc-open'); await p.waitForFunction(() => window.__sgSeismicCompareState && window.__sgSeismicCompareState.state === 'ready', null, { timeout: 25000 }).catch(() => {});
    ok('8 comparison ready after a §6 load failure', (await St(p) || {}).state === 'ready'); await b.close(); }
  // 9. faults: tamper (no retry), 404 (no retry), schema, one network failure (one retry), two (fail)
  for (const [name, opts, want] of [['tampered Mbarara file', { tamper: 'mbar' }, { state: 'failed', tries: 1, why: /does not match its fingerprint/ }],
    ['tampered Sutherland file', { tamper: 'sur' }, { state: 'failed', tries: 1, why: /Sutherland file does not match its fingerprint/ }],
    ['404 comparison file', { status: ['cmp', 404] }, { state: 'failed', tries: 1, why: /HTTP 404/ }],
    ['schema mismatch', { cmpOver: JSON.stringify({ ...CMP, schema: 'x' }) }, { state: 'failed', tries: 1, why: /expected shape/ }],
    ['one network failure', { netFail: 1 }, { state: 'ready', tries: 2 }],
    ['two network failures', { netFail: 2 }, { state: 'failed', tries: 2 }]]) {
    const { b, p } = await page(opts); await p.click('#sc-open'); await settle(p);
    const s = await St(p); ok(`9 ${name}`, s.state === want.state && s.tries === want.tries && (!want.why || want.why.test(s.why)) && (want.state === 'ready') === (await shown(p)), s);
    if (want.state === 'failed') ok(`9 ${name}: nothing shown, try again`, !(await shown(p)) && (await p.textContent('#sc-open')) === 'Try again' && /Nothing is shown/.test(await p.textContent('#sc-status')));
    await b.close(); }
  // 10. one absolute deadline: module 12 s + body 10 s fails at 20 s from the click
  { const { b, p } = await page({ delayModule: 12000, delay: { cmp: 10000 } }); const c0 = Date.now(); await p.click('#sc-open');
    await p.waitForFunction(() => window.__sgSeismicCompareState && window.__sgSeismicCompareState.state === 'failed', null, { timeout: 30000 }).catch(() => {});
    const s = await St(p); ok('10 one deadline from the click (module + body)', s && s.state === 'failed' && /20 seconds/.test(s.why) && Date.now() - c0 < 21500 && !(await shown(p)), [s, Date.now() - c0]);
    await p.waitForTimeout(2500); ok('10b nothing revealed afterwards', !(await shown(p))); await b.close(); }
  // 11. late module: arrives after the loader's deadline: nothing opens
  { const { b, p, log } = await page({ delayModule: 21000 }); await p.click('#sc-open'); await p.waitForTimeout(20500);
    ok('11a loader timed out', /longer than 20 seconds/.test(await p.textContent('#sc-status')));
    await p.waitForTimeout(3000); const s = await St(p);
    ok('11b late module does nothing', (!s || s.state === 'idle') && !(await shown(p)) && Object.keys(log.a).length === 0, [s, log.a]); await b.close(); }
  // 12. delayed body, then close: the stale load never reveals; reopen commits only the new one
  { const { b, p, log } = await page({ delay: { cmp: 4000 } }); await p.click('#sc-open');
    await p.waitForFunction(() => window.__sgSeismicCompareState && window.__sgSeismicCompareState.state === 'loading', null, { timeout: 15000 });
    await p.evaluate(() => window.__sgSeismicCompare.close()); const g1 = (await St(p)).gen;
    await p.waitForTimeout(5000); ok('12a delayed body after close: nothing revealed', (await St(p)).state === 'idle' && !(await shown(p)) && (await St(p)).gen === g1);
    ok('12b the old request was aborted', log.aborted >= 1, log.aborted);
    await b.close(); }
  { const { b, p } = await page({ init: () => { const d = crypto.subtle.digest.bind(crypto.subtle); crypto.subtle.digest = async (a, x) => { if (window.__slow) await new Promise(z => setTimeout(z, window.__slow)); return d(a, x); }; } });
    await p.click('#sc-open'); await p.waitForFunction(() => window.__sgSeismicCompareState.state === 'ready', null, { timeout: 25000 }); await p.click('#sc-close');
    await p.evaluate(() => { window.__slow = 3000; window.__sgSeismicCompare.open(performance.now()); });
    await p.waitForTimeout(400); await p.evaluate(() => { window.__slow = 0; window.__sgSeismicCompare.close(); window.__sgSeismicCompare.open(performance.now()); });
    await p.waitForFunction(() => window.__sgSeismicCompareState.state === 'ready', null, { timeout: 25000 }); const g = (await St(p)).gen;
    await p.waitForTimeout(3500); ok('12c delayed hash after reopen: only the new generation committed', (await St(p)).state === 'ready' && (await St(p)).gen === g && await p.$$eval('#sc-view canvas', c => c.length) === 2);
    await b.close(); }
  { const { b, p } = await page({ init: () => { const d = crypto.subtle.digest.bind(crypto.subtle); crypto.subtle.digest = async (a, x) => { if (window.__slow) await new Promise(z => setTimeout(z, window.__slow)); return d(a, x); }; } });
    await p.evaluate(() => { window.__slow = 3000; }); await p.click('#sc-open');
    await p.waitForFunction(() => window.__sgSeismicCompareState && window.__sgSeismicCompareState.state === 'loading', null, { timeout: 15000 }); await p.waitForTimeout(1500);
    await p.evaluate(() => window.__sgSeismicCompare.close()); await p.waitForTimeout(4000);
    ok('12d delayed hash after close (no reopen): nothing revealed', (await St(p)).state === 'idle' && !(await shown(p)), await St(p)); await b.close(); }
  { const { b, p } = await page({ init: () => { window.__rec = []; new MutationObserver(rs => { for (const r of rs) if (r.target.id === 'sc-view') window.__rec.push([r.attributeName, r.oldValue]); })
      .observe(document, { subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ['hidden', 'inert'] }); } });
    await p.click('#sc-open'); await p.waitForFunction(() => window.__sgSeismicCompareState && window.__sgSeismicCompareState.state === 'ready', null, { timeout: 25000 });
    const { rec, fin } = await p.evaluate(() => ({ rec: window.__rec, fin: { hidden: document.getElementById('sc-view').getAttribute('hidden'), inert: document.getElementById('sc-view').getAttribute('inert') } }));
    const nv = i => { const [a] = rec[i]; const j = rec.findIndex((r, k) => k > i && r[0] === a); return j < 0 ? fin[a] : rec[j][1]; };   // each record's new value
    const ih = rec.findIndex((r, i) => r[0] === 'hidden' && r[1] !== null && nv(i) === null), ii = rec.findIndex((r, i) => r[0] === 'inert' && r[1] === null && nv(i) !== null);
    ok('12e prepared inert before it is unhidden', ii >= 0 && ih >= 0 && ii < ih, rec); await b.close(); }
  // 13. hidden page while loading stops; pagehide stops
  { const { b, p } = await page({ delay: { cmp: 3000 } }); await p.click('#sc-open');
    await p.waitForFunction(() => window.__sgSeismicCompareState && window.__sgSeismicCompareState.state === 'loading', null, { timeout: 15000 });
    await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
    ok('13a hidden page stops the load', (await St(p)).state === 'idle' && /hidden/.test(await p.textContent('#sc-status')));
    await p.waitForTimeout(3500); ok('13b nothing revealed after it', !(await shown(p))); await b.close(); }
  { const { b, p } = await page(); await p.click('#sc-open'); await p.waitForFunction(() => window.__sgSeismicCompareState.state === 'ready', null, { timeout: 25000 });
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
    ok('13c pagehide releases the view', (await St(p)).state === 'idle' && !(await shown(p)) && /Stopped when you left/.test(await p.textContent('#sc-status'))); await b.close(); }
  // 14. its own t0: a fixture with Mbarara's first sample at +0.5 s moves only Mbarara's bins
  { const over = JSON.parse(JSON.stringify(CMP)); over.stations[1].t0_s = 0.5; const { b, p } = await page({ cmpOver: JSON.stringify(over) });
    await p.click('#sc-open'); await p.waitForFunction(() => window.__sgSeismicCompareState.state === 'ready', null, { timeout: 25000 });
    await p.focus('#sc-cv-sur'); await p.keyboard.press('Home'); for (let i = 0; i < 10; i++) await p.keyboard.press('PageDown');
    const rdt = await p.textContent('#sc-read');
    ok('14 each station on its own t0', rdt.includes('Sutherland 01:25:00.020–01:25:01.020 UTC') && rdt.includes('Mbarara 01:25:00.500–01:25:01.500 UTC'), rdt);
    await b.close(); }
  // 16. R1: one controller per page. A repeated or late evaluation of the module (a retired script finishing after a replacement
  // load) must not replace the controller, add listeners, or let a retired load reveal; reopen works with one handler.
  const HOLD = () => { window.__held = []; window.__hold = false; const d = crypto.subtle.digest.bind(crypto.subtle);
    crypto.subtle.digest = (...a) => window.__hold ? new Promise(res => window.__held.push(() => d(...a).then(res))) : d(...a);
    window.__release = () => { const h = window.__held.splice(0); h.forEach(f => f()); return h.length; }; };
  const dup = (p, src) => p.evaluate(t => { const s = document.createElement('script'); s.textContent = t; document.head.appendChild(s); }, src);
  for (const how of ['close', 'pagehide']) {
    const { b, p, log, errs } = await page({ init: HOLD });
    await p.evaluate(() => { window.__hold = true; }); await p.click('#sc-open');
    await p.waitForFunction(() => window.__held.length >= 3, null, { timeout: 15000 });
    await p.evaluate(() => { window.__c1 = window.__sgSeismicCompare; window.__s1 = window.__sgSeismicCompareState; });
    await dup(p, jsServed);   // the late duplicate evaluation, while load A holds its hashes
    const same = await p.evaluate(() => window.__sgSeismicCompare === window.__c1 && window.__sgSeismicCompareState === window.__s1);
    ok(`16a ${how}: a duplicate evaluation during a load keeps the same controller and state`, same);
    if (how === 'close') await p.evaluate(() => window.__sgSeismicCompare.close());
    else await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
    const n = await p.evaluate(() => window.__release()); await p.waitForTimeout(1500);
    ok(`16b ${how}: the retired load never reveals after its hashes complete`, n >= 3 && (await St(p)).state === 'idle' && !(await shown(p)), [n, await St(p), await shown(p)]);
    const before = { ...log.a }, g0 = (await St(p)).gen;
    await p.evaluate(() => { window.__hold = false; }); await p.click('#sc-open', { timeout: 5000 }).catch(() => {}); await settle(p).catch(() => {});
    const s1 = await St(p);
    ok(`16c ${how}: reopen works with one controller and one handler (one generation, three files once)`, s1.state === 'ready' && await shown(p) && s1.gen === g0 + 1
      && KEYS.every(k => log.a[PINS[k][0]] === before[PINS[k][0]] + 1) && log.mod === 1 && await p.evaluate(() => window.__sgSeismicCompare === window.__c1), [s1, g0, log.a, before]);
    ok(`16d ${how}: no page error`, errs.length === 0, errs); await b.close(); }
  { const { b, p, log, errs } = await page(); await p.click('#sc-open'); await settle(p);
    await p.evaluate(() => { window.__c1 = window.__sgSeismicCompare; }); const s0 = await St(p);
    await dup(p, jsServed);
    const s1 = await St(p);
    ok('16e re-evaluation when ready: same controller, still ready and shown, generation unchanged', await p.evaluate(() => window.__sgSeismicCompare === window.__c1)
      && s1.state === 'ready' && s1.gen === s0.gen && await shown(p), [s0, s1]);
    await p.evaluate(() => window.__sgSeismicCompare.close());
    ok('16f after re-evaluation, Close hides the view and the state is idle', (await St(p)).state === 'idle' && !(await shown(p)));
    await p.click('#sc-open', { timeout: 5000 }).catch(() => {}); await settle(p).catch(() => {});
    ok('16g reopen after re-evaluation: ready, one generation more, no extra module request', (await St(p)).state === 'ready' && (await St(p)).gen === s0.gen + 2 && log.mod === 1 && await shown(p), [await St(p), log.mod]);
    ok('16h no page error', errs.length === 0, errs); await b.close(); }
  console.log('measured: signals.html growth', htmlGrowth, 'B (cap 2,500)');
  // 15 is a historical gate (13 Dec 2026, C7 preview): measured on the reviewed pair f5aa961 / 9cb17b1 in phase1/signals/historical-gates.cjs
  // (same ≤ 2,500 B test; HIST_FAULT control; missing history fails). The growth printed above is this tree against the old base, for information.
  for (const r of require('./signals/historical-gates.cjs').run('seismiccompare')) ok(r.name, r.pass, r.info);
  { const g1 = rd('sources.html').length - git('sources.html').length, g2 = rd(DIR + 'SOURCE.json').length - git(DIR + 'SOURCE.json').length;   // bytes (§9)
    console.log('information: sources.html growth', g1, 'B against 9cb17b1 (15b is historical); SOURCE.json growth', g2, 'B (cap 4,000)');
    // 15b is a historical gate (13 Dec 2026, C6 RC): sources.html growth > 0 and ≤ 4,000 B, measured on f5aa961 / 9cb17b1 by run('seismiccompare') above;
    // the growth printed here is this tree against the old base, for information only.
    ok('15c SOURCE.json growth above 0 and within 4,000 B', g2 > 0 && g2 <= 4000, g2); }
  console.log(`signals-seismic-compare-ui: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e.stack); process.exit(1); });
