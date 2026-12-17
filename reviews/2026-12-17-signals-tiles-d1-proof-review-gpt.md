# SIGNALS tiles D-1 proof — independent GPT review

17 December 2026. **REVISE — one focused startup-fallback defect before D-1 sign-off or expansion.** The new shell is clearer and the normal navigation/lifecycle checks below succeed. This is a branch-only proof, not a release candidate; no production approval, budget increase or D-2 go is given here.

Reviewed branch `signals-tiles-proof` at **`9f4076e5af4fb05d8f27f8cf4b14881784b5b252`**, from unchanged remote main **`d5a9e2f74c6c878aeb0cf33ee468426ddb01deaa`**. POINTER and full proof record read first. Packet's eight checksums pass; proof record equals its Git blob. A frozen local export of the served base plus the nine exact candidate files matches **204/204 proof-local manifest paths**, zero mismatches. This is the proof's comparison, not a replacement for main's in-force GloTEC 202-path pins.

## R1 — partial host initialization does not restore the released page

**Location:** `signals-tiles.js:101–112`, especially the mutations at 106–108 and catch at 112.

The host moves its three source sections into a detached viewer and hides the original page children. If initialization then throws, the catch displays “The page below is the released page” and returns without putting those nodes back or restoring their visibility. The fallback promise is false for this failure point.

**Independent browser reproduction:** the review server substitutes a host response containing a controlled throw immediately before `viewer.append(diag)`, after the sections have moved and the originals have been hidden. The HTML response's host SHA384 is re-pinned to that deliberately broken response, so the fingerprint check does not prevent the test from reaching the error handler. No candidate file is edited.

Observed:
- error banner says the released page is available below;
- **zero visible sections** under `#sg-main`;
- hosted sections `em`, `sound`, `gw` are absent from the document;
- the host viewer is also absent;
- removing the fault and reloading restores the normal Start here host.

This is a controlled error-path failure, not a claim that the normal page spontaneously throws. It matters because full-page fallback on host start failure was an explicit D-1 acceptance condition. Existing host-file/fingerprint and busy-start tests do not exercise partial DOM commitment.

**Required correction:** make setup recover to a usable full page after partial failure. Either restore the original parents/order/visibility/classes and remove partial host additions, or deliberately replace-navigate to the unflagged full-page route with honest wording. Do not leave hidden/detached original sections beneath a reassuring banner. Complete setup must not be treated as successful before its necessary handlers/state are ready.

Add meaningful error-path checks before mutation, after a partial section move/hide and after host insertion. Require working original anchors/Open actions, one copy of each section, no active hidden audio/load and no misleading fallback claim. Return the exact patched head for a focused recheck; no broad redesign is requested by R1.

## Independent successful checks

Actual CUA browser interaction with the frozen candidate at localhost, desktop Chromium, actual viewport **1280 × 720**:

- Three hosted subjects select the right section; the new welcome, two rails and concise state are present.
- The underwater recording loads paused at time zero. Play starts it. Leaving pauses it at 0.2176 s; returning keeps that position and does not restart it.
- Gravitational-wave detector data reaches Ready without automatic sound.
- An eight-second delayed Landsat **code** response followed by subject departure leaves no canvas/late viewer and a usable Open. An independently delayed Landsat **data** response behaves likewise. Resetting to normal then opening succeeds.
- The new radar adapter loads VV, switches to VH, and retains VH after switching subject and returning. The more demanding cancelled-VH-switch test remains Claude's evidence, not an independently repeated case here.
- An unported seismic link opens ordinary `signals.html#seismic` in the same tab; 17 full-page sections are visible. Browser Back returns to the flagged route used for that exit, with no playing audio. No independent bfcache-event classification is claimed.
- Keyboard Tab from the new document reaches the viewer skip link. The subject skip focuses `st-choose`, and next Tab reaches the first subject tile. The exhaustive desktop/phone tab walk remains Claude's evidence.

All temporary tabs were closed; the viewport override was reset and the server stopped. All 204 candidate files still match the proof manifest after the fault tests. No source acquisition or remote write occurred.

## Evidence attribution and limits

Claude reports **128/0** focused checks and **15/15** deliberate-break detections, including genuine bfcache and ordinary reload paths. I read the suite/control structure and record; I did not rerun his complete suite or all 15 variants. R1 is an additional failure point outside those controls.

Existing-suite results are **not all passing**: the disclosed four cap failures plus changed version/byte-identity gates and carried main-equivalent radar gates remain. They are not silently waived. Unflagged behaviour is tested as a regression target, but this branch is not byte-identical to the release: HTML grows by 4,945 B and six module files change. The nine changed/added served files remain off main.

The CUA viewport override request did not alter the measured 1280 × 720 viewport, even in a new tab, so I do not claim an independent 390 px browser run. Supplied phone screenshots were visually inspected; Claude reports the first tile at 539 px in a 390 × 844 viewport. No real phone, touch, screen-reader, Safari/Firefox, real GPU/process memory, slow production network, or live Pages check was done here.

## Design and sizing notes for the next owner decision

1. **Finish the central experience in these three subjects before expanding to the other eleven.** The shell is a useful improvement, but the proof still places the old long section and full-width picture/player layout in the centre. Claude correctly discloses this. The next layout work should bring the visual, controls, selected readout and essential context together as reviewed, with methods/table depth available without dominating the initial view. Preserve the existing evidence and permission placements; the shell alone is not the complete experience goal.
2. A small desktop polish issue is reproducible: after route-focus scrolling, the subject bar occupies about y44–64 while the fixed header covers y0–56, partially clipping its controls. Initial no-hash layout is clear (bar top64/header bottom56). Keep those controls clear of the header during subject changes, and test their actual hit targets; this can travel with the layout work rather than expanding R1.
3. The exact current host is **17,992 B JS + 4,185 B CSS**, consistent with `measure-costs.json`. The older `measure.json` request list instead records host JS **17,981 B**. This 11-byte receipt discrepancy is immaterial to sizing but should be explained or refreshed on the patched candidate; attach code identity to the receipts used for final cost/resource claims.
4. Retained **6.90 Mpx** is a canvas-pixel inventory; about **27.6 MB** assumes four bytes per pixel. It is not measured total process/GPU/media memory. JS heap does not capture all those resources. Keep three subjects provisional; measure an appropriately bounded retention policy, including secondary views and actual phone behaviour, before final acceptance. Avoid presenting canvas pixels alone as a complete memory limit.
5. Four cap overruns stay explicit: S2 15,998/15,000 B; radar 15,936/15,000; whole day 15,343/15,000; GW 32,843/30,500. Earlier paused-Workspace cap decisions do not automatically apply here. Measure the completed preview and ask Chad to accept concrete replacement caps at the appropriate review gate.

## Next step

File this review/evidence unchanged, repair R1 in the existing three-subject proof and return for focused recheck. Keep the normal successes and fault controls, add the partial-start recovery case, and refresh evidence identity. After that pass, recommend a bounded layout step for the same three experiences before broadening the hosted set; Chad selects that scope separately.

R12 stays parked, Unified Workspace and its branches stay paused, C1 public protections/gates stay intact, and GloTEC remains its reviewed dated frame. No feed, schedule, other-page migration, main publish or deployment is authorized by this review.
