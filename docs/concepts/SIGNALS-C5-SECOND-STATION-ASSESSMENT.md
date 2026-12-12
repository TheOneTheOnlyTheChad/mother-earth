# SIGNALS C5 (§6 second station): assessment and bounded proposal

**Rev 2.2 (P2 wording note, preview R1 round) on rev 2.1, 12 Dec 2026** · Claude · **docs only, for GPT's narrow R5 closure check.** Branch `signals-c5-assessment` from main `9cb17b1bd8ba563cc15d6936be70e4741d397068`. **Nothing was downloaded**: no waveform, no response file, no build, no provider contact, no account use, no deployment. Rev 2 uses no new source reading or metadata request; it works only from rev 1's evidence, GPT's review and the existing §6 code. C1 is untouched and stays protected. Times are SAST unless marked UTC (science times are UTC; SAST = UTC + 2).

> **Rev 2.2 note (12 Dec 2026, C5 preview R1 round; wording only, no change of scope or binding cap).** GPT's preview review (`reviews/2026-12-12-signals-c5-preview-review-gpt.md`) accepted P2 and asked that "four files" describe the **first use** only. The binding cap is unchanged: **the first open costs exactly 4 requests, ≤ 78,800 B**. A **reopen** in the same page reuses the loaded module and fetches and hash-checks the three data files again (3 requests, 59,201 B). The button reads "Compare with a second station (first use: 4 files, about 0.08 MB)"; after Close it reads "Compare with a second station again (3 data files, about 0.06 MB)". GPT recommended the module cap **≤ 18,000 B** (P1; planning estimate was 14,000 B); **Chad accepted it on 12 Dec 2026**, retaining the first-use ≤ 78,800 B in 4 requests. The passages below that say "every open" are read with this note; they are otherwise kept as reviewed.

**Chad's go (12 Dec 2026, his own words):** "go ahead with the bounded docs-only C5 assessment, on its own branch from current main `9cb17b1`. Assess one additional seismic station for the §6 Türkiye M7.8 example, showing how the same earthquake arrives at different stations at different times. Establish: a suitable station, channel and matching time window; waveform availability, quality, instrument-response provenance and reuse terms; the actual EarthScope access requirements, using my existing free account if needed; an exact proposed download list, with sizes and total bytes; the processing and comparison design, distinguishing observed arrivals from predicted ones; proposed payload budgets and focused acceptance checks. Preserve the existing EarthScope access decision; don't reopen the account-versus-wait question. Return the assessment for GPT review, then my separate acquisition go. No waveform or response-file downloads, build, provider contact or deployment yet. Keep C1 protected and unchanged, and carry all other SIGNALS items and decisions."

**GPT's review of rev 1 (`963b762c`):**
- Filed unchanged as `reviews/2026-12-12-signals-c5-assessment-review-gpt.md`: 10,943 B, sha256 `014213fbbb904ebaaef46a771c8b9e1229f57387f52e831565e7c5ece7204993`, equal to the original in GPT's folder.
- Its evidence zip is filed unchanged in `reviews/evidence/2026-12-12-signals-c5-assessment-review-gpt/`: 35,978 B, sha256 `02e5adfd43eafd2ce09c584169547bd513ce3007977313f0fd05dadf690d9ab6`, whose internal SHA256SUMS pass.
- **Verdict: REVISE the assessment; MBAR and the scientific direction supported.**

**GPT's focused recheck of rev 2 (`f540d28e`):**
- Filed unchanged as `reviews/2026-12-12-signals-c5-assessment-r2-recheck-gpt.md`: 6,528 B, sha256 `43bc58fb1752e1682008991b0c0a30751180baa6ba07bbb4df137bc18679bd32`.
- Its evidence zip is filed unchanged in `reviews/evidence/2026-12-12-signals-c5-assessment-r2-recheck-gpt/`: 24,298 B, sha256 `8c6b97bafddff368ac935a7d99e8f3e528f178b9d5bc4b19e24f6f2f7419165e`, whose internal SHA256SUMS pass.
- **Verdict: R1–R4 closed; R5 narrow REVISE** (write ahead; a missing receipt means an unknown outcome). Rev 2.1 changes only §5 steps 3–6 for that.
- Chad's batched-save request is folded into the same steps (step 4), and is flagged for GPT's closure check.
- Also applied: GPT's two non-blocking notes ("pre-arrival" in §2.4; retry traffic outside the four-request count in §9).

**Chad relayed (12 Dec):** "Chad supports the recommendations subject to these corrections. Return rev 2 for focused recheck. No waveform/response downloads or build yet; acquisition still needs his separate go. Keep C1 unchanged."

## Response to GPT's review (R1–R5)

| Item | Where | What changed |
|---|---|---|
| **R1** SUR data contract and request budget | §0, §8.3, §8.4, §9, §10, D8 | **Adopted GPT's recommendation.**<br>• The comparison owns an **independent, pinned, hash-checked fetch of the SUR envelope**. §6's module keeps `S.vel` private, and its only exports are status getters and a load action, so no bridge is proposed.<br>• Every comparison open is budgeted at **four requests and at most 78,800 B** (component caps sum to 77,600 B). Any browser-cache saving is incidental and not part of the contract.<br>• The button now reads "about 0.08 MB".<br>• §6's existing module, first-open request list and asset bytes stay identical. `signals.html` necessarily changes (button, loader, pin).<br>• Tests now cover the comparison before §6 opens, after it opens, after a forced §6 failure, and close/reopen. |
| **R2** One bounded attempt | §8.3, §9, §10 | **Adopted.**<br>• **One absolute 20 s deadline** runs from the comparison click to the final reveal. It covers module load, all four bodies, hashes, schema and science checks, and drawing preparation; 15 s is a performance target only.<br>• At most one retry of the whole network attempt, inside the same deadline. No retry for hash, schema or science failures.<br>• One atomic commit checks generation, active view and deadline, and reveals both traces, axes, marks and readout together, or nothing.<br>• Cancellation is defined for close, section leave, hidden page and pagehide.<br>• New controls: delayed body, delayed hash/preparation, late module, close/reopen, stale generation. |
| **R3** Processing and time semantics | §8.1, §8.2, §10 | **Pinned.**<br>• `remove_response(..., output="VEL", pre_filt=[0.004, 0.008, 8.0, 9.5], water_level=None, zero_mean=False, taper=False)` after the manual demean, linear detrend and 5 % Hann taper, exactly as `build_seismic.py` does for SUR. Without `False`/`False` ObsPy would demean and taper a second time.<br>• Accepted padded interval, boundary trimming and native-grid offset are defined.<br>• No interpolation; each station is plotted on its own first-sample time (SUR **01:15:00.019536 UTC**).<br>• The readout reports a **one-second bin interval**, not an instantaneous value or an onset.<br>• STA/LTA parameters are named, with a predeclared association rule; "inconclusive" is not a clock failure. |
| **R4** Metric precision and headroom | §0, §2, §3, §8.1 | **Corrected.**<br>• The SUR daily metrics are **compatible with the retained extremes at the metric's rounding** (5.34967e6 against 5,349,667; −5.09536e6 against −5,095,362; differences 3 and 2 counts). This is not an exact match or a validation of the service, and it does not prove the same sample lies inside the hour.<br>• Ratios to an assumed 24-bit word are **planning indicators only**.<br>• KMBO's higher counts per m/s no longer implies less headroom.<br>• "No evidence of clipping" is now a post-acquisition outcome. |
| **R5** Acquisition procedure | §4, §5, D7 | **Specified.**<br>• The route is the standing one: a new tab in **Chad's Chrome via the extension**, a fetch in EarthScope's origin, and a save that **Chad keeps with Keep/Allow**, so he is needed at the Mac. The browser pane cannot save files.<br>• One request at a time, each with a streaming body-ceiling check before any save, and a durable per-request receipt and checkpoint.<br>• After a tool timeout the receipt is checked before any retry. Request #3 is the only repeat.<br>• On 429, respect Retry-After and stop; no change of identity or route. The account fallback is reserved for a recorded authentication-required refusal. |
| GPT's science notes | §2.2, §8.2 | • Similar azimuth does not isolate distance: path, instrument, site geology and response still differ, and the page and records say so.<br>• Automatic onset association stays in the records and is neither clock validation nor two-station location. |

