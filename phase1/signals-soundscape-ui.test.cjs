/* Signals §4 C8 (whole-day NOAA levels) — signals-c8-ui branch preview, 10 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-soundscape-ui.test.cjs [base-url]
 *   (static server on the repo, default 127.0.0.1:8899; external hosts blocked; Chromium, autoplay allowed for the stop test)
 * Contract: docs/concepts/SIGNALS-C8-SOUNDSCAPE-CONTEXT-ASSESSMENT.md rev 2 §5, §6, §9 (Chad's agreed D1–D11) and GPT's rev 2 recheck.
 * Expectations are recomputed here from the committed grid, JSON and module data; colours from section 4's own ramp in signals-sound.js.
 * BREAK=<name> edits the served module (integrity restamped) or, for HTML_BREAKS, the served page; the edit must apply (else exit 2)
 * and the suite must fail. CAP_HTML overrides the static growth cap (default D9: 4,000 B) for measurement only.
 * Leaving and hiding are synthetic (pagehide, hashchange, a document.hidden override), not real bfcache or tab switching. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'), cp = require('child_process'), vm = require('vm'), http = require('http');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const DIR = 'assets/signals/soundscape/';
const JS = fs.readFileSync(path.join(ROOT, 'signals-soundscape.js'), 'utf8'), HTML = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const META = JSON.parse(JS.split('const META = ')[1].split(';\n')[0]);
const GRID = fs.readFileSync(path.join(ROOT, DIR + META.bin[0])), JRAW = fs.readFileSync(path.join(ROOT, DIR + META.json[0])), J = JSON.parse(JRAW);
const BASE_REF = 'be0638800311fbf7b2ae6178c4caf2913a0878f4';   // frozen HTML comparison base (assessment rev 2 D9)
const BASE_HTML = cp.execSync(`git show ${BASE_REF}:signals.html`, { cwd: ROOT });
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
// module: current limit 16,000 B accepted by Chad on 14 Dec 2026 for the reviewed Unified Workspace Stage 2.a adapter (GPT's scoped Option B);
// the released C8 limit was 15,000 B, its receipts unchanged. firstUse stays 265,000 B (Chad, 14 Dec). Every other limit is unchanged.
const CAP = { module: 16000, grid: 230400, json: 19000, firstUse: 265000, html: +(process.env.CAP_HTML || 4600) };   // D9; static growth 4,600 B against be06388 by Chad's decision, 10 Dec 2026 (was 4,000 B)
const LOADER_AT = "<script>(()=>{const $=i=>document.getElementById(i),v1=$('sd-v1')";
const BREAKS = {
  'no-hash': [["if (b.byteLength !== pin[1] || await hex(b) !== pin[2])", "if (false)"]],
  'no-schema': [["const G = new Uint8Array(gb); check(G, J);", "const G = new Uint8Array(gb);"]],
  'invalid-code-accepted': [["if (c > 161 && c !== 255) bad('invalid code ' + c);", ""]],
  'codec-shift': [["40 + 0.5 * (c - 1)", "40 + 0.5 * c"]],
  'last-not-loudest': [["if (k > best) { best = k; code = v; }", "{ best = k; code = v; }"]],
  'partly-as-checked': [["const chk = ck === 2 ?", "const chk = ck >= 1 ?"]],
  'readout-no-rounding': [[", rounded to 0.5 dB; ±0.25 dB from rounding, separate from measurement and calibration uncertainty)", ")"]],
  'clip-marker-off': [["cm.style.left = (CLIP / NM * g.cw) + 'px'", "cm.style.left = ((CLIP - 30) / NM * g.cw) + 'px'"]],
  'stale-reveal': [["const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;", "const alive = () => true;"], ["function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }", "function retire() { if (S.ctl) { S.ctl = null; } }"]],
  'no-prereveal-check': [["    if (left() < 0) throw E(LATE, 'timeout');\n", "\n"]],
  'unguarded-user-redraw': [["const guard = f => ev => { if (S.state !== 'ready') return; try { f(ev); } catch (e) { fail(S.gen, 'a drawing step failed', 'draw'); } };", "const guard = f => f;"]],
  'step-past-edge': [["S.m = Math.max(0, Math.min(NM - 1, m)); S.r = Math.max(0, Math.min(R - 1, r));", "S.m = m; S.r = r;"]],
  'no-hidden-stop': [["if (document.hidden && S.state === 'loading') close(", "if (false) close("]],
  'redraw-while-hidden': [["if (document.hidden) { S.dirty = true; return; } ", ""]],
  'retry-after-integrity': [["const again = kind !== 'integrity' && kind !== 'schema';", "const again = true;"]],
  'smoothing-on': [["ctx.imageSmoothingEnabled = false;", "ctx.imageSmoothingEnabled = true; ctx.filter = 'blur(1px)';"], ["ctx.putImageData(img, 0, 0);", "ctx.putImageData(img, 0, 0); ctx.drawImage(c, 0, 0);"]],
  'budget-over': [["(() => {\n'use strict';", "(() => {\n'use strict';\n/*" + 'x'.repeat(300) + "*/"]],
};
const HTML_BREAKS = {   // [pattern, replacement, inLoader]
  'eager-load': [["addEventListener('pagehide',()=>stop('Stopped: you left the page.'))})();</script>\n<script>(()=>{const b=document.getElementById('sm-open')", "addEventListener('pagehide',()=>stop('Stopped: you left the page.'));go()})();</script>\n<script>(()=>{const b=document.getElementById('sm-open')", false]],
  'switch-keeps-loading': [["go()}else stop('Stopped: you switched view.')", "go()}", true]],
  'rec-display-none': [["D.classList.toggle('sdd-off',y);D.inert=y;", "D.hidden=y;", true]],
  'no-stop-recording': [["if(a&&!a.paused){if(b&&!b.disabled)b.click();else a.pause()}", "", true]],
  'hear-plays': [["v1.addEventListener('click',()=>{if(Y.hidden)return;pick(false)})", "v1.addEventListener('click',()=>{if(Y.hidden)return;pick(false);const p=$('sd-play');if(p)p.click()})", true]],
  'no-leave-stop': [["addEventListener('hashchange',()=>{if(location.hash!=='#sound')stop('Stopped: you left this section.')});", "", true]],
  'caption-not-recording-removed': [[": processed, not the recording, not live.", ".", false]],
  'cal-limit-removed': [["Checked against the recording only for 10–435 Hz (within 0.18 dB); rows mixing both are partly checked. ", "", false]],
};
if (BREAK && !BREAKS[BREAK] && !HTML_BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let jsServed = JS, htmlServed = HTML;
const apply = (src, edits) => { for (const [a, z] of edits) { const i = src.lastIndexOf(a); if (i < 0) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); }
  src = src.slice(0, i) + z + src.slice(i + a.length); } return src; };
