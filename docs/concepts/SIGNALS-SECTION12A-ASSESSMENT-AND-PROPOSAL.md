# SIGNALS section 12A, Radio astronomy: assessment and bounded proposal (rev 1, for GPT's independent review)

7 Dec 2026 · Claude · docs only. No build, no page or hub change, no account, no provider correspondence, no production action. Times are UTC clock readings from tool output unless labelled (SAST = UTC + 2). **Section 12B (gravitational waves) is live and separate; nothing here changes it.**

- **Chad's go (7 Dec):** "let's take §12A radio astronomy next, as a bounded docs-only assessment against the original master spec and current checklist." It asks for:
  - one suitably reusable published/calibrated radio image or compact spectrum, MeerKAT preferred, with the actual product's access and redistribution terms established ("don't assume archive access establishes reuse permission");
  - telescope, target, observation time, frequency band, beam/angular resolution, intensity units, colour scale, sky coordinates, processing and limitations, with a continuum image kept distinct from a resolved spectrum;
  - the explanation, interaction, static fallback, affected files, failure handling and byte budgets, preferring a released science product that avoids a raw interferometric imaging pipeline;
  - exact files, purpose and sizes before any download; no account, provider enquiry, purchase, build, production change or hub work;
  - assessment, evidence, recommendations and decisions for GPT's review, with focused checks.
- **Download go (7 Dec):** Chad's "GO on the downloads" for the announced header (28,800 B) and a cutout of about 20 MB, capped at 25 MB.
- **Kept as they were:** ionosphere disabled (its private package untouched; GIRO/LGDC answered positively on 7 Dec, SANSA outstanding); the five hub observations uninvestigated; the OpenSky pause while Chad is away; no travel infrastructure work. The 12B G8 wording fix and the programme close-out are separate later steps.
- **Orientation reused (Claude, 6 Dec 17:38–17:39 UTC, this thread):** main `dc3f27d`; live 155/155 with manifest_ok against the §11 manifest `e9099b0c…200c`; ionosphere paths 404; hub 0.6.25. Not repeated for this docs-only work.

- **Evidence folder:** `reviews/evidence/2026-12-07-signals-radioastro-assessment/`:
  - `assess_gc_cutout.py` (11,046 B, `d091b78c…b342`): checks the retained files' SHA-256, parses the header, measures the cutout and writes the trial derivatives and `gc-assessment-results.json` (6,827 B, `9ec4a51f…8455`). Two runs: identical outputs.
  - `source-discovery-2026-12-07.json` (3,276 B, `d9a99ece…08b1`): release pages, hashes, licence sentences, HEAD results, MALS finding.
  - `acquisition-and-retrieval.json` (2,308 B, `69611370…97e8`): the byte ranges, passes, times and hashes.
- **Mac review packet (not in the repo):** `~/Documents/Mother Earth/_review/2026-12-07-signals-radioastro-assessment/` holds this document and the trial images (818 and 1,637 greyscale, inferno, lossy) for GPT to look at.

## 0. Bottom line

- **Feasible, recommended:** a single pinned display derivative of the **SARAO MeerKAT 1.28 GHz Galactic Centre mosaic** (Heywood et al. 2022; data release DOI `10.48479/fyst-hj47`, v1.0, issued 10 Jan 2022), cut to a 0.5° × 0.5° square around Sgr A* and the Radio Arc.
- **It is a continuum image, not a spectrum.** It shows total-intensity (Stokes I) brightness in **Jy/beam** across the whole L band (856–1712 MHz; reference frequency 1,283.9 MHz in the header), at **4″ resolution** (circular restoring beam), on **1.1″ pixels**. It does not resolve frequency.
- **Rights:** the release page itself licenses the products under **CC BY-NC 4.0**, asks users to cite Heywood et al. (2022) and to include the standard MeerKAT acknowledgement. Downloads were anonymous from SARAO's public DOI repository (`archive-gw-1.kat.ac.za/public/repository/…`). **The licence is a property of the released product, not inferred from archive access.** The SARAO archive account route in the spec is not needed and was not used.
- **No imaging pipeline:** the product is already calibrated, imaged, primary-beam corrected, mosaicked and astrometrically corrected by its authors. Mother Earth's processing is a crop (byte ranges of the released file), a fixed, declared brightness stretch, an optional 2 × 2 average and an 8-bit encoding.
- **Measured (§4):** the cutout has no blank pixels; brightness runs from −0.98 mJy/beam to **0.707 Jy/beam** (Sgr A*); the brightest pixel lies **0.28″** from a reference VLBA position of Sgr A* (well inside one 1.1″ pixel); 32% of pixels are negative (sidelobe and missing-spacing bowls, §3.4).
- **Proposed:** one lazy panel (Open → one WebP image with a labelled colour bar, beam and scale markers, an optional coordinate grid, one Sgr A* label, and a value readout shown as a range), plus static text and a facts table that say the same without the image. First Open about **190–210 kB** with the recommended 818-pixel lossless WebP (§6, D4).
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

