# Sun step 2 — release-input validation and proposal review

30 November 2026 · GPT independent review

**Verdict: REVISE before a build go or final image-treatment choice.** The archive-input identities check out, and the plasma averaging calculation reproduces. A real processing defect invalidates the claim that the examples apply the documented EUVI bias subtraction. The record also overstates what the sampled no-data responses establish.

No build, production action, bulk acquisition or provider contact is authorised by this review. Moon remains closed. Sky and Tides remain outside the first implementation.

## Reviewed identity and actual checks

Package: `/Users/chadobie/Documents/Mother Earth/_review/sun-step2/`.

- **22/22 package sums pass.** SHA256SUMS: `6a26ca8911e47539175fb9d3b107e4daaef08c754c3d76f39be4f1e3512251b8`.
- Proposal rev 1 SHA256: `12a26150fe33efa25f2ba6a6bc8da78ba1baf77fe25f291296a943d519bc32ad`.
- All four entries in the imagery retained-input sums pass, including the EUVI transfer tar and both extracted FITS files. The Parker response tar sum passes; all five response bodies match the byte sizes and SHA256 values in its MANIFEST.
- Read the proposal, both new calculation scripts and outputs, source metadata and NOAA SRS 153; visually inspected all four PNG examples.
- Reran `plasma_hourly_check_3.py` unchanged on this Mac's Python 3.9 using retained S1 and the exact archived SPC CSV. Four hours reproduce, with identical structure/counts and floating-point differences no larger than 2.04e-9 in the reported numerical quantities, including temperatures. A deliberately altered SPC input is refused with a nonzero exit.
- Independently inspected the retained FITS headers and the exact instrument-selection condition in the imagery script. I did not run SunPy/reproject here; those dependencies remain absent. No full reprojection reproduction is claimed.
- This is a hash-identified local-package review. The claimed GitHub main identity `85247d1` was not independently byte-authenticated in this review.

## R1 — high: EUVI bias removal is never executed; regenerate dependent evidence

In `evidence-a/assess_sun_a_3.py`, line 58 tests:

```python
if 'euvi' in f.lower():
    d = (d - float(hdr['biasmean'])) / float(hdr['exptime'])
else:
    d = d / float(hdr['exptime'])
```

Neither `20120601_000530_n4euA.fts` nor `20120601_000530_n4euB.fts` contains `euvi`. Both take the else branch. The generated processing description nevertheless says their bias was removed.

The actual retained headers give BIASMEAN 725.277 DN for A and 689.432 DN for B. Relative to the stated processing, the current arrays retain offsets of approximately **90.616 and 86.097 DN/s**, respectively. This directly affects dark-region contrast, overlap normalization, clipping and the examples Chad is being asked to choose between. The output's non-null EUVI saturation entries also agree with the else branch having run.

**Required correction:** select the processing by validated instrument metadata or an explicit pinned input table, fail on unknown instruments, and add a numerical check proving that a known EUVI value passes through bias subtraction and exposure normalization. Merely testing a filename match is insufficient. Rebuild all four examples, masks, coverage statistics, overlap estimates and orientation evidence affected by the corrected arrays; replace their hashes and measured sizes together. A correction can introduce non-positive samples under the existing `stack > 0` rule, so do not assume the previous mask is unchanged.

**Gap handling must be deliberate:** the current mask additionally discards non-positive values after processing. Such a sample is not automatically an unseen direction. Specify whether it is retained as a low display value or withheld for a documented processing reason, and distinguish that reason from geometric noncoverage. Preserve genuine unsampled regions.

The four supplied examples cannot currently support a final D3 appearance choice for the claimed processing. Visually, ex1 offers stronger per-image contrast and ex2 flatter EUVI panels, but this comparison must be repeated after the correction. Ex4's source key remains a useful concept.

## R2 — high: O2's no-data conclusion exceeds the queried intervals

The retained responses establish:

