/* Signals §1, C7: Sentinel-2C beside Landsat 9 (signals-s2pair.js + the host bridge in signals-landsat.js) — branch preview, 13 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-s2pair-ui.test.cjs [base-url]
 *   (static server on the repo, default 127.0.0.1:8899; external hosts blocked; Chromium)
 * Contract: docs/concepts/SIGNALS-C7-SENTINEL2-PAIRING-ASSESSMENT.md rev 2.3 §3.5, §6, §7, §9 and Chad's preview go (13 Dec 2026): caps
 * first use ≤ 275,000 B (4 requests), later view ≤ 252,000 B (2), same-page reopen ≤ 260,000 B (3); module ≤ 15,000 B.
 * Canvas expectations are recomputed in the page from the committed files (own fetch and decode), never from the module.
 * BREAK=<name> edits the served module (BREAKS), the served host (HOST_BREAKS) or the served loader (HTML_BREAKS); the edit must apply
 * (else exit 2) and the suite must fail. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'), { execSync } = require('child_process');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const DIR = 'assets/signals/s2pair/', LDIR = 'assets/signals/landsat/', MAIN = '1338ff1e139abcaa6012f064d7ec4832daeb1cc9';
const SRC = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + 'SOURCE.json'))), TB = JSON.parse(fs.readFileSync(path.join(ROOT, DIR + 'places.json')));
const JS = fs.readFileSync(path.join(ROOT, 'signals-s2pair.js'), 'utf8'), HOST = fs.readFileSync(path.join(ROOT, 'signals-landsat.js'), 'utf8');
const HTML = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const git = f => execSync(`git -C ${ROOT} show ${MAIN}:${f}`, { maxBuffer: 1 << 26 });
const CAP = { module: 15000, first: 275000, later: 252000, reopen: 260000, view: 240000, reasons: 12000, table: 8000, source: 6500, html: 2500, sources: 2500, host: 30000, hostFirst: 300000 };
const FIRST = ['natural-60m.webp', 'reasons-natural-60m.png', 'places.json'];
const BREAKS = {
  'eager-load': [["window.__sgS2pair = Object.freeze({", "setTimeout(() => open(performance.now()), 0); window.__sgS2pair = Object.freeze({"]],
  'no-hash': [["if (await hex(b) !== sum)", "if (false)"]],
  'shared-reasons': [["if (!S.rb[v]) S.rb[v] = await get(`reasons-${v}-60m.png`, sig);\n  const und = await dec(S.rb[v],", "if (!S.rb.natural) S.rb.natural = await get(`reasons-natural-60m.png`, sig);\n  const und = await dec(S.rb.natural,"]],
  'label-early': [["S.want = v; S.nw = ''; if (v === S.view) {", "S.want = v; S.nw = ''; S.view = v; labels(); if (false) {"]],
  'late-follow-adopted': [["const alive = () => gen === S.gen && S.sw === ctl && !ctl.signal.aborted && performance.now() - t0 <= MS;", "const alive = () => true;"]],
  'no-release': [["if (h.released || h.gen !== S.hgen || h.state !== 'ready') {", "if (false) {"]],
  'keep-old-pics': [["for (const k of Object.keys(S.pics)) if (k !== S.view) { shut(S.pics[k]); delete S.pics[k]; }", ""]],
  'reasons-leak': [["return c; } finally { shut(und); }", "return c; } finally { }"]],
  'no-final-deadline': [["if (!alive()) return; if (left() < 0) throw new Error(LATE);", "if (!alive()) return;"]],
  'previous-lost': [["S.sw = null; note(v, e.message || 'it could not be loaded'); }", "S.sw = null; $('s2-cv').getContext('2d').clearRect(0, 0, CW, CH); note(v, e.message || 'it could not be loaded'); }"]],
  'second-eval': [["if (window.__sgS2pair) return;", ""]],
  'mark-on-cell': [["cx = (c + 0.5) / 3, cy = (r + 0.5) / 3", "cx = (Math.floor(c / 3) * 3) / 3, cy = (Math.floor(r / 3) * 3) / 3"]],
  'boundary-on': [["S.sel = -1; S.bOn = false;", "S.sel = -1; S.bOn = true;"]],
  'no-d11-note': [["Where they overlap, the northern one reads slightly darker in visible light (median 0.006 reflectance in blue, about 5 of 255 display steps); no brightness matching is applied.", ""]],
  'agree-within': [["Estimated median relative offset from the Landsat picture: about", "The two pictures agree within"]],
  'retry-any': [["if (!(e instanceof TypeError) || sig.aborted) throw e;", "if (sig.aborted) throw e;"]],
  'no-thermal-line': [["$('s2-th').hidden = !(h && h.view === 'thermal');", "$('s2-th').hidden = true;"]],
  'note-lost': [["S.nw && VW[S.want] && S.want !== v ?", "false ?"]],
  // R1 reverted whole (note reset and early label inputs removed, unguarded lookup); either defence alone masks the other (equivalent mutants, disclosed)
  'r1-reverted': [["S.view = S.want = S.nw = '';", "S.view = S.want = '';"], ["S.T = T; S.want = v; root.style", "S.T = T; root.style"], ["clearTimeout(timer); S.ctl = null; S.state = 'ready';", "clearTimeout(timer); S.ctl = null; S.state = 'ready'; S.want = v;"], ["S.nw && VW[S.want] && S.want !== v ?", "S.nw && S.want !== v ?"], ["the ${lo(S.want)} view", "the ${VW[S.want][0].toLowerCase()} view"]],
  'canvas-kept': [["old.replaceWith(c); old.width = old.height = 0;", "old.replaceWith(c);"]],
  'clear-keeps-canvases': [["for (const c of root.querySelectorAll('canvas')) c.width = c.height = 0;\n", ""]],
  'budget-over': [["(() => {\n'use strict';", "(() => {\n'use strict';\n/*" + 'x'.repeat(900) + "*/"]],
};
const HOST_BREAKS = {
  'host-no-select-event': [["  drawMark(); if (S.on) emit();\n}", "  drawMark();\n}"]],
  'host-mutable-snapshot': [["S.snap = Object.freeze({ gen: S.gen,", "S.snap = ({ gen: S.gen,"]],
  'host-no-release-event': [["open it again to reload.'; emit(true);", "open it again to reload.';"]],
};
const HTML_BREAKS = {
  'loader-enabled-early': [["const sync=d=>{if(window.__sgS2pair||s)return;const k=d&&!d.released?d.state:'idle';b.disabled=k!=='ready';", "const sync=d=>{if(window.__sgS2pair||s)return;const k='ready';b.disabled=false;"], ['id="s2-open" disabled>', 'id="s2-open">']],
  'loader-no-pagehide': [["addEventListener('pagehide',()=>{if(!s)return;g++;drop();sync(null)})})();", "})();"]],
};
if (BREAK && !BREAKS[BREAK] && !HOST_BREAKS[BREAK] && !HTML_BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
const apply = (src, list) => { for (const [a, z] of list) { const b4 = src; src = src.replace(a, z); if (src === b4) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); } } return src; };
let jsServed = JS, hostServed = HOST, htmlServed = HTML;
if (BREAKS[BREAK]) jsServed = apply(JS, BREAKS[BREAK]); if (HOST_BREAKS[BREAK]) hostServed = apply(HOST, HOST_BREAKS[BREAK]); if (HTML_BREAKS[BREAK]) htmlServed = apply(HTML, HTML_BREAKS[BREAK]);
if (BREAK) console.log(`BREAK applied: ${BREAK}`);
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };

// ---------- 0. static expectations
for (const [f, a] of Object.entries(SRC.assets)) { const b = fs.readFileSync(path.join(ROOT, DIR + f)); ok(`0a pin ${f}`, sha256(b) === a.sha256 && b.length === a.bytes && JS.includes(`"${f}":[${a.bytes},"${a.sha256}"]`)); }
ok('0b loader integrity matches signals-s2pair.js', HTML.includes(`s.integrity='${sri(JS)}'`));
ok('0c loader integrity matches signals-landsat.js', HTML.includes(`s.integrity='${sri(HOST)}'`));
ok('0d module ≤ 15,000 B', Buffer.byteLength(jsServed) <= CAP.module, Buffer.byteLength(jsServed));
ok('0e host module ≤ 30,000 B', Buffer.byteLength(hostServed) <= CAP.host);
const sz = f => fs.statSync(path.join(ROOT, DIR + f)).size;
ok('0f each view ≤ 240,000 B, each reasons ≤ 12,000 B, table ≤ 8,000 B, SOURCE.json ≤ 6,500 B',
  ['natural', 'nir', 'swir'].every(v => sz(`${v}-60m.webp`) <= CAP.view && sz(`reasons-${v}-60m.png`) <= CAP.reasons) && sz('places.json') <= CAP.table && sz('SOURCE.json') <= CAP.source);
