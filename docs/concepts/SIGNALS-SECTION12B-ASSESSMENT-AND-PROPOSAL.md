# SIGNALS section 12B, Gravitational waves: assessment and bounded proposal (rev 1, for GPT's review)

5 Dec 2026 · Claude · docs only. No build, no page or hub change, no account, no provider correspondence, no production action. Times are UTC clock readings from tool output unless labelled (SAST = UTC + 2). **Section 12A (radio astronomy) is separate and not assessed here.**

- **Chad's go (5 Dec):** "Go: SIGNALS §12B gravitational waves, bounded docs-only assessment … one short historical GW150914 example, assessing detector strain, a spectrogram and explicitly processed audio. GPT reviews the assessment before any feature build. Section 12A remains separate." It names the three GWOSC starting routes, asks for the unmaintained worked example to be recorded and its maintained replacement followed, asks for current products, versions, rights and acknowledgement to be verified rather than inherited, and authorises a bounded source sample announced in advance (filenames, purpose, sizes). No account, correspondence, purchase, hardware change, collector, hub change, merge or deployment.
- **Orientation reused (not repeated):** main `8f9369f`; live manifest `3eef34aa…c8a4` manifest_ok true, 145/145 (4 Dec 18:49:33–18:50:30 UTC); hub 0.6.25 (18:50:55 UTC); hub observations (opensky-bbox, history:drifter-fixes, firms:recovery, ships "down") left uninvestigated.
- **Evidence folder:** `reviews/evidence/2026-12-05-signals-gw-assessment/`:
  - `assess_gw150914.py` (20,736 B, `d2658896…bf35`): reads the retained files, runs the proposed processing, cross-checks it against LIGO's published Figure 1 data and writes the results and candidate derivatives. Deterministic: a second run gave identical bytes for the results JSON, the FLACs and the grid PNGs.
  - `gw-assessment-results.json` (12,906 B, `acf8178d…d2d5`): its output (numpy 2.5.3, scipy 1.18.1, h5py 3.16.0).
  - `gwosc-api-evidence-2026-12-05.json` (76,323 B, `154593d3…ec68`): 44 GWOSC API, event-API and md5 responses captured byte for byte, with fetch times and per-response hashes (03:53:42–03:54:22 UTC).
  - `acquisition-and-retrieval.json` (`e3ef049b…90cd`): every source file, URL, size, sha256, role and the save/hash trail.
- **Mac review packet (not in the repo):** `~/Documents/Mother Earth/_review/signals-gw-assessment/` holds the check figure and the candidate derivatives (grid PNGs and the four audio candidates) for GPT to look at and Chad to listen to.

## 0. Bottom line

