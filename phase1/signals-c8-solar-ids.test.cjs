/* Signals page: whole-page ID uniqueness and C8 (§4 whole day) × section 10 (solar) interaction — GPT C8 preview review R1, 10 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-c8-solar-ids.test.cjs [base-url]   (static server on the repo, default 127.0.0.1:8899)
 * Independent of C8's element names: C8 is opened through the §4 view switch (#sd-v1/#sd-v2) and read through window.__sgSoundscapeState;
 * solar through its released button #sx-open and window.__sgSolarState. Checks: no duplicate id in the served page, nor in the live
 * document after either or both views are shown; both sections open in both orders; switching C8 away and back, and a failed C8 load
 * then Try again, leave solar's view, status and data untouched, and solar's actions leave C8's untouched. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const BASE = process.argv[2] || 'http://127.0.0.1:8899', ROOT = path.join(__dirname, '..');
let pass = 0, fail = 0; const ok = (n, c, i) => { if (c) pass++; else { fail++; console.log('FAIL', n, i !== undefined ? JSON.stringify(i).slice(0, 300) : ''); } };

const html = fs.readFileSync(path.join(ROOT, 'signals.html'), 'utf8');
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]), dup = [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))];
ok('0a no duplicate id in the served signals.html (' + ids.length + ' ids)', dup.length === 0, dup);

const dupLive = p => p.evaluate(() => { const a = [...document.querySelectorAll('[id]')].map(e => e.id); return [...new Set(a.filter((x, i) => a.indexOf(x) !== i))]; });
const snap = p => p.evaluate(() => {
  const sol = document.getElementById('solar'), snd = document.getElementById('sound'), q = (root, sel) => root ? root.querySelectorAll(sel).length : -1;
  const solView = sol && [...sol.querySelectorAll('.sg-view')].find(v => !v.hidden), sndDay = snd && [...snd.querySelectorAll('.sg-view')].filter(v => !v.hidden);
  const S = window.__sgSolarState, C = window.__sgSoundscapeState;
  return { solState: S ? S.state : 'none', c8State: C ? C.state : 'none', c8Kind: C ? C.kind : '',
    solStatus: (sol && sol.querySelector('.sg-status') || {}).textContent || '', solViewKids: solView ? solView.querySelectorAll('*').length : 0,
    solHtml: solView ? solView.innerHTML.length : 0, solInSol: q(sol, 'svg, canvas, table'),
    c8Canvas: snd ? [...snd.querySelectorAll('canvas')].filter(c => c.closest('#sd-day')).length : 0,
    c8Status: ((document.getElementById('sd-day') || {}).querySelector ? document.getElementById('sd-day').querySelector('.sg-status').textContent : ''),
    c8InSolar: sol ? sol.querySelectorAll('[id^="sd"], [id*="soundscape"]').length : -1 };
});
async function page(opts = {}) {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 900 } }), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.route(/fonts\.googleapis|fonts\.gstatic|workers\.dev|storage\.googleapis/, r => r.abort());
  let n = 0; if (opts.c8Fail) await p.route(/assets\/signals\/soundscape\/.*\.bin/, r => (++n === 1 ? r.fulfill({ status: 503, body: 'x' }) : r.continue()));
  await p.goto(BASE + '/signals.html?design=full#sound'); await p.waitForTimeout(300); return { b, p, errs };
}
const openC8 = async p => { await p.click('#sd-v2'); await p.waitForFunction(() => window.__sgSoundscapeState && ['ready', 'failed'].includes(window.__sgSoundscapeState.state), null, { timeout: 30000 }).catch(() => {}); await p.waitForTimeout(300); };
const openSolar = async p => { await p.click('#sx-open'); await p.waitForFunction(() => window.__sgSolarState && ['ready', 'failed'].includes(window.__sgSolarState.state), null, { timeout: 30000 }).catch(() => {}); await p.waitForTimeout(300); };
const both = (s, tag) => {
  ok(tag + ': solar ready with its own view drawn', s.solState === 'ready' && s.solViewKids > 5 && s.solInSol > 0, s);
  ok(tag + ': C8 ready with its own canvas', s.c8State === 'ready' && s.c8Canvas === 1, s);
  ok(tag + ': statuses are separate and their own', /^Loaded: NOAA/.test(s.c8Status) && s.solStatus !== s.c8Status && !/day view|whole day/i.test(s.solStatus), [s.solStatus.slice(0, 80), s.c8Status.slice(0, 80)]);
  ok(tag + ': nothing of C8 inside the solar section', s.c8InSolar === 0, s.c8InSolar);
};
const blk = async (n, f) => { try { await f(); } catch (e) { ok(n + ' completed', false, String(e.message).slice(0, 200)); } };

(async () => {
  await blk('A', async () => { const { b, p, errs } = await page(); try {
    await openC8(p); ok('A0 C8 alone: no duplicate id in the live document', (await dupLive(p)).length === 0, await dupLive(p));
    await openSolar(p); both(await snap(p), 'A C8 then solar'); ok('A5 both shown: no duplicate id in the live document', (await dupLive(p)).length === 0, await dupLive(p));
    const s0 = await snap(p); await p.click('#sd-v1'); await p.waitForTimeout(300); const s1 = await snap(p);
    ok('A6 switching C8 away releases C8 only; solar view, status and data unchanged', s1.c8State === 'idle' && s1.solState === 'ready' && s1.solHtml === s0.solHtml && s1.solStatus === s0.solStatus, s1);
    await openC8(p); const s2 = await snap(p); both(s2, 'A7 C8 reopened'); ok('A8 solar unchanged by C8 reopening', s2.solHtml === s0.solHtml && s2.solStatus === s0.solStatus);
    ok('A9 no uncaught page error', errs.length === 0, errs);
  } finally { await b.close(); } });
  await blk('B', async () => { const { b, p, errs } = await page(); try {
    await openSolar(p); ok('B0 solar alone: no duplicate id in the live document', (await dupLive(p)).length === 0, await dupLive(p));
    const s0 = await snap(p); await openC8(p); const s1 = await snap(p); both(s1, 'B solar then C8');
    ok('B5 solar view and status unchanged by opening C8', s1.solHtml === s0.solHtml && s1.solStatus === s0.solStatus, [s0.solStatus.slice(0, 60), s1.solStatus.slice(0, 60)]);
    ok('B6 both shown: no duplicate id in the live document', (await dupLive(p)).length === 0, await dupLive(p));
    ok('B7 no uncaught page error', errs.length === 0, errs);
  } finally { await b.close(); } });
  await blk('C', async () => { const { b, p, errs } = await page({ c8Fail: true }); try {
    await openSolar(p); const s0 = await snap(p); await openC8(p); const s1 = await snap(p);
    ok('C1 C8 network failure leaves solar untouched', s1.c8State === 'failed' && s1.c8Kind === 'network' && s1.solHtml === s0.solHtml && s1.solStatus === s0.solStatus, s1);
    await p.locator('#sd-day button', { hasText: 'Try again' }).click(); await p.waitForFunction(() => window.__sgSoundscapeState.state === 'ready', null, { timeout: 30000 }).catch(() => {}); await p.waitForTimeout(300);
    const s2 = await snap(p); both(s2, 'C2 C8 Try again'); ok('C3 solar unchanged by the C8 retry', s2.solHtml === s0.solHtml && s2.solStatus === s0.solStatus);
    ok('C4 no duplicate id; no uncaught page error', (await dupLive(p)).length === 0 && errs.length === 0, [await dupLive(p), errs]);
  } finally { await b.close(); } });
  console.log(`signals-c8-solar-ids: ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
