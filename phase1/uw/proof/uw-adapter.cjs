// Unified Workspace — thin shared adapter for the EXISTING Moon suites (GPT Stage 2.b review, option (b)).
// It changes only how a test REACHES a control or a screen point; every behavioural assertion and tolerance stays in the suite.
//  - mode(p): 'proof' when the regrouped layout is running (window.__uwMoon exists), else 'released'. Suites print it.
//  - press(p, sel): a real Playwright click. If the control sits inside the closed phone chooser (proof, < 768 px), the chooser
//    button is clicked first (a real click) and the sheet must open as a modal; after the press the sheet must close by itself
//    when the control is a chooser choice. Never a DOM .click() on a hidden element: an unreachable control fails here, loudly.
//  - dragPoint(p, sel): a point for a real mouse drag, taken AFTER any scroll/focus the test has already done: the centre of the part
//    of the element inside the viewport, checked by hit-testing (the point must hit the element itself or a descendant).
//    On the released page with the globe fully on screen this is exactly the old centre, so released behaviour is unchanged.
//  - inView(p, sel): scroll the element fully into view only if it is not already (a no-op on the released page where it is).
// Released mode: press() is a plain click; dragPoint() is the element centre; inView() does nothing — so released runs are unchanged.
'use strict';
// the proof host is loaded by an inline gate as an async script, so wait for it when its tag is present (an SRI failure => 'released' layout,
// which the suites then test as such; the proof banner/host absence is itself caught by the preservation checks)
// GPT 2.b recheck: a host-load timeout must not silently become 'released'. When the run states its expected layout (UW_EXPECT),
// a different result fails the suite at once (exit 3); without UW_EXPECT the detected mode is only reported.
const mode = async p => { await p.waitForFunction(() => !!window.__uwMoon || !!window.__uwAnimals || !document.querySelector('script[src*="uw-moon.js"],script[src*="uw-animals.js"]'), null, { timeout: 15000 }).catch(() => {});
  const m = await p.evaluate(() => (window.__uwMoon || window.__uwAnimals ? 'proof' : 'released'));
  if (process.env.UW_EXPECT && m !== process.env.UW_EXPECT) { console.log(`FAIL  UW_EXPECT=${process.env.UW_EXPECT} but the page runs the ${m} layout (proof host absent or unexpected)`); process.exit(3); }
  return m; };
const inClosedChooser = (p, sel) => p.evaluate(s => { const e = document.querySelector(s), d = document.getElementById('uwm-choose');
  return !!(e && d && d.contains(e) && !(d.open && d.checkVisibility())); }, sel);
async function press(p, sel, o = {}) {
  if (await inClosedChooser(p, sel)) {
    await p.click('#uwm-pick', { timeout: o.timeout || 10000 });
    await p.waitForFunction(() => { const d = document.getElementById('uwm-choose'); return d.open && d.matches(':modal'); }, null, { timeout: 5000 });
    await p.click(sel, { timeout: o.timeout || 10000 });
    // a choice closes the sheet by itself (the host does this after the module has handled the click)
    await p.waitForFunction(() => !document.getElementById('uwm-choose').matches(':modal'), null, { timeout: 5000 });
    return 'via-chooser';
  }
  await p.click(sel, { timeout: o.timeout || 30000 }); return 'direct';
}
async function inView(p, sel) {
  const full = await p.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return r.top >= 0 && r.left >= 0 && r.bottom <= innerHeight && r.right <= innerWidth; }, sel);
  if (!full) await p.evaluate(s => document.querySelector(s).scrollIntoView({ block: 'center', inline: 'center' }), sel);
  return full ? 'already' : 'scrolled';
}
async function dragPoint(p, sel) {
  // the on-screen part of the element; its centre first, then a grid over that part, keeping the first point that hit-tests to the
  // element itself (a sticky site header or anything else drawn over it is not the globe). Released page, globe fully visible: the centre.
  return p.evaluate(s => { const e = document.querySelector(s), b = e.getBoundingClientRect();
    const l = Math.max(b.left, 0), t = Math.max(b.top, 0), rr = Math.min(b.right, innerWidth), bb = Math.min(b.bottom, innerHeight);
    const box = [b.left, b.top, b.width, b.height].map(v => Math.round(v * 10) / 10);
    if (rr - l < 20 || bb - t < 20) return { ok: false, why: 'less than 20 px of the element is on screen', box };
    const hits = (x, y) => { const h = document.elementFromPoint(x, y); return !!h && e.contains(h); };
    const cands = [[(l + rr) / 2, (t + bb) / 2]]; for (let fy = 0.9; fy >= 0.1; fy -= 0.1) for (const fx of [0.5, 0.35, 0.65]) cands.push([l + fx * (rr - l), t + fy * (bb - t)]);
    for (const [x, y] of cands) if (hits(x, y) && hits(x + 120, y + 30)) return { ok: true, x, y, centre: x === cands[0][0] && y === cands[0][1], visible: [l, t, rr, bb].map(Math.round), box };
    return { ok: false, why: 'no on-screen point of the element is free of overlays', visible: [l, t, rr, bb].map(Math.round), box }; }, sel);
}
module.exports = { mode, press, inView, dragPoint };
