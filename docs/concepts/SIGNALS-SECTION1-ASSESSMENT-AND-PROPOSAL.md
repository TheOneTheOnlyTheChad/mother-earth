# SIGNALS section 1, Electromagnetic frequencies: assessment and bounded proposal (rev 1, for GPT's review)

3 Dec 2026, Claude. Docs-only assessment, on Chad's go of 3 Dec 2026 ("Go: section 1 — Electromagnetic bands … one Cape Town-area band comparison using real dated products … Tell me before source downloads … No feature build yet."). Times are UTC unless marked SAST (UTC + 2). **Nothing is built, merged or deployed, and the hub is unchanged.**

> **Sample:** Chad approved the download on 3 Dec 2026 ("you have my full and explicit access … i am at the screen for the donwloads", replying to the stated source, purpose and size). Eleven files were saved after each matched USGS's own published SHA-512. One metadata file was saved under a separate, labelled name because its bytes did not match (§2.2). Retained on the Mac in `_source-data/signals-landsat/` (`SHA256SUMS`, `fetch-log.json`). Evidence in the repo: `reviews/evidence/2026-12-03-signals-section1-assessment/` (`fetch-log.json`, `source-SHA256SUMS`, `measurements.json`, `sample-points.csv`).

## 0. Bottom line

- **First chunk, as the master spec frames it:** one bounded region and one dated product, with a band/composite selector, a shared map extent, an instrument explanation and provenance.
- **Proposed product:** **Landsat 9 Collection 2 Level-2 Science Product, path 175 / row 084, acquired 25 Nov 2025, scene centre 08:35:57.99 UTC (10:35:58 SAST)**, product ID `LC09_L2SP_175084_20251125_20251126_02_T1` (Tier 1, `LPGS_16.5.0`, generated 2025-11-26 15:16:02 UTC).
  - The visible, near-infrared, shortwave-infrared and thermal-infrared bands come from **one overpass of one spacecraft** (OLI-2 and TIRS-2 on Landsat 9), so the comparison has **no date or time differences** to explain.
  - Thermal is the **Level-2 surface temperature product** (kelvin) with a per-pixel **uncertainty layer**, not display-coloured radiance.
- **Proposed area:** 18.30–18.82° E, 33.80–34.38° S: Robben Island, Table Bay, the city, Table Mountain, the whole Cape Peninsula to Cape Point, the Cape Flats and False Bay. That is 1,651 × 2,183 pixels at 30 m, inside the single scene with at least 0.033° of margin from the footprint edge.
- **Integrity:** **11 of 11** retained data files are **byte-identical to USGS's published SHA-512** checksums (USGS LandsatLook STAC `file:checksum`), checked in the page before saving and again on the Mac.
- **Rights:** USGS states that Landsat data have no restrictions on use or redistribution and asks for a source statement and the dataset DOI `10.5066/P9OGBGM6` (§4).
- **Measured** (§7):
  - all ten raster files share one grid;
  - inside the area, no fill or snow, 0.19 % cloud, 0.96 % cloud shadow, 56 pixels saturated in a reflective band;
  - surface temperature 283.4–334.0 K, median uncertainty 2.09 K;
  - the cold Atlantic west of the peninsula (11.4 °C at a point off Sea Point) against False Bay (17.4 °C at its centre) is visible in the thermal band.
- **Measured cost:**
  - **4 display pictures at 60 m: 684,022 B in total**, of which one (≤ 220 KB) is loaded per view;
  - a per-pixel numeric readout is **not** proposed (2.7 MB even at 120 m);
  - instead, a table of native 30 m values at **eight named places** (1,435 B as CSV).
- **Not in this chunk:**
  - Sentinel-2 (same morning, no thermal band; §3.4);
  - radar/microwave (the spec allows it to be deferred);
  - NASA GIBS (true-colour pictures only; §3.3);
  - any live feed or hub collector.

## 1. What was done, by evidence level

