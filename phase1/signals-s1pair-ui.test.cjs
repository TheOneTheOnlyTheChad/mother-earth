/* Signals §1, C7 radar: Sentinel-1A beside Landsat 9 (signals-s1pair.js) — branch preview, 15 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-s1pair-ui.test.cjs [base-url]
 *   (static server on the repo, default 127.0.0.1:8899; external hosts blocked; Chromium)
 * Contract: docs/concepts/SIGNALS-C7-RADAR-ASSESSMENT.md rev 2.2 §5-§9 with amendment A1, and Chad's preview go (15 Dec 2026):
 * ranges frozen VV -23.72...+1.98 dB, VH -45.07...-7.06 dB, separate labelled scales; both views at q80; VV first, VH on selection.
 * Caps: module ≤ 15,000 B; VV picture ≤ 240,000 B; VH picture ≤ 260,000 B (Chad); each reasons ≤ 8,000 B; table ≤ 8,000 B;
 * SOURCE.json ≤ 6,500 B; first use (module + table + VV + VV reasons) ≤ 275,000 B in 4 requests; selecting VH (picture + reasons)
 * ≤ 268,000 B in 2 requests (Chad); same-page reopen ≤ 280,000 B in ≤ 3 requests (Chad); signals.html and sources.html growth
 * ≤ 2,500 B each. signals-landsat.js, signals-s2pair.js and their data unchanged.
 * Canvas expectations are recomputed in the page from the committed files (own fetch and decode), never from the module.
 * BREAK=<name> edits the served module (BREAKS) or loader (HTML_BREAKS); the edit must apply (else exit 2) and the suite must fail. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'), { execSync } = require('child_process');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const DIR = 'assets/signals/s1pair/', MAIN = '3b0b531d', S2DIR = 'assets/signals/s2pair/', LDIR = 'assets/signals/landsat/';
const SRC = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + 'SOURCE.json'))), TB = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + 'places.json')));
const JS = fs.readFileSync(path.join(ROOT, 'signals-s1pair.js'), 'utf8'), HTML = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const git = f => execSync(`git -C ${ROOT} show ${MAIN}:${f}`, { maxBuffer: 1 << 26 });
const CAP = { module: 16500,   /* Chad's accepted cap, 17 Dec 2026 (SIGNALS tiles) */ first: 275000, vh: 268000, reopen: 280000, vvPic: 240000, vhPic: 260000, reasons: 8000, table: 8000, source: 6500, html: 2500, sources: 2500 };
const FIRST = ['vv-60m.webp', 'reasons-vv-60m.png', 'places.json'], VHF = ['vh-60m.webp', 'reasons-vh-60m.png'];
const BREAKS = {
  'eager-load': [["window.__sgS1pair = Object.freeze({", "setTimeout(() => open(performance.now()), 0); window.__sgS1pair = Object.freeze({"]],
  'vh-first': [["left = () => MS - (performance.now() - t0), v = 'vv';", "left = () => MS - (performance.now() - t0), v = 'vh';"]],
  'preload-vh': [["clearTimeout(timer); S.ctl = null; S.state = 'ready';", "clearTimeout(timer); S.ctl = null; S.state = 'ready'; compose('vh', new AbortController().signal, () => true);"]],
  'no-hash': [["if (await hex(b) !== sum)", "if (false)"]],
  'shared-reasons': [["if (!S.rb[v]) S.rb[v] = await get(`reasons-${v}-60m.png`, sig);\n  const und = await dec(S.rb[v],", "if (!S.rb.vv) S.rb.vv = await get(`reasons-vv-60m.png`, sig);\n  const und = await dec(S.rb.vv,"]],
  'same-scale': [["[lo, hi] = S.T.ranges[v]", "[lo, hi] = S.T.ranges.vv"]],
  'no-scale-warning': [[" The two views use different scales, so equal greys do not mean equal dB.", ""]],
  'no-noise-wording': [["consistent with a weak signal near the noise floor", "below the noise floor"]],
  'no-release': [["if (h.released || h.gen !== S.hgen || h.state !== 'ready') {", "if (false) {"]],
  'reasons-leak': [["return c; } finally { shut(und); }", "return c; } finally { }"]],
  'late-pick-adopted': [["const alive = () => gen === S.gen && S.sw === ctl && !ctl.signal.aborted && performance.now() - t0 <= MS;", "const alive = () => true;"]],
  'previous-lost': [["S.sw = null; note(e.message || 'it could not be loaded'); }", "S.sw = null; $('s1-cv').getContext('2d').clearRect(0, 0, CW, CH); note(e.message || 'it could not be loaded'); }"]],
  'second-eval': [["if (window.__sgS1pair) return;", ""]],
  'mark-off': [["x.arc(c + 0.5, r + 0.5, rad", "x.arc(c + 3.5, r + 0.5, rad"]],
  'no-final-deadline': [["if (!alive()) return; if (left() < 0) throw new Error(LATE);", "if (!alive()) return;"]],
  'canvas-kept': [["old.replaceWith(c); old.width = old.height = 0;", "old.replaceWith(c);"]],
  'budget-over': [["(() => {\n'use strict';", "(() => {\n'use strict';\n/*" + 'x'.repeat(400) + "*/"]],
};
const HTML_BREAKS = {
  'loader-enabled-early': [["const sync=d=>{if(window.__sgS1pair||s)return;const k=d&&!d.released?d.state:'idle';b.disabled=k!=='ready';", "const sync=d=>{if(window.__sgS1pair||s)return;const k='ready';b.disabled=false;"], ['id="s1-open" disabled>', 'id="s1-open">']],
  'loader-no-pagehide': [["addEventListener('pagehide',()=>{if(!s)return;g++;drop();sync(null)})})();</script>\n<script>(()=>{const b=document.getElementById('si-open')", "})();</script>\n<script>(()=>{const b=document.getElementById('si-open')"]],
};
if (BREAK && !BREAKS[BREAK] && !HTML_BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
const apply = (src, list) => { for (const [a, z] of list) { const b4 = src; src = src.replace(a, z); if (src === b4) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); } } return src; };
let jsServed = JS, htmlServed = HTML;
if (BREAKS[BREAK]) jsServed = apply(JS, BREAKS[BREAK]); if (HTML_BREAKS[BREAK]) htmlServed = apply(HTML, HTML_BREAKS[BREAK]);
if (BREAK) console.log(`BREAK applied: ${BREAK}`);
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };

// ---------- 0. static expectations
for (const [f, a] of Object.entries(SRC.assets)) { const b = fs.readFileSync(path.join(ROOT, DIR + f)); ok(`0a pin ${f}`, sha256(b) === a.sha256 && b.length === a.bytes && JS.includes(`"${f}":[${a.bytes},"${a.sha256}"]`)); }
ok('0b loader integrity matches signals-s1pair.js (any ?v= key; the tiles release re-keys it)', /s\.src='signals-s1pair\.js\?v=\d{12}';s\.integrity='/.test(HTML) && HTML.includes(`;s.integrity='${sri(JS)}'`));
ok(`0c module ≤ ${CAP.module} B (Chad's accepted cap, 17 Dec)`, Buffer.byteLength(jsServed) <= CAP.module, Buffer.byteLength(jsServed));
const sz = f => fs.statSync(path.join(ROOT, DIR + f)).size;
ok('0d VV picture ≤ 240,000 B, VH picture ≤ 260,000 B, each reasons ≤ 8,000 B, table ≤ 8,000 B, SOURCE.json ≤ 6,500 B',
  sz('vv-60m.webp') <= CAP.vvPic && sz('vh-60m.webp') <= CAP.vhPic && sz('reasons-vv-60m.png') <= CAP.reasons && sz('reasons-vh-60m.png') <= CAP.reasons && sz('places.json') <= CAP.table && sz('SOURCE.json') <= CAP.source);
const gHtml = Buffer.byteLength(htmlServed) - git('signals.html').length, gSrc = fs.statSync(path.join(ROOT, 'sources.html')).size - git('sources.html').length;
ok('0e signals.html growth against 3b0b531 > 0 and ≤ 2,500 B', gHtml > 0 && gHtml <= CAP.html, gHtml);
ok('0f sources.html growth against 3b0b531 > 0 and ≤ 2,500 B', gSrc > 0 && gSrc <= CAP.sources, gSrc);
console.log(`measured: signals.html +${gHtml} B, sources.html +${gSrc} B, module ${Buffer.byteLength(jsServed)} B`);
{ const base = git('signals.html').toString('utf8');
  const strip = s => s.replace(/    <div id="s1">[\s\S]*?<div class="sg-view" id="s1-view" hidden><\/div><\/div>\n/, '').replace(/\n<script>\(\(\)=>\{const b=document\.getElementById\('s1-open'\)[\s\S]*?<\/script>/, '');
  ok('0g signals.html outside the radar panel and its loader equals 3b0b531', strip(htmlServed) === base);
  const srcBase = git('sources.html').toString('utf8'), srcNow = fs.readFileSync(path.join(ROOT, 'sources.html'), 'utf8');
  ok('0h sources.html outside the new #signals-em-s1 paragraph equals 3b0b531', srcNow.replace(/\n  <p id="signals-em-s1">[\s\S]*?<\/p>/, '') === srcBase); }
// SIGNALS tiles RC (17 Dec 2026): a frozen-file identity gate is kept as a historical row (the original comparison, made on the file as
// released before the tiles release, from Git objects) plus a current successor: the file is that released file plus only the reviewed
// tiles lifecycle delta (phase1/signals/tiles/reviewed-deltas.json). Accepted size caps are Chad's (17 Dec).
const TD = require('./signals/tiles/reviewed-deltas.cjs'), REL = f => require('child_process').execFileSync('git', ['-C', ROOT, 'show', `${TD.BASE}:${f}`], { maxBuffer: 1 << 26 });   // the release before SIGNALS tiles
ok('0i (historical, as released before the tiles release) signals-landsat.js and signals-s2pair.js unchanged', ['signals-landsat.js', 'signals-s2pair.js'].every(f => sha256(REL(f)) === sha256(git(f))));
ok('0i (current successor) §1 and Sentinel-2C data unchanged; signals-landsat.js and signals-s2pair.js = their released files plus only the reviewed tiles delta', ['signals-landsat.js', 'signals-s2pair.js'].every(f => TD.reviewedOnly(f, REL(f), fs.readFileSync(path.join(ROOT, f))))
  && [LDIR, S2DIR].every(d => fs.readdirSync(path.join(ROOT, d)).every(f => sha256(fs.readFileSync(path.join(ROOT, d + f))) === sha256(git(d + f)))));
ok('0j table: eight places, six reason names, frozen ranges', TB.places.length === 8 && TB.reasons.length === 6 && JSON.stringify(TB.ranges) === JSON.stringify({ vv: [-23.72, 1.98], vh: [-45.07, -7.06] })
  && JSON.stringify(SRC.ranges_db) === JSON.stringify(TB.ranges) && SRC.encoder.webp_quality === 80);

const OPEN = [];
const blk = async (name, fn) => { try { await fn(); } catch (e) { ok(`${name}: block completed`, false, String(e.message).slice(0, 200)); } finally { for (const x of OPEN.splice(0)) await x.close().catch(() => {}); } };
async function page(o = {}) {
  const b = await chromium.launch(); OPEN.push(b);
  const p = await b.newPage({ viewport: { width: o.w || 1400, height: 900 } });
  const log = { mod: 0, a: [], bytes: {}, errs: [] };
  p.on('pageerror', e => log.errs.push(e.message));
  if (o.init) await p.addInitScript(o.init);
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis/, r => r.abort());
  let js = o.js || jsServed; const over = o.over || {};
  for (const [f, buf] of Object.entries(over)) { const a = SRC.assets[f]; js = js.split(`"${f}":[${a.bytes},"${a.sha256}"]`).join(`"${f}":[${buf.length},"${sha256(buf)}"]`); }
  const html = htmlServed.replace(/(s\.src='signals-s1pair\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(js)}'`);
  await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: html }));
  await p.route(/signals-s1pair\.js(\?|$)/, async r => { log.mod++; log.bytes.module = Buffer.byteLength(js); if (o.holdModule) await o.holdModule;
    try { await r.fulfill({ contentType: 'application/javascript', body: js }); } catch (e) { /* page gone */ } });
  await p.route(/assets\/signals\/s1pair\//, async r => { const f = r.request().url().split('/').pop().split('?')[0]; log.a.push(f);
    if (o.hold && o.hold[f]) await o.hold[f];
    if (o.netfail && o.netfail[f] > 0) { o.netfail[f]--; return r.abort('failed'); }
    if (o.http && o.http[f]) return r.fulfill({ status: o.http[f], body: 'unavailable' });
    let body = over[f] || fs.readFileSync(path.join(ROOT, DIR + f));
    if (o.tamper && o.tamper[f]) { body = Buffer.from(body); body[body.length - 30] ^= 1; }
    log.bytes[f] = (log.bytes[f] || 0) + body.length;
    try { await r.fulfill({ body, contentType: f.endsWith('.webp') ? 'image/webp' : f.endsWith('.png') ? 'image/png' : 'application/json' }); } catch (e) { /* aborted */ } });
  await p.goto(BASE + '/signals.html?design=full#em');
  return { b, p, log };
}
const CTRL = () => {
  window.__shift = 0; const pn = performance.now.bind(performance); performance.now = () => pn() + window.__shift;
  const st0 = window.setTimeout; window.setTimeout = (f, d, ...a) => st0(f, window.__fast && d >= 15000 ? 300 : d, ...a);
  const cib = window.createImageBitmap.bind(window); window.__bm = [];
  window.createImageBitmap = async (src, o) => { const bm = await cib(src, o); const rec = { t: src && src.type, closed: false, s1: /signals-s1pair\.js/.test(new Error().stack || '') }; window.__bm.push(rec);
    const c = bm.close.bind(bm); bm.close = () => { rec.closed = true; c(); };
    const h = rec.t === 'image/webp' ? window.__holdWebp : null; if (h) await h; return bm; };
  const ce = Document.prototype.createElement; window.__cv = [];
  Document.prototype.createElement = function (t, ...a) { const el = ce.call(this, t, ...a); if (String(t).toLowerCase() === 'canvas' && /signals-s1pair\.js/.test(new Error().stack || '')) window.__cv.push(el); return el; };
  const di = CanvasRenderingContext2D.prototype.drawImage;
  CanvasRenderingContext2D.prototype.drawImage = function (...a) { if (this.canvas && this.canvas.id === 's1-cv' && window.__jumpOnDraw) { window.__jumpOnDraw = false; window.__shift += 20001; } return di.apply(this, a); };
  const gc = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (...a) { if (this.id === 's1-mk' && window.__jumpOnMk) { window.__jumpOnMk = false; window.__shift += 20001; } return gc.apply(this, a); };
  window.__hold = k => { let r; window[k] = new Promise(z => { r = z; }); window[k + 'Rel'] = () => { window[k] = null; r(); }; };
};
const hold = () => { let r; const pr = new Promise(z => { r = z; }); pr.rel = r; return pr; };
const S1 = p => p.evaluate(() => { const s = window.__sgS1pairState; const g = id => document.getElementById(id);
  return { state: s ? s.state : 'none', view: s ? s.view : '', pics: s ? s.pics : [], retries: s ? s.retries : 0, dis: g('s1-open').disabled, hid: g('s1-open').hidden,
    btxt: g('s1-open').textContent, st: g('s1-status').textContent, root: g('s1-view').hidden, vs: g('s1-vs') ? g('s1-vs').textContent : '', vt: g('s1-vt') ? g('s1-vt').textContent : '',
    lo: g('s1-lo') ? g('s1-lo').textContent : '', hi: g('s1-hi') ? g('s1-hi').textContent : '',
    pressed: [...document.querySelectorAll('.s1-vb')].map(b => b.dataset.v + ':' + b.getAttribute('aria-pressed')).join(',') }; });
const hostReady = p => p.waitForFunction(() => window.__sgLandsatState && window.__sgLandsatState.state === 'ready', null, { timeout: 25000 });
const s1Settled = p => p.waitForFunction(() => window.__sgS1pairState && window.__sgS1pairState.state !== 'loading', null, { timeout: 25000 });
const s1View = (p, v) => p.waitForFunction(w => window.__sgS1pairState && window.__sgS1pairState.view === w && !/^Loading/.test(document.getElementById('s1-vs').textContent), v, { timeout: 25000 });
const openBoth = async p => { await p.click('#em-open'); await hostReady(p); await p.click('#s1-open'); await s1Settled(p); };
const pick = async (p, v) => { await p.click(`.s1-vb[data-v="${v}"]`); };
const COMPOSE = async v => {
  const dec = async f => { const r = await fetch('assets/signals/s1pair/' + f, { cache: 'no-cache' }); const bm = await createImageBitmap(await r.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
    const c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height; const x = c.getContext('2d'); x.drawImage(bm, 0, 0); bm.close(); return x.getImageData(0, 0, c.width, c.height).data; };
  const pic = await dec(v + '-60m.webp'), und = await dec(`reasons-${v}-60m.png`); const cv = document.getElementById('s1-cv');
  const got = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, r = { w: cv.width, h: cv.height, opaque: 0, bad: 0, under: 0, badUnder: 0 };
  for (let k = 0; k < got.length; k += 4) {
    if (pic[k + 3] === 255) { r.opaque++; if (got[k] !== pic[k] || got[k + 1] !== pic[k + 1] || got[k + 2] !== pic[k + 2] || got[k + 3] !== 255) r.bad++; }
    else if (und[k + 3] === 255) { r.under++; if (got[k] !== und[k] || got[k + 1] !== und[k + 1] || got[k + 2] !== und[k + 2] || got[k + 3] !== 255) r.badUnder++; }
    else if (got[k + 3] !== 0) r.badUnder++;
  }
  return r;
};
const sum = (log, fs_) => fs_.reduce((t, f) => t + (log.bytes[f] || 0), 0);
const fmt = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(2) + ' dB';

(async () => {
  await blk('block 1', async () => { const { p, log } = await page();
    let s = await S1(p);
    ok('1a before Landsat: button disabled, "Open the Landsat comparison first"', s.dis && /^Open the Landsat comparison first/.test(s.st), s);
    await p.click('#em-open'); await hostReady(p); await p.waitForTimeout(200); s = await S1(p);
    ok('1b host ready: button enabled, nothing fetched', !s.dis && log.mod === 0 && log.a.length === 0 && /four files, about 0\.25 MB; VH only when you choose it/.test(s.st), s);
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))); await p.waitForTimeout(100); s = await S1(p);
    ok('1c host pagehide: disabled, "Released"', s.dis && /Released/.test(s.st), s);
    ok('1d no radar request before the button', log.mod === 0 && log.a.length === 0); });

  // 2. first use (VV), VH on selection, cache, scales, readout
  await blk('block 2', async () => { const { p, log } = await page({ init: CTRL });
    await openBoth(p); let s = await S1(p);
    ok('2a first use: ready on VV, button hidden', s.state === 'ready' && s.view === 'vv' && s.hid && !s.root && s.pressed === 'vv:true,vh:false', s);
    ok('2b first use: exactly 4 requests (module, VV, its reasons, table); no VH', log.mod === 1 && JSON.stringify([...log.a].sort()) === JSON.stringify([...FIRST].sort()), log.a);
    const first = log.bytes.module + sum(log, FIRST); ok('2c first use ≤ 275,000 B', first <= CAP.first, first);
    console.log(`measured: first use ${first} B in ${1 + log.a.length} requests (module ${log.bytes.module}, ${FIRST.map(f => f + ' ' + log.bytes[f]).join(', ')})`);
    let r = await p.evaluate(COMPOSE, 'vv');
    ok('2d VV: 827 × 1,139; picture exact where opaque; its own reasons underneath', r.w === 827 && r.h === 1139 && r.bad === 0 && r.badUnder === 0 && r.under > 0, r);
    ok('2e VV scale labelled −23.72 to +1.98 dB, with the separate-scales warning', s.lo === fmt(-23.72) && s.hi === fmt(1.98) && /Grey scale for VV only: black −23\.72 dB to white \+1\.98 dB/.test(s.vt) && /equal greys do not mean equal dB/.test(s.vt), s);
    await p.waitForTimeout(1500); ok('2f VH not fetched until chosen', !log.a.some(f => /vh/.test(f)), log.a);
    const a0 = log.a.length; await pick(p, 'vh'); await s1View(p, 'vh'); s = await S1(p);
    const vhB = sum(log, VHF);
    ok('2g selecting VH: exactly 2 requests (picture, its reasons) ≤ 268,000 B', log.a.length - a0 === 2 && JSON.stringify(log.a.slice(a0).sort()) === JSON.stringify([...VHF].sort()) && vhB <= CAP.vh, { n: log.a.slice(a0), vhB });
    console.log(`measured: VH selection ${vhB} B in 2 requests (${VHF.map(f => f + ' ' + log.bytes[f]).join(', ')})`);
    r = await p.evaluate(COMPOSE, 'vh'); ok('2h VH composed with its own reasons', r.bad === 0 && r.badUnder === 0 && r.under > 0, r);
    ok('2i VH scale labelled −45.07 to −7.06 dB; buttons pressed state follows', s.lo === fmt(-45.07) && s.hi === fmt(-7.06) && /Grey scale for VH only: black −45\.07 dB to white −7\.06 dB/.test(s.vt) && s.pressed === 'vv:false,vh:true' && /VH radar picture/.test(await p.getAttribute('#s1-cv', 'aria-label')), s);
    const a1 = log.a.length; await pick(p, 'vv'); await s1View(p, 'vv'); await pick(p, 'vh'); await s1View(p, 'vh');
    ok('2j back and forth between cached views: no request', log.a.length === a1, log.a.slice(a1));
    const open = await p.evaluate(() => window.__bm.filter(x => x.s1 && !x.closed).map(x => x.t));
    ok('2k memory: ≤ 2 open view bitmaps, no open reasons bitmap', open.filter(t => t === 'image/webp').length <= 2 && !open.includes('image/png'), open);
    await p.click('.em-pl[data-i="2"]'); await p.waitForTimeout(150);
    const pl = TB.places[2], ro = await p.textContent('#s1-ro');
    ok('2l readout: place, both views’ dB and the VH zero-valued share', ro.includes(pl.place) && ro.includes(fmt(pl.vv)) && ro.includes(fmt(pl.vh)) && ro.includes(Math.round(pl.zvh * 100) + ' %'), ro.slice(0, 300));
    const mk = await p.evaluate(([r_, c_]) => { const d = document.getElementById('s1-mk').getContext('2d').getImageData(0, 0, 827, 1139).data; let n = 0, sx = 0, sy = 0;
      for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 0) { n++; sx += (i / 4) % 827; sy += Math.floor(i / 4 / 827); } return [sx / n, sy / n, c_ + 0.5, r_ + 0.5]; }, pl.cell);
    ok('2m mark centred on the 60 m cell holding the Landsat pixel centre', Math.abs(mk[0] - mk[2]) < 1 && Math.abs(mk[1] - mk[3]) < 1, mk);
    const txt = await p.textContent('#s1-view');
    ok('2n time, how-radar-sees, A1 qualification, offset and credit wording present', /about 33 hours after Landsat 9/.test(txt) && /not a change over time/.test(txt) && /5\.405 GHz/.test(txt) && /Layover isn’t masked/.test(txt)
      && /zeros included, converted to decibels after averaging/.test(txt) && /some upward bias remains/.test(txt) && /consistent with a weak signal near the noise floor/.test(txt)
      && /about 11 m in tested land windows; no shift applied/.test(txt) && /Contains modified Copernicus Sentinel data 2025/.test(txt) && /Copernicus WorldDEM-30 © DLR e\.V\. 2010-2014/.test(txt) && !/agree within/i.test(txt));
    ok('2o no page errors', log.errs.length === 0, log.errs); });

  // 3-5. faults
  await blk('block 3', async () => { const { p } = await page({ tamper: { 'vv-60m.webp': 1 } }); await openBoth(p); const s = await S1(p);
    ok('3a tampered VV: failed with the fingerprint reason, nothing shown, "Try again"', s.state === 'failed' && /fingerprint/.test(s.st) && s.root && s.btxt === 'Try again', s); });
  await blk('block 4', async () => { const bad = Buffer.from(JSON.stringify(Object.assign({}, TB, { places: TB.places.slice(0, 7) })));
    const { p } = await page({ over: { 'places.json': bad } }); await openBoth(p); const s = await S1(p);
    ok('4a schema tamper (pin rewritten): failed, wrong shape', s.state === 'failed' && /wrong shape/.test(s.st) && s.root, s); });
  await blk('block 5', async () => { const { p, log } = await page({ http: { 'vh-60m.webp': 404 } }); await openBoth(p);
    await pick(p, 'vh'); await p.waitForFunction(() => /^Still showing/.test(document.getElementById('s1-vs').textContent), null, { timeout: 25000 });
    const s = await S1(p), r = await p.evaluate(COMPOSE, 'vv');
    ok('5a VH 404: VV stays with its own label and scale; says VH failed', s.view === 'vv' && /^VV,/.test(s.vt) && s.lo === fmt(-23.72) && /Still showing VV: VH couldn’t be loaded/.test(s.vs) && r.bad === 0 && s.pressed === 'vv:true,vh:false', s);
    ok('5b an HTTP error is not retried', log.a.filter(f => f === 'vh-60m.webp').length === 1); });
  await blk('block 6', async () => { const { p } = await page({ netfail: { 'vv-60m.webp': 1 } }); await openBoth(p); const s = await S1(p);
    ok('6a one network failure: retried once, ready', s.state === 'ready' && s.retries === 1, s); });
  await blk('block 6b', async () => { const { p } = await page({ netfail: { 'vv-60m.webp': 2 } }); await openBoth(p); const s = await S1(p);
    ok('6b two network failures: failed', s.state === 'failed', s); });

  // 7. deadlines
  await blk('block 7', async () => { const hm = hold(); const { p, log } = await page({ init: CTRL, holdModule: hm });
    await p.click('#em-open'); await hostReady(p); await p.evaluate(() => { window.__fast = true; }); await p.click('#s1-open'); await p.waitForTimeout(800);
    let s = await S1(p); ok('7a late module: the loader fails at the deadline', /longer than 20 seconds/.test(s.st) && s.btxt === 'Try again', s);
    hm.rel(); await p.waitForTimeout(800); s = await S1(p); ok('7b the late module fetches nothing and shows nothing', log.a.length === 0 && s.root, s); });
  await blk('block 8', async () => { const hb = hold(); const { p } = await page({ init: CTRL, hold: { 'places.json': hb } });
    await p.click('#em-open'); await hostReady(p); await p.evaluate(() => { window.__fast = true; }); await p.click('#s1-open'); await p.waitForTimeout(1000);
    let s = await S1(p); ok('8a late body: failed at the deadline', s.state === 'failed' && /longer than 20 seconds/.test(s.st), s);
    hb.rel(); await p.waitForTimeout(800); s = await S1(p); ok('8b the late body is never committed', s.state === 'failed' && s.root, s); });
  await blk('block 9', async () => { const { p } = await page({ init: CTRL });
    await p.click('#em-open'); await hostReady(p); await p.evaluate(() => { window.__jumpOnDraw = true; }); await p.click('#s1-open'); await s1Settled(p);
    const s = await S1(p); ok('9a deadline crossed while drawing: failed, nothing revealed', s.state === 'failed' && s.root && /longer than 20 seconds/.test(s.st), s); });
  await blk('block 9b', async () => { const { p } = await page({ init: CTRL });
    await p.click('#em-open'); await hostReady(p); await p.evaluate(() => { window.__jumpOnMk = true; }); await p.click('#s1-open'); await s1Settled(p);
    const s = await S1(p); ok('9b deadline crossed after the panel is built (before the reveal): failed, nothing revealed', s.state === 'failed' && s.root && /longer than 20 seconds/.test(s.st), s); });
  await blk('block 10', async () => { const { p } = await page({ init: CTRL }); await openBoth(p);
    await p.evaluate(() => { window.__fast = true; window.__hold('__holdWebp'); }); await pick(p, 'vh'); await p.waitForTimeout(1200);
    let s = await S1(p); ok('10a VH decode past its deadline: VV kept, failure noted', s.view === 'vv' && /Still showing VV.*longer than 20 seconds/.test(s.vs), s);
    await p.evaluate(() => window.__holdWebpRel()); await p.waitForTimeout(800); s = await S1(p);
    const open = await p.evaluate(() => window.__bm.filter(x => x.s1 && !x.closed && x.t === 'image/webp').length);
    ok('10b the late VH bitmap is closed and never shown', s.view === 'vv' && open === 1, { s, open }); });

  // 11. release and same-page reopen; re-evaluation; new host generation
  await blk('block 11', async () => { const { p, log } = await page({ init: CTRL }); await openBoth(p); await pick(p, 'vh'); await s1View(p, 'vh');
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))); await p.waitForTimeout(200);
    let s = await S1(p); const open = await p.evaluate(() => window.__bm.filter(x => x.s1 && !x.closed).length);
    ok('11a release on pagehide: panel retired, every bitmap closed, "Released"', s.state === 'idle' && s.root && open === 0 && s.dis && /Released/.test(s.st), { s, open });
    const a0 = log.a.length, m0 = log.mod; await p.click('#em-open'); await hostReady(p); await p.click('#s1-open'); await s1Settled(p);
    const re = log.a.slice(a0), reB = re.reduce((t, f) => t + fs.statSync(path.join(ROOT, DIR + f)).size, 0); s = await S1(p);
    ok('11b same-page reopen: ≤ 3 requests ≤ 280,000 B, module not refetched, VV first again', s.state === 'ready' && s.view === 'vv' && re.length === 3 && log.mod === m0 && reB <= CAP.reopen, { re, reB });
    console.log(`measured: same-page reopen ${reB} B in ${re.length} requests (${re.join(', ')})`);
    const a1 = log.a.length; await pick(p, 'vh'); await s1View(p, 'vh'); const re2 = log.a.slice(a1), re2B = re2.reduce((t, f) => t + fs.statSync(path.join(ROOT, DIR + f)).size, 0);
    ok('11c VH after reopen: 2 requests ≤ 268,000 B', re2.length === 2 && re2B <= CAP.vh, { re2, re2B });
    ok('11d a second evaluation of the module exits and reuses the one controller', await p.evaluate(src => { const a = window.__sgS1pair, st = window.__sgS1pairState; (0, eval)(src); return a === window.__sgS1pair && st === window.__sgS1pairState; }, jsServed));
    const at = await p.evaluate(() => { window.__sgLandsat.open(performance.now()); const g = id => document.getElementById(id);
      return { state: window.__sgS1pairState.state, root: g('s1-view').hidden, open: window.__bm.filter(x => x.s1 && !x.closed).length }; });
    ok('11e a new host generation retires the panel at once and closes its bitmaps', at.state === 'idle' && at.root && at.open === 0, at);
    await hostReady(p); s = await S1(p); ok('11f host ready again: the button is offered again', !s.dis && !s.hid, s); });
  await blk('block 12', async () => { const { p } = await page({ init: CTRL }); await openBoth(p);
    for (const v of ['vh', 'vv', 'vh']) { await pick(p, v); await s1View(p, v); }
    const live = () => p.evaluate(() => ({ composed: window.__cv.filter(c => c.width > 0).length, panel: [...document.querySelectorAll('#s1-view canvas')].filter(c => c.width > 0).length }));
    let n = await live(); ok('12a after three swaps: one live composed canvas, two live panel canvases (picture, mark)', n.composed === 1 && n.panel === 2, n);
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))); n = await live();
    ok('12b after release: no live composed or panel canvas', n.composed === 0 && n.panel === 0, n); });
  // 13. the loader leaves cleanly when the page is hidden mid-load
  await blk('block 13', async () => { const hm = hold(); const { p, log } = await page({ holdModule: hm });
    await p.click('#em-open'); await hostReady(p); await p.click('#s1-open'); await p.waitForTimeout(200);
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))); let s = await S1(p);
    ok('13a leaving while the module loads: not left "Loading…"', !/Loading/.test(s.st), s);
    hm.rel(); await p.waitForTimeout(800); s = await S1(p); ok('13b nothing fetched or shown afterwards', log.a.length === 0 && s.root, s); });
  // 14. layout: the Sentinel-2C side-by-side unchanged; radar panel full width and not overflowing at 390 px
  await blk('block 14', async () => { for (const w of [1400, 390]) { const { p } = await page({ w }); await openBoth(p);
    const r = await p.evaluate(() => { const a = document.getElementById('em-view').getBoundingClientRect(), s2 = document.getElementById('s2').getBoundingClientRect(), s1 = document.getElementById('s1').getBoundingClientRect();
      return { ay: a.y, s2b: s2.bottom, s1y: s1.y, s1w: s1.width, sw: document.documentElement.scrollWidth, iw: innerWidth, emh: a.height, pw: document.querySelector('.s2-pair').getBoundingClientRect().width }; });
    if (w === 1400) ok('14a ≥ 1,100 px: radar panel full width, below the Landsat view and the Sentinel-2C panel', r.s1y >= r.ay + r.emh - 1 && r.s1y >= r.s2b - 1 && Math.abs(r.s1w - r.pw) < 2, r);
    else ok('14b 390 px: no horizontal overflow', r.sw <= r.iw, r); } });

  console.log(`signals-s1pair-ui: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
