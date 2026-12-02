# SIGNALS section 6 (Seismic frequencies): assessment and bounded proposal

**Rev 1, 2 Dec 2026** · Claude · docs only, for GPT's review. Nothing is built, merged or deployed; no hub change; no account, token, provider contact or purchase.
Times are UTC clock readings unless marked SAST (SAST = UTC + 2). Science times are UTC.

**Chad's go (2 Dec 2026, his own words):**

> Go: SIGNALS section 6 docs-only assessment, following the master spec and recorded sequence.
> Assess one documented earthquake, one station/channel and a short real recording, with matching station/channel/response metadata. Check current access/authentication, rights and attribution, timing, units, gaps, processing and suitability for waveform, spectrum/spectrogram and optional accelerated audio.
> Small sample acquisition is included in this go. Before each download, state the source, purpose and expected size; retain exact bytes, hashes and provenance. If size is unknown, establish a bounded acquisition method first.
> Return the evidence, bounded implementation proposal, measured costs and decisions for GPT review. No feature build, account creation, provider contact, merge, deployment or hub change.
> Leave the recorded hub problems, parked Animals work and private Sun B untouched.

Brief: master spec rev 1 §6, "Access audit" and "Shared implementation contract" (`docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`); GPT's proposal as relayed at the section 5 close-out (handover `reviews/2026-12-02-signals-handover-after-section5.md` §4).

## 0. Bottom line

- **Feasible, with no account for the build.** EarthScope's FDSN services served the waveform and the response anonymously today. Authentication becomes mandatory for **data** (dataselect) from **15 Dec 2026**; metadata (station) stays anonymous. The retained sample can be the build's input, so a build needs no account. Any re-acquisition after 15 Dec needs a free EarthScope account and a bearer token, which would be Chad's decision (§3).
- **Recommended observation:**
  - **Event:** the M7.8 Pazarcık (Kahramanmaraş sequence) earthquake, Türkiye, **6 Feb 2023 01:17:34.342 UTC**, USGS ComCat `us6000jllz` (Mww 7.8, reviewed).
  - **Station:** **II.SUR.00.BHZ**, Sutherland, Northern Cape: the vertical STS-1 broadband of the Global Seismograph Network, about 250 km from Cape Town. It records 20 samples/s.
  - **Interval:** **01:15:00–02:15:00 UTC** (60 min). That is 2.5 min before origin and 13.9 min before P, through the surface waves.
  - **Distance:** 7,887 km (70.9°).
- **The data are clean:**
  - One continuous trace with no gaps or overlaps: 72,000 samples, 38 Steim-2 records of 4,096 B.
  - Timing quality 100 % in every record, with the clock-locked flag set.
  - No sign of clipping: the peak is 64 % of a 24-bit word, and the longest run of identical samples is 3.
- **The response is consistent:**
  - Four stages: STS-1 to volts, a unity analogue stage, the digitiser (1,583,330 counts/V) and a FIR stage.
  - The stage gains multiply to 0.99993 of the stated sensitivity (5.69251 × 10⁹ counts per m/s at 0.05 Hz), and evalresp agrees to 1.000001.
  - The velocity passband (−3 dB) is 0.0028–8.6 Hz.
- **Counts and physical units are measured separately:**
  - Raw counts peak at ±5.35 million.
  - Response-corrected vertical ground velocity (pre-filter 0.004/0.008/8/9.5 Hz) peaks at **0.94 mm/s at 02:01:12 UTC**. Displacement peaks at **2.7 mm**.
  - Dividing by the sensitivity alone gives a peak within 0.5 % of the corrected one: the surface waves sit in the flat band.
  - USGS magnitude is not station amplitude, and the page would say so.
- **Timing cross-check:** an STA/LTA onset at **01:28:52.92** falls **+1.09 s** after the iasp91 predicted P (01:28:51.83). That is consistent, but it does not test absolute time to better than about 1–2 s.
- **One limitation to show, not hide:** the sequence's **M6.7 aftershock** (`us6000jlm1`, 01:28:15.8 UTC) has a predicted P at SUR of 01:39:32.9. A trigger at **01:39:36.8** (STA/LTA 13.9) matches it, **1.4 min after the mainshock's S**. Smaller aftershocks also fall in the window. After about 01:38 the record is the mainshock plus aftershocks. The page labels predicted arrivals as model predictions and names the overlap.
- **Measured costs (trial derivatives, local, uncompressed):**
  - Spectrogram grid PNG 77,029 B; waveform envelope 28,800 B; three-window spectrum 36,922 B; audio about 20.3 KB per speed (FLAC).
  - A first-load set with the module is estimated at **about 0.2 MB in 6 requests**. The module size is estimated; section 5's estimate missed by 75 %.
