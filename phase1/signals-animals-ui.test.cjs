/* Signals page, section 5 (Animal calls) — signals-animals-ui preview, 2 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules node phase1/signals-animals-ui.test.cjs [base-url]
 *   (static server on the repo, default 127.0.0.1:8899; external hosts blocked; Chromium with real FLAC playback)
 * Expectations are recomputed here from the committed assets (pngjs decodes each grid; the row table, cell bounds, pooled
 * pixel codes, colours and per-second summaries are recomputed from the STFT parameters in SOURCE.json), not taken from the
 * page's code. BREAK=<name> edits the served signals-animals.js (signals.html's integrity hash is restamped for it); the edit
 * must apply (else exit 2) and the suite must fail:
 *   eager-load no-hash allow-unused-code fill-time fake-row no-band-states removed-as-unrecorded stale-adopt no-abort
 *   no-revoke no-hidden-pause no-leave-reset two-players x6-unmapped readout-overprecise no-text-fallback partial-panel budget-over
 *   (recheck, GPT preview review R2–R4) no-volume-inherit x6-no-cancel x6-stale-select play-reject-unguarded summary-unchecked */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'); const { PNG } = require('pngjs');
const { execSync } = require('child_process');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const DIR = 'assets/signals/animals/', SRC = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + 'SOURCE.json')));
const JS = fs.readFileSync(path.join(ROOT, 'signals-animals.js'), 'utf8'), HTML = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const DATA = JSON.parse(JS.split('const DATA = ')[1].split(';\n/* END BUILDER DATA */')[0]);
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const BREAKS = {
  'eager-load': [["window.__sgAnimals = Object.freeze({", "setTimeout(() => open('A', performance.now()), 0); window.__sgAnimals = Object.freeze({"]],
  'no-hash': [["if (hf !== r.audio.sha256) throw new Error('the audio file does not match its fingerprint');", '']],
  'allow-unused-code': [["if (c === 0 || (c > V1 && c < ABOVE)) throw new Error('the spectrogram holds an undeclared code');", '0;']],
  'fill-time': [["const colEdges = c => { const s = R().stft, m = s.c0 + c * s.cell; return [m - s.cell / 2, m + s.cell / 2]; };",
                 "const colEdges = c => { const s = R().stft, m = s.c0 + c * s.cell; return [c === 0 ? 0 : m - s.cell / 2, c === R().grid.cols - 1 ? R().audio.seconds : m + s.cell / 2]; };"]],
  'fake-row': [["const rowEdges = r => { const i = nrows() - 1 - r, [a, b] = R().rowbins[i], df = R().stft.df; return [(a - 0.5) * df, (b - 0.5) * df, b - a]; };",
                "const rowEdges = r => { const i = nrows() - 1 - r, [a, b] = R().rowbins[i], df = R().stft.df; return [i === 0 ? FA : (a - 0.5) * df, (b - 0.5) * df, b - a]; };"]],
  'no-band-states': [["for (const [lo, hi, kind] of r.bands) { const st = BANDSTYLE[kind]; if (!st) continue;", "for (const [lo, hi, kind] of []) { const st = BANDSTYLE[kind]; if (!st) continue;"]],
  'removed-as-unrecorded': [["removed: ['#9a7a3a', '#221b10', -1] };", "removed: ['#6a5a8a', '#1d1828', 1] };"]],
  'stale-adopt': [["const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;", "const alive = () => true;"], ["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; }", "function retire() { S.gen++; if (S.ctl) { S.ctl = null; }"]],
  'no-abort': [["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; }", "function retire() { S.gen++; if (S.ctl) { S.ctl = null; }"]],
  'no-revoke': [["for (const u of S.urls) URL.revokeObjectURL(u); S.urls = [];", "S.urls = [];"]],
  'no-hidden-pause': [["if (document.hidden && a && !a.paused)", "if (false)"]],
  'no-leave-reset': [["  if (S.state === 'idle') return;\n  retire(); clearView();", "  retire(); return; clearView();"]],
  'two-players': [["function pauseOthers(mine) { for (const a of document.querySelectorAll('audio'))", "function pauseOthers(mine) { for (const a of [])"], ["  const a = cur(); if (!a || ev.target === a || a.paused) return;", "  const a = cur(); if (true) return;"]],
  'x6-unmapped': [["const scale = () => S.variant === 'x6' ? R().x6.factor : 1;", "const scale = () => 1;"]],
  'readout-overprecise': [["· ${fmtHz(f0)}–${fmtHz(f1)} (${nb} FFT bin", "· ${fmtHz((f0 + f1) / 2)} (${nb} FFT bin"]],
  'no-text-fallback': [["let codes = null; const plot = canPlot();", "let codes = null; const plot = true;"]],
  'partial-panel': [["  retire(); clearView(); S.state = 'failed';", "  retire(); S.state = 'failed';"]],
  'no-volume-inherit': [["a.volume = vol(); a.src = url;", "a.src = url;"], ["if (a) { if (!a.paused) a.pause(); a.volume = vol(); }", "if (a) { if (!a.paused) a.pause(); }"]],
  'x6-no-cancel': [["if (j) { j.cancelled = true; clearTimeout(j.tm); j.ctl.abort(); }", "if (j) { j.cancelled = true; }"]],
  'x6-stale-select': [["{ cancelX6(); setVariant('orig'); }", "{ setVariant('orig'); }"], ["if ($('sa-v-x6').checked) setVariant('x6');", "setVariant('x6');"]],
  'play-reject-unguarded': [["if (g !== S.gen || cur() !== a || !$('sa-pmsg')) return;", "if (!$('sa-pmsg')) return;"]],
  'summary-unchecked': [["if (!summaryOK(codes)) throw", "if (false) throw"]],
  'budget-over': [["(() => {\n'use strict';", "(() => {\n'use strict';\n/*" + 'x'.repeat(12000) + "*/"]],
};
if (BREAK && !BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let jsServed = JS;
if (BREAK) { for (const [a, z] of BREAKS[BREAK]) { const b4 = jsServed; jsServed = jsServed.replace(a, z); if (jsServed === b4) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); } } console.log(`BREAK applied (pattern found): ${BREAK}`); }
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };

// ---------- independent expectations
const REC = {};
for (const k of 'ABCD') {
  const r = SRC.recordings[k], st = r.stft, buf = fs.readFileSync(path.join(ROOT, DIR + r.grid.file)), png = PNG.sync.read(buf);
  const rows = []; let j = Math.max(1, Math.ceil(10 / st.df + 0.5)); const nb = st.nperseg / 2, ratio = (24000 / 10) ** (1 / 400);   // the contract's row rule
  while (j < nb) { const lo = (j - 0.5) * st.df; let q = j + 1; while (q < nb && (q - 0.5) * st.df < lo * ratio) q++; rows.push([j, q]); j = q; }
  REC[k] = { r, st, png, buf, rows, cols: png.width, nrows: png.height, flac: fs.readFileSync(path.join(ROOT, DIR + r.audio.file)) };
}
const X6 = fs.readFileSync(path.join(ROOT, DIR + SRC.recordings.A.x6.file));
const code = (k, row, c) => REC[k].png.data[4 * (row * REC[k].cols + c)];
const rowEdges = (k, row) => { const q = REC[k], [a, b] = q.rows[q.nrows - 1 - row]; return [(a - 0.5) * q.st.df, (b - 0.5) * q.st.df, b - a]; };
const colEdges = (k, c) => { const s = REC[k].st, m = s.c0 + c * s.cell; return [m - s.cell / 2, m + s.cell / 2]; };
const dur = k => REC[k].r.audio.seconds;
const yLog = (f, h) => h * (1 - (Math.log10(f) - 1) / (Math.log10(24000) - 1));
const lvl = c => (c >= 2 && c <= 162) ? -120 + 0.5 * (c - 2) : null;
const VIR = ['#440154', '#472c7a', '#3b518b', '#2c718e', '#21908d', '#27ad81', '#5cc863', '#aadc32', '#fde725'];
const rgbOf = c => { if (c === 1) return [42, 47, 56]; if (c === 255) return [255, 255, 255];
  const t = Math.min(1, Math.max(0, (lvl(c) + 120) / 80)), x = t * 8, i = Math.min(7, Math.floor(x)), f = x - i, h = (s, k) => parseInt(s.substr(k, 2), 16);
  return [1, 3, 5].map(k => Math.round(h(VIR[i], k) + (h(VIR[i + 1], k) - h(VIR[i], k)) * f)); };
const near = (a, b, tol = 3) => a && b && a.every((v, k) => Math.abs(v - b[k]) <= tol);
const fmtHz = f => f >= 1000 ? `${(f / 1000).toFixed(f >= 10000 ? 2 : 3)} kHz` : `${f.toFixed(f < 100 ? 2 : 1)} Hz`;
const consistent = k => { const q = REC[k], sm = DATA.recs[k].summary; if (sm.length !== Math.ceil(dur(k))) return false;
  return sm.every(([row, c, col], s) => { const cols = []; for (let x = 0; x < q.cols; x++) { const tc = q.st.c0 + x * q.st.cell; if (tc >= s && tc < s + 1) cols.push(x); }
    if (row < 0) return !cols.length && col === -1; if (!cols.includes(col) || code(k, row, col) !== c) return false;
    for (const x of cols) for (let r = 0; r < q.nrows; r++) if (code(k, r, x) > c) return false; return true; }); };
const summary = k => { const q = REC[k], out = []; for (let s = 0; s < Math.ceil(dur(k)); s++) { let best = -1, br = -1, bc = 0;
  for (let row = 0; row < q.nrows; row++) for (let c = 0; c < q.cols; c++) { const tc = q.st.c0 + c * q.st.cell; if (tc < s || tc >= s + 1) continue; const v = code(k, row, c); if (v > best) { best = v; br = row; bc = v; } }
  out.push(br >= 0 ? [br, bc] : [-1, 0]); } return out; };
// the pixel rule: each device pixel shows the highest code among the cells that overlap it (positive area)
const pooled = (k, bx, px, py) => { const q = REC[k], w = Math.max(240, Math.round(bx.w)), h = Math.round(bx.h); let best = -1, n = 0;
  const rws = []; for (let row = 0; row < q.nrows; row++) { const [lo, hi] = rowEdges(k, row), y0 = yLog(hi, h), y1 = yLog(lo, h); if (py < y1 && py + 1 > y0) rws.push(row); }
  const cls = []; for (let c = 0; c < q.cols; c++) { const [t0, t1] = colEdges(k, c), x0 = t0 / dur(k) * w, x1 = t1 / dur(k) * w; if (px < x1 && px + 1 > x0) cls.push(c); }
  for (const row of rws) for (const c of cls) { best = Math.max(best, code(k, row, c)); n++; } return { best, n }; };
const isStripe = c => near(c, [0x11, 0x16, 0x1f], 2) || near(c, [0x2b, 0x34, 0x42], 2);
const purple = c => c[2] > c[0] && c[0] > c[1];   // the "not in NOAA's clip" hatch (#6a5a8a on #1d1828)
const amber = c => c[0] > c[1] && c[1] > c[2];    // the "removed" hatch (#9a7a3a on #221b10)

