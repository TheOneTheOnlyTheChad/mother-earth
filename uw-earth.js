/* Mother Earth · Unified Workspace — Stage 2.d internal proof: one visible layer state in both entry points (proof branch only).
 * Loaded only on index.html?uw=proof (or /?uw=proof); without it the page is the released page. No Earth module is changed and
 * nothing is recreated. The host adds, and writes only, its own nodes (data-uw):
 *  - P1 a proof banner at the top of the Layers panel and of the Readings sheet;
 *  - P2 under each Layers-panel row, a state line for that layer, and P3 the same line under the layer's switch on its card. The line is
 *    READ from the layer's existing authority and never kept here: the switch's aria-checked / aria-busy, the Key's drawn list
 *    (ME.keyState().drawn — the same tally the legend and "Key · N layers" use) and the card's own state word, quoted as written.
 *    States: Off · Loading · On the globe · On — nothing drawn (the card says why). An off layer with a reading card says that the
 *    reading stays on its card;
 *  - P4 "Show its card" under each row: closes the panel, opens the Readings sheet if it is collapsed, scrolls to the card and focuses
 *    its heading. It switches nothing and adds no hash or history entry;
 *  - P5 "Readings only — no map layer" at the end of the panel: Kp, CO₂ and sea ice with their cards' state words and "Show its card".
 *    No switch is added for them.
 * Rows, groups, labels, mirroring, "Switch everything off", the panel's focus and Escape are the released layers.js. The host presses
 * nothing, dispatches no synthetic page events and calls only the read-only ME.keyState() and ME.layers.state(). */
(() => {
'use strict';
if (window.__uwEarth) return;
const $ = id => document.getElementById(id);
const panel = $('layers-panel'), list = $('layers-list'), sheetScroll = $('sheet-scroll');
if (!panel || !list || !sheetScroll || !window.ME || !ME.layers || !ME.keyState) return;
document.body.classList.add('uw-earth');
const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); e.setAttribute('data-uw', ''); if (html) e.innerHTML = html; return e; };
const norm = s => (s || '').replace(/\s+/g, ' ').trim();

// what the Key calls each layer (index.html drawnLayers(): data layers by key, then daynight, oceanheat, nightlights, the sheet layers, orbital:<group>)
const KEY = { '#tgl-usgs': 'usgs', '#tgl-firms': 'firms', '#tgl-ships': 'ships', '#tgl-forest': 'forest', '#tgl-drifters': 'drifters', '#tgl-plastic': 'plastic',
  '#tgl-air': 'aircraft', '#tgl-airdots': 'airdots', '#tgl-nl': 'nightlights', '#tgl-dustrgb': 'dustrgb', '#tgl-oh': 'oceanheat', '#tgl-wind': 'wind', '#tgl-soil': 'soil',
  '#tgl-night': 'daynight', '#orb-tgls [data-g="payload"]': 'orbital:payload', '#orb-tgls [data-g="rocket_body"]': 'orbital:rocket_body', '#orb-tgls [data-g="debris"]': 'orbital:debris' };
const READINGS = [['card-swpc', 'Kp index'], ['card-co2', 'CO₂'], ['card-seaice', 'Sea ice']];
// each switch's own state word on its card (the optional overlays sit inside one outer card, so the nearest .state would be wrong);
// day/night and ocean heat have no state word of their own
const STATE_ID = { '#tgl-usgs': 's-usgs', '#tgl-firms': 's-firms', '#tgl-ships': 's-ships', '#tgl-forest': 's-forest', '#tgl-drifters': 's-drifters', '#tgl-plastic': 's-plastic',
  '#tgl-soil': 's-soil', '#tgl-dustrgb': 's-dustrgb', '#tgl-wind': 's-wind', '#tgl-air': 's-air', '#tgl-airdots': 's-airdots', '#tgl-nl': 's-nl' };
// the switch's own card: a reading card (.card) or an overlay block (.ovl) inside the optional-layers card
const cardOf = t => t && t.closest('.ovl, .card');

// ---------- one reading of a layer's state, from its authority only
function layerState(sel, drawn) {
  const t = document.querySelector(sel); if (!t) return null;
  const card = cardOf(t), stateEl = STATE_ID[sel] ? $(STATE_ID[sel]) : null, word = stateEl ? norm(stateEl.textContent) : '';
  const on = t.getAttribute('aria-checked') === 'true', busy = t.getAttribute('aria-busy') === 'true', isDrawn = drawn.includes(KEY[sel]);
  // "its reading stays" only where the card shows a number while the layer is off (the core reading cards); never for an overlay
  const v = card && card.classList.contains('card') ? card.querySelector(':scope > .value') : null, num = v && v.querySelector('[id^="v-"]'), reading = !!num && /\d/.test(num.textContent);   // the card's number (v-<layer>), not its label
  const s = !on ? (busy ? 'loading' : 'off') : busy ? 'loading' : isDrawn ? 'drawn' : 'nothing';
  return { s, word, reading, card };
}
const ROW_TEXT = { off: 'Off', loading: 'Loading', drawn: 'On the globe', nothing: 'On — nothing drawn; its card says why' };
const CARD_TEXT = { off: 'Off the globe', loading: 'Loading', drawn: 'On the globe', nothing: 'On — nothing drawn; the state above says why' };
const rowLine = st => ROW_TEXT[st.s] + (st.s === 'off' && st.reading ? ' · its reading stays on its card' : '') + (st.word && !/^(off|loading)$/i.test(st.word) ? ` · card: “${st.word}”` : '');
const cardLine = st => CARD_TEXT[st.s] + (st.s === 'off' && st.reading ? ' — the reading on this card stays' : '');

