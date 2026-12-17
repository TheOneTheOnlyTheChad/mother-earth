/* Signals page, section 6 (Seismic frequencies) — signals-seismic-ui branch preview, 2 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules node phase1/signals-seismic-ui.test.cjs [base-url]
 *   (static server on the repo, default 127.0.0.1:8899; external hosts blocked; Chromium with real FLAC playback)
 * Expectations are recomputed here from the committed assets (pngjs decodes the grid; envelopes are read from the binary files; cell
 * edges come from the STFT parameters 20 Hz / 2048 / 512 and the 0.008-8 Hz row rule), not taken from the page's code.
 * BREAK=<name> edits the served signals-seismic.js (signals.html's integrity is restamped for it); the edit must apply (else exit 2)
 * and the suite must fail. Names: see BREAKS below.
 * F1 signals-polish (8 Dec 2026): block 21 plays each variant to its natural end (F1a, break ended-keeps-playing) and checks that
 *   clearView() drops the pooled grid (E14, break pool-kept; read through the state hook's hasPool). */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'); const { PNG } = require('pngjs');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const DIR = 'assets/signals/seismic/', SRC = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + 'SOURCE.json')));
const JS = fs.readFileSync(path.join(ROOT, 'signals-seismic.js'), 'utf8'), HTML = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const A = SRC.assets, file = k => fs.readFileSync(path.join(ROOT, DIR + A[k].file));
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const BUDGET = { module: 55000, firstOpen: 210000 };   // release caps (bytes), Chad 2 Dec 2026: P2 accepts the 55,000 B module cap (raised from the preview's 50,000 in r1); the 210,000 B first-open cap retained
const BREAKS = {
  'ended-keeps-playing': [["function ended(a) { stopLoop(); drawCursor(); if (cur() === a && $('ss-pmsg')) $('ss-pmsg').textContent = 'Finished. Press Play to hear it again.'; }", "function ended(a) { stopLoop(); drawCursor(); }"]],   // F1a (E13): pre-fix end handler, both variants
  'pool-kept': [["S.D = S.vel = S.cnt = S.codes = S.pool = null;", "S.D = S.vel = S.cnt = S.codes = null;"]],   // E14: pre-fix clearView
  'eager-load': [["window.__sgSeismic = Object.freeze({", "setTimeout(() => open(performance.now()), 0); window.__sgSeismic = Object.freeze({"]],
  'no-hash': [["['vel', 'grid', 'data', 'audio'].forEach((k, i) => { if (hs[i] !== PINS.files[k][2])", "['vel', 'grid', 'data', 'audio'].forEach((k, i) => { if (false)"]],
  'stale-adopt': [["const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;", "const alive = () => true;"], ["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } release(); }", "function retire() { if (S.ctl) { S.ctl = null; } release(); }"]],
  'no-abort': [["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } release(); }", "function retire() { S.gen++; if (S.ctl) { S.ctl = null; } release(); }"]],
  'counts-labelled-as-velocity': [["`raw counts min ${a[2 * s].toLocaleString('en-ZA')}, max ${a[2 * s + 1].toLocaleString('en-ZA')} (not ground motion)`", "`velocity min ${a[2 * s]}, max ${a[2 * s + 1]} µm/s`"]],
  'peak-as-total': [["Not the total or permanent ground motion, and not the earthquake’s size.", "This is how far the ground moved."]],
  'missing-prefilter-note': [["with a frequency taper of 0.004 / 0.008 / 8 / 9.5 Hz (zero below 0.004 and from 9.5 Hz; transitions 0.004–0.008 and 8–9.5 Hz; unity 0.008–8 Hz)", "with band-pass filtering"]],
  'transition-unstated': [["const edge = f0 < 0.008 ? ' · this bottom cell reaches into the 0.004–0.008 Hz filter transition' : f1 > 8 ? ' · this top cell reaches into the 8–9.5 Hz filter transition' : '';", "const edge = '';"]],
  'predicted-shown-as-pick': [["const SHORT = { P: ['P (predicted)', 2], S: ['S (predicted)', 18], A: ['Aftershock P (predicted)', 34] };", "const SHORT = { P: ['P arrival', 2], S: ['S arrival', 18], A: ['Aftershock P', 34] };"]],
  'timing-claim': [["Absolute UTC accuracy is not independently established; the record’s “timing quality 100” and clock-locked flag are reported metadata.", "Timing verified to within one second (timing quality 100)."]],
  'readout-overprecise': [["· ${fHz(f0)}–${fHz(f1)} Hz (bin centre ${fHz(fc)} Hz, period", "· ${fc.toFixed(6)} Hz (period"]],
  'two-players': [["function pauseOthers(mine) { for (const a of document.querySelectorAll('audio'))", "function pauseOthers(mine) { for (const a of [])"], ["  for (const a of [S.el, S.elx]) if (a && ev.target !== a && !a.paused) {", "  for (const a of []) if (a && ev.target !== a && !a.paused) {"]],
  'no-volume-inherit': [["for (const a of [S.el, S.elx]) if (a) { if (!a.paused) a.pause(); a.volume = vol(); }", "for (const a of [S.el, S.elx]) if (a) { if (!a.paused) a.pause(); }"], ["a.volume = vol(); a.src = u;", "a.src = u;"], ["a.volume = vol(); a.src = u;", "a.src = u;"], ["a.volume = vol(); const p = a.play();", "const p = a.play();"]],
  'autoplay': [["S.state = plot ? (aud.ok ? 'ready' : 'visual-only') : 'text-only';", "S.state = plot ? (aud.ok ? 'ready' : 'visual-only') : 'text-only'; if (S.el) S.el.play().catch(() => {});"]],
  'no-hidden-pause': [["document.addEventListener('visibilitychange', () => { if (!document.hidden) return;", "document.addEventListener('visibilitychange', () => { return;"]],
  'no-leave-reset': [["  if (S.state === 'idle') return;\n  retire(); clearView();", "  return;\n  retire(); clearView();"]],
  'speed-undeclared': [["Transformed recording: the processed velocity played 800× faster.", "Listen to the earthquake."], ["`Full hour, 800× faster (${A.full.seconds} s; 0.06 Hz heard as 47 Hz).", "`Full hour (${A.full.seconds} s)."]],
  'gain-undeclared': [["Separately levelled: ${A.excerpt.gain_vs_full_db.toFixed(2)} dB louder than the full recording, so its loudness can’t be compared with it.", "Enjoy."]],
  'partial-panel': [["  retire(); clearView(); S.state = 'failed';", "  retire(); S.state = 'failed';"]],
  'summary-unchecked': [["if (!gridSummaryOK(D, codes)) throw", "if (false) throw"], ["if (!waveSummaryOK(D, vel)) throw", "if (false) throw"]],
  'opt-no-cancel': [["  if (!j) return; j.cancelled = true; clearTimeout(j.tm); j.ctl.abort();", "  return;"]],
  'no-text-fallback': [["let codes = null; const plot = canPlot();", "let codes = null; const plot = true;"]],
  'live-wording': [["<li><b>Not live</b>: a fixed historical hour, 6 February 2023.</li>", "<li><b>Live</b>: updated continuously.</li>"]],
  'budget-over': [["(() => {\n'use strict';", "(() => {\n'use strict';\n/*" + 'x'.repeat(6000) + "*/"]],
};
if (BREAK && !BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let jsServed = JS;
if (BREAK) { for (const [a, z] of BREAKS[BREAK]) { const b4 = jsServed; jsServed = jsServed.replace(a, z); if (jsServed === b4) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); } } console.log(`BREAK applied (pattern found): ${BREAK}`); }
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };

// ---------- independent expectations
const FS = 20, NPS = 2048, HOP = 512, DF = FS / NPS, K0 = Math.ceil(0.008 / DF), K1 = Math.floor(8 / DF), ROWS = K1 - K0 + 1, C0 = NPS / 2 / FS, CELL = HOP / FS;
const COLS = Math.floor((72000 - NPS) / HOP) + 1;
const png = PNG.sync.read(file('grid')), code = (r, c) => png.data[4 * (r * png.width + c)];
const vel = new Float32Array(new Uint8Array(file('vel')).buffer), cnt = new Int32Array(new Uint8Array(file('counts')).buffer);
const rowEdges = r => { const k = K0 + ROWS - 1 - r; return [(k - 0.5) * DF, (k + 0.5) * DF]; };
const p2 = n => String(n).padStart(2, '0'), T0 = Date.UTC(2023, 1, 6, 1, 15, 0) + 19.536;
const utc0 = t => { const d = new Date(Math.floor(T0 + t * 1000)); return `${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}:${p2(d.getUTCSeconds())}`; };
for (const k of Object.keys(A)) ok(`pin ${k}`, sha256(file(k)) === A[k].sha256 && file(k).length === A[k].bytes && JS.includes(A[k].sha256));
ok('grid shape from STFT parameters', png.width === COLS && png.height === ROWS && ROWS === 819 && COLS === 137, [png.width, png.height, ROWS, COLS]);
ok('decoded-code hash pinned', JS.includes(A.grid.decoded_codes_sha256));

