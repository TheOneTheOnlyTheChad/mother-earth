# SIGNALS tiles D-1 R1 — focused GPT recheck

17 December 2026. **PASS: the blocking R1 fallback-restoration defect is resolved.** One non-blocking queued-callback cleanup note (N1 below) remains for the next branch work. This accepts the bounded D-1 recovery fix, not a production release or expansion to the remaining subjects.

## Identity and scope

- Exact reviewed head: `signals-tiles-proof` **`34fa62a7449945522c891278d5a273d81a05beee`**.
- Code commit: **`f2f1bc7ec1e99472d8fc780bf517082b2227680d`**; subsequent changes are records/evidence only.
- Remote main remains **`d5a9e2f74c6c878aeb0cf33ee468426ddb01deaa`**. No publish or deployment occurred in this review.
- Packet's three checksums pass. The two supplied served files match their Git blobs. Since the reviewed `9f4076e5` proof, only `signals-tiles.js` and `signals.html` change among the proof's served paths. The six viewer modules and host stylesheet are unchanged.
- HTML changes are the host fingerprint plus version-query bumps on the proof tags; the module fingerprints remain unchanged. The filed previous GPT review/evidence in the packet match the original bytes.
- Both refreshed measurement receipts name code commit `f2f1bc7e` and carry hashes matching the current host JS/CSS/HTML. Host cost is **19,062 B JS + 4,185 B CSS = 23,247 B**. The earlier 11-byte receipt discrepancy is explained and superseded.

## Independent recovery checks

Read POINTER first, proof record rev 2 §8, the setup/undo/listener changes, HTML diff and refreshed receipts. Used the same frozen served base as the prior proof with the two exact patched files. A review-only local server injects exceptions and re-pins the host response in the HTML so integrity checks do not mask startup recovery. Candidate files are never edited.

Actual CUA desktop Chromium checks at five injection stages:

| Failure point | Visible sections | Hosted sections present once each | Preview nodes remaining | Playing audio |
|---|---:|---|---:|---:|
| Before mutation | 17 | yes | 0 | 0 |
| After the first section move | 17 | yes | 0 | 0 |
| After original sections hidden — original R1 reproduction | 17 | yes | 0 | 0 |
| After host insertion | 17 | yes | 0 | 0 |
| After the first route | 17 | yes | 0 | 0 |

All restored section-id sequences are the normal full-page order; no section retains the host marker/hidden state. The banner truthfully says this is the released page. After both the original failure point and the late-route fault, the released Landsat Open works. Catalogue navigation and browser Back after late rollback leave all sections visible and do not reactivate hiding. Resetting the server to normal and reloading restores the 14-tile host; the original hash selects its subject and switching to sound reaches the Not loaded state.

This directly resolves the observed failure of zero visible sections/detached hosted subjects. The rollback implementation restores original nodes and state, removes preview UI and gates future host handlers with `live`.

## N1 — a queued status callback needs a late liveness check

**Non-blocking for this focused recovery PASS; include in the next branch work before a later preview/RC is signed off.**

When a controlled exception occurs immediately after the first `route(...)`, a status `requestAnimationFrame` has already been queued. `undo()` removes `#st-state`, but the queued callback does not recheck `live`. It logs one error:

`TypeError: Cannot read properties of null (reading 'textContent')`, at `signals-tiles.js:153:182` in the injected response.

The full page remains restored and usable; this does not reproduce R1's disappearance. Cancel the queued frame during rollback, or recheck liveness inside the callback before touching removed host nodes. Add a late-route assertion that rollback leaves no pending host update/page error. No new lifecycle feature or broad redesign is requested.

## Evidence attribution and limits

Claude reports **176/0** focused checks, six injected stages with eight assertions each, and **17/17** deliberate-break detections. The extra tests and existing-regression results are his evidence; I did not rerun that entire set. I independently exercised five startup stages and the restoration/actions above. The prior normal lifecycle findings remain reused because the viewer-module files are unchanged; this is not a new complete lifecycle, phone, screen-reader, bfcache, memory or performance certification.

The two temporary tabs are closed and the review server is stopped. No viewport override, production operation, source acquisition or provider contact occurred. The header/subject-bar overlap, broader retained-resource measurement and four module-size cap overruns remain explicitly carried. This PASS approves no revised cap. Main's in-force GloTEC 202-path pins remain unchanged.

## Recommended next owner decision

Chad can now select **central-viewer layout work for the same three hosted subjects**. Bring satellite imagery, controls and selected-place readout together; arrange the sound/GW visuals and labelled players coherently; compact repeated introductory material while preserving interpretation-critical context and evidence access. Include the header overlap and N1 cleanup, retain cancellation/audio/fallback guards, and return an exact branch preview for review before expanding to the remaining eleven subjects.

No automatic D-2 expansion, other-page migration, main publish or deployment follows from this recheck. R12 stays parked, Unified Workspace and its branches stay paused, C1 public protections/gates remain intact, and GloTEC remains its reviewed dated frame. A production release still requires Chad's own exact-candidate Approve line.
