/* Mother Earth — Ionosphere TEC (GloTEC), one dated model frame (glotec-preview; Chunk B of docs/concepts/GLOTEC-CHUNK-A-ASSESSMENT.md rev 2).
 * NOAA SWPC GloTEC, 15 Dec 2026 12:05 UTC: estimated vertical total electron content (TECU) and NOAA's observation-support flag,
 * from one pinned frame built by phase1/glotec/build_glotec_frame.py from a private source file.
 * - MODELLED — informed by observations. Never "observed", never live; the frame time is on every surface.
 * - Off on load. Nothing is requested until the layer is switched on.
 * - Integrity: the manifest's bytes are checked against the pinned SHA-256, then its contract (frame, grid, layout); the asset's bytes
 *   against the manifest's SHA-256 and length; then every decoded value (support 0–5) and the manifest's own summary. Any failure:
 *   "unavailable", nothing drawn, no value shown, never a 0.
 * - Values are NOAA grid-point values. The coloured rectangles are Mother Earth's midpoint display bins (lat ±1.25°, lng ±2.5°), not NOAA
 *   cells and not area averages. Picking rule (assessment §6.2): row floor((lat + 90) / 2.5) clamped to 0–71; column
 *   floor(((lng + 180) mod 360) / 5); a point on a bin edge belongs to the bin north/east of it, except at 90° (top row) and ±180° (column 0).
 * - Painted as a texture on a shell just above the globe (the Ocean Heat pattern): never a pick target, so taps still go to the globe;
 *   the tap's own lat/lng is read here for the inspector (index.html fillInspector).
 */
