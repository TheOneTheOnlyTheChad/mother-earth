# SIGNALS C7 (§1 Sentinel-2 pairing): assessment and bounded proposal

**Rev 1, 12 Dec 2026** · Claude · **docs only, for GPT's review.** Branch `signals-c7-assessment` from main `1338ff1e139abcaa6012f064d7ec4832daeb1cc9`. **Nothing was downloaded:** no image band, no product, no account, no provider contact, no build, no merge, no deployment. Only catalogue responses, STAC items, tile/product/datastrip metadata XML and HEAD sizes were read (§1). Sentinel-1 radar is **out of scope** (a separate later step). C1 stays protected and unchanged; the C5 release pins are untouched.

**Chad's go (12 Dec 2026, his own words):** "Go ahead with C7's bounded docs-only Sentinel-2 assessment, on its own branch from main `1338ff1e139abcaa6012f064d7ec4832daeb1cc9`. Assess pairing the existing Cape Town Landsat example with the Sentinel-2 acquisition noted in §1's assessment. […] Read documentation and metadata as needed, but no imagery downloads, account creation, provider contact, build, merge or deployment yet. Acquisition needs my separate go."

## 0. Bottom line

- **The pairing is feasible and the acquisition is the one §1 noted:** Sentinel-2C MSI, Level-2A, MGRS tile **34HBH**, datatake `GS2C_20251125T082311_006383_N05.11` (relative orbit 121, absolute orbit 6383), processing baseline **05.11**, 25 Nov 2025.
- **Correction to §1's note (§3.4 there):** 08:23:11 UTC is the **datatake start** (13 min before Landsat), and 08:37:24 is only the start of the northern datastrip. **Sentinel-2C imaged Cape Town at about 08:50 UTC:** the two granules' sensing times are 08:50:01.797 and 08:50:08.401 UTC, and the southern datastrip runs 08:50:01.738–08:50:19.777. That is **about 14 minutes after** Landsat 9's scene-centre time (08:35:57.99): 14 min 3.8 s to 14 min 21.8 s, depending on the pixel (§2.3).
- **Coverage needs both L2A products.** The tile is split along a datastrip boundary. Of the §1 crop (3,383.96 km²), 56.80 % is in the northern product only, 14.84 % in the southern product only, and 28.36 % in both; **0 % is missing** (§2.2). Cape Point and False Bay's south need the southern product.
- **No thermal band.** MSI measures reflected sunlight only (443–2190 nm). There is **no Sentinel-2 counterpart of the Landsat thermal view**, and the page says so; B10 (1375 nm, cirrus) is short-wave infrared, not thermal, and isn't in L2A.
- **Same map projection, different grids.** Both are UTM zone 34 on WGS84 (Landsat writes it as EPSG:32634 with negative northings, Sentinel-2 as EPSG:32734). The Landsat crop's edges fall **5 m** off the 10 m Sentinel-2 grid in x and y, and the Landsat 60 m display grid is **15 m (x) and 45 m (y)** off Sentinel-2's own 60 m grid. Proposal: **no resampling**; each instrument stays on its own native grid, placed by its exact UTM edges (§5).
- **Best acquisition (recommended): the official ESA files from the Copernicus Data Space Ecosystem (CDSE)**, 20 m bands only, both granules: **205,098,672 B (≈ 205 MB)**, every file checkable against a SHA3-256 that CDSE's STAC publishes. Optional 10 m detail window: **+276,145,853 B**. **CDSE downloads need a free CDSE account**, which is Chad's (D1, D2).
- **Rights:** free, full and open under the EU legal notice; because Mother Earth modifies the data, the notice is **"Contains modified Copernicus Sentinel data 2025"** (§4).
- **Comparison experience:** an instrument switch inside §1 (Landsat 9 ↔ Sentinel-2C) on the same three optical views, a thermal slot that states "no Sentinel-2 thermal band", an explicit time line ("about 14 minutes later"), SCL-based exclusion with reasons, and an optional 10 m detail window (§6). The module would be lazy and loaded only when the switch is first used. Budgets in §8 are **estimates**, to be measured at preview.

## 1. What was done, by evidence level

