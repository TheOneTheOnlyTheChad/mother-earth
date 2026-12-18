/* What Parker measured (sun.html): hourly averages from Parker Solar Probe's own instruments, 22–27 December 2024, tied to the
 * spacecraft drawing's time slider. Sun step 2 rev 2 §5.2 (docs/concepts/SUN-STEP2-VALIDATION-AND-PROPOSAL.md); Chad's go 30 Nov 2026, D8 = arc.
 * Data: assets/sun/parker-coho-2024-12-22_27.json (sha256 pinned below), built offline by phase1/sunref/build_parker_coho.py from the
 *   NASA SPDF COHOWeb hourly product PSP_COHO1HR_MERGED_MAG_PLASMA (DOI 10.48322/19ed-kz70). 121 rows, 22 Dec 00:00 to 27 Dec 00:00 UTC.
 *   A row's time is the START of its hour; its values are that hour's averages. Each series carries its own status per row:
 *   v value · u unavailable in this hourly product · p partial hour (about 13 min of records sampled) ·
 *   q (temperature only) partial hour whose within-hour support for that quantity was not verified (Sun additions A,
 *   docs/concepts/SUN-ADDITIONS-AC-IMPLEMENTATION-BRIEF.md). Temperature is the PUBLISHED hourly radial (1-D fit) value.
 * Cursor contract: for the slider's time t (10-minute stops), the row is floor(t to the hour). On the orbit the hour is drawn as an arc
 *   from the hour's start to its end, clipped at the drawing's last sample (27 Dec 00:00); for the last row it collapses to that point,
 *   labelled "hour continues beyond the checked path". Values are attached only to the dated example: when the drawing shows a
 *   current (hub) position, or nothing, no row is selected and nothing is drawn on the orbit.
 * Missing values are breaks in the line, never zero and never bridged. If the file fails, the charts say "Measurements unavailable";
 *   the orbit and slider are unaffected. Uses one read-only export from craft.js (window.ME.craftXY). */
