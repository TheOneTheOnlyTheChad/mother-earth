const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.argv[2], OUT = process.argv[3];
const CAT = fs.readFileSync(path.join(ROOT, 'phase1/timeline/catalogue/tl-2026-11-R4.json'));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(r); }).listen(8912, '127.0.0.1');
(async () => {
  const b = await chromium.launch(); const res = [];
  for (const w of [390, 768, 900, 1024, 1440]) {
    const ctx = await b.newContext({ viewport: { width: w, height: w <= 720 ? 844 : 900 } }); const pg = await ctx.newPage();
    await pg.route('**/*', rt => { const u = rt.request().url(); if (u.includes('/catalogue/timeline/')) return rt.fulfill({ status: 200, body: CAT, headers: { 'access-control-allow-origin': '*' } }); if (u.startsWith('http://127.0.0.1:8912')) return rt.continue(); return rt.abort(); });
    await pg.goto('http://127.0.0.1:8912/timeline.html'); await pg.waitForSelector('#axis-wrap.on');
    const count = () => pg.evaluate(() => ({ lane: document.querySelector('#axis .track').clientWidth, marks: document.querySelectorAll('#axis .track a.mk').length, clusters: document.querySelectorAll('#axis .track .cl').length, win: document.getElementById('tl-win').textContent.slice(0, 60),
      tbarH: Math.round(document.querySelector('#axis .tbar').getBoundingClientRect().height), xplTop: Math.round(document.getElementById('xpl').getBoundingClientRect().top + scrollY), xplH: Math.round(document.getElementById('xpl').getBoundingClientRect().height), keyBottom: Math.round(document.querySelector('#axis .key').getBoundingClientRect().bottom + scrollY), introH: Math.round(document.getElementById('axis-wrap').getBoundingClientRect().top + scrollY) }));
    const r = { w, complex: await count() };
    await pg.click('[data-preset="earth"]'); r.earth = await count();
    await pg.click('[data-preset="recent"]'); r.recent = await count();
    await pg.click('[data-preset="complex"]');
    // open from axis mark
    const mk = await pg.$('#axis .track a.mk[data-entry="e-big5-end-cretaceous"]');
    if (mk) { await mk.click(); await pg.waitForTimeout(300); r.openFromMark = await pg.evaluate(() => ({ lane: document.querySelector('#axis .track').clientWidth, xplVisibleTop: Math.round(document.getElementById('xpl').getBoundingClientRect().top), detail: document.getElementById('detail').className, dw: Math.round(document.getElementById('detail').getBoundingClientRect().width) }));
      if (w === 1440 || w === 768) await pg.screenshot({ path: `${OUT}/released-${w}-open-from-mark.png` }); }
    res.push(r); await ctx.close();
  }
  fs.writeFileSync(`${OUT}/released-axis-widths.json`, JSON.stringify(res, null, 1)); console.log(JSON.stringify(res, null, 0));
  await b.close(); srv.close();
})();
