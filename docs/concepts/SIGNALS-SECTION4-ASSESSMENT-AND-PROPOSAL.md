# SIGNALS section 4 (Underwater sound): assessment and bounded proposal

**Rev 2, 1 Dec 2026** · Claude · docs only, for GPT's recheck. Nothing is built, merged or deployed; no hub change.
Times are UTC unless marked SAST (SAST = UTC + 2). Science times are UTC.

**Chad's go (1 Dec 2026, his own line):** "Go: assess SIGNALS section 4, Underwater sound, docs only. CDIP stays parked (not a dependency); record that it was reachable through a Netherlands VPN on 1 Dec, with the cause of the earlier refusal unestablished. Assess one deployment and one short real hydrophone clip, preferably through NOAA's public anonymous route. Establish exact files, metadata, rights, calibration, spectrogram processing, audio synchronisation, costs and a bounded implementation proposal for GPT review. Small sample acquisition is authorised, with per-file checkpoints and hashes. No accounts, provider enquiries, purchases, feature build, merge, deployment or hub change. Preserve live section 3, parked Animals and private Sun B."

Inputs read:
- master spec rev 1 §4, "Access audit", "Shared implementation contract" and "Chunk order";
- GPT's live check §"Next in the master specification";
- step 1 assessment rev 2 §5.6 and §6;
- GPT's review of rev 1 (`reviews/2026-12-01-signals-section4-assessment-review-gpt.md`, sha256 `a1ef0cc4…2cb6`, filed unchanged).

## Rev 2 changes (GPT R1–R6)

| GPT item | Where | Change |
|---|---|---|
| R1 calibration claims | §0, §5, §8.1 | "Proven" replaced by strong consistency, limited to 10–435 Hz. The 0.1 dB-rounding explanation is withdrawn: rounding allows ±0.05 dB, and 0.81 % of bin-minutes exceed it (worst 0.179 dB). Our 60 s windows number 119, NOAA's statement says 120, and its boundary treatment is not reproduced. The 10–2000 Hz display is described as our own computation with NOAA's curve. The +12 dB note: only "which reading matches the published product" is established. |
| R2 timing | §0, §6, §8.1 | "Timing proven / ±1 s" withdrawn. The filename timeline agrees with NOAA's minute product (both may share the recorder clock and its drift). **Absolute UTC accuracy is not established.** Readouts say "nominal time from the source file name". Clip-relative time is exact by sample count. |
| R3 geometry and encoding | §6.2, §6.3 | One cell-edge convention, distinct from the analysis windows. Empty leading (0.0512 s) and trailing (0.1472 s) regions are drawn and read as "no cell". Frequency rows use real bin edges on either axis; 10–12.2 Hz and 1999.5–2000 Hz are uncovered. Explicit byte codes: masked 0, below 1, valid 2–162 (40.0–120.0 dB, 0.5 dB steps), above 255. Implemented in the check: round trip ≤ 0.25 dB; state counts recorded. |
| R4 rights | §7 | NOAA's "Fair Use of NOAA's Passive Acoustic Data…" policy read in full (retained, sha256 `1e758b76…1efc`). "PAD … nonproprietary, publicly available, and with no restrictions placed upon their use." Its six caution areas are recorded. Not a Creative Commons licence. REGISTER line rewritten. Self-noise limit added to page text. |
| R5 requests, bytes, failure | §8.3, §9, §10, §11 | Three optional requests (lazy module, FLAC, PNG). Metadata is embedded in the module, and `SOURCE.json` is a record that is never fetched by the page. A byte budget per resource, with 1 KB = 1000 B. Acceptance extended: decode failure, stalled decode, deadline, image decode, retry during a late completion, sibling cancellation, object-URL and audio release, real desktop playback/seek at preview. Volume is kept separate from the calibrated units; the maxima table is called a summary. |
| R6 pins and packet | §1, §2, script | The script pins all **eight** retained inputs (adds the HMD metadata and the PAD policy). It validates NOAA's method phrases, sample rate and quality bands, and reports the residual breakdown, encoding, geometry and environment. The packet carries its own `SHA256SUMS`, `CHECKPOINTS.md` and the dependency versions. The script's scope is stated (what it does not recompute). |

## 0. Bottom line