(() => {
  'use strict';
  const FILE = 'assets/sun/parker-coho-2024-12-22_27.json', SHA = 'e5c73e5971164b60c67f7db2725b5f870b0118a68bc367f90991e26b1ea998dd';
  const T0 = Date.UTC(2024, 11, 22), N = 121, HOUR = 3600000, STEP = 600000, WAIT_MS = 10000;
  const SERIES = [
    ['field', 'Strength of the hour’s average field (nT) · FIELDS · hourly', 'Field', 'nT', 2],
    ['speed', 'Proton speed (km/s) · SPC · hourly', 'Proton speed', 'km/s', 1],
    ['density', 'Proton density (cm⁻³) · SPC · hourly', 'Proton density', 'cm⁻³', 1],
    ['temp', 'Radial proton temperature (K) · SPC 1-D fit · hourly (published)', 'Radial proton temperature', 'K', 0,
      'The protons’ radial temperature at the spacecraft, from the published hourly product — not the Sun’s surface or corona, and not the spacecraft.'],
  ];
  const ALLOWED = { field: /^[vup]+$/, speed: /^[vup]+$/, density: /^[vup]+$/, temp: /^[vuq]+$/ };
  const WORDS = { u: 'unavailable in this hourly product', p: 'partial hour (about 13 min of records sampled)',
    q: 'published hourly value; temperature’s within-hour support not verified' };
  const $ = id => document.getElementById(id);
  const box = $('parker-data'); if (!box) return;
  const state = $('pd-state'), read = $('pd-read'), charts = $('pd-charts');
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], p2 = n => String(n).padStart(2, '0');
  const day = ms => { const d = new Date(ms); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
  const hm = ms => { const d = new Date(ms); return `${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}`; };
  let data = null, row = -1, sel = null;

  /** The row for an instant: floor(t to the hour), or -1 outside 22 Dec 00:00 .. 27 Dec 00:59:59. */
  const rowOf = ms => { const r = Math.floor((ms - T0) / HOUR); return r >= 0 && r < N ? r : -1; };

  async function load() {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), WAIT_MS);
    try {
      const r = await fetch(FILE, { signal: ctl.signal }); if (!r.ok) throw new Error('HTTP ' + r.status);
      const buf = await r.arrayBuffer();
      const sha = [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map(b => b.toString(16).padStart(2, '0')).join('');
      if (sha !== SHA) throw new Error('integrity');
      const j = JSON.parse(new TextDecoder().decode(buf));
      if (!j || j.schema !== 1 || !j.time || j.time.n !== N || j.time.step_s !== 3600 || Date.parse(j.time.start) !== T0 || !j.series) throw new Error('shape');
      for (const [k] of SERIES) { const s = j.series[k];
        if (!s || !Array.isArray(s.values) || s.values.length !== N || typeof s.status !== 'string' || s.status.length !== N || !ALLOWED[k].test(s.status)) throw new Error('shape');
        for (let i = 0; i < N; i++) { const v = s.values[i], c = s.status[i]; if (c === 'u' ? v !== null : !(typeof v === 'number' && isFinite(v))) throw new Error('shape'); } }
      return j;
    } finally { clearTimeout(timer); }
  }

  // ---------- charts (drawn once; only the cursor moves)
  const CW = 600, CH = 132, L = 52, R = 8, TOP = 10, BOT = 24, X = ms => L + (ms - T0) / (N * HOUR) * (CW - L - R);
  function niceMax(v) { const p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; }
  function chart([k, title, , unit, , note]) {
    const s = data.series[k], vals = s.values.filter(v => v !== null), top = niceMax(Math.max(...vals) * 1.05), Y = v => TOP + (1 - v / top) * (CH - TOP - BOT);
    let segs = '', part = '', gaps = '', run = [];
    const flush = () => { if (run.length) segs += `<path class="pdl" d="${run.join(' ')}"/>`; run = []; };
    for (let i = 0; i < N; i++) {
      const c = s.status[i], x0 = X(T0 + i * HOUR), x1 = X(T0 + (i + 1) * HOUR);
      if (c === 'u') { flush(); continue; }
      const y = Y(s.values[i]).toFixed(1);
      if (c === 'p' || c === 'q') { flush(); part += `<path class="pdp" data-status="${c}" d="M${x0.toFixed(1)} ${y}H${x1.toFixed(1)}"/>`; continue; }
      run.push(run.length ? `V${y}H${x1.toFixed(1)}` : `M${x0.toFixed(1)} ${y}H${x1.toFixed(1)}`);
    }
    flush();
    // unavailable stretches, shaded and named
    for (let i = 0; i < N;) { if (s.status[i] !== 'u') { i++; continue; } let j = i; while (j < N && s.status[j] === 'u') j++;
      const a = X(T0 + i * HOUR), b = X(T0 + j * HOUR);
      gaps += `<rect class="pdgap" x="${a.toFixed(1)}" y="${TOP}" width="${(b - a).toFixed(1)}" height="${CH - TOP - BOT}"/>`
        + (b - a > 160 ? `<text class="pdgt" x="${((a + b) / 2).toFixed(1)}" y="${(TOP + (CH - TOP - BOT) / 2 + 4).toFixed(1)}" text-anchor="middle">SPC plasma values unavailable in this hourly product</text>` : '');
      i = j; }
    let axes = `<line class="pdax" x1="${L}" y1="${CH - BOT}" x2="${CW - R}" y2="${CH - BOT}"/><line class="pdax" x1="${L}" y1="${TOP}" x2="${L}" y2="${CH - BOT}"/>`;
    for (const v of [0, top / 2, top]) axes += `<text class="pdtk" x="${L - 5}" y="${(Y(v) + 3.5).toFixed(1)}" text-anchor="end">${v.toLocaleString('en-GB')}</text>`;
    for (let d = 0; d <= 5; d++) { const ms = T0 + d * 24 * HOUR; axes += `<text class="pdtk" x="${X(ms).toFixed(1)}" y="${CH - 8}" text-anchor="middle">${new Date(ms).getUTCDate()} Dec</text>`; }
    return `<figure class="pdchart" data-series="${k}"><figcaption>${title}</figcaption>`
      + `<svg viewBox="0 0 ${CW} ${CH}" role="img" aria-label="${title}: hourly values, 22 to 27 December 2024 (UTC); unit ${unit}" focusable="false">`
      + gaps + axes + segs + part + `<rect class="pdcur" hidden x="0" y="${TOP}" width="0" height="${CH - TOP - BOT}"/></svg>`
      + (note ? `<p class="pdnote">${note}</p>` : '') + '</figure>';
  }

  // ---------- the hour on the orbit (D8: arc)
  function arc() {
    const svg = $('craft-svg'); if (!svg) return;
    for (const e of svg.querySelectorAll('.parc,.parch,.parcring,.parcpt,.parcl')) e.remove();
    if (row < 0 || !sel || !window.ME || typeof window.ME.craftXY !== 'function') { box.dataset.arc = ''; return; }
    const t = Date.parse(sel.t), start = T0 + row * HOUR, i0 = sel.i - Math.round((t - start) / STEP);
    const st = window.ME.craftState ? window.ME.craftState() : null, last = st ? st.n - 1 : sel.i;
    const i1 = Math.min(i0 + HOUR / STEP, last), pts = [];
    for (let i = i0; i <= i1; i++) { const p = window.ME.craftXY(i); if (p) pts.push(p); }
    if (!pts.length) { box.dataset.arc = ''; return; }
    const ns = 'http://www.w3.org/2000/svg', mk = (n, a) => { const e = document.createElementNS(ns, n); for (const k in a) e.setAttribute(k, a[k]); svg.appendChild(e); return e; };
    // D8 with R5 (Chad, 30 Nov: "halo + label inside"): the hour's own samples only, drawn over a wide dark halo, with a ring around the
    // hour's middle so the cue can be found even where the hour is a few pixels long. The ring marks a place, not a span: it is fixed in
    // size and the arc itself is never lengthened.
    const P = pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' '), mid = pts[Math.floor((pts.length - 1) / 2)];
    if (i1 > i0) { mk('polyline', { class: 'parch', points: P }); mk('polyline', { class: 'parc', points: P });
      mk('circle', { class: 'parcring', cx: mid[0].toFixed(1), cy: mid[1].toFixed(1), r: 17 }); }
    else { mk('circle', { class: 'parcring', cx: pts[0][0].toFixed(1), cy: pts[0][1].toFixed(1), r: 17 });
      mk('circle', { class: 'parcpt', cx: pts[0][0].toFixed(1), cy: pts[0][1].toFixed(1), r: 11 });
      // the label is kept inside the drawing: placed on the side of the point that faces the centre, and clamped to the edges
      const vb = (svg.getAttribute('viewBox') || '0 0 600 600').split(/\s+/).map(Number), W = vb[2], Hh = vb[3], left = pts[0][0] > W / 2;
      const lab = mk('text', { class: 'parcl', x: (pts[0][0] + (left ? -22 : 22)).toFixed(1), y: Math.min(Hh - 40, Math.max(18, pts[0][1] + 34)).toFixed(1), 'text-anchor': left ? 'end' : 'start' });
      lab.textContent = 'hour continues beyond the checked path';
      try { const b = lab.getBBox(); let dx = 0; if (b.x < 4) dx = 4 - b.x; else if (b.x + b.width > W - 4) dx = W - 4 - (b.x + b.width); if (dx) lab.setAttribute('x', (+lab.getAttribute('x') + dx).toFixed(1)); } catch (_) {} }
    // the marker stays on top of the arc
    const m = svg.querySelector('.cm'); if (m) svg.appendChild(m);
    box.dataset.arc = `${i0}-${i1}`;
  }

  function render() {
    box.dataset.row = String(row);
    if (data === null) return;
    if (data === false) return;
    for (const f of charts.querySelectorAll('.pdchart')) { const c = f.querySelector('.pdcur');
      // an SVG element has no hidden PROPERTY: the hidden ATTRIBUTE is what hides it (GPT A1, 30 Nov 2026)
      if (row < 0) { c.toggleAttribute('hidden', true); continue; }
      const a = X(T0 + row * HOUR), b = X(T0 + (row + 1) * HOUR); c.toggleAttribute('hidden', false); c.setAttribute('x', a.toFixed(1)); c.setAttribute('width', Math.max(2, b - a).toFixed(1)); }
    if (row < 0) {
      state.textContent = 'Historical example: 22–27 Dec 2024';
      read.innerHTML = sel ? '<span class="pds">The spacecraft drawing shows a position outside 22–27 December 2024, so no measurement is attached to it. These charts are a historical example.</span>'
        : '<span class="pds">Choose a time in 22–27 December 2024 with the drawing’s slider to read that hour.</span>';
    } else {
      const a = T0 + row * HOUR, b = a + HOUR, t = Date.parse(sel.t);
      state.textContent = 'Historical example: 22–27 Dec 2024 · one hour selected';
      let h = `<span class="pdh">${day(a)}, ${hm(a)} to ${row === N - 1 ? '01:00 on 27 Dec' : hm(b)} UTC</span>`
        + `<span class="pds dim">The hour that contains the slider’s time (${hm(t)} UTC); ${row === N - 1 ? 'this hour continues beyond the checked path, so the orbit shows only its start.' : 'it is drawn as an arc on the orbit.'}</span>`;
      for (const [k, , name, unit, dp] of SERIES) { const s = data.series[k], c = s.status[row], v = s.values[row];
        h += `<span class="pds" data-series="${k}" data-status="${c}">${name}: ` + (c === 'u' ? `<span class="pdst">${WORDS.u}</span>`
          : `<b>${v.toLocaleString('en-GB', { minimumFractionDigits: dp, maximumFractionDigits: dp })} ${unit}</b>` + (c === 'p' || c === 'q' ? ` <span class="pdst">— ${WORDS[c]}</span>` : '')) + '</span>'; }
      read.innerHTML = h;
    }
    arc();
  }

  function onSelect(d) {
    sel = d && d.kind === 'example' ? d : null;
    row = sel ? rowOf(Date.parse(sel.t)) : -1;
    box.dataset.kind = d ? d.kind : '';
    render();
    if (d && d.kind !== 'example') read.innerHTML = '<span class="pds">The spacecraft drawing shows a predicted current position. These measurements are a historical example (22–27 December 2024) and are not attached to it.</span>';
  }
  document.addEventListener('me:craft-select', e => onSelect(e.detail));

  (async () => {
    try { data = await load(); }
    catch (e) { data = false; state.textContent = 'Measurements unavailable'; read.innerHTML = '<span class="pds">The measurement file could not be loaded or did not pass its checks. The orbit and the slider are unaffected.</span>'; charts.innerHTML = ''; box.dataset.ready = 'failed'; return; }
    charts.innerHTML = SERIES.map(chart).join('');
    box.dataset.ready = '1';
    onSelect(window.ME && window.ME.craftSelection !== undefined ? window.ME.craftSelection : null);
  })();
  window.ParkerData = { rowOf, row: () => row, N, T0 };
})();
