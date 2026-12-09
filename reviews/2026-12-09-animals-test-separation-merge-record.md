# Animals test separation: merge record (9 Dec 2026). Tests and records only

9 Dec 2026 · Claude. Operational times are SAST, read from the clock or from GitHub's timestamps. This is a separate repair from the historical gates (`982dbd6`) and sound 1c (`c637dd9`).

**Chad (9 Dec):** "Approve: merge `animals-test-separation` at `e74c0e48044443d0bc9385139b0d6ac5b0114144` as tests and records only. Recheck identities, preserve all served files and reviewed assertion logic, and file GPT's recheck and evidence unchanged. Correct the Soil protection-owner wording in the records and descriptive retirement message as specified in N1; no assertion changes or extra test cycle. Record the fresh and reused results separately. Update the checklist/plan, sync changed files preserve-first with hashes, and return the resulting main and scope verification. No new manifest or broad tests. Keep C2 and the handover held."

## 1. Identities
| | |
|---|---|
| Rechecked before merging (`git ls-remote`) | main `48872ef55ad16f385388a165cbaed0469b4076a1`; `animals-test-separation` `e74c0e48044443d0bc9385139b0d6ac5b0114144`; main is an ancestor of the approved head; container tree clean |
| Merge | **`e7d627ab63014778a6a282c3bbaa7fdc76a1ea54`**: parents `48872ef` and `e74c0e4`; **tree `ddf390f5…` = the approved head's tree** (the reviewed assertion logic preserved exactly). Pushed 12:38:01 SAST. |
| Pages | Deployment `8406693862` for `e7d627a`: success 12:39:04 SAST |
| Served files | `git diff --quiet 48872ef e7d627a` over the 162 in-force S12 paths exits 0. The S12 manifest and verifier stay in force. No new manifest. |
| Live (served identity only; not a broad test) | Pinned S12 verifier, its sha256 checked first, run unchanged in the browser pane: **`manifest_ok` true, 162/162, 0 bad, 12:40:14–12:41:06 SAST**. The first attempt was abandoned after its result never arrived; the run reported here is the second, with error capture added around it. |
| Rollback | `git revert -m 1 e7d627a` (tests and records only) |

## 2. GPT's recheck, filed unchanged
- `reviews/2026-12-09-animals-test-separation-rev1-recheck-gpt.md`: 6,847 B, sha256 `93430522cdc1d0b15a63381d5f9bbb0376f5e2cc87dafa27eb862c000c0f57a1`.
- `reviews/evidence/2026-12-09-animals-test-separation-rev1-recheck-gpt/ANIMALS-TEST-SEPARATION-REV1-RECHECK-EVIDENCE-2026-12-09.zip`: 149,025 B, sha256 `cf970e2b3c62cde2afcc874857bf1af8caabd411c77f0f109e7d7ff6f79f9557`; 34 members; the zip's integrity test passes.
- Both match the originals in `~/Documents/ChatGPT/Mother Earth/`.
- **Verdict:** PASS at `e74c0e4`; R1–R3 closed; one nonblocking wording correction, N1.
- **GPT's own checks:** 54/54 isolated native checks (Soil, the 20 maintenance gates, Sources), 30/30 packet checksums, and confirmation that sections 1–12, 14–19 and the serving/browser setup are byte-identical. That confirmation is what justifies reusing the 269 results.

