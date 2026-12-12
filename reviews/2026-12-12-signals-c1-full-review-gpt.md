# SIGNALS C1 — full private acquisition and display review

12 December 2026 · GPT independent review for Chad

Candidate: `e0760a211f88358b74afcd5e2c4ec86d8079664a`, branch `signals-c1-assessment`.
Main independently observed unchanged: `dc14c9b0297a93db4e74a92027b59f41c82ad618`.

## Verdict

**PASS — retained file integrity, full-set numerical mapping calculation and bounded visual audit. REVISE — proposed final display freeze.** No website build, publication, download, contact or release approval is conveyed.

The approved 99.99th-percentile mapping was implemented correctly, and the lost bright-core detail was correctly raised to Chad. Chad now prioritises faithful recorded structure and minimal manipulation. Do not freeze that mapping merely because it was previously approved under the pilot evidence. Keep its record, but return a private comparison of fixed global display choices before the revised D6 decision.

## Independent checks

- Read the review request, full results, corrected pilot results, three public evidence files and private draft enquiry directly on the Mac.
- GitHub confirmed the candidate and its parent `703852fcdcaf8ce7643a9497c8c340718e3732cb`. The one-commit comparison contains ten paths, all records/evidence; no served image or code changes. Five public packet files match Git blob IDs at the candidate. The prior pilot review and ZIP identities remain as previously issued.
- Private source directory: exactly 60 FITS files, **97,289,280 B**, sixty distinct MD5s. All SHA256 values match the public list and the identical private `SHA256SUMS-60`; every MD5 matches the original retained listing ETag. This is a check against retained identities, not a fresh NOAA request or server authenticity guarantee.
- Independently parsed all files with the narrow Python standard-library GZIP_2/NO_DITHER decoder used for the pilot. All **180 HDUs** pass both CHECKSUM and DATASUM. Image dimensions/row-tile layout decode correctly. Selected per-frame header values, nonfinite/nonpositive counts and nominal saturation-threshold counts match the supplied table. Three input source filenames are present per file. The primary is empty, the image is in HDU 1, and HDU 2 contains the source table.
- Recomputed all sixty 2×2 means and the 1.10 solar-radius aperture population, **8,572,080 samples**. L = **0.014231356270611287**; H99.99 = **110.22343499296167**. Per-frame low/high clipping counts and invalid-block counts reproduce the CSV exactly. The CSV's IMG_MAX is a header keyword, not an exact maximum of the decompressed quantised pixels; the decoder records the latter separately.
- Independently checked source-window exposure spans and the retained source naming cadence. Use each frame's actual DATE-OBS/DATE-END interval, including subsecond drift; never extrapolate one pilot interval to all files.
- Viewed the private full-disk sheet, all-sixty region-crop sheet and six-window core comparison. At these displayed scales the sequence is coherent and the existing fixed display hides internal bright-core structure. No obvious gross seams, missing blocks or duplicated features were apparent. This does not certify every pixel, radiometry, HDR weighting, streak origin or subtle artefacts.
- Private full-render archive hash matches Claude's `f677910507a5f1fe94c5bca9f2c122cd551a20dffc605a1ac680da9fd283c702`. No source files or private renderings were copied into this public-safe review evidence.

## D6 — preserve structure with a consistent display

These are extreme-ultraviolet measurements, not an ordinary visible-light photograph. Showing them already requires a choice of intensity-to-screen mapping. A documented monotonic logarithmic mapping is appropriate for inspection, but does not repair NOAA's calibration/compositing fault or make brightness quantitatively reliable. Astropy's official documentation distinguishes interval selection from the display stretch; those are presentation operations, not new measurements: https://docs.astropy.org/en/stable/visualization/normalization.html.

Independent full-set results:

| Fixed global upper bound | H in stored input units | Frames with pixels above H | Worst clipped aperture pixels |
|---|---:|---:|---:|
| 99.99th percentile | 110.223435 | 18 | 168 |
| 99.995th percentile | 200.988342 | 10 | 89 |
| 99.999th percentile | 552.819993 | 6 | 32 |
| Maximum accepted aggregated aperture value | 2480.972260 | 0 | 0 |

