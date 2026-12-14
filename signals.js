/* Mother Earth · Signals page (signals-ui preview, 1 Dec 2026).
 * Section 3, Ocean swell: one pinned asset built by phase1/signals/build_swell.py from NOAA NDBC's quality-controlled
 * October 2026 spectral wave density file for buoy 41025, 18–25 Oct 2026 UTC. Proposal rev 2 (D1–D9 as Chad chose them).
 * One request, made only when the visitor asks; sha256 and shape checked before anything is drawn; a 20 s deadline covers
 * fetch, body, hash and parse; a failed, timed-out, cancelled or late load leaves no partial or stale chart.
 * Event-driven: no animation loop, nothing scheduled while hidden, no audio. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const ASSET = 'assets/signals/swell/ndbc41025-2026-10-18_24-R1.json';
  const PIN = '1fb5fd1bf36798847e1e41c5eebbac3c90456a87c360974c972cb7fb390ab6bb';
  const DEADLINE_MS = 20000;
  const LO = 0.01, HI = 50;                       // fixed log colour scale, m²/Hz, for the whole week (D8)
  const F0 = 0.030, F1 = 0.495;                   // band edges of bands 2–47
  const RAMP = ['#440154', '#472c7a', '#3b518b', '#2c718e', '#21908d', '#27ad81', '#5cc863', '#aadc32', '#fde725'];   // viridis stops
  const C_ZERO = '#5a6372', C_MISS_A = '#11161f', C_MISS_B = '#2b3442';
  const MARKS = [[0.20, '5 s'], [0.10, '10 s'], [0.05, '20 s']];

  // ---------- menu (same behaviour as the other pages; no clock: nothing here is current)
  (() => {
    const btn = $('menu-btn'), list = $('menu-list'); if (!btn || !list) return;
    const items = [...list.querySelectorAll('a')];
    const open = o => { list.classList.toggle('open', o); btn.setAttribute('aria-expanded', String(o)); if (o) items[0].focus(); };
    btn.addEventListener('click', ev => { ev.stopPropagation(); open(!list.classList.contains('open')); });
    btn.addEventListener('keydown', ev => { if (ev.key === 'ArrowDown') { ev.preventDefault(); open(true); } });
    list.addEventListener('keydown', ev => { const i = items.indexOf(document.activeElement);
      if (ev.key === 'Escape') { ev.stopPropagation(); open(false); btn.focus(); }
      if (ev.key === 'ArrowDown') { ev.preventDefault(); items[(i + 1) % items.length].focus(); }
      if (ev.key === 'ArrowUp') { ev.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); } });
    document.addEventListener('click', ev => { if (!list.contains(ev.target) && ev.target !== btn) open(false); });
  })();

  const S = { state: 'idle', why: '', data: null, sel: 0, axis: 'f', token: 0, ctl: null, draws: 0, paused: false, dirty: false };
  // a read-only view of the state for tests and debugging (the state itself is not exposed)
  window.__signals = Object.freeze({ get state() { return S.state; }, get why() { return S.why; }, get sel() { return S.sel; }, get draws() { return S.draws; },
    get data() { return S.data ? Object.freeze({ nslots: S.data.nslots }) : null; }, get paused() { return S.paused; }, get dirty() { return S.dirty; } });
  const openBtn = $('sw-open'), status = $('sw-status'), view = $('sw-view'), L0 = openBtn.textContent;
  // C4 bridge: read-only snapshot and change notices for the direction panel (assessment rev 4 §6.4)
  const LS = new Set(), snap = () => { const r = S.state === 'ready', d = S.data, row = r && d.s[S.sel];
    return Object.freeze({ generation: S.token, state: S.state, axis: S.axis, source: r ? Object.freeze({ id: d.source.id, sha256: PIN }) : null,
      slot0: r ? d.slot0 : null, step_min: r ? d.step_min : null, nslots: r ? d.nslots : 0, sel: r ? S.sel : null,
      bands: r ? Object.freeze(d.freq.map((c, j) => Object.freeze({ centre: c, width: d.bw[j] }))) : null, density: row ? Object.freeze(row.slice()) : null }); };
  const notify = type => { const n = snap(); LS.forEach(f => { try { f(type, n); } catch (e) { /* a listener can never break §3 */ } }); };
  window.__swellBridge = Object.freeze({ snapshot: snap, on(f) { LS.add(f); return snap(); }, off(f) { LS.delete(f); } });

  // ---------- helpers
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const hex = async buf => [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map(b => b.toString(16).padStart(2, '0')).join('');
  const slotTime = i => new Date(Date.parse(S.data.slot0) + i * S.data.step_min * 60000);
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MONS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const p2 = n => String(n).padStart(2, '0');
  const fmtTime = d => `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONS[d.getUTCMonth()]} ${d.getUTCFullYear()}, ${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())} UTC`;
  const fmtV = v => v.toFixed(2);
  const lerp = (a, b, t) => a + (b - a) * t;
  function rampColour(v) {   // v > 0
    const t = Math.min(1, Math.max(0, (Math.log10(v) - Math.log10(LO)) / (Math.log10(HI) - Math.log10(LO))));
    const x = t * (RAMP.length - 1), i = Math.min(RAMP.length - 2, Math.floor(x)), f = x - i;
    const a = RAMP[i], b = RAMP[i + 1], c = k => Math.round(lerp(parseInt(a.substr(k, 2), 16), parseInt(b.substr(k, 2), 16), f));
    return `rgb(${c(1)},${c(3)},${c(5)})`;
  }
  const edges = j => [S.data.freq[j] - S.data.bw[j] / 2, S.data.freq[j] + S.data.bw[j] / 2];
  function computed(row) {   // Mother Earth's calculations (D6)
    let m0 = 0, best = -1, bi = -1;
    row.forEach((v, j) => { m0 += v * S.data.bw[j]; if (v > best) { best = v; bi = j; } });
    return { hm0: 4 * Math.sqrt(m0), peakF: best > 0 ? S.data.freq[bi] : null };
  }

  // ---------- validation: refuse, never guess
  // the supported band grid: NDBC WPM bands 2–47 (faq/wavespectra.shtml); drawing uses the fixed edges F0/F1
  const GRID_F = [...Array.from({ length: 13 }, (_, i) => 0.0325 + 0.005 * i), ...Array.from({ length: 26 }, (_, i) => 0.10 + 0.01 * i), ...Array.from({ length: 7 }, (_, i) => 0.365 + 0.02 * i)];
  const GRID_W = [...Array(13).fill(0.005), ...Array(26).fill(0.010), ...Array(7).fill(0.020)];
  const STR = ['id', 'producer', 'product', 'source_url', 'source_last_modified', 'source_sha256', 'retrieved', 'cadence', 'quantity', 'unit', 'bands', 'precision', 'missing', 'processing', 'version_note', 'access', 'licence', 'licence_source', 'credit'];
  const STATION_STR = ['id', 'name', 'operator', 'platform', 'reference_position', 'position_note'];
  function validate(a) {
    const bad = m => { throw new Error(m); };
    const str = v => typeof v === 'string' && v.length > 0;
    if (!a || a.format !== 1) bad('unknown format');
    if (a.id !== 'sig-03-ndbc41025-2026-10-18' || !a.source || a.source.id !== a.id) bad('wrong observation');
    const m = a.source;
    if (!STR.every(k => str(m[k])) || !/^https:\/\//.test(m.source_url) || !/^https:\/\//.test(m.licence_source) || !/^[0-9a-f]{64}$/.test(m.source_sha256)
      || !Number.isInteger(m.source_bytes) || !m.station || typeof m.station !== 'object' || !STATION_STR.every(k => str(m.station[k]))
      || typeof m.station.water_depth_m !== 'number' || !Array.isArray(m.interval_utc) || m.interval_utc.length !== 2 || !m.interval_utc.every(str)) bad('the source details are incomplete');
    if (a.unit !== 'm2/Hz') bad('unexpected unit');
    if (a.slot0 !== '2026-10-18T00:10Z' || a.step_min !== 30 || a.nslots !== 336) bad('unexpected time axis');
    if (!Array.isArray(a.freq) || a.freq.length !== 46 || !Array.isArray(a.bw) || a.bw.length !== 46) bad('unexpected band list');
    for (let j = 0; j < 46; j++) { if (!(a.bw[j] > 0) || !Number.isFinite(a.freq[j])) bad('bad band');
      if (j && Math.abs((a.freq[j - 1] + a.bw[j - 1] / 2) - (a.freq[j] - a.bw[j] / 2)) > 1e-9) bad('band edges not contiguous');
      if (Math.abs(a.freq[j] - GRID_F[j]) > 1e-9 || Math.abs(a.bw[j] - GRID_W[j]) > 1e-12) bad('band grid differs from the supported NDBC bands'); }
    if (!Array.isArray(a.s) || a.s.length !== 336) bad('unexpected record count');
    for (const r of a.s) { if (r === null) continue;
      if (!Array.isArray(r) || r.length !== 46) bad('bad record');
      for (const v of r) if (typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v >= 999) bad('bad value'); }
    return a;
  }

  // ---------- loading
  function clearView() {
    view.hidden = true; S.data = null;
    const cv = $('sw-canvas'), cx = cv.getContext && cv.getContext('2d'); if (cx) cx.clearRect(0, 0, cv.width, cv.height);
    for (const id of ['sw-yax', 'sw-xax', 'sw-legend', 'sw-time', 'sw-read', 'sw-tbody', 'sw-caption', 'sw-specnote', 'sw-cvnote']) $(id).innerHTML = '';
    $('sw-spec').innerHTML = '<title id="sw-spec-t">Spectrum of the selected record</title>';
    $('sw-card').innerHTML = '<dt>Source</dt><dd>Loaded with the observation.</dd>';
  }
  /** Failure is terminal for its load: it clears everything, offers a retry, and retires the load's token so no later
   *  step of that load (a late body, hash, parse or draw) can change the page. A stale token (a newer load, a cancel) is ignored. */
  function fail(token, why) {
    if (token !== S.token) return;
    if (S.ctl) { S.ctl.abort(); S.ctl = null; }
    S.token++; S.state = 'failed'; S.why = why; clearView();
    status.textContent = `Couldn’t load the observation (${why}). Nothing is shown.`;
    openBtn.hidden = false; openBtn.textContent = 'Try again'; openBtn.disabled = false; notify('failed');
  }
  async function load() {
    const token = ++S.token; if (S.ctl) S.ctl.abort();
    const ctl = new AbortController(), t0 = performance.now(); S.ctl = ctl; S.state = 'loading'; S.why = ''; clearView();
    openBtn.disabled = true; status.textContent = 'Loading the observation…'; notify('loading');
    const LATE = 'it took longer than 20 seconds';
    const timer = S.tm = setTimeout(() => fail(token, LATE), DEADLINE_MS);
    // after every asynchronous step and before commit: still this load, still loading, not aborted, and inside the
    // deadline measured from the start (a timer can be held back by synchronous work, so the clock is checked too)
    const alive = () => token === S.token && S.state === 'loading' && !ctl.signal.aborted;
    const inTime = () => performance.now() - t0 <= DEADLINE_MS;
    const gate = () => { if (!alive()) return false; if (!inTime()) { fail(token, LATE); return false; } return true; };
    try {
      const r = await fetch(ASSET, { signal: ctl.signal, cache: 'no-cache' });
      if (!gate()) return;
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const buf = await r.arrayBuffer();
      if (!gate()) return;
      const digest = await hex(buf);
      if (!gate()) return;
      if (digest !== PIN) throw new Error('the file does not match its fingerprint');
      const a = validate(JSON.parse(new TextDecoder().decode(buf)));
      if (!gate()) return;
      // prepare: draw while the state is still "loading"; any exception here fails cleanly (nothing half-shown)
      S.data = a;
      S.sel = a.s.findIndex(r => r !== null && computed(r).hm0 === Math.max(...a.s.filter(Boolean).map(x => computed(x).hm0)));
      view.hidden = false;
      try { renderCard(); drawNow(); } catch (e) { throw new Error('the observation could not be shown'); }
      if (!gate()) return;
      // commit
      clearTimeout(timer); S.ctl = null; S.state = 'ready'; openBtn.hidden = true;
      status.textContent = 'Loaded: 335 half-hourly records and one missing half-hour, 18–25 October 2026 (UTC).'; notify('ready');
    } catch (e) {
      clearTimeout(timer);
      if (!alive()) return;   // already failed (deadline), cancelled or superseded: leave the page to its owner
      fail(token, e.name === 'AbortError' ? 'the request was cancelled' : (e.message || 'the observation could not be shown'));
    }
  }
  openBtn.addEventListener('click', load);
  // leaving during a load: retire it and return to a usable, truthful idle state (C4 parent repair)
  addEventListener('pagehide', () => { if (S.state !== 'loading') return; S.token++; if (S.ctl) S.ctl.abort(); S.ctl = null; clearTimeout(S.tm);
    S.state = 'idle'; S.why = ''; clearView(); openBtn.hidden = false; openBtn.disabled = false; openBtn.textContent = L0;
    status.textContent = 'Loading stopped when you left the page. Nothing is shown; you can load it again.'; notify('cleared'); });
  // the same repair for the Unified Workspace host's pause/release (kept separate so the released pagehide statement stays as it was)
  const toIdle = msg => { S.token++; if (S.ctl) S.ctl.abort(); S.ctl = null; clearTimeout(S.tm);
    S.state = 'idle'; S.why = ''; S.dirty = false; clearView(); openBtn.hidden = false; openBtn.disabled = false; openBtn.textContent = L0;
    status.textContent = msg; notify('cleared'); };
  // Unified Workspace Stage 2.a adapter (host calls only these; no synthetic lifecycle events). C4 follows the bridge:
  // the host pauses C4 first; a cancelled load notifies 'cleared', so C4 idles; a ready record keeps its selection.
  window.__sgSwell = Object.freeze({
    pause() { S.paused = true; if (S.state === 'loading') toIdle('Loading stopped when you left this subject. Nothing is shown; you can load it again.'); },
    resume() { S.paused = false; if (S.dirty && S.state === 'ready') { S.dirty = false; drawAll(); } },
    release(msg) { if (S.state === 'idle') return; toIdle(msg || 'Released. Nothing is shown; you can load it again.'); } });

  // ---------- record card
  function renderCard() {
    const m = S.data.source, st = m.station;
    const rows = [['Observation', esc(m.id)], ['Producer', esc(m.producer)], ['Product', esc(m.product)], ['Source file', `<a href="${esc(m.source_url)}">${esc(m.source_url)}</a> · last modified ${esc(m.source_last_modified)} · ${m.source_bytes.toLocaleString('en')} B · sha256 <code>${esc(m.source_sha256.slice(0, 12))}…</code>`],
      ['Retrieved', esc(m.retrieved)], ['Station', `${esc(st.id)} ${esc(st.name)} · ${esc(st.operator)} · ${esc(st.platform)} · ${esc(st.reference_position)} · water depth ${st.water_depth_m} m`],
      ['Position note', esc(st.position_note)], ['Interval', `${esc(m.interval_utc[0])} to ${esc(m.interval_utc[1])} · ${esc(m.cadence)}`],
      ['Quantity', `${esc(m.quantity)}, ${esc(m.unit)}`], ['Bands', esc(m.bands)], ['Precision', esc(m.precision)], ['Missing', esc(m.missing)],
      ['Processing', esc(m.processing)], ['Versions', esc(m.version_note)], ['Access', esc(m.access)], ['Licence', `${esc(m.licence)} (<a href="${esc(m.licence_source.split(' ')[0])}">source</a>)`], ['Credit', esc(m.credit)]];
    $('sw-card').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  }

  // ---------- drawing (only on events)
  let pending = 0;
  function drawNow() { S.draws++; drawSpectrogram(); drawAxes(); drawLegend(); drawSelection(); }
  // later redraws (resize, selection, axis): a drawing error fails cleanly instead of leaving a half-drawn panel
  const guarded = f => { try { f(); } catch (e) { fail(S.token, 'the observation could not be shown'); } };
  function drawAll() { if (pending) return; pending = requestAnimationFrame(() => { pending = 0; if (S.state !== 'ready') return; guarded(drawNow); }); }
  function drawSpectrogram() {
    const cv = $('sw-canvas'), box = cv.parentElement, w = Math.max(200, Math.round(box.clientWidth)), h = Math.round(box.clientHeight), dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + 'px'; cv.style.height = h + 'px';
    const cx = cv.getContext && cv.getContext('2d');
    if (!cx) { $('sw-cvnote').textContent = 'The picture can’t be drawn in this browser; the readings and the table below hold the same values.'; return; }
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, w, h);
    const n = S.data.nslots, colW = w / n, fy = f => h - (f - F0) / (F1 - F0) * h;
    // every column at least 1 px wide; missing half-hours drawn last and at least 2 px wide, so a gap never disappears on a narrow screen
    const span = i => { const x0 = Math.floor(i * colW); return [x0, Math.max(x0 + 1, Math.floor((i + 1) * colW))]; };
    S.data.s.forEach((r, i) => { if (r === null) return; const [x0, x1] = span(i);
      r.forEach((v, j) => { const [lo, hi] = edges(j), y0 = Math.round(fy(hi)), y1 = Math.round(fy(lo));
        cx.fillStyle = v > 0 ? rampColour(v) : C_ZERO; cx.fillRect(x0, y0, x1 - x0, y1 - y0); });
    });
    S.data.s.forEach((r, i) => { if (r !== null) return; const [x0, x1] = span(i), wd = Math.max(2, x1 - x0);
      for (let y = 0; y < h; y += 6) { cx.fillStyle = (y / 6) % 2 ? C_MISS_A : C_MISS_B; cx.fillRect(x0, y, wd, 6); } });
    cx.strokeStyle = 'rgba(255,255,255,.55)'; cx.setLineDash([3, 4]); cx.lineWidth = 1;
    for (const [f] of MARKS) { const y = Math.round(fy(f)) + 0.5; cx.beginPath(); cx.moveTo(0, y); cx.lineTo(w, y); cx.stroke(); }
    cx.setLineDash([]);
    const cur = $('sw-cursor'); cur.style.left = (S.sel * colW) + 'px'; cur.style.width = Math.max(2, colW) + 'px';
  }
  function drawAxes() {
    const box = $('sw-canvas').parentElement, h = box.clientHeight;
    $('sw-yax').innerHTML = [0.05, 0.1, 0.2, 0.3, 0.4].map(f => `<span style="top:${(h - (f - F0) / (F1 - F0) * h).toFixed(1)}px">${f.toFixed(2)} Hz${MARKS.find(m => m[0] === f) ? '<em> · ' + MARKS.find(m => m[0] === f)[1] + '</em>' : ''}</span>`).join('');
    const n = S.data.nslots;
    // day starts (00:00 UTC) fall 10 minutes before each day's first slot (00:10); label each day at its start, the last one right-aligned
    $('sw-xax').innerHTML = Array.from({ length: 8 }, (_, d) => { const t = new Date(Date.parse('2026-10-18T00:00Z') + d * 86400000), x = Math.min(100, Math.max(0, ((t - Date.parse(S.data.slot0)) / 1800000) / n * 100));
      return `<span class="${d === 7 ? 'end' : ''}" style="left:${x.toFixed(3)}%">${p2(t.getUTCDate())}<em> Oct</em></span>`; }).join('');
  }
  function drawLegend() {
    const stops = [0.01, 0.1, 1, 10, 50];
    const grad = RAMP.map((c, i) => `${c} ${(i / (RAMP.length - 1) * 100).toFixed(1)}%`).join(',');
    $('sw-legend').innerHTML = `<div class="sg-bar"><span class="sg-grad" style="background:linear-gradient(90deg,${grad})"></span>`
      + `<span class="sg-ticks">${stops.map(v => `<i style="left:${((Math.log10(v) + 2) / (Math.log10(HI) + 2) * 100).toFixed(2)}%">${v}</i>`).join('')}</span></div>`
      + `<p class="sg-lt">Density in m²/Hz, fixed logarithmic scale for the whole week (0.01 to 50).</p>`
      + `<p class="sg-sw"><span class="sg-chip zero"></span> Reported as 0.00 m²/Hz (finer detail not resolved in the file) <span class="sg-chip miss"></span> Missing: no record in the file <span class="sg-chip mark"></span> 5, 10 and 20-second marks</p>`;
  }
  function drawSelection() {
    const n = S.data.nslots, i = S.sel, r = S.data.s[i], t = slotTime(i), sl = $('sw-slider');
    sl.setAttribute('aria-valuenow', String(i));
    const vt = r ? (() => { const c = computed(r); return `${fmtTime(t)}: Hm0 ${c.hm0.toFixed(1)} m, peak period ${c.peakF ? (1 / c.peakF).toFixed(1) + ' s' : 'none'}`; })() : `${fmtTime(t)}: no record in the source file`;
    sl.setAttribute('aria-valuetext', vt);
    const colW = $('sw-canvas').parentElement.clientWidth / n, cur = $('sw-cursor'); cur.style.left = (i * colW) + 'px'; cur.style.width = Math.max(2, colW) + 'px';
    $('sw-time').innerHTML = `<b>Selected:</b> ${fmtTime(t)} (record ${i + 1} of ${n} half-hours)`;
    if (!r) {
      $('sw-read').innerHTML = `<dt>Record</dt><dd class="miss">Missing: the source file has no record for this half-hour. Nothing is filled in.</dd>`;
      $('sw-spec').innerHTML = '<title id="sw-spec-t">No record at the selected time</title>'; $('sw-specnote').textContent = '';
      $('sw-tbody').innerHTML = ''; $('sw-caption').textContent = `No record at ${fmtTime(t)}.`; return;
    }
    const c = computed(r);
    $('sw-read').innerHTML = `<dt>Significant wave height, Hm0 <span class="ev comp">Computed</span></dt><dd>${c.hm0.toFixed(1)} m <span class="dim">(computed by Mother Earth from the spectrum)</span></dd>`
      + `<dt>Peak period <span class="ev comp">Computed</span></dt><dd>${c.peakF ? `${(1 / c.peakF).toFixed(1)} s <span class="dim">(band centred on ${c.peakF.toFixed(4)} Hz, computed by Mother Earth)</span>` : 'none: every band reported 0.00'}</dd>`;
    drawSpectrum(r);
    $('sw-caption').textContent = `Spectral wave density at ${fmtTime(t)}, NOAA NDBC buoy 41025, as printed in the source file.`;
    $('sw-tbody').innerHTML = r.map((v, j) => { const [lo, hi] = edges(j);
      return `<tr><td>${S.data.freq[j].toFixed(4)}</td><td>${S.data.bw[j].toFixed(3)}</td><td>${(1 / hi).toFixed(1)}–${(1 / lo).toFixed(1)}</td><td>${v > 0 ? fmtV(v) : '0.00 <span class="dim">(reported as 0.00)</span>'}</td></tr>`; }).join('');
  }
  function drawSpectrum(r) {
    const svg = $('sw-spec'), W = Math.max(260, svg.clientWidth || 600), H = 220, L = 52, R = 12, T = 12, B = 38, iw = W - L - R, ih = H - T - B;
    const per = S.axis === 'T', ymax = Math.max(...r), top = ymax > 0 ? Math.ceil(ymax * 1.1 * 10) / 10 : 1;
    const x = per ? (f => L + (1 / f - 1 / F1) / (1 / F0 - 1 / F1) * iw) : (f => L + (f - F0) / (F1 - F0) * iw);
    const y = v => T + ih - v / top * ih;
    const steps = r.map((v, j) => { const [lo, hi] = edges(j), xa = Math.min(x(lo), x(hi)), xb = Math.max(x(lo), x(hi)); return `<rect x="${xa.toFixed(1)}" y="${y(v).toFixed(1)}" width="${(xb - xa).toFixed(1)}" height="${(T + ih - y(v)).toFixed(1)}" class="${v > 0 ? 'b' : 'z'}"/>`; }).join('');
    const narrow = W < 480, ticks = per ? (narrow ? [5, 10, 20, 30] : [5, 10, 15, 20, 25, 30]).map(T_ => [x(1 / T_), `${T_} s`]) : (narrow ? [0.1, 0.2, 0.3, 0.4] : [0.05, 0.1, 0.2, 0.3, 0.4]).map(f => [x(f), `${f.toFixed(2)}`]);
    const yt = [0, top / 2, top].map(v => `<text x="${L - 6}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end">${v.toFixed(v < 10 ? 1 : 0)}</text><line x1="${L}" x2="${W - R}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" class="g"/>`).join('');
    const marks = MARKS.map(([f, lab], k) => `<line x1="${x(f).toFixed(1)}" x2="${x(f).toFixed(1)}" y1="${T}" y2="${T + ih}" class="m"/><text x="${(x(f) + 3).toFixed(1)}" y="${T + 10 + (narrow ? k * 12 : 0)}" class="ml">${lab}</text>`).join('');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H);
    svg.innerHTML = `<title id="sw-spec-t">Spectrum at ${esc(fmtTime(slotTime(S.sel)))}; ${per ? 'per-Hz density on a period axis' : 'density against frequency'}; axis top ${top} m²/Hz</title>`
      + yt + steps + marks
      + ticks.map(([px, lab]) => `<text x="${px.toFixed(1)}" y="${T + ih + 16}" text-anchor="middle">${lab}</text>`).join('')
      + `<text x="${L + iw / 2}" y="${H - 4}" text-anchor="middle" class="al">${per ? 'Wave period (s); density still per Hz' : 'Frequency (Hz)'}</text>`
      + `<text x="12" y="${T + ih / 2}" transform="rotate(-90 12 ${T + ih / 2})" text-anchor="middle" class="al">m²/Hz</text>`;
    $('sw-specnote').textContent = per
      ? 'Period axis: the heights are still density per hertz (m²/Hz), placed at each band’s period range (1 / frequency). They are not converted to density per second of period. The vertical scale fits this record.'
      : 'Frequency axis. Each band is drawn across its own width. Grey bars are bands reported as 0.00 m²/Hz. The vertical scale fits this record (top value on the axis).';
  }

  // ---------- interaction
  const sl = $('sw-slider');
  function select(i) { if (S.state !== 'ready') return; S.sel = Math.max(0, Math.min(S.data.nslots - 1, i)); guarded(drawSelection); notify('selection'); }
  sl.addEventListener('keydown', ev => { if (S.state !== 'ready') return; const k = ev.key, i = S.sel;
    const to = { ArrowRight: i + 1, ArrowUp: i + 1, ArrowLeft: i - 1, ArrowDown: i - 1, PageUp: i + 48, PageDown: i - 48, Home: 0, End: S.data.nslots - 1 }[k];
    if (to !== undefined) { ev.preventDefault(); select(to); } });
  sl.addEventListener('pointerdown', ev => { if (S.state !== 'ready') return; const b = sl.getBoundingClientRect(); select(Math.floor((ev.clientX - b.left) / b.width * S.data.nslots)); sl.focus(); });
  document.querySelectorAll('input[name="sw-axis"]').forEach(el => el.addEventListener('change', () => { S.axis = el.value; if (S.state === 'ready') guarded(drawSelection); notify('axis'); }));
  // zero-size (hidden subject) or paused: defer the redraw to resume or the next real size
  if (window.ResizeObserver) new ResizeObserver(() => { if (S.state !== 'ready') return; if (S.paused || !$('sw-canvas').parentElement.clientWidth) { S.dirty = true; return; } drawAll(); }).observe($('sw-canvas').parentElement);
})();
