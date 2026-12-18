/* What Parker saw (sun.html; wisprstill.js) — Sun additions C; docs/concepts/SUN-ADDITIONS-AC-IMPLEMENTATION-BRIEF.md; Chad's go 30 Nov 2026.
 *  W1. loads when scrolled near (not at first paint on a 1000x900 screen); the picture, state, caption, credit and the "single dated view" line
 *  W2. orientation: the drawn arrow's direction equals the sidecar's WCS north angle (-9.62°, anticlockwise of up); the Sun label at the left
 *      edge at the Sun centre's row; the sidecar's dates are the FITS header's (as the builder checked)
 *  W3. fixed: moving the hourly slider changes nothing in this panel
 *  W4. failure: missing image, corrupted image, missing sidecar → "Image unavailable", figure hidden; the Parker charts and the slider still work
 *  W5. 360 px: no sideways scroll; the picture fits
 *  W6. the page never contacts NRL or SDAC
 * Run: node phase1/wispr-still-ui.test.cjs [base-url]
 *  W7. (GPT C1) one deadline covers decoding; decode error and never-completing decode settle to "Image unavailable"; a late load cannot
 *      reveal the picture; the object URL is released on success and on every failure
 * BREAK=no-integrity|arrow-sign|eager|caption-latest|decode-outside-deadline|no-revoke must each fail (late reveal is guarded by the shared deadline: decode-outside-deadline). */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const BASE = process.argv[2] || 'http://127.0.0.1:8899'; const BREAK = process.env.BREAK || '';
