/* Animals viewer (layout host) preview: acceptance A1-A22 of docs/concepts/ANIMALS-LAYOUT-ASSESSMENT.md rev 3 §8.
 *   NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules node phase1/animals-viewer.test.cjs
 * The released page is built inside the test from main (REL_COMMIT, default 00b9c778) with git archive; the preview is this
 * checkout. Pages are served at https://animals.test (a secure context, as the modules need crypto.subtle) from those trees;
 * globe.gl 2.45.0 from the local build; fonts from local @fontsource copies; the NASA GIBS backdrop and regional-picture
 * requests get a stand-in picture (assets/tides reference image) unless a scenario blocks them; everything else is refused.
 * Container Chromium with SwiftShader: not a phone, not Safari, not a screen reader, no real GPU.
 * The served animals.html carries SRI hashes of the host bytes actually served, except in the SRI fault scenario.
 * BREAK=<name> serves a deliberately weakened host; each must FAIL the checks named in BREAKS. LIST=1 prints them.
 * ONLY=A3,A7 runs those sections. A break run runs only its sections.
 * Preview rev 2 (GPT preview review R1-R3): A13 runs cold and settled pairs; A13L is a deterministic lazy-arrival case;
 * A14 adds speed and "Journey area" through the moved controls at two widths; A9R exercises the Retry recovery paths with
 * failing-then-good fixtures; A15T reads the browser accessibility tree at 390 px. */
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const REL_COMMIT = process.env.REL_COMMIT || '00b9c778794133c601b0285830cae11fe61882a7';
const REL = fs.mkdtempSync(path.join(os.tmpdir(), 'animals-rel-'));
execFileSync('bash', ['-c', `git -C "${ROOT}" archive ${REL_COMMIT} | tar -x -C "${REL}"`]);
const NP = (process.env.NODE_PATH || '/home/claude/spike/node_modules').split(':');
const find = rel => NP.map(d => path.join(d, rel)).find(f => fs.existsSync(f));
const LIB = fs.readFileSync(find('globe.gl/dist/globe.gl.min.js') || '/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js');
const STAND_IN = fs.readFileSync(path.join(ROOT, 'assets/tides/earth-2026-06-22.jpg'));
const FONTS = {}; let FCSS = '';
for (const [fam, dir, ws] of [['Barlow Condensed', 'barlow-condensed', [500, 600, 700]], ['IBM Plex Mono', 'ibm-plex-mono', [400, 500]]]) for (const w of ws) {
  const f = `${dir}-latin-${w}-normal.woff2`, p = find(`@fontsource/${dir}/files/${f}`); if (p) { FONTS['/f/' + f] = p; FCSS += `@font-face{font-family:'${fam}';font-weight:${w};src:url(/f/${f}) format('woff2')}\n`; } }
const JS = 'animals-viewer.js', CSS = 'animals-viewer.css';
const B = process.env.BREAK || '', HB = process.env.HARNESS_BREAK || '';
const Z = 'zebra-botswana-Z3866', S = 'white-shark-sa-118845';
// each break: [file, from, to] and the sections it must fail
const BREAKS = {
  'tile-switches-on': [[JS, "on(b, 'click', () => choose(", "on(b, 'click', () => ($('tgl-' + id) || $('cor-tgl')).click()); on(b, 'click', () => choose("], 'A3'],
  'default-tile': [[JS, 'choose(null); D.body.classList.add', 'choose(rows[0].dataset.journey); D.body.classList.add'], 'A3 A2'],
  'drop-caveat': [[CSS, 'body.anv-on .anv-x{display:none!important}', 'body.anv-on .anv-x{display:none!important}\nbody.anv-on .an-sw .cav,body.anv-on #cor-ev{display:none}'], 'A2'],
  'drop-intro-para': [[JS, "hide(corAbout, id !== 'corridor');", "hide($('journeys').nextElementSibling, true); hide(corAbout, id !== 'corridor');"], 'A2'],
  'snapshot-names': [[JS, 'const paint = () => { const [badge, st] = meta(); n.textContent = name();', 'n.textContent = name(); const paint = () => { const [badge, st] = meta();'], 'A9'],
  'substring-style': [[JS, "b.dataset.st = st in STYLE ? STYLE[st] : 'unknown';", "b.dataset.st = /shown|replay/.test(st) ? 'active' : /loading|checking/.test(st) ? 'busy' : '';"], 'A9'],
  'two-rows': [[JS, 'rows.forEach(r => hide(r, r.dataset.journey !== id));', 'rows.forEach(r => hide(r, !id));'], 'A3'],
  'tile-turns-off-corridor': [[JS, 'T.sel = id;', "T.sel = id; if (id !== 'corridor' && ME.corridor.state().on) $('cor-tgl').click();"], 'A5'],
  'replay-under-legend': [[JS, " move($('replay'), col, $('cor-legend'));", ''], 'A6'],
  'no-refocus': [[JS, 't.focus.focus({ preventScroll: true });', ''], 'A7'],
  'no-same-link': [[JS, "if (a && D.querySelector('main').contains(a) && a.getAttribute('href') === location.hash) go(location.hash);", ''], 'A7'],
  'jump-to-panel': [[JS, "jump.setAttribute('href', '#anv-choose');", ''], 'A7'],
  'ignore-late': [[JS, "T.state = 'skipped'; T.why = 'late: visitor state present'; return;", ''], 'A8'],
  'any-switch-focus-exempt': [[JS, '!deepLinkSwitch(a)', "!/^tgl-/.test(a.id || '')"], 'A8'],
  'integrity-in-panel': [[JS, 'move(integ, tiles);', ''], 'A9'],
  'live-in-panel': [[JS, "['an-say', 'cor-say', 'cen-say'].forEach(id => move($(id), live));", ''], 'A10'],
  'hide-with-hidden-attr': [[JS, 'const hide = (n, h) => n && n.classList.toggle(X, !!h);', 'const hide = (n, h) => { if (n) n.hidden = !!h; };'], 'A20'],
  'reset-corridor-on-show': [[JS, "on(W, 'hashchange', () => go(location.hash));", "on(W, 'hashchange', () => go(location.hash)); on(W, 'pageshow', e => { if (e.persisted && ME.corridor.state().on) $('cor-tgl').click(); });"], 'A12'],
  'remove-cards': [[JS, "docKids.forEach(k => { if (k.matches('.an-study')) hide(k, k !== card);", "docKids.forEach(k => { if (k.matches('.an-study') && k !== card) k.remove(); else if (k.matches('.an-study')) hide(k, false);"], 'A2'],
  'no-focus-recovery': [[JS, "if (back && back.isConnected) { try { back.focus({ preventScroll: true }); if (onTile) back.scrollIntoView({ block: 'center' }); } catch (_) {} }", ''], 'A20'],
  'eager-context': [[JS, "T.state = 'on';\n", "T.state = 'on'; hide(doc, false); cards.forEach(c => hide(c, false)); $('zebra-botswana-Z3866-context').scrollIntoView();\n"], 'A11'],
  'host-fetch': [[JS, "T.state = 'on';\n", "T.state = 'on'; fetch('assets/animals/assessments-R1.json');\n"], 'A21'],
  'oversize': [[JS, '})();\n', '})();\n/*' + 'x'.repeat(1300) + '*/\n'], 'A22'],
  'count-body': [['harness', 'count-body'], 'A13'],
  'shortened-reverse': [['harness', 'shortened-reverse'], 'A13'],          // a generic shortened reverse list (rev 1's minus-five control)
  'forward-count-cap': [['harness', 'forward-count-cap'], 'A13L'],          // the old error: backward loop capped at the forward count
};
if (process.env.LIST) { for (const k in BREAKS) console.log(k.padEnd(26), 'must fail', BREAKS[k][1]); process.exit(0); }
if (B && !BREAKS[B]) { console.log('unknown BREAK ' + B); process.exit(2); }
const HARNESS = B && BREAKS[B][0][0] === 'harness' ? BREAKS[B][0][1] : HB;
// fault injections used by A19/A20 (not breaks: the expected outcome is a full restore)
const FAULTS = [[JS, 'move(panel, insp); move(cor, insp);', "move(panel, insp); if (W.__anvFault === 'start') throw new Error('start fault'); move(cor, insp);"],
  [JS, 'const paint = () => { const [badge, st] = meta();', "const paint = () => { if (W.__anvFault === 'later' && T.state === 'on' && D.body.dataset.anvFault === 'now') throw new Error('later fault'); const [badge, st] = meta();"]];
