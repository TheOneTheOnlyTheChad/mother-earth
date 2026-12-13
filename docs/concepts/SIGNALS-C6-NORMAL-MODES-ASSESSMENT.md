# SIGNALS C6: Earth's normal modes (§6) — docs-only assessment and proposal

**Rev 1, 13 Dec 2026** · Claude · **docs only, for GPT's independent review.** Branch `signals-c6-assessment` from main `7c155719f6aee3044830c90d8a32eeb9bcdacc00`. **Nothing was downloaded**: no waveform, no response file, no data product, no account action, no provider contact, no build, no merge, no deployment. Metadata services, object listings and published pages were read in the browser pane only (evidence `reviews/evidence/2026-12-13-signals-c6-assessment/`). C1 stays protected and unchanged; the C7 pins stay in force; every other SIGNALS item is carried. Times are SAST unless marked UTC (science times are UTC; SAST = UTC + 2).

**Chad's go (13 Dec 2026, his words):** "go ahead with C6's docs-only assessment of Earth's normal modes … Cover: 1. A recommended earthquake, station/channel and recording window, with reasons and realistic alternatives. 2. What the experience would show: Earth's mechanical ringing, clearly distinguished from Schumann electromagnetic resonances. 3. Published mode identifications and frequencies, supported by a cited table; distinguish expected frequencies from peaks demonstrably present in observations. 4. Processing: instrument response, units, detrending, tapering, gaps, duration, spectral resolution and interpretation limits. No prediction claims. 5. Current source terms and access for the actual proposed route, including EarthScope's 15 December change. Don't assume C5's anonymous access persists. 6. A bounded acquisition list, verified sizes where available, clearly labelled estimates otherwise, download ceilings and proposed product/UI budgets. 7. Numbered owner decisions, meaningful acceptance checks and a recommendation. This go covers the assessment only: no dataset acquisition, account changes, provider contact, implementation or deployment."

## 0. Summary for Chad

- **Recommended:** the **2011 Tohoku earthquake (M9.1, 11 Mar 2011 05:46:24 UTC)** recorded on **II.SUR.00.LHZ** at Sutherland — the same station as the released §6 example, an STS-1 very-broadband seismometer, 1 sample per second — over **120 hours from 11 Mar 12:00 UTC** (6.2 h after the origin), with a matching **120-hour pre-event control window (3–8 Mar 2011)** processed identically.
- **What it shows:** one spectrum of the whole Earth ringing, with peaks near 54 min (₀S₂, the "football" mode), 36 min (₀S₃), 26 min (₀S₄) and 20.5 min (₀S₀, the "breathing" mode). Expected frequencies come from a published, cited table (REM1D, CC BY 4.0). A peak is labelled **"seen here"** only if it passes a test fixed in advance against the control spectrum; otherwise it shows as **"expected, not resolved here"**.
- **Not Schumann:** this is mechanical motion of the solid Earth after one earthquake, around 0.3–1 mHz. Schumann resonances (§8) are electromagnetic waves in the Earth–ionosphere cavity driven by lightning, near 8 Hz — roughly 25,000 times higher in frequency than ₀S₂.
- **Access:** the route is EarthScope's **anonymous fdsnws-dataselect**, which EarthScope's 2 Dec notice keeps open after 15 Dec at **up to 1 GB a day per IP**. That is a current statement, not a guarantee. Today is before 15 Dec, so the route **cannot be tested in its post-15-Dec state from here**; the acquisition re-reads EarthScope's pages first and records what the service actually returns. Chad's free account is the fallback only after a recorded authentication-required refusal.
- **Download:** four requests (two 120-hour LHZ windows, one response file, one repeat for byte identity), **expected about 2.0–3.9 MB, hard ceiling 6,491,456 B** (0.6 % of the anonymous daily quota). Waveform sizes are **estimates** (the availability service is retired, and nothing was downloaded); the AWS fallback sizes are **verified object listings** (269,424,128 B for the 12 whole station-days).
- **Page budget (proposed):** a separate lazy module ≤ 16,000 B; first use ≤ 45,000 B in 4 requests; no audio by default.
- **Decisions D1–D12** are in §9. The recommendation is in §11.

## 1. What C6 adds, and what it must not claim

The plan's §C6 (rev 1.91) asks for "one long-period spectrum showing the normal-mode peaks (for example ₀S₂ and ₀S₃) from several days of LHZ data", with mode identifications cited to a published table, the processing window stated, and no prediction claims. The master spec §6 says normal modes can be "a later distinct example; no confusion with electromagnetic Schumann resonances or earthquake prediction", and requires response removal through a documented procedure, preserved timing and gaps, and labelled units.