## 0. Bottom line

- **Proposed station: II.MBAR.00.BHZ**, Mbarara, Uganda. It has a Streckeisen STS-6 in a borehole at 100 m and samples at 40 Hz.
  - Its path from the epicentre runs in nearly the same direction as SUR's (azimuth **190.2°**; SUR **194.5°**), at about half the distance: **4,238 km (38.11°)** against SUR's 7,887 km (70.93°). GPT's independent WGS84 figures agree (4,237.791 km / 190.2155°; 7,887.441 km / 194.4824°).
  - It is on the same network (II), with the same operator history, citation and licence as SUR.
  - Similar azimuth does not isolate distance as the only cause of differences between the two recordings (§2.2).
- **Same UTC hour as §6:** 01:15–02:15 UTC on 6 Feb 2023 displayed, from a padded 01:05–02:25 acquisition. Each trace is drawn on its own actual sample times on one UTC axis.
- **Predicted differences (iasp91, ObsPy TauP; predictions, not picks):**
  - P reaches MBAR at **01:24:53.28**, **3 min 58.6 s** before SUR (01:28:51.83).
  - S reaches MBAR at **01:30:47.06**, **7 min 21.1 s** before SUR.
  - The 3.0 km/s surface-wave group time is **01:41:06**, **20 min 17 s** before SUR.
  - The same computation reproduces every §6 SUR prediction (§6).
- **Quality (daily metrics, metadata only, planning evidence):** the day of 6 Feb 2023 on MBAR 00.BHZ shows:
  - 100 % availability, 0 gaps, 0 overlaps, 0 spikes, 0 glitches and 0 suspect time tags;
  - a reported timing quality of 99.95;
  - day extremes of +2.51392 × 10⁶ and −2.55736 × 10⁶ counts.
  - For SUR, the same source's day extremes are **compatible, at the metric's six-significant-figure rounding**, with the max and min measured in the retained §6 hour (§3). Neither station's metric is a clipping or headroom check.
- **Access (read 12 Dec; unchanged in rev 2):** EarthScope's update of **2 Dec 2026** keeps anonymous downloads of **up to 1 GB a day** after 15 Dec, tracked by IP. fdsnws-dataselect is named as a service that allows anonymous access, and station metadata needs no account.
  - The planned acquisition, at most 2.3 MB, fits anonymously. **The existing decision stands unchanged**: wait, and use Chad's free account if the chosen route requires one. The account is the fallback only for a recorded authentication-required refusal (§4).
- **Download list (for the separate acquisition go):** three requests through Chad's Chrome, one at a time, each saved only after Chad clicks Keep (§5). Expected about 0.6–1.0 MB in total, hard ceiling **2,297,152 B** on received bodies. No USGS file is needed again; the retained event and sequence files are reused, and their hashes were re-verified on 12 Dec.
- **Proposed design:** a second lazy view inside §6, "Compare with a second station", with its own button.
  - It shows two velocity envelopes on one UTC axis.
  - Each station's predicted P, S and M6.7-aftershock P are drawn **as predictions**, alongside the observed recordings.
  - Its own **four pinned requests (≤ 78,800 B)** run under **one absolute 20 s deadline**.
  - §6's module, first-open requests and asset bytes are unchanged; only `signals.html` gains the button and loader.
  - MBAR spectrogram, spectra and audio are **not proposed** (later option).
- **Proposed caps:** new module ≤ 14,000 B; every comparison open ≤ 78,800 B in exactly 4 requests; `signals.html` growth ≤ 2,500 B; §6's existing caps unchanged (§9).
- **Decisions D1–D9** are Chad's after GPT's focused recheck (§11).

## 1. What was done, by evidence level

| Level | Items (12 Dec 2026) |
|---|---|
| Documentation read directly in the browser pane, full text (rev 1) | EarthScope notices: **"Update to user authentication requirement and download quotas", 2 Dec 2026**; "User authentication …", 1 Oct 2026. EarthScope pages: user rate and quota limits; user accounts. FDSN network page II. EarthScope/GAGE data licence letter (12 Jun 2025, page modified 28 May 2026). All read between 15:07 and 15:16 SAST. GPT read the same primary pages independently, plus ObsPy's `remove_response` documentation and EarthScope's dataselect documentation. |
| Metadata responses read (no data; rev 1) | fdsnws-station 1.1.61: (a) `level=channel` **text** for net II, IU, GT, `cha=BHZ`, `loc=00`, active 6 Feb 2023 00:00–04:00 UTC (125 channels; filed as `stations-bhz00-20230206.txt`); (b) `level=channel` XML for II.MBAR (station/channel fields read; not kept; server `Created` 2026-12-12T13:14:42). **No `level=response` request was made.** MUSTANG measurements for II.MBAR and II.SUR 00.BHZ on 2023-02-06 (filed byte-identical, 3,212 B, sha256 `44e73f9b…8601`, 15:16:50 SAST); also read, not filed: II.MBAR.10.BHZ and IU.LSZ.00.BHZ. AWS S3 listing of `miniseed/II/2023/037/` (sizes only). |
| Retained inputs reused | `usgs-sequence-M5-20230206T0100-0330.geojson` (6,366 B, `9691c567…391d`) and `usgs-us6000jllz.geojson` (90,716 B, `13361ad7…5baa`), re-hashed on the Mac on 12 Dec: both equal to §6's records. |
| Code read (rev 2) | Main's `phase1/signals/build_seismic.py`: `strict_trace`, `strict_inventory`, the padded correction and crop, and the `remove_response` flags. `phase1/signals/seismic_step1_check.py` §7: the STA/LTA association. `signals-seismic.js`: `PINS`, `DEADLINE_MS`, and the exported `__sgSeismicState` and `__sgSeismic`. GPT's `reference/parent-interface.txt` and `SUR-processing.txt` agree. |
| Computed (rev 1; unchanged) | iasp91 travel times and great-circle distances (ObsPy 1.5.2 TauP; Python 3.13.18, NumPy 2.5.3, SciPy 1.18.1, pandas 3.0.5), in the Claude Science compute tool on the cloud machine. The Mac VM could not install ObsPy (no ready-built package for its aarch64/Python 3.10). GPT checked the geometry and arithmetic independently, but did not execute TauP. |
| Not done | No waveform, no response file, no data product, no account sign-in, no email or enquiry, no build. |

