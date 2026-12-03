# Animals conservation assessment card: release candidate for GPT's independent release review

1 Dec 2026, Claude ("Animals 5" thread), on Chad's line of 1 Dec 2026: "Go: prepare the Animals assessment card's release candidate using the existing checklist and branch audit. Bring current main into the working branch, resolve conflicts, and verify the five records against their permitted sources and the recorded IUCN permissions. Preserve the released Sun, Moon and Tides behaviour. Prepare the Sources/REGISTER records, reviewed served-file manifest and appropriate checks on a clean, frozen candidate. Return the full candidate commit and evidence for GPT's independent release review. Flag any scope change before implementing it. No merge to main or deployment. Leave the whale card and other queued work untouched."

**Nothing is merged or deployed. This packet is not an approval and carries none.** Checklist: `reviews/2026-11-30-animals-assessment-release-checklist-draft.md` rev 2.1 (Part B steps 3 and 3a). Audit: `reviews/2026-11-30-animals-assessment-branch-audit.md` rev 1.1.

## 1. Bottom line

- The candidate is current main plus the assessment card's twelve files and one reviewed test allowance. One conflict (two mechanical hunks in `animals.html`) was resolved as the audit planned.
- **The five records match the Red List's own pages field by field** under edition 2026-1, read 1 Dec 2026. The terms are still version 3.1. Permission R1 and R2 are closed (IUCN, 27 and 30 Nov 2026).
- **All Animals checks pass.** That covers 86 builder tests, an identical rebuild, 51 card checks, 18 of 18 deliberate breaks caught, the census, context and corridor suites, and the tab suite at 341 with its three Sources breaks caught.
- **Sun, Moon, Tides, Timeline and World View suites pass**, except known baseline exceptions and one input-only check (§5).
- **One release dependency remains before Chad's lines: the record's data refresh after the Red List's edition 2026-2 (3 Dec 2026).** See §4.

## 2. The candidate

