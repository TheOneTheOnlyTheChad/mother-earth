/* Signals page, section 3 (Ocean swell) — signals-ui preview, 1 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules node phase1/signals-ui.test.cjs [base-url]
 *   (static server on the repo, default 127.0.0.1:8899; external hosts blocked)
 * Expected values come from the committed asset read here with Node, and from the source facts in the proposal
 * (19 Oct 19:10 maximum, 20 Oct 14:10 missing), not from the page's own code. Colours are recomputed here independently.
 * BREAK=<name> edits the served signals.js; the edit must apply (else exit 2) and the suite must fail:
 *   eager-load  no-hash  fill-gap  no-gap-draw  colour-scale  period-peak  late-prep  timer-only  commit-first  loose-meta  loose-grid  raf-loop
 *   (late-prep and commit-first put back the two faults GPT reproduced on 1 Dec 2026: R1 and R2) */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const ASSET_PATH = 'assets/signals/swell/ndbc41025-2026-10-18_24-R1.json';
const RAW = fs.readFileSync(path.join(ROOT, ASSET_PATH)), A = JSON.parse(RAW), PIN = crypto.createHash('sha256').update(RAW).digest('hex');
const JS = fs.readFileSync(path.join(ROOT, 'signals.js'), 'utf8');
const BREAKS = {   // each: one or more [pattern, replacement] edits of the served signals.js
  'eager-load': [["openBtn.addEventListener('click', load);", "openBtn.addEventListener('click', load); load();"]],
  'no-hash': [["if (digest !== PIN) throw new Error('the file does not match its fingerprint');", '']],
  'fill-gap': [["      S.data = a;\n", "      a.s = a.s.map(r => r || new Array(46).fill(0)); S.data = a;\n"]],   // missing half-hour turned into zeros
  'no-gap-draw': [["S.data.s.forEach((r, i) => { if (r !== null) return;", "S.data.s.forEach((r, i) => { if (true) return;"]],
  'colour-scale': [['const LO = 0.01, HI = 50;', 'const LO = 0.1, HI = 20;']],
  'period-peak': [["row.forEach((v, j) => { m0 += v * S.data.bw[j]; if (v > best)", "row.forEach((v, j) => { m0 += v * S.data.bw[j]; if (S.axis === 'T') v = v * S.data.freq[j] * S.data.freq[j] * 1e6; if (v > best)"]],
  // R1's original fault: expiry does not retire the load, and later steps only check the token
  'late-prep': [["    S.token++; S.state = 'failed';", "    S.state = 'failed';"], ["const gate = () => { if (!alive()) return false; if (!inTime()) { fail(token, LATE); return false; } return true; };", "const gate = () => token === S.token;"]],
  'timer-only': [["const inTime = () => performance.now() - t0 <= DEADLINE_MS;", "const inTime = () => true;"]],   // no elapsed-clock check before commit
  // R2's original fault: ready is set before presentation, and a presentation error is swallowed
  'commit-first': [["      view.hidden = false;\n      try { renderCard(); drawNow(); }", "      S.state = 'ready'; view.hidden = false; openBtn.hidden = true;\n      try { renderCard(); drawNow(); }"]],
  'loose-meta': [["bad('the source details are incomplete');", '0;']],
  'loose-grid': [["bad('band grid differs from the supported NDBC bands');", '0;']],
  'raf-loop': [["const S = { state: 'idle',", "(function spin() { requestAnimationFrame(spin); })(); const S = { state: 'idle',"]],
};
if (BREAK && !BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let jsServed = JS;
if (BREAK) { for (const [a, z] of BREAKS[BREAK]) { const before = jsServed; jsServed = jsServed.replace(a, z); if (jsServed === before) { console.log(`BREAK ${BREAK} did not apply: ${String(a).slice(0, 60)}`); process.exit(2); } } console.log(`BREAK applied (pattern found): ${BREAK}`); }
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 300) : ''); } };

