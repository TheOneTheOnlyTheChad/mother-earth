# C1 D15 pilot — independent GPT review

12 December 2026, 08:02:13 SAST · GPT for Chad. Reviewed head `703852fcdcaf8ce7643a9497c8c340718e3732cb` on `signals-c1-assessment`; main remains `dc14c9b0297a93db4e74a92027b59f41c82ad618`.

**PASS for the five-file pilot method and bounded findings. I support D4(a), the remaining 55-file private acquisition, and D6(a) as a display policy, with the qualifications below.** This is not source-use clearance, permission to send a message, a website-build go or production approval. Chad has said he agrees with Claude's recommendations if GPT also agrees; this review supplies that recommendation and the precise scope for his relay.

## Fresh independent evidence

- GitHub confirms one nine-path docs/records commit after `b3be6f51`, with no served path or image added. The pilot report, three public evidence files, and the filed GPT rev 2 review/ZIP match their exact remote Git blob identities (six matches).
- Read the five private FITS originals directly from the Mac in memory; saved no FITS copy, pixel array, image or full header dump. Independently verified **8,133,120 B total**, all five SHA256 identities and MD5 equality with the previously retained server ETag list. This verifies the files against Claude's retained server metadata; I made no new NOAA HEAD request.
- Independently verified **CHECKSUM and DATASUM for every one of the 15 HDUs**, all pass.
- Independently parsed the empty primary, compressed-image extension and source-filename table. Selected spacecraft/channel/window/quality/algorithm metadata agree with the public CSV; each source table contains three exposure files. All pilot DEGRADED/EMPTY flags are false.
- Local NumPy/Astropy/Pillow are unavailable. For an independent numeric path I used a narrow Python standard-library decoder for the actual **GZIP_2, NO_DITHER, row-tiled float32** files, following the FITS compression convention and official Astropy codec description. It reverses byte shuffling and applies per-row ZSCALE/ZZERO, rounding to float32. The tool is review-only, asserts that exact format, and is not proposed as the production builder.
- Recomputed finite/nonpositive/nominal-threshold counts, maxima, valid 2×2 means, aperture populations, percentiles and clip fractions. The 714,340-pixel population and all five invalid/clip counts agree with Claude. L = 0.01580394906923175; H = 355.12299224111604 (less than 5e-10 from Claude's recorded H, a floating-point interpolation difference). High clipping is exactly **47/142,868 pixels at 10:04** and **25/142,868 at 10:16**; zero for the other pilot frames.
- Viewed all five full-disk fixed-range frames on the private sheet, all five fixed-range native-region crops, and the three high-range core crops. No private image is included in the saved review/evidence.

## Findings and limits

The images support proceeding with an **illustrative** pairing: the later compact bright region and extended structure are visible in a plausible time sequence. At the inspected scales I saw no obvious seams, duplicated features or missing blocks. Straight streaks are visible. Their cause is not established by this review; descriptive wording is appropriate. This is not proof of correct HDR weighting or physical brightness, effective resolution, absence of subtle artefacts, or usability of the uninspected 55 windows.

**Timing correction is supported.** DATE-OBS/DATE-END and the source tables place exposures about 8–28 seconds into these five windows. The 10:04 exposure span falls inside the selected 10:04–10:05 XRS peak bin. Carry that exact header-based span, replacing the guide-based 01:20–01:40 assumption. Confirm all remaining windows individually rather than extrapolating a constant offset.

**Narrow the saturation claim.** No decoded composite pixel reaches its file's stated SAT_THR. This does not establish that no input CCD exposure saturated; the composite combines exposures, and the calibration warning still applies. Prefer “no composite pixel reaches the file's nominal saturation threshold” over an unqualified “no detector saturation.” Likewise say that the later compact bright core is not apparent in the two early sampled images, rather than proving there was no flare anywhere on the Sun.

**Use exact intervals for time offsets.** In §4, the start of XRS bin 10:06 lies roughly 1.5–1.9 minutes after the exposure span, but the entire 10:06–10:07 average spans a larger separation (roughly 1.5–2.9 minutes). Prefer the two exact labelled intervals; any relative offset must state whether it refers to the bin start or whole bin.

The experimental/archival-status header comment is a quality/stability caveat. It does not itself establish an additional reuse prohibition or cancel the separate ReadMe ambiguity. Keep D4 unresolved until the chosen source-use route is completed. Do not infer a licence conclusion from the comment.

## Recommendations for Chad

| Decision | GPT recommendation |
|---|---|
| **D4** | **Ask NCEI first, as proposed.** Prepare the draft for Chad to review. No send is authorised here. Describe Mother Earth as his personal control centre and foundation for building other things, non-commercial, temporarily accessible during development with access to be restricted later. Ask specifically about hosting downscaled/display-processed composites while raw FITS stay private, with credit/citation/source links. Mention the affected date/product and known quality issue accurately. Keep contacts and correspondence private. |
| **D3/D13** | **Support full four-hour acquisition privately:** retain the five verified pilot files and acquire only the other **55**, **89,156,160 B**. This makes 60 files / 97,289,280 B total. Verify each new file and audit all frames; availability is not usable coverage. Return the full-acquisition/audit results for GPT before a website-build go. |
| **D6** | **Support the fixed global 99.99th-percentile clipping policy.** It retains contextual legibility, with explicit per-frame clipping disclosure and no radiometric interpretation. Recompute L/H from the complete final accepted/non-withheld set, then freeze one mapping for every frame. Do not freeze the five-frame pilot's numerical H now, and do not autoscale each frame. Re-audit whether the final clipping conceals the intended structure; raise that to Chad if it does. |

The proposed source-use question and acquisition can proceed independently within their separately authorised scopes. Public image hosting remains gated by D4. No XRS source retrieval is included: the separate 346,913 B re-release check remains at/after 18 Dec on Chad's go.

## Carry before any website build

Apply the pilot's corrections to the assessment, including one not explicitly listed in its §7: **the primary HDU is empty**. The builder must read the `COMPRESSED_IMAGE` extension (HDU 1 for these files), verify its logical image type/shape and the source table, and fail on an unexpected layout. It must not continue to assume primary-HDU data.

Pin DIAM_SUN aperture/coordinate handling and the north-up row flip; preserve exact exposure spans and boolean DEGRADED flags. Preserve the prior review's withheld-index schema, latest-minute/return rules and held-decode resource-bound proof. Keep the revised byte budgets provisional and measured. No existing deadline, source-use or review gate is relaxed by this pilot PASS.

No new pre-acquisition documentation loop is required. File this review/evidence unchanged, record Chad's choices, prepare the unsent provider draft and perform only the separately authorised remaining acquisition/private audit. Come back with results before implementation. All other SIGNALS work, limits and owner decisions carry unchanged; Unified Workspace stays parked.

## Evidence and scope

Evidence ZIP: independent narrow decoder/checker, numerical output and identities, and the public pilot packet only. **No FITS, renders, full headers, private clause extract or provider contacts.** The diagnostic maximum values in the numeric output are nominal file values under the known calibration warning, not physical measurements for display.

Primary technical sources used only to check the decoding method:

- [NASA/HEASARC CFITSIO compression documentation](https://heasarc.gsfc.nasa.gov/docs/software/fitsio/c/c_user/node41.html): GZIP_2 byte ordering.
- [Official Astropy Gzip2 codec source](https://docs.astropy.org/en/stable/_modules/astropy/io/fits/hdu/compressed/_codecs.html): gzip decoding followed by inverse shuffle.
- [FITS tiled-image compression convention v2.3](https://fits.gsfc.nasa.gov/registry/tilecompression/tilecompression2.3.pdf): NO_DITHER scaling and image/table structure.

Fresh GPT work is described above. NOAA's known-issue scope and source-use wording remain carried from the assessment/recheck and Claude's privately preserved extraction. No new source acquisition, browser UI test, live manifest execution, full implementation suite, contact, merge or deployment by GPT. Claude's cloud cleanup and remaining Mac-only storage are his reported operations, not independently audited cloud filesystem claims.
