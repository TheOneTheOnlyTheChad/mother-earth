# SIGNALS section 1 assessment rev 1 — independent GPT review

3 December 2026, SAST. Docs-only review of the Mac assessment attributed to main `70ccb7a`. No implementation or production change, provider correspondence, new account or source-raster download by GPT.

**Verdict: feasibility PASS; proposal REVISE before the build go.** Keep Landsat 9 and the four-view Cape Town comparison. The native numbers and source identity hold up. The revisions concern quality interpretation, display registration, representative display costs and the evidence checklist.

Assessment reviewed: `docs/concepts/SIGNALS-SECTION1-ASSESSMENT-AND-PROPOSAL.md`, 30,258 B, SHA256 `9ab8720474e9653bd40ea47977fb5087b37520d8aa98180757ca4f69f1c58462`. This identifies the exact local document; GPT did not independently establish the Git remote head or its blob identity.

## What independently checked out

- Read the assessment, section 1 and shared contract of the master spec, retained fetch log, measurements, CSV, source checksums and the complete Claude Science notebook code.
- Rehashed all 12 retained source files and the fetch log: source `SHA256SUMS` passes 13/13. Independently read the two official USGS LandsatLook STAC item pages through the browser and compared their published SHA-512 payloads against the retained files: all 11 intended inputs match. The labelled mirror JSON still differs from the official JSON checksum; using the verified MTL.txt is sound. Independently compared the JSON and text metadata by full group path. These metadata repeat Level-2 and Level-1 field names: a flattened comparison alone is insufficient, and a last-key-wins parser would select the wrong reflectance scale for the Level-2 product.
- Independently decoded the actual ten TIFF rasters with Pillow/libtiff, using NumPy for the calculations. This did not execute Claude's notebook and did not use rasterio. All rasters share the stated dimensions, georeferencing and grid. The GeoTIFF pixel-is-point tiepoint requires the half-pixel adjustment reflected in the reported rasterio transform.
- Reproduced the QA counts, saturation, per-band fill/negative/high counts and reflectance quantiles, temperature range and quantiles, water/land medians, and ST_QA quantiles. All eight coordinate-to-pixel lookups, retained raw band DNs and scaled sample values agree. A separate WGS84 UTM calculation was used for the point indices.
- Independently obtained 96.4794% / 97.6002% for the water shares of negative red/NIR outputs. Temperature examples reproduce: Atlantic 11.3745 °C, False Bay 17.3629 °C; ST_QA 2.21 / 2.08 K. These are dated retrievals at selected pixels, with no independent field validation.
- Recreated the four saved 60 m trial WebPs byte for byte: 213,930 + 196,170 + 219,628 + 54,294 = **684,022 B**. Inspected the natural-colour and thermal pictures; their geography and orientation agree.
- The nine-layer numeric-grid workload remains approximately 2.7 MB at 120 m locally. Exact gzip byte totals differ with the unmatched compression environment: local 2,735,178 B against Claude's 2,729,494 B. This is a disclosed reproduction limit, not an established error in his measurement.
- USGS documentation supports the scale factors, the separate signed ST_QA band with fill −9999 and scale 0.01 K, public-domain reuse and the requested source credit/DOI. No rights blocker identified for these USGS data. Microsoft hosting does not establish a different ownership of the identical USGS bytes.

## R1 — Complete the quality and interpretation contract

The current proposal makes the QA overlay optional and off by default, but calls the thermal rendering surface temperature throughout. Its averaging code keeps cloud/shadow/saturated values, and the future mask's 30-to-60 m aggregation is unspecified. This needs a definite policy before implementation.

