# SIGNALS C5 (§6 second station): assessment and bounded proposal

**Rev 1, 12 Dec 2026** · Claude · **docs only, for GPT's review.** Branch `signals-c5-assessment` from main `9cb17b1bd8ba563cc15d6936be70e4741d397068`. **Nothing was downloaded**: no waveform, no response file, no build, no provider contact, no account use, no deployment. Only metadata and documentation were read (§1). C1 is untouched and stays protected. Times are SAST unless marked UTC (science times are UTC; SAST = UTC + 2).

**Chad's go (12 Dec 2026, his own words):** "go ahead with the bounded docs-only C5 assessment, on its own branch from current main `9cb17b1`. Assess one additional seismic station for the §6 Türkiye M7.8 example, showing how the same earthquake arrives at different stations at different times. Establish: a suitable station, channel and matching time window; waveform availability, quality, instrument-response provenance and reuse terms; the actual EarthScope access requirements, using my existing free account if needed; an exact proposed download list, with sizes and total bytes; the processing and comparison design, distinguishing observed arrivals from predicted ones; proposed payload budgets and focused acceptance checks. Preserve the existing EarthScope access decision; don't reopen the account-versus-wait question. Return the assessment for GPT review, then my separate acquisition go. No waveform or response-file downloads, build, provider contact or deployment yet. Keep C1 protected and unchanged, and carry all other SIGNALS items and decisions."

## 0. Bottom line

- **Proposed station: II.MBAR.00.BHZ**, Mbarara, Uganda. It has a Streckeisen STS-6 in a borehole at 100 m and samples at 40 Hz.
  - Its path from the epicentre runs nearly the same way as SUR's (azimuth **190.2°**; SUR **194.5°**), at about half the distance: **4,238 km (38.11°)** against SUR's 7,887 km (70.93°).
  - It is on the same network (II), with the same operator history, citation and licence as SUR.
- **Same UTC hour as §6:** 01:15–02:15 UTC on 6 Feb 2023 displayed, from a padded 01:05–02:25 acquisition. Both stations then share one time axis.
- **Predicted differences (iasp91, ObsPy TauP; predictions, not picks):**
  - P reaches MBAR at **01:24:53.28**, **3 min 58.6 s** before SUR (01:28:51.83).
  - S reaches MBAR at **01:30:47.06**, **7 min 21.1 s** before SUR.
  - The 3.0 km/s surface-wave group time is **01:41:06**, **20 min 17 s** before SUR.
  - The same computation reproduces every §6 SUR prediction (§6).
- **Quality (daily metrics, metadata only):** the day of 6 Feb 2023 on MBAR 00.BHZ shows:
  - 100 % availability, 0 gaps, 0 overlaps, 0 spikes, 0 glitches and 0 suspect time tags;
  - a reported timing quality of 99.95;
  - day extremes of +2.51392 × 10⁶ and −2.55736 × 10⁶ counts, 0.305 of 2²³.
  - **The same metric source is validated against our own data:** SUR's day extremes in it equal, to the count, the max and min measured in the retained §6 hour (§3).
- **Access (read today):** EarthScope's update of **2 Dec 2026** keeps anonymous downloads of **up to 1 GB a day** after 15 Dec, tracked by IP. fdsnws-dataselect is named as a service that allows anonymous access, and station metadata needs no account.
  - The planned acquisition, at most 2.3 MB, fits anonymously. **The existing decision stands unchanged**: wait, and use Chad's free account if the chosen route requires one. On today's evidence this route does not require one, and the account stays the fallback (§4).
- **Download list (for the separate acquisition go):** three requests to EarthScope, expected about 0.6–1.0 MB in total, hard ceiling **2,297,152 B** (§5). No USGS file is needed again; the retained event and sequence files are reused, and their hashes were re-verified today.
- **Proposed design:** a second lazy view inside §6, "Compare with a second station", with its own button.
  - It shows two velocity envelopes on one UTC axis.
  - Each station's predicted P, S and M6.7-aftershock P are drawn **as predictions**, alongside the observed recordings.
  - §6's first open is not changed by a single byte.
  - MBAR spectrogram, spectra and audio are **not proposed** (later option).