async function page(opts = {}) {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: opts.w || 1200, height: 900 } });
  const log = { mod: 0, a: {}, bytes: {}, failed: [] }, errs = [];
  p.on('requestfailed', r => log.failed.push([r.url().split('/').pop().split('?')[0], (r.failure() || {}).errorText]));
  p.on('pageerror', e => errs.push(e.message));
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis|earthscope|usgs\.gov/, r => r.abort());
  let js = opts.js || jsServed; const dataOver = opts.dataOver ? Buffer.from(opts.dataOver) : null;
  if (dataOver) js = js.replace(A.data.sha256, sha256(dataOver)).replace(`"${A.data.file}",${A.data.bytes},`, `"${A.data.file}",${dataOver.length},`);
  await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: HTML.replace(/(s\.src='signals-seismic\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(js)}'`) }));
  await p.route(/signals-seismic\.js(\?|$)/, r => { log.mod++; log.bytes.mod = Buffer.byteLength(js); r.fulfill({ contentType: 'application/javascript', body: js }); });
  await p.route(/assets\/signals\/seismic\//, async r => { const f = r.request().url().split('/').pop().split('?')[0]; log.a[f] = (log.a[f] || 0) + 1;
    const k = Object.keys(A).find(x => A[x].file === f); let body = (dataOver && k === 'data') ? dataOver : fs.readFileSync(path.join(ROOT, DIR + f)); log.bytes[f] = body.length;
    if (opts.delay && opts.delay[k]) await new Promise(z => setTimeout(z, opts.delay[k]));
    if (opts.tamper === k) { body = Buffer.from(body); body[body.length - 3] ^= 1; }
    try { await r.fulfill({ body, contentType: f.endsWith('.png') ? 'image/png' : f.endsWith('.json') ? 'application/json' : f.endsWith('.flac') ? 'audio/flac' : 'application/octet-stream' }); } catch (e) { /* aborted */ } });
  if (opts.init) await p.addInitScript(opts.init);
  await p.goto(BASE + '/signals.html?design=full'); await p.waitForTimeout(300);
  return { b, p, log, errs };
}
const settle = p => p.waitForFunction(() => window.__sgSeismicState && ['ready', 'visual-only', 'text-only', 'failed'].includes(window.__sgSeismicState.state), null, { timeout: 30000 });
const St = p => p.evaluate(() => ({ ...window.__sgSeismicState, sel: window.__sgSeismicState.sel }));

(async () => {
  // 1. before open; open; requests; budgets
  { const { b, p, log, errs } = await page();
    ok('1a catalogue entry 6 live and linked', /<li class="live"><span class="sg-n">6\.<\/span> <a href="#seismic">/.test(HTML));
    await p.waitForTimeout(800); ok('1b nothing fetched before Open', log.mod === 0 && Object.keys(log.a).length === 0, log);
    const t0 = Date.now(); await p.click('#ss-open'); await settle(p);
    const s = await St(p); ok('1c ready', s.state === 'ready', s);
    ok('1d exactly module + 4 assets on Open', log.mod === 1 && Object.keys(log.a).sort().join() === [A.vel.file, A.grid.file, A.data.file, A.audio.file].sort().join() && Object.values(log.a).every(n => n === 1), log);
    const first = Object.values(log.bytes).reduce((x, y) => x + y, 0);
    ok('1e module within budget', log.bytes.mod <= BUDGET.module, log.bytes.mod); ok('1f first-open bytes within budget', first <= BUDGET.firstOpen, first);
    console.log('measured: module', log.bytes.mod, 'first open', first, 'ms', Date.now() - t0);
    ok('1h player declares the 800× transformation', /800× faster/.test(await p.textContent('#ss-pmsg')), await p.textContent('#ss-pmsg'));
    ok('1g nothing playing after load', await p.evaluate(() => [...document.querySelectorAll('audio')].every(a => a.paused)));
    // 2. wording
    const txt = (await p.textContent('#seismic')).replace(/\s+/g, ' ');
    for (const [name, re] of [['predicted marks', /P \(predicted\)[\s\S]*S \(predicted\)[\s\S]*Aftershock P \(predicted\)/], ['not picks', /not measured picks/], ['processed peak', /Not the total or permanent ground motion/],
      ['filter corners', /0\.004 \/ 0\.008 \/ 8 \/ 9\.5 Hz/], ['timing', /Absolute UTC accuracy is not independently established/], ['speed', /800× faster/], ['not live (panel)', /Not live: a fixed historical hour/],
      ['magnitude', /Magnitude describes the earthquake, not the motion at this station/], ['credit', /doi:10\.7914\/SN\/II/], ['licence', /CC BY 4\.0/], ['ack', /NSF award 2435260/]])
      ok('2 wording: ' + name, re.test(txt));
    // 3. waveform readout vs the envelope file
    const ws = (await St(p)).wsel, wr = await p.textContent('#ss-wread');
    ok('3a waveform readout matches the file', wr.includes(`${utc0(ws)}–${utc0(ws + 1)} UTC`) && wr.includes(`min ${(vel[2 * ws] * 1e6).toFixed(1)}, max ${(vel[2 * ws + 1] * 1e6).toFixed(1)} µm/s`) && /processed recording/.test(wr), [ws, wr]);
    await p.focus('#ss-wcv'); await p.keyboard.press('PageDown'); await p.keyboard.press('ArrowRight');
    const ws2 = (await St(p)).wsel; ok('3b waveform keys move by minute and second', ws2 === ws - 59, ws2);
    // 4. spectrogram readout vs PNG code and STFT edges
    for (const [c, r] of [[60, 813], [10, 400], [100, 818], [0, 0]]) {
      await p.evaluate(([c, r]) => { const cv = document.getElementById('ss-gcv'); cv.focus(); }, [c, r]);
      const s0 = (await St(p)).sel; for (let i = 0; i < Math.abs(c - s0.col); i++) await p.keyboard.press(c > s0.col ? 'ArrowRight' : 'ArrowLeft');
      for (let i = 0; i < Math.abs(r - s0.row); i++) await p.keyboard.press(r > s0.row ? 'ArrowDown' : 'ArrowUp');
      const sel = (await St(p)).sel, rd = await p.textContent('#ss-gread'), v = code(r, c), [f0, f1] = rowEdges(r), fmt = f => f < 0.1 ? f.toFixed(4) : f < 1 ? f.toFixed(3) : f.toFixed(2);
      const lvl = v === 0 ? 'below −200 dB' : v === 255 ? 'above −60 dB' : `≈ ${(-200 + (v - 1) * 140 / 253).toFixed(1).replace('-', '−')} dB`;
      const tc = C0 + c * CELL;
      ok(`4 cell ${c},${r} readout`, sel.col === c && sel.row === r && rd.includes(`${fmt(f0)}–${fmt(f1)} Hz`) && rd.includes(lvl) && rd.includes(`window centred at ${utc0(tc)}`) && rd.includes('102.4 s window'), [sel, rd, lvl]);
      if (r === 818) ok('4b bottom cell transition stated', /reaches into the 0\.004–0\.008 Hz filter transition/.test(rd), rd);
      if (r === 0) ok('4c top cell transition stated', /reaches into the 8–9\.5 Hz filter transition/.test(rd), rd);
    }
    // 5. no-cell lead
    const bx = await p.locator('#ss-gcv').boundingBox(); await p.mouse.click(bx.x + bx.width * (10 / 3600), bx.y + bx.height / 2);
    ok('5 no cell in the lead', /no spectrogram cell here/.test(await p.textContent('#ss-gread')));
    // 6. pixel colour at a large low-frequency cell equals its code's colour (no pooling there)
    const col = await p.evaluate(() => { const cv = document.getElementById('ss-gcv'), b = cv.getBoundingClientRect(), cx = cv.getContext('2d'); const x = Math.round(cv.width * (1800 / 3600)), y = Math.round(cv.height * 0.985); return [...cx.getImageData(x, y, 1, 1).data]; });
    const t = 1800, cc = Math.round((t - C0) / CELL), rr = ROWS - 1, vv = code(rr, cc);
    const RAMP = ['#000004', '#1b0c41', '#4a0c6b', '#781c6d', '#a52c60', '#cf4446', '#ed6925', '#fb9b06', '#f7d13d', '#fcffa4'];
    const exp = vv === 0 ? [30, 34, 44] : vv === 255 ? [255, 255, 255] : (() => { const L = -200 + (vv - 1) * 140 / 253, q = Math.min(1, Math.max(0, (L + 200) / 140)), xx = q * 9, i = Math.min(8, Math.floor(xx)), fr = xx - i, h = (s, k) => parseInt(s.substr(k, 2), 16); return [1, 3, 5].map(k => Math.round(h(RAMP[i], k) + (h(RAMP[i + 1], k) - h(RAMP[i], k)) * fr)); })();
    ok('6 pixel colour of a bottom-row cell', exp.every((v2, k) => Math.abs(v2 - col[k]) <= 3), [col, exp, vv]);
    // 7. marks positions
    const marks = await p.evaluate(() => [...document.querySelectorAll('#ss-marks .ss-mark')].map(e => parseFloat(e.style.left)));
    const D = JSON.parse(file('data'));
    ok('7 three marks at the data times', marks.length === 3 && D.marks.every((m, i) => Math.abs(marks[i] - m.t / 36) < 0.01), marks);
    // 8. counts toggle
    await p.check('#ss-q-counts'); await p.waitForFunction(() => window.__sgSeismicState.qty === 'counts', null, { timeout: 10000 });
    const cr = await p.textContent('#ss-wread'), w3 = (await St(p)).wsel;
    ok('8a counts readout from the counts file, labelled', cr.includes(`raw counts min ${cnt[2 * w3].toLocaleString('en-ZA')}`) && /not ground motion/.test(cr) && log.a[A.counts.file] === 1, cr);
    ok('8b counts note', /not ground motion and not corrected for the instrument/.test(await p.textContent('#ss-qmsg')));
    await p.check('#ss-q-vel'); ok('8c back to velocity', (await St(p)).qty === 'vel');
    // 9. playback: full; mapping; volume; excerpt
    await p.evaluate(() => { const v = document.getElementById('ss-vol'); v.value = '0.3'; v.dispatchEvent(new Event('input')); });
    await p.click('#ss-play'); await p.waitForTimeout(1200);
    const pl = await p.evaluate(() => { const a = [...document.querySelectorAll('#seismic audio')][0]; return { t: a.currentTime, d: a.duration, paused: a.paused, v: a.volume }; });
    ok('9a full plays at 16 kHz length 4.5 s, volume 0.3', !pl.paused && pl.t > 0.3 && Math.abs(pl.d - 4.5) < 0.05 && Math.abs(pl.v - 0.3) < 1e-6, pl);
    const clk = await p.textContent('#ss-clock'), m = clk.match(/^([\d.]+) \/ 4\.5 s · (\d\d:\d\d:\d\d) UTC/);
    ok('9b clock maps playback × 800 from the first sample', m && Math.abs((Date.UTC(2023, 1, 6, ...m[2].split(':').map(Number)) - T0) / 1000 - parseFloat(m[1]) * 800) <= 80 + 1, clk);
    await p.check('#ss-v-pexc'); await p.waitForFunction(() => window.__sgSeismicState.variant === 'pexc', null, { timeout: 10000 });
    const ex = await p.evaluate(() => { const a = [...document.querySelectorAll('#seismic audio')]; return a.map(x => ({ d: x.duration, v: x.volume, paused: x.paused })); });
    ok('9c excerpt loaded once, 0.7 s, inherits volume, full paused', log.a[A.pexc.file] === 1 && ex.length === 2 && Math.abs(ex[1].d - 0.7) < 0.05 && Math.abs(ex[1].v - 0.3) < 1e-6 && ex[0].paused, ex);
    ok('9d excerpt gain declared', /30\.89 dB louder than the full recording/.test(await p.textContent('#ss-pmsg')));
    await p.click('#ss-play'); await p.waitForTimeout(300); const ck2 = await p.textContent('#ss-clock');
    ok('9e excerpt clock starts at 01:28:40', /· 01:(28|29|30|31|32|33|34|35|36|37):\d\d UTC/.test(ck2), ck2);
    await p.click('#ss-stop');
    // 10. one player across sections 4, 5, 6
    await p.check('#ss-v-full'); await p.waitForTimeout(200); ok('9f full variant message declares 800× and one gain', /800× faster[\s\S]*One gain for the whole file/.test(await p.textContent('#ss-pmsg')), await p.textContent('#ss-pmsg'));
    await p.click('#sd-open'); await p.waitForFunction(() => window.__sgSoundState && window.__sgSoundState.state === 'ready', null, { timeout: 25000 });
    await p.click('#ss-play'); await p.waitForTimeout(300); await p.click('#sd-play'); await p.waitForTimeout(400);
    let au = await p.evaluate(() => ({ s6: [...document.querySelectorAll('#seismic audio')].every(a => a.paused), s4: [...document.querySelectorAll('#sound audio')].some(a => !a.paused) }));
    ok('10a section 4 Play pauses section 6', au.s6 && au.s4, au);
    await p.click('#ss-play'); await p.waitForTimeout(400);
    au = await p.evaluate(() => ({ s6: [...document.querySelectorAll('#seismic audio')].some(a => !a.paused), s4: [...document.querySelectorAll('#sound audio')].every(a => a.paused) }));
    ok('10b section 6 Play pauses section 4', au.s6 && au.s4, au);
    await p.click('.sa-open[data-rec="C"]'); await p.waitForFunction(() => window.__sgAnimalsState && ['ready', 'visual-only'].includes(window.__sgAnimalsState.state), null, { timeout: 25000 }).catch(() => {});
    await p.click('#sa-play').catch(() => {}); await p.waitForTimeout(400);
    au = await p.evaluate(() => ({ s6: [...document.querySelectorAll('#seismic audio')].every(a => a.paused), s5: [...document.querySelectorAll('#calls audio')].some(a => !a.paused) }));
    ok('10c section 5 Play pauses section 6', au.s6 && au.s5, au);
    await p.click('#ss-play'); await p.waitForTimeout(400);
    au = await p.evaluate(() => ({ s6: [...document.querySelectorAll('#seismic audio')].some(a => !a.paused), s5: [...document.querySelectorAll('#calls audio')].every(a => a.paused) }));
    ok('10d section 6 Play pauses section 5', au.s6 && au.s5, au);
    // 11. hidden pause
    await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
    ok('11 hidden page pauses', await p.evaluate(() => [...document.querySelectorAll('#seismic audio')].every(a => a.paused)));
    await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); });
    // 12. pagehide releases
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
    const ph = await St(p); ok('12 pagehide releases everything', ph.state === 'idle' && !ph.hasAudio && !ph.hasExcerpt && ph.urls === 0 && await p.evaluate(() => document.getElementById('ss-view').hidden && document.querySelectorAll('#seismic audio').length === 0), ph);
    ok('12b no page errors', errs.length === 0, errs);
    await b.close(); }
  // 13. integrity failures: nothing shown
  for (const k of ['grid', 'data', 'vel', 'audio']) { const { b, p } = await page({ tamper: k }); await p.click('#ss-open'); await settle(p);
    const s = await St(p); ok(`13 tampered ${k}: failed, nothing shown`, s.state === 'failed' && /fingerprint/.test(s.why) && await p.evaluate(() => document.getElementById('ss-view').hidden), s); await b.close(); }
  // 14. stale: leave during loading, then the slow asset arrives
  { const { b, p, log } = await page({ delay: { grid: 2500 } }); await p.click('#ss-open'); await p.waitForTimeout(600);
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))); await p.waitForTimeout(3500);
    const s = await St(p); ok('14 no adoption after leaving', s.state === 'idle' && await p.evaluate(() => document.getElementById('ss-view').hidden), s);
    ok('14c the in-flight request was aborted', log.failed.some(([f, e]) => f === A.grid.file && /ABORT/i.test(e || '')), log.failed);
    ok('14b generation retired (counter advanced)', s.gen >= 2, s.gen); await b.close(); }
  // 15. optional job cancel: switch back before counts arrive
  { const { b, p, log } = await page({ delay: { counts: 2500 } }); await p.click('#ss-open'); await settle(p);
    await p.check('#ss-q-counts'); await p.waitForTimeout(200); ok('15a counts job running', (await St(p)).cjob);
    await p.check('#ss-q-vel'); await p.waitForTimeout(3000); const s = await St(p);
    ok('15b cancelled job never adopts', !s.cjob && !s.hasCounts && s.qty === 'vel', s);
    ok('15c cancelling the optional job aborts its request', log.failed.some(([f, e]) => f === A.counts.file && /ABORT/i.test(e || '')), log.failed); await b.close(); }
  // 16. text fallback without 2D canvas
  { const { b, p } = await page({ init: () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, o) { return t === '2d' ? null : g.call(this, t, o); }; } });
    await p.click('#ss-open'); await settle(p); const s = await St(p);
    ok('16 text-only with tables', s.state === 'text-only' && await p.evaluate(() => document.querySelectorAll('#ss-tbody tr').length === 60 && document.querySelectorAll('#ss-ptbody tr').length === 3), s); await b.close(); }
  // 17. deadline
  { const { b, p } = await page({ delay: { data: 21500 } }); await p.click('#ss-open'); await settle(p); const s = await St(p);
    ok('17 20 s deadline: failed, nothing shown', s.state === 'failed' && /20 seconds/.test(s.why), s); await b.close(); }
  // 18. table checks against files
  { const D = JSON.parse(file('data'));
    let good = true; for (let mn = 0; mn < 60; mn++) { let best = 0; for (let s = mn * 60; s < mn * 60 + 60; s++) best = Math.max(best, -vel[2 * s], vel[2 * s + 1]); if (Math.abs(best * 1e6 - D.summary_wave[mn][0]) > 0.002) good = false; }
    ok('18 per-minute velocity table matches the envelope', good);
    ok('18b colour range is Chad’s P1 (−200 to −60 dB)', D.grid.lo_db === -200 && D.grid.hi_db === -60);
    ok('18c every minute names a strongest cell with an unrounded dB that encodes to its code', D.summary_grid.every(([r, c, v, db], mn) => (r === -1 && !Array.from({ length: COLS }, (_, x) => C0 + x * CELL).some(t => t >= mn * 60 && t < mn * 60 + 60)) || r >= 0 && code(r, c) === v && Number.isFinite(db) && (db > -60 ? v === 255 : db < -200 ? v === 0 : Math.abs(1 + (db + 200) / 140 * 253 - v) <= 0.62))); }
  // 19. a hash-valid data file whose summary disagrees with the waveform is refused
  { const D = JSON.parse(file('data')); D.summary_wave[10][0] += 5; const body = JSON.stringify(D);
    const { b, p } = await page({ dataOver: body }); await p.click('#ss-open'); await settle(p); const s = await St(p);
    ok('19 summary checked against the waveform', s.state === 'failed' && /summary/.test(s.why), s); await b.close(); }
  // 20. a drawing failure after the panel is shown clears it (no partial panel)
  { const { b, p } = await page(); await p.click('#ss-open'); await settle(p);
    await p.evaluate(() => { CanvasRenderingContext2D.prototype.putImageData = () => { throw new Error('x'); }; }); await p.setViewportSize({ width: 900, height: 900 }); await p.waitForTimeout(800);
    const s = await St(p); ok('20 failure after reveal clears the view', s.state === 'failed' && await p.evaluate(() => document.getElementById('ss-view').hidden && document.getElementById('ss-view').innerHTML === ''), s); await b.close(); }
  // 21. F1a natural end for both variants; Play again after the end; E14 clearView drops the pooled grid
  { const { b, p, errs } = await page(); await p.click('#ss-open'); await settle(p);
    const FIN = 'Finished. Press Play to hear it again.', msg = () => p.textContent('#ss-pmsg');
    const endOf = async i => { await p.waitForFunction(k => { const a = [...document.querySelectorAll('#seismic audio')][k]; return a && a.ended; }, i, { timeout: 12000 }); await p.waitForTimeout(150); };
    try {
      ok('21a pooled grid held while the chart is shown', (await St(p)).hasPool === true);
      await p.click('#ss-play'); await endOf(0); const s1 = await St(p);
      ok('21b full hour plays to its end: status says finished, loop stopped', (await msg()) === FIN && !s1.loopOn, [await msg(), s1.loopOn]);
      await p.click('#ss-play'); await p.waitForTimeout(400);
      const a1 = await p.evaluate(() => { const a = [...document.querySelectorAll('#seismic audio')][0]; return { t: a.currentTime, paused: a.paused }; });
      ok('21c Play after the end starts the full hour again from the start', !a1.paused && a1.t > 0 && a1.t < 1.5 && /^Playing the full hour/.test(await msg()), [a1, await msg()]);
      await p.click('#ss-stop');
      await p.check('#ss-v-pexc'); await p.waitForFunction(() => window.__sgSeismicState.variant === 'pexc' && window.__sgSeismicState.hasExcerpt, null, { timeout: 10000 });
      await p.click('#ss-play'); await endOf(1); const s2 = await St(p);
      ok('21d P-wave excerpt plays to its end: status says finished, loop stopped', (await msg()) === FIN && !s2.loopOn, [await msg(), s2.loopOn]);
      await p.click('#ss-play'); await p.waitForTimeout(200);
      ok('21e Play after the end starts the excerpt again', /^Playing the P-wave excerpt/.test(await msg()), await msg());
      await p.click('#ss-stop'); ok('21f Stop still says Stopped', (await msg()) === 'Stopped.', await msg());
      await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
      const s3 = await St(p); ok('21g clearView drops the pooled grid (E14)', s3.state === 'idle' && s3.hasPool === false, s3);
      ok('21h no page errors', errs.length === 0, errs);
    } catch (e) { ok('21 block completed', false, String(e.message).slice(0, 200)); }
    await b.close(); }
  // 21i. E14 also on failure after reveal (the path of check 20)
  { const { b, p } = await page(); await p.click('#ss-open'); await settle(p);
    await p.evaluate(() => { CanvasRenderingContext2D.prototype.putImageData = () => { throw new Error('x'); }; }); await p.setViewportSize({ width: 900, height: 900 }); await p.waitForTimeout(800);
    const s = await St(p); ok('21i failure after reveal also drops the pooled grid', s.state === 'failed' && s.hasPool === false, s); await b.close(); }
  console.log(`signals-seismic-ui: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e.stack); process.exit(1); });
