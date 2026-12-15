/* SIGNALS frozen historical gates (9 Dec 2026; remaining test debt, first group; tests only; Chad's go).
 *
 * Five release-time gates used to measure "the current tree" against "the current main". That comparison only meant something
 * while the candidate WAS the current tree; after later approved releases they failed by construction. Each gate now measures
 * exactly the immutable candidate/base pair it was written for, read from Git objects, never from the working tree:
 *
 *   activation 0g, 0k   §9 ionosphere activation   candidate aed7627 (approved RC head)  base 48ac68e   merge dd93a33
 *   overview 0g         shared overview + the enumerated ionosphere activation
 *                                                  candidate aed7627 (activation head)   base bdcea3b   merges 66d8d11, dd93a33
 *   overview 0d         the overview's own signals.html growth (ionosphere removed by the candidate's own build_iono.py
 *                       disable --keep-overview), > 0 and ≤ 16,500 B (Chad, 8 Dec); same pair as 0g. Added 12 Dec 2026 (bounded
 *                       overview historical-gate repair, Chad's go): measured "this tree against bdcea3b", it counted every later
 *                       release's own markup and failed by construction from C2 (05ef230, 18,427 B) on. Reviewed value 16,255 B
 *                       (activation RC and GPT's RC final review, 8 Dec). Assertion and limit unchanged.
 *   radio astronomy 0b  §12A static growth          candidate 2622f9f (approved RC head)  base dc3f27d   merge c1c69c7
 *   Signals Animals 19b §5 static growth            candidate 302a370 (approved candidate) base aae04b0  merge 42fe011
 *   radio 0b            §11 static growth           candidate b232e15 (approved RC head)  base fdf63f6   merge 16b50a0   (added 11 Dec 2026, C13)
 *   Schumann long-term 0f  §8 C3 static growth      candidate 8a86c9d (approved RC head)  base cb4e0fe (frozen integration base)  merge ca35c40
 *   soundscape 0f       §4 C8 static growth         candidate bba73d2 (approved RC head)  base be06388   merge 0154dae
 *   bandplan 0d, 0h     §11 C13 static growth and page outside its block
 *   bandplan 0e         §11 C13 sources.html growth (frozen 11 Dec 2026 for the C4 RC: C4's own Sources entry is not C13's; same pair, same 1,500 B cap)
 *                                                  candidate 2e8f625 (approved RC head)  base c1d4fae   merge 9428727
 *   (Measured "this tree against the fixed base c1d4fae"; they fail by construction once C4 adds to signals.html. Frozen on 11 Dec 2026
 *    under the C4 preview r1 (assessment rev 4 T20), assertions and the 2,500 B cap unchanged; 0e, sources.html growth, gets the same
 *    treatment when C4's RC adds to sources.html.)
 *   (The last three measured "this tree against a fixed or current base" and would fail by construction once C13 adds to signals.html;
 *    frozen on 11 Dec 2026 under the C13 assessment rev 2 §8.7 and GPT's recheck, assertions and caps unchanged.)
 *   swelldir 0g, 0j     §3 C4 static growth and page outside its panel, loader and cache key
 *                                                  candidate ec8c2f8 (served candidate)  base 74c07b5 (main at the C4 go, the suite's base)
 *                                                  merge fbafe04 (first parent 02648da, second parent the RC head b6af505)
 *   (Measured "this tree against 74c07b5"; they fail by construction once C5 adds to signals.html. Frozen on 12 Dec 2026 under the
 *    C5 branch preview, as the C4 preview froze C13's 0d and 0h; assertions and the 3,500 B cap unchanged.)
 *   Schumann long-term 0h, soundscape 0g   every inline loader of the suite's frozen base is byte-identical in the candidate page
 *                       (C3 pair 8a86c9d / cb4e0fe; C8 pair bba73d2 / be06388). Measured "this tree", they fail by construction once a later
 *                       release legitimately restamps another section's loader (C7 restamps the §1 host loader). Frozen on 13 Dec 2026 under
 *                       the C7 branch preview, as C5 froze C4's 0g and 0j; assertions and counts unchanged.
 *   spectral OLI 0e     §2 C2: section 1 unchanged byte for byte (its HTML and signals-landsat.js)
 *                                                  candidate 05ef230 (approved RC head)  base e4e3e75   merge 5d5d293
 *   (Measured "this tree against e4e3e75"; it fails by construction once C7 changes §1 under its own review. Frozen on 13 Dec 2026
 *    under the C7 branch preview; assertion unchanged.)
 *   spectral OLI 0d     same pair: the A13 html item, signals.html growth ≤ 3,000 B (D8 B1 + §2 D7). Measured "this tree against e4e3e75",
 *                       it failed by construction from the next page release on. Frozen on 13 Dec 2026 under the C6 RC (GPT's C6 preview
 *                       review); predicate and cap unchanged. The suite's other A13 items (module, data, opens) stay live.
 *   seismic compare 15  §6 C5 static growth           candidate f5aa961 (served candidate)  base 9cb17b1 (main at the C5 go, the suite's base)
 *                                                  merge d3f35f3 (first parent 9cb17b1, second parent the RC head f09ecfd)
 *   (Measured "this tree against 9cb17b1"; it fails by construction once C7 adds to signals.html. Frozen on 13 Dec 2026 under the C7
 *    branch preview; assertion and the 2,500 B cap unchanged.)
 *   seismic compare 15b same pair: sources.html growth > 0 and ≤ 4,000 B (C5 §9). Measured "this tree against 9cb17b1", it failed by
 *                       construction once C7 added its Sources paragraph (4,051 B on main 7c15571). Frozen on 13 Dec 2026 under the C6 RC
 *                       (GPT's C6 preview review); predicate and cap unchanged.
 *   s2pair 0g, 0h       §1 C7 static growth (signals.html and sources.html, each ≤ 2,500 B) and page outside the C7 insertion and host loader
 *                                                  candidate 769964d (served candidate)  base 1338ff1 (main at the C7 go, the suite's base)
 *                                                  merge 2dd1f03 (first parent 1338ff1, second parent the RC head 70f025a)
 *   (Measured "this tree against 1338ff1"; they fail by construction once C6 adds to signals.html. Frozen on 13 Dec 2026 under the C6
 *    branch preview, as C7 froze C5's 15; assertions and caps unchanged.)
 *   seismic modes 0-insertions, 0-html, 0-sources   §6 C6 page insertions only, signals.html growth > 0 and ≤ 2,500 B, sources.html growth > 0
 *                       and ≤ 3,000 B   candidate 12b9297 (served candidate)  base 7f74e26 (the C6 preview's base, the suite's base)
 *                                                  merge bf914a9 (first parent 7c15571, second parent the RC head 0767ffc)
 *   (Measured "this tree against 7f74e26"; they fail by construction once the C7 radar panel adds to signals.html and sources.html.
 *    Frozen on 15 Dec 2026 under the C7 radar branch preview, as earlier previews froze their predecessors' gates; predicates and caps unchanged.)
 *   tooling 2a          tooling merge changed no served file
 *                                                  candidate 6da8322 (approved head)     base manifest = F1 manifest
 *                                                  reviews/evidence/2026-12-08-signals-polish-rc-manifest.json (30138af2…e2b8)  merge 076ca70
 *
 * Every pair is checked first: each commit must exist as a commit in this clone, and each recorded merge must have the base as
 * its first parent and the candidate as its second. Missing history (a shallow or partial clone) FAILS with a message naming
 * the missing commit; nothing is skipped. The thresholds, allowed sets and comparisons are copied unchanged from the suites at
 * the time each gate was last reviewed. The tools used are the candidate's own (its build_iono.py, its release_manifest.mjs),
 * taken from the candidate's export.
 *
 * Current functional and privacy checks are NOT here: they stay in their suites and keep examining the current tree.
 *
 * Fault controls: HIST_FAULT=<name> applies one fault to one gate's historical input (an edited copy of the candidate's export,
 * or a Git tree object built from the candidate with one served file changed; no ref, branch or working-tree file is touched).
 * The named gate must then fail. An unknown name exits 2. Names: see FAULTS below.
 *
 * Used by the five suites (each reports its own gate(s)) and by phase1/signals/historical-gates.test.cjs (all gates, every
 * fault control, and a shallow-clone missing-history control). */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const { execFileSync, spawnSync } = require('child_process');