- **NOAA's anonymous route works.** The NCEI passive acoustic bucket `noaa-passive-bioacoustic` answers plain HTTPS listing and object requests (`https://storage.googleapis.com/…`) with no sign-in, account or key.
- **Recommended deployment: NOAA Ocean Noise Reference Station NRS11 (Cordell Bank, off California), deployment 2019–2021.** One hydrophone on a mooring, nominally at 500 m depth (sea floor 550 m), 37.88°N 123.43–123.45°W. Continuous 5 kHz, 16-bit, single-channel recording in 4-hour FLAC files: 4,271 files, 23 Oct 2019 – 4 Oct 2021, 375.28 GB.
- **Recommended clip: 60 s from `NRS11_20201115_111523.flac`, nominal 15 Nov 2020 12:06:00–12:07:00 UTC.** It shows repeated downward-sweeping tonal patterns near 300–1,200 Hz. The source is not identified (§4).
- **Calibration: strong consistency with NOAA's published product, in 10–435 Hz.**
  - Method: we applied NOAA's stated method and its MANTA calibration sheet to the FLAC and compared the result with NOAA's per-minute sound-level product (HMD v3, DOI 10.25921/tr4q-xa94).
  - Result over 239 minutes × 426 one-hertz bins: median 0.00 dB, 5–95 % ±0.045 dB, 99th percentile per band 0.05 dB, worst 0.179 dB. The worst value is in the 14:23 minute, which NOAA records as 59 s of effort.
  - Limits of what this shows:
    - It supports using NOAA's calibration route for a clearly attributed computation. It does not establish the hydrophone's absolute calibration accuracy.
    - It does not reproduce NOAA's exact segment boundaries (119 windows here vs NOAA's stated 120).
    - It does not cover 435–2000 Hz, which the proposed display shows as **our own computation** with NOAA's curve.
- **Timing:** the file-name timeline agrees with NOAA's minute product; a 1 s shift already worsens the match about 4.6-fold. **Absolute UTC accuracy is not established** (recorder clock and drift unknown). Times are shown as nominal source timestamps. Clip-relative time is exact.
- **Rights:** NOAA's PAD Open Data Policy says the data are "nonproprietary, publicly available, and with no restrictions placed upon their use". It asks for responsible use and attribution. It is not a Creative Commons licence (§7). No permission email is needed for this attributed replay.
- **Cost of a later build (measured for the clip):**
  - three optional requests on opening section 4;
  - FLAC excerpt 344,241 B (lossless);
  - encoded spectrogram 168,305 B (PNG, this environment);
  - a lazily loaded module estimated at ≤ 25,000 B.
  
  Total ≤ 540,000 B (§10). No hub, collector or schedule.
- **Decisions for Chad:** D1–D8 in §12, after GPT's recheck.

## 1. What was done, by evidence level

| Item | Level reached |
|---|---|
| NCEI Passive Acoustic Data page | documentation read in full (browser pane, 1 Dec). **No migration warning was shown in that read**; GPT's retrieval of the same page still carries one, so no withdrawal is inferred. |
| Bucket listings: top level, `nrs/`, `sanctsound/`, `soundcoop/`, `onms/`; the full NRS11 2019–2021 audio listing (4,271 objects) | response read and parsed in the pane. **Not recomputed by the check script.** |
| NOAA daily HMD pictures for six days | looked at, to choose a day; not retained |
| NCEI landing pages, raw NRS (DOI 10.7289/V5M32T0D) and HMD (DOI 10.25921/tr4q-xa94): Access, Constraints | documentation read (quoted in §7) |
| **NOAA "Fair Use of NOAA's Passive Acoustic Data, Algorithms and Documentation"** (`ngdc.noaa.gov/mgg/pad/docs/pad_fair_use.pdf`) | **bytes fetched, retained, read in full** (rev 2) |
| Eight retained files (§2) | **bytes fetched, retained, hashed (provider MD5 matched for the seven bucket files), parsed** |
| Calibration consistency, timing agreement, clip, display grid, encoding, derivative sizes | **data parsed and compared; derivatives sized in memory only, not built as assets** |
| SanctSound portal, ONC | not assessed beyond the bucket listing; ONC needs a free account and token (a separate action, not taken) |
| Browser decoding and playback (FLAC in `<audio>`, Safari, iOS unlock) | **not measured**; belongs to a preview |
| Listening description (§4) | the assessor's description of the spectrogram, not a tested quantity |

**Reproduction:** `python3 phase1/signals/sound_step1_check.py <dir with the retained sample> [out.json]` (script sha256 `4028d34a…4c65`).
- It checks the sha256 of all eight retained inputs first, validates NOAA's HMD method statement and quality bands, then prints every number in §3–§10 except the listing-derived ones.
- Output: `reviews/evidence/2026-12-01-signals-sound-step1-check-rev2.json` (sha256 `2f013a94…bc3d`). The rev 1 output (`…-check.json`) is kept, and its shared numbers are identical.
- Environment of this run: Python 3.13.18, NumPy 2.5.3, SciPy 1.18.1, soundfile 0.14.0 / libsndfile 1.2.2, openpyxl 3.1.5, pandas 3.0.5, Pillow 13.0.0.
- GPT reran rev 1 with Python 3.9, NumPy 2.0.2, SciPy 1.13.1, soundfile 0.13.1 / libsndfile 1.2.2, openpyxl 3.1.5, pandas 2.3.3 and Pillow 11.3.0, with identical output.
- PNG and FLAC byte sizes depend on the encoder build, so a frozen build environment is recorded at build time.

