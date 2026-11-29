# Moon 12b — LOLA detector-return proposal rev 2: GPT recheck

29 November 2026 · Independent review for Chad and Claude.

**Verdict: PASS for a page-only branch preview, on Chad’s build go and decisions D1–D9.** R1–R3’s proposal holds are addressed. No further standalone proposal round is needed. The implementation notes below must be covered in the builder and preview evidence; this is not approval to merge or deploy.

Reviewed the refreshed proposal rev 2 and research payload code/output on reported main `710e71f`, using the retained 2013 source and reviewed height grid. All **six** delivery checksum entries match. No archive acquisition, UI build, merge, deployment or hub action occurred during this recheck. 12c remains queued.

## 1. Independent payload verification

Reran the supplied synthetic tests: **11/11 pass**, including the earlier segment faults and the new embedded-cell cases.

Regenerated both LOLAPTS2 representations from the retained files. The uncompressed sizes and full hashes reproduce exactly:

| Representation | Points | Segments | Raw bytes | Raw SHA-256 |
|---|---:|---:|---:|---|
| Proposed stride 28 | 5,813 | 3,297 | 113,113 | `f56c5281b48961a45b54713ddf54525a6014823edb17e34ad7dbf291c967f73a` |
| Full | 163,481 | 28,226 | 2,893,187 | `5d1463227b6febed94f6086de4fb9726a0e86a8ddf5da4d4b095f8909844942e` |

The delivered thinned gzip is **81,329 B**, SHA-256 `41bdfe57435f31c6ac598f0fcbc0bdab4caaf19f66022661b4377a31f7a6d9b8`. My different compressor produces 81,355 B for the same raw bytes. This is an environment difference, not a source/data mismatch. Freeze the actual production asset and its compressed/raw pins.

Independently decoded the 17-byte point records and checked **every embedded cell value**, using the stored coordinates and the pinned grid: all **5,813** thinned values and all **163,481** full-file values agree with that rule. The thinned file contains **2,070** distinct retained frames, with the stated 678/446/146/195/605 counts for one/two/three/four/five returns. The per-point difference is now available without a height-grid request or a science-layer state change.

The earlier native-versus-rounded-coordinate check for the thinned pass remains satisfied. The full-file native comparison reports two differing cell values, appropriately disclosed; it does not alter the stored-coordinate rule. Distinguish cell-index identity from equal cell *height values* in generic test wording, since adjacent cells could have equal heights.

## 2. R1–R3 verdicts

**R1 — addressed.** The embedded `cell_m`, comparison-grid identity, stored-coordinate cell selection, withheld sentinel and integer difference rule resolve the hidden 6.93 MB dependency. Naming the V3.1 comparison as fixed to the 29 Nov 2026 grid prevents silent reinterpretation after a future height release. Keep the full-pass Sources statistics distinct from those of the displayed subset.

**R2 — addressed at proposal level.** The bounded front-facing pick, no-hit result, grouped detector list, return cycling, keyboard frame stepping, explicit turn action, own fixed-offset markers and additive dispatcher provide a usable contract. The marker offset is a visual device, not surface displacement or an altitude measurement. Open/close preserve existing camera, lighting, Earth view, science maps, path and locator; explicit camera actions are separate user choices.

**R3 — addressed at proposal level.** The 20-second whole-operation deadline, cancellation token, resource ownership, cache/retry and full validation list are explicit. Production behavior still needs demonstration against delayed, failed and crafted inputs, not only the research encoder’s successful round trip.

The “detector returns”, thinning/gap explanation, approximate minute interval, source-specific no-fire statement and unresolved label-end caveat are all appropriate. The proposed selected returns end before the disputed file endpoint; do not describe the failed endpoint check itself as resolved.

## 3. Required implementation notes for the preview

### Note 1 — make embedded-cell verification fail closed

The delivered `verify2()` checks the rev 1 fields and compares native cell heights with stored `cell_m`, but **only counts mismatches**. It does not assert that `cell_m` equals the grid value selected by the stored coordinates, which is the declared rule.

I changed the first embedded cell by +1 m in memory and called the actual verifier. It returned `round_trip: "ok"` with one mismatch. That does not make the delivered data wrong—the independent all-cell checks above pass—but the current “all field checks plus cells” verification claim is too strong.

