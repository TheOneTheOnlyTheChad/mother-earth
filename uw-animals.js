/* Mother Earth · Unified Workspace — Stage 2.c internal proof: the Animals page arranged as a workspace (proof branch only).
 * Loaded only on animals.html?uw=proof; without it the page is the released page. No Animals module is changed and nothing is
 * recreated: the host adds
 *  - a proof banner and a section bar (Journeys · Corridor · Counts & assessment): buttons that scroll to a heading and focus it,
 *    never hash links, so no history entry is added and the #journey=<id> routes behave as released;
 *  - an explicit “None” control above the journey switches. It is pressed exactly when no journey switch reads on. Pressing it while
 *    a journey is on (or loading) presses that journey's own switch — the module's existing select(null) path: load aborted, replay
 *    stopped, objects cleared. It never switches a journey on and keeps no state of its own;
 *  - a class that gives the stage three columns from 1280 px (switches · globe and replay · published corridor). Below 1280 px the
 *    released layout is kept, including the phone rule that brings the globe into view once when a journey is switched on.
 * It dispatches no synthetic page events and calls no module function. */
(() => {
'use strict';
if (window.__uwAnimals) return;
const $ = id => document.getElementById(id);
const main = document.querySelector('main'), stage = $('an-stage'), panel = $('an-panel'), note = $('an-group-note');
if (!main || !stage || !panel || !note) return;
document.body.classList.add('uw-animals');
const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (html) e.innerHTML = html; return e; };

// ---------- banner and section bar (after the page's top line)
const top = main.querySelector('.an-top') || main.firstElementChild;
const banner = el('p', { class: 'uwa-banner' }, '<b>Internal proof (Unified Workspace Stage 2.c).</b> The Animals page arranged as a workspace; nothing removed. <a href="animals.html">Open the released Animals page</a>.');
const bar = el('nav', { class: 'uwa-bar', 'aria-label': 'On this page' });
const SECTIONS = [['Journeys', 'an-stage', 'an-group-h'], ['Corridor', 'cor-panel', 'cor-h'], ['Counts & assessment', 'an-census', 'cen-h']];
for (const [label, id, head] of SECTIONS) { if (!$(id)) continue; const b = el('button', { type: 'button', 'data-target': id }, label);
  b.addEventListener('click', () => { const h = $(head) || $(id); $(id).scrollIntoView({ block: 'start' }); if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); });
  bar.appendChild(b); }
top.after(banner, bar);

// ---------- explicit None (reads the switches; acts only through the active switch)
const switches = [...panel.querySelectorAll('button.an-tgl[data-journey]')];
const none = el('button', { type: 'button', id: 'uwa-none', class: 'uwa-none', 'aria-pressed': 'true', 'aria-describedby': 'an-group-note uwa-none-note' },
  '<span class="uwa-dot" aria-hidden="true"></span><span>None — all journeys off</span>');
const noneNote = el('p', { class: 'uwa-note', id: 'uwa-none-note' }, 'Choosing None, or pressing the journey that is on, switches it off.');
const active = () => switches.find(b => b.getAttribute('aria-checked') === 'true') || null;
const paint = () => { const v = String(!active()); if (none.getAttribute('aria-pressed') !== v) none.setAttribute('aria-pressed', v); };
none.addEventListener('click', () => { const a = active(); if (a) a.click(); paint(); });
note.after(none, noneNote);
// attribute writes are guarded (paint writes only on change) and the observer watches only the switches, never the None control
new MutationObserver(paint).observe(panel, { subtree: true, attributes: true, attributeFilter: ['aria-checked'] });
paint();

window.__uwAnimals = Object.freeze({ get none() { return none.getAttribute('aria-pressed') === 'true'; } });
})();
