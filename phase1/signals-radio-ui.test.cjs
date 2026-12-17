/* Signals page, section 11 human-made radio (reference only: six illustrative diagrams) — signals-radio-ui preview, 6 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-radio-ui.test.cjs
 * Serves `git archive HEAD` from disk through Playwright routes at http://localhost/ (external hosts blocked; Chromium).
 * Contract: assessment rev 3 (GPT recheck PASS), Chad's D1–D10 (6 Dec). Expected values below are written from the cited sources,
 * NOT imported from signals-radio.js: Sun, The 1090 Megahertz Riddle, 2nd ed. (ch. 1 preamble chips 1010000101000000, PPM, 1 bit/µs;
 * ch. 3 DF17 layout 5/3/24/56/24, type code = first 5 bits of ME); readsb v3.16.17 readsb.c sample_rate 2400000; National Radio
 * Frequency Plan 2026 (Gazette 55046) broad bands 960–1164 and 1164–1215 MHz, table 1093.3 vs footnote 5.328AA 1092.3 MHz.
 * Caps (D8): first Open ≤ 14,000 B (all newly requested response-body bytes); signals.html static growth ≤ 7,000 B (0b, frozen 11 Dec 2026 to the
 * reviewed pair b232e15 / fdf63f6 in phase1/signals/historical-gates.cjs; every other check examines HEAD).
 * BREAK=<name> edits the served module (loader SRI restamped); the edit must apply (else exit 2) and the suite must fail. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'), os = require('os');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '', BASE_REF = process.env.BASE_REF || 'origin/main';
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'radio-ui-')); execFileSync('sh', ['-c', `git -C "${ROOT}" archive HEAD | tar -x -C "${TMP}"`]);
const sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
// ---- independent, source-pinned expectations
const EXP = {
  preamble: [0, 1, 3.5, 4.5], pulseW: 0.5,                       // µs (Sun ch. 1)
  df17Bits: [1, 0, 0, 0, 1],                                      // 17 = 10001 (protocol constant)
  fields: [['DF', 5], ['CA', 3], ['ICAO address', 24], ['ME', 56], ['PI', 24]], tc: 5,
  sampleUs: 5 / 12, samples: 13,                                 // 2.4 MS/s: 12 intervals over 5 bits, uniform
  bands: [[960, 1164], [1164, 1215]], marks: [1030, 1090],
  cap: 'Illustrative diagram from cited technical references; not a measurement.',
  firstOpen: 14000, staticGrowth: 7000,
};
const BREAKS = {
  'ppm-flipped': [["const t = 8 + i + (v ? 0 : 0.5);", "const t = 8 + i + (v ? 0.5 : 0);"]],
  'pulse-moved': [["const PRE = [0, 1, 3.5, 4.5]", "const PRE = [0, 1, 3.5, 5]"]],
  'sample-spacing': [["step = 1 / SPS;", "step = 1 / 2.5;"]],
  'grid-restarts': [["for (let j = 0; j * step <= 5 + 1e-9; j++) b += Ln(L + j * step * sc,", "for (let q = 0; q < 5; q++) for (let j = 0; j * step < 1 - 1e-9; j++) b += Ln(L + (q + j * step) * sc,"],
    ["y0 - h - 8, L + j * step * sc, y0, 'ra-smp');", "y0 - h - 8, L + (q + j * step) * sc, y0, 'ra-smp');"]],
  'field-length': [["['CA', 3]", "['CA', 4]"]],
  'df18-layout': [["'One DF17 ADS-B extended-squitter frame (112 bits)'", "'One DF18 ADS-B extended-squitter frame (112 bits)'"]],
  'position-unconditional': [["'Position messages only: needs a pair of'", "'Every accepted message: needs a pair of'"]],
  'narrow-highlight': [["[1164, 1215, 'radionavigation incl. satellite']];", "[1164, 1215, 'radionavigation incl. satellite'], [1087.7, 1093.3, 'ADS-B satellite']];"]],
  'example-message': [["return fig(3,", "b += T(20, 120, '8D4840D6202CC371C32CE0576098'); return fig(3,"]],
  'caption-removed': [["const CAP = 'Illustrative diagram from cited technical references; not a measurement.';", "const CAP = '';"]],
  'no-prereveal-check': [["    if (left() < 0) throw new Error(LATE);\n", "\n"]],
  'duplicate-insert': [["  if (S.state === 'ready' || S.state === 'building') return;", "  if (S.state === 'building') return;"], ["  retire(); clearView();\n  const gen", "  retire();\n  const gen"]],
  'stale-adopt': [["const alive = () => gen === S.gen && S.state === 'building';", "const alive = () => true;"]],
  'no-leave-reset': [["  if (S.state === 'idle') return;\n  retire();", "  return;\n  retire();"]],
  'narrow-shrinks': [["min-width:600px;", ""]],
  'extra-request': [["const html = CSS + f1()", "fetch('assets/signals/radio/extra.json').catch(() => 0); const html = CSS + f1()"]],
};
if (BREAK && !BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let JS = fs.readFileSync(path.join(TMP, 'signals-radio.js'), 'utf8');
if (BREAK) { for (const [a, z] of BREAKS[BREAK]) { const i = JS.indexOf(a); if (i < 0) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); } JS = JS.slice(0, i) + z + JS.slice(i + a.length); }
  console.log(`BREAK applied (pattern found): ${BREAK}`); }
const HTML_RAW = fs.readFileSync(path.join(TMP, 'signals.html'), 'utf8');
const HTML = HTML_RAW.replace(/(s\.src='signals-radio\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(JS)}'`);
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };

// 0. build-level
const committedSri = (HTML_RAW.match(/s\.src='signals-radio\.js\?v=[^']+';s\.integrity='([^']+)'/) || [])[1];
ok('0a committed loader SRI matches the committed module', committedSri === sri(fs.readFileSync(path.join(TMP, 'signals-radio.js'))), committedSri);
// 0b is a historical gate (11 Dec 2026, C13): §11's static growth is measured on its reviewed pair, RC head b232e15 against base fdf63f6,
// from Git objects in phase1/signals/historical-gates.cjs (same > 0 and ≤ 7,000 B test; HIST_FAULT controls; missing history fails).
const HIST0B = require('./signals/historical-gates.cjs').run('radio'); for (const r of HIST0B) ok(r.name, r.pass, r.info); const growth = HIST0B[0].info;
ok(`0c module within the first-Open cap ${EXP.firstOpen} B (D8)`, Buffer.byteLength(JS) <= EXP.firstOpen, Buffer.byteLength(JS));
ok('0d module makes no network call of its own and names no provider or receiver host', BREAK === 'extra-request' ? !/fetch\(|XMLHttpRequest/.test(JS) : !/fetch\(|XMLHttpRequest|adsb-feeder|opensky|workers\.dev/.test(JS));
console.log('measured: module', Buffer.byteLength(JS), 'B; signals.html growth (historical 0b, b232e15 vs fdf63f6)', growth, 'B');

async function page(opts = {}) {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: opts.viewport || { width: 1200, height: 900 }, javaScriptEnabled: opts.js !== false });
  const log = { mod: 0, ext: [], reqs: [], bytes: 0 }, errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('request', r => { const u = r.url(); log.reqs.push(u); if (!u.startsWith('http://localhost/')) log.ext.push(u); });
  await p.route('**/*', async r => {
    const u = new URL(r.request().url());
    if (u.host !== 'localhost') return r.abort();
    const rel = decodeURIComponent(u.pathname.slice(1)) || 'index.html';
    if (rel === 'signals.html') return r.fulfill({ contentType: 'text/html', body: opts.html || HTML });
    if (rel === 'signals-radio.js') { log.mod++;
      if (opts.mod404) return r.fulfill({ status: 404, body: '' });
      const body = opts.modBody || JS; log.bytes += Buffer.byteLength(body);
      return r.fulfill({ contentType: 'application/javascript', body }); }
    const f = path.join(TMP, rel); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
    return r.fulfill({ body: fs.readFileSync(f) });
  });
  await p.goto('http://localhost/signals.html?design=full'); await p.waitForTimeout(150);
  return { b, p, log, errs };
}
const shown = p => p.evaluate(() => document.querySelectorAll('#ra-view figure.ra-fig').length);
const openAndWait = async p => { await p.click('#ra-open'); await p.waitForFunction(() => /Shown|Couldn/.test(document.getElementById('ra-status').textContent), null, { timeout: 8000 }).catch(() => 0); };