| Level | Done |
|---|---|
| Documentation checked | NASA Landsat band table; USGS Collection 2 Level-2 page, data-citation and redistribution FAQs; Copernicus Sentinel legal notice (summaries via search, §4); Planetary Computer Supplemental Terms (full page text read in the browser pane) |
| Responses read | Planetary Computer STAC: Landsat C2 L2 search (32 scenes < 5 % cloud, 2025-01 to 2026-12) and Sentinel-2 L2A search (251 items < 10 % cloud); USGS LandsatLook STAC items for this product (SR and ST, with `file:checksum`, QA bit tables and geometric accuracy); GIBS WMTS capabilities (5,952,552 B, parsed in the page); HEAD sizes of all 23 product files |
| Bytes fetched | 12 files from the Planetary Computer mirror, 3 Dec 2026 12:15:16–12:17:31 UTC; 11 saved (562,679,905 B) plus the mirror's MTL.json under a labelled name (14,424 B) |
| Data parsed | All ten rasters (rasterio 1.5.2, cloud workspace, Claude Science runs); MTL.txt; the mirror MTL.json |
| Derivative validated | Trial 60 m WebP pictures (four views), checked by eye for orientation and content; sample-point table; size trials at 30, 60 and 90 m. **No page or module was written.** |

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

- `SHA256SUMS` covers the 12 files plus `fetch-log.json` (13/13 OK on the Mac and again after staging to the cloud workspace).
- `fetch-log.json` records per file: HTTP status, bytes, SHA-256, SHA-512, the match result, the mirror's ETag and Last-Modified, and fetch start/end times. It holds **no access token** (checked: no `sig=`, `se=` or `sv=` strings).
- Route: Claude in Chrome, a page on `planetarycomputer.microsoft.com` that fetched each file with an anonymous SAS token, hashed it in the page, compared the SHA-512 with USGS's value, and only then saved it to Downloads. The files were then moved to `_source-data/signals-landsat/`. The cloud workspace and the Mac's shell cannot reach these hosts (proxy refusal), so the browser was the only route.

### 2.2 The mirror's MTL.json

- The mirror's `MTL.json` has the same length as USGS's (14,424 B) but a different SHA-512.
- Its 249 values are all equal to the corresponding values in the verified `MTL.txt` (0 differences; `MTL.txt` has 251 keys).
- So the difference is in the bytes, not the metadata values; the cause (formatting or a re-issue) is not established. USGS's own STAC item for this product carries `created` 2026-01-17/18, later than the mirror's copy (`Last-Modified` 26 Nov 2025).
- **Use `MTL.txt` as the metadata of record.** The JSON copy is kept, labelled, and is not used.

## 3. Sources and access (checked 3 Dec 2026)

### 3.1 Landsat Collection 2 Level-2 (proposed)

- **USGS route:** EarthExplorer / LandsatLook downloads need a free EROS login (master spec access audit). The LandsatLook STAC metadata is anonymous (read in the browser pane), and its asset `href` redirects (opaque redirect, not followed), consistent with a login requirement. **Not used; no account created.**
- **USGS on AWS:** requester-pays (the LandsatLook item lists `storage:requester_pays: true`). Not used (the spec does not authorise provider cloud charges).
- **Microsoft Planetary Computer (used):** anonymous STAC search and an anonymous SAS token from `/api/sas/v1/token/landsat-c2-l2` (HTTP 200, short expiry). The files are the USGS product files under the USGS names, served from `landsateuwest.blob.core.windows.net`.
- **Independent integrity check without an account:** USGS publishes a SHA-512 multihash (`1340…`) per file in its STAC; 11/11 match (§2.1).

### 3.2 Scene and date choice

- Search: Planetary Computer `landsat-c2-l2`, bbox 18.35–18.75° E, 34.15–33.80° S, 2025-01-01 to 2026-12-03, `eo:cloud_cover` < 5: 32 items on paths/rows 175/083 and 175/084.
- **Row 083 does not cover the peninsula:** its southern footprint edge crosses about 33.97° S at 18.35° E and 34.05° S at 18.75° E. Row 084 from the same pass covers the whole area.
- **25 Nov 2025, Landsat 9, 175/084:** scene cloud 0.16 %, land cloud 0.05 %, image quality OLI 9 and TIRS 9 (best), Tier 1, sun elevation 60.8°, sun azimuth 69.5°.
- Other clear candidates exist (e.g. 175/084 on 17 Nov 2025 by Landsat 8, 2.09 % cloud; 175/083 on 24 Aug 2026 by Landsat 9). The 25 Nov 2025 scene is the clearest Landsat 9 scene of 175/084 that also has a same-morning Sentinel-2C acquisition (§3.4), which keeps the later pairing option open.