## 2. Retained sample (Mac `_source-data/signals-sound/`, with `CHECKPOINTS.md` and `SHA256SUMS`)

Fetched in the browser pane with `cache: no-store`. For every file: pane sha256 = Mac sha256 = container sha256. For the seven bucket files, the Mac MD5 equals the `md5=` in Google's `x-goog-hash` response header.

| File | Bytes | Fetched (UTC) | sha256 |
|---|---|---|---|
| `NRS11_20201115_111523.flac` (`nrs/audio/11/nrs_11_2019-2021/audio/`) | 76,833,975 | 12:01:17.975–12:01:31.034 | `78837568…608e` |
| `NRS11_H5R6.1.5000_20201115_DAILY_MILLIDEC_MinRes_v3.csv` (HMD data) | 8,312,795 | 12:01:10.331–12:01:16.461 | `c0d9ae83…59de` |
| `NRS11_1921_MANTA_Metadata_v3.xlsx` (HMD calibration) | 108,217 | 12:01:05.898–12:01:07.075 | `470bb0e4…36ea` |
| `NRS_11_20191023-20211004_HMD_v3-metadata.json` (HMD method, quality, citation) | 18,459 | 12:01:08.577–12:01:08.827 | `aa3145f5…c20c` |
| `NRS11Yr2019-2021-calibration.txt` (raw ancillary) | 1,211 | 12:01:01.786–12:01:02.806 (re-saved 12:01:44, identical) | `b5889829…0b8e` |
| `NRS_11_2019-2021.json` (raw deployment metadata) | 3,192 | 12:01:04.320–12:01:04.395 | `649a16ff…ba4c` |
| `nrs-README.pdf` (`nrs/README.pdf`) | 13,430 | 12:00:59.747–12:01:00.271 | `ce31f3c9…1834` |
| `pad_fair_use.pdf` (`www.ngdc.noaa.gov/mgg/pad/docs/`, Last-Modified 28 Jun 2023 18:21:14 GMT; no ETag; not a bucket object, so no provider MD5) | 98,194 | 12:23:49.766 | `1e758b76…1efc` |

Total 85,389,473 B. Nothing is committed to git. The two metadata JSON files carry provider staff names and work contact details and stay in the private Mac folder. The review packet carries `CHECKPOINTS.md` (no personal data) and its own `SHA256SUMS`.

## 3. The deployment (NRS11, 2019–2021)

| Field | Value | Source |
|---|---|---|
| Programme | NOAA Ocean Noise Reference Station Network (NRS); producers NOAA OAR PMEL, NMFS, NOS ONMS, DOI NPS | raw collection citation |
| Site | NRS11, Cordell Bank | HMD metadata (scientist institutions) |
| Hydrophone position | three conflicting values: 37.884°N, 123.430°W, 500 m (txt); 37.88°N, 123.45°W, −500 m (deployment JSON); 37.881°N, 123.4353°W, 500 m (MANTA sheet). Up to ~1.8 km apart in longitude. We would show the MANTA value to 0.01° and name the spread. | three files |
| Sea floor | 550 m | txt, JSON |
| Sensor | hydrophone H23/1004, preamp H5R6, gain setting 0 | txt |
| Recording | 5,000 samples/s, 16-bit, one channel; duty cycle 60 s on, 0 off | JSON, decoded file |
| Files | 4,271 FLACs, each 4 h 00 min 00.000 s. File-name starts are 14,406–14,412 s apart, so about 6–12 s is unrecorded between files. No file is missing from the sequence. (listing; not recomputed by the script) | listing, decoded file |
| Quality (HMD metadata, verbatim bands) | "0 to 2000 Hz: Good"; "2000 to 2500: Unusable"; "0 to 10: Unusable"; each with "Reviewed by Navy. Data include Navy redactions." The first two bands overlap at 0–10 Hz as printed; we treat 0–10 Hz as unusable. | HMD metadata (validated by the script) |
| Calibration state | "Calibrated Post-Deployment", CAL_DATE 2010-01-01 (raw JSON); "Calibration applied before processing" (HMD) | JSON files |

**Navy redactions: unresolved.** Simple tests find nothing in this file (no run of identical samples ≥ 0.5 s, no clipping, every minute present), but **that does not show the absence of redactions**. How they appear is not documented in what was read. NOAA's HMD row records 59 s of effort for two minutes inside this continuous file (11:19 and 14:23), unexplained; the worst residual (§5) falls in 14:23. The clip minute 12:06 has a full 60 s effort.

## 4. Audio facts (`NRS11_20201115_111523.flac`, decoded)