const ROOT = path.join(__dirname, '..');
const GLOBE_JS = fs.readFileSync('/home/claude/spike/node_modules/globe.gl/dist/globe.gl.min.js', 'utf8');
const CAT = fs.readFileSync(path.join(ROOT, 'phase1/skycraft/catalogue/craft-sun-2024-12-R1.json'));
const SIDE = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/sun/wispr/wispr-inner-20241224T115047.json'), 'utf8'));
const IMG = fs.readFileSync(path.join(ROOT, 'assets/sun/wispr/wispr-inner-20241224T115047.webp'));
const BREAKS = {
  'no-integrity': ['wisprstill.js', "if (await sha(buf) !== want) throw new Error('integrity'); return buf;", 'return buf;'],
  'arrow-sign': ['wisprstill.js', 'const W = j.width, H = j.height, cx = (W - 1) / 2, cy = (H - 1) / 2, a = j.north_at_centre_deg_from_up * Math.PI / 180', 'const W = j.width, H = j.height, cx = (W - 1) / 2, cy = (H - 1) / 2, a = -j.north_at_centre_deg_from_up * Math.PI / 180'],
  eager: ['wisprstill.js', "if ('IntersectionObserver' in window) {", "if (false) {"],
  'decode-outside-deadline': ['wisprstill.js', 'const j = await Promise.race([work, deadline]);', 'const j = await work;'],
  'no-revoke': ['wisprstill.js', 'if (url) { URL.revokeObjectURL(url); url = null; }', 'if (url) { url = null; }'],
  'caption-latest': ['sun.html', 'WISPR inner camera, 24 Dec 2024 11:50:47 UTC (mid-exposure).', 'Latest WISPR inner camera view, 24 Dec 2024 11:50:47 UTC (mid-exposure).'],
};
if (BREAK && !(BREAK in BREAKS)) { console.log('FAIL unknown break ' + BREAK); process.exit(1); }
let pass = 0, fail = 0;
const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 500) : ''); } };
const CAPTION = 'WISPR inner camera, 24 Dec 2024 11:50:47 UTC (mid-exposure). Processed, background-subtracted white-light image of the corona beside the Sun; the Sun is off the left edge. Arrow: solar north, as seen at the image centre. NASA/NRL/JHUAPL · display processing: Mother Earth.';

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mk = async (opt = {}) => {
    const ctx = await b.newContext({ viewport: { width: opt.w || 1000, height: 900 }, reducedMotion: 'reduce' });
    const errs = [], reqs = [];
    await ctx.route(/fonts\.googleapis/, r => r.abort());
    await ctx.route('**/unpkg.com/globe.gl**', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: GLOBE_JS }));
    for (const f of ['wisprstill.js', 'sun.html']) await ctx.route(`**/${f}*`, r => { let s = fs.readFileSync(path.join(ROOT, f), 'utf8');
      if (BREAK && BREAKS[BREAK][0] === f) { const [, a, c] = BREAKS[BREAK]; if (!s.includes(a)) { console.log('FAIL break did not apply: ' + BREAK); process.exit(1); } s = s.replace(a, c); }
      if (f === 'sun.html') s = s.replace(/<script>\/\* Sun viewer \(tiles host\)[\s\S]*?<\/script>\n/, '');   // the full page, as ?design=full runs it (Sun viewer, 18 Dec 2026)
      r.fulfill({ status: 200, contentType: f.endsWith('.js') ? 'application/javascript' : 'text/html', body: s }); });
    if (opt.img) await ctx.route('**/assets/sun/wispr/*.webp', r => opt.img.status ? r.fulfill({ status: opt.img.status, body: 'no' }) : r.fulfill({ status: 200, contentType: 'image/webp', body: opt.img.body }));
    if (opt.side) await ctx.route('**/assets/sun/wispr/*.json', r => r.fulfill({ status: opt.side.status, body: 'no' }));
    await ctx.route(/workers\.dev/, r => { const p = new URL(r.request().url()).pathname, H = { 'access-control-allow-origin': '*' };
      if (p === '/catalogue/skycraft/craft-sun-2024-12-R1') return r.fulfill({ status: 200, contentType: 'application/json', headers: H, body: CAT });
      return r.fulfill({ status: 503, headers: H, body: '{}' }); });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('request', q => reqs.push(q.url()));
    return { ctx, p, errs, reqs };
  };
  const open = async o => { await o.p.goto(BASE + '/sun.html', { waitUntil: 'domcontentloaded' });
    await o.p.waitForFunction(() => window.ME && ME.craftState && ME.craftState().status === 'ready' && document.getElementById('parker-data').dataset.ready, null, { timeout: 25000 }).catch(() => {}); await o.p.waitForTimeout(300); };
  const near = async o => { await o.p.evaluate(() => document.getElementById('wispr-still').scrollIntoView()); await o.p.waitForFunction(() => document.getElementById('wispr-still').dataset.ready, null, { timeout: 20000 }).catch(() => {}); await o.p.waitForTimeout(200); };
  const D = o => o.p.evaluate(() => ({ ...document.getElementById('wispr-still').dataset }));

  // ---------- W1–W3, W6
  {
    const o = await mk(); await open(o);
    ok('W1 not fetched at first paint (the panel is far below on a 1000x900 screen)', !o.reqs.some(u => /assets\/sun\/wispr\//.test(u)) && !(await D(o)).ready, o.reqs.filter(u => /wispr/.test(u)));
    await near(o);
    const s = await o.p.evaluate(() => { const i = document.getElementById('ws-img'); return { ready: document.getElementById('wispr-still').dataset.ready, state: document.getElementById('ws-state').textContent, hidden: document.getElementById('ws-fig').hidden, nw: i.naturalWidth, nh: i.naturalHeight, cap: document.querySelector('#ws-fig figcaption').textContent, help: document.querySelector('#wispr-still .cscale').textContent, alt: i.alt, h: document.getElementById('ws-h').textContent }; });
    ok('W1 loaded: the 960 x 1024 picture shown, state "A dated view from Parker: 24 Dec 2024, 11:50:47 UTC"', s.ready === '1' && !s.hidden && s.nw === 960 && s.nh === 1024 && s.state === 'A dated view from Parker: 24 Dec 2024, 11:50:47 UTC' && s.h === 'What Parker saw', s);
    ok('W1 caption exactly (camera, mid-exposure UTC time, processed and background-subtracted, Sun off the left edge, arrow meaning, credit); never "latest"', s.cap === CAPTION && !/latest/i.test(s.cap + s.help + s.state), s.cap);
    ok('W1 help: a single dated view that does not change with the hour; not a measurement, not a temperature map, not the globe; archive copy, current-release match not verified', /A single dated view; it does not change with the drawing’s time/.test(s.help) && /not a measurement at the spacecraft, not a temperature map and not part of the Sun globe/.test(s.help) && /whether it matches the WISPR team’s current release was not verified/.test(s.help), s.help);
    ok('W1 the picture has a text alternative', s.alt.length > 60 && /24 December 2024/.test(s.alt), s.alt);
    const g = await o.p.evaluate(() => { const l = document.querySelector('#ws-over .wsn line'), t = document.querySelector('#ws-over .wss text');
      return { x1: +l.getAttribute('x1'), y1: +l.getAttribute('y1'), x2: +l.getAttribute('x2'), y2: +l.getAttribute('y2'), ang: +document.querySelector('#ws-over .wsn').dataset.angle, sx: +t.getAttribute('x'), sy: +t.getAttribute('y'), st: t.textContent }; });
    const drawn = Math.atan2(g.x2 - g.x1, -(g.y2 - g.y1)) * 180 / Math.PI;
    ok('W2 the arrow starts at the image centre and points 9.62° anticlockwise of up (the sidecar\'s WCS value, matching GPT\'s independent -9.62216°)', Math.abs(g.x1 - 479.5) < 0.06 && Math.abs(g.y1 - 511.5) < 0.06 && Math.abs(drawn - SIDE.north_at_centre_deg_from_up) < 0.1 && Math.abs(SIDE.north_at_centre_deg_from_up + 9.62) < 0.01 && drawn < 0, { g, drawn });
    ok('W2 the Sun label sits at the left edge at the Sun centre\'s row (514.4 from the top); not mirrored', g.sx < 20 && Math.abs(g.sy - (SIDE.sun_row_from_top + 12)) < 0.2 && /Sun/.test(g.st) && SIDE.mirrored === false && SIDE.sun_side === 'left', g);
    ok('W2 the sidecar carries the FITS dates, camera, level, versions, the provider L3 steps and the unverified-release note', SIDE.date_avg === '2024-12-24T11:50:47.507Z' && SIDE.date_obs === '2024-12-24T11:50:29.843Z' && SIDE.date_end === '2024-12-24T11:51:05.172Z' && SIDE.level === 'L3' && SIDE.version === 1 && SIDE.vers_cal === '20240215'
      && ['L3 file processed with WISPR_mk_L3.pro 3.0', 'Grand Minimum Model ( 0.10 perc.) created from Orbits: 020-021-022-', 'Image brightness corrected by (S/C distance)^2.3, normalized at 0.200 AU', 'Remnant Bias: Correction applied.'].every(x => SIDE.provider_processing.includes(x)) && /unverified/.test(SIDE.source.release_note) && SIDE.source.sha256 === 'c076f062427580c0872eb2a0144f7c736d79ab94e4568403c1539c046a4a2794');
    const before = await o.p.evaluate(() => document.getElementById('wispr-still').innerHTML);
    await o.p.evaluate(() => { const r = document.getElementById('craft-range'); for (const v of [0, 300, 720]) { r.value = v; r.dispatchEvent(new Event('input')); } });
    ok('W3 moving the hourly slider changes nothing in the panel', before === await o.p.evaluate(() => document.getElementById('wispr-still').innerHTML));
    ok('W6 no request to NRL or SDAC', !o.reqs.some(u => /nrl\.navy\.mil|nascom\.nasa\.gov/.test(u)), o.reqs.filter(u => /nrl|nascom/.test(u)));
    ok('W1 no page errors', o.errs.length === 0, o.errs);
    await o.ctx.close();
  }
  // ---------- W4
  for (const [name, opt] of [['image missing (404)', { img: { status: 404 } }], ['image corrupted (one byte changed)', { img: { body: (() => { const x = Buffer.from(IMG); x[4000] ^= 1; return x; })() } }], ['sidecar missing (404)', { side: { status: 404 } }]]) {
    const o = await mk(opt); await open(o); await near(o);
    const r = await o.p.evaluate(() => ({ state: document.getElementById('ws-state').textContent, hidden: document.getElementById('ws-fig').hidden, ready: document.getElementById('wispr-still').dataset.ready, pd: document.getElementById('parker-data').dataset.ready }));
    ok(`W4 ${name}: "Image unavailable", the figure hidden`, r.state === 'Image unavailable' && r.hidden && r.ready === 'failed', r);
    await o.p.evaluate(() => { const s = document.getElementById('craft-range'); s.value = 500; s.dispatchEvent(new Event('input')); });
    ok(`W4 ${name}: the Parker charts and the slider are unaffected`, r.pd === '1' && (await o.p.evaluate(() => ME.craftState().i)) === 500 && (await o.p.locator('.pdchart').count()) === 4);
    await o.ctx.close();
  }
  // ---------- W7 (GPT C1): one deadline covers decoding; no late reveal; the object URL is always released
  {
    const stub = mode => `(() => { window.ME_WISPR_WAIT_MS = 1500; window.__made = 0; window.__revoked = 0;
      const c = URL.createObjectURL.bind(URL), r = URL.revokeObjectURL.bind(URL); URL.createObjectURL = b => { window.__made++; return c(b); }; URL.revokeObjectURL = u => { window.__revoked++; return r(u); };
      if ('${mode}' === 'real') return;
      const d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
      Object.defineProperty(HTMLImageElement.prototype, 'src', { configurable: true, get() { return d.get.call(this); }, set(v) {
        if (this.id !== 'ws-img') return d.set.call(this, v);
        window.__late = () => { if (this.onload) this.onload(); d.set.call(this, v); };   // what a late decode would do
        if ('${mode}' === 'error') setTimeout(() => this.onerror && this.onerror(), 50);   // decode fails
        /* 'stall': neither event arrives */ } });
    })();`;
    const run = async mode => { const o = await mk(); await o.ctx.addInitScript(stub(mode)); await open(o);
      await o.p.evaluate(() => document.getElementById('wispr-still').scrollIntoView());
      await o.p.waitForFunction(() => document.getElementById('wispr-still').dataset.ready, null, { timeout: 8000 }).catch(() => {});
      const r = await o.p.evaluate(() => ({ ready: document.getElementById('wispr-still').dataset.ready, url: document.getElementById('wispr-still').dataset.url, state: document.getElementById('ws-state').textContent, hidden: document.getElementById('ws-fig').hidden, made: window.__made, revoked: window.__revoked, src: document.getElementById('ws-img').getAttribute('src'), nw: document.getElementById('ws-img').naturalWidth }));
      let late = null; if (mode === 'stall') { await o.p.evaluate(() => window.__late && window.__late()); await o.p.waitForTimeout(400);
        late = await o.p.evaluate(() => ({ ready: document.getElementById('wispr-still').dataset.ready, state: document.getElementById('ws-state').textContent, hidden: document.getElementById('ws-fig').hidden })); }
      const pd = await o.p.evaluate(() => document.getElementById('parker-data').dataset.ready); await o.ctx.close(); return { r, late, pd }; };
    const ok1 = await run('real');
    ok('W7 success: the picture decodes and is shown, and its object URL is released once decoded (made 1, revoked 1); the decoded picture stays on screen', ok1.r.ready === '1' && !ok1.r.hidden && ok1.r.made === 1 && ok1.r.revoked === 1 && ok1.r.url === 'released' && ok1.r.nw === 960, ok1);
    const er = await run('error');
    ok('W7 decode error: "Image unavailable", figure hidden, URL released; Parker charts unaffected', er.r.ready === 'failed' && er.r.state === 'Image unavailable' && er.r.hidden && er.r.made === 1 && er.r.revoked === 1 && er.pd === '1', er);
    const st = await run('stall');
    ok('W7 decode never completes: the deadline settles it ("Image unavailable", not "loading…"), URL released', st.r.ready === 'failed' && st.r.state === 'Image unavailable' && st.r.hidden && st.r.made === 1 && st.r.revoked === 1 && st.pd === '1', st);
    ok('W7 a late load after the deadline does not reveal the picture or change the outcome', st.late && st.late.ready === 'failed' && st.late.state === 'Image unavailable' && st.late.hidden, st.late);
  }
  // ---------- W5
  {
    const o = await mk({ w: 360 }); await open(o); await near(o);
    const m = await o.p.evaluate(() => ({ sw: document.documentElement.scrollWidth, img: document.getElementById('ws-img').getBoundingClientRect(), over: document.getElementById('ws-over').getBoundingClientRect() }));
    ok('W5 360 px: no sideways scroll; the picture and its overlay fit and coincide', m.sw <= 360 && m.img.right <= 360 && Math.abs(m.img.width - m.over.width) < 1 && Math.abs(m.img.height - m.over.height) < 1, m);
    await o.ctx.close();
  }
  await b.close();
  console.log(`wispr-still-ui: ${pass} passed, ${fail} failed${BREAK ? ' (BREAK=' + BREAK + ')' : ''}`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('FAIL crashed', e && e.stack); process.exit(1); });
