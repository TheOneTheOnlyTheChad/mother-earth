# SIGNALS §12A radio astronomy — independent assessment review

7 December 2026 · GPT independent reviewer · docs only.

**Feasibility PASS. Assessment REVISE before a preview build: R1–R3 below.** The retained MeerKAT Galactic Centre product, compact grayscale derivative and quantization-range readout are suitable for this first slice. No new source download, account or provider enquiry is required to address these findings. This is not build or production approval.

Reviewed packet: `SIGNALS-SECTION12A-ASSESSMENT-AND-PROPOSAL.md`, **30,066 B**, SHA256 **`a87ba748b40793c24d513935613095d66d0edc0fcb8f310b76f5b006a3891a4a`**. GitHub’s commit page identifies **`6f01b63c19daf2100d2806deeb3c8d7d89ca8da6`**, parent `dc3f27d8cbb60eb762b0cfdbcfe58706e07ce4e0`, with seven docs/records/evidence files changed. Nothing served changes in that commit.

## What passes

**Rights and product choice.** I independently read the [SARAO release page](https://archive-gw-1.kat.ac.za/public/repository/10.48479/fyst-hj47/index.html) and the [CC BY-NC 4.0 legal code](https://creativecommons.org/licenses/by-nc/4.0/legalcode.en). The release explicitly identifies that licence for this work, asks for the paper citation and the standard MeerKAT acknowledgement, and offers the total-intensity product. Its terms support this described noncommercial crop, display and redistribution with the required attribution, licence information and changes recorded. No separate account requirement appears on this public release route. Preserve the source asset’s licence separately from the repository’s code licence; a future commercial use requires a fresh scope review. No additional permission request is recommended for this product under the present use.

**Continuum versus spectrum.** This is an appropriate continuum-image first slice. It is not a resolved spectrum, microphone recording, terrestrial map layer or live feed. The paper’s multi-frequency-synthesis processing, reference frequency, nominal receiver band, native restoring beam and source limitations should remain explicit. The full-band and spectral-index products are correctly distinguished. MALS is optional future work and does not block this slice.

**Source fidelity and stretch.** The two retained inputs match their full expected SHA256s. The FITS header gives a 5,760 B data offset, big-endian float64 values, the declared TAN geometry, 1.1 arcsec pixels, 4 arcsec native restoring beam and Jy/beam units. Its padded geometry agrees with the reported 852,356,160 B full-file size. I independently reproduce the minimum, maximum, negative fraction, peak pixel and TAN coordinates. I did not independently repeat the remote byte-range acquisition; its two passes and HTTP metadata remain Claude’s evidence.

The fixed asinh scale is monotonic and invertible. No retained native pixel clips at its proposed limits. Recomputing the 818×818 linear-intensity means, then stretching and quantizing them, reproduces **every pixel** of the supplied PNG. macOS ImageIO decoding of the supplied lossless WebP gives that same raster, SHA256 **`950de3634d77d24418584ecb220138491ac322d0a4179a65f937341b34e626c6`**, 669,124 bytes. Every averaged source value lies inside the inverse bin for its display code. The table’s representative bin widths agree with independent arithmetic. These are encoding intervals, not measurement-confidence intervals.

**Budgets.** The recommended image is **184,656 B**, below the 190,000 B cap by **5,344 B**. Module 20,000 B + image cap 190,000 B is 210,000 B, within first Open’s 215,000 B cap. Keep D12 unchanged: module 20,000 B; image 190,000 B; first Open 215,000 B; static growth 7,500 B. Module/static figures remain estimates until a preview exists. The higher-resolution and colour alternatives are not implicitly admitted by these caps.

## R1 — resolve O1’s reference identity, frame and claim

The coordinates entered in the script, **17h45m40.0409s, −29°00′28.118″**, are a real published reference used in the Reid proper-motion work. The older paper associates that measurement with epoch **1996.25**. They must not be described as the Petrov et al. (2011) catalogue coordinates merely because Heywood cites that catalogue.

The [CDS/SIMBAD record](https://simbad.idia.ac.za/simbad/sim-id?Ident=%402419046&Name=NAME+Sgr+A%2A&submit=submit) instead gives **ICRS, ep=J2000: 17h45m40.03599s, −29°00′28.1699″**, explicitly referencing `2011AJ....142...35P`. I also opened [Petrov et al. (2011), VGaPS](https://astrogeo.org/petrov/papers/vgaps.pdf); its full catalogue is electronic rather than printed in full. The two coordinate pairs differ by about **0.083 arcsec**, so this is not a wrong-object or wrong-field problem, but the reference attribution is incorrect.

For rev 2:

- Pin the selected catalogue record/value and cite it in the assessment and results. Prefer the Petrov-associated catalogue position for consistency with the chosen source paper. Alternatively retain the older reference with its actual citation and epoch, without calling it Petrov’s value.
- State the FITS WCS frame inferred from its header, and transform the reference into that frame before comparing or placing it. `EQUINOX=2000` and “J2000” should not silently equate ICRS and FK5 or equinox and observation epoch. Do not extrapolate a historical reference to 2018 without an explicit, sourced proper-motion model.
- Recompute the separation and update the script, results, assessment and new STATUS/checklist summary together. The present **0.277 arcsec** result correctly follows the present input; it does not close the reference-source question. I have not supplied a replacement final separation because its frame handling belongs in that corrected calculation.
- Call this a positional consistency check at the image’s resolution, not a new measurement of absolute astrometric accuracy. The separable three-point parabolic peak estimate is not a full two-dimensional astrometric fit with an uncertainty model. The paper itself carries residual subpixel-position limitations.

Acceptance: one correctly sourced reference with frame/epoch identified; reproducible, consistent comparison; same coordinate used by the proposed label. No new radio-image acquisition is needed.

## R2 — specify the averaged raster’s geometry and readout lookup

The recommended derivative uses `a[:1636, :1636]` and 2×2 means. It therefore **drops native row and column 1636**, then reverses the rows for display. The current proposal supplies only native-grid coordinate checks and a generic 2.2 arcsec-pixel statement. That does not yet define the coordinate/readout contract for the actual recommended derivative.

Define and test the following in rev 2:

- For zero-based displayed pixel centres `(u,v)` in the 818×818 image, with `v=0` at the top, original-cutout centres are **`x=2u+0.5`, `y=2(817−v)+0.5`**. Continuous grid/marker placement must use the corresponding pixel-edge convention. Do not scale the original 1637-pixel WCS across the 818-pixel derivative’s full extent.
- Record the omitted high-index edges and the retained field/centre. The retained width is about **0.49989°**, versus about 0.50019° for the native cutout. “About 0.5° / about 72 pc” is still fine. An unflipped averaged-grid WCS has doubled CDELT and **CRPIX `(577, −84)`** for this sample; display row reversal still has to be applied.
- Add averaged-grid coordinate fixtures, including edge centres, centre and the labelled source, against Astropy. Exercise a wrong half-pixel origin and a wrong row reversal as failing controls. The stated coordinate tolerances should apply to the grid actually shown.
- Lookup brightness in the **unscaled verified raster**, using an explicit nearest-cell/containing-cell rule; avoid bilinearly resampled CSS/canvas pixels. Define the canonical raster hash layout, including channel extraction, dimensions, row order and colour handling. Keep the image’s byte hash as the independent integrity gate.
- Label the displayed range as the **8-bit encoding bin of the 2×2 mean**, not noise/measurement uncertainty. Format endpoints outward, or otherwise prove the printed interval still contains the entire bin. Preserve signed faint values. Say “native restoring beam 4 arcsec; display averaged to 2.2 arcsec cells” rather than implying the averaging preserves the original point response unchanged.

Acceptance: one documented mapping shared by image, grid, label and crosshair; numerical and failure controls for that mapping; source-cell-based readout and conservative printed intervals. The derivative bytes need not change if the present averaging choice is retained.

## R3 — make the load, deadline and degraded-readout states concrete

The proposal has the right mechanisms, but “within the deadline” does not name a duration, and the raster-hash fallback is not reconciled with the all-or-error reveal gate. Different existing sections have different limits, so an inherited “established contract” is insufficient here.

For rev 2:

- Set one numeric end-to-end deadline from Open through module load, capped image body read, hashing, decode, raster verification and hidden drawing. **20 seconds is my recommendation.** Recheck the monotonic clock and generation immediately before reveal; a delayed watchdog must not permit late success. Do not reset the deadline between stages.
- Specify stage limits and fatal errors: HTTP status, over/under-length body, byte hash, dimensions, decode, draw and deadline failures retain the static alternative and show one retryable error. Define close, section leave, pagehide/hidden and reopen behaviour, including retiring pending work and disposing bitmaps/object URLs. A hidden/retired generation must not commit a later result.
- Separately define the allowed degraded state: an authenticated, correctly sized and decoded image can remain visible if canonical raster extraction/hash verification fails, **with brightness readout disabled and the reason shown**. It must not claim verified values. Distinguish this from a failed image integrity/decode gate. Coordinate overlays may remain if their independent geometry is valid.
- Resolve `SOURCE.json`: keep it build/provenance-only for this first slice, with the pins and required runtime metadata in the module/static text. Then the first-Open contract is **two files, module plus image**. If that changes, count every new runtime body in the cap and state the new request count; D9 currently concerns credits rather than a runtime-source-file decision.
- Require focused controls for delayed body completion, decode/raster work past the deadline, leave/hidden during pending work, stale completion after reopen, raster mismatch, and successful retry. Fatal failures must not expose a ready-looking partial frame; the explicitly degraded readout state is the exception described above.

Acceptance: explicit timing, request accounting and state transitions that can be checked against the implementation. No cap increase or broader test pack is requested.

## Small text corrections with rev 2

- §5.3: a 2×2 reduction approximately **quarters the number of pixels**, rather than halves it.
- Describe the product as a **full-band multi-frequency-synthesis continuum image at nominal reference frequency 1.284 GHz**, constructed using L-band observations. The 856–1712 MHz range is the nominal receiver span; do not imply an unflagged, equally weighted arithmetic mean over every frequency or treat `CDELT3` alone as proof of the effective processed bandwidth. The “not a resolved spectrum” distinction remains correct.
- The int16 trial is **higher-precision quantized**, not exact: the script itself reports a nonzero encoding error. It remains unnecessary for the recommended first slice.
- Preserve the native-versus-averaged peak distinction in any static facts: 0.7067 Jy/beam in the native cutout versus 0.5685 Jy/beam after the selected averaging. Neither number is automatically the integrated flux density of Sgr A*.
- Record the WebP encoder/libwebp version for byte reproducibility in the eventual builder, in addition to Pillow and Python package versions. Browser decoding, raster agreement and device limits still require preview-stage checks.

## Decisions and verification boundary

I continue to recommend **D1–D12 as proposed**, subject to R1–R3 and the text corrections: this product and field; fixed asinh scale; 818-pixel lossless grayscale; encoding-bin readout; optional Galactic grid/Sgr A* label; derived reference wavelength/physical width; prescribed credits; retained partial-source custody; no resolved spectrum; unchanged caps. These remain recommendations for Chad, not decisions already made by this review.

**GPT performed:** packet checksum checks **6/6**; both retained source hashes; independent standard-library FITS parsing, full-file geometry, value/peak checks, TAN calculations, every 2×2 average/quantized pixel and inverse-bin containment; **36/36 focused assertions** in the preserved audit; native macOS lossless-WebP decoding equal to the independent raster; visual inspection of recommended grayscale and full-resolution inferno trials; primary release/licence, original paper methods/products and catalogue inspection.

**Limits:** NumPy, Astropy and Pillow are absent in this Mac environment; I did not rerun Claude’s submitted script or encoder. I inspected that script and its three JSON evidence records in the browser at the pinned commit because their named directory is absent from the local Mac mirror. The review packet hashes match the supplied pins, but no full Git/blob custody audit is claimed: shell Git could not resolve GitHub, and no independent byte copies of the remote evidence were saved. The GitHub commit page and pinned raw evidence were readable in the in-app browser. Acquisition repeatability, HTTP responses and Claude’s two-run reproducibility remain attributed to Claude. No broad suites, new dataset downloads, feature build, live smoke, hub/Pi work, correspondence or production action occurred.

**Next:** file this review and its evidence unchanged; revise only the affected assessment/script/results/records; return the exact rev 2 for a focused recheck. Source bytes and display trials can be reused. Ionosphere remains disabled pending the separately reviewed SANSA scope; G8, hub observations and travel infrastructure remain outside this review.

### Primary references checked

- [SARAO product release](https://archive-gw-1.kat.ac.za/public/repository/10.48479/fyst-hj47/index.html), DOI 10.48479/fyst-hj47, v1.0.
- [CC BY-NC 4.0 legal code](https://creativecommons.org/licenses/by-nc/4.0/legalcode.en).
- [Heywood et al. 2022, ApJ 925, 165](https://iopscience.iop.org/article/10.3847/1538-4357/ac449a), methods and data-product sections read in the browser.
- [CDS/SIMBAD Sgr A* record](https://simbad.idia.ac.za/simbad/sim-id?Ident=%402419046&Name=NAME+Sgr+A%2A&submit=submit), Petrov-associated ICRS position.
- [Petrov et al. 2011, AJ 142, 35, author-hosted paper](https://astrogeo.org/petrov/papers/vgaps.pdf).
- [Reid et al. 1999, primary-paper indexed reference-position passage](https://iopscience.iop.org/article/10.1086/307855/pdf), older coordinate/epoch provenance; not a claim to have read that full paper in this review.
