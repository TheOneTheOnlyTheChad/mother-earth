/* Moon 12b: one pass of LOLA detector returns (moon.html, moonpts.js; moonglobe.js click dispatcher) — real globe.gl 2.45.0 under SwiftShader.
 * MOON-LOLA-RDR-PROPOSAL rev 2 §8 with Chad's D1-D9 and GPT's rev 2 recheck notes 1-4. Expected values come from the served asset decoded
 * here, the builder's report and phase1/moonsci/build_lola.py's ramp (via python), not from the page.
 *  A. asset: the page's pins equal the served file; the colour table equals build_lola.ramp_lut(); every decoded return equals our decode
 *  B. loading: nothing fetched while off; one request on first open, none on re-entry; cancel while loading; a late answer after close is
 *     dropped; the deadline ends the request (shortened here) and a late answer after it is dropped; failure message and retry; globe not ready
 *     (control disabled, then enabled); globe library failure (the row is withdrawn, nothing half open)
 *  C. page rejections: crafted files with their pins injected so the page's own checks decide (header fields, grid identity, time origin,
 *     period, magic, header length, counts/length, detector, position, height, cell, time, order, segment starts, segment detector mix), gz pin, raw pin
 *  D. picking: a visible marker selects its frame; a click 30 px away does not; touch reach 20 px vs pointer 12 px; far-side and beyond-the-
 *     limb markers can never be selected (ordinary and closest zoom); ties (equal distance: earlier time, then lower detector); grouped frame
 *     readout equals our decode with differences h - cell; next return; centre read with distance and its no-hit result; keyboard stepping
 *  E. coexistence: height readout works with returns on (away from markers) and after off; a marker click is consumed (height readout
 *     unchanged); subscribers back to one after off and after repeated toggles; camera, Lit as now, the LRO path and the science map
 *     unchanged by open and close; the both-dates note; no height-grid request from this layer
 *  F. drawing: own particle sets only (no paths, labels or rings added); fixed altitude; renderer geometries back to baseline after close
 *  G. measured: first-use load and apply time, draw calls with and without the layer (reported, not judged)
 *  H. wording: legend, Sources (full-pass statistics labelled, endpoint caveat, June note), 360 px layout
 * Run: node phase1/moon-lolapts-ui.test.cjs [base-url]   (static server on the repo, default 127.0.0.1:8899)
 * BREAK=noface|consume|nogen|nodispose|nohdr|noorder|noseg|noelapsed|replace|nocellchk|notouch must each fail. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const crypto = require('crypto'); const zlib = require('zlib');
const { execFileSync } = require('child_process');
const BASE = process.argv[2] || 'http://127.0.0.1:8899'; const BREAK = process.env.BREAK || '';
const ROOT = path.join(__dirname, '..');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
let pass = 0, fail = 0;
const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const GZ = fs.readFileSync(path.join(ROOT, 'assets/moon/lola/lolapts2-132161507-s28-R1.bin.gz')), RAW = zlib.gunzipSync(GZ);
const HL = RAW.readUInt32LE(8), HDR = JSON.parse(RAW.subarray(12, 12 + HL).toString('utf8')), O = 12 + HL, N = HDR.points, NS = HDR.segments;
const P = i => { const b = O + 17 * i; return { t: RAW.readUInt32LE(b), det: RAW[b + 4], lat: RAW.readInt32LE(b + 5) / 1e6, lng: RAW.readInt32LE(b + 9) / 1e6, h: RAW.readInt16LE(b + 13), cell: RAW.readInt16LE(b + 15) }; };
const PTS = Array.from({ length: N }, (_, i) => P(i));
const SEG = Array.from({ length: NS }, (_, k) => RAW.readUInt32LE(O + 17 * N + 4 * k));
const FRAMES = new Map(); PTS.forEach((p, i) => { const a = FRAMES.get(p.t); if (a) a.push(i); else FRAMES.set(p.t, [i]); });
const LUT = execFileSync('python3', ['-I', '-c', "import sys; sys.path.insert(0,'" + path.join(ROOT, 'phase1/moonsci') + "'); from build_lola import ramp_lut; print(''.join('%02x%02x%02x'%tuple(c) for c in ramp_lut()))"]).toString().trim().match(/.{6}/g);
const T0 = Date.UTC(2013, 7, 4, 15, 7, 10) + 373.638;
const hms = t => { const d = new Date(T0 + t), p = n => String(n).padStart(2, '0'); return `${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:${p(d.getUTCSeconds())}`; };
const mFmt = v => (v < 0 ? '−' : '') + Math.abs(v).toLocaleString('en-GB') + ' m';
const dFmt = v => (v < 0 ? '−' : v > 0 ? '+' : '') + Math.abs(v).toLocaleString('en-GB') + ' m';
/** Rebuild a raw file from modified parts, then gzip; the page's pins are swapped to the crafted file's so its own checks decide. */
function craftRaw({ hdr, pts, seg, magic, hlen } = {}) {
  const h = Buffer.from(JSON.stringify(hdr || HDR)); const n = (pts || PTS).length, ns = (seg || SEG).length;
  const b = Buffer.alloc(12 + h.length + 17 * n + 4 * ns); b.write(magic || 'LOLAPTS2', 0, 'latin1'); b.writeUInt32LE(hlen !== undefined ? hlen : h.length, 8); h.copy(b, 12);
  const o = 12 + h.length; (pts || PTS).forEach((p, i) => { const q = o + 17 * i; b.writeUInt32LE(p.t, q); b[q + 4] = p.det; b.writeInt32LE(Math.round(p.lat * 1e6), q + 5); b.writeInt32LE(Math.round(p.lng * 1e6), q + 9); b.writeInt16LE(p.h, q + 13); b.writeInt16LE(p.cell, q + 15); });
  (seg || SEG).forEach((s, k) => b.writeUInt32LE(s, o + 17 * n + 4 * k)); return b;
}

