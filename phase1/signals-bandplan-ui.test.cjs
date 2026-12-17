/* Signals page, §11 C13 band chart (reference only: selected allocations of the National Radio Frequency Plan 2026) — preview suite, 11 Dec 2026.
 *   NODE_PATH=/usr/local/lib/node_modules_global node phase1/signals-bandplan-ui.test.cjs
 * Serves `git archive HEAD` through Playwright routes at http://localhost/ (external hosts blocked; Chromium).
 * Contract: assessment rev 2 (GPT recheck PASS), Chad's D1–D10 (11 Dec 2026). The FIXTURE below was typed by hand from the assessment's §5
 * table and Claude's page-image reads (Gazette 55046, sha256 5cb728bc…0632); it is NOT imported or copied from signals-bandplan.js.
 * Caps: module ≤ 20,000 B and first Open (module only) ≤ 20,000 B (Chad, 11 Dec 2026, raw bytes; were 12,000 / 14,000 B targets); signals.html growth ≤ 2,500 B and sources.html growth
 * ≤ 1,500 B, both against the frozen integration base c1d4fae. CAP_MODULE / CAP_FIRST override the two module caps for measurement only.
 * BREAK=<name> edits the served module or loader (SRI restamped); the edit must apply (else exit 2) and the suite must then fail. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'), os = require('os');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '', BASE = 'c1d4fae80f225c52ebaaed1e1e24356335500bdb';
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'bandplan-ui-')); execFileSync('sh', ['-c', `git -C "${ROOT}" archive HEAD | tar -x -C "${TMP}"`]);
const sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const CAP = { module: +(process.env.CAP_MODULE || 20500), first: +(process.env.CAP_FIRST || 20500), html: 2500, sources: 1500 };   // Chad, 11 Dec 2026; module and first Open 20,500 B: Chad's accepted cap, 17 Dec 2026 (SIGNALS tiles)
// MODULE_FROM=<commit> serves that commit's module instead (loader SRI restamped), to prove new checks fail on an earlier payload.
const MODULE_FROM = process.env.MODULE_FROM || '';

// ---------- FIXTURE (hand-authored). Row: 'lo-hi unit | SERVICE/P; Service/S ... | PDF/printed/gazette ...'. App: 'lo-hi MHz' or '@x MHz' (point) or 'text'.
const FIX = [
 { n: 'Medium-wave (AM) broadcasting', f: 0, rows: ['526.5-1606.5 kHz|BROADCASTING/P|43/43/618 44/44/619'], apps: ['535.5-1606.5 kHz'] },
 { n: 'FM broadcasting', f: 0, rows: ['87.5-100 MHz|BROADCASTING/P|94/92/669', '100-108 MHz|BROADCASTING/P|95/93/670'], apps: ['87.5-108 MHz'] },
 { n: 'Aircraft landing guidance (ILS localiser)', f: 1, rows: ['108-112 MHz|AERONAUTICAL RADIONAVIGATION/P; AERONAUTICAL MOBILE (R)/P|95/93/670'], apps: ['108-112 MHz'],
   q: ['(ground to air) (ground-based TX and associated RX for navigational information for navigational functions)', '5.197A'] },
 { n: 'Aircraft voice radio', f: 1, rows: ['117.975-137 MHz|AERONAUTICAL MOBILE (R)/P; AERONAUTICAL MOBILE-SATELLITE (R)/P|96/94/671'],
   apps: ['117.975-121.45 MHz', '@121.5 MHz', '121.55-137 MHz'], q: ['5.198A 5.198B 5.111 5.200 5.201'] },
 { n: 'Digital terrestrial TV', f: 0, rows: ['470-606 MHz|BROADCASTING/P; Land mobile/S|131/129/706 132/130/707', '606-614 MHz|BROADCASTING/P; Land mobile/S; RADIO ASTRONOMY/P|132/130/707 133/131/708',
   '614-694 MHz|BROADCASTING/P; Land mobile/S|133/131/708 134/132/709'], apps: ['470-694 MHz', '606-614 MHz'], q: ['5.149 5.296 5.304 5.306'] },
 { n: '900 MHz mobile phones (IMT900)', f: 2, rows: ['862-890 MHz|FIXED/P; MOBILE except aeronautical mobile/P|137/135/712 138/136/713',
   '890-942 MHz|FIXED/P; MOBILE except aeronautical mobile/P; Radiolocation/S|138/136/713 139/137/714', '942-960 MHz|FIXED/P; MOBILE except aeronautical mobile/P|139/137/714 140/138/715'],
   apps: ['880-915 MHz', '925-960 MHz'], q: ['5.312B 5.317A NF9 NF10', 'PDF p.298 / printed p.297 / gazette p.876'] },
 { n: '1090 MHz (aircraft transponder replies and ADS-B)', f: 1, point: 1090, rows: ['960-1087.7 MHz|AERONAUTICAL MOBILE (R)/P; AERONAUTICAL RADIONAVIGATION/P|140/138/715',
   '1087.7-1093.3 MHz|AERONAUTICAL MOBILE (R)/P; AERONAUTICAL MOBILE-SATELLITE (R)/P; AERONAUTICAL RADIONAVIGATION/P|140/138/715 141/139/716',
   '1093.3-1164 MHz|AERONAUTICAL MOBILE (R)/P; AERONAUTICAL RADIONAVIGATION/P|141/139/716'], apps: ['text', 'text'], q: ['5.328AA', '1 087.7–1 092.3 MHz', 'unresolved', 'PDF p.333 / printed p.333 / gazette p.914'] },
 { n: 'Satellite navigation (lower band)', f: 1, rows: ['1164-1215 MHz|AERONAUTICAL RADIONAVIGATION/P; RADIONAVIGATION-SATELLITE/P|141/139/716'], apps: ['1164-1214 MHz', '1190.3-1213.8 MHz'],
   q: ['(space-to-Earth) (space-to-space)', '5.328A'] },
 { n: 'Hydrogen-line radio astronomy and passive sensing', f: 3, rows: ['1400-1427 MHz|EARTH EXPLORATION-SATELLITE/P; RADIO ASTRONOMY/P; SPACE RESEARCH/P|145/143/720'], apps: ['text', 'text'],
   q: ['All emissions are prohibited in this band', '5.340 5.341', 'PDF p.335 / printed p.335 / gazette p.916', 'nominal reference frequency 1.284 GHz', 'not a hydrogen-line spectrum'] },
 { n: 'Satellite navigation (GPS L1 band)', f: 1, rows: ['1559-1610 MHz|AERONAUTICAL RADIONAVIGATION/P; RADIONAVIGATION-SATELLITE/P|150/148/725 151/149/726'],
   apps: ['1563.42-1587.42 MHz', '1559.42-1591.42 MHz', '1592.9-1610.5 MHz'], q: ['5.208B 5.328B 5.329A', '5.341'] },
 { n: 'Weather balloons (radiosondes)', f: 4, rows: ['1675-1690 MHz|METEOROLOGICAL AIDS/P; FIXED/P; METEOROLOGICAL-SATELLITE/P; MOBILE except aeronautical mobile/P|158/156/733'], apps: ['1668-1700 MHz'] },
 { n: '2.4 GHz short-range applications (WLAN)', f: 2, rows: ['2300-2450 MHz|FIXED/P; MOBILE/P; Amateur/S; Radiolocation/S; Amateur-satellite/S|168/166/743 169/167/744',
   '2450-2483.5 MHz|FIXED/P; MOBILE/P; Radiolocation/S|169/167/744'], apps: ['2400-2483.5 MHz'], q: ['5.384A NF9', '5.150 5.282'] },
];
const hz = (v, u) => Math.round(parseFloat(v) * (u === 'kHz' ? 1e3 : 1e6));
const rng = t => { const m = t.match(/^([\d.]+)-([\d.]+) (kHz|MHz)/); return [hz(m[1], m[3]), hz(m[2], m[3])]; };
for (const e of FIX) { e.R = e.rows.map(r => { const [a, s, p] = r.split('|'); return { hz: rng(a), sv: s.split('; ').map(x => x.split('/')), pages: p }; });
  e.A = e.apps.map(a => a === 'text' ? { text: true } : a[0] === '@' ? { pt: hz(a.slice(1), 'MHz') } : { hz: rng(a) }); }
const HEAD = 'Where some radio bands sit in South Africa’s frequency plan. These are allocations in the National Radio Frequency Plan 2026 (Government Gazette 55046, 24 July 2026), not measurements: they do not show what is transmitted or received here, signal strength or exposure, or who may transmit.';
const FAMS = ['Broadcasting', 'Aviation and navigation', 'Mobile and short-range', 'Passive science', 'Weather'];
const xOf = (h, w) => 8 + (w - 16) * (Math.log10(h) - Math.log10(5e5)) / (Math.log10(3e9) - Math.log10(5e5));

// ---------- fault controls (module 'm' or loader 'h'); each must apply and make the suite fail
const BREAKS = {
  'shifted-edge': ['m', [['[1400*M,1427*M,', '[1401*M,1427*M,']]],
  'omitted-service': ['m', [['[117.975*M,137*M,[2,3],', '[117.975*M,137*M,[2],']]],
  'wrong-status': ['m', [["['Land mobile',0]", "['Land mobile',1]"]]],
  'missing-subrow': ['m', [["[606*M,614*M,[0,4,5],F5,'132/130/707 133/131/708'],\n   ", '']]],
  'merged-imt900': ['m', [["[[880*M,915*M]],'137/135/712 139/137/714',0],['IMT900 BTX (925-960 MHz)',[[925*M,960*M]]", "[[880*M,960*M]],'137/135/712 139/137/714',0],['IMT900 BTX (925-960 MHz)',[[880*M,960*M]]"]]],
  'clipped-glonass': ['m', [['[[1592.9*M,1610.5*M]]', '[[1592.9*M,1610*M]]']]],
  'min-width': ['m', [['width="${z - a}" height="12" class="bp-a"', 'width="${Math.max(3, z - a)}" height="12" class="bp-a"']]],
  'missing-citation': ['m', [["const pg = p => p ? 'Gazette 55046, '", "const pg = p => p && 0 ? 'Gazette 55046, '"]]],
  'qualification-removed': ['m', [["const HEAD = 'Where some radio bands sit in South Africa’s frequency plan. These are allocations", "const HEAD = 'Where some radio bands sit. These are"]]],
  'extra-request': ['m', [["const tpl = document.createElement('template');", "fetch('assets/signals/bandplan.json').catch(() => 0); const tpl = document.createElement('template');"]]],
  // r1: the pre-reveal check alone is now backed by the final check (R1), so removing only it is not observable; this control removes both
  'no-reveal-checks': ['m', [['    if (left() < 0) throw new Error(LATE);\n', '\n'], ['    if (left() < 0) throw new Error(LATE);   // construction', '    if (0) throw new Error(LATE);   // construction']]],
  'stale-adopt': ['m', [["const alive = () => gen === S.gen && S.state === 'building';", 'const alive = () => true;']]],
  'duplicate-insert': ['m', [["  if (S.state === 'ready' || S.state === 'building') return;\n  retire(); clearView();", "  if (S.state === 'building') return;\n  retire();"]]],
  'no-leave-reset': ['m', [["  if (S.state === 'idle') return;\n  retire(); clearView(); S.state = 'idle';", "  return;"]]],
  'swallow-error': ['m', [["    fail(gen, e.message || 'the chart could not be built');", '    S.state = \'idle\';']]],
  'duplicate-id': ['m', [['<div class="bp-box" id="bp-box"></div>', '<div class="bp-box" id="bp-box"></div><span id="ra-view"></span>']]],
  'radio-roundtrip': ['m', [["  S.sel = i; const d = $('bp-detail');", "  const rv = $('ra-view'); if (rv) { rv.textContent = ''; rv.hidden = true; }\n  S.sel = i; const d = $('bp-detail');"]]],
  'loader-ignores-error': ['h', [["window.__sgBandPlan.open(t0)};\ns.onerror=()=>{f(k,'its code could not be fetched or did not match its fingerprint')};", "window.__sgBandPlan.open(t0)};\n"]]],
  'no-postdraw-check': ['m', [["    if (left() < 0) throw new Error(LATE);   // construction", "    if (0) throw new Error(LATE);   // construction"]]],
  'ready-before-setup': ['m', [["    if (typeof ResizeObserver === 'function') { S.ro = new ResizeObserver(guard(gen, draw)); S.ro.observe(view); }\n", ""],
    ["    status.textContent = 'Shown: selected allocations from the plan. Not measurements.';", "    status.textContent = 'Shown: selected allocations from the plan. Not measurements.';\n    try { S.ro = new ResizeObserver(guard(gen, draw)); S.ro.observe(view); } catch (e) {}"]]],
  'unguarded-redraw': ['m', [["S.ro = new ResizeObserver(guard(gen, draw));", "S.ro = new ResizeObserver(() => draw());"]]],
  'unguarded-select': ['m', [["view.addEventListener('click', ev => guard(S.gen, onClick)(ev));", "view.addEventListener('click', ev => onClick(ev));"]]],
  'key-in-disclosure': ['m', [['<p id="bp-key">', '<details><summary>Key</summary><p id="bp-key">'], ['choose from the list.</p>`', 'choose from the list.</p></details>`']]],
  'faulty-precision': ['m', [["String(+v.toFixed(6))", "String(+v.toFixed(3))"]]],
  'radio-module-edited': ['r', [["const CAP = 'Illustrative diagram", "const CAP = 'Diagram"]]],
};
if (BREAK && !BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let JS = MODULE_FROM ? execFileSync('git', ['-C', ROOT, 'show', `${MODULE_FROM}:signals-bandplan.js`]).toString('utf8') : fs.readFileSync(path.join(TMP, 'signals-bandplan.js'), 'utf8'), HTML_RAW = fs.readFileSync(path.join(TMP, 'signals.html'), 'utf8'), HTML = HTML_RAW;
let RJS = fs.readFileSync(path.join(TMP, 'signals-radio.js'), 'utf8');
const apply = (src, edits) => { for (const [a, z] of edits) { const i = src.indexOf(a); if (i < 0) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 80)}`); process.exit(2); } src = src.slice(0, i) + z + src.slice(i + a.length); } return src; };
if (BREAK) { const [t, ed] = BREAKS[BREAK]; if (t === 'm') JS = apply(JS, ed); else if (t === 'h') HTML = apply(HTML, ed); else RJS = apply(RJS, ed); console.log(`BREAK applied (pattern found): ${BREAK}`); }
HTML = HTML.replace(/(s\.src='signals-bandplan\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(JS)}'`);
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 500) : ''); } };

// ---------- 0. build level
const committedSri = (HTML_RAW.match(/s\.src='signals-bandplan\.js\?v=[^']+';s\.integrity='([^']+)'/) || [])[1];
if (MODULE_FROM) console.log('MODULE_FROM', MODULE_FROM, '(served module replaced; 0a and 1b refer to the committed module)');
ok('0a committed loader SRI matches the committed module', committedSri === sri(fs.readFileSync(path.join(TMP, 'signals-bandplan.js'))), committedSri);
const MB = Buffer.byteLength(JS), gHtml = Buffer.byteLength(HTML_RAW) - execFileSync('git', ['-C', ROOT, 'show', `${BASE}:signals.html`]).length;
const gSrc = fs.statSync(path.join(TMP, 'sources.html')).size - execFileSync('git', ['-C', ROOT, 'show', `${BASE}:sources.html`]).length;
ok(`0b module within ${CAP.module} B (Chad's cap, 11 Dec; raised 17 Dec)`, MB <= CAP.module, MB);
ok(`0c first Open (module only) within ${CAP.first} B (Chad's cap, 11 Dec; raised 17 Dec)`, MB <= CAP.first, MB);
// 0d and 0h are historical gates (11 Dec 2026, C4 preview r1): measured on their reviewed pair 2e8f625 / c1d4fae from Git objects in
// phase1/signals/historical-gates.cjs (same 2,500 B cap and same comparison; HIST_FAULT controls; missing history fails). The growth of this tree is printed for information.
console.log('information: this tree\'s signals.html growth over c1d4fae', gHtml, 'B');
// 0e is a historical gate too (11 Dec 2026, C4 RC): C4's Sources entry is not C13's, so the C13 sources.html growth is measured on the same
// reviewed pair 2e8f625 / c1d4fae with the same 1,500 B cap (historical-gates.cjs bandplan 0e). This tree's growth is printed for information.
console.log('information: this tree\'s sources.html growth over c1d4fae', gSrc, 'B');
ok('0f module makes no network call and names no provider, receiver or hub host', !/fetch\(|XMLHttpRequest|sendBeacon|adsb|opensky|workers\.dev|icasa|gov\.za/.test(JS));
// SIGNALS tiles RC (17 Dec 2026): a frozen-file identity gate is kept as a historical row (the original comparison, made on the file as
// released before the tiles release, from Git objects) plus a current successor: the file is that released file plus only the reviewed
// tiles lifecycle delta (phase1/signals/tiles/reviewed-deltas.json). Accepted size caps are Chad's (17 Dec).
const TD = require('./signals/tiles/reviewed-deltas.cjs'), REL = f => require('child_process').execFileSync('git', ['-C', ROOT, 'show', `${TD.BASE}:${f}`], { maxBuffer: 1 << 26 });   // the release before SIGNALS tiles
ok('0g (historical, as released before the tiles release) radio module bytes unchanged against the base', REL('signals-radio.js').equals(execFileSync('git', ['-C', ROOT, 'show', `${BASE}:signals-radio.js`])));
ok('0g (current successor) radio module = its released file plus only the reviewed tiles delta', TD.reviewedOnly('signals-radio.js', REL('signals-radio.js'), RJS));
const otherLoaders = s => s.replace(/<script>\(\(\)=>\{const b=document\.getElementById\('bp-open'\)[\s\S]*?<\/script>\n?/, '').replace(/    <h4 id="bp-h">[\s\S]*?<div class="sg-view" id="bp-view" hidden><\/div>\n/, '');
for (const r of require('./signals/historical-gates.cjs').run('bandplan')) ok(r.name, r.pass, r.info);
const privateHit = execFileSync('git', ['-C', ROOT, 'ls-tree', '-r', '--name-only', 'HEAD']).toString().split('\n').filter(f => /55046gen4044|nrfp-layout|_source-data|signals-c13\/renders|\.pdf$/i.test(f));
ok('0i no private source (PDF, OCR text, page images) in the tree', privateHit.length === 0, privateHit);
console.log('measured: module', MB, 'B; signals.html growth', gHtml, 'B; sources.html growth', gSrc, 'B (against', BASE.slice(0, 7) + ')');

async function page(o = {}) {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: o.viewport || { width: 1280, height: 900 }, javaScriptEnabled: o.js !== false });
  const log = { mod: 0, ext: [], reqs: [], bytes: 0 }, errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('request', r => { const u = r.url(); log.reqs.push(u); if (!u.startsWith('http://localhost/')) log.ext.push(u); });
  await p.route('**/*', async r => {
    const u = new URL(r.request().url()); if (u.host !== 'localhost') return r.abort();
    const rel = decodeURIComponent(u.pathname.slice(1)) || 'index.html';
    if (rel === 'signals.html') return r.fulfill({ contentType: 'text/html', body: o.html || HTML });
    if (rel === 'signals-radio.js') return r.fulfill({ contentType: 'application/javascript', body: RJS });
    if (rel === 'signals-bandplan.js') { log.mod++;
      if (o.delay) await new Promise(z => setTimeout(z, o.delay));
      if (o.mod404) return r.fulfill({ status: 404, body: '' });
      const body = o.modBody || JS; log.bytes += Buffer.byteLength(body); return r.fulfill({ contentType: 'application/javascript', body }); }
    const f = path.join(TMP, rel); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
    return r.fulfill({ body: fs.readFileSync(f) });
  });
  await p.goto('http://localhost/signals.html?design=full'); await p.waitForTimeout(150);
  return { b, p, log, errs };
}
const st = p => p.textContent('#bp-status');
const waitDone = p => p.waitForFunction(() => /Shown|Couldn/.test(document.getElementById('bp-status').textContent), null, { timeout: 20000 }).catch(() => 0);
const openBp = async p => { await p.click('#bp-open'); await waitDone(p); };
const retry = async p => { if (!(await p.isVisible('#bp-open'))) return false; await p.click('#bp-open'); await waitDone(p); return true; };   // a hidden button (chart still shown) is a failure, not an abort
const views = p => p.evaluate(() => document.querySelectorAll('#bp-view svg[aria-labelledby="bp-t"]').length);
const pick = (p, i) => p.click(`#bp-list .bp-e[data-i="${i}"]`);
const detail = p => p.evaluate(() => document.getElementById('bp-detail').innerText.replace(/[ \t\u00a0]+/g, ' '));   // innerText keeps a line break between list items
const geom = (p) => p.evaluate(() => { const s = document.querySelector('#bp-view svg'); return { w: +s.getAttribute('width'),
  g: [...s.querySelectorAll('g[data-e]')].map(g => ({ e: +g.dataset.e, a: [...g.querySelectorAll('.bp-a')].map(r => [+r.getAttribute('x'), +r.getAttribute('width')]),
    p: [...g.querySelectorAll('.bp-p')].map(r => [+r.getAttribute('x'), +r.getAttribute('width')]), pt: [...g.querySelectorAll('.bp-pt')].map(l => +l.getAttribute('x1')),
    m: [...g.querySelectorAll('.bp-m')].map(l => +l.getAttribute('x1')), c: g.querySelectorAll('.bp-c').length })) }; });