const sha384 = b => 'sha384-' + crypto.createHash('sha384').update(b).digest('base64');
function served(root, rel, o) {
  let s = fs.readFileSync(path.join(root, rel));
  if (root !== ROOT) return s;
  const edits = [];
  if (B && BREAKS[B][0][0] === rel) edits.push(BREAKS[B][0]);
  if (o.faults) for (const f of FAULTS) if (f[0] === rel) edits.push(f);
  if (edits.length) { s = s.toString('utf8'); for (const e of edits) { if (!s.includes(e[1])) { console.log(`edit no longer applies to ${rel}: ${e[1].slice(0, 70)}`); process.exit(2); } s = s.replace(e[1], e[2]); } s = Buffer.from(s); }
  if (rel === 'animals.html') {
    let t = s.toString('utf8');
    if (o.noBoot) t = t.replace(/<script>\/\* Animals viewer \(layout host\)[\s\S]*?<\/script>\n/, '');
    for (const h of [CSS, JS]) {
      const want = o.sriWrong === h ? 'sha384-AAAA' + sha384(Buffer.from('x')).slice(11) : sha384(served(root, h, o));
      t = t.replace(new RegExp('(' + h.replace('.', '\\.') + "\\?v=\\d+';[a-z]\\.integrity=')[^']+"), '$1' + want);
    }
    s = Buffer.from(t);
  }
  if (o.tamper && rel === o.tamper) s = Buffer.from(s.toString('utf8').replace(/"/, ' "'));   // one byte changed: checksum fails
  if (o.tamperOnce && rel === o.tamperOnce) { o.served1 = o.served1 || {}; o.served1[rel] = (o.served1[rel] || 0) + 1; if (o.served1[rel] <= (o.tamperTimes || 1)) s = Buffer.from(s.toString('utf8').replace(/"/, ' "')); }   // first answer(s) bad, later good
  return s;
}
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webp': 'image/webp' };
let pass = 0, fail = 0; const failed = [];
const ok = (id, cond, detail) => { if (cond) { pass++; console.log('PASS  ' + id); } else { fail++; failed.push(id.split(' ')[0]); console.log('FAIL  ' + id + (detail !== undefined ? '  ' + JSON.stringify(detail).slice(0, 900) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const MEAS = {};

async function open(browser, o = {}) {
  const ctx = await browser.newContext({ viewport: o.vp || { width: 1440, height: 900 }, hasTouch: !!o.touch, ignoreHTTPSErrors: true });
  if (o.noWebGL) await ctx.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/i.test(t) ? null : g.call(this, t, ...a); }; });
  if (o.noIO) await ctx.addInitScript(() => { delete window.IntersectionObserver; });
  if (o.fault) await ctx.addInitScript(f => { window.__anvFault = f; }, o.fault);
  await ctx.addInitScript(() => {   // host-attributed timers and requests; the element inventory before the host runs
    window.__hostTimers = 0; window.__hostFetch = 0; const isHost = () => /animals-viewer\.js/.test(new Error().stack || '');
    for (const k of ['setTimeout', 'setInterval', 'requestAnimationFrame']) { const f = window[k]; window[k] = function (...a) { if (isHost()) window.__hostTimers++; return f.apply(this, a); }; }
    const ff = window.fetch; window.fetch = function (...a) { if (isHost()) window.__hostFetch++; return ff.apply(this, a); };
    document.addEventListener('DOMContentLoaded', () => { window.__preHost = !window.__anv; window.__orig = [...document.querySelectorAll('main *')]; });
  });
  const page = await ctx.newPage(), log = [], errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  const root = o.released ? REL : ROOT;
  let journeyFails = o.failJourney ? 1 : 0;
  await page.route('**/*', async r => {
    const u = new URL(r.request().url()); log.push(u.hostname + u.pathname);
    if (u.hostname === 'unpkg.com') return r.fulfill({ body: LIB, contentType: 'application/javascript' });
    if (u.hostname === 'fonts.googleapis.com') return FONTS[u.pathname] ? r.fulfill({ body: fs.readFileSync(FONTS[u.pathname]), contentType: 'font/woff2' }) : r.fulfill({ body: FCSS, contentType: 'text/css' });
    if (u.hostname === 'gibs.earthdata.nasa.gov') return o.blockGibs ? r.abort() : r.fulfill({ body: STAND_IN, contentType: 'image/jpeg' });
    if (u.hostname === 'animals.test') {
      if (FONTS[u.pathname]) return r.fulfill({ body: fs.readFileSync(FONTS[u.pathname]), contentType: 'font/woff2' });
      const rel = decodeURIComponent(u.pathname).replace(/^\//, '');
      if (o.missing === rel) return r.fulfill({ status: 404, body: '' });
      if (o.fail500 && o.fail500 === rel) return r.fulfill({ status: 500, body: '' });
      if (o.fail500Once && o.fail500Once === rel && !o.failed1) { o.failed1 = true; return r.fulfill({ status: 500, body: '' }); }
      if (o.failJourney && rel === o.failJourney && journeyFails > 0) { journeyFails--; return r.fulfill({ status: 500, body: '' }); }
      if (o.delay && o.delay[rel]) await sleep(o.delay[rel]);
      if (!fs.existsSync(path.join(root, rel))) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ body: served(root, rel, o), contentType: TYPES[path.extname(rel)] || 'application/octet-stream' });
    }
    return r.abort();
  });
  await page.goto('https://animals.test/animals.html' + (o.full ? '?design=full' : '') + (o.hash || ''));
  await page.waitForFunction(() => window.ME && ME.animalsGlobe && ME.animalsGlobe.state().globe !== 'starting' && ME.census && ME.corridor, null, { timeout: 60000 });
  if (!o.noWait) {
    await page.waitForFunction(() => ME.census.state().status !== 'loading' && ME.corridor.state().facts !== 'loading', null, { timeout: 60000 }).catch(() => {});
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => !document.querySelector('link[href^="animals-viewer.css"]') || (window.__anv && __anv.state !== 'starting') || !document.querySelector('link[href^="animals-viewer.css"]').sheet, null, { timeout: 15000 }).catch(() => {});
    await sleep(400);
  }
  return { ctx, page, log, errors };
}
const host = p => p.evaluate(() => window.__anv ? { state: __anv.state, why: __anv.why, sel: __anv.sel } : { state: 'absent' });
const tile = (p, s) => p.click(`.anv-tile[data-s="${s}"]`);
const mods = p => p.evaluate(() => { const J = ME.journey.state(), C = ME.corridor.state(), N = ME.census.state(); return { journey: J.choice, jStatus: J.status, corOn: C.on, corStatus: C.status, census: N.status, open: N.open }; });
const vis = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); return !!e && e.checkVisibility() && !!e.textContent.trim(); }, sel);
const shownSet = p => p.evaluate(() => ({
  rows: [...document.querySelectorAll('#an-panel .an-sw[data-journey]')].filter(e => e.checkVisibility()).map(e => e.dataset.journey),
  cards: [...document.querySelectorAll('.an-study[data-journey]')].filter(e => e.checkVisibility()).map(e => e.dataset.journey),
  corCard: document.getElementById('cor-card').checkVisibility(), corAbout: document.getElementById('cor-about').checkVisibility(),
  census: document.getElementById('an-census').checkVisibility(), pen: document.getElementById('as-penguin').checkVisibility(),
  intro: document.getElementById('journeys').checkVisibility(), pressed: [...document.querySelectorAll('.anv-tile[aria-pressed=true]')].map(b => b.dataset.s),
  checked: [...document.querySelectorAll('[role=switch][aria-checked=true]')].map(e => e.id) }));
const tileOf = (p, s) => p.evaluate(s => { const b = document.querySelector(`.anv-tile[data-s="${s}"]`); return b && { name: b.querySelector('.anv-n').textContent, meta: b.querySelector('.anv-m').textContent, st: b.dataset.st }; }, s);
const want = k => { const only = B ? BREAKS[B][1].split(' ') : process.env.ONLY ? process.env.ONLY.split(',') : null; return !only || only.includes(k); };
// required visible content per state (A2b, §8.1)
const REQ = {
  overview: ['.an-top .an-preview', '#journeys', '#journeys + p', '#an-archive', '#an-experimental', '#replay-time', '#an-group-note', '#cor-group-note'],
  [S]: ['.an-top .an-preview', '#journeys + p', '#an-archive', '#an-experimental', '#replay-time', `#ev-${S}`, `.an-sw[data-journey=${S}] [data-f=sw-obs]`,
    `#${S} [data-f=notdrawn]`, `#${S} [data-f=rule]`, `#${S} [data-f=unc]`, `#${S} [data-f=doi]`, `#${S} [data-f=lic]`, `#${S} [data-f=cite]`],
  corridor: ['.an-top .an-preview', '#cor-ev', '#cor-obs', '#cor-about'],
  census: ['.an-top .an-preview', '#an-census .an-note', '#cen-source', '#as-penguin .an-assess'] };

// complete keyboard traversal: each direction from the BODY boundary to its own genuine BODY boundary (A13)
const stopOf = () => { const e = document.activeElement; if (!e || e === document.body || e === document.documentElement) return null; const c = getComputedStyle(e);
  return { k: `${e.tagName}#${e.id}.${(typeof e.className === 'string' ? e.className : '').split(' ')[0]}|${e.getAttribute('href') || ''}|${(e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 32)}`,
    vis: e.checkVisibility(), ring: (c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) > 0) || c.boxShadow !== 'none' }; };
