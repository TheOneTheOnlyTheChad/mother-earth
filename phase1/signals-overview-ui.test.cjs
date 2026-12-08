/* Signals page, shared overview "Timescales at a glance" — signals-overview-ui preview, 8 Dec 2026.
 *   NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-overview-ui.test.cjs
 * Serves `git archive HEAD` through Playwright routes at http://localhost/ (external hosts blocked; Chromium).
 * Spec: docs/concepts/SIGNALS-OVERVIEW-PROPOSAL.md rev 2.1 (branch signals-overview-assess; GPT recheck PASS; O1–O6 per Chad).
 * Expected values are recomputed HERE from the released files (SOURCE.json, data files, section text); nothing is imported
 * from phase1/signals/build_overview.mjs or the module. Byte gates measure against the frozen integration base BASE_REF
 * (default bdcea3b, the main this branch was cut from), never against the historical radioastro 0b gate.
 * BREAK=<name>: module-* names transform the served module's ROWS/PANELS (loader SRI restamped); page-* names edit signals.html.
 * builder-* names mutate the builder in the export and regenerate its outputs there (a fault entering through the real build path).
 * The edit must apply (else exit 2) and the suite must fail.
 * r1 (8 Dec): GPT preview review R1–R3 — date-applicable quality (1h), label collisions (2l), truthful restored status (3j), Open wording (0h). */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'), os = require('os');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), BREAK = process.env.BREAK || '', BASE_REF = process.env.BASE_REF || 'bdcea3b858a9c5d7cee23be4b5c52d14d464297d';
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'overview-ui-')); execFileSync('sh', ['-c', `git -C "${ROOT}" archive HEAD | tar -x -C "${TMP}"`]);
const rd = p => fs.readFileSync(path.join(TMP, p), 'utf8'), J = p => JSON.parse(rd(p));
const BBREAKS = { 'quality-date-insensitive': [".filter(({ d0, d1 }) => d0 < c1 && d1 > c0)", ".filter(() => true)"] };
if (BBREAKS[BREAK]) { const bp = path.join(TMP, 'phase1/signals/build_overview.mjs'), src = fs.readFileSync(bp, 'utf8'), [a, z] = BBREAKS[BREAK];
  if (!src.includes(a)) { console.log(`BREAK ${BREAK} did not apply`); process.exit(2); }
  fs.writeFileSync(bp, src.replace(a, z)); execFileSync('node', [bp, '--write', '202612081100'], { stdio: 'pipe' }); console.log('BREAK applied (builder, outputs regenerated): ' + BREAK); }
const sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const C = 299792458, CAPS = { module: 13500, growth: 16500, css: 0 } /* caps accepted by Chad, 8 Dec; growth 16,000 -> 16,500 B when the §9 ionosphere row was added (Chad, 8 Dec) */, TARGETS = { module: 12000, growth: 3000, css: 600 };
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 500) : ''); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const near = (a, b, rel = 1e-6) => Math.abs(a - b) <= rel * Math.max(Math.abs(a), Math.abs(b), 1e-30);

