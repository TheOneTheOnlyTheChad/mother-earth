/* Shared helper for the Night sky navigation suites (preview, 29 Dec 2026): a small server on this checkout, the real or fallback faces,
 * the pinned globe library, made-up hub replies, and deliberate faults. Every other site is refused.
 *   NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(process.env.ME_TREE || path.join(__dirname, '../..')), HUB = 'mother-earth.chadoberholzer.workers.dev';
const find = f => (process.env.NODE_PATH || '').split(':').map(d => path.join(d, f)).find(p => fs.existsSync(p));
const face = (fam, dir, w) => `@font-face{font-family:"${fam}";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(find(`@fontsource/${dir}/files/${dir}-latin-${w}-normal.woff2`)).toString('base64')}) format("woff2")}`;
const FACES = [face('IBM Plex Mono', 'ibm-plex-mono', 400), face('IBM Plex Mono', 'ibm-plex-mono', 500), face('Barlow Condensed', 'barlow-condensed', 500), face('Barlow Condensed', 'barlow-condensed', 600), face('Barlow Condensed', 'barlow-condensed', 700)].join('');
const GLOBE = fs.readFileSync(find('globe.gl/dist/globe.gl.min.js'));
if (!GLOBE.subarray(0, 200).toString().includes('2.45.0')) throw new Error('globe.gl must be 2.45.0, the version the page pins');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.ico': 'image/x-icon' };
const PAGES = ['index', 'timeline', 'moon', 'sun', 'night-sky', 'tides', 'animals', 'signals', 'sources'];
const VIEWS = [['index.html', 'Earth now'], ['timeline.html', 'Timeline'], ['moon.html', 'Moon'], ['sun.html', 'Sun'], ['night-sky.html', 'Night sky'], ['tides.html', 'Tides'], ['animals.html', 'Animals'], ['signals.html', 'Signals']];
const once = (s, a, b, n) => { if (s.split(a).length !== 2) { console.log(`fault "${n}": its anchor is not in the file exactly once`); process.exit(2); } return s.split(a).join(b); };
/* a fault edits the served copy only: [file, fn]. A fault that does not apply stops the run (exit 2), so it cannot pass by accident. */
/* `log` keeps every request that really reached the server, in order. `root` serves another checkout; `cache` sets a cache header. */
function serve(fault, name, { root = ROOT, cache } = {}) { return new Promise(res => { const applied = new Set(), log = []; const s = http.createServer((q, r) => { log.push(q.method + ' ' + q.url); const f = decodeURIComponent(q.url.split('?')[0]).slice(1) || 'index.html', p = path.join(root, f);
  if (!p.startsWith(root) || !fs.existsSync(p) || !fs.statSync(p).isFile()) { r.writeHead(404); return r.end(); }
  let b = fs.readFileSync(p); if (fault && fault[0] === f) { b = Buffer.from(fault[1](b.toString(), (x, a, z) => once(x, a, z, name))); applied.add(f); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream', ...(cache ? { 'cache-control': cache } : {}) }); r.end(b); });
  s.listen(0, '127.0.0.1', () => res({ base: `http://127.0.0.1:${s.address().port}/`, close: () => s.close(), applied, log })); }); }
const NOW = new Date(Date.now() - 60e3).toISOString();
const hub = p => p === '/snapshot/usgs' ? { layer: 'usgs', retrieved_at: NOW, source_generated_at: NOW, source_age_s: 1, stale_after_s: 900, quantity: 'q', record_format: 'rows', record_fields: ['id', 'lat', 'lng', 'depth_km', 'mag', 'mag_type', 'observed_at', 'title', 'src'], records: [['made-up', 10, 10, 10, 5, 'mb', NOW, 'MADE-UP TEST RECORD', '']] }
  : p === '/cells/usgs' ? { layer: 'usgs', retrieved_at: NOW, source_generated_at: NOW, source_age_s: 1, stale_after_s: 900, quantity: 'q', cells: { '25_47': { count: 1, coverage: { grade: 'adequate', evidence: 'e', observed_fraction: 1 } } } } : null;
const SKY = { '/catalogue/sky/sky-2026-11-R1': 'phase1/sky/catalogue/sky-2026-11-R1.json', '/catalogue/sky/sky-scene-2026-11-R1': 'phase1/sky/catalogue/sky-scene-2026-11-R1.json' };   // the hub's own published catalogues, from this repository
/* fonts 'real' | 'fallback'; globe true serves the pinned library, false refuses it (the page then shows its own failure message) */
const EARTH = () => { const { PNG } = require('pngjs'), p = new PNG({ width: 64, height: 32 }); for (let i = 0; i < p.data.length; i += 4) p.data.set([30, 60, 110, 255], i); return PNG.sync.write(p); };   // plain blue: the day/night layer needs a picture on the globe
async function route(c, { fonts = 'fallback', globe = false, imagery = false } = {}) {
  await c.route(u => !/^(127\.0\.0\.1|localhost)$/.test(u.hostname), r => { const u = new URL(r.request().url());
    if (u.host === 'fonts.googleapis.com' && fonts === 'real') return r.fulfill({ contentType: 'text/css', body: FACES });
    if (u.host === 'gibs.earthdata.nasa.gov' && imagery) return r.fulfill({ contentType: 'image/png', headers: { 'access-control-allow-origin': '*' }, body: EARTH() });
    if (u.host === 'unpkg.com' && globe) return r.fulfill({ contentType: 'application/javascript', body: GLOBE });
    if (u.host === HUB && globe) { if (SKY[u.pathname]) return r.fulfill({ contentType: 'application/json', body: fs.readFileSync(path.join(ROOT, SKY[u.pathname])) }); const j = hub(u.pathname); return j ? r.fulfill({ contentType: 'application/json', body: JSON.stringify(j) }) : r.fulfill({ status: 404, contentType: 'application/json', body: '{}' }); }
    return r.abort(); }); }
const GL = ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
/* in-page helpers: vis = pixels of an element's height left after every scrolling or clipping ancestor, hit = a press on its middle lands on it */
const PAGE_FN = () => { window.vis = e => { const r = e.getBoundingClientRect(); let t = Math.max(0, r.top), b = Math.min(innerHeight, r.bottom); for (let n = e.parentElement; n && n !== document.body; n = n.parentElement) { if (/auto|scroll|hidden|clip/.test(getComputedStyle(n).overflowY)) { const q = n.getBoundingClientRect(); t = Math.max(t, q.top); b = Math.min(b, q.bottom); } }
    const h = document.querySelector('header.top'); if (h && !h.contains(e) && getComputedStyle(h).position === 'sticky') t = Math.max(t, h.getBoundingClientRect().bottom); return Math.max(0, b - t); };
  window.hit = e => { const r = e.getBoundingClientRect(), q = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!q && (e === q || e.contains(q)); };
  window.outlined = () => { const c = getComputedStyle(document.activeElement); return c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) > 0; }; };
function tally(title) { const t = { pass: 0, fail: 0, by: {} }; t.ok = (n, c, d) => { const g = n.split(':')[0]; t.by[g] ??= [0, 0]; if (c) { t.pass++; t.by[g][0]++; } else { t.fail++; t.by[g][1]++; if (t.fail <= 40) console.log('FAIL', n, d === undefined ? '' : JSON.stringify(d).slice(0, 380)); } return !!c; };
  t.end = brk => { console.log(Object.entries(t.by).map(([g, [a, b]]) => `  ${g}: ${a} passed, ${b} failed`).join('\n')); console.log(`${title}${brk ? ` [BREAK=${brk}]` : ''}: ${t.pass} passed, ${t.fail} failed`); process.exit(t.fail ? 1 : 0); }; return t; }
/* One cold load of the Night sky page (GPT R2, 30 Dec 2026): what the browser reported, in full and in order, against what reached the server.
 * The logo is both the tab icon and a picture. Firefox reports it twice for one request; nothing is merged here, and the server's count decides.
 * A fresh browser and no interception: Playwright's routing turns off Firefox's cache, and the page then really fetches the logo twice. */
const NS_FILES = ['night-sky.html', 'night-sky.css?v=202612291230', 'night-sky.js?v=202612291230', 'assets/brand/me-mark-small.svg', 'assets/night-sky/investigation.json?v=202612291230'];
async function coldLoad(ok, k, engine, S, show) { const b = await require('playwright')[engine].launch(), p = await (await b.newContext({ viewport: { width: 1366, height: 800 } })).newPage(), events = [], { log, base } = S; p.on('request', r => events.push(r.url()));
  log.length = 0; await p.goto(base + 'night-sky.html'); await p.waitForSelector('#steps a'); await p.waitForTimeout(700); await b.close(); const s = u => u.replace(base, '').replace('GET /', '').split('/').pop();
  if (show) console.log(`  ${k}\n    reported ${events.length}: ${events.map(s).join(' · ')}\n    reached the server ${log.length}: ${log.map(s).join(' · ')}`);
  const want = NS_FILES.map(f => 'GET /' + f).sort().join(' '), n = f => events.filter(u => u === base + f).length, logo = n(NS_FILES[3]);
  ok(`${k}: the server got exactly the five expected requests, once each`, [...log].sort().join(' ') === want, log);
  ok(`${k}: the browser reported only those five addresses, none on another site`, events.every(u => NS_FILES.some(f => u === base + f)), events);
  ok(`${k}: each reported once${engine === 'firefox' ? ' (the logo once or twice)' : ''}`, NS_FILES.every((f, i) => n(f) === 1 || (i === 3 && engine === 'firefox' && logo === 2)), events); }
/* Where is the control in keyboard focus, and how much of it can really be seen? (GPT's rev 2 recheck, F1, 30 Dec 2026.) Nothing here scrolls or refocuses.
 * Clips the control by every scrolling or clipping ancestor and by the window, names what took each part away, then tests what is left for something on top.
 * hidden: at most 0.5 px in sight, or all of it covered. barely: under a quarter. partial: under half. seen: the rest. (Of the control's height, or of 40 px if it is taller.) */
const FOCUS = () => { const a = document.activeElement, s = document.querySelector('#sheet-scroll'); if (!a || !s.contains(a)) return a && a.id === 'sheet-btn' || a === document.body ? null : { outside: true };
  const R = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(v => +v.toFixed(2)); }, r = R(a), who = e => e === s ? 'the Readings box' : e.id ? '#' + e.id : e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.split(' ')[0] : ''), cs = getComputedStyle(a), w = cs.outlineStyle === 'none' ? 0 : parseFloat(cs.outlineWidth), off = parseFloat(cs.outlineOffset) || 0, g = w + off;
  let box = [...r], ring = [r[0] - g, r[1] - g, r[2] + g, r[3] + g]; const cut = [], h = b => Math.max(0, b[2] - b[0]) > 0 ? Math.max(0, b[3] - b[1]) : 0, clip = (q, name) => { const was = h(box), m = b => [Math.max(b[0], q[0]), Math.max(b[1], q[1]), Math.min(b[2], q[2]), Math.min(b[3], q[3])]; box = m(box); ring = m(ring); if (was - h(box) > .01) cut.push(`${name} ${(was - h(box)).toFixed(2)}`); };
  for (let n = a.parentElement; n && n !== document.body && n !== document.documentElement; n = n.parentElement) { const o = getComputedStyle(n); if (/auto|scroll|hidden|clip/.test(o.overflowX + o.overflowY)) clip(R(n), who(n)); } clip([0, 0, innerWidth, innerHeight], 'the window');
  let v = h(box), over = null; if (v > .5) { const pts = [.1, .5, .9].flatMap(x => [.2, .5, .8].map(y => document.elementFromPoint(box[0] + (box[2] - box[0]) * x, box[1] + v * y))), bad = pts.filter(e => !e || !(e === a || a.contains(e) || e.contains(a))); if (bad.length) { over = `${bad.length} of 9 points under ${bad[0] ? who(bad[0]) : 'nothing'}`; if (bad.length === 9) v = 0; } }
  const H = Math.min(r[3] - r[1], 40), f = [...s.querySelectorAll('button,a[href],summary,input,select,[tabindex]')], card = a.closest('.card,.ovl'), kind = v <= .5 ? 'hidden' : v < H * .25 ? 'barely' : v < H * .5 ? 'partial' : 'seen';
  return { n: f.indexOf(a), who: a.id || a.textContent.trim().replace(/\s+/g, ' ').slice(0, 26), card: card && (card.id || card.className.split(' ').pop()), kind, seen: +v.toFixed(2), height: +(r[3] - r[1]).toFixed(2), rect: r, sheet: R(s), top: +s.scrollTop.toFixed(2), cut, over, ringOn: a.matches(':focus-visible') && w > 0, ringSeen: +h(ring).toFixed(2), ring: [w, off] }; };
/* reads once the layout has held still for four frames (at most 1.5 s) */
const SETTLED = async p => { await p.evaluate(() => new Promise(res => { let last = '', same = 0, n = 0; const step = () => { const a = document.activeElement, s = document.querySelector('#sheet-scroll'), k = [s.scrollTop, scrollY, a.getBoundingClientRect().top, innerHeight].join(); same = k === last ? same + 1 : 0; last = k; if (same >= 4 || ++n > 90) return res(); requestAnimationFrame(step); }; requestAnimationFrame(step); })); return p.evaluate(FOCUS); };
module.exports = { FOCUS, SETTLED, coldLoad, NS_FILES, chromium, fs, path, ROOT, PAGES, VIEWS, serve, route, GL, PAGE_FN, tally };
