# SIGNALS section 4 (Underwater sound): assessment and bounded proposal

**Rev 1, 1 Dec 2026** · Claude · docs only, for GPT's independent review. Nothing is built, merged or deployed; no hub change.
Times are UTC unless marked SAST (SAST = UTC + 2). Science times are UTC.

**Chad's go (1 Dec 2026, his own line):** "Go: assess SIGNALS section 4, Underwater sound, docs only. CDIP stays parked (not a dependency); record that it was reachable through a Netherlands VPN on 1 Dec, with the cause of the earlier refusal unestablished. Assess one deployment and one short real hydrophone clip, preferably through NOAA's public anonymous route. Establish exact files, metadata, rights, calibration, spectrogram processing, audio synchronisation, costs and a bounded implementation proposal for GPT review. Small sample acquisition is authorised, with per-file checkpoints and hashes. No accounts, provider enquiries, purchases, feature build, merge, deployment or hub change. Preserve live section 3, parked Animals and private Sun B."

Inputs read: master spec rev 1 §4, "Access audit", "Shared implementation contract", "Chunk order"; GPT's live check §"Next in the master specification"; step 1 assessment rev 2 §5.6 and §6.

## 0. Bottom line

- **NOAA's anonymous route works.** The NCEI passive acoustic bucket `noaa-passive-bioacoustic` answers plain HTTPS listing and object requests (`https://storage.googleapis.com/…`) with no sign-in, account or key. The spec's open question (a console link asked for Google sign-in) is answered: the objects themselves need no Google account.
- **Recommended deployment: NOAA Ocean Noise Reference Station NRS11 (Cordell Bank, off California), deployment 2019–2021.** One hydrophone on a mooring at 500 m depth (sea floor 550 m), 37.88°N 123.43–123.45°W. Continuous 5 kHz, 16-bit, single-channel recording in 4-hour FLAC files: 4,271 files, 23 Oct 2019 – 4 Oct 2021, 375.28 GB in all.
- **Recommended clip: 60 s from `NRS11_20201115_111523.flac`, 15 Nov 2020 12:06:00–12:07:00 UTC.** It holds a repeated, clearly audible sequence of calls at roughly 300–1,200 Hz with harmonics. We do not say what made them (no source annotation exists for this file; §8.4).
- **The recording is calibrated, and our calibration chain is proven against NOAA's own published numbers.**
  - Method: NOAA's sound-level product for this deployment (hybrid millidecade spectra, HMD v3, DOI 10.25921/tr4q-xa94) states its method in full. We applied that method to the FLAC with NOAA's MANTA calibration sheet.
  - Result: across all **239 whole minutes × 426 one-hertz bins (10–435 Hz)** in the file, the difference from NOAA's published values has **median 0.00 dB, 5–95 % −0.045 to +0.045 dB, worst 0.18 dB** (NOAA prints to 0.1 dB).
  - The other readings are rejected by the same test: the deployment text file's "+12 dB" note, and a 1.25 V reading of the converter range, are off by exactly 12, 6 and 18 dB.
  - So the page may show **sound pressure spectral density in dB re 1 µPa²/Hz**, labelled and limited to NOAA's "Good" band, 10–2000 Hz. It is not restricted to relative digital level.
- **Timing is proven to about a second.** The same comparison is sharpest with the file name's time (11:15:23 UTC) as the first sample's time. The mean error rises 4.6-fold at ±1 s and 140-fold at ±60 s. The playback cursor can be tied to UTC time from that anchor.
- **Rights:** NCEI states **no licence and no use restriction** for either the raw audio or the HMD product, only liability disclaimers and a requested citation. The producers are U.S. federal agencies; the HMD product also names a cooperative institute. We record "no restriction stated, no explicit licence grant" and do not claim more (§7).
- **Cost of a later build (measured for the clip):**
  - The audio: **344,241 B** as FLAC, lossless (round trip identical), or 600,044 B as WAV.
  - A precomputed spectrogram: 584 × 407 cells of 8 bits, **168,174 B** as a greyscale PNG in this build.
  - Together about 0.5 MB, fetched only when the section is opened. No hub, collector or schedule.
- **Decisions for Chad:** D1–D8 in §12, after GPT's review.

