// Unified Workspace Stage 2.b — Moon preservation check against the contract curated from the released page
// (PRESERVATION-CONTRACT-MOON.json). Walks the same states as the census by operating the page, in released or proof mode at a
// given width, and requires at every state:
//   controls: every contract control present (by id, else role/name text), with the census's disabled / pressed / checked state;
//             visible where the census saw it visible — or, in the proof's phone sheet, reachable (inside the closed modal chooser with
//             the chooser button visible) — and NOT visible where the census saw it hidden;
//   statements: every contract statement visible in the states the census saw it in (exact, or on its recorded stable prefix);
//   behaviour: B1–B3 through those states, B6 (?t rewritten in place, no new history entry; "change the time" focuses the slider),
//             B7 (Back to Earth returns by history.back() from the Sky context), B8 (the proof's section bar adds no history entry).
//   MODE=released|proof W=1280|1000|390 FAULT=none|hidden-caveat|disabled-control|wrong-action|hash-bar|non-modal|observer-loop  node moon-preserve.cjs OUT.json
'use strict';
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..'), BASE = process.env.BASE || 'http://127.0.0.1:8896', HUB = 'https://mother-earth.chadoberholzer.workers.dev';
const MODE = process.env.MODE || 'proof', W = +(process.env.W || 1280), FAULT = process.env.FAULT || 'none';
const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/concepts/unified-workspace/PRESERVATION-CONTRACT-MOON.json'), 'utf8'));
const CEN = JSON.parse(fs.readFileSync(path.join(ROOT, 'reviews/evidence/2026-12-14-unified-workspace-stage2b-moon/moon-census-released.json'), 'utf8'));
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8'), R1B = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-moon-2026-06-R1.json'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const Q = (MODE === 'proof' ? '?uw=proof&' : '?') + 't=2026-06-10T12:00:00Z';
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mkctx = async () => { const ctx = await b.newContext({ viewport: { width: W, height: 900 }, reducedMotion: 'reduce' });
    await ctx.route(/fonts\.googleapis/, r => r.abort());
    await ctx.route(HUB + '/**', r => new URL(r.request().url()).pathname === '/catalogue/skycraft/craft-moon-2026-06-R1' ? r.fulfill({ status: 200, contentType: 'application/json', body: R1B }) : r.fulfill({ status: 404, body: '' }));
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    if (FAULT === 'hash-bar') await ctx.route('**/uw-moon.js*', async r => { const res = await r.fetch(); let s = await res.text();
      s = s.replace("b.addEventListener('click', () => { const h = $(head) || $(id);", "b.addEventListener('click', () => { location.hash = id; const h = $(head) || $(id);"); await r.fulfill({ response: res, body: s }); });
    if (FAULT === 'hash-bar') await ctx.route('**/moon.html*', async r => { const res = await r.fetch(); const s = (await res.text()).replace(/(uw-moon\.js\?v=\d+)';s\.integrity='[^']*'/, "$1'"); await r.fulfill({ response: res, body: s }); });
    if (FAULT === 'non-modal') await ctx.addInitScript(() => { HTMLDialogElement.prototype.showModal = function () { this.show(); }; });
    return ctx; };
  const ctx = await mkctx(); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  const rows = []; const row = (id, what, ok, detail) => rows.push({ id, what, ok: !!ok, detail });
  const wait = async (fn, ms = 60000, arg) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await p.evaluate(fn, arg)) return true; } catch (e) {} await sleep(200); } return false; };
  await p.goto(BASE + '/moon.html' + Q);
  await wait(() => !!document.querySelector('#mg-globe canvas') && !/loading/.test(document.getElementById('mg-state').textContent)); await sleep(1500);
  if (FAULT === 'hidden-caveat') await p.addStyleTag({ content: '#mg-height-read{visibility:hidden!important}' });
  if (FAULT === 'observer-loop') await p.evaluate(() => { const t = document.getElementById('mg-h'); new MutationObserver(() => queueMicrotask(() => t.setAttribute('data-x', '1'))).observe(t, { attributes: true }); setTimeout(() => t.setAttribute('data-x', '1'), 3000); });
  if (FAULT === 'disabled-control') await p.evaluate(() => { document.getElementById('mg-lit').disabled = true; });
  if (FAULT === 'wrong-action') await p.evaluate(() => { const a = document.getElementById('mg-height'); a.replaceWith(a.cloneNode(true)); });
  const h0 = await p.evaluate(() => history.length);
  // operate like a visitor: a control inside the closed phone chooser is reached through the chooser button
  const click = async id => { const inSheet = await p.evaluate(i => { const e = document.getElementById(i), d = document.getElementById('uwm-choose'); return !!(d && d.contains(e) && !d.open); }, id);
    if (inSheet) { await p.click('#uwm-pick'); await sleep(250); }
    await p.evaluate(i => { const e = document.getElementById(i); e.scrollIntoView({ block: 'center' }); e.click(); }, id); await sleep(1800); };
  const snap = () => p.evaluate(() => { const main = document.getElementById('craft-main'), norm = s => (s || '').replace(/\s+/g, ' ').trim();
    const vis = e => e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && e.getBoundingClientRect().width > 0;
    const d = document.getElementById('uwm-choose'), pick = document.getElementById('uwm-pick');
    const reach = e => vis(e) || !!(d && d.contains(e) && !d.open && pick && vis(pick) && !e.hidden && !e.closest('[hidden]'));
    const name = e => norm(e.getAttribute('aria-label') || (e.labels && e.labels[0] && e.labels[0].textContent) || e.textContent || e.value);
    const ctl = [...main.querySelectorAll('button,a[href],input,select,textarea,summary,[role=slider],[role=button],[tabindex]:not([tabindex="-1"])')].map(e => ({ id: e.id || '', anc: e.id ? '' : ((e.parentElement && e.parentElement.closest('[id]')) || {}).id || '', tag: e.tagName.toLowerCase(), type: e.type || '',
      name: name(e).slice(0, 140), disabled: !!e.disabled, pressed: e.getAttribute('aria-pressed'), checked: e.type === 'radio' || e.type === 'checkbox' ? e.checked : undefined, visible: vis(e), reachable: reach(e) }));
    const blocks = [...main.querySelectorAll('p,li,figcaption,legend,h2,h3,h4,dt,dd,th,td,label,summary,.mgh,.mgl-bar,.cunavail,.cstate')].filter(e => vis(e)).map(e => norm(e.innerText));
    return { ctl, text: blocks.join('\n') }; });
  const STATES = CEN.states.map(s => s.split(' ')[0]);
  const check = async st => { const s = await snap();
    for (const c of C.controls) { const rec = CEN.controls.find(x => x.key === c.key); const want = rec && rec.states[st]; if (!want) continue;
      const got = c.key.startsWith('#') ? s.ctl.find(x => '#' + x.id === c.key) : s.ctl.find(x => !x.id && x.name === c.name && x.tag === c.role && x.anc === c.anc);
      if (!got) { row(`${c.id}@${st}`, `${c.key} present`, false, 'missing'); continue; }
      const bad = []; for (const k of ['disabled', 'pressed', 'checked']) if (want[k] !== undefined && want[k] !== null && got[k] !== want[k]) bad.push(`${k} ${got[k]}≠${want[k]}`);
      if (want.visible && !got.reachable) bad.push('not visible or reachable'); if (!want.visible && got.visible) bad.push('visible where the released page hides it');
      if (bad.length) row(`${c.id}@${st}`, `${c.key} state`, false, bad); }
    for (const t of C.statements) { if (t.kind !== 'statement' || !t.visibleIn.includes(st)) continue;
      let ok; if (t.dynamic) { const re = new RegExp(t.match.replace(/^prefix \//, '').replace(/\/$/, ''), 'm'); ok = re.test(s.text); } else ok = s.text.includes(t.text);
      if (!ok) row(`${t.id}@${st}`, `${t.K ? 'K ' : ''}${t.credit ? 'C ' : ''}visible: ${t.text.slice(0, 70)}`, false, 'not visible'); } };
  const done = async label => { const st = label.split(' ')[0]; if (process.env.TRACE) console.error('[trace]', new Date().toISOString().slice(11, 19), label);
    // the page's main thread must answer: a script loop (e.g. an observer re-triggering itself) would otherwise hang the walk
    const alive = await Promise.race([p.evaluate(() => 1).catch(() => 0), sleep(10000).then(() => 0)]); if (!alive) { row(`alive@${st}`, 'page responsive (main thread answers within 10 s)', false, 'no answer'); fs.writeFileSync(process.argv[2], JSON.stringify({ mode: MODE, width: W, fault: FAULT, result: 'FAIL', rows: rows.length, failed: rows.filter(r => !r.ok).map(r => r.id), detail: rows.filter(r => !r.ok) }, null, 1)); console.log(`${MODE}@${W} ${FAULT}: FAIL; page unresponsive at ${st}`); process.exit(1); } const n0 = rows.length; await check(st); if (rows.length === n0) row(`state ${st}`, label, true); };
  await done(CEN.states[0]);
  await click('mg-lit'); await done(CEN.states[1]);
  await click('mg-earth'); await done(CEN.states[2]);
  await click('mg-earth'); await click('mg-height'); await wait(() => document.getElementById('mg-height').getAttribute('aria-pressed') === 'true' && document.getElementById('mg-height').getAttribute('aria-busy') !== 'true', 30000); await sleep(1500); await done(CEN.states[3]);
  await click('mg-height-centre'); await done(CEN.states[4]);
  await click('mg-temp'); await wait(() => document.getElementById('mg-temp').getAttribute('aria-busy') !== 'true' && document.getElementById('mg-height').getAttribute('aria-pressed') === 'false', 60000); await sleep(1500); await done(CEN.states[5]);
  await p.evaluate(() => document.querySelector('input[name="mg-temp-mode"][value="midnight"]').click()); await sleep(500); await wait(() => document.getElementById('mg-temp').getAttribute('aria-busy') !== 'true' && document.getElementById('mg-temp-mode').getAttribute('aria-busy') !== 'true', 60000); await sleep(800); await done(CEN.states[6]);
  let i = 7; for (const k of ['lend', 'lamp', 'minirf']) { await click('mg-' + k); await wait(k => document.getElementById('mg-' + k).getAttribute('aria-pressed') === 'true' && document.getElementById('mg-' + k).getAttribute('aria-busy') !== 'true', 60000, k); await sleep(1200);
    await done(CEN.states[i++]); await click(`mg-${k}-pole`); await click(`mg-${k}-centre`); await done(CEN.states[i++]); }
  await click('mg-minirf'); await sleep(800); await done(CEN.states[13]);
  await click('mg-lroc'); await wait(() => !document.getElementById('mg-lroc-panel').hidden, 20000); await sleep(1500); await done(CEN.states[14]);
  await p.evaluate(() => [...document.querySelectorAll('#mg-lroc-panel input[type=radio]')][1].click()); await sleep(2500); await done(CEN.states[15]);
  await click('mg-lroc-ptr'); await done(CEN.states[16]);
  await click('mg-lroc'); await click('mg-pts'); await wait(() => !document.getElementById('mg-pts-prev').hidden, 20000); await sleep(1200); await done(CEN.states[17]);
  await click('mg-pts-next'); await click('mg-pts-ret'); await click('mg-pts-centre'); await done(CEN.states[18]);
  await click('mg-pts'); await click('mg-lro'); await done(CEN.states[19]);
  await click('cr-toggle'); await wait(() => !document.getElementById('cr-panel').hidden, 20000); await sleep(1200); await done(CEN.states[20]);
  const u0 = await p.evaluate(() => location.search);
  await click('craft-next'); await done(CEN.states[21]);
  // B6: ?t rewritten in place, no new history entry; "change the time" focuses the slider
  const b6 = await p.evaluate(u0 => ({ t: new URLSearchParams(location.search).get('t'), changed: location.search !== u0, hist: history.length }), u0);
  row('MO-B6a', '?t rewritten in place (no new history entry)', b6.changed && /2026-06-10T12:01/.test(b6.t) && b6.hist === h0, b6);
  await p.evaluate(() => { const a = document.getElementById('mg-lro-time'); a.scrollIntoView({ block: 'center' }); a.click(); }); await sleep(400);
  row('MO-B6b', '“change the time” focuses the trajectory slider', await p.evaluate(() => document.activeElement && document.activeElement.id === 'craft-range'));
  // B8 (proof): the section bar adds no history entry and does not change the hash
  if (MODE === 'proof') { const hb = await p.evaluate(() => ({ h: history.length, hash: location.hash }));
    for (const t of ['craft-view', 'craft-missions', 'craft-sources', 'moon-globe']) { await p.evaluate(t => document.querySelector(`.uwm-bar button[data-target="${t}"]`).click(), t); await sleep(200); }
    const ha = await p.evaluate(() => ({ h: history.length, hash: location.hash, focus: document.activeElement && document.activeElement.id }));
    row('MO-B8', 'section bar: no history entry, no hash, focus on the section heading', ha.h === hb.h && ha.hash === hb.hash && ha.focus === 'mg-h', { before: hb, after: ha }); }
  // B7: Back to Earth from the Sky context returns by history.back() (fresh page in this context)
  const q = await ctx.newPage(); await q.goto(BASE + '/index.html'); await q.evaluate(() => sessionStorage.setItem('me.sky.out', '1'));
  await q.evaluate(u => { const a = document.createElement('a'); a.href = u; document.body.appendChild(a); a.click(); }, BASE + '/moon.html' + Q); await q.waitForURL(/moon\.html/); await sleep(1500);
  await q.click('#craft-back'); await sleep(1500);
  const nav = await q.evaluate(() => (performance.getEntriesByType('navigation')[0] || {}).type).catch(() => 'unknown');
  row('MO-B7', 'Back to Earth from the Sky context returns by history.back() (arrival is a back_forward navigation)', /\/index\.html$/.test(q.url()) && nav === 'back_forward', { url: q.url(), nav });
  const unexpected = errs.filter(e => !/Failed to load resource/.test(e));
  row('errors', 'no page errors', unexpected.length === 0, unexpected.slice(0, 3));
  const failed = rows.filter(r => !r.ok).map(r => r.id);
  const res = { mode: MODE, width: W, fault: FAULT, result: failed.length ? 'FAIL' : 'PASS', rows: rows.length, failed, detail: rows.filter(r => !r.ok) };
  fs.writeFileSync(process.argv[2], JSON.stringify(res, null, 1)); console.log(`${MODE}@${W} ${FAULT}: ${res.result}; ${failed.length} failed: ${failed.slice(0, 12).join(', ')}`); await b.close(); process.exit(failed.length ? 1 : 0); })();
