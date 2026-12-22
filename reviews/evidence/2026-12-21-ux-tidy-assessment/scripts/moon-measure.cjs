// ME-013 docs-only measurement: Moon narrow ordering, current vs proposed CSS (injected, not committed).
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ROOT = '/home/claude/mother-earth', BASE = 'http://127.0.0.1:8899', HUB = 'https://mother-earth.chadoberholzer.workers.dev';
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const R1B = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-moon-2026-06-R1.json'));
const PROP = fs.readFileSync('/home/claude/ux-scratch/moon-proposed.css', 'utf8');
const OUT = '/home/claude/ux-scratch/out'; fs.mkdirSync(OUT, { recursive: true });
const WIDTHS = [[360, 740], [390, 844], [600, 900], [768, 1024], [899, 900], [900, 900], [1280, 800], [1440, 900]];
const VIEWS = ['picture', 'lro', 'crater', 'apollo11'];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const rows = [];
  for (const mode of ['current', 'proposed']) for (const [w, h] of WIDTHS) for (const v of VIEWS) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
    await ctx.route(/fonts\.googleapis/, r => r.abort());
    await ctx.route(HUB + '/**', r => new URL(r.request().url()).pathname === '/catalogue/skycraft/craft-moon-2026-06-R1' ? r.fulfill({ status: 200, contentType: 'application/json', body: R1B }) : r.fulfill({ status: 404, body: '' }));
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
    await p.goto(BASE + '/moon.html#' + v, { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => document.body.classList.contains('mt-on'), null, { timeout: 20000 }).catch(() => {});
    await p.waitForSelector('#mg-globe[data-ready="1"]', { timeout: 30000 }).catch(() => {});
    if (mode === 'proposed') await p.addStyleTag({ content: PROP });
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(500);
    const m = await p.evaluate(() => {
      const top = s => { const n = typeof s === 'string' ? document.querySelector(s) : s; if (!n || !n.getClientRects().length) return null; const r = n.getBoundingClientRect(); return Math.round(r.top + scrollY); };
      const insp = [...document.querySelectorAll('.mt-insp')].find(n => !n.hidden);
      const ctl = insp && [...insp.querySelectorAll('button,input,select,a[href]')].find(n => n.getClientRects().length);
      const stage = [...document.querySelectorAll('.mt-st')].find(n => !n.hidden && n.getClientRects().length);
      const tab = [...document.querySelectorAll('.mt-viewer a[href],.mt-viewer button:not([disabled]),.mt-viewer input,.mt-viewer select,.mt-viewer [tabindex]:not([tabindex="-1"])')].filter(n => n.getClientRects().length && !n.closest('[hidden]')).map(n => n.id || n.textContent.trim().slice(0, 20));
      return { on: document.body.classList.contains('mt-on'), title: top('#mt-title'), meta: top('.mt-meta'), globe: top('#mg-globe'), ctl: top(ctl), ctlName: ctl && (ctl.id || ctl.textContent.trim().slice(0, 24)), text: top('#mt-text'), stage: top(stage), tilesH: top('#mt-tiles'), vh: innerHeight, cols: getComputedStyle(document.querySelector('.mt-cols')).gridTemplateAreas, tabOrder: tab.join('|') };
    });
    await p.screenshot({ path: `${OUT}/${mode}-${w}-${v}.png` });
    rows.push({ mode, w, h, v, ...m, errs: errs.length });
    await ctx.close();
  }
  await b.close();
  fs.writeFileSync('/home/claude/ux-scratch/moon-measure.json', JSON.stringify(rows, null, 1));
  for (const r of rows) console.log([r.mode, r.w, r.v, r.on ? 'host' : 'NOHOST', 'title', r.title, 'meta', r.meta, 'globe', r.globe, 'ctl', r.ctl, r.ctlName, 'text', r.text, 'stage', r.stage, 'vh', r.vh, 'errs', r.errs].join(' '));
})();