| Level | Done (12 Dec 2026, 18:40–18:50 UTC = 20:40–20:50 SAST, clock readings in the pane) |
|---|---|
| Documentation read in full | CDSE Terms and Conditions (dataspace.copernicus.eu/terms-and-conditions); the EU Legal Notice on the use of Copernicus Sentinel Data, HTML copy at ads.atmosphere.copernicus.eu/licences/ec-sentinel (the PDF at sentinels.copernicus.eu could not be text-read in the pane); CDSE OData documentation, "Product Download" and "Nodes" sections; AWS Registry of Open Data page `sentinel-2-l2a-cogs` |
| Documentation seen only as search snippets (discovery, **not** relied on for decisions) | ESA L2A algorithms page (BOA_ADD_OFFSET; the value itself was read from the product metadata); ESA GRI page; USGS Collection 2 GCP pages and Rengarajan et al. on Landsat–Sentinel-2 co-registration; Sentinel-2 L1C Data Quality Reports (PDF, not read) |
| Responses read | CDSE OData catalogue (all four products for 34HBH on 25 Nov 2025, with attributes, footprints, MD5 and BLAKE3); CDSE STAC `sentinel-2-l2a` items (asset hrefs, sizes, `file:checksum`, auth schemes); Earth Search `sentinel-2-c1-l2a` items; Planetary Computer `sentinel-2-l2a` items; HEAD on Planetary Computer files (sizes only) |
| Metadata read (XML, not imagery) | Tile metadata (`MTD_TL.xml` via Earth Search) for both granules: sensing time, CRS, grid; product metadata (`MTD_MSIL2A.xml` via Earth Search) for the northern product: spectral information, BOA offset, quantification, SCL classes, special values, quality checks; datastrip metadata (`MTD_DS.xml` via Planetary Computer) for both: sensing start/stop and the `Image_Refining` flag |
| Bytes of imagery | **None.** A HEAD to a CDSE file node returned 405 and no data |
| Computed (Claude Science, Mac VM, pyproj 3.7.1 / shapely 2.1.2) | Crop coverage by each product footprint; grid offsets and windows; time differences; acquisition totals; centre frequencies (§13) |

## 2. The acquisition

### 2.1 Identity (CDSE OData catalogue and STAC, read 12 Dec 18:40:57 UTC)

| | Northern product | Southern product |
|---|---|---|
| Name | `S2C_MSIL2A_20251125T082311_N0511_R121_T34HBH_20251125T140511.SAFE` | `S2C_MSIL2A_20251125T082311_N0511_R121_T34HBH_20251125T123314.SAFE` |
| CDSE Id | `44324433-6a00-4ec1-9f2c-3cf1a400706f` | `240a0f84-9a4d-4ab4-9176-c0913298690d` |
| Size (whole product) | 869,003,017 B, MD5 `59958e5a…3f72f` | 303,956,640 B, MD5 `1eecc071…2cefa4` |
| Datastrip | `…_DS_2CPS_20251125T140511_S20251125T083724_N05.11` | `…_DS_2CPS_20251125T123314_S20251125T085001_N05.11` |
| Datastrip sensing (MTD_DS) | 08:37:24.106 → 08:50:08.953 UTC | 08:50:01.738 → 08:50:19.777 UTC |
| Granule SENSING_TIME (MTD_TL) | 08:50:01.797118 UTC | 08:50:08.400698 UTC |
| Cloud cover (product) | 0.02841 % | 0.03302 % |
| No-data share of the **tile** (STAC) | 14.65 % | 67.64 % |
| Geometric refinement (MTD_DS) | `Image_Refining flag="REFINED"` | `REFINED` |
| Quality checks (MTD_MSIL2A) | all six PASSED (format, general, geometric, L2A, radiometric, sensor) | not read (product metadata read for the north only) |
| Mean sun (MTD_TL) | zenith 26.34°, azimuth 66.91° (elevation 63.66°) | same |
| Product DOI | `10.5270/S2_-znk9xsj` (L2A) | same |

- Both products come from one datatake (`GS2C_20251125T082311_006383_N05.11`). They are **the same overpass split by ground processing into two datastrips**, not two observations.
- The matching L1C products exist (`…115932.SAFE`, `…115826.SAFE`) but aren't proposed.

### 2.2 Coverage of the §1 crop (computed)

