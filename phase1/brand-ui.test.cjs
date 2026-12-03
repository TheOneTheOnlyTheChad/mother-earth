/* Mother Earth logo and favicon (brand-ui preview, 3 Dec 2026). On all eight pages and the widths below, with the real fonts
 * and with fallback fonts:
 * - the page links favicon.ico, the SVG favicon and the Apple touch icon, and each file loads (200, bytes and sha256 as pinned);
 * - the heading still reads "Mother Earth" and holds one decorative mark (alt="", width and height 32, inside <picture>);
 * - the mark loads; it shows the heavier small file up to 480 px and the regular file above; it is hidden at 721–960 px;
 * - the shown mark sits inside the heading and the header and overlaps neither the tab row, the clock nor the Menu button;
 * - with the real fonts the heading text is never clipped. With fallback fonts, clipping is REPORTED, not failed
 *   (main already clips the fallback heading at 320 and 340 px; see the preview record).
 *   NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules node phase1/brand-ui.test.cjs [base-url]
 * BREAK=<name>, each must fail: no-icons (index.html loses its icon links), alt-text (the mark gets alt text),
 *   no-hide (the 721–960 px rule is removed from style.css), big-small (the 480 px source is dropped). */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', BREAK = process.env.BREAK || '', ROOT = path.join(__dirname, '..');
