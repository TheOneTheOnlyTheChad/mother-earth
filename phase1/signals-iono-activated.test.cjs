/* Signals page, section 9 ionosphere — ACTIVATED tree check (C17 activation preview; Chad's go, 8 Dec 2026).
 *   NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-iono-activated.test.cjs [git-ref, default HEAD]
 *   Local only, with the retained private inputs (never committed):
 *     SIGNALS_IONO_SRC=<dir with the three retained GR13L PNGs and three ionogram lists>
 *     SIGNALS_IONO_PAYLOAD=<dir with the earlier payload revisions r1 content.json and _previous-r0/content.json>
 *     SIGNALS_IONO_PRIVATE=<dir with the private correspondence files>
 *   CANDIDATE_BASE=<ref> (default: git merge-base of the ref and origin/main) is the base the candidate's scope is measured from.
 * Proves, from the committed tree, the providers' conditions (SANSA 8 Dec 2026; GIRO/LGDC 7 Dec 2026) and the release boundary:
 *   - build_iono.py check-activated passes: only the permitted WebP, once, at its path; the other private material absent
 *     (other ionograms by sha256 and, locally, by pixels; ionogram lists; earlier payload revisions; re-encoded copies; the
 *     private correspondence, locally, beyond what the candidate's base already held); controls show each rule bites;
 *   - reproducible: enable(disable(tree)) rebuilds signals.html, sources.html, the module, the image and SOURCE.json byte for byte;
 *     disable(tree) passes the disabled check with every retained hash forbidden;
 *   - the builder refuses a payload without the exact acknowledgement, the source link, or a label on a quoted autoscaled value;
 *   - in Chromium (external hosts blocked): nothing fetched before Open; the acknowledgement and the original source link sit
 *     with the image and are visible without loading; every quoted autoscaled value is labelled; Open = module + the permitted
 *     image; the labels are a separate SVG layer that switches off and leaves the image's pixels unchanged;
 *   - the released overview is untouched and still works beside it (builder --check; byte-identical block; 66 marks, one request);
 *   - served scope: against the candidate's base only signals.html, sources.html, signals-iono.js and the ionosphere asset folder change.
 * BREAK=<name> edits the served copy (the loader SRI is restamped for module edits); the edit must apply (else exit 2) and the suite must fail. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), crypto = require('crypto'), os = require('os');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), REF = process.argv[2] || 'HEAD', BREAK = process.env.BREAK || '';
const AUTO = 'autoscaled — not manually verified';
const ACK = 'Ionogram: Grahamstown/Makhanda ionosonde (GR13L), operated by the South African National Space Agency (SANSA). Data accessed via the Global Ionospheric Radio Observatory (GIRO) and the Lowell GIRO Data Center (LGDC), University of Massachusetts Lowell. Used with permission for noncommercial educational purposes.';
const SRC_URL = 'https://lgdc.uml.edu/ionoweb/ionoimage?ursiCode=GR13L&mid=56584324&time=2024-05-02T10:25:00';
const WEBP = 'assets/signals/ionosphere/signals-iono-GR13L_20240502_102500.webp', WEBP_SHA = '6f36e687ecd96675cbbd6e558b02e5b3307f0db1752b94c613c087b64af7f4f6';
const FORBID = ['21eb509a954824741bec62cabcffd4d75e91c62a9b335f2dc75a69d0f7a85aad',   // A1 PNG as retrieved (only the WebP is published)
  'bda2bfd251bdc921bb601d741e20c3383aa63432c925e88aa3eac3547a8912fb', '5bbb3cab506eba35c44a0f0936b43bd2d2898496afe6151ae6763bad1ce45ec3',   // A2, A3: not permitted
  '3029621069138fc14db1706f7d9a348b50ee04784871cdf903f42ca91ed73251', 'ab00c79e504dcf99373102fbeb32a28228e93e1036f31d5c191f367c44c2370c',
  '70bffe3fd06e6ecd3ef872caa8756c2c9299ddba12bb1e7529654aedca3461dd',               // the three retained ionogram lists
  'fbe837ba139ef89f5cf3d3e05640f9dd05ae4a894c8df8a0eddef7075b0f83a9', '1b215ccec167a23fc70189fc958ec1db6da0099537c26533678b1d23e824ad08'];   // payload r1, r0
const BUDGET = { firstOpen: 26000, staticGrowth: 14000 };
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex'), sri = t => 'sha384-' + crypto.createHash('sha384').update(t).digest('base64');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'iono-act-')), T = path.join(TMP, 'tree');
const sh = (...a) => execFileSync(...a).toString();
fs.mkdirSync(T); execFileSync('sh', ['-c', `git -C "${ROOT}" archive "${REF}" | tar -x -C "${T}"`]);
const BUILD = path.join(T, 'phase1/signals/build_iono.py'), PAY = path.join(T, 'phase1/signals/iono/gr13l');
const C = JSON.parse(fs.readFileSync(path.join(PAY, 'content.json'), 'utf8'));
const BASE_REF = process.env.CANDIDATE_BASE || sh('git', ['-C', ROOT, 'merge-base', REF, 'origin/main']).trim();
let pass = 0, fail = 0; const ok = (name, cond, info) => { if (cond) pass++; else { fail++; console.log('FAIL', name, info !== undefined ? JSON.stringify(info).slice(0, 400) : ''); } };
const run = (args) => { try { return sh('python3', ['-I', BUILD, ...args]); } catch (e) { return 'FAILED ' + (e.stdout || '') + (e.stderr || ''); } };
const SRC = process.env.SIGNALS_IONO_SRC, PRIV = process.env.SIGNALS_IONO_PRIVATE, OLDPAY = process.env.SIGNALS_IONO_PAYLOAD;
const LOCAL = !!(SRC && PRIV && OLDPAY);
const BX = path.join(TMP, 'base'); fs.mkdirSync(BX); execFileSync('sh', ['-c', `git -C "${ROOT}" archive "${BASE_REF}" | tar -x -C "${BX}"`]);
const privArgs = LOCAL ? ['--forbid-pixels', path.join(SRC, 'signals-iono-GR13L_20240509_100500.png'), path.join(SRC, 'signals-iono-GR13L_20240511_100500.png'),
  '--permit-pixels', path.join(SRC, 'signals-iono-GR13L_20240502_102500.png'), '--baseline-tree', BX,
  '--forbid-text-from', ...fs.readdirSync(PRIV).map(f => path.join(PRIV, f))] : ['--permit-pixels', path.join(T, WEBP)];
const act = (tree, extra = []) => run(['check-activated', '--tree', tree, '--forbid-sha', ...FORBID, ...privArgs, ...extra]);

// 0. tree-level checks (no browser)
if (LOCAL) { const have = [...['signals-iono-GR13L_20240502_102500.png', 'signals-iono-GR13L_20240509_100500.png', 'signals-iono-GR13L_20240511_100500.png'].map(f => path.join(SRC, f)),
    ...fs.readdirSync(SRC).filter(f => /ionolist/.test(f)).map(f => path.join(SRC, f)), path.join(OLDPAY, 'content.json'), path.join(OLDPAY, '_previous-r0/content.json')].map(f => sha256(fs.readFileSync(f)));
  ok('0 setup: the private inputs are the retained ones (all eight forbidden hashes found among them)', FORBID.every(h => have.includes(h)), have.length); }
const a0 = act(T); console.log('check-activated:', a0.trim().slice(0, 600));
ok('0a check-activated passes on the complete export' + (LOCAL ? ' (with pixel and private-correspondence comparison against the base)' : ' (public mode: hashes; re-encodings of the permitted image)'), /"activated": true/.test(a0), a0);
let A = {}; try { A = JSON.parse(a0.trim().split('\n').pop()); } catch (e) { /* reported by 0a */ }
ok('0b exactly one copy of the permitted image, at its path', JSON.stringify(A.permitted_copies) === JSON.stringify([WEBP]), A.permitted_copies);
ok('0c the permitted image is the pinned WebP', sha256(fs.readFileSync(path.join(T, WEBP))) === WEBP_SHA && C.image[2] === WEBP_SHA);
const ctl = (name, mut, re, extra) => { const d = path.join(TMP, 'c-' + name); execFileSync('cp', ['-r', T, d]); mut(d); const r = act(d, extra); ok('0d control: ' + name, re.test(r), r.slice(0, 300)); };
ctl('a copy of the permitted image at another path is refused', d => fs.copyFileSync(path.join(d, WEBP), path.join(d, 'assets/extra.webp')), /permitted image outside its path/);
ctl('a copy of the permitted image in review evidence is refused (exactly one copy, by the helper itself)', d => { fs.mkdirSync(path.join(d, 'reviews/evidence/x'), { recursive: true }); fs.copyFileSync(path.join(d, WEBP), path.join(d, 'reviews/evidence/x/copy.webp')); }, /reviews\/evidence\/x\/copy\.webp \(permitted image outside its path\)/);
ctl('a re-encoded copy of the permitted image is refused', d => execFileSync('python3', ['-I', '-c', `from PIL import Image; Image.open(${JSON.stringify(path.join(d, WEBP))}).save(${JSON.stringify(path.join(d, 'assets/x.png'))})`]), /re-encoded copy of the permitted image/);
ctl('an extra file in the ionosphere asset folder is refused', d => fs.writeFileSync(path.join(d, 'assets/signals/ionosphere/extra.json'), '{}'), /asset folder holds/);
ctl('a forbidden hash anywhere is refused', d => fs.writeFileSync(path.join(d, 'reviews/x.bin'), 'not permitted'), /forbidden sha256/, ['--forbid-sha', sha256('not permitted')]);
ctl('payload content outside its two allowed paths is refused', d => fs.copyFileSync(path.join(d, 'phase1/signals/iono/gr13l/content.json'), path.join(d, 'reviews/content.json')), /ionosphere payload content/);
ctl('the acknowledgement changed on the page is refused', d => { const f = path.join(d, 'signals.html'); fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace('Used with permission for noncommercial educational purposes.', 'Used with permission.')); }, /section: acknowledgement not verbatim/);
ctl('the original source link removed from the Sources entry is refused', d => { const f = path.join(d, 'sources.html'); fs.writeFileSync(f, fs.readFileSync(f, 'utf8').split('href="' + SRC_URL.replace(/&/g, '&amp;') + '"').join('href="#"')); }, /sources\.html: original source page not linked/);
ctl('an unreviewed provider link is refused', d => { const f = path.join(d, 'signals.html'); fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace('</body>', '<a href="https://lgdc.uml.edu/ionoweb/other">x</a></body>')); }, /provider link not in the reviewed content/);
{ const pf = path.join(TMP, 'private-control.txt'); fs.writeFileSync(pf, 'A private line that must never be published, made up for this control only.\n');
  ctl('private-correspondence text inserted into a record is refused', d => fs.appendFileSync(path.join(d, 'STATUS.md'), '\nA private line that must never be published, made up for this control only.\n'), /private-correspondence marker/, ['--forbid-text-from', pf]); }
