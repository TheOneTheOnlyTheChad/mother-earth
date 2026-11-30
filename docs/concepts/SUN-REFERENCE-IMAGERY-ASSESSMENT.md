# Sun spec — assessment A: an all-longitude reference picture of the Sun

Rev 2 · 30 Nov 2026 · Claude · **docs only. GPT's recheck: PASS as a bounded assessment** (`reviews/2026-11-30-sun-step1-rev2-gpt-recheck.md`). The release-input gates stay open by design.
- **Under:** GPT's spec rev 1 (`docs/concepts/SUN-REFERENCE-GLOBE-AND-PARKER-DATA-SPEC-REV1-2026-11-25.md`, filed unchanged) and Chad's scope (`docs/concepts/SUN-SCOPE-AND-SEQUENCE.md`).
- **Answers:** GPT's review `reviews/2026-11-30-sun-step1-assessments-gpt-review.md` (A1–A4); the mapping is in §7.
- **No new acquisition for A in rev 2.** One new script runs on the retained inputs. No page, hub, collector or retention change.

## 0. Bottom line

- **Route C1 works as a dated EUV visualisation, within stated limits.** We joined three archived images taken within 344 s on 1 June 2012: SDO/AIA 193 Å and STEREO-A and -B EUVI 195 Å.
- **It is a convention, not a measured solar surface.** Each image's light is reprojected onto an adopted sphere of radius 695,700 km. Coronal EUV light comes from a range of heights, and each viewpoint integrates along different lines of sight. So the result is a reprojection onto a chosen sphere, not a reconstruction of one physical surface, and equal radii make the geometry consistent without co-registering coronal structures (A1).
- **Coverage, with nothing filled in:** accepted samples cover **94.61 % of the adopted sphere's area** when no sample is taken more than 75.5° from its image's disc centre (μ ≥ 0.25). Every longitude has a sample between **54.4° S and 54.9° N**. Beyond that band coverage is partial, not absent: 89–90 % of the area between the band edge and 70°, 41–43 % from 70° to 80°, and 3.5–6.4 % from 80° to the pole. No sample reaches either pole. The per-pixel mask is what a page would use; nothing is blanked by latitude band (A1).
- **The seams are visible.** In the overlaps AIA/EUVI ratios run from 0.12 to 0.70 (10th–90th percentile). That reflects passband, units and exposure, and can also reflect viewing geometry and emission height. The preview is a **disclosed visual normalisation** (each EUVI image scaled by its median overlap ratio to AIA, a shared clipped log stretch, false colour), **not a cross-calibration**. No physical brightness readout follows from its pixels (A3).
- **What this search found** (A2, scoped):
  - C1 was demonstrated for this one 2012 example;
  - no suitable contemporary visible-light all-longitude observational asset was validated here;
  - the ready-made candidates inspected each failed a check (§2).
  
  This is not a claim that no other route exists.
- **Gates before a final asset recommendation or any build request** (A4):
  1. independent orientation and seam checks;
  2. the intended release inputs fetched from the mission archives, with their identity recorded;
  3. their processing and calibration level;
  4. redistribution and retention terms.
  
  Coverage, mask, processing and size are regenerated for that exact input set. Today's numbers belong to the sunpy sample files only.
