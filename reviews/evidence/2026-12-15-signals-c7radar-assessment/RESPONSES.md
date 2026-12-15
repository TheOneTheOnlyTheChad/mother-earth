# C7 radar assessment: metadata responses read (15 Dec 2026)

Claude · read about 07:45–08:45 SAST, 15 Dec 2026, in the built-in browser pane (the cloud workspace and the Mac shell cannot reach these hosts: proxy 403 / no route). Each body was fetched in the page and hashed there (Web Crypto SHA-256). **Bodies were not saved** (no file download); the values below are the in-page digests and the fields extracted from them. Every response is reproducible from its URL. If GPT wants the verbatim bodies retained, that is a small separate save on Chad's word.

**Nothing downloaded:** no image, mask, angle, area or GRD file; no range read of imagery. One `HEAD` of `s1_rtc_07C36A_S35E018_2025_11_26_VV.tif` was attempted in a combined call that returned no result; a HEAD carries no body, and nothing from it is used.

| # | Request (GET) | Status | Bytes | SHA-256 | Used for |
|---|---|---|---|---|---|
| 1 | `https://stac.dataspace.copernicus.eu/v1/collections` (paged, limit 100) | 200 | — (paged; ids only) | — | Sentinel-1 collection ids: `sentinel-1-etad, -global-mosaics, -grd, -ocn, -ocn-wv, -slc, -slc-burst, -slc-wv` (443 collections in all) |
| 2 | `https://stac.dataspace.copernicus.eu/v1/collections/sentinel-1-grd/items?bbox=18.3,-34.39,18.84,-33.76&datetime=2025-11-11T00:00:00Z/2025-12-09T23:59:59Z&limit=100` | 200 | 132,093 | `74841de85ccfa398572b32681ca53591bb110b64237def3afc70f3994faca409` | 8 GRD COG items (all S1A, ascending, orbits 29/131); asset sizes; footprints; incidence |
| 3 | `https://catalogue.dataspace.copernicus.eu/odata/v1/Products?$filter=Collection/Name eq 'SENTINEL-1' and Intersects(C7 query box) and ContentDate/Start in (2025-11-11, 2025-12-10)&$top=200` | 200 | 107,273 | `ec05eed550cbf9e91cb1af817cc88ea232c7c02e32655c034d029324a5baa1ac` | 56 products, all S1A (RAW, SLC, GRDH, GRDH COG, OCN, ETA; two WV) |
| 3b | same, with the **exact crop** polygon `(18.2814 -34.3903, 18.8358 -34.3903, 18.8358 -33.7644, 18.2814 -33.7644)` | 200 | 107,273 | `ec05eed5…a1ac` (identical to #3) | confirms #3 for the exact crop |
| 4 | `https://planetarycomputer.microsoft.com/api/stac/v1/collections/sentinel-1-rtc` | 200 | — | — | licence `CC-BY-4.0`; processor Catalyst; licensor/host Microsoft; PlanetDEM; account needed for SAS tokens; methodology text |
| 5 | `https://planetarycomputer.microsoft.com/api/stac/v1/search?collections=sentinel-1-rtc&bbox=18.3,-34.39,18.84,-33.76&datetime=2025-11-11T00:00:00Z/2025-12-09T23:59:59Z&limit=50` | 200 | 49,820 | `370f3e43846b080fe54b06a02cd98dda12129ce6e8e509088e25b2e7aeffe993` | the same 8 acquisitions as RTC items; 26 Nov item: EPSG:32733, 10 m, float32 gamma0, VV 1,858,114,455 B |
| 6 | `https://deafrica-sentinel-1.s3.af-south-1.amazonaws.com/?list-type=2&prefix=s1_rtc/S34E018/2025/11/26/` | 200 | — | `7d3ae1294e58859dd329f789c61013683de20b112ff4fba3263b0e196949546f` | 8 objects of datatake 07C36A: sizes, LastModified, ETags (§4 of the assessment) |
| 7 | same, prefix `s1_rtc/S35E018/2025/11/26/` | 200 | — | `d9ceaf0d435cb9aebf89c5e5dc2f395dd4e4e9279f1af72c988ad015e640b6c1` | 8 objects of datatake 07C36A |
| 8 | `…/s1_rtc/S34E018/2025/11/26/07C36A/s1_rtc_07C36A_S34E018_2025_11_26_metadata.json` | 200 | 4,416 | `f424a1d60ab172e69aef7719a31774ba2536af875076ac936748a5cb73a6f959` | STAC item: times, orbit, polygon of valid data, `derived_from` GRD ids |
| 9 | `…/S34E018/…_userdata.json` | 200 | 3,110 | `0f5859c096cc2349cf98abff1e7aa3a40bd56686b942b4a41d9055384d0fbc15` | the two source GRDs with their data footprints; Sentinel Hub service 5.87.2 |
| 10 | `…/S34E018/…_metadata.xml` (CARD4L NRB) | 200 | 21,527 | `fe7a362b5e2eb63bcfa5e988e02efedbdc57d09500e9806af4bc882278824f2e` | processing record (gamma0, noise removal, GLO-30 2021 DEM, EGM2008, Range-Doppler TC, 2×2 block average, geolocation estimates, mask codes) |
| 11 | `…/S35E018/…_metadata.json` | 200 | 4,225 | `0442531b1788e73334321e25c59e64056c5e5654dea7f4d1e18afc12a2e3c702` | tile fully covered (polygon = tile) |
| 12 | `…/S35E018/…_metadata.xml` | 200 | 21,360 | `cfac3caa6deedb22dd473168fb7e751c918f748fd03e30100e33be73b7be9ccd` | same DEM, filter |
| 13 | `…/S35E018/…_userdata.json` | 200 | 3,110 | `0f5859c0…fc15` (identical to #9) | same two source GRDs |

**Documentation read (summarising fetches; discovery only, to be read in full before any final rights wording, per Chad's 24 Nov rule):**
- Digital Earth Africa Sentinel-1 specification: `https://docs.digitalearthafrica.org/en/latest/data_specs/Sentinel-1_specs.html`.
- AWS Open Data registry entry: `https://registry.opendata.aws/deafrica-sentinel-1/` (no AWS account required; `--no-sign-request`; citation template; Yuan et al. 2022, doi:10.3390/rs14020351).
- Copernicus DEM GLO-30 licence (PDF): `https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf` (Article 6 notices).
- CDSE openEO credits (ESA EO4Society, 18 May 2026: 10,000 free credits a month).

**Script:** `c7r_geometry.py` (sha256 `08ad546b…fe46`) and its output `c7r_geometry.out.txt` (sha256 `08deeef6…9721`): crop coverage, tile windows, time offsets and byte sums from the values above. Python 3 with shapely 2.2.0 and pyproj 3.8.0.
