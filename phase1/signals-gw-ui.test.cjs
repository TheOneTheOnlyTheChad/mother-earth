/* Signals page, section 12B (gravitational waves: GW150914, LIGO H1 and L1) — signals-gw-ui branch preview, 5 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-gw-ui.test.cjs [base-url]   (static server on the repo, default 127.0.0.1:8899;
 *   external hosts blocked; Chromium)
 * Expected values: the committed assets are tied to the GPT-passed assessment arrays and LIGO's Fig. 1 files by
 * phase1/signals/test_build_gw.py; here the page is checked against those committed bytes, decoded independently, and against
 * gw-assessment-results-rev2.json (peaks, window, containment).
 * Contract: assessment rev 2 §7 and Chad's D1-D12 (5 Dec 2026): one reference T_EVENT; both detectors; filtered/whitened views; model off
 * by default and never on the whitened view; fixed-scale spectrogram; four clips fetched on first Play, one player; every asset capped
 * and hashed before use; data schema; 15 s deadline with a pre-reveal check; generation ownership; terminal integrity/schema/decode vs
 * retryable network/timeout/draw; grid and audio failures local; static text and tables without loading.
 * Caps: D9 as amended by Chad on 5 Dec 2026 (P1 and P2b accepted; module raised to 30,500 after revision r1): data 30,000; module 30,500; grids 24,000; first open 80,000;
 * audio 75,000 total / 22,000 per clip. The original D9 figures and the measured overruns are in the preview record §2.
 * BREAK=<name> edits the served module (integrity restamped) or, for HTML_BREAKS, the served page; the edit must apply (else exit 2) and
 * the suite must fail. Leaving is exercised with synthetic pagehide/pageshow (not real bfcache). */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const DIR = 'assets/signals/gw/', SRC = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + 'SOURCE.json'))), A = SRC.assets;
const BYTES = Object.fromEntries(Object.entries(A).map(([k, v]) => [k, fs.readFileSync(path.join(ROOT, DIR + v.file))]));
const D = JSON.parse(BYTES.data), RES = JSON.parse(fs.readFileSync(path.join(ROOT, 'reviews/evidence/2026-12-05-signals-gw-assessment/gw-assessment-results-rev2.json')));
const JS = fs.readFileSync(path.join(ROOT, 'signals-gw.js'), 'utf8'), HTML = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const CAP = { data: 30000, module: 33000, grids: 24000, firstOpen: 80000, audio: 75000, clip: 22000 };          // D9 as amended by Chad, 5 Dec 2026 (P1, P2b accepted; module raised to 30,500 after revision r1)
// Current module limit 33,000 B: accepted by Chad on 14 Dec 2026 for the reviewed Unified Workspace Stage 2.a adapter (GPT's scoped
// Option B, recheck review of 85d2631f). The released C-era limit was 30,500 B; its receipts are unchanged. Other limits unchanged.
const D9_ORIGINAL = { module: 20000, firstOpen: 70000, audio: 60000, clip: 20000 };                                // superseded; overruns recorded in the preview record
const LOADER_AT = "<script>(()=>{const b=document.getElementById('gw-open')";
const BREAKS = {
  'eager-load': [["window.__sgGw = Object.freeze({", "setTimeout(() => open(performance.now()), 0); window.__sgGw = Object.freeze({"]],
  'no-hash': [["if (buf.byteLength !== pin[1] || await hex(buf) !== pin[2])", "if (false)"]],
  'no-cap': [["if (tot > pin[1]) { try { await rd.cancel(); } catch (e) { /* ignore */ } throw big(); }", ";"], ["if (+r.headers.get('content-length') > pin[1])", "if (false)"]],
  'no-schema': [["    const V = checkData(D);\n", "    const V = (() => { try { return checkData(D); } catch (e) { return checkData(JSON.parse(JSON.stringify(window.__good))); } })();\n"]],
  'coerce-counts': [["|| !Number.isSafeInteger(s.n) || s.n !== N ||", "|| +s.n !== N ||"]],
  'no-length-check': [["if (b.length !== 2 * n) bad('decoded byte length');", ";"]],
  'no-identity-check': [["!== IDENT) bad('identity');", "!== IDENT) ;"]],
  'no-source-check': [["if (JSON.stringify(sr) !== SRCS) bad('sources');", ";"]],
  'no-audio-meta-check': [["|| !near(a.start_gps, TE - 2, 1e-6) || !near(a.end_gps, TE + 2, 1e-6)) bad(k + ' audio'); }", ") ; }"]],
  'stale-adopt': [["const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;", "const alive = () => true;"]],
  'no-abort': [["S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; }", "S.gen++; if (S.ctl) { S.ctl = null; }"]],
  'no-prereveal-check': [["    if (left() < 0) throw E(LATE, 'timeout');\n", "\n"]],
  'retry-after-integrity': [["const again = kind !== 'integrity' && kind !== 'schema';", "const again = true;"]],
  'partial-panel': [["  retire(); clearView(); S.state = 'failed';", "  retire(); S.state = 'failed';"]],
  'draw-failure-ready': [["    catch (e) { throw E('the chart could not be drawn', 'draw'); }", "    catch (e) { /* ignore */ }"]],
  'no-leave-reset': [["  if (S.state === 'idle') return;\n  retire(); clearView();", "  return;\n  retire(); clearView();"]],
  'grid-gates-panel': [["delete S.gc[d]; S.gs[d] = st;", "delete S.gc[d]; S.gs[d] = st; if (st !== 'ready' && S.ctl) { fail(gen, 'grid', 'network'); return; }"]],
  'grid-unhashed': [["const buf = await readPinned(PINS['grid_' + d], ctl.signal);", "const buf = await (await fetch(DIR + PINS['grid_' + d][0], { signal: ctl.signal })).arrayBuffer();"]],
  'grid-no-timeout': [["j.tm = setTimeout(() => end('failed:timeout'), Math.max(0, dl - performance.now()));", "j.tm = 0;"]],
  // R1-R4, C1 (GPT preview review, 5 Dec 2026)
  'readout-same-index': [["if (!(al && d === 'L1')) return sg(wh ? a[i] : a[i] * 1e21);", "if (!(al && d === 'L1')) return sg(wh ? a[i] : a[i] * 1e21); return sg(-a[i]);"]],
  'readout-no-edge': [["if (f < 0) return 'no sample here", "if (false) return 'no sample here"]],
  'hide-keeps-job': [["if (S.job) { cancelJob(); note('Stopped loading", "if (false) { cancelJob(); note('Stopped loading"]],
  'start-ignores-hidden': [["if (document.hidden) return note('Loaded. Press Play to listen.');", ""]],
  'grid-no-late': [["const late = () => { if (performance.now() > dl) throw E('', 'timeout'); };", "const late = () => {};"]],
  'audio-no-late': [["if (performance.now() > j.dl) return bad(LATE, 'timeout');\n        if (Math.abs", "if (Math.abs"]],
  'retry-aborts-sibling': [["const o = S.gc[d]; if (o) { clearTimeout(o.tm); o.ctl.abort(); }", "for (const x in S.gc) { clearTimeout(S.gc[x].tm); S.gc[x].ctl.abort(); }"]],
  'leave-keeps-grids': [["for (const d in S.gc) { clearTimeout(S.gc[d].tm); S.gc[d].ctl.abort(); } S.gc = {};", "S.gc = {};"]],
  'ticks-crowded': [["const nar = g.pw < 480;", "const nar = false;"]],
  'caption-overflows': [["${nar ? '' : ' (GPS 1126259462.4)'}", " (GPS 1126259462.4)"]],
  'grid-no-retry': [["if (st.startsWith('failed:') && !term) {", "if (false) {"]],
  'autoscale-spec': [["const f = (v - 1) / 253 * 4,", "const f = Math.min(4, (v - 1) / 60 * 4),"]],
  'eager-audio': [["  loadGrids(gen, t0);\n", "  loadGrids(gen, t0); setTimeout(() => { if (S.state === 'ready') play(); }, 200);\n"]],
  'autoplay': [["a.preload = 'auto'; a.hidden = true;", "a.preload = 'auto'; a.hidden = true; a.autoplay = true;"], ["if (S.clip === k) start(k); };", "};"]],
  'audio-unhashed': [["const buf = await readPinned(PINS[k], ctl.signal); if (!live()) return;", "const buf = await (await fetch(DIR + PINS[k][0], { signal: ctl.signal })).arrayBuffer(); if (!live()) return;"]],
  'audio-integrity-retries': [["if (S.cs[k] && /^failed:(integrity|decode)/.test(S.cs[k])) return note(", "if (false) return note("]],
  'audio-failure-panel': [["const bad = (why, kind) => { if (!live()) return; cancelJob();", "const bad = (why, kind) => { if (!live()) return; fail(gen, why, kind); cancelJob();"]],
  'no-pause-others': [["function pauseOthers(mine) { for (const a of document.querySelectorAll('audio'))", "function pauseOthers(mine) { for (const a of [])"]],
  'audio-stale-adopt': [["const live = () => !j.dead && gen === S.gen && S.job === j,", "const live = () => true,"]],
  'audio-wrong-duration': [["if (Math.abs(a.duration - 4) > 0.05) return bad(", "if (false) return bad("]],
  'model-default-on': [["S.model = false; S.align = false; S.spec = 'H1'; S.clip = 'H1_orig';", "S.model = true; S.align = false; S.spec = 'H1'; S.clip = 'H1_orig';"], ['<input type="checkbox" id="gw-model">', '<input type="checkbox" id="gw-model" checked>']],
  'model-on-whitened': [["if (!wh && S.model) { const m = V.m[d], q = [];", "if (S.model) { const m = V.m[d], q = [];"]],
  'model-nominal-start': [["q.push(f1(X(m.t0 + i * DT))", "q.push(f1(X(1126259462.25 + i * DT))"]],
  'event-ref-tref': [["const X = t => g.L + (t - W[0]) / (W[1] - W[0]) * g.pw, out = []", "const X = t => g.L + (t - W[0] + 0.4) / (W[1] - W[0]) * g.pw, out = []"]],
  'align-no-invert': [["(flip ? -a[i] : a[i])", "(a[i])"]],
  'sigma-as-significance': [["This σ is not the detection significance.", "This σ is the detection significance."]],
  'readout-off-by-one': [["H1 ${val('H1')}; L1", "H1 ${(S.sel++, val('H1'))}; L1"]],
  'utc-off': [["const s = 45.4 + (t - TE);", "const s = 44.4 + (t - TE);"]],
  'pageup-wrong': [["PageUp: 41, PageDown: -41", "PageUp: 410, PageDown: -410"]],
};
const HTML_BREAKS = {
  'loader-no-pagehide': [["addEventListener('pagehide',()=>{if(!s)return;g++;drop();b.disabled=false;b.textContent=L;st.textContent='Stopped when you left. Nothing was loaded; open it again to load.'})", "addEventListener('pagehide',()=>{})", true]],
  'loader-no-gen-check': [["s.onload=()=>{if(k!==g)return;drop();if(!window.__sgGw)", "s.onload=()=>{drop();if(!window.__sgGw)", true], ["addEventListener('pagehide',()=>{if(!s)return;g++;drop();", "addEventListener('pagehide',()=>{if(!s)return;g++;clearTimeout(tm);", true]],
  'static-table-hidden': [['<details class="sg-tablebox" id="gw-summary" open>', '<details class="sg-tablebox" id="gw-summary" open hidden>', false]],
  'static-wrong-peak': [["<td>H1 09:50:45.424 UTC; L1 09:50:45.419 UTC</td>", "<td>H1 09:50:45.400 UTC; L1 09:50:45.400 UTC</td>", false]],
  'wording-latest-catalogue': [["GWTC-2.1 values for GW150914, event version GW150914-v4, checked 5 December 2026:", "the latest catalogue values:", false]],
  'wording-recording': [["the <b>sound</b> plays detector strain as sound, which is not a recording.", "the <b>sound</b> is what the black holes sounded like.", false]],
  'wording-live': [["It is historical data, not a live feed", "It is a live feed", false]],
  // catalogue-12a-live (12A wrongly shown live) stopped applying once §12A went live (7 Dec); reversed (G8, 7 Dec) to match 1a: 12A falsely shown as not assessed
  'catalogue-12a-not-live': [['<li class="live"><span class="sg-n">12A.</span> <a href="#radioastro">Radio astronomy</a> <span class="sg-state on">available: historical continuum image (one field)</span></li>', '<li><span class="sg-n">12A.</span> Radio astronomy <span class="sg-state">not yet assessed</span></li>', false]],
  'g8-old-wording': [['<button type="button" id="gw-open">Show the detector data (about 43 KB)</button>', '<button type="button" id="gw-open">Show the detector data (three files, about 43 KB)</button>', false], ['the first time also loads this section’s code (about 30 KB), so about 73 KB in all.', 'the first time also loads this section’s code, about 30 KB.', false]],
  'map-marker': [["there is no map marker for it.</p>", "there is no map marker for it.</p><p class=\"gw-marker\">Source: 4.6° S, 129.6° E</p>", false]],
};
if (BREAK && !BREAKS[BREAK] && !HTML_BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let jsServed = JS, htmlServed = HTML;
const apply = (src, edits) => { for (const [a, z] of edits) { const i = src.lastIndexOf(a); if (i < 0) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); }
  src = src.slice(0, i) + z + src.slice(i + a.length); } return src; };
