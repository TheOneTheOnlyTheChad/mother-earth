# SIGNALS section 12A, Radio astronomy: assessment and bounded proposal (rev 2.1: GPT R1–R3 closed, PASS at assessment level 7 Dec; §6.1 caption tidied; for Chad's decisions D1–D12)

7 Dec 2026 · Claude · docs only. No build, no page or hub change, no account, no provider correspondence, no production action. Times are UTC clock readings from tool output unless labelled (SAST = UTC + 2). **Section 12B (gravitational waves) is live and separate; nothing here changes it.**

- **Chad's go (7 Dec):** "let's take §12A radio astronomy next, as a bounded docs-only assessment against the original master spec and current checklist." It asks for:
  - one suitably reusable published/calibrated radio image or compact spectrum, MeerKAT preferred, with the actual product's access and redistribution terms established ("don't assume archive access establishes reuse permission");
  - telescope, target, observation time, frequency band, beam/angular resolution, intensity units, colour scale, sky coordinates, processing and limitations, with a continuum image kept distinct from a resolved spectrum;
  - the explanation, interaction, static fallback, affected files, failure handling and byte budgets, preferring a released science product that avoids a raw interferometric imaging pipeline;
  - exact files, purpose and sizes before any download; no account, provider enquiry, purchase, build, production change or hub work;
  - assessment, evidence, recommendations and decisions for GPT's review, with focused checks.
- **Download go (7 Dec):** Chad's "GO on the downloads" for the announced header (28,800 B) and a cutout of about 20 MB, capped at 25 MB.
- **GPT's review of rev 1 (`6f01b63`, packet `a87ba748…1a4a`), relayed by Chad (7 Dec):** feasibility **PASS**; assessment **REVISE** before a preview build:
  - **R1:** the Sgr A* reference in rev 1 was an older published position (Reid et al. 1999, epoch 1996.25), wrongly attributed to Petrov et al. 2011; pin the correct source, frame and epoch and recompute;
  - **R2:** specify the averaged 818 × 818 raster's geometry (half-pixel offsets, omitted edge row and column, row reversal), test coordinates on it, read brightness from verified source cells with conservatively rounded ranges;
  - **R3:** name the deadline (20 s recommended) through hashing, decoding and drawing; separate fatal image failures from the allowed image-visible/readout-disabled state; keep `SOURCE.json` out of runtime loading;
  - plus five text corrections. D1–D12 remain GPT's recommendations; fixed stretch and caps can stay.
  - Filed unchanged: `reviews/2026-12-07-signals-section12a-assessment-review-gpt.md` (15,416 B, `b0e8e185…c2de`, equal to the Mac copy) and `reviews/evidence/2026-12-07-signals-section12a-assessment-review-gpt/SIGNALS-SECTION12A-ASSESSMENT-REVIEW-EVIDENCE-2026-12-07.zip` (434,615 B, `c76765cc…e1aa`); all 10 MANIFEST entries matched by size and SHA-256.
- **Rev 2 scope:** docs and assessment evidence only. **No new download** (the retained source and the rev 1 trial files are reused; the trial files are byte-identical under the rev 2 script). No build, no broad tests.
- **Kept as they were:** ionosphere disabled (its private package untouched; GIRO/LGDC answered positively on 7 Dec, SANSA outstanding); the five hub observations uninvestigated; the OpenSky pause while Chad is away; no travel infrastructure work. The 12B G8 wording fix and the programme close-out are separate later steps.
- **Orientation reused (Claude, 6 Dec 17:38–17:39 UTC, this thread):** main `dc3f27d`; live 155/155 with manifest_ok against the §11 manifest `e9099b0c…200c`; ionosphere paths 404; hub 0.6.25. Not repeated for this docs-only work.

- **Evidence folder:** `reviews/evidence/2026-12-07-signals-radioastro-assessment/`:
  - `assess_gc_cutout.py` **rev 2** (19,275 B, `19427f4d…346b`): checks the retained files' SHA-256, parses the header, measures the cutout, writes the trial derivatives and `gc-assessment-results-rev2.json` (11,699 B, `bc63db8b…e480`). Two rev 2 runs: identical results JSON and trial files; the trial files are also byte-identical to rev 1's. Rev 1 of the script is at commit `6f01b63` (11,046 B, `d091b78c…b342`).
  - `gc-assessment-results.json` (6,827 B, `9ec4a51f…8455`): **rev 1 output, kept unchanged** (its Sgr A* block uses the misattributed reference; superseded by rev 2).
  - `source-discovery-2026-12-07.json` (3,276 B, `d9a99ece…08b1`): release pages, hashes, licence sentences, HEAD results, MALS finding.
  - `acquisition-and-retrieval.json` (2,308 B, `69611370…97e8`): the byte ranges, passes, times and hashes.
- **Mac review packet (not in the repo):** `~/Documents/Mother Earth/_review/2026-12-07-signals-radioastro-assessment/` holds rev 1 and the trial images (818 and 1,637 greyscale, inferno, lossy) as filed; rev 2 is in `_review/2026-12-07-signals-radioastro-assessment-rev2/`.

## 0. Bottom line

