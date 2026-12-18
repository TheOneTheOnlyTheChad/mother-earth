/* What Parker saw (sun.html): ONE dated WISPR inner-camera still, 24 Dec 2024 11:50:47 UTC (mid-exposure). Sun additions C;
 * docs/concepts/SUN-ADDITIONS-AC-IMPLEMENTATION-BRIEF.md. A fixed dated view: it does not follow the hourly slider, it is not part of the
 * reference globe and it offers no brightness readout. The image is NASA's L3 file (background-subtracted white light) processed by us for
 * display (assets/sun/wispr/*.json says exactly how); the source is the pinned NASA SDAC copy, whose equivalence to NRL's current release is
 * unverified (Chad's choice, 30 Nov 2026). Both files are checked against pinned sha256 values; on any failure the panel says
 * "Image unavailable" and nothing else on the page is affected. The north arrow is drawn at the image centre, where the direction was
 * computed from the file's own coordinates; the Sun label marks the side and height of the Sun's centre, which is off the left edge. */
(() => {
  'use strict';
  const SIDE = 'assets/sun/wispr/wispr-inner-20241224T115047.json', SIDE_SHA = '48ee82b14662f1c282ca846b5a3322462217c095125c6442e592afb5fb7d2c59';
  const IMG_SHA = '48c1046b2728a2dedf9d2a69983bf4426e21ad732af084a0bcc5c5dcb2a02c66';
  const WAIT_MS = +(window.ME_WISPR_WAIT_MS || 15000);   // tests may shorten it
  const $ = id => document.getElementById(id);
  const box = $('wispr-still'); if (!box) return;
  const state = $('ws-state'), fig = $('ws-fig');
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  const sha = async buf => hex(await crypto.subtle.digest('SHA-256', buf));
  async function get(url, want, ctl) {
    const r = await fetch(url, { signal: ctl.signal }); if (!r.ok) throw new Error('HTTP ' + r.status);
    const buf = await r.arrayBuffer(); if (await sha(buf) !== want) throw new Error('integrity'); return buf;
  }
  let settled = false;   // one outcome per page: shown or failed, never both, never revisited
  // Sun viewer (SUN-LAYOUT-ASSESSMENT §3.6, D4(a)): ME_WISPR_DEFER = load only on Show (idempotent); auto() = released scroll loading
  let st = 'not-requested', started = false, io = null;
  const set = v => { st = v; box.dataset.wstate = v; document.dispatchEvent(new CustomEvent('me:wispr', { detail: v })); };
  const start = () => { if (started) return; started = true; const b = $('ws-show'); if (b) { const f = document.activeElement === b; b.remove(); if (f) { const h = $('ws-h'); h.tabIndex = -1; h.focus(); } } state.textContent = 'loading…'; set('loading'); load(); };
  const auto = () => { if (started || io) return; const b = $('ws-show'); if (b) { b.remove(); state.textContent = 'loading…'; }
    if ('IntersectionObserver' in window) { io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: '400px' }); io.observe(box); } else start(); };
  function fail() { if (settled) return; settled = true; state.textContent = 'Image unavailable'; fig.hidden = true; box.dataset.ready = 'failed'; set('failed'); }
  /** One deadline (WAIT_MS) covers the whole operation: both fetches, the checks and the image decoding (GPT C1, 30 Nov 2026).
   * Ownership: the object URL belongs to this function; it is revoked once the image has decoded (the decoded picture stays on screen) or on
   * any failure or the deadline, and the image's handlers are detached first so a late load can never reveal it. */
  async function load() {
    const ctl = new AbortController(), el = $('ws-img'); let url = null, timer = null;
    const cleanup = ok => { el.onload = el.onerror = null; if (!ok) el.removeAttribute('src'); if (url) { URL.revokeObjectURL(url); url = null; } box.dataset.url = 'released'; };
    const deadline = new Promise((_, no) => { timer = setTimeout(() => { ctl.abort(); no(new Error('deadline')); }, WAIT_MS); });
    const work = (async () => {
      const j = JSON.parse(new TextDecoder().decode(await get(SIDE, SIDE_SHA, ctl)));
      if (!j || j.schema !== 1 || j.kind !== 'wispr-still' || j.image_sha256 !== IMG_SHA || j.mirrored !== false || j.sun_side !== 'left'
        || typeof j.north_at_centre_deg_from_up !== 'number' || j.width !== 960 || j.height !== 1024) throw new Error('shape');
      const img = await get(j.image, IMG_SHA, ctl);
      if (settled) throw new Error('late');   // the deadline already decided: never create a URL after it
      url = URL.createObjectURL(new Blob([img], { type: 'image/webp' })); box.dataset.url = 'held';
      el.width = j.width; el.height = j.height;
      await new Promise((ok, no) => { el.onload = ok; el.onerror = () => no(new Error('decode')); el.src = url; });
      return j;
    })();
    try {
      const j = await Promise.race([work, deadline]);
      if (settled) { cleanup(false); return; }
      cleanup(true);
      // overlay: north arrow at the centre (computed there), Sun label at the left edge at the Sun centre's height
      const W = j.width, H = j.height, cx = (W - 1) / 2, cy = (H - 1) / 2, a = j.north_at_centre_deg_from_up * Math.PI / 180, L = 110;
      const tx = cx + L * Math.sin(a), ty = cy - L * Math.cos(a);
      $('ws-over').innerHTML = `<g class="wsn" data-angle="${j.north_at_centre_deg_from_up}"><line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}"/>`
        + `<path d="M${tx.toFixed(1)} ${ty.toFixed(1)} l${(-14 * Math.sin(a) - 9 * Math.cos(a)).toFixed(1)} ${(14 * Math.cos(a) - 9 * Math.sin(a)).toFixed(1)} M${tx.toFixed(1)} ${ty.toFixed(1)} l${(-14 * Math.sin(a) + 9 * Math.cos(a)).toFixed(1)} ${(14 * Math.cos(a) + 9 * Math.sin(a)).toFixed(1)}"/>`
        + `<text x="${(cx + (L + 26) * Math.sin(a)).toFixed(1)}" y="${(cy - (L + 26) * Math.cos(a) + 10).toFixed(1)}" text-anchor="middle">N</text></g>`
        + `<g class="wss" data-row="${j.sun_row_from_top}"><text x="12" y="${(j.sun_row_from_top + 12).toFixed(1)}">◀ Sun (off the edge)</text></g>`;
      settled = true; state.textContent = 'A dated view from Parker: 24 Dec 2024, 11:50:47 UTC';
      fig.hidden = false; box.dataset.ready = '1'; set('shown');
    } catch (e) { cleanup(false); fail(); work.catch(() => {}); }
    finally { clearTimeout(timer); }
  }
  // released: load when the panel is near the screen (it sits low on the page); without IntersectionObserver, load at once
  window.WisprStill = { load: start, state: () => st, auto };
  if (window.ME_WISPR_DEFER) { state.textContent = 'Not loaded. ';
    const b = document.createElement('button'); b.type = 'button'; b.id = 'ws-show'; b.textContent = 'Show the image (39 KB)'; b.addEventListener('click', start); state.after(b); box.dataset.wstate = st; }
  else auto();
})();