- The §1 crop is the pinned Landsat rectangle (x 250035…299595, y −3807585…−3739305 in EPSG:32634), which is the **same** rectangle at y 6192415…6260695 in EPSG:32734 (only the false northing differs).
- Product footprints from the catalogue, projected to EPSG:32734:
  - **north only 56.797 %**, **south only 14.843 %**, **both 28.360 %**, **neither 0.000 %** of 3,383.96 km².
- The boundary is a jagged datastrip edge running from about 34.0° S in the west to 34.2–34.35° S in the east, so it crosses the peninsula and False Bay.
- **Mosaic rule (proposed, D5):** use the northern product where its pixel is valid, else the southern. In the 28.36 % overlap, compare both and **report** any difference (identical values are expected from the same datatake, but that is a check, not an assumption).

### 2.3 Time and time difference

- Landsat 9: one scene-centre time, **08:35:57.99 UTC** (§1 §5.4). No per-pixel Landsat time.
- Sentinel-2C over the crop:
  - The granule times are 14 min 3.807 s and 14 min 10.411 s after Landsat; the southern datastrip ends 14 min 21.787 s after.
  - At a ground speed of about 6.64 km/s (circular orbit at 786 km; my calculation), the crop's 68.28 km north–south extent takes about **10.3 s** to sweep.
  - **Statement for the page:** "Sentinel-2C passed about 14 minutes later (≈ 08:50 UTC, 10:50 SAST), on the same morning." The exact per-pixel time would need the datastrip's line-time model (24 MB MTD_DS); **not proposed** (D7).
- **Not the same moment:** clouds, shadows, waves, boats and sun glint can differ. The sun moved too: Sentinel-2's tile mean is 63.66° elevation and 66.91° azimuth, against Landsat's 60.8° and 69.5° (§1 §3.2). Different viewing geometries mean surfaces that reflect differently with angle will look different.

### 2.4 The two §1 corrections recorded here (not edited in §1)

- The §1 assessment §3.4 gives "datatake 25 Nov 2025 08:23:11 UTC (datastrip sensing start 08:37:24 UTC)". Both are true identifiers but **neither is when Cape Town was imaged**. C7's records use §2.3.
- §1 §3.4 says "the tile is split across two products". That's confirmed, and both are needed (§2.2).

## 3. Bands, resolution, processing

### 3.1 Bands proposed (Sentinel-2C values from the product's own `Spectral_Information`; MIN/MAX are the product's band limits, not FWHM)

| View role | Sentinel-2C band | Native | MIN–MAX (nm) | Centre (nm) | Centre frequency | Landsat 9 counterpart (§1, NASA range) |
|---|---|---|---|---|---|---|
| Blue | B02 | 10 m | 436–543 | 489.0 | 613.1 THz | B2 450–510 |
| Green | B03 | 10 m | 522–599 | 560.6 | 534.8 THz | B3 530–590 |
| Red | B04 | 10 m | 630–703 | 666.5 | 449.8 THz | B4 640–670 |
| Near infrared (narrow) | **B8A** | 20 m | 834–898 | 865.6 | 346.3 THz | B5 850–880 |
| SWIR 1 | B11 | 20 m | 1540–1679 | 1612.0 | 186.0 THz | B6 1570–1650 |
| SWIR 2 | B12 | 20 m | 2066–2312 | 2191.3 | 136.8 THz | B7 2110–2290 |
| Thermal | **none** | | | | | B10 (TIRS-2, 10.6–11.19 µm) |

- **B8A, not B08, for the near-infrared view:** B8A (834–898 nm) matches OLI band 5 far more closely than broad B08 (761–923 nm). B08 is 10 m but is listed for the detail window only (D6).
- **Honest labels:** every Sentinel-2 view names its MSI bands and ranges. It never borrows Landsat's band numbers or claims the two are identical. Bands differ in width and response, so equal colours mean similar, not the same, reflectance.
- Frequencies: c/λ in vacuum (§13), as §1 did.

### 3.2 Scaling, offset, fill, saturation (from `MTD_MSIL2A.xml`)

- `BOA_QUANTIFICATION_VALUE` 10000; `BOA_ADD_OFFSET` **−1000 for every band**. Reflectance = (DN − 1000) / 10000. Negative surface reflectance is encodable (dark water).
- Special values: DN **0 = NODATA**, DN **65535 = SATURATED**.
- Earth Search's COG STAC states the same as `scale 0.0001, offset −0.1`. The offset must be applied **once** (a builder break control, §9).