- **Feasible, recommended:** a single pinned display derivative of the **SARAO MeerKAT 1.28 GHz Galactic Centre mosaic** (Heywood et al. 2022; data release DOI `10.48479/fyst-hj47`, v1.0, issued 10 Jan 2022), cut to a 0.5° × 0.5° square around Sgr A* and the Radio Arc.
- **It is a continuum image, not a spectrum.** It is a full-band **multi-frequency-synthesis** total-intensity (Stokes I) image at the nominal reference frequency **1.284 GHz**, made from L-band observations (receiver span 856–1712 MHz, with flagged channels removed by the authors), brightness in **Jy/beam**, native restoring beam **4″**, **1.1″ pixels**. It does not resolve frequency.
- **Rights:** the release page itself licenses the products under **CC BY-NC 4.0**, asks users to cite Heywood et al. (2022) and to include the standard MeerKAT acknowledgement. Downloads were anonymous from SARAO's public DOI repository (`archive-gw-1.kat.ac.za/public/repository/…`). **The licence is a property of the released product, not inferred from archive access.** The SARAO archive account route in the spec is not needed and was not used.
- **No imaging pipeline:** the product is already calibrated, imaged, primary-beam corrected, mosaicked and astrometrically corrected by its authors. Mother Earth's processing is a crop (byte ranges of the released file), a fixed, declared brightness stretch, an optional 2 × 2 average and an 8-bit encoding.
- **Measured (§4):** the cutout has no blank pixels; brightness runs from −0.98 mJy/beam to **0.707 Jy/beam** at the native resolution (Sgr A*; 0.568 after the 2 × 2 average); the brightest pixel lies **0.24″** (0.22 native pixel) from the SIMBAD position citing Petrov et al. 2011, transformed into the header's FK5 J2000 frame: a positional consistency check at the image's resolution (rev 2, R1); 32% of pixels are negative (sidelobe and missing-spacing bowls, §3.4).
- **Proposed:** one lazy panel (Open → one WebP image with a labelled colour bar, beam and scale markers, an optional coordinate grid, one Sgr A* label, and a value readout shown as a range), plus static text and a facts table that say the same without the image. First Open **two files** (module and image), about **201 kB** with the recommended 818-pixel lossless WebP (§6, D4); a 20 s end-to-end deadline (§6.4).
- **Not chosen now:** a resolved spectrum. The only ready-made MeerKAT spectra found (MALS DR3 21-cm spectra) state no licence on their releases page, so reuse is not established (§7). The spectral-index map (a fit across sub-bands, not a spectrum) is a separate 1.1 GB product, deferred.

## 1. What was done, by evidence level