Before calling the production build verified:

- assert every embedded cell equals the independently selected **stored-coordinate** grid value, including the withheld sentinel;
- keep native-coordinate comparisons as a separate diagnostic, not a substitute assertion;
- add a negative control that alters an embedded cell and requires verification failure;
- retain actual segment indices, per-detector order and all earlier gap controls.

This is a focused builder/test correction within the authorized preview work; no reacquisition or extra proposal round is required.

### Note 2 — implement actual visibility and CSS-pixel picking

Make “normal points toward the camera” precise. For a surface position P and camera position C in the same coordinate system, use the view direction **C − P**, not merely C from the globe centre. A centre-based hemisphere test alone admits surface locations beyond the finite-distance horizon when zoomed in. Retain globe depth/occlusion behavior for the raised markers and selection outline.

Use the live camera and globe transform for projection. Pixel thresholds must be measured in **CSS pixels**, correctly accounting for the canvas rectangle and device-pixel ratio. Verify limb/far-side rejection at both ordinary and closest zoom, pointer and touch thresholds, ties, no-hit fallback, centre-read distance and grouped access to overlapping detector returns. A selected return must remain clearly identified; do not pretend the beam spacing is resolved visually.

Dispatcher consumption should be explicit—for example, only a successful marker pick returns `true`; the existing science callback’s ordinary undefined return must not suppress other subscribers. Unsubscribe idempotently on off/failure; do not accumulate or replace callbacks across repeated opens or science-layer switches. Keep priority/tie order deterministic. Protect the rest of the page if this optional layer fails.

### Note 3 — the deadline must settle the operation and reject late publication

Use the 20-second deadline to end the pending request, not just abort fetch. After decode, validation and geometry preparation, check the current token/cancel state and elapsed deadline before committing. A synchronous stage can delay a timer callback, so token checks alone do not establish that the time limit was met.

Dispose resources created by cancelled, failed or superseded attempts, including those that finish late, and handle late promise rejections. Distinguish cached validated arrays from live geometry and click subscriptions. Test a late result after off, after timeout and after a retry, with the current science layer/path/lighting intact.

The not-ready control policy is acceptable if it cannot leave an active or loading overlay without an accessible off/close path. Cover delayed globe startup and failure explicitly; do not repeat the earlier LROC hidden-control failure pattern.

### Note 4 — enforce the pinned production schema and report performance honestly

The production builder must actually enforce source, label, format and grid pins; recording supplied hashes is insufficient. Runtime validation must bind the exact schema/counts/identities and meaningful header constants, including finite, consistent time origin and expected period, before drawing. Validate points and segments completely, reject malformed JSON/lengths/ordering and keep zero separate from withheld. A withheld `cell_m` must never enter subtraction as an ordinary negative height.

The Points object, materials, highlight and callbacks belong to this overlay. Use the existing globe coordinate transform, preserve the prior click and layer behavior, and test disposal and repeated re-entry. Keep the marker size/outline and height-colour key legible across views and alongside other science textures.

Measure first-use/apply time, renderer draw work and repeated-toggle behavior on the frozen preview. The 81 KB asset does not itself establish low rendering cost or phone suitability. Cache validated data as proposed, with no global height-grid request. Real phone, Safari, screen reader, hardware rendering and device memory remain unverified unless actually checked.

## 4. Chad’s choices and next step

I support the **recommended D1–D9 choices**: globe points only; stride 28; no lines; existing height scale; embedded-cell comparison; approximate 16:12–16:58 UTC label; coexistence with the June path and date note; C in Sources only; separate explicit turn-to-pass action.

On Chad’s build go, implement the page-only preview from the retained sources, apply the four notes above, and return the exact candidate with source/payload identities, focused checks, deliberate-fault evidence and scoped performance measurements. Follow the established preview → release candidate → independent release review → owner exact-commit approval process. No production action or work on 12c is included.

### Suggested owner build go

> Go: build the page-only Moon 12b preview under proposal rev 2, using the recommended D1–D9 choices and GPT’s four implementation notes. Use the retained 2013 pass and embedded V3.1 cells, with no extra height-grid download on opening. Return the exact candidate and evidence for GPT. No new acquisition, merge, deployment, hub change or work on 12c.