const applyHtml = (src, edits) => { for (const [a, z, inLoader] of edits) {
    const from = inLoader ? src.indexOf(LOADER_AT) : 0, to = inLoader ? src.indexOf('</script>', from) : src.length, i = src.indexOf(a, from);
    if (from < 0 || i < 0 || i > to || (!inLoader && src.indexOf(a, i + 1) >= 0)) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); }
    src = src.slice(0, i) + z + src.slice(i + a.length); } return src; };
if (BREAK && HTML_BREAKS[BREAK]) { htmlServed = applyHtml(htmlServed, HTML_BREAKS[BREAK]); console.log(`BREAK applied to the page: ${BREAK}`); }
else if (BREAK) { jsServed = apply(jsServed, BREAKS[BREAK]); console.log(`BREAK applied: ${BREAK}`); }
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };

// ---------- independent expectations
const NM = 1440, R = 160, CLIP = 726, TOP = 10 ** 3.301, U = 'dB re 1 µPa²/Hz';
const SND = fs.readFileSync(path.join(ROOT, 'signals-sound.js'), 'utf8');
const RAMP = JSON.parse(SND.match(/const RAMP = (\[[^\]]+\]);/)[1].replace(/'/g, '"'));
const level = c => c >= 1 && c <= 161 ? 40 + 0.5 * (c - 1) : null;
const rgb = c => { if (c === 0) return [42, 47, 56]; if (c === 255) return [255, 255, 255];
  const t = (level(c) - 40) / 80, x = t * (RAMP.length - 1), i = Math.min(RAMP.length - 2, Math.floor(x)), f = x - i;
  const k = o => Math.round(parseInt(RAMP[i].substr(o, 2), 16) + (parseInt(RAMP[i + 1].substr(o, 2), 16) - parseInt(RAMP[i].substr(o, 2), 16)) * f); return [k(1), k(3), k(5)]; };
const CHK = META.chk.split(',').flatMap(x => { const [v, n] = x.split('*'); return Array(+(n || 1)).fill(+v); });
const SHORT = new Map(META.short.map(([m, v, t]) => [m, [v, t]]));
const edge = r => 10 * (TOP / 10) ** (r / R), fq = f => f < 100 ? f.toFixed(1) : String(Math.round(f));
const hhmm = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
const expRead = (m, r, G = GRID) => { const c = G[m * R + r], n = META.nb.charCodeAt(r) - 48, sh = SHORT.get(m), avg = `Mother Earth’s average of ${n} NOAA band${n > 1 ? 's' : ''}`;
  const val = c === 0 ? `below 40 ${U} (${avg})` : c === 255 ? `above 120 ${U} (${avg})` : `${level(c).toFixed(1)} ${U} (${avg}, rounded to 0.5 dB; ±0.25 dB from rounding, separate from measurement and calibration uncertainty)`;
  const chk = CHK[r] === 2 ? 'within 10–435 Hz, where the recording was checked' : CHK[r] === 1 ? 'partly checked: this row mixes bands inside and above 10–435 Hz' : 'above 435 Hz: not checked against the recording';
  return `${hhmm(m)} UTC (nominal${sh && sh[1] ? '; NOAA prints ' + sh[1] : ''})${m === CLIP ? ', the recording’s minute' : ''} · row ${fq(edge(r))}–${fq(edge(r + 1))} Hz: ${val} · ${chk} · unlabelled NOAA per-minute column: ${sh ? sh[0] : 60}`; };
const expPixels = (g, G = GRID) => { const out = Buffer.alloc(g.px * g.h * 4); const rank = c => c === 255 ? 162 : c;
  for (let x = 0; x < g.px; x++) { const m0 = Math.floor(x * NM / g.px), m1 = Math.max(m0, Math.floor((x + 1) * NM / g.px) - 1);
    for (let r = 0; r < R; r++) { let best = -1, code = 0; for (let m = m0; m <= m1; m++) { const v = G[m * R + r]; if (rank(v) > best) { best = rank(v); code = v; } }
      const col = rgb(code); for (let y = (R - 1 - r) * g.rh; y < (R - r) * g.rh; y++) { const j = 4 * (y * g.px + x); out[j] = col[0]; out[j + 1] = col[1]; out[j + 2] = col[2]; out[j + 3] = 255; } }
    let sh = false; for (let m = m0; m <= m1; m++) if (SHORT.has(m)) sh = true;
    for (let y = R * g.rh; y < g.h; y++) { const j = 4 * (y * g.px + x), v = sh && y > R * g.rh + g.dpr ? 230 : 5; out[j] = out[j + 1] = out[j + 2] = v; out[j + 3] = 255; } }
  return out; };

// ---------- static checks
ok('0a module pins equal the committed grid and JSON', META.bin[1] === GRID.length && META.bin[2] === sha256(GRID) && META.json[1] === JRAW.length && META.json[2] === sha256(JRAW));
ok('0b loader integrity matches the module', HTML.includes(sri(JS)));
ok('0c grid within its cap (230,400 B exact)', GRID.length === CAP.grid, GRID.length);
ok('0d comparison JSON within its cap (19,000 B)', JRAW.length <= CAP.json, JRAW.length);
ok('0e served module within its cap (16,000 B; current limit, Chad 14 Dec 2026, Unified Workspace Stage 2.a; released limit 15,000 B)', Buffer.byteLength(jsServed) <= CAP.module, Buffer.byteLength(jsServed));
const growth = Buffer.byteLength(HTML) - BASE_HTML.length; console.log('measured: signals.html growth over the frozen base', growth, 'B; module', Buffer.byteLength(JS), 'grid', GRID.length, 'json', JRAW.length);
// 0f is a historical gate (11 Dec 2026, C13): measured on its reviewed pair bba73d2 / be06388 from Git objects in phase1/signals/historical-gates.cjs
// (same ≤ 4,600 B test; HIST_FAULT controls; missing history fails). The growth printed above is this tree against the old base, for information.
for (const r of require('./signals/historical-gates.cjs').run('soundscape')) ok(r.name, r.pass, r.info);
{ const bs = BASE_HTML.toString(), loaders = bs.match(/<script>\(\(\)=>\{.*?<\/script>/gs) || [];
  // 0g is a historical gate (13 Dec 2026, C7 preview): measured on the reviewed pair bba73d2 / be06388 in phase1/signals/historical-gates.cjs and
  // reported above with 0f (same "at least 14 loaders, each byte-identical" test). Measured on this tree it failed by construction once C7 restamped §1's loader.
  void loaders;
  const blk = (a, z) => { const i = bs.indexOf(a); return bs.slice(i, bs.indexOf(z, i) + z.length); };
  ok('0h the released §4 load block is byte-identical to the frozen base', HTML.includes(blk('<div class="sg-load" id="sd-load">', '</div>'))); }
// 0i was one compound guard: the released §4 module AND its assets byte-identical to the frozen base. Unified Workspace Stage 2.a changes the
// module on purpose (reviewed by GPT, 85d2631f; Chad's go 14 Dec 2026), so only that portion moves to reviewed-file confinement (GPT's narrow
// disposition). The asset portion stays byte-identity against the original frozen base, and the original compound premise stays measured,
// unchanged, on its own reviewed C8 pair (candidate bba73d2, base be06388) from Git objects.
ok('0i-a released §4 FLAC, PNG and SOURCE byte-identical to the frozen base', cp.execSync(`git diff --quiet ${BASE_REF} -- assets/signals/sound/ ; echo $?`, { cwd: ROOT }).toString().trim() === '0');
{ const L = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'phase1/uw/approved-files.json'), 'utf8')); } catch (e) { return null; } })();
  const a = L && L.version === 2 && L.files && L.files['signals-sound.js'], h = b => require('crypto').createHash('sha256').update(b).digest('hex');
  const frozen = cp.execSync(`git cat-file blob ${BASE_REF}:signals-sound.js`, { cwd: ROOT, maxBuffer: 1 << 26 }), cur = fs.readFileSync(path.join(ROOT, 'signals-sound.js'));
  ok('0i-b §4 module: reviewed change only (the reviewed diff starts from the frozen base and the served bytes are the reviewed bytes)',
    !!a && a.base.sha256 === h(frozen) && a.reviewed.sha256 === h(cur), a ? { frozen: h(frozen).slice(0, 12), ledgerBase: a.base.sha256.slice(0, 12), served: h(cur).slice(0, 12), reviewed: a.reviewed.sha256.slice(0, 12) } : 'no v2 ledger'); }