const g1 = Buffer.byteLength(HTML) - git('signals.html').length, g2 = fs.statSync(path.join(ROOT, 'sources.html')).size - git('sources.html').length;
ok('0g signals.html growth ≤ 2,500 B and sources.html growth ≤ 2,500 B', g1 <= CAP.html && g2 <= CAP.sources, { g1, g2 });
{ // the page outside the C7 insertion and the host's loader line is the released page
  let t = HTML.replace(/<div class="s2-pair">(<div class="sg-view" id="em-view" hidden><\/div>)\n    <div id="s2">[\s\S]*?<div class="sg-view" id="s2-view" hidden><\/div><\/div><\/div>/, '$1')
    .replace(/<script>\(\(\)=>\{const b=document\.getElementById\('s2-open'\)[\s\S]*?<\/script>\n/, '')
    .replace(/(s\.src='signals-landsat\.js\?v=)[^']+(';s\.integrity=')[^']+'/, '$1K$2I\'');
  const m = git('signals.html').toString().replace(/(s\.src='signals-landsat\.js\?v=)[^']+(';s\.integrity=')[^']+'/, '$1K$2I\'');
  ok('0h signals.html outside the C7 insertion equals the released page (host loader key/SRI aside)', t === m);
}
ok('0i §1 Landsat data files unchanged', fs.readdirSync(path.join(ROOT, LDIR)).every(f => sha256(fs.readFileSync(path.join(ROOT, LDIR + f))) === sha256(git(LDIR + f))));
ok('0j table: eight places, exact boundary of 2,481 columns, reasons and classes', TB.places.length === 8 && TB.boundary[1].length === 2480 && TB.reasons.length === 8 && TB.scl.length === 12);

const OPEN = [];
const blk = async (name, fn) => { try { await fn(); } catch (e) { ok(`${name}: block completed`, false, String(e.message).slice(0, 200)); } finally { for (const x of OPEN.splice(0)) await x.close().catch(() => {}); } };
async function page(o = {}) {
  const b = await chromium.launch(); OPEN.push(b);
  const p = await b.newPage({ viewport: { width: o.w || 1400, height: 900 } });
  const log = { mod: 0, host: 0, a: [], l: [], bytes: {}, errs: [], ev: [] };
  p.on('pageerror', e => log.errs.push(e.message));
  if (o.init) await p.addInitScript(o.init);
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis/, r => r.abort());
  let js = o.js || jsServed; const over = o.over || {};
  for (const [f, buf] of Object.entries(over)) { const a = SRC.assets[f]; js = js.split(`"${f}":[${a.bytes},"${a.sha256}"]`).join(`"${f}":[${buf.length},"${sha256(buf)}"]`); }
  const html = htmlServed.replace(/(s\.src='signals-s2pair\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(js)}'`).replace(/(s\.src='signals-landsat\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(hostServed)}'`);
  await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: html }));
  await p.route(/signals-landsat\.js(\?|$)/, r => { log.host++; return r.fulfill({ contentType: 'application/javascript', body: hostServed }); });
  await p.route(/signals-s2pair\.js(\?|$)/, async r => { log.mod++; log.bytes.module = Buffer.byteLength(js); if (o.holdModule) await o.holdModule;
    try { await r.fulfill({ contentType: 'application/javascript', body: js }); } catch (e) { /* page gone */ } });
  await p.route(/assets\/signals\/landsat\//, async r => { const f = r.request().url().split('/').pop().split('?')[0]; log.l.push(f);
    if (o.lhold && o.lhold[f]) await o.lhold[f]; if (o.lhttp && o.lhttp[f]) return r.fulfill({ status: o.lhttp[f], body: 'x' });
    const body = fs.readFileSync(path.join(ROOT, LDIR + f)); log.bytes['L:' + f] = body.length;
    try { await r.fulfill({ body, contentType: f.endsWith('.webp') ? 'image/webp' : f.endsWith('.png') ? 'image/png' : 'application/json' }); } catch (e) { /* aborted */ } });
  await p.route(/assets\/signals\/s2pair\//, async r => { const f = r.request().url().split('/').pop().split('?')[0]; log.a.push(f);
    if (o.hold && o.hold[f]) await o.hold[f];
    if (o.netfail && o.netfail[f] > 0) { o.netfail[f]--; return r.abort('failed'); }
    if (o.http && o.http[f]) return r.fulfill({ status: o.http[f], body: 'unavailable' });
    let body = over[f] || fs.readFileSync(path.join(ROOT, DIR + f));
    if (o.tamper && o.tamper[f]) { body = Buffer.from(body); body[body.length - 30] ^= 1; }
    log.bytes[f] = (log.bytes[f] || 0) + body.length;
    try { await r.fulfill({ body, contentType: f.endsWith('.webp') ? 'image/webp' : f.endsWith('.png') ? 'image/png' : 'application/json' }); } catch (e) { /* aborted */ } });
  await p.goto(BASE + '/signals.html#em');
  await p.evaluate(() => { window.__ev = []; document.addEventListener('sg:landsat', e => window.__ev.push(e.detail)); });
  return { b, p, log };
}
const CTRL = () => {
  window.__shift = 0; const pn = performance.now.bind(performance); performance.now = () => pn() + window.__shift;
  const st0 = window.setTimeout; window.setTimeout = (f, d, ...a) => st0(f, window.__fast && d >= 15000 ? 300 : d, ...a);
  const cib = window.createImageBitmap.bind(window); window.__bm = [];
  window.createImageBitmap = async (src, o) => { const bm = await cib(src, o); const rec = { t: src && src.type, closed: false, s2: /signals-s2pair\.js/.test(new Error().stack || '') }; window.__bm.push(rec);
    const c = bm.close.bind(bm); bm.close = () => { rec.closed = true; c(); };
    const h = rec.t === 'image/webp' ? window.__holdWebp : null; if (h) await h; return bm; };
  const ce = Document.prototype.createElement; window.__cv = [];
  Document.prototype.createElement = function (t, ...a) { const el = ce.call(this, t, ...a); if (String(t).toLowerCase() === 'canvas' && /signals-s2pair\.js/.test(new Error().stack || '')) window.__cv.push(el); return el; };
  const di = CanvasRenderingContext2D.prototype.drawImage;
  CanvasRenderingContext2D.prototype.drawImage = function (...a) {
    if (this.canvas && this.canvas.id === 's2-cv' && window.__jumpOnDraw) { window.__jumpOnDraw = false; window.__shift += 20001; }
    return di.apply(this, a); };
  const gc = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (...a) { if (this.id === 's2-bd' && window.__jumpOnBd) { window.__jumpOnBd = false; window.__shift += 20001; } return gc.apply(this, a); };
  window.__hold = k => { let r; window[k] = new Promise(z => { r = z; }); window[k + 'Rel'] = () => { window[k] = null; r(); }; };
};
const hold = () => { let r; const pr = new Promise(z => { r = z; }); pr.rel = r; return pr; };
const S2 = p => p.evaluate(() => { const s = window.__sgS2pairState; const g = id => document.getElementById(id);
  return { state: s ? s.state : 'none', view: s ? s.view : '', pics: s ? s.pics : [], retries: s ? s.retries : 0, dis: g('s2-open').disabled, hid: g('s2-open').hidden,
    btxt: g('s2-open').textContent, st: g('s2-status').textContent, root: g('s2-view').hidden, vs: g('s2-vs') ? g('s2-vs').textContent : '', vt: g('s2-vt') ? g('s2-vt').textContent : '' }; });