const PAIRS = {
  activation: { candidate: 'aed762711d8ca2c654236139d75e94334600ab70', base: '48ac68e457e1edbbaef3351c041200c411f40ee5',
    merges: ['dd93a331b0544a72101ee84cfac4136084ba4c48'], what: '§9 ionosphere activation (approved RC head; base = main it was cut from)' },
  overview: { candidate: 'aed762711d8ca2c654236139d75e94334600ab70', base: 'bdcea3b858a9c5d7cee23be4b5c52d14d464297d',
    merges: ['66d8d1133477b6472eb469bf8f116708407e32f0', 'dd93a331b0544a72101ee84cfac4136084ba4c48'], what: 'shared overview base to the ionosphere activation head (the last candidate the gate enumerates)',
    chain: [['66d8d1133477b6472eb469bf8f116708407e32f0', 'bdcea3b858a9c5d7cee23be4b5c52d14d464297d', '295330830de7c8c2684d54e3cc0408455390c9ef'],
            ['dd93a331b0544a72101ee84cfac4136084ba4c48', '48ac68e457e1edbbaef3351c041200c411f40ee5', 'aed762711d8ca2c654236139d75e94334600ab70']] },
  radioastro: { candidate: '2622f9ff2c09582afee671e617493f7e8618d10c', base: 'dc3f27d8cbb60eb762b0cfdbcfe58706e07ce4e0',
    merges: ['c1c69c7fe415a4a6d2f1fd685967b47569d7c3db'], what: '§12A radio astronomy (approved RC head; base = main it was measured against)' },
  animals: { candidate: '302a370dc55b6d79c777c77f10bc1bb8e8dffb53', base: 'aae04b036068710f92f62016b850778656f13c5e',
    merges: ['42fe011a09cfe92f2e3e73501b671dd75d695797'], what: '§5 Animal calls (approved candidate; base = main it was measured against)' },
  radio: { candidate: 'b232e15f020c5f44eb8ac10514695b235efd7bb2', base: 'fdf63f675af229d802c5747f4c75aecc8c7d7739',
    merges: ['16b50a0dfaa0efa9fb07f5236654a9df449ae9c7'], what: '§11 human-made radio (approved RC head; base = main it was merged onto)' },
  schumannlt: { candidate: '8a86c9d234dbe85de50d9b26470d16c17c035bdc', base: 'cb4e0fe9086890abd90a3306d7a4bce445fb2e7b',
    merges: ['ca35c40515a0fa9b7dcc138de9d4f6f99dd07a4c'], what: '§8 C3 Schumann long-term (approved RC head; base = the frozen integration base the suite measured against)',
    chain: [['ca35c40515a0fa9b7dcc138de9d4f6f99dd07a4c', '224ac8a394d63ccdef8e388f6782ad70bc81790d', '8a86c9d234dbe85de50d9b26470d16c17c035bdc']], ancestor: true },
  soundscape: { candidate: 'bba73d27679f3f3384dbd56732e3358b37b79845', base: 'be0638800311fbf7b2ae6178c4caf2913a0878f4',
    merges: ['0154daeb2225e8addeaca1312843aeafcd04ee0e'], what: '§4 C8 soundscape context (approved RC head; base = main it was merged onto)' },
  bandplan: { candidate: '2e8f625c614f8a343291be53309e5e8faa8642fd', base: 'c1d4fae80f225c52ebaaed1e1e24356335500bdb',
    merges: ['94287275fa038076b7ed8f3399b535efb98b5705'], what: '§11 C13 band chart (approved RC head; base = the frozen integration base it was rebuilt on and merged onto)' },
  swelldir: { candidate: 'ec8c2f8807647dbb405eb200e4c05bd1a412dd15', base: '74c07b56fbecb54d74a8c0238d0ee8e4ae56898c',
    merges: ['fbafe04baa07efb7d3d46f74427d15ebbfca3a71'], what: '§3 C4 wave directions (served candidate; base = main at the C4 go, which the suite measured against)',
    chain: [['fbafe04baa07efb7d3d46f74427d15ebbfca3a71', '02648dafe51318705a28a1a8d0cf619ff4df86a5', 'b6af5058cf1ec6330d5ca928fec0cc528b2a76c3']], ancestor: true },
  spectraloli: { candidate: '05ef23061323f7507b3bd77a2a0468f1e4430c2e', base: 'e4e3e7574dbf0aea3fd8a1f90264a06159c49a69',
    merges: ['5d5d2935d5863c0a77a4d30d01bd6f6bebf606de'], what: '§2 C2 Landsat 8 OLI overlay (approved RC head; base = main it was merged onto)' },
  seismiccompare: { candidate: 'f5aa961a01b4aac670b7c5eb7868acfd98cccd83', base: '9cb17b1bd8ba563cc15d6936be70e4741d397068',
    merges: ['d3f35f3af32f8e52f68412968178f11ba32b3054'], what: '§6 C5 second station (served candidate; base = main at the C5 go, which the suite measured against)',
    chain: [['d3f35f3af32f8e52f68412968178f11ba32b3054', '9cb17b1bd8ba563cc15d6936be70e4741d397068', 'f09ecfd83e7e07cd310ada4dd268d50b183fdc49']], ancestor: true },
  s2pair: { candidate: '769964d8e6f54eb0f640a9afff7c1174155d101d', base: '1338ff1e139abcaa6012f064d7ec4832daeb1cc9',
    merges: ['2dd1f03450550a9e885352e7645211c0563be88b'], what: '§1 C7 Sentinel-2C comparison (served candidate; base = main at the C7 go, which the suite measured against)',
    chain: [['2dd1f03450550a9e885352e7645211c0563be88b', '1338ff1e139abcaa6012f064d7ec4832daeb1cc9', '70f025a4af63f4ecf2d06921fbd77e61c9629a78']], ancestor: true },
  seismicmodes: { candidate: '12b9297a484f486ce7d01ab8354c706a2513d5c1', base: '7f74e26804aef1177c0499323222da0a0670818d',
    merges: ['bf914a9122a17410026fe74e795a82cbe5584553'], what: '§6 C6 Earth\'s normal modes (served candidate; base = the preview\'s base, which the suite measured against)',
    chain: [['bf914a9122a17410026fe74e795a82cbe5584553', '7c155719f6aee3044830c90d8a32eeb9bcdacc00', '0767ffc55f4c751590d4482a133302a15d2f71c2']], ancestor: true },
  tooling: { candidate: '6da83223c9c96c387680ca2e6b8c12ba9143889a', base: '8aa1d0ad8e8654f7b1d7d011f1dc2c5d583aa2fa',
    merges: ['076ca70df7b4c08eaa1638c9037eabf582fc4215'], what: 'tooling and test repairs (approved head; no served change against the F1 manifest)',
    manifest: 'reviews/evidence/2026-12-08-signals-polish-rc-manifest.json', manifestSha: '30138af27de93347e6ad0f25cbf32df05aa086a23a3531f162b7c8c50e5ce2b8' },
};
// pair-integrity default: one merge, base = first parent, candidate = second parent
for (const k of Object.keys(PAIRS)) if (!PAIRS[k].chain) PAIRS[k].chain = [[PAIRS[k].merges[0], PAIRS[k].base, PAIRS[k].candidate]];