const applyHtml = (src, edits) => { for (const [a, z, inLoader] of edits) {
    const from = inLoader ? src.indexOf(LOADER_AT) : 0, to = inLoader ? src.indexOf('</script>', from) : src.length, i = src.indexOf(a, from);
    if (from < 0 || i < 0 || i > to || (!inLoader && src.indexOf(a, i + 1) >= 0)) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); }
    src = src.slice(0, i) + z + src.slice(i + a.length); } return src; };
if (BREAK && HTML_BREAKS[BREAK]) { htmlServed = applyHtml(htmlServed, HTML_BREAKS[BREAK]); console.log(`BREAK applied to the page (pattern found): ${BREAK}`); }
else if (BREAK) { jsServed = apply(jsServed, BREAKS[BREAK]); console.log(`BREAK applied (pattern found): ${BREAK}`); }
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };

// ---------- independent expectations from the committed bytes
const TE = 1126259462.4, DT = 1 / 2048, N = 1639;
const dec = s => { const b = Buffer.from(s.data, 'base64'); const o = []; for (let i = 0; i < s.n; i++) o.push(b.readInt16LE(2 * i) * s.scale); return o; };
const SER = { H1: { strain_filtered: dec(D.series.H1.strain_filtered), whitened: dec(D.series.H1.whitened) }, L1: { strain_filtered: dec(D.series.L1.strain_filtered), whitened: dec(D.series.L1.whitened) } };
const MOD = { H1: dec(D.model.H1), L1: dec(D.model.L1) }, ST0 = D.series.H1.strain_filtered.t0_gps;
const PEAK = Math.round((RES.envelope_peak.H1.gps - ST0) / DT);
const sg = (x, d) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(d);
// R1 oracle (independent of the module): the aligned L1 trace is the polyline through (ST0 + k·DT + 0.0069 s, −L1[k]); the value under a cursor
// at displayed time t is that polyline at t, found by searching the shifted sample times; before the first shifted sample there is none.
const SHIFT_T = SER.L1.whitened.map((_, k) => ST0 + k * DT + 0.0069);
const alignedL1 = t => { if (t < SHIFT_T[0]) return null; let k = 0; while (k + 1 < N && SHIFT_T[k + 1] <= t) k++;
  if (k + 1 >= N) return -SER.L1.whitened[k]; const u = (t - SHIFT_T[k]) / (SHIFT_T[k + 1] - SHIFT_T[k]); return -(SER.L1.whitened[k] + (SER.L1.whitened[k + 1] - SER.L1.whitened[k]) * u); };
const readExp = (i, view = 'strain_filtered', model = false, align = false) => {
  const t = ST0 + i * DT, rel = t - TE, s = 45.4 + rel, wh = view === 'whitened', al = wh && align;
  const val = d => { if (al && d === 'L1') { const x = alignedL1(t); return x === null ? 'no sample here (its record starts 6.9 ms later once shifted)' : sg(x, 1) + ' σ'; }
    const x = SER[d][view][i]; return wh ? sg(x, 1) + ' σ' : sg(x * 1e21, 2) + ' ×10⁻²¹'; };
  let mod = ''; if (!wh && model) mod = ' Model: ' + ['H1', 'L1'].map(d => { const k = Math.round((t - D.model[d].t0_gps) / DT); return k < 0 || k >= D.model[d].n ? d + ' outside the model' : `${d} ${sg(MOD[d][k] * 1e21, 2)} ×10⁻²¹`; }).join('; ') + '.';
  return `${rel < 0 ? '−' : '+'}${Math.abs(rel).toFixed(4)} s (09:50:${s < 10 ? '0' : ''}${s.toFixed(3)} UTC; GPS ${t.toFixed(4)}), sample ${i + 1} of ${N}. ${wh ? 'Whitened' : 'Filtered strain'}: H1 ${val('H1')}; L1 ${al ? `(shifted 6.9 ms, inverted; detector time GPS ${(t - 0.0069).toFixed(4)}, interpolated) ` : ''}${val('L1')}.${mod}` + (wh ? ' σ here is the quiet-stretch noise level, not the detection significance.' : '');
};

ok('0a module pins equal every committed asset (bytes and sha256)', Object.entries(A).every(([k, v]) => JS.includes(`"${k}":["${v.file}",${v.bytes},"${v.sha256}"]`) && sha256(BYTES[k]) === v.sha256 && BYTES[k].length === v.bytes));
ok('0b loader integrity matches the module', HTML.includes(sri(JS)));
{ // N1 (GPT r1 recheck): every size and sha256 printed in Sources §12B is derived from the committed bytes, and no other fingerprint is printed there
  const SRCS_HTML = fs.readFileSync(process.env.GW_SOURCES_HTML || path.join(ROOT, 'sources.html'), 'utf8'), i = SRCS_HTML.indexOf('<h2 id="signals-gw">'), blk = SRCS_HTML.slice(i, SRCS_HTML.indexOf('<h2 ', i + 10));
  const want = Object.entries(A).map(([k, v]) => `<code>${v.file}</code> (${BYTES[k].length.toLocaleString('en-US')} bytes, sha256 <code>${sha256(BYTES[k])}</code>)`);
  const printed = [...blk.matchAll(/sha256 <code>([0-9a-f]{64})<\/code>/g)].map(m => m[1]), actual = Object.keys(A).map(k => sha256(BYTES[k]));
  ok('0g Sources §12B prints each file’s actual size and sha256 (from the committed bytes), and only those', i >= 0 && want.every(w => blk.includes(w)) && printed.length === actual.length && printed.every(h => actual.includes(h)),
    { missing: want.filter(w => !blk.includes(w)).map(w => w.slice(6, 40)), stray: printed.filter(h => !actual.includes(h)) }); }
ok('0c window and peaks agree with the GPT-passed assessment (T_EVENT reference; event, peaks and models inside)', Math.abs(D.window_gps[0] - (TE - 0.6)) < 1e-6 && Math.abs(D.window_gps[1] - (TE + 0.2)) < 1e-6
  && Math.abs(ST0 - RES.package_candidates.result.H1_wbp.first_sample_gps) < 1e-6 && RES.containment.all_pass === true && D.peaks.H1.gps === RES.envelope_peak.H1.gps);
