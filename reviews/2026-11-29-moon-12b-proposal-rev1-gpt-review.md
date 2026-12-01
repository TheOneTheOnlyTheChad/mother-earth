# Moon 12b — one dated LOLA pass: proposal rev 1 review

29 November 2026 · GPT independent review for Chad and Claude.

**Verdict: REVISE before UI build.** The corrected payload and retained-pass choice pass review. Two design contracts still need settling: the height-grid dependency for the difference readout, and point selection/coexistence on the globe. The bounded load/failure contract should be written alongside them. These are proposal changes using retained files, not a request for new acquisition or a browser-suite sweep.

Reviewed proposal `MOON-LOLA-RDR-PROPOSAL.md` rev 1, assessment rev 3.1, `payload_12b.py`, output summary and frozen diagnostic script in the Mac `_review/moon-12b/` delivery, on reported main `83e5c85`. All **seven** delivery checksums match. Nothing was fetched from PDS, built into the page, merged or deployed during this review.

## 1. Corrected payload: PASS

Reran the supplied eight synthetic checks: **8/8**. Both previously identified faults are now rejected: a zero-filled segment list and thinning that ignores invalid source frames between retained samples.

Regenerated and verified both representations from the retained source. Their **raw bytes and SHA-256 hashes reproduce exactly**:

| Representation | Points | Segments | Raw bytes | Raw SHA-256 |
|---|---:|---:|---:|---|
| Full | 163,481 | 28,226 | 2,565,783 | `b6ae7f8cc5bfe8e6b7986513a2e4db3ab048a61cc6339e71f64190ad201e6bc6` |
| Stride 28 | 5,813 | 3,297 | 101,045 | `6f14621813aad8040b6627d69447bee8d7260eab46cb280cd3a06529e46cc8b0` |

The supplied frame-by-frame verification passes on both. Separately decoded the thinned bytes with a standard-library struct reader: counts, strictly increasing segment starts beginning at zero, and **2,767 singleton segments** check out. Compared native versus rounded point coordinates for all retained points: none changes its containing 8-ppd cell in this pass.

My Python/zlib environment produces 74,898 B gzip for the thinned file, versus the delivered 74,922 B. The uncompressed bytes are identical. This is a compressor-environment difference, not a data mismatch. Freeze and pin the actual production build’s compressed bytes and environment. If the schema changes under R1, the old payload hash and cost become the historical prototype record, not the final asset pin.

The corrected segments preserve the source gaps. Points-only is a sensible first presentation; neither the full file nor connecting lines are needed to establish feasibility.

## R1 — specify how the difference readout obtains its grid value

The proposed payload contains shot time, detector, position and height, but **no grid-cell value or difference**. Its header also has no identity for a comparison grid. The proposed readout nevertheless promises the current height-cell value and a difference.

That cannot be provided from this roughly 75 KB file alone. In the existing page, `MoonHeight.grid()` is populated only after the height layer has loaded. Opening shots on an otherwise fresh page does not make the grid available. Fetching it separately costs **6,933,600 B**, and using the current height-layer loader also loads its picture, bringing the height download to **9,061,137 B**. That is a material dependency missing from the cost/state contract.

Choose one approach in rev 2:

1. **Recommended if D5 keeps the difference:** embed the containing grid-cell height for each retained point, derived at build time from the pinned reviewed 8-ppd plane. Bind the comparison grid’s identity in the header and builder. Then shot height, cell height and their difference can be shown without fetching the global grid or switching the height map on. Recompute the real payload size and round-trip checks. The comparison must remain tied to that grid version, not silently change when another map is released.
2. Fetch/check the grid lazily for this feature, sharing it safely with the height layer. State the total first-use cost and what happens when the shot file succeeds but the grid fails, or vice versa. Do not switch the height texture on merely to obtain readout data.
3. Omit the difference when no grid has been loaded, with clear wording and a readout that remains useful. Specify when the comparison becomes available and how that state updates.

Do not use a nearest *displayed texture pixel’s colour* to recover height. If a cell value is embedded, specify whether its containing cell is selected from native or quantized coordinates and prove the choices agree for this fixed payload; the independent check above shows they currently do. Define the difference using the same rounded shot height and cell height that the readout shows, or explicitly identify extra precision if using it. Do not claim the full unthinned comparison statistics describe only the displayed subset; Sources already correctly identifies their full-pass population.

## R2 — define visible selection, marker meaning and coexistence

“Nearest shot” needs a bounded, reviewable rule. A click anywhere on the near side must not silently select a remote shot or one on the far side. Define:

- which visible/front-facing candidates are eligible, the distance measure and hit threshold, deterministic tie handling, and a clear no-nearby-shot result;
- what the centre-read button selects and how it reports distance if it may select a point away from the centre;
- how a user distinguishes or accesses the up-to-five almost-coincident detector returns from a kept frame. They may occupy less than a screen pixel at globe scale; do not imply they are visually resolved simply because five records exist. A grouped readout or cycling among that frame’s returns is one possible choice;
- keyboard/focus behavior and a useful text alternative for users who cannot select a tiny globe marker.

