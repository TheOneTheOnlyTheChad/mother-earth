# SIGNALS section 6 (Seismic frequencies): assessment and bounded proposal

**Rev 2, 2 Dec 2026** · Claude · docs only, for GPT's recheck. Nothing is built, merged or deployed; no hub change; no account, token, provider contact or purchase; **no new acquisition** (rev 2 uses only the four retained files).
Times are UTC clock readings unless marked SAST (SAST = UTC + 2). Science times are UTC.

**Chad's go (2 Dec 2026, his own words):** "Go: SIGNALS section 6 docs-only assessment, following the master spec and recorded sequence. Assess one documented earthquake, one station/channel and a short real recording, with matching station/channel/response metadata. Check current access/authentication, rights and attribution, timing, units, gaps, processing and suitability for waveform, spectrum/spectrogram and optional accelerated audio. Small sample acquisition is included in this go. Before each download, state the source, purpose and expected size; retain exact bytes, hashes and provenance. If size is unknown, establish a bounded acquisition method first. Return the evidence, bounded implementation proposal, measured costs and decisions for GPT review. No feature build, account creation, provider contact, merge, deployment or hub change. Leave the recorded hub problems, parked Animals work and private Sun B untouched."

**GPT's review of rev 1:** `reviews/2026-12-02-signals-section6-assessment-review-gpt.md`, filed unchanged, sha256 `e5792237a014a65ae4f3edcea0efc8e1c84ae33bdb910989790d4d52d869943f` (equal to the Mac copy). Its verdict was **feasibility PASS; assessment/proposal REVISE** before a build go. Keep the event and station; answer R1–R4.

**Chad relayed (2 Dec, his own lines):** "Keep the event and station. Address R1–R4 and return rev 2 with corrected script, evidence, figure and a short response. No feature build or production action yet. Audio remains Chad's choice after listening."

## Response to GPT's review (R1–R4 and record corrections)