C6 must not claim:
- that a peak is a mode unless it passes the predeclared test (§5.4);
- singlet splitting, Earth-structure results, or a measured Q (a 120-hour spectrum from one station supports none of these);
- anything about predicting earthquakes;
- that the spectrum is a "sound" of the Earth (§3.4).

## 2. Event, station, channel and window (item 1)

### 2.1 Recommended event: 2011 Tohoku (USGS `official20110311054624120_30`)
2011-03-11T05:46:24.120Z, M9.1 (Mww), 38.297 N 142.373 E, 29 km (USGS ComCat, read 13 Dec).

Reasons:
- **Size.** Only the largest earthquakes excite the gravest modes well above background. Tohoku is one of three M ≥ 9 events since 2004 in ComCat (with Sumatra 2004; Kamchatka 2025 is M8.8).
- **Published event-specific identifications exist.** Ding & Shen (2013, Annals of Geophysics, doi:10.4401/ag-6400) determined frequencies of ₀S₂, ₂S₁, ₀S₃, ₀S₄, ₁S₂, ₀S₀ and ₃S₁ (singlets) and ₀T₂, ₀T₃, ₀T₄ below 1 mHz from superconducting-gravimeter records after this event and Maule 2010 (abstract read in full; **their tables were not read**, §4.3).
- **A clean control window exists.** The nearest preceding large event is the 9 Mar M7.3 foreshock; 3–8 Mar has only M6.3–6.5 events (§2.4). Kamchatka 2025 was preceded by an M7.4 on 20 Jul and an M7.0 on 28 Jul.
- **The SUR instrument is stable across the windows.** Both 2011 windows lie in one metadata epoch (2010-06-25 → 2020-08-12): STS-1 with Metrozet E300, stated sensitivity 5.6302 × 10⁹ counts/(m/s) at 0.05 Hz.

### 2.2 Recommended station and channel: II.SUR.00.LHZ
- **Continuity:** the released §6 example and C5 already use II.SUR (Sutherland, Northern Cape; 32.3797 S, 20.8117 E; 1,770 m), with REGISTER, credit and licence in place.
- **Instrument:** location 00 is the STS-1, the classic very-broadband sensor for long periods. LHZ is its 1 sample/s vertical channel, which is the standard choice for modes below about 1 mHz.
- **Geometry:** 132.7° from Tohoku. Mode amplitudes at one station depend on the source mechanism and the station's position on each mode's pattern, so **some expected modes may be weak or absent at SUR**. That is why the test in §5.4 decides what is labelled, not the table.
- **Vertical only:** spheroidal modes dominate a vertical record. Toroidal modes (₀T₂ …) are horizontal motions and appear on a vertical sensor only weakly, through rotation and other coupling; they are not marked by default (D8).

### 2.3 Recommended window: 120 hours from 2011-03-11T12:00:00Z
- Starts 6.23 h after the origin, after the largest early aftershocks (M7.9 06:15, M7.7 06:25 UTC) and the first, largest surface-wave passages, which are the most likely to stress the instrument's linear range.
- Length 120 h (5 days, 432,000 samples). From the REM1D Q values, ₀S₂ keeps about 38 % of its amplitude at the window's end and ₀S₀ about 81 %, while ₀S₅, ₁S₃ and ₀S₆ have decayed to 1–4 % (computations §"Mode table"). Five days give useful energy for the gravest modes without a long tail of noise.
- Native frequency spacing 2.31 µHz; Hann main-lobe half-width 4.63 µHz. ₀S₀ and ₀S₅ (25.8 µHz apart) separate cleanly; **₁S₃ and ₃S₁ (4.4 µHz apart) do not**, so they are labelled as one blended feature.
- **Aftershocks inside the window:** M6.6 at 11:36 UTC (just before the start), M6.5 on 12 Mar 01:47 UTC. Their excitation of these modes is tiny compared with an M9.1, but they are disclosed on the page and in the records.

### 2.4 Control window: 2011-03-03T12:00:00Z to 2011-03-08T12:00:00Z (120 h)
The same station, channel, epoch, length and processing. It ends before the 9 Mar M7.3 foreshock and contains three M6.3–6.5 events (6–7 Mar). It is a **background reference, not a noise-free one**. It lets a reader see that the peaks appear after the earthquake, not as permanent station features.

