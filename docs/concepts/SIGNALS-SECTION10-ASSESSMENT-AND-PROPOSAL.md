# SIGNALS section 10, Solar frequencies: assessment and bounded proposal (rev 1, for GPT's review)

3 Dec 2026, Claude. Docs-only assessment on Chad's go of 3 Dec 2026 ("GO … pull those pieces together"). Times are UTC unless marked SAST (UTC + 2). **Nothing is built, merged or deployed, and the hub is unchanged.**

> **Sample:** Chad approved the download on 3 Dec 2026 ("yes download", at the Mac). Four files were retained and checked against their fetch-time sha256; see §2. The values in §7 are parsed from those files.

## 0. Bottom line

- **First chunk, as the master spec frames it:** one pinned GOES X-ray interval, showing the 0.1–0.8 nm channel and the 0.05–0.4 nm channel, with dates, units and quality.
- **Proposed source:** NOAA NCEI **science-quality** GOES-R XRS Level 2 **1-minute averages** (`xrsf-l2-avg1m_science`), data version **2-2-2**.
  - The SWPC real-time JSON was also checked. Its current spacecraft are GOES-18 (primary) and GOES-19 (secondary). It is a rolling, operational product, so it is not used for the pinned replay; see §3.
- **Proposed interval:** **11 Nov 2025, 08:00–12:00 UTC, GOES-18**. It covers the **X5.1 flare** that NCEI's flare report lists, starting 09:49, peaking 10:04 and ending 10:17 UTC.
  - Active region 4274.
  - Location near disc centre: heliographic 28° W, 23° N from XRS; 24° W, 23° N from San Vito.
  - Background C2.8 (2.835 × 10⁻⁶ W m⁻²).
  - GOES-19 measured the same interval and serves as an independent cross-check, not as a second line drawn by default.
- **Rights:** the retained GOES-18 and GOES-19 1-minute files and the flare summary each carry `license: "These data may be redistributed and used without restriction. "` in their own global attributes, as does the flare report metadata (§4).
- **Measured** (§7):
  - all 240 one-minute records in 08:00–11:59 UTC are flagged good in both channels;
  - no fill values and none at the 10⁻⁹ floor;
  - the XRS-B peak is at 10:04 UTC, 5.1566 × 10⁻⁴ W m⁻² (X5.1), matching the flare summary and the flare report;
  - XRS-A peaks one minute earlier (10:03), as the User's Guide expects (Neupert effect);
  - GOES-19 agrees: XRS-B ratio GOES-18/GOES-19 median 0.988 (5th–95th percentile 0.981–0.992), and the same peak minute (5.2865 × 10⁻⁴, X5.2 by truncation).
- **Not in this chunk:**
  - solar imagery pairing (GOES-18 SUVI exists for the same minutes; a separate later decision);
  - e-CALLISTO radio (its host-contact requirement is unresolved);
  - any live feed or hub collector.

## 1. What was done, by evidence level

| Level | Item |
|---|---|
| **Documentation read in full** | `GOES-R_XRS_L2_Data_ReadMe.pdf` (NCEI, dated 16 Nov 2026, 6 pages). Read page by page in Chad's Chrome on 3 Dec 2026; the file was not saved. |
| **Documentation read in full** | `GOES-R_XRS_L2_Data_Users_Guide.pdf` (dated 6 Oct 2026, 25 pages). §§1–9 and the references were read from the retained copy's text (`pdftotext`); the flare-detection, location and background appendices were skimmed, as not used here. |
| **Documentation, discovery only** | NCEI product page `https://www.ncei.noaa.gov/products/goes-r-extreme-ultraviolet-xray-irradiance` (summarising fetch; used only for its link list and references) |
| **Responses read, not retained** (browser pane, 3 Dec 2026) | SWPC `json/goes/primary/xrays-6-hour.json` and `…/secondary/…` (05:01:46 UTC; 200, `application/json`, 716 records each); `xray-flares-7-day.json`; `satellite-longitudes.json`; NCEI directory listings for GOES-16, -18 and -19 L2; NCEI flare report CSVs for 2024, 2025 and 2026 and its metadata JSON |
| **Bytes fetched and retained** | four files, 3 Dec 2026 08:16–08:18 UTC (§2) |
| **Data parsed** | both 1-minute files and the flare summary, in full (§7) |
| **Derivative validated** | not yet. One trial derivative was measured for size only (§7). |

## 2. Retained sample (Mac `_source-data/signals-goes/`, `SHA256SUMS`, `fetch-log.json`, `CHECKPOINTS.md`)

