// One scenario for the expected-mode self-test (run by run.sh with the preload). SCEN picks the pages; BASE is the fixture server.
'use strict';
const { chromium } = require('playwright'); const B = process.env.BASE, S = process.env.SCEN;
(async () => { const br = await chromium.launch(); const ctx = await br.newContext();
  const open = async (q, how) => { const p = await ctx.newPage();
    if (how === 'close') { p.goto(B + '/moon.html?' + q).catch(() => {}); await p.waitForRequest(r => r.url().includes('/moon.html'), { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(150); await p.close(); return; }
    if (how === 'nav') { p.goto(B + '/moon.html?' + q).catch(() => {}); await p.waitForTimeout(150); await p.goto('about:blank'); await p.close(); return; }
    await p.goto(B + '/moon.html?' + q); await p.waitForTimeout(100); await p.close(); };
  const plan = { 'all-good': [['good'], ['good']], 'all-hostless': [['bad'], ['bad']], 'mixed-good-hostless': [['good'], ['bad']],
    'mixed-hostless-good': [['bad'], ['good']], 'mixed-good-broken': [['good'], ['broken']], 'quick-close-hostless': [['good'], ['bad', 'close']], 'quick-close-slowhost': [['good'], ['slow', 'close']],
    'navigate-away-slowhost': [['good'], ['slow', 'nav']], 'released-plain': [['plain'], ['plain']], 'released-mixed': [['plain'], ['good']], 'released-quick-close-host': [['plain'], ['slow', 'close']],
    'declared-unloaded-ok': [['good'], ['slow', 'close']] }[S];
  for (const [q, how] of plan) await open(q, how); await br.close(); console.log('scenario ' + S + ' finished'); })().catch(e => { console.log('scenario error ' + e); process.exit(1); });