## 4. What the measurements are (from `gc-assessment-results.json`)

### 4.1 Header (parsed from the retained bytes)

| Card | Value | Meaning |
|---|---|---|
| `BITPIX`, `NAXIS1`, `NAXIS2` | −64, 10,121, 10,527 | 64-bit floats; image width and height |
| `CTYPE1/2`, `EQUINOX` | `RA---TAN`, `DEC--TAN`, 2000 | gnomonic projection in J2000 equatorial coordinates |
| `CRVAL1/2`, `CRPIX1/2` | 266.366790598°, −29.2213778092°; 5,072.5, 5,265.5 | projection centre (astrometric correction already applied by the authors) |
| `CDELT1/2` | −0.000305556°, +0.000305556° | 1.1″ pixels; RA increases to the left |
| `CRVAL3`, `CDELT3`, `CUNIT3` | 1,283,895,507.8 Hz; 856,000,000 Hz; Hz | reference frequency and the band's width (the image is a full-band average, not a channel) |
| `BMAJ`, `BMIN`, `BPA` | 0.0011111° (4.0″), 4.0″, 0° | circular restoring beam |
| `TELESCOP`, `BUNIT` | MeerKAT, `JY/BEAM` | |

### 4.2 The cutout

- **Area:** 1,637 × 1,637 pixels, 0.500° on a side; centre RA 266.48356°, Dec −28.91959° (J2000) = Galactic l = 0.050°, b = −0.050°. Because the pixels are equatorial, the square is tilted against Galactic axes (corners at roughly l −0.29…+0.39°, b −0.39…+0.29°).
- **Values (Jy/beam):** all 2,679,769 pixels finite; min −0.000978, median 0.000281, 99th percentile 0.0352, 99.99th 0.160, max **0.7067** (Sgr A*). Negative fraction 0.317.
- **Indicative floor (Claude's measurement, not a published noise):** 1.4826 × median absolute deviation in 64 × 64-pixel boxes: quietest box 26 µJy/beam, 10th percentile 51 µJy/beam, median 205 µJy/beam. Because the image is deconvolution-limited and the region is full of emission, this is not a thermal noise and will not be quoted as "the noise" on the page.
- **Beam sampling:** 3.64 pixels per beam FWHM at full resolution; 1.82 after a 2 × 2 average.

### 4.3 Sgr A* check (astrometry and brightness)

- Brightest pixel (0-based x 1,010, y 529 in the cutout; x 4,929, y 5,963 in the full image), with a 3 × 3 quadratic sub-pixel refinement: RA 266.416749°, Dec −29.007810°.
- Reference: the VLBA position of Sgr A* that the paper compares with (Petrov et al. 2011), entered in the script as 17h45m40.0409s −29°00′28.118″ (J2000). **This reference value is Claude's and needs GPT's cross-check against the catalogue.** Separation **0.28″**, a quarter of a pixel, consistent with the authors' corrected astrometry.
- Peak brightness 0.707 Jy/beam at 4″ resolution (a property of this image, not a flux density of Sgr A*; Sgr A* is variable and its surroundings are blended within the beam).

### 4.4 Derived numbers (labelled as derived on the page)

- Wavelength at the reference frequency: c / f = **23.35 cm** (vacuum).
- Physical width of the 0.5° square at the paper's stated 8.2 kpc distance: **71.6 pc** (small-angle). Applies only at the Galactic Centre's distance; foreground and background emission along the line of sight are at other distances.

## 5. Processing (proposed; all in `assess_gc_cutout.py` and, later, a builder)

1. **Crop** by byte ranges (§2). No resampling of the native grid; north up, east left (FITS row 0 is south, so rows are flipped for display only).
2. **Fixed brightness stretch (not data-adaptive per view):** t = asinh((S − S_min)/s) / asinh((S_max − S_min)/s) with **S_min = −1 mJy/beam, S_max = 0.71 Jy/beam, s = 2 mJy/beam**; no pixel is clipped in this cutout. Colour-bar ticks at −1, 0, 1, 3, 10, 30, 100, 300 and 700 mJy/beam, at the stretch positions the script prints. The stretch is non-linear: the colour bar is the scale, and the page says so.
3. **Optional 2 × 2 mean** (818 × 818, 2.2″ pixels): halves the pixel count; it lowers the brightest value (Sgr A* 0.568 vs 0.707 Jy/beam on the averaged grid) and the readout must say "2 × 2 average".
4. **8-bit encoding** in a **lossless** WebP so that the displayed level can be inverted exactly (§6.3). Greyscale by default; a colour map is a decision (D5).
5. **Reproducibility:** two runs gave byte-identical results JSON and trial files (numpy, astropy 8.0.3, Pillow 13.0.0).

## 6. Display contract (proposed, for decisions)

### 6.1 What is shown (one 12A panel, loaded only on Open)

- **Static (always, no image):** what MeerKAT is and where it is (the Karoo, Northern Cape; a terrestrial instrument site, kept separate from the sky position); what the image shows; telescope, survey, observation period (May–July 2018), band (856–1712 MHz), reference frequency, beam (4″), pixel, units (Jy/beam explained in one line), sky centre (RA/Dec and l/b), the 0.5° field and its derived 72 pc width, the processing steps, the limitations (§3.4) and the credit block. A facts table carries the same numbers.
- **On Open:** the image (default greyscale), a labelled colour bar in mJy/beam with the stretch named, a 4″ beam circle and a 1′ scale bar, a one-line caption ("Historical image from 2018 observations; not live; brightness in Jy/beam at 1.28 GHz averaged over 856–1712 MHz"), and:
  - **Readout** on pointer, touch or keyboard crosshair: RA/Dec (J2000), Galactic l/b, and brightness shown **as the range of its display level** (for example "0.098–0.101 Jy/beam"), with "2 × 2 average" if D4 picks the averaged image.
  - **Coordinate grid** toggle (off by default): Galactic lines every 0.1° (labelled), computed in the module from the header's projection.
  - **One label: Sgr A\*,** at the cited VLBA position (§4.3), off with the grid toggle. Other names (Radio Arc, Sgr A East, filaments) are left out of the first chunk rather than placed without a cited position.
- **Never:** a terrestrial map marker for the sky field; "live", "now" or "telescope feed"; sound from this image; any claim that colour means a frequency.

### 6.2 Separation rules

- Continuum image ≠ spectrum: the page states that each pixel is a band-averaged brightness and that no frequency information is shown.
- Measured values (from the FITS) vs derived numbers (wavelength, parsec width) vs Mother Earth's processing (crop, stretch, average, encoding) are labelled as such.
- The indicative floor is not presented as noise; the dynamic-range figure is not shown.

### 6.3 Readout precision (from `readout_from_display_8bit`)

The lossless 8-bit level is inverted through the fixed stretch to a bin:

| Brightness (Jy/beam) | Bin width | Relative |
|---|---|---|
| 0 | 58 µJy/beam | — |
| 0.001 | 73 µJy/beam | 7% |
| 0.01 | 0.28 mJy/beam | 2.8% |
| 0.1 | 2.6 mJy/beam | 2.6% |
| 0.7 | 18 mJy/beam | 2.5% |

- This is coarser than the data's own precision but adds no bytes. An exact readout grid (int16 asinh code at 818 × 818, zlib) measured **1,268,113 B** (errors ≤ 79 µJy/beam absolute, ≤ 0.015% where |S| ≥ 1 mJy/beam) and is **not recommended** for the first chunk.
- **Guard (proposed):** the module pins the SHA-256 of the decoded 8-bit raster (from the builder). If the browser's decode does not reproduce it (colour management, a lossy fallback), the readout is disabled with a stated reason while the image still shows.

### 6.4 Data, loading and failure contract (the established module contract, as in sections 6–12B)

- **Assets:** `signals-radioastro.js` (SRI-pinned via the existing loader); `assets/signals/radioastro/gc-mk-1284-<variant>.webp`; `assets/signals/radioastro/SOURCE.json` (provenance, ranges, hashes, stretch, credit; not fetched at runtime unless the build needs it, D9).
- **Per asset:** capped read; exact byte length and SHA-256 equal to the module's pins **before** decode; `createImageBitmap` from a Blob; width and height equal to the pin; decoded-raster hash for the readout (§6.3).
- **Gate:** reveal only after a hidden build and draw succeed within the deadline and generation; otherwise one stated, retryable error and the static text stays. No partial or ready-looking empty frame. Generation token, abort on close, one Open at a time, pause rendering when hidden, reduced motion respected (nothing animates).
- **Nothing calls SARAO at runtime.** No hub change, collector or poller.

### 6.5 Affected files (a later build; nothing changes now)

| File | Change |
|---|---|
| `signals.html` | `#radioastro` section (12A) before `#gw`; catalogue 12A state "available: historical continuum image (one field)"; the 12B paragraph's "12A … not yet assessed" sentence updated; loader entry with SRI |
| `signals-radioastro.js` | new lazy module (drawing, readout, grid, label, failure handling) |
| `assets/signals/radioastro/` | one WebP, `SOURCE.json` |
| `sources.html` | `#signals-radioastro` entry: product, DOI, licence, credit, changes made, retrieval |
| `REGISTER.md` | SARAO MeerKAT GC mosaic entry: CC BY-NC 4.0; commercial use "no (non-commercial licence)"; access anonymous DOI repository; recheck cadence |
| `phase1/signals/build_radioastro.py`, `phase1/signals/radioastro_sri.mjs` | builder from the retained Mac source; SRI stamp |
| `phase1/signals-radioastro-ui.test.cjs` | focused UI and failure tests (§6.6) |
| `phase1/signals/release_manifest.mjs` | note; manifest extends the 155-path §11 manifest |

### 6.6 Focused validation for a later build

- **Builder:** reproduces the WebP byte-for-byte from the retained cutout; the decoded raster hash matches; stretch ticks; header geometry checks; refuses any input whose SHA-256 differs.
- **Coordinates:** module's pixel→RA/Dec and →l/b against astropy at the four corners, the centre and the Sgr A* pixel (≤ 0.1″ and ≤ 0.0001°).
- **Readout:** bins at the §6.3 sample points; disabled path when the raster hash is wrong.
- **Failure:** SRI mismatch, asset 404, wrong length, wrong hash, wrong dimensions, decode failure, deadline, close during load, re-open, all with no partial reveal. Each break definition proved to bite.
- **Shared:** `signals-ui` pins touched by the new section and `signals-nav`; ionosphere disabled check with the private hashes; no Animals checks (not touched). Measured sizes against the caps.

### 6.7 Caps (proposed; estimates until built)

| | Estimate | Proposed cap |
|---|---|---|
| Module (`signals-radioastro.js`) | ~16,000 B | 20,000 B |
| Image, D4 recommended (818 lossless greyscale) | 184,656 B (measured trial) | 190,000 B |
| First Open (module + image) | ~201,000 B | 215,000 B |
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
- **D6, readout:** range from the lossless display level, with the decoded-raster guard. *Recommended.* Alternative: exact int16 grid (+1.27 MB), or no readout.
- **D7, overlays:** Galactic grid (toggle, off by default) and the single Sgr A* label at the cited position; beam circle and 1′ scale bar always. *Recommended.*
- **D8, derived numbers:** show 23.35 cm and "about 72 pc across at 8.2 kpc", labelled derived. *Recommended.*
- **D9, credit block:** DOI citation "Heywood et al. (2022): The 1.28 GHz MeerKAT Galactic Center Mosaic, 1.0, SARAO, doi:10.48479/fyst-hj47", the ApJ paper reference, the MeerKAT acknowledgement verbatim, CC BY-NC 4.0 with link, and "cropped, 2 × 2 averaged, asinh-stretched and 8-bit encoded by Mother Earth". *Recommended.*
- **D10, source custody:** keep the byte-range cutout as the pinned source (no whole-file hash; ETag, size and header geometry recorded). *Recommended.* Alternative: download the full 852 MB once for a whole-file SHA-256 (only through the browser surfaces).
- **D11, spectrum:** no resolved spectrum in this chunk; MALS recorded as a later option needing its reuse terms established first. *Recommended.*
- **D12, caps:** module 20,000 B, image 190,000 B, first Open 215,000 B, static growth 7,500 B. *Recommended.*

## 11. Open items and limits

- **O1:** the VLBA reference position for Sgr A* in the script is Claude's value; GPT to cross-check against Petrov et al. 2011 (or the catalogue the paper cites).
- **O2:** no whole-file SHA-256 (D10); integrity rests on two identical range passes, the ETag, the size and the header geometry.
- **O3:** the indicative floor is not a noise measurement; the paper gives the image as deconvolution-limited.
- **O4:** the decoded-raster guard and lossless WebP decoding are untested in Safari and real phones (a build-stage check).
- **O5:** CC BY-NC 4.0 suits the non-commercial stance; any commercial use needs a fresh review.
- **O6:** the observation period is given by the paper (May–July 2018) and block IDs (Table 1); the image is a combination of those dates, not one time.

## 12. Sources

- SARAO data release: Heywood I., Rammala I., Camilo F., et al. (2022): The 1.28 GHz MeerKAT Galactic Center Mosaic, 1.0, South African Radio Astronomy Observatory, `https://doi.org/10.48479/fyst-hj47` (release page `https://archive-gw-1.kat.ac.za/public/repository/10.48479/fyst-hj47/index.html`).
- Heywood, I., et al. 2022, ApJ 925, 165, doi:10.3847/1538-4357/ac449a (open access).
- SMGPS DR1: `https://doi.org/10.48479/3wfd-e270` (Goedhart et al. 2024, MNRAS 531, 649). MGCLS DR1: `https://doi.org/10.48479/7epd-w356`.
- MALS releases page: `https://mals.iucaa.in/releases`.
- Master spec §12A: `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.
- Creative Commons BY-NC 4.0: `https://creativecommons.org/licenses/by-nc/4.0/`.

## 13. Changes

- Rev 1 (7 Dec 2026): first version for GPT's independent review.