Approved by Chad at the Mac on 3 Dec 2026 ("yes download"). All files came anonymously over HTTPS from `data.ngdc.noaa.gov`, saved through Chad's Chrome.
- The first file was saved by the session in Chrome.
- Chrome then blocked repeated automatic downloads, so Chad clicked the other links himself.
- Each file's sha256 was computed in the page at fetch time and again on the saved file; they are equal.

| File | Bytes | sha256 | Server Last-Modified |
|---|---|---|---|
| `sci_xrsf-l2-avg1m_g18_d20251111_v2-2-2.nc` | 300,960 | `81394ea3cb5c88ab79408c4517e626ab33a6a885ab9cac660418e16d8f87050a` | 16 Nov 2026 07:51:01 GMT |
| `sci_xrsf-l2-avg1m_g19_d20251111_v2-2-2.nc` | 301,307 | `010ac577e4770f37b4069c8fd12561c239f9455a664a939a8aa189bd4017ac7b` | 16 Nov 2026 08:35:43 GMT |
| `sci_xrsf-l2-flsum_g18_d20251111_v2-2-2.nc` | 45,953 | `cc36df6bb93f85f30cd31f94df111b630dc3ea0d11a1cb75d64800202411d47f` | 16 Nov 2026 07:54:20 GMT |
| `GOES-R_XRS_L2_Data_Users_Guide.pdf` (documentation; stays off the repository) | 3,128,101 | `201d52514c35be7cbd830c8a8ca63e0e8963db5226605a6107f3d7f8858688cb` | (not captured) |

**Not retained:** the 2025 flare report CSV.
- At fetch time in the page it was 626,822 B, sha256 `055903293d624c73fd26f3f078f3fb2691b9612fb8bb08117ae3bda20ca770ac`.
- The copy saved on the Mac arrived as `sci_xrsf-l2-flrpt_geo_y2025_v1-0-1.xlsx` (462,973 B, sha256 `af03c444…8f3d`), converted on the Mac, so it is not NOAA's bytes. It is not used.
- The flare report values in §5 are from the CSV read directly from NOAA in the page on 3 Dec 2026 (response read), not from a retained file.

## 3. Sources and access (checked 3 Dec 2026)

**Science-quality archive (NCEI).**
- Paths follow `https://data.ngdc.noaa.gov/platforms/solar-space-observing-satellites/goes/goes{16,17,18,19}/l2/data/<product>_science/YYYY/MM/`.
- Files come as daily, annual and whole-mission aggregates.
- Anonymous; no account, key or token.
- **Coverage**, per the ReadMe (Table 1):

  | Satellite | Coverage |
  |---|---|
  | GOES-16 | 2017-02-07 to 2025-04-07 |
  | GOES-17 | 2018-06-01 to 2023-01-10 |
  | GOES-18 | 2022-06-17 to present |
  | GOES-19 | 2024-09-20 to present |

- **Data version on the server:** 2-2-2. Daily GOES-18 files for 2025-11 were last modified 2026-11-16; the annual files were modified 2026-11-23.
- **Science-quality latency:** "three days or less" (ReadMe §3).

**SWPC real-time JSON.** Response read at 05:01:46 UTC:
- `services.swpc.noaa.gov/json/goes/primary/xrays-6-hour.json`: 716 one-minute records, 23:01 to 04:58 UTC, **satellite 18**. Fields: `time_tag`, `satellite`, `flux`, `observed_flux`, `electron_correction`, `electron_contaminaton` (sic), `energy` ("0.05-0.4nm", "0.1-0.8nm").
- The secondary file was **satellite 19**.
- This bears out the master spec's warning: the URL says "primary" but the spacecraft is named in each record.
- Operational data differ from science-quality data (ReadMe §3 and caveat 9: time-dependent versus static dark counts). Operational data "should be used with great caution and not for scientific analysis".

**Why science-quality for the replay:**
- it is the reprocessed, versioned record;
- the file is named and dated, so its bytes can be pinned and hashed;
- it carries the quality flags described in §6;
- the rolling 6-hour JSON cannot reproduce 11 Nov 2025 at all.

## 4. Rights, attribution and citation