- **Encoding and integrity:** FLAC from libFLAC 1.3.0. The decoded audio's MD5 equals the encoder's STREAMINFO MD5.
- **Length and range:** 72,000,000 samples = 14,400.000 s. Values −24,665 to 18,101 of ±32,768; no clipped samples.
- **No timestamp in the file.** The FLAC carries the WAV chunks (`RIFF`, `fmt `, `data`) and no timestamp chunk, so the start time comes only from the file name (§6.1).
- **The clip** (nominal 12:06:00–12:07:00 UTC):
  - sample 15,185,000 (3,037 s into the file), 300,000 samples;
  - PCM sha256 `6e9df7d2…4610e`;
  - peak −16.7 dBFS, RMS −35.6 dBFS.
- **What it shows:** repeated downward-sweeping tonal patterns near 300–1,200 Hz with harmonics; steady low tones at 15–45 Hz throughout the recording. The loudest display cell is 118.5 dB re 1 µPa²/Hz at 385.7 Hz, 42.70 s into the clip. **The source is not identified**: NRS11 has no annotation file in the bucket. The page says "repeated downward-sweeping tones; source not identified" and does not call them calls. This clip does not supply the species-labelled recordings that section 5 needs.
- **Avoided:** elsewhere in the file there are about 10 s low-frequency bursts (10–60 Hz) with square edges, cause not established. They are not in the clip.

## 5. Calibration: provider declarations, verified comparison, our computation

**(a) Provider declarations.** NOAA's HMD method statement, validated phrase by phrase by the script, describes:
- Welch PSD with the DFT length equal to the sample rate (1 s), a Hann window and 50 % overlap;
- 1 Hz and 1 s resolution;
- "The 120 PSD estimates from each 1-minute segment were averaged";
- dB re 1 µPa²/Hz, 1 Hz values to 435 Hz, then millidecades;
- MANTA 9.6.12, analysis sample rate 5000.

The deployment-level calibration curve is the MANTA sheet `H5R6.1.5000_calCurves`: sensor −192.3 dB re 1 V/µPa plus the preamp curve, with MaxInputVoltage 2.5 V 0-to-peak and 16 bits. NOAA's calibration state and quality bands are in §3.

**(b) Verified comparison, 10–435 Hz only.** Our reproduction uses scipy `welch` with `nperseg = 5000`, Hann, `noverlap = 2500`, `detrend = False` and a one-sided density, so **119 windows per exact 60 s minute** (NOAA states 120; its boundary and aggregation treatment is not reproduced). Levels are

L(f) = 10·log10(P_counts(f)) + 20·log10(V / 32,768) − S_analog(f),

and four readings of V and gain were compared with NOAA's published values over 239 minutes × 426 bins:

| Reading | Median | 5–95 % | Worst |
|---|---|---|---|
| **MANTA sheet: 2.5 V 0-to-peak, curve as given** | **0.000** | −0.045 to +0.045 | 0.179 |
| 1.25 V 0-to-peak | −6.021 | −6.066 to −5.976 | 6.107 |
| 2.5 V plus the txt's "+12 dB" note | −12.000 | −12.045 to −11.955 | 12.086 |
| 1.25 V plus 12 dB | −18.021 | −18.066 to −17.976 | 18.107 |

Residuals for the MANTA reading, by band:

| Band | Bins | p99 abs | Worst | Share > 0.05 dB |
|---|---|---|---|---|
| 10–50 Hz | 41 | 0.050 | 0.179 | 0.43 % |
| 50–100 Hz | 51 | 0.050 | 0.081 | 0.55 % |
| 100–200 Hz | 101 | 0.050 | 0.099 | 0.71 % |
| 200–435 Hz | 236 | 0.050 | 0.086 | 0.97 % |

Across all bins, 0.81 % exceed ±0.05 dB, the most that NOAA's 0.1 dB printing alone allows. The per-minute worst has median 0.051 dB, 95th percentile 0.059 dB and maximum 0.179 dB (14:23, 25 Hz, a 59 s-effort minute). The clip minute's worst is 0.065 dB. The residuals beyond 0.05 dB are small but **unexplained**; the 119/120 window difference and the exact boundary treatment are candidate causes, not established ones.

What this shows:
- The MANTA reading is the one that matches NOAA's published product in this band.
- It does not show why the deployment text file mentions +12 dB, or settle the physical hardware gain independently.
- It does not establish the hydrophone's absolute calibration accuracy, which rests on NOAA's calibration (CAL_DATE 2010-01-01 against "calibrated post-deployment", unresolved).

**(c) Our 10–2000 Hz display computation.** The display uses a different resolution (§6.2) and the same MANTA curve up to 2,000 Hz.
- Its minute mean against NOAA's 1 Hz values, averaged into the same 4.88 Hz bins (12.5–430 Hz, 86 bins), differs by median +0.09 dB, 5–95 % −0.82 to +1.47 dB, worst 4.93 dB at sharp tones.
- That is consistency, not equality: the 0.2 s window smears what a 1 s window resolves.
- Above 435 Hz no provider-value comparison was made. That part rests only on NOAA's curve and is labelled as our computation.

