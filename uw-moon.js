/* Mother Earth · Unified Workspace — Stage 2.b internal proof: the Moon page regrouped (proof branch only).
 * Loaded only on moon.html?uw=proof; without it the page is the released page. No Moon module is changed: this host MOVES existing
 * elements into labelled groups (ids, listeners and every code path stay the same) and adds:
 *  - a section bar (Surface · Spacecraft · Mission · Sources): buttons that scroll and focus, never hash links, so no history entry
 *    is added and Back to Earth's history.back() still returns to the Sky;
 *  - groups inside #mg-ctl (all of its controls stay inside it, so a globe failure still hides them as one group):
 *    Turn and zoom (beside the globe) · Lighting · Measured map, one at a time · Spacecraft on the globe · Tools for what is shown;
 *  - Sites and passes (the Apollo 11 and laser-pass containers, moved whole);
 *  - an Inspect column with every legend and reading (the globe keeps its released size at every width);
 *  - below 768 px: a one-line chooser that opens Lighting, Measured map and Spacecraft-on-the-globe as a modal sheet
 *    (inert background, Escape, focus returned); choosing closes it so the change is seen.
 * It dispatches no synthetic events and calls no module function. */
(() => {
'use strict';
if (window.__uwMoon) return;
const $ = id => document.getElementById(id);
const main = $('craft-main'), sec = $('moon-globe'), ctl = $('mg-ctl');
if (!main || !sec || !ctl) return;
document.body.classList.add('uw-moon');
const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (html) e.innerHTML = html; return e; };
const move = (dest, ids) => { for (const id of ids) { const n = typeof id === 'string' ? $(id) : id; if (n) dest.appendChild(n); } };
let gid = 0;
const group = (title, cls) => { const g = el('div', { class: 'uwm-g ' + (cls || ''), role: 'group', 'aria-labelledby': 'uwm-gh-' + (++gid) }); g.appendChild(el('p', { class: 'uwm-gh', id: 'uwm-gh-' + gid }, title)); return g; };

// ---------- banner and section bar (after the page heading)
const h2 = $('craft-h');
const banner = el('p', { class: 'uwm-banner' }, '<b>Internal proof (Unified Workspace Stage 2.b).</b> The Moon page regrouped; nothing removed. <a href="moon.html">Open the released Moon page</a>.');
const bar = el('nav', { class: 'uwm-bar', 'aria-label': 'On this page' });
const SECTIONS = [['Surface', 'moon-globe', 'mg-h'], ['Spacecraft', 'craft-view', 'craft-vh'], ['Mission', 'craft-missions', 'craft-mh'], ['Sources', 'craft-sources', 'craft-sh']];
for (const [label, id, head] of SECTIONS) { if (!$(id)) continue; const b = el('button', { type: 'button', 'data-target': id }, label);
  b.addEventListener('click', () => { const h = $(head) || $(id); $(id).scrollIntoView({ block: 'start' }); if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); });
  bar.appendChild(b); }
(h2.nextElementSibling && h2.nextElementSibling.tagName === 'P' ? h2.nextElementSibling : h2).after(banner, bar);
if ('IntersectionObserver' in window) {
  const seen = new Map(); const io = new IntersectionObserver(es => { for (const e of es) seen.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
    let best = null, r = 0; for (const [id, v] of seen) if (v > r) { r = v; best = id; }
    for (const b of bar.querySelectorAll('button')) { if (b.dataset.target === best) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); } }, { threshold: [0, 0.1, 0.25, 0.5] });
  for (const [, id] of SECTIONS) if ($(id)) io.observe($(id));
}

// ---------- groups inside #mg-ctl (nothing leaves #mg-ctl)
const cam = group('Turn and zoom', 'uwm-cam'); move(cam, ['mg-near', 'mg-far', 'mg-west', 'mg-east', 'mg-north', 'mg-south', 'mg-zin', 'mg-zout']);
const light = group('Lighting', 'uwm-light'); move(light, ['mg-lit', 'mg-earth']);
light.appendChild(el('p', { class: 'uwm-note' }, 'Opens evenly lit. “As seen from Earth now” appears only while lit; both are off and locked while a measured map is shown, and lighting comes back after.'));
const maps = group('Measured map — one at a time', 'uwm-maps'); move(maps, ['mg-height', 'mg-temp', 'mg-lend', 'mg-lamp', 'mg-minirf']);
maps.appendChild(el('p', { class: 'uwm-note' }, 'With none shown, the globe shows the appearance picture. The map shown stays until the next one is ready.'));
const craft = group('Spacecraft on the globe', 'uwm-craft'); move(craft, ['mg-lro']);
const tools = group('For the map shown', 'uwm-tools'); move(tools, ['mg-height-centre', 'mg-temp-centre', 'mg-temp-mode', 'mg-lend-pole', 'mg-lend-centre', 'mg-lamp-pole', 'mg-lamp-centre', 'mg-minirf-pole', 'mg-minirf-centre']);
const toolsNone = el('p', { class: 'uwm-note uwm-none' }, 'Show a measured map to read it at the centre.'); tools.appendChild(toolsNone);
// the chooser: a dialog holding Lighting, Measured map and Spacecraft on the globe. From 768 px it is shown in place (non-modal);
// below, a one-line button opens it as a modal sheet.
const pick = el('button', { type: 'button', id: 'uwm-pick', class: 'uwm-pick', 'aria-haspopup': 'dialog', 'aria-controls': 'uwm-choose' }, 'Choose: <span id="uwm-pick-now">Appearance</span>');
const dlg = el('dialog', { id: 'uwm-choose', class: 'uwm-choose', 'aria-labelledby': 'uwm-choose-h' });
const top = el('div', { class: 'uwm-sheet-top' }, '<h4 id="uwm-choose-h">Choose what the globe shows</h4><button type="button" id="uwm-close">Close</button>');
dlg.append(top, light, maps, craft);
ctl.append(cam, pick, dlg, tools);

