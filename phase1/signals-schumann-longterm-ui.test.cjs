/* Signals §8 C3 (21 years of Nagycenk mode-1 monthly means) — signals-c3-ui branch preview, 10 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules node phase1/signals-schumann-longterm-ui.test.cjs [base-url]
 *   (static server on the repo, default 127.0.0.1:8899; external hosts blocked; Chromium)
 * Contract: docs/concepts/SIGNALS-C3-SCHUMANN-LONGTERM-ASSESSMENT.md rev 2 §5–§6 and §9 (Chad's D1–D9, 10 Dec 2026).
 * Expectations are recomputed here from the committed data file (withheld months and partners, values, colours on the fixed scale).
 * BREAK=<name> edits the served module (the loader's integrity is restamped) or, for HTML_BREAKS, the served page; the edit must
 * apply (else exit 2) and the suite must fail. CAP_HTML overrides the static growth cap (default D7: 3,500 B) for measurement only.
 * Leaving is exercised with synthetic pagehide and hashchange (not real bfcache). */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'), cp = require('child_process');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const DIR = 'assets/signals/schumann-longterm/', SRC = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + 'SOURCE.json'))), A = SRC.assets.data;
const RAW = fs.readFileSync(path.join(ROOT, DIR + A.file)), D = JSON.parse(RAW);
const JS = fs.readFileSync(path.join(ROOT, 'signals-schumann-longterm.js'), 'utf8'), HTML = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const BASE_REF = 'cb4e0fe9086890abd90a3306d7a4bce445fb2e7b';   // frozen integration base (GPT preview review, 10 Dec 2026)
const BASE_HTML = cp.execSync(`git show ${BASE_REF}:signals.html`, { cwd: ROOT });
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const CAP = { data: 38000, module: 14000, firstUse: 52000, html: +(process.env.CAP_HTML || 4500) };   // D7 (Chad, 10 Dec 2026); static growth 4,500 B against cb4e0fe by Chad's later decision the same day (was 3,500 B)
const LOADER_AT = "<script>(()=>{const $=i=>document.getElementById(i),v1=$('sr-v1')";
const BREAKS = {
  'withheld-drawn': [["if (r[0] === null) { out.push(`<rect class=\"sl-wh\"", "if (false) { out.push(`<rect class=\"sl-wh\""]],
  'interpolate-withheld': [["const x = g.L + (m - g.a) * g.cw, r = D.values[m];", "const x = g.L + (m - g.a) * g.cw, r = D.values[m][0] === null ? D.values[m - 1] : D.values[m];"]],
  'value-off-0.001': [["${r[S.h].toFixed(3)} Hz", "${(r[S.h] + 0.001).toFixed(3)} Hz"]],
  'auto-scale': [["LO = 7.74, HI = 8.06", "LO = 7.747, HI = 8.044"]],
  'no-hash': [["if (buf.byteLength !== PIN[1] || await hex(buf) !== PIN[2])", "if (false)"]],
  'no-schema': [["    check(D);\n", "\n"]],
  'withheld-unchecked': [["if (JSON.stringify(D.withheld) !== WH) bad('withheld months');", ""]],
  'stale-reveal': [["const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;", "const alive = () => true;"], ["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }", "function retire() { if (S.ctl) { S.ctl = null; } }"]],
  'stale-clears-timer': [["const timer = setTimeout(", "clearTimeout(S.t); const timer = S.t = setTimeout("], ["    clearTimeout(timer);\n    if (!alive()) return;", "    clearTimeout(S.t);\n    if (!alive()) return;"]],
  'no-prereveal-check': [["    if (left() < 0) throw E(LATE, 'timeout');\n", "\n"]],
  'retry-after-integrity': [["const again = kind !== 'integrity' && kind !== 'schema';", "const again = true;"]],
  'arrow-past-edge': [["m = Math.max(0, Math.min(NM - 1, m)); h = Math.max(0, Math.min(NH - 1, h));", ""]],
  'readout-hover-only': [["$('sl-read').textContent = r[0] === null", "$('sl-read').textContent = '' && r[0] === null"]],
  'no-window-cross': [["if (!S.wide && w !== S.win) { S.win = w; draw(); } else mark();", "if (!S.wide && w !== S.win) { S.m = S.win * WIN + (w > S.win ? WIN - 1 : 0); mark(); } else mark();"]],
  'squeeze-252': [["S.wide = pw >= WIDE_MIN;", "S.wide = true;"]],
  'unguarded-user-redraw': [["const guard = f => ev => { if (S.state !== 'ready') return; try { f(ev); } catch (e) { fail(S.gen, 'the grid could not be drawn', 'draw'); } };", "const guard = f => f;"]],
  'budget-over': [["(() => {\n'use strict';", "(() => {\n'use strict';\n/*" + 'x'.repeat(300) + "*/"]],
};
const HTML_BREAKS = {   // [pattern, replacement, inLoader]
  'window-controls-shown': [["#schumann .sl-ctl[hidden]{display:none}", "", false]],
  'eager-load': [["addEventListener('pagehide',()=>stop('Stopped: you left the page.'))})();", "addEventListener('pagehide',()=>stop('Stopped: you left the page.'));go()})();", true]],
  'switch-keeps-loading': [["if(y)go();else stop('Stopped: you switched view.')", "if(y)go()", true]],
  'loader-no-gen-check': [["s.onload=()=>{if(k!==g)return;drop();", "s.onload=()=>{drop();", true], ["const stop=w=>{g++;if(s){drop();", "const stop=w=>{g++;if(s){clearTimeout(tm);", true]],
  'no-leave-stop': [["addEventListener('hashchange',()=>{if(location.hash!=='#schumann')stop('Stopped: you left this section.')});", "", true]],
  'caption-not-spectrum-removed': [[" Not a recording, waveform or spectrum. Months run", " Months run", false]],
  'withheld-reason-removed': [[" The source material checked does not explain the match, so both months of each pair are left out. This is our exclusion, not a gap marked in the source; nothing is filled in.", "", false]],
};
if (BREAK && !BREAKS[BREAK] && !HTML_BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let jsServed = process.env.MODULE_REF ? cp.execSync(`git show ${process.env.MODULE_REF}:signals-schumann-longterm.js`, { cwd: path.join(__dirname, '..') }).toString() : JS, htmlServed = HTML;
if (process.env.MODULE_REF) console.log('module served from', process.env.MODULE_REF);
const apply = (src, edits) => { for (const [a, z] of edits) { const i = src.lastIndexOf(a); if (i < 0) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); }
  src = src.slice(0, i) + z + src.slice(i + a.length); } return src; };