### 3.3 NASA GIBS (checked, not proposed)

- GIBS capabilities list `HLS_L30_Nadir_BRDF_Adjusted_Reflectance` and `HLS_S30_Nadir_BRDF_Adjusted_Reflectance` (31.25 m tiles). These are visualisations of the harmonised HLS product, one rendering each, with no SWIR or thermal layer.
- So GIBS cannot provide the band comparison. HLS is also a different processing chain (BRDF-adjusted, MGRS-gridded), so mixing it in would add a second product.

### 3.4 Sentinel-2 (checked, deferred)

- Sentinel-2C L2A, tile 34HBH, datatake 25 Nov 2025 08:23:11 UTC (datastrip sensing start 08:37:24 UTC), cloud 0.028 %, processing baseline 05.11. It is the same morning as the Landsat scene.
- **Why deferred:**
  - **No thermal band.**
  - **The tile is split across two products:** the area south of about 34.1–34.3° S is in a second product from the same datatake (`…_20251125T123314`).
  - **Its grid differs:** EPSG 32734 (UTM 34 S with a 10,000 km false northing) against Landsat's EPSG 32634. The pixel origins are offset too: USGS places the UTM coordinate origin at a pixel centre and ESA at a pixel corner, a point the HLS product description makes.
  - **Pairing two instruments needs its own registration contract.**
- **Rights if used later:** free, full and open, with the notice "Contains modified Copernicus Sentinel data [Year]" for modified data (§4).

## 4. Rights, attribution and citation

- **Landsat (USGS):**
  - USGS states that there are no restrictions on Landsat data downloaded from the USGS and that it can be used or redistributed as desired, asking for a statement of the data source.
  - USGS also states that Landsat data in the cloud remain an official USGS public-domain record regardless of where USGS stores the files.
  - USGS's Level-2 page asks users to cite the Level-2 dataset (Landsat 8-9 OLI/TIRS Level-2: DOI 10.5066/P9OGBGM6) and offers the optional credit "Landsat Collection 2 Level-2 image courtesy of the U.S. Geological Survey."
  - **Proposed credit on the page:** "Landsat 9 Collection 2 Level-2 image courtesy of the U.S. Geological Survey (dataset DOI 10.5066/P9OGBGM6). Pictures, readouts and tables by Mother Earth."
  - **Recorded discrepancy:** the Planetary Computer STAC collection's `license` field reads `proprietary` with no licence link, and lists NASA and USGS as licensors and Microsoft as host. The producer's own statement above governs the data. The mirror is the transport, and the bytes are proven identical to USGS's (§2.1).
- **Planetary Computer (transport):**
  - Its Supplemental Terms (read in full in the pane) say that data access may need a Microsoft-issued token, that tokens are unique to the person to whom they were issued, expire, may be rate-limited, and must not be shared, sublicensed or distributed.
  - The terms call the service a "Preview" with no service-level commitment.
  - **Consequences:**
    - no token is stored in records or static assets (the fetch log holds none);
    - the page never fetches from the mirror;
    - a later rebuild fetches again with a new token.
- **Sentinel-2 (if used later):** the Copernicus legal notice grants free, full and open access and requires "Contains modified Copernicus Sentinel data [Year]" where data are adapted.
- **REGISTER:** a Landsat entry is needed before release (commercial standing: "public domain; source statement and DOI requested"). **No REGISTER change in this assessment.**

## 5. Area, time and registration

