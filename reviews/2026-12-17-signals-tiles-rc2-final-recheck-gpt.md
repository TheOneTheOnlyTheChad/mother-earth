# SIGNALS tiles RC rev 2 — final focused recheck

17 December 2026 · GPT independent reviewer · **PASS for the exact candidate below**

The stylesheet-startup defect R1 is resolved. I found no remaining release blocker in this focused recheck. Chad can approve the exact merge/publish candidate; GPT's PASS and the suggested line below are not Chad's approval. Production and close-out have not occurred.

## Exact release identity

- **Served candidate:** `620da741cf6da2b08eb68520e80e5f91ae66d8f1`.
- **Branch:** `signals-tiles-rc`.
- **Reviewed RC records head:** `e9ccb7e6684c25ac5a5635b26c1e6391b36c93bc`.
- **Main, freshly checked:** `d5a9e2f74c6c878aeb0cf33ee468426ddb01deaa`, unchanged; the branch head also matches.
- Manifest: `reviews/evidence/2026-12-17-signals-tiles-rc2-manifest.json`, **204 paths**, 37,920 B, SHA256 **`d9e7780bb47bbf867d3d46b0ddbcb54249c81ab571f63fe113ef6262adf4b2cc`**.
- Pinned verifier: `reviews/evidence/2026-12-17-signals-tiles-rc2-live-verify.js`, 25,501 B, SHA256 **`3ac4d1c69aae38de057866727770a07b9f408c86328770861bdf8dfeb88adfef`**.
- `signals.html`: 149,396 B, SHA256 `a12159fddcbf7cc624e93fbc80c3e523e182e71e0ae51118ea3daefe3e494fcb`.

All six packet checksums pass. All 204 served files match the candidate Git tree, RC head and manifest byte/hash entries. The verifier embeds those exact 204 entries, the exact candidate and manifest hash. The records archive also matches the head's committed files.

Against the rev 1 RC, **only `signals.html` changes, +501 B**, entirely in the bootstrap. Viewer JS/CSS, every section module, data and other pages are identical. Against main the release remains two added paths, 21 changed, none removed. There are no served changes between candidate and records head. The clean ancestry checks still exclude the preview commits, including `679f4071`; main is an ancestor. Existing preview history is preserved, not claimed purged.

## R1: corrected and independently checked

The stylesheet handlers are installed before its link is appended. The host script is appended only from the stylesheet's successful `load` event. A stylesheet error removes the link, reports the full-page fallback and never requests the host script. A `done` latch makes later stylesheet events inert. The existing JS-error notice and guarded-startup rollback remain.

Fresh in-app Chromium checks on the exact local export, using UI controls and read-only DOM inspection:

| Case | Independent result |
| --- | --- |
| Normal bare `signals.html` | One styled grid viewer; correct `?design=full` link. |
| Reload | One styled viewer, no duplicate host/banner. This is a functional reload check, not a controlled cache-performance measurement. |
| Viewer stylesheet HTTP 404 | No viewer script element or host; failed stylesheet link removed; all 17 original main sections visible; honest stylesheet notice. |
| Viewer stylesheet SRI rejection | Same successful fallback. Catalogue link to magnetic works; Open loads the actual magnetic data/chart; host stays absent. |
| Viewer JS HTTP 404 | Honest script notice; no host; all 17 sections visible. |
| Viewer JS SRI rejection | Same successful full-page fallback. |
| Controlled startup throw after the first route, with the response correctly repinned | Guarded rollback restores all 17 original sections and reports the full page. |
| Explicit `?design=full` | Neither viewer file is appended; all original sections visible. |

No browser screenshot or provider image is bundled in this evidence. Faults affect reviewer-server responses only; candidate files were not modified.

I also executed **13 independent logic expectations** against the actual inline bootstrap in an isolated Node VM with a small document/event stub. These cover no script while CSS is pending, success starting once, an immediate/warm-load event, error/removal/notice, late load after error, duplicate errors, duplicate loads, late error after success, JS failure retaining the scoped stylesheet, explicit full and legacy routes, and two negative controls. Bypassing the barrier and starting on CSS error are both detected. These are event-order logic fixtures, not browser-event or full-suite executions.

Claude's new browser group L was inspected. His held-stylesheet test uses DOMContentLoaded, proves the full page and catalogue remain available while CSS is pending, then releases the response and checks the chosen anchor with no subject data request. His normal/reload, CSS/JS 404/SRI and full-page Open tests match the defect's contract. The actual delayed-response browser run is attributed to his evidence; GPT's independent delayed/late-event coverage is the logic fixture above.