## 3. N1: the wording-only follow-up (no assertion change)
- **What N1 corrects:** the retired Soil conditions' owner wording said the served manifest covers both soil.js and the Soil table. The in-force 162-path manifest covers soil.js; the table (`assets/soil/g4-soil-v1.0.1.json`) is not one of its paths.
- **The corrected wording, as GPT specified:** "Soil behavior and full-table/fixture validation: soil-ui. Soil data integrity: soil.js's pinned table fingerprint. The in-force served manifest covers soil.js; the Soil table is not one of its 162 paths."
- **Facts checked:** the table is absent from the manifest's paths, and soil.js contains the table's pinned fingerprint `c5c01ff5…30cf`.
- **Where the wording changed:**
  - **`phase1/animals-tab-ui.test.cjs`, two lines:**
    - the owner text of the `RETIRED_13` entry "13m current-tree conditions" (a descriptive string the suite prints; no check reads it);
    - one comment line in the 13m block.
    - `git diff` on that file shows exactly these 2 lines; `node --check` passes. No assertion, threshold, helper or control changed, and no test was rerun (none was asked for).
  - **The revision-1 record, its assertion map row, plan rev 1.20's entry, checklist rev 117's entry and the STATUS entry:** the same correction, marked "per GPT N1".
- **Printing quirk:** the corrected owner text ends with a full stop, and the suite's "Owner now: …." line adds its own, so that one line prints a double full stop. That is cosmetic, and is kept so N1's text stays exact.

## 4. Results: fresh and reused, kept separate
| Result | Where it was measured | Status |
|---|---|---|
| Section 13: **46 passed, 0 failed** (current 4, historical 42) | `8981589`, fresh in revision 1 (`section13-8981589.log`) | **fresh** |
| 15 active section-13 controls, each failing exactly its intended check | `8981589`, fresh in revision 1 | **fresh** |
| R1–R3 old-vs-new reproductions in throw-away clones | `8981589` against `0c5b3b2`, fresh in revision 1 | **fresh** (Claude's; GPT reviewed them and did not rerun) |
| 92 retired controls refused | `0c5b3b2` (unchanged by revision 1) | reused |
| **269** functional checks outside section 13 | the full run at `0c5b3b2` (`animals-tab-ui-full-0c5b3b2.log`, 315/0 then) | **reused**: sections 1–12, 14–19 and the setup are byte-identical (Claude's comparison, confirmed independently by GPT) |
| Full suite **315 passed, 0 failed** (current 273, historical 42) | — | **by composition** (269 reused + 46 fresh); not a newly executed full run |
| Integration follow-up (N1 wording) | — | **no test run**; wording-only change (§3) |

## 5. Mac sync (preserve-first) and final scope
- **Range:** the 65 paths changed from the last mirror sync (`48872ef`) to `135ec1a`.
- **Before writing:** 5 existed on the Mac (START-HERE, STATUS, the checklist, the plan and `phase1/animals-tab-ui.test.cjs`). Each matched an earlier committed version, so local edits are ruled out and **0 were preserved**. The other 60 were new.
- **What was written:**
  - the 5 overwrites, each guarded by the modification time read just before;
  - 58 new text files;
  - GPT's two evidence zips, copied on the Mac from their originals in `~/Documents/ChatGPT/Mother Earth/`.
- **Hash check:** `sha256sum -c` against `135ec1a`'s hashes gives **65/65 OK**. The list is at `_review/2026-12-09-animals-test-separation-preview-rev1/sync-135ec1a-SHA256SUMS`.
- **Final scope, `48872ef` → `135ec1a`:**
  - the 162 served paths are byte-identical;
  - the only non-record file is `phase1/animals-tab-ui.test.cjs`;
  - after the merge, that file changed by exactly the 2 N1 wording lines.
- **This follow-up commit:** its two record files (this record and STATUS) are synced the same way.

## 6. Carried, unchanged
- **Held:** C2 and the handover.
- **Still open:**
  - Chad's two privacy decisions;
  - the older Sources overflow at 320 px;
  - the activation local-mode limit;
  - untested surfaces: device, VoiceOver, bfcache, network, audio timing and transfer sizes.
- **Not freshly re-proven:** the previous non-13 functional mutation controls.
- **Optional tidy-up, not done:** the unused legacy helpers left in the suite.
- **Branches:** `signals-histgates`, `signals-sound-1c` and `animals-test-separation` are merged and will be deleted at the next close-out.
