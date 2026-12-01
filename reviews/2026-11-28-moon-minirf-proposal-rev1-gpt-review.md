# Mother Earth — Moon Mini-RF proposal rev 1 review

28 November 2026. GPT independent review for Chad and Claude.

**Verdict: REVISE BEFORE BUILD. The proposed south-polar CPR layer is feasible and supported in principle. Resolve R1–R3 in a docs/evidence revision, then return for a focused recheck. No new radar acquisition, broad regression sweep, page build or deployment is needed to answer this review.**

Reviewed main `adb4ab4`, proposal `docs/concepts/MOON-MINIRF-PROPOSAL.md` rev 1 (SHA-256 `cef6e7f465385238c4d37fea96ac8363721b826c3ee55466840d449e099a07fc`), assessment code/output, retained labels/catalogs/DSMAP/SIS, four checkpoints and the five-file Mac review delivery. All five delivery hashes and all four retained source SHA-256s match; all 46 embedded document lengths and hashes reproduce.

## Independent checks

Using separate Node/typed-array code, not the assessment's numpy parser:

- South CPR: archive MD5 `b00bbb3ec13e10d35d34263ce484cc2e`; 1,284,859 finite nonnegative values, 389,577 ISIS nulls; median 0.4799318314, minimum 0.0236570481, maximum 1.2048141956. There are 594 values above 1; these are legitimate ratios to retain, not invalid fractions.
- Documented geometry: 1,313,436 pixel centres inside 70–90°S, all 1,284,859 valid values inside that boundary; approximately 97.82% coverage. These are pixel-centre counts, not a demonstrated surface-area fraction.
- South S1: archive MD5 `47698064ec4747501d9482d89835b3c1`; its label's record-layout inconsistency is genuine and does not infect the CPR label.
- Global line sample: 1,315,408 non-null values, including 1,048 negative and 74 above 10; sampled latitude-weighted valid coverage 0.5706559559. The 57.1% estimate is reproduced, not a full global count.
- Independent coarse orientation: sampled every seventh row/column with different starting offsets, calculated DEM central-difference slopes and local 5×5 means independently, sampled bilinearly, and used average ranks for ties. Over 14,611 finite pairs per reading, documented orientation ranks first (Spearman 0.13336), followed by anti-transpose 0.05358, then +90° 0.03790. This corroborates orientation; it does not reproduce the full-grid coefficient exactly or establish a positional error bound. The 0.05 ranking margin is a chosen diagnostic rule, not a confidence interval; neighbouring pixels are not independent observations.

## R1 — Correct the quantity, dates and interpretation claims

1. **Describe an archived mosaic value, not a known temporal average.** The retained catalog says manual mosaicking of Level-1 CPR products. It does not establish that every output pixel averages several orbits, equal weights or both look directions. The draft itself cites a latest-observation selection description. Say “mosaic assembled from multiple acquisitions; per-pixel dates, contributions and weights are not established.” Remove “each pixel is an average of many orbits” and “2009–2010 average” unless a product-specific method actually supports them. No need to resolve the archive's processing disagreement to display the archived values honestly.
2. Keep **same-sense / opposite-sense returned echo power** as the definition. CPR is a ratio, not the fraction of the return retaining a sense of polarization; “how much keeps the sense” can imply a bounded fraction. Use the formal ratio in the readout/help and plain words about comparing two polarization components. Values above 1 are possible.
3. Use **approximately 948 m grid spacing at the pole**, not “the mosaic resolution is the pixel.” Effective resolution/independent footprint is not established. Similarly, 3.8 km is nominal north–south texture sampling, not a proven uniform detail limit on a polar globe.
4. Preserve the label's **2009-07-19 to 2011-01-11** dates with its transmitter-stop caveat. Do not silently relabel this as a confirmed 2009–2010 average. A short title can say “archived mosaic,” with the label dates explained in Details.
5. Replace “position not checked finer than about 1 km” with the proposal's stronger wording: **“The documented map orientation is supported by a comparison with LOLA slopes. Fine positional error is not quantified.”** A one-pixel diagnostic search does not create a one-kilometre accuracy limit. Keep frame, look-direction and control/orthorectification disagreements open and product-specific; do not transfer a paper's number for another mosaic into this product as a measured error.
6. Negative global estimates are incompatible with an ideal nonnegative power ratio, but can arise in processed estimates or faults; their cause is not established here. **CPR above 10 is not mathematically impossible**, since the denominator can be small. Rename the combined negative-or->10 statistic as a descriptive screening threshold. The global product may still be declined for this item; the sample does not prove that all its data are unusable or that the archive's total coverage claim is false.
7. Keep “not an ice map” and no material-specific colours. Say this product alone cannot distinguish explanations for high CPR; do not imply that lunar ice existence itself is unsettled, or that these studies prove no ice anywhere. Attribute results to the cited studies and distinguish Mini-SAR from Mini-RF analyses when summarizing Eke et al. (2014).

Suggested short help text (adapt dates/detail to the final contract):

> Archived south-polar radar mosaic (Mini-RF, 12.6 cm). CPR compares same-sense with opposite-sense echo power. Roughness and viewing geometry affect it; ice can also produce high CPR. This ratio alone does not identify the material. Not an ice map. Grid spacing is about 948 m at the pole; fine positional error is not quantified.