### 2.5 Realistic alternatives

| Option | For | Against |
|---|---|---|
| **A. Tohoku 2011, SUR.00.LHZ, 120 h (recommended)** | as above | single station; mode amplitudes depend on geometry |
| B. Tohoku 2011, **II.BFO.00.LHZ** (Black Forest Observatory, STS-1, 84.2°) | a famously quiet long-period observatory; strong published use in mode studies | breaks the SUR continuity; new station, credit and REGISTER entry |
| C. Kamchatka 2025 (M8.8), SUR.00.LHZ | the most recent great earthquake; same SUR epoch | weaker than M9.1; pre-event window disturbed by M7.4 (20 Jul) and M7.0 (28 Jul); no event-specific mode paper found in this pass |
| D. Sumatra 2004 (M9.1), SUR.00.LHZ | the classic normal-mode event | older SUR epoch (STS-1V/VBB, 2002–2007); day 361 object is unusually large (29.1 MB, reason not established); the first hours are the hardest to trust at this size |
| E. Türkiye 2023 (M7.8), SUR (continuity with §6) | same event as the released example | far weaker excitation of the gravest modes; high risk that nothing passes the test — **not recommended** |
| F. 240 h instead of 120 h (any of the above) | finer spacing (1.16 µHz) | more noise for the faster-decaying modes; double the bytes |

## 3. What the experience would show (item 2)

A new optional view inside §6 "Seismic frequencies", opened by its own button (for example "Earth ringing for days after Tohoku 2011"), lazy-loaded like C5's comparison:

1. **The five days at a glance:** the processed vertical acceleration at Sutherland over the 120 hours as a min/max envelope, with the origin, window start and the in-window aftershocks marked. Plain text: "Five days of the ground at Sutherland rising and falling by tiny amounts after the Tohoku earthquake."
2. **The spectrum (the core view):** Fourier amplitude from 0.20 to 1.20 mHz (periods about 83 to 14 minutes), the event spectrum with the control spectrum drawn beneath it. The x-axis shows frequency in mHz with a period scale in minutes; the y-axis is labelled with units (§5.2).
3. **Mode markers in three states**, never more:
   - **seen here** — the peak passed the predeclared test (§5.4); the label gives the mode, the REM1D frequency and the measured peak frequency to the bin spacing;
   - **expected, not resolved here** — a thin REM1D reference line only;
   - **blended** — ₁S₃ + ₃S₁ as one label.
4. **A small table** (text, keyboard- and screen-reader-readable): mode, nickname where there is one (₀S₂ "football", ₀S₀ "breathing"), REM1D frequency, period, Q, state at SUR.
5. **"Not Schumann" note**, linking to §8: normal modes are the solid Earth vibrating mechanically after one large earthquake, decaying over days to weeks, near 0.3–1 mHz, recorded by seismometers. Schumann resonances are electromagnetic standing waves between the ground and the ionosphere, continually driven by lightning worldwide, near 8 Hz, recorded by magnetic and electric sensors. Similar words ("resonance", "the Earth's frequency"), different physics, a frequency ratio of about 25,000.
6. **Plain limits on the page:** one station, one window; peaks broadened by decay, by the window, and by Earth's rotation, shape and 3-D structure (splitting), none of which is resolved here; amplitudes depend on where Sutherland sits relative to each mode's pattern; this is a past earthquake, not a forecast, and it does not predict anything.

### 3.4 Audio
Not proposed by default (D9). At these frequencies, five days compressed into an audible clip needs a speed-up near a million, giving well under a second: not a meaningful listen. A labelled **sonification of the measured peaks** (tones generated from the measured frequencies, clearly marked as generated) is possible later and would be a separate decision.

## 4. Published mode identifications and frequencies (item 3)

### 4.1 The cited table: REM1D observed reference frequencies
Source: Moulik & Ekström (2025a), *Radial Structure of the Earth: (I) Model Concepts and Data*, PEPI, doi:10.1016/j.pepi.2025.107319, with the dataset Moulik (2025), Zenodo doi:10.5281/zenodo.8407693 (v1.0, CC BY 4.0). `fobs` is the observed reference frequency, `fpred` the REM1D prediction, Q from `qobs` (given as 1000/Q). Rows copied verbatim in the evidence (§5). Periods and Q are computed.

