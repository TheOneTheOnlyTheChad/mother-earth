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
function serve(fault, name) { return new Promise(res => { const applied = new Set(); const s = http.createServer((q, r) => { const f = decodeURIComponent(q.url.split('?')[0]).slice(1) || 'index.html', p = path.join(ROOT, f);
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || !fs.statSync(p).isFile()) { r.writeHead(404); return r.end(); }
  let b = fs.readFileSync(p); if (fault && fault[0] === f) { b = Buffer.from(fault[1](b.toString(), (x, a, z) => once(x, a, z, name))); applied.add(f); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(b); });
  s.listen(0, '127.0.0.1', () => res({ base: `http://127.0.0.1:${s.address().port}/`, close: () => s.close(), applied })); }); }
const NOW = new Date(Date.now() - 60e3).toISOString();
const hub = p => p === '/snapshot/usgs' ? { layer: 'usgs', retrieved_at: NOW, source_generated_at: NOW, source_age_s: 1, stale_after_s: 900, quantity: 'q', record_format: 'rows', record_fields: ['id', 'lat', 'lng', 'depth_km', 'mag', 'mag_type', 'observed_at', 'title', 'src'], records: [['made-up', 10, 10, 10, 5, 'mb', NOW, 'MADE-UP TEST RECORD', '']] }
  : p === '/cells/usgs' ? { layer: 'usgs', retrieved_at: NOW, source_generated_at: NOW, source_age_s: 1, stale_after_s: 900, quantity: 'q', cells: { '25_47': { count: 1, coverage: { grade: 'adequate', evidence: 'e', observed_fraction: 1 } } } } : null;
const SKY = { '/catalogue/sky/sky-2026-11-R1': 'phase1/sky/catalogue/sky-2026-11-R1.json', '/catalogue/sky/sky-scene-2026-11-R1': 'phase1/sky/catalogue/sky-scene-2026-11-R1.json' };   // the hub's own published catalogues, from this repository
/* fonts 'real' | 'fallback'; globe true serves the pinned library, false refuses it (the page then shows its own failure message) */
async function route(c, { fonts = 'fallback', globe = false } = {}) {
  await c.route(u => !/^(127\.0\.0\.1|localhost)$/.test(u.hostname), r => { const u = new URL(r.request().url());
    if (u.host === 'fonts.googleapis.com' && fonts === 'real') return r.fulfill({ contentType: 'text/css', body: FACES });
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
module.exports = { chromium, fs, path, ROOT, PAGES, VIEWS, serve, route, GL, PAGE_FN, tally };