- **Audio is the main open choice.**
  - Speed-ups of 400–1,600× bring the 0.06 Hz surface waves to 23–94 Hz and the 1–3 Hz P energy to 0.4–4.8 kHz.
  - With one gain, the P waves sit at about −44 dBFS RMS against −16 dBFS for the surface waves, which is near-inaudible. Chad's listening decides between one honest gain, a separately levelled P excerpt, or both (§10, D7).
- **Decisions D1–D10** are in §13, for Chad after GPT's review.

## 1. What was done, by evidence level

| Level | Items |
|---|---|
| Documentation read | EarthScope authentication notice (dated 1 Oct 2026); EarthScope user limits; user-account docs; irisws retirement notice (dated 22 Jul 2026); EarthScope/GAGE data licence letter (12 Jun 2025, page modified 28 May 2026); FDSN network page II (citation, operator history); AWS open-data registry entry for `earthscope-geophysical-data`. **Summarising fetches are discovery material**; the clauses relied on are quoted or paraphrased in §3–§4, and GPT may wish to read them in full. |
| Responses read (no file kept) | fdsnws-station text listing of II.SUR, GT.BOSA, GT.LBTB, II.KIV and IU.ANTO channels; fdsnws-availability, **retired** (HTTP 404 "This service has been retired"); USGS ComCat event and sequence queries (read before the retained copies); AWS S3 list of `miniseed/II/2023/037/SUR` (one day-file object, 22,590,464 B, not downloaded). |
| Bytes fetched and retained | 4 files, 264,968 B (§2) |
| Data parsed | miniSEED records and samples; StationXML stages; both GeoJSON files (`phase1/signals/seismic_step1_check.py`) |
| Derivatives validated | Trial products only (§11): sizes and hashes measured; the check is deterministic (re-run byte-identical, JSON and all 10 trial files). **No asset is proposed as final.** |

## 2. Retained sample (Mac `_source-data/signals-seismic/`, with `CHECKPOINTS.md`, `SHA256SUMS`, `fetch-log.json`)

Chad was told the source, purpose and expected sizes before acquisition. The hard bound for the waveform was 72,000 samples, about 320 KB at most for Steim-2.

| File | Source | Bytes | sha256 |
|---|---|---|---|
| `II.SUR.00.BHZ.2023-02-06T011500-021500.mseed` | `service.earthscope.org/fdsnws/dataselect/1/query?net=II&sta=SUR&loc=00&cha=BHZ&starttime=2023-02-06T01:15:00&endtime=2023-02-06T02:15:00&nodata=404` (dataselect 1.1.91), 10:29:36 UTC | 155,648 | `07935432701eef7db110e112cc560a1262fab3c84508c07ccf71fe28143cae4b` |
| `II.SUR.00.BHZ.2023-02-06.response.xml` | `…/fdsnws/station/1/query?…&level=response&format=xml` (station 1.1.61), 10:30:47 UTC | 12,238 | `9133d27edd058a091245c6e6543b562ca946ac847dc527033e3631701373127a` |
| `usgs-us6000jllz.geojson` | `earthquake.usgs.gov/fdsnws/event/1/query?eventid=us6000jllz&format=geojson` (event 2.8.4), 10:30:59 UTC | 90,716 | `13361ad7cd54e6df126be8aa82030e7bf823e2175a7502c1aee0e687e2925baa` |
| `usgs-sequence-M5-20230206T0100-0330.geojson` | `…/event/1/query?format=geojson&starttime=2023-02-06T01:00:00&endtime=2023-02-06T03:30:00&minmagnitude=5&latitude=37.2&longitude=37.0&maxradiuskm=400&orderby=time-asc`, 10:31:09 UTC | 6,366 | `9691c567aaead3544e192bb90b38896880ef65aba35e16794185bbd4c239391d` |

