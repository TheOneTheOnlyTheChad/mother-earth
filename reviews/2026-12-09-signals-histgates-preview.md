# SIGNALS remaining test debt, first group: frozen historical gates (9 Dec 2026). Tests-only preview for GPT's focused review

9 Dec 2026 · Claude · **tests only.** Branch `signals-histgates` from verified main `29873603cf57060003b60ae9de9b2d5f987f6a51` (`git ls-remote`, 9 Dec, tree clean). Change commit `09a16a10713724825d162f9eaf7144cbe30cd435`; this record and the evidence are in the records commit that follows it. **No served file changed; no release manifest, merge or deployment.** Sound `1c`, the Animals separation, C2 and the handover stay held.

**Chad (9 Dec):** "Go for the first historical-gates group, on a branch from verified main `2987360`: Activation `0g/0k`, Overview `0g`, Radio astronomy `0b`, Signals Animals `19b`, Tooling `2a`. Resolve and record the exact immutable candidate/base references. Separate historical comparisons from current functional and privacy checks; those must continue testing current code. Each historical gate needs a fault control that demonstrably reaches and fails that gate. Missing history must fail clearly. No blanket repinning, silent skips or weaker assertions. Return one tests-only preview for GPT's focused review, with targeted results and an explicit scope check showing zero served changes. No release manifest, merge or deployment."

## 1. The pairs (resolved from the recorded merges, full ids)
Each pair is checked by the code on every run: every commit must exist as a commit, and every recorded merge must have the base as its **first** parent and the candidate as its **second** (§3.3).

| Gate | Candidate | Base | Recorded merge(s) | Why this pair |
|---|---|---|---|---|
| activation `0g`, `0k` | `aed762711d8ca2c654236139d75e94334600ab70` (C17 approved RC head) | `48ac68e457e1edbbaef3351c041200c411f40ee5` | `dd93a331b0544a72101ee84cfac4136084ba4c48` (parents `48ac68e`, `aed7627`) | The pair the activation was reviewed and released as; the assessment named it. |
| overview `0g` | `aed762711d8ca2c654236139d75e94334600ab70` (activation head) | `bdcea3b858a9c5d7cee23be4b5c52d14d464297d` (overview base) | `66d8d1133477b6472eb469bf8f116708407e32f0` (parents `bdcea3b`, `2953308`); `dd93a33` (as above) | The gate's sets were last amended at the activation payload `35bf378` (an ancestor of `aed7627`) to enumerate "the overview's own or the ionosphere activation's" files; `aed7627` is the last candidate it describes. At the overview's own RC `2953308` it also passes (only overview files change). |
| radio astronomy `0b` | `2622f9ff2c09582afee671e617493f7e8618d10c` (§12A approved RC head) | `dc3f27d8cbb60eb762b0cfdbcfe58706e07ce4e0` | `c1c69c7fe415a4a6d2f1fd685967b47569d7c3db` (parents `dc3f27d`, `2622f9f`) | `origin/main` when §12A was measured (= merge-base). Threshold 7,500 B unchanged at `2622f9f`. |
| Signals Animals `19b` | `302a370dc55b6d79c777c77f10bc1bb8e8dffb53` (§5 approved candidate) | `aae04b036068710f92f62016b850778656f13c5e` | `42fe011a09cfe92f2e3e73501b671dd75d695797` (parents `aae04b0`, `302a370`) | `origin/main` when §5 was measured. Threshold ≤ 3,500 B unchanged since `302a370` (no ionosphere existed then, so nothing is excluded). |
| tooling `2a` | `6da83223c9c96c387680ca2e6b8c12ba9143889a` (tooling approved head) | in-force manifest then: `reviews/evidence/2026-12-08-signals-polish-rc-manifest.json`, sha256 `30138af27de93347e6ad0f25cbf32df05aa086a23a3531f162b7c8c50e5ce2b8` (checked) | `076ca70df7b4c08eaa1638c9037eabf582fc4215` (parents `8aa1d0a`, `6da8322`) | The tooling merge was approved as "0/162 served changed" against the F1 manifest; that is exactly what 2a states. |