Evidence: `reviews/evidence/2026-12-12-signals-c5-assessment/` (§13).

## 2. Choice of station, channel and window

### 2.1 Candidates (from the 125 open II/IU/GT 00.BHZ channels)

| Station | Distance | Azimuth from event | Sensor, rate, sensitivity (counts per m/s at 0.05 Hz) | Predicted P / S (UTC) | Reading |
|---|---|---|---|---|---|
| **II.MBAR** (Uganda) | **4,238 km, 38.11°** | **190.2°** | STS-6 (borehole, 100 m), 40 Hz, 1.9876 × 10⁹ | **01:24:53.28 / 01:30:47.06** | **Recommended** |
| IU.KMBO (Kenya) | 4,246 km, 38.19° | 179.6° | STS-1, 20 Hz, 4.03328 × 10⁹ | 01:24:53.92 / 01:30:48.21 | Same distance, but network IU (USGS ASL), so separate reuse terms. Its higher counts per m/s does not by itself establish less usable headroom: its digitiser full scale and the input were not checked. Channel epoch closed 16 Jul 2023 (it covered the event). |
| IU.LSZ (Zambia) | 5,885 km, 52.92° | 190.7° | STS-1, 20 Hz, 5.27145 × 10⁹ | 01:26:50.53 / 01:34:20.48 | Same path, but a smaller contrast (P 2 min earlier). Its day metrics show 62 spikes and counts beyond 2²³ (a different datalogger word), so not checked further. |
| IU.FURI (Ethiopia) | 3,142 km, 28.26° | 176.5° | STS-1, 20 Hz | 01:23:27.63 / 01:28:14.66 | Under about 30°, where upper-mantle triplications complicate P (general seismology; not checked further here). |
| GT.LBTB, GT.BOSA (South Africa) | 6,992 and 7,391 km | 191.7°, 191.3° | KS-54000, 40 Hz | P 01:28:00.5 / 01:28:23.9 | Too close to SUR: P under 1 min apart. |

The full table, with all 125 channels, is in the evidence file `c5-candidate-distances-iasp91.csv`.

### 2.2 Why MBAR

1. **The experience:** about half SUR's distance, along a similar direction from the epicentre (4.3° apart in azimuth). **This does not isolate distance:** the two paths, instruments, site geology and responses still differ, and the page says the recordings differ for more than distance alone.
2. **Rights and provenance are identical to SUR's:** network II, DOI 10.7914/SN/II, the same CC BY 4.0 default (§7).
3. **Clean day metadata:** no gaps, overlaps, spikes or glitches; reported timing quality 99.95.
4. **38° avoids the near-distance P triplications** while keeping P, S and the surface-wave train well separated within the hour.
5. **Planning indicator only, not a headroom finding:** MBAR's daily metric extremes are 0.305 of an assumed 24-bit word (SUR's 0.638). The datalogger's full scale is not documented at channel level, and the daily extremes may come from outside the window. Clipping is assessed only on the acquired window (§8.1).

### 2.3 Channel and location

- **00.BHZ:**
  - Streckeisen STS-6, depth 100 m, azimuth 0°, dip −90°, 40 samples/s.
  - Sensitivity 1.9876 × 10⁹ counts/(m/s) at 0.05 Hz.
  - Channel epoch from 2019-09-22, open; no `restrictedStatus`.
- **10.BHZ** (Nanometrics Trillium 120 posthole, 7 m, 40 Hz, 2.04283 × 10⁹) also has a clean day (100 %, 0 gaps) but **9 spikes**. Not proposed; named here only as the station's second sensor.
- The datalogger is not described at `level=channel`, so its full scale is unknown (as at SUR).

### 2.4 Window

- **Displayed hour:** 01:15–02:15 UTC, the same as §6. The exact first displayed sample is defined in §8.1.
- **Acquisition:** padded **01:05:00–02:25:00 UTC** request (80 min), the §6 practice. The 5 % Hann taper is 240 s each end, entirely outside the displayed hour. The trace is corrected first, then cropped by sample time.
- **What the hour holds at MBAR (predictions, iasp91):**
  - 6.5 min of pre-arrival record (01:18:00–01:24:30, after the origin at 01:17:34.342 but before predicted P; outside the taper);
  - **mainshock P 01:24:53.28**, PP 01:26:20.5, PcP 01:27:08.0, **S 01:30:47.06**, SS 01:33:31.4;
  - surface-wave group times 01:33:37 (4.4 km/s), 01:35:40 (3.9 km/s) and **01:41:06 (3.0 km/s)**.
- **The sequence mixes in earlier than at SUR.** In the retained USGS M ≥ 5 list, predicted P at MBAR falls at:
  - 01:34:09.8 (M5.7 `us6000jlnn`);
  - **01:35:34.3 (M6.7 `us6000jlm1`)**;
  - 01:43:44.0 (M5.6 `us6000jlm9`);
  - 02:05:40.0 (M5.1 `us6000jlmf`);
  - 02:11:00.8 (M5.3 `us6000jlmh`);
  - 02:13:49.5 (M5.0 `us6000jmn0`).
- **Reading:** from about 01:34 the MBAR record mixes mainshock surface waves with sequence arrivals, about 4 min after the mainshock S. At SUR the mixing begins about 01:38, near S. The page says this, as §6 does.

## 3. Availability and quality (metadata; planning evidence, re-measured on the acquired bytes)

