/* Signals page, section 2 band overlay (C2, Landsat 8 OLI) — signals-c2-ui branch preview, 9 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules node phase1/signals-spectral-oli-ui.test.cjs [base-url]
 *   (static server on the repo, default 127.0.0.1:8899; external hosts blocked; Chromium)
 * Contract: docs/concepts/SIGNALS-C2-BAND-OVERLAYS-ASSESSMENT-AND-PROPOSAL.md rev 2.1 §6–§8 and Chad's D1–D12 (9 Dec 2026).
 * Expectations come from the committed data files (band file, native spectra), not from the modules.
 * BREAK=<name> edits a served file (pins and integrity are restamped so only the intended fault remains); the edit must apply
 * (else exit 2) and the checks of its group must fail. ONLY=<group,...> runs those groups (the control runner uses this).
 * Leaving is exercised with synthetic pagehide (not real bfcache). Network shaping is by request interception.
 * r1 (GPT preview review, 9 Dec 2026): 9a old module error after a newer attempt started must not cancel the newer deadline (R1);
 * 9b the commit exposes the prepared overlay without a rebuild, so slow later drawing cannot pass the deadline as "on" (R2);
 * 4c response-length and interval-shape schema cases with the file re-pinned (R3). */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'), cp = require('child_process');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '';
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean), run = g => !ONLY.length || ONLY.includes(g);
const rd = f => fs.readFileSync(path.join(ROOT, f)), sha256 = b => crypto.createHash('sha256').update(b).digest('hex');
const sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const OD = 'assets/signals/spectral-oli/', OSRC = JSON.parse(rd(OD + 'SOURCE.json')), ORAW = rd(OD + OSRC.assets.data.file), OB = JSON.parse(ORAW);
const NRAW = rd('assets/signals/spectral/usgs-splib07a-beck-3.json'), N = JSON.parse(NRAW);
const JS = rd('signals-spectral.js').toString(), OJS = rd('signals-spectral-oli.js').toString(), HTML = rd('signals.html').toString();
const HTML0 = cp.execSync('git show e4e3e7574dbf0aea3fd8a1f90264a06159c49a69:signals.html', { cwd: ROOT, maxBuffer: 1 << 26 }).toString();
const CAP = { overlay: 9000, data: 9000, module: 19000,   /* module: Chad's accepted cap, 17 Dec 2026 (SIGNALS tiles) */ firstOpen: 45000, increment: 18000, cumulative: 63000, html: 3000 };   // D8 B1 + §2 D7
const KEYS = ['kaolinite', 'hematite', 'grass'], NAMES = ['Kaolinite CM9', 'Hematite GDS27', 'Lawn grass GDS91'], IDS = OB.bands.map(b => b.id);

