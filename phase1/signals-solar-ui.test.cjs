/* Signals page, section 10 (Solar frequencies, GOES-18 X-rays) — signals-solar-ui branch preview, 3 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules node phase1/signals-solar-ui.test.cjs [base-url]
 *   (static server on the repo, default 127.0.0.1:8899; external hosts blocked; Chromium)
 * Expectations are recomputed here from the committed derivative and SOURCE.json (values formatted independently, markers from the
 * flare rows, axis positions from the fixed 10^-9..10^-3 rule), not taken from the page's code.
 * BREAK=<name> edits the served signals-solar.js (signals.html's integrity is restamped for it), or, for HTML_BREAKS, the served
 * signals.html loader; the edit must apply (else exit 2) and the suite must fail. Names: see BREAKS and HTML_BREAKS below.
 * Revision r1 (GPT preview review R1, 3 Dec 2026): test 16 holds the module's own response, leaves the page while it is pending, and
 * releases it before or after the return (synthetic pagehide/pageshow events, as GPT's harness; not a real bfcache run). */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const DIR = 'assets/signals/solar/', SRC = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + 'SOURCE.json'))), A = SRC.assets.data;
const RAW = fs.readFileSync(path.join(ROOT, DIR + A.file)), D = JSON.parse(RAW);
const JS = fs.readFileSync(path.join(ROOT, 'signals-solar.js'), 'utf8'), HTML = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const BUDGET = { module: 30000, firstOpen: 50000 };   // release caps (bytes), accepted by Chad 3 Dec 2026: module 30,000 B, first open 50,000 B
const BREAKS = {
  'eager-load': [["window.__sgSolar = Object.freeze({", "setTimeout(() => open(performance.now()), 0); window.__sgSolar = Object.freeze({"]],
  'no-hash': [["if (await hex(buf) !== PINS.data[2])", "if (false)"]],
  'schema-mismatch': [["  if (!ok) throw new Error('the data file does not have the expected shape');", "  if (false) throw new Error('');"]],
  'stale-adopt': [["const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;", "const alive = () => true;"], ["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }", "function retire() { if (S.ctl) { S.ctl = null; } }"]],
  'no-abort': [["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }", "function retire() { S.gen++; if (S.ctl) { S.ctl = null; } }"]],
  'no-cap': [["return readCapped(r, Math.floor(PINS.data[1] * 1.25));", "return r.arrayBuffer();"]],
  'retry-on-any': [["if (!(e instanceof TypeError) || !alive() || left() < 0) throw e;", "if (!alive() || left() < 0) throw e;"]],
  'class-from-rounded': [["XRS-B level ${D.channels.b.b_level[i]}", "XRS-B level ${(x => { const [m, e] = x.toExponential(3).split('e'); const L = 'ABCMX'[+e + 8] || 'X'; return L + (Math.floor(+m * 10) / 10).toFixed(1); })(D.channels.b.flux[i])}"]],
  'ladder-on-A': [["They apply to XRS-B (0.1–0.8 nm) only, never to XRS-A.", "They apply to both channels."], ["XRS-B class</text>", "Flare class</text>"]],
  'excluded-minute-dropped': [["return (f === 'good' || f === 'interp') && v === 'ok'; };", "return (f === 'good' || f === 'interp') && v === 'ok' && !C.excluded_mask[i]; };"]],
  'join-gaps': [["return (f === 'good' || f === 'interp') && v === 'ok'; };", "return v !== 'fill'; };"]],
  'interp-solid': [["if (flagState(C.flag[i]) === 'interp' || flagState(C.flag[i + 1]) === 'interp') dash += seg; else solid += seg;", "solid += seg;"]],
  'auto-axis': [["const T0 = Date.UTC(2025, 10, 11, 8, 0, 0), LO = -9, HI = -3;", "const T0 = Date.UTC(2025, 10, 11, 8, 0, 0), LO = -8, HI = -3;"]],
  'nine-markers': [["return D.events.filter(e => e.status === 'EVENT_PEAK' || (e.flare_id === top.flare_id && (e.status === 'EVENT_START' || e.status === 'EVENT_END')))", "return D.events.filter(e => e.status !== 'POST_EVENT')"]],
  'end-as-emission-over': [["“End” is NOAA’s threshold: XRS-B halfway back to the pre-flare background, not the end of all emission.", "“End” is when the flare’s emission stopped."]],
  'primary-wording': [["['Instrument', 'X-Ray Sensor (XRS) on NOAA’s GOES-18, in geostationary orbit.", "['Instrument', 'X-Ray Sensor (XRS) on NOAA’s primary GOES satellite, in geostationary orbit."]],
  'au-normalised-claim': [["Not normalised to 1 AU (the file’s 1-AU factor here is 0.980).", "Normalised to 1 AU."]],
  'partial-panel': [["  retire(); clearView(); S.state = 'failed';", "  retire(); S.state = 'failed';"]],
  'no-leave-reset': [["  if (S.state === 'idle') return;\n  retire(); clearView();", "  return;\n  retire(); clearView();"]],
  'live-wording': [["<li><b>Not live</b>: a fixed historical replay, 11 November 2025.", "<li><b>Live</b>: updated every minute."]],
  'budget-over': [["(() => {\n'use strict';", "(() => {\n'use strict';\n/*" + 'x'.repeat(6000) + "*/"]],
};
const HTML_BREAKS = {   // the r1 loader fault, restored: no pagehide ownership of the pending module (the old-fault negative control)
  'loader-no-pagehide': [["addEventListener('pagehide',()=>{if(!s)return;g++;drop();", "addEventListener('pagehide',()=>{if(!s)return;"]],
  'loader-no-gen-check': [["s.onload=()=>{if(k!==g)return;drop();", "s.onload=()=>{drop();"], ["addEventListener('pagehide',()=>{if(!s)return;g++;drop();", "addEventListener('pagehide',()=>{if(!s)return;g++;clearTimeout(tm);"]],
};
if (BREAK && !BREAKS[BREAK] && !HTML_BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let jsServed = JS, htmlServed = HTML;
if (BREAK && HTML_BREAKS[BREAK]) { for (const [a, z] of HTML_BREAKS[BREAK]) { const b4 = htmlServed; htmlServed = htmlServed.replace(a, z); if (htmlServed === b4) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); } } console.log(`BREAK applied to the loader (pattern found): ${BREAK}`); }
else if (BREAK) { for (const [a, z] of BREAKS[BREAK]) { const b4 = jsServed; jsServed = jsServed.replace(a, z); if (jsServed === b4) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); } } console.log(`BREAK applied (pattern found): ${BREAK}`); }
if (BREAK === 'budget-over') BUDGET.module = Math.min(BUDGET.module, Buffer.byteLength(JS) + 1000);   // the padded module must exceed a cap set 1,000 B above the real one
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };

// ---------- independent expectations
const p2 = n => String(n).padStart(2, '0'), hm = (k, off = 0) => { const d = new Date(Date.UTC(2025, 10, 11, 8) + k * 60000 + off * 3600000); return `${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}`; };
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const fmt = v => { const e = Math.floor(Math.log10(v) + 1e-12); let m = v / 10 ** e; let s = m.toFixed(3); if (s === '10.000') return fmt(10 ** (e + 1)); return `${s} × 10${String(e).split('').map(c => SUP[c]).join('')}`; };
const K = t => (+t.slice(0, 2) - 8) * 60 + +t.slice(3);
const peaks = D.events.filter(e => e.status === 'EVENT_PEAK'), main = peaks.find(e => e.class.startsWith('X'));
const EXP_MARKS = D.events.filter(e => e.status === 'EVENT_PEAK' || (e.flare_id === main.flare_id && e.status !== 'POST_EVENT')).map(e => `${e.status === 'EVENT_PEAK' ? e.class : main.class} ${e.status.slice(6).toLowerCase()} ${e.t}`);
ok('0a pin', sha256(RAW) === A.sha256 && RAW.length === A.bytes && JS.includes(A.sha256));
ok('0b five expected markers from the flare rows', EXP_MARKS.length === 5, EXP_MARKS);
ok('0c loader integrity matches the module', HTML.includes(sri(JS)));