// independent expectations
const slotIdx = s => (Date.parse(s) - Date.parse(A.slot0)) / 60000 / 30;
const MAX_I = slotIdx('2026-10-19T19:10Z'), GAP_I = slotIdx('2026-10-20T14:10Z');
const hm0 = r => 4 * Math.sqrt(r.reduce((t, v, j) => t + v * A.bw[j], 0));
const VIR = ['#440154', '#472c7a', '#3b518b', '#2c718e', '#21908d', '#27ad81', '#5cc863', '#aadc32', '#fde725'];
const rgb = v => { const t = Math.min(1, Math.max(0, (Math.log10(v) + 2) / (Math.log10(50) + 2))), x = t * 8, i = Math.min(7, Math.floor(x)), f = x - i;
  const c = k => Math.round(parseInt(VIR[i].substr(k, 2), 16) + (parseInt(VIR[i + 1].substr(k, 2), 16) - parseInt(VIR[i].substr(k, 2), 16)) * f); return [c(1), c(3), c(5)]; };
const near = (a, b, tol = 3) => a && b && a.every((v, k) => Math.abs(v - b[k]) <= tol);

async function page(b, opts = {}) {
  const ctx = await b.newContext({ viewport: { width: opts.w || 1280, height: 900 }, reducedMotion: opts.reduced ? 'reduce' : 'no-preference' });
  const p = await ctx.newPage(); const log = { asset: 0, raf: 0, errs: [] }; p.on('pageerror', e => log.errs.push(String(e)));
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|unpkg|jsdelivr|ndbc|weather\.gov/, r => r.abort());
  await p.route(/signals\.js(\?|$)/, r => r.fulfill({ contentType: 'application/javascript', body: opts.js ? opts.js(jsServed) : jsServed }));
  await p.route(/ndbc41025-2026-10-18_24-R1\.json/, async r => { log.asset++; if (opts.asset) return opts.asset(r, log); r.fulfill({ contentType: 'application/json', body: RAW }); });
  if (opts.init) await p.addInitScript(opts.init);
  await p.addInitScript(() => { const o = window.requestAnimationFrame.bind(window); window.__raf = 0; window.requestAnimationFrame = f => { window.__raf++; return o(f); }; });
  // record whether the load button was ever hidden (it is hidden only on a committed success): a failure must never pass through "ready"
  await p.addInitScript(() => { window.__btnHiddenSeen = false; addEventListener('DOMContentLoaded', () => { const bt = document.getElementById('sw-open');
    new MutationObserver(() => { if (bt.hidden) window.__btnHiddenSeen = true; }).observe(bt, { attributes: true, attributeFilter: ['hidden'] }); }); });
  await p.goto(`${BASE}/signals.html?design=full`); return { p, ctx, log };
}
const ready = p => p.waitForFunction(() => window.__signals && window.__signals.state !== 'loading' && window.__signals.state !== 'idle', null, { timeout: 30000 });
const pix = (p, i, f) => p.evaluate(([i, f]) => { const cv = document.getElementById('sw-canvas'), cx = cv.getContext('2d'), S = window.__signals, n = S.data.nslots, w = cv.width, h = cv.height;
  const x = Math.floor((i + 0.5) * w / n), y = Math.floor(h - (f - 0.03) / (0.495 - 0.03) * h); return [...cx.getImageData(x, y, 1, 1).data].slice(0, 3); }, [i, f]);