// ---------- breaks
const RE_ROWS = /const ROWS = (\[.*?\]);\n/s;
const xRows = f => js => js.replace(RE_ROWS, (m0, j) => { const R = JSON.parse(j); f(R); return `const ROWS = ${JSON.stringify(R)};\n`; });
const find = (R, p, n, l) => R.find(r => r.p === p && r.n === n && (!l || r.l.startsWith(l)));
const MBREAKS = {
  'value-drift': xRows(R => { find(R, 'A', '§3').m[0][1] = 0.035; }),
  'clip-domain': js => js.replace("lo: 0.005, hi: 30000", "lo: 0.01, hi: 30000"),
  'type-swap': xRows(R => { find(R, 'A', '§4').m[0][0] = 'feat'; }),
  'merge-gaps': xRows(R => { const r = find(R, 'B', '§2', 'Kaolinite'); r.m = [['cov', r.m[r.m.length - 1][1], r.m[0][2]]]; }),
  'rate-substitution': xRows(R => { find(R, 'C', '§12B').m[1][1] = find(R, 'C', '§12B').m[1][2] = 1 / 4096; }),
  'clip-swap': xRows(R => { const a = find(R, 'D', '§5', 'A'), d = find(R, 'D', '§5', 'D'); [a.m, d.m] = [d.m, a.m]; }),
  'amplitude-axis': js => js.replace("u: 's', lo: 1e-5", "u: 'dB', lo: 1e-5"),
  'tick-collision': js => js.replace("(i % 2 ? 15 : 0)", "(narrow && i % 2 ? 15 : 0)"),   // restores the r0 desktop layout (one baseline)
};
const PBREAKS = {
  'no-static-table': [[/<!-- OVERVIEW TABLE BEGIN[\s\S]*?<!-- OVERVIEW TABLE END -->/, '']],
  'table-mismatch': [['spectrogram 12.2–1999.5 Hz', 'spectrogram 12.2–1990.5 Hz']],
  'iono-mention': [['Rows are grouped by what was measured', 'Rows (ionosphere included) are grouped by what was measured']],
  'late-reveal': [["if(k!==g)return;if(performance.now()-t0>MS)return fail(k,LATE);", "if(k!==g)return;"], ["if(k!==g||performance.now()-t0>MS)return fail(k,LATE);", "if(k!==g)return fail(k,LATE);"]],
  'no-retire-close': [["d.addEventListener('toggle',()=>{if(!d.open)stop('when you closed the overview')});", ""]],
  'no-retire-nav': [["addEventListener('hashchange',()=>{if(location.hash!=='#overview')stop('when you went to another section')});", ""]],
  'stale-status': [[";st.textContent=S0})})();", "})})();"]],
  'open-wording': [[/Show the figure \(about \d+ KB\)/, 'Show the figure (about 12 KB)']],
  'no-retire-hidden': [["document.addEventListener('visibilitychange',()=>{if(document.hidden)stop('because the page was hidden')});", ""]],
};
if (BREAK && !MBREAKS[BREAK] && !PBREAKS[BREAK] && !BBREAKS[BREAK]) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
const MOD_COMMITTED = rd('signals-overview.js'); let MOD = MOD_COMMITTED;
if (MBREAKS[BREAK]) { const z = MBREAKS[BREAK](MOD); if (z === MOD) { console.log(`BREAK ${BREAK} did not apply`); process.exit(2); } MOD = z; console.log('BREAK applied (module): ' + BREAK); }
const HTML_COMMITTED = rd('signals.html'); let HTML_RAW = HTML_COMMITTED;
if (PBREAKS[BREAK]) { for (const [a, z] of PBREAKS[BREAK]) { const y = HTML_RAW.replace(a, z); if (y === HTML_RAW) { console.log(`BREAK ${BREAK} did not apply: ${String(a).slice(0, 70)}`); process.exit(2); } HTML_RAW = y; } console.log('BREAK applied (page): ' + BREAK); }
const RE_LOADER = /(s\.src='signals-overview\.js\?v=\d+';s\.integrity=')[^']+'/;
const withMod = (js, html = HTML_RAW) => html.replace(RE_LOADER, `$1${sri(js)}'`);
const HTML = withMod(MOD);
const shortMs = (h, ms) => h.replace("MS=20000", `MS=${ms}`);
const noTimer = h => h.replace("tm=setTimeout(()=>fail(k,LATE),MS);", "tm=0;");   // test-only: leaves only the reveal-time deadline check

// ---------- independent expectations (recomputed from released files)
const S = n => J(`assets/signals/${n}/SOURCE.json`);
const html0 = HTML_COMMITTED, an = S('animals').recordings, sp = J('assets/signals/spectral/usgs-splib07a-beck-3.json');
const spectralRuns = k => { const R = sp[k].reflectance, W = sp.wavelength_um, out = []; let cur = null;
  W.forEach((w, i) => { const v = R[i] !== null && w >= 0.25 && w <= 3.0; if (v) { if (!cur) cur = [w, w]; else cur[1] = w; } else if (cur) { out.push(cur); cur = null; } }); if (cur) out.push(cur); return out; };
