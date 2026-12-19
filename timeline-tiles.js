/* Timeline viewer (tiles host), preview; timeline.html?design=full is the released page. Layout only, per
 * TIMELINE-LAYOUT-ASSESSMENT rev 2 (D1–D10 accepted 19 Dec 2026): the released axis section and the four list sections are
 * moved whole; tiles only choose which list shows under the axis; timeline.js keeps every date, window, entry and history
 * decision and calls this host only through window.ME_TL (sync, expose, inline, place, axis, fail). */
(() => {
'use strict';
if (window.__tvTiles) return;
const W = window, D = document, $ = id => D.getElementById(id);
const LISTS = [   // tile id = the released section id; name; chip; the tile's own line (counts and kinds only, never a date span)
  ['dated', 'Mass extinctions', 'Dated', n => `${n} entries · the conventional Big Five on the ICS chart`, '.card'],
  ['finds', 'Humans and human relatives', 'Dated finds', n => `${n} dated finds · one row each`, '.card'],
  ['shelf', 'Dates without a year', 'Year unstated', n => `${n} account${n === 1 ? '' : 's'} · year unstated`, '.card'],
  ['changes', 'What changed', 'Records', (n, r) => `${n} revisions${r ? ' · latest ' + r : ''}`, 'section.rel']];
const IDS = LISTS.map(l => l[0]);
const INLINE = W.matchMedia('(min-width:721px) and (max-width:1199px)');
const moved = [], made = [];
let cur = 'dated', all = false, dead = false, detail = null, slot = null, mo = null;

const el = (tag, attrs = {}, html = '') => { const e = D.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); e.innerHTML = html; return e; };
const move = (node, parent, before = null) => { moved.push([node, node.parentNode, node.nextSibling]); parent.insertBefore(node, before); };
const listOf = node => { const s = node && node.closest && node.closest('section'); let x = s; while (x && !IDS.includes(x.id)) x = x.parentElement && x.parentElement.closest('section'); return x ? x.id : null; };
const sameState = t => ({ ...(history.state || {}), tile: t });

function select(t, how = {}) {
  if (!IDS.includes(t)) t = 'dated';
  cur = t;
  for (const id of IDS) { const s = $(id); if (s) s.hidden = !all && id !== t; }
  for (const a of D.querySelectorAll('.tv-tile')) a.setAttribute('aria-current', String(a.dataset.v === t));
  if (how.merge) {   // keep the URL and every released state field; only `tile` is added (GPT recheck, clarification 1)
    const keep = how.url || location.href;
    try { history.replaceState(sameState(t), '', keep); } catch (_) {}
  }
  updFull(); chip();
  if (how.focus) { const h = $(t) && $(t).querySelector('h2,h3'); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); } }
  if (how.say) say('Showing: ' + LISTS.find(l => l[0] === t)[1] + '.');
}
function chip() {   // "entry open" on the tile whose list holds the open entry's card
  const art = $('d-body') && $('d-body').firstElementChild, open = detail && !detail.hidden && art ? listOf($('card-' + art.id)) : null;
  for (const a of D.querySelectorAll('.tv-tile')) { const g = a.querySelector('.tv-g'), l = LISTS.find(x => x[0] === a.dataset.v); g.textContent = open === a.dataset.v ? 'entry open' : l[2]; }
  updFull();
}
const say = m => { const l = $('tv-live'); if (!l) return; l.textContent = ''; setTimeout(() => { l.textContent = m; }, 30); };
function fullUrl() {
  const q = location.search.slice(1).split('&').filter(x => x && !/^design(=|$)/.test(x)); q.push('design=full');
  return location.pathname + '?' + q.join('&') + location.hash;   // tile, entry, card and change fragments are released ids
}
const updFull = () => { const a = $('tv-full'); if (a) a.setAttribute('href', fullUrl()); };
// a history step onto a tile fragment lets the browser's fragment handling drop the focus timeline.js just placed (as its
// focusSoon notes for entry links): put it back once, only if focus fell to <body> within that step
let lost = null; const onOut = e => { lost = [e.target, performance.now()]; }; D.addEventListener('focusout', onOut, true);
const keepFocus = () => setTimeout(() => { if (dead || !lost) return; const [n, t] = lost; lost = null;
  if ((!D.activeElement || D.activeElement === D.body) && n.isConnected && n.offsetParent && performance.now() - t < 600) n.focus({ preventScroll: true }); }, 0);
