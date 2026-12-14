// Unified Workspace Stage 2.b — Moon phone chooser sheet (moon.html?uw=proof), 320 and 390 px, 100 % and 200 % text
// (every element's own computed size doubled once). Opening moves focus into the sheet; Tab / Shift+Tab stay inside; the
// page behind is inert; Close and every control are at least 44 px tall and fully visible inside their clipping ancestors;
// the last control is reachable; Escape closes and focus returns to the chooser; choosing a map closes the sheet, the
// module's own state changes (pressed) and focus returns to the chooser, whose line names the map.
//   FAULT=none|non-modal|no-focus-return node moon-sheet.cjs OUT.json [SHOTDIR]
'use strict';
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..'), BASE = process.env.BASE || 'http://127.0.0.1:8896', HUB = 'https://mother-earth.chadoberholzer.workers.dev';
const FAULT = process.env.FAULT || 'none', SHOT = process.argv[3];
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8'), R1B = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-moon-2026-06-R1.json'));
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const out = [];
  for (const w of [320, 390]) for (const text of [100, 200]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 700 }, reducedMotion: 'reduce' });
    await ctx.route(/fonts\.googleapis/, r => r.abort()); await ctx.route(HUB + '/**', r => new URL(r.request().url()).pathname === '/catalogue/skycraft/craft-moon-2026-06-R1' ? r.fulfill({ status: 200, contentType: 'application/json', body: R1B }) : r.fulfill({ status: 404, body: '' }));
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    if (FAULT === 'non-modal') await ctx.addInitScript(() => { HTMLDialogElement.prototype.showModal = function () { this.show(); }; });
    const p = await ctx.newPage(); const c = []; const ck = (n, ok, d) => c.push({ n, ok: !!ok, d });
    try {
      await p.goto(BASE + '/moon.html?uw=proof&t=2026-06-10T12:00:00Z'); await p.waitForFunction(() => !!document.querySelector('#mg-globe canvas'), null, { timeout: 30000 }); await p.waitForTimeout(1200);
      if (FAULT === 'no-focus-return') await p.evaluate(() => document.getElementById('uwm-choose').addEventListener('close', () => setTimeout(() => document.activeElement && document.activeElement.blur(), 0)));
      if (text === 200) await p.evaluate(() => { const all = [...document.querySelectorAll('body, body *')], fs = all.map(e => parseFloat(getComputedStyle(e).fontSize)); all.forEach((e, i) => e.style.setProperty('font-size', (fs[i] * 2) + 'px', 'important')); });
      const pick = p.locator('#uwm-pick'); const pb = await pick.boundingBox();
      ck('chooser visible above the globe, ≥44 px tall', await pick.isVisible() && pb.height >= 44 && pb.y < (await p.locator('#mg-globe').boundingBox()).y, pb);
      await pick.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(250);
      const st = await p.evaluate(() => { const s = document.getElementById('uwm-choose'), a = document.activeElement;
        const vis = el => { const r = el.getBoundingClientRect(); let box = { l: 0, t: 0, r: innerWidth, b: innerHeight };
          for (let x = el.parentElement; x; x = x.parentElement) { const cs = getComputedStyle(x); if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') { const q = x.getBoundingClientRect(); box = { l: Math.max(box.l, q.left), t: Math.max(box.t, q.top), r: Math.min(box.r, q.right), b: Math.min(box.b, q.bottom) }; } }
          const iw = Math.max(0, Math.min(r.right, box.r) - Math.max(r.left, box.l)), ih = Math.max(0, Math.min(r.bottom, box.b) - Math.max(r.top, box.t)); return +(iw * ih / (r.width * r.height || 1)).toFixed(3); };
        const cl = document.getElementById('uwm-close'), cr = cl.getBoundingClientRect();
        return { modal: s.matches(':modal'), focusIn: s.contains(a), close: { h: Math.round(cr.height), w: Math.round(cr.width), vis: vis(cl) }, heading: vis(document.getElementById('uwm-choose-h')),
          ctls: [...s.querySelectorAll('button:not([hidden])')].filter(x => x.id !== 'uwm-close').map(x => Math.round(x.getBoundingClientRect().height)) }; });
      ck('sheet is modal, focus inside', st.modal && st.focusIn, st);
      ck('Close ≥44×44 and fully visible; heading fully visible', st.close.h >= 44 && st.close.w >= 44 && st.close.vis === 1 && st.heading === 1, st.close);
      ck('every control in the sheet ≥44 px tall', st.ctls.length >= 7 && st.ctls.every(h => h >= 44), st.ctls);
      const inside = []; for (let i = 0; i < 12; i++) { await p.keyboard.press('Tab'); inside.push(await p.evaluate(() => document.getElementById('uwm-choose').contains(document.activeElement) || document.activeElement === document.body)); }
      for (let i = 0; i < 12; i++) { await p.keyboard.press('Shift+Tab'); inside.push(await p.evaluate(() => document.getElementById('uwm-choose').contains(document.activeElement) || document.activeElement === document.body)); }
      ck('Tab / Shift+Tab never reach the page behind', inside.every(Boolean), inside.map(Number).join(''));
      const inert = await p.evaluate(() => { const t = document.getElementById('mg-near'); t.focus(); const f = document.activeElement === t; const r = t.getBoundingClientRect(); const hit = document.elementFromPoint(r.left + 3, r.top + 3); return { focusable: f, hitBehind: !!hit && t.contains(hit) }; });
      ck('page behind inert (a globe control cannot take focus or a click)', !inert.focusable && !inert.hitBehind, inert);
      const last = await p.evaluate(() => { const l = [...document.querySelectorAll('#uwm-choose button:not([hidden])')].pop(); l.focus(); const r = l.getBoundingClientRect(); return { id: l.id, focused: document.activeElement === l, inView: r.top >= -1 && r.bottom <= innerHeight + 1 }; });
      ck('last control reachable and scrolled into view', last.focused && last.inView, last);
      if (SHOT) await p.screenshot({ path: `${SHOT}/moon-sheet-${w}-${text}.jpg`, type: 'jpeg', quality: 75 });
      await p.keyboard.press('Escape'); await p.waitForTimeout(200);
      const back = await p.evaluate(() => ({ open: document.getElementById('uwm-choose').open, focus: document.activeElement && document.activeElement.id }));
      ck('Escape closes; focus returns to the chooser', !back.open && back.focus === 'uwm-pick', back);
      await pick.click({ timeout: 3000 }); await p.waitForTimeout(200); await p.locator('#mg-height').click({ timeout: 3000 });
      await p.waitForFunction(() => document.getElementById('mg-height').getAttribute('aria-pressed') === 'true' && document.getElementById('mg-height').getAttribute('aria-busy') !== 'true', null, { timeout: 60000 }); await p.waitForTimeout(400);
      const ch = await p.evaluate(() => ({ open: document.getElementById('uwm-choose').open, focus: document.activeElement && document.activeElement.id, now: document.getElementById('uwm-pick-now').textContent, lit: document.getElementById('mg-lit').disabled }));
      ck('choosing a map closes the sheet, the map is on, focus returns to the chooser, its line names the map', !ch.open && ch.focus === 'uwm-pick' && /Height/.test(ch.now) && ch.lit, ch);
      ck('no page overflow from the proof host', await p.evaluate(() => ![...document.querySelectorAll('.uwm-bar, .uwm-g, .uwm-pick, .uwm-inspect')].some(e => e.checkVisibility() && e.getBoundingClientRect().right > innerWidth + 1)));
    } catch (e) { ck('run completed', false, String(e.message || e).split('\n')[0]); }
    out.push({ width: w, text: text + '%', pass: c.every(x => x.ok), checks: c }); await ctx.close(); }
  const res = { fault: FAULT, result: out.every(o => o.pass) ? 'PASS' : 'FAIL', runs: out }; fs.writeFileSync(process.argv[2], JSON.stringify(res, null, 1));
  console.log(FAULT, res.result, out.map(o => `${o.width}/${o.text}:${o.pass ? 'P' : 'F[' + o.checks.filter(c => !c.ok).map(c => c.n.slice(0, 28)).join('|') + ']'}`).join(' ')); await b.close(); process.exit(res.result === 'PASS' ? 0 : 1); })();
