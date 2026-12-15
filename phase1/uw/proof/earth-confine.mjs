// Unified Workspace Stage 2.d — Earth proof confinement (deterministic: full sha256 against git blobs; no diff text, no git display settings).
//  1. Every released Earth module and stylesheet index.html loads (local files), and sources.html, are byte-identical to the released
//     base: main 3b0b531d (= 6db20a99 for these files).
//  2. index.html with its single Stage 2.d proof-gate <script> block removed is byte-identical to the released index.html.
//  3. The Moon and Animals pages and hosts are byte-identical to 6db20a99 (the Stage 2.c recheck GPT passed).
//  4. Every file that differs from 6db20a99 (tracked edits and untracked files) is in the Stage 2.d scope.
// Usage: node phase1/uw/proof/earth-confine.mjs   (UW_ROOT overrides the tree)   exit 0 ok · 1 a check failed
import { execFileSync } from 'node:child_process'; import { createHash } from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = process.env.UW_ROOT || process.cwd(), RELEASED = '3b0b531dc7a39b425926ce5badec4750e2b173ce', START = '6db20a99';
const git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { maxBuffer: 1 << 28 });
const sha = b => createHash('sha256').update(b).digest('hex'); let bad = 0; const say = (ok, m) => { console.log((ok ? 'OK ' : 'FAIL ') + m); if (!ok) bad++; };
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const loaded = [...new Set([...html.matchAll(/(?:src|href)="([^"?#]+\.(?:js|css))(?:\?[^"]*)?"/g)].map(m => m[1]).filter(f => !/^https?:/.test(f))), 'sources.html'];
for (const f of loaded) { const w = sha(fs.readFileSync(path.join(ROOT, f))), r = sha(git('cat-file', 'blob', `${RELEASED}:${f}`)); say(w === r, `${f}: ${w === r ? 'byte-identical to released' : 'DIFFERS from released'} (sha256 ${w.slice(0, 16)}…)`); }
const ANY = /<script>\/\* Unified Workspace Stage 2\.d internal proof:/g; const n = (html.match(ANY) || []).length;
const GATE = /<script>\/\* Unified Workspace Stage 2\.d internal proof:[^\n]*\n[^\n]*\n[^\n]*<\/script>\n(?=<\/body>)/g;
const stripped = html.replace(GATE, ''), rel = git('cat-file', 'blob', `${RELEASED}:index.html`).toString('utf8');
say(n === 1, `index.html: proof gate block found ${n}× (want exactly 1)`);
say(n === 1 && sha(stripped) === sha(rel), `index.html minus the gate block ${sha(stripped) === sha(rel) ? 'is byte-identical to' : 'DIFFERS from'} released index.html`);
const OTHER = ['moon.html', 'animals.html', 'uw-moon.js', 'uw-moon.css', 'uw-animals.js', 'uw-animals.css', 'uw-host.js', 'uw-host.css', 'signals.html'];
for (const f of OTHER) { const w = sha(fs.readFileSync(path.join(ROOT, f))), r = sha(git('cat-file', 'blob', `${START}:${f}`)); say(w === r, `${f}: ${w === r ? 'unchanged since' : 'CHANGED since'} ${START}`); }
const SCOPE = [/^index\.html$/, /^uw-earth\.(js|css)$/, /^REGISTER\.md$/, /^phase1\/uw\/expected-keys\.json$/,
  /^phase1\/uw\/proof\/(earth-[a-z-]+\.(cjs|mjs|py)|earth-proof\.test\.cjs|pins-faults\.sh|expect-mode\.cjs|forced-proof-server\.py|animals-confine\.mjs|moon-confine\.mjs)$/, /^phase1\/uw\/proof\/expect-selftest\//,
  /^docs\/concepts\/unified-workspace\/(PRESERVATION-CONTRACT-EARTH\.(md|json)|STAGE-2D-EARTH-[A-Z-]+\.md|INPUTS\.md|CREDIT-MAP-CORRECTED\.md|credit-map-corrected\.json|UW-PROPOSAL-CHECKPOINT-2-CORRECTIONS\.md)$/,
  /^docs\/concepts\/MOTHER-EARTH-GEMINI-UX-REVIEW-AS-SUPPLIED-2026-12-15\.txt$/, /^reviews\/2026-12-15-(unified-workspace-stage2c-recheck-review-gpt\.md|gemini-ux-review-reconciliation-gpt\.md)$/,
  /^reviews\/evidence\/2026-12-15-unified-workspace-stage2c-recheck-review-gpt-evidence\.zip$/, /^reviews\/evidence\/2026-12-15-unified-workspace-stage2d-earth\//];
const changed = [...git('diff', '--name-only', '--no-renames', START).toString().split('\n'), ...git('ls-files', '--others', '--exclude-standard').toString().split('\n')].filter(Boolean);
const out = changed.filter(f => !SCOPE.some(r => r.test(f)));
say(out.length === 0, `files changed since ${START}: ${changed.length}, outside the Stage 2.d scope: ${out.length}${out.length ? ' — ' + out.join(', ') : ''}`);
console.log(bad ? `earth-confine: ${bad} check(s) failed` : 'earth-confine: all checks passed'); process.exit(bad ? 1 : 0);
