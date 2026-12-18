/* Moon 12b: one dated pass of LOLA detector returns on the Moon globe (moon.html). MOON-LOLA-RDR-PROPOSAL rev 2 with Chad's D1-D9 and
 * GPT's rev 2 recheck notes 1-4. Off by default; nothing is fetched until the control is opened.
 *  - one asset, LOLAPTS2 (built by phase1/moonsci/build_lolapts.py from the retained 2013 orbit; gzip and raw bytes pinned below):
 *    5,813 detector returns from every 28th laser frame of orbit 18700 (4 Aug 2013), each with its V3.1 0.125 deg grid cell height
 *  - drawn as enlarged position markers (globe.gl particles, fixed screen size, a fixed visual offset above the reference sphere; height
 *    shown by colour on the existing height scale, never by position), no lines
 *  - picking: front-facing markers only (view direction C - P), within 12 CSS px (20 for touch) of the pointer; nearest wins, ties by
 *    earlier time then lower detector; a selected marker selects its laser frame (up to five returns, read as a group)
 *  - clicks are shared through MoonGlobe.height.onClick's ordered dispatcher: this layer consumes a click only when it selects a marker
 *  - opening and closing change nothing else (camera, lighting, Earth view, science map, LRO path, LROC locator)
 *  - one 20 s deadline per open covers fetch, unpack, checks and drawing preparation; a cancelled, failed or late attempt never draws */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const btn = $('mg-pts'), read = $('mg-pts-read'), leg = $('mg-pts-leg'), row = $('mg-pts-ctl'), note = $('mg-pts-both');
  if (!btn || !read || !leg || !row) return;
  const F = { url: 'assets/moon/lola/lolapts2-132161507-s28-R1.bin.gz?v=1', gzBytes: 81554, gzSha: '649accc363d99bd318684c83dda4931cd5f093458873360f4d8b84f773083d1a',
    rawBytes: 113418, rawSha: '18927bba7f4ccfcdd682056d0f6260bed67069bda30c44d029038ec614553163' };
  // header fields that must equal these exactly (note 4)
  const HDR = { schema: 'LOLAPTS2', revision: 'lolapts2-132161507-s28-R1', step: 28, points: 5813, segments: 3297, source_file: 'lolardr_132161507.dat',
    source_bytes: 50971648, source_sha256: '0dc7f7f1a3ad5fdc41fa753e29abdc962a725b09a5e92c81b7cc092832ec5d0b',
    label_sha256: 'b588175a75e04f12f324e3a9501f37aa985bd1046a77c6cb991f44a4e250a93c', fmt_sha256: '62855a2463d09e53a198cf06ccb22726d20ca5999a872da02bb93e290688505f',
    rule_sha256: 'b21bfad047926a82ad949dd2a1353a97e8481799010d15c91f78073d4afc502d', orbit: 18700, product_version: 'V1.04', data_set: 'LRO-L-LOLA-3-RDR-V1.0',
    t0_utc: '2013-08-04T15:07:10.373638Z', height_ref_m: 1737400, withheld: -32768 };
  const GRID = { file: 'ldem8-v31-m-R1.i16.gz', gz_bytes: 6933600, gz_sha256: 'd38d9a9f3d76a7f36f01e70f12089d0adefab1115372e0e736300488598fa38c',
    raw_bytes: 8294400, raw_sha256: '80decf67aaa0dea0b62db44ec56a6fdcbfa3de2391a101952ed6d74bf81971ce' };
  const T0_MS = 1375628830373.638, T0_TT = 428900897.55763763, PERIOD = [3888000, 6668000], REC = 17, WH = -32768, H_LO = -12000, H_HI = 12000;
  const DEADLINE_MS = 20000, ALT = 0.003, PICK_PX = 12, PICK_TOUCH_PX = 20, CENTRE_PX = 24;
  // the live height colours: 254 OKLab steps from -9 to +11 km (phase1/moonsci/build_lola.py ramp_lut), index = round((h + 9000) / 20000 * 253)
  const LUT = ('0e3d7e0e3e7f0e3e800e3f810e3f820e40840e41850e41860e42870f42880f43890f448a0f448c0f458d0f468e0f468f0f47900f47910f48920f49940f49950f4a960f4b97104b98104c99114c9a114d9b114e9c124e9d124f9e124f9f1350a01351a11451a21452a31453a41553a61554a71554a81655a91656aa1756ab1757ac1758ad1758ae1859ae1859af185ab0185bb1185bb2185cb3195cb4195db4195eb5195eb6195fb71a60b81a60b91a61b91a61ba1a62bb1b63bc1b63bd1b64be1b64bf1c65bf1c66c01c66c11d67c11d67c21e68c31e68c31e69c41f6ac51f6ac61f6bc6206bc7206cc8216cc8216dc9216eca226ecb226fcb226fcc2370cd2370ce2371ce2372cf2372d02373d12473d22474d32475d42475d52476d62477d72477d72478d82478d92479da257adb257adc257bdd257bde257cdf257de0257de0267ee1277fe22780e22880e32981e32982e42a82e52b83e52b84e62c85e72d85e72d86e82e87e82f87e92f88ea3089ea318aeb318aeb328bec338ced348ced358ded378eed388fed3a8fed3b90ed3d91ed3e92ed4093ed4193ed4394ed4495ed4596ed4796ed4897ed4a98ed4b99ed4c99ed4e9aed4f9bed509ced529ced539ded549eed559eee569fee58a0ee59a1ee5aa1ee5ba2ef5ca3ef5ea3ef5fa4ef60a5ef61a6f062a6f063a7f065a8f066a8f067a9f168aaf169abf16aabf16cacf16dadf16eadf16faef171aff272aff273b0f274b1f276b1f277b2f278b3f279b3f27bb4f27cb5f27db5f27eb6f37fb7f381b7f382b8f383b9f384b9f385baf387bbf388bbf489bcf48abdf48bbdf48dbef48ebff58fc0f590c0f591c1f593c2f594c2f695c3f696c4f697c5f698c5f69ac6f69bc7f79cc7f79dc8f79ec9f7a0c9f7a1caf7a2cbf7a3cbf7a4ccf7a6ccf7a7cdf7a8cef7a9cef8aacff8abd0f8add0f8aed1f8afd1f8b0d2f8b1d3f8b3d3f8b4d4f8b5d4f8b6d5f8b7d6f8b8d6f9b9d7f9bad8f9bbd8f9bcd9f9bddafabedafabfdbfac1dcfac2dcfbc3ddfbc4defbc5defbc6dffcc7e0fcc8e0fcc9e1fccae2fdcbe2fdcce3fd').match(/.{6}/g);
  // the height texture's builder rounds half to even (numpy); the same rule here, so a bin tie (e.g. +1,000 m) gets the same colour
  const half = x => { const f = Math.floor(x), d = x - f; return d > 0.5 ? f + 1 : d < 0.5 ? f : (f % 2 === 0 ? f : f + 1); };
  const lutIndex = h => Math.max(0, Math.min(253, half((h + 9000) / 20000 * 253)));

  const MG = () => window.MoonGlobe && window.MoonGlobe.height;
  const G = () => (window.MoonGlobe && window.MoonGlobe.globe && window.MoonGlobe.globe()) || null;
  const S = { on: false, state: 'off', why: '', gen: 0, ctl: null, data: null, sel: null, cur: 0, unsub: null, drawn: false, ms: {}, sets: 0, live: [], reapT: null, freed: 0, draws: 0 };

  class Why extends Error {}
  class Superseded extends Error {}
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  async function sha256(buf) { return hex(await crypto.subtle.digest('SHA-256', buf)); }
  async function gunzip(buf, signal) {
    if (typeof DecompressionStream !== 'function') throw new Why('this browser cannot unpack the file (it needs a newer browser)');
    return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  }
  /** Every check before anything is drawn (proposal §5, GPT note 4). Returns the decoded arrays, or throws Why. */
  function validate(raw) {
    if (raw.byteLength !== F.rawBytes) throw new Why('the unpacked file has the wrong length');
    const u8 = new Uint8Array(raw), dv = new DataView(raw);
    if (String.fromCharCode(...u8.subarray(0, 8)) !== 'LOLAPTS2') throw new Why('the file is not in the expected form (magic)');
    const hl = dv.getUint32(8, true); if (!(hl > 2 && hl < 4096)) throw new Why('the file header length is out of range');
    let h; try { h = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(u8.subarray(12, 12 + hl))); } catch (e) { throw new Why('the file header is not valid'); }
    for (const [k, v] of Object.entries(HDR)) if (h[k] !== v) throw new Why(`the file header field ${k} is not the expected value`);
    const g = h.comparison_grid || {}; for (const [k, v] of Object.entries(GRID)) if (g[k] !== v) throw new Why(`the comparison grid ${k} is not the expected value`);
    if (!(typeof h.t0_tt_s === 'number' && isFinite(h.t0_tt_s) && Math.abs(h.t0_tt_s - T0_TT) < 1e-3)) throw new Why('the file time origin is not the expected value');
    if (!Array.isArray(h.period_ms) || h.period_ms[0] !== PERIOD[0] || h.period_ms[1] !== PERIOD[1]) throw new Why('the file period is not the expected value');
    const n = h.points, ns = h.segments, o = 12 + hl;
    if (raw.byteLength !== o + REC * n + 4 * ns) throw new Why('the file length does not match its counts');
    const t = new Uint32Array(n), det = new Uint8Array(n), lat = new Float64Array(n), lng = new Float64Array(n), hm = new Int16Array(n), cell = new Int16Array(n);
    let tmin = Infinity, tmax = -Infinity;
    for (let i = 0; i < n; i++) {
      const b = o + REC * i; t[i] = dv.getUint32(b, true); det[i] = dv.getUint8(b + 4);
      const la = dv.getInt32(b + 5, true), lo = dv.getInt32(b + 9, true); hm[i] = dv.getInt16(b + 13, true); cell[i] = dv.getInt16(b + 15, true);
      if (det[i] < 1 || det[i] > 5) throw new Why('a detector number is out of range');
      if (la < -90e6 || la > 90e6 || lo < -180e6 || lo >= 180e6) throw new Why('a position is out of range');
      if (hm[i] < H_LO || hm[i] > H_HI) throw new Why('a height is out of range');
      if (cell[i] !== WH && (cell[i] < H_LO || cell[i] > H_HI)) throw new Why('a grid cell height is out of range');
      if (t[i] < PERIOD[0] || t[i] > PERIOD[1]) throw new Why('a time is outside the file period');
      if (i > 0 && (det[i] < det[i - 1] || (det[i] === det[i - 1] && t[i] <= t[i - 1]))) throw new Why('the returns are not in detector and time order');
      lat[i] = la / 1e6; lng[i] = lo / 1e6; tmin = Math.min(tmin, t[i]); tmax = Math.max(tmax, t[i]);
    }
    if (n && (tmin !== PERIOD[0] || tmax !== PERIOD[1])) throw new Why('the file period does not match its returns');
    const seg = new Uint32Array(ns); for (let k = 0; k < ns; k++) seg[k] = dv.getUint32(o + REC * n + 4 * k, true);
    if (ns && seg[0] !== 0) throw new Why('the first segment does not start at the first return');
    for (let k = 1; k < ns; k++) if (!(seg[k] > seg[k - 1] && seg[k] < n)) throw new Why('the segment starts are not in order');
    const segOf = new Uint32Array(n); for (let k = 0; k < ns; k++) { const e = k + 1 < ns ? seg[k + 1] : n; for (let i = seg[k]; i < e; i++) { segOf[i] = k; if (det[i] !== det[seg[k]]) throw new Why('a segment holds more than one detector'); } }
    // laser frames: returns of all detectors that share one time
    const frames = new Map(); for (let i = 0; i < n; i++) { const a = frames.get(t[i]); if (a) a.push(i); else frames.set(t[i], [i]); }
    const ftimes = [...frames.keys()].sort((a, b) => a - b); for (const ft of ftimes) frames.get(ft).sort((a, b) => det[a] - det[b]);
    return { h, n, t, det, lat, lng, hm, cell, seg, segOf, frames, ftimes };
  }
  async function load(signal) {
    const r = await fetch(F.url, { signal }); if (!r.ok) throw new Why('the file could not be loaded (HTTP ' + r.status + ')');
    const gz = await r.arrayBuffer();
    if (gz.byteLength !== F.gzBytes || await sha256(gz) !== F.gzSha) throw new Why('the file failed its integrity check');
    const raw = await gunzip(gz, signal);
    if (await sha256(raw) !== F.rawSha) throw new Why('the unpacked file failed its integrity check');
    return validate(raw);
  }

  // ---------------- drawing (own particle sets; nothing else on the globe is touched)
  function sets() {
    const D = S.data, by = new Map();
    for (let i = 0; i < D.n; i++) { const k = lutIndex(D.hm[i]); let a = by.get(k); if (!a) by.set(k, a = []); a.push([D.lat[i], D.lng[i], ALT]); }
    const px = (G() && G().renderer().getPixelRatio()) || 1, out = [], big = S.sel !== null ? 5 : 4;
    // a dark outline under every marker keeps the markers visible on the height map, whose colours are the markers' own (GPT note 4)
    out.push({ pts: Array.from({ length: D.n }, (_, i) => [D.lat[i], D.lng[i], ALT]), size: (big + 2) * px, color: '#0b0d12', order: 0 });
    if (S.sel !== null) {
      const fr = D.frames.get(S.sel), cur = fr[S.cur % fr.length];
      out.push({ pts: [[D.lat[cur], D.lng[cur], ALT]], size: 15 * px, color: '#000000', order: 1 });
      out.push({ pts: fr.map(i => [D.lat[i], D.lng[i], ALT]), size: 10 * px, color: '#ffffff', order: 2 });
    }
    for (const [k, pts] of [...by.entries()].sort((a, b) => a[0] - b[0])) out.push({ pts, size: big * px, color: '#' + LUT[k], order: 3 });
    return out;
  }
  // ---------------- drawing and the resources it owns (GPT preview review R1, R2)
  // globe.gl makes and removes particle objects on its own later tick, and on removal does not free their GPU buffers. This layer therefore
  // owns every particle object made from its own sets (each set is tagged MINE), from the moment it hands the sets over, and frees each
  // one exactly once when it has left the scene and is not part of the current drawing, however late the library removes it. Sets that
  // belong to anything else on the globe are passed through untouched.
  const MINE = '__mgpts', OWN = new Set(), REAP_MS = 50;
  const objOf = d => d.__threeObjParticles;
  const others = g => (g.particlesData() || []).filter(d => !d[MINE]);
  function learn() { for (const d of S.live) { const o = objOf(d); if (o) OWN.add(o); } }
  /** One pass: learn new objects, stack the current ones (outline, ring, halo, colours; only colours write depth), free what has left. */
  function reap() {
    S.reapT = null; learn(); const cur = new Set(S.live);
    for (const d of S.live) { const o = objOf(d); if (o) { o.renderOrder = 10 + d.order; if (o.material) o.material.depthWrite = d.order === 3; } }
    let waiting = 0;
    for (const o of OWN) {
      if (cur.has(o.__data)) continue;
      if (o.parent) { waiting++; continue; }   // removal pending: keep it, and keep looking (no give-up horizon)
      if (!o[MINE + 'Freed']) { o[MINE + 'Freed'] = true; if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); S.freed++; }
      OWN.delete(o);
    }
    if (waiting || S.live.some(d => !objOf(d))) S.reapT = setTimeout(reap, REAP_MS);
  }
  const kick = () => { if (!S.reapT) S.reapT = setTimeout(reap, 0); };
  /** Hand the layer's sets to the library. S.live is set before the library is touched, so any failure after it can be rolled back. */
  function draw() { const g = G(); if (!g) return; learn(); const s = sets(); for (const d of s) d[MINE] = true;
    S.draws++; S.live = s; S.sets = s.length; S.drawn = true;
    g.particlesData(others(g).concat(s)).particlesList('pts').particleLat(p => p[0]).particleLng(p => p[1]).particleAltitude(p => p[2])
      .particlesSize('size').particlesSizeAttenuation(false).particlesColor('color'); kick(); }
  /** Take the layer's sets back, whatever state a drawing reached (partial or failed included); other sets on the globe stay. */
  function undraw() { const g = G(); learn(); const had = S.live.length > 0 || (g && (g.particlesData() || []).some(d => d[MINE]));
    S.live = []; S.drawn = false; S.sets = 0; if (g && had) g.particlesData(others(g)); kick(); }
  /** The drawing is committed only when the library has made every current set's object and put it in the scene; checked against the
   *  attempt's token, cancellation and absolute elapsed time on every look, so preparation counts inside the bounded attempt (R1). */
  function settled(gen, ctl, t0) { return new Promise((ok, no) => { const look = () => {
      if (gen !== S.gen) return no(new Superseded());
      if (ctl.signal.aborted || performance.now() - t0 > DEADLINE_MS) return no(new Why('it took longer than ' + DEADLINE_MS / 1000 + ' seconds'));
      if (S.live.length && S.live.every(d => { const o = objOf(d); return o && o.parent; })) { reap(); return ok(); }
      setTimeout(look, 16); }; look(); }); }

  // ---------------- picking (note 2)
  const facing = i => { const g = G(); if (!g) return false; const c = g.camera().position, p = g.getCoords(S.data.lat[i], S.data.lng[i], ALT);
    const l = Math.hypot(p.x, p.y, p.z); return (p.x * (c.x - p.x) + p.y * (c.y - p.y) + p.z * (c.z - p.z)) / l > 0; };
  /** Nearest front-facing marker to (x, y) in CSS px within the threshold; ties: earlier time, then lower detector. */
  function nearest(x, y, limit) {
    const g = G(), D = S.data; if (!g || !D) return null; let best = null, bd = Infinity;
    for (let i = 0; i < D.n; i++) {
      if (!facing(i)) continue; const s = g.getScreenCoords(D.lat[i], D.lng[i], ALT); if (!s) continue;
      const dd = Math.hypot(s.x - x, s.y - y); if (dd > limit) continue;
      if (dd < bd - 1e-9 || (Math.abs(dd - bd) <= 1e-9 && (D.t[i] < D.t[best] || (D.t[i] === D.t[best] && D.det[i] < D.det[best])))) { best = i; bd = dd; }
    }
    return best === null ? null : { i: best, px: bd };
  }
  function select(i, why) { const D = S.data; S.sel = D.t[i]; S.cur = D.frames.get(S.sel).indexOf(i); draw(); paint(); say(why); }

  // ---------------- readout
  const p2 = n => String(n).padStart(2, '0');
  const hms = tms => { const d = new Date(T0_MS + tms); return `${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}:${p2(d.getUTCSeconds())}`; };
  const deg2 = (v, a, b) => Math.abs(v).toFixed(2) + '°' + (v >= 0 ? a : b);
  const fmtM = v => (v < 0 ? '−' : v > 0 ? '+' : '') + Math.abs(v).toLocaleString('en-GB') + ' m';
  const plain = v => (v < 0 ? '−' : '') + Math.abs(v).toLocaleString('en-GB') + ' m';
  function line(i, current) {
    const D = S.data, h = D.hm[i], c = D.cell[i];
    const cmp = c === WH ? 'grid cell withheld (no comparison)' : `V3.1 grid cell ${plain(c)}, difference ${fmtM(h - c)}`;
    return `<li${current ? ' class="cur" aria-current="true"' : ''}>${current ? '▸ ' : ''}Detector ${D.det[i]}: ${deg2(D.lat[i], 'N', 'S')} ${deg2(D.lng[i], 'E', 'W')}, height ${plain(h)}; ${cmp}</li>`;
  }
  function say(prefix) {
    if (S.state !== 'shown') return;
    const D = S.data;
    if (S.sel === null) { read.innerHTML = `<b>Laser returns, 4 August 2013</b> — ${prefix || 'select a marker, or use Next frame.'}`; return; }
    const fr = D.frames.get(S.sel), k = D.ftimes.indexOf(S.sel);
    read.innerHTML = (prefix ? `<span class="dim">${prefix}</span> ` : '') + `<b>Laser frame at ${hms(S.sel)} UTC</b> (frame ${k + 1} of ${D.ftimes.length} shown) — ${fr.length} of 5 detector returns passed our checks. `
      + `<span class="dim">The returns of one frame lie within about 75 m of each other and are not separated on screen; the outlined one is marked ▸.</span>`
      + `<ul>${fr.map((i, j) => line(i, j === S.cur % fr.length)).join('')}</ul>`
      + `<span class="dim">Differences: consistency between two LOLA products, not accuracy. Heights in whole metres above or below a 1,737.4 km sphere.</span>`;
  }

  // ---------------- state
  function paint() {
    btn.setAttribute('aria-pressed', String(S.on));
    btn.textContent = S.state === 'loading' ? 'Loading laser returns… (press to cancel)' : S.on ? 'Hide the laser returns' : 'Show one pass of laser returns (LOLA, 4 Aug 2013)';
    for (const id of ['mg-pts-prev', 'mg-pts-next', 'mg-pts-ret', 'mg-pts-centre', 'mg-pts-turn']) { const b = $(id); if (b) b.hidden = S.state !== 'shown'; }
    const r = $('mg-pts-ret'); if (r) r.disabled = S.sel === null || S.data.frames.get(S.sel).length < 2;
    leg.hidden = S.state !== 'shown';
    read.hidden = S.state === 'off';
    if (S.state === 'loading') read.textContent = 'loading laser returns…';
    if (S.state === 'failed') { read.innerHTML = '<b>Laser returns unavailable</b> — <span id="mg-pts-why"></span>. Everything else works as before.'; $('mg-pts-why').textContent = S.why; }
    both();
  }
  function both() { if (!note) return; const lro = window.MoonGlobe && window.MoonGlobe.lro ? window.MoonGlobe.lro().on : false; const h = !(S.state === 'shown' && lro); if (note.hidden !== h) note.hidden = h; }
  function clickHandler(lat, lng, info) {
    if (S.state !== 'shown' || !info) return false;
    const hit = nearest(info.x, info.y, info.touch ? PICK_TOUCH_PX : PICK_PX);
    if (!hit) { say('No laser return within reach of that point.'); return false; }
    select(hit.i); return true;
  }
  function subscribe() { if (S.unsub) return; const m = MG(); if (m && m.onClick) S.unsub = m.onClick(clickHandler, { priority: 10, anyPoint: true }); }
  function unsubscribe() { if (S.unsub) { const u = S.unsub; S.unsub = null; u(); } }
  async function open() {
    const gen = ++S.gen, ctl = new AbortController(), t0 = performance.now(); S.ctl = ctl; S.on = true; S.state = 'loading'; S.why = ''; paint();
    let timer; const deadline = new Promise((_, rej) => { timer = setTimeout(() => { ctl.abort(); rej(new Why('it took longer than ' + DEADLINE_MS / 1000 + ' seconds')); }, DEADLINE_MS); });
    deadline.catch(() => {});
    try {
      const data = S.data || await Promise.race([load(ctl.signal), deadline]);
      // a synchronous stage can delay the timer: check the token, cancellation and the elapsed time before publishing (note 3)
      if (gen !== S.gen || ctl.signal.aborted) return;
      if (performance.now() - t0 > DEADLINE_MS) throw new Why('it took longer than ' + DEADLINE_MS / 1000 + ' seconds');
      if (!G()) throw new Why('the globe is not running');
      S.ms.load = Math.round(performance.now() - t0);
      S.data = data; S.sel = null; S.cur = 0;
      const a = performance.now(); draw(); await Promise.race([settled(gen, ctl, t0), deadline]); S.ms.apply = Math.round(performance.now() - a);
      // commitment: the drawing exists; the token, cancellation and elapsed time are checked again after all preparation (R1)
      if (gen !== S.gen) { undraw(); return; }
      if (ctl.signal.aborted || performance.now() - t0 > DEADLINE_MS) throw new Why('it took longer than ' + DEADLINE_MS / 1000 + ' seconds');
      S.state = 'shown'; subscribe(); paint(); say();
    } catch (e) {
      if (gen !== S.gen) return;   // superseded or closed: close() or the newer attempt has already taken the sets back
      undraw(); unsubscribe(); S.state = 'failed'; S.why = e instanceof Why ? e.message : 'the file could not be loaded'; paint();
    } finally { clearTimeout(timer); if (S.ctl === ctl) S.ctl = null; }
  }
  function close() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } unsubscribe(); undraw(); S.on = false; S.state = 'off'; S.sel = null; S.cur = 0; read.innerHTML = ''; paint(); }
  btn.addEventListener('click', () => { if (btn.disabled) return; if (S.on) close(); else open(); });
  const step = d => { const D = S.data; if (S.state !== 'shown') return; let k = S.sel === null ? (d > 0 ? -1 : D.ftimes.length) : D.ftimes.indexOf(S.sel);
    k = Math.max(0, Math.min(D.ftimes.length - 1, k + d)); S.sel = D.ftimes[k]; S.cur = 0; const i = D.frames.get(S.sel)[0];
    const m = window.MoonGlobe; if (m && m.point) m.point(D.lat[i], D.lng[i]); draw(); say(); paint(); };
  const on = (id, f) => { const b = $(id); if (b) b.addEventListener('click', f); };
  on('mg-pts-prev', () => step(-1)); on('mg-pts-next', () => step(1));
  on('mg-pts-ret', () => { if (S.state !== 'shown' || S.sel === null) return; S.cur = (S.cur + 1) % S.data.frames.get(S.sel).length; draw(); say(); });
  on('mg-pts-centre', () => { if (S.state !== 'shown') return; const g = G(), el = $('mg-globe'); if (!g) return;
    const w = el.clientWidth / 2, hh = el.clientHeight / 2, hit = nearest(w, hh, CENTRE_PX);
    if (!hit) { S.sel = null; draw(); say('No laser return within ' + CENTRE_PX + ' px of the centre of the view.'); paint(); return; }
    const v = g.pointOfView(), i = hit.i, R = 1737.4, a = v.lat * Math.PI / 180, b = S.data.lat[i] * Math.PI / 180, dl = (S.data.lng[i] - v.lng) * Math.PI / 180;
    const km = 2 * R * Math.asin(Math.sqrt(Math.sin((b - a) / 2) ** 2 + Math.cos(a) * Math.cos(b) * Math.sin(dl / 2) ** 2));
    select(i, `Nearest return to the centre of the view, ${km < 10 ? km.toFixed(1) : Math.round(km)} km from it.`); paint(); });
  on('mg-pts-turn', () => { if (S.state !== 'shown') return; const D = S.data, k = Math.floor(D.ftimes.length / 2), i = D.frames.get(D.ftimes[k])[0]; const m = window.MoonGlobe; if (m && m.point) m.point(D.lat[i], D.lng[i]); });
  const lb = $('mg-lro'); if (lb && 'MutationObserver' in window) new MutationObserver(both).observe(lb, { attributes: true, attributeFilter: ['aria-pressed'] });
  // the control waits for the globe; if the globe fails, the row says so and offers nothing that could be left half open
  btn.disabled = true; const why0 = $('mg-pts-wait');
  const poll = setInterval(() => { const m = MG();
    if (m && m.ready()) { clearInterval(poll); btn.disabled = false; if (why0) why0.hidden = true; return; }
    const ctl = $('mg-ctl'); if (ctl && ctl.hidden) { clearInterval(poll); row.hidden = true; if (why0) why0.hidden = true; } }, 200);
  paint();
  window.MoonPts = { state: () => ({ on: S.on, state: S.state, why: S.why, sel: S.sel, cur: S.cur, drawn: S.drawn, sets: S.sets, owned: OWN.size, freed: S.freed, draws: S.draws, subscribed: !!S.unsub, cached: !!S.data, ms: { ...S.ms } }),
    data: () => S.data, nearest, facing, lutIndex, LUT, F,   // test aids
    off: () => { if (S.on) close(); } };   // the released Hide action, for the Moon viewer's scene key
})();
