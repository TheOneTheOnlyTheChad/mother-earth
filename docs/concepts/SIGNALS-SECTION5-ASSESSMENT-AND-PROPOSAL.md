# SIGNALS section 5 (Animal calls): assessment and bounded proposal

**Rev 1, 2 Dec 2026** · Claude · docs only, for GPT's review. Nothing is built, merged or deployed; no hub change.
Times are UTC unless marked SAST (SAST = UTC + 2). Science times are UTC.

**Chad's go (2 Dec 2026, his own words):**
- First, after the brief: "ok lets start".
- Then, before the sample download: "Go: download the bounded 29-file NOAA assessment set, approximately 5.5 MB, with exact paths, per-file checkpoints and hash checks. Address GPT's timing, identification, playback/bandwidth and location qualifications in the assessment. No build, merge, deployment or additional acquisition."
- GPT's four qualifications reached Claude only as Chad's one-line relay above. **No GPT file was provided** (the GPT folder was checked; its newest file is the section 4 release review of 1 Dec). Each is answered in its own section: §5 timing, §6 identification, §7 playback and bandwidth, §8 location.

**Inputs read:**
- master spec rev 1 §5 (Animal calls), "Access audit" and "Shared implementation contract";
- section 4 assessment rev 2: the NOAA PAD policy reading, the player contract and the encoding;
- the NOAA NCEI records and SanctSound pages cited below.

## 0. Bottom line

- **Source.** NOAA's SanctSound project (NOAA Office of National Marine Sanctuaries and U.S. Navy, 2018–2022) publishes **exemplar sound clips labelled by source** (`sanctsound/products/sound_clips/`, 288 WAV files). They sit in the same anonymous NCEI bucket as section 4 and come under the same NOAA PAD open-data policy.
- **Identification.** A clip's file name carries its label. NCEI's submission guide says clip names include "the deployment, timestamp, and ideally also the sound(s) that the clip is highlighting". **No per-clip selection or verification method is published.** So each label was checked against NOAA's analyst or detector product for the same deployment, which is independent evidence at call, hour, interval or day level (§6).
- **Recommended first set: four recordings across about three decades of frequency.**
  - **A. Blue whale**, Monterey Bay, 23 Nov 2018, 60 s. NOAA also provides a version sped up 6×.
  - **B. Humpback whale song**, Channel Islands, 25 Feb 2020, 35.3 s.
  - **C. Plainfin midshipman chorus** (a fish), Channel Islands, 7 Jun 2020, 5.2 s.
  - **D. Dolphins, species not identified**, Channel Islands, 4 Sep 2019, 5.0 s. This one is optional (D2); its evidence is the weakest.
- **Levels are not calibrated, and the four cannot be compared with each other or with section 4.**
  - NOAA normalised B, C and D to a peak of exactly −10.00 dBFS.
  - NOAA's 6× blue whale file carries +21.45 dB of gain.
  - The spectrogram would show **relative level (dB re clip full scale)**, never dB re 1 µPa (D3).
- **Timing.** Clip times are the nominal starts in NOAA's file names; absolute accuracy is not established. For the blue whale, the clip's strongest call energy runs 39–50 s in, while NOAA's nearest detection time is 51.36 s in. The difference of about 1–12 s is **unexplained** (§5).
- **Rights.** NOAA PAD Open Data Policy, the same as section 4: "nonproprietary, publicly available, and with no restrictions placed upon their use". Credit is given as NOAA requests. No account, key or correspondence is needed.
- **Cost of a later build (measured or estimated here, nothing built):**
  - audio 963,735 B lossless in total for A + NOAA's 6× + B at 8 kHz + C + D;
  - spectrogram grids about 216 KB (an estimate at a provisional geometry).
  - **Proposed: each recording loads only when opened.** The largest single opening is B: 384,006 B of audio plus a grid of about 70 KB.
  - No hub, collector or schedule.
- **Excluded sources** (§9):
  - Watkins (WHOI): reposting is not permitted.
  - Orcasound: CC BY-NC-SA.
  - Xeno-canto: needs an account and key, so outside this chunk.
  - MBARI Pacific Sound: CC BY 4.0, kept as a fallback.
- **Decisions for Chad:** D1–D9 in §12, after GPT's review.

## 1. What was done, by evidence level