- **24 Dec 11:00–12:00:** the queried SPC L3 product returns HAPI status 1201, no data.
- **22 Dec 12:00–14:00:** 1,013 records, ending at 12:13:00.408708480; the final row has flag 1 and fill values for both queried density fields.
- **24 Dec 11:00–11:10:** the L2 response contains an out-of-range row dated 22 Dec 12:13:00.408708480 and no in-range row.

These do **not** establish that the entire 97-hour COHO gap has no L3 records, that quality rejection contributes nowhere in it, that the L2 archive ends on 22 December, or that 26 December 14:00 is a **full** valid source hour. The restart was not sampled. An anomalous out-of-range L2 response especially needs cautious interpretation.

**Required correction:** keep the robust chart wording **“SPC plasma values unavailable in this hourly product”** for all missing COHO rows. State the source-archive no-record findings only for the actual sampled intervals. Withdraw the blanket “not records rejected as bad” conclusion and the unverified “first full valid hour” claim. No further acquisition is required if the conclusions are narrowed this way. Exact cause remains unestablished, which Chad explicitly allowed.

“About 13 minutes of source records before the gap” is supported as an observation of the sampled edge hour. Do not turn it into a verified continuous exposure duration or count for every plasma variable: the edge query contains density/flag fields only. Keep that partial-hour disclosure and the unknown minimum-sample rule visible.

## R3 — medium: orientation evidence supports coarse consistency, not an offset bound

The NOAA comparison is useful: nearby EUV peaks at the five spot-region locations support a gross orientation check, while the weaker plage case 1489 is explicitly unlocated. It is not an independent precision registration measurement.

The phase-correlation result is **one estimated shift over an overlap**, with zero-shift correlations 0.113–0.216 and best-shift correlations only 0.290–0.414. The largest fitted longitude component is 1.582 degrees. That is not an upper bound on displacement of individual structures, on all join segments, or on the physical registration error. The AIA/B fitted two-component shift has magnitude about 1.67 degrees even before considering those limitations.

**Required correction:** replace “offsets within/at most 1.6 degrees” and “a limit” with the actual component estimates and a statement that local registration accuracy is not bounded by this check. Do not shift images to force agreement. Rerun after R1, with a simple known-shift control establishing the correlation routine's sign and recovery. The present orientation controls test latitude reflection and a 180-degree longitude displacement, not east/west reflection; either narrow the “no mirror” claim or add that control. C2/C3 comparisons remain possible corroboration, not a requirement to expand into a new survey.

## R4 — medium: complete the rights gate with direct sources and applicable-use wording

An acknowledgement is not by itself a reuse/retention grant. The supplied section does not yet document the archive/derived-product conclusion it declares met.

I independently found and read the **STEREO copyright notice**, which expressly supports non-commercial use of images/data without express authorisation and requests instrument credit: https://stereo-ssc.nascom.nasa.gov/gallery/copyright.shtml . This is stronger direct evidence than “no restriction found.” Record it, its access date and the intended retained-original/derived-texture use. SECCHI's open-data/processing page is also relevant: https://stereo-ssc.nascom.nasa.gov/instruments/documentation/secchi/data-analysis.shtml . No need to read the whole management plan merely to satisfy a ceremonial gate.

The SDO page does support non-commercial imagery use and its requested credit. It also contains Rules of the Road concerning browse products and value-added products, including PI notification wording: https://sdo.gsfc.nasa.gov/data/rules.php . Record the relevant clauses and explain their applicability to this personal, non-quantitative derived visualization instead of reducing the page to a copyright/credit sentence. Distinguish permission to display from a scientific-calibration endorsement. Do not contact anyone on this review's authority; if a concrete unresolved obligation would require contact, return that finding for Chad's decision.

This is a documentation correction using actual source terms, not a finding that the chosen images cannot be used.

## R5 — medium: make the implementation contract cover masking, loading and time boundaries

