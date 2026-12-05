# SIGNALS section 12B, Gravitational waves: assessment and bounded proposal (rev 2: GPT R1–R2 and C1 addressed; for GPT's focused recheck)

5 Dec 2026 · Claude · docs only. No build, no page or hub change, no account, no provider correspondence, no production action. Times are UTC clock readings from tool output unless labelled (SAST = UTC + 2). **Section 12A (radio astronomy) is separate and not assessed here.**

- **Chad's go (5 Dec):** "Go: SIGNALS §12B gravitational waves, bounded docs-only assessment … one short historical GW150914 example, assessing detector strain, a spectrogram and explicitly processed audio. GPT reviews the assessment before any feature build. Section 12A remains separate." It names the three GWOSC starting routes, asks for the unmaintained worked example to be recorded and its maintained replacement followed, asks for current products, versions, rights and acknowledgement to be verified rather than inherited, and authorises a bounded source sample announced in advance (filenames, purpose, sizes). No account, correspondence, purchase, hardware change, collector, hub change, merge or deployment.
- **GPT's review of rev 1 (`49e3f19`), relayed by Chad (5 Dec):** feasibility **PASS**; proposal **REVISE**:
  - **R1:** the proposed waveform window was relative to 09:50:45.0 UTC (T_REF) and so ended at GPS …462.2, before the event (…462.4), both envelope peaks and the whole model;
  - **R2:** make the loading and validation contract (§7.3) concrete for JSON, grids and optional audio;
  - **C1:** wording and records tidies (frequency precision, processing attribution, notch and aliasing wording, rights record, calibration and guide citations).
  - Filed unchanged: `reviews/2026-12-05-signals-section12b-assessment-review-gpt.md` (13,234 B, `6f825b14…7610`, equal to the Mac copy) and `reviews/evidence/2026-12-05-signals-section12b-assessment-review-gpt/SIGNALS-SECTION12B-ASSESSMENT-REVIEW-EVIDENCE-2026-12-05.zip` (335,714 B, `1eb83110…dcb0`); all 19 MANIFEST entries matched by size and sha256.
- **Rev 2 scope:** docs and assessment evidence only. **No new source download** (the retained files were reused), no build, no broad test pack, no Animals checks or pin extensions. Chad's D1–D12 are still open.
- **Orientation reused (not repeated):** main `8f9369f`; live manifest `3eef34aa…c8a4` manifest_ok true, 145/145 (4 Dec 18:49:33–18:50:30 UTC); hub 0.6.25 (18:50:55 UTC); hub observations (opensky-bbox, history:drifter-fixes, firms:recovery, ships "down") left uninvestigated.
- **Evidence folder:** `reviews/evidence/2026-12-05-signals-gw-assessment/`:
  - `assess_gw150914.py` (rev 2: 28,673 B, `8b65af33…430f`): reads the retained files, runs the proposed processing, compares it with LIGO's published Figure 1 data and writes the results and candidate derivatives.
    - `GW_REV=1` reproduces the rev 1 output byte for byte (checked: results JSON, grids and FLACs identical to rev 1).
    - The default (rev 2) adds the T_EVENT-referenced package, its containment assertions and a negative control that applies the rev 1 crop and must fail (§5.1). Two rev 2 runs gave identical results JSON and grids.
  - `gw-assessment-results.json` (12,906 B, `acf8178d…d2d5`): rev 1 output, unchanged (numpy 2.5.3, scipy 1.18.1, h5py 3.16.0).
  - `gw-assessment-results-rev2.json` (15,830 B, `1b49a79b…7f7e`): rev 2 output; the same sections up to the package, plus `rev`, the corrected `package_candidates` and `containment`.
  - `check_figure_rev2.py` (2,049 B, `8dd73398…d9f1`): draws the rev 2 check figure **only from the package arrays** (`package-arrays-rev2.npz`) and the grid PNGs, using the package's own bounds as axis limits. The figure and arrays are in the Mac packet.
  - `gwosc-api-evidence-2026-12-05.json` (76,323 B, `154593d3…ec68`): 44 GWOSC API, event-API and md5 responses captured byte for byte, with fetch times and per-response hashes (03:53:42–03:54:22 UTC).
  - `acquisition-and-retrieval.json` (`e3ef049b…90cd`): every source file, URL, size, sha256, role and the save/hash trail.
- **Mac review packet (not in the repo):**
  - **Rev 2:** `~/Documents/Mother Earth/_review/signals-gw-assessment-rev2/` holds the rev 2 check figure, `package-arrays-rev2.npz`, the grid PNGs and the four audio candidates (grids and audio are byte-identical to rev 1).
  - **Rev 1:** `_review/signals-gw-assessment/` is kept as filed. **Its check figure does not show the rev 1 package window (GPT R1).**

