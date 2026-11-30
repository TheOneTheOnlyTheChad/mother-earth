/* Reference Sun for sun.html: loads and checks the 1 June 2012 EUV composite and its source mask, and makes them ready for the globe.
 * Sun step 2 rev 2 §5.1 (docs/concepts/SUN-STEP2-VALIDATION-AND-PROPOSAL.md), with GPT's two build qualifications; Chad's go 30 Nov 2026.
 * Files (same origin, built offline by phase1/sunref/build_sun_reference_2012.py):
 *   assets/sun/SOURCE.json                 its sha256 is pinned below; it lists the other two files' sha256
 *   assets/sun/sun-ref-2012-06-01-euv.jpg  2048 x 1024, column = Carrington longitude 0..360 (west-increasing), row 0 = north
 *   assets/sun/sun-ref-2012-06-01-mask.png 2048 x 1024, one 8-bit channel: 0 unsampled, 1 SDO/AIA, 2 STEREO-A/EUVI, 3 STEREO-B/EUVI
 * The two are checked as a PAIR before anything is shown (shas, sizes, every mask value in 0..3). The picture is decoded and then every
 * unsampled texel is rewritten to the plain colour; the mask is handed to the globe as categories (R = category x 64), to be read with
 * nearest filtering and enforced in the globe's shader, so colour cannot reach an unsampled texel by JPEG coding or by filtering.
 * Lifecycle (qualification 2): prepare() is given an AbortSignal and an absolute deadline (performance.now() ms). It checks both after
 * every step, closes every bitmap it decoded, and disposes every texture it made unless it returns them; once returned, the caller owns
 * them and must call dispose() if it does not commit them. stats() counts loads and textures for the tests. */
