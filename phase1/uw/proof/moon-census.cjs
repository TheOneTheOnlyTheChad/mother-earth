// Unified Workspace Stage 2.b — Moon preservation census (before any Moon coding). Real moon.html and its released modules,
// globe.gl 2.45.0 from the local package, the hub catalogue answered from the committed R1 fixture (as the Moon suites do),
// fonts blocked. Walks the page through its states by operating it, and records at each state:
//   controls: id, role, accessible name, enabled, pressed/checked, href, visible
//   text: every visible sentence inside the page's main content, deduplicated on the whole normalised sentence
// Output feeds PRESERVATION-CONTRACT-MOON.md. Run: node moon-census.cjs OUT.json [base]   (default base http://127.0.0.1:8899)
'use strict';
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..'), BASE = process.argv[3] || 'http://127.0.0.1:8899', HUB = 'https://mother-earth.chadoberholzer.workers.dev';
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const R1B = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-moon-2026-06-R1.json'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  await ctx.route(/fonts\.googleapis/, r => r.abort());
  await ctx.route(HUB + '/**', r => new URL(r.request().url()).pathname === '/catalogue/skycraft/craft-moon-2026-06-R1' ? r.fulfill({ status: 200, contentType: 'application/json', body: R1B }) : r.fulfill({ status: 404, body: '' }));
  await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE + '/moon.html?t=2026-06-10T12:00:00Z');
  const wait = async (fn, ms = 20000, arg) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await p.evaluate(fn, arg)) return true; } catch (e) {} await sleep(200); } console.log('wait timed out'); return false; };
  await wait(() => !!document.querySelector('#mg-globe canvas') && !/loading/.test(document.getElementById('mg-state').textContent));
  await sleep(1500);
  const snap = () => p.evaluate(() => { const main = document.getElementById('craft-main'), norm = s => (s || '').replace(/\s+/g, ' ').trim();
    const vis = e => e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && e.getBoundingClientRect().width > 0;
    const name = e => norm(e.getAttribute('aria-label') || (e.labels && e.labels[0] && e.labels[0].textContent) || e.textContent || e.value);
    const ctl = [...main.querySelectorAll('button,a[href],input,select,textarea,summary,[role=slider],[role=button],[tabindex]:not([tabindex="-1"])')].map(e => ({
      id: e.id || '', anc: e.id ? '' : ((e.parentElement && e.parentElement.closest('[id]')) || {}).id || '', tag: e.tagName.toLowerCase(), type: e.type || '', role: e.getAttribute('role') || '', name: name(e).slice(0, 140), href: e.getAttribute('href'), value: e.type === 'range' ? e.value : undefined,
      disabled: !!e.disabled, pressed: e.getAttribute('aria-pressed'), checked: e.type === 'radio' || e.type === 'checkbox' ? e.checked : undefined, visible: vis(e) }));
    const out = []; const walk = n => { for (const c of n.childNodes) { if (c.nodeType === 3) { const t = norm(c.nodeValue); if (t && c.parentElement && vis(c.parentElement)) out.push(t); } else if (c.nodeType === 1 && !/^(SCRIPT|STYLE|SVG)$/i.test(c.tagName)) walk(c); } };
    const blocks = [...main.querySelectorAll('p,li,figcaption,legend,h2,h3,h4,dt,dd,th,td,label,summary,.mgh,.mgl-bar,.cunavail,.cstate')].filter(e => vis(e) && ![...e.children].some(c => /^(P|LI|FIGCAPTION|DIV|TABLE|UL|OL|DL)$/.test(c.tagName)));
    const text = blocks.map(e => ({ text: norm(e.innerText), tag: e.tagName.toLowerCase(), id: e.id || (e.closest('[id]') || {}).id || '' })).filter(x => x.text);
    return { ctl, text }; });
  const states = []; const rec = async label => { states.push({ label, ...(await snap()) }); };
  const click = async id => { await p.evaluate(i => { const e = document.getElementById(i); e.scrollIntoView({ block: 'center' }); e.click(); }, id); await sleep(1800); };
  await rec('S0 opened (?t=2026-06-10T12:00:00Z)');
  await click('mg-lit'); await rec('S1 Lit as now on');
  await click('mg-earth'); await rec('S2 As seen from Earth now on');
  await click('mg-earth'); await click('mg-height'); await wait(() => document.getElementById('mg-height').getAttribute('aria-pressed') === 'true' && document.getElementById('mg-height').getAttribute('aria-busy') !== 'true', 60000); await sleep(1500); await rec('S3 height map (lighting locked)');
  await click('mg-height-centre'); await rec('S3b height read at centre');
  await click('mg-temp'); await wait(() => document.getElementById('mg-temp').getAttribute('aria-busy') !== 'true' && document.getElementById('mg-height').getAttribute('aria-pressed') === 'false', 60000); await sleep(1500); await rec('S4 temperature map (noon)');
  await p.evaluate(() => { const r = document.querySelector('input[name="mg-temp-mode"][value="midnight"]'); r.click(); }); await sleep(500); await wait(() => document.getElementById('mg-temp').getAttribute('aria-busy') !== 'true' && document.getElementById('mg-temp-mode').getAttribute('aria-busy') !== 'true', 60000); await sleep(800); await rec('S4b temperature midnight');
  for (const k of ['lend', 'lamp', 'minirf']) { await click('mg-' + k); await wait(k => document.getElementById('mg-' + k).getAttribute('aria-pressed') === 'true' && document.getElementById('mg-' + k).getAttribute('aria-busy') !== 'true', 60000, k); await sleep(1200);
    await rec(`S5${k} ${k} map`); await click(`mg-${k}-pole`); await click(`mg-${k}-centre`); await rec(`S5${k}r ${k} pole + read`); }
  await click('mg-minirf'); await sleep(800); await rec('S6 measured map off (lighting restored)');
  await click('mg-lroc'); await wait(() => !document.getElementById('mg-lroc-panel').hidden, 20000); await sleep(1500); await rec('S7 Apollo 11 site (area)');
  await p.evaluate(() => { const r = [...document.querySelectorAll('#mg-lroc-panel input[type=radio]')][1]; r.click(); }); await sleep(2500); await rec('S7b Apollo 11 site (site view)');
  await click('mg-lroc-ptr'); await rec('S7c descent-stage pointer');
  await click('mg-lroc'); await click('mg-pts'); await wait(() => !document.getElementById('mg-pts-prev').hidden, 20000); await sleep(1200); await rec('S8 laser pass');
  await click('mg-pts-next'); await click('mg-pts-ret'); await click('mg-pts-centre'); await rec('S8b laser next frame, return, read');
  await click('mg-pts'); await click('mg-lro'); await rec('S9 LRO dated path');
  await click('cr-toggle'); await wait(() => !document.getElementById('cr-panel').hidden, 20000); await sleep(1200); await rec('S10 CRaTER');
  await click('craft-next'); await rec('S11 next trajectory sample');
  // union
  const C = new Map(), T = new Map();
  for (const s of states) { for (const c of s.ctl) { const k = c.id ? '#' + c.id : `${c.tag}${c.type ? '[' + c.type + ']' : ''} “${c.name}” in #${c.anc}`; /* rev 1.1: non-id keys carry their nearest id ancestor (unique) */ const e = C.get(k) || { key: k, ...c, seen: [], visibleIn: [], states: {} };
      e.seen.push(s.label.split(' ')[0]); if (c.visible) e.visibleIn.push(s.label.split(' ')[0]); e.states[s.label.split(' ')[0]] = { disabled: c.disabled, pressed: c.pressed, checked: c.checked, visible: c.visible }; C.set(k, e); }
    for (const t of s.text) { const k = t.text; const e = T.get(k) || { ...t, visibleIn: [] }; e.visibleIn.push(s.label.split(' ')[0]); T.set(k, e); } }
  const out = { when: new Date().toISOString(), base: BASE, url: '/moon.html?t=2026-06-10T12:00:00Z', states: states.map(s => s.label), errors: errs, controls: [...C.values()], text: [...T.values()] };
  fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
  console.log(`states ${states.length}; controls ${out.controls.length}; text blocks ${out.text.length}; errors ${errs.length}`, errs.slice(0, 3)); await b.close(); })();