// ---------- P4: show a card (view and focus only)
function showCard(card) {
  if (!card) return;
  if (!panel.hidden) { const x = $('layers-close'); if (x) x.click(); }   // the released close (layers.js): panel hidden, aria-expanded false
  const sb = $('sheet-btn'); if (sb && sb.getAttribute('aria-expanded') === 'false') sb.click();   // the released sheet toggle
  const h = card.querySelector('.head .name, .ovl-h') || card;
  if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1');
  card.scrollIntoView({ block: 'start' }); h.focus({ preventScroll: true });
}

// ---------- P1 banners
const ban = () => el('p', { class: 'uwe-banner' }, '<b>Internal proof (Unified Workspace Stage 2.d).</b> One layer state shown in Layers and on each card; nothing removed. <a href="index.html">Open the released page</a>.');
panel.querySelector('.lp-head').after(ban());
sheetScroll.prepend(ban());

// ---------- P2 + P4 under each row; P3 on each card
const rows = [...list.querySelectorAll('[data-for]')];
const rowParts = rows.map((r, i) => { const sel = r.dataset.for, id = 'uwe-rs-' + i;
  const wrap = el('div', { class: 'uwe-rowst' }), line = el('span', { class: 'uwe-st', id }), go = el('button', { type: 'button', class: 'uwe-go' }, 'Show its card');
  go.setAttribute('aria-label', 'Show the card for ' + norm(r.querySelector('.t').textContent));
  go.addEventListener('click', () => showCard(cardOf(document.querySelector(sel))));
  wrap.append(line, go); r.after(wrap);
  r.setAttribute('aria-describedby', id);   // the row had none (layers.js builds it without one)
  return { sel, line }; });
// card lines: one per switch; the three orbital switches share one line after their group
const cardParts = [];
for (const sel of Object.keys(KEY)) { if (sel.startsWith('#orb-tgls')) continue; const t = document.querySelector(sel); if (!t) continue;
  const line = el('p', { class: 'uwe-cardst', id: 'uwe-cs-' + t.id }); t.after(line); cardParts.push({ sels: [sel], line, labels: null }); }
{ const g = $('orb-tgls'); if (g) { const line = el('p', { class: 'uwe-cardst', id: 'uwe-cs-orb' }); g.after(line);
  cardParts.push({ sels: ['#orb-tgls [data-g="payload"]', '#orb-tgls [data-g="rocket_body"]', '#orb-tgls [data-g="debris"]'], line, labels: ['Payloads', 'Rocket bodies', 'Debris'] }); } }

// ---------- P5 readings-only group
const rg = el('div', { class: 'uwe-readings' }, '<div class="lp-g">Readings only — no map layer</div>');
const readParts = READINGS.map(([cid, label]) => { const card = $(cid); if (!card) return null;
  const wrap = el('div', { class: 'uwe-rowst uwe-read' }), name = el('span', { class: 'uwe-rname' }, label), line = el('span', { class: 'uwe-st' }), go = el('button', { type: 'button', class: 'uwe-go' }, 'Show its card');
  go.setAttribute('aria-label', 'Show the card for ' + label); go.addEventListener('click', () => showCard(card));
  wrap.append(name, line, go); rg.appendChild(wrap); return { card, line }; }).filter(Boolean);
($('layers-off') || list).before(rg);

// ---------- paint: written only on change, so the observer below never feeds itself
const put = (node, text) => { if (node.textContent !== text) node.textContent = text; };
function paint() {
  let drawn = []; try { drawn = ME.keyState().drawn || []; } catch (e) { }
  for (const p of rowParts) { const st = layerState(p.sel, drawn); put(p.line, st ? rowLine(st) : ''); }
  for (const p of cardParts) { const sts = p.sels.map(s => layerState(s, drawn));
    put(p.line, p.labels ? sts.map((st, i) => st ? p.labels[i] + ': ' + CARD_TEXT[st.s] : '').filter(Boolean).join(' · ') : sts[0] ? cardLine(sts[0]) : ''); }
  for (const p of readParts) { const w = norm((p.card.querySelector('.state') || {}).textContent); put(p.line, 'Reading only' + (w ? ` · card: “${w}”` : '')); }
}
let queued = false; const later = () => { if (queued) return; queued = true; Promise.resolve().then(() => { queued = false; paint(); }); };
const mine = n => !!(n && (n.nodeType === 1 ? n : n.parentElement) && (n.nodeType === 1 ? n : n.parentElement).closest('[data-uw]'));
const mo = new MutationObserver(ms => { if (ms.some(m => !mine(m.target))) later(); });
mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['aria-checked', 'aria-busy', 'disabled'] });
// the drawn list changes when the page renders: it repaints "Key · N layers" and the legend line; card state words change in place
for (const n of [$('key-n'), $('leg-line'), ...document.querySelectorAll('.card .state, .ovl .state')]) if (n) mo.observe(n, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['hidden'] });
paint();

window.__uwEarth = { version: 'stage-2d-proof-1', state: () => ({ rows: rowParts.map(p => [p.sel, p.line.textContent]), cards: cardParts.map(p => [p.line.id, p.line.textContent]), readings: readParts.map(p => [p.card.id, p.line.textContent]) }) };
})();
