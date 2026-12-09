// S12 Sources layout with the REAL web fonts (Barlow Condensed 500/600/700, IBM Plex Mono 400/500 from @fontsource, served in place of
// Google Fonts) at phone widths (mobile emulation: the layout viewport widens if content overflows, as on a real phone) and one wide width.
// MODE=preview serves the repo's sources.html; MODE=pre-fix rewrites the ionosphere hash and heading back to the 8 Dec release.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const F = '/home/claude/spike/node_modules/@fontsource', REPO = '/home/claude/mother-earth', IONO = '21eb509a954824741bec62cabcffd4d75e91c62a9b335f2dc75a69d0f7a85aad';
const face = (fam, dir, w) => `@font-face{font-family:"${fam}";font-weight:${w};font-display:block;src:url(data:font/woff2;base64,${fs.readFileSync(`${F}/${dir}/files/${dir}-latin-${w}-normal.woff2`).toString('base64')}) format("woff2")}`;
const CSS = [500, 600, 700].map(w => face('Barlow Condensed', 'barlow-condensed', w)).join('') + [400, 500].map(w => face('IBM Plex Mono', 'ibm-plex-mono', w)).join('');
(async () => { const b = await chromium.launch(); const out = [];
  for (const mode of ['preview', 'pre-fix']) for (const W of [320, 360, 390, 430, 1200]) {
    const ctx = await b.newContext({ viewport: { width: W, height: 844 }, isMobile: W < 768, hasTouch: W < 768, deviceScaleFactor: W < 768 ? 3 : 1 });
    await ctx.route(/fonts\.googleapis\.com/, r => r.fulfill({ contentType: 'text/css', body: CSS })); await ctx.route(/fonts\.gstatic|workers\.dev|unpkg|gibs/, r => r.abort());
    if (mode === 'pre-fix') await ctx.route(/\/sources\.html(\?|#|$)/, r => { let t = fs.readFileSync(path.join(REPO, 'sources.html'), 'utf8');
      t = t.replace('sha256 <code>' + IONO + '</code>,', 'sha256 ' + IONO + ',').replace('Grahamstown/<wbr>Makhanda,', 'Grahamstown/Makhanda,'); r.fulfill({ contentType: 'text/html', body: t }); });
    const p = await ctx.newPage(); await p.goto('http://127.0.0.1:8899/sources.html', { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    const m = await p.evaluate(W => { const loaded = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/"/g, '') + ' ' + f.weight);
      const past = []; const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (tw.nextNode()) { const n = tw.currentNode; if (!n.data.trim()) continue; const r = document.createRange(); r.selectNodeContents(n); for (const q of r.getClientRects()) if (q.right > W + 0.5) { past.push(n.data.trim().slice(0, 50)); break; } }
      const h2 = document.getElementById('signals-ionosphere'); return { innerWidth, sw: document.documentElement.scrollWidth, past, loaded: [...new Set(loaded)].sort(), h2Lines: Math.round(h2.getBoundingClientRect().height / parseFloat(getComputedStyle(h2).lineHeight)) }; }, W);
    out.push({ mode, W, ...m }); await ctx.close(); }
  await b.close();
  for (const r of out) console.log(`${r.mode.padEnd(7)} ${String(r.W).padStart(4)} px: layout width ${r.innerWidth}, scrollWidth ${r.sw}, text past ${r.W} px: ${r.past.length ? JSON.stringify(r.past) : 'none'}; ionosphere heading ${r.h2Lines} line(s); fonts loaded: ${r.loaded.join(', ')}`);
  // S12's contract covers 360/390/430 px (and wide); 320 px is reported as information only (other entries overflow there, before and after).
  const S = r => r.W >= 360; const ok = out.filter(r => r.mode === 'preview' && S(r)).every(r => r.innerWidth === r.W && r.sw <= r.W && !r.past.length) && out.filter(r => r.mode === 'pre-fix' && S(r) && r.W < 768).every(r => r.past.some(t => t.includes('sha256 21eb')));
  console.log(ok ? 'RESULT: at 360/390/430/1200 px the preview fits with real fonts; the pre-fix page overflows at 360/390/430 px on the ionosphere hash. 320 px: information only' : 'RESULT: NOT AS EXPECTED'); process.exit(ok ? 0 : 1); })();