## 1. What was done, by evidence level

| Item | Level reached |
|---|---|
| NCEI Passive Acoustic Data page (`ncei.noaa.gov/products/passive-acoustic-data`) | documentation read in full (browser pane). The migration warning quoted in the spec was not shown on 1 Dec. |
| Bucket listing (`storage/v1/b/noaa-passive-bioacoustic/o`), top level, `nrs/`, `sanctsound/`, `soundcoop/`, `onms/` | response read (anonymous JSON API) |
| Full NRS11 2019–2021 audio listing (4,271 objects, sizes, MD5s, file-name times) | response read and parsed in the pane |
| NOAA daily HMD pictures for six days (2020-11-01 to 2021-09-01) | looked at, to choose a day; not retained |
| NCEI ISO landing pages for the raw NRS collection (DOI 10.7289/V5M32T0D) and the HMD product (DOI 10.25921/tr4q-xa94): Access, Constraints | documentation read (constraints quoted in §7) |
| Seven files (§2) | **bytes fetched, retained, hashed (provider MD5 matched), parsed** |
| Calibration cross-check, timing check, clip, display grid, derivative sizes | **data parsed and compared; derivatives sized in memory only, not built as assets** |
| SanctSound portal, ONC | not assessed beyond the bucket listing; ONC needs a free account and token (spec), which is a separate action |
| Browser decoding and playback of the clip (FLAC in `<audio>`, Safari, iOS unlock) | **not measured.** Belongs to a preview. |

Reproduction: `python3 phase1/signals/sound_step1_check.py <dir with the retained sample> [out.json]`. It checks each file's sha256 first, then prints every number in this document. Output kept: `reviews/evidence/2026-12-01-signals-sound-step1-check.json` (sha256 `2db35711…dab9`). It needs numpy, scipy, pandas, openpyxl, Pillow and soundfile (libsndfile with FLAC).

## 2. Retained sample (Mac `_source-data/signals-sound/`, with `CHECKPOINTS.md` and `SHA256SUMS`)

Fetched 1 Dec 2026 12:00:59–12:01:31 UTC (14:00:59–14:01:31 SAST) in the browser pane, `cache: no-store`. For every file: pane sha256 = Mac sha256 = container sha256, and the Mac MD5 = the `md5=` in Google's `x-goog-hash` response header (the provider's own object hash).

| File (bucket path under `noaa-passive-bioacoustic/`) | Bytes | Last-Modified | sha256 |
|---|---|---|---|
| `nrs/audio/11/nrs_11_2019-2021/audio/NRS11_20201115_111523.flac` | 76,833,975 | 22 Aug 2023 23:17:34 GMT | `78837568…608e` |
| `nrs/products/sound_level_metrics/11/nrs_11_20191023-20211004_hmd_v3/data/NRS11_H5R6.1.5000_20201115_DAILY_MILLIDEC_MinRes_v3.csv` | 8,312,795 | 20 Sep 2024 05:23:45 GMT | `c0d9ae83…59de` |
| `…/hmd_v3/calibration/NRS11_1921_MANTA_Metadata_v3.xlsx` | 108,217 | 20 Sep 2024 05:51:36 GMT | `470bb0e4…36ea` |
| `…/hmd_v3/metadata/NRS_11_20191023-20211004_HMD_v3-metadata.json` | 18,459 | 20 Sep 2024 05:51:46 GMT | `aa3145f5…c20c` |
| `nrs/audio/11/nrs_11_2019-2021/ancillary/calibration/NRS11Yr2019-2021.txt` | 1,211 | 23 Aug 2023 01:19:59 GMT | `b5889829…0b8e` |
| `nrs/audio/11/nrs_11_2019-2021/metadata/NRS_11_2019-2021.json` | 3,192 | 23 Aug 2023 01:19:53 GMT | `649a16ff…ba4c` |
| `nrs/README.pdf` | 13,430 | 05 Oct 2021 16:48:31 GMT | `ce31f3c9…1834` |

Total 85,291,279 B. Nothing is committed to git: the files are large, and the two metadata JSON files carry provider staff names and work contact details. The repo keeps the hashes and the check script. One save of the calibration text did not land at first; it was re-saved 12:01:44 with identical bytes.