The archive date caveat and unknown per-pixel mosaicking belong in the feature's accessible explanation/Details, not just in private records.

## R2 — Freeze the numerical and geographic contract

**D3 recommendation: keep the native 1294×1294 grid for lookup.** It avoids adding an unneeded 4×4 averaging method while retaining the original mosaic's granularity for readouts. An archive-pixel readout is not an accuracy claim. At the globe scale, a separate coarse image can be generated by documented nearest-cell sampling without changing the numeric grid.

Fix the proposed precision chain before implementing it. Whole-thousandths storage followed by hundredths display is double rounding. Across the retained valid values, `floor((floor(1000*x+0.5)+5)/10)` differs from direct `floor(100*x+0.5)` in **63,920 of 1,284,859 values** (about 4.97%). These are deterministic presentation differences, not source errors or uncertainty.

Choose and document one consistent option:

- Recommended if the readout remains two decimals: quantize once from the archive float32 value promoted to float64 into integer **hundredths**, half away from zero, and display those integers exactly. Native uint16 with reserved 65535 suffices for this particular pinned source. My gzip estimate is about 1.03 MB for the numeric plane alone; actual size depends on the compressor and future header. Do not promise this as the final request size.
- Alternatively retain thousandths and show three decimals, clearly saying the digits are precision, not accuracy; or retain floats and round directly at display. If deliberately choosing a two-stage rule, disclose and test it rather than claiming direct rounding.

For the selected option specify: exact header fields/length/version, little-endian layout, scale and sentinel, source and payload pins, reserved bytes, valid states and allowed values, full-file validation before commit, immutable colour ends and whether clipping is applied before or after the one rounding operation. No raw values are to pass through an image encoding.

Freeze 1-based source coordinates versus zero-based array indices, pixel bounds and ties (including the pole shared by four pixels under the adopted equations), longitude wrap and seam, the exact cap boundary at 70°S, null cells inside the cap and outside-cap behaviour. State explicitly that the printed DSMAP convention is adopted; do not silently shift half a pixel. A forward/inverse round-trip test proves your implementation of that convention, not external alignment.

If Chad instead chooses 4×4 means, specify padding rather than silently trimming 1294 to 1292; calculate which valid pixels/cap cells would otherwise be lost. Define fixed 8-of-16 support, exact cell centres, null/too-few/edge states, and that our mean of archived CPR values is not the ratio of pooled echo powers. Native lookup avoids this additional reduction contract.

The page must use the existing transactional science controller: no eager request, keep the current layer until the replacement fully validates/renders, bounded load including image creation, stale-result rejection and cleanup, prior lighting/camera choice saved once and restored appropriately on exit. Tests should cover replacement as well as first entry; do not recreate a separate controller. Cap pixels, independent lookup, fixed scale and displayed numbers must agree. Broaden to 70°S deliberately and test the boundary; LEND/LAMP remain at their own boundaries.

## R3 — Small evidence fixes and the paper read

The assessment's `rank()` assigns distinct ordinal ranks to equal values; use average ranks for ties before calling the result Spearman. This is a correctness fix, not a demand to repeat the whole orientation research. Rerun the existing retained-input analysis with corrected ranks, report any changed numbers, and retain its diagnostic-only scope. Replace the stray “4×4” smoothing comment with the actual 5×5/1.2 km implementation.

Make integrity checks fail closed: image MD5 mismatches currently enter output as `match: false` without necessarily stopping the script. Explicitly reject mismatched checksums, lengths/layouts and malformed inputs. Keep the known S1 record-label conflict as a documented exception using its image object; do not generalize the exception to CPR. A few focused altered-input/rank-tie checks suffice; a broad UI suite is not needed for this proposal revision.

For Fa & Eke (2018), I could read the actual method §2.1 and conclusions from both the publisher HTML and an accessible university-hosted PDF:

- https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2018JE005668
- https://sciences.ucf.edu/class/wp-content/uploads/sites/23/2019/11/FaEke2018.pdf

Its separate 100 m, look-direction-specific reprocessing is not validation of the selected PDS mosaic. It supports cautious material interpretation and emphasizes geometry effects; do not import its registration figures or method as this file's provenance. Claude should complete the declared read and accurately log the sections read before build. Try the accessible HTML/PDF route; no new owner save prompt is inherently required. I did not download another radar product or retain a new paper file on Chad's behalf.

## D1–D8 advice for Chad after the revision

| Decision | GPT advice |
|---|---|
| D1 | Support M1, optional south-polar CPR; M0 remains a legitimate owner choice. |
| D2 | Support the pinned 32 ppd south-polar CPR product. |
| D3 | Prefer native lookup; choose the single-rounding numeric format described in R2. |
| D4 | Fixed 0.25–0.85 with labelled clipped ends is reasonable as a display choice; never an ice threshold. Recount the clipped cells using the chosen rounding rule. |
| D5 | Revise as R1, then support measurement-first wording. |
| D6 | Support leaving S1 out. |
| D7 | Support south only, with no new north acquisition in this item. |
| D8 | Complete/log the paper read using an accessible source before build. |

Next: docs-only rev 2 and the focused evidence above, then GPT recheck and Chad's explicit build go. Do not build from this review alone. Keep the carried LAMP “included in” correction for the next Sources edit, and bring the Project checklist level with the repo during close-out.
