# SIGNALS C5: acquisition record and science checks (II.MBAR.00.BHZ)

12 Dec 2026 · Claude · **records only.** No website build, merge, deployment or provider contact. C1 is untouched. Times are UTC unless marked SAST; the request times are page-clock and server `Date` readings.

**Chad's approval (12 Dec 2026, his own words):** "Approve: C5 acquisition under assessment `69964c3445b74cb819771d8aa71a1bb3440cf5bf`: the three named requests, total response-body ceiling 2,297,152 B. Fetch sequentially with checkpoints; offer saves together, with per-file fallback. Report the science checks before any website build. Keep C1 unchanged."

The approval names assessment rev 2.1, `docs/concepts/SIGNALS-C5-SECOND-STATION-ASSESSMENT.md` at `69964c34`. GPT's narrow R5 closure check on rev 2.1 had not been relayed when Chad gave his approval.

## 0. Bottom line

- **The acquisition ran as approved.**
  - Three requests, one at a time, each with a write-ahead checkpoint, a `started` receipt and a streaming body ceiling.
  - All three returned **HTTP 200** and stayed under their ceilings, **608,811 B in total** (ceiling 2,297,152 B).
  - The repeat (#3) is byte-identical to #1.
  - The three saves were offered together and allowed by Chad.
  - Hashes match between the page and the Mac.
  - The files are retained privately; nothing is in Git.
- **The trace passes every strict check of §8.1:**
  - one `II.MBAR.00.BHZ` trace, 73 Steim-2 records of 4,096 B;
  - **exactly 192,000 contiguous samples at 40 Hz**, with no gaps or overlaps and a record-boundary misfit of 0;
  - first sample **01:05:00.019538 UTC (ε = 19.538 ms)**.
- **The response is consistent:**
  - four stages; the stage-gain product is **0.999979** of the stated sensitivity (1.9876 × 10⁹ counts/(m/s) at 0.05 Hz);
  - evaluated at 0.05 Hz the full response is **1.000002 × sensitivity**;
  - velocity −3 dB band 0.0029–16.2 Hz, covering the 0.008–8 Hz unity band;
  - the 39-coefficient FIR stage has delay and correction of 0.43045 s (metadata, unverified).
- **The pinned processing is proven on SUR:** run on SUR's retained padded file, it reproduces the **live SUR velocity envelope byte for byte** (sha256 `2ed0c843…d2ad`).
- **MBAR, processed hour:**
  - first displayed sample 01:15:00.019538 UTC, 144,000 samples;
  - **peak of the processed recording 1.295 mm/s at 01:41:35.17 UTC**, 29 s after the predicted 3.0 km/s surface-wave time (01:41:06);
  - sensitivity-only cross-check 1.287 mm/s.
- **No evidence of clipping in these checks:**
  - the counts peak at **0.305 of an assumed 24-bit word**, and the longest identical run is 4 samples;
  - all 73 records have 0 digitiser-clipping and 0 amplifier-saturation flags;
  - all 73 report timing quality 100 and the clock-locked flag (metadata).
- **Association (records only, predeclared rule): both stations "consistent with the event (association only)".**
  - MBAR's trigger falls **0.74 s before** its predicted P; SUR's falls **1.09 s after**, reproducing §6.
  - **Observed cross-station trigger difference 240.37 s**, against a **predicted P difference of 238.54 s**.
  - This is a consistency check, not a timing measurement.
- **Ready for GPT's review of these results.** A website build still needs Chad's separate go.

## 1. Acquisition record

| # | Request | Checkpoint before | Page clock (UTC) | Server `Date` | Status | Body bytes | sha256 |
|---|---|---|---|---|---|---|---|
| — | service versions (`/version`) | — | 14:52:26 | — | 200, 200 | — | dataselect **1.1.94**, station **1.1.61** |
| 1 | dataselect, MBAR 00 BHZ 01:05–02:25 | 14:52:37Z, "prepared; outcome not yet known" | 14:52:40.316–14:52:41.320 | 14:52:41 GMT | 200 `application/vnd.fdsn.mseed` | **299,008** (ceiling 1,048,576) | `aa8017fa52bfd8139463e83a8d890463915f67e7ce9b0c8f5ac03b777b3454a2` |
| 2 | station `level=response`, same window | 14:52:49Z | 14:52:53.788–14:52:54.097 | 14:52:54 GMT | 200 `application/xml; charset=UTF-8` | **10,795** (ceiling 200,000) | `6342870b72cd57ecea29ab7e1a9b52d5546763629bef7cfaf554036978e4f5d1` |
| 3 | intentional repeat of #1 | 14:53:00Z | 14:53:04.620–14:53:05.558 | 14:53:05 GMT | 200 | **299,008** | **= #1** |

**Route and procedure**
- Chad's Chrome through the extension, as a new tab on `https://service.earthscope.org/fdsnws/dataselect/1/`.
- Each request was a `fetch()` with `cache: "no-store"`, anonymous: no credentials or token were sent. No response carried `Content-Length` or `Retry-After`.
- Each outcome was checkpointed on the Mac before the next request was prepared.
- **Dataselect's version changed** from 1.1.91 (§6, 2 Dec) to 1.1.94. Station is unchanged at 1.1.61.

**Saving**
- Offered as one batch at 14:53:16Z. All three files were in Downloads by 14:53:30Z, allowed by Chad.
- On the Mac each file hashed equal to its page value. Each was copied under its source name to the private `~/Documents/Mother Earth/_source-data/signals-seismic-c5/` (outside Git), byte-compared, then deleted from Downloads (none left).
- `SHA256SUMS` (`sha256sum -c` OK), `fetch-log.json` and `CHECKPOINTS.md` sit beside the files. The fetch log and SHA256SUMS are copied into the evidence folder; the data files and CHECKPOINTS stay private.

**One tool limit, recorded:** the extension's output filter redacted some values as false positives (the version strings, a hash and a URL). They were read back in harmless forms (numeric parts, hash split into 8-character groups). No request was repeated because of it.

## 2. Science checks (run 12 Dec in the Claude Science compute tool, cloud copy; inputs staged from the Mac; no network)

**Inputs:** all six inputs hashed equal to their records before use:
- MBAR mseed and XML (above);
- SUR padded mseed `0ca4c4b8…cc79` and XML `a604ba5b…dfda`;
- USGS event `13361ad7…5baa` and sequence `9691c567…391d`.

| Check (assessment rev 2.1 §8.1) | Result |
|---|---|
| IDs, gaps, merge | exactly `II.MBAR.00.BHZ`; `get_gaps() == []`; one trace after `merge(method=0)`; not masked; all finite |
| Records | 73 × 4,096 B, STEIM2, big-endian; quality indicator **M** |
| Record-boundary misfit | **0.0 s** (each record start equals first sample + cumulative samples / 40) |
| Accepted padded interval | first sample 01:05:00.019538, last 02:24:59.994538; **192,000 samples**; **ε = 0.019538 s** (0 ≤ ε < 0.025); no trimming needed |
| Record flags (all 73) | clock-locked 73; timing-quality values 100 in all records; digitiser-clipping 0, amplifier-saturation 0, spikes 0, glitches 0, missing/padded 0, telemetry-sync 0, digital-filter-charging 0, suspect-time-tag 0; activity flags 0; no timing corrections |
| Inventory | one channel; epoch 2019-09-22, open (covers the window); rate 40, azimuth 0, dip −90; m/s → counts; −0.6019, 30.7382, 1,390 m, depth 100 m; STS-6; **no datalogger description** |
| Stages | 1: poles and zeros, m/s → V, 1,200.84 at 0.05 Hz. 2: poles and zeros, V → V, 1.0. 3: coefficients, V → counts, 1,655,140, 40 Hz, no decimation. 4: coefficients, counts → counts, 39 numerator coefficients (a FIR filter in that form), delay 0.43045 s, correction 0.43045 s |
| Consistency | stage product 1,987,558,317.6 = **0.999979** of sensitivity 1.9876 × 10⁹; evalresp at 0.05 Hz = **1.000002 × sensitivity** |
| Velocity −3 dB band | 0.0029–16.19 Hz (unity band 0.008–8 Hz lies inside) |
| Processing (pinned) | demean, linear detrend, 5 % Hann taper (240 s each end, outside the hour), `remove_response(output="VEL", pre_filt=[0.004, 0.008, 8.0, 9.5], water_level=None, zero_mean=False, taper=False)` |
| **Method proof on SUR** | the same function on SUR's retained padded file gives the 1-s envelope **byte-identical to the live asset** `sur-bhz-20230206T0115-vel-minmax-1s-R1.f32` (`2ed0c84342cdea12…d2ad`), with t₀ 01:15:00.019536 and i0 12,000 |
| Crop | first native sample at or after 01:15:00 → **01:15:00.019538** (i0 24,000); 144,000 samples to 02:14:59.994538 |
| Envelope | 3,600 × 2 float32 LE = 28,800 B, sha256 `7e59c6f1d6cbdaa935d9565f9a0225bb836e41f0550b50666e3e958a3065acac` (trial; not an asset); ⌊n/FS⌋ bins equal an independent loop |
| Peak of the processed recording | **−1.295 mm/s at 01:41:35.17 UTC**; sensitivity-only 1.287 mm/s (−0.6 %) |
| Counts in the window | −2,557,364 to 2,513,916; **0.305 of 2²³**; longest identical run 4 |
| MUSTANG day metric | 2.51392e6 / −2.55736e6: compatible at rounding with the window's extremes (differences 4 counts each), so the day's extremes are most likely in this window; not a service validation |
| Clipping conclusion | **No evidence of clipping in these checks.** This is against an assumed 24-bit word; the digitiser's full scale is not documented. |

**SUR, same processing (for comparison):** peak 0.935 mm/s at 02:01:12.17 (§6's 9.35 × 10⁻⁴ m/s), counts 0.638 of 2²³, longest identical run 3.

## 3. Predicted marks and association (records only; assessment §8.2)

- **Predictions** recomputed from the StationXML coordinates (iasp91, USGS origin):
  - **MBAR:** 4,237.791 km, 38.111°, azimuth 190.215°; P 01:24:53.29, S 01:30:47.07.
  - **SUR:** 7,887.441 km, 70.933°, azimuth 194.482°; P 01:28:51.83, S 01:38:08.19.
  - These equal the assessment's table and GPT's WGS84 figures.
- **STA/LTA**, with §6's parameters on each station's processed hour:
  - 0.5–4 Hz Butterworth band-pass, 4 corners, zero-phase;
  - STA 2 s, LTA 60 s; on 4.0, off 1.5;
  - triggers searched from 300 s after the first displayed sample.

| | Predicted P | Nearest trigger | Trigger − predicted | Peak ratio | Rule (±10 s) |
|---|---|---|---|---|---|
| MBAR | 01:24:53.29 | 01:24:52.54 | **−0.74 s** | 22.64 | **consistent with the event (association only)** |
| SUR | 01:28:51.83 | 01:28:52.92 | **+1.09 s** | 15.45 | **consistent with the event (association only)** (= §6) |

- **Cross-station:** the observed trigger difference is **240.37 s**, against a predicted P difference of **238.54 s**, a residual of 1.83 s.
  - Origin, model, path, instrument, filter and trigger latency are not separated.
  - **Neither station's absolute UTC accuracy is established by this.**
- **Other MBAR triggers before 01:45**, all unidentified and records only:
  - 01:25:25.99 (peak 8.83), within the P coda;
  - **01:35:41.99 (13.96)**, 7.7 s after the M6.7 aftershock's predicted P (01:35:34.31). This is a **tentative association** only, as at SUR for the same aftershock (+3.9 s);
  - 01:36:04.69 (6.79).

## 4. Check figure

`reviews/evidence/2026-12-12-signals-c5-acquisition/c5-check-mbar-sur.png` shows both processed hours as one-second min/max envelopes on one UTC axis and one shared mm/s scale, with dashed iasp91 marks for P, S and the M6.7 P (labelled "predicted"). It is a review aid, not a page asset.

MBAR's P, S and surface-wave train arrive visibly earlier than SUR's. Sequence arrivals mix into the MBAR record from about 01:34–01:36, as the assessment expected.

## 5. What this means for the build (no build authorised)

- Every input the assessment's §8.1 and §8.4 need now exists and passes. The MBAR envelope is computed but **not** committed as an asset.
- **No assessment assumption changed.** The only new facts are:
  - ε = 19.538 ms;
  - the 4-stage response with its 0.43045 s FIR metadata;
  - dataselect 1.1.94.
- The live SUR envelope reproduction means the comparison can pin the existing SUR file unchanged.
- **Next:** GPT reviews these results. Then Chad gives, or withholds, a go for the bounded branch preview under D1–D9.

## 6. Evidence

`reviews/evidence/2026-12-12-signals-c5-acquisition/`:

| File | What |
|---|---|
| `c5-acquisition-checks.json` | all values above (8,880 B, sha256 `6cc57379d4b6f1cf953fcc54053d5d118240d52864405c073946eb08ec7121d4`) |
| `c5-check-mbar-sur.png` | check figure |
| `fetch-log.json` | request log as retained on the Mac |
| `source-SHA256SUMS` | hashes of the three private source files |
| `c5_acquisition_check.py` | the check cells' code, consolidated for reproduction. It was rerun once in the compute tool on copies of the inputs and reproduced the values above. |
| `SHA256SUMS` | hashes of the files in this folder |

**Private, Mac only:** `_source-data/signals-seismic-c5/` holds the waveform, the response XML, the repeat, `CHECKPOINTS.md`, `fetch-log.json` and `SHA256SUMS`.

**Environment:** ObsPy 1.5.2, NumPy 2.5.3, SciPy 1.18.1, Python 3.13.18 (cloud compute tool). The Mac VM cannot install ObsPy (recorded in the assessment).
