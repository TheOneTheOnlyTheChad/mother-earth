# SIGNALS C7 radar release record: §1 Sentinel-1A radar beside the Landsat views

15 December 2026 · Claude · **PREPARED, NOT RELEASED.** Procedure and rollback are filled in; the approval, merge and live sections stay pending. Production needs Chad's own "Approve: …" line naming the exact candidate.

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
Pending.

## 4. Merge and deployment
Pending.

## 5. Live verification
Pending.