**Recommendation:** prefer the full-set maximum as the first candidate for a faithful default, subject to inspecting a private rendering. It removes deliberate upper-end clipping in this accepted aperture, with no per-frame adjustment. Claude reports quiet-disk display levels of 39, 33 and 29 for 99.99th, 99.999th and maximum; those levels were not independently reconstructed here. The maximum is an observed value, not a claim of a calibrated physical maximum. It still involves log compression, aggregation, 8-bit quantisation and the existing lower cut. Zero upper clipping does not mean lossless imagery.

Ask Claude for one compact private comparison of **99.99th, 99.999th and full-set maximum**, using identical L, log formula, aperture, orientation, output dimensions and encoding settings. Each choice must use one mapping for all sixty frames. Include full disks and matching core crops at quiet, early-brightening, peak-core and late-arcade times; include the 10:12 worst case. Inspect at the intended display scale and retain per-frame clipping statistics. The existing lower row uses each crop's own range: it demonstrates available structure, but is not evidence of how a fixed 99.999th or maximum sequence will look.

Do not add sharpening, local contrast, denoising, AI restoration, invented colour structure or frame-by-frame exposure balancing to solve this issue. If the full-range result needs brighter midtones, propose one modest, fully specified global stretch and show it privately before freezing; do not silently change multiple processing steps. Retain the untouched FITS files and version the chosen transform. Re-audit all frames on the selected mapping and make clear that display intensity is illustrative.

The existing lower 1st-percentile cut also discards dark variation and should remain disclosed. No recommendation here authorises silently removing it or changing the aperture. Preserve the 1.10-radius corona rather than interpreting “full disk” as permission to mask to 1.00 radius.

## Corrections before the next review

1. **Timing claims:** describe 10:00 as the first clearly bright main-event kernel in these sampled SUVI images, not the physical start of the event. The already retained XRS JSON records the X5.1 start at 09:49, peak at 10:04 and end at 10:17. A large image difference is consistent with the event; it is not independent proof of a real change without compositing artefacts.
2. **Use existing XRS evidence:** no new download is necessary to compare these images with the already shipped curve. Local `assets/signals/solar/goes18-xrs-20251111T0800-240m-R1.json` (SHA256 `119e0586557610016713a3cae954c35ce625b41e502a9bb966dfc25270cd35ca`) contains the M1.4 start 08:02, peak 08:09, end 08:13. Temporal overlap with the 08:08–08:20 image brightening is supportable; attributing that particular spatial brightening to the event remains unconfirmed. Do not download replacement XRS data now. The separate at/after-18-Dec byte-identity gate remains.
3. **Draft enquiry:** the draft accurately presents project purpose, temporary accessibility, derived-image proposal and the two source concerns. Change its sign-off to **Ta / Chad** as recorded in USER-PREFERENCES. Replace “cropped to the solar disk” with the actual 1.10-radius aperture, including the near-limb corona. Keep D4 unresolved, choose/verify the recipient with Chad, show the final draft and send only on his explicit word. The experimental-product note is a quality/stability caveat, not an additional inferred reuse prohibition.
4. **Acquisition overrun:** the retained scientific payload passes. The twice-fetched 55 files exceeded the named go; the error is disclosed and must not be represented as an authorised transfer. Claude records Chad's later duplicate-cleanup instruction. I have verified the final source folder and archive, not all Downloads/cloud deletions or the transfer log independently. Future acquisition uses one identified job with a durable completion record; after timeout check existing job state and browser download prompts before any retry, and establish whether an individual request already completed. Do not fetch another complete set to resolve uncertainty.

## Limits and gates carried

The present visual audit supports illustrative use assessment only. NOAA's known post-21-May-2025 units/compositing issue remains applicable and unresolved. No brightness comparisons or quantitative radiance claims follow from the clean files or consistent display mapping. “No composite pixels at the nominal threshold” says nothing about saturation of the underlying exposures.

No private images, raw FITS, full headers, contact addresses or enquiry text are in the public-safe evidence ZIP. Raw files/renders remain on the Mac. D4 source-use decision remains open. No email was sent. No website build or release, new XRS download, full live verifier or deployment was performed by GPT. The C4 served-manifest pins and prior pre-build lifecycle/index/resource conditions remain in force. All other SIGNALS items/owner decisions and the parked Unified Workspace remain unchanged.

Return the revised D6 private comparison and concise record corrections for focused review. This review is sufficient to retain the complete acquisition and avoid any further SUVI download.
