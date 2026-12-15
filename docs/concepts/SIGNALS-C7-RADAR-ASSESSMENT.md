# SIGNALS C7 radar (Sentinel-1): bounded docs-only assessment

**Rev 1, 15 Dec 2026** · Claude · **docs only.** Branch `signals-c7radar-assessment` from main `3b0b531d`. For GPT's review, then Chad's decision (build or defer).

- **Governing record:** Chad's bounded-finish scope decision, `reviews/2026-12-15-signals-bounded-finish-scope-decision.md` on branch `signals-scope-decision` (commit `ea57ee16`, pointer fix `4a5e23f5`; **not merged into main**; GPT checked `ea57ee16` and agreed). Plan rev 2.06 §9: "bounded docs-only assessment → GPT review → Chad's decision (build or defer; deferral acceptable on timing, processing, size or educational value)". Also: master spec §1 (radar "can be deferred without blocking the first comparison"; "Explain what is reflected, emitted or actively transmitted"), plan §C7, and the Sentinel-2 assessment `docs/concepts/SIGNALS-C7-SENTINEL2-PAIRING-ASSESSMENT.md` rev 2.5 (crop, times, routes).
- **Nothing was downloaded:** no imagery, mask, angle, GRD, DEM or range read. Only catalogue/STAC responses, S3 listings and six small metadata files (≤ 21,527 B each) were read in the browser pane, hashed in the page and not saved (`reviews/evidence/2026-12-15-signals-c7radar-assessment/RESPONSES.md`). No account was created or changed, no provider contacted, nothing built, merged or deployed. Unified Workspace stays paused; C1 stays protected; the C6 pins stay in force.

## 0. Bottom line
- **Recommendation: build, bounded** (one acquisition, two greyscale views), via **Digital Earth Africa's terrain-corrected Sentinel-1 product (`s1_rtc`)**, which is anonymous, already terrain-corrected with the Copernicus DEM, documented to the CEOS CARD4L standard, and covers the whole §1 crop for the nearest pass.
- **The honest catch is time:** no radar pass coincides with the optical morning. The nearest is **Sentinel-1A on the evening of 26 Nov 2025, about 17:34 UTC (19:34 SAST), 32 h 58 min after Landsat 9.** Land cover barely changes in 33 h; the sea, wind and any moving objects do. The page must say so plainly.
- **What it adds:** §1 currently shows light that is **reflected** (Landsat and Sentinel-2) and **emitted** (Landsat thermal). Radar is the only **actively transmitted** example, which is the master spec's stated §1 goal. It also shows things optical images cannot: a view independent of sunlight and cloud, bright built-up areas, dark calm water, and the geometry of mountains seen sideways.
- **Defer instead if** Chad prefers not to show a different day, or if the science checks (§8) fail (shadow-mask share, registration, seam or size), or if a view can't meet its cap. Deferral is a valid finish (scope decision).

