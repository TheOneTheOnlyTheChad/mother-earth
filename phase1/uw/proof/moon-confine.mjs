// Unified Workspace Stage 2.b — Moon proof confinement (deterministic; no diff text, no git display settings involved).
//  1. Every released Moon module and stylesheet moon.html loads is byte-identical (sha256) to the released base b0b73a45.
//  2. moon.html with its single proof-gate <script> block removed is byte-identical to the released base's moon.html.
//  3. Every file that differs from the Stage 2.a gate tree f99814e5 (tracked edits and untracked files) is in the Stage 2.b scope.
// Usage: node phase1/uw/proof/moon-confine.mjs   (UW_ROOT overrides the tree)   exit 0 ok · 1 a check failed
import { execFileSync } from 'node:child_process'; import { createHash } from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = process.env.UW_ROOT || process.cwd(), RELEASED = 'b0b73a45189200443c05043da76a31bc73201c15', GATE_TREE = 'f99814e5';
const git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { maxBuffer: 1 << 28 });
const sha = b => createHash('sha256').update(b).digest('hex'); let bad = 0; const say = (ok, m) => { console.log((ok ? 'OK ' : 'FAIL ') + m); if (!ok) bad++; };
const html = fs.readFileSync(path.join(ROOT, 'moon.html'), 'utf8');
const loaded = [...html.matchAll(/(?:src|href)="([^"?#]+\.(?:js|css))(?:\?[^"]*)?"/g)].map(m => m[1]).filter(f => !/^https?:/.test(f));
for (const f of loaded) { const w = sha(fs.readFileSync(path.join(ROOT, f))), r = sha(git('cat-file', 'blob', `${RELEASED}:${f}`)); say(w === r, `${f}: ${w === r ? 'byte-identical to released' : 'DIFFERS from released'} (sha256 ${w.slice(0, 16)}…)`); }
const GATE = /\n<script>\/\* Unified Workspace Stage 2\.b internal proof:[^\n]*\n[^\n]*\n[^\n]*<\/script>(?=\n<\/body>)/g;
const ANY = /<script>\/\* Unified Workspace Stage 2\.b internal proof:/g; const n = (html.match(ANY) || []).length;
// counted anywhere; stripped only where it closes the body
const stripped = html.replace(GATE, ''), rel = git('cat-file', 'blob', `${RELEASED}:moon.html`).toString('utf8');
say(n === 1, `moon.html: proof gate block found ${n}× (want exactly 1)`);
say(n === 1 && sha(stripped) === sha(rel), `moon.html minus the gate block ${sha(stripped) === sha(rel) ? 'is byte-identical to' : 'DIFFERS from'} released moon.html`);
const SCOPE = [/^moon\.html$/, /^uw-moon\.(js|css)$/, /^phase1\/uw\/(stamp\.mjs|expected-keys\.json)$/, /^phase1\/uw\/proof\/(moon-[a-z-]+\.(cjs|mjs|py)|forced-proof-server\.py|pins-faults\.sh)$/,
  /^docs\/concepts\/unified-workspace\/(PRESERVATION-CONTRACT-MOON\.(md|json)|STAGE-2B-MOON-[A-Z-]+\.md)$/, /^reviews\/evidence\/2026-12-14-unified-workspace-stage2b-moon\//,
  // Stage 2.b recheck (GPT review, option b): GPT's review filed unchanged; the three adapted Moon suites; the shared adapter; the test environment
  /^reviews\/2026-12-14-unified-workspace-stage2b-moon-(recheck-)?review-gpt\.md$/, /^reviews\/evidence\/2026-12-14-unified-workspace-stage2b-moon-(recheck-)?review-gpt-evidence\.zip$/,
  /^reviews\/evidence\/2026-12-14-unified-workspace-stage2b-moon-(recheck|follow-through)\//, /^docs\/concepts\/unified-workspace\/STAGE-2B-MOON-FOLLOW-THROUGH\.md$/, /^phase1\/moon-(lit|lro-path|lroc-ui)\.test\.cjs$/, /^phase1\/uw\/proof\/(uw-adapter|expect-mode)\.cjs$/, /^phase1\/test-env\//];
const changed = [...git('diff', '--name-only', '--no-renames', GATE_TREE).toString().split('\n'), ...git('ls-files', '--others', '--exclude-standard').toString().split('\n')].filter(Boolean);
// later stages build on this branch (Stage 2.c Animals): their files are counted separately and checked by their own confine script
const LATER = [/^reviews\/2026-12-15-unified-workspace-stage2c-animals-review-gpt\.md$/, /^reviews\/evidence\/2026-12-15-unified-workspace-stage2c-animals-review-gpt-evidence\.zip$/, /^reviews\/evidence\/2026-12-15-unified-workspace-stage2c-recheck\//, /^phase1\/uw\/proof\/expect-selftest\//, /^docs\/concepts\/unified-workspace\/(ANIMALS-OPEN-WORK\.md|STAGE-2D-EARTH-READINESS\.md|earth-test-inventory\.json|STAGE-2C-RECHECK\.md)$/, /^animals\.html$/, /^phase1\/animals-(tab|corridor)-ui\.test\.cjs$/, /^uw-animals\.(js|css)$/, /^phase1\/uw\/proof\/animals-[a-z-]+\.(cjs|mjs|py)$/, /^docs\/concepts\/unified-workspace\/(PRESERVATION-CONTRACT-ANIMALS\.(md|json)|STAGE-2C-ANIMALS-[A-Z-]+\.md)$/, /^reviews\/evidence\/2026-12-14-unified-workspace-stage2c-animals\//];
const later = changed.filter(f => !SCOPE.some(r => r.test(f)) && LATER.some(r => r.test(f)));
const out = changed.filter(f => !SCOPE.some(r => r.test(f)) && !LATER.some(r => r.test(f)));
say(out.length === 0, `files changed since the 2.a gate tree: ${changed.length} (Stage 2.c files, checked by animals-confine: ${later.length}), outside the Stage 2.b scope: ${out.length}${out.length ? ' — ' + out.join(', ') : ''}`);
console.log(bad ? `moon-confine: ${bad} check(s) failed` : 'moon-confine: all checks passed'); process.exit(bad ? 1 : 0);