// R2 (GPT preview review, 8 Dec): the baseline comparison is by the actual marker set per path or archive member, not by count.
// Synthetic markers only (invented lines); the controls build a base and a candidate from copies of the tree.
{ const MA = 'Synthetic marker A, an invented private line used only by this committed control.', MB = 'Synthetic marker B, a second invented private line used only by this control.';
  const syn = path.join(TMP, 'synthetic-private.txt'); fs.writeFileSync(syn, MA + '\n' + MB + '\n');
  const mk = (name, text, zipText) => { const d = path.join(TMP, 'r2-' + name); execFileSync('cp', ['-r', T, d]);
    if (text) for (const [f, t] of Object.entries(text)) fs.writeFileSync(path.join(d, f), t);
    if (zipText !== undefined) execFileSync('python3', ['-I', '-c', `import zipfile,sys;z=zipfile.ZipFile(sys.argv[1],'w');z.writestr('record.txt',sys.argv[2]);z.close()`, path.join(d, 'reviews/r2-control.zip'), zipText]);
    return d; };
  const synAct = (tree, base) => run(['check-activated', '--tree', tree, '--forbid-sha', ...FORBID, '--permit-pixels', path.join(T, WEBP), '--baseline-tree', base, '--forbid-text-from', syn]);
  const B0 = mk('base', { 'reviews/r2-record.txt': 'record\n' + MA + '\n' }, 'record ' + MA);
  const r2 = (name, d, re) => { const r = synAct(d, B0); ok('0n R2 control: ' + name, re.test(r), r.slice(0, 260)); };
  r2('an unchanged pre-existing marker at the same path passes (reported as pre-existing, by count only)', mk('same', { 'reviews/r2-record.txt': 'record\n' + MA + '\n' }, 'record ' + MA), /"activated": true.*"reviews\/r2-record\.txt": 1/s);
  r2('an added marker fails', mk('added', { 'reviews/r2-record.txt': 'record\n' + MA + '\n' + MB + '\n' }, 'record ' + MA), /r2-record\.txt \(contains 1 private-correspondence marker\(s\) not at this path in the base; 1 pre-existing\)/);
  r2('a same-count replacement fails (the old count rule passed it)', mk('replaced', { 'reviews/r2-record.txt': 'record\n' + MB + '\n' }, 'record ' + MA), /r2-record\.txt \(contains 1 private-correspondence marker\(s\) not at this path in the base; 0 pre-existing\)/);
  r2('the same marker at a new path fails', mk('newpath', { 'reviews/r2-record.txt': 'record\n' + MA + '\n', 'reviews/r2-other.txt': MA + '\n' }, 'record ' + MA), /r2-other\.txt \(contains 1/);
  r2('a same-count replacement inside an archive member fails', mk('zip', { 'reviews/r2-record.txt': 'record\n' + MA + '\n' }, 'record ' + MB), /r2-control\.zip!record\.txt \(contains 1 private-correspondence marker\(s\) not at this path in the base; 0 pre-existing\)/);
  /* reports carry paths and counts only; no marker text is printed */ }

// reproducibility and the inverse
const DIS = path.join(TMP, 'disabled'), RE = path.join(TMP, 'rebuilt');
const KEY = (fs.readFileSync(path.join(T, 'signals.html'), 'utf8').match(/s\.src='signals-iono\.js\?v=([^']+)'/) || [])[1];
const d1 = run(['disable', '--tree', T, '--payload', PAY, '--out', DIS]);
const e1 = run(['enable', '--tree', DIS, '--payload', PAY, '--image-dir', path.join(T, 'assets/signals/ionosphere'), '--out', RE, '--key', KEY || 'x']);
const same = f => fs.existsSync(path.join(RE, f)) && Buffer.compare(fs.readFileSync(path.join(T, f)), fs.readFileSync(path.join(RE, f))) === 0;
const REB = ['signals.html', 'sources.html', 'signals-iono.js', WEBP, 'assets/signals/ionosphere/SOURCE.json'];
ok('0e reproducible: enable(disable(tree)) rebuilds the five activated files byte for byte', !/FAILED/.test(d1 + e1) && REB.every(same), [d1.slice(0, 200), e1.slice(0, 200), REB.filter(f => !same(f))]);
const dd = run(['check-disabled', '--tree', DIS, '--forbid-sha', ...FORBID, WEBP_SHA]);
ok('0f the inverse is clean: disable(tree), whose overview is rebuilt without the §9 row, passes the disabled check (every retained hash and the WebP forbidden)', /"disabled": true/.test(dd), dd);
// The overview's generated parts (its table between markers, the Open label, the loader key and SRI) legitimately differ since the ionosphere
// row was added to the overview (8 Dec 2026); everything else must be byte-identical to the candidate base.
const ovNorm = h => h.replace(/<!-- OVERVIEW TABLE BEGIN[\s\S]*?<!-- OVERVIEW TABLE END -->/, '<OVT>').replace(/Show the figure \(about \d+ KB\)/, '<OVL>')
  .replace(/s\.src='signals-overview\.js\?v=\d+';s\.integrity='[^']+'/, '<OVK>');
const baseSame = ovNorm(fs.readFileSync(path.join(DIS, 'signals.html'), 'utf8')) === ovNorm(fs.readFileSync(path.join(BX, 'signals.html'), 'utf8'))
  && Buffer.compare(fs.readFileSync(path.join(DIS, 'sources.html')), fs.readFileSync(path.join(BX, 'sources.html'))) === 0;
ok(`0g the inverse restores the candidate base (${BASE_REF.slice(0, 7)}): sources.html exactly; signals.html exactly outside the overview's generated table, Open label and loader pin`, baseSame);
// builder refusals (the providers' conditions are enforced before anything is built)
const enableWith = (name, mut, re) => { const d = fs.mkdtempSync(path.join(TMP, 'm-')), c = JSON.parse(JSON.stringify(C)); mut(c);
  fs.writeFileSync(path.join(d, 'content.json'), JSON.stringify(c)); const r = run(['enable', '--tree', DIS, '--payload', d, '--image-dir', path.join(T, 'assets/signals/ionosphere'), '--out', path.join(d, 'o'), '--key', 'x']);
  ok('0h builder refuses: ' + name, re.test(r), r.slice(0, 240)); };
enableWith('a credit without the exact acknowledgement', c => { c.credit_html = c.credit_html.replace('Used with permission for noncommercial educational purposes.', 'Used with permission.'); }, /credit_html does not carry the acknowledgement verbatim/);
enableWith('a Sources entry without the original source link', c => { c.sources_html = c.sources_html.split('href="' + SRC_URL.replace(/&/g, '&amp;') + '"').join('href="#"'); }, /sources_html does not link the original source page/);
enableWith('a mark quoting an autoscaled value without the label', c => { c.marks[1][4] = c.marks[1][4].replace(' (' + AUTO + ')', ''); }, /quoted autoscaled values without the label/);
enableWith('a description quoting hmF2 without the label', c => { c.describe_html = c.describe_html.replace('about 273 km, ' + AUTO, 'about 273 km'); }, /describe: 273/);
enableWith('SOURCE.json not repeating the acknowledgement', c => { c.source.acknowledgement = 'x'; }, /SOURCE\.json/);
// budgets and served scope
const MODB = fs.readFileSync(path.join(T, 'signals-iono.js')), firstOpen = MODB.length + C.image[1];
const DISK = path.join(TMP, 'disabled-keep-overview'); run(['disable', '--keep-overview', '--tree', T, '--payload', PAY, '--out', DISK]);
const growth = fs.statSync(path.join(T, 'signals.html')).size - fs.statSync(path.join(DISK, 'signals.html')).size;   // this feature only; the overview's row counts to the overview
ok(`0i first open (module + image) within ${BUDGET.firstOpen} B (D9)`, firstOpen <= BUDGET.firstOpen, firstOpen);
ok(`0j signals.html static growth within ${BUDGET.staticGrowth} B (D9)`, growth > 0 && growth <= BUDGET.staticGrowth, growth);
const served = f => !/^(phase1|reviews|docs)\//.test(f) && !/\.md$/.test(f) && !/^(LICENSE|\.gitignore)$/.test(f);
const changed = sh('git', ['-C', ROOT, 'diff', '--name-only', BASE_REF, REF]).trim().split('\n').filter(Boolean);
const servedChanged = changed.filter(served).sort();
ok(`0k served scope against the candidate base ${BASE_REF.slice(0, 7)}: only the ionosphere files and the overview module (its added row) change`, JSON.stringify(servedChanged) === JSON.stringify(['assets/signals/ionosphere/SOURCE.json', WEBP, 'signals-iono.js', 'signals-overview.js', 'signals.html', 'sources.html'].sort()), servedChanged);
// the released overview, untouched
let ov = ''; try { ov = sh('node', [path.join(T, 'phase1/signals/build_overview.mjs'), '--check'], { cwd: T }); } catch (e) { ov = 'FAILED ' + (e.stdout || '') + (e.stderr || ''); }
ok('0l overview builder --check passes on the activated tree (rows, module, table, SRI)', /^OK/.test(ov.trim()), ov);
const ovBlock = s => { const i = s.indexOf('<section id="overview"'); return i < 0 ? null : s.slice(i, s.indexOf('</section>', i)); };
const OV_REL = '66d8d1133477b6472eb469bf8f116708407e32f0';   // the overview release merge
// Since Chad's go (8 Dec 2026) the overview gains one §9 ionosphere row: the release's 41 rows must be preserved exactly, in order.
{ const rel = JSON.parse(sh('git', ['-C', ROOT, 'show', OV_REL + ':phase1/signals/overview_rows.json'])), now = JSON.parse(fs.readFileSync(path.join(T, 'phase1/signals/overview_rows.json'), 'utf8'));
  const io = now.filter(r => r.sec === 'ionosphere');
  ok('0m overview: the released 41 rows preserved exactly; one added §9 ionosphere row in Panel B, one approximate coverage mark of the transmitted-frequency axis (1.5–16 MHz)',
    JSON.stringify(now.filter(r => r.sec !== 'ionosphere')) === JSON.stringify(rel) && io.length === 1 && io[0].p === 'B' && io[0].marks.length === 1
    && io[0].marks[0].t === 'cov' && io[0].marks[0].approx === 1 && io[0].marks[0].a === 1.5e6 && io[0].marks[0].b === 16e6, io); }
console.log('measured: module', MODB.length, 'image', C.image[1], 'first open', firstOpen, 'static growth', growth, 'base', BASE_REF.slice(0, 7), LOCAL ? '(local private checks)' : '(public mode)');

// served copies (BREAK edits apply here)
let HTML = fs.readFileSync(path.join(T, 'signals.html'), 'utf8'), JS = MODB.toString('utf8'), SRCS = fs.readFileSync(path.join(T, 'sources.html'), 'utf8');
const BREAKS = {
  'eager-load': ['js', "window.__sgIono = Object.freeze({ open });", "setTimeout(() => open(performance.now()), 0); window.__sgIono = Object.freeze({ open });"],
  'labels-not-switchable': ['js', "$('io-svg').style.display = e.target.checked ? '' : 'none';", "void 0;"],
  'labels-in-image': ['js', "$('io-box').append(img, $('io-svg'));", "$('io-box').append(img); const cv = document.createElement('canvas'); void cv; img.style.filter = 'contrast(1.01)'; $('io-box').append($('io-svg'));"],
  'no-auto-label': ['html', ` <span class="io-auto">(${AUTO})</span></td>`, '</td>'],
  'ack-changed': ['html', 'Used with permission for noncommercial educational purposes.', 'Used with permission.'],
  'no-source-link': ['html', 'href="' + SRC_URL.replace(/&/g, '&amp;') + '" target="_blank" rel="noopener">The original source page (LGDC)', 'href="#" target="_blank" rel="noopener">The original source page (LGDC)'],
  'credit-hidden-until-load': ['html', '<p class="io-ack" id="io-credit">', '<p class="io-ack" id="io-credit" hidden>'],
  'overview-broken': ['html', "s.src='signals-overview.js?v=", "s.src='signals-overview-x.js?v="],
  'no-io-scroll': ['html', '#ionosphere .io-scroll{overflow-x:auto;max-width:100%}', ''],
  'old-sm-scroll': ['html', '<div class="io-scroll" id="io-scroll">', '<div class="sm-scroll" id="io-scroll">'],
};
if (BREAK) { const bk = BREAKS[BREAK]; if (!bk) { console.log('unknown BREAK ' + BREAK); process.exit(2); }
  const [where, a, z] = bk; const src = where === 'js' ? JS : HTML; if (!src.includes(a)) { console.log(`BREAK ${BREAK} did not apply: ${a.slice(0, 70)}`); process.exit(2); }
  if (where === 'js') JS = JS.replace(a, z); else HTML = HTML.replace(a, z); console.log(`BREAK applied (pattern found): ${BREAK}`); }
HTML = HTML.replace(/(s\.src='signals-iono\.js\?v=[^']+';s\.integrity=')[^']+'/, `$1${sri(JS)}'`);
const IMG = fs.readFileSync(path.join(T, WEBP)), OVJS = fs.readFileSync(path.join(T, 'signals-overview.js'));
// RGB pixels of the permitted image, decoded outside the browser (Pillow): the shown image must have exactly these
const RGBSHA = sh('python3', ['-I', '-c', `import hashlib;from PIL import Image;print(hashlib.sha256(Image.open(${JSON.stringify(path.join(T, WEBP))}).convert('RGB').tobytes()).hexdigest())`]).trim();

async function page(vp = { width: 1200, height: 900 }) {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: vp });
  const log = { mod: 0, img: 0, ov: 0, ext: [], other: [] }, errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('request', r => { const u = r.url(); if (!u.startsWith('http://localhost/')) log.ext.push(u); });
  await p.route('**/*', async r => {
    const u = new URL(r.request().url()); if (u.host !== 'localhost') return r.abort();
    const rel = decodeURIComponent(u.pathname.slice(1)) || 'index.html';
    if (rel === 'signals.html') return r.fulfill({ contentType: 'text/html', body: HTML });
    if (rel === 'sources.html') return r.fulfill({ contentType: 'text/html', body: SRCS });
    if (rel === 'signals-iono.js') { log.mod++; return r.fulfill({ contentType: 'application/javascript', body: JS }); }
    if (rel === 'signals-overview.js') { log.ov++; return r.fulfill({ contentType: 'application/javascript', body: OVJS }); }
    if (rel.startsWith('assets/signals/ionosphere/')) { log.img++; log.imgPath = rel; return r.fulfill({ contentType: 'image/webp', body: rel === WEBP ? IMG : '' }); }
    const f = path.join(T, rel); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
    return r.fulfill({ body: fs.readFileSync(f) });
  });
  await p.goto('http://localhost/signals.html'); await p.waitForTimeout(400);
  return { b, p, log, errs };
}

