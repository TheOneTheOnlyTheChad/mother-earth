// Unified Workspace — approved-diff confinement (Stage 2.a proof recheck). Two released-behaviour guards in the existing
// suites compare files byte-for-byte with a frozen base (signals-soundscape-ui 0i: the released §4 module; signals-swelldir-ui
// 0i: signals.js minus the C4 bridge). Stage 2.a changes those files on purpose, so those guards now fail; they are left
// unchanged and reported as new failures awaiting a disposition. This check is the narrower replacement evidence: every
// served file the proof changes must differ from the reviewed base b0b73a45 by EXACTLY the diff submitted for review
// (sha256 of `git diff b0b73a45 -- FILE`), so any further, unreviewed edit fails.
//   node phase1/uw/diff-confine.mjs --record   (writes phase1/uw/approved-diffs.json from the working tree)
//   node phase1/uw/diff-confine.mjs            (check; exit 0 ok · 1 differs)
import fs from 'fs'; import crypto from 'crypto'; import path from 'path'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
const ROOT = process.env.UW_ROOT || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), BASE = 'b0b73a45189200443c05043da76a31bc73201c15';
const FILES = ['signals.html', 'signals.js', 'signals-sound.js', 'signals-soundscape.js', 'signals-landsat.js', 'signals-s2pair.js', 'signals-gw.js'];
const LEDGER = path.join(ROOT, 'phase1/uw/approved-diffs.json');
const diff = f => execFileSync('git', ['-C', ROOT, 'diff', '--no-color', '--no-ext-diff', '-U0', BASE, '--', f], { encoding: 'utf8', maxBuffer: 1 << 26 });
const info = f => { const d = diff(f); return { sha256: crypto.createHash('sha256').update(d).digest('hex'), hunks: (d.match(/^@@/gm) || []).length,
  added: (d.match(/^\+(?!\+\+)/gm) || []).length, removed: (d.match(/^-(?!--)/gm) || []).length }; };
if (process.argv[2] === '--record') { const L = { base: BASE, note: 'diffs as submitted for GPT review of the Stage 2.a proof; any change to them needs review', files: {} };
  for (const f of FILES) L.files[f] = info(f); fs.writeFileSync(LEDGER, JSON.stringify(L, null, 1) + '\n'); console.log(JSON.stringify(L.files)); process.exit(0); }
const L = JSON.parse(fs.readFileSync(LEDGER, 'utf8')); let bad = 0;
for (const f of FILES) { const i = info(f), a = L.files[f];
  if (!a || a.sha256 !== i.sha256) { console.log(`DIFFERS ${f}: diff vs ${BASE.slice(0, 8)} is not the approved one (now ${i.hunks} hunks +${i.added}/-${i.removed}; approved ${a ? `${a.hunks} hunks +${a.added}/-${a.removed}` : 'none'})`); bad++; }
  else console.log(`OK ${f}: ${i.hunks} hunks, +${i.added}/-${i.removed} lines, as approved`); }
process.exit(bad ? 1 : 0);
