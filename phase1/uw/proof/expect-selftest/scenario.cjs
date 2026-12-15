// One scenario for the expected-mode self-test (run by run.sh with the preload). SCEN picks the pages; BASE is the fixture server.
'use strict';
const { chromium } = require('playwright'); const B = process.env.BASE, S = process.env.SCEN;
(async () => { const br = await chromium.launch(); const ctx = await br.newContext();
  // a page item is [query, how, path]; path defaults to /moon.html (rev 1–2 controls); Earth controls name '/' or '/index.html'
  if (S === 'force-suite-fulfil' || S === 'suite-fulfil-unforced') { const http = require('http');
    const body = await new Promise((ok, no) => http.get(B + '/index.html?gated', r => { let d = ''; r.on('data', c => d += c); r.on('end', () => ok(d)); }).on('error', no));
    await ctx.route(/\/index\.html(\?.*)?$/, r => r.fulfill({ status: 200, contentType: 'text/html', body })); }
  const open = async (q, how, path0) => { const PATH = path0 || '/moon.html'; const p = await ctx.newPage();
    if (how === 'close') { p.goto(B + PATH + '?' + q).catch(() => {}); await p.waitForRequest(r => r.url().includes(PATH), { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(150); await p.close(); return; }
    if (how === 'nav') { p.goto(B + PATH + '?' + q).catch(() => {}); await p.waitForTimeout(150); await p.goto('about:blank'); await p.close(); return; }
    await p.goto(B + PATH + '?' + q); await p.waitForTimeout(100); await p.close(); };
  const plan = { 'all-good': [['good'], ['good']], 'all-hostless': [['bad'], ['bad']], 'mixed-good-hostless': [['good'], ['bad']],
    'mixed-hostless-good': [['bad'], ['good']], 'mixed-good-broken': [['good'], ['broken']], 'quick-close-hostless': [['good'], ['bad', 'close']], 'quick-close-slowhost': [['good'], ['slow', 'close']],
    'navigate-away-slowhost': [['good'], ['slow', 'nav']], 'released-plain': [['plain'], ['plain']], 'released-mixed': [['plain'], ['good']], 'released-quick-close-host': [['plain'], ['slow', 'close']],
    'declared-unloaded-ok': [['good'], ['slow', 'close']],
    'earth-root-good': [['good', '', '/']], 'earth-index-good': [['good', '', '/index.html']], 'earth-both-routes-good': [['good', '', '/'], ['good', '', '/index.html']],
    'earth-root-hostless': [['bad', '', '/']], 'earth-index-hostless': [['bad', '', '/index.html']],
    'earth-mixed-root-good-index-hostless': [['good', '', '/'], ['bad', '', '/index.html']], 'earth-mixed-index-good-root-broken': [['good', '', '/index.html'], ['broken', '', '/']],
    'earth-quick-close-slowhost': [['good', '', '/'], ['slow', 'close', '/index.html']], 'earth-wrong-host': [['wronghost', '', '/']],
    'earth-and-moon-good': [['good', '', '/'], ['good']], 'moon-only': [['good']], 'earth-released-plain-both': [['plain', '', '/'], ['plain', '', '/index.html']],
    'earth-released-host-on-root': [['plain', '', '/index.html'], ['good', '', '/']], 'force-suite-fulfil': [['x', '', '/index.html']], 'suite-fulfil-unforced': [['x', '', '/index.html']] }[S];
  for (const [q, how, path0] of plan) await open(q, how, path0); await br.close(); console.log('scenario ' + S + ' finished'); })().catch(e => { console.log('scenario error ' + e); process.exit(1); });