// ---------- sites and passes (moved whole), inspect column (legends and readings)
const sites = group('Sites and passes', 'uwm-sites'); move(sites, ['mg-lroc-ctl', 'mg-pts-ctl']);
const inspect = el('div', { class: 'uwm-inspect', role: 'region', 'aria-label': 'Legend and readings' });
move(inspect, ['mg-lit-read', 'mg-height-leg', 'mg-height-read', 'mg-temp-leg', 'mg-temp-read', 'mg-lend-leg', 'mg-lend-read', 'mg-lamp-leg', 'mg-lamp-read',
  'mg-minirf-leg', 'mg-minirf-read', 'mg-both', 'mg-lro-read', 'mg-lroc-loc', 'mg-pts-both', 'mg-pts-leg', 'mg-pts-read']);
const inspectNone = el('p', { class: 'uwm-note uwm-none' }, 'Legends and readings appear here for what the globe shows.'); inspect.prepend(inspectNone);
ctl.after(sites, inspect);

// ---------- live labels: the chooser line, the "nothing to show" notes (driven by the modules' own attributes)
const NAMES = { 'mg-height': 'Height (LOLA)', 'mg-temp': 'Temperature (Diviner)', 'mg-lend': 'Neutron record (LEND)', 'mg-lamp': 'Far-UV albedo (LAMP)', 'mg-minirf': 'Radar CPR (Mini-RF)' };
const label = () => { const m = Object.keys(NAMES).find(id => $(id).getAttribute('aria-pressed') === 'true');
  const lit = $('mg-lit').getAttribute('aria-pressed') === 'true', earth = !$('mg-earth').hidden && $('mg-earth').getAttribute('aria-pressed') === 'true';
  const line = (m ? NAMES[m] : 'Appearance') + (m ? '' : lit ? (earth ? ' · as seen from Earth' : ' · lit as now') : ' · evenly lit') + ($('mg-lro').getAttribute('aria-pressed') === 'true' ? ' · LRO path' : '');
  if ($('uwm-pick-now').textContent !== line) $('uwm-pick-now').textContent = line;
  // assign only on change: writing .hidden always sets the attribute, which this observer watches (a loop otherwise)
  const setHidden = (e, v) => { if (e.hidden !== v) e.hidden = v; };
  setHidden(toolsNone, [...tools.querySelectorAll('button')].some(x => !x.hidden));
  setHidden(inspectNone, [...inspect.children].some(x => x !== inspectNone && !x.hidden)); };
let q = 0; new MutationObserver(() => { if (q) return; q = 1; queueMicrotask(() => { q = 0; label(); }); })
  .observe(sec, { subtree: true, attributes: true, attributeFilter: ['aria-pressed', 'hidden', 'disabled'] });
label();

// ---------- the sheet below 768 px; in place from 768 px
const phone = matchMedia('(max-width: 767px)');
// in place = the open attribute set directly (dialog.show() would run the dialog focusing steps and move focus on load)
const inPlace = () => { if (!dlg.open) dlg.setAttribute('open', ''); };
// narrowing to a phone collapses the in-place chooser into the closed sheet; focus inside it would be lost to <body>, so it moves to
// the chooser button that reopens it (found by the moon-lit EU2 resize check, GPT 2.b review)
const place = () => { if (phone.matches) { if (dlg.open && !dlg.matches(':modal')) { const had = dlg.contains(document.activeElement); dlg.removeAttribute('open'); if (had) pick.focus(); } }
  else { if (dlg.open && dlg.matches(':modal')) dlg.close(); inPlace(); } };
phone.addEventListener('change', place); place();
pick.addEventListener('click', () => { if (dlg.open) dlg.removeAttribute('open'); dlg.showModal(); const cur = dlg.querySelector('button[aria-pressed="true"]:not([disabled])') || dlg.querySelector('button:not([hidden]):not([disabled]):not(#uwm-close)'); if (cur) cur.focus(); });
$('uwm-close').addEventListener('click', () => dlg.close());
dlg.addEventListener('close', () => { if (!phone.matches) queueMicrotask(() => { if (!phone.matches) inPlace(); }); });
// choosing in the sheet closes it so the change is seen (the module handles the click first; focus returns to the chooser)
dlg.addEventListener('click', ev => { if (!dlg.matches(':modal')) return; if (ev.target === dlg) { dlg.close(); return; }
  const b = ev.target.closest('button'); if (b && b.id !== 'uwm-close') setTimeout(() => { if (dlg.open && dlg.matches(':modal')) dlg.close(); }, 0); });

window.__uwMoon = Object.freeze({ get sheetOpen() { return dlg.open && dlg.matches(':modal'); }, get phone() { return phone.matches; } });
})();
