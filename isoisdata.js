/* Energetic protons at Parker (PRIVATE PROTOTYPE, Sun additions B): IS☉IS EPI-Hi HET side A (sunward), 11.3–13.5 MeV, hourly, release 27.
 * docs/concepts/SUN-ADDITIONS-B-PRIVATE-BUILD-PROPOSAL.md with GPT's B/P1 and B/P2. NOT referenced by the committed sun.html: it runs only in the
 * git-ignored local preview (sun-isois-preview.html) with the git-ignored data file, until the IS☉IS use question is resolved.
 * Time contract (B/P1, an HOUR-LEVEL CONTEXT, not exact synchronisation): each IS☉IS record is matched to the COHO hour its interval overlaps
 * by more than half; the readout states the record's own midpoint and its offset from that hour's middle; the orbit shows the existing hour
 * arc (no separate position is computed or drawn, and nothing here claims Parker's position at the record's midpoint).
 * Log scale; published counting-statistical ± as whiskers; gaps are breaks; 'z' (valid zero, zero counts) at the floor labelled "0 counts";
 * 'n' (valid nonpositive with nonzero counts) not plotted and stated; 'i'/'c' team flags in the readout. Fails closed to "IS☉IS values unavailable". */
(() => {
  'use strict';
  const FILE = 'assets/sun/isois/isois-het-a-h-2024-12-22_26.json', WAIT_MS = 10000, T0 = Date.UTC(2024, 11, 22), HOUR = 3600000, NC = 121;
  const $ = id => document.getElementById(id);
  const box = $('isois-data'); if (!box) return;
  const state = $('is-state'), read = $('is-read'), chartBox = $('is-chart');
  const p2 = n => String(n).padStart(2, '0'), hms = ms => { const d = new Date(ms); return `${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}:${p2(d.getUTCSeconds())}`; };
  const WORDS = { u: 'unavailable (fill, or a team flag of 64 or more)', '-': 'no IS☉IS record for this hour in the files used', i: 'team flag (informational)', c: 'caution (team flag)',
    z: '0 counts', n: 'not plottable on this scale (nonpositive value)' };
  let data = null;
  const fmt = v => { const [m, e] = v.toExponential(2).split('e'); return +e === 0 ? m : `${m}×10<sup>${+e}</sup>`; };
  async function load() {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), WAIT_MS);
    try { const r = await fetch(FILE, { signal: ctl.signal, cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      if (!j || j.schema !== 1 || j.kind !== 'isois-het-a-h-hourly' || !Array.isArray(j.rows) || j.rows.length !== NC - 1 || JSON.stringify(j.band_mev) !== '[11.3137,13.4544]') throw new Error('shape');
      for (const x of j.rows) if (x && !(['v', 'i', 'c', 'u', 'z', 'n'].includes(x.status) && (x.status === 'u' ? x.flux === null : typeof x.flux === 'number'))) throw new Error('shape');
      return j; } finally { clearTimeout(timer); }
  }
  const CW = 600, CH = 150, L = 58, R = 8, TOP = 10, BOT = 24, X = ms => L + (ms - T0) / (NC * HOUR) * (CW - L - R);
  function chart() {
    const vals = data.rows.filter(x => x && x.flux > 0).flatMap(x => [x.flux - x.unc_minus, x.flux + x.unc_plus].filter(v => v > 0));
    const lo = Math.pow(10, Math.floor(Math.log10(Math.min(...vals)))), hi = Math.pow(10, Math.ceil(Math.log10(Math.max(...vals))));
    const Y = v => TOP + (1 - (Math.log10(v) - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo))) * (CH - TOP - BOT);
    let marks = '', run = [], segs = '';
    const flush = () => { if (run.length) segs += `<path class="pdl" d="${run.join(' ')}"/>`; run = []; };
    data.rows.forEach((x, i) => { const x0 = X(T0 + i * HOUR), x1 = X(T0 + (i + 1) * HOUR);
      if (!x || x.status === 'u' || x.status === 'n') { flush(); return; }
      if (x.status === 'z') { flush(); marks += `<text class="pdtk" x="${((x0 + x1) / 2).toFixed(1)}" y="${(CH - BOT - 3).toFixed(1)}" text-anchor="middle">0</text>`; return; }
      const y = Y(x.flux).toFixed(1), xm = ((x0 + x1) / 2).toFixed(1);
      run.push(run.length ? `V${y}H${x1.toFixed(1)}` : `M${x0.toFixed(1)} ${y}H${x1.toFixed(1)}`);
      marks += `<line class="isw" x1="${xm}" x2="${xm}" y1="${Y(x.flux + x.unc_plus).toFixed(1)}" y2="${(x.flux - x.unc_minus > 0 ? Y(x.flux - x.unc_minus) : CH - BOT).toFixed(1)}"/>`;
      if (x.status === 'c') marks += `<circle class="isc" cx="${xm}" cy="${y}" r="3"/>`; });
    flush();
    let axes = `<line class="pdax" x1="${L}" y1="${CH - BOT}" x2="${CW - R}" y2="${CH - BOT}"/><line class="pdax" x1="${L}" y1="${TOP}" x2="${L}" y2="${CH - BOT}"/>`;
    for (let e = Math.log10(lo); e <= Math.log10(hi); e++) axes += `<text class="pdtk" x="${L - 5}" y="${(Y(Math.pow(10, e)) + 3.5).toFixed(1)}" text-anchor="end">10${e < 0 ? '⁻' : ''}${String(Math.abs(e)).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('')}</text>`;
    for (let d = 0; d <= 5; d++) { const ms = T0 + d * 24 * HOUR; axes += `<text class="pdtk" x="${X(ms).toFixed(1)}" y="${CH - 8}" text-anchor="middle">${new Date(ms).getUTCDate()} Dec</text>`; }
    const title = 'Energetic protons 11.3–13.5 MeV (cm⁻² sr⁻¹ s⁻¹ MeV⁻¹) · IS☉IS EPI-Hi HET side A (sunward) · hourly';
    chartBox.innerHTML = `<figure class="pdchart" data-series="isois"><figcaption>${title}</figcaption><svg viewBox="0 0 ${CW} ${CH}" role="img" aria-label="${title}; log scale; counting uncertainty whiskers; 22 to 27 December 2024 (UTC)" focusable="false">${axes}${segs}${marks}<rect class="pdcur" hidden x="0" y="${TOP}" width="0" height="${CH - TOP - BOT}"/></svg>`
      + '<p class="pdnote">Energetic protons arriving from the sunward direction at the spacecraft; not a radiation-danger level or a forecast. Whiskers: counting uncertainty (published).</p></figure>';
  }
  function onSelect(d) {
    if (!data) return;
    const sel = d && d.kind === 'example' ? d : null, row = sel && window.ParkerData ? window.ParkerData.rowOf(Date.parse(sel.t)) : -1, cur = chartBox.querySelector('.pdcur');
    box.dataset.row = String(row);
    if (row < 0) { cur.toggleAttribute('hidden', true); read.innerHTML = '<span class="pds">No IS☉IS value is attached to this position.</span>'; return; }
    cur.toggleAttribute('hidden', false); cur.setAttribute('x', X(T0 + row * HOUR).toFixed(1)); cur.setAttribute('width', (X(T0 + (row + 1) * HOUR) - X(T0 + row * HOUR)).toFixed(1));
    const x = row < data.rows.length ? data.rows[row] : null;
    if (!x) { read.innerHTML = `<span class="pds" data-status="-">Energetic protons: <span class="pdst">${WORDS['-']}</span></span>`; return; }
    const mid = Date.parse(x.mid), off = x.offset_s, head = `IS☉IS hour centred ${hms(mid)} UTC (${Math.abs(off).toFixed(0)} s ${off >= 0 ? 'after' : 'before'} the selected hour’s middle)`;
    const val = x.status === 'u' || x.status === 'n' || x.status === 'z' ? `<span class="pdst">${WORDS[x.status]}</span>`
      : `<b>${fmt(x.flux)} ± ${fmt(x.unc_plus)}</b> cm⁻² sr⁻¹ s⁻¹ MeV⁻¹ (${x.counts} counts)` + (x.status === 'i' || x.status === 'c' ? ` <span class="pdst">— ${WORDS[x.status]}</span>` : '');
    read.innerHTML = `<span class="pds" data-status="${x.status}">Energetic protons: ${val}</span><span class="pds dim">${head}. Shown against the same hour on the orbit; Parker’s position at that exact moment is not computed.</span>`;
  }
  document.addEventListener('me:craft-select', e => onSelect(e.detail));
  (async () => {
    try { data = await load(); } catch (e) { data = null; state.textContent = 'IS☉IS values unavailable'; box.dataset.ready = 'failed'; return; }
    chart(); state.textContent = 'Private prototype · historical example: 22–27 Dec 2024'; box.dataset.ready = '1';
    onSelect(window.ME && window.ME.craftSelection !== undefined ? window.ME.craftSelection : null);
  })();
})();