(() => {
  'use strict';
  const BASE = 'assets/sun/', SOURCE_SHA = '4315f63dc1e2aba97bc2b32d2842779116228a9c72cf972611920ef29dac3b68';
  const W = 2048, H = 1024, PLAIN = [38, 43, 51];
  const NAMES = { 1: 'SDO/AIA 193 Å', 2: 'STEREO-A/EUVI 195 Å', 3: 'STEREO-B/EUVI 195 Å' };
  const CRAFT = { 1: [240, 170, 60], 2: [90, 160, 255], 3: [120, 220, 140] };   // the which-spacecraft colours (ex4)
  const EARTH_CARRINGTON = 272.86, EARTH_MS = Date.UTC(2012, 5, 1, 0, 6, 0);    // SDO's disc centre at 00:06 UTC (SOURCE.json earth_view)
  const st = { started: 0, ok: 0, failed: 0, made: 0, freed: 0, bitmaps: 0, closed: 0 };

  const hex = buf => crypto.subtle.digest('SHA-256', buf).then(d => [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join(''));
  const canvas = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  async function get(path, signal) { const r = await fetch(BASE + path, { signal }); if (!r.ok) throw new Error(`${path} could not be loaded (HTTP ${r.status})`); return r.arrayBuffer(); }

  /** Load, check and prepare the pair. Tex = the globe library's Texture class. Resolves to { tex, maskTex, mask, src, dispose }. */
  async function prepare({ signal, deadline, Tex }) {
    st.started++;
    const bitmaps = [], made = []; let handed = false;
    // this load's own controller, tied to the caller's: aborted in finally, so when one file of the pair fails (or anything else does),
    // its sibling request is cancelled too and nothing of this load stays in flight
    const inner = new AbortController(), relay = () => inner.abort();
    if (signal) { if (signal.aborted) inner.abort(); else signal.addEventListener('abort', relay, { once: true }); }
    const step = () => {
      if (inner.signal.aborted) throw new Error('cancelled');
      if (performance.now() > deadline) throw new Error('it took longer than 15 seconds');
    };
    const tex = img => { const t = new Tex(img); made.push(t); st.made++; return t; };
    try {
      step();
      const sb = await get('SOURCE.json', inner.signal); step();
      if (await hex(sb) !== SOURCE_SHA) throw new Error('its description file failed its integrity check');
      const src = JSON.parse(new TextDecoder().decode(sb));
      if (!src || src.schema !== 1 || src.kind !== 'sun-reference' || !src.texture || !src.mask || src.texture.w !== W || src.texture.h !== H || src.mask.w !== W || src.mask.h !== H) throw new Error('its description file is not in the expected form');
      const [tb, mb] = await Promise.all([get(src.texture.file, inner.signal), get(src.mask.file, inner.signal)]); step();
      if (await hex(tb) !== src.texture.sha256) throw new Error('the picture failed its integrity check');
      if (await hex(mb) !== src.mask.sha256) throw new Error('the source mask failed its integrity check');
      step();
      const opt = { colorSpaceConversion: 'none', premultiplyAlpha: 'none' };
      const pic = await createImageBitmap(new Blob([tb], { type: 'image/jpeg' }), opt); bitmaps.push(pic); st.bitmaps++; step();
      const msk = await createImageBitmap(new Blob([mb], { type: 'image/png' }), opt); bitmaps.push(msk); st.bitmaps++; step();
      if (pic.width !== W || pic.height !== H || msk.width !== W || msk.height !== H) throw new Error('the picture or its mask is not 2048 × 1024');
      // the mask, read exactly: one value per texel, 0..3, grey and opaque
      const mc = canvas(), mg = mc.getContext('2d', { willReadFrequently: true }); mg.drawImage(msk, 0, 0);
      const md = mg.getImageData(0, 0, W, H).data, mask = new Uint8Array(W * H);
      for (let i = 0, o = 0; i < mask.length; i++, o += 4) { const v = md[o];
        if (v > 3 || md[o + 1] !== v || md[o + 2] !== v || md[o + 3] !== 255) throw new Error('the source mask holds a value that is not a known category');
        mask[i] = v; }
      step();
      // the picture, decoded; then every unsampled texel set to the plain colour
      const pc = canvas(), pg = pc.getContext('2d', { willReadFrequently: true }); pg.drawImage(pic, 0, 0);
      const pd = pg.getImageData(0, 0, W, H);
      for (let i = 0, o = 0; i < mask.length; i++, o += 4) if (!mask[i]) { pd.data[o] = PLAIN[0]; pd.data[o + 1] = PLAIN[1]; pd.data[o + 2] = PLAIN[2]; pd.data[o + 3] = 255; }
      pg.putImageData(pd, 0, 0);
      // categories for the GPU
      const kd = mg.createImageData(W, H);
      for (let i = 0, o = 0; i < mask.length; i++, o += 4) { kd.data[o] = mask[i] * 64; kd.data[o + 3] = 255; }
      mg.putImageData(kd, 0, 0);
      step();
      const t = tex(pc); t.colorSpace = 'srgb'; t.needsUpdate = true;
      const k = tex(mc); k.colorSpace = ''; k.magFilter = 1003; k.minFilter = 1003; k.generateMipmaps = false; k.needsUpdate = true;   // NearestFilter, no mipmaps
      step();   // the absolute deadline once more, after the last piece of work
      let gone = false;
      const out = { tex: t, maskTex: k, mask, src, dispose() { if (gone) return; gone = true; for (const x of made) { x.dispose(); st.freed++; } } };
      handed = true; st.ok++;
      return out;
    } catch (e) {
      if (!handed) for (const x of made) { x.dispose(); st.freed++; }
      st.failed++;
      throw e;
    } finally {
      inner.abort(); if (signal) signal.removeEventListener('abort', relay);
      for (const b of bitmaps) { try { b.close(); st.closed++; } catch (_) {} }
    }
  }

  /** Category under a globe point. Globe longitude = Carrington − 180 (texture u = (lng + 180) / 360 = Carrington / 360). */
  function categoryAt(mask, lat, lng) {
    if (!mask) return -1;
    const c = ((lng + 180) % 360 + 360) % 360, i = Math.min(W - 1, Math.floor(c / 360 * W)), j = Math.min(H - 1, Math.max(0, Math.floor((90 - lat) / 180 * H)));
    return mask[j * W + i];
  }
  window.SunRef = { prepare, categoryAt, NAMES, CRAFT, PLAIN, W, H, EARTH_CARRINGTON, EARTH_MS, SOURCE_SHA, stats: () => ({ ...st, live: st.made - st.freed, openBitmaps: st.bitmaps - st.closed }) };
})();