- **Area:** 18.30–18.82° E, 33.80–34.38° S, transformed to the scene grid (EPSG 32634, UTM zone 34, WGS84).
  - The window is columns 3135–4785 and rows 817–2999 of the 7,651 × 7,691 scene: 1,651 × 2,183 pixels, transform origin (250035, −3742095), 30 m pixels.
  - The area sits inside the USGS footprint polygon, at least 0.0327° from its edge (shapely).
- **Time:**
  - The product gives one scene-centre time, 08:35:57.99 UTC; per-pixel acquisition times are not in the product. The page would state "scene centre 08:35:58 UTC (10:35:58 SAST), 25 Nov 2025" and not a time per pixel.
  - All bands are from the same overpass, so the selector never implies a date difference.
- **Registration within the product:**
  - USGS provides all bands on one 30 m grid: `GRID_CELL_SIZE_REFLECTIVE = GRID_CELL_SIZE_THERMAL = 30.00`, `RESAMPLING_OPTION = CUBIC_CONVOLUTION`. All ten files have identical CRS, transform and shape (checked).
  - TIRS-2 band 10 is collected at 100 m and resampled to 30 m, as NASA's band table states. **The thermal picture therefore looks sharper than the instrument's footprint.** The page says so.
  - Geometric accuracy, from MTL and STAC: model RMSE 9.404 m (x 6.315, y 6.969), 408 ground control points, GCP version 5.
- **Map orientation:** the scene grid is UTM 34 S. At 18.4–18.6° E, grid north differs from true north by 1.35–1.45° (pyproj meridian convergence), and the scale factor is 1.0002–1.0003.
  - Proposal: show the pictures on their native grid (no second resampling), labelled "map grid: UTM zone 34 S", with a latitude/longitude readout for the named places.
  - Reprojecting to latitude/longitude for the globe is a later option. It would resample a third time (USGS cubic convolution, our 2 × 2 mean, then the reprojection).

## 6. What the data mean (documentation and metadata)

### 6.1 Bands proposed

| Band | Instrument | Range (µm), NASA table | STAC centre (µm) | Centre frequency (c = f λ, vacuum) | Native pixel | Quantity in the product |
|---|---|---|---|---|---|---|
| 2 Blue | OLI-2 | 0.45–0.51 | 0.48 | 624.6 THz | 30 m | surface reflectance |
| 3 Green | OLI-2 | 0.53–0.59 | 0.56 | 535.3 THz | 30 m | surface reflectance |
| 4 Red | OLI-2 | 0.64–0.67 | 0.65 | 461.2 THz | 30 m | surface reflectance |
| 5 Near infrared | OLI-2 | 0.85–0.88 | 0.87 | 344.6 THz | 30 m | surface reflectance |
| 6 Shortwave infrared 1 | OLI-2 | 1.57–1.65 | 1.61 | 186.2 THz | 30 m | surface reflectance |
| 7 Shortwave infrared 2 | OLI-2 | 2.11–2.29 | 2.20 | 136.3 THz | 30 m | surface reflectance |
| 10 Thermal infrared 1 | TIRS-2 | 10.6–11.19 | 10.9 | 27.5 THz | 100 m (resampled to 30 m) | surface temperature (K) |

- Frequency ranges for the same bands are 587.8–666.2, 508.1–565.6, 447.5–468.4, 340.7–352.7, 181.7–191.0, 130.9–142.1 and 26.8–28.3 THz.
  - The page may show wavelength first and frequency second. Ranges are the nominal band limits from NASA's table, not the measured spectral response functions.
  - A band integrates over its response; it is not an observation at the centre wavelength.
  - **No wavelength slider:** the gaps between bands are unobserved.
- **Reflected vs emitted:**
  - Bands 2–7 measure reflected sunlight, converted to surface reflectance by USGS's LaSRC 1.6.0 atmospheric correction.
  - Band 10 measures emitted thermal radiance. It is converted to surface temperature by USGS's `st_1.5.0`, which uses emissivity and atmospheric inputs: `DATA_SOURCE_REANALYSIS = GEOS-5 IT`, `DATA_SOURCE_AIR_TEMPERATURE = VIIRS`, elevation `GLS2000`.
  - **Surface temperature is the temperature of the surface skin, not air temperature,** and is a retrieval with an uncertainty layer (`ST_QA`), not a direct measurement.

