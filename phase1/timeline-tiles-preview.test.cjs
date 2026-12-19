/* Timeline viewer (tiles host) preview suite: TIMELINE-LAYOUT-ASSESSMENT rev 2 §3.7 and §8.1 (K1–K16), with GPT's rev 2
 * recheck clarifications (exact fragment/state kept by internal exposure; K3/K4 modes for D3(d); modal sheet keeps the tiles
 * inert; a hook throwing after activation tears the host down fully, then released Back and "Changed in …" still work).
 * Real timeline.html / timeline.js / timeline-tiles.{js,css} / style.css served from ROOT through Playwright routes (no server);
 * the hub catalogue is answered with the committed tl-2026-11-R4 bytes; Google Fonts and every other host are aborted.
 * Run:  NODE_PATH=/opt/npm-tools/node_modules node phase1/timeline-tiles-preview.test.cjs [ROOT]
 *   ROOT defaults to this tree. Negative control: ROOT = an exact export of main (no host): every [H] assertion must fail,
 *   [R] assertions report released behaviour and are expected to pass there.
 *   BREAK=<name> serves a weakened host or module (SRI recomputed); each must fail its named assertion (see BREAKS).
 * Modes (D3(d)): 1440 = side panel, 1024 and 768 = inline above the list, 600 and 390 = modal sheet. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const crypto = require('crypto');
const ROOT = path.resolve(process.argv[2] || path.join(__dirname, '..')), BREAK = process.env.BREAK || '';
const BASE = 'http://127.0.0.1:8899', HUB = 'https://mother-earth.chadoberholzer.workers.dev';
const CAT = fs.readFileSync(path.join(ROOT, 'phase1/timeline/catalogue/tl-2026-11-R4.json'));
const HOST = fs.existsSync(path.join(ROOT, 'timeline-tiles.js'));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.json': 'application/json' };
const BREAKS = {   // name: [file, from, to] edits; the assertion each must fail is named in the comment
  'no-tile-merge': [['timeline-tiles.js', "try { history.replaceState(sameState(t), '', keep); } catch (_) {}", ''], ['timeline-tiles.js', "try { history.replaceState(sameState(cur), '', location.href); } catch (_) {}", '']],   // K7 previous list after Back
  'no-sync': [['timeline-tiles.js', "sync(st) { if (!dead", "sync(st) { return; if (!dead"]],   // K7 previous list after Back
  'no-expose-opener': [['timeline.js', "hide(ex(openers.get(k)) || backTarget(id))", "hide(openers.get(k) || backTarget(id))"]],   // K4 transition 5 exact opener
  'no-expose-reveal': [['timeline.js', "function reveal(rec) { ex(rec);", "function reveal(rec) {"]],   // K7 record visible and focused
  'inline-hides-list': [['timeline-tiles.css', "body.tv-on .detail.tlinline[hidden]{display:none}", "body.tv-on .detail.tlinline[hidden]{display:none}body.tv-on .tv-viewer:has(.detail.tlinline:not([hidden])) .tv-lists{display:none}"]],   // K4 inline exact opener
  'sheet-in-main': [['timeline-tiles.js', "if (mode === 'inline') {", "if (mode !== 'panel') {"]],   // K5 sheet not inert
  'teardown-no-reapply': [['timeline-tiles.js', "try { if (W.MeTimeline) W.MeTimeline.reapply(); } catch (_) {}", ""]],   // K11 released mode after hook fault
  'tile-moves-window': [['timeline-tiles.js', "  cur = t;\n", "  cur = t; if (how.focus) { const p = D.querySelector('[data-preset=\"earth\"]'); if (p) p.click(); }\n"]],   // K2 window unchanged
  'copy-section': [['timeline-tiles.js', "for (const id of IDS) move($(id), lists);", "for (const id of IDS) { lists.appendChild($(id).cloneNode(true)); move($(id), lists); }"]],   // K1 each id once
  'reorder-axis': [['timeline-tiles.js', "move(wrap, view.querySelector('.tv-stage'));", "move(wrap, view.querySelector('.tv-stage')); wrap.appendChild(wrap.querySelector('p'));"]],   // K1 axis section order
  'stale-full': [['timeline-tiles.js', "const updFull = () => { const a = $('tv-full'); if (a) a.setAttribute('href', fullUrl()); };", "const updFull = () => {};"]],   // K12
  'axis-off-one': [['timeline-tiles.js', "axis(a) { if (dead) return;", "axis(a) { if (true) return;"]],   // K10 all four lists
  'short-label': [['timeline-tiles.js', "  W.ME_TL = HOOKS;\n", "  W.ME_TL = HOOKS; for (const b of D.querySelectorAll('[data-preset=\"recent\"]')) b.textContent = 'Last 400k';\n"]],   // K15 labels
  'place-cached-inl': [['timeline.js', "  if (!window.ME_TL) inl = false;", '']],   // K11 place() faults: released panel/sheet after the whole call (GPT preview R1)
  'expose-rewrites-url': [['timeline-tiles.js', "const t = listOf(node); if (t) select(t, { merge: true });", "const t = listOf(node); if (t) select(t, { merge: true, url: location.pathname + '#' + t });"]],   // clarification 1 fragment kept
};
const FILES = {};
const file = f => { if (!(f in FILES)) { const p = path.join(ROOT, f); FILES[f] = fs.existsSync(p) && fs.statSync(p).isFile() ? fs.readFileSync(p) : null; } return FILES[f]; };
if (BREAK) { const b = BREAKS[BREAK]; if (!b) { console.log('FAIL  unknown break ' + BREAK); process.exit(1); }
  for (const [f, a, z] of b) { const s = String(file(f)); if (!s.includes(a)) { console.log('FAIL  break did not apply: ' + BREAK + ' (' + f + ')'); process.exit(1); } FILES[f] = Buffer.from(s.replace(a, z)); }
  const sri = f => 'sha384-' + crypto.createHash('sha384').update(file(f)).digest('base64');
  let h = String(file('timeline.html'));
  h = h.replace(/(timeline-tiles\.css\?v=\d+';c\.integrity=')sha384-[A-Za-z0-9+/=]+/, (m, a) => a + sri('timeline-tiles.css')).replace(/(timeline-tiles\.js\?v=\d+';s\.integrity=')sha384-[A-Za-z0-9+/=]+/, (m, a) => a + sri('timeline-tiles.js'));
  FILES['timeline.html'] = Buffer.from(h); }
let pass = 0, fail = 0; const TAG = { H: [0, 0], R: [0, 0] }, MEAS = {};
const ok = (tag, n, c, got) => { TAG[tag][c ? 0 : 1]++; if (process.env.LIST) console.log(`${c ? 'pass' : 'fail'}  [${tag}] ${n}`); if (c) pass++; else { fail++; console.log(`FAIL  [${tag}] ${n}${got !== undefined ? '\n      got: ' + JSON.stringify(got).slice(0, 400) : ''}`); } };
for (const ev of ['uncaughtException', 'unhandledRejection']) process.on(ev, e => { console.log('FAIL  suite stopped on an error: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); process.exit(1); });

(async () => {
  const b = await chromium.launch();
  // open the page at a width; o.cat: catalogue response ('503' | 'bad' | 'abort'); o.edit: [file, from, to] served edits for one context
  const mk = async (w, q = '', o = {}) => {
    const ctx = await b.newContext({ viewport: { width: w, height: w <= 720 ? 844 : 900 }, reducedMotion: 'reduce' });
    const reqs = [], errs = [];
    await ctx.route('**/*', async r => {
      const u = r.request().url(); reqs.push(u);
      if (u.startsWith(HUB + '/catalogue/timeline/')) { if (o.catDelay) await new Promise(z => setTimeout(z, o.catDelay)); if (o.cat === 'abort') return r.abort(); return r.fulfill({ status: o.cat === '503' ? 503 : 200, body: o.cat === 'bad' ? Buffer.concat([CAT, Buffer.from(' ')]) : CAT, headers: { 'access-control-allow-origin': '*' } }); }
      if (!u.startsWith(BASE)) return r.abort();
      const f = decodeURIComponent(new URL(u).pathname.slice(1));
      let by = file(f); if (o.drop && o.drop.includes(f)) by = null;
      if (by && o.edit) for (const [ef, a, z] of o.edit) if (ef === f) by = Buffer.from(String(by).split(a).join(z));
      if (by && f === 'timeline.html' && o.edit && !o.keepSri && o.edit.some(e => /^timeline-tiles\./.test(e[0]))) {   // a served host edit gets its own SRI (unless the SRI case)
        const sri = g => { let x = file(g); for (const [ef, a, z] of o.edit) if (ef === g) x = Buffer.from(String(x).split(a).join(z)); return 'sha384-' + crypto.createHash('sha384').update(x).digest('base64'); };
        by = Buffer.from(String(by).replace(/(timeline-tiles\.css\?v=\d+';c\.integrity=')sha384-[A-Za-z0-9+/=]+/, (m, a) => a + sri('timeline-tiles.css')).replace(/(timeline-tiles\.js\?v=\d+';s\.integrity=')sha384-[A-Za-z0-9+/=]+/, (m, a) => a + sri('timeline-tiles.js'))); }
      if (!by) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ status: 200, body: by, headers: { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' } });
    });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(String(e)));
    await p.goto(BASE + '/timeline.html' + q);
    await p.waitForFunction(() => window.__tvTiles || window.__tvDead || !document.querySelector('script[src^="timeline.js"]') || document.readyState === 'complete', null, { timeout: 15000 });
    if (!o.catDelay) await p.waitForFunction(() => window.TL_AXIS && window.TL_AXIS.state !== 'pending', null, { timeout: 15000 }).catch(() => {});
    await p.waitForTimeout(150);
    return { ctx, p, reqs, errs };
  };
  const S = p => p.evaluate(() => {
    const d = document.getElementById('detail'), a = document.activeElement;
    const shown = ['dated', 'finds', 'shelf', 'changes'].filter(id => { const s = document.getElementById(id); return s && !s.hidden && s.offsetParent; });
    const inertAnc = n => { for (let x = n; x; x = x.parentElement) if (x.inert) return true; return false; };
    return { tile: window.__tvTiles && !window.__tvDead ? window.__tvTiles.state().tile : null, shown, len: history.length, st: history.state, hash: location.hash,
      dcls: d ? d.className : null, dhid: d ? d.hidden : null, dpar: d ? (d.parentNode.id || d.parentNode.tagName) : null, focus: a && (a.id || a.tagName), fhref: a && a.getAttribute && a.getAttribute('href'),
      fvis: !!(a && a.offsetParent), view: window.TL_AXIS && window.TL_AXIS.view, inertBody: [...document.body.children].filter(n => n.inert).map(n => n.id || n.tagName),
      dInert: d ? inertAnc(d) : null, tilesInert: (() => { const t = document.querySelector('.tv-tile'); return t ? inertAnc(t) : null; })(), locked: document.documentElement.classList.contains('locked'),
      dopen: document.body.classList.contains('dopen'), full: (document.getElementById('tv-full') || {}).getAttribute ? document.getElementById('tv-full').getAttribute('href') : null,
      dead: window.__tvDead || null, ME: !!window.ME_TL, nDetail: document.querySelectorAll('#detail').length, tv: document.querySelectorAll('[id^="tv-"],.tv-viewer,.tv-bar').length };
  });
  const tile = async (p, v) => { await p.click(`.tv-tile[data-v="${v}"]`, { timeout: HOST ? 30000 : 1500 }).catch(() => ok('H', 'tile reachable: ' + v, false)); await p.waitForTimeout(60); };
  const back = async p => { await p.goBack({ waitUntil: 'commit' }).catch(() => {}); await p.waitForTimeout(250); };
  const fwd = async p => { await p.goForward({ waitUntil: 'commit' }).catch(() => {}); await p.waitForTimeout(250); };
  const openMark = async (p, id) => { await p.click(`#axis a.mk[data-entry="${id}"]`, { timeout: 5000 }).catch(() => ok('R', 'mark reachable: ' + id, false)); await p.waitForTimeout(250); };
  const close = async p => { await p.click('#d-close', { timeout: 3000 }).catch(() => ok('R', 'Close button reachable', false)); await p.waitForTimeout(250); };
  const openMarkSafe = openMark;
  const ids = p => p.evaluate(() => { const c = {}; for (const n of document.querySelectorAll('[id]')) c[n.id] = (c[n.id] || 0) + 1; return Object.entries(c).filter(([, n]) => n > 1).map(([i]) => i); });
  const axisOrder = p => p.evaluate(() => [...document.getElementById('axis-wrap').children].map(n => n.tagName + '#' + (n.id || n.className)).join(','));
  const labels = p => p.evaluate(() => [...document.querySelectorAll('#axis .tbar button, #axis .tbar .tlist')].map(x => x.textContent));
  const tabHtml = (await (async () => { const { ctx, p } = await mk(1440, '?design=full'); const r = { order: await axisOrder(p), labels: await labels(p), len: await p.evaluate(() => history.length) }; await ctx.close(); return r; })());

  // ---------- K1 default view, requests, ids, axis order (1440)
  { const full = await mk(1440, '?design=full'); const fullReqs = full.reqs.filter(u => u.startsWith(BASE)).map(u => new URL(u).pathname).sort(); await full.ctx.close();
    const { ctx, p, reqs, errs } = await mk(1440); const s = await S(p);
    ok('H', 'K1 host started, default list Mass extinctions, only it shown', s.tile === 'dated' && s.shown.join() === 'dated' && !s.dead, s);
    ok('R', 'K1 axis drawn after the catalogue', await p.evaluate(() => TL_AXIS.state) === 'on');
    const cat = reqs.filter(u => u.startsWith(HUB)).length; ok('R', 'K1 exactly one catalogue request', cat === 1, cat);
    const mine = reqs.filter(u => u.startsWith(BASE)).map(u => new URL(u).pathname).sort();
    const extra = mine.filter(x => !fullReqs.includes(x)), missing = fullReqs.filter(x => !mine.includes(x));
    ok('H', 'K1 requests = released (?design=full) + timeline-tiles.css + timeline-tiles.js', extra.join() === '/timeline-tiles.css,/timeline-tiles.js' && !missing.length, { extra, missing });
    MEAS.requests = { released_same_origin: fullReqs.length, viewer_same_origin: mine.length, catalogue: cat, extra };
    ok('R', 'K1 each id once (no copied section)', (await ids(p)).length === 0, await ids(p));
    ok('R', 'K1 axis section order equals the released page', await axisOrder(p) === tabHtml.order, [await axisOrder(p), tabHtml.order]);
    ok('R', 'K1 no page errors', errs.length === 0, errs);
    // K2 tile selection
    const v0 = s.view, l0 = s.len; await tile(p, 'finds'); const s2 = await S(p);
    ok('H', 'K2 tile: list shown, aria-current, hash #finds, focus on its heading', s2.shown.join() === 'finds' && s2.hash === '#finds' && s2.focus === 'finds-h' && await p.evaluate(() => document.querySelector('.tv-tile[data-v="finds"]').getAttribute('aria-current')) === 'true', s2);
    ok('H', 'K2 tile: no history entry; state gains tile', s2.len === l0 && s2.st && s2.st.tile === 'finds', s2);
    ok('R', 'K2 window unchanged by a tile', JSON.stringify(s2.view) === JSON.stringify(v0), [v0, s2.view]);
    const n0 = reqs.length; await tile(p, 'changes'); await p.click('[data-act="older"]'); await p.click('[data-act="in"]'); await p.waitForTimeout(300);
    ok('R', 'K16 no request on tile, pan or zoom', reqs.length === n0, reqs.slice(n0));
    await ctx.close(); }

  // ---------- K3 open from a mark: panel at 1440, inline at 1024 (D3(d)); Close -> mark; window restored
  for (const w of [1440, 1024]) {
    const { ctx, p, reqs } = await mk(w); await p.click('[data-act="out"]'); await p.waitForTimeout(250);
    const v0 = (await S(p)).view; const n0 = reqs.length;
    await openMark(p, 'e-big5-end-cretaceous'); const s = await S(p);
    const mode = w >= 1200 ? 'tlpanel' : 'tlinline';
    ok(w >= 1200 ? 'R' : 'H', `K3 ${w}: opens as ${mode}, heading focused`, s.dcls.includes(mode) && s.focus === 'e-big5-end-cretaceous-h', s);
    if (w < 1200) { const below = await p.evaluate(() => { const d = document.getElementById('detail'), l = document.querySelector('.tv-lists'); return !!(l && l.offsetParent && (d.compareDocumentPosition(l) & 4)); });
      ok('H', 'K3 1024: inline in the viewer above the list, list still rendered; no inert, no lock, no panel margin', s.dpar === 'tv-read' && below && !s.inertBody.length && !s.locked && !s.dopen, s); }
    else ok('R', 'K3 1440: panel is a direct child of <body>', s.dpar === 'BODY', s);
    const img = reqs.slice(n0).filter(u => !/\.jpg|\.png|\.webp/.test(u)); ok('R', `K16 ${w}: opening requests only the story image`, img.length === 0, img);
    await close(p); const c = await S(p);
    ok('R', `K3 ${w}: Close returns focus to the mark and restores the window`, c.focus === '' + c.focus && await p.evaluate(() => document.activeElement.matches('#axis a.mk[data-entry="e-big5-end-cretaceous"]')) && JSON.stringify(c.view) === JSON.stringify(v0), [c, v0]);
    await ctx.close(); }

  // ---------- K4 card-opener return, every mode; tile switch while open (panel and inline); shortcut; phone modal keeps tiles inert
  for (const w of [1440, 1024, 768, 390]) {
    const phone = w <= 720, { ctx, p } = await mk(w);
    await tile(p, 'finds'); const cardSel = '#card-f-omo-1 .ctitle a';
    const isCard = () => p.evaluate(s => document.activeElement === document.querySelector(s), cardSel);
    await p.click(cardSel); await p.waitForTimeout(250); let s = await S(p);
    ok(phone || w >= 1200 ? 'R' : 'H', `K4 ${w}: opened from the card (${phone ? 'sheet' : w >= 1200 ? 'panel' : 'inline'})`, !s.dhid && s.dcls.includes(phone ? 'tlsheet' : w >= 1200 ? 'tlpanel' : 'tlinline'), s);
    if (phone) ok('H', `K4 ${w}: tiles are inert behind the modal sheet`, s.tilesInert === true && !s.dInert, s);
    await close(p); ok('R', `K4 ${w} (a): Close -> exact card title focused`, await isCard(), await S(p));
    await p.click(cardSel); await p.waitForTimeout(250); await back(p); ok('R', `K4 ${w} (b): Back -> exact card title focused`, await isCard(), await S(p));
    if (!phone) {
      await p.click(cardSel); await p.waitForTimeout(250); const lOpen = (await S(p)).len;
      await tile(p, 'changes'); s = await S(p);
      ok('H', `K4 ${w} (c): tile while open: list changes, focus on its heading, entry still open, no history entry`, s.shown.join() === 'changes' && s.focus === 'changes-h' && !s.dhid && s.len === lOpen && s.hash === '#f-omo-1', s);
      await back(p); s = await S(p); ok('H', `K4 ${w} (c): Back -> Humans list shown and the exact card focused`, s.shown.join() === 'finds' && await isCard(), s);
      await fwd(p); s = await S(p); ok('R', `K4 ${w} (d): Forward reopens the entry, heading focused`, !s.dhid && s.focus === 'f-omo-1-h', s);
      await back(p); ok('R', `K4 ${w} (d): Back again -> exact card focused`, await isCard(), await S(p));
    }
    await tile(p, 'shelf'); const sc = '#card-e-pliny-ep-6-16 a.sc[data-x="conv"]';
    await p.click(sc); await p.waitForTimeout(250); s = await S(p);
    ok('R', `K4 ${w}: shortcut opens Pliny with its conversion expander open`, !s.dhid && await p.evaluate(() => !document.querySelector('#e-pliny-ep-6-16-conv .xb').hidden), s);
    await close(p); ok('R', `K4 ${w}: Close -> the exact shortcut focused`, await p.evaluate(s => document.activeElement === document.querySelector(s), sc), await S(p));
    await ctx.close(); }
  // transition 5: direct link, card control used while open, tile switched, then ✕ (no popstate: expose before the opener test)
  { const { ctx, p } = await mk(1440, '#e-pliny-ep-6-16'); let s = await S(p);
    ok('R', 'K4 t5: direct link opens the entry, heading focused', !s.dhid && s.focus === 'e-pliny-ep-6-16-h', s);
    ok('H', 'K4 t5: direct link selects the list holding its card', s.tile === 'shelf', s);
    await tile(p, 'dated'); await p.click('#card-e-big5-end-permian .ctitle a'); await p.waitForTimeout(250);
    await tile(p, 'shelf'); await close(p); s = await S(p);
    ok('H', 'K4 t5: ✕ after a direct link -> Dated entries list exposed and the exact card focused', s.shown.join() === 'dated' && await p.evaluate(() => document.activeElement === document.querySelector('#card-e-big5-end-permian .ctitle a')), s);
    ok('R', 'K4 t5: fragment cleared (released)', s.hash === '', s);
    ok('H', 'K4 t5: a state without tile does not reset the list to the default', s.tile === 'dated', s);
    await ctx.close(); }

  // ---------- K5 resize across modes with an entry open
  { const { ctx, p } = await mk(768); await openMark(p, 'e-big5-end-permian');
    const want = { 768: ['tlinline', 'tv-read'], 600: ['tlsheet', 'BODY'], 1024: ['tlinline', 'tv-read'], 1440: ['tlpanel', 'BODY'] };
    for (const w of [768, 600, 1024, 1440, 768]) { await p.setViewportSize({ width: w, height: w <= 720 ? 844 : 900 }); await p.waitForTimeout(200); const s = await S(p);
      const okMode = s.dcls.includes(want[w][0]) && s.dpar === want[w][1] && s.nDetail === 1;
      ok(w === 600 || w === 1440 ? 'R' : 'H', `K5 resize to ${w}: ${want[w][0]} in ${want[w][1]}, one #detail`, okMode, s);
      if (w <= 720) ok('R', `K5 ${w}: sheet modal, page behind inert, the sheet itself not inert`, s.inertBody.length > 0 && s.dInert === false && s.locked, s);
      else ok('R', `K5 ${w}: no inert left anywhere, no scroll lock`, !s.inertBody.length && !s.dInert && !s.locked, s); }
    await ctx.close(); }

  // ---------- K6 phone sheet (390): modal, Tab kept inside, Esc and handle close to the opener
  { const { ctx, p } = await mk(390); await openMark(p, 'e-big5-end-triassic'); let s = await S(p);
    ok('R', 'K6 sheet: dialog, aria-modal', await p.evaluate(() => { const d = document.getElementById('detail'); return d.getAttribute('role') === 'dialog' && d.getAttribute('aria-modal') === 'true'; }), s);
    let inside = true; for (let i = 0; i < 25; i++) { await p.keyboard.press('Tab'); inside = inside && await p.evaluate(() => document.getElementById('detail').contains(document.activeElement)); }
    ok('R', 'K6 sheet: Tab stays inside', inside);
    await p.keyboard.press('Escape'); await p.waitForTimeout(250);
    ok('R', 'K6 sheet: Esc closes, focus on the mark', await p.evaluate(() => document.activeElement.matches('#axis a.mk[data-entry="e-big5-end-triassic"]')), await S(p));
    await openMark(p, 'e-big5-end-triassic'); await p.click('#d-handle'); await p.waitForTimeout(250);
    ok('R', 'K6 sheet: handle closes, focus on the mark, no inert left', await p.evaluate(() => document.activeElement.matches('#axis a.mk[data-entry="e-big5-end-triassic"]')) && !(await S(p)).inertBody.length);
    await ctx.close(); }

  // ---------- K7 "Changed in …" in panel, inline and sheet; Back, Forward, Back; exact fragment and state; history length as released
  const relLen = {};
  for (const q of ['?design=full', '']) for (const w of [1440, 1024, 768, 390]) {
    if (q && !HOST) continue;
    const { ctx, p } = await mk(w, q); const host = !q;
    await p.click('[data-act="out"]'); await p.waitForTimeout(250);
    await openMark(p, 'e-big5-end-cretaceous'); const before = await S(p);
    await p.click('a[data-change="change-tl-2026-11-R3-1"]'); await p.waitForTimeout(250); let s = await S(p);
    const recOk = await p.evaluate(() => { const r = document.getElementById('change-tl-2026-11-R3-1'); return document.activeElement === r && !!r.offsetParent; });
    const lens = [s.len];
    if (!host) { await back(p); lens.push((await S(p)).len); await fwd(p); await back(p); relLen[w] = lens; await ctx.close(); continue; }
    ok('R', `K7 ${w}: record visible and focused`, recOk, s);
    ok('H', `K7 ${w}: What changed list shown, exact #change fragment and released jump state kept`, s.shown.join() === 'changes' && s.hash === '#change-tl-2026-11-R3-1' && s.st && s.st.change === 'change-tl-2026-11-R3-1' && s.st.from && s.st.tile === 'changes', s);
    ok('R', `K7 ${w}: ${w <= 720 ? 'sheet closed visually' : 'entry stays open'}`, w <= 720 ? s.dhid : !s.dhid, s);
    ok('H', `K7 ${w}: full-page link carries the #change fragment`, (s.full || '').endsWith('design=full#change-tl-2026-11-R3-1'), s);
    await p.evaluate(() => { window.__atFocus = null; document.addEventListener('focusin', e => { if (e.target.id === 'e-big5-end-cretaceous-chg-tl-2026-11-R3-1' && window.__atFocus === null) window.__atFocus = window.__tvTiles.state().tile; }, true); });
    await back(p); s = await S(p);
    ok('H', `K7 ${w}: on Back the previous list is already shown when focus lands on the link (sync before the module acts)`, await p.evaluate(() => window.__atFocus) === 'dated', await p.evaluate(() => window.__atFocus));
    ok('R', `K7 ${w}: Back reopens the entry with the same window, focus on the same link`, !s.dhid && s.focus === 'e-big5-end-cretaceous-chg-tl-2026-11-R3-1' && JSON.stringify(s.view) === JSON.stringify(before.view), [s, before.view]);
    ok('H', `K7 ${w}: Back -> previous list (Mass extinctions)`, s.shown.join() === 'dated' && s.tile === 'dated', s);
    lens.push(s.len); await fwd(p); s = await S(p);
    ok('R', `K7 ${w}: Forward reveals and focuses the record again`, await p.evaluate(() => document.activeElement && document.activeElement.id === 'change-tl-2026-11-R3-1' && !!document.activeElement.offsetParent), s);
    ok('H', `K7 ${w}: Forward -> What changed list`, s.shown.join() === 'changes', s);
    await back(p); s = await S(p);
    ok('R', `K7 ${w}: Back once more -> the same link`, s.focus === 'e-big5-end-cretaceous-chg-tl-2026-11-R3-1', s);
    await p.reload(); await p.waitForTimeout(400); await fwd(p); s = await S(p);
    ok('H', `K7 ${w}: after reload and Forward: fragment, tile and state still the jump's`, s.hash === '#change-tl-2026-11-R3-1' && s.tile === 'changes' && s.st && s.st.change === 'change-tl-2026-11-R3-1', s);
    MEAS['k7_len_' + w] = lens; await ctx.close(); }
  if (HOST) for (const w of [1440, 1024, 768, 390]) ok('R', `K7 ${w}: history lengths equal the released page's`, JSON.stringify(MEAS['k7_len_' + w]) === JSON.stringify(relLen[w]), [MEAS['k7_len_' + w], relLen[w]]);
  { const { ctx, p } = await mk(1440); await openMark(p, 'e-big5-end-triassic'); await p.click('a[data-change="change-tl-2026-11-R2-1"]'); await p.waitForTimeout(250);
    ok('R', 'K7 end-Triassic R2 link: record focused', await p.evaluate(() => document.activeElement && document.activeElement.id === 'change-tl-2026-11-R2-1' && !!document.activeElement.offsetParent));
    await ctx.close(); }

  // ---------- K8 arrivals and a same-page card fragment
  const arrivals = [['#e-big5-end-cretaceous', 'dated', 'e-big5-end-cretaceous-h'], ['#f-omo-1', 'finds', 'f-omo-1-h'], ['#e-pliny-ep-6-16-conv', 'shelf', 'e-pliny-ep-6-16-h'],
    ['#e-pliny-ep-6-16-debate', 'shelf', 'e-pliny-ep-6-16-h'], ['#changes', 'changes', null], ['#rel-tl-2026-11-R2', 'changes', null], ['#change-tl-2026-11-R3-1', 'changes', null],
    ['#dated', 'dated', null], ['#finds', 'finds', null], ['#shelf', 'shelf', null], ['#card-f-omo-1', 'finds', null], ['#card-e-pliny-ep-6-16', 'shelf', null], ['#nonsense', 'dated', null], ['', 'dated', null]];
  for (const [h, t, foc] of arrivals) {
    const { ctx, p } = await mk(1440, h); const s = await S(p);
    const tgt = h && h !== '#nonsense' ? await p.evaluate(id => { const n = document.getElementById(id); if (!n) return null; const r = n.getBoundingClientRect(); return { vis: !!n.offsetParent, inView: r.top < innerHeight && r.bottom > 0 }; }, h.slice(1).replace(/-(conv|debate)$/, '') === h.slice(1) ? h.slice(1) : h.slice(1)) : null;
    const entry = /^#(e|f)-/.test(h);
    ok('H', `K8 ${h || '(none)'}: list ${t}`, s.tile === t && s.shown.join() === t, s);
    ok('R', `K8 ${h || '(none)'}: fragment kept exactly, no added history entry`, s.hash === (h === '#e-pliny-ep-6-16-conv' || h === '#e-pliny-ep-6-16-debate' ? '#e-pliny-ep-6-16' : h) && s.len === tabHtml.len, s);
    if (entry) ok('R', `K8 ${h}: entry open, heading focused`, !s.dhid && s.focus === foc, s);
    else if (/^#(card|rel|change)-/.test(h)) ok('R', `K8 ${h}: target shown and scrolled into view; focus as the released page (a focusable record focused, otherwise not moved)`, tgt && tgt.vis && tgt.inView && s.focus === (/^#change-/.test(h) ? h.slice(1) : 'BODY'), [tgt, s.focus]);
    if (h === '#e-pliny-ep-6-16-conv') ok('R', 'K8 -conv: conversion expander open', await p.evaluate(() => !document.querySelector('#e-pliny-ep-6-16-conv .xb').hidden));
    await ctx.close(); }
  { const { ctx, p } = await mk(1440); await tile(p, 'shelf'); const l0 = (await S(p)).len;
    await p.evaluate(() => { location.hash = '#card-e-big5-end-permian'; }); await p.waitForTimeout(250); const s = await S(p);
    const r = await p.evaluate(() => { const n = document.getElementById('card-e-big5-end-permian'), b = n.getBoundingClientRect(); return !!n.offsetParent && b.top < innerHeight && b.bottom > 0; });
    ok('H', 'K8 same-page #card change: its list selected first, card scrolled into view, fragment kept', s.shown.join() === 'dated' && r && s.hash === '#card-e-big5-end-permian' && s.len === l0 + 1, s);
    await ctx.close(); }

  // ---------- K9 released plain links select their lists (one browser entry each, as released)
  { const { ctx, p } = await mk(1440); let l = (await S(p)).len;
    for (const [sel, t] of [['#axis-wrap a[href="#changes"]', 'changes'], ['#axis .tbar .tlist', 'dated'], ['p.counts a[href="#finds"]', 'finds'], ['p.counts a[href="#shelf"]', 'shelf']]) {
      await p.click(sel); await p.waitForTimeout(200); const s = await S(p);
      ok('H', `K9 ${sel} -> ${t}`, s.shown.join() === t && s.len === l + 1, s); l = s.len; }
    await ctx.close(); }

  // ---------- K10 axis off: viewer stays, all four lists shown, tiles as jump links
  for (const [why, o] of [['http 503', { cat: '503' }], ['revision mismatch', { cat: 'bad' }], ['network', { cat: 'abort' }],
    ['http 503 after the host started', { cat: '503', catDelay: 2500 }], ['build', { edit: [['timeline.html', 'data-build="', 'data-build="1']] }], ['stylesheet', { edit: [['style.css', 'touch-action:pan-y', 'touch-action:auto']] }]]) {
    const { ctx, p } = await mk(1440, '', o); if (o.catDelay) { ok('H', 'K10 delayed failure: host started while the axis was pending', await p.evaluate(() => !!window.__tvTiles && TL_AXIS.state === 'pending')); await p.waitForFunction(() => TL_AXIS.state === 'off', null, { timeout: 15000 }); await p.waitForTimeout(150); }
    const s = await S(p);
    const ax = await p.evaluate(() => [TL_AXIS.state, TL_AXIS.reason, !document.getElementById('axis-off').hidden]);
    ok('R', `K10 ${why}: axis off with the released line`, ax[0] === 'off' && ax[2] && String(ax[1]).startsWith(why.split(' ')[0]), ax);
    ok('R', `K10 ${why}: all four lists shown`, s.shown.join() === 'dated,finds,shelf,changes', s);
    ok('H', `K10 ${why}: viewer still running`, !!(await p.evaluate(() => window.__tvTiles)) && !s.dead, s);
    if (why === 'http 503') { const l = s.len; await tile(p, 'changes'); const s2 = await S(p); ok('H', 'K10 tiles act as jump links (no hiding, no history)', s2.shown.length === 4 && s2.len === l && await p.evaluate(() => { const r = document.getElementById('changes').getBoundingClientRect(); return r.top < innerHeight; }), s2); }
    await ctx.close(); }

  // ---------- K11 host faults: start faults, hook thrown after activation (inline open; sheet open), then released Back and Changed-in
  const relOrder = await (async () => { const { ctx, p } = await mk(1440, '?design=full'); const o = await p.evaluate(() => [...document.getElementById('tl-main').children].map(n => n.id || n.tagName).join()); await ctx.close(); return o; })();
  const mainOrder = p => p.evaluate(() => [...document.getElementById('tl-main').children].map(n => n.id || n.tagName).join());
  for (const [why, o, dead] of [['style sheet 404', { drop: ['timeline-tiles.css'] }, 'style sheet'], ['script 404', { drop: ['timeline-tiles.js'] }, 'script'],
    ['SRI mismatch', { keepSri: true, edit: [['timeline-tiles.js', "'use strict';", "'use strict';/*x*/"]] }, 'script'],
    ['throw after moves', { edit: [['timeline-tiles.js', "  slot = $('tv-read');", "  slot = $('tv-read'); throw new Error('injected');"]] }, 'host: injected']]) {
    if (!HOST) continue;
    const { ctx, p } = await mk(1440, '', o); const s = await S(p);
    ok('H', `K11 ${why}: released page restored (order, no host node, hooks off)`, String(s.dead).startsWith(dead) && s.tv === 0 && !s.ME && await mainOrder(p) === relOrder && s.shown.length === 4, [s, await mainOrder(p)]);
    await ctx.close(); }
  for (const w of [1024, 390]) {
    const { ctx, p } = await mk(w); await openMark(p, 'e-big5-end-cretaceous');
    await p.evaluate(() => { window.__calls = 0; const H = window.ME_TL; if (!H) return; for (const k of Object.keys(H)) { const f = H[k]; H[k] = function () { window.__calls++; return f.apply(this, arguments); }; }
      H.sync = () => { window.__calls++; throw new Error('injected hook fault'); }; });
    await close(p);   // Close -> history.back() -> popstate -> sync throws -> teardown -> released close continues
    let s = await S(p); const calls0 = await p.evaluate(() => window.__calls);
    ok('H', `K11 ${w}: a hook throwing after activation tears the host down (hooks off, host nodes gone, released order)`, String(s.dead).startsWith('hook:') && !s.ME && s.tv === 0 && await mainOrder(p) === relOrder, [s, await mainOrder(p)]);
    ok('R', `K11 ${w}: after the fault: detail back under <body>, no inert, no lock, focus on the mark`, s.dpar === 'BODY' && s.dhid && !s.inertBody.length && !s.locked && await p.evaluate(() => document.activeElement.matches('#axis a.mk[data-entry="e-big5-end-cretaceous"]')), s);
    await openMark(p, 'e-big5-end-cretaceous'); s = await S(p);
    ok('R', `K11 ${w}: then the released mode (${w <= 720 ? 'sheet' : 'panel'})`, s.dcls.includes(w <= 720 ? 'tlsheet' : 'tlpanel') && s.dpar === 'BODY', s);
    await p.click('a[data-change="change-tl-2026-11-R3-1"]'); await p.waitForTimeout(250);
    ok('R', `K11 ${w}: released "Changed in …" works after the fault`, await p.evaluate(() => document.activeElement && document.activeElement.id === 'change-tl-2026-11-R3-1' && !!document.activeElement.offsetParent));
    await back(p); s = await S(p);
    ok('R', `K11 ${w}: released Back works after the fault (same link focused)`, !s.dhid && s.focus === 'e-big5-end-cretaceous-chg-tl-2026-11-R3-1', s);
    ok('R', `K11 ${w}: no call into the failed host afterwards`, await p.evaluate(() => window.__calls) === calls0, [calls0, await p.evaluate(() => window.__calls)]);
    await ctx.close(); }
  { const { ctx, p } = await mk(1024); await openMark(p, 'e-big5-end-cretaceous');   // fault while the inline entry stays open
    await p.evaluate(() => { if (window.ME_TL) window.ME_TL.expose = () => { throw new Error('injected expose fault'); }; });
    await p.click('a[data-change="change-tl-2026-11-R3-1"]'); await p.waitForTimeout(250); let s = await S(p);
    ok('H', 'K11 1024 expose fault during "Changed in …" with the inline entry open: torn down; the entry stays open as the released panel (reapplied)', String(s.dead).startsWith('hook:') && !s.dhid && s.dpar === 'BODY' && s.dcls.includes('tlpanel') && !s.dcls.includes('tlinline') && s.dopen && s.tv === 0, s);
    ok('R', 'K11 1024 expose fault: the record is still revealed and focused (released path)', await p.evaluate(() => document.activeElement && document.activeElement.id === 'change-tl-2026-11-R3-1' && !!document.activeElement.offsetParent));
    await back(p); s = await S(p); ok('R', 'K11 1024 expose fault: released Back -> the same link', !s.dhid && s.focus === 'e-big5-end-cretaceous-chg-tl-2026-11-R3-1', s);
    await ctx.close(); }
  // place() itself throws (GPT preview review R1): before its move and after it, on open and across breakpoints; the final state is
  // asserted after the whole applyMode() call has returned, then the released Close/Back and "Changed in …" paths are exercised
  const placeFault = async (p, when) => p.evaluate(w => { const H = window.ME_TL; if (!H) return; const f = H.place;
    H.place = w === 'before' ? () => { throw new Error('injected place fault (before)'); } : (d, m) => { f(d, m); throw new Error('injected place fault (after)'); }; }, when);
  const released = async (p, label, mode) => { const s = await S(p), role = await p.evaluate(() => document.getElementById('detail').getAttribute('role'));
    const want = mode === 'sheet' ? s.dcls.includes('tlsheet') && role === 'dialog' && s.locked && s.inertBody.length > 0 && !s.dInert : s.dcls.includes('tlpanel') && role === 'region' && s.dopen && !s.inertBody.length && !s.locked;
    ok('H', `K11 ${label}: after the whole call returned: host retired (hooks off, host nodes gone, lists restored)`, String(s.dead).startsWith('hook:') && !s.ME && s.tv === 0 && await mainOrder(p) === relOrder && s.shown.length === 4, [s, await mainOrder(p)]);
    ok('R', `K11 ${label}: final released ${mode}: detail under <body>, never tlinline, ${mode === 'sheet' ? 'modal with inert page and lock' : 'region with panel margin, no inert, no lock'}`, !s.dhid && s.dpar === 'BODY' && !s.dcls.includes('tlinline') && want, [s, role]); };
  const releasedPaths = async (p, label, mode) => {
    await close(p); let s = await S(p);
    ok('R', `K11 ${label}: released Close -> mark focused, nothing inert, no lock`, s.dhid && !s.inertBody.length && !s.locked && await p.evaluate(() => document.activeElement.matches('#axis a.mk[data-entry="e-big5-end-cretaceous"]')), s);
    await openMark(p, 'e-big5-end-cretaceous'); s = await S(p);
    ok('R', `K11 ${label}: reopened in the released ${mode}`, s.dcls.includes(mode === 'sheet' ? 'tlsheet' : 'tlpanel') && s.dpar === 'BODY', s);
    await p.click('a[data-change="change-tl-2026-11-R3-1"]'); await p.waitForTimeout(250);
    ok('R', `K11 ${label}: released "Changed in …" reveals and focuses the record`, await p.evaluate(() => document.activeElement && document.activeElement.id === 'change-tl-2026-11-R3-1' && !!document.activeElement.offsetParent));
    await back(p); s = await S(p); ok('R', `K11 ${label}: released Back -> the same link`, !s.dhid && s.focus === 'e-big5-end-cretaceous-chg-tl-2026-11-R3-1', s); };
  for (const when of ['before', 'after']) {
    { const { ctx, p } = await mk(1024); await placeFault(p, when); await openMark(p, 'e-big5-end-cretaceous');
      await released(p, `1024 place() throws ${when} its move while an entry opens`, 'panel'); await releasedPaths(p, `1024 place() ${when}`, 'panel'); await ctx.close(); }
    // into the inline range (1440 -> 1024, 1024 -> 800: inline() is true when place() throws, the path R1 found) and out of it (-> 1440, -> 600)
    for (const [from, to, mode] of [[1440, 1024, 'panel'], [1024, 800, 'panel'], [1024, 1440, 'panel'], [1024, 600, 'sheet']]) {
      const { ctx, p } = await mk(from); await openMark(p, 'e-big5-end-cretaceous');
      ok(from >= 1200 ? 'R' : 'H', `K11 ${from} entry open as ${from >= 1200 ? 'panel' : 'inline'} before the ${from} -> ${to} fault`, (await S(p)).dcls.includes(from >= 1200 ? 'tlpanel' : 'tlinline'));
      await placeFault(p, when); await p.setViewportSize({ width: to, height: to <= 720 ? 844 : 900 }); await p.waitForTimeout(250);
      await released(p, `${from} -> ${to} place() throws ${when} its move`, mode); await releasedPaths(p, `${from} -> ${to} place() ${when}`, mode); await ctx.close(); } }
  { const { ctx, p } = await mk(1024); await openMark(p, 'e-big5-end-permian');   // control kept: inline() throws during a resize (before any placement) (inline() throws during a resize)
    await p.evaluate(() => { if (window.ME_TL) window.ME_TL.inline = () => { throw new Error('injected inline fault'); }; });
    await p.setViewportSize({ width: 1100, height: 900 }); await p.waitForTimeout(250); const s = await S(p);
    ok('H', 'K11 inline fault with the entry open: torn down, detail under <body> as the released panel, no inert', String(s.dead).startsWith('hook:') && s.dpar === 'BODY' && s.dcls.includes('tlpanel') && !s.dcls.includes('tlinline') && !s.inertBody.length && s.tv === 0, s);
    await ctx.close(); }

  // ---------- K12 full-page link; ?design=full loads no host
  { const { ctx, p } = await mk(1440, '?x=1&design=0#finds'); const href = () => p.evaluate(() => document.getElementById('tv-full') && document.getElementById('tv-full').getAttribute('href'));
    ok('H', 'K12 start: query kept, design=full set, fragment kept', await href() === '/timeline.html?x=1&design=full#finds', await href());
    await tile(p, 'shelf'); ok('H', 'K12 after a tile', await href() === '/timeline.html?x=1&design=full#shelf', await href());
    await p.click('#card-e-pliny-ep-6-16 .ctitle a'); await p.waitForTimeout(250); ok('H', 'K12 after opening an entry', await href() === '/timeline.html?x=1&design=full#e-pliny-ep-6-16', await href());
    await back(p); ok('H', 'K12 after Back', await href() === '/timeline.html?x=1&design=full#shelf', await href());
    await fwd(p); ok('H', 'K12 after Forward', await href() === '/timeline.html?x=1&design=full#e-pliny-ep-6-16', await href());
    await ctx.close(); }
  { const { ctx, p, reqs } = await mk(1440, '?design=full'); const s = await S(p);
    ok('R', 'K12 ?design=full: no host request, no host node', !reqs.some(u => /timeline-tiles/.test(u)) && s.tv === 0 && !s.ME, s);
    await ctx.close(); }

  // ---------- K14 keyboard; K15 overflow, 44 px and labels
  { const { ctx, p } = await mk(1440); await p.focus('.tv-tile[data-v="shelf"]', { timeout: HOST ? 30000 : 1500 }).catch(() => ok('H', 'tile focusable', false)); await p.keyboard.press('Enter'); await p.waitForTimeout(100);
    ok('H', 'K14 Enter on a tile shows its list and focuses its heading', (await S(p)).focus === 'shelf-h');
    await p.focus('#xpl'); const v0 = (await S(p)).view, l0 = (await S(p)).len; await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(300); const s = await S(p);
    ok('R', 'K14 explorer keys move the window without a history entry', JSON.stringify(s.view) !== JSON.stringify(v0) && s.len === l0, [v0, s.view]);
    for (const w of [1440, 900, 721]) { await p.setViewportSize({ width: w, height: 900 }); await p.click('[data-preset="earth"]'); await p.waitForTimeout(250);
      const cl = await p.$('#axis .cl > button'); if (!cl) { ok('R', `K14 ${w}: a cluster exists in Whole Earth`, false); continue; }
      await cl.click(); await p.waitForTimeout(150);
      const inside = await p.evaluate(() => { const x = document.getElementById('xpl').getBoundingClientRect(), l = document.querySelector('#axis .cl.open ul, #axis .cl ul:not([hidden]), #axis .cllist:not([hidden])'); if (!l) return null; const r = l.getBoundingClientRect(); return r.left >= x.left - 1 && r.right <= x.right + 1; });
      ok('R', `K14 ${w}: cluster list inside the explorer`, inside === true, inside); await p.keyboard.press('Escape'); }
    await ctx.close(); }
  for (const w of [360, 390, 600, 720, 721, 768, 899, 900, 1024, 1199, 1200, 1440]) {
    const { ctx, p } = await mk(w); const r = await p.evaluate(() => ({ docW: document.documentElement.scrollWidth, links: [...document.querySelectorAll('#tv-full, #tv-jump, #tv-back')].filter(b => b.offsetParent).map(b => { const q = b.getBoundingClientRect(); return [b.id, Math.round(q.width), Math.round(q.height)]; }), small: [...document.querySelectorAll('#axis .tbar button, #axis .tbar .tlist, .tv-tile, #tv-full, #tv-jump, #tv-back')].filter(b => b.offsetParent).filter(b => { const q = b.getBoundingClientRect(); return q.height < 44 - 0.5 || q.width < 44 - 0.5; }).map(b => b.textContent) }));
    ok('R', `K15 ${w}: no horizontal overflow; toolbar controls and tiles at least 44 × 44 px`, r.docW <= w && !r.small.filter(t => !/^(All on one page|Lists ↓|Back to the timeline ↑)$/.test(t)).length && !(await S(p)).dead, r);
    if (HOST) { ok('H', `K15 ${w}: the host's own links (All on one page${w <= 720 ? ', Lists, Back to the timeline' : ''}) are at least 44 × 44 px`, r.links.length === (w <= 720 ? 3 : 1) && r.links.every(([, a, b]) => a >= 44 && b >= 44), r.links); MEAS['links_' + w] = r.links; }
    ok('R', `K15 ${w}: toolbar labels equal the released page`, JSON.stringify(await labels(p)) === JSON.stringify(tabHtml.labels), await labels(p));
    await ctx.close(); }

  await b.close();
  console.log('MEASUREMENTS ' + JSON.stringify(MEAS));
  console.log(`TAGS H ${TAG.H[0]} passed ${TAG.H[1]} failed · R ${TAG.R[0]} passed ${TAG.R[1]} failed`);
  console.log(`${fail ? 'FAIL' : 'PASS'}  timeline-tiles-preview${BREAK ? ' [BREAK=' + BREAK + ']' : ''}${HOST ? '' : ' [no host: negative control]'}: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
