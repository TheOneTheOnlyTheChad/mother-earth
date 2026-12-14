// Stage 2.b — what the proof adds on the wire: requests and bytes for moon.html released vs ?uw=proof (opening view, 1280 and 390,
// three runs each; hub answered from the R1 fixture; globe.gl local; remote imagery hosts blocked in this sandbox in both modes alike).
//   BASE=http://127.0.0.1:8896 node moon-measure.cjs OUT.json
'use strict';
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..'), BASE = process.env.BASE || 'http://127.0.0.1:8896', HUB = 'https://mother-earth.chadoberholzer.workers.dev';
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8'), R1B = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-moon-2026-06-R1.json'));
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const out = [];
  for (const w of [1280, 390]) for (const mode of ['released', 'proof']) for (let run = 1; run <= 3; run++) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    await ctx.route(/fonts\.googleapis/, r => r.abort()); await ctx.route(HUB + '/**', r => new URL(r.request().url()).pathname === '/catalogue/skycraft/craft-moon-2026-06-R1' ? r.fulfill({ status: 200, contentType: 'application/json', body: R1B }) : r.fulfill({ status: 404, body: '' }));
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    const p = await ctx.newPage(); const reqs = [];
    p.on('requestfinished', async rq => { if (!rq.url().startsWith(BASE)) return; const s = await rq.sizes().catch(() => null); reqs.push({ u: rq.url().slice(BASE.length), b: s ? s.responseBodySize : 0 }); });
    const t0 = Date.now(); await p.goto(BASE + '/moon.html' + (mode === 'proof' ? '?uw=proof' : ''));
    await p.waitForFunction(() => !!document.querySelector('#mg-globe canvas'), null, { timeout: 60000 }); await p.waitForTimeout(2500);
    const lt = await p.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return Math.round(n.loadEventEnd); });
    const proofReqs = reqs.filter(r => /uw-moon\./.test(r.u));
    out.push({ w, mode, run, requests: reqs.length, bytes: reqs.reduce((a, r) => a + r.b, 0), proofFiles: proofReqs, loadEventEnd_ms: lt, wall_ms: Date.now() - t0 }); await ctx.close(); }
  const sum = {}; for (const o of out) { const k = `${o.mode}@${o.w}`; (sum[k] = sum[k] || []).push(o); }
  const table = Object.fromEntries(Object.entries(sum).map(([k, v]) => [k, { requests: [...new Set(v.map(x => x.requests))], bytes: [...new Set(v.map(x => x.bytes))], loadEventEnd_ms_median: v.map(x => x.loadEventEnd_ms).sort((a, b) => a - b)[1] }]));
  fs.writeFileSync(process.argv[2], JSON.stringify({ table, runs: out }, null, 1)); console.log(JSON.stringify(table)); await b.close(); })();
