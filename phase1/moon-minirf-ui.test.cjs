/* Moon south-polar radar CPR (moon.html, moonsci.js Mini-RF layer) — real globe.gl 2.45.0 under SwiftShader.
 * MOON-MINIRF-PROPOSAL rev 2 §9, Chad's D1-D8, GPT's rev 2 recheck build notes 1-3 (seam wording corrected; served format frozen and checked;
 * shared controller; wider cap). Every expected value here comes from the served file and a lookup written here (DSMAP rev 1.6 as printed,
 * proposal §9.3), not from the page.
 *  A. lossless: the page's decoded plane hashes to GPT's independent plane (12bda4ca...); 1,284,859 values; counts at the scale ends; the
 *     readout for each state (value, no value, outside); two decimals from the integer for every value 0-120 and edge cases; end wording at
 *     25 and 85 but not 26 or 84; the above-1 sentence on every cell above 100 sampled and not at 100; the precision and material sentences;
 *     no material named in any readout
 *  K. positions: GPT's seam table at 80 S (359.99 -> (647, 327); 0 and 0.01 -> (648, 327)); 0, 360, -360 and 720 give one lookup; points
 *     just either side of the zero meridian select adjacent columns (their values are NOT required to match); the pole picks (648, 648) and
 *     reads "no value"; the 70 S boundary (-69.999 outside, corner points whose cell is centred north of 70 S outside); 2,000 sampled valid
 *     cell centres read their own cell; transposed, flipped, shifted and un-normalised lookups differ (the checks are not vacuous)
 *  B. texture: EVERY pixel of the 160 rows south of 70 S equals the colour this test computes from the file by nearest cell, or the plain
 *     picture where the point is outside the map; rows north of 70 S equal the plain picture; both clipped ends occur; a click at the screen
 *     centre after turning to a place reads the cell our lookup gives
 *  C. shared controller: first entry and replacement from height, temperature, LEND and LAMP (and back); lighting and Earth view saved once
 *     and restored on exit (Earth view not reopened, the line says so); a failed load keeps the shown map; retry; cached reopening fetches
 *     nothing; a late answer is dropped (also with abort disabled) and released; the 15 s deadline ends the request while the PNG step is
 *     held and the late texture is released; leave cancels a pending request; the other layers keep their 80 S caps
 *  D. network: nothing fetched while off; one file and at most one picture request on first use; none on re-entry
 *  E. page rejections (crafted files with their raw and plane pins injected, so the page's own checks decide): every header field, the five
 *     float64 fields (including NaN), reserved byte, both source hashes, payload hash, the plane pin itself, a value north of 70 S, values 1,
 *     121 and 65534, a missing value (count), a short file; raw pin; gzip pin; a bad file while height is shown leaves height unchanged
 *  F. legend wording (§9.4; not an ice map; ratio not fraction; dates and transmitter stop; weights not established; grid spacing and
 *     effective resolution; LOLA orientation; corrected seam sentence; citation); pole and centre buttons; keyboard; 360 px; LRO overlay
 * Run: node phase1/moon-minirf-ui.test.cjs [base-url]   (static server on the repo, default 127.0.0.1:8899)
 * BREAK=seamraw|halfdown|transpose|flip|shift|outside|nocentrecap|nopin|nogzpin|nosize|nocell|nocount|nopayload|noplanepin|nofloat|noreserved|
 *       top|bottom|nopad|nohi|noprecision|interp|late|leak|nosave|norestore|noleavecancel|deadline|noice must each fail. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const crypto = require('crypto'); const zlib = require('zlib');
const BASE = process.argv[2] || 'http://127.0.0.1:8899'; const BREAK = process.env.BREAK || '';
const ROOT = path.join(__dirname, '..');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
let pass = 0, fail = 0;
const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 300) : ''); } };
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const GZ = fs.readFileSync(path.join(ROOT, 'assets/moon/minirf/minirf-cpr-s-32ppd-R1.bin.gz')), RAW = zlib.gunzipSync(GZ);
const NP = 1294, NN = NP * NP, H0 = 192, SENT = 65535, SC = 0.94760470075467, RK = 1737.4;
const PLANE = '12bda4ca6e9f065b9a514a07824f62d7a3a1a2430e0c3aeb8940ad03252ebe64';
const VAL = i => RAW.readUInt16LE(H0 + 2 * i);
const centreLat = (S, L) => { const x = (S - 647.5) * SC, y = (647.5 - L) * SC; return -90 + 2 * Math.atan(Math.hypot(x, y) / (2 * RK)) * 180 / Math.PI; };
const centreLL = (S, L) => { const x = (S - 647.5) * SC, y = (647.5 - L) * SC; return [centreLat(S, L), Math.atan2(x, y) * 180 / Math.PI]; };
/** Our own lookup (proposal §9.3, GPT's note 1): longitude wrapped first; nearest cell, half up; outside north of 70 S or in a cell centred north of it. */
function locate(lat, lng, v = '') {
  if (!(lat <= -70)) return { s: 'out' };
  const w = v === 'raw' ? lng : ((lng % 360) + 360) % 360, t = w * Math.PI / 180, r = 2 * RK * Math.tan((90 + lat) * Math.PI / 360);
  let Sf = r * Math.sin(t) / SC + 647.5, Lf = 647.5 - r * Math.cos(t) / SC;
  if (v === 'T') [Sf, Lf] = [Lf, Sf]; if (v === 'flip') Lf = 647.5 + r * Math.cos(t) / SC; if (v === 'shift') Sf += 1;
  const S = v === 'halfdown' ? Math.ceil(Sf - 0.5) : Math.floor(Sf + 0.5), L = Math.floor(Lf + 0.5);
  if (!(S >= 1 && S <= NP && L >= 1 && L <= NP) || centreLat(S, L) > -70) return { s: 'out', S, L, Sf };
  const i = (L - 1) * NP + S - 1; return { i, S, L, Sf, s: VAL(i) === SENT ? 'none' : 'shown' };
}
const RAMP = ['#440154', '#472d7b', '#3b528b', '#2c728e', '#21918c', '#28ae80', '#5ec962', '#addc30', '#fde725'].map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
const rampAt = v => { if (v <= 25) return RAMP[0]; if (v >= 85) return RAMP[8]; const t = (v - 25) / 60 * 8, k = Math.min(7, Math.floor(t)), f = t - k; return RAMP[k].map((c, j) => Math.round(c + (RAMP[k + 1][j] - c) * f)); };
const HA = [[46, 46, 46], [107, 107, 107]];
const near = (a, b, tol = 3) => a.every((v, k) => Math.abs(v - b[k]) <= tol);
const twoOracle = v => { const s = String(v).padStart(3, '0'); return s.slice(0, -2) + '.' + s.slice(-2); };
function craft(mod, { keepHash = false } = {}) { const b = Buffer.from(RAW); mod(b); if (!keepHash) crypto.createHash('sha256').update(b.subarray(H0)).digest().copy(b, 160); return b; }
const cellOf = (S, L) => (L - 1) * NP + S - 1;
const firstCell = f => { for (let i = 0; i < NN; i++) if (f(i)) return i; return -1; };
const SLof = i => [i % NP + 1, Math.floor(i / NP) + 1];

