# Moon 12c terrain displacement — assessment rev 2 recheck
30 November 2026 • GPT independent review

**Verdict: PASS for the revised assessment and bounded offline B-1 comparison plan, with the execution notes below. R1–R3 are closed.** No further assessment recheck is required before B-1 if those notes are incorporated into its run record.

This does not authorise B-1 on Chad's behalf. It is not approval for a production feature, acquisition, merge, deployment or hub change. Chad's present decision remains A (not pursued) or a separate go for B-1.

## Material and identity

I reviewed the revised files in the synced project mirror and compared them with the same files retrieved from GitHub main during this recheck. All three match:

| File | Bytes | SHA256 |
| --- | --- | --- |
| docs/concepts/MOON-TERRAIN-DISPLACEMENT-ASSESSMENT.md | 23,917 | 2adb36877d36150cda62a1064551e827db2da7757faa6c9773ba61d7e179cc1b |
| docs/research/moon-12c/assess_12c_2.py | 8,214 | 2e69b2f677e8c85406d2b1007e6ddef575bdf3755f71d4babb813f4b35fd036c |
| docs/research/moon-12c/assess_12c_2.out.json | 9,848 | f6e4c760ea1db335dfa4b4aa7b926b4f0c8884d0ca4748f27244131c9eccb7e4 |

The released grid identity remains the full raw SHA256 `80decf67aaa0dea0b62db44ec56a6fdcbfa3de2391a101952ed6d74bf81971ce`.

**Delivery note:** the Mac folder `_review/moon-12c-assessment/` still contains rev 1 and the rev 1 script/output at the time I checked. Its checksum list verifies that older set, not rev 2. This does not prevent this review because the mirror and GitHub copies of rev 2 were available and agreed. Refresh the review folder and checksum list, preserving the earlier set, before claiming that it delivers rev 2.

## Independent verification

- Reran `assess_12c_2.py` against the retained released files. Its output matches the committed output **byte for byte**.
- Checked the perspective formula, shell-envelope interpretation, intermediate camera settings, closest-view clipping and buffer-count revisions.
- Independently recomputed all **72** single-shell picking-diagnostic cases using angular projection rather than the script's quadratic ray intersection. There are **0 mismatches** in classifications or reported rounded offsets.
- Checked that the nine experimental conditions are one current baseline, two undisplaced mesh controls and six displaced cases.

No rendering or device benchmark was performed by GPT for this recheck. The calculations remain calculations, and the picking diagnostic remains a single-shell diagnostic.

## R1 — visibility and projection: CLOSED

The revision correctly distinguishes the absence of directional relief shading from possible silhouette, projection/parallax and occlusion effects. True-scale visibility is left open and ×1 is included. Option C is kept separate.

The perspective sensitivity and shell-envelope spans are corrected. The global extrema are no longer presented as predicted relief in every view. The closest zoom is correctly identified as a cropped close-up, and intermediate limb-visible setups are added.

The source variation inside mesh cells is now described as a diagnostic, not as measured mesh error. Sampling can alias that variation as well as smooth it.

## R2 — overlays and picking: CLOSED

The ×6.15 value is now a conservative global envelope threshold, not a demonstrated path crossing or clearance measurement. The global-cell share is not misrepresented as a displayed-marker share.

The prospective picking contract now requires agreement with the actual displaced rendered mesh, including its sampling, filtering, seams, poles, withholding and horizon behaviour. A full-detail grid ray-march is no longer asserted to be equivalent to the coarse rendered surface.

Central angle, shell horizon and reference-outline misses are defined in the diagnostic. Geometry bounds/culling are carried as a later implementation concern.

These corrections establish the design issue; they do not implement or validate production picking or overlay placement. B-1 intentionally does neither.

## R3 — costs and comparison design: CLOSED

The 1° geometry now uses the correct 16-bit index accounting. The payload figures are 2,864,192 B at 1° and 14,532,512 B at 0.5°, excluding overhead and temporary copies.

Object counts from `renderer.info.memory` are separated from byteLength payload totals and estimated texture storage. No VRAM measurement is claimed.

The plan now separates:
- current coarse geometry from finer undisplaced geometry;
- finer geometry from displacement;
- true scale from exaggeration;
- limb-visible views from cropped close-ups;
- construction and first-use costs from warmed frame-time samples.

The fixed lighting/pictures, settled captures, repeats and software-renderer scope are appropriate for this bounded decision.

## B-1 execution notes — incorporate before the run

1. **Capture both poles.** Section 3.3 says both poles are test cases, but section 6.3 lists only the south pole. Include a north-pole view as well, particularly to check the withheld region. This adds an orientation, not a new rendering condition.
2. **Define zero physical displacement explicitly.** “Withheld cells at bias 0” is ambiguous for an unsigned-byte texture using scale and bias. State the encoding/decoding formula, scale, displacementBias, pole-row order and withheld-value treatment before running. If quantisation leaves a residual around physical zero, report it; do not equate texture byte 0 with zero metres unless the mapping actually does so.
3. **Verify the displacement is active.** Before interpreting small screenshot differences or identical images, demonstrate a simple known-height calibration of the mesh/displacement mapping. A constant-height synthetic control is suitable and needs no acquisition. This is a harness check, not an extra lunar dataset or a new production feature.

Retain the declared stop rule if the pinned library cannot apply displacement as planned. Do not turn a failed measurement attempt into an unreviewed alternative implementation.

## Recommendation and next decision

**I recommend B-1**, now that the comparison can answer the visibility question without committing to the production picking and overlay work. It will provide evidence for whether the gain is worth that work.

A remains a legitimate owner choice on integration cost and the height colours already delivered. Nothing in this PASS establishes that displacement will be worthwhile, sufficiently fast on phones, or production-ready.

Only D1 is needed now. If Chad authorises B-1, return the screenshots, calculation identities, calibration evidence, costs, cleanup counts and recommendation for review. Implementation choices remain deferred.

Suggested go:

> Go: Moon 12c B-1 offline visual and cost comparison under assessment rev 2 and GPT's recheck notes. Use retained data only. No production feature, new acquisition, merge, deployment or hub change. Return the evidence before proposing implementation.

The startup-picking and moon-lit findings remain separate carried issues. Sun/Parker still wait for the completed Moon reconciliation and Chad's acceptance.