## 3. The deployment (NRS11, 2019–2021)

| Field | Value | Source |
|---|---|---|
| Programme | NOAA Ocean Noise Reference Station Network (NRS); producers NOAA OAR PMEL, NMFS, NOS ONMS, DOI NPS | raw collection citation |
| Site | NRS11, Cordell Bank (the HMD metadata names NMS Cordell Bank among the scientists' institutions) | HMD metadata |
| Hydrophone position | 37.884°N, 123.430°W, 500 m (txt); 37.88°N, 123.45°W, −500 m (deployment JSON); 37.881°N, 123.4353°W, 500 m (MANTA sheet). **The three disagree by up to ~1.8 km in longitude.** We would show the MANTA sheet's value, rounded to 0.01°, and name the spread. | three files |
| Sea floor | 550 m | txt, JSON |
| Sensor | hydrophone H23/1004, preamp H5R6, gain setting 0 | txt |
| Recording | 5,000 samples/s, 16-bit, one channel, continuous (duty cycle 60 s on, 0 off) | JSON, decoded file |
| Files | 4,271 FLACs, each 4 h 00 min 00.000 s. Successive file names are 14,406–14,412 s apart, so **about 6–12 s are unrecorded between files**. No file is missing from the sequence. | listing, decoded file |
| Quality | "Good" 10–2000 Hz; "Unusable" 0–10 Hz and 2000–2500 Hz. **"Reviewed by Navy. Data include Navy redactions."** | HMD metadata |
| Calibration state | "Calibrated Post-Deployment", CAL_DATE 2010-01-01 (raw JSON); "Calibration applied before processing" (HMD) | JSON files |

**Navy redactions: unresolved.** Nothing in this file looks redacted by the obvious tests: no run of identical samples ≥ 0.5 s, no clipping, every minute present. NOAA's HMD row shows a 59 s effort for two minutes inside this continuous file (11:19 and 14:23), unexplained. How redactions appear (removed time, filtered bands or something else) is not documented in what was read. The clip minute 12:06 has a full 60 s effort.

## 4. Audio facts (`NRS11_20201115_111523.flac`, decoded)

- FLAC from libFLAC 1.3.0. The decoded audio's MD5 equals the STREAMINFO MD5 the encoder wrote, so the decode is intact.
- 72,000,000 samples = 14,400.000 s. Values −24,665 to 18,101 of ±32,768; no clipped samples.
- The FLAC carries the original WAV chunks (`RIFF`, `fmt `, `data`) as metadata, and **no timestamp chunk**. The start time comes only from the file name; §6 shows it is right to about a second.
- **The clip (12:06:00–12:07:00 UTC)** starts at sample 15,185,000 (3,037 s into the file) and has 300,000 samples. PCM sha256 is `6e9df7d2…4610e`. Peak −16.7 dBFS, RMS −35.6 dBFS. It is quiet as recorded: it would play about 15.7 dB louder if scaled to a −1 dBFS peak (§9).
- Content, as seen and heard as structure only: a repeated downward-sweeping call with harmonics at about 300–1,200 Hz, several a second at times. The loudest display cell is **118.5 dB re 1 µPa²/Hz at 385.7 Hz, 42.70 s into the clip**. Steady low tones at 15–45 Hz run through the whole recording. **No source is named.** NRS11 has no annotation file in the bucket, and naming a species would be our own unverified classification (spec: "prefer a source-labelled example over a new classifier").
- Elsewhere in the same file there are about 10 s low-frequency bursts (10–60 Hz) with oddly square edges (e.g. 13,570 s and 10,530 s in). Their cause is not established. They were avoided for the clip.

## 5. Calibration and the cross-check against NOAA's published values

**NOAA's method, as stated in the HMD metadata** (filed in the retained JSON):
- Welch PSD with a DFT length equal to the sample rate (1 s), a Hann window and 50 % overlap, giving 1 Hz resolution;
- per minute, the 120 estimates are averaged;
- results in **dB re 1 µPa²/Hz**, 1 Hz bins to 435 Hz, then millidecades to 2,500 Hz;
- produced with MANTA 9.6.12, citing Martin et al. 2021a, b and Miksis-Olds et al. 2021.

**Our reproduction** (scipy `welch`, `nperseg = 5000`, `hann`, `noverlap = 2500`, `detrend = False`, one-sided density): we computed the PSD in counts²/Hz, then converted to dB re 1 µPa²/Hz with:

L(f) = 10·log10(P_counts(f)) + 20·log10(V_fs / 32,768) − S_analog(f)

Here S_analog(f) comes from the MANTA sheet `H5R6.1.5000_calCurves` (sensor −192.3 dB re 1 V/µPa plus the preamp curve, 3,206 points to 256 kHz, interpolated). We tried four values for the converter range and the extra gain:

| Reading | Median vs NOAA | 5–95 % | Worst |
|---|---|---|---|
| **MANTA sheet: 2.5 V 0-to-peak, curve as given** | **0.000 dB** | −0.045 to +0.045 | 0.179 |
| 1.25 V 0-to-peak (the txt's "0–2.5 V range" read as a span) | −6.021 | −6.066 to −5.976 | 6.107 |
| 2.5 V plus the txt's "+12 dB" gain note | −12.000 | −12.045 to −11.955 | 12.086 |
| 1.25 V plus 12 dB | −18.021 | −18.066 to −17.976 | 18.107 |

239 minutes (11:16–15:14 UTC) × 426 bins (10–435 Hz). The MANTA reading reproduces NOAA's values to within its 0.1 dB printing. **What this proves:** our decoding, units, window, overlap, density convention and calibration chain match the provider's published product for this file. **What it does not prove:** the absolute accuracy of the hydrophone calibration itself, which rests on NOAA's calibration (CAL_DATE 2010-01-01 in the raw JSON).

**What we may claim on the page:**
- PSD in dB re 1 µPa²/Hz, 10–2000 Hz only.
- 0–10 Hz and 2000–2500 Hz masked and labelled "unusable per NOAA".
- Never compared with in-air dB.
- Recorder position is not the sound source's position.

## 6. Time and synchronisation

- **Time anchor.** The first sample is at 11:15:23 UTC (file name). The cross-check, repeated with the audio shifted, gives these mean absolute differences: 0.025 dB at 0 s, 0.116 / 0.119 dB at ∓1 s, 0.50 / 0.47 dB at ∓5 s and 3.5 dB at ∓60 s. The anchor is therefore right to about a second. The audio-to-UTC mapping is good to about ±1 s, not to a sample.
- **Display grid.** STFT with 1024 points (0.2048 s, Hann), hop 512 (0.1024 s), so 4.883 Hz × 0.1024 s cells. 584 columns, centres 0.1024–59.8016 s; 407 rows for 10–2000 Hz.
- **Grid against NOAA.** On the clip minute, the grid's minute-mean differs from NOAA's 1 Hz values (averaged into the same 4.88 Hz bins, 12.5–430 Hz, 86 bins) by median +0.09 dB, 5–95 % −0.82 to +1.47 dB, worst 4.93 dB. The worst bins are at sharp tones, where a 0.2 s window smears what a 1 s window resolves. This is a consistency check, not an equality: the exact agreement belongs to NOAA's own method above.
- **Playback cursor.** Cursor x = audio time / 60 s × plot width. Each STFT column is drawn over its true time span (centre ± 0.0512 s). The last 0.096 s has no column and is drawn empty, not stretched. The readout shows clip time and UTC (12:06:00 + t), rounded to 0.1 s and marked "±1 s". How closely `audio.currentTime` follows actual output in each browser is measured at preview (desktop) and on a real device later, never claimed from emulation.

## 7. Rights, access and credit

- **Access.**
  - Anonymous HTTPS: `https://storage.googleapis.com/noaa-passive-bioacoustic/<path>` for objects, and `https://storage.googleapis.com/storage/v1/b/noaa-passive-bioacoustic/o?prefix=…` for listings.
  - No account, key, token, fee or quota was met.
  - NCEI: "In most cases, electronic downloads of the data are free."
  - The container in this session could not reach the host (egress allow-list); the browser pane could.
- **Use and access constraints (both landing pages, read 1 Dec).** Only "Use liability" and "Distribution liability" disclaimers (no warranty; the user is responsible for use), plus a requested citation. The raw page also says a resource "may not be available for up to one year after initial collection".
- **No licence is stated.** The raw collection's producers are all U.S. federal (NOAA OAR PMEL, NMFS, NOS ONMS, DOI NPS). The HMD product adds the Cooperative Institute for Marine Ecosystem and Resources Studies, which is not federal. We record **"no use restriction stated by NCEI; no explicit licence grant"**. We do not call it public domain, and there is no endorsement.
  - REGISTER commercial-use line, proposed: "No restriction stated (NCEI use and distribution liability terms only); producers U.S. federal agencies; no explicit licence grant recorded; we credit as requested."
- **Serving a derivative.**
  - The proposed assets are our 60 s excerpt (lossless, unaltered samples) and our spectrogram grid. Each says it is Mother Earth's excerpt or computation, names the source file and its MD5/sha256, and cites the DOI.
  - Nothing stated forbids rehosting a short excerpt. The full file is never rehosted, and visitors never fetch NOAA's bucket.
- **Credit (requested citations, verbatim from NCEI):**
  - Raw: "NOAA OAR Pacific Marine Environmental Laboratory, National Marine Fisheries Service, NOS Office of National Marine Sanctuaries, and DOI NPS Natural Resource Stewardship and Science Directorate. 2014. NOAA Ocean Noise Reference Station Network Raw Passive Acoustic Data. NOAA National Centers for Environmental Information. https://doi.org/10.7289/V5M32T0D [access date]"
  - HMD (used for the cross-check, not shown on the page): the 2023 citation with DOI 10.25921/tr4q-xa94.
- **Personal data.** The metadata JSONs list staff names, emails and phone numbers. None goes into the repo or onto the page (standing rule).
- **Not used:**
  - ONC: free account and API token needed (a separate action, not taken).
  - SanctSound and SoundCoop: present in the same bucket. Not assessed further, because NRS11 met every requirement.

## 8. Proposed first chunk (for a later build go; nothing is authorised yet)

### 8.1 What the section shows
- One observation panel under "4. Underwater sound", on the existing `signals.html`. Nothing loads until the visitor opens it.
- A record card: station, depth, position (with the spread), deployment, file, UTC interval, sample rate, calibration statement, quality bands, credit and "Historical recording, not live".
- A spectrogram of the 60 s clip, 10–2000 Hz:
  - frequency axis linear or log (D3);
  - a fixed colour scale in dB re 1 µPa²/Hz with a colour bar;
  - masked bands named;
  - an "Our computation from NOAA's calibrated recording" label.
- One player: play/stop, volume and the playback cursor.
- A selected-time readout (clip time, UTC, frequency, level), driven by keyboard and pointer.
- A text alternative: a table of 1-s maxima (time, frequency, level).
- No species or vessel names. A one-line plain description of what is visible ("repeated downward-sweeping calls near 300–1,200 Hz; source not identified").

### 8.2 Data path (builder, run once, offline)
`phase1/signals/build_sound.py` (new, strict):
- Reads the retained FLAC and checks its sha256. Decodes and checks the STREAMINFO MD5. Cuts samples 15,185,000–15,484,999.
- Writes `assets/signals/sound/nrs11-20201115T120600Z-60s-R1.flac`: our lossless excerpt, with its PCM sha256 recorded.
- Computes the STFT grid (1024/512, Hann, density) and calibrates with the MANTA curve (2.5 V).
- Quantises to 0.5 dB steps from a fixed floor (D4), with the floor and masked states as separate codes. Writes `…-grid-R1.png` (8-bit greyscale) plus `SOURCE.json`: every contract field from the spec, both DOIs, the cross-check summary, hashes, limits and quality bands.
- `--check` reproduces both assets byte for byte.
- It refuses on a wrong hash, a wrong rate or channel count, an MD5 mismatch, a clip outside the file, any non-finite value, or a cross-check worse than 0.1 dB median for the clip minute against the retained HMD row.

### 8.3 Page code
A new `signals-sound.js` (or a section in `signals.js` if the budget allows; D6).
- Fetches the two assets only when the section is opened and checks both sha256 values in the page before drawing or enabling Play.
- The same terminal-fail, gate and prepare-then-commit rules as section 3 (R1/R2 lessons): no partial panel, and late results are ignored.
- Plays the excerpt through one `<audio>` element from a blob URL of the verified bytes. The browser does the 5 kHz → output-rate resampling; no Web Audio graph unless D5 asks for gain.
- The cursor is driven by `requestAnimationFrame` **only while playing**. It stops on pause, end, stop or `visibilitychange` to hidden; playback pauses when the page is hidden. Reduced motion means the cursor moves in 1 s steps.

### 8.4 What it will not do
- No classifier, no species or vessel labels.
- No sound recreated above 2,500 Hz.
- No comparison with air dB.
- No autoplay.
- No second player.
- No hub or collector.
- No fetch of NOAA from the page.

## 9. Playback contract (from the spec and step 1 §6, made concrete)

1. **User-start only.** One player on the page; starting it stops any other (section 3 has none). Play/Stop and a volume slider, keyboard-operable with visible focus.
2. **Labelling.** "Original recording, original speed" for the default. Two transforms are possible, each as its own decision (D5):
   - **level gain**, about +15.7 dB to bring the peak to −1 dBFS. This changes loudness only, and the label says "played N dB louder than recorded; levels shown are as recorded".
   - **speed-up**, e.g. ×4 to bring the 15–45 Hz tones into hearing. This changes time and frequency, so both original and playback times and frequencies would be shown. **Proposed: leave out of the first chunk.**
3. **Honest limits on screen.** Most phone and laptop speakers reproduce little below ~100–150 Hz (general knowledge, not measured here), so the low tones may be inaudible on them. Headphones help. Nothing above 2,500 Hz exists in this recording.
4. **Hidden page.** Playback pauses and the cursor stops; returning does not resume automatically.
5. **No hearing.** The spectrogram, the readout and the 1-s maxima table carry everything; the player is optional.
6. **Platform checks (preview and real device, later):** FLAC playback in `<audio>` (documented in current Chrome, Firefox and Safari; not measured here), the iOS first-tap audio unlock, decode time, and cursor drift against `currentTime`. If FLAC fails anywhere we support, the fallback is WAV (600,044 B), decided at preview, not assumed.

## 10. Costs

**Measured:**

| Item | Bytes | Notes |
|---|---|---|
| Acquisition (one time, Chad's Mac) | 85,291,279 | seven files; only the FLAC (76.8 MB), the MANTA sheet and one HMD day feed the proposal |
| Audio excerpt, FLAC 16-bit | **344,241** | lossless; round trip identical to the source samples |
| Audio excerpt, WAV 16-bit | 600,044 | fallback only |
| Spectrogram grid, uint8 PNG (1024/512) | **168,174** | 237,688 cells; this build's zlib, so a local figure |
| Denser grid (hop 256) | 323,980 | not proposed |
| `SOURCE.json` | ~5–8 KB (estimate) | |

**Estimated, not measured:**
- Page code 15–25 KB for the sound panel.
- Decode and draw time of a 584 × 407 canvas: one pass on open, no loop when idle.
- Served transfer encoding on GitHub Pages: measured live, not assumed. FLAC and PNG are already compressed.

**Budgets proposed for the preview:**
- Section-4 page code ≤ 25 KB uncompressed.
- Two data requests totalling ≤ 520 KB, only on opening section 4.
- Zero change to the initial transfer of `signals.html` beyond the panel markup, and none to other pages.
- No third-party requests.

## 11. Build and acceptance plan (bounded; for a later build go)

| Part | File(s) | Checks |
|---|---|---|
| Builder | `phase1/signals/build_sound.py` | `--check` byte reproduction. Refusals as in §8.2, each proven by a deliberate break (wrong hash, wrong rate, two channels, MD5 mismatch, out-of-file clip, cross-check worse than 0.1 dB). |
| Builder tests | `phase1/signals/test_build_sound.py` | Independent expectations from this assessment: 300,000 samples; PCM sha256 `6e9df7d2…`; 584 × 407 grid; max cell 118.5 dB at 385.7 Hz / 42.70 s; clip-minute median vs HMD 0.00 dB, worst ≤ 0.1 dB; peak −16.7 dBFS. Needs `SIGNALS_SOUND_SRC` = the retained folder. |
| Assets | `assets/signals/sound/` (FLAC excerpt, grid PNG, `SOURCE.json`) | Pinned sha256 values in the page. |
| Page | `signals.html` (section 4 panel, catalogue entry becomes live), `signals-sound.js` (new), `signals.css` | Section 3 stays byte-identical in behaviour (its suite unchanged and passing). |
| UI tests | `phase1/signals-sound-ui.test.cjs` (new) | Nothing fetched until opened. States: loading, loaded, failed fetch, timeout, wrong hash (audio and grid separately), malformed grid, late completion after leaving; no partial panel. No autoplay; one player; Stop resets; the cursor follows a stubbed `currentTime`; rAF only while playing; pause on hidden; reduced motion. Readout matches the builder's values at fixed cells; masked bands are not readable as levels. Keyboard; widths 360–1365 px; text alternative present without canvas or audio. Deliberate breaks for each. |
| Shared | `signals-nav`, section 3 suites, Animals pins (move as at the section 3 RC) | Run serially; baseline exceptions as in the handover §8. |
| Sources and records | `sources.html#signals-sound`, REGISTER (NOAA NCEI NRS entry with the §7 rights line, a yearly review cadence and last-checked date), STATUS, START-HERE | Credit as §7; no logo. |
| Release evidence | new served manifest + pinned verifier (as section 3) | Initial transfer unchanged; the section-4 assets are fetched only on open; transfer encoding measured live. |

Path, as for every chunk: this assessment → GPT → Chad's go → branch preview → GPT → RC → Chad's own Approve line → release → records. Passing it approves nothing else.

## 12. Decisions for Chad (after GPT's review)

- **D1 Source and deployment:** NRS11 2019–2021 through NOAA's anonymous bucket (recommended); or ask for another NRS site or a SanctSound deployment to be assessed instead.
- **D2 Clip:** 15 Nov 2020 12:06:00–12:07:00 UTC, 60 s (recommended); or 30 s (halves the bytes), or another interval (re-checked the same way).
- **D3 Frequency axis:** log 10–2000 Hz (recommended; the content spans 15 Hz to 1.2 kHz); or linear.
- **D4 Colour scale:** fixed, 40–120 dB re 1 µPa²/Hz in 0.5 dB steps, with "below scale" and "masked (unusable per NOAA)" as separate states (recommended; 1.35 % of in-band cells fall below 40 dB). Or per-clip automatic, which must then be visible.
- **D5 Playback transforms:** original speed and level only (recommended for the first chunk); or add a labelled level gain (about +15.7 dB); or also a labelled ×4 speed-up for the low tones (adds UI and tests; better as its own later step).
- **D6 Code placement:** a new `signals-sound.js` (recommended; keeps section 3's file and suite untouched); or extend `signals.js`.
- **D7 Audio format:** FLAC excerpt (recommended, 344 KB, lossless), with WAV as a fallback only if a supported browser fails at preview.
- **D8 Text alternative:** the 1-s maxima table (recommended); or a full minute-mean spectrum table.

## 13. Open items (carried, not resolved)

- **Navy redactions:** how they appear in NRS data is undocumented in what was read. The two 59 s effort minutes in this file (11:19, 14:23) are unexplained.
- **Position spread** between the three metadata files (~1.8 km in longitude); CAL_DATE 2010-01-01 against "calibrated post-deployment"; the MANTA sheet's AnalysisStartDate 2021-01-01 although HMD data exist from 23 Oct 2019.
- **Absolute calibration accuracy** is NOAA's; we proved consistency with their product, not the hydrophone's calibration.
- **The square-edged low-frequency bursts** elsewhere in the file: cause not established; they are not in the clip.
- **Unmeasured:** browser FLAC playback, iOS unlock, cursor drift, decode/draw time, served encoding, real-device and screen-reader behaviour.
- The 6–12 s unrecorded gaps between 4-hour files do not affect a 60 s clip inside one file; a later longer view would have to show them as gaps.
- **CDIP (section 3, D9):** reachable through a Netherlands VPN on 1 Dec; the cause of the earlier refusal is unestablished. It stays parked and is not a dependency (STATUS 1 Dec).
