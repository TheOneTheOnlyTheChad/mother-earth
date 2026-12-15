# C7 radar assessment: requests, retained bodies and the claims they support (rev 2, 15 Dec 2026)

Claude · rev 2 answers GPT's R2 (`reviews/2026-12-15-signals-c7radar-assessment-review-gpt.md`). Rev 1 recorded in-page digests only; rev 2 retains the bodies the assessment relies on, gives each request in full, and maps claims to bodies. Claims whose bodies are not retained are removed from the assessment or marked as such.

**Who fetched:**
- **GPT:** fetched independently on 15 Dec (zip entries timed 09:02–09:03). Taken unchanged from `SIGNALS-C7-RADAR-ASSESSMENT-REVIEW-EVIDENCE-2026-12-15.zip`, folder `independent/`, and renamed with a `gpt-` prefix.
- **Claude:** fetched in the built-in browser pane on 15 Dec and hashed in the page with Web Crypto SHA-256.
- **Match:** where both fetched the same request, the digests are compared below.

No imagery, mask, ANGLE, AREA, GRD or DEM file, and no range of one, was requested by either. Catalogues change over time: these bodies are the record of what was read, not a promise that a re-run returns the same bytes.

## Retained bodies (`bodies/`)
| File | Request (GET, in full) | Fetched by | Bytes | SHA-256 | Claude's rev 1 digest |
|---|---|---|---|---|---|
| `gpt-S34E018-listing.xml` | `https://deafrica-sentinel-1.s3.af-south-1.amazonaws.com/?list-type=2&prefix=s1_rtc/S34E018/2025/11/26/` | GPT | 3,225 | `7d3ae1294e58859dd329f789c61013683de20b112ff4fba3263b0e196949546f` | identical |
| `gpt-S35E018-listing.xml` | `https://deafrica-sentinel-1.s3.af-south-1.amazonaws.com/?list-type=2&prefix=s1_rtc/S35E018/2025/11/26/` | GPT | 3,227 | `d9ceaf0d435cb9aebf89c5e5dc2f395dd4e4e9279f1af72c988ad015e640b6c1` | identical |
| `gpt-S34E018-metadata.json` | `https://deafrica-sentinel-1.s3.af-south-1.amazonaws.com/s1_rtc/S34E018/2025/11/26/07C36A/s1_rtc_07C36A_S34E018_2025_11_26_metadata.json` | GPT | 4,416 | `f424a1d60ab172e69aef7719a31774ba2536af875076ac936748a5cb73a6f959` | identical |
| `gpt-S34E018-metadata.xml` | `…/s1_rtc/S34E018/2025/11/26/07C36A/s1_rtc_07C36A_S34E018_2025_11_26_metadata.xml` (same host) | GPT | 21,527 | `fe7a362b5e2eb63bcfa5e988e02efedbdc57d09500e9806af4bc882278824f2e` | identical |
| `gpt-S34E018-userdata.json` | `…/s1_rtc/S34E018/2025/11/26/07C36A/s1_rtc_07C36A_S34E018_2025_11_26_userdata.json` | GPT | 3,110 | `0f5859c096cc2349cf98abff1e7aa3a40bd56686b942b4a41d9055384d0fbc15` | identical |
| `gpt-S35E018-metadata.json` | `…/s1_rtc/S35E018/2025/11/26/07C36A/s1_rtc_07C36A_S35E018_2025_11_26_metadata.json` | GPT | 4,225 | `0442531b1788e73334321e25c59e64056c5e5654dea7f4d1e18afc12a2e3c702` | identical |
| `gpt-S35E018-metadata.xml` | `…/s1_rtc/S35E018/2025/11/26/07C36A/s1_rtc_07C36A_S35E018_2025_11_26_metadata.xml` | GPT | 21,360 | `cfac3caa6deedb22dd473168fb7e751c918f748fd03e30100e33be73b7be9ccd` | identical |
| `gpt-S35E018-userdata.json` | `…/s1_rtc/S35E018/2025/11/26/07C36A/s1_rtc_07C36A_S35E018_2025_11_26_userdata.json` | GPT | 3,110 | `0f5859c0…fc15` (identical to S34's) | identical |
| `gpt-cdse-grd.json` | `https://stac.dataspace.copernicus.eu/v1/collections/sentinel-1-grd/items?bbox=18.3,-34.39,18.84,-33.76&datetime=2025-11-11T00:00:00Z/2025-12-09T23:59:59Z&limit=100` | GPT | 132,093 | `74841de85ccfa398572b32681ca53591bb110b64237def3afc70f3994faca409` | identical |
| `gpt-pc-collection.json` | `https://planetarycomputer.microsoft.com/api/stac/v1/collections/sentinel-1-rtc` | GPT | 8,760 | `a1a44a77c43cdcc94c98cfce407f80bddc176e6f765a83ca4fd8afda943e0b9c` | not hashed by Claude |
| `cdse-odata-s1-exactcrop-names.json` | `https://catalogue.dataspace.copernicus.eu/odata/v1/Products?$filter=Collection%2FName%20eq%20'SENTINEL-1'%20and%20OData.CSC.Intersects(area%3Dgeography'SRID%3D4326%3BPOLYGON((18.2814%20-34.3903%2C18.8358%20-34.3903%2C18.8358%20-33.7644%2C18.2814%20-33.7644%2C18.2814%20-34.3903))')%20and%20ContentDate%2FStart%20gt%202025-11-11T00%3A00%3A00.000Z%20and%20ContentDate%2FStart%20lt%202025-12-10T00%3A00%3A00.000Z&$select=Name&$top=200&$orderby=ContentDate/Start asc` | Claude, between about 09:00 and 09:10 SAST (in the page, then copied into Git and checked) | 11,175 | `f822a629fe442e65b1849721eb2c151eca650171e0b943e3228af4c0b44394eb` | new request (rev 2) |
| `cdse-odata-s1-exactcrop-full.json` | the same filter as the row above, **all fields** (no `$select`), `&$top=200&$orderby=ContentDate/Start asc` | Claude (browser-pane save, 15 Dec, between about 09:00 and 09:10 SAST; the save dialog was completed by Chad, file from his Downloads) | 107,273 | `ec05eed550cbf9e91cb1af817cc88ea232c7c02e32655c034d029324a5baa1ac` | identical to rev 1's in-page digest (both rev 1 OData reads) |

The OData body was copied from the page into Git and checked: the file's sha256 equals the in-page digest, so it is byte-identical. It holds 56 product names, all prefixed `S1A`. The full-field body holds the same 56 names in the same order (checked in code).

## Requests read in rev 1 whose bodies are not retained (claims removed or qualified)
| Request | Rev 1 digest | What rev 2 does with its claims |
|---|---|---|
| CDSE OData, C7 query box, all fields, `$top=200` | 107,273 B, `ec05eed5…a1ac` (identical to the exact-crop response; now retained, see below) | — |
| `https://stac.dataspace.copernicus.eu/v1/collections` (paged) | not hashed | the list of Sentinel-1 collection ids is dropped (not needed) |
| `https://planetarycomputer.microsoft.com/api/stac/v1/search?collections=sentinel-1-rtc&bbox=18.3,-34.39,18.84,-33.76&datetime=2025-11-11T00:00:00Z/2025-12-09T23:59:59Z&limit=50` | 49,820 B, `370f3e43…e993` | R3's per-file size and UTM-zone details are dropped; R3 is rejected on the account requirement, which rests on the retained collection body |

## Claims → bodies (assessment rev 2)
| Claim | Body |
|---|---|
| 56 Sentinel-1 products over the exact crop, 11 Nov – 10 Dec 2025, all S1A; both 26 Nov source GRDs listed | `cdse-odata-s1-exactcrop-names.json` and `cdse-odata-s1-exactcrop-full.json` |
| 8 GRD frames on five dates; times, relative orbits, ascending; CDSE COG VV+VH sizes (2,098,856,427 B for the two 26 Nov frames) | `gpt-cdse-grd.json` |
| Planetary Computer RTC: CC-BY-4.0, Catalyst, PlanetDEM, account needed for SAS tokens | `gpt-pc-collection.json` |
| `s1_rtc` files, sizes, ETags, LastModified; 14-file set 414,752,512 B; AREA 152,798,691 B | `gpt-S3{4,5}E018-listing.xml` |
| tile valid-data polygons, times, orbit, `derived_from` GRDs | `gpt-S3{4,5}E018-metadata.json` |
| CARD4L processing record (γ⁰, noise removal, GLO-30 2021, EGM2008, Range-Doppler, 2×2 block average, mask codes, geolocation and radiometric fields, incidence range) | `gpt-S3{4,5}E018-metadata.xml` |
| both tiles from the same two source GRDs and service version 5.87.2 | `gpt-S3{4,5}E018-userdata.json` |
| coverage 100 % / 37.55 % / 62.45 %, clearance, target-grid populations, time offsets, byte sums | `c7r_geometry.py` → `c7r_geometry.out.txt` (parses the bodies above and `assets/signals/s2pair/SOURCE.json`) |

## Documents read in full (not stored in Git; texts extracted in the browser pane)
| Document | URL | Bytes | SHA-256 of the fetched file |
|---|---|---|---|
| Legal notice on the use of Copernicus Sentinel Data and Service Information (PDF, 2 pp.) | `https://sentinels.copernicus.eu/documents/247904/690755/Sentinel_Data_Legal_Notice` | 115,881 | `fa2955ff48a1d82e77fc7296d63681670ecdb9d2811a0505ae60d0683b62fa64` |
| Licence for the use of the Copernicus WorldDEM-30 (PDF, 3 pp.) | `https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf` | 113,786 | `9cd37d37ea654bbcaf0a2e059e6a3a5b5f76072824d8dd860ccf274ada8951bd` |
| Yuan et al. 2022, Remote Sensing 14(2):351 (HTML, CC BY) | `https://www.mdpi.com/2072-4292/14/2/351/htm` | — | — (read for method sentences; quoted under 15 words) |
| DE Africa Sentinel-1 specification; AWS registry entry | `https://docs.digitalearthafrica.org/en/latest/data_specs/Sentinel-1_specs.html`; `https://registry.opendata.aws/deafrica-sentinel-1/` | — | — |

**Disclosure:** the full-field OData body was saved through a browser download, which opened a save dialog on the Mac; Chad completed it later and the file landed in his Downloads. Its sha256 equals the in-page digest recorded in rev 1, so it is retained as `cdse-odata-s1-exactcrop-full.json` (rev 2.1). The `$select=Name` body stays as well.