## 2. Separation: historical versus current
- **New `phase1/signals/historical-gates.cjs`** holds only the five frozen gates. Their inputs are Git objects (`git show`, `git diff` between commits, `git archive` exports of the candidate and base), never the working tree. The assertions, thresholds and file sets are copied **unchanged** from the suites (§4).
- The tools a gate needs are the **candidate's own**: activation `0g` runs the candidate's `build_iono.py disable`; tooling `2a` runs the candidate's `release_manifest.mjs`.
- **The five suites** each call their gate(s) in the old position and with the old id (marked "(historical)" in the name), so the counts are unchanged (§5). **Every other check in them still examines the current tree**, unchanged:
  - activation: `check-activated` (privacy), reproducibility `0e`, the current inverse `0f`, refusals `0h`, budgets `0i`/`0j`, overview `0l`/`0m`, all browser checks;
  - overview: `0a`–`0f`, `0h`, `0i` and the browser checks (the byte gates `0c`/`0d`/`0e` keep their frozen integration base `bdcea3b` on the current tree, as before);
  - radio astronomy: `0a`, `0c`–`0g` and the browser checks;
  - Signals Animals: `19a`, `19c` and every functional check;
  - tooling: `0`, `1a`–`1i`, `2b`–`2d` (T1/T2 on the current scripts).
- Code removed from the suites is only the five old comparisons and the now-unused `BASE_REF` constant in the radio astronomy suite. Its "measured" line now prints the historical growth.
- Activation `CANDIDATE_BASE` keeps its one remaining job, the baseline tree of the **local** private-correspondence comparison; the header says so.

## 3. Controls
### 3.1 Fault controls (`HIST_FAULT=<name>`; unknown name → exit 2)
Each control changes only that gate's historical input. Two kinds of change are used:
- **an edited copy** of the candidate's export, in `$TMPDIR`;
- **a Git tree object** built from the candidate with one served file changed. This uses a temporary index and writes objects only: no ref, branch, index or working-tree change.

| Control | Fault | Fails |
|---|---|---|
| `activation-0g-inverse` | candidate `sources.html` has one extra line, so the inverse no longer restores the base | activation `0g` only |
| `activation-0k-scope` | candidate tree also changes `style.css` | activation `0k` only |
| `overview-0g-payload` | candidate tree also changes `index.html` (owned by neither the overview nor the activation) | overview `0g` only |
| `radioastro-0b-over` | candidate `signals.html` padded to 7,501 B growth | radio astronomy `0b` only |
| `radioastro-0b-nogrowth` | candidate `signals.html` = base (growth 0; the gate requires > 0) | radio astronomy `0b` only |
| `animals-19b-over` | candidate `signals.html` padded to 3,501 B growth | Signals Animals `19b` only |
| `tooling-2a-served` | one served file in the candidate export has one extra byte | tooling `2a` only |
| `tooling-2a-manifest` | the base manifest in the export altered; its pinned sha256 no longer matches | tooling `2a` only |

**Reach, proven two ways:**
- **In the proof suite:** each control fails exactly its own gate and no other (§5, `historical-gates` checks 2).
- **Inside the real suites:** each gate's control was run through its own suite, and that suite fails with exactly that one check:
  - activation 54/1 for `0g`, and 54/1 for `0k`;
  - overview 45/46;
  - radio astronomy 56/57;
  - Signals Animals 107/1;
  - tooling 13/1.

### 3.2 Missing history
`historical-gates.test.cjs` makes a `--depth 1` clone of HEAD and runs all five gates there. Every gate **fails** (5 of 5; none passes, none is skipped), with a message of the form `activation: commit aed762711d8c… is not in this clone (the clone is shallow); the historical gate needs full history (git fetch --unshallow origin, or a full clone). FAILED, not skipped`. A malformed id fails the same way (by code: `need()`; not separately exercised).

### 3.3 Pair integrity
With the recorded first parent of `c1c69c7` replaced by a wrong base, only radio astronomy `0b` fails, and its message names the merge ("does not join").

## 4. Faithfulness: nothing weakened, nothing repinned
- **Thresholds and sets are unchanged:**
  - activation `0k` expects the same six served paths;
  - activation `0g` uses the same normalisation (overview table, Open label, loader pin) and an exact `sources.html` match;
  - overview `0g` uses the same record, overview and ionosphere regexes;
  - radio astronomy keeps `> 0 && ≤ 7,500`;
  - Signals Animals keeps `≤ 3,500`;
  - tooling `2a` keeps the same file-list equality with no adds, changes or removes, **plus** a check that the base manifest still has its pinned sha256.