| Item | Level reached |
|---|---|
| Bucket listings: `sanctsound/`, `sanctsound/products/` (detections, sound_clips, sound_level_metrics, sound_propagation_models); the full `sound_clips/` listing (355 objects, 288 WAV); `detections/` per site for 15 sites | response read and parsed in the browser pane (1–2 Dec); **not recomputed by the check script** |
| WAV headers of 88 candidate clips (first 512 bytes by HTTP range) | parsed in the pane; not retained (the four chosen clips are retained in full) |
| Detection product rows around each candidate clip; ISO XML abstracts of the four detection products; deployment JSON of six deployments | parsed in the pane; **the four chosen products and deployments are retained** (§2) |
| SanctSound `README.pdf` (bucket); NCEI PAD submission guide (clip naming); SanctSound portal `sounds.html` | read through a summarising fetch (discovery level only, per Chad's 24 Nov rule). The facts used from them (clip naming; the portal's captions) are quoted as such, and **none is load-bearing for identification**. |
| NCEI ISO metadata abstracts and "Cite as" lines of the four detection products | **retained files, read in full** (from the XML) |
| **29 retained files** (§2) | **bytes fetched, NOAA MD5 matched, sha256 recorded, parsed** |
| Formats, levels, band energy, envelopes, harmonics, whistle track, the 6× relation, FLAC sizes, grid size estimate | **computed by `phase1/signals/animals_step1_check.py`** from the pinned inputs; output `reviews/evidence/2026-12-02-signals-animals-step1-check.json` |
| The four calibration sheets (PDF) | retained, **not read**: the clips are normalised, so no calibration can be applied to them (§4) |
| Raw SanctSound audio for the four deployments | **not acquired** (no additional acquisition; §5 and D3 say what it would add) |
| Browser playback of 2 kHz and 48 kHz FLAC; Safari/iOS | **not measured**; belongs to a preview |

## 2. Retained sample (Mac `_source-data/signals-animals/`, with `CHECKPOINTS.md`, `SHA256SUMS`, `fetch-log.json`)

- **29 files, 5,456,858 B.** Fetched 2 Dec 03:10:13–03:11:36 UTC in the browser pane through the anonymous JSON API `https://storage.googleapis.com/storage/v1/b/noaa-passive-bioacoustic/o/<path>?alt=media&generation=<generation>`.
- **Checks:** for every file, the Mac sha256 equals the pane sha256, the Mac MD5 equals NOAA's `md5Hash`, and the bytes equal the provider size.
- **Re-saves:** three saves did not land in Downloads (the 6× file once, the CI02_04 clip metadata twice). Each was fetched and saved again with identical bytes and sha256; the times are in `CHECKPOINTS.md`. No other object was acquired.
- **Not in git.** The record files' sha256: `CHECKPOINTS.md` `9d6bba7d…5936`, `SHA256SUMS` `ec2c49e5…95b7`, `fetch-log.json` `14602466…ab1`.

| Group | Files (under `noaa-passive-bioacoustic/sanctsound/`) |
|---|---|
| Clips (5) | `products/sound_clips/mb01/sanctsound_mb01_01_sound_clips/data/SanctSound_MB01_01_bluewhale_20181123T203257Z.wav` (240,044 B) and `…_6xSpeed.wav` (40,224 B); `…/ci02/sanctsound_ci02_04_sound_clips/data/SanctSound_CI02_04_humpbackwhalesong_20200225T123154Z.wav` (3,392,148 B); `…/ci01/sanctsound_ci01_05_sound_clips/data/SanctSound_CI01_05_plainfinmidshipman_20200607T041302Z.wav` (496,886 B); `…/ci01/sanctsound_ci01_03_sound_clips/data/SanctSound_CI01_03_dolphins_20190904T064203Z.wav` (484,196 B) |
| Clip package metadata (4) | `…_sound_clips/metadata/SanctSound_<DEP>_sound_clips-metadata.json` for MB01_01, CI02_04, CI01_05, CI01_03 |
| Detection products (12) | for `mb01_01_bluewhale`, `ci02_04_humpbackwhale_1d`, `ci01_05_plainfinmidshipman`, `ci01_03_dolphins_1h`: the CSV, the NCEI ISO XML and the JSON metadata each |
| Deployments (8) | `audio/<site>/sanctsound_<dep>/metadata/SanctSound_<DEP>.json` and the calibration sheet PDF for each of the four deployments |

## 3. The four recordings