const FAULTS = {
  'activation-0g-inverse': 'the candidate export\'s sources.html carries one extra line, so its inverse no longer restores the base',
  'activation-0k-scope': 'the candidate tree also changes style.css (a Git tree object built from the candidate; no ref)',
  'overview-0g-payload': 'the candidate tree also changes index.html, a file neither the overview nor the activation owns',
  'overview-0d-over': 'the candidate export\'s signals.html carries padding inside the overview table so that, after the candidate\'s own inverse, growth is one byte over the 16,500 B cap',
  'overview-0d-nogrowth': 'the page left by the candidate\'s own inverse is replaced by the base\'s signals.html, so the overview\'s own growth is 0 (must be above 0)',
  'overview-0d-inverse': 'the candidate export\'s build_iono.py is broken, so the ionosphere cannot be removed; the gate must fail, never fall back to the whole page',
  'radioastro-0b-over': 'the candidate signals.html grows to one byte over the 7,500 B budget',
  'radioastro-0b-nogrowth': 'the candidate signals.html equals the base (growth must be above 0)',
  'animals-19b-over': 'the candidate signals.html grows to one byte over the 3,500 B budget',
  'radio-0b-over': 'the candidate signals.html grows to one byte over the 7,000 B budget',
  'radio-0b-nogrowth': 'the candidate signals.html equals the base (growth must be above 0)',
  'schumannlt-0f-over': 'the candidate signals.html grows to one byte over the 4,500 B budget',
  'soundscape-0f-over': 'the candidate signals.html grows to one byte over the 4,600 B budget',
  'bandplan-0d-over': 'the candidate signals.html grows to one byte over the 2,500 B budget',
  'bandplan-0h-other': 'the candidate signals.html also changes a line outside the C13 block and loader',
  'bandplan-0e-over': 'the candidate sources.html grows to one byte over the 1,500 B budget',
  'swelldir-0g-over': 'the candidate signals.html grows to one byte over the 3,500 B budget',
  'swelldir-0j-other': 'the candidate signals.html also changes a line outside the C4 panel, loader and cache key',
  'schumannlt-0h-loader': 'the candidate signals.html carries one extra space inside one of the frozen base\'s inline loaders',
  'soundscape-0g-loader': 'the candidate signals.html carries one extra space inside one of the frozen base\'s inline loaders',
  'spectraloli-0e-section1': 'the candidate signals.html carries one extra space inside section 1',
  'seismiccompare-15-over': 'the candidate signals.html grows to one byte over the 2,500 B budget',
  'seismiccompare-15b-over': 'the candidate sources.html grows to one byte over the 4,000 B budget',
  'seismicmodes-0-insertions-other': 'the candidate signals.html also changes a line outside §6 and its loader',
  'seismicmodes-0-html-over': 'the candidate signals.html grows to one byte over the 2,500 B budget',
  'seismicmodes-0-sources-over': 'the candidate sources.html grows to one byte over the 3,000 B budget',
  'spectraloli-0d-over': 'the candidate signals.html grows to one byte over the 3,000 B A13 html cap (padding at the end of the page, outside section 1)',
  's2pair-0g-over': 'the candidate signals.html grows to one byte over the 2,500 B budget (padding inside the C7 loader, so only 0g moves)',
  's2pair-0h-other': 'the candidate signals.html also changes a line outside the C7 insertion and the host loader',
  'tooling-2a-served': 'one served file (sources.html) in the candidate export carries one extra byte',
  'tooling-2a-manifest': 'the base manifest in the candidate export is altered, so its pinned sha256 no longer matches',
};
const FAULT = process.env.HIST_FAULT || '';
if (FAULT && !FAULTS[FAULT]) { console.log(`HIST_FAULT ${FAULT} is not a known fault control (known: ${Object.keys(FAULTS).join(', ')})`); process.exit(2); }

