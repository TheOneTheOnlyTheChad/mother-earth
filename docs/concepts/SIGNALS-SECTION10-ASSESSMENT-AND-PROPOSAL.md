# SIGNALS section 10, Solar frequencies: assessment and bounded proposal (rev 2, for GPT's recheck)

3 Dec 2026, Claude. Docs-only assessment on Chad's go of 3 Dec 2026 ("GO … pull those pieces together"). Times are UTC unless marked SAST (UTC + 2). **Nothing is built, merged or deployed, and the hub is unchanged.**

> **Rev 2 (3 Dec 2026)** answers GPT's review `SIGNALS-SECTION10-ASSESSMENT-REVIEW-2026-12-03.md` (feasibility PASS; proposal REVISE R1–R2), on Chad's instruction to keep the event and existing sample. No new source bytes were fetched. What changed is listed in §12; R1 is answered in §7.1 and §8.1, R2 in §8.2–§8.5. Rev 1 was main `dcd2df8` (sha256 `951969b7…`).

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
  - the XRS-B peak is at 10:04 UTC, 5.1566 × 10⁻⁴ W m⁻² (X5.1). It equals the flare summary's peak value exactly (same float32), and agrees with the flare report CSV's rounded 5.157 × 10⁻⁴;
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
| **Derivative validated** | not yet. Rev 2's trial derivative, with the chosen encoding and quality fields, was built and checked by a retained script (§7.1); it is evidence, not feature code. |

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
| Minutes with any excluded 1-s point, XRS-B (`xrsb_flag_excluded`) | 1: 10:50, particle_spike (mask 2) | 3: 08:26 particle_spike; 09:37 and 09:38 mask 137 (see below) |
| Minutes with any excluded 1-s point, XRS-A (`xrsa_flag_excluded`) | 8: 09:15, 11:19, 11:24, 11:26, 11:27, 11:38, 11:41, 11:58, all particle_spike (mask 2), 59 points kept each | 32: all particle_spike except 09:37 and 09:38 (mask 137) |
| `xrsa_num` (1-s points per minute) | 59–60 | 48–60 |
| `au_factor` (multiply to convert to 1 AU) | 0.98016–0.98024 | same |
| `xrs_primary_chan` (value: count) | 5 = A1+B1: 207; 10 = A2+B2: 28; 6 = A2+B1: 5 | same |
| `electron_correction_flag` | 0 (valid, no channel significant) for all 240 | same |
| Electron share of observed, median (max) | B 0.22% (1.35%); A 1.87% (15.4%) | B 0.14% (0.73%); A 1.42% (13.2%) |
| XRS-B peak | **10:04, 5.1566 × 10⁻⁴** (X5.1) | 10:04, 5.2865 × 10⁻⁴ (X5.2) |
| XRS-A at 10:04; XRS-A peak | 1.6439 × 10⁻⁴; **10:03, 1.7780 × 10⁻⁴** | 1.6295 × 10⁻⁴; 10:03, 1.7615 × 10⁻⁴ |
| XRS-B minimum; XRS-A minimum | 1.6306 × 10⁻⁶; 2.9953 × 10⁻⁸ | 1.6379 × 10⁻⁶; 3.3473 × 10⁻⁸ |

- **GOES-19 at 09:37 and 09:38:** `xrs*_flag_excluded` = 137 on both channels, which decodes by the file's `flag_masks` to the bits eclipse (1), off_point (8) and invalid_mode (128) set on the excluded one-second points. 48 and 51 points were kept and NOAA's minute flag stays good_data. This says which flags the dropped points carried; it is not, by itself, a statement that the spacecraft was in eclipse. GOES-19 is the Sources cross-check only (D4).
- **Cross-check:** GOES-18/GOES-19, minute by minute. XRS-B median 0.9876 (5th–95th percentile 0.9807–0.9919). XRS-A median 1.0044 (0.9554–1.0325). Same peak minutes. GPT's independent decoder gives the same statistics and full ranges of about 0.974–0.998 (B) and 0.885–1.074 (A). The close B agreement is a consistency check between two instruments with shared processing, not a claim of absolute accuracy, and A agrees less closely than B.
- **Flare summary, GOES-18** (`status` values, verbatim):

