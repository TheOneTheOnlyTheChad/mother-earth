/* SIGNALS tiles RC: what a first visit to signals.html transfers, before any Open, compared with main.
 *   node page_accounting.cjs <rc-base-url> <main-base-url>   (Playwright via NODE_PATH; local uncompressed servers)
 * Counts response bodies from this origin only (fonts and the hub blocked), for: main's default page; the RC's default
 * (the viewer); the RC's full page (?design=full). Nothing is opened; no subject data may be requested. */
const { chromium } = require('playwright');
const [RC, MAIN] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const out = {};
  for (const [tag, url] of [['main default (signals.html)', MAIN + '/signals.html'], ['RC default: viewer (signals.html)', RC + '/signals.html'], ['RC full page (signals.html?design=full)', RC + '/signals.html?design=full']]) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage(); const got = [];
    await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev/, r => r.abort());
    p.on('response', async r => { try { const u = new URL(r.url()); got.push([u.pathname.replace(/^\//, ''), (await r.body()).length]); } catch (e) {} });
    await p.goto(url); await p.waitForTimeout(1500);
    const own = got.filter(([u]) => u && !/^https?:/.test(u));
    out[tag] = { requests: own.length, bytes: own.reduce((s, [, n]) => s + n, 0), files: own, subjectData: own.filter(([u]) => /^assets\/signals\//.test(u)).length,
      viewer: await p.evaluate(() => !!window.__sgTiles) };
    await ctx.close(); }
  await b.close(); console.log(JSON.stringify(out, null, 1));
})();
