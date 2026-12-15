// Unified Workspace Stage 2.c — Animals proof confinement (deterministic: full sha256 against git blobs; no diff text, no git display settings).
//  1. Every released Animals module and stylesheet animals.html loads (local files) is byte-identical to the released base b0b73a45.
//  2. animals.html with its single proof-gate <script> block removed is byte-identical to the released base's animals.html.
//  3. Every file that differs from the Stage 2.b head this branch starts from (739f456c; tracked edits and untracked files) is in the 2.c scope.
// Usage: node phase1/uw/proof/animals-confine.mjs   (UW_ROOT overrides the tree)   exit 0 ok · 1 a check failed
import { execFileSync } from 'node:child_process'; import { createHash } from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = process.env.UW_ROOT || process.cwd(), RELEASED = 'b0b73a45189200443c05043da76a31bc73201c15', START = '739f456c';
const git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { maxBuffer: 1 << 28 });
const sha = b => createHash('sha256').update(b).digest('hex'); let bad = 0; const say = (ok, m) => { console.log((ok ? 'OK ' : 'FAIL ') + m); if (!ok) bad++; };
const html = fs.readFileSync(path.join(ROOT, 'animals.html'), 'utf8');
const loaded = [...html.matchAll(/(?:src|href)="([^"?#]+\.(?:js|css))(?:\?[^"]*)?"/g)].map(m => m[1]).filter(f => !/^https?:/.test(f));
for (const f of loaded) { const w = sha(fs.readFileSync(path.join(ROOT, f))), r = sha(git('cat-file', 'blob', `${RELEASED}:${f}`)); say(w === r, `${f}: ${w === r ? 'byte-identical to released' : 'DIFFERS from released'} (sha256 ${w.slice(0, 16)}…)`); }
const ANY = /<script>\/\* Unified Workspace Stage 2\.c internal proof:/g; const n = (html.match(ANY) || []).length;
const GATE = /\n<script>\/\* Unified Workspace Stage 2\.c internal proof:[^\n]*\n[^\n]*\n[^\n]*<\/script>(?=\n<\/body>)/g;
const stripped = html.replace(GATE, ''), rel = git('cat-file', 'blob', `${RELEASED}:animals.html`).toString('utf8');
say(n === 1, `animals.html: proof gate block found ${n}× (want exactly 1)`);
say(n === 1 && sha(stripped) === sha(rel), `animals.html minus the gate block ${sha(stripped) === sha(rel) ? 'is byte-identical to' : 'DIFFERS from'} released animals.html`);
const SCOPE = [/^animals\.html$/, /^phase1\/animals-(tab|corridor)-ui\.test\.cjs$/, /^phase1\/moon-lro-path\.test\.cjs$/, /^uw-animals\.(js|css)$/, /^phase1\/uw\/(stamp\.mjs|expected-keys\.json)$/, /^phase1\/uw\/proof\/(animals-[a-z-]+\.(cjs|mjs|py)|pins-faults\.sh|expect-mode\.cjs|uw-adapter\.cjs|forced-proof-server\.py|moon-confine\.mjs)$/,
  /^docs\/concepts\/unified-workspace\/(PRESERVATION-CONTRACT-ANIMALS\.(md|json)|STAGE-2C-ANIMALS-[A-Z-]+\.md|STAGE-2B-MOON-FOLLOW-THROUGH\.md)$/, /^reviews\/evidence\/2026-12-14-unified-workspace-stage2(c-animals|b-moon-follow-through)\//, /^reviews\/2026-12-15-unified-workspace-stage2c-animals-review-gpt\.md$/, /^reviews\/evidence\/2026-12-15-unified-workspace-stage2c-animals-review-gpt-evidence\.zip$/, /^reviews\/evidence\/2026-12-15-unified-workspace-stage2c-recheck\//, /^phase1\/uw\/proof\/expect-selftest\//, /^docs\/concepts\/unified-workspace\/(ANIMALS-OPEN-WORK\.md|STAGE-2D-EARTH-READINESS\.md|earth-test-inventory\.json|STAGE-2C-RECHECK\.md)$/];
const changed = [...git('diff', '--name-only', '--no-renames', START).toString().split('\n'), ...git('ls-files', '--others', '--exclude-standard').toString().split('\n')].filter(Boolean);
const out = changed.filter(f => !SCOPE.some(r => r.test(f)));
say(out.length === 0, `files changed since ${START}: ${changed.length}, outside the Stage 2.c scope: ${out.length}${out.length ? ' — ' + out.join(', ') : ''}`);
console.log(bad ? `animals-confine: ${bad} check(s) failed` : 'animals-confine: all checks passed'); process.exit(bad ? 1 : 0);