## 1. What exists (catalogue facts, 11 Nov – 9 Dec 2025, the §1 crop)
- **Copernicus catalogue (CDSE OData, exact crop; RESPONSES #3b):** 56 Sentinel-1 products, **all Sentinel-1A**. No Sentinel-1C or 1D product intersects the crop in this window (a catalogue fact for this crop and window, not a statement about the missions).
- **Interferometric Wide (IW) GRD passes over the crop:** all **ascending, evening** (≈ 17:26 or 17:34 UTC), relative orbits **29** and **131**, VV+VH:

| Date (2025) | Time (UTC) | Rel. orbit | From Landsat 9 (25 Nov 08:35:58) |
|---|---|---|---|
| 14 Nov | 17:33:59–17:34:53 | 29 | −10.6 days |
| 21 Nov | 17:26:12–17:26:37 | 131 | −3 d 15 h |
| **26 Nov** | **17:33:58–17:34:52** | **29** | **+32 h 58 min** |
| 3 Dec | 17:26:11–17:26:36 | 131 | +8.4 days |
| 8 Dec | 17:33:57–17:34:51 | 29 | +13.4 days |

- Times are datatake frame spans from the catalogue. The crop lies across the boundary of the two 26 Nov frames (17:34:27.32), so crop pixels were imaged within roughly ±25 s of 17:34:27; exact per-pixel times are not established and not claimed. Offsets: `c7r_geometry.out.txt`.
- **Proposed date: 26 Nov 2025** (nearest; one day after; the same relative orbit as 14 Nov and 8 Dec, so viewing geometry is the standard one for this place).

## 2. Routes compared
| Route | Account | Processing done for us | Bytes for the crop | Provenance | Verdict |
|---|---|---|---|---|---|
| **R1 Digital Earth Africa `s1_rtc`** (AWS Open Data, bucket `deafrica-sentinel-1`, af-south-1, Cape Town) | **none** (registry: no AWS account required; anonymous listing worked) | gamma0 (γ⁰) radiometric terrain correction with Copernicus DEM GLO-30 (2021), thermal noise removal, Range-Doppler terrain correction, 2×2 block average; EPSG:4326 at 0.0002°; MASK (valid / shadow); local incidence ANGLE; CARD4L NRB metadata | **406,385,426 B** whole files (exact, listing): VV, VH, MASK and three metadata files for each of the two 1° tiles. Area-proportional windowed estimate ≈ 72 MB (an estimate, not a bound) | source GRD ids named (`…07C36A_0489`, `…07C36A_99A1`); Sentinel Hub batch 5.87.2; S3 ETag per file (MD5 if single-part, to be checked on receipt); no ESA checksum of the derived product | **recommended** |
| R2 CDSE GRD (COG or SAFE) + our own processing | Chad's existing CDSE account (download sign-in) | none: calibration, noise removal, DEM acquisition, terrain correction, speckle handling all ours | VV+VH COGs of both frames **2,098,856,427 B** whole files, plus annotations and DEM tiles (not sized) | ESA files with ESA product ids; our processing chain would need building and review | not recommended: a new SAR processing chain (no SNAP or equivalent in the repo) and a large review load for one view |
| R3 Planetary Computer `sentinel-1-rtc` | **a new Planetary Computer account** (collection text: an account is required for SAS tokens) | γ⁰ RTC by Catalyst with **PlanetDEM**; EPSG:32733, 10 m float32 | VV alone 1,858,114,455 B per frame (whole); windowed reads possible | CC-BY-4.0 (Microsoft licensor); file checksums in STAC | not recommended: account change (not authorised), third-party DEM, wrong UTM zone |
| R4 CDSE openEO `sar_backscatter` on demand | Chad's CDSE account, signing in a processing client | on demand, crop only | small output | not a persisted, citable product; backend version may change between runs | fallback only if R1 fails |
| R5 CDSE Sentinel-1 monthly mosaics | — | composite | — | not a single date | rejected (not one acquisition) |

**Why R1:** it removes the hardest part (terrain correction, with its DEM and masks) and replaces it with a documented, published continental product (Yuan et al. 2022, *Remote Sensing* 14(2):351, doi:10.3390/rs14020351), derived from the same ESA GRDs the Copernicus catalogue lists, with no account and a known, modest size.

## 3. Geometry and coverage (computed, `c7r_geometry.py`)
- **Crop:** §1's rectangle in EPSG:32734, x 250035…299595, y 6192415…6260695 (3,383.957 km²); lon 18.2814…18.8358, lat −34.3903…−33.7644.
- **Coverage by the 26 Nov `s1_rtc` tiles:** **100.0 %** of the crop lies inside the tiles' valid-data polygons: 37.55 % in S34E018 (valid polygon clipped by the swath's east edge) and 62.45 % in S35E018 (whole tile). The swath edge clears the crop's north-east corner by **≈ 9.9 km**. Catalogue polygons are not proof of valid pixels: the MASK decides (§8).
- **Tile windows needed** (0.0002° grid, 5000 × 5000 per tile): S34E018 columns 1407–4179, rows 3821–5000 (13.07 % of the tile); S35E018 the same columns, rows 0–1952 (21.64 %).
- **Seam:** the crop crosses the tiles' shared edge at −34.0°. Both tiles come from one datatake and one processing run (the same two source GRDs in both `userdata.json`), so no step is expected; it is checked anyway (§8).
- **Projection for display:** resampled onto §1's Landsat crop grid in EPSG:32634 at 60 m (826 × 1138 cells, as Sentinel-2's views), averaging in **linear power** before conversion to dB. Exact resampling rules are a decision (D6).

