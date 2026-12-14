// Unified Workspace Stage 2.c — Animals preservation census (before any Animals coding). The real animals.html and its released
// modules, globe.gl 2.45.0 from the local test environment, fonts blocked; remote imagery hosts are unreachable in this sandbox and
// show their own failure text (recorded as such). Walks the page through its states by operating it as a visitor would, and records
// at each state:
//   controls: id (or role+name inside the nearest id ancestor), role, accessible name, disabled / aria-disabled, aria-checked,
//             aria-pressed, aria-busy, href, visible
//   text: every visible text block inside <main> (deduplicated on the whole normalised text)
// Output feeds PRESERVATION-CONTRACT-ANIMALS.md. Run: node animals-census.cjs OUT.json [base] [width]   (default base http://127.0.0.1:8899)
'use strict';
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.argv[3] || 'http://127.0.0.1:8899', W = +(process.argv[4] || 1280);
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const Z = 'zebra-botswana-Z3866', SH = 'white-shark-sa-118845', FK = 'false-killer-whale-hawaii-98364', AL = 'waved-albatross-galapagos-3275-30662';
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: W, height: 900 }, reducedMotion: 'reduce' });
  await ctx.route(/fonts\.googleapis/, r => r.abort());
  await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE + '/animals.html');
  const wait = async (fn, ms = 30000, arg) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await p.evaluate(fn, arg)) return true; } catch (e) {} await sleep(200); } console.log('wait timed out:', String(fn).slice(0, 90)); return false; };
  const js = () => p.evaluate(() => ME.journey.state());
  await wait(() => window.ME && ME.journey && !ME.journey.state().listBusy && document.getElementById('cor-state').textContent !== 'checking' && document.getElementById('an-census').getAttribute('aria-busy') !== 'true');
  await sleep(1500);
  const snap = () => p.evaluate(() => { const main = document.querySelector('main'), norm = s => (s || '').replace(/\s+/g, ' ').trim();
    const vis = e => e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && e.getBoundingClientRect().width > 0;
    const name = e => norm(e.getAttribute('aria-label') || (e.labels && e.labels[0] && e.labels[0].textContent) || e.textContent || e.value);
    const ctl = [...main.querySelectorAll('button,a[href],input,select,textarea,summary,[role=switch],[role=slider],[role=button],[tabindex]:not([tabindex="-1"])')].map(e => ({
      id: e.id || '', anc: e.id ? '' : ((e.parentElement && e.parentElement.closest('[id],[data-journey]')) || {}).id || ((e.closest('[data-journey]') || {}).dataset || {}).journey || '',
      tag: e.tagName.toLowerCase(), type: e.type || '', role: e.getAttribute('role') || '', name: name(e).slice(0, 140), href: e.getAttribute('href'),
      disabled: !!e.disabled || e.getAttribute('aria-disabled') === 'true', checked: e.getAttribute('aria-checked'), pressed: e.getAttribute('aria-pressed'), busy: e.getAttribute('aria-busy'), visible: vis(e) }));
    const blocks = [...main.querySelectorAll('p,li,figcaption,legend,h2,h3,h4,h5,dt,dd,th,td,label,summary,caption,.cav,.obs,.state,.ev,.rp-now,.rp-note,.an-status,.an-backdrop,.cor-legend,.cor-pic,.cen-state')]
      .filter(e => vis(e) && ![...e.children].some(c => /^(P|LI|FIGCAPTION|DIV|TABLE|UL|OL|DL)$/.test(c.tagName)));
    const text = blocks.map(e => ({ text: norm(e.innerText), tag: e.tagName.toLowerCase(), id: e.id || (e.closest('[id]') || {}).id || '' })).filter(x => x.text);
    return { ctl, text }; });
  const states = []; const rec = async label => { const s = await snap(); const j = await js(); states.push({ label, journey: { choice: j.choice, status: j.status, playing: j.playing }, ...s }); };
  const press = async sel => { await p.evaluate(s => { const e = document.querySelector(s); e.scrollIntoView({ block: 'center' }); e.click(); }, sel); await sleep(600); };
  const shown = id => wait(i => { const s = ME.journey.state(); return s.choice === i && s.status === 'ready'; }, 45000, id);
  await rec('S0 opened (nothing on)');
  await press('#tgl-' + Z); await shown(Z); await sleep(1200); await rec('S1 zebra on (replay shown)');
  await press('#replay-play'); await sleep(1500); await rec('S2 zebra replay playing');
  await press('#replay-play'); await sleep(500); await p.focus('#replay-range'); await p.keyboard.press('ArrowRight'); await sleep(500); await rec('S2b replay paused, stepped one fix');
  await press('#tgl-' + SH); await shown(SH); await sleep(1200); await rec('S3 white shark on (zebra switched off)');
  await press('#tgl-' + SH); await wait(() => !ME.journey.state().choice); await sleep(800); await rec('S4 active switch pressed again: none on');
  await wait(() => document.getElementById('cor-tgl').getAttribute('aria-disabled') !== 'true', 20000);
  await press('#cor-tgl'); await wait(() => document.getElementById('cor-tgl').getAttribute('aria-checked') === 'true' && !/loading/i.test(document.getElementById('cor-state').textContent), 45000); await sleep(1500); await rec('S5 corridor on');
  await press('#tgl-' + AL); await shown(AL); await sleep(1200); await rec('S6 albatross on with the corridor on');
  await press('#cor-tgl'); await sleep(1200); await rec('S7 corridor off (albatross stays)');
  await press('#tgl-' + AL); await wait(() => !ME.journey.state().choice); await sleep(800); await rec('S8 albatross off: none on');
  await p.evaluate(fk => { location.hash = 'journey=' + fk; }, FK); await sleep(1200); await rec('S9 route #journey=false-killer-whale (focus, nothing on)');
  await p.evaluate(z => document.getElementById(z + '-context').scrollIntoView({ block: 'center' }), Z); await wait(z => !/checked when this part/.test(document.querySelector(`#${z}-context [data-c="state"]`).textContent), 20000, Z); await sleep(1200); await rec('S10 zebra study: regional land context on screen');
  const cb = await p.evaluate(() => { const b = document.querySelector('#cen-grid button'); if (!b) return false; b.scrollIntoView({ block: 'center' }); b.click(); return true; }); await sleep(800); if (cb) await rec('S11 census: one count opened');
  // union
  const C = new Map(), T = new Map();
  for (const s of states) { const st = s.label.split(' ')[0];
    for (const c of s.ctl) { const k = c.id ? '#' + c.id : `${c.tag}${c.type ? '[' + c.type + ']' : ''} “${c.name}” in #${c.anc}`; const e = C.get(k) || { key: k, ...c, seen: [], visibleIn: [], states: {} };
      e.seen.push(st); if (c.visible) e.visibleIn.push(st); e.states[st] = { disabled: c.disabled, checked: c.checked, pressed: c.pressed, busy: c.busy, visible: c.visible }; C.set(k, e); }
    // rev 1.1: a text block is keyed by its text AND its nearest id, so the same caveat on two cards (both Argos journeys) is two rows
    for (const t of s.text) { const k = t.text + '\u0000' + t.id; const e = T.get(k) || { ...t, visibleIn: [] }; e.visibleIn.push(st); T.set(k, e); } }
  const dup = [...C.values()].filter(c => !c.id).reduce((m, c) => (m[c.key] = (m[c.key] || 0) + 1, m), {});
  const out = { when: new Date().toISOString(), base: BASE, width: W, url: '/animals.html', states: states.map(s => s.label), journeyAt: states.map(s => [s.label.split(' ')[0], s.journey]), errors: errs, controls: [...C.values()], text: [...T.values()] };
  fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
  console.log(`states ${states.length}; controls ${out.controls.length}; text blocks ${out.text.length}; errors ${errs.length}`, errs.slice(0, 3), JSON.stringify(out.journeyAt)); await b.close(); })();