### 3.3 Scene Classification Layer (SCL) and the quality policy

- SCL classes from the product: 0 NODATA, 1 SATURATED_DEFECTIVE, 2 CAST_SHADOW, 3 CLOUD_SHADOW, 4 VEGETATION, 5 NOT_VEGETATED, 6 WATER, 7 UNCLASSIFIED, 8 CLOUD_MEDIUM_PROBA, 9 CLOUD_HIGH_PROBA, 10 THIN_CIRRUS, 11 SNOW_ICE.
- **SCL is a classification by Sen2Cor, not a per-band quality mask.** It can confuse bright surfaces with cloud and dark surfaces with shadow. The page says "classified as", not "is".
- **Proposed policy (D4), mirroring §1:**
  - **excluded (transparent) by default:** 0, 1, 3, 8, 9, 10, 11, plus any DN 0 or 65535 in a band the view uses;
  - **visible but marked in the reasons picture:** 2 (cast shadow) and 7 (unclassified);
  - **60 m aggregation is conservative:** a cell is excluded if any of its 3 × 3 20 m pixels is excluded (as §1's any-of-four rule).
- The tile-level SCL shares (STAC, whole tile, not the crop) are tiny: cloud 0.03 %, cloud shadow 0.006 %. **The crop's own shares are measured only after acquisition.**

### 3.4 Registration

- **Same projection:** UTM zone 34, WGS84. Landsat's crop edges in EPSG:32734 are x 250035…299595, y 6192415…6260695.
- **Grid offsets (computed):**
  - 10 m: the crop's west and north edges sit at S2 column 5005.5 and row 3934.5, so 5 m off in x and y;
  - 20 m: 15 m (x), 5 m (y);
  - 60 m: **15 m (x), 45 m (y)**.
- **Proposal (D3):** build the Sentinel-2 60 m cells on **Sentinel-2's own 60 m grid** (exact 3 × 3 blocks of 20 m pixels; window cols 834…1661, rows 655…1794: 827 × 1,139 cells). Place the picture by its own UTM edges in the shared map frame, never stretched onto the Landsat grid. The window extends at most 45 m beyond the Landsat crop on any side. Markers use each instrument's own pixel (as §1 §5.3).
- **Pixel-origin convention:** Landsat's GeoTIFF is PixelIsPoint, corrected to pixel edges in §1 §5.2. Sentinel-2's `ULX/ULY` (199980, 6300040) is the outer corner of the first pixel. **Both conventions get re-verified on the acquired bytes** (§9).
- **Geolocation (claims limited to what was read):**
  - both datastrips are `REFINED`;
  - the northern product passed its GEOMETRIC_QUALITY check;
  - USGS states Collection 2 re-baselined Landsat ground control to Sentinel-2's GRI to improve interoperability (search snippet, not read in full).
  - **No cross-instrument accuracy figure is claimed.** Instead the build **measures** the Landsat–Sentinel-2 offset on this pair (phase correlation of the near-infrared bands over land, at a common 30 m grid) and **reports it without shifting either picture** (D3, §9).

### 3.5 Level and processing chain

- **Level-2A (bottom-of-atmosphere reflectance, ESA Sen2Cor)**, compared with **Landsat Collection 2 Level-2 (USGS LaSRC)**. These are different atmospheric corrections, so differences in reflectance are partly processing, not surface. The page says so. No harmonisation (such as NASA HLS) is applied.
- Fixed linear stretches, one per view. Proposal: **the same stretch values as the matching Landsat view** (§1 `build_landsat.py` VIEWS), so equal reflectance gets equal colour. Clipping is stated, and the numbers aren't clipped.

## 4. Access routes, accounts, rights and attribution (read 12 Dec 2026)

### 4.1 Routes

| Route | Account | Files | What's there for this pair | Integrity |
|---|---|---|---|---|
| **R1 CDSE (ESA's official)** | **Free CDSE account required to download** ("For downloading products you need an authorization token as only authorized users are allowed to download data products"). Catalogue, STAC and node listing are anonymous | ESA's original JPEG 2000 files; **20 m and 60 m versions of every band exist** (B02_20m etc.) | Sizes per file published in STAC (§5) | **STAC `file:checksum` per file: multihash `0x16` = SHA3-256** for every image file |
| R2 Microsoft Planetary Computer | none (anonymous token, as §1) | COG conversions under ESA paths; **no 20 m B02/B03/B04** (HEAD 404); larger files (north B8A_20m 50,250,714 B; B02_10m 204,920,185 B) | yes | no ESA checksum for the converted files; Azure `Content-MD5` on some |
| R3 Earth Search (AWS Open Data, Element 84) | none (no-sign-request public bucket) | COG conversions (`sentinel-2-c1-l2a`); native resolution only (north B02 166,845,915 B) | yes | none published; windowed range reads are possible (smallest bytes) but produce subsets, not files |

- **Recommendation (D1): R1, the official CDSE files**. It's the smallest complete set (20 m files exist only there), the original ESA bytes, and verifiable per file. R2 and R3 are fallbacks if Chad doesn't want a CDSE account.
- **How R1 would run (for the acquisition go, unverified until then):** Chad signs in to CDSE himself in his Chrome. The download route that works with his session is proved on **one small file first** (southern `SCL_60m`, 53,907 B), with its SHA3-256 checked. Claude never sees, types or stores his credentials or a token. If no per-file browser route works with his session, the options go back to him: whole products (1,172,959,657 B), S3 keys he generates (a secret, KEYS.md), or R2/R3. **No account is created and no sign-in is attempted in this assessment.**
- **CDSE quotas:** the Terms point to a quotas page (not read; the acquisition here is small, but it gets read at acquisition time).

### 4.2 Rights and attribution (read in full)

- **EU Legal Notice:** users have "a free, full and open access" to Sentinel data. The use EU law grants covers reproduction, distribution, communication to the public, and adaptation, modification and combination.
- **Notices required:** "Copernicus Sentinel data [Year]" when distributing; "**Contains modified Copernicus Sentinel data [Year]**" where adapted or modified. Mother Earth's pictures are modified (cropped, aggregated, stretched, masked), so the credit is: **"Contains modified Copernicus Sentinel data 2025 (Sentinel-2C MSI Level-2A, ESA). Pictures and readouts by Mother Earth."**, plus the product DOI `10.5270/S2_-znk9xsj`.
- **CDSE Terms:** the Sentinel data are governed by that Legal Notice. Other **portal** content is non-commercial and may not be redistributed. This affects screenshots of the CDSE site, not the data; Mother Earth uses neither portal content nor Copernicus Browser renderings.
- **Hosting doesn't change ownership** (as GPT agreed for Landsat in §1). Whichever route is used, the credit is ESA/Copernicus.
- **REGISTER:** a Sentinel-2 entry is needed before release. **No REGISTER change in this assessment.**

## 5. Exact proposed acquisition list (for Chad's separate go; nothing fetched)

Sizes are CDSE STAC `file:size` for ESA's original files (R1). Ceiling per file = published size exactly. A file of any other size is **rejected, not kept**, and its SHA3-256 must equal the STAC value.

### 5.1 Set A (required): 20 m bands and SCL, both granules, plus granule metadata

| Granule (`GRANULE/…`) | File (`IMG_DATA/R20m/T34HBH_20251125T082311_…`) | Bytes |
|---|---|---|
| North `L2A_T34HBH_A006383_20251125T083724` | `B02_20m.jp2` | 25,876,205 |
| | `B03_20m.jp2` | 25,832,347 |
| | `B04_20m.jp2` | 25,858,753 |
| | `B8A_20m.jp2` | 24,902,229 |
| | `B11_20m.jp2` | 23,574,748 |
| | `B12_20m.jp2` | 23,531,125 |
| | `SCL_20m.jp2` | 1,076,240 |
| | `MTD_TL.xml` (granule folder) | 538,289 |
| South `L2A_T34HBH_A006383_20251125T085001` | `B02_20m.jp2` | 9,517,237 |
| | `B03_20m.jp2` | 9,447,885 |
| | `B04_20m.jp2` | 9,332,808 |
| | `B8A_20m.jp2` | 8,773,134 |
| | `B11_20m.jp2` | 8,098,402 |
| | `B12_20m.jp2` | 8,023,495 |
| | `SCL_20m.jp2` | 205,483 |
| | `MTD_TL.xml` | 510,292 |
| **Set A total** | 16 files | **205,098,672 B** (largest 25,876,205 B) |

- **Also needed, sizes not in STAC:** each product's `MTD_MSIL2A.xml` (about 60 KB; Earth Search copies 60,861 B and 59,517 B), for the offset and spectral metadata of record. They are fetched by node, measured, and kept. **Total ceiling for Set A: 206,000,000 B.**
- **Note:** the STAC `file:checksum` for `MTD_TL.xml` begins `d50120`, which is MD5's code with a 32-byte length. That is inconsistent, so the metadata files are pinned by our own SHA-256 after fetch and labelled "no provider checksum".

### 5.2 Set B (optional, D6): 10 m detail window, northern granule only

| File (`IMG_DATA/R10m/T34HBH_20251125T082311_…`) | Bytes |
|---|---|
| `B02_10m.jp2` | 93,039,453 |
| `B03_10m.jp2` | 92,262,270 |
| `B04_10m.jp2` | 90,844,130 |
| **Set B total** | **276,145,853 B** (ceiling 276,200,000 B) |

- **A + B = 481,244,525 B**, below §1's Landsat acquisition (≈ 563 MB).
- **Procedure (as C5 and §1):**
  - announce each batch to Chad before it starts (he clicks Keep/Allow in Chrome);
  - write a log entry before each request, so a missing receipt means an unknown outcome;
  - verify size, then SHA3-256 against the STAC value;
  - store privately on the Mac in `_source-data/signals-sentinel2-c7/` with `SHA256SUMS`, `fetch-log.json` and `provider-checksums.txt`;
  - never commit or publish the files.

## 6. The comparison experience (proposal)

- **Where:** inside §1 (Electromagnetic bands), not a new section. An **instrument switch** above the existing view selector reads "Landsat 9 (08:35:58 UTC) · Sentinel-2C (≈ 08:50 UTC)".
- **Views per instrument:**
  - Natural colour: Sentinel-2 B04/B03/B02.
  - Near infrared: B8A/B04/B03.
  - Shortwave infrared: B12/B11/B04.
  - **Thermal:** Landsat only. With Sentinel-2 selected, the thermal button stays visible but is **disabled and labelled "no thermal band on Sentinel-2"** (D2b), so the absence is taught, not hidden.
- **Switching keeps the view and the place under the cursor**, since both pictures share UTM coordinates (§3.4).
- **Detail window (if D6 = yes):** one 2.56 km × 2.56 km square (proposal: V&A Waterfront and harbour, 33.90° S 18.42° E, in the northern-only area). It shows Sentinel-2 natural colour at native 10 m (256 × 256 px) beside Landsat at native 30 m (≈ 85 × 85 px, nearest-neighbour enlarged, stated). This is what "finer" means, shown at the same place and scale.
- **Always visible:** both product IDs; both times and the ≈ 14-minute difference; "same morning, not the same moment"; map grid UTM 34 S; the measured cross-instrument offset (from §9) and "no shift applied".
- **Readout:** the eight §1 places get a Sentinel-2 row each: reflectance per band with DN, SCL class, and the 20 m pixel. Values are never averaged with Landsat's. Differences are shown only as "Landsat − Sentinel-2" with the processing caveat.
- **Text:**
  - no thermal band;
  - different band widths and atmospheric corrections;
  - different sun and view angles;
  - SCL is a classification;
  - the two-product mosaic boundary isn't drawn, but is listed in Sources.

## 7. Scientific limits (carried to the page and REGISTER)

1. Two instruments and two processing chains (Sen2Cor L2A vs LaSRC C2 L2). Reflectance differences aren't surface change.
2. About 14 minutes apart. Anything that moves or changes (clouds, shadows, waves, glint, traffic) can differ.
3. Band responses differ (§3.1). Equal colours aren't identical spectra.
4. **No thermal information from Sentinel-2.**
5. SCL is a Sen2Cor classification with known confusions; exclusion is conservative at 60 m.
6. Registration is measured, not corrected. No sub-pixel alignment is claimed.
7. 60 m display cells; native 10/20 m detail only in the optional window.
8. Historical, dated pair (25 Nov 2025); never presented as live.

## 8. Lazy-loading design and proposed budgets (estimates; measured and fixed at preview)

- **Module:** `signals-s2pair.js` (SRI-pinned), loaded **only on first use of the instrument switch**, after §1's `signals-landsat.js`. The loader owns its pending script (generation check, `pagehide` cleanup), as §1 and §10 do.
- **First use** fetches the module, the Sentinel-2 view matching the current Landsat view, the SCL reasons underlay, and the Sentinel-2 place table. Other views load on selection; the detail window loads only when opened.

| Item | Proposed cap | Basis |
|---|---|---|
| Module | ≤ 15,000 B | §1's module is 24,231 B with four views; this adds a switch, three views and a detail window |
| Each S2 60 m view (WebP q90, RGBA) | ≤ 240,000 B | §1 views 204,140–231,258 B on an 826 × 1,138 grid; S2's is 827 × 1,139 |
| SCL reasons underlay (PNG) | ≤ 12,000 B | §1's is 8,234 B |
| S2 place table (JSON) | ≤ 5,000 B | §1's is 4,489 B |
| **First use** (module + one view + underlay + table) | **≤ 272,000 B** | sum of the above |
| Detail window (two pictures) | ≤ 90,000 B | estimate |
| `signals.html` growth | ≤ 2,500 B | C5's cap |
| `sources.html` growth | ≤ 2,500 B | credit, DOI, product IDs |
| `assets/signals/…/SOURCE.json` (new) | ≤ 6,500 B | §1's is 6,170 B |

- §1's existing first open (≤ 284,057 B) is unchanged. Nothing Sentinel-2 loads until the switch is used.

## 9. Focused checks for a later build (selected from the change)

- **Builder (`phase1/signals/build_s2pair.py`)**
  - **Inputs:** SHA3-256 against `provider-checksums.txt`.
  - **Output:** reproduces the views, underlay and table byte for byte.
  - **Grid:**
    - the S2 60 m window edges (x 250020…299640, y 6192400…6260740 from cols 834…1661, rows 655…1794, enclosing the crop by 15/45 m west/east and 15/45 m south/north: re-derived at build) are reported;
    - the half-pixel convention is verified from the JP2 georeferencing;
    - the north/south mosaic rule is applied and overlap differences are reported.
  - **Registration:** NIR phase correlation against Landsat at 30 m over land, with the offset reported in metres.
  - **Break controls that must fail:**
    - offset not applied;
    - offset applied twice;
    - B08 used for B8A;
    - mean-only aggregation losing a single SCL-excluded pixel;
    - a dropped edge row or column;
    - SCL 3/8/9/10 not excluded;
    - one granule dropped (coverage < 100 %);
    - resampling onto the Landsat grid;
    - the thermal button enabled for Sentinel-2.
- **UI suite (`phase1/signals-s2pair-ui.test.cjs`)**
  - **Switch:** state and labels; thermal disabled with its text; view kept on switch.
  - **Picture:** placed at UTM edges, with the transparency and reasons underlay.
  - **Time:** the time line and the 14-minute statement.
  - **Readout:** table values equal to the builder's JSON.
  - **Loading:** lazy loading (no Sentinel-2 request before the switch); failure states (module, view, underlay); SRI mismatch.
- **Unchanged-section checks:** §1's `signals-landsat-ui` (it is the host), `signals-nav` and `signals-ui` (since `signals.html` changes), and `smoke-fixes`. Animals is not run (unchanged; testing workflow of 2 Dec).

## 10. Decisions for Chad (after GPT's review)

| # | Decision | Recommendation |
|---|---|---|
| D1 | Access route | **R1 CDSE official files** (needs his free CDSE account; he signs in himself, Claude never handles credentials). Fallback R2 Planetary Computer, R3 Earth Search |
| D2 | Pairing scope | **(a)** natural, NIR and SWIR for Sentinel-2; **(b)** thermal slot kept, disabled and labelled "no thermal band" |
| D3 | Registration | **Native grids, no resampling**; S2 on its own 60 m grid placed by UTM edges; cross-instrument offset measured and reported, not corrected |
| D4 | Quality policy | Exclude SCL 0, 1, 3, 8, 9, 10, 11 plus DN 0/65535; mark 2 and 7; conservative any-of-nine at 60 m |
| D5 | Two-product mosaic | North where valid, else south; overlap differences reported |
| D6 | 10 m detail window | **Yes**, natural colour only, at the V&A Waterfront square (+276,145,853 B); "no" keeps Set A only (205 MB) |
| D7 | Time statement | "About 14 minutes later (≈ 08:50 UTC)" with the bounds in Sources; no per-pixel time model |
| D8 | Stretch | Same fixed stretch values as the matching Landsat views |
| D9 | Caps | §8 as targets, measured at preview, returned before any increase is asked |
| D10 | Acquisition | Set A (+ Set B if D6) under §5's ceilings, **on his separate go** |

## 11. Open items and limits (carried)

- §1's record keeps its 08:23:11 datatake wording. C7 corrects it here (§2.4) without editing a released assessment; whether to annotate §1 is GPT's call.
- No Sentinel-2 bytes exist yet. **The crop's SCL shares, the overlap equality, the registration offset and every size in §8 are unmeasured.**
- The PDF legal notice was read via the EU text reproduced on ADS, not the PDF itself.
- CDSE quotas page not read; ESA L2A and L1C quality reports seen only as snippets.
- Sentinel-1 radar is not assessed (a separate later step, on Chad's go).
- Carried unchanged: all other SIGNALS items (C1 protected preview and its gates, C6, C9–C12, C14–C16, C3b), owner decisions O1–O3 and O5–O9, the ATAP follow-up after 15 Jan 2027, the XRS re-release recheck on or after 18 Dec, and the C5 release pins.

## 12. Sources

- CDSE OData catalogue: `https://catalogue.dataspace.copernicus.eu/odata/v1/Products?$filter=Collection/Name eq 'SENTINEL-2' and contains(Name,'T34HBH') and ContentDate/Start gt 2025-11-25T00:00:00.000Z and ContentDate/Start lt 2025-11-26T00:00:00.000Z&$expand=Attributes`
- CDSE STAC: `https://stac.dataspace.copernicus.eu/v1/collections/sentinel-2-l2a/items?bbox=18.3,-34.39,18.84,-33.76&datetime=2025-11-25T00:00:00Z/2025-11-25T23:59:59Z`
- Earth Search: `https://earth-search.aws.element84.com/v1/search?collections=sentinel-2-c1-l2a&…` (same bbox and day); metadata at `https://e84-earth-search-sentinel-data.s3.us-west-2.amazonaws.com/sentinel-2-c1-l2a/34/H/BH/2025/11/S2C_T34HBH_20251125T08{3724,5001}_L2A/{metadata,product_metadata}.xml`
- Planetary Computer: `https://planetarycomputer.microsoft.com/api/stac/v1/search?collections=sentinel-2-l2a&…`; datastrip metadata `…/DATASTRIP/DS_2CPS_20251125T{140511_S20251125T083724,123314_S20251125T085001}/MTD_DS.xml`
- CDSE Terms and Conditions: https://dataspace.copernicus.eu/terms-and-conditions
- EU Legal Notice (Copernicus Sentinel data licence rev. 1): https://ads.atmosphere.copernicus.eu/licences/ec-sentinel; original PDF https://sentinels.copernicus.eu/documents/247904/690755/Sentinel_Data_Legal_Notice
- CDSE OData documentation: https://documentation.dataspace.copernicus.eu/APIs/OData.html
- AWS Registry: https://registry.opendata.aws/sentinel-2-l2a-cogs/
- §1 assessment: `docs/concepts/SIGNALS-SECTION1-ASSESSMENT-AND-PROPOSAL.md` (rev 2.3)

## 13. Evidence and reproduction

- `reviews/evidence/2026-12-12-signals-c7-assessment/metadata-capture.json`: the catalogue, STAC, metadata and HEAD values used here, transcribed from the pane responses. They are **not** the raw responses, which weren't saved because the pane can't write files; every value can be re-queried at the URLs in §12.
- `reviews/evidence/2026-12-12-signals-c7-assessment/computations.txt`: the two Claude Science cells (code and printed output: coverage, grid offsets, times, totals, frequencies).
- `SHA256SUMS` covers both.

## Revisions

| Rev | Date | Change |
|---|---|---|
| 1 | 12 Dec 2026 | First assessment for GPT's review |