- **Flare report metadata** (`sci_xrsf-l2-flrpt_geo_metadata.json`, read 3 Dec 2026), verbatim: `"license": "These data may be redistributed and used without restriction. "`. Creator: "NOAA NCEI STP Solar Irradiance Team"; publisher: National Centers for Environmental Information.
- **1-minute NetCDF and flare summary:** each retained file's own global attribute, read 3 Dec 2026, is `license: "These data may be redistributed and used without restriction. "`. Creator "NOAA NCEI STP Solar Irradiance Team"; publisher National Centers for Environmental Information; institution DOC/NOAA/NESDIS.
- **The ReadMe and the User's Guide state no licence.** Both say users are responsible for inspecting the data and understanding the caveats.
- **References** (NCEI product page):
  - Woods et al. (2024), *GOES-R Series X-Ray Sensor (XRS): 1. Design and Pre-Flight Calibration*, doi:10.1029/2024JA032925;
  - Machol et al. (2026), *… 2. On-Orbit Measurements and Calibrations*, doi:10.1029/2026JA035181.

  The page gives no dataset DOI. Credit on the page would name NOAA NCEI, the product, the data version, the file name and the access date.
- **Personal data:** the contact addresses in the documents stay out of the repository.

## 5. Choice of interval

**Candidates**, from the NCEI flare report v1-0-1 (CSV rows read 3 Dec 2026, verbatim values):

| Peak (UTC) | Class | Source | Location (XRS hgs) | AR | Note |
|---|---|---|---|---|---|
| 2025-11-11 10:04 | X5.1 (5.157e-04) | GOES-18 | 28.5° W, 22.9° N; SWPC 24° W, 23° N (SVI) | 4274 | Proposed |
| 2026-02-01 23:57 | X8.1 (8.111e-04) | GOES-18 | none recorded (XRS and SWPC location fields empty) | 4366 | Largest GOES-18 entry found; sequential_flare_num 2 (follows another flare) |
| 2024-10-03 12:18 | X8.9 (8.943e-04) | GOES-16 | 1.4° W, 17.0° S | 3842 | GOES-16 record ends 2025-04-07; that spacecraft no longer serves |

**Recommended: 11 Nov 2025.**
- It is from the spacecraft that is NOAA's primary today.
- It has a documented on-disc location from both XRS and a ground station.
- It is a single flare (sequential_flare_num 1) with a clean start, peak and end.
- GOES-19 overlaps it.

**Window:** 08:00–12:00 UTC, which gives two hours of background and the M1.4 flare (08:02–08:13) before the X5.1, and its decay after. Chad's choice (D2).

**Class check from the CSV:**
- Peak XRS-B 5.157 × 10⁻⁴ W m⁻²; truncation gives **X5.1**, matching the User's Guide §2.2 definition (read in full): the 1-minute XRS-B irradiance, log₁₀ letter classes, truncated not rounded.
- The 2024-10-03 flare is listed as **X8.9** in this science-quality report. Section 6 does not use that number, and no other figure is assumed for it.

## 6. What the data mean (documentation)

- **Passbands:** channel A 0.05–0.4 nm; channel B 0.1–0.8 nm (ReadMe §1).
  - Each channel is an **integrated irradiance over the band, in W m⁻²**. It is not a spectrum and has no frequency resolution inside the band.
- **Conversions,** with c = fλ in vacuum and E = hc/λ (computed 3 Dec 2026, CODATA constants):

  | Wavelength | Frequency | Photon energy |
  |---|---|---|
  | 0.05 nm | 6.00 × 10¹⁸ Hz | 24.8 keV |
  | 0.1 nm | 3.00 × 10¹⁸ Hz | 12.4 keV |
  | 0.4 nm | 7.50 × 10¹⁷ Hz | 3.10 keV |
  | 0.8 nm | 3.75 × 10¹⁷ Hz | 1.55 keV |

  These are the band edges as frequencies. They are what makes this "Solar frequencies"; the 1-minute sampling rate is a different thing (master spec, foundation).
- **Units:**
  - GOES-R XRS gives "true physical units of W m⁻² without a 'SWPC scaling factor'" (ReadMe §2).
  - Caveat 1: XRS-A on GOES-R is about 1.41 × GOES-15's. NOAA says the error is likely in GOES-8 to -15 and is unresolved. XRS-B has no such discrepancy.
  - The page will not compare across GOES generations.
- **Primary series:** `xrsa` and `xrsb` merge the low- and high-irradiance sensors, with the choice recorded in `xrs*_primary_chan` flags (ReadMe §2).
- **1-minute product:**
  - averages of the 1-second data;
  - status flags, the count of 1-second points used, and the union of the flags of the points excluded;
  - an **electron-contamination** estimate is removed, and three values are reported per channel: observed, electrons, corrected;
  - corrected flux has a **floor of 10⁻⁹ W m⁻²** (ReadMe §2.2).
  - Flags per the User's Guide §4 and the file's own attributes:
    - `xrsa_flag`, `xrsb_flag`: good_data, eclipse, bad_data, interpolated (over a 1- or 2-minute gap);
    - `xrs*_num`: the 1-second points averaged;
    - `xrs*_flag_excluded`: the union of flags on excluded points;
    - `electron_correction_flag`: valid, invalid, interp, decay, and `{channel}_significant` when contamination exceeds about 50% of the signal.