(async () => {
  const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mk = async (opt = {}) => {
    const ctx = await br.newContext({ viewport: { width: opt.w || 1000, height: opt.h || 900 }, reducedMotion: 'reduce', hasTouch: !!opt.touch });
    const hits = { pts: 0, grid: 0 }; let hold = null;
    await ctx.route(/fonts\.googleapis|workers\.dev/, r => r.abort());
    await ctx.route('**/unpkg.com/globe.gl**', async r => { if (opt.libFail) return r.abort(); if (opt.libDelay) await new Promise(z => setTimeout(z, opt.libDelay));
      return r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }); });
    await ctx.route('**/ldem8-v31-m-R1.i16.gz*', r => { hits.grid++; return r.continue(); });
    await ctx.route('**/lolapts2-132161507-s28-R1.bin.gz*', async r => { hits.pts++;
      if (opt.status && !opt.cleared) return r.fulfill({ status: opt.status, body: 'no' });
      if (opt.holdPts) { await new Promise(z => { hold = z; }); }
      if (opt.gzBody) return r.fulfill({ status: 200, contentType: 'application/octet-stream', body: opt.gzBody });
      return r.continue(); });
    await ctx.route('**/moonpts.js*', r => { let s = fs.readFileSync(path.join(ROOT, 'moonpts.js'), 'utf8');
      const B = (a, b) => { if (!s.includes(a)) throw new Error('break pattern missing: ' + a); s = s.replace(a, b); };
      if (opt.gzBody) { B("gzBytes: 81554, gzSha: '649accc363d99bd318684c83dda4931cd5f093458873360f4d8b84f773083d1a'", `gzBytes: ${opt.gzBody.length}, gzSha: '${sha(opt.gzBody)}'`);
        const raw = zlib.gunzipSync(opt.gzBody); if (!opt.keepRaw) B("rawBytes: 113418, rawSha: '18927bba7f4ccfcdd682056d0f6260bed67069bda30c44d029038ec614553163'", `rawBytes: ${raw.length}, rawSha: '${sha(raw)}'`); }
      if (opt.deadline) B('DEADLINE_MS = 20000', 'DEADLINE_MS = ' + opt.deadline);
      if (opt.noAbort) B('const gen = ++S.gen, ctl = new AbortController(), t0 = performance.now();', 'const gen = ++S.gen, ctl = new AbortController(), t0 = performance.now(); ctl.abort = () => {};');
      if (BREAK === 'noface') B('return (p.x * (c.x - p.x) + p.y * (c.y - p.y) + p.z * (c.z - p.z)) / l > 0;', 'return true;');
      if (BREAK === 'consume') B("if (!hit) { say('No laser return within reach of that point.'); return false; }", "if (!hit) { say('No laser return within reach of that point.'); return true; }");
      if (BREAK === 'nogen') { B('if (gen !== S.gen || ctl.signal.aborted) return;', ''); B('if (gen !== S.gen) { undraw(); return; }', ''); }
      if (BREAK === 'nodispose') B('if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); S.freed++;', 'S.freed++;');
      if (BREAK === 'nohdr') B('for (const [k, v] of Object.entries(HDR)) if (h[k] !== v)', 'for (const [k, v] of Object.entries({})) if (h[k] !== v)');
      if (BREAK === 'noorder') B("if (i > 0 && (det[i] < det[i - 1] || (det[i] === det[i - 1] && t[i] <= t[i - 1]))) throw new Why('the returns are not in detector and time order');", '');
      if (BREAK === 'noseg') B("for (let k = 1; k < ns; k++) if (!(seg[k] > seg[k - 1] && seg[k] < n)) throw new Why('the segment starts are not in order');", '');
      if (BREAK === 'noelapsed') B("if (performance.now() - t0 > DEADLINE_MS) throw new Why('it took longer than ' + DEADLINE_MS / 1000 + ' seconds');", '');
      if (BREAK === 'nocellchk') B("if (cell[i] !== WH && (cell[i] < H_LO || cell[i] > H_HI)) throw new Why('a grid cell height is out of range');", '');
      if (BREAK === 'notouch') B('info.touch ? PICK_TOUCH_PX : PICK_PX', 'PICK_PX');
      if (opt.slowValidate) B('function validate(raw) {', 'function validate(raw) { const w0 = performance.now(); while (performance.now() - w0 < ' + opt.slowValidate + ');');
      r.fulfill({ status: 200, contentType: 'application/javascript', body: s }); });
    if (BREAK === 'replace') await ctx.route('**/moonglobe.js*', r => { let s = fs.readFileSync(path.join(ROOT, 'moonglobe.js'), 'utf8');
      s = s.replace('hgt.subs.push(s);', 'hgt.subs.length = 0; hgt.subs.push(s);'); r.fulfill({ status: 200, contentType: 'application/javascript', body: s }); });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
    await p.goto(BASE + '/moon.html', { waitUntil: opt.noWait ? 'domcontentloaded' : 'load' });
    if (!opt.noWait) { await p.waitForFunction(() => document.getElementById('mg-globe').dataset.ready === '1', null, { timeout: 40000 });
      await p.waitForFunction(() => !document.getElementById('mg-pts').disabled, null, { timeout: 5000 }); }
    return { ctx, p, hits, errs, release: () => hold && hold(), opt };
  };
  const st = p => p.evaluate(() => window.MoonPts.state());
  const openPts = async p => { await p.click('#mg-pts'); await p.waitForFunction(() => window.MoonPts.state().state !== 'loading', null, { timeout: 30000 }); };
  const box = async p => { await p.evaluate(() => { const e = document.getElementById('mg-globe'); scrollTo(0, scrollY + e.getBoundingClientRect().top - 70); }); return p.locator('#mg-globe').boundingBox(); };
  const clickAt = async (p, x, y, touch) => { const b = await box(p); if (touch) await p.touchscreen.tap(b.x + x, b.y + y); else await p.mouse.click(b.x + x, b.y + y); await p.waitForTimeout(150); };
  const scr = (p, i) => p.evaluate(([la, lo]) => window.MoonGlobe.globe().getScreenCoords(la, lo, 0.003), [PTS[i].lat, PTS[i].lng]);
  const facingN = (p, i) => p.evaluate(i => window.MoonPts.facing(i), i);
  const view = p => p.evaluate(() => window.MoonGlobe.view());
  const turnTo = (p, i) => p.evaluate(([la, lo]) => window.MoonGlobe.point(la, lo), [PTS[i].lat, PTS[i].lng]);

  // ---------- A. asset
  { const pagePins = fs.readFileSync(path.join(ROOT, 'moonpts.js'), 'utf8');
    ok('A1 page gz pin = served file', pagePins.includes(`gzBytes: ${GZ.length}, gzSha: '${sha(GZ)}'`));
    ok('A2 page raw pin = served file', pagePins.includes(`rawBytes: ${RAW.length}, rawSha: '${sha(RAW)}'`));
    ok('A3 header counts', N === 5813 && NS === 3297 && SEG[0] === 0, { N, NS });
    ok('A4 frames 2070 with 678/446/146/195/605', FRAMES.size === 2070 && [1, 2, 3, 4, 5].map(k => [...FRAMES.values()].filter(a => a.length === k).length).join() === '678,446,146,195,605');
    ok('A5 no withheld cell in this pass', PTS.every(q => q.cell !== -32768));
    ok('A6 time label: first and last kept returns', hms(PTS.reduce((m, q) => Math.min(m, q.t), Infinity)) === '16:11:58' && hms(PTS.reduce((m, q) => Math.max(m, q.t), 0)) === '16:58:18');
    const rep = JSON.parse(execFileSync('python3', ['-I', path.join(ROOT, 'phase1/moonsci/build_lolapts.py'), '--src', process.env.LOLA12B_SRC || '/mnt/user-data/uploads/Documents--Mother Earth/_source-data/moon-lro-science-12b', '--check', '--negative']).toString());
    ok('A7 builder --check: committed asset equals the rebuild', rep.check && rep.gz_sha256 === sha(GZ) && rep.raw_sha256 === sha(RAW), rep.check);
    ok('A8 builder verifies every cell and segment (fails closed)', rep.verify.cells_checked === N && rep.verify.segments === NS);
    ok('A9 builder rejects every deliberate fault', Object.values(rep.negative).every(v => v.startsWith('rejected')) && Object.keys(rep.negative).length >= 7, rep.negative); }

  // ---------- B, D, E, F, G on one page
  { const { ctx, p, hits, errs } = await mk();
    ok('B1 nothing fetched while off', hits.pts === 0);
    ok('B1b control enabled after the globe started', !(await p.$eval('#mg-pts', b => b.disabled)));
    const pageLut = await p.evaluate(() => window.MoonPts.LUT);
    ok('A10 page colour table = build_lola.ramp_lut()', JSON.stringify(pageLut) === JSON.stringify(LUT));
    const g0 = await p.evaluate(() => window.MoonGlobe.globe().renderer().info.memory.geometries);
    const calls0 = await p.evaluate(async () => { await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); return window.MoonGlobe.globe().renderer().info.render.calls; });
    const v0 = await view(p);
    await openPts(p);
    let s = await st(p);
    ok('B2 one request on first open, shown', hits.pts === 1 && s.state === 'shown' && s.drawn && s.subscribed, { hits, s });
    ok('E0 opening did not move the camera', JSON.stringify(await view(p)) === JSON.stringify(v0));
    const dec = await p.evaluate(() => { const D = window.MoonPts.data(); const o = []; for (let i = 0; i < D.n; i++) o.push([D.t[i], D.det[i], Math.round(D.lat[i] * 1e6), Math.round(D.lng[i] * 1e6), D.hm[i], D.cell[i]]); return o; });
    ok('A11 every return decoded by the page equals our decode', dec.length === N && dec.every((r, i) => r[0] === PTS[i].t && r[1] === PTS[i].det && r[2] === Math.round(PTS[i].lat * 1e6) && r[3] === Math.round(PTS[i].lng * 1e6) && r[4] === PTS[i].h && r[5] === PTS[i].cell));
    const draw = await p.evaluate(() => { const g = window.MoonGlobe.globe(); const d = g.particlesData(), c = d.filter(s => s.color !== '#0b0d12'), o = d.filter(s => s.color === '#0b0d12'); return { sets: d.length, n: c.reduce((a, s) => a + s.pts.length, 0), outline: o.length === 1 ? { n: o[0].pts.length, size: o[0].size, alt: o[0].pts[0][2], marker: c[0].size } : null, stack: d.every(s => s.__threeObjParticles && s.__threeObjParticles.renderOrder === 10 + s.order && s.__threeObjParticles.material.depthWrite === (s.order === 3) && s.__threeObjParticles.material.depthTest) ? 'ok' : 'bad', alts: [...new Set(c.flatMap(s => s.pts.map(q => q[2])))], paths: g.pathsData().length, labels: g.labelsData().length, rings: g.ringsData().length, att: g.particlesSizeAttenuation() }; });
    ok('F1 own particle sets hold every return at the fixed offset, no attenuation', draw.n === N && draw.alts.length === 1 && draw.alts[0] === 0.003 && draw.att === false, draw);
    ok('F1b a dark outline under every marker (larger, just beneath), so markers stay visible on the height map', draw.outline && draw.outline.n === N && draw.outline.size > draw.outline.marker && draw.outline.alt === 0.003 && draw.stack === 'ok', draw.outline);
    ok('F2 no paths, labels or rings added', draw.paths === 0 && draw.labels === 0 && draw.rings === 0, draw);
    const colourOk = await p.evaluate(LUT => { const g = window.MoonGlobe.globe(), D = window.MoonPts.data(); for (const s of g.particlesData().filter(s => s.color !== '#0b0d12')) for (const q of s.pts) { let i = -1; for (let k = 0; k < D.n; k++) if (D.lat[k] === q[0] && D.lng[k] === q[1]) { i = k; break; } if (i < 0) return 'missing'; const k = Math.max(0, Math.min(253, Math.round((D.hm[i] + 9000) / 20000 * 253))); if (s.color !== '#' + LUT[k]) return 'colour ' + i; } return 'ok'; }, LUT);
    ok('F3 each return drawn in its height colour (LUT index of its height)', colourOk === 'ok', colourOk);
    const calls1 = await p.evaluate(async () => { await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); return window.MoonGlobe.globe().renderer().info.render.calls; });
    const ms = (await st(p)).ms;
    console.log('MEASURED', JSON.stringify({ first_use_load_ms: ms.load, apply_ms: ms.apply, draw_calls_off: calls0, draw_calls_on: calls1, particle_sets: draw.sets }));
    ok('G1 measurements recorded', typeof ms.load === 'number' && typeof ms.apply === 'number' && calls1 >= calls0);

    // D. picking on the near side
    await p.click('#mg-pts-turn'); await p.waitForTimeout(200);
    const bb = await box(p);
    const vis = []; for (let i = 0; i < N && vis.length < 400; i += 7) if (await facingN(p, i)) { const q = await scr(p, i); if (q.x > 40 && q.x < bb.width - 40 && q.y > 80 && q.y < bb.height - 40) vis.push([i, q]); }
    ok('D0 visible markers found', vis.length > 20, vis.length);
    const [ia, qa] = vis[Math.floor(vis.length / 2)];
    await clickAt(p, qa.x + 3, qa.y + 2);
    s = await st(p);
    const frA = FRAMES.get(s.sel) || [];
    ok('D1 a click within 12 px of a visible marker selects a frame near it', s.sel !== null && frA.length > 0, s);
    const txt = await p.textContent('#mg-pts-read');
    const want = frA.map(i => `Detector ${PTS[i].det}: `).every(w => txt.includes(w)) && frA.every(i => txt.includes(`height ${mFmt(PTS[i].h)}; V3.1 grid cell ${mFmt(PTS[i].cell)}, difference ${dFmt(PTS[i].h - PTS[i].cell)}`));
    ok('D2 grouped readout lists every return of the frame with h, cell and h - cell', want && txt.includes(`Laser frame at ${hms(s.sel)} UTC`) && txt.includes(`${frA.length} of 5 detector returns`), txt.slice(0, 300));
    ok('D2b readout says consistency, not accuracy', txt.includes('consistency between two LOLA products, not accuracy'));
    const setsSel = await p.evaluate(() => window.MoonGlobe.globe().particlesData().length);
    ok('D3 selection outline drawn (two extra sets)', setsSel === draw.sets + 2, { setsSel, base: draw.sets });
    if (frA.length > 1) { await p.click('#mg-pts-ret'); const s2 = await st(p); ok('D4 next return cycles within the frame', s2.cur === 1 && s2.sel === s.sel, s2); }
    // far from any marker: no pick, falls through
    const empty = await p.evaluate(([w, h]) => { const D = window.MoonPts.data(); for (let y = 100; y < h - 40; y += 23) for (let x = 40; x < w - 40; x += 23) if (!window.MoonPts.nearest(x, y, 30)) return { x, y }; return null; }, [bb.width, bb.height]);
    await clickAt(p, empty.x, empty.y);
    ok('D5 a click 30 px from every marker selects nothing', (await p.textContent('#mg-pts-read')).includes('No laser return within reach of that point.'));
    // pointer 12 px vs touch 20 px: a point 16 px from one marker and > 30 px from all others
    const lone = await p.evaluate(([w, h]) => { const D = window.MoonPts.data(), g = window.MoonGlobe.globe(); for (let i = 0; i < D.n; i += 3) { if (!window.MoonPts.facing(i)) continue; const q = g.getScreenCoords(D.lat[i], D.lng[i], 0.003);
      for (const [dx, dy] of [[16, 0], [-16, 0], [0, 16], [0, -16]]) { const x = q.x + dx, y = q.y + dy; if (x < 40 || y < 100 || x > w - 40 || y > h - 40) continue; const n = window.MoonPts.nearest(x, y, 20); if (n && Math.abs(n.px - 16) < 0.5 && !window.MoonPts.nearest(x, y, 12)) return { x, y, i }; } } return null; }, [bb.width, bb.height]);
    ok('D6 found a point 16 px from a marker', !!lone, lone);
    if (lone) { await clickAt(p, lone.x, lone.y);
      ok('D6a pointer at 16 px: no pick', (await p.textContent('#mg-pts-read')).includes('No laser return within reach')); }
    // ties: make two returns coincide exactly, then the earlier time / lower detector wins
    const tie = await p.evaluate(() => { const M = window.MoonPts, D = M.data(), g = window.MoonGlobe.globe();
      let a = -1; for (const [t, fr] of D.frames) if (fr.length >= 2 && M.facing(fr[0])) { a = fr[0]; break; } if (a < 0) return null;
      const fr = D.frames.get(D.t[a]), b = fr[1]; const save = [D.lat[b], D.lng[b]]; D.lat[b] = D.lat[a]; D.lng[b] = D.lng[a];
      const q = g.getScreenCoords(D.lat[a], D.lng[a], 0.003), r1 = M.nearest(q.x, q.y, 12);
      // later frame moved onto the same spot
      let c = -1; for (let i = 0; i < D.n; i++) if (D.t[i] > D.t[a] && D.det[i] < D.det[a]) { c = i; break; }
      const sc = [D.lat[c], D.lng[c]]; D.lat[c] = D.lat[a]; D.lng[c] = D.lng[a]; const r2 = M.nearest(q.x, q.y, 12);
      D.lat[b] = save[0]; D.lng[b] = save[1]; D.lat[c] = sc[0]; D.lng[c] = sc[1];
      return { a, b, c, r1: r1 && r1.i, r2: r2 && r2.i, detA: D.det[a], detB: D.det[b] }; });
    ok('D7 ties: same time -> lower detector; later time loses even with a lower detector', tie && tie.r1 === tie.a && tie.r2 === tie.a && tie.detA < tie.detB, tie);
    // centre read
    await turnTo(p, ia); await p.waitForTimeout(100); await p.click('#mg-pts-centre'); await p.waitForTimeout(100);
    const ct = await p.textContent('#mg-pts-read'); s = await st(p);
    ok('D8 centre read selects the nearest return and states its distance', s.sel !== null && /Nearest return to the centre of the view, [0-9.]+ km from it\./.test(ct), ct.slice(0, 120));
    await p.evaluate(() => window.MoonGlobe.point(0, 0)); await p.waitForTimeout(100); await p.click('#mg-pts-centre'); await p.waitForTimeout(100);
    ok('D9 centre read with nothing within 24 px says so and selects nothing', (await p.textContent('#mg-pts-read')).includes('No laser return within 24 px') && (await st(p)).sel === null);
    // keyboard stepping
    await p.focus('#mg-pts-next'); await p.keyboard.press('Enter'); await p.waitForTimeout(100); s = await st(p);
    const first = [...FRAMES.keys()].sort((a, b) => a - b)[0], fi = FRAMES.get(first)[0], vv = await view(p);
    ok('D10 keyboard Next frame selects the first frame and turns to it', s.sel === first && Math.abs(vv.lat - Math.max(-85, PTS[fi].lat)) < 0.01, { sel: s.sel, first, vv });
    await p.keyboard.press('Enter'); s = await st(p); ok('D10b again: the second frame', s.sel === [...FRAMES.keys()].sort((a, b) => a - b)[1]);
    // far side and limb
    await p.evaluate(() => window.MoonGlobe.point(0, 180)); await p.waitForTimeout(120);
    const far = await p.evaluate(([w, h]) => { const M = window.MoonPts, D = M.data(), g = window.MoonGlobe.globe(); const out = { tried: 0, picked: 0 };
      for (let i = 0; i < D.n; i += 5) { if (M.facing(i)) continue; const q = g.getScreenCoords(D.lat[i], D.lng[i], 0.003); if (!(q.x > 0 && q.y > 0 && q.x < w && q.y < h)) continue; out.tried++; const n = M.nearest(q.x, q.y, 12); if (n && n.i === i) out.picked++; } return out; }, [bb.width, bb.height]);
    ok('D11 far-side markers projected on screen are never selected', far.tried > 50 && far.picked === 0, far);
    for (const zoomIn of [0, 4]) { await turnTo(p, ia); for (let k = 0; k < zoomIn; k++) await p.click('#mg-zin');
      const v = await view(p); await p.evaluate(([la, lo]) => window.MoonGlobe.point(la, lo), [v.lat, v.lng + (zoomIn ? 40 : 88)]); await p.waitForTimeout(120);
      const limb = await p.evaluate(() => { const M = window.MoonPts, D = M.data(), g = window.MoonGlobe.globe(), c = g.camera().position; let t = 0, bad = 0, ffront = 0;
        for (let i = 0; i < D.n; i++) { const P = g.getCoords(D.lat[i], D.lng[i], 0.003), l = Math.hypot(P.x, P.y, P.z), centreTest = (P.x * c.x + P.y * c.y + P.z * c.z) / l > 0;
          if (centreTest && !M.facing(i)) { t++; const q = g.getScreenCoords(D.lat[i], D.lng[i], 0.003), n = M.nearest(q.x, q.y, 12); if (n && n.i === i) bad++; } if (M.facing(i)) ffront++; } return { t, bad, ffront }; });
      ok(`D12 zoom ${zoomIn}: beyond-the-horizon markers that a centre-hemisphere test would admit are never selected`, limb.bad === 0 && (zoomIn ? limb.t > 0 : true), limb);
      for (let k = 0; k < zoomIn; k++) await p.click('#mg-zout'); }

    // E. coexistence with the height layer (click dispatch)
    await turnTo(p, ia); await p.waitForTimeout(100);
    await p.click('#mg-height'); await p.waitForFunction(() => window.MoonHeight.state().phase === 'on', null, { timeout: 40000 });
    const gridHitsWithHeight = hits.grid;
    const emptyG = await p.evaluate(([w, h]) => { const g = window.MoonGlobe.globe(); for (let y = 120; y < h - 40; y += 17) for (let x = 60; x < w - 60; x += 17) if (g.toGlobeCoords(x, y) && !window.MoonPts.nearest(x, y, 30)) return { x, y }; return null; }, [bb.width, bb.height]);
    await clickAt(p, emptyG.x, emptyG.y); await p.waitForTimeout(100);
    let hr = await p.textContent('#mg-height-read');
    ok('E1 with returns on, a click away from markers still reads height', /\(clicked\): [−+]?[0-9,]+ m relative to the 1,737\.4 km reference sphere/.test(hr), hr.slice(0, 120));
    const q2 = await scr(p, ia); const hrBefore = await p.textContent('#mg-height-read');
    await clickAt(p, q2.x, q2.y); await p.waitForTimeout(100);
    ok('E2 a marker click is used by the returns layer (height readout unchanged)', (await p.textContent('#mg-height-read')) === hrBefore && (await st(p)).sel !== null);
    const lit0 = await p.evaluate(() => window.MoonGlobe.light().on), vBefore = await view(p);
    await p.click('#mg-pts'); s = await st(p);
    ok('E3 closing: off, unsubscribed, one subscriber left, nothing drawn', s.state === 'off' && !s.subscribed && !s.drawn && (await p.evaluate(() => window.MoonGlobe.height.subscribers())) === 1, s);
    ok('E4 closing kept the height map and the camera', (await p.evaluate(() => window.MoonHeight.state().phase)) === 'on' && JSON.stringify(await view(p)) === JSON.stringify(vBefore) && (await p.evaluate(() => window.MoonGlobe.light().on)) === lit0);
    await clickAt(p, q2.x, q2.y); await p.waitForTimeout(100); hr = await p.textContent('#mg-height-read');
    ok('E5 after closing, a click at the old marker reads height', hr !== hrBefore && hr.length > 10);
    ok('E6 the returns layer made no height-grid request (only the height layer did)', hits.grid === gridHitsWithHeight && hits.grid <= 1, hits);
    await p.click('#mg-height'); await p.waitForFunction(() => window.MoonHeight.state().phase === 'off', null, { timeout: 10000 });
    // repeated toggles: no growth in subscribers or geometries; cached re-entry
    for (let k = 0; k < 4; k++) { await openPts(p); await p.click('#mg-pts'); }
    await p.waitForTimeout(800); const g1 = await p.evaluate(async () => { await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); return window.MoonGlobe.globe().renderer().info.memory.geometries; });
    ok('B3 re-entry fetched nothing', hits.pts === 1, hits);
    ok('F4 geometries back to the baseline after repeated open/close', g1 === g0, { g0, g1 });
    ok('E7 subscribers stay at one after repeated toggles', (await p.evaluate(() => window.MoonGlobe.height.subscribers())) === 1);
    // Lit as now and the LRO path are untouched; both-dates note
    await p.click('#mg-lit'); await p.waitForTimeout(400); const litS = await p.evaluate(() => window.MoonGlobe.light().state);
    await p.click('#mg-lro'); await p.waitForTimeout(400); const lro0 = await p.evaluate(() => ({ lro: window.MoonGlobe.lro().on, paths: window.MoonGlobe.globe().pathsData().length }));
    await openPts(p);
    ok('E8 both-dates note shown while both are on', !(await p.$eval('#mg-pts-both', e => e.hidden)));
    ok('E9 opening kept Lit as now and the LRO path', (await p.evaluate(() => window.MoonGlobe.light().state)) === litS && JSON.stringify(await p.evaluate(() => ({ lro: window.MoonGlobe.lro().on, paths: window.MoonGlobe.globe().pathsData().length }))) === JSON.stringify(lro0), { litS, lro0 });
    await p.click('#mg-lro'); await p.waitForTimeout(200);
    ok('E10 note hidden when the LRO path is switched off', await p.$eval('#mg-pts-both', e => e.hidden));
    await p.click('#mg-lro'); await p.waitForTimeout(200); await p.click('#mg-pts');
    ok('E11 note hidden when the returns are switched off; LRO path kept', (await p.$eval('#mg-pts-both', e => e.hidden)) && (await p.evaluate(() => window.MoonGlobe.globe().pathsData().length)) === lro0.paths);
    ok('E12 no page errors', errs.length === 0, errs);
    await ctx.close(); }

  // ---------- touch reach
  { const { ctx, p } = await mk({ touch: true }); await openPts(p); await p.click('#mg-pts-turn'); await p.waitForTimeout(150); const bb = await box(p);
    const lone = await p.evaluate(([w, h]) => { const D = window.MoonPts.data(), g = window.MoonGlobe.globe(); for (let i = 0; i < D.n; i += 3) { if (!window.MoonPts.facing(i)) continue; const q = g.getScreenCoords(D.lat[i], D.lng[i], 0.003);
      for (const [dx, dy] of [[16, 0], [-16, 0], [0, 16], [0, -16]]) { const x = q.x + dx, y = q.y + dy; if (x < 40 || y < 100 || x > w - 40 || y > h - 40) continue; const n = window.MoonPts.nearest(x, y, 20); if (n && Math.abs(n.px - 16) < 0.5 && !window.MoonPts.nearest(x, y, 12)) return { x, y }; } } return null; }, [bb.width, bb.height]);
    await clickAt(p, lone.x, lone.y, true); await p.waitForTimeout(100);
    ok('D13 touch at 16 px selects (20 px reach)', (await st(p)).sel !== null, await st(p));
    await ctx.close(); }

  // ---------- B. cancel, late answers, deadline, failure, retry, globe states
  { const { ctx, p, hits, release } = await mk({ holdPts: true });
    await p.click('#mg-pts'); await p.waitForTimeout(300); ok('B4 loading state while the file is held', (await st(p)).state === 'loading');
    await p.click('#mg-pts'); let s = await st(p); ok('B5 pressing again cancels: off, nothing drawn, no subscription', s.state === 'off' && !s.drawn && !s.subscribed, s);
    release(); await p.waitForTimeout(1500); s = await st(p);
    ok('B6 a late answer after cancel draws nothing and re-opens nothing', s.state === 'off' && !s.drawn && !s.subscribed && (await p.evaluate(() => window.MoonGlobe.globe().particlesData().length)) === 0, s);
    await ctx.close(); }
  { const { ctx, p, release } = await mk({ holdPts: true, noAbort: true });
    await p.click('#mg-pts'); await p.waitForTimeout(300); await p.click('#mg-pts'); release(); await p.waitForTimeout(1500); const s = await st(p);
    ok('B6b with abort disabled, a late answer after close is still dropped (generation token)', s.state === 'off' && !s.drawn && !s.subscribed && (await p.evaluate(() => window.MoonGlobe.globe().particlesData().length)) === 0, s);
    await ctx.close(); }
  { const { ctx, p, release } = await mk({ holdPts: true, deadline: 1500 });
    await p.click('#mg-pts'); await p.waitForTimeout(2200); let s = await st(p);
    ok('B7 the deadline ends the request with a message', s.state === 'failed' && /longer than 1\.5 seconds/.test(s.why), s);
    release(); await p.waitForTimeout(1500); s = await st(p);
    ok('B8 a late answer after the deadline draws nothing', s.state === 'failed' && !s.drawn && (await p.evaluate(() => window.MoonGlobe.globe().particlesData().length)) === 0, s);
    await p.click('#mg-pts'); s = await st(p); ok('B9 the failed control closes cleanly', s.state === 'off');
    await ctx.close(); }
  { const { ctx, p } = await mk({ slowValidate: 2500, deadline: 1500 });
    await p.click('#mg-pts'); await p.waitForFunction(() => window.MoonPts.state().state !== 'loading', null, { timeout: 20000 }); const s = await st(p);
    ok('B10 a synchronous stage past the deadline is not published (elapsed check) and nothing is handed to the globe', s.state === 'failed' && !s.drawn && s.draws === 0, s); await ctx.close(); }
  { const { ctx, p, hits, opt } = await mk({ status: 404 });
    await openPts(p); let s = await st(p);
    ok('B11 a failed load says so; everything else works', s.state === 'failed' && /HTTP 404/.test(s.why) && (await p.textContent('#mg-pts-read')).includes('Everything else works as before'), s);
    opt.cleared = true; await p.click('#mg-pts'); await openPts(p); s = await st(p);
    ok('B12 retry after a failure succeeds', s.state === 'shown', s); await ctx.close(); }
  { const { ctx, p } = await mk({ libDelay: 4000, noWait: true });
    await p.waitForTimeout(1000); ok('B13 control disabled before the globe is ready', await p.$eval('#mg-pts', b => b.disabled));
    await p.waitForFunction(() => document.getElementById('mg-globe').dataset.ready === '1', null, { timeout: 40000 }); await p.waitForTimeout(500);
    ok('B14 control enabled once the globe is ready', !(await p.$eval('#mg-pts', b => b.disabled))); await ctx.close(); }
  { const { ctx, p } = await mk({ libFail: true, noWait: true });
    await p.waitForFunction(() => document.getElementById('mg-ctl').hidden, null, { timeout: 20000 }); await p.waitForTimeout(600);
    ok('B15 globe failure withdraws the returns row (nothing can be left open)', await p.$eval('#mg-pts-ctl', e => e.hidden)); await ctx.close(); }

  // ---------- C. page rejections (crafted files, pins injected)
  const gz = b => zlib.gzipSync(b);
  const H2 = (k, v) => ({ ...HDR, [k]: v });
  const P2 = (i, k, v) => PTS.map((q, j) => j === i ? { ...q, [k]: v } : q);
  const cases = [
    ['header schema', craftRaw({ hdr: H2('schema', 'LOLAPTS3') }), /header field schema/],
    ['header source sha', craftRaw({ hdr: H2('source_sha256', '0'.repeat(64)) }), /source_sha256/],
    ['header rule sha', craftRaw({ hdr: H2('rule_sha256', '1'.repeat(64)) }), /rule_sha256/],
    ['grid identity', craftRaw({ hdr: { ...HDR, comparison_grid: { ...HDR.comparison_grid, raw_sha256: '2'.repeat(64) } } }), /comparison grid raw_sha256/],
    ['time origin', craftRaw({ hdr: H2('t0_tt_s', HDR.t0_tt_s + 1) }), /time origin/],
    ['period', craftRaw({ hdr: H2('period_ms', [0, 1]) }), /period/],
    ['magic', craftRaw({ magic: 'LOLAPTS1' }), /magic/],
    ['header length', craftRaw({ hlen: 9000 }), /header length/],
    ['counts vs length', craftRaw({ hdr: H2('points', 5812) }), /header field points|length/],
    ['detector 6', craftRaw({ pts: P2(10, 'det', 6) }), /detector/],
    ['position', craftRaw({ pts: P2(10, 'lat', 95) }), /position/],
    ['height', craftRaw({ pts: P2(10, 'h', 13000) }), /height is out/],
    ['cell', craftRaw({ pts: P2(10, 'cell', -13000) }), /grid cell height/],
    ['time outside period', craftRaw({ pts: P2(10, 't', 100) }), /outside the file period|order/],
    ['order', craftRaw({ pts: P2(11, 't', PTS[10].t) }), /order/],
    ['segment start 0', craftRaw({ seg: SEG.map((s, k) => k === 0 ? 1 : s) }), /first segment/],
    ['segment order', craftRaw({ seg: SEG.map((s, k) => k === 5 ? SEG[4] : s) }), /segment starts/],
    ['segment detector mix', craftRaw({ seg: SEG.filter((s, k) => s !== PTS.findIndex(q => q.det === 2)) , hdr: H2('segments', NS - 1) }), /header field segments|more than one detector/],
  ];
  for (const [name, raw, re] of cases) {
    const { ctx, p } = await mk({ gzBody: gz(raw) }); await openPts(p); const s = await st(p);
    ok('C ' + name + ' rejected', s.state === 'failed' && re.test(s.why) && !s.drawn, s.why); await ctx.close(); }
  { const { ctx, p } = await mk({ gzBody: gz(RAW), keepRaw: false }); await openPts(p); ok('C unchanged bytes through the crafted path are accepted (the checks are not vacuous)', (await st(p)).state === 'shown'); await ctx.close(); }
  { const bad = Buffer.from(GZ); bad[bad.length - 9] ^= 1; const { ctx, p } = await mk({ gzBody: gz(craftRaw({ hdr: H2('orbit', 1) })), keepRaw: true }); await openPts(p); const s = await st(p);
    ok('C raw pin (the unpacked bytes must equal the pinned raw file)', s.state === 'failed' && /unpacked file failed its integrity check/.test(s.why), s.why); await ctx.close(); }
  { const { ctx, p } = await mk(); await p.route('**/lolapts2-132161507-s28-R1.bin.gz*', r => r.fulfill({ status: 200, body: Buffer.concat([GZ, Buffer.from([0])]) }));
    await openPts(p); const s = await st(p); ok('C gz pin', s.state === 'failed' && /failed its integrity check/.test(s.why), s.why); await ctx.close(); }

  // ---------- H. wording and narrow layout
  { const html = fs.readFileSync(path.join(ROOT, 'moon.html'), 'utf8');
    for (const w of ['about 16:12–16:58 UTC (times decoded from the records)', 'Only every 28th laser frame is eligible', 'a lack of points reflects both thinning and the checks',
      'enlarged positions drawn slightly above the globe, not footprint size or coverage', 'consistency between two LOLA products, not accuracy', 'not where LRO is now',
      'Over all 163,481 accepted returns of that orbit (not only the 5,813 shown)', 'their contributions have not been separated', 'we have not resolved the label’s convention',
      'the archive labels mark the orbits of 10–11 June 2026 NOFIRE; data have been checked only for orbit 76313', '0 of 981,400 spot slots', 'The two are unrelated in time.'])
      ok('H ' + w.slice(0, 50), html.includes(w));
    ok('H no "shots per frame" claim', !/five shots per frame|shots per frame/.test(html));
    // RC: Details links, the outline caveat, and the Sources section (sources.html#moonlolapts) with its shortcut and caveats
    ok('H RC two Details links to sources.html#moonlolapts', html.split('href="sources.html#moonlolapts"').length === 3);
    ok('H RC legend: outline is for legibility, not strip width or continuous coverage', html.includes('The dark outline around each marker is only for legibility; where markers overlap they do not show a surveyed strip width or continuous coverage.'));
    const src = fs.readFileSync(path.join(ROOT, 'sources.html'), 'utf8'), sec = (src.match(/  <h2 id="moonlolapts">[\s\S]*?\n(?=  <h2 id="sunglobe">)/) || [''])[0];
    ok('H RC one Moon laser returns section, after Moon radar CPR and before the Sun globe', src.split('<h2 id="moonlolapts">').length === 2 && sec.length > 2000 && src.indexOf('<h2 id="moonminirf">') < src.indexOf('<h2 id="moonlolapts">'));
    ok('H RC shortcut after Moon radar CPR', src.includes('<a href="#moonminirf">Moon radar CPR</a> · <a href="#moonlolapts">Moon laser returns</a> · <a href="#tides">Tides</a>'));
    for (const w of ['They are not the laser footprint', 'do not show a surveyed strip width or continuous coverage', 'consistency between two LOLA products, not accuracy',
      'as of 29 November 2026', 'd38d9a9f…8fa38c', 'We have not resolved the label’s convention, and that check was not passed', 'TT − UTC = 67.184 s',
      '0 of 981,400 spot slots', 'the other thirteen orbits of that day were not checked', '131 particle sets', 'about 132 draw calls against 1',
      'Real phones, Safari, screen readers and hardware graphics have not been verified', 'it is withdrawn before the failure is shown',
      'their removal from the scene and the freeing of graphics memory can finish a moment afterwards', '0dc7f7f1a3ad5fdc41fa753e29abdc962a725b09a5e92c81b7cc092832ec5d0b',
      '649accc363d99bd318684c83dda4931cd5f093458873360f4d8b84f773083d1a', '18927bba7f4ccfcdd682056d0f6260bed67069bda30c44d029038ec614553163', 'doi:10.17189/tnyt-7007'])
      ok('H RC Sources: ' + w.slice(0, 50), sec.includes(w));
    ok('H RC Sources: no claim that all memory is freed before the message, no accuracy claim', !/freed before the failure|all (GPU|graphics) (resources|memory) (are )?freed/.test(sec) && !/accurate to|accuracy of [0-9]/.test(sec));
    ok('H RC no NaN or undefined on either page', !/NaN|undefined/.test(sec) && !/\bNaN\b|>undefined</.test(html)); }
  { const { ctx, p } = await mk({ w: 360, h: 760 }); await openPts(p);
    const ov = await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1); ok('H 360 px: no sideways scroll with the layer open', ov);
    ok('H 360 px: controls visible', await p.isVisible('#mg-pts-next') && await p.isVisible('#mg-pts-centre')); await ctx.close(); }

  console.log(`${pass}/${pass + fail} passed` + (BREAK ? ` (BREAK=${BREAK})` : ''));
  await br.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
