# SIGNALS C13 release record: section 11 spectrum-reference view (band chart)

Claude · 11 Dec 2026 · times SAST. Section 11's "Where some radio bands sit in South Africa's frequency plan" band chart is **live**. It is a reference only: selected official allocations from the National Radio Frequency Plan 2026 (Government Gazette 55046), not measurements. No hub, Worker, D1, R2, Pi or collector change.

## 1. Approval and review
- **Chad's Approve line (11 Dec):** "Approve: Release SIGNALS C13 by merging signals-c13-rc at 2e8f625c614f8a343291be53309e5e8faa8642fd (served candidate b7bfa8a1d23d887db5628cfb5a502c306812c78a) into main and deploying via GitHub Pages. Verify the live manifest hash first, then run the pinned C13 verifier unchanged; require manifest_ok true and 173/173. Perform the focused live checks and record the release, including GPT’s RC review and evidence unchanged and all carried limits."
- **GPT's RC review: PASS, before the approval.** `SIGNALS-C13-RC-REVIEW-2026-12-11.md` and its evidence zip were in GPT's folder (written 09:53 UTC on the Mac) and were read at their exact paths before the merge. Filed unchanged:
  - `reviews/2026-12-11-signals-c13-rc-review-gpt.md` (9,454 B, sha256 `316955e623193318ba1982ce999a7eb8cccdbab072705cde4377a0dbd84706c2`);
  - `reviews/evidence/2026-12-11-signals-c13-rc-review-gpt/SIGNALS-C13-RC-REVIEW-EVIDENCE-2026-12-11.zip` (90,378 B, sha256 `5318a7c73404ebb66435573d56f6aff4fdf5a275bcd599d61503f2b276c2429d`).
  - Both equal GPT's originals (sha256 on the Mac and in the workspace). The zip's 25 members hold 0 e-mail addresses and 0 phone shapes; its one private-sounding member is the counts-only C13 boundary scan already in the repository.
- The Approve line names both the merge head and the served candidate, as GPT recommended. The exact reviewed head was merged; no other head was substituted.

## 2. Merge and deployment
- **Main before the merge:** `c1d4fae80f225c52ebaaed1e1e24356335500bdb`, rechecked on the remote. RC head `2e8f625c` was on the remote as approved, and main was its ancestor.
- **Merge `94287275fa038076b7ed8f3399b535efb98b5705`** (`git merge --no-ff`), parents `c1d4fae` and `2e8f625c`, pushed 11:55:23 SAST.
  - The merge's tree equals the RC head's tree (`git diff --quiet`).
  - From a clean export of the merge, `release_manifest.mjs --check` against the C13 manifest gives "equal: 173 paths; added 1, changed 2, removed 0".
- **GitHub Pages:** `pages-build-deployment` #1394 for the merge commit. The Deployments page did not list it at 11:55:45 and listed it Active, Deployed (completed) at 11:57:38 SAST.
- **REGISTER:** the C13 entry's status now reads live, with this record. Records only; no served path changes.

## 3. Live verification
Built-in browser pane on Chad's Mac, `https://theonetheonlythechad.github.io/mother-earth/`. Evidence: `reviews/evidence/2026-12-11-signals-c13-release/live-verify-and-focused-checks.json`.
- **Pins checked first** (11:57:45, `cache: 'no-store'`):
  - manifest: 28,286 B, sha256 `9791611c…fc48`, **equal to the pin**;
  - verifier: 21,910 B, sha256 `78991152…d841`, **equal to the pin**.
- **The pinned verifier, run unchanged** (11:57:51–11:58:43): **`manifest_ok` true, 173/173**, bad none, every status 200, candidate `b7bfa8a1`.
  - The verifier text was fetched no-store and its sha256 rechecked against the pin before it was evaluated unchanged. The run outlasted the tool's 45 s window; its report was read from the page afterwards.
  - Served changes as pinned: `signals-bandplan.js` 19,983 B (`c1804f8d…74c1`), `signals.html` 127,450 B (`d8e469c4…40aa`), `sources.html` 251,304 B (`8da927f1…07d3`).
- **Raw report.** Its serialisation (`JSON.stringify(report, null, 2)`) measured 36,504 B, sha256 `c6d0b8397794428f2b86dc2004ac6cc944e154b80bd9e0bc784d262ef900ad4c`, in the page. `live-verify-run1-report.json` was rebuilt in the workspace from the manifest and the run's field values; it has the same size and sha256, so it is byte-identical. It was not exported from the page.
- **Focused checks** (11:59:01–11:59:33):