- **Proposed caps:** new module ≤ 14,000 B; first use of the comparison ≤ 50,000 B (≤ 78,800 B when the SUR envelope must also be fetched); `signals.html` growth ≤ 2,500 B; §6's existing caps unchanged (§9).
- **Decisions D1–D9** are Chad's after GPT's review (§11).

## 1. What was done, by evidence level

| Level | Items (12 Dec 2026) |
|---|---|
| Documentation read directly in the browser pane, full text | EarthScope notices: **"Update to user authentication requirement and download quotas", 2 Dec 2026**; "User authentication …", 1 Oct 2026. EarthScope pages: user rate and quota limits; user accounts. FDSN network page II. EarthScope/GAGE data licence letter (12 Jun 2025, page modified 28 May 2026). All read between 15:07 and 15:16 SAST. |
| Metadata responses read (no data) | fdsnws-station 1.1.61: (a) `level=channel` **text** for net II, IU, GT, `cha=BHZ`, `loc=00`, active 6 Feb 2023 00:00–04:00 UTC (125 channels; filed as `stations-bhz00-20230206.txt`); (b) `level=channel` XML for II.MBAR (station/channel fields read; not kept; server `Created` 2026-12-12T13:14:42). **No `level=response` request was made.** MUSTANG measurements for II.MBAR and II.SUR 00.BHZ on 2023-02-06 (filed byte-identical, 3,212 B, sha256 `44e73f9b…8601`, 15:16:50 SAST); also read, not filed: II.MBAR.10.BHZ and IU.LSZ.00.BHZ. AWS S3 listing of `miniseed/II/2023/037/` (sizes only). |
| Retained inputs reused | `usgs-sequence-M5-20230206T0100-0330.geojson` (6,366 B, `9691c567…391d`) and `usgs-us6000jllz.geojson` (90,716 B, `13361ad7…5baa`), re-hashed on the Mac today: both equal to §6's records. |
| Computed | iasp91 travel times and great-circle distances (ObsPy 1.5.2 TauP; Python 3.13.18, NumPy 2.5.3, SciPy 1.18.1, pandas 3.0.5), in the Claude Science compute tool on the cloud machine. The Mac VM could not install ObsPy (no ready-built package for its aarch64/Python 3.10). |
| Not done | No waveform, no response file, no data product, no account sign-in, no email or enquiry, no build. |

Evidence: `reviews/evidence/2026-12-12-signals-c5-assessment/` (§13).

## 2. Choice of station, channel and window

### 2.1 Candidates (from the 125 open II/IU/GT 00.BHZ channels)

| Station | Distance | Azimuth from event | Sensor, rate, sensitivity (counts per m/s at 0.05 Hz) | Predicted P / S (UTC) | Reading |
|---|---|---|---|---|---|
| **II.MBAR** (Uganda) | **4,238 km, 38.11°** | **190.2°** | STS-6 (borehole, 100 m), 40 Hz, 1.9876 × 10⁹ | **01:24:53.28 / 01:30:47.06** | **Recommended** |
| IU.KMBO (Kenya) | 4,246 km, 38.19° | 179.6° | STS-1, 20 Hz, 4.03328 × 10⁹ | 01:24:53.92 / 01:30:48.21 | Same distance, but network IU (USGS ASL), so separate reuse terms; double the counts per m/s, so less headroom. Channel epoch closed 16 Jul 2023 (it covered the event). |
| IU.LSZ (Zambia) | 5,885 km, 52.92° | 190.7° | STS-1, 20 Hz, 5.27145 × 10⁹ | 01:26:50.53 / 01:34:20.48 | Same path, but a smaller contrast (P 2 min earlier). Its day metrics show 62 spikes and counts beyond 2²³ (a different datalogger word), so not checked further. |
| IU.FURI (Ethiopia) | 3,142 km, 28.26° | 176.5° | STS-1, 20 Hz | 01:23:27.63 / 01:28:14.66 | Under about 30°, where upper-mantle triplications complicate P (general seismology; not checked further here). |
| GT.LBTB, GT.BOSA (South Africa) | 6,992 and 7,391 km | 191.7°, 191.3° | KS-54000, 40 Hz | P 01:28:00.5 / 01:28:23.9 | Too close to SUR: P under 1 min apart. |