**Retrieval details:**
- **Method.** The browser pane ran `fetch()` in each provider's own origin, anonymously, with `cache: no-store`. The sha256 was computed in the page. Files were saved to `~/Downloads` as `sig6-*`, Mac sha256-checked equal, and copied to `_source-data/signals-seismic/`.
- **Repeat retrievals:**
  - The miniSEED was fetched twice; the second copy is byte-identical.
  - The StationXML carries `<Created>` (the request time), so every retrieval has a new sha at equal size. The first, at 10:29:37, was `e583076c…6469a`; the second copy is retained.
  - The sequence GeoJSON carries `metadata.generated` (the request time); confirmed in the retained file as `1796207469000` ms.
- **The pane saved only the first file of each multi-file batch.** The other files were re-fetched one at a time; the checkpoints record the sequence.
- **Mac Downloads** still holds the four `sig6-*` files and one duplicate (`fdsnws-dataselect_2026-12-02t10_30_14z.mseed`, sha equal). They are cleared at close-out.

## 3. Access and authentication (checked 2 Dec 2026)

- **Today:** dataselect, station and ComCat answered anonymously (HTTP 200). No credential was sent or created.
- **From 15 Dec 2026** (EarthScope notice dated 1 Oct 2026, and the user-limits page):
  - Authentication is required for all data and product downloads. Browsing and metadata searching are not affected.
  - On the user-limits page, `fdsnws-station` stays anonymous and `fdsnws-dataselect` requires an account.
  - "There will be no restrictions on who may become an authenticated user." The account is free.
  - The registration form asks for an institution; the account docs say non-affiliated users may type "none".
- **Quotas:**
  - Anonymous: 10 GiB/hour and 50 GiB/day. Authenticated: 200 GiB/hour and 1 TiB/day.
  - 3,000 requests/min for both, with `429` and `Retry-After: 60` when exceeded.
  - Authenticated requests send an **EarthScope bearer token**. The token's lifetime, refresh and tooling were not documented on the pages read (the API docs at `api.earthscope.org/beta/docs` were not read).
- **Consequences:**
  - **The build can use only the retained bytes**, so no visitor and no build step contacts EarthScope.
  - **No repeated polling and no collector** (spec).
  - A later re-acquisition (a padded window, D2; a second station; another event) **before 15 Dec** is anonymous, if Chad says go. **After 15 Dec** it needs Chad's account and a token handled outside the repo (KEYS.md rules); creating the account is his.
- **Retired services:**
  - `irisws-timeseries`, `-tracedsp`, `-rotation`, **`-audio`**, `-plotter`, `-ms2sac` and `-ms2ascii` were deactivated on **26 Aug 2026**. EarthScope recommends ObsPy for the same processing; this assessment uses ObsPy 1.5.2.
  - `fdsnws-availability` is retired too (found today), so gaps are measured from the miniSEED itself.
- **Alternative anonymous route (not used):** AWS Open Data `s3://earthscope-geophysical-data/miniseed/II/2023/037/SUR.II.2023.037`. It is a whole day-file for all SUR channels (22.6 MB), listed anonymously today. **Whether this bucket stays anonymous after 15 Dec is not established.** It is not proposed.

## 4. Rights and attribution

- **Waveform and metadata, network II:**
  - FDSN gives the citation "EarthScope Consortium. (1986). Global Seismograph Network - II [Data set]. International Federation of Digital Seismograph Networks. https://doi.org/10.7914/SN/II".
  - The FDSN page also says operations of the NSF-funded GSN (code II) passed from UCSD/Project IDA to EarthScope in **September 2024**.
  - The StationXML carries the DOI and sets no `restrictedStatus`.
- **Licence:**
  - EarthScope's letter of 12 Jun 2025 licenses all data from EarthScope-operated NSF facilities (GAGE and SAGE) under **CC BY 4.0**.
  - For provider data, a more restrictive earlier licence still applies; a permissive or absent licence becomes CC BY 4.0.
  - **No network-specific licence for II was found** (FDSN page, StationXML). Under either reading, CC BY 4.0 applies.
  - Not confirmed by correspondence, and none is proposed.
  - The letter was read on the GAGE/UNAVCO site, and it names SAGE as covered.