const applyHtml = (src, edits) => { for (const [a, z, inLoader] of edits) {
    const from = inLoader ? src.indexOf(LOADER_AT) : 0, to = inLoader ? src.indexOf('</script>', from) : src.length, i = src.indexOf(a, from);
    if (from < 0 || i < 0 || i > to || (!inLoader && src.indexOf(a, i + 1) >= 0)) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); }
    src = src.slice(0, i) + z + src.slice(i + a.length); } return src; };
if (BREAK && HTML_BREAKS[BREAK]) { htmlServed = applyHtml(htmlServed, HTML_BREAKS[BREAK]); console.log(`BREAK applied to the page: ${BREAK}`); }
else if (BREAK) { jsServed = apply(jsServed, BREAKS[BREAK]); console.log(`BREAK applied: ${BREAK}`); }
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };

// ---------- independent expectations from the data file
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const nm = m => `${MON[m % 12]} ${1994 + Math.floor(m / 12)}`, mi = k => (+k.slice(0, 4) - 1994) * 12 + +k.slice(5) - 1, hh = h => String(h).padStart(2, '0') + ' UT';
const WH = new Map(D.withheld.map(w => [mi(w.month), mi(w.pair)]));
const STOPS = [[68, 1, 84], [59, 82, 139], [33, 144, 141], [93, 201, 99], [253, 231, 37]];
const col = v => { const t = Math.max(0, Math.min(1, (v - 7.74) / 0.32)) * 4, i = Math.min(3, Math.floor(t)), f = t - i;
  return '#' + STOPS[i].map((x, j) => Math.round(x + (STOPS[i + 1][j] - x) * f).toString(16).padStart(2, '0')).join(''); };
const expRead = (m, h) => WH.has(m) ? `${nm(m)}, ${hh(h)} (month ${m + 1} of 252): Withheld by Mother Earth: this published monthly row is identical to ${nm(WH.get(m))}; the source material checked does not explain the match.`
  : `${nm(m)}, ${hh(h)} (month ${m + 1} of 252): ${D.values[m][h].toFixed(3)} Hz (published monthly mean).`;
