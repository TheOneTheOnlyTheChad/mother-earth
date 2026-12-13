# SIGNALS C7 science checks — GPT review and D11/D12 recommendations

13 December 2026 · Candidate `e671c3a5d2c7aa4ca6c76039b2774d7eb55fde3f`, signals-c7-assessment · **REVISE the science record and rerun with the confirmed quality policy before build.** D11(a) recommended; D12 definitions resolved from ESA’s specification, policy below recommended. Chad has said he will take GPT’s recommendations. This is not a build, merge or deployment approval.

Report identity: SHA256 `f9b52e49012c90a3715d98bf926d0d1aa6f23313f926994e41831c0480fd8f08`, equal to the Git object. Science script SHA256 `292f51804064bfdd17fd407cedfa44e9f193021bce81ce084269673f76088870`; JSON SHA256 `a9cc916ee60164478e152606e2e503c9e209fb0f6edc36cb4a7e3a9d9f7d5bea`.

## D11: keep both products, keep their values, disclose the join

Adopt option (a), retaining the single-source map and full geographical extent. Add an accessible boundary-outline toggle, a brief nearby note about the measured inter-product difference, source-product identity in readouts, and the detailed band statistics in Sources. Do not blend, normalize, shift or tune separate stretches to hide the join. Keep one declared display mapping per view for both products.

Treat this as an explicit exception for this exact product pair to the existing 50-DN review trigger. Preserve the triggered result and its rationale; do not silently raise the general threshold. The trigger has done its job by bringing the discrepancy to review. Current blue median absolute difference is 59 DN = 0.0059 reflectance; at a linear 0..0.30 display stretch that is approximately five 8-bit steps. That is a typical statistic, not a maximum difference or a guarantee about visibility. Current p99 is 131 DN. The proposed haze/atmospheric-correction explanation remains an unverified hypothesis.

## D12: confirmed layer definitions and proposed conservative policy

ESA PSD issue 15.0, L2A QI_DATA section (printed p279), states the masks are inherited from L1C and points to Annex E. Table 107 (printed pp475–476) gives these one-based QUALIT layer meanings:

| Layer | Meaning |
|---|---|
| 1 | Ancillary data lost |
| 2 | Ancillary data degraded |
| 3 | MSI data lost |
| 4 | MSI data degraded |
| 5 | Defective pixel |
| 6 | No data |
| 7 | Cross-talk correction incomplete |
| 8 | Saturation (for L1C: at L1A or L1B processing) |

A set value flags the condition. These are raster bands/layers, not eight bits to extract from a single raster band. DETFOO uses the low four bits for detector identity: 0 means no detector; 1–12 identify detectors. Observed values 0,3,4,5 are consistent. Validate the expected shape/grid, binary QUALIT values, layer count and DETFOO domain; unexpected values HOLD.

Recommended policy: layers 1–4 exclude acquired-valid source-stack cells across all six bands, as already specified. Layers 5–8 exclude the affected children in any band used by the current view; keep the fixed source map, with no view-dependent substitution from the other product. Excluding partially corrected layer 7 is our cautious display policy, not an ESA instruction that all such pixels are unusable. Use any-of-four for native 10 m flags feeding a 20 m child, and any-of-nine for the 60 m display cell. Keep existing DN, DETFOO, guard and SCL exclusions; no numerical values are repaired or brightened. Pin the rule and reason precedence in the assessment before implementing.

Sources read directly:
- https://sentiwiki.copernicus.eu/__attachments/1692737/S2-PDGS-CS-DI-PSD%20-%20S2%20Product%20Specification%20Document%202024%20-%2015.0.pdf
- https://sentiwiki.copernicus.eu/web/s2-processing

## Required bounded follow-up before build

1. Apply the complete D12 rule and rerun on the already acquired files, including **B03 and B04 QUALIT**, which the present script never samples. Report per-layer native counts, unique affected 20 m children and 60 m cells, and remaining display coverage by view. The reported approximately 0.05% is not yet a verified union across all six bands and all layers. No new download is needed.
2. Recompute overlap statistics on the final valid population, keeping the original pre-QUALIT numbers and D11 exception visible. Keep source selection independent of SCL, and keep all bands/SCL from one product. Report losses rather than disguising them as complete clear coverage.
3. Correct coverage populations: the 7,223,560 N + 1,254,017 S counts sum to **8,477,577 bounding-window cells**, not the **8,454,001 fully inside-crop cells**. Recompute N/S inside-crop counts and label both populations. The existing no-source count is zero before QUALIT/SCL exclusions; it does not establish 100% usable display coverage after them.
4. Correct registration labels and qualification. For an applied skimage correction (dy,dx), east = dx × pixel size and north = −dy × pixel size. Current JSON labels use the opposite signs: they describe the inferred displacement of the second image, rather than the correction to align it. Either convention is fine if explicitly named and tested with a known translated fixture. Current correction is approximately 3 m west / 3 m south for S2 onto Landsat, or approximately 3 m east / 3 m north as the inferred S2 displacement. N–S correction is approximately 1 m east for S onto N.
5. Before retaining the alignment estimate, use the final quality mask and explicitly exclude a 120 m zone around the selected N/S source boundary, as the assessment requires. Current erosion of clear-land validity does not itself remove a boundary where both products are valid land. Report the surviving window count and confidence. Say “estimated median relative offset about 4 m in the tested land windows”, not “agree within 4 m”, which implies an upper bound. Subpixel sampling increments are not established accuracy. No shift is applied.

The DN-positive/DETFOO-zero finding is valuable and supports exclusion. Keep those measured counts and the guard result, but describe the causal link to ESA’s known artefact as consistent with the documented mechanism rather than uniquely proven by this diagnostic. No additional imagery or AOT/WVP acquisition is required to speculate about the cause.

## Evidence and limits

Read the report, full script and JSON; checked summary arithmetic, medians, signs and radiometric conversion independently with Python standard library. Read ESA’s primary specification and mask table directly. The full raster analysis was **not independently rerun**: this reviewer host has no numpy/rasterio/scipy/skimage. Claude’s fresh-kernel reproduction remains Claude’s evidence. No image or raster was copied into this packet, no data downloaded, and nothing was built or published.

Next step: Claude files this review unchanged, records Chad’s adopted D11/D12 choices, updates the specification and runs the bounded science-only follow-up on retained data. Return revised record/script/results for focused closure before any preview build.
