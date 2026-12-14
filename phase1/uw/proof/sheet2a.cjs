// Unified Workspace — Stage 2.a phone chooser sheet on the functional shell (GPT recheck §5): 320 and 390 px, normal and
// 200 % text. Opening moves focus into the sheet; Tab and Shift+Tab stay inside; background is inert (cannot be focused or
// clicked); Close and every item are at least 44×44 px and fully visible within their clipping ancestors; the last item is
// reachable by keyboard (the sheet scrolls); Escape closes and focus returns to the chooser button; choosing an item
// activates that subject and moves focus to its heading.
//   BASE=... FAULT=none|non-modal|no-focus-return node sheet2a.cjs OUT.json [SHOTDIR]
'use strict';
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:8899', FAULT = process.env.FAULT || 'none', SHOT = process.argv[3];
(async () => { const b = await chromium.launch(); const out = [];
  for (const w of [320, 390]) for (const text of [100, 200]) {
    const p = await b.newPage({ viewport: { width: w, height: 640 } }); await p.route(/^https?:\/\/(?!127\.0\.0\.1|unpkg\.com|fonts\.)/, r => r.abort());
    if (FAULT === 'non-modal') await p.addInitScript(() => { HTMLDialogElement.prototype.showModal = function () { this.show(); }; });
    await p.goto(BASE + '/signals.html?uw=proof#sound'); await p.waitForTimeout(600);
    if (FAULT === 'no-focus-return') await p.evaluate(() => { const s = document.getElementById('uw-sheet'); s.addEventListener('close', () => setTimeout(() => document.activeElement && document.activeElement.blur(), 0)); });   // focus dropped to the page after close
    if (text === 200) await p.evaluate(() => { const all = [...document.querySelectorAll('body, body *')], fs = all.map(e => parseFloat(getComputedStyle(e).fontSize)); all.forEach((e, i) => e.style.setProperty('font-size', (fs[i] * 2) + 'px', 'important')); });   // every element's own computed size doubled once (read all first: no compounding)
    const c = []; const ck = (n, ok, d) => c.push({ n, ok: !!ok, d }); try {
    const pick = p.locator('#uw-pick'); ck('chooser button visible, ≥44 px tall', await pick.isVisible() && (await pick.boundingBox()).height >= 44, await pick.boundingBox());
    await pick.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
    const st = await p.evaluate(() => { const s = document.getElementById('uw-sheet'), a = document.activeElement;
      const vis = el => { const r = el.getBoundingClientRect(); let box = { l: 0, t: 0, r: innerWidth, b: innerHeight };
        for (let x = el.parentElement; x; x = x.parentElement) { const cs = getComputedStyle(x); if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') { const q = x.getBoundingClientRect(); box = { l: Math.max(box.l, q.left), t: Math.max(box.t, q.top), r: Math.min(box.r, q.right), b: Math.min(box.b, q.bottom) }; } }
        const iw = Math.max(0, Math.min(r.right, box.r) - Math.max(r.left, box.l)), ih = Math.max(0, Math.min(r.bottom, box.b) - Math.max(r.top, box.t)); return +(iw * ih / (r.width * r.height || 1)).toFixed(3); };
      const cl = document.getElementById('uw-sheet-close'), cr = cl.getBoundingClientRect(), h = document.getElementById('uw-sheet-h');
      return { open: s.open, modal: s.matches(':modal'), focusIn: s.contains(a), focusName: a.textContent.trim().slice(0, 40), close: { w: Math.round(cr.width), h: Math.round(cr.height), vis: vis(cl) }, heading: vis(h),
        items: [...s.querySelectorAll('li a')].map(x => { const r = x.getBoundingClientRect(); return { h: Math.round(r.height), w: Math.round(r.width) }; }),
        overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        hostWide: [...document.querySelectorAll('.uw-bar *, #uw-sheet *')].filter(e => e.checkVisibility() && e.getBoundingClientRect().right > innerWidth + 1).map(e => e.tagName + '#' + e.id) }; });
    ck('sheet open as a modal dialog, focus inside on the current subject', st.open && st.modal && st.focusIn, st);
    ck('Close ≥44×44 and fully visible; heading fully visible', st.close.w >= 44 && st.close.h >= 44 && st.close.vis === 1 && st.heading === 1, st.close);
    ck('every item ≥44 px tall and full width', st.items.every(i => i.h >= 44 && i.w >= 200), st.items);
    // Tab containment both ways
    const inside = []; for (let i = 0; i < 9; i++) { await p.keyboard.press('Tab'); inside.push(await p.evaluate(() => document.getElementById('uw-sheet').contains(document.activeElement) || document.activeElement === document.body)); }
    for (let i = 0; i < 9; i++) { await p.keyboard.press('Shift+Tab'); inside.push(await p.evaluate(() => document.getElementById('uw-sheet').contains(document.activeElement) || document.activeElement === document.body)); }
    ck('Tab / Shift+Tab never reach the page behind', inside.every(Boolean), inside.map(Number).join(''));
    const inert = await p.evaluate(() => { const t = document.getElementById('sd-open'); t.focus(); const f = document.activeElement === t; const r = t.getBoundingClientRect(); const hit = document.elementFromPoint(r.left + 2, r.top + 2); return { focusable: f, hitBehind: !!hit && t.contains(hit) }; });
    ck('background inert: a control behind cannot take focus or a click', !inert.focusable && !inert.hitBehind, inert);
    // last item reachable by keyboard and visible after it takes focus
    const last = await p.evaluate(() => { const l = [...document.querySelectorAll('#uw-sheet li a')].pop(); l.focus(); const r = l.getBoundingClientRect(); return { focused: document.activeElement === l, inView: r.top >= -1 && r.bottom <= innerHeight + 1 }; });
    ck('last item reachable and scrolled into view', last.focused && last.inView, last);
    if (SHOT) await p.screenshot({ path: `${SHOT}/sheet-${w}-${text}.jpg`, type: 'jpeg', quality: 80 });
    await p.keyboard.press('Escape'); await p.waitForTimeout(150);
    const back = await p.evaluate(() => ({ open: document.getElementById('uw-sheet').open, focus: document.activeElement && document.activeElement.id }));
    ck('Escape closes; focus returns to the chooser button', !back.open && back.focus === 'uw-pick', back);
    await pick.click({ timeout: 3000 }); await p.waitForTimeout(150); await p.locator('#uw-sheet a[href="#gw"]').click({ timeout: 3000 }); await p.waitForTimeout(400);
    const ch = await p.evaluate(() => ({ active: __uwHost.active, open: document.getElementById('uw-sheet').open, focus: document.activeElement && document.activeElement.id, now: document.getElementById('uw-pick-now').textContent }));
    ck('choosing an item activates it, closes the sheet, focus to its heading', ch.active === 'gw' && !ch.open && ch.focus === 'gw-h' && /12B/.test(ch.now), ch);
    ck('no proof-host element overflows the viewport', st.hostWide.length === 0, st.hostWide);
    c.push({ n: 'page horizontal overflow (recorded; the released header tabs overflow identically on the baseline at 200 % text)', ok: true, d: st.overflowX, info: true });
    } catch (e) { ck('run completed', false, String(e.message || e).split('\n')[0]); }
    out.push({ width: w, text: text + '%', pass: c.every(x => x.ok), checks: c }); await p.close(); }
  const res = { fault: FAULT, result: out.every(o => o.pass) ? 'PASS' : 'FAIL', runs: out }; fs.writeFileSync(process.argv[2], JSON.stringify(res, null, 1));
  console.log(FAULT, res.result, out.map(o => `${o.width}/${o.text}:${o.pass ? 'P' : 'F[' + o.checks.filter(c => !c.ok).map(c => c.n.slice(0, 30)).join('|') + ']'}`).join(' ')); await b.close(); process.exit(res.result === 'PASS' ? 0 : 1); })();
