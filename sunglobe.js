/* Sun globe (sun.html). Self-contained; loads globe.gl itself (never by a blocking tag).
 * MOON-SUN-GLOBES-PROPOSAL rev 2.3 §3.2. One picture: NASA/SDO HMI continuum, fetched hourly by OUR hub; this page never calls SDO.
 *
 * WHAT IS DRAWN
 *   The picture is a view of the Sun's disc from near Earth. It is wrapped on the Earth-facing part of a sphere by orthographic
 *   projection from three measured numbers (disc centre cx, cy and radius R, by a circle fit to the limb in the picture itself)
 *   and one computed angle (B0, the tilt of the Sun's axis toward Earth on that date).
 *   Globe longitude 0 is the centre of the disc as seen from Earth; positive longitude is solar WEST (right, with north up).
 *     x =  cos(lat) sin(lon)                      (right)
 *     y =  sin(lat) cos(B0) − cos(lat) cos(lon) sin(B0)   (up)
 *     z =  sin(lat) sin(B0) + cos(lat) cos(lon) cos(B0)   (toward Earth; z ≤ 0 is the far side)
 *     pixel = (cx + R·x, cy − R·y)
 *   ASSUMPTION, checked outside this file before release (see the review packet): solar north is UP in SDO's browse image.
 *   MASK: nothing with z ≤ 0, and nothing farther than MASK_RHO of the radius from the disc centre, is ever taken from the picture.
 *   That keeps the stretched limb, the black sky and SDO's printed caption off the sphere. Everything else is drawn plain and
 *   reads "Outside this image's view".
 *
 * TIMES (three, never merged)
 *   observed_at is not known and is never shown. The page shows "File updated at …" (SDO's Last-Modified, via the hub) and when the
 *   hub retrieved it. AGE LIMIT: the picture is shown only while (now − file updated) < age_limit_s (three hours).
 *   "now" is the HUB'S clock as read with the pointer, carried forward by ELAPSED time on this device: the larger of the
 *   monotonic timer's and the wall clock's advance since that read. Setting the device clock back therefore cannot lengthen a
 *   picture's life; a sleep (where the monotonic timer may stand still) or a clock set forward can only shorten it.
 *   Expiry is SCHEDULED for the picture's own deadline (a timer set for that instant), and also checked every 15 s and on resume,
 *   so the picture goes at the limit, not at the next poll. At the limit the picture is removed: "No recent picture".
 *   A newer pointer whose picture cannot be loaded or placed never displaces a picture that is still valid.
 *
 * MODES (Sun step 2 rev 2 §5.1; Chad's go 30 Nov 2026: D7 Reference is the default)
 *   "Reference (EUV, 1 June 2012)": the whole-Sun composite loaded and checked by sunref.js. Globe longitude = Carrington − 180, so
 *   Earth's view on 1 June 2012 (Carrington 272.86°) is globe longitude 92.86°. Unsampled texels are forced to the plain colour in the
 *   globe's shader from the categorical mask (nearest filtering), so no colour reaches them by filtering at any distance.
 *   "Recent Earth-facing picture": everything above, unchanged. Its age rule runs in both modes (expiry happens while hidden), and
 *   switching to it runs tick() first. Every selection is a new generation; leaving Reference cancels its load; a result that arrives
 *   for an old generation, or after 15 s, is disposed by this file and never shown. This file owns the globe's map texture in both
 *   modes (globe.gl's own loader is used once, at start, for the plain body). */