async function page(b, opts = {}) {
  const ctx = await b.newContext({ viewport: { width: opts.w || 1280, height: 900 }, reducedMotion: opts.reduced ? 'reduce' : 'no-preference' });
  const p = await ctx.newPage(); const log = { mod: 0, a: {}, other: [], failed: [], errs: [], bytes: {} };
  p.on('pageerror', e => log.errs.push(String(e))); p.on('requestfailed', r => log.failed.push([r.url().replace(BASE + '/', ''), r.failure() && r.failure().errorText]));
  p.on('request', r => { const u = r.url(); if (!u.startsWith(BASE) && !/fonts\./.test(u)) log.other.push(u); });
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis|noaa\.gov/, r => r.abort());
  const js = opts.js ? opts.js(jsServed) : jsServed;
  await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: opts.keepSri ? HTML : HTML.replace(/(s\.src='signals-animals\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(js)}'`) }));
  await p.route(/signals-animals\.js(\?|$)/, async r => { log.mod++; log.bytes.mod = Buffer.byteLength(opts.modBody || js); if (opts.mod) return opts.mod(r); r.fulfill({ contentType: 'application/javascript', body: opts.modBody || js }); });
  await p.route(/assets\/signals\/animals\/sa-/, async r => { const f = r.request().url().split('/').pop(); log.a[f] = (log.a[f] || 0) + 1;
    if (opts.asset) { const done = await opts.asset(r, f); if (done) return; }
    r.fulfill({ contentType: f.endsWith('.png') ? 'image/png' : 'audio/flac', body: fs.readFileSync(path.join(ROOT, DIR + f)) }); });
  await p.addInitScript(() => { const o = window.requestAnimationFrame.bind(window); window.__raf = 0; window.requestAnimationFrame = f => { window.__raf++; return o(f); };
    const c = URL.createObjectURL, v = URL.revokeObjectURL; window.__urls = { made: 0, revoked: 0 };
    URL.createObjectURL = x => { window.__urls.made++; return c(x); }; URL.revokeObjectURL = u => { window.__urls.revoked++; return v(u); };
    const pn = performance.now.bind(performance); window.__skew = 0; performance.now = () => pn() + window.__skew; });
  if (opts.init) await p.addInitScript(opts.init);
  await p.goto(`${BASE}/signals.html`); return { p, ctx, log };
}
const settle = (p, ms = 30000) => p.waitForFunction(() => (window.__sgAnimalsState && !['loading', 'idle'].includes(window.__sgAnimalsState.state)) || /Couldn’t load the animal-calls panel/.test(document.getElementById('sa-status').textContent), null, { timeout: ms }).catch(() => 'timeout');
const st = p => p.evaluate(() => { const S = window.__sgAnimalsState, v = document.getElementById('sa-view');
  return { st: S && S.state, why: S && S.why, audio: S && S.audio, rec: S && S.rec, variant: S && S.variant, hidden: v.hidden, empty: v.innerHTML === '', status: document.getElementById('sa-status').textContent,
    audios: document.querySelectorAll('#sa-view audio').length, urls: window.__urls, title: (v.querySelector('h4') || {}).textContent }; });
const open = async (p, k) => { await p.click(`.sa-open[data-rec="${k}"]`); await settle(p); };
const box = p => p.evaluate(() => { const b = document.getElementById('sa-box'); return { w: b.clientWidth, h: b.clientHeight }; });
const pixAt = (p, x, y) => p.evaluate(([x, y]) => { const cv = document.getElementById('sa-canvas'), d = Math.min(2, devicePixelRatio || 1); return [...cv.getContext('2d').getImageData(Math.floor(x * d), Math.floor(y * d), 1, 1).data].slice(0, 3); }, [x, y]);
const read = p => p.evaluate(() => document.getElementById('sa-read').textContent);
const modJS = (js, pairs) => pairs.reduce((s, [a, z]) => { if (!s.includes(a)) throw new Error('test edit did not apply: ' + a.slice(0, 50)); return s.replace(a, z); }, js);
const pngWith = (k, fn, w, h) => { const q = REC[k]; w = w || q.cols; h = h || q.nrows; const o = new PNG({ width: w, height: h, colorType: 0 });
  for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) { const v = fn(r, c), i = 4 * (r * w + c); o.data[i] = o.data[i + 1] = o.data[i + 2] = v; o.data[i + 3] = 255; } return PNG.sync.write(o, { colorType: 0 }); };
const codesSha = buf => { const q = PNG.sync.read(buf), out = Buffer.alloc(q.width * q.height); for (let i = 0; i < out.length; i++) out[i] = q.data[4 * i]; return sha256(out); };
const repin = (js, k, field, from, to) => modJS(js, [[`"${field}":"${from}"`, `"${field}":"${to}"`]]);

(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  // 0. builder data embedded in the module = independent recomputation
  for (const k of 'ABCD') {
    ok(`0a ${k}: module row table equals the contract's row rule`, JSON.stringify(DATA.recs[k].rowbins) === JSON.stringify(REC[k].rows) && REC[k].rows.length === REC[k].nrows, [DATA.recs[k].rowbins.length, REC[k].rows.length]);
    ok(`0b ${k}: each second's pinned winner [row, code, column] lies in that second, has that code, and no cell there shows a higher code; equals the build record`, consistent(k) && JSON.stringify(DATA.recs[k].summary) === JSON.stringify(SRC.summaries[k].map(e => e.slice(0, 3))), DATA.recs[k].summary.slice(0, 3));
    ok(`0c ${k}: pins equal the committed files`, DATA.recs[k].audio.sha256 === sha256(REC[k].flac) && DATA.recs[k].grid.sha256 === sha256(REC[k].buf) && DATA.recs[k].grid.codes_sha256 === codesSha(REC[k].buf));
    for (let i = 0; i < REC[k].png.data.length; i += 4) { const v = REC[k].png.data[i]; if (v === 0 || (v > 162 && v < 255)) { ok(`0d ${k}: grid holds only declared codes`, false, v); break; } }
  }
  ok('0e NOAA 6x pin equals the committed file', DATA.recs.A.x6.sha256 === sha256(X6));
  { const C = DATA.recs.C.summary, e2 = rowEdges('C', C[2][0]), e4 = rowEdges('C', C[4][0]), byCode = summary('C');
    ok('0g midshipman winners match GPT\'s independent reproduction (s2 96.680–102.539 Hz; s4 196.289–202.148 Hz), where choosing by code would not',
      e2[0].toFixed(3) === '96.680' && e2[1].toFixed(3) === '102.539' && e4[0].toFixed(3) === '196.289' && e4[1].toFixed(3) === '202.148' && byCode[2][0] !== C[2][0] && byCode[4][0] !== C[4][0], [e2, e4]); }
  ok('0f band states: A not-in-clip above 1 kHz, B removed above 4 kHz, B attenuated 3.6–4 kHz', JSON.stringify(DATA.recs.A.bands.map(b => b[2])) === '["nocell","nocell","notinclip"]' && DATA.recs.A.bands[2][0] === 1000
    && DATA.recs.B.bands.some(b => b[2] === 'removed' && b[0] === 4000) && JSON.stringify(DATA.recs.B.attenuated) === '[3600,4000]' && !DATA.recs.C.bands.some(b => b[2] !== 'nocell') && !DATA.recs.D.bands.some(b => b[2] !== 'nocell'), DATA.recs.A.bands);

  // 1. before any action
  { const { p, ctx, log } = await page(b); await p.waitForTimeout(800); const s = await st(p);
    const m = await p.evaluate(() => ({ li: document.querySelector('#sg-list > li:nth-child(5)') && document.querySelector('#sg-list > li:nth-child(5)').innerHTML, sd: !!document.getElementById('sd-open'), picks: [...document.querySelectorAll('.sa-open')].map(x => x.dataset.rec) }));
    ok('1a nothing for section 5 fetched or loaded before a choice', log.mod === 0 && Object.keys(log.a).length === 0, log);
    ok('1b status: nothing fetched or played; view hidden; no audio element', /Nothing is fetched and nothing plays/.test(s.status) && s.hidden && s.audios === 0 && s.st === undefined, s);
    ok('1c catalogue item 5 links #calls and says historical recordings; section 4 still present; four choices', /href="#calls"/.test(m.li || '') && /historical recordings/.test(m.li || '') && m.sd && m.picks.join('') === 'ABCD', m);
    await ctx.close(); }

  // 2. A: requests, state, card, table, pixels, bands, keyboard, pointer, playback, 6x
  { const { p, ctx, log } = await page(b); const rq = []; p.on('request', r => rq.push(r.url().replace(BASE + '/', '')));
    await p.waitForTimeout(300); const n0 = rq.length; await open(p, 'A'); const s = await st(p); const opened = rq.slice(n0).filter(u => !/fonts/.test(u));
    ok('2a A: exactly three requests: module, the 4 kHz playback FLAC, the grid', opened.length === 3 && /signals-animals\.js\?v=/.test(opened[0]) && opened.some(u => u.endsWith(SRC.recordings.A.audio.file)) && opened.some(u => u.endsWith(SRC.recordings.A.grid.file)), opened);
    ok('2b A: ready; audio ready; one object URL alive', s.st === 'ready' && s.audio === 'ready' && s.urls.made - s.urls.revoked === 1 && s.title === 'Blue whale', s);
    const m = await p.evaluate(() => ({ card: document.querySelector('#sa-view .sg-card').textContent, about: document.querySelector('#sa-view .sg-about').textContent, dur: document.querySelector('#sa-view audio').duration,
      rows: [...document.querySelectorAll('#sa-tbody tr')].map(tr => [...tr.children].map(td => td.textContent)), q: document.querySelectorAll('#sa-yax i').length, legend: document.getElementById('sa-legend').textContent, x6: !!document.getElementById('sa-v-x6') }));
    ok('2c A card: NOAA label, unresolved offset, position unknown, relative levels, playback resampling disclosed, PAD quote, DOIs',
      /NOAA’s label for this clip/.test(m.card) && /unresolved/.test(m.card) && /animal’s position is unknown/.test(m.card) && /Not calibrated/.test(m.card) && /4,000 samples\/s/.test(m.card) && /Chromium browser we tested refused audio at 2,000 samples\/s \(other browsers not checked\)/.test(m.card) && /not NOAA’s own/.test(m.card) && !/adding nothing above/.test(m.card)
      && /no restrictions placed upon their use/.test(m.card) && /10\.25921\/djfa-qy42/.test(m.card) && /10\.25921\/saca-sp25/.test(m.card) && /represents the original up to about 166\.7 Hz/.test(m.card), m.card.slice(0, 300));
    ok('2d about: identifies nothing; not this animal on a map; relative only, normalisation not asserted; no detection marks', /identifies nothing/.test(m.about) && /Not this animal on a map/.test(m.about) && /Relative levels only/.test(m.about) && /consistent with normalisation; NOAA’s processing is not documented/.test(m.about) && !/NOAA adjusted/.test(m.about) && /No detection marks/.test(m.about));
    ok('2e A audio 60.0 s (4,000 samples/s playback copy plays in Chromium)', Math.abs(m.dur - 60) < 0.05, m.dur);
    const ex = DATA.recs.A.summary;
    ok('2f A table: 60 rows, each second\'s pinned winner at its real row bounds and displayed level', m.rows.length === 60 && m.rows.every((row, i) => { const [r, c] = ex[i]; const [f0, f1] = rowEdges('A', r); return row[2] === `${fmtHz(f0)}–${fmtHz(f1)}` && (lvl(c) === null ? /above|below/.test(row[3]) : row[3].includes(lvl(c).toFixed(1))); }), [m.rows[30], ex[30]]);
    ok('2g A quality indicators beside the axis (below 20 Hz unstated; 20–50 Hz compromised); legend says "Not in NOAA’s clip", not "Removed"', m.q === 2 && /Not in NOAA’s clip/.test(m.legend) && !/Removed by/.test(m.legend) && /Compromised/.test(m.legend), m);
    ok('2h A offers NOAA’s 6× version', m.x6);
    ok('2i the default readout of a fresh opening makes no pooling claim', !/covers \d+ cells/.test(await read(p)), await read(p));
    const bx = await box(p);
    // pixel rule on 120 sampled pixels inside the cell area
    let bad = 0, tried = 0, sampleInfo = null; const h = Math.round(bx.h), w = Math.max(240, Math.round(bx.w));
    for (let i = 0; i < 120; i++) { const px = Math.floor(w * (0.05 + 0.9 * ((i * 37) % 120) / 120)), py = Math.floor(yLog(15 + 900 * ((i * 53) % 120) / 120, h)); const e = pooled('A', bx, px, py); if (e.best < 0) continue; tried++;
      const got = await pixAt(p, px, py); if (!near(got, rgbOf(e.best))) { bad++; sampleInfo = [px, py, got, rgbOf(e.best)]; } }
    ok(`3a A: ${tried} sampled pixels each show the highest code of the cells they overlap`, tried > 80 && bad === 0, sampleInfo);
    ok('3b A at 5 kHz: the "not in NOAA’s clip" hatch', purple(await pixAt(p, w / 2, yLog(5000, h))) && !isStripe(await pixAt(p, w / 2, yLog(5000, h))), await pixAt(p, w / 2, yLog(5000, h)));
    ok('3c A at 10.3 Hz (below the first row, 10.74 Hz): no-cell stripes', isStripe(await pixAt(p, w / 2, yLog(10.3, h))), await pixAt(p, w / 2, yLog(10.3, h)));
    { const x = Math.floor(0.1 / 60 * w), y = Math.floor(yLog(42, h)); ok('3d A at 0.1 s (before the first cell, 0.192 s): no-cell stripes, no filled time', pooled('A', bx, x, y).best < 0 && isStripe(await pixAt(p, x, y)), await pixAt(p, x, y)); }
    // keyboard readout
    await p.focus('#sa-canvas'); await p.keyboard.press('Home'); let rd = await read(p);
    ok('4a Home: first cell 0.192–0.320 s', /Clip time 0\.192–0\.320 s/.test(rd), rd);
    await p.keyboard.press('End'); rd = await read(p); ok('4b End: last cell 59.584–59.712 s', /59\.584–59\.712 s/.test(rd), rd);
    await p.keyboard.press('Home'); for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowRight'); await p.keyboard.press('PageDown');
    let sel = await p.evaluate(() => window.__sgAnimalsState.sel); rd = await read(p); let [f0, f1, nb] = rowEdges('A', sel.row), [t0, t1] = colEdges('A', sel.col), cv = code('A', sel.row, sel.col);
    ok('4c arrows/PageDown: readout gives the real cell interval, row range, bin count and decoded level', sel.col === 3 && rd.includes(`${t0.toFixed(3)}–${t1.toFixed(3)} s`) && rd.includes(`${fmtHz(f0)}–${fmtHz(f1)} (${nb} FFT bin`) && (lvl(cv) === null ? /above|below/.test(rd) : rd.includes(`≈ ${lvl(cv).toFixed(1)} dB re FS²/Hz`)), [sel, rd]);
    // pointer: real cell under the pointer, pooled count, band and no-cell readouts
    const cb = await p.locator('#sa-canvas').boundingBox();
    const clickAt = async (t, f) => { await p.mouse.click(cb.x + t / 60 * cb.width, cb.y + yLog(f, cb.height)); return read(p); };
    rd = await clickAt(44.5, 42.5); sel = await p.evaluate(() => window.__sgAnimalsState.sel); [f0, f1, nb] = rowEdges('A', sel.row); [t0, t1] = colEdges('A', sel.col);
    const pc = await p.evaluate(() => window.__sgAnimalsState.pooled), px = Math.floor(44.5 / 60 * cb.width), py = Math.floor(yLog(42.5, cb.height)), exN = pooled('A', { w: cb.width, h: cb.height }, px, py).n;
    ok('5a click at 44.5 s, 42.5 Hz: the cell containing that point; readout states its real bounds', t0 <= 44.5 && 44.5 < t1 && f0 <= 42.5 && 42.5 < f1 && rd.includes(`${fmtHz(f0)}–${fmtHz(f1)}`) && rd.includes(`${t0.toFixed(3)}–${t1.toFixed(3)} s`), [sel, rd]);
    ok('5b the pooled count equals the cells overlapping that pixel; stated when > 1', pc === exN && (exN > 1 ? /covers \d+ cells and shows the highest/.test(rd) : !/covers/.test(rd)), [pc, exN, rd]);
    rd = await clickAt(30, 5000); ok('5c click at 5 kHz: "Not in NOAA’s clip"', /Not in NOAA’s clip/.test(rd), rd);
    rd = await clickAt(0.1, 42); ok('5d click at 0.1 s: no cell (cells cover 0.192–59.712 s)', /no spectrogram cell here \(cells cover 0\.192–59\.712 s\)/.test(rd), rd);
    const ct = await p.evaluate(() => document.querySelector('#sa-view audio').currentTime); ok('5e a click seeks the audio', Math.abs(ct - 0.1) < 0.15, ct);
    // real playback
    await p.click('#sa-stop'); await p.click('#sa-play'); await p.waitForTimeout(2200);
    const pl = await p.evaluate(() => { const a = document.querySelector('#sa-view audio'), bb = document.getElementById('sa-box'); return { ct: a.currentTime, paused: a.paused, loop: window.__sgAnimalsState.loopOn, cur: parseFloat(document.getElementById('sa-cur').style.left), w: bb.clientWidth }; });
    ok('6a real playback advances', !pl.paused && pl.ct > 1.2 && pl.ct < 3.5, pl);
    ok('6b cursor at currentTime (within 3 px); loop only while playing', Math.abs(pl.cur + 1 - pl.ct / 60 * pl.w) < 3 && pl.loop, pl);
    await p.click('#sa-stop'); await p.waitForTimeout(400); const r0 = await p.evaluate(() => window.__raf); await p.waitForTimeout(1000); const r1 = await p.evaluate(() => window.__raf);
    ok('6c Stop: back to 0, loop off, no rAF while idle', r1 === r0 && (await p.evaluate(() => document.querySelector('#sa-view audio').currentTime)) === 0, [r0, r1]);
    // NOAA's 6x version
    const nA = log.a[SRC.recordings.A.x6.file] || 0; await p.check('#sa-v-x6'); await p.waitForFunction(() => window.__sgAnimalsState.x6 !== 'loading', null, { timeout: 20000 });
    const x6 = await p.evaluate(() => ({ v: window.__sgAnimalsState.variant, x6: window.__sgAnimalsState.x6, n: document.querySelectorAll('#sa-view audio').length, msg: document.getElementById('sa-pmsg').textContent }));
    ok('7a choosing NOAA’s 6× version fetches one more file and switches', x6.v === 'x6' && x6.x6 === 'ready' && x6.n === 2 && (log.a[SRC.recordings.A.x6.file] || 0) === nA + 1 && /about 166\.7 Hz only/.test(x6.msg) && /NOAA’s processing is not documented/.test(x6.msg), x6);
    await p.click('#sa-play'); await p.waitForTimeout(1500);
    const p6 = await p.evaluate(() => { const a = [...document.querySelectorAll('#sa-view audio')].find(x => !x.paused) || {}, bb = document.getElementById('sa-box'); return { ct: a.currentTime, dur: a.duration, cur: parseFloat(document.getElementById('sa-cur').style.left), w: bb.clientWidth, clock: document.getElementById('sa-clock').textContent }; });
    ok('7b 6× playback: 10 s file; cursor at original time = played time × 6', Math.abs(p6.dur - 10) < 0.05 && Math.abs(p6.cur + 1 - p6.ct * 6 / 60 * p6.w) < 4 && /played \(original/.test(p6.clock), p6);
    await p.evaluate(() => [...document.querySelectorAll('#sa-view audio')].forEach(a => a.pause()));
    rd = await clickAt(45, 42.5); sel = await p.evaluate(() => window.__sgAnimalsState.sel); [f0, f1] = rowEdges('A', sel.row); [t0, t1] = colEdges('A', sel.col);
    ok('7c 6× readout at 42.5 Hz: heard at six times the frequency, at a sixth of the time (nominal)', rd.includes(`heard at ${fmtHz(f0 * 6)}–${fmtHz(f1 * 6)}`) && rd.includes(`at ${(t0 / 6).toFixed(3)}–${(t1 / 6).toFixed(3)} s`), rd);
    const s6 = await p.evaluate(() => document.querySelector('#sa-view audio:not([data-x])') && [...document.querySelectorAll('#sa-view audio')].map(a => a.currentTime));
    ok('7d a click in 6× mode seeks the 6× file to original time ÷ 6', s6.some(v => Math.abs(v - 45 / 6) < 0.1), s6);
    rd = await clickAt(30, 300); ok('7e 6× readout at 300 Hz: not in NOAA’s 6× version', /not in NOAA’s 6× version/.test(rd), rd);
    ok('7f no page errors; no third-party requests', log.errs.length === 0 && log.other.length === 0, [log.errs, log.other]);
    // 8. B, C, D in the same page: no module request; bands; pixels
    for (const k of 'BCD') { const before = log.mod; await open(p, k); const s2 = await st(p);
      ok(`8a0 ${k}: fresh opening carries no pooling claim from the previous recording`, !/covers \d+ cells/.test(await read(p)), await read(p));
      ok(`8a ${k}: ready with its own two files; no second module request`, s2.st === 'ready' && s2.rec === k && log.mod === before && (log.a[SRC.recordings[k].audio.file] || 0) === 1 && (log.a[SRC.recordings[k].grid.file] || 0) === 1 && s2.urls.made - s2.urls.revoked === 1, s2);
      const d2 = await p.evaluate(() => document.querySelector('#sa-view audio').duration); ok(`8b ${k}: audio length ${dur(k)} s`, Math.abs(d2 - dur(k)) < 0.05, d2);
      const bk = await box(p), hk = Math.round(bk.h), wk = Math.max(240, Math.round(bk.w)); let bad2 = 0, tr2 = 0, info2 = null;
      for (let i = 0; i < 80; i++) { const pxk = Math.floor(wk * (0.05 + 0.9 * ((i * 29) % 80) / 80)), f = k === 'D' ? 3000 + 14000 * ((i * 31) % 80) / 80 : k === 'B' ? 60 + 3000 * ((i * 31) % 80) / 80 : 30 + 3000 * ((i * 31) % 80) / 80;
        if (k === 'B' && f >= 3550) continue; const pyk = Math.floor(yLog(f, hk)), e = pooled(k, bk, pxk, pyk); if (e.best < 0) continue; tr2++; const got = await pixAt(p, pxk, pyk); if (!near(got, rgbOf(e.best))) { bad2++; info2 = [pxk, pyk, got, rgbOf(e.best)]; } }
      ok(`8c ${k}: ${tr2} sampled pixels follow the pixel rule`, tr2 > 50 && bad2 === 0, info2); }
    await open(p, 'B'); { const bk = await box(p), hk = Math.round(bk.h), wk = Math.max(240, Math.round(bk.w));
      ok('8d B at 10 kHz: the "removed by resampling" hatch, not the not-in-clip one', amber(await pixAt(p, wk / 2, yLog(10000, hk))), await pixAt(p, wk / 2, yLog(10000, hk)));
      let diff = 0, n = 0; const ya = Math.floor(yLog(3800, hk)); for (let x = 20; x < wk - 20; x += 3) { const e = pooled('B', bk, x, ya); if (e.best < 0) continue; n++; if (!near(await pixAt(p, x, ya), rgbOf(e.best), 6)) diff++; }
      ok('8e B 3.6–4 kHz: softened-by-filter overlay visible over the cells', n > 50 && diff / n > 0.15, [diff, n]);
      const lg = await p.evaluate(() => document.getElementById('sa-legend').textContent); ok('8f B legend: removed by resampling and softened by filter; not "not in NOAA’s clip"', /Removed by Mother Earth’s resampling/.test(lg) && /Softened/.test(lg) && !/Not in NOAA’s clip/.test(lg), lg);
      ok('8g B has no 6× option', !(await p.evaluate(() => !!document.getElementById('sa-v-x6')))); }
    ok('8h no page errors', log.errs.length === 0, log.errs);
    // 9. leaving: pagehide releases everything
    await p.evaluate(() => dispatchEvent(new Event('pagehide'))); const lv = await st(p);
    ok('9a pagehide: idle, nothing shown, no audio, every object URL revoked', lv.st === 'idle' && lv.hidden && lv.audios === 0 && lv.urls.made === lv.urls.revoked && /Released when you left/.test(lv.status), lv);
    await ctx.close(); }

  // 10. rapid switching: A's slow files are aborted and never adopted; B wins
  { let holdA = true; const { p, ctx, log } = await page(b, { asset: async (r, f) => { if (holdA && f.startsWith('sa-a-')) { await new Promise(z => setTimeout(z, 1500)); try { await r.fulfill({ contentType: f.endsWith('.png') ? 'image/png' : 'audio/flac', body: fs.readFileSync(path.join(ROOT, DIR + f)) }); } catch (e) { /* aborted */ } return true; } return false; } });
    await open(p, 'C'); await p.click('.sa-open[data-rec="A"]'); await p.waitForTimeout(250); await p.click('.sa-open[data-rec="B"]'); await settle(p); await p.waitForTimeout(2200); const s = await st(p);
    const durs = await p.evaluate(() => [...document.querySelectorAll('#sa-view audio')].map(a => a.duration));
    ok('10a A then B quickly: B is shown, B’s audio only, A never adopted', s.rec === 'B' && s.st === 'ready' && s.title === 'Humpback whale song' && durs.length === 1 && Math.abs(durs[0] - dur('B')) < 0.05, [s, durs]);
    ok('10b A’s in-flight requests were aborted', log.failed.filter(([u, e]) => /sa-a-/.test(u) && /ABORT/i.test(e || '')).length >= 1, log.failed);
    ok('10c only B’s object URL alive', s.urls.made - s.urls.revoked === 1, s.urls);
    { const bk = await box(p), hk = Math.round(bk.h), wk = Math.max(240, Math.round(bk.w)); let bad = 0, tr = 0;
      for (let i = 0; i < 40; i++) { const x = Math.floor(wk * (0.05 + 0.9 * i / 40)), y = Math.floor(yLog(80 + 3000 * ((i * 13) % 40) / 40, hk)), e = pooled('B', bk, x, y); if (e.best < 0) continue; tr++; if (!near(await pixAt(p, x, y), rgbOf(e.best))) bad++; }
      ok('10d the picture is B’s grid (no stale data drawn)', tr > 25 && bad === 0, [bad, tr]); }
    await ctx.close(); }

  // 11. failures: fingerprints, HTTP, module; nothing shown or kept
  const failed = (s, re) => s.st === 'failed' && s.hidden && s.empty && s.audios === 0 && s.urls.made === s.urls.revoked && (!re || re.test(s.status));
  const A = SRC.recordings.A;
  const cases = [
    ['module 404', { mod: r => r.fulfill({ status: 404, body: '' }) }, s => s.st === undefined && /its code could not be fetched/.test(s.status) && s.hidden],
    ['module tampered (integrity)', { keepSri: true, modBody: JS + '\n//x' }, s => s.st === undefined && /did not match its fingerprint/.test(s.status) && s.hidden],
    ['audio 404', { asset: async (r, f) => f === A.audio.file ? (await r.fulfill({ status: 404, body: '' }), true) : false }, s => failed(s, /audio file: HTTP 404/)],
    ['grid 500', { asset: async (r, f) => f === A.grid.file ? (await r.fulfill({ status: 500, body: '' }), true) : false }, s => failed(s, /spectrogram file: HTTP 500/)],
    ['audio wrong bytes (fingerprint)', { asset: async (r, f) => f === A.audio.file ? (await r.fulfill({ contentType: 'audio/flac', body: Buffer.concat([REC.A.flac, Buffer.from([0])]) }), true) : false }, s => failed(s, /audio file does not match its fingerprint/)],
    ['grid wrong bytes (fingerprint)', { asset: async (r, f) => f === A.grid.file ? (await r.fulfill({ contentType: 'image/png', body: pngWith('A', () => 50) }), true) : false }, s => failed(s, /spectrogram file does not match its fingerprint/)],
  ];
  const pinnedBad = (name, buf, re, codesToo) => cases.push([name, { asset: async (r, f) => f === A.grid.file ? (await r.fulfill({ contentType: 'image/png', body: buf }), true) : false,
    js: js => { let o = repin(js, 'A', 'sha256', A.grid.sha256, sha256(buf)); if (codesToo) o = repin(o, 'A', 'codes_sha256', A.grid.codes_sha256, codesSha(buf)); return o; } }, s => failed(s, re)]);
  { const sm = DATA.recs.A.summary, k2 = sm.findIndex(e => e[0] > 0), bad = sm.map((e, i) => i === k2 ? [e[0] - 1, e[1], e[2]] : e);
    cases.push(['summary moved to another row (module data edited)', { js: js => modJS(js, [[`"summary":${JSON.stringify(sm)}`, `"summary":${JSON.stringify(bad)}`]]) }, s => failed(s, /does not match its summary/)]); }
  pinnedBad('grid not a PNG (pinned)', Buffer.from('not a png'), /could not be decoded/, false);
  pinnedBad('grid wrong size (pinned)', pngWith('A', (r, c) => code('A', r, c), REC.A.cols - 1), /could not be decoded/, false);
  pinnedBad('grid decodes to other codes (pinned file, codes pin kept)', pngWith('A', (r, c) => (r === 5 && c === 5 ? 3 : code('A', r, c))), /decoded spectrogram does not match its fingerprint/, false);
  pinnedBad('grid holds unused code 200 (both pins moved)', pngWith('A', (r, c) => (r === 5 && c === 5 ? 200 : code('A', r, c))), /undeclared code/, true);
  pinnedBad('grid holds code 0 (both pins moved)', pngWith('A', (r, c) => (r === 5 && c === 5 ? 0 : code('A', r, c))), /undeclared code/, true);
  for (const [name, opts, test] of cases) { const { p, ctx } = await page(b, opts); await p.click('.sa-open[data-rec="A"]'); await settle(p); await p.waitForTimeout(200); const s = await st(p); ok(`11 ${name}: fails cleanly`, test(s), s); await ctx.close(); }
  // 11b. a failure after a good recording leaves no half panel
  { const { p, ctx } = await page(b, { asset: async (r, f) => f === SRC.recordings.C.grid.file ? (await r.fulfill({ status: 500, body: '' }), true) : false });
    await open(p, 'A'); await open(p, 'C'); const s = await st(p); ok('11b A shown, then C fails: nothing of A or C left visible', failed(s, /spectrogram file: HTTP 500/), s); await ctx.close(); }

  // 11c. a failure after the panel was prepared (before commit) leaves nothing visible or focusable
  { const { p, ctx } = await page(b, { init: () => { const o = CanvasRenderingContext2D.prototype.putImageData; CanvasRenderingContext2D.prototype.putImageData = function (...a) { if (!window.__bumped && document.getElementById('sa-canvas')) { window.__bumped = 1; window.__skew += 60000; } return o.apply(this, a); }; } });
    await p.click('.sa-open[data-rec="C"]'); await settle(p); await p.waitForTimeout(200); const s = await st(p);
    ok('11c deadline passes while the panel is being prepared: failed, view hidden and empty', failed(s, /longer than 20 seconds/), s); await ctx.close(); }
  // 12. verified audio that will not decode or play: the verified picture stays (distinct from a fingerprint failure)
  { const { p, ctx } = await page(b, { init: () => { HTMLMediaElement.prototype.canPlayType = () => ''; } }); await open(p, 'B'); const s = await st(p);
    const m = await p.evaluate(() => ({ play: document.getElementById('sa-play').disabled, msg: document.getElementById('sa-pmsg').textContent, rows: document.querySelectorAll('#sa-tbody tr').length }));
    ok('12a FLAC unsupported: visual-only; picture, readout and table kept; Play disabled', s.st === 'visual-only' && s.audio === 'unavailable' && !s.hidden && m.play && /FLAC is not supported/.test(m.msg) && m.rows === 36 && s.urls.made === s.urls.revoked, [s, m]); await ctx.close(); }
  { const { p, ctx } = await page(b, { init: () => { const o = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'src'); Object.defineProperty(HTMLMediaElement.prototype, 'src', { configurable: true, get() { return o.get.call(this); }, set(v) { o.set.call(this, 'data:audio/flac;base64,AAAA'); } }); } });
    await open(p, 'C'); const s = await st(p); ok('12b verified audio that fails to decode: visual-only with the reason', s.st === 'visual-only' && /could not be decoded/.test(s.status) && s.urls.made === s.urls.revoked, s); await ctx.close(); }

  // 13. deadline from the click through the module load; a late completion changes nothing; retry works
  { const short = js => modJS(js, [['DEADLINE_MS = 20000', 'DEADLINE_MS = 1500']]);
    const { p, ctx } = await page(b, { js: short, mod: async r => { await new Promise(z => setTimeout(z, 1000)); r.fulfill({ contentType: 'application/javascript', body: short(jsServed) }); },
      asset: async (r, f) => { if (f.endsWith('.png')) { await new Promise(z => setTimeout(z, 800)); try { await r.fulfill({ contentType: 'image/png', body: fs.readFileSync(path.join(ROOT, DIR + f)) }); } catch (e) { /* aborted */ } return true; } return false; } });
    await p.click('.sa-open[data-rec="D"]'); await settle(p, 8000); let s = await st(p);
    ok('13a module 1.0 s + grid 0.8 s exceed a 1.5 s deadline counted from the click', failed(s, /longer than 20 seconds/), s);
    await p.waitForTimeout(1200); s = await st(p); ok('13b a late completion afterwards changes nothing', failed(s), s);
    await ctx.close(); }

  // 14. one player across sections 4 and 5
  { const { p, ctx } = await page(b); await p.click('#sd-open'); await p.waitForFunction(() => window.__sgSoundState && window.__sgSoundState.state === 'ready', null, { timeout: 30000 });
    await open(p, 'C'); await p.click('#sa-play'); await p.waitForTimeout(400); await p.click('#sd-play'); await p.waitForTimeout(500);
    let m = await p.evaluate(() => ({ s5: window.__sgAnimalsState.playing, s4: !document.querySelector('#sd-view audio').paused, msg: document.getElementById('sa-pmsg').textContent }));
    ok('14a section 4 starts: section 5 pauses and says why', m.s4 && !m.s5 && /another recording started/.test(m.msg), m);
    await p.click('#sa-play'); await p.waitForTimeout(500);
    m = await p.evaluate(() => ({ s5: window.__sgAnimalsState.playing, s4: !document.querySelector('#sd-view audio').paused, loop4: window.__sgSoundState.loopOn }));
    ok('14b section 5 starts: section 4 pauses; its own pause handling stops its loop', m.s5 && !m.s4 && !m.loop4, m);
    // 15. hidden page pauses; no auto-resume
    await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); }); await p.waitForTimeout(300);
    m = await p.evaluate(() => ({ s5: window.__sgAnimalsState.playing, msg: document.getElementById('sa-pmsg').textContent }));
    ok('15a hidden page pauses section 5 and says so', !m.s5 && /page was hidden/.test(m.msg), m);
    await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); }); await p.waitForTimeout(400);
    ok('15b visible again: no auto-resume', !(await p.evaluate(() => window.__sgAnimalsState.playing)));
    await ctx.close(); }

  // 16. Back: leave while playing, come back; nothing loaded or playing
  { const { p, ctx } = await page(b); await open(p, 'B'); await p.click('#sa-play'); await p.waitForTimeout(300);
    await p.goto(`${BASE}/sources.html`); await p.goBack({ waitUntil: 'load' }).catch(() => 0); await p.waitForTimeout(800);
    const s = await st(p); const playing = await p.evaluate(() => [...document.querySelectorAll('audio')].some(a => !a.paused));
    ok('16a Back: nothing shown or playing; a choice loads again', (s.st === undefined || s.st === 'idle') && s.hidden && !playing && s.audios === 0, s);
    await open(p, 'D'); const s2 = await st(p); ok('16b after Back: D loads', s2.st === 'ready' && s2.rec === 'D', s2); await ctx.close(); }

  // 17. no 2D canvas: text-only with sound and the table
  { const { p, ctx } = await page(b, { init: () => { window.createImageBitmap = undefined; } }); await open(p, 'D'); const s = await st(p);
    const m = await p.evaluate(() => ({ canvas: !!document.getElementById('sa-canvas'), rows: document.querySelectorAll('#sa-tbody tr').length, read: (document.getElementById('sa-read') || {}).textContent || '' }));
    ok('17a no canvas: text-only; table and sound present; no picture', s.st === 'text-only' && s.audio === 'ready' && !m.canvas && m.rows === 6 && /can’t be drawn/.test(m.read), [s, m]); await ctx.close(); }

  // 18. narrow layouts
  for (const W of [390, 320]) { const { p, ctx } = await page(b, { w: W }); await open(p, 'A');
    const m = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth, btns: [...document.querySelectorAll('.sa-open, #sa-play, #sa-stop')].every(x => { const r = x.getBoundingClientRect(); return r.right <= innerWidth + 1 && r.height >= 40; }) }));
    ok(`18 ${W} px: no horizontal overflow; controls on screen and at least 40 px tall`, m.sw <= m.iw + 1 && m.btns, m); await ctx.close(); }

  // 20. GPT preview review R2/R3: 6× volume, intent and ownership, with the 6× file delayed 2 s
  const X6F = SRC.recordings.A.x6.file;
  const slow6 = (ms = 2000) => ({ asset: async (r, f) => { if (f !== X6F || !slow6.on) return false; await new Promise(z => setTimeout(z, ms)); try { await r.fulfill({ contentType: 'audio/flac', body: X6 }); } catch (e) { /* aborted */ } return true; } });
  const vols = p => p.evaluate(() => ({ slider: +document.getElementById('sa-vol').value, els: [...document.querySelectorAll('#sa-view audio')].map(a => +a.volume.toFixed(3)), v: window.__sgAnimalsState.variant, x6: window.__sgAnimalsState.x6,
    orig: document.getElementById('sa-v-orig').checked, clock: document.getElementById('sa-clock').textContent, msg: document.getElementById('sa-pmsg').textContent, n: document.querySelectorAll('#sa-view audio').length,
    dur: (() => { const a = [...document.querySelectorAll('#sa-view audio')]; return a.map(x => x.duration); })() }));
  const setVol = (p, v) => p.evaluate(v => { const e = document.getElementById('sa-vol'); e.value = String(v); e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
  { slow6.on = true; const { p, ctx, log } = await page(b, slow6()); await open(p, 'A'); await setVol(p, 0.15);
    await p.check('#sa-v-x6'); await p.waitForTimeout(600); let m = await vols(p);
    ok('20a volume 0.15 set before 6×: while 6× loads, the original element is at 0.15', m.x6 === 'loading' && m.slider === 0.15 && m.els.length === 1 && m.els[0] === 0.15, m);
    await p.waitForFunction(() => window.__sgAnimalsState.x6 !== 'loading', null, { timeout: 20000 }); m = await vols(p);
    ok('20b 6× arrives: selected (still wanted); both elements at the slider’s 0.15, not 1.0', m.v === 'x6' && !m.orig && m.n === 2 && m.els.every(v => v === 0.15) && m.slider === 0.15, m);
    await p.check('#sa-v-orig'); await setVol(p, 0.4); await p.check('#sa-v-x6'); m = await vols(p);
    ok('20c switching back and forth keeps every element at the slider (0.4)', m.v === 'x6' && m.els.every(v => v === 0.4), m);
    await ctx.close(); }
  { slow6.on = true; const { p, ctx, log } = await page(b, slow6()); await open(p, 'A');
    await p.check('#sa-v-x6'); await p.waitForTimeout(250); await p.check('#sa-v-orig'); await p.waitForTimeout(2600); let m = await vols(p); const s = await st(p);
    ok('20d 6× then Original while 6× is pending: stays Original (radio, variant, clock, message, one 60 s element)', m.v === 'orig' && m.orig && !/played/.test(m.clock) && /0:00\.0 \/ 1:00\.0/.test(m.clock) && /^Original recording/.test(m.msg) && m.n === 1 && Math.abs(m.dur[0] - 60) < 0.05 && m.x6 === 'none', m);
    ok('20e the pending 6× request was aborted; only the original’s object URL alive; no page error', log.failed.some(([u, e]) => u.endsWith(X6F) && /ABORT/i.test(e || '')) && s.urls.made - s.urls.revoked === 1 && log.errs.length === 0, [log.failed, s.urls, log.errs]);
    slow6.on = false; await p.check('#sa-v-x6'); await p.waitForFunction(() => window.__sgAnimalsState.x6 !== 'loading', null, { timeout: 20000 }); m = await vols(p);
    ok('20f choosing 6× again loads it afresh and selects it', m.v === 'x6' && m.x6 === 'ready' && !m.orig && /played \(original/.test(m.clock) && m.n === 2, m);
    await ctx.close(); }
  { slow6.on = true; const { p, ctx, log } = await page(b, slow6()); await open(p, 'A');
    await p.check('#sa-v-x6'); await p.waitForTimeout(250); await open(p, 'B'); await p.waitForTimeout(2600); const s = await st(p);
    const m = await p.evaluate(() => ({ msg: document.getElementById('sa-pmsg').textContent, n: document.querySelectorAll('#sa-view audio').length, x6: window.__sgAnimalsState.x6, v: window.__sgAnimalsState.variant }));
    ok('20g recording switched while 6× pending: the 6× request aborted; B shown with only its own audio and message', s.rec === 'B' && s.st === 'ready' && m.n === 1 && m.x6 === 'none' && m.v === 'orig' && !/6×/.test(m.msg)
      && log.failed.some(([u, e]) => u.endsWith(X6F) && /ABORT/i.test(e || '')) && s.urls.made - s.urls.revoked === 1 && log.errs.length === 0, [s, m, log.failed]);
    await ctx.close(); }
  { const { p, ctx } = await page(b, { init: () => { const o = HTMLMediaElement.prototype.play; let first = true; HTMLMediaElement.prototype.play = function () { if (first) { first = false; return new Promise((_, no) => setTimeout(() => no(new DOMException('blocked', 'NotAllowedError')), 1500)); } return o.call(this); }; } });
    await open(p, 'C'); await p.click('#sa-play'); await open(p, 'D'); await p.waitForTimeout(1600);
    const m = await p.evaluate(() => ({ msg: document.getElementById('sa-pmsg').textContent, rec: window.__sgAnimalsState.rec }));
    ok('20h a play() rejection from C that arrives after D opened does not write into D’s message', m.rec === 'D' && !/blocked/.test(m.msg), m); await ctx.close(); }

  // 19. budgets (preview measurements; the RC fixes the final numbers)
  { const main = execSync('git show origin/main:signals.html', { cwd: ROOT }).length, mod = Buffer.byteLength(jsServed);
    const per = { A: 0, B: 0, C: 0, D: 0 }; for (const k of 'ABCD') per[k] = SRC.recordings[k].audio.bytes + SRC.recordings[k].grid.bytes;
    ok('19a module within the preview budget (≤ 55,000 B; assessment estimate was 30,000 B)', mod <= 55000, mod);
    // Since the §9 ionosphere activation (8 Dec 2026, separately reviewed with its own budget) signals.html also carries that feature: this
    // Animals gate measures the page with it removed by its builder's exact inverse (build_iono.py disable) on a minimal copy.
    const own = fs.existsSync(path.join(ROOT, 'signals-iono.js')) ? (() => { const os = require('os'), d = fs.mkdtempSync(path.join(os.tmpdir(), 'an-own-')), t = path.join(d, 't');
      for (const f of ['signals.html', 'sources.html', 'signals-iono.js']) { fs.mkdirSync(path.dirname(path.join(t, f)), { recursive: true }); fs.copyFileSync(path.join(ROOT, f), path.join(t, f)); }
      fs.cpSync(path.join(ROOT, 'assets/signals/ionosphere'), path.join(t, 'assets/signals/ionosphere'), { recursive: true });
      execSync(`python3 -I "${path.join(ROOT, 'phase1/signals/build_iono.py')}" disable --tree "${t}" --payload "${path.join(ROOT, 'phase1/signals/iono/gr13l')}" --out "${path.join(d, 'o')}"`);
      const n = fs.statSync(path.join(d, 'o', 'signals.html')).size; fs.rmSync(d, { recursive: true, force: true }); return n; })() : Buffer.byteLength(HTML);
    ok('19b signals.html grows by ≤ 3,500 B (shell + loader; the separately reviewed ionosphere feature excluded)', own - main <= 3500, own - main);
    ok('19c per-recording optional bytes within the preview gates', per.A <= 190000 && per.B <= 440000 && per.C <= 140000 && per.D <= 380000 && SRC.recordings.A.x6.bytes <= 45000, per); }

  await b.close();
  console.log(`signals-animals-ui: ${pass} passed, ${fail} failed${BREAK ? ' (BREAK ' + BREAK + ')' : ''}`); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e.stack); process.exit(1); });