- **CC BY 4.0 obligations:** credit the source, link to the licence, link to the data where available, and **state the changes**: response removal, filtering, the spectrogram, speed-up and normalisation.
- **Credit line:** the AWS registry entry asks users to cite both the network owner (by network code) and the NSF SAGE facility operated by EarthScope.
- **Event data:** USGS ComCat is US Government work, credited "U.S. Geological Survey, ComCat". Hosting a derived JSON of four fields raises no issue.
- **Hosting:** a static derivative on GitHub Pages is within CC BY 4.0. Redistributing the raw miniSEED is also allowed, but it is not proposed (§11).
- **Not a dependency:** private-use intent. The page is publicly reachable; the licence, not intent, is what clears hosting.

## 5. Choice of event, station and window

- **Why this event:**
  - It is a reviewed, widely documented M7.8 with a USGS event page.
  - It is the event already named in Mother Earth's "The Ground Moved" feature brief, which is not built. Section 6 neither depends on that feature nor duplicates it.
- **Why SUR:**
  - It is the GSN very-broadband station closest to Chad's Cape Town base, and the STS-1 resolves the long-period surface waves.
  - At 70.9° it is teleseismic, so P, S and surface waves separate clearly in time.
  - The 00 location (STS-1 with E300, 20 sps, epoch from 2020-08-12) is the primary sensor. The co-located 10 location (STS-2, 40 sps) is a possible cross-check, not acquired.
- **Other stations seen (metadata only):**
  - GT.BOSA and GT.LBTB (KS54000, 40 sps, network GT).
  - IU.ANTO in Ankara, Türkiye. Very close to the event, so it is more likely to clip and is a different story.
  - None were acquired.
- **The window:** 60 min, 01:15:00–02:15:00. Pre-event noise is 01:15–01:28:51 (13.9 min).
  - iasp91 predictions:
    - P 01:28:51.8; PcP 01:29:12.0; PP 01:31:28.8; PKiKP 01:35:00.4.
    - S 01:38:08.2; SKS 01:38:54.1; SS 01:42:41.9.
    - Surface-wave group arrivals at 4.4, 3.9 and 3.0 km/s: 01:47:27, 01:51:17 and 02:01:23.
  - The observed surface-wave train starts near 01:52, and its largest swing is at 02:01:08–02:01:12. That fits slow Rayleigh (Airy-phase) arrivals.
- **The trade-off (D1):** the Kahramanmaraş sequence is busy. Besides the mainshock, five of the other seven M ≥ 5 events in the retained list have a predicted P at SUR inside the window:
  - M5.7 `us6000jlnn` 01:38:08.3, the same second as the mainshock's S;
  - **M6.7 `us6000jlm1` 01:39:32.9**;
  - M5.6 `us6000jlm9` 01:47:43.1;
  - M5.1 `us6000jlmf` 02:09:39.0;
  - M5.3 `us6000jlmh` 02:14:58.0.
  - An isolated event would give a "purer" single-earthquake record, but it needs a new acquisition and loses the connection.

## 6. Measured: records, timing flags, gaps, clipping (`seismic-step1-check.json`)

| Item | Value |
|---|---|
| Records | 38 × 4,096 B, Steim-2 (encoding 11), big-endian; data quality indicator **M** (SEED: modified by the data centre, values unchanged); activity flags 0; I/O and clock flags 32 (bit 5, clock locked) in every record; data quality flags 0; blockette 1001 timing quality **100** in every record |
| Trace | one, `II.SUR.00.BHZ`, **no gaps or overlaps**; 72,000 samples at 20.0 Hz; first sample 01:15:00.019536, last 02:14:59.969536 (the request was 01:15:00–02:15:00, so the first sample falls 19.5 ms after the request start) |
| Counts | min −5,095,362, max 5,349,667, mean 1,979.7; peak 0.638 of 2²³; longest run of identical samples 3; 10 samples within 0.1 % of the record's extremes (the surface-wave peaks) |
| Clipping | no evidence. **The digitiser's full scale is not stated in the StationXML** (no datalogger description); 2²³ is the 24-bit word limit, assumed for the comparison |

## 7. Response metadata, and counts vs physical quantities

- **Channel:**
  - Position −32.3797, 20.8117; elevation 1,770 m; depth 0 m.
  - Azimuth 0°, dip −90° (vertical, positive up by SEED convention); sample rate 20 Hz.
  - Sensor "Streckeisen STS-1 Seismometer with Metrozet E300". Station epoch from 1990-10-30; channel epoch from 2020-08-12, open.