### 6.2 Scaling, fill and quality (from MTL.txt, the USGS page and STAC)

- **Surface reflectance:** reflectance = DN × 0.0000275 − 0.2. Fill value 0, valid range 1–65455 on the USGS page; MTL band 4 minimum −0.199972, maximum 1.602213.
  - Negative values and values above 1 are possible outputs of the correction. They are kept as numbers and clipped only in the pictures (§8).
- **Surface temperature:** kelvin = DN × 0.00341802 + 149.0. Fill 0, valid 1–65535; MTL range 149.003418–372.999941 K.
- **ST_QA:** uncertainty in kelvin = DN × 0.01, int16, fill −9999.
- **QA_PIXEL bits (USGS STAC classification):**
  - 0 fill, 1 dilated cloud, 2 cirrus, 3 cloud, 4 cloud shadow, 5 snow, 6 clear, 7 water;
  - 8–9 cloud confidence, 10–11 shadow confidence, 12–13 snow confidence, 14–15 cirrus confidence.
- **QA_RADSAT bits:** 0–6 saturation in bands 1–7, 8 band 9, 11 terrain occlusion.

## 7. Measured values (parsed 3 Dec 2026 from the retained files; cloud workspace, Claude Science runs)

Inside the 1,651 × 2,183 area (3,604,133 pixels; `measurements.json`):

- **QA_PIXEL:**
  - fill 0; snow 0; cirrus 0;
  - cloud 6,948 (0.193 %); cloud shadow 34,593 (0.960 %); dilated cloud 22,361 (0.620 %);
  - clear 3,574,824 (99.187 %); water 1,899,936 (52.715 %).
- **QA_RADSAT:** 56 pixels saturated in at least one of bands 1–7; terrain occlusion 0.
- **Reflectance** (p1 / p50 / p99; count of fill DN 0; count negative; count above 1):

| Band | p1 | p50 | p99 | fill (DN 0) | negative | > 1 |
|---|---|---|---|---|---|---|
| B2 | 0.0009 | 0.0197 | 0.1750 | 87 | 20,176 | 1 |
| B3 | 0.0050 | 0.0222 | 0.2242 | 5 | 1,498 | 0 |
| B4 | −0.0025 | 0.0122 | 0.2658 | 3 | 307,247 | 1 |
| B5 | −0.0025 | 0.0125 | 0.4264 | 1 | 655,102 | 3 |
| B6 | 0.0004 | 0.0186 | 0.4418 | 0 | 1,981 | 27 |
| B7 | 0.0005 | 0.0177 | 0.3615 | 0 | 72 | 42 |

- Of the negative values, 96.48 % (red) and 97.60 % (near infrared) are pixels that QA_PIXEL flags as water, where little is reflected; 57 of the 87 blue fill pixels are water too. The few DN-0 pixels in the reflectance bands are fill inside otherwise valid data. QA_PIXEL bit 0 does not flag them (fill count 0), so **the page needs per-band fill handling, not only the QA mask.**
- **Surface temperature:** no fill.
  - Range 283.44 K to 333.99 K: p1 283.80, median 291.86, p99 324.18.
  - Water median 288.27 K; land median 317.45 K (by QA_PIXEL water bit).
- **ST_QA:** no fill. Uncertainty median 2.09 K, p90 3.44, p99 5.59, maximum 6.31 K.
- **Source-value check at eight named places** (`sample-points.csv`, native 30 m pixel nearest each coordinate; all eight flagged clear, none cloud or shadow):