const entryOrChange = () => { const st = history.state; return !!(st && (st.entry || st.change)); };

// a fragment the released page knows: show its list first, then let the target be reached (no history entry from here)
function route(h, start) {
  if (h === 'all') { location.replace(fullUrl()); return; }
  if (IDS.includes(h)) { select(h, { merge: true }); if (!start) scrollTo(h); return; }
  const n = h ? $(h) : null, t = n ? listOf(n) : null;
  if (t) { select(t, { merge: true }); if (/^card-/.test(h) || /^rel-|^change-/.test(h)) { n.scrollIntoView({ block: 'start' }); if (n.hasAttribute('tabindex')) n.focus({ preventScroll: true }); } return; }   // as the browser does for a focusable target
  const ent = h && h.replace(/-(conv|debate)$/, '');
  const card = ent ? $('card-' + ent) : null;
  if (card) { select(listOf(card), { merge: true }); return; }
  if (start) select(history.state && history.state.tile || 'dated', { merge: !!(history.state && history.state.tile) });
}
const scrollTo = id => { const n = $(id); if (n) n.scrollIntoView({ block: 'start' }); };

// ---------- the hooks timeline.js calls (TIMELINE-LAYOUT-ASSESSMENT rev 2 §3.7)
const HOOKS = {
  sync(st) { if (!dead && st && IDS.includes(st.tile) && st.tile !== cur) select(st.tile); },   // never writes history
  expose(node) { if (dead || all) return; const t = listOf(node); if (t) select(t, { merge: true }); },   // into the state current NOW, URL kept
  inline() { return !dead && INLINE.matches; },
  place(d, mode) {
    if (dead) return;
    if (mode === 'inline') { if (d.parentNode !== slot) slot.appendChild(d); }
    else if (d.parentNode !== D.body) D.body.appendChild(d);
    try { history.replaceState(sameState(cur), '', location.href); } catch (_) {}   // an entry state remembers the list shown with it
    queueMicrotask(chip);
  },
  axis(a) { if (dead) return; const off = a.state === 'off'; if (off !== all) { all = off; D.body.classList.toggle('tv-all', all); select(cur); } },
  fail(err) { teardown('hook: ' + (err && err.message)); },
};

// ---------- teardown (rev 2 §3.7, six steps): hooks off; detail home; host state off; released mode; sections back; host nodes gone
function teardown(why) {
  if (dead) return; dead = true;
  if (W.ME_TL === HOOKS) W.ME_TL = null;
  if (mo) mo.disconnect(); D.removeEventListener('focusout', onOut, true);   // nothing of the host keeps working after retirement
  if (detail && detail.parentNode !== D.body) D.body.appendChild(detail);
  D.body.classList.remove('tv-on', 'tv-all');
  for (const id of IDS) { const s = $(id); if (s) s.hidden = false; }
  try { if (W.MeTimeline) W.MeTimeline.reapply(); } catch (_) {}
  for (let i = moved.length - 1; i >= 0; i--) { const [n, p, nx] = moved[i]; try { p.insertBefore(n, nx && nx.parentNode === p ? nx : null); } catch (_) {} }
  for (const m of made) m.remove();
  W.__tvDead = why || 'fallback';
  if (W.__tvFallback) W.__tvFallback(why);
}

