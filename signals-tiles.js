/* Mother Earth · Signals viewer (tiles host). The default view of signals.html; signals.html?design=full is the full page
 * without this host (and the page a visitor gets if the host cannot load or start). D-1 and D-2 were reviewed as a flagged
 * preview (17 Dec 2026); the RC makes it the default. Every subject's released sections move, unchanged and in released
 * order, into one central viewer; "All sections, one page" links to the full page, and an anchor the host doesn't own (the
 * catalogue) goes there too. The host calls only the modules' exported open/pause/resume/release (or a released close)
 * and each loader's cancel; it never dispatches synthetic lifecycle events, never fetches subject data and never starts
 * sound. Status is derived from the modules' own state getters, on events (no timers, no polling). */
(() => {
'use strict';
if (window.__sgTiles) return;
const $ = id => document.getElementById(id);
const P = new URLSearchParams(location.search);
const CAP = Math.min(3, Math.max(1, parseInt(P.get('cap'), 10) || 3));   // at most 3 loaded subjects (Chad, 17 Dec); ?cap=1|2 exist only to test eviction
const FULL = a => 'signals.html?design=full' + (a ? '#' + a : '');         // the full page (no host): normal navigation and teardown
const st = g => { try { const o = g(); return o ? o : null; } catch (e) { return null; } };
const L = k => (window.__sgLoaders || {})[k];
// hosted subjects (D-2: all fourteen and the overview); views listed dependants first (pause and release in this order,
// resume in reverse). secs: the released sections a subject shows, in released order. Modules with a released close(msg)
// are adapted here (pause = close while loading; release = close); the others export pause/resume/release themselves.
const closer = (g, sg) => () => { const m = window[g]; return m && { pause() { const s = window[sg]; if (s && s.state === 'loading') m.close(LEFT); }, resume() {}, release(x) { m.close(x); } }; };
const V = (id, loader, g, sg) => ({ id, loader, mod: () => window[g], state: () => st(() => window[sg]) });
const VC = (id, loader, g, sg) => ({ id, loader, mod: closer(g, sg), state: () => st(() => window[sg]) });
const HOSTED = {
  overview: { secs: ['overview'], head: 'ov-h', label: 'At a glance', views: [
    { id: 'figure', loader: 'ov', mod: () => L('ov') && { pause() {}, resume() {}, release(m) { L('ov').release(m); } }, state: () => L('ov') ? { state: L('ov').state } : null }] },
  em: { sec: 'em', head: 'em-h', label: 'Beyond visible light', views: [
    { id: 'radar', loader: 's1', mod: () => window.__sgS1pair, state: () => st(() => window.__sgS1pairState) },
    { id: 'sentinel-2', loader: 's2', mod: () => window.__sgS2pair, state: () => st(() => window.__sgS2pairState) },
    { id: 'landsat', loader: 'em', mod: () => window.__sgLandsat, state: () => st(() => window.__sgLandsatState) }] },
  spectral: { sec: 'spectral', head: 'sf-h', label: 'Spectral fingerprints', views: [V('spectra', 'sf', '__sgSpectral', '__sgSpectralState')] },
  swell: { sec: 'swell', head: 'sw-h', label: 'Ocean swell', views: [VC('directions', 'swd', '__sgSwellDir', '__sgSwellDirState'),
    { id: 'observation', loader: null, mod: () => window.__signalsLife, state: () => st(() => window.__signals) }] },
  sound: { sec: 'sound', head: 'sd-h', label: 'Underwater sound', views: [
    { id: 'whole day', loader: 'sdd', mod: () => window.__sgSoundscape && { pause() { const s = window.__sgSoundscapeState; if (s && s.state === 'loading') window.__sgSoundscape.close(LEFT); },
        resume() {}, release(m) { window.__sgSoundscape.close(m); } }, state: () => st(() => window.__sgSoundscapeState) },
    { id: 'recording', loader: 'sound', mod: () => window.__sgSound, state: () => st(() => window.__sgSoundState) }] },
  calls: { sec: 'calls', head: 'sa-h', label: 'Animal calls', views: [V('recordings', 'sa', '__sgAnimals', '__sgAnimalsState')] },
  seismic: { sec: 'seismic', head: 'ss-h', label: 'Seismic waves', views: [VC('normal modes', 'nm', '__sgSeismicModes', '__sgSeismicModesState'),
    VC('two stations', 'sc', '__sgSeismicCompare', '__sgSeismicCompareState'), V('recording', 'ss', '__sgSeismic', '__sgSeismicState')] },
  infrasound: { sec: 'infrasound', head: 'si-h', label: 'Infrasound', views: [V('detections', 'si', '__sgInfrasound', '__sgInfrasoundState')] },
  schumann: { sec: 'schumann', head: 'sr-h', label: 'Schumann resonances', views: [VC('21 years', 'sl', '__sgSchumannLT', '__sgSchumannLTState'),
    V('days', 'sr', '__sgSchumann', '__sgSchumannState')] },
  magnetic: { sec: 'magnetic', head: 'sm-h', label: 'Magnetic field', views: [V('record', 'sm', '__sgMagnetic', '__sgMagneticState')] },
  ionosphere: { secs: ['glotec', 'ionosphere'], head: 'io-h', label: 'Ionosphere', views: [V('ionogram', 'io', '__sgIono', '__sgIonoState')] },
  solar: { sec: 'solar', head: 'sx-h', label: 'Solar X-rays', views: [V('record', 'sx', '__sgSolar', '__sgSolarState')] },
  radioastro: { sec: 'radioastro', head: 'mk-h', label: 'Radio sky', views: [V('image', 'mk', '__sgRadioAstro', '__sgRadioAstroState')] },
  gw: { sec: 'gw', head: 'gw-h', label: 'Gravitational waves', views: [
    { id: 'detector data', loader: 'gw', mod: () => window.__sgGw, state: () => st(() => window.__sgGwState) }] },
  radio: { sec: 'radio', head: 'ra-h', label: 'Human-made radio', views: [V('band plan', 'bp', '__sgBandPlan', '__sgBandPlan'), V('diagrams', 'ra', '__sgRadio', '__sgRadio')] } };
for (const k in HOSTED) HOSTED[k].secs = HOSTED[k].secs || [HOSTED[k].sec];
const SUBJ = {}; for (const k in HOSTED) for (const s of HOSTED[k].secs) SUBJ[s] = k;   // section id -> subject
const LEFT = 'Stopped when you left this subject. Nothing was loaded; open it again to load.';
const EVICT = 'Released to keep at most ' + CAP + ' subject' + (CAP > 1 ? 's' : '') + ' loaded. Nothing is loaded or playing; open it again to reload.';
// all 14 subjects, stable order and grouping (7 + 7); unported tiles link to the released full page
const O = ['obs', 'Observed'], M = ['mod', 'Modelled'], R = ['ref', 'Reference'];
const TILES = [
  ['l', 'Light and materials', '1', 'em', 'Beyond visible light', [[O, 'Image · 25 Nov 2025']], 'Cape Town in four measured views from one overpass'],
  ['l', 'Light and materials', '2', 'spectral', 'Spectral fingerprints', [[R, 'Laboratory spectra']], 'How three materials reflect light, band by band'],
  ['l', 'Ocean', '3', 'swell', 'Ocean swell', [[O, 'Replay · 18–25 Oct 2026']], 'A week of wave energy at one buoy'],
  ['l', 'Ocean', '4', 'sound', 'Underwater sound', [[O, 'Recording · 15 Nov 2020']], 'One minute under the sea, at its own speed'],
  ['l', 'Ocean', '5', 'calls', 'Animal calls', [[O, 'Recordings · four']], 'Four marine voices, each labelled with its processing'],
  ['l', 'Solid Earth and air', '6', 'seismic', 'Seismic waves', [[O, 'Recording · 6 Feb 2023']], 'An earthquake arriving at Sutherland, and Earth ringing'],
  ['l', 'Solid Earth and air', '7', 'infrasound', 'Infrasound', [[O, 'Detections · Feb 2013']], 'Air pressure waves below hearing, at one station'],
  ['r', 'Fields and upper air', '8', 'schumann', 'Schumann resonances', [[O, 'Records · Feb 2023; 1994–2014']], 'The resonant cavity between ground and ionosphere'],
  ['r', 'Fields and upper air', '9', 'magnetic', 'Magnetic field', [[O, 'Record · 10–12 May 2024']], 'A geomagnetic storm measured at Hermanus'],
  ['r', 'Fields and upper air', '9', 'ionosphere', 'Ionosphere', [[O, 'Ionogram · 2 May 2024 · Grahamstown'], [M, 'GloTEC frame · 15 Dec 2026 12:05 UTC · shown on the Earth page']],
    'One station’s radio echoes; the GloTEC model explained here and shown on the Earth page'],
  ['r', 'Sun and space', '10', 'solar', 'Solar X-rays', [[O, 'Replay · 11 Nov 2025']], 'An X5.1 flare in two X-ray bands'],
  ['r', 'Sun and space', '12A', 'radioastro', 'Radio sky', [[O, 'Image · one field']], 'The Galactic Centre at 1.28 GHz'],
  ['r', 'Sun and space', '12B', 'gw', 'Gravitational waves', [[O, 'Replay · 14 Sep 2015']], 'The first detection, in two detectors'],
  ['r', 'Human-made', '11', 'radio', 'Human-made radio', [[R, 'Explanation only']], 'How a 1090 MHz aircraft message is sent and decoded']];

const H = { active: null, mru: [], log: [], evictions: [], ever: new Set(), released: new Set() };
const say = m => { H.log.push([Math.round(performance.now()), m]); if (H.log.length > 200) H.log.shift(); };

// ---------- refuse to start if anything is already running (the host must never hide a live unported module)
const MODULE_GLOBALS = ['__sgSpectral', '__sgSwellDir', '__sgAnimals', '__sgSeismic', '__sgSeismicCompare', '__sgSeismicModes', '__sgInfrasound',
  '__sgSchumann', '__sgSchumannLT', '__sgMagnetic', '__sgIono', '__sgSolar', '__sgRadio', '__sgBandPlan', '__sgRadioAstro', '__sgOverview'];
const busy = () => !!document.querySelector('audio') || MODULE_GLOBALS.some(k => window[k]) || (window.__signals && window.__signals.state !== 'idle')
  || Object.values(window.__sgLoaders || {}).some(l => l.pending) || Object.values(HOSTED).some(s => s.views.some(v => { const x = v.state(); return x && x.state && x.state !== 'idle'; }));
const banner = msg => { const p = document.createElement('p'); p.className = 'st-banner'; p.setAttribute('role', 'status'); p.textContent = msg; $('sg-main').prepend(p); };
if (busy()) { banner('The signal viewer did not start because a section was already open. The page below is the full page, with every section.'); return; }

// ---------- build (in memory first, then one commit)
const main = $('sg-main'), lede = main.querySelector('.sg-lede'), cat = main.querySelector('.sg-cat');
const el = (t, a = {}, ...kids) => { const e = document.createElement(t); for (const k in a) { if (k === 'text') e.textContent = a[k]; else e.setAttribute(k, a[k]); } e.append(...kids); return e; };
const skip = el('div', { class: 'st-skip' },
  el('a', { href: '#st-viewer-h', id: 'st-skip-viewer', text: 'Skip to viewer' }), el('a', { href: '#st-choose', id: 'st-skip-choose', text: 'Choose a signal' }));
const bar = el('div', { class: 'st-bar' }, el('b', { text: 'Signals' }), el('span', { class: 'dim st-note', text: '14 subjects and an overview' }),
  el('a', { href: '#overview', id: 'st-glance', text: 'At a glance' }), el('a', { href: FULL(''), id: 'st-all', text: 'All sections, one page' }),
  el('a', { href: '#st-choose', class: 'st-jump', id: 'st-jump', text: 'Choose another signal ↓' }));
const viewer = el('section', { id: 'st-viewer', class: 'st-viewer', 'aria-labelledby': 'st-viewer-h' });
const vhead = el('div', { class: 'st-vhead' }, el('h2', { id: 'st-viewer-h', tabindex: '-1', text: 'Start here' }),
  el('span', { id: 'st-state', class: 'st-state', role: 'status', 'aria-live': 'polite' }));
const diag = el('details', { id: 'st-diag', class: 'st-diag' }, el('summary', { text: 'Details' }), el('div', { id: 'st-diag-body' }));
const welcome = el('div', { id: 'st-welcome', class: 'st-welcome' },
  el('p', { text: 'Pictures, sounds and records from real instruments, each with its date, place and limits. Choose a signal; nothing loads or plays until you press its Open button.' }),
  el('p', {}, el('a', { href: '#st-choose', class: 'st-cta', text: 'Choose a signal ↓' })),
  el('details', { class: 'st-key' }, el('summary', { text: 'Reading the tiles' }),
    el('ul', {}, el('li', {}, el('span', { class: 'st-chip obs', text: 'Observed' }), ' measured by an instrument'),
      el('li', {}, el('span', { class: 'st-chip mod', text: 'Modelled' }), ' a model’s estimate, informed by observations'),
      el('li', {}, el('span', { class: 'st-chip ref', text: 'Reference' }), ' laboratory reference or explanation'),
      el('li', { text: 'Image, Replay, Recording, Record: a dated historical example. None of these subjects is live.' }))));
viewer.append(vhead, welcome);
const choose = el('h2', { id: 'st-choose', class: 'st-choose', tabindex: '-1', text: 'Choose a signal' });
const rail = side => {
  const n = el('nav', { class: 'st-rail st-' + side, id: 'st-rail-' + side, 'aria-label': side === 'l' ? 'Signals: light, ocean, solid Earth and air' : 'Signals: fields and upper air, Sun and space, human-made' });
  let grp = '';
  for (const [s, g, num, a, name, entries, inv] of TILES) {
    if (s !== side) continue;
    if (g !== grp) { n.append(el('div', { class: 'st-grp', text: g })); grp = g; }
    const hosted = !!HOSTED[a];
    const t = el('a', { class: 'st-tile' + (hosted ? '' : ' st-out'), href: hosted ? '#' + a : FULL(a), 'data-s': a },
      el('span', { class: 'st-n', text: num }), el('span', { class: 'st-name', text: name }));
    for (const [[c, l], txt] of entries) t.append(el('span', { class: 'st-row' }, el('span', { class: 'st-chip ' + c, text: l }), el('span', { class: 'st-tm', text: txt })));
    t.append(el('span', { class: 'st-inv', text: inv }));
    if (!hosted) t.append(el('span', { class: 'st-out-note', text: 'Opens the full page' }));
    n.append(t);
  }
  return n;
};
const shell = el('div', { class: 'st-shell', id: 'st-shell' }, viewer, choose, rail('l'), rail('r'));
// the section's own explanatory introduction moves, unchanged, into an "About this signal" block placed after the viewer's
// stage and comparisons and before the credit line: reading order and visual order stay equal. Essential context stays
// with the experience, where it was released (GPT layout review L2): the dated tag line and the "Where:" line (instrument
// or recorder, place, and what the place is, e.g. "the recorder, not the source of any sound") never move.
const isWhere = c => c.classList.contains('sg-where') && /^\s*Where:/.test(c.textContent);
// D-2: only the leading paragraphs (before the first control, status or panel) move, and only in a section that has a
// stage to bring forward; a section that is explanation only (the GloTEC model note) stays exactly as released.
const keepP = c => c.classList.contains('sg-tags') || c.classList.contains('dim') || isWhere(c);
function aboutAfterStage(sec) {
  const kids = [...sec.children], intro = [];
  if (!sec.querySelector('button, .sg-load, .sg-ctl')) return;
  for (const c of kids) { if (/^H[1-6]$/.test(c.tagName)) continue; if (c.tagName !== 'P' || c.classList.contains('sg-ctl') || c.classList.contains('sg-status')) break; if (!keepP(c)) intro.push(c); }
  if (!intro.length) return;
  const credit = kids.filter(c => c.tagName === 'P' && c.classList.contains('dim')).pop();
  const box = el('div', { class: 'st-about' }, el('h4', { class: 'st-about-h', text: 'About this signal' }));
  for (const p of intro) box.append(p);
  if (credit) sec.insertBefore(box, credit); else sec.append(box);
}
// §1 reference places beside the picture (GPT layout review L1): the module's own eight places, offered as one compact
// list next to the view buttons. Choosing one presses the table's button for that place, so selection, marker, table
// row and caution text all come from the module's own select(); nothing new is fetched or computed. The table stays
// below as the evidence. Built once per loaded panel; the list always shows the table's selected row.
function placesGroup() {
  const view = $('em-view'), st = window.__sgLandsatState; let g = $('st-places');
  const tab = view && view.querySelector('.em-tab'), src = tab ? [...tab.querySelectorAll('tbody .em-pl')] : [];
  if (!st || st.state !== 'ready' || !src.length) { if (g) g.remove(); return; }
  if (!g || g._src !== src[0]) {
    if (g) g.remove();
    const s = el('select', { id: 'st-pl', class: 'st-pl' }, el('option', { value: '', text: 'Choose a place…' }));
    s.options[0].disabled = true;
    for (const b of src) s.append(el('option', { value: b.dataset.i, text: b.textContent }));
    s.addEventListener('change', () => { if (!live || s.value === '') return; const t = view.querySelector('.em-tab .em-pl[data-i="' + s.value + '"]'); if (t) t.click(); pickReadout(); });
    g = el('p', { id: 'st-places', class: 'st-places' }, el('label', { for: 'st-pl', class: 'st-places-h', text: 'Reference place (one of eight, from the table below)' }), s);
    g._src = src[0];
    const sel = view.querySelector('.em-sel'); if (sel) sel.after(g); else view.prepend(g);
  }
  placesPressed();
}
function placesPressed() {
  const s = $('st-pl'), on = document.querySelector('#em-view .em-tab tbody tr.on'); if (!s) return;
  const v = on ? on.dataset.i : ''; if (s.value !== v) s.value = v;
}
// the selected place's values for the active view, shown beside the picture. Read from the module's own table row
// and header text (no new data, no computation); the full eight-place table stays below. Rebuilt only when it changes.
// With no place chosen yet it says what to do (no initial place is chosen for the visitor).
const PICK = { natural: ['B2', 'B3', 'B4', 'Aerosol', 'Quality'], nir: ['B5', 'B4', 'B3', 'Aerosol', 'Quality'], swir: ['B7', 'B6', 'B4', 'Aerosol', 'Quality'], thermal: ['Surface temperature', 'Quality'] };
function pickReadout() {
  const view = $('em-view'), st = window.__sgLandsatState; if (!view) return;
  let box = $('st-pick'); const tab = view.querySelector('.em-tab'), row = tab && tab.querySelector('tbody tr.on');
  if (!st || st.state !== 'ready' || !tab || !PICK[st.view]) { if (box) box.remove(); return; }
  if (!box) { box = el('div', { id: 'st-pick', class: 'st-pick', 'aria-live': 'polite' }); const fig = $('em-fig'); if (fig) fig.after(box); else view.append(box); }
  if (!row) { if (box.dataset.key !== 'none') { box.dataset.key = 'none'; box.textContent = ''; box.append(el('p', { class: 'st-pick-h st-pick-none', text: 'No place marked yet. Choose a reference place to mark its 30 m pixel on the picture and show its values here.' })); } return; }
  const heads = [...tab.querySelectorAll('thead th')].map(h => h.textContent.replace(/\s+/g, ' ').trim()), cells = [...row.children].map(c => c.textContent.replace(/\s+/g, ' ').trim());
  const rows = PICK[st.view].map(w => heads.findIndex(h => h.startsWith(w))).filter(i => i >= 0).map(i => [heads[i], cells[i]]);
  const key = st.view + '|' + cells[0] + '|' + rows.map(r => r.join('=')).join(';');
  if (box && box.dataset.key === key) return;
  box.dataset.key = key; box.textContent = '';
  box.append(el('p', { class: 'st-pick-h', text: cells[0] + ': values in this view (from the table below)' }));
  const dl = el('dl'); for (const [h, v] of rows) dl.append(el('dt', { text: h }), el('dd', { text: v })); box.append(dl);
}
// the sticky page header covers the top of the window: keep the subject bar fully visible below it
function toBar() {
  const hd = document.querySelector('header.top'), hb = hd ? hd.getBoundingClientRect().bottom : 0;
  const y = bar.getBoundingClientRect().top + scrollY - Math.max(0, hb) - 6;
  scrollTo({ top: Math.max(0, y), behavior: 'instant' });
}
// F1 (GPT layout review): the picture's height is capped to the window below the header, but where it sits depends on
// the page above it. After the visitor presses Open, once the picture is first drawn, the page moves (once, the least
// distance) so the whole picture is on screen below the header, unless the visitor has scrolled in the meantime.
// Later view switches, returns and resizes do not move the page: there it is only a height cap.
let fit = null;
function fitStage() {
  if (fit === null || H.active !== 'em') return; const st = window.__sgLandsatState, f = $('em-fig');   // 0 is a pending position (GPT recheck note 2)
  if (!st || st.state !== 'ready' || !f || f.hidden || st.vstate !== 'ready') return;
  const y0 = fit; fit = null; if (Math.abs(scrollY - y0) > 2) return;
  const hd = document.querySelector('header.top'), hb = hd ? Math.max(0, hd.getBoundingClientRect().bottom) : 0, r = f.getBoundingClientRect();
  if (r.top >= hb + 4 && r.bottom <= innerHeight - 4) return;
  const dy = Math.min(r.bottom - (innerHeight - 8), r.top - (hb + 8));
  if (dy > 0) scrollTo({ top: scrollY + dy, behavior: 'instant' });
}
// ---------- setup: everything from the first DOM change to the first route runs under one guard; any failure puts the
// released page back exactly as it was (original order, visibility and classes; host additions removed; handlers inert)
let live = false;
const ORIG = [...main.children].map(c => [c, c.hidden, c.classList.contains('st-subject'), c.dataset.stParked]);
const BODY = [...document.body.classList], TITLE = document.title, ADDED_TABINDEX = new Set();
let mo = null, raf = 0;
const SECKIDS = {}; for (const id in SUBJ) { const s = $(id); if (s) SECKIDS[id] = [s, [...s.children]]; }
const OVB = $('ov-box'), OVOPEN = OVB ? OVB.open : false;
function undo(e) {
  live = false; if (mo) mo.disconnect(); if (raf) { cancelAnimationFrame(raf); raf = 0; }
  for (const id in SECKIDS) { const [s, kids] = SECKIDS[id]; for (const c of kids) s.append(c); for (const a of s.querySelectorAll('.st-about')) a.remove(); s.classList.remove('st-' + SUBJ[id]); }
  if (OVB) OVB.open = OVOPEN;
  for (const id of ['st-places', 'st-pick']) { const n = $(id); if (n) n.remove(); }
  for (const n of [skip, bar, shell]) if (n.parentNode) n.remove();
  for (const [c, hid, sub, parked] of ORIG) {
    main.append(c); c.hidden = hid; c.classList.toggle('st-subject', sub);
    if (parked === undefined) delete c.dataset.stParked; else c.dataset.stParked = parked;
  }
  document.body.className = BODY.join(' '); document.title = TITLE;
  for (const h of ADDED_TABINDEX) h.removeAttribute('tabindex');
  try { delete window.__sgTiles; } catch (x) { /* frozen */ }
  banner('The signal viewer could not start (' + ((e && e.message) || 'error') + '), so this is the full page, with every section.');
}
try {
  for (const id in SUBJ) if (!$(id)) throw new Error('missing section ' + id);
  // commit: hosted sections move into the viewer in released order (moving keeps every listener); everything else in main
  // (the lede and the catalogue, which the tiles replace) is hidden, not removed
  for (const [c] of ORIG) if (SUBJ[c.id]) { c.hidden = true; c.classList.add('st-subject', 'st-' + SUBJ[c.id]); viewer.append(c); }
  for (const id in SECKIDS) aboutAfterStage(SECKIDS[id][0]);
  if (OVB) OVB.open = true;   // the overview's released disclosure is open inside its own subject (closing it still stops a load)
  for (const [c] of ORIG) if (!c.classList.contains('st-subject') && c !== lede) { c.hidden = true; c.dataset.stParked = '1'; }
  if (lede) lede.hidden = true;
  viewer.append(diag);
  document.body.prepend(skip); main.prepend(bar, shell);
  document.body.classList.add('st-on', 'st-home');
// ---------- state and status (derived from the modules' own getters; no timers)
const vstate = v => { const x = v.state(); if (!x) return 'not loaded'; const s = x.state; if (s === 'idle' || !s) return 'not loaded';
  if (s === 'loading' || s === 'building') return 'loading'; if (s === 'failed') return 'failed'; return x.paused ? 'paused' : 'ready'; };
const loaded = k => HOSTED[k].views.some(v => { const s = vstate(v); return s !== 'not loaded' && s !== 'failed'; }) || HOSTED[k].views.some(v => { const l = L(v.loader); return l && l.pending; });
const playing = () => [...document.querySelectorAll('audio')].filter(a => !a.paused).length;
const fmt = s => { const m = Math.floor(s / 60), r = Math.floor(s % 60); return m + ':' + String(r).padStart(2, '0'); };
function statusText(k) {
  if (!k) return '';
  const vs = HOSTED[k].views.map(v => [v, vstate(v), L(v.loader)]);
  if (vs.some(([, , l]) => l && l.pending) || vs.some(([, s]) => s === 'loading')) return 'Loading…';
  if (playing()) return 'Playing';
  const up = vs.filter(([, s]) => s === 'ready' || s === 'paused').length, bad = vs.filter(([, s]) => s === 'failed').length;
  if (!up && bad) return 'Couldn’t load: see below';
  if (!up) return H.released.has(k) ? 'Released: open again to reload' : 'Not loaded';
  if (k === 'sound') { const s = window.__sgSoundState; if (s && s.hasAudio && s.position > 0) return 'Paused at ' + fmt(s.position); }
  return bad ? 'Ready; one part couldn’t load: see below' : 'Ready';
}
function diagnose() {
  const b = $('st-diag-body'); if (!b || !$('st-diag').open) return;
  const rows = Object.keys(HOSTED).map(k => k + ': ' + HOSTED[k].views.map(v => v.id + ' ' + vstate(v) + (L(v.loader) && L(v.loader).pending ? ' (code loading)' : '')).join(', '));
  b.textContent = ''; for (const r of [...rows, 'Loaded subjects (most recent first): ' + (H.mru.filter(loaded).join(', ') || 'none') + ' · cap ' + CAP,
    'Audio elements: ' + document.querySelectorAll('audio').length + ', playing: ' + playing()]) b.append(el('div', { text: r }));
}
const track = () => { for (const k in HOSTED) if (loaded(k)) { H.ever.add(k); H.released.delete(k); } };
const refresh = () => { if (!live || raf) return; raf = requestAnimationFrame(() => { raf = 0; if (!live) return; track(); enforceCap(); if (H.active === 'em') { placesGroup(); pickReadout(); fitStage(); } const t = statusText(H.active); const s = $('st-state'); if (s.textContent !== t) s.textContent = t; diagnose(); }); };
$('st-diag').addEventListener('toggle', () => { if (live) diagnose(); });
mo = new MutationObserver(refresh);
document.addEventListener('sg:landsat', refresh);
for (const ev of ['play', 'pause', 'ended', 'emptied']) document.addEventListener(ev, refresh, true);

// ---------- lifecycle (exported functions only)
function pauseSubject(k, msg) {
  for (const v of HOSTED[k].views) { const l = L(v.loader); if (l && l.pending) { l.cancel(msg || LEFT); say(`cancel loader ${v.loader}`); } }
  for (const v of HOSTED[k].views) { const m = v.mod(); if (m && m.pause) { try { m.pause(); say(`pause ${k}/${v.id}`); } catch (e) { say(`pause ${k}/${v.id} threw ${e.message}`); } } }
}
function resumeSubject(k) {
  for (const v of [...HOSTED[k].views].reverse()) { const m = v.mod(); if (m && m.resume) { try { m.resume(); say(`resume ${k}/${v.id}`); } catch (e) { say(`resume ${k}/${v.id} threw ${e.message}`); } } }
}
function releaseSubject(k, msg) {
  for (const v of HOSTED[k].views) { const l = L(v.loader); if (l && l.pending) l.cancel(msg); }
  for (const v of HOSTED[k].views) { const m = v.mod(); if (m && m.release) { try { m.release(msg); } catch (e) { say(`release ${k}/${v.id} threw ${e.message}`); } } }
  H.evictions.push({ k, t: Math.round(performance.now()) }); H.released.add(k); say(`release ${k}`);
}
function enforceCap() {
  const live = H.mru.filter(loaded);
  while (live.length > CAP) { const k = live.pop(); if (k === H.active) break; releaseSubject(k, EVICT); }
}
function setTiles(k) { for (const t of document.querySelectorAll('.st-tile')) { if (t.dataset.s === k) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); } }
function show(k, focus) {
  if (k === H.active) { if (focus) focusHead(k); return; }
  const prev = H.active;
  track();
  if (prev) { pauseSubject(prev); for (const id of HOSTED[prev].secs) $(id).hidden = true; mo.disconnect(); }
  H.active = k; setTiles(k);
  $('st-welcome').hidden = !!k;
  if (k) {
    H.mru = [k, ...H.mru.filter(x => x !== k)];
    for (const id of HOSTED[k].secs) { const s = $(id); s.hidden = false; mo.observe(s, { subtree: true, childList: true, characterData: true }); }
    resumeSubject(k); enforceCap();
    $('st-viewer-h').textContent = HOSTED[k].label; document.title = HOSTED[k].label + ' · Signals · Mother Earth';
  } else { $('st-viewer-h').textContent = 'Start here'; document.title = 'Signals · Mother Earth'; }
  document.body.classList.toggle('st-home', !k);
  say(`show ${k || 'welcome'}`); refresh();
  if (focus) focusHead(k);
}
function focusHead(k) { const h = k ? $(HOSTED[k].head) : $('st-viewer-h'); if (!h) return; if (!h.hasAttribute('tabindex')) { h.setAttribute('tabindex', '-1'); ADDED_TABINDEX.add(h); } h.focus({ preventScroll: true }); toBar(); }
function route(focus) {
  const a = decodeURIComponent(location.hash.slice(1));
  if (!a || a === 'st-viewer-h') return show(null, focus && !!a);
  if (a === 'st-choose') return;   // the subject jump: handled by the browser; focus moves to the heading below
  if (HOSTED[a] && HOSTED[a].secs[0] !== a && $(a)) { show(a, false); if (focus) goTo($(a).querySelector('h2, h3') || $(a)); return; }   // #ionosphere: the ionogram, as on the released page
  if (HOSTED[a]) return show(a, focus);
  // D-2: an anchor inside a hosted section (e.g. #glotec, a table or figure id) opens its subject and goes to it
  const t = $(a), s = t && t.closest('.st-subject');
  if (s && SUBJ[s.id]) { show(SUBJ[s.id], false); if (focus) goTo(t); return; }
  location.replace(FULL(a));       // any other released anchor (the catalogue): the released full page, which owns it
}
function goTo(t) {
  if (!t.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA|SUMMARY)$/.test(t.tagName)) { t.setAttribute('tabindex', '-1'); ADDED_TABINDEX.add(t); }
  t.focus({ preventScroll: true });
  const hd = document.querySelector('header.top'), hb = hd ? Math.max(0, hd.getBoundingClientRect().bottom) : 0;
  scrollTo({ top: Math.max(0, t.getBoundingClientRect().top + scrollY - hb - 8), behavior: 'instant' });
}
addEventListener('hashchange', () => { if (live) route(true); });
// a restored page (Back from the full page, bfcache): the modules released themselves on pagehide; show the truth and
// put focus where the visitor was; nothing resumes sound or revives a request
addEventListener('pageshow', e => { if (!live || !e.persisted) return; say('restored from bfcache');
  for (const k of H.ever) if (!loaded(k)) H.released.add(k); route(true); refresh(); });
for (const id of ['st-skip-viewer', 'st-skip-choose', 'st-jump']) $(id).addEventListener('click', ev => { if (!live) return;
  const t = id === 'st-skip-viewer' ? (H.active ? $(HOSTED[H.active].head) : $('st-viewer-h')) : $('st-choose');
  ev.preventDefault(); if (!t.hasAttribute('tabindex')) { t.setAttribute('tabindex', '-1'); ADDED_TABINDEX.add(t); } t.focus({ preventScroll: true }); if (id === 'st-skip-viewer') toBar(); else t.scrollIntoView({ block: 'start' }); });
{ const eo = $('em-open'); if (eo) eo.addEventListener('click', () => { if (live) fit = scrollY; }); }   // F1: Open pressed
document.querySelector('.st-cta').addEventListener('click', ev => { if (!live) return; ev.preventDefault(); const t = $('st-choose'); t.focus({ preventScroll: true }); t.scrollIntoView({ block: 'start' }); });
live = true;
route(!!location.hash);

window.__sgTiles = Object.freeze({ get active() { return H.active; }, get mru() { return H.mru.slice(); }, get cap() { return CAP; },
  get log() { return H.log.map(x => x.slice()); }, get evictions() { return H.evictions.map(e => ({ ...e })); }, get released() { return [...H.released]; }, get status() { return $('st-state').textContent; },
  loaded: k => loaded(k), state: k => HOSTED[k].views.map(v => [v.id, vstate(v)]), playing });
} catch (e) { undo(e); return; }
})();
