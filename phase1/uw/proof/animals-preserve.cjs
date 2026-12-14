// Unified Workspace Stage 2.c — Animals preservation check against the contract curated from the released page
// (PRESERVATION-CONTRACT-ANIMALS.json). Walks the same states as the census by operating the page, in released or proof mode at a
// given width, and requires at every state:
//   controls: every contract control present (by id, else role/name inside its id ancestor), with the census's disabled / checked /
//             pressed state, visible where the census saw it visible and NOT visible where the census saw it hidden;
//   statements: every contract statement visible in the states the census saw it in (exact, or by its recorded regex);
//   journey state: the module's own state (choice, status, playing) equal to the census's at each state;
//   behaviour: AN-B1 None on entry, B2 exclusivity, B3 switch-off, B6 route focus (focus on the switch, nothing on), B8 corridor
//             independence (through the states); proof only: N1–N3 the explicit None (pressed exactly when nothing is on; pressing it
//             while a journey is on switches that journey off by its own path; pressing it with nothing on changes nothing), B12 the
//             section bar (no hash, no history entry, focus on the section heading); a liveness row at every state.
//   MODE=released|proof W=1280|1000|390 FAULT=none|hidden-caveat|disabled-control|none-dead|none-switches-on|hash-bar|observer-loop
//   node animals-preserve.cjs OUT.json    (BASE default http://127.0.0.1:8897)
'use strict';
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..'), BASE = process.env.BASE || 'http://127.0.0.1:8897';
const MODE = process.env.MODE || 'proof', W = +(process.env.W || 1280), FAULT = process.env.FAULT || 'none';
const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/concepts/unified-workspace/PRESERVATION-CONTRACT-ANIMALS.json'), 'utf8'));
// state expectations come from the released-page census taken at the SAME width (1280 px is the contract's census; 1000 and 390 px
// censuses were taken the same way, on the same released files, so a control the released page shows only on phones is judged as such)
const CEN_DIR = path.join(ROOT, 'reviews/evidence/2026-12-14-unified-workspace-stage2c-animals'), CEN_W = fs.existsSync(path.join(CEN_DIR, `animals-census-released-${W}.json`)) ? `animals-census-released-${W}.json` : 'animals-census-released.json';
const CEN = JSON.parse(fs.readFileSync(path.join(CEN_DIR, CEN_W), 'utf8'));
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const Z = 'zebra-botswana-Z3866', SH = 'white-shark-sa-118845', FK = 'false-killer-whale-hawaii-98364', AL = 'waved-albatross-galapagos-3275-30662';
const Q = MODE === 'proof' ? '?uw=proof' : '';
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: W, height: 900 }, reducedMotion: 'reduce' });
  await ctx.route(/fonts\.googleapis/, r => r.abort());
  await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
  const hostEdit = (from, to) => ctx.route('**/uw-animals.js*', async r => { const res = await r.fetch(); const s = await res.text(); if (!s.includes(from)) throw new Error('fault pattern missing'); await r.fulfill({ response: res, body: s.replace(from, to) }); });
  const unpin = () => ctx.route('**/animals.html*', async r => { const res = await r.fetch(); const s = (await res.text()).replace(/(uw-animals\.js\?v=\d+)';s\.integrity='[^']*'/, "$1'"); await r.fulfill({ response: res, body: s }); });
  if (FAULT === 'hash-bar') { await hostEdit("b.addEventListener('click', () => { const h = $(head) || $(id);", "b.addEventListener('click', () => { location.hash = id; const h = $(head) || $(id);"); await unpin(); }
  if (FAULT === 'none-dead') { await hostEdit("none.addEventListener('click', () => { const a = active(); if (a) a.click(); paint(); });", "none.addEventListener('click', () => { paint(); });"); await unpin(); }
  if (FAULT === 'none-switches-on') { await hostEdit("none.addEventListener('click', () => { const a = active(); if (a) a.click(); paint(); });", "none.addEventListener('click', () => { const a = active(); if (a) a.click(); else switches[0].click(); paint(); });"); await unpin(); }
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  const rows = []; const row = (id, what, ok, detail) => rows.push({ id, what, ok: !!ok, detail });
  const wait = async (fn, ms = 45000, arg) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await p.evaluate(fn, arg)) return true; } catch (e) {} await sleep(200); } return false; };
  await p.goto(BASE + '/animals.html' + Q);
  await wait(() => window.ME && ME.journey && !ME.journey.state().listBusy && document.getElementById('cor-state').textContent !== 'checking' && document.getElementById('an-census').getAttribute('aria-busy') !== 'true');
  if (MODE === 'proof') { const ok = await wait(() => !!window.__uwAnimals, 15000); row('host', 'proof host present', ok); if (!ok) { fin(); return; } }
  await sleep(1500);
  if (FAULT === 'hidden-caveat') await p.addStyleTag({ content: '#ev-white-shark-sa-118845{visibility:hidden!important}' });
  if (FAULT === 'disabled-control') await p.evaluate(() => { document.getElementById('cor-tgl').disabled = true; });
  if (FAULT === 'observer-loop') await p.evaluate(() => { const t = document.getElementById('an-group-h'); new MutationObserver(() => queueMicrotask(() => t.setAttribute('data-x', '1'))).observe(t, { attributes: true }); setTimeout(() => t.setAttribute('data-x', '1'), 3000); });
  const h0 = await p.evaluate(() => history.length);
  const snap = () => p.evaluate(() => { const main = document.querySelector('main'), norm = s => (s || '').replace(/\s+/g, ' ').trim();
    const vis = e => e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && e.getBoundingClientRect().width > 0;
    const name = e => norm(e.getAttribute('aria-label') || (e.labels && e.labels[0] && e.labels[0].textContent) || e.textContent || e.value);
    const ctl = [...main.querySelectorAll('button,a[href],input,select,textarea,summary,[role=switch],[role=slider],[role=button],[tabindex]:not([tabindex="-1"])')].map(e => ({ id: e.id || '',
      anc: e.id ? '' : ((e.parentElement && e.parentElement.closest('[id],[data-journey]')) || {}).id || ((e.closest('[data-journey]') || {}).dataset || {}).journey || '', tag: e.tagName.toLowerCase(), role: e.getAttribute('role') || '', name: name(e).slice(0, 140),
      disabled: !!e.disabled || e.getAttribute('aria-disabled') === 'true', checked: e.getAttribute('aria-checked'), pressed: e.getAttribute('aria-pressed'), visible: vis(e) }));
    const blocks = [...main.querySelectorAll('p,li,figcaption,legend,h2,h3,h4,h5,dt,dd,th,td,label,summary,caption,.cav,.obs,.state,.ev,.rp-now,.rp-note,.an-status,.an-backdrop,.cor-legend,.cor-pic,.cen-state')]
      .filter(e => vis(e) && ![...e.children].some(c => /^(P|LI|FIGCAPTION|DIV|TABLE|UL|OL|DL)$/.test(c.tagName)));
    const byId = {}; for (const e of blocks) { const id = e.id || (e.closest('[id]') || {}).id || ''; (byId[id] = byId[id] || []).push(norm(e.innerText)); }
    return { ctl, text: blocks.map(e => norm(e.innerText)).join('\n'), byId, j: (({ choice, status, playing }) => ({ choice, status, playing }))(ME.journey.state()) }; });
  const JAT = Object.fromEntries(CEN.journeyAt);
  const check = async st => { const s = await snap();
    for (const c of C.controls) { const rec = CEN.controls.find(x => x.key === c.key); const want = rec && rec.states[st]; if (!want) continue;
      const got = c.key.startsWith('#') ? s.ctl.find(x => '#' + x.id === c.key) : s.ctl.find(x => !x.id && x.name === c.name && (x.role || x.tag) === c.role && x.anc === c.anc);
      if (!got) { row(`${c.id}@${st}`, `${c.key} present`, false, 'missing'); continue; }
      const bad = []; for (const k of ['disabled', 'checked', 'pressed']) if (want[k] !== undefined && want[k] !== null && got[k] !== want[k]) bad.push(`${k} ${got[k]}≠${want[k]}`);
      if (want.visible && !got.visible) bad.push('not visible'); if (!want.visible && got.visible) bad.push('visible where the released page hides it');
      if (bad.length) row(`${c.id}@${st}`, `${c.key} state`, false, bad); }
    for (const t of C.statements) { if (t.kind !== 'statement' || !t.visibleIn.includes(st)) continue;
      const here = (s.byId[t.where] || []).join('\n');   // rev 1.1: required on its own element (nearest id), not anywhere on the page
      const ok = t.dynamic ? new RegExp(t.match.replace(/^regex \//, '').replace(/\/$/, ''), 'm').test(here) : here.includes(t.text);
      if (!ok) row(`${t.id}@${st}`, `${t.K ? 'K ' : ''}${t.credit ? 'C ' : ''}visible: ${t.text.slice(0, 70)}`, false, 'not visible'); }
    const wj = JAT[st]; if (wj && (wj.choice !== s.j.choice || wj.status !== s.j.status || wj.playing !== s.j.playing)) row(`journey@${st}`, 'journey state as on the released page', false, { want: wj, got: s.j }); };
  const done = async label => { const st = label.split(' ')[0];
    const alive = await Promise.race([p.evaluate(() => 1).catch(() => 0), sleep(10000).then(() => 0)]); if (!alive) { row(`alive@${st}`, 'page responsive (main thread answers within 10 s)', false, 'no answer'); fin(); return false; }
    const n0 = rows.length; await check(st); if (rows.length === n0) row(`state ${st}`, label, true); return true; };
  const press = async sel => { await p.evaluate(s => { const e = document.querySelector(s); e.scrollIntoView({ block: 'center' }); e.click(); }, sel); await sleep(600); };
  const shown = id => wait(i => { const s = ME.journey.state(); return s.choice === i && s.status === 'ready'; }, 45000, id);
  const off = () => wait(() => !ME.journey.state().choice);
  const S = CEN.states;
  const noneState = () => p.evaluate(() => { const n = document.getElementById('uwa-none'); return n ? n.getAttribute('aria-pressed') : null; });
  if (!await done(S[0])) return;
  row('AN-B1', 'None on entry: every switch off, nothing on the globe, corridor off', await p.evaluate(() => { const s = ME.journey.state(); return !s.choice && !s.drawn && Object.values(s.switches).every(x => x.checked === 'false') && document.getElementById('cor-tgl').getAttribute('aria-checked') === 'false'; }));
  if (MODE === 'proof') row('AN-N1', 'None is pressed when nothing is on (proof)', await noneState() === 'true');
  await press('#tgl-' + Z); await shown(Z); await sleep(1200); if (!await done(S[1])) return;
  if (MODE === 'proof') row('AN-N1b', 'None is not pressed while a journey is on (proof)', await noneState() === 'false');
  await press('#replay-play'); await sleep(1500); if (!await done(S[2])) return;
  await press('#replay-play'); await sleep(500); await p.focus('#replay-range'); await p.keyboard.press('ArrowRight'); await sleep(500); if (!await done(S[3])) return;
  await press('#tgl-' + SH); await shown(SH); await sleep(1200); if (!await done(S[4])) return;
  row('AN-B2', 'one journey at a time: the zebra was switched off', await p.evaluate(z => ME.journey.state().switches[z].checked === 'false', Z));
  if (MODE === 'proof') { // N2: None switches the shark off by its own path (the state S4 expects: nothing on, objects cleared)
    await p.click('#uwa-none'); await off(); await sleep(800);   // a real press (focus moves to None as for a visitor)
    const n2 = await p.evaluate(() => { const s = ME.journey.state(); return { choice: s.choice, status: s.status, objects: s.objects, scene: ME.journey.sceneCount(), focus: document.activeElement && document.activeElement.id, none: document.getElementById('uwa-none').getAttribute('aria-pressed') }; });
    row('AN-N2', 'None while a journey is on: switched off by its own path (nothing on, objects cleared), None pressed, focus kept on None (proof)', !n2.choice && n2.status === 'off' && !n2.objects && n2.scene === 0 && n2.none === 'true' && n2.focus === 'uwa-none', n2);
  } else { await press('#tgl-' + SH); await off(); await sleep(800); }
  if (!await done(S[5])) return;
  row('AN-B3', 'switch-off: nothing on, objects cleared, replay bar hidden', await p.evaluate(() => { const s = ME.journey.state(); return !s.choice && !s.objects && ME.journey.sceneCount() === 0 && document.getElementById('replay').hidden; }));
  if (MODE === 'proof') { const h1 = await p.evaluate(() => history.length); await press('#uwa-none'); await sleep(800);
    const n3 = await p.evaluate(() => ({ s: ME.journey.state(), cor: document.getElementById('cor-tgl').getAttribute('aria-checked') }));
    row('AN-N3', 'None with nothing on changes nothing: no journey switched on, corridor untouched, no history entry (proof)', !n3.s.choice && n3.s.status === 'off' && n3.cor === 'false' && (await p.evaluate(() => history.length)) === h1, { choice: n3.s.choice, status: n3.s.status, cor: n3.cor }); }
  await wait(() => document.getElementById('cor-tgl').getAttribute('aria-disabled') !== 'true', 20000);
  await press('#cor-tgl'); await wait(() => document.getElementById('cor-tgl').getAttribute('aria-checked') === 'true' && !/loading/i.test(document.getElementById('cor-state').textContent), 45000); await sleep(1500); if (!await done(S[6])) return;
  await press('#tgl-' + AL); await shown(AL); await sleep(1200); if (!await done(S[7])) return;
  row('AN-B8a', 'corridor independence: switching a journey on left the corridor on', await p.evaluate(() => document.getElementById('cor-tgl').getAttribute('aria-checked') === 'true'));
  await press('#cor-tgl'); await sleep(1200); if (!await done(S[8])) return;
  row('AN-B8b', 'corridor independence: switching the corridor off left the journey on', await p.evaluate(a => ME.journey.state().choice === a, AL));
  await press('#tgl-' + AL); await off(); await sleep(800); if (!await done(S[9])) return;
  await p.evaluate(fk => { location.hash = 'journey=' + fk; }, FK); await sleep(1200); if (!await done(S[10])) return;
  row('AN-B6', 'route #journey=<id>: focus on that switch, nothing switched on', await p.evaluate(fk => document.activeElement && document.activeElement.id === 'tgl-' + fk && !ME.journey.state().choice, FK));
  await p.evaluate(z => document.getElementById(z + '-context').scrollIntoView({ block: 'center' }), Z); await wait(z => !/checked when this part/.test(document.querySelector(`#${z}-context [data-c="state"]`).textContent), 20000, Z); await sleep(1200); if (!await done(S[11])) return;
  await p.evaluate(() => { const b = document.querySelector('#cen-grid button'); b.scrollIntoView({ block: 'center' }); b.click(); }); await sleep(800); if (!await done(S[12])) return;
  if (MODE === 'proof') { const hb = await p.evaluate(() => ({ h: history.length, hash: location.hash })); const res = [];
    for (const [t, h] of [['an-stage', 'an-group-h'], ['cor-panel', 'cor-h'], ['an-census', 'cen-h']]) { await p.evaluate(t => document.querySelector(`.uwa-bar button[data-target="${t}"]`).click(), t); await sleep(250); res.push(await p.evaluate(h => document.activeElement && document.activeElement.id === h, h)); }
    const ha = await p.evaluate(() => ({ h: history.length, hash: location.hash }));
    row('AN-B12', 'section bar: no history entry, no hash change, focus on each section heading (proof)', ha.h === hb.h && ha.hash === hb.hash && res.every(Boolean), { before: hb, after: ha, focus: res }); }
  fin();
  function fin() { const unexpected = errs.filter(e => !/Failed to load resource/.test(e)); row('errors', 'no page errors', unexpected.length === 0, unexpected.slice(0, 3));
    const failed = rows.filter(r => !r.ok).map(r => r.id); const res = { mode: MODE, width: W, fault: FAULT, result: failed.length ? 'FAIL' : 'PASS', rows: rows.length, failed, detail: rows.filter(r => !r.ok) };
    fs.writeFileSync(process.argv[2], JSON.stringify(res, null, 1)); console.log(`${MODE}@${W} ${FAULT}: ${res.result}; ${failed.length} failed: ${failed.slice(0, 12).join(', ')}`); b.close().then(() => process.exit(failed.length ? 1 : 0)); }
})();