| Place (coordinate) | Red B4 | NIR B5 | SWIR1 B6 | Surface temp. | ± (ST_QA) | Water bit |
|---|---|---|---|---|---|---|
| Table Mountain plateau (18.4097, −33.9628) | 0.0527 | 0.1378 | 0.2217 | 37.29 °C | 2.97 K | 0 |
| Atlantic off Sea Point (18.36, −33.90) | 0.0009 | 0.0003 | 0.0025 | 11.37 °C | 2.21 K | 1 |
| False Bay centre (18.65, −34.15) | 0.0002 | −0.0013 | 0.0009 | 17.36 °C | 2.08 K | 1 |
| Cape Town CBD (18.42, −33.925) | 0.1117 | 0.2099 | 0.1860 | 42.79 °C | 2.85 K | 0 |
| Mitchells Plain, Cape Flats (18.62, −34.04) | 0.1828 | 0.2339 | 0.2956 | 47.94 °C | 2.05 K | 0 |
| Sea off Cape Point (18.497, −34.354) | 0.0189 | 0.0210 | 0.0228 | 16.17 °C | 5.43 K | 1 |
| Kirstenbosch Garden (18.432, −33.988) | 0.0479 | 0.4390 | 0.1896 | 35.60 °C | 2.44 K | 0 |
| Muizenberg beach (18.47, −34.106) | 0.1579 | 0.2090 | 0.2410 | 37.78 °C | 4.89 K | 0 |

  - The CSV keeps the coordinate-derived label "Cape Point"; that pixel is sea (water bit 1), so a build would rename it or move the point onto land.
  - Values are DN converted with the MTL factors and rounded to 4 decimals (reflectance) or 0.01 K. The CSV also carries each raw DN, blue, green and SWIR2, the scene row and column, and the QA_PIXEL value.
  - What the numbers show (no interpretation beyond the physics): vegetation at Kirstenbosch reflects strongly in the near infrared (0.439) and little in red (0.048); water reflects almost nothing beyond red; the Atlantic point is about 6 K colder than the False Bay point at the same moment.
- **Visual check:** the trial natural-colour and thermal pictures (60 m) show the expected geography and orientation (Robben Island top left, False Bay lower right). The thermal picture shows the cold water west of the peninsula and warmer water in False Bay.

### 7.1 Measured sizes (trial derivatives)

- **Pictures** (8-bit, fixed stretch, fill as 0; bytes):

| View | 30 m PNG | 30 m WebP lossless | 30 m WebP q90 | 60 m WebP q90 | 90 m WebP q90 |
|---|---|---|---|---|---|
| Natural colour 4-3-2 (0–0.30) | 5,457,595 | 4,585,930 | 801,740 | 247,418 | 119,380 |
| Near-infrared false colour 5-4-3 (0–0.45) | 4,934,407 | 4,382,722 | 699,382 | 222,532 | 107,612 |
| Shortwave-infrared 7-6-4 (0–0.45) | 5,084,089 | 4,458,898 | 797,496 | 243,128 | 117,044 |
| Thermal (280–335 K, grey) | 816,371 | 683,988 | 129,106 | 57,144 | 36,450 |

- **The 60 m set saved as evidence** (2 × 2 mean of valid pixels, a block with any fill made fill, 825 × 1,091 px, WebP q90):
  - natural colour 213,930 B; near infrared 196,170 B; shortwave infrared 219,628 B; thermal 54,294 B;
  - **total 684,022 B**; 3 fill blocks in B4.
  - These are on the Mac only (§11), not in the repo.
  - The mean-then-stretch file is a little smaller than the decimate-then-stretch trial above (e.g. 213,930 against 247,418 B for natural colour).
- **Numeric grids for a per-pixel readout** (nine layers, native uint16/int16, gzip −9): 30 m 41,205,553 B; 60 m 10,644,421 B; 90 m 4,815,808 B; 120 m 2,729,494 B. **Too heavy for the page; not proposed.**
- **Source acquisition:** one-off, 562,679,905 B saved plus the 14,424 B JSON copy, about 2 min 15 s in Chrome. No recurring cost, account, quota or fee.

## 8. Display contract (proposal)

### 8.1 What is shown and how it is labelled

- **One section panel** in `signals.html`, behind the existing catalogue line "1. Electromagnetic frequencies …". A **view selector with four labelled buttons**, not a slider:
  1. **Natural colour**: bands 4-3-2 (red, green, blue).
  2. **Near infrared**: bands 5-4-3 (vegetation bright).
  3. **Shortwave infrared**: bands 7-6-4.
  4. **Thermal, surface temperature**: band 10 retrieval.