const sha256 = b => crypto.createHash('sha256').update(b).digest('hex');
const DEFAULT_ROOT = path.join(__dirname, '..', '..');

class HistoryMissing extends Error {}
function git(root, args, opt = {}) { return execFileSync('git', ['-C', root, ...args], { stdio: ['ignore', 'pipe', 'pipe'], ...opt }); }
function hasCommit(root, sha) { const r = spawnSync('git', ['-C', root, 'cat-file', '-t', sha], { encoding: 'utf8' }); return r.status === 0 && r.stdout.trim() === 'commit'; }
function shallow(root) { try { return git(root, ['rev-parse', '--is-shallow-repository']).toString().trim() === 'true'; } catch (e) { return false; } }
function need(root, id, sha) {
  if (!/^[0-9a-f]{40}$/.test(sha)) throw new HistoryMissing(`${id}: ${sha} is not a full 40-character commit id`);
  if (!hasCommit(root, sha)) throw new HistoryMissing(`${id}: commit ${sha} is not in this clone${shallow(root) ? ' (the clone is shallow)' : ''}; `
    + 'the historical gate needs full history (git fetch --unshallow origin, or a full clone). FAILED, not skipped');
}
// Every commit of the pair and of its recorded merges must exist; each merge must join exactly base (first parent) and candidate (second).
function checkPair(root, id) {
  const P = PAIRS[id]; for (const s of [P.candidate, P.base, ...P.merges]) need(root, id, s);
  for (const [m, b, c] of P.chain) { need(root, id, b); need(root, id, c);
    const parents = git(root, ['rev-list', '--parents', '-n', '1', m]).toString().trim().split(' ').slice(1);
    if (parents[0] !== b || parents[1] !== c || parents.length !== 2) throw new Error(`${id}: recorded merge ${m.slice(0, 7)} does not join ${b.slice(0, 7)} (first parent) and ${c.slice(0, 7)} (second parent): ${parents.map(x => x.slice(0, 7))}`); }
}
function checkAncestor(root, id) {   // a pair whose base is not the merge's first parent: the base must be an ancestor of the candidate
  const P = PAIRS[id]; if (!P.ancestor) return;
  if (spawnSync('git', ['-C', root, 'merge-base', '--is-ancestor', P.base, P.candidate]).status !== 0) throw new Error(`${id}: base ${P.base.slice(0, 7)} is not an ancestor of candidate ${P.candidate.slice(0, 7)}`);
}
function exportTree(root, sha, dir) { fs.mkdirSync(dir, { recursive: true }); execFileSync('sh', ['-c', `git -C "${root}" archive "${sha}" | tar -x -C "${dir}"`]); return dir; }
function show(root, sha, p) { return git(root, ['show', `${sha}:${p}`], { maxBuffer: 1 << 28 }); }
// A Git tree object = the candidate's tree with one path's content replaced (temporary index; writes objects only, no ref).
function treeWith(root, sha, file, mutate) {
  const idx = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'hg-idx-')), 'index'), env = { ...process.env, GIT_INDEX_FILE: idx };
  git(root, ['read-tree', sha], { env });
  const blob = execFileSync('git', ['-C', root, 'hash-object', '-w', '--stdin'], { input: mutate(show(root, sha, file)) }).toString().trim();
  const mode = git(root, ['ls-tree', sha, '--', file]).toString().split(' ')[0];
  git(root, ['update-index', '--cacheinfo', `${mode},${blob},${file}`], { env });
  const t = git(root, ['write-tree'], { env }).toString().trim(); fs.rmSync(path.dirname(idx), { recursive: true, force: true }); return t;
}
const names = (root, a, b) => git(root, ['diff', '--name-only', a, b]).toString().trim().split('\n').filter(Boolean);

// ---------- the gates (each returns [{ name, pass, info }]); assertions copied from the suites, inputs frozen
const short = s => s.slice(0, 7);
const WEBP = 'assets/signals/ionosphere/signals-iono-GR13L_20240502_102500.webp';