(async () => {
  // 1. before Open
  { const { b, p, log } = await page();
    const t = await p.evaluate(() => ({ s: document.getElementById('bp-status').textContent, h: document.getElementById('bp-view').hidden, btn: document.getElementById('bp-open').textContent }));
    ok('1a nothing requested before Open; view hidden; status says reference, not measurements', log.mod === 0 && t.h && /not measurements/.test(t.s) && /Gazette 55046/.test(t.s), t);
    ok('1b Open button states the real code size', new RegExp(`about ${Math.round(MB / 1000)} KB`).test(t.btn), t.btn);
    await b.close(); }
  { const { b, p, log } = await page({ js: false });
    ok('1c with JavaScript off the section text and the radio band table remain readable; nothing fetched', /Where 1090 MHz sits/.test(await p.textContent('#radio')) && log.mod === 0);
    await b.close(); }

  // 2. Open, content and data contract (K2, K4, K5)
  { const { b, p, log, errs } = await page();
    const n0 = log.reqs.length, x0 = log.ext.length; await openBp(p); const after = log.reqs.slice(n0);
    ok('2a Open shows the chart; status says not measurements', await views(p) === 1 && /Shown: selected allocations.*Not measurements/.test(await st(p)), await st(p));
    ok('2b Open requests the module only, once, with no external request', after.length === 1 && /signals-bandplan\.js\?v=/.test(after[0]) && log.ext.length === x0, after);
    ok(`2c first-Open bytes measured (${log.bytes} B)`, log.bytes === MB, log.bytes);
    const v = await p.evaluate(() => document.getElementById('bp-view').textContent.replace(/\s+/g, ' '));
    ok('2d headline qualification present verbatim', v.includes(HEAD));
    const lim = ['not ICASA classes', 'UPPER-CASE services are primary and lower-case services secondary', 'not proof of use', 'not a licence or permission to transmit',
      'Footnotes are listed by number', 'not a complete regulatory statement', 'Only 5.328AA, 5.340 and NF9', 'as published on 24 July 2026', 'page images of a scanned document', 'labels the gazette 55048; the document is 55046',
      '▾ marks a band narrower than this mark; the band itself is drawn at its true width'];
    ok('2e every limitation and the narrow-band legend present', lim.every(s => v.includes(s)), lim.filter(s => !v.includes(s)));
    ok('2f no exemption, Wi-Fi-band, licensing or measurement claim', !/Wi-Fi|unlicensed|licence-exempt|licensed| measured|received signal/i.test(v));
    const names = await p.$$eval('#bp-list .bp-e', bs => bs.map(x => x.textContent));
    const key = e => e.point ? e.point * 1e6 : e.R[0].hz[0];
    ok('2g twelve entries listed, in frequency order', JSON.stringify(names) === JSON.stringify([...FIX].sort((x, y) => key(x) - key(y)).map(e => e.n)), names);
    const lanes = await p.$$eval('#bp-view svg > text', ts => ts.map(t => t.textContent));
    ok('2h five editorial family lanes', FAMS.every(f => lanes.includes(f)), lanes);
    const kk = await p.evaluate(() => { const k = document.getElementById('bp-key'); if (!k) return null; const r = k.getBoundingClientRect();
      return { text: k.textContent, vis: k.checkVisibility() && r.height > 0 && !k.closest('details:not([open])'), sw: k.querySelectorAll('.bp-swa').length === 1 && k.querySelectorAll('.bp-swp').length === 1,
        afterChart: !!(document.getElementById('bp-box').compareDocumentPosition(k) & Node.DOCUMENT_POSITION_FOLLOWING) }; });
    ok('2r R3: the allocation/application key is visibly rendered next to the chart (not in a closed disclosure), with both swatches', !!kk && kk.vis && kk.sw && kk.afterChart
      && kk.text.includes('Solid bars are allocation rows of the plan’s South African column') && kk.text.includes('outlined bars are selected typical applications'), kk);
    const cap = await p.textContent('#bp-tbl caption');
    ok('2s table caption says it is a summary and that the details add qualifiers, footnotes and notes', /summary/.test(cap) && /qualifiers, footnote numbers and notes/.test(cap), cap);
    // table: every source row and application of the fixture, with status and page triplets
    const rows = await p.$$eval('#bp-tbl tbody tr', rs => rs.map(r => [...r.cells].map(c => c.textContent)));
    const fmt = h => { const n = h < 1e6 ? h / 1e3 : h / 1e6; const [a, z] = String(n).split('.'); return a.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (z ? '.' + z : ''); };
    const unit = h => h < 1e6 ? ' kHz' : ' MHz';
    const rtext = ([a, z]) => a === z ? fmt(a) + unit(a) : (unit(a) === unit(z) ? fmt(a) + '–' + fmt(z) + unit(z) : fmt(a) + unit(a) + '–' + fmt(z) + unit(z));
    const cite = s => 'Gazette 55046, ' + s.split(' ').map(t => { const [a, b, c] = t.split('/'); return `PDF p.${a} / printed p.${b} / gazette p.${c}`; }).join('; ');
    const exp = []; FIX.forEach(e => { e.R.forEach(r => exp.push([e.n, 'allocation row', rtext(r.hz), r.sv.map(([s, k]) => `${s} (${k})`).join('; '), cite(r.pages)])); });
    const got = rows.filter(r => r[1] === 'allocation row');
    const missRows = exp.filter(x => !got.some(g => JSON.stringify(g) === JSON.stringify(x)));
    ok(`2i all ${exp.length} source rows: edges, every service with its status, and page triplets, as typed from the source`, got.length === exp.length && missRows.length === 0, missRows.slice(0, 3));
    const apps = rows.filter(r => r[1] !== 'allocation row'), expApps = FIX.flatMap(e => e.A.map(a => [e.n, a]));
    ok(`2j all ${expApps.length} application records, with kind and geometry`, apps.length === expApps.length && expApps.every(([n, a], k) => { const r = apps.filter(x => x[0] === n)[expApps.filter(y => y[0] === n).findIndex(y => y[1] === a)];
      return r && (a.text ? r[1] === 'application (text only)' : a.pt ? r[1] === 'application (point)' && r[2] === rtext([a.pt, a.pt]) : r[1] === 'application' && r[2] === rtext(a.hz)) && /Gazette 55046, PDF p\./.test(r[4]); }), apps.slice(0, 4));
    // R4: every displayed range edge, parsed back to Hz without any formatting rule, equals the fixture exactly (table and details)
    const back = s => { const out = []; for (const m of s.matchAll(/(\d[\d ]*(?:\.\d+)?)( kHz| MHz)?–(\d[\d ]*(?:\.\d+)?) (kHz|MHz)|(\d[\d ]*(?:\.\d+)?) (kHz|MHz)/g)) {
        if (m[3] !== undefined) { const u1 = (m[2] || ' ' + m[4]).trim(), u2 = m[4]; out.push([hz(m[1].replace(/ /g, ''), u1), hz(m[3].replace(/ /g, ''), u2)]); }
        else out.push([hz(m[5].replace(/ /g, ''), m[6])]); } return out; };
    const allHz = new Set(FIX.flatMap(e => [...e.R.flatMap(r => r.hz), ...e.A.flatMap(a => a.hz || (a.pt ? [a.pt] : [])), ...(e.point ? [e.point * 1e6] : [])]));
    const cellEdges = rows.flatMap(r => back(r[2]).flat());
    const badCells = rows.filter(r => r[1] === 'allocation row' || r[1] === 'application' || r[1] === 'application (point)').flatMap(r => back(r[2]).flat().filter(h => !allHz.has(h)).map(h => r[0] + ': ' + r[2]));
    ok('2u R4: every table range edge parses back to an exact fixture edge in Hz (no rounding)', cellEdges.length >= 40 && badCells.length === 0, badCells);
    const mw = rows.filter(r => r[0] === 'Medium-wave (AM) broadcasting').map(r => r[2]);
    ok('2v R4: medium-wave ranges shown exactly as 526.5 kHz–1.6065 MHz (allocation) and 535.5 kHz–1.6065 MHz (application)', JSON.stringify(mw) === JSON.stringify(['526.5 kHz–1.6065 MHz', '535.5 kHz–1.6065 MHz']), mw);
    // detail panel: qualifiers, footnotes and material notes per entry
    const ord = await p.$$eval('#bp-list .bp-e', bs => bs.map(x => +x.dataset.i));
    const det = [];
    for (const i of ord) { await pick(p, i); det.push([i, await detail(p)]); }
    const byName = Object.fromEntries(det.map(([i, t]) => [names[ord.indexOf(i)], t]));
    const detBad = FIX.flatMap(e => { const t = byName[e.n] || '', seg = (t.split('Allocation rows')[1] || '').replace(/PDF p\.\d+ \/ printed p\.\d+ \/ gazette p\.\d+/g, ' | '); const lists = seg.split('Notes:')[0];
      return back(lists).flat().filter(h => !allHz.has(h)).map(h => e.n + ': ' + h); });
    ok('2w R4: every range edge in every entry’s details parses back to an exact fixture edge', detBad.length === 0, detBad);
    ok('2x R4: the medium-wave details show 526.5 kHz–1.6065 MHz and 535.5 kHz–1.6065 MHz', (byName['Medium-wave (AM) broadcasting'] || '').includes('526.5 kHz–1.6065 MHz') && (byName['Medium-wave (AM) broadcasting'] || '').includes('535.5 kHz–1.6065 MHz'));
    const qmiss = FIX.flatMap(e => (e.q || []).filter(s => !(byName[e.n] || '').includes(s)).map(s => e.n + ': ' + s));
    ok('2k details carry the required qualifiers, footnote IDs and material notes', qmiss.length === 0, qmiss);
    ok('2l details state primary/secondary for every service', FIX.every(e => e.R.every(r => r.sv.every(([s, k]) => (byName[e.n] || '').includes(s) && (byName[e.n] || '').includes(k === 'P' ? 'primary' : 'secondary')))));
    ok('2m every entry detail cites PDF/printed/gazette pages', det.every(([, t]) => /PDF p\.\d+ \/ printed p\.\d+ \/ gazette p\.\d+/.test(t)));
    ok('2n no page error', errs.length === 0, errs);
    // links
    const i7 = names.indexOf('1090 MHz (aircraft transponder replies and ADS-B)'); await pick(p, ord[i7]); await p.click('#bp-go1090'); await p.waitForTimeout(100);
    const L = await p.evaluate(() => ({ open: document.getElementById('ra-band').open, f: document.activeElement === document.querySelector('#ra-band summary') }));
    ok('2o E7 link opens §11’s band table and focuses it', L.open && L.f, L);
    const cov = await p.evaluate(() => { const s = document.querySelector('#ra-band summary'), r = s.getBoundingClientRect(), x = r.left + Math.min(20, r.width / 2), y = r.top + r.height / 2, hit = document.elementFromPoint(x, y);
      return { top: r.top, bottom: r.bottom, vh: innerHeight, uncovered: !!hit && (hit === s || s.contains(hit)) }; });
    ok('2t after the E7 link the focused summary is on screen and not under the fixed site header', cov.top >= 0 && cov.bottom <= cov.vh && cov.uncovered, cov);
    const i9 = names.indexOf('Hydrogen-line radio astronomy and passive sensing'); await pick(p, ord[i9]);
    ok('2p E9 links to §12A with the continuum-image qualification', await p.evaluate(() => !!document.querySelector('#bp-detail a[href="#radioastro"]')) && (await detail(p)).includes('It is not an image of the 1 400–1 427 MHz band'));
    ok('2q after Open, only the module was requested during the whole visit (no external request)', log.mod === 1 && log.ext.length === x0 && log.reqs.slice(n0).every(u => /signals-bandplan\.js/.test(u)), log.reqs.slice(n0));
    await b.close(); }

  // 3. geometry (K3) at 320, 390 and 1280 px; true widths, independent applications, no minimum width
  for (const vw of [320, 390, 1280]) { const { b, p } = await page({ viewport: { width: vw, height: 900 } }); await openBp(p);
    const G = await geom(p), W = G.w; let worst = 0, bad = [];
    const near = (a, z, k) => { const d = Math.abs(a - z); worst = Math.max(worst, d); if (d > 0.5) bad.push(k); };
    for (const g of G.g) { const e = FIX.find(f => f.n === (FIX[g.e] || {}).n) && FIX[g.e];
      if (e.point) { ok(`3a@${vw} E7 drawn as a point marker only (no bar)`, g.a.length === 0 && g.m.length === 1, g); near(g.m[0], xOf(e.point * 1e6, W), 'E7 marker'); }
      else { if (g.a.length !== e.R.length) bad.push(e.n + ' row count');
        e.R.forEach((r, k) => { const [x, w] = g.a[k] || [NaN, NaN]; near(x, xOf(r.hz[0], W), e.n + ' lo'); near(x + w, xOf(r.hz[1], W), e.n + ' hi'); });
        const nC = e.R.filter(r => xOf(r.hz[1], W) - xOf(r.hz[0], W) < 2).length; if (g.c !== nC) bad.push(e.n + ` carets ${g.c}≠${nC}`); }
      const drawn = e.A.filter(a => a.hz), pts = e.A.filter(a => a.pt);
      if (g.p.length !== drawn.length || g.pt.length !== pts.length) bad.push(e.n + ' application count');
      drawn.forEach((a, k) => { const [x, w] = g.p[k] || [NaN, NaN]; near(x, xOf(a.hz[0], W), e.n + ' app lo'); near(x + w, xOf(a.hz[1], W), e.n + ' app hi'); });
      pts.forEach((a, k) => near(g.pt[k], xOf(a.pt, W), e.n + ' point')); }
    ok(`3b@${vw} every drawn edge within 0.5 px of the independent log position (worst ${worst.toFixed(3)} px); carets only where true width < 2 px`, bad.length === 0, bad.slice(0, 6));
    const imt = G.g.find(g => FIX[g.e].n.startsWith('900 MHz'));
    ok(`3c@${vw} IMT900 drawn as two segments with the 915–925 MHz gap`, imt.p.length === 2 && imt.p[0][0] + imt.p[0][1] < imt.p[1][0] - 0.1, imt.p);
    const glo = G.g.find(g => FIX[g.e].n.startsWith('Satellite navigation (GPS'));
    ok(`3d@${vw} GLONASS ends at 1 610.5 MHz, past the 1 610 MHz row edge (unclipped)`, glo.p[2][0] + glo.p[2][1] > glo.a[0][0] + glo.a[0][1], [glo.p[2], glo.a[0]]);
    const ov = await p.evaluate(() => { const v = document.getElementById('bp-view'); return { sv: v.scrollWidth, cv: v.clientWidth, doc: document.documentElement.scrollWidth }; });
    ok(`3e@${vw} the band view does not overflow sideways`, ov.sv <= ov.cv + 1 && ov.doc <= vw + 1, ov);
    if (vw === 320) { // overlapping targets: a tap where several entries' targets overlap opens the chooser
      const pos = await p.evaluate(() => { const s = document.querySelector('#bp-view svg'), r = s.getBoundingClientRect(), hits = [...s.querySelectorAll('.bp-hit')];
        const a = hits.find(h => /1090/.test(h.textContent)); const bx = +a.getAttribute('x') + +a.getAttribute('width') - 2, y = +a.getAttribute('y') + 10;
        return { x: r.left + bx * r.width / s.viewBox.baseVal.width, y: r.top + y * r.height / s.viewBox.baseVal.height }; });
      await p.mouse.click(pos.x, pos.y); await p.waitForTimeout(50);
      const ch = await p.evaluate(() => ({ h: document.getElementById('bp-ch').hidden, n: document.querySelectorAll('#bp-ch button').length }));
      ok('3f@320 a tap on overlapping targets opens a chooser listing them', !ch.h && ch.n >= 2, ch);
      await p.click('#bp-ch button >> nth=1'); ok('3g@320 choosing from the chooser shows that entry', /Allocation rows/.test(await detail(p)));
      await p.focus('#bp-list .bp-e >> nth=0'); const seen = [];
      for (let k = 0; k < 12; k++) { await p.keyboard.press('Enter'); seen.push((await detail(p)).slice(0, 40)); await p.keyboard.press('ArrowRight'); }
      ok('3h@320 keyboard: every entry selectable from the list (Enter, arrows) with readable detail', new Set(seen).size === 12 && seen.every(s => s.length > 10), seen.length); }
    await b.close(); }

  // 4. lifecycle and failure (K6)
  { const { b, p } = await page({ mod404: true }); await openBp(p);
    ok('4a network failure: status names it, Try again offered, nothing shown', /could not be fetched/.test(await st(p)) && await p.textContent('#bp-open') === 'Try again' && await views(p) === 0); await b.close(); }
  { const { b, p } = await page({ modBody: JS + '\n//tampered' }); await openBp(p);
    ok('4b SRI refusal (bytes differ from the pinned fingerprint): refused, Try again, nothing shown', /did not match its fingerprint/.test(await st(p)) && await views(p) === 0); await b.close(); }
  { const { b, p } = await page({ modBody: JS.replace('function table() {', 'function table() { throw new Error("boom");') , html: HTML.replace(/(s\.src='signals-bandplan\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(JS.replace('function table() {', 'function table() { throw new Error("boom");'))}'`) });
    const c0 = Date.now(); await p.click('#bp-open'); await p.waitForFunction(() => /Couldn/.test(document.getElementById('bp-status').textContent), null, { timeout: 3000 }).catch(() => 0); const t = await st(p), dt = Date.now() - c0;
    ok('4c construction exception: promptly reported (not by the deadline), incomplete content withdrawn, Try again', /Couldn’t show the band chart \(boom\)/.test(t) && dt < 3000 && await views(p) === 0 && await p.evaluate(() => document.getElementById('bp-view').hidden && !document.getElementById('bp-open').hidden), t); await b.close(); }
  { const { b, p } = await page(); await openBp(p);
    await p.evaluate(() => { window.__sgBandPlan.open(); window.__sgBandPlan.open(); }); await p.waitForTimeout(200);
    ok('4d repeated Open never inserts a second set (one list, one chart box, one table)', await p.evaluate(() => ['#bp-view ol', '#bp-view .bp-box', '#bp-view #bp-tbl, #bp-view details.sg-tablebox'].every(q => document.querySelectorAll(q).length === 1)) && await views(p) === 1);
    await p.evaluate(() => window.dispatchEvent(new Event('pagehide'))); await p.waitForTimeout(100);
    const r = await p.evaluate(() => ({ v: document.getElementById('bp-view').hidden, t: document.getElementById('bp-status').textContent, b: document.getElementById('bp-open').hidden }));
    ok('4e leaving the page clears the view and resets its button', r.v && /Cleared when you left/.test(r.t) && !r.b, r);
    await p.evaluate(() => { const raf = window.requestAnimationFrame; window.__raf = raf;
      window.requestAnimationFrame = cb => setTimeout(() => { const e = performance.now() + 80; while (performance.now() < e); cb(performance.now()); }, 0); });
    await p.evaluate(() => window.__sgBandPlan.open(performance.now() - 14950)); await p.waitForTimeout(400);
    const d = await p.evaluate(() => ({ t: document.getElementById('bp-status').textContent, n: document.querySelectorAll('#bp-view svg[aria-labelledby="bp-t"]').length, b: document.getElementById('bp-open').textContent }));
    ok('4f deadline crossed during construction/reveal: nothing shown, Retry offered', d.n === 0 && /longer than 15 seconds/.test(d.t) && /Try again/.test(d.b), d);
    await p.evaluate(() => { window.requestAnimationFrame = window.__raf; }); await p.click('#bp-open'); await waitDone(p);
    ok('4g Retry after failure shows exactly one chart', await views(p) === 1);
    await p.evaluate(() => { window.dispatchEvent(new Event('pagehide')); window.__sgBandPlan.open(); window.dispatchEvent(new Event('pagehide')); }); await p.waitForTimeout(300);
    ok('4h a build retired by leaving never reveals (stale completion)', await views(p) === 0 && await p.evaluate(() => document.getElementById('bp-view').hidden));
    await b.close(); }
  { const { b, p, log } = await page({ delay: 600 }); await p.click('#bp-open'); await p.waitForTimeout(100);
    await p.evaluate(() => window.dispatchEvent(new Event('pagehide'))); await p.waitForTimeout(900);
    ok('4i leaving during the load: loader retires it, nothing shown, button reset', await views(p) === 0 && /Stopped when you left/.test(await st(p)) && await p.textContent('#bp-open') !== 'Try again', await st(p)); await b.close(); }
  { const { b, p } = await page({ delay: 600 });   // in-page (hash) navigation during the load: bounded same-page completion, other modules untouched
    const before = await p.evaluate(() => ({ mk: document.getElementById('mk-status')?.textContent, ra: document.getElementById('ra-status').textContent }));
    await p.click('#bp-open'); await p.evaluate(() => { location.hash = '#radioastro'; }); await waitDone(p);
    const after = await p.evaluate(() => ({ mk: document.getElementById('mk-status')?.textContent, ra: document.getElementById('ra-status').textContent, h: location.hash }));
    ok('4j hash navigation during the load: the chart completes within the deadline on the same page; §11 radio and §12A state unchanged', await views(p) === 1 && after.h === '#radioastro' && after.mk === before.mk && after.ra === before.ra, [before, after]);
    await b.close(); }

  // 4k–4o: R1 and R2 (deadline crossed inside drawing/setup; errors after the reveal)
  { const { b, p } = await page();
    await p.evaluate(() => { const v = document.getElementById('bp-view'); Object.defineProperty(v, 'clientWidth', { configurable: true, get() { const e = performance.now() + 300; while (performance.now() < e); return 900; } }); });
    await p.evaluate(() => window.__sgBandPlan ? 0 : 1); await p.click('#bp-open'); await waitDone(p);   // load the module (first Open, normal)
    const ok1 = await views(p) === 1;   // first open passes the deadline even with a 300 ms draw
    await p.evaluate(() => window.dispatchEvent(new Event('pagehide'))); await p.waitForTimeout(100);
    await p.evaluate(() => window.__sgBandPlan.open(performance.now() - 14800)); await p.waitForTimeout(800);
    const d = await p.evaluate(() => ({ n: document.querySelectorAll('#bp-view svg[aria-labelledby="bp-t"]').length, h: document.getElementById('bp-view').hidden, t: document.getElementById('bp-status').textContent, b: document.getElementById('bp-open').textContent }));
    ok('4k R1: a deadline crossed inside drawing (after the pre-reveal check) fails: nothing shown, Retry offered', ok1 && d.n === 0 && d.h && /longer than 15 seconds/.test(d.t) && d.b === 'Try again', d);
    await p.evaluate(() => { delete document.getElementById('bp-view').clientWidth; }); const r4k = await retry(p);
    ok('4k2 Retry after that shows exactly one chart', r4k && await views(p) === 1);
    await b.close(); }
  { const { b, p } = await page();
    await p.evaluate(() => { window.__RO = window.ResizeObserver; window.ResizeObserver = function () { throw new Error('observer failed'); }; });
    await openBp(p);
    const d = await p.evaluate(() => ({ h: document.getElementById('bp-view').hidden, t: document.getElementById('bp-status').textContent, b: document.getElementById('bp-open').textContent, bh: document.getElementById('bp-open').hidden }));
    ok('4l R2: an observer that throws during setup is a failure: view withdrawn, status names it, Try again', d.h && /Couldn’t show the band chart \(observer failed\)/.test(d.t) && d.b === 'Try again' && !d.bh, d);
    await p.evaluate(() => { window.ResizeObserver = window.__RO; }); const r4l = await retry(p);
    ok('4l2 Retry with a working observer shows exactly one chart', r4l && await views(p) === 1);
    await b.close(); }
  { const { b, p } = await page();
    await p.evaluate(() => { window.ResizeObserver = undefined; }); await openBp(p);
    ok('4m without ResizeObserver the chart is shown at its first width (deliberate)', await views(p) === 1 && /Shown/.test(await st(p)));
    await b.close(); }
  { const { b, p, errs } = await page(); await p.click('#ra-open'); await openBp(p);
    await p.evaluate(() => Object.defineProperty(document.getElementById('bp-view'), 'clientWidth', { configurable: true, get() { throw new Error('redraw failed'); } }));
    await p.setViewportSize({ width: 900, height: 900 }); await p.waitForTimeout(400);
    const d = await p.evaluate(() => ({ h: document.getElementById('bp-view').hidden, t: document.getElementById('bp-status').textContent, b: document.getElementById('bp-open').textContent, ra: document.querySelectorAll('#ra-view figure.ra-fig').length }));
    ok('4n R2: an error in a later redraw withdraws C13’s view, names it and offers Try again; the radio view is untouched', d.h && /\(redraw failed\)/.test(d.t) && d.b === 'Try again' && d.ra === 6 && !errs.some(e => /redraw failed/.test(e)), [d, errs]);
    await p.evaluate(() => { delete document.getElementById('bp-view').clientWidth; }); const r4n = await retry(p);
    ok('4n2 Retry after a redraw failure shows exactly one chart', r4n && await views(p) === 1);
    await b.close(); }
  { const { b, p, errs } = await page(); await p.click('#ra-open'); await openBp(p);
    await p.evaluate(() => Object.defineProperty(document.getElementById('bp-detail'), 'innerHTML', { configurable: true, set() { throw new Error('detail failed'); } }));
    await p.click('#bp-list .bp-e >> nth=2'); await p.waitForTimeout(200);
    const d = await p.evaluate(() => ({ h: document.getElementById('bp-view').hidden, t: document.getElementById('bp-status').textContent, b: document.getElementById('bp-open').textContent, ra: document.querySelectorAll('#ra-view figure.ra-fig').length }));
    ok('4o R2: an error while showing a selection withdraws C13’s view, names it and offers Try again; the radio view is untouched', d.h && /\(detail failed\)/.test(d.t) && d.b === 'Try again' && d.ra === 6 && !errs.some(e => /detail failed/.test(e)), [d, errs]);
    const r4o = await retry(p); if (r4o) await p.click('#bp-list .bp-e >> nth=2');
    ok('4o2 Retry after a selection failure shows one chart and selection works', r4o && await views(p) === 1 && /Allocation rows/.test(await detail(p)));
    await b.close(); }

  // 5. coexistence with the released radio view, duplicate IDs (R4)
  { const { b, p, errs } = await page();
    await p.click('#ra-open'); await p.click('#bp-open');
    await p.waitForFunction(() => /Shown|Couldn/.test(document.getElementById('ra-status').textContent), null, { timeout: 8000 }).catch(() => 0); await waitDone(p);
    const both = await p.evaluate(() => ({ ra: document.querySelectorAll('#ra-view figure.ra-fig').length, bp: document.querySelectorAll('#bp-view svg[aria-labelledby="bp-t"]').length }));
    ok('5a both §11 views open together (opened in the same moment)', both.ra === 6 && both.bp === 1, both);
    for (const id of ['mk-open']) if (await p.$('#' + id)) { await p.click('#' + id); await p.waitForTimeout(1500); }
    const dup = await p.evaluate(() => { const c = {}; for (const e of document.querySelectorAll('[id]')) c[e.id] = (c[e.id] || 0) + 1; return Object.entries(c).filter(([, n]) => n > 1); });
    ok('5b no duplicate IDs on the whole page with both §11 views and §12A open', dup.length === 0, dup);
    const bpIds = await p.evaluate(() => [...document.querySelectorAll('#bp-view [id], #bp-load [id]')].map(e => e.id).concat(['bp-view', 'bp-load', 'bp-h']));
    ok('5c every C13 ID uses the reserved bp- prefix', bpIds.every(i => i.startsWith('bp-')), bpIds.filter(i => !i.startsWith('bp-')));
    await p.evaluate(() => window.dispatchEvent(new Event('pagehide'))); await p.waitForTimeout(150);
    await p.click('#ra-open'); await p.waitForFunction(() => /Shown|Couldn/.test(document.getElementById('ra-status').textContent), null, { timeout: 8000 }).catch(() => 0);
    await p.click('#bp-open'); await waitDone(p);
    const rt = await p.evaluate(() => ({ ra: document.querySelectorAll('#ra-view figure.ra-fig').length, bp: document.querySelectorAll('#bp-view svg[aria-labelledby="bp-t"]').length }));
    ok('5d round trip (both open, leave, reopen both): both usable', rt.ra === 6 && rt.bp === 1, rt);
    await p.evaluate(() => window.__sgBandPlan.open()); await p.click('#bp-list .bp-e >> nth=0'); await p.click('#bp-list .bp-e >> nth=5'); await p.waitForTimeout(150);
    ok('5e C13 actions (repeat Open, selecting entries) leave the radio view as it was', await p.evaluate(() => document.querySelectorAll('#ra-view figure.ra-fig').length === 6 && !document.getElementById('ra-view').hidden));
    ok('5f no page error across the round trip', errs.length === 0, errs);
    await b.close(); }
  { const { b, p } = await page(); await openBp(p);   // C13 open first; radio view opened afterwards and left untouched by a C13 leave/reopen
    await p.click('#ra-open'); await p.waitForFunction(() => /Shown/.test(document.getElementById('ra-status').textContent), null, { timeout: 8000 }).catch(() => 0);
    await p.evaluate(() => window.dispatchEvent(new Event('pagehide'))); await p.waitForTimeout(100);
    const r = await p.evaluate(() => ({ raBtn: document.getElementById('ra-open').hidden, raSt: document.getElementById('ra-status').textContent }));
    await p.click('#ra-open'); await p.waitForFunction(() => /Shown/.test(document.getElementById('ra-status').textContent), null, { timeout: 8000 }).catch(() => 0);
    ok('5g after a leave, the radio diagrams reopen normally (released behaviour preserved)', /Cleared when you left/.test(r.raSt) && await p.evaluate(() => document.querySelectorAll('#ra-view figure.ra-fig').length) === 6, r);
    await b.close(); }

  console.log(`signals-bandplan-ui: ${pass} passed, ${fail} failed`);
  fs.rmSync(TMP, { recursive: true, force: true });
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e.stack || e); process.exit(1); });
