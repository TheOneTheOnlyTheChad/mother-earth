# SIGNALS C7 radar release record: §1 Sentinel-1A radar beside the Landsat views

15 December 2026 · Claude · **RELEASED AND VERIFIED LIVE.** Merge `99db054c`, Pages #1440 success; the pinned verifier ran unchanged in foreground Chrome: **manifest_ok true, 199/199**, empty bad list. GPT's final RC review (PASS) filed unchanged. **GPT's post-merge review: PASS** (15 Dec; filed unchanged as `reviews/2026-12-15-signals-c7r-post-merge-review-gpt.md`, sha256 `fd40b85d…0ca8`, with its evidence zip `b81cc75c…a0ce`). *(Updated at the close-out; the line originally read: "GPT's post-merge check pending; cleanup and handover held until it passes.")* Close-out `reviews/2026-12-15-signals-closeout-c7r.md`.

## 1. Candidate and reviews
| | |
|---|---|
| Main before | `3b0b531dc7a39b425926ce5badec4750e2b173ce`; an ancestor of the candidate |
| Reviewed preview | head `b216891bf378b4debe873bc9d8b410ab0a33d03b`, served build `9bf13f25d6f7a8d8d0b201e6c71de410d4e83db1` (GPT preview review: radar preview and P1 accepted, narrow correction R1 before RC) |
| **Served candidate** | **`b6835f35f066fd9cd654dd9daea67bec7b38916a`**: the reviewed served bytes unchanged, plus GPT's review filed, the C4 screenshot restored to main's bytes, the radar manifest note and a builder comment (tools and records only) |
| RC branch | `signals-c7r-rc`; head given in the RC hand-back; records only after the candidate |
| RC record | `reviews/2026-12-15-signals-c7r-rc.md` |
| Manifest | `reviews/evidence/2026-12-15-signals-c7r-rc-manifest.json`, 199 paths, sha256 `8e3d8f2894a36be68a2b1be21834acf06406e84944c29a9d2ee2876c0d3873f7` (base: C6 manifest `8b74855d…fcb0`; added 7, changed 2, removed 0) |
| Pinned verifier | `reviews/evidence/2026-12-15-signals-c7r-rc-live-verify.js`, sha256 `bc821c1369a86ca2a4a43bc3a5ffda74cbd0e392f03e6fa1757e68e4e05b7175` |

**Chad's decisions and lines (verbatim in the assessment and records):** D0–D12 accepted; the acquisition go; A1 accepted at `cfe12e2`; ranges frozen and three caps replaced (assessment rev 2.3); preview go; RC preparation (RC record §0).

## 2. Release procedure (to run only on the Approve line)
1. Confirm that the remote RC head equals the approved head and that main is still `3b0b531d` (or an ancestor of the RC head).
2. Merge `signals-c7r-rc` at the approved head into main with `--no-ff`. Check that the merge tree equals the RC head tree and that every served path equals the candidate.
3. Push, then record the GitHub Pages run, its result and its time.
4. Fetch the live manifest first: require HTTP 200 and sha256 `8e3d8f28…73f7`.
5. Run the pinned verifier unchanged in a foreground browser tab on the live site: require **manifest_ok true and 199/199**.
6. Focused live checks:
   - §1 Landsat first open and the Sentinel-2C panel unchanged;
   - radar button disabled until Landsat is ready;
   - radar first use is 4 requests (251,988 B) with VV; no VH request until VH is chosen;
   - choosing VH is 2 requests (255,000 B), its own scale −45.07…−7.06 dB;
   - a place readout (e.g. Cape Town CBD: VV −6.75 dB, VH −8.65 dB);
   - release on leaving, then reopen: VV first, 3 requests;
   - Sources link to `#signals-em-s1` and the credits.
7. Complete §3–§5 below and file GPT's final RC review unchanged.
8. Update REGISTER's C7 radar entry from "release candidate" to "live since …". The C7 radar manifest and verifier then become the in-force pins, replacing C6's.
9. Cleanup (cloud-cache copies of the radar inputs, `_review` packets, merged branches) waits until release verification is complete.

## Rollback (if a live check fails)
- Do not edit on main. Record the failure with the verifier report.
- Revert the merge commit with `git revert -m 1 <merge>` on a branch, review the revert's served diff (must equal the inverse of §1's 7 added and 2 changed paths), and release it only on Chad's Approve line; then confirm the C6 manifest and verifier pass again (192/192).