function activation(root, tmp) {
  const P = PAIRS.activation, out = [];
  // 0g: the candidate's own builder removes the feature from the candidate; the result must restore the base exactly
  // (sources.html byte for byte; signals.html outside the overview's generated table, Open label and loader pin).
  const T = exportTree(root, P.candidate, path.join(tmp, 'act-cand')), BX = exportTree(root, P.base, path.join(tmp, 'act-base'));
  if (FAULT === 'activation-0g-inverse') fs.appendFileSync(path.join(T, 'sources.html'), '<!-- fault control -->\n');
  const DIS = path.join(tmp, 'act-disabled');
  const r = spawnSync('python3', ['-I', path.join(T, 'phase1/signals/build_iono.py'), 'disable', '--tree', T, '--payload', path.join(T, 'phase1/signals/iono/gr13l'), '--out', DIS], { encoding: 'utf8' });
  const ovNorm = h => h.replace(/<!-- OVERVIEW TABLE BEGIN[\s\S]*?<!-- OVERVIEW TABLE END -->/, '<OVT>').replace(/Show the figure \(about \d+ KB\)/, '<OVL>')
    .replace(/s\.src='signals-overview\.js\?v=\d+';s\.integrity='[^']+'/, '<OVK>');
  const built = r.status === 0 && fs.existsSync(path.join(DIS, 'signals.html'));
  const baseSame = built && ovNorm(fs.readFileSync(path.join(DIS, 'signals.html'), 'utf8')) === ovNorm(fs.readFileSync(path.join(BX, 'signals.html'), 'utf8'))
    && Buffer.compare(fs.readFileSync(path.join(DIS, 'sources.html')), fs.readFileSync(path.join(BX, 'sources.html'))) === 0;
  out.push({ name: `0g (historical) the inverse of candidate ${short(P.candidate)} restores its base ${short(P.base)}: sources.html exactly; signals.html exactly outside the overview's generated table, Open label and loader pin`,
    pass: baseSame, info: built ? undefined : (r.stdout + r.stderr).slice(0, 300) });
  // 0k: served scope of the candidate against its base
  const cand = FAULT === 'activation-0k-scope' ? treeWith(root, P.candidate, 'style.css', b => Buffer.concat([b, Buffer.from('\n/* fault control */\n')])) : P.candidate;
  const served = f => !/^(phase1|reviews|docs)\//.test(f) && !/\.md$/.test(f) && !/^(LICENSE|\.gitignore)$/.test(f);
  const servedChanged = names(root, P.base, cand).filter(served).sort();
  out.push({ name: `0k (historical) served scope of candidate ${short(P.candidate)} against its base ${short(P.base)}: only the ionosphere files and the overview module (its added row) change`,
    pass: JSON.stringify(servedChanged) === JSON.stringify(['assets/signals/ionosphere/SOURCE.json', WEBP, 'signals-iono.js', 'signals-overview.js', 'signals.html', 'sources.html'].sort()), info: servedChanged });
  return out;
}

function overview(root, tmp) {
  const P = PAIRS.overview;
  const cand = FAULT === 'overview-0g-payload' ? treeWith(root, P.candidate, 'index.html', b => Buffer.concat([b, Buffer.from('\n<!-- fault control -->\n')])) : P.candidate;
  const added = names(root, P.base, cand).sort();
  const record = f => /\.md$/.test(f) || /^reviews\/evidence\//.test(f);
  const own = f => /^(signals\.html|signals-overview\.js|phase1\/signals\/(build_overview\.mjs|overview_rows\.json|release_manifest\.mjs)|phase1\/signals-overview-ui\.test\.cjs)$/.test(f);
  const ionosphere = f => /^(signals\.html|sources\.html|signals-iono\.js|assets\/signals\/ionosphere\/(SOURCE\.json|signals-iono-GR13L_20240502_102500\.webp)|phase1\/signals\/build_iono\.py|phase1\/signals\/iono\/.+|phase1\/fixtures\/signals-iono-synthetic\/.+|phase1\/signals-(iono-[a-z]+|magnetic-ui|animals-ui)\.test\.cjs)$/.test(f);
  const other = added.filter(f => !record(f) && !own(f) && !ionosphere(f));
  return [{ name: `0g (historical) payload is bounded: every non-record change from the overview base ${short(P.base)} to ${short(P.candidate)} is the overview's own or the enumerated ionosphere activation's`,
    pass: added.length > 0 && other.length === 0, info: other }, overviewGrowth(root, tmp)];
}
// 0d as in signals-overview-ui at aed7627 (unchanged since): the overview's own signals.html growth over bdcea3b, with the §9 ionosphere
// removed by the candidate's own builder (build_iono.py disable --keep-overview, so the overview's §9 row stays counted). No fallback:
// the candidate carries the ionosphere, so a failed inverse fails the gate instead of measuring the whole page.
function overviewGrowth(root, tmp) {
  const P = PAIRS.overview, LIMIT = 16500, base = show(root, P.base, 'signals.html').length;
  const measure = (T, tag) => { const o = path.join(tmp, 'ov-own-' + tag);
    const r = spawnSync('python3', ['-I', path.join(T, 'phase1/signals/build_iono.py'), 'disable', '--keep-overview', '--tree', T, '--payload', path.join(T, 'phase1/signals/iono/gr13l'), '--out', o], { encoding: 'utf8' });
    if (r.status !== 0 || !fs.existsSync(path.join(o, 'signals.html'))) return { err: ('inverse failed: ' + r.stdout + r.stderr).slice(0, 300) };
    if (FAULT === 'overview-0d-nogrowth') fs.writeFileSync(path.join(o, 'signals.html'), show(root, P.base, 'signals.html'));   // the inverse's output equals the base
    return { growth: fs.readFileSync(path.join(o, 'signals.html')).length - base }; };
  const T = exportTree(root, P.candidate, path.join(tmp, 'ov-cand')), H = path.join(T, 'signals.html'), END = '<!-- OVERVIEW TABLE END -->';
  if (!fs.existsSync(path.join(T, 'signals-iono.js'))) return { name: '0d (historical) overview growth', pass: false, info: 'candidate has no signals-iono.js: wrong pair' };
  if (FAULT === 'overview-0d-inverse') fs.writeFileSync(path.join(T, 'phase1/signals/build_iono.py'), 'raise SystemExit("fault control")\n');
  let m = measure(T, 'a');
  if (FAULT === 'overview-0d-over' && m.growth !== undefined) { const h = fs.readFileSync(H, 'utf8');
    if (!h.includes(END)) throw new Error('overview-0d-over did not apply');
    fs.writeFileSync(H, h.replace(END, ' '.repeat(LIMIT + 1 - m.growth) + END)); m = measure(T, 'b'); }
  return { name: `0d (historical) the overview's own signals.html growth (ionosphere removed by the candidate's own inverse) of candidate ${short(P.candidate)} over its base ${short(P.base)} is above 0 and within ${LIMIT} B (Chad, 8 Dec)`,
    pass: m.growth !== undefined && m.growth > 0 && m.growth <= LIMIT, info: m.err || m.growth };
}