| Mode | f_obs (mHz) | σ (mHz) | Period (min) | Q (obs) | Amplitude e-folding time | Expected on LHZ at SUR? |
|---|---|---|---|---|---|---|
| ₀S₂ | 0.30945 | 0.00011 | 53.86 | 455 | 5.4 d | yes (spheroidal) |
| ₀T₂ | 0.37800 | 0.00050 | 44.09 | 283 | 2.8 d | weak (toroidal, coupling only) |
| ₂S₁ | 0.40417 | 0.00004 | 41.24 | 414 | 3.8 d | yes |
| ₀S₃ | 0.46848 | 0.00004 | 35.58 | 391 | 3.1 d | yes |
| ₀T₃ | 0.58652 | 0.00050 | 28.42 | 225 | 1.4 d | weak |
| ₀S₄ | 0.64679 | 0.00003 | 25.77 | 376 | 2.1 d | yes |
| ₁S₂ | 0.68013 | 0.00006 | 24.51 | 341 | 1.9 d | yes |
| ₀T₄ | 0.76594 | 0.00015 | 21.76 | 254 | 1.2 d | weak |
| ₀S₀ | 0.81419 | 0.00019 | 20.47 | 5,479 | 24.8 d | yes (radial "breathing" mode) |
| ₀S₅ | 0.84001 | 0.00003 | 19.84 | 361 | 1.6 d | yes |
| ₁S₃ | 0.93997 | 0.00004 | 17.73 | 326 | 1.3 d | yes, **blended with ₃S₁ at 120 h** |
| ₃S₁ | 0.94435 | 0.00003 | 17.65 | 849 | 3.3 d | yes, **blended with ₁S₃** |
| ₀S₆ | 1.03758 | 0.00004 | 16.06 | 346 | 1.2 d | yes |

These are **reference (globally averaged) frequencies**. A single station sees each multiplet's singlets weighted by geometry, so its peak can sit a few µHz from the table value. That is why the test in §5.4 allows the window's main-lobe half-width.

### 4.2 Expected versus demonstrated
- **Expected:** the table above (REM1D, event-independent).
- **Demonstrated for this event in published observations:** Ding & Shen (2013) report ₀S₂, ₂S₁, ₀S₃, ₀S₄, ₁S₂, ₀S₀, ₃S₁ and ₀T₂–₀T₄ after Tohoku 2011 from superconducting gravimeters (abstract). That is other instruments, not SUR.
- **Demonstrated at SUR:** **nothing yet.** Only after acquisition, and only for peaks that pass §5.4. The results go to GPT before any build (A9).

### 4.3 Reading status and limits
- REM1D's files were read directly as text (four files, rows copied verbatim).
- Ding & Shen: the article page and abstract were read in full; the PDF did not render as text in the pane, and a script to extract it was refused by the session's safety check and not retried. **Their numerical tables were not read.** The assessment uses the paper only for *which* modes were observed after Tohoku. GPT may read the full text independently (it read primary papers in full for C8).
- Not relied on: search snippets (an AGU 2011 abstract, an EGU 2013 abstract).

## 5. Processing (item 4)

### 5.1 Inputs and strict checks (before any spectrum)
- Pin every input by sha256; check exactly one channel `II.SUR.00.LHZ`, sample rate 1.0, the epoch and sensitivity above, start and end times, and **432,000 samples per window**.
- **Gaps and overlaps:** none expected and none allowed for the default product. If any gap or overlap appears in either window, stop and report it to Chad and GPT with its times and length (D12). No interpolation across gaps in this rev.
- **Clipping and glitches:** scan the counts for flat-topping at the extremes, steps and spikes; report any found. The digitiser's full scale is undocumented in the metadata (as §6 found), so a full-scale proof is not possible; the check is for flat tops and steps.
- **Timing quality** and clock flags read and reported as metadata, not as independent validation (as §6).

