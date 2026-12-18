/* Moon viewer preview: R3 (GPT rev 2 recheck) focused round trip for the subject bar's "All on one page" link.
 * Opens the viewer with one ?t= (unsupported July time) plus an unrelated parameter, changes the time through the released
 * UI ("View a dated example", then the slider by keyboard), and checks after each change that the link's real href
 * (read directly, with no pointer or focus on the link) carries the current ?t=, the unrelated parameter and design=full,
 * with no fragment. Then it follows the link and checks the full page opens at that time, with no host.
 * Run: node phase1/moon-tiles-fullpage-link.test.cjs [base-url]   (static server on the repo, default 127.0.0.1:8899)
 * HOSTJS=<file> serves another host (e.g. the 5878ee5c head), with moon.html's fingerprint rewritten to match. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const crypto = require('crypto');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', HUB = 'https://mother-earth.chadoberholzer.workers.dev';
const ROOT = path.join(__dirname, '..');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const R1B = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-moon-2026-06-R1.json'));
const JS = fs.readFileSync(process.env.HOSTJS || path.join(ROOT, 'moon-tiles.js'), 'utf8');
const HTML = fs.readFileSync(path.join(ROOT, 'moon.html'), 'utf8').replace(/s\.integrity='sha384-[^']+'/, `s.integrity='sha384-${crypto.createHash('sha384').update(JS).digest('base64')}'`);
let pass = 0, fail = 0; const ok = (n, c, got) => { if (c) pass++; else { fail++; console.log(`FAIL  ${n}${got !== undefined ? '\n      got: ' + JSON.stringify(got).slice(0, 400) : ''}`); } };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await ctx.route(/fonts\.googleapis/, r => r.abort());
  await ctx.route(HUB + '/**', r => new URL(r.request().url()).pathname === '/catalogue/skycraft/craft-moon-2026-06-R1' ? r.fulfill({ status: 200, contentType: 'application/json', body: R1B }) : r.fulfill({ status: 404, body: '' }));
  await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
  await ctx.route(/\/moon\.html(\?|$)/, r => r.fulfill({ status: 200, contentType: 'text/html', body: HTML }));
  await ctx.route('**/moon-tiles.js*', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: JS }));
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto(BASE + '/moon.html?t=2026-07-01T00:00:00Z&keep=1');
  await p.waitForSelector('#mg-globe[data-ready="1"]', { timeout: 30000 });
  await p.waitForFunction(() => window.ME && ME.craftState && ME.craftState().status === 'ready', null, { timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(400);
  const look = () => p.evaluate(() => { const a = document.getElementById('mt-full'), u = new URL(a.href), c = new URL(location.href);
    return { t: c.searchParams.get('t'), href: a.getAttribute('href'), ht: u.searchParams.get('t'), keep: u.searchParams.get('keep'), design: u.searchParams.get('design'), hash: u.hash }; });
  const check = (s, x) => ok(`R3 ${s}: link carries the current ?t=, keep=1 and design=full, no fragment`, !!x.t && x.ht === x.t && x.keep === '1' && x.design === 'full' && x.hash === '', x);
  const x0 = await look(); check('at start', x0);
  ok('R3 start time is the July one', x0.t === '2026-07-01T00:00:00Z', x0);
  await p.click('.mt-tile[data-v="lro"]'); await p.click('#craft-example'); await p.waitForTimeout(500);
  const x1 = await look(); ok('R3 the released example changed the page time', x1.t && x1.t !== x0.t && /^2026-06-1[01]/.test(x1.t), x1); check('after the dated example', x1);
  await p.focus('#craft-range'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(500);
  const x2 = await look(); ok('R3 the slider changed the page time again', x2.t && x2.t !== x1.t, [x1.t, x2.t]); check('after the slider', x2);
  await p.click('#mt-full'); await p.waitForLoadState('load'); await p.waitForTimeout(800);
  const u = new URL(p.url());
  ok('R3 following the link opens the full page at the current time with the other parameter', u.searchParams.get('t') === x2.t && u.searchParams.get('keep') === '1' && u.searchParams.get('design') === 'full', p.url());
  ok('R3 the full page has no host', !(await p.evaluate(() => document.body.classList.contains('mt-on'))));
  const sel = await p.evaluate(() => { const s = window.ME && ME.craftState && ME.craftState(); return s ? JSON.stringify(s).slice(0, 300) : null; });
  console.log('  full page craft state: ' + sel);
  ok('R3 no page errors', !errs.length, errs);
  await b.close();
  console.log(`\n${pass} passed, ${fail} failed${process.env.HOSTJS ? ' (HOSTJS=' + process.env.HOSTJS + ')' : ''}`); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('FAIL  stopped: ' + e.message.split('\n')[0]); process.exit(1); });
