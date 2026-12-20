/* Tides viewer (layout host), preview. tides.html?design=full is the released page. TIDES-LAYOUT-ASSESSMENT rev 2, D1-D8.
 * Layout only: moves the released readout and explanation, whole, into one block after the scene; marks the no-3-D state;
 * names the aside "Cross-section" (D8). Writes no other words, fetches nothing, never touches the model, controls or camera.
 * Activation is one synchronous step; any fault restores the released page in reverse order (observer, nodes, label,
 * wrapper, classes). F5, F6 and F9 are released findings, carried unchanged. */
(() => {
  'use strict';
  const W = window, D = document, $ = id => D.getElementById(id);
  if (W.__tdv) return;
  const moved = [];
  let say = null, obs = null, side = null, label = null;
  const T = W.__tdv = { state: 'off', why: '' };
  function teardown(why) {
    if (T.state === 'dead') return;
    try { if (obs) obs.disconnect(); } catch (_) {}
    obs = null;
    for (let i = moved.length - 1; i >= 0; i--) {
      const [n, p, nx] = moved[i];
      try { p.insertBefore(n, nx && nx.parentNode === p ? nx : null); } catch (_) {}
    }
    moved.length = 0;
    try { if (side) { if (label === null) side.removeAttribute('aria-label'); else side.setAttribute('aria-label', label); } } catch (_) {}
    try { if (say) say.remove(); } catch (_) {}
    D.body.classList.remove('tdv-on', 'tdv-flat');
    T.state = 'dead'; T.why = String(why || 'fallback');
  }
  const move = (n, p) => { moved.push([n, n.parentNode, n.nextSibling]); p.appendChild(n); };
  function flat() {
    try { D.body.classList.toggle('tdv-flat', $('td-box').dataset.three === 'none'); }
    catch (e) { teardown('observer: ' + (e && e.message || e)); }
  }
  function start() {
    const box = $('td-box'), ctl = D.querySelector('.td-ctl'), rd = $('td-readout'), ex = $('td-explain');
    side = D.querySelector('.td-side');
    if (!box || !ctl || !rd || !ex || !side || ctl.parentNode !== box.parentNode) { T.state = 'dead'; T.why = 'nodes'; return; }
    label = side.getAttribute('aria-label');
    say = D.createElement('div'); say.className = 'tdv-say';
    box.parentNode.insertBefore(say, ctl);
    move(rd, say); move(ex, say);
    side.setAttribute('aria-label', 'Cross-section');
    obs = new MutationObserver(flat); obs.observe(box, { attributes: true, attributeFilter: ['data-three'] });
    flat();
    if (T.state === 'dead') return;
    D.body.classList.add('tdv-on'); T.state = 'on';
  }
  try { start(); } catch (e) { teardown('host: ' + (e && e.message || e)); }
  T.teardown = teardown;
})();