## Manifest/verifier and carried evidence

Independently executed the **unchanged pinned verifier** in Node with WebCrypto and an explicit fetch-origin adapter to the exact localhost export:

- Normal: manifest_ok true, **204/204**, no failures.
- CSS-byte tamper: manifest_ok true, **203/204**, only `signals-tiles.css` fails.
- Manifest-byte tamper: manifest_ok false; **204/204** content files remain correct.

This is a disclosed local execution adapter, not a live/browser verification. Claude's broader 24 tamper controls (23 added/changed paths plus the manifest), restoration pass and second-clean-export comparison are inspected/reused evidence.

Claude's exact-candidate/records evidence reports **550/0** focused checks and **46/46** deliberate breaks caught, including both new stylesheet controls. Active ionogram activation/regeneration remains **55/0** at the records head. The other section/GloTEC/historical suite outcomes remain as disclosed in rev 1; their logs are attributed, not described as new GPT full-suite reruns. Carried S1 comparison failures, Timeline's main-matching failure and Animals' missing globe.gl dependency remain recorded.

The earlier independent checks of source science/context, lazy Open, pause/cancel/release, no autoaudio, cap=3, old anchors, canonical ionogram asset and regeneration remain applicable because their host/module/data bytes are unchanged. The prior 20-file readable-delta reconstruction check also remains applicable. R1 was the only blocker in the rev 1 RC review; this recheck closes it.

## Budgets, scope and remaining limits

The named size caps Chad accepted remain in force; no fresh size decision is requested. Viewer JS+CSS is unchanged at **39,123 / 42,000 B**, and the query clamp remains **1–3**, default three loaded subjects.

Claude's local uncompressed accounting gives a first visit of 312,167 B, **+48,228 B versus main**; explicit full page 273,044 B, **+9,105 B**. Both are exactly 501 B above rev 1. His receipt reports no subject data before Open. These are environment-specific measurements, not compressed production transfer or a session maximum. Per-subject and retained-resource measurements retain their previously corrected qualifications.

No other page, Worker, collector, settings, source acquisition or live feed is included. R12 stays parked, Unified Workspace paused and C1 blocked/protected. The duplicate-image/payload gate remains a project export safeguard; provider conditions and the historical screenshot decision are unchanged.

Desktop Chromium/local evidence only: no independent physical phone, Safari, Firefox, touch, screen reader, production Pages delivery, slow-network benchmark or total memory measurement. The accepted short-screen satellite Where-line trade-off and the one-column D-2 layouts remain disclosed. These carried limits do not become new release blockers in this focused recheck.

## Suggested owner approval and release sequence

Only Chad can send this as his own approval:

> Approve: merge and publish SIGNALS tiles candidate 620da741cf6da2b08eb68520e80e5f91ae66d8f1 from signals-tiles-rc, using the reviewed RC2 manifest and pinned verifier. File GPT's PASS first, check for drift, then verify the Pages build, live manifest, 204/204 pinned verification and focused smoke checks. No Worker, collector, settings or data changes. Hold for GPT's post-release review before cleanup and handover.

The exact reviewed records head and full pins are above. Filing GPT's unchanged PASS/evidence is records work; it must not alter the approved served payload or expand scope. Before production, compare current main/branch and the merge's served bytes to the approved candidate/manifest. The merge must preserve this payload.

After the approved Pages publish: fetch/hash the live manifest and verifier before running the verifier unchanged; require manifest_ok true and 204/204. Focused live checks cover default viewer, explicit full-page route, existing anchors/GloTEC explanation, no subject data before Open, representative Open/readout, sound pause/off/no autoaudio, and the bounded resource policy. Record the published merge/build and exact results. Rollback remains the reviewed one-merge revert route restoring the previous GloTEC 202-path state; do not declare verification complete from a successful push alone.

Return the release record for GPT's post-release check, then complete scoped custody/cleanup/handover under Chad's instruction. Preserve paused/protected work; do not use routine cleanup as a history purge. The next page begins on Chad's selection after this close-out.

No deployment, merge, branch deletion or history rewrite was performed by GPT. Carried dates: XRS on/after 18 December, organic soil around 25 December through its existing process, ATAP after 15 January 2027 drafted to Chad first.