- **Feasible, small, anonymous, CC BY 4.0.** GWOSC's API v2 is public, needs no authentication and allows browser (CORS) access; its data are licensed CC BY 4.0 with a stated acknowledgement. Strain files are released after processing and embargo: **this is a historical replay, not a live signal.**
- **Product chosen:** the **GWTC-1-confident event version (GW150914-v3) strain release**, DOI 10.7935/82H3-HH23 (GWOSC, 2018): `H-H1_GWOSC_4KHZ_R1-1126259447-32.hdf5` and `L-L1_GWOSC_4KHZ_R1-1126259447-32.hdf5`: 32 s at 4096 Hz, dimensionless strain, from GPS 1126259447 (2015-09-14 09:50:30 UTC). These are the only GW150914 strain files the API v2 links to an event version (§3.2).
- **Quality and injections over the whole 32 s and the surrounding 4096 s:** no gaps (0 NaN), every data-quality category passes (DQ mask 127 every second), **no transient hardware injection** in either detector; **continuous-wave (pulsar) hardware injections are active in L1 throughout** (injection mask 23; GWOSC: too small to detect in ≤ 4096 s).
- **Cross-checks passed:**
  - GWTC-1 R1 equals the 2016 event-page V2 release (calibration C02) to within 6.5 × 10⁻¹¹ of the noise level, same sample alignment. Both V2 files match GWOSC's published md5s.
  - The 32 s files are bit-identical to the matching slice of the 4096 s files.
  - GPS→UTC: GPS − UTC = 17 s; peak reference 1126259462.4 = 09:50:45.4 UTC (astropy and the files' own UTC start strings agree).
  - **My processing reproduces LIGO's published Figure 1 data**: H1 correlation 0.987, amplitude ratio 0.96; L1 0.943, 1.06.
  - The signal arrives at L1 first: best H1/L1 alignment **+7.3 ms with sign inversion** (paper: 6.9 +0.5/−0.4 ms, inverted for the detectors' relative orientation).
- **Noise estimate:** the maintained guide uses a Welch average over 1024 s. Using only the 32 s files (event excluded) changes the processed waveform little (correlation 0.991/0.992, amplitude +5%), but single frequency bins scatter (5th–95th percentile 0.50–1.68 of the 1024 s estimate). **Recommended: the 1024 s estimate, computed offline at build time from the retained 4096 s files** (never served).
- **Proposal (for a later build go; nothing is built):** one 12B panel with H1 and L1 shown together:
  - **filtered strain** in units of 10⁻²¹ (measured, processed), with an optional, off-by-default **model** overlay (LIGO's Figure 1 numerical-relativity waveform), drawn distinctly;
  - **whitened strain** in units of the off-source noise σ (processed), with the paper's 6.9 ms shift and inversion as a labelled option;
  - a **whitened spectrogram** on a fixed scale;
  - **user-started audio** of the whitened, band-passed detector strain, clearly labelled as a rendering of strain, **not** a sound recording;
  - text and table alternatives throughout;
  - sky location as **text only** (an arc, mostly southern sky; about 600 deg² in 2016, 250 deg² in GWTC-2.1), with no map marker.
- **Measured cost of the candidate package:** about 20 KB of series data, two grid PNGs (9,639 + 9,252 B), audio 10.9–15.7 KB per clip. Estimated first open ≈ 60 KB without audio and ≈ 113 KB with four clips.

## 1. What was done, by evidence level

| Level | What |
|---|---|
| Documentation read (browser pane, page text) | Master spec §12B, its GWOSC access-audit row, the shared implementation contract and the chunk order; `SIGNALS-SCOPE-AND-SEQUENCE.md`; handover after section 9; checklist rev 58.<br>GWOSC **API page** (incl. all FAQ answers), **acknowledgement** page (CC BY 4.0, citation and acknowledgement text), **data usage notes** ("yellow box"), **technical details** (DQ and injection bits, spectral lines, < 10 Hz, calibration uncertainty, V2 = C02, decimation), **O1 release** page (O1 4 kHz and 16 kHz both C02), **GW150914 event page** (strain table and sizes, Fig. 1 data, NR waveform note, sky maps, audio), the **GWTC-1 v3** and **GWTC-2.1 v4** event pages, the **tutorials** page.<br>The **old worked example** `GW150914_tutorial.html` in full (§3.4). |
| Full text read (arXiv PDF text, relevant sections) | Abbott et al. 2016, *Observation of gravitational waves from a binary black hole merger*, PRL 116, 061102 (arXiv:1602.03837): Fig. 1 caption, calibration and localisation paragraphs.<br>Abbott et al. 2016, *Localization and broadband follow-up of GW150914*, ApJL 826 L13 (arXiv:1602.08492): sky-map section.<br>Abbott et al. 2020, *A guide to LIGO–Virgo detector noise and extraction of transient gravitational-wave signals*, CQG 37 055002 (arXiv:1908.11170): §4.1 and the Fig. 3 processing description.<br>GWOSC `Data_Guide` notebook (`Guide_Notebook.ipynb`, 537,498 B, `05c9f982…04f9`, raw GitHub master, read 5 Dec). |
| Responses read (metadata) | API v2 (runs, events, event-versions v3/v4, strain-files, timelines and all 24 segment lists, parameters), event-API JSON v3/v4, DataCite for both DOIs, md5 list; HEAD sizes for every candidate file. All in `gwosc-api-evidence-2026-12-05.json` except DataCite and HEAD (recorded here). |
| Bytes fetched (after the go) | Batch A (10 files, 5,139,285 B) and batch B (2 files, 256,024,189 B), each announced first (§2). |
| Data parsed | All 12 files by `assess_gw150914.py`. |
| Derivatives built (assessment only, Mac review packet) | Grid PNGs, four FLAC candidates, int16 display-series sizing. None is in the repository or on the site. |
| Not done | No account, login, correspondence, 16 kHz data, O1 bulk V1 files, sky-map FITS, posterior samples, calibration-uncertainty files, collector, hub, build, merge or deployment. |

## 2. Retained sample (Mac `_source-data/signals-gw/`)

Every file was fetched in the browser pane with the sha256 computed in the page, saved by Chad, re-hashed on the Mac (`SHA256SUMS-batchA.txt` 10/10, `SHA256SUMS-batchB.txt` 2/2) and again after staging. The L1 GWTC-1 32 s file needed one refetch (the first save produced no file; same bytes and hash the second time).

| ID | File | Role | Bytes | SHA-256 |
|---|---|---|---|---|
| S1 | `H-H1_GWOSC_4KHZ_R1-1126259447-32.hdf5` | Display source H1 | 1,040,781 | `c5ea87be…52a9` |
| S2 | `L-L1_GWOSC_4KHZ_R1-1126259447-32.hdf5` | Display source L1 | 1,007,262 | `9d65bde8…1cc4` |
| C1 | `H-H1_LOSC_4_V2-1126259446-32.hdf5` | Cross-check (2016 V2; md5 `50441a42…1515` = published) | 1,040,592 | `6e6976e9…83f6` |
| C2 | `L-L1_LOSC_4_V2-1126259446-32.hdf5` | Cross-check (md5 `361ae6a0…b0a1` = published) | 1,007,420 | `56706e68…7189` |
| F1–F6 | `fig1-{observed,waveform,residual}-{H,L}.txt` | LIGO's published Fig. 1 data: processing check and model candidate | 173,766–173,974 each | see `acquisition-and-retrieval.json` |
| N1 | `H-H1_GWOSC_4KHZ_R1-1126257415-4096.hdf5` | 1024 s noise estimate (never served) | 130,158,262 | `8ef8b762…0a27` |
| N2 | `L-L1_GWOSC_4KHZ_R1-1126257415-4096.hdf5` | 1024 s noise estimate (never served) | 125,865,927 | `bdd2dca2…ebf4` |

## 3. Source, version, access and rights (checked 5 Dec 2026)

### 3.1 Access

- GWOSC API v2: public, read-only (GET), **no authentication**, CORS allowed, JSON with pagination (`next`, `results_count`, …) and throttling (advice: 300–500 ms between requests on HTTP 429). API v1 is deprecated and runs "at least until the release of O4c data"; nothing here depends on v1.
- **The spec's access finding still holds**, re-verified rather than inherited: no authentication, CORS, CC BY 4.0. GWOSC's FAQ says strain files become public only after a run ends and its embargo period passes, and that the API offers no webhooks or real-time updates.
- All fetches came from the browser pane. **The container's shell cannot reach gwosc.org** (agent proxy allowlist, HTTP 403 at CONNECT). That is a workspace restriction, not a regional block; no VPN was needed.

### 3.2 Event versions and strain products

GW150914 (`/api/v2/events/GW150914`, run O1, GraceDB G184098) has four event versions:

| Version | Catalogue | DOI | Strain files linked |
|---|---|---|---|
| v1, v2 | O1_O2-Preliminary | — | (not used) |
| **v3** | **GWTC-1-confident** | 10.7935/82H3-HH23 (DataCite: "Strain Data Release for GWTC-1 …", GWOSC, 2018) | **24 files**: H1/L1 × {4, 16} kHz × {32 s from 1126259447, 4096 s from 1126257415} × {GWF, HDF5, TXT}, all `GWOSC_*_R1` |
| v4 (current) | GWTC-2.1-confident | 10.7935/qf3a-3z67 | API v2 `strain-files`: **0 results**. The event-API JSON and the HTML page instead list the O1 bulk files `*_LOSC_{4,16}_V1-1126256640-4096` ("Strain files for this version come from the O1 data release … GWTC-1 … used specially prepared strain files"). |

- The 2016 event page (DOI 10.7935/K5MW2F23) still serves its own `*_LOSC_{4,16}_V2-*` files. GWOSC technical details: **V2 uses calibration C02** (V1 used C01) and corrects a ~1 ms time offset in the old 4 kHz V1 event files. The O1 page states that O1 4 kHz and 16 kHz bulk data are both C02.
- **R1 vs V2, measured:** over the 31 s overlap the two releases differ by at most 6.5 × 10⁻³⁰ (H1) and 1.5 × 10⁻²⁹ (L1) strain, i.e. 3.0 × 10⁻¹¹ and 6.5 × 10⁻¹¹ of the noise standard deviation, with the same sample alignment. GWOSC explains differences "at the level of one part in 10⁸" between independently decimated files. **They are the same calibrated (C02) data.**
- **Recommendation (D1):** use the v3 R1 files: the event-version-linked, DOI'd, API-listed product. Interpretive numbers are cited per version (§4.4).

### 3.3 Rights, credit and citation

- GWOSC acknowledgement page: **"Data from this web site are licensed under a Creative Commons Attribution 4.0 International License."** Users are asked to cite one of the open-data papers (for O1: R. Abbott et al., *Open data from the first and second observing runs of Advanced LIGO and Advanced Virgo*, SoftwareX 13 (2021) 100658) and to include GWOSC's acknowledgement paragraph. The paragraph was copied verbatim into the evidence capture; in the UI, Sources would carry it in full.
- The Fig. 1 data (F1–F6) are on the same site (`/GW150914data/P150914/`), so the same licence applies; credit = Abbott et al. 2016, PRL 116, 061102, Fig. 1.
- No commercial restriction (unlike sections 8 and 9). Mother Earth's personal, non-commercial use is not needed as a condition, but it stays true.
- **No contact data** is copied (the GWOSC pages list none that we need).

### 3.4 The old worked example (unmaintained) and its replacement

- `https://gwosc.org/s/events/GW150914/GW150914_tutorial.html` is headed "Last updated July 18, 2017". **It states that it is no longer maintained** and points to a "Binary Black Hole Events tutorial" at `https://losc.ligo.org/tutorials/`.
  - It is Python 2 (`print` statements) and uses `readligo.py`.
  - Its data are `*_LOSC_4_V1-1126259446-32` (C01; V1 4 kHz has the ~1 ms offset).
  - Its processing: a PSD from 32 s with 1 s segments, whitening, a 4th-order Butterworth 20–300 Hz band-pass with `filtfilt`, an L1 shift of 7 ms with inversion, and spectrograms (NFFT fs/8 and fs/16, Blackman, 15/16 overlap).
  - Its WAVs are peak-normalised to 0.9; the "shifted" version is a +400 Hz FFT bin roll.
  - It also uses an NR template (`GW150914_4_NR_waveform.txt`) "not precisely tuned" (event-page revision note, 18 Jul 2017).
- **Followed replacement:** `losc.ligo.org/tutorials/` redirects to **`https://gwosc.org/tutorials/`**. That page no longer lists a "Binary Black Hole Events tutorial". It lists Quickview, Introduction to GWOSC data, the Open Data Workshops and **"Guide to GW detections and noise"**: code from the CQG paper and its notebook `gwosc-tutorial/Data_Guide`, which reproduces the GW150914 processing. **That guide is treated as the maintained reference.** Its method (paper §4.1 and Fig. 3):
  - a Welch average over **1024 s centred on GPS 1126259462**, using 4 s Tukey-windowed chunks spaced 2 s apart;
  - a **Tukey window with 0.5 s roll-off** on the data, then whitening and scaling to unit variance;
  - a **zero-phase eighth-order Butterworth band-pass, 35–350 Hz**, which the paper says is for visualisation only and not used in the collaboration's analyses.
- The notebook itself still downloads the 2016 V2 files from `gw-openscience.org` paths. The method is used here, not those URLs.

### 3.5 Quality and injection flags (file masks and API timelines agree)

- **DQ** (bits DATA, CBC_CAT1–3, BURST_CAT1–3): value **127 every second** in S1, S2, N1 and N2. The API timelines give one segment 1126257415–1126261511 for all 14 DQ flags (H1 and L1).
- **Injections** (bit = 1 means *no* injection: CBC, BURST, DETCHAR, CW, STOCH): **H1 = 31** (none). **L1 = 23**, i.e. `NO_CW_HW_INJ` fails: continuous-wave (pulsar) hardware injections are active in L1 throughout; the API's `L1_NO_CW_HW_INJ` timeline has **0 segments**.
  - GWOSC's technical details say these pulsar injections are probably too weak to detect in released stretches of 32 s to 4096 s.
  - **No transient injection** affects either detector. The UI states the L1 CW injections in Sources and the readout.
- **Gaps:** 0 NaN in all four strain files (32 s and 4096 s); the data are one unbroken segment.
- **Calibration:** below 10 Hz the data are uncalibrated, and GWOSC data are "aggressively high-pass-filtered at 8 Hz", so **DC offsets have no significance**. L1's 32 s file sits entirely below zero (mean −1.05 × 10⁻¹⁸), which is exactly that. The detection paper gives calibration uncertainty < 10% in amplitude and 10° in phase (1σ). The frequency-dependent uncertainty files (DCC T2100313) were **not** downloaded.
- **Spectral lines** found in the 1024 s noise estimate (ratio to running median ≥ 10, 30–360 Hz):
  - H1: 36.0, 36.75, 37.5, 41.0, 60, 120, 180, 299.75, 303.25, 332.0 Hz;
  - L1: 34.75, 35.25, 60, 180, 300, 306.25, 307.5, 315, 330.5, 331.25 Hz;
  - i.e. mains harmonics, calibration lines and others. GWOSC: "not relevant to the detection or analysis of this event".

## 4. What the measurements are

### 4.1 Quantity, sampling and time

- **Strain h(t), dimensionless** (HDF5 `Yunits` empty; `Ylabel` "Strain"): the calibrated, fractional differential arm-length change of each 4 km interferometer, released as a time series. It is **not sound, not pressure, not ground motion**.
- **Sample rate 4096 Hz** (`Xspacing` 2⁻¹² s), 131,072 samples in 32 s. GWOSC decimated it from 16,384 Hz with scipy `decimate` ("zero-phase"); GWOSC notes that 4 kHz data deviate above about 1700 Hz. The proposal uses ≤ 512 Hz.
- **Time:** GPS seconds. **GPS − UTC = 17 s** at the event; file start 1126259447 = 2015-09-14 09:50:30 UTC (astropy, and the file's own `UTCstart`). Reference times:
  - **GPS 1126259462** = **09:50:45 UTC** (paper Fig. 1 zero; guide `time_center`);
  - **GPS 1126259462.4** = 09:50:45.4 UTC (event-version GPS).
  - The Fig. 1 files' time column is in seconds after 1126259462: the best alignment of my processing with them is −33 µs, under a 244 µs sample.
- **Detectors:** LIGO Hanford (H1, Washington) and LIGO Livingston (L1, Louisiana), USA. These are **sensor** locations; the source is not on Earth (§4.3).

### 4.2 What processing reveals (measured on S1/S2 with the N1/N2 noise estimate)

| Check | H1 | L1 |
|---|---|---|
| Raw strain in the 32 s file (min…max) | −7.04 … +7.71 × 10⁻¹⁹ | −1.87 × 10⁻¹⁸ … −4.6 × 10⁻²⁰ (offset below zero; low-frequency, meaningless DC) |
| ASD at 100 Hz / 200 Hz (1024 s Welch) | 8.83 / 7.83 × 10⁻²⁴ Hz⁻¹ᐟ² | 10.21 / 8.33 × 10⁻²⁴ Hz⁻¹ᐟ² |
| Filtered strain vs LIGO Fig. 1 "observed" (35–350 Hz + notches) | correlation **0.987**, amplitude ratio 0.96 | correlation **0.943**, amplitude ratio 1.06 |
| Whitened, band-passed: peak envelope (GPS) | **8.5 σ** at 1126259462.424 | **7.1 σ** at 1126259462.419 |
| Same processing, largest noise excursion in an off-source 8 s stretch (−12 to −4 s) | 4.6 σ | 5.0 σ |
| Whitened spectrogram maximum | 49× average noise power at 96 Hz, GPS …462.416 | 26× at 96 Hz, …462.408 |
| H1 vs L1 alignment (GPS …462.15–462.45) | best match with L1 shifted **+7.3 ms (30 samples) and inverted**, correlation −0.59 | |

- **Honest reading:** the signal is invisible in the raw strain; it appears only after filtering or whitening. In the whitened display the peak (8.5 σ, 7.1 σ) is **not the detection significance**: noise alone reaches about 5 σ in this display, and the published network matched-filter SNR is 24 (PRL) or 26.0 (GWTC-2.1). The UI must not present display σ as significance.
- The Fig. 1 "observed − waveform" equals the published "residual" to within 3.4 × 10⁻⁴ (in units of 10⁻²¹). That confirms the three files are consistent, not that my notch set equals LIGO's.

### 4.3 Sky location (text only)

- With two detectors, the direction is mainly fixed by the arrival-time difference: an **annulus (arc) on the sky**.
- PRL 2016: about **600 deg² (90% credible region)**. ApJL 2016: LALInference 90% region **630 deg²**; all four sky maps favour a long arc mostly in the southern hemisphere, with a shorter part of the same arc near the equator.
- GWTC-1 (v3): 182 deg²; GWTC-2.1 (v4): **250 deg²** (API parameter `sky_area`), i.e. 0.6% of the sky (41,253 deg²).
- **Proposal:** a short text and table, with **no Earth map marker** and no sky map.

### 4.4 Interpretive numbers (per version, cited)

| Quantity | PRL 2016 | GWTC-1 (v3) | GWTC-2.1 (v4, current) |
|---|---|---|---|
| Primary / secondary mass (source frame, M☉, 90%) | 36 +5/−4 / 29 ±4 | 35.6 +4.7/−3.1 / 30.6 +3.0/−4.4 | 34.6 +4.4/−2.6 / 30.0 +2.9/−4.6 |
| Final mass (M☉) | 62 ±4 | 63.1 +3.4/−3.0 | 61.5 +3.4/−2.9 |
| Luminosity distance (Mpc) | 410 +160/−180 | 440 +150/−170 | 470 +140/−160 |
| Network matched-filter SNR | 24 | 24.4 (gstLAL), 23.6 (PyCBC), 25.2 (cWB) | 26.0 +0.1/−0.2 |
| 90% sky area (deg²) | ≈ 600 | 182 | 250 |

- **Recommendation (D10):** cite GWTC-2.1 v4 values as current, labelled with version and date, and keep the PRL values only where they describe Fig. 1 (the 35→150 Hz sweep over 0.2 s, the 6.9 ms offset). Frequency statements are from the paper; the display's own measured peak bin is 96 Hz (16 Hz bins, so ±8 Hz).

## 5. Processing (proposed; all reproduced by `assess_gw150914.py`)

| Step | Setting | Source / reason |
|---|---|---|
| Input | S1, S2 (32 s, 4096 Hz); noise estimate from N1, N2 | §3.2 |
| Noise PSD | Welch over **1024 s centred on GPS 1126259462**, 4 s Tukey(α = 0.25) chunks, 50% overlap (511 averages), one-sided density, no detrend | Guide paper §4.1 (D3) |
| Measured alternative | 32 s with ±2 s around 1126259462.4 excluded: 11 averages. Median ratio to 1024 s: 0.95 (H1), 0.94 (L1); 5th–95th percentile 0.50–1.68. Effect on the whitened display: correlation 0.991/0.992, amplitude +5.3% | Disclosed |
| Taper | Tukey, **0.5 s roll-off** on the 32 s series (α = 1/32) | Guide paper Fig. 3 |
| Whitening | FFT ÷ √(PSD·fs/2), inverse FFT; then band-pass; then ÷ std of the same processed series over −12 to −4 s (off-source) → **units of off-source σ** | Guide paper; normalisation stated in UI |
| Band-pass (whitened and filtered strain) | Butterworth, design order 8, **35–350 Hz**, zero-phase (`sosfiltfilt`) | Guide paper Fig. 3, PRL Fig. 1 |
| Notches (filtered-strain view only) | `iirnotch` Q = 30, zero-phase, at the lines in §3.5, found from the 1024 s PSD (ratio ≥ 10 to a 41-bin running median, 30–360 Hz) | PRL Fig. 1 "band-reject filters"; set derived, not LIGO's own list |
| Detrend / mean | Mean removed before filtering the strain view; DC has no meaning (8 Hz high-pass at source) | GWOSC |
| Edges / excluded intervals | Seconds 0 and 31 of the file show the taper (std 0.80–0.94 of quiet); everything shown or played lies in GPS 1126259460.4–464.4, and the spectrogram's 0.5 s padding in 459.9–463.3 (≥ 12.9 s from either file edge) | Measured |
| Resampling | Display series decimated ×2 to 2048 Hz **after** the 35–350 Hz zero-phase band-pass (≈ −193 dB at 1024 Hz), so nothing aliases; audio and spectrogram stay at 4096 Hz | Measured |
| Spectrogram | Whitened series; STFT **Blackman, 256 samples (1/16 s), 240 overlap (hop 3.9 ms)**, 16 Hz bins, 16–512 Hz, −1.6 to +0.8 s around 09:50:45 UTC; **power ÷ average whitened noise power** (≈ 1 for noise; median 0.64, the χ²₂ median ≈ 0.69 × mean); fixed linear scale 0–25, codes 0 below / 1–254 / 255 above (H1: 39 cells above, L1: 1) | GWOSC tutorial STFT settings; fixed scale (no autoscale) |
| Model | LIGO Fig. 1 NR waveform (F3/F4): already filtered like Fig. 1 by LIGO, 16,384 Hz → 2048 Hz (`resample_poly` 1:8), 0.25–0.46 s; **plotted only on the filtered-strain view, off by default, dashed and labelled "Model"** | PRL Fig. 1 |

## 6. Audio (feasibility and declared transformations)

- **What it is:** a rendering of **detector strain** (dimensionless) as a sound wave. **It is not a microphone recording, and no sound travelled from the black holes**; gravitational waves are not sound and the strain is roughly 10⁻²¹. The text says so beside the player.
- **Candidates built (Mac review packet; sizes measured):**
  - GPS 1126259460.4–464.4 (4 s, the merger near the middle), whitened, band-passed 35–350 Hz, 0.1 s raised-cosine fades;
  - **peak-normalised to 0.9 (−0.9 dBFS)**, so the level is relative only;
  - 4096 Hz, 16-bit FLAC.

| Clip | Transformation | Power band (1–99%) | Bytes |
|---|---|---|---|
| H1 original | none beyond the processing (original speed and pitch) | 42–348 Hz | 10,895 |
| L1 original | same | 38–350 Hz | 12,167 |
| H1 +400 Hz | single-sideband frequency shift +400 Hz (analytic signal): the GWOSC tutorial precedent; timing kept, pitch raised, harmonic ratios changed | 442–748 Hz | 14,124 |
| L1 +400 Hz | same | 438–750 Hz | 15,699 |

- The original-pitch clips sit in 35–350 Hz: audible on headphones, weak on small laptop or phone speakers. The +400 Hz clips are easier to hear but are **transformed**. The player would show original vs playback frequency ("35–350 Hz shifted to 435–750 Hz") and time (unchanged).
- What you hear: whitened noise as hiss, with a short rising "chirp" or "thump" near the middle (≈ 0.2 s).
- **Shared audio contract preserved:**
  - starts only on a user action, one player at a time (`pauseOthers` on `play`, as sections 5 and 6), Stop and volume controls;
  - paused when the page is hidden, released on pagehide;
  - no autoplay or background sound;
  - the table and text carry everything without sound.
- **Open (D6):** whether Chad finds the clips meaningful after listening, which versions to ship, and whether to resample to 8,000 Hz for decoder safety. 4096 Hz FLAC is untested on real Safari or iOS; section 4 used 5,000 Hz.

## 7. Display contract (proposed, for decisions)

### 7.1 What is shown (one 12B panel, loaded only on Open)

1. **Heading and one-line context:** "Historical replay: 14 Sep 2015, 09:50:45 UTC: two LIGO detectors measured the passing gravitational wave GW150914 (released data, not live)."
2. **Filtered strain (default view):** H1 and L1 stacked, shared time axis −0.6 to +0.2 s around 09:50:45 UTC.
   - y in strain × 10⁻²¹ on equal scales;
   - labelled "Measured strain, filtered 35–350 Hz with instrument lines removed".
   - Optional **Model** toggle: the Fig. 1 NR waveform, dashed, a distinct colour, labelled "Model (numerical relativity, from the detection paper)". Never on by default and never drawn on the whitened view.
3. **Whitened view (toggle):** in units of off-source σ, labelled "Processed: whitened (noise flattened) and filtered".
   - Optional "Align L1 to H1 (+6.9 ms, inverted)" as in the paper, labelled.
   - The readout states that this σ is not detection significance.
4. **Spectrogram (H1 or L1 selector):** fixed scale 0–25, colour bar labelled "power ÷ average noise power (whitened)", below/above colours.
5. **Audio:** per §6 (D6).
6. **Readout and table:**
   - keyboard and pointer readout of time (GPS and UTC, ms), value and view;
   - a table of key facts (detectors, product, version, DOI, sample rate, processing, peak times, L1-first 6.9 ms, cited parameters with version);
   - sky text (§4.3).
7. **Sources:** GWOSC (CC BY 4.0, acknowledgement paragraph), both DOIs, the open-data paper, PRL Fig. 1, the guide paper, the L1 CW-injection note, calibration limits.

### 7.2 Separation rules

- **Measured, processed and model are always visually and verbally distinct.** No template is fitted by Mother Earth, and no residual is shown.
- No "live", no "now", no countdown. The time label is the historical UTC time.
- No map marker; no sky map. "Hanford" and "Livingston" are named as detector sites.
- Display σ is never called SNR or significance; SNR values are quoted from the papers with version.

### 7.3 Data, loading and failure contract (same as sections 6–9)

- Separate lazy module `signals-gw.js`, loaded on Open.
- One data JSON `assets/signals/gw/gw150914-R1.json`: metadata, int16 series with stated scales, model, facts.
- Two grid PNGs and the chosen FLACs, all with SRI and size gates.
- **Failure states:**
  - data fetch or parse fails → message and nothing drawn;
  - grid fails → series and table still shown;
  - audio fails → a "sound unavailable" reason with everything else intact;
  - no 2D canvas → table and text only;
  - reduced motion: no animated cursor;
  - hidden → pause; pagehide → release; reopen works.
- **No network call to GWOSC at runtime;** everything is pinned static derivatives.

### 7.4 Validation set for a later build (focused)

- **Builder:**
  - source sha256 pins;
  - 131,072 samples and DQ 127 / injection 31 and 23 asserted;
  - GPS→UTC (17 s);
  - R1 = slice of the 4096 s file;
  - Fig. 1 correlation ≥ 0.9 for both detectors;
  - H1/L1 lag in 6.0–8.0 ms with inversion;
  - peak in 1126259462.40–.44;
  - display window inside the edge-safe interval;
  - spectrogram code counts;
  - deterministic bytes.
- **UI:**
  - measured/processed/model labels present and distinct;
  - model off by default;
  - one-player and user-start rules;
  - σ wording;
  - no map marker;
  - keyboard readout;
  - failure states;
  - Sources text.
- **Targeted breaks proving each new rule bites.** Shared Signals suites only where shared files change. **No Animals checks or pin extensions.**

### 7.5 Caps (proposed; estimates)

| Item | Estimate | Cap |
|---|---|---|
| Data JSON (series ≈ 19.8 KB base64 + metadata) | ≈ 25,000 B | 30,000 B |
| Module `signals-gw.js` | ≈ 16,000 B | 20,000 B |
| Grid PNGs (H1 + L1) | 18,891 B | 24,000 B |
| Audio (four clips, or fewer per D6) | 52,885 B | 60,000 B |
| First open without / with audio | ≈ 60,000 / ≈ 113,000 B | 70,000 / 130,000 B |
| Static `signals.html` growth | ≈ 6,000–8,000 B (section text, Sources) | disclosed at preview |

- Processing cost: the whole assessment script (including reading both 4096 s files) ran in 3.4 s wall time in the container.

## 8. Alternatives considered

| Option | Why not (now) |
|---|---|
| 16 kHz files | Nothing to show above 512 Hz; 4× bytes |
| H1 only | Smaller, but loses the two-site coincidence and the 6.9 ms offset that explain the detection (offered as D2 alternative) |
| PSD from 32 s only | Works (correlation 0.99), but per-bin scatter and departs from the maintained method (offered as D3 alternative) |
| GWOSC's own WAVs or the old tutorial's 20–300 Hz processing | Unmaintained, V1 C01 data, Python 2; our processing follows the maintained guide and is reproducible |
| Q-transform (gwpy) spectrogram | Extra dependency; the STFT is simpler, stated and adequate |
| Sky-map image from FITS | Extra download and processing; risk of reading it as a place; text suffices for a first chunk |
| GWTC-2.1 v4 strain (O1 bulk V1 4096 s) | API v2 lists no strain for v4; the bulk files are larger and were not verified here |
| Live GWOSC API calls from the page | Not needed; the data are historical; static pins avoid dependence and rate limits |

## 9. Bounded build proposal (for a later go; nothing is authorised)

- **Branch `signals-gw-ui`, page only:**
  - builder `phase1/signals/build_gw.py`, derived from `assess_gw150914.py`, reading S1, S2, N1, N2, F3, F4 from the Mac source folder by sha;
  - `assets/signals/gw/` with the JSON, two grid PNGs, the chosen FLACs and `SOURCE.json`;
  - module `signals-gw.js` with SRI;
  - catalogue entry 12B live with **12A still "not yet assessed"**;
  - section text and Sources `#signals-gw`.
- Focused tests and measured sizes, frozen for GPT's preview review. No hub, collector or REGISTER change until the release candidate. No new download.

## 10. Decisions for Chad (recommendations first)

| # | Decision | Recommendation |
|---|---|---|
| D1 | Product and version | GWTC-1 v3 R1, 32 s, 4 kHz, HDF5 (H1 + L1) |
| D2 | Detectors | **Both H1 and L1** (alternative: H1 only) |
| D3 | Noise estimate | **1024 s Welch from the retained 4096 s files, offline at build** (alternative: 32 s off-source) |
| D4 | Views | Filtered strain (default) + whitened toggle + spectrogram; no "raw" plot (the raw values are given as text, to say why filtering is needed) |
| D5 | Model overlay | LIGO Fig. 1 NR waveform, filtered-strain view only, **off by default**, dashed and labelled |
| D6 | Audio | After listening: original pitch for H1 and L1 **plus** +400 Hz versions, labelled as transformed; 4096 Hz or 8,000 Hz resample |
| D7 | Spectrogram | Whitened STFT 1/16 s Blackman, 16–512 Hz, fixed 0–25 scale |
| D8 | Display window | −0.6 to +0.2 s for series; −1.6 to +0.8 s for the spectrogram; 4 s for audio |
| D9 | Caps | As §7.5 |
| D10 | Interpretive numbers | GWTC-2.1 v4 values as current, labelled; PRL values only for Fig. 1 facts |
| D11 | Sky location | Text and table only (arc, mostly southern sky, 600 → 250 deg²); no map marker or sky image |
| D12 | Maintenance | Check GWOSC event versions, strain links, licence and acknowledgement text yearly (REGISTER cadence) and before any rebuild; keep the pinned R1 bytes; a new event version changes nothing until reviewed |

## 11. Open items and limits

- **O1:** calibration uncertainty is quoted (< 10%, 10°, 1σ), not applied or displayed per frequency; the T2100313 files were not fetched.
- **O2:** the notch set is derived from the data by a threshold, not LIGO's own list. The Fig. 1 match is 0.987/0.943, with amplitude within 6%.
- **O3:** L1 CW hardware injections are present (GWOSC: undetectable at this length). This is disclosed, not removed.
- **O4:** GWOSC's event-API HTML shows "UTC Time: 2015-09-14 09:50:44" for GPS 1126259462.4. The conversion here (GPS − UTC = 17 s) gives 09:50:45.4, matching the event page and the PRL. The page uses its own computed value and cites the discrepancy.
- **O5:** API inconsistencies:
  - v4 `strain-files` is empty while the event-API lists O1 bulk files;
  - `/event-versions?name=GW150914` ignored the filter (671 results, paginated).
  - The pins use the v3 URLs directly.
- **O6:** display σ ≠ significance; the whitened peak depends on window, band and PSD choices (H1 8.5 vs 8.4 σ with the 32 s PSD; L1 7.1 vs 7.5 σ).
- **O7:** the O1 bulk V1 files (v4's links) were not compared; R1 = V2 was verified.
- **O8:** the maintained replacement for the old tutorial is inferred from the current tutorials page (the named "Binary Black Hole Events tutorial" is no longer listed). The `Data_Guide` notebook was read at its current master bytes (`05c9f982…04f9`); the GitHub commit could not be pinned (API call failed).
- **O9:** real phones, Safari, screen readers, real bfcache, slow networks and 4096 Hz FLAC decoding are untested.
- **O10:** GWOSC asks for caution with segments shorter than 16 s; nothing here estimates noise from less than 28 s.

## 12. Sources

- GWOSC API and FAQ: https://gwosc.org/api/ · runs: https://gwosc.org/api/v2/runs · event: https://gwosc.org/api/v2/events/GW150914
- GWTC-1 v3 event: https://gwosc.org/eventapi/html/GWTC-1-confident/GW150914/v3/ (DOI https://doi.org/10.7935/82H3-HH23) · GWTC-2.1 v4: https://gwosc.org/eventapi/html/GWTC-2.1-confident/GW150914/v4/ (DOI https://doi.org/10.7935/qf3a-3z67)
- 2016 event release: https://gwosc.org/events/GW150914/ (DOI https://doi.org/10.7935/K5MW2F23); md5 list https://gwosc.org/GW150914data/md5.txt
- Licence and acknowledgement: https://gwosc.org/acknowledgement/ · data usage notes: https://gwosc.org/yellow_box/ · technical details: https://gwosc.org/techdetails/ · O1: https://gwosc.org/O1/
- Old worked example (unmaintained): https://gwosc.org/s/events/GW150914/GW150914_tutorial.html · tutorials: https://gwosc.org/tutorials/ · guide notebook: https://github.com/gwosc-tutorial/Data_Guide
- Abbott et al. 2016, PRL 116, 061102 (arXiv:1602.03837) · Abbott et al. 2016, ApJL 826 L13 (arXiv:1602.08492) · Abbott et al. 2020, CQG 37 055002 (arXiv:1908.11170) · R. Abbott et al. 2021, SoftwareX 13 100658

## 13. Changes

- Rev 1 (5 Dec 2026): first issue for GPT's review.