**What the page may say:**
- "Sound pressure spectral density, dB re 1 µPa²/Hz, computed by Mother Earth from NOAA's calibrated recording using NOAA's calibration curve"; shown for 10–2000 Hz only.
- "Checked against NOAA's published per-minute levels for 10–435 Hz."
- 0–10 Hz and 2000–2500 Hz: "unusable per NOAA".
- "Includes any noise of the recording system and mooring. It is not a separated animal, vessel or environmental sound level."
- Recorder position is not a source position. Never compared with in-air dB.

## 6. Time, geometry and encoding

### 6.1 Time
- **Nominal start.** The first sample is at 11:15:23 UTC, from the file name.
- **Agreement with NOAA, not accuracy.** Shifting the audio against NOAA's minutes gives mean absolute differences of 0.025 dB at 0 s, 0.116/0.119 dB at ∓1 s, 0.50/0.47 dB at ∓5 s and 3.5 dB at ∓60 s. So the filename timeline agrees with NOAA's minute product. Both may share the recorder's clock and any drift, which NOAA's own guidance discusses. **Absolute UTC accuracy is not established**, and no investigation is proposed for this bounded view.
- **Clip time is exact.** Time within the clip is set by sample count: sample n is at n / 5000 s.
- **Readout:** "clip time t s" and "nominal UTC 12:06:00 + t, from the source file name"; no "±1 s".

### 6.2 Geometry
- **Analysis windows** (overlapping; not drawn). There are 584 windows of 0.2048 s, hop 0.1024 s. The first spans 0–0.2048 s; the last 59.6992–59.904 s.
- **Display cells (one convention).** Cell k covers its window centre ± half a hop: [0.0512 + 0.1024·k, 0.1536 + 0.1024·k] s.
  - The cells tile 0.0512–59.8528 s without gaps.
  - The regions 0–0.0512 s (leading) and 59.8528–60.000 s (trailing, 0.1472 s) are **drawn empty and read "no spectrogram cell here"**. The audio still plays there.
- **Frequency rows.** There are 407 rows, centres 14.6484–1997.0703 Hz, each 4.8828 Hz wide, with edges at centre ± 2.4414 Hz.
  - Covered: 12.2070–1999.5117 Hz.
  - Not covered: 10–12.2070 Hz and 1999.5117–2000 Hz, drawn empty with the same "no cell" readout.
  - On a log axis, each row is drawn between log(lower edge) and log(upper edge), so row heights differ. Rows are never stretched evenly.
- **Cursor:** x = clip time mapped through the same time-to-pixel function as the cells.

### 6.3 Encoding (one unsigned byte per cell, 8-bit greyscale PNG)

| Code | Meaning | Readout |
|---|---|---|
| 0 | masked or unavailable | "no value (masked per NOAA)" |
| 1 | below scale (< 39.75 dB) | "below 40.0 dB" |
| 2–162 | 40.0–120.0 dB in 0.5 dB steps: value = 40.0 + 0.5 × (code − 2) | "≈ X.X dB (0.5 dB steps)" |
| 163–254 | not used; any such code refuses the asset | — |
| 255 | above scale (≥ 120.25 dB) | "above 120.0 dB" |