| Item (6 Feb 2023, 00.BHZ) | II.MBAR | II.SUR |
|---|---|---|
| Percent availability | 100.000 | 100.000 |
| Gaps / max gap / overlaps | 0 / 0.000 s / 0 | 0 / 0.000 s / 0 |
| Spikes / glitches / suspect time tags | 0 / 0 / 0 | 0 / 0 / 0 |
| Timing quality (reported, daily) | 99.9504 | 99.4564 |
| Clock-locked count | 807 | 699 |
| Sample max / min (counts, as served: 6 significant figures) | 2.51392e6 / −2.55736e6 | 5.34967e6 / −5.09536e6 |
| Sample RMS (counts) | 77,095.22 | 167,673.5 |
| Metric load date | 2023-05-14 | 2023-03-07 |

- **SUR's metrics against our own bytes (corrected in rev 2):**
  - The metric strings parse as 5,349,670 and −5,095,360. The retained §6 hour's measured extremes are 5,349,667 and −5,095,362, differences of 3 and 2 counts.
  - The values are **compatible within the metric's rounding**. This is not an exact integer match, not a validation of the service, and not proof that the day's extreme samples lie inside the hour.
- **For MBAR it is not known** where in the day its extremes fall; the day also holds later sequence events.
  - Peak, clipping and gaps are measured on the acquired window only, as at §6 (§8.1). Until then, MBAR's daily figures are planning indicators.
- **The timing-quality and clock-locked metrics are metadata, not accuracy.** As at §6, absolute UTC accuracy is not independently established (§8.2).
- **Sizes for planning** (S3 listing, not downloaded): the whole station-day objects are 30,743,552 B for MBAR and 22,590,464 B for SUR. SUR's is unchanged since §6's listing of 2 Dec.

## 4. Access (read 12 Dec; existing decision preserved)

- **What EarthScope says now:**
  - **Notice of 2 Dec 2026:** authentication will be required for downloads from 15 Dec, but "users without an account will still be able to download up to 1 gigabyte of data per day", tracked by IP address. Station metadata such as fdsnws-station needs no authentication. Token support comes through the EarthScope CLI and Python SDK, and is promised in the next ObsPy release.
  - **Quota page (undated, read 12 Dec):** fdsnws-dataselect is named as a service that allows anonymous access, with a 1 GiB daily quota and 3,000 requests a minute. Over quota, dataselect returns 429 with Retry-After, and metadata is not blocked. With an account the quota is 1 TiB a day, tracked by account. The sponsored AWS open-data bucket is still described as needing no account.
- **Reading:**
  - The 1 Oct notice's plan ("no anonymous data access after 15 Dec") was changed by the 2 Dec notice.
  - The proposed acquisition, ≤ 2.3 MB in three requests, is about 0.2 % of the anonymous daily quota.
  - **The quota is shared by everyone behind Chad's IP.** Other use on the same network or VPN exit could exhaust it; the §5 429 rule then applies.
- **Existing decision, unchanged** (`docs/concepts/SIGNALS-EARTHSCOPE-15DEC-DECISION.md` rev 2): wait, and use Chad's free account if the chosen route requires one.
  - **Route proposed:** anonymous fdsnws-dataselect and fdsnws-station, through Chad's Chrome (§5).
  - **Account fallback** is used only after a **recorded authentication-required refusal**: a 401 or 403, or a documented "authentication required" body. Chad signs in himself. The token mechanics (CLI or SDK) are read and agreed first. The token is never typed, printed, pasted or committed; it lives only in the signed-in tool on his Mac.
  - **A 429 is not a reason to switch to the account**, nor any other identity or route (§5).
  - The AWS day-file route (30.7 MB, all channels) is **not** proposed: about 30 times larger. Chad's choice only.
- **Record corrections (no decision reopened):** §6's RC record §8 says dataselect "needs an account from 15 Dec 2026", and plan C5 said acquisition "may need" one. Both predate the 2 Dec notice. They are corrected by a dated note in plan rev 1.71 and checklist rev 168; the 2 Dec record stays as written.

## 5. Exact proposed download list and procedure (for Chad's separate acquisition go; nothing fetched)

