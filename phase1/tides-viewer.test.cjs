/* Tides viewer (layout host) preview: acceptance A1-A18 of docs/concepts/TIDES-LAYOUT-ASSESSMENT.md rev 2 §8.
 *   NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules node phase1/tides-viewer.test.cjs
 * The released page is built inside the test from main (REL_COMMIT, default d8f0b4d8) with git archive; the preview is this
 * checkout. Requests are answered from those two trees, globe.gl 2.45.0 from the local build, the page's fonts from local
 * @fontsource copies when present (else blank); everything else is refused and logged. Container Chromium, SwiftShader:
 * not a phone, not Safari, not a screen reader.
 * The served tides.html always carries SRI hashes of the host bytes actually served (so a rewritten host still loads),
 * except in the SRI fault scenario, which serves a wrong hash on purpose (expected: the released page, a pass).
 * BREAK=<name> serves a deliberately weakened host; each must FAIL the checks named in BREAKS below. LIST=1 prints them. */
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const REL_COMMIT = process.env.REL_COMMIT || 'd8f0b4d8bad5ee79fb97c6cd4b19e38b217c4f18';
const REL = fs.mkdtempSync(path.join(os.tmpdir(), 'tides-rel-'));
execFileSync('bash', ['-c', `git -C "${ROOT}" archive ${REL_COMMIT} | tar -x -C "${REL}"`]);
const NP = (process.env.NODE_PATH || '/home/claude/spike/node_modules').split(':');
const find = rel => NP.map(d => path.join(d, rel)).find(f => fs.existsSync(f));
const LIB = fs.readFileSync(find('globe.gl/dist/globe.gl.min.js') || '/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js');
const FONTS = {}; let FCSS = '';
for (const [fam, dir, ws] of [['Barlow Condensed', 'barlow-condensed', [500, 600, 700]], ['IBM Plex Mono', 'ibm-plex-mono', [400, 500]]]) for (const w of ws) {
  const f = `${dir}-latin-${w}-normal.woff2`, p = find(`@fontsource/${dir}/files/${f}`); if (p) { FONTS['/f/' + f] = p; FCSS += `@font-face{font-family:'${fam}';font-weight:${w};src:url(/f/${f}) format('woff2')}\n`; } }
const B = process.env.BREAK || '';
// each break: [file, from, to, ...] and the checks it must fail
const BREAKS = {
  'say-not-moved': [['tides-viewer.js', 'move(rd, say); move(ex, say);', ''], 'A1 A2'],
  'ctl-before-scene': [['tides-viewer.js', 'box.parentNode.insertBefore(say, ctl);', 'box.parentNode.insertBefore(say, ctl); box.parentNode.insertBefore(ctl, box);'], 'A1 A4'],
  'flat-ignored': [['tides-viewer.js', "dataset.three === 'none'", "dataset.three === 'never'"], 'A7'],
  'full-ignored': [['tides.html', 'if(/(^|&)design=full(&|$)/.test(location.search.slice(1)))return;', ''], 'A11'],
  'throw-no-restore': [['tides-viewer.js', "try { start(); } catch (e) { teardown('host: ' + (e && e.message || e)); }", 'try { start(); } catch (e) { }'], 'A12'],
  'label-kept': [['tides-viewer.js', "try { if (side) { if (label === null) side.removeAttribute('aria-label'); else side.setAttribute('aria-label', label); } } catch (_) {}", ''], 'A12'],
  'observer-leak': [['tides-viewer.js', 'try { if (obs) obs.disconnect(); } catch (_) {}', ''], 'A12'],
  'half-late': [['tides-viewer.js', 'move(rd, say); move(ex, say);', 'move(rd, say); setTimeout(() => move(ex, say), 2000);'], 'A18'],
  'transition-added': [['tides-viewer.css', 'body.tides.tdv-on .tdv-say .td-explain{margin:0}', 'body.tides.tdv-on .tdv-say .td-explain{margin:0}\nbody.tides.tdv-on .tdv-say{transition:opacity .3s}'], 'A9'],
  'width-kept': [['tides-viewer.css', 'body.tides.tdv-on .tdmain{max-width:1680px}', ''], 'A3'],
  'camera-grid': [['tides-viewer.css', 'body.tides.tdv-on .td-ctl .td-row.td-btns[role=group]', 'body.tides.tdv-on .td-ctl .td-btns[role=group]'], 'A7'],
  'host-fetch': [['tides-viewer.js', "D.body.classList.add('tdv-on'); T.state = 'on';", "D.body.classList.add('tdv-on'); T.state = 'on'; fetch('assets/tides/SOURCE.json');"], 'A13'],
};
if (process.env.LIST) { for (const k in BREAKS) console.log(k.padEnd(18), 'must fail', BREAKS[k][1]); process.exit(0); }
if (B && !BREAKS[B]) { console.log('unknown BREAK ' + B); process.exit(2); }
// fault injections used by A12 (not breaks: the expected outcome is a full restore)
const FAULTS = [['tides-viewer.js', 'move(rd, say); move(ex, say);', "move(rd, say); if (W.__tdvFault === 'partial') throw new Error('partial'); move(ex, say);"],
  ['tides-viewer.js', "try { D.body.classList.toggle", "try { if (W.__tdvFault === 'observer' && T.state === 'on' && $('td-box').dataset.three === 'probe') throw new Error('observer fault'); D.body.classList.toggle"]];
