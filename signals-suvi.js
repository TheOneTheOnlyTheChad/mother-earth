/* Mother Earth · Signals §10 C1: GOES-18 SUVI 131 Å images paired with the X-ray cursor (private preview build).
 * Assessment rev 2 §10–§12 (GPT PASS), display C1-SUVI-DISPLAY-v1 (GPT PASS 52961e2), Chad's private build go 12 Dec 2026.
 * One-way: §10's read-only bridge drives the image; nothing here writes to §10. Minute i shows window ⌊i/4⌋, never nearest.
 * Per attempt: one 20 s deadline; index pinned by name, size and sha256, read with a cap; each frame read to its exact size,
 * sha256 checked, decoded, 640 × 640 checked; image, caption and minute committed in one step; at most one decoded frame. */
(() => {
'use strict';
const $ = id => document.getElementById(id), B = window.__solarBridge;
/* BEGIN BUILDER DATA */
const PIN = ["index-R1.json", 25569, "69073b8a1cbafed1b853c5c467b1b29f1ae8a0e7f6d57ea77dfa1aabb103da9c"];
/* END BUILDER DATA */
const DIR = 'assets/signals/suvi/', LIMIT = 20000, SETTLE = 150, N = 240, NW = 60, PATH_RE = /^frames\/ci131-(\d{4})\.webp$/;
const btn = $('su-open'), status = $('su-status'), view = $('su-view');
const S = { st: 'idle', tok: 0, pg: -1, k: -1, ctl: null, I: null, t0: 0, tm: 0, sl: 0, h0: '', on: false, decoded: 0, retries: 0, ra: 0, why: '', dp: null };
const away = () => !!location.hash && location.hash !== '#solar' && location.hash !== S.h0;   // left the section since the press (read now, not from events)
window.__sgSuviState = Object.freeze({ get st() { return S.st; }, get k() { return S.k; }, get decoded() { return S.decoded; }, get on() { return S.on; },
  get retries() { return S.retries; }, get why() { return S.why; }, get index() { return !!S.I; } });
const p2 = n => String(n).padStart(2, '0');
const hm = m => `${p2(8 + Math.floor(m / 60))}:${p2(m % 60)}`;
const win = k => `${hm(4 * k)}–${hm(4 * k + 4)}`;
const hex = async buf => [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map(b => b.toString(16).padStart(2, '0')).join('');
const err = m => new Error(m);

async function readCapped(r, cap, exact) {
  const big = () => err('larger than expected');
  const n = +r.headers.get('content-length'); if (n > cap) { try { await r.body.cancel(); } catch (e) {} throw big(); }
  const rd = r.body.getReader(), parts = []; let tot = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; tot += value.byteLength;
    if (tot > cap) { try { await rd.cancel(); } catch (e) {} throw big(); } parts.push(value); }
  if (exact && tot !== cap) throw err('shorter than expected');
  const out = new Uint8Array(tot); let o = 0; for (const v of parts) { out.set(v, o); o += v.byteLength; } return out.buffer;
}
function checkIndex(I) {
  const ok = I && I.schema === 'me-signals-suvi-index-1' && I.source && I.source.doi === '10.25921/D60Q-G238' && I.source.version === '1-0-2'
    && I.transform && Number.isFinite(I.transform.L) && Number.isFinite(I.transform.H) && I.transform.H > I.transform.L
    && Array.isArray(I.windows) && I.windows.length === NW && I.windows.every((w, j) => {
      const st = w && w.start, base = w && w.k === j && st === hm(4 * j);
      if (!base) return false;
      if (w.state === 'withheld') { if (typeof w.reason !== 'string' || !w.reason || ['path', 'bytes', 'sha256'].some(f => f in w)) return false; }
      else { const m = ['shown', 'degraded'].includes(w.state) && typeof w.path === 'string' && PATH_RE.exec(w.path);
        if (!(m && m[1] === st.replace(':', '') && Number.isInteger(w.bytes) && w.bytes >= 1 && w.bytes <= 70000
          && /^[0-9a-f]{64}$/.test(w.sha256) && w.w === 640 && w.h === 640)) return false; }
      return w.counts && [w.counts.aperture, w.counts.low, w.counts.high].every(Number.isInteger) && w.header && typeof w.header['DATE-OBS'] === 'string' && typeof w.header['DATE-END'] === 'string'
        && w.header['DATE-BEG'] === `2025-11-11T${st}:00.000` && w.header['DATE-OBS'].startsWith(`2025-11-11T${st}`); });
  if (!ok) throw err('the image index does not have the expected shape');
  return I;
}

if (!$('su-style')) { const st = document.createElement('style'); st.id = 'su-style'; st.textContent = `
#solar .su-box{position:relative;width:100%;max-width:640px;aspect-ratio:1;background:#000;border:1px solid var(--line)}
#solar .su-box canvas{width:100%;height:100%;display:block}#solar .su-ph{position:absolute;inset:0;background:#05070b}
#solar .su-fig{margin:8px 0}#solar .su-fig p{margin:6px 0;font-size:14px}#solar .su-sr{position:absolute;left:-9999px}
#solar .su-tbl{max-height:300px;overflow:auto}`; document.head.appendChild(st); }
function table() {   // per-window disclosure from the index: state, exposures and clipping on the one fixed map
  const I = S.I, t = I.transform, rows = I.windows.map(w => `<tr><td>${win(w.k)}</td><td>${w.state === 'withheld' ? 'withheld: ' + w.reason.replace(/[<>&]/g, '') : w.state}</td><td>${exp(w)}</td>`
    + `<td>${w.counts.low} of ${w.counts.aperture}</td><td>${w.counts.high} of ${w.counts.aperture}</td></tr>`).join('');
  const d = document.createElement('details'); d.className = 'sg-tablebox'; d.id = 'su-tdet';
  d.innerHTML = `<summary>Table: the ${I.windows.length} image windows, exposures and clipping (one fixed display map, ${t.id})</summary><div class="su-tbl"><table class="sg-table" id="su-table">`
    + `<caption>Pixels inside 1.10 solar radii at or below the dark limit, and at or above the bright limit (the brightest value in the set; it is shown, not clipped)</caption>`
    + `<thead><tr><th scope="col">Window (UTC)</th><th scope="col">State</th><th scope="col">Exposures</th><th scope="col">At or below the dark limit</th><th scope="col">At the bright limit</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  view.appendChild(d);
}
// ---------- view (the three parts are always written together)
function shell() {
  if ($('su-box')) return;
  view.innerHTML = `<figure class="su-fig"><div class="su-box" id="su-box"><div class="su-ph" id="su-ph"></div></div>
<figcaption><p id="su-cap"></p><p id="su-min"></p><p id="su-live" class="su-sr" aria-live="polite"></p></figcaption></figure>`;
  view.hidden = false;
}
function setParts(img, cap, min, live) {   // one synchronous step
  const box = $('su-box'), old = box.querySelector('canvas');
  if (img) { if (old) old.remove(); $('su-ph').hidden = true; box.appendChild(img); }
  else { if (old) old.remove(); $('su-ph').hidden = false; }
  $('su-cap').textContent = cap; $('su-min').textContent = min; if (live) $('su-live').textContent = live;
}
const exp = w => `${w.header['DATE-OBS'].slice(11, 19)}–${w.header['DATE-END'].slice(11, 19)} UTC`;
function capText(w) {
  return `Window ${win(w.k)} UTC · exposures ${exp(w)} (from the file header) · Illustrative image of NOAA’s archived SUVI 131 Å composite, processed for display by Mother Earth (fixed logarithmic stretch, 2 × 2 averaging). Not a measurement: NOAA reports a fault, from May 2025, in the calibration and image combining behind these composites.${w.state === 'degraded' ? ' NOAA marks this composite degraded.' : ''}`;
}
const dur = s => { s = Math.round(s); return s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${p2(s % 60)} s`; };
function minText(i, w) {
  const a = Date.UTC(2025, 10, 11, 8, i), b = a + 6e4, e0 = Date.parse(w.header['DATE-OBS'] + 'Z'), e1 = Date.parse(w.header['DATE-END'] + 'Z');
  const rel = b <= e0 ? `ends ${dur((e0 - b) / 1000)} before the first exposure` : a >= e1 ? `starts ${dur((a - e1) / 1000)} and ends ${dur((b - e1) / 1000)} after the last exposure` : 'contains the exposures';
  return `X-ray minute ${hm(i)}–${hm(i + 1)} UTC lies inside this image’s four-minute window; this minute ${rel}.`;
}

// ---------- lifecycle
const sel = () => B.snapshot().sel;
function alive(tok) { const n = B.snapshot(); return tok === S.tok && n.state === 'ready' && n.generation === S.pg && Math.floor(n.sel / 4) === S.k; }
function abort() { clearTimeout(S.tm); clearTimeout(S.sl); if (S.ctl) { S.ctl.abort(); S.ctl = null; } S.tok++; }
function toIdle(msg) {
  abort(); if (S.on) { B.off(onParent); S.on = false; }
  S.st = 'idle'; S.I = null; S.k = -1; S.pg = -1; S.why = '';
  view.innerHTML = ''; view.hidden = true; btn.hidden = false;
  const r = B.snapshot().state === 'ready'; btn.disabled = !r; btn.textContent = 'Show the Sun’s image for the selected minute';
  status.textContent = msg || (r ? 'Not loaded. Nothing is fetched until you ask.' : 'Available once the X-ray record above is loaded.');
}
function failed(tok, why) {
  if (tok !== S.tok) return; abort(); S.st = 'failed'; S.why = why;
  const w = S.k >= 0 ? ` for ${win(S.k)} UTC` : '';
  if ($('su-box')) setParts(null, `Couldn’t show the image${w} (${why}).`, '', `Couldn’t show the image${w}.`);
  status.textContent = `Couldn’t show the image${w} (${why}). The X-ray record above is not affected.`;
  btn.hidden = false; btn.disabled = false; btn.textContent = 'Try again';
}
function onParent(type, n) {
  if (type === 'cleared' || type === 'failed' || n.state !== 'ready' || n.generation !== S.pg) { toIdle(); return; }
  if (type !== 'selection' || S.st === 'idle') return;
  const k = Math.floor(n.sel / 4);
  if (k === S.k) { if (S.st === 'showing') { const w = S.I.windows[k]; $('su-min').textContent = minText(n.sel, w); } return; }
  move(k, n.sel, performance.now());
}
function move(k, i, t0) {   // another window: hide the image at once, then load after a short settle
  if ($('su-box')) setParts(null, `Loading the image for ${win(k)} UTC…`, `X-ray minute ${hm(i)} (image loading)`);
  if (!S.I) { S.k = k; return; }   // the index load in flight picks up the current window at its end
  abort(); S.k = k; S.t0 = t0; S.st = 'pending'; S.ra = 1;
  const tok = S.tok; S.sl = setTimeout(() => frame(tok), SETTLE);
}
async function getRetry(url, ctl, tok, cap, exact) {
  const left = () => LIMIT - (performance.now() - S.t0);
  const get = async () => { const r = await fetch(url, { signal: ctl.signal }); if (!r.ok) throw err(`HTTP ${r.status}`); return readCapped(r, cap, exact); };
  try { return await get(); } catch (e) {
    if (!(e instanceof TypeError) || tok !== S.tok || left() < 0 || S.ra < 1) throw e; S.ra--; S.retries++; return get(); }   // one retry per attempt
}
function arm(tok) { clearTimeout(S.tm); S.tm = setTimeout(() => failed(tok, 'it took longer than 20 seconds'), Math.max(0, LIMIT - (performance.now() - S.t0))); }
const late = () => performance.now() - S.t0 >= LIMIT;
async function decode(buf, tok) {   // one decode at a time; counted before the await; a superseded result is closed by its owner
  while (S.dp) { await S.dp.catch(() => {}); if (tok !== S.tok) return null; if (late()) throw err('it took longer than 20 seconds'); }
  S.decoded++; const p = createImageBitmap(new Blob([buf], { type: 'image/webp' })); S.dp = p;
  try { return await p; } catch (e) { S.decoded--; throw e; } finally { if (S.dp === p) S.dp = null; }
}
async function frame(tok) {
  if (tok !== S.tok) return;
  if (away() || document.visibilityState !== 'visible') { S.st = 'pending'; return; }   // read the current section before starting work
  const k = S.k, w = S.I.windows[k], ctl = new AbortController(); S.ctl = ctl; arm(tok);
  if (w.state === 'withheld') { clearTimeout(S.tm); S.ctl = null; S.st = 'showing'; setParts(null, `No usable image for ${win(k)} UTC (${w.reason}).`, minText(sel(), w), `No usable image for ${win(k)} UTC.`); return; }
  let bmp = null;
  try {
    const buf = await getRetry(DIR + w.path, ctl, tok, w.bytes, true);
    if (late()) throw err('it took longer than 20 seconds'); if (!alive(tok)) return;
    if (await hex(buf) !== w.sha256) throw err('the image does not match its fingerprint');
    if (late()) throw err('it took longer than 20 seconds'); if (!alive(tok)) return;
    bmp = await decode(buf, tok); if (!bmp) return;
    if (bmp.width !== 640 || bmp.height !== 640) throw err('the image has the wrong size');
    const c = document.createElement('canvas'); c.width = c.height = 640; c.setAttribute('role', 'img');
    c.setAttribute('aria-label', `GOES-18 SUVI 131 Å image of the Sun, window ${win(k)} UTC (illustrative)`);
    c.getContext('2d').drawImage(bmp, 0, 0);
    if (late()) throw err('it took longer than 20 seconds');   // checked after preparation, immediately before the commit
    if (!alive(tok)) return;
    if (document.visibilityState !== 'visible' || away()) { S.st = 'pending'; return; }
    clearTimeout(S.tm); S.ctl = null; S.st = 'showing'; S.why = '';
    setParts(c, capText(w), minText(sel(), w), `Showing the image for ${win(k)} UTC.`);   // commit
    status.textContent = 'Showing the Sun’s image for the selected X-ray minute. Move the X-ray cursor to change it.';
    btn.hidden = true;
  } catch (e) {
    if (tok !== S.tok || e.name === 'AbortError' && !late()) return;
    failed(tok, e.name === 'AbortError' ? 'it took longer than 20 seconds' : e.message || 'the image could not be shown');
  } finally { if (bmp) { bmp.close(); S.decoded--; } }
}
async function open(t0, h0) {
  const n = B.snapshot(); if (n.state !== 'ready' || S.st === 'loading') return;
  abort(); S.t0 = t0; S.pg = n.generation; S.k = Math.floor(n.sel / 4); S.h0 = typeof h0 === 'string' ? h0 : location.hash; S.retries = 0; S.ra = 1; S.why = '';
  if (!S.on) { B.on(onParent); S.on = true; }
  shell(); btn.disabled = true; status.textContent = 'Loading the image index and one image…';
  setParts(null, `Loading the image for ${win(S.k)} UTC…`, `X-ray minute ${hm(n.sel)} (image loading)`);
  if (away()) { S.st = 'pending'; status.textContent = 'Paused: you moved to another section. It loads when you come back to this one.'; return; }
  if (S.I) { S.st = 'pending'; return frame(S.tok); }
  S.st = 'loading'; const tok = S.tok, ctl = new AbortController(); S.ctl = ctl; arm(tok);
  try {
    const buf = await getRetry(DIR + PIN[0], ctl, tok, Math.floor(PIN[1] * 1.25), false);
    if (tok !== S.tok) return; if (late()) throw err('it took longer than 20 seconds');
    if (buf.byteLength !== PIN[1] || await hex(buf) !== PIN[2]) throw err('the image index does not match its fingerprint');
    if (tok !== S.tok) return;
    S.I = checkIndex(JSON.parse(new TextDecoder().decode(buf))); table();
    const m = B.snapshot(); if (m.state !== 'ready' || m.generation !== S.pg) return toIdle();
    S.k = Math.floor(m.sel / 4); S.st = 'pending'; S.ctl = null; return frame(tok);
  } catch (e) {
    if (tok !== S.tok || e.name === 'AbortError' && !late()) return;
    failed(tok, e.name === 'AbortError' ? 'it took longer than 20 seconds' : e.message || 'the image index could not be read');
  }
}
function resume() {   // back on the page or the section: re-request the current window if §10 is unchanged
  if (S.st !== 'pending') return; const n = B.snapshot();
  if (n.state !== 'ready' || n.generation !== S.pg) return toIdle();
  if (!S.I) { S.st = 'failed'; return open(performance.now(), S.h0); }
  move(Math.floor(n.sel / 4), n.sel, performance.now());
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (S.ctl || S.sl) { abort(); if (S.st !== 'idle' && S.st !== 'failed') S.st = 'pending'; } }
  else resume();
});
addEventListener('hashchange', () => {
  if (away()) { if (S.ctl || S.sl || S.st === 'loading') { abort(); if (S.st === 'loading' || S.st === 'pending') S.st = 'pending'; } }
  else resume();
});
addEventListener('pagehide', () => { if (S.st !== 'idle') toIdle('Released when you left the page. Nothing is loaded; open it again to reload.'); });
window.__sgSuvi = Object.freeze({ open: (t0, h0) => { open(typeof t0 === 'number' ? t0 : performance.now(), h0); } });
})();
