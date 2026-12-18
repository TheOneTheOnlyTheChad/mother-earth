/* Moon viewer (tiles host), preview; ?design=full is the released page. Layout only, per MOON-LAYOUT-ASSESSMENT rev 2.1. */
(() => {
'use strict';
if (window.__mtTiles) return;
const $ = id => document.getElementById(id), W = window, D = document, Q = s => D.querySelectorAll(s);
const MAPS = { height: ['Height', 'LOLA 2009–2016'], 'temp-noon': ['Temperature around local noon', 'Diviner 2009–2015'], 'temp-mid': ['Temperature around local midnight', 'Diviner 2009–2015'],
lend: ['Neutron record', 'LEND 2011–2016'], lamp: ['Far-UV albedo', 'LAMP 2009–2010'], minirf: ['Radar CPR', 'Mini-RF'] };
const MV = { height: 'height', 'temp-noon': 'temperature', 'temp-mid': 'temperature', lend: 'neutron', lamp: 'farUV', minirf: 'radar' };
const VIEWS = [
['picture', 'The surface', 'Picture', 'Reference', 'evenly lit', 'NASA SVS colour map, evenly lit so the whole surface can be seen: the base under every view. Drag, or use the buttons under the globe.', []],
['lit', '', 'Lit as now', 'Calculated', 'your clock, this minute', 'Shades the picture from the Sun’s calculated direction at your clock’s current UTC minute. Calculated, not observed.', ['mg-lit', 'mg-earth'], 'about 82 KB'],
['height', '', 'Height', 'Measured', 'LOLA 2009–2016', 'LOLA laser-altimeter heights as a colour map in place of the picture.', ['mg-height', 'mg-height-centre'], 'about 9.1 MB'],
['temperature', '', 'Temperature', 'Measured', 'Diviner 2009–2015', 'Diviner brightness temperature around local noon or midnight, as a colour map in place of the picture.', ['mg-temp', 'mg-temp-mode', 'mg-temp-centre'], 'about 720 KB'],
['neutron', 'South pole', 'Neutron record', 'Measured', 'LEND 2011–2016', 'Archived LEND neutron-detector record south of 80°S.', ['mg-lend', 'mg-lend-pole', 'mg-lend-centre'], 'about 144 KB'],
['farUV', '', 'Far-UV albedo', 'Measured', 'LAMP 2009–2010', 'Archived LAMP far-ultraviolet albedo estimates south of 80°S, night side.', ['mg-lamp', 'mg-lamp-pole', 'mg-lamp-centre'], 'about 233 KB'],
['radar', '', 'Radar CPR', 'Measured', 'Mini-RF', 'Archived Mini-RF radar polarization ratio south of 70°S. Not an ice map.', ['mg-minirf', 'mg-minirf-pole', 'mg-minirf-centre'], 'about 1.0 MB'],
['lro', 'LRO, the spacecraft', 'Where LRO flew', 'Calculated', '10–11 June 2026', 'The spacecraft drawing and time slider below, and LRO’s dated path on the globe, from NASA/GSFC’s definitive trajectory.', ['mg-lro'], '', 'craft'],
['crater', '', 'CRaTER counts', 'Observed', '10 June 2026', 'Archived CRaTER event counts on LRO, as a chart under the spacecraft drawing. Not drawn on the globe.', ['@.crx-ctl'], 'about 4 KB', 'craft'],
['laser', 'Close looks', 'One laser pass', 'Measured', '4 Aug 2013', 'LOLA laser returns from one 2013 pass, drawn on the globe.', ['mg-pts-ctl'], 'about 82 KB'],
['apollo11', '', 'Apollo 11 site', 'Observed', 'LROC', 'LROC pictures of the Apollo 11 landing site below; a locator ring marks the place on the globe.', ['mg-lroc-ctl'], 'about 0.6 MB', 'lroc']
].map(([id, grp, name, chip, date, about, ctl, size, stage]) => ({ id, grp, name, chip, cls: { Measured: 'obs', Observed: 'obs', Calculated: 'comp' }[chip] || '', date, about, ctl, size, stage }));
const V = Object.fromEntries(VIEWS.map(v => [v.id, v]));
const moved = [], made = [];
const OFF = { map: () => W.MoonScience.off(), cancel: () => W.MoonScience.cancel(), lit: () => W.MoonGlobe.litOff(), lro: () => W.MoonGlobe.lroOff(), pts: () => W.MoonPts.off(), lroc: () => W.MoonLroc.off() };
let S = 'picture', lastM = null, started = false, dead = false;
const el = (g, c, h) => { const e = D.createElement(g); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const move = (n, into, before) => { if (!n) return; moved.push([n, n.parentNode, n.nextSibling]); into.insertBefore(n, before || null); };
const upFull = () => { const f = $('mt-full'), h = full(); if (f && f.href !== h) f.href = h; };
const full = () => { const u = new URL(location.href); u.searchParams.set('design', 'full'); u.hash = ''; return u.href; };
const tr = f => { try { return f(); } catch (e) { return 0; } };
const on = k => !!tr(() => W[k].state().on);
const pressed = id => { const b = $(id); return !!b && b.getAttribute('aria-pressed') === 'true'; };
function scene() {
const g = f => tr(f) || {}, s = g(() => W.MoonScience.state()), l = g(() => W.MoonGlobe.light()), r = g(() => W.MoonGlobe.lro()), p = g(() => W.MoonPts.state()), c = g(() => W.MoonLroc.state());
return { M: s.active || null, P: s.pending || null, saved: !!(s.saved && s.saved.on), earth: !!l.earthView,
lit: l.on ? (l.state === 'on' ? 'on' : l.state === 'unavailable' ? 'na' : 'load') : '',
lro: r.on ? (r.drawn ? 'on' : r.err ? 'fail' : r.loaded ? 'none' : 'load') : '',
pts: p.on ? (p.state === 'shown' ? 'on' : p.state === 'failed' ? 'fail' : 'load') : '',
lroc: c.on ? (c.loc === 'placed' ? (c.earth ? 'hid' : 'on') : c.loc === 'unavailable' ? 'na' : 'load') : '', cr: pressed('cr-toggle') };
}
const ST = { load: ' · loading…', fail: ' · on, but it could not be loaded (reason under the globe)', na: ' · on, but unavailable here (reason under the globe)', none: ' · on, but no dated position at this time: nothing drawn', hid: ' · ring hidden in the Earth view' };
function onGlobe(id, c) {
const st = (x, on) => x === 'on' ? on : x ? 'Requested' + ST[x] + '.' : 'Not on the globe now.';
switch (id) {
case 'picture': return c.M ? 'A map is shown in its place now; it returns when the map is turned off.' : 'On the globe now.';
case 'lit': return !c.lit && c.M && c.saved ? 'Paused while a map is shown; it returns when the map is off.' : st(c.lit, 'On the globe now' + (c.earth ? ', as seen from Earth.' : '.'));
case 'lro': return st(c.lro, 'The dated path is on the globe now.');
case 'crater': return 'A chart under the spacecraft drawing, not drawn on the globe. ' + (c.cr ? 'The chart is open.' : 'The chart is closed.');
case 'laser': return st(c.pts, 'On the globe now.');
case 'apollo11': return st(c.lroc, 'The locator ring is on the globe; the pictures are below.');
}
if (c.M && MV[c.M] === id) return 'On the globe now. Its key is under the globe.';
if (c.P && MV[c.P] === id) return 'Loading… It replaces what is shown when it is ready.';
return 'Not on the globe now.' + (c.M ? ' Showing it replaces ' + MAPS[c.M][0].toLowerCase() + '.' : '');
}
function render() {
if (!started || dead) return;
const c = scene();
const it = [], x = (k, s, txt, v, act, lab) => s && it.push([k, txt + (ST[s] || ''), v, act, lab]);
if (c.M) it.push(['map', MAPS[c.M][0] + ' · ' + MAPS[c.M][1], MV[c.M], 'map', 'Turn off ' + MAPS[c.M][0].toLowerCase()]);
if (c.P) it.push(['pend', 'Loading ' + MAPS[c.P][0].toLowerCase() + '…', MV[c.P], 'cancel', 'Cancel loading ' + MAPS[c.P][0].toLowerCase()]);
if (!c.M) it.push(c.lit === 'on' ? ['base', 'The picture, lit as now · your clock’s current UTC minute' + (c.earth ? ' · as seen from Earth' : ''), 'lit', 'lit', 'Turn off Lit as now'] : ['base', 'The picture, evenly lit · NASA SVS map', 'picture', '', '']);
if (c.lit && c.lit !== 'on') x('lit', c.lit, 'Lit as now', 'lit', 'lit', 'Turn off Lit as now');
if (c.M && c.saved) it.push(['lit', 'Lit as now · paused while the map is shown', 'lit', '', '']);
x('lro', c.lro, 'LRO dated path · 10–11 June 2026', 'lro', 'lro', 'Turn off LRO’s path');
x('pts', c.pts, 'One laser pass · 4 Aug 2013', 'laser', 'pts', 'Turn off the laser pass');
x('lroc', c.lroc, 'Apollo 11 locator ring · LROC', 'apollo11', 'lroc', 'Turn off the Apollo 11 site');
const ul = $('mt-sum'), keep = new Set(it.map(y => y[0])); let lost = false;
for (const li of [...ul.children]) if (!keep.has(li.dataset.k)) { lost = lost || li.contains(D.activeElement); li.remove(); }
let cur = ul.firstElementChild;
for (const [k, txt, v, act, lab] of it) {
let li = cur && cur.dataset.k === k ? cur : null;
if (!li) { li = el('li', '', '<span class="mt-si"></span><button type="button" class="mt-about-btn">About this</button>'); li.dataset.k = k; ul.insertBefore(li, cur); } else cur = li.nextElementSibling;
const sp = li.firstChild, a = sp.nextSibling; let b = a.nextSibling;
if (sp.textContent !== txt) sp.textContent = txt;
if (a.dataset.v !== v) { a.dataset.v = v; a.setAttribute('aria-label', 'About: ' + V[v].name); }
if (act) { if (!b) { b = el('button', 'mt-off'); b.type = 'button'; li.append(b); } const n = act === 'cancel' ? 'Cancel' : 'Off'; if (b.textContent !== n) b.textContent = n; b.dataset.act = act; if (b.getAttribute('aria-label') !== lab) b.setAttribute('aria-label', lab); }
else if (b) { lost = lost || b === D.activeElement; b.remove(); }
}
if (lost) refocus();
if (c.M !== lastM) { if (c.M && MV[c.M] !== S) $('mt-live').textContent = MAPS[c.M][0] + ' is now on the globe.'; lastM = c.M; }
upFull();
const t = onGlobe(S, c), o = $('mt-on'); if (o.textContent !== t) o.textContent = t;
for (const a of Q('.mt-tile[data-v]')) {
const x = a.dataset.v, live = x === 'picture' ? !c.M : x === 'lit' ? c.lit === 'on' : x === 'lro' ? c.lro === 'on' : x === 'laser' ? c.pts === 'on' : x === 'apollo11' ? c.lroc === 'on' : x === 'crater' ? false : !!c.M && MV[c.M] === x;
const m = a.querySelector('.mt-g'); if (m.hidden === live) m.hidden = !live;
}
}
let q = false; const later = () => { if (q) return; q = true; queueMicrotask(() => { q = false; render(); }); };
function select(id) {
if (!V[id]) id = 'picture'; S = id; const v = V[id];
for (const a of Q('.mt-tile[data-v]')) a.setAttribute('aria-current', String(a.dataset.v === id));
for (const p of Q('.mt-insp')) p.hidden = p.dataset.v !== id;
for (const p of Q('.mt-st')) p.hidden = p.dataset.s !== v.stage;
$('mt-stage').hidden = !v.stage;
$('mt-title').textContent = v.name; const ch = $('mt-chip'); ch.textContent = v.chip; ch.className = 'ev ' + v.cls; $('mt-date').textContent = v.date; $('mt-text').textContent = v.about;
render();
}
const setHash = id => { try { history.replaceState(history.state, '', location.pathname + location.search + '#' + id); } catch (e) {} };
const focusTo = n => { if (!n) return; if (n.tabIndex < 0 && !n.hasAttribute('tabindex')) n.tabIndex = -1; n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'start' }); };
const vis = n => n && !n.closest('[hidden]');
const refocus = () => { const f = D.activeElement; if (!f || f === D.body || !f.isConnected || !vis(f)) $('mt-sk-h').focus({ preventScroll: true }); };
function route(id, how) {
const user = how === 'user', boot = how === 'boot';
if (id === 'all') { location.replace(full()); return true; }
if (V[id]) { select(id); if (user) { setHash(id); focusTo($('mt-title')); } return true; }
if (id === 'moon-globe') { select('picture'); if (user) { setHash('picture'); focusTo($('mt-title')); } return true; }
if (id === 'craft-view' || id === 'craft-controls') {
select('lro'); if (user) setHash('lro');
const t = id === 'craft-controls' ? $('craft-range') : $('craft-example');
if (!boot) focusTo(vis(t) ? t : $('craft-vh')); else $('craft-view').scrollIntoView({ block: 'start' });
return true;
}
if (id === 'mt-tiles') { focusTo($('mt-tiles')); return true; }
if (id === 'mt-viewer') { focusTo($('mt-title')); return true; }
const n = id && $(id);
if (n && !n.closest('.mt-shell')) { if (boot) { select('picture'); n.scrollIntoView({ block: 'start' }); } else focusTo(n.matches('section') ? n.querySelector('h3') || n : n); return true; }
if (boot || how === 'hash') { select('picture'); return true; }
return false;
}
function restore(why) {
if (dead) return; dead = true;
try { for (const [n, p, nx] of moved.reverse()) p.insertBefore(n, nx && nx.parentNode === p ? nx : null); } catch (e) {}
for (const n of made) n.remove(); D.body.classList.remove('mt-on');
if (why) { const p = el('p', 'mt-banner'); p.setAttribute('role', 'status'); p.textContent = 'The Moon viewer ' + why + '. The page below is the full page, with every part.'; $('craft-main').prepend(p); }
tr(() => W.MoonGlobe.resize());
}
function build() {
const main = $('craft-main'), mg = $('moon-globe'), lede = main.querySelector('.lede');
const bar = el('div', 'mt-bar', '<b>The Moon</b><span>11 views</span><a id="mt-full">All on one page</a><a class="mt-jump" href="#mt-tiles">Choose another view ↓</a>');
const fl = bar.querySelector('#mt-full'); fl.href = full();
for (const e of ['pointerdown', 'focus', 'mouseover', 'contextmenu']) fl.addEventListener(e, upFull);
const shell = el('div', 'mt-shell');
const viewer = el('section', 'mt-viewer'); viewer.id = 'mt-viewer'; viewer.setAttribute('aria-labelledby', 'mt-title');
const cols = el('div', 'mt-cols');
const about = el('div', 'mt-about', '<p class="mt-k">About this view</p><h3 id="mt-title" tabindex="-1"></h3><p class="mt-meta"><span id="mt-chip"></span> <span id="mt-date"></span></p><p id="mt-text"></p>');
about.id = 'mt-about';
const insps = el('div', 'mt-insps'); insps.id = 'mt-insps'; insps.append(Object.assign(el('p', 'mt-on-l'), { id: 'mt-on' }));
const stage = el('div', 'mt-stage'); stage.id = 'mt-stage';
const stC = el('div', 'mt-st'); stC.dataset.s = 'craft'; const stL = el('div', 'mt-st'); stL.dataset.s = 'lroc'; stage.append(stC, stL);
const how = el('div', 'mt-how');
const tilesH = el('h3', 'mt-tiles-h', 'Choose a view'); tilesH.id = 'mt-tiles'; tilesH.tabIndex = -1;
const rails = [el('nav', 'mt-rail mt-l'), el('nav', 'mt-rail mt-r')]; rails[0].setAttribute('aria-label', 'Moon views: the surface'); rails[1].setAttribute('aria-label', 'Moon views: LRO and close looks');
const back = el('p', 'mt-back', '<a href="#mt-viewer">Back to the viewer ↑</a>');
VIEWS.forEach((v, i) => {
const r = rails[i < 7 ? 0 : 1];
if (v.grp) r.append(el('p', 'mt-grp', v.grp));
const a = el('a', 'mt-tile'); a.href = '#' + v.id; a.dataset.v = v.id; a.setAttribute('aria-current', 'false');
a.innerHTML = `<span class="mt-n">${i + 1}</span><span class="mt-name"></span><span class="mt-row"><span class="ev ${v.cls}"></span><span class="mt-d"></span><span class="mt-g" hidden>on the globe</span></span>`;
a.querySelector('.mt-name').textContent = v.name; a.querySelector('.ev').textContent = v.chip; a.querySelector('.mt-d').textContent = v.date; r.append(a);
const p = el('div', 'mt-insp'); p.dataset.v = v.id; p.hidden = true; const box = el('div', 'mgctl mt-ctl'); p.append(box);
for (const c of v.ctl) { const n = c[0] === '@' ? $('craft-view').querySelector(c.slice(1)) : $(c); if (!n) throw new Error('missing ' + c); if (/^mg-(pts|lroc)-ctl$/.test(c) || c[0] === '@') move(n, p, box); else move(n, box); }
if (!box.children.length) box.remove();
if (v.size) p.append(el('p', 'mt-size', `Pressing Show downloads ${v.size} the first time. Choosing this view downloads nothing.`));
if (Object.values(MV).includes(v.id)) p.append(el('p', 'mt-ptr', 'Its key and readout appear under the globe while it is shown.'));
if (v.id === 'picture') p.append(el('p', 'mt-ptr', 'What is on the globe is listed under it, each with About this and an Off button.'));
insps.append(p);
});
rails[1].append(el('p', 'mt-grp', 'More'), Object.assign(el('a', 'mt-tile mt-link', '<span class="mt-n"></span><span class="mt-name">Mission and sources ↓</span>'), { href: '#craft-sources' }));
const skH = Object.assign(el('h4', 'mt-sk-h', 'On the globe now'), { id: 'mt-sk-h', tabIndex: -1 }), sum = el('ul', 'mt-sum'), live = el('p', 'mt-live');
sum.id = 'mt-sum'; live.id = 'mt-live'; live.setAttribute('aria-live', 'polite');
mg.insertBefore(live, $('mg-lit-read')); mg.insertBefore(sum, live); mg.insertBefore(skH, sum); made.push(skH, sum, live);
move(mg.querySelector('.cscale'), how);
move($('mg-lroc-panel'), stL); move($('craft-view'), stC);
cols.append(about, insps); move(mg, cols, insps);
viewer.append(cols, stage); shell.append(viewer, tilesH, rails[0], rails[1], back);
lede.after(bar, shell, how); made.push(bar, shell, how);
}
function start() {
if (/(^|&)design=full(&|$)/.test(location.search.slice(1))) return;
const ctl = $('mg-ctl'); if (!$('moon-globe') || !ctl || ctl.hidden) return;
W.__mtTiles = { state: () => ({ S, started, dead, scene: scene() }), restore };
try { build(); D.body.classList.add('mt-on'); started = true; route(decodeURIComponent(location.hash.slice(1)), 'boot'); }
catch (e) { restore('could not start (' + (e && e.message || e) + ')'); return; }
new MutationObserver(later).observe(D.querySelector('.mt-shell'), { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-pressed', 'aria-busy', 'hidden', 'disabled'] });
new MutationObserver(() => { if (ctl.hidden) restore('needs the globe, which could not start'); }).observe(ctl, { attributes: true, attributeFilter: ['hidden'] });
const g = $('mg-globe'); if (W.ResizeObserver && g) { let w = 0; new ResizeObserver(() => { if (g.clientWidth === w) return; w = g.clientWidth; tr(() => W.MoonGlobe.resize()); }).observe(g); }
$('moon-globe').addEventListener('click', e => { if (!dead && e.target.closest('#mg-lro-go,#mg-lro-time')) { select('lro'); setHash('lro'); } }, true);
D.addEventListener('click', e => {
if (dead) return;
const b = e.target.closest('#mt-sum button');
if (b) { if (b.dataset.v) { select(b.dataset.v); setHash(b.dataset.v); focusTo($('mt-title')); return; }
tr(OFF[b.dataset.act]); render(); refocus(); setTimeout(refocus, 0); return; }
if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
const a = e.target.closest('a[href]'); if (!a) return;
const u = new URL(a.href, location.href);
if (!u.hash || u.origin !== location.origin || u.pathname !== location.pathname || u.search !== location.search) return;
if (route(decodeURIComponent(u.hash.slice(1)), 'user')) e.preventDefault();
});
addEventListener('hashchange', () => { if (!dead) route(decodeURIComponent(location.hash.slice(1)), 'hash'); });
tr(() => W.MoonGlobe.resize());
}
start();
})();