(() => {
  const ME = window.ME = window.ME || {};
  const esc = ME.esc || (s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  const G = {
    MANIFEST: 'assets/glotec/glotec-20261215T1205Z.json',
    MANIFEST_SHA256: '4dd396dfe73d55d0ce37a6a5e25315912ba033a043070d154afb3e9910073770',
    BASE: 'assets/glotec/',
    FRAME: '2026-12-15T12:05:00Z', FRAME_VALUE: 1797336300,
    FRAME_TEXT: '15 Dec 2026, 12:05 UTC (14:05 SAST)',
    RETRIEVED_TEXT: '16 Dec 2026, 04:03 UTC (06:03 SAST)',
    ROWS: 72, COLS: 72, LAT0: -88.75, DLAT: 2.5, LON0: -177.5, DLON: 5,
    // TEC: fixed classes in TECU, lower bound inclusive; the last is the above-scale class. A finite 0 falls in the first class.
    // Sequential, non-alarm (viridis samples); above-scale is white. Chosen for this dated frame (range 1.78–56.59 TECU), not a universal range.
    TEC_EDGES: [0, 10, 20, 30, 40, 50, 60, 70],
    TEC_COL: ['#440154', '#443983', '#31688e', '#21918c', '#35b779', '#90d743', '#fde725', '#ffffff'],
    // Observation support: NOAA's integers 0–5. 0 a neutral grey; 1–5 one blue ramp. No good/bad words of our own.
    SUP_COL: ['#59616d', '#c6dbef', '#9ecae1', '#6baed6', '#3182bd', '#08519c'],
    ALPHA: 205,
    // RC (bounded loading): one deadline for the whole switch-on load; byte limits per file, checked against Content-Length and
    // while streaming; switching off aborts the requests. Engineering choices for this preview, not source facts.
    DEADLINE_MS: 15000, MAX_MANIFEST: 8192, MAX_ASSET: 15552,
    ALT: 0.0004,
  };
  const N = G.ROWS * G.COLS, TEC_BYTES = N * 2, LEN = N * 3;
  const st = { on: false, view: 'tec', status: 'off', why: null, gen: 0, man: null, tec: null, sup: null, mesh: null, requests: [], aborted: 0, ctl: null, timings: {}, bytes: {} };
  const $ = id => document.getElementById(id);
  const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');

  // ---------- picking (pure; shared by painting, tapping and tests)
  const wrap360 = x => ((x % 360) + 360) % 360;
  function binAt(lat, lng) {
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90) return null;
    const row = Math.min(G.ROWS - 1, Math.max(0, Math.floor((lat + 90) / G.DLAT)));
    const col = Math.floor(wrap360(lng + 180) / G.DLON) % G.COLS;
    return { row, col, i: row * G.COLS + col };
  }
  const pointOf = b => ({ lat: G.LAT0 + G.DLAT * b.row, lng: G.LON0 + G.DLON * b.col });
  const boundsOf = b => ({ s: -90 + G.DLAT * b.row, n: -90 + G.DLAT * (b.row + 1), w: -180 + G.DLON * b.col, e: -180 + G.DLON * (b.col + 1) });
  const tecClass = v => { if (!(v >= 0)) return -1; for (let k = G.TEC_EDGES.length - 1; k >= 0; k--) if (v >= G.TEC_EDGES[k]) return k; return -1; };

  // ---------- validation (manifest contract, then decoded asset)
  const isObj = x => x !== null && typeof x === 'object' && !Array.isArray(x);
  function checkManifest(m) {
    if (!isObj(m) || m.schema !== 'me-glotec-frame-1') return 'not a GloTEC frame manifest';
    const f = m.frame, g = m.grid, L = m.layout, a = m.asset;
    if (!isObj(f) || f.time !== G.FRAME || f.time_value !== G.FRAME_VALUE) return 'the manifest is not for the pinned frame time';
    if (!isObj(g) || g.rows !== G.ROWS || g.cols !== G.COLS || g.lat_first !== G.LAT0 || g.lat_step !== G.DLAT || g.lon_first !== G.LON0 || g.lon_step !== G.DLON) return 'unexpected grid';
    if (!isObj(L) || JSON.stringify(L.order) !== '["tec","support"]' || L.compression !== 'none' || L.uncompressed_length !== LEN) return 'unexpected layout';
    if (!isObj(L.tec) || L.tec.dtype !== 'uint16' || L.tec.endian !== 'little' || L.tec.unit !== '0.01 TECU' || L.tec.offset !== 0 || L.tec.length !== TEC_BYTES) return 'unexpected TEC layout';
    if (!isObj(L.support) || L.support.dtype !== 'uint8' || L.support.offset !== TEC_BYTES || L.support.length !== N) return 'unexpected support layout';
    if (!isObj(a) || a.file !== 'glotec-20261215T1205Z.bin' || a.bytes !== LEN || !/^[0-9a-f]{64}$/.test(a.sha256 || '')) return 'unexpected asset record';
    if (!isObj(m.stats) || !isObj(m.stats.support_counts)) return 'summary missing';
    return null;
  }
  function decode(buf, m) {
    if (buf.byteLength !== LEN) return { why: `the frame is ${buf.byteLength} B, not ${LEN} B` };
    const dv = new DataView(buf), tec = new Uint16Array(N), sup = new Uint8Array(N), counts = [0, 0, 0, 0, 0, 0];
    let lo = Infinity, hi = -Infinity;
    for (let i = 0; i < N; i++) { const v = dv.getUint16(2 * i, true); tec[i] = v; if (v < lo) lo = v; if (v > hi) hi = v; }
    for (let i = 0; i < N; i++) { const s = dv.getUint8(TEC_BYTES + i); if (s > 5) return { why: `observation support ${s} is outside 0–5` }; sup[i] = s; counts[s]++; }
    if (lo !== m.stats.tec_min_0p01 || hi !== m.stats.tec_max_0p01) return { why: 'the frame disagrees with its manifest (TEC range)' };
    for (let s = 0; s <= 5; s++) if (counts[s] !== m.stats.support_counts[String(s)]) return { why: 'the frame disagrees with its manifest (support counts)' };
    return { tec, sup };
  }
  // body read with a hard byte limit: refused by Content-Length before reading, and stopped (stream cancelled) as soon as it overruns
  async function readLimited(r, max, name) {
    const cl = r.headers.get('content-length');
    if (cl !== null && +cl > max) throw new Error(`${name} is larger than expected (${cl} B; limit ${max} B)`);
    if (!r.body || !r.body.getReader) { const b = await r.arrayBuffer(); if (b.byteLength > max) throw new Error(`${name} is larger than expected (${b.byteLength} B; limit ${max} B)`); return b; }
    const rd = r.body.getReader(), parts = []; let n = 0;
    for (;;) {
      const { done, value } = await rd.read(); if (done) break;
      n += value.byteLength;
      if (n > max) { try { await rd.cancel(); } catch (_) { } throw new Error(`${name} is larger than expected (more than ${max} B)`); }
      parts.push(value);
    }
    const out = new Uint8Array(n); let o = 0; for (const p of parts) { out.set(p, o); o += p.byteLength; }
    return out.buffer;
  }
  async function getChecked(url, sha, gen, max, signal) {
    st.requests.push(url);
    const name = url.split('/').pop();
    const r = await fetch(url, { cache: 'no-cache', signal });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const buf = await readLimited(r, max, name);
    if (gen !== st.gen) return null;
    if (!(window.crypto && crypto.subtle)) throw new Error('this browser cannot check the file\'s fingerprint');
    if (hex(await crypto.subtle.digest('SHA-256', buf)) !== sha) throw new Error(`${url.split('/').pop()} is not the pinned version`);
    st.bytes[url.split('/').pop()] = buf.byteLength;
    return buf;
  }
  async function load(gen) {
    const t0 = performance.now();
    const ctl = new AbortController(); st.ctl = ctl;
    let timedOut = false;
    const timer = setTimeout(() => { timedOut = true; ctl.abort(); }, G.DEADLINE_MS);
    try {
      return await loadWith(gen, ctl.signal, t0);
    } catch (e) {
      if (timedOut) return `the frame did not arrive within ${G.DEADLINE_MS / 1000} s`;
      if (gen !== st.gen) return 'superseded';   // aborted because the layer was switched off (or on again)
      throw e;
    } finally { clearTimeout(timer); if (st.ctl === ctl) st.ctl = null; }
  }
  async function loadWith(gen, signal, t0) {
    const mb = await getChecked(G.MANIFEST, G.MANIFEST_SHA256, gen, G.MAX_MANIFEST, signal); if (!mb) return 'superseded';
    let m; try { m = JSON.parse(new TextDecoder().decode(mb)); } catch (_) { return 'the manifest is not readable'; }
    const bad = checkManifest(m); if (bad) return bad;
    const ab = await getChecked(G.BASE + m.asset.file, m.asset.sha256, gen, G.MAX_ASSET, signal); if (!ab) return 'superseded';
    const t1 = performance.now();
    const d = decode(ab, m); if (d.why) return d.why;
    if (gen !== st.gen) return 'superseded';
    st.man = m; st.tec = d.tec; st.sup = d.sup;
    st.timings.fetchMs = Math.round(t1 - t0); st.timings.decodeMs = +(performance.now() - t1).toFixed(2);
    return null;
  }
  const ready = () => st.status === 'ready' && !!st.tec;

  // ---------- painting (a 72 × 72 texture; canvas row 0 is the northernmost bin row)
  function harvest() {
    const g = ME.globe && ME.globe(); if (!g || typeof g.scene !== 'function' || typeof g.globeMaterial !== 'function') return null;
    const gm = g.globeMaterial(); let gmesh = null, Mat = null, Tex = null;
    g.scene().traverse(o => { if (!o.isMesh) return; const m = Array.isArray(o.material) ? o.material[0] : o.material; if (m === gm) gmesh = o; if (m) { Mat = Mat || m.constructor; if (m.map) Tex = Tex || m.map.constructor; } });
    if (gm && gm.map) Tex = Tex || gm.map.constructor;
    if (!gmesh || !gmesh.geometry || !/Sphere/i.test(gmesh.geometry.type || '') || !Mat || !Tex || !gmesh.parent) return null;
    return { g, gmesh, Sphere: gmesh.geometry.constructor, Mesh: gmesh.constructor, Mat, Tex };
  }
  const rgb = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  function colourAt(i) {
    if (st.view === 'support') return rgb(G.SUP_COL[st.sup[i]]);
    const k = tecClass(st.tec[i] / 100); return k < 0 ? null : rgb(G.TEC_COL[k]);
  }
  function paintCanvas() {
    const cv = document.createElement('canvas'); cv.width = G.COLS; cv.height = G.ROWS;
    const ctx = cv.getContext('2d'), img = ctx.createImageData(G.COLS, G.ROWS);
    for (let row = 0; row < G.ROWS; row++) for (let col = 0; col < G.COLS; col++) {
      const c = colourAt(row * G.COLS + col), o = ((G.ROWS - 1 - row) * G.COLS + col) * 4;
      if (!c) continue;   // cannot happen after validation; left transparent rather than guessed
      img.data[o] = c[0]; img.data[o + 1] = c[1]; img.data[o + 2] = c[2]; img.data[o + 3] = G.ALPHA;
    }
    ctx.putImageData(img, 0, 0); return cv;
  }
  function build() {
    const h = harvest(); if (!h) return false;
    const t0 = performance.now(), p = h.gmesh.geometry.parameters || {}, R = h.g.getGlobeRadius() * (1 + G.ALT), NEAREST = 1003;
    const tex = new h.Tex(paintCanvas()); if ('colorSpace' in tex) tex.colorSpace = 'srgb';
    tex.magFilter = NEAREST; tex.minFilter = NEAREST; tex.generateMipmaps = false; tex.needsUpdate = true;
    const geo = new h.Sphere(R, 144, 72, p.phiStart != null ? p.phiStart : 0, p.phiLength != null ? p.phiLength : Math.PI * 2,
      p.thetaStart != null ? p.thetaStart : 0, p.thetaLength != null ? p.thetaLength : Math.PI);
    const mesh = new h.Mesh(geo, new h.Mat({ map: tex, transparent: true, depthWrite: false }));
    mesh.rotation.set(h.gmesh.rotation.x, h.gmesh.rotation.y, h.gmesh.rotation.z);
    mesh.raycast = () => { };          // never a pick target
    mesh.renderOrder = -2;             // beneath the day/night shading (−1), as Ocean Heat
    mesh.__glotec = true;
    h.gmesh.parent.add(mesh); st.mesh = mesh;
    st.timings.paintMs = +(performance.now() - t0).toFixed(2);
    return true;
  }
  function destroy() {
    const m = st.mesh; st.mesh = null; if (!m) return;
    if (m.parent) m.parent.remove(m); if (m.geometry) m.geometry.dispose(); if (m.material) { if (m.material.map) m.material.map.dispose(); m.material.dispose(); }
  }
  function repaint() { if (!st.mesh) return; const cv = paintCanvas(); const t = st.mesh.material.map; t.image = cv; t.needsUpdate = true; }

  // ---------- on / off / view
  async function setOn(on) {
    if (on === st.on) return;
    st.gen++; const gen = st.gen;
    if (st.ctl) { st.aborted++; st.ctl.abort(); st.ctl = null; }   // cancel any request still in flight
    if (!on) { st.on = false; st.status = 'off'; st.why = null; destroy(); return paint(); }
    st.on = true; st.why = null; st.status = 'loading'; paint();
    if (!ME.globe || !ME.globe()) return fail('the 3-D globe is not available in this browser');
    let why; try { why = await load(gen); } catch (e) { why = String((e && e.message) || e); }
    if (why === 'superseded' || gen !== st.gen || !st.on) return;   // switched off (or again) while loading: never draw
    if (why) return fail(why);
    for (let i = 0; i < 50 && !st.mesh; i++) { if (build()) break; await new Promise(r => setTimeout(r, 100)); if (gen !== st.gen) return; }
    if (!st.mesh) return fail('this browser did not expose what the overlay needs');
    st.status = 'ready'; paint();
  }
  function fail(why) { st.on = false; st.status = 'unavailable'; st.why = why; st.tec = null; st.sup = null; st.man = null; destroy(); paint(); }
  function setView(v) { if (v !== 'tec' && v !== 'support') return; st.view = v; repaint(); paint(); }

  // ---------- words
  const LABEL = 'Ionosphere TEC (GloTEC model)';
  const fmtLat = a => `${Math.abs(a).toFixed(2)}°${a < 0 ? 'S' : 'N'}`, fmtLng = a => `${Math.abs(a).toFixed(1)}°${a < 0 ? 'W' : 'E'}`;
  const fmtB = (a, ns) => `${Math.abs(a)}°${a === 0 ? '' : a < 0 ? (ns ? 'S' : 'W') : (ns ? 'N' : 'E')}`;
  const SUPPORT_MEANING = 'NOAA\'s observation-support flag: the mean number of F-region observations in the model\'s vertical profile at this grid point, rounded up and capped at 5. A count summary, not an accuracy, a percentage or a count of nearby instruments.';
  const supText = s => s === 0
    ? '0 — no F-region observations reported for this grid point at this time; the value relies on the model, which relaxes toward its IRI-2016 background where observations are absent'
    : s === 5 ? '5 — top flag: mean F-region observations per vertical profile, rounded up and capped at 5' : `${s} — mean F-region observations per vertical profile, rounded up`;
  const tecText = v => v.toFixed(2) + ' TECU';   // the stored 0.01 TECU value as stored: no second rounding (a 0.1 display would double-round, e.g. 7.548 → 7.55 → 7.6)
  function rowsAt(lat, lng) {
    if (!st.on || !ready()) return null;
    const b = binAt(lat, lng); if (!b) return null;
    const p = pointOf(b), bb = boundsOf(b), v = st.tec[b.i] / 100, s = st.sup[b.i];
    return [
      [LABEL + ' here', `<span class="q">dated model frame · ${esc(G.FRAME_TEXT)} · modelled — informed by observations · not live</span>`],
      ['Estimated vertical TEC', esc(tecText(v)) + ' <span class="q">(1 TECU = 10¹⁶ electrons per m²)</span>'],
      ['Observation support', esc(supText(s))],
      ['NOAA grid point', esc(`${fmtLat(p.lat)}, ${fmtLng(p.lng)}`)],
      ['Display bin', esc(`${fmtB(bb.s, 1)}–${fmtB(bb.n, 1)}, ${fmtB(bb.w, 0)}–${fmtB(bb.e, 0)}`) + ' <span class="q">— Mother Earth\'s bin around the grid point; not an area average and not a NOAA cell</span>'],
      ['Model time', esc(G.FRAME_TEXT) + ' <span class="q">— NOAA\'s time tag for this frame</span>'],
      ['Retrieved', esc(G.RETRIEVED_TEXT)],
      ['Processing', 'No numerical interpolation; each display bin uses one source grid-point value. TEC is stored and shown to 0.01 TECU (rounded from NOAA\'s value); colour classes are read from that stored value.'],
      ['Support flag', esc(SUPPORT_MEANING), 'more'],
      ['Method', 'GloTEC is NOAA\'s data-assimilative ionosphere model: ground GNSS and COSMIC-2 radio-occultation measurements, with IRI-2016 as its background. NOAA states its electron density is integrated vertically to give TEC; the integration limits are not stated. TEC is the number of free electrons in a column; it is not a temperature, a radiation level, an aurora forecast or a GPS outage forecast, and it does not say why a feature formed.', 'more'],
      ['Source', `NOAA Space Weather Prediction Center (SWPC), GloTEC — file ${esc(st.man.source.file)} (sha256 ${esc(st.man.source.sha256.slice(0, 12))}…), frame ${esc(G.FRAME)}. Public-domain NWS information; processed by Mother Earth, not endorsed by NOAA. <a href="https://www.spaceweather.gov/products/glotec" target="_blank" rel="noopener">NOAA product page</a> · <a class="more" href="sources.html#glotec">details</a>`],
    ];
  }
  function keyHtml() {
    const sw = c => `<span class="soilsw" style="background:${c};border-color:rgba(255,255,255,.25)"></span>`;
    if (st.view === 'support') {
      const lab = ['0 — no F-region observations reported (relies on the model)', '1', '2', '3', '4', '5 — top flag (mean rounded up, capped at 5)'];
      return `<div class="soilcap">Observation support · NOAA flag 0–5 (mean F-region observations per profile, rounded up, capped at 5) · ${esc(G.FRAME_TEXT)}</div><ul class="soilkey">` +
        lab.map((l, i) => `<li>${sw(G.SUP_COL[i])}${esc(l)}</li>`).join('') + '</ul>';
    }
    const lab = G.TEC_EDGES.map((e, k) => k < G.TEC_EDGES.length - 1 ? `${e}–${G.TEC_EDGES[k + 1]}` : `${e} or more (above scale)`);
    return `<div class="soilcap">Estimated vertical TEC, TECU · fixed scale · ${esc(G.FRAME_TEXT)} · modelled</div><ul class="soilkey">` +
      lab.map((l, k) => `<li>${sw(G.TEC_COL[k])}${esc(l)}</li>`).join('') + '</ul>';
  }
  // compact legend (RC): name, frame time, modelled/not live, the scale with units, the bin wording; the full key stays in the card
  function legendHtml() {
    const sw = (c, t) => `<span style="display:inline-block;min-width:1.9em;padding:0 2px;text-align:center;font-size:10px;line-height:14px;background:${c};color:${c === '#ffffff' || c === '#fde725' || c === '#90d743' || c === '#c6dbef' || c === '#9ecae1' ? '#111' : '#fff'}">${t}</span>`;
    const strip = st.view === 'support'
      ? G.SUP_COL.map((c, i) => sw(c, i)).join('') + ' support'
      : G.TEC_COL.map((c, k) => sw(c, k < G.TEC_EDGES.length - 1 ? G.TEC_EDGES[k] : '70+')).join('') + ' TECU';
    const note = st.view === 'support' ? 'NOAA observation-support flag; 0 = none reported (relies on the model). ' : '';
    return `<b>${LABEL}</b> · ${esc(G.FRAME_TEXT)} · modelled, not live<br><span style="white-space:nowrap">${strip}</span><br>` + note +
      `<span>NOAA grid-point values in 2.5° × 5° bins, not area averages · <a href="#card-glotec">key and details</a></span>`;
  }
  function paint() {
    const tgl = $('tgl-glotec'); if (tgl) tgl.setAttribute('aria-checked', String(st.on));
    for (const b of document.querySelectorAll('#glotec-view button')) { const v = b.dataset.view; b.setAttribute('aria-checked', String(st.on && st.view === v)); b.disabled = !st.on; b.tabIndex = st.view === v ? 0 : -1; }
    const s = $('s-glotec'), o = $('o-glotec'), k = $('glotec-key'), lg = $('gt-legend');
    const show = st.on && ready();
    if (s) s.textContent = !st.on ? (st.status === 'unavailable' ? 'unavailable' : 'off') : st.status === 'loading' ? 'loading' : show ? 'on' : 'unavailable';
    if (o) o.textContent = !st.on && st.status !== 'unavailable' ? 'Off. Switch on to load the one dated model frame (about 18 KB).'
      : st.status === 'loading' ? 'Loading the dated model frame…'
      : show ? `${st.view === 'tec' ? 'Estimated vertical TEC' : 'Observation support'} · dated model frame ${G.FRAME_TEXT} · NOAA SWPC GloTEC · not live. Day/night shading, if on, shows now, not this frame's time.`
      : `Unavailable — ${st.why || 'the frame could not be read'}. Nothing is drawn.`;
    if (k) { k.hidden = !show; if (show) k.innerHTML = keyHtml(); }
    if (lg) { lg.hidden = !show; if (show) lg.innerHTML = legendHtml(); }
    if (typeof ME.paintKeyExternal === 'function') ME.paintKeyExternal();
    if (typeof ME.refreshInspectorTapRows === 'function') ME.refreshInspectorTapRows();   // R1: an open readout follows every state change
  }
  function wire() {
    const tgl = $('tgl-glotec'); if (!tgl) return;
    tgl.addEventListener('click', () => setOn(!st.on));
    const grp = $('glotec-view');
    if (grp) {
      grp.addEventListener('click', e => { const b = e.target.closest('button[data-view]'); if (!b || b.disabled || !st.on) return; setView(b.dataset.view); });
      grp.addEventListener('keydown', e => { if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key) || !st.on) return; e.preventDefault();
        setView(st.view === 'tec' ? 'support' : 'tec'); const b = grp.querySelector(`button[data-view="${st.view}"]`); if (b) b.focus(); });
    }
    paint();
    showCardFromLink();
    window.addEventListener('hashchange', showCardFromLink);
  }
  // RC navigation: index.html#glotec (from the SIGNALS §9 explanation) brings the card into view and focuses its switch. It never
  // switches the layer on and requests nothing.
  function showCardFromLink() {
    if (!/^#(glotec|card-glotec)$/.test(location.hash)) return;
    const card = $('card-glotec'), tgl = $('tgl-glotec'); if (!card || !tgl) return;
    card.scrollIntoView({ block: 'center' }); tgl.focus({ preventScroll: true });
    card.style.outline = '2px solid #fde725'; setTimeout(() => { card.style.outline = ''; }, 4000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();

  ME.glotec = {
    on: () => st.on && ready() && !!st.mesh, setOn, setView, rowsAt,
    test: { binAt, pointOf, boundsOf, tecClass, checkManifest, decode, readLimited, LEN, G,
      valueAt: (lat, lng) => { const b = binAt(lat, lng); return b && ready() ? { ...b, tec: st.tec[b.i] / 100, sup: st.sup[b.i] } : null; },
      pixelOf: (row, col) => (G.ROWS - 1 - row) * G.COLS + col,
      state: () => ({ on: st.on, view: st.view, status: st.status, why: st.why, mesh: !!st.mesh, requests: [...st.requests], aborted: st.aborted, timings: { ...st.timings }, bytes: { ...st.bytes } }) },
  };
})();