function radioastro(root) {
  const P = PAIRS.radioastro, LIMIT = 7500;   // D12, as in the suite at 2622f9f (EXP.growth)
  let cand = show(root, P.candidate, 'signals.html'); const base = show(root, P.base, 'signals.html');
  if (FAULT === 'radioastro-0b-over') cand = Buffer.concat([cand, Buffer.alloc(LIMIT + 1 - (cand.length - base.length), 0x20)]);
  if (FAULT === 'radioastro-0b-nogrowth') cand = base;
  const growth = cand.length - base.length;
  return [{ name: `0b (historical) signals.html static growth of candidate ${short(P.candidate)} over its base ${short(P.base)} within ${LIMIT} B (D12)`, pass: growth > 0 && growth <= LIMIT, info: growth }];
}

function animals(root) {
  const P = PAIRS.animals, LIMIT = 3500;   // as in the suite at 302a370 (no ionosphere existed then, so nothing is excluded)
  let cand = show(root, P.candidate, 'signals.html'); const base = show(root, P.base, 'signals.html');
  if (FAULT === 'animals-19b-over') cand = Buffer.concat([cand, Buffer.alloc(LIMIT + 1 - (cand.length - base.length), 0x20)]);
  const growth = cand.length - base.length;
  return [{ name: `19b (historical) signals.html grows by ≤ ${LIMIT} B (shell + loader): candidate ${short(P.candidate)} over its base ${short(P.base)}`, pass: growth <= LIMIT, info: growth }];
}

function tooling(root, tmp) {
  const P = PAIRS.tooling, T = exportTree(root, P.candidate, path.join(tmp, 'tool-cand')), base = path.join(T, P.manifest);
  if (FAULT === 'tooling-2a-served') fs.appendFileSync(path.join(T, 'sources.html'), '\n');
  if (FAULT === 'tooling-2a-manifest') { const m = JSON.parse(fs.readFileSync(base, 'utf8')); m.files[0].bytes += 1; fs.writeFileSync(base, JSON.stringify(m, null, 2) + '\n'); }
  const baseOk = sha256(fs.readFileSync(base)) === P.manifestSha;
  const outF = path.join(tmp, 'tool-new-manifest.json');
  const r = spawnSync(process.execPath, [path.join(T, 'phase1/signals/release_manifest.mjs'), '--base', P.manifest, '--out', outF, '--candidate', 'historical-2a'], { cwd: T, encoding: 'utf8' });
  const man = r.status === 0 && fs.existsSync(outF) ? JSON.parse(fs.readFileSync(outF, 'utf8')) : null, inforce = JSON.parse(fs.readFileSync(base, 'utf8'));
  return [{ name: `2a (historical) manifest written from candidate ${short(P.candidate)}: same 162 paths, bytes and hashes as the F1 manifest it was reviewed against (${P.manifestSha.slice(0, 8)}…); nothing added, changed or removed`,
    pass: baseOk && !!man && inforce.files.length === 162 && JSON.stringify(man.files) === JSON.stringify(inforce.files) && man.changes.added.length + man.changes.changed.length + man.changes.removed.length === 0,
    info: { baseManifestShaOk: baseOk, code: r.status, out: (r.stdout || '').slice(0, 200), err: (r.stderr || '').slice(0, 200),
      changes: man && { added: man.changes.added.length, changed: man.changes.changed.map(c => c.path || c), removed: man.changes.removed.length } } }];
}