## 0. Bottom line

- **Feasible, small, anonymous, CC BY 4.0.** GWOSC's API v2 is public, needs no authentication and allows browser (CORS) access; its data are licensed CC BY 4.0 with a stated acknowledgement. Strain files are released after processing and embargo: **this is a historical replay, not a live signal.**
- **Product chosen:** the **GWTC-1-confident event version (GW150914-v3) strain release**, DOI 10.7935/82H3-HH23 (GWOSC, 2018): `H-H1_GWOSC_4KHZ_R1-1126259447-32.hdf5` and `L-L1_GWOSC_4KHZ_R1-1126259447-32.hdf5`: 32 s at 4096 Hz, dimensionless strain, from GPS 1126259447 (2015-09-14 09:50:30 UTC). These are the only GW150914 strain files the API v2 links to an event version (§3.2).
- **Quality and injections over the whole 32 s and the surrounding 4096 s:** no gaps (0 NaN), every data-quality category passes (DQ mask 127 every second), **no transient hardware injection** in either detector; **continuous-wave (pulsar) hardware injections are active in L1 throughout** (injection mask 23; GWOSC: too small to detect in ≤ 4096 s).
- **Cross-checks passed:**
  - GWTC-1 R1 equals the 2016 event-page V2 release (calibration C02) to within 6.5 × 10⁻¹¹ of the noise level, same sample alignment. Both V2 files match GWOSC's published md5s.
  - The 32 s files are bit-identical to the matching slice of the 4096 s files.
  - GPS→UTC: GPS − UTC = 17 s; peak reference 1126259462.4 = 09:50:45.4 UTC (astropy and the files' own UTC start strings agree).
  - **My processing agrees closely with LIGO's published Figure 1 traces** (correlation 0.987 H1, 0.943 L1; amplitude ratio 0.96 and 1.06). The filters and outputs are not identical (§5).
  - The signal arrives at L1 first: best H1/L1 alignment **+7.3 ms with sign inversion** (paper: 6.9 +0.5/−0.4 ms, inverted for the detectors' relative orientation).
- **One time reference (rev 2, GPT R1):** every package window is defined relative to **T_EVENT = GPS 1126259462.4 (09:50:45.4 UTC)**:
  - waveform series −0.6 to +0.2 s, i.e. **GPS [1126259461.8, 1126259462.6)**;
  - spectrogram −2.0 to +0.4 s;
  - audio −2.0 to +2.0 s.
  - The event, both envelope peaks and the full model support lie inside the encoded series. The rev 1 crop fails the same check (§5.1).
- **Noise estimate:** the currently linked guide uses a Welch average over 1024 s. Using only the 32 s files (event excluded) changes the processed waveform little (correlation 0.991/0.992, amplitude +5%), but single frequency bins scatter (5th–95th percentile 0.50–1.68 of the 1024 s estimate). **Recommended: the 1024 s estimate, computed offline at build time from the retained 4096 s files** (never served).
- **Proposal (for a later build go; nothing is built):** one 12B panel with H1 and L1 shown together:
  - **filtered strain** in units of 10⁻²¹ (measured data, processed for display), with an optional, off-by-default **model** overlay (LIGO's Figure 1 numerical-relativity waveform), drawn distinctly;
  - **whitened strain** in units of quiet-interval noise σ (processed), with the paper's 6.9 ms shift and inversion as a labelled option;
  - a **whitened spectrogram** on a fixed scale;
  - **user-started audio** of the whitened, band-passed detector strain, clearly labelled as a rendering of strain, **not** a sound recording;
  - text and table alternatives throughout;
  - sky location as **text only** (an arc, mostly southern sky; about 600 deg² in 2016, 250 deg² in GWTC-2.1), with no map marker.
- **Measured cost of the candidate package:** about 20 KB of series data, two grid PNGs (9,639 + 9,252 B), audio 10.9–15.7 KB per clip. Estimated first open ≈ 60 KB; audio is fetched only when a clip is first played (§7.3).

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

- GWOSC acknowledgement page: **"Data from this web site are licensed under a Creative Commons Attribution 4.0 International License."** Users are asked to cite one of the open-data papers (for O1: R. Abbott et al., *Open data from the first and second observing runs of Advanced LIGO and Advanced Virgo*, SoftwareX 13 (2021) 100658) and to include GWOSC's acknowledgement paragraph.
  - **Custody correction (rev 2, GPT C1.4):** rev 1 said the paragraph was copied into the evidence capture. **It was not.** The 44 captured bodies are API and event-API responses and the md5 list; the acknowledgement page was read in the browser pane on 5 Dec (and independently by GPT) but not stored.
  - **Proposed:** the build's `SOURCE.json` and the REGISTER entry carry the paragraph, with a small byte-for-byte snapshot of the acknowledgement page (fetch time and sha256) taken at the build go. No snapshot is taken now, because this revision makes no new acquisition.
  - In the UI, Sources would carry the paragraph in full.
- The Fig. 1 data (F1–F6) are on the same site (`/GW150914data/P150914/`), so the same licence applies; credit = Abbott et al. 2016, PRL 116, 061102, Fig. 1.
- No commercial restriction (section 9's INTERMAGNET data, by contrast, are CC BY-NC 4.0; section 8's Zenodo record is CC BY 4.0 like this). Mother Earth's personal, non-commercial use is not needed as a condition, but it stays true.
- **No contact data** is copied (the GWOSC pages list none that we need).

### 3.4 The old worked example (unmaintained) and its replacement

- `https://gwosc.org/s/events/GW150914/GW150914_tutorial.html` is headed "Last updated July 18, 2017". **It states that it is no longer maintained** and points to a "Binary Black Hole Events tutorial" at `https://losc.ligo.org/tutorials/`.
  - It is Python 2 (`print` statements) and uses `readligo.py`.
  - Its data are `*_LOSC_4_V1-1126259446-32` (C01; V1 4 kHz has the ~1 ms offset).
  - Its processing: a PSD from 32 s with 1 s segments, whitening, a 4th-order Butterworth 20–300 Hz band-pass with `filtfilt`, an L1 shift of 7 ms with inversion, and spectrograms (NFFT fs/8 and fs/16, Blackman, 15/16 overlap).
  - Its WAVs are peak-normalised to 0.9; the "shifted" version is a +400 Hz FFT bin roll.
  - It also uses an NR template (`GW150914_4_NR_waveform.txt`) "not precisely tuned" (event-page revision note, 18 Jul 2017).
- **Followed replacement:** `losc.ligo.org/tutorials/` redirects to **`https://gwosc.org/tutorials/`**. That page no longer lists a "Binary Black Hole Events tutorial". It lists Quickview, Introduction to GWOSC data, the Open Data Workshops and **"Guide to GW detections and noise"**: code from the CQG paper and its notebook `gwosc-tutorial/Data_Guide`, which works through the GW150914 processing. **That guide is used as the reference, because it is the guide the tutorials page currently links.** (Being listed there does not by itself prove a maintenance commitment.) Its method (paper §4.1 and Fig. 3):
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
- **Calibration:** below 10 Hz the data are uncalibrated, and GWOSC data are "aggressively high-pass-filtered at 8 Hz", so **DC offsets have no significance**. L1's 32 s file sits entirely below zero (mean −1.05 × 10⁻¹⁸), which is exactly that. The original discovery paper (PRL 2016) stated calibration uncertainty < 10% in amplitude and 10° in phase (1σ). That is quoted as the paper's statement, not as a newly established, frequency-dependent bound for these R1 products. The frequency-dependent uncertainty files (DCC T2100313) were **not** downloaded.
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
| Filtered strain vs LIGO Fig. 1 "observed" (35–350 Hz + data-derived notches) | correlation **0.987**, amplitude ratio 0.96 (agreement, not identical filters) | correlation **0.943**, amplitude ratio 1.06 |
| Whitened, band-passed: peak envelope (GPS) | **8.5 σ** at 1126259462.424 | **7.1 σ** at 1126259462.419 |
| Same processing, largest noise excursion in the quiet interval (T_EVENT −12 to −4 s) | 4.6 σ | 5.0 σ |
| Whitened spectrogram maximum | 49× average noise power in the STFT bin centred at 96 Hz, column centred at GPS …462.416 | 26×, bin centred at 96 Hz, …462.408 |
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

- **Recommendation (D10):** cite GWTC-2.1 v4 values as current, labelled with version and date, and keep the PRL values only where they describe Fig. 1 (the 35→150 Hz sweep over 0.2 s, the 6.9 ms offset). Frequency statements are from the paper. The display's own maximum is the **STFT bin centred at 96 Hz; the bin spacing is 16 Hz**.
  - Neither number is an uncertainty: the 62.5 ms periodic Blackman window has an equivalent noise bandwidth of **27.63 Hz** (computed in rev 2), and that is not a confidence interval either.
  - The 3.9 ms hop is the column spacing, not the independent time resolution.

## 5. Processing (proposed; adapted from the currently linked guide and paper, with Mother Earth's choices stated; all run by `assess_gw150914.py`)

| Step | Setting | Source / reason |
|---|---|---|
| Input | S1, S2 (32 s, 4096 Hz); noise estimate from N1, N2 | §3.2 |
| Noise PSD | Welch over **1024 s centred on GPS 1126259462**, 4 s Tukey(α = 0.25) chunks, 50% overlap (511 averages), one-sided density, no detrend. **The 1024 s includes the event** (as in the guide); it is not an off-source estimate. | Guide paper §4.1 (D3) |
| Measured alternative | 32 s with ±2 s around 1126259462.4 excluded: 11 averages. Median ratio to 1024 s: 0.95 (H1), 0.94 (L1); 5th–95th percentile 0.50–1.68. Effect on the whitened display: correlation 0.991/0.992, amplitude +5.3% | Disclosed |
| Taper | Tukey, **0.5 s roll-off** on the 32 s series (α = 1/32) | Guide paper Fig. 3 |
| Whitening | FFT ÷ √(PSD·fs/2), inverse FFT; then band-pass; then ÷ std of the same processed series over −12 to −4 s before T_EVENT (a selected quiet interval) → **units of quiet-interval σ** | **Normalisation differs from the guide:** the paper scales the whitened samples to unit variance *before* band-passing; this adds a normalisation of the band-passed series by a chosen quiet interval. A disclosed display choice, stated in the UI. |
| Band-pass (whitened and filtered strain) | Butterworth, design order 8, **35–350 Hz**, zero-phase (`sosfiltfilt`) | Guide paper Fig. 3, PRL Fig. 1 |
| Notches (filtered-strain view only) | `iirnotch` Q = 30, zero-phase, at the **selected narrow spectral peaks** in §3.5, found from the 1024 s PSD (ratio ≥ 10 to a 41-bin running median, 30–360 Hz). They attenuate those peaks; they also affect any signal content at those frequencies. The peaks are not individually identified here. | PRL Fig. 1 used band-reject filters; this set is data-derived, not LIGO's own list |
| Detrend / mean | Mean removed before filtering the strain view; DC has no meaning (8 Hz high-pass at source) | GWOSC |
| Time reference (rev 2) | **One reference for every window: T_EVENT = GPS 1126259462.4.** T_REF = 1126259462.0 is used only to read the Fig. 1 files' time column (seconds after T_REF). | GPT R1 |
| Edges / excluded intervals | Seconds 0 and 31 of the file show the taper (std 0.80–0.94 of quiet); everything shown or played lies in GPS 1126259460.4–464.4, and the spectrogram's 0.5 s padding in 459.9–463.3 (≥ 12.9 s from either file edge; asserted in rev 2) | Measured |
| Resampling | Display series decimated ×2 to 2048 Hz **after** the 35–350 Hz zero-phase band-pass. The design rejects about −193 dB at 1024 Hz, so aliasing is **negligible for this display** (not mathematically zero). Audio and spectrogram stay at 4096 Hz. | Measured |
| Spectrogram | Whitened series; STFT **Blackman, 256 samples (1/16 s), 240 overlap (hop 3.9 ms)**, bin spacing 16 Hz (bin centres 16–512 Hz; ENBW 27.63 Hz), **−2.0 to +0.4 s around T_EVENT** (the same absolute interval as rev 1's "−1.6 to +0.8 s around T_REF"; grids byte-identical); **power ÷ average whitened noise power** (≈ 1 for noise; median 0.64, the χ²₂ median ≈ 0.69 × mean); fixed linear scale 0–25, codes 0 below / 1–254 / 255 above (H1: 39 cells above, L1: 1) | GWOSC tutorial STFT settings; fixed scale (no autoscale) |
| Model | LIGO Fig. 1 NR waveform (F3/F4): already filtered like Fig. 1 by LIGO, 16,384 Hz → 2048 Hz (`resample_poly` 1:8). **Each model keeps its own file time axis** (H1 first sample at GPS 1126259462.2500498, L1 at …462.2500079, spacing 1/2048 s; §5.1), not a nominal +0.25 s. **Plotted only on the filtered-strain view, off by default, dashed and labelled "Model".** | PRL Fig. 1 |

### 5.1 Package windows and containment (rev 2, GPT R1; from `gw-assessment-results-rev2.json`)

| Array | First sample (GPS) | Last sample (GPS) | Spacing | Samples |
|---|---|---|---|---|
| H1 / L1 filtered strain and whitened series (4 arrays) | 1126259461.8000488 | 1126259462.5998535 | 1/2048 s | 1,639 each |
| H1 model | 1126259462.2500498 | 1126259462.4595225 | 1/2048 s | 430 |
| L1 model | 1126259462.2500079 | 1126259462.4599688 | 1/2048 s | 431 |
| Grid columns (H1, L1) | centre 1126259460.4001465 | centre 1126259462.798584 | hop 1/256 s; window 1/16 s | 615 × 32 |
| Audio (four clips) | 1126259460.4 | 1126259464.4 (end) | 1/4096 s | 16,384 |

- **Declared series window** GPS [1126259461.8, 1126259462.6) (T_EVENT −0.6 to +0.2 s).
- **Containment (asserted in the script; a failure stops it):** in both the declared window and the encoded arrays:
  - T_EVENT: inside;
  - both envelope peaks (H1 …462.4243, L1 …462.4187): inside;
  - both models' full support: inside.
  - Both peaks also lie within the spectrogram column span and the audio window. Every window is ≥ 2 s from either file edge (earliest used 1126259459.9, latest 1126259464.4; file 1126259447–479).
- **Negative control:** the rev 1 crop, GPS [1126259461.4, 1126259462.2), **fails all three checks** (event, peaks and model), as required. The script asserts that it fails.
- The rev 2 check figure is drawn only from these arrays and grids, using the package's own bounds as axis limits.
- Package sizes are unchanged by the shift: series base64 4,372 B per array, 19,783 B for all series and both models.

## 6. Audio (feasibility and declared transformations)

- **What it is:** a rendering of **detector strain** (dimensionless) as a sound wave. **It is not a microphone recording, and no sound travelled from the black holes**; gravitational waves are not sound and the strain is roughly 10⁻²¹. The text says so beside the player.
- **Candidates built (Mac review packet; sizes measured):**
  - T_EVENT −2.0 to +2.0 s = GPS 1126259460.4–464.4 (4 s, the merger near the middle), whitened, band-passed 35–350 Hz, 0.1 s raised-cosine fades;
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
2. **Filtered strain (default view):** H1 and L1 stacked, shared time axis **−0.6 to +0.2 s around T_EVENT (09:50:45.4 UTC), GPS [1126259461.8, 1126259462.6)**; the axis and readout show seconds relative to T_EVENT, and UTC to the millisecond.
   - y in strain × 10⁻²¹ on equal scales;
   - labelled "Measured strain, processed for display: filtered 35–350 Hz, with selected narrow spectral peaks attenuated".
   - Optional **Model** toggle: the Fig. 1 NR waveform, dashed, a distinct colour, labelled "Model (numerical relativity, from the detection paper)". Never on by default and never drawn on the whitened view.
3. **Whitened view (toggle):** in units of quiet-interval σ, labelled "Processed: whitened (noise flattened), filtered, scaled to a quiet interval".
   - Optional "Align L1 to H1 (+6.9 ms, inverted)" as in the paper, labelled.
   - The readout states that this σ is not detection significance.
4. **Spectrogram (H1 or L1 selector):** T_EVENT −2.0 to +0.4 s, fixed scale 0–25, colour bar labelled "power ÷ average noise power (whitened)", below/above colours.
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

### 7.3 Data, loading and failure contract (rev 2, GPT R2: the established module contract, adapted to JSON, grids and optional audio)

**Nothing optional loads before Open, and nothing calls GWOSC at runtime;** everything is a pinned static derivative.

- **Assets and pins:**
  - **Module:** `signals-gw.js`, SRI-pinned through the existing loader (as sections 6–9).
  - The module itself pins, for every asset, the **exact byte length and SHA-256**:
    - **data JSON:** `assets/signals/gw/gw150914-R1.json` (series, model, grid and audio metadata, facts);
    - **grids:** `grid-H1.png` and `grid-L1.png`;
    - **audio:** the chosen FLACs (D6).
  - **Integrity of image and audio bytes is checked by the module, not by an `integrity` attribute.** Plain `<img>` and `<audio>` elements don't verify integrity. Every asset is therefore fetched as bytes and checked as below, and only then turned into a `Blob` and object URL for `createImageBitmap` or `<audio>`. Nothing is ever loaded from its network URL directly into an element.
- **Read and check order (every asset):**
  1. **Capped read:** Content-Length (if present) must not exceed the pin, and the streamed total stops the read the moment it would exceed the pin.
  2. **Exact length and SHA-256** (`crypto.subtle.digest`) equal to the pins, **before** any parse or decode.
  3. Parse or decode:
     - JSON → `JSON.parse`;
     - PNG → `createImageBitmap(blob)`, with width and height required to equal the pinned 615 × 32;
     - FLAC → an `<audio>` element on the object URL, with `loadedmetadata` required and duration 4.0 s ± one sample.
  4. **Schema validation** (JSON only; below).
  5. Build and draw.
- **What gates a usable panel:**
  - **Required:** module + data JSON (validated) + the series drawn + the text table.
  - **Reveal** happens only after a hidden, inert build and draw of these succeeds, rechecked against the deadline and generation just before reveal.
  - **Grids** load in parallel under the same generation and deadline but **do not gate reveal**: each is drawn into its own slot when ready. If one is not ready at the deadline, that slot shows a local, retryable timeout. There is never an endless spinner or a ready-looking empty frame.
  - **Audio is not loaded at Open.** A clip is fetched only when the user first presses Play for it, as a **separate audio job** (below). The waveform and table never wait for audio.
- **Lifecycle:**
  - **Generation token:** each Open increments it and every await rechecks it (`alive()`), so late results from an earlier Open are dropped (no late reveal, draw or playback).
  - **One AbortController per Open** owns the JSON and grid requests.
  - **One overall 15 s panel deadline,** set at Open, covers the JSON and grids, and is rechecked before reveal and before each grid draw.
  - **Audio job:** its own AbortController and its own 15 s deadline, started on the Play action and tagged with the current generation. If the generation changes, or the user closes or leaves, the job is aborted and anything it produced is dropped (element removed, URL revoked). Playback starts only if the job is still current when its checks pass. One clip at a time: `pauseOthers` on `play`, as sections 5 and 6.
  - **Leave, close and `pagehide`:** retire the generation, abort the panel controller and any audio job, pause and remove audio elements, revoke every object URL, `close()` every ImageBitmap, clear the canvases, and offer a working Open again. Reopen and Retry work after any of these.
  - Hidden page → audio paused (existing behaviour).
- **Failure classes:**
  - **Terminal, no retry** (the same pinned bytes would fail again; reloading the page checks once more):
    - integrity (overrun, length or hash mismatch) and schema (parse or any validation failure) **for the JSON** → panel message, nothing drawn;
    - integrity or decode/dimension mismatch **for a grid** → local message in that grid slot; the series and table stay;
    - integrity mismatch **for a clip** → local "sound unavailable (integrity)".
    - A clip whose verified bytes this browser can't decode → local "sound unavailable in this browser (decode)" with no retry. That is a browser limitation, not a source fault.
  - **Retryable, with a "Try again" button:**
    - network (fetch error, HTTP error, aborted request) and timeout: panel-level for the JSON, local for a grid or a clip;
    - draw (build or draw threw): panel-level for the series (the text table stays available), local for a grid.
  - **Optional failures stay local:** a grid or audio failure never changes the panel's ready state, never blanks the series, and never leaves a spinner.
- **Schema (data JSON), validated before anything is drawn; no coercion:**
  - **Identity:**
    - `schema` "me-signals-gw-data-1"; `event` "GW150914"; `event_version` "GW150914-v3"; `catalog` "GWTC-1-confident"; `doi` "10.7935/82H3-HH23";
    - `detectors` exactly `["H1","L1"]`;
    - source file names and sha256 equal to the pins (S1, S2, N1, N2, F3, F4);
    - `t_event_gps` 1126259462.4; `gps_minus_utc_s` 17.
  - **Series** (per detector × view `strain_filtered` / `whitened`):
    - `units` exact (`"strain"` / `"quiet-interval sigma"`) and view identity exact;
    - `t0_gps` a finite number equal to the pinned first sample (1126259461.8000488, to 1 µs);
    - `dt_s` exactly 1/2048; `n` a safe integer, exactly 1,639;
    - `scale` finite and > 0; `data` base64 of little-endian int16, whose decoded byte length must equal 2 × `n`.
  - **Model** (per detector): `units` exact; `t0_gps` finite (pinned per detector); `dt_s` 1/2048; `n` 430 (H1) or 431 (L1); the same int16 checks. The model support must lie within the series window. It is attached only to the filtered-strain view.
  - **Grids:**
    - file name, bytes and sha256 equal to the module pins; `rows` 32, `cols` 615 (safe integers);
    - bin centres 16 to 512 Hz with spacing 16;
    - first and last column centre GPS (finite, pinned); `hop_s` 1/256; `window_s` 1/16;
    - code map {0: below, 1–254: linear 0–25, 255: above}, `lo` 0, `hi` 25.
  - **Audio** (per clip): file, bytes, sha256, `rate_hz` 4096 (or 8000 per D6), `samples` (safe integer), `transform` exactly `"none"` or `"ssb+400Hz"`, original and playback bands, start and end GPS.
  - **Containment re-checked in the page:** T_EVENT and the stated peak times lie inside the series window, and every model lies inside it.
  - **Type rules:** `null`, booleans, strings in numeric fields, NaN, Infinity, negative or unsafe counts are rejected, never coerced.
  - **Gaps:** the pinned data are gap-free, so **any gap marker or missing array is a schema failure**; nothing is interpolated or zero-filled.
- **The builder** reads only the retained, sha-checked files; requests nothing; asserts the §7.4 builder checks and §5.1 containment; and fails if its output breaks any schema rule above.
- **No-canvas fallback:** table and text only. **Reduced motion:** no animated play cursor.

### 7.4 Validation set for a later build (focused)

- **Builder:**
  - source sha256 pins;
  - 131,072 samples and DQ 127 / injection 31 and 23 asserted;
  - GPS→UTC (17 s);
  - R1 = slice of the 4096 s file;
  - Fig. 1 correlation ≥ 0.9 for both detectors;
  - H1/L1 lag in 6.0–8.0 ms with inversion;
  - peak in 1126259462.40–.44;
  - **one reference (T_EVENT) for every window; event, both peaks and both models' support inside the encoded series; peaks inside the grid columns and the audio window; and a negative control applying the rev 1 crop that must fail;**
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
- **Loader and schema controls (positive and negative), per asset path (rev 2, GPT R2):**
  - JSON, PNG and FLAC: hash mismatch, length mismatch and streamed overrun → terminal (panel for the JSON, local for the others);
  - PNG wrong dimensions; FLAC undecodable → local terminal;
  - schema: `null` count, string scale, wrong `n`, base64 length ≠ 2n, model outside the window, wrong detector list, gap marker → terminal;
  - network error and timeout → retryable (panel or local);
  - a grid timing out leaves the series ready and the slot retryable;
  - **late results:** a JSON, grid or audio result arriving after close or `pagehide` is dropped (no reveal, no draw, no playback);
  - no false ready state; Reopen and Retry recover.
- **Targeted breaks proving each new rule bites.** Shared Signals suites only where shared files change. **No Animals checks or pin extensions.**

### 7.5 Caps (proposed; estimates)

| Item | Estimate | Cap |
|---|---|---|
| Data JSON (series ≈ 19.8 KB base64 + metadata) | ≈ 25,000 B | 30,000 B |
| Module `signals-gw.js` | ≈ 16,000 B | 20,000 B |
| Grid PNGs (H1 + L1) | 18,891 B | 24,000 B |
| Audio (four clips, or fewer per D6; each fetched only on its first Play) | 52,885 B total; 10,895–15,699 B per clip | 60,000 B total; 20,000 B per clip |
| First open (module + JSON + grids; no audio) | ≈ 60,000 B | 70,000 B |
| Static `signals.html` growth | ≈ 6,000–8,000 B (section text, Sources) | disclosed at preview |

- Processing cost: the whole assessment script (including reading both 4096 s files) ran in 3.4 s wall time in the container.

## 8. Alternatives considered

| Option | Why not (now) |
|---|---|
| 16 kHz files | Nothing to show above 512 Hz; 4× bytes |
| H1 only | Smaller, but loses the two-site coincidence and the 6.9 ms offset that explain the detection (offered as D2 alternative) |
| PSD from 32 s only | Works (correlation 0.99), but per-bin scatter and departs from the guide's method (offered as D3 alternative) |
| GWOSC's own WAVs or the old tutorial's 20–300 Hz processing | Unmaintained, V1 C01 data, Python 2; this processing is adapted from the currently linked guide and is reproducible |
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
| D6 | Audio | After listening: original pitch for H1 and L1 **plus** +400 Hz versions, labelled as transformed; 4096 Hz or 8,000 Hz resample; each clip fetched on its first Play |
| D7 | Spectrogram | Whitened STFT 1/16 s Blackman, 16–512 Hz, fixed 0–25 scale |
| D8 | Display window | One reference, **T_EVENT = GPS 1126259462.4 (09:50:45.4 UTC)**: series −0.6 to +0.2 s (GPS [1126259461.8, 1126259462.6)); spectrogram −2.0 to +0.4 s; audio −2.0 to +2.0 s |
| D9 | Caps | As §7.5 |
| D10 | Interpretive numbers | GWTC-2.1 v4 values as current, labelled; PRL values only for Fig. 1 facts |
| D11 | Sky location | Text and table only (arc, mostly southern sky, 600 → 250 deg²); no map marker or sky image |
| D12 | Maintenance | Check GWOSC event versions, strain links, licence and acknowledgement text yearly (REGISTER cadence) and before any rebuild; keep the pinned R1 bytes; a new event version changes nothing until reviewed |

## 11. Open items and limits

- **O1:** calibration uncertainty is quoted from the discovery paper (< 10%, 10°, 1σ), not established for these products, applied or displayed per frequency; the T2100313 files were not fetched.
- **O2:** the notch set is derived from the data by a threshold, not LIGO's own list, and the peaks are not individually identified. Agreement with Fig. 1 is correlation 0.987/0.943, amplitude within 6%: close agreement, not identical filters or output.
- **O3:** L1 CW hardware injections are present (GWOSC: undetectable at this length). This is disclosed, not removed.
- **O4:** GWOSC's event-API HTML shows "UTC Time: 2015-09-14 09:50:44" for GPS 1126259462.4. The conversion here (GPS − UTC = 17 s) gives 09:50:45.4, matching the event page and the PRL. The page uses its own computed value and cites the discrepancy.
- **O5:** API inconsistencies:
  - v4 `strain-files` is empty while the event-API lists O1 bulk files;
  - `/event-versions?name=GW150914` ignored the filter (671 results, paginated).
  - The pins use the v3 URLs directly.
- **O6:** display σ ≠ significance; the whitened peak depends on window, band and PSD choices (H1 8.5 vs 8.4 σ with the 32 s PSD; L1 7.1 vs 7.5 σ).
- **O7:** the O1 bulk V1 files (v4's links) were not compared; R1 = V2 was verified.
- **O8:** the replacement for the old tutorial is the guide the current tutorials page links (the named "Binary Black Hole Events tutorial" is no longer listed); being listed there is not proof of a maintenance commitment. The `Data_Guide` notebook was read at its current master bytes (`05c9f982…04f9`); the GitHub commit could not be pinned (API call failed).
- **O9:** real phones, Safari, screen readers, real bfcache, slow networks and 4096 Hz FLAC decoding are untested.
- **O10:** GWOSC asks for caution with segments shorter than 16 s; nothing here estimates noise from less than 28 s.
- **O11 (rev 2):** the acknowledgement page was read, not stored (§3.3); a snapshot is proposed for the build go.
- **O12 (rev 2):** GPT independently checked custody, metadata, Fig. 1 text-file consistency, grids and audio headers, but could not rerun the Python DSP pipeline or listen. **The DSP numbers (correlations, PSD comparisons, lag, peaks, audio spectra, containment) are Claude's results**, reproducible with the committed script and the retained files.

## 12. Sources

- GWOSC API and FAQ: https://gwosc.org/api/ · runs: https://gwosc.org/api/v2/runs · event: https://gwosc.org/api/v2/events/GW150914
- GWTC-1 v3 event: https://gwosc.org/eventapi/html/GWTC-1-confident/GW150914/v3/ (DOI https://doi.org/10.7935/82H3-HH23) · GWTC-2.1 v4: https://gwosc.org/eventapi/html/GWTC-2.1-confident/GW150914/v4/ (DOI https://doi.org/10.7935/qf3a-3z67)
- 2016 event release: https://gwosc.org/events/GW150914/ (DOI https://doi.org/10.7935/K5MW2F23); md5 list https://gwosc.org/GW150914data/md5.txt
- Licence and acknowledgement: https://gwosc.org/acknowledgement/ · data usage notes: https://gwosc.org/yellow_box/ · technical details: https://gwosc.org/techdetails/ · O1: https://gwosc.org/O1/
- Old worked example (unmaintained): https://gwosc.org/s/events/GW150914/GW150914_tutorial.html · tutorials: https://gwosc.org/tutorials/ · guide notebook: https://github.com/gwosc-tutorial/Data_Guide
- Abbott et al. 2016, PRL 116, 061102 (arXiv:1602.03837) · Abbott et al. 2016, ApJL 826 L13 (arXiv:1602.08492) · Abbott et al. 2020, CQG 37 055002 (arXiv:1908.11170) · R. Abbott et al. 2021, SoftwareX 13 100658

## 13. Changes

- Rev 1 (5 Dec 2026, commit `49e3f19`): first issue for GPT's review.
- **Rev 2 (5 Dec 2026):** GPT R1 (one T_EVENT reference; corrected package crop; actual model start times; containment assertions and a failing rev 1 negative control; check figure drawn from the package arrays), R2 (concrete loader and schema contract §7.3, controls §7.4) and C1 (frequency-precision wording and ENBW; processing described as adapted, normalisation difference and event-inclusive 1024 s PSD stated; "agreement" not "reproduces"; "selected narrow spectral peaks attenuated"; negligible rather than zero aliasing; section 8 licence comparison removed; acknowledgement custody corrected; calibration quoted as the discovery paper's; guide cited as currently linked). No new source download; rev 1 evidence kept unchanged.