ok('0i-h historical: released §4 module, FLAC, PNG and SOURCE unchanged by C8 (pair bba73d2 / be06388, Git objects)',
  cp.execSync(`git cat-file -e bba73d2^{commit} && git cat-file -e ${BASE_REF}^{commit} && git diff --quiet ${BASE_REF} bba73d2 -- signals-sound.js assets/signals/sound/ ; echo $?`, { cwd: ROOT }).toString().trim().endsWith('0'));
{ // the module's own schema check, run in isolation for every byte value: exactly 162–254 must be rejected
  const src = JS.slice(JS.indexOf('function check(G, J)'), JS.indexOf('function retire()'));
  const ctx = { META, NM, R, NB: 1088, CLIP, SRC: JSON.stringify(J.source), Error, JSON, Array, Number, Object, out: [] };
  vm.createContext(ctx); vm.runInContext("const E = (m, kind) => Object.assign(new Error(m), { kind }); const CHK = META.chk.split(',').flatMap(x => { const [v, n] = x.split('*'); return Array(+(n || 1)).fill(+v); });\n" + src, ctx);
  const rej = []; for (let c = 0; c < 256; c++) { const G = new Uint8Array(GRID); G[5] = c; try { ctx.check(G, J); } catch (e) { rej.push(c); } }
  ok('0j the module rejects exactly the 93 disallowed bytes 162–254 and accepts 0, 1–161, 255', rej.length === 93 && rej[0] === 162 && rej[92] === 254, [rej.length, rej[0], rej.at(-1)]);
  const bad = BREAK === 'invalid-code-accepted' ? (() => { const s2 = jsServed.slice(jsServed.indexOf('function check(G, J)'), jsServed.indexOf('function retire()')); const c2 = { ...ctx }; vm.createContext(c2); vm.runInContext("const E = (m, kind) => Object.assign(new Error(m), { kind }); const CHK = META.chk.split(',').flatMap(x => { const [v, n] = x.split('*'); return Array(+(n || 1)).fill(+v); });\n" + s2, c2);
    let r = 0; for (let c = 162; c < 255; c++) { const G = new Uint8Array(GRID); G[5] = c; try { c2.check(G, J); } catch (e) { r++; } } return r; })() : 93;
  ok('0k served module also rejects all 93 disallowed bytes', bad === 93, bad); }