const F = '/home/claude/spike/node_modules/@fontsource/';
const face = (fam, dir, w) => `@font-face{font-family:"${fam}";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`${F}${dir}/files/${dir}-latin-${w}-normal.woff2`).toString('base64')}) format("woff2")}`;
const CSS = [face('IBM Plex Mono', 'ibm-plex-mono', 400), face('IBM Plex Mono', 'ibm-plex-mono', 500), face('Barlow Condensed', 'barlow-condensed', 500), face('Barlow Condensed', 'barlow-condensed', 600), face('Barlow Condensed', 'barlow-condensed', 700)].join('');
const ASSETS = Object.fromEntries(['favicon.ico', 'me-mark-small.svg', 'apple-touch-icon.png', 'me-mark.svg'].map(f => { const b = fs.readFileSync(path.join(ROOT, 'assets/brand', f)); return ['assets/brand/' + f, [b.length, crypto.createHash('sha256').update(b).digest('hex')]]; }));
const BREAKS = {
  'no-icons': ['index.html', /<link rel="icon"[^\n]*\n<link rel="icon"[^\n]*\n<link rel="apple-touch-icon"[^\n]*\n/, ''],
  'alt-text': ['index.html', 'class="brand-mark" src="assets/brand/me-mark.svg" width="32" height="32" alt=""', 'class="brand-mark" src="assets/brand/me-mark.svg" width="32" height="32" alt="Mother Earth logo"'],
  'no-hide': ['style.css', '@media (min-width:721px) and (max-width:960px){.top h1 picture{display:none}}', ''],
  'big-small': ['*.html', '<source media="(max-width:480px)" srcset="assets/brand/me-mark-small.svg">', ''],
};
if (BREAK && !BREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; if (fail <= 30) console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };
const PAGES = ['index.html', 'timeline.html', 'moon.html', 'sun.html', 'tides.html', 'animals.html', 'sources.html', 'signals.html'];
const W = [320, 360, 390, 420, 480, 481, 600, 720, 721, 800, 901, 960, 961, 1024, 1280, 1440];
const fallbackClips = [];
(async () => {
  const b = await chromium.launch();
  { const p = await b.newPage(); for (const [a, [bytes, sha]] of Object.entries(ASSETS)) { const r = await p.request.get(`${BASE}/${a}`); const body = await r.body();
      ok(`${a} served`, r.status() === 200 && body.length === bytes && crypto.createHash('sha256').update(body).digest('hex') === sha, [r.status(), body.length]); } await p.close(); }
  for (const fonts of ['real', 'fallback']) for (const file of PAGES) for (const w of W) {
    const tag = `${fonts} ${file} ${w}`, p = await b.newPage({ viewport: { width: w, height: 600 } });
    await p.route(/fonts\.googleapis/, r => fonts === 'real' ? r.fulfill({ contentType: 'text/css', body: CSS }) : r.abort());
    await p.route(/workers\.dev|unpkg|gibs|jsdelivr|eumetsat|fonts\.gstatic/, r => r.abort());
    if (BREAK) { const [target, a, z] = BREAKS[BREAK];
      await p.route(target === '*.html' ? /\.html(\?|$)/ : new RegExp(target.replace('.', '\\.') + '(\\?|$)'), async r => { const res = await r.fetch(); const t = await res.text(); const u = t.replace(a, z);
        if (u === t) { console.log(`BREAK ${BREAK} did not apply to ${r.request().url()}`); process.exit(2); } r.fulfill({ response: res, body: u }); }); }
    await p.goto(`${BASE}/${file}`).catch(() => {}); await p.evaluate(() => document.fonts.ready);
    await p.evaluate(() => Promise.all([...document.images].filter(i => i.classList.contains('brand-mark')).map(i => i.decode().catch(() => {})))); await p.waitForTimeout(100);
    const m = await p.evaluate(() => { const R = e => e.getBoundingClientRect(), q = s => document.querySelector(s), h = q('.top h1'), img = h && h.querySelector('img.brand-mark'), pic = img && img.parentElement;
      const icons = [...document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]')].map(l => l.getAttribute('rel') + ' ' + l.getAttribute('href'));
      const shown = !!img && getComputedStyle(pic).display !== 'none' && R(img).width > 0, ir = img ? R(img) : null, hr = R(h), hd = R(q('header.top'));
      const hit = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5, c = q('.top .clock');
      return { text: h.textContent.trim(), marks: h.querySelectorAll('img').length, pic: !!pic && pic.tagName === 'PICTURE', alt: img && img.getAttribute('alt'), wa: img && img.getAttribute('width'), ha: img && img.getAttribute('height'),
        icons: icons.join('|'), shown, src: img ? (img.currentSrc.split('/').pop() || '') : '', nat: img ? img.naturalWidth : 0, size: ir ? [Math.round(ir.width), Math.round(ir.height)] : null,
        inside: !!ir && (!shown || (ir.left >= hr.left - 0.5 && ir.right <= hr.right + 0.5 && ir.top >= hd.top - 0.5 && ir.bottom <= hd.bottom + 0.5)),
        overlap: !shown ? '' : [q('.tabs'), c && getComputedStyle(c).display !== 'none' ? c : null, q('.menu>button')].filter(Boolean).filter(e => hit(R(e), ir)).map(e => e.className || e.tagName).join(),
        clip: h.scrollWidth - h.clientWidth }; });
    ok(`${tag}: heading still reads Mother Earth`, m.text === 'Mother Earth', m.text);
    ok(`${tag}: one decorative mark in <picture>, alt="" and 32×32 attributes`, m.marks === 1 && m.pic && m.alt === '' && m.wa === '32' && m.ha === '32', [m.marks, m.pic, m.alt, m.wa, m.ha]);
    ok(`${tag}: favicon, SVG favicon and Apple touch icon linked`, m.icons === 'icon assets/brand/favicon.ico|icon assets/brand/me-mark-small.svg|apple-touch-icon assets/brand/apple-touch-icon.png', m.icons);
    const hidden = w >= 721 && w <= 960;
    ok(`${tag}: mark ${hidden ? 'hidden (721–960 px)' : 'shown'}`, m.shown === !hidden, m.shown);
    if (!hidden) { ok(`${tag}: mark file loaded (${w <= 480 ? 'small' : 'regular'})`, m.nat > 0 && m.src === (w <= 480 ? 'me-mark-small.svg' : 'me-mark.svg'), [m.src, m.nat]);
      ok(`${tag}: mark size`, JSON.stringify(m.size) === JSON.stringify(w <= 480 ? [24, 24] : [32, 32]), m.size);
      ok(`${tag}: mark inside the heading and header`, m.inside, m.size);
      ok(`${tag}: mark overlaps neither tabs, clock nor Menu`, !m.overlap, m.overlap); }
    if (fonts === 'real') ok(`${tag}: heading text not clipped`, m.clip <= 0, m.clip); else if (m.clip > 0) fallbackClips.push(`${file} ${w}: ${m.clip} px`);
    await p.close();
  }
  await b.close();
  console.log(`fallback-font heading clipping (reported, not failed): ${fallbackClips.length ? fallbackClips.join('; ') : 'none'}`);
  console.log(`brand-ui${BREAK ? ' [BREAK=' + BREAK + ']' : ''}: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