- **Known caveats relevant here** (ReadMe §4):
  - electron contamination when X-rays are low and electrons high (caveat 3);
  - dark-radiation term not applied, so values are high during strong solar energetic particle events (caveat 4);
  - science and operational data are not identical (caveat 9).
- **Flare markers:** the flare summary gives EVENT_START, EVENT_PEAK, EVENT_END ("declined by 1/2") and POST_EVENT (ReadMe Table 3). The ReadMe advises the flare summary over flare detection for most users.
- **Eclipses** (User's Guide §2): up to 70 minutes a night for about six weeks around the equinoxes; the second satellite covers. In the window, no minute carries the eclipse flag (§7).
- **Time** (User's Guide §2.4 and the file's `time` attribute): seconds since **2000-01-01 12:00:00 UTC**, without leap seconds. That is noon, not midnight, and not the J2000 epoch. Each stamp is the record's start.
- **Primary sensor switching** (User's Guide §2): XRS-A2 and -B2 take over above 10⁻⁵ (A) and 10⁻⁴ (B) W m⁻².

## 7. Measured values (parsed 3 Dec 2026 from the retained files; cloud workspace, netCDF4 1.7.5)

**Files:**
- Both 1-minute files: dimensions `time` 1,440 and `quad_diode` 4.
- `time_coverage` 2025-11-11T00:00:00Z to 2025-11-12T00:00:00Z; `time_coverage_resolution` PT1M; one-minute steps with no gaps (1,440 records each).
- GOES-18 `date_created` 2026-11-16T07:48:55Z; GOES-19 2026-11-16T08:32:04Z.
- Algorithm `xrs04_avg.py`, algorithm_date 2025-08-13.
- Units W/m2 and `_FillValue` −9999.0 on every flux.
- `valid_min` 10⁻⁹ on `xrsa_flux` and `xrsb_flux`; `valid_max` 0.003 for A and 0.2 for B.

**Window 08:00–11:59 UTC (240 records each):**

| | GOES-18 | GOES-19 |
|---|---|---|
| `xrsb_flag` / `xrsa_flag` | 240 good / 240 good | 240 good / 240 good |
| Fill values; values at 10⁻⁹ floor | 0; 0 | 0; 0 |
| `xrsb_num` (1-s points per minute) | 59–60 | 48–60 |
| Minutes with any excluded 1-s point (`xrsb_flag_excluded`) | 1: 10:50, particle_spike | 3: 08:26 particle_spike; 09:37 and 09:38 eclipse + off_point + invalid_mode (48 and 51 points kept; average still flagged good) |
| `xrs_primary_chan` | A1+B1 207, A2+B2 28, A2+B1 5 | same |
| `electron_correction_flag` | 0 (valid, no channel significant) for all 240 | same |
| Electron share of observed, median (max) | B 0.22% (1.35%); A 1.87% (15.4%) | B 0.14% (0.73%); A 1.42% (13.2%) |
| XRS-B peak | **10:04, 5.1566 × 10⁻⁴** (X5.1) | 10:04, 5.2865 × 10⁻⁴ (X5.2) |
| XRS-A at 10:04; XRS-A peak | 1.6439 × 10⁻⁴; **10:03, 1.7780 × 10⁻⁴** | 1.6295 × 10⁻⁴; 10:03, 1.7615 × 10⁻⁴ |
| XRS-B minimum; XRS-A minimum | 1.6306 × 10⁻⁶; 2.9953 × 10⁻⁸ | 1.6379 × 10⁻⁶; 3.3473 × 10⁻⁸ |

- **Cross-check:** GOES-18/GOES-19, minute by minute. XRS-B median 0.9876 (5th–95th percentile 0.9807–0.9919). XRS-A median 1.0044 (0.9554–1.0325). Same peak minutes.
- **Flare summary, GOES-18** (`status` values, verbatim):

| Time (UTC) | Status | Class | Background (W m⁻²) | Notes |
|---|---|---|---|---|
| 08:02 | EVENT_START | | 1.6237 × 10⁻⁶ | |
| 08:09 | EVENT_PEAK | M1.4 | | |
| 08:13 | EVENT_END | | | |
| 08:33 | EVENT_START | | | |
| 08:38 | EVENT_PEAK | C6.8 | | |
| 08:43 | EVENT_END | | | |
| 09:25 | POST_EVENT | | | |
| **09:49** | **EVENT_START** | | 2.8352 × 10⁻⁶ | |
| **10:04** | **EVENT_PEAK** | **X5.1** | | xrsb_flux 5.15664 × 10⁻⁴; integrated 0.18201 J m⁻²; flare_id 202511110949; sequential_flare_num 1 |
| **10:17** | **EVENT_END** | | | integrated 0.39315 J m⁻² |

  These agree with the flare report row in §5 (start 09:49, peak 10:04, end 10:17, 5.157 × 10⁻⁴, background 2.835 × 10⁻⁶, integrated 0.1820 and 0.3931).
- **The window also holds** the M1.4 (peak 08:09) and C6.8 (peak 08:38) flares, which the page can mark the same way.
- **Trial derivative (scratch, not kept; for size only):** 240 minutes × 2 channels at 4 significant figures, plus flags and three markers. 6,378 B as compact JSON, 1,850 B gzip. Rounding to 4 figures changes XRS-B by at most 4.5 × 10⁻⁵ relative.

## 8. Display contract (proposal; details after §7)

- **Plot:** one time-series panel, the time axis in UTC with SAST in the readout, and a **logarithmic irradiance axis in W m⁻²**.
  - XRS-B (0.1–0.8 nm) is the main line; XRS-A (0.05–0.4 nm) is a second line with its own legend entry.
  - A flare-class ladder sits beside the axis (A, B, C, M, X at 10⁻⁸ … 10⁻⁴ W m⁻²). It is labelled as NOAA's classification of **XRS-B**, and it never applies to channel A.
- **Markers:** flare start, peak and end, from the flare summary, labelled as NOAA's algorithm.
- **Gaps, flags and the floor:**
  - flagged (bad or eclipse) minutes are drawn as gaps, interpolated minutes as a distinct style, and none are joined across;
  - values at the 10⁻⁹ floor are shown as "at floor", not as measurements.
- **Readout:** per minute, both channels, with class (for B), flag state and spacecraft.
- **Text everywhere:**
  - "GOES-18", never "primary";
  - "Historical replay: 11 Nov 2025";
  - "integrated over the band", not a spectrum;
  - "not comparable to pre-2017 GOES values without adjustment".
- **Accessibility:** a text table of the minute values (or a downsampled table with the full values available) keeps the plot usable without graphics.
- **No audio** in this chunk. A sonification would be a parameter-to-sound mapping, which the spec separates from recordings; it is left as a later idea, not proposed.

## 9. Bounded build proposal (for a later go; nothing is authorised)

Modelled on sections 4–6. Measured trial size for the data derivative: about 6.4 kB (1.9 kB gzip), §7; the module's size is not yet measured.
- **New:**
  - `signals-solar.js`: a lazy module, SRI-pinned;
  - `assets/signals/solar/`: one small JSON derivative (240 minutes × 2 channels plus flags and markers, about 6.4 kB) and `SOURCE.json`;
  - `phase1/signals/build_solar.py`: an offline builder with `--check`;
  - tests: builder tests and a page suite.
- **Changed:**
  - `signals.html`: the catalogue line for section 10 and a shell section;
  - `sources.html`: a `#signals-solar` section;
  - `REGISTER.md`.
- **No hub change, no collector, no live fetch by visitors.**

## 10. Decisions for Chad (after GPT's review)

- **D1:** the source is NCEI science-quality XRS 1-minute data, v2-2-2, GOES-18; SWPC JSON is not used for the replay.
- **D2:** the event and window: 11 Nov 2025 X5.1, 08:00–12:00 UTC (or another listed candidate or window).
- **D3:** show channel A beside B (the spec says "optionally").
- **D4:** whether GOES-19 is shown as a toggleable cross-check or only recorded in Sources.
- **D5:** imagery pairing (GOES-18 SUVI, same minutes) as a separate later chunk, not now.

## 11. Open items

- GOES-19's two minutes with eclipse/off-point exclusions (09:37–09:38) are recorded, not explained. NOAA's flags kept those averages good, and GOES-19 is only the cross-check.
- The ReadMe's version table lists v2-2-2 as "re-release on 18 Dec 2026", in a document dated 16 Nov 2026, while the server already holds v2-2-2 files dated 23 Nov 2026. Recorded as found, not interpreted. Check before freezing whether a re-released 2-2-2 replaces these files, under the standing rule to check for newer versions before pinning.