(async () => {
  const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mk = async (opt = {}) => {
    const ctx = await br.newContext({ viewport: { width: opt.w || 1000, height: opt.h || 900 }, reducedMotion: 'reduce' });
    const hits = { rf: 0, pic: 0 };
    await ctx.route(/fonts\.googleapis|workers\.dev/, r => r.abort());
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    await ctx.route('**/moonsci.js*', r => { let s = fs.readFileSync(path.join(ROOT, 'moonsci.js'), 'utf8');
      if (opt.body) { s = s.replace(/bytes: 3349064, sha: '[0-9a-f]+'/, `bytes: ${opt.body.length}, sha: '${sha(opt.body)}'`);
        if (!opt.keepPlane) s = s.replace(/const RPLANE = '[0-9a-f]+'/, `const RPLANE = '${sha(opt.body.subarray(H0))}'`); }
      const B = (a, b) => { if (!s.includes(a)) throw new Error('break pattern missing: ' + a); s = s.replace(a, b); };
      const LOC = 'const Sf = r * Math.sin(t) / RSC + RS0, Lf = RL0 - r * Math.cos(t) / RSC, S = Math.floor(Sf + 0.5), L = Math.floor(Lf + 0.5);';
      if (BREAK === 'seamraw') B('const w = ((lng % 360) + 360) % 360, t = w * Math.PI / 180,', 'const w = lng, t = w * Math.PI / 180,');
      if (BREAK === 'halfdown') B(LOC, 'const Sf = r * Math.sin(t) / RSC + RS0, Lf = RL0 - r * Math.cos(t) / RSC, S = Math.ceil(Sf - 0.5), L = Math.floor(Lf + 0.5);');
      if (BREAK === 'transpose') B(LOC, 'const Lf = r * Math.sin(t) / RSC + RS0, Sf = RL0 - r * Math.cos(t) / RSC, S = Math.floor(Sf + 0.5), L = Math.floor(Lf + 0.5);');
      if (BREAK === 'flip') B(LOC, 'const Sf = r * Math.sin(t) / RSC + RS0, Lf = RL0 + r * Math.cos(t) / RSC, S = Math.floor(Sf + 0.5), L = Math.floor(Lf + 0.5);');
      if (BREAK === 'shift') B(LOC, 'const Sf = r * Math.sin(t) / RSC + RS0 + 1, Lf = RL0 - r * Math.cos(t) / RSC, S = Math.floor(Sf + 0.5), L = Math.floor(Lf + 0.5);');
      if (BREAK === 'outside') B("    if (!(lat <= RCAP)) return { s: 'out' };\n", '');
      if (BREAK === 'nocentrecap') B("if (rCentreLL(S, L)[0] > RCAP) return { s: 'out', S, L };", '');
      if (BREAK === 'nopin') B("if (raw.byteLength !== RF.bytes || await hex(raw) !== RF.sha) throw", 'if (false) throw');
      if (BREAK === 'nogzpin') B('if (u.length !== gzBytes || await hex(buf) !== gzSha) throw', 'if (false) throw');
      if (BREAK === 'nosize') B('if (raw.byteLength !== RHDR + 2 * RNN) throw', 'if (false) throw');
      if (BREAK === 'nocell') B("if (v !== RSENT && (!inCap || v < RMIN || v > RMAX)) throw", 'if (false) throw');
      if (BREAK === 'nocount') B("if (n !== RCOUNT) throw", 'if (false) throw');
      if (BREAK === 'nopayload') B('if (ph !== shaAt(u8, 160) || ph !== RPLANE) throw', 'if (ph !== RPLANE) throw');
      if (BREAK === 'noplanepin') B('if (ph !== shaAt(u8, 160) || ph !== RPLANE) throw', 'if (ph !== shaAt(u8, 160)) throw');
      if (BREAK === 'nofloat') B('|| !fOk ||', '||');
      if (BREAK === 'noreserved') B('|| u8.subarray(72, 96).some(b => b !== 0) ||', '||');
      if (BREAK === 'top') B('if (v >= RHI) return RRAMP[RRAMP.length - 1];', 'if (v >= RHI) return RRAMP[RRAMP.length - 2];');   // the clipped high end in the wrong colour (">" for ">=" is behaviour-equivalent: 85 interpolates to the last colour)
      if (BREAK === 'bottom') B('if (v <= RLO) return RRAMP[0];', 'if (v <= RLO) return RRAMP[1];');
      if (BREAK === 'nopad') B("const two = v => Math.floor(v / 100) + '.' + String(v % 100).padStart(2, '0');", "const two = v => Math.floor(v / 100) + '.' + String(v % 100);");
      if (BREAK === 'nohi') B("+ (v > 100 ? ' CPR is a ratio, not a fraction: values above 1 are possible and are shown as archived.' : '')", '');
      if (BREAK === 'noprecision') B("+ ' Rounded once to 0.01; the rounding is not the accuracy. This ratio alone does not identify the material.';", ';');
      if (BREAK === 'interp') B('const k = 4 * (y * TW + X), v = g.val[i];', 'const k = 4 * (y * TW + X), v0 = g.val[i], v1 = g.val[i + 1], v = (v0 !== RSENT && v1 !== RSENT) ? Math.round((v0 + v1) / 2) : v0;');
      if (BREAK === 'late') B('if (tok !== MS.tok || !MS.pend || MS.pend.tok !== tok) { if (res) res.drop(); return; }', '');
      if (BREAK === 'leak') B('const drop = () => { for (const u of made) { URL.revokeObjectURL(u); RF_.revoked++; } };', 'const drop = () => {};');
      if (BREAK === 'nosave') B('if (!from) { MS.saved = h.lit();', 'MS.saved = h.lit(); if (!from) {');
      if (BREAK === 'norestore') B('if (MS.saved && MS.saved.on) h.litRestore(true);', '');
      if (BREAK === 'noleavecancel') B('const h = MG(), was = MS.active; cancel();', 'const h = MG(), was = MS.active;');
      const DL = "const tm = setTimeout(() => { if (MS.pend && MS.pend.tok === tok) { cancel(); LAYER[target].failed(new Why('it took too long'), target); } }, TIMEOUT_MS);";
      if (BREAK === 'deadline') { B(DL, 'const tm = setTimeout(() => ctl.abort(), TIMEOUT_MS);'); B("    if (ctl.signal.aborted) { res.drop(); syncRadio(); LAYER[target].failed(new Why('it took too long or was cancelled'), target); paint(); return; }\n", ''); }
      if (BREAK && BREAK !== 'noice' && !globalThis.__brkLogged) { globalThis.__brkLogged = 1; console.log('BREAK applied (pattern found): ' + BREAK); }
      r.fulfill({ status: 200, contentType: 'application/javascript', body: s }); });
    await ctx.route('**/moon.html*', async r => { let s = fs.readFileSync(path.join(ROOT, 'moon.html'), 'utf8');
      if (BREAK === 'noice') { const a = 'This ratio alone does not identify the material. <b>Not an ice map.</b> ';
        if (!s.includes(a)) throw new Error('break pattern missing: noice'); s = s.replace(a, ''); if (!globalThis.__brkLogged) { globalThis.__brkLogged = 1; console.log('BREAK applied (pattern found): noice'); } }
      r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: s }); });
    await ctx.route('**/assets/moon/minirf/minirf-cpr-s-32ppd-R1.bin.gz*', async r => { hits.rf++;
      if (opt.delay) await new Promise(res => setTimeout(res, opt.delay));
      if (opt.e404 && !(opt.e404once && hits.rf > 1)) return r.fulfill({ status: 404, body: '' }).catch(() => {});
      r.fulfill({ status: 200, contentType: 'application/gzip', body: opt.gzBody || opt.body || GZ }).catch(() => {}); });
    await ctx.route('**/assets/moon/lroc_color_2k.jpg*', r => { hits.pic++; r.continue().catch(() => {}); });
    await ctx.addInitScript(() => { window.__u = { made: [], revoked: [] }; const mk = URL.createObjectURL.bind(URL), rv = URL.revokeObjectURL.bind(URL);
      URL.createObjectURL = b => { const u = mk(b); window.__u.made.push(u); return u; }; URL.revokeObjectURL = u => { window.__u.revoked.push(u); rv(u); }; });
    if (opt.noAbort) await ctx.addInitScript(() => { AbortController.prototype.abort = function () {}; });
    if (opt.hold) await ctx.addInitScript(() => { window.__hold = { on: false, q: [] };
      const tb = HTMLCanvasElement.prototype.toBlob; HTMLCanvasElement.prototype.toBlob = function (cb, ...a) { if (window.__hold.on) { window.__hold.q.push(() => tb.call(this, cb, ...a)); return; } return tb.call(this, cb, ...a); };
      window.__release = () => { const n = window.__hold.q.length; for (const f of window.__hold.q.splice(0)) f(); return n; }; });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
    await p.goto(BASE + '/moon.html', { waitUntil: 'domcontentloaded' });
    await p.waitForSelector('#mg-globe[data-ready="1"]', { timeout: 30000 }); await p.waitForTimeout(800);
    return { ctx, p, hits, errs };
  };
  const press = (p, sel) => p.evaluate(sel => document.querySelector(sel).click(), sel);
  const hidden = (p, sel) => p.evaluate(sel => { const e = document.querySelector(sel); return !e || e.hidden || getComputedStyle(e).display === 'none'; }, sel);
  const text = (p, sel) => p.evaluate(sel => document.querySelector(sel).textContent, sel);
  const sci = p => p.evaluate(() => MoonScience.state());
  const waitActive = (p, a, t = 40000) => p.waitForFunction(a => MoonScience.state().active === a && !MoonScience.state().pending, a, { timeout: t }).then(() => true, () => false);
  const waitIdle = (p, t = 40000) => p.waitForFunction(() => !MoonScience.state().pending, null, { timeout: t }).then(() => true, () => false);
  const live = p => p.evaluate(() => window.__u.made.filter(u => !window.__u.revoked.includes(u)).length);
  const litOn = async p => { await press(p, '#mg-lit'); await p.waitForFunction(() => MoonGlobe.light().state === 'on', null, { timeout: 15000 }).catch(() => {}); };
  const pageLoc = (p, pts) => p.evaluate(pts => pts.map(([a, b]) => { const l = MoonMinirf.locate(a, b); return { s: l.s || (MoonMinirf.val(l.i) === 65535 ? 'none' : 'shown'), i: l.i, S: l.S, L: l.L }; }), pts);
  /** Texture rows (1440 - n .. 1439) of the globe's current picture and of the plain picture, for comparisons. */
  const bands = (p, n) => p.evaluate(async n => { const grab = async url => { const im = new Image(); im.src = url; await im.decode();
      const c = document.createElement('canvas'); c.width = 2880; c.height = 1440; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 2880, 1440); return x; };
    const g = await grab(MoonGlobe.globe().globeImageUrl()), r = await fetch('assets/moon/lroc_color_2k.jpg?v=1'), bm = await createImageBitmap(await r.blob());
    const c = document.createElement('canvas'); c.width = 2880; c.height = 1440; const x = c.getContext('2d'); x.drawImage(bm, 0, 0, 2880, 1440);
    const b64 = d => { let s = ''; for (let k = 0; k < d.length; k += 0x8000) s += String.fromCharCode.apply(null, d.subarray(k, k + 0x8000)); return btoa(s); };   // bytes, not a JSON number array (memory)
    const out = { w: g.canvas.width, h: g.canvas.height, band: b64(g.getImageData(0, 1440 - n, 2880, n).data), pic: b64(x.getImageData(0, 1440 - n, 2880, n).data),
      north: [[100, 1270], [2000, 200], [1500, 1279]].map(([a, b]) => [[...g.getImageData(a, b, 1, 1).data.slice(0, 3)], [...x.getImageData(a, b, 1, 1).data.slice(0, 3)]]) };
    bm.close(); g.canvas.width = g.canvas.height = 0; c.width = c.height = 0; return out; }, n)
    .then(r => ({ ...r, band: Buffer.from(r.band, 'base64'), pic: Buffer.from(r.pic, 'base64') }));

  // ================= A, K, B, D, F on one page =================
  {
    const { ctx, p, hits, errs } = await mk();
    ok('D nothing fetched while off', hits.rf === 0, hits);
    ok('F legend and buttons hidden while off', await hidden(p, '#mg-minirf-leg') && await hidden(p, '#mg-minirf-pole') && await hidden(p, '#mg-minirf-centre'));
    const picBefore = hits.pic;
    await press(p, '#mg-minirf');
    ok('C first entry commits', await waitActive(p, 'minirf'));
    ok('D one file request and at most one picture request on first use', hits.rf === 1 && hits.pic - picBefore <= 1, { rf: hits.rf, pic: hits.pic - picBefore });
    // A lossless
    const dec = await p.evaluate(async () => { const v = Uint16Array.from(MoonMinirf.vals()); const le = new Uint8Array(v.length * 2); const dv = new DataView(le.buffer);
      v.forEach((x, k) => dv.setUint16(2 * k, x, true)); return [...new Uint8Array(await crypto.subtle.digest('SHA-256', le))].map(b => b.toString(16).padStart(2, '0')).join(''); });
    ok('A the page’s decoded plane hashes to GPT’s independent plane (all 1,674,436 positions)', dec === PLANE && sha(RAW.subarray(H0)) === PLANE, dec);
    let n = 0, lo = 0, hi = 0, gt1 = 0; for (let i = 0; i < NN; i++) { const v = VAL(i); if (v === SENT) continue; n++; lo += v <= 25; hi += v >= 85; gt1 += v > 100; }
    ok('A file counts: 1,284,859 values; 3,148 at or below 25; 13,724 at or above 85; 416 above 100', n === 1284859 && lo === 3148 && hi === 13724 && gt1 === 416, { n, lo, hi, gt1 });
    // K seam, pole, boundary
    const seamPts = [[-80, 359.99], [-80, 0], [-80, 0.01], [-80, 360], [-80, -360], [-80, 720], [-80, -0]];
    const sp = await pageLoc(p, seamPts);
    ok('K GPT’s seam table at 80 S: 359.99 -> (647, 327); 0 and 0.01 -> (648, 327)', sp[0].S === 647 && sp[0].L === 327 && sp[1].S === 648 && sp[1].L === 327 && sp[2].S === 648 && sp[2].L === 327, sp.slice(0, 3));
    ok('K 0, 360, -360, 720 and -0 give one lookup (longitude normalised before trigonometry)', sp.slice(3).every(q => q.i === sp[1].i), sp);
    ok('K our raw-longitude control lands on the other side of the tie at 360 (the normalisation matters)', locate(-80, 360, 'raw').S === 647 && locate(-80, 360).S === 648);
    const pairs = [[-75, 359.9], [-75, 0.1], [-85, 359.95], [-85, 0.05], [-88, 359.5], [-88, 0.5]];
    const pp = await pageLoc(p, pairs);
    ok('K points just either side of the zero meridian select adjacent columns 647 | 648, as our lookup gives (values not required to match)', [0, 2, 4].every(k => pp[k].S === 647 && pp[k + 1].S === 648 && pp[k].L === pp[k + 1].L && pp[k].i === locate(...pairs[k]).i && pp[k + 1].i === locate(...pairs[k + 1]).i), pp);
    const pole = await pageLoc(p, [[-90, 0], [-90, 137], [-90, -45]]);
    ok('K the pole picks (648, 648) under the half-up rule and reads no value (all four pole pixels are null)', pole.every(q => q.S === 648 && q.L === 648 && q.s === 'none') && [[647, 647], [647, 648], [648, 647], [648, 648]].every(([S, L]) => VAL(cellOf(S, L)) === SENT), pole);
    const bd = await pageLoc(p, [[-69.999, 10], [-70, 45], [-70, 0], [-70.2, 135]]);
    ok('K 70 S boundary: -69.999 outside; corner point at -70, 45 E outside (its cell is centred north of 70 S); -70, 0 E and -70.2, 135 E as our lookup gives',
      bd[0].s === 'out' && bd[1].s === 'out' && locate(-70, 45).s === 'out' && bd[2].s === locate(-70, 0).s && bd[2].i === locate(-70, 0).i && bd[3].i === locate(-70.2, 135).i, { bd, o: [locate(-70, 0), locate(-70.2, 135)] });
    // representative valid cells: their own centres read their own cell; controls differ
    const valid = []; for (let i = 0; i < NN; i++) if (VAL(i) !== SENT) valid.push(i);
    const samp = []; for (let k = 0; k < 2000; k++) samp.push(valid[(k * 7919 + 13) % valid.length]);
    const sPts = samp.map(i => centreLL(...SLof(i)));
    const sl = await pageLoc(p, sPts);
    ok('K 2,000 sampled valid cells: the page reads each centre back to its own cell, state shown', sl.every((q, k) => q.i === samp[k] && q.s === 'shown'), sl.find((q, k) => q.i !== samp[k]));
    ok('K transposed, flipped and one-sample-shifted lookups differ at most sampled centres (not vacuous)', ['T', 'flip', 'shift'].every(v => sPts.filter(([a, b], k) => locate(a, b, v).i !== samp[k]).length > 1900));
    // readouts
    const pick = f => { const i = valid.find(f); return centreLL(...SLof(i)); };
    const W = { plain: pick(i => VAL(i) > 25 && VAL(i) < 85), v25: pick(i => VAL(i) === 25), v26: pick(i => VAL(i) === 26), v84: pick(i => VAL(i) === 84), v85: pick(i => VAL(i) === 85),
      v100: pick(i => VAL(i) === 100), v101: pick(i => VAL(i) === 101), v2: pick(i => VAL(i) === 2), v120: pick(i => VAL(i) === 120),
      none: (() => { const i = firstCell(i => VAL(i) === SENT && (() => { const [S, L] = SLof(i); return centreLat(S, L) <= -70.5; })()); return centreLL(...SLof(i)); })() };
    const keys = Object.keys(W), tx = await p.evaluate(pts => pts.map(([a, b]) => MoonMinirf.text(a, b)), [...Object.values(W), [-69, 10]]);
    const T = Object.fromEntries(keys.map((k, n) => [k, tx[n]])), tOut = tx[keys.length];
    const vOf = k => VAL(locate(...W[k]).i);
    ok('A value sentence', new RegExp('^here: circular polarization ratio \\(CPR\\) ' + twoOracle(vOf('plain')).replace('.', '\\.') + ' · archived Mini-RF south-polar mosaic, 12\\.6 cm radar · archive grid cell at sample \\d+, line \\d+, centred ').test(T.plain), T.plain);
    ok('A precision and material sentences', /Rounded once to 0\.01; the rounding is not the accuracy\. This ratio alone does not identify the material\.$/.test(T.plain), T.plain);
    ok('A no-value sentence', /^here: no value in the archive mosaic for this archive grid cell at sample \d+, line \d+, centred .*; nothing is filled in\.$/.test(T.none) && !/CPR\)/.test(T.none), T.none);
    ok('A outside sentence', /^here: outside this map\. The Mini-RF south-polar mosaic covers 70–90°S; north of that the usual picture is shown\.$/.test(tOut), tOut);
    ok('A bottom-end wording at 25, not 26', /CPR\) 0\.25 \(at or below the bottom of the colour scale: 0\.25 or lower after rounding\)/.test(T.v25) && /CPR\) 0\.26 ·/.test(T.v26), [T.v25, T.v26]);
    ok('A top-end wording at 85, not 84', /CPR\) 0\.85 \(at or above the top of the colour scale: 0\.85 or higher after rounding\)/.test(T.v85) && /CPR\) 0\.84 ·/.test(T.v84), [T.v85, T.v84]);
    ok('A above-1 sentence at 1.01 and 1.20, not at 1.00; smallest 0.02', /CPR\) 1\.01 \(at or above/.test(T.v101) && /values above 1 are possible and are shown as archived/.test(T.v101) && /CPR\) 1\.20 /.test(T.v120) && /values above 1/.test(T.v120)
      && /CPR\) 1\.00 \(/.test(T.v100) && !/values above 1/.test(T.v100) && /CPR\) 0\.02 \(at or below/.test(T.v2), [T.v101, T.v100, T.v2]);
    ok('A no material named in any readout', tx.every(t => !/\bice\b|frost|water|\brock|rough/i.test(t)), tx);
    const above = valid.filter(i => VAL(i) > 100), atMost = []; for (let k = 0; k < 300; k++) atMost.push(valid[(k * 104729) % valid.length]);
    const ta = await p.evaluate(pts => pts.map(([a, b]) => MoonMinirf.text(a, b)), above.map(i => centreLL(...SLof(i))));
    ok(`A all ${above.length} cells above 1.00 carry the above-1 sentence and print their stored value`, above.length === 416 && ta.every((t, k) => /values above 1 are possible/.test(t) && t.includes('CPR) ' + twoOracle(VAL(above[k])) + ' ')), ta.slice(0, 1));
    const tb = await p.evaluate(pts => pts.map(([a, b]) => MoonMinirf.text(a, b)), atMost.map(i => centreLL(...SLof(i))));
    ok('A 300 sampled cells print their stored value; the above-1 sentence only above 100', tb.every((t, k) => t.includes('CPR) ' + twoOracle(VAL(atMost[k])) + ' ') && /values above 1/.test(t) === (VAL(atMost[k]) > 100)), tb.slice(0, 1));
    const tv0 = [...Array(121).keys()].concat([5, 9, 10, 99, 100, 101, 999, 1000, 65534]), tv = await p.evaluate(vs => vs.map(v => MoonMinirf.two(v)), tv0);
    ok('A every value 0-120 and 5, 9, 10, 99-101, 999, 1000, 65534 print as two decimals from the integer (leading and trailing zeros kept)', tv.every((t, k) => t === twoOracle(tv0[k])) && tv[2] === '0.02' && tv[10] === '0.10' && tv[100] === '1.00', tv.slice(0, 12));
    const rgv = [0, 2, 24, 25, 26, 40, 55, 70, 84, 85, 86, 120], rg = await p.evaluate(vs => vs.map(v => MoonMinirf.rgb(v)), rgv);
    ok('A colour at the ends and ties: up to 25 the first colour, 26 just above it, 84 just below the last, 85 and above the last; every value equals our ramp', rgv.every((v, k) => near(rg[k], rampAt(v), 0)) && near(rg[3], RAMP[0], 0) && !near(rg[4], RAMP[0], 0) && near(rg[9], RAMP[8], 0) && !near(rg[8], RAMP[8], 0) && near(rg[11], RAMP[8], 0), rg);

    // B texture: every pixel of the 160 rows south of 70 S
    const TX = await bands(p, 160);
    ok('B texture is 2880 x 1440', TX.w === 2880 && TX.h === 1440, [TX.w, TX.h]);
    let mis = 0, misPic = 0, firstMis = null, nS = { shown: 0, none: 0, out: 0 }, nLo = 0, nHi = 0;
    for (let y = 0; y < 160; y++) { const lat = 90 - (1280 + y + 0.5) / 8;
      for (let X = 0; X < 2880; X++) { const l = locate(lat, (X + 0.5) / 8 - 180), k = 4 * (y * 2880 + X), g = [TX.band[k], TX.band[k + 1], TX.band[k + 2]]; nS[l.s]++;
        if (l.s === 'out') { if (!near(g, [TX.pic[k], TX.pic[k + 1], TX.pic[k + 2]], 2)) { misPic++; if (!firstMis) firstMis = { X, y, g, s: 'out' }; } continue; }
        const v = VAL(l.i), w = l.s === 'shown' ? rampAt(v) : HA[((X + y) & 3) === 0 ? 1 : 0]; if (l.s === 'shown') { nLo += v <= 25; nHi += v >= 85; }
        if (g[0] !== w[0] || g[1] !== w[1] || g[2] !== w[2]) { mis++; if (!firstMis) firstMis = { X, y, g, w, s: l.s, i: l.i }; } } }
    ok('B every one of the 460,800 texture pixels south of 70 S is the nearest cell’s exact colour or hatch, or the plain picture where outside', mis === 0 && misPic === 0, { mis, misPic, firstMis });
    ok('B the band samples values, no-value cells and both clipped ends (not vacuous); no band pixel falls outside the map (its first row is centred 70.0625 S)', nS.shown > 0 && nS.none > 0 && nS.out === 0 && nLo > 0 && nHi > 0, { nS, nLo, nHi });
    ok('B north of 70 S (including the last row above it) equals the plain picture', TX.north.every(([g, w]) => near(g, w, 2)), TX.north);
    await p.evaluate(() => document.getElementById('mg-globe').scrollIntoView({ block: 'center' }));
    for (const [la, lo] of [[-78.4, 100.3], [-84.1, 250.8], [-73.2, 12.5]]) {
      await p.evaluate(([la, lo]) => MoonGlobe.point(la, lo), [la, lo]); await p.waitForTimeout(400);
      const bb = await p.locator('#mg-globe').boundingBox(); await p.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(300);
      const ds = await p.evaluate(() => ({ ...document.getElementById('mg-minirf-read').dataset }));
      const cla = Number(ds.lat), clo = Number(ds.lng), toR = Math.PI / 180;
      const km = 1737.4 * Math.acos(Math.min(1, Math.sin(la * toR) * Math.sin(cla * toR) + Math.cos(la * toR) * Math.cos(cla * toR) * Math.cos((lo - clo) * toR)));
      const l = locate(cla, clo);
      ok('B centre click lands near the pointed place ' + la, km < 10, { km, ds });
      ok('B the page reads the cell our lookup gives for the clicked point ' + la, Number(ds.cell) === l.i && ds.state === l.s && Number(ds.value) === VAL(l.i), { ds, l });
    }
    // F legend and wording
    const leg = (await text(p, '#mg-minirf-leg')).replace(/\s+/g, ' ');
    ok('F legend shown while active', !await hidden(p, '#mg-minirf-leg'));
    ok('F §9.4 text', leg.includes('Archived south-polar radar mosaic (Mini-RF, 12.6 cm). CPR compares same-sense with opposite-sense echo power. Roughness and viewing geometry affect it; ice can also produce high CPR. This ratio alone does not identify the material. Not an ice map. Grid spacing is about 948 m at the pole; fine positional error is not quantified.'), leg.slice(0, 200));
    ok('F scale, clipped counts, display-choice wording', /fixed scale 0\.25 to 0\.85/.test(leg) && /≤ 0\.25/.test(leg) && /≥ 0\.85/.test(leg) && /3,148 cells read 0\.25 or lower/.test(leg) && /13,724 read 0\.85 or higher/.test(leg) && /The readout always gives the stored value/.test(leg) && /not an ice threshold/.test(leg) && /does not identify a material/.test(leg));
    ok('F details: dates and transmitter stop; weights not established; ratio not fraction; rounding; effective resolution; rendering; LOLA orientation',
      /19 July 2009 to 11 January 2011/.test(leg) && /transmitter stopped in December 2010/.test(leg) && /Per-pixel dates, contributions and weights are not established/.test(leg) && /so this is not a known average over time\./.test(leg)
      && /CPR is a ratio, not a fraction/.test(leg) && /rounded once to 0\.01; the rounding is not the accuracy/.test(leg) && /effective resolution is not established/.test(leg) && /graphics card may blend/.test(leg)
      && /The documented map orientation is supported by a comparison with LOLA slopes\./.test(leg));
    ok('F corrected seam sentence (GPT note 1); no claim that the seam is not a cell boundary', /Longitude wraps at 0°\/360°: the zero-longitude meridian lies between two columns of archive cells, so points on either side read adjacent cells, and a difference between them is not a wrap error\./.test(leg) && !/not a cell boundary/.test(await p.evaluate(() => document.body.textContent)));
    ok('F citation and keys', /DOI 10\.17189\/1520645/.test(leg) && /LRO-L-MRFLRO-5-CDR-MOSAIC-V1\.0/.test(leg) && /public domain/.test(leg) && /No value in the archive mosaic/.test(leg) && /Outside this map \(north of 70°S\)/.test(leg));
    ok('F no average-of-orbits or 2009–2010-average claim; no 1 km position bound', !/average of many|2009–2010 average|within 1 km/i.test(leg));
    // release candidate (29 Nov 2026): GPT's preview-review wording, Details links and sources.html#moonminirf
    ok('F GPT’s wording: "not a known average over time", and nowhere on the page an unqualified "not an average over time"', !/this is not an average over time/.test(await p.evaluate(() => document.body.textContent)) && /not a known average over time/.test(leg));
    ok('F two Details links to sources.html#moonminirf (legend and Sources line); Sources line names the product, scale, rights and not an ice map', await p.evaluate(() => document.querySelectorAll('a[href="sources.html#moonminirf"]').length) === 2
      && await p.evaluate(() => { const li = [...document.querySelectorAll('#craft-sources li')].find(e => /South-polar radar CPR \(optional\)/.test(e.textContent)); return !!li && /LSZ_XXXXX_3CP_PFU_90S000_V1/.test(li.textContent) && /0\.25 to 0\.85/.test(li.textContent) && /public domain/.test(li.textContent) && /Not an ice map\./.test(li.textContent) && /rounded once to 0\.01/.test(li.textContent); }));
    const det = await p.evaluate(async () => { const t = await (await fetch('sources.html')).text(); const m = /<h2 id="moonminirf">[\s\S]*?(?=<h2 id="(?:moonlolapts|sunglobe)">)/.exec(t);   // 30 Nov 2026 (12b release candidate, narrow maintenance): the section now ends at the Moon laser returns section
      return { sec: m ? m[0] : '', n: (t.match(/<h2 id="moonminirf">/g) || []).length, order: t.indexOf('<h2 id="moonlamp">') < t.indexOf('<h2 id="moonminirf">') && t.indexOf('<h2 id="moonminirf">') < t.indexOf('<h2 id="sunglobe">'),
        short: t.split(' · <a href="#moonlamp">Moon far-UV albedo</a> · <a href="#moonminirf">Moon radar CPR</a> · <a href="#moonlolapts">Moon laser returns</a> · <a href="#tides">Tides</a>').length === 2, lamp: t.includes('the 2011 projection algebra included in the LAMP volume') && !t.includes('copied into the LAMP volume'), bad: /\bNaN\b|undefined/.test(t) }; });
    const need = ['not an ice map', '19 July 2009 to 11 January 2011', 'transmitter failed in December 2010', 'after 26 December 2010', 'not a known average over time', 'a ratio, not a fraction', 'This ratio alone does not identify the material',
      'Spudis et al. (2013', 'Mini-SAR', 'Fa &amp; Eke (2018', 'their own', 'Campbell et al. (2006', 'abstract only read', 'we do not adopt any of them', 'neither controlled nor orthorectified', 'Principal Axis', 'Nine volume documents differ',
      'rounded <b>once</b>', '1,284,859', '28,577', '3,148 cells', '13,724 cells', 'not an ice threshold', 'The documented map orientation is supported by a comparison with LOLA slopes. Fine positional error is not quantified.',
      'the zero-longitude meridian lies between two columns of archive cells', 'effective resolution', 'public domain', '10.17189/1520645', 'LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0',
      'bacf596e90c1cd9ede8f0fc78003189336738a09f7cb28b793fba54840897131', '20fb269c86710761722c368165dee3265a67155c6ab1989845ef0210f29bb592', '7d5a09c89e2529e5e30987ef3f3530fe93a533df3056ce4adea957a5ed7d4f1f'];
    const miss = need.filter(x => !det.sec.includes(x));
    ok('F sources.html#moonminirf: one section after Moon far-UV albedo and before the Sun globe; shortcut after Moon far-UV albedo; both date statements, provenance, ratio versus interpretations attributed by study and product, archive observations, rounding, coverage, clipping, position and seam, rights, citation, hashes', det.n === 1 && det.order && det.short && miss.length === 0, { n: det.n, order: det.order, short: det.short, miss });
    ok('F the carried LAMP wording is in place ("included in", not "copied into"); the Sources page prints no NaN or undefined', det.lamp && !det.bad, det);
    ok('F the Sources section names no material as the cause of a value and gives no ice verdict', !/(is|are|shows?|indicates?) (water )?ice\b/i.test(det.sec.replace(/consistent with the presence of water ice/, '')) && !/proves?|confirms?/i.test(det.sec));
    await press(p, '#mg-minirf-pole'); await p.waitForTimeout(300);
    ok('F pole button turns to -82', Math.abs((await p.evaluate(() => MoonGlobe.view())).lat + 82) < 0.01);
    await press(p, '#mg-minirf-centre'); await p.waitForTimeout(200);
    ok('F centre read gives a sentence', /\(centre of view\)/.test(await text(p, '#mg-minirf-read')));
    ok('F LRO overlay untouched', await p.evaluate(() => document.getElementById('mg-lro').getAttribute('aria-pressed')) === 'false');
    // C replacement in both directions; D re-entry; other caps unchanged
    await press(p, '#mg-minirf'); ok('C leave', await waitIdle(p) && (await sci(p)).active === null);
    ok('F legend hidden after leave', await hidden(p, '#mg-minirf-leg'));
    await press(p, '#mg-minirf'); await waitActive(p, 'minirf');
    ok('D no request on re-entry (cached grid and texture)', hits.rf === 1 && (await p.evaluate(() => MoonMinirf.state().cached)).tex, hits.rf);
    for (const [btn, a] of [['#mg-lamp', 'lamp'], ['#mg-minirf', 'minirf'], ['#mg-lend', 'lend'], ['#mg-minirf', 'minirf'], ['#mg-height', 'height'], ['#mg-minirf', 'minirf'], ['#mg-temp', 'temp-noon'], ['#mg-minirf', 'minirf']]) {
      await press(p, btn); ok(`C replacement -> ${a}`, await waitActive(p, a));
      if (a === 'lamp' || a === 'lend') { const b = await bands(p, 160);
        let diff = 0; for (let y = 0; y < 80; y++) for (let X = 0; X < 2880; X += 7) { const k = 4 * (y * 2880 + X); if (!near([b.band[k], b.band[k + 1], b.band[k + 2]], [b.pic[k], b.pic[k + 1], b.pic[k + 2]], 2)) diff++; }
        ok(`C ${a} keeps its 80 S cap: rows 70-80 S are the plain picture`, diff === 0, diff); }
    }
    ok('C entry kept across replacements; only the radar legend shows', (await sci(p)).entry === 'minirf' && !await hidden(p, '#mg-minirf-leg') && await hidden(p, '#mg-lamp-leg') && await hidden(p, '#mg-lend-leg') && await hidden(p, '#mg-height-leg') && await hidden(p, '#mg-temp-leg'));
    await press(p, '#mg-minirf'); await waitIdle(p);
    ok('A/F no page errors', errs.length === 0, errs);
    await ctx.close();
  }

  // ================= C lighting and Earth view saved once and restored =================
  {
    const { ctx, p } = await mk();
    await litOn(p); await press(p, '#mg-earth'); await p.waitForTimeout(300);
    const before = await p.evaluate(() => MoonGlobe.light());
    await press(p, '#mg-minirf'); await waitActive(p, 'minirf');
    ok('C setup lit and Earth view on; while shown lit off and Earth view left', before.on && before.earthView && await p.evaluate(() => !MoonGlobe.light().on && !MoonGlobe.light().earthView));
    await press(p, '#mg-lamp'); await waitActive(p, 'lamp');
    ok('C saved once across a replacement (lit on, Earth view on, entry Mini-RF)', (await sci(p)).saved.on === true && (await sci(p)).saved.earth === true && (await sci(p)).entry === 'minirf', await sci(p));
    await press(p, '#mg-lamp'); await waitIdle(p); await p.waitForTimeout(500);
    const L = await p.evaluate(() => MoonGlobe.light());
    ok('C lit restored on exit; Earth view not reopened; the line names the map shown at entry', L.state === 'on' && !L.earthView && /Earth view was closed while the radar map was shown/.test(await text(p, '#mg-lamp-read')), { L, t: await text(p, '#mg-lamp-read') });
    await ctx.close();
  }
  // ================= C failure, retry, late answers, leave cancels, deadline =================
  {
    const { ctx, p, hits } = await mk({ e404: true, e404once: true });
    await press(p, '#mg-lamp'); await waitActive(p, 'lamp');
    const texL = await p.evaluate(() => MoonGlobe.globe().globeImageUrl());
    await press(p, '#mg-minirf'); await waitIdle(p);
    ok('C failed load keeps the shown map (LAMP)', (await sci(p)).active === 'lamp' && await p.evaluate(() => MoonGlobe.globe().globeImageUrl()) === texL);
    ok('C failure message', /Radar map could not be loaded: the server answered HTTP 404\. The map shown is unchanged\./.test(await text(p, '#mg-minirf-read')), await text(p, '#mg-minirf-read'));
    await press(p, '#mg-minirf'); ok('C retry after failure works', await waitActive(p, 'minirf') && hits.rf === 2, hits.rf);
    await ctx.close();
  }
  {
    const { ctx, p } = await mk({ delay: 3000 });
    await press(p, '#mg-minirf'); await p.waitForTimeout(300); await press(p, '#mg-minirf');
    await p.waitForTimeout(4000);
    ok('C cancelled request never commits', (await sci(p)).active === null && (await sci(p)).commits === 0, await sci(p));
    await press(p, '#mg-height'); await waitActive(p, 'height');
    await press(p, '#mg-minirf'); await p.waitForTimeout(300); await press(p, '#mg-height');
    await p.waitForTimeout(4000);
    ok('C leave cancels a pending request', (await sci(p)).active === null && (await sci(p)).pending === null, await sci(p));
    await ctx.close();
  }
  {
    const { ctx, p } = await mk({ delay: 3000, noAbort: true });
    await press(p, '#mg-minirf'); await p.waitForTimeout(300); await press(p, '#mg-minirf');
    await p.waitForFunction(() => MoonMinirf.state().drawMs !== null, null, { timeout: 40000 }).catch(() => {});
    await p.waitForTimeout(1500);
    ok('C late answer from an unabortable request never commits', (await sci(p)).active === null && (await sci(p)).commits === 0, await sci(p));
    ok('C that late answer was produced and released', await p.evaluate(() => MoonMinirf.state().drawMs) !== null && await live(p) === 0, { live: await live(p) });
    await ctx.close();
  }
  {
    const { ctx, p } = await mk({ hold: true });
    await p.evaluate(() => { window.__hold.on = true; });
    await press(p, '#mg-minirf');
    await p.waitForFunction(() => window.__hold.q.length > 0, null, { timeout: 30000 }).catch(() => {});
    await p.waitForTimeout(16000);
    ok('C deadline ends the request (image creation included)', (await sci(p)).pending === null && (await sci(p)).active === null, await sci(p));
    ok('C deadline message', /took too long/.test(await text(p, '#mg-minirf-read')));
    const madeBefore = await p.evaluate(() => window.__u.made.length);
    await p.evaluate(() => { window.__hold.on = false; return window.__release(); });
    const produced = await p.waitForFunction(n => window.__u.made.length > n, madeBefore, { timeout: 40000 }).then(() => true, () => false);
    await p.waitForTimeout(1000);
    ok('C the held texture was produced after the deadline (not vacuous)', produced);
    ok('C late texture never shown', (await sci(p)).active === null && (await sci(p)).commits === 0);
    ok('C late texture released', await live(p) === 0, await live(p));
    await ctx.close();
  }

  // ================= E page rejections =================
  const v0 = firstCell(i => VAL(i) !== SENT && VAL(i) > 30 && VAL(i) < 80), c11 = cellOf(1, 1);
  const f64 = (o, x) => b => b.writeDoubleLE(x, o), u16 = (o, x) => b => b.writeUInt16LE(x, o), u32 = (o, x) => b => b.writeUInt32LE(x, o);
  const HDRX = /header is not the expected one/;
  const cases = [
    ['magic', craft(b => { b[0] = 0x58; }), HDRX], ['version 2', craft(u16(4, 2)), HDRX], ['header length', craft(u16(6, 160)), HDRX],
    ['width', craft(u16(8, 1293)), HDRX], ['height', craft(u16(10, 1295)), HDRX], ['value scale 1000', craft(u16(12, 1000)), HDRX], ['sentinel', craft(u16(14, 65534)), HDRX],
    ['colour low 20', craft(u16(16, 20)), HDRX], ['colour high 80', craft(u16(18, 80)), HDRX], ['self-described smaller minimum (1)', craft(u16(20, 1)), HDRX],
    ['self-described larger maximum (121)', craft(u16(22, 121)), HDRX], ['value count', craft(u32(24, 1284858)), HDRX], ['payload length', craft(u32(28, 3348870)), HDRX],
    ['km per pixel', craft(f64(32, 0.9476)), HDRX], ['km per pixel NaN', craft(f64(32, NaN)), HDRX], ['S0 648', craft(f64(40, 648)), HDRX], ['L0 NaN', craft(f64(48, NaN)), HDRX],
    ['L0 +Infinity', craft(f64(48, Infinity)), HDRX], ['radius 1737.0', craft(f64(56, 1737.0)), HDRX], ['cap -80', craft(f64(64, -80)), HDRX],
    ['reserved header byte', craft(b => { b[80] = 1; }), HDRX], ['image hash', craft(b => { b[100] ^= 1; }), HDRX], ['label hash', craft(b => { b[140] ^= 1; }), HDRX],
    ['payload hash', craft(b => { b.writeUInt16LE(VAL(v0) + 1, H0 + 2 * v0); }, { keepHash: true }), /payload check/],
    ['a value centred north of 70 S', craft(b => { b.writeUInt16LE(50, H0 + 2 * c11); }), /cell check \(line 1, sample 1\)/],
    ['value 1 (below this version’s range)', craft(b => { b.writeUInt16LE(1, H0 + 2 * v0); }), /cell check/],
    ['value 121 (above the range)', craft(b => { b.writeUInt16LE(121, H0 + 2 * v0); }), /cell check/],
    ['value 65534', craft(b => { b.writeUInt16LE(65534, H0 + 2 * v0); }), /cell check/],
    ['a missing value (count)', craft(b => { b.writeUInt16LE(SENT, H0 + 2 * v0); }), /cell count/],
    ['short file (its own pin and payload hash)', (() => { const b = Buffer.from(RAW.subarray(0, RAW.length - 2 * NP)); crypto.createHash('sha256').update(b.subarray(H0)).digest().copy(b, 160); return b; })(), /not the expected size/],
  ];
  for (const [name, body, re] of cases) {
    const { ctx, p } = await mk({ body });
    await press(p, '#mg-minirf'); await waitIdle(p);
    const t = await text(p, '#mg-minirf-read');
    ok('E rejects ' + name, (await sci(p)).active === null && re.test(t), t);
    await ctx.close();
  }
  {   // the plane pin: a changed value with a self-consistent header hash and the raw pin injected, but GPT's plane pin kept
    const { ctx, p } = await mk({ body: craft(b => { b.writeUInt16LE(VAL(v0) + 1, H0 + 2 * v0); }), keepPlane: true });
    await press(p, '#mg-minirf'); await waitIdle(p);
    ok('E the plane pin refuses a self-consistent changed plane', (await sci(p)).active === null && /payload check/.test(await text(p, '#mg-minirf-read')), await text(p, '#mg-minirf-read'));
    await ctx.close();
  }
  {   // the raw pin: a changed file served without the gzip layer and WITHOUT injecting any pin
    const { ctx, p } = await mk({ gzBody: craft(b => { b.writeUInt16LE(VAL(v0) + 1, H0 + 2 * v0); }) });
    await press(p, '#mg-minirf'); await waitIdle(p);
    ok('E raw pin refuses a self-consistent changed file', (await sci(p)).active === null && /integrity check/.test(await text(p, '#mg-minirf-read')), await text(p, '#mg-minirf-read'));
    await ctx.close();
  }
  {   // the gzip pin: a recompressed copy of the same raw bytes is refused before unpacking
    const { ctx, p } = await mk({ gzBody: zlib.gzipSync(RAW, { level: 1 }) });
    await press(p, '#mg-minirf'); await waitIdle(p);
    ok('E gzip pin refuses a different gzip of the same data', (await sci(p)).active === null && /integrity check/.test(await text(p, '#mg-minirf-read')), await text(p, '#mg-minirf-read'));
    await ctx.close();
  }
  {   // a bad file while height is shown: refused; height and its texture unchanged
    const { ctx, p } = await mk({ body: craft(f64(40, 648)) });
    await press(p, '#mg-height'); const hOk = await waitActive(p, 'height');
    const texBefore = await p.evaluate(() => MoonGlobe.globe().globeImageUrl());
    await press(p, '#mg-minirf'); await waitIdle(p);
    ok('E bad header while height is shown: refused, height stays, texture unchanged', hOk && (await sci(p)).active === 'height' && HDRX.test(await text(p, '#mg-minirf-read')) && await p.evaluate(() => MoonGlobe.globe().globeImageUrl()) === texBefore);
    await ctx.close();
  }
  // ================= F keyboard and narrow layout =================
  {
    const { ctx, p } = await mk({ w: 360, h: 780 });
    await p.focus('#mg-minirf'); await p.keyboard.press('Enter');
    ok('F keyboard Enter shows the layer', await waitActive(p, 'minirf'));
    const over = await p.evaluate(() => { const W = document.documentElement.clientWidth; return [...document.querySelectorAll('#mg-minirf-leg *, #mg-minirf, #mg-minirf-pole, #mg-minirf-centre')].filter(e => e.getBoundingClientRect().right > W + 1).map(e => e.id || e.className || e.tagName); });
    ok('F 360 px: nothing wider than the page', over.length === 0, over);
    await p.focus('#mg-minirf-centre'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
    ok('F keyboard centre read', /\(centre of view\)/.test(await text(p, '#mg-minirf-read')));
    await ctx.close();
  }
  await br.close();
  console.log(`moon-minirf-ui: ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