// fault controls: [file, group, edits]; js = §2 module, oli = overlay module, html = page
const BREAKS = {
  'nominal-box': ['oli', 'edges', [["const a = X(b.halfmax_um[0]), z = X(b.halfmax_um[1]), c = (a + z) / 2;", "const a = X(b.usgs_centre_um - b.usgs_fwhm_um / 2), z = X(b.usgs_centre_um + b.usgs_fwhm_um / 2), c = (a + z) / 2;"]]],
  'withheld-drawn': ['oli', 'values', [["const v = D.samples[j].value[k]; if (v !== null) s += bar(", "const v = D.samples[j].value[k] ?? 0.79111; if (v !== null) s += bar("]]],
  'centre-dot': ['oli', 'values', [["bar(f(ha, 1), f(hz, 1), +f(Y(v), 1), c, 4, 'sf-oli-pbar', key)", "bar(f((ha + hz) / 2, 1), f((ha + hz) / 2, 1), +f(Y(v), 1), c, 4, 'sf-oli-pbar', key)"]]],
  'swap-centre': ['oli', 'values', [["`band value ${f(v, 5)} ± ", "`band value ${f(c ?? v, 5)} ± "]]],
  'bridge-gaps': ['oli', 'gaps', [["if (on) { const p = f(X(w[i]), 1) + ' ' + f(Y(r[i]), 1); d += (prev ? 'L' : 'M') + p;", "if (on) { const p = f(X(w[i]), 1) + ' ' + f(Y(r[i]), 1); d += (d ? 'L' : 'M') + p;"]]],
  'box-response': ['oli', 'response', [["rp += (rp ? 'L' : 'M') + f(X(x), 1) + ' ' + f(Y(v), 1);", "rp += (rp ? 'L' : 'M') + f(X(x), 1) + ' ' + f(Y(x >= b.halfmax_um[0] && x <= b.halfmax_um[1] ? 1 : 0), 1);"]]],
  'landsat9-label': ['js', 'wording', [["Show Landsat 8 OLI bands (18 KB)", "Show Landsat 9 OLI-2 bands (18 KB)"]]],
  'link-to-em': ['html', 'wording', [['Nothing here can be compared with section 1’s image to identify a material.', 'See <a href="#em">section 1</a> to identify the materials.']]],
  'cache-across-opens': ['js', 'requests', [["function clearView() { oliReset(); view.hidden = true;", "function clearView() { view.hidden = true;"]]],
  'no-cap': ['oli', 'size', [["const buf = await cap(r, pin[1]); if (!alive()) return null;", "const buf = await r.arrayBuffer(); if (!alive()) return null;"]]],
  'no-hash': ['oli', 'hash', [["if (buf.byteLength !== pin[1] || await hex(buf) !== pin[2])", "if (buf.byteLength !== pin[1])"]]],
  'schema-rule-dropped': ['oli', 'schema', [["|| D.schema !== 'me-signals-spectral-oli-1' ", ""]]],
  'retry-after-integrity': ['js', 'hash', [["O.term = kind === 'integrity' || kind === 'schema';", "O.term = false;"]]],
  'no-prereveal-check': ['js', 'deadline', [["    if (left() < 0) throw E(LATE, 'timeout');\n    clearTimeout(tm);", "    clearTimeout(tm);"]]],
  'stale-adopt': ['js', 'stale', [["const alive = () => gen === O.gen && sg === S.gen && O.state === 'loading' && !ctl.signal.aborted;", "const alive = () => true;"], ["function oliRetire() { O.gen++; if (O.ctl) O.ctl.abort();", "function oliRetire() { O.gen++; if (0) O.ctl.abort();"]]],
  'fail-leaves-overlay': ['js', 'isolation,deadline', [["  redraw(); oliUi(`Bands not shown", "  oliUi(`Bands not shown"]]],
  'module-failure-terminal': ['js', 'module', [["rej(E('its code failed to load or match its fingerprint', 'module'))", "rej(E('its code failed to load or match its fingerprint', 'integrity'))"]]],
  'labels-overlap': ['oli', 'narrow', [["if (c - last >= 18) {", "if (c - last >= 0) {"]]],
  'em-caption-changed': ['html', 'em', [["passing over at 10:36 South African time", "passing over at 10:37 South African time"]]],
  'shared-timer': ['js', 'r1', [["  } catch (e) { clearTimeout(tm); if (alive())", "  } catch (e) { clearTimeout(O.tm); if (alive())"]]],
  'rebuild-on-commit': ['js', 'r2', [["    for (const e of view.querySelectorAll('[visibility=hidden]')) e.removeAttribute('visibility');\n    $('sf-oli-panel').hidden = false; oliUi('');", "    redraw(); oliUi('');"]]],
  'length-rule-dropped': ['oli', 'schema', [["r.length !== LEN[i] || b.halfmax_um.length + b.positive_um.length !== 4", "r.length < 3"]]],
  'overlay-over-cap': ['oli', 'static', [["(() => {\n'use strict';", "(() => {\n'use strict';\n/*" + 'x'.repeat(200) + "*/"]]],
};
if (BREAK && !BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
const apply = (src, edits) => { for (const [a, z] of edits) { const i = src.lastIndexOf(a); if (i < 0) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 80)}`); process.exit(2); } src = src.slice(0, i) + z + src.slice(i + a.length); } return src; };
let jsS = JS, oliS = OJS, htmlS = HTML;
if (BREAK) { const [f, , e] = BREAKS[BREAK]; if (f === 'js') jsS = apply(jsS, e); else if (f === 'oli') oliS = apply(oliS, e); else htmlS = apply(htmlS, e); console.log(`BREAK applied (pattern found): ${BREAK}`); }
const restamp = (js, oli, data) => js.replace(/"module":\["signals-spectral-oli\.js","[^"]+"\]/, `"module":["signals-spectral-oli.js","${sri(oli)}"]`)
  .replace(/"data":\["usgs-splib07-oli-bands\.json",\d+,"[0-9a-f]{64}"\]/, `"data":["usgs-splib07-oli-bands.json",${data.length},"${sha256(data)}"]`);
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 500) : ''); } };

// ---------- static: pins, sizes, page text
if (run('static') || run('em') || run('wording')) {
  ok('0a band file pinned in SOURCE and module', sha256(ORAW) === OSRC.assets.data.sha256 && ORAW.length === OSRC.assets.data.bytes && JS.includes(`"usgs-splib07-oli-bands.json",${ORAW.length},"${sha256(ORAW)}"`));
  ok('0b overlay SRI in the module equals the overlay file', JS.includes(sri(OJS)));
  ok('0c page integrity for the module equals the module', HTML.includes(sri(JS)));
  const sizes = { overlay: Buffer.byteLength(oliS), data: ORAW.length, module: Buffer.byteLength(JS), html: Buffer.byteLength(htmlS) - Buffer.byteLength(HTML0) };
  sizes.firstOpen = sizes.module + NRAW.length; sizes.increment = sizes.overlay + sizes.data; sizes.cumulative = sizes.firstOpen + sizes.increment;
  // 0d's html item is a historical gate (13 Dec 2026, C6 RC): measured on 05ef230 / e4e3e75 by run('spectraloli'), same 3,000 B cap; the other A13 items stay live.
  for (const k of Object.keys(CAP)) if (k !== 'html') ok(`0d A13 ${k} within its cap (${sizes[k]} <= ${CAP[k]})`, sizes[k] <= CAP[k], sizes[k]);
  console.log('measured', JSON.stringify(sizes));
  const em = s => s.slice(s.indexOf('<section id="em"'), s.indexOf('</section>', s.indexOf('<section id="em"')));
  const L0 = cp.execSync('git show e4e3e7574dbf0aea3fd8a1f90264a06159c49a69:signals-landsat.js', { cwd: ROOT, maxBuffer: 1 << 26 });
  // 0e is a historical gate (13 Dec 2026, C7 preview): measured on C2's reviewed pair 05ef230 / e4e3e75 in phase1/signals/historical-gates.cjs
  // (same "section 1 HTML and signals-landsat.js unchanged" test). Measured on this tree it failed by construction once C7 changed §1 under its own review.
  void em; void L0; for (const r of require('./signals/historical-gates.cjs').run('spectraloli')) ok(r.name, r.pass, r.info);
  const note = htmlS.slice(htmlS.indexOf('id="sf-oli-tab"'), htmlS.indexOf('</details>', htmlS.indexOf('id="sf-oli-tab"')));
  for (const [n, re] of [['Landsat 8 named', /These are <b>Landsat 8<\/b> OLI bands/], ['OLI-2 sentence', /Section 1’s Cape Town image comes from Landsat 9’s OLI-2<\/b>, a similar instrument whose responses are not shown and were not used here/],
    ['not satellite measurements', /not satellite measurements/], ['NASA ranges differ', /NASA’s rounded band ranges \(band 7: 2\.11–2\.29 µm\), which differ slightly, and neither is the full response/],
    ['no identification', /Nothing here can be compared with section 1’s image to identify a material\./]]) ok('0f A8/A12 static wording: ' + n, re.test(note));
  ok('0g A9 no link from the band block to section 1', !/href="#em"/.test(note));
  const cells = [...note.matchAll(/<tr><th scope="row">(B\d)[^<]*<\/th>((?:<td>[^<]*<\/td>){3})<\/tr>/g)].map(m => [m[1], [...m[2].matchAll(/<td>([^<]*)<\/td>/g)].map(x => x[1])]);
  const exp = IDS.map((id, k) => [id, OB.samples.map(s => s.value[k] === null ? null : s.value[k].toFixed(5))]);
  ok('0h D10 static table equals the band file (5 dp)', cells.length === 7 && cells.every(([id, c], k) => id === exp[k][0] && c.every((t, j) => exp[k][1][j] === null ? /^withheld: 95\.3 % of the band falls on measured channels \(USGS publishes 0\.79111; its gap handling is not documented\)$/.test(t) : t === exp[k][1][j])), cells);
}

async function page(o = {}) {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: o.w || 1200, height: 900 } });
  const log = { oliMod: 0, oliData: 0, nat: 0, held: [] }, errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis|usgs\.gov|sciencebase/, r => r.abort());
  const data = o.data ? Buffer.from(o.data) : ORAW, oli = o.oli || oliS;
  const js = restamp(jsS, oli, o.keepPin ? ORAW : data);
  await p.route(/signals\.html(\?|$)/, r => r.fulfill({ contentType: 'text/html', body: htmlS.replace(/(s\.src='signals-spectral\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(js)}'`) }));
  await p.route(/signals-spectral\.js(\?|$)/, r => r.fulfill({ contentType: 'application/javascript', body: js }));
  await p.route(/signals-spectral-oli\.js(\?|$)/, async r => { log.oliMod++; if (o.modBlock && log.oliMod <= o.modBlock) return r.abort('failed');
    if (o.holdMod) { log.held.push(r); return; }
    try { await r.fulfill({ contentType: 'application/javascript', body: oli }); } catch (e) { /* aborted */ } });
  await p.route(/assets\/signals\/spectral\//, r => { log.nat++; return r.fulfill({ body: NRAW, contentType: 'application/json' }); });
  await p.route(/assets\/signals\/spectral-oli\//, async r => { const n = ++log.oliData;
    if (o.hold && n === 1) await o.hold;
    if (o.http && n === 1) return r.fulfill({ status: o.http, body: 'unavailable' });
    if (o.delay && n === 1) await new Promise(z => setTimeout(z, o.delay));
    let body = data; if (o.tamper && n === 1) { body = Buffer.from(body); body[body.length - 30] ^= 1; }
    try { await r.fulfill({ body, contentType: 'application/json' }); } catch (e) { /* aborted */ } });
  if (o.init) await p.addInitScript(o.init);
  await p.goto(BASE + '/signals.html?design=full'); await p.waitForTimeout(200);
  return { b, p, log, errs };
}
const openReady = async p => { await p.click('#sf-open'); await p.waitForFunction(() => window.__sgSpectralState.state === 'ready', null, { timeout: 30000 }); };
const Os = p => p.evaluate(() => ({ ...window.__sgSpectralState.oli, s2: window.__sgSpectralState.state }));
const oliSettle = p => p.waitForFunction(() => ['on', 'failed'].includes(window.__sgSpectralState.oli.state), null, { timeout: 40000 });
const switchOn = async p => { await p.click('#sf-oli'); await oliSettle(p); return Os(p); };
const leave = p => p.evaluate(() => dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
const base = p => p.evaluate(() => { const ls = [...document.querySelectorAll('#sf-svg .sf-line')], ds = [...document.querySelectorAll('#sf-svg .sf-dots')];
  return { runs: ls.map(e => (e.getAttribute('d').match(/M/g) || []).length).join('/'), dots: ds.map(e => (e.getAttribute('d').match(/M/g) || []).length).join('/') }; });
const overlayEls = p => p.evaluate(() => ({ iv: document.querySelectorAll('#sf-svg .sf-oli-iv').length, bars: document.querySelectorAll('#sf-svg .sf-oli-bar').length,
  panelHidden: document.getElementById('sf-oli-panel').hidden, panelEmpty: document.getElementById('sf-oli-panel').innerHTML === '',
  box: document.getElementById('sf-oli').checked, dis: document.getElementById('sf-oli').disabled, retry: !document.getElementById('sf-oli-retry').hidden, st: document.getElementById('sf-oli-st').textContent }));
const pick = async (p, id) => { await p.click(`#sf-oli-panel [data-band="${id}"]`); await p.waitForFunction(i => window.__sgSpectralState.oli.sel === i, id); };
const isolated = async (p, name) => { const bb = await base(p), e = await overlayEls(p), s = await Os(p);
  ok(name + ' A10i base graph intact, §2 ready, no overlay element left', bb.runs === '3/1/3' && bb.dots === '470/474/457' && s.s2 === 'ready' && e.iv === 0 && e.bars === 0 && e.panelHidden && e.panelEmpty && !e.box, { bb, e, s }); };
const bad = (mut) => { const D = JSON.parse(ORAW); mut(D); return JSON.stringify(D); };

(async () => {
  // A1 edges, A2–A5 values and readout, A8 runtime wording, A9 colours
  if (run('edges') || run('values') || run('wording')) { const { b, p, log, errs } = await page(); try {
    await openReady(p); ok('1a no overlay request before the switch', log.oliMod === 0 && log.oliData === 0, log);
    const s = await switchOn(p); ok('1b overlay on after one switch', s.state === 'on', s);
    const g = await p.evaluate(() => { const v = document.getElementById('sf-svg').getAttribute('viewBox').split(' ').map(Number); return { w: v[2] }; }), pw = g.w - 58;
    const rects = await p.$$eval('#sf-svg .sf-oli-iv', rs => rs.map(r => [r.dataset.b, +r.getAttribute('x'), +r.getAttribute('width'), r.getAttribute('fill')]));
    const um = x => 0.25 + (x - 46) / pw * 2.75;
    const edgeErr = rects.map(([id, x, w], k) => Math.max(Math.abs(um(x) - OB.bands[k].halfmax_um[0]), Math.abs(um(x + w) - OB.bands[k].halfmax_um[1])));
    ok('1c A1 seven intervals at the measured half-maximum crossings (≤ 0.00005 µm)', rects.length === 7 && rects.every((r, k) => r[0] === IDS[k]) && Math.max(...edgeErr) <= 0.00005, edgeErr);
    ok('1d A9 intervals neutral grey, never a sample colour', rects.every(r => r[3] === '#8a94a3'));
    const mainBars = await p.$$eval('#sf-svg .sf-oli-bar', bs => bs.map(e => [e.dataset.b, e.dataset.k]));
    const wide = rects.filter(r => r[2] >= 8).map(r => r[0]);
    const expMain = OB.bands.flatMap((bd, k) => wide.includes(bd.id) ? OB.samples.map((sm, j) => sm.value[k] === null ? null : [bd.id, KEYS[j]]).filter(Boolean) : []);
    ok('1e A2/D5 main graph bars only on intervals ≥ 8 px, never for withheld kaolinite B5', JSON.stringify(mainBars) === JSON.stringify(expMain) && !mainBars.some(([id, k]) => id === 'B5' && k === 'kaolinite'), { mainBars, wide });
    let supported = 0, valuesOk = true, centreOk = true, spanOk = true, withheldOk = false; const why = [];
    for (const id of IDS) {
      await pick(p, id); const k = IDS.indexOf(id);
      const pb = await p.$$eval('#sf-oli-panel .sf-oli-pbar', bs => bs.map(e => [e.dataset.k, e.getAttribute('d')]));
      const piv = await p.$eval('#sf-oli-panel .sf-oli-piv', r => [+r.getAttribute('x'), +r.getAttribute('width')]);
      const txt = await p.textContent('#sf-oli-panel p[aria-live]');
      supported += pb.length;
      OB.samples.forEach((sm, j) => { const v = sm.value[k], bar = pb.find(x => x[0] === KEYS[j]);
        if (v === null) { if (bar) { valuesOk = false; why.push('bar for withheld ' + id); }
          withheldOk = withheldOk || (id === 'B5' && j === 0 && txt.includes('Kaolinite CM9: no band value drawn; 95.3 % of this band’s response falls on measured channels. USGS publishes 0.79111; how USGS treated the deleted channels at 0.835–0.843 µm is not documented.'));
          return; }
        if (!txt.includes(`${NAMES[j]}: band value ${v.toFixed(5)} ± ${sm.errorbar[k].toFixed(5)}`)) { valuesOk = false; why.push(`readout ${id} ${KEYS[j]}`); }
        const m = bar && bar[1].match(/^M([\d.]+) ([\d.]+)H([\d.]+)/);
        if (!m || Math.abs(+m[1] - piv[0]) > 0.11 || Math.abs(+m[3] - (piv[0] + piv[1])) > 0.11) { spanOk = false; why.push(`span ${id} ${KEYS[j]}`); }
        if (m && Math.abs((1 - (+m[2] - 10) / 186) - v) > 0.0006) { valuesOk = false; why.push(`bar height ${id} ${KEYS[j]}`); }
        const c = sm.centre_estimate[k]; if (c !== null && !txt.includes(`about ${c.toFixed(5)}`)) { centreOk = false; why.push(`centre ${id} ${KEYS[j]}`); } });
    }
    ok('1f A2 the 20 supported values across the seven panel selections, readout equal to the band file', supported === 20 && valuesOk, { supported, why });
    ok('1g A3 kaolinite B5 withheld: no bar; readout gives coverage and the qualified USGS number', withheldOk, why);
    ok('1h A4 band values are bars spanning the interval, not points', spanOk, why);
    await pick(p, 'B7'); const t7 = await p.textContent('#sf-oli-panel p[aria-live]');
    ok('1i A5 kaolinite B7: band 0.40712, centre about 0.30127, labelled as a linear estimate', t7.includes('Kaolinite CM9: band value 0.40712 ± 0.00196; curve at the USGS centre about 0.30127; difference −0.10585') && t7.includes('Centre values: linear estimates between neighbouring measured channels') && centreOk, t7);
    ok('1j D6 band error bars labelled', t7.includes('±: USGS’s band error bar, method not documented, not total uncertainty'));
    const pan = await p.innerHTML('#sf-oli-panel');
    ok('1k A8 runtime wording: Landsat 8 named, not satellite measurements, no Landsat 9 / OLI-2 on the overlay', /\(Landsat 8 OLI\)/.test(pan) && /not satellite measurements/.test(pan) && !/Landsat 9|OLI-2/.test(pan) && /Show Landsat 8 OLI bands/.test(await p.textContent('label:has(#sf-oli)')));
    ok('1l no page errors', errs.length === 0, errs);
  } finally { await b.close(); } }

  // A6 gaps: full graph with overlay on and off; panel subsets per band
  if (run('gaps') || run('response')) { const { b, p } = await page(); try {
    await openReady(p); const b0 = await base(p); await switchOn(p); const b1 = await base(p);
    ok('2a A6 full graph runs 3/1/3 and dots 470/474/457 with overlay off and on', b0.runs === '3/1/3' && b0.dots === '470/474/457' && JSON.stringify(b0) === JSON.stringify(b1), { b0, b1 });
    let gapsOk = true, respOk = true; const why = [];
    for (const id of IDS) { await pick(p, id); const bd = OB.bands[IDS.indexOf(id)], [p0, p1] = bd.positive_um, m = (p1 - p0) / 10, x0 = p0 - m, x1 = p1 + m;
      for (const k of KEYS) { const r = N[k].reflectance, w = N.wavelength_um; let dots = 0, runsN = 0, prev = false;
        for (let i = 0; i < w.length; i++) { const on = w[i] >= x0 && w[i] <= x1 && r[i] !== null; if (on) { dots++; if (!prev) runsN++; } prev = on; }
        const got = await p.evaluate(kk => { const d = document.querySelector(`#sf-oli-panel .sf-oli-nat[data-k="${kk}"]`).getAttribute('d'), q = document.querySelector(`#sf-oli-panel .sf-oli-dot[data-k="${kk}"]`).getAttribute('d');
          return [(q.match(/M/g) || []).length, (d.match(/M/g) || []).length]; }, k);
        if (got[0] !== dots || got[1] !== runsN) { gapsOk = false; why.push([id, k, got, dots, runsN]); } }
      const pts = await p.$eval('#sf-oli-panel .sf-oli-resp', e => e.getAttribute('d').split(/[ML]/).filter(Boolean).map(s => s.trim().split(' ').map(Number)));
      const exp = bd.response.map((v, i) => [bd.response_start_um + i * 0.001, v]).filter(([x]) => x >= x0 && x <= x1);
      if (pts.length !== exp.length || pts.some((q, i) => Math.abs((1 - (q[1] - 10) / 186) - exp[i][1]) > 0.0006)) { respOk = false; why.push(['resp', id, pts.length, exp.length]); }
      const txt = await p.textContent('#sf-oli-panel p[aria-live]');
      if (!txt.includes(`${(bd.outside_halfmax_share * 100).toFixed(1)} % of the response outside it`)) { respOk = false; why.push(['share', id]); } }
    ok('2b A6 panel: wavelength-clipped channels and runs equal the native data in each band window (no bridged gap)', gapsOk, why);
    ok('2c A7 panel response equals the drawing representation (4 dp, zero-clipped); outside share from the band file', respOk, why);
  } finally { await b.close(); } }

  // A10a requests and cache scope; A10g leave
  if (run('requests')) { const { b, p, log } = await page(); try {
    await openReady(p); await switchOn(p); ok('3a A10a one module and one data request on first use', log.oliMod === 1 && log.oliData === 1, log);
    await p.click('#sf-oli'); await p.click('#sf-oli'); await oliSettle(p); ok('3b A10a Off → On within the Open: no new request', log.oliMod === 1 && log.oliData === 1 && (await Os(p)).state === 'on', log);
    await leave(p); const e = await p.evaluate(() => ({ s: window.__sgSpectralState.state, o: window.__sgSpectralState.oli.state, api: !!window.__sgSpectralOli }));
    ok('3c A10g leaving releases the overlay and its cache', e.s === 'idle' && e.o === 'off' && !e.api, e);
    await openReady(p); const e2 = await overlayEls(p); ok('3d A10g reopened §2 starts Off', !e2.box && e2.iv === 0, e2);
    await switchOn(p); ok('3e A10a new Open: fresh module and data requests', log.oliData === 2 && log.oliMod === 2, log);
  } finally { await b.close(); } }

  // A10b size, A10c hash, A10d schema: terminal, no retry, isolated
  if (run('size') || run('hash') || run('schema')) {
    const cases = [];
    if (run('size')) cases.push(['4a A10b body over the pin: stopped, terminal', { data: Buffer.concat([ORAW, Buffer.from(' '.repeat(50))]), keepPin: true }, 'integrity', /larger than expected/]);
    if (run('hash')) cases.push(['4b A10c same length, one byte changed: terminal', { tamper: true, keepPin: true }, 'integrity', /does not match its fingerprint/]);
    if (run('schema')) for (const [n, mut] of [['parse', null], ['6 bands', D => D.bands.pop()], ['crossings reversed', D => { D.bands[2].halfmax_um.reverse(); }], ['value 1.2', D => { D.samples[1].value[3] = 1.2; }],
      ['B5 value while withheld', D => { D.samples[0].value[4] = 0.79111; }], ['wrong schema string', D => { D.schema = 'me-signals-spectral-oli-2'; }],
      ['R3 extra response node (B1, 36)', D => { D.bands[0].response.push(0); }], ['R3 missing response node (B4, 68)', D => { D.bands[3].response.pop(); }],
      ['R3 half-maximum interval with 3 values', D => { D.bands[2].halfmax_um.push(0.6); }]])
      cases.push([`4c A10d schema: ${n}`, { data: mut ? bad(mut) : '{"schema":' }, 'schema', mut ? /not valid/ : /not valid \(parse\)/]);
    for (const [name, o, kind, re] of cases) { const { b, p } = await page(o); try {
      await openReady(p); const s = await switchOn(p), e = await overlayEls(p);
      ok(name + ` (${kind}; no retry; switch disabled)`, s.state === 'failed' && s.kind === kind && re.test(s.why) && !e.retry && e.dis, { s, e });
      await isolated(p, name);
    } finally { await b.close(); } }
  }

  // A10e deadline: late data → timeout with retry; synchronous preparation past 15 s → pre-reveal check
  if (run('deadline')) {
    { const { b, p, log } = await page({ delay: 15600 }); try {
      await openReady(p); const s = await switchOn(p), e = await overlayEls(p);
      ok('5a A10e data later than 15 s: timeout, Try again offered', s.state === 'failed' && s.kind === 'timeout' && e.retry && !e.dis, { s, e });
      await isolated(p, '5a'); await p.click('#sf-oli-retry'); await oliSettle(p);
      ok('5b A10e Try again starts fresh and succeeds', (await Os(p)).state === 'on' && log.oliData === 2, log);
    } finally { await b.close(); } }
    { const slow = oliS.replace("function draw(D, N, sel, g, X0, X1, p, pend, onPick) {", "function draw(D, N, sel, g, X0, X1, p, pend, onPick) { if (pend) { const t = performance.now(); while (performance.now() - t < 900); }");
      const { b, p } = await page({ delay: 14500, oli: slow }); try {
      await openReady(p); const s = await switchOn(p);
      ok('5c A10e synchronous preparation crossing 15 s is caught before reveal', s.state === 'failed' && s.kind === 'timeout', s);
      await isolated(p, '5c');
    } finally { await b.close(); } }
  }

  // A10f pending Off; A10h stale result
  if (run('stale')) {
    { let rel; const hold = new Promise(z => { rel = z; }); const { b, p } = await page({ hold }); try {
      await openReady(p); await p.click('#sf-oli'); await p.waitForTimeout(300); await p.click('#sf-oli'); rel(); await p.waitForTimeout(1500);
      const s = await Os(p), e = await overlayEls(p);
      ok('6a A10f Off while loading: overlay never appears, state off', s.state === 'off' && e.iv === 0 && e.panelHidden && !e.box, { s, e });
    } finally { await b.close(); } }
    { let rel; const hold = new Promise(z => { rel = z; }); const { b, p, log } = await page({ hold }); try {
      await openReady(p); await p.click('#sf-oli'); await p.waitForTimeout(300); await p.click('#sf-oli'); await p.click('#sf-oli'); await oliSettle(p);
      const g1 = await Os(p); await pick(p, 'B3'); rel(); await p.waitForTimeout(1500); const g2 = await Os(p), e = await overlayEls(p);
      ok('6b A10h the first generation’s late result changes nothing (state, selection, one set of intervals)', g1.state === 'on' && g2.state === 'on' && g2.gen === g1.gen && g2.sel === 'B3' && e.iv === 7 && log.oliData === 2, { g1, g2, e, log });
    } finally { await b.close(); } }
  }

  // A10i isolation after network and draw failures; A10j module failure
  if (run('isolation') || run('module')) {
    if (run('isolation')) { const { b, p, log } = await page({ http: 503 }); try {
      await openReady(p); const s = await switchOn(p), e = await overlayEls(p);
      ok('7a network failure: retry offered', s.state === 'failed' && s.kind === 'network' && e.retry, { s, e }); await isolated(p, '7a');
      await p.click('#sf-oli-retry'); await oliSettle(p); ok('7b retry after a network failure works', (await Os(p)).state === 'on' && log.oliData === 2, log);
    } finally { await b.close(); } }
    if (run('isolation')) { const brk = oliS.replace("  return pend ? L.map(", "  if (pend) throw new Error('x');\n  return pend ? L.map(");   // fails after the panel was filled
      const { b, p } = await page({ oli: brk }); try {
      await openReady(p); const s = await switchOn(p), e = await overlayEls(p);
      ok('7c drawing failure: overlay withdrawn, retry offered', s.state === 'failed' && s.kind === 'draw' && e.retry, { s, e }); await isolated(p, '7c');
    } finally { await b.close(); } }
    if (run('module')) { const { b, p, log } = await page({ modBlock: 1 }); try {
      await openReady(p); const s = await switchOn(p), e = await overlayEls(p);
      ok('7d A10j overlay code blocked: failed module, retry offered (disclosed: SRI and network failures look the same)', s.state === 'failed' && s.kind === 'module' && e.retry && !e.dis, { s, e });
      await isolated(p, '7d'); if (e.retry) { await p.click('#sf-oli-retry'); await oliSettle(p); }
      ok('7e retry after a module failure loads it', (await Os(p)).state === 'on' && log.oliMod === 2, log);
    } finally { await b.close(); } }
  }

  // R1: an old attempt's late module error must not cancel the newer attempt's deadline
  if (run('r1')) { const { b, p, log } = await page({ holdMod: true }); try {
    await openReady(p); await p.click('#sf-oli'); await p.waitForFunction(() => window.__sgSpectralState.oli.state === 'loading');
    await p.waitForTimeout(300); await p.click('#sf-oli'); await p.waitForTimeout(300);
    const t0 = Date.now(); await p.click('#sf-oli'); await p.waitForTimeout(500);
    const n = await p.evaluate(() => document.querySelectorAll('script[src*="signals-spectral-oli"]').length);
    ok('9a0 old and newer attempts each have their own script element; the shared request stays held', n === 2 && log.held.length === 1 && (await Os(p)).state === 'loading', { n, held: log.held.length });
    // the old attempt's script error arrives late, on its own element, after the newer attempt installed its timer (GPT's schedule)
    await p.evaluate(() => document.querySelectorAll('script[src*="signals-spectral-oli"]')[0].dispatchEvent(new Event('error')));
    await p.waitForTimeout(Math.max(0, 16200 - (Date.now() - t0))); const s = await Os(p), e = await overlayEls(p);
    ok('9a R1 newer attempt still times out after an old module error (stalled request)', s.state === 'failed' && s.kind === 'timeout' && e.retry, { s, e });
    await isolated(p, '9a');
  } finally { await b.close(); } }

  // R2: commit exposes the prepared overlay; a slow visible draw cannot complete the commit past the deadline
  if (run('r2')) { const slow = oliS.replace("function draw(D, N, sel, g, X0, X1, p, pend, onPick) {", "function draw(D, N, sel, g, X0, X1, p, pend, onPick) { if (!pend) { const t = performance.now(); while (performance.now() - t < 1200); }");
    const { b, p } = await page({ delay: 14200, oli: slow }); try {
    await openReady(p);
    await p.evaluate(() => { window.__t0 = performance.now(); window.__iv = setInterval(() => { const s = window.__sgSpectralState.oli.state; if ((s === 'on' || s === 'failed') && !window.__at) window.__at = [s, performance.now() - window.__t0]; }, 5); });
    await p.click('#sf-oli'); await oliSettle(p); await p.waitForTimeout(1500);
    const at = await p.evaluate(() => window.__at), vis = await p.evaluate(() => document.querySelectorAll('#sf-svg [visibility=hidden]').length);
    ok('9b R2 overlay committed on time from its hidden preparation (no rebuild after the last check)', at && at[0] === 'on' && at[1] <= 15000 && vis === 0, { at, vis });
  } finally { await b.close(); } }

  // A11 narrow widths
  if (run('narrow')) for (const w of [320, 360, 390]) { const { b, p } = await page({ w }); try {
    await openReady(p); await switchOn(p);
    const r = await p.evaluate(() => { const ls = [...document.querySelectorAll('#sf-svg .sf-oli-lab')].map(t => t.getBBox()).sort((a, b) => a.x - b.x);
      let overlap = 0; for (let i = 1; i < ls.length; i++) if (ls[i].x < ls[i - 1].x + ls[i - 1].width) overlap++;
      return { labels: ls.length, overlap, sw: document.documentElement.scrollWidth, iw: innerWidth }; });
    ok(`8a A11 ${w} px: band labels do not overlap, no horizontal page overflow`, r.overlap === 0 && r.labels >= 1 && r.sw <= r.iw, r);
    await p.focus('#sf-oli-panel [data-band="B2"]'); await p.keyboard.press('Enter'); await p.waitForFunction(() => window.__sgSpectralState.oli.sel === 'B2');
    ok(`8b A11 ${w} px: band panel usable by keyboard`, (await Os(p)).sel === 'B2' && /^B2 Blue/.test((await p.textContent('#sf-oli-panel p[aria-live]')).trim()));
  } finally { await b.close(); } }

  console.log(`signals-spectral-oli-ui${BREAK ? ' [BREAK ' + BREAK + ']' : ''}${ONLY.length ? ' [ONLY ' + ONLY.join(',') + ']' : ''}: ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('ERROR', e && e.stack || e); process.exit(1); });