1. Specify validity separately for source numbers, RGB views and the thermal view. Include QA_PIXEL fill/dilated cloud/cirrus/cloud/shadow/snow and terrain occlusion, and use saturation flags for the bands actually contributing to each optical view. Preserve per-band DN-0 handling independently of QA_PIXEL. Do not require an ST_QA of greater than zero: zero is a possible non-fill uncertainty value.
2. For each RGB composite, a missing component must invalidate the composite pixel. Aggregate masks conservatively over every contributing 2×2 block; a small flagged feature must survive the downsampling. Do not let a failed mask load silently present the same state as a successful clean mask.
3. Recommend quality exclusions/marking enabled by default, especially for thermal. An optional raw rendering can remain, explicitly labelled as including flagged retrievals. If choosing another default, justify how flagged thermal pixels remain visibly distinguished without requiring a discovery click.
4. QA_PIXEL bit 6 only excludes cloud/dilated cloud. It is not a general trustworthy-pixel flag. This actual crop has **30,227 pixels with both clear and cloud-shadow bits set**. The eight selected points have no relevant cloud/shadow flags and no radiometric saturation, but their aerosol quality was not assessed: `SR_QA_AEROSOL` was not acquired. State that limitation. Either assess that small QA file after telling Chad its source/purpose/size, or keep the omission explicit and avoid claims that the readouts are fully quality-screened. No bulk reacquisition is needed for this review.
5. Negative reflectance outputs are nonphysical atmospheric-correction results, not evidence of negative reflection or a demonstrated physical explanation for this particular scene. Keep signed source values and disclose clipping, but add USGS's aerosol/water correction caveat. Water being dark in NIR/SWIR is useful general physics; it does not validate the correction at those pixels.
6. ST_QA is the producer's estimated uncertainty, not a proven error bound or independent accuracy test. Label it that way; use about one decimal place for the user-facing temperature/uncertainty, while retaining native DNs and more precise derived values in records. Include relevant USGS thermal caveats: cloud proximity/shadows, emissivity/vegetation adjustment and small-target blockiness. Do not imply that the 30 m grid or a 60 m display creates 30/60 m independent thermal observations.

**Acceptance:** rev 2 states the masks, aggregation, defaults, failures and scientific limitations explicitly. A small retained-data calculation should confirm the block counts and eight-point flags under the chosen policy. No page build required.

## R2 — Pin the display grid and actual crop

All source bands are registered; the unresolved part is the proposed display and marker mapping.

- Source crop: 1,651×2,183 native pixels, outer UTM edges x=250035…299565, y=−3807585…−3742095.
- Saved 2×2-mean picture: 825×1,091 pixels. The code drops the final native column and row: 3,833 native pixels in total. Its actual outer edges are x=250035…299535, y=−3807555…−3742095, with 60 m cells.
- State the final dimensions, pixel-edge transform and common displayed extent, and derive masks and marker coordinates from those exact values. Do not stretch the smaller picture over the full native crop extent or place markers by linear interpolation in the geographic bounding box.
- The geographic box was transformed into an enclosing UTM rectangle; it is not itself an exact lat/lon rectangle. Keep that distinction in the provenance. Preserve the actual EPSG:32634 negative-northing convention in processing rather than silently changing it to EPSG:32734.
- In the saved picture, **Robben Island is clipped by the top edge**. Either extend the crop north using the already retained scene and remeasure, or explicitly describe the partial coverage. My preference is the small northern extension; keep Cape Point and both sides of the peninsula.

**Acceptance:** a revised crop/transform contract and a simple marker-position check on the chosen picture, including the exact cell centre/footprint and the half-pixel convention. No new satellite source needed.

## R3 — Separate trial sizes from the proposed deliverable

The 684,022 B total is correct for the four saved trials. It is not yet the cost of the proposed display:

- All four saved WebPs decode as RGB with **no alpha**; missing channels were encoded as zero. The proposal promises transparent fill. Natural colour has **64** 60 m blocks with fill in any contributing channel, NIR **8**, SWIR **3**. The cited three B4 fill blocks do not describe all natural-colour missing pixels.
- The measured thermal trial is grey; the proposal specifies a sequential colour palette. That different rendering needs its own measurement.
- The QA overlay, final table JSON and complete first-open request total have not been measured. Four-view totals are also not an average per view: the largest current trial is 219,628 B; natural-colour first view is 213,930 B.

Correct the assessment's claims to identify these as trials and state the exact intended alpha/mask/palette rules. Use a representative offline trial to confirm the chosen design can fit the proposed cap; confirm the final runtime totals at preview. Include every automatically fetched file, including an initial quality mask, in first-open accounting. D8 can remain a provisional target.

**Acceptance:** corrected cost wording and representative measurements, without a feature build. Do not inflate the scope to restore arbitrary per-pixel readout.

## R4 — Repair and disclose the trial checksum manifest failure

`_source-data/signals-landsat/check-rev1/SHA256SUMS` lists itself with a stale hash:

- listed: `a14f94d2fd5fda270b5a62cb6d7a660ee8995f84ab77c37f1a096853b92bcdb4`;
- actual: `caffdfaa4d21f8779f42963b19234d208f2475367cd9c9443858b6648a44f440`.