async function page(opts = {}) {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: opts.w || 1200, height: 900 }, hasTouch: !!opts.touch, reducedMotion: opts.reduced ? 'reduce' : 'no-preference' });
  const log = { mod: 0, grid: 0, json: 0, bytes: {}, snd: 0 }, errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis/, r => r.abort());
  let js = opts.js || jsServed; const gOver = opts.grid ? Buffer.from(opts.grid) : null;
  if (gOver && !opts.keepPin) js = js.replace(META.bin[2], sha256(gOver)).replace(`"${META.bin[0]}",${META.bin[1]},`, `"${META.bin[0]}",${gOver.length},`);
  await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: htmlServed.replace(/(s\.src='signals-soundscape\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(js)}'`) }));
  await p.route(/signals-soundscape\.js(\?|$)/, async r => { log.mod++; log.bytes.mod = Buffer.byteLength(js); if (opts.modAbort) return r.abort();
    if (opts.modHttp) return r.fulfill({ status: opts.modHttp, body: 'x' }); try { await r.fulfill({ contentType: 'application/javascript', body: js }); } catch (e) { /* aborted */ } });
  await p.route(/assets\/signals\/soundscape\/.*\.bin/, async r => { log.grid++; const n = log.grid;
    if (opts.http && !(opts.httpOnce && n > 1)) return r.fulfill({ status: opts.http, body: 'unavailable' });
    let body = gOver || GRID; if (opts.truncate) body = body.subarray(0, body.length - 100); if (opts.tamper) { body = Buffer.from(body); body[1000] ^= 1; }
    log.bytes.grid = body.length; const d = (opts.delays || [])[n - 1] || 0; if (d) await new Promise(z => setTimeout(z, d));
    try { await r.fulfill({ body, contentType: 'application/octet-stream' }); } catch (e) { /* aborted */ } });
  await p.route(/assets\/signals\/soundscape\/.*\.json/, async r => { log.json++; log.bytes.json = JRAW.length; try { await r.fulfill({ body: JRAW, contentType: 'application/json' }); } catch (e) { /* aborted */ } });
  await p.route(/signals-sound\.js|assets\/signals\/sound\//, async r => { log.snd++; try { await r.continue(); } catch (e) { /* closed */ } });
  if (opts.stall) await p.addInitScript(() => { const f = window.fetch; window.fetch = (u, o) => /\.bin/.test(String(u)) ? Promise.resolve(new Response(new ReadableStream({ start(c) { c.enqueue(new Uint8Array(4096)); } }), { status: 200, headers: { 'content-length': '230400' } })) : f(u, o); });
  await p.addInitScript(() => { window.__puts = 0; window.__failPut = 0; window.__slowPut = 0; const o = CanvasRenderingContext2D.prototype.putImageData;
    CanvasRenderingContext2D.prototype.putImageData = function (...a) { if (this.canvas.id === 'sdd-day') { window.__puts++; if (window.__failPut > 0) { window.__failPut--; throw new Error('put failed'); } if (window.__slowPut > 0) { const t = performance.now() + window.__slowPut; window.__slowPut = 0; while (performance.now() < t) { /* busy */ } } } return o.apply(this, a); }; });
  await p.goto(BASE + '/signals.html' + (opts.hash || '#sound')); await p.waitForTimeout(300);
  return { b, p, log, errs };
}
const St = p => p.evaluate(() => { const s = window.__sgSoundscapeState; return s ? { state: s.state, why: s.why, kind: s.kind, gen: s.gen, m: s.sel.m, r: s.sel.r, g: s.geom } : { state: 'none' }; });
const settle = p => p.waitForFunction(() => window.__sgSoundscapeState && ['ready', 'failed'].includes(window.__sgSoundscapeState.state), null, { timeout: 30000 });
const ui = p => p.evaluate(() => { const $ = i => document.getElementById(i);
  return { day: !$('sd-day').hidden, rec: !$('sd-rec').classList.contains('sdd-off') && !$('sd-rec').inert && $('sd-rec').getBoundingClientRect().height > 0, v2: $('sd-v2').getAttribute('aria-pressed'), status: $('sdd-status').textContent, retryHidden: $('sdd-retry').hidden,
    retryText: $('sdd-retry').textContent, viewEmpty: $('sdd-view').hidden && $('sdd-view').innerHTML === '', read: ($('sdd-read') || {}).textContent || '',
    staticOk: ['sdd-cap', 'sdd-about', 'sdd-cal', 'sdd-col'].every(id => { const e = $(id); return e && e.getClientRects().length > 0 && e.textContent.trim().length > 60; }) }; });
const day = p => p.click('#sd-v2'), rec = p => p.click('#sd-v1');
const keys = async (p, ...ks) => { await p.focus('#sdd-day'); for (const k of ks) await p.keyboard.press(k); };
const pixels = p => p.evaluate(() => { const c = document.getElementById('sdd-day'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let s = ''; for (let i = 0; i < d.length; i += 32768) s += String.fromCharCode.apply(null, d.subarray(i, i + 32768)); return btoa(s); }).then(b => Buffer.from(b, 'base64'));
const hide = (p, h) => p.evaluate(h => { Object.defineProperty(document, 'hidden', { get: () => h, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }, h);
const blk = async (name, fn) => { try { await fn(); } catch (e) { ok(name + ' block completed', false, String(e.message).slice(0, 220)); } };

(async () => {
  // 1. nothing loads until chosen; choosing loads exactly module + grid + JSON; default selection; static text
  await blk('1', async () => { const { b, p, log, errs } = await page(); try {
    await p.waitForTimeout(400); ok('1a nothing of C8 fetched on page load', log.mod === 0 && log.grid === 0 && log.json === 0, log);
    const u0 = await ui(p); ok('1b default view is the recording; day block hidden', u0.rec && !u0.day && u0.v2 === 'false', u0);
    await day(p); await settle(p); const s = await St(p), u1 = await ui(p);
    ok('1c choosing the day: ready, one generation', s.state === 'ready' && s.gen === 1, s);
    ok('1d exactly module + grid + JSON fetched; nothing of the recording', log.mod === 1 && log.grid === 1 && log.json === 1 && log.snd === 0, log);
    const first = log.bytes.mod + log.bytes.grid + log.bytes.json; console.log('measured: C8 first use', first, 'B (module', log.bytes.mod, '+ grid', log.bytes.grid, '+ JSON', log.bytes.json, ')');
    ok('1e first use within 265,000 B (module + both data files)', first <= CAP.firstUse, first);
    ok('1f recording block hidden; day block and its static qualifications shown', !u1.rec && u1.day && u1.v2 === 'true' && u1.staticOk, u1);
    ok('1g default selection: the recording’s minute 12:06, readout exact', s.m === CLIP && u1.read === expRead(CLIP, s.r), [u1.read, expRead(CLIP, s.r)]);
    const txt = (await p.textContent('#sound')).replace(/\s+/g, ' ');
    ok('1h wording: processed not the recording; units; 10–435 Hz limit; partly checked; band averages rounded; peak per pixel; unlabelled column; 03:15:06; redactions; unusable bands',
      ['processed, not the recording', 'dB re 1 µPa²/Hz', 'only for 10–435 Hz', 'partly checked', 'rounded to 0.5 dB', 'loudest minute', 'unlabelled', '03:15:06', 'redactions', 'unusable', 'central 90 %', 'not an uncertainty'].every(w => txt.includes(w)),
      ['processed, not the recording', 'only for 10–435 Hz', 'partly checked', 'loudest minute', '03:15:06', 'central 90 %'].filter(w => !txt.includes(w)));
    const mk = await p.evaluate(() => { const c = document.getElementById('sdd-clipmk').getBoundingClientRect(), d = document.getElementById('sdd-day').getBoundingClientRect(); return { x: (c.left - d.left) / d.width, w: c.width }; });
    ok('1i clip marker sits on minute 726 of 1,440', Math.abs(mk.x - CLIP / NM) < 0.002, mk);
    // spectrum
    const sp = await p.evaluate(() => { const l = document.getElementById('sdd-clipline'), pts = l.getAttribute('points').trim().split(' ').map(s => s.split(',').map(Number)); return { n: pts.length, y: pts.map(q => q[1]), br: !!document.getElementById('sdd-bracket'), t: document.getElementById('sdd-spec').textContent }; });
    const Y = v => 10 + (1 - (Math.max(40, Math.min(120, v / 10)) - 40) / 80) * 216;
    ok('1j spectrum: 1,088 points of NOAA’s exact clip values on the 40–120 dB axis', sp.n === 1088 && sp.y.every((y, i) => Math.abs(y - +Y(J.clip[i]).toFixed(1)) < 0.06), sp.n);
    ok('1k spectrum: bracket under 10–435 Hz labelled checked against the recording', sp.br && sp.t.includes('10–435 Hz: checked against the recording'), sp.t.slice(0, 120));
    ok('1l no uncaught page error', errs.length === 0, errs);
  } finally { await b.close(); } });

  // 2. keyboard, edges, jump; pixels deterministic and peak-per-pixel at 1200 px
  await blk('2', async () => { const { b, p } = await page(); try { await day(p); await settle(p);
    await keys(p, 'ArrowRight'); ok('2a → one minute', (await St(p)).m === CLIP + 1);
    await keys(p, 'Shift+ArrowRight'); ok('2b Shift+→ ten minutes', (await St(p)).m === CLIP + 11);
    await keys(p, 'PageDown'); ok('2c Page Down one hour back', (await St(p)).m === CLIP + 11 - 60);
    await keys(p, 'End', 'ArrowRight', 'PageUp'); ok('2d End = 23:59 and stops at the edge', (await St(p)).m === NM - 1);
    await keys(p, 'Home', 'ArrowLeft', 'PageDown'); ok('2e Home = 00:00 and stops at the edge', (await St(p)).m === 0);
    const r0 = (await St(p)).r; await keys(p, 'ArrowUp'); ok('2f ↑ one row', (await St(p)).r === r0 + 1);
    for (let i = 0; i < 170; i++) await p.keyboard.press('ArrowUp'); ok('2g top row 159, stops', (await St(p)).r === R - 1);
    for (let i = 0; i < 170; i++) await p.keyboard.press('ArrowDown'); ok('2h bottom row 0, stops', (await St(p)).r === 0);
    ok('2i readout follows the selection (00:00, row 0)', (await ui(p)).read === expRead(0, 0), (await ui(p)).read);
    await p.click('#sdd-jump'); ok('2j "Jump to the recording’s minute" selects 726', (await St(p)).m === CLIP);
    const g = (await St(p)).g, px1 = await pixels(p), exp = expPixels(g);
    ok('2k wide: every canvas pixel equals the independent peak-per-pixel rendering (section 4 colours)', px1.equals(exp), [g, px1.length, exp.length]);
    await p.setViewportSize({ width: 900, height: 900 }); await p.waitForTimeout(300); await p.setViewportSize({ width: 1200, height: 900 }); await p.waitForTimeout(300);
    ok('2l deterministic: identical pixels after a redraw', (await pixels(p)).equals(px1));
    ok('2m no smoothing: canvas context reports image smoothing off', await p.evaluate(() => document.getElementById('sdd-day').getContext('2d').imageSmoothingEnabled === false));
  } finally { await b.close(); } });

  // 3. 390 px with touch: stepping reaches minutes 0, 726, 1439 and every row; peak-per-pixel; no overflow
  await blk('3', async () => { const { b, p } = await page({ w: 390, touch: true }); try { await day(p); await settle(p);
    const step = (d, n) => p.evaluate(([d, n]) => { const e = document.querySelector(`#sdd-view [data-d="${d}"]`); for (let i = 0; i < n; i++) e.click(); }, [d, n]);
    await step('m-1', CLIP); ok('3a ◀ Minute from 12:06 reaches 00:00 exactly', (await St(p)).m === 0);
    await step('m1', CLIP); ok('3b Minute ▶ back to 12:06 exactly', (await St(p)).m === CLIP);
    await step('m1', NM); ok('3c Minute ▶ reaches 23:59 and stops', (await St(p)).m === NM - 1);
    const seen = new Set(); await step('r-1', R); seen.add((await St(p)).r); for (let i = 0; i < R; i++) { await step('r1', 1); seen.add((await St(p)).r); }
    ok('3d row buttons reach all 160 rows', seen.size === R && Math.min(...seen) === 0 && Math.max(...seen) === R - 1, seen.size);
    const bs = await p.evaluate(() => [...document.querySelectorAll('#sdd-view .sdd-ctl button')].map(e => { const r = e.getBoundingClientRect(); return [r.width, r.height]; }));
    ok('3e stepping buttons at least 44 × 44 px', bs.length === 6 && bs.every(([w, h]) => w >= 44 && h >= 44), bs);
    const g = (await St(p)).g; ok('3f narrow: several minutes per pixel', g.px < NM, g);
    ok('3g narrow: every canvas pixel equals the independent loudest-minute rendering', (await pixels(p)).equals(expPixels(g)), g);
    ok('3h no horizontal overflow at 390 px', await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    const box = await p.$eval('#sdd-day', e => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width }; });
    await p.touchscreen.tap(box.x + box.w * 0.25, box.y + 10); const s = await St(p);
    ok('3i tap selects the nearest minute and row', Math.abs(s.m - 360) <= 4 && s.r >= R - 6, s);
  } finally { await b.close(); } });

  // 4. constructed below/above codes read as states; partly checked row reads so
  await blk('4', async () => { const G2 = Buffer.from(GRID); G2[CLIP * R + 100] = 0; G2[CLIP * R + 101] = 255; G2[(CLIP + 1) * R + 100] = 161;
    const { b, p } = await page({ grid: G2 }); try { await day(p); await settle(p);
      const want = [expRead(CLIP, 100, G2), expRead(CLIP, 101, G2)]; const got = [(await ui(p)).read]; await keys(p, 'ArrowUp'); got.push((await ui(p)).read);
      ok('4a code 0 reads "below 40", code 255 reads "above 120", no number', JSON.stringify(got) === JSON.stringify(want) && got[0].includes('below 40 dB') && got[1].includes('above 120 dB'), got);
      const pr = CHK.indexOf(1); await keys(p, 'ArrowDown'); for (let i = 100; i < pr; i++) await p.keyboard.press('ArrowUp');
      ok('4b the mixed row (' + pr + ') reads partly checked, not by its centre', (await ui(p)).read.includes('partly checked: this row mixes bands inside and above 10–435 Hz'), (await ui(p)).read);
      await keys(p, 'ArrowUp'); ok('4c the row above reads not checked', (await ui(p)).read.includes('above 435 Hz: not checked'));
      await keys(p, 'ArrowDown', 'ArrowDown'); ok('4d the row below reads checked', (await ui(p)).read.includes('within 10–435 Hz, where the recording was checked'));
      const m3 = 195; await keys(p, 'Home'); for (let i = 0; i < m3; i++) await p.keyboard.press('ArrowRight');
      ok('4e 03:15 reads with NOAA’s printed 03:15:06 and its column value 54', (await ui(p)).read.startsWith('03:15 UTC (nominal; NOAA prints 03:15:06)') && (await ui(p)).read.endsWith('column: 54'), (await ui(p)).read);
    } finally { await b.close(); } });

  // 5. the recording: playing audio is stopped by its own Stop when switching; "Hear this minute" switches without playing
  await blk('5', async () => { const { b, p } = await page(); try {
    await p.click('#sd-open'); await p.waitForFunction(() => window.__sgSoundState && window.__sgSoundState.state === 'ready', null, { timeout: 30000 });
    const can = await p.evaluate(() => !document.getElementById('sd-play').disabled);
    if (!can) { ok('5a audio playable in this Chromium (needed for the stop test)', false, await p.textContent('#sd-pmsg')); return; }
    await p.click('#sd-play'); await p.waitForFunction(() => { const a = document.querySelector('#sd-view audio'); return a && !a.paused && a.currentTime > 0.2; }, null, { timeout: 10000 });
    await day(p); await settle(p);
    const r = await p.evaluate(() => ({ paused: document.querySelector('#sd-view audio').paused, t: document.querySelector('#sd-view audio').currentTime, msg: document.getElementById('sd-pmsg').textContent }));
    ok('5a switching to the day stops the recording through its own Stop: paused, rewound, its status reads "Stopped."', r.paused && r.t === 0 && r.msg === 'Stopped.', r);
    await p.click('#sdd-hear'); await p.waitForTimeout(500);
    const h = await p.evaluate(() => ({ rec: !document.getElementById('sd-rec').classList.contains('sdd-off'), day: !document.getElementById('sd-day').hidden, paused: document.querySelector('#sd-view audio').paused, st: window.__sgSoundscapeState.state }));
    ok('5b "Hear this minute" switches to the recording, plays nothing, releases the day view', h.rec && !h.day && h.paused && h.st === 'idle', h);
    const k = await p.evaluate(() => ({ st: window.__sgSoundState.state, canvas: !!document.getElementById('sd-canvas'), play: !document.getElementById('sd-play').disabled }));
    ok('5c the loaded recording survives the round trip: still ready, spectrogram and player intact (released module unchanged)', k.st === 'ready' && k.canvas && k.play, k);
  } finally { await b.close(); } });

  // 6. reduced motion and hidden page
  await blk('6', async () => { const { b, p } = await page({ reduced: true }); try { await day(p); await settle(p);
    ok('6a reduced motion: no transitions or animations in the day view', await p.evaluate(() => [...document.querySelectorAll('#sd-day, #sd-day *')].every(e => { const c = getComputedStyle(e); return c.animationName === 'none' && c.transitionDuration.split(',').every(t => parseFloat(t) === 0); })));
    const n0 = await p.evaluate(() => window.__puts); await hide(p, true); await p.setViewportSize({ width: 800, height: 900 }); await p.waitForTimeout(400);
    const n1 = await p.evaluate(() => window.__puts); ok('6b hidden after display: no redraw while hidden', n1 === n0, [n0, n1]);
    await hide(p, false); await p.waitForTimeout(300); const n2 = await p.evaluate(() => window.__puts), s = await St(p);
    ok('6c visible again: one deferred redraw at the new width, still ready', n2 === n1 + 1 && s.state === 'ready' && s.g.cw < 800, [n2, s]);
  } finally { await b.close(); } });
  await blk('6d', async () => { const { b, p } = await page({ delays: [2000] }); try { await day(p); await p.waitForFunction(() => window.__sgSoundscapeState && window.__sgSoundscapeState.state === 'loading');
    await hide(p, true); await p.waitForTimeout(2600); const s = await St(p), u = await ui(p);
    ok('6d hidden mid-load: released, nothing drawn, late data ignored', s.state === 'idle' && u.viewEmpty && u.status.startsWith('Stopped: the page was hidden') && !u.retryHidden, [s, u.status]);
  } finally { await b.close(); } });

  // 7. switching, leaving and late completions
  for (const [name, act, msg] of [['7a switch back mid-load', p => rec(p), 'Stopped: you switched view.'], ['7b pagehide mid-load', p => p.evaluate(() => dispatchEvent(new Event('pagehide'))), 'Stopped: you left the page.'],
    ['7c leaving the section mid-load', p => p.evaluate(() => { location.hash = '#calls'; }), 'Stopped: you left this section.']]) {
    await blk(name, async () => { const { b, p } = await page({ delays: [2000] }); try { await day(p); await p.waitForFunction(() => window.__sgSoundscapeState && window.__sgSoundscapeState.state === 'loading');
      await act(p); await p.waitForTimeout(2600); const s = await St(p), u = await ui(p);
      ok(name + ': released; the late data draws nothing', s.state === 'idle' && u.viewEmpty && u.status === msg, [s.state, u.status]);
    } finally { await b.close(); } }); }

  // 8. failure controls
  const failCase = async (name, opts, want, after) => blk(name, async () => { const { b, p, errs } = await page(opts); try {
    await day(p); await (opts.loaderFail ? p.waitForFunction(() => /Couldn’t load/.test(document.getElementById('sdd-status').textContent), null, { timeout: 20000 }) : settle(p));
    const s = await St(p), u = await ui(p); ok(name, want(s, u), [s.state, s.kind, u.status, u.retryHidden, u.viewEmpty]); if (after) await after(p);
    ok(name + ': static explanation still shown; no uncaught error', u.staticOk && errs.length === 0, [u.staticOk, errs]);
  } finally { await b.close(); } });
  await failCase('8a module 404: loader message, nothing drawn, Try again', { modHttp: 404, loaderFail: true }, (s, u) => u.viewEmpty && !u.retryHidden && u.retryText === 'Try again');
  await failCase('8b module blocked: static text works without it', { modAbort: true, loaderFail: true }, (s, u) => u.viewEmpty && /Couldn’t load/.test(u.status));
  await failCase('8c grid 404: network failure, retry offered', { http: 404 }, (s, u) => s.kind === 'network' && u.viewEmpty && !u.retryHidden);
  await failCase('8d grid altered (one bit): integrity, no retry', { tamper: true }, (s, u) => s.kind === 'integrity' && u.viewEmpty && u.retryHidden && /did not match its record/.test(u.status));
  await failCase('8e grid truncated: integrity, nothing drawn', { truncate: true }, (s, u) => s.kind === 'integrity' && u.viewEmpty);
  { const G2 = Buffer.from(GRID); G2[777] = 200; await failCase('8f invalid code 200 (pin matching): schema failure, nothing drawn', { grid: G2 }, (s, u) => s.kind === 'schema' && u.viewEmpty && /invalid code 200/.test(u.status)); }
  await failCase('8g headers then a stalled body past 15 s: timeout, nothing drawn', { stall: true }, (s, u) => s.kind === 'timeout' && u.viewEmpty && /longer than 15 seconds/.test(u.status));
  await blk('8h', async () => { const { b, p } = await page(); try { await p.evaluate(() => { window.__failPut = 1; }); await day(p); await settle(p); const s = await St(p), u = await ui(p);
    ok('8h first draw throws: draw failure, view withdrawn, Try again', s.kind === 'draw' && u.viewEmpty && !u.retryHidden && /could not be drawn/.test(u.status), [s, u.status]);
    await p.click('#sdd-retry'); await settle(p); ok('8i Try again draws', (await St(p)).state === 'ready'); } finally { await b.close(); } });
  await blk('8j', async () => { const { b, p } = await page(); try { await day(p); await settle(p); await p.evaluate(() => { window.__failPut = 1; }); await p.setViewportSize({ width: 700, height: 900 }); await p.waitForTimeout(400);
    const s = await St(p), u = await ui(p); ok('8j redraw throws: plot and readout withdrawn, Try again offered', s.kind === 'draw' && u.viewEmpty && !u.retryHidden, [s, u.status]); } finally { await b.close(); } });
  await blk('8k', async () => { const { b, p } = await page(); try { await day(p); await settle(p); await p.waitForTimeout(600);
    const pre = await St(p); if (pre.state !== 'ready') throw new Error('not ready before the readout fault: ' + JSON.stringify(pre));
    await p.evaluate(() => Object.defineProperty(document.getElementById('sdd-read'), 'textContent', { set() { throw new Error('readout'); } }));
    await p.evaluate(() => document.querySelector('#sdd-view [data-d="m1"]').click()); await p.waitForTimeout(200); const s = await St(p), u = await ui(p);
    ok('8k readout throws on a move: withdrawn, Try again', s.kind === 'draw' && u.viewEmpty && !u.retryHidden, [s, u.status]); } finally { await b.close(); } });
  await blk('8m', async () => { const { b, p } = await page({ delays: [13500] }); try { await p.evaluate(() => { window.__slowPut = 2600; }); await day(p); await settle(p); const s = await St(p), u = await ui(p);
    ok('8m deadline crossed while drawing (after validation): timeout, nothing revealed', s.state === 'failed' && s.kind === 'timeout' && u.viewEmpty && /longer than 15 seconds/.test(u.status), [s, u.status]); } finally { await b.close(); } });
  await blk('8l', async () => { const { b, p } = await page({ http: 503, httpOnce: true }); try { await day(p); await settle(p); const s0 = await St(p);
    await p.click('#sdd-retry'); await settle(p); ok('8l network failure then Try again loads', s0.kind === 'network' && (await St(p)).state === 'ready', s0); } finally { await b.close(); } });

  console.log(`signals-soundscape-ui: ${pass} passed, ${fail} failed` + (BREAK ? ` (BREAK=${BREAK})` : ''));
  process.exit(fail ? 1 : 0);
})();