(() => {
  'use strict';
  const HUB = 'https://mother-earth.chadoberholzer.workers.dev';
  const LIB = 'https://unpkg.com/globe.gl@2.45.0/dist/globe.gl.min.js', LIB_WAIT_MS = 12000, IMG_WAIT_MS = 20000, META_WAIT_MS = 12000;
  const TICK_MS = 15000, REFETCH_MS = 10 * 60000, MASK_RHO = 0.97, TW = 2048, TH = 1024, DEG = Math.PI / 180;
  const PLAIN = [38, 43, 51], HATCH = [58, 64, 74];
  const REF_WAIT_MS = 15000;
  const $ = id => document.getElementById(id);
  const el = $('sg-globe'), state = $('sg-state'), read = $('sg-read'), times = $('sg-times'), why = $('sg-why');
  if (!el) return;

  // ---------- pure parts (also used by the tests through window.SunGlobe)
  /** B0 in degrees for a UTC instant: heliographic latitude of the centre of the disc as seen from Earth (Meeus, Astronomical Algorithms, ch. 25 and 29; low-precision solar longitude, good to ~0.01°). */
  function sunB0(ms) {
    const JD = ms / 86400000 + 2440587.5, T = (JD - 2451545) / 36525;
    const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T, M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) * DEG;
    const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M) + (0.019993 - 0.000101 * T) * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M);
    const lam = L0 + C - 0.00569 - 0.00478 * Math.sin((125.04 - 1934.136 * T) * DEG);
    const K = 73.6667 + 1.3958333 * (JD - 2396758) / 36525;
    return Math.asin(Math.sin((lam - K) * DEG) * Math.sin(7.25 * DEG)) / DEG;
  }
  /** Disc coordinates of a surface point: { x, y, z } in units of the radius (see the header). */
  function toDisc(lat, lon, b0) {
    const cl = Math.cos(lat * DEG), sl = Math.sin(lat * DEG), cb = Math.cos(b0 * DEG), sb = Math.sin(b0 * DEG), co = Math.cos(lon * DEG);
    return { x: cl * Math.sin(lon * DEG), y: sl * cb - cl * co * sb, z: sl * sb + cl * co * cb };
  }
  /** Is this surface point taken from the picture? */
  function seen(lat, lon, b0) { const d = toDisc(lat, lon, b0); return d.z > 0 && Math.hypot(d.x, d.y) <= MASK_RHO; }
  /** Circle fit to the limb. data = RGBA bytes. Returns { cx, cy, R, rms, n } or null when the picture does not hold one clean bright disc. */
  function fitDisc(data, w, h) {
    const T = 40, lum = (x, y) => { const o = (y * w + x) * 4; return Math.max(data[o], data[o + 1], data[o + 2]); };
    const pts = [];
    const run = (len, at) => { let best = 0, b0 = -1, cur = 0, c0 = 0; for (let i = 0; i < len; i++) { if (at(i) > T) { if (!cur) c0 = i; cur++; if (cur > best) { best = cur; b0 = c0; } } else cur = 0; } return best ? [b0, b0 + best - 1, best] : null; };
    for (let y = 0; y < h; y += 2) { const r = run(w, x => lum(x, y)); if (r && r[2] >= 0.3 * w) { if (r[0] > 0) pts.push([r[0] - 0.5, y]); if (r[1] < w - 1) pts.push([r[1] + 0.5, y]); } }
    for (let x = 0; x < w; x += 2) { const r = run(h, y => lum(x, y)); if (r && r[2] >= 0.3 * h) { if (r[0] > 0) pts.push([x, r[0] - 0.5]); if (r[1] < h - 1) pts.push([x, r[1] + 0.5]); } }
    if (pts.length < 200) return null;
    const fit = P => {   // Kåsa: x² + y² + D x + E y + F = 0, least squares
      let sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0, sz = 0, sxz = 0, syz = 0; const n = P.length;
      for (const [x, y] of P) { const z = x * x + y * y; sx += x; sy += y; sxx += x * x; syy += y * y; sxy += x * y; sz += z; sxz += x * z; syz += y * z; }
      const A = [[sxx, sxy, sx], [sxy, syy, sy], [sx, sy, n]], B = [-sxz, -syz, -sz];
      const det = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
      const d = det(A); if (!d) return null;
      const col = k => A.map((r, i) => r.map((v, j) => j === k ? B[i] : v));
      const D = det(col(0)) / d, E = det(col(1)) / d, F = det(col(2)) / d, cx = -D / 2, cy = -E / 2, R2 = cx * cx + cy * cy - F;
      return R2 > 0 ? { cx, cy, R: Math.sqrt(R2) } : null;
    };
    let c = fit(pts); if (!c) return null;
    const res = P => P.map(([x, y]) => Math.hypot(x - c.cx, y - c.cy) - c.R);
    const keep = pts.filter((p, i, a) => Math.abs(Math.hypot(p[0] - c.cx, p[1] - c.cy) - c.R) < 4);   // drop stray edges (a caption, a sunspot at the threshold) and fit once more
    if (keep.length < 200) return null;
    c = fit(keep); if (!c) return null;
    const r = res(keep), rms = Math.sqrt(r.reduce((s, v) => s + v * v, 0) / r.length);
    if (!(c.R > 0.35 * w && c.R < 0.5 * w) || Math.abs(c.cx - w / 2) > 0.06 * w || Math.abs(c.cy - h / 2) > 0.06 * h || rms > 1.5 || keep.length < 0.8 * pts.length) return null;
    return { cx: c.cx, cy: c.cy, R: c.R, rms, n: keep.length };
  }
  /** Equirectangular texture for the sphere: picture where seen(), plain hatch elsewhere. src = RGBA bytes of the picture (null → all plain). */
  function buildTexture(src, w, h, g, b0) {
    const out = new Uint8ClampedArray(TW * TH * 4), cb = Math.cos(b0 * DEG), sb = Math.sin(b0 * DEG);
    for (let j = 0; j < TH; j++) {
      const lat = (90 - (j + 0.5) / TH * 180) * DEG, cl = Math.cos(lat), sl = Math.sin(lat);
      for (let i = 0; i < TW; i++) {
        const lon = ((i + 0.5) / TW * 360 - 180) * DEG, co = Math.cos(lon), o = (j * TW + i) * 4;
        let r = PLAIN[0], gg = PLAIN[1], b = PLAIN[2];
        if (((i + j * 2) & 31) < 3) { r = HATCH[0]; gg = HATCH[1]; b = HATCH[2]; }
        if (src) { const z = sl * sb + cl * co * cb;
          if (z > 0) { const x = cl * Math.sin(lon), y = sl * cb - cl * co * sb;
            if (x * x + y * y <= MASK_RHO * MASK_RHO) { const px = Math.round(g.cx + g.R * x), py = Math.round(g.cy - g.R * y);
              if (px >= 0 && py >= 0 && px < w && py < h) { const s = (py * w + px) * 4; r = src[s]; gg = src[s + 1]; b = src[s + 2]; } } } }
        out[o] = r; out[o + 1] = gg; out[o + 2] = b; out[o + 3] = 255;
      }
    }
    return out;
  }
  const fmt = (v, pos, neg) => Math.abs(v) < .5 ? '0°' : Math.round(Math.abs(v)) + '°' + (v >= 0 ? pos : neg);
  const norm = lng => ((lng + 180) % 360 + 360) % 360 - 180;
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], p2 = n => String(n).padStart(2, '0');
  const utc = ms => { const d = new Date(ms); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}, ${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())} UTC`; };
  const ageText = s => { const m = Math.floor(s / 60); return m < 1 ? 'under a minute ago' : m < 60 ? `${m} min ago` : `${Math.floor(m / 60)} h ${m % 60} min ago`; };
  window.SunGlobe = { sunB0, toDisc, seen, fitDisc, buildTexture, MASK_RHO };

  // ---------- state
  let globe = null, dead = false, libOk = false, shown = null /* { image, geom, b0 } */, limitS = 10800, lastMeta = 0, busy = false, plainUrl = null, note = '', deadline = 0;
  // Modes
  const REF = window.SunRef || null, REF_LNG = REF ? REF.EARTH_CARRINGTON - 180 : 0;
  let mode = REF ? 'reference' : 'recent', craftOn = false, Tex = null, mat = null, plainTex = null, U = null, recentTex = null;
  let ref = null /* committed reference: { tex, maskTex, mask, src, dispose } */, refGen = 0, refCtl = null, refState = REF ? 'loading' : 'none', refWhy = '';
  let stubTex = null /* the mask uniform's 1 x 1 placeholder */, badRecent = null /* id of a recent picture that could not be placed */;
  // Clock: the hub's time at the last pointer read, plus elapsed time here (see the header). Before any read: the device clock.
  let sync = null /* { hub, perf, wall } */;
  // Sun viewer (SUN-LAYOUT-ASSESSMENT §3.5): drawn() snapshot; me:sun-map once the words are written (end of turn, deduplicated)
  let expired = false, lastSnap = '', emitQ = false;
  const snap = () => ({ available: !dead, reason: dead ? why.textContent : '', requested: mode, committed: el.dataset.map || 'plain', reference: refState,
    refReason: refState === 'failed' ? refWhy : '', recent: shown ? (badRecent === shown.image.id ? 'could-not-place' : 'ready') : expired ? 'expired' : 'none', craft: !!(U && U.meCraft.value) });
  const queue = () => { if (emitQ) return; emitQ = true; queueMicrotask(() => { emitQ = false; const s = snap(), j = JSON.stringify(s); if (j === lastSnap) return; lastSnap = j;
    document.dispatchEvent(new CustomEvent('me:sun-map', { detail: s })); }); };
  const now = () => sync ? sync.hub + Math.max(performance.now() - sync.perf, Date.now() - sync.wall, 0) : Date.now();
  const ALT = () => innerWidth <= 720 ? 2.6 : 2.2, ALT_MIN = 0.5;
  const alt = () => globe ? Math.max(ALT_MIN, Math.min(ALT(), globe.pointOfView().altitude)) : ALT();
  const fail = msg => { if (dead) return; dead = true; el.hidden = true; $('sg-ctl').hidden = true; if ($('sg-opts')) $('sg-opts').hidden = true; read.hidden = true; times.hidden = true; state.textContent = 'Sun globe unavailable'; why.hidden = false; why.textContent = msg + ' The spacecraft drawing does not need it.'; queue(); };
  Object.assign(window.SunGlobe, { drawn: snap, resize: () => { if (globe && el.clientWidth) { globe.width(el.clientWidth).height(el.clientHeight); globe.controls().maxDistance = 100 * (1 + ALT()); } } });
  const webgl = () => { try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; } };
  const toUrl = px => { const c = document.createElement('canvas'); c.width = TW; c.height = TH; c.getContext('2d').putImageData(new ImageData(px, TW, TH), 0, 0); return c.toDataURL('image/png'); };
  const ageS = im => (now() - Date.parse(im.file_updated)) / 1000;
  /** May this image be on screen at this instant? A usable time, not in the future of the corrected clock, and younger than the limit. */
  const valid = im => !!im && typeof im.file_updated === 'string' && Number.isFinite(Date.parse(im.file_updated)) && ageS(im) >= -60 && ageS(im) < limitS;

  function show() {
    if (!globe) return;
    const v = globe.pointOfView(), lng = norm(v.lng);
    if (mode === 'reference') { const c = ref ? REF.categoryAt(ref.mask, v.lat, lng) : -1, carr = Math.round(((lng + 180) % 360 + 360) % 360) % 360;
      read.textContent = 'Centre of view: ' + fmt(v.lat, 'N', 'S') + ', Carrington longitude ' + carr + '° · ' + (c > 0 ? 'from ' + REF.NAMES[c] : c === 0 ? 'not seen by any of the three spacecraft (drawn plain)' : 'no picture');
      el.dataset.cat = String(c); return; }
    read.textContent = 'Centre of view: ' + fmt(v.lat, 'N', 'S') + ' ' + fmt(lng, 'W', 'E') + ' · ' + (!shown ? 'no picture' : seen(v.lat, lng, shown.b0) ? 'in this picture' : 'outside this image’s view');
  }
  /** Everything the reader is told about time, and the age rule itself. Runs on a timer, on resume, and after every pointer read. */
  function tick() {
    if (dead) return;
    clearTimeout(deadline); deadline = 0;
    if (shown && !valid(shown.image)) {   // the picture has reached its limit: remove it, whether or not the hub answers
      const im = shown.image; shown = null; expired = true; note = `The last picture’s file was updated at ${utc(Date.parse(im.file_updated))}, more than ${Math.round(limitS / 3600)} hours ago.`;
      applyMap();
    }
    if (mode === 'reference') { refWords(); el.dataset.image = shown ? shown.image.id : ''; }
    else if (shown && badRecent !== shown.image.id) { const im = shown.image;
      state.textContent = 'The Sun · drag to turn, or use the buttons';
      times.textContent = `File updated at ${utc(Date.parse(im.file_updated))} (${ageText(Math.max(0, ageS(im)))}). Retrieved by our hub at ${utc(Date.parse(im.retrieved_at))}. The file does not state when the Sun was observed.`;
      el.dataset.image = im.id; }
    else { state.textContent = 'No recent picture'; times.textContent = note || 'The hub has no picture of the Sun younger than three hours.'; el.dataset.image = ''; }
    show();
    // the picture's own deadline: a timer for the instant its age reaches the limit (timers cap at 2^31 ms; ours is at most three hours)
    if (shown) deadline = setTimeout(tick, Math.max(0, Math.ceil(limitS * 1000 - (now() - Date.parse(shown.image.file_updated)))));
    if (now() - lastMeta > REFETCH_MS) refresh();
    queue();
  }
  const loadImage = url => new Promise((res, rej) => { const i = new Image(); i.crossOrigin = 'anonymous'; const t = setTimeout(() => rej(new Error('picture timed out')), IMG_WAIT_MS); i.onload = () => { clearTimeout(t); res(i); }; i.onerror = () => { clearTimeout(t); rej(new Error('picture did not load')); }; i.src = url; });
  /** Load and place one image. Resolves to { image, geom, b0, url } or throws; never touches what is on screen. */
  async function prepare(im) {
    const img = await loadImage(HUB + im.path);
    const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
    const px = g.getImageData(0, 0, c.width, c.height).data, geom = fitDisc(px, c.width, c.height);
    if (!geom) throw new Error('the Sun’s disc could not be located in the picture');
    const b0 = sunB0(Date.parse(im.file_updated));
    const out = document.createElement('canvas'); out.width = TW; out.height = TH; out.getContext('2d').putImageData(new ImageData(buildTexture(px, c.width, c.height, geom, b0), TW, TH), 0, 0);
    return { image: im, geom, b0, canvas: out };
  }
  /** Read the pointer and, if it names a valid picture that is not the one on screen, try to put it up. Failure leaves the screen as it is. */
  async function refresh() {
    if (busy || dead) return; busy = true; lastMeta = now();
    try {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), META_WAIT_MS); let m;
      try { const r = await fetch(HUB + '/snapshot/sunface/meta', { signal: ctl.signal, cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status); m = await r.json(); } finally { clearTimeout(t); }
      if (m && typeof m.now === 'string' && Number.isFinite(Date.parse(m.now))) sync = { hub: Date.parse(m.now), perf: performance.now(), wall: Date.now() };   // every successful read re-anchors to the hub (the reference); between reads only elapsed time moves the clock
      if (m && Number.isFinite(m.age_limit_s) && m.age_limit_s > 0 && m.age_limit_s <= 10800) limitS = m.age_limit_s;   // the hub may shorten the limit, never lengthen it past three hours
      for (const im of [m && m.image, m && m.previous]) {
        if (!valid(im)) continue;
        if (shown && shown.image.id === im.id) break;                                          // already up
        if (shown && Date.parse(im.file_updated) <= Date.parse(shown.image.file_updated)) break;   // never step back to an older picture
        try { const p = await prepare(im); if (!valid(im)) continue; shown = p; expired = false; note = ''; applyMap(); if (globe && mode === 'recent') globe.pointOfView({ lat: p.b0, lng: 0, altitude: alt() }, 0); break; }
        catch (e) { if (!shown) note = 'A picture is on the hub but could not be shown here: ' + e.message + '.'; }
      }
    } catch (e) { if (!shown && !note) note = 'The hub could not be reached for the Sun’s picture.'; }
    finally { busy = false; tick(); }
  }
  function start() {
    if (dead || globe || !libOk) return;
    try {
      plainUrl = toUrl(buildTexture(null, 0, 0, null, 0));
      globe = Globe()(el).width(el.clientWidth).height(el.clientHeight).globeImageUrl(plainUrl).backgroundColor('#05070b').showAtmosphere(false)
        .onGlobeReady(() => { try { hook(); } catch (e) { fail('The globe could not start on this device.'); return; } if (mode === 'reference' && !ref) loadRef(refGen); });
      const amb = globe.lights().filter(l => l.isAmbientLight); amb.forEach(l => { l.intensity = Math.PI; l.color.set(0xffffff); }); globe.lights(amb);   // the picture supplies its own shading (limb darkening); no lamp
      const mat = globe.globeMaterial(); if (mat && mat.shininess !== undefined) { mat.shininess = 0; if (mat.specular) mat.specular.set(0x000000); }
      const c = globe.controls(); c.autoRotate = false; c.enablePan = false; c.enableZoom = true; c.minDistance = 100 * (1 + ALT_MIN); c.maxDistance = 100 * (1 + ALT());
      globe.pointOfView(home(), 0);
      c.addEventListener('change', show);
      el.dataset.ready = '1'; tick(); gate();
    } catch (e) { globe = null; fail('The globe could not start on this device.'); }
  }
  if (!webgl()) { fail('This browser or device has no WebGL, which the globe needs.'); return; }
  const lib = document.createElement('script'); lib.src = LIB; lib.async = true;
  const timer = setTimeout(() => { if (!libOk) fail('The globe library did not arrive within ' + LIB_WAIT_MS / 1000 + ' seconds.'); }, LIB_WAIT_MS);
  lib.onload = () => { clearTimeout(timer); if (dead) return; if (typeof Globe === 'undefined') return fail('The globe library did not load.'); libOk = true; start(); };
  lib.onerror = () => { clearTimeout(timer); fail('The globe library did not load (blocked, or no network when the page opened).'); };
  document.head.appendChild(lib);
  refresh();
  setInterval(tick, TICK_MS);
  for (const ev of ['visibilitychange', 'pageshow', 'focus']) addEventListener(ev, () => { if (document.visibilityState !== 'hidden') tick(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'hidden') tick(); });
  // ---------- idle pausing (SUN-COMPLETION-ASSESSMENT §2.2): draw only while seen (no IntersectionObserver: page visibility only).
  // Paused, the canvas is hidden (no old or expired frame on reveal). Return: tick, size, draw; show after a frame at the box's size.
  const IO = 'IntersectionObserver' in window;
  let inView = 1, paused = 0, gen = 0;
  function gate() {
    if (!globe || dead) return;
    const r = globe.renderer(), cv = r.domElement, W = el.clientWidth, H = el.clientHeight;
    if (document.hidden || IO && !(inView && W && H)) { if (!paused) { globe.pauseAnimation(); cv.style.visibility = 'hidden'; paused = 1; gen++; } return; }
    if (!paused) return;
    tick(); if (dead) return;
    const g = ++gen, fit = () => el.clientWidth && globe.width(el.clientWidth).height(el.clientHeight); let n = 0, f = -1;
    fit(); paused = 0; globe.resumeAnimation();
    const un = () => { if (g - gen || paused || dead) return; const k = r.info.render.frame;
      if (cv.clientWidth == el.clientWidth && cv.clientHeight == el.clientHeight) { if (f < 0) f = k; else if (k > f) return cv.style.visibility = ''; }
      else if (f = -1, ++n > 80) return fail('The globe could not be sized.'); else if (n % 20 < 1) fit();
      requestAnimationFrame(un); };
    un();
  }
  if (IO) new IntersectionObserver(es => { inView = es.pop().isIntersecting; gate(); }).observe(el);
  document.addEventListener('visibilitychange', gate);

  // ---------- controls: every button moves the view at once
  const set = (lat, lng, a) => { if (!globe) return; globe.pointOfView({ lat: Math.max(-85, Math.min(85, lat)), lng: norm(lng), altitude: Math.max(ALT_MIN, Math.min(ALT(), a)) }, 0); show(); };
  const turn = (dlat, dlng) => { if (!globe) return; const v = globe.pointOfView(); set(v.lat + dlat, v.lng + dlng, alt()); };
  $('sg-near').addEventListener('click', () => { if (mode === 'reference') set(REF_B0, REF_LNG, alt()); else set(shown ? shown.b0 : 0, 0, alt()); });
  $('sg-far').addEventListener('click', () => { if (mode === 'reference') set(-REF_B0, REF_LNG + 180, alt()); else set(shown ? -shown.b0 : 0, 180, alt()); });
  for (const [id, dlat, dlng] of [['sg-east', 0, -15], ['sg-west', 0, 15], ['sg-north', 15, 0], ['sg-south', -15, 0]]) $(id).addEventListener('click', () => turn(dlat, dlng));
  $('sg-zin').addEventListener('click', () => { if (globe) { const v = globe.pointOfView(); set(v.lat, v.lng, alt() * 0.75); } });
  $('sg-zout').addEventListener('click', () => { if (globe) { const v = globe.pointOfView(); set(v.lat, v.lng, alt() / 0.75); } });
  el.addEventListener('wheel', e => { if (!e.ctrlKey) e.stopPropagation(); }, { capture: true, passive: true });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (globe) { globe.width(el.clientWidth).height(el.clientHeight); globe.controls().maxDistance = 100 * (1 + ALT()); } }, 120); });
  // ---------- modes
  const REF_B0 = REF ? sunB0(REF.EARTH_MS) : 0;
  const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const vec = rgb => rgb.map(lin);
  /** Where each mode opens: its own Earth-facing side. */
  function home() { return mode === 'reference' ? { lat: REF_B0, lng: REF_LNG, altitude: ALT() } : { lat: shown ? shown.b0 : 0, lng: 0, altitude: ALT() }; }
  /** Once globe.gl has its first (plain) texture: take its Texture class, and teach the globe's material the categorical mask. */
  function hook() {
    mat = globe.globeMaterial(); plainTex = mat.map; Tex = plainTex.constructor;
    const one = document.createElement('canvas'); one.width = one.height = 1; const stub = new Tex(one); stub.needsUpdate = true; stubTex = stub;
    const C = REF ? REF.CRAFT : { 1: [0, 0, 0], 2: [0, 0, 0], 3: [0, 0, 0] };
    U = { meOn: { value: 0 }, meCraft: { value: 0 }, meMask: { value: stub }, mePlain: { value: vec(PLAIN) }, mePal1: { value: vec(C[1]) }, mePal2: { value: vec(C[2]) }, mePal3: { value: vec(C[3]) } };
    mat.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, U);
      sh.fragmentShader = sh.fragmentShader.replace('void main() {', 'uniform sampler2D meMask;\nuniform float meOn, meCraft;\nuniform vec3 mePlain, mePal1, mePal2, mePal3;\nvoid main() {')
        .replace('#include <map_fragment>', [
          '#include <map_fragment>',
          '#ifdef USE_MAP',
          '  if (meOn > 0.5) {',
          '    float meC = floor(texture2D(meMask, vMapUv).r * 255.0 / 64.0 + 0.5);',   // the texel's category, never interpolated
          '    if (meC < 0.5) diffuseColor.rgb = mePlain;',
          '    else if (meCraft > 0.5) diffuseColor.rgb = meC < 1.5 ? mePal1 : (meC < 2.5 ? mePal2 : mePal3);',
          '  }',
          '#endif'].join('\n'));
      el.dataset.shader = '1';
    };
    mat.customProgramCacheKey = () => 'me-sunref-1'; mat.needsUpdate = true;
    applyMap();
  }
  /** A texture this file owns from the moment it is constructed: if configuring it fails, it is freed before the error goes on. */
  const texFrom = cv => { const t = new Tex(cv); try { t.colorSpace = 'srgb'; t.needsUpdate = true; return t; } catch (e) { t.dispose(); throw e; } };
  /** Bind map, mask and switches on the globe's material. */
  function place(map, mask, on) { U.meMask.value = mask; U.meOn.value = on; U.meCraft.value = on && craftOn ? 1 : 0; if (mat.map !== map) { mat.map = map; mat.needsUpdate = true; } }
  /** Put on the globe what the current mode should show. The only place the globe's map changes after start. Never throws: if making or
   * binding a texture fails, the globe is put back to the plain body with the mask off, and only then is the failed picture withdrawn
   * (reference: state "failed" with the reason; recent: that picture is not tried again) and its textures freed, once. Returns true when
   * what the mode asks for is on the globe. (A setter returning is not a measured GPU upload; the upload happens at the next render.) */
  function applyMap() {
    if (!shown && recentTex) { recentTex.tex.dispose(); recentTex = null; }   // an expired picture leaves the GPU too
    if (!globe || !Tex) return true;
    let map = plainTex, on = 0, what = 'plain', mask = stubTex;   // what: the name of the texture actually put on the globe (data-map)
    try {
      if (mode === 'recent') {
        if (shown && badRecent !== shown.image.id) {
          if (!recentTex || recentTex.id !== shown.image.id) { if (recentTex) { recentTex.tex.dispose(); recentTex = null; } recentTex = { id: shown.image.id, tex: texFrom(shown.canvas) }; }
          map = recentTex.tex; what = 'recent:' + shown.image.id; }
      } else if (ref) { map = ref.tex; mask = ref.maskTex; on = 1; what = 'reference'; }
      place(map, mask, on);
      el.dataset.map = what; el.dataset.craft = U.meCraft.value ? '1' : '0'; queue();
      return true;
    } catch (e) {
      try { place(plainTex, stubTex, 0); } catch (_) {}   // a coherent plain globe first
      el.dataset.map = 'plain'; el.dataset.craft = '0';
      const why = e && e.message ? e.message : String(e);
      if (mode === 'reference' && ref) { const r = ref; ref = null; refState = 'failed';
        refWhy = 'The reference picture could not be placed on the globe: ' + why + '. Choose “Reference” again to retry, or choose the recent picture.';
        r.dispose(); }   // detached above; freed once (dispose is idempotent)
      else if (mode === 'recent' && shown) { badRecent = shown.image.id; if (recentTex) { recentTex.tex.dispose(); recentTex = null; }
        note = 'A picture is on the hub but could not be placed on the globe here: ' + why + '.'; }
      queue(); return false;
    }
  }
  function refWords() {
    const s = refState;
    state.textContent = s === 'ready' ? 'Reference composite — not the Sun now' : s === 'loading' ? 'Loading the reference picture…' : 'Reference picture unavailable';
    if (s === 'ready') { const t = ref.src.time, a = t.first.slice(11, 19), b = t.last.slice(11, 19);
      times.textContent = `Observed 1 June 2012, ${a} to ${b} UTC (a ${Math.round(t.span_s)}-second span between the three files’ start times), joined from three spacecraft. Not today’s Sun.`; }
    else times.textContent = s === 'failed' ? refWhy : '';
    const k = $('sg-craftrow'); if (k) k.hidden = s !== 'ready';
  }
  /** Load the reference pair for selection gen. One load at a time; 15 s for load, checks and preparation together. */
  async function loadRef(gen) {
    if (!REF || dead) return;
    if (!Tex) { refState = 'loading'; tick(); return; }   // the globe is not ready yet; it calls again when it is
    const ctl = new AbortController(); refCtl = ctl;
    const t0 = performance.now(), timer = setTimeout(() => ctl.abort(), REF_WAIT_MS);
    refState = 'loading'; refWhy = ''; applyMap(); tick();
    try {
      const res = await REF.prepare({ signal: ctl.signal, deadline: t0 + REF_WAIT_MS, Tex });
      if (gen !== refGen || mode !== 'reference') { res.dispose(); return; }   // the reader has moved on: discard, never show
      if (performance.now() - t0 > REF_WAIT_MS) { res.dispose(); throw new Error('it took longer than 15 seconds'); }
      ref = res; refState = 'ready';   // provisional: placement is part of the load, and applyMap withdraws both on failure
      applyMap();
    } catch (e) {
      if (gen !== refGen) return;   // a newer selection owns the screen and the words
      refState = 'failed';
      refWhy = 'The reference picture could not be shown: ' + (ctl.signal.aborted ? 'it took longer than 15 seconds' : e.message) + '. Choose “Reference” again to retry, or choose the recent picture.';
    } finally { clearTimeout(timer); if (!ctl.signal.aborted) ctl.abort(); if (refCtl === ctl) refCtl = null; }   // whatever happened, nothing of this load is left running
    if (gen === refGen) { if (refState !== 'ready') applyMap(); tick(); }
  }
  /** A reader's selection. Every call is a new generation, in both directions. */
  function setMode(m, keepView) {
    if (dead || (m !== 'reference' && m !== 'recent') || (m === 'reference' && !REF)) return;
    const gen = ++refGen;
    if (refCtl) { refCtl.abort(); refCtl = null; }   // leaving (or re-choosing) cancels the load in flight
    const moved = m !== mode; mode = m; el.dataset.mode = m;
    for (const r of document.querySelectorAll('input[name="sg-mode"]')) r.checked = r.value === m;
    $('sg-near').textContent = m === 'reference' ? 'Earth-facing side on 1 June 2012' : 'Earth-facing side';
    if (m === 'recent') { if (!ref && refState === 'loading') refState = 'idle'; const cr = $('sg-craftrow'); if (cr) cr.hidden = true; tick(); if (!applyMap()) tick(); }   // tick() first: the age rule before anything is shown; a failed placement rewrites the words at once (R1a)
    else if (ref) { refState = 'ready'; applyMap(); tick(); }
    else loadRef(gen);
    if (moved && globe && !keepView) { globe.pointOfView({ ...home(), altitude: alt() }, 0); show(); }
  }
  for (const r of document.querySelectorAll('input[name="sg-mode"]')) {
    r.addEventListener('change', () => { if (r.checked && r.value !== mode) setMode(r.value); });   // mouse, touch and arrow keys
    r.addEventListener('click', () => { if (r.value === 'reference' && mode === 'reference' && refState === 'failed') setMode('reference'); });   // retry: only on the reader's next selection
  }
  if ($('sg-craft')) $('sg-craft').addEventListener('change', e => { craftOn = e.target.checked; $('sg-key').hidden = !craftOn; if (!applyMap()) tick(); });
  if ($('sg-reset')) $('sg-reset').addEventListener('click', () => {
    if ($('sg-craft')) { $('sg-craft').checked = false; craftOn = false; $('sg-key').hidden = true; }
    const d = REF ? 'reference' : 'recent';
    if (mode !== d || (d === 'reference' && refState === 'failed')) setMode(d, true);
    if (!applyMap()) tick(); if (globe) { globe.pointOfView(home(), 0); show(); } });
  el.dataset.mode = mode;
  if (mode === 'reference') $('sg-near').textContent = 'Earth-facing side on 1 June 2012';
  Object.assign(window.SunGlobe, { mode: () => mode, setMode, refState: () => refState, craft: () => craftOn, home, REF_LNG, REF_B0,
    mapOn: () => (U ? U.meOn.value : null), recentTexLive: () => !!recentTex, toGlobe: (x, y) => (globe ? globe.toGlobeCoords(x, y) : null),
    _probe: () => (globe && U ? { globe, uniforms: U } : null) });   // test aid only (phase1/sun-reference-ui.test.cjs renders texel-index passes with it)
  Object.assign(window.SunGlobe, { view: () => globe ? globe.pointOfView() : null, point: (lat, lng) => set(lat, lng, alt()), shown: () => shown && { id: shown.image.id, geom: shown.geom, b0: shown.b0 }, tick, refresh, lights: () => globe ? globe.lights().map(l => l.type) : null, limit: () => limitS, offset: () => now() - Date.now(), now });
})();