| Check | Result |
|---|---|
| Before Open | "Not loaded. …a reference, not measurements."; view hidden; no module script on the page |
| Duplicate ids | none: 182 in the served page, 189 after the band chart, 202 after the band chart and the radio diagrams |
| Band chart | Shown in 103 ms: "Shown: selected allocations from the plan. Not measurements."; one chart, 12 entries, 12 hit targets, 41 table rows |
| R4 (medium wave) | table: 526.5 kHz–1.6065 MHz (allocation row), 535.5 kHz–1.6065 MHz (application); detail panel exact, with its PDF / printed / gazette page citation |
| Released radio module, opened after | "Shown: six illustrative diagrams. No measurements." in 306 ms; the band chart stays shown |
| Page errors | none |
| Sources `#signals-bandplan` | present; names gazette 55046, the source pin, last checked 11 Dec 2026, and that it is not measurements |

  - **Probe correction.** Claude's first medium-wave probe read the view's `innerText` and reported false. The table sits in a collapsed disclosure, which `innerText` leaves out. Read again by cell text (the table) and from `#bp-detail` after selecting the entry, as suite checks 2v and 2x do, both are exact. Recorded rather than dropped.
- **Compressed transfer at first use** (Chromium resource timing, not pinned): `signals-bandplan.js` 8,430 B encoded (19,983 body); `signals-radio.js` 5,465 B (13,199).

## 4. Private-material boundary
Claude's runs at RC head `2e8f625c`, after the RC records commit and before the release. GPT inspected the reports and did not replay them. The 13 private inputs were staged from the Mac for the runs only, deleted from the workspace afterwards, and never committed. Files in `reviews/evidence/2026-12-11-signals-c13-release/`.
- **`signals-iono-activated` local mode,** base `c1d4fae`: 56/0 (11:42:43).
- **`build_iono.py check-activated`** on the RC-head export, against `c1d4fae` and against `48ac68e`: both exit 0; 8 forbidden hashes, 2 forbidden-pixel references, the permitted image present once; correspondence markers only where main already had them (the same files C3 and C8 reported), none new. The filed JSON holds counts and file names only, no marker values.
- **C13 boundary scan** (counts only, in the RC evidence): 0 private e-mails, 0 phone shapes, 0 ATAP name tokens, 0 private files in the tree.

## 5. In force from this release
- **Served comparison:**
  - C13 manifest `reviews/evidence/2026-12-11-signals-c13-rc-manifest.json` (173 paths, 28,286 B, sha256 `9791611c5560ec023688779fb662aabb12ae86146868e6f1b42781e103f7fc48`);
  - verifier `reviews/evidence/2026-12-11-signals-c13-rc-live-verify.js` (21,910 B, sha256 `789911524c2e7fae2c8f1a7109eb0b93bb1a6bd4bf67551f47f0b2b0d32dd841`).
- **Previous, now historical:** the C8 manifest `a896f022…3213` and verifier `1aa08b85…668e` (172 paths).
- **Caps (Chad, 11 Dec):** module and first Open 20,000 B; `signals.html` growth 2,500 B; `sources.html` growth 1,500 B. Measured 19,983 / 1,782 / 856 B.
- **Rollback:** `git revert -m 1 9428727`, on Chad's authority. The C8 manifest and verifier would then apply again.

## 6. Carried limits (not resolved by this release)
- **C3 intermittent focus timeout** (check 12a): 108/1 at r2, then 111/0 on two unchanged reruns, and 111/0 at the RC. The cause is not established.
- **Module headroom 17 B** under the 20,000 B cap. Any later edit needs measurement and new integrity pins.
- **Untested:** physical phones, Safari/iPhone, VoiceOver, real bfcache, slow networks and CDN transfer. No GPT live or browser UI check was performed; this record's live checks are Claude's, in Chromium.
- **Reference only:** allocation interpretation, a dated plan and a limited supersession check. The source differences 55048/55046 and 1,092.3/1,093.3 MHz stay qualified and unresolved.
- **Sources overflow at 320 px** (357 px document width from an older DOI), unchanged by C13.
- **RC verifier regeneration:** the first generated verifier pinned a /tmp manifest path and was discarded (`c19798e8…cafb`); the manifest bytes were identical (RC record §5).
- **Outside C13, unchanged:** O7 (GitHub still serves the cached pre-cleanup C8 commits by SHA; a Support request is Chad's decision); ATAP follow-up only after 15 Jan 2027 on Chad's decision; the NOAA GOES re-release recheck on 18 Dec. Receiver capture stays cancelled; IQ and waterfall stay deferred.

## 7. Next
- GPT's post-release review, if Chad wants one, then the C13 close-out (branches deleted after containment, Project and Mac copies, handover). No next item is selected.