| | A. Blue whale | B. Humpback whale song | C. Plainfin midshipman | D. Dolphins (species not identified) |
|---|---|---|---|---|
| Clip file | `SanctSound_MB01_01_bluewhale_20181123T203257Z.wav` | `SanctSound_CI02_04_humpbackwhalesong_20200225T123154Z.wav` | `SanctSound_CI01_05_plainfinmidshipman_20200607T041302Z.wav` | `SanctSound_CI01_03_dolphins_20190904T064203Z.wav` |
| Nominal start (file name, UTC) | 2018-11-23 20:32:57 | 2020-02-25 12:31:54 | 2020-06-07 04:13:02 | 2019-09-04 06:42:03 |
| Length | 60.0000 s | 35.3316 s | 5.1724 s | 5.0413 s |
| Clip format | 2,000 Hz, 16-bit, mono | 48,000 Hz, 16-bit, mono | 48,000 Hz, 16-bit, mono | 48,000 Hz, 16-bit, mono |
| Recorder (deployment metadata) | SoundTrap 500, 96 kHz, continuous | SoundTrap 500, 48 kHz 16-bit, continuous | SoundTrap 500, 48 kHz 16-bit, continuous | SoundTrap 500, 48 kHz 16-bit, continuous |
| Site, depth (sensor / bottom) | Monterey Bay sanctuary site MB01; 115.5 m / 119 m | Channel Islands site CI02 (west of San Miguel Island); 74 m / 77.5 m | Channel Islands site CI01 ("North SRI", north Santa Rosa Island); 14.5 m / 18 m | Channel Islands site CI01; 15.5 m / 19 m |
| NOAA quality flag for the clip's date | 20–50 Hz "Compromised" (low-frequency level may drift); 50–24,000 Hz "Good" | 20–24,000 Hz "Good" | 20–24,000 Hz "Good" | 20–24,000 Hz "Good" to 15 Sep 2019; the drift note says "Hydrophone sensitivity drifted starting 05-Sep-2019" (the clip is 4 Sep) |
| Peak / RMS (dBFS) | −33.42 / −44.10 | **−10.00** / −27.41 | **−10.00** / −26.50 | **−10.00** / −25.88 |
| Energy share (Welch) | 10–50 Hz 90.28 %; peak 42.0 Hz | 200–1,000 Hz 92.20 %; peak 243 Hz | 50–200 Hz 43.03 %, 200–1,000 Hz 52.97 %; peak 98 Hz | 4–12 kHz 71.26 %, 12–24 kHz 28.16 %; peak 6,058 Hz |
| Structure seen (consistency, not identification) | spectral peaks 14.4, 20.8, 28.1, 42.2, 56.2 Hz; call energy 39–50 s | phrases at about 1–4, 6–7, 10–12, 24–25 and 30–34 s (100–1,000 Hz) | harmonic series 98, 199, 293, 402, 487 Hz | frequency-modulated tonal energy 3.7–17.4 kHz throughout; no persistent line |

Clipped samples: none in any clip. DC offset: largest in D (0.030 of full scale), to be removed before display.

## 4. Levels: why relative, and what calibration would take

- **NOAA processed the clips.** B, C and D peak at exactly −10.00 dBFS, so they were normalised. NOAA's 6× blue whale file is the original resampled by 1/6 (r = 0.9945 against `resample_poly(x, 1, 6)`; 0.9667 against taking every 6th sample) with **+21.45 dB** gain. The blue whale original (peak −33.42 dBFS) shows no sign of normalisation, but **no clip's processing is documented**: the package metadata's `PROCESSING_STATEMENT` is empty.
- **Consequence:** no sensitivity can be applied to these clips, so **no dB re 1 µPa**. The spectrogram shows **relative level, dB re clip full scale** (power spectral density in dB re FS²/Hz), on one fixed colour range for all four. It carries the label: "Relative level; NOAA adjusted the clip's loudness; not comparable between recordings or with section 4."
- **What calibration would take (not proposed now):** cut our own excerpts from the raw SanctSound audio at the same nominal times, and apply each deployment's calibration sheet (retained, not read). That means additional acquisition of raw files (size per file not measured) and a check that the raw excerpt matches NOAA's clip. It is a later, separate decision (D3).

## 5. Timing (GPT qualification 1)

