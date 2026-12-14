// Unified Workspace — Stage 2.a preservation check, upgraded (GPT recheck §3): on the functional proof page, controls are
// found by their actual role and accessible name (unique), their state is asserted (enabled, pressed, checked, value, href),
// they are operated and the result is asserted, and K caveats are asserted VISIBLE (not merely present in the DOM).
// Alternate states (whole-day §4 view, thermal Landsat view) are entered by operating the page, not by reading hidden text.
//   BASE=... FAULT=none|hidden-caveat|disabled-control|wrong-action node preserve2a.cjs OUT.json
'use strict';
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:8899', FAULT = process.env.FAULT || 'none';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } }); await p.route(/^https?:\/\/(?!127\.0\.0\.1|unpkg\.com|fonts\.)/, r => r.abort());
  const rows = []; const row = (id, what, ok, detail) => rows.push({ id, what, ok: !!ok, detail });
  const wait = async (fn, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await p.evaluate(fn)) return true; } catch (e) {} await sleep(150); } return false; };
  // role/name lookup through the accessibility tree (Playwright getByRole): exactly one match required
  const one = async (role, name, exact = true, scope) => { const l = (scope ? p.locator(scope) : p).getByRole(role, { name, exact }); const n = await l.count(); return { l, n }; };
  const ctl = async (id, role, name, expect, opts = {}) => { const { l, n } = await one(role, name, opts.exact !== false, opts.scope);
    if (n !== 1) { row(id, `${role} “${name}” unique`, false, { count: n }); return null; }
    const st = await l.evaluate(e => ({ disabled: !!e.disabled || e.getAttribute('aria-disabled') === 'true', pressed: e.getAttribute('aria-pressed'), checked: 'checked' in e ? e.checked : null,
      value: 'value' in e ? e.value : null, href: e.getAttribute('href'), visible: e.checkVisibility ? e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) : true }));
    const bad = Object.entries(expect).filter(([k, v]) => (k === 'hrefHas' ? !(st.href || '').includes(v) : st[k] !== v));
    row(id, `${role} “${name}” state ${JSON.stringify(expect)}`, bad.length === 0 && st.visible, st); return l; };
  const visibleText = async (id, text) => { const r = await p.evaluate(t => { const all = [...document.querySelectorAll('#sg-main *')].filter(e => e.textContent.replace(/\s+/g, ' ').includes(t));
      const el = all.find(e => ![...e.children].some(c => c.textContent.replace(/\s+/g, ' ').includes(t))) || null; if (!el) return { found: false };
      const r = el.getBoundingClientRect(); return { found: true, tag: el.tagName, visible: el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && r.width > 0 && r.height > 0 }; }, text);
    row(id, `K caveat visible: “${text.slice(0, 70)}”`, r.found && r.visible, r); };
  const go = async k => { await p.evaluate(k => document.querySelector(`.uw-subj a[href="#${k}"]`).click(), k); await sleep(300); };
  await p.goto(BASE + '/signals.html?uw=proof#sound'); await sleep(600);

  // ---------- §4 underwater sound
  await p.click('#sd-open'); await wait(() => __sgSoundState.state === 'ready');
  if (FAULT === 'hidden-caveat') await p.evaluate(() => { document.getElementById('sd-status').style.display = 'none'; });
  if (FAULT === 'disabled-control') await p.evaluate(() => { document.getElementById('sd-play').disabled = true; });
  if (FAULT === 'wrong-action') await p.evaluate(() => { const a = document.getElementById('sd-play'); a.replaceWith(a.cloneNode(true)); });
  await visibleText('ST-158', 'Nothing plays until you press Play.');
  await visibleText('ST-sd-vol', 'Volume only turns it down; it is not the underwater sound pressure.');
  await ctl('PC-S29', 'button', 'The recording (1 minute)', { disabled: false, pressed: 'true' });
  await ctl('PC-S30', 'button', 'The whole day (NOAA levels)', { disabled: false, pressed: 'false' });
  const play = await ctl('PC-S27', 'button', 'Play', { disabled: false }); const stop = await ctl('PC-S28', 'button', 'Stop', { disabled: false });
  await ctl('PC-S31', 'slider', 'Volume', { disabled: false, value: '1' });
  if (play) { await play.click().catch(() => {}); await sleep(700); row('PC-S27/act', 'Play starts the recording', await p.evaluate(() => __sgSoundState.playing), null); }
  if (stop) { await stop.click(); await sleep(200); row('PC-S28/act', 'Stop pauses and rewinds to 0', await p.evaluate(() => !__sgSoundState.playing && __sgSoundState.position === 0), null); }
  const cv = await ctl('PC-S32', 'application', 'Spectrogram: arrow keys move the selected cell', {}, { exact: false });
  if (cv) { const r0 = await p.textContent('#sd-read'); await cv.focus(); await p.keyboard.press('ArrowRight'); const r1 = await p.textContent('#sd-read'); row('PC-S32/act', 'ArrowRight moves the selected cell (readout changes)', r0 !== r1, { r0: r0.slice(0, 40), r1: r1.slice(0, 40) }); }
  // alternate state: the whole day
  await (await one('button', 'The whole day (NOAA levels)')).l.click(); await wait(() => window.__sgSoundscapeState && __sgSoundscapeState.state === 'ready');
  await ctl('PC-S30/after', 'button', 'The whole day (NOAA levels)', { pressed: 'true' });
  await visibleText('ST-192', 'NOAA’s published levels for every minute of the day: processed, not the recording, not live.');
  await visibleText('ST-235', 'Absolute calibration is NOAA’s, not checked by us.');
  await (await one('button', 'The recording (1 minute)')).l.click(); await sleep(200);

  // ---------- §1 Landsat + C7
  await go('em'); await p.click('#em-open'); await wait(() => __sgLandsatState.state === 'ready');
  await visibleText('ST-em-status', 'Loaded: one Landsat 9 overpass of Cape Town, 25 November 2025, in four views, with values at eight places.');
  for (const [n, pr] of [['Natural colour', 'true'], ['Near infrared', 'false'], ['Shortwave infrared', 'false'], ['Thermal: surface temperature', 'false']]) await ctl('PC-S-em-' + n, 'button', n, { disabled: false, pressed: pr });
  const pl = await ctl('PC-S-em-place', 'button', 'Table Mountain plateau', { disabled: false });
  if (pl) { await pl.click(); await sleep(200); row('PC-S-em-place/act', 'a place button marks that place', /Marked: Table Mountain plateau/.test(await p.textContent('#em-selt')), await p.textContent('#em-selt')); }
  const ov = p.locator('#em-ovt'); row('PC-S-em-ovt', 'overlay checkbox on by default, toggles off', (await ov.isChecked()) && (await ov.uncheck().then(() => ov.isChecked()).then(x => !x)), null); await ov.check();
  await p.click('#s2-open'); await wait(() => __sgS2pairState.state === 'ready');
  const bt = await ctl('PC-S-s2-bt', 'button', 'Show product boundary', { disabled: false, pressed: 'false' });
  if (bt) { await bt.click(); await sleep(150); row('PC-S-s2-bt/act', 'boundary button toggles pressed', (await bt.getAttribute('aria-pressed')) === 'true', null); }
  await ctl('PC-S-s2-link', 'link', 'Sources & Details', { hrefHas: 'sources.html#signals-em-s2' }, { scope: '#s2-view' });
  await (await one('button', 'Thermal: surface temperature')).l.click(); await sleep(600);
  await visibleText('ST-082', 'Sentinel-2 has no thermal band; showing natural colour.');
  await (await one('button', 'Natural colour')).l.click(); await sleep(300);

  // ---------- §3 swell + C4
  await go('swell'); await p.click('#sw-open'); await wait(() => __signals.state === 'ready');
  const sl = await ctl('PC-S-sw-slider', 'slider', 'Time of the selected record', { disabled: false });
  if (sl) { const s0 = await p.evaluate(() => __signals.sel); await sl.focus(); await p.keyboard.press('ArrowRight'); row('PC-S-sw-slider/act', 'ArrowRight selects the next half-hour', (await p.evaluate(() => __signals.sel)) === s0 + 1, s0); }
  await p.click('#swd-open'); await wait(() => __sgSwellDirState.state === 'ready');
  const pr = p.locator('#swd-prin'); row('PC-S-swd-prin', 'principal-direction overlay off by default; checking redraws', !(await pr.isChecked()) && await pr.check().then(async () => { await sleep(200); return pr.isChecked(); }), null);
  // disclosure kept as designed: the table sits in a closed <details>; it is asserted closed, then opened by its summary
  const det = await p.evaluate(() => { const d = document.getElementById('swd-tw').closest('details'); return d ? { open: d.open, summary: d.querySelector('summary').textContent.trim() } : null; });
  row('PC-S-swd-tw/disclosure', 'directions table is behind a closed disclosure by default', det && det.open === false, det);
  if (det) { await p.locator('#swd-view summary', { hasText: det.summary }).first().click(); await sleep(150); }
  await ctl('PC-S-swd-tw', 'region', 'Directional values table (scrolls sideways)', {});
  await visibleText('ST-swd-status', 'Wave directions loaded for the selected half-hour; they follow your selection above.');

  // ---------- §12B GW (proof surface; rows curated here)
  await go('gw'); await p.click('#gw-open'); await wait(() => __sgGwState.state === 'ready');
  await ctl('PC-S-gw-play', 'button', 'Play', { disabled: false }); await visibleText('ST-gw-status', 'Historical data, not live.');

  const res = { fault: FAULT, when: new Date().toISOString(), rows, failed: rows.filter(r => !r.ok).map(r => r.id), result: rows.every(r => r.ok) ? 'PASS' : 'FAIL' };
  fs.writeFileSync(process.argv[2], JSON.stringify(res, null, 1)); console.log(FAULT, res.result, rows.length, 'rows; failed:', res.failed.join(', ')); await b.close(); process.exit(res.result === 'PASS' ? 0 : 1); })();
