# SIGNALS section 1 assessment rev 2.2 — focused GPT recheck

3 December 2026, SAST. Docs only. Reviewed local document attributed to main `8df849d`, 49,334 B, SHA256 `718d0ba7020b834c0183b7113ae2c3cd9e58715e1d1737c65aaf40c1eea8e81a`. Git remote/blob identity was not independently refreshed. No source download, implementation edit or production action by GPT.

**Verdict: original R1–R4 CLOSED. Overall proposal REVISE for one new, bounded aerosol-integration item, R5 below.** The scene, revised crop, four views, calibration and underlying feasibility remain a PASS. No broad rerun or further satellite acquisition is required to answer R5.

## Original findings

| Finding | Result |
|---|---|
| R1 Quality and interpretation | **Closed for the original scope.** Per-band DN-0, QA bits 0–5, terrain occlusion, view-specific saturation, ST_QA zero validity, conservative 2×2 exclusions, visible failure state, estimated uncertainty and one-decimal display are specified. Independent masks reproduce the supplied counts. New aerosol behaviour is R5, not a reopening of unchanged rules. |
| R2 Crop and display registration | **Closed.** Even 1,652×2,276 crop produces 826×1,138 cells, exact common edges and no dropped pixels. PixelIsPoint half-pixel convention and EPSG:32634 negative northings are explicit. Point scene indices are unchanged, and new crop/cell indices agree. The revised image visibly contains all Robben Island. |
| R3 Representative costs | **Closed for the representative rev 2 set.** Saved RGBA alpha exactly matches independently calculated exclusions. Natural/NIR/SWIR WebPs were independently reproduced byte for byte. Palette thermal size/alpha and mask classes were checked. First-open estimates now include mask and table. Rev 2.2 needs the final aerosol-bearing table and overlay design reflected in the estimate (R5). |
| R4 Checksum evidence | **Closed.** Source manifest 15/15; repaired rev 1 manifest 8/8; rev 2 manifest 15/15. Preserved faulty self-listed manifest matches `caffdfaa…f440`. All 12 retained intended inputs match the filed SHA-512 pins. The new aerosol pin equals the value already independently read from the official USGS SR STAC page in the preceding review. |

## Independent focused evidence

The check used Pillow/libtiff and NumPy on the retained rasters, independently of Claude's rasterio notebook. **131 comparisons passed, zero failures.** This count covers the selected checks, not a runtime or device test suite.

- Eleven raster grids, including new SR_QA_AEROSOL, agree. Old data and point values reuse unchanged, independently checked rev 1 evidence; no fresh scene-search or live-manifest sweep was warranted.
- QA-only exclusion is 17,938 cells. Total per-view exclusions reproduce natural **17,975**, NIR **17,948**, SWIR **17,991**, thermal **17,938**.
- Aerosol high-exclusion totals reproduce **73,428 / 73,428 / 73,461** for the three optical views. The raw aerosol values at all eight points agree: Mitchells Plain high (224), Sea off Cape Point medium (160), other six low (96/100); all interpolated.
- Reproduced the aerosol counts: 3,341,743 interpolated; none also carries the valid-retrieval bit. Of 418,209 non-interpolated pixels, 131,453 lack that bit. High-level pixels: 172,965, including 147,808 QA-land and 25,157 QA-water. DN-0 union 97, clear-bit subset 55, high-aerosol subset 93. Negative-red level counts agree.
- Both saved reasons masks equal independently reconstructed class arrays. All five representative views, including the Exclude natural variant, have exactly the expected alpha arrays. Three ordinary optical WebPs reproduce byte for byte. The eight-point natural-colour sample check has maximum discrepancy **6/255**, as reported.
- Reproduced the shoreline-proxy percentages: cloud class **67.2%**, shadow **61.0%**, combined selected classes **64.0%**. This uses two-cell dilation of mixed QA-land/water cells. It is a QA-derived boundary, not independent shoreline or cloud validation. The sampled 2,147 m negative-red distance statistic was code-reviewed but not independently recomputed here.

## Rev 2.1/2.2 scientific interpretation

The expanded caveats agree with the current USGS Known Issues, Surface Reflectance and QA guidance checked in this recheck. The distinction between the product's **LaSRC 1.6.0** and the pages' **1.5.0** is appropriately retained. Do not assert that the documented issues were fixed in 1.6.0 or that any particular one has been independently demonstrated in this scene.

- The valid-retrieval bit remains meaningful at retrieval locations. A simple `valid == 1` acceptance mask would wrongly reject interpolated pixels as though all were demonstrated failures. Describe that specific unsuitability rather than calling the bit generally unusable.
- Aerosol level is a qualitative QA category. Low/medium is not proof of accurate surface reflectance, and a negative output cannot be rehabilitated by a low/medium flag. The document's cautious wording that this band does not by itself explain the negatives is acceptable; Chad's shorter relay must not become “aerosol does not explain them.”
- Concentration over bright Cape Flats surfaces is **consistent with** the documented bright-target retrieval problem; it does not establish that the high flags are false, that physical aerosol is absent, or how much reflectance error occurred. Soften §7.4's causal wording and D11's “flag is itself partly an artefact” to a possible explanation.
- Aerosol QA belongs to the SR processing. Keeping it out of the thermal exclusion rule is appropriate. This is a policy distinction, not independent proof that the thermal retrieval has no aerosol/atmospheric error.
- Retain the nonphysical-negative, B2-not-for-analysis, estimated-ST_QA, cloud-proximity, emissivity/vegetation and thermal-resolution caveats. Retain the Sea off Cape Point and Muizenberg land/sand labels.