const sound = S('sound'), gwS = S('gw'), gwD = J('assets/signals/gw/gw150914-R1.json'), swD = J('assets/signals/swell/ndbc41025-2026-10-18_24-R1.json'), shD = J('assets/signals/schumann/nck-2023-02-10-20-freq.json');
const sch = S('schumann').modes, mag = S('magnetic'), sol = S('solar'), inf = S('infrasound');
const EXPECT = [   // [panel, section number, label prefix, [[type, a, b], ...]] in Hz (A, B) or s (C, D)
  ['A', '§3', 'Ocean', [['cov', 0.0325, 0.485]]],
  ['A', '§4', 'Under', [['cov', sound.grid.freq_edges_Hz[0], sound.grid.freq_edges_Hz[1]]]],
  ...['A', 'B', 'C', 'D'].map((k, i) => ['A', '§5', k, [['cov', an[k].bands[0][1], an[k].bands[1][0]], ['feat', ...[[14, 56], [100, 1000], [98, 500], [4000, 17000]][i]]]]),
  ['A', '§6', 'Seis', [['proc', 0.008, 8]]], ['A', '§7', 'Infra', [['proc', 0.02, 0.07]]],
  ['A', '§8', 'Schu', ['f1', 'f2', 'f3'].flatMap(f => [['proc', ...sch[f].range_hz], ['feat', sch[f].min, sch[f].max]])],
  ['A', '§12B', 'Grav', [['proc', 35, 350], ['feat', 35, 150]]],
  ['B', '§12A', 'MeerKAT', [['pass', 856e6, 1712e6], ['pass', 1.284e9, 1.284e9]]],
  ['B', '§11', 'Human', [['ref', 1030e6, 1030e6], ['ref', 1090e6, 1090e6]]],
  // §9 ionosphere (8 Dec 2026): recomputed from the committed payload's own text (the section's source), not from the page
  ['B', '§9', 'Ionosonde', [['cov', ...(() => { const t = J('phase1/signals/iono/gr13l/content.json').intro_html.match(/transmitted, in megahertz \(MHz\), from about ([\d.]+) to ([\d.]+) MHz/); return [t[1] * 1e6, t[2] * 1e6]; })()]]],
  ['B', '§1', 'Landsat', [[0.45, 0.51], [0.53, 0.59], [0.64, 0.67], [0.85, 0.88], [1.57, 1.65], [2.11, 2.29], [10.6, 11.19]].map(([a, b]) => ['pass', C / (b * 1e-6), C / (a * 1e-6)])],
  ...[['Kaolinite', 'kaolinite'], ['Hematite', 'hematite'], ['Lawn', 'grass']].map(([l, k]) => ['B', '§2', l, spectralRuns(k).map(([a, b]) => ['cov', C / (b * 1e-6), C / (a * 1e-6)])]),
  ['B', '§10', 'GOES', [['pass', C / 0.4e-9, C / 0.05e-9], ['pass', C / 0.8e-9, C / 0.1e-9]]],
  ['C', '§12B', 'Grav', [['src', 1 / 4096, 1 / 4096], ['plot', gwD.series.H1.strain_filtered.dt_s, gwD.series.H1.strain_filtered.dt_s]]],
  ...['A', 'B', 'C', 'D'].map(k => ['C', '§5', k, [['src', 1 / an[k].audio.source_rate, 1 / an[k].audio.source_rate]]]),
  ['C', '§4', 'Under', [['src', 1 / sound.audio.sample_rate_Hz, 1 / sound.audio.sample_rate_Hz]]],
  ['C', '§6', 'Seis', [['src', 0.05, 0.05], ['plot', 1, 1]]],
  ['C', '§9', 'Magn', [['sum', 60, 60]]], ['C', '§10', 'GOES', [['sum', 60, 60]]], ['C', '§3', 'Ocean', [['sum', 1800, 1800]]],
  ['C', '§7', 'Infra', [['sum', 1800, 1800]]], ['C', '§8', 'Schu', [['sum', 1800, 1800]]],
  ['D', '§12B', 'Grav', [['span', 0.8, 0.8]]],
  ...['A', 'B', 'C', 'D'].map(k => ['D', '§5', k, [['span', an[k].audio.seconds, an[k].audio.seconds]]]),
  ['D', '§4', 'Under', [['span', 60, 60]]], ['D', '§6', 'Seis', [['span', 3600, 3600]]], ['D', '§10', 'GOES', [['span', 14400, 14400]]],
  ['D', '§7', 'Infra', [['span', 259200, 259200]]], ['D', '§9', 'Magn', [['span', 259140, 259140]]],
  ['D', '§3', 'Ocean', [['span', 603000, 603000]]], ['D', '§8', 'Schu', [['span', (shD.n - 1) * 1800, (shD.n - 1) * 1800]]]];
const DOMAIN = { A: [0.005, 30000], B: [1e6, 1e19], C: [1e-5, 1e4], D: [0.1, 2e6] };   // B from 1 MHz since the ionosphere row (8 Dec 2026)
const NROWS = 42, NMARKS = 67;   // 41 released rows and 66 marks, plus the §9 ionosphere row (one mark), 8 Dec 2026
const secOf = l => /^§9 Ionosonde/.test(l) ? 'ionosphere' : SECTION[l.split(' ')[0]];
const SECTION = { '§1': 'em', '§2': 'spectral', '§3': 'swell', '§4': 'sound', '§5': 'calls', '§6': 'seismic', '§7': 'infrasound', '§8': 'schumann', '§9': 'magnetic', '§10': 'solar', '§11': 'radio', '§12A': 'radioastro', '§12B': 'gw' };

async function page(opts = {}) {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: opts.viewport || { width: 1200, height: 900 }, javaScriptEnabled: opts.js !== false });
  const log = { mod: 0, ext: [], reqs: [], bytes: 0 }, errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('request', r => { const u = r.url(); log.reqs.push(u); if (!u.startsWith('http://localhost/') && !/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u)) log.ext.push(u); });
  await p.route('**/*', async r => {
    const u = new URL(r.request().url()); if (u.host !== 'localhost') return r.abort();
    const rel = decodeURIComponent(u.pathname.slice(1)) || 'index.html';
    if (rel === 'signals.html') return r.fulfill({ contentType: 'text/html', body: opts.html || HTML });
    if (rel === 'signals-overview.js') { const n = ++log.mod; if (opts.modDelay) await sleep(opts.modDelay);
      if (opts.modStatus && opts.modStatus(n) !== 200) return r.fulfill({ status: opts.modStatus(n), body: '' }).catch(() => 0);
      const body = opts.modServed ? opts.modServed(n) : MOD; log.bytes += Buffer.byteLength(body); return r.fulfill({ contentType: 'application/javascript', body }).catch(() => 0); }
    const f = path.join(TMP, rel); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
    return r.fulfill({ body: fs.readFileSync(f) });
  });
  await p.goto('http://localhost/signals.html'); await p.waitForTimeout(120);
  return { b, p, log, errs };
}
const collisions = () => { const out = [];   // pairwise overlap of tick/axis labels within each panel (CSS px boxes)
  document.querySelectorAll('#ov-fig svg').forEach(s => { const L = [...s.querySelectorAll('text.ov-tk, text.ov-at')].map(t => ({ t: t.textContent, r: t.getBoundingClientRect() }));
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i].r, b = L[j].r;
      const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left), oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ox > -4 && oy > 1) out.push([s.dataset.panel, L[i].t, L[j].t, Math.round(ox * 10) / 10]); } }); return out; };   // same line: at least 4 px clear