function growthGate(root, id, test, LIMIT, label, positive) {
  const P = PAIRS[id]; let cand = show(root, P.candidate, 'signals.html'); const base = show(root, P.base, 'signals.html');
  if (FAULT === `${id}-${test}-over`) cand = Buffer.concat([cand, Buffer.alloc(LIMIT + 1 - (cand.length - base.length), 0x20)]);
  if (FAULT === `${id}-${test}-nogrowth`) cand = base;
  const growth = cand.length - base.length;
  return [{ name: `${test} (historical) signals.html static growth of candidate ${short(P.candidate)} over its base ${short(P.base)} within ${LIMIT} B (${label})`, pass: (!positive || growth > 0) && growth <= LIMIT, info: growth }];
}
const radio = root => growthGate(root, 'radio', '0b', 7000, 'D8', true);            // as in signals-radio-ui at b232e15 (growth > 0 and ≤ 7,000 B)
function loadersGate(root, id, test, count, label) {   // every inline loader of the base page appears byte-identical in the candidate page
  const P = PAIRS[id], bs = show(root, P.base, 'signals.html').toString('utf8'); let cand = show(root, P.candidate, 'signals.html').toString('utf8');
  const loaders = bs.match(/<script>\(\(\)=>\{.*?<\/script>/gs) || [];
  if (FAULT === `${id}-${test}-loader`) { const x = loaders[loaders.length - 1]; cand = cand.replace(x, x.replace('const ', 'const  ')); }
  return [{ name: `${test} (historical) every inline loader of base ${short(P.base)} is byte-identical in candidate ${short(P.candidate)} (${loaders.length}; ${label})`,
    pass: count(loaders.length) && loaders.every(x => cand.includes(x)), info: loaders.filter(x => !cand.includes(x)).map(x => x.slice(0, 60)) }];
}
const schumannlt = root => [...growthGate(root, 'schumannlt', '0f', 4500, 'D7; Chad 10 Dec', false),   // as in signals-schumann-longterm-ui at 8a86c9d (≤ 4,500 B)
  ...loadersGate(root, 'schumannlt', '0h', n => n === 14, 'exactly 14, as the suite')];
const soundscape = root => [...growthGate(root, 'soundscape', '0f', 4600, 'D9; Chad 10 Dec', false),   // as in signals-soundscape-ui at bba73d2 (≤ 4,600 B)
  ...loadersGate(root, 'soundscape', '0g', n => n >= 14, 'at least 14, as the suite')];
function spectraloli(root) {   // as in signals-spectral-oli-ui at 05ef230 (0e: section 1 HTML and signals-landsat.js equal the base)
  const P = PAIRS.spectraloli, em = x => x.slice(x.indexOf('<section id="em"'), x.indexOf('</section>', x.indexOf('<section id="em"')));
  let cand = show(root, P.candidate, 'signals.html').toString('utf8'); const base = show(root, P.base, 'signals.html').toString('utf8');
  if (FAULT === 'spectraloli-0e-section1') cand = cand.replace('<section id="em" ', '<section id="em"  ');
  const same = em(cand) === em(base) && em(base).length > 500 && show(root, P.candidate, 'signals-landsat.js').equals(show(root, P.base, 'signals-landsat.js'));
  if (FAULT === 'spectraloli-0d-over') cand = cand + ' '.repeat(3000 + 1 - (Buffer.byteLength(cand) - Buffer.byteLength(base)));   // after </html>, outside section 1
  const g = Buffer.byteLength(cand) - Buffer.byteLength(base);
  return [{ name: `0e (historical) candidate ${short(P.candidate)} leaves section 1 (its HTML and signals-landsat.js) byte-identical to its base ${short(P.base)}`, pass: same, info: null },
    { name: `0d (historical) A13 html: signals.html growth of candidate ${short(P.candidate)} over its base ${short(P.base)} within 3000 B`, pass: g <= 3000, info: g }];
}
function seismiccompare(root) {   // as in signals-seismic-compare-ui at f5aa961: 15 (signals.html ≤ 2,500 B) and 15b (sources.html > 0 and ≤ 4,000 B)
  const P = PAIRS.seismiccompare; let sc = show(root, P.candidate, 'sources.html'); const sb = show(root, P.base, 'sources.html');
  if (FAULT === 'seismiccompare-15b-over') sc = Buffer.concat([sc, Buffer.alloc(4000 + 1 - (sc.length - sb.length), 0x20)]);
  const g = sc.length - sb.length;
  return [...growthGate(root, 'seismiccompare', '15', 2500, 'C5 §9', false),
    { name: `15b (historical) sources.html growth of candidate ${short(P.candidate)} over its base ${short(P.base)} above 0 and within 4000 B (C5 §9)`, pass: g > 0 && g <= 4000, info: g }];
}

function bandplan(root) {   // as in signals-bandplan-ui at 2e8f625 (0d: growth > 0 and ≤ 2,500 B; 0h: outside the C13 block and loader equals the base)
  const P = PAIRS.bandplan, LIMIT = 2500; let cand = show(root, P.candidate, 'signals.html').toString('utf8'); const base = show(root, P.base, 'signals.html').toString('utf8');
  if (FAULT === 'bandplan-0d-over') { const at = "<script>(()=>{const b=document.getElementById('bp-open')"; cand = cand.replace(at, at + ';' + ' '.repeat(LIMIT - (Buffer.byteLength(cand) - Buffer.byteLength(base)))); }   // inside the C13 loader, so only 0d moves
  if (FAULT === 'bandplan-0h-other') cand = cand.replace('<title>', '<title> ');
  const growth = Buffer.byteLength(cand) - Buffer.byteLength(base);
  const otherLoaders = x => x.replace(/<script>\(\(\)=>\{const b=document\.getElementById\('bp-open'\)[\s\S]*?<\/script>\n?/, '').replace(/    <h4 id="bp-h">[\s\S]*?<div class="sg-view" id="bp-view" hidden><\/div>\n/, '');
  return [{ name: `0d (historical) signals.html static growth of candidate ${short(P.candidate)} over its base ${short(P.base)} within ${LIMIT} B`, pass: growth > 0 && growth <= LIMIT, info: growth },
    { name: `0h (historical) candidate ${short(P.candidate)} signals.html outside the C13 block and loader is byte-identical to its base ${short(P.base)}`, pass: otherLoaders(cand) === base, info: null },
    sourcesGate(root, P)];
}
function sourcesGate(root, P) {   // 0e as in signals-bandplan-ui at 2e8f625 (sources.html growth > 0 and ≤ 1,500 B), frozen 11 Dec 2026 for the C4 RC
  const SLIMIT = 1500; let sc = show(root, P.candidate, 'sources.html'); const sb = show(root, P.base, 'sources.html');
  if (FAULT === 'bandplan-0e-over') sc = Buffer.concat([sc, Buffer.alloc(SLIMIT + 1 - (sc.length - sb.length), 32)]);   // padded bytes on the candidate, so only 0e moves
  const sg = sc.length - sb.length;
  return { name: `0e (historical) sources.html growth of candidate ${short(P.candidate)} over its base ${short(P.base)} within ${SLIMIT} B`, pass: sg > 0 && sg <= SLIMIT, info: sg };
}

function swelldir(root) {   // as in signals-swelldir-ui at ec8c2f8 (0g: growth ≤ 3,500 B; 0j: outside the C4 panel, loader and cache key equals the base)
  const P = PAIRS.swelldir, LIMIT = 3500; let cand = show(root, P.candidate, 'signals.html').toString('utf8'); const base = show(root, P.base, 'signals.html').toString('utf8');
  const at = "<script>(()=>{const $=i=>document.getElementById(i),b=$('swd-open')";
  if (FAULT === 'swelldir-0g-over') { if (!cand.includes(at)) throw new Error('swelldir: C4 loader not found in the candidate'); cand = cand.replace(at, at + ';' + ' '.repeat(LIMIT - (Buffer.byteLength(cand) - Buffer.byteLength(base)))); }   // inside the C4 loader, so only 0g moves
  if (FAULT === 'swelldir-0j-other') cand = cand.replace('<title>', '<title> ');
  const growth = Buffer.byteLength(cand) - Buffer.byteLength(base);
  const strip = x => x.replace(/\n<script>\(\(\)=>\{const \$=i=>document\.getElementById\(i\),b=\$\('swd-open'\)[\s\S]*?<\/script>/, '').replace(/\n        <div class="sg-load" id="swd-load">[\s\S]*?<div id="swd-view" hidden><\/div>/, '').replace('signals.js?v=202612111800', 'signals.js?v=202612311000');
  return [{ name: `0g (historical) signals.html static growth of candidate ${short(P.candidate)} over its base ${short(P.base)} within ${LIMIT} B`, pass: growth <= LIMIT, info: growth },
    { name: `0j (historical) candidate ${short(P.candidate)} signals.html outside the C4 panel, loader and cache key equals its base ${short(P.base)}`, pass: strip(cand) === base, info: null }];
}

function s2pair(root) {   // as in signals-s2pair-ui at 769964d (0g: signals.html and sources.html growth each ≤ 2,500 B; 0h: outside the C7 insertion and host loader equals the base)
  const P = PAIRS.s2pair, LIMIT = 2500; let cand = show(root, P.candidate, 'signals.html').toString('utf8'); const base = show(root, P.base, 'signals.html').toString('utf8');
  const at = "<script>(()=>{const b=document.getElementById('s2-open')";
  if (FAULT === 's2pair-0g-over') { if (!cand.includes(at)) throw new Error('s2pair: C7 loader not found in the candidate'); cand = cand.replace(at, at + ';' + ' '.repeat(LIMIT - (Buffer.byteLength(cand) - Buffer.byteLength(base)))); }
  if (FAULT === 's2pair-0h-other') cand = cand.replace('<title>', '<title> ');
  const g1 = Buffer.byteLength(cand) - Buffer.byteLength(base), g2 = show(root, P.candidate, 'sources.html').length - show(root, P.base, 'sources.html').length;
  const t = cand.replace(/<div class="s2-pair">(<div class="sg-view" id="em-view" hidden><\/div>)\n    <div id="s2">[\s\S]*?<div class="sg-view" id="s2-view" hidden><\/div><\/div><\/div>/, '$1')
    .replace(/<script>\(\(\)=>\{const b=document\.getElementById\('s2-open'\)[\s\S]*?<\/script>\n/, '')
    .replace(/(s\.src='signals-landsat\.js\?v=)[^']+(';s\.integrity=')[^']+'/, "$1K$2I'");
  const m = base.replace(/(s\.src='signals-landsat\.js\?v=)[^']+(';s\.integrity=')[^']+'/, "$1K$2I'");
  return [{ name: `0g (historical) signals.html and sources.html growth of candidate ${short(P.candidate)} over its base ${short(P.base)} each within ${LIMIT} B`, pass: g1 <= LIMIT && g2 <= LIMIT, info: { g1, g2 } },
    { name: `0h (historical) candidate ${short(P.candidate)} signals.html outside the C7 insertion equals its base ${short(P.base)} (host loader key/SRI aside)`, pass: t === m, info: null }];
}

function seismicmodes(root) {   // as in signals-seismic-modes-ui at 12b9297 (insertions only inside §6 and one loader; growth > 0, ≤ 2,500 B and ≤ 3,000 B)
  const P = PAIRS.seismicmodes; const a = show(root, P.base, 'signals.html').toString('utf8'); let html = show(root, P.candidate, 'signals.html').toString('utf8');
  let sc = show(root, P.candidate, 'sources.html'); const sb = show(root, P.base, 'sources.html');
  if (FAULT === 'seismicmodes-0-insertions-other') html = html.replace('<title>', '<title> ');
  if (FAULT === 'seismicmodes-0-html-over') { const at = "<script>(()=>{const b=document.getElementById('nm-open')"; if (!html.includes(at)) throw new Error('seismicmodes: C6 loader not found in the candidate');
    html = html.replace(at, at + ';' + ' '.repeat(2500 - (Buffer.byteLength(html) - Buffer.byteLength(a)))); }   // inside the C6 loader, so only 0-html moves
  if (FAULT === 'seismicmodes-0-sources-over') sc = Buffer.concat([sc, Buffer.alloc(3000 + 1 - (sc.length - sb.length), 0x20)]);
  const ins = (() => { let i = 0, j = 0; const out = []; const al = a.split('\n'), bl = html.split('\n');
    while (i < al.length && j < bl.length) { if (al[i] === bl[j]) { i++; j++; } else { out.push(bl[j]); j++; } }
    return i === al.length && out.length + al.length === bl.length && out.every(l => /nm-|__sgSeismicModes|^const (drop|f|stop)=|^s\.on|^tm=|^b\.(addEventListener|disabled)|^addEventListener\('pagehide'|^document\.addEventListener\('visibilitychange'|^<\/div>$/.test(l)); })();
  const g1 = Buffer.byteLength(html) - Buffer.byteLength(a), g2 = sc.length - sb.length;
  return [{ name: `0-insertions (historical) candidate ${short(P.candidate)} signals.html changes its base ${short(P.base)} only by insertions inside §6 and one loader`, pass: ins, info: null },
    { name: `0-html (historical) signals.html growth of candidate ${short(P.candidate)} over its base ${short(P.base)} above 0 and within 2500 B (C6 §8)`, pass: g1 > 0 && g1 <= 2500, info: g1 },
    { name: `0-sources (historical) sources.html growth of candidate ${short(P.candidate)} over its base ${short(P.base)} above 0 and within 3000 B (C6 §8)`, pass: g2 > 0 && g2 <= 3000, info: g2 }];
}

const GATES = { activation, overview, radioastro, animals, radio, schumannlt, soundscape, bandplan, swelldir, spectraloli, seismiccompare, s2pair, seismicmodes, tooling };

// run(id[, root]) -> [{ name, pass, info }]; a missing commit or a broken pair is one failing result naming the problem
function run(id, root = DEFAULT_ROOT) {
  if (!GATES[id]) throw new Error('unknown historical gate ' + id);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hist-' + id + '-'));
  try { checkPair(root, id); checkAncestor(root, id); return GATES[id](root, tmp); }
  catch (e) { return [{ name: `${id} historical gate: pair ${short(PAIRS[id].candidate)} / ${short(PAIRS[id].base)} unavailable`, pass: false, info: String(e && e.message || e), missing: e instanceof HistoryMissing }]; }
  finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}

module.exports = { PAIRS, FAULTS, FAULT, run, ids: Object.keys(GATES) };
