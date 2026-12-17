/* Mother Earth · Signals §9 ionosphere: one ionogram image with separately drawn, labelled overlays. Generic source; the image
 * pins, alt text and overlay marks are injected by phase1/signals/build_iono.py at enable time and live only in enabled exports.
 * Lifecycle as the other Signals sections: one 15 s deadline (rechecked before reveal); capped read; length and sha256 before
 * decode; one generation per Open; integrity failures terminal, network/timeout/decode retryable; nothing partial is shown. */
(() => {
'use strict';
/* BEGIN BUILDER DATA */
const P = null;
/* END BUILDER DATA */
const $ = id => document.getElementById(id), btn = $('io-open'), st = $('io-status'), view = $('io-view');
const DIR = 'assets/signals/ionosphere/', DEADLINE_MS = 15000;
const S = { state: 'idle', why: '', kind: '', gen: 0, ctl: null, url: '' };
window.__sgIonoState = Object.freeze({ get state() { return S.state; }, get why() { return S.why; }, get kind() { return S.kind; }, get gen() { return S.gen; } });
const E = (m, kind) => Object.assign(new Error(m), { kind });
const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }
function clearView() { view.hidden = true; view.inert = false; view.style.visibility = ''; view.innerHTML = ''; if (S.url) { URL.revokeObjectURL(S.url); S.url = ''; } }
function fail(gen, why, kind) {
  if (gen !== S.gen) return;
  retire(); clearView(); S.state = 'failed'; S.why = why; S.kind = kind;
  const again = kind !== 'integrity';
  st.textContent = `Couldn’t show the ionogram (${why}). Nothing is drawn.` + (again ? '' : ' The same file would fail again, so there is no retry; reloading the page checks it once more.')
    + ' The description stays available, and the source’s own copy is linked below.';
  btn.hidden = !again; btn.disabled = false; btn.textContent = 'Try again';
}
async function readCapped(r, cap) {
  const big = () => E('stopped reading the image: larger than expected', 'integrity');
  if (+r.headers.get('content-length') > cap) { try { await r.body.cancel(); } catch (e) { /* ignore */ } throw big(); }
  if (!r.body || !r.body.getReader) { const b = await r.arrayBuffer(); if (b.byteLength > cap) throw big(); return b; }
  const rd = r.body.getReader(), parts = []; let tot = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; tot += value.byteLength;
    if (tot > cap) { try { await rd.cancel(); } catch (e) { /* ignore */ } throw big(); } parts.push(value); }
  const out = new Uint8Array(tot); let o = 0; for (const v of parts) { out.set(v, o); o += v.byteLength; } return out.buffer;
}
function build(img) {
  const [, , , , w, h] = P.img;
  const marks = P.marks.map(([n, x, y, k, ax, ay]) => `<g class="io-m io-${k}"><line x1="${x}" y1="${y}" x2="${ax}" y2="${ay}"/><circle class="io-end" cx="${ax}" cy="${ay}" r="3.5"/>`
    + `<circle cx="${x}" cy="${y}" r="11"/><text x="${x}" y="${y + 5}" text-anchor="middle">${n}</text></g>`).join('');
  view.innerHTML = `<figure class="io-fig"><div class="io-box" id="io-box"></div>
<svg id="io-svg" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${marks}</svg>
<figcaption class="io-svg-note">The image is shown exactly as the source rendered it; nothing in it is changed. The numbered circles and lines are <b>Mother Earth’s own labels</b>, a separate layer drawn on top. <label><input type="checkbox" id="io-show" checked> Show Mother Earth’s labels</label> (switch them off to see the original alone)</figcaption></figure>`;
  img.id = 'io-img'; img.alt = view.dataset.alt || ''; img.width = w; img.height = h; $('io-box').append(img, $('io-svg'));
  $('io-show').addEventListener('change', e => { $('io-svg').style.display = e.target.checked ? '' : 'none'; });
}
async function open(t0) {
  retire(); clearView();
  const gen = S.gen, ctl = new AbortController(); S.ctl = ctl; S.state = 'loading'; S.why = ''; S.kind = '';
  btn.disabled = true; btn.hidden = false; st.textContent = 'Loading the ionogram…';
  const LATE = 'it took longer than 15 seconds', left = () => DEADLINE_MS - (performance.now() - t0);
  const timer = setTimeout(() => fail(gen, LATE, 'timeout'), Math.max(0, left()));
  const alive = () => gen === S.gen && S.state === 'loading' && !ctl.signal.aborted;
  try {
    if (!P) throw E('this page was built without the image', 'integrity');
    const [file, bytes, sha, mime] = P.img;
    let r;
    try { r = await fetch(DIR + file, { signal: ctl.signal, cache: 'no-cache' }); }
    catch (e) { throw E(e.name === 'AbortError' ? 'the request was cancelled' : 'the image could not be fetched', 'network'); }
    if (!r.ok) throw E(`image: HTTP ${r.status}`, 'network');
    const buf = await readCapped(r, bytes);
    if (!alive()) return;
    if (buf.byteLength !== bytes || await hex(buf) !== sha) throw E('the image does not match its fingerprint', 'integrity');
    if (!alive()) return;
    const img = new Image(); S.url = URL.createObjectURL(new Blob([buf], { type: mime })); img.src = S.url;
    try { await img.decode(); } catch (e) { throw E('the image could not be decoded', 'decode'); }
    if (!alive()) return;
    if (img.naturalWidth !== P.img[4] || img.naturalHeight !== P.img[5]) throw E('the image has unexpected dimensions', 'integrity');
    view.style.visibility = 'hidden'; view.inert = true; view.hidden = false; build(img);
    if (left() < 0) throw E(LATE, 'timeout');
    clearTimeout(timer); S.ctl = null; S.state = 'ready';
    view.style.visibility = ''; view.inert = false; btn.hidden = true;
    st.textContent = 'Loaded: the ionogram as the source rendered it, with Mother Earth’s numbered labels drawn as a separate layer on top.';
  } catch (e) {
    clearTimeout(timer);
    if (!alive()) return;
    fail(gen, e.message || 'the ionogram could not be shown', e.kind || 'network');
  }
}
// tiles host (D-2): the same release, with the host's message; pagehide unchanged
const rel = m => {
  if (S.state === 'idle') return;
  retire(); clearView(); S.state = 'idle'; btn.hidden = false; btn.disabled = false; btn.textContent = 'Show the ionogram';
  st.textContent = m || 'Closed when you left. Nothing is shown; open it again to load.';
};
addEventListener('pagehide', () => rel());
window.__sgIono = Object.freeze({ open, pause: () => { if (S.state === 'loading') rel('Stopped when you left this subject. Nothing was loaded; open it again to load.'); }, resume() {}, release: m => rel(m) });
})();
