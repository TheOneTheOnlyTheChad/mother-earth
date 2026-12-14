// CP2 corrections R5: sheet-state render + clip check against every clipping ancestor (overflow != visible) and the viewport.
// A control fails if less than 100% of its box is visible inside the intersection of its clipping ancestors' boxes and the viewport,
// at the sheet's initial scroll position (Close and the sheet heading must be visible without scrolling).
const { chromium } = require('playwright'); const D = process.argv[2], O = process.argv[3]; require('fs').mkdirSync(O, { recursive: true });
(async () => { const b = await chromium.launch(); const rep = [];
  for (const pg of ['index-open', 'moon-open', 'animals-open', 'signals-open']) for (const [w, h] of [[390, 844], [320, 568]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); await p.route('**/fonts.googleapis.com/**', r => r.abort());
    await p.goto('file://' + D + '/' + pg + '.html'); if (process.env.BREAK) await p.addStyleTag({ content: 'body.sheet-open .sheetnote>span:first-child{white-space:nowrap!important;flex:none!important;overflow-wrap:normal!important}' }); if (process.env.STRESS) await p.addStyleTag({ content: '.sheetnote span:first-child{letter-spacing:.22em!important;font-size:17px!important}' }); await p.waitForTimeout(200);
    const m = await p.evaluate(() => {
      const vis = el => { let r = el.getBoundingClientRect(); if (!r.width || !r.height) return { f: 0, hidden: true };
        let box = { l: 0, t: 0, r: innerWidth, b: innerHeight };
        for (let a = el.parentElement; a; a = a.parentElement) { const cs = getComputedStyle(a);
          if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') { const q = a.getBoundingClientRect();
            box = { l: Math.max(box.l, q.left), t: Math.max(box.t, q.top), r: Math.min(box.r, q.right), b: Math.min(box.b, q.bottom) }; } }
        const iw = Math.max(0, Math.min(r.right, box.r) - Math.max(r.left, box.l)), ih = Math.max(0, Math.min(r.bottom, box.b) - Math.max(r.top, box.t));
        return { f: +(iw * ih / (r.width * r.height)).toFixed(3) }; };
      const sheet = document.querySelector('body.sheet-open .ws>.choose'); if (!sheet) return { err: 'no open sheet' };
      const note = sheet.querySelector('.sheetnote'), close = note && note.querySelector('.btn'), head = note && note.querySelector('span');
      const hr = head.getBoundingClientRect(), cr = close.getBoundingClientRect();
      return { close: vis(close), heading: vis(head), overlap: !(hr.right <= cr.left || cr.right <= hr.left || hr.bottom <= cr.top || cr.bottom <= hr.top),
        closeH: Math.round(cr.height), ov: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        partial: [...sheet.querySelectorAll('.btn,.sw,.radio,.subj,.chip')].filter(e => { const v = vis(e); return v.f > 0 && v.f < 1 && e.getBoundingClientRect().top < sheet.getBoundingClientRect().top + 80; }).length };
    });
    await p.screenshot({ path: `${O}/${pg}-${w}.jpg`, type: 'jpeg', quality: 82 });
    const pass = !m.err && m.close.f === 1 && m.heading.f === 1 && !m.overlap && m.closeH >= 44 && m.ov === 0;
    rep.push({ page: pg, width: w, pass, ...m }); await p.close(); }
  console.log(JSON.stringify(rep, null, 1)); await b.close(); })();