The overall file split, offline pinned assets, unchanged collector, separate image/trajectory dates and Tides byte-rebuild protection are sound. Tighten these points before the proposal becomes the build contract:

1. **Two required imagery files:** texture plus mask must validate as a compatible pair before reference imagery is committed. Define the plain fallback for missing/corrupt/wrong-sized mask as well as image failure. Set categorical mask sampling and enforce gaps after filtering so JPEG/bilinear colour cannot bleed into unsampled areas. Ex3 currently computes edges involving the default source ID of gaps, then dilates colour into unsampled pixels. Keep seam annotations clipped to valid data, and distinguish coverage boundaries from instrument joins if either is shown.
2. **Asynchronous mode changes:** define a bounded total load/validation/preparation deadline, late-result rejection on mode change, cleanup ownership and retry behaviour. Add behavioural checks for delayed image/mask completion in both switch directions, partial failure, and expiry while recent mode is hidden or loading. Preserve recent-mode expiry against wall-clock changes. These follow the shared globe work's established failure rules.
3. **Historical cursor:** define UTC bin selection for every 10-minute slider stop, valid/missing/partial values per series, and the exact **27 Dec 00:00** endpoint. The existing trajectory includes that endpoint (721 samples); the proposed 120 hourly records stop at the 26 Dec 23:00 bin. Do not silently select a nonexistent row or extrapolate. Also define current-mode behaviour and failure of the pinned measurement file while the orbit remains available.
4. **Scoped data window:** the proposed 22–27 December display legitimately excludes the 29 December gap. Say that explicitly; testing the retained ten-day input's second gap is different from claiming to display it. No window expansion is requested.
5. **Reproducibility and release:** pin offline dependency versions sufficient for byte checks, test the builders' wrong-input/mask/gap behaviour, and produce the reviewed served manifest before approval. Live expected hashes must come from that reviewed manifest, not a regenerated tree. Keep frozen candidate testing, separate narrow Animals maintenance and same-day baseline comparisons. Record actual bytes, request counts, graphics allocations and render observations with their platform limits; idle pausing remains deferred.

These are bounded contracts and tests for the proposed feature, not a request to implement it during this correction round.

## Supported B result and non-blocking wording notes

**O1: supported for the four tested 20 December hours.** Start-tag averaging using the joint valid-good fields reproduces velocity and density at the product's printed precision: worst velocity-component residual 0.04594 km/s and density residual 0.02730 cm^-3. The magnitude-of-mean-velocity interpretation agrees for ProtonSpeed. General flag counts and actual used counts are correctly distinct; the script filters valid `_gd` values, not simply `general_flag == 0`.

Do not state this as a proven reduction rule for every archive hour. The temperature experiment supports averaging per-record radial temperatures over the mean-speed-squared alternative, with its residual retained, but does not prove the exact constants, per-variable population or global reduction pipeline. In hour 02:00 there are 8,095 valid thermal-speed values versus 8,092 jointly valid records. Temperature remains excluded, so no extra temperature work is needed.

Minor corrections to incorporate with the revisions:

- The archive AIA header has DATE-OBS `00:06:09.22` and T_OBS `00:06:09.72Z`. The script's 38.39-second span uses DATE-OBS; explicitly name the chosen time convention instead of mixing it with T_OBS.
- “AIA does not limit a 2048 texture” follows only from disc-centre sampling. Foreshortening reduces available spatial resolution away from centre; the μ cut does not remove that. A 2048 texture is still a reasonable display choice, but no new resolution is created and this is not a demand for a larger acquisition.
- Fix the proposal's cross-reference: the implementation is in §5 and decisions in §6, not §4/§5.

## Return for recheck

Address R1–R5, regenerate the corrected imagery evidence from retained files, and refresh package sums. Keep O2 and O6 explicitly unresolved within their tested scope. Return the corrected examples before asking Chad to settle D3 and authorise a build. No production change is needed to close these findings.
