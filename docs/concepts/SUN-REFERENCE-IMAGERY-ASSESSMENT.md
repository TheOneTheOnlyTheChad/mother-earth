# Sun spec — assessment A: an all-longitude reference picture of the Sun

Rev 1 · 30 Nov 2026 · Claude · **docs only, for GPT's review.** Under GPT's spec rev 1 (`docs/concepts/SUN-REFERENCE-GLOBE-AND-PARKER-DATA-SPEC-REV1-2026-11-25.md`, filed unchanged) and Chad's scope (`docs/concepts/SUN-SCOPE-AND-SEQUENCE.md`). No page, hub, collector or retention change. Three small sample files were acquired and retained (§4).

## 0. Bottom line

- **A genuine all-longitude Sun exists only in extreme ultraviolet, and only for 2011–2014.** In those years the two STEREO spacecraft and SDO were spread around the Sun and saw nearly all of it within minutes. No visible-light picture of the far side exists for any date.
- **Our own trial works, within limits.** We took three archived images from 1 June 2012, 344 s apart: SDO/AIA 193 Å and STEREO-A and -B EUVI 195 Å. Reprojected onto one Carrington grid with nothing filled in, they cover **94.6 % of the sphere** if no surface is taken from more than 75.5° from a disc centre. Every longitude is seen between **54.4° S and 54.9° N**. The polar caps beyond that are real gaps and stay plain.
- **The seams are visible and should be disclosed, not hidden.** AIA and EUVI differ in passband, units and contrast. In the overlaps AIA/EUVI ratios run from 0.12 to 0.70 (10th–90th percentile), so no single scale makes them match. In the preview the AIA panel's coronal hole is near black, darker than anything in the EUVI panels.
- **Ready-made maps all fail one check:**
  - burned-in labels (JHUAPL synchronic maps);
  - a low-resolution plot with axes (STEREO Science Center daily maps);
  - streaks and month-long time mixing (AIA Carrington maps);
  - a movie with no projection statement (NASA SVS);
  - a login wall (the IDOC visible-light synchronic maps).