const sha384 = b => 'sha384-' + crypto.createHash('sha384').update(b).digest('base64');
function served(root, rel, opt) {
  let s = fs.readFileSync(path.join(root, rel));
  if (root !== ROOT) return s;
  const edits = [];
  if (B && BREAKS[B][0][0] === rel) edits.push(BREAKS[B][0]);
  if (opt.faults) for (const f of FAULTS) if (f[0] === rel) edits.push(f);
  if (edits.length) { s = s.toString('utf8'); for (const e of edits) { if (!s.includes(e[1])) { console.log(`edit no longer applies to ${rel}: ${e[1].slice(0, 60)}`); process.exit(2); } s = s.replace(e[1], e[2]); } s = Buffer.from(s); }
  if (rel === 'tides.html') {   // integrity = the host bytes actually served, unless the SRI fault scenario asks for a wrong one
    let t = s.toString('utf8');
    for (const h of ['tides-viewer.css', 'tides-viewer.js']) {
      const want = opt.sriWrong === h ? 'sha384-AAAA' + sha384(Buffer.from('x')).slice(11) : sha384(served(root, h, opt));
      t = t.replace(new RegExp("(" + h.replace('.', '\\.') + "\\?v=\\d+';[a-z]\\.integrity=')[^']+"), '$1' + want);
    }
    s = Buffer.from(t);
  }
  return s;
}
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
let pass = 0, fail = 0; const failed = [];
const ok = (id, cond, detail) => { if (cond) { pass++; console.log('PASS  ' + id); } else { fail++; failed.push(id.split(' ')[0]); console.log('FAIL  ' + id + (detail !== undefined ? '  ' + JSON.stringify(detail).slice(0, 700) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function open(browser, o = {}) {
  const ctx = await browser.newContext({ viewport: o.vp || { width: 1440, height: 900 }, reducedMotion: o.reduced ? 'reduce' : 'no-preference', hasTouch: !!o.touch });
  if (o.noWebGL) await ctx.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/i.test(t) ? null : g.call(this, t, ...a); }; });
  if (o.fault) await ctx.addInitScript(f => { window.__tdvFault = f; }, o.fault);
  await ctx.addInitScript(() => { window.__hostTimers = 0; for (const k of ['setTimeout', 'setInterval', 'requestAnimationFrame']) { const f = window[k]; window[k] = function (...a) { if (/tides-viewer\.js/.test(new Error().stack || '')) window.__hostTimers++; return f.apply(this, a); }; } });
  const page = await ctx.newPage(), log = [], errors = [];
  page.on('pageerror', e => errors.push(String(e))); page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|Failed to load resource|integrity/.test(m.text())) errors.push(m.text()); });
  const root = o.released ? REL : ROOT;
  await page.route('**/*', async r => {
    const u = new URL(r.request().url()); log.push(u.pathname + u.search);
    if (u.hostname === 'unpkg.com') { if (o.noLib) return r.abort(); return r.fulfill({ body: LIB, contentType: 'application/javascript' }); }
    if (u.hostname === 'fonts.googleapis.com') return r.fulfill({ body: FCSS, contentType: 'text/css' });
    if (u.hostname === 'tides.test') {
      if (FONTS[u.pathname]) return r.fulfill({ body: fs.readFileSync(FONTS[u.pathname]), contentType: 'font/woff2' });
      const rel = decodeURIComponent(u.pathname).replace(/^\//, '');
      if (o.blockImg && rel.includes(o.blockImg)) return r.abort();
      if (o.missing && rel === o.missing) return r.fulfill({ status: 404, body: '' });
      if (o.delay && o.delay[rel]) await sleep(o.delay[rel]);
      if (!fs.existsSync(path.join(root, rel))) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ body: served(root, rel, o), contentType: TYPES[path.extname(rel)] || 'application/octet-stream' });
    }
    return r.abort();
  });
  await page.goto('http://tides.test/tides.html' + (o.full ? '?design=full' : ''), o.noWait ? { waitUntil: 'domcontentloaded' } : {});
  await page.waitForFunction(() => window.TIDES && TIDES.state().three !== 'starting', null, { timeout: 60000 });
  if (!o.noWebGL && !o.noLib) await page.waitForFunction(() => !Object.values(TIDES.state().images).includes('loading'), null, { timeout: 60000 }).catch(() => {});
  if (!o.noWait) { await page.evaluate(() => document.fonts.ready); await page.waitForFunction(() => !document.querySelector('link[href^="tides-viewer.css"]') || (window.__tdv && __tdv.state !== 'off') || document.querySelector('link[href^="tides-viewer.css"]').sheet === null, null, { timeout: 8000 }).catch(() => {}); await sleep(1500); }
  return { ctx, page, log, errors };
}
const st = p => p.evaluate(() => TIDES.state());
const settle = async p => { for (let i = 0; i < 40; i++) { if (!(await p.evaluate(() => TIDES.state().looping))) return; await sleep(150); } };
const geom = p => p.evaluate(() => { const R = s => { const e = typeof s === 'string' ? document.querySelector(s) : s; if (!e) return null; const r = e.getBoundingClientRect(); return { t: Math.round(r.top + scrollY), b: Math.round(r.bottom + scrollY), l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width), h: Math.round(r.height) }; };
  const g = {}; for (const [k, s] of Object.entries({ box: '#td-box', say: '.tdv-say', ctl: '.td-ctl', side: '.td-side', xsec: '#td-xsec', readout: '#td-readout', explain: '#td-explain', state3: '#td-3d', p0: '[data-preset="0"]', p270: '[data-preset="270"]', modes: '.td-modes', play: '#td-play', over: '#td-view-over', ang: '#td-view-ang', reset: '#td-reset', cam: '#td-view-ctl' })) g[k] = R(s);
  g.order = [...document.querySelector('.td-grid').children].map(e => e.id || e.className.split(' ')[0]);
  g.overflow = document.documentElement.scrollWidth > innerWidth; g.rE = TIDES.tagGeom && TIDES.tagGeom() ? Math.round(TIDES.tagGeom().rE) : null;
  g.on = document.body.classList.contains('tdv-on'); g.flat = document.body.classList.contains('tdv-flat'); g.host = window.__tdv ? __tdv.state : 'absent';
  g.rdParent = document.getElementById('td-readout').parentElement.className; g.exParent = document.getElementById('td-explain').parentElement.className;
  g.asideLabel = document.querySelector('.td-side').getAttribute('aria-label'); g.sayCount = document.querySelectorAll('.tdv-say').length;
  return g; });
