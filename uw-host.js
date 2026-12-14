/* Mother Earth · Unified Workspace — Stage 2.a internal proof: the Signals explorer host (proof branch only).
 * Loaded only on signals.html?uw=proof (the released page is unchanged without it). One subject is shown at a time;
 * the host calls only the functions the modules export (open/pause/resume/release, loader cancel); it never dispatches
 * synthetic lifecycle events. Proof subjects: §1 Landsat + C7, §3 swell + C4, §4 sound + whole day, §12B GW.
 * Retention: at most 3 subjects hold loaded viewers; activating a 4th evicts the least recently used inactive one
 * (parent and secondary views count as one subject; secondaries are released before their parent). */
(() => {
'use strict';
if (window.__uwHost) return;
const $ = id => document.getElementById(id);
const CAP = 3;
const LEAVE = 'Stopped when you left this subject. Nothing was loaded; open it again to load.';
const EVICT = 'Released to keep at most three subjects loaded. Nothing is loaded or playing; open it again to reload.';
const LIVE = new Set(['loading', 'ready', 'visual-only', 'text-only']);
const st = g => { try { const o = g(); return o ? o.state : 'idle'; } catch (e) { return 'idle'; } };
const L = () => window.__uwLoaders || {};
// views listed dependants first: pause and release run in this order; resume runs in reverse (parent first)
const SUBJ = {
  em: { label: '1. Electromagnetic', views: [
    { id: 'C7', state: () => st(() => window.__sgS2pairState), mod: () => window.__sgS2pair, loader: 's2' },
    { id: '§1', state: () => st(() => window.__sgLandsatState), mod: () => window.__sgLandsat, loader: 'em' }] },
  swell: { label: '3. Ocean swell', views: [
    { id: 'C4', state: () => st(() => window.__sgSwellDirState), loader: 'swd',
      mod: () => window.__sgSwellDir && { pause() { if (window.__sgSwellDirState.state === 'loading') window.__sgSwellDir.close(LEAVE); },
        resume() {}, release(m) { window.__sgSwellDir.close(m); } } },
    { id: '§3', state: () => st(() => window.__signals), mod: () => window.__sgSwell }] },
  sound: { label: '4. Underwater sound', views: [
    { id: 'day', state: () => st(() => window.__sgSoundscapeState), loader: 'sdd',
      mod: () => window.__sgSoundscape && { pause() { if (window.__sgSoundscapeState.state === 'loading') window.__sgSoundscape.close(LEAVE); },
        resume() {}, release(m) { window.__sgSoundscape.close(m); } } },
    { id: '§4', state: () => st(() => window.__sgSoundState), mod: () => window.__sgSound, loader: 'sound' }] },
  gw: { label: '12B. Gravitational waves', views: [
    { id: '§12B', state: () => st(() => window.__sgGwState), mod: () => window.__sgGw, loader: 'gw' }] } };
const KEYS = Object.keys(SUBJ), HOME = 'overview';
const H = { active: null, mru: [], evictions: [], log: [] };
const say = m => { H.log.push([Math.round(performance.now()), m]); if (H.log.length > 200) H.log.shift(); };

// ---------- shell: banner, subject bar, phone chooser sheet (a modal dialog: inert background, Escape, focus return)
const main = $('sg-main'), lede = main.querySelector('.sg-lede');
document.body.classList.add('uw-proof');
const bar = document.createElement('div'); bar.className = 'uw-bar';
bar.innerHTML = `<p class="uw-banner"><b>Internal proof (Unified Workspace Stage 2.a).</b> Not the released page: four subjects only. <a href="signals.html">Open the full Signals page</a>.</p>
<nav class="uw-subj" aria-label="Signals subjects"><a href="#overview">Overview</a>${KEYS.map(k => `<a href="#${k}">${SUBJ[k].label}</a>`).join('')}</nav>
<button type="button" class="uw-pick" id="uw-pick" aria-haspopup="dialog" aria-controls="uw-sheet">Subject: <span id="uw-pick-now">Overview</span></button>
<p class="uw-note" id="uw-note" role="status" aria-live="polite"></p>
<dialog class="uw-sheet" id="uw-sheet" aria-labelledby="uw-sheet-h"><div class="uw-sheet-top"><h3 id="uw-sheet-h">Choose a subject</h3><button type="button" id="uw-sheet-close">Close</button></div>
<ul>${['overview', ...KEYS].map(k => `<li><a href="#${k}">${k === HOME ? 'Overview' : SUBJ[k].label}</a></li>`).join('')}</ul></dialog>`;
lede.after(bar);
const stub = document.createElement('section'); stub.id = 'uw-other'; stub.className = 'sg-obs'; stub.hidden = true;
stub.innerHTML = '<h2 tabindex="-1" id="uw-other-h">Not part of this proof</h2><p id="uw-other-p"></p>';
bar.after(stub);
const sheet = $('uw-sheet'), pick = $('uw-pick');
let opener = null;
pick.addEventListener('click', () => { opener = pick; sheet.showModal(); const cur = sheet.querySelector('a[aria-current]') || sheet.querySelector('a'); cur.focus(); });
$('uw-sheet-close').addEventListener('click', () => sheet.close());
sheet.addEventListener('close', () => { const o = opener; opener = null; if (o && !sheet.dataset.went) o.focus(); delete sheet.dataset.went; });
sheet.addEventListener('click', ev => { if (ev.target === sheet) sheet.close(); if (ev.target.closest('a')) { sheet.dataset.went = '1'; sheet.close(); } });

// sections: only the proof subjects and the Overview take part; every other section is hidden in proof mode
const SECT = {}; for (const k of [HOME, ...KEYS]) SECT[k] = $(k);
for (const el of main.querySelectorAll(':scope > section, :scope > .sg-cat')) if (!Object.values(SECT).includes(el) && el !== stub) { el.hidden = true; el.dataset.uwOff = '1'; }
for (const k in SECT) { SECT[k].hidden = true; SECT[k].inert = true; }

// ---------- lifecycle
const retained = k => k !== HOME && SUBJ[k] && SUBJ[k].views.some(v => LIVE.has(v.state()) || (v.loader && L()[v.loader] && L()[v.loader].pending));
function leave(k) {
  if (!SUBJ[k]) return;
  for (const v of SUBJ[k].views) { const ld = v.loader && L()[v.loader]; if (ld && ld.pending) { ld.cancel(LEAVE); say(`cancel loader ${v.id}`); }
    const m = v.mod(); if (m && m.pause) { m.pause(); say(`pause ${v.id} (${v.state()})`); } }
}
function come(k) {
  if (!SUBJ[k]) return;
  for (const v of [...SUBJ[k].views].reverse()) { const m = v.mod(); if (m && m.resume) { m.resume(); say(`resume ${v.id}`); } }
}
function evict(k) {
  for (const v of SUBJ[k].views) { const ld = v.loader && L()[v.loader]; if (ld && ld.pending) ld.cancel(EVICT);
    const m = v.mod(); if (m && m.release && v.state() !== 'idle') { m.release(EVICT); say(`release ${v.id}`); } }
  H.evictions.push(k); $('uw-note').textContent = `Released “${SUBJ[k].label}” to keep at most three subjects loaded; open it again to reload.`;
}
function enforce() {
  const held = H.mru.filter(retained);
  while (held.length > CAP) { const victim = [...held].reverse().find(k => k !== H.active); if (!victim) break; evict(victim); held.splice(held.indexOf(victim), 1); }
}
function touch(k) { if (k === HOME || !SUBJ[k]) return; H.mru = [k, ...H.mru.filter(x => x !== k)]; }

function activate(key, focus) {
  const k = key && (SECT[key] ? key : null);
  const prev = H.active, next = k || (key ? 'other' : HOME);
  if (prev === next && next !== 'other') return;
  if (prev && prev !== 'other') { leave(prev); const el = SECT[prev]; el.hidden = true; el.inert = true; }
  stub.hidden = true;
  H.active = next; say(`activate ${next}`);
  if (next === 'other') { $('uw-other-p').innerHTML = `“#${key.replace(/[^\w-]/g, '')}” is not one of the four subjects in this internal proof. <a href="signals.html#${encodeURIComponent(key)}">Open it on the full Signals page</a>.`; stub.hidden = false; }
  else { const el = SECT[next]; el.hidden = false; el.inert = false; come(next); touch(next); }
  for (const a of bar.querySelectorAll('a[href^="#"]')) { if (a.getAttribute('href') === '#' + next) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
  $('uw-pick-now').textContent = next === HOME ? 'Overview' : next === 'other' ? 'Not in this proof' : SUBJ[next].label;
  $('uw-note').textContent = '';
  enforce();
  if (focus) { const h = next === 'other' ? $('uw-other-h') : SECT[next].querySelector('h2,h3'); if (h) { if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  main.scrollIntoView({ block: 'start' });
}
const route = () => decodeURIComponent((location.hash || '').slice(1));
addEventListener('hashchange', () => activate(route(), true));
// a viewer opened inside the active subject can make it the 4th held one: re-check when any status line changes
let q = 0; new MutationObserver(() => { if (q) return; q = 1; queueMicrotask(() => { q = 0; enforce(); }); })
  .observe(main, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['hidden', 'disabled'] });
// bfcache: modules release on pagehide (unchanged); on a restored page the active subject is shown again as it was left
addEventListener('pageshow', e => { if (e.persisted) { say('pageshow persisted'); const a = H.active; H.active = null; activate(a === HOME ? '' : a, false); } });

window.__uwHost = Object.freeze({ get active() { return H.active; }, get mru() { return H.mru.slice(); }, get evictions() { return H.evictions.slice(); },
  get log() { return H.log.slice(); }, get held() { return H.mru.filter(retained); }, cap: CAP, subjects: Object.freeze(KEYS.slice()) });
activate(route(), false);
})();
