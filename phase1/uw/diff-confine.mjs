// Unified Workspace — reviewed-file confinement, deterministic (v2, 14 Dec 2026, after GPT's Stage 2.a recheck review).
//
// Why v2: v1 hashed the text of `git diff -U0`, which carries abbreviated blob ids and inherits Git's abbreviation length and
// diff settings. In GPT's independent reconstruction the default abbreviation was 7 characters, so every v1 hash differed although
// the file bytes were exactly the reviewed ones (explicit --abbrev=8 reproduced all seven). v2 records, per file, the full
// sha256 and size of the base bytes and of the REVIEWED candidate bytes, both read from Git objects (`git cat-file blob`), and
// checks the working file's bytes against the reviewed bytes. No diff text, no abbreviation, no rename detection, no textconv,
// no user configuration is involved.
//
// The ledger is anchored to the reviewed candidate (GPT's Stage 2.a recheck review of 85d2631f). Regenerating it for new bytes
// is a new change for review, never a way to turn a failure green: --record refuses to run unless the candidate commit is named.
//
//   node phase1/uw/diff-confine.mjs                          check (exit 0 ok · 1 differs · 2 ledger/base problem)
//   node phase1/uw/diff-confine.mjs --record <candidate>     write phase1/uw/approved-files.json from Git objects
//   node phase1/uw/diff-confine.mjs --legacy                 recompute the v1 ledger (approved-diffs.json, kept unchanged)
//                                                            with explicit settings, to show v1 and v2 accept the same bytes
import fs from 'fs'; import crypto from 'crypto'; import path from 'path'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
const ROOT = process.env.UW_ROOT || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const BASE = 'b0b73a45189200443c05043da76a31bc73201c15';
const FILES = ['signals.html', 'signals.js', 'signals-sound.js', 'signals-soundscape.js', 'signals-landsat.js', 'signals-s2pair.js', 'signals-gw.js'];
const LEDGER = path.join(ROOT, 'phase1/uw/approved-files.json'), LEGACY = path.join(ROOT, 'phase1/uw/approved-diffs.json');
const git = (args, enc = null) => execFileSync('git', ['-C', ROOT, ...args], { encoding: enc, maxBuffer: 1 << 28, env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null' } });
const blob = (rev, f) => git(['cat-file', 'blob', `${rev}:${f}`]);
const id = b => ({ sha256: crypto.createHash('sha256').update(b).digest('hex'), bytes: b.length });
const [, , cmd, arg] = process.argv;
if (cmd === '--record') {
  if (!/^[0-9a-f]{40}$/.test(arg || '')) { console.log('REFUSED: --record needs the full 40-character id of the REVIEWED candidate commit'); process.exit(2); }
  const L = { version: 2, base: BASE, candidate: arg, anchoredTo: 'reviews/2026-12-14-unified-workspace-stage2a-recheck-review-gpt.md (GPT, PASS for the bounded proof)',
    rule: 'working file bytes must equal the reviewed candidate bytes; new bytes need a new review', files: {} };
  for (const f of FILES) L.files[f] = { base: id(blob(BASE, f)), reviewed: id(blob(arg, f)) };
  fs.writeFileSync(LEDGER, JSON.stringify(L, null, 1) + '\n'); console.log(`recorded ${FILES.length} files from ${arg.slice(0, 8)}`); process.exit(0);
}
if (cmd === '--legacy') {   // v1 reproduction with every presentation setting explicit
  const L = JSON.parse(fs.readFileSync(LEGACY, 'utf8')); let bad = 0;
  for (const ab of [8, 7]) { let ok = 0;
    for (const f of FILES) { const d = git(['-c', 'core.abbrev=' + ab, 'diff', '--no-color', '--no-ext-diff', '--no-textconv', '--no-renames', '--diff-algorithm=myers', `--abbrev=${ab}`, '-U0', BASE, '--', f], 'utf8');
      if (crypto.createHash('sha256').update(d).digest('hex') === L.files[f].sha256) ok++; }
    console.log(`v1 ledger with --abbrev=${ab}: ${ok}/${FILES.length} hashes reproduced`); if (ab === 8 && ok !== FILES.length) bad++; }
  process.exit(bad ? 1 : 0);
}
let L; try { L = JSON.parse(fs.readFileSync(LEDGER, 'utf8')); } catch (e) { console.log('LEDGER missing or unreadable'); process.exit(2); }
if (L.version !== 2 || L.base !== BASE || !/^[0-9a-f]{40}$/.test(L.candidate || '')) { console.log('LEDGER malformed'); process.exit(2); }
let bad = 0, base = 0;
for (const f of FILES) { const a = L.files[f]; if (!a) { console.log(`MISSING ${f} in the ledger`); bad++; continue; }
  let bb; try { bb = id(blob(BASE, f)); } catch (e) { console.log(`BASE ${f}: ${BASE.slice(0, 8)} not readable`); base++; continue; }
  if (bb.sha256 !== a.base.sha256) { console.log(`BASE ${f}: base bytes differ from the ledger`); base++; continue; }
  const cur = id(fs.readFileSync(path.join(ROOT, f)));
  if (cur.sha256 !== a.reviewed.sha256) { console.log(`DIFFERS ${f}: ${cur.bytes} B sha256 ${cur.sha256.slice(0, 16)}… is not the reviewed ${a.reviewed.bytes} B ${a.reviewed.sha256.slice(0, 16)}…`); bad++; }
  else console.log(`OK ${f}: reviewed bytes (${cur.bytes} B; base ${a.base.bytes} B)`); }
process.exit(base ? 2 : bad ? 1 : 0);
