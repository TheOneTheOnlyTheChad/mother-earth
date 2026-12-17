/* SIGNALS §4 preview measurements (real Chromium, real FLAC playback; static server, no compression).
 *   NODE_PATH=... node phase1/signals/sound_measure.cjs [base-url] > out.json */
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:8899';
(async () => { const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); const out = { browser: 'chromium ' + b.version() };
  for (const w of [1280, 390]) { const p = await b.newPage({ viewport: { width: w, height: 900 } }); await p.route(/fonts\.g/, r => r.abort());
    const reqs = []; p.on('response', async r => { const u = r.url(); if (!u.startsWith(BASE)) return; let n = 0; try { n = (await r.body()).length; } catch (e) { n = -1; } reqs.push([u.replace(BASE + '/', ''), r.status(), n, r.headers()['content-encoding'] || '']); });
    await p.goto(`${BASE}/signals.html?design=full`); await p.waitForLoadState('networkidle'); const initial = reqs.slice();
    const t0 = Date.now(); await p.click('#sd-open'); await p.waitForFunction(() => window.__sgSoundState && window.__sgSoundState.state === 'ready'); const tReady = Date.now() - t0;
    const opt = reqs.slice(initial.length);
    // one redraw, timed in the page (draw = grid pooling + axes + selection + cursor)
    const draw = await p.evaluate(async () => { const v = document.getElementById('sd-view'); const t = performance.now(); v.style.width = (v.clientWidth - 1) + 'px'; await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); return performance.now() - t; });
    const r = { width: w, initial_requests: initial.map(x => x[0]), initial_bytes: initial.reduce((a, x) => a + x[2], 0), optional: opt, optional_bytes: opt.reduce((a, x) => a + x[2], 0), click_to_ready_ms: tReady, redraw_ms: Math.round(draw) };
    if (w === 1280) { await p.click('#sd-play'); const tr = [];
      for (let i = 0; i < 10; i++) { await p.waitForTimeout(1000); tr.push(await p.evaluate(() => { const a = document.querySelector('#sd-view audio'), bw = document.getElementById('sd-box').clientWidth; return { ct: +a.currentTime.toFixed(3), cursor_err_px: +((parseFloat(document.getElementById('sd-cur').style.left) + 1) - a.currentTime / 60 * bw).toFixed(2) }; })); }
      r.playback_10s = tr; await p.evaluate(() => { const a = document.querySelector('#sd-view audio'); a.pause(); a.currentTime = 45.5; }); await p.waitForTimeout(300);
      r.seek_45_5 = await p.evaluate(() => { const a = document.querySelector('#sd-view audio'), bw = document.getElementById('sd-box').clientWidth; return { ct: a.currentTime, clock: document.getElementById('sd-clock').textContent, cursor_err_px: +((parseFloat(document.getElementById('sd-cur').style.left) + 1) - a.currentTime / 60 * bw).toFixed(2) }; });
      await p.click('#sd-play'); await p.waitForTimeout(15500); r.end = await p.evaluate(() => { const a = document.querySelector('#sd-view audio'); return { ended: a.ended, ct: a.currentTime, loop: window.__sgSoundState.loopOn }; }); }
    out['w' + w] = r; await p.close(); }
  await b.close(); console.log(JSON.stringify(out, null, 1)); })();