- **Each view states:**
  - its bands with wavelength ranges (µm) and centre frequency (THz);
  - reflected or emitted;
  - its fixed stretch: reflectance 0–0.30 for natural colour and 0–0.45 for the infrared views; temperature 280–335 K (6.85–61.85 °C) with a colour bar;
  - that values outside the stretch are clipped in the picture only.
- **Thermal view:**
  - a fixed sequential palette with a labelled colour bar in K and °C;
  - the sentence "Land and sea surface skin temperature retrieved by USGS from 100 m thermal measurements resampled to 30 m; not air temperature; typical uncertainty ±2 K (median here 2.09 K)".
- **All views share one extent and grid**, so switching views keeps the same place under the cursor. The extent, scene-centre time and product ID stay visible.
- **Masks:**
  - an off-by-default **"Show quality mask" toggle** overlays cloud, cloud shadow and dilated cloud from QA_PIXEL, plus the 56 saturated pixels, drawn as a hatched or flat colour that is not in any palette;
  - fill pixels are transparent in every view;
  - the mask is a fifth small picture (a 1-bit or palette PNG at 60 m, size to be measured in the preview).
- **Readout:** a table of the eight named places (ten at most) with native 30 m values for every band, temperature ± uncertainty, and QA flags, plus the coordinate and scene row/column. Clicking a place marks it on the picture.
  - **No per-pixel readout** (measured cost, §7.1).
- **Explanation block (text):**
  - the electromagnetic continuum (named boundaries are conventions);
  - f = c/λ in vacuum;
  - why sunlit surfaces are seen by reflection and the thermal band by emission;
  - that the bands sample narrow ranges with gaps in between;
  - that the pictures are display renderings of numerical products.

### 8.2 Text everywhere

- The pictures carry `alt` text naming the view, the bands and the date. The table is the non-visual equivalent of the readout.
- Without WebP support, or if a picture fails, the panel says which view failed and keeps the table.

### 8.3 Lifecycle (reuses the section 10 lazy-load contract)

- A separate lazy module (`signals-landsat.js`, SRI-pinned) loads on the section's Show button. The **loader owns its pending script** (section 10 lesson 1: generation check before opening, `pagehide` cleanup).
- Pictures are fetched per view on selection (one at first open). Proposed caps, to be measured in the preview:
  - module ≤ 30,000 B;
  - first open ≤ 260,000 B (module plus one picture plus table data).
- Failure states: module failed; picture failed (per view); data hash mismatch (assets carry their sha256 in the module); WebP not supported.

### 8.4 Validation set for the later build (small, feature-bound)

- **Builder:** `phase1/signals/build_landsat.py` reproduces the four pictures, the mask and the table byte for byte from `_source-data/signals-landsat/`.
  - Checks: the USGS SHA-512 before use; scaling, stretch and mask rules; deliberate-break controls (wrong scale factor, missing fill handling, QA bit shift) that must fail.
- **UI suite:** `phase1/signals-landsat-ui.test.cjs` covers the selector, labels, stretch text, mask toggle, table values equal to the CSV, failure states and loader ownership (hold-and-release).
- **Unchanged-section checks:** the shared Signals navigation and catalogue suites run because `signals.html` changes. Sections 3–6 and 10 are reused only by the selected rule (START-HERE §2). The Animals suite is not run unless Animals changes.

## 9. Bounded build proposal (for a later go; nothing is authorised)

- **New files:**
  - `signals-landsat.js`;
  - `assets/signals/landsat/` (4 view pictures, 1 mask, 1 table JSON; about 0.7 MB in total);
  - `phase1/signals/build_landsat.py` and its test;
  - `phase1/signals-landsat-ui.test.cjs`.
- **Edited files:**
  - `signals.html` (catalogue line, section, loader);
  - `sources.html` (`#signals-em`);
  - `REGISTER.md` (Landsat entry);
  - `phase1/moonsci/served_manifest.mjs` (asset folder).
- **Hub:** unchanged. **No collector, no schedule, no account, no recurring cost.**
- **Order:** Chad's decisions → branch preview → GPT → RC → Chad's own Approve line → release → records, as for sections 3–6 and 10.

