// Preview measurements: layout at 12 widths (viewer and ?design=full), phone toolbar rows (D9) with the intended and the fallback
// fonts, request counts, and screenshots. Intended fonts: Barlow Condensed 500/600/700 and IBM Plex Mono 400/500 from @fontsource
// (latin woff2) served in place of the Google Fonts stylesheet; fallback: that stylesheet aborted (as in the suites).
const { chromium } = require('/opt/npm-tools/node_modules/playwright'); const fs = require('fs'), path = require('path');
const ROOT = process.argv[2], OUT = process.argv[3]; fs.mkdirSync(OUT + '/shots', { recursive: true });
const CAT = fs.readFileSync(path.join(ROOT, 'phase1/timeline/catalogue/tl-2026-11-R4.json'));
const FS = '/home/claude/spike/node_modules/@fontsource/';
const FONTS = { 'bc500': FS + 'barlow-condensed/files/barlow-condensed-latin-500-normal.woff2', 'bc600': FS + 'barlow-condensed/files/barlow-condensed-latin-600-normal.woff2', 'bc700': FS + 'barlow-condensed/files/barlow-condensed-latin-700-normal.woff2', 'pm400': FS + 'ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2', 'pm500': FS + 'ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2' };
const FCSS = Object.entries(FONTS).map(([k]) => `@font-face{font-family:'${k.startsWith('bc') ? 'Barlow Condensed' : 'IBM Plex Mono'}';font-weight:${k.slice(2)};font-style:normal;font-display:swap;src:url(https://fonts.test/${k}.woff2) format('woff2')}`).join('\n');
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon' };
(async () => {
  const b = await chromium.launch(); const R = { layout: [], toolbar: [], requests: {} };
  const mk = async (w, q, fonts) => {
    const ctx = await b.newContext({ viewport: { width: w, height: w <= 720 ? 844 : 900 } }); const reqs = [];
    await ctx.route('**/*', r => { const u = r.request().url(); reqs.push(u);
      if (u.includes('/catalogue/timeline/')) return r.fulfill({ status: 200, body: CAT, headers: { 'access-control-allow-origin': '*' } });
      if (u.startsWith('https://fonts.googleapis.com/')) return fonts ? r.fulfill({ status: 200, body: FCSS, headers: { 'content-type': 'text/css' } }) : r.abort();
      if (u.startsWith('https://fonts.test/')) { const k = u.split('/').pop().replace('.woff2', ''); return r.fulfill({ status: 200, body: fs.readFileSync(FONTS[k]), headers: { 'content-type': 'font/woff2', 'access-control-allow-origin': '*' } }); }
      if (!u.startsWith('http://127.0.0.1:8899')) return r.abort();
      const f = path.join(ROOT, decodeURIComponent(new URL(u).pathname)); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': T[path.extname(f)] || 'application/octet-stream' } }); });
    const p = await ctx.newPage(); await p.goto('http://127.0.0.1:8899/timeline.html' + q);
    await p.waitForFunction(() => window.TL_AXIS && TL_AXIS.state === 'on'); if (!q) await p.waitForFunction(() => window.__tvTiles || window.__tvDead);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    return { ctx, p, reqs };
  };
  const geo = p => p.evaluate(() => { const r = s => { const e = typeof s === 'string' ? document.querySelector(s) : s; if (!e || !e.offsetParent) return null; const b = e.getBoundingClientRect(); return [Math.round(b.top + scrollY), Math.round(b.height), Math.round(b.width)]; };
    const btns = [...document.querySelectorAll('#axis .tbar button, #axis .tbar .tlist')], rows = new Set(btns.map(x => Math.round(x.getBoundingClientRect().top)));
    return { docW: document.documentElement.scrollWidth, docH: document.documentElement.scrollHeight, toolbar: r('#axis .tbar'), rows: rows.size, minBtn: Math.min(...btns.map(x => Math.round(Math.min(x.getBoundingClientRect().height, x.getBoundingClientRect().width)))),
      explorer: r('#xpl'), lane: (document.querySelector('#axis .track') || {}).clientWidth || null, tiles: r('.tv-tiles'), list: r('.tv-lists') || r('#dated'), dated: r('#dated'), fonts: document.fonts.check('600 13px "Barlow Condensed"') && document.fonts.check('16px "IBM Plex Mono"') }; });
  for (const fonts of [true, false]) for (const w of [360, 390, 600]) for (const q of ['?design=full', '']) {
    const { ctx, p } = await mk(w, q, fonts); const g = await geo(p);
    R.toolbar.push({ fonts: fonts ? 'intended' : 'fallback', w, page: q ? 'released (?design=full)' : 'viewer', rows: g.rows, toolbar_h: g.toolbar && g.toolbar[1], explorer_top: g.explorer && g.explorer[0], min_control: g.minBtn, overflow: g.docW > w, fonts_loaded: g.fonts });
    await ctx.close(); }
  for (const w of [360, 390, 600, 720, 721, 768, 899, 900, 1024, 1199, 1200, 1440]) for (const q of ['?design=full', '']) {
    const { ctx, p, reqs } = await mk(w, q, true); const g = await geo(p);
    await p.click('#card-e-big5-end-cretaceous .ctitle a').catch(() => {}); if (!q) { /* the list may be hidden */ }
    await p.waitForTimeout(300); const d = await p.evaluate(() => { const e = document.getElementById('detail'), b = e.getBoundingClientRect(); return { mode: (e.className.match(/tl(panel|sheet|inline)/) || [])[1] || 'closed', w: Math.round(b.width), lane: (document.querySelector('#axis .track') || {}).clientWidth || null }; });
    R.layout.push({ w, page: q ? 'released' : 'viewer', docW: g.docW, docH: g.docH, explorer_top: g.explorer && g.explorer[0], lane: g.lane, tiles_top: g.tiles && g.tiles[0], list_top: g.list && g.list[0], open: d });
    if (w === 1440 && !q) R.requests.viewer = reqs.filter(u => !u.startsWith('https://fonts.test/')).map(u => u.replace(/\?.*/, '')).length;
    if (w === 1440 && q) R.requests.released = reqs.filter(u => !u.startsWith('https://fonts.test/')).map(u => u.replace(/\?.*/, '')).length;
    await ctx.close(); }
  // screenshots (intended fonts): initial view, an entry opened from its axis mark, and its evidence (sources list opened, claims in view)
  for (const w of [1440, 1024, 768, 600, 390, 360]) {
    const { ctx, p } = await mk(w, '', true); const tag = `${w}`;
    await p.screenshot({ path: `${OUT}/shots/${tag}-initial.png`, fullPage: w <= 720 });
    if (w >= 1024) await p.screenshot({ path: `${OUT}/shots/${tag}-initial-full.png`, fullPage: true });
    await p.click('#axis a.mk[data-entry="e-big5-end-cretaceous"]'); await p.waitForTimeout(600);
    await p.screenshot({ path: `${OUT}/shots/${tag}-entry-open.png` });
    await p.evaluate(() => { const d = document.getElementById('e-big5-end-cretaceous-opsrc'); if (d) d.open = true; const g = document.getElementById('e-big5-end-cretaceous-g-how') || document.getElementById('e-big5-end-cretaceous-opsrc'); g.scrollIntoView({ block: 'start' }); });
    await p.waitForTimeout(300); await p.screenshot({ path: `${OUT}/shots/${tag}-evidence.png` });
    if (w === 1024 || w === 768) { await p.click('.tv-tile[data-v="changes"]'); await p.waitForTimeout(300); await p.screenshot({ path: `${OUT}/shots/${tag}-tile-while-open.png` }); }
    await ctx.close(); }
  { const { ctx, p } = await mk(1440, '', true); await p.route('**/catalogue/timeline/**', r => r.fulfill({ status: 503, body: '' })); await ctx.close(); }
  { const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); await ctx.route('**/*', r => { const u = r.request().url();
      if (u.includes('/catalogue/timeline/')) return r.fulfill({ status: 503, body: '' }); if (!u.startsWith('http://127.0.0.1:8899')) return r.abort();
      const f = path.join(ROOT, decodeURIComponent(new URL(u).pathname)); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': T[path.extname(f)] || 'application/octet-stream' } }); });
    const p = await ctx.newPage(); await p.goto('http://127.0.0.1:8899/timeline.html'); await p.waitForFunction(() => window.TL_AXIS && TL_AXIS.state === 'off'); await p.waitForTimeout(400);
    await p.screenshot({ path: `${OUT}/shots/1440-axis-off-fallback-fonts.png` }); await ctx.close(); }
  fs.writeFileSync(OUT + '/measurements.json', JSON.stringify(R, null, 1));
  console.log(JSON.stringify(R.toolbar)); for (const l of R.layout) console.log(JSON.stringify(l)); console.log(JSON.stringify(R.requests));
  await b.close();
})();