async function page(opts = {}) {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: opts.w || 1200, height: 900 } });
  const log = { mod: 0, a: 0, bytes: {}, failed: [], reqs: 0 }, errs = [];
  p.on('requestfailed', r => log.failed.push([r.url().split('/').pop().split('?')[0], (r.failure() || {}).errorText]));
  p.on('pageerror', e => errs.push(e.message));
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis|noaa\.gov/, r => r.abort());
  let js = opts.js || jsServed; const over = opts.dataOver ? Buffer.from(opts.dataOver) : null;
  if (over && !opts.keepPin) js = js.replace(A.sha256, sha256(over)).replace(`"${A.file}",${A.bytes},`, `"${A.file}",${over.length},`);
  await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: htmlServed.replace(/(s\.src='signals-solar\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(js)}'`) }));
  await p.route(/signals-solar\.js(\?|$)/, async r => { log.mod++; log.bytes.mod = Buffer.byteLength(js); if (opts.hold) await opts.hold;
    try { await r.fulfill({ contentType: 'application/javascript', body: js }); } catch (e) { log.modFulfil = String(e.message).slice(0, 80); } });
  await p.route(/assets\/signals\/solar\//, async r => { log.a++; log.reqs++; const n = log.reqs;
    if (opts.netFailFirst && n === 1) return r.abort('failed');
    if (opts.http) return r.fulfill({ status: opts.http, body: 'unavailable' });
    let body = over || RAW; log.bytes.data = body.length;
    if (opts.delay) await new Promise(z => setTimeout(z, opts.delay));
    if (opts.tamper) { body = Buffer.from(body); body[body.length - 20] ^= 1; }
    try { await r.fulfill({ body, contentType: 'application/json' }); } catch (e) { /* aborted */ } });
  if (opts.init) await p.addInitScript(opts.init);
  await p.goto(BASE + '/signals.html?design=full'); await p.waitForTimeout(300);
  return { b, p, log, errs };
}
const settle = p => p.waitForFunction(() => window.__sgSolarState && ['ready', 'failed'].includes(window.__sgSolarState.state), null, { timeout: 30000 });
const St = p => p.evaluate(() => ({ state: window.__sgSolarState.state, why: window.__sgSolarState.why, sel: window.__sgSolarState.sel, marks: window.__sgSolarState.marks, retries: window.__sgSolarState.retries, gen: window.__sgSolarState.gen }));
// R1 (9 Dec 2026): chart-dependent helpers report a missing chart as an explicit failure value instead of throwing, so a mutation that
// (correctly) leaves no chart cannot abort the run: readAt returns null (no readout), segs returns NaN for a missing path.
const readAt = async (p, k) => { if (!(await p.$('#sx-svg'))) return null; await p.focus('#sx-svg'); await p.keyboard.press('Home'); for (let i = 0; i < k; i++) await p.keyboard.press('ArrowRight'); return p.textContent('#sx-read'); };
const segs = d => typeof d === 'string' ? (d.match(/M/g) || []).length : NaN;
const paths = p => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('#sx-svg path')].map(e => [e.getAttribute('class') + ':' + e.dataset.ch, e.getAttribute('d')])));

(async () => {
  // 1. before open; open; requests; budgets
  { const { b, p, log, errs } = await page(); try {
    ok('1a catalogue entry 10 live and linked', /<li class="live"><span class="sg-n">10\.<\/span> <a href="#solar">/.test(HTML));
    await p.waitForTimeout(800); ok('1b nothing fetched before Open', log.mod === 0 && log.a === 0, log);
    const t0 = Date.now(); await p.click('#sx-open'); await settle(p);
    const s = await St(p); ok('1c ready, one generation for one Open', s.state === 'ready' && s.gen === 1, s);
    ok('1d exactly module + 1 asset on Open', log.mod === 1 && log.a === 1, log);
    const first = log.bytes.mod + log.bytes.data;
    ok('1e module within budget', log.bytes.mod <= BUDGET.module, log.bytes.mod); ok('1f first-open bytes within budget', first <= BUDGET.firstOpen, first);
    console.log('measured: module', log.bytes.mod, 'data', log.bytes.data, 'first open', first, 'ms', Date.now() - t0);
    ok('1g open button hidden, view shown', await p.evaluate(() => document.getElementById('sx-open').hidden && !document.getElementById('sx-view').hidden));
    // 2. wording
    const txt = (await p.textContent('#solar')).replace(/\s+/g, ' ');
    for (const [name, re] of [['B-only ladder', /They apply to XRS-B \(0\.1–0\.8 nm\) only, never to XRS-A/], ['level not a flare', /it is not a separate flare/],
      ['not 1 AU', /Not normalised to 1 AU/], ['integrated', /Integrated over the band/], ['not a spectrum', /Not a spectrum/], ['not live', /Not live: a fixed historical replay/],
      ['pre-2017', /not comparable to pre-2017 GOES values/], ['end threshold', /not the end of all emission/], ['good flag caveat', /not proof of perfect accuracy/],
      ['GOES-19 in Sources only', /described in Sources and not drawn here/], ['cross-check range', /0\.974–0\.998 times GOES-19’s \(median 0\.988\)/],
      ['proton caveat', /no dark-radiation correction for proton contamination during solar energetic particle events/], ['pre-2017 is XRS-A', /XRS-A \(0\.05–0\.4 nm\) is not comparable to pre-2017 GOES values/], ['credit', /NOAA NCEI/], ['rights', /redistributed and used without restriction/],
      ['units', /W m⁻²/], ['spacecraft named', /GOES-18/]]) ok('2 wording: ' + name, re.test(txt), name);
    ok('2 wording: never "primary" for the spacecraft', !/primary/i.test(txt));
    ok('2 wording: no XRS-A level/class', !/XRS-A (level|class)/.test(txt));
    // 3. readouts from the stored values; the 08:18 and 10:14 controls
    const r0 = await p.textContent('#sx-read');
    ok('3a default selection is the X5.1 peak minute', s.sel === K('10:04') && r0.includes('Minute starting 10:04 UTC (12:04 SAST)') && r0.includes(`XRS-B ≈ ${fmt(D.channels.b.flux[124])}`) && r0.includes('XRS-B level X5.1') && r0.includes('flare peak X5.1'), r0);
    for (const [t, lvl, shown] of [['08:18', 'C3.5', '3.600 × 10⁻⁶'], ['10:14', 'X2.9', '3.000 × 10⁻⁴']]) {
      const r = await readAt(p, K(t)); ok(`3b ${t}: stored level ${lvl} beside a rounded readout ${shown}`, r.includes(`XRS-B ≈ ${shown}`) && r.includes(`XRS-B level ${lvl}`) && D.channels.b.b_level[K(t)] === lvl, r); }
    const r1050 = await readAt(p, K('10:50'));
    ok('3c 10:50 dropped particle-spike second named, minute kept', /XRS-B quality: good, 59 of 60 s used, dropped seconds carried: particle spike/.test(r1050), r1050);
    for (const k of [0, 37, 200, 239]) { const r = await readAt(p, k);
      ok(`3d minute ${hm(k)} readout`, r.includes(`Minute starting ${hm(k)} UTC (${hm(k, 2)} SAST)`) && r.includes(`XRS-B ≈ ${fmt(D.channels.b.flux[k])}`) && r.includes(`XRS-A ≈ ${fmt(D.channels.a.flux[k])}`) && r.includes(`XRS-B level ${D.channels.b.b_level[k]}`), r); }
    await p.focus('#sx-svg'); await p.keyboard.press('End'); await p.keyboard.press('PageDown'); await p.keyboard.press('ArrowLeft');
    ok('3e keys: End, Page Down, left', (await St(p)).sel === 239 - 10 - 1);
    const bx = await p.locator('#sx-svg').boundingBox(), g = await p.evaluate(() => { const v = document.getElementById('sx-svg').viewBox.baseVal; return v.width; });
    // pointer: the x of minute 124 from the drawn peak marker
    const mx = await p.evaluate(() => +document.querySelector('.sx-mark[data-key="X5.1 peak 10:04"]').getAttribute('x1'));
    await p.mouse.click(bx.x + mx / g * bx.width, bx.y + bx.height / 2); ok('3f pointer selects the minute under it', (await St(p)).sel === 124, await St(p));
    // 4. lines: every minute good here, so one solid segment per adjacent pair, no dashes, nothing dropped
    const P = await paths(p);
    ok('4a both lines, 239 solid segments each', segs(P['sx-line:a']) === 239 && segs(P['sx-line:b']) === 239, [segs(P['sx-line:a']), segs(P['sx-line:b'])]);
    ok('4b no dashed segments', segs(P['sx-dash:a']) === 0 && segs(P['sx-dash:b']) === 0);
    // 5. markers
    ok('5a five markers, as the flare rows give', JSON.stringify(s.marks) === JSON.stringify(EXP_MARKS) && (await p.$$('.sx-mark')).length === 5, s.marks);
    const lab = await p.evaluate(() => [...document.querySelectorAll('#sx-svg text')].map(t => t.textContent));
    ok('5b marker labels', ['M1.4 peak', 'C6.8 peak', 'start', 'X5.1 peak', 'end'].every(x => lab.includes(x)), lab);
    // 6. fixed axis 10^-9 .. 10^-3 and the B-only ladder
    ok('6a seven decade labels 10⁻⁹..10⁻³', ['10⁻⁹', '10⁻⁸', '10⁻⁷', '10⁻⁶', '10⁻⁵', '10⁻⁴', '10⁻³'].every(x => lab.includes(x)));
    const yy = await p.evaluate(() => { const t = [...document.querySelectorAll('#sx-svg text')]; const f = s => +((t.find(e => e.textContent === s) || { getAttribute: () => NaN }).getAttribute('y')); return [f('10⁻³'), f('10⁻⁹'), f('10⁻⁶')]; });
    ok('6b log axis linear in decades', Math.abs((yy[0] + yy[1]) / 2 - yy[2]) < 0.6, yy);
    ok('6c ladder letters and "XRS-B class" heading', ['A', 'B', 'C', 'M', 'X', 'XRS-B class'].every(x => lab.includes(x)), lab);
    // 7. tables
    ok('7a minute table: 240 rows; 08:18 shows C3.5', (await p.$$eval('#sx-tbody tr', r => r.length)) === 240 && (await p.textContent('#sx-tbody tr:nth-child(19)')).includes('C3.5'));
    ok('7b flare table: ten rows, POST_EVENT background not given', (await p.$$eval('#sx-ebody tr', r => r.length)) === 10 && /POST_EVENT.*not given/.test(await p.textContent('#sx-ebody')));
    ok('7c no page errors', errs.length === 0, errs);
    // 8. leave: release and offer Open again
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
    const sl = await St(p); ok('8 pagehide releases the panel', sl.state === 'idle' && await p.evaluate(() => document.getElementById('sx-view').hidden && !document.getElementById('sx-open').hidden && document.getElementById('sx-view').innerHTML === ''), sl);
    } catch (e) { ok('1-8 block completed', false, String(e.message).slice(0, 200)); }
    await b.close(); }

  // 9. hash failure: nothing shown, no retry
  { const { b, p } = await page({ tamper: true }); await p.click('#sx-open'); await settle(p); const s = await St(p);
    ok('9 tampered file fails cleanly', s.state === 'failed' && /fingerprint/.test(s.why) && s.retries === 0 && await p.evaluate(() => document.getElementById('sx-view').hidden && document.getElementById('sx-view').innerHTML === ''), s); await b.close(); }
  // 10. schema failure (re-pinned so only the schema check can catch it)
  { const bad = JSON.parse(RAW); bad.channels.b.b_level[5] = 'C3.55'; const { b, p } = await page({ dataOver: JSON.stringify(bad) }); await p.click('#sx-open'); await settle(p); const s = await St(p);
    ok('10a schema mismatch fails cleanly', s.state === 'failed' && /expected shape/.test(s.why) && await p.evaluate(() => document.getElementById('sx-view').innerHTML === ''), s); await b.close(); }
  { const bad = JSON.parse(RAW); bad.events = bad.events.filter(e => !(e.status === 'EVENT_PEAK' && e.class === 'C6.8')); const { b, p } = await page({ dataOver: JSON.stringify(bad) }); await p.click('#sx-open'); await settle(p); const s = await St(p);
    ok('10b a flare list giving other than five markers fails', s.state === 'failed' && /five markers/.test(s.why), s); await b.close(); }
  // 11. body cap: a body over 1.25 × the pinned size is not read to the end
  { const big = Buffer.concat([RAW, Buffer.alloc(Math.ceil(A.bytes * 0.3), 32)]); const { b, p } = await page({ dataOver: big, keepPin: true }); await p.click('#sx-open'); await settle(p); const s = await St(p);
    ok('11 oversized body stopped, not retried', s.state === 'failed' && /larger than expected/.test(s.why) && s.retries === 0, s); await b.close(); }
  { const { b, p, log } = await page({ http: 503 }); await p.click('#sx-open'); await settle(p); const s = await St(p);
    ok('11b HTTP error fails, not retried', s.state === 'failed' && /HTTP 503/.test(s.why) && s.retries === 0 && log.reqs === 1, [s, log.reqs]); await b.close(); }
  // 11c. a failure after the panel was built (before commit) leaves nothing visible
  { const init = "(() => { const o = Element.prototype.setAttribute; Element.prototype.setAttribute = function (k, v) { if (k === 'viewBox' && this.id === 'sx-svg') throw new Error('x'); return o.call(this, k, v); }; })();";
    const { b, p } = await page({ init }); await p.click('#sx-open'); await settle(p); const s = await St(p);
    ok('11c failure while drawing: failed, view hidden and empty', s.state === 'failed' && /could not be shown/.test(s.why) && await p.evaluate(() => document.getElementById('sx-view').hidden && document.getElementById('sx-view').innerHTML === ''), s); await b.close(); }
  // 12. one retry on a network failure only
  { const { b, p, log } = await page({ netFailFirst: true }); await p.click('#sx-open'); await settle(p); const s = await St(p);
    ok('12 network failure retried once, then ready', s.state === 'ready' && s.retries === 1 && log.reqs === 2, [s, log.reqs]); await b.close(); }
  // 13. leave while loading: aborted, never adopted later
  { const { b, p, log } = await page({ delay: 1500 }); await p.click('#sx-open'); await p.waitForTimeout(300);
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))); await p.waitForTimeout(2500); const s = await St(p);
    ok('13a not adopted after leaving', s.state === 'idle' && await p.evaluate(() => document.getElementById('sx-view').hidden && document.getElementById('sx-view').innerHTML === ''), s);
    ok('13b in-flight request aborted', log.failed.some(([f, e]) => f === A.file && /ABORTED/.test(e || '')), log.failed); await b.close(); }
  // 14. quality states drawn from the flags (synthetic copy, re-pinned): interpolated dashed, bad and unknown gaps, floor marked
  { const q = JSON.parse(RAW); q.channels.b.flag[100] = 4; q.channels.b.flag[150] = 2; q.channels.a.flag[50] = 255; q.channels.b.flux[200] = 1e-9;
    const { b, p } = await page({ dataOver: JSON.stringify(q) }); try { await p.click('#sx-open'); await settle(p);
    const P = await paths(p);
    ok('14a interpolated minute: two dashed segments', segs(P['sx-dash:b']) === 2, segs(P['sx-dash:b']));
    ok('14b B solid segments exclude bad, floor and interpolated joins', segs(P['sx-line:b']) === 239 - 2 - 2 - 2, segs(P['sx-line:b']));
    ok('14c A unknown minute is a gap', segs(P['sx-line:a']) === 237, segs(P['sx-line:a']));
    ok('14d floor tick drawn', (await p.$$('.sx-floor')).length === 1);
    const R = [await readAt(p, 150), await readAt(p, 50), await readAt(p, 100), await readAt(p, 200)];
    ok('14e readouts name the states', /flagged bad \(gap\)/.test(R[0]) && /quality unknown \(gap\)/.test(R[1]) && /interpolated by NOAA/.test(R[2]) && /at the 10⁻⁹ floor \(not a measurement\)/.test(R[3]), R.map(r => r === null ? 'no chart' : String(r).slice(0, 60)));
    } catch (e) { ok('14 block completed', false, String(e.message).slice(0, 200)); } finally { await b.close(); } }
  // 15. narrow screen: no page overflow; context-flare labels do not overlap
  { const { b, p } = await page({ w: 390 }); try { await p.click('#sx-open'); await settle(p);
    ok('15a no horizontal overflow at 390 px', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    const boxes = await p.evaluate(() => [...document.querySelectorAll('#sx-svg text')].filter(t => /^(M1\.4|C6\.8)/.test(t.textContent)).map(t => { const r = t.getBBox(); return [r.x, r.x + r.width]; }));
    ok('15b M1.4 and C6.8 labels apart', boxes.length === 2 && boxes[0][1] < boxes[1][0], boxes);
    } catch (e) { ok('15 block completed', false, String(e.message).slice(0, 200)); } finally { await b.close(); } }

  // 16. (r1) leave while the module itself is pending; release it before / after the return; then a fresh Open must work
  for (const when of ['before-return', 'after-return']) {
    let release; const hold = new Promise(z => { release = z; });
    const { b, p, log, errs } = await page({ hold }); try {
      await p.click('#sx-open'); await p.waitForTimeout(300);
      ok(`16a ${when}: module requested, still pending`, log.mod === 1 && log.a === 0 && await p.evaluate(() => !window.__sgSolar), log);
      await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
      const ui = () => p.evaluate(() => ({ dis: document.getElementById('sx-open').disabled, hid: document.getElementById('sx-open').hidden, txt: document.getElementById('sx-open').textContent,
        st: document.getElementById('sx-status').textContent, view: document.getElementById('sx-view').hidden && document.getElementById('sx-view').innerHTML === '',
        state: window.__sgSolarState ? window.__sgSolarState.state : 'no module' }));
      const u0 = await ui(); ok(`16b ${when}: leaving retires the pending open (button usable, truthful status)`, !u0.dis && !u0.hid && /^Show the X-ray record/.test(u0.txt) && /Stopped when you left/.test(u0.st) && u0.view, u0);
      if (when === 'before-return') { release(); await p.waitForTimeout(1500); await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))); }
      else { await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))); release(); }
      await p.waitForTimeout(2000);
      const u1 = await ui(); ok(`16c ${when}: the late module neither fetches data nor shows the panel`, log.a === 0 && u1.view && u1.state !== 'ready' && u1.state !== 'loading' && !u1.dis && !u1.hid, [u1, log.a]);
      const before = log.mod; await p.click('#sx-open'); await settle(p); const s = await St(p);
      ok(`16d ${when}: a fresh Open after return works`, s.state === 'ready' && log.a === 1 && (await p.evaluate(() => !document.getElementById('sx-view').hidden)), [s, log.a, log.mod - before]);
      ok(`16e ${when}: no page errors`, errs.length === 0, errs);
    } catch (e) { ok(`16 ${when} block completed`, false, String(e.message).slice(0, 200)); }
    await b.close(); }

  console.log(`signals-solar-ui: ${pass} passed, ${fail} failed${BREAK ? ' (BREAK ' + BREAK + ')' : ''}`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e && e.stack || e); process.exit(1); });
