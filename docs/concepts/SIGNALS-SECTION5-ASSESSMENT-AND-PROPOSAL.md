# SIGNALS section 5 (Animal calls): assessment and bounded proposal

**Rev 2, 2 Dec 2026** · Claude · docs only, for GPT's recheck. Nothing is built, merged or deployed; no hub change. No new science download: rev 2 uses only the 29 retained objects and the already-retained PAD policy.
Times are UTC unless marked SAST (SAST = UTC + 2). Science times are UTC.

**Chad's go (2 Dec 2026, his own words):**
- First, after the brief: "ok lets start".
- Then, for the sample: "Go: download the bounded 29-file NOAA assessment set, approximately 5.5 MB, with exact paths, per-file checkpoints and hash checks. Address GPT's timing, identification, playback/bandwidth and location qualifications in the assessment. No build, merge, deployment or additional acquisition."
- GPT's four qualifications reached Claude only as that relay (no file). Rev 1 answered them in §5–§8.

**GPT's review of rev 1:** `reviews/2026-12-02-signals-section5-assessment-review-gpt.md`, filed unchanged, sha256 `5b50c23c…fb8f`. It asks for **REVISE before a build go**, with R1–R4 and notes N1–N3.

Chad relayed GPT's D1–D9 recommendations with that review. **The choices remain his, after GPT's recheck of this rev 2.**

## Rev 2 changes (GPT R1–R4, N1–N3)