(async () => {
  const { b, p, log, errs } = await page(); try {
    ok('1a nothing fetched before Open (no ionosphere module or image, no overview module)', log.mod === 0 && log.img === 0 && log.ov === 0, log);
    const s0 = await p.evaluate((a) => { const cr = document.getElementById('io-credit'), view = document.getElementById('io-view');
      const lk = [...cr.querySelectorAll('a')].find(x => x.textContent === 'The original source page (LGDC)');
      return { credit: cr.textContent, hidden: cr.hidden || getComputedStyle(cr).display === 'none', withImage: view.nextElementSibling === cr,
        href: lk ? lk.getAttribute('href') : null, rows: [...document.querySelectorAll('#io-table tbody tr td:nth-child(2)')].map(td => td.textContent),
        cap: document.querySelector('#io-table caption').textContent, key: [...document.querySelectorAll('#io-key li')].map(l => l.textContent),
        sec: document.getElementById('ionosphere').innerText, cat: [...document.querySelectorAll('li')].map(l => l.textContent).find(t => /^9\.\s/.test(t.trim())) || '',
        magAbout: [...document.querySelectorAll('#magnetic a[href="#ionosphere"]')].length, n: document.querySelectorAll('#ionosphere').length }; }, AUTO);
    ok('1b one ionosphere section; catalogue entry 9 and the magnetic part link to it', s0.n === 1 && s0.cat.includes(C.catalogue_state) && s0.magAbout === 1, [s0.cat, s0.magAbout]);
    ok('1c the acknowledgement, verbatim, sits directly with the image and is visible before anything loads', s0.credit.includes(ACK) && s0.withImage && !s0.hidden, s0);
    ok('1d the original LGDC source page is linked beside it', s0.href === SRC_URL, s0.href);
    ok('1e every quoted table value is labelled "autoscaled — not manually verified"', s0.rows.length === C.rows.length && s0.rows.every(t => t.endsWith(`(${AUTO})`)) && s0.cap.includes(AUTO), s0.rows);
    const toks = [...new Set([...C.autoscaled_aliases, ...C.rows.flatMap(r => r[1].match(/\d+(?:\.\d+)?/g) || [])])];
    const unl = []; for (const sent of s0.sec.split(/(?<=[.;!?])\s+|\n/)) for (const t of toks)
      for (const m of sent.matchAll(new RegExp('(?<![\\d.])' + t.replace('.', '\\.') + '(?![\\d])(?!\\.\\d)', 'g')))
        if (!sent.slice(m.index, m.index + t.length + 80).includes(AUTO) && !/^\s*(fmin|h′E|h′F|foE|foF2|fxI|foF1p|hmF2|B0, B1|C-level)/.test(sent)) unl.push([t, sent.slice(0, 90)]);
    ok('1f every autoscaled number in the section text is followed, within 80 characters of its sentence, by the label (table rows checked in 1e)', unl.length === 0, unl.slice(0, 4));
    ok('1g label key: marks quoting the program\'s numbers carry the label', C.marks.every((m, i) => !/\d+\.\d/.test(m[4]) || s0.key[i].includes(AUTO)), s0.key);
    // Open the ionogram
    await p.click('#io-open'); await p.waitForFunction(() => window.__sgIonoState && ['ready', 'failed'].includes(window.__sgIonoState.state), null, { timeout: 30000 });
    await p.waitForTimeout(400);   // let any second, unrequested open show itself
    const st = await p.evaluate(() => [window.__sgIonoState.state, window.__sgIonoState.gen]);
    ok('1h Open: ready in one generation, exactly the module and the permitted image', st[0] === 'ready' && st[1] === 1 && log.mod === 1 && log.img === 1 && log.imgPath === WEBP, [st, log]);
    const v = await p.evaluate(async () => { const img = document.getElementById('io-img'), svg = document.getElementById('io-svg'), cap = document.querySelector('#io-view figcaption');
      const cv = document.createElement('canvas'); cv.width = img.naturalWidth; cv.height = img.naturalHeight; const g = cv.getContext('2d', { colorSpace: 'srgb' }); g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, cv.width, cv.height).data, rgb = new Uint8Array(cv.width * cv.height * 3); for (let i = 0, j = 0; i < d.length; i += 4) { rgb[j++] = d[i]; rgb[j++] = d[i + 1]; rgb[j++] = d[i + 2]; }
      const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', rgb))].map(x => x.toString(16).padStart(2, '0')).join('');
      return { w: img.naturalWidth, h: img.naturalHeight, rgb: h, sibling: svg.parentElement === img.parentElement && svg !== img && !img.contains(svg), svgTag: svg.tagName,
        filter: getComputedStyle(img).filter, marks: svg.querySelectorAll('g.io-m').length, cap: cap ? cap.textContent : '', blob: img.src.startsWith('blob:') }; });
    ok('1i the image is shown with exactly the permitted pixels (canvas RGB = Pillow decode of the WebP), unfiltered', v.w === 900 && v.h === 600 && v.rgb === RGBSHA && v.filter === 'none' && v.blob, [v.rgb, RGBSHA, v.filter]);
    ok('1j the labels are a separate SVG layer beside the image, one group per mark', v.sibling && /svg/i.test(v.svgTag) && v.marks === C.marks.length, v);
    ok('1k the caption says the image is unchanged and the labels are Mother Earth\'s own separate layer', /exactly as the source rendered it; nothing in it is changed/.test(v.cap) && /a separate layer drawn on top/.test(v.cap), v.cap);
    await p.uncheck('#io-show'); const off = await p.evaluate(() => [getComputedStyle(document.getElementById('io-svg')).display, getComputedStyle(document.getElementById('io-img')).display]);
    await p.check('#io-show'); const on = await p.evaluate(() => getComputedStyle(document.getElementById('io-svg')).display);
    ok('1l the labels switch off, leaving the original alone, and back on', off[0] === 'none' && off[1] !== 'none' && on !== 'none', [off, on]);
    // the overview beside it
    await p.evaluate(() => { location.hash = '#overview'; document.getElementById('ov-box').open = true; document.getElementById('ov-open').click(); });
    await p.waitForFunction(() => /^Shown|could not|Stopped/.test(document.getElementById('ov-status').textContent), null, { timeout: 20000 }).catch(() => 0);
    const o = await p.evaluate(() => ({ st: document.getElementById('ov-status').textContent, marks: document.querySelectorAll('#ov-fig g.ov-mk').length,
      ioLinks: [...document.querySelectorAll('#ov-fig a[href="#ionosphere"]')].length }));
    ok('1m the overview works beside it: 67 marks (66 released + the ionosphere row), one overview request, the ionosphere row drawn and linked once', /^Shown: 67 marks in four panels/.test(o.st) && o.marks === 67 && log.ov === 1 && o.ioLinks === 1, [o, log.ov]);
    ok('1n the ionogram stays shown after the overview opens', await p.evaluate(() => window.__sgIonoState.state === 'ready' && !document.getElementById('io-view').hidden));
    ok('1o no provider host contacted; the only outside requests are the site\'s existing web fonts', log.ext.every(u => /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u)), log.ext);
    ok('1p no page errors', errs.length === 0, errs);
    // Sources page
    await p.goto('http://localhost/sources.html'); const sx = await p.evaluate(() => { const h = document.getElementById('signals-ionosphere'); let t = '', n = h; const links = [];
      while (n && (n === h || n.tagName !== 'H2')) { t += n.textContent + '\n'; if (n.querySelectorAll) links.push(...[...n.querySelectorAll('a')].map(a => a.getAttribute('href'))); n = n.nextElementSibling; } return { t, links }; });
    ok('1q Sources entry: acknowledgement verbatim, original source link, the permission and its limits stated, labels named', sx.t.includes(ACK) && sx.links.includes(SRC_URL) && /would need a separate request/.test(sx.t) && sx.t.includes(AUTO), sx.links);
  } finally { await b.close(); }
  // R1 (GPT preview review, 8 Dec): the values table scrolls inside its own container; the page never widens.
  const lay = p => p.evaluate(() => { const sc = document.getElementById('io-table').parentElement, tb = document.getElementById('io-table');
    return { doc: document.documentElement.scrollWidth, vw: window.innerWidth, scW: sc.scrollWidth, scC: sc.clientWidth, ox: getComputedStyle(sc).overflowX, tbW: tb.getBoundingClientRect().width }; });
  const reach = p => p.evaluate(() => { const sc = document.getElementById('io-table').parentElement; sc.scrollLeft = sc.scrollWidth;
    const r = sc.getBoundingClientRect(), cells = [...document.querySelectorAll('#io-table tbody tr td:last-child, #io-table thead th:last-child')];
    const vis = cells.every(c => { const q = c.getBoundingClientRect(); return q.right <= r.right + 1 && q.left >= r.left - 1; }); sc.scrollLeft = 0; return vis; });
  { const { b: b2, p: p2, errs: e2 } = await page({ width: 390, height: 844 }); try {
    await p2.evaluate(() => document.getElementById('ionosphere').scrollIntoView());
    const c0 = await lay(p2); ok('1r 390 px, values closed: the page is no wider than the viewport', c0.doc <= c0.vw, c0);
    await p2.click('#io-values summary'); const c1 = await lay(p2);
    ok('1s 390 px, values open (image not loaded): page width stays within the viewport; the table scrolls in its own container', c1.doc <= c1.vw && c1.ox === 'auto' && c1.scW > c1.scC && c1.scC <= c1.vw, c1);
    ok('1t 390 px: every value, unit and label stays reachable by scrolling the table (last column fully visible at the far end)', await reach(p2));
    await p2.click('#io-open'); await p2.waitForFunction(() => window.__sgIonoState && window.__sgIonoState.state === 'ready', null, { timeout: 30000 });
    const c2 = await lay(p2); ok('1u 390 px, image loaded and values open: page width still within the viewport', c2.doc <= c2.vw && c2.ox === 'auto', c2);
    const rows = await p2.evaluate(() => [...document.querySelectorAll('#io-table tbody tr td:nth-child(2)')].map(td => td.textContent));
    ok('1v 390 px: all ten values keep their label', rows.length === C.rows.length && rows.every(t => t.endsWith(`(${AUTO})`)), rows);
    ok('1w 390 px: no page errors', e2.length === 0, e2); } finally { await b2.close(); } }
  { const { b: b3, p: p3 } = await page(); try {
    await p3.click('#io-values summary'); const d = await lay(p3);
    ok('1x desktop 1200 px, values open: no page widening and the whole table fits without scrolling', d.doc <= d.vw && d.scW <= d.scC + 1, d); } finally { await b3.close(); } }
  console.log(`signals-iono-activated: ${pass} passed, ${fail} failed` + (BREAK ? ` (BREAK ${BREAK})` : ''));
  fs.rmSync(TMP, { recursive: true, force: true });
  process.exit(fail ? 1 : 0);
})();
