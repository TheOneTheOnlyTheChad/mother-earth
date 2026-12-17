/* Signals page, section 4 (Underwater sound) — signals-sound-ui preview, 1 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules node phase1/signals-sound-ui.test.cjs [base-url]
 *   (static server on the repo, default 127.0.0.1:8899; external hosts blocked; Chromium with real FLAC playback)
 * Expected values come from the committed assets read here with Node (pngjs decodes the grid; the codes, edges and
 * colours are recomputed here), not from the page's code. The served signals-sound.js can be edited by BREAK=<name>;
 * signals.html's integrity hash is restamped for the served module so the break is what is tested. The edit must
 * apply (else exit 2) and the suite must fail:
 *   eager-load  no-hash  no-codes-hash  allow-reserved  raf-loop  no-hidden-pause  cursor-offset  audio-fails-all
 *   late-revive  no-revoke  linear-axis  stop-no-reset  no-nocell  shared-deadline
 *   late-adopt  early-unhide  no-leave-reset  no-text-fallback  no-summary-check   (GPT preview review R1-R4, 1 Dec 2026)
 * T3 repair (9 Dec 2026): the integrity re-stamp targets exactly the sound loader (see restamp); check 0z holds that boundary;
 *   HARNESS=first-loader-restamp restores the old first-occurrence replacement as the fault control. Sound 1c repair (9 Dec 2026, tests only):
 *   the frozen whole-catalogue control list (written before sections 11 and 12A) is retired; signals-ui.test.cjs 1e owns the current
 *   catalogue contract. Check 1c keeps only this section's own assertion: the section 4 entry is labelled a historical recording.
 *   BREAK=page-sound-label edits that one label in the served signals.html (section 4 only); 1c must fail. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'); const { PNG } = require('pngjs');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const DIR = 'assets/signals/sound/', FLAC = DIR + 'nrs11-20201115T120600Z-60s-R1.flac', GRID = DIR + 'nrs11-20201115T120600Z-60s-grid-R1.png';
const FLAC_B = fs.readFileSync(path.join(ROOT, FLAC)), GRID_B = fs.readFileSync(path.join(ROOT, GRID)), SRC = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + 'SOURCE.json')));
const JS = fs.readFileSync(path.join(ROOT, 'signals-sound.js'), 'utf8'); let HTML = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
// T3 repair (9 Dec 2026): re-stamp exactly the SOUND loader's integrity for the served module. The old harness replaced the first
// s.integrity in signals.html, which since the overview release (66d8d11, 8 Dec) is the overview's loader, so altered sound fixtures
// were refused at their fingerprint before the failure path under test. A missing or duplicated sound loader is a harness error.
// HARNESS=first-loader-restamp restores the old replacement (fault control for this repair).
const RE_SOUND_LOADER = /(s\.src='signals-sound\.js\?v=\d+';s\.integrity=')[^']+'/g;
const restamp = (html, body) => {
  if (process.env.HARNESS === 'first-loader-restamp') return html.replace(/s\.integrity='[^']+'/, `s.integrity='${sri(body)}'`);
  const n = (html.match(RE_SOUND_LOADER) || []).length;
  if (n !== 1) throw new Error(`harness: expected exactly one signals-sound.js loader in signals.html, found ${n}`);
  return html.replace(RE_SOUND_LOADER, (_, a) => a + sri(body) + "'");
};
const BREAKS = {
  'eager-load': [["window.__sgSound = Object.freeze({", "setTimeout(() => open(performance.now()), 0); window.__sgSound = Object.freeze({"]],
  'no-hash': [["if (hf !== PIN_FLAC) throw new Error('the audio file does not match its fingerprint');", '']],
  'no-codes-hash': [["if (await hex(codes.buffer) !== PIN_CODES) throw new Error('the decoded spectrogram does not match its fingerprint');", '']],
  'allow-reserved': [["if (c > V1 && c < ABOVE) throw new Error('the spectrogram holds an undeclared code');", '0;']],
  'raf-loop': [["const S = { state: 'idle',", "(function spin() { requestAnimationFrame(spin); })(); const S = { state: 'idle',"]],
  'no-hidden-pause': [["if (document.hidden && S.el && !S.el.paused)", "if (false)"]],
  'cursor-offset': [["$('sd-cur').style.left = (xOf(shown, $('sd-box').clientWidth) - 1) + 'px';", "$('sd-cur').style.left = (xOf(shown, $('sd-box').clientWidth) + 12) + 'px';"]],
  'audio-fails-all': [["S.state = plot ? (aud.ok ? 'ready' : 'visual-only') : 'text-only';", "if (!aud.ok) { fail(gen, aud.why); return; } S.state = plot ? (aud.ok ? 'ready' : 'visual-only') : 'text-only';"]],
  // R1: the readiness callback and the commit without the absolute-clock check
  'late-adopt': [["a.oncanplay = () => finish(left() < 0 ? { ok: false, why: LATE_AUDIO } : Math.abs", "a.oncanplay = () => finish(Math.abs"], ["if (aud.ok && left() < 0) { release(); aud = { ok: false, why: LATE_AUDIO }; }", ""]],
  // R2: the panel unhidden before the commit
  'early-unhide': [["view.style.visibility = 'hidden'; view.inert = true; view.hidden = false;", "view.hidden = false;"]],
  // R3: leaving only releases; the page keeps a ready-looking panel
  'no-leave-reset': [["  if (S.state === 'idle') return;\n  retire(); clearView();", "  retire(); return; clearView();"]],
  // R4: no text fallback: without a canvas the panel fails
  'no-text-fallback': [["const plot = canPlot();", "const plot = true;"]],
  'no-summary-check': [["if (JSON.stringify(summarise(codes)) !== JSON.stringify(SUMMARY)) throw new Error('the spectrogram does not match its summary');", ""]],
  'late-revive': [["if (gen !== S.gen) { a.removeAttribute('src');", "if (false) { a.removeAttribute('src');"]],
  'no-revoke': [["for (const u of S.urls) URL.revokeObjectURL(u); S.urls = [];", "S.urls = [];"]],
  'linear-axis': [["yOf = (f, h) => h * (1 - (lg(f) - lg(FA)) / (lg(FB) - lg(FA)))", "yOf = (f, h) => h * (1 - (f - FA) / (FB - FA))"]],
  'stop-no-reset': [["S.el.pause(); stopLoop(); S.el.currentTime = 0;", "S.el.pause(); stopLoop();"]],
  'no-nocell': [["if (t < T_EDGE[0] || t >= T_EDGE[1] || col < 0 || col >= COLS)", "if (false)"]],
  'shared-deadline': [["const LATE = 'it took longer than 20 seconds', left = () => DEADLINE_MS - (performance.now() - t0);", "const LATE = 'it took longer than 20 seconds', left = () => DEADLINE_MS + 100000;"]],
};
// page-* breaks edit the served signals.html instead of the module (the edit must apply, else exit 2)
const PAGE_BREAKS = {
  'page-sound-label': [['<a href="#sound">Underwater sound: the ocean as an acoustic environment</a> <span class="sg-state on">available: historical recording</span>',
                        '<a href="#sound">Underwater sound: the ocean as an acoustic environment</a> <span class="sg-state on">available: recording</span>']],
};
if (BREAK && !BREAKS[BREAK] && !PAGE_BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
if (PAGE_BREAKS[BREAK]) { for (const [a, z] of PAGE_BREAKS[BREAK]) { const b4 = HTML; HTML = HTML.split(a).join(z); if (HTML === b4 || b4.split(a).length !== 2) { console.log(`BREAK ${BREAK} did not apply exactly once: ${a.slice(0, 70)}`); process.exit(2); } } console.log(`BREAK applied to signals.html (pattern found once): ${BREAK}`); }
let jsServed = JS;
if (BREAKS[BREAK]) { for (const [a, z] of BREAKS[BREAK]) { const b4 = jsServed; jsServed = jsServed.replace(a, z); if (jsServed === b4) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); } } console.log(`BREAK applied (pattern found): ${BREAK}`); }
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 300) : ''); } };

// ---------- independent expectations from the committed grid
const png = PNG.sync.read(GRID_B), COLS = 584, ROWS = 407, DF = 5000 / 1024, K0 = 3, HOP = 0.1024, C0 = 0.1024;
const code = (r, c) => png.data[4 * (r * COLS + c)];
const freqEdges = r => { const k = K0 + ROWS - 1 - r; return [k * DF - DF / 2, k * DF + DF / 2]; };
const lvl = c => (c >= 2 && c <= 162) ? 40 + 0.5 * (c - 2) : null;
const VIR = ['#440154', '#472c7a', '#3b518b', '#2c718e', '#21908d', '#27ad81', '#5cc863', '#aadc32', '#fde725'];
const rgbOf = c => { if (c === 1) return [42, 47, 56]; if (c === 255) return [255, 255, 255]; if (c === 0) return [120, 40, 40];
  const t = Math.min(1, Math.max(0, (lvl(c) - 40) / 80)), x = t * 8, i = Math.min(7, Math.floor(x)), f = x - i;
  const h = (s, k) => parseInt(s.substr(k, 2), 16); return [1, 3, 5].map(k => Math.round(h(VIR[i], k) + (h(VIR[i + 1], k) - h(VIR[i], k)) * f)); };
const near = (a, b, tol = 3) => a && b && a.every((v, k) => Math.abs(v - b[k]) <= tol);
const yLog = (f, h) => h * (1 - (Math.log10(f) - 1) / (Math.log10(2000) - 1));
let BELOW_RC = null; for (let r = ROWS - 1; r >= 0 && !BELOW_RC; r--) for (let c = 0; c < COLS; c++) if (code(r, c) === 1) { BELOW_RC = [r, c]; break; }
const MAX = [ROWS - 1 - (79 - K0), 416];

async function page(b, opts = {}) {
  const ctx = await b.newContext({ viewport: { width: opts.w || 1280, height: 900 }, reducedMotion: opts.reduced ? 'reduce' : 'no-preference' });
  const p = await ctx.newPage(); const log = { mod: 0, flac: 0, grid: 0, other: [], failed: [], errs: [] };
  p.on('pageerror', e => log.errs.push(String(e))); p.on('requestfailed', r => log.failed.push([r.url(), r.failure() && r.failure().errorText]));
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis|noaa\.gov/, r => r.abort());
  const js = opts.js ? opts.js(jsServed) : jsServed;
  await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: opts.keepSri ? HTML : restamp(HTML, js) }));
  await p.route(/signals-sound\.js(\?|$)/, async r => { log.mod++; if (opts.mod) return opts.mod(r); r.fulfill({ contentType: 'application/javascript', body: opts.modBody || js }); });
  await p.route(/60s-R1\.flac/, async r => { log.flac++; if (opts.flac) return opts.flac(r, log); r.fulfill({ contentType: 'audio/flac', body: FLAC_B }); });
  await p.route(/60s-grid-R1\.png/, async r => { log.grid++; if (opts.grid) return opts.grid(r, log); r.fulfill({ contentType: 'image/png', body: GRID_B }); });
  await p.addInitScript(() => { const o = window.requestAnimationFrame.bind(window); window.__raf = 0; window.requestAnimationFrame = f => { window.__raf++; return o(f); };
    const c = URL.createObjectURL, v = URL.revokeObjectURL; window.__urls = { made: 0, revoked: 0 };
    URL.createObjectURL = x => { window.__urls.made++; return c(x); }; URL.revokeObjectURL = u => { window.__urls.revoked++; return v(u); };
    const pn = performance.now.bind(performance); window.__skew = 0; performance.now = () => pn() + window.__skew;
    window.__ps = []; addEventListener('pageshow', e => window.__ps.push(e.persisted)); });
  if (opts.init) await p.addInitScript(opts.init);
  await p.goto(`${BASE}/signals.html?design=full`); return { p, ctx, log };
}
const settle = (p, ms = 30000) => p.waitForFunction(() => window.__sgSoundState && !['loading', 'idle'].includes(window.__sgSoundState.state), null, { timeout: ms }).catch(() => 'timeout');
const st = p => p.evaluate(() => ({ st: window.__sgSoundState && window.__sgSoundState.state, why: window.__sgSoundState && window.__sgSoundState.why, audio: window.__sgSoundState && window.__sgSoundState.audio,
  hidden: document.getElementById('sd-view').hidden, empty: document.getElementById('sd-view').innerHTML === '', btn: document.getElementById('sd-open').textContent, btnHidden: document.getElementById('sd-open').hidden,
  status: document.getElementById('sd-status').textContent, audios: document.querySelectorAll('audio').length, urls: window.__urls }));
const pixAt = (p, x, y) => p.evaluate(([x, y]) => { const cv = document.getElementById('sd-canvas'), d = Math.min(2, devicePixelRatio || 1); return [...cv.getContext('2d').getImageData(Math.floor(x * d), Math.floor(y * d), 1, 1).data].slice(0, 3); }, [x, y]);
const box = p => p.evaluate(() => { const b = document.getElementById('sd-box'); return { w: b.clientWidth, h: b.clientHeight }; });
// the page shows, per device pixel, the loudest code among the cells that overlap it (positive area); recomputed here
const pooledCode = (bx, px, py) => { const w = Math.max(240, Math.round(bx.w)), h = Math.round(bx.h); let best = -1;
  for (let r = 0; r < ROWS; r++) { const [lo, hi] = freqEdges(r), y0 = yLog(hi, h), y1 = yLog(lo, h); if (!(py < y1 && py + 1 > y0)) continue;
    for (let c = 0; c < COLS; c++) { const t0 = C0 + c * HOP - HOP / 2, x0 = t0 / 60 * w, x1 = (t0 + HOP) / 60 * w; if (px < x1 && px + 1 > x0) best = Math.max(best, code(r, c)); } }
  return best; };
const cellXY = (bx, r, c) => { const t = C0 + c * HOP, [f0, f1] = freqEdges(r); return [t / 60 * bx.w, (yLog(f0, bx.h) + yLog(f1, bx.h)) / 2]; };
const modJS = (js, pairs) => pairs.reduce((s, [a, z]) => { if (!s.includes(a)) throw new Error('test edit did not apply: ' + a.slice(0, 50)); return s.replace(a, z); }, js);
const pngWith = (fn, w = COLS, h = ROWS) => { const q = new PNG({ width: w, height: h, colorType: 0 }); for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) { const v = fn(r, c), i = 4 * (r * w + c); q.data[i] = q.data[i + 1] = q.data[i + 2] = v; q.data[i + 3] = 255; } return PNG.sync.write(q, { colorType: 0 }); };
const codesSha = buf => { const q = PNG.sync.read(buf), out = Buffer.alloc(q.width * q.height); for (let i = 0; i < out.length; i++) out[i] = q.data[4 * i]; return sha256(out); };

(async () => {
  // 0z. harness boundary (T3): a re-stamped page changes exactly the sound loader's integrity and nothing else
  { const loaders = h => [...h.matchAll(/s\.src='([^']+)';s\.integrity='([^']+)'/g)].map(m => [m[1], m[2]]);
    let before = [], after = [], err = null; try { before = loaders(HTML); after = loaders(restamp(HTML, 'probe')); } catch (e) { err = String(e.message); }
    const changed = before.map((l, i) => l[1] !== (after[i] || [])[1] ? l[0] : null).filter(Boolean);
    ok('0z re-stamp changes exactly one loader, the sound module\'s, to the served body\'s SRI', !err && before.length === after.length && before.length > 1 && changed.length === 1 && /^signals-sound\.js\?v=\d+$/.test(changed[0]) && after.find(l => l[0] === changed[0])[1] === sri('probe'), { err, changed, loaders: before.length }); }
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  // 1. before any action
  { const { p, ctx, log } = await page(b); await p.waitForTimeout(800); const s = await st(p);
    const m = await p.evaluate(() => { const li = [...document.querySelectorAll('#sg-list > li')].filter(l => l.querySelector('a[href="#sound"]'));
      return { entries: li.length, state4: li.length === 1 ? (li[0].querySelector('.sg-state') || {}).textContent : null }; });
    ok('1a nothing for section 4 fetched or loaded before Open', log.mod === 0 && log.flac === 0 && log.grid === 0, log);
    ok('1b status says nothing fetched or played; view hidden; no audio element', /Nothing is fetched and nothing plays/.test(s.status) && s.hidden && s.audios === 0 && s.st === undefined, s);
    // 1c (sound 1c repair, 9 Dec 2026): section 4's own catalogue assertion only. The whole control list is owned by signals-ui.test.cjs 1e
    // (its frozen copy here, written before §11 and §12A, is retired). The entry is found by its #sound link, not by its position.
    ok('1c section 4 catalogue entry: exactly one entry links to #sound and its state reads "historical recording" (catalogue list: signals-ui 1e)', m.entries === 1 && /historical recording/.test(m.state4 || ''), m);
    await ctx.close(); }
  // 2. open: requests, state, readout, table, card, idle
  { const { p, ctx, log } = await page(b); const rq = []; p.on('request', r => rq.push(r.url().replace(BASE + '/', '')));
    await p.waitForTimeout(300); const n0 = rq.length; await p.click('#sd-open'); await settle(p); const s = await st(p);
    const opened = rq.slice(n0).filter(u => !/fonts/.test(u));
    ok('2a exactly three requests on Open: module, FLAC, PNG', opened.length === 3 && /signals-sound\.js\?v=/.test(opened[0]) && opened.some(u => u.endsWith('60s-R1.flac')) && opened.some(u => u.endsWith('grid-R1.png')), opened);
    ok('2b state ready, audio ready, button hidden, URLs alive (1 audio)', s.st === 'ready' && s.audio === 'ready' && s.btnHidden && s.urls.made - s.urls.revoked === 1, s);
    const m = await p.evaluate(() => ({ read: document.getElementById('sd-read').textContent, rows: [...document.querySelectorAll('#sd-tbody tr')].map(tr => [...tr.children].map(td => td.textContent)),
      card: document.querySelector('#sd-view .sg-card').textContent, dur: document.querySelector('#sd-view audio').duration, vol: document.querySelector('#sd-view audio').volume, play: document.getElementById('sd-play').disabled }));
    const [f0, f1] = freqEdges(MAX[0]);
    ok('2c default readout = the maximum cell, decoded independently', m.read.includes(`${f0.toFixed(1)}–${f1.toFixed(1)} Hz`) && m.read.includes(`≈ ${lvl(code(MAX[0], MAX[1])).toFixed(1)} dB re 1 µPa²/Hz`) && /42\.6496–42\.7520 s/.test(m.read) && /nominal UTC 12:06:42\.7/.test(m.read), m.read);
    ok('2d audio: 60.0 s, volume 1 (recorded level), Play enabled', Math.abs(m.dur - 60) < 0.05 && m.vol === 1 && !m.play, m);
    // table: loudest cell per second, recomputed here
    const exp = []; for (let s_ = 0; s_ < 60; s_++) { let best = -1, br = -1, bc = -1, below = false;
      for (let c = 0; c < COLS; c++) { const tc = C0 + c * HOP; if (tc < s_ || tc >= s_ + 1) continue; for (let r = 0; r < ROWS; r++) { const k = code(r, c); if (k === 1) below = true; const L = k === 255 ? 1e9 : lvl(k); if (L !== null && L > best) { best = L; br = r; bc = c; } } }
      exp.push(bc < 0 ? (below ? 'below 40.0 dB' : 'no cell') : `${freqEdges(br)[0].toFixed(1)}–${freqEdges(br)[1].toFixed(1)}|≈ ${lvl(code(br, bc)).toFixed(1)} dB re 1 µPa²/Hz (0.5 dB steps)`); }
    ok('2e table: 60 seconds, loudest cell each, equal to the independent recomputation', m.rows.length === 60 && m.rows.every((row, i) => exp[i].includes('|') ? `${row[2]}|${row[3]}` === exp[i] : row[3] === exp[i]), [m.rows[0], exp[0]]);
    const SUMROWS = SRC.grid.summary_1s.rows;
    ok('2e+ the builder\'s summary equals the independent per-second recomputation', SUMROWS.every(([r, c], i) => r < 0 ? exp[i] === (c === 1 ? 'below 40.0 dB' : 'no cell') : exp[i] === `${freqEdges(r)[0].toFixed(1)}–${freqEdges(r)[1].toFixed(1)}|≈ ${lvl(c).toFixed(1)} dB re 1 µPa²/Hz (0.5 dB steps)`), SUMROWS.slice(0, 2));
    ok('2f table labelled a summary', /a summary, not every detail/.test(await p.evaluate(() => document.querySelector('#sd-view details summary').textContent)));
    ok('2g card: rights, nominal time, not established, Navy, 10–435 Hz only, citation', /no restrictions placed upon their use/.test(m.card) && /absolute UTC accuracy not established/.test(m.card) && /Navy redactions/.test(m.card) && /10–435 Hz only/.test(m.card) && /10\.7289\/V5M32T0D/.test(m.card) && /not a sound source/i.test(m.card), m.card.slice(0, 200));
    const r0 = await p.evaluate(() => window.__raf); await p.waitForTimeout(1500); const r1 = await p.evaluate(() => window.__raf);
    ok('2h no animation loop while idle', r1 - r0 === 0, r1 - r0);
    ok('2i no page errors', log.errs.length === 0, log.errs);
    // 3. colours, states and geometry sampled from the canvas
    const bx = await box(p); const samples = [MAX, BELOW_RC, [200, 100], [ROWS - 1, 0], [0, COLS - 1], [380, 300]];
    for (const [r, c] of samples) { const [x, y] = cellXY(bx, r, c), px = Math.floor(x), py = Math.floor(y), pc = pooledCode(bx, px, py), got = await pixAt(p, px, py);
      ok(`3a pixel at cell r${r} c${c}: the loudest overlapping code (${pc}) in its colour`, pc >= 0 && near(got, rgbOf(pc)), [got, rgbOf(pc), code(r, c)]); }
    { const [x, y] = cellXY(bx, MAX[0], MAX[1]); ok('3a+ the maximum cell (118.5 dB) survives pooling at its pixel', pooledCode(bx, Math.floor(x), Math.floor(y)) === code(MAX[0], MAX[1])); }
    const stripe = c => near(c, [0x11, 0x16, 0x1f]) || near(c, [0x2b, 0x34, 0x42]);
    { const w = Math.max(240, Math.round(bx.w)), px = [0, 1, Math.ceil(59.8528 / 60 * w), w - 1]; const got = []; for (const x of px) got.push([x, pooledCode(bx, x, 150), await pixAt(p, x, 150)]);
      ok('3b time edges: a pixel no cell touches shows the no-cell stripes; a partly covered pixel shows its cell', got.every(([x, pc, c]) => pc < 0 ? stripe(c) : near(c, rgbOf(pc))) && got.some(([, pc]) => pc < 0), got); }
    ok('3c no-cell strip below 12.2 Hz', stripe(await pixAt(p, bx.w / 2, yLog(10.6, bx.h))));
    // log axis on real edges: the row of 102.5 Hz sits at its log position (linear would put it near the bottom)
    const r100 = ROWS - 1 - (21 - K0), [x100, y100] = cellXY(bx, r100, 300), pc100 = pooledCode(bx, Math.floor(x100), Math.floor(y100));
    ok('3d log axis: the 102.5 Hz row at its log position', pc100 === code(r100, 300) && near(await pixAt(p, Math.floor(x100), Math.floor(y100)), rgbOf(pc100)), [y100, pc100]);
    // 4. keyboard readout
    await p.focus('#sd-canvas'); await p.keyboard.press('Home'); let rd = await p.evaluate(() => document.getElementById('sd-read').textContent);
    ok('4a Home: first cell 0.0512–0.1536 s', /Clip time 0\.0512–0\.1536 s/.test(rd), rd);
    await p.keyboard.press('End'); rd = await p.evaluate(() => document.getElementById('sd-read').textContent); ok('4b End: last cell 59.7504–59.8528 s', /59\.7504–59\.8528 s/.test(rd), rd);
    await p.keyboard.press('ArrowUp'); await p.keyboard.press('PageDown'); const sel = await p.evaluate(() => window.__sgSoundState.sel); const [g0, g1] = freqEdges(sel.row);
    rd = await p.evaluate(() => document.getElementById('sd-read').textContent);
    ok('4c arrows/PageDown move rows; readout equals the independent decode', sel.row === MAX[0] - 1 + 10 && sel.col === COLS - 1 && rd.includes(`${g0.toFixed(1)}–${g1.toFixed(1)} Hz`) && (lvl(code(sel.row, sel.col)) === null ? /below 40\.0 dB/.test(rd) : rd.includes(`≈ ${lvl(code(sel.row, sel.col)).toFixed(1)} dB`)), [sel, rd]);
    ok('4d focus stays on the picture', (await p.evaluate(() => document.activeElement.id)) === 'sd-canvas');
    // 5. pointer: no-cell readouts and seeking
    const cb = await p.locator('#sd-canvas').boundingBox();
    await p.mouse.click(cb.x + 0.02 / 60 * cb.width, cb.y + cb.height / 2); rd = await p.evaluate(() => document.getElementById('sd-read').textContent);
    ok('5a click at 0.02 s: "no spectrogram cell here"', /no spectrogram cell here/.test(rd) && /0\.0512–59\.8528/.test(rd), rd);
    await p.mouse.click(cb.x + cb.width / 2, cb.y + yLog(10.6, cb.height)); rd = await p.evaluate(() => document.getElementById('sd-read').textContent);
    ok('5b click at 10.6 Hz: no cell (outside 12.2–1999.5 Hz)', /no spectrogram cell here \(outside 12\.2–1999\.5 Hz\)/.test(rd), rd);
    await p.mouse.click(cb.x + 30 / 60 * cb.width, cb.y + yLog(500, cb.height)); const ct = await p.evaluate(() => document.querySelector('#sd-view audio').currentTime);
    ok('5c click at 30 s seeks the audio to 30 s', Math.abs(ct - 30) < 0.15, ct);
    // 6. real playback: cursor follows currentTime, loop only while playing
    await p.click('#sd-stop'); await p.click('#sd-play'); await p.waitForTimeout(2200);
    const pl = await p.evaluate(() => { const a = document.querySelector('#sd-view audio'), b = document.getElementById('sd-box'); return { ct: a.currentTime, paused: a.paused, loop: window.__sgSoundState.loopOn, cur: parseFloat(document.getElementById('sd-cur').style.left), w: b.clientWidth }; });
    ok('6a real playback advances (Chromium decodes and plays the FLAC)', !pl.paused && pl.ct > 1.2 && pl.ct < 3.5, pl);
    ok('6b cursor at currentTime within 3 px; loop on while playing', Math.abs(pl.cur + 1 - pl.ct / 60 * pl.w) < 3 && pl.loop, pl);
    await p.click('#sd-play').catch(() => 0); await p.evaluate(() => document.querySelector('#sd-view audio').pause()); await p.waitForTimeout(200);
    const ra = await p.evaluate(() => window.__raf); await p.waitForTimeout(1000); const rb = await p.evaluate(() => window.__raf);
    ok('6c paused: loop off, no rAF', !(await p.evaluate(() => window.__sgSoundState.loopOn)) && rb === ra, [ra, rb]);
    await p.click('#sd-stop'); const sp = await p.evaluate(() => ({ ct: document.querySelector('#sd-view audio').currentTime, clock: document.getElementById('sd-clock').textContent }));
    ok('6d Stop resets to 0:00.0', sp.ct === 0 && sp.clock.startsWith('0:00.0'), sp);
    // 7. hidden page pauses playback, no auto-resume
    await p.click('#sd-play'); await p.waitForTimeout(500);
    await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
    await p.waitForTimeout(300); const hd = await p.evaluate(() => ({ paused: document.querySelector('#sd-view audio').paused, msg: document.getElementById('sd-pmsg').textContent, loop: window.__sgSoundState.loopOn }));
    ok('7a hidden page pauses playback and says so', hd.paused && /page was hidden/.test(hd.msg) && !hd.loop, hd);
    await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); }); await p.waitForTimeout(400);
    ok('7b visible again: does not resume by itself', await p.evaluate(() => document.querySelector('#sd-view audio').paused));
    // leaving releases audio and object URLs
    await p.evaluate(() => dispatchEvent(new Event('pagehide'))); const lv = await st(p);
    ok('7c pagehide: audio released, every object URL revoked', lv.urls.made === lv.urls.revoked && !(await p.evaluate(() => window.__sgSoundState.hasAudio)), lv.urls);
    await ctx.close(); }
  // 8. reduced motion: the cursor moves in whole seconds
  { const { p, ctx } = await page(b, { reduced: true }); await p.click('#sd-open'); await settle(p); await p.click('#sd-play'); await p.waitForTimeout(1700);
    const r = await p.evaluate(() => { const a = document.querySelector('#sd-view audio'); return { ct: a.currentTime, cur: parseFloat(document.getElementById('sd-cur').style.left), w: document.getElementById('sd-box').clientWidth }; });
    ok('8a reduced motion: cursor at the whole second', Math.abs(r.cur + 1 - Math.floor(r.ct) / 60 * r.w) < 2 || Math.abs(r.cur + 1 - Math.floor(r.ct - 0.2) / 60 * r.w) < 2, r);
    await ctx.close(); }
  // 9. failures: nothing shown, one Try again, nothing left behind
  const failed = (s, re) => s.st === 'failed' && s.hidden && s.empty && s.btn === 'Try again' && !s.btnHidden && s.audios === 0 && s.urls.made === s.urls.revoked && (!re || re.test(s.status));
  const cases = [
    ['module 404', { mod: r => r.fulfill({ status: 404, body: '' }) }, s => s.st === undefined && /sound panel \(its code could not be fetched/.test(s.status) && s.btn === 'Try again' && s.hidden],
    ['module tampered (integrity)', { keepSri: true, modBody: JS + '\n//x' }, s => s.st === undefined && /did not match its fingerprint/.test(s.status) && s.hidden],
    ['FLAC 404', { flac: r => r.fulfill({ status: 404, body: '' }) }, s => failed(s, /audio file: HTTP 404/)],
    ['PNG 404', { grid: r => r.fulfill({ status: 404, body: '' }) }, s => failed(s, /spectrogram file: HTTP 404/)],
    ['FLAC wrong bytes', { flac: r => r.fulfill({ contentType: 'audio/flac', body: Buffer.concat([FLAC_B, Buffer.from([0])]) }) }, s => failed(s, /audio file does not match its fingerprint/)],
    ['PNG wrong bytes', { grid: r => r.fulfill({ contentType: 'image/png', body: pngWith(() => 50) }) }, s => failed(s, /spectrogram file does not match its fingerprint/)],
  ];
  // pinned-but-bad images: the module is edited to pin the bad file, so the later checks are what is tested
  const bad = (name, buf, re) => { const pins = [["PIN_GRID = '" + SRC.assets.grid_png.sha256 + "'", "PIN_GRID = '" + sha256(buf) + "'"]];
    cases.push([name, { grid: r => r.fulfill({ contentType: 'image/png', body: buf }), js: js => modJS(js, pins.concat(re[1] ? [["PIN_CODES = '" + SRC.grid.codes_sha256 + "'", "PIN_CODES = '" + codesSha(buf) + "'"]] : [])) }, s => failed(s, re[0])]); };
  bad('PNG not an image (decode failure)', Buffer.from('not a png at all'), [/could not be decoded/, false]);
  bad('PNG wrong size (schema)', pngWith((r, c) => code(r, c), COLS - 1, ROWS), [/could not be decoded/, false]);
  bad('PNG decodes to other codes', pngWith((r, c) => (r === 5 && c === 5 ? 3 : code(r, c))), [/decoded spectrogram does not match its fingerprint/, false]);
  bad('PNG holds reserved code 200', pngWith((r, c) => (r === 5 && c === 5 ? 200 : code(r, c))), [/undeclared code/, true]);
  for (const [name, opts, test] of cases) { const { p, ctx } = await page(b, opts); await p.click('#sd-open');
    await p.waitForFunction(() => (window.__sgSoundState && !['loading', 'idle'].includes(window.__sgSoundState.state)) || /Couldn’t load the sound panel/.test(document.getElementById('sd-status').textContent), null, { timeout: 30000 });
    await p.waitForTimeout(200); const s = await st(p); ok(`9 ${name}: fails cleanly`, test(s), s); await ctx.close(); }
  // 10. deadline: a stalled body; a late completion afterwards changes nothing; sibling aborted; retry works
  { let release = null, slow = true; const short = js => modJS(js, [['DEADLINE_MS = 20000', 'DEADLINE_MS = 1500']]);
    const { p, ctx, log } = await page(b, { js: short, flac: (r) => { if (!slow) return r.fulfill({ contentType: 'audio/flac', body: FLAC_B }); release = () => r.fulfill({ contentType: 'audio/flac', body: FLAC_B }).catch(() => 0); } });
    await p.click('#sd-open'); await settle(p, 6000); let s = await st(p);
    ok('10a stalled body: fails at the deadline, nothing shown', failed(s, /longer than 20 seconds/), s);
    ok('10b the PNG sibling finished or was aborted; nothing kept', s.urls.made === s.urls.revoked, s.urls);
    release && release(); await p.waitForTimeout(800); s = await st(p);
    ok('10c a late completion afterwards changes nothing', failed(s), s);
    slow = false;   // T3 repair: a hidden Try again (e.g. under BREAK=shared-deadline) is an explicit 10d failure, not a harness crash
    if (await p.isVisible('#sd-open')) { await p.click('#sd-open'); await settle(p); s = await st(p); ok('10d Try again succeeds', s.st === 'ready' && s.audio === 'ready', s); }
    else ok('10d Try again succeeds', false, 'no visible Try again button');
    await ctx.close(); }
  // 10e. the deadline counts from the click, through the module load (shared absolute deadline)
  { const short = js => modJS(js, [['DEADLINE_MS = 20000', 'DEADLINE_MS = 1500']]);
    const { p, ctx } = await page(b, { js: short, mod: async r => { await new Promise(z => setTimeout(z, 1100)); r.fulfill({ contentType: 'application/javascript', body: short(jsServed) }); },
      grid: async r => { await new Promise(z => setTimeout(z, 700)); r.fulfill({ contentType: 'image/png', body: GRID_B }); } });
    await p.click('#sd-open'); await settle(p, 6000); const s = await st(p);
    ok('10e module 1.1 s + grid 0.7 s exceeds a 1.5 s deadline counted from the click', failed(s, /longer than 20 seconds/), s); await ctx.close(); }
  // 11. audio-only failures keep the verified picture (visual-only); late audio cannot revive
  const vis = s => s.st === 'visual-only' && s.audio === 'unavailable' && !s.hidden && s.audios === 0;
  { const { p, ctx } = await page(b, { init: () => { HTMLMediaElement.prototype.canPlayType = () => ''; } }); await p.click('#sd-open'); await settle(p); const s = await st(p);
    const m = await p.evaluate(() => ({ play: document.getElementById('sd-play')?.disabled, msg: document.getElementById('sd-pmsg')?.textContent || '', rows: document.querySelectorAll('#sd-tbody tr').length }));
    ok('11a FLAC unsupported: visual-only, Play disabled, picture and table kept', vis(s) && m.play && /FLAC is not supported/.test(m.msg) && m.rows === 60 && s.urls.made === s.urls.revoked, [s, m]); await ctx.close(); }
  { const { p, ctx } = await page(b, { init: () => { const o = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'src'); Object.defineProperty(HTMLMediaElement.prototype, 'src', { configurable: true, get() { return o.get.call(this); }, set(v) { o.set.call(this, 'data:audio/flac;base64,AAAA'); } }); } });
    await p.click('#sd-open'); await settle(p); const s = await st(p); ok('11b audio decode error: visual-only with reason', vis(s) && /could not be decoded/.test(s.status) && s.urls.made === s.urls.revoked, s); await ctx.close(); }
  { const short = js => modJS(js, [['DEADLINE_MS = 20000', 'DEADLINE_MS = 2500']]);
    const { p, ctx } = await page(b, { js: short, init: () => { window.__held = []; const o = HTMLMediaElement.prototype.load; HTMLMediaElement.prototype.load = function () { window.__held.push(this); this.removeAttribute && 0; }; Object.defineProperty(HTMLMediaElement.prototype, 'oncanplay', { configurable: true, set(f) { this.__cp = f; }, get() { return this.__cp; } }); } });
    await p.click('#sd-open'); await settle(p); const s = await st(p);
    ok('11c stalled audio readiness: visual-only at the deadline (picture kept, not failed)', vis(s) && /did not become ready/.test(s.status), s);
    await p.evaluate(() => window.__held.forEach(a => a.__cp && a.__cp())); await p.waitForTimeout(300); const s2 = await st(p);
    ok('11d a late canplay afterwards cannot revive audio', s2.st === 'visual-only' && !(await p.evaluate(() => window.__sgSoundState.hasAudio)), s2); await ctx.close(); }
  { const { p, ctx } = await page(b, { init: () => { window.__held = []; Object.defineProperty(HTMLMediaElement.prototype, 'oncanplay', { configurable: true, set(f) { this.__cp = f; window.__held.push(this); }, get() { return this.__cp; } }); } });
    await p.click('#sd-open'); await p.waitForFunction(() => window.__held && window.__held.length > 0, null, { timeout: 15000 });
    await p.evaluate(() => dispatchEvent(new Event('pagehide')));     // retire this generation mid-audio
    await p.evaluate(() => window.__held.forEach(a => a.__cp && a.__cp())); await p.waitForTimeout(300); const s = await st(p);
    ok('11e audio ready after its generation was retired: not adopted, nothing kept', s.st !== 'ready' && !(await p.evaluate(() => window.__sgSoundState.hasAudio)) && s.urls.made === s.urls.revoked, s); await ctx.close(); }
  // 12. playback denied keeps the observation ready and says so
  { const { p, ctx } = await page(b, { init: () => { HTMLMediaElement.prototype.play = () => Promise.reject(new DOMException('denied', 'NotAllowedError')); } }); await p.click('#sd-open'); await settle(p);
    await p.click('#sd-play'); await p.waitForTimeout(300);
    const m = await p.evaluate(() => ({ st: window.__sgSoundState.state, msg: document.getElementById('sd-pmsg').textContent }));
    ok('12a playback denied: still ready, message says blocked, Press Play again', m.st === 'ready' && /blocked by the browser \(NotAllowedError\)/.test(m.msg), m); await ctx.close(); }
  // 13. no 2D canvas (R4): the pinned text summary, the card and the sound; quantities only from verified data
  const noCanvas = () => { HTMLCanvasElement.prototype.getContext = () => null; };
  { const { p, ctx } = await page(b, { init: noCanvas }); await p.click('#sd-open'); await settle(p); const s = await st(p);
    const m = await p.evaluate(() => ({ rows: [...document.querySelectorAll('#sd-tbody tr')].map(tr => [...tr.children].map(td => td.textContent)), canv: document.querySelectorAll('#sd-view canvas').length,
      read: document.getElementById('sd-read')?.textContent || '', play: document.getElementById('sd-play')?.disabled, paused: (document.querySelector('#sd-view audio') || {}).paused, card: document.querySelector('#sd-view .sg-card')?.textContent || '',
      vis: getComputedStyle(document.getElementById('sd-view')).visibility }));
    const want = SRC.grid.summary_1s.rows.map(([r, c]) => r < 0 ? ['—', c === 1 ? 'below 40.0 dB' : 'no cell'] : [`${freqEdges(r)[0].toFixed(1)}–${freqEdges(r)[1].toFixed(1)}`, `≈ ${lvl(c).toFixed(1)} dB re 1 µPa²/Hz (0.5 dB steps)`]);
    ok('13a no canvas: text-only state, shown, no canvas element, honest unavailable-plot message', s.st === 'text-only' && !s.hidden && m.vis === 'visible' && m.canv === 0 && /can’t be drawn in this browser \(no 2D canvas\)/.test(m.read) && /text summary/.test(s.status), [s, m.read]);
    ok('13b no canvas: the 60-row summary equals the pinned summary (time, UTC, frequency, level)', m.rows.length === 60 && m.rows.every((row, i) => row[0] === `${i}–${i + 1}` && row[2] === want[i][0] && row[3] === want[i][1]), m.rows[0]);
    ok('13c no canvas: card, credit and limits present; sound playable but not playing', /10\.7289\/V5M32T0D/.test(m.card) && /Navy redactions/.test(m.card) && m.play === false && m.paused === true && s.audio === 'ready', m);
    await p.click('#sd-play', { timeout: 3000 }).catch(() => 0); await p.waitForTimeout(1200);
    ok('13d no canvas: Play plays the verified clip', await p.evaluate(() => { const a = document.querySelector('#sd-view audio'); return !!a && !a.paused && a.currentTime > 0.5; }));
    await ctx.close(); }
  for (const [name, opts, re] of [['FLAC wrong bytes', { flac: r => r.fulfill({ contentType: 'audio/flac', body: Buffer.concat([FLAC_B, Buffer.from([0])]) }) }, /audio file does not match/],
    ['PNG wrong bytes', { grid: r => r.fulfill({ contentType: 'image/png', body: pngWith(() => 50) }) }, /spectrogram file does not match/]]) {
    const { p, ctx } = await page(b, { ...opts, init: noCanvas }); await p.click('#sd-open'); await settle(p); const s = await st(p);
    ok(`13e no canvas + ${name}: still a clean failure (no invented numbers)`, failed(s, re), s); await ctx.close(); }
  { const { p, ctx } = await page(b, { js: js => modJS(js, [['const SUMMARY = [[341,122]', 'const SUMMARY = [[341,123]']]) }); await p.click('#sd-open'); await settle(p); const s = await st(p);
    ok('13f a summary that disagrees with the decoded grid fails cleanly', failed(s, /does not match its summary/), s); await ctx.close(); }
  // 15. R2: nothing exposed and nothing operable before the commit (audio readiness held)
  const hold = () => { window.__held = []; Object.defineProperty(HTMLMediaElement.prototype, 'oncanplay', { configurable: true, set(f) { this.__cp = f; if (f) window.__held.push(this); }, get() { return this.__cp; } }); };
  { const { p, ctx } = await page(b, { init: hold }); await p.click('#sd-open'); await p.waitForFunction(() => window.__held && window.__held.length > 0, null, { timeout: 15000 });
    const before = await p.evaluate(() => { const v = document.getElementById('sd-view'), r = v.getBoundingClientRect(); const top = document.elementFromPoint(r.left + 20, r.top + 40);
      return { st: window.__sgSoundState.state, hidden: v.hidden, vis: getComputedStyle(v).visibility, inert: v.inert, play: document.getElementById('sd-play')?.disabled, stop: document.getElementById('sd-stop')?.disabled, vol: document.getElementById('sd-vol')?.disabled,
        hit: !!(top && v.contains(top)), btnHidden: document.getElementById('sd-open').hidden }; });
    ok('15a while loading: the view is not exposed (hidden or invisible and inert), controls disabled, not hit-testable', before.st === 'loading' && (before.hidden || (before.vis === 'hidden' && before.inert)) && before.play && before.stop && before.vol && !before.hit && !before.btnHidden, before);
    await p.waitForFunction(() => window.__held.every(a => a.readyState >= 2), null, { timeout: 15000 });
    await p.evaluate(() => window.__held.forEach(a => a.__cp && a.__cp())); await settle(p);
    const after = await p.evaluate(() => ({ st: window.__sgSoundState.state, vis: getComputedStyle(document.getElementById('sd-view')).visibility, inert: document.getElementById('sd-view').inert, play: document.getElementById('sd-play').disabled }));
    ok('15b at the commit: exposed, operable, ready', after.st === 'ready' && after.vis === 'visible' && !after.inert && !after.play, after);
    await ctx.close(); }
  // 16. R1: audio readiness arriving after the absolute deadline, before the timer callback, is not adopted
  { const { p, ctx } = await page(b, { init: hold }); await p.click('#sd-open'); await p.waitForFunction(() => window.__held && window.__held.length > 0, null, { timeout: 15000 });
    await p.evaluate(() => { window.__skew = 30000; window.__held.forEach(a => a.__cp && a.__cp()); }); await settle(p);
    const s = await st(p); const ha = await p.evaluate(() => window.__sgSoundState.hasAudio);
    ok('16a late readiness (clock past 20 s, timer not yet run): visual-only, audio not adopted, released', s.st === 'visual-only' && s.audio === 'unavailable' && !ha && s.audios === 0 && s.urls.made === s.urls.revoked && /did not become ready within 20 seconds/.test(s.status), s);
    await ctx.close(); }
  // 17. R3: leaving and coming back
  const leftOK = s => s.st === 'idle' && s.hidden && s.empty && !s.btnHidden && s.btn === 'Show the recording again' && /Released when you left/.test(s.status) && s.audios === 0 && s.urls.made === s.urls.revoked;
  { const { p, ctx } = await page(b); await p.route(/blank-away\.html/, r => r.fulfill({ contentType: 'text/html', body: '<!doctype html><title>away</title><p>away</p>' }));
    await p.click('#sd-open'); await settle(p); await p.click('#sd-play'); await p.waitForTimeout(500);
    await p.goto(`${BASE}/blank-away.html`); await p.goBack(); await p.waitForTimeout(800);
    const persisted = await p.evaluate(() => (window.__ps || []).includes(true)); const s = await st(p);
    const playing = await p.evaluate(() => [...document.querySelectorAll('audio')].some(a => !a.paused));
    ok(`17a real navigation away and Back (restored from history cache: ${persisted}): truthful, nothing playing, Open works`, (persisted ? leftOK(s) : (s.st === undefined && /Nothing is fetched/.test(s.status))) && !playing, [persisted, s]);
    console.log(`note: 17a Back restored from the history cache: ${persisted}`);
    await p.click('#sd-open'); await settle(p); ok('17b after Back, opening again reaches ready', (await st(p)).st === 'ready'); await ctx.close(); }
  for (const kind of ['ready', 'visual-only', 'loading']) {
    const { p, ctx } = await page(b, { init: kind === 'loading' ? hold : kind === 'visual-only' ? () => { HTMLMediaElement.prototype.canPlayType = () => ''; } : undefined });
    await p.click('#sd-open'); if (kind === 'loading') await p.waitForFunction(() => window.__held && window.__held.length > 0, null, { timeout: 15000 }); else await settle(p);
    ok(`17c ${kind}: state before leaving`, (await st(p)).st === kind);
    await p.evaluate(() => { dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })); dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })); });
    if (kind === 'loading') await p.evaluate(() => window.__held.forEach(a => a.__cp && a.__cp()));
    await p.waitForTimeout(400); const s = await st(p);
    ok(`17d ${kind}: after pagehide/pageshow (persisted) the page offers a working Open again and holds nothing`, leftOK(s), s);
    await p.click('#sd-open'); if (kind === 'loading') await p.evaluate(() => { const t = setInterval(() => window.__held.forEach(a => a.__cp && a.__cp()), 100); setTimeout(() => clearInterval(t), 8000); });
    await settle(p); ok(`17e ${kind}: Open again settles`, ['ready', 'visual-only'].includes((await st(p)).st)); await ctx.close(); }
  { let go = null; const { p, ctx } = await page(b, { mod: r => { go = () => r.fulfill({ contentType: 'application/javascript', body: jsServed }).catch(() => 0); } });
    await p.click('#sd-open'); await p.waitForTimeout(300);
    await p.evaluate(() => { dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })); dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })); });
    const m = await p.evaluate(() => ({ dis: document.getElementById('sd-open').disabled, txt: document.getElementById('sd-open').textContent, st: document.getElementById('sd-status').textContent }));
    ok('17f left while the module was loading: Try again enabled, says it stopped', !m.dis && m.txt === 'Try again' && /Stopped when you left/.test(m.st), m);
    go && go(); await p.waitForTimeout(800);
    ok('17g the late module does not open the panel by itself', await p.evaluate(() => !window.__sgSoundState || window.__sgSoundState.state === 'idle'));
    await p.click('#sd-open'); await settle(p); ok('17h Try again then reaches ready', (await st(p)).st === 'ready'); await ctx.close(); }
  // 14. widths
  for (const w of [360, 768, 1365]) { const { p, ctx } = await page(b, { w }); await p.click('#sd-open'); await settle(p);
    await p.evaluate(() => document.querySelectorAll('#sd-view details').forEach(d => d.open = true));
    const m = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, cvw: document.getElementById('sd-canvas').width }));
    ok(`14 width ${w}: no sideways scroll; picture drawn`, m.sw <= m.cw && m.cvw > 0, m); await ctx.close(); }
  await b.close();
  console.log(`signals-sound-ui: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e); process.exit(1); });