### 5.2 Steps (my picks unless marked; all stated on the page and in SOURCE.json)
1. **Units:** convert counts to **ground acceleration (m/s²)** using the full StationXML response for the 2010–2020 epoch, with ObsPy's `remove_response` (output `ACC`), a cosine pre-filter with corners **0.10, 0.15, 2.0, 2.5 mHz**, and **no water level**. Acceleration is the usual unit for normal-mode spectra, and the pre-filter keeps tides and long-period drift (below 0.1 mHz) and everything above 2.5 mHz out.
2. **Detrend:** remove the mean and a linear trend before response removal. Earth tides (about 0.01–0.02 mHz) sit well below the pre-filter's lower corners. Whether a higher-order polynomial is needed is decided by inspection of the control window and recorded.
3. **Taper:** a full **Hann** window over the 120 h (my pick, for leakage control across the large dynamic range). Alternative: a 10 % cosine taper (narrower peaks, more leakage).
4. **Spectrum:** FFT of the tapered series. **Display units:** Fourier amplitude in **nm/s²**, scaled so that a steady sinusoid of amplitude A over the whole window reads A (Hann coherent-gain correction). For decaying modes this reads as a window-average amplitude, which is stated. Not a power spectral density.
5. **Display interpolation:** ×4 zero-padding for a smooth curve only; it adds no resolution, and the page says so. Readout precision is limited to the native spacing (2.31 µHz).
6. **Control:** the 3–8 Mar window processed identically, same code and parameters.
7. **Scale:** linear amplitude by default (peaks read naturally), with a log toggle (D6).

### 5.3 Duration and resolution
120 h → 432,000 samples, spacing 2.3148 µHz, Hann main-lobe half-width 4.63 µHz (computations). 240 h would halve both (D3).

### 5.4 The predeclared "seen here" test (fixed before acquisition; D7)
A mode is labelled **seen here** only if all three hold:
1. a **local maximum** of the event spectrum lies within **±4.63 µHz** (one Hann main-lobe half-width) of the REM1D f_obs;
2. that maximum is **at least 10 dB above the control spectrum** at the same frequency;
3. it is **at least 6 dB above the event spectrum's median** over ±25 µHz around it (excluding ±5 µHz of the peak).

Otherwise the mode is **expected, not resolved here**. ₁S₃/₃S₁ is tested once, against the nearer table value, and labelled blended either way. The thresholds are my picks, open to GPT and Chad; once acquisition starts they are not tuned to the data. Any change afterwards is a new, disclosed revision with both results kept.

### 5.5 Interpretation limits (all carried to the page or Sources)
- One station, one 120-h window, one channel: not a measurement of Earth structure, Q, or splitting.
- Peaks are broadened by decay (finite Q), the window, and splitting (rotation, ellipticity, 3-D structure); measured peak frequencies are window-dependent and read to 2.31 µHz.
- Amplitudes reflect the source mechanism, Sutherland's position on each mode's pattern, the instrument's long-period response, and local noise (atmospheric pressure in particular; **no pressure correction** is proposed).
- The control window is not noise-free (M6.3–6.5 events, 6–7 Mar).
- In-window aftershocks (M6.5, 12 Mar) are disclosed; their effect at these frequencies is small but not zero.
- **No synthetic seismograms** are proposed; nothing modelled is drawn as observed.
- **No prediction claims.** Normal modes after a past earthquake say nothing about future ones.

## 6. Source terms and access for the proposed route (item 5)

### 6.1 Terms
- **Waveforms and metadata (EarthScope, network II):** CC BY 4.0 under EarthScope's 12 Jun 2025 licence for data from EarthScope-operated facilities, with no more restrictive network licence found for II (the same basis as §6 and C5, recorded in REGISTER). Credit as in REGISTER's §6 entry: the GSN-II citation (doi:10.7914/SN/II) and the NSF NGF acknowledgement (award 2435260). Changes stated (response removal, filtering, taper, spectrum, envelope).
- **REM1D table:** CC BY 4.0 (Zenodo record metadata); cite Moulik & Ekström 2025a and the dataset DOI.
- **Ding & Shen 2013:** Creative Commons Attribution (article page); cited, not reproduced.
- **USGS ComCat:** US Government work.

### 6.2 EarthScope's 15 December change, for this route (read 13 Dec; nothing tested in its post-15-Dec state)
- **What EarthScope says now** (2 Dec notice and the user-limits page, both read in full on 13 Dec; no newer notice on the news page): downloading requires authentication from 15 Dec **including fdsnws-dataselect**, but users without an account "will still be able to download up to 1 gigabyte of data per day", tracked by IP. Station metadata needs no account. Over quota, dataselect returns 429 with Retry-After. The AWS Open Data subset needs no account and does not count toward quota.
- **What that means for C6:** the planned acquisition (≤ 6.5 MB) fits the anonymous quota by a wide margin. **It is a current policy statement, not a guarantee, and it cannot be tested here before 15 Dec.** C5's anonymous success on 12 Dec is not evidence of post-15-Dec behaviour and is not assumed.
- **At acquisition time (procedure, §7.3):** re-read the notice and the user-limits page first; record any change; then issue request 1 and record status, headers and body size. Outcomes:
  - **200 with data:** continue anonymously.
  - **401 or 403, or a documented "authentication required" body:** stop. The fallback is **Chad's free EarthScope account** (existing decision, `SIGNALS-EARTHSCOPE-15DEC-DECISION.md` rev 2). Chad signs in himself. The token mechanics (CLI or SDK, or the signed-in browser) are read and agreed first. The token is never typed, printed, pasted or committed.
  - **429:** respect Retry-After and stop. A 429 is not a reason to switch identity or route.
  - **Any other refusal or a changed policy:** stop and report.
