// Baseline census of the eight pages: controls, anchors, headings, links, scripts, requests, screenshots.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const BASE = 'http://127.0.0.1:8899/';
const OUT = process.argv[2];
const PAGES = ['index.html','timeline.html','moon.html','sun.html','tides.html','animals.html','signals.html','sources.html'];
const WIDTHS = [[1440,900,'desktop'],[1024,768,'intermediate'],[390,844,'phone']];
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js','utf8');
(async () => {
  const browser = await chromium.launch({ args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  const result = {};
  for (const p of PAGES) {
    result[p] = { widths:{} };
    for (const [w,h,label] of WIDTHS) {
      const ctx = await browser.newContext({ viewport:{width:w,height:h}, deviceScaleFactor:1 });
      await ctx.route('**/unpkg.com/**', r => r.fulfill({ status:200, contentType:'application/javascript', body:GLOBE_JS }));
      await ctx.route('**/fonts.googleapis.com/**', r => r.fulfill({ status:200, contentType:'text/css', body:'' }));
      const ext = [];
      await ctx.route(/^https?:\/\/(?!127\.0\.0\.1|unpkg\.com|fonts\.googleapis\.com)/, r => { ext.push(r.request().url()); r.abort('blockedbyclient'); });
      const page = await ctx.newPage();
      const reqs = []; const errors = [];
      page.on('requestfinished', async rq => { try { const s = await rq.sizes(); reqs.push({url:rq.url().replace(BASE,''), type:rq.resourceType(), bytes:s.responseBodySize}); } catch(e){} });
      page.on('pageerror', e => errors.push(String(e.message).slice(0,200)));
      const t0 = Date.now();
      await page.goto(BASE + p, { waitUntil:'load', timeout:60000 });
      await page.waitForTimeout(4000);
      const loadMs = Date.now() - t0;
      const shot = path.join(OUT, `${p.replace('.html','')}-${label}.png`);
      await page.screenshot({ path: shot });
      const fullShot = path.join(OUT, `${p.replace('.html','')}-${label}-full.jpg`);
      const ph = await page.evaluate(() => document.documentElement.scrollHeight);
      await page.screenshot({ path: fullShot, fullPage: ph < 16000, type:'jpeg', quality:60 });
      const dom = await page.evaluate(() => {
        const vis = el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width>0 && r.height>0 && cs.visibility!=='hidden' && cs.display!=='none'; };
        const txt = el => (el.getAttribute('aria-label') || el.innerText || el.value || el.title || '').replace(/\s+/g,' ').trim().slice(0,90);
        const controls = [...document.querySelectorAll('button,input,select,textarea,a[href],[role=button],[role=tab],[role=switch],[role=radio],[role=checkbox],summary,audio,video')].map(el => ({
          tag: el.tagName.toLowerCase(), type: el.type||'', role: el.getAttribute('role')||'', id: el.id||'', name: el.name||'',
          label: txt(el), href: el.tagName==='A' ? el.getAttribute('href') : '', checked: el.checked===true, pressed: el.getAttribute('aria-pressed')||'', expanded: el.getAttribute('aria-expanded')||'',
          disabled: !!el.disabled, visible: vis(el), w: Math.round(el.getBoundingClientRect().width), h: Math.round(el.getBoundingClientRect().height) }));
        const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
        const heads = [...document.querySelectorAll('h1,h2,h3,h4')].map(el => ({ lvl: el.tagName, id: el.id || (el.closest('[id]')||{}).id || '', text: el.innerText.replace(/\s+/g,' ').trim().slice(0,120), visible: vis(el) }));
        const details = [...document.querySelectorAll('details')].map(el => ({ id: el.id, open: el.open, summary: (el.querySelector('summary')||{}).innerText||'' }));
        const canv = [...document.querySelectorAll('canvas,svg')].filter(vis).length;
        const ow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
        return { title: document.title, controls, ids, heads, details, visibleCanvasSvg: canv, horizOverflowPx: ow, scrollHeight: document.documentElement.scrollHeight, textChars: document.body.innerText.length };
      });
      const sum = reqs.reduce((a,r)=>a+(r.bytes||0),0);
      result[p].widths[label] = { loadMs, requests: reqs.length, bytes: sum, externalBlocked: [...new Set(ext.map(u=>new URL(u).host))], errors, horizOverflowPx: dom.horizOverflowPx, scrollHeight: dom.scrollHeight, visibleControls: dom.controls.filter(c=>c.visible).length, smallTargets: dom.controls.filter(c=>c.visible && (c.h<24||c.w<24) && c.tag!=='a').length };
      if (label==='desktop') { Object.assign(result[p], { title: dom.title, controls: dom.controls, ids: dom.ids, heads: dom.heads, details: dom.details, textChars: dom.textChars, reqList: reqs }); }
      await ctx.close();
      process.stdout.write(`${p} ${label} req=${reqs.length} bytes=${sum} ovf=${dom.horizOverflowPx} h=${dom.scrollHeight} err=${errors.length}\n`);
    }
  }
  fs.writeFileSync(path.join(OUT,'census.json'), JSON.stringify(result,null,1));
  await browser.close();
})();
