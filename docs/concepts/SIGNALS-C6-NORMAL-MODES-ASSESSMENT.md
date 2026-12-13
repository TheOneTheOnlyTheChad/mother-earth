# SIGNALS C6: Earth's normal modes (§6) — docs-only assessment and proposal

**Rev 2.1, 13 Dec 2026** (rev 2 plus a dated taper-description correction and the processing evidence, §5.6) · Claude · **docs, frozen analysis choices and a downloader draft, for GPT's focused recheck.** Branch `signals-c6-assessment` (rev 1 at `b9e84b6b`, from main `7c155719f6aee3044830c90d8a32eeb9bcdacc00`). *Status when rev 2 was written (historical):* nothing had been downloaded and the downloader had not been run against EarthScope. **Current status (rev 2.1 note, 13 Dec):** the acquisition, boundary repair and assembly are done and passed GPT's review; real-data processing ran on Chad's Approve line (`reviews/2026-12-13-signals-c6-real-run.md`); no build, merge or deployment. C1 stays protected and unchanged; the C7 pins stay in force; every other SIGNALS item is carried. Times are SAST unless marked UTC (science times are UTC; SAST = UTC + 2).

**Chad's go for rev 1 (13 Dec 2026):** "go ahead with C6's docs-only assessment of Earth's normal modes … This go covers the assessment only: no dataset acquisition, account changes, provider contact, implementation or deployment."

**Chad's instruction for rev 2 (13 Dec 2026, his words):** "I'm going with GPT's recommended direction: Tohoku 2011, II.SUR.00.LHZ, the matched five-day windows, no audio and the proposed page budgets. … Address: R1: source-supported mode matching and qualified detection wording; the Hann width does not bound physical splitting. R2: reconcile inclusive request endpoints with exactly 432,000 retained samples. R3: freeze the complete processing options and correct the decaying-sinusoid amplitude check. Also fix the small factual slips identified in the review. Prepare the downloader now alongside those revisions. Use the local Terminal approach we established for C7: ONE command that runs the complete bounded acquisition sequentially and saves directly into the private Mac source folder. … Keep the fixed acquisition scope, byte ceilings, checkpoints, hashes, intentional repeat and stop-on-failure behavior. Reconcile retained files before resuming; no silent retries, replacements or AWS fallback. Test it offline on the Mac. … This authorizes corrections and downloader preparation. Hold the actual download until the assessment and exact downloader pass review; no preview build or production change."

**GPT's review of rev 1** (REVISE R1–R3, P1; direction supported), filed unchanged: `reviews/2026-12-13-signals-c6-assessment-review-gpt.md` (sha256 `9c374562…bf65`) with `reviews/evidence/2026-12-13-signals-c6-assessment-review-gpt/SIGNALS-C6-ASSESSMENT-REVIEW-EVIDENCE-2026-12-13.zip` (`9da69ed9…52f6`).

## R. Response to GPT's review