| Item | Where | What changed |
|---|---|---|
| **R1** PSD scaling | §9, script §5–§6 | **Fixed.** Spectrogram power is now conventional one-sided PSD: SciPy's `stft(..., scaling='psd')` power doubled in the interior bins (DC and, for even N, Nyquist once). The script checks it two independent ways, on the real velocity and on a seeded validation signal (validation only, never displayed), at both window lengths:<br>• integrating each column over frequency equals the window-weighted mean square Σ(x·w)²/Σw² within 4.4 × 10⁻¹⁵;<br>• an independent NumPy rfft periodogram agrees within 1.1 × 10⁻¹⁵;<br>• the interior ratio to raw STFT power is exactly 2.<br>Welch matches a manual average within 1.2 × 10⁻¹⁰ in 0–8 Hz. All bins agree within 1.1 × 10⁻⁶: the worst bin sits near Nyquist in the rejection band, about 10⁻²² below the peak, where roundoff dominates. **Deliberate break** `BREAK=missing-psd-factor`: the check fails (integral ratio 0.5) and the script exits non-zero; both evidence files are kept. The grids, percentiles, shares, figure, hashes and text are all updated; the colour range was reassessed (§9). |
| **R2** Filter zones and unresolved bands | §7, §9, §12 | **Fixed.** The pre-filter is described by its actual zones: **rejected** below 0.004 Hz and from 9.5 Hz to Nyquist (10 Hz); **transitions** 0.004–0.008 and 8–9.5 Hz; **unity** 0.008–8 Hz. The displayed band is a selection, not "everything removed outside". Each window option now has explicit rows and real edges:<br>• **51.2 s:** displayed 0.00977–7.998 Hz; **0.008–0.00977 Hz is not resolved** by this window (hatched, never coloured as zero);<br>• **102.4 s:** its lowest cell extends 0.0049–0.008 Hz and its top cell 8.000–8.003 Hz into the transition bands; stated.<br>Bin spacing, window duration and Hann ENBW (1.5 bins) are stated separately from resolving power. Peaks are labelled "peaks of the processed recording", not total or permanent ground motion. |
| **R3** Timing and quality wording | §0, §6, §8, §14 | **Fixed.** The +1.09 s is now an **event-association consistency check** only. **Absolute UTC accuracy is not independently established**, and nothing here validates the 19.5 ms offset or the FIR correction. "100" is the **reported** timing-quality value, a metadata field, not a measured accuracy. The aftershock association stays tentative. Quality **M = merged** (the provider's sample-level merge of Q/D/R data, IRIS DMC advisory of 19 May 2010), not an unchanged-values certificate or a clipping test. "No evidence of clipping in these checks"; 2²³ is an assumed limit, not a documented full scale. |
| **R4** Processing and failure contract | §7, §12; script §1–§4, §8 | **Added.**<br>• **Retained hour, measured now:** the pre-event baseline now starts after the taper (01:18:00). The in-taper baseline was 0.40–0.70 dB lower by band. Interior (01:20–02:10) peaks change ≤ 0.0001 % and band powers ≤ 0.0023 dB when the taper is cut from 5 % to 2 % or 1 %. This shows insensitivity to taper length, **not** that edge effects vanish.<br>• **Padded window (D2):** the contract for its acquisition and crop is specified (§12.1); nothing is acquired without Chad's go.<br>• **Strict input checks** in the script: one exact ID, no gaps, 72,000 finite samples, rate, epoch, azimuth/dip, units, record boundaries; no `st[0]`.<br>• **Asset contract, failure/lifecycle and audio** (gain in dB, clipping and quantisation checks, decode checks, time map, P-excerpt measured) are in §12. |
| Record corrections | §3, §4, §7, §11 | • Authentication scoped to **dataselect**; the AWS sponsored-data bucket lists II and documents anonymous access, so "any later acquisition needs an account" is withdrawn (future availability not guaranteed).<br>• Acknowledgement uses the **NSF NGF** wording from EarthScope's citation page.<br>• Primary URLs added.<br>• Stage 4 described precisely: a Coefficients stage, DIGITAL, 67 numerator coefficients (a FIR filter in that form).<br>• Request and size inventory reconciled to the full asset list, event/arrivals included. |

## 0. Bottom line

- **Feasible; the build needs no account.** Waveform and response were served anonymously on 2 Dec. EarthScope requires authentication for **data downloads** from **15 Dec 2026**; metadata stays anonymous. A static build from the retained bytes needs no account, and 15 Dec is not a feature deadline (§3).
- **Observation, kept:**
  - **Event:** M7.8 Pazarcık (Kahramanmaraş sequence), Türkiye, **6 Feb 2023 01:17:34.342 UTC**, USGS ComCat `us6000jllz`, reviewed.
  - **Station:** **II.SUR.00.BHZ**, Sutherland, vertical STS-1 (GSN), 20 samples/s, about 250 km from Cape Town.
  - **Interval:** **01:15:00–02:15:00 UTC**.
  - **Distance:** 7,887 km (70.9°).
- **Data checks** (and GPT's independent Steim-2 decode agrees on counts, times, continuity and flags):
  - One continuous trace: 72,000 samples in 38 records with exact boundaries.
  - Reported timing quality 100 and the clock-locked flag in every record (metadata).
  - No evidence of clipping in these checks.
- **Response:** stage gains are 0.99993 of the sensitivity, and evalresp agrees to 1.000001.
- **Processed recording:** 0.008–8 Hz unity band. Velocity peak **0.94 mm/s** at 02:01:12; displacement peak **2.7 mm**. These are peaks of the processed, band-limited recording.
- **Association:** an automatic trigger falls 1.09 s after the predicted P, consistent with the selected event. **Absolute UTC accuracy is not independently established.**
- **Aftershocks:** the M6.7 aftershock's predicted P (01:39:32.9) falls 1.4 min after the mainshock's S, with a nearby trigger at 01:39:36.8, tentatively associated. From about 01:38 the record mixes mainshock and sequence arrivals, and the page says so.
- **Spectrogram:** corrected to conventional one-sided PSD (+3.01 dB vs rev 1) and checked by Parseval and an independent periodogram. Both window lengths were measured:
  - 51.2 s: 409 rows × 278 cells, 78,082 B;
  - 102.4 s: 819 rows × 137 cells, 77,666 B.
- **First open:** 6 requests, about 0.21–0.23 MB. The module size is estimated; everything else is measured. Audio adds 20,287 B per speed, and an optional P excerpt 7,721 B.
- **Decisions D1–D10** (§13) are Chad's after GPT's recheck. The audio choice is his after listening.

## 1. What was done, by evidence level

| Level | Items |
|---|---|
| Documentation read (URLs in §3 and §4) | EarthScope authentication notice (1 Oct 2026); user limits; user-account docs; sponsored open data; how-to-cite (modified 15 Oct 2026); irisws retirement (22 Jul 2026); EarthScope/GAGE data licence letter (12 Jun 2025); FDSN network II; IRIS DMC quality-M advisory (19 May 2010). **These were read through summarising fetches, which are discovery material.** GPT read the primary pages independently. |
| Responses read, no file kept | station text listings (II.SUR, GT.BOSA, GT.LBTB, II.KIV, IU.ANTO); fdsnws-availability **retired** (404); ComCat queries; AWS S3 list of `miniseed/II/2023/037/SUR` (22,590,464 B, not downloaded) |
| Bytes fetched and retained | 4 files, 264,968 B (§2). **None added in rev 2.** |
| Data parsed | records, samples, StationXML stages, GeoJSON (script rev 2); independently, GPT's own Steim-2 decode |
| Derivatives validated | trial products only (§11); PSD normalisation checked two ways; deterministic (two rev 2 runs byte-identical, JSON `b8981a5b…24bc` and all 11 trial files) |

## 2. Retained sample (Mac `_source-data/signals-seismic/`, `CHECKPOINTS.md`, `SHA256SUMS`, `fetch-log.json`)

| File | Source | Bytes | sha256 |
|---|---|---|---|
| `II.SUR.00.BHZ.2023-02-06T011500-021500.mseed` | `https://service.earthscope.org/fdsnws/dataselect/1/query?net=II&sta=SUR&loc=00&cha=BHZ&starttime=2023-02-06T01:15:00&endtime=2023-02-06T02:15:00&nodata=404` (1.1.91), 10:29:36 UTC | 155,648 | `07935432701eef7db110e112cc560a1262fab3c84508c07ccf71fe28143cae4b` |
| `II.SUR.00.BHZ.2023-02-06.response.xml` | `https://service.earthscope.org/fdsnws/station/1/query?…&level=response&format=xml` (1.1.61), 10:30:47 UTC | 12,238 | `9133d27edd058a091245c6e6543b562ca946ac847dc527033e3631701373127a` |
| `usgs-us6000jllz.geojson` | `https://earthquake.usgs.gov/fdsnws/event/1/query?eventid=us6000jllz&format=geojson` (2.8.4), 10:30:59 UTC | 90,716 | `13361ad7cd54e6df126be8aa82030e7bf823e2175a7502c1aee0e687e2925baa` |
| `usgs-sequence-M5-20230206T0100-0330.geojson` | the same service, M ≥ 5 within 400 km, 01:00–03:30 UTC, time-ascending, 10:31:09 UTC | 6,366 | `9691c567aaead3544e192bb90b38896880ef65aba35e16794185bbd4c239391d` |

**Retrieval details:**
- **Method:** the browser pane ran `fetch()` in each provider's origin, anonymously, with `cache: no-store`. The sha256 was computed in the page, checked again on the Mac, and the files copied.
- **Repeat retrievals:** the miniSEED repeat was byte-identical. The StationXML `<Created>` and GeoJSON `metadata.generated` fields change on every retrieval.
- **Mac Downloads** keeps four `sig6-*` files and one duplicate until close-out.

## 3. Access and authentication (checked 2 Dec 2026)

- **On 2 Dec:** dataselect, station and ComCat answered anonymously. No credential was sent or created.
- **From 15 Dec 2026**, EarthScope requires authentication for data and product downloads; browsing and metadata are unaffected (https://ngf.earthscope.org/news/user-authentication-for-nsf-ngf-data-and-product-downloads). On the quota page, `fdsnws-station` stays anonymous and `fdsnws-dataselect` needs an account (https://docs.earthscope.org/user-limits/):
  - quotas: anonymous 10 GiB/h and 50 GiB/day; authenticated 200 GiB/h and 1 TiB/day;
  - 3,000 requests/min, with 429 and Retry-After: 60 when exceeded;
  - authenticated requests carry an EarthScope bearer token, whose mechanics were not read.
- **Accounts:** free, with no restriction on who may register (https://docs.earthscope.org/user-account/).
- **AWS sponsored-data bucket:** it lists network II and documents anonymous access, with no AWS account or credentials (https://docs.earthscope.org/sponsored-open-data). Future availability is not guaranteed. **A later anonymous acquisition by that route remains possible**: the account requirement applies to the authenticated service route, not to every acquisition. Not proposed now; the day-file is 22.6 MB for all SUR channels.
- **Consequences:**
  - The build uses only retained bytes.
  - No polling and no collector.
  - The page makes no network call to EarthScope or USGS.
  - A padded acquisition (D2), if Chad chooses it, is one bounded input by either anonymous route; it is not permission for another station or event.
- **Retired services:**
  - irisws-timeseries/-tracedsp/-rotation/-audio/-plotter/-ms2sac/-ms2ascii, retired 26 Aug 2026 (https://ngf.earthscope.org/news/retirement-of-the-irisws-timeseries-web-service). ObsPy does the same processing here.
  - fdsnws-availability is retired too (404 on 2 Dec).

## 4. Rights and attribution

- **Network II:**
  - Citation "EarthScope Consortium. (1986). Global Seismograph Network - II [Data set]. International Federation of Digital Seismograph Networks. https://doi.org/10.7914/SN/II" (https://www.fdsn.org/networks/detail/II/).
  - The FDSN page also records that NSF-funded GSN (code II) operations passed from UCSD/Project IDA to EarthScope in September 2024. That historical operator provenance is kept in SOURCE.
  - The StationXML carries the DOI; no `restrictedStatus` is set.
- **Licence:** CC BY 4.0 for data from EarthScope-operated NSF facilities. A more restrictive earlier provider licence would still apply; a permissive or absent one becomes CC BY 4.0 (https://resess.unavco.org/data/policies_forms/data-policy/data-license.html). No II-specific licence was found. No provider enquiry is needed (GPT agrees).
- **Obligations:** credit, licence link, data link, and a statement of the changes: response removal, filtering, spectrogram, speed-up and normalisation.
- **Acknowledgement, current wording** (https://www.earthscope.org/how-to-cite/):
  - EarthScope's example sentence: "Data were accessed from the NSF NGF data archive operated by EarthScope Consortium (NSF award 2435260)."
  - Networks are cited by their DOI.
  - This replaces rev 1's older SAGE wording taken from the AWS registry.
- **Event data:** USGS ComCat is US Government work, credited to the U.S. Geological Survey.

## 5. Choice of event, station and window (kept, per GPT and Chad)

- **Why:**
  - A reviewed M7.8, the event named in Mother Earth's unbuilt "The Ground Moved" brief (no dependency, no duplication).
  - SUR is the GSN very-broadband station nearest Cape Town.
  - At 70.9°, P, S and surface waves separate in time.
- **iasp91 predictions:**
  - P 01:28:51.8, PcP 01:29:12.0, PP 01:31:28.8, PKiKP 01:35:00.4.
  - S 01:38:08.2, SKS 01:38:54.1, SS 01:42:41.9.
  - Group arrivals at 4.4, 3.9 and 3.0 km/s: 01:47:27, 01:51:17 and 02:01:23.
- **Observed:** the surface-wave train starts near 01:52; the largest swing is at 02:01:08–02:01:12.
- **Sequence in the window** (predicted P at SUR, model predictions, not picks):
  - M5.7 `us6000jlnn` 01:38:08.3;
  - **M6.7 `us6000jlm1` 01:39:32.9**;
  - M5.6 `us6000jlm9` 01:47:43.1;
  - M5.1 `us6000jlmf` 02:09:39.0;
  - M5.3 `us6000jlmh` 02:14:58.0.
  - Later motion includes overlapping mainshock and sequence arrivals. No clean component separation is claimed.

## 6. Measured: records, metadata flags, gaps, clipping

| Item | Value |
|---|---|
| Records | 38 × 4,096 B, Steim-2, big-endian. Quality indicator **M (merged**: the provider's sample-level merge of archival Q/D/R data, IRIS DMC advisory, 19 May 2010, https://ds.iris.edu/ds/nodes/dmc/news/2010/05/new-data-distribution-advisory/). Activity flags 0; I/O and clock flags 32 (bit 5, clock locked); data-quality flags 0. **Reported** blockette-1001 timing-quality value 100 in every record: a metadata field, not a measured probability or an accuracy certificate. Record-boundary misfit 0.000000 s. |
| Trace | exactly one ID, `II.SUR.00.BHZ`; no gaps or overlaps; 72,000 finite samples at 20.0 Hz; first sample 01:15:00.019536 (19.536 ms after the request start), last 02:14:59.969536 |
| Counts | min −5,095,362, max 5,349,667, mean 1,979.674486 (GPT's independent decode agrees); peak 0.638 of 2²³; longest identical run 3 |
| Clipping | **no evidence of clipping in these checks.** 2²³ is an assumed 24-bit word limit, not a documented full-scale calibration (the StationXML has no datalogger description). |

## 7. Response metadata and processing

- **Channel:**
  - −32.3797, 20.8117; 1,770 m elevation; depth 0.
  - Azimuth 0°, dip −90°; 20 Hz.
  - STS-1 with Metrozet E300. Channel epoch from 2020-08-12, open.
  - The script asserts all of these and the units (m/s → counts).
- **Stages:**
  1. Poles and zeros, m/s → V, 3,595.03 at 0.05 Hz.
  2. Poles and zeros, V → V, 1.0.
  3. Coefficients, V → counts, 1,583,330.
  4. **Coefficients stage, DIGITAL, 67 numerator and 0 denominator coefficients** (a FIR filter in that form), counts → counts, gain 1.0, factor 1. Delay 1.6305 s, correction 1.6305 s: metadata, not verified.
- **Consistency:** the stage product is 0.999931 of the sensitivity 5.69251 × 10⁹ counts/(m/s) at 0.05 Hz; evalresp gives 1.000001. Velocity −3 dB band: 0.00277–8.62 Hz.
- **Processing:** demean; linear detrend; 5 % Hann time taper (180 s each end); ObsPy `remove_response`, output VEL (DISP and ACC in the check), frequency taper **0.004/0.008/8.0/9.5 Hz**, no water level (https://docs.obspy.org/packages/autogen/obspy.core.trace.Trace.remove_response.html).
- **Frequency taper zones:**
  - zero below 0.004 Hz and from 9.5 Hz to Nyquist;
  - transitions 0.004–0.008 and 8–9.5 Hz;
  - unity 0.008–8 Hz.
  - The displayed analysis band is 0.008–8 Hz, a selection within the unity zone. The transition bands are attenuated, not removed.
- **Peaks of the processed recording** (not total or permanent ground displacement):
  - velocity 9.35 × 10⁻⁴ m/s at 02:01:12.17;
  - displacement 2.73 × 10⁻³ m at 02:01:08.02;
  - acceleration 3.42 × 10⁻⁴ m/s² at 02:01:08.02;
  - sensitivity-only velocity 9.39 × 10⁻⁴ m/s (+0.46 %; GPT reproduced it independently).
- **Processing edges** (R4.1, measured on the retained hour):
  - Pre-event baseline: rev 1's window (from 01:15:30) began inside the taper. Rev 2 uses 01:18:00–01:28:30. The in-taper baseline was lower by 0.70, 0.54, 0.42, 0.46 and 0.40 dB in the five bands of §9.
  - Taper length: interior peaks (01:20–02:10) change ≤ 0.0001 % and band powers ≤ 0.0023 dB between 5 %, 2 % and 1 % tapers.
  - **This shows insensitivity to taper length only.** It does not show that deconvolution edge effects vanish; that needs the padded comparison (§12.1, D2).

## 8. Event association and arrivals

- **STA/LTA:** velocity band-passed 0.5–4 Hz (zero-phase, 4 poles); STA 2 s, LTA 60 s, on 4.0, off 1.5; search from 300 s.

| On (UTC) | Peak | Reading |
|---|---|---|
| 01:22:25.62 | 4.51 | unidentified, near threshold |
| 01:26:15.47 | 4.36 | unidentified, near threshold |
| **01:28:52.92** | **15.45** | close to the predicted mainshock P (01:28:51.83; +1.09 s) |
| 01:29:45.57 / 01:29:56.27 | 4.01 / 8.44 | within the P coda |
| **01:39:36.82** | **13.92** | near the M6.7 aftershock's predicted P (01:39:32.95; +3.9 s); **tentative association** |
| 01:47:46.12 | 4.30 | near the M5.6's predicted P (+3.0 s); tentative |
| 01:57:05.07 / 01:57:54.47 | 4.87 / 5.58 | within the surface-wave train; unidentified |

- **Reading (R3):** the trigger is close to the predicted P arrival, consistent with the selected event. This is an association check. Origin and location uncertainty, the 1-D model, station and path effects, and trigger and filter latency are not separated, so **absolute UTC accuracy has not been independently established**, and the 19.536 ms offset and FIR correction are not validated by it.
- **Page:** shows predicted P, S and aftershock P as "predicted (iasp91 model, from USGS origins)"; no automated triggers.

## 9. Spectrum and spectrogram (R1, R2, D5)

- **Welch PSD:**
  - Velocity, one-sided, (m/s)²/Hz: 2,048-sample (102.4 s) Hann segments, 50 % overlap, linear detrend; bin spacing 0.00977 Hz; Nyquist 10 Hz (https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.welch.html).
  - Windows:
    - before P, **outside the taper**: 01:18:00–01:28:30;
    - P to S: 01:28:45–01:38:00;
    - surface waves: 01:45:00–02:05:00.
  - Peaks: pre-event **0.195 Hz** (0.215 Hz in rev 1's in-taper window; no explanation offered without a cited source); P to S 0.078 Hz; surface waves **0.0586 Hz (17 s)**.

| Band (Hz) | P to S vs before P | Surface waves vs before P |
|---|---|---|
| 0.01–0.05 | 56.3 dB | 89.5 dB |
| 0.05–0.1 | 49.5 dB | 77.5 dB |
| 0.1–1.0 | 16.7 dB | 23.2 dB |
| 1.0–4.0 | 28.7 dB | 3.3 dB |
| 4.0–8.0 | −0.0 dB | 2.3 dB |

- **Spectrogram convention (R1):**
  - `stft(..., scaling='psd')` power ×2 in interior bins (DC and Nyquist once) = conventional one-sided PSD (https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.stft.html).
  - Checks at both window lengths (§ Response): Parseval integral, independent rfft, interior ratio 2; plus the deliberate break.
  - Rev 1's grid was 3.01 dB low.
- **Two window options (D5)**, rows = bins whose centres lie in 0.008–8 Hz; DC never shown:

| | 51.2 s / 12.8 s hop | 102.4 s / 25.6 s hop |
|---|---|---|
| Bin spacing; Hann ENBW | 0.01953 Hz; 0.0293 Hz (1.5 bins) | 0.00977 Hz; 0.0146 Hz (1.5 bins) |
| Rows; displayed edges | 409; **0.00977–7.998 Hz** | 819; **0.00488–8.0029 Hz** |
| Band notes | **0.008–0.00977 Hz unresolved** (hatched) | lowest cell reaches 0.0049–0.008 Hz and top cell 8.000–8.003 Hz **into the transitions** (stated) |
| Time cells; centres | 278; 25.6–3,571.2 s | 137; 51.2–3,532.8 s |
| No-cell lead / trail | 19.2 s / 22.4 s | 38.4 s / 54.4 s |
| Cells touching the 5 % taper | 29 | 15 |
| Percentiles 1 / 50 / 99.9 (dB re 1 (m/s)²/Hz) | −207.3 / −182.7 / −65.5 | −203.7 / −182.5 / −65.7 |
| Shares below / above, −200 to −80 dB | 3.2 % / 0.38 % | 2.2 % / 0.33 % |
| Shares below / above, −197 to −77 dB | 5.3 % / 0.31 % | 4.1 % / 0.28 % |
| Trial PNG | 78,082 B | 77,666 B |

- **Colour range reassessed:** −200 to −80 dB still fits after the +3 dB correction, with fewer cells below than −197 to −77. Recommended unchanged.
- **D5 recommendation:** **102.4 s.**
  - It halves the bin spacing, so the 17 s surface-wave peak (0.0586 Hz) falls at bin index 6, not 3.
  - It needs no unresolved low band, and its PNG is the same size.
  - The cost is a 25.6 s time step.
  - **Bin spacing and window length are not physical resolving power.** Two arrivals closer than about a window apart are not separated in time.
- **Band states on the page:**
  - measured;
  - below range;
  - above range;
  - no cell (lead/trail);
  - unresolved lower band (51.2 s only);
  - transition and rejection bands not displayed (named in the legend);
  - tapered-edge cells, only if the retained hour is kept (D2).

## 10. Accelerated audio (trials; Chad's choice after listening)

- **Source and mapping:**
  - Response-corrected velocity, unity band 0.008–8 Hz, scaled by **+59.582 dB full scale per 1 m/s**: full scale ≙ 1.049 mm/s, and the peak sits at −1.00 dBFS.
  - 16-bit FLAC; the speed-up is a playback-rate relabel with every sample kept.
  - Time map: original UTC = 01:15:00.019536 + n/20 s; playback seconds = n/(20 × speed).

| File | Speed | Rate | Duration | Bytes | Heard band |
|---|---|---|---|---|---|
| ×200 | 200 | 4,000 Hz | 18.0 s | 20,305 | 1.6–1,600 Hz |
| ×400 | 400 | 8,000 Hz | 9.0 s | 20,287 | 3.2–3,200 Hz |
| ×800 | 800 | 16,000 Hz | 4.5 s | 20,287 | 6.4–6,400 Hz |
| ×1,600 | 1,600 | 32,000 Hz | 2.25 s | 20,287 | 12.8–12,800 Hz |
| P excerpt ×800 | 800 | 16,000 Hz | 0.70 s | 7,721 | 6.4–6,400 Hz |

- **P excerpt:** 01:28:40.019536–01:37:59.969536, separately scaled to −1 dBFS at +90.467 dB full scale per 1 m/s, which is **30.89 dB louder than the full file**. Labelled as such.
- **Checks on every file:**
  - decoded rate and sample count correct;
  - decoded samples equal the expected PCM16 values exactly (libsndfile's 32,768 scale);
  - quantisation error ≤ 0.5 LSB;
  - 0 clipped samples.
  - ×100 is excluded: Chromium refused 2,000 samples/s in section 5.
- **Levels in the full file:**
  - before P −63.5 dBFS RMS;
  - **P to S −44.5 RMS**;
  - surface waves −16.3 RMS (peak −1.0).
  - With one gain the P waves are near-silent, hence the optional excerpt.
- **Not done:** browser playback at 16 or 32 kHz; listening by a person. Both come at the preview.

## 11. Display derivatives: inventory and measured sizes (trials; local; uncompressed)

| Asset (trial) | Format | Bytes | First open? |
|---|---|---|---|
| Spectrogram grid (102.4 s; D5) | PNG, uint8, 819 × 137, row 0 = highest frequency; codes 0 below / 1–254 linear −200 to −80 dB / 255 above | 77,666 | yes |
| Waveform, velocity | min/max per 1 s, float32 little-endian, 3,600 × 2 | 28,800 | yes |
| Spectrum, three windows | JSON [frequency, dB], f ≤ 8 Hz, 6 significant figures and 0.01 dB | 44,045 | yes |
| Event and predicted arrivals | JSON (event, P/S, 5 aftershocks in the window) | 900 | yes |
| SOURCE (provenance, citation, licence, changes, hashes, limits) | JSON | about 8,000 (estimated; section 5's was 19,130) | yes |
| Module `signals-seismic.js` | JS | 35,000–55,000 (estimated; section 5's estimate missed by 75 %) | yes |
| Audio, chosen speed | FLAC | 20,287 | on first Play |
| Counts view (D3) | min/max per 1 s, int32 little-endian | 28,800 | on toggle |
| P excerpt (D7) | FLAC | 7,721 | on choice |

- **First open:** 6 requests, about 0.19–0.21 MB measured plus estimated (0.21–0.23 MB if SOURCE matches section 5's size). Budgets are fixed from the preview measurements before an RC.

## 12. Bounded build proposal (for a later go; nothing is authorised)

**12.1 Processing and edges (R4.1)**
- **If D2 = padded window:**
  - Acquire one miniSEED for II.SUR.00.BHZ 01:05:00–02:25:00 (about 0.2 MB). Pin its bytes, metadata coverage (the same epoch) and continuity.
  - Correct the padded trace first, then crop to 01:15:00–02:15:00 by the real sample times.
  - Assert that the cropped samples equal the retained hour's 72,000 raw samples, sample for sample.
  - Show that the time taper lies outside the displayed hour.
  - Report the change in interior peaks and band PSDs against the retained-hour processing, as the measure of edge sensitivity.
- **If the retained hour is kept:** the baseline excludes the taper (01:18:00 onwards, as now), and tapered-edge cells (29 or 15) carry their own state.

**12.2 Strict builder (R4.2)** — `phase1/signals/build_seismic.py`
- Hashes first.
- Assertions, as the check script now does:
  - exactly one `II.SUR.00.BHZ` trace, with no `st[0]`;
  - no gaps or overlaps;
  - 72,000 finite samples, with expected first and last sample times and record continuity;
  - rate, epoch, azimuth/dip and units.
- Refuses any mismatch.
- Pinned environment (ObsPy 1.5.2, NumPy, SciPy, soundfile/libsndfile 1.2.2, Pillow), recorded in SOURCE.
- Tests compare source-derived expectations (raw counts statistics, sensitivity peak, Parseval normalisation, the independent periodogram), not only outputs of the same code.
- `--check` is byte-identical.
- `test_build_seismic.py` includes `missing-psd-factor`.

**12.3 Asset contract (R4.3)**
- Each asset's dimensions, real frequency and time edges, byte order, dtype, finite-value rule and state codes are written in SOURCE and checked by the builder and the page.
- Spectrogram rows are whole bins (no pooling at 819 × 137, which draws 1:1). If any pooling is introduced, the aggregation (max) is stated and the readout reports the pooled value it displays.
- The readout gives cell centre time ± hop/2, bin centre ± spacing/2, and dB to 0.1.
- Per-file sha256 is in SOURCE and checked by the page before reveal. Event and arrivals are in the inventory.

**12.4 Failure and lifecycle (R4.4)**
- Nothing loads before a choice. Each panel verifies hash and schema before reveal.
- Bounds:
  - fetch timeout 20 s;
  - body caps: each asset ≤ 1.25 × its pinned size;
  - decode and preparation timeout 10 s.
- Leaving the section or page cancels in-flight work (AbortController), and stale completions are rejected by generation.
- One retry on network failure only, never on a hash or schema failure.
- Independent panels (waveform, spectrogram, spectrum, audio) may succeed separately. A panel that depends on another (arrival marks need the event asset) waits for it or shows its own unavailable state.
- No panel reveals incomplete, mismatched or stale assets.

**12.5 Audio (R4.5)**
- Gain in dB full scale per 1 m/s shown; the PCM checks of §10 run in the builder.
- Browser decode tested at the chosen rates (16 kHz; 32 kHz if ×1,600).
- The time map uses the first-sample offset.
- Volume persists across switches; no autoplay.
- **One player across sections 4, 5 and 6** by the section 5 pattern: pause all others on play, and pause itself on any other play via a document capture listener. No edits to `signals-sound.js` or `signals-animals.js`.
- Pause on hidden, release on pagehide, correct state on a restored (bfcache) page.
- The P excerpt has its own interval, speed, gain and size, all labelled.

**12.6 Files**
- New: `signals-seismic.js` (lazy, SRI) and `assets/signals/seismic/` (§11).
- Edits: `signals.html` (entry 6 live; `<section id="seismic">` and loader); `sources.html` `#signals-seismic`; `REGISTER.md`.
- Tooling: builder and tests; `seismic_sri.mjs`; `phase1/signals-seismic-ui.test.cjs`.
- Maintenance: Animals suite pins (SS_MAIN/SS_PARENT); manifest and pinned verifier.
- Hub untouched.

**12.7 Acceptance and deliberate breaks** (each must fail):
- eager-load
- no-hash
- schema-mismatch
- stale-adopt
- no-abort
- counts-labelled-as-velocity
- peak-as-total-displacement wording
- missing-prefilter-note
- transition-shown-as-removed
- unresolved-band-coloured
- zero-filled-gap
- interpolated-gap
- missing-psd-factor (builder)
- speed-undeclared
- gain-undeclared
- autoplay
- two-players
- no-volume-inherit
- predicted-shown-as-pick
- timing-accuracy-claim wording
- readout-overprecise
- budget-over
- tapered-edge-unmarked (if retained hour)
- live-wording

Regressions on sections 3–5 and navigation.

## 13. Decisions for Chad (after GPT's recheck)

| | Decision | Recommendation (GPT's stated preference where given) |
|---|---|---|
| D1 | Event and station | **us6000jllz at II.SUR.00.BHZ** (kept per GPT and Chad) |
| D2 | Processing edges | **Padded anonymous acquisition 01:05–02:25** (about 0.2 MB), corrected then cropped, with the §12.1 checks (GPT prefers this); or keep the retained hour with taper-excluded baseline and marked edge cells |
| D3 | Quantity | **Velocity by default; labelled raw-counts toggle** (+28,800 B; GPT prefers this) |
| D4 | Processing | **0.004/0.008/8/9.5 Hz frequency taper; displayed band 0.008–8 Hz**; peaks shown as "peaks of the processed recording" |
| D5 | Spectrogram | **102.4 s / 25.6 s** (GPT prefers it if supported; measured, it is), fixed −200 to −80 dB |
| D6 | Spectrum | **Three Welch windows**, the pre-event one outside any taper |
| D7 | Audio | **Chad's listening choice**: one speed (×800 suggested; ×400 and ×1,600 trials available), one honest gain, plus optionally the labelled P excerpt (+7,721 B) |
| D8 | Arrival marks | **Predicted P, S and aftershock P, labelled "predicted (iasp91)"**; tentative association wording; no automated picks |
| D9 | Module | **A separate lazy module**, one player across 4/5/6; cap set at RC from the preview |
| D10 | Account | **None for the build.** Any later acquisition by the authenticated service after 15 Dec needs Chad's free account; the token is never in the repo. The anonymous AWS route may serve instead while it lasts. |

## 14. Open items and limits (carried)

- **Absolute UTC accuracy:** not independently established. The reported timing-quality value and clock-locked bit are metadata. The FIR correction is metadata.
- **Full ObsPy rerun:** GPT could not rerun the full ObsPy processing (TauP, response removal) in its environment. Its checks are independent of ours: raw decode, sensitivity-only peak and the PSD scaling ratio. The response-corrected numbers rest on this script.
- **Digitiser full scale:** unknown. Clipping is assessed against an assumed 24-bit limit and a run test.
- **Licence:** by EarthScope's default policy, with no II-specific licence; no enquiry.
- **Bearer-token mechanics:** not read. The AWS bucket's future is not guaranteed.
- **Unidentified triggers:** at 01:22 and 01:26 and in the surface-wave train.
- **Pre-event 0.195 Hz peak:** described as a frequency only.
- **Testing:** local and uncompressed sizes; no listening; no browser playback at 16/32 kHz; other engines, phones, Safari/iOS and screen readers untested.
- **Second station:** not in scope.

## 15. Reproduce

1. Stage `_source-data/signals-seismic/` and run `sha256sum -c SHA256SUMS`.
2. `SIGNALS_SEISMIC_SRC=<dir> python phase1/signals/seismic_step1_check.py out.json trials/`, in the environment recorded in the JSON (ObsPy 1.5.2, NumPy 2.5.3, SciPy 1.18.1, soundfile 0.14.0 / libsndfile 1.2.2, Pillow 13.0.0, Python 3.13.18).
3. Compare with `reviews/evidence/2026-12-02-signals-seismic-step1-rev2/` (`SHA256SUMS`):
   - `seismic-step1-check-rev2.json` (`b8981a5b…24bc`);
   - 11 trial files;
   - `check-figure-sur-bhz-rev2.png`: counts, velocity with taper zones, both one-sided spectrograms, PSD.
4. `BREAK=missing-psd-factor` exits non-zero; its JSON is kept as evidence.
5. Rev 1 evidence (`…-step1/`) is kept unchanged as history. Its spectrogram is 3.01 dB low (superseded).