async function traverse(p, key, limit) {   // limit: a harness-break cap only
  // reset the sequential focus starting point to the document (a click on a tile would otherwise remain the starting point)
  await p.evaluate(() => { const d = document.body; d.tabIndex = -1; d.focus(); d.removeAttribute('tabindex'); scrollTo(0, 0); });
  const L = []; for (let i = 0; i < 400; i++) { await p.keyboard.press(key); const s = await p.evaluate(stopOf);
    if (!s) { if (HARNESS === 'count-body') L.push({ k: 'BODY', vis: true, ring: true }); if (L.length) return { complete: true, L }; continue; }
    L.push(s); if (limit && L.length >= limit) return { complete: true, L }; }
  return { complete: false, L };
}
const HEADER = ['index.html|Earth now', 'timeline.html|Timeline', 'moon.html|Moon', 'sun.html|Sun', 'tides.html|Tides', 'animals.html|Animals', 'signals.html|Signals'];
async function pair(p) {
  const f = await traverse(p, 'Tab');
  const cap = HARNESS === 'shortened-reverse' ? f.L.length - 5 : HARNESS === 'forward-count-cap' ? f.L.length : 0;
  const b = await traverse(p, 'Shift+Tab', cap);
  const fk = f.L.map(s => s.k), bk = b.L.map(s => s.k), left = [...bk];
  const missing = fk.filter(k => { const i = left.indexOf(k); if (i < 0) return true; left.splice(i, 1); return false; });   // by occurrence
  return { complete: f.complete && b.complete, forward: fk.length, backward: bk.length, exact: JSON.stringify(bk) === JSON.stringify([...fk].reverse()),
    header: HEADER.every(h => fk.some(k => k.includes(h)) && bk.some(k => k.includes(h))), forwardMissingBackward: missing, addedBackward: left,
    invisible: [...f.L, ...b.L].filter(s => !s.vis).map(s => s.k), noRing: [...f.L, ...b.L].filter(s => !s.ring).map(s => s.k), body: fk.filter(k => k === 'BODY').length, fk, bk };
}
async function settlePage(p) {   // bring lazy blocks into view, then wait
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H + 900; y += 500) { await p.evaluate(y => scrollTo(0, y), y); await sleep(60); } await sleep(2500);
}