| # | Request (EarthScope; anonymous; issued in this order, one at a time) | Purpose | Expected bytes | Body ceiling |
|---|---|---|---|---|
| 1 | `https://service.earthscope.org/fdsnws/dataselect/1/query?net=II&sta=MBAR&loc=00&cha=BHZ&starttime=2023-02-06T01:05:00&endtime=2023-02-06T02:25:00&nodata=404` | the padded 80-min waveform (about 192,000 samples at 40 Hz) | **290,816–483,328 B**; central estimate 401,408 B | 1,048,576 B |
| 2 | `https://service.earthscope.org/fdsnws/station/1/query?net=II&sta=MBAR&loc=00&cha=BHZ&starttime=2023-02-06T01:05:00&endtime=2023-02-06T02:25:00&level=response&format=xml&nodata=404` | full instrument response for the epoch covering the window | about 12,000–40,000 B (SUR's was 12,238 B; the STS-6 chain may carry more stages) | 200,000 B |
| 3 | **intentional repeat** of #1, issued only after #1's and #2's receipts are complete | byte-identity check of the waveform (as §6) | as #1 | 1,048,576 B |
| | **Total** | | **about 0.59–1.01 MB** | **2,297,152 B** |

**Estimates and ceilings:**
- The waveform estimate scales Steim-2 cost per sample from §6's padded SUR file (200,704 B for 96,000 samples, 2.0907 B/sample) to 192,000 samples, rounded up to whole 4,096-B records. The low and high ends assume 1.5 and 2.5 B/sample. **Estimates are not exact file sizes.**
- Ceilings apply to the **received response body** as the browser delivers it, after any HTTP content decoding. They do not bound wire bytes, headers or transport overhead, and do not imply identical wire transfers.

**Procedure (standing route; Chad needed at the Mac):**
1. **Announce** the three requests to Chad first (file, purpose, expected size, ceiling) and wait for his acquisition go and his presence at the Mac.
2. **Route.** Open a new tab in **Chad's Chrome through the extension**, on `https://service.earthscope.org/fdsnws/dataselect/1/` (a documentation page, not a query).
   - Each request is a `fetch()` from that origin with `cache: "no-store"`, run by a page script.
   - The browser pane is not used for acquisition, because it cannot save files (C4 record).
3. **Write ahead, then fetch (rev 2.1, GPT's R5 recheck).** For each request, in order:
   - **(a) Durable checkpoint first.** Before the fetch, Claude appends an entry to `_source-data/signals-seismic-c5/CHECKPOINTS.md` on the Mac and confirms it is on disk. The entry gives the request number, the exact URL, the ceiling, the clock reading and the state **"prepared; outcome not yet known"**.
   - **(b) `started` immediately before sending.** The page script sets `window.__c5receipts[n].state = "started"` and records the page-clock time, then invokes `fetch()` (`cache: "no-store"`).
   - **(c) Body.** The script records the HTTP status, `Content-Type`, `Content-Length` if sent, `Date`, `Retry-After` if sent, and the service version (`/version`, read once beforehand). It **reads the body as a stream and counts bytes**. If the count passes the ceiling, it cancels the reader, discards everything and records `over-ceiling`. Otherwise it computes sha256 in the page and holds the bytes in the tab. The receipt becomes `complete`, `refused`, `over-ceiling` or `error`.
   - **(d) Durable checkpoint after.** Claude reads the receipt and appends the outcome to `CHECKPOINTS.md` (state, status, bytes, sha256, clock reading), and confirms it on disk. **Only then is the next request prepared.**
4. **Saving: one batch, with Chad at the Mac (Chad's request, 12 Dec).**
   - After #1, #2 and #3 are all `complete` and checkpointed, and #3's sha256 equals #1's, the page offers the three files together as named downloads: `c5-1-II.MBAR.00.BHZ.2023-02-06T010500-022500.mseed`, `c5-2-II.MBAR.00.BHZ.2023-02-06.response.xml` and `c5-3-II.MBAR.00.BHZ.2023-02-06T010500-022500-repeat.mseed`.
   - Chad then gives Chrome's **"Allow multiple downloads"** (and Keep, if asked) once for the batch.
   - **The fetches stay one at a time; only the saves are batched.**
   - **If the batch is not wanted, or the multiple-downloads prompt is refused:** each file is offered on its own and kept by Chad.
   - **If the tab is lost before saving:** the recorded hashes show the fetches completed but the bytes were not kept. That is a **known outcome**. It is reported to Chad; any re-fetch needs his explicit go and is recorded as a separate, new request. Nothing is fetched again automatically.
5. **Tool timeouts and lost state: missing means unknown.** After a tool timeout, or if the receipt or tab is lost, Claude inspects all four:
   - the original tab and its receipt;
   - Chrome's download state;
   - the Mac files (Downloads and `_source-data/signals-seismic-c5/`);
   - the durable checkpoint.
   - **A missing or lost receipt means the outcome is unknown, not "never sent".** Claude does **not** reissue the request automatically.
   - If completion cannot be established from those four, Claude stops and reports the uncertainty to Chad. Any replacement request needs his explicit go, gets its own checkpoint entry, and is recorded as a separate request. **Request #3 remains the only planned repeat.**
6. **Retention.**
   - Each kept file in Downloads is hashed on the Mac and must equal the checkpointed page hash.
   - It is then copied to the private `~/Documents/Mother Earth/_source-data/signals-seismic-c5/`, outside Git, with `SHA256SUMS` and `fetch-log.json`, and byte-compared. The copy in Downloads is then deleted (delete grant in force for this session; re-checked in a later session).
   - #3 is kept as evidence of the repeat, not as a second source.
7. **Refusals and quotas:**
   - **429** (quota or rate): record the body's limited user or IP, the request ID and `Retry-After`; stop; do not retry before Retry-After has elapsed; tell Chad.
     - **Never switch identity, route, network or VPN to get past a quota.**
   - **401 or 403, or a documented authentication-required response:** record it and stop. The account fallback (§4) then needs Chad's word before it is used.
   - **204 or 404 (no data) or any other 4xx/5xx:** record it, stop and report. No guessing at alternative windows.
8. **Then (still no build):** the acquisition checks of §8.1 (strict trace, response, crop, clipping, timing) run on staged copies and are reported to Chad and GPT before any preview go.

**Not requested:** USGS event files (the retained ones are reused, hashes verified 12 Dec); other channels, other stations, the AWS day-file, MUSTANG data products.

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
  - Group times are distance divided by speed, as in §6, truncated to the second.
- **Reproduction of §6:** SUR's predictions match §6's records, including P 01:28:51.83, S 01:38:08.2, the M6.7 P 01:39:32.9 and the 3.0 km/s time 02:01:23. §6 rounded 4.4 km/s to 01:47:27; this table truncates (01:47:26).
- **Limits:**
  - These are 1-D model predictions from a catalogue origin.
  - Origin uncertainty, finite rupture, 3-D structure, station elevation and ellipticity are not modelled.
  - Surface-wave group times use single speeds, not a dispersion model.

## 7. Rights, attribution and response provenance

- **Network II** (FDSN page read 12 Dec):
  - Operated by EarthScope Consortium. NSF-funded GSN II operations passed from UCSD/Project IDA to EarthScope in September 2024. The 2023 data were recorded under IDA, as at SUR.
  - Citation "EarthScope Consortium. (1986). Global Seismograph Network - II [Data set]. International Federation of Digital Seismograph Networks", https://doi.org/10.7914/SN/II. The StationXML carries the DOI, and no `restrictedStatus` is set at network or channel level.
- **Licence:** CC BY 4.0 by EarthScope's 12 Jun 2025 policy for data from EarthScope-operated facilities, conditional on no more restrictive earlier licence; none was found for II.
  - Obligations: credit, a data or metadata link, the licence link, and a statement of changes. The changes here are response removal, band-limiting, 1-s min/max envelopes, and display on a shared time axis.
  - No provider enquiry is needed (as §6; GPT agrees).
- **Acknowledgement:** the NSF NGF sentence already used in §6's Sources is reused unchanged.
- **Response provenance plan** (on acquisition; nothing fetched yet):
  - Record the service version and the `Created` field; keep the StationXML privately with its hash.
  - Assert, by the same `strict_inventory` rules as SUR (exactly one channel, rate 40, azimuth 0, dip −90, m/s → counts), that the channel epoch (2019-09-22, open) covers the accepted padded interval.
  - List the stages with units and gains. Check the stage-gain product against the stated sensitivity (1.9876 × 10⁹ at 0.05 Hz), and evaluate the full response at 0.05 Hz with ObsPy's evalresp.
  - Report the velocity −3 dB band and any FIR delay and correction **as metadata, unverified**.

## 8. Processing and comparison design

**8.1 Processing (pinned; same steps and flags as SUR's builder, at MBAR's native 40 Hz):**
- **Environment pinned** as §6: ObsPy 1.5.2, NumPy 2.5.3, SciPy 1.18.1, Python 3.13.18. Builder `phase1/signals/build_seismic.py` gains an MBAR path, and its version and these values are recorded in SOURCE.
- **Accepted padded interval (R3).** Let ε be MBAR's native sample-grid offset, measured from the trace's first sample at or after 01:05:00.000 UTC: 0 ≤ ε < 0.025 s.
  - The builder keeps **exactly the samples with times in [01:05:00 + ε, 01:05:00 + ε + 192,000 × 0.025 s)**, that is 192,000 samples ending at the last sample before 02:25:00 + ε.
  - **Permissible boundary trimming:** samples the service returns before 01:05:00 or at or after 02:25:00 + ε, which can come from whole records, are dropped by sample time.
  - **Missing data is rejected, never repaired.** The build refuses, with the reason, if any of these hold:
    - fewer than 192,000 contiguous samples inside the interval;
    - any gap or overlap (`get_gaps() == []`);
    - masked or non-finite values;
    - any channel ID other than `II.MBAR.00.BHZ`, or `st[0]` used without selection;
    - a sampling rate other than 40.0;
    - consecutive-sample spacing deviating from 0.025 s by more than 1 µs anywhere in the merged trace (`merge(method=0)` only, as SUR).
  - No interpolation, resampling or zero-filling anywhere.
- **Correction (pinned flags, R3):**
  - `tr.detrend("demean")`, `tr.detrend("linear")`, `tr.taper(0.05, type="hann")` (240 s each end, asserted outside the displayed hour),
  - then `tr.remove_response(inventory=inv, output="VEL", pre_filt=[0.004, 0.008, 8.0, 9.5], water_level=None, zero_mean=False, taper=False)`.
  - The last two flags are explicit, because ObsPy's defaults (True, True) would demean and taper a second time; SUR's builder sets them the same way.
  - Pre-filter zones as §6: rejected below 0.004 Hz and from 9.5 to 20 Hz (MBAR's Nyquist); transitions 0.004–0.008 and 8–9.5 Hz; **unity 0.008–8 Hz**, the same displayed band as SUR.
- **Crop (by sample time, no interpolation):**
  - **First displayed MBAR sample** = the first native sample at or after 01:15:00.000 UTC, that is 01:15:00 + ε (index i0 = 24,000 when 0 ≤ ε < 0.025).
  - Then exactly **144,000 native samples**, to 02:14:59.975 + ε.
  - **SUR keeps its retained first displayed sample, 01:15:00.019536 UTC** (72,000 samples), unchanged byte for byte.
  - Each station is drawn on its own actual sample times; neither is shifted to the integer second or to the other.
- **Envelope:** for each station, bin k (k = 0 … 3,599) holds native samples n with **⌊n / FS⌋ = k**. That is 40 samples at MBAR and 20 at SUR, covering the interval **[t₀ + k s, t₀ + (k + 1) s)**, where t₀ is that station's first displayed sample time.
  - Stored as min/max float32 LE, 3,600 × 2 = 28,800 B. t₀, FS and the samples per bin are recorded in the comparison JSON, and the page discloses 40 against 20.
- **Measured on the acquired window and reported before any preview go:**
  - peaks of the processed recording, with time and a sensitivity-only cross-check;
  - clipping against the assumed 24-bit word, plus the longest identical run;
  - record flags and timing-quality fields as metadata;
  - the response checks of §7.
  - **"No evidence of clipping" is stated only if these checks support it.**

**8.2 What is observed and what is predicted:**
- **Observed:** the two processed velocity recordings, drawn as 1-s min/max envelopes on one UTC axis. The viewer sees each onset in the recording itself.
- **Predicted:** P, S and the M6.7 aftershock P for each station, drawn as dashed marks labelled **"predicted (iasp91)"**, never "arrival" alone.
  - The predicted delay table (§6 above) is shown in text: P 3 min 58.6 s, S 7 min 21.1 s, the 3.0 km/s surface-wave group time 20 min 17 s.
  - The surface-wave speeds are labelled as nominal speeds, not picks.
- **Records only, not drawn (D6): association check (R3, predeclared).** On each station's processed one-hour velocity from the padded processing, using §6's parameters from `seismic_step1_check.py` §7:
  - Butterworth band-pass 0.5–4 Hz, 4 corners, zero-phase;
  - `recursive_sta_lta` with STA 2 s and LTA 60 s (in samples: 40 and 1,200 at SUR, 80 and 2,400 at MBAR);
  - `trigger_onset` on 4.0, off 1.5;
  - triggers searched only from 300 s after the first displayed sample.
- **Predeclared rule:** take the trigger nearest that station's predicted mainshock P.
  - If its onset lies within **±10 s** of the predicted P (my pick, covering §6's +1.09 s with margin), the record says **"consistent with the event (association only)"**.
  - Otherwise, or if there is no trigger, it says **"inconclusive"**. That is **not** a clock failure or a data failure, and changes nothing on the page.
  - When both stations are "consistent", the cross-station trigger difference is reported beside the predicted 238.55 s.
  - Neither result measures either station's absolute timing, separates origin, model and path effects, or validates either clock.
  - §6's own +1.09 s result (from the retained-hour processing) is quoted only as history.
- **No implied source location:** distances and azimuths are given from the USGS epicentre. The page does not triangulate, locate, or suggest that two stations locate the earthquake.
- **Why the recordings differ:** distance, but also path, instrument, site geology and response. The page says this in one sentence beside the delay table.
- **Sequence overlap:** a note at MBAR from about 01:34 (M5.7 P 01:34:09.8, M6.7 P 01:35:34.3), and at SUR from about 01:38 (unchanged §6 wording).

**8.3 The view, data contract and lifecycle (R1, R2):**
- **Placement:** inside §6, after the existing panels. A button reads **"Compare with a second station (first use: 4 files, about 0.08 MB)"** (rev 2.2). Nothing loads before the click.
  - §6's module `signals-seismic.js`, its first-open request list (module plus four files) and the six SUR derivative files stay **byte-identical**. `SOURCE.json` gains an `mbar` block; it is not part of §6's first open.
  - `signals.html` changes (button, loader, SRI pin), within the cap of §9.
- **Data contract (R1):** the comparison **does not read §6's in-memory state**; there is no interface for it. Its own module pins and fetches all four of its files:
  1. its module (SRI);
  2. **the SUR envelope** `sur-bhz-20230206T0115-vel-minmax-1s-R1.f32` (28,800 B, sha256 `2ed0c84342cdea12cf83cc71995605bdf1c6b205f8956d2be38304c3aea4d2ad`, the same bytes §6 pins);
  3. the MBAR envelope;
  4. the comparison JSON.
  - **The first open costs four requests and at most 78,800 B; a reopen in the same page fetches and checks the three data files again (rev 2.2, P2).** Any HTTP-cache saving is incidental and not a contract.
  - The comparison works the same before §6 is opened, after it is opened, and after §6 has failed.
- **Contents:**
  - A short station table: name, place, distance in km and degrees, azimuth, sensor, rate, samples per bin.
  - Two stacked envelope plots, SUR above and MBAR below, on one UTC axis from 01:15 to 02:15, with predicted marks.
  - The predicted delay table, the "more than distance" sentence and the overlap notes.
- **Readout (R3):** for the pointer position it names **each station's one-second bin interval** containing it, with edges to 0.001 s UTC (for example "MBAR 01:24:53.0xx–01:24:54.0xx UTC"), and that bin's **minimum and maximum velocity in mm/s** to 3 significant figures.
  - The wording is "lowest and highest value within this second". It never gives an instantaneous value, a 0.1-s time or an onset time.
  - It also names the nearest predicted mark with its "predicted" label.
- **Amplitude scale (D4):** one shared m/s scale by default, so amplitudes compare honestly. A labelled toggle gives "each trace scaled to its own peak (amplitudes not comparable)".
- **Counts are not offered** in the comparison.
- **One bounded attempt (R2):**
  - The click starts generation g, an AbortController and **one absolute deadline: 20 s from the click to the final reveal**. It covers the module script load, all four bodies, their size and hash checks, the JSON schema and science checks (sample counts, bin semantics, marks) and drawing preparation.
  - 15 s on a fast connection is a **performance target**, not a second deadline.
  - **Retry:** if the attempt fails with a network error (no HTTP response, or 5xx), one retry of the **whole** network attempt is made, **within the same deadline**. Hash, size, schema or science failures are never retried.
  - On expiry or failure the view shows an unavailable state with **"Try again"**, which starts a new generation with a new deadline.
- **Atomic commit:** all assets are prepared off-screen. The single commit step reveals both traces, axes, marks, tables and readout together, **only if** generation is still g, the comparison view is still open, and the deadline has not passed. Otherwise it discards everything; nothing partial or mixed is ever shown.
- **Cancellation:** the attempt is aborted and the generation retired on:
  - the comparison's Close;
  - §6 being closed;
  - `visibilitychange` to hidden while loading;
  - `pagehide`.
- **A late module.** An SRI module script cannot be aborted, so on execution it checks the active generation and deadline and **does nothing** for a retired one.
- **Late bodies and hashing:** each one checks generation before its work is used.
- **Reopen:** after a cancel, reopening starts a new generation; nothing from the old one can commit.

**8.4 Files (for a later build go):**
- **New served files:** `signals-seismic-compare.js` (lazy, SRI); `assets/signals/seismic/mbar-bhz-20230206T0115-vel-minmax-1s-R1.f32`; `assets/signals/seismic/mbar-bhz-20230206T0115-compare-R1.json` (station metadata, t₀ and FS per station, marks, peaks, delay table, SUR and MBAR envelope pins).
- **Edits:** `signals.html` (button and loader); `sources.html` `#signals-seismic` (MBAR credit, citation, licence, changes, files); `assets/signals/seismic/SOURCE.json` (an `mbar` block).
  - **Not edited: `signals-seismic.js` and the six SUR derivatives.** SOURCE.json is not part of §6's first open.
- **Tooling:**
  - `phase1/signals/build_seismic.py` gains the MBAR path with the §8.1 checks. SUR outputs must stay byte-identical: `--check` against the six SUR derivative files.
  - Tests and an SRI script.
  - Manifest extended from the C4 175-path one.
  - Hub untouched.
- **Dependencies:** C6 shares the module family and pipeline and is released separately (plan §2).

## 9. Proposed budgets (to be measured in preview and fixed before an RC)

| Item | Proposed cap | Basis |
|---|---|---|
| `signals-seismic-compare.js` | ≤ 14,000 B planning; **≤ 18,000 B (P1; GPT-recommended; accepted by Chad 12 Dec 2026)** | estimate; the overview module is 13,432 B; measured 17,872 B after R1 |
| MBAR envelope | 28,800 B exactly | 3,600 × 2 × 4 B |
| SUR envelope (re-fetched, pinned) | 28,800 B exactly | existing file |
| Comparison JSON | ≤ 6,000 B | estimate |
| **First comparison open** (rev 2.2; a reopen is 3 requests) | **exactly 4 requests, ≤ 78,800 B** (components sum to ≤ 77,600 B), for a normal successful load; traffic from a permitted network retry is recorded separately in fault tests | R1; GPT's R2 recheck note |
| Deadline | **one absolute 20 s from click to final reveal**; 15 s fast-connection target | R2 |
| `signals.html` growth | ≤ 2,500 B | button, loader and SRI pin |
| `sources.html` growth | ≤ 4,000 B | credit and files paragraph |
| `SOURCE.json` growth | ≤ 4,000 B | MBAR block |
| §6 existing caps | unchanged: module ≤ 55,000 B (live 51,834 B, unchanged), first open ≤ 210,000 B in 5 requests | §6 release record; the comparison adds nothing to them |

## 10. Focused acceptance checks (for the later preview; tests chosen from the change, per the testing workflow)

- **Builder:**
  - hashes first;
  - every §8.1 refusal exercised with a fixture: short interval, gap, overlap, wrong ID, wrong rate, spacing jitter, masked samples;
  - ε measured and recorded; i0 and 144,000 asserted; taper outside the hour;
  - `remove_response` flags asserted (a fixture fails if `zero_mean` or `taper` is True);
  - response consistency (stage product, evalresp);
  - bin membership ⌊n/FS⌋ checked against an independent loop;
  - **SUR derivatives byte-identical** (`--check`);
  - predicted-mark times reproduce §6 above to 0.01 s;
  - the association rule applied and recorded as written;
  - deterministic re-run byte-identical.
- **Page:**
  - nothing fetched before the click;
  - **§6's module and first-open requests and bytes unchanged**;
  - exactly the four pinned requests on every open, including when §6 is already open;
  - comparison correct before §6 opens, after it opens, after a forced §6 failure, and on close/reopen;
  - hash and schema enforced;
  - each trace on its own t₀ (a fixture with known ε);
  - readout gives bin intervals, never a single instant;
  - marks labelled "predicted (iasp91)";
  - shared-scale default and labelled per-trace toggle;
  - "more than distance" sentence and overlap notes present.
- **Deliberate breaks** (each must fail):
  - `eager-load`; `first-open-changed`; `parent-module-changed`; `parent-state-read`; `sur-envelope-unpinned`; `request-count-not-four`;
  - `no-hash`; `schema-mismatch`; `budget-over`;
  - `deadline-per-fetch` (a 20 s timer per request instead of one); `retry-on-hash-failure`; `partial-reveal` (one trace committed before the other);
  - `stale-adopt`; `no-abort`;
  - `late-module-commits` (module arriving after deadline or close commits);
  - `delayed-body-after-close` and `delayed-hash-after-reopen` (a stale generation reveals);
  - `predicted-shown-as-pick`; `observed-trigger-drawn` (D6 records-only);
  - `scale-unlabelled`; `counts-mixed-with-velocity`; `station-labels-swapped`;
  - `utc-offset-shifted` (one trace snapped to the integer second or moved 1 s); `readout-instant` (a 0.1-s or instantaneous value);
  - `double-taper` (`taper=True` or `zero_mean=True`); `interpolated-gap`; `zero-filled-gap`;
  - `overlap-note-missing`; `distance-only-claim` wording; `source-location-claim` wording; `timing-accuracy-claim` wording;
  - `sur-bytes-changed` (builder); `missing-crop` (taper inside the hour); `live-wording`.
- **Regression (affected only):**
  - `signals-seismic-ui` and `signals-seismic-targeted` (§6 unchanged);
  - `signals-ui` (catalogue);
  - `signals-nav`; `smoke-fixes`;
  - `signals-overview-ui`: §6's overview row is unchanged; check only.
  - Manifest and pinned verifier extend the C4 175-path set. C1 stays off main and untouched.

## 11. Decisions for Chad (after GPT's focused recheck)

| | Decision | Recommendation |
|---|---|---|
| D1 | Second station | **II.MBAR.00.BHZ** (similar path direction, same network and licence, clean day metadata). Alternatives: IU.KMBO (same distance, IU terms) or IU.LSZ (same path, smaller contrast). |
| D2 | Window | **Same displayed hour**, from a padded **01:05–02:25 UTC** request: corrected, then cropped by native sample time as §8.1, no interpolation, each station on its own t₀. |
| D3 | Scope | **Comparison view only:** two velocity envelopes with predicted marks and the delay table. MBAR spectrogram, spectra and audio are a later option, not in C5. |
| D4 | Amplitude scale | **Shared m/s scale by default**, plus a labelled per-trace toggle. |
| D5 | Marks | **Predicted P, S and M6.7-aftershock P for each station**, labelled "predicted (iasp91)". Delay table in text. Surface waves as nominal-speed times in text, not marks. |
| D6 | Observed onsets | **Records only**, with the predeclared rule of §8.2: "consistent (association only)" or "inconclusive", never clock validation. Alternative: draw a labelled "automatic trigger (this processing)" P mark. |
| D7 | Acquisition | **The three requests of §5, anonymous, through Chad's Chrome, one at a time**, with body ceilings, receipts and checkpoints, his Keep clicks, private retention, the single intentional repeat and the 429 rule. Account fallback only after a recorded authentication-required refusal and his word. **Needs Chad's separate go, with him at the Mac.** |
| D8 | Caps | As §9: **first comparison open exactly 4 requests, ≤ 78,800 B (reopen 3, rev 2.2); one absolute 20 s deadline**; other component caps as planning caps, measured in preview. |
| D9 | Placement | **Inside §6 as a separate lazy view with its own button.** §6's module and first-open assets unchanged; only `signals.html` gains the button and loader. |

## 12. Open items and limits (carried)

- **Not yet measured:** MBAR's exact bytes, ε, gaps, peak and clipping in the window, the response chain and FIR delay. All are measured on acquisition and reported before any preview go. Daily metrics are planning evidence only.
- **Timing:** absolute UTC accuracy is not independently established at either station. The association check can only be "consistent" or "inconclusive".
- **The model** is 1-D (iasp91) with a catalogue origin; the surface-wave group speeds are nominal. GPT did not run TauP independently.
- **Datalogger full scale** is not documented at channel level. All headroom figures are planning indicators against an assumed 24-bit word.
- **Access** can change before acquisition, and the anonymous quota is shared by IP. The 2 Dec terms are re-read on the day; the account fallback is unchanged.
- **The VM:** ObsPy has no ready-built package for the Mac's Claude Science VM, so ObsPy work runs in the cloud copy; the source bytes stay private on the Mac.
- **All other SIGNALS items and decisions are carried unchanged:** C1 protected private preview with its gates, C6, C7, C9–C12, C14–C16, C3b, O1–O9, and the C4 carried items.

## 13. Evidence and reproduction

`reviews/evidence/2026-12-12-signals-c5-assessment/` (unchanged from rev 1):

| File | Bytes | What |
|---|---|---|
| `stations-bhz00-20230206.txt` | 13,716 | fdsnws-station text rows read 12 Dec (columns Network, Station, Location, Latitude, Longitude, SensorDescription, Scale, SampleRate, StartTime, EndTime) |
| `mustang-mbar-sur-bhz-20230206.txt` | 3,212 | MUSTANG measurements as served (sha256 `44e73f9b83ac46b34a900421992daa7e9e2918b9365f910449fa7f2e73648601`, equal to the hash computed in the page) |
| `c5-candidate-distances-iasp91.csv` | 17,426 | all 125 channels: distance, azimuth, predicted P/S, 3.0 km/s time |
| `c5-predicted-arrivals-mbar-sur-iasp91.csv` | 1,382 | MBAR and SUR phases and sequence P in the padded window |
| `c5-predictions-meta.json` | 1,022 | model, inputs (with hashes), SUR − MBAR differences, environment |
| `SHA256SUMS` | 493 | hashes of the above |

GPT's review and evidence: `reviews/2026-12-12-signals-c5-assessment-review-gpt.md` and `reviews/evidence/2026-12-12-signals-c5-assessment-review-gpt/` (unchanged).

**Reproduce:** with ObsPy 1.5.2, compute great-circle distance (`gps2dist_azimuth`) and `TauPyModel('iasp91').get_travel_times(10, Δ, …)` from the origin above. Add the times to 01:17:34.342 UTC, and compare with the CSVs.

## Revisions
- Rev 2.1, 12 Dec 2026: GPT's focused recheck of rev 2 filed unchanged (R1–R4 closed; R5 narrow). §5 steps 3–6 rewritten:
  - a durable Mac checkpoint is written before each fetch;
  - `started` is set immediately before `fetch()`;
  - the outcome is checkpointed before the next request;
  - a missing or lost receipt means an unknown outcome, with no automatic reissue (stop and report; a replacement needs Chad's go);
  - Chad's batched save (fetches one at a time, the three saves offered together after all are complete, with a per-file fallback).

  GPT's notes applied: "pre-arrival" wording; retry traffic recorded separately from the four-request budget. Nothing else changed.
- Rev 2, 12 Dec 2026: GPT's review of rev 1 (REVISE, R1–R5) filed unchanged.
  - R1: independent pinned SUR-envelope fetch; every open 4 requests ≤ 78,800 B; button "about 0.08 MB"; §6 module and first-open assets unchanged.
  - R2: one absolute 20 s deadline through final reveal, one whole-attempt network retry inside it, atomic commit, cancellation and stale controls.
  - R3: `zero_mean=False`/`taper=False` pinned, accepted padded interval and native-grid rules, own t₀ per station, one-second-bin readout, STA/LTA parameters and predeclared association rule.
  - R4: metric "match" corrected to compatibility at rounding; headroom as planning indicator; KMBO wording; clipping conclusion moved after acquisition.
  - R5: Chrome acquisition procedure with streaming body ceilings, receipts, checkpoints, timeout handling, single intentional repeat and the 429 rule.
  - Also added "similar azimuth does not isolate distance". No new source reading, metadata request or computation.
- Rev 1, 12 Dec 2026: first assessment, for GPT's review.