## 10. Decisions for Chad (after GPT's review)

- **D1 Product and date:** Landsat 9 C2 L2, 175/084, 25 Nov 2025 (recommended). Alternatives: another clear 175/084 date, or Landsat 8.
- **D2 Area:** 18.30–18.82° E, 33.80–34.38° S (recommended). A smaller city-only crop halves the bytes.
- **D3 Views:** the four views of §8.1 (recommended), or fewer (e.g. natural colour + near infrared + thermal).
- **D4 Picture resolution and format:**
  - 60 m WebP q90 (recommended, 684,022 B for four, about 214 KB per view);
  - or 90 m (about 0.38 MB for four);
  - or 30 m (about 2.4 MB for four).
  - Lossy WebP alters picture colours slightly; numbers come only from the table.
- **D5 Readout:** eight named places from native 30 m values (recommended), or a 120 m numeric grid (2.7 MB, not recommended).
- **D6 Map grid:** native UTM 34 S grid with its 1.4° grid-north offset stated (recommended), or reprojection to latitude/longitude.
- **D7 Sentinel-2 and radar:** deferred to a later, separate chunk (recommended).
- **D8 Caps:** module ≤ 30,000 B, first open ≤ 260,000 B, set in the preview and confirmed in the RC.

## 11. Open items

- **MTL.json:** the mirror's bytes differ from USGS's current file. Values are equal to MTL.txt; not used (§2.2).
- **Collection 2 changes:** USGS may reprocess or re-issue Collection 2 files.
  - Before freezing any candidate, recheck the USGS STAC `file:checksum` for the 11 files (metadata only, no download).
  - Review cadence proposed: yearly, and at any Collection 2 notice.
- **Accuracy:** not assessed independently. The page states USGS's uncertainty layer and does not claim more.
- **Trial pictures:** on the Mac in `_source-data/signals-landsat/check-rev1/` (tar sha256 `c31ddf11…72af` checked after transfer; folder `SHA256SUMS`), with the Claude Science run record (`notebook.ipynb`, `log.md`) that holds every cell's code. Not in the repo. They used a simple linear stretch chosen for this check. The preview may refine the stretch, and the choice will be stated.
- **Not done:** no Safari/iOS or phone check; no screen reader; no page code; no Sentinel-2 bytes; no REGISTER entry.

## 12. Sources

- USGS, Landsat Collection 2 Level-2 Science Products: https://www.usgs.gov/landsat-missions/landsat-collection-2-level-2-science-products
- USGS FAQ, restrictions on Landsat data: https://www.usgs.gov/faqs/are-there-any-restrictions-use-or-redistribution-landsat-data
- USGS FAQ, Landsat data in the cloud: https://usgs.gov/faqs/are-landsat-data-cloud-still-considered-be-within-public-domain
- USGS, Landsat Collection 2 Quality Assessment Bands: https://www.usgs.gov/Landsat-missions/Landsat-collection-2-quality-assessment-bands
- USGS, Landsat Collection 2 Surface Temperature: https://www.usgs.gov/landsat-missions/landsat-collection-2-surface-temperature
- NASA, Landsat spectral bands: https://science.nasa.gov/mission/landsat/spectral-bands-and-applications/
- USGS LandsatLook STAC items: `https://landsatlook.usgs.gov/stac-server/collections/landsat-c2l2-sr/items/LC09_L2SP_175084_20251125_20251126_02_T1_SR` and `…/landsat-c2l2-st/items/…_ST`
- Microsoft Planetary Computer STAC API and Supplemental Terms of Use: https://planetarycomputer.microsoft.com/api/stac/v1, https://planetarycomputer.microsoft.com/terms
- NASA GIBS WMTS capabilities: https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/wmts.cgi?SERVICE=WMTS&REQUEST=GetCapabilities
- HLS L30 product description (pixel-origin conventions): https://hls.gsfc.nasa.gov/products-description/l30
- Copernicus Sentinel data legal notice: https://sentinel.esa.int/documents/247904/690755/Sentinel_Data_Legal_Notice
