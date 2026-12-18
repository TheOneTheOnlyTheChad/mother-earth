/* Sun viewer preview: bounded memory comparison (SUN-LAYOUT-ASSESSMENT rev 2.1 §6, D8). The same sequence twice: Recent, Reference,
 * "Show which spacecraft" on and off, the drawing, the measurements, the WISPR still, back to the globe. After load and after each
 * cycle: forced GC, then JS heap (CDP Performance.getMetrics), DOM counters, three.js renderer memory (textures, geometries), canvases
 * in the document, request count and browser-tree RSS (ps). Also renderer frames counted over 2 s with the globe shown and (viewer
 * only) with the globe's stage hidden. Headless SwiftShader, one desktop run each: indicative, not device or GPU memory.
 * Modes: main (MAIN_BASE: an exact export of main on its own port: today's page), released (this tree, ?design=full), preview (viewer).
 * Hub: pinned fixtures (Parker example, skycraft read from phase1/skycraft-fixture.mjs, a painted sunface picture 30 min old).
 * Rev 2 (GPT preview review E1): retained backing-store accounting after the same forced GC. An init script holds WeakRefs to every
 * canvas made with document.createElement, every ImageBitmap and every Uint8Array/Uint8ClampedArray of 64 KiB or more; at each
 * measurement the live ones are summed: canvases as width x height x 4 (dimension-derived: the size a 2D backing store needs,
 * whether or not the browser has allocated it), arrays as byteLength (measured), bitmaps as width x height x 4. Off-DOM canvases are
 * counted separately. Decoded <img> pictures and the globe's textures (from the three.js scene: each map's source width x height x 4)
 * are dimension-derived only; the browser's decode cache and GPU memory are not observable here and are not claimed.
 * Run: MAIN_BASE=http://127.0.0.1:8901 node phase1/sun-tiles-memory.cjs [base-url] > out.json */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const cp = require('child_process');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', HUB = 'https://mother-earth.chadoberholzer.workers.dev', ROOT = path.join(__dirname, '..');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const { PNG } = require('/home/claude/spike/node_modules/pngjs');
const CAT = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-sun-2024-12-R1.json'));
const FX = JSON.parse(cp.execFileSync('node', ['--no-warnings', path.join(ROOT, 'phase1/skycraft-fixture.mjs'), '2026-11-13T05:07:00Z'], { encoding: 'utf8' }));
const SUNPNG = (() => { const W = 1024, p = new PNG({ width: W, height: W }); for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, d = Math.hypot(x - 512, y - 512) <= 480;
  p.data[i] = d ? 255 : 0; p.data[i + 1] = d ? 150 : 0; p.data[i + 2] = d ? 40 : 0; p.data[i + 3] = 255; } return PNG.sync.write(p); })();
const rss = pid => { try { const out = cp.execSync('ps -eo pid,ppid,rss', { encoding: 'utf8' }).trim().split('\n').slice(1).map(l => l.trim().split(/\s+/).map(Number));
  const kids = new Set([pid]); let grew = true; while (grew) { grew = false; for (const [p, pp] of out) if (kids.has(pp) && !kids.has(p)) { kids.add(p); grew = true; } }
  return out.filter(([p]) => kids.has(p)).reduce((s, r) => s + r[2], 0) * 1024; } catch (e) { return null; } };
