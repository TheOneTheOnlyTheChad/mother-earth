/* Moon viewer preview: bounded memory comparison (MOON-LAYOUT-ASSESSMENT rev 2.1 §5, D6). Released page (?design=full) and
 * the preview run the same sequence twice: every map (height, temperature noon and midnight, LEND, LAMP, Mini-RF), map off,
 * LRO path, laser pass, Apollo 11 area and site, all off. After load and after each cycle: forced GC, then JS heap (CDP
 * Performance.getMetrics), DOM counters, three.js renderer memory (textures, geometries), the modules' cache flags, request
 * count and browser-tree RSS (ps). Headless SwiftShader, one desktop run each: indicative, not device or GPU memory.
 * Modes: main (MAIN_BASE: an exact export of main served on its own port, no host: today's page), released (this tree with
 * ?design=full: the full page with the four patched modules), preview (this tree, the viewer). MAIN_BASE unset: main is skipped.
 * Run: MAIN_BASE=http://127.0.0.1:8901 node phase1/moon-tiles-memory.cjs [base-url] > out.json */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const { execSync } = require('child_process');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', HUB = 'https://mother-earth.chadoberholzer.workers.dev';
const ROOT = path.join(__dirname, '..');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const R1B = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-moon-2026-06-R1.json'));
const rss = pid => { try { const out = execSync('ps -eo pid,ppid,rss', { encoding: 'utf8' }).trim().split('\n').slice(1).map(l => l.trim().split(/\s+/).map(Number));
  const kids = new Set([pid]); let grew = true; while (grew) { grew = false; for (const [p, pp] of out) if (kids.has(pp) && !kids.has(p)) { kids.add(p); grew = true; } }
  return out.filter(([p]) => kids.has(p)).reduce((s, r) => s + r[2], 0) * 1024; } catch (e) { return null; } };
(async () => {
  const res = {};
  for (const mode of (process.env.MAIN_BASE ? ['main'] : []).concat(['released', 'preview'])) {
    const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
    const pid = process.pid;   // the browser tree hangs under this node process; one browser at a time
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    await ctx.route(/fonts\.googleapis/, r => r.abort());
    await ctx.route(HUB + '/**', r => new URL(r.request().url()).pathname === '/catalogue/skycraft/craft-moon-2026-06-R1' ? r.fulfill({ status: 200, contentType: 'application/json', body: R1B }) : r.fulfill({ status: 404, body: '' }));
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    const p = await ctx.newPage(); let nreq = 0; p.on('request', () => nreq++); const errs = []; p.on('pageerror', e => errs.push(String(e)));
    const cdp = await ctx.newCDPSession(p); await cdp.send('Performance.enable');
    await p.goto((mode === 'main' ? process.env.MAIN_BASE : BASE) + '/moon.html' + (mode === 'released' ? '?design=full&t=2026-06-10T12:00:00Z' : '?t=2026-06-10T12:00:00Z'));
    await p.waitForSelector('#mg-globe[data-ready="1"]', { timeout: 30000 });
    await p.waitForFunction(() => window.MoonPts && !document.getElementById('mg-pts').disabled, null, { timeout: 15000 });
    await p.waitForTimeout(800);
    const tile = async v => { if (mode === 'preview') await p.click(`.mt-tile[data-v="${v}"]`); };
    const show = async (v, id, active) => { await tile(v); await p.click('#' + id); await p.waitForFunction(a => window.MoonScience.state().active === a, active, { timeout: 60000 }); };
    const measure = async label => {
      await cdp.send('HeapProfiler.collectGarbage'); await p.waitForTimeout(500); await cdp.send('HeapProfiler.collectGarbage');
      const m = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value]));
      const dom = await cdp.send('Memory.getDOMCounters'); const hu = await cdp.send('Runtime.getHeapUsage').catch(() => ({}));
      const page = await p.evaluate(() => { const g = MoonGlobe.globe(), info = g && g.renderer().info;
        return { renderer: info ? { textures: info.memory.textures, geometries: info.memory.geometries } : null,
          caches: { height: MoonHeight.state().cached, temp: MoonTemp.state().cached, lend: MoonLend.state().cached, lamp: MoonLamp.state().cached, minirf: MoonMinirf.state().cached, pts: MoonPts.state().cached },
          scene: window.__mtTiles ? window.__mtTiles.state().scene : null }; });
      return { label, jsHeapUsed: m.JSHeapUsedSize, heapUsage: hu, jsHeapTotal: m.JSHeapTotalSize, nodes: dom.nodes, listeners: dom.jsEventListeners, documents: dom.documents, ...page, requests: nreq, browserTreeRss: rss(pid) };
    };
    const out = [await measure('after load')];
    for (const cyc of [1, 2]) {
      await show('height', 'mg-height', 'height');
      await show('temperature', 'mg-temp', 'temp-noon');
      await p.check('input[name=mg-temp-mode][value=midnight]'); await p.waitForFunction(() => window.MoonScience.state().active === 'temp-mid', null, { timeout: 60000 });
      await p.check('input[name=mg-temp-mode][value=noon]'); await p.waitForFunction(() => window.MoonScience.state().active === 'temp-noon', null, { timeout: 60000 });
      await show('neutron', 'mg-lend', 'lend'); await show('farUV', 'mg-lamp', 'lamp'); await show('radar', 'mg-minirf', 'minirf');
      await p.click('#mg-minirf'); await p.waitForFunction(() => !window.MoonScience.state().active, null, { timeout: 30000 });
      await tile('lro'); await p.click('#mg-lro'); await p.waitForTimeout(500);
      await tile('laser'); await p.click('#mg-pts'); await p.waitForFunction(() => MoonPts.state().state === 'shown', null, { timeout: 60000 });
      await tile('apollo11'); await p.click('#mg-lroc'); await p.waitForFunction(() => MoonLroc.state().state === 'shown', null, { timeout: 60000 });
      await p.check('input[name=mg-lroc-view][value=site]'); await p.waitForFunction(() => MoonLroc.state().view === 'site' && MoonLroc.state().state === 'shown', null, { timeout: 60000 });
      await p.check('input[name=mg-lroc-view][value=area]'); await p.waitForTimeout(500);
      await p.click('#mg-lroc'); await tile('laser'); await p.click('#mg-pts'); await tile('lro'); await p.click('#mg-lro'); await p.waitForTimeout(800);
      out.push(await measure('after cycle ' + cyc));
    }
    out.push({ pageErrors: errs, webglContextLost: await p.evaluate(() => { const c = document.querySelector('#mg-globe canvas'); const g = c && (c.getContext('webgl2') || c.getContext('webgl')); return g ? g.isContextLost() : null; }) });
    res[mode] = out; await b.close();
  }
  console.log(JSON.stringify(res, null, 1));
})().catch(e => { console.error(e); process.exit(1); });