- **Stages:**
  1. Poles and zeros, m/s → V, gain 3,595.03 at 0.05 Hz.
  2. Poles and zeros, V → V, gain 1.0.
  3. Coefficients, V → counts, gain 1,583,330, at 20 Hz input with decimation factor 1.
  4. FIR, counts → counts, gain 1.0, at 20 Hz with factor 1. Delay 1.6305 s, correction 1.6305 s: by the SEED convention, the time tags already include the correction. That is a metadata statement, not verified.
- **Consistency:**
  - Stage gains multiply to 5,692,118,850, which is 0.999931 of the instrument sensitivity 5.69251 × 10⁹ counts/(m/s) at 0.05 Hz.
  - evalresp gives 5,692,514,414 at 0.05 Hz (ratio 1.000001).
  - Velocity response within −3 dB: **0.00277–8.62 Hz** (evaluated on 400 log-spaced points, 0.0005–10 Hz).
- **Proposed correction (the trial):** demean; linear detrend; 5 % Hann taper on each end; then ObsPy `remove_response`, output VEL (also DISP and ACC in the check), pre-filter **0.004/0.008/8.0/9.5 Hz**, no water level.
  - Velocity peak **9.35 × 10⁻⁴ m/s at 02:01:12.17**.
  - Displacement peak **2.73 × 10⁻³ m at 02:01:08.02**.
  - Acceleration peak **3.42 × 10⁻⁴ m/s² at 02:01:08.02**.
  - Sensitivity-only velocity peak: 9.39 × 10⁻⁴ m/s (+0.46 %).
- **Labels:**
  - Counts are "raw digitiser output (counts), not ground motion".
  - Velocity is "vertical ground velocity, response-corrected 0.008–8 Hz".
  - Catalogue magnitude is not the station amplitude.
- **Taper caveat (affects D2):** the 5 % taper covers the first and last **180 s** (01:15:00–01:18:00 and 02:12:00–02:15:00). The trial's pre-event noise window (from 01:15:30) overlaps it by 2.5 min. A padded acquisition (D2) moves the taper outside the displayed hour.

## 8. Timing cross-check and arrivals

- **STA/LTA:**
  - On velocity band-passed 0.5–4 Hz (zero-phase Butterworth, 4 poles): STA 2 s, LTA 60 s, on 4.0, off 1.5.
  - The search starts 300 s in, which skips the taper and the LTA warm-up. The first run without the skip triggered on the edge, and that is recorded.
- **Triggers before 02:00:**

| On (UTC) | Peak STA/LTA | Reading |
|---|---|---|
| 01:22:25.62 | 4.51 | unidentified, near threshold; not claimed |
| 01:26:15.47 | 4.36 | unidentified, near threshold; not claimed |
| **01:28:52.92** | **15.45** | mainshock P (predicted 01:28:51.83; **+1.09 s**) |
| 01:29:45.57 / 01:29:56.27 | 4.01 / 8.44 | P coda (PcP and later phases predicted from 01:29:12) |
| **01:39:36.82** | **13.92** | consistent with the M6.7 aftershock P (predicted 01:39:32.95; +3.9 s); 1.4 min after the mainshock's S |
| 01:47:46.12 | 4.30 | consistent with the M5.6 P (predicted 01:47:43.07; +3.0 s) |
| 01:57:05.07 / 01:57:54.47 | 4.87 / 5.58 | within the surface-wave train; unidentified |

- **The +1.09 s P residual** is within ordinary teleseismic residuals against a 1-D model and the trigger's own latency. It supports the time tags, the 19.5 ms first-sample offset and the FIR correction to about a second. **It does not establish absolute timing more finely.**
- **Proposal:**
  - Show predicted P, S and the aftershock P as "**predicted (iasp91 model, from USGS origins)**", never as picks.
  - Show no automated triggers on the page.

## 9. Spectrum and spectrogram (trial parameters)

- **Welch PSD:**
  - Ground velocity, (m/s)²/Hz, one-sided.
  - 2,048-sample (102.4 s) Hann segments, 50 % overlap, linear detrend, Δf 0.00977 Hz, Nyquist 10 Hz.
  - Windows: before P 01:15:30–01:28:30; P to S 01:28:45–01:38:00; surface waves 01:45:00–02:05:00.