| Item | Where | Change in rev 2 |
|---|---|---|
| **R1** Source-supported matching; qualified wording | §4.2–4.4, §5.4, D7, A7, A8 | The ±4.63 µHz tolerance is withdrawn. **Ding & Shen (2013) Tables 1–6 were read directly** (their numbers below; rev 1 had read only the abstract). Each tested region is now a **band from the published singlet extrema plus one Hann half-width each side**, frozen in `phase1/signals/c6-mode-bands.json` before any data exists. Seven bands; the ₃S₁ band contains ₁S₃'s reference and is labelled as an **ambiguous region**; ₀S₅, ₀S₆ are reference lines only (no published singlet table read). Labels: "enhanced peak consistent with …" or "not established by this test"; never "absent", never singlets or splitting. dB, grid, ties, flanks, other-band exclusion and not-evaluable cases are defined. **The local-contrast threshold is raised to 15 dB** after a white-noise calibration showed the rev 1 thresholds would pass noise far too often (§5.4). Synthetic controls are deterministic and include peaks outside the old tolerance, absent and ambiguous cases. |
| **R2** Inclusive endpoints vs 432,000 samples | §2.3, §5.1, §7.1, A2 | The windows are **half-open** [start, start + 120 h). Each waveform request is a 24-h chunk whose inclusive end is **one second before** the next chunk's start (`…T11:59:59`). Original bodies are kept and hashed; samples are then selected by timestamp into the half-open window, with returned versus retained bounds and counts reported. Identical boundary duplicates are dropped and reported; conflicting overlaps or in-window gaps stop the work. Nothing is fabricated or silently merged. |
| **R3** Complete processing; amplitude check | §5.2, A6, A8 | Every step, option and order is frozen, including ObsPy's response-removal taper (kept and disclosed: ObsPy's cosine taper, 2.5 % at each end — corrected in rev 2.1), pre-filter corners **in Hz**, the periodic Hann, the normalisation (sum of the product window) and edge treatment. No step is chosen after inspection. A8 now tests the **window-weighted** amplitude: for ₀S₂'s decay over this window it is **0.6391** of the start amplitude (rev 2 quoted 0.639083, superseded: the current value with ObsPy 1.5.2's actual taper is **0.6390982**, §5.6), recovered exactly on the grid and within −1.0 % at the worst off-grid offset; tolerance ±1.5 %. Counts → units has its own check. |
| **P1** One-command downloader | §7 | `phase1/signals/fetch_c6_earthscope.py` (standard library; Chad's Terminal) with the pinned 16-request list `phase1/signals/c6-acquisition-list.json`. **Day chunks** follow EarthScope's dataselect recommendation (one station, at most 24 h per request) **without widening the acquisition**: the same two windows, aggregate ceiling **lowered** to 6,344,000 B (from 6,491,456 B). Offline self-test **53/53** (cloud workspace and the Mac's Claude VM). Never run against EarthScope. |
| Slip: "three M ≥ 9 events" | §2.1 | Corrected: ComCat lists **two** M ≥ 9 events since 2004 (Sumatra 2004, Tohoku 2011); Kamchatka 2025 is M8.8. |
| Slip: 2025 "same epoch" | §2.5 | Corrected: the 2025 window is in the **post-2020-08-12 epoch**, whose stated instrument and sensitivity match; its full response is not assumed identical. |
| Slip: "weren't there before" | §0, §2.4, §3 | The control window is now described only as a **background comparison**. |
| Slip: "ground acceleration" | §5.2, §3 | Now **response-corrected vertical acceleration**, with its long-period sensitivity to gravity changes, tilt and the environment (pressure, temperature) stated; it is not an isolated displacement measurement. |

## 0. Summary for Chad

- **Chosen direction (Chad, 13 Dec):** the **2011 Tohoku earthquake (M9.1, 11 Mar 2011 05:46:24 UTC)** on **II.SUR.00.LHZ** at Sutherland (STS-1, 1 sample/s), **120 hours from 11 Mar 12:00 UTC**, with a **matched 120-hour background window (3–8 Mar 2011)**, no audio, and the proposed page budgets.
- **What it shows:** a spectrum of Earth's slow mechanical ringing (about 54 min for ₀S₂, the "football" mode; about 20.5 min for ₀S₀, the "breathing" mode), set against a background window. A band is marked only where a **pre-frozen test** finds an enhanced peak consistent with it; elsewhere the page says the test did not establish it.
- **Not Schumann:** mechanical motion of the solid Earth after one earthquake (about 0.3–1 mHz), not electromagnetic waves near 8 Hz (§8), about 25,000 times higher in frequency.
- **Access:** anonymous fdsnws-dataselect, which EarthScope's 2 Dec notice keeps open after 15 Dec at up to 1 GB a day per IP. Untested in its post-15-Dec state; re-read before the run; Chad's free account only after a recorded authentication refusal. No AWS fallback.
- **Download:** **one Terminal command** runs 16 pinned requests one at a time (5 event days, 1 response, 5 background days, 5 repeated event days), straight into the private Mac folder. Expected about **1.98–3.97 MB (estimates)**, hard ceiling **6,344,000 B**.
- **Decisions:** D1–D6, D9–D11 are settled by Chad's 13 Dec instruction; D7 (the test), D8 (bands), D12 (gaps) and D13 (the downloader) are frozen here for GPT's recheck (§9).

## 1. What C6 adds, and what it must not claim

The plan's §C6 (rev 1.92) asks for "one long-period spectrum showing the normal-mode peaks (for example ₀S₂ and ₀S₃) from several days of LHZ data", with mode identifications cited to a published table, the processing window stated, and no prediction claims. The master spec §6 says normal modes can be "a later distinct example; no confusion with electromagnetic Schumann resonances or earthquake prediction", and requires response removal through a documented procedure, preserved timing and gaps, and labelled units.

C6 must not claim:
- that a peak is uniquely a mode: a passed test means an **enhanced peak consistent with** a band, not a unique identification and not a calibrated significance;
- that a mode is absent when the test fails (only "not established by this test");
- singlets, splitting parameters, Earth-structure results or a measured Q;
- anything about predicting earthquakes;
- that the spectrum is a "sound" of the Earth.

## 2. Event, station, channel and window (item 1; settled by Chad, 13 Dec)

### 2.1 Event: 2011 Tohoku (USGS `official20110311054624120_30`)
2011-03-11T05:46:24.120Z, M9.1 (Mww), 38.297 N 142.373 E, 29 km (USGS ComCat, read 13 Dec).
- **Size:** ComCat lists **two** M ≥ 9 earthquakes since 2004, Sumatra 2004 and Tohoku 2011 (Kamchatka 2025 is M8.8). Only the largest events excite the gravest modes well above background.
- **Published identifications after this event:** Ding & Shen (2013) measured singlet frequencies of ₀S₂, ₂S₁, ₀S₃, ₀S₄, ₁S₂, ₀S₀ and ₃S₁ (and ₀T₂–₀T₄) from superconducting-gravimeter (SG) records after Maule 2010 and Tohoku 2011. Their tables are now read directly (§4.2). They are other instruments and much longer records (100–750 h), not SUR.
- **A usable background window:** the nearest preceding large event is the 9 Mar M7.3 foreshock; 3–8 Mar has only M6.3–6.5 events (§2.4).
- **One metadata epoch** covers both 2011 windows at SUR (2010-06-25 → 2020-08-12): STS-1 with Metrozet E300, stated sensitivity 5.6302 × 10⁹ counts/(m/s) at 0.05 Hz.

### 2.2 Station and channel: II.SUR.00.LHZ
- Continuity with the released §6 example and C5 (Sutherland; 32.3797 S, 20.8117 E; 1,770 m), with REGISTER, credit and licence in place.
- Location 00 is the STS-1 very-broadband sensor; LHZ is its 1 sample/s vertical channel.
- 132.7° from Tohoku. Mode amplitudes at one station depend on the source and the station's place on each mode's pattern, so **some bands may not pass the test at SUR**. The test, not the table, decides what is marked.
- Toroidal modes are horizontal motions, weak on a vertical sensor through coupling only; they are not marked (D8).

### 2.3 Event window: half-open [2011-03-11T12:00:00Z, 2011-03-16T12:00:00Z), exactly 432,000 samples
- Starts 6.23 h after the origin, after the largest early aftershocks (M7.9 06:15, M7.7 06:25 UTC) and the first, largest surface-wave passages.
- From REM1D's Q values, ₀S₂ keeps about 38 % of its start-of-window amplitude by the window's end, ₀S₀ about 81 %; ₀S₅, ₁S₃ and ₀S₆ fall to 1–4 % (rev 1 computations).
- Native spacing 2.3148 µHz; Hann main-lobe half-width 4.6296 µHz. These describe the **window**, not the Earth's splitting (§4.3).
- **In-window aftershocks:** M6.5 on 12 Mar 01:47 UTC (and M6.6 at 11:36 UTC, 24 min before the start) are disclosed on the page and in the records.

### 2.4 Background window: half-open [2011-03-03T12:00:00Z, 2011-03-08T12:00:00Z), exactly 432,000 samples
Same station, channel, epoch, length and processing. It ends before the 9 Mar M7.3 foreshock and contains three M6.3–6.5 events (6–7 Mar). It is a **background comparison**: it does not show that any mode was absent before the earthquake (Earth's modes are excited continuously at low level, and this window is not quiet).

### 2.5 Alternatives (kept for the record; not reopened)

| Option | For | Against |
|---|---|---|
| **A. Tohoku 2011, SUR.00.LHZ, 120 h (chosen)** | as above | single station; geometry-dependent amplitudes |
| B. Tohoku 2011, II.BFO.00.LHZ (Black Forest, STS-1, 84.2°) | a famously quiet long-period observatory | breaks the SUR continuity; new credit and REGISTER entry |
| C. Kamchatka 2025 (M8.8), SUR.00.LHZ | the most recent great earthquake | weaker than M9.1; preceded by an M7.4 (20 Jul) and an M7.0 (28 Jul); **a different metadata epoch** (from 2020-08-12; the stated instrument and sensitivity match, but the full response is not assumed identical) |
| D. Sumatra 2004 (M9.1), SUR.00.LHZ | the classic normal-mode event | older SUR epoch (STS-1V/VBB, 2002–2007); day 361 object unusually large (29.1 MB, reason not established) |
| E. Türkiye 2023 (M7.8) | same event as the released example | far weaker excitation; not recommended |
| F. 240 h instead of 120 h | finer spacing | more noise for faster-decaying modes; double the bytes |

## 3. What the experience would show (item 2)

A new optional view inside §6, opened by its own button (for example "Earth ringing for days after Tohoku 2011"), lazy-loaded like C5's comparison:

1. **Five days at a glance:** response-corrected vertical acceleration at Sutherland over the 120 hours as a min/max envelope, with the origin, window start and the in-window aftershock marked.
2. **The spectrum:** Fourier amplitude 0.20–1.20 mHz (periods about 83 to 14 minutes), event and background drawn together; x-axis in mHz with a period scale in minutes; y-axis labelled nm/s² (window-average amplitude, §5.2).
3. **Seven shaded search bands** (§4.3) and thin REM1D reference lines. A band's label reads **"enhanced peak consistent with ₀S₂"** only if the frozen test passes; otherwise **"not established by this test"**. The ₃S₁ band is labelled **"₃S₁ / ₁S₃ region (ambiguous)"**. ₀S₅ and ₀S₆ are reference lines only.
4. **A small table** (text, keyboard- and screen-reader-readable): band, nickname where there is one, published singlet range, REM1D reference, peak frequency, contrast against background, contrast against the local level, and the label.
5. **"Not Schumann" note**, linking to §8: normal modes are the solid Earth vibrating mechanically after a large earthquake, decaying over days to weeks, near 0.3–1 mHz, recorded by seismometers and gravimeters. Schumann resonances are electromagnetic standing waves between the ground and the ionosphere, continually driven by lightning, near 8 Hz, recorded by magnetic and electric sensors.
6. **Plain limits:** one station, one window; peaks broadened by decay, the window and splitting, none of which C6 estimates; a passed test is consistency, not proof, and a failed test is not absence; amplitudes depend on Sutherland's position and on environmental noise; this is a past earthquake, not a forecast.

**Audio:** none (Chad, 13 Dec).

## 4. Published mode identifications and frequencies (item 3)

### 4.1 Reference table: REM1D observed reference frequencies
Moulik & Ekström (2025a), PEPI, doi:10.1016/j.pepi.2025.107319; dataset Moulik (2025), Zenodo doi:10.5281/zenodo.8407693 (v1.0, CC BY 4.0). `fobs` is a globally averaged (multiplet) reference; rows are in rev 1's evidence.

| Mode | f_obs (mHz) | σ (mHz) | Period (min) | Q (obs) | Amplitude e-folding time |
|---|---|---|---|---|---|
| ₀S₂ | 0.30945 | 0.00011 | 53.86 | 455 | 5.4 d |
| ₂S₁ | 0.40417 | 0.00004 | 41.24 | 414 | 3.8 d |
| ₀S₃ | 0.46848 | 0.00004 | 35.58 | 391 | 3.1 d |
| ₀S₄ | 0.64679 | 0.00003 | 25.77 | 376 | 2.1 d |
| ₁S₂ | 0.68013 | 0.00006 | 24.51 | 341 | 1.9 d |
| ₀S₀ | 0.81419 | 0.00019 | 20.47 | 5,479 | 24.8 d |
| ₀S₅ | 0.84001 | 0.00003 | 19.84 | 361 | 1.6 d |
| ₁S₃ | 0.93997 | 0.00004 | 17.73 | 326 | 1.3 d |
| ₃S₁ | 0.94435 | 0.00003 | 17.65 | 849 | 3.3 d |
| ₀S₆ | 1.03758 | 0.00004 | 16.06 | 346 | 1.2 d |
| ₀T₂, ₀T₃, ₀T₄ | 0.37800, 0.58652, 0.76594 | | | | not marked |

### 4.2 Published singlet frequencies after Maule 2010 and Tohoku 2011 (Ding & Shen 2013, read directly 13 Dec)
"This paper (average value)" rows, SG records after both events, frequencies in mHz (verbatim in `reviews/evidence/2026-12-13-signals-c6-assessment-r2/ding-shen-read-capture.md`):

| Mode | Table | Singlets (m) and frequencies | Span |
|---|---|---|---|
| ₀S₂ | 2 (printed p6) | −2 0.299958, −1 0.304588, 0 0.309263, +1 0.313835, +2 0.318422 | 18.46 µHz |
| ₂S₁ | 4 (p8) | −1 0.398662, 0 0.405014, +1 0.410768 | 12.11 µHz |
| ₀S₃ | 3 (p7) | −3 0.461623 … +3 0.474831 (seven) | 13.21 µHz |
| ₀S₄ | 6 (p10) | −3 0.631015, −2 0.644624, 0 0.64715, +2 0.649545, +3 0.650534 (**m = ±1, ±4 not observed by them**) | ≥ 19.52 µHz |
| ₁S₂ | 6 (p10) | −2 0.673533 … +2 0.685372 (five) | 11.84 µHz |
| ₀S₀ | 1 | 0.8146568 (a radial mode: one singlet) | — |
| ₃S₁ | 5 (p9) | −1 0.942426, 0 0.944713, +1 0.945612 | 3.19 µHz |

Their record lengths range from 100 h to 750 h (one 550-h set for ₀S₄), starting some hours after the events. The 0S₂ offsets from REM1D are −9.49, −4.86, −0.19, +4.39 and +8.97 µHz: only two of five lie within rev 1's ±4.63 µHz (GPT's finding, confirmed).

### 4.3 What the bands mean
Each search band = **[lowest published singlet − h, highest published singlet + h]**, with h = 4.6296 µHz, one Hann main-lobe half-width for 120 h. The published span stands for the physical splitting seen in SG records; h stands for the broadening by this window. Neither bounds what a single vertical seismometer at SUR may show (singlet amplitudes vary by station), so a band is a **search region**, not an identification. Frozen in `phase1/signals/c6-mode-bands.json` (sha256 in §7.4's packet list):

| Band | Lower edge (mHz) | Upper edge (mHz) | REM1D inside? | Notes |
|---|---|---|---|---|
| ₀S₂ | 0.2953284 | 0.3230516 | yes | |
| ₂S₁ | 0.3940324 | 0.4153976 | yes | ₀T₂ (0.378) and its m = +2 peak near 0.3826 mHz noted by Ding & Shen lie outside |
| ₀S₃ | 0.4569934 | 0.4794606 | yes | |
| ₀S₄ | 0.6263854 | 0.6551636 | yes | unobserved m = ±1, ±4 singlets may lie outside |
| ₁S₂ | 0.6689034 | 0.6900016 | yes | 13.74 µHz from the ₀S₄ band |
| ₀S₀ | 0.8100272 | 0.8192864 | yes | ₀S₅ (0.84001) outside |
| ₃S₁ / ₁S₃ region | 0.9377964 | 0.9502416 | both | **ambiguous: labelled for the region only** |

Reference lines only (no matching test): ₀S₅, ₀S₆ (no published singlet table read), ₁S₃ (inside the ambiguous region). Not marked: ₀T₂–₀T₄.

### 4.4 Expected versus demonstrated
- **Expected (reference):** REM1D's multiplet frequencies; Ding & Shen's singlet ranges.
- **Demonstrated for this event elsewhere:** Ding & Shen's SG results (other instruments, longer records).
- **Demonstrated at SUR:** **nothing yet.** After acquisition, the frozen test reports each band; results go to GPT before any build (A9).

## 5. Processing (item 4; frozen before acquisition)

### 5.1 Inputs, timestamps and the half-open windows (R2)
1. **Pins:** every retained body is pinned by sha256 (from the downloader's journal). The original bodies are never edited.
2. **Parse** each chunk with ObsPy (`obspy.read`, format MSEED) and check every record: `II.SUR.00.LHZ`, sampling rate exactly 1.0, the 2010–2020 epoch.
3. **Timing alignment:** every sample time is `record start + k s`. All records must share one sub-second phase (start-time fraction within 1 µs of each other, after their own time-correction fields as ObsPy applies them). The phase is reported; samples are **not** resampled or shifted. The window membership test uses the actual sample times.
4. **Assemble** the five chunks of a window. Samples outside the half-open window (record padding at chunk edges) are dropped and **counted**. Where two chunks return the same sample time:
   - identical values → one is kept and the duplicate count reported;
   - different values → **stop and report** (conflicting overlap; no silent merge).
5. **Exactly 432,000 unique samples** with times t₀ + k s (k = 0 … 431,999) must result for each window. Any missing time inside the window is a gap → **stop and report** (D12). Nothing is interpolated or fabricated.
6. **Report:** per chunk, the returned first/last sample times and counts; per window, the retained bounds, 432,000, dropped-outside count, duplicate count, phase.
7. **Clipping, steps and spikes:** scan counts for flat tops at the extremes, steps and isolated spikes; report findings (no automatic removal). The digitiser full scale is undocumented, so this is a flat-top and step check only.
8. **The intentional repeat** chunks (requests 12–16) are byte-compared with requests 1–5 by the downloader; the processing uses requests 1–5 only.

### 5.2 Steps, options and order (R3; library versions recorded at build)
Applied identically to the event and background windows, in this order:

1. **Units in:** counts as float64.
2. **Detrend:** least-squares linear fit removed (ObsPy `detrend("linear")`, which also removes the mean). No higher-order polynomial; nothing is chosen after inspection.
3. **Response removal:** ObsPy `Trace.remove_response(inventory, output="ACC", pre_filt=(0.00010, 0.00015, 0.0020, 0.0025), water_level=None, zero_mean=False, taper=True, taper_fraction=0.05)` with the StationXML of request 6 for this epoch. Pre-filter corners in **Hz**: 0.10, 0.15, 2.0, 2.5 mHz. `zero_mean=False` because step 2 already removed the mean and trend. **`taper=True, taper_fraction=0.05` is ObsPy's default and is kept deliberately.** *Rev 2.1 correction (13 Dec, from ObsPy 1.5.2's source):* `remove_response` applies `cosine_taper(npts, 0.05, sactaper=True, halfcosine=False)`, where 0.05 is the **total** tapered fraction: **2.5 % at each end (10,800 samples, 3 h)**, not 5 % at each end (21,600 samples, 6 h) as rev 2 stated. The frozen choice (ObsPy's default taper) is unchanged; only its description is corrected. It limits wrap-around in the frequency-domain deconvolution and is disclosed on the page and in SOURCE.json. ObsPy pads to its own FFT length internally; that is its documented behaviour and is recorded with the version.
4. **Units out:** **response-corrected vertical acceleration** in m/s². At these periods a vertical broadband seismometer also responds to gravity changes from mass redistribution and to tilt, and is affected by atmospheric pressure and temperature; no pressure correction is applied. This is not an isolated measure of displacement.
5. **Analysis window:** a **periodic Hann** of length N = 432,000 (`w[n] = 0.5 − 0.5 cos(2πn/N)`, equal to SciPy's `hann(N, sym=False)`), multiplied onto the corrected series. The effective window is the product of ObsPy's response taper and the Hann. *Rev 2.1:* with ObsPy 1.5.2's actual taper, Σw is 0.0024 % below the Hann sum (rev 2's 0.032 % assumed 5 % per end), and the ₀S₂ decaying-sinusoid expectation is 0.6390982 (rev 2: 0.639083); both round to 0.6391 (§5.6).
6. **Spectrum:** real FFT of the windowed series zero-padded to 4N (display grid spacing 0.5787 µHz; no added resolution). **Amplitude** = 2|X(f)| / Σw, with Σw the sum of the **product** window, converted to **nm/s²**. A steady sinusoid of amplitude A over the window reads A; a decaying one reads its window-weighted average (A8).
7. **Edges:** no extra padding or mirroring beyond ObsPy's internal FFT length in step 3.
8. **Display:** 0.20–1.20 mHz; linear amplitude by default, log toggle (D6).

Any later change to these steps is a new, disclosed revision; both versions are kept, and the reason stated. Choices are never tuned to increase passes.

### 5.3 Duration and resolution
120 h → 432,000 samples, native spacing 2.3148 µHz, Hann main-lobe half-width 4.6296 µHz; display grid 0.5787 µHz.

### 5.4 The frozen "consistent with" test (R1; D7)
Defined in `c6-mode-bands.json`; computed on the 4N display grid of the event and background spectra (§5.2):
1. **Peak:** the maximum of the event amplitude inside the band (edges inclusive). Ties: the lowest frequency.
2. **dB** means 20·log₁₀(amplitude ratio).
3. **C1, against background:** 20·log₁₀(A_event(f_peak) / A_background(f_peak)) ≥ **10 dB**.
4. **C2, against the local level:** 20·log₁₀(A_event(f_peak) / median of A_event over the flanks) ≥ **15 dB**. Flanks: [band low − 25 µHz, band low) and (band high, band high + 25 µHz], **excluding any point inside another band**.
5. **Not evaluable** (→ "not established by this test"): background amplitude ≤ 0 or non-finite, event amplitude non-finite, or fewer than 20 flank points.
6. **Labels:** both C1 and C2 met → "enhanced peak consistent with <band>" (for ₃S₁: "… consistent with the ₃S₁ / ₁S₃ region"); otherwise "not established by this test". Never "absent", "detected singlet(s)", splitting parameters or a significance level.
7. **Reported for every band, separately from the label:** peak frequency, peak amplitude, C1, C2.

**Threshold calibration (before any data; `computations-r2.txt`):** with white Gaussian noise in both windows, run through the same window, grid and test (400 seeds × 7 bands), rev 2's first draft (C1 ≥ 10 dB, C2 ≥ 6 dB) passed at least one band in **61.5 %** of noise-only runs, so it was rejected. With **C1 ≥ 10 dB and C2 ≥ 15 dB**, **0 of 400** noise-only runs passed any band (0 of 2,800 band tests; the 99.9th percentile of C2 on noise was 13.17 dB). A decaying component at the ₀S₂ m = −2 frequency, 20 dB above the mean noise amplitude, passed **50 of 50** times (minimum C1 10.34 dB, minimum C2 17.19 dB). Real seismic noise is not white, so this bounds only the white-noise case. The thresholds are heuristic contrasts, not a calibrated significance level; they are frozen now and not tuned afterwards.

### 5.6 Processing evidence on synthetic signals (rev 2.1; no real waveform processed)
Environment `c6-obspy` (Claude Science, cloud): Python 3.13.18, **ObsPy 1.5.2, NumPy 2.5.3, SciPy 1.18.1** (Linux x86_64). Code: `phase1/signals/c6_process.py` (the frozen §5.2 steps and §5.4 test) and `phase1/signals/c6_method_evidence.py` (the controls). The instrument response is the retained StationXML c6-06 (sha256 checked before use). Results: `reviews/evidence/2026-12-13-signals-c6-processing-evidence/`.
- **Counts → units round trip (A6) and amplitude (A8):** synthetic acceleration sinusoids passed forward through the SUR response to counts, then through steps 2–6, recover steady amplitudes exactly on the native grid at 0.31 and 0.81 mHz and decaying (window-weighted) amplitudes likewise; at the worst display-grid offset (⅛ native bin) the shortfall is −1.00 %. All within ±1.5 %; frequencies within ⅛ native bin.
- **Detection controls (A8):** m = −2 and m = +2 ₀S₂ components (outside rev 1's ±4.63 µHz) pass ₀S₂; ₀S₃ m = +3 passes ₀S₃; 0.94000 mHz passes only the ambiguous ₃S₁/₁S₃ region; 0.3826 mHz is attributed to no band; noise-only and identical event/background pass nothing.
- **White-noise false passes through the full pipeline:** 0 of 150 noise-only runs passed any band (0 of 1,050 band tests).

### 5.5 Interpretation limits (all carried to the page or Sources)
- One station, one 120-h window, one channel: no Earth-structure, Q or splitting estimate.
- Peaks are broadened by decay, the window and splitting; peak frequencies are read on the display grid and are window-dependent.
- Amplitudes reflect the source mechanism, Sutherland's position, the instrument's long-period response and environmental noise.
- The background window is not quiet (M6.3–6.5 events, 6–7 Mar), and modes are also present at low level in it.
- In-window aftershock (M6.5, 12 Mar) disclosed.
- No synthetic seismograms; nothing modelled is drawn as observed.
- No prediction claims.

## 6. Source terms and access for the proposed route (item 5)

### 6.1 Terms
- **Waveforms and metadata (EarthScope, network II):** CC BY 4.0 under EarthScope's 12 Jun 2025 licence, with no more restrictive network licence found for II (as §6 and C5). Credit: the GSN-II citation (doi:10.7914/SN/II) and the NSF NGF acknowledgement (award 2435260). Changes stated (response removal, filtering, tapers, spectrum, envelope).
- **REM1D table:** CC BY 4.0; cite Moulik & Ekström 2025a and the dataset DOI.
- **Ding & Shen 2013:** Creative Commons Attribution (article page); cited; numbers used as search-band edges, not reproduced as a table on the page beyond the cited ranges.
- **USGS ComCat:** US Government work.

### 6.2 EarthScope's 15 December change, for this route (read 13 Dec; untested after 15 Dec)
- **Current statements** (2 Dec notice, user-limits page; no newer notice): downloads require authentication from 15 Dec including fdsnws-dataselect, but anonymous users "will still be able to download up to 1 gigabyte of data per day", tracked by IP; station metadata needs no account; over quota, dataselect returns 429 with Retry-After.
- **Dataselect page (read 13 Dec):** "We recommend limiting requests to one station for a 24-hour period at the most." The downloader follows it with day chunks (§7.1).
- **For C6:** ≤ 6,344,000 B, about 0.6 % of the anonymous daily quota. This is current policy, not a guarantee; C5's anonymous success on 12 Dec is not evidence for after 15 Dec.
- **Before the run:** Claude re-reads the notice, the user-limits page and the dataselect page, records any change, and only then gives Chad the command.
- **Outcomes during the run (built into the downloader):** 200 continues; **401/403 stop** ("prepare the account route"; Chad's free account under `SIGNALS-EARTHSCOPE-15DEC-DECISION.md`, token mechanics agreed first, never typed, printed or committed); **429 stops** (Retry-After recorded; no change of identity or route); 204/404 (no data) and anything else stop.
- **No AWS fallback.**

## 7. Bounded acquisition and the one-command downloader (item 6; P1)

### 7.1 The pinned request list (`phase1/signals/c6-acquisition-list.json`, sha256 `d52cb7c8…0886`)
Sixteen requests, issued strictly one at a time in this order. All waveform requests are `https://service.earthscope.org/fdsnws/dataselect/1/query?net=II&sta=SUR&loc=00&cha=LHZ&starttime=…&endtime=…&nodata=404`.

| # | What | Request span (end inclusive) | Expected (estimate) | Ceiling |
|---|---|---|---|---|
| 1–5 | event days 1–5 | 2011-03-11T12:00:00 → 03-12T11:59:59, … , 03-15T12:00:00 → 03-16T11:59:59 | 131,072–262,144 B each | 409,600 B each |
| 6 | response (StationXML, `level=response`) | 2011-03-03T12:00:00 → 2011-03-16T11:59:59 (both windows, one epoch) | 12,000–40,000 B | 200,000 B |
| 7–11 | background days 1–5 | 2011-03-03T12:00:00 → 03-04T11:59:59, … , 03-07T12:00:00 → 03-08T11:59:59 | 131,072–262,144 B each | 409,600 B each |
| 12–16 | **intentional repeat** of 1–5 | as 1–5 | as 1–5 | 409,600 B each |
| | **Total** | | **1,978,080–3,972,160 B** | **6,344,000 B aggregate** |

- **Estimates, not measurements:** 86,400 samples per day at 1.5–3.0 B/sample (Steim-2), rounded up to whole 4,096-B records. fdsnws-availability is retired, and nothing was downloaded. Edge records may add a record per chunk.
- **Ceilings:** 409,600 B per day (4.74 B/sample) leaves room above any plausible Steim-2 rate; the aggregate is the sum of the per-request ceilings and **lower than rev 1's 6,491,456 B**. Ceilings apply to the received body (after any content decoding, which the downloader refuses anyway).
- **Why chunks, and why this is not a wider acquisition:** EarthScope's dataselect page recommends at most one station and 24 h per request. The chunks tile exactly the same two half-open windows; no channel, station, day or byte budget is added.

### 7.2 The downloader (`phase1/signals/fetch_c6_earthscope.py`)
Standard library only; Python 3.9+; run by Chad in his own Mac Terminal. **One command, one start; no browser prompts.**

- **Modes:** `--dry-run` (list, no network), `--run` (the whole sequence), `--verify` (re-check retained files, no network), `--resolve N` (Chad's recorded decision after a stop), `--self-test` (offline).
- **Scope:** only the 16 pinned requests; the list's sha256 is pinned in the script, and its URLs, channel selection, times, file names and repeat pairs are re-checked on load. HTTPS to `service.earthscope.org` only; **no redirects followed**; **no credentials, cookies or tokens sent**.
- **Sequential, no retries:** one connection and one request at a time; nothing is retried or re-fetched automatically.
- **Deadlines:** 30 s connect, 60 s per read, 300 s per request, 1,800 s per run.
- **Byte limits:** each request's ceiling and the aggregate ceiling, counted from the journal across runs. The reader never takes more than one byte past the active limit before aborting; an announced Content-Length over the limit is refused before reading.
- **Write-ahead journal** (`fetch-state.jsonl`, fsync'ed): `intent` before each request, `outcome` after. An intent without an outcome is an **uncertain outcome** and holds every later run.
- **Atomic files:** body → `<name>.part` (created exclusively), fsync'ed, checked, renamed. Failed bodies become `<name>.rejected-<time>`, never used. Nothing is overwritten.
- **Content checks:** miniSEED must be whole v2 records, each `II.SUR.00.LHZ` at exactly 1 sample/s with a valid blockette 1000 record length and a start time within the requested span (3 h allowance before the start for a record that begins earlier). StationXML must be FDSNStationXML for II.SUR.00.LHZ with a Response and InstrumentSensitivity. Content-Encoding other than identity is refused. A short body against Content-Length is refused.
- **HTTP outcomes:** 401/403 → `auth_required` (stop; account route prepared separately; nothing bypassed); 429 → `quota_or_rate` (Retry-After recorded; stop); 204/404 → `no_data`; 3xx → `redirect_refused`; anything else → `http_error`. **Error bodies are never stored or printed** (EarthScope's 429 body names the client IP).
- **Receipts:** status, an **allowlist** of headers (Content-Type, Content-Length, Content-Encoding, Date, Retry-After), bytes, sha256, seconds, and a content summary (record count, first/last record start, header sample count).
- **Intentional repeat:** after each of requests 12–16, sha256 and size must equal the original's. A mismatch is a **lasting HOLD**: both files are kept; `--resolve` refuses to clear it; it needs investigation.
- **Reconcile before any request:** every verified file must exist with its journalled size and sha256; a file, `.part` or unexpected `c6-…` file without a verified record holds; an uncertain or stopped request holds until `--resolve`. **Nothing missing or altered is re-fetched automatically.**
- **After a stop:** Chad (with GPT/Claude) decides; `--resolve N` records that decision and sets any partial aside; only then may a later `--run` request N again. A completed folder reruns with no requests.
- **Outputs** in `~/Documents/Mother Earth/_source-data/signals-seismic-c6/` (private, outside Git): the 16 files, `fetch-state.jsonl`, `SHA256SUMS`.

### 7.3 Offline tests (never run against EarthScope)
`--self-test` drives the real code through a fake connection: **53/53 pass** on the cloud workspace (Python 3.13) and on the Mac's Claude VM (Python 3.10). Output in `reviews/evidence/2026-12-13-signals-c6-assessment-r2/`. Covered:
- S1 a complete 16-request batch in order, repeats identical, SHA256SUMS correct, receipts free of non-allowlisted headers (a fake client-IP header is dropped), rerun makes no request;
- S2, each followed by "rerun held before any request until `--resolve`": 401, 403, 429 (with Retry-After), 404, 204, redirect, 500, HTML body, wrong station, wrong sample rate, record outside the span, gzip encoding, streamed oversize, announced oversize, interrupted transfer, short body; no failed body is kept and no error body is stored;
- S3 read timeout; per-request/run deadline;
- S4 aggregate ceiling stops the batch (journal total ≤ limit + 1 B);
- S5 repeat mismatch → HOLD at request 12 with both files kept; restart held; `--resolve` refuses it;
- S6 retained file corrupted, missing, unrecorded, leftover `.part`, unexpected file → HOLD before any request;
- S7 intent without outcome → HOLD; after `--resolve`, an explicit run resumes at that request without re-requesting verified ones;
- S8 an edited list is refused; content summary correct; every request sent only `Accept-Encoding: identity` and the User-Agent;
- S9 `--verify` before any download reports an empty state.

**Not tested:** the Mac's own system `python3` outside the Claude VM (Chad's Terminal will use it; the script needs 3.9+), a real TLS connection, EarthScope's real responses. The first live request is the first real test, and it stops on anything unexpected.

### 7.4 The single command (for after GPT's recheck and Chad's go; not before)
From the reviewed packet folder `~/Documents/Mother Earth/_review/signals-c6-downloader-r2/`:

```
cd ~/Documents/Mother\ Earth/_review/signals-c6-downloader-r2 && shasum -a 256 -c DOWNLOADER-SHA256SUMS && python3 fetch_c6_earthscope.py --run
```

The hash check stops the command if either file differs from the reviewed bytes.

**Exact bytes for review (13 Dec):**

| File | sha256 |
|---|---|
| `phase1/signals/fetch_c6_earthscope.py` | `d6a073bd5436bcd96c0564ddcaf521cd1172f09989eed90b09c4c3ad925cf37a` |
| `phase1/signals/c6-acquisition-list.json` (pinned inside the script) | `d52cb7c85dbefbed1d5da6b9b8bc4f00557a832742c35c3e688e7af807ba0886` |
| `phase1/signals/c6-mode-bands.json` (frozen test; used at analysis, not by the downloader) | `4d8086139b6e5616fbc10c6c731f9b3b281c951e13b2ecd24a4091741cb8db30` |

### 7.5 What acquisition does **not** include
No other station, channel (SUR.10 STS-2, horizontals, barometer), event, window or day; no AWS objects; no account; no provider contact; the page never contacts EarthScope.

## 8. Product and page budgets (item 6; accepted by Chad, 13 Dec)

| Item | Estimate | Cap |
|---|---|---|
| Module `signals-seismic-modes.js` (separate, lazy, SRI-pinned) | about 12,000–16,000 B | ≤ 16,000 B |
| Spectra, event + background, float32 on the display points | 13,832 B | ≤ 15,000 B |
| 120-h envelope, 10-min min/max, float32 | 5,760 B | ≤ 7,000 B |
| JSON (bands, test results, provenance, table) | about 4,000–6,000 B | ≤ 6,500 B |
| **First use (module + 3 data files)** | about 41,600 B | **≤ 45,000 B in 4 requests** |
| `signals.html` growth | — | ≤ 2,500 B |
| `sources.html` growth | — | ≤ 3,000 B |
| `SOURCE.json` growth | — | ≤ 3,500 B |
| Audio | none | 0 |
| `signals-seismic.js`, `signals-seismic-compare.js` | unchanged | 0 B change |

## 9. Owner decisions (item 7)

| # | Decision | Status |
|---|---|---|
| D1 | Event: Tohoku 2011 | **settled (Chad, 13 Dec)** |
| D2 | Station and channel: II.SUR.00.LHZ | **settled** |
| D3 | Event window: half-open 120 h from 2011-03-11T12:00Z | **settled** (half-open per R2) |
| D4 | Background window: half-open 120 h from 2011-03-03T12:00Z | **settled** (wording per GPT) |
| D5 | Processing | **frozen in §5.2** for GPT's recheck (R3) |
| D6 | Amplitude scale: linear default, log toggle | settled with the page budgets |
| D7 | Test: §5.4 (bands, C1 ≥ 10 dB, C2 ≥ 15 dB, labels; white-noise calibration) | **frozen** for GPT's recheck (R1) |
| D8 | Bands and reference lines: §4.3 | **frozen** for GPT's recheck (R1) |
| D9 | Audio: none | **settled** |
| D10 | Route: anonymous dataselect; account only on a recorded authentication refusal; no AWS | **settled** |
| D11 | Budgets: §8 | **settled** |
| D12 | Gaps, conflicting overlaps, clipping: stop and report; no interpolation | proposed (unchanged) |
| D13 | Downloader and list: §7 (one command, day chunks, ceilings) | **for GPT's focused recheck**, then Chad's acquisition go |

## 10. Acceptance checks (item 7)

**At acquisition (records only, before any build):**
- **A1** Downloader outcome: all 16 verified; every body within its ceiling; aggregate within 6,344,000 B; repeats 12–16 byte-identical to 1–5; SHA256SUMS and journal reported; Claude's pre-run re-read of the EarthScope pages recorded.
- **A2** Per §5.1: identity, rate, epoch, sub-second phase; returned versus retained bounds and counts per chunk; **exactly 432,000 unique samples** per half-open window; duplicates and dropped-outside counts.
- **A3** Gaps or conflicting overlaps: none, or stop (D12).
- **A4** Clipping, step and spike scan reported.
- **A5** The access outcome recorded exactly (anonymous; statuses; any policy change).

**Science checks (records only, for GPT before any build):**
- **A6 Counts → units:** at 0.31 and 0.81 mHz, a synthetic acceleration sinusoid passed through the StationXML response (evaluated from the retained file) to counts, then through §5.2 steps 2–6, returns its amplitude within ±1.5 % and its frequency within one display-grid step; the response's amplitude correction across 0.2–1.2 mHz is reported.
- **A7** The §5.4 test applied exactly as frozen; a table of every band with peak frequency, amplitude, C1, C2 and label; nothing labelled that fails.
- **A8 Synthetic controls** (deterministic, fixed seed, through the same steps 5–6 and the same test):
  - **amplitude:** a steady sinusoid reads its amplitude; a ₀S₂-like decaying sinusoid (Q 455) reads its **window-weighted** amplitude, **0.6391** of its start amplitude for this window (0.6390982 with ObsPy 1.5.2's actual taper, rev 2.1), both on-grid and at the worst display-grid offset (⅛ native bin, where the computed shortfall is −1.00 %); tolerance ±1.5 % (`computations-r2.txt`);
  - **noise model for the synthetic controls:** white Gaussian noise with a fixed seed in both windows; each synthetic component's amplitude is set so its expected peak stands 20 dB above the mean noise amplitude on the display grid;
  - **positive outside the old tolerance:** decaying sinusoids at the ₀S₂ m = −2 (0.299958 mHz, −9.49 µHz from REM1D) and m = +2 (0.318422 mHz) frequencies over Gaussian noise pass ₀S₂;
  - **band edge:** a component at the ₀S₃ m = +3 frequency passes ₀S₃;
  - **absent:** noise only in both windows → no band passes;
  - **identical event and background** → no band passes (C1 = 0 dB);
  - **ambiguous:** a component at 0.94000 mHz passes only as the "₃S₁ / ₁S₃ region";
  - **outside every band:** a component at 0.3826 mHz (near ₀T₂) is attributed to no band.
- **A9** Results to GPT before any preview build.

**At preview and release:** A10 labels only as §5.4, the ambiguous region, the "Not Schumann" note and §8 link, no prediction wording, units and processing stated; A11 budgets measured, host modules unchanged, C6/§6/C5 files independent, one player, keyboard and text table; A12 REGISTER, Sources and SOURCE.json complete, private sources outside Git.

## 11. Recommendation

GPT's focused recheck of R1–R3 and the exact downloader (`fetch_c6_earthscope.py` and `c6-acquisition-list.json`, hashes in §7 and the packet). Then, on Chad's separate acquisition go: Claude re-reads the EarthScope pages, Chad runs the one command, Claude reports A1–A5 and then A6–A8 to GPT. No preview build before that.

## 12. Carried and unchanged
- C1 protected private preview (`504a4ded`), public activation gated (NOAA/NCEI D4; XRS recheck on or after 18 Dec: raise, don't act).
- C7 pins in force (manifest `9ef3bd49…6def`, verifier `d39f113d…b42f`); this branch changes no served path.
- Remaining SIGNALS items tracked: C6 (this), C7 radar, C9, C11, C12, C14 on Chad's go; C10, C15, C16 blocked; C3b optional; owner decisions O1–O3, O5–O9.
- ATAP follow-up only after 15 Jan 2027, drafted to Chad first. Unified Workspace not authorised.

## Sources
- EarthScope, "Update to user authentication requirement and download quotas", 2 Dec 2026: https://ngf.earthscope.org/news/update-to-user-authentication-requirement-and-download-quotas (read 13 Dec)
- EarthScope, User rate and quota limits: https://docs.earthscope.org/user-limits/ (read 13 Dec)
- EarthScope fdsnws-dataselect page: https://service.earthscope.org/fdsnws/dataselect/1/ (read 13 Dec; 24-h recommendation)
- FDSN network II: https://www.fdsn.org/networks/detail/II/; https://doi.org/10.7914/SN/II
- EarthScope station metadata, AWS listings, USGS ComCat: rev 1 evidence `reviews/evidence/2026-12-13-signals-c6-assessment/`
- Moulik & Ekström (2025a), doi:10.1016/j.pepi.2025.107319; dataset doi:10.5281/zenodo.8407693 (CC BY 4.0)
- Ding, H. & Shen, W.-B. (2013), Annals of Geophysics 56(5), S0563, doi:10.4401/ag-6400: Tables 1–6 and §3.3 read directly 13 Dec through the journal's own PDF viewer
- GPT's review (filed): `reviews/2026-12-13-signals-c6-assessment-review-gpt.md`, citing FDSN dataselect 1.1 (inclusive end time) and ObsPy `Trace.remove_response` defaults
- EarthScope licence letter of 12 Jun 2025 (CC BY 4.0): https://www.unavco.org/data/policies_forms/data-policy/data-license.html

## Revisions
- **Rev 2.1, 13 Dec 2026:** ObsPy 1.5.2 taper description corrected (2.5 % each end, not 5 %); processing evidence on synthetic signals added (§5.6); input provenance carried in `phase1/signals/c6-input-provenance.json` (event originals repeated; background originals and repairs fetched once).
- **Rev 2, 13 Dec 2026:** R1 (Ding & Shen tables read; frozen bands; ambiguous region; qualified labels; defined test with white-noise-calibrated thresholds C1 ≥ 10 dB, C2 ≥ 15 dB; deterministic controls), R2 (half-open windows; day chunks ending one second early; timestamp assembly), R3 (complete processing incl. ObsPy's disclosed 5 % taper; window-weighted amplitude check 0.639083 ± 1.5 %), P1 (one-command downloader, pinned 16-request list, aggregate ceiling 6,344,000 B, self-test 53/53), GPT's four factual slips; D1–D4, D6, D9–D11 settled by Chad.
- Rev 1, 13 Dec 2026: first assessment for GPT's review (`b9e84b6b`).