(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  try {
    // ---------- A1 requests: startup set equals released; no display file or regional picture before its switch press
    if (want('A1')) {
      const V = await open(browser), R = await open(browser, { released: true });
      const assets = log => [...new Set(log.filter(x => x.startsWith('animals.test/assets/animals/')))].sort();
      const ondemand = x => /-R1\.json$/.test(x) && !/manifest|catalog|assessments|census/.test(x);
      const v = assets(V.log), r = assets(R.log);
      ok(`A1 startup requests under assets/animals equal released (${v.length})`, JSON.stringify(v) === JSON.stringify(r), { v, r });
      ok('A1 no journey or corridor display file before any press', !v.some(ondemand), v.filter(ondemand));
      ok('A1 backdrop requests equal released', V.log.filter(x => x.startsWith('gibs')).length === R.log.filter(x => x.startsWith('gibs')).length);
      for (const s of [Z, S, 'corridor', 'census']) await tile(V.page, s);
      await sleep(800); ok('A1 choosing tiles requests no display file or regional picture', !assets(V.log).some(x => ondemand(x) && !/context/.test(x)) && V.log.filter(x => x.startsWith('gibs')).length === R.log.filter(x => x.startsWith('gibs')).length, assets(V.log));
      MEAS.A1 = { startup: v.length, files: v }; await V.ctx.close(); await R.ctx.close();
    }
    // ---------- A2 node identity and text (A2a); required visible content per state (A2b)
    if (want('A2')) {
      const V = await open(browser), F = await open(browser, { full: true });
      // modules rebuild some blocks after DOMContentLoaded (corridor record, census grid): compare the disconnected set with ?design=full
      const lost = p => p.evaluate(() => ({ pre: window.__preHost, n: window.__orig.length, lost: window.__orig.filter(e => !e.isConnected).map(e => e.tagName + '#' + e.id + '.' + (e.getAttribute('class') || '')).sort(),
        dup: [...document.querySelectorAll('[id]')].map(e => e.id).filter((x, i, a) => a.indexOf(x) !== i) }));
      const lv = await lost(V.page), lf = await lost(F.page);
      ok(`A2a no released element in main (${lv.n}) is lost or cloned by the host (disconnected set equals ?design=full: ${lf.lost.length}); no duplicate ids`, lv.pre && JSON.stringify(lv.lost) === JSON.stringify(lf.lost) && !lv.dup.length, { v: lv.lost.slice(0, 8), f: lf.lost.slice(0, 8), dup: lv.dup });
      // text of every element with an id, except the containers the host takes nodes out of
      const texts = p => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('main [id], .anv-live [id]')].filter(e => !['an-stage', 'an-panel', 'cor-panel', 'cor-card'].includes(e.id)).map(e => [e.id, e.textContent.replace(/\s+/g, ' ').trim()])));
      const tv = await texts(V.page), tf = await texts(F.page), keys = Object.keys(tf);
      ok(`A2a ${keys.length} released id elements: same text as ?design=full; the only new ids are the host's`, keys.every(k => tv[k] === tf[k]) && Object.keys(tv).filter(k => !(k in tf)).every(k => k === 'anv-choose'), { diff: keys.filter(k => tv[k] !== tf[k]).slice(0, 6), extra: Object.keys(tv).filter(k => !(k in tf)) });
      for (const [st, sels] of Object.entries(REQ)) { if (st !== 'overview') await tile(V.page, st); await sleep(200);
        const miss = []; for (const s of sels) if (!(await vis(V.page, s))) miss.push(s);
        ok(`A2b ${st}: required content visible (${sels.length})`, !miss.length, miss);
        if (st !== 'overview') await tile(V.page, st); }
      await V.ctx.close(); await F.ctx.close();
    }
    // ---------- A3 tiles choose rows and readings; never switch; pressing again returns to the overview
    if (want('A3')) {
      const V = await open(browser);
      const s0 = await shownSet(V.page);
      ok('A3 load: nothing chosen, nothing on, no row or card, introduction shown, both group notes', !s0.pressed.length && !s0.checked.length && !s0.rows.length && !s0.cards.length && s0.intro && !s0.corCard && !s0.census, s0);
      for (const s of [Z, S, 'false-killer-whale-hawaii-98364', 'waved-albatross-galapagos-3275-30662', 'corridor', 'census']) {
        await tile(V.page, s); const x = await shownSet(V.page);
        const j = !['corridor', 'census'].includes(s);
        const good = x.pressed.join() === s && !x.checked.length && (j ? x.rows.join() === s && x.cards.join() === s && x.intro && !x.corCard && !x.census
          : s === 'corridor' ? !x.rows.length && x.corCard && x.corAbout && !x.cards.length && !x.census : x.census && x.pen && !x.rows.length && !x.corCard && !x.intro);
        ok(`A3 ${s}: exactly its row/panel and reading; nothing switched`, good, x);
      }
      await tile(V.page, 'census'); const back = await shownSet(V.page);
      ok('A3 pressing the chosen tile again returns to the overview', !back.pressed.length && back.intro && !back.census, back);
      await V.ctx.close();
    }
    // ---------- A4 one at a time through tiles; A5 corridor independence
    if (want('A4') || want('A5')) {
      const V = await open(browser), p = V.page;
      await tile(p, Z); await p.click('#tgl-' + Z); await p.waitForFunction(() => ME.journey.state().status === 'ready', null, { timeout: 30000 });
      if (want('A4')) {
        await tile(p, S); await p.click('#tgl-' + S); await p.waitForFunction(s => ME.journey.state().choice === s && ME.journey.state().status === 'ready', S, { timeout: 30000 });
        const m = await mods(p), tz = await tileOf(p, Z), ts = await tileOf(p, S);
        ok('A4 shark on switches zebra off; tiles read "off" and "replay"', m.journey === S && tz.meta.endsWith('· off') && ts.meta.endsWith('· replay') && ts.st === 'active', { m, tz, ts });
        await tile(p, Z); await p.click('#tgl-' + Z); await p.waitForFunction(() => ME.journey.state().status === 'ready', null, { timeout: 30000 });
      }
      if (want('A5')) {
        await tile(p, 'corridor'); await p.click('#cor-tgl'); await p.waitForFunction(() => ME.corridor.state().on && ME.corridor.state().status !== 'loading', null, { timeout: 30000 });
        const i0 = (await p.evaluate(() => ME.journey.state().i)); await tile(p, Z); await sleep(1500);
        const m = await mods(p), i1 = await p.evaluate(() => ME.journey.state().i);
        ok('A5 zebra and corridor both stay on across tile choices; replay continues', m.journey === Z && m.corOn && m.corStatus === 'shown' && (await tileOf(p, 'corridor')).meta.endsWith('· shown'), { m, i0, i1 });
      }
      await V.ctx.close();
    }
    // ---------- A6 replay bar directly after the status line under the backdrop line
    if (want('A6')) for (const [w, h] of [[1440, 900], [1024, 768], [768, 1024], [390, 844]]) {
      const V = await open(browser, { vp: { width: w, height: h } });
      const order = await V.page.evaluate(() => [...document.querySelector('.an-globe-col').children].map(e => e.id || e.className.split(' ')[0]));
      const i = n => order.indexOf(n);
      await tile(V.page, Z); await V.page.click('#tgl-' + Z); await V.page.waitForFunction(() => ME.journey.state().status === 'ready', null, { timeout: 30000 });
      await tile(V.page, 'corridor'); await V.page.click('#cor-tgl'); await V.page.waitForFunction(() => ME.corridor.state().on && ME.corridor.state().status !== 'loading', null, { timeout: 30000 });
      const g = await V.page.evaluate(() => { const t = s => Math.round(document.querySelector(s).getBoundingClientRect().top + scrollY); return { backdrop: t('#an-backdrop'), replay: t('#replay'), legend: t('#cor-legend') }; });
      ok(`A6 ${w}x${h} order backdrop, status, replay, legend; replay above legend with both on`, i('an-backdrop') < i('an-status') && i('an-status') + 1 === i('replay') && i('replay') < i('cor-legend') && g.replay < g.legend, { order, g });
      MEAS['A6-' + w] = g; await V.ctx.close();
    }
    // ---------- A7 transitions (§4) with real links and history
    if (want('A7')) for (const [w, h] of [[1440, 900], [390, 844]]) {
      const V = await open(browser, { vp: { width: w, height: h }, hash: '#journey=' + S }), p = V.page;
      const snap = () => p.evaluate(() => { const a = document.activeElement, r = a.getBoundingClientRect(); return { hash: location.hash, sel: __anv.sel, focus: a === document.body ? 'BODY' : a.id || a.className, inView: r.bottom > 0 && r.top < innerHeight && r.width > 0, on: document.querySelectorAll('[role=switch][aria-checked=true]').length }; });
      const id = `A7 ${w}`;
      let s = await snap(); ok(`${id} initial #journey=shark: chosen, its switch focused and in view, nothing on`, s.sel === S && s.focus === 'tgl-' + S && s.inView && !s.on, s);
      await tile(p, 'corridor'); await p.evaluate(() => { location.hash = '#journey=zebra-botswana-Z3866'; }); await sleep(300); s = await snap();
      ok(`${id} #journey=zebra while corridor chosen: zebra chosen, its switch focused`, s.sel === Z && s.focus === 'tgl-' + Z && s.inView && !s.on, s);
      await tile(p, 'census'); await p.click('.an-toswitches a', { force: true }).catch(() => {}); await sleep(300);
      if (w <= 900) { s = await snap(); const t = await p.evaluate(() => { const r = document.getElementById('anv-choose').getBoundingClientRect(); return Math.round(r.top); });
        ok(`${id} phone link with counts chosen leads to the tiles`, s.hash === '#anv-choose' && Math.abs(t) <= 2, { s, t });
        await p.evaluate(() => scrollTo(0, 0)); await p.click('.an-toswitches a'); await sleep(300); const t2 = await p.evaluate(() => Math.round(document.getElementById('anv-choose').getBoundingClientRect().top));
        ok(`${id} the same link again (no hashchange) still leads to the tiles`, Math.abs(t2) <= 2, t2); }
      await tile(p, Z); await p.click(`.an-sw[data-journey="${Z}"] a.an-more`); await sleep(300); s = await snap();
      const cardTop = await p.evaluate(z => Math.round(document.getElementById(z).getBoundingClientRect().top), Z);
      ok(`${id} study link: zebra card scrolled to`, s.hash === '#' + Z && s.sel === Z && Math.abs(cardTop) <= 2, { s, cardTop });
      await p.click(`#${Z} a.an-go`); await sleep(300); s = await snap();
      ok(`${id} card link "Go to this journey's switch": zebra switch focused`, s.hash === '#journey=' + Z && s.focus === 'tgl-' + Z && s.inView && !s.on, s);
      await tile(p, 'corridor'); await p.focus('.anv-tile[data-s=corridor]'); await p.evaluate(() => scrollTo(0, 0));
      await p.click(`.anv-tile[data-s="${Z}"]`); await p.click(`#${Z} a.an-go`); await sleep(300); s = await snap();
      ok(`${id} same-fragment link click (#journey=zebra again): switch refocused`, s.focus === 'tgl-' + Z && s.inView, s);
      await p.goBack(); await sleep(300); s = await snap(); ok(`${id} Back: zebra card entry`, s.hash === '#' + Z && s.sel === Z, s);
      await p.goForward(); await sleep(300); s = await snap(); ok(`${id} Forward: zebra switch focused`, s.hash === '#journey=' + Z && s.focus === 'tgl-' + Z, s);
      await p.evaluate(() => { location.hash = '#no-such-id'; }); await sleep(250); s = await snap(); ok(`${id} unknown fragment: unchanged`, s.sel === Z, s);
      await p.evaluate(() => { location.hash = '#an-census'; }); await sleep(250); s = await snap(); ok(`${id} #an-census: counts`, s.sel === 'census', s);
      await p.evaluate(() => { location.hash = '#replay-time'; }); await sleep(250); s = await snap(); ok(`${id} #replay-time from counts: overview`, s.sel === null, s);
      await tile(p, 'census'); await p.click('#cen-card-1'); await sleep(250); await p.keyboard.press('Escape'); await sleep(250); s = await snap();
      ok(`${id} census detail Escape: released close, focus back on its chart`, s.focus === 'cen-card-1' && (await mods(p)).open === -1, s);
      ok(`${id} nothing ever switched on; no page errors`, !(await snap()).on && !V.errors.length, V.errors);
      await V.ctx.close();
    }
    // ---------- A8 late host: page without the bootstrap, visitor state set, then the served host bytes injected
    if (want('A8')) {
      const hostSrc = served(ROOT, JS, {}).toString('utf8');
      const CASES = [['zebra switch focused, empty fragment', '', p => p.focus('#tgl-' + Z), 'skipped'],
        ['shark switch focused, #journey=zebra', '#journey=' + Z, p => p.focus('#tgl-' + S), 'skipped'],
        ['matching deep link, zebra switch focused by reveal', '#journey=' + Z, async () => {}, 'on'],
        ['#journey=zebra, focus on a card link', '#journey=' + Z, p => p.focus(`#${Z} a.an-go`), 'skipped'],
        ['card link focused, no fragment', '', p => p.focus(`#${Z} a.an-go`), 'skipped'],
        ['zebra on', '', async p => { await p.click('#tgl-' + Z); await p.waitForFunction(() => ME.journey.state().status === 'ready'); await p.evaluate(() => document.activeElement.blur()); }, 'skipped'],
        ['corridor on', '', async p => { await p.click('#cor-tgl'); await p.waitForFunction(() => ME.corridor.state().on && ME.corridor.state().status !== 'loading'); await p.evaluate(() => document.activeElement.blur()); }, 'skipped'],
        ['census detail open', '', async p => { await p.click('#cen-card-1'); await p.evaluate(() => document.activeElement.blur()); }, 'skipped'],
        ['nothing touched', '', async () => {}, 'on']];
      for (const [name, hash, prep, expect] of CASES) {
        const V = await open(browser, { noBoot: true, hash }), p = V.page; await prep(p); await sleep(200);
        const look = () => p.evaluate(() => { const a = document.activeElement, J = ME.journey.state(), C = ME.corridor.state(), N = ME.census.state();
          return { j: [J.choice, J.status], c: [C.on, C.status], open: N.open, focus: a === document.body ? 'BODY' : a.id || a.className, focusVis: a === document.body ? null : a.checkVisibility() }; });
        const before = await look(); await p.addScriptTag({ content: hostSrc }); await sleep(300); const after = await look(), h = await host(p);
        ok(`A8 ${name}: host ${expect}; module state, focus and its visibility unchanged`, h.state === expect && JSON.stringify(before) === JSON.stringify(after), { h, before, after });
        await V.ctx.close();
      }
    }
    // ---------- A9 failures and live names
    if (want('A9')) {
      { const V = await open(browser, { tamper: 'assets/animals/journeys-R1.catalog.json' }), p = V.page;
        await tile(p, S); await p.click('#tgl-' + S); await sleep(2500); await tile(p, 'census');
        const iv = await p.evaluate(() => { const e = document.getElementById('an-integrity'); return { vis: e.checkVisibility(), text: e.textContent.trim().slice(0, 60), inTiles: !!e.closest('.anv-tiles'), retry: !!e.querySelector('button') && e.querySelector('button').checkVisibility() }; });
        ok('A9 journey-list checksum: integrity line with Retry above the tiles, visible with counts chosen', iv.vis && iv.inTiles && iv.retry && /could not be verified/.test(iv.text), iv); await V.ctx.close(); }
      { const V = await open(browser, { failJourney: `assets/animals/${S}-R1.json` }), p = V.page;
        await tile(p, S); await p.click('#tgl-' + S); await p.waitForFunction(() => ['not shown', 'off'].includes(document.querySelector('.an-sw[data-journey="white-shark-sa-118845"] [data-f=sw-state]').textContent.trim()) && !ME.journey.state().listBusy && ME.journey.state().status !== 'loading', null, { timeout: 30000 }).catch(() => {});
        const t1 = await tileOf(p, S);
        const retry = await p.$(`.an-sw[data-journey="${S}"] [data-f=sw-retry]:not([hidden])`);
        if (retry) await retry.click(); await p.waitForFunction(() => ME.journey.state().status === 'ready', null, { timeout: 30000 }).catch(() => {});
        const t2 = await tileOf(p, S);
        ok('A9 journey file fails: tile "not shown" (failure style); after Retry "replay"', t1.meta.endsWith('· not shown') && t1.st === 'fail' && t2.meta.endsWith('· replay') && t2.st === 'active', { t1, t2, retry: !!retry }); await V.ctx.close(); }
      { const V = await open(browser, { fail500: 'assets/animals/mule-deer-east-walker-corridor-R1.manifest.json' }), p = V.page;
        const t = await tileOf(p, 'corridor'); ok('A9 corridor record fails: tile "unavailable" (failure style)', t.meta.endsWith('· unavailable') && t.st === 'fail', t); await V.ctx.close(); }
      { const V = await open(browser, { tamper: 'assets/animals/populations-R1.catalog.json' }), p = V.page;
        const t = await tileOf(p, 'census'); await tile(p, 'census'); const r = await vis(p, '#cen-retry');
        ok('A9 census list fails: tile "Population counts · Census counts · not shown"; Retry visible', t.name === 'Population counts' && t.meta === 'Census counts · not shown' && t.st === 'fail' && r, { t, r }); await V.ctx.close(); }
      { const V = await open(browser, { delay: { 'assets/animals/populations-R1.catalog.json': 3000 }, noWait: true }), p = V.page;
        await p.waitForFunction(() => window.__anv && __anv.state === 'on', null, { timeout: 15000 }).catch(() => {}); const t0 = await tileOf(p, 'census');
        await p.waitForFunction(() => ME.census.state().status === 'ready', null, { timeout: 30000 }).catch(() => {}); await sleep(200); const t1 = await tileOf(p, 'census');
        ok('A9 delayed census: "Population counts · checking" (busy), then the verified title · ready', t0 && t0.name === 'Population counts' && t0.meta === 'Census counts · checking' && t0.st === 'busy' && t1.name === 'African penguin: colony census, 1979 to 2019' && t1.meta === 'Census counts · ready', { t0, t1 }); await V.ctx.close(); }
      { const V = await open(browser, { fail500: 'assets/animals/assessments-R1.json' }), p = V.page; await tile(p, 'census');
        const a = await p.evaluate(() => document.getElementById('as-penguin').textContent.replace(/\s+/g, ' ').trim().slice(0, 120));
        const F = await open(browser, { full: true, fail500: 'assets/animals/assessments-R1.json' }); const af = await F.page.evaluate(() => document.getElementById('as-penguin').textContent.replace(/\s+/g, ' ').trim().slice(0, 120));
        ok('A9 assessment file fails: the released failure text, as ?design=full', a === af && (await host(p)).state === 'on', { a, af }); await V.ctx.close(); await F.ctx.close(); }
      { const V = await open(browser, { noWebGL: true }), p = V.page; await tile(p, S);
        const g = await p.evaluate(() => ({ msg: document.getElementById('an-globe-box').textContent.includes('3-D'), dis: document.getElementById('tgl-white-shark-sa-118845').getAttribute('aria-disabled'), card: document.getElementById('white-shark-sa-118845').checkVisibility() }));
        ok('A9 no WebGL: released 3-D message; switch disabled; tiles still open readings', g.msg && g.dis === 'true' && g.card, g); await V.ctx.close(); }
      { const V = await open(browser, { blockGibs: true }), F = await open(browser, { blockGibs: true, full: true });
        const t = p => p.evaluate(() => document.getElementById('an-backdrop').textContent.trim()); const a = await t(V.page), b = await t(F.page);
        ok('A9 backdrop picture fails: the released backdrop line, as ?design=full', a === b && a.length > 0, { a, b }); await V.ctx.close(); await F.ctx.close(); }
    }
    // ---------- A10 live regions never under a host-hidden ancestor; announcements still produced
    if (want('A10')) {
      const V = await open(browser), p = V.page; const res = [];
      for (const s of [null, Z, 'corridor', 'census']) { if (s) await tile(p, s);
        res.push(await p.evaluate(() => ['an-say', 'cor-say', 'cen-say'].map(id => !document.getElementById(id).closest('.anv-x')).every(Boolean))); if (s) await tile(p, s); }
      await tile(p, Z); await p.click('#tgl-' + Z); await p.waitForFunction(() => ME.journey.state().status === 'ready', null, { timeout: 30000 }); await tile(p, 'census');
      const said = await p.evaluate(() => document.getElementById('an-say').textContent.trim());
      ok('A10 live regions outside host-hidden nodes in every state; switch announcement produced with counts chosen', res.every(Boolean) && said.length > 0, { res, said }); await V.ctx.close();
    }
    // ---------- A11 context: with IntersectionObserver only when its block is in view; without, at startup as released
    if (want('A11')) {
      const ctxReq = log => log.filter(x => /context-R1/.test(x)).length;
      const V = await open(browser); await sleep(1500); const n0 = ctxReq(V.log);
      await tile(V.page, Z); await V.page.evaluate(z => document.getElementById(z + '-context').scrollIntoView(), Z); await sleep(1500); const n1 = ctxReq(V.log);
      ok('A11 IO: no context request until the zebra context block is in view; one after', n0 === 0 && n1 === 1, { n0, n1 }); await V.ctx.close();
      const A = await open(browser, { noIO: true }), R = await open(browser, { noIO: true, released: true }); await sleep(1500);
      ok('A11 no IO: context requested at startup, as released', ctxReq(A.log) === ctxReq(R.log) && ctxReq(A.log) === 1, { v: ctxReq(A.log), r: ctxReq(R.log) }); await A.ctx.close(); await R.ctx.close();
    }
    // ---------- A12 return from another page (emulated persisted pagehide/pageshow)
    if (want('A12')) {
      const V = await open(browser), p = V.page;
      await tile(p, Z); await p.click('#tgl-' + Z); await p.waitForFunction(() => ME.journey.state().status === 'ready', null, { timeout: 30000 });
      await tile(p, 'corridor'); await p.click('#cor-tgl'); await p.waitForFunction(() => ME.corridor.state().on && ME.corridor.state().status === 'shown', null, { timeout: 30000 });
      await p.evaluate(() => { dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })); dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })); }); await sleep(800);
      const m = await mods(p), tz = await tileOf(p, Z), tc = await tileOf(p, 'corridor'), h = await host(p);
      ok('A12 emulated return: journey off, shown corridor stays shown, tiles repainted, chosen tile kept', !m.journey && m.corOn && m.corStatus === 'shown' && tz.meta.endsWith('· off') && tc.meta.endsWith('· shown') && h.sel === 'corridor' && h.state === 'on', { m, tz, tc, h });
      await V.ctx.close();
    }
    // ---------- A13 keyboard: cold pair (straight after load) and settled pair, at four widths and two states
    if (want('A13')) for (const [w, h] of [[1440, 900], [1024, 768], [768, 1024], [390, 844]]) for (const s of [null, Z]) {
      const V = await open(browser, { vp: { width: w, height: h } }); if (s) await tile(V.page, s);
      const c = await pair(V.page); await settlePage(V.page); const k = await pair(V.page);
      const id = `${w}x${h} ${s ? 'zebra' : 'overview'}`, strip = ({ fk, bk, ...r }) => r;
      MEAS[`A13-${w}-${s ? 'zebra' : 'overview'}`] = { cold: strip(c), settled: strip(k) };
      ok(`A13 ${id} cold: both directions complete (${c.forward}/${c.backward}); every forward control also backward; header links both ways; all visible with a focus indicator; BODY never a stop` + (c.addedBackward.length ? `; ${c.addedBackward.length} added by lazy content` : ''),
        c.complete && !c.forwardMissingBackward.length && c.header && !c.invisible.length && !c.noRing.length && !c.body, strip(c));
      ok(`A13 ${id} settled: complete (${k.forward}/${k.backward}), exact reverse, header links, all visible with a focus indicator, BODY never a stop`,
        k.complete && k.exact && k.header && !k.invisible.length && !k.noRing.length && !k.body, strip(k));
      await V.ctx.close();
    }
    // ---------- A13L deterministic lazy arrival: the context answer is delayed so its controls arrive between the passes
    if (want('A13L')) {
      const V = await open(browser, { delay: { 'assets/animals/zebra-botswana-Z3866-context-R1.json': 4000 } }), p = V.page; await tile(p, Z);
      const f = await traverse(p, 'Tab'); const asked = V.log.filter(x => /context-R1/.test(x)).length;
      const fCtx = await p.evaluate(z => !!document.querySelector(`#${z}-context a, #${z}-context summary`), Z);
      await p.waitForFunction(z => !!document.querySelector(`#${z}-context a, #${z}-context summary`), Z, { timeout: 20000 }).catch(() => {}); await sleep(300);
      const cap = HARNESS === 'forward-count-cap' ? f.L.length : HARNESS === 'shortened-reverse' ? f.L.length - 5 : 0;
      const b = await traverse(p, 'Shift+Tab', cap);
      const fk = f.L.map(x => x.k), bk = b.L.map(x => x.k), left = [...bk];
      const missing = fk.filter(k => { const i = left.indexOf(k); if (i < 0) return true; left.splice(i, 1); return false; });
      const header = HEADER.every(hh => bk.some(k => k.includes(hh)));
      MEAS.A13L = { forward: fk.length, backward: bk.length, added: left, asked, contextControlsDuringForward: fCtx };
      ok(`A13L lazy arrival: context requested during the forward pass (${asked}), its controls absent then; backward pass complete with every forward control, all header links and ${left.length} added controls (${fk.length}/${bk.length})`,
        asked === 1 && !fCtx && b.complete && !missing.length && header && left.length > 0, MEAS.A13L);
      await V.ctx.close();
    }
    // ---------- A14 released controls behave as released
    if (want('A14')) {
      const V = await open(browser), p = V.page;
      await tile(p, Z); await p.click('#tgl-' + Z); await p.waitForFunction(() => ME.journey.state().status === 'ready', null, { timeout: 30000 });
      const play = await p.$('#replay-play'); const pl0 = await p.evaluate(() => ME.journey.state().playing); if (play) await play.click(); const pl1 = await p.evaluate(() => ME.journey.state().playing);
      await p.focus('#replay-range'); const i0 = await p.evaluate(() => ME.journey.state().i); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); const i1 = await p.evaluate(() => ME.journey.state().i);
      const det = await p.$('#cor-about details summary'); let opened = null; if (det) { await tile(p, 'corridor'); await det.click(); opened = await p.evaluate(() => document.querySelector('#cor-about details').open); }
      ok('A14 Play/Pause toggles; slider arrow keys step fixes; corridor disclosure opens', !!play && pl0 !== pl1 && i1 !== i0 && opened === true, { pl0, pl1, i0, i1, opened });
      await V.ctx.close();
    }
    // ---------- A14b speed and "Journey area" through the moved controls, with the corridor on, at two widths
    if (want('A14')) {
      const Dz = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/animals/zebra-botswana-Z3866-R1.json'), 'utf8'));
      for (const [w, h] of [[1440, 900], [390, 844]]) {
        const V = await open(browser, { vp: { width: w, height: h } }), p = V.page;
        await tile(p, 'corridor'); await p.click('#cor-tgl'); await p.waitForFunction(() => ME.corridor.state().on && ME.corridor.state().status === 'shown', null, { timeout: 30000 });
        await tile(p, Z); await p.click('#tgl-' + Z); await p.waitForFunction(() => ME.journey.state().status === 'ready', null, { timeout: 30000 });
        const opts = await p.$$eval('#replay-speed option', o => o.map(x => x.value)), cur = await p.$eval('#replay-speed', e => e.value), next = opts.find(v => v !== cur);
        await p.selectOption('#replay-speed', next); await sleep(100);
        const sp = await p.evaluate(() => ME.journey.state().speed);
        const box = { s: Math.min(...Dz.lat.filter(x => x != null)), n: Math.max(...Dz.lat.filter(x => x != null)), w: Math.min(...Dz.lon.filter(x => x != null)), e: Math.max(...Dz.lon.filter(x => x != null)) };
        const cLat = (box.s + box.n) / 2, cLng = (box.w + box.e) / 2;
        await p.evaluate(() => ME.animalsGlobe.raw().pointOfView({ lat: 55, lng: -100, altitude: 2.5 }, 0)); await sleep(300);
        const pov0 = await p.evaluate(() => ME.animalsGlobe.raw().pointOfView());
        await p.click('#replay-goto'); await sleep(2500);
        const pov1 = await p.evaluate(() => ME.animalsGlobe.raw().pointOfView());
        const out1 = await p.evaluate(([la, lo]) => { const g = ME.animalsGlobe.raw(), cv = document.querySelector('#an-globe canvas').getBoundingClientRect(); let out = 0, n = 0;
          for (let i = 0; i < la.length; i += 25) { if (la[i] == null) continue; n++; const c = g.getScreenCoords(la[i], lo[i], 0.004); if (!(c.x >= 0 && c.x <= cv.width && c.y >= 0 && c.y <= cv.height)) out++; } return [out, n]; }, [Dz.lat, Dz.lon]);
        const away = Math.abs(pov0.lat - cLat) > 30, centred = Math.abs(pov1.lat - cLat) <= 2 && Math.abs(pov1.lng - cLng) <= 2;
        const out0 = away ? 'view moved away' : 'not moved';
        const m = await mods(p);
        ok(`A14b ${w}x${h} speed select (moved control) sets the released speed (${cur} -> ${next}); "Journey area" re-centres a view moved away (${pov0.lat.toFixed(0)},${pov0.lng.toFixed(0)} -> ${pov1.lat.toFixed(1)},${pov1.lng.toFixed(1)}) with every sampled fix (${out1[1]}) in the globe box (${out1[0]} out); zebra and corridor unchanged`,
          String(sp) === String(+next) && away && centred && out1[0] === 0 && m.journey === Z && m.jStatus === 'ready' && m.corOn && m.corStatus === 'shown', { cur, next, sp, pov0, pov1, centre: [cLat, cLng], out1, m });
        await V.ctx.close();
      }
    }
    // ---------- A9R Retry recovery through the moved controls (failing-then-good fixtures)
    if (want('A9R')) {
      { const V = await open(browser, { tamperOnce: 'assets/animals/journeys-R1.catalog.json', tamperTimes: 2 }), p = V.page;   // startup list (animals.js) and the first switch press (animals-journey.js)
        await tile(p, S); await p.click('#tgl-' + S); await p.waitForFunction(() => document.getElementById('an-integrity').checkVisibility(), null, { timeout: 15000 }).catch(() => {});
        const before = await p.evaluate(() => document.getElementById('an-integrity').checkVisibility());
        await p.click('#an-integrity-retry'); await p.waitForFunction(() => !document.getElementById('an-integrity').checkVisibility(), null, { timeout: 15000 }).catch(() => {});
        if (await p.evaluate(s => ME.journey.state().choice !== s, S)) await p.click('#tgl-' + S);
        await p.waitForFunction(() => ME.journey.state().status === 'ready', null, { timeout: 30000 }).catch(() => {}); const t = await tileOf(p, S);
        ok('A9R journey list: integrity line Retry (above the tiles) recovers; then the shark replays and its tile reads "replay"', before && !(await p.evaluate(() => document.getElementById('an-integrity').checkVisibility())) && t.meta.endsWith('· replay'), { before, t });
        await V.ctx.close(); }
      { const V = await open(browser, { fail500Once: 'assets/animals/mule-deer-east-walker-corridor-R1.manifest.json' }), p = V.page;
        const t0 = await tileOf(p, 'corridor'); await tile(p, 'corridor'); await p.click('#cor-facts-retry');
        await p.waitForFunction(() => ME.corridor.state().facts === 'ready', null, { timeout: 30000 }).catch(() => {}); await sleep(200);
        const t1 = await tileOf(p, 'corridor'), rec = await p.evaluate(() => document.getElementById('cor-about').checkVisibility() && document.getElementById('cor-about').textContent.trim().length);
        await p.click('#cor-tgl'); await p.waitForFunction(() => ME.corridor.state().status === 'shown', null, { timeout: 30000 }).catch(() => {}); const t2 = await tileOf(p, 'corridor');
        ok('A9R corridor record: "Retry the corridor record" in the inspector recovers (unavailable -> off, record shown); the corridor then switches on (shown)', t0.meta.endsWith('· unavailable') && t1.meta.endsWith('· off') && rec > 100 && t2.meta.endsWith('· shown'), { t0, t1, rec, t2 });
        await V.ctx.close(); }
      { const V = await open(browser, { tamperOnce: 'assets/animals/populations-R1.catalog.json' }), p = V.page;
        const t0 = await tileOf(p, 'census'); await tile(p, 'census'); await p.click('#cen-retry');
        await p.waitForFunction(() => ME.census.state().status === 'ready', null, { timeout: 30000 }).catch(() => {}); await sleep(200);
        const t1 = await tileOf(p, 'census'), charts = await p.evaluate(() => document.querySelectorAll('#cen-grid button').length);
        ok('A9R census (host on): Retry recovers; tile "Population counts · not shown" -> verified title · ready; 22 charts', t0.meta.endsWith('· not shown') && t1.name.startsWith('African penguin') && t1.meta.endsWith('· ready') && charts === 22, { t0, t1, charts });
        await V.ctx.close(); }
      { const V = await open(browser, { tamperOnce: 'assets/animals/populations-R1.catalog.json' }), p = V.page;
        await tile(p, 'census'); await p.focus('#cen-retry'); await p.evaluate(() => __anv.teardown('test'));
        const f = await p.evaluate(() => document.activeElement.id); await p.keyboard.press('Enter');
        await p.waitForFunction(() => ME.census.state().status === 'ready', null, { timeout: 30000 }).catch(() => {}); await sleep(200);
        const r = await p.evaluate(() => ({ st: ME.census.state().status, charts: document.querySelectorAll('#cen-grid button').length, vis: document.getElementById('cen-grid').checkVisibility() }));
        ok('A9R census Retry after retirement (direct teardown): focused, Enter recovers the census on the released page', f === 'cen-retry' && r.st === 'ready' && r.charts === 22 && r.vis, { f, r });
        await V.ctx.close(); }
    }
    // ---------- A15T accessibility tree at 390 px (CDP), overview, zebra chosen, counts chosen
    if (want('A15T')) for (const s of [null, Z, 'census']) {
      const V = await open(browser, { vp: { width: 390, height: 844 } }), p = V.page; if (s) await tile(p, s); await sleep(300);
      const cdp = await V.ctx.newCDPSession(p); await cdp.send('DOM.getDocument', { depth: -1 });
      const { nodes } = await cdp.send('Accessibility.getFullAXTree');
      const byId = new Map(nodes.map(n => [n.nodeId, n])), root = nodes.find(n => !n.parentId), seq = [];
      (function walk(n) { if (!n) return; if (!n.ignored) seq.push(n); (n.childIds || []).forEach(c => walk(byId.get(c))); })(root);
      const role = n => n.role && n.role.value, name = n => (n.name && n.name.value || '').trim();
      const find = (r, re, from = 0) => seq.findIndex((n, i) => i >= from && role(n) === r && re.test(name(n)));
      const want_ = s === null ? [['group', /^Choose what to show$/i], ['heading', /^Animal journeys/i], ['heading', /^Recorded animal journeys$/i], ['StaticText', /^A journey here is a set of positions/i], ['heading', /^Replay time is not today$/i]]
        : s === Z ? [['group', /^Choose what to show$/i], ['switch', /^Plains zebra/i], ['heading', /^Recorded animal journeys$/i], ['StaticText', /^A journey here is a set of positions/i], ['heading', /^Plains zebra, northern Botswana/i], ['heading', /^Replay time is not today$/i]]
        : [['group', /^Choose what to show$/i], ['heading', /^Population counts$/i], ['heading', /^African penguin: conservation assessment$/i]];
      let at = 0; const idx = want_.map(([r, re]) => { const i = find(r, re, at); if (i >= 0) at = i + 1; return i; });
      const tops = []; for (const i of idx) { if (i < 0) { tops.push(null); continue; } const n = seq[i]; let b = n.backendDOMNodeId;
        if (role(n) === 'StaticText') { const pn = byId.get(n.parentId); b = pn && pn.backendDOMNodeId; }
        try { const bm = await cdp.send('DOM.getBoxModel', { backendNodeId: b }); tops.push(Math.round(bm.model.content[1])); } catch (_) { tops.push(null); } }
      const excluded = s === null ? !seq.some(n => role(n) === 'switch') : s === Z ? !seq.some(n => role(n) === 'switch' && /^White shark/.test(name(n))) && find('heading', /^Population counts$/i) < 0 : !seq.some(n => role(n) === 'switch') && find('heading', /^Recorded animal journeys$/i) < 0;
      const live = []; for (const id of ['an-say', 'cor-say', 'cen-say']) { const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: (await cdp.send('DOM.getDocument', { depth: 0 })).root.nodeId, selector: '#' + id });
        const { node } = await cdp.send('DOM.describeNode', { nodeId }); const ax = nodes.find(n => n.backendDOMNodeId === node.backendNodeId);
        const reasons = ax && ax.ignoredReasons ? ax.ignoredReasons.map(r => r.name) : []; const lv = ax && (ax.properties || []).find(q => q.name === 'live');
        live.push({ id, inTree: !!ax, hiddenReason: reasons.filter(r => /notRendered|notVisible|ariaHidden/.test(r)), live: lv && lv.value.value }); }
      const inOrder = idx.every(i => i >= 0) && tops.every((t, i) => t !== null && (i === 0 || t >= tops[i - 1]));
      const liveOk = live.every(l => l.inTree && !l.hiddenReason.length && /polite|assertive/.test(l.live || ''));
      MEAS['A15T-' + (s || 'overview')] = { idx, tops, live, nodes: seq.length };
      ok(`A15T 390 ${s || 'overview'}: accessibility tree has the expected headings, text and controls in visual order; host-hidden content absent; live regions exposed`, inOrder && excluded && liveOk, { idx, tops, excluded, live });
      await V.ctx.close();
    }
    // ---------- A15 reading order equals visual order at 390 px (one column)
    if (want('A15')) {
      const V = await open(browser, { vp: { width: 390, height: 844 } }); await tile(V.page, Z);
      const o = await V.page.evaluate(() => [...document.querySelectorAll('main a[href], main button, main input, main [role=switch]')].filter(e => e.checkVisibility()).map(e => Math.round(e.getBoundingClientRect().top + scrollY)));
      const bad = o.findIndex((t, i) => i && t < o[i - 1] - 30); ok(`A15 (DOM-order proxy, not the accessibility tree) 390: ${o.length} focusable elements in DOM order never jump up the page`, bad < 0, { bad, at: o.slice(Math.max(0, bad - 2), bad + 2) }); await V.ctx.close();
    }
    // ---------- A16 layout; A17 globe box equals released; A18 ?design=full
    if (want('A16') || want('A17') || want('A18')) for (const [w, h] of [[360, 780], [390, 844], [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080]]) {
      const V = await open(browser, { vp: { width: w, height: h } }), F = await open(browser, { vp: { width: w, height: h }, full: true });
      const g = p => p.evaluate(() => { const R = s => { const e = document.querySelector(s); if (!e || !e.checkVisibility()) return null; const r = e.getBoundingClientRect(); return { t: Math.round(r.top + scrollY), b: Math.round(r.bottom + scrollY), w: Math.round(r.width), h: Math.round(r.height) }; };
        return { box: R('#an-globe-box'), tiles: [...document.querySelectorAll('.anv-tile')].map(t => { const r = t.getBoundingClientRect(); return { b: Math.round(r.bottom + scrollY), h: Math.round(r.height) }; }),
          jump: R('.an-toswitches a'), overflow: document.documentElement.scrollWidth > innerWidth, page: document.documentElement.scrollHeight, cls: document.body.className,
          stage: [...document.getElementById('an-stage').children].map(e => e.id || e.className.split(' ')[0]), host: window.__anv ? __anv.state : 'absent' }; });
      const v = await g(V.page), f = await g(F.page); await tile(V.page, Z); const sw = await V.page.evaluate(z => Math.round(document.getElementById('tgl-' + z).getBoundingClientRect().bottom + scrollY), Z);
      MEAS[`A16-${w}x${h}`] = { box: v.box, tilesTop: v.tiles.length ? v.tiles[0].b - v.tiles[0].h : null, tilesBottom: v.tiles.length ? Math.max(...v.tiles.map(t => t.b)) : null, jump: v.jump, chosenSwitchBottom: sw, page: v.page, releasedPage: f.page };
      if (want('A16')) ok(`A16 ${w}x${h} tiles >=44 px, no overflow` + (w >= 1024 ? ', all tiles on the first screen' : '') + (w >= 1280 ? ', chosen switch on the first screen' : '') + (w <= 900 ? ', phone link where released' + (w === 390 ? ' and on the first screen' : '') : ''),
        v.tiles.length === 6 && v.tiles.every(t => t.h >= 44) && !v.overflow && (w < 1024 || Math.max(...v.tiles.map(t => t.b)) <= h) && (w < 1280 || sw <= h) && (w > 900 || (v.jump && f.jump && v.jump.t === f.jump.t && (w !== 390 || v.jump.b <= h))), MEAS[`A16-${w}x${h}`]);
      if (want('A17')) ok(`A17 ${w}x${h} globe box equals released (${v.box && v.box.w}x${v.box && v.box.h} at ${v.box && v.box.t})`, JSON.stringify(v.box) === JSON.stringify(f.box), { v: v.box, f: f.box });
      if (want('A18')) ok(`A18 ${w}x${h} ?design=full: no host, no class, released stage`, f.host === 'absent' && !/anv-on/.test(f.cls) && f.stage.join() === 'an-globe-col,an-panel,cor-panel', f);
      await V.ctx.close(); await F.ctx.close();
    }
    // ---------- A19 fail-closed; A20 retirement restores and recovers focus (tiles and original controls)
    if (want('A19') || want('A20')) {
      const released = p => p.evaluate(() => ({ stage: [...document.getElementById('an-stage').children].map(e => e.id || e.className.split(' ')[0]).join(), x: document.querySelectorAll('.anv-x,.anv-tile,.anv-read').length, on: document.body.classList.contains('anv-on'),
        jump: document.querySelector('.an-toswitches a').getAttribute('href'), doc: document.querySelector('.an-doc').parentElement.tagName, say: document.getElementById('an-say').parentElement.id, host: window.__anv ? __anv.state : 'absent' }));
      const isReleased = r => r.stage === 'an-globe-col,an-panel,cor-panel' && !r.x && !r.on && r.jump === '#an-panel' && r.doc === 'MAIN' && r.say === 'an-panel';
      if (want('A19')) {
        for (const [name, o] of [['SRI mismatch (JS)', { sriWrong: JS }], ['SRI mismatch (CSS)', { sriWrong: CSS }], ['host file missing', { missing: JS }], ['throw during start', { faults: true, fault: 'start' }]]) {
          const V = await open(browser, o); const r = await released(V.page);
          ok(`A19 ${name}: released page (host ${r.host})`, isReleased(r) && ['absent', 'retired'].includes(r.host), r); await V.ctx.close(); }
        const V = await open(browser, { faults: true, fault: 'later' }), p = V.page;
        await tile(p, Z); await p.click('#tgl-' + Z); await p.waitForFunction(() => ME.journey.state().status === 'ready', null, { timeout: 30000 });
        const m0 = await mods(p); await p.evaluate(() => { document.body.dataset.anvFault = 'now'; }); await p.click('.anv-tile[data-s=census]').catch(() => {});
        await p.evaluate(() => { document.querySelector('#an-panel [data-f=sw-state]').append(''); document.getElementById('cen-title').append(' '); }); await sleep(400);
        const r = await released(p), m1 = await mods(p);
        ok('A19 later callback fault: retired to the released page; module state as the modules left it', r.host === 'retired' && isReleased(r) && m1.journey === m0.journey && m1.jStatus === m0.jStatus, { r, m0, m1 }); await V.ctx.close();
      }
      if (want('A20')) {
        const F = await open(browser, { full: true }); const shape = p => p.evaluate(() => [...document.querySelectorAll('main *')].map(e => `${e.tagName}#${e.id}.${(e.getAttribute('class') || '').replace(/\banv-x\b/, '').trim()}${e.hidden ? '[h]' : ''}`).join('\n'));
        const fShape = await shape(F.page); await F.ctx.close();
        const V = await open(browser); await tile(V.page, 'corridor'); await V.page.focus('.anv-tile[data-s=corridor]'); await V.page.evaluate(() => __anv.teardown('test'));
        const r = await released(V.page), vShape = await shape(V.page), fo = await V.page.evaluate(() => document.activeElement.id);
        ok('A20 retirement: DOM shape equals ?design=full in the same module state; focus from a tile goes to its released switch', isReleased(r) && vShape === fShape && fo === 'cor-tgl', { r, fo, diff: vShape === fShape ? 0 : vShape.split('\n').findIndex((l, i) => l !== fShape.split('\n')[i]) });
        await V.ctx.close();
        // original moved controls keep focus and work after retirement
        const cases = [['journey switch', async p => { await tile(p, S); await p.focus('#tgl-' + S); }, 'tgl-' + S, async p => { await p.keyboard.press('Space'); await p.waitForFunction(s => ME.journey.state().choice === s, S, { timeout: 30000 }); return true; }],
          ['corridor switch', async p => { await tile(p, 'corridor'); await p.focus('#cor-tgl'); }, 'cor-tgl', async p => { await p.keyboard.press('Space'); await p.waitForFunction(() => ME.corridor.state().on, null, { timeout: 30000 }); return true; }],
          ['census chart button', async p => { await tile(p, 'census'); await p.focus('#cen-card-2'); }, 'cen-card-2', async p => { await p.keyboard.press('Enter'); await sleep(300); return (await mods(p)).open === 2; }],
          ['open census detail', async p => { await tile(p, 'census'); await p.click('#cen-card-1'); await sleep(300); }, null, async p => { await p.keyboard.press('Escape'); await sleep(300); return (await mods(p)).open === -1 && await p.evaluate(() => document.activeElement.id) === 'cen-card-1'; }]];
        for (const [name, prep, want_, use] of cases) {
          const V2 = await open(browser), p = V2.page; await prep(p); const f0 = await p.evaluate(() => document.activeElement.id);
          await p.evaluate(() => __anv.teardown('test')); await sleep(200);
          const f1 = await p.evaluate(() => ({ id: document.activeElement.id, vis: document.activeElement.checkVisibility() })); const used = await use(p).catch(() => false);
          ok(`A20 ${name}: still focused and visible after retirement, and usable`, (want_ ? f1.id === want_ : f1.id === f0) && f1.vis && used, { f0, f1, used }); await V2.ctx.close();
        }
        { const V3 = await open(browser, { tamper: 'assets/animals/populations-R1.catalog.json' }), p = V3.page; await tile(p, 'census'); await p.focus('#cen-retry'); await p.evaluate(() => __anv.teardown('test'));
          const f1 = await p.evaluate(() => ({ id: document.activeElement.id, vis: document.activeElement.checkVisibility() }));
          ok('A20 census Retry: still focused and visible after retirement', f1.id === 'cen-retry' && f1.vis, f1); await V3.ctx.close(); }
      }
    }
    // ---------- A21 the host requests nothing and starts no timer
    if (want('A21')) {
      const V = await open(browser), p = V.page; for (const s of [Z, 'corridor', 'census', null]) if (s) await tile(p, s); await sleep(500);
      const h = await p.evaluate(() => ({ t: window.__hostTimers, f: window.__hostFetch })); const viewerReq = V.log.filter(x => /animals-viewer/.test(x)).length;
      ok('A21 host-attributed fetches 0, timers 0; only its two files requested for it', h.t === 0 && h.f === 0 && viewerReq === 2, { h, viewerReq }); await V.ctx.close();
    }
    // ---------- A22 byte caps; every other served file byte-identical to main
    if (want('A22')) {
      const js = served(ROOT, JS, {}).length, css = served(ROOT, CSS, {}).length, grow = fs.statSync(path.join(ROOT, 'animals.html')).size - fs.statSync(path.join(REL, 'animals.html')).size;
      ok(`A22 caps: ${JS} ${js} <= 12000, ${CSS} ${css} <= 4000, animals.html +${grow} <= 1100`, js <= 12000 && css <= 4000 && grow <= 1100, { js, css, grow });
      const isRecord = f => /^(docs|reviews|phase1)\//.test(f) || ['STATUS.md', 'HANDOVER.md', 'START-HERE.md', 'REGISTER.md'].includes(f);
      const files = execFileSync('git', ['-C', ROOT, 'ls-files', '-co', '--exclude-standard']).toString().trim().split('\n').filter(f => f && !isRecord(f));
      const changed = files.filter(f => !fs.existsSync(path.join(REL, f)) || !fs.readFileSync(path.join(REL, f)).equals(fs.readFileSync(path.join(ROOT, f))));
      const gone = execFileSync('git', ['-C', ROOT, 'ls-tree', '-r', '--name-only', REL_COMMIT]).toString().trim().split('\n').filter(f => f && !isRecord(f) && !fs.existsSync(path.join(ROOT, f)));
      changed.push(...gone);
      ok(`A22 served files changed against main: only ${changed.join(', ')}`, changed.sort().join() === ['animals-viewer.css', 'animals-viewer.js', 'animals.html'].join(), changed);
      MEAS.A22 = { js, css, grow };
    }
  } finally { await browser.close(); fs.rmSync(REL, { recursive: true, force: true }); }
  if (process.env.MEAS_OUT) fs.writeFileSync(process.env.MEAS_OUT, JSON.stringify(MEAS, null, 1));
  console.log(`\n${pass} passed, ${fail} failed${B ? ' (BREAK=' + B + ', must fail ' + BREAKS[B][1] + ')' : ''}${failed.length ? '\nfailed sections: ' + [...new Set(failed)].join(' ') : ''}`);
  process.exit(fail ? 1 : 0);
})();
