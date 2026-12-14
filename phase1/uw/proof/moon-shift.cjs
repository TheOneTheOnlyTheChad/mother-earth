// Stage 2.b — a control must not move away when it is pressed. For each globe toggle, press it on and off and record how far the
// button itself moved on the page (layout shift under the pointer), released vs proof, at 1000 and 1280 px.
// Rule: the proof's shift is never larger than the released page's shift for the same press (+2 px tolerance).
//   BASE=http://127.0.0.1:8896 [FAULT=readings-above] node moon-shift.cjs OUT.json   (the fault puts the readings above the chooser, as the first draft did)
'use strict';
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..'), BASE = process.env.BASE || 'http://127.0.0.1:8896', HUB = 'https://mother-earth.chadoberholzer.workers.dev';
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8'), R1B = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-moon-2026-06-R1.json'));
const IDS = ['mg-lit', 'mg-height', 'mg-temp', 'mg-lend', 'mg-lamp', 'mg-minirf', 'mg-lro', 'mg-lroc', 'mg-pts'];
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const got = {};
  for (const w of [1000, 1280]) for (const mode of ['released', 'proof']) {
    const ctx = await b.newContext({ viewport: { width: w, height: 1000 }, reducedMotion: 'reduce' });
    await ctx.route(/fonts\.googleapis/, r => r.abort()); await ctx.route(HUB + '/**', r => new URL(r.request().url()).pathname === '/catalogue/skycraft/craft-moon-2026-06-R1' ? r.fulfill({ status: 200, contentType: 'application/json', body: R1B }) : r.fulfill({ status: 404, body: '' }));
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    const p = await ctx.newPage(); await p.goto(BASE + '/moon.html?t=2026-06-10T12:00:00Z' + (mode === 'proof' ? '&uw=proof' : ''));
    await p.waitForFunction(() => !!document.querySelector('#mg-globe canvas'), null, { timeout: 60000 }); await p.waitForTimeout(2000);
    if (mode === 'proof' && process.env.FAULT === 'readings-above') await p.addStyleTag({ content: 'body.craft.uw-moon #moon-globe>.uwm-inspect{order:5!important}' });
    const y = id => p.evaluate(i => { const e = document.getElementById(i); return e && e.checkVisibility() ? Math.round(e.getBoundingClientRect().top + scrollY) : null; }, id);
    const idle = () => p.waitForFunction(() => ![...document.querySelectorAll('#mg-ctl [aria-busy="true"], #moon-globe [aria-busy="true"]')].length, null, { timeout: 60000 }).catch(() => {});
    for (const id of IDS) { const r = []; for (const phase of ['on', 'off']) { const y0 = await y(id); if (y0 === null) { r.push(null); continue; }
        await p.evaluate(i => document.getElementById(i).click(), id); await p.waitForTimeout(600); await idle(); await p.waitForTimeout(900); const y1 = await y(id); r.push(y1 === null ? null : Math.abs(y1 - y0)); }
      (got[`${w}`] = got[`${w}`] || {})[id] = Object.assign(got[`${w}`][id] || {}, { [mode]: r }); }
    await ctx.close(); }
  const rows = []; for (const w of Object.keys(got)) for (const id of IDS) { const g = got[w][id], ok = [0, 1].every(k => g.proof[k] === null && g.released[k] === null || (g.proof[k] !== null && g.released[k] !== null && g.proof[k] <= g.released[k] + 2));
    rows.push({ w: +w, id, released: g.released, proof: g.proof, ok }); }
  const res = { result: rows.every(r => r.ok) ? 'PASS' : 'FAIL', rows }; fs.writeFileSync(process.argv[2], JSON.stringify(res, null, 1));
  console.log('moon-shift', res.result, rows.filter(r => !r.ok).map(r => `${r.id}@${r.w} released ${r.released} proof ${r.proof}`).join('; ')); await b.close(); process.exit(res.result === 'PASS' ? 0 : 1); })();
