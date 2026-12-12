# SIGNALS overview historical size-gate repair (overview 0d): preview for GPT's review

12 Dec 2026 · Claude. Tests and records only. Branch `signals-overview-histgate` from main `98c59a5d1eb79c2ddcf0589a6a4a6066f7626aa0`. The head is given in the reply and in the next STATUS entry, because a file cannot hold its own commit sha. The code commit is `202a2932ad408513a816ac4356d3f532ff168ab9`. Workflow `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3. Times are SAST.

## 1. Chad's go (12 Dec, verbatim scope)
> Go ahead with the bounded overview historical size-gate repair under workflow v1.3. Establish and document the correct independently reviewed overview before/after pair. Preserve the original 16,500 B limit and move only the historical growth assertion into the existing historical-gate mechanism. Keep functional checks against current files. Prove the repair with focused checks and meaningful fault controls. Show that all 175 served paths remain unchanged. Return the exact branch/head, diff and evidence for GPT review before merging. Also correct the deployment attribution in the next appropriate record: final main 98c59a5d1eb79c2ddcf0589a6a4a6066f7626aa0 deployed in Pages #1408; #1405 belongs to earlier records main 659bafce. Carry all remaining SIGNALS work, limits and owner decisions. This go covers the tooling repair only; no new feature, acquisition, contact, served change or deployment.

## 2. The fault
`signals-overview-ui` 0d checked that the overview's own `signals.html` growth over its frozen base `bdcea3b` is above 0 and at most 16,500 B. "Own" means the ionosphere is first removed by `build_iono.py disable --keep-overview`, so the overview's §9 row stays counted. The check measured the **current tree**, so it also counted the `signals.html` markup of every later release. It failed by construction once a later release added markup. On main it is 45/46 with 0d at 31,139 B (`overview-ui-main-before.log`).

## 3. The reviewed pair (established, not assumed)
**Candidate `aed762711d8ca2c654236139d75e94334600ab70`** (the §9 ionosphere activation's approved RC head, merged as `dd93a33`) against **base `bdcea3b858a9c5d7cee23be4b5c52d14d464297d`** (the overview's frozen integration base). This is the same pair that overview 0g has used since 9 Dec, and its integrity is already checked in `PAIRS.overview`.

Evidence that this is the pair 0d was reviewed for, at this limit:
- **The 16,500 B limit was set at this candidate.** Chad raised the cap from 16,000 B to 16,500 B on 8 Dec when the ionosphere row was added (suite comment at `CAPS`). The activation preview r2 recorded 16,255 B against the 16,000 B cap as a decision.
- **GPT reviewed the value independently.** `reviews/2026-12-08-signals-iono-activation-preview-r2-recheck-gpt.md` gives the overview HTML growth against `bdcea3b`, ionosphere excluded, as 16,255 B against a 16,500 B cap, with 245 B headroom. `reviews/2026-12-08-signals-iono-activation-rc-final-review-gpt.md` gives "overview HTML growth 16,255/16,500 B".
- **`aed7627` is the last candidate the overview gates enumerate.** No later reviewed release changed the overview's own content (0i: 41 released rows plus the one §9 row).
- **The suite's 0d code is unchanged since `aed7627`.** `git diff aed7627 98c59a5 -- phase1/signals-overview-ui.test.cjs` touches only the 0g move of 9 Dec.

**Measured history.** These are this thread's measurements, the suite's method applied to each commit (`measured-0d-history.txt`, script `measure-0d-history.sh`):

| Commit | What | 0d growth (B) |
|---|---|---|
| `2953308` | overview RC (cap then 16,000) | 15,902 |
| `aed7627` / `dd93a33` | ionosphere activation (cap 16,500) | **16,255** |
| `e8622a2` | S12 | 16,255 |
| `05ef230` / `5d5d293` | **C2: first crossing** | 18,427 |
| `8a86c9d` / `ca35c40` | C3 | 22,889 |
| `bba73d2` / `0154dae` | C8 | 27,486 |
| `2e8f625` / `9428727` | C13 | 29,268 |
| `b6af505` / `fbafe04` / `98c59a5` | C4, current main | 31,139 |

This settles the open question in the C4 handover §8 ("which release first crossed the cap is not established"): **C2 was first**. None of these later releases changed the overview. Each added its own markup, which had its own reviewed budget.

## 4. The change (3 files, tests only)
- **`phase1/signals/historical-gates.cjs`**
  - The `overview` gate now returns 0g and **0d (historical)**.
  - 0d exports `aed7627`, removes the ionosphere with **`aed7627`'s own** `build_iono.py disable --keep-overview`, and measures against `bdcea3b`'s `signals.html`. It asserts **growth > 0 and ≤ 16,500 B**, the same as the suite at `aed7627`. Nothing was relaxed.
  - There is no fallback. If the inverse fails, or the candidate has no `signals-iono.js`, the gate fails instead of measuring the whole page.
  - Three new fault controls, each on the historical input only (no ref, branch or working-tree change):
    - `overview-0d-over`: padding is placed inside the overview table of the candidate's export, so that after the real inverse the growth is exactly 16,501 B.
    - `overview-0d-nogrowth`: the inverse's output is replaced by the base page, so the growth is 0.
    - `overview-0d-inverse`: the candidate's `build_iono.py` is broken, so the inverse cannot run.
  - The header documents the pair and the reason.
- **`phase1/signals-overview-ui.test.cjs`**
  - The current-tree 0d assertion is removed. 0d now comes through the existing `run('overview')` call.
  - All functional and current checks still examine HEAD, unchanged: 0a, 0b, 0c (module ≤ 13,500 B), 0e (css unchanged), 0f, 0h, 0i, and sections 1–4.
  - The aggregate HEAD growth is still printed on the `measured:` line, labelled "information only", with no gate.
- **`phase1/signals/historical-gates.test.cjs`**
  - The expected result count goes from 12 to 13, with `overview:0d` added.
  - The three new controls are given their targets. The test still checks that every fault defined in the module has a target here.

The full diff is `git diff 98c59a5..signals-overview-histgate -- phase1/`. The record and evidence files are the only other changes.

## 5. Results (Claude's fresh runs, this thread; logs in `reviews/evidence/2026-12-12-signals-overview-histgate/`)
| Check | Result | Log |
|---|---|---|
| `historical-gates.test.cjs` | **40 passed, 0 failed** (was 36/0). Breakdown: 13 results pass; 18 fault controls each fail exactly their own gate; an unknown control exits 2; 2 pair-integrity controls; shallow clone: all 9 gates fail, naming the missing commit. | `historical-gates.log` |
| `signals-overview-ui` on the branch | **46/46** (main: 45/46, 0d at 31,139 B) | `overview-ui.log`, `overview-ui-main-before.log` |
| Suite with each new `HIST_FAULT` | each **45/46, exit 1**, failing only "0d (historical)" (16,501; 0; inverse failed) | `overview-ui-HIST_FAULT-*.log` |
| Boundary (one-off, not a permanent control) | padding to exactly 16,500 B passes; 16,501 B fails | `boundary.txt` |
| Effect on other gates | `overview-0g-payload` still fails only 0g, with 0d passing at 16,255 B. Only the overview suite calls `run('overview')`, so no other suite's results can change. | `historical-gates.log` |
| Served paths | clean `git archive` of the branch: `release_manifest.mjs … --check` gives **"equal: 175 paths; added 2, changed 3, removed 0"**. An independent byte and sha256 check of all 175 manifest paths finds **0 mismatches**. `git diff --name-only 98c59a5..` lists only `phase1/` tests and records. | `served-175-check.txt` |

No broad runs. Selected per WORKING-RULES §5: only the overview suite and the historical-gate harness touch the changed code.

## 6. Deployment-attribution correction (the C4 close-out records)
The C4 close-out record (`reviews/2026-12-12-signals-closeout-c4.md` §1 and its live-run table) and the C4 handover §3 name **Pages #1405** as the deployment. That was true when the close-out live run was made (12 Dec 04:55:50–04:56:44 SAST). #1405 deployed **`659bafce`**, the earlier records main. The close-out's own records commits were deployed afterwards. From GitHub's run list, read 12 Dec in this thread:

| Run | Commit | Result | Started → done (SAST, 12 Dec unless stated) |
|---|---|---|---|
| #1405 | `659bafce` (earlier records main) | success | 11 Dec 20:35:05 → 20:36:33 |
| #1406 | `d7a8529c` | success | 05:03:42 → 05:04:37 |
| #1407 | `5015b354` | cancelled (superseded) | 05:05:05 → 05:05:57 |
| #1408 | **`98c59a5d1eb79c2ddcf0589a6a4a6066f7626aa0` (final main)** | success | 05:05:52 → 05:07:03 |

The final close-out main `98c59a5` was deployed by **Pages #1408**. The close-out live run (175/175) checked the #1405 deployment. Those later commits changed records only, and the 175 served paths at `98c59a5` equal the C4 manifest (checked again in this thread, §5). Earlier records are left as written (no history rewrite). This record and the STATUS entry carry the correction.

## 7. Carried, unchanged
- **Still to do:** remaining SIGNALS work C1, C5–C7, C9–C12 and C14–C16 (each on Chad's go); C3b optional.
- **C4 carried items:** the principal-checkbox reset; the `11fcc552` message slip; 304 B module headroom; untested devices; the SCOOP page-scoped statement.
- **Owner decisions:** O1–O8 (O7 GitHub cached C8 commits; O8 the two C13 branches); ATAP after 15 Jan 2027.
- **Rechecks:** NOAA GOES recheck 18 Dec.
- **Limits:** all other limits in START-HERE §6.
- **Untouched:** served files, hub 0.6.25, branches.

## 8. Next
GPT reviews this branch (path: this file and the evidence folder). Nothing merges without Chad's own Approve line naming the head. On merge, the plan, checklist and START-HERE §6.3 entry for overview 0d are marked resolved.
