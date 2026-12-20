/* Animals viewer (layout host), preview. docs/concepts/ANIMALS-LAYOUT-ASSESSMENT.md rev 3, option B (D1-D11).
 * Tiles choose what to inspect and read; the released switches alone switch anything on. Released nodes are moved whole and
 * hidden only with the class anv-x (the modules own every `hidden` attribute). The host fetches nothing, starts no timer and
 * never writes the URL. animals.html?design=full is the released page. Any fault restores the released page. */
(() => {
  'use strict';
  const D = document, W = window, $ = id => D.getElementById(id), X = 'anv-x';
  if (W.__anv) return;
  const T = W.__anv = { state: 'starting', why: '', sel: null };
  if (/(^|&)design=full(&|$)/.test(location.search.slice(1))) { T.state = 'skipped'; T.why = 'design=full'; return; }

  // Late rule (§7.3): stay out if the visitor has already started anything. The only focus exception is the switch of a
  // recognised initial #journey=<id> link, which the released reveal() focuses.
  const deepLinkSwitch = el => {
    const m = /^#journey=([A-Za-z0-9-]+)$/.exec(location.hash), sw = m && $('tgl-' + m[1]);
    return !!sw && el === sw && !!sw.closest('#an-panel .an-sw[data-journey="' + m[1] + '"]');
  };
  try {
    const J = ME.journey.state(), C = ME.corridor.state(), N = ME.census.state(), a = D.activeElement;
    if (J.choice || C.on || N.open >= 0 || (a && a !== D.body && D.querySelector('main').contains(a) && !deepLinkSwitch(a))) {
      T.state = 'skipped'; T.why = 'late: visitor state present'; return;
    }
  } catch (e) { T.state = 'skipped'; T.why = 'late check: ' + (e && e.message || e); return; }

  const moved = [], attrs = [], observers = [], listeners = [], made = [];
  let counterpart = () => null;
  const hide = (n, h) => n && n.classList.toggle(X, !!h);
  const move = (n, parent, before) => { moved.push([n, n.parentNode, n.nextSibling]); parent.insertBefore(n, before || null); };
  const make = (tag, cls) => { const n = D.createElement(tag); if (cls) n.className = cls; return n; };
  const guard = f => function (e) { try { return f.call(this, e); } catch (er) { retire('callback: ' + (er && er.message || er)); } };
  const on = (t, ev, f) => { const g = guard(f); t.addEventListener(ev, g); listeners.push([t, ev, g]); };

  function retire(why) {
    if (T.state === 'retired') return;
    // focus on a tile goes to its released counterpart; focus on a released control stays on it after the move back
    const a = D.activeElement, onTile = !!(a && a.closest && a.closest('.anv-tile'));
    const back = onTile ? counterpart(a) : (a && a !== D.body ? a : null);
    observers.forEach(o => o.disconnect()); listeners.forEach(([t, ev, g]) => t.removeEventListener(ev, g));
    for (let i = moved.length - 1; i >= 0; i--) { const [n, p, nx] = moved[i]; p.insertBefore(n, nx && nx.parentNode === p ? nx : null); }
    for (let i = attrs.length - 1; i >= 0; i--) { const [n, k, v] = attrs[i]; if (v === null) n.removeAttribute(k); else n.setAttribute(k, v); }
    D.querySelectorAll('.' + X).forEach(n => n.classList.remove(X));
    made.forEach(m => m.remove()); D.body.classList.remove('anv-on');
    if (back && back.isConnected) { try { back.focus({ preventScroll: true }); if (onTile) back.scrollIntoView({ block: 'center' }); } catch (_) {} }
    T.state = 'retired'; T.why = String(why || 'retired');
  }
  T.teardown = retire;

  function start() {
    const stage = $('an-stage'), col = D.querySelector('.an-globe-col'), panel = $('an-panel'), cor = $('cor-panel'),
      doc = D.querySelector('.an-doc'), census = $('an-census'), pen = $('as-penguin'), corAbout = $('cor-about'),
      integ = $('an-integrity'), jump = D.querySelector('.an-toswitches a'), corCard = $('cor-card');
    const rows = [...panel.querySelectorAll('.an-sw[data-journey]')], cards = [...doc.querySelectorAll('.an-study[data-journey]')];
    if (!stage || !col || !cor || !census || !pen || !corAbout || !integ || !jump || !corCard || rows.length !== 4 || cards.length !== 4) throw new Error('page nodes');

    // Live regions go where the host never hides anything (they are visually hidden already).
    const live = make('div', 'anv-live'); made.push(live); D.body.append(live);
    ['an-say', 'cor-say', 'cen-say'].forEach(id => move($(id), live));
    // D5: the status line and replay bar directly under the backdrop line, before the corridor legend.
    move($('an-status'), col, $('cor-legend')); move($('replay'), col, $('cor-legend'));

    const rail = make('div', 'anv-rail'), tiles = make('div', 'anv-tiles'), insp = make('div', 'anv-insp'), read = make('section', 'anv-read');
    made.push(rail, read);
    tiles.id = 'anv-choose'; tiles.setAttribute('role', 'group'); tiles.setAttribute('aria-label', 'Choose what to show');
    read.setAttribute('aria-label', 'Reading');
    rail.append(tiles, insp); stage.append(rail); stage.after(read);
    move(integ, tiles);

    // Tile names and states follow released text and attributes (§3.7), with an exact word -> style map.
    const STYLE = { off: '', ready: '', loading: 'busy', checking: 'busy', replay: 'active', shown: 'active', 'not shown': 'fail', unavailable: 'fail' };
    const TXT = { childList: true, characterData: true, subtree: true };
    const heading = t => { const h = make('p', 'anv-gh'); h.textContent = t; tiles.append(h); };
    const tile = (id, name, meta, watch) => {
      const b = make('button', 'anv-tile'), n = make('span', 'anv-n'), m = make('span', 'anv-m');
      b.type = 'button'; b.dataset.s = id; b.setAttribute('aria-pressed', 'false'); b.append(n, m);
      const paint = () => { const [badge, st] = meta(); n.textContent = name(); m.textContent = badge + ' · ' + st; b.dataset.st = st in STYLE ? STYLE[st] : 'unknown'; };
      paint();
      watch.forEach(([el, opts]) => { const o = new MutationObserver(guard(paint)); o.observe(el, opts); observers.push(o); });
      on(b, 'click', () => choose(b.getAttribute('aria-pressed') === 'true' ? null : id));
      tiles.append(b);
    };
    const text = el => el.textContent.trim();
    heading('Journeys on the globe · one at a time');
    rows.forEach(r => {
      const st = r.querySelector('[data-f=sw-state]'), lab = r.querySelector('.ovl-tgl .t'), ev = r.querySelector('.ev');
      tile(r.dataset.journey, () => text(lab), () => [text(ev), text(st)], [[st, TXT], [lab, TXT]]);
    });
    heading('Corridor on the globe · its own switch');
    const cState = $('cor-state'), cLabel = $('cor-label'), cBadge = corCard.querySelector('.ev');
    tile('corridor', () => text(cLabel), () => [text(cBadge), text(cState)], [[cState, TXT], [cLabel, TXT]]);
    heading('Counts · not drawn on the globe');
    const nTitle = $('cen-title'), nHead = $('cen-h'), nRetry = $('cen-retry'), nBadge = census.querySelector('.cen-card-head .ev');
    tile('census', () => text(nTitle) || text(nHead),
      () => [text(nBadge), census.getAttribute('aria-busy') === 'true' ? 'checking' : !nRetry.hidden ? 'not shown' : 'ready'],
      [[nTitle, TXT], [census, { attributes: true, attributeFilter: ['aria-busy'] }], [nRetry, { attributes: true, attributeFilter: ['hidden'] }]]);

    move(panel, insp); move(cor, insp);
    move(doc, read); move(corAbout, read); move(census, read); move(pen, read);
    // D9: the phone link leads to the choices while the host runs; restored on retirement.
    attrs.push([jump, 'href', jump.getAttribute('href')]); jump.setAttribute('href', '#anv-choose');

    const docKids = [...doc.children];
    const groupOf = card => { let h = card.previousElementSibling; while (h && h.tagName !== 'H3') h = h.previousElementSibling; return h; };
    const isJourney = id => rows.some(r => r.dataset.journey === id);

    function choose(id) {
      T.sel = id;
      tiles.querySelectorAll('.anv-tile').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.s === id)));
      const j = isJourney(id), card = j ? cards.find(c => c.dataset.journey === id) : null, group = card && groupOf(card);
      hide(insp, id === 'census');
      hide(panel, !(j || !id)); hide(cor, !(id === 'corridor' || !id)); hide(corCard, id !== 'corridor');
      rows.forEach(r => hide(r, r.dataset.journey !== id));
      panel.querySelectorAll('h3.an-grp').forEach(h => {
        let n = h.nextElementSibling, any = false;
        for (; n && n.tagName !== 'H3'; n = n.nextElementSibling) if (n.matches('.an-sw') && !n.classList.contains(X)) any = true;
        hide(h, !any);
      });
      cor.querySelectorAll('h3.an-grp').forEach(h => hide(h, id !== 'corridor'));
      // Reading (§3.4): the whole journeys text with every journey and at the overview; one card at a time.
      hide(doc, !(j || !id));
      docKids.forEach(k => { if (k.matches('.an-study')) hide(k, k !== card); else if (k.tagName === 'H3') hide(k, k !== group); });
      hide(corAbout, id !== 'corridor'); hide(census, id !== 'census'); hide(pen, id !== 'census');
    }

    // One transition for fragments and same-page links (§4). Navigation never switches anything on.
    const keepJourney = () => (isJourney(T.sel) ? T.sel : null);
    function target(hash) {
      const m = /^#journey=([A-Za-z0-9-]+)$/.exec(hash);
      if (m) return isJourney(m[1]) ? { s: m[1], focus: $('tgl-' + m[1]) } : null;
      let el = null; try { el = hash.length > 1 && $(decodeURIComponent(hash.slice(1))); } catch (_) {}
      if (!el) return null;
      const card = cards.find(c => c.contains(el));
      if (card) return { s: card.dataset.journey, el };
      if (census.contains(el) || pen.contains(el)) return { s: 'census', el };
      if (cor.contains(el) || corAbout.contains(el)) return { s: 'corridor', el };
      if (tiles.contains(el)) return { s: T.sel, el };
      if (doc.contains(el) || panel.contains(el)) return { s: keepJourney(), el };
      return null;
    }
    function go(hash) {
      const t = target(hash || ''); if (!t) return;
      if (t.s !== T.sel) choose(t.s);
      if (t.focus) { t.focus.scrollIntoView({ block: 'center' }); t.focus.focus({ preventScroll: true }); }
      else t.el.scrollIntoView({ block: 'start' });
    }
    on(W, 'hashchange', () => go(location.hash));
    on(D, 'click', e => {   // a link to the current fragment fires no hashchange
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (a && D.querySelector('main').contains(a) && a.getAttribute('href') === location.hash) go(location.hash);
    });
    counterpart = a => {
      const b = a.closest('.anv-tile'); if (!b) return null;
      return b.dataset.s === 'corridor' ? $('cor-tgl') : b.dataset.s === 'census' ? ($('cen-card-0') || nRetry) : $('tgl-' + b.dataset.s);
    };

    choose(null); D.body.classList.add('anv-on');
    if (location.hash) go(location.hash);
    T.state = 'on';
  }
  try { start(); } catch (e) { retire('start: ' + (e && e.message || e)); }
})();
