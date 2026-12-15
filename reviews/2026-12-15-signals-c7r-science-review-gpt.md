# SIGNALS C7 radar §8 science checks — independent review

15 December 2026 (SAST) · GPT.

**Candidate:** `9485fba5ff697446a6c915108e3413a9137873c2` on `signals-c7radar-assessment`. The packet report, r1 script (36,688 B, SHA256 `1dfb5f5df00f40ef26da107156dfb33d28fe2d575c2482036dc887d475279883`) and cloud JSON are byte-identical to the files at that candidate.

**Verdict: acquisition integrity PASS; area kernel and supplied visual checks PASS within the stated limits; processing interpretation REVISE, science/size HOLD remains. No preview go.** The report correctly retains the frozen-rule holds and records no numerical defer trigger. Do not simply waive the VH difference or raise the caps before addressing the positive-only averaging issue below.

## What was independently checked

- Read the complete script, report and cloud JSON. The three r1 files in the packet's SHA256SUMS match. Its two listed run0 files are absent from the Mac packet; GPT retrieved them from the exact Git candidate and retained them with their hashes. The omission does not prevent this review, but a packet check should report it rather than claim all listed files are present.
- Read-only hash check of **all 14 actual Mac input files** against the reviewed acquisition list: sizes and MD5/ETags match; all six metadata SHA256 pins match. Acquisition journal has **14 verified outcomes, zero non-verified outcomes**, measured and charged bodies both **414,752,512 B**. No new acquisition was performed.
- Extracted the exact C_SRC string without importing/executing the full science script; compiled it in GPT's reviewer folder. Independent fixtures pass: known 1800/600/900/300 m² overlaps, rotated diamond quarters, the same test translated into large UTM coordinates, unequal linear powers in two polarisations, and **200 rotated/translated conservation cases** (maximum absolute error 4.06×10⁻⁸ m² in those fixtures). This supports the footprint-clipping and weighted-sum kernel. It does not independently recompute the full crop.
- Reviewed Python source classification, averaging/denominator, reason ordering, grid, Landsat surface classes, seam statistic and phase-correlation rules. The implementation follows the frozen positive-only contract. The run0 precision/tie corrections are sensible; the 10⁻⁶ m² reason comparison is negligible relative to a 3600 m² cell.
- Inspected all six seam zooms, both full seam strips, both q80/lossless comparison sheets, both full q80 decoded images and the combined red exclusion/low-clip image. Preserved all 15 supplied renders with SHA256 hashes.
- Consulted primary ESA/SNAP guidance, the Sentinel-1 noise-calibration authors' paper, and an identified provider engineer's CDSE support reply. Sources below.

## 1. Noise-floor reading: plausible, with an important correction

The reported pattern is consistent with weak cross-polarised water returns after thermal-noise subtraction. The Sentinel Hub processor engineer states that results ≤0 after noise reduction are returned as zero, including where dataMask indicates data. ESA explains why noise subtraction can produce non-positive estimates. These support the **mechanism**, not a measured per-pixel noise floor or an independent wind/calm-water diagnosis for this scene.

Use wording such as **“non-positive noise-corrected return, consistent with a weak signal near the noise floor”**. Do not equate it with missing coverage, zero physical scattering, a measured −40 dB noise threshold, or verified calm/wind conditions. The combined red render also includes low-clipped *valid* cells, so it cannot by itself prove the exclusion distribution.

The existing output gives **381,154 non-positive VH source cells**, but combines exactly-zero and negative values. Record the separate zero / negative / nonfinite counts by tile, polarisation and MASK class before deciding how to interpret them. The reported 15,664 extra VH exclusions include **15,662 non-positive reasons and two shadow reasons**, so “all extra cells have the non-positive reason” would be inaccurate. Of the difference cells, 15,624 are Landsat-QA water, one land and 39 mixed/cloudy; that is strong pattern evidence, not a direct current-water/noise measurement.

## 2. Required method correction: positive-only averaging is censored

**This concerns the previously accepted contract itself; GPT accepted it and now corrects that judgment.** The C clipping kernel is not the problem. In source classification, P≤0 is excluded **before** accumulation; WP and the denominator then contain only positive source values. Near the noise floor, that computes a mean conditional on being positive and can overstate the spatial mean.

An independent synthetic fixture through the actual kernel demonstrates it: equal areas with values 0.0002 and 0 are retained at f=0.5; the positive-only mean is 0.0002 while the inclusive linear mean is 0.0001—**3.0103 dB higher**. This is a mathematical demonstration, not a measured 3 dB scene bias. The Sentinel-1 noise-calibration paper explicitly warns that discarding non-positive denoised samples increases positive bias; the SNAP averaging guidance warns against clipping them before averaging.

The effect is not confined to the 1.67% held exclusions. The JSON reports **199,237 displayed VH cells with f<1**, about **21.63% of displayed VH cells**. Some partial coverage also reflects shadow; that total is not a measured count of noise-biased cells. VV has only 93 non-positive source cells in the read windows, but its treatment should be covered by the same scientific rule rather than declared entirely unaffected.

**Bounded next action:** write an explicit method amendment before reprocessing. Preserve finite zero-valued observations in the linear numerator/denominator where the provider MASK says valid, and evaluate the log domain **after** the spatial mean. If actual negative estimates exist, specify their handling from the denoised product semantics/primary guidance; do not silently discard them or fabricate a positive floor. A non-positive aggregate gets an honest nonnumeric/unavailable reason. An upstream zero-clipped product does not permit reconstructing lost signed values or claiming an unbiased true return.

