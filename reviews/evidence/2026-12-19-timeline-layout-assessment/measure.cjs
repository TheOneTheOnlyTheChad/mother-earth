const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.argv[2], OUT = process.argv[3]; fs.mkdirSync(OUT, { recursive: true });
const CAT = fs.readFileSync(path.join(ROOT, 'phase1/timeline/catalogue/tl-2026-11-R4.json'));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(8911, '127.0.0.1');
(async () => {
  const b = await chromium.launch();
  const res = [];
  for (const w of [360, 390, 600, 720, 721, 768, 900, 1024, 1199, 1200, 1280, 1440]) {
    const h = w <= 720 ? 844 : 900;
    const ctx = await b.newContext({ viewport: { width: w, height: h } });
    const pg = await ctx.newPage();
    await pg.route('**/*', rt => { const u = rt.request().url(); if (u.includes('/catalogue/timeline/tl-2026-11-R4')) return rt.fulfill({ status: 200, body: CAT, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' } }); if (u.startsWith('http://127.0.0.1:8911')) return rt.continue(); return rt.abort(); });
    const errs = []; pg.on('pageerror', e => errs.push(String(e)));
    await pg.goto('http://127.0.0.1:8911/timeline.html', { waitUntil: 'load' });
    await pg.waitForFunction(() => document.querySelector('#axis-wrap.on') || !document.getElementById('axis-off').hidden, null, { timeout: 8000 });
    const m = await pg.evaluate(() => {
      const r = id => { const e = document.getElementById(id) || document.querySelector(id); if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.top + scrollY), Math.round(b.height), Math.round(b.left), Math.round(b.width)]; };
      return { axisOn: document.getElementById('axis-wrap').classList.contains('on'), docH: document.documentElement.scrollHeight, docW: document.documentElement.scrollWidth,
        header: r('header.top'), heading: r('tl-heading'), axiswrap: r('axis-wrap'), tbar: r('#axis .tbar'), ov: r('#axis .ov'), xpl: r('xpl'), key: r('#axis .key'), dated: r('dated'), finds: r('finds'), shelf: r('shelf'), entries: r('entries'), changes: r('changes') };
    });
    const shot = [390, 768, 1024, 1440].includes(w);
    if (shot) await pg.screenshot({ path: `${OUT}/released-${w}-initial.png` });
    // open end-Cretaceous from its card title
    await pg.click('#card-e-big5-end-cretaceous .ctitle a').catch(() => {});
    await pg.waitForTimeout(300);
    const d = await pg.evaluate(() => { const e = document.getElementById('detail'); const b = e.getBoundingClientRect(); const body = document.getElementById('d-body');
      return { mode: e.className, role: e.getAttribute('role'), rect: [Math.round(b.top), Math.round(b.height), Math.round(b.left), Math.round(b.width)], bodyScrollH: body.scrollHeight, hash: location.hash, focus: document.activeElement && document.activeElement.id, scrollY }; });
    if (shot) await pg.screenshot({ path: `${OUT}/released-${w}-entry-open.png` });
    res.push({ w, h, ...m, detail: d, errs });
    await ctx.close();
  }
  fs.writeFileSync(`${OUT}/released-layout.json`, JSON.stringify(res, null, 1));
  for (const x of res) console.log(x.w, 'on', x.axisOn, 'docH', x.docH, 'docW', x.docW, 'xpl', JSON.stringify(x.xpl), 'dated@', x.dated && x.dated[0], 'entries@', x.entries && x.entries[0], 'detail', x.detail.mode, JSON.stringify(x.detail.rect), 'bodyH', x.detail.bodyScrollH, 'focus', x.detail.focus, x.errs.length ? x.errs : '');
  await b.close(); srv.close();
})();