| Time (UTC) | Status | Class | Background (W m⁻²) | Notes |
|---|---|---|---|---|
| 08:02 | EVENT_START | | 1.6237 × 10⁻⁶ | |
| 08:09 | EVENT_PEAK | M1.4 | | |
| 08:13 | EVENT_END | | | |
| 08:33 | EVENT_START | | | |
| 08:38 | EVENT_PEAK | C6.8 | | |
| 08:43 | EVENT_END | | | |
| 09:25 | POST_EVENT | | (fill −9999) | flare_id 202511110833; background and integrated flux are fill values in this row |
| **09:49** | **EVENT_START** | | 2.8352 × 10⁻⁶ | |
| **10:04** | **EVENT_PEAK** | **X5.1** | | xrsb_flux 5.15664 × 10⁻⁴; integrated 0.18201 J m⁻²; flare_id 202511110949; sequential_flare_num 1 |
| **10:17** | **EVENT_END** | | | integrated 0.39315 J m⁻² |

  These agree, to the CSV's rounding, with the flare report row in §5 (start 09:49, peak 10:04, end 10:17, 5.157 × 10⁻⁴, background 2.835 × 10⁻⁶, integrated 0.1820 and 0.3931). The CSV was read, not retained, so this is agreement of rounded values, not exact numerical identity.
- **Each EVENT_PEAK's `xrsb_flux` equals the 1-minute file's XRS-B at that minute** (same float32), and recomputing the class from that native value by truncation gives NOAA's own string each time (M1.4, C6.8, X5.1).
- **The window also holds** the M1.4 (flare_id 202511110802, peak 08:09) and C6.8 (202511110833, peak 08:38) flares.

### 7.1 Encoding and the trial derivative (rev 2; answers R1)

**Rev 1's statement was mislabelled.** Its scratch trial formatted values with Python `.4e`, which is **five** significant figures, not four. The measured 4.5 × 10⁻⁵ was correct for five figures. Four figures (`.3e`) give 4.46 × 10⁻⁴ (B) and 4.22 × 10⁻⁴ (A), as GPT found. Both are measured again by the retained script below.

**Rounding the flux and then classifying it changes classes** at minutes whose native value sits just below a tenth-step boundary (B-band class-equivalent level, truncated, computed exactly from the native float32):

| Encoding | Max relative error GOES-18 B / A | B-level changes, GOES-18 | B-level changes, GOES-19 |
|---|---|---|---|
| 4 significant figures | 4.46 × 10⁻⁴ / 4.22 × 10⁻⁴ | 08:18 (3.5999244 × 10⁻⁶: C3.5 → C3.6); 10:14 (2.9999972 × 10⁻⁴: X2.9 → X3.0) | 09:11 (C2.4 → C2.5), 09:33 (C2.3 → C2.4), 11:08 (M2.5 → M2.6) |
| 5 significant figures (rev 1 trial) | 4.49 × 10⁻⁵ / 4.40 × 10⁻⁵ | 10:14 (X2.9 → X3.0) | 09:33 |
| **float32 shortest round-trip (chosen)** | 5.6 × 10⁻⁸ / 5.7 × 10⁻⁸ | none | none |

So rev 1's five-figure trial would also have changed one GOES-18 minute (10:14, during the X5.1 decay).

**Chosen encoding:**
- each flux value is written as the **shortest decimal that rounds back to the file's float32** (up to 9 significant figures; corrected from "8" at GPT's rev 2 PASS, 3 Dec 2026); `Math.fround` of the parsed value equals the native float32 for all 960 values (both channels, both spacecraft);
- the **B-band class-equivalent level** of each minute is computed by the builder from the native float32 with exact decimal arithmetic and stored as a string (`b_level`). The page displays it and **never recomputes a class** from a displayed or decoded number;
- NOAA's event classes are copied **verbatim** from the flare summary (`flare_class`), never derived;
- display readouts may round (for example to 4 significant figures), labelled approximate; rounding never feeds a decision.

**Trial derivative and evidence, retained** (Mac `_source-data/signals-goes/check-rev2/`; not in the repository):

| File | Bytes | sha256 |
|---|---|---|
| `measure_section10.py` (check script: inputs sha-checked; window; flags; encodings; negative control; flare summary; trial build and round-trip asserts) | 11,360 | `e05370325f09aef9c639aceaf66f3f80772ac9ed3d72c30ad8c2bede1e0077de` |
| `results-rev2.json` (machine-readable results) | 14,035 | `360390ae3f79c6462333d149313e0ab786d2650b9ce271c60c98e4ad8476a360` |
| `trial-derivative-rev2.json` (schema `signals-solar-xrs/1`) | 15,553 | `d83b25356e92c3b6dc6c290e450d7dda4c437e1d3bfcdaec662d4feb709f2243` |

