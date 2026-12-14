/* Signals §3 C4 (wave directions, NDBC 41025) — signals-c4-ui branch preview, 11 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-swelldir-ui.test.cjs [base-url]
 *   (static server on the repo, default 127.0.0.1:8899; external hosts blocked; Chromium)
 * Contract: docs/concepts/SIGNALS-C4-DIRECTIONAL-SWELL-ASSESSMENT.md rev 4 §3.5–§6.4, §9 T6–T26 (builder T1–T5, T17–T18 in
 * phase1/signals/test_build_swelldir.py). Expectations are recomputed here from the committed assets, not from the page's code.
 * BREAK=<name> edits the served module, signals.js or page; the edit must apply (else exit 2) and the suite must fail.
 * CAP_MODULE overrides the module cap (default 16,000 B: Chad's decision of 11 Dec 2026, after GPT's preview review) for measurement only.
 * MOD_FILE=<path> serves another module (e.g. the reviewed preview c5785e0c) with its own SRI, to prove new checks fail on it.
 * Leaving and returning are synthetic (pagehide / pageshow events), not a real back-forward cache. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'), cp = require('child_process'), vm = require('vm');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const BASE_REF = '74c07b56fbecb54d74a8c0238d0ee8e4ae56898c';   // main at the C4 go (C13 in force)
const DPATH = 'assets/signals/swelldir/ndbc41025-2026-10-18_24-DIR-R1.json', SPATH = 'assets/signals/swell/ndbc41025-2026-10-18_24-R1.json';
const DRAW = fs.readFileSync(path.join(ROOT, DPATH)), D = JSON.parse(DRAW), SRAW = fs.readFileSync(path.join(ROOT, SPATH)), SW = JSON.parse(SRAW);
const MOD = fs.readFileSync(process.env.MOD_FILE || path.join(ROOT, 'signals-swelldir.js'), 'utf8'), SJS = fs.readFileSync(path.join(ROOT, 'signals.js'), 'utf8'), HTML = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const gitShow = f => cp.execSync(`git show ${BASE_REF}:${f}`, { cwd: ROOT });
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
// sjs: current limit 3,000 B accepted by Chad on 14 Dec 2026 for the reviewed Unified Workspace Stage 2.a adapter in signals.js (GPT's scoped
// Option B); the released C4 limit was 1,500 B, its receipts unchanged. Every other limit here is unchanged.
const CAP = { data: 215000, module: +(process.env.CAP_MODULE || 16000), first: 229000, sjs: 3000, html: 3500 };
const BREAKS = {   // [file, [[pattern, replacement]...]]
  'no-hash': ['mod', [["if (buf.byteLength !== SIZE || await hex(buf) !== PIN)", "if (false)"]]],
  'r1-zero-mean-drawn': ['mod', [["mean: a1 !== null && r1 !== 0,", "mean: a1 !== null,"]]],
  'r1-missing-hides-mean': ['mod', [["mean: a1 !== null && r1 !== 0,", "mean: a1 !== null && r1 !== 0 && r1 !== null,"]]],
  'r2-zero-ring-drawn': ['mod', [["pr: a2 !== null && r2 !== 0", "pr: a2 !== null"]]],
  'no-wrap': ['mod', [["segs = lo2 < 0 ? [[0, hi2], [360 + lo2, 360]] : hi2 > 360 ? [[lo2, 360], [0, hi2 - 360]] : [[lo2, hi2]]", "segs = [[Math.max(0, lo2), Math.min(360, hi2)]]"]]],
  'scale-twice': ['mod', [["Math.sqrt(2 * (1 - r1 * 0.01))", "Math.sqrt(2 * (1 - r1 * 0.0001))"]]],
  'dim-threshold': ['mod', [["d[j] / mx < 0.01 ? 'dim'", "d[j] / mx < 0.1 ? 'dim'"]]],
  // the loader has three independent staleness guards (token/state, clock, parent generation); any one alone stops a stale draw,
  // so the control removes all three together to prove the tests detect a stale draw
  'stale-draw': ['mod', [["const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;", "const alive = () => true;"], ["if (left() < 0) { fail(gen, LATE); return false; }", ""], ["if (p.state !== 'ready' || p.generation !== S.pgen) { clearTimeout(timer); if (gen === S.gen) idle('', p); return; }", ""]]],
  'capture-start': ['mod', [["const p = B.snapshot();   // read at commit", "const p = p0;"]]],
  'no-parent-retire': ['mod', [["if (p.state !== 'ready' || p.generation !== S.pgen) { idle(", "if (false) { idle("]]],
  'timer-only': ['mod', [["if (left() < 0) { fail(gen, LATE); return false; }", ""]]],
  'unguarded-redraw': ['mod', [["const guard = f => (...a) => { if (S.state !== 'ready') return; try { f(...a); } catch (e) { fail(S.gen, 'a drawing step failed'); } };", "const guard = f => f;"]]],
  'step-past-edge': ['mod', [["S.band = Math.max(0, Math.min(NB - 1, to));", "S.band = to;"]]],
  'old-pagehide': ['sjs', [["addEventListener('pagehide', () => { if (S.state !== 'loading') return; S.token++; if (S.ctl) S.ctl.abort(); S.ctl = null; clearTimeout(S.tm);\n    S.state = 'idle'; S.why = ''; clearView(); openBtn.hidden = false; openBtn.disabled = false; openBtn.textContent = L0;\n    status.textContent = 'Loading stopped when you left the page. Nothing is shown; you can load it again.'; notify('cleared'); });", "addEventListener('pagehide', () => { if (S.ctl) { S.token++; S.ctl.abort(); S.ctl = null; } });"]]],
  'no-select-notify': ['sjs', [["guarded(drawSelection); notify('selection'); }", "guarded(drawSelection); }"]]],
  'snapshot-unguarded': ['sjs', [["const r = S.state === 'ready', d = S.data, row = r && d.s[S.sel];", "const r = true, d = S.data || {}, row = d.s && d.s[S.sel];"]]],
  'listener-unguarded': ['sjs', [["LS.forEach(f => { try { f(type, n); } catch (e) { /* a listener can never break §3 */ } });", "LS.forEach(f => f(type, n));"]]],
  'no-focus-keep': ['mod', [["if (fid && $(fid)) $(fid).focus();", ""]]],
  'units-merged': ['mod', [["Two are angles: mean direction (alpha1) and principal direction (alpha2), in degrees from true North, clockwise, the direction the waves come <b>from</b>. Two are dimensionless: r1 and r2 (0 to 1), how concentrated the directions are; NDBC prints them in hundredths and they are scaled by 0.01 here.", "mean direction (alpha1), principal direction (alpha2), r1 and r2, in degrees from true North, clockwise, the direction the waves come <b>from</b>. r1 and r2 are printed in hundredths and scaled by 0.01 here."]]],
  'table-unbounded': ['mod', [[' style="overflow-x:auto;max-width:100%"', '']]],
  'table-no-rel': ['mod', [["<td>${mx > 0 ? q(p.density[j] / mx * 100) : '—'}</td>", "<td></td>"]]],
  'eager-load': ['html', [["if(s||!rd())return;", "if(s)return;"], ["par('init',B.on(par));", "par('init',B.on(par));b.disabled=false;b.click();"]]],
};
if (BREAK && !BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let modServed = MOD, sjsServed = SJS, htmlServed = HTML;
if (BREAK) { const [f, edits] = BREAKS[BREAK]; for (const [a, z] of edits) {
  const src = f === 'mod' ? modServed : f === 'sjs' ? sjsServed : htmlServed; if (!src.includes(a)) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); }
  const out = src.replace(a, z); if (f === 'mod') modServed = out; else if (f === 'sjs') sjsServed = out; else htmlServed = out; } console.log('BREAK applied: ' + BREAK); }
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };

// ---------- independent expectations
const sig = r1 => Math.sqrt(2 * (1 - r1 / 100)) * 180 / Math.PI;
const F0 = 0.030, F1 = 0.495, slotOf = s => (Date.parse(s) - Date.parse(SW.slot0)) / 1800000;
const ZR2 = [slotOf('2026-10-21T14:40Z'), SW.freq.findIndex(f => Math.abs(f - 0.0525) < 1e-9)];
const edgesX = (W, per) => { const L = 52, iw = W - 52 - 12, x = per ? (f => L + (1 / f - 1 / F1) / (1 / F0 - 1 / F1) * iw) : (f => L + (f - F0) / (F1 - F0) * iw);
  return SW.freq.map((c, j) => { const a = x(c - SW.bw[j] / 2), b = x(c + SW.bw[j] / 2); return [Math.min(a, b), Math.max(a, b)]; }); };
const modAsset = edit => { const A = JSON.parse(DRAW); edit(A); return Buffer.from(JSON.stringify(A)); };
const withAsset = (mod, buf) => mod.replace(sha256(DRAW), sha256(buf)).replace(`SIZE = ${DRAW.length}`, `SIZE = ${buf.length}`);

// ---------- static checks
const baseSjs = gitShow('signals.js'), baseHtml = gitShow('signals.html');
const m = { data: DRAW.length, module: Buffer.byteLength(MOD), first: DRAW.length + Buffer.byteLength(MOD), sjs: Buffer.byteLength(SJS) - baseSjs.length, html: Buffer.byteLength(HTML) - baseHtml.length };
console.log('measured:', JSON.stringify(m), 'targets:', JSON.stringify(CAP));
ok('0a module pins equal the committed asset (size and sha256)', MOD.includes(`SIZE = ${DRAW.length}`) && MOD.includes(sha256(DRAW)));
ok('0b loader integrity matches the module', process.env.MOD_FILE ? true : HTML.includes(sri(MOD)));
ok('0c the module checks §3\'s asset pin, equal to signals.js\'s', MOD.includes(sha256(SRAW)) && SJS.includes(sha256(SRAW)));
ok('0d data within the provisional target (215,000 B)', m.data <= CAP.data, m.data);
ok('0e first use (module + data) within 229,000 B', m.first <= CAP.first, m.first);
ok('0f signals.js integration delta within 3,000 B (current limit, Chad 14 Dec 2026, Unified Workspace Stage 2.a; released limit 1,500 B)', m.sjs <= CAP.sjs, m.sjs);
// 0g and 0j are historical gates (12 Dec 2026, C5 branch preview): measured on their reviewed pair ec8c2f8 / 74c07b5 from Git objects in
// phase1/signals/historical-gates.cjs (same 3,500 B cap and same comparison; HIST_FAULT controls; missing history fails), as the C4 preview
// froze C13's 0d and 0h. They measured this tree against 74c07b5 and fail by construction once C5 adds to signals.html. This tree's growth is printed for information.
console.log('information: this tree\'s signals.html growth over 74c07b5', m.html, 'B');
ok(`0h module within its provisional target (${CAP.module} B) [budget check: an overrun is reported, not hidden]`, m.module <= CAP.module, m.module);
{ // §3 outside the bridge and repair is byte-identical: take out exactly the inserted fragments and put back the released pagehide line
  const I = [/\n  \/\/ C4 bridge:[\s\S]*?window\.__swellBridge = Object\.freeze\(\{[^\n]*\n/, ", L0 = openBtn.textContent", " notify('failed');", " notify('loading');", " S.tm =", " notify('ready');", " notify('selection');", " notify('axis');"];
  const strip = src => { let r = src; for (const x of I) { const before = r; r = typeof x === 'string' ? r.replace(x, '') : r.replace(x, '\n'); if (r === before) console.log('0i fragment not found', String(x).slice(0, 40)); }
    return r.replace(/  \/\/ leaving during a load: retire it[\s\S]*?notify\('cleared'\); \}\);/, "  addEventListener('pagehide', () => { if (S.ctl) { S.token++; S.ctl.abort(); S.ctl = null; } });"); };
  // Unified Workspace Stage 2.a (reviewed by GPT, 85d2631f; Chad's go 14 Dec 2026) adds exactly these four fragments to signals.js. The
  // reviewed patch contract: each must be found exactly once and is taken out first, so everything outside the reviewed patch, the C4
  // bridge and repair must still be byte-identical to the released file (the guard's original purpose). A fragment that is missing,
  // duplicated or edited, or any other byte, fails.
  const UW = [[', paused: false, dirty: false };', ' };'], [', get paused() { return S.paused; }, get dirty() { return S.dirty; } });', ' });'],
    [/\n  \/\/ the same repair for the Unified Workspace host's pause\/release[\s\S]*?release\(msg\) \{ if \(S\.state === 'idle'\) return; toIdle\(msg \|\| 'Released\. Nothing is shown; you can load it again\.'\); \} \}\);\n/, '\n'],
    ["  // zero-size (hidden subject) or paused: defer the redraw to resume or the next real size\n  if (window.ResizeObserver) new ResizeObserver(() => { if (S.state !== 'ready') return; if (S.paused || !$('sw-canvas').parentElement.clientWidth) { S.dirty = true; return; } drawAll(); }).observe($('sw-canvas').parentElement);",
     "  if (window.ResizeObserver) new ResizeObserver(() => { if (S.state === 'ready') drawAll(); }).observe($('sw-canvas').parentElement);"]];
  let u = SJS, n = 0; for (const [x, y] of UW) { const c = typeof x === 'string' ? u.split(x).length - 1 : (u.match(new RegExp(x.source, 'g')) || []).length; if (c === 1) { u = u.replace(x, y); n++; } else console.log('0i reviewed UW fragment found', c, 'times:', String(x).slice(0, 50)); }
  ok('0i signals.js outside the reviewed Unified Workspace patch, the C4 bridge and repair is byte-identical to the released file', n === UW.length && strip(u) === baseSjs.toString(), { uwFragments: `${n}/${UW.length}` });
  // the original premise, unchanged, on its own reviewed C4 pair (candidate ec8c2f8, base = this suite's base 74c07b5), from Git objects
  const c4 = cp.execSync('git cat-file blob ec8c2f8:signals.js', { cwd: ROOT, maxBuffer: 1 << 26 }).toString();
  ok('0i-h historical: C4 signals.js with the bridge and repair taken out was byte-identical to the released file (pair ec8c2f8 / 74c07b5)', strip(c4) === baseSjs.toString()); }
for (const r of require('./signals/historical-gates.cjs').run('swelldir')) ok(r.name, r.pass, r.info);
{ const ids = [...HTML.matchAll(/\sid="([^"]+)"/g)].map(x => x[1]), dup = ids.filter((x, i) => ids.indexOf(x) !== i); ok('T16a no duplicate ids in signals.html', dup.length === 0, dup); }
{ const ctx = { Math }; vm.createContext(ctx); vm.runInContext(MOD.match(/const sig = [^;]+;/)[0] + ';this.sig=sig', ctx);
  ok('T6a σ1 at r1 = 100, 50, 0 printed hundredths → 0°, 57.3°, 81.0° (Kuik et al. 1988)', Math.abs(ctx.sig(100)) < 1e-9 && Math.abs(ctx.sig(50) - 57.2958) < 1e-3 && Math.abs(ctx.sig(0) - 81.0285) < 1e-3, [ctx.sig(100), ctx.sig(50), ctx.sig(0)]);
  ok('T25a the bound: σ1(r1 = 0) = √2 rad = 81.03° for any distribution with zero first resultant', Math.abs(ctx.sig(0) - Math.SQRT2 * 180 / Math.PI) < 1e-9); }
{ const R = JSON.parse(fs.readFileSync(path.join(ROOT, 'reviews/evidence/2026-12-11-signals-c4-acquisition/acquisition-report.json'))).check8_mwd_internal_consistency;
  ok('T19 internal cross-check: circular difference rule (359° vs 1° → 2°), ties and absent record excluded and counted, 333 used', ((359 - 1 + 540) % 360) - 180 === -2 && R.circular_check_359_vs_1 === -2 && R.excluded.tie === 2 && R.excluded.missing_density_record === 1 && R.n_used === 333, R.excluded); }

// ---------- page harness
async function page(b, o = {}) {
  const ctx = await b.newContext({ viewport: { width: o.w || 1280, height: 900 } }); const p = await ctx.newPage();
  const log = { mod: 0, dir: 0, swell: 0, errs: [], held: [] }; p.on('pageerror', e => log.errs.push(String(e)));
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|unpkg|jsdelivr|ndbc|weather\.gov/, r => r.abort());
  let mod = o.mod ? o.mod(modServed) : modServed; const dbuf = o.dir || DRAW; if (o.dir) mod = withAsset(mod, dbuf);
  let sjs = sjsServed; const sbuf = o.swell || SRAW; if (o.swell) { sjs = sjs.replace(sha256(SRAW), sha256(sbuf)); mod = mod.replace(sha256(SRAW), sha256(sbuf)); }
  await p.route(/signals\.html(\?|$|#)/, r => r.fulfill({ contentType: 'text/html', body: htmlServed.replace(/(s\.src='signals-swelldir\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(mod)}'`) }));
  await p.route(/signals\.js(\?|$)/, r => r.fulfill({ contentType: 'application/javascript', body: sjs }));
  await p.route(/signals-swelldir\.js(\?|$)/, async r => { log.mod++; try { await r.fulfill({ contentType: 'application/javascript', body: mod }); } catch (e) { /* closed */ } });
  await p.route(/ndbc41025-2026-10-18_24-R1\.json/, async r => { log.swell++; const n = log.swell;
    if (o.holdSwell && n === 1) { log.held.push(r); return; } try { await r.fulfill({ contentType: 'application/json', body: sbuf }); } catch (e) { /* closed */ } });
  await p.route(/ndbc41025-2026-10-18_24-DIR-R1\.json/, async r => { log.dir++; const n = log.dir;
    if (o.holdDir && n === 1) { log.held.push(r); return; }
    if (o.dirHttp) return r.fulfill({ status: o.dirHttp, body: 'x' });
    let body = dbuf; if (o.truncate) body = body.subarray(0, body.length - 50); if (o.tamper) { body = Buffer.from(body); body[5000] ^= 1; }
    if (o.dirDelay) await new Promise(z => setTimeout(z, o.dirDelay));
    try { await r.fulfill({ contentType: 'application/json', body }); } catch (e) { /* closed */ } });
  await p.addInitScript(() => { const d = crypto.subtle.digest.bind(crypto.subtle); crypto.subtle.digest = async (...a) => { const r = await d(...a); if (window.__slowDigest) await new Promise(z => setTimeout(z, window.__slowDigest)); window.__digests = (window.__digests || 0) + 1; return r; };
    window.__titles = []; addEventListener('DOMContentLoaded', () => { const v = document.getElementById('swd-view'); new MutationObserver(() => { const t = document.getElementById('swd-t'); if (t && !v.hidden) window.__titles.push(t.textContent); }).observe(v, { childList: true, subtree: true, attributes: true }); }); });
  await p.addInitScript(() => { window.__notes = []; window.__timers = []; const st = window.setTimeout; window.setTimeout = (f, d, ...a) => { const h = st(f, d, ...a); if (d === 20000) window.__timers.push(f); return h; }; });
  await p.goto(`${BASE}/signals.html#swell`); await p.waitForTimeout(200); return { p, ctx, log };
}
const parentReady = p => p.waitForFunction(() => window.__signals.state === 'ready', null, { timeout: 30000 });
const childSettled = p => p.waitForFunction(() => window.__sgSwellDirState && ['ready', 'failed', 'idle'].includes(window.__sgSwellDirState.state) && window.__sgSwellDirState.state !== 'loading', null, { timeout: 30000 });
const childState = p => p.evaluate(() => window.__sgSwellDirState ? window.__sgSwellDirState.state : 'none');
const openBoth = async p => { await p.click('#sw-open'); await parentReady(p); await p.click('#swd-open'); await p.waitForFunction(() => window.__sgSwellDirState && window.__sgSwellDirState.state !== 'loading', null, { timeout: 30000 }); };
const selectSlot = (p, i) => p.evaluate(i => { const sl = document.getElementById('sw-slider'), b = sl.getBoundingClientRect();
  sl.dispatchEvent(new PointerEvent('pointerdown', { clientX: b.left + (i + 0.5) * b.width / 336, bubbles: true })); }, i);
const tableRow = (p, j) => p.evaluate(j => { const d = document.querySelector('#swd-table'); return d ? d.tBodies[0].rows[j].textContent : null; }, j);
const SHAPE = /uniform|evenly|opposing|two (wave )?(trains|systems)|bimodal|single-peaked|shape/i;

(async () => {
  const b = await chromium.launch();
  try {
    // ---- T9, T23, T24: the bridge
    { const { p, ctx, log } = await page(b, { holdSwell: true });
      const s0 = await p.evaluate(() => { try { const s = window.__swellBridge.snapshot(); return { s, frozen: Object.isFrozen(s) && Object.isFrozen(window.__swellBridge) }; } catch (e) { return { s: {}, err: String(e) }; } });
      ok('T23a idle snapshot: defined shape, null/empty fields, frozen', s0.frozen && s0.s.state === 'idle' && s0.s.source === null && s0.s.bands === null && s0.s.density === null && s0.s.sel === null && s0.s.nslots === 0 && s0.s.slot0 === null && s0.s.step_min === null && s0.s.axis === 'f', s0);
      ok('T10a child button disabled before §3 is ready', await p.evaluate(() => document.getElementById('swd-open').disabled));
      await p.evaluate(() => { window.__L = (t, n) => { const s = window.__swellBridge.snapshot(); window.__notes.push({ t, g: n.generation, st: n.state, sg: s.generation, ss: s.state, sel: n.sel }); };
        window.__init = window.__swellBridge.on(window.__L); window.__swellBridge.on(() => { throw new Error('listener fault'); }); });
      await p.click('#sw-open'); await p.waitForTimeout(500);
      ok('T9e a throwing listener does not stop §3 from starting its load', log.held.length === 1 && await p.evaluate(() => window.__signals.state === 'loading'), [log.held.length]);
      if (log.held.length !== 1) { await ctx.close(); throw new Error('stop: §3 did not start loading'); }
      const s1 = await p.evaluate(() => { try { return window.__swellBridge.snapshot(); } catch (e) { return { err: String(e) }; } });
      ok('T23b loading snapshot: null/empty, no throw', s1.state === 'loading' && s1.density === null && s1.bands === null, s1);
      await log.held[0].fulfill({ contentType: 'application/json', body: SRAW }); await parentReady(p);
      await selectSlot(p, slotOf('2026-10-20T14:10Z')); await p.waitForTimeout(100);
      const s2 = await p.evaluate(() => window.__swellBridge.snapshot());
      ok('T23c ready on the missing half-hour: density null, sel the slot, bands 46', s2.state === 'ready' && s2.density === null && s2.sel === slotOf('2026-10-20T14:10Z') && s2.bands.length === 46, s2);
      const notes = await p.evaluate(() => window.__notes);
      ok('T9a notices: loading, ready, selection in order; each {generation, state} equals the snapshot read in the listener', notes.map(n => n.t).join() === 'loading,ready,selection' && notes.every(n => n.g === n.sg && n.st === n.ss), notes);
      ok('T9b a throwing listener leaves §3 ready and drawn', await p.evaluate(() => window.__signals.state === 'ready' && !document.getElementById('sw-view').hidden));
      const sc = await p.evaluate(() => { const s = window.__swellBridge.snapshot(); let threw = false; try { s.density = [1]; s.bands[0].centre = 9; } catch (e) { threw = true; } return { same: window.__swellBridge.snapshot().bands[0].centre, frozen: Object.isFrozen(s.bands[0]) }; });
      ok('T9c snapshots are frozen copies (writes do not reach §3)', sc.frozen && sc.same === SW.freq[0], sc);
      await p.evaluate(() => window.__swellBridge.off(window.__L)); await selectSlot(p, 10); await p.waitForTimeout(50);
      ok('T24a off() stops notices', (await p.evaluate(() => window.__notes.length)) === 3);
      const init = await p.evaluate(() => window.__swellBridge.on(() => 0));
      ok('T24b on() while §3 is ready returns the current ready snapshot', init.state === 'ready' && init.sel === 10 && init.density.length === 46, init);
      ok('T9d no page errors', log.errs.filter(e => !/listener fault/.test(e)).length === 0, log.errs); await ctx.close(); }

    // ---- T24c, T16b, T6b, T15: open, single fetch, geometry, readout
    { const { p, ctx, log } = await page(b);
      await p.click('#sw-open'); await parentReady(p);
      await p.evaluate(() => { const bt = document.getElementById('swd-open'); bt.click(); bt.click(); bt.click(); });
      await childSettled(p);
      ok('T24c a child started after §3 is ready draws from the initial snapshot without a further event', await childState(p) === 'ready');
      ok('T16b repeated clicks fetch the module and data once', log.mod === 1 && log.dir === 1, log);
      const st = await p.evaluate(() => ({ g: window.__sgSwellDirState.geom, band: window.__sgSwellDirState.band, sel: window.__swellBridge.snapshot().sel, read: document.getElementById('swd-read').textContent }));
      const ex = edgesX(st.g.W, false);
      ok('T15a frequency axis: band edges equal §3\'s geometry band for band', st.g.bands.every((x, j) => Math.abs(x.xa - ex[j][0]) < 0.01 && Math.abs(x.xb - ex[j][1]) < 0.01));
      const i = st.sel, j = st.band, a1 = D.a1[i][j], r1 = D.r1[i][j], a2 = D.a2[i][j], dd = SW.s[i], mx = Math.max(...dd);
      const exp = `${SW.freq[j].toFixed(4)} Hz (${(1 / SW.freq[j]).toFixed(1)} s): coming from ${a1}° (`;
      ok('T6b readout follows the template from the record (direction, spread, principal, relative density)', st.read.startsWith(exp) && st.read.includes(`spread ${sig(r1).toFixed(0)}°`) && st.read.includes(`principal ${a2}°`) && st.read.includes(`(${(dd[j] / mx * 100).toFixed(dd[j] / mx < 0.1 ? 1 : 0)} % of this record’s peak density)`), [st.read, exp]);
      ok('T6c the default band is the record\'s peak-density band', j === dd.indexOf(mx));
      // wrap across 0/360 on real data: every band whose spread crosses N draws two segments that meet the axis ends
      const wraps = st.g.bands.filter(x => x.segs.length === 2), expW = SW.freq.map((_, k) => D.r1[i][k] !== 0 && (D.a1[i][k] - sig(D.r1[i][k]) < 0 || D.a1[i][k] + sig(D.r1[i][k]) > 360)).filter(Boolean).length;
      ok('T6d wrapped spreads: exactly the bands crossing 0/360 draw two segments, each touching 0° or 360°', wraps.length === expW && wraps.every(x => x.segs.some(s => s[0] === 0) && x.segs.some(s => s[1] === 360)), [wraps.length, expW]);
      await p.click('input[name="sw-axis"][value="T"]'); await p.waitForTimeout(100);
      const g2 = await p.evaluate(() => window.__sgSwellDirState.geom), ex2 = edgesX(g2.W, true);
      ok('T15b period axis: reversed geometry equals §3\'s band for band', g2.per && g2.bands.every((x, k) => Math.abs(x.xa - ex2[k][0]) < 0.01 && Math.abs(x.xb - ex2[k][1]) < 0.01));
      const d0 = await p.evaluate(() => window.__sgSwellDirState.draws); await p.setViewportSize({ width: 700, height: 900 }); await p.waitForTimeout(300);
      ok('T15c resize redraws (guarded) and stays ready', await p.evaluate(d0 => window.__sgSwellDirState.draws > d0 && window.__sgSwellDirState.state === 'ready', d0));
      // keyboard stepping and edges
      await p.focus('#swd-svg'); await p.keyboard.press('Home'); await p.keyboard.press('ArrowLeft');
      const k0 = await p.evaluate(() => window.__sgSwellDirState.band); await p.keyboard.press('End'); await p.keyboard.press('ArrowRight');
      const k1 = await p.evaluate(() => window.__sgSwellDirState.band);
      ok('T15d keyboard stepping stays inside bands 0–45', k0 === 0 && k1 === 45, [k0, k1]);
      await p.evaluate(() => document.querySelectorAll('#swd-view details').forEach(d => { d.open = true; })); await p.waitForTimeout(300);
      await p.focus('#swd-svg'); await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(100);
      ok('T15f opening the table and notes does not collapse them on the resulting resize or the next redraw', await p.evaluate(() => [...document.querySelectorAll('#swd-view details')].every(d => d.open)));
      ok('T15e no page errors', log.errs.length === 0, log.errs); await ctx.close(); }

    // ---- T14 missing half-hour; T26 real zero-r2 cell; T7/T25 constructed
    { const { p, ctx } = await page(b); await openBoth(p);
      await selectSlot(p, slotOf('2026-10-20T14:10Z')); await p.waitForTimeout(100);
      ok('T14 the missing half-hour shows "No record for this half-hour"', /No record for this half-hour/.test(await p.evaluate(() => document.getElementById('swd-view').textContent)) && await childState(p) === 'ready');
      await selectSlot(p, ZR2[0]); await p.waitForTimeout(100); await p.check('#swd-prin'); await p.waitForTimeout(100);
      const g = await p.evaluate(() => window.__sgSwellDirState.geom), row = await tableRow(p, ZR2[1]);
      ok('T26b real cell 21 Oct 14:40 UTC, 0.0525 Hz: r2 = 0 → principal ring withheld, mean and spread kept', D.r2[ZR2[0]][ZR2[1]] === 0 && !g.bands[ZR2[1]].prin && g.bands[ZR2[1]].mean && g.bands[ZR2[1]].segs.length > 0, g.bands[ZR2[1]]);
      ok('T26c its table row reads "principal direction undefined (r2 = 0)" and keeps the printed alpha2', /principal direction undefined \(r2 = 0\)/.test(row) && row.includes(String(D.a2[ZR2[0]][ZR2[1]])), row);
      ok('T26d normal alpha2 elsewhere in that record still draws rings', g.bands.filter((x, k) => k !== ZR2[1] && x.prin).length === g.bands.filter((x, k) => k !== ZR2[1] && D.a2[ZR2[0]][k] !== null && D.r2[ZR2[0]][k] !== 0).length);
      await ctx.close(); }
    { const PK = SW.s.findIndex(r => r && r.indexOf(Math.max(...r)) > 3), i = PK, buf = modAsset(A => { A.r1[i][0] = 0; A.r2[i][0] = 0; A.r1[i][1] = 0; A.r2[i][1] = 100; A.a2[i][1] = 45; A.r1[i][2] = null; A.r2[i][3] = 0; });
      const { p, ctx } = await page(b, { dir: buf }); await openBoth(p); await selectSlot(p, i); await p.waitForTimeout(100); await p.check('#swd-prin'); await p.waitForTimeout(100);
      const g = await p.evaluate(() => window.__sgSwellDirState.geom), rows = await Promise.all([0, 1, 2, 3].map(k => tableRow(p, k)));
      const reads = []; await p.focus('#swd-svg'); await p.keyboard.press('Home'); for (let k = 0; k < 3; k++) { reads.push(await p.evaluate(() => document.getElementById('swd-read').textContent)); await p.keyboard.press('ArrowRight'); }
      ok('T7a r1 = 0: no mean mark, no spread; table "mean undefined (r1 = 0)"', !g.bands[0].mean && g.bands[0].segs.length === 0 && /mean undefined \(r1 = 0\)/.test(rows[0]), [g.bands[0], rows[0]]);
      ok('T7b missing r1: mean drawn, spread withheld; readout "spread not available"', g.bands[2].mean && g.bands[2].segs.length === 0 && /spread not available/.test(reads[2]), [g.bands[2], reads[2]]);
      ok('T25b constructed "uniform" (r1 = 0, r2 = 0) and "equal opposing" (r1 = 0, r2 = 1.00) cells: both mean undefined, same spread treatment', !g.bands[0].mean && !g.bands[1].mean && g.bands[0].segs.length === 0 && g.bands[1].segs.length === 0);
      ok('T25c neither cell\'s readout nor table row makes any distribution-shape claim', [rows[0], rows[1], reads[0], reads[1]].every(t => !SHAPE.test(t)), [rows[0], rows[1]]);
      ok('T26e constructed zero-r2 counterpart (band 4): ring withheld, mean kept', !g.bands[3].prin && g.bands[3].mean && /principal direction undefined/.test(rows[3]));
      ok('T26f the "opposing" cell (r2 = 1.00) still draws its principal ring', g.bands[1].prin);
      await ctx.close(); }

    // ---- T8 dimming states (constructed §3 densities)
    { const i = SW.s.findIndex(r => r), sw = JSON.parse(SRAW); const row = sw.s[i].map(() => 1); row[0] = 100; row[1] = 0.99; row[2] = 1.01; row[3] = 0; sw.s[i] = row; const z = sw.s.findIndex((r, k) => r && k > i + 2); sw.s[z] = sw.s[z].map(() => 0);
      const sbuf = Buffer.from(JSON.stringify(sw)); const { p, ctx, log } = await page(b, { swell: sbuf }); await openBoth(p); await selectSlot(p, i); await p.waitForTimeout(100);
      const g = await p.evaluate(() => window.__sgSwellDirState.geom), rows = await Promise.all([1, 2, 3].map(k => tableRow(p, k)));
      ok('T8a 0.99 % of peak dims, 1.01 % does not, reported 0.00 is its own state', g.bands[1].st === 'dim' && g.bands[2].st === 'ok' && g.bands[3].st === 'z', g.bands.slice(0, 4).map(x => x.st));
      ok('T8b table text for each state', /below 1 % of peak density/.test(rows[0]) && !/below/.test(rows[1]) && /density reported 0\.00/.test(rows[2]), rows);
      await selectSlot(p, z); await p.waitForTimeout(100);
      const g2 = await p.evaluate(() => window.__sgSwellDirState.geom), txt = await p.evaluate(() => document.getElementById('swd-view').textContent);
      ok('T8c an all-0.00 record: no dimming, "no positive density in this record", no NaN or Infinity', g2.bands.every(x => x.st === 'zpk') && /no positive density in this record/.test(txt) && !/NaN|Infinity/.test(txt));
      ok('T8d no page errors', log.errs.length === 0, log.errs); await ctx.close(); }

    // ---- T10b, T11, T12, T13: lifecycle
    { const { p, ctx } = await page(b); await openBoth(p);   // parent failure retires a ready child
      await p.evaluate(() => { document.getElementById('sw-cursor').remove(); }); await selectSlot(p, 20); await p.waitForTimeout(200);
      ok('T10b §3 failure retires a ready child and clears it', await p.evaluate(() => window.__signals.state === 'failed' && window.__sgSwellDirState.state === 'idle' && document.getElementById('swd-view').hidden && document.getElementById('swd-open').disabled));
      await ctx.close(); }
    for (const [name, o, re] of [['404', { dirHttp: 404 }, /HTTP 404/], ['truncated body', { truncate: true }, /fingerprint/], ['wrong hash', { tamper: true }, /fingerprint/],
      ['parse error (pinned bad JSON)', { dir: Buffer.from(DRAW.toString().slice(0, -1) + '!') }, /JSON|Unexpected|token/i], ['deadline', { dirDelay: 16000 }, /15 seconds/],
      ['late synchronous draw', { mod: s => s.replace("S.draws++;", "S.draws++; { const t = performance.now() + 16000; while (performance.now() < t) {} }") }, /15 seconds/]]) {
      const { p, ctx, log } = await page(b, o); await openBoth(p); if (await childState(p) === 'loading') await childSettled(p);
      const r = await p.evaluate(() => ({ st: window.__sgSwellDirState.state, why: window.__sgSwellDirState.why, hidden: document.getElementById('swd-view').hidden, parent: window.__signals.state, pv: !document.getElementById('sw-view').hidden, btn: document.getElementById('swd-open').textContent }));
      ok(`T11 ${name}: child failed with its reason, nothing shown, §3 untouched, Try again offered`, r.st === 'failed' && re.test(r.why) && r.hidden && r.parent === 'ready' && r.pv && r.btn === 'Try again', r);
      if (name === '404') { await p.route(/DIR-R1\.json/, rr => rr.fulfill({ contentType: 'application/json', body: DRAW })); await p.unroute(/ndbc41025-2026-10-18_24-DIR-R1\.json/).catch(() => 0);
        await p.route(/ndbc41025-2026-10-18_24-DIR-R1\.json/, rr => rr.fulfill({ contentType: 'application/json', body: DRAW })); await p.click('#swd-open'); await childSettled(p);
        ok('T11b Try again works after a failure', await childState(p) === 'ready'); }
      await ctx.close(); }
    { const { p, ctx, log } = await page(b, { holdDir: true }); await p.click('#sw-open'); await parentReady(p); await p.click('#swd-open');
      await p.waitForFunction(() => window.__sgSwellDirState && window.__sgSwellDirState.state === 'loading');
      // T13: selection and axis change while loading → the commit uses the current ones
      await selectSlot(p, 200); await p.click('input[name="sw-axis"][value="T"]'); await p.waitForTimeout(100);
      await log.held[0].fulfill({ contentType: 'application/json', body: DRAW }); await childSettled(p);
      const r = await p.evaluate(() => ({ st: window.__sgSwellDirState.state, per: window.__sgSwellDirState.geom && window.__sgSwellDirState.geom.per, t: document.getElementById('swd-t').textContent }));
      ok('T13 a selection and axis change during loading → the panel shows the current selection and axis at commit', r.st === 'ready' && r.per && r.t.includes(new Date(Date.parse(SW.slot0) + 200 * 1800000).toISOString().slice(0, 16).replace('T', ' ')), r);
      const tt = await p.evaluate(() => window.__titles), want = new Date(Date.parse(SW.slot0) + 200 * 1800000).toISOString().slice(0, 16).replace('T', ' ');
      ok('T13b every title ever drawn, including the first at commit, is for the current selection and axis (no stale first draw)', tt.length > 0 && tt.every(x => x.includes(want) && /by period/.test(x)), tt);
      await ctx.close(); }
    { const { p, ctx, log } = await page(b, { holdDir: true }); await p.click('#sw-open'); await parentReady(p); await p.click('#swd-open');
      await p.waitForFunction(() => window.__sgSwellDirState && window.__sgSwellDirState.state === 'loading');
      await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
      const a = await p.evaluate(() => ({ st: window.__sgSwellDirState.state, dis: document.getElementById('swd-open').disabled, s: document.getElementById('swd-status').textContent }));
      await log.held[0].fulfill({ contentType: 'application/json', body: DRAW }).catch(() => 0); await p.waitForTimeout(300);
      const c = await p.evaluate(() => ({ st: window.__sgSwellDirState.state, hidden: document.getElementById('swd-view').hidden }));
      ok('T12a pagehide while the child loads → idle with a working button; the late response draws nothing', a.st === 'idle' && !a.dis && /left the page/.test(a.s) && c.st === 'idle' && c.hidden, [a, c]);
      ok('T22b §3 ready + child loading → pagehide → §3 still ready', await p.evaluate(() => window.__signals.state === 'ready'));
      await p.click('#swd-open'); await childSettled(p); ok('T22c the child retry then succeeds', await childState(p) === 'ready'); await ctx.close(); }

    { // T12c: the response has arrived and is being checked when the page is left: the late check result must not draw
      const { p, ctx, log } = await page(b); await p.click('#sw-open'); await parentReady(p); await p.evaluate(() => { window.__slowDigest = 1500; window.__digests = 0; });
      await p.click('#swd-open'); await p.waitForFunction(() => window.__sgSwellDirState && window.__sgSwellDirState.state === 'loading');
      await p.waitForFunction(() => performance.getEntriesByType('resource').some(e => /DIR-R1\.json/.test(e.name)), null, { timeout: 10000 }); await p.waitForTimeout(200);
      await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))); await p.waitForTimeout(2000);
      const r = await p.evaluate(() => ({ st: window.__sgSwellDirState.state, hidden: document.getElementById('swd-view').hidden, n: (window.__titles || []).length }));
      ok('T12c leaving while the received file is being checked: the late check draws nothing and does not commit', r.st === 'idle' && r.hidden && r.n === 0, r); await ctx.close(); }
    { // T12d: the 15 s deadline expires while the received file is still being checked; the late check must not revive the panel
      const { p, ctx } = await page(b); await p.click('#sw-open'); await parentReady(p); await p.evaluate(() => { window.__slowDigest = 17000; });
      await p.click('#swd-open'); await p.waitForFunction(() => window.__sgSwellDirState && window.__sgSwellDirState.state === 'failed', null, { timeout: 30000 });
      await p.waitForFunction(() => (window.__digests || 0) >= 1, null, { timeout: 30000 }); await p.waitForTimeout(500);
      const r = await p.evaluate(() => ({ st: window.__sgSwellDirState.state, why: window.__sgSwellDirState.why, hidden: document.getElementById('swd-view').hidden, n: window.__titles.length }));
      ok('T12d deadline during the check: failed (15 seconds); the late check result draws nothing and does not commit', r.st === 'failed' && /15 seconds/.test(r.why) && r.hidden && r.n === 0, r); await ctx.close(); }
    { // T15g: a drawing error on a later redraw (from a §3 selection notice) fails the child cleanly and leaves §3 ready
      const { p, ctx, log } = await page(b); await openBoth(p);
      await p.evaluate(() => { const q = Element.prototype.querySelectorAll; Element.prototype.querySelectorAll = function (s) { if (this.id === 'swd-view' && window.__breakDraw) throw new Error('draw fault'); return q.call(this, s); }; window.__breakDraw = true; });
      await selectSlot(p, 50); await p.waitForTimeout(200);
      const r = await p.evaluate(() => ({ st: window.__sgSwellDirState.state, why: window.__sgSwellDirState.why, v: document.getElementById('swd-view').hidden, ps: window.__signals.state }));
      ok('T15g a redraw error moves the child to failed ("a drawing step failed"), hides its panel, §3 stays ready', r.st === 'failed' && /drawing step failed/.test(r.why) && r.v && r.ps === 'ready', r); await ctx.close(); }

    { // T27 (R1): units in the About note — angles in degrees, r1/r2 dimensionless; T29 (R3) table fields
      const { p, ctx } = await page(b); await openBoth(p);
      const li = await p.evaluate(() => document.querySelector('#swd-view .sg-about li').textContent);
      const sents = li.split(/(?<=\.)\s+/), deg = sents.filter(x => /degrees from true North/.test(x)), dl = sents.filter(x => /dimensionless/.test(x));
      ok('T27 the angles sentence has the degree convention and no r1/r2; r1 and r2 are called dimensionless (0 to 1), printed in hundredths, scaled by 0.01', deg.length === 1 && /alpha1/.test(deg[0]) && /alpha2/.test(deg[0]) && !/\br[12]\b/.test(deg[0]) && dl.length === 1 && /r1 and r2/.test(dl[0]) && /0 to 1/.test(dl[0]) && /hundredths/.test(li) && /0\.01/.test(li), sents);
      const i = await p.evaluate(() => window.__swellBridge.snapshot().sel), dd = SW.s[i], mx = Math.max(...dd);
      const th = await p.evaluate(() => [...document.querySelectorAll('#swd-table thead th')].map(x => x.textContent));
      const cells = await p.evaluate(() => [...document.querySelectorAll('#swd-table tbody tr')].map(r => [...r.cells].map(c => c.textContent)));
      const wi = th.findIndex(x => /Band width \(Hz\)/.test(x)), ri = th.findIndex(x => /Relative density \(% of this record’s peak\)/.test(x));
      ok('T29a the table has band width (Hz) and relative density (% of the record’s peak) columns', wi > 0 && ri > 0, th);
      ok('T29b every row: width = NDBC band width, relative density = density / record peak × 100 (1 dp), independently recomputed', cells.length === 46 && cells.every((r, j) => r[wi] === SW.bw[j].toFixed(3) && r[ri] === (dd[j] / mx * 100).toFixed(1)), cells.slice(0, 2));
      await ctx.close(); }
    { // T29c: zero-peak record → relative density "—"; reported 0.00 → "0.0"
      const i = SW.s.findIndex(r => r), sw = JSON.parse(SRAW); sw.s[i] = sw.s[i].map(() => 0); const k = SW.s.findIndex((r, n) => r && n > i + 1); sw.s[k] = sw.s[k].slice(); sw.s[k][5] = 0;
      const { p, ctx } = await page(b, { swell: Buffer.from(JSON.stringify(sw)) }); await openBoth(p); await selectSlot(p, i); await p.waitForTimeout(100);
      const th = await p.evaluate(() => [...document.querySelectorAll('#swd-table thead th')].map(x => x.textContent)), ri = th.findIndex(x => /Relative density/.test(x));
      const z = await p.evaluate(ri => [...document.querySelectorAll('#swd-table tbody tr')].map(r => r.cells[ri] && r.cells[ri].textContent), ri);
      await selectSlot(p, k); await p.waitForTimeout(100);
      const z2 = await p.evaluate(ri => { const c = document.querySelectorAll('#swd-table tbody tr')[5].cells[ri]; return c ? c.textContent : null; }, ri);
      ok('T29c a record with no positive density shows "—" for relative density in every row; a reported 0.00 band shows 0.0', ri > 0 && z.every(x => x === '—') && z2 === '0.0', [z.slice(0, 3), z2]);
      await ctx.close(); }
    for (const w of [390, 320]) { // T29d: the expanded table is reachable column by column inside a bounded region; the page does not widen
      const { p, ctx } = await page(b, { w }); await p.click('#sw-open'); await parentReady(p);
      const before = await p.evaluate(() => document.documentElement.scrollWidth);
      await p.click('#swd-open'); await childSettled(p); await p.evaluate(() => document.querySelectorAll('#swd-view details').forEach(d => { d.open = true; })); await p.waitForTimeout(300);
      const r = await p.evaluate(() => { const tw = document.getElementById('swd-tw'), v = document.getElementById('swd-view'); if (!tw) return { none: true };
        tw.scrollLeft = tw.scrollWidth; const last = tw.querySelector('thead th:last-child').getBoundingClientRect(), box = tw.getBoundingClientRect();
        return { page: document.documentElement.scrollWidth, inner: innerWidth, vw: v.getBoundingClientRect().right, scrolls: tw.scrollWidth > tw.clientWidth, lastIn: last.right <= box.right + 1 && last.left >= box.left - 1, focusable: tw.tabIndex === 0, label: tw.getAttribute('aria-label') }; });
      ok(`T29d ${w} px: page no wider than before opening the panel (${before}), panel inside the viewport, table scrolls in its own region and its last column can be reached, region is keyboard-focusable and labelled`, !r.none && r.page <= before && r.vw <= r.inner + 1 && r.scrolls && r.lastIn && r.focusable && /table/i.test(r.label || ''), [before, r]);
      if (w === 390) { await p.evaluate(() => document.querySelector('#swd-view').scrollIntoView({ block: 'start' })); await p.evaluate(() => scrollBy(0, -80)); await p.waitForTimeout(200);
        await p.screenshot({ path: path.join(ROOT, 'reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/c4-r1-390.png') }).catch(() => 0); }
      await ctx.close(); }
    { // T28 (R2): the principal checkbox keeps keyboard focus through its own toggle, a §3 axis change, a §3 selection and a resize
      const { p, ctx } = await page(b); await openBoth(p);
      await p.focus('#swd-prin'); await p.keyboard.press('Space'); await p.waitForTimeout(150);
      const a = await p.evaluate(() => ({ id: document.activeElement.id, on: document.getElementById('swd-prin').checked, rings: window.__sgSwellDirState.geom.bands.some(x => x.prin) }));
      ok('T28a Space on the principal checkbox: checked, rings drawn, focus stays on the checkbox', a.id === 'swd-prin' && a.on && a.rings, a);
      await p.keyboard.press('Tab'); const t1 = await p.evaluate(() => document.activeElement.id);
      ok('T28b Tab from the checkbox moves to the direction chart', t1 === 'swd-svg', t1);
      await p.focus('#swd-prin');
      await p.evaluate(() => { const r = document.querySelector('input[name="sw-axis"][value="T"]'); r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }); await p.waitForTimeout(150);
      const b1 = await p.evaluate(() => [document.activeElement.id, window.__sgSwellDirState.geom.per]);
      await p.evaluate(() => { const sl = document.getElementById('sw-slider'), f = sl.focus; sl.focus = () => {}; const bb = sl.getBoundingClientRect(); sl.dispatchEvent(new PointerEvent('pointerdown', { clientX: bb.left + 100.5 * bb.width / 336, bubbles: true })); sl.focus = f; }); await p.waitForTimeout(150);
      const b2 = await p.evaluate(() => [document.activeElement.id, window.__swellBridge.snapshot().sel]);
      await p.setViewportSize({ width: 900, height: 900 }); await p.waitForTimeout(400);
      const b3 = await p.evaluate(() => [document.activeElement.id, window.__sgSwellDirState.state]);
      ok('T28c with the checkbox focused, a §3 axis change, a §3 selection and a resize each redraw and leave focus on the checkbox', b1[0] === 'swd-prin' && b1[1] && b2[0] === 'swd-prin' && b2[1] === 100 && b3[0] === 'swd-prin' && b3[1] === 'ready', [b1, b2, b3]);
      await ctx.close(); }

    // ---- T21 parent recovery; T22a ready restore
    { const { p, ctx, log } = await page(b, { holdSwell: true }); const L0 = await p.evaluate(() => document.getElementById('sw-open').textContent);
      await p.click('#sw-open'); await p.waitForFunction(() => window.__signals.state === 'loading');
      const g0 = await p.evaluate(() => window.__swellBridge.snapshot().generation);
      await p.evaluate(() => { dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })); dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })); });
      const a = await p.evaluate(() => ({ st: window.__signals.state, dis: document.getElementById('sw-open').disabled, hid: document.getElementById('sw-open').hidden, lab: document.getElementById('sw-open').textContent, s: document.getElementById('sw-status').textContent, v: document.getElementById('sw-view').hidden, g: window.__swellBridge.snapshot().generation, cb: document.getElementById('swd-open').disabled }));
      ok('T21a §3 loading → pagehide → restore: idle, button enabled with its label, truthful status, no partial view, child disabled', a.st === 'idle' && !a.dis && !a.hid && a.lab === L0 && /Loading stopped when you left the page/.test(a.s) && a.v && a.cb && a.g > g0, a);
      await p.click('#sw-open'); await parentReady(p); const g1 = await p.evaluate(() => window.__swellBridge.snapshot().generation);
      await p.click('#swd-open'); await childSettled(p);
      ok('T21b §3 retry succeeds, then the child loads', await p.evaluate(() => window.__signals.state === 'ready') && await childState(p) === 'ready');
      await log.held[0].fulfill({ contentType: 'application/json', body: SRAW }).catch(() => 0); await p.waitForTimeout(300);
      await p.evaluate(() => { for (const f of window.__timers.slice(0, 1)) try { f(); } catch (e) { /* ignore */ } });   // the retired load's 20 s deadline fires now
      await p.waitForTimeout(100);
      const z = await p.evaluate(() => ({ st: window.__signals.state, g: window.__swellBridge.snapshot().generation, c: window.__sgSwellDirState.state, v: document.getElementById('sw-view').hidden, s: document.getElementById('sw-status').textContent }));
      ok('T21c the old load\'s late body and its deadline timer change neither §3 nor the child', z.st === 'ready' && z.g === g1 && z.c === 'ready' && !z.v && /^Loaded/.test(z.s), z);
      // T22a ready/ready restore
      const g2 = await p.evaluate(() => [window.__swellBridge.snapshot().generation, window.__sgSwellDirState.gen]);
      await p.evaluate(() => { dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })); dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })); }); await p.waitForTimeout(100);
      const g3 = await p.evaluate(() => [window.__swellBridge.snapshot().generation, window.__sgSwellDirState.gen, window.__signals.state, window.__sgSwellDirState.state]);
      ok('T22a §3 ready + child ready → pagehide → restore: both still ready, same generations', g3[2] === 'ready' && g3[3] === 'ready' && g3[0] === g2[0] && g3[1] === g2[1], [g2, g3]);
      ok('T21d no page errors', log.errs.length === 0, log.errs); await ctx.close(); }

    // ---- eager-load guard and stale new generation
    { const { p, ctx, log } = await page(b); await p.waitForTimeout(500);
      ok('T16c nothing for the directions is fetched before the button is pressed', log.mod === 0 && log.dir === 0, log); await ctx.close(); }
    { const { p, ctx, log } = await page(b, { holdDir: true }); await p.click('#sw-open'); await parentReady(p); await p.click('#swd-open');
      await p.waitForFunction(() => window.__sgSwellDirState && window.__sgSwellDirState.state === 'loading');
      await p.evaluate(() => { document.getElementById('sw-cursor').remove(); }); await selectSlot(p, 30); await p.waitForTimeout(200);   // §3 fails → new generation
      await log.held[0].fulfill({ contentType: 'application/json', body: DRAW }).catch(() => 0); await p.waitForTimeout(300);
      ok('T12b a slow child response after §3 moved to a new generation draws nothing', await p.evaluate(() => window.__sgSwellDirState.state === 'idle' && document.getElementById('swd-view').hidden));
      await ctx.close(); }
  } finally { await b.close(); }
  console.log(`signals-swelldir-ui: ${pass} passed, ${fail} failed${BREAK ? ' (BREAK ' + BREAK + ')' : ''}`); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e); process.exit(1); });