(async () => {
  const b = await chromium.launch();
  // 1. before any action
  { const { p, ctx, log } = await page(b); await p.waitForTimeout(800);
    const m = await p.evaluate(() => ({ st: window.__signals.state, hidden: document.getElementById('sw-view').hidden, status: document.getElementById('sw-status').textContent,
      items: [...document.querySelectorAll('#sg-list > li')].map(li => li.firstChild.nextSibling ? li.textContent.replace(/\s+/g, ' ').trim() : ''), sub: [...document.querySelectorAll('.sg-sub li')].map(l => l.textContent.trim()),
      ctrls: [...document.querySelectorAll('#sg-list a, #sg-list button, #sg-list input')].map(a => a.getAttribute('href')), audio: document.querySelectorAll('audio,video').length,
      cur: document.querySelector('.tabs a[aria-current="page"]').getAttribute('href'), clock: !!document.querySelector('.top .clock') }));
    ok('1a no asset request before the visitor asks', log.asset === 0, log.asset);
    ok('1b state idle, view hidden, status says nothing fetched', m.st === 'idle' && m.hidden && /Nothing is fetched/.test(m.status), m);
    const spec = fs.readFileSync(path.join(ROOT, 'docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md'), 'utf8');
    const heads = [...spec.matchAll(/^## (\d+)\. (.+)$/gm)].map(x => [x[1], x[2]]);
    ok('1c twelve catalogue labels equal the spec headings, in order', heads.length === 12 && heads.every(([n, t], k) => m.items[k].startsWith(`${n}. ${t}`)), [heads.length, m.items.slice(0, 2)]);
    ok('1d 12A and 12B listed separately; (since the section 12A preview, 7 Dec 2026) 12A available as a historical continuum image; 12B as a historical replay', m.sub.length === 2 && m.sub[0] === '12A. Radio astronomy available: historical continuum image (one field)'
      && m.sub[1] === '12B. Gravitational waves available: historical replay (one event, two detectors)', m.sub);
    ok('1e catalogue controls: (since the section 1 preview, 3 Dec 2026) section 1, (since the section 2 preview, 4 Dec 2026) section 2, section 3, (since the section 4 preview, 1 Dec 2026) section 4, (since the section 5 preview, 2 Dec 2026) section 5, (since the section 6 preview, 2 Dec 2026) section 6, (since the section 7 preview, 4 Dec 2026) section 7, (since the section 8 preview, 4 Dec 2026) section 8, (since the section 9 preview, 4 Dec 2026) section 9 (magnetic field), (since the section 10 preview, 3 Dec 2026) section 10, (since the section 11 preview, 6 Dec 2026) section 11 (reference only), (since the section 12A preview, 7 Dec 2026) 12A and (since the section 12B preview, 5 Dec 2026) 12B', JSON.stringify(m.ctrls) === '["#em","#spectral","#swell","#sound","#calls","#seismic","#infrasound","#schumann","#magnetic","#solar","#radio","#radioastro","#gw"]', m.ctrls);
    ok('1f no audio or video element before anything is opened', m.audio === 0);
    ok('1g Signals tab marked current; no clock on this page', m.cur === 'signals.html' && !m.clock, m);
    await ctx.close(); }
  // 2. load, values, colours, selection, gap, period axis, no loop
  { const { p, ctx, log } = await page(b); await p.click('#sw-open'); await ready(p);
    const m = await p.evaluate(() => ({ st: window.__signals.state, why: window.__signals.why, sel: window.__signals.sel, read: document.getElementById('sw-read').textContent, time: document.getElementById('sw-time').textContent,
      rows: document.querySelectorAll('#sw-tbody tr').length, btnHidden: document.getElementById('sw-open').hidden, vt: document.getElementById('sw-slider').getAttribute('aria-valuetext'), card: document.getElementById('sw-card').textContent }));
    ok('2a ready after one request', m.st === 'ready' && log.asset === 1, [m.st, m.why, log.asset]);
    ok('2b default selection is the computed maximum, 19 Oct 19:10 UTC', m.sel === MAX_I && /19 Oct 2026, 19:10 UTC/.test(m.time), [m.sel, m.time]);
    ok('2c readouts: Hm0 4.9 m and peak period 12.9 s, labelled computed', /4\.9 m/.test(m.read) && /12\.9 s/.test(m.read) && /0\.0775 Hz/.test(m.read) && /computed by Mother Earth/.test(m.read), m.read);
    ok('2d independent Hm0 at the maximum rounds to 4.9', hm0(A.s[MAX_I]).toFixed(1) === '4.9');
    ok('2e table lists 46 bands', m.rows === 46, m.rows);
    ok('2f slider value text names time and readouts', /Hm0 4\.9 m, peak period 12\.9 s/.test(m.vt), m.vt);
    ok('2g record card carries source, sha and licence', /c540e00cedc1/.test(m.card) && /public domain/.test(m.card) && /not a measured buoy position/.test(m.card), m.card.slice(0, 120));
    const tv = await p.evaluate(() => [...document.querySelectorAll('#sw-tbody tr')].map(tr => tr.lastElementChild.textContent));
    ok('2h table values equal the asset at the selection (0.00 marked reported)', A.s[MAX_I].every((v, j) => v > 0 ? tv[j] === v.toFixed(2) : /^0\.00 \(reported as 0\.00\)/.test(tv[j])), tv.slice(0, 4));
    // colours: positive cell, reported-zero cell, gap
    const j46 = A.freq.indexOf(0.0775), cMax = await pix(p, MAX_I, 0.0775);
    ok('2i colour of 46.47 m²/Hz follows the fixed log scale', near(cMax, rgb(A.s[MAX_I][j46])), [cMax, rgb(A.s[MAX_I][j46])]);
    let zi = -1, zf = 0; for (let i = 0; i < 336 && zi < 0; i++) if (A.s[i]) for (let j = 0; j < 46; j++) if (A.s[i][j] === 0) { zi = i; zf = A.freq[j]; break; }
    const cZero = await pix(p, zi, zf);
    ok('2j reported-zero cell drawn in its own grey', near(cZero, [0x5a, 0x63, 0x72]), [zi, zf, cZero]);
    const mid = A.freq[20]; const lowC = await pix(p, 3, mid); const lowV = A.s[3][20];
    ok('2k another positive cell matches the fixed scale', lowV > 0 ? near(lowC, rgb(lowV)) : near(lowC, [0x5a, 0x63, 0x72]), [lowV, lowC, rgb(lowV || 1)]);
    const gapC = [await pix(p, GAP_I, 0.25), await pix(p, GAP_I, 0.27)];
    ok('2l the missing half-hour is drawn as the missing pattern, not data', gapC.every(c => near(c, [0x11, 0x16, 0x1f]) || near(c, [0x2b, 0x34, 0x42])), gapC);
    // keyboard to the gap: Home, PageUp x2, ArrowRight x28
    await p.focus('#sw-slider'); await p.keyboard.press('Home'); await p.keyboard.press('PageUp'); await p.keyboard.press('PageUp'); for (let k = 0; k < 28; k++) await p.keyboard.press('ArrowRight');
    const g = await p.evaluate(() => ({ sel: window.__signals.sel, vt: document.getElementById('sw-slider').getAttribute('aria-valuetext'), read: document.getElementById('sw-read').textContent, rows: document.querySelectorAll('#sw-tbody tr').length, focus: document.activeElement.id }));
    ok('2m keyboard reaches 20 Oct 14:10 and keeps focus', g.sel === GAP_I && g.focus === 'sw-slider', g);
    ok('2n the gap is announced and read as missing, nothing filled', /no record in the source file/.test(g.vt) && /Missing/.test(g.read) && g.rows === 0, g);
    await p.keyboard.press('End'); ok('2o End selects the last half-hour', (await p.evaluate(() => window.__signals.sel)) === 335);
    // pointer selection
    const bx = await p.locator('#sw-slider').boundingBox(); await p.mouse.click(bx.x + bx.width * (MAX_I + 0.5) / 336, bx.y + 20);
    ok('2p clicking the picture selects that half-hour', (await p.evaluate(() => window.__signals.sel)) === MAX_I);
    // period axis keeps per-Hz density and the same peak period
    await p.check('input[name="sw-axis"][value="T"]');
    const t = await p.evaluate(() => ({ read: document.getElementById('sw-read').textContent, title: document.querySelector('#sw-spec title').textContent, note: document.getElementById('sw-specnote').textContent, lab: [...document.querySelectorAll('#sw-spec text.al')].map(x => x.textContent).join('|') }));
    ok('2q period axis: per-Hz density stated, unit m²/Hz kept', /per-Hz density on a period axis/.test(t.title) && /m²\/Hz/.test(t.lab) && /still per Hz/.test(t.lab) && /not converted/.test(t.note), t);
    ok('2r peak period unchanged by the axis choice', /12\.9 s/.test(t.read) && /4\.9 m/.test(t.read), t.read);
    await p.check('input[name="sw-axis"][value="f"]');
    // no loop: idle rAF count over 1.5 s
    const r0 = await p.evaluate(() => window.__raf); await p.waitForTimeout(1500); const r1 = await p.evaluate(() => window.__raf);
    ok('2s no animation loop when idle', r1 - r0 === 0, r1 - r0);
    ok('2t no audio or video element after loading', (await p.evaluate(() => document.querySelectorAll('audio,video').length)) === 0);
    await ctx.close(); }
  // 3. failures leave nothing drawn
  const failedView = p => p.evaluate(() => ({ st: window.__signals.state, why: window.__signals.why, hidden: document.getElementById('sw-view').hidden, rows: document.querySelectorAll('#sw-tbody tr').length,
      status: document.getElementById('sw-status').textContent, btn: document.getElementById('sw-open').textContent, btnHidden: document.getElementById('sw-open').hidden, btnOff: document.getElementById('sw-open').disabled,
      read: document.getElementById('sw-read').textContent, card: document.getElementById('sw-card').textContent }));
  const isClean = m => m.st === 'failed' && m.hidden && m.rows === 0 && !m.read && /Nothing is shown/.test(m.status) && m.btn === 'Try again' && !m.btnHidden && !m.btnOff && /Loaded with the observation/.test(m.card);
  const failCase = async (name, opts, re, tag = '3') => { const { p, ctx, log } = await page(b, opts); await p.click('#sw-open'); await ready(p); await p.waitForTimeout(opts.settle || 0);
    const m = await failedView(p), seen = await p.evaluate(() => window.__btnHiddenSeen);
    ok(`${tag} ${name}: failed state, nothing shown, retry offered and enabled, never shown as loaded, no page error`, isClean(m) && re.test(m.why) && !seen && log.errs.length === 0, [m, seen, log.errs]);
    return { p, ctx, log }; };
  { const { ctx } = await failCase('HTTP 404', { asset: r => r.fulfill({ status: 404, body: 'no' }) }, /HTTP 404/); await ctx.close(); }
  { const { ctx } = await failCase('wrong fingerprint', { asset: r => r.fulfill({ contentType: 'application/json', body: RAW.toString().replace('46.47', '46.48') }) }, /fingerprint/); await ctx.close(); }
  for (const [nm, mut, re] of [['a missing record row', a => { a.s.pop(); }, /record count/], ['a negative value', a => { a.s[0][3] = -1; }, /bad value/], ['a string value', a => { a.s[1][2] = '1'; }, /bad value/], ['a broken band edge', a => { a.bw[5] = 0.006; }, /edges/], ['another observation id', a => { a.id = 'x'; }, /wrong observation/]]) {
    const a = JSON.parse(RAW); mut(a); const body = JSON.stringify(a), pin = crypto.createHash('sha256').update(body).digest('hex');
    const { ctx } = await failCase(`malformed (${nm}) with a matching pin`, { js: s => s.replace(PIN, pin), asset: r => r.fulfill({ contentType: 'application/json', body }) }, re); await ctx.close(); }
  // 4. deadline through the body, then the late response must not draw; then retry works
  { let release; const gate = new Promise(r => { release = r; });
    const { p, ctx } = await failCase('deadline (slow body)', { js: s => s.replace('const DEADLINE_MS = 20000;', 'const DEADLINE_MS = 1200;'), asset: async (r, log) => { if (log.asset === 1) { await gate; } try { await r.fulfill({ contentType: 'application/json', body: RAW }); } catch (e) {} } }, /longer than 20 seconds/);
    release(); await p.waitForTimeout(800);
    ok('4a a late response after the deadline draws nothing', (await p.evaluate(() => window.__signals.state)) === 'failed' && (await p.evaluate(() => document.getElementById('sw-view').hidden)));
    await p.click('#sw-open'); await ready(p);
    ok('4b retry after a failure loads and draws', (await p.evaluate(() => window.__signals.state)) === 'ready' && !(await p.evaluate(() => document.getElementById('sw-view').hidden)));
    await ctx.close(); }
  // 7. R1: the deadline covers the hash, parse and preparation; a stale load never changes the page
  const SHORT = s => s.replace('const DEADLINE_MS = 20000;', 'const DEADLINE_MS = 1000;');
  const slowDigest = ms => `(() => { const sub = crypto.subtle, d = sub.digest.bind(sub); let n = 0; sub.digest = (alg, buf) => { n++; const r = d(alg, buf); return ${ms} && n === 1 ? new Promise(res => setTimeout(() => res(r), ${ms})) : r; }; })()`;
  { const { p, ctx, log } = await page(b, { js: SHORT, init: slowDigest(2500) }); await p.click('#sw-open');
    await p.waitForTimeout(1500); const m1 = await failedView(p);
    ok('7a delayed hash: the deadline fails the load cleanly', isClean(m1) && /longer than 20 seconds/.test(m1.why), m1);
    await p.waitForTimeout(2200); const m2 = await failedView(p), dr = await p.evaluate(() => window.__signals.draws);
    ok('7b the late hash result afterwards changes nothing (no chart, retry still offered)', isClean(m2) && /longer than 20 seconds/.test(m2.why) && dr === 0 && log.errs.length === 0, [m2, dr, log.errs]);
    await ctx.close(); }
  { const busy = `(() => { const P = JSON.parse; JSON.parse = function (s, r) { if (typeof s === 'string' && s.length > 50000) { const t = performance.now(); while (performance.now() - t < 1600) {} } return P.call(this, s, r); }; })()`;
    const { p, ctx, log } = await page(b, { js: SHORT, init: busy }); await p.click('#sw-open'); await p.waitForTimeout(2500); const m = await failedView(p);
    ok('7c synchronous work running past the deadline is caught by the clock check before commit', isClean(m) && /longer than 20 seconds/.test(m.why) && log.errs.length === 0, [m, log.errs]);
    await ctx.close(); }
  { const { p, ctx, log } = await page(b, { js: SHORT, init: slowDigest(3000) }); await p.click('#sw-open');
    await p.waitForTimeout(1300); ok('7d first load failed at the deadline', (await p.evaluate(() => window.__signals.state)) === 'failed');
    await p.click('#sw-open'); await ready(p); await p.waitForTimeout(500); const s1 = await p.evaluate(() => ({ st: window.__signals.state, draws: window.__signals.draws, status: document.getElementById('sw-status').textContent, btn: document.getElementById('sw-open').hidden }));
    ok('7e retry while the first preparation is unresolved loads and draws', s1.st === 'ready' && s1.btn && /^Loaded/.test(s1.status), s1);
    await p.waitForTimeout(2500); const s2 = await p.evaluate(() => ({ st: window.__signals.state, draws: window.__signals.draws, status: document.getElementById('sw-status').textContent, btn: document.getElementById('sw-open').hidden, hidden: document.getElementById('sw-view').hidden }));
    ok('7f the first load completing late leaves the retry\'s page alone', s2.st === 'ready' && s2.draws === s1.draws && s2.status === s1.status && s2.btn && !s2.hidden && log.errs.length === 0, [s1, s2, log.errs]);
    await ctx.close(); }
  // 8. R2: bad metadata, an unsupported grid or unit, or a drawing error fail cleanly with a working retry
  const pinned = mut => { const a = JSON.parse(RAW); mut(a); const body = JSON.stringify(a); return { js: s => s.replace(PIN, crypto.createHash('sha256').update(body).digest('hex')), asset: r => r.fulfill({ contentType: 'application/json', body }) }; };
  { const { ctx } = await failCase('station missing (null) with a matching pin', pinned(a => { a.source.station = null; }), /source details/, '8a'); await ctx.close(); }
  { const { ctx } = await failCase('licence missing with a matching pin', pinned(a => { delete a.source.licence; }), /source details/, '8b'); await ctx.close(); }
  { const { ctx } = await failCase('band grid shifted by 0.005 Hz (still contiguous) with a matching pin', pinned(a => { a.freq = a.freq.map(f => f + 0.005); }), /band grid/, '8c'); await ctx.close(); }
  { const { ctx } = await failCase('unit changed with a matching pin', pinned(a => { a.unit = 'm2/s'; }), /unit/, '8d'); await ctx.close(); }
  { const { ctx } = await failCase('a drawing exception during the first presentation', { init: () => { CanvasRenderingContext2D.prototype.fillRect = function () { throw new Error('injected draw failure'); }; } }, /could not be shown/, '8e'); await ctx.close(); }
  { const { p, ctx, log } = await page(b); await p.click('#sw-open'); await ready(p);
    await p.evaluate(() => { CanvasRenderingContext2D.prototype.fillRect = function () { throw new Error('injected redraw failure'); }; });
    await p.setViewportSize({ width: 900, height: 900 }); await p.waitForTimeout(600); const m = await failedView(p);
    ok('8f a drawing exception on a later redraw fails cleanly too', isClean(m) && /could not be shown/.test(m.why) && log.errs.length === 0, [m, log.errs]);
    await ctx.close(); }
  // 5. without canvas the meaning stays
  { const { p, ctx } = await page(b, { init: () => { HTMLCanvasElement.prototype.getContext = () => null; } }); await p.click('#sw-open'); await ready(p);
    const m = await p.evaluate(() => ({ st: window.__signals.state, note: document.getElementById('sw-cvnote').textContent, read: document.getElementById('sw-read').textContent, rows: document.querySelectorAll('#sw-tbody tr').length }));
    ok('5 without canvas: readings and table remain, note says so', m.st === 'ready' && /can’t be drawn/.test(m.note) && /4\.9 m/.test(m.read) && m.rows === 46, m);
    await ctx.close(); }
  // 6. widths: no sideways scroll with everything open
  for (const w of [320, 360, 390, 600, 768, 1024, 1280, 1440]) { const { p, ctx } = await page(b, { w, reduced: w === 390 }); await p.click('#sw-open'); await ready(p);
    const gp = [await pix(p, GAP_I, 0.25), await pix(p, GAP_I, 0.27)];
    ok(`6 ${w}px: the missing half-hour stays visible`, gp.every(c => near(c, [0x11, 0x16, 0x1f]) || near(c, [0x2b, 0x34, 0x42])), gp);
    await p.evaluate(() => { document.getElementById('sw-tablebox').open = true; document.querySelector('.sg-about').open = true; }); await p.waitForTimeout(150);
    const m = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, W: innerWidth, anim: document.getAnimations().length, cv: document.getElementById('sw-canvas').getBoundingClientRect().width }));
    ok(`6 ${w}px: no sideways scroll, chart drawn, no running animations`, m.sw <= m.W && m.cv > 150 && m.anim === 0, m);
    await ctx.close(); }
  await b.close(); console.log(`signals-ui${BREAK ? ' [BREAK=' + BREAK + ']' : ''}: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