- **Measured size with the chosen encoding and all quality fields (§8.2):** **15,553 B** uncompressed, **4,121 B** gzip (level 9). For reference, the same file without the per-minute counts, masks and shared flags is 12,052 B. Rev 1's 6.4 kB estimate is withdrawn; it had neither the precision nor the quality fields.
- **Negative control (08:18, GOES-18 B):** native 3.5999244119011564 × 10⁻⁶ → C3.5; after 4-figure rounding 3.600 × 10⁻⁶ → C3.6; stored float32 shortest `3.5999244e-06` decodes to the same float32 → C3.5. The script asserts all three. A builder `--check` will carry this as a focused test (§9).
- Run 3 Dec 2026 in the cloud workspace (Python 3.13, numpy, netCDF4 1.7.5) against the staged copies, whose sha256 the script checks first.

## 8. Display contract (proposal; revised in rev 2)

### 8.1 What is plotted and how it is labelled

- **Plot:** one time-series panel; time axis in UTC with SAST in the readout.
  - XRS-B (0.1–0.8 nm) is the main line; XRS-A (0.05–0.4 nm) is a second line with its own legend entry and its band in the label (D3).
  - **Quantity:** the corrected 1-minute irradiance **received at GOES-18**, in W m⁻², integrated over each band. **No 1-AU normalisation is applied.** The files' `au_factor` (0.9802 in this window) is recorded in SOURCE and not used.
- **Log axis, fixed range 10⁻⁹ to 10⁻³ W m⁻²** for both lines, so the scale never jumps with the data. Decade ticks; nothing is auto-ranged. The window's values span 3.0 × 10⁻⁸ (A minimum) to 5.16 × 10⁻⁴ (B peak).
- **Class ladder** beside the axis (A, B, C, M, X at 10⁻⁸ … 10⁻⁴), labelled "NOAA flare classes apply to XRS-B (0.1–0.8 nm) only". It never applies to channel A.
- **Readout per minute:** time (record start, UTC and SAST), both channels' values (rounded, marked "≈"), the stored **B-band class-equivalent level** worded as "XRS-B level C3.5", not as a flare, plus each channel's quality line (§8.2). Classes from rounding are never shown.

### 8.2 Quality fields carried per minute (answers R2.1)

Carried in the derivative for every minute (240 each), for GOES-18:

| Field | Per | Meaning and display rule |
|---|---|---|
| time | minute | `t0` 08:00:00Z + 60 s × index; **record start**, UTC, no leap seconds (file epoch 2000-01-01 12:00:00 UTC) |
| `flux` | channel | corrected flux (`xrs*_flux` = observed − electrons), float32 shortest |
| `flag` | channel | `xrs*_flag`, read as bits per the file's `flag_masks`: good_data when bits 1 and 2 are clear → drawn; eclipse (bit 1) or bad_data (bit 2) → gap, not joined; interpolated (bit 4) → drawn dashed, labelled "interpolated by NOAA"; 255 (fill) or any bit above 4 → **unknown**, drawn as a gap and named so in the readout |
| `num` | channel | 1-second points averaged (`xrs*_num`); shown in the readout ("59 of 60 s") |
| `excluded_mask` | channel | union of flags on the **dropped** one-second points (`xrs*_flag_excluded`), decoded by name in the readout ("1 s dropped: particle_spike"). **A NOAA-good minute with exclusions is kept and drawn**; the mask explains reduced sampling and never by itself removes the minute. Fill 65535 → unknown |
| `b_level` | channel B | stored B-band class-equivalent level (§7.1) |
| `electron_correction_flag` | minute | 0 valid; 1 invalid → line drawn, readout "electron correction invalid"; 2 interp, 4 decay → readout note; `xrs*_significant` bits → readout "electron contamination over 50% of signal" for that channel. All 240 are 0 in this window |
| `xrs_primary_chan` | minute | which sensor fed each channel (A1/A2, B1/B2); readout only. 207 / 28 / 5 minutes as in §7 |

