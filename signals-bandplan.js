/* Mother Earth · Signals §11 C13 band chart: selected allocations, National Radio Frequency Plan 2026 (Gazette 55046); reference only. Rev 2; Chad's D1-D10. */
(() => {
'use strict';
const $ = id => document.getElementById(id), M = 1e6, LO = 5e5, HI = 3e9, DL = 15000;
// services: [text as printed, 1 primary (UPPER-CASE) | 0 secondary (lower-case), plan p.27 §2.3.2]
const V = [['BROADCASTING',1],['AERONAUTICAL RADIONAVIGATION',1],['AERONAUTICAL MOBILE (R)',1],['AERONAUTICAL MOBILE-SATELLITE (R)',1],
 ['Land mobile',0],['RADIO ASTRONOMY',1],['FIXED',1],['MOBILE except aeronautical mobile',1],['Radiolocation',0],['RADIONAVIGATION-SATELLITE',1],
 ['EARTH EXPLORATION-SATELLITE',1],['SPACE RESEARCH',1],['METEOROLOGICAL AIDS',1],['METEOROLOGICAL-SATELLITE',1],['MOBILE',1],['Amateur',0],['Amateur-satellite',0]];
const F5 = '5.149 5.296 5.304 5.306', SE = '(space-to-Earth) (space-to-space)', PA = '(passive)', F7 = '5.327A', F8 = '5.328';
// entry [name, family, rows, apps, notes, point]; row [lo, hi (Hz), services (i | [i, qualifier, fn]), fn, pages PDF/printed/gazette]; app [wording, segments, pages, 0 range|1 point|2 text]
const E = [
 ['Medium-wave (AM) broadcasting',0,[[526.5e3,1606.5e3,[0],'','43/43/618 44/44/619']],[['Medium Wave Sound Broadcasting (535.5 -1606.5 kHz)',[[535.5e3,1606.5e3]],'43/43/618',0]]],
 ['FM broadcasting',0,[[87.5*M,100*M,[0],'','94/92/669'],[100*M,108*M,[0],'','95/93/670']],[['FM Sound Broadcasting (87.5-108 MHz)',[[87.5*M,108*M]],'94/92/669 95/93/670',0]]],
 ['Aircraft landing guidance (ILS localiser)',1,[[108*M,112*M,[1,[2,'(ground to air) (ground-based TX and associated RX for navigational information for navigational functions)']],'5.197A','95/93/670']],
  [['ILS localiser (108-112 MHz)',[[108*M,112*M]],'95/93/670',0]],[['in the band 108-112 MHz AM(R)S limited to ground-based transmitters','Notes and Comments','95/93/670']]],
 ['Aircraft voice radio',1,[[117.975*M,137*M,[2,3],'5.198A 5.198B 5.111 5.200 5.201','96/94/671']],
  [['Aeronautical mobile communications (117.975-121.450 MHz)',[[117.975*M,121.45*M]],'96/94/671',0],['Aeronautical emergency Frequency (121.5 MHz)',[[121.5*M,121.5*M]],'96/94/671',1],
   ['Aeronautical mobile communications (121.550-137.000 MHz)',[[121.55*M,137*M]],'96/94/671',0]]],
 ['Digital terrestrial TV',0,[[470*M,606*M,[0,4],F5,'131/129/706 132/130/707'],[606*M,614*M,[0,4,5],F5,'132/130/707 133/131/708'],
   [614*M,694*M,[0,4],F5,'133/131/708 134/132/709']],
  [['DTT Broadcasting (470-694 MHz)',[[470*M,694*M]],'131/129/706 132/130/707 133/131/708',0],['Radio Astronomy (606-614 MHz)',[[606*M,614*M]],'133/131/708',0]]],
 ['900 MHz mobile phones (IMT900)',2,[[862*M,890*M,[6,[7,'','5.312B 5.317A NF9 NF10']],'','137/135/712 138/136/713'],[890*M,942*M,[6,[7,'','5.312B 5.317A NF9 NF10'],8],'','138/136/713 139/137/714'],
   [942*M,960*M,[6,[7,'','5.312B 5.317A NF9']],'','139/137/714 140/138/715']],
  [['IMT900 MTX (880-915 MHz)',[[880*M,915*M]],'137/135/712 139/137/714',0],['IMT900 BTX (925-960 MHz)',[[925*M,960*M]],'140/138/715',0]],
  [['NF9: 900 MHz, 880- 915 MHz // 925-960 MHz (a pair with a gap)','National footnote NF9','298/297/876']]],
 ['1090 MHz (aircraft transponder replies and ADS-B)',1,[[960*M,1087.7*M,[[2,'',F7],[1,'',F8]],'','140/138/715'],[1087.7*M,1093.3*M,[[2,'',F7],[3,'(Earth-to-space)'],[1,'',F8]],'','140/138/715 141/139/716'],
   [1093.3*M,1164*M,[[2,'',F7],[1,'',F8]],'','141/139/716']],
  [['Distance measuring equipment / Secondary surveillance radar (Airborne electronic aids to air navigation and any directly associated ground-based facilities)',[[960*M,1087.7*M]],'140/138/715',2],
   ['Space station reception of ADS-B emissions from aircraft transmitters',[[1087.7*M,1093.3*M]],'140/138/715',2]],
  [['Footnote 5.328AA (ITU column) gives 1 087.7–1 092.3 MHz for the aeronautical mobile-satellite (R) service (Earth-to-space), limited to space station reception of ADS-B emissions; the South African table row is 1 087.7–1 093.3 MHz. This difference is unresolved in the source, so no bar is drawn for these rows.','5.328AA','141/139/716 333/333/914'],
   ['1090 MHz itself comes from §11’s sources (FAA AIM 4-5-7; Sun 2021), not from the plan.','§11','']],1090*M],
 ['Satellite navigation (lower band)',1,[[1164*M,1215*M,[[1,'',F8],[9,SE]],'5.328A','141/139/716']],
  [['Galileo (1164-1214 MHz)',[[1164*M,1214*M]],'141/139/716',0],['GLONASS (1190.3-1213.8 MHz)',[[1190.3*M,1213.8*M]],'141/139/716',0]]],
 ['Hydrogen-line radio astronomy and passive sensing',3,[[1400*M,1427*M,[[10,PA],5,[11,PA]],'5.340 5.341','145/143/720']],
  [['Radio Astronomy (Doppler shifted radiation from hydrogen',[[1400*M,1427*M]],'145/143/720',2],['Passive sensing',[[1400*M,1427*M]],'145/143/720',2]],
  [['All emissions are prohibited in this band','Notes and Comments; footnote 5.340 lists 1 400-1 427 MHz','145/143/720 335/335/916']]],
 ['Satellite navigation (GPS L1 band)',1,[[1559*M,1610*M,[1,[9,SE,'5.208B 5.328B 5.329A']],'5.341','150/148/725 151/149/726']],
  [['Global Positioning System (1 563.42-1 587.42 MHz)',[[1563.42*M,1587.42*M]],'151/149/726',0],['GALILEO (1559.42-1591.42 MHz)',[[1559.42*M,1591.42*M]],'151/149/726',0],
   ['GLONAS (1592.9-1610.5 MHz)',[[1592.9*M,1610.5*M]],'151/149/726',0]],
  [['The GLONASS range runs 0.5 MHz past this row into 1 610–1 610.6 MHz, whose row also lists it; shown unclipped.','Typical Applications','151/149/726']]],
 ['Weather balloons (radiosondes)',4,[[1675*M,1690*M,[12,6,[13,'(space-to-Earth)'],7],'5.341','158/156/733']],[['Radiosonde (1 668-1 700 MHz)',[[1668*M,1700*M]],'158/156/733',0]]],
 ['2.4 GHz short-range applications (WLAN)',2,[[2300*M,2450*M,[6,[14,'','5.384A NF9'],15,8,16],'5.150 5.282','168/166/743 169/167/744'],[2450*M,2483.5*M,[6,14,8],'5.150','169/167/744']],
  [['WLAN, FDDA and model ctrl. (2 400-2 483.5 MHz)',[[2400*M,2483.5*M]],'168/166/743 169/167/744',0]]]];
const FAM = ['Broadcasting', 'Aviation and navigation', 'Mobile and short-range', 'Passive science', 'Weather'];
const HEAD = 'Where some radio bands sit in South Africa’s frequency plan. These are allocations in the National Radio Frequency Plan 2026 (Government Gazette 55046, 24 July 2026), not measurements: they do not show what is transmitted or received here, signal strength or exposure, or who may transmit.';
const KEY = 'Solid bars are allocation rows of the plan’s South African column, at their true positions; outlined bars are selected typical applications in the plan’s own wording, positioned independently.';
const LIM = [KEY + ' Families are Mother Earth’s groupings, not ICASA classes.',
 'UPPER-CASE services are primary and lower-case services secondary, as the plan writes them. The South African column can differ from ITU Region 1.',
 'Applications are the plan’s selected examples, not proof of use. An allocation is not a licence or permission to transmit.',
 'Footnotes are listed by number; their text and other regulations are not summarised here, so this is not a complete regulatory statement. Only 5.328AA, 5.340 and NF9 are summarised, where they qualify an entry.',
 'The plan as published on 24 July 2026; later amendments were checked only on the government and ICASA pages. Values were read from page images of a scanned document. The interactive ICASA page labels the gazette 55048; the document is 55046.'];
const CSS = '<style>.bp-box{border:1px solid var(--line);background:#05070b;overflow-x:auto}.bp-sw{display:inline-block;width:18px;height:8px;margin:0 4px 0 2px;vertical-align:middle}.bp-swa{background:#7f93a8}.bp-swp{border:1.5px solid #9fd8ff;height:5px}#bp-view svg{display:block;font:11px var(--mono,monospace);fill:#aab2bd}.bp-a{fill:#7f93a8}.bp-s{fill:#e7c98f}.bp-p{fill:none;stroke:#9fd8ff;stroke-width:1.5}.bp-pt{stroke:#9fd8ff;stroke-width:1.5}.bp-m{stroke:#e7c98f;stroke-width:2}.bp-c{fill:#e7c98f}.bp-ax{stroke:#3a4656}.bp-hit{fill:transparent;cursor:pointer}.bp-on .bp-a,.bp-on .bp-p{stroke:#ff4fd8;stroke-width:2}#bp-view ol{display:flex;flex-wrap:wrap;gap:6px;list-style:none;padding:0;margin:8px 0}#bp-view ol button,.bp-ch button{min-height:44px;padding:0 10px}#bp-view [aria-pressed=true]{outline:2px solid #ff4fd8}.bp-d{font-size:14px;padding:6px 10px;border:1px solid var(--line);background:var(--card);overflow-wrap:anywhere}.bp-tw{overflow-x:auto}#bp-view td,#bp-view th{text-align:left;vertical-align:top}</style>';
const view = $('bp-view'), status = $('bp-status'), btn = $('bp-open'), LABEL = btn.textContent;
const S = { gen: 0, state: 'idle', timer: 0, sel: -1, ro: null, w: 0 };
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const gr = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const num = v => { const [a, b] = String(+v.toFixed(6)).split('.'); return gr(a) + (b ? '.' + b : ''); };
const fq = h => h < M ? num(h / 1e3) + ' kHz' : num(h / M) + ' MHz';
const rg = (a, b) => a === b ? fq(a) : (a < M) === (b < M) ? fq(a).replace(/ [kM]Hz$/, '') + '–' + fq(b) : fq(a) + '–' + fq(b);
const pg = p => p ? 'Gazette 55046, ' + p.split(' ').map(t => { const [a, b, c] = t.split('/'); return `PDF p.${a} / printed p.${b} / gazette p.${c}`; }).join('; ') : '';
const svc = s => { const [i, q = '', f = ''] = Array.isArray(s) ? s : [s]; return { t: V[i][0], p: V[i][1], q, f }; };
const span = e => e[5] ? [e[5], e[5]] : [e[2][0][0], e[2][e[2].length - 1][1]];
const ORDER = E.map((e, i) => i).sort((a, b) => span(E[a])[0] - span(E[b])[0]);

// ---------- chart: true geometry; interaction layer separate
const LANE = 44, TOP = 4, AX = 34, PL = 8;
function chart(w) {
  const W = w - 2 * PL, x = h => PL + W * (Math.log10(h) - Math.log10(LO)) / (Math.log10(HI) - Math.log10(LO));
  let b = '', hit = '';
  FAM.forEach((f, l) => { const y = TOP + l * LANE; b += `<text x="${PL}" y="${y + 10}">${esc(f)}</text>`; });
  E.forEach((e, i) => {
    const y = TOP + e[1] * LANE + 14; let g = '';
    if (e[5]) { const px = x(e[5]); g += `<line x1="${px}" y1="${y - 2}" x2="${px}" y2="${y + 22}" class="bp-m"/><text x="${px + (px + 62 > w ? -3 : 3)}" y="${y + 30}"${px + 62 > w ? ' text-anchor="end"' : ''}>1090 MHz</text>`; }
    else for (const r of e[2]) { const a = x(r[0]), z = x(r[1]); g += `<rect x="${a}" y="${y}" width="${z - a}" height="12" class="bp-a"/>`;
      if (z - a < 2) g += `<path d="M${(a + z) / 2 - 3} ${y - 7}h6l-3 5z" class="bp-c"/>`; }
    for (const ap of e[3]) for (const [p, q] of ap[1]) { if (ap[3] === 2) continue;
      g += ap[3] === 1 ? `<line x1="${x(p)}" y1="${y + 14}" x2="${x(p)}" y2="${y + 22}" class="bp-pt"/>` : `<rect x="${x(p)}" y="${y + 15}" width="${x(q) - x(p)}" height="6" class="bp-p"/>`; }
    b += `<g data-e="${i}"${i === S.sel ? ' class="bp-on"' : ''}>${g}</g>`;
    const [p, q] = span(e), c = (x(p) + x(q)) / 2, hw = Math.max(24, x(q) - x(p));
    hit += `<rect x="${c - hw / 2}" y="${y - 6}" width="${hw}" height="30" class="bp-hit" data-h="${i}"><title>${esc(e[0])}</title></rect>`;
  });
  const H = TOP + FAM.length * LANE + AX, ya = H - AX + 6;
  b += `<line x1="${PL}" y1="${ya}" x2="${PL + W}" y2="${ya}" class="bp-ax"/>`;
  let last = -1e9;   // a tick label is left out when it would overlap the previous one (the tick stays)
  for (const [h, t] of [[LO, '0.5 MHz'], [HI, '3 GHz'], [1 * M, '1 MHz'], [10 * M, '10 MHz'], [100 * M, '100 MHz'], [1e9, '1 GHz']].sort((a, z) => a[0] - z[0])) {
    const px = x(h), lw = t.length * 6.7, a = h === LO ? 0 : h === HI ? lw : lw / 2, l0 = px - a;
    b += `<line x1="${px}" y1="${ya}" x2="${px}" y2="${ya + 5}" class="bp-ax"/>`;
    if (l0 > last + 4 && (h === HI || px - a + lw <= x(HI) - 6.7 * 5 - 4)) { b += `<text x="${px}" y="${ya + 17}" text-anchor="${h === LO ? 'start' : h === HI ? 'end' : 'middle'}">${t}</text>`; last = l0 + lw; } }
  return `<svg width="${w}" height="${H}" viewBox="0 0 ${w} ${H}" role="img" aria-labelledby="bp-t"><title id="bp-t">Selected South African frequency allocations on a logarithmic axis, 0.5 MHz to 3 GHz; use the list below to select one</title>${b}<g class="bp-hits">${hit}</g></svg>`;
}
function detail(i) {
  const e = E[i]; let h = `<b>${esc(e[0])}</b> <span class="dim">(${FAM[e[1]]})</span>`;
  if (e[5]) h += `<p>Marker: ${fq(e[5])}. No bar is drawn for these rows.</p>`;
  h += '<p><b>Allocation rows (South African column):</b></p><ul>' + e[2].map(r => `<li>${rg(r[0], r[1])}: ` + r[2].map(svc).map(s => `${esc(s.t)}${s.q ? ' ' + esc(s.q) : ''}${s.f ? ' ' + s.f : ''} (${s.p ? 'primary' : 'secondary'})`).join('; ')
    + (r[3] ? `; footnotes ${r[3]}` : '') + `. <span class="dim">${pg(r[4])}</span></li>`).join('') + '</ul>';
  h += '<p><b>Selected typical applications (plan’s wording):</b></p><ul>' + e[3].map(a => `<li>${esc(a[0])}${a[3] === 2 ? ' (text only, not drawn)' : ''}: ${a[1].map(([p, q]) => rg(p, q)).join(' and ')}. <span class="dim">${pg(a[2])}</span></li>`).join('') + '</ul>';
  if (e[4]) h += '<p><b>Notes:</b></p><ul>' + e[4].map(n => `<li>${esc(n[0])} <span class="dim">(${esc(n[1])}${n[2] ? '; ' + pg(n[2]) : ''})</span></li>`).join('') + '</ul>';
  if (e[5]) h += '<p><button type="button" id="bp-go1090">Open §11’s band table</button></p>';
  if (e[2][0][0] === 1400 * M) h += '<p>§12A’s MeerKAT picture is a full-band continuum image at nominal reference frequency 1.284 GHz, from L-band observations (receiver span 856–1712 MHz). It is not an image of the 1 400–1 427 MHz band, and not a hydrogen-line spectrum. <a href="#radioastro">Go to §12A</a></p>';
  return h;
}
const tr = c => '<tr><td>' + c.join('</td><td>') + '</td></tr>';
function table() {
  let r = '';
  for (const i of ORDER) { const e = E[i];
    for (const w of e[2]) r += tr([esc(e[0]), 'allocation row', rg(w[0], w[1]), w[2].map(svc).map(s => esc(s.t) + (s.p ? ' (P)' : ' (S)')).join('; '), pg(w[4])]);
    for (const a of e[3]) r += tr([esc(e[0]), 'application' + ['', ' (point)', ' (text only)'][a[3]], a[1].map(([p, q]) => rg(p, q)).join(' and '), esc(a[0]), pg(a[2])]); }
  return `<details class="sg-tablebox" id="bp-tbl"><summary>Every row and application as a table</summary><div class="bp-tw"><table class="sg-table"><caption>A summary: ranges, services (P primary, S secondary) and plan wording, the same values as the chart. Each entry’s details add its qualifiers, footnote numbers and notes.</caption><thead><tr><th>Entry</th><th>Kind</th><th>Range</th><th>Services / wording</th><th>Source</th></tr></thead><tbody>${r}</tbody></table></div></details>`;
}
function select(i, focus) {
  S.sel = i; const d = $('bp-detail'); d.innerHTML = detail(i); $('bp-ch').hidden = true;
  for (const g of view.querySelectorAll('g[data-e]')) g.classList.toggle('bp-on', +g.dataset.e === i);
  for (const b of view.querySelectorAll('.bp-e')) b.setAttribute('aria-pressed', String(+b.dataset.i === i));
  const go = $('bp-go1090'); if (go) go.onclick = guard(S.gen, () => { const t = $('ra-band'); t.open = true; t.scrollIntoView({ block: 'center' }); t.querySelector('summary').focus({ preventScroll: true }); });
  if (focus) d.focus();
}
function draw() { const w = Math.max(280, view.clientWidth || 0); if (w === S.w) return; S.w = w; $('bp-box').innerHTML = chart(w); }

// ---------- lifecycle, as §11's radio module
function retire() { S.gen++; clearTimeout(S.timer); if (S.ro) { S.ro.disconnect(); S.ro = null; } }
function clearView() { view.hidden = true; view.textContent = ''; S.sel = -1; S.w = 0; }
// after the reveal, errors withdraw only C13's view and offer Try again
const guard = (gen, f) => (...a) => { if (gen !== S.gen || S.state !== 'ready') return; try { f(...a); } catch (e) { fail(gen, e.message || 'the chart could not be updated'); } };
function fail(gen, why) {
  if (gen !== S.gen) return; retire(); clearView(); S.state = 'failed';
  status.textContent = `Couldn’t show the band chart (${why}). The rest of this section stays available.`;
  btn.hidden = false; btn.disabled = false; btn.textContent = 'Try again';
}
async function open(t0) {
  if (S.state === 'ready' || S.state === 'building') return;
  retire(); clearView();
  const gen = S.gen; S.state = 'building'; btn.disabled = true; status.textContent = 'Drawing…';
  const LATE = 'it took longer than 15 seconds', left = () => DL - (performance.now() - t0);
  S.timer = setTimeout(() => fail(gen, LATE), Math.max(0, left()));
  const alive = () => gen === S.gen && S.state === 'building';
  try {
    const tpl = document.createElement('template');
    tpl.innerHTML = CSS + `<p><b>${esc(HEAD)}</b></p><div class="bp-box" id="bp-box"></div><p id="bp-key"><span class="bp-sw bp-swa"></span><span class="bp-sw bp-swp"></span>${esc(KEY)} ▾ marks a band narrower than this mark; the band itself is drawn at its true width. │ marks 1090 MHz. Tap a band, or choose from the list.</p>`
      + `<div class="bp-ch" id="bp-ch" hidden></div><ol id="bp-list">${ORDER.map(i => `<li><button type="button" class="bp-e" data-i="${i}" aria-pressed="false">${esc(E[i][0])}</button></li>`).join('')}</ol>`
      + `<div class="bp-d" id="bp-detail" tabindex="-1" aria-live="polite">Choose an entry to see its plan rows, services and page references.</div>${table()}`
      + `<details class="sg-about"><summary>What this is, and what it isn’t</summary><ul>${LIM.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>`;
    if (tpl.content.querySelectorAll('.bp-e').length !== E.length) throw new Error('the chart could not be built');
    await new Promise(r => requestAnimationFrame(() => r()));
    if (!alive()) return;
    if (left() < 0) throw new Error(LATE);
    view.appendChild(tpl.content); view.hidden = false; draw();
    if (!view.querySelector('#bp-box svg')) throw new Error('the chart could not be built');
    // no ResizeObserver: the chart keeps its first width; one that throws is a failure
    if (typeof ResizeObserver === 'function') { S.ro = new ResizeObserver(guard(gen, draw)); S.ro.observe(view); }
    if (!alive()) return;
    if (left() < 0) throw new Error(LATE);   // construction, drawing and setup all inside the deadline
    clearTimeout(S.timer); S.state = 'ready'; btn.hidden = true;
    status.textContent = 'Shown: selected allocations from the plan. Not measurements.';
  } catch (e) {
    if (!alive()) return;
    fail(gen, e.message || 'the chart could not be built');
  }
}
view.addEventListener('click', ev => guard(S.gen, onClick)(ev));
view.addEventListener('keydown', ev => guard(S.gen, onKey)(ev));
function onClick(ev) {
  const t = ev.target, b = t.closest && t.closest('.bp-e,.bp-ch button');
  if (b) return select(+b.dataset.i, !b.classList.contains('bp-e'));
  if (!t.classList || !t.classList.contains('bp-hit')) return;
  const svg = t.ownerSVGElement, r = svg.getBoundingClientRect(), px = (ev.clientX - r.left) * svg.viewBox.baseVal.width / r.width, i = +t.dataset.h;
  const here = [...svg.querySelectorAll('.bp-hit')].filter(h => { const x0 = +h.getAttribute('x'); return E[+h.dataset.h][1] === E[i][1] && x0 <= px && px <= x0 + +h.getAttribute('width'); }).map(h => +h.dataset.h);
  if (here.length < 2) return select(i, true);
  const c = $('bp-ch'); c.innerHTML = 'More than one band is here: ' + here.map(j => `<button type="button" data-i="${j}">${esc(E[j][0])}</button>`).join(' '); c.hidden = false; c.querySelector('button').focus();
}
function onKey(ev) {
  const b = ev.target.closest && ev.target.closest('.bp-e'); if (!b || !/^Arrow(Left|Right|Up|Down)$/.test(ev.key)) return;
  const all = [...view.querySelectorAll('.bp-e')], k = all.indexOf(b) + (/Right|Down/.test(ev.key) ? 1 : -1);
  if (all[k]) { ev.preventDefault(); all[k].focus(); }
}
// tiles host (D-2): the same release, with the host's message; pagehide unchanged
const rel = m => {
  if (S.state === 'idle') return;
  retire(); clearView(); S.state = 'idle';
  btn.hidden = false; btn.disabled = false; btn.textContent = LABEL;
  status.textContent = m || 'Cleared when you left the page; open it again to show the chart.';
};
addEventListener('pagehide', () => rel());
window.__sgBandPlan = Object.freeze({ get state() { return S.state; }, open: t0 => { open(typeof t0 === 'number' ? t0 : performance.now()); }, pause: () => { if (S.state === 'loading' || S.state === 'building') rel('Stopped when you left this subject. Nothing was loaded; open it again to load.'); }, resume() {}, release: m => rel(m) });
})();