ok('0d no autoplay attribute and no audio element in the static page section', !/autoplay\s*=\s*true|\.autoplay\b/.test(JS) && !/<audio/.test(HTML.slice(HTML.indexOf('<section id="gw"'), HTML.indexOf('</section>', HTML.indexOf('<section id="gw"')))));
const grids = A.grid_H1.bytes + A.grid_L1.bytes, audio = ['H1_orig', 'L1_orig', 'H1_ssb400', 'L1_ssb400'].map(k => A[k].bytes);
ok(`0e data within ${CAP.data} B and grids within ${CAP.grids} B (accepted D9)`, A.data.bytes <= CAP.data && grids <= CAP.grids, [A.data.bytes, grids]);
ok(`0f audio within ${CAP.audio} B total and ${CAP.clip} B per clip (P2b, accepted 5 Dec)`, audio.reduce((a, b) => a + b) <= CAP.audio && Math.max(...audio) <= CAP.clip, audio);
console.log('measured: data', A.data.bytes, 'grids', grids, 'audio', audio, 'total', audio.reduce((a, b) => a + b), `(caps ${CAP.audio} total / ${CAP.clip} per clip; original D9 ${D9_ORIGINAL.audio} / ${D9_ORIGINAL.clip})`);

async function page(opts = {}) {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'].filter(() => !opts.strictAutoplay) });
  const p = await b.newPage({ viewport: { width: opts.w || 1200, height: 900 } });
  const log = { mod: 0, a: {}, bytes: {}, failed: [], order: [] }, errs = [];
  p.on('requestfailed', r => log.failed.push([r.url().split('/').pop().split('?')[0], (r.failure() || {}).errorText]));
  p.on('pageerror', e => errs.push(e.message));
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis|gwosc/, r => r.abort());
  let js = opts.js || jsServed; const over = { ...(opts.over || {}) };
  const sub = Object.keys(over).filter(k => k !== 'data' && !(opts.keepPin || []).includes(k));
  if (sub.length) { const x = JSON.parse(over.data || BYTES.data); for (const k of sub) { const m = k.startsWith('grid_') ? x.grids[k.slice(5)] : x.audio[k]; m.bytes = over[k].length; m.sha256 = sha256(over[k]); }
    over.data = Buffer.from(JSON.stringify(x)); }   // a replaced grid/clip is re-pinned in the module and in the data file, so only its own check can catch it
  for (const [k, buf] of Object.entries(over)) if (!(opts.keepPin || []).includes(k)) js = js.replace(`"${k}":["${A[k].file}",${A[k].bytes},"${A[k].sha256}"]`, `"${k}":["${A[k].file}",${buf.length},"${sha256(buf)}"]`);
  if (opts.goodData) js = js.replace("'use strict';", `'use strict'; window.__good = ${BYTES.data.toString()};`);
  await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: htmlServed.replace(/(s\.src='signals-gw\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(js)}'`) }));
  await p.route(/signals-gw\.js(\?|$)/, async r => { log.mod++; log.bytes.mod = Buffer.byteLength(js); if (opts.hold) await opts.hold;
    try { await r.fulfill({ contentType: 'application/javascript', body: js }); } catch (e) { log.modFulfil = String(e.message).slice(0, 80); } });
  await p.route(/assets\/signals\/gw\//, async r => { const f = r.request().url().split('/').pop().split('?')[0], k = Object.keys(A).find(x => A[x].file === f);
    log.a[k] = (log.a[k] || 0) + 1; log.order.push(k); const n = log.a[k];
    const h = opts.http && opts.http[k]; if (h && !(opts.httpOnce && n > 1)) return r.fulfill({ status: h, body: 'unavailable' });
    let body = over[k] || BYTES[k]; log.bytes[k] = body.length;
    const dl = opts.delay && opts.delay[k]; if (dl) await new Promise(z => setTimeout(z, dl));
    if (opts.tamper && opts.tamper.includes(k)) { body = Buffer.from(body); body[body.length - 20] ^= 1; }
    try { await r.fulfill({ body, contentType: k === 'data' ? 'application/json' : k.startsWith('grid') ? 'image/png' : 'audio/flac' }); } catch (e) { /* aborted */ } });
  if (opts.init) await p.addInitScript(opts.init);
  await p.goto(BASE + '/signals.html'); await p.waitForTimeout(300);
  return { b, p, log, errs };
}
const settle = p => p.waitForFunction(() => window.__sgGwState && ['ready', 'failed'].includes(window.__sgGwState.state), null, { timeout: 30000 });
const gridsSettle = p => p.waitForFunction(() => { const g = window.__sgGwState.grids; return g.H1 !== 'loading' && g.L1 !== 'loading'; }, null, { timeout: 30000 });
const St = p => p.evaluate(() => { const s = window.__sgGwState; return { state: s.state, why: s.why, kind: s.kind, gen: s.gen, sel: s.sel, view: s.view, model: s.model, align: s.align, spec: s.spec, grids: s.grids, clips: s.clips, urls: s.urls, job: s.job }; });
const ui = p => p.evaluate(() => ({ btnHidden: document.getElementById('gw-open').hidden, btnText: document.getElementById('gw-open').textContent, btnDis: document.getElementById('gw-open').disabled,
  status: document.getElementById('gw-status').textContent, viewEmpty: document.getElementById('gw-view').hidden && document.getElementById('gw-view').innerHTML === '',
  staticOk: ['gw-explain', 'gw-summary'].every(id => { const e = document.getElementById(id); return e && !e.hidden && e.getClientRects().length > 0 && e.textContent.trim().length > 60; }) && document.querySelectorAll('#gw-table tbody tr').length === 8 }));
const leave = p => p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
const clip = async (p, k) => { await p.check(`input[name=gw-clip][value=${k}]`); await p.click('#gw-play'); };
const clipSettle = (p, k) => p.waitForFunction(k => { const c = window.__sgGwState.clips[k]; return c && c !== 'loading'; }, k, { timeout: 30000 });
const playing = p => p.evaluate(() => [...document.querySelectorAll('#gw audio')].map(a => ({ paused: a.paused, dur: a.duration, t: a.currentTime })));
const mutD = f => { const x = JSON.parse(BYTES.data); f(x); return Buffer.from(JSON.stringify(x)); };
const panels = p => p.evaluate(() => { const v = document.getElementById('gw-svg').viewBox.baseVal;
  return { w: v.width, ps: [...document.querySelectorAll('#gw-svg .gw-panel')].map(g => ({ d: g.dataset.d, top: +g.dataset.top, h: +g.dataset.h, y0: +g.dataset.y0,
    tr: g.querySelector('.gw-trace').getAttribute('points').split(' ').map(s => s.split(',').map(Number)), mod: g.querySelector('.gw-model') ? g.querySelector('.gw-model').getAttribute('points').split(' ').map(s => s.split(',').map(Number)) : null,
    dash: g.querySelector('.gw-model') ? g.querySelector('.gw-model').getAttribute('stroke-dasharray') : null })) }; });

(async () => {
  // 1. before Open; static content; Open; requests; sizes
  { const { b, p, log, errs } = await page(); try {
    // 1a/1e updated by design for §12A (signals-radioastro-ui preview, 7 Dec 2026): 12A is now live and linked; these pins fail on main
    ok('1a catalogue: 12B live and linked; 12A live and linked (radio astronomy)', /<li class="live"><span class="sg-n">12B\.<\/span> <a href="#gw">Gravitational waves<\/a> <span class="sg-state on">available: historical replay \(one event, two detectors\)<\/span><\/li>/.test(htmlServed)
      && /<li class="live"><span class="sg-n">12A\.<\/span> <a href="#radioastro">Radio astronomy<\/a> <span class="sg-state on">available: historical continuum image \(one field\)<\/span><\/li>/.test(htmlServed));
    await p.waitForTimeout(600); ok('1b nothing fetched before Open', log.mod === 0 && Object.keys(log.a).length === 0, log);
    const u0 = await ui(p); ok('1c static explanation and the 8-row table present before any load', u0.staticOk, u0);
    const peakUtc = d => { const s = 45.4 + (RES.envelope_peak[d].gps - TE); return `09:50:${s.toFixed(3)} UTC`; };
    ok('1d static peak times equal the GPT-passed assessment peaks', (await p.textContent('#gw-table')).includes(`H1 ${peakUtc('H1')}; L1 ${peakUtc('L1')}`), [peakUtc('H1'), peakUtc('L1')]);
    const txt = (await p.textContent('#gw')).replace(/\s+/g, ' ');
    for (const [name, re] of [['not live', /It is historical data, not a live feed/], ['tags', /Historical replay, 14 September 2015, 09:50:45\.4 UTC · Two detectors · Released data · Not live/],
      ['strain is a pure number', /a pure number of about 10⁻²¹/], ['sensor locations, not the source', /These are where the measurements were made, not where the source is\./], ['no map marker', /there is no map marker for it/],
      ['σ not significance', /that σ is not the detection significance/], ['model is a calculation', /it is a calculation, not a measurement/], ['sound not a recording', /plays detector strain as sound, which is not a recording/],
      ['D10 wording', /GWTC-2\.1 values for GW150914, event version GW150914-v4, checked 5 December 2026:/], ['L1 CW injections disclosed, cautiously (C2)', /Livingston carried continuous simulated pulsar signals, which GWOSC describes as probably too weak to detect/],
      ['agreement not identity', /agrees closely with, but is not identical to, the detection paper’s Figure 1/], ['transformed audio labelled', /the “\+400 Hz” clips raise every frequency by 400 Hz to make it easier to hear, and are labelled as transformed/],
      ['calibration quoted as the paper’s', /the detection paper stated an uncertainty below 10% in amplitude and 10° in phase/], ['12A separate', /12A, radio astronomy, is a separate part of this section, just above: one MeerKAT radio image of the Galactic Centre/],
      ['credit', /this research has made use of data or software obtained from the Gravitational Wave Open Science Center \(gwosc\.org\), a service of the LIGO Scientific Collaboration, the Virgo Collaboration, and KAGRA\. Data: GWOSC strain release for GWTC-1, doi:10\.7935\/82H3-HH23, licence CC BY 4\.0/]])
      ok('1e wording: ' + name, re.test(txt), name);
    for (const [name, re] of [['no "latest catalogue"', /latest catalogue/i], ['no "what it sounded like"', /sounded like|recording of the black holes/i], ['no coordinates for the source', /\d+(\.\d+)?° ?[NS],?\s*\d+(\.\d+)?° ?[EW]/], ['no "live feed" claim', /is a live feed|in real time/i], ['no certainty about the injections (C2)', /far too weak to see/]])
      ok('1e wording: ' + name, !re.test(txt), name);
    await p.click('#gw-open'); await settle(p); await gridsSettle(p); const s = await St(p);
    ok('1f ready, one generation, both grids ready, no clip loaded', s.state === 'ready' && s.gen === 1 && s.grids.H1 === 'ready' && s.grids.L1 === 'ready' && Object.keys(s.clips).length === 0, s);
    ok('1g Open fetches module + data + two grids, and no audio', log.mod === 1 && log.a.data === 1 && log.a.grid_H1 === 1 && log.a.grid_L1 === 1 && Object.keys(log.a).length === 3, log.a);
    const first = log.bytes.mod + log.bytes.data + log.bytes.grid_H1 + log.bytes.grid_L1;
    console.log('measured: module', log.bytes.mod, 'first open', first, `(caps: module ${CAP.module}, first open ${CAP.firstOpen}; original D9 ${D9_ORIGINAL.module} / ${D9_ORIGINAL.firstOpen})`);
    ok(`1h module within ${CAP.module} B (current limit, Chad 14 Dec 2026, Unified Workspace Stage 2.a; released limit 30,500 B)`, log.bytes.mod <= CAP.module, log.bytes.mod);
    ok(`1i first open within ${CAP.firstOpen} B (P1, accepted 5 Dec)`, first <= CAP.firstOpen, first);
    const u1 = await ui(p); ok('1j open button hidden, static text intact', u1.btnHidden && u1.staticOk, u1);
    { // 1k (G8, 7 Dec): the button states the data size only; the status states the code and the first-open total; each rounds the measured bytes
      const kb = n => Math.round(n / 1000), m = re => { const x = re.exec(u0.btnText + ' | ' + u0.status); return x ? +x[1] : NaN; };
      const dataB = log.bytes.data + log.bytes.grid_H1 + log.bytes.grid_L1, said = { data: m(/data \(about (\d+) KB\)/), code: m(/code \(about (\d+) KB\)/), total: m(/about (\d+) KB in all/) };
      ok('1k Open wording matches measured bytes (button = data only, no file count; status = code and first-open total)', said.data === kb(dataB) && said.code === kb(log.bytes.mod) && said.total === kb(first) && !/files/.test(u0.btnText), { said, dataB, mod: log.bytes.mod, first, btn: u0.btnText }); }
    // 2. default view, readout, drawing against the committed series
    ok('2a default: filtered strain, model off, align off, H1 spectrogram, selection at the H1 envelope peak', s.view === 'strain_filtered' && !s.model && !s.align && s.spec === 'H1' && s.sel === PEAK, s);
    ok('2b default readout exact', await p.textContent('#gw-read') === readExp(PEAK), [await p.textContent('#gw-read'), readExp(PEAK)]);
    ok('2c model checkbox unchecked and enabled; align disabled (filtered view)', await p.evaluate(() => !document.getElementById('gw-model').checked && !document.getElementById('gw-model').disabled && document.getElementById('gw-align').disabled));
    let G = await panels(p); const L = 52, pw = G.w - 52 - 10, X = t => L + (t - 1126259461.8) / 0.8 * pw;
    ok('2d two panels H1, L1; 1,639 points each; no model drawn', G.ps.map(q => q.d).join() === 'H1,L1' && G.ps.every(q => q.tr.length === N && q.mod === null), G.ps.map(q => [q.d, q.tr.length, !!q.mod]));
    const Y0f = Math.ceil(Math.max(...['H1', 'L1'].flatMap(d => SER[d].strain_filtered.map(Math.abs))) * 1e21 * 2) / 2 / 1e21;
    ok('2e equal panel heights and one shared scale', G.ps.every(q => q.h === G.ps[0].h && Math.abs(q.y0 - Y0f) < 1e-30), G.ps.map(q => [q.h, q.y0]));
    ok('2f every point at its sample time (T_EVENT reference) and committed value (±0.06 px)', G.ps.every(q => q.tr.every(([x, y], i) => Math.abs(x - X(ST0 + i * DT)) < 0.06 && Math.abs(y - (q.top + (0.5 - SER[q.d].strain_filtered[i] / (2 * Y0f)) * q.h)) < 0.06)));
    ok('2g2 desktop: nine tick labels, each with its unit', await p.evaluate(() => { const t = [...document.querySelectorAll('#gw-svg .gw-tick')].map(e => e.textContent); return t.length === 9 && t.every(x => / s$/.test(x)); }));
    ok('2g the 0 s gridline is at T_EVENT and the axis says so', await p.evaluate(() => /seconds from 09:50:45\.4 UTC, 14 Sep 2015 \(GPS 1126259462\.4\)/.test(document.getElementById('gw-svg').textContent)));
    // keys
    await p.focus('#gw-svg'); await p.keyboard.press('Home'); ok('2h Home: first sample', (await St(p)).sel === 0 && await p.textContent('#gw-read') === readExp(0));
    await p.keyboard.press('PageUp'); await p.keyboard.press('ArrowRight'); ok('2i Page Up 41 samples (20 ms), right one', (await St(p)).sel === 42 && await p.textContent('#gw-read') === readExp(42), (await St(p)).sel);
    await p.keyboard.press('End'); ok('2j End: last sample', (await St(p)).sel === N - 1 && await p.textContent('#gw-read') === readExp(N - 1));
    for (const i of [1, 500, 1200, 1279, 1300]) { await p.keyboard.press('Home'); for (let j = 0; j < Math.floor(i / 41); j++) await p.keyboard.press('PageUp'); for (let j = 0; j < i % 41; j++) await p.keyboard.press('ArrowRight');
      ok(`2k sample ${i}: readout equals the committed values`, await p.textContent('#gw-read') === readExp(i), [await p.textContent('#gw-read'), readExp(i)]); }
    const bx = await p.locator('#gw-svg').boundingBox(), xi = X(ST0 + 900 * DT); await p.mouse.click(bx.x + xi / G.w * bx.width, bx.y + 60);
    ok('2l pointer selects the sample under the click (±1)', Math.abs((await St(p)).sel - 900) <= 1, (await St(p)).sel);
    // 3. model: optional, dashed, separate, own start times; readout includes it
    await p.check('#gw-model'); G = await panels(p); const sel = (await St(p)).sel;
    ok('3a model drawn on both panels, dashed and separate from the measured trace', G.ps.every(q => q.mod && q.dash === '4 3' && q.mod.length === D.model[q.d].n), G.ps.map(q => [q.d, q.mod && q.mod.length, q.dash]));
    const Y0m = Math.ceil(Math.max(...['H1', 'L1'].flatMap(d => [...SER[d].strain_filtered, ...MOD[d]].map(Math.abs))) * 1e21 * 2) / 2 / 1e21;
    ok('3b model points start at each model file’s own time (not a nominal +0.25 s) and carry its values (±0.06 px)', G.ps.every(q => q.mod.every(([x, y], i) => Math.abs(x - X(D.model[q.d].t0_gps + i * DT)) < 0.06 && Math.abs(y - (q.top + (0.5 - MOD[q.d][i] / (2 * Y0m)) * q.h)) < 0.06)));
    ok('3c readout includes model values', await p.textContent('#gw-read') === readExp(sel, 'strain_filtered', true), [await p.textContent('#gw-read'), readExp(sel, 'strain_filtered', true)]);
    ok('3d note says the model is not a measurement', /the model, a numerical-relativity waveform published with the detection paper’s Figure 1, not a measurement/.test(await p.textContent('#gw-vnote')));
    // 4. whitened: model hidden and disabled; align option; σ wording
    await p.check('input[name=gw-view][value=whitened]'); G = await panels(p);
    ok('4a whitened: no model drawn even though it was switched on; model checkbox disabled; align enabled', G.ps.every(q => q.mod === null) && await p.evaluate(() => document.getElementById('gw-model').disabled && !document.getElementById('gw-align').disabled));
    ok('4b whitened readout exact, with the σ caveat', await p.textContent('#gw-read') === readExp(sel, 'whitened'), [await p.textContent('#gw-read'), readExp(sel, 'whitened')]);
    ok('4c note: σ is not the detection significance', /This σ is not the detection significance\./.test(await p.textContent('#gw-vnote')));
    await p.check('#gw-align'); G = await panels(p); const Y0w = Math.ceil(Math.max(...['H1', 'L1'].flatMap(d => SER[d].whitened.map(Math.abs))));
    const L1p = G.ps[1];
    ok('4d align: L1 drawn 6.9 ms later and inverted; H1 unchanged', L1p.tr.every(([x, y], i) => Math.abs(x - X(ST0 + i * DT + 0.0069)) < 0.06 && Math.abs(y - (L1p.top + (0.5 + SER.L1.whitened[i] / (2 * Y0w)) * L1p.h)) < 0.06)
      && G.ps[0].tr.every(([x], i) => Math.abs(x - X(ST0 + i * DT)) < 0.06));
    ok('4e align readout says shifted and inverted, at the cursor’s displayed time', await p.textContent('#gw-read') === readExp(sel, 'whitened', false, true), [await p.textContent('#gw-read'), readExp(sel, 'whitened', false, true)]);
    ok('4f oracle check: at sample 1280 the shifted, inverted L1 trace reads −4.86262526085047 σ (GPT’s independent value)', Math.abs(alignedL1(ST0 + 1280 * DT) - (-4.86262526085047)) < 1e-9, alignedL1(ST0 + 1280 * DT));
    const goto = async i => { await p.focus('#gw-svg'); await p.keyboard.press('Home'); for (let j = 0; j < Math.floor(i / 41); j++) await p.keyboard.press('PageUp'); for (let j = 0; j < i % 41; j++) await p.keyboard.press('ArrowRight'); };
    for (const i of [0, 14, 15, 16, 900, 1280, N - 1]) { await goto(i);
      ok(`4g aligned readout at sample ${i} equals the shifted trace at the cursor${i <= 14 ? ' (no L1 sample yet: unavailable, not wrapped or zero)' : ''}`, await p.textContent('#gw-read') === readExp(i, 'whitened', false, true), [await p.textContent('#gw-read'), readExp(i, 'whitened', false, true)]); }
    await goto(1280); ok('4h at sample 1280 the aligned readout shows −4.9 σ at detector time GPS 1126259462.4181, not the same-index +1.4 σ', /L1 \(shifted 6\.9 ms, inverted; detector time GPS 1126259462\.4181, interpolated\) −4\.9 σ\./.test(await p.textContent('#gw-read')), await p.textContent('#gw-read'));
    await p.uncheck('#gw-align');
    for (const i of [0, 14, 1280]) { await goto(i); ok(`4i unaligned whitened at sample ${i}: same-time values, no shift wording`, await p.textContent('#gw-read') === readExp(i, 'whitened') && !/shifted/.test(await p.textContent('#gw-read'))); }
    await goto(sel); await p.check('#gw-align');
    await p.uncheck('#gw-align'); await p.check('input[name=gw-view][value=strain_filtered]');
    // 5. spectrogram: fixed scale, codes from the committed PNG
    const spec = await p.evaluate(() => { const c = document.getElementById('gw-spec'), d = c.getContext('2d').getImageData(0, 0, 615, 32).data; let white = 0; for (let i = 0; i < d.length; i += 4) if (d[i] === 255 && d[i + 1] === 255 && d[i + 2] === 255) white++; return { d: c.dataset.d, white, px: [d[0], d[1], d[2]] }; });
    ok('5a H1 spectrogram drawn; above-scale cells shown white (39, as the assessment)', spec.d === 'H1' && spec.white === D.grids.H1.above && D.grids.H1.above === 39, spec);
    await p.check('input[name=gw-spec][value=L1]');
    const spec2 = await p.evaluate(() => { const c = document.getElementById('gw-spec'), d = c.getContext('2d').getImageData(0, 0, 615, 32).data; let white = 0; for (let i = 0; i < d.length; i += 4) if (d[i] === 255 && d[i + 1] === 255 && d[i + 2] === 255) white++; return { d: c.dataset.d, white }; });
    ok('5b L1 spectrogram drawn on the same fixed scale (1 cell above)', spec2.d === 'L1' && spec2.white === 1, spec2);
    const codes = await p.evaluate(async b64 => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const c = document.createElement('canvas'); c.width = 615; c.height = 32;
      const x = c.getContext('2d'); x.drawImage(im, 0, 0); const g = x.getImageData(0, 0, 615, 32).data, o = []; for (let i = 0; i < g.length; i += 4) o.push(g[i]); return o; }, BYTES.grid_L1.toString('base64'));
    const px = await p.evaluate(() => { const d = document.getElementById('gw-spec').getContext('2d').getImageData(0, 0, 615, 32).data, o = []; for (let i = 0; i < d.length; i += 4) o.push(d[i] + ',' + d[i + 1] + ',' + d[i + 2]); return o; });
    const fit = flip => { const m = new Map(); for (let r = 0; r < 32; r++) for (let c = 0; c < 615; c++) { const v = codes[(flip ? 31 - r : r) * 615 + c], col = px[r * 615 + c]; if (!m.has(v)) m.set(v, new Set()); m.get(v).add(col); } return m; };
    const fm = [fit(false), fit(true)].find(m => [...m.values()].every(z => z.size === 1)), inScale = fm ? [...fm.keys()].filter(v => v >= 1 && v <= 254) : [];
    ok('5d fixed linear scale: each code has one colour, and every distinct in-scale code (of ' + inScale.length + ') a distinct colour', !!fm && inScale.length > 100 && new Set(inScale.map(v => [...fm.get(v)][0])).size === inScale.length, [!!fm, inScale.length]);
    ok('5c spectrogram text: fixed 0–25 scale, 16–512 Hz, T_EVENT-relative', /power ÷ average noise power, fixed scale 0–25/.test(await p.textContent('#gw')) && /time runs left to right from −2\.0 to \+0\.4 s, frequency upwards from 16 to 512 Hz/.test(await p.textContent('#gw-smsg')));
    // 6. audio: nothing until Play; each clip on its first Play; decoded in this browser; one player
    ok('6a no audio requested yet', !log.a.H1_orig && !log.a.L1_orig && !log.a.H1_ssb400 && !log.a.L1_ssb400, log.a);
    await clip(p, 'H1_orig'); await clipSettle(p, 'H1_orig'); await p.waitForTimeout(300);
    let au = await playing(p), st = await St(p);
    ok('6b first Play of H1 original: one fetch of that clip only; decoded (4.0 s) and playing', st.clips.H1_orig === 'ready' && log.a.H1_orig === 1 && !log.a.L1_orig && au.length === 1 && Math.abs(au[0].dur - 4) < 0.01 && !au[0].paused, [st.clips, au, log.a]);
    ok('6c player note names the clip and its frequencies', /Playing: H1 \(Hanford\), original pitch and speed \(35–350 Hz, as processed\)\./.test(await p.textContent('#gw-pmsg')));
    await clip(p, 'L1_ssb400'); await clipSettle(p, 'L1_ssb400'); await p.waitForTimeout(300); au = await playing(p); st = await St(p);
    ok('6d L1 +400 Hz: fetched on its first Play; the H1 clip paused; one playing', st.clips.L1_ssb400 === 'ready' && log.a.L1_ssb400 === 1 && au.length === 2 && au.filter(a => !a.paused).length === 1, [au, log.a]);
    ok('6e transformed clip labelled with original and playback frequencies', /every frequency raised by 400 Hz \(transformed\) \(35–350 Hz heard as 435–750 Hz; timing unchanged\)/.test(await p.textContent('#gw-pmsg')));
    await clip(p, 'L1_orig'); await clipSettle(p, 'L1_orig'); await clip(p, 'H1_ssb400'); await clipSettle(p, 'H1_ssb400'); await p.waitForTimeout(300);
    au = await playing(p); st = await St(p);
    ok('6f all four clips decode in Chromium at 8 kHz (4.0 s each); still one playing', ['H1_orig', 'L1_orig', 'H1_ssb400', 'L1_ssb400'].every(k => st.clips[k] === 'ready') && au.length === 4 && au.every(a => Math.abs(a.dur - 4) < 0.01) && au.filter(a => !a.paused).length === 1, [st.clips, au]);
    await clip(p, 'H1_orig'); await p.waitForTimeout(200); ok('6g playing a loaded clip again does not refetch it', log.a.H1_orig === 1, log.a);
    await p.evaluate(() => { const a = document.createElement('audio'); a.id = 'foreign'; a.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; a.loop = true; document.body.appendChild(a); window.__fp = a.play().catch(() => {}); });
    await p.waitForTimeout(500); au = await playing(p);
    ok('6h one player: another recording starting pauses this section’s clip', au.every(a => a.paused) && /Paused because another recording started\./.test(await p.textContent('#gw-pmsg')), au);
    await p.evaluate(() => document.getElementById('foreign').remove());
    await p.evaluate(() => { const a = document.createElement('audio'); a.id = 'foreign2'; a.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; a.loop = true; document.body.appendChild(a); return a.play().catch(() => {}); });
    await p.waitForTimeout(300); await clip(p, 'L1_orig'); await p.waitForTimeout(400);
    ok('6h2 one player: pressing Play here pauses a recording elsewhere on the page', await p.evaluate(() => document.getElementById('foreign2').paused) && (await playing(p)).filter(a => !a.paused).length === 1);
    await p.evaluate(() => document.getElementById('foreign2').remove());
    await clip(p, 'H1_orig'); await p.waitForTimeout(300); await p.click('#gw-stop'); au = await playing(p);
    ok('6i Stop pauses and rewinds', au.every(a => a.paused) && /Stopped\./.test(await p.textContent('#gw-pmsg')), au);
    ok('6j no page errors', errs.length === 0, errs);
    // 7. leave after ready: everything released
    await leave(p); const u2 = await ui(p), s2 = await St(p);
    ok('7a pagehide releases the panel, the clips and their object URLs; static text intact', s2.state === 'idle' && s2.urls === 0 && u2.viewEmpty && !u2.btnHidden && !u2.btnDis && /Released when you left/.test(u2.status) && u2.staticOk && await p.evaluate(() => document.querySelectorAll('#gw audio').length === 0), [s2, u2]);
    await p.click('#gw-open'); await settle(p); ok('7b open again works, selection back at the H1 peak, no clip loaded', (await St(p)).state === 'ready' && (await St(p)).sel === PEAK && Object.keys((await St(p)).clips).length === 0 && log.a.data === 2);
  } catch (e) { ok('1-7 block completed', false, String(e.message).slice(0, 300)); }
  await b.close(); }

  // 8. data integrity: terminal, nothing drawn, no retry
  { const { b, p } = await page({ tamper: ['data'] }); await p.click('#gw-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('8a tampered data: integrity failure, nothing drawn, no retry, static text stays', s.state === 'failed' && s.kind === 'integrity' && /fingerprint/.test(s.why) && u.viewEmpty && u.btnHidden && /no retry/.test(u.status) && u.staticOk, [s, u]); await b.close(); }
  { const big = Buffer.concat([BYTES.data, Buffer.alloc(64, 32)]); const { b, p } = await page({ over: { data: big }, keepPin: ['data'] }); await p.click('#gw-open'); await settle(p); const s = await St(p);
    ok('8b a body longer than the pinned length is not read to the end', s.state === 'failed' && s.kind === 'integrity' && /larger than expected/.test(s.why), s); await b.close(); }
  // 9. schema (re-pinned so only the schema can catch it)
  const shiftB64 = s => Buffer.from(s, 'base64').subarray(2).toString('base64');
  for (const [name, f] of [
    ['extra key', x => { x.extra = 1; }], ['identity: event version v4', x => { x.event_version = 'GW150914-v4'; }], ['identity: detectors reversed', x => { x.detectors = ['L1', 'H1']; }],
    ['sources: a different raw sha', x => { x.sources.S1.sha256 = '0'.repeat(64); }], ['window T_REF-relative (rev 1)', x => { x.window_gps = [1126259461.4, 1126259462.2]; }],
    ['series start shifted 0.4 s', x => { x.series.H1.strain_filtered.t0_gps -= 0.4; }], ['series n as string', x => { x.series.L1.whitened.n = '1639'; }], ['series n 1638', x => { x.series.H1.whitened.n = 1638; }],
    ['series scale null', x => { x.series.H1.strain_filtered.scale = null; }], ['series scale negative', x => { x.series.L1.strain_filtered.scale = -1; }], ['series units changed', x => { x.series.H1.whitened.units = 'sigma'; }],
    ['decoded byte length short', x => { x.series.L1.strain_filtered.data = shiftB64(x.series.L1.strain_filtered.data); }], ['series data not base64', x => { x.series.H1.whitened.data = '***'; }],
    ['dt 1/4096', x => { x.series.H1.strain_filtered.dt_s = 1 / 4096; }], ['model at nominal +0.25 s', x => { x.model.H1.t0_gps = 1126259462.25; }], ['model start outside the window', x => { x.model.L1.t0_gps = 1126259462.59; }],
    ['model n unsafe', x => { x.model.H1.n = 2 ** 60; }], ['model units', x => { x.model.L1.units = 'strain x 1e21'; }], ['peak outside the window', x => { x.peaks.H1.gps = 1126259462.7; }],
    ['peak sigma string', x => { x.peaks.L1.sigma = '7.1'; }], ['grid pin mismatch', x => { x.grids.H1.sha256 = '0'.repeat(64); }], ['grid autoscale (hi 49)', x => { x.grids.L1.hi = 49; }], ['grid c0 T_REF-relative', x => { x.grids.H1.c0_gps = 1126259460.0; }],
    ['audio rate 4096', x => { x.audio.H1_orig.rate_hz = 4096; }], ['audio transform mislabelled', x => { x.audio.H1_ssb400.transform = 'none'; }], ['audio window shifted', x => { x.audio.L1_orig.start_gps = 1126259460.0; }],
    ['audio keys reordered', x => { const a = x.audio; x.audio = { L1_orig: a.L1_orig, H1_orig: a.H1_orig, H1_ssb400: a.H1_ssb400, L1_ssb400: a.L1_ssb400 }; }],
    ['quiet interval changed', x => { x.quiet_interval_rel_s = [-4, 0]; }], ['alignment not inverted', x => { x.align.invert = false; }]]) {
    const { b, p } = await page({ over: { data: mutD(f) }, goodData: BREAK === 'no-schema' }); await p.click('#gw-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok(`9 schema: ${name} fails, nothing drawn, no retry`, s.state === 'failed' && s.kind === 'schema' && u.viewEmpty && u.btnHidden && u.staticOk, [s.state, s.kind, s.why]); await b.close(); }
  { const { b, p } = await page({ over: { data: Buffer.from(JSON.stringify(D, null, 1)) } }); await p.click('#gw-open'); await settle(p);
    ok('9p valid: the same data re-encoded with whitespace (re-pinned) loads', (await St(p)).state === 'ready', await St(p)); await b.close(); }
  // 10. data network failure: retry works
  { const { b, p, log } = await page({ http: { data: 503 }, httpOnce: true }); await p.click('#gw-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('10a HTTP 503: failed, Try again offered', s.state === 'failed' && s.kind === 'network' && log.a.data === 1 && !u.btnHidden && u.btnText === 'Try again' && u.staticOk, [s, u]);
    if (!u.btnHidden) { await p.click('#gw-open'); await settle(p); ok('10b Try again loads', (await St(p)).state === 'ready' && log.a.data === 2); } else ok('10b Try again loads', false); await b.close(); }
  // 11. deadline and pre-reveal check
  { const { b, p } = await page({ delay: { data: 16500 } }); await p.click('#gw-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('11a 15 s deadline: timeout, Try again, nothing drawn', s.state === 'failed' && s.kind === 'timeout' && !u.btnHidden && u.viewEmpty, [s, u]); await b.close(); }
  { const init = `(() => { const pn = performance.now.bind(performance); let off = 0; const d = crypto.subtle.digest.bind(crypto.subtle);
      crypto.subtle.digest = async (...a) => { const r = await d(...a); if (a[1] && a[1].byteLength > 20000 && a[1].byteLength < 30000) off = 16000; return r; }; performance.now = () => pn() + off; })();`;
    const { b, p } = await page({ init }); await p.click('#gw-open'); await settle(p); const s = await St(p), u = await ui(p);
    ok('11b clock past 15 s after hashing the data: the pre-reveal check refuses to show it', s.state === 'failed' && s.kind === 'timeout' && u.viewEmpty, [s, u]); await b.close(); }
  // 12. draw failure: never ready, Try again works
  { const init = "(() => { const o = Element.prototype.setAttribute; Element.prototype.setAttribute = function (k, v) { if (k === 'viewBox' && this.id === 'gw-svg' && !window.__drawOk) throw new Error('x'); return o.call(this, k, v); };"
      + " window.__seen = []; const t = setInterval(() => { const st = window.__sgGwState; if (st && window.__seen[window.__seen.length - 1] !== st.state) window.__seen.push(st.state); if (window.__drawOk) clearInterval(t); }, 1); })();";
    const { b, p } = await page({ init }); await p.click('#gw-open'); await settle(p); await p.waitForTimeout(300); const s = await St(p), u = await ui(p), seen = await p.evaluate(() => window.__seen.slice());
    ok('12a draw failure: failed (draw), withdrawn, static text stays, Try again', s.state === 'failed' && s.kind === 'draw' && u.viewEmpty && /Drawing failed/.test(u.status) && u.staticOk && !u.btnHidden, [s, u]);
    ok('12b never passed through ready', !seen.includes('ready'), seen);
    await p.evaluate(() => { window.__drawOk = true; }); if (!u.btnHidden) { await p.click('#gw-open'); await settle(p); ok('12c Try again after a draw failure loads', (await St(p)).state === 'ready'); } else ok('12c Try again after a draw failure loads', false); await b.close(); }
  // 13. grids fail locally
  { const { b, p } = await page({ tamper: ['grid_H1'] }); await p.click('#gw-open'); await settle(p); await gridsSettle(p); await p.waitForTimeout(200); const s = await St(p);
    ok('13a tampered H1 grid: local integrity failure; panel ready; L1 grid fine; no retry button for it', s.state === 'ready' && s.grids.H1 === 'failed:integrity' && s.grids.L1 === 'ready'
      && /Spectrogram unavailable \(the file does not match its fingerprint\)\. The same file would fail again/.test(await p.textContent('#gw-smsg')) && !(await p.$('#gw-sretry')), s);
    ok('13b the series and readout are unaffected', (await panels(p)).ps.every(q => q.tr.length === N) && await p.textContent('#gw-read') === readExp(PEAK)); await b.close(); }
  { const bad = Buffer.from(BYTES.grid_H1); const png = require('zlib');
    const img = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])]);   // a PNG signature only: re-pinned, cannot decode
    const { b, p } = await page({ over: { grid_L1: img } }); await p.click('#gw-open'); await settle(p); await gridsSettle(p); await p.check('input[name=gw-spec][value=L1]'); const s = await St(p);
    ok('13c an undecodable (re-pinned) grid: local decode failure, terminal, panel ready', s.state === 'ready' && s.grids.L1 === 'failed:decode' && /could not be read/.test(await p.textContent('#gw-smsg')) && !(await p.$('#gw-sretry')), s); await b.close(); }
  { const { b, p, log } = await page({ http: { grid_H1: 503 }, httpOnce: true }); await p.click('#gw-open'); await settle(p); await gridsSettle(p); await p.waitForTimeout(200); const s = await St(p);
    ok('13d grid HTTP 503: local network failure with a retry button; panel ready', s.state === 'ready' && s.grids.H1 === 'failed:network' && !!(await p.$('#gw-sretry')), s);
    if (await p.$('#gw-sretry')) { await p.click('#gw-sretry'); await gridsSettle(p); await p.waitForTimeout(200); ok('13e retry loads the grid; only the failed one refetched', (await St(p)).grids.H1 === 'ready' && log.a.grid_H1 === 2 && log.a.grid_L1 === 1, [await St(p), log.a]); }
    else ok('13e retry loads the grid; only the failed one refetched', false); await b.close(); }
  { const { b, p, log } = await page({ delay: { grid_L1: 16500 } }); await p.click('#gw-open'); await settle(p); const s0 = await St(p); await gridsSettle(p); const s = await St(p);
    ok('13f slow grid: panel ready without waiting; that grid times out locally at the deadline (retry offered)', s0.state === 'ready' && s.state === 'ready' && s.grids.L1 === 'failed:timeout' && s.grids.H1 === 'ready', [s0.grids, s.grids]);
    ok('13g the watchdog cancels the slow grid’s request at the deadline (does not wait for it)', log.failed.some(([f, e]) => f === A.grid_L1.file && /ABORTED/.test(e || '')), log.failed); await b.close(); }
  // 14. audio fails locally
  { const { b, p } = await page({ tamper: ['H1_orig'] }); await p.click('#gw-open'); await settle(p); await clip(p, 'H1_orig'); await clipSettle(p, 'H1_orig'); const s = await St(p);
    ok('14a tampered clip: local integrity failure; panel ready; no audio element; the same file would fail again', s.state === 'ready' && s.clips.H1_orig === 'failed:integrity' && s.urls === 0
      && /Sound unavailable \(gw150914-H1-orig-8k\.flac does not match its fingerprint\)\. The same file would fail again\./.test(await p.textContent('#gw-pmsg')) && await p.evaluate(() => document.querySelectorAll('#gw audio').length === 0), s);
    await p.click('#gw-play'); await p.waitForTimeout(300); ok('14b pressing Play again does not refetch a clip that failed integrity', /the same file would fail again/.test(await p.textContent('#gw-pmsg')) && !(await St(p)).job); await b.close(); }
  { const { b, p, log } = await page({ http: { L1_orig: 503 }, httpOnce: true }); await p.click('#gw-open'); await settle(p); await clip(p, 'L1_orig'); await clipSettle(p, 'L1_orig');
    ok('14c clip HTTP 503: local network failure; panel ready; Play retries', (await St(p)).clips.L1_orig === 'failed:network' && (await St(p)).state === 'ready' && /Press Play to try again/.test(await p.textContent('#gw-pmsg')));
    await p.click('#gw-play'); await clipSettle(p, 'L1_orig'); ok('14d Play again loads it', (await St(p)).clips.L1_orig === 'ready' && log.a.L1_orig === 2, log.a); await b.close(); }
  { const wav = Buffer.from('UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=', 'base64');   // valid, but 0 s long (re-pinned)
    const { b, p } = await page({ over: { H1_ssb400: wav } }); await p.click('#gw-open'); await settle(p); await clip(p, 'H1_ssb400'); await clipSettle(p, 'H1_ssb400');
    ok('14e a clip of the wrong length (re-pinned) is refused locally', /^failed:decode/.test((await St(p)).clips.H1_ssb400) && (await St(p)).state === 'ready', (await St(p)).clips); await b.close(); }
  { const { b, p, log } = await page({ delay: { L1_ssb400: 1500 } }); await p.click('#gw-open'); await settle(p); await clip(p, 'L1_ssb400'); await p.waitForTimeout(300); await leave(p); await p.waitForTimeout(2500);
    const s = await St(p); ok('14f leaving while a clip loads: aborted, never adopted, no element or URL left', s.state === 'idle' && s.urls === 0 && !s.job && await p.evaluate(() => document.querySelectorAll('audio').length === 0)
      && log.failed.some(([f, e]) => f === A.L1_ssb400.file && /ABORTED/.test(e || '')), [s, log.failed]); await b.close(); }
  { const { b, p, log } = await page({ delay: { H1_orig: 1500 } }); await p.click('#gw-open'); await settle(p); await clip(p, 'H1_orig'); await p.waitForTimeout(200); await p.check('input[name=gw-clip][value=L1_orig]'); await p.waitForTimeout(2000);
    const s = await St(p); ok('14g choosing another clip while one loads cancels it (nothing adopted)', !s.clips.H1_orig || s.clips.H1_orig === 'none', s.clips); await b.close(); }
  { const { b, p } = await page({ delay: { H1_orig: 16500 } }); await p.click('#gw-open'); await settle(p); await clip(p, 'H1_orig'); await clipSettle(p, 'H1_orig');
    ok('14h a slow clip times out locally at 15 s; panel ready', (await St(p)).clips.H1_orig === 'failed:timeout' && (await St(p)).state === 'ready'); await b.close(); }
  // 15. strict autoplay policy (user gesture needed): a clip loaded after an await either plays or asks for another press, never plays unasked
  { const { b, p } = await page({ strictAutoplay: true }); await p.click('#gw-open'); await settle(p); await clip(p, 'H1_orig'); await clipSettle(p, 'H1_orig'); await p.waitForTimeout(300);
    const au = await playing(p), m = await p.textContent('#gw-pmsg');
    ok('15 strict autoplay: the clip plays from the Play press or asks for another press', au.length === 1 && (!au[0].paused || /press Play again/.test(m)), [au, m]); await b.close(); }
  // 16. leave while loading data; module pending; second Open
  { const { b, p, log } = await page({ delay: { data: 1500 } }); await p.click('#gw-open'); await p.waitForTimeout(300); await leave(p); await p.waitForTimeout(2500); const s = await St(p), u = await ui(p);
    ok('16a leaving while the data loads: not adopted, request aborted', s.state === 'idle' && u.viewEmpty && log.failed.some(([f, e]) => f === A.data.file && /ABORTED/.test(e || '')), [s, log.failed]); await b.close(); }
  { const init = `(() => { const d = crypto.subtle.digest.bind(crypto.subtle); crypto.subtle.digest = async (...a) => { const r = await d(...a); if (a[1] && a[1].byteLength > 20000 && a[1].byteLength < 30000) { window.__hashing = true; await new Promise(z => setTimeout(z, 1500)); } return r; }; })();`;
    const { b, p } = await page({ init }); await p.click('#gw-open'); await p.waitForFunction(() => window.__hashing); await leave(p); await p.waitForTimeout(2500); const s = await St(p), u = await ui(p);
    ok('16g leaving after the data arrived but before it is checked: the late result is not adopted', s.state === 'idle' && u.viewEmpty && !u.btnHidden, [s, u]); await b.close(); }
  for (const whenRel of ['before-return', 'after-return']) {
    let release; const hold = new Promise(z => { release = z; });
    const { b, p, log, errs } = await page({ hold }); try {
      await p.click('#gw-open'); await p.waitForTimeout(300); await leave(p); const u0 = await ui(p);
      ok(`16b ${whenRel}: leaving retires the pending open`, !u0.btnDis && /^Show the detector data/.test(u0.btnText) && /Stopped when you left/.test(u0.status), u0);
      if (whenRel === 'before-return') { release(); await p.waitForTimeout(1500); await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))); }
      else { await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))); release(); }
      await p.waitForTimeout(2000); const st = await p.evaluate(() => window.__sgGwState ? window.__sgGwState.state : 'no module');
      ok(`16c ${whenRel}: the late module fetches nothing and shows nothing`, !log.a.data && (await ui(p)).viewEmpty && st !== 'ready' && st !== 'loading', [st, log.a]);
      await p.click('#gw-open'); await settle(p); ok(`16d ${whenRel}: a fresh Open works`, (await St(p)).state === 'ready' && log.a.data === 1);
      ok(`16e ${whenRel}: no page errors`, errs.length === 0, errs);
    } catch (e) { ok(`16 ${whenRel} block completed`, false, String(e.message).slice(0, 200)); } await b.close(); }
  { const { b, p, log } = await page({ delay: { data: 1200 } }); await p.click('#gw-open'); await p.waitForTimeout(200); await p.evaluate(() => window.__sgGw.open(performance.now())); await settle(p); const s = await St(p);
    ok('16f a second Open cancels the first: ready once, generation 2, the first request aborted', s.state === 'ready' && s.gen === 2 && log.failed.some(([f, e]) => f === A.data.file && /ABORTED/.test(e || '')), [s, log.failed]); await b.close(); }
  // 17. narrow screen; reduced motion; no canvas
  { const { b, p } = await page({ w: 390 }); await p.click('#gw-open'); await settle(p); ok('17a no horizontal overflow at 390 px', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    ok('17c 390 px: five tick labels (every 0.2 s), unit in the axis caption; readout keeps full precision (C1)', await p.evaluate(() => { const t = [...document.querySelectorAll('#gw-svg .gw-tick')].map(e => e.textContent); return t.join() === '−0.6,−0.4,−0.2,0,+0.2'; })
      && await p.textContent('#gw-read') === readExp(PEAK));
    const fit = await p.evaluate(() => { const v = document.getElementById('gw-svg').viewBox.baseVal.width; return [...document.querySelectorAll('#gw-svg text')].map(t => { const b = t.getBBox(); return [t.textContent, Math.round(b.x), Math.round(b.x + b.width), v]; }).filter(([, l, r, w]) => l < 0 || r > w); });
    ok('17d 390 px: every chart label, including the axis caption, fits inside the chart (C1)', fit.length === 0, fit); await b.close(); }
  { const init = "HTMLCanvasElement.prototype.getContext = function () { return null; };";
    const { b, p } = await page({ init }); await p.click('#gw-open'); await settle(p); await gridsSettle(p).catch(() => {}); const s = await St(p);
    ok('17b no 2D canvas: the panel still opens (SVG chart), the spectrogram says it cannot be drawn', s.state === 'ready' && /can’t be drawn in this browser/.test(await p.textContent('#gw-smsg')), [s, await p.textContent('#gw-smsg')]); await b.close(); }

  // 18. R2: hidden page. Visibility is simulated (document.hidden and visibilitychange), play() calls are logged with the hidden state, and
  //     canplay can be held so the decode stage is pending when the page hides.
  const HIDE = `(() => { let hid = false; Object.defineProperty(Document.prototype, 'hidden', { get() { return hid; }, configurable: true });
    Object.defineProperty(Document.prototype, 'visibilityState', { get() { return hid ? 'hidden' : 'visible'; }, configurable: true });
    window.__hide = (h, ev = true) => { hid = h; if (ev) document.dispatchEvent(new Event('visibilitychange')); };
    window.__plays = []; const pl = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__plays.push(document.hidden); return pl.call(this); };
    Object.defineProperty(HTMLMediaElement.prototype, 'oncanplay', { configurable: true, get() { return this.__cp || null; }, set(fn) { this.__cp = fn;
      if (!this.__w) { this.__w = 1; this.addEventListener('canplay', ev => { const f = this.__cp; if (!f) return; if (window.__holdCp) window.__held = () => f.call(this, ev); else f.call(this, ev); }); } } }); })();`;
  const hiddenPlays = p => p.evaluate(() => window.__plays.filter(Boolean).length);
  { const { b, p, log } = await page({ init: HIDE, delay: { H1_orig: 1500 } }); try { await p.click('#gw-open'); await settle(p); await clip(p, 'H1_orig'); await p.waitForTimeout(300);
    await p.evaluate(() => window.__hide(true)); await p.waitForTimeout(2200); const s = await St(p);
    ok('18a hidden while the clip is being fetched: the job is cancelled, nothing adopted or played, the chart stays', !s.job && s.clips.H1_orig === 'none' && s.state === 'ready' && await p.evaluate(() => document.querySelectorAll('#gw audio').length === 0)
      && await hiddenPlays(p) === 0 && /Stopped loading because the page was hidden/.test(await p.textContent('#gw-pmsg')) && log.failed.some(([f, e]) => f === A.H1_orig.file && /ABORTED/.test(e || '')), [s, log.failed]);
    await p.evaluate(() => window.__hide(false)); await p.waitForTimeout(600);
    ok('18b visible again: nothing starts by itself', (await playing(p)).every(a => a.paused) && log.a.H1_orig === 1);
    await p.click('#gw-play'); await clipSettle(p, 'H1_orig'); await p.waitForTimeout(300);
    ok('18c Play again loads and plays it', (await St(p)).clips.H1_orig === 'ready' && (await playing(p)).some(a => !a.paused) && await hiddenPlays(p) === 0);
  } catch (e) { ok('18a-c block completed', false, String(e.message).slice(0, 200)); } await b.close(); }
  { const { b, p } = await page({ init: HIDE }); try { await p.click('#gw-open'); await settle(p); await p.evaluate(() => { window.__holdCp = true; }); await clip(p, 'L1_orig');
    await p.waitForFunction(() => window.__held, null, { timeout: 10000 }); await p.evaluate(() => window.__hide(true)); await p.evaluate(() => window.__held()); await p.waitForTimeout(500); const s = await St(p);
    ok('18d hidden while the fetched clip is decoding: cancelled; the late canplay adopts and plays nothing', !s.job && s.clips.L1_orig === 'none' && s.urls === 0 && await hiddenPlays(p) === 0 && await p.evaluate(() => document.querySelectorAll('#gw audio').length === 0), s);
  } catch (e) { ok('18d block completed', false, String(e.message).slice(0, 200)); } await b.close(); }
  { const { b, p } = await page({ init: HIDE }); try { await p.click('#gw-open'); await settle(p); await p.evaluate(() => { window.__holdCp = true; }); await clip(p, 'H1_ssb400');
    await p.waitForFunction(() => window.__held, null, { timeout: 10000 }); await p.evaluate(() => window.__hide(true, false)); await p.evaluate(() => window.__held()); await p.waitForTimeout(500);
    ok('18e start guard: a clip adopted while the page is hidden (no event delivered) is not started; it asks for Play', (await St(p)).clips.H1_ssb400 === 'ready' && await hiddenPlays(p) === 0 && (await playing(p)).every(a => a.paused)
      && /Loaded\. Press Play to listen\./.test(await p.textContent('#gw-pmsg')));
    await p.evaluate(() => window.__hide(false, false)); await p.waitForTimeout(400); ok('18f visible again: still not playing until Play', (await playing(p)).every(a => a.paused));
    await p.click('#gw-play'); await p.waitForTimeout(300); ok('18g Play starts it', (await playing(p)).some(a => !a.paused));
    await p.evaluate(() => window.__hide(true)); await p.waitForTimeout(200);
    ok('18h positive control: a playing clip pauses when the page hides, and does not resume when visible', (await playing(p)).every(a => a.paused) && (await p.evaluate(() => window.__hide(false)), await p.waitForTimeout(300), (await playing(p)).every(a => a.paused)));
  } catch (e) { ok('18e-h block completed', false, String(e.message).slice(0, 200)); } await b.close(); }

  // 19. R3: absolute deadlines for grids and clips, checked after each asynchronous stage. Watchdog timers of 5 s or more are held back
  //     (deferred delivery), the page clock is advanced after the panel is ready, and bitmap/canplay completion is released before any watchdog.
  const DEFER = `(() => { const st = window.setTimeout.bind(window), ct = window.clearTimeout.bind(window), held = new Map(); let id = 1e9;
    window.setTimeout = (f, ms, ...a) => { if (ms >= 5000) { held.set(++id, () => f(...a)); return id; } return st(f, ms, ...a); };
    window.clearTimeout = x => { if (!held.delete(x)) ct(x); };   // a cleared timer never fires, held or not
    Object.defineProperty(window, '__dogs', { get() { const fs = [...held.values()]; held.clear(); return fs; } });
    const pn = performance.now.bind(performance); window.__off = 0; performance.now = () => pn() + window.__off;
    window.__bm = []; window.__closed = 0; const cib = window.createImageBitmap.bind(window); window.createImageBitmap = async (...a) => { const r = await cib(...a); const c = r.close.bind(r); r.close = () => { window.__closed++; c(); }; if (window.__holdBm) await new Promise(z => window.__bm.push(z)); return r; }; })();`;
  for (const [off, inside] of [[20000, false], [14000, true]]) {
    const { b, p } = await page({ init: DEFER }); try { await p.evaluate(() => { window.__holdBm = true; }); await p.click('#gw-open'); await settle(p);
      await p.waitForFunction(() => window.__bm.length === 2, null, { timeout: 10000 }); await p.evaluate(o => { window.__off = o; window.__bm.forEach(z => z()); }, off); await gridsSettle(p); await p.waitForTimeout(200);
      const s = await St(p), closed = await p.evaluate(() => window.__closed);
      if (inside) ok('19b grids completing just inside the deadline (14 s) are drawn', s.grids.H1 === 'ready' && s.grids.L1 === 'ready' && s.state === 'ready', s.grids);
      else { ok('19a grids completing after the deadline (20 s), before the deferred watchdog: local retryable timeout, bitmaps closed, panel stays ready', s.grids.H1 === 'failed:timeout' && s.grids.L1 === 'failed:timeout'
          && closed === 2 && s.state === 'ready' && !!(await p.$('#gw-sretry')) && await p.evaluate(() => document.getElementById('gw-spec').dataset.d === undefined), [s, closed]);
        await p.evaluate(() => window.__dogs.forEach(f => f())); await p.waitForTimeout(200);
        ok('19a2 the late watchdog changes nothing', JSON.stringify((await St(p)).grids) === JSON.stringify(s.grids));
        await p.evaluate(() => { window.__holdBm = false; }); await p.click('#gw-sretry'); await gridsSettle(p); ok('19a3 retry with a fresh deadline draws both', Object.values((await St(p)).grids).every(x => x === 'ready'), (await St(p)).grids); }
    } catch (e) { ok(`19 grids ${off} block completed`, false, String(e.message).slice(0, 200)); } await b.close();
    const c = await page({ init: DEFER + HIDE }); try { await c.p.click('#gw-open'); await settle(c.p); await c.p.evaluate(() => { window.__holdCp = true; }); await clip(c.p, 'L1_orig');
      await c.p.waitForFunction(() => window.__held, null, { timeout: 10000 }); await c.p.evaluate(o => { window.__off = o; window.__held(); }, off); await c.p.waitForTimeout(400); const s = await St(c.p), au = await playing(c.p);
      if (inside) ok('19d clip ready just inside its deadline (14 s): adopted and playing', s.clips.L1_orig === 'ready' && au.some(a => !a.paused), [s.clips, au]);
      else { ok('19c clip ready after its deadline (20 s), before the deferred watchdog: local timeout; element and URL released; nothing played; chart stays', s.clips.L1_orig === 'failed:timeout' && !s.job && s.urls === 0 && au.length === 0
          && await c.p.evaluate(() => window.__plays.length === 0) && s.state === 'ready' && /took longer than 15 seconds\)\. Press Play to try again/.test(await c.p.textContent('#gw-pmsg')), [s, au]);
        await c.p.evaluate(() => window.__dogs.forEach(f => f())); await c.p.waitForTimeout(200); ok('19c2 the late watchdog changes nothing', (await St(c.p)).clips.L1_orig === 'failed:timeout' && (await playing(c.p)).length === 0); }
    } catch (e) { ok(`19 clip ${off} block completed`, false, String(e.message).slice(0, 200)); } await c.b.close(); }

  // 20. R4: a grid retry owns only its own slot; leaving cancels every outstanding grid request
  { const { b, p, log } = await page({ http: { grid_H1: 503 }, httpOnce: true, delay: { grid_L1: 3000 } }); try { await p.click('#gw-open'); await settle(p);
    await p.waitForFunction(() => window.__sgGwState.grids.H1 === 'failed:network', null, { timeout: 10000 }); const s0 = await St(p); await p.click('#gw-sretry'); await gridsSettle(p); await p.waitForTimeout(200); const s = await St(p);
    ok('20a H1 failed while L1 still loading; retrying H1 leaves L1’s request alone: both ready, L1 fetched once, no fabricated L1 error', s0.grids.L1 === 'loading' && s.grids.H1 === 'ready' && s.grids.L1 === 'ready'
      && log.a.grid_H1 === 2 && log.a.grid_L1 === 1 && !log.failed.some(([f]) => f === A.grid_L1.file), [s0.grids, s.grids, log.a, log.failed]);
  } catch (e) { ok('20a block completed', false, String(e.message).slice(0, 200)); } await b.close(); }
  { const { b, p, log } = await page({ http: { grid_H1: 503 }, httpOnce: true, delay: { grid_H1: 3000, grid_L1: 4000 } }); try { await p.click('#gw-open'); await settle(p);
    await p.waitForFunction(() => window.__sgGwState.grids.H1 === 'failed:network', null, { timeout: 10000 }); await p.click('#gw-sretry'); await p.waitForTimeout(300); await leave(p); await p.waitForTimeout(4500); const s = await St(p);
    ok('20b leaving with an H1 retry and the first L1 request both in flight cancels both; nothing is adopted', s.state === 'idle' && s.grids.H1 === 'none' && s.grids.L1 === 'none'
      && [A.grid_H1.file, A.grid_L1.file].every(f => log.failed.some(([x, e]) => x === f && /ABORTED/.test(e || ''))), [s, log.failed]);
  } catch (e) { ok('20b block completed', false, String(e.message).slice(0, 200)); } await b.close(); }

  console.log(`signals-gw-ui: ${pass} passed, ${fail} failed${BREAK ? ' (BREAK ' + BREAK + ')' : ''}`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e && e.stack || e); process.exit(1); });