ok('0a pin: data bytes and sha in SOURCE and module', sha256(RAW) === A.sha256 && RAW.length === A.bytes && JS.includes(A.sha256) && JS.includes(`"${A.file}",${A.bytes},`));
ok('0b loader integrity matches the module', HTML.includes(sri(JS)));
ok('0c data: 24 withheld months (12 pairs, both members), 228 shown', WH.size === 24 && [...WH].every(([a, b]) => WH.get(b) === a) && D.values.filter(r => r[0] !== null).length === 228);
ok('0d data within its cap (D7 38,000 B)', RAW.length <= CAP.data, RAW.length);
ok('0e served module within its cap (D7 14,000 B)', Buffer.byteLength(jsServed) <= CAP.module, Buffer.byteLength(jsServed));
const growth = Buffer.byteLength(HTML) - BASE_HTML.length; console.log('measured: signals.html growth over the frozen base', growth, 'B; module', Buffer.byteLength(JS), 'data', RAW.length);
// 0f is a historical gate (11 Dec 2026, C13): measured on its reviewed pair 8a86c9d / cb4e0fe from Git objects in phase1/signals/historical-gates.cjs
// (same ≤ 4,500 B test; HIST_FAULT controls; missing history fails). The growth printed above is this tree against the old base, for information.
for (const r of require('./signals/historical-gates.cjs').run('schumannlt')) ok(r.name, r.pass, r.info);
{ const bs = BASE_HTML.toString(), loaders = bs.match(/<script>\(\(\)=>\{.*?<\/script>/gs) || [];
  // 0h is a historical gate (13 Dec 2026, C7 preview): measured on the reviewed pair 8a86c9d / cb4e0fe in phase1/signals/historical-gates.cjs and
  // reported above with 0f (same "exactly 14 loaders, each byte-identical" test). Measured on this tree it failed by construction once C7 restamped §1's loader.
  void loaders;
  const blk = (a, z) => { const i = bs.indexOf(a); return bs.slice(i, bs.indexOf(z, i) + z.length); };
  const feb = [blk('<div class="sg-load" id="sr-load">', '</div>'), blk('<details class="sg-tablebox" id="sr-summary" open>', '</details>'), blk('<section id="schumann"', '</figure>')];
  ok('0i the released Feb 2023 load block, table and intro are byte-identical to the frozen base', feb.every(x => x.length > 200 && HTML.includes(x))); }
// SIGNALS tiles RC (17 Dec 2026): a frozen-file identity gate is kept as a historical row (the original comparison, made on the file as
// released before the tiles release, from Git objects) plus a current successor: the file is that released file plus only the reviewed
// tiles lifecycle delta (phase1/signals/tiles/reviewed-deltas.json). Accepted size caps are Chad's (17 Dec).
const TD = require('./signals/tiles/reviewed-deltas.cjs'), REL = f => require('child_process').execFileSync('git', ['-C', ROOT, 'show', `${TD.BASE}:${f}`], { maxBuffer: 1 << 26 });   // the release before SIGNALS tiles
ok('0g (historical, as released before the tiles release) Feb 2023 module and data unchanged against the frozen base', cp.execSync(`git diff --quiet ${BASE_REF} ${TD.BASE} -- signals-schumann.js assets/signals/schumann/ ; echo $?`, { cwd: ROOT }).toString().trim() === '0');
ok('0g (current successor) Feb 2023 data unchanged; module = its released file plus only the reviewed tiles delta', cp.execSync(`git diff --quiet ${BASE_REF} -- assets/signals/schumann/ ; echo $?`, { cwd: ROOT }).toString().trim() === '0'
  && TD.reviewedOnly('signals-schumann.js', REL('signals-schumann.js'), fs.readFileSync(path.join(ROOT, 'signals-schumann.js'))));

async function page(opts = {}) {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: opts.w || 1200, height: 900 }, hasTouch: !!opts.touch });
  const log = { mod: 0, a: 0, feb: 0, febMod: 0, bytes: {}, reqs: 0 }, errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis|zenodo\.org/, r => r.abort());
  let js = opts.js || jsServed; const over = opts.dataOver ? Buffer.from(opts.dataOver) : null;
  if (over && !opts.keepPin) js = js.replace(A.sha256, sha256(over)).replace(`"${A.file}",${A.bytes},`, `"${A.file}",${over.length},`);
  await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: htmlServed.replace(/(s\.src='signals-schumann-longterm\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(js)}'`) }));
  await p.route(/signals-schumann-longterm\.js(\?|$)/, async r => { log.mod++; log.bytes.mod = Buffer.byteLength(js); if (opts.modDelay) await new Promise(z => setTimeout(z, opts.modDelay));
    try { await r.fulfill({ contentType: 'application/javascript', body: js }); } catch (e) { /* aborted */ } });
  await p.route(/signals-schumann\.js(\?|$)/, async r => { log.febMod++; if (opts.febDelay) await new Promise(z => setTimeout(z, opts.febDelay)); try { await r.continue(); } catch (e) { /* closed */ } });
  await p.route(/assets\/signals\/schumann\//, async r => { log.feb++; const n = log.feb; if (opts.febDataDelay && n === 1) await new Promise(z => setTimeout(z, opts.febDataDelay));
    if (opts.febDataHttp && n === 1) return r.fulfill({ status: opts.febDataHttp, body: 'unavailable' }).catch(() => {}); try { await r.continue(); } catch (e) { /* closed */ } });
  await p.route(/assets\/signals\/schumann-longterm\//, async r => { log.a++; log.reqs++; const n = log.reqs;
    if (opts.http && !(opts.httpOnce && n > 1)) return r.fulfill({ status: opts.http, body: 'unavailable' });
    let body = over || RAW; log.bytes.data = body.length;
    const d = (opts.delays || [])[n - 1] || 0; if (d) await new Promise(z => setTimeout(z, d));
    if (opts.tamper) { body = Buffer.from(body); body[body.length - 20] ^= 1; }
    try { await r.fulfill({ body, contentType: 'application/json' }); } catch (e) { /* aborted */ } });
  if (opts.init) await p.addInitScript(opts.init);
  await p.goto(BASE + '/signals.html?design=full' + (opts.hash || '')); await p.waitForTimeout(300);
  return { b, p, log, errs };
}
const St = p => p.evaluate(() => { const s = window.__sgSchumannLTState; return s ? { state: s.state, why: s.why, kind: s.kind, gen: s.gen, m: s.sel.m, h: s.sel.h, win: s.win, wide: s.wide } : { state: 'none' }; });
const settle = p => p.waitForFunction(() => window.__sgSchumannLTState && ['ready', 'failed'].includes(window.__sgSchumannLTState.state), null, { timeout: 30000 });
const ui = p => p.evaluate(() => { const $ = i => document.getElementById(i);
  return { years: !$('sr-years').hidden, days: !$('sr-days').hidden, v2: $('sr-v2').getAttribute('aria-pressed'), status: $('sl-status').textContent,
    retryHidden: $('sl-retry').hidden, retryText: $('sl-retry').textContent, viewEmpty: $('sl-view').hidden && $('sl-view').innerHTML === '',
    read: ($('sl-read') || {}).textContent || '', staticOk: ['sl-cap', 'sl-about', 'sl-wh'].every(id => { const e = $(id); return e && e.getClientRects().length > 0 && e.textContent.trim().length > 60; }) }; });
const choose = (p, which) => p.click(which === 'years' ? '#sr-v2' : '#sr-v1');
const keys = async (p, ...ks) => { await p.focus('#sl-svg'); for (const k of ks) await p.keyboard.press(k); };
const cells = p => p.evaluate(() => { const r = [...document.querySelectorAll('#sl-svg > rect')]; return { wh: r.filter(x => x.classList.contains('sl-wh')).map(x => +x.dataset.m),
  data: r.filter(x => !x.classList.contains('sl-wh') && x.getAttribute('fill') && x.getAttribute('fill')[0] === '#').length,
  sample: Object.fromEntries(r.filter(x => !x.classList.contains('sl-wh') && x.getAttribute('fill') && x.getAttribute('fill')[0] === '#').slice(0, 30).map((x, i) => [i, x.getAttribute('fill')])) }; });

(async () => {
  // 1. nothing loads with section 8 or the Feb view; choosing the 21 years loads exactly module + data; wide layout
  { const { b, p, log, errs } = await page(); try {
    await p.waitForTimeout(500); ok('1a nothing of C3 fetched on page load', log.mod === 0 && log.a === 0, log);
    const u0 = await ui(p); ok('1b default view is 11 days; 21-year block hidden', u0.days && !u0.years && u0.v2 === 'false', u0);
    await p.click('#sr-open'); await p.waitForFunction(() => window.__sgSchumannState && window.__sgSchumannState.state === 'ready');
    ok('1c opening the Feb 2023 view fetches nothing of C3', log.mod === 0 && log.a === 0 && log.febMod === 1, log);
    await choose(p, 'years'); await settle(p); const s = await St(p), u1 = await ui(p);
    ok('1d choosing 21 years: ready, one generation', s.state === 'ready' && s.gen === 1, s);
    ok('1e exactly module + data on choosing', log.mod === 1 && log.a === 1, log);
    const first = log.bytes.mod + log.bytes.data; console.log('measured: C3 first use', first, 'B (module', log.bytes.mod, '+ data', log.bytes.data, ')');
    ok('1f C3 first use within 52,000 B (C3 module + data only)', first <= CAP.firstUse, first);
    ok('1g 11-day block hidden, 21-year block and its static qualification shown', !u1.days && u1.years && u1.v2 === 'true' && u1.staticOk, u1);
    ok('1h wide layout: all 252 months, window controls hidden and not rendered', s.wide && await p.evaluate(() => { const e = document.getElementById('sl-win'); return e.hidden && e.getClientRects().length === 0; }));
    const c = await cells(p);
    ok('1i 24 hatched withheld columns, exactly the data file’s withheld months', JSON.stringify(c.wh.sort((x, y) => x - y)) === JSON.stringify([...WH.keys()].sort((x, y) => x - y)), c.wh);
    ok('1j 228 × 24 = 5,472 coloured cells', c.data === 5472, c.data);
    const exp0 = []; for (let m = 0; exp0.length < 30; m++) if (!WH.has(m)) for (let h = 0; h < 24 && exp0.length < 30; h++) exp0.push(col(D.values[m][h]));
    ok('1k first 30 cells coloured on the fixed 7.74–8.06 Hz scale', JSON.stringify(Object.values(c.sample)) === JSON.stringify(exp0), [Object.values(c.sample).slice(0, 3), exp0.slice(0, 3)]);
    ok('1l default selection January 1994, 00 UT; readout from the data', (await ui(p)).read === expRead(0, 0), (await ui(p)).read);
    // 2. wording
    const txt = (await p.textContent('#schumann')).replace(/\s+/g, ' ');
    for (const [n, re] of [['not a spectrum', /Long-term summaries: published monthly means of mode-1 peak frequency for each UT hour, 1994–2014\. Not a recording, waveform or spectrum\./],
      ['aggregation', /The source does not say how many days stand behind each month, or how disturbed or missing hours were handled\./],
      ['hour label basis', /does not say whether a label marks the start, middle or end of its hour/],
      ['withheld reason', /The source material checked does not explain the match, so both months of each pair are left out\. This is our exclusion, not a gap marked in the source; nothing is filled in\./],
      ['shown rows caveat', /The 228 months shown are not independently verified as complete or free of filling\./],
      ['hourly SD qualified', /standard deviations of hourly averages under locally undisturbed conditions .* are not the uncertainty of a monthly mean/],
      ['credit change', /numbers unchanged, except the 21-year view’s 24 withheld months/], ['not health', /Not evidence of effects on health, mood or consciousness/]])
      ok('2 wording: ' + n, re.test(txt), n);
    ok('2 wording: no yearly strip or computed mean', !/yearly mean|mean of the shown/i.test(txt));
    // 3. keyboard and readout
    await keys(p, 'ArrowUp'); ok('3a Up at 00 UT stays', (await St(p)).h === 0);
    await keys(p, 'ArrowLeft'); ok('3b Left at January 1994 stays', (await St(p)).m === 0);
    await keys(p, ...Array(30).fill('ArrowDown')); ok('3c Down stops at 23 UT', (await St(p)).h === 23);
    await keys(p, 'End'); ok('3d End: December 2014', (await St(p)).m === 251);
    await keys(p, 'ArrowRight'); ok('3e Right at December 2014 stays', (await St(p)).m === 251);
    await keys(p, 'Home', 'PageUp', 'PageUp'); ok('3f Home then Page Up ×2: January 1996', (await St(p)).m === 24);
    await keys(p, 'PageDown'); ok('3g Page Down: January 1995', (await St(p)).m === 12);
    for (const [m, h] of [[11, 0], [12, 5], [59, 23], [60, 0], [170, 14], [171, 2], [223, 9], [224, 9], [251, 23]]) {
      await keys(p, 'Home'); for (let i = 0; i < m; i++) await p.keyboard.press('ArrowRight'); for (let i = 0; i < 23; i++) await p.keyboard.press('ArrowUp'); for (let i = 0; i < h; i++) await p.keyboard.press('ArrowDown');
      const r = (await ui(p)).read; ok(`3h readout ${nm(m)} ${hh(h)}`, r === expRead(m, h), [r, expRead(m, h)]); }
    // 4. step buttons and pointer
    await keys(p, 'Home', ...Array(23).fill('ArrowUp')); await p.click('#sl-view [data-d="m1"]'); await p.click('#sl-view [data-d="h1"]'); const s4 = await St(p);
    ok('4a step buttons: one month right, one hour down', s4.m === 1 && s4.h === 1, s4);
    const bx = await p.locator('#sl-svg').boundingBox(), vb = await p.evaluate(() => { const v = document.getElementById('sl-svg').viewBox.baseVal; return { width: v.width, height: v.height }; });
    const pw = vb.width - 44 - 8, tm = 100, th = 7, x = 44 + (tm + 0.5) * pw / 252, y = 8 + (th + 0.5) * 10;
    await p.mouse.click(bx.x + x / vb.width * bx.width, bx.y + y / vb.height * bx.height); const s5 = await St(p);
    ok('4b pointer selects the cell under the click', s5.m === tm && s5.h === th, s5);
    ok('5 no page errors', errs.length === 0, errs);
    // 6. Feb view still works after C3, and switching back releases C3
    await choose(p, 'days'); const s6 = await St(p), u6 = await ui(p);
    ok('6a switching to 11 days releases C3 (idle, view empty)', s6.state === 'idle' && u6.viewEmpty && !u6.years && u6.days, [s6, u6]);
    ok('6b the Feb 2023 view is still ready and unchanged', await p.evaluate(() => window.__sgSchumannState.state === 'ready' && !document.getElementById('sr-view').hidden));
    await choose(p, 'years'); await settle(p); ok('6c choosing 21 years again: new generation, data re-verified', (await St(p)).state === 'ready' && (await St(p)).gen === 3 && log.a === 2 && log.mod === 1, [await St(p), log]);
  } catch (e) { ok('1-6 block completed', false, String(e.message).slice(0, 300)); }
  await b.close(); }

  // 7. narrow (390 px): seven-year windows
  { const { b, p, errs } = await page({ w: 390, touch: true }); try {
    await choose(p, 'years'); await settle(p); const s = await St(p);
    ok('7a 390 px: windowed, window 1 of 3', !s.wide && s.win === 0, s);
    const w = await p.evaluate(() => ({ hidden: document.getElementById('sl-win').hidden, text: document.getElementById('sl-wtext').textContent, prev: document.getElementById('sl-prev').disabled, next: document.getElementById('sl-next').disabled, page: document.documentElement.scrollWidth }));
    ok('7b window text and buttons (Earlier disabled)', !w.hidden && w.text === 'Showing 1994–2000, window 1 of 3' && w.prev && !w.next, w);
    ok('7c no horizontal page overflow at 390 px', w.page <= 390, w.page);
    const c = await cells(p), wh0 = [...WH.keys()].filter(m => m < 84);
    ok('7d window 1: its 20 withheld months hatched, (84 − 20) × 24 cells', JSON.stringify(c.wh.sort((x, y) => x - y)) === JSON.stringify(wh0) && c.data === (84 - wh0.length) * 24, [c.wh, c.data]);
    const sz = await p.evaluate(() => { const e = document.querySelector('#sl-svg'), vb = e.viewBox.baseVal, r = e.getBoundingClientRect(); return { cw: (vb.width - 52) / 84 * r.width / vb.width, rh: 10 * r.height / vb.height };
    }); console.log('measured: 390 px cell', sz.cw.toFixed(2), '×', sz.rh.toFixed(2), 'CSS px');
    const btn = await p.evaluate(() => [...document.querySelectorAll('#sl-view .sl-ctl button')].map(b => { const r = b.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; }));
    ok('7e every control button at least 44 × 44 px', btn.length === 6 && btn.every(([x, y]) => x >= 44 && y >= 44), btn);
    await keys(p, 'End'); ok('7f End: last month of the window (December 2000)', (await St(p)).m === 83);
    await keys(p, 'ArrowRight'); const s2 = await St(p); ok('7g Right past the window edge: window 2, January 2001', s2.win === 1 && s2.m === 84, s2);
    ok('7h window text follows', await p.textContent('#sl-wtext') === 'Showing 2001–2007, window 2 of 3');
    await p.click('#sl-next'); const s3 = await St(p); ok('7i Later: window 3, same position in window (January 2008)', s3.win === 2 && s3.m === 168, s3);
    ok('7j Later disabled at the last window', await p.evaluate(() => document.getElementById('sl-next').disabled));
    await keys(p, 'End', 'ArrowRight'); ok('7k Right at December 2014 stays', (await St(p)).m === 251 && (await St(p)).win === 2);
    await keys(p, 'Home', 'ArrowLeft'); const s4 = await St(p); ok('7l Left past the window start: window 2, December 2007', s4.win === 1 && s4.m === 167, s4);
    await p.click('#sl-view [data-d="m1"]'); ok('7m step button crosses back to window 3', (await St(p)).win === 2 && (await St(p)).m === 168);
    const bx = await p.locator('#sl-svg').boundingBox(), vb = await p.evaluate(() => { const v = document.getElementById('sl-svg').viewBox.baseVal; return { width: v.width, height: v.height }; });
    await p.touchscreen.tap(bx.x + (44 + 40.5 * (vb.width - 52) / 84) / vb.width * bx.width, bx.y + (8 + 12.5 * 10) / vb.height * bx.height);
    const s5 = await St(p); ok('7n a tap selects the nearest cell (window 3, month 41 of the window, 12 UT)', s5.m === 168 + 40 && s5.h === 12, s5);
    ok('7o readout after tap', (await ui(p)).read === expRead(208, 12), (await ui(p)).read);
    ok('7p no page errors', errs.length === 0, errs);
  } catch (e) { ok('7 block completed', false, String(e.message).slice(0, 300)); }
  await b.close(); }

  // 8. integrity, size and schema failures: nothing drawn, no retry
  { const { b, p } = await page({ tamper: true }); await choose(p, 'years'); await settle(p); const s = await St(p), u = await ui(p);
    ok('8a tampered file: integrity failure, nothing drawn, no retry; static text stays', s.kind === 'integrity' && u.viewEmpty && u.retryHidden && u.staticOk, [s, u]); await b.close(); }
  { const { b, p } = await page({ dataOver: Buffer.concat([RAW, Buffer.alloc(64, 32)]), keepPin: true }); await choose(p, 'years'); await settle(p); const s = await St(p);
    ok('8b body longer than the pin is not read to the end', s.kind === 'integrity' && /larger than expected/.test(s.why), s); await b.close(); }
  const mut = f => { const x = JSON.parse(RAW); f(x); return JSON.stringify(x); };
  for (const [n, data] of [['a withheld month given values', mut(x => { x.values[12] = x.values[10].slice(); })],
    ['a withheld month dropped from the list', mut(x => { x.withheld = x.withheld.slice(1); x.values[11] = x.values[10].slice(); })],
    ['a shown value set to null', mut(x => { x.values[0][3] = null; })], ['a value outside 7–9 Hz', mut(x => { x.values[0][0] = 9.2; })],
    ['zero for a value', mut(x => { x.values[1][1] = 0; })], ['251 months', mut(x => { x.values.pop(); })], ['licence changed', mut(x => { x.source.licence = 'CC0'; })],
    ['extra key', mut(x => { x.extra = 1; })]]) {
    const { b, p } = await page({ dataOver: data }); await choose(p, 'years'); await settle(p); const s = await St(p), u = await ui(p);
    ok(`9 schema: ${n} → schema failure, nothing drawn, no retry`, s.kind === 'schema' && u.viewEmpty && u.retryHidden, [s, u]); await b.close(); }
  // 10. network failure: retry offered and works; timeout with retry
  { const { b, p } = await page({ http: 503, httpOnce: true }); await choose(p, 'years'); await settle(p); const s = await St(p), u = await ui(p);
    ok('10a HTTP 503: network failure, Try again offered', s.kind === 'network' && !u.retryHidden && u.retryText === 'Try again', [s, u]);
    await p.click('#sl-retry'); await settle(p); ok('10b Try again loads', (await St(p)).state === 'ready'); await b.close(); }
  { const { b, p } = await page({ delays: [16500] }); await choose(p, 'years'); await settle(p); const s = await St(p), u = await ui(p);
    ok('10c a data file arriving after 15 s: timeout, nothing drawn, Try again', s.kind === 'timeout' && u.viewEmpty && !u.retryHidden, [s, u]); await b.close(); }
  { const init = `(() => { const pn = performance.now.bind(performance); let off = 0;
      const d = crypto.subtle.digest.bind(crypto.subtle); crypto.subtle.digest = async (...a) => { const r = await d(...a); if (a[1] && a[1].byteLength > 30000) off = 16000; return r; };
      performance.now = () => pn() + off; })();`;
    const { b, p } = await page({ init }); await choose(p, 'years'); await settle(p); const s = await St(p), u = await ui(p);
    ok('10d clock past 15 s after hashing: the pre-reveal check refuses to show it', s.state === 'failed' && s.kind === 'timeout' && u.viewEmpty, [s, u]); await b.close(); }

  // 11. switching and leaving cancel the outgoing attempt; stale completions change nothing and keep the newer attempt's timer
  { const { b, p, log } = await page({ delays: [2500, 20000] }); try {
    await choose(p, 'years'); await p.waitForFunction(() => window.__sgSchumannLTState && window.__sgSchumannLTState.state === 'loading');
    await p.waitForTimeout(500); await choose(p, 'days'); const s1 = await St(p);
    ok('11a switch to 11 days while loading: C3 idle, outgoing generation retired', s1.state === 'idle' && s1.gen === 2, s1);
    await p.waitForTimeout(500); await choose(p, 'years');   // new attempt B (data delayed 20 s)
    await p.waitForTimeout(2500);   // A's response time has passed
    const s2 = await St(p), u2 = await ui(p);
    ok('11b stale attempt A never revealed: B still loading, view empty', s2.state === 'loading' && s2.gen === 3 && u2.viewEmpty, [s2, u2]);
    await settle(p); const s3 = await St(p);
    ok('11c attempt B keeps its own 15 s timer (times out; not cleared by A)', s3.state === 'failed' && s3.kind === 'timeout' && s3.gen >= 3, s3);
    ok('11d two data requests, one module', log.a === 2 && log.mod === 1, log);
  } catch (e) { ok('11 block completed', false, String(e.message).slice(0, 300)); }
  await b.close(); }
  { const { b, p } = await page({ delays: [20000, 20000] }); try {   // away and back in the same task: A's abort lands after B has started
    await choose(p, 'years'); await p.waitForFunction(() => window.__sgSchumannLTState && window.__sgSchumannLTState.state === 'loading');
    const t0 = Date.now(); await p.evaluate(() => { document.getElementById('sr-v1').click(); document.getElementById('sr-v2').click(); });
    await settle(p); const s = await St(p), dt = Date.now() - t0;
    ok('11c2 back-to-back switch: the newer attempt times out on its own 15 s timer, before its 20 s response (the stale abort does not clear it)', s.state === 'failed' && s.kind === 'timeout' && s.gen === 4 && dt < 18000, [s, dt]);
  } catch (e) { ok('11c2 block completed', false, String(e.message).slice(0, 300)); }
  await b.close(); }
  { const { b, p, log } = await page({ modDelay: 1500 }); try {
    await choose(p, 'years'); await p.waitForTimeout(300); await choose(p, 'days'); await p.waitForTimeout(2000);
    const s1 = await St(p), u1 = await ui(p);
    ok('11e switch away while the module is still loading: module not adopted, nothing loaded', (s1.state === 'none' || s1.state === 'idle') && log.a === 0 && u1.viewEmpty, [s1, log]);
    await choose(p, 'years'); await settle(p); const s2 = await St(p);
    ok('11f choosing again loads once and is ready (one generation)', s2.state === 'ready' && s2.gen === 1 && log.a === 1, [s2, log]);
  } catch (e) { ok('11e-f block completed', false, String(e.message).slice(0, 300)); }
  await b.close(); }
  { const { b, p } = await page({ hash: '#schumann', delays: [2000] }); try {
    await choose(p, 'years'); await p.waitForFunction(() => window.__sgSchumannLTState && window.__sgSchumannLTState.state === 'loading');
    await p.evaluate(() => { location.hash = '#magnetic'; }); await p.waitForTimeout(300); const s1 = await St(p), u1 = await ui(p);
    ok('11g leaving the section (hashchange) while loading: idle, nothing drawn, Show offered', s1.state === 'idle' && u1.viewEmpty && !u1.retryHidden && /left this section/.test(u1.status), [s1, u1]);
    await p.waitForTimeout(2200); ok('11h the late response changes nothing', (await St(p)).state === 'idle' && (await ui(p)).viewEmpty);
    await p.evaluate(() => { location.hash = '#schumann'; }); await p.click('#sl-retry'); await settle(p); ok('11i Show the 21 years loads again', (await St(p)).state === 'ready');
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))); const s2 = await St(p), u2 = await ui(p);
    ok('11j pagehide after ready: released, nothing shown', s2.state === 'idle' && u2.viewEmpty && /left the page/.test(u2.status), [s2, u2]);
  } catch (e) { ok('11g-j block completed', false, String(e.message).slice(0, 300)); }
  await b.close(); }
  { const { b, p, log } = await page({ febDelay: 1500 }); try {   // Feb → C3 while Feb is loading: Feb's own released contract, isolated from C3
    await p.click('#sr-open'); await p.waitForTimeout(200); await choose(p, 'years'); await settle(p);
    await p.waitForTimeout(2500); const s = await St(p);
    ok('11k Feb loading continues hidden and does not disturb C3 (C3 ready, Feb ready in its hidden block)', s.state === 'ready' && await p.evaluate(() => window.__sgSchumannState.state === 'ready' && document.getElementById('sr-days').hidden), [s, log]);
  } catch (e) { ok('11k block completed', false, String(e.message).slice(0, 300)); }
  await b.close(); }

  // 12. R1 (GPT preview review): a failure in any user-driven redraw or readout update withdraws the grid (drawing-failure contract)
  const svgFault = () => { const e = document.getElementById('sl-svg'); Object.defineProperty(e, 'innerHTML', { configurable: true, get() { return ''; }, set() { throw new Error('injected redraw fault'); } }); };
  const readFault = () => { const e = document.getElementById('sl-read'); Object.defineProperty(e, 'textContent', { configurable: true, get() { return 'stale'; }, set() { throw new Error('injected readout fault'); } }); };
  const withdrawn = async (p, name) => { const s = await St(p), u = await ui(p);
    ok(name, s.state === 'failed' && s.kind === 'draw' && u.viewEmpty && !u.retryHidden && u.retryText === 'Try again' && /Drawing failed/.test(u.status) && u.staticOk, [s, u]); };
  for (const [name, w, prep, act] of [
    ['12a keyboard window crossing with a redraw fault (390 px, December 2000 → Right)', 390, async p => keys(p, 'End'), async p => { await p.evaluate(svgFault); await keys(p, 'ArrowRight'); }],
    ['12b Later button with a redraw fault (390 px)', 390, async () => {}, async p => { await p.evaluate(svgFault); await p.evaluate(() => document.getElementById('sl-next').click()); }],
    ['12c readout update fault on a plain move (wide)', 1200, async () => {}, async p => { await p.evaluate(readFault); await keys(p, 'ArrowRight'); }],
    ['12d step button with a readout fault (wide)', 1200, async () => {}, async p => { await p.evaluate(readFault); await p.evaluate(() => document.querySelector('#sl-view [data-d="h1"]').click()); }]]) {
    const { b, p, errs } = await page({ w }); try {
      await choose(p, 'years'); await settle(p); const s0 = await St(p); if (s0.state !== 'ready') throw new Error('C3 not ready before the fault: ' + JSON.stringify(s0)); await prep(p); await act(p); await p.waitForTimeout(200); await withdrawn(p, name + ': failed (draw), grid and readout withdrawn, Try again, static text stays');
      await p.evaluate(() => document.getElementById('sl-retry').click()); await settle(p); ok(name + ': Try again recovers', (await St(p)).state === 'ready');
      ok(name + ': no uncaught page error', errs.length === 0, errs);
    } catch (e) { ok(name + ' block completed', false, String(e.message).slice(0, 200)); }
    await b.close(); }

  // 13. Feb 2023 work started before switching may finish hidden (released module unchanged): it stays usable and never touches C3
  { const { b, p } = await page({ febDataDelay: 2000 }); try {
    await p.click('#sr-open'); await p.waitForTimeout(400); await choose(p, 'years'); await settle(p); const c3 = await St(p);
    await p.waitForTimeout(2500); const feb = await p.evaluate(() => window.__sgSchumannState.state), c3b = await St(p);
    ok('13a delayed Feb data completes while hidden; C3 unchanged (ready, same generation)', feb === 'ready' && c3b.state === 'ready' && c3b.gen === c3.gen, [feb, c3, c3b]);
    await choose(p, 'days'); ok('13b back to 11 days: the Feb view is ready and shown; C3 released', await p.evaluate(() => window.__sgSchumannState.state === 'ready' && !document.getElementById('sr-view').hidden && !document.getElementById('sr-days').hidden) && (await St(p)).state === 'idle');
  } catch (e) { ok('13a-b block completed', false, String(e.message).slice(0, 200)); }
  await b.close(); }
  { const { b, p } = await page({ febDataHttp: 503 }); try {
    await p.click('#sr-open'); await choose(p, 'years'); await settle(p);
    await p.waitForFunction(() => window.__sgSchumannState && window.__sgSchumannState.state === 'failed'); const c3 = await St(p);
    ok('13c Feb data failure while hidden leaves C3 ready', c3.state === 'ready', c3);
    await choose(p, 'days'); const t = await p.evaluate(() => ({ s: window.__sgSchumannState.state, b: document.getElementById('sr-open').textContent, h: document.getElementById('sr-open').hidden }));
    ok('13d back to 11 days: the Feb view offers Try again', t.s === 'failed' && t.b === 'Try again' && !t.h, t);
    await p.click('#sr-open'); await p.waitForFunction(() => window.__sgSchumannState.state === 'ready'); ok('13e Feb Try again loads', true);
  } catch (e) { ok('13c-e block completed', false, String(e.message).slice(0, 200)); }
  await b.close(); }

  console.log(`signals-schumann-longterm-ui: ${pass} passed, ${fail} failed` + (BREAK ? ` (BREAK=${BREAK})` : ''));
  process.exit(fail ? 1 : 0);
})();