The full table, with all 125 channels, is in the evidence file `c5-candidate-distances-iasp91.csv`.

### 2.2 Why MBAR

1. **The experience:** about half SUR's distance, along nearly the same route south from the epicentre (4.3° apart in azimuth). The "same earthquake, later the farther you are" reading is then about distance, not direction.
2. **Rights and provenance are identical to SUR's:** network II, DOI 10.7914/SN/II, the same CC BY 4.0 default (§7).
3. **Headroom:** the day's extremes are 0.305 of 2²³ counts, against SUR's 0.638. That is about 1.29 mm/s, sensitivity-only, from the metric.
4. **Clean day:** no gaps, overlaps, spikes or glitches; reported timing quality 99.95.
5. **38° avoids the near-distance P triplications** while keeping P, S and the surface-wave train well separated within the hour.

### 2.3 Channel and location

- **00.BHZ:**
  - Streckeisen STS-6, depth 100 m, azimuth 0°, dip −90°, 40 samples/s.
  - Sensitivity 1.9876 × 10⁹ counts/(m/s) at 0.05 Hz.
  - Channel epoch from 2019-09-22, open; no `restrictedStatus`.
- **10.BHZ** (Nanometrics Trillium 120 posthole, 7 m, 40 Hz, 2.04283 × 10⁹) also has a clean day (100 %, 0 gaps) but **9 spikes**. Not proposed; named here only as the station's second sensor.
- The datalogger is not described at `level=channel`. Its full scale stays unknown, as at SUR, so clipping is assessed against an assumed 24-bit word (§3).

### 2.4 Window

- **Displayed hour:** 01:15:00–02:15:00 UTC, the same as §6, so both traces share one UTC axis and the existing SUR derivatives are reused as they are.
- **Acquisition:** padded **01:05:00–02:25:00 UTC** (80 min), the §6 practice. The 5 % Hann taper is 240 s each end, entirely outside the displayed hour. The trace is corrected first, then cropped by sample time.
- **What the hour holds at MBAR (predictions, iasp91):**
  - 6.5 min of pre-event record (01:18:00–01:24:30, outside the taper);
  - **mainshock P 01:24:53.28**, PP 01:26:20.5, PcP 01:27:08.0, **S 01:30:47.06**, SS 01:33:31.4;
  - surface-wave group times 01:33:37 (4.4 km/s), 01:35:40 (3.9 km/s) and **01:41:06 (3.0 km/s)**.
- **The sequence mixes in earlier than at SUR.** In the retained USGS M ≥ 5 list, predicted P at MBAR falls at:
  - 01:34:09.8 (M5.7 `us6000jlnn`);
  - **01:35:34.3 (M6.7 `us6000jlm1`)**;
  - 01:43:44.0 (M5.6 `us6000jlm9`);
  - 02:05:40.0 (M5.1 `us6000jlmf`);
  - 02:11:00.8 (M5.3 `us6000jlmh`);
  - 02:13:49.5 (M5.0 `us6000jmn0`).
- **Reading:** from about 01:34 the MBAR record mixes mainshock surface waves with sequence arrivals, about 4 min after the mainshock S. At SUR the mixing begins about 01:38, near S. The page must say this, as §6 does.

## 3. Availability and quality (metadata; to be re-measured on the acquired bytes)

| Item (6 Feb 2023, 00.BHZ) | II.MBAR | II.SUR (cross-check) |
|---|---|---|
| Percent availability | 100.000 | 100.000 |
| Gaps / max gap / overlaps | 0 / 0.000 s / 0 | 0 / 0.000 s / 0 |
| Spikes / glitches / suspect time tags | 0 / 0 / 0 | 0 / 0 / 0 |
| Timing quality (reported, daily) | 99.9504 | 99.4564 |
| Clock-locked count | 807 | 699 |
| Sample max / min (counts) | 2.51392 × 10⁶ / −2.55736 × 10⁶ | 5.34967 × 10⁶ / −5.09536 × 10⁶ |
| Sample RMS (counts) | 77,095.22 | 167,673.5 |
| Metric load date | 2023-05-14 | 2023-03-07 |