- **Clip start:** the file name's timestamp, which NOAA does not define further (start of clip assumed by convention; no per-clip offset or clock note). The four deployments' recorder clocks and drift are not documented in the retained metadata. **Absolute UTC accuracy is not established.** The page says "nominal start from NOAA's clip file name". Clip-relative time is exact by sample count.
- **Corroboration windows and what they support:**
  - **A, blue whale (call level):** NOAA's B-call detector lists start times −0.864 s and +51.36 s from the clip's nominal start (`SanctSound_MB01_01_bluewhale.csv`). The clip's 12–60 Hz envelope rises from about −68 dB to about −46 dB (relative) at **39–50 s** and falls by 51 s. There is no comparable rise near 0 s; only a small bump at 2 s (−61 dB).
    - So the detections and the clip **agree that blue whale calls were being recorded in this minute**, but they do not line up to the second.
    - The offset of about 1–12 s between the energy and the 51.36 s detection is **unexplained**. NOAA does not say whether `ISOStartTime` marks the kernel's start or end, and the clip's own start offset is not documented.
    - No detection marks are proposed on the clip (D6).
  - **B, humpback (day level):** the 25 Feb 2020 row is present (1). The product is daily, so it does not place the call within the day.
  - **C, midshipman (interval level):** the clip (04:13:02–04:13:07) lies inside NOAA's logged chorus interval 03:48:17.5–11:09:43.5 on 7 Jun 2020.
  - **D, dolphins (hour level):** 06:00–07:00 on 4 Sep 2019 is the only hour marked present that day (1 of 24).
- **Nominal times are shown in UTC on the page,** with the date. No local-time conversion is proposed.

## 6. Identification (GPT qualification 2)

**Principle (from the spec):** "A species recording is not audio from the particular animal shown on a tracking card. No automatic species identification is required." Mother Earth identifies nothing. Each recording shows NOAA's label and NOAA's evidence, at the level that evidence reaches.

| | NOAA's label (clip name) | Independent NOAA product (same deployment) | Method, in NOAA's words (ISO abstract, retained) | Level reached | Proposed wording strength |
|---|---|---|---|---|---|
| A | `bluewhale` | `SanctSound_MB01_01_bluewhale` (DOI 10.25921/djfa-qy42) | "Blue whale B calls were detected using Triton's Blue Whale B Call Detector Remora"; spectrogram correlation with a kernel from 30 calls; thresholds set where precision and recall were both 85 % or higher on 200–400 manually detected calls; "Detector results were manually verified during time periods in which few detections were expected." | call times inside and next to the clip (−0.864 s, +51.36 s) | "Blue whale (NOAA label; NOAA's call detector logged calls in this minute)" |
| B | `humpbackwhalesong` | `SanctSound_CI02_04_humpbackwhale_1d` (DOI 10.25921/vnsq-1029) | "manual detection … manually scanning long-term spectral averages … scanned by a trained analyst in hourly bins … Detections were aurally confirmed." | day present | "Humpback whale song (NOAA label; a NOAA analyst confirmed humpback sounds that day)" |
| C | `plainfinmidshipman` | `SanctSound_CI01_05_plainfinmidshipman` (DOI 10.25921/2tcn-qk55) | "Chorusing was logged manually from Long-Term Spectral Averages using the Logger package in Triton … with user-defined settings." | interval containing the clip | "Plainfin midshipman chorus (NOAA label; inside a NOAA-logged chorus)". A chorus of many fish, not one. |
| D | `dolphins` | `SanctSound_CI01_03_dolphins_1h` (DOI 10.25921/sr6c-cg03) | "processed through Pamguard's Whistle and Moan Detector … 4-20 kHz … to encompass the frequency range of common dolphins, Pacific white-sided dolphins, and bottlenose dolphins … Each detection was not annotated but rather the hour as a whole was marked". **No verification step is stated.** | hour present; automated; group, not species | "Dolphin whistles, species not identified (NOAA label; NOAA's automatic whistle detector marked this hour)" |

- **Our own consistency checks** (§3, last row) only show that each clip's energy sits where its label would put it: blue whale near 15–60 Hz, humpback song 100–1,000 Hz, a midshipman hum near 98 Hz with harmonics, dolphin whistles 4–17 kHz. **They are not identifications** and are not shown on the page as evidence.
- **Not claimed:** which individual animal; how many animals; distance or direction from the hydrophone; behaviour beyond NOAA's word ("song", "chorus", "whistles"); anything about Animals' tracked individuals. Links to Animals are by species topic only (spec), and only where Animals already has that species.
- **Section 4's clip stays unnamed.** It is not re-labelled by comparison with these recordings.