## 4. Proposed acquisition (only on Chad's separate go; nothing authorised here)
| Tile | File | Bytes | Listed ETag | LastModified (UTC) |
|---|---|---|---|---|
| S34E018 | `s1_rtc_07C36A_S34E018_2025_11_26_VV.tif` | 91,008,809 | `ae3a1293de6527b1d3229ce35a8e730a` | 2025-11-26 20:26:53 |
| S34E018 | `…_VH.tif` | 94,367,407 | `5414b7551cd1f94e05267b36b8ba0c4f` | 20:27:04 |
| S34E018 | `…_MASK.tif` | 130,640 | `5eb6ccc5d4bd6903c17df830d29d7833` | 20:27:05 |
| S34E018 | `…_metadata.json` / `.xml` / `_userdata.json` | 4,416 / 21,527 / 3,110 | (sha256 in RESPONSES #8–10) | 20:45:13 / 20:45:14 / 20:26:54 |
| S35E018 | `s1_rtc_07C36A_S35E018_2025_11_26_VV.tif` | 106,569,427 | `41e7bc0ff0b1f87136093c4aa88e6c66` | 20:28:38 |
| S35E018 | `…_VH.tif` | 114,120,916 | `e1f3947736c17c993dd4eee14747b4e3` | 20:29:02 |
| S35E018 | `…_MASK.tif` | 130,479 | `e02d054b6051b89edace7f0af6164f61` | 20:28:40 |
| S35E018 | `…_metadata.json` / `.xml` / `_userdata.json` | 4,225 / 21,360 / 3,110 | (RESPONSES #11–13) | 20:45:24 / 20:45:25 / 20:29:03 |
| **Set R total** | 12 files | **406,385,426 B** | | |
| optional | `…_ANGLE.tif` ×2 (local incidence; science checks only, never served) | 6,248,370 + 2,118,716 = 8,367,086 B | `cbfc6d97…76e3`, `f3d38007…6271` | — |

- **Route:** anonymous HTTPS GET from `https://deafrica-sentinel-1.s3.af-south-1.amazonaws.com/<key>`. The cloud workspace and the Mac shell can't reach the host, so, as for C6 and C7, **one reviewed Terminal command Chad runs himself**, saving straight into `~/Documents/Mother Earth/_source-data/signals-sentinel1-c7r/` (private, never in Git), sequential, with write-ahead and outcome checkpoints, size check, MD5 = ETag check where the ETag is a plain MD5, and a hold on any mismatch.
- **Whole files, not windows:** exact sizes are known and integrity can be checked per file; windowed reads would need GDAL on the Mac and give no checkable whole object. ≈ 388 MiB is acceptable on his connection, but **he is travelling (Durban)**: the go can wait until he's on a good connection, and Mother Earth is not blocked meanwhile.

## 5. Processing (proposed; frozen at preview)
1. Read VV, VH (float32 linear γ⁰, NaN nodata) and MASK (0 nodata, 1 valid, 2 "invalid (in/near radar shadow)") for the two tile windows.
2. Exclude MASK ≠ 1 and NaN. **Layover is not flagged separately** in this product (DE Africa spec); steep slopes facing the satellite are disclosed as geometrically compressed and brightened (§7), and characterised in the science checks with ANGLE if Chad includes it (D3).
3. Reproject cell centres to EPSG:32634 and aggregate onto the 60 m Landsat crop grid by **area-weighted mean of linear γ⁰** over valid source cells; a 60 m cell is shown only if ≥ 50 % of its area has valid source data (threshold is D6).
4. Convert to dB: 10·log₁₀(γ⁰) (the product's stated conversion). Fixed display ranges set once from the science checks, not per view (proposed starting points: VV −25…+5 dB, VH −32…−2 dB; D5).
5. Greyscale (dark = weak echo, bright = strong echo), no false colour. Excluded cells in the reasons underlay style used by Sentinel-2.
6. Readout at the existing Landsat places: the 60 m cell's γ⁰ in dB for VV and VH, with "radar echo strength, not brightness of light".
- Speckle: the product's 2×2 block average plus the 60 m aggregation (about 3 × 3 source cells of ≈ 18.4 m × 22.2 m per display cell) reduce speckle; no further filter is proposed.

## 6. Page experience (proposed)
- **Where:** a third lazy panel in §1, "Compare with Sentinel-1A radar", after the Sentinel-2C panel, enabled by the existing read-only `sg:landsat` bridge event exactly as the Sentinel-2C loader is. **No change to `signals-landsat.js` (24,996 / 30,000 B) or `signals-s2pair.js` (14,986 / 15,000 B).**
- **Views:** VV and VH, same extent and scale as Sentinel-2C; per-view exclusion reasons; places readout; a short "how radar sees" note:
  - the satellite **transmits** C-band microwaves at **5.405 GHz (wavelength ≈ 5.55 cm)** and records the echo;
  - it works day or night and through cloud (this pass was in the evening);
  - smooth water reflects the beam away (dark); rough surfaces, vegetation and especially buildings send more back (bright); the sea's appearance depends on wind, which on 26 Nov evening need not match the 25 Nov morning;
  - mountains are seen from the side: slopes facing the satellite look compressed and bright, slopes facing away can be in shadow (excluded where flagged).
- **Time wording (explicit):** "Sentinel-1A passed about 33 hours after Landsat 9, on the evening of 26 November 2025 (≈ 17:34 UTC, 19:34 SAST). Land changes little in a day; the sea and anything moving can differ."
- **Not shown:** no colour composite, no change detection, no wind or ship claims, no thermal or optical comparison numbers, no audio.

## 7. Honest limits to carry
- Different day and time (≈ 33 h); not simultaneous with Landsat or Sentinel-2.
- Derived product: Digital Earth Africa / Sentinel Hub processing of ESA GRDs; no ESA checksum for the derived files; our checks are size, ETag/MD5 and metadata.
- Layover not separately masked; shadow only.
- Geolocation: the CARD4L record lists EasternBias −4.4 (StDev 0.5) and NorthernBias −0.2 (StDev 0.5), rRMSE 4.4 and 0.2, with no unit in those fields (presumably metres; reference IEEE doc. 9554039); our own cross-modal registration check is diagnostic only.
- Radiometric accuracy as recorded in the product's CARD4L file (Absolute = 1, Relative = 0.1, no unit in the fields, presumably dB, by reference to ESA's product definition); not independently verified.
- Gamma0 is a normalised echo strength, unitless (shown in dB), and depends on look angle (incidence 29.7–45.5° across the swath).
- Speckle remains visible at 60 m.

## 8. Science checks before any preview (after acquisition, for GPT and Chad)
1. Files: sizes and ETag/MD5 match the listing; GeoTIFF headers: EPSG:4326, 0.0002°, 5000 × 5000, float32 / uint8 as recorded.
2. Valid share: MASK = 1 share of the crop (overall and per tile); NaN share; **defer trigger if more than 5 % of crop cells are excluded** (D9, proposed).
3. Seam at −34.0°: row-wise median VV/VH dB across the seam on land and sea; report any step.
4. Registration: coastline and dam edges in VV against Landsat's NIR water/land boundary on the 30 m grid; report offset, or "inconclusive"; **defer trigger if a consistent offset exceeds 60 m (one display cell)**.
5. Value ranges: percentiles of VV and VH dB over valid land and sea, to fix D5's ranges once.
6. Built sizes against the caps (§9); **defer trigger if a view cannot meet its cap** at a reasonable quality.

## 9. Proposed page budgets (provisional, to be measured)
Modelled on C7 Sentinel-2 (natural 237,624 B, NIR 210,050 B, SWIR 223,260 B at WebP q89; reasons PNGs 3.4–7.3 kB; module 14,986 B). Radar greyscale with speckle compresses less predictably, so these are targets for Chad's decision, not promises:

| Item | Proposed cap |
|---|---|
| Radar module (`signals-s1pair.js`, new, lazy) | ≤ 15,000 B |
| Pinned JSON (places readout, scales, credit) | ≤ 8,000 B |
| Each view picture (VV, VH) | ≤ 240,000 B |
| Each reasons underlay | ≤ 8,000 B |
| First use (module + JSON + VV + VV reasons) | ≤ 275,000 B in 4 requests |
| Second view (VH + its reasons) | ≤ 248,000 B |
| Same-page reopen | ≤ 260,000 B in ≤ 3 requests |
| `signals.html` growth | ≤ 2,500 B |
| `sources.html` growth | ≤ 2,500 B |
| `SOURCE.json` | ≤ 6,500 B |

The §1 host, its first open (≤ 300,000 B) and the Sentinel-2C panel stay unchanged; the manifest extends from the in-force C6 pins.

## 10. Rights and credit (to be read in full before final wording; summaries so far)
- **Copernicus Sentinel data:** free, full and open (as recorded for C7, `docs/concepts/SIGNALS-C7-SENTINEL2-PAIRING-ASSESSMENT.md` §4.2). Proposed credit: "Contains modified Copernicus Sentinel data 2025 (Sentinel-1A C-SAR IW GRD, ESA), processed by Digital Earth Africa (Sentinel-1 RTC, `s1_rtc`). Pictures and readouts by Mother Earth."
- **Digital Earth Africa:** the AWS registry's citation template (dataset accessed on a date from `https://registry.opendata.aws/deafrica-sentinel-1`) and Yuan et al. 2022 (doi:10.3390/rs14020351).
- **Copernicus DEM GLO-30 (used in the terrain correction):** Article 6(b) notice when data have been adapted or modified ("produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved") and the Article 6(c) liability sentence for redistributors. Whether pictures from a product *produced using* the DEM trigger 6(b) is open (D10); the cautious choice is to include both in Sources.
- **Read before final wording (not yet done in full):** the Copernicus DEM licence PDF, the Sentinel data legal notice, the DE Africa terms page and the Yuan et al. paper's methods. Summarising fetches were discovery only.
- Mother Earth stays non-commercial; no endorsement implied (DEM licence Article 6(d)).

## 11. Decisions for Chad (after GPT)
| ID | Decision | Recommended |
|---|---|---|
| D0 | Build or defer | **Build, bounded** (this assessment); defer is valid |
| D1 | Date | 26 Nov 2025, S1A, relative orbit 29, ≈ 17:34 UTC |
| D2 | Route | R1 DE Africa `s1_rtc`, anonymous |
| D3 | Files | Set R (406,385,426 B); add ANGLE (+8,367,086 B) for the science checks only: **yes** (characterises steep-slope distortion; never served) |
| D4 | Views | VV and VH, greyscale, separately; no composite |
| D5 | Display ranges | fixed, set once from the §8 checks (starting points VV −25…+5 dB, VH −32…−2 dB) |
| D6 | Resampling | area-weighted linear mean onto the 60 m Landsat grid; show a cell if ≥ 50 % valid |
| D7 | Time wording | as §6 |
| D8 | Budgets | §9 caps |
| D9 | Defer triggers | > 5 % excluded; consistent offset > 60 m; a view over its cap |
| D10 | DEM notice | include Article 6(b) and 6(c) wording in Sources |
| D11 | Acquisition | whole files by one Chad-run Terminal command, after GPT reviews the command; timing at Chad's convenience |
| D12 | Raw responses | keep the in-page hashes only (as now), or save the metadata bodies privately with the acquisition (recommended: save them then; ~58 kB) |

## 12. What happens next
GPT reviews this assessment from `~/Documents/ChatGPT/Mother Earth/` (packet pointer in `_review/`). Then Chad decides D0. If build: GPT reviews the acquisition command; Chad gives the acquisition go and runs it; science checks; preview; RC; Chad's Approve line. If defer: plan §9 records C7 radar as deferred by Chad, and the SIGNALS finish then waits only on C1. No step here authorises acquisition, an account change, provider contact, implementation, merge or deployment.