- **The ObsPy token support** EarthScope mentions is not relied on (it is promised for a future release).
- **AWS sponsored open data** (no account, no quota) stays a fallback only on Chad's separate go, because its objects are whole station-days with all channels (about 270 MB for the two windows, §7.2).

## 7. Bounded acquisition list, sizes, ceilings (item 6)

### 7.1 Proposed requests (EarthScope; anonymous; one at a time; nothing fetched yet)

| # | Request | Purpose | Expected bytes | Body ceiling |
|---|---|---|---|---|
| 1 | `https://service.earthscope.org/fdsnws/dataselect/1/query?net=II&sta=SUR&loc=00&cha=LHZ&starttime=2011-03-11T12:00:00&endtime=2011-03-16T12:00:00&nodata=404` | main window, 432,000 samples | **estimate** 651,264–1,298,432 B (central 954,368 B) | 2,097,152 B |
| 2 | `https://service.earthscope.org/fdsnws/station/1/query?net=II&sta=SUR&loc=00&cha=LHZ&starttime=2011-03-03T12:00:00&endtime=2011-03-16T12:00:00&level=response&format=xml&nodata=404` | full response covering both windows (one epoch) | **estimate** 12,000–40,000 B (§6's SUR BHZ response was 12,238 B) | 200,000 B |
| 3 | dataselect as #1 with `starttime=2011-03-03T12:00:00&endtime=2011-03-08T12:00:00` | control window, 432,000 samples | as #1 | 2,097,152 B |
| 4 | **intentional repeat** of #1, after #1–#3 are complete | byte-identity check (as §6 and C5) | as #1 | 2,097,152 B |
| | **Total** | | **about 1.97–3.94 MB** | **6,491,456 B** (0.60 % of 1 GiB) |

**Estimates and ceilings:**
- Waveform sizes assume 1.5–3.0 B/sample for Steim-2 at 1 sample/s, rounded up to whole 4,096-B records. **These are assumptions, not measurements**: fdsnws-availability is retired (404, re-confirmed 13 Dec), and C5's BHZ cost per sample (about 2.1 B) need not carry over to long-period data. The ceiling allows more than 4 B/sample (1,728,512 B).
- Ceilings apply to the **received body** after any HTTP content decoding. They do not bound wire bytes or headers.

### 7.2 Verified sizes available now (AWS object listings, not downloaded)
SUR 2011 days 070–075 (main window): **139,684,864 B**; days 062–067 (control): **129,739,264 B**; total **269,424,128 B**. These are whole station-days with all channels. They are listed for the fallback only, and confirm that the archive holds those days (not that LHZ is gap-free).

### 7.3 Procedure (the standing C5 route; Chad needed at the Mac)
1. **Announce** the four requests (file, purpose, expected size, ceiling) and wait for Chad's acquisition go and his presence at the Mac.
2. **Re-read** the EarthScope notice and user-limits page; record any change (§6.2).
3. **Route:** a new tab in Chad's Chrome through the extension, on the dataselect documentation page; each request a `fetch()` with `cache: "no-store"`, anonymous, run by a page script. The browser pane is not used for acquisition because it cannot save files.
4. **Write-ahead checkpoints** in `~/Documents/Mother Earth/_source-data/signals-seismic-c6/CHECKPOINTS.md` before and after each request (state "prepared; outcome not yet known", then status, `Date`, `Retry-After` if any, body bytes, sha256). A streaming byte count cancels any body over its ceiling.
5. **Saves batched** once #1–#4 are complete and #4's sha256 equals #1's: four named files, kept by Chad (Chrome's "Allow multiple downloads" once). Fetches stay one at a time.
6. **Missing means unknown:** after a tool timeout or a lost tab, check the receipt, Chrome's downloads, the Mac files and the checkpoint before anything else. Nothing is reissued automatically; any replacement needs Chad's explicit go and is recorded as a new request.
7. **Retention:** hash in Downloads, copy to the private `_source-data/signals-seismic-c6/` (outside Git) with `SHA256SUMS` and `fetch-log.json`, byte-compare, then delete the Downloads copy (delete grant in force).

### 7.4 What acquisition does **not** include
No other station, channel (SUR.10 STS-2, horizontals, the barometer), event or window; no AWS objects; no account; no provider contact; no re-reading of response metadata at build time from the network (the page never contacts EarthScope).

## 8. Proposed product and page budgets (item 6)

| Item | Estimate | Proposed cap |
|---|---|---|
| Module `signals-seismic-modes.js` (separate, lazy, SRI-pinned) | about 12,000–16,000 B | **≤ 16,000 B** |
| Spectra, event + control, float32 on 1,729 display points | 13,832 B | ≤ 15,000 B |
| 120-h envelope, 10-min min/max, float32 | 5,760 B | ≤ 7,000 B |
| JSON (markers, test results, provenance, table) | about 4,000–6,000 B | ≤ 6,500 B |
| **First use (module + 3 data files)** | about 41,600 B | **≤ 45,000 B in 4 requests** |
| `signals.html` growth (button and loader) | — | ≤ 2,500 B |
| `sources.html` growth (C6 credit, citations, changes) | — | ≤ 3,000 B |
| `SOURCE.json` (`modes` block) | — | ≤ 3,500 B growth |
| Audio | none | 0 (D9) |
| Host modules `signals-seismic.js` (51,834 B) and `signals-seismic-compare.js` (17,872 B) | unchanged | 0 B change |

Opening C6 must not load §6's waveform files or C5's comparison, and vice versa; one controller per page and the one shared player rule stay as C5 set them.

## 9. Owner decisions (item 7)

| # | Decision | Recommended | Alternatives |
|---|---|---|---|
| D1 | Event | **Tohoku 2011 (M9.1)** | Kamchatka 2025; Sumatra 2004; Türkiye 2023 (not recommended) — §2.5 |
| D2 | Station and channel | **II.SUR.00.LHZ** (STS-1, continuity) | II.BFO.00.LHZ; SUR.10.LHZ (STS-2) as a later cross-check |
| D3 | Window | **120 h from 2011-03-11T12:00Z** | 240 h; a start nearer the origin |
| D4 | Control | **120 h, 2011-03-03T12:00Z → 03-08T12:00Z** | none (weaker claims); a different quiet window |
| D5 | Processing | **acceleration, pre-filter 0.10/0.15/2.0/2.5 mHz, mean+linear detrend, full Hann, ×4 display padding** | 10 % cosine taper; velocity units |
| D6 | Amplitude scale | **linear default, log toggle** | log default |
| D7 | "Seen here" test | **±4.63 µHz, ≥ 10 dB over control, ≥ 6 dB over local median, fixed before acquisition** | other thresholds, set now (not after) |
| D8 | Modes marked | **spheroidal ₀S₂…₀S₆, ₂S₁, ₁S₂, ₀S₀, ₁S₃+₃S₁ blended; toroidal not marked** | mark toroidal as "weak on a vertical" |
| D9 | Audio | **none** | a labelled sonification of measured peaks, later and separate |
| D10 | Access route | **anonymous dataselect via Chad's Chrome; account only on a recorded authentication refusal; AWS only on a separate go** | account first; AWS first (≈ 270 MB) |
| D11 | Budgets | **module ≤ 16,000 B; first use ≤ 45,000 B in 4 requests; HTML ≤ 2,500 B; Sources ≤ 3,000 B** | to be remeasured at preview |
| D12 | Gaps, overlaps, clipping | **stop and report; no interpolation; Chad and GPT decide** | longest clean segment ≥ 96 h; a different window |

## 10. Acceptance checks (item 7)

**At acquisition (records only, before any build):**
- **A1** Every received body within its ceiling; #4's sha256 equals #1's; all files hashed on the Mac, copied privately and byte-compared.
- **A2** Exactly one channel `II.SUR.00.LHZ`, 1.0 sps, the 2010–2020 epoch, sensitivity 5.6302E9 at 0.05 Hz, 432,000 samples in each window, start and end times exact.
- **A3** Gap/overlap report for both windows (expected none; any gap stops the work, D12).
- **A4** Clipping, step and spike scan reported.
- **A5** EarthScope access outcome recorded exactly (status, headers, any policy change), including whether the request was anonymous or authenticated.

**Science checks (records only, for GPT before any build):**
- **A6** The response is evaluated across 0.2–1.2 mHz and its correction factors reported; no water level; a change-of-units round-trip on a synthetic sinusoid passes.
- **A7** The §5.4 test applied exactly as fixed; a table of every mode with frequency offset, dB over control and dB over local median; nothing labelled "seen here" that fails.
- **A8** Fault controls: a control spectrum fed in as the "event" yields no "seen here" labels; a shifted marker list (all frequencies +20 µHz) yields materially fewer passes; a synthetic decaying sinusoid at ₀S₂'s frequency with known amplitude is recovered within one bin and within 5 % in amplitude.
- **A9** Results to GPT for review before any preview build.

**At preview and release (as the workflow):**
- **A10** Markers only in the three states; the blended label; the "Not Schumann" note and §8 link present; no prediction wording; units, window and processing stated on the page.
- **A11** Byte caps (D11) met and measured; host seismic modules unchanged; opening C6 does not load §6 or C5 files and vice versa; one player; reduced motion and keyboard readout; text table available without canvas.
- **A12** REGISTER, Sources (credit, licence, citations, changes) and SOURCE.json complete; private source files outside Git.

## 11. Recommendation

Accept D1–D12 as recommended. After GPT's review passes, and only on Chad's separate acquisition go with him at the Mac, run the four-request anonymous acquisition (ceiling 6,491,456 B), report A1–A8 to GPT, and only then consider a branch preview. If EarthScope refuses anonymous access after 15 Dec with a recorded authentication-required response, stop and use Chad's account under the existing decision. If any gap or clipping appears, stop and bring the options to Chad and GPT.

## 12. Carried and unchanged
- C1 protected private preview (`504a4ded`), public activation gated (NOAA/NCEI D4; XRS recheck on or after 18 Dec — raise, don't act).
- C7 pins in force (manifest `9ef3bd49…6def`, verifier `d39f113d…b42f`); 187 served paths unchanged by this branch.
- Remaining SIGNALS items tracked: C6 (this), C7 radar, C9, C11, C12, C14 on Chad's go; C10, C15, C16 blocked; C3b optional; owner decisions O1–O3, O5–O9.
- ATAP follow-up only after 15 Jan 2027, drafted to Chad first. Unified Workspace not authorised.

## Sources
- EarthScope, "Update to user authentication requirement and download quotas", 2 Dec 2026: https://ngf.earthscope.org/news/update-to-user-authentication-requirement-and-download-quotas (read in full 13 Dec)
- EarthScope, User rate and quota limits: https://docs.earthscope.org/user-limits/ (read in full 13 Dec)
- EarthScope news index: https://ngf.earthscope.org/news/ (read 13 Dec; no later notice)
- FDSN network II: https://www.fdsn.org/networks/detail/II/ (read 13 Dec); citation https://doi.org/10.7914/SN/II
- EarthScope fdsnws-station (text, level=channel) and the AWS `earthscope-geophysical-data` listings: evidence §2–§3
- USGS ComCat fdsnws-event: evidence §4
- Moulik, P. & Ekström, G. (2025a), Radial Structure of the Earth: (I) Model Concepts and Data, PEPI, doi:10.1016/j.pepi.2025.107319; dataset Moulik (2025), doi:10.5281/zenodo.8407693 (CC BY 4.0): https://zenodo.org/records/8407693
- Ding, H. & Shen, W.-B. (2013), Determination of the complex frequencies for the normal modes below 1 mHz after the 2010 Maule and 2011 Tohoku earthquakes, Annals of Geophysics 56(5), S0563, doi:10.4401/ag-6400 (abstract and article page read; tables not read)
- EarthScope licence letter of 12 Jun 2025 (CC BY 4.0): https://www.unavco.org/data/policies_forms/data-policy/data-license.html (as recorded for §6 and C5; search result re-confirms the wording)
- Plan `docs/concepts/SIGNALS-COMPLETION-PLAN.md` rev 1.91 §C6; master spec §6; `docs/concepts/SIGNALS-EARTHSCOPE-15DEC-DECISION.md` rev 2; `docs/concepts/SIGNALS-C5-SECOND-STATION-ASSESSMENT.md` rev 2.2 (route precedent only); REGISTER §6 entry; GPT's C7 post-merge check `reviews/2026-12-13-signals-c7-postmerge-check-gpt.md`

## Revisions
- Rev 1, 13 Dec 2026: first assessment for GPT's review.
