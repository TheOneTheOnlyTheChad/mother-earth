# GloTEC Chunk A rev 2 — focused GPT recheck

16 December 2026. **PASS — R1, R2 and R3 resolved at `fd43ea7d31206b71964d3d9a4669beefb91b21f3`.** The assessment is ready for Chad's selection of the next chunk. This is not a build instruction or production approval.

## Identity and evidence

Read the current packet's POINTER first, then the full rev1→rev2 assessment diff, against the prior review. GitHub confirms branch head `fd43ea7d31206b71964d3d9a4669beefb91b21f3`, parent `0826877ac40d60bb6bd79a8bf72418b725908c98`, and current main still `1476930533ab9d184ce5305bb32e53b0445a736d`. The revision changes the assessment, STATUS and files the preceding GPT review/evidence; no implementation path changed in this revision.

The packet's rev 2 assessment is 33,041 B, SHA256 `d1095de4d2181658461e0d2e0737b9a0ac2298eed6bba6c8e409d885df9d8b2e`; the exact commit's raw assessment text matches that hash. The retained rev 1 matches the previously reviewed hash `61a50fa2828445d978a66146cd259512d22eda9be166f70f3a1c3960144537be`.

Independently rehashed the checker, recorded output and both private source files against the previous review's input identity record: all unchanged. Reuse the numerical PASS and round-trip/control evidence in `GLOTEC-CHUNK-A-ASSESSMENT-REVIEW-EVIDENCE-2026-12-16.zip` (SHA256 `3f1f1b60fbe4ee729068bae5ba49b5ded82b0012b08eb18cf384d95585d732df`). No numerical tests or downloads were repeated. The zip's filing on GitHub is visible; this recheck does not claim a fresh byte download/hash of the filed binary copy.

## Finding closure

| Item | Resolution in rev 2 | Result |
| --- | --- | --- |
| R1: source points versus display bins | §6.2 defines source grid points, separately derived midpoint bins, and explicit seam/pole/boundary picking; B4/B7 preserve that distinction and do not claim area averages | PASS |
| R2: sample-scoped missingness and safe packing | §6.3 limits finite-positive TEC to the inspected day; B2/B2a specify ordering, endianness, quantisation, length, compression choice and atomic rejection; B5 distinguishes zero support from unknown and avoids a pure-background claim; B9 carries fault controls | PASS |
| R3: timing and identity | §4 separates Last-Modified lag from valid-time age and unmeasured first availability; Q5/Q6/Q9 preserve version, revision and latency uncertainty | PASS |

NWS SCN 25-04 is added with clear provenance and supports the vertical-integration label; integration limits and time-tag/assimilation-window semantics remain open. The notice was independently read in the preceding review and is unchanged evidence here: https://www.weather.gov/media/notification/pdf_2025/scn25-04_glotec_ionosphere_model_t2o.pdf . The deferred Worker experiment remains separate. SIGNALS closure, SANSA/GIRO permission scope, C1 gates and the Unified Workspace pause remain intact.

Implementation clarification, not an additional assessment hold: validate original masks/nonfinite values and source alignment in the builder; the browser validates its encoded asset, manifest/time/grid contract, integrity, shape/length and support range. A quantised binary cannot recover the original source mask or prove original frame alignment independently of its pinned build provenance. Exercise invalid-source controls at the builder and malformed-asset controls at the loader. Values are encoded to the stated 0.01 TECU precision, not numerically lossless. The preview must demonstrate these behaviours rather than treating this assessment PASS as implementation evidence.

## Recommended Chunk B scope

Proceed now if Chad selects it: one dated branch preview using **15 December 2026 12:05 UTC**, TEC plus support from frame 72 of the already pinned sample. Prefer the existing Earth globe layer plus a compact explanation in SIGNALS §9, visibly separate from the ionogram. This implements the original globe intent while keeping the acquisition and rendering review bounded.

- Off on load and no GloTEC data request until enabled. Mark the layer, legend and readout as historical/modelled with the frame time. Distinguish any current globe lighting/context from this historical frame; do not quietly retime unrelated features.
- Use one fixed sequential non-alarm scale over 0–70 TECU, with explicit endpoints, finite-zero treatment, thresholds and above-scale class recorded in the preview. A reasonable proposed threshold set is 0, 10, 20, 30, 40, 50, 60, 70; this is an engineering choice for this dated frame, not a new source fact.
- Observation-support view plus the source flag in every TEC readout. State count-based/capped semantics without confidence percentages or outage predictions.
- Reproducible static build, pinned dependencies/source identity/manifest/asset, derived-bin wording and picking, sample private. No hub change. The 15,552 B raw binary is small enough to consider without adding a decompression dependency; choose the actual delivery format from measured total cost, not compressed payload size alone.
- Focused tests and measured data/module/page growth, first-open/decode/draw costs and reference-value readouts. Report actual browser/platform coverage, carried limits and proposed size/performance budgets explicitly.
- No replay, anomaly, Kp integration, latest layer, new acquisition, provider contact, Worker test, automation or Unified Workspace work. Production still needs Chad's exact-candidate Approve line after preview and RC review.

This recommendation and any relay text are proposals for Chad to send. GPT does not directly instruct Claude or implement the preview.

## Limits

This is a focused document/identity recheck, not a new scientific-validation or UI test cycle. Source terms, numerical conversion evidence and the official notice are reused with their prior limits. No fresh Worker, live-hub, sustained availability, browser performance, phone, Safari, touch or accessibility testing was performed. No repository or production changes made by GPT.