## 3. Approval
Chad, 15 Dec 2026, verbatim: "Approve: release SIGNALS C7 radar served candidate `b6835f35f066fd9cd654dd9daea67bec7b38916a`, including REGISTER, by merging `signals-c7r-rc` at `b786c8db0f4c7fba7ac1b3636f53fdbaf5708219` with `--no-ff`, after confirming main remains `3b0b531d`. Read and file GPT’s final review unchanged. Deploy Pages, check both live pins, run the unchanged verifier in foreground Chrome requiring `manifest_ok: true` and 199/199, then complete the focused live checks. Return for GPT’s post-merge review before cleanup and handover. C1 stays protected; Unified Workspace stays paused."

GPT's final RC review, read before the merge and filed unchanged:
- `reviews/2026-12-15-signals-c7r-final-rc-review-gpt.md`, 6,687 B, sha256 `55fa645bb31ba77c045749bb0ad2139c7164545b6660888a65a1af02c1d6d37b`, **PASS**;
- evidence zip, 961,907 B, `c5f86c5fa7fb36cbbdb9029575842154fb3dcd83c13a1ac771d18abc749bd3bf`.

## 4. Merge and deployment
- **Heads rechecked at 15:28:08 UTC** with `git ls-remote`: main `3b0b531dc7a39b425926ce5badec4750e2b173ce` (expected), `signals-c7r-rc` `b786c8db0f4c7fba7ac1b3636f53fdbaf5708219` (approved), `signals-c7r-build` `b6835f35f066fd9cd654dd9daea67bec7b38916a` (candidate).
- **Merge `99db054c4dc866264ea7fe92756d146de25e4e49`** (`--no-ff`; parents `3b0b531d` and `b786c8db`).
  - Its tree equals the RC head tree.
  - Every served path equals the candidate; after the candidate only REGISTER and records differ.
  - Pushed at 15:28:20 UTC.
- **GitHub Pages:** run #1440 (id 49576282447), 15:28:21–15:29:46 UTC; build, report-build-status and deploy all succeeded.

## 5. Live verification (foreground Chrome, Claude in Chrome, the live site; tab visible)
- **Both live pins first** (15:30:34 UTC):
  - manifest HTTP 200, 32,862 B, sha256 equal to `8e3d8f28…73f7`;
  - verifier HTTP 200, 24,986 B, sha256 equal to `bc821c13…7175`.
- **Pinned verifier.** The fetched verifier was evaluated unchanged, after its hash matched, from 15:30:39 to 15:32:13 UTC: **manifest_ok true, 199/199, bad list empty**, candidate `b6835f35`.
  - One run only. The tool call that started it timed out at 45 s on the tool side while the verifier kept running in the page; its report was read from the page when it completed.
  - Evidence: `reviews/evidence/2026-12-15-signals-c7r-release/live-verifier-summary.json`.
- **Focused live checks** (fresh page `signals.html?live-check=c7r#em`):

| Check | Result |
|---|---|
| Before Landsat | radar button disabled; "Open the Landsat comparison first…"; no radar request |
| §1 Landsat first open | unchanged: `signals-landsat.js` plus the same four data files |
| After Landsat ready | radar and Sentinel-2C buttons enabled; still no radar request |
| Radar first use | **4 requests**: module, `places.json`, `vv-60m.webp`, `reasons-vv-60m.png`. Payload 251,988 B (module 14,809 decoded, 6,540 B encoded over the wire); VV, scale −23.72…+1.98 dB; no VH request |
| Choosing VH | **2 requests** (`vh-60m.webp` 253,062 B, `reasons-vh-60m.png` 1,938 B); scale −45.07…−7.06 dB; buttons' pressed state follows |
| Back and forth between cached views | 0 requests |
| Readouts | Cape Town CBD cell [293, 191]: VV −6.75 dB, VH −8.65 dB. False Bay centre [700, 555]: VV −20.06 dB, VH −36.62 dB, VH zero-valued share 27 % |
| Wording | all eleven checked phrases present: time, how radar sees, A1 qualification, offset, credit, DEM credit, separate scales |
| Sentinel-2C panel | opens as before: 4 requests on natural |
| Release and reopen | after `pagehide`: radar idle and hidden, "Released…". Reopen: **3 requests** (`places.json`, VV, VV reasons; module not refetched), 237,179 B payload, VV first, two live panel canvases |
| Sources | `sources.html#signals-em-s1` present with the credit, citation, DEM credit, liability and no-endorsement lines |
| Console | no errors matching the radar module |

Screenshot: `reviews/evidence/2026-12-15-signals-c7r-release/live-radar-vh-cbd-chrome.jpg`.

**In force from now:** the C7 radar manifest `8e3d8f28…73f7` and verifier `bc821c13…7175` replace C6's.

**Not covered:** phones, Safari, VoiceOver and slow networks; the `pagehide` release was synthetic, not a real back-forward cache.