- **Cross-check against our own bytes:** SUR's day max and min equal the max and min measured in the retained §6 hour (5,349,667 and −5,095,362 counts; §6 record §6). So the metric service reports what our decode measured, and the day's extremes at SUR fall within the §6 hour.
- **For MBAR it is not known** whether the day's extremes fall in our hour, because the day also holds later events of the sequence. Peak, clipping and gaps are therefore re-measured on the acquired window, as at §6.
- **The timing-quality and clock-locked metrics are metadata, not accuracy.** As at §6, absolute UTC accuracy is not independently established; §8 says what the comparison can and cannot claim.
- **Sizes for planning** (S3 listing, not downloaded): the whole station-day objects are 30,743,552 B for MBAR and 22,590,464 B for SUR. SUR's is unchanged since §6's listing of 2 Dec.

## 4. Access (read 12 Dec; existing decision preserved)

- **What EarthScope says now:**
  - **Notice of 2 Dec 2026:** authentication will be required for downloads from 15 Dec, but "users without an account will still be able to download up to 1 gigabyte of data per day", tracked by IP address. Station metadata such as fdsnws-station needs no authentication. Token support comes through the EarthScope CLI and Python SDK, and is promised in the next ObsPy release.
  - **Quota page (undated, read today):** fdsnws-dataselect is named as a service that allows anonymous access, with a 1 GiB daily quota and 3,000 requests a minute. Over quota, dataselect returns 429 with Retry-After, and metadata is not blocked. With an account the quota is 1 TiB a day, tracked by account. The sponsored AWS open-data bucket is still described as needing no account.
- **Reading:**
  - The 1 Oct notice's plan ("no anonymous data access after 15 Dec") was changed by the 2 Dec notice.
  - The proposed acquisition, ≤ 2.3 MB in three requests, is about 0.2 % of the anonymous daily quota.
  - Before and after 15 Dec it can be made anonymously, provided the service still behaves as documented on the day.
- **Existing decision, unchanged** (`docs/concepts/SIGNALS-EARTHSCOPE-15DEC-DECISION.md` rev 2): wait, and use Chad's free account if the chosen route requires one.
  - **Route proposed:** anonymous fdsnws-dataselect and fdsnws-station.
  - **If anonymous access is refused on the day** (any 401/403, or a 429 that is not an ordinary rate wait): stop, record the response, and do not retry by another identity or route. Then use Chad's account, which he signs in to himself.
  - **If the account is used:** the token mechanics (CLI or SDK) are read and agreed first. The token is never typed, printed, pasted or committed; it lives only in the signed-in tool on his Mac.
  - The AWS day-file route (30.7 MB, all channels) is **not** proposed: about 30 times larger. Chad's choice only.
- **Record corrections (no decision reopened):** §6's RC record §8 says dataselect "needs an account from 15 Dec 2026", and plan C5 says acquisition "may need" one. Both predate the 2 Dec notice. They are corrected in plan rev 1.71 and checklist rev 168 by a dated note; the 2 Dec record itself stays as written.

## 5. Exact proposed download list (for Chad's separate acquisition go; nothing fetched)