const released = g => g.order.join(',') === 'td-box,td-ctl,td-side' && g.rdParent === 'td-side' && g.exParent === 'td-side' && !g.on && !g.flat && g.asideLabel === 'Cross-section and explanation' && g.sayCount === 0;
const stopOf = () => { const e = document.activeElement; if (!e || e === document.body) return 'BODY'; const r = e.getBoundingClientRect(), c = getComputedStyle(e);
  return [e.id || e.dataset.preset || (e.type === 'radio' ? 'radio:' + e.value + (e.checked ? '*' : '') : e.tagName.toLowerCase() + ':' + e.textContent.trim().slice(0, 24)), e.closest('main') ? 'm' : 'x', r.width > 0 && r.height > 0 && c.visibility !== 'hidden' ? 'v' : 'INVISIBLE', e.matches(':focus-visible') && (c.outlineStyle !== 'none' || c.boxShadow !== 'none') ? 'f' : 'NOFOCUS'].join('|'); };
async function tabRun(p) {
  await p.evaluate(() => { const s = document.createElement('span'); s.id = 'kb-a'; s.tabIndex = -1; document.getElementById('td-h').before(s); s.focus(); });
  const fwd = []; for (let i = 0; i < 60; i++) { await p.keyboard.press('Tab'); const s = await p.evaluate(stopOf); if (!/\|m\|/.test(s)) break; fwd.push(s); }
  await p.evaluate(() => { const s = document.createElement('span'); s.id = 'kb-z'; s.tabIndex = -1; document.querySelector('main').append(s); s.focus(); });
  const back = []; for (let i = 0; i < 60; i++) { await p.keyboard.press('Shift+Tab'); const s = await p.evaluate(stopOf); if (!/\|m\|/.test(s)) break; back.push(s); }
  await p.evaluate(() => { document.getElementById('kb-a').remove(); document.getElementById('kb-z').remove(); });
  return { fwd, back };
}
const MEAS = {};
const want = k => !process.env.ONLY || process.env.ONLY.split(',').includes(k);   // ONLY=A1,A12 runs those sections