| Level | What |
|---|---|
| Read in full (browser pane, page text captured, page bytes hashed) | GC mosaic release page (`5ab26e18…4b05`, 6,230 B, 12:30:06 UTC); SMGPS DR1 release page (`bcae5d38…16b8`, 12:30:21 UTC); MGCLS DR1 release page (`fd26ae9d…63de`, licence and HI check only, 12:31:13 UTC) |
| Read in full (Chad's Chrome extension) | Heywood et al. 2022, ApJ 925, 165, sections 2–3 (observations, processing, data products), open access (CC BY 4.0 article text), from the IOPscience HTML (~12:33 UTC); MALS releases page (the pane refused it; WebFetch could not read robots.txt) |
| Server metadata (HEAD, no body) | the three GC files: sizes, `Accept-Ranges: bytes`, ETag, Last-Modified (12:30:11 UTC) |
| Downloaded on Chad's go (byte ranges only) | header bytes 0–28,799; a 1,637 × 1,637-pixel cutout (§2) |
| Computed (`assess_gc_cutout.py`, run twice, identical outputs) | header parse and size check; WCS; value statistics; indicative floor; Sgr A* peak and astrometric check; fixed-stretch display trials; readout precision; trial file sizes (§4–§6) |
| Discovery only (search snippets, not relied on) | SMGPS, MGCLS, MALS and HCG papers' data-availability statements |

Record: `reviews/evidence/2026-12-07-signals-radioastro-assessment/source-discovery-2026-12-07.json` (page hashes, licence sentences, HEAD results, times).

## 2. Retained sample (Mac `_source-data/signals-radioastro/`, never committed)

| File | Bytes | SHA-256 | What |
|---|---|---|---|
| `gc-stokesI-header-0-28799.bin` | 28,800 | `c34231d0…ed51` | first 28,800 B of `MeerKAT_Galactic_Centre_1284MHz-StokesI.fits` (the header ends in the second 2,880-byte block; data start at byte 5,760) |
| `gc-stokesI-cutout.bin` | 21,438,152 | `7bb7749b…aefe` | rows y = 5,434…7,070, columns x = 3,919…5,555 (0-based) of the 10,121 × 10,527 big-endian float64 image, concatenated row by row |

- **Route:** browser pane on Chad's Mac, same-origin `fetch()` with a `Range` header per row (`cache: 'no-store'`, 8 in parallel, up to 4 tries per row; none needed). Each row's offset is `5760 + ((y0 + i) × 10121 + x0) × 8`, length 13,096 B.
- **Integrity:** the header and the whole cutout were each fetched **twice**; both passes gave identical SHA-256 (header 12:39:32 UTC; cutout passes 12:40:07–12:40:22 and 12:40:22–12:40:34 UTC). Every response was HTTP 206 with the full file's ETag `"243351a1dc736c38c6df60cb2f1b6fea-163"` and Content-Range total 852,356,160 B. Saved through the pane's download (12:40:46 and 12:42:34 UTC), moved from Downloads into `_source-data`, re-hashed on the Mac: equal.
- **Limit:** the full file was not downloaded, so there is no whole-file SHA-256. The ETag is an S3 multipart tag, not a content hash Mother Earth can recompute from a part. The header's own geometry reproduces the server's size exactly (`ceil((5,760 + 10,121 × 10,527 × 8) / 2,880) × 2,880 = 852,356,160`), checked by the script.
- **Not downloaded:** the full 852 MB Stokes I file; `MeerKAT_Galactic_Centre_alpha.fits` and `…alpha-error.fits` (1.1 GB each); SMGPS tiles (gzip, 344–415 MB each).

## 3. Source, access and rights (checked 7 Dec 2026)

### 3.1 The product

- **Release:** "The 1.28 GHz MeerKAT Galactic Center Mosaic", version 1.0, South African Radio Astronomy Observatory, DOI `10.48479/fyst-hj47`; release issued 10 January 2022 (page text); file Last-Modified 10 Apr 2023 16:00:57 GMT (server).
- **Paper:** Heywood, I., et al. 2022, *The Astrophysical Journal* 925, 165, doi:10.3847/1538-4357/ac449a (arXiv:2201.10541). A SARAO public legacy survey.
- **Files offered:** total intensity (813 MB on the page; 852,356,160 B by HEAD), spectral index and its error (1.1 GB each; 8″).

### 3.2 Access

- Anonymous HTTPS from `archive-gw-1.kat.ac.za/public/repository/10.48479/fyst-hj47/`: no sign-in, cookie prompt or account step was met in the pane; HEAD and ranged GETs answered 200/206. The **SARAO data archive** (`archive.sarao.ac.za`, account required, per the spec's links) holds the raw visibilities and was not used.
- The container and Mac VM shells cannot reach the host (their proxies refuse it); only the browser surfaces can. This matters for a later build only for re-acquisition (§9).

### 3.3 Rights, credit and citation

- **Licence (release page, quoted because it is the licence statement):** "This work is licensed under a Creative Commons Attribution-NonCommercial 4.0 International License." The same sentence appears on the SMGPS and MGCLS release pages.
- **What CC BY-NC 4.0 allows for Mother Earth (Claude's reading, not legal advice):** copying and redistributing, and adapting (a crop, a stretch, a re-encoding, overlays), for **non-commercial** purposes, with attribution, a licence link and an indication that changes were made. It does not require recipients to hold accounts, and adaptations may carry another licence's terms only if compatible (BY-NC has no ShareAlike).
- **Fit:** Mother Earth is Chad's personal, non-commercial control centre (standing decision, 22 Nov), already carrying CC BY-NC 4.0 material (§9 Hermanus). Any future charge or commercial use needs a fresh review of this licence (as for GIRO/SANSA).
- **Credit asked by the page (prescribed wording, so quoted):** cite Heywood et al. (2022), and include "The MeerKAT telescope is operated by the South African Radio Astronomy Observatory, which is a facility of the National Research Foundation, an agency of the Department of Science and Innovation."
- **Not used:** SARAO's press-release renderings (separate images with their own credits). Mother Earth renders its own derivative from the FITS values.

### 3.4 What the authors say about the product (paper §2–§3, read in full; paraphrased)

- **Observations:** MeerKAT commissioning, L band 856–1712 MHz, between May and July 2018; 20 pointings (16-pointing hexagon plus 4 outliers), 60–62 dishes, about 7.2 h on target each, 144 h in total; 4,096 channels; full polarisation recorded (only total intensity released here).
- **Calibration and imaging:** reprocessed from raw data; PKS B1934−638 primary and 1827−360 secondary calibrators; self-calibration with spacings under 300 m excluded; wsclean multiscale cleaning, Briggs robust −1.5; model convolved with a **4″ circular Gaussian**, residuals homogenised to the same resolution; 1.1″ pixels; scripts published (Heywood 2020).
- **Primary-beam correction:** image-plane division by an azimuthally averaged beam model at 1,284 MHz; blanked where the beam gain falls below 0.5.
- **Mosaic:** linear mosaic of the 20 images with primary-beam-squared weights. **Deconvolution-limited, not noise-limited**; minor discontinuities can show at pointing boundaries.
- **No single-dish data were added**, so the shortest spacings are missing: very extended emission is not recovered, and negative "bowls" surround bright extended structure. (The cutout's 32% negative pixels are consistent with this; that link is Claude's reading.)
- **Astrometry:** early-commissioning timing and calibrator-position errors; the authors applied the median offsets against VLA images (R.A. −1.16″, Dec +0.53″) to the headers, noting sub-pixel errors may remain.
- **Their own display:** a dual colour scheme (linear grey for faint, square-root heat map for bright) for the full mosaic. Mother Earth's proposed scale is different and declared (§5).

## 4. What the measurements are (from `gc-assessment-results-rev2.json`; §4.1–§4.2 and §4.4 unchanged from rev 1)

### 4.1 Header (parsed from the retained bytes)

| Card | Value | Meaning |
|---|---|---|
| `BITPIX`, `NAXIS1`, `NAXIS2` | −64, 10,121, 10,527 | 64-bit floats; image width and height |
| `CTYPE1/2`, `EQUINOX` | `RA---TAN`, `DEC--TAN`, 2000 | gnomonic projection in J2000 equatorial coordinates |
| `CRVAL1/2`, `CRPIX1/2` | 266.366790598°, −29.2213778092°; 5,072.5, 5,265.5 | projection centre (astrometric correction already applied by the authors) |
| `CDELT1/2` | −0.000305556°, +0.000305556° | 1.1″ pixels; RA increases to the left |
| `CRVAL3`, `CDELT3`, `CUNIT3` | 1,283,895,507.8 Hz; 856,000,000 Hz; Hz | nominal reference frequency; `CDELT3` equals the nominal receiver span, but is not proof of the effective processed bandwidth (flagging and multi-frequency-synthesis weighting are the authors'; rev 2 wording) |
| `BMAJ`, `BMIN`, `BPA` | 0.0011111° (4.0″), 4.0″, 0° | circular restoring beam |
| `TELESCOP`, `BUNIT` | MeerKAT, `JY/BEAM` | |
| (no `RADESYS`) | — | with `EQUINOX = 2000` and no `RADESYS`, the FITS WCS default frame is **FK5, equinox J2000** (rev 2, R1) |

### 4.2 The cutout

- **Area:** 1,637 × 1,637 pixels, 0.500° on a side; centre RA 266.48356°, Dec −28.91959° (J2000) = Galactic l = 0.050°, b = −0.050°. Because the pixels are equatorial, the square is tilted against Galactic axes (corners at roughly l −0.29…+0.39°, b −0.39…+0.29°).
- **Values (Jy/beam):** all 2,679,769 pixels finite; min −0.000978, median 0.000281, 99th percentile 0.0352, 99.99th 0.160, max **0.7067** (Sgr A*). Negative fraction 0.317.
- **Indicative floor (Claude's measurement, not a published noise):** 1.4826 × median absolute deviation in 64 × 64-pixel boxes: quietest box 26 µJy/beam, 10th percentile 51 µJy/beam, median 205 µJy/beam. Because the image is deconvolution-limited and the region is full of emission, this is not a thermal noise and will not be quoted as "the noise" on the page.
- **Beam sampling:** 3.64 pixels per beam FWHM at full resolution; 1.82 after a 2 × 2 average.

### 4.3 Sgr A* positional consistency check (rev 2, GPT R1)

- **Reference:** the SIMBAD basic-data position of "NAME Sgr A*", **ICRS (ep = J2000) 17h45m40.03599s −29°00′28.1699″**, which SIMBAD attributes to **2011AJ....142...35P (Petrov et al. 2011, VGaPS)**, read in the browser pane 7 Dec 13:06:41 UTC (page 28,359 B, `e57f8582…4f8a`). Petrov's full catalogue is electronic; the SIMBAD record is the pinned value.
- **Frame:** the image header's frame is FK5, equinox J2000 (§4.1). The ICRS reference is transformed to FK5 J2000 with Astropy before comparison (+0.025″ in RA·cos δ, +0.019″ in Dec). **No proper motion is applied**; none is sourced here, and the image combines May–July 2018 data.
- **Peak:** brightest native pixel (0-based x 1,010, y 529 in the cutout; x 4,929, y 5,963 in the full image), separable three-point parabolic refinement: RA 266.4167492°, Dec −29.0078097° (FK5 J2000).
- **Result:** separation **0.24″ = 0.22 native pixel**. This is a consistency check at the image's resolution (4″ beam, 1.1″ pixels), **not** an absolute astrometric accuracy measurement: the peak estimate is not a two-dimensional fit with an uncertainty model, and the authors note residual sub-pixel astrometric limits.
- **Rev 1 correction:** rev 1 used 17h45m40.0409s −29°00′28.118″, which GPT identified as an older published reference position (Reid et al. 1999, epoch 1996.25), and wrongly called it Petrov's. It differs from the pinned reference by 0.051″ frame-aware (0.083″ if FK5 and ICRS are treated as one frame). Rev 1's 0.277″ followed that input.
- **Label:** the proposed Sgr A* label uses this same FK5-transformed reference (§6.3a).
- **Brightness:** 0.707 Jy/beam native, 0.568 Jy/beam after the 2 × 2 average; neither is an integrated flux density of Sgr A* (variable source, surroundings blended within the beam).

### 4.4 Derived numbers (labelled as derived on the page)

- Wavelength at the reference frequency: c / f = **23.35 cm** (vacuum).
- Physical width of the 0.5° square at the paper's stated 8.2 kpc distance: **71.6 pc** (small-angle). Applies only at the Galactic Centre's distance; foreground and background emission along the line of sight are at other distances.

## 5. Processing (proposed; all in `assess_gc_cutout.py` and, later, a builder)

1. **Crop** by byte ranges (§2). No resampling of the native grid; north up, east left (FITS row 0 is south, so rows are flipped for display only).
2. **Fixed brightness stretch (not data-adaptive per view):** t = asinh((S − S_min)/s) / asinh((S_max − S_min)/s) with **S_min = −1 mJy/beam, S_max = 0.71 Jy/beam, s = 2 mJy/beam**; no native pixel is clipped in this cutout. Colour-bar ticks at −1, 0, 1, 3, 10, 30, 100, 300 and 700 mJy/beam, at the stretch positions the script prints. The stretch is non-linear: the colour bar is the scale, and the page says so.
3. **2 × 2 mean** of native rows and columns 0–1,635 (818 × 818, 2.2″ cells), computed on linear intensity before the stretch. It **roughly quarters the pixel count** (rev 2 wording), omits native row 1,636 and column 1,636, and lowers the brightest value (Sgr A* 0.568 vs 0.707 Jy/beam). The page says "native restoring beam 4″; display averaged to 2.2″ cells", not that averaging preserves the point response.
4. **8-bit encoding** in a **lossless** WebP so that the displayed level can be inverted to its encoding bin (§6.3). Greyscale by default; colour is D5.
5. **Reproducibility:** two rev 2 runs gave byte-identical results JSON and trial files (Python 3.13.18, numpy 2.5.3, astropy 8.0.3, Pillow 13.0.0, **libwebp 1.6.0**); the builder will record the same versions.

## 6. Display contract (proposed, for decisions)

### 6.1 What is shown (one 12A panel, loaded only on Open)

- **Static (always, no image):** what MeerKAT is and where it is (the Karoo, Northern Cape; a terrestrial instrument site, kept separate from the sky position); what the image shows; telescope, survey, observation period (May–July 2018), band (856–1712 MHz), reference frequency, beam (4″), pixel, units (Jy/beam explained in one line), sky centre (RA/Dec and l/b), the 0.5° field and its derived 72 pc width, the processing steps, the limitations (§3.4) and the credit block. A facts table carries the same numbers; if it gives the Sgr A* brightness, it gives both 0.707 Jy/beam (native) and 0.568 Jy/beam (2 × 2 average) and says neither is an integrated flux density.
- **On Open:** the image (default greyscale), a labelled colour bar in mJy/beam with the stretch named, a 4″ beam circle and a 1′ scale bar, a one-line caption ("Historical continuum image from 2018 observations; not live. Brightness in Jy/beam at nominal reference frequency 1.284 GHz, reconstructed from L-band observations."), with the nominal receiver span (856–1712 MHz) and the multi-frequency-synthesis note nearby in the static text (rev 2.1, GPT recheck), and:
  - **Readout** on pointer, touch or keyboard crosshair: RA/Dec (FK5 J2000), Galactic l/b, and brightness shown as **the 8-bit encoding bin of the 2 × 2 mean** (for example "98.1 to 101 mJy/beam, encoding range of the 2 × 2 mean"), not as noise or measurement uncertainty (§6.3).
  - **Coordinate grid** toggle (off by default): Galactic lines every 0.1° (labelled), computed in the module from the header's projection.
  - **One label: Sgr A\*,** at the pinned SIMBAD/Petrov reference transformed to FK5 J2000 (§4.3), placed through the §6.3a mapping, off with the grid toggle. Other names (Radio Arc, Sgr A East, filaments) are left out of the first chunk rather than placed without a cited position.
- **Never:** a terrestrial map marker for the sky field; "live", "now" or "telescope feed"; sound from this image; any claim that colour means a frequency.

### 6.2 Separation rules

- Continuum image ≠ spectrum: the page states that each pixel is a full-band multi-frequency-synthesis brightness at the nominal reference frequency 1.284 GHz (rev 2.1 wording; was "band-averaged") and that no frequency information is shown.
- Measured values (from the FITS) vs derived numbers (wavelength, parsec width) vs Mother Earth's processing (crop, stretch, average, encoding) are labelled as such.
- The indicative floor is not presented as noise; the dynamic-range figure is not shown.

### 6.3 Readout (rev 2, GPT R2)

- **Lookup:** the containing cell (floor of the image-pixel coordinate, in the 818 × 818 raster's own pixels, independent of CSS scaling) of the **unscaled verified raster**; never a bilinearly resampled canvas or CSS pixel.
- **What is printed:** the 8-bit code's **encoding bin**, inverted through the fixed stretch, in mJy/beam, endpoints **rounded outward to 3 significant figures** and signed. Checked for all 256 codes (0 fail) and for all 669,124 averaged values (each lies inside its printed interval). Examples (mJy/beam): code 19 → −0.0108 to 0.0471; 34 → 0.947 to 1.03; 93 → 9.73 to 10.1; 179 → 98.1 to 101; 254 → 683 to 701; 255 → 700 to 711.

| Brightness (Jy/beam) | Bin width | Relative |
|---|---|---|
| 0 | 58 µJy/beam | — |
| 0.001 | 73 µJy/beam | 7% |
| 0.01 | 0.28 mJy/beam | 2.8% |
| 0.1 | 2.6 mJy/beam | 2.6% |
| 0.7 | 18 mJy/beam | 2.5% |

- These are encoding intervals, not measurement-confidence intervals.
- **Canonical raster (verification layout):** one 8-bit grey channel, 818 × 818, row-major, rows top (north) to bottom, no colour management: 669,124 B, SHA-256 **`950de363…26c6`** (Pillow decode of the lossless WebP equal; GPT independently matched it with macOS ImageIO). The browser extracts one channel (R) from `getImageData` of an opaque, unscaled draw and hashes it; the WebP's byte hash remains the independent integrity gate (§6.4).
- **Not recommended:** a higher-precision quantised readout grid (int16 asinh code, zlib), 1,268,113 B, with a non-zero encoding error (≤ 79 µJy/beam absolute; ≤ 0.015% where |S| ≥ 1 mJy/beam).

### 6.3a Display geometry of the averaged raster (rev 2, GPT R2)

- **Mapping (zero-based pixel centres; v = 0 at the top):** displayed (u, v) ↔ native cutout **x = 2u + 0.5, y = 2(817 − v) + 0.5**. A displayed cell spans native x 2u − 0.5 to 2u + 1.5 and y 2(817 − v) − 0.5 to 2(817 − v) + 1.5; grid lines and markers use this edge convention. The 1,637-pixel WCS is never stretched across the 818-pixel image.
- **Equivalent unflipped averaged-grid WCS:** CDELT −0.000611112°, +0.000611112°; CRPIX (1-based) **(577, −84)**; CRVAL as the header; then row reversal for display.
- **Retained field:** 0.49989° on a side (native cutout 0.50019°), centre RA 266.4837334°, Dec −28.9197463° = l 0.0499°, b −0.0503°. "About 0.5°, about 72 pc" stays.
- **Fixtures** (`display_geometry_818.fixtures`): four corners, four edge mid-points, centre and the Sgr A* label (u 504.397, v 552.555); two independent routes (averaged WCS with row reversal; native WCS at the mapped centre) agree to 2 × 10⁻¹¹″. **Failing controls:** a wrong half-pixel origin (x = 2u) moves positions by up to 0.78″; a missing row reversal by up to 1,797″; both exceed a 0.1″ tolerance and are caught.

### 6.4 Data, loading and failure contract (rev 2, GPT R3)

**First Open fetches two files: the module and the image. Nothing calls SARAO at runtime; no hub change, collector or poller.**

- **Assets and pins:**
  - `signals-radioastro.js`, SRI-pinned through the existing loader.
  - `assets/signals/radioastro/gc-mk-1284-818.webp`: the module pins its exact byte length, SHA-256, width and height (818 × 818) and the canonical raster SHA-256.
  - **`SOURCE.json` is build and provenance only** (in the repository, not fetched at runtime). The pins and the runtime facts (credit, units, stretch constants, mapping, reference position) live in the module and the static text.
- **One deadline: 20 s end to end,** from Open through module load, capped image body read, byte hashing, decode, raster verification and the hidden draw. It is never reset between stages. The monotonic clock (`performance.now()`) and the generation token are rechecked immediately before reveal; a late completion after the deadline is discarded (a delayed watchdog cannot let it through).
- **Fatal (the panel never reveals; static text and table stay; one stated, retryable error):** module SRI or load failure; HTTP status other than 200; Content-Length above the pin; body over or under the pinned length (the streamed read stops at the pin); byte SHA-256 mismatch; decode failure; decoded width or height not 818 × 818; draw failure; the 20 s deadline. No ready-looking partial frame.
- **Allowed degraded state (the only exception):** an image that passed length, byte-hash, decode and dimension checks is shown, but if the canonical raster extraction or its hash fails (colour management, an unexpected decode), **the brightness readout is disabled** and the panel says why ("brightness readout unavailable: this browser's decoded pixels could not be verified"). Coordinates (RA/Dec, l/b), the grid and the label stay, since their geometry does not depend on pixel values. It never shows unverified values.
- **Lifecycle:** each Open increments a generation; every await rechecks it. Close, leaving the section, `pagehide` or the page becoming hidden retire the generation: pending fetches are aborted, a stale completion cannot commit, and the `ImageBitmap` is closed and object URLs revoked. Re-open starts a new generation and a new 20 s deadline. One Open at a time; rendering pauses while hidden; nothing animates (reduced motion respected).

### 6.5 Affected files (a later build; nothing changes now)

| File | Change |
|---|---|
| `signals.html` | `#radioastro` section (12A) before `#gw`; catalogue 12A state "available: historical continuum image (one field)"; the 12B paragraph's "12A … not yet assessed" sentence updated; loader entry with SRI |
| `signals-radioastro.js` | new lazy module (drawing, readout, grid, label, failure handling) |
| `assets/signals/radioastro/` | one WebP (fetched at Open); `SOURCE.json` (provenance only, never fetched by the page; served because Pages serves the folder, so it is in the manifest) |
| `sources.html` | `#signals-radioastro` entry: product, DOI, licence, credit, changes made, retrieval |
| `REGISTER.md` | SARAO MeerKAT GC mosaic entry: CC BY-NC 4.0; commercial use "no (non-commercial licence)"; access anonymous DOI repository; recheck cadence |
| `phase1/signals/build_radioastro.py`, `phase1/signals/radioastro_sri.mjs` | builder from the retained Mac source; SRI stamp |
| `phase1/signals-radioastro-ui.test.cjs` | focused UI and failure tests (§6.6) |
| `phase1/signals/release_manifest.mjs` | note; manifest extends the 155-path §11 manifest |

### 6.6 Focused validation for a later build

- **Builder:** reproduces the WebP byte-for-byte from the retained cutout (records Python, numpy, astropy, Pillow and libwebp versions); canonical raster hash `950de363…26c6`; stretch ticks; header geometry; refuses any input whose SHA-256 differs.
- **Coordinates on the displayed 818 grid:** module pixel → RA/Dec and → l/b against the Astropy fixtures (§6.3a) within 0.1″ and 0.0001°; the wrong-origin and no-reversal controls must fail; containing-cell boundaries and the pixel-centre-to-canvas half-pixel offset also tested (GPT recheck).
- **Readout:** containing-cell lookup at sample cells; printed intervals for the §6.3 codes; containment over all codes.
- **Fatal path controls:** SRI mismatch, 404, wrong length (short and long), wrong byte hash, wrong dimensions, decode failure, delayed body completion past 20 s, decode or raster work past the deadline, close or section leave or hidden during pending work, stale completion after re-open, and a successful retry, each with no partial reveal.
- **Degraded control:** a forced raster mismatch shows the image and coordinates with the readout disabled and the reason stated.
- **Each break definition proved to bite.** Shared: `signals-ui` pins touched by the new section, `signals-nav`; the ionosphere disabled check with the private hashes; no Animals checks (not touched). Measured sizes against the caps.

### 6.7 Caps (proposed; estimates until built)

| | Estimate | Proposed cap |
|---|---|---|
| Module (`signals-radioastro.js`) | ~17,000 B (rev 2 contract adds lifecycle and degraded-state code) | 20,000 B |
| Image, D4 recommended (818 lossless greyscale) | 184,656 B (measured trial) | 190,000 B |
| First Open (module + image; two requests) | ~202,000 B | 215,000 B |
| Static growth of `signals.html` | ~6,000 B | 7,500 B |
| Alternatives (measured trials) | 1,637 lossless greyscale 527,628 B; 1,637 lossless inferno 793,506 B; 1,637 lossy q90 80,314 B (no readout) | per D4/D5 |

## 7. Alternatives considered

| Option | Why not now |
|---|---|
| Full GC mosaic (852 MB) or a larger cutout | Far beyond a compact first chunk; the 0.5° field already holds Sgr A* and the Radio Arc. Downloading it later would give a whole-file hash (D10). |
| GC spectral-index map (`…alpha.fits`, 8″) | A power-law fit across 16 sub-bands, not a resolved spectrum; the authors advise region-specific masking; 1.1 GB; deferred. |
| SMGPS DR1 (same licence) | The Galactic Centre (l 358°–2°) is not in it; tiles are gzip files of 344–415 MB that cannot be cut by byte range. A good later field elsewhere in the plane. |
| SMGPS sub-band cube SED per pixel | Fourteen broad sub-bands across 908–1656 MHz (two blanked); continuum shape, not a line spectrum; would need a 400 MB tile. |
| **Resolved spectrum: MALS DR3** (Galactic HI 21-cm and OH spectra of ~20,000 sources, IUCAA/OSDF/DZA) | A genuine resolved MeerKAT spectrum, but the releases page states no licence (footer "Copyright (c) MALS 2020-2026"). Reuse not established; no enquiry under this go. Recorded as a later option (D11). |
| MGCLS DR1 (same licence) | No HI product named on its release page; cluster fields are not "locally meaningful" in the way the Galactic Centre is. |
| Raw visibilities from the SARAO archive | Needs an account and a full imaging pipeline; excluded by the spec and this go. |

## 8. Spec acceptance check (master spec §12A)

| Requirement | Status |
|---|---|
| Actual source product and rights established | Yes: DOI release v1.0, CC BY-NC 4.0 on its own page, credit wording from the page (§3) |
| Telescope, target, observation time, band, beam, units, colour scale | Yes (§3.4, §4.1, §5) |
| Continuum image not presented as a resolved spectrum | Yes (§0, §6.2) |
| Sky coordinates distinct from terrestrial location | Yes: RA/Dec and l/b only; the Karoo site described as the instrument's location in text (§6.1) |
| No live telescope feed claim | Yes (§6.1) |
| No raw radio-imaging pipeline | Yes (§0, §5) |
| Not a microphone recording or Earth map layer | Yes: no audio, no globe layer (§6.1) |

## 9. Bounded build proposal (for a later go; nothing is authorised)

- Branch preview `signals-radioastro-ui` from the retained Mac source (no re-download): builder, module, one WebP, `SOURCE.json`, static section, Sources entry; focused tests (§6.6); measured sizes; frozen for GPT's preview review.
- Then a release candidate with REGISTER, manifest extending the 155 paths, ionosphere private-hash check, for GPT's RC review and Chad's own Approve line.
- **Recheck before freezing a candidate (standing rule):** the release page (bytes hash, licence sentence, version), the three HEAD results (size, ETag, Last-Modified), and any newer version of the mosaic. Cadence: yearly, and before any rebuild. Last checked 7 Dec 2026.

## 10. Decisions for Chad (recommendations first)

- **D1, product:** the SARAO MeerKAT 1.28 GHz Galactic Centre mosaic v1.0 (DOI `10.48479/fyst-hj47`), CC BY-NC 4.0. *Recommended.*
- **D2, field:** the retained 0.5° square centred on l 0.05°, b −0.05° (Sgr A* and the Radio Arc), native equatorial pixels, north up. *Recommended.* (Rotating to Galactic axes would resample the data.)
- **D3, scale:** the fixed asinh stretch of §5 (−1 mJy to 0.71 Jy/beam, softening 2 mJy/beam) with the colour bar in mJy/beam. *Recommended.* Alternative: the authors' dual grey/heat scheme (two scales on one image; harder to read out).
- **D4, image size:** 818 × 818 lossless (2 × 2 average, 2.2″ pixels, 184,656 B), readout labelled "2 × 2 average". *Recommended.* Alternatives: 1,637 full resolution lossless (527,628 B); 1,637 lossy q90 (80,314 B, no readout).
- **D5, colour:** greyscale. *Recommended* (the colour bar maps directly; no false impression that colour is frequency). Alternative: inferno (+50% bytes at 1,637).
- **D6, readout:** the encoding bin of the 2 × 2 mean from the verified lossless raster, printed outward, with the degraded readout-disabled state (§6.3, §6.4). *Recommended.* Alternatives: a higher-precision quantised int16 grid (+1.27 MB), or no readout.
- **D7, overlays:** Galactic grid (toggle, off by default) and the single Sgr A* label at the pinned SIMBAD/Petrov position in FK5 J2000; beam circle (native 4″) and 1′ scale bar always. *Recommended.*
- **D8, derived numbers:** show 23.35 cm and "about 72 pc across at 8.2 kpc", labelled derived. *Recommended.*
- **D9, credit block:** DOI citation "Heywood et al. (2022): The 1.28 GHz MeerKAT Galactic Center Mosaic, 1.0, SARAO, doi:10.48479/fyst-hj47", the ApJ paper reference, the MeerKAT acknowledgement verbatim, CC BY-NC 4.0 with link, and "cropped, 2 × 2 averaged, asinh-stretched and 8-bit encoded by Mother Earth". *Recommended.*
- **D10, source custody:** keep the byte-range cutout as the pinned source (no whole-file hash; ETag, size and header geometry recorded). *Recommended.* Alternative: download the full 852 MB once for a whole-file SHA-256 (only through the browser surfaces).
- **D11, spectrum:** no resolved spectrum in this chunk; MALS recorded as a later option needing its reuse terms established first. *Recommended.*
- **D12, caps:** module 20,000 B, image 190,000 B, first Open 215,000 B, static growth 7,500 B. *Recommended.*

## 11. Open items and limits

- **O1 (closed in rev 2, R1):** the reference is now the SIMBAD position citing Petrov et al. 2011, in FK5 J2000 for comparison and the label (§4.3).
- **O2:** no whole-file SHA-256 (D10); integrity rests on two identical range passes, the ETag, the size and the header geometry.
- **O3:** the indicative floor is not a noise measurement; the paper gives the image as deconvolution-limited.
- **O4:** the canonical raster in browsers (Chrome, Safari, phones) is untested until the preview; the degraded readout-disabled state covers a mismatch.
- **O5:** CC BY-NC 4.0 suits the non-commercial stance; any commercial use needs a fresh review.
- **O6:** the observation period is given by the paper (May–July 2018) and block IDs (Table 1); the image is a combination of those dates, not one time.

## 12. Sources

- SARAO data release: Heywood I., Rammala I., Camilo F., et al. (2022): The 1.28 GHz MeerKAT Galactic Center Mosaic, 1.0, South African Radio Astronomy Observatory, `https://doi.org/10.48479/fyst-hj47` (release page `https://archive-gw-1.kat.ac.za/public/repository/10.48479/fyst-hj47/index.html`).
- Heywood, I., et al. 2022, ApJ 925, 165, doi:10.3847/1538-4357/ac449a (open access).
- SIMBAD "NAME Sgr A*" basic data (ICRS position citing 2011AJ....142...35P): `https://simbad.idia.ac.za/simbad/sim-id?Ident=%402419046&Name=NAME+Sgr+A%2A&submit=submit`; Petrov, L., et al. 2011, AJ 142, 35 (VGaPS).
- SMGPS DR1: `https://doi.org/10.48479/3wfd-e270` (Goedhart et al. 2024, MNRAS 531, 649). MGCLS DR1: `https://doi.org/10.48479/7epd-w356`.
- MALS releases page: `https://mals.iucaa.in/releases`.
- Master spec §12A: `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.
- Creative Commons BY-NC 4.0: `https://creativecommons.org/licenses/by-nc/4.0/`.

## 13. Changes

- Rev 1 (7 Dec 2026): first version for GPT's independent review (`6f01b63`).
- Rev 2 (7 Dec 2026): GPT R1 (Sgr A* reference pinned to SIMBAD/Petrov, header frame FK5 J2000 stated, comparison recomputed 0.24″, wording as a consistency check, label uses the same position); R2 (averaged-raster mapping, CRPIX (577, −84), omitted edge row/column, fixtures and failing controls, containing-cell lookup, canonical raster hash, outward-rounded encoding-bin intervals, beam vs cell wording); R3 (20 s end-to-end deadline, fatal vs degraded states, lifecycle, `SOURCE.json` build-only, two runtime files); text corrections (quarters the pixel count; multi-frequency-synthesis wording and `CDELT3`; "higher-precision quantised" int16; native vs averaged peak; libwebp version). No new download; trial files unchanged.
- Rev 2.1 (7 Dec 2026): GPT's focused recheck of rev 2 (`5afb2984`): **PASS at assessment level**, R1–R3 closed, no further assessment cycle; filed unchanged (`reviews/2026-12-07-signals-section12a-assessment-rev2-recheck-gpt.md`, 8,614 B, `6417145f…57f7`; zip `445e1159…441b`, 53,443 B, 9/9 MANIFEST entries). Changes: the §6.1 caption and the matching §6.2 sentence ("band-averaged") now use the multi-frequency-synthesis wording GPT proposed instead of the inherited "averaged over 856–1712 MHz". At preview GPT asks for containing-cell boundary and pixel-centre-to-canvas half-pixel tests in addition to the sky fixtures (§6.6 implementation acceptance, not a hold). D1–D12 and caps unchanged.