| | |
|---|---|
| Branch | `animals-assessment-rc` |
| **Candidate head (this packet's commit)** | given in the message that sends this packet (a file cannot hold its own commit) |
| Served tree | `68337e18fdaac6dd1a964ca3dafb7d9a026a2f03`; every later commit on the branch changes docs and records only |
| Manifest and verifier commit | `c286c1b3f6698b958ed460fa444abc2fecfd47dc` |
| Merge of main | `6fc43d4` (parents `ab1a223`, the parked branch, and `634374d`, main at the start) |
| Main at the start | `634374d93c2ce5e02b3029d161075efc66efce36` (1 Dec 2026, the Sun close-out records) |

**Commits on the branch since the parked head `ab1a223`:**
1. `6fc43d4`: merge of main `634374d`. It also carries from `animals-prep` `3760549` the corrected release drafts (checklist rev 2.1, REGISTER draft rev 4.1, branch audit rev 1.1, GPT's preparation review). **The whale brief is not carried.**
2. `68337e1`:
   - the reviewed Sources allowance in `phase1/animals-tab-ui.test.cjs` (§5.3);
   - the 1 Dec source re-check record;
   - the release-check logs;
   - the manifest tool `phase1/animals/release_manifest.mjs`.

   No served file changes.
3. `c286c1b`: the manifest and verifier (§6). Docs only.
4. This packet. Docs only.

## 3. Integration

**What main brought.** 604 commits since the parked branch's base `7960335`; 220 files outside `docs/` and `reviews/`. These are the releases since 23 Nov: Moon items through 12b, Tides, Sun reference and additions A and C, Nature context and the zebra land context, organic soil, Timeline R4.

**Conflicts.** One file, `animals.html`, two hunks, resolved as audit §3 planned:
1. **Stylesheet link.** Main had `style.css?v=202612250800`; the branch had `style.css?v=202612250100`. The resolution is `style.css?v=202612251000`, a key used by no page on main and by no commit in history (checked with `git log --all -S`). Main's pages use `202612250800` (six pages) and `202612250900` (Timeline).
2. **Last scripts.** Both are kept, `animals-context.js?v=202612250100` then `animals-assessment.js?v=202612250100`.

`sources.html`, `style.css` and `phase1/animals-tab-ui.test.cjs` merged without conflict.

**How the candidate differs from main, outside `docs/` and `reviews/`:**
- **The twelve files reviewed with the card:**
  - new: `animals-assessment.js`, `assets/animals/assessments-R1.json`, `phase1/animals/red-list-assessments.json`, `phase1/animals/build_assessments.py`, `phase1/animals/build_assessments.test.py`, `phase1/animals-assessment-ui.test.cjs`;
  - changed: `animals.html`, `animals.js` (header comment), `style.css` (four rules, used only by `animals.html` and `animals-assessment.js`), `sources.html` (the Animals section, two places), `phase1/animals-census-ui.test.cjs`.
- **Plus this release's own:**
  - the 13e allowance in `phase1/animals-tab-ui.test.cjs`;
  - the new tool `phase1/animals/release_manifest.mjs`.

The 16 Animals data files already live are byte-identical to main's.

**Code under review is unchanged from GPT's reviews:** `animals-assessment.js` `2df25f9a…`, `assets/animals/assessments-R1.json` `b1c7afa9…8265`, pinned in the script.

## 4. Sources: five records, permission, and the 2026-2 edition

**Re-check, 1 Dec 2026, 03:10 to 03:18:25 UTC.** Full record: `reviews/2026-12-01-animals-assessment-source-check.md`.
- All five match on category (global assessment), date assessed, year published, amended or errata note, scope and citation.
- Edition 2026-1 on every page. Terms are version 3.1 (June 2024).

**Permission.** The five records' use stays within IUCN's written replies (`docs/research/animals-source-audit/ENQUIRIES-ANIMALS.md` rev 8):
- **R1 closed** for the page's sentences, the public repository and the served static JSON, for the exact five records and point-1 fields;
- **R2 closed**: no copy required.

The Sources paragraph names the Terms and Conditions of Use, version 3.1, which the terms page still carries.

**Release dependency: the 2026-2 edition.** The Red List's updates page lists **edition 2026-2 for 3 December 2026**.
- The record's rule is that a successful check moves the check date, the citation's access date, the edition and the due date together, with the built file, its pin, the script's `?v=` and the REGISTER draft.
- Chad was told before the checks started, and the default he was given (B) is: freeze this candidate on the reviewed 22 Nov data for this review now; then, after 2026-2 is out, make one final check and one small reviewed data update before any Approve line.
- So **the candidate still carries check date 22 Nov 2026, edition 2026-1, due 22 May 2027**. The 1 Dec check is recorded as evidence, not applied.
- Whatever 2026-2 changes (dates only, or a category or citation), it comes back to GPT as its own diff, with a new manifest written from the updated tree.

**REGISTER.** The draft is complete apart from the dates that follow the final check: `reviews/2026-11-30-animals-assessment-register-draft.md` rev 4.1. It is filed only on Chad's own line (checklist step 6), before the merge, as its own commit.

## 5. Checks

All runs were in the cloud workspace: 2 cores, Chromium through Playwright, software renderer. Each suite ran alone, one after another; the candidate tree was served on 127.0.0.1:8899 by `phase1/serve-core-on.py`. Logs are in `reviews/evidence/2026-12-01-animals-assessment-release-rc/` (A, B, C, D), with each folder's `SUMMARY.txt` and the runner scripts.

### 5.1 Animals (run A, 03:20:14 to 03:32:54 UTC, served tree identical to `68337e1`)

| Check | Result |
|---|---|
| `python3 -I phase1/animals/build_assessments.test.py` | 86 passed, 0 failed |
| `python3 -I phase1/animals/build_assessments.py --check` | identical, `b1c7afa9…8265` |
| `animals-assessment-ui` | 51 passed, 0 failed |
| its 18 deliberate breaks | **18 of 18 caught**, each at its expected check |
| `animals-census-ui` | 71 passed, 0 failed |
| `animals-context-ui` | 30 passed, 0 failed (the zebra card carries both blocks) |
| `animals-corridor-ui` | 102 passed, 0 failed |
| `animals-tab-ui` (before the allowance) | 328 passed, 12 failed: all twelve are 13e `sources.html` byte comparisons, as audit §5 item 4 expected |

### 5.2 Wider suites on the candidate (run B, 03:33:03 to 04:18:18 UTC)

| Suite | Result | Note |
|---|---|---|
| desktop-overflow | 286 pass, 0 fail | |
| tides-ui | 59 passed, 1 failed | **T1a, a baseline exception: fails on any branch by design** (handover §8) |
| tides-nav | 2882 passed, 0 failed | the header and navigation on every page |
| sun-reference-ui | 120 passed, 0 failed | |
| sun-globe | 103 passed, 0 failed | |
| wispr-still-ui | 22 passed, 0 failed | |
| parker-data-ui | 52 passed, 0 failed | |
| moon-globe | 67 passed, 0 failed | |
| moon-height-ui | 110 passed, 1 failed | **input only:** "source float file present (LOLA_SRC)"; the V3.1 source file (`ldem_16_float.img`) was not staged in this container |
| moon-diviner-ui | 178 passed, 0 failed | |
| moon-crater-ui | 51 passed, 0 failed | |
| moon-lamp-ui | 108 passed, 0 failed | |
| moon-minirf-ui | 118 passed, 0 failed | |
| moon-lolapts-ui | stopped at start (input not staged) | rerun in D with the staged 12b inputs: **125 of 125 passed** |
| timeline-mixed-assets | 16 pass, 2 fail | **baseline exception, identical on main** (handover §8) |
| timeline-ui | 594 pass, 0 fail | |
| timeline-travel-ui | 209 pass, 0 fail | |
| nature-context-ui | 78 passed, 0 failed | |
| soil-ui | 47 passed, 0 failed | |
| kept-ui | 21 passed, 0 failed | (baseline was 18 and 3 on main at the Sun close-out) |
| smoke-fixes | 113 passed, 0 failed | |
| ux-round1 | 34 passed, 0 failed | (baseline was 33 and 1) |
| bare-earth-ui | 190 passed, 0 failed | |
| layer-switches-ui | 68 passed, 0 failed | |
| fire-status-ui | 279 passed, 0 failed | |
| freshness-wording-ui | 156 passed, 0 failed | |
| quakes-ships-status-ui | 123 passed, 1 failed | **same check fails on main** (run D): "Sources page, ships down …", read against the live hub, where fires returned an empty file at the time |
| optional-layers-status-ui | 230 passed, 0 failed | |
| ships-retain-ui | 42 passed, 0 failed | |
| night-lights-ui | 152 passed, 0 failed | |
| dustrgb-ui | 67 passed, 0 failed | |
| arts-ui | 90 passed, 0 failed | |
| backdrop-layer | 27 passed, 0 failed | |
| osmc-reliability-ui | 40 passed, 1 failed | **baseline exception, identical on main**: "old page: no page errors" |
| sky-zoom-ui | 351 passed, 0 failed | |
| header-tabs | not run | the suite is not on main (it lived on a parked Earth from Space branch); the header is covered by tides-nav |

### 5.3 The reviewed Sources allowance (run C, 04:18:27 to 04:34:33 UTC)

`animals-tab-ui` check 13e holds `sources.html` byte for byte to the reviewed baselines. The card changes the Animals section in exactly two places. `AS_NOT_*` and `AS_NA_*` in the suite hold the main lines and the candidate lines.
- 13e sets the card's lines aside before every baseline comparison.
- A new check, "13e sources.html (assessment card)", requires them present exactly once with neither main line left.

Nothing else in `sources.html` is set aside for the card.

| Run | Result |
|---|---|
| plain | **341 passed, 0 failed** |
| `as-sources-edited` (one word of the new paragraph changed) | **caught** at "13e sources.html (assessment card)" |
| `as-sources-half-reverted` (one of the two changes put back) | **caught** at "13e sources.html (assessment card)" |
| `ctx-sources-dropped` (an existing break, rerun as a control) | **caught** at "13e sources.html" |

### 5.4 Controls (run D, 04:34:44 to 04:37:10 UTC)

- `moon-lolapts-ui` on the candidate with the 12b inputs staged from the Mac's `_source-data/moon-lro-science-12b`: 125 of 125.
- `quakes-ships-status-ui` on the candidate again, then on main `634374d` from a separate worktree served on 8899: **the same one check fails on both.**

### 5.5 Not run, not claimed

- No real phone, Safari, screen reader, print or true 200 % zoom (Chad's decision at checklist step 5).
- No hardware graphics.
- No live-site check of the candidate (it is not deployed).
- `moon-height-ui`'s source-presence check was not run with its input.

## 6. Served-file manifest and verifier

Written by `phase1/animals/release_manifest.mjs` from a clean `git archive` export of `68337e1`.
- It does not run, change or reuse any Moon or Sun manifest script.
- It refuses to write over the in-force manifest or any existing file. That was tested: "REFUSED: --out is the in-force manifest".

| File | sha256 |
|---|---|
| `reviews/evidence/2026-12-01-animals-assessment-manifest.json` | `e3da66da34a022547ae87233aafc98efff329df841496a606dc8af1bc68deb3b` |
| `reviews/2026-12-01-animals-assessment-live-verify.js` | `03c1d046b0a54c667fd136b3952cbd7120265097db9d4a367957b51670937da9` |

**What the manifest covers.**
- **Paths:** 89, made up of the 71 paths of the in-force Sun additions C manifest (`be759658…4692`, unchanged), every root `.html`, `.js` and `.css` (45), and every file under `assets/animals/` (17).
- **Differences from the in-force manifest:**
  - added 18: `animals-assessment.js` and the 17 Animals data files (16 already live and byte-identical to main, plus `assessments-R1.json`);
  - changed 4: `animals.html`, `animals.js`, `sources.html`, `style.css`;
  - removed 0.
- The Moon, Sun and Tides manifests stay unchanged as closed records. A difference between them and this release is expected and reopens nothing.

**The verifier**:
- embeds the 89 expected values from the manifest only;
- first fetches the manifest itself from the live site and checks its sha256;
- then checks every path (status, bytes, sha256) with `no-store`.

It is for GPT to review and pin before Chad's lines. **If the 2026-2 data update changes the record, this manifest and verifier are superseded by new ones written from the updated tree.**

## 7. What is left before release (checklist rev 2.1)

1. **GPT's independent release review** of this candidate (step 4).
2. **After 3 Dec**: the source check against edition 2026-2 and the data update in one reviewed change, then a new manifest and verifier from the updated tree.
3. **Chad's decisions in his own words** (step 5): released with phone, Safari, screen reader and print untested, or one tested first.
4. **Chad's REGISTER line** (step 6), naming the final draft revision, the candidate commit and the draft's sha256; filed before the merge.
5. **Re-merge after the REGISTER commit** (step 7). Every reviewed page, script, style, data and test file must hash the same.
6. **Chad's merge line** (step 8), naming the exact frozen candidate and its manifest.
7. **Served check** with the reviewed verifier, unchanged (step 9).

## 8. Left untouched

- The IWC whale summary (brief on `animals-prep`; not carried into this branch).
- `animals-prep` itself.
- Sun B (private).
- Cape Vidal, ATAP, NOAA and every other queued item.
- No branch was deleted.
- `main` was not changed by this work, apart from the record entries in STATUS.