- **My recommendation (Chad's decision):** a pinned reference built by us from archived, near-simultaneous EUV images of one stated date, with:
  - the gaps kept;
  - the instrument seams disclosed;
  - false colour named;
  - the label "Reference composite — not the Sun now".

  The current recent Earth-facing image stays as its own mode, unchanged. **Sky and Tides stay unchanged** unless Chad includes them.
- **One honest consequence:** the reference is not what the current HMI picture shows. HMI shows the visible surface in visible light, while EUV shows the corona at about 1–1.5 million K. Switching modes therefore changes what the Sun looks like, not just which side is shown. The label must say so.

## 1. Where the Sun appears today (all three assessed; only the first is in the first build)

| Page | How the Sun is drawn | Files | Source and time |
|---|---|---|---|
| **`sun.html`** (first build) | globe.gl sphere. One SDO/HMI continuum browse picture (`latest_1024_HMIIC.jpg`) is wrapped orthographically on the Earth-facing side from the measured disc (circle fit) and B0. The unseen side is plain with stripes, beyond 0.97 of the radius is blank, and the picture is shown for at most 3 h after its file time. | `sunglobe.js` (206 lines), `sun.html` | Hub job `sunface` (0.6.13+, `SUNFACE_ENABLED`), hourly. Observation time is not known; the page shows "file updated". |
| **`sun.html` Parker panel** (first build) | SVG orbit drawing at its own scale. 10-minute Horizons samples for 22–27 Dec 2024, plus the current position read daily by the hub. | `craft.js` (246 lines; also drives the Moon's LRO panel) | NASA/JPL Horizons; catalogue `craft-sun-2024-12-R1` |
| **Sky zoom-out** (World View) | A plain, unlit sphere `0xffe7a3` with no texture. Shown only on the Earth → Moon → Sun path. | `skyscene.js` | Position from Horizons (Sky catalogue) |
| **`tides.html`** | A pinned 2048 × 1024 texture: the HMI picture of 25 Nov 2026 14:00:06 Z (file time), wrapped by `phase1/tides/build_sun_reference.cjs` using `sunglobe.js`'s own `sunB0`, `fitDisc` and `buildTexture`. The unseen side is plain. Orientation was checked against SWPC SRS 329. | `assets/tides/sun-2026-11-25.jpg` (332,048 B), `SOURCE.json` | Pinned picture, not live |

**Dependencies that matter for any build:**
- `sunglobe.js` is read by the Tides builder. Changing or renaming its pure functions breaks Tides' rebuild, though not the Tides page itself, which serves a pinned file.
- `craft.js` is shared with the Moon page.
- `sources.html`/`index.html` changes need narrow Animals pin maintenance.

The reference mode can be added to `sunglobe.js` without touching the functions Tides uses. That is a contract for the proposal, to be tested by rebuilding the Tides picture byte for byte.

## 2. Candidates checked (30 Nov 2026)

Sources were read in the browser pane on Chad's Mac. The container and the Mac shell cannot reach these hosts.

| # | Candidate | What it is | Finding | Verdict |
|---|---|---|---|---|
| C1 | **Build our own from archived near-simultaneous images** (AIA 193 + EUVI-A/B 195) | Three level-1 images reprojected with sunpy/reproject, the documented method (sunpy example "Creating a Full Sun Map with AIA and EUVI") | Trial in §3: 94.6 % of the sphere, real polar gaps, visible seams, no labels, every pixel traceable to one image | **Recommended route** |
| C2 | JHUAPL EUV synchronic maps (`solar.jhuapl.edu/secchi/EUV_synchronic/euvi_aia/<λ>/m360_*.png`) | NRL EUVI+AIA Carrington maps, 6-hourly, 2010-08-15 to 2016-01-04 (7,226 entries at 195 Å). CC BY 3.0 per the page. | The sample `m360_20120601_000541_195.png` is 1060 × 720 and 668,397 B (`289432c3…`). The map strip is about 2.9 px/°, with **active-region numbers and "Stereo A/B" burned into the map** and a panel of discs and orbit plot below. | Not usable as a texture: we cannot remove the labels honestly. Useful as an **independent visual cross-check** of C1. |
| C3 | STEREO Science Center daily "heliographic maps" (`stereo-ssc.nascom.nasa.gov/pub/browse/YYYY/MM/DD/euvi_195_heliographic.gif`) | EUVI/AIA 195 Stonyhurst "Earth-view" plot | 640 × 400 GIF, 90,287 B (`4d8b1aec…`): an IDL plot with axes and the observation time (2012/06/01 23:55:30). The map area is about 540 × 270, and its polar regions are smeared fill. | Not usable (resolution, plot furniture). Cross-check only. |
| C4 | SDO/AIA Carrington maps, SSC (DOI 10.48322/v66w-8e77; FITS `…/carrmaps/aia/cm/fits/`, about 13 MB `.fts.gz` each; PNG 1060 × 590) | One central-meridian strip per day over a 27-day rotation; US government work. Latest is CR 2297 (June 2025). | `cmAIA193cr2290C0.png` (Oct–Nov 2024) shows **vertical streaks**, a black band at the south pole, and longitudes up to 27 days apart. | Not recommended: time-mixed and artefacted. It is the only route to a **recent** all-longitude map, so it is kept as a fallback for Chad. |
| C5 | NASA SVS 30362, "Full Map of the Sun's Surface" (304 Å, 1 Jan – 27 Sep 2012) | Movie in Carrington coordinates (NASA JPL credit). Files: 4104 × 2304 TIFF (12.4 MB), MP4 up to 4096 × 2304. | The page names **no projection**, and the frames are 16:9, not 2:1. | Not validated. It would need its projection established from the frames first; not pursued. |
| C6 | IDOC/MEDOC synchronous synoptic maps of HMI continuum (visible light) | Daily maps from a weighted 30-day queue of HMI images shifted by a differential-rotation model | The portal redirects to **an ESA Space Weather login**. The spec says not to request accounts for public data, and this is not public. The product is also a model-shifted blend, not an observation of one time. | Not pursued. Recorded for Chad because it is the only **visible-light** all-longitude product found. |
| — | Visible-light far side for one date | — | **Not found and not expected.** No visible-light imager watched the far side during 2011–2014. | — |

## 3. The C1 trial (measured; evidence `docs/research/sun-a/`)

**Inputs.** These are sunpy's published sample files (repository `sunpy/data`, fetched from GitHub's LFS host). Each sha256 equals the LFS pointer's object id. There is one checkpoint per file in `checkpoints.log`, and the files are retained on the Mac (§4).

| File | Instrument | Observed (UTC) | Pixels | Observer |
|---|---|---|---|---|
| `AIA20120601_000007_0193_lowres.fits` (996,480 B, `cab4f6d3…`) | SDO/AIA 193 Å (binned to 1024 by sunpy; 2.40″/px) | 2012-06-01 00:00:07.84 | 1024² | Earth side, Carrington lon 272.8° |
| `20120601_000530_n4eua.fits` (2,064,960 B, `a68d03c6…`) | STEREO-A EUVI 195 Å (1.59″/px) | 00:05:30.83 | 2048² | Stonyhurst lon +116.3°, lat +6.8° |
| `20120601_000530_n4eub.fits` (1,909,440 B, `7030b57c…`) | STEREO-B EUVI 195 Å | 00:05:52.22 | 2048² | Stonyhurst lon −117.2°, lat −6.0° |

**Method** (`assess_sun_a_1.py`; sunpy 7.0.3, reproject 0.21.0, astropy 8.0.3):
- every image is reprojected by interpolation onto one plate carrée Carrington grid of 0.25°/px (1440 × 720), with the radius set to 695,700 km for all three;
- a pixel may come from an image only where μ (cosine of the angle from that observer's disc centre) ≥ μ_min;
- per pixel, the image with the largest μ is chosen, with **no blending and no filling**.

The run took 6.6 s in the container.

| μ_min (max angle from disc centre) | Sphere covered (area) | Every longitude seen between | Area seen by ≥ 2 images |
|---|---|---|---|
| 0.10 (84.3°) | 99.16 % | 72.6° S – 72.1° N | 35.84 % |
| **0.25 (75.5°)** | **94.61 %** | **54.4° S – 54.9° N** | 17.89 % |
| 0.40 (66.4°) | 85.24 % | 25.4° S – 27.4° N | 4.76 % |

- **Sources at μ ≥ 0.25:** each image supplies about a third of the sphere (AIA 30.72 %, A 31.89 %, B 32.00 % of the area). The three images span 344 s.
- **Intensity mismatch in the overlaps at μ ≥ 0.25:** AIA/EUVI-A median 0.323 (p10 0.129, p90 0.699); AIA/EUVI-B median 0.298 (0.117, 0.576); EUVI-A/EUVI-B median 1.05 (0.52, 1.70). The units (DN) and exposures differ: AIA 2.0 s, EUVI 8.0 s.
- **Preview** (`preview_mu025_not_for_release.png`, `60ee56d3…`; source map `sources_mu025.png`):
  - median-ratio scaling to AIA, a common log stretch and a fixed copper false colour;
  - empty area in the page's plain colour (38, 43, 51).
  
  At the equator the joins fall at Carrington longitude 92°, 214° and 331°, halfway between the observers (EUVI-A 29.1°, EUVI-B 155.6°, AIA 272.8°), and all three are visible. The large coronal hole in the AIA panel is far darker than anything in the EUVI panels, and the polar caps stay empty.
- **Texture cost estimate** (the preview, not a release file): JPEG q90 is 142,951 B at 1440 × 720 and 236,753 B at 2048 × 1024. For comparison, the Tides Sun texture is 332,048 B.

**What the trial does not establish:**
- full-resolution AIA (4096²) was not used; the sample is binned 4×;
- no level-1 EUVI calibration was re-checked;
- per-instrument response matching (e.g. a published AIA–EUVI cross-calibration) was not tried;
- the seam treatment is a design choice still open (§5 D3);
- orientation was not checked independently. The proposal must cross-check one feature against C2 and C3 and against a NOAA region list for 1 June 2012, as Tides did with SRS 329.

## 4. Retention and rights

- **Retained:** `~/Documents/Mother Earth/_source-data/sun-reference-a/sun-a-sources-20120601.tar` (4,986,880 B, `1da69a21…c010`). It holds the three FITS files, `SHA256SUMS` and `checkpoints.log`. Unpacked on the Mac, every sum verified OK.
- **Rights:**
  - **STEREO and SDO data:** NASA mission data, no restriction found on reuse with credit. The exact credit lines for EUVI (SECCHI consortium) and AIA (NASA/SDO and the AIA science team) are to be read from each mission's data policy page before any release.
  - **sunpy sample data:** a distribution copy. For a release we would fetch the same observations from the mission archives (SSC for EUVI L0/L1; JSOC or VSO for full-resolution AIA) and record those requests.
  - **C2:** CC BY 3.0 (cross-check only, nothing redistributed).
  - **Not yet established:** archival retention terms per archive.
- **No collector:** the reference is a pinned file and needs no hub job. The recent-image collector, its 3-hour age limit and its storage are untouched.

## 5. Decisions for Chad (after GPT's review)

- **D1, which reference:**
  - (a) C1 from one stated date in 2011–2014, recommended;
  - (b) C4, a recent but time-mixed AIA Carrington map with streaks and a month of longitudes;
  - (c) no all-longitude reference: keep the striped back.
- **D2, which wavelength:**
  - 193/195 Å (1.4 MK corona; trialled);
  - 304 Å (≈ 80,000 K chromosphere, closer to a "surface" look; EUVI and AIA both have it; not yet trialled);
  - 171 Å.
- **D3, seams:**
  - (a) show instrument seams as they are, with a "joined from three spacecraft" note;
  - (b) a disclosed per-image brightness match (e.g. histogram matching in the overlap), which changes pixel values;
  - (c) draw seam lines.

  My lean is (a) or (b) with disclosure. Never hide which spacecraft each region came from: an optional "which spacecraft" overlay can come from `sources_mu025.png`.
- **D4, the date:** a date with well-separated spacecraft and data from all three. 1 June 2012 is trialled. 6 Feb 2011 (the STEREO spacecraft about 180° apart, NASA's first full-Sun release; not re-read or trialled here) is an alternative.
- **D5, the μ cut-off:** 0.25 trialled, so 94.6 % covered with nothing beyond 75.5° from a disc centre. 0.10 covers 99.2 % but uses strongly foreshortened limb pixels.
- **D6, which pages:** `sun.html` only (scope). Whether Tides or the Sky zoom-out ever gets the reference is Chad's call after seeing it.

## 6. Contract for the implementation proposal (once D1–D6 are settled)

- **Two modes**, never merged:
  - "Reference Sun — observed composite" names the date and time span (344 s for the trial), the instruments and passbands, false colour and the joining, and carries the label "Reference composite — not the Sun now";
  - "Recent Earth-facing image" stays exactly as today: freshness, mask, stripes, "file updated", expiry.
- **Orientation controls:**
  - in reference mode, "Earth-facing side" means **as seen from Earth on the reference date** (Carrington lon 272.8° on 1 June 2012), or the control is relabelled neutrally;
  - Reset restores a documented camera and mode;
  - a mode switch never moves the Parker slider or changes its trajectory.
- **Time labels:** the reference date (2012) and the Parker trajectory dates (2024 example, current read) are shown apart, with a short mismatch note wherever both are in view.
- **Gaps:** polar caps and any unseen area stay plain. Nothing is mirrored, repeated or generated.
- **Failure paths:** reference fails → plain body with explanation; recent expired → "No recent picture" as now; no WebGL → text.
- **Tides protection:** `sunglobe.js`'s `sunB0`/`fitDisc`/`buildTexture` stay unchanged, and the Tides builder reproduces `sun-2026-11-25.jpg` byte for byte before and after.
- **Checks (never claimed beyond what is run):**
  - rotation through all longitudes and the seam at 0/360;
  - mode switching;
  - keyboard and visible focus;
  - reduced motion;
  - 360 px width;
  - no-WebGL;
  - texture bytes and one load;
  - render cost (the carried idle-loop limit applies).

  Real phone, Safari and screen reader remain unverified unless done.
- **Records:** Sources and REGISTER distinguish reference imagery, recent imagery and calculated positions.

## Change log

- Rev 1 (30 Nov 2026): first issue, for GPT's review.
