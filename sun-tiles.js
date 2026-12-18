/* Sun viewer (tiles host), preview; sun.html?design=full is the released page. Layout only, per SUN-LAYOUT-ASSESSMENT rev 2.1:
 * three stages (globe, drawing, still) are released sections moved whole; tiles only select; the modules own their words and hiding. */
(() => {
'use strict';
if (window.__stTiles) return;
const $ = id => document.getElementById(id), W = window, D = document;
const VIEWS = [   // id, rail, name, kind, the tile's own date, stage, sources link, what it is, where its controls are
['reference', 0, 'Reference picture', 'Observed · composite', '1 June 2012', 'globe', 'sources.html#sunreference', 'The globe’s default picture: one map joined from three spacecraft.', 'Choose it with “Picture on the globe”, above the globe. Its notes are under the globe.'],
['recent', 0, 'Recent picture', 'Observed', 'updated hourly · at most 3 h old', 'globe', 'sources.html#sunglobe', 'The latest Earth-facing picture our hub fetched, shown only while it is at most three hours old.', 'Choose it with “Picture on the globe”, above the globe. Its notes are under the globe.'],
['spacecraft', 0, 'Which spacecraft', 'Method', '1 June 2012', 'globe', 'sources.html#sunreference', 'Colours the reference picture by the spacecraft each point came from, so the joins can be seen.', 'Use “Show which spacecraft”, above the globe; it appears when the reference picture is on the globe.'],
['parker', 1, 'Where Parker flew', 'Calculated or predicted', '22–27 Dec 2024 · or a current time', 'drawing', '#craft-sources', 'Parker Solar Probe’s position from its published trajectory.', 'Choose the time with the slider under the drawing; the position readout is under it.'],
['measured', 1, 'What Parker measured', 'Measured', '22–27 Dec 2024, hourly', 'drawing', 'sources.html#sunparkerdata', 'Hourly averages from the spacecraft’s own instruments. The hour follows the drawing’s slider; its values are under the drawing.', 'The four charts are below.'],
['wispr', 1, 'What Parker saw', 'Observed', '24 Dec 2024 11:50:47 UTC', 'still', 'sources.html#sunwispr', 'One dated picture from Parker’s wide-field camera.', 'Show it with the button beside its status, in the viewer.']];
const V = Object.fromEntries(VIEWS.map(v => [v[0], v]));
const RAILS = ['The Sun', 'Parker Solar Probe'];
const TRANS = { reference: 'sun-globe', recent: 'sun-globe', spacecraft: 'sun-globe', parker: 'craft-view', measured: 'parker-data', wispr: 'wispr-still' };
const KEEP = ['sun-globe', 'craft-view', 'craft-controls', 'parker-data', 'wispr-still', 'craft-missions', 'craft-sources'];
const moved = [], made = [];
let S = 'reference', T = 'globe', G = null, dead = false;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const el = (tag, attrs = {}, html = '') => { const e = D.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); e.innerHTML = html; return e; };
const move = (node, parent, before = null) => { moved.push([node, node.parentNode, node.nextSibling]); parent.insertBefore(node, before); };
const restore = () => { for (let i = moved.length - 1; i >= 0; i--) { const [n, p, nx] = moved[i]; try { p.insertBefore(n, nx && nx.parentNode === p ? nx : null); } catch (_) {} }
  for (const m of made) m.remove(); D.body.classList.remove('st-on'); };
const back = why => { dead = true; restore(); if (W.__stFallback) W.__stFallback(why); };
const sg = () => (W.SunGlobe && W.SunGlobe.drawn ? W.SunGlobe.drawn() : null);
const craft = () => (W.ME && W.ME.craftState ? W.ME.craftState() : null);
const wst = () => (W.WisprStill ? W.WisprStill.state() : ($('wispr-still') || {}).dataset.wstate || 'not-requested');
const vis = n => !!n && !n.closest('[hidden]') && n.getClientRects().length > 0;

function gNow(g) {
  if (!g) return 'starting';
  if (!g.available) return 'nothing: the globe is unavailable';
  if (g.committed === 'reference') return 'the reference picture' + (g.craft ? ', coloured by spacecraft' : '');
  if (g.committed.startsWith('recent:')) return 'the recent picture';
  if (g.requested === 'reference' && g.reference === 'loading') return 'nothing yet: the reference picture is loading';
  if (g.requested === 'recent' && g.recent === 'expired') return 'no picture: the recent picture has expired';
  return 'the plain globe, with no picture';
}
function badge(v) {
  const g = G, c = craft(), w = wst();
  if (V[v][5] === 'globe') {
    if (!g) return '';
    if (!g.available) return 'unavailable';
    if (v === 'reference') return g.committed === 'reference' ? 'on the globe' : g.requested === 'reference' && g.reference === 'loading' ? 'loading' : g.reference === 'failed' ? 'unavailable' : '';
    if (v === 'recent') return g.committed.startsWith('recent:') ? 'on the globe' : g.recent === 'expired' ? 'expired' : g.recent === 'could-not-place' ? 'unavailable' : '';
    return g.craft ? 'on' : '';
  }
  if (v === 'parker') return c && c.status === 'ready' && c.kind === 'hub' ? 'predicted' : '';
  if (v === 'measured') return ($('parker-data') || {}).dataset.ready === 'failed' ? 'unavailable' : '';
  return { loading: 'loading', shown: 'shown', failed: 'unavailable' }[w] || '';
}
function nowLine(v) {
  const t = V[v][5];
  if (t === 'globe') return 'On the globe now: ' + gNow(G) + '.';
  if (t === 'still') return 'The still now: ' + ({ 'not-requested': 'not loaded', loading: 'loading', shown: 'shown', failed: 'unavailable' }[wst()] || 'not loaded') + '.';
  const c = craft(); return 'In the drawing now: ' + (!c || c.status !== 'ready' ? 'loading' : c.kind === 'example' ? 'the dated example' : c.kind === 'hub' ? 'a predicted position' : 'no position for this time') + '.';
}
function paint() {
  for (const a of D.querySelectorAll('.st-tile')) { const b = a.querySelector('.st-g'), t = badge(a.dataset.v); b.textContent = t; b.hidden = !t; }
  $('st-now').textContent = nowLine(S);
}
function fullUrl() {
  const q = location.search.slice(1).split('&').filter(x => x && !/^design(=|$)/.test(x)); q.push('design=full');
  const h = location.hash.slice(1), f = TRANS[h] || (KEEP.includes(h) ? h : '');
  return location.pathname + '?' + q.join('&') + (f ? '#' + f : '');
}
const updFull = () => { const a = $('st-full'); if (a) a.setAttribute('href', fullUrl()); };
function select(v, how = {}) {
  if (!V[v]) v = 'reference';
  S = v; T = V[v][5];
  for (const s of D.querySelectorAll('.st-stage')) s.hidden = s.dataset.s !== T;
  for (const a of D.querySelectorAll('.st-tile')) a.setAttribute('aria-current', String(a.dataset.v === v));
  const [, , name, kind, date, , src, what, ptr] = V[v];
  $('st-title').textContent = name; $('st-meta').textContent = kind + ' · ' + date; $('st-what').textContent = what; $('st-ptr').textContent = ptr;
  const sa = $('st-src'); sa.setAttribute('href', src);
  $('st-pd').hidden = v !== 'measured';
  paint();
  if (how.push) history.replaceState(history.state, '', location.pathname + location.search + '#' + v);
  updFull();
  if (how.focus) $('st-title').focus();
}
const say = m => { const l = $('st-live'); l.textContent = ''; setTimeout(() => { l.textContent = m; }, 30); };
let lastF = null; D.addEventListener('focusin', e => { lastF = e.target; });
const rescue = (h, s) => { const a = D.activeElement, sg = D.querySelector(`.st-stage[data-s="${s}"]`);   // focus lost (body, or a hidden control) from this stage only
  if ((!a || a === D.body || !vis(a)) && lastF && sg && sg.contains(lastF) && !vis(lastF)) { const n = $(h); if (n) { n.setAttribute('tabindex', '-1'); n.focus(); } } };
function route(h, start) {
  if (h === 'all') { location.replace(fullUrl()); return; }
  if (V[h]) return select(h);
  if (h === 'sun-globe') return select(G && G.requested === 'recent' ? 'recent' : 'reference');
  if (h === 'craft-view' || h === 'craft-controls') { select('parker'); if (h === 'craft-controls') focusRange(); return; }
  if (h === 'parker-data') return select('measured');
  if (h === 'wispr-still') return select('wispr');
  if (start) select('reference');
  if (h === 'craft-missions' || h === 'craft-sources') { const n = $(h); if (n) n.scrollIntoView(); }
}
function focusRange() {
  const r = $('craft-range'); if (vis(r)) { r.focus(); return; }
  D.addEventListener('me:craft-select', () => { const x = $('craft-range'); if (vis(x)) x.focus(); else { const b = $('craft-example'); if (vis(b)) b.focus(); } }, { once: true });
}

function start() {
  if (W.__stDead) return;
  const main = $('craft-main'), lede = main && main.querySelector('.lede'), GL = $('sun-globe'), CV = $('craft-view'), PD = $('parker-data'), WS = $('wispr-still');
  const pdNote = PD && PD.querySelector(':scope > .cscale');
  if (!lede || !GL || !CV || !PD || !WS || !$('pd-state') || !$('pd-read') || !pdNote) throw new Error('page structure');
  const tiles = r => VIEWS.filter(v => v[1] === r).map(v => `<a class="st-tile" href="#${v[0]}" data-v="${v[0]}" aria-current="false"><span class="st-name">${esc(v[2])}</span><span class="st-row"><span>${esc(v[3])}</span><span>${esc(v[4])}</span><span class="st-g" hidden></span></span></a>`).join('');
  const bar = el('div', { class: 'st-bar', id: 'st-bar' }, '<b>The Sun</b><span>6 views</span><a href="#craft-missions" id="st-ms">Mission and sources</a><a id="st-full" href="?design=full">All on one page</a><a class="st-jump" id="st-jump" href="#st-tiles-h">Choose another view ↓</a>');
  const shell = el('div', { class: 'st-shell' }, `<div class="st-viewer"><div class="st-stage" data-s="globe"></div><div class="st-stage" data-s="drawing" hidden></div><div class="st-stage" data-s="still" hidden></div>
<section class="st-insp" aria-labelledby="st-title"><p class="st-k">About this view</p><h2 id="st-title" tabindex="-1"></h2><p class="st-meta" id="st-meta"></p><p class="st-now" id="st-now"></p><p id="st-what"></p><p class="st-ptr" id="st-ptr"></p><div id="st-pd" hidden></div><p class="st-ptr"><a id="st-src" href="#">Sources and details</a></p></section>
<p id="st-live" class="st-live" aria-live="polite"></p></div>
<h2 id="st-tiles-h" class="st-tiles-h" tabindex="-1">Choose a view</h2>` + RAILS.map((r, i) => `<nav class="st-rail st-${i ? 'r' : 'l'}" aria-label="${r}"><p class="st-grp">${r}</p>${tiles(i)}</nav>`).join('') + '<p class="st-back"><a id="st-back" href="#st-title">Back to the viewer ↑</a></p>');
  lede.after(bar, shell); made.push(bar, shell);
  D.body.classList.add('st-on');
  const st = n => shell.querySelector(`.st-stage[data-s="${n}"]`);
  move(GL, st('globe'));
  move(CV, st('drawing')); move($('pd-state'), st('drawing')); move($('pd-read'), st('drawing')); move(pdNote, st('drawing'));
  move(WS, st('still'));
  move(PD, $('st-pd'));
  // the globe's renderer follows its own container (hidden at start, revealed, or resized by the layout)
  const rs = () => { if (!dead && W.SunGlobe && W.SunGlobe.resize) W.SunGlobe.resize(); };
  if (W.ResizeObserver) new ResizeObserver(() => { rs(); requestAnimationFrame(rs); }).observe($('sg-globe'));
  G = sg();
  D.addEventListener('me:sun-map', e => { if (dead) return; const was = gNow(G); G = e.detail; paint(); const now = gNow(G);
    if (now !== was && T === 'globe' && G.available) say('On the globe now: ' + now + '.');
    if (!G.available) rescue('sg-h', 'globe'); });
  D.addEventListener('me:wispr', e => { if (dead) return; paint(); if (T === 'still' && (e.detail === 'shown' || e.detail === 'failed')) say(e.detail === 'shown' ? 'The still is shown.' : 'The still is unavailable.'); rescue('ws-h', 'still'); });
  D.addEventListener('me:craft-select', () => { if (!dead) { paint(); updFull(); } });
  new MutationObserver(() => { if (!dead) paint(); }).observe(PD, { attributes: true, attributeFilter: ['data-ready'] });
  shell.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.classList.contains('st-tile')) { e.preventDefault(); select(a.dataset.v, { push: true, focus: true }); }
    else if (a.id === 'st-back') { e.preventDefault(); $('st-title').focus(); }
    else if (a.id === 'st-src' && a.getAttribute('href') === '#craft-sources') { e.preventDefault(); jump('craft-sh'); }
  });
  bar.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.id === 'st-full') { e.preventDefault(); location.replace(fullUrl()); }
    else if (a.id === 'st-jump') { e.preventDefault(); $('st-tiles-h').focus(); }
    else if (a.id === 'st-ms') { e.preventDefault(); jump('craft-mh'); }
  });
  addEventListener('hashchange', () => { if (dead) return; route(location.hash.slice(1)); updFull(); });
  addEventListener('pageshow', () => { if (!dead) updFull(); });
  route(location.hash.slice(1), true);
  paint(); updFull();
}
const jump = id => { const n = $(id); if (!n) return; n.setAttribute('tabindex', '-1'); n.focus(); };
const go = () => { try { start(); if (!dead && !W.__stDead) W.__stTiles = { started: true, state: () => ({ S, T, g: G, full: ($('st-full') || {}).href || '' }) }; } catch (e) { back('host: ' + (e && e.message)); } };
if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', go, { once: true }); else go();
})();
