/* Mother Earth — Precipitation, one dated satellite estimate (ME-002, precip-dated-preview). First checkpoint of an automatically updating layer; this
 * file has no updating, no hub route and no NASA request. NASA GPM IMERG Early V07C, slot 21 Dec 2026 23:30 to 22 Dec 00:00 UTC, built by
 * phase1/precip/build_precip_frame.py from a private source file. Pattern: glotec.js.
 * - Off on load; nothing is requested until it is switched on. Manifest and frame are checked against pinned SHA-256, contract, every cell and the
 *   manifest's own counts. Any failure: "unavailable", nothing drawn, no value shown, never a 0.
 * - Two separate facts per cell: the ESTIMATE (zero | above zero but below 0.03 mm/h | a rate) and the COVERAGE (complete | partly sampled, %).
 *   A cell under the 75 % cutoff has neither: "no usable estimate". Zero is never called dry.
 * - The painted cell and the inspector read the same decoded arrays by the same rule (cellAt). A cell is 2 x 2 texels, so states carry a pattern:
 *   no estimate = grey check; partly sampled = one white texel over whatever the estimate shows; zero = clear. No interpolation. */
(() => {
  const ME = window.ME = window.ME || {};
  const esc = ME.esc || (s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  const P = {
    MANIFEST: 'assets/precip/imerg-early-20261221T2330Z.json', MANIFEST_SHA256: 'e5cffada84366a61312e2d4cd6bdc0d79e822908028cb51de722df5cacf16362', BASE: 'assets/precip/', ASSET: 'imerg-early-20261221T2330Z.bin',
    START: '2026-12-21T23:30:00Z', END: '2026-12-22T00:00:00Z',
    UTC: '21 Dec 2026, 23:30–24:00 UTC', SAST: '22 Dec 2026, 01:30–02:00 SAST', RETRIEVED: '23 Dec 2026, 10:25 UTC (12:25 SAST)',
    ROWS: 360, COLS: 720, STEP: 0.5, UNIT: 0.004, TRACE_CODE: 8,   // code 8 = 0.032 is the first stored rate at or above 0.03 mm/h
    // mm/h, lower bound inclusive; the last class is "above scale". Dark to bright, one direction of lightness (plasma samples).
    EDGES: [0.03, 0.1, 0.5, 1, 2, 5, 10, 20], COL: ['#5b2fb0', '#8a23b5', '#b83289', '#d8576b', '#ed7953', '#fb9f3a', '#fdca26', '#f7fbb0'], TRACE: '#a9b4c2',
    ALPHA: 215, TRACE_ALPHA: 130, TX: 2, DEADLINE_MS: 30000, MAX_MANIFEST: 4096, MAX_ASSET: 777600, CEILING: 800000, ALT: 0.0005,
  };
  const N = P.ROWS * P.COLS, LEN = N * 3;
  const st = { on: false, status: 'off', why: null, gen: 0, man: null, code: null, state: null, mesh: null, ctl: null, requests: [], aborted: 0, timings: {}, bytes: {} };
  const $ = id => document.getElementById(id);
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');

  // ---------- picking: a point on a cell edge belongs to the cell north/east of it, except 90 deg (top row); +180 is column 0
  function cellAt(lat, lng) {
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90) return null;
    const row = Math.min(P.ROWS - 1, Math.floor((lat + 90) / P.STEP)), col = Math.floor((((lng + 180) % 360) + 360) % 360 / P.STEP) % P.COLS;
    return { row, col, i: row * P.COLS + col };
  }
  const boundsOf = c => ({ s: -90 + P.STEP * c.row, n: -90 + P.STEP * (c.row + 1), w: -180 + P.STEP * c.col, e: -180 + P.STEP * (c.col + 1) });
  // class from the stored whole-number code, so no floating-point edge: edges in code units, first code at or above each edge
  const CODE_EDGE = P.EDGES.map(e => Math.ceil(Math.round(e * 1e6) / Math.round(P.UNIT * 1e6)));
  const classOf = code => { for (let k = CODE_EDGE.length - 1; k >= 0; k--) if (code >= CODE_EDGE[k]) return k; return -1; };
  // the two facts of a cell
  function factsAt(i) {
    const s = st.state[i], c = st.code[i];
    if (s === 0) return { estimate: 'none', coverage: 'insufficient', share: null, code: null };
    return { estimate: c === 0 ? 'zero' : c < P.TRACE_CODE ? 'trace' : 'rate', coverage: s === 100 ? 'complete' : 'partial', share: s, code: c };
  }

  // ---------- validation
  const isObj = x => x !== null && typeof x === 'object' && !Array.isArray(x);
  function checkManifest(m) {
    if (!isObj(m) || m.schema !== 'me-precip-frame-1') return 'not a precipitation frame manifest';
    const t = m.slot, g = m.grid, L = m.layout, a = m.asset, s = m.source;
    if (!isObj(t) || t.start !== P.START || t.end !== P.END) return 'the manifest is not for the pinned half hour';
    if (!isObj(s) || s.file_version !== 'V07C' || s.header_product_version !== '07B') return 'unexpected source version';
    if (!isObj(g) || g.rows !== P.ROWS || g.cols !== P.COLS || g.step !== P.STEP || g.south !== -90 || g.west !== -180 || g.cutoff !== 0.75) return 'unexpected grid';
    if (!isObj(L) || !isObj(L.rate) || L.rate.dtype !== 'uint16' || L.rate.endian !== 'little' || L.rate.offset !== 0 || L.rate.unit_mm_h !== P.UNIT) return 'unexpected rate layout';
    if (!isObj(L.state) || L.state.dtype !== 'uint8' || L.state.offset !== 2 * N || L.decoded_bytes !== LEN || !(LEN <= P.CEILING)) return 'unexpected state layout';
    if (!isObj(a) || a.file !== P.ASSET || a.bytes !== LEN || !/^[0-9a-f]{64}$/.test(a.sha256 || '')) return 'unexpected asset record';
    if (!isObj(m.stats)) return 'summary missing';
    return null;
  }
  function decode(buf, m) {
    if (buf.byteLength !== LEN) return { why: `the frame is ${buf.byteLength} B, not ${LEN} B` };
    const dv = new DataView(buf), code = new Uint16Array(N), state = new Uint8Array(buf.slice(2 * N)), n = { no_estimate: 0, zero: 0, trace: 0, rate: 0, partly_sampled: 0, max_code: 0 };
    for (let i = 0; i < N; i++) {
      const c = code[i] = dv.getUint16(2 * i, true), s = state[i];
      if (s !== 0 && (s < 75 || s > 100)) return { why: `a coverage value of ${s} is outside the contract` };
      if (s === 0) { if (c !== 0) return { why: 'a cell with no usable estimate carries a rate' }; n.no_estimate++; continue; }
      if (c === 0) n.zero++; else if (c < P.TRACE_CODE) n.trace++; else n.rate++;
      if (s < 100) n.partly_sampled++;
      if (c > n.max_code) n.max_code = c;
    }
    if (n.no_estimate === N) return { why: 'the frame holds no usable estimate' };
    for (const k in n) if (m.stats[k] !== n[k]) return { why: `the frame disagrees with its manifest (${k})` };
    return { code, state };
  }
  async function readLimited(r, max, name) {   // hard byte limit: refused by Content-Length, and stopped as soon as the body overruns
    const cl = r.headers.get('content-length'), enc = r.headers.get('content-encoding');
    if (cl !== null && !enc && +cl > max) throw new Error(`${name} is larger than expected (${cl} B; limit ${max} B)`);
    if (!r.body || !r.body.getReader) { const b = await r.arrayBuffer(); if (b.byteLength > max) throw new Error(`${name} is larger than expected (${b.byteLength} B; limit ${max} B)`); return b; }
    const rd = r.body.getReader(), out = new Uint8Array(max); let n = 0;
    for (;;) {
      const { done, value } = await rd.read(); if (done) break;
      if (n + value.byteLength > max) { try { await rd.cancel(); } catch (_) { } throw new Error(`${name} is larger than expected (more than ${max} B)`); }
      out.set(value, n); n += value.byteLength;
    }
    return n === max ? out.buffer : out.buffer.slice(0, n);
  }
  async function getChecked(url, sha, gen, max, signal) {
    st.requests.push(url); const name = url.split('/').pop();
    const r = await fetch(url, { cache: 'no-cache', signal }); if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const buf = await readLimited(r, max, name); if (gen !== st.gen) return null;
    if (!(window.crypto && crypto.subtle)) throw new Error('this browser cannot check the file\'s fingerprint');
    if (hex(await crypto.subtle.digest('SHA-256', buf)) !== sha) throw new Error(`${name} is not the pinned version`);
    if (gen !== st.gen) return null;
    st.bytes[name] = buf.byteLength; return buf;
  }
  async function load(gen) {
    const t0 = performance.now(), ctl = new AbortController(); st.ctl = ctl; let timedOut = false;
    const timer = setTimeout(() => { timedOut = true; ctl.abort(); }, P.DEADLINE_MS);
    try {
      const mb = await getChecked(P.MANIFEST, P.MANIFEST_SHA256, gen, P.MAX_MANIFEST, ctl.signal); if (!mb) return 'superseded';
      let m; try { m = JSON.parse(new TextDecoder().decode(mb)); } catch (_) { return 'the manifest is not readable'; }
      const bad = checkManifest(m); if (bad) return bad;
      const ab = await getChecked(P.BASE + m.asset.file, m.asset.sha256, gen, P.MAX_ASSET, ctl.signal); if (!ab) return 'superseded';
      const t1 = performance.now(), d = decode(ab, m); if (d.why) return d.why;
      st.man = m; st.code = d.code; st.state = d.state;
      st.timings.fetchAndCheckMs = +(t1 - t0).toFixed(1); st.timings.decodeMs = +(performance.now() - t1).toFixed(2);
      return null;
    } catch (e) {
      if (timedOut) return `the picture did not arrive within ${P.DEADLINE_MS / 1000} s`;
      if (gen !== st.gen) return 'superseded';
      throw e;
    } finally { clearTimeout(timer); if (st.ctl === ctl) st.ctl = null; }
  }
  const ready = () => st.status === 'ready' && !!st.code;

  // ---------- painting (canvas row 0 is the northernmost)
  function harvest() {
    const g = ME.globe && ME.globe(); if (!g || typeof g.scene !== 'function' || typeof g.globeMaterial !== 'function') return null;
    const gm = g.globeMaterial(); let gmesh = null, Mat = null, Tex = null;
    g.scene().traverse(o => { if (!o.isMesh) return; const m = Array.isArray(o.material) ? o.material[0] : o.material; if (m === gm) gmesh = o; if (m) { Mat = Mat || m.constructor; if (m.map) Tex = Tex || m.map.constructor; } });
    if (gm && gm.map) Tex = Tex || gm.map.constructor;
    if (!gmesh || !gmesh.geometry || !/Sphere/i.test(gmesh.geometry.type || '') || !Mat || !Tex || !gmesh.parent) return null;
    return { g, gmesh, Sphere: gmesh.geometry.constructor, Mesh: gmesh.constructor, Mat, Tex };
  }
  const rgba = (h, a) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16), a];
  const CLR = [0, 0, 0, 0], RATE = P.COL.map(c => rgba(c, P.ALPHA)), TRACE = rgba(P.TRACE, P.TRACE_ALPHA), MISS = [rgba('#9aa3ad', 225), rgba('#2b3038', 225)], PART = rgba('#ffffff', 255);
  function texels(i) {   // the cell's four texels: north-west, north-east, south-west, south-east
    const s = st.state[i], c = st.code[i];
    if (s === 0) return [MISS[0], MISS[1], MISS[1], MISS[0]];
    const f = c === 0 ? CLR : c < P.TRACE_CODE ? TRACE : RATE[classOf(c)];
    return [s < 100 ? PART : f, f, f, f];
  }
  function paintCanvas() {
    const cv = document.createElement('canvas'), W = cv.width = P.COLS * P.TX, H = cv.height = P.ROWS * P.TX, ctx = cv.getContext('2d'), img = ctx.createImageData(W, H), D = img.data;
    const put = (x, y, c) => { const o = (y * W + x) * 4; D[o] = c[0]; D[o + 1] = c[1]; D[o + 2] = c[2]; D[o + 3] = c[3]; };
    for (let row = 0; row < P.ROWS; row++) for (let col = 0; col < P.COLS; col++) {
      const i = row * P.COLS + col; if (st.code[i] === 0 && st.state[i] === 100) continue;   // a complete zero stays clear
      const t = texels(i), x = 2 * col, y = 2 * (P.ROWS - 1 - row);
      put(x, y, t[0]); put(x + 1, y, t[1]); put(x, y + 1, t[2]); put(x + 1, y + 1, t[3]);
    }
    ctx.putImageData(img, 0, 0); return cv;
  }
  function build() {
    const h = harvest(); if (!h) return false;
    const t0 = performance.now(), p = h.gmesh.geometry.parameters || {}, R = h.g.getGlobeRadius() * (1 + P.ALT), NEAREST = 1003, or = (a, b) => a != null ? a : b;
    const tex = new h.Tex(paintCanvas()); if ('colorSpace' in tex) tex.colorSpace = 'srgb';
    tex.magFilter = NEAREST; tex.minFilter = NEAREST; tex.generateMipmaps = false; tex.needsUpdate = true;
    const geo = new h.Sphere(R, 144, 72, or(p.phiStart, 0), or(p.phiLength, Math.PI * 2), or(p.thetaStart, 0), or(p.thetaLength, Math.PI));
    const mesh = new h.Mesh(geo, new h.Mat({ map: tex, transparent: true, depthWrite: false }));
    mesh.rotation.set(h.gmesh.rotation.x, h.gmesh.rotation.y, h.gmesh.rotation.z);
    mesh.raycast = () => { };      // never a pick target: taps still go to the globe
    mesh.renderOrder = -1.5;       // above Ocean heat and GloTEC (−2), beneath the day/night shading (−1)
    mesh.__precip = true; h.gmesh.parent.add(mesh); st.mesh = mesh;
    st.timings.paintMs = +(performance.now() - t0).toFixed(2); return true;
  }
  function destroy() {
    const m = st.mesh; st.mesh = null; if (!m) return;
    if (m.parent) m.parent.remove(m); m.geometry.dispose(); if (m.material.map) m.material.map.dispose(); m.material.dispose();
  }

  // ---------- on / off
  const drop = () => { st.code = st.state = st.man = null; destroy(); };
  async function setOn(on) {
    if (on === st.on) return;
    st.gen++; const gen = st.gen;
    if (st.ctl) { st.aborted++; st.ctl.abort(); st.ctl = null; }
    if (!on) { st.on = false; st.status = 'off'; st.why = null; drop(); return paint(); }
    st.on = true; st.why = null; st.status = 'loading'; paint();
    if (!ME.globe || !ME.globe()) return fail('the 3-D globe is not available in this browser');
    let why; try { why = await load(gen); } catch (e) { why = String((e && e.message) || e); }
    if (why === 'superseded' || gen !== st.gen || !st.on) return;
    if (why) return fail(why);
    for (let i = 0; i < 50 && !st.mesh; i++) { if (build()) break; await new Promise(r => setTimeout(r, 100)); if (gen !== st.gen) return; }
    if (!st.mesh) return fail('this browser did not expose what the overlay needs');
    st.status = 'ready'; paint();
  }
  function fail(why) { st.on = false; st.status = 'unavailable'; st.why = why; drop(); paint(); }

  // ---------- words
  const LABEL = 'Precipitation (satellite estimate)', WHEN = `${P.UTC} (${P.SAST})`;
  const deg = (a, ns) => `${Math.abs(a)}°${a === 0 || Math.abs(a) === 180 ? '' : a < 0 ? (ns ? 'S' : 'W') : (ns ? 'N' : 'E')}`;
  const rateText = c => { const v = c * P.UNIT; return c === 1 ? 'more than 0 and under 0.006 mm/h' : `about ${v < 1 ? v.toFixed(3) : v.toFixed(2)} mm/h`; };
  const estimateText = f => f.estimate === 'none' ? 'No usable estimate here' : f.estimate === 'zero' ? 'Zero estimated by this product — this does not prove it was dry'
    : f.estimate === 'trace' ? `Above zero, but below the 0.03 mm/h display threshold: ${rateText(f.code)}` : rateText(f.code) + (classOf(f.code) === P.EDGES.length - 1 ? ' — above the colour scale' : '');
  const coverText = f => f.coverage === 'insufficient' ? 'Not enough: usable source values cover less than 75% of this cell, so no rate is given' : f.coverage === 'complete' ? 'Complete: the whole cell has source values'
    : `Partly sampled: source values cover about ${f.share}% of the cell, and the estimate describes that part only`;
  function rowsAt(lat, lng) {
    if (!st.on || !ready()) return null;
    const c = cellAt(lat, lng); if (!c) return null;
    const b = boundsOf(c), f = factsAt(c.i);
    return [
      [LABEL + ' here', `<span class="q">one past half-hour slot · ${esc(WHEN)} · not live</span>`],
      ['Estimated precipitation rate', esc(estimateText(f))],
      ['Coverage of this cell', esc(coverText(f)) + ' <span class="q">— completeness, not accuracy</span>'],
      ['Precipitation cell', esc(`${deg(b.s, 1)}–${deg(b.n, 1)}, ${deg(b.w, 0)}–${deg(b.e, 0)}`) + ' <span class="q">— 0.5°, up to about 56 km across; not a reading for your street</span>'],
      ['Precipitation slot', esc(P.UTC) + '<br>' + esc(P.SAST)],
      ['Precipitation file retrieved', esc(P.RETRIEVED)],
      ['Precipitation method', 'NASA\'s IMERG Early Run combines passive-microwave and infrared satellite estimates and carries earlier passes forward in time, so a value does not mean a satellite saw this place in this half hour. The value is a snapshot rate, not a half-hour total. Snow and ice count as their water equivalent. Mother Earth averages NASA\'s 0.1° cells over 0.5° by area, which lowers local peaks; rates are stored in steps of 0.004 mm/h. The 75% coverage cutoff and the 0.03 mm/h threshold are ours, not NASA\'s. Estimates are weaker over snow, ice and the poles, and uncertain in extremes.', 'more'],
      ['Precipitation source', `NASA GPM IMERG Early Run V07 (Huffman, Stocker, Bolvin, Nelkin and Tan), archived at GES DISC. File version V07C (its header says 07B). Averaged by Mother Earth; not endorsed by NASA. <a href="https://doi.org/${esc(st.man.doi)}" target="_blank" rel="noopener">NASA dataset page</a> · <a class="more" href="sources.html#precipitation">details</a>`],
    ];
  }
  const bandText = k => k < P.EDGES.length - 1 ? `${P.EDGES[k]}–${P.EDGES[k + 1]}` : `${P.EDGES[k]} or more (above scale)`;
  const CHECK = 'repeating-conic-gradient(#9aa3ad 0 25%,#2b3038 0 50%) 0 0/8px 8px', PARTBG = 'linear-gradient(#fff,#fff) 0 0/50% 50% no-repeat #b83289';
  function keyHtml() {
    const sw = b => `<span class="soilsw" style="background:${b};border-color:rgba(255,255,255,.45)"></span>`;
    return `<div class="soilcap">Estimated precipitation rate, mm/h · ${esc(P.UTC)} · not live</div><ul class="soilkey">` + P.COL.map((c, k) => `<li>${sw(c)}${esc(bandText(k))}</li>`).join('')
      + `<li>${sw(P.TRACE)}above zero, below 0.03</li><li>${sw('transparent')}no colour: zero estimated (not proof of dry)</li><li>${sw(CHECK)}grey check: no usable estimate</li><li>${sw(PARTBG)}white corner: partly sampled</li></ul>`;
  }
  function legendHtml() {
    const sw = (c, t, dark) => `<span style="display:inline-block;min-width:1.9em;padding:0 2px;text-align:center;font-size:10px;line-height:14px;background:${c};color:${dark ? '#111' : '#fff'}">${t}</span>`;
    return `<b>${LABEL}</b> · ${esc(P.UTC)} · past, not live<br><span style="white-space:nowrap">${sw(P.TRACE, '&gt;0', 1) + P.COL.map((c, k) => sw(c, k < P.EDGES.length - 1 ? P.EDGES[k] : '20+', k > 3)).join('')} mm/h</span><br>`
      + '<span>No colour = zero estimated · grey check = no estimate · <a href="#card-precip">key and details</a></span>';
  }
  // Overlap (GPT preview review): every layer that tints whole areas of the globe changes these colours, so the scale can't be read by eye. Said beside the
  // legend, and beside the closed Key on a phone. Fed by the page's own list of drawn layers; it changes no switch, and readouts are unaffected.
  const FILLED = { forest: 'Forest disturbance', daynight: 'Day/night', oceanheat: 'Ocean heat', glotec: 'Ionosphere TEC', nightlights: 'Night lights', aircraft: 'Aircraft counts', wind: 'Wind', dustrgb: 'Dust RGB', soil: 'Organic-soil emissions' };
  function overlap(drawn) {
    const mix = st.on && ready() && st.mesh ? drawn.filter(k => FILLED[k]).map(k => FILLED[k]) : [], names = mix.length > 1 ? mix.slice(0, -1).join(', ') + ' and ' + mix[mix.length - 1] : mix[0];
    const put = (id, t) => { const e = $(id); if (!e) return; e.hidden = !t; if (e.textContent !== t) e.textContent = t; };
    put('pr-mix', mix.length ? `⚠ Colours are mixed with ${names}, so they can't be read against this scale. Tap a cell for its number, or switch the other filled layer${mix.length > 1 ? 's' : ''} off.` : '');
    put('ps-precip', mix.length ? '⚠ Precipitation colours are mixed: tap for numbers' : '');
  }
  const OFF_TEXT = 'Off. Switch on to load one past half hour (about 780 KB).';
  function paint() {
    const show = st.on && ready() && !!st.mesh, t = $('tgl-precip'), s = $('s-precip'), o = $('o-precip'), k = $('precip-key'), lg = $('pr-legend');
    if (t) t.setAttribute('aria-checked', String(st.on));
    if (s) s.textContent = st.status === 'loading' ? 'loading' : show ? 'on' : st.status === 'unavailable' ? 'unavailable' : 'off';
    if (o) o.textContent = st.status === 'loading' ? 'Loading one past half hour…' : show ? `Showing ${WHEN}. Past, not live. Tap the globe for a cell's estimate. Day/night shading, if on, shows now, not this slot.`
      : st.status === 'unavailable' ? `Unavailable — ${st.why || 'the picture could not be read'}. Nothing is drawn.` : OFF_TEXT;
    if (k) { k.hidden = !show; k.innerHTML = show ? keyHtml() : ''; }
    if (lg) { lg.hidden = !show; lg.innerHTML = show ? legendHtml() : ''; }
    if (typeof ME.paintKeyExternal === 'function') ME.paintKeyExternal();
    if (typeof ME.refreshInspectorTapRows === 'function') ME.refreshInspectorTapRows();
  }
  function wire() { const t = $('tgl-precip'); if (!t) return; t.addEventListener('click', () => setOn(!st.on)); paint(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();

  ME.precip = {
    on: () => st.on && ready() && !!st.mesh, setOn, rowsAt, overlap,
    test: { P, FILLED, LEN, CODE_EDGE, cellAt, boundsOf, classOf, checkManifest, decode, readLimited, estimateText, coverText,
      factsAt: (lat, lng) => { const c = cellAt(lat, lng); return c && ready() ? { ...c, ...factsAt(c.i) } : null; },
      state: () => ({ on: st.on, status: st.status, why: st.why, mesh: !!st.mesh, held: !!st.code, requests: [...st.requests], aborted: st.aborted, timings: { ...st.timings }, bytes: { ...st.bytes } }) },
  };
})();