(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  try {
    // ---------- A1, A2, A3: placement, first screen, scene size, at measured widths; released = ?design=full of this checkout
    const W = [[360, 780], [390, 844], [600, 844], [768, 1024], [980, 900], [981, 900], [1024, 768], [1279, 800], [1280, 800], [1300, 800], [1366, 768], [1440, 900], [1536, 864], [1920, 1080]];
    if (want('A1')) for (const [w, h] of W) {
      const V = await open(browser, { vp: { width: w, height: h } }), F = await open(browser, { vp: { width: w, height: h }, full: true });
      const v = await geom(V.page), f = await geom(F.page); MEAS[w + 'x' + h] = { viewer: v, full: f };
      const id = w + 'x' + h;
      const band = w >= 1280 ? 3 : w >= 981 ? 2 : 1;
      const order = v.order.join(',') === 'td-box,tdv-say,td-ctl,td-side';
      const place = band === 3 ? v.say.l < v.box.l && v.box.l < v.ctl.l && v.side.t >= v.say.b && Math.abs(v.side.l - v.say.l) <= 1
        : band === 2 ? v.box.l < v.say.l && Math.abs(v.side.l - v.say.l) <= 1 && v.side.t >= v.say.b && v.ctl.t >= v.box.b
        : v.box.b <= v.say.t && v.say.b <= v.ctl.t && v.ctl.b <= v.side.t;
      ok(`A1 ${id} host on; DOM order scene, say, controls, cross-section; band ${band} placement; no horizontal overflow`, v.host === 'on' && v.on && order && place && !v.overflow && v.rdParent === 'tdv-say' && v.exParent === 'tdv-say', { host: v.host, order: v.order, place, overflow: v.overflow });
      ok(`A1b ${id} ?design=full is the released arrangement`, released(f) && f.host === 'absent' && !f.overflow, { order: f.order, host: f.host });
      const k = f.rE ? v.rE / f.rE : 0;
      ok(`A3 ${id} scene size: rE ${v.rE} vs released ${f.rE} (${k.toFixed(3)})`, w >= 1280 && w <= 1439 ? k >= 0.95 : k >= 1, { v: v.rE, f: f.rE });
      if (id === '1440x900' || id === '1280x800') {
        const fold = h, keys = ['p0', 'p270', 'modes', 'play', 'over', 'ang', 'reset', 'readout', 'explain'];
        ok(`A2 ${id} presets, modes, Play, Overhead, Angled, Reset, readout and explanation on the first screen`, keys.every(k2 => v[k2].b <= fold), Object.fromEntries(keys.map(k2 => [k2, v[k2].b])));
      }
      if (id === '390x844') ok('A2 390x844 readout within 30 px under the scene; readout top to last preset bottom ≤ 480 px', v.readout.t - v.box.b <= 30 && v.readout.t >= v.box.b && v.p270.b - v.readout.t <= 480, { gap: v.readout.t - v.box.b, span: v.p270.b - v.readout.t });
      for (const P of [V, F]) { ok(`A1c ${id} ${P === V ? 'viewer' : 'full'} no page errors`, P.errors.length === 0, P.errors); await P.ctx.close(); }
    }
    if (want('A1')) for (const w of [320]) { const V = await open(browser, { vp: { width: w, height: 700 } }); const v = await geom(V.page); ok('A1 320x700 no horizontal overflow, host on', !v.overflow && v.on, v.overflow); await V.ctx.close(); }

    // ---------- A4: real keyboard, viewer vs released (?design=full), with and without 3-D; radio arrows, handle keys, opened disclosures
    if (want('A4')) for (const [w, h] of [[390, 844], [768, 1024], [1024, 768], [1440, 900]]) for (const no3d of [false, true]) {
      const V = await open(browser, { vp: { width: w, height: h }, noWebGL: no3d }), F = await open(browser, { vp: { width: w, height: h }, noWebGL: no3d, full: true });
      const a = await tabRun(V.page), b = await tabRun(F.page), id = `${w}x${h}${no3d ? ' no3d' : ''}`;
      MEAS['kb ' + id] = { viewer: a, full: b };
      ok(`A4 ${id} Tab sequence equals released (${a.fwd.length} stops), Shift+Tab is its reverse, every stop visible with a focus ring`, JSON.stringify(a.fwd) === JSON.stringify(b.fwd) && JSON.stringify(a.back.slice().reverse()) === JSON.stringify(a.fwd) && a.fwd.length === (no3d ? 12 : 13) && a.fwd.every(s => /\|v\|f$/.test(s)), { viewer: a.fwd, full: b.fwd });
      if (!no3d && w === 1440) {
        for (const P of [V, F]) {
          await P.page.focus('input[name="td-mode"][value="both"]'); await P.page.keyboard.press('ArrowRight'); await sleep(300);
          const m1 = (await st(P.page)).mode, c1 = await P.page.evaluate(() => document.querySelector('input[name="td-mode"]:checked').value);
          await P.page.keyboard.press('ArrowRight'); await sleep(300); const m2 = (await st(P.page)).mode; await P.page.keyboard.press('ArrowRight'); await sleep(300);
          await P.page.focus('#td-handle'); await P.page.keyboard.press('ArrowRight'); const d1 = (await st(P.page)).deg; await P.page.keyboard.press('Shift+ArrowRight'); const d2 = (await st(P.page)).deg; await P.page.keyboard.press('Home'); const d3 = (await st(P.page)).deg;
          ok(`A4 ${id} ${P === V ? 'viewer' : 'full'}: radio arrows move the checked mode (moon, sun); handle keys +1, +10, Home`, m1 === 'moon' && c1 === 'moon' && m2 === 'sun' && d1 === 1 && d2 === 11 && d3 === 0, { m1, c1, m2, d1, d2, d3 });
        }
        const openRun = async P => { await P.page.evaluate(() => { document.getElementById('td-how').open = true; document.getElementById('td-sources').open = true; }); return (await tabRun(P.page)).fwd; };
        const oa = await openRun(V), ob = await openRun(F); MEAS['kb open ' + id] = { viewer: oa, full: ob };
        ok(`A4 ${id} with both disclosures open: same Tab sequence as released, links included (${oa.length} stops)`, JSON.stringify(oa) === JSON.stringify(ob) && oa.length > 13 && oa.every(s => /\|v\|f$/.test(s)), { n: oa.length });
      }
      await V.ctx.close(); await F.ctx.close();
    }

    // ---------- A5: the same state by every route on the viewer; the wheel scrolls the page
    if (want('A5')) {
      const P = await open(browser, {}), p = P.page; const pos = () => p.evaluate(() => TIDES.surface().positions);
      await p.click('[data-preset="90"]'); await settle(p); const a = { s: await st(p), pos: await pos() };
      await p.click('#td-reset'); await settle(p); await p.focus('#td-slider'); for (let i = 0; i < 90; i++) await p.keyboard.press('ArrowRight'); await settle(p); const b = { s: await st(p), pos: await pos() };
      await p.click('#td-reset'); await settle(p); await p.focus('#td-handle'); for (let i = 0; i < 9; i++) await p.keyboard.press('Shift+ArrowRight'); await settle(p); const c = { s: await st(p), pos: await pos() };
      const same = (x, y) => x.length === y.length && x.every((v, i) => v === y[i]);
      ok('A5 preset, slider keys and handle keys reach exactly 90° with identical surfaces on the viewer', [a, b, c].every(r => r.s.deg === 90) && same(a.pos, b.pos) && same(a.pos, c.pos));
      await p.evaluate(() => scrollTo(0, 0)); const sb = await p.locator('#td-scene').boundingBox(); await p.mouse.move(sb.x + sb.width / 2, sb.y + sb.height / 2); await p.mouse.wheel(0, 300); await sleep(500);
      ok('A5 the wheel over the scene scrolls the page (no zoom)', (await p.evaluate(() => scrollY)) > 100);
      await P.ctx.close();
    }

    // ---------- A6: words identical to released for every state; references resolve
    if (want('A6')) {
      const V = await open(browser, {}), F = await open(browser, { full: true }); const words = [];
      for (const mode of ['both', 'moon', 'sun']) for (const d of [0, 45, 90, 135, 180, 270]) {
        const r = []; for (const P of [V, F]) { await P.page.click(`input[name="td-mode"][value="${mode}"]`); await P.page.evaluate(x => TIDES.setDeg(x), d); await sleep(100); r.push(await P.page.evaluate(() => [document.getElementById('td-readout').textContent, document.getElementById('td-explain').textContent])); }
        words.push(JSON.stringify(r[0]) === JSON.stringify(r[1]));
      }
      ok('A6 readout and explanation byte-identical to released at 6 angles × 3 modes', words.every(Boolean), words);
      const refs = P => P.page.evaluate(() => { const r = document.getElementById(document.getElementById('td-handle').getAttribute('aria-describedby')); const l = document.getElementById('td-xsec').getAttribute('aria-labelledby').split(' ').map(i => document.getElementById(i) ? i : 'missing:' + i); return [r ? r.id + '<' + r.parentElement.className : 'missing', l.join(' ')]; });
      const rv = await refs(V), rf = await refs(F);
      ok('A6 the handle is described by the moved readout; the cross-section\'s labels resolve exactly as released (F10: the SVG title is already missing on the released page, carried)', rv[0] === 'td-readout<tdv-say' && rf[0] === 'td-readout<td-side' && rv[1] === rf[1], { viewer: rv, released: rf });
      ok('A6 D8: the aside is named "Cross-section" on the viewer, released name under ?design=full', (await geom(V.page)).asideLabel === 'Cross-section' && (await geom(F.page)).asideLabel === 'Cross-section and explanation');
      await V.ctx.close(); await F.ctx.close();
    }

    // ---------- A7: without 3-D (no WebGL, library blocked): cross-section in the scene's place; model controls work; camera group exactly as released (F9 carried)
    if (want('A7')) for (const how of [{ noWebGL: true }, { noLib: true }]) for (const [w, h] of [[390, 844], [1024, 768], [1440, 900]]) {
      const V = await open(browser, { vp: { width: w, height: h }, ...how }), F = await open(browser, { vp: { width: w, height: h }, full: true, ...how });
      const v = await geom(V.page), f = await geom(F.page), id = `${w}x${h} ${how.noWebGL ? 'no WebGL' : 'library blocked'}`;
      const t3 = await V.page.evaluate(() => document.getElementById('td-3d').textContent), t3f = await F.page.evaluate(() => document.getElementById('td-3d').textContent);
      ok(`A7 ${id}: tdv-flat; state line text as released; cross-section directly under it`, v.flat && t3 === t3f && /cross-section below/.test(t3) && v.xsec.t >= v.state3.b && v.xsec.t - v.state3.b <= 80, { flat: v.flat, gap: v.xsec.t - v.state3.b });
      const cam = P => P.page.evaluate(() => { const g = document.getElementById('td-view-ctl'); return [g.hidden, getComputedStyle(g).display, [...g.querySelectorAll('button')].map(b => b.getBoundingClientRect().height > 0).join()]; });
      const cv = await cam(V), cf = await cam(F);
      ok(`A7 ${id}: camera group exactly as released (F9 carried: hidden=${cf[0]}, display ${cf[1]})`, JSON.stringify(cv) === JSON.stringify(cf), { viewer: cv, released: cf });
      await V.page.click('[data-preset="90"]'); await V.page.click('input[name="td-mode"][value="moon"]'); await sleep(200);
      const x = await V.page.evaluate(() => [document.getElementById('td-xsec').dataset.deg, document.getElementById('td-xsec').dataset.mode, document.getElementById('td-readout').textContent]);
      ok(`A7 ${id}: presets and modes drive the cross-section and readout`, x[0] === '90' && x[1] === 'moon' && /90°/.test(x[2]), x);
      await V.ctx.close(); await F.ctx.close();
    }
    // camera group with 3-D: unchanged display at every band (the preset grid must not reach it)
    if (want('A7')) for (const [w, h] of [[1440, 900], [1024, 768]]) { const V = await open(browser, { vp: { width: w, height: h } }), F = await open(browser, { vp: { width: w, height: h }, full: true });
      const c = P => P.page.evaluate(() => getComputedStyle(document.getElementById('td-view-ctl')).display); const a = await c(V), b = await c(F);
      ok(`A7 ${w}x${h} with 3-D: camera group display ${a} equals released ${b}`, a === b); await V.ctx.close(); await F.ctx.close(); }

    // ---------- A8: one picture blocked at a time
    if (want('A8')) for (const img of ['earth-2026-06-22', 'lroc_color_2k', 'sun-2026-11-25']) {
      const V = await open(browser, { blockImg: img }), F = await open(browser, { blockImg: img, full: true });
      const t = P => P.page.evaluate(() => [document.getElementById('td-3d').textContent, document.getElementById('td-tag-earth').textContent, document.getElementById('td-tag-sun').textContent, document.querySelector('#td-handle span').textContent, TIDES.state().three]);
      const a = await t(V), b = await t(F), g = await geom(V.page);
      ok(`A8 ${img} blocked: messages and plain-body names as released; 3-D kept; host on`, JSON.stringify(a) === JSON.stringify(b) && a[4] === 'ok' && g.on, { viewer: a, released: b });
      await V.ctx.close(); await F.ctx.close();
    }

    // ---------- A9 motion, A10 pause
    if (want('A9')) {
      const P = await open(browser, { reduced: true }), p = P.page;
      const r0 = await p.evaluate(() => TIDES.renders()); await sleep(2500); const r1 = await p.evaluate(() => TIDES.renders());
      const css = await p.evaluate(() => ['.tdv-say', '.td-grid', '.td-ctl', '.td-side'].map(s => { const c = getComputedStyle(document.querySelector(s)); return c.transitionDuration + '/' + c.animationName; }));
      ok('A9 reduced motion: nothing renders while idle; no transition or animation on host-arranged blocks; host started no timer', r1 === r0 && css.every(x => x === '0s/none') && (await p.evaluate(() => window.__hostTimers)) === 0, { r0, r1, css, timers: await p.evaluate(() => window.__hostTimers) });
      await p.click('#td-play'); await sleep(600); const pl = (await st(p)).playing;
      await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); }); await sleep(300);
      const h1 = (await st(p)).playing;
      await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); }); await sleep(800);
      const h2 = (await st(p)).playing; await settle(p); const q0 = await p.evaluate(() => TIDES.renders()); await sleep(3000); const q1 = await p.evaluate(() => TIDES.renders());
      ok('A10 Play runs; a hidden tab stops it and it stays stopped; no frames while idle for 3 s', pl && !h1 && !h2 && q1 === q0, { pl, h1, h2, q0, q1 });
      await P.ctx.close();
    }

    // ---------- A11 ?design=full is the released page; A13 network; A14 meaning
    if (want('A11')) {
      const F = await open(browser, { full: true }), R = await open(browser, { released: true }), V = await open(browser, {});
      const mainOf = P => P.page.evaluate(() => document.querySelector('main').outerHTML);
      ok('A11 ?design=full: no host request, no host classes, and <main> identical to the released page (main d8f0b4d8) after load', !F.log.some(l => /tides-viewer/.test(l)) && !(await geom(F.page)).on && (await mainOf(F)) === (await mainOf(R)));
      const base = R.log.map(l => l.split('?')[0]).filter(l => !/^\/f\//.test(l)).sort(), viewer = V.log.map(l => l.split('?')[0]).filter(l => !/^\/f\//.test(l)).sort();
      const extra = viewer.filter((l, i) => viewer.indexOf(l) === i && !base.includes(l));
      ok('A13 requests at load = released + exactly the two host files', JSON.stringify(extra.sort()) === JSON.stringify(['/tides-viewer.css', '/tides-viewer.js']) && viewer.length === base.length + 2, { extra, n: [base.length, viewer.length] });
      const n0 = V.log.length;
      await V.page.click('[data-preset="180"]'); await V.page.click('input[name="td-mode"][value="sun"]'); await V.page.click('#td-play'); await sleep(800); await V.page.click('#td-play');
      await V.page.click('#td-view-ang'); await V.page.setViewportSize({ width: 1024, height: 768 }); await sleep(800); await V.page.setViewportSize({ width: 1440, height: 900 }); await sleep(800);
      ok('A13 no request on any control, Play or resize', V.log.length === n0, V.log.slice(n0));
      const nodes = P => P.page.evaluate(() => ['#td-model', '.td-lede', '#td-how', '#td-sources', 'main > p.dim:last-of-type', 'header.top'].map(s => document.querySelector(s).outerHTML).concat([document.querySelector('main').lastElementChild.textContent, String(!!document.querySelector('.clock,#clock'))]));
      const nv = await nodes(V), nr = await nodes(R);
      ok('A14 model line, lede, "How this works", "Sources and method" (picture dates and credits), dedication and header identical to released; dedication last in <main>; no clock', JSON.stringify(nv) === JSON.stringify(nr) && nv[6] === 'Dedicated to my friend Mark Tobias' && nv[7] === 'false');
      for (const P of [F, R, V]) await P.ctx.close();
    }

    // ---------- A12 faults: each must end in the released page, label, classes, wrapper and observer restored, model state kept
    if (want('A12')) for (const sc of [{ id: 'SRI mismatch on the stylesheet', sriWrong: 'tides-viewer.css' }, { id: 'SRI mismatch on the script', sriWrong: 'tides-viewer.js' }, { id: 'stylesheet missing', missing: 'tides-viewer.css' }, { id: 'script missing', missing: 'tides-viewer.js' }, { id: 'host throws after a partial move', faults: true, fault: 'partial' }]) {
      const P = await open(browser, sc), g = await geom(P.page);
      ok(`A12 ${sc.id}: the released page (expected fallback, a pass)`, released(g) && g.host !== 'on', { order: g.order, host: g.host, label: g.asideLabel, rd: g.rdParent });
      await P.page.click('[data-preset="90"]'); await sleep(200);
      ok(`A12 ${sc.id}: controls still work`, (await st(P.page)).deg === 90); await P.ctx.close();
    }
    if (want('A12')) {
      const P = await open(browser, { faults: true, fault: 'observer' }), p = P.page;
      const g0 = await geom(p);
      await p.click('[data-preset="90"]'); await p.click('input[name="td-mode"][value="moon"]'); await p.click('#td-play'); await sleep(400);
      const before = await st(p);
      await p.evaluate(() => { document.getElementById('td-box').dataset.three = 'probe'; }); await sleep(300);
      const g1 = await geom(p), after = await st(p);
      await p.evaluate(() => { document.getElementById('td-box').dataset.three = 'none'; }); await sleep(300);
      const flatAfter = await p.evaluate(() => document.body.classList.contains('tdv-flat'));
      await p.evaluate(() => { document.getElementById('td-box').dataset.three = 'ok'; });
      ok('A12 observer fault after activation: started on, then released order, label, no classes, no wrapper', g0.on && released(g1), { g0: g0.host, order: g1.order, label: g1.asideLabel, say: g1.sayCount, host: g1.host });
      ok('A12 observer fault: observer disconnected (a later no-3-D change sets no class)', !flatAfter);
      ok('A12 observer fault: mode and Play kept through teardown', after.mode === before.mode && after.mode === 'moon' && after.playing === true && before.playing === true, { before, after });
      await P.ctx.close();
    }

    // ---------- A15 resize across bands keeps state; A16 touch
    if (want('A15')) {
      const P = await open(browser, {}), p = P.page;
      await p.evaluate(() => TIDES.setDeg(123)); await p.click('input[name="td-mode"][value="sun"]'); await p.click('#td-view-ang'); await settle(p);
      const s0 = await st(p); const seen = [];
      for (const [w, h] of [[1279, 800], [980, 900], [390, 844], [1440, 900]]) { await p.setViewportSize({ width: w, height: h }); await sleep(900); await settle(p); const s = await st(p); seen.push([w, s.deg, s.mode, s.playing, s.view, (await geom(p)).on]); }
      ok('A15 crossing 1280, 981 and back keeps angle, mode, Play and camera preset; host stays on; no errors', seen.every(x => x[1] === s0.deg && x[2] === 'sun' && x[3] === false && x[4] === 'angled' && x[5]) && P.errors.length === 0, seen);
      await P.ctx.close();
      const T = await open(browser, { vp: { width: 390, height: 844 }, touch: true }), pp = T.page, cdp = await T.ctx.newCDPSession(pp);
      const swipe = async (x0, y0, x1, y1) => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y: y0 }] });
        for (let k = 1; k <= 12; k++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 + (x1 - x0) * k / 12, y: y0 + (y1 - y0) * k / 12 }] }); await sleep(16); }
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(500); await settle(pp); };
      await pp.evaluate(() => { document.getElementById('td-box').scrollIntoView({ block: 'start' }); window.scrollBy(0, -60); }); await sleep(300);
      const tb = await pp.locator('#td-scene').boundingBox(), y0 = await pp.evaluate(() => scrollY), d0 = (await st(pp)).deg;
      await swipe(tb.x + 30, tb.y + tb.height * 0.8, tb.x + 30, tb.y + tb.height * 0.8 - 160);
      ok('A16 touch at 390 px with the host on: a vertical swipe on the scene scrolls the page; the angle stays', (await pp.evaluate(() => scrollY)) > y0 + 40 && (await st(pp)).deg === d0);
      await T.ctx.close();
    }

    // ---------- A17 build and byte identity of everything the host must not change
    if (want('A17')) {
      let bc = ''; try { bc = execFileSync('node', [path.join(ROOT, 'phase1/tides/build_tides.mjs'), '--check'], { cwd: ROOT }).toString(); } catch (e) { bc = 'FAILED ' + e.stdout; }
      ok('A17 build_tides.mjs --check passes (generated regions and image records)', /agree/.test(bc), bc.trim());
      const files = ['tides.js', 'tides-model.js', 'tides.css', 'style.css', 'assets/tides/SOURCE.json', 'assets/tides/earth-2026-06-22.jpg', 'assets/tides/sun-2026-11-25.jpg', 'assets/moon/lroc_color_2k.jpg', 'sources.html', 'REGISTER.md'];
      const diff = files.filter(f => !fs.readFileSync(path.join(ROOT, f)).equals(fs.readFileSync(path.join(REL, f))));
      ok('A17 tides.js, tides-model.js, tides.css, style.css, pictures, SOURCE.json, sources.html, REGISTER.md byte-identical to main', diff.length === 0, diff);
      const rel = fs.readFileSync(path.join(REL, 'tides.html'), 'utf8'), cur = fs.readFileSync(path.join(ROOT, 'tides.html'), 'utf8');
      const cut = s => s.replace(/<script>\/\* Tides viewer[\s\S]*?<\/script>\n/, '');
      ok('A17 tides.html differs from main only by the bootstrap; growth ≤ 1,100 B', cut(cur) === rel && Buffer.byteLength(cur) - Buffer.byteLength(rel) <= 1100, Buffer.byteLength(cur) - Buffer.byteLength(rel));
      const js = fs.statSync(path.join(ROOT, 'tides-viewer.js')).size, css = fs.statSync(path.join(ROOT, 'tides-viewer.css')).size;
      ok(`A17 budgets: tides-viewer.js ${js} B ≤ 3,000; tides-viewer.css ${css} B ≤ 2,500`, js <= 3000 && css <= 2500);
      MEAS.bytes = { js, css, html: Buffer.byteLength(cur) - Buffer.byteLength(rel) };
    }

    // ---------- A18 late host: after use, activation is whole (or none); stylesheet alone changes nothing
    if (want('A18')) for (const ms of [5000, 15000]) {
      const P = await open(browser, { delay: { 'tides-viewer.js': ms }, noWait: true }), p = P.page;
      await sleep(1500);
      const g0 = await geom(p);
      ok(`A18 ${ms / 1000} s late script: until it runs, the stylesheet alone leaves the released layout`, released(g0) && g0.host === 'absent', { order: g0.order, host: g0.host });
      await p.evaluate(() => TIDES.setDeg(200)); await p.click('input[name="td-mode"][value="moon"]'); await p.click('#td-play'); await sleep(300);
      const s0 = await st(p);
      // sample from the moment the host reports itself, every frame, for 2.5 s
      const samples = await p.evaluate(() => new Promise(res => { const out = []; let n = 0; setTimeout(() => res(out), 30000); const tick = () => { if (window.__tdv && __tdv.state !== 'off') { const r = document.getElementById('td-readout').parentElement.className, e = document.getElementById('td-explain').parentElement.className; out.push([__tdv.state, document.body.classList.contains('tdv-on'), r, e]); if (++n > 150) return res(out); } requestAnimationFrame(tick); }; tick(); }));
      const s1 = await st(p);
      const whole = samples.length > 0 && samples.every(x => x[0] === 'on' && x[1] && x[2] === 'tdv-say' && x[3] === 'tdv-say');
      ok(`A18 ${ms / 1000} s late script after use: activation whole from its first frame (${samples.length} frames sampled)`, whole, samples.slice(0, 3).concat(samples.filter(x => !(x[0] === 'on' && x[1] && x[2] === 'tdv-say' && x[3] === 'tdv-say')).slice(0, 3)));
      ok(`A18 ${ms / 1000} s late: mode and Play kept across activation (angle advances only by Play)`, s1.mode === 'moon' && s0.playing && s1.playing, { s0: [s0.deg, s0.mode, s0.playing], s1: [s1.deg, s1.mode, s1.playing] });
      MEAS['late ' + ms] = { frames: samples.length, s0: [s0.deg, s0.mode, s0.playing], s1: [s1.deg, s1.mode, s1.playing] };
      await P.ctx.close();
    }
  } catch (e) { fail++; failed.push('harness'); console.log('FAIL  harness error: ' + (e && e.stack || e)); }
  await browser.close();
  if (process.env.MEASURE_OUT) fs.writeFileSync(process.env.MEASURE_OUT, JSON.stringify(MEAS, null, 1));
  fs.rmSync(REL, { recursive: true, force: true });
  console.log(`\n${pass} passed, ${fail} failed${B ? '  (BREAK=' + B + ', must fail: ' + BREAKS[B][1] + ')' : ''}`);
  if (fail) console.log('failed: ' + [...new Set(failed)].join(' | '));
  process.exit(fail ? 1 : 0);
})();