## 7. Playback and bandwidth (GPT qualification 3)

**Frequency limits per recording:**
- **A blue whale** (2 kHz file):
  - Nothing above 1 kHz exists in it. NOAA's clip is already decimated from the 96 kHz recording.
  - Its energy (14–56 Hz peaks) lies at or below the bottom of human hearing and below what small speakers reproduce (general knowledge, not measured here).
  - **At original speed most listeners will hear little or nothing.**
  - Two honest options (D4):
    - (a) NOAA's own 6× file, labelled "NOAA's version, 6× faster, so every frequency is 6× higher (42 Hz is heard as 253 Hz) and the 60 s last 10 s; NOAA also made it 21.45 dB louder";
    - (b) our own 6× resample of the original with no gain, with the same labels.
  - The spectrogram's frequency axis always shows the original frequencies. If (a) or (b) plays, the readout gives both original and played frequency and time.
- **B humpback** (48 kHz file):
  - 99.94 % of the energy is below 4 kHz (4–24 kHz: 0.06 %).
  - Proposed: a lossless excerpt **resampled to 8 kHz** (384,006 B; 16 kHz: 639,488 B; native 48 kHz: 1,754,004 B; D5). The page states "content above 4 kHz removed (0.06 % of the clip's energy)".
- **C midshipman** (48 kHz): the hum is near 98 Hz, and its harmonics reach about 500 Hz. Small speakers may drop the fundamental. Native size 121,262 B (resampling saves little; not proposed).
- **D dolphins** (48 kHz):
  - Whistles span 3.7–17.4 kHz, so the full rate is needed (327,791 B).
  - Many adults hear less at the top of this range (general knowledge, not measured).
  - A slowed option (for example 0.5×, halving the frequencies) is possible but not proposed for the first chunk.