(async () => {
  // 1. static, before Open (JS on), and with JS off
  { const { b, p, log } = await page();
    const t = await p.evaluate(() => ({ cat: [...document.querySelectorAll('#sg-list li')].find(l => /^\s*11\./.test(l.textContent))?.textContent.replace(/\s+/g, ' '),
      label: document.getElementById('ra-label')?.textContent, sec: document.getElementById('radio')?.textContent.replace(/\s+/g, ' '), hidden: document.getElementById('ra-view').hidden }));
    ok('1a catalogue line 11 reads reference explanation, no receiver measurements', /available: reference explanation \(no receiver measurements\)/.test(t.cat || ''), t.cat);
    ok('1b section label "Reference … No receiver measurements" visible before Open', /Reference/.test(t.label || '') && /No receiver measurements/.test(t.label || ''), t.label);
    ok('1c nothing fetched before Open (no module request)', log.mod === 0 && t.hidden === true);
    const need = ['1030 MHz', '1090 MHz', '8 µs preamble', '0, 1, 3.5 and 4.5 µs', '56 or 112 bits', 'one bit per microsecond', '120 µs', '2.4 million times a second', '5/12 µs',
      'CRC check passed', 'not the decoder’s only check', 'one-bit repair', 'already be known', 'Only position messages', 'downlink format = 17', 'DF18', 'control field',
      '960–1164 MHz', '1164–1215 MHz', '55046', '1087.7–1093.3', '1087.7–1092.3', 'not permission to transmit', 'sent, not received', 'Sampling rate is not bandwidth'];
    const miss = need.filter(s => !t.sec.includes(s));
    ok('1d static text carries the facts of all six diagrams', miss.length === 0, miss);
    const rows = await p.$$eval('#ra-frame tr', rs => rs.map(r => r.textContent.replace(/\s+/g, ' ').trim()));
    const ranges = rows.map(r => (r.match(/(\d+)–(\d+)/) || []).slice(1).map(Number)).map(([a, z]) => z - a + 1);
    ok('1e frame table: bit ranges give 5/3/24/56/24', JSON.stringify(ranges) === JSON.stringify(EXP.fields.map(f => f[1])), ranges);
    await b.close(); }
  { const { b, p, log } = await page({ js: false });
    const sec = await p.evaluate(() => document.getElementById('radio').textContent);
    ok('1f with JavaScript off, the text and the three tables are readable', /One DF17 ADS-B extended-squitter frame/.test(sec) && /version 2 reference rates/.test(sec) && /Government Gazette 55046/.test(sec) && log.mod === 0);
    await b.close(); }

  // 2. Open
  { const { b, p, log, errs } = await page();
    const before = log.reqs.length; await openAndWait(p);
    const st = await p.textContent('#ra-status');
    ok('2a Open shows six diagrams', await shown(p) === 6 && /Shown: six illustrative diagrams\. No measurements\./.test(st), st);
    const newReqs = log.reqs.slice(before);
    ok('2b Open requests exactly one file, the SRI-pinned module, and nothing else', log.mod === 1 && newReqs.length === 1 && /signals-radio\.js\?v=/.test(newReqs[0]), newReqs);
    ok(`2c first-Open bytes within ${EXP.firstOpen} B`, log.bytes > 0 && log.bytes <= EXP.firstOpen, log.bytes);
    const F = await p.evaluate(() => [...document.querySelectorAll('#ra-view figure.ra-fig')].map(f => ({ id: f.id, cap: f.querySelector('figcaption').textContent, title: f.querySelector('svg > title')?.textContent, role: f.querySelector('svg').getAttribute('role') })));
    ok('2d every diagram has a title, role=img and the exact illustrative caption', F.length === 6 && F.every(f => f.title && f.role === 'img' && f.cap.includes(EXP.cap)), F.map(f => f.cap.slice(0, 80)));
    ok('2e Open button hidden after success', await p.evaluate(() => document.getElementById('ra-open').hidden));

    // F2 geometry from the rendered SVG: scale from the "0 µs" and "8 µs" tick labels
    const g2 = await p.evaluate(() => { const s = document.querySelector('#ra-f2 svg'), tx = [...s.querySelectorAll('text')];
      const x0 = +tx.find(t => t.textContent === '0 µs').getAttribute('x'), x8 = +tx.find(t => t.textContent === '8 µs').getAttribute('x');
      const pr = [...s.querySelectorAll('rect')].filter(r => r.getAttribute('data-kind') === 'preamble').map(r => [+r.getAttribute('x'), +r.getAttribute('width')]);
      const da = [...s.querySelectorAll('rect')].filter(r => r.getAttribute('data-kind') === 'data').map(r => +r.getAttribute('x'));
      return { x0, sc: (x8 - x0) / 8, pr, da }; });
    const us = x => (x - g2.x0) / g2.sc, near = (a, z) => Math.abs(a - z) < 0.02;
    ok('2f F2 preamble pulses start at 0, 1, 3.5, 4.5 µs, each 0.5 µs wide', g2.pr.length === 4 && g2.pr.every(([x, w], i) => near(us(x), EXP.preamble[i]) && near(w / g2.sc, EXP.pulseW)), g2.pr.map(([x, w]) => [us(x), w / g2.sc]));
    const expData = EXP.df17Bits.map((v, i) => 8 + i + (v ? 0 : 0.5));
    ok('2g F2 data pulses follow PPM (1 early, 0 late) for DF = 17', g2.da.length === 5 && g2.da.every((x, i) => near(us(x), expData[i])), g2.da.map(us));

    // F3 proportions
    const g3 = await p.evaluate(() => { const s = document.querySelector('#ra-f3 svg');
      const f = [...s.querySelectorAll('rect.ra-field')].map(r => [r.getAttribute('data-name'), +r.getAttribute('x'), +r.getAttribute('width')]);
      const tc = s.querySelector('rect.ra-tc'); return { f, tc: tc && [+tc.getAttribute('x'), +tc.getAttribute('width')], title: s.querySelector('title').textContent, note: document.querySelector('#ra-f3 .ra-note')?.textContent || '' }; });
    const tot = g3.f.reduce((a, r) => a + r[2], 0);
    ok('2h F3 five blocks in order, widths proportional to 5/3/24/56/24', g3.f.length === 5 && g3.f.every((r, i) => r[0] === EXP.fields[i][0] && Math.abs(r[2] / tot - EXP.fields[i][1] / 112) < 1e-3), g3.f);
    const me = g3.f.find(r => r[0] === 'ME');
    ok('2i F3 type code is the first 5 bits of ME', !!g3.tc && me && Math.abs(g3.tc[0] - me[1]) < 0.01 && Math.abs(g3.tc[1] / tot - EXP.tc / 112) < 1e-3, g3.tc);
    ok('2j F3 titled DF17; DF18 named as not drawn', /One DF17 ADS-B/.test(g3.title) && !/DF18/.test(g3.title) && /DF18/.test(g3.note) && /not drawn/.test(g3.note), [g3.title, g3.note]);

    // F4 uniform grid
    const g4 = await p.evaluate(() => { const s = document.querySelector('#ra-f4 svg'), tx = [...s.querySelectorAll('text')];
      const x0 = +tx.find(t => t.textContent === '0 µs').getAttribute('x'), x1 = +tx.find(t => t.textContent === '1 µs').getAttribute('x');
      return { x0, sc: x1 - x0, xs: [...s.querySelectorAll('line.ra-smp')].map(l => +l.getAttribute('x1')) }; });
    const d = g4.xs.slice(1).map((x, i) => (x - g4.xs[i]) / g4.sc);
    ok('2k F4 one uniform sample grid, 5/12 µs apart, 12 intervals across 5 bits, not restarting at bit edges', g4.xs.length === EXP.samples && Math.abs((g4.xs[0] - g4.x0) / g4.sc) < 1e-3 && d.every(v => Math.abs(v - EXP.sampleUs) < 1e-3), { n: g4.xs.length, d: d.slice(0, 4) });

    // F5 semantics
    const t5 = await p.evaluate(() => document.getElementById('ra-f5').textContent.replace(/\s+/g, ' '));
    ok('2l F5 position decoding is conditional; other types end without a position; repair has its rule', /Position messages only/.test(t5) && /no position/.test(t5) && /One-bit repair attempt/.test(t5) && /already known/.test(t5) && /not the decoder’s only check/.test(t5) && /simplified/.test(t5), t5.slice(0, 300));

    // F6 bands and marks
    const g6 = await p.evaluate(() => { const s = document.querySelector('#ra-f6 svg');
      const bands = [...s.querySelectorAll('rect.ra-band')].map(r => [+r.getAttribute('data-lo'), +r.getAttribute('data-hi'), +r.getAttribute('x'), +r.getAttribute('width')]);
      return { bands, marks: [...s.querySelectorAll('line.ra-mark')].map(l => +l.getAttribute('x1')), txt: document.getElementById('ra-f6').textContent }; });
    ok('2m F6 exactly the two broad bands, 960–1164 and 1164–1215 MHz (no narrow highlight)', JSON.stringify(g6.bands.map(b => [b[0], b[1]])) === JSON.stringify(EXP.bands), g6.bands);
    const [lo, hi, bx, bw] = g6.bands[0] || [0, 1, 0, 1], mhz = x => lo + (x - bx) / bw * (hi - lo);
    ok('2n F6 1030 and 1090 MHz marked at the right place inside 960–1164', g6.marks.length === 2 && g6.marks.every((x, i) => Math.abs(mhz(x) - EXP.marks[i]) < 0.5), g6.marks.map(mhz));
    ok('2o F6 cites Gazette 55046 and records 1093.3 vs 1092.3 MHz', /55046/.test(g6.txt) && /1093\.3/.test(g6.txt) && /1092\.3/.test(g6.txt) && /not permission to transmit/.test(g6.txt));

    // values policy across the whole section
    const all = await p.evaluate(() => { const w = document.createTreeWalker(document.getElementById('radio'), NodeFilter.SHOW_TEXT), out = []; while (w.nextNode()) out.push(w.currentNode.nodeValue); return out.join('\n'); });   // one text node per line
    const hexRuns = (all.match(/[0-9A-F]{6,}/g) || []).filter(r => /[A-F]/.test(r) && /\d/.test(r));   // per text node
    ok('2p no complete message, aircraft address, callsign or receiver value anywhere in the section', hexRuns.length === 0 && !/dBFS|KLM|PH-|messages per second/i.test(all), hexRuns.slice(0, 5));
    ok('2q Open makes no external request (page fonts excepted, as before this section) and no page error', newReqs.every(u => u.startsWith('http://localhost/')) && log.ext.every(u => /fonts\.googleapis\.com/.test(u)) && errs.length === 0, [log.ext, errs]);
    await b.close(); }

  // 3. lifecycle
  { const { b, p } = await page(); await openAndWait(p);
    await p.evaluate(() => { window.__sgRadio.open(); window.__sgRadio.open(); }); await p.waitForTimeout(200); await p.click('#ra-open', { force: true }).catch(() => 0); await p.waitForTimeout(200);
    ok('3a repeated Open never inserts a second set', await shown(p) === 6, await shown(p));
    await b.close(); }
  { const { b, p } = await page(); await openAndWait(p);
    await p.evaluate(() => window.dispatchEvent(new Event('pagehide'))); await p.waitForTimeout(100);
    await p.evaluate(() => { const raf = window.requestAnimationFrame; window.__raf = raf;   // drawing overruns the deadline inside one task, before the timer can fire
      window.requestAnimationFrame = cb => setTimeout(() => { const e = performance.now() + 80; while (performance.now() < e); cb(performance.now()); }, 0);
      window.__sgRadio.open(performance.now() - 14960); });
    await p.waitForTimeout(400); await p.evaluate(() => { window.requestAnimationFrame = window.__raf; });
    const st = await p.textContent('#ra-status'), btn = await p.evaluate(() => { const x = document.getElementById('ra-open'); return [x.hidden, x.textContent]; });
    ok('3b deadline passed by the time of reveal: nothing shown, Retry offered', await shown(p) === 0 && /longer than 15 seconds/.test(st) && !btn[0] && /Try again/.test(btn[1]), [st, btn]);
    await p.click('#ra-open', { timeout: 2000 }).catch(() => 0); await p.waitForTimeout(300);
    ok('3c Retry after the deadline shows the six diagrams', await shown(p) === 6);
    await b.close(); }
  { const { b, p } = await page(); await openAndWait(p);
    await p.evaluate(() => { window.dispatchEvent(new Event('pagehide')); window.__sgRadio.open(); window.dispatchEvent(new Event('pagehide')); }); await p.waitForTimeout(300);
    const st = await p.textContent('#ra-status');
    ok('3d leaving while drawing is pending retires the attempt: no late reveal', await shown(p) === 0 && /Cleared when you left/.test(st), st);
    await b.close(); }
  { const { b, p } = await page({ modBody: JS + '\n/* altered */' }); await openAndWait(p);
    const st = await p.textContent('#ra-status');
    ok('3e a module that does not match its SRI is refused; nothing shown; Try again offered', await shown(p) === 0 && /fingerprint/.test(st) && /Try again/.test(await p.textContent('#ra-open')), st);
    await b.close(); }
  { const { b, p } = await page({ mod404: true }); await openAndWait(p);
    const st = await p.textContent('#ra-status');
    ok('3f a missing module fails cleanly; the static text stays', await shown(p) === 0 && /Couldn’t load the diagrams/.test(st) && /CRC check passed/.test(await p.textContent('#radio')), st);
    await b.close(); }
  { const { b, p } = await page({ viewport: { width: 375, height: 800 } }); await openAndWait(p);
    const w = await p.evaluate(() => ({ doc: document.documentElement.scrollWidth, figs: [...document.querySelectorAll('#ra-view figure.ra-fig')].map(f => [f.getBoundingClientRect().right, f.scrollWidth > f.clientWidth, f.querySelector('svg').getBoundingClientRect().width]) }));
    ok('3g narrow layout (375 px): the page does not scroll sideways; each diagram keeps a legible width (≥ 600 px) and scrolls inside its own figure', w.figs.length === 6 && w.figs.every(([r, sc, sw]) => r <= 376 && sc && sw >= 600) && w.doc <= 376, w);
    await b.close(); }
  { const { b, p } = await page(); await p.focus('#ra-open'); await p.keyboard.press('Enter');
    await p.waitForFunction(() => /Shown|Couldn/.test(document.getElementById('ra-status').textContent), null, { timeout: 8000 }).catch(() => 0);
    ok('3h keyboard: Enter on the focused Open button shows the diagrams', await shown(p) === 6);
    await b.close(); }

  console.log(`signals-radio-ui: ${pass} passed, ${fail} failed`);
  fs.rmSync(TMP, { recursive: true, force: true });
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e.stack || e); process.exit(1); });