- **Added strictness:**
  - overview `0g` now also requires a non-empty diff;
  - every gate requires its pair to exist and its recorded merge to join it.
- **No expectation was changed to match current files.** No current-tree check was weakened, skipped or repinned.

**A finding this exposed:** at main `2987360` the old Signals Animals `19b` **passes vacuously**. A fresh clone's `origin/main` equals HEAD, so it measured 0 B (`main-2987360-signals-animals-ui.log`, 108/0). On other branches it measures whatever differs from `origin/main`. So it was carried as failing, but it never measured §5 after §5 merged. The frozen gate measures the real §5 growth: **3,195 B**. Radio astronomy `0b` at main measured 0 B, so it failed on `growth > 0`; it now measures **7,493 B** (within 7,500).

## 5. Results (container; Chromium 158 headless; sequential runs, no parallel load; logs in `reviews/evidence/2026-12-09-signals-histgates-preview/`)
| Suite | Main `2987360` (before) | Preview `09a16a1` (after) | Fault control in the suite |
|---|---|---|---|
| `historical-gates.test.cjs` (new) | n/a | **22/22** (6 gates pass; 8 controls each fail exactly their gate; unknown control exits 2; pair integrity; shallow clone 5/5 fail with the missing commit named) | n/a |
| `signals-iono-activated` (public mode) | 53/2 (`0g`, `0k`) | **55/0** | `activation-0g-inverse` 54/1 (`0g`); `activation-0k-scope` 54/1 (`0k`) |
| `signals-overview-ui` | 45/46 (`0g`) | **46/46** | `overview-0g-payload` 45/46 (`0g`) |
| `signals-radioastro-ui` | 56/57 (`0b`: growth 0) | **57/57** (0b: 7,493 B) | `radioastro-0b-over` 56/57 (`0b`) |
| `signals-animals-ui` | 108/0 (`19b` vacuous, growth 0) | **108/0** (19b: 3,195 B) | `animals-19b-over` 107/1 (`19b`) |
| `tooling-t1-t2` | 13/1 (`2a`) | **14/0**; `BREAK=old-guard` 10/4 and `BREAK=old-message` 12/2 as before | `tooling-2a-served` 13/1 (`2a`) |

Check counts are unchanged in every suite (55, 46, 57, 108, 14).

**Not run, and why:**
- **Activation local mode** (private inputs on the Mac) was not run. Its private checks did not change, and the new gates read only public Git objects. Its last local run is 54/2 at `85bf85a`, where the 2 were exactly these two gates.
- **No broad suites** were run.

## 6. Scope check: zero served changes
`reviews/evidence/2026-12-09-signals-histgates-preview/scope-check-09a16a1.txt`:
- **Changed against main:** 7 files, all under `phase1/` (5 suites modified; `historical-gates.cjs` and `historical-gates.test.cjs` added).
- **Among the 162 in-force S12 manifest paths:** none changed. `git diff --quiet` over those paths exits 0.
- **Outside `phase1/`, `reviews/`, `docs/` and `*.md`:** nothing changed.
- **`release_manifest.mjs --check`** on a clean `git archive` export of `09a16a1` against `2026-12-09-signals-s12-rc-manifest.json`: "equal: 162 paths". Its "changed 1" is the S12 change already recorded in that manifest.
- **The records commit** adds only this file, the evidence folder and the docs entries.

## 7. Carried, unchanged
- **Sound `1c`**, the **Animals 13\*** pins and the **two stale tamper definitions**: each waits for its own go.
- **C2** and the **handover**: held.
- **Chad's two privacy decisions:** still his.
- **Sources at 320 px** (the three older entries).
- **Untested surfaces:** Safari/iPhone, VoiceOver, bfcache, slow networks, audio timing, transfer sizes.
- **Observation, not changed:** the activation suite's default `CANDIDATE_BASE` (merge-base with `origin/main`) is still the baseline of the local private-correspondence comparison. On main that baseline is HEAD itself, which is why the final private scans have named their base explicitly (`fb19437`, `48ac68e`). That stays as it is; it is outside this group.

## 8. How to rerun
```
NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules
node phase1/signals/historical-gates.test.cjs
HIST_FAULT=<control> node phase1/<suite>      # e.g. HIST_FAULT=radioastro-0b-over node phase1/signals-radioastro-ui.test.cjs
```
A full clone is required (fetch `--unshallow` in a shallow one). A shallow clone makes the gates fail, by design.