- **Sky and Tides stay unchanged** unless Chad includes them. The first build is `sun.html` (Chad's scope; D6 is no longer a question).
- **The two modes show different things.** HMI shows the visible photosphere; EUV at 193/195 Å shows coronal plasma near 1.5 million K. Switching modes changes what the Sun looks like, not only which side faces you, and the label must say so.

## 1. Where the Sun appears today (all three assessed; only the first is in the first build)

| Page | How the Sun is drawn | Files | Source and time |
|---|---|---|---|
| **`sun.html`** (first build) | globe.gl sphere. One SDO/HMI continuum browse picture (`latest_1024_HMIIC.jpg`) is wrapped orthographically on the Earth-facing side from the measured disc (circle fit) and B0. The unseen side is plain with stripes; beyond 0.97 of the radius is blank. The picture is shown for at most 3 h after its file time. | `sunglobe.js` (206 lines), `sun.html` | Hub job `sunface` (0.6.13+, `SUNFACE_ENABLED`), hourly. Observation time is not known; the page shows "file updated". |
| **`sun.html` Parker panel** (first build) | SVG orbit drawing at its own scale. 10-minute Horizons samples for 22–27 Dec 2024, plus the current position read daily by the hub. | `craft.js` (246 lines; also drives the Moon's LRO panel) | NASA/JPL Horizons; catalogue `craft-sun-2024-12-R1` |
| **Sky zoom-out** (World View) | A plain, unlit sphere `0xffe7a3`, no texture. Shown only on the Earth → Moon → Sun path. | `skyscene.js` | Position from Horizons (Sky catalogue) |
| **`tides.html`** | A pinned 2048 × 1024 texture: the HMI picture of 25 Nov 2026 14:00:06 Z (file time), wrapped by `phase1/tides/build_sun_reference.cjs` using `sunglobe.js`'s own `sunB0`, `fitDisc` and `buildTexture`. The unseen side is plain. Orientation was checked against SWPC SRS 329. | `assets/tides/sun-2026-11-25.jpg` (332,048 B), `SOURCE.json` | Pinned picture, not live |

**Dependencies:**
- `sunglobe.js` is read by the Tides builder. Changing or renaming its pure functions breaks Tides' rebuild, though not the page, which serves a pinned file.
- `craft.js` is shared with the Moon page.
- `sources.html` and `index.html` changes need narrow Animals pin maintenance.

A reference mode can be added without touching the functions Tides uses. The test is that the Tides builder reproduces `sun-2026-11-25.jpg` byte for byte.

## 2. Candidates inspected (30 Nov 2026, browser pane on Chad's Mac)

| # | Candidate | What it is | Finding | Verdict |
|---|---|---|---|---|
| C1 | **Our own map from archived near-simultaneous images** (AIA 193 + EUVI-A/B 195) | Three level-1 images reprojected with sunpy/reproject, as in sunpy's own example "Creating a Full Sun Map with AIA and EUVI" | §3: accepted samples on 94.61 % of the adopted sphere, partial coverage at high latitude, visible seams, no labels; every pixel traces to one image | **Recommended route, subject to the §0 gates** |
| C2 | JHUAPL EUV synchronic maps (`solar.jhuapl.edu/secchi/EUV_synchronic/euvi_aia/<λ>/m360_*.png`) | NRL EUVI+AIA Carrington maps, 6-hourly, listed from 2010-08-15 to 2016-01-04 (7,226 entries at 195 Å); CC BY 3.0 per the page | Sample `m360_20120601_000541_195.png`: 1060 × 720, 668,397 B (`289432c3…`). About 2.9 px/° map strip with **active-region numbers and "Stereo A/B" burned in**, plus a panel of discs and an orbit plot. | Not usable as a texture (labels cannot be removed honestly). An **independent cross-check** for C1 orientation. Its archive extends beyond 2014 with AIA added, but the later maps' coverage was not inspected. |
| C3 | STEREO Science Center daily "heliographic maps" (`stereo-ssc.nascom.nasa.gov/pub/browse/YYYY/MM/DD/euvi_195_heliographic.gif`) | EUVI/AIA 195 Stonyhurst "Earth-view" plot | 640 × 400 GIF, 90,287 B (`4d8b1aec…`): an IDL plot with axes and observation time (2012/06/01 23:55:30). The map area is about 540 × 270. | Not usable (resolution, plot furniture). Cross-check only. |
| C4 | SDO/AIA Carrington maps, SSC (DOI 10.48322/v66w-8e77; FITS `…/carrmaps/aia/cm/fits/`, about 13 MB `.fts.gz`; PNG 1060 × 590) | One central-meridian strip per day over a 27-day rotation; US government work; latest listed CR 2297 (June 2025) | `cmAIA193cr2290C0.png` (Oct–Nov 2024) shows vertical streaks, a black band at the south pole, and longitudes up to 27 days apart. | Not recommended (time-mixed, artefacted). The only recent all-longitude product inspected here, so kept for Chad as an alternative. |
| C5 | NASA SVS 30362, "Full Map of the Sun's Surface" (304 Å, 1 Jan – 27 Sep 2012) | Movie in Carrington coordinates (credit NASA JPL); 4104 × 2304 TIFF (12.4 MB), MP4 up to 4096 × 2304 | No projection named; 16:9 frames, not 2:1. | Not validated; not pursued. |
| C6 | IDOC/MEDOC synchronous synoptic maps of HMI continuum (visible light) | Daily maps from a weighted 30-day queue of HMI images shifted by a differential-rotation model | The portal redirected to an ESA Space Weather sign-in, so it was **not accessible without sign-in in this assessment**. Its rights were not established either way. The product is a model-shifted blend, not an observation of one time. | Not pursued. The only visible-light all-longitude product found in this search. |

## 3. The C1 trial (evidence `docs/research/sun-a/`)

**Inputs.** sunpy's published sample files, from repository `sunpy/data` via GitHub's LFS host. Each sha256 equals the LFS pointer's object id; there is one checkpoint per file in `checkpoints.log`, and the files are retained on the Mac (§4).

| File | Instrument | Observed (UTC) | Pixels | Observer |
|---|---|---|---|---|
| `AIA20120601_000007_0193_lowres.fits` (996,480 B, `cab4f6d3…`) | SDO/AIA 193 Å, binned to 1024 by sunpy (2.40″/px) | 2012-06-01 00:00:07.84 | 1024² | Earth side, Carrington lon 272.8° |
| `20120601_000530_n4eua.fits` (2,064,960 B, `a68d03c6…`) | STEREO-A EUVI 195 Å (1.59″/px) | 00:05:30.83 | 2048² | Stonyhurst lon +116.3°, lat +6.8° |
| `20120601_000530_n4eub.fits` (1,909,440 B, `7030b57c…`) | STEREO-B EUVI 195 Å | 00:05:52.22 | 2048² | Stonyhurst lon −117.2°, lat −6.0° |

**Method** (`assess_sun_a_1.py`; sunpy 7.0.3, reproject 0.21.0, astropy 8.0.3; 6.6 s in the container):
- Every image is reprojected by interpolation onto one plate carrée Carrington grid of 0.25°/px (1440 × 720). All three use the same adopted radius of 695,700 km, a coordinate convention (sunpy's RSUN guide) and not a statement about where the emission sits.
- A sample may come from an image only where μ (cosine of the angle from that observer's disc centre) ≥ μ_min. **The μ cut is a geometric selection rule, not a positional-accuracy or calibration guarantee.**
- Per pixel, the image with the largest μ is chosen, with **no blending and no filling**.

**Coverage of the adopted sphere by accepted samples:**

| μ_min (max angle from disc centre) | Adopted-sphere area with an accepted sample | Every longitude sampled between | Area sampled by ≥ 2 images |
|---|---|---|---|
| 0.10 (84.3°) | 99.16 % | 72.6° S – 72.1° N | 35.84 % |
| **0.25 (75.5°)** | **94.61 %** | **54.375° S – 54.875° N** | 17.89 % |
| 0.40 (66.4°) | 85.24 % | 25.4° S – 27.4° N | 4.76 % |

**Beyond the fully sampled band at μ ≥ 0.25** (`assess_sun_a_2.py`, new in rev 2, same method and pinned inputs; `assess_sun_a_1.py` and its outputs unchanged):

| Latitude band | Share of the band's area with an accepted sample |
|---|---|
| 90° S – 80° S | 3.53 % |
| 80° S – 70° S | 42.98 % |
| 70° S – 54.375° S | 88.93 % |
| 54.375° S – 54.875° N | 100 % |
| 54.875° N – 70° N | 89.60 % |
| 70° N – 80° N | 41.30 % |
| 80° N – 90° N | 6.42 % |

The rows nearest each pole have no samples. A page would use this per-pixel mask: sampled pixels shown, unsampled pixels plain. **There are no uniformly blank caps starting at 54°.**

**Sources at μ ≥ 0.25:** AIA 30.72 %, EUVI-A 31.89 %, EUVI-B 32.00 % of the sphere's area. At the equator the joins fall at Carrington longitude 92°, 214° and 331°, halfway between the observers (EUVI-A 29.1°, EUVI-B 155.6°, AIA 272.8°).

**Intensity in the overlaps (μ ≥ 0.25):**
- AIA/EUVI-A: median 0.323 (p10 0.129, p90 0.699);
- AIA/EUVI-B: median 0.298 (0.117, 0.576);
- EUVI-A/EUVI-B: median 1.05 (0.52, 1.70).

The differences come from passband, units (DN), exposure (AIA 2.0 s, EUVI 8.0 s), and possibly viewing geometry and emission height. This trial does not separate those causes.

**Preview** (`preview_mu025_not_for_release.png`, `60ee56d3…`; source map `sources_mu025.png`):
- a **disclosed visual normalisation:** EUVI-A × 0.322917 and EUVI-B × 0.297940 (their median overlap ratios to AIA), a shared log stretch clipped at the 1st and 99.7th percentiles, and a fixed copper false colour;
- unsampled area in the page's plain colour (38, 43, 51).

All three joins are visible. The large coronal hole in the AIA panel is near black, darker than anything in the EUVI panels.

**Texture size for this preview** (not a release file): JPEG q90 is 142,951 B at 1440 × 720 and 236,753 B at 2048 × 1024. The Tides Sun texture is 332,048 B. These sizes belong to this preview only.

**What the trial does not establish:**
- full-resolution AIA (4096²) or archive-fetched level-1 EUVI;
- calibration level;
- AIA–EUVI response matching;
- independent orientation (to be checked against C2, C3 and a NOAA region list for 1 June 2012, as Tides did with SRS 329);
- any rights beyond those noted in §4.

## 4. Retention and rights

- **Retained:** `~/Documents/Mother Earth/_source-data/sun-reference-a/sun-a-sources-20120601.tar` (4,986,880 B, `1da69a21…c010`), holding the three FITS files, `SHA256SUMS` and `checkpoints.log`. Unpacked on the Mac, every sum verified OK.
- **Rights, still to establish (gate 4):**
  - each mission's data policy and credit line (SECCHI/STEREO for EUVI; NASA/SDO and the AIA science team for AIA);
  - the archive terms for the actual release inputs.
  
  The sunpy sample files are a distribution copy and would not be the release inputs. C2's CC BY 3.0 matters only if it is used as a cross-check figure.
- **No collector:** the reference would be a pinned file needing no hub job. The recent-image collector, its 3-hour age limit and its storage stay untouched.

## 5. Decisions for Chad (after GPT's recheck)

- **D1, which reference.** Provisional: (a) C1 for one stated date. Alternatives:
  - (b) C4, recent but time-mixed;
  - (c) no all-longitude reference, keeping the striped back.
- **D2, wavelength.** Provisional: 193/195 Å, the only one trialled. 304 Å and 171 Å are **unassessed**, not ready alternatives.
- **D3, how the composite is shown.** Two independent choices:
  - **D3a, brightness:** either (i) unnormalised, each image on its own stretch, or (ii) a disclosed visual normalisation like the preview's. Neither is a cross-calibration; both are labelled as such.
  - **D3b, seam marking:** none, thin seam lines, or a "which spacecraft" overlay (optional).
  
  Either D3a choice can be combined with any D3b choice. Whatever is chosen, the source-selection IDs and the gap mask are kept with the asset for verification.
- **D4, date.** Provisional: 1 June 2012 (trialled). 6 Feb 2011 (STEREO about 180° apart; NASA's first full-Sun release, not re-read here) is **unassessed**.
- **D5, μ cut-off.** Provisional: 0.25. At 0.10 coverage rises to 99.2 %, using strongly foreshortened limb samples.
- **D6:** settled by Chad's scope (`sun.html` only). Not asked again.

Choosing to pursue C1 can come now. A build request comes only after gates 1–4 are met for the actual release inputs.

## 6. Contract for the implementation proposal (once D1–D5 and the gates are settled)

- **Two modes, never merged.** "Reference Sun — observed composite" names:
  - the date and time span;
  - the instruments and passbands;
  - the adopted-sphere reprojection;
  - the joining and normalisation;
  - false colour;
  - the label "Reference composite — not the Sun now".
  
  "Recent Earth-facing image" stays exactly as today: freshness, mask, stripes, "file updated", expiry.
- **Orientation.** In reference mode, "Earth-facing side" means **as seen from Earth on the reference date** (Carrington lon 272.8° on 1 June 2012), or the control is relabelled neutrally. Reset restores a documented camera and mode. A mode switch never moves the Parker slider or changes its trajectory.
- **Time labels.** The reference date and the Parker trajectory dates are shown apart, with a mismatch note wherever both are in view.
- **Gaps.** Per-pixel mask; unsampled area plain. Nothing mirrored, repeated or generated.
- **No physical readout.** No brightness or temperature value is read from the reference pixels.
- **Failure paths.** Reference fails → plain body with explanation. Recent expired → "No recent picture", as now. No WebGL → text.
- **Tides protection.** `sunglobe.js`'s `sunB0`/`fitDisc`/`buildTexture` stay unchanged, and the Tides builder reproduces `sun-2026-11-25.jpg` byte for byte.
- **Checks, never claimed beyond what is run:**
  - rotation through all longitudes and the 0/360 seam;
  - mode switching;
  - keyboard and visible focus;
  - reduced motion;
  - 360 px width;
  - no WebGL;
  - texture bytes and one load;
  - render cost (the carried idle-loop limit applies).
  
  Real phone, Safari and screen reader stay unverified unless done.
- **Records.** Sources and REGISTER distinguish reference imagery, recent imagery and calculated positions.

## 7. GPT's findings and where they are answered

| Finding | Answer |
|---|---|
| A1, spherical-projection assumption and coverage wording | §0 (convention, not a surface), §3: adopted-sphere wording, μ as a selection rule, band table from the new `assess_sun_a_2.py`, per-pixel mask; overlap causes widened (§0, §3) |
| A2, withdraw global exclusivity claims | §0 "What this search found"; C2's later archive noted; C4 "the only recent product inspected here"; C6 "not accessible without sign-in in this assessment" |
| A3, D3 must match the preview | §3 preview described as a disclosed visual normalisation with its exact factors; D3 split into brightness (D3a) and seam marking (D3b); IDs and mask kept; overlay optional |
| A4, validation gates | §0 gates 1–4; §5 provisional choices and unassessed alternatives; D6 settled; numbers tied to the sample inputs |

## Change log

- Rev 2 (30 Nov 2026): answers GPT's A1–A4. Adds `docs/research/sun-a/assess_sun_a_2.py` and `assess_sun_a_2.out.json` (band coverage; same inputs, same method). Rev 1's numbers are unchanged.
- Rev 1 (30 Nov 2026): first issue.
