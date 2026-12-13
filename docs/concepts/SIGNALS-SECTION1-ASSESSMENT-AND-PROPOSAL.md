# SIGNALS section 1, Electromagnetic frequencies: assessment and bounded proposal (rev 2.3, for GPT's focused recheck of R5)

3 Dec 2026, Claude. Docs-only assessment, on Chad's go of 3 Dec 2026 ("Go: section 1 — Electromagnetic bands … one Cape Town-area band comparison using real dated products … Tell me before source downloads … No feature build yet."). Times are UTC unless marked SAST (UTC + 2). **Nothing is built, merged or deployed, and the hub is unchanged.**

> **Rev 2 (3 Dec 2026)** answers GPT's review `SIGNALS-SECTION1-ASSESSMENT-REVIEW-2026-12-03.md` (feasibility PASS; proposal REVISE R1–R4, plus other corrections), relayed by Chad with GPT's D1–D8 recommendations. Those recommendations are GPT's, not Chad's decisions or a build go.
> - **No new source bytes were fetched.** Rev 2 reuses the retained sample; all new numbers are computed from it (Claude Science runs in the cloud workspace; run record in Mac `check-rev2/`).
> - **Changes:** R1 is answered in §8.1–§8.2 and §7.2; R2 in §5; R3 in §7.3 and §8.4; R4 in §2.3. The other corrections are in §6.1, §7.1 and §2.2. The full list is in §12.
> - Rev 1 was main `70ccb7a` (sha256 `9ab87204…8462`). Rev 2 was main `d09f2f6` (`77ec1103…0b56`).