## R5 — Finish aerosol integration in the proposal and representative evidence

**This is the only new hold.** Rev 2.2 promises Mark, but still describes the old mask underlay and old clean table. Specify one consistent contract and update a small offline example before the build go.

1. **Define the layers for Mark.** Base exclusion reasons can remain underneath transparent cells. High-aerosol marking must be drawn **above retained optical pixels**, limited to that class and relevant view. With the saved files, **all 55,441 class-7 cells sit beneath opaque natural-colour pixels**; class 7 would be completely invisible if the existing underlay arrangement were reused. Conversely, moving the whole union reasons mask on top would show irrelevant missing/saturation reasons on **46 valid natural, 73 valid NIR, 30 valid SWIR and 83 valid thermal cells**. A class-selective overlay, with per-view applicability, resolves this. Aerosol marking must not appear on thermal. Declare the marking's opacity/pattern; a hatch or restrained tint keeps the underlying comparison useful. Keep a persistent legend/caution.
2. **Make missing/loading/failed aerosol marking an explicit state.** The current failure message says only “excluded areas shown without reasons.” That does not explain unmarked retained high-aerosol data. Recommend preparing the optical picture and marking together, keeping a loading/error state until both are usable. Alternatively, an explicit warning must say that retained high-aerosol areas are not marked and cannot be interpreted as clean. Handle hash/decode failures the same way. No silent clean-looking interval while the mask is pending.
3. **Carry aerosol QA into the actual table payload.** `places-rev2.json` is still 3,083 B and contains **no aerosol fields**, although Mitchells Plain must be flagged. Add the raw QA byte, decoded level/interpolation and the intended visible caution (or an equally deterministic declared representation). Qualify “none of the eight has a flag” as the original cloud/fill/saturation flags only. Update the table size and first-open estimate; a promise elsewhere in prose is insufficient for a reproducible UI input.
4. **Confirm it with a small offline check, no page build.** Show that Mitchells Plain is visibly marked and its row cautioned in Mark; unaffected cells stay unmarked, base per-view exclusions keep the correct reasons, and thermal ignores aerosol. Record failure/pending semantics and add corresponding targeted preview tests to the plan. If Chad chooses Exclude instead, demonstrate the corresponding policy and table flag rather than building both choices.

R5 does not require another assessment programme, new account, broad test sweep or reacquisition of source imagery. Also sweep the older counts/cap sentences so the latest aerosol policy is not contradicted by rev 2's historical wording. Keep the earlier measurements labelled by revision.

## D11 recommendation — Mark

**Recommend Mark** for Chad's visual band comparison, with mandatory visible caution and the R5 layer/table/failure rules. It preserves the appearance of the Cape Flats while carrying the producer's warning. It does not clear those reflectance values for analysis. Exclude is a defensible stricter alternative, but not required for this display when uncertain pixels are unmistakably marked.

Choose it because this is a dated visual comparison with explicit QA, **not because the high-aerosol flags have been proved wrong**. No automatic need to discard the scene or add another instrument.

## D8 recommendation — 300,000 B first open; 30,000 B module

The arithmetic is right:

| Option | Current automatic assets, excluding module | With module at 30,000 B |
|---|---:|---:|
| Mark | 257,293 B | **287,293 B** |
| Exclude | 272,173 B | **302,173 B** |

Mark would need a module of at most **2,707 B** to meet 260,000 B with these assets. I recommend asking Chad to accept **300,000 B first open**, leaving **12,707 B** against the current upper-bound estimate, and retaining **30,000 B for the module**. This is enough room to finish the quality handling without another image-quality reduction or mask coarsening merely to recover 27 KB. The aerosol-bearing table and chosen marking still need measurement, so this is a recommended cap, not a claim that a finished implementation already fits.

Count every file fetched automatically by opening this section. As in previous sections, distinguish feature file bytes from the existing page, added HTML/CSS, transfer overhead and decoded memory. If the final proposal/preview exceeds 300,000 B, return the measured cause and options before asking for a further increase. No new spending or recurring collector follows from this recommendation.

Chad has approved D10 acquisition only in the supplied relay. D11 and revised D8 remain his decisions, and a branch build needs his separate go. These recommendations are not an Approve line and authorise no production action.

## Evidence and limits

Full focused script and results are preserved in `SIGNALS-SECTION1-ASSESSMENT-REV22-RECHECK-EVIDENCE-2026-12-03.zip`. Original review remains unchanged (`507cfb8e…5bf5`). Current scientific inputs, evidence checksums and representative assets were read directly from the Mac. No implementation, live browser module, screen-reader, phone, Safari/iOS, real bfcache or field accuracy check was performed. Cividis byte identity was not independently regenerated; its file size and exact exclusion alpha were checked. Prior rights/product/MTL evidence is reused unchanged.

Primary guidance:

- https://www.usgs.gov/landsat-missions/landsat-collection-2-quality-assessment-bands
- https://www.usgs.gov/landsat-missions/landsat-collection-2-known-issues
- https://www.usgs.gov/landsat-missions/landsat-collection-2-surface-reflectance

**Return requested:** docs-only amendment resolving R5 and the short interpretation/editorial corrections, then focused recheck of those changes. R1–R4 stay closed.