(async () => {
  const res = {};
  for (const mode of (process.env.MAIN_BASE ? ['main'] : []).concat(['released', 'preview'])) {
    const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }), H = { 'access-control-allow-origin': '*' };
    await ctx.route(/fonts\.googleapis/, r => r.abort());
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    let page; await ctx.route(HUB + '/**', async r => { const u = new URL(r.request().url()).pathname;
      if (u.startsWith('/catalogue/')) return r.fulfill({ status: 200, headers: H, body: CAT });
      if (u === '/snapshot/skycraft/meta') return r.fulfill({ status: 200, headers: H, body: FX.meta });
      if (u.startsWith('/snapshot/skycraft/')) return r.fulfill({ status: 200, headers: H, body: Buffer.from(FX.snapshot, 'base64') });
      if (u === '/snapshot/sunface/meta') { const now = Date.now(), iso = ms => new Date(ms).toISOString();
        const im = { id: 'FX1', path: '/snapshot/sunface/FX1/sun.jpg', file_updated: iso(now - 1800000), retrieved_at: iso(now - 1740000), observed_at: null };
        return r.fulfill({ status: 200, headers: H, body: JSON.stringify({ schema: 1, layer: 'sunface', image: im, previous: null, age_limit_s: 10800, now: iso(now) }) }); }
      if (u === '/snapshot/sunface/FX1/sun.jpg') return r.fulfill({ status: 200, headers: H, contentType: 'image/png', body: SUNPNG });
      return r.fulfill({ status: 404, headers: H, body: '' }); });
    await ctx.addInitScript(() => { const T = window.__bs = { c: [], a: [], b: [] }, mk = Document.prototype.createElement;
      Document.prototype.createElement = function (n, ...x) { const e = mk.call(this, n, ...x); if (String(n).toLowerCase() === 'canvas') T.c.push(new WeakRef(e)); return e; };
      for (const K of ['Uint8Array', 'Uint8ClampedArray']) { const C = window[K];
        window[K] = new Proxy(C, { construct(t, a, nt) { const v = Reflect.construct(t, a, nt === window[K] ? t : nt); if (v.byteLength >= 65536) T.a.push({ k: K, r: new WeakRef(v) }); return v; } }); }
      if (window.createImageBitmap) { const cib = window.createImageBitmap; window.createImageBitmap = (...a) => cib(...a).then(bm => { T.b.push(new WeakRef(bm)); return bm; }); } });
    const p = await ctx.newPage(); page = p; let nreq = 0; p.on('request', () => nreq++); const errs = []; p.on('pageerror', e => errs.push(String(e)));
    const cdp = await ctx.newCDPSession(p); await cdp.send('Performance.enable');
    await p.goto((mode === 'main' ? process.env.MAIN_BASE : BASE) + '/sun.html' + (mode === 'released' ? '?design=full' : ''));
    await p.waitForFunction(() => document.getElementById('sg-globe').dataset.map === 'reference', null, { timeout: 30000 });
    await p.waitForTimeout(800);
    const viewer = mode === 'preview', tile = async v => { if (viewer) await p.click(`.st-tile[data-v="${v}"]`); };
    const map = re => p.waitForFunction(r => new RegExp(r).test(document.getElementById('sg-globe').dataset.map), re, { timeout: 30000 });
    const frames = () => p.evaluate(async () => { const i = SunGlobe._probe().globe.renderer().info.render, a = i.frame; await new Promise(r => setTimeout(r, 2000)); return i.frame - a; });
    const measure = async label => {
      await cdp.send('HeapProfiler.collectGarbage'); await p.waitForTimeout(500); await cdp.send('HeapProfiler.collectGarbage');
      const m = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value])), dom = await cdp.send('Memory.getDOMCounters');
      const pg = await p.evaluate(() => { const info = SunGlobe._probe().globe.renderer().info; return { renderer: { textures: info.memory.textures, geometries: info.memory.geometries },
        canvases: document.querySelectorAll('canvas').length,
        backing: (() => { const T = window.__bs, live = T.c.map(w => w.deref()).filter(Boolean), sum = l => l.reduce((s, c) => s + c.width * c.height * 4, 0);
          const off = live.filter(c => !c.isConnected), arr = T.a.map(o => ({ k: o.k, v: o.r.deref() })).filter(o => o.v && o.v.byteLength), bm = T.b.map(w => w.deref()).filter(b => b && b.width);
          const imgs = [...document.images].filter(i => i.complete && i.naturalWidth), tex = []; const seen = new Set();
          SunGlobe._probe().globe.scene().traverse(o => { const ms = [].concat(o.material || []); for (const m of ms) for (const k of ['map', 'alphaMap', 'emissiveMap', 'bumpMap']) { const t = m[k], im = t && t.image;
            if (im && !seen.has(t)) { seen.add(t); tex.push(`${im.width || im.naturalWidth}x${im.height || im.naturalHeight}`); } } });
          const px = s => s.split('x').reduce((a, b) => a * b, 1) * 4;
          return { canvasesLive: live.length, canvasBytesDerived: sum(live), offDomCanvases: off.map(c => `${c.width}x${c.height}`), offDomCanvasBytesDerived: sum(off),
            largeArraysLive: arr.map(o => `${o.k}:${o.v.byteLength}`), largeArrayBytesMeasured: arr.reduce((s, o) => s + o.v.byteLength, 0),
            imageBitmapsLive: bm.map(b => `${b.width}x${b.height}`), imageBitmapBytesDerived: bm.reduce((s, b) => s + b.width * b.height * 4, 0),
            decodedImages: imgs.map(i => `${i.naturalWidth}x${i.naturalHeight}`), decodedImageBytesDerived: imgs.reduce((s, i) => s + i.naturalWidth * i.naturalHeight * 4, 0),
            globeTextures: tex, globeTextureBytesDerived: tex.reduce((s, t) => s + px(t), 0) }; })(), map: document.getElementById('sg-globe').dataset.map, recentTex: SunGlobe.recentTexLive(), wispr: (document.getElementById('wispr-still').dataset.ready || '') }; });
      return { label, jsHeapUsed: m.JSHeapUsedSize, jsHeapTotal: m.JSHeapTotalSize, nodes: dom.nodes, listeners: dom.jsEventListeners, ...pg, requests: nreq, browserTreeRss: rss(process.pid) };
    };
    const out = [await measure('after load')];
    for (const cyc of [1, 2]) {
      await tile('recent'); await p.check('input[name=sg-mode][value=recent]'); await map(/^recent:/.source);
      await tile('reference'); await p.check('input[name=sg-mode][value=reference]'); await map(/^reference$/.source);
      await tile('spacecraft'); await p.check('#sg-craft'); await p.waitForTimeout(300); await p.uncheck('#sg-craft'); await p.waitForTimeout(300);
      await tile('parker'); await p.waitForTimeout(300); await tile('measured'); await p.waitForTimeout(300);
      if (viewer) { await tile('wispr'); if (await p.$('#ws-show')) await p.click('#ws-show'); }
      else await p.evaluate(() => document.getElementById('wispr-still').scrollIntoView());
      await p.waitForFunction(() => document.getElementById('wispr-still').dataset.ready === '1', null, { timeout: 20000 });
      await tile('reference'); await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(800);
      out.push(await measure('after cycle ' + cyc));
    }
    const fr = { globeShown: await frames() };
    if (viewer) { await tile('parker'); fr.globeStageHidden = await frames(); await tile('reference'); }
    out.push({ framesIn2s: fr, pageErrors: errs, webglContextLost: await p.evaluate(() => { const c = document.querySelector('#sg-globe canvas'); const g = c && (c.getContext('webgl2') || c.getContext('webgl')); return g ? g.isContextLost() : null; }) });
    res[mode] = out; await b.close();
  }
  console.log(JSON.stringify(res, null, 1));
})();