- **Peaks:**
  - Pre-event noise at **0.215 Hz**. This sits in the band seismology calls the secondary microseism. A source would be needed before the page says so (no causal link to any ocean observation is claimed).
  - P to S at 0.078 Hz.
  - Surface waves at **0.0586 Hz (17 s period)**.
- **Band power over pre-event noise:**

| Band (Hz) | P to S | Surface waves |
|---|---|---|
| 0.01–0.05 | 57.0 dB | 90.2 dB |
| 0.05–0.1 | 50.1 dB | 78.0 dB |
| 0.1–1.0 | 17.1 dB | 23.6 dB |
| 1.0–4.0 | 29.2 dB | 3.7 dB |
| 4.0–8.0 | 0.4 dB | 2.7 dB |

  The P waves carry the high frequencies (1–4 Hz); the surface waves carry the long periods. Above about 4 Hz, everything is at the noise floor.
- **Spectrogram (trial):**
  - STFT of velocity, PSD-scaled, 1,024-sample (51.2 s) Hann windows, 256-sample (12.8 s) hop, no padding or boundary extension.
  - 513 bins at Δf 0.0195 Hz; 278 time cells, centres from 25.6 s to 3,571.2 s.
  - Rows 0.039–7.99 Hz: 408 bins.
  - Values span **−210 dB (1st percentile) to −69 dB (99.9th)** re 1 (m/s)²/Hz.