Keep geometric/nodata/shadow validity distinct from log-display validity, and define how the valid-share population/reasons map onto that distinction. Retain the existing 5%, 1%, registration and size limits unless Chad explicitly changes them; show old versus amended results. The seam statistic takes log values of individual positive source samples: keep that domain restriction explicit even if zero becomes valid for linear aggregation. Add mixed positive/zero (and, if present, signed) unequal-area fixtures. No new download, arbitrary noise threshold, interpolation, noise reconstruction or new processing chain is requested.

Current §8.2 HOLD remains until the amended interpretation/method is reviewed and Chad decides. A noise-floor explanation alone is insufficient to certify the current readouts as an unbiased area mean.

## 3. Seam and registration

**Seam visual PASS for the supplied r1 renders.** I see no obvious tile-wide brightness step, geometric discontinuity or straight join at the indicated seam. This agrees with the reported seam medians below their controls: VV 1.237 versus 1.324 dB, VH 1.285 versus 3.722 dB. This is inspection of supplied renders plus source/JSON review, not an independent crop-wide numerical rerun.

The registration implementation and saved windows support the recorded **10.6066 m relative diagnostic**: 20 windows, 13 confident and 12 consistent, median corrections −7.5 m east / −7.5 m north. It stays below the 60 m trigger, and the code applies no shift. Keep this as a cross-modal diagnostic on selected clear-land windows, not absolute geolocation accuracy or a guarantee for every pixel. No new tuning is requested.

## 4. q80 visual quality and caps

**q80 visual PASS for the supplied inspection material.** The city/road/coast structure remains readable; fine speckle is smoothed, but I see no disqualifying banding or severe blocking at the supplied scales. This approves suitability as an educational display, not scientific extraction from lossy pixels. Numbers must come from the derived numerical data, not decoded WebP. Final composition over the page's exclusion underlay still needs preview checking.

The frozen caps still fail for VH: **271,118 B > 240,000 B**, and reasons **16,852–17,632 B > 8,000 B**. VV fits at q80 (234,252 B; reasons 1,762–1,819 B). Do not recompress beyond the allowed ladder or turn an excluded value into measured zero just to shrink a file.

**One implementation guard needs correcting:** the script writes `reasons_within_cap: false` but does not add a HOLD for an oversized reasons PNG. Currently the separate VH view-size hold masks that omission. Add the reasons-cap HOLD and a focused over-limit control so it still stops if the view later fits or its cap changes.

Recommend settling the averaging amendment first, then measuring the affected outputs once. Any later owner-approved VH cap increase must also account for the second-view and reopen totals, not just the picture's individual cap. Dropping VH remains an owner scope option, but is not needed merely to avoid reviewing this scientifically bounded correction.

## 5. Display ranges

For r1, **VV −23.72…+1.98 dB and VH −40.71…−7.01 dB** are correctly recorded as the prescribed rounded p0.5/p99.5 styling ranges, with approximately 0.5% clipping per end. They are acceptable as *r1 styling*, with visible separate scales. Equal shades across the two pictures do not mean equal dB, and VH's lower end is not a measured sensitivity limit.

**Do not freeze these as final until the averaging treatment is settled.** Recompute the affected ranges/clipping under the amended contract, keep the old ones in history, and freeze the new ones before preview. This is required data-method follow-through, not discretionary contrast tuning. The strict all-nine-Landsat-QA-cell land/water grouping is a conservative styling diagnostic; it does not establish water state 33 hours later.

## Limits and recommendation

The reviewer environment has no NumPy/rasterio/pyproj/scipy/Pillow. No full raw-scene decode/reprojection, percentile/seam/registration or WebP encoding rerun was performed. Raw file hashes, the standalone C kernel fixtures, numerical consistency, source code and supplied images were independently checked as described. Claude's matching Mac/cloud runs are carried evidence, not GPT reruns. No private source file was modified; no preview or production action ran.

**Recommended next:** retain the current results and held status; prepare the narrow sign/zero diagnostic and method amendment, add the missing reasons-size guard, and return that proposal for focused review/Chad's decision before revised processing or preview. Existing acquisition and radar feasibility approvals remain valid. This does not reopen the broader programme or authorise provider contact, new acquisition, preview, merge or deployment.

## Primary sources

- ESA SNAP Thermal Noise Removal guidance (especially clipping before averaging): https://step.esa.int/main/wp-content/help/versions/13.0.0/snap-toolboxes/eu.esa.microwavetbx.sar.op.calibration.ui/operators/ThermalNoiseRemoval.html
- Recchia et al. (2025), *Generating Accurate De-Noising Vectors for Sentinel-1: 10 Years of Continuous Improvements*, §3 denoising discussion and §4: https://doi.org/10.3390/rs17203474 (HTML https://www.mdpi.com/2072-4292/17/20/3474, especially paragraphs beginning “A final note…” and “To avoid radiometric biases…”).
- Provider engineer Marko Repse, CDSE forum reply dated 23 July 2026, on zero after noise reduction; separate support reply has broader claims not required for this review: https://forum.dataspace.copernicus.eu/t/sentinel-1-grd-process-api-sub-noise-water-pixels-returned-as-exactly-0-0-with-datamask-1/5341