const hostReady = p => p.waitForFunction(() => window.__sgLandsatState && window.__sgLandsatState.state === 'ready', null, { timeout: 25000 });
const s2Settled = p => p.waitForFunction(() => window.__sgS2pairState && window.__sgS2pairState.state !== 'loading', null, { timeout: 25000 });
const s2View = (p, v) => p.waitForFunction(w => window.__sgS2pairState && window.__sgS2pairState.view === w && !/^Loading/.test(document.getElementById('s2-vs').textContent), v, { timeout: 25000 });
const hostView = async (p, v) => { await p.click(`.em-vb[data-v="${v}"]`); await p.waitForFunction(w => window.__sgLandsatState.view === w && window.__sgLandsatState.vstate !== 'loading', v, { timeout: 25000 }); };
const openBoth = async p => { await p.click('#em-open'); await hostReady(p); await p.click('#s2-open'); await s2Settled(p); };
// in-page independent composition: canvas == picture where opaque, == its own reasons where the picture is transparent
const COMPOSE = async v => {
  const dec = async f => { const r = await fetch('assets/signals/s2pair/' + f, { cache: 'no-cache' }); const bm = await createImageBitmap(await r.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
    const c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height; const x = c.getContext('2d'); x.drawImage(bm, 0, 0); bm.close(); return x.getImageData(0, 0, c.width, c.height).data; };
  const pic = await dec(v + '-60m.webp'), und = await dec(`reasons-${v}-60m.png`); const cv = document.getElementById('s2-cv');
  const got = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, r = { w: cv.width, h: cv.height, opaque: 0, bad: 0, under: 0, badUnder: 0 };
  for (let k = 0; k < got.length; k += 4) {
    if (pic[k + 3] === 255) { r.opaque++; if (got[k] !== pic[k] || got[k + 1] !== pic[k + 1] || got[k + 2] !== pic[k + 2] || got[k + 3] !== 255) r.bad++; }
    else if (und[k + 3] === 255) { r.under++; if (got[k] !== und[k] || got[k + 1] !== und[k + 1] || got[k + 2] !== und[k + 2] || got[k + 3] !== 255) r.badUnder++; }
    else if (got[k + 3] !== 0) r.badUnder++;
  }
  return r;
};
const sum = (log, fs_) => fs_.reduce((t, f) => t + (log.bytes[f] || 0), 0);

(async () => {
  // 1. host bridge, lazy loading and the §7.2 button states
  await blk('block 1', async () => { const { p, log } = await page();
    let s = await S2(p);
    ok('1a before Landsat: button disabled, "Open the Landsat comparison first"', s.dis && /^Open the Landsat comparison first/.test(s.st), s);
    await p.click('#em-open'); await hostReady(p); await p.waitForTimeout(200);
    const ev = await p.evaluate(() => window.__ev.map(e => e.state)), snap = await p.evaluate(() => { const x = window.__sgLandsatState.snapshot; return { frozen: Object.isFrozen(x), same: x === window.__ev[window.__ev.length - 1], x }; });
    ok('1b host events: loading then ready; the retained snapshot is the last event, frozen', ev[0] === 'loading' && ev[ev.length - 1] === 'ready' && snap.frozen && snap.same, { ev, snap });
    ok('1c §1 first open unchanged: host module + the same four data files', log.host === 1 && JSON.stringify([...log.l].sort()) === JSON.stringify(['aerosol-high-60m.png', 'natural-60m.webp', 'places.json', 'reasons-60m.png']));
    const hostFirst = Buffer.byteLength(hostServed) + ['natural-60m.webp', 'reasons-60m.png', 'aerosol-high-60m.png', 'places.json'].reduce((t, f) => t + log.bytes['L:' + f], 0);
    ok('1d §1 cold first open ≤ 300,000 B', hostFirst <= CAP.hostFirst, hostFirst); console.log(`measured: §1 cold natural first open ${hostFirst} B (host module ${Buffer.byteLength(hostServed)} B)`);
    s = await S2(p); ok('1e host ready: button enabled, nothing fetched', !s.dis && log.mod === 0 && log.a.length === 0, s);
    await p.click('.em-pl[data-i="2"]'); await p.waitForTimeout(100);
    ok('1f host event on place selection carries sel', await p.evaluate(() => window.__ev[window.__ev.length - 1].sel === 2));
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))); await p.waitForTimeout(100);
    const last = await p.evaluate(() => window.__ev[window.__ev.length - 1]); s = await S2(p);
    ok('1g host pagehide: released event; button disabled with "Released"', last.released === true && s.dis && /Released/.test(s.st), { last, s });
    ok('1h no Sentinel-2 request at any point before the button', log.mod === 0 && log.a.length === 0); });
  await blk('block 2', async () => { const lh = hold(); const { p } = await page({ lhold: { 'natural-60m.webp': lh } });
    await p.click('#em-open'); await p.waitForTimeout(300);
    let s = await S2(p); ok('2a host loading: disabled, "Waiting for Landsat…"', s.dis && /Waiting for Landsat/.test(s.st), s); lh.rel(); await hostReady(p); });
  await blk('block 3', async () => { const { p } = await page({ lhttp: { 'places.json': 404 } });
    await p.click('#em-open'); await p.waitForFunction(() => window.__sgLandsatState && window.__sgLandsatState.state === 'failed', null, { timeout: 25000 });
    const s = await S2(p); ok('3a host failed: disabled, "Landsat couldn’t load"', s.dis && /Landsat couldn’t load/.test(s.st), s); });

  // 4. first use, following, cache, readout, boundary
  await blk('block 4', async () => { const { p, log } = await page({ init: CTRL });
    await openBoth(p); let s = await S2(p);
    ok('4a first use: ready on natural, button hidden', s.state === 'ready' && s.view === 'natural' && s.hid && !s.root, s);
    ok('4b first use: exactly 4 requests (module, natural, its reasons, table)', log.mod === 1 && JSON.stringify([...log.a].sort()) === JSON.stringify([...FIRST].sort()), log.a);
    const first = log.bytes.module + sum(log, FIRST); ok('4c first use ≤ 275,000 B', first <= CAP.first, first);
    console.log(`measured: first use ${first} B (module ${log.bytes.module}, ${FIRST.map(f => f + ' ' + log.bytes[f]).join(', ')})`);
    let r = await p.evaluate(COMPOSE, 'natural');
    ok('4d natural: 827 × 1,139; picture exact where opaque; its reasons underneath', r.w === 827 && r.h === 1139 && r.bad === 0 && r.badUnder === 0 && r.under > 0, r);
    ok('4e label and alt text describe natural', /^Natural colour/.test(s.vt) && /^Showing natural/.test(s.vs) && /Natural colour picture/.test(await p.getAttribute('#s2-cv', 'aria-label')));
    const a0 = log.a.length; await hostView(p, 'nir'); await s2View(p, 'nir');
    const nirB = sum(log, ['nir-60m.webp', 'reasons-nir-60m.png']);
    ok('4f host NIR: S2 follows with 2 requests ≤ 252,000 B', log.a.length - a0 === 2 && log.a.includes('reasons-nir-60m.png') && nirB <= CAP.later, { n: log.a.slice(a0), nirB });
    r = await p.evaluate(COMPOSE, 'nir'); ok('4g NIR composed with its own reasons (no stale underlay)', r.bad === 0 && r.badUnder === 0, r);
    await hostView(p, 'swir'); await s2View(p, 'swir'); s = await S2(p);
    const swB = sum(log, ['swir-60m.webp', 'reasons-swir-60m.png']); console.log(`measured: later view NIR ${nirB} B, SWIR ${swB} B`);
    ok('4h SWIR ≤ 252,000 B; at most two view bitmaps cached', swB <= CAP.later && s.pics.length <= 2, { swB, pics: s.pics });
    r = await p.evaluate(COMPOSE, 'swir'); ok('4i SWIR composed with its own reasons (QUALIT exclusions explained)', r.bad === 0 && r.badUnder === 0 && r.under > 0, r);
    const a1 = log.a.length; await hostView(p, 'nir'); await s2View(p, 'nir');
    ok('4j back to a cached view: no request', log.a.length === a1, log.a.slice(a1));
    await hostView(p, 'thermal'); await s2View(p, 'natural'); s = await S2(p);
    ok('4k host thermal: S2 shows natural with the no-thermal line', s.view === 'natural' && await p.isVisible('#s2-th') && /no thermal band/.test(await p.textContent('#s2-th')), s);
    await hostView(p, 'swir'); await s2View(p, 'swir'); ok('4l back to optical: follows again, no-thermal line hidden', !(await p.isVisible('#s2-th')));
    const open = await p.evaluate(() => window.__bm.filter(x => x.s2 && !x.closed).map(x => x.t)), tagged = await p.evaluate(() => window.__bm.filter(x => x.s2).length);
    ok('4m memory: ≤ 2 open Sentinel-2 view bitmaps, no open reasons bitmap', tagged >= 6 && open.filter(t => t === 'image/webp').length <= 2 && !open.includes('image/png'), { open, tagged });
    // readout and mark follow the host's place
    await p.click('.em-pl[data-i="5"]'); await p.waitForTimeout(150);
    const pl = TB.places[5], ro = await p.textContent('#s2-ro');
    ok('4n readout: place, product, class, 20 m values and the 60 m labelling', ro.includes(pl.place) && ro.includes('southern product') && ro.includes(TB.scl[pl.scl]) && ro.includes(String(pl.dn.B02)) && ro.includes(pl.refl.B8A.toFixed(4)) && /20 m pixel values; the picture shows 60 m averages/.test(ro), ro.slice(0, 200));
    const mk = await p.evaluate(([r_, c_]) => { const d = document.getElementById('s2-mk').getContext('2d').getImageData(0, 0, 827, 1139).data; let n = 0, sx = 0, sy = 0;
      for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 0) { n++; sx += (i / 4) % 827; sy += Math.floor(i / 4 / 827); } return [sx / n, sy / n, (c_ + 0.5) / 3, (r_ + 0.5) / 3]; }, pl.child);
    ok('4o mark centred on the 20 m child holding the Landsat pixel centre', Math.abs(mk[0] - mk[2]) < 1 && Math.abs(mk[1] - mk[3]) < 1, mk);
    // boundary toggle (D11)
    ok('4p boundary off by default', (await p.getAttribute('#s2-bt', 'aria-pressed')) === 'false' && await p.evaluate(() => !document.getElementById('s2-bd').getContext('2d').getImageData(0, 0, 827, 1139).data.some((v, i) => i % 4 === 3 && v)));
    await p.click('#s2-bt');
    const bd = await p.evaluate(r0 => { const d = document.getElementById('s2-bd').getContext('2d').getImageData(0, 0, 827, 1139).data; let n = 0, y0 = -1;
      for (let y = 0; y < 1139; y++) if (d[(y * 827 + 1) * 4 + 3]) { y0 = y0 < 0 ? y : y0; n++; } return { y0, r0: r0 / 3 }; }, TB.boundary[0]);
    ok('4q boundary on: pressed; outline drawn at the exact first split (column 0)', (await p.getAttribute('#s2-bt', 'aria-pressed')) === 'true' && Math.abs(bd.y0 - bd.r0) <= 3, bd);
    const txt = await p.textContent('#s2-view');
    ok('4r D11 note, offset wording and credit present; no "agree within"', /northern one reads slightly darker in visible light \(median 0\.006 reflectance in blue, about 5 of 255 display steps\); no brightness matching is applied\./.test(txt) && !/as ESA delivered/.test(txt) && /about 4 m in tested land windows; no shift applied/.test(txt)
      && !/agree within/i.test(txt) && /Contains modified Copernicus Sentinel data 2025/.test(txt));
    ok('4s no page errors', log.errs.length === 0, log.errs); });

  // 5. faults: tamper, schema, 404 on a later view (previous kept), retries
  await blk('block 5', async () => { const { p } = await page({ tamper: { 'natural-60m.webp': 1 } }); await openBoth(p); const s = await S2(p);
    ok('5a tampered picture: failed with the fingerprint reason, nothing shown, "Try again"', s.state === 'failed' && /fingerprint/.test(s.st) && s.root && s.btxt === 'Try again', s); });
  await blk('block 6', async () => { const bad = Buffer.from(JSON.stringify(Object.assign({}, TB, { places: TB.places.slice(0, 7) })));
    const { p } = await page({ over: { 'places.json': bad } }); await openBoth(p); const s = await S2(p);
    ok('6a schema tamper (pin rewritten): failed, wrong shape', s.state === 'failed' && /wrong shape/.test(s.st) && s.root, s); });
  await blk('block 7', async () => { const { p, log } = await page({ http: { 'swir-60m.webp': 404 } }); await openBoth(p);
    await hostView(p, 'swir'); await p.waitForFunction(() => /^Still showing/.test(document.getElementById('s2-vs').textContent), null, { timeout: 25000 });
    const s = await S2(p), r = await p.evaluate(COMPOSE, 'natural');
    ok('7a later view 404: previous view stays with its own label; says the new view failed', s.view === 'natural' && /^Natural colour/.test(s.vt) && /Still showing natural colour: the shortwave infrared view couldn’t be loaded/.test(s.vs) && r.bad === 0, s);
    ok('7b an HTTP error is not retried', log.a.filter(f => f === 'swir-60m.webp').length === 1);
    await p.click('.em-pl[data-i="3"]'); await p.waitForTimeout(150);
    ok('7c a later host event (place selection) keeps the failure message with the old label', /Still showing natural colour: the shortwave infrared view couldn’t be loaded/.test((await S2(p)).vs)); });
  await blk('block 8', async () => { const { p } = await page({ netfail: { 'natural-60m.webp': 1 } }); await openBoth(p); const s = await S2(p);
    ok('8a one network failure: retried once, ready', s.state === 'ready' && s.retries === 1, s); });
  await blk('block 9', async () => { const { p } = await page({ netfail: { 'natural-60m.webp': 2 } }); await openBoth(p); const s = await S2(p);
    ok('9a two network failures: failed', s.state === 'failed', s); });

  // 10. deadlines: late module, late body (hash), late decode, deadline across the draw, automatic view change
  await blk('block 10', async () => { const hm = hold(); const { p, log } = await page({ init: CTRL, holdModule: hm });
    await p.click('#em-open'); await hostReady(p); await p.evaluate(() => { window.__fast = true; }); await p.click('#s2-open'); await p.waitForTimeout(800);
    let s = await S2(p); ok('10a late module: the loader fails at the deadline', /longer than 20 seconds/.test(s.st) && s.btxt === 'Try again', s);
    hm.rel(); await p.waitForTimeout(800); s = await S2(p);
    ok('10b the late module fetches nothing, shows nothing and leaves the failure message', log.a.length === 0 && s.root && /longer than 20 seconds/.test(s.st), s); });
  await blk('block 10c', async () => { const hm = hold(); const { p, log } = await page({ holdModule: hm });
    await p.click('#em-open'); await hostReady(p); await p.click('#s2-open'); await p.waitForTimeout(200);
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))); let s = await S2(p);
    ok('10c leaving while the module loads: the loader drops the attempt at once (not left "Loading…")', !/Loading/.test(s.st), s);
    hm.rel(); await p.waitForTimeout(800); s = await S2(p); ok('10d nothing fetched or shown afterwards', log.a.length === 0 && s.root, s); });
  await blk('block 11', async () => { const hb = hold(); const { p } = await page({ init: CTRL, hold: { 'places.json': hb } });
    await p.click('#em-open'); await hostReady(p); await p.evaluate(() => { window.__fast = true; }); await p.click('#s2-open'); await p.waitForTimeout(1000);
    let s = await S2(p); ok('11a late body/hash: failed at the deadline', s.state === 'failed' && /longer than 20 seconds/.test(s.st), s);
    hb.rel(); await p.waitForTimeout(800); s = await S2(p); ok('11b the late body is never committed', s.state === 'failed' && s.root, s); });
  await blk('block 12', async () => { const { p } = await page({ init: CTRL });
    await p.click('#em-open'); await hostReady(p); await p.evaluate(() => { window.__hold('__holdWebp'); window.__fast = true; }); await p.click('#s2-open'); await p.waitForTimeout(1000);
    let s = await S2(p); ok('12a late decode: failed at the deadline', s.state === 'failed', s);
    await p.evaluate(() => window.__holdWebpRel()); await p.waitForTimeout(500); s = await S2(p);
    ok('12b the late bitmap is closed, never shown', s.state === 'failed' && s.root && await p.evaluate(() => window.__bm.filter(x => x.s2 && !x.closed).length === 0), s); });
  await blk('block 13', async () => { const { p } = await page({ init: CTRL });
    await p.click('#em-open'); await hostReady(p); await p.evaluate(() => { window.__jumpOnDraw = true; }); await p.click('#s2-open'); await s2Settled(p);
    const s = await S2(p); ok('13a deadline crossed while drawing: failed, hidden figure discarded', s.state === 'failed' && s.root && /longer than 20 seconds/.test(s.st), s); });
  await blk('block 13b', async () => { const { p } = await page({ init: CTRL });
    await p.click('#em-open'); await hostReady(p); await p.evaluate(() => { window.__jumpOnBd = true; }); await p.click('#s2-open'); await s2Settled(p);
    const s = await S2(p); ok('13b deadline crossed after the panel is built (before the reveal): failed, nothing revealed', s.state === 'failed' && s.root && /longer than 20 seconds/.test(s.st), s); });
  await blk('block 13c', async () => { const { p } = await page({ init: CTRL }); await openBoth(p);
    await p.evaluate(() => { window.__fast = true; window.__hold('__holdWebp'); }); await p.click('.em-vb[data-v="nir"]'); await p.waitForTimeout(1200);
    let s = await S2(p); ok('13c view change: decode past its deadline -> previous view kept, failure noted', s.view === 'natural' && /Still showing natural colour.*longer than 20 seconds/.test(s.vs), s);
    await p.evaluate(() => window.__holdWebpRel()); await p.waitForTimeout(800); s = await S2(p);
    const open = await p.evaluate(() => window.__bm.filter(x => x.s2 && !x.closed && x.t === 'image/webp').length);
    ok('13d the late NIR bitmap is closed and never cached', s.view === 'natural' && !s.pics.includes('nir') && open === 1, { s, open }); });
  await blk('block 14', async () => { const hs = hold(); const { p } = await page({ init: CTRL, hold: { 'swir-60m.webp': hs } }); await openBoth(p);
    await p.evaluate(() => { window.__fast = true; }); await hostView(p, 'swir'); await p.waitForTimeout(1000);
    let s = await S2(p); ok('14a automatic view change past its deadline: previous view kept and labelled', s.view === 'natural' && /Still showing natural colour.*longer than 20 seconds/.test(s.vs), s);
    hs.rel(); await p.waitForTimeout(1000); s = await S2(p); ok('14b the late view is never swapped in', s.view === 'natural' && /^Natural colour/.test(s.vt), s); });

  // 15. rapid switching across views and host generations
  await blk('block 15', async () => { const hn = hold(); const { p } = await page({ init: CTRL, hold: { 'nir-60m.webp': hn } }); await openBoth(p);
    await p.click('.em-vb[data-v="nir"]'); await p.waitForTimeout(150); let s = await S2(p);
    ok('15a while NIR loads the label still describes natural', s.view === 'natural' && /^Natural colour/.test(s.vt) && /^Loading near infrared/.test(s.vs), s);
    await hostView(p, 'swir'); await s2View(p, 'swir'); hn.rel(); await p.waitForTimeout(800); await hostView(p, 'natural').catch(() => {}); await hostView(p, 'swir'); await s2View(p, 'swir');
    s = await S2(p); const r = await p.evaluate(COMPOSE, 'swir');
    ok('15b superseded NIR never shown; final picture, label and reasons are SWIR', s.view === 'swir' && /^Shortwave/.test(s.vt) && r.bad === 0 && r.badUnder === 0, { s, r }); });
  await blk('block 16', async () => { const { p, log } = await page({ init: CTRL }); await openBoth(p);
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))); await p.waitForTimeout(200);
    let s = await S2(p); const open = await p.evaluate(() => window.__bm.filter(x => x.s2 && !x.closed).length);
    ok('16a release on pagehide: panel retired, every bitmap closed, button "Released"', s.state === 'idle' && s.root && open === 0 && s.dis && /Released/.test(s.st), { s, open });
    const a0 = log.a.length, m0 = log.mod; await p.click('#em-open'); await hostReady(p); await p.click('#s2-open'); await s2Settled(p);
    const re = log.a.slice(a0), reB = re.reduce((t, f) => t + fs.statSync(path.join(ROOT, DIR + f)).size, 0); s = await S2(p);
    ok('16b same-page reopen: 3 requests (view, reasons, table) ≤ 260,000 B, module not refetched', s.state === 'ready' && re.length === 3 && log.mod === m0 && reB <= CAP.reopen, { re, reB });
    console.log(`measured: same-page reopen ${reB} B in ${re.length} requests`);
    ok('16c a second evaluation of the module exits and reuses the one controller', await p.evaluate(src => { const a = window.__sgS2pair, st = window.__sgS2pairState; (0, eval)(src); return a === window.__sgS2pair && st === window.__sgS2pairState; }, jsServed));
    await p.click('.em-pl[data-i="1"]'); await p.waitForTimeout(150); s = await S2(p);
    ok('16d one listener after re-evaluation: panel still open, button still hidden, readout updated', s.state === 'ready' && s.hid && (await p.textContent('#s2-ro')).includes(TB.places[1].place), s);
    // host new generation: Landsat failure then reopen retires S2
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))); s = await S2(p);
    ok('16e host release always retires the panel', s.state === 'idle' && s.root, s); });
  await blk('block 16f', async () => { const { p } = await page({ init: CTRL }); await openBoth(p);
    const at = await p.evaluate(() => { window.__sgLandsat.open(performance.now());   // retire + 'loading' event run synchronously
      const g = id => document.getElementById(id); return { state: window.__sgS2pairState.state, root: g('s2-view').hidden, dis: g('s2-open').disabled, st: g('s2-status').textContent,
        open: window.__bm.filter(x => x.s2 && !x.closed).length }; });
    ok('16f a new host generation (host re-opened, no pagehide) retires the panel at once and closes its bitmaps', at.state === 'idle' && at.root && at.open === 0 && at.dis && /Released/.test(at.st), at);
    let s;
    await hostReady(p); s = await S2(p); ok('16g host ready again: the button is offered again', !s.dis && !s.hid, s); });
  // 19. GPT preview review R1: a failed later view, then release or a new host generation, then a clean reopen
  for (const how of ['pagehide', 'new host generation']) await blk('block 19 ' + how, async () => {
    const { p, log } = await page({ init: CTRL, http: { 'swir-60m.webp': 404 } }); await openBoth(p);
    await hostView(p, 'swir'); await p.waitForFunction(() => /^Still showing/.test(document.getElementById('s2-vs').textContent), null, { timeout: 25000 });
    if (how === 'pagehide') await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
    else await p.evaluate(() => window.__sgLandsat.open(performance.now()));
    if (how === 'pagehide') { await p.click('#em-open'); } await hostReady(p);
    const a0 = log.a.length; await p.click('#s2-open'); await s2Settled(p);
    const s = await S2(p), re = log.a.slice(a0), r = await p.evaluate(COMPOSE, 'natural');
    const open = await p.evaluate(() => window.__bm.filter(x => x.s2 && !x.closed).map(x => x.t));
    ok(`19a failed SWIR, ${how}, reopen: ready on natural with natural's label and no stale failure note`, s.state === 'ready' && s.view === 'natural' && /^Natural colour/.test(s.vt) && /^Showing natural colour\.$/.test(s.vs), s);
    ok(`19b … picture and its own reasons exact`, r.bad === 0 && r.badUnder === 0 && r.under > 0, r);
    ok(`19c … 3 requests (view, its reasons, table) and one open view bitmap, no reasons bitmap`, JSON.stringify([...re].sort()) === JSON.stringify(['natural-60m.webp', 'places.json', 'reasons-natural-60m.png']) && open.length === 1 && open[0] === 'image/webp', { re, open });
    await hostView(p, 'nir'); await s2View(p, 'nir');
    ok(`19d … then follows NIR normally`, /^Showing near infrared\.$/.test((await S2(p)).vs));
    ok(`19e … no page errors`, log.errs.length === 0, log.errs); });

  // 20. GPT preview review R3: retired canvases release their backing stores (swap and release); live panel canvases bounded
  await blk('block 20', async () => { const { p } = await page({ init: CTRL }); await openBoth(p);
    for (const v of ['nir', 'swir', 'nir']) { await hostView(p, v); await s2View(p, v); }
    const live = () => p.evaluate(() => ({ composed: window.__cv.filter(c => c.width > 0).length, panel: [...document.querySelectorAll('#s2-view canvas')].filter(c => c.width > 0).length }));
    let n = await live(); ok('20a after three swaps: one live composed canvas, three live panel canvases (picture, boundary, mark)', n.composed === 1 && n.panel === 3, n);
    await p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))); n = await live();
    ok('20b after release: no live composed or panel canvas', n.composed === 0 && n.panel === 0, n); });

  // 18. layout: side by side ≥ 1,100 px, stacked and not overflowing at 390 px
  await blk('block 18', async () => { for (const w of [1400, 390]) { const { p } = await page({ w }); await openBoth(p);
    const r = await p.evaluate(() => { const a = document.getElementById('em-fig').getBoundingClientRect(), b = document.getElementById('s2-fig').getBoundingClientRect(); return { aw: a.width, bw: b.width, ax: a.x, bx: b.x, sw: document.documentElement.scrollWidth, iw: innerWidth }; });
    if (w === 1400) ok('18a ≥ 1,100 px: side by side, equal widths', Math.abs(r.aw - r.bw) < 2 && r.bx > r.ax + r.aw - 1, r);
    else ok('18b 390 px: stacked, no horizontal overflow', Math.abs(r.ax - r.bx) < 2 && r.sw <= r.iw, r); } });

  console.log(`${BREAK ? 'BREAK ' + BREAK + ': ' : ''}${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e.message); process.exit(3); });