The other **8/8 trial payload entries pass**, and the separate **13/13 source manifest passes**. This is a manifest-generation problem, not evidence of corrupted Landsat data. Preserve the old list, regenerate it excluding itself, verify every payload and record the correction. Keep the provider SHA-512 pins explicitly with future reproducibility evidence; a match boolean alone is not enough to authenticate a future builder's expected inputs.

## Other corrections, without expanding the work

- Identify which STAC supplies the nominal centre wavelengths. Official USGS SR metadata currently says B5 **0.86 µm**, B6 **1.60 µm**; the assessment quotes **0.87 / 1.61** from the mirror. Either cite that mirror provenance explicitly or use a consistent producer convention and recompute the illustrative centre frequencies. Neither rounded centre is the full spectral response. NASA band ranges remain the useful physical labels.
- Keep the eight places, but use “Sea off Cape Point” for that sea pixel. Muizenberg's sample is land/sand: its 37.8 °C is not the sea or a current surf-temperature report. Show the sampled pixel/footprint rather than implying an entire named place has one temperature.
- The numeric-grid size test measures nine complete layers sampled by stride. It does not prove that every possible per-pixel design is too large. A named-place table is still a sensible first-chunk choice; no alternative grid implementation is requested.

## D1–D8 recommendations for Chad

| Decision | Recommendation |
|---|---|
| D1 Product/date | **Yes:** retained Landsat 9, 175/084, 25 Nov 2025. One overpass, proven source identity, all four physical views. Keep it plainly historical. |
| D2 Area | **Keep the peninsula-wide scope**, including Atlantic and False Bay; extend the north edge enough for the whole Robben Island if feasible within the retained scene. Pin and remeasure the final crop. |
| D3 Views | **All four**, natural colour by default. Explicit RGB band assignments for the two false-colour composites; fixed thermal palette and physical colour bar. |
| D4 Resolution/format | **60 m WebP q90** for display, with correct missing-data transparency. Numerical readouts always come from retained source values. Keep 100 m native thermal sampling visible. |
| D5 Readout | **Eight named places**, with selected-pixel markers and values for all bands. Temperature/uncertainty around one decimal on screen; precise records underneath. Rename the Cape Point sea sample and identify Muizenberg as land. |
| D6 Grid | **Native scene UTM grid**, explicit transform and orientation. No extra geographic reprojection for this chunk. |
| D7 Sentinel/radar | **Defer both** to separate assessments. The single Landsat comparison already fulfils this first chunk. |
| D8 Caps | **30,000 B module / 260,000 B first open as provisional targets**, with the default picture, table and any mandatory QA image counted. Return measured totals before asking Chad to accept any increase. |

These are recommendations, not Chad's decisions or a build/release approval. Correct the assessment and return rev 2 for a focused recheck; reuse unchanged source and numerical evidence.

## Sources and review limits

Primary sources checked: USGS Level-2 science-products and QA-band guidance, USGS public-domain/reuse statements, NASA spectral-band table, USGS Collection 2 Known Issues, the USGS science product guide v4 and the two exact LandsatLook STAC item pages. The known-issues page was read directly in the browser after search retrieval failed. The 2022 guide is supporting documentation, not a claim that v4 is the latest guide; current product metadata and current USGS guidance govern the selected 2025 scene.

- https://www.usgs.gov/landsat-missions/landsat-collection-2-level-2-science-products
- https://www.usgs.gov/landsat-missions/landsat-collection-2-quality-assessment-bands
- https://www.usgs.gov/landsat-missions/landsat-collection-2-known-issues
- https://www.usgs.gov/landsat-missions/landsat-collection-2-surface-temperature
- https://www.usgs.gov/faqs/are-landsat-data-cloud-still-considered-be-within-public-domain
- https://science.nasa.gov/mission/landsat/spectral-bands-and-applications/

Independent scripts, source-pin extracts and full results are preserved separately. No broad regression or live-manifest rerun was warranted. No new Landsat source files acquired, no preview/runtime/device/accessibility/bfcache testing, no independent field accuracy validation, and no independent repeat of Claude's full candidate-scene search, Sentinel product checks, GIBS capability parse or Microsoft terms reading. Those latter findings remain Claude's evidence and do not block this bounded Landsat route.