- **Rounding:** to the nearest 0.5 dB, halves upward (floor(x/0.5 + 0.5)).
- **Orientation:** row 0 is the highest-frequency bin; column 0 is the earliest cell.
- **Precision:** readouts never print finer than 0.5 dB.
- **Measured on the clip:** 234,674 valid, 3,014 below scale (1.27 %), 0 above, 0 masked (masked bands lie outside the grid's rows). Round-trip error ≤ 0.25 dB for every valid cell. PNG 168,305 B in this environment.
- The builder and UI tests must check each state distinctly and the numeric round trip at fixed cells.

## 7. Rights, access and credit

- **Access.**
  - Anonymous HTTPS for objects (`https://storage.googleapis.com/noaa-passive-bioacoustic/<path>`) and listings (`…/storage/v1/b/noaa-passive-bioacoustic/o?prefix=…`). No account, key, token, fee or quota was met.
  - The session container could not reach the host (egress allow-list); the browser pane could.
- **NOAA PAD Open Data Policy** (in "Fair Use of NOAA's Passive Acoustic Data, Algorithms and Documentation", read in full, retained):
  - NCEI is NOAA's official distribution point, under the U.S. open-data memoranda.
  - "In line with these policies, the PAD are nonproprietary, publicly available, and with no restrictions placed upon their use."
  - PAD covers recordings, algorithms, metadata and documentation.
  - It encourages responsible use and the use of each project's data citation.
  - It encourages contacting the point of contact to coordinate. That is encouragement, not a precondition. **No permission email is required or proposed** for this attributed replay.
  - It lists six areas for caution. Three bear on us:
    - (1) non-calibrated data for sound levels (we use NOAA's calibration and say so);
    - (2) effort calculations ignoring missing, masked or duty-cycled recordings (not applicable to one clip; gaps are named);
    - (3) noise metrics that ignore recording-system or platform self-noise (stated as a limit on the page).
    
    Items (4)–(6), on auto-detection and localisation, are outside this scope: no detection, classification or localisation is proposed.
  - **This is not a Creative Commons licence**, and none is claimed.
- **Dataset terms** (both NCEI landing pages, read 1 Dec): "Use liability" and "Distribution liability" disclaimers, and the requested citation. The raw page adds that a resource "may not be available for up to one year after initial collection".
- **Proposed REGISTER commercial-use line:** "Yes per NOAA's PAD Open Data Policy ('nonproprietary, publicly available, and with no restrictions placed upon their use'); not a Creative Commons licence; NCEI liability disclaimers apply; citation given as requested; derivative labelled as Mother Earth's; no endorsement implied." The review cadence is yearly, with the last-checked date kept.
- **Serving a derivative:** a 60 s lossless excerpt and our spectrogram grid. Each says it is Mother Earth's excerpt or computation, names the source file with its sha256 and cites the DOI. The full file is never rehosted, and visitors never fetch NOAA's bucket.
- **Credit (verbatim citations):**
  - Raw (shown on the page): "NOAA OAR Pacific Marine Environmental Laboratory, National Marine Fisheries Service, NOS Office of National Marine Sanctuaries, and DOI NPS Natural Resource Stewardship and Science Directorate. 2014. NOAA Ocean Noise Reference Station Network Raw Passive Acoustic Data. NOAA National Centers for Environmental Information. https://doi.org/10.7289/V5M32T0D [access date]"
  - HMD (the comparison; on the Sources page): the 2023 citation with DOI 10.25921/tr4q-xa94.
- **Personal data:** none from the metadata files goes into the repo or onto the page.
- **Not used:** ONC (account and token needed; a separate action); SanctSound and SoundCoop (not assessed further).

## 8. Proposed first chunk (for a later build go; nothing is authorised yet)

### 8.1 What the section shows
- One observation panel under "4. Underwater sound" on `signals.html`. Only a small shell is in the page; everything else loads when the visitor opens it.
- A record card:
  - station; nominal depth; position with the spread; deployment; file;
  - nominal UTC interval "from the source file name; absolute accuracy not established";
  - sample rate; the calibration statement in §5's wording; quality bands; the self-noise limit;
  - credit; "Historical recording, not live".
- A spectrogram, 10–2000 Hz, on the §6.2 geometry and §6.3 states:
  - a fixed colour scale with a colour bar and distinct below-scale, above-scale and no-cell states;
  - "computed by Mother Earth".
- One player (Play/Stop, volume) and a playback cursor.
- A selected time–frequency readout, keyboard and pointer: clip time, nominal UTC, row frequency range, level or state. It is the accessible equivalent of the picture.
- A text summary table of the 1 s maxima (time, frequency range, level). Labelled as a summary, not every spectral detail.
- "Repeated downward-sweeping tones near 300–1,200 Hz; source not identified." No species, vessel or source names.

### 8.2 Data path (builder, run once, offline)
`phase1/signals/build_sound.py` (new, strict).
- **Pins:** it pins every input it depends on: the FLAC, the MANTA sheet, the HMD CSV row source and the HMD metadata.
- **Checks before writing:**
  - STREAMINFO MD5, 5000 Hz, one channel;
  - NOAA's method phrases and quality bands (as the check script does);
  - the clip-minute consistency gate: median |Δ| ≤ 0.05 dB and worst ≤ 0.1 dB against the HMD row, 10–435 Hz.
- **Outputs:**
  - `assets/signals/sound/nrs11-20201115T120600Z-60s-R1.flac`, the lossless excerpt, with its PCM sha256;
  - `…-grid-R1.png`, encoded per §6.3, with its sha256 and decoded-value round trip checked;
  - `SOURCE.json`, the record: all contract fields, both DOIs, the policy line, consistency results, hashes and limits. It is served as a file but never fetched by the page.
- `--check` reproduces all three byte for byte **in the recorded frozen build environment**.
- **Refuses on** any mismatch, a code in 163–254, a non-finite value, or a clip outside the file.

### 8.3 Page code and loading
- **`signals.html`:** a section-4 shell only (heading, catalogue state, an "Open" control, the static record card text). Proposed budget ≤ 2,500 B added to the page.
- **`signals-sound.js`:** loaded **only when section 4 is opened**, by inserting a script element with a pinned URL. Display metadata (geometry, encoding table, pinned sha256 of the FLAC and the PNG, credit) is **embedded in the module**, so there is no metadata request.
- **One load generation covers everything.** Module load → fetch FLAC and PNG in parallel → sha256 of both → PNG decode and code validation → audio element ready (`canplay`) → commit. It runs under one terminal-fail rule, one absolute deadline (proposed 20 s from Open) and one generation number.
  - Any failure, or the deadline, retires the generation. Both sibling fetches are aborted, object URLs are revoked, the audio element is released (`src` removed, `load()`), and the panel shows one failure state with Retry.
  - A late completion from a retired generation is ignored.
  - Retry starts a new generation.
- **If audio alone fails to decode or play:** the spectrogram, readout and table stay, and the player says "Audio unavailable in this browser". That is a defined state, not a partial panel.
- **Playback:** one `<audio>` element from a blob URL of the verified FLAC bytes. The browser resamples to the output rate; no Web Audio graph in the first chunk (D5).
  - The cursor uses `requestAnimationFrame` **only while playing**.
  - Pause or end stops it, and so does Stop (which resets to 0) or `visibilitychange` to hidden; playback pauses when the page is hidden and does not resume by itself.
  - With reduced motion, the cursor moves in 1 s steps.
- **On leaving the panel or page:** stop, revoke URLs, release the audio.

### 8.4 What it will not do
- No detection, classification, species or vessel naming, localisation or population inference.
- No sound above 2,500 Hz.
- No in-air dB comparison.
- No autoplay or second player.
- No hub, collector, or fetch of NOAA from the page.

## 9. Playback contract

1. **Start and controls.** User-start only, one player, Play/Stop and volume, keyboard-operable with visible focus.
2. **Labels.** "Original recording, original speed, recorded digital level". Possible transforms are separate decisions (D5):
   - **level gain** (about +15.7 dB to a −1 dBFS peak), labelled "played N dB louder than recorded";
   - **×4 speed-up**, with original and playback times and frequencies shown (proposed: not in the first chunk).
3. **Volume is not sound pressure.** The volume control and the visitor's device set loudness. Playback does not reproduce the underwater sound pressure, and the calibrated units belong to the picture only. The page says so in one line.
4. **Speakers.** Small speakers reproduce little below roughly 100–150 Hz (general knowledge, not measured here); headphones help. Nothing above 2,500 Hz exists in the recording.
5. **Hidden page and no hearing.** Hiding the page pauses playback, with no auto-resume. Without hearing, the readout and summary table carry the content; the player is optional.
6. **Evidence at preview (desktop, real browser, not stubbed):** load, play, pause, seek, end and cursor position against `currentTime` in Chrome and one other desktop engine. FLAC playback support is checked there.
   - If FLAC fails in a supported desktop browser, the fallback is WAV (600,044 B). That is a budget change for Chad to approve, never an assumption.
   - Real-device, Safari/iOS unlock and screen-reader checks stay explicitly unverified until a real-device check, as with section 3.

## 10. Costs and budgets (1 KB = 1000 B)

| Resource | When | Measured / budget |
|---|---|---|
| `signals.html` addition (section-4 shell) | initial page load | budget ≤ 2,500 B |
| `signals-sound.js` | on Open; request 1 | **estimate** 15,000–25,000 B; budget ≤ 25,000 B uncompressed |
| FLAC excerpt | on Open; request 2 | **measured** 344,241 B (lossless; this environment's libFLAC via libsndfile 1.2.2) |
| Spectrogram PNG | on Open; request 3 | **measured** 168,305 B (this environment's zlib); budget ≤ 172,000 B |
| `SOURCE.json` | never fetched by the page | record only; ~5,000–8,000 B (estimate) |
| **Optional total** | on Open | **3 requests, ≤ 541,241 B** |
| Other pages, and `signals.html` beyond the shell | — | unchanged |
| Third-party requests | — | none |
| Acquisition (one time, Chad's Mac) | done | 85,389,473 B, eight files |

Not measured: decode and draw time of the 584 × 407 canvas (one pass on Open; no idle loop), and the served transfer encoding on GitHub Pages (FLAC and PNG are already compressed). Frozen-build byte identity is recorded at build time.

## 11. Build and acceptance plan (bounded; for a later build go)

| Part | File(s) | Checks |
|---|---|---|
| Builder | `phase1/signals/build_sound.py` | `--check` byte reproduction in the recorded environment. Each refusal in §8.2 is proven by a deliberate break: wrong hash on each pinned input, wrong rate, two channels, MD5 mismatch, out-of-file clip, consistency gate failing, a code in 163–254, a non-finite value. |
| Builder tests | `phase1/signals/test_build_sound.py` | Independent expectations from this assessment (300,000 samples; PCM sha256; 584 × 407; state counts; round trip ≤ 0.25 dB; max cell; clip-minute consistency). **Independent reference values at fixed cells across the whole 10–2000 Hz range**, computed by a second method (NumPy FFT, as GPT did), with a stated residual bound. Not medians alone. |
| Assets | `assets/signals/sound/` | Pinned sha256 values embedded in the module |
| Page | `signals.html` (shell; catalogue entry becomes live), `signals-sound.js` (new), `signals.css` | Section 3 behaviour and suite unchanged |
| UI tests | `phase1/signals-sound-ui.test.cjs` (new) | See the list below; a deliberate break for each case. |
| Real-browser preview evidence | desktop Chrome plus one other engine | Real FLAC load, play, pause, seek, end; cursor against `currentTime`; recorded, not stubbed |
| Shared | `signals-nav`, section 3 suites, Animals pins | Serial runs; baseline exceptions as in the handover §8 |
| Sources and records | `sources.html#signals-sound`, REGISTER (§7 line), STATUS, START-HERE | Raw and HMD credits; derivative and no-endorsement wording |
| Release evidence | new served manifest and pinned verifier | Initial transfer measured; the three optional requests only on Open; encoding measured live |

**UI test cases (`phase1/signals-sound-ui.test.cjs`):**
- Nothing fetched, and the module not loaded, until Open.
- Each failure leaves no partial panel and offers one Retry:
  - module load failure;
  - each fetch failing;
  - a stalled body;
  - the absolute deadline;
  - wrong hash (FLAC, PNG);
  - PNG decode failure;
  - an invalid code;
  - metadata or schema mismatch inside the module;
  - audio decode failure and stalled `canplay`.
- Audio-only failure gives the defined "audio unavailable" state with the picture kept.
- Timing and cleanup:
  - retry during a late completion; a late sibling after failure;
  - object URLs revoked and audio released on failure, leave and Retry.
- Playback controls: no autoplay; one player; Stop resets.
- The cursor follows playback, with rAF only while playing; playback pauses when hidden; reduced motion.
- Geometry and readout:
  - leading and trailing no-cell readouts;
  - uncovered frequency strips;
  - log-axis rows on real edges;
  - each code state read correctly.
- Accessibility and layout:
  - keyboard readout equivalent;
  - widths 360–1365 px;
  - text alternative without canvas or audio.

Path, as for every chunk: this assessment → GPT recheck → Chad's go → branch preview → GPT → RC → Chad's own Approve line → release → records. Passing it approves nothing else.

## 12. Decisions for Chad (after GPT's recheck)

- **D1 Source and deployment:** NRS11 2019–2021 through NOAA's anonymous bucket (recommended by Claude and GPT), or another NRS or SanctSound deployment assessed the same way.
- **D2 Clip:** nominal 15 Nov 2020 12:06:00–12:07:00 UTC, 60 s (recommended), or 30 s (about half the bytes), or another interval checked the same way.
- **D3 Frequency axis:** log 10–2000 Hz on real bin edges (recommended), or linear. Both are feasible under §6.2.
- **D4 Colour scale:** fixed 40–120 dB re 1 µPa²/Hz, 0.5 dB steps, with the §6.3 states (recommended by Claude and GPT), or per-clip automatic, which must then be visible.
- **D5 Playback:** original speed and recorded digital level only (recommended by Claude and GPT), or add a labelled level gain, or also a labelled ×4 speed-up (better as its own later step).
- **D6 Code placement:** a separate, lazily loaded `signals-sound.js` (recommended by Claude and GPT), or extend `signals.js`.
- **D7 Audio format:** FLAC (recommended), conditional on real desktop playback at preview; a WAV fallback only as an explicit budget change.
- **D8 Text alternative:** the 1 s maxima summary table plus the keyboard readout (recommended), or a full minute-mean spectrum table as well.

## 13. Open items (carried, not resolved)

- **Navy redactions:** how they appear is undocumented in what was read, and the simple tests do not rule them out. The two 59 s-effort minutes (11:19, 14:23) are unexplained; the worst residual falls in 14:23.
- **Residuals:** small residuals beyond ±0.05 dB (0.81 % of bin-minutes), unexplained. The 119 vs 120 windows and the boundary treatment are not reproduced.
- **Calibration and metadata:**
  - absolute calibration accuracy is NOAA's, and not independently established;
  - the CAL_DATE 2010-01-01 conflict;
  - the deployment text file's +12 dB note is unexplained;
  - the position spread (~1.8 km);
  - the MANTA sheet's AnalysisStartDate 2021-01-01, although HMD data exist from 23 Oct 2019;
  - overlapping quality bands as printed (0–2000 Good, 0–10 Unusable).
- **Absolute UTC accuracy** is not established.
- **Above 435 Hz:** no provider-value comparison.
- **Elsewhere in the file:** the square-edged low-frequency bursts, cause not established, are not in the clip.
- **Unmeasured:** browser FLAC playback, iOS unlock, cursor drift, decode/draw time, served encoding, real-device and screen-reader behaviour.
- **Between files:** 6–12 s gaps (not relevant to a 60 s clip inside one file).
- **CDIP (section 3, D9):** reachable through a Netherlands VPN on 1 Dec; the cause of the earlier refusal is unestablished; parked, not a dependency (STATUS 1 Dec).