- **Colour-range finding:**
  - A first trial range of −190 to −110 dB saturated the whole surface-wave band.
  - A range of **−200 to −80 dB** puts 5.3 % of cells below and 0.26 % above. Those cells would show as distinct below/above states (section 5's contract).
- **The display contract would follow section 5's rules, adapted:**
  - Real STFT cells; whole-bin rows on a log axis (max-pooled only where the log step exceeds one bin).
  - Lead and trail with "no cell".
  - Band states:
    - "**removed by Mother Earth's pre-filter**": below 0.008 Hz and above 8 Hz;
    - "**beyond the recording's Nyquist**": above 10 Hz;
    - "**tapered edge**": unless D2 removes it.
  - Fixed colour range with a colour bar and dB reference.
  - A readout to the cell's resolution.
- **Resolution trade (D5):**
  - The 51.2 s window resolves time (12.8 s hop) but gives coarse bins at the low end: the surface-wave peak falls in the 3rd bin.
  - A 102.4 s window halves Δf (0.0098 Hz) and doubles the hop to 25.6 s, giving about 139 cells. The grid's size would change accordingly; not measured.

## 10. Accelerated audio (optional; trials)

- **Source:** response-corrected velocity, 0.008–8 Hz, peak-normalised to −1 dBFS, which is declared on the page. Written as 16-bit FLAC with every sample kept; the speed-up is a playback-rate relabel, with no resampling.

| Speed | Playback rate | Duration | Bytes | Heard band (from 0.008–8 Hz) | Surface-wave peak heard at |
|---|---|---|---|---|---|
| ×100 | 2,000 Hz | 36.0 s | 20,305 | 0.8–800 Hz | 5.9 Hz (inaudible) |
| ×200 | 4,000 Hz | 18.0 s | 20,305 | 1.6–1,600 Hz | 11.7 Hz |
| ×400 | 8,000 Hz | 9.0 s | 20,287 | 3.2–3,200 Hz | 23.4 Hz |
| ×800 | 16,000 Hz | 4.5 s | 20,287 | 6.4–6,400 Hz | 46.9 Hz |
| ×1,600 | 32,000 Hz | 2.25 s | 20,287 | 12.8–12,800 Hz | 93.8 Hz |

- **Browser rate:** ×100 is excluded, because Chromium refused 2,000 samples/s in section 5 (3,000 and above played).
- **Size:** the FLAC size barely depends on speed (same samples), so offering two speeds costs about 20 KB more.
- **Levels in the normalised audio:**
  - Pre-event noise: −64.0 dBFS RMS (peak −52.9).
  - **P to S: −44.5 dBFS RMS** (peak −31.9).
  - Aftershock P minute: −38.8 RMS.
  - Surface waves: −16.3 RMS (peak −1.0).
  - With one honest gain the P waves are near-inaudible.
- **Options for D7:**
  - (a) One file, one gain: honest, and the P waves are near-silent.
  - (b) Add a separately levelled "**P-wave excerpt**" (01:28:40–01:38:00), labelled with its own gain in dB.
  - (c) Dynamic-range compression. **Not recommended**: it changes relative amplitudes, which the page would then have to explain.
- **Labels:** the player shows original and playback times and frequencies (spec), "transformed recording (sped up ×N)", and that it is not a sonification of parameters.

## 11. Display derivatives and measured sizes (trials; local; no compression)

| Trial file | Bytes | Note |
|---|---|---|
| Spectrogram grid PNG, 408 rows × 278 cells, uint8 with 0 = below and 255 = above | 77,029 | −200 to −80 dB trial range; the final contract may change rows (log pooling) and size |
| Waveform min/max per 1 s, float32 | 28,800 | 3,600 pairs; the same size again for a raw-counts view |
| The same as JSON, 4 significant figures | 81,949 | not proposed |
| Full-rate velocity, float32 | 288,000 | gzip −9: 268,398, which barely compresses; **not proposed** (larger than the miniSEED itself) |
| Three-window PSD, JSON (≤ 8 Hz) | 36,922 | could be binary; not optimised |
| Audio FLAC, per speed | about 20,300 | |

- **The miniSEED itself is 155,648 B.** Shipping it with a JavaScript Steim-2 decoder would let the page draw from the source bytes, but it adds code and work. Precomputed derivatives are proposed instead, with the source sha recorded.

## 12. Bounded build proposal (for a later go; nothing is authorised)

**Files (page only; hub untouched):**
- New `signals-seismic.js`: a lazy, SRI-pinned, separate module.
- New `assets/signals/seismic/`:
  - `SOURCE.json`: provenance, citation, licence, the stated changes, hashes and limits;
  - the waveform envelope (velocity; counts if D3);
  - the spectrogram grid PNG;
  - the three-window spectrum;
  - one or two FLACs (D7);
  - event and arrivals JSON: four fields per event plus iasp91 times.
- Edits:
  - `signals.html`: catalogue entry 6 becomes live; `<section id="seismic">` shell and loader.
  - `sources.html`: `#signals-seismic`.
  - `REGISTER.md`.
- Tooling:
  - Builder `phase1/signals/build_seismic.py`, with `--check` byte-identical, hashes asserted first and ObsPy pinned.
  - `test_build_seismic.py`.
  - `phase1/signals/seismic_sri.mjs`.
  - Suite `phase1/signals-seismic-ui.test.cjs` with deliberate breaks.
- Maintenance:
  - The Animals suite pins (SS_MAIN/SS_PARENT and set-aside), as in sections 3–5.
  - The served manifest and pinned live verifier.

**Shared rules:**
- Nothing loads before a choice.
- **One player across sections 4, 5 and 6** by the section 5 pattern: the module pauses every other `<audio>` when it plays, and pauses itself on any other play through a document capture listener. No change to `signals-sound.js` or `signals-animals.js`; section 5 has 171 B of headroom.
- Keyboard and text fallbacks; reduced motion; paused when hidden.

**Panels:**
1. Waveform: velocity by default, counts toggle if D3; predicted marks.
2. Spectrogram: fixed range, states, readout.
3. Spectrum: three windows.
4. Player: speed and level per D7.
5. "What this is": the event, the station's location (sensor position only), distance, units, the stated changes, and the limits below.

**Budgets (estimates; measured at preview):**
- First open: module (estimated 35–55 KB; **section 5's estimate missed by 75 %**, so a cap is set at RC) + SOURCE (about 8 KB) + waveform 28.8 KB + grid about 77 KB + spectrum about 37 KB. About **0.19–0.21 MB in 5 requests**.
- First play: about 20 KB more, 1 request. A counts view adds 28.8 KB.

**Acceptance (preview and RC):**
- The builder reproduces assets byte for byte from the retained sample.
- Sample and time cross-check: 72,000 samples; the first-sample offset; the P residual reproduced.
- Response provenance in SOURCE and on the page (stages, sensitivity, pre-filter).
- Missing-channel and missing-file handling: a failed asset shows its own state; no zero-fill.
- A declared speed factor.
- Readout precision tied to resolution.
- Labelled predicted arrivals.
- Aftershock-overlap wording.
- No network call to EarthScope or USGS from the page.
- Regressions on sections 3–5 and navigation.

**Proposed breaks** (each must fail the suite):
- eager-load
- no-hash
- counts-labelled-as-velocity
- missing-prefilter-note
- zero-filled-gap
- interpolated-gap
- speed-undeclared
- autoplay
- two-players
- predicted-shown-as-pick
- readout-overprecise
- budget-over
- tapered-edge-unmarked (if D2 is not taken)
- magnitude-as-amplitude wording
- live-wording (historical data presented as current)

## 13. Decisions for Chad (after GPT's review)

| | Decision | Recommendation |
|---|---|---|
| D1 | Event and station | **us6000jllz at II.SUR.00.BHZ**, with the aftershock overlap named; or choose an isolated event (needs a new acquisition) |
| D2 | Taper margin | **Before 15 Dec, a padded anonymous re-acquisition, 01:05–02:25** (one miniSEED, about 0.2 MB, same channel), so the taper falls outside the displayed hour; or keep the retained hour and mark tapered edges |
| D3 | Quantity shown | **Velocity by default, with a labelled raw-counts toggle** (+28.8 KB); or velocity only |
| D4 | Correction | **Pre-filter 0.004/0.008/8/9.5 Hz, displayed band 0.008–8 Hz**; displacement and acceleration as readout values only, if at all |
| D5 | Spectrogram resolution | 51.2 s windows / 12.8 s hop (measured) **or** 102.4 s / 25.6 s (better low-frequency detail); fixed −200 to −80 dB with below/above states |
| D6 | Spectrum | **Three Welch windows** (before P, P to S, surface waves) as specified |
| D7 | Audio | Speed **×800** (4.5 s; surface waves near 47 Hz), with ×400 or ×1,600 as an optional second file (+20 KB); level **(a) one honest gain, plus (b) a labelled, separately levelled P-wave excerpt** (+about 10 KB, estimated). Final choice after listening in the preview |
| D8 | Arrival marks | **Show predicted P, S and the aftershock P, labelled "predicted (iasp91)"**; no automated picks |
| D9 | Module | **A separate lazy module**, one player across 4/5/6; cap set at RC from the measured preview |
| D10 | Account | **None for the build** (retained bytes). Any later acquisition after 15 Dec needs Chad's free EarthScope account; the token is never in the repo |

## 14. Open items and limits (carried)

- **Absolute timing:** tested to about 1 s by the P residual only. The FIR correction (1.6305 s) is taken from the metadata.
- **Digitiser full scale:** not in the StationXML. The clipping statement rests on the 24-bit word and the run test.
- **Licence:** CC BY 4.0 by EarthScope's letter, with no II-specific licence found; not confirmed with the provider (no contact proposed).
- **Authentication:** the bearer-token mechanics after 15 Dec were not read (API docs). Whether the AWS bucket stays anonymous is not established.
- **The busy sequence:** aftershocks overlap from 01:38. Triggers at 01:22 and 01:26 and in the surface-wave train are unidentified.
- **The 0.215 Hz pre-event peak:** described as a frequency only; any microseism explanation needs a cited source.
- **Testing:** sizes are local and uncompressed. The audio trials have not been listened to by a person, and no browser playback test has been run. Same untested list as sections 4 and 5: other engines, phones, Safari/iOS, screen readers.
- **A second station** (spec: "can demonstrate different arrivals") is not in this go.

## 15. Reproduce

1. Stage `_source-data/signals-seismic/` (4 files plus `SHA256SUMS`), then check it with `sha256sum -c SHA256SUMS`.
2. In the compute kernel (ObsPy 1.5.2, NumPy 2.5.3, SciPy 1.18.1, soundfile 0.14.0, Pillow 13.0.0):
   `SIGNALS_SEISMIC_SRC=<staged dir> python phase1/signals/seismic_step1_check.py out.json trials/`
3. Compare with `reviews/evidence/2026-12-02-signals-seismic-step1/`:
   - `seismic-step1-check.json` (`c52f08c2…d829`);
   - the trial files in `trials/` (`SHA256SUMS`);
   - `check-figure-sur-bhz.png`: raw counts, corrected velocity, spectrogram and PSD, with predicted arrivals.
4. A second run was byte-identical.