const openBox = p => p.evaluate(() => { document.getElementById('ov-box').open = true; });
const press = p => p.click('#ov-open');
const status = p => p.textContent('#ov-status');
const shown = p => p.evaluate(() => { const v = document.getElementById('ov-fig'); return !v.hidden && v.querySelectorAll('svg').length === 4; });
const waitShown = (p, ms = 5000) => p.waitForFunction(() => /^Shown|could not be shown|Stopped/.test(document.getElementById('ov-status').textContent), null, { timeout: ms }).catch(() => 0);
const marksDom = p => p.evaluate(() => [...document.querySelectorAll('#ov-fig svg')].map(s => ({ panel: s.dataset.panel,
  rows: (() => { const out = []; let cur = null; for (const el of s.querySelectorAll('a, g.ov-mk')) { if (el.tagName === 'a') { cur = { label: el.textContent, href: el.getAttribute('href'), m: [] }; out.push(cur); } else cur.m.push([el.dataset.type, +el.dataset.a, +el.dataset.b]); } return out; })() })));

(async () => {
  // 0. build level and bytes
  ok('0a builder check: rows, module constant, static table and SRI agree (committed files)', (() => { try { execFileSync('node', [path.join(TMP, 'phase1/signals/build_overview.mjs'), '--check'], { stdio: 'pipe' }); return true; } catch (e) { return false; } })());
  ok('0b committed loader SRI matches the committed module', HTML_COMMITTED.includes(`integrity='${sri(MOD_COMMITTED)}'`));
  const base = { html: execFileSync('git', ['-C', ROOT, 'show', `${BASE_REF}:signals.html`]).length, css: execFileSync('git', ['-C', ROOT, 'show', `${BASE_REF}:signals.css`]).length };
  // Since the §9 ionosphere activation (8 Dec 2026) signals.html also carries that separately reviewed feature: the overview's own growth
  // is measured on the page with the feature removed by its builder's exact inverse (build_iono.py disable), not on the whole file.
  const HTML_OWN = fs.existsSync(path.join(TMP, 'signals-iono.js')) ? (() => { const o = path.join(os.tmpdir(), 'ov-own-' + process.pid); fs.rmSync(o, { recursive: true, force: true });
    execFileSync('python3', ['-I', path.join(TMP, 'phase1/signals/build_iono.py'), 'disable', '--keep-overview', '--tree', TMP, '--payload', path.join(TMP, 'phase1/signals/iono/gr13l'), '--out', o]);   // the overview's own §9 row stays counted here
    const h = fs.readFileSync(path.join(o, 'signals.html'), 'utf8'); fs.rmSync(o, { recursive: true, force: true }); return h; })() : HTML_COMMITTED;
  const sizes = { module: Buffer.byteLength(MOD_COMMITTED), growth: Buffer.byteLength(HTML_OWN) - base.html, css: Buffer.byteLength(rd('signals.css')) - base.css };
  ok(`0c module ≤ ${CAPS.module} B (cap accepted by Chad; earlier target ${TARGETS.module})`, sizes.module <= CAPS.module, sizes.module);
  ok(`0d signals.html growth vs frozen base ≤ ${CAPS.growth} B (cap accepted by Chad; earlier target ${TARGETS.growth})`, sizes.growth > 0 && sizes.growth <= CAPS.growth, sizes.growth);
  ok('0e signals.css unchanged', sizes.css === CAPS.css, sizes.css);
  ok('0f module makes no request of its own and names no host', !/fetch\(|XMLHttpRequest|import\(|https?:\/\//.test(MOD_COMMITTED.replace('http://www.w3.org/2000/svg', '')));
  const ol = HTML.match(/Show the figure \(about (\d+) KB\)/);
  ok('0h the Open button states the module size it loads (whole decimal KB, from measured bytes)', ol && +ol[1] === Math.round(Buffer.byteLength(MOD) / 1000), [ol && ol[1], Buffer.byteLength(MOD)]);
  // 0i (8 Dec 2026): the released overview content is preserved: the rows of the overview release, unchanged and in order, plus only the §9 ionosphere row
  { const rel = JSON.parse(execFileSync('git', ['-C', ROOT, 'show', '66d8d1133477b6472eb469bf8f116708407e32f0:phase1/signals/overview_rows.json']).toString()), now = J('phase1/signals/overview_rows.json');
    const rest = now.filter(r => r.sec !== 'ionosphere'), added = now.filter(r => r.sec === 'ionosphere');
    ok('0i the 41 released rows are preserved exactly and in order; the only addition is the one §9 ionosphere row (Panel B)', JSON.stringify(rest) === JSON.stringify(rel) && rel.length === 41 && added.length === 1 && added[0].p === 'B', [rel.length, now.length]); }
  const added = execFileSync('git', ['-C', ROOT, 'diff', '--name-only', BASE_REF, 'HEAD']).toString().trim().split('\n').filter(Boolean).sort();
  // Records (Markdown anywhere, review evidence) change no served or tooling bytes. Every other change since the overview's base must belong
  // to the overview itself or to a later candidate enumerated here by its own files: the §9 ionosphere activation (C17, 8 Dec 2026).
  const record = f => /\.md$/.test(f) || /^reviews\/evidence\//.test(f);
  const overview = f => /^(signals\.html|signals-overview\.js|phase1\/signals\/(build_overview\.mjs|overview_rows\.json|release_manifest\.mjs)|phase1\/signals-overview-ui\.test\.cjs)$/.test(f);
  const ionosphere = f => /^(signals\.html|sources\.html|signals-iono\.js|assets\/signals\/ionosphere\/(SOURCE\.json|signals-iono-GR13L_20240502_102500\.webp)|phase1\/signals\/build_iono\.py|phase1\/signals\/iono\/.+|phase1\/fixtures\/signals-iono-synthetic\/.+|phase1\/signals-(iono-[a-z]+|magnetic-ui|animals-ui)\.test\.cjs)$/.test(f);
  const other = added.filter(f => !record(f) && !overview(f) && !ionosphere(f));
  ok('0g payload is bounded: every non-record change since the overview base is the overview\'s own or the enumerated ionosphere activation\'s', other.length === 0, other);

  // 1. static: JavaScript off; table complete; links; scoped exclusion
  { const { b, p, log } = await page({ js: false });
    const t = await p.evaluate(() => { const o = document.getElementById('overview'); const rows = [...o.querySelectorAll('table.ov-table tbody tr')].filter(r => r.querySelector('th[scope=row]'));
      return { n: rows.length, links: rows.map(r => r.querySelector('a')?.getAttribute('href')), ids: [...document.querySelectorAll('section[id]')].map(s => s.id), text: o.textContent, html: o.innerHTML,
        cells: rows.map(r => [r.querySelector('a')?.textContent, r.cells[1].innerHTML.split('<br>').length, r.cells[1].textContent]) }; });
    ok(`1a with JavaScript off, the static table has all ${NROWS} rows`, t.n === NROWS, t.n);
    ok('1b every row links to an existing section', t.links.length === NROWS && t.links.every(h => h && t.ids.includes(h.slice(1))), t.links);
    ok('1c units and the caption are present', /\(Hz\)/.test(t.text) && /\(s\)/.test(t.text) && /Bars that overlap or line up do not mean the phenomena are connected/.test(t.text));
    ok('1d nothing fetched with JavaScript off', log.mod === 0);
    // since 8 Dec 2026 the ionosphere has exactly one row; the term must not appear anywhere else in the block
    const ioRows = t.cells.filter(c => /iono/i.test(c[0] + c[2]));
    ok('1e the ionosphere appears only in its own row (one row, linking to #ionosphere); nowhere else in the block', ioRows.length === 1 && /^§9 Ionosonde/.test(ioRows[0][0])
      && t.links.filter(h => h === '#ionosphere').length === 1 && !/iono/i.test(t.html.replace(/<tr><th scope="row"><a href="#ionosphere">[\s\S]*?<\/tr>/, '')), ioRows.map(c => c[0]));
    const io = t.cells.find(c => /^§9 Ionosonde/.test(c[0] || ''));
    ok('1e2 the ionosphere row states what it is and what it is not: transmitted-frequency axis, approximate, one sounding, no cadence or record length', !!io
      && /coverage \(approximate\): transmitted-frequency axis of the chart, 1\.5–16 MHz \(one sounding; no cadence or record length is shown\)/.test(io[2]), io && io[2]);
    const exp = EXPECT.map(e => [e[1], e[3].length]);
    ok('1f table rows follow the expected sections and mark counts (figure/table parity)', JSON.stringify(t.cells.map(c => [c[0].split(' ')[0], c[1]])) === JSON.stringify(exp), t.cells.map(c => [c[0], c[1]]));
    const need = ['spectrogram 12.2–1999.5 Hz', 'so usable 10–2,000 Hz', 'displayed grid 10.74–999.02 Hz', '1–24 kHz not in the clip', '0.2536–0.4071 µm', '0.4111–0.828 µm', '0.851–2.976 µm',
      '0.2481 µm is below the plot', 'source 1/4096 s', 'plotted 1/2048 s', 'playback resampled to 4000/s', 'averaging position undocumented', 'stamp instant not established', 'processed band 0.008–8 Hz'];
    const miss = need.filter(s => !t.text.includes(s)); ok('1g table text carries the qualifications (gaps, stages, label conventions)', miss.length === 0, miss);
    // 1h: NOAA quality rows apply by date and band. Recomputed here: the rows whose date interval overlaps each clip.
    const qExp = ['A', 'B', 'C', 'D'].map(k => { const r = an[k], c0 = Date.parse(r.nominal_start_utc), c1 = c0 + r.audio.seconds * 1000;
      const app = r.quality.filter(x => { const [d0, d1] = x[3].split(' to ').map(s => Date.parse(s + 'Z')); return d0 < c1 && d1 > c0; });
      return [k, r.nominal_start_utc.slice(0, 10), app.map(x => `${x[0]} ${(+x[1]).toLocaleString('en-US')}–${(+x[2]).toLocaleString('en-US')} Hz`), r.quality.length - app.length]; });
    const qRow = k => (t.cells.find(c => c[0].startsWith('§5 ' + k)) || [, , ''])[2], qBasis = await p.evaluate(() => [...document.querySelectorAll('#overview table.ov-table tbody tr')].filter(r => r.querySelector('th[scope=row]') && /^§5/.test(r.querySelector('a').textContent)).slice(0, 4).map(r => r.cells[2].textContent));
    const qBad = qExp.filter(([k, d, app], i) => qBasis[i] !== undefined && !qBasis[i].includes(`NOAA quality on the clip date (${d}): ${app.join(', ')};`));
    ok('1h quality metadata applies by the clip date and band: blue whale keeps Compromised 20–50 Hz; dolphins (4 Sep 2019) show Good 20–24,000 Hz and not the later Compromised period', qBad.length === 0 && qExp[0][2].includes('Compromised 20–50 Hz') && qExp[3][2].length === 1 && qExp[3][3] === 1 && !/Compromised 0–24,000/.test(qBasis[3]), [qBad, qBasis[3], qExp[3]]);
    void qRow;
    await b.close(); }

  // 2. Open: one request; figure; values, types, domains, gaps, stages, durations
  { const { b, p, log, errs } = await page(); await openBox(p);
    const before = log.reqs.length; await press(p); await waitShown(p);
    ok('2a Open shows four panels', await shown(p) && new RegExp(`^Shown: ${NMARKS} marks in four panels`).test(await status(p)), await status(p));
    const nr = log.reqs.slice(before); ok('2b exactly one request (the module); no external hosts', nr.length === 1 && /signals-overview\.js\?v=\d{12}$/.test(nr[0]) && log.ext.length === 0, [nr, log.ext]);
    const D = await marksDom(p), rows = D.flatMap(x => x.rows.map(r => ({ ...r, panel: x.panel })));
    ok(`2c ${NROWS} rows drawn, each label linking to its section`, rows.length === NROWS && rows.every(r => r.href === '#' + secOf(r.label)), rows.map(r => [r.label, r.href]));
    let bad = [];
    EXPECT.forEach(([pp, n, l, marks], i) => { const r = rows[i]; if (!r || r.panel !== pp || r.label.split(' ')[0] !== n || !r.label.split(' ').slice(1).join(' ').startsWith(l)) { bad.push(['row', i, r && r.label]); return; }
      if (r.m.length !== marks.length) { bad.push(['count', r.label, r.m.length, marks.length]); return; }
      marks.forEach(([t, a, b2], j) => { const [ty, ra, rb] = r.m[j]; if (ty !== t) bad.push(['type', r.label, j, ty, t]); if (!near(ra, a, 2e-6) || !near(rb, b2, 2e-6)) bad.push(['value', r.label, j, ra, rb, a, b2]); }); });
    ok('2d every mark: type (one per mark, rows keep their combinations) and values equal the released sources', bad.length === 0, bad.slice(0, 6));
    const domain = await p.evaluate(() => 0); void domain;
    const outside = rows.flatMap(r => r.m.filter(([, a, b2]) => a < DOMAIN[r.panel][0] || b2 > DOMAIN[r.panel][1]).map(x => [r.label, x]));
    const modDom = await p.evaluate(src => { const m = src.match(/const PANELS = \[([\s\S]*?)\];/)[1]; return [...m.matchAll(/p: '(\w)'[^}]*?lo: ([\d.e+-]+), hi: ([\d.e+-]+)/g)].map(x => [x[1], +x[2], +x[3]]); }, MOD);
    ok('2e every endpoint lies inside its panel domain, and the domains are the specified ones', outside.length === 0 && JSON.stringify(modDom) === JSON.stringify(Object.entries(DOMAIN).map(([k, v]) => [k, ...v])), [outside.slice(0, 3), modDom]);
    const sec = await p.evaluate(() => { const s = document.querySelector('#ov-fig svg[data-panel="A"]'); return [...s.querySelectorAll('text.ov-tk')].map(t => [Math.round(+t.getAttribute('x')), t.getAttribute('y'), t.textContent]); });
    const ys = [...new Set(sec.map(x => x[1]))].sort((a, b) => a - b), topL = sec.filter(x => x[1] === ys[0]), botL = sec.filter(x => x[1] === ys[ys.length - 1]);
    const pair = botL.map(([x, , t]) => [t, (topL.find(u => u[0] === x) || [])[2]]);
    ok('2f Panel A secondary scale is the reciprocal at each labelled tick (1 Hz ↔ 1 s, 10 Hz ↔ 100 ms, 0.01 Hz ↔ 100 s)', ['1 Hz|1 s', '10 Hz|100 ms', '0.01 Hz|100 s'].every(s => pair.some(([a, z]) => `${a}|${z}` === s)), pair);
    const lens = await p.evaluate(() => { const units = [...document.querySelectorAll('#ov-fig text.ov-at')].map(t => t.dataset.unit); const h = {};
      document.querySelectorAll('#ov-fig g.ov-mk').forEach(g => { const bb = g.getBBox(); (h[g.dataset.type] = h[g.dataset.type] || new Set()).add(Math.round(bb.height)); });
      return { units, heights: Object.fromEntries(Object.entries(h).map(([k, v]) => [k, [...v]])) }; });
    ok('2g no amplitude encoding: axis units only Hz, s and m; each mark type has one fixed height (nothing encodes a level)', lens.units.every(u => ['Hz', 's', 'm'].includes(u)) && Object.values(lens.heights).every(v => v.length === 1), lens);
    const kao = rows.find(r => /Kaolinite/.test(r.label)), gra = rows.find(r => /Lawn/.test(r.label)), hem = rows.find(r => /Hematite/.test(r.label));
    ok('2h spectral marks keep their gaps (kaolinite 3 runs, grass 3, hematite 1) inside the plotted 0.25–3.0 µm', kao.m.length === 3 && gra.m.length === 3 && hem.m.length === 1 && [kao, gra, hem].every(r => r.m.every(([, a, b2]) => C / b2 >= 0.25e-6 - 1e-12 && C / a <= 3.0e-6 + 1e-12)), [kao.m.length, gra.m.length, hem.m.length]);
    const gwC = rows.find(r => r.panel === 'C' && /^§12B/.test(r.label)), aC = rows.find(r => r.panel === 'C' && /^§5 A/.test(r.label));
    ok('2i cadence stages: §12B source 1/4096 s and plotted 1/2048 s; §5A source 1/2000 s (not its 4000/s playback)', gwC.m[0][0] === 'src' && near(gwC.m[0][1], 1 / 4096) && gwC.m[1][0] === 'plot' && near(gwC.m[1][1], 1 / 2048) && near(aC.m[0][1], 1 / 2000), [gwC.m, aC.m]);
    const d5 = rows.filter(r => r.panel === 'D' && /^§5/.test(r.label)).map(r => [r.label.split(' ')[1], r.m[0][1]]);
    ok('2j §5 durations map to clips A–D in order', d5.length === 4 && ['A', 'B', 'C', 'D'].every((k, i) => d5[i][0] === k && near(d5[i][1], an[k].audio.seconds, 2e-6)), d5);
    ok('2k no page errors', errs.length === 0, errs);
    const coll = await p.evaluate(collisions); ok('2l no two axis or tick labels overlap or sit closer than 4 px at 1200 px (named day/week ticks included)', coll.length === 0, coll.slice(0, 4));
    const ap = await p.evaluate(() => [...document.querySelectorAll('#ov-fig g.ov-mk')].filter(g => /\(approximate\)$/.test(g.querySelector('title').textContent)).map(g => g.dataset.type));
    ok('2m the five approximate features and the one approximate ionosphere coverage (8 Dec 2026) are marked approximate in the figure', ap.filter(t => t === 'feat').length === 5 && ap.filter(t => t === 'cov').length === 1 && ap.length === 6, ap);
    await b.close(); }

  // 3. lifecycle: double press, close/navigate/hide while loading, late reveal, failures, retry, pagehide
  { const { b, p, log } = await page({ modDelay: 600 }); await openBox(p); await press(p);
    await p.evaluate(() => { const o = document.getElementById('ov-open'); o.disabled = false; o.click(); });   // a second press reaching the handler while loading (disabled state bypassed on purpose)
    await waitShown(p); await sleep(800); ok('3a a second press while loading is ignored: one request, one figure', log.mod === 1 && await shown(p), log.mod); await b.close(); }
  for (const [name, act, want] of [
    ['3b closing the overview while loading', p => p.evaluate(() => { document.getElementById('ov-box').open = false; }), /Stopped when you closed the overview/],
    ['3c navigating to a section while loading', p => p.evaluate(() => { location.hash = '#swell'; }), /Stopped when you went to another section/],
    ['3d the page becoming hidden while loading (synthetic visibilitychange)', p => p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); }), /Stopped because the page was hidden/]]) {
    const { b, p } = await page({ modDelay: 1200 }); await openBox(p); await press(p); await sleep(200); await act(p); await sleep(1800);
    const s = await status(p), vis = await p.evaluate(() => !document.getElementById('ov-fig').hidden || document.getElementById('ov-fig').childElementCount > 0);
    ok(`${name} retires it: nothing revealed late`, want.test(s) && !vis, [s, vis]); await b.close(); }
  { const { b, p } = await page({ html: shortMs(HTML, 500), modDelay: 1200 }); await openBox(p); await press(p); await sleep(2200);
    const s = await status(p); ok('3e a module that arrives after the deadline is never revealed (watchdog)', /took longer than/.test(s) && !(await shown(p)), s); await b.close(); }
  { const { b, p } = await page({ html: noTimer(shortMs(HTML, 500)), modDelay: 1200 }); await openBox(p); await press(p); await sleep(2200);
    const s = await status(p); ok('3f with the watchdog held back, the reveal-time check still refuses a late figure', /took longer than/.test(s) && !(await shown(p)), s); await b.close(); }
  { const { b, p } = await page({ modStatus: n => n === 1 ? 404 : 200 }); await openBox(p); await press(p); await waitShown(p);
    const s1 = await status(p), tbl = await p.evaluate(() => document.querySelectorAll('#overview table.ov-table tbody tr').length);
    ok('3g a failed module: message names the failure, the table stays', /could not be shown \(its code could not be fetched/.test(s1) && tbl > 41 && !(await shown(p)), [s1, tbl]);
    await p.evaluate(() => document.getElementById('ov-status').textContent = ''); await press(p); await waitShown(p);
    ok('3h Try again succeeds with a good module', await shown(p), await status(p)); await b.close(); }
  { const { b, p } = await page({ modServed: () => MOD + '\n//x' }); await openBox(p); await press(p); await waitShown(p);
    ok('3i a module that does not match its fingerprint is refused', /could not be shown/.test(await status(p)) && !(await shown(p)), await status(p)); await b.close(); }
  { const { b, p, log } = await page(); const idle = await status(p); await openBox(p); await press(p); await waitShown(p);
    await p.evaluate(() => { dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })); dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })); });
    const r = await p.evaluate(() => ({ st: document.getElementById('ov-status').textContent, hid: document.getElementById('ov-fig').hidden, empty: !document.getElementById('ov-fig').firstChild, btn: !document.getElementById('ov-open').hidden && !document.getElementById('ov-open').disabled }));
    ok('3j pagehide then pageshow (synthetic): figure released, button enabled, and the status is the idle text, not a stale "Shown"', r.hid && r.empty && r.btn && r.st === idle, { ...r, idle });
    await press(p); await waitShown(p);
    ok('3k an explicit Open afterwards shows one current figure without a second module request', await shown(p) && log.mod === 1 && /^Shown/.test(await status(p)), [log.mod, await status(p)]); await b.close(); }

  // 4. narrow layout, keyboard
  { const { b, p, errs } = await page({ viewport: { width: 390, height: 844 } }); await openBox(p); await press(p); await waitShown(p);
    const r = await p.evaluate(() => { const out = []; document.querySelectorAll('#ov-fig svg').forEach(s => { const vb = s.viewBox.baseVal; s.querySelectorAll('text').forEach(t => { const bb = t.getBBox(); if (bb.x < -0.5 || bb.x + bb.width > vb.width + 0.5) out.push([s.dataset.panel, t.textContent, Math.round(bb.x), Math.round(bb.x + bb.width), vb.width]); }); });
      return { layout: document.getElementById('ov-fig').dataset.layout, over: document.documentElement.scrollWidth - innerWidth, clipped: out }; });
    ok('4a at 390 px: narrow layout, no page overflow, no text outside its panel', r.layout === 'narrow' && r.over <= 0 && r.clipped.length === 0, r);
    const coll = await p.evaluate(collisions); ok('4b no two axis or tick labels overlap or sit closer than 4 px at 390 px', coll.length === 0, coll.slice(0, 4));
    ok('4c no page errors at 390 px', errs.length === 0, errs); await b.close(); }
  { const { b, p } = await page(); await openBox(p); await press(p); await waitShown(p);
    const r = await p.evaluate(() => { const ln = [...document.querySelectorAll('#ov-fig svg a')]; ln[0].focus(); return { n: ln.length, focus: document.activeElement === ln[0], href: ln[0].getAttribute('href'),
      wide: [...document.querySelectorAll('#ov-fig svg')].every(s => { const vb = s.viewBox.baseVal; return [...s.querySelectorAll('text')].every(t => { const bb = t.getBBox(); return bb.x >= -0.5 && bb.x + bb.width <= vb.width + 0.5; }); }) }; });
    ok('4d figure links are keyboard-focusable and real links; no text outside its panel at 1200 px', r.n === NROWS && r.focus && r.href === '#swell' && r.wide, r); await b.close(); }

  const measured = `module ${sizes.module} B (accepted cap ${CAPS.module}; earlier target ${TARGETS.module}); signals.html growth ${sizes.growth} B vs ${BASE_REF.slice(0, 7)} (accepted cap ${CAPS.growth}; earlier target ${TARGETS.growth}); signals.css growth ${sizes.css} B; first Open = module only`;
  console.log('measured: ' + measured);
  console.log(`signals-overview-ui: ${pass}/${pass + fail} passed`);
  process.exit(fail ? 1 : 0);
})();