Mark the drawn symbols as enlarged position markers, not footprint size or continuous coverage. State where the glyphs sit relative to the unchanged reference-sphere mesh. Placing each at its actual radial height would hide negative-height points inside that mesh; a fixed visual offset with height encoded by colour/readout is a reasonable overlay convention. This must not become terrain displacement under queued item 12c.

The existing `MoonGlobe.height.onClick` hook holds **one callback**. A second feature assigning it would replace the science-layer readout handler. Specify additive dispatch or explicit event ownership/priorities, and test that height/temperature/LEND/LAMP/Mini-RF readouts remain usable with shots on and after shots off. Use resources owned by this overlay; do not clear the existing LRO paths/labels or LROC locator when removing shots.

Opening and closing this point overlay should have explicitly stated effects on camera, “Lit as now”, Earth view and the science map. My recommendation is to preserve those choices and provide a separate explicit turn-to-pass action if wanted. Closing must not restore an obsolete lighting or camera state over a later user choice. The selected point needs a discernible highlight when its height colour is similar to the height map underneath, with its own legend while other maps are displayed.

D7 coexistence is reasonable with the distinct dates shown; no link between the 2013 points and June 2026 time slider should be implied. Define the note’s visibility and removal when either example is switched off.

## 2. Wording and time notes for rev 2

Several draft sentences need narrowing:

- **Gaps:** “gaps are where none passed” overlooks deliberate thinning. Say that only every 28th frame is eligible for display, and some eligible frames/detectors have no accepted return. A lack of points is not solely a quality-failure indication.
- **Comparison:** the illustrative readout and Sources properly say consistency, not accuracy. Keep that wording; avoid the handback summary’s stronger “two NASA products agreeing” wording as a promised result for every point.
- **Time extent:** the first retained decoded shot is **16:11:58.374 UTC**, the last **16:58:18.374 UTC** to displayed milliseconds. “16:12–16:58 UTC” is nearest-minute shorthand, not an enclosing interval. Use **“about 16:12–16:58 UTC”**, or an explicitly chosen enclosing-minute range. No additional time adjustment is needed.
- **Endpoint caveat:** the retained shots end well before the label’s final second, so the particular endpoint discrepancy does not require trimming these selected points. Still carry the failed endpoint test and state that UTC display comes from decoded record time; minute labels do not resolve a timing-convention failure or prove absolute timestamp accuracy. Keep second-resolution readouts separate from any accuracy claim.
- **Source quantities:** a point represents a detector return/spot in a laser frame, not necessarily a separate emitted laser pulse. “Up to five detector returns per frame” is clearer than “five shots per frame” where physical firing is being discussed.

C in Sources only is reasonable as an option. Its qualified whole-window metadata wording and separate one-orbit measured conclusion stay within the evidence. The fuller note’s “981,400 possible shots” should preferably be “981,400 spot slots”; rejected slots are not proof that a physical shot occurred. No broader absence-of-emission claim is approved.

## R3 — complete the bounded loading and validation contract

Write a short explicit state contract before implementation:

- off by default, no request until opening, cache/retry policy and one bounded deadline covering fetch, decode, validation and geometry preparation;
- off/cancel, a failed load and a late completion cannot draw or re-open the overlay, alter the current science map, leave a callback registered, or leak geometry/materials;
- behavior when opening before globe readiness or after globe-library failure, with a control the user can still close;
- cold/cached re-entry and renderer/resource ownership;
- pin compressed and raw bytes, and validate every header field/identity/count and the exact length before publication. Validate segment starts beginning at zero, increasing and in range; one detector per segment, ordered point times within detector, valid finite time origin/offset bounds, coordinates/heights and reserved/schema fields as applicable. A source-valid zero height is not missing.

The current research decoder and round-trip checker are not themselves a production runtime validator. The proposed production builder also needs explicit source, label, format and any comparison-grid identity checks; the research encoder mostly records the supplied identities. Do not describe recorded hashes as enforced input pins until that builder exists.

Add focused preview tests for those states, bounded picking/far-side rejection, overlapping detector selection, science click coexistence, marker height convention, the D7 note, and the R1 dependency decision. Measure draw work and load/apply cost on the exact preview; no phone performance claim follows from the small file alone. A docs revision needs no broad browser run.

## 3. Decisions and next action

My recommendations remain **D1 globe points only; D2 stride 28; D3 no lines; D4 existing height scale; D7 coexist with a clear date note; D8 C in Sources only**. D5’s difference readout requires the R1 dependency choice; embedding the fixed comparison cell is my preference. D6 should identify approximate minute rounding as above.

Return rev 2 with those choices and contracts. Use the same retained pass and corrected payload machinery; no acquisition is justified by this review. After the proposal passes and Chad gives a build go, proceed to the page-only preview, then the normal release-review and exact-commit approval path. 12c remains queued.