**Playback rules (section 4's contract, reused):**
- The visitor starts playback; one recording plays at a time.
- Volume is the visitor's, and loudness is not the animal's level (spec: "Loudness normalisation changes playback level, not the animal's measured source level").
- Hiding the page pauses playback.
- Without hearing, the readout and a short text summary carry the content.

**Browser risk, not measured:** FLAC at a 2,000 Hz sample rate in `<audio>` is untested. Section 4's 5,000 Hz FLAC played in Chrome. If 2 kHz fails at preview, the fallback is the same audio resampled to 8 kHz (no new content; about 4× the bytes), which is a budget change for Chad.

**Bandwidth (1 KB = 1000 B; audio measured as lossless FLAC in this environment; grids estimated):**

| Resource | When | Bytes |
|---|---|---|
| A audio (original) | on opening A | 105,487 |
| A 6× (NOAA's) | on opening A, if D4 (a) | 25,189 |
| B audio at 8 kHz | on opening B | 384,006 |
| C audio | on opening C | 121,262 |
| D audio | on opening D | 327,791 |
| Grids (584 × 407, 8-bit, provisional) | with each recording | A 50,580 · B 70,183 · C 47,022 · D 47,954 (estimates) |
| Module | first opening of any recording | section 4's `signals-sound.js` generalised, or a new module of ≤ 28,000 B (D8) |
| **Largest single opening** | B | about 482 KB (audio, grid, module) |
| **All four opened** | | about 1.21 MB |

Nothing loads until a recording is opened, and there are no third-party requests: visitors never fetch NOAA's bucket.

## 8. Location (GPT qualification 4)

- **What the coordinates are:** the mooring's position in NOAA's deployment metadata (MB01_01 36.798, −121.976; CI02_04 34.08532, −120.523; CI01_05 34.0463, −120.08073; CI01_03 34.04383, −120.081). That is where the **hydrophone** was. **The animals' positions are unknown**, and their distance from the hydrophone is not estimated.
- **Proposed display (D7):** sanctuary and site description ("Monterey Bay National Marine Sanctuary, site MB01"), the hydrophone depth, and coordinates **rounded to 0.1°** with "hydrophone position, rounded; the animal's position is unknown". The spec's rule is "Avoid precise sensitive-animal locations". These are public, fixed mooring positions published by NOAA, and the recordings are years old, so rounding is a margin of caution, not a requirement found in NOAA's terms.
- **No map pin per animal,** and no globe marker in the first chunk.
- **Discrepancy recorded:** the SanctSound portal's dolphin caption places the clip at "Santa Barbara Island". NOAA's deployment metadata for CI01_03 (34.044 N, 120.081 W) and its site alias "North SRI" put it off **north Santa Rosa Island**, the same site as the midshipman. We go by NCEI's metadata and do not use the portal caption.
- **Metadata oddity recorded, not interpreted:** the CI01_05 deployment JSON gives `PUBLISH_DATE` "2035-01-01", while the CI01_05 clip and detection products are published. Raw audio for CI01_05 was not requested, so whether it is withheld is not checked.

## 9. Sources considered and not proposed

| Source | Finding | Status |
|---|---|---|
| Watkins Marine Mammal Sound Database (WHOI) | "Sound files on this website are free to download for personal or academic (not commercial) use. Reposting this work on third party websites is not permitted." | **excluded** (serving a clip is reposting) |
| Orcasound | Licence CC BY-NC-SA 4.0 (AWS Open Data registry; orcasound.net) | **not proposed**: share-alike would bind derivatives; not needed when NOAA's open route works |
| MBARI Pacific Ocean Sound Recordings (MARS, AWS) | Licence CC BY 4.0, anonymous S3 | **fallback only**; per-clip species evidence would need MBARI's detection products (not assessed) |
| Xeno-canto | account/API key workflow (spec) | outside this chunk (spec: terrestrial calls later) |
| SanctSound clips with no matching detection product (killer whale, sperm whale, minke and others) | label only | not proposed |

## 10. Rights, access and credit

- **Access:** anonymous HTTPS (bucket JSON API). No account, key, token, fee or quota. The container cannot reach the host; the browser pane can.
- **Policy:** NOAA's "Fair Use of NOAA's Passive Acoustic Data, Algorithms and Documentation" (read in full and retained for section 4, sha256 `1e758b76…1efc`, in `_source-data/signals-sound/`): "the PAD are nonproprietary, publicly available, and with no restrictions placed upon their use". It covers the SanctSound raw data and products in the PAD archive.
  - Its caution areas apply as in section 4: (1) non-calibrated data used for levels, answered here by showing relative level only; (3) self-noise, by saying levels include recorder and mooring noise; (4)–(6) auto-detection, which we use only as NOAA's own evidence, never as our classification.
  - **Not a Creative Commons licence.** A data.gov catalogue page lists CC0 for a detection product, but NCEI's own ISO record says "otherRestrictions" with liability disclaimers. **We rely on NOAA's PAD policy, not on the catalogue's CC0.**
- **Dataset terms** (NCEI ISO, retained): "Distribution liability" and "Use liability" disclaimers; each product's "Cite as".
- **Credit (verbatim citations):**
  - Clips and raw data: "NOAA Office of National Marine Sanctuaries and U.S Navy. 2021. SanctSound Raw Passive Acoustic Data. NOAA National Centers for Environmental Information. https://doi.org/10.25921/saca-sp25 [access date]". This is the `CITATION` in all four clip packages. The deployment JSONs give 2020 (MB01_01, CI01_03) or 2021 (CI02_04), and the bucket README gives 2020; the page uses the clip packages' 2021.
  - A: "NOAA Office of National Marine Sanctuaries and U.S Navy. 2021. Blue Whale Sound Production Recorded at SanctSound Site MB01_01, SanctSound Data Products. … https://doi.org/10.25921/djfa-qy42."
  - B: "… 2022. Humpback Whale Sound Production Recorded at SanctSound Site CI02_04, SanctSound Data Products. … https://doi.org/10.25921/vnsq-1029."
  - C: "… 2021. Plainfin Midshipman Sound Production Recorded at SanctSoundSite CI01_05, SanctSound Data Products. … https://doi.org/10.25921/2tcn-qk55."
  - D: "… 2022. Dolphin Sound Production Recorded at SanctSound Site CI01_03, SanctSound Data Products. … https://doi.org/10.25921/sr6c-cg03."
- **Derivatives:** each excerpt and grid says it is Mother Earth's processing of NOAA's clip (DC removal, resampling where chosen), names the source file with its sha256, and cites the DOIs. NOAA's 6× file, if used, is labelled as NOAA's.
- **Proposed REGISTER line:** as section 4's NOAA PAD line, plus "SanctSound exemplar clips: processing undocumented by NOAA (normalised loudness); relative levels only". Yearly review, with the last-checked date kept.
- **Personal data:** none goes into the repo or onto the page. The metadata files carry staff contact details; they stay in `_source-data` only.

## 11. Proposed first chunk (for a later build go; nothing is authorised)

- **Page:** under "5. Animal calls" on `signals.html`, a small shell listing the recordings, each with an "Open" control. Opening one loads its audio, its grid and (once) the module.
- **Each recording shows:**
  - a record card (§3, §6 wording, §8 location, nominal time, format, quality flag, credit, "Historical recording, not live");
  - a spectrogram on **one shared log frequency axis, 10 Hz to 24 kHz**, so the four can be compared, with rows above each clip's Nyquist drawn as "not recorded" (A above 1 kHz; B above 4 kHz if resampled);
  - a fixed relative colour range with distinct below, above and not-recorded states;
  - one player with Play/Stop and volume, at original speed (plus A's sped-up option per D4);
  - a keyboard and pointer readout (clip time, nominal UTC, frequency range, relative level, or played frequency and time when sped up);
  - a short text summary.
- **Builder:** `phase1/signals/build_animals.py` (new, strict, offline).
  - It pins all clip and product inputs by sha256.
  - It re-checks the §5 corroboration windows and refuses if any fails.
  - It removes DC, resamples where chosen, and writes FLAC, PNG grids and `SOURCE.json` (never fetched by the page). `--check` reproduces them byte for byte in the frozen environment.
- **Reuse:** section 4's loader rules (one generation, deadline, terminal fail, release of audio and object URLs), its encoding scheme (one byte per cell), and its playback contract.
- **Not in the first chunk:** terrestrial calls; a globe layer; detection overlays; automatic identification; any species inference from uneven recordings ("no global biodiversity inference"); levels in µPa.

## 12. Decisions for Chad (after GPT's review)

| # | Decision | Recommended |
|---|---|---|
| D1 | Source | NOAA SanctSound exemplar clips, each backed by its NOAA product |
| D2 | Which recordings | A, B, C; D included only with "species not identified" wording (or leave D out) |
| D3 | Level scale | relative (dB re clip full scale), labelled; calibrated levels from raw audio as a later, separate decision |
| D4 | Blue whale playback | original plus NOAA's 6× file, labelled as NOAA's with its gain stated (alternative: our own 6×, no gain) |
| D5 | Humpback rate | 8 kHz lossless (384,006 B), stating what was removed |
| D6 | Detection marks on the spectrogram | none (timing not aligned to the second; §5) |
| D7 | Location | sanctuary and site, hydrophone depth, coordinates rounded to 0.1°, "animal's position unknown" |
| D8 | Code | generalise `signals-sound.js` for sections 4 and 5, or a separate lazy module; either way, section 4's behaviour must not change |
| D9 | Shared frequency axis | 10 Hz – 24 kHz log for all four, with "not recorded" rows |

## 13. Open items (carried)

- The blue whale timing offset (§5) is unexplained.
- NOAA's clip processing is undocumented (gain, filtering, where in the raw file each clip was cut).
- The deployment clock accuracy is unknown.
- 2 kHz FLAC playback in browsers is untested.
- Small-speaker reproduction at 14–100 Hz and high-frequency hearing are general knowledge, not measured.
- No real device, Safari/iOS or screen-reader checks yet.
- The four calibration sheets are retained but unread (not needed under D3).
- The CI01_05 `PUBLISH_DATE` 2035 oddity.

## 14. Reproduce

```
SIGNALS_ANIMALS_SRC=<staged Mac _source-data/signals-animals/>
python3 phase1/signals/animals_step1_check.py "$SIGNALS_ANIMALS_SRC" out.json
```

Output as filed: `reviews/evidence/2026-12-02-signals-animals-step1-check.json`, sha256 `8e582a8fb9b9fc95e27cc0d2e3ab203d2e2188e61b2ba35a1656898fb5fa01f8`. The script refuses on any input sha256 mismatch.

Environment: numpy 2.5.3, scipy 1.18.1, pandas 3.0.5, soundfile 0.14.0 / libsndfile 1.2.2, Pillow 13.0.0. FLAC and PNG byte counts are claimed in this environment only.