> **Rev 2.1 (3 Dec 2026, on Chad's instruction to read the USGS Known Issues page and review everything before replying to GPT):** USGS's Known Issues, Surface Reflectance and Surface Temperature pages were read **in full text** in the browser pane. Their caveats now replace the summary-level wording (§6.3). One rev 2 statement was corrected: the flagged cells are not "mostly shadow"; cloud-class flags are the larger share, and both sit mainly along the shoreline (§7.2). Three new measurements were added. D10 is strengthened (§10). No new source bytes. Changes are listed in §12.

> **Rev 2.2 (3 Dec 2026):** Chad approved D10 at the Mac ("go ahead and donwload it i am at the mac").
> - `SR_QA_AEROSOL.TIF` (3,455,079 B) was fetched 13:06:31–13:06:37 UTC by the same route. It matches USGS's SHA-512 (checked in the page and on the Mac) and is retained with `fetch-log-aerosol.json`; the source `SHA256SUMS` passes 15/15.
> - It is now analysed (§7.4). That changes the quality picture: the bright Cape Flats carry USGS's "high aerosol" level.
> - **New decision D11:** hide or mark those pixels. **D8 is affected:** both options exceed the 260,000 B first-open target (§7.4).

> **Rev 2.3 (3 Dec 2026)** answers GPT's focused recheck `SIGNALS-SECTION1-ASSESSMENT-REV22-RECHECK-2026-12-03.md`. GPT found R1–R4 closed, with 131 comparisons passed, and REVISE on one new item, R5 (aerosol integration).
> - **R5 is resolved in §8.6:** a separate aerosol overlay drawn only over opaque optical pixels; an aerosol-bearing place table; explicit pending and failure states; an offline check (`r5-check.json`).
> - **Wording softened as GPT asked:** the bright-target explanation is a possibility, not a finding, and the validity bit is "unsuitable as a per-pixel acceptance mask", not "unusable".
> - **Older cap and count sentences swept**, with historical figures labelled by revision.
> - GPT recommends D11 Mark and a 300,000 B first-open cap. These stay Chad's decisions.
> - No new source bytes.

> **Sample:** Chad approved the download on 3 Dec 2026 ("you have my full and explicit access … i am at the screen for the donwloads", replying to the stated source, purpose and size).
> - Eleven files were saved after each matched USGS's published SHA-512, and one metadata file was saved under a separate, labelled name (§2.2).
> - Retained on the Mac in `_source-data/signals-landsat/` (`SHA256SUMS`, `fetch-log.json`, `check-rev1/`, `check-rev2/`).
> - Evidence in the repo: `reviews/evidence/2026-12-03-signals-section1-assessment/`. Rev 1 files: `fetch-log.json`, `source-SHA256SUMS`, `measurements.json`, `sample-points.csv`. Rev 2 files: `source-SHA512-usgs-pins.txt`, `measurements-rev2.json`, `sample-points-rev2.csv`, `places-rev2.json`.

## 0. Bottom line

- **First chunk, as the master spec frames it:** one bounded region and one dated product, with a band/composite selector, a shared map extent, an instrument explanation and provenance.
- **Proposed product:** **Landsat 9 Collection 2 Level-2 Science Product, path 175 / row 084, acquired 25 Nov 2025, scene centre 08:35:57.99 UTC (10:35:58 SAST)**, product ID `LC09_L2SP_175084_20251125_20251126_02_T1` (Tier 1, `LPGS_16.5.0`, generated 2025-11-26 15:16:02 UTC).
  - The visible, near-infrared, shortwave-infrared and thermal-infrared bands come from **one overpass of one spacecraft**, so the comparison has **no date or time differences**.
  - Thermal is the **Level-2 surface temperature retrieval** (kelvin) with the producer's per-pixel **estimated uncertainty** (`ST_QA`). It is not display-coloured radiance.
  - The views are **historical**, and the page says so.
- **Proposed crop (rev 2, pinned on the native grid):**
  - scene columns 3135–4786, rows 724–2999, so 1,652 × 2,276 pixels at 30 m;
  - UTM edges x 250035…299595, y −3807585…−3739305 (EPSG:32634, as in the product);
  - shown as 826 × 1,138 cells at 60 m with the **same outer edges**.
  - It now includes **all of Robben Island** (northernmost island land 85 rows below the top edge), the city, Table Mountain, the whole peninsula to Cape Point, the Cape Flats and False Bay.
- **Integrity:** **11 of 11** retained data files are byte-identical to USGS's published SHA-512 checksums. The pins are now kept as a file (`source-SHA512-usgs-pins.txt`), not only as a match flag.
- **Quality policy (rev 2):**
  - Pixels with any quality problem in the bands a view uses are **excluded by default** (transparent). That covers missing data, cloud, dilated cloud, cirrus, cloud shadow, snow, terrain occlusion and saturation.
  - The exclusion is **conservative at 60 m**: a cell is excluded if any of its four 30 m pixels is.
  - A small **reasons picture sits under the view**, so excluded areas are shown by reason, not left blank. Under Mark (D11), a separate **aerosol overlay sits above** the optical views (§8.6).
  - Measured: 17,938 of 939,988 cells (1.91 %) are excluded by quality bits. 64.0 % of the flagged cells lie within 120 m of the shoreline, in both the cloud-class and the shadow flags, on a 0.16 %-cloud scene. USGS notes that its cloud and shadow indicators can report erroneous conditions (§6.3); Mother Earth shows the flags without reinterpreting them.
  - The aerosol-quality band (USGS's recommendation for these water and aerosol problems) was acquired in rev 2.2 (D10). "High aerosol" covers 4.6 % of pixels, mostly the bright Cape Flats, and Mitchells Plain is among them. Whether to mark or hide those pixels is D11 (§7.4).
- **Representative measured costs (current, rev 2.3, Mark):**
  - views at 60 m WebP q90 with transparency: natural colour 220,860 B, near infrared 204,140 B, shortwave infrared 231,258 B, thermal (fixed `cividis` palette) 80,406 B;
  - reasons underlay 8,234 B; aerosol overlay (1-bit) 20,578 B; aerosol-bearing place table 4,385 B;
  - **first open ≤ 284,057 B** with the module at its 30,000 B cap: 15,943 B under GPT's recommended 300,000 B, over the earlier 260,000 B target (D8).
- **Historical estimates** (superseded):
  - rev 2: ≈ 262,177 B (no aerosol handling, 3,083 B table);
  - rev 2.2: ≈ 287,293 B (Mark as one 8-class mask) and ≈ 302,173 B (Exclude).
  - The final figure is measured at preview (§8.4).
- **Rights:** USGS states no restrictions on Landsat data and asks for a source statement and the dataset DOI `10.5066/P9OGBGM6` (§4).
- **Not in this chunk:** Sentinel-2 (no thermal band; §3.4), radar/microwave, NASA GIBS (true-colour pictures only), any live feed or hub collector.

## 1. What was done, by evidence level

| Level | Done |
|---|---|
| Documentation checked | NASA Landsat band table; USGS Collection 2 Level-2, QA-band, surface-temperature, data-citation and redistribution pages; Copernicus Sentinel legal notice; Planetary Computer Supplemental Terms (full text read in the pane) |
| Responses read | Planetary Computer STAC searches (Landsat, Sentinel-2); USGS LandsatLook STAC items for this product (SR and ST: `file:checksum`, QA bit tables, geometric accuracy, **`eo:bands` centre wavelengths**, read again for rev 2); GIBS WMTS capabilities; HEAD sizes of all 23 product files |
| Bytes fetched | 12 files from the Planetary Computer mirror, 3 Dec 2026 12:15:16–12:17:31 UTC; **none in rev 2** |
| Data parsed | All ten rasters (rasterio 1.5.2), MTL.txt, the mirror MTL.json, the GeoTIFF tiepoint tags (Pillow) |
| Derivative validated | Rev 1: trial 60 m views (RGB, no transparency). **Rev 2:** representative 60 m RGBA views with the quality policy applied, a palette thermal view, a quality-mask picture and the place table, each decoded back and checked (alpha count, mask classes), plus a marker-placement check. **No page or module was written.** |

## 2. Retained sample (Mac `_source-data/signals-landsat/`)

### 2.1 Files

| File (prefix `LC09_L2SP_175084_20251125_20251126_02_T1_`) | Bytes | USGS SHA-512 |
|---|---|---|
| `SR_B2.TIF` (blue) | 81,447,840 | match |
| `SR_B3.TIF` (green) | 81,193,238 | match |
| `SR_B4.TIF` (red) | 81,701,632 | match |
| `SR_B5.TIF` (near infrared) | 81,926,917 | match |
| `SR_B6.TIF` (shortwave infrared 1) | 81,273,434 | match |
| `SR_B7.TIF` (shortwave infrared 2) | 80,039,711 | match |
| `ST_B10.TIF` (surface temperature) | 63,302,065 | match |
| `ST_QA.TIF` (surface temperature uncertainty) | 10,955,457 | match |
| `QA_PIXEL.TIF` (pixel quality) | 600,949 | match |
| `QA_RADSAT.TIF` (saturation, terrain occlusion) | 223,369 | match |
| `MTL.txt` (product metadata) | 15,293 | match |
| `MTL.planetarycomputer-copy.json` | 14,424 | **no match** (§2.2) |
| `SR_QA_AEROSOL.TIF` (aerosol quality; rev 2.2, D10) | 3,455,079 | match |

- `SHA256SUMS` covers the 12 files plus `fetch-log.json`: 13/13 OK, again at rev 2.
- `fetch-log.json` records per file: HTTP status, bytes, SHA-256, SHA-512, the match result, the mirror's ETag and Last-Modified, and fetch times. It holds **no access token**.
- **Provider pins (rev 2, answering GPT's R4 note):** `source-SHA512-usgs-pins.txt` lists the 11 SHA-512 values. Each equals the USGS LandsatLook STAC `file:checksum` with the multihash prefix `1340` removed. A later builder checks its inputs against these values, not against a stored match flag.
- **Route:** Claude in Chrome. A page on `planetarycomputer.microsoft.com` fetched each file with an anonymous token, hashed it in the page and compared the SHA-512 with USGS's value, and only then saved the file. The cloud workspace and the Mac's shell cannot reach these hosts.

### 2.2 The mirror's MTL.json (comparison corrected in rev 2)

- The mirror's `MTL.json` has the same length as USGS's (14,424 B) but a different SHA-512. GPT independently confirms this.
- **Rev 1 compared the two files after flattening, which was the wrong method.** MTL repeats 70 leaf names across groups; Level-1 and Level-2 both have `REFLECTANCE_MULT_BAND_4`, for example.
- **Rev 2 compares by full group path:** 324 paths in each file, the same 324, **0 value differences**.
- Two of those paths:
  - `LEVEL2_SURFACE_REFLECTANCE_PARAMETERS/REFLECTANCE_MULT_BAND_4 = 2.75e-05` (ADD `-0.2`);
  - `LEVEL1_RADIOMETRIC_RESCALING/REFLECTANCE_MULT_BAND_4 = 2.0000E-05` (ADD `-0.100000`).
- **The Level-2 values are the ones used.** Rev 1's numbers used the USGS Level-2 constants directly, so they are unaffected.
- **`MTL.txt` (verified) remains the metadata of record.** The JSON copy is kept, labelled, and not used.

### 2.3 Trial checksum manifest (R4)

- **Fault:** rev 1's `check-rev1/SHA256SUMS` listed itself with a stale hash (`a14f94d2…bcdb4`; the file's actual hash `caffdfaa…f440`), exactly as GPT reports. The 8 payload entries passed.
- **Repair:**
  - the old list is preserved as `check-rev1/SHA256SUMS.rev1-self-listed.preserved` (`caffdfaa…f440`);
  - a new `SHA256SUMS` excluding itself lists the 8 payload files, 8/8 OK (`2783e17c…b2b6`).
  - The source manifest stays 13/13.
  - `check-rev2/SHA256SUMS` was generated without itself from the start (11/11 OK).
- This was a manifest-generation fault, not data corruption.

## 3. Sources and access (checked 3 Dec 2026)

### 3.1 Landsat Collection 2 Level-2 (proposed)

- **USGS route:** EarthExplorer / LandsatLook downloads need a free EROS login. The STAC metadata is anonymous, and its asset `href` redirects (not followed). **Not used; no account created.**
- **USGS on AWS:** requester-pays. Not used.
- **Microsoft Planetary Computer (used):** anonymous STAC and an anonymous short-lived token. The files are the USGS product files under the USGS names.
- **Integrity without an account:** USGS publishes a SHA-512 per file in its STAC; 11/11 match (§2.1).

### 3.2 Scene and date choice

- Search: Planetary Computer `landsat-c2-l2`, bbox 18.35–18.75° E, 34.15–33.80° S, 2025-01-01 to 2026-12-03, cloud < 5 %: 32 items on 175/083 and 175/084.
- **Row 083 does not cover the peninsula** (its southern edge crosses about 33.97° S at 18.35° E). Row 084 from the same pass does.
- **25 Nov 2025, Landsat 9, 175/084:** scene cloud 0.16 %, land cloud 0.05 %, image quality OLI 9 and TIRS 9, Tier 1, sun elevation 60.8°, azimuth 69.5°.
  - It is the clearest Landsat 9 scene of 175/084 that also has a same-morning Sentinel-2C acquisition (kept for a later pairing).
- (Claude's search; GPT did not repeat it.)

### 3.3 NASA GIBS (checked, not proposed)

- GIBS lists `HLS_L30_…` and `HLS_S30_Nadir_BRDF_Adjusted_Reflectance`, one rendering each, with no SWIR or thermal layer. It cannot provide the band comparison, and it is a different processing chain.

### 3.4 Sentinel-2 (checked, deferred)

- Sentinel-2C L2A, tile 34HBH, datatake 25 Nov 2025 08:23:11 UTC (datastrip sensing start 08:37:24 UTC), cloud 0.028 %, baseline 05.11.
  - *Dated cross-reference (13 Dec 2026, C7; the wording above is kept as recorded):* 08:23:11 is the datatake start and 08:37:24 the northern datastrip start; neither is when Cape Town was imaged. The tile-average sensing times are 08:50:01.797 and 08:50:08.401 UTC, about 14 minutes after Landsat. See `docs/concepts/SIGNALS-C7-SENTINEL2-PAIRING-ASSESSMENT.md` §2.3.
- **Deferred because:**
  - it has no thermal band;
  - the tile is split across two products;
  - its grid differs: EPSG 32734 against Landsat's EPSG 32634, with the pixel-origin conventions of the two agencies also differing;
  - pairing two instruments needs its own registration contract.
- **Rights if used later:** free, full and open, with "Contains modified Copernicus Sentinel data [Year]".

## 4. Rights, attribution and citation

- **Landsat (USGS):**
  - USGS states that there are no restrictions on Landsat data downloaded from it and that the data may be used or redistributed as desired, with a statement of the data source requested.
  - Landsat data in the cloud remain an official USGS public-domain record.
  - Cite the Level-2 dataset (DOI 10.5066/P9OGBGM6). Optional credit: "Landsat Collection 2 Level-2 image courtesy of the U.S. Geological Survey."
  - **Proposed page credit:** "Landsat 9 Collection 2 Level-2 image courtesy of the U.S. Geological Survey (dataset DOI 10.5066/P9OGBGM6). Pictures, readouts and tables by Mother Earth."
  - **Recorded discrepancy:** the Planetary Computer STAC `license` field reads `proprietary` with no link, and lists NASA and USGS as licensors and Microsoft as host. The producer's statement governs the identical USGS bytes (GPT agrees: hosting does not change ownership).
- **Planetary Computer (transport):**
  - tokens are personal, expire and must not be shared or published; the service is a "Preview";
  - no token goes into records or assets;
  - the page never fetches from the mirror.
- **REGISTER:** a Landsat entry is needed before release. **No REGISTER change in this assessment.**

## 5. Crop, time and registration (revised in rev 2; answers R2)

### 5.1 The pinned crop

- **Defined on the native grid, not as a latitude/longitude box:**
  - scene `col_off` 3135, `row_off` 724, width 1,652, height 2,276 (both even);
  - CRS **EPSG:32634** (UTM zone 34, WGS84), kept exactly as the product uses it, negative northings included; not converted to EPSG:32734.
- **30 m pixel-edge transform:** `[30, 0, 250035, 0, −30, −3739305]`. Edges x 250035…299595, y −3807585…−3739305.
- **60 m display grid:** 826 × 1,138 cells, transform `[60, 0, 250035, 0, −60, −3739305]`, **the same outer edges**.
  - Every cell is the 2 × 2 block of native pixels (col 2j…2j+1, row 2i…2i+1). **No native pixel is dropped:** rev 1's trial dropped the last column and row, 3,833 pixels, as GPT found.
  - The picture is placed exactly on these edges, never stretched over a different extent.
- **Corners in longitude/latitude (for provenance only):**
  - NW 18.3010° E, 33.7644° S; NE 18.8358° E, 33.7749° S;
  - SW 18.2814° E, 34.3795° S; SE 18.8201° E, 34.3903° S.
  - The crop is a UTM rectangle, so it is **not** a latitude/longitude rectangle.
- **Robben Island:** the island's northernmost land pixel (by QA_PIXEL water bit 0, columns covering 18.33–18.40° E) is crop row 85, about 33.788° S. The island is complete inside the crop. Rev 1's crop (north edge row 817) clipped it.
- **Fill:** no QA fill. Per-band DN 0 in the crop: B2 93, B3 5, B4 3, B5 1, B6 0, B7 0, B10 0. ST_QA −9999: 0.

### 5.2 Half-pixel convention

- The GeoTIFF is **PixelIsPoint** (`GTRasterTypeGeoKey` = 2). Its tiepoint (0, 0) → (156000, −3717600) is the **centre** of the first pixel (`ModelTiepointTag`, `ModelPixelScaleTag` 30 m).
- So the pixel-edge origin is **155985, −3717585**, which is what rasterio reports. GPT reached the same adjustment independently with libtiff.
- All edges above are pixel edges.

### 5.3 Markers

- A marker's place is computed from its coordinate, not interpolated in a geographic box:
  - longitude/latitude → EPSG:32634 (pyproj);
  - crop pixel = floor((x − 250035)/30), floor((−3739305 − y)/30);
  - display position = ((x − 250035)/60, (−3739305 − y)/60) in 60 m cell units from the NW corner.
- The marker sits on that point. Its footprint is drawn as the **30 m source pixel** whose values are shown, inside the 60 m cell.
- **Check (all eight places):**
  - each coordinate falls inside the stated 30 m pixel and the stated 60 m cell;
  - every cell is opaque (not excluded);
  - the displayed natural-colour value differs from the mean of the cell's four native pixels by at most 6 of 255, which is WebP q90 loss (`sample-points-rev2.csv` holds pixel and cell centres and edges).

### 5.4 Time, orientation and accuracy

- **Time:** one scene-centre time, 08:35:57.99 UTC; no per-pixel times. All bands are from the same overpass.
- **Orientation:** native UTM grid. Grid north differs from true north by 1.35–1.45° here (pyproj meridian convergence), and the page states it. No reprojection in this chunk.
- **Registration within the product:**
  - USGS supplies all bands on one 30 m grid (`GRID_CELL_SIZE_REFLECTIVE = GRID_CELL_SIZE_THERMAL = 30.00`, `RESAMPLING_OPTION = CUBIC_CONVOLUTION`);
  - all ten files have identical CRS, transform and shape (checked by Claude and independently by GPT);
  - model RMSE 9.404 m (x 6.315, y 6.969), 408 ground control points.

## 6. What the data mean

### 6.1 Bands (centre wavelengths corrected in rev 2)

Rev 1 quoted the mirror's STAC centres for B5/B6 (0.87/1.61 µm). **Rev 2 uses USGS's own LandsatLook STAC `eo:bands` for this product** (read 3 Dec 2026): B2 0.48, B3 0.56, B4 0.65, **B5 0.86**, **B6 1.60**, B7 2.20, B10 10.9 µm (B10 `gsd` 100 m). Frequencies are recomputed from these. Rounded centres are labels for orientation, not the spectral response.

| Band | Instrument | Range (µm), NASA table | USGS STAC centre (µm) | Centre frequency (c = f λ, vacuum) | Native sampling | Quantity |
|---|---|---|---|---|---|---|
| 2 Blue | OLI-2 | 0.45–0.51 | 0.48 | 624.6 THz | 30 m | surface reflectance |
| 3 Green | OLI-2 | 0.53–0.59 | 0.56 | 535.3 THz | 30 m | surface reflectance |
| 4 Red | OLI-2 | 0.64–0.67 | 0.65 | 461.2 THz | 30 m | surface reflectance |
| 5 Near infrared | OLI-2 | 0.85–0.88 | 0.86 | 348.6 THz | 30 m | surface reflectance |
| 6 Shortwave infrared 1 | OLI-2 | 1.57–1.65 | 1.60 | 187.4 THz | 30 m | surface reflectance |
| 7 Shortwave infrared 2 | OLI-2 | 2.11–2.29 | 2.20 | 136.3 THz | 30 m | surface reflectance |
| 10 Thermal infrared 1 | TIRS-2 | 10.6–11.19 | 10.9 | 27.5 THz | **100 m**, delivered resampled to 30 m | surface temperature (K) |

- Range frequencies: 587.8–666.2, 508.1–565.6, 447.5–468.4, 340.7–352.7, 181.7–191.0, 130.9–142.1 and 26.8–28.3 THz.
- **The NASA band ranges are the physical labels on the page.** A band integrates over its response, and the gaps between bands are unobserved, so there is no wavelength slider.
- **Reflected vs emitted:**
  - Bands 2–7: reflected sunlight, converted to surface reflectance by USGS LaSRC 1.6.0.
  - Band 10: emitted thermal radiance, converted to surface temperature by USGS `st_1.5.0` (GEOS-5 IT reanalysis, VIIRS air-temperature input, emissivity).
  - Surface temperature is the **skin temperature of the surface**, not air temperature.

### 6.2 Scaling, fill and quality

- **Surface reflectance:** DN × 0.0000275 − 0.2 (Level-2 group in MTL). Fill DN 0. MTL band 4 range −0.199972…1.602213.
- **Surface temperature:** K = DN × 0.00341802 + 149.0. Fill DN 0. MTL range 149.003418…372.999941 K.
- **ST_QA:** K = DN × 0.01, int16, fill −9999. **A value of 0 is a valid (non-fill) uncertainty.** None occurs in this crop.
- **QA_PIXEL bits:**
  - 0 fill, 1 dilated cloud, 2 cirrus, 3 cloud, 4 cloud shadow, 5 snow, 6 clear, 7 water;
  - 8–15 confidence pairs.
  - **Bit 6 ("clear") only means not cloud or dilated cloud.** It is not a general good-pixel flag: 32,114 pixels in the rev 2 crop (30,227 in rev 1's crop, matching GPT) are both "clear" and flagged cloud shadow.
- **QA_RADSAT bits:** 0–6 saturation in bands 1–7, 8 band 9, 11 terrain occlusion. **Band 10 has no saturation bit.**
- **SR_QA_AEROSOL** was acquired in rev 2.2 (§7.4).

### 6.3 USGS caveats read in full (rev 2.1)

- **Pages read** (full page text in the browser pane, 3 Dec 2026): Landsat Collection 2 Known Issues; Collection 2 Surface Reflectance; Collection 2 Surface Temperature. Rev 2's summary-level wording is replaced by what these pages state (§7.1, §7.2, §8.2).
- **Relevant to this scene:**
  - SR overcorrection over water and bright surfaces (negative and > 1 values);
  - SR "NoData" pixels not flagged in QA;
  - bands 1–2 not for analysis;
  - high aerosol;
  - coastal small-land conditions;
  - erroneous cloud and shadow indicators;
  - ST blockiness, the vegetation-adjustment anomaly, ASTER GED gaps (none here), and the ST error near clouds.
- **Not relevant:** the MSS calibration file, Landsat 4–7 LEDAPS opacity, the 2021 OMI ozone files (Landsat 7), and the Landsat 4–7 QA clear-bit discrepancy (USGS says it does not affect Landsat 8; Landsat 9 is not named).
- **Version note:** the SR page names LaSRC 1.5.0 and the Known Issues text describes 1.5.0, while this product's MTL states `ALGORITHM_SOURCE_SURFACE_REFLECTANCE = LaSRC_1.6.0`. The product metadata is recorded as stated. Whether 1.6.0 changes any described behaviour is not documented on these pages.

## 7. Measured values (from the retained files; Claude Science runs)

### 7.1 Rev 1 crop (kept; reproduced by GPT)

- **Crop:** 1,651 × 2,183 pixels from row 817. These values are superseded for the proposal by §7.2 but remain correct for that crop.
- **QA_PIXEL:** fill 0, snow 0, cirrus 0; cloud 6,948 (0.193 %), shadow 34,593 (0.960 %), dilated 22,361 (0.620 %); clear 3,574,824; water 1,899,936. Saturated in any of bands 1–7: 56.
- **Reflectance** (p1 / p50 / p99; fill DN 0; negative; > 1):

| Band | p1 | p50 | p99 | fill | negative | > 1 |
|---|---|---|---|---|---|---|
| B2 | 0.0009 | 0.0197 | 0.1750 | 87 | 20,176 | 1 |
| B3 | 0.0050 | 0.0222 | 0.2242 | 5 | 1,498 | 0 |
| B4 | −0.0025 | 0.0122 | 0.2658 | 3 | 307,247 | 1 |
| B5 | −0.0025 | 0.0125 | 0.4264 | 1 | 655,102 | 3 |
| B6 | 0.0004 | 0.0186 | 0.4418 | 0 | 1,981 | 27 |
| B7 | 0.0005 | 0.0177 | 0.3615 | 0 | 72 | 42 |

- **Negative reflectance (wording corrected in rev 2):** 96.48 % (red) and 97.60 % (NIR) of the negative values fall on pixels flagged water (GPT: 96.4794 % / 97.6002 %).
  - Negative outputs are **non-physical results of the atmospheric correction**: there is no negative reflection.
  - **USGS Known Issues (read in full, 3 Dec 2026)** describe exactly this:
    - Collection 2 LaSRC attempts aerosol retrieval on every non-fill pixel. Over water the retrieval "frequently fail[s]", and high aerosol values from land or cloud can be propagated into water by the gap-filling. The resulting overcorrection usually gives surface reflectance < 0, especially over shadowed water.
    - Values > 1 can come from overcorrection over bright, non-Lambertian surfaces.
    - USGS recommends using the Aerosol QA band (retrieval validity bit 1, aerosol level bits 6–7) to exclude invalid or high-aerosol retrievals (D10).
  - **Measured (rev 2.1, new crop):** the 312,165 water pixels with negative red reflectance have a median distance of 2,147 m to the nearest non-water pixel; 26.1 % are within 1 km. So the negatives are widespread over open water, not only at the coast. Claude does not attribute them to a specific mechanism without the aerosol band.
  - **Per-band "NoData" (DN 0):** Known Issues explain that dark targets whose computed reflectance falls below the −0.2 minimum are scaled to 0, the fill value, while QA_PIXEL does not flag them. Here 97 such pixels: 61 on water, 16 shadow-flagged, 42 cloud or dilated cloud, and **55 carrying the QA "clear" bit**. This is why §8.1 treats DN 0 per band, independently of QA_PIXEL.
  - That water is dark in NIR/SWIR is general physics. **It does not validate the correction at these pixels.**
  - Signed values are kept in the numbers; the pictures clip them, and the page says so.
- **Surface temperature:** 283.44–333.99 K, median 291.86. Water median 288.27 K, land 317.45 K. ST_QA median 2.09 K, p90 3.44, p99 5.59, max 6.31.

### 7.2 Rev 2 crop under the quality policy (answers R1's acceptance)

- **Crop:** 3,759,952 native pixels; 939,988 cells at 60 m.
- **QA_PIXEL bits (pixels):** fill 0, dilated 23,189, cirrus 0, cloud 7,222, shadow 36,651, snow 0. Terrain occlusion 0. Saturated in any of bands 1–7: 101. ST_QA = 0: none.
- **Per view** (pixels / 60 m cells; "QA" = QA_PIXEL bits 0–5 or terrain occlusion; "saturated" = only the bands the view uses):

| View (bands) | Missing px / cells | QA-flagged px / cells | Saturated px / cells | **Excluded cells** |
|---|---|---|---|---|
| Natural colour (4, 3, 2) | 96 / 71 | 62,525 / 17,938 | 7 / 5 | **17,975 (1.91 %)** |
| Near infrared (5, 4, 3) | 9 / 8 | 62,525 / 17,938 | 4 / 4 | **17,948** |
| Shortwave infrared (7, 6, 4) | 3 / 3 | 62,525 / 17,938 | 99 / 51 | **17,991** |
| Thermal (10) | 0 / 0 | 62,525 / 17,938 | n/a | **17,938 (1.91 %)** |

- **Where the flagged cells are (corrected in rev 2.1):**
  - quality-mask classes in cells: cloud/dilated/cirrus 9,297; shadow 8,602; missing 72; saturated 50; snow 0; occluded 0.
  - **64.0 % of all QA-flagged cells lie within 120 m of the land/water boundary:** cloud-class 67.2 % (67.1 % on land-only cells), shadow 61.0 % (82.5 % land-only, none water-only).
  - Rev 2's "mostly a thin band of cloud-shadow flags" was wrong about the class. A visual check on a white background hid the white cloud class; the class counts were right.
  - USGS's SR page states that its cloud and cloud-shadow indicators are known to report erroneous conditions where temperature differentials are too large or too small. On a 0.16 %-cloud scene, many of these shoreline flags may be such cases.
  - **Mother Earth does not reinterpret the flags:** they are excluded and shown by reason, and the page says that USGS notes the masks can be wrong.
- **Eight places** (`sample-points-rev2.csv`, the same 30 m pixels as rev 1: scene rows/columns unchanged):
  - fill, dilated, cirrus, cloud, shadow, snow: all **0**;
  - terrain occlusion **0**; saturation in bands 2–7 **0**;
  - their 60 m cells are **not excluded** in any view.
  - **Aerosol quality (rev 2.2, §7.4):** six places low; Sea off Cape Point medium; **Mitchells Plain high**, so its optical values carry USGS's caution.

| Place (30 m pixel) | Surface | Red B4 | NIR B5 | SWIR1 B6 | Surface temperature ± estimated uncertainty |
|---|---|---|---|---|---|
| Table Mountain plateau | land | 0.0527 | 0.1378 | 0.2217 | 37.3 ± 3.0 °C |
| Atlantic off Sea Point | sea | 0.0009 | 0.0003 | 0.0025 | 11.4 ± 2.2 °C |
| False Bay centre | sea | 0.0002 | −0.0013 | 0.0009 | 17.4 ± 2.1 °C |
| Cape Town CBD | land | 0.1117 | 0.2099 | 0.1860 | 42.8 ± 2.9 °C |
| Mitchells Plain, Cape Flats | land | 0.1828 | 0.2339 | 0.2956 | 47.9 ± 2.0 °C |
| **Sea off Cape Point** | sea | 0.0189 | 0.0210 | 0.0228 | 16.2 ± 5.4 °C |
| Kirstenbosch Garden | land | 0.0479 | 0.4390 | 0.1896 | 35.6 ± 2.4 °C |
| **Muizenberg, beach sand (land pixel)** | land | 0.1579 | 0.2090 | 0.2410 | 37.8 ± 4.9 °C |

  - **On screen:** one decimal for temperature and uncertainty.
  - **In records:** native DNs, K to 4 decimals, uncertainty DN (`sample-points-rev2.csv`, `places-rev2.json`).
  - Each value belongs to **one 30 m pixel on 25 Nov 2025 at 08:36 UTC**, not to the whole named place. Muizenberg's value is sunlit sand, not sea or surf temperature.
  - There is no independent field validation.

### 7.3 Representative derivative sizes (rev 2; answers R3)

- **Encoding:**
  - each view is a 60 m, 826 × 1,138 RGBA WebP, quality 90, `alpha_quality` 100 (lossless alpha), `method` 6;
  - excluded cells have alpha 0 and RGB 0 (decoded alpha-0 counts equal the excluded counts above, checked);
  - fixed linear stretches: reflectance 0–0.30 (natural), 0–0.45 (NIR, SWIR); temperature 280–335 K mapped through a fixed 256-step `cividis` lookup table.

| File | Bytes |
|---|---|
| Natural colour (4-3-2) | **220,860** |
| Near infrared (5-4-3) | 204,140 |
| Shortwave infrared (7-6-4) | 231,258 |
| Thermal, `cividis` | 80,406 |
| Quality mask (4-bit palette PNG, 7 classes, class 0 transparent; decoded equal to the class array) | **8,234** |
| Place table JSON (8 places, display and record values) | **3,083** |
| All six | 747,981 |

- **First open (natural colour default; the mask and table load with it):** module ≤ 30,000 (cap, not yet written) + 220,860 + 8,234 + 3,083 = **≤ 262,177 B**.
  - *(Rev 2 figure, superseded by §8.6 and D8.)* That is **2,177 B over the 260,000 B provisional target if the module uses its whole cap**, and within it if the module is ≤ 27,823 B (section 10's module was 24,991 B).
  - Not measured yet: HTML/CSS growth and request overhead. The preview measures the real total.
  - Two levers if needed: natural colour at a lower WebP quality, or a slightly larger first-open cap. **Either needs Chad's word.**
- **Largest single view:** 231,258 B (SWIR). The rev 1 figures (684,022 B for four RGB trials without transparency, grey thermal) were trials, not the proposed deliverable. Rev 1's "about 214 KB per view" was an average and is withdrawn.
- **Per-pixel numeric grids:** rev 1 measured nine complete layers sampled by stride (2.73 MB at 120 m). That does not rule out every per-pixel design; it only shows that this one is heavy. The place table stays the first-chunk choice. GPT reproduced the same order of magnitude (2,735,178 B in its environment).

### 7.4 Aerosol quality (rev 2.2; `SR_QA_AEROSOL`, same grid as the other files: checked)

- **Bits (USGS STAC classification):**
  - 0 fill; 1 retrieval valid; 2 water (the aerosol routine's own water flag); 5 interpolated;
  - 6–7 aerosol level (0 climatology, 1 low, 2 medium, 3 high).
- **The validity bit is unsuitable as a per-pixel acceptance mask** (it stays meaningful at retrieval centres):
  - LaSRC retrieves aerosol at the centre of 3 × 3 windows and interpolates the other pixels (Known Issues). 3,341,743 of the 3,759,952 crop pixels (88.9 %) are marked interpolated, and none of them carries the validity bit.
  - Among the 418,209 retrieval centres, 286,756 are valid and 131,453 (31.4 %) invalid. Their values were gap-filled.
  - A `valid == 1` acceptance mask would therefore reject about 92 % of the scene, treating every interpolated pixel as a demonstrated failure, which they are not. **It is not proposed.**
- **Aerosol level** (pixels):
  - climatology 0; low 2,237,477; medium 1,349,510; **high 172,965 (4.6 %)**;
  - land: 8.13 % high, 12.48 % medium; water: 1.30 % high, 57.82 % medium.
- **How it relates to the problem pixels:**
  - **DN-0 "NoData":** 93 of 97 are high aerosol, consistent with Known Issues' overcorrection mechanism.
  - **Reflectance > 1:** 83 pixels, of which 18 are high.
  - **Negative red reflectance:** 323,640 pixels; levels low 189,154, medium 124,352, high 10,134. Most negatives are **not** at high level, so the aerosol band does not by itself explain or mark them. They stay signed in numbers and clipped in pictures, with the Known Issues caveat.
- **Where high aerosol sits:**
  - In 60 m cells not already QA-flagged, 56,132 cells carry high aerosol; 61.5 % of them are east of 18.55° E.
  - They are mainly the bright urban and sandy Cape Flats (Mitchells Plain, Philippi, the False Bay dune belt), with smaller patches in the city bowl and northern suburbs.
  - This pattern is **consistent with** the Known Issue that high aerosol can be inappropriately retrieved over bright targets, causing overcorrection. It is **a possible explanation, not a finding**: it does not show that these flags are false, that aerosol was physically absent, or how large any reflectance error is.
  - Aerosol level is a qualitative category. Low or medium does not prove accurate reflectance, and it does not make a negative value valid.
  - Picture: `check-rev2/quality-mask-60m-with-aerosol.png`, high aerosol in yellow.
- **Eight places** (`sample-points-aerosol.csv`):
  - **Mitchells Plain: high.** Its optical values carry USGS's caution and are not shown as clean.
  - **Sea off Cape Point: medium**, with the aerosol routine's water bit 0 although QA_PIXEL flags water.
  - The other six: low.
  - All eight are interpolated (not retrieval centres). The thermal values are not affected: the aerosol QA belongs to surface reflectance only.
- **Two options for the optical views (D11), measured in rev 2.2** (the single-mask Mark design below is superseded by the §8.6 overlay) (excluded cells per view / first-open estimate with the module at its 30,000 B cap and the 3,083 B table):

| Option | Natural / NIR / SWIR excluded cells | Natural view | Mask | First open |
|---|---|---|---|---|
| Rev 2 (aerosol ignored) | 17,975 / 17,948 / 17,991 (1.91 %) | 220,860 | 8,234 | 262,177 |
| **Mark:** high-aerosol cells drawn, covered by a default-on yellow mask class (8th class) | same as rev 2 | 220,860 | 33,350 | **287,293** |
| **Exclude:** high-aerosol cells transparent, reason shown by the mask | 73,428 / 73,428 / 73,461 (7.81 %) | 235,740 | 33,350 | **302,173** |

  - *(Rev 2.2; superseded by §8.6: Mark is now ≤ 284,057 B against GPT's recommended 300,000 B.)* **Both options exceed the 260,000 B provisional first-open target.** D8 needs Chad's word either way: a higher cap, or a lighter mask/table/picture.
  - Untried savings: a 120 m mask; or loading the aerosol class only when an optical view is shown.

## 8. Display contract (proposal; revised in rev 2)

### 8.1 Validity rules (answers R1.1–R1.3)

- **Source numbers (table):** a band value is missing if its DN is 0 (per band, independent of QA_PIXEL). Surface temperature is missing if `ST_B10` DN is 0 or `ST_QA` is −9999. **`ST_QA` = 0 is valid.**
  - Each place row shows its flags. None of the eight has a QA_PIXEL or QA_RADSAT flag (cloud, shadow, snow, fill, saturation, occlusion). **Aerosol is separate:** Mitchells Plain is high (§7.4, §8.6).
- **Optical views:** a 30 m pixel is excluded if any of the following holds:
  - any band the view uses is missing;
  - QA_PIXEL fill, dilated cloud, cirrus, cloud, cloud shadow or snow;
  - QA_RADSAT terrain occlusion;
  - QA_RADSAT saturation **in a band the view uses** (natural: bands 4, 3, 2; NIR: 5, 4, 3; SWIR: 7, 6, 4).
- **Aerosol (D11):** high aerosol level (bits 6–7 = 3). Under **Mark** (recommended), the cells stay visible and are covered by the separate aerosol overlay above the optical picture (§8.6). Under **Exclude**, they become transparent and the reasons underlay gains an aerosol class. The validity bit is not used (§7.4).
  - The thermal view ignores aerosol QA. This is a policy choice (the aerosol QA belongs to SR processing), not proof that the thermal retrieval is free of atmospheric error.
- **Thermal view:** excluded if surface temperature is missing or QA_PIXEL bits 0–5 or terrain occlusion are set. There is no TIRS saturation bit, and that is stated.
- **60 m aggregation (conservative):** a cell is excluded if **any** of its four pixels is excluded, so a single flagged pixel survives downsampling. For an RGB view, one missing component band excludes the cell.
- **Default:** exclusion **on**. Excluded cells are transparent and the quality-mask picture underneath shows why, in colours not used by any view: missing magenta, cloud white, shadow grey, saturated orange, snow and occlusion reserved.
  - **No "raw" rendering in this chunk.** Showing flagged retrievals would need a second set of pictures; that is a later option, labelled "includes flagged pixels".
- **Reasons underlay failure:** if it fails, the view still draws, and the panel says "quality reasons not loaded; excluded areas shown without reasons". Aerosol overlay states are in §8.6.
- **Counts on the page:** the panel states the excluded share for the current view (e.g. "1.91 % of cells excluded by quality flags").

### 8.2 What is shown and how it is labelled

- **View selector with four labelled buttons** (not a slider), natural colour first:
  1. **Natural colour**: red = band 4, green = band 3, blue = band 2.
  2. **Near infrared**: red = band 5, green = band 4, blue = band 3 (vegetation shows red).
  3. **Shortwave infrared**: red = band 7, green = band 6, blue = band 4.
  4. **Thermal, surface temperature**: band 10 retrieval, fixed `cividis` palette with a colour bar 280–335 K (6.85–61.85 °C).
- **Each view states:**
  - its bands with NASA wavelength ranges and USGS centre frequency;
  - reflected or emitted;
  - its fixed stretch;
  - that pictures clip values outside it (including negative reflectance), while numbers do not.
- **Reflectance caveats** (USGS SR page and Known Issues, read in full):
  - corrections from bands 1 and 2 should not be used for analysis, so band 2 is shown only as the blue of natural colour and is marked so in the table;
  - high-aerosol pixels are cautioned against (not assessed without D10);
  - coastal regions with small land next to water are listed as adverse;
  - water retrievals can be overcorrected (negative values);
  - the cloud and shadow masks can be erroneous.
- **Thermal caveats** (USGS ST page and Known Issues, read in full):
  - TIRS-2 measures at **100 m**; the product is resampled to 30 m and shown at 60 m, so **neither grid creates independent 30 m or 60 m thermal observations**.
  - **Blockiness:** the emissivity input comes from 100 m ASTER GED and ASTER NDVI interpolated nearest-neighbour to 30 m, so small targets with contrasting temperature can look blocky.
  - **Vegetation-adjustment anomaly:** ASTER GED is a 2000–2008 average adjusted for vegetation at overpass. USGS reports erroneous ST where NDVI has changed strongly since then, to be refined in Collection 3. Not quantified for this scene: the EMIS band was not acquired.
  - **ASTER GED gaps** cause missing ST. **None here** (ST fill 0 in the crop).
  - **Clouds:** a known error exists in ST retrievals relative to clouds and possibly cloud shadows (USGS citing Cook et al., 2014). Flagged cells are excluded, but neighbours of flags are not.
  - **"± x K" is USGS's estimated uncertainty** (`ST_QA`), not a proven error bound or independent accuracy test.
  - The page calls it "surface temperature (skin)" for land and water alike, as the product does; no sea-temperature claim beyond that.
- **Shared extent:** all views use the §5.1 grid and edges; switching views keeps the same place under the cursor.
  - Visible at all times: product ID, "scene centre 08:35:58 UTC (10:35:58 SAST), 25 Nov 2025, historical", "map grid UTM 34 S (grid north 1.4° from true north)".
- **Readout:** the eight-place table (§7.2) with all band values, temperature ± estimated uncertainty, surface type and flags. Selecting a place marks its **30 m pixel** on the picture (§5.3).
- **Explanation block:**
  - the electromagnetic continuum, with named boundaries as conventions;
  - f = c/λ in vacuum;
  - reflection vs emission;
  - why bands sample narrow ranges with gaps;
  - that pictures are renderings of numerical products.

### 8.3 Text everywhere

- `alt` text names the view, the bands and the date. The table is the non-visual readout.
- Unsupported WebP or a failed picture: the panel names the failed view and keeps the table.

### 8.4 Lifecycle and caps (reuses the section 10 contract)

- A separate lazy module (`signals-landsat.js`, SRI-pinned) loads on Show. The loader owns its pending script (generation check, `pagehide` cleanup).
- First open fetches the module, the natural-colour view, the reasons underlay, the aerosol overlay (Mark) and the place table. Other views are fetched on selection; the underlay and overlay are shared by all optical views.
- **Caps (D8):** module ≤ 30,000 B; first open recommended by GPT at ≤ 300,000 B, counting every file fetched automatically. Current estimate for Mark: ≤ 284,057 B. The preview measures the real total and **returns it before asking Chad to accept any increase**.
- **Failure states:** module failed; view failed (per view); reasons underlay failed (§8.1); aerosol overlay pending or failed (§8.6); asset hash mismatch; WebP unsupported.

### 8.5 Validation set for the later build (small, feature-bound)

- **Builder** (`phase1/signals/build_landsat.py`):
  - inputs checked against `source-SHA512-usgs-pins.txt`;
  - reproduces the four views, the mask and the table byte for byte;
  - checks the §5.1 grid and edges and the §8.1 rules (aggregation, per-view saturation, DN-0, ST_QA = 0 valid);
  - break controls that must fail: wrong scale factor, Level-1 constants, ignoring DN-0, mean-only aggregation that loses a single flagged pixel, a dropped edge row, saturation from the wrong band, `ST_QA > 0` required.
- **UI suite** (`phase1/signals-landsat-ui.test.cjs`):
  - selector, labels, stretch and caveat text, transparency, mask and mask failure;
  - table values equal to `places-rev2.json`;
  - marker pixel placement;
  - failure states and loader ownership.
  - the aerosol overlay tests listed in §8.6 (rev 2.3).
- **Unchanged-section checks:** the shared Signals navigation and catalogue suites run, because `signals.html` changes. The other sections are covered by the selected-tests rule (START-HERE §2). The Animals suite is not run unless Animals changes.

### 8.6 Aerosol marking contract (R5; Mark)

- **Layers, bottom to top, for the optical views:**
  1. **Reasons underlay:** `quality-mask-60m.png`, 8,234 B, classes 1–6, unchanged from rev 2. It is visible only where the view's picture is transparent.
  2. **View picture:** RGBA WebP; excluded cells transparent.
  3. **Aerosol overlay:** `aerosol-high-60m-1bit.png`, 20,578 B, 1-bit, a cell set if any of its four pixels is high aerosol. It is drawn **only over opaque pixels of the current optical picture** (canvas `source-atop`), so it never covers a transparent (excluded) cell or its reason.
- **Style (declared):** tint #FFE600 at 0.45 opacity plus a 2-in-6 diagonal hatch at full opacity. That leaves the underlying colours readable while being unmistakable.
  - A persistent legend line reads: "Yellow hatching: USGS rates aerosol 'high' here and cautions against using these reflectance values for analysis".
  - The overlay is on by default and can be switched off. When it is off, the legend says "high-aerosol marking hidden".
- **Never on thermal:** the thermal view draws no overlay and no aerosol legend.
- **Why not the shared mask on top:** GPT showed that moving the union reasons mask above the picture would mark valid cells with irrelevant reasons (46 natural, 73 NIR, 30 SWIR, 83 thermal). The overlay carries the aerosol class only.
- **Pending and failure states:**
  - An optical view is **not shown as ready until its picture and the aerosol overlay have both loaded, decoded and passed their sha256 checks**. Until then the panel says "Loading view and aerosol marking…", with no interval that looks clean.
  - **If the overlay fails** (network, decode or hash), the optical views are **not drawn**. The panel says "Aerosol marking could not be loaded, so this view is withheld: areas USGS rates high-aerosol would appear unmarked". The table, its aerosol column and the thermal view stay available.
- **Table payload:** `places-rev23.json` (4,385 B, replacing `places-rev2.json` at 3,083 B). Each row carries:
  - the raw `SR_QA_AEROSOL` byte; `aerosol_level`; `aerosol_interpolated`; `aerosol_retrieval_centre_valid`;
  - `optical_caution` (fixed text when the level is high, otherwise null);
  - `cell60_marked`.
  - Mitchells Plain: byte 224, level high, caution set, cell marked. The others: null caution; Sea off Cape Point shows level medium.
- **Offline check** (`r5-check.json`, Claude Science run; composition done in Python as the page would):

| View | Marked cells (high ∧ opaque) | High but excluded (reason shown, not marked) | Pixels changed outside marked cells | High ∧ opaque left unmarked | Transparent cells with a reason underneath |
|---|---|---|---|---|---|
| Natural | 55,453 | 3,543 | 0 | 0 | 17,975 / 17,975 |
| NIR | 55,480 | 3,516 | 0 | 0 | 17,948 / 17,948 |
| SWIR | 55,470 | 3,526 | 0 | 0 | 17,991 / 17,991 |

  - The overlay holds 58,996 cells (any high pixel). Rev 2.2's 55,441 "class 7" count was lower because the single mask gave other reasons priority.
  - Mitchells Plain's cell (row 497, col 504) changes from RGB (196, 165, 118) to (223, 194, 65) in the natural composite. That cell is marked, and its table row is cautioned.
  - Thermal is untouched (922,050 opaque cells, no overlay).
  - Demo composite: `check-rev2/demo-natural-mark-composite.png` (evidence only, not an asset).
- **First open (Mark):** 30,000 (module cap) + 220,860 + 8,234 + 20,578 + 4,385 = **284,057 B**.
- **Preview tests (also referenced in §8.5):**
  - overlay drawn only over opaque optical pixels;
  - none on thermal;
  - pending state with no clean interval;
  - overlay network, decode and hash failure each withhold the optical views;
  - legend when toggled off;
  - Mitchells Plain row caution;
  - break controls: overlay below the picture, the union mask on top, aerosol marking on thermal, a missing caution field.
- **If Chad chooses Exclude instead:** the high cells become transparent with an aerosol reason class in the underlay (rev 2.2 measurements: natural 235,740 B, 7.81 % of cells). The table keeps the same aerosol fields and caution. That variant would be demonstrated then; both are not built.

## 9. Bounded build proposal (for a later go; nothing is authorised)

- **New files:**
  - `signals-landsat.js`;
  - `assets/signals/landsat/` (4 views, reasons underlay, aerosol overlay, table JSON; 769,861 B in the rev 2.3 representative set for Mark);
  - `phase1/signals/build_landsat.py` and its test;
  - `phase1/signals-landsat-ui.test.cjs`.
- **Edited files:** `signals.html` (catalogue line, section, loader), `sources.html` (`#signals-em`), `REGISTER.md` (Landsat entry), `phase1/moonsci/served_manifest.mjs` (asset folder).
- **No hub change, collector, schedule, account or recurring cost.**
- **Order:** Chad's decisions → branch preview → GPT → RC → Chad's own Approve line → release → records.

## 10. Decisions for Chad (after GPT's recheck)

GPT's recommendations are shown for each; they are not Chad's decisions.

- **D1 Product/date:** Landsat 9 C2 L2, 175/084, 25 Nov 2025, shown as historical. *GPT: yes.*
- **D2 Crop:** the rev 2 crop (§5.1), extended north to include all of Robben Island and pinned on the native grid. *GPT: keep the peninsula-wide crop and extend north; done in rev 2.*
- **D3 Views:** all four, natural colour by default, with the band assignments of §8.2. *GPT: all four.*
- **D4 Resolution/format:** 60 m WebP q90 with transparency; thermal shown with its 100 m native sampling stated. *GPT: same.*
- **D5 Readout:** eight places with pixel markers, one decimal on screen, records underneath; "Sea off Cape Point"; Muizenberg labelled beach sand (land). *GPT: same.*
- **D6 Grid:** native UTM 34 S grid, exact transform, no reprojection. *GPT: same.*
- **D7 Sentinel-2 and radar:** defer both. *GPT: same.*
- **D8 Caps:** module 30,000 B; first open **300,000 B** counting every automatic file (current Mark estimate ≤ 284,057 B; measured at preview, with any excess returned to Chad before asking). *GPT: 300,000 B first open, 30,000 B module.*
- **D9 (new, from R1):** quality exclusion on by default with the reasons mask, and no raw rendering in this chunk (§8.1). Recommended.
- **D10 (done, rev 2.2):** `SR_QA_AEROSOL` acquired on Chad's word and analysed (§7.4).
- **D11 (new, rev 2.2): high-aerosol pixels in the optical views:**
  - **Mark** (recommended by Claude and GPT): pixels kept and covered by the separate default-on aerosol overlay (§8.6), so they are never presented as clean. The USGS caution is in the legend, and Mitchells Plain's row is cautioned.
  - **Exclude:** about 7.8 % of cells, mostly the Cape Flats, transparent.
  - Why Mark: this is a dated visual band comparison with explicit QA. Marking keeps the Cape Flats visible while carrying the producer's warning, and it does not clear those values for analysis. **Not because the flags are proven wrong:** the bright-target explanation is only a possibility (§7.4). Exclude remains a defensible stricter choice.
- **D8 consequence:** Mark fits the recommended 300,000 B (≤ 284,057 B); Exclude, at about 302,000 B, would not.

## 11. Open items

- **Aerosol quality:** acquired and analysed (§7.4). The validity bit is unsuitable as a per-pixel acceptance mask, so marking uses the aerosol level. Aerosol level is qualitative.
- **MTL.json:** the mirror's bytes differ from USGS's; values equal MTL.txt by group path (§2.2). Not used.
- **Collection 2 changes:** recheck the USGS STAC checksums against `source-SHA512-usgs-pins.txt` before freezing any candidate (metadata only). Proposed review cadence: yearly, and at any Collection 2 notice.
- **Accuracy:** no independent validation; the page uses USGS's estimated uncertainty and says so.
- **Stretches:** fixed and stated. The thermal range 280–335 K leaves most land near the warm end of the palette, so the preview may propose a narrower fixed range, stated and recorded.
- **Not done:** no page code, Safari/iOS, phone or screen-reader check; no Sentinel-2 bytes; no REGISTER entry.

## 12. Changes from rev 1

- **R1 (quality and interpretation):**
  - validity rules for numbers, optical views and thermal (§8.1), including per-view saturation, DN-0 per band and ST_QA = 0 valid;
  - conservative 60 m aggregation;
  - exclusion on by default with a reasons mask, and a visible mask-failure state;
  - measured counts (§7.2);
  - eight-place flags under the policy;
  - "clear" ≠ good pixel (32,114 / 30,227 clear-and-shadow);
  - aerosol band not acquired, as a stated limit (D10);
  - negative reflectance reworded as a correction artefact; USGS SR caveats added (high aerosol, small-land coastal areas, bands 1–2 unreliable for analysis);
  - ST_QA described as estimated uncertainty, with thermal caveats;
  - one decimal on screen.
- **R2 (grid and crop):**
  - crop pinned on the native grid (§5.1) and extended north for Robben Island;
  - 60 m grid with the same edges and no dropped pixels;
  - PixelIsPoint tiepoint and half-pixel adjustment (§5.2);
  - EPSG:32634 kept;
  - marker computation and placement check (§5.3).
- **R3 (costs):**
  - representative RGBA views, palette thermal, mask and table measured (§7.3);
  - first-open estimate including every automatic file;
  - rev 1 sizes relabelled as trials, and the per-view average withdrawn.
- **R4 (manifest):** the trial `SHA256SUMS` repaired and preserved (§2.3); provider SHA-512 pins filed (§2.1).
- **Other corrections:**
  - USGS STAC centre wavelengths (B5 0.86, B6 1.60) and recomputed frequencies (§6.1);
  - MTL compared by group path (§2.2);
  - "Sea off Cape Point" and Muizenberg beach sand (land);
  - the numeric-grid result stated as one design's cost.

### Rev 2.1

- USGS Known Issues, SR and ST pages read in full; caveats in §6.3, §7.1 and §8.2 now follow their text. The previous summary-level and second-hand wording is removed.
- Flag location measured: 64.0 % of QA-flagged cells within 120 m of the shoreline. Rev 2's "mostly cloud-shadow" corrected (the cloud class is larger).
- DN-0 "NoData" pixels tied to the documented mechanism: 55 of 97 carry the clear bit.
- Negative red reflectance over water measured as widespread (median 2,147 m from land), not attributed without the aerosol band.
- LaSRC version difference recorded (MTL 1.6.0 against 1.5.0 on the pages).
- D10 recommended.

### Rev 2.2

- D10 done: aerosol QA fetched on Chad's word, USGS SHA-512 match, source manifest 15/15.
- §7.4: aerosol analysis. The validity bit is unsuitable as a per-pixel acceptance mask (worded so in rev 2.3); the high level covers 4.6 % of pixels, mostly the bright Cape Flats; 93 of 97 DN-0 pixels are high; Mitchells Plain is high.
- D11 (Mark vs Exclude) measured. D8 affected: both exceed 260,000 B.

### Rev 2.3

- GPT's R1–R4 closed. R5 resolved in §8.6: overlay layer contract and style; pending and failure states that withhold optical views without the marking; aerosol-bearing table `places-rev23.json`; offline check `r5-check.json`; preview tests listed.
- Bright-target explanation reworded as a possibility; validity-bit wording corrected; Mitchells Plain flag stated in §7.2.
- Costs swept: current Mark first open ≤ 284,057 B; earlier estimates labelled by revision; D8 recommendation 300,000 B (GPT).

## 13. Sources

- USGS, Landsat Collection 2 Level-2 Science Products: https://www.usgs.gov/landsat-missions/landsat-collection-2-level-2-science-products
- USGS, Landsat Collection 2 Quality Assessment Bands: https://www.usgs.gov/landsat-missions/landsat-collection-2-quality-assessment-bands
- USGS, Landsat Collection 2 Surface Temperature (read in full, rev 2.1): https://www.usgs.gov/landsat-missions/landsat-collection-2-surface-temperature
- USGS, Landsat Collection 2 Surface Reflectance (read in full, rev 2.1): https://www.usgs.gov/landsat-missions/landsat-collection-2-surface-reflectance
- USGS, Landsat Collection 2 Known Issues (read in full, rev 2.1): https://www.usgs.gov/landsat-missions/landsat-collection-2-known-issues
- USGS FAQs, restrictions on Landsat data and Landsat data in the cloud: https://www.usgs.gov/faqs/are-there-any-restrictions-use-or-redistribution-landsat-data, https://usgs.gov/faqs/are-landsat-data-cloud-still-considered-be-within-public-domain
- NASA, Landsat spectral bands: https://science.nasa.gov/mission/landsat/spectral-bands-and-applications/
- USGS LandsatLook STAC items: `https://landsatlook.usgs.gov/stac-server/collections/landsat-c2l2-sr/items/LC09_L2SP_175084_20251125_20251126_02_T1_SR` and `…/landsat-c2l2-st/items/…_ST`
- Microsoft Planetary Computer STAC API and Supplemental Terms: https://planetarycomputer.microsoft.com/api/stac/v1, https://planetarycomputer.microsoft.com/terms
- NASA GIBS WMTS capabilities: https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/wmts.cgi?SERVICE=WMTS&REQUEST=GetCapabilities
- Copernicus Sentinel data legal notice: https://sentinel.esa.int/documents/247904/690755/Sentinel_Data_Legal_Notice