- **Fill and floor:** a flux of −9999 (fill) is a gap. A flux at or below the 10⁻⁹ W m⁻² floor is shown as "at floor", pinned to the axis bottom, not as a measurement. None occur in this window; the builder still tests both paths.
- **What the trial derivative shows in this window:** GOES-18 A has 8 minutes with one particle_spike second dropped, B has 1 (10:50). All are kept and drawn as good minutes with the note in the readout.
- **Caveats stated in the panel and in Sources:** a good flag is NOAA's processing status, not proof of perfect accuracy. Electron contamination has been estimated and removed; there is no dark-radiation correction for solar energetic particle events (ReadMe caveats 3 and 4); GOES-R XRS-A is not comparable to pre-2017 GOES values without adjustment (caveat 1). No proton dataset is added.

### 8.3 Flare markers (answers R2.2)

- The derivative keeps **all 10 flare-summary rows** in the window (§7), each with status, time, flare_id, sequential_flare_num, spacecraft (GOES-18), NOAA's class string verbatim, and the B, background and integrated flux as given (fill → null).
- **Drawn:** the X5.1 gets **three markers** (start 09:49, peak 10:04, end 10:17). The M1.4 and C6.8 are context: **one peak marker each**, with their start and end in the text table and readout only. **Five markers in all.** POST_EVENT (09:25) is not drawn; it is in the table.
- **Wording:** "flare start / peak / end, from NOAA's flare-detection algorithm". EVENT_END is described as "XRS-B has fallen halfway back to the pre-flare background (NOAA's end threshold)", not as the end of all emission.
- (Nine markers for three full flares is the alternative; it crowds 08:00–08:45. Chad's call within D2.)

### 8.4 Panel lifecycle: the existing contract reused (answers R2.3)

Section 10 reuses the **section 6 lifecycle contract** as released in `signals-seismic.js` (section 6 assessment rev 2, §12.4) without a new framework:
- **nothing is fetched before the visitor opens section 10**; the module loads lazily, SRI-pinned;
- the derivative's sha256 and byte size are pinned in the module and checked, then its schema is validated (field names, lengths 240, value domains, `b_level` strings, event rows) **before anything is shown**;
- one generation per open; **20 s fetch deadline**, body cap 1.25 × pinned size, 10 s preparation limit; leaving the section or page aborts in-flight work (AbortController), and **stale completions are rejected by generation**;
- one retry on network failure only, never on a hash or schema failure;
- **no partially drawn panel** on failure: the section shows a readable "unavailable" state with the reason;
- a **text table** of the minute values and quality notes is the non-graphic fallback and accessible view (§8.5);
- there is no audio or animation loop in this chunk; any replay cursor stops when the page is hidden.

### 8.5 Text everywhere

- "GOES-18", never "primary"; "Historical replay: 11 Nov 2025"; "integrated over the band", not a spectrum; "received at the spacecraft, not normalised to 1 AU"; "XRS-A not comparable to pre-2017 GOES values without adjustment".
- **Accessibility:** the text table (240 rows, downsampled view with the full table available) keeps the panel usable without graphics.
- **No audio** in this chunk. A sonification would be a parameter-to-sound mapping, which the spec separates from recordings; it is left as a later idea, not proposed.

### 8.6 Validation set for the later build (small, feature-bound)

- **Builder `--check`:** input sha256; 240 records at 60 s from 08:00:00Z under the noon epoch; float32 round-trip of every flux; `b_level` equals exact truncation of the native value; the **08:18 negative control** (C3.5 kept; 4-figure rounding would give C3.6) and the 10:14 case (X2.9); event classes equal the flare summary's strings; fill → null and floor handling on synthetic rows.
- **Page suite for section 10:** no fetch before open; hash and schema failure each leave no partial panel; stale-adopt rejected; abort on leave; log-axis range fixed; class ladder labelled B-only and absent from A; readout shows the stored `b_level`, never a recomputed one; five markers; text table present.
- **Deliberate breaks (each must fail):** eager-load, no-hash, schema-mismatch, stale-adopt, no-abort, class-from-rounded-value, ladder-on-A, excluded-minute-dropped.
- **Shared dependencies only:** `signals.html` loader and catalogue line, `sources.html` `#signals-solar`, the manifest and pinned verifier. No whole-site sweep; carried failures disclosed.

## 9. Bounded build proposal (for a later go; nothing is authorised)

Modelled on sections 4–6. Measured trial size for the data derivative with the chosen encoding and quality fields: 15,553 B (4,121 B gzip), §7.1; the module's size is not yet measured.
- **New:**
  - `signals-solar.js`: a lazy module, SRI-pinned;
  - `assets/signals/solar/`: one JSON derivative (schema `signals-solar-xrs/1`: 240 minutes × 2 channels, quality fields of §8.2, `b_level`, 10 flare-summary rows; about 15.6 kB) and `SOURCE.json` (files, sha256, version, last-checked date, `au_factor`, caveats);
  - `phase1/signals/build_solar.py`: an offline builder with `--check`;
  - tests: the validation set of §8.6.
- **Changed:**
  - `signals.html`: the catalogue line for section 10 and a shell section;
  - `sources.html`: a `#signals-solar` section;
  - `REGISTER.md`.
- **No hub change, no collector, no live fetch by visitors.**

## 10. Decisions for Chad (after GPT's recheck)

| | Proposal (GPT's recommendation in its review) |
|---|---|
| **D1** | Source: NCEI science-quality XRS 1-minute v2-2-2, GOES-18, the exact retained bytes; recheck before release freeze (§11). SWPC JSON not used for the replay |
| **D2** | Event and window: 11 Nov 2025, 08:00–12:00 UTC; X5.1 with three markers, the M1.4 and C6.8 as context with peak markers (§8.3) |
| **D3** | Show both bands with distinct labels; class ladder for XRS-B only |
| **D4** | GOES-19 as a documented cross-check in Sources for the first build; a toggle can be a later choice |
| **D5** | Imagery pairing (GOES-18 SUVI) later, as a separate step with verified time overlap |

## 11. Open items

- GOES-19's two minutes at 09:37–09:38 (exclusion mask 137) are recorded as what the flags say (§7), not explained further. GOES-19 is only the Sources cross-check.
- **ReadMe version table (Table 4, ReadMe dated 16 Nov 2026):** v2-2-2 **initial release 6 Oct 2026, re-release 18 Dec 2026**. This does not make the retained v2-2-2 files unusable, and the assessment does not wait for 18 Dec. **Before freezing a release candidate:** recheck the server's current bytes and version for the three files, record the last-checked date in SOURCE, and compare sha256 with §2, since the same version and file name may be reissued. The retained bytes are kept either way. No correspondence or automation is proposed. (GPT retrieved the ReadMe independently: 157,280 B, sha256 `878a88b9…d623`.)

## 12. Changes from rev 1

| Item | Rev 1 | Rev 2 |
|---|---|---|
| R1: precision statement | "4 significant figures … at most 4.5 × 10⁻⁵" | Corrected: that trial was 5 figures; 4 figures give 4.46 × 10⁻⁴ (§7.1) |
| R1: encoding | rounded values, class implied from them | float32 shortest round-trip; `b_level` stored from native values; event classes verbatim; class changes from rounding tabulated; 08:18 negative control (§7.1, §8.1) |
| R1: per-minute label | "class (for B)" | "B-band class-equivalent level", never a flare (§8.1) |
| R1: evidence | scratch trial, not kept | script, results JSON and trial derivative retained on the Mac with sha256 (§7.1) |
| R2.1: quality fields | generic flags | per-channel flag, num, exclusion mask; electron-correction and primary-sensor flags; interpretation of every state; no 1-AU normalisation (§8.2) |
| R2.1: A-channel exclusions | only B reported | A reported: GOES-18 8 minutes, GOES-19 32 (§7) |
| R2.1: GOES-19 09:37–09:38 | "eclipse + off_point + invalid_mode" | mask 137 described as the dropped points' flags, not a physical eclipse claim (§7) |
| R2.2: markers | "three markers" vs three flares unresolved | X5.1 three markers, M1.4 and C6.8 peak markers, five in all; all 10 rows kept; EVENT_END wording (§8.3) |
| R2.3: lifecycle | not stated | section 6 contract named and listed; fixed log axis 10⁻⁹–10⁻³; validation set (§8.4, §8.6) |
| R2.4: reproducible evidence | none | §7.1 |
| Size | about 6.4 kB (1.9 kB gzip) | 15,553 B (4,121 B gzip), measured |
| Flare report CSV | "matching" | agreement of rounded values, not exact identity |
| ReadMe note | re-release only | initial release 6 Oct 2026 added; pre-freeze recheck steps (§11) |
| Decisions | open list | table with GPT's recommendations (§10) |