| Item | Where | Change |
|---|---|---|
| R1 honest cells | §7 | Rev 1's size estimator filled empty time columns and invented narrow log rows. It is withdrawn, and a display contract replaces it. Cells are real STFT cells, with the window, overlap, PSD scaling and DC handling stated. Time cells are the hop interval around each window centre, and the uncovered lead and trail are "no cell". Frequency rows are whole FFT bins, merged (max-pooled) only where the log step exceeds one bin, and never narrower than a bin. The readout reports the row's real bin range and the cell's real interval. Codes and thresholds are explicit. Band states now separate "not in NOAA's clip", "removed by Mother Earth's resampling", "attenuated by the resampling filter" and "no cell", plus quality indicators (A's 20–50 Hz "Compromised"; below 20 Hz quality not stated by NOAA). A reference implementation is in the check script, with grid sizes measured: 156,210 B for the four. |
| R2 measured vs inferred | §3, §4, §7.3, §7.4 | Categorical "NOAA normalised / made it 21.45 dB louder" is replaced by the measured peaks (−9.997, −9.999, −9.999 dBFS) and a labelled inference. The 6× gain is an **estimated RMS ratio** (21.45 dB against scipy's default 1/6 resampler, 21.20 dB against every 6th sample), not NOAA's setting. The 6× file represents original frequencies up to about **166.7 Hz** only. The humpback's "0.06 %" is now the **source** share above 4 kHz (0.066 %, Welch estimate). The resampling filter is specified (601-tap Kaiser β 8.6, cutoff 3.8 kHz) and measured, including its transition band and the resulting change in mean square. "Lossless" applies to the FLAC encoding only. |
| R3 pinned metadata | §1, §2, §6, script | The script pins **all 29 objects** and the PAD policy (sha only, no download). It **asserts** the fields used: clip-package citation and empty processing fields; detection-product method phrases and DOIs; deployment positions, depths, sample rates and quality ranges. It reads no contact field into the output. The evidence hierarchy is restated: the clip name is NOAA's exemplar label, and the detection product is context from the same deployment, not identification of that excerpt. −0.864 s is **before** the clip. |
| R4 build contract | §11, §12 | Exact files, asset names, builder and input manifest, module and loader, metadata placement, Sources, REGISTER, Animals maintenance, manifest and verifier, records. One D8 route is recommended (a separate lazy module, section 4 untouched, one player enforced across both sections). Request and byte budgets are given per recording and for all, and the acceptance and break tests are listed. |
| N1 checkpoint sequence | §2; Mac `CHECKPOINTS.md` (appended) | Per-file checks in the pane (status, size, sha256) happened before each next fetch. The Mac/provider-MD5/copy verification of all 29 ran once, **after** all fetches and re-saves (03:14:05 UTC). That differs from a per-file Mac check before the next fetch, and is recorded as such. All checks pass. Nothing was re-acquired. |
| N2 enquiries | §9 | Watkins and Orcasound enquiries: **sent by Chad (as relayed in GPT's review); replies pending; no permission assumed.** Watkins stays excluded under its current terms unless an explicit exception arrives. Orcasound is licensed with conditions and not proposed for this chunk. Neither blocks NOAA. No further correspondence without Chad's instruction. |
| N3 wording | §8, §10 | Site ID and deployment coordinates are authoritative, and the portal caption is a recorded discrepancy, not a proven defect. Rounding is a display choice. "No quota" becomes "no quota encountered in this bounded anonymous check". |

## 0. Bottom line

- **Source.** NOAA's SanctSound project (NOAA Office of National Marine Sanctuaries and U.S. Navy, 2018–2022) publishes **exemplar sound clips labelled by source** (`sanctsound/products/sound_clips/`, 288 WAV files). They sit in the same anonymous NCEI bucket as section 4 and come under NOAA's PAD open-data policy.
- **Evidence hierarchy.** The clip file name gives NOAA's exemplar label. NCEI's guide says names include "the deployment, timestamp, and ideally also the sound(s) that the clip is highlighting"; no per-clip method is published. NOAA's detection product for the same deployment gives **surrounding context** at call, interval, hour or day level. **It does not independently identify the excerpt.** Mother Earth identifies nothing.
- **Recommended set (GPT recommends all four):**
  - **A. Blue whale**, Monterey Bay, 23 Nov 2018, 60 s, plus NOAA's 6× version.
  - **B. Humpback whale song**, Channel Islands, 25 Feb 2020, 35.3 s.
  - **C. Plainfin midshipman chorus**, Channel Islands, 7 Jun 2020, 5.2 s.
  - **D. Dolphins, species not identified**, Channel Islands, 4 Sep 2019, 5.0 s. Its evidence is automated and hour-level.
- **Levels: relative only.**
  - B, C and D peak at −9.997, −9.999 and −9.999 dBFS, which is consistent with peak normalisation; NOAA's procedure is not documented.
  - The colours can compare neither animals' loudness between clips nor anything with section 4.
- **Timing.**
  - Times are nominal starts from NOAA's file names, and their absolute accuracy is not established.
  - The blue whale clip's call energy runs 39–50 s in; NOAA's nearest detection time is +51.36 s and the other is −0.864 s, before the clip starts. The offset is **unresolved**.
  - No detection marks are proposed.
- **Rights.** NOAA PAD Open Data Policy ("nonproprietary, publicly available, and with no restrictions placed upon their use"), credited as NOAA requests.
- **Measured costs of a later build:**
  - audio 963,368 B lossless in total (A, NOAA's 6×, B at 8 kHz, C, D);
  - honest grids 156,210 B;
  - a module budget of 30,000 B (estimate).
  - Opening one recording costs 2–3 requests. The largest first opening is B: about 467 KB with the module.
- **Decisions D1–D9** in §12: GPT's recommendations are recorded; the choices are Chad's.

## 1. What was done, by evidence level

| Item | Level reached |
|---|---|
| Bucket listings: `sanctsound/`, `sanctsound/products/`, the full `sound_clips/` listing (355 objects, 288 WAV), `detections/` for 15 sites | response read and parsed in the browser pane (1–2 Dec); not recomputed by the script |
| WAV headers of 88 candidate clips (512-byte range reads) | parsed in the pane; not retained (the four chosen clips are retained in full) |
| SanctSound `README.pdf`, NCEI PAD submission guide (clip naming), SanctSound portal `sounds.html` | summarising fetch (discovery level). None is load-bearing: the naming sentence is quoted only as NCEI's own description, and the portal caption only as a discrepancy. |
| **29 retained objects** | **bytes fetched, NOAA MD5 matched, sha256 pinned in the script** (§2) |
| **Metadata the proposal relies on:** clip-package citation and processing fields; detection-product method text and DOI; deployment position, depths, sample rate, quality ranges | **extracted from the retained files and asserted by the script** (rev 2) |
| NOAA PAD policy (`pad_fair_use.pdf`, retained for section 4) | read in full for section 4; **sha256 pinned** here (`1e758b76…1efc`), no new download |
| Signal properties, envelopes, harmonics, whistle track, the 6× comparison, resampling filter, honest grids, FLAC and PNG sizes | **computed by `phase1/signals/animals_step1_check.py` rev 2**; output `reviews/evidence/2026-12-02-signals-animals-step1-check-rev2.json` |
| The four calibration sheets (PDF) | retained and pinned, **not read or interpreted** (not needed for relative levels; not republished) |
| Raw SanctSound audio | **not acquired** |
| Listening, browser playback, derivative validation | **not done**; they belong to a preview |

## 2. Retained sample (Mac `_source-data/signals-animals/`, with `CHECKPOINTS.md`, `SHA256SUMS`, `fetch-log.json`)

- **29 objects, 5,456,858 B.** Fetched 2 Dec 03:10:13–03:11:36 UTC in the browser pane through `https://storage.googleapis.com/storage/v1/b/noaa-passive-bioacoustic/o/<path>?alt=media&generation=<generation>`.
- **Sequence (N1, as it happened):**
  1. For each object, the pane read NOAA's metadata (size, `md5Hash`, generation) before fetching.
  2. It then fetched the object, checked the status and byte count, computed sha256, and saved it to `~/Downloads` as `sig5-<name>`, all before starting the next object.
  3. Three saves did not land (the 6× file once, the CI02_04 clip metadata twice). Those objects were fetched again with identical bytes and sha256.
  4. **The Mac verification ran once, after all fetches and re-saves, at 03:14:05 UTC (VM clock).** It covered Mac sha256 = pane sha256, Mac MD5 = NOAA MD5, size, and the copy into the folder re-hashing equal.
  
  That is not a per-file Mac/provider-MD5 check before each next fetch. The difference is recorded here and appended to `CHECKPOINTS.md` (not rewritten). All final checks pass, and nothing was re-acquired to change the history.
- **GPT's independent check** (review "Evidence actually checked"): `SHA256SUMS` 29/29; size, sha256 and MD5 against the fetch log and provider MD5 for all 29.
- **Not in git.** Record files: `CHECKPOINTS.md` (the rev 1 version was `9d6bba7d…5936`, before the N1 appendix), `SHA256SUMS` `ec2c49e5…95b7`, `fetch-log.json` `14602466…ab1`.

| Group | Objects (under `noaa-passive-bioacoustic/sanctsound/`) |
|---|---|
| Clips (5) | `products/sound_clips/mb01/sanctsound_mb01_01_sound_clips/data/SanctSound_MB01_01_bluewhale_20181123T203257Z.wav` (240,044 B), `…_6xSpeed.wav` (40,224 B); `…/ci02/sanctsound_ci02_04_sound_clips/data/SanctSound_CI02_04_humpbackwhalesong_20200225T123154Z.wav` (3,392,148 B); `…/ci01/sanctsound_ci01_05_sound_clips/data/SanctSound_CI01_05_plainfinmidshipman_20200607T041302Z.wav` (496,886 B); `…/ci01/sanctsound_ci01_03_sound_clips/data/SanctSound_CI01_03_dolphins_20190904T064203Z.wav` (484,196 B) |
| Clip package metadata (4) | `…_sound_clips/metadata/SanctSound_<DEP>_sound_clips-metadata.json` (MB01_01, CI02_04, CI01_05, CI01_03) |
| Detection products (12) | CSV, NCEI ISO XML and JSON metadata for `mb01_01_bluewhale`, `ci02_04_humpbackwhale_1d`, `ci01_05_plainfinmidshipman`, `ci01_03_dolphins_1h` |
| Deployments (8) | `audio/<site>/sanctsound_<dep>/metadata/SanctSound_<DEP>.json` and the calibration PDF for each |

## 3. The four recordings (measured; script rev 2)

| | A. Blue whale | B. Humpback whale song | C. Plainfin midshipman | D. Dolphins (species not identified) |
|---|---|---|---|---|
| Clip | `SanctSound_MB01_01_bluewhale_20181123T203257Z.wav` | `SanctSound_CI02_04_humpbackwhalesong_20200225T123154Z.wav` | `SanctSound_CI01_05_plainfinmidshipman_20200607T041302Z.wav` | `SanctSound_CI01_03_dolphins_20190904T064203Z.wav` |
| Nominal start (file name, UTC) | 2018-11-23 20:32:57 | 2020-02-25 12:31:54 | 2020-06-07 04:13:02 | 2019-09-04 06:42:03 |
| Length | 60.0000 s | 35.3316 s | 5.1724 s | 5.0413 s |
| Supplied clip | 2,000 Hz, 16-bit, mono | 48,000 Hz, 16-bit, mono | 48,000 Hz, 16-bit, mono | 48,000 Hz, 16-bit, mono |
| Deployment recording (asserted) | SoundTrap 500, 96 kHz | SoundTrap 500, 48 kHz | SoundTrap 500, 48 kHz | SoundTrap 500, 48 kHz |
| Sensor / bottom depth (asserted) | 115.5 / 119 m | 74 / 77.5 m | 14.5 / 18 m | 15.5 / 19 m |
| NOAA quality ranges (asserted) | 20–50 Hz **Compromised** ("Recorded received level slightly decreases … below 50 Hz … may be a natural change … or a drift"); 50–24,000 Hz Good | 20–24,000 Hz Good | 20–24,000 Hz Good | 20–24,000 Hz Good to 15 Sep 2019 (the clip is 4 Sep); a later range says the sensitivity "drifted starting 05-Sep-2019" |
| Below 20 Hz | **quality not stated by NOAA's quoted ranges** | same | same | same |
| Peak / RMS (dBFS), measured | −33.419 / −44.10 | −9.997 / −27.41 | −9.999 / −26.50 | −9.999 / −25.88 |
| Energy share (Welch, source clip) | 10–50 Hz 90.28 %; peak 42.0 Hz | 200–1,000 Hz 92.20 %; peak 243 Hz | 50–200 Hz 43.03 %, 200–1,000 Hz 52.97 %; peak 98 Hz | 4–12 kHz 71.26 %, 12–24 kHz 28.16 %; peak 6,058 Hz |
| Structure seen (consistency only, not identification) | peaks 14.4, 20.8, 28.1, 42.2, 56.2 Hz; 12–60 Hz energy high 39–50 s | 100–1,000 Hz energy at about 1–4, 6–7, 10–12, 24–25, 30–34 s | harmonic series 98, 199, 293, 402, 487 Hz | frequency-modulated tonal energy 3.7–17.4 kHz throughout; no persistent line |

No clipped samples. DC offset is largest in D (0.030 of full scale) and is removed before analysis.

## 4. Levels: measured signal, inferred processing (R2)

- **Measured:**
  - B, C and D peak at −9.997, −9.999 and −9.999 dBFS.
  - A peaks at −33.419 dBFS.
  - NOAA's 6× file (2,000 Hz, 20,000 samples, 10 s) peaks at −12.408 dBFS.
- **Inferred (not documented):**
  - Three peaks within 0.003 dB of −10 dBFS are strong evidence **consistent with** peak normalisation of B, C and D. NOAA's exact procedure is unknown: the packages' `PROCESSING_STATEMENT` and `PROCESSING_DETAILS` are empty (asserted).
  - The 6× file correlates with the original resampled by 1/6: r = 0.9945 against scipy's default polyphase resampler, 0.9667 against every 6th sample. Its **estimated RMS ratio** to those is 21.45 dB and 21.20 dB. That is a level ratio under those comparisons, **not a documented gain setting or NOAA's algorithm.**
- **Consequence:** the spectrogram shows **relative level, dB re clip full scale** (PSD, dB re FS²/Hz), on one fixed range. It is labelled: "Relative digital level of NOAA's processed clip. It cannot compare animal loudness between recordings, or with section 4's calibrated sound level." A provider-processed, uncalibrated clip cannot be put on section 4's dB re 1 µPa²/Hz scale, and showing relative structure does not correct an unknown frequency response.
- **Calibrated levels** would mean cutting excerpts from raw audio and applying each deployment's calibration. That is parked, and would need a separate go and acquisition (D3).

## 5. Timing

- **Clip start:** the file name's timestamp. NOAA does not define it further, and no per-clip offset or clock note exists. Deployment clocks and drift are not documented in the retained metadata. **Absolute UTC accuracy is not established.** The page says "nominal start from NOAA's clip file name". Clip-relative time is exact by sample count.
- **Detection context per recording:**
  - **A (call level):** NOAA's B-call detector `ISOStartTime` values at **−0.864 s (before the clip)** and **+51.36 s (inside the nominal minute)**. The clip's 12–60 Hz envelope rises from about −68 to about −46 dB (relative) at 39–50 s and falls by 51 s; at 0–2 s there is only a small bump (−61 dB at 2 s).
    - The detections and the clip both place blue whale calls **in or next to this minute**, but they do not line up to the second.
    - The 39–50 s energy versus the 51.36 s time is **unresolved**: NOAA does not say whether `ISOStartTime` marks a kernel's start or end, and the clip's position in the raw file is undocumented.
  - **B (day level):** the 25 Feb 2020 row is 1. It says nothing about this clip specifically and **must not become a clip-level analyst verification.**
  - **C (interval level):** the clip, 04:13:02–04:13:07.17, lies inside the single logged chorus interval 03:48:17.5–11:09:43.5 (asserted).
  - **D (hour level):** 06:00 is the only hour of 4 Sep 2019 marked 1 (asserted). Automatic detector; hour, not excerpt.
- **No detection marks or overlays** (D6). The detection context is shown as text (§6 wording).

## 6. Identification and evidence wording

**Principle (spec):** "A species recording is not audio from the particular animal shown on a tracking card. No automatic species identification is required." Mother Earth identifies nothing, and section 4's clip stays unidentified.

| | NOAA's exemplar label (clip name) | Context product (same deployment), method phrases asserted from the ISO abstract | Level of context | Proposed page wording |
|---|---|---|---|---|
| A | `bluewhale` | `SanctSound_MB01_01_bluewhale`, DOI 10.25921/djfa-qy42: "Blue whale B calls were detected using Triton's Blue Whale B Call Detector Remora"; "Settings were considered optimal when precision and recall were both 85% or higher"; "Detector results were manually verified during time periods in which few detections were expected" | detector times −0.864 s and +51.36 s | "Blue whale: NOAA's label for this clip. NOAA's call detector, run on the same recorder, logged calls just before and within this minute." |
| B | `humpbackwhalesong` | `SanctSound_CI02_04_humpbackwhale_1d`, DOI 10.25921/vnsq-1029: "manually scanning long-term spectral averages"; "scanned by a trained analyst in hourly bins"; "Detections were aurally confirmed" | day | "Humpback whale song: NOAA's label for this clip. A NOAA analyst marked humpback sounds present on this recorder that day." |
| C | `plainfinmidshipman` | `SanctSound_CI01_05_plainfinmidshipman`, DOI 10.25921/2tcn-qk55: "Chorusing was logged manually from Long-Term Spectral Averages" | interval containing the clip | "Plainfin midshipman chorus (many fish): NOAA's label for this clip, which lies inside a chorus NOAA logged by hand." |
| D | `dolphins` | `SanctSound_CI01_03_dolphins_1h`, DOI 10.25921/sr6c-cg03: "processed through Pamguard's Whistle and Moan Detector"; "common dolphins, Pacific white-sided dolphins, and bottlenose dolphins"; "Each detection was not annotated but rather the hour as a whole was marked"; **no verification step stated** | hour, automated | "Dolphins, species not identified: NOAA's label for this clip. NOAA's automatic whistle detector marked this hour; no species and no manual check are stated." |

**Not claimed:** the individual animal, the number of animals, distance or direction, behaviour beyond NOAA's word, or any link to Animals' tracked individuals. Links to Animals are by species topic only, and only where Animals has that species.

## 7. Display contract (R1) and processing (R2)

### 7.1 Shared axis and band states

- **Axis.** One logarithmic frequency axis, **10 Hz – 24 kHz**, for all four recordings (D9).
- **Band states.** On it, each recording has these, drawn as distinct bands (not as cell values):
  - **no cell**: below the first row's lower edge (A 10.74 Hz, B 11.72 Hz, C 14.65 Hz, D 23.44 Hz, from the frequency resolution), and in the small gap between the last row and the clip's Nyquist;
  - **not in NOAA's clip**: above the supplied clip's Nyquist. That is A above 1,000 Hz: NOAA supplied a 2 kHz clip from a 96 kHz recording. It is **not** "not recorded by the hydrophone";
  - **removed by Mother Earth's resampling**: B above 4,000 Hz (D5). The source clip **does** contain content there (0.066 % of its energy by Welch estimate);
  - **attenuated by Mother Earth's filter**: B 3,600–4,000 Hz (filter gain −0.01 dB at 3.6 kHz, −6.02 dB at 3.8 kHz, −61.3 dB at 4.0 kHz);
  - **quality indicators** beside the axis, not masking values: A 20–50 Hz "NOAA quality: Compromised (level may drift)"; all four below 20 Hz "quality not stated by NOAA". A native Nyquist does not prove a flat, usable instrument band; NOAA's quoted Good ranges begin at 20 Hz.

### 7.2 Cells

- **Analysis:**
  - Hann window; one-sided PSD (scipy `stft`, `scaling='psd'`, squared magnitude ×2 except DC and Nyquist); unit FS²/Hz; shown as 10·log10.
  - DC (the clip mean) is removed first; there is no other detrending.
  - `boundary=None`, `padded=False`, so there are no edge-padded frames.
- **Parameters:**

| | Rate used | Window (samples / s) | Hop (samples / s) | Bin width | Frames | Rows | Rows of one bin | Max bins per row |
|---|---|---|---|---|---|---|---|---|
| A | 2,000 | 1,024 / 0.512 | 256 / 0.128 | 1.953 Hz | 465 | 145 | 46 | 10 |
| B (8 kHz derivative) | 8,000 | 1,024 / 0.128 | 512 / 0.064 | 7.813 Hz | 551 | 149 | 50 | 10 |
| C | 48,000 | 8,192 / 0.171 | 2,048 / 0.043 | 5.859 Hz | 118 | 253 | 49 | 78 |
| D | 48,000 | 1,024 / 0.0213 | 512 / 0.0107 | 46.875 Hz | 471 | 150 | 51 | 10 |

- **Time cells:**
  - Cell *k* spans `[c_k − hop/2, c_k + hop/2]` around its window centre `c_k`. That is a display convention, distinct from the analysis window, as in section 4.
  - Uncovered regions are **no cell**: A 0–0.192 s and 59.712–60 s; B 0–0.032 s and 35.296–35.332 s; C 0–0.064 s and 5.099–5.172 s; D 0–0.005 s and 5.029–5.041 s.
- **Frequency rows:**
  - FFT bin *j* spans `(j − ½)·df … (j + ½)·df`.
  - Rows are runs of whole bins. The first row starts at the first bin edge ≥ 10 Hz. A row grows bin by bin only while its width is below the axis' log step (ratio (24000/10)^(1/400) ≈ 1.0196). So a row is never narrower than one bin, and no row lacks a bin.
  - The row value is the **maximum** PSD of its bins (max-pooling, as section 4 does for pixels).
- **What is never done:** no time filling (rev 1's `ffill/bfill` is withdrawn), no nearest-bin substitution, no interpolation.
- **Display:**
  - Each stored cell is stretched to its real time and frequency bounds on the canvas. A pixel shows the cell under its centre.
  - Where several cells fall in one pixel, the pixel shows their maximum, and the readout says it pooled them.
- **Readout (keyboard and pointer):**
  - the cell's real interval (clip seconds and nominal UTC);
  - the row's real range in Hz and its number of bins;
  - the relative level to 0.5 dB, or the cell or band state.
  - **Its precision never exceeds the contributing cells:** for example A at 30 s gives "29.888–30.016 s · 41.99–43.95 Hz (1 bin)", not a single frequency.

### 7.3 Encoding

- One unsigned byte per cell, in an 8-bit greyscale PNG; rows bottom to top, frames left to right.
- **Codes:**
  - 0 no cell (not used inside the grid; the grid holds only real cells);
  - 1 below scale (< −120 dB);
  - 2–162 valid, −120.0 to −40.0 dB in 0.5 dB steps;
  - 255 above scale (> −40 dB);
  - **163–254 unused, and refused** by the builder and the page.
- Round trip ≤ 0.25 dB (asserted).
- **States measured** (below / above): A 0.022 % / 0 %; B 0.143 % / 0.224 %; C **38.685 %** / 0.114 % (C's rows above a few kHz are nearly empty in NOAA's clip, so they read honestly as "below scale"); D 0.113 % / 0.006 %.
- **PNG sizes:** A 41,787 B, B 53,759 B, C 12,046 B, D 48,618 B, **total 156,210 B**, in this environment (zlib via Pillow 13.0.0).

### 7.4 Audio processing and playback mapping

- **A original:** NOAA's PCM re-encoded losslessly as FLAC (105,487 B). There is no DC removal in the audio, because DC is inaudible and the audio should stay NOAA's PCM.
- **A, NOAA's 6× version** (D4):
  - NOAA's PCM re-encoded losslessly (25,189 B).
  - Nominal mapping: played time = original time ÷ 6, and played frequency = original frequency × 6.
  - Its 1,000 Hz playback Nyquist corresponds to about **166.7 Hz on the original axis**. The 6× sound represents original content up to about 166.7 Hz only, which contains the calls' 14–56 Hz peaks.
  - While it plays, the readout shows original and played frequency and time, and says "rows above about 167 Hz are not in this version".
  - Labels: "NOAA's version, about 6× faster and 6× higher; NOAA also made it louder (estimated about 21 dB by RMS ratio; NOAA's processing is not documented)".
  - Original-speed playback and the text summary stay available, and the 6× choice sits next to Play.
- **B at 8 kHz** (D5):
  - DC removed, then polyphase resampling ÷6 with an explicit filter: `firwin(601, 3800 Hz, fs 48000, window kaiser β 8.6)`.
  - **Measured:** passband ripple 0.0004 dB over 0–3,400 Hz; gain −0.01 dB at 3.6 kHz, −6.02 dB at 3.8 kHz, −61.3 dB at 4.0 kHz, −102.6 dB at 4.5 kHz; at or above 4 kHz at most −61.7 dB.
  - Measured mean-square change −0.091 % (the source share above 3.8 kHz is 0.085 %, and above 4 kHz 0.066 %). Peak −10.107 dBFS.
  - Lossless FLAC of the derivative: 383,639 B, sha256 `6c2cd4f9…dc05`.
  - **Resampling is not lossless.** Only the FLAC encoding of the derivative is.
  - scipy's default filter (121 taps, Kaiser 5.0) is only −6 dB at 4 kHz, so content just above 4 kHz would alias. It is **not proposed**.
  - The original 48 kHz clip stays retained.
- **C, D:** NOAA's PCM losslessly (121,262 B; 327,791 B). No resampling.

## 8. Location

- **Authoritative:** NOAA's deployment metadata (asserted): A 36.798, −121.976; B 34.08532, −120.523; C 34.0463, −120.08073; D 34.04383, −120.081. These are hydrophone positions. **The animals' positions are unknown,** and their distance from the hydrophone is not estimated.
- **Display (D7):** sanctuary and site ID, hydrophone depth, and coordinates rounded to 0.1° (A 36.8, −122.0; B 34.1, −120.5; C and D 34.0, −120.1), with "hydrophone position, rounded; the animal's position is unknown". Rounding is a display choice of caution; it is not evidence about the animals and not required by NOAA's terms. No per-animal pin and no globe marker.
- **Discrepancy:** the SanctSound portal's dolphin caption names "Santa Barbara Island", while the CI01_03 deployment metadata puts the recorder off north Santa Rosa Island. NCEI's site ID and coordinates are used; the portal caption is kept in Sources as a recorded discrepancy, not as a proven portal error.
- **Oddity, not interpreted:** the CI01_05 deployment JSON's `PUBLISH_DATE` is "2035-01-01", although its clip and products are published.

## 9. Other sources and enquiries

| Source | Finding | Status |
|---|---|---|
| Watkins Marine Mammal Sound Database (WHOI) | "Reposting this work on third party websites is not permitted." | **Enquiry sent by Chad (relayed in GPT's review); reply pending; no permission assumed.** Excluded under current terms unless an explicit exception arrives. |
| Orcasound | CC BY-NC-SA 4.0 | **Enquiry sent by Chad (as relayed); reply pending.** Licensed with conditions; not proposed for this chunk. |
| MBARI Pacific Sound | CC BY 4.0 | fallback only; not assessed further |
| Xeno-canto | account and API key (spec) | outside this chunk |
| SanctSound clips without a matching detection product | label only | not proposed |

Neither enquiry blocks the NOAA route. No further correspondence without Chad's instruction.

## 10. Rights, access and credit

- **Access:** anonymous HTTPS (bucket JSON API). No account, key, token or fee, and **no quota encountered in this bounded anonymous check** (no provider guarantee is claimed). The container cannot reach the host; the browser pane can. Visitors never fetch NOAA.
- **Policy:**
  - NOAA PAD Open Data Policy, in "Fair Use of NOAA's Passive Acoustic Data, Algorithms and Documentation" (retained, sha256 `1e758b7672962c1497252f48f0340e32a94219a0a8fa5fb5f62e1c834d871efc`): "the PAD are nonproprietary, publicly available, and with no restrictions placed upon their use".
  - Its caution areas, answered as in section 4: non-calibrated levels (relative only); self-noise (stated); auto-detection (used only as NOAA's own context, never as our classification).
  - **Not a Creative Commons licence.** A data.gov catalogue page lists CC0 for a product; NCEI's ISO record says "otherRestrictions" with liability disclaimers. We rely on the PAD policy.
- **Citations:**
  - Clips and raw data: "NOAA Office of National Marine Sanctuaries and U.S Navy. 2021. SanctSound Raw Passive Acoustic Data. NOAA National Centers for Environmental Information. https://doi.org/10.25921/saca-sp25 [access date]" (all four clip packages, asserted). The deployment JSONs give 2020 (MB01_01, CI01_03) or 2021 (CI02_04).
  - Products: the "Cite as" strings asserted from the ISO records, with DOIs 10.25921/djfa-qy42 (A), 10.25921/vnsq-1029 (B), 10.25921/2tcn-qk55 (C) and 10.25921/sr6c-cg03 (D).
- **Derivatives:** each is labelled as Mother Earth's processing (DC removal for analysis, B's resampling, the grids) of NOAA's clip, names the source file and its sha256, and cites the DOIs. The 6× audio is labelled as NOAA's.
- **Personal data:** contact details in the metadata stay in `_source-data`; none is read into evidence or put on the page.

## 11. Bounded build proposal (for a later go; nothing is authorised)

### 11.1 Files

**New:**
- `signals-animals.js`: the lazily loaded section 5 module, SRI-pinned.
- `assets/signals/animals/`:
  - `sa-a-bluewhale-mb01-20181123T203257Z-60s-R1.flac`
  - `sa-a6-bluewhale-mb01-20181123T203257Z-noaa6x-R1.flac`
  - `sa-b-humpback-ci02-20200225T123154Z-35s-8k-R1.flac`
  - `sa-c-midshipman-ci01-20200607T041302Z-5s-R1.flac`
  - `sa-d-dolphins-ci01-20190904T064203Z-5s-R1.flac`
  - `sa-{a,b,c,d}-…-grid-R1.png` (4)
  - `SOURCE.json`, a record that is never fetched by the page
- `phase1/signals/build_animals.py`: strict, offline builder; `--check` reproduces every asset byte for byte in the frozen environment.
- `phase1/signals/test_build_animals.py`: builder tests and refusals, `SIGNALS_ANIMALS_SRC` (with the PAD policy path).
- `phase1/signals/animals_sri.mjs`: SRI pin and its check.
- `phase1/signals-animals-ui.test.cjs`: page suite and breaks (§11.5).
- Records:
  - `reviews/<date>-signals-animals-ui-preview.md`, then an RC record;
  - `reviews/evidence/<date>-signals-animals-manifest.json`;
  - `reviews/<date>-signals-animals-live-verify.js`.

**Changed:**
- `signals.html`: the section 5 shell and catalogue state, a pinned loader, and four "Open" controls; budget ≤ 3,500 B.
- `signals.css`: section 5 classes under an `.sa-` prefix only.
- `sources.html#signals-animals`: credits, evidence wording, the inferred processing, relative levels, the portal discrepancy and the location rounding; plus the shortcut link.
- `REGISTER.md`: one NOAA SanctSound entry (§10 line; yearly review).
- `phase1/animals-tab-ui.test.cjs`: a narrow maintenance set-aside with `SA_MAIN` / `SA_PARENT` pins, as for sections 3 and 4.
- The served-file manifest list.

**Unchanged:** `signals-sound.js`, `signals.js`, the hub, every other page and asset.

### 11.2 Builder and input manifest

- **Inputs:** the 29 pins (as in the check script) plus the PAD policy pin.
- **Checks before writing:**
  - every rev 2 metadata assertion;
  - the corroboration windows (A's detections at −0.864 s and +51.36 s; C inside one interval; D hour 06 only; B day row 1);
  - clip formats;
  - the filter specification and its measured response gates (ripple ≤ 0.001 dB over 0–3.4 kHz; ≤ −60 dB at or above 4 kHz).
- **Writes** the §11.1 assets and `SOURCE.json`: all pins, extracted metadata (no contact fields), STFT parameters, the row table (bin start and end per row), band states, code table, and asset sha256s.
- **Refuses** on any pin or assertion failure, a code in 163–254, a non-finite value, or a size over budget.

### 11.3 Module, loader and metadata

- **Embedded in `signals-animals.js`:**
  - per recording: the record card text, row table, band states, cell timing, pinned asset sha256s, credits and evidence wording;
  - no metadata request.
- **Loading:**
  - Opening a recording loads the module (the first time) and then fetches that recording's FLAC and PNG in parallel.
  - Both are checked by sha256; the PNG is decoded and its dimensions and codes validated; the audio must reach `canplay`; then the recording commits.
  - One generation number per opening, one absolute deadline (20 s), and one terminal-fail state with Retry.
  - A's 6× FLAC is fetched only when chosen.
- **Switching recordings** retires the previous generation: fetches are aborted, object URLs revoked and audio released. A late completion from a retired generation is ignored.
- **One player across sections 4 and 5, with no change to section 4's code:**
  - The section 5 module pauses any other playing `<audio>` in the page before it plays.
  - It listens (capture phase) for `play` on the document and pauses its own player when section 4's starts.
  - Section 4's own `pause` listener (verified present in `signals-sound.js`) keeps its UI consistent.

### 11.4 Budgets (1 KB = 1000 B; audio and grids measured, module estimated)

| Opening | Requests | Bytes |
|---|---|---|
| A (first opening of the page) | 3 (module, FLAC, PNG) | 30,000 + 105,487 + 41,787 = **177,274** |
| A, 6× chosen | +1 | +25,189 |
| B | 2 (3 if first) | 383,639 + 53,759 = 437,398 (**467,398** if first) |
| C | 2 (3 if first) | 121,262 + 12,046 = 133,308 |
| D | 2 (3 if first) | 327,791 + 48,618 = 376,409 |
| **All four plus 6×** | 10 | **1,149,578** |
| Page shell (initial load) | 0 extra | ≤ 3,500 added to `signals.html` |
| `SOURCE.json` | never fetched | record only |

Budgets are gates at the RC; the estimates are not guarantees. Grid and FLAC bytes are claimed in this environment only.

### 11.5 Acceptance (preview and RC; nothing approves production)

**Suite `signals-animals-ui.test.cjs`, in a real browser:**
- **Loading:**
  - nothing loads before an Open;
  - each Open makes the stated requests;
  - an audio or grid sha mismatch fails;
  - a malformed or wrong-size PNG fails;
  - an unused code (163–254) fails;
  - the deadline fails;
  - an audio decode or play failure keeps the grid, readout and summary, with "Audio unavailable in this browser";
  - a grid failure gives a terminal fail with Retry (never a half panel), and Retry works.
- **Switching and cleanup:**
  - rapid A→B→C switching leaves stale completions ignored and siblings aborted;
  - object URLs are revoked and audio released;
  - the page pauses when hidden, with no auto-resume;
  - `pagehide` resets;
  - Back restore shows "Not loaded" with nothing playing.
- **One player:** playing 5 pauses 4, playing 4 pauses 5, and section 4's UI shows paused.
- **Display and readout:**
  - band states render distinctly (no cell, not in NOAA's clip, removed, attenuated, quality indicators, below, above);
  - the readout reports real cell and row bounds and the pooling;
  - 6× mapping of cursor and readout (time ÷ 6, frequency × 6, above about 167 Hz flagged);
  - source-value checks: decoded codes at sampled cells equal the builder's JSON;
  - keyboard operation with visible focus;
  - widths of 320, 390 and 1280 px;
  - a text summary per recording with no audio and no canvas.
- **Deliberate breaks (each must be caught):** eager-load, no-hash, allow-unused-code, fill-time (a filled column), fake-row (a row without a bin), no-band-states, removed-as-unrecorded, stale-adopt, no-abort, no-revoke, no-hidden-pause, no-leave-reset, two-players, 6×-unmapped, readout-overprecise, no-text-fallback, partial-panel, budget-over.

**Builder:** `test_build_animals.py` with refusal cases for each pin and assertion, `--check` byte identity, and the filter gates.

**Regression:**
- `signals-sound-ui` (86, its 19 breaks), `signals-ui` (66), `signals-nav` (3,886), `test_build_sound.py` and `test_build_swell.py`, unchanged and passing;
- the Animals suite with the new pins;
- the served manifest, then the pinned live verifier after an approved release.

**Gaps that stay explicit:** a second browser engine where unavailable, real phones, Safari/iOS audio unlock, screen readers, hardware audio timing, and FLAC at 2 kHz outside Chrome (fallback: the same audio resampled to 8 kHz, a budget change for Chad).

## 12. Decisions for Chad (after GPT's recheck)

GPT's recommendations were relayed by Chad on 2 Dec with the review. They are recorded here; **the choices are Chad's**.

| # | Decision | GPT's recommendation | Claude |
|---|---|---|---|
| D1 | Source | NOAA SanctSound | agree |
| D2 | Recordings | A–D, D labelled "Dolphins — species not identified" with the weaker, automated evidence disclosed | agree |
| D3 | Levels | relative only, clearly unable to compare loudness; calibrated raw-audio work parked | agree |
| D4 | Blue whale | original plus NOAA's 6×, easy to find; nominal speed and pitch change, estimated gain and reduced represented band (≤ about 166.7 Hz original) explained | agree (§7.4) |
| D5 | Humpback rate | 8 kHz for the first view, proper anti-alias filtering, disclosure, original retained | agree (601-tap Kaiser β 8.6, §7.4) |
| D6 | Detection marks | none; detection context as text | agree |
| D7 | Location | sanctuary, site, depth, rounded hydrophone coordinates; "animal's position unknown"; portal caption kept in Sources | agree |
| D8 | Code | separate lazy section 5 module; section 4 stable; one player across both | agree (§11.3; no section 4 code change) |
| D9 | Axis | shared 10 Hz–24 kHz log; unsupported, quality-limited and removed bands distinguished; readouts at real resolution | agree (§7) |

## 13. Open items (carried)

- The blue whale timing offset is unresolved.
- NOAA's clip processing is undocumented (procedure, gain, filtering, position in the raw file).
- Deployment clock accuracy is unknown.
- 2 kHz FLAC outside Chrome is untested.
- Small-speaker reproduction and high-frequency hearing are general knowledge, not measured.
- No real device, Safari/iOS or screen-reader checks.
- The calibration sheets are retained but unread.
- The CI01_05 `PUBLISH_DATE` 2035 oddity.
- The Watkins and Orcasound replies are pending.

## 14. Reproduce

```
python3 phase1/signals/animals_step1_check.py <staged _source-data/signals-animals/> <staged _source-data/signals-sound/> out.json
```

- Output as filed: `reviews/evidence/2026-12-02-signals-animals-step1-check-rev2.json`, sha256 `4e6c29302159cd9375d7ab23252a3d8910724edf0c345e28cfe4aa29809f9c99`.
- The rev 1 output (`reviews/evidence/2026-12-02-signals-animals-step1-check.json`, `8e582a8f…01f8`) is kept as history.
- The script refuses on any pin or assertion failure.
- Environment: numpy 2.5.3, scipy 1.18.1, pandas 3.0.5, soundfile 0.14.0 / libsndfile 1.2.2, Pillow 13.0.0. GPT's environment (numpy 2.0.2, scipy 1.13.1, pandas 2.3.3, soundfile 0.13.1, Pillow 11.3.0) reproduced rev 1's numerical fields exactly. PNG and FLAC byte counts are claimed in this environment only.