| # | Request (EarthScope; anonymous) | Purpose | Expected bytes | Hard ceiling |
|---|---|---|---|---|
| 1 | `https://service.earthscope.org/fdsnws/dataselect/1/query?net=II&sta=MBAR&loc=00&cha=BHZ&starttime=2023-02-06T01:05:00&endtime=2023-02-06T02:25:00&nodata=404` | the padded 80-min waveform (192,000 samples at 40 Hz) | **290,816–483,328 B**; central estimate 401,408 B | 1,048,576 B |
| 2 | `https://service.earthscope.org/fdsnws/station/1/query?net=II&sta=MBAR&loc=00&cha=BHZ&starttime=2023-02-06T01:05:00&endtime=2023-02-06T02:25:00&level=response&format=xml&nodata=404` | full instrument response for the epoch covering the window | about 12,000–40,000 B (SUR's was 12,238 B; the STS-6 chain may carry more stages) | 200,000 B |
| 3 | repeat of #1 | byte-identity check of the waveform (as §6) | as #1 | 1,048,576 B |
| | **Total** | | **about 0.59–1.01 MB** | **2,297,152 B** |

**How the waveform estimate was made:**
- Steim-2 cost per sample is scaled from §6's padded SUR file (200,704 B for 96,000 samples, 2.0907 B/sample), applied to 192,000 samples and rounded up to whole 4,096-B records.
- The low and high ends assume 1.5 and 2.5 B/sample.
- **Exact bytes are known only on receipt.** The fetch stops and discards anything over a ceiling, and Chad is told.

**Procedure** (as §6):
- Announce each request to Chad first, with file, purpose and size.
- Fetch in the browser pane in EarthScope's origin with `cache: no-store`, and record the HTTP status, service version, headers and receipt time from a real clock.
- Compute sha256 in the page and again on the Mac.
- Retain the files privately under `~/Documents/Mother Earth/_source-data/signals-seismic-c5/`, outside Git, with `CHECKPOINTS.md`, `SHA256SUMS` and `fetch-log.json`.
- Never retry under another identity or route.

**Not requested:**
- USGS event files: the retained ones are reused, hashes verified today.
- Other channels, other stations, the AWS day-file, MUSTANG data products.

## 6. Predicted arrivals (computed; iasp91; predictions, not picks)

| Phase | II.MBAR (UTC) | II.SUR (UTC; equals §6) | SUR − MBAR |
|---|---|---|---|
| **P** | **01:24:53.28** | **01:28:51.83** | **238.55 s (3 min 58.6 s)** |
| PcP | 01:27:07.98 | 01:29:12.04 | 124.06 s |
| PP | 01:26:20.46 | 01:31:28.77 | 308.31 s |
| PKiKP | 01:34:23.17 | 01:35:00.38 | 37.21 s |
| **S** | **01:30:47.06** | **01:38:08.19** | **441.13 s (7 min 21.1 s)** |
| ScS | 01:35:05.29 | 01:38:55.68 | 230.39 s |
| SS | 01:33:31.43 | 01:42:41.88 | 550.45 s |
| Surface-wave group 4.4 / 3.9 / **3.0 km/s** | 01:33:37 / 01:35:40 / **01:41:06** | 01:47:26 / 01:51:16 / **02:01:23** | 829 / 936 / **1,217 s** |
| M6.7 `us6000jlm1` P | 01:35:34.31 | 01:39:32.94 | 238.63 s |

- **Inputs:**
  - USGS ComCat origin `us6000jllz`: 01:17:34.342 UTC, 37.2256 N, 37.0143 E, depth 10 km.
  - Station coordinates from fdsnws-station.
  - Group times are distance divided by speed, as in §6, and truncated to the second.
- **Reproduction of §6:** SUR's predictions match §6's records, including P 01:28:51.83, S 01:38:08.2, the M6.7 P 01:39:32.9 and the 3.0 km/s time 02:01:23. §6 rounded 4.4 km/s to 01:47:27; this table truncates (01:47:26).
- **Limits:**
  - These are 1-D model predictions from a catalogue origin.
  - Origin uncertainty, finite rupture, 3-D structure, station elevation and ellipticity are not modelled.
  - Surface-wave "group times" use single speeds, not a dispersion model.

## 7. Rights, attribution and response provenance

- **Network II** (FDSN page read today):
  - Operated by EarthScope Consortium. NSF-funded GSN II operations passed from UCSD/Project IDA to EarthScope in September 2024. The 2023 data were recorded under IDA, as at SUR.
  - Citation "EarthScope Consortium. (1986). Global Seismograph Network - II [Data set]. International Federation of Digital Seismograph Networks", https://doi.org/10.7914/SN/II. The StationXML carries the DOI, and no `restrictedStatus` is set at network or channel level.
- **Licence:** CC BY 4.0 by EarthScope's 12 Jun 2025 policy for data from EarthScope-operated facilities, where no more restrictive earlier licence applies; none was found for II.
  - Obligations: credit, a data or metadata link, the licence link, and a statement of changes. The changes here are response removal, filtering, 1-s min/max envelopes, and display on a shared time axis.
  - No provider enquiry is needed (as §6, GPT agreed then).
- **Acknowledgement:** the NSF NGF sentence already used in §6's Sources is reused unchanged.
- **Response provenance plan** (on acquisition; nothing fetched yet):
  - Record the service version and the `Created` field. Keep the StationXML privately with its hash.
  - Assert the channel epoch (2019-09-22, open) covers 01:05–02:25 UTC.
  - List the stages with units and gains. Check the stage-gain product against the stated sensitivity (1.9876 × 10⁹ at 0.05 Hz), and evaluate the full response at 0.05 Hz with ObsPy's evalresp.
  - Report the velocity −3 dB band and any FIR delay and correction **as metadata, unverified**.
  - Record any later metadata change for this epoch only if the station service shows one. EarthScope's metadata-change service moved in Sept 2026 and is not proposed for use.

## 8. Processing and comparison design

**8.1 Processing (identical to §6's padded method, at 40 Hz):**
- **Strict input checks:**
  - exactly one `II.MBAR.00.BHZ` trace, no `st[0]`;
  - no gaps or overlaps;
  - 192,000 finite samples at 40.0 Hz on the padded request, with first and last sample times recorded;
  - record-boundary continuity; azimuth, dip, epoch and units asserted.
- **Correction and crop:**
  - Demean, linear detrend, 5 % Hann time taper (240 s each end), then ObsPy `remove_response` to velocity, with no water level.
  - **Pre-filter 0.004 / 0.008 / 8 / 9.5 Hz**, the same zones as §6. At 40 Hz the rejected band runs 9.5–20 Hz, and the unity band is the same **0.008–8 Hz** for both stations.
  - Crop to the first sample at or after 01:15:00 UTC, plus 144,000 samples, by sample time.
- **No resampling:** MBAR stays at 40 Hz. Both stations then have the same quantity, units and processed band.
- **Envelope:** min/max velocity per 1-s bin, 3,600 × 2 float32 LE = **28,800 B** (as SUR's).
  - Bins are defined by sample time from the cropped first sample, and the first-sample offset is stated.
  - MBAR bins hold 40 samples; SUR's hold 20. The page says so.
- **Peaks** are reported as "peaks of the processed recording", with time and sensitivity-only cross-check, as at §6.
- **Clipping:** no evidence of clipping in these checks, against an assumed 24-bit word; longest identical run reported.

**8.2 What is observed and what is predicted (the core of C5):**
- **Observed:** the two processed velocity recordings, drawn as data on one UTC axis. The viewer sees each onset in the recording itself.
- **Predicted:** P, S and the M6.7 aftershock P for each station, drawn as dashed marks labelled **"predicted (iasp91)"**, never "arrival" alone.
  - The predicted delay table (§6 above) is shown in text: P 3 min 58.6 s, S 7 min 21.1 s, the 3.0 km/s surface-wave group time 20 min 17 s.
  - The surface-wave speeds are labelled as nominal speeds, not picks.
- **Records only, not drawn (D6):**
  - The §6 association check is repeated on MBAR, with the same STA/LTA parameters on a 0.5–4 Hz band.
  - The observed cross-station trigger difference is compared with the predicted 238.55 s.
  - It is reported as an **association consistency check**: it can show the recordings are consistent with the event and the model. It does not measure either station's absolute timing, separate origin, model and path effects, or validate either clock.
- **No implied source location:**
  - Distances and azimuths are given from the USGS epicentre.
  - The page does not triangulate, locate, or suggest that two stations locate the earthquake.
- **Sequence overlap:** a note at MBAR from about 01:34 (M5.7 P 01:34:09.8, M6.7 P 01:35:34.3), and at SUR from about 01:38 (unchanged §6 wording).

**8.3 The view (proposed):**
- **Placement:** inside §6, after the existing panels. A button reads "Compare with a second station (about 0.05 MB)". Nothing loads before the click, and §6's first open is byte-identical to today.
- **Contents:**
  - A short station table: name, place, distance in km and degrees, azimuth, sensor, rate.
  - Two stacked envelope plots, SUR above and MBAR below, on one UTC axis from 01:15 to 02:15, with predicted marks.
  - The predicted delay table and the overlap notes.
  - A pointer readout: UTC to 0.1 s, each trace's min/max in mm/s for that second, and the nearest predicted mark's label.
- **Amplitude scale (D4):** one shared m/s scale by default, so amplitudes compare honestly. A labelled toggle gives "each trace scaled to its own peak (amplitudes not comparable)". The P onsets are small on the shared scale; the toggle exists so they can be seen, and is labelled as such.
- **Counts are not offered** in the comparison: the two instruments' counts differ in meaning.
- **Failure and lifecycle** as §6's contract:
  - fetch timeout 20 s; body ≤ 1.25 × pinned size; hash and schema before reveal;
  - AbortController on leaving; generation checks against stale results;
  - one retry on network failure only.
  - The SUR envelope is reused from §6's loaded state when present, else fetched and hash-checked.

**8.4 Files (for a later build go):**
- **New served files:** `signals-seismic-compare.js` (lazy, SRI); `assets/signals/seismic/mbar-bhz-20230206T0115-vel-minmax-1s-R1.f32`; `assets/signals/seismic/mbar-bhz-20230206T0115-compare-R1.json` (station metadata, marks, peaks, delay table).
- **Edits:** `signals.html` (button and loader); `sources.html` `#signals-seismic` (MBAR credit, citation, licence, changes, files); `assets/signals/seismic/SOURCE.json` (an `mbar` block).
  - SOURCE.json is not part of §6's first open, which is five requests, so first open stays unchanged.
- **Tooling:**
  - `phase1/signals/build_seismic.py` gains an MBAR path with the same strict checks. SUR outputs must stay byte-identical: a `--check` against the seven existing SUR files.
  - Tests and an SRI script.
  - Manifest extended from the C4 175-path one.
  - Hub untouched.
- **Dependencies:** C6 shares the module and pipeline and is released separately (plan §2).

## 9. Proposed budgets (to be fixed from preview measurements before an RC)

| Item | Proposed cap | Basis |
|---|---|---|
| `signals-seismic-compare.js` | ≤ 14,000 B | estimate; the overview module came in under 13,500 B |
| MBAR envelope | 28,800 B exactly | 3,600 × 2 × 4 B |
| Comparison JSON | ≤ 6,000 B | estimate |
| First use of the comparison | ≤ 50,000 B in 3 requests (≤ 78,800 B in 4 when the SUR envelope must also be fetched) | sum of the above |
| `signals.html` growth | ≤ 2,500 B | button, loader and SRI pin |
| `sources.html` growth | ≤ 4,000 B | credit and files paragraph |
| `SOURCE.json` growth | ≤ 4,000 B | MBAR block |
| §6 existing caps | unchanged: module ≤ 55,000 B (live 51,834 B), first open ≤ 210,000 B in 5 requests | §6 release record; **the comparison must not add to them** |
| Deadline | 15 s from click to reveal on a fast connection; 20 s per fetch | as §6 and C2 |

## 10. Focused acceptance checks (for the later preview; tests chosen from the change, per the testing workflow)

- **Builder:**
  - hashes first; strict MBAR checks as §8.1;
  - padded-crop count (144,000) and first-sample time;
  - response consistency (stage product, evalresp);
  - the unity-band assertion;
  - **SUR outputs byte-identical** (`--check` on the seven existing SUR assets);
  - predicted-mark times reproduce §6 above to 0.01 s;
  - deterministic re-run byte-identical.
- **Page:**
  - nothing fetched before the comparison click;
  - §6 first-open requests and bytes unchanged;
  - exact request list on click;
  - hash and schema enforced;
  - both traces share the UTC axis (a fixture with a known offset);
  - marks labelled "predicted (iasp91)";
  - shared-scale default and labelled per-trace toggle;
  - overlap notes present;
  - readout precision as specified;
  - abort and stale handling.
- **Deliberate breaks** (each must fail):
  - `eager-load`; `first-open-changed`; `no-hash`; `schema-mismatch`; `stale-adopt`; `no-abort`;
  - `predicted-shown-as-pick` (a mark without "predicted"); `observed-trigger-drawn` (if D6 keeps it records-only);
  - `scale-unlabelled`; `counts-mixed-with-velocity`; `station-labels-swapped`; `utc-offset-shifted` (one trace moved 1 s);
  - `overlap-note-missing`; `source-location-claim` wording; `timing-accuracy-claim` wording;
  - `sur-bytes-changed` (builder); `missing-crop` (taper inside the hour); `budget-over`; `live-wording`.
- **Regression (affected only):**
  - `signals-seismic-ui` and `signals-seismic-targeted` (§6 unchanged);
  - `signals-ui` (catalogue);
  - `signals-nav`; `smoke-fixes`;
  - `signals-overview-ui`: §6's overview row is unchanged, since the frequency band is the same; check only.
  - The manifest and pinned verifier extend the C4 175-path set. C1 stays off main and untouched.

## 11. Decisions for Chad (after GPT's review)

| | Decision | Recommendation |
|---|---|---|
| D1 | Second station | **II.MBAR.00.BHZ** (same path, same network and licence, clean day, headroom). Alternatives: IU.KMBO (same distance, IU terms, less headroom) or IU.LSZ (same path, smaller contrast). |
| D2 | Window | **Same displayed hour 01:15–02:15 UTC**, from a padded **01:05–02:25** acquisition, corrected then cropped (as §6). |
| D3 | Scope | **Comparison view only:** two velocity envelopes with predicted marks and the delay table. MBAR spectrogram, spectra and audio are a later option, not in C5. |
| D4 | Amplitude scale | **Shared m/s scale by default**, plus a labelled per-trace toggle. |
| D5 | Marks | **Predicted P, S and M6.7-aftershock P for each station**, labelled "predicted (iasp91)". Delay table in text. Surface waves as nominal-speed times in text, not marks. |
| D6 | Observed onsets | **Records only:** the STA/LTA association check and the cross-station trigger difference go in the records and SOURCE, not drawn. Alternative: draw a labelled "automatic trigger (this processing)" P mark. |
| D7 | Acquisition | **The three requests of §5, anonymous**, announced first, with ceilings, private retention and the byte-identity repeat. Account fallback per the existing decision, signed in by Chad himself. **Needs Chad's separate go.** |
| D8 | Caps | As §9. |
| D9 | Placement | **Inside §6 as a second lazy view with its own button**; §6's first open unchanged. |

## 12. Open items and limits (carried)

- **Not yet measured:** MBAR's exact bytes, gaps, peak and clipping in the window, the response chain and FIR delay. These are all re-measured on acquisition. Daily metrics are planning evidence only.
- **Timing:** absolute UTC accuracy is not independently established at either station. The cross-station comparison is a consistency check, not a timing measurement.
- **The model** is 1-D (iasp91) with a catalogue origin; the surface-wave group speeds are nominal.
- **Datalogger full scale** is not documented at channel level. Clipping is assessed against an assumed 24-bit word.
- **Access** can change before acquisition. The 2 Dec terms are re-read on the day, and the account fallback is unchanged.
- **The VM:** ObsPy has no ready-built package for the Mac's Claude Science VM, so ObsPy work runs in the cloud copy. The bytes stay private on the Mac.
- **All other SIGNALS items and decisions are carried unchanged:** C1 protected private preview with its gates, C6, C7, C9–C12, C14–C16, C3b, O1–O9, and the C4 carried items.

## 13. Evidence and reproduction

`reviews/evidence/2026-12-12-signals-c5-assessment/`:

| File | Bytes | What |
|---|---|---|
| `stations-bhz00-20230206.txt` | 13,716 | fdsnws-station text rows read 12 Dec (columns Network, Station, Location, Latitude, Longitude, SensorDescription, Scale, SampleRate, StartTime, EndTime) |
| `mustang-mbar-sur-bhz-20230206.txt` | 3,212 | MUSTANG measurements as served (sha256 `44e73f9b83ac46b34a900421992daa7e9e2918b9365f910449fa7f2e73648601`, equal to the hash computed in the page) |
| `c5-candidate-distances-iasp91.csv` | 17,426 | all 125 channels: distance, azimuth, predicted P/S, 3.0 km/s time |
| `c5-predicted-arrivals-mbar-sur-iasp91.csv` | 1,382 | MBAR and SUR phases and sequence P in the padded window |
| `c5-predictions-meta.json` | 1,022 | model, inputs (with hashes), SUR − MBAR differences, environment |
| `SHA256SUMS` | — | hashes of the above |

**Reproduce:** with ObsPy 1.5.2, compute great-circle distance (`gps2dist_azimuth`) and `TauPyModel('iasp91').get_travel_times(10, Δ, …)` from the origin above. Add the times to 01:17:34.342 UTC, and compare with the CSVs.

## Revisions
- Rev 1, 12 Dec 2026: first assessment, for GPT's review.