function start() {
  if (W.__tvDead) return;
  const main = $('tl-main'), head = $('tl-heading'), wrap = $('axis-wrap'), counts = main && main.querySelector('p.counts');
  detail = $('detail');
  if (!main || !head || !wrap || !counts || !detail || !W.MeTimeline || IDS.some(id => !$(id))) throw new Error('page structure');
  const lede = head.nextElementSibling && head.nextElementSibling.matches('p') ? head.nextElementSibling : head;
  const rev = wrap.dataset.catalogueRev || '';
  const tiles = LISTS.map(([id, name, g, line, sel]) => `<a class="tv-tile" href="#${id}" data-v="${id}" aria-current="false"><span class="tv-name">${name}</span><span class="tv-line">${line($(id).querySelectorAll(sel).length, rev)}</span><span class="tv-g">${g}</span></a>`).join('');
  const bar = el('div', { class: 'tv-bar', id: 'tv-bar' }, '<span>Deep time · 4 lists</span><a id="tv-full" href="?design=full">All on one page</a><a class="tv-jump" id="tv-jump" href="#tv-tiles-h">Lists ↓</a>');
  const view = el('div', { class: 'tv-viewer', id: 'tv-viewer' }, `<div class="tv-stage"></div><h2 class="tv-tiles-h" id="tv-tiles-h" tabindex="-1">Lists and records</h2><nav class="tv-tiles" aria-label="Lists and records">${tiles}</nav><div class="tv-read" id="tv-read"></div><div class="tv-lists"></div><p class="tv-back"><a id="tv-back" href="#axis-wrap">Back to the timeline ↑</a></p><p class="tv-live" id="tv-live" aria-live="polite"></p>`);
  lede.after(bar); made.push(bar);
  wrap.before(view); made.push(view);
  D.body.classList.add('tv-on');
  move(wrap, view.querySelector('.tv-stage'));
  move(counts, view.querySelector('.tv-stage'));
  slot = $('tv-read');
  const lists = view.querySelector('.tv-lists');
  for (const id of IDS) move($(id), lists);
  view.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.classList.contains('tv-tile')) {
      e.preventDefault();
      if (all) { scrollTo(a.dataset.v); return; }   // axis off: every list is shown; tiles are jump links
      // explicit tile click: its own fragment, unless an entry or a "Changed in …" jump is current (that URL is kept)
      select(a.dataset.v, { merge: true, url: entryOrChange() ? location.href : location.pathname + location.search + '#' + a.dataset.v, focus: true, say: true });
    } else if (a.id === 'tv-back') { e.preventDefault(); const t = $('tl-heading'); t.setAttribute('tabindex', '-1'); t.focus(); t.scrollIntoView({ block: 'start' }); }
  });
  bar.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.id === 'tv-full') { e.preventDefault(); location.replace(fullUrl()); }
    else if (a.id === 'tv-jump') { e.preventDefault(); $('tv-tiles-h').focus(); }
  });
  addEventListener('hashchange', () => { if (dead) return; const st = history.state;   // a state that recorded its list keeps it (sync already showed it); otherwise the fragment decides
    if (st && IDS.includes(st.tile)) select(st.tile); else route(location.hash.slice(1)); updFull(); keepFocus(); });
  addEventListener('popstate', () => { if (!dead) { updFull(); queueMicrotask(chip); keepFocus(); } });
  addEventListener('pageshow', () => { if (!dead) updFull(); });
  mo = new MutationObserver(() => { if (!dead) chip(); }); mo.observe(detail, { attributes: true, attributeFilter: ['hidden'] }); mo.observe($('d-body'), { childList: true });
  for (const ev of ['focus', 'pointerenter', 'contextmenu']) $('tv-full').addEventListener(ev, updFull);
  const ax = W.TL_AXIS;
  all = !!(ax && ax.state === 'off'); D.body.classList.toggle('tv-all', all);
  W.ME_TL = HOOKS;
  const st = history.state, h = location.hash.slice(1);
  if (st && IDS.includes(st.tile) && (st.entry || st.change || !h || st.tile === listOf($(h)) || st.tile === h)) select(st.tile); else route(h, true);
  if (!detail.hidden) W.MeTimeline.reapply();   // a direct link or reload opened an entry before this host started
  updFull(); chip();
}
const go = () => { try { start(); if (!dead && !W.__tvDead) W.__tvTiles = { started: true, state: () => ({ tile: cur, all, dead, inline: !dead && INLINE.matches, full: ($('tv-full') || {}).href || '' }), teardown }; } catch (e) { teardown('host: ' + (e && e.message)); } };
if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', go, { once: true }); else go();
})();
