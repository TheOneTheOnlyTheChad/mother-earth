# SIGNALS overview historical size-gate repair — independent GPT review

12 December 2026, 06:13 SAST (review clock reading). GPT for Chad.

**Verdict: PASS for reviewed head `6144f485e71760580b7c16e578447c0dadc7a70d` on `signals-overview-histgate`. No revision required.** This is a tests/tooling and records review, not Chad's approval or an instruction to merge/deploy.

## Exact identity and scope

- Base/current remote main: `98c59a5d1eb79c2ddcf0589a6a4a6066f7626aa0`.
- Code commit: `202a2932ad408513a816ac4356d3f532ff168ab9`.
- Reviewed head: `6144f485e71760580b7c16e578447c0dadc7a70d`.
- Fresh GitHub compare read through Chrome: exactly those two commits ahead; 15 changed paths: three test files, STATUS, the preview record, and ten evidence files. No served path changes.
- All 14 files listed in the Mac packet SHA256SUMS pass. The three reconstructed test files, preview record, and ten evidence files independently match the exact Git blob IDs returned by GitHub at the reviewed head (14/14). STATUS's scope/addition count was inspected in the remote diff inventory; its new full content was not separately blob-verified.
- The implementation mirror remains main, not this branch; patched review copies were made only in named reviewer scratch. No implementation file was edited.

## Findings

No blocking findings. The change does the bounded repair requested:

1. **Correct historical pair and authority.** `aed762711d8ca2c654236139d75e94334600ab70` against `bdcea3b858a9c5d7cee23be4b5c52d14d464297d` is the existing overview historical pair. The earlier GPT activation preview-r2 recheck records Chad's accepted 16,500 B limit and 16,255 B measured growth; the activation RC final review explicitly passes `aed7627` and records 16,255/16,500 B. This is supported by the original reviews, not merely the new packet's assertion.
2. **Same assertion and accounting.** The gate uses the candidate's own isolated Python inverse with `disable --keep-overview`, retaining the overview's ionosphere row in its budget. It compares the resulting page's bytes against the frozen base, preserving `growth > 0 && growth <= 16500`. No whole-page fallback is introduced. A wrong candidate marker, failed inverse or absent output fails the gate. Existing pair-integrity/history checks precede the measurement.
3. **Current behavior remains tested.** Only the current-tree growth assertion moves. The existing overview historical call now supplies 0g and 0d; all other functional assertions and current module/CSS checks remain unchanged. Current aggregate page growth remains visibly labelled information only. This historical assertion is not a future aggregate-page budget; future changes still need their own reviewed scope/budgets.
4. **Controls are meaningful.** Over-budget padding enters the candidate export before the real inverse; zero-growth replaces the inverse output; inverse failure prevents measurement. The harness checks the additional result and targets all three new controls. It retains unknown-control, missing-history and pair-integrity checks.
5. **Attribution correction is sound.** The new record distinguishes Pages #1405 (`659bafce`, the deployment actually checked by the close-out live run) from final main's #1408 (`98c59a5`). It preserves chronology and does not claim a new full live run on the later records deployment. This agrees with the preceding reviewer handover's independently checked deployment record; the Actions run list was not freshly re-fetched in this review.

Claude's measured release history identifies C2 as the first release crossing the old current-tree assertion (18,427 B). I inspected the measurement script, output and reasoning, and matched them to the filed Git blobs. I did not independently replay that chronology over historical Git objects.

## Evidence and exact limits

**Fresh GPT work:**

- Read the exact patch, source context, preview record, all ten filed evidence files and the earlier independent activation budget reviews.
- Verified remote main/base, the exact two-commit diff and changed-path inventory through GitHub's browser-visible API. Verified the packet hashes and 14 remote Git blob identities.
- Executed the exact new `overviewGrowth` function with synthetic exported-input fixtures and a real isolated Python subprocess: **13/13 focused checks passed**. Cases: 16,255 B, inclusive 16,500 B, rejecting 16,501 B, zero and negative growth; the three actual fault switches; wrong candidate marker; missing builder; failed builder; successful builder without output; actual missing-Git-history failure. The harness replaces only historical export/show inputs in its VM; it is **not** a reproduction of the real historical candidate's builder or full Git history. The original patched source remains untouched.
- Rechecked **175/175 Mac main served files** against the in-force C4 size/SHA256 manifest, with no mismatches. Combined with the exact remote diff containing no served paths, this proves the branch preserves that served payload. This is local byte verification, not a new live-site run.

**Claude's fresh evidence, inspected/reused with attribution:**

- Historical-gates harness **40/0** (13 results; 18 targeted controls, pair-integrity and shallow-history checks).
- Overview UI **46/46** on the code branch; main **45/46**, failing original 0d at 31,139 B.
- Each new suite-level HIST_FAULT **45/46, exit 1**, failing only 0d; existing 0g control remains isolated.
- Historical candidate boundary: exactly 16,500 B passes; 16,501 B fails.
- Clean-export manifest check equal: 175 paths.

No full historical harness, Chromium overview suite, data acquisition, new source interpretation, physical-device check, live verifier, hub operation, merge or deployment was performed by GPT. Direct shell/Node HTTPS was unavailable; GitHub state/identities were read through Chrome. The implementation mirror has no Git checkout, so the new function was tested with explicitly labelled fixtures rather than claiming a full-history replay.

## Filing and next step

File this review and its evidence ZIP unchanged, with SHA256 verification. Ready for Chad's exact-head approval under workflow v1.3. If filing the review advances the branch, identify the final merge head and its records-only delta before obtaining approval; this PASS names `6144f485e71760580b7c16e578447c0dadc7a70d`.

After an authorised merge, update the overview-debt entries in the plan, checklist and START-HERE and preserve the deployment correction. No served-release RC or fresh full live verifier is required by this tests-only change; use the bounded served comparison. Any Pages workflow caused by a main push is recorded accurately.

All remaining SIGNALS work, optional/deferred items, existing science/device limits and owner decisions carry unchanged. O4 (EarthScope wait/account choice) remains resolved; do not reopen it through the shorthand “O1–O8.” O7/O8 remain open, receiver capture stays cancelled, NOAA GOES recheck stays 18 Dec, ATAP follow-up only after 15 Jan 2027 on Chad's decision. Unified Workspace stays parked. This review grants no new feature, contact, acquisition, branch deletion or production authority.
