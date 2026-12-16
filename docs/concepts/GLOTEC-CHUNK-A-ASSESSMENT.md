# GloTEC ionosphere: Chunk A assessment (source access and numerical sample)

Rev 1, 16 Dec 2026 · Claude. **Assessment only.** Branch `glotec-assessment` from main `1476930533ab9d184ce5305bb32e53b0445a736d`. For GPT's review, then Chad's choice. Accepting this assessment authorises no later chunk, no build, collector, automation, account, provider contact or deployment. Times are SAST unless marked UTC; UTC times are server `Date` headers or file times.

## 0. Governing inputs and precedence
1. **Chad, 16 Dec (governs):** "Begin Chunk A only: a bounded source-access and numerical-sample assessment. No UI build or recurring collector yet. … Treat the December 1 access results as historical. Discover current public access using your actual tools. Don't assume my VPN is enabled or necessary. Distinguish Mac/browser access from access through the intended collection environment. … Hold for GPT review and my next choice." Then: Rev 1 "is the unchanged original … check the assessment against it. My current assessment-only instructions and GPT's December 16 review take precedence over its older access/VPN assumptions. No scope expansion."
2. **GPT's spec intake review, 16 Dec:** filed unchanged, `reviews/2026-12-16-glotec-spec-intake-review-gpt.md` (5,524 B, sha256 `d4796f16…af9f3f`, equal to GPT's original on the Mac).
3. **GloTEC handover Rev 1, 1 Dec (GPT):** filed unchanged as historical input, `reviews/2026-12-01-glotec-handover-rev1-gpt.md` (14,780 B, sha256 `f725e3b7…505038`, equal to GPT's original). Its "authorised next step" and VPN plan are superseded by items 1 and 2.

**Kept intact:** SIGNALS stays closed out; the existing §9 ionosphere feature (one GR13L ionogram, SANSA/GIRO permission) is a separate quantity under a separate permission and is not extended by this work; C1's private protection and public gates are unchanged; Unified Workspace stays paused. GloTEC is a new item, not an unfinished SIGNALS requirement (backlog entry R8 in `docs/RESEARCH-BACKLOG.md`, "later feasibility", since 5 Nov).

## 1. Existing conventions checked (no code changed)
- **§9 ionosphere (`assets/signals/ionosphere/`, `phase1/signals/iono/`):** one historical ionogram image, frequency against virtual height, with a provider permission record in `SOURCE.json`. GloTEC's TEC (an electron column, TECU) is a different quantity: it must not be drawn on, merged with or described through the ionogram, and the GR13L permission does not cover NOAA products.
- **Globe grid layers:** `soil.js` (Glen et al. v1.0.1, 4° cells) and `oceanheat.js` (Coral Reef Watch) set the pattern a GloTEC preview would follow: a pinned sha256 on the table or manifest; the whole asset validated before any value is used; "Modelled"/"Analysed" stated, never "Observed"; fixed classes with a distinct no-data state; cells drawn as the data's own cells; nothing drawn on any failure; off on load; nothing requested until switched on. Ocean Heat serves its files from the hub (R2 catalogue); soil ships a pinned table in the repo (route P1, no hub change).
- **Hub:** already fetches `services.swpc.noaa.gov/products/noaa-planetary-k-index.json` (Kp) on a schedule (`phase1/worker.js`, layer `swpc`).

## 2. Access by environment (16 Dec)
| Environment | Result | What it shows |
|---|---|---|
| Cloud workspace shell (curl), 05:58 | **Refused before reaching NOAA**: proxy `CONNECT` 403 for `services.swpc.noaa.gov` and `www.ncei.noaa.gov`; the proxy states the host is not allowed by this session's network settings | A session allowlist refusal, not a NOAA response. Not retried by other routes |
| Mac Linux shell (`device_bash`), 05:59 | **Refused the same way** (proxy 403 after CONNECT) | Same allowlist, not NOAA |
| Claude's web fetch tool | Returned a **stored copy** of the top listing (dates 2025-07-04, "retrieved_at: unknown") | Not a live fetch; not used as evidence of current state |
| **Browser pane (Mac network)**, 05:59–06:01 | **Works, anonymous**: top listing, both folders, `geojson_2d_urt.json`, HEAD on five files, a byte-range read (206) and one full GeoJSON, all 200 | Ordinary public access. No login, token or account. CORS `access-control-allow-origin: *` |
| **Chrome extension** (Chad's Chrome), 06:02 | **Works**: top listing; HEAD on the 15 Dec NetCDF returns the same length and etag | Same |
| **Chad's Terminal (curl, his command)**, 04:03:27 and 04:03:36 UTC | **Works**: both files 200, served via CloudFront (edge `TLV55-P1`) | The edge location is recorded, not interpreted. Whether a VPN was on was not established and was not assumed or requested |
| **Intended collection environment (Cloudflare Worker hub)** | **Not tested for GloTEC.** Indirect only: the hub's latest Kp run from the same host was `ok`, HTTP 200, 2,620 B (started 03:07:58 UTC, `/status`) | Same host reachable from the Worker for a small JSON; says nothing about GloTEC paths, 2.5 MB bodies or CPU. A real test needs Worker code, which is outside assessment authority (§8 A3) |
| NCEI archive | Product page readable in the pane; it carries a **cloud-migration notice** ("many access portals … currently unavailable"). The GloTEC portal renders in the pane and states "available data: 2025-02-24 to present", but its product search returned **no matching products** at 06:01 | Archive route not needed for this sample; not pursued further |

The 1 Dec failures in Rev 1 §4 (403 via web retrieval and Python) are historical. Today's comparable failures in the workspace and Mac shell are this session's egress allowlist, which says nothing about NOAA's own policy. No endpoint was rotated and no identity changed.

## 3. Sources and rights (read 16 Dec)
- **Product page** `https://www.spaceweather.gov/products/glotec` (read in the pane, all tabs): GloTEC is a data-assimilative model (Gauss-Markov Kalman filter) ingesting ground GNSS slant TEC and COSMIC-2 radio-occultation slant TEC, with IRI-2016 driven by real-time F10.7 as background and propagator. Default horizontal grid 2.5° latitude × 5° longitude. "Where there are no observations, the TEC tends to relax to IRI-2016 climatology." NetCDF: latitude, longitude, time; TEC and `quality_flag`. **quality_flag:** "calculated by taking the mean number of F-region observations in each vertical profile and rounding up to the next integer except when larger than five", then rounded down to five. Ground GNSS providers listed: IGS, UNAVCO, CDDIS, NRCan, Geoscience Australia, IBGE, RAMSAC; space-based: UCAR COSMIC-2.
- The product page's own plot legend says deeper orange "indicates possible GNSS outages" and deeper purple "a possible reduction in available HF". **Not to be carried into Mother Earth** (Rev 1 §2, §8; GPT review item 5): no outage, warning or danger framing.
- **Reuse:** `https://www.weather.gov/disclaimer` (read in the pane, linked from the product page footer): NWS web information is public domain unless specifically noted otherwise, usable for any lawful purpose provided one does not claim it as one's own, imply NOAA/NWS endorsement or affiliation, or modify it and present it as official. Third-party content is under its providers' licences. The abuse guidelines ask users to match requests to the refresh cycle, request only what they need, and back off on errors (retries at most once a minute); blocked users contact `sdm@noaa.gov` (not contacted).
- **File-level terms:** the NetCDF carries one global attribute (`model = GloTEC`) and no licence, version, creation-time or citation attribute; the GeoJSON carries none either. So no product-specific exception was found; the general NWS terms apply as read. Not "CC0".
- **Commercial standing for REGISTER:** public domain US Government work under the NWS terms above; Mother Earth is non-commercial anyway. Attribution to be "NOAA Space Weather Prediction Center (SWPC), GloTEC", with Mother Earth's processing stated and no endorsement implied.
- **Archive:** NCEI is the national archive for GloTEC from Feb 2025 (NCEI product page).

## 4. What is published (inventory, 16 Dec 03:59–04:01 UTC, read in the pane)
| Path | Contents | Sizes |
|---|---|---|
| `/products/glotec/netcdf_2d_urt/` | **584 daily files** `GloTEC_TEC_YYYY_MM_DD.nc`, first `2025_05_12`, last `2026_12_16` (in progress) | Complete days **15,010,516 B** each (14 and 15 Dec identical in length); today's 2,314,516 B at 03:50 UTC and growing. Complete day posted about 00:10–00:11 UTC next day |
| `/products/glotec/geojson_2d_urt/` | **4,466 files** `glotec_icao_YYYYMMDDTHHMM00Z.geojson`, 10-minute steps, rolling about 30 days (first 2026-11-15T03:25Z) | about 2,504,7xx B each (2,504,794 and 2,504,761 measured) |
| `/products/glotec/geojson_2d_urt.json` | Index: an array of `{time_tag, url}`, 4,466 entries | 522,522 B uncompressed (served gzip) |

- **Latency (measured on two files):** the 12:05Z GeoJSON was last-modified 12:23:48 UTC, the 12:15Z one 12:34:07 UTC, so a frame appears about 18–19 minutes after its time tag. The latest at 03:59 UTC was 03:35Z.
- Server headers: `cache-control: max-age=60`, `accept-ranges: bytes`, CloudFront in front of Apache, etags present. **No publisher checksum** is published; all hashes below are computed locally.
- NetCDF files are written in place during the day (the same name holds different bytes until about 00:10 next day), so only complete days have a stable identity.

## 5. The sample (acquired 16 Dec, Chad's Terminal command)
Private on the Mac, `~/Documents/Mother Earth/_source-data/glotec-chunk-a/` (with `SHA256SUMS`, `RETRIEVED-UTC.txt` 2026-12-16T04:03:38Z, and both response headers). Not committed.

| File | URL | Bytes | sha256 (local) | Last-Modified (UTC) | etag |
|---|---|---|---|---|---|
| `GloTEC_TEC_2026_12_15.nc` | `https://services.swpc.noaa.gov/products/glotec/netcdf_2d_urt/GloTEC_TEC_2026_12_15.nc` | 15,010,516 | `5e7dc60ea63a2b8955e27634ad773e25a42776b9e10b908a52713faf8cb4434d` | 2026-12-16 00:10:57 | `"e50ad4-662b51bf11248"` |
| `glotec_icao_20261215T120500Z.geojson` | `https://services.swpc.noaa.gov/products/glotec/geojson_2d_urt/glotec_icao_20261215T120500Z.geojson` | 2,504,794 | `2f66bdeea43a178df5e19d7582f5aa65ff03db032d80c3d5bfb5e29089b60527` | 2026-12-15 12:23:48 | `"26385a-662ab3af52b37"` |

The GeoJSON hash equals the hash computed in the browser pane at 06:00 from a separate retrieval. No redirects. Total transferred: **17,515,310 B**. No adjacent timestamp was needed: the daily NetCDF holds all 144 steps, so temporal structure is established from the one file.

## 6. Decoded (script `docs/research/glotec/glotec_chunk_a_check.py`, sha256 `dfb36ded…5b76`; run on the Mac against the private sample, output `_review/2026-12-16-glotec-chunk-a/check-output.json`; the script refuses inputs whose hashes differ)
### 6.1 Structure
- **NetCDF-4 (HDF5)**, uncompressed, no groups, one global attribute `model = GloTEC`. Dimensions `time` 144 (unlimited), `latitude` 72, `longitude` 72.
- Variables, all `(time, latitude, longitude)`, float32 unless noted, with their **verbatim** `units` attributes:
  - `TEC`: "Total Electron Content (10^16*m^-2)", i.e. TECU.
  - `anomaly`: "TEC difference from 30-day median".
  - `quality_flag` (int32): "Data coverage quality flag. 0=none; 1=poor; 2=fair; 3=good; 4=very good; 5=excellent".
  - `NmF2`: "Peak electron densiy in m^-2" (sic; the GeoJSON metadata says `el/m^3`, the physically expected unit).
  - `hmF2`: "Height of peak electron densiy in km".
- **No `_FillValue`, `missing_value`, `scale_factor`, `add_offset`, `valid_range`, `long_name` or `standard_name`** on any variable. Values are stored unscaled.
- **"Vertical" TEC:** neither file says "vertical". The product page describes TEC maps from a 3-D electron-density model, and the variable is a single column value per grid cell, which is what vertical TEC is, but the files do not state the integration limits (the model's vertical grid reaches 8,500 km by the product page). Label proposal in §8 B4; the exact definition stays an open question (§7 Q1).
- **GeoJSON:** `FeatureCollection` with `time_tag`, `product` "GloTEC Total Electron Content", `cadence` 10, and `metadata.variables` units/ranges for `tec` (TECU, 0–300), `hmF2` (km, 200–600), `NmF2` (el/m^3, 0–1e15); 5,184 `Point` features with properties `tec`, `anomaly`, `quality_flag`, `NmF2`, `hmF2`.

### 6.2 Grid and time
- Latitude ascending −88.75 … 88.75 in 2.5° steps; longitude −177.5 … 177.5 in 5° steps (−180/180 convention). **Values sit at cell centres** of a 2.5° × 5° partition of the globe: no seam duplicate column, no pole row; the polar cells are the bands 87.5–90°. (That the values represent the cell rather than a node is inferred from the half-step offsets; NOAA does not say.)
- Time: int32 seconds since 1970-01-01 UTC; **144 steps from 00:05 to 23:55 UTC, every 600 s, no gaps** on 15 Dec. Whether `00:05` labels the centre, start or end of a 10-minute assimilation window is not stated (§7 Q2).
- **Cross-check:** GeoJSON `time_tag` 12:05Z equals NetCDF time index 72; all 5,184 points matched a NetCDF cell by coordinates; worst relative difference for TEC, anomaly, NmF2 and hmF2 is 5.9 × 10⁻⁸ (float32 rounding), `quality_flag` identical. The two published representations carry the same numbers.

### 6.3 Values and missingness (whole day, 746,496 values per variable)
| Variable | NaN | Masked | Min | Max | Notes |
|---|---|---|---|---|---|
| TEC | 0 | 0 | 0.567 | 61.744 | no zeros, no negatives; every frame's maximum 47.5–61.7 |
| anomaly | 0 | 0 | −17.744 | 14.894 | 543,690 negative |
| quality_flag | 0 | 0 | 0 | 5 | integers only |
| NmF2 | **5** | 0 | 6.16 × 10⁹ | 1.95 × 10¹² | NaN at 61.25°N, 7.5°E and 12.5°E, 04:15–04:35 UTC |
| hmF2 | **5** | 0 | 235.9 | 473.8 | the same five cells |

- TEC has **no missing values**: the model fills every cell. Missing TEC therefore cannot arise from the source as seen; a preview's "missing" state would come only from Mother Earth's own load or validation failures. NmF2/hmF2 have unexplained NaNs (not proposed for display).
- **quality_flag over the day:** 0: 533,381; 1: 33,878; 2: 27,418; 3: 21,627; 4: 19,161; 5: 111,031. Per frame, **68.3–81.5 % of cells (median 71.3 %) are 0**, i.e. no F-region observations ingested in that column for that step: those TEC values are background-model estimates.
- At 12:05Z (for orientation only): the 5° × 2.5° cell containing Cape Town (centre −33.75, 17.5) has TEC 28.678, flag 0, anomaly −3.105; its flag over the day is 0 in 116 of 144 steps.

### 6.4 Support semantics (what quality_flag is and is not)
- **Is:** NOAA's ceiling-rounded mean number of F-region observations per vertical profile, capped at 5 (product page). 0 means the profile ingested none in that step.
- **Is not:** a percentage, an uncertainty interval, a calibrated accuracy grade, or a count of nearby instruments. The NetCDF's own labels ("none … excellent") are NOAA's words for the integers; they are not a confidence calibration. Proposal: show the integer and NOAA's definition, quote NOAA's label only as NOAA's, and invent no good/bad wording (§8 B5).
- Flag 0 is a **confirmed** source value ("no observations ingested"), which differs from **unknown support** (Mother Earth failed to load or validate the flag); the two must stay distinct.

### 6.5 Anomaly
The file defines `anomaly` only as "TEC difference from 30-day median". Established: it is a **difference** (not a ratio or percentage); its values are consistent with TECU. Not established: the median's window (which 30 days, inclusive of today or not), whether it is per time-of-day or per cell, and how gaps are handled. Per Rev 1 §8 and GPT item 4, **no anomaly view is proposed now** (§7 Q3).

### 6.6 Measured costs
- Decode on the Mac's Claude Science VM: open, read all five variables and check, **0.066 s** for the whole 15 MB day (script run); parsing the 2.5 MB GeoJSON in the browser pane took about 12 ms after a 1.99 s download (one sample each).
- **Compact frame** (TEC as uint16 at 0.01 TECU + `quality_flag` as uint8, both on the 72 × 72 grid): raw 15,552 B; **zlib-9 9,659 B** for the 12:05 frame; six consecutive frames 56,514 B; the whole day 1,319,450 B. Maximum quantisation error 0.005 TECU. (An earlier exploratory cell gave 1,319,456 B for the day: rounding float32 versus float64 before ×100 changes a handful of values; the script's figure is the recorded one.)
- Source cost per frame if taken from GeoJSON: about 2.5 MB; from NetCDF: one 15 MB file per day (fixed length).

## 7. Unresolved questions
- **Q1** Exact definition of the TEC column: integration limits (ground to GNSS altitude ~20,200 km, or to the model top 8,500 km?) and whether NOAA calls it vertical TEC in any formal document. The label "vertical" needs this or a qualified wording.
- **Q2** Time-tag meaning (window centre, start or end) and the assimilation window length.
- **Q3** Anomaly: the 30-day median's exact construction (deferred; not needed for Chunk B as proposed).
- **Q4** `NmF2` unit mismatch (`m^-2` in NetCDF, `el/m^3` in GeoJSON) and the five NaNs: not needed for a TEC-only preview; carried.
- **Q5** Product version and creation time: none in the files or on the product page; only HTTP Last-Modified and etag identify a file. A revision of a published frame could not be detected except by hash.
- **Q6** Whether daily NetCDF files are ever rewritten after the next-day posting (one observation only).
- **Q7** Production access from the Cloudflare Worker for GloTEC (paths, 2.5 MB bodies, parse CPU): untested (§8 A3).
- **Q8** Rev 1 §2's reference to IRI-2016 versus "climatology driven by F10.7" wording, and whether the GNSS provider list changes over time (only the product page's current text is recorded).

## 8. Bounded proposals (each needs Chad's separate go; none is authorised by acceptance of this assessment)
**A. Access follow-ups**
- **A1** No VPN step is needed for the public route as observed; none is proposed.
- **A2** The session allowlist blocks NOAA hosts from the workspace and Mac shell. Allowing `services.swpc.noaa.gov` there is Chad's setting, not required for Chunk B (sources would come from the Mac sample).
- **A3 Worker route test (separate, infrastructure):** a disposable, unbound Worker (no D1/R2, no cron, manual trigger only) that fetches the index and one GeoJSON once and reports status, bytes, wall time and CPU, then is deleted; or a guarded one-shot path in a hub candidate under the normal hub deploy rule. Either is its own proposal for GPT and needs Chad's Approve line. Until then no automatic-collection claim is made.

**B. Chunk B: one dated branch preview (proposal only)**
- **B1 Frame:** NOAA SWPC GloTEC, **15 Dec 2026 12:05 UTC** (NetCDF index 72 of the pinned 15 Dec file), TEC plus `quality_flag` from the same frame and grid. No replay, no anomaly, no Kp, no latest-layer collection.
- **B2 Delivery:** dated static asset in the repo (soil's P1 pattern, no hub change): one compact binary of about 9.7 KB compressed (measured 9,659 B), with a small JSON manifest pinning its sha256, the source file's sha256 and etag, grid, frame time and retrieval time; the page pins the manifest hash. Built by a reviewed script from the private sample, which stays private (or, since NWS material is public domain, could be committed; Chad's choice, B8).
- **B3 Placement:** an off-on-load globe layer on the Earth globe labelled as a dated model frame, with the explanation in SIGNALS §9 beside, not merged with, the ionogram; or SIGNALS-only. Chad's choice. Either way the GR13L ionogram, its permission and its texts are untouched.
- **B4 Wording:** "Modelled — informed by observations" (Rev 1 §2); "Estimated total electron content (TEC), column above each 2.5° × 5° cell, TECU (1 TECU = 10¹⁶ electrons per m²)"; "vertical" used only if Q1 is settled, otherwise "column TEC as published by NOAA". Never "Observed", never live, the frame time on every surface.
- **B5 Support:** a separate "Observation support" view showing NOAA's integer 0–5 with NOAA's definition; the TEC readout always shows the cell's support value; flag 0 explained as "no observations ingested in this column at this time; the value relies on the background model (IRI-2016)", never "no instruments nearby"; unknown support (load or validation failure) drawn differently from 0.
- **B6 Scale:** one fixed sequential, non-alarm palette for TEC, 0–70 TECU in fixed classes (15 Dec day range 0.57–61.74), with an explicit above-scale class; final bounds after GPT's view of the sample. No missing-TEC class is expected from the source; a load or validation failure draws nothing and says so.
- **B7 Readout:** cell bounds and centre, TEC to 0.1 TECU (stored to 0.01), support integer, frame time (UTC and SAST), retrieval time, source file and link, and "Mother Earth applied no interpolation; values shown per source cell".
- **B8 Decisions for Chad:** placement (B3); whether the source sample may be committed (public domain) or stays private; palette bounds after review.
- **B9 Tests (focused, per WORKING-RULES §5):** the reference values of several named cells reproduced from the NetCDF through the asset into the readout; reversed-latitude, shifted-seam, swapped-flag-frame and mismatched-time deliberate breaks that fail; zero support distinct from unknown; layer off on load and no request until switched on; sibling layers and quake picking unaffected; desktop browser only, other platforms carried as untested.

**C. Later chunks (named only):** C replay (a bounded day from one pinned NetCDF; the whole day is about 1.32 MB compressed, so a shorter window is likely); D latest layer (only after A3 and a scheduled-collection proposal); anomaly separately gated after Q3.

## 9. Checked against Rev 1 (1 Dec)
| Rev 1 item | Status here |
|---|---|
| §1 reuse existing globe, controls, register, freshness | §1 conventions read; B2, B7 follow them |
| §2 classification, vertical check, grid, scope limits | §6.1, Q1, B4; scope limits kept (no temperature, radiation, aurora, outage or cause claims) |
| §3 sources and rights, attribution, not CC0 | §3 |
| §4 access, VPN plan, production-route separation | §2; VPN plan superseded by Chad's 16 Dec instruction; production route untested (A3) |
| §5 inventory, sample, identities, decode checks | §4–§6 (no publisher checksum exists; local hashes labelled) |
| §6 display and readout | proposed in B4–B7, not built |
| §7 observation support | §6.4, B5 |
| §8 anomaly | §6.5, deferred |
| §9 time, replay, Kp, daylight | §6.2; replay, Kp and day/night not proposed for B |
| §10 collection, hosting, costs | §6.6, A3, B2; nothing deployed |
| §11 validation | B9 (for Chunk B) |
| §12 Chunk A deliverable | this document |

## 10. What was not done
No UI, asset build, collector, schedule, reminder, account, provider contact, hub or Cloudflare change, merge or deployment. No broad test runs. The NCEI portal was not explored beyond its first page. Quicklook images (Rev 1 §3) were not fetched or compared. Only one day of NetCDF and one GeoJSON frame were examined; cadence, latency and file sizes beyond those are single-day observations.
