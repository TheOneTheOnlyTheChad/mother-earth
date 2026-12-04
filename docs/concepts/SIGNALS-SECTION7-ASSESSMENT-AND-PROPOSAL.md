# SIGNALS section 7, Infrasound: assessment and bounded proposal (rev 2.1: GPT recheck PASS, R1 and R2 closed; ready for Chad's decisions)

4 Dec 2026 · Claude · docs only. No build, no page or hub change, no account, no CTBTO application, no provider correspondence. Times are UTC clock readings from tool output (SAST = UTC + 2).

- **Chad's go (4 Dec):** "begin the bounded section 7, Infrasound, docs-only assessment, following master spec §7. Assess one historical BGR derived detection product, one station and a small interval …"
- **GPT's review of rev 1 (4 Dec):** feasibility PASS; proposal REVISE R1 (what the chart means: dominant direction, aggregation spans, dispersion not uncertainty, spread availability by `n_all`) and R2 (round once from source); record corrections (the 24.8 s discrepancy, zlib versus gzip, maw-specific rights evidence, direction wording). Filed unchanged: `reviews/2026-12-04-signals-section7-assessment-review-gpt.md`; evidence `reviews/evidence/2026-12-04-signals-section7-assessment-review-gpt/`. Rev 2 uses the unchanged retained source; no new download.
- **Download go:** given in chat after the proposal at 09:41:35 UTC: A (ZIP index, cap 1 MB) and B (three named members, cap 5 MB), total cap 6 MB.
- **Evidence folder:** `reviews/evidence/2026-12-04-signals-infrasound-assessment/`:
  - `analyse_infrasound.py`: the script, rerunnable.
  - `infrasound-assessment-results.json`: rev 1 output; `infrasound-assessment-results-rev2.json`: rev 2 output. Every source-derived section is identical in the two; only the candidate-window sizing section changed.
  - `acquisition-and-retrieval.json`: access checks and the byte-range acquisition, with every range and status.

## 0. Bottom line

- **Feasible, with a small, exactly bounded acquisition.**
  - **Product:** BGR's very-low-frequency infrasound product, **"maw" (0.02–0.07 Hz, 30-minute windows, v1.0)**, DOI `10.25928/bgrseis_bblf-ifsd`, CC BY 4.0, no registration.
  - **Station and interval:** **IS26 (Freyung, Germany; 48.85° N, 13.71° E, 1,110 m)**, interval **14–16 Feb 2013**.
  - **What BGR distributes:** only one ZIP per product, covering all stations and all years (maw 135.7 MB; the other three 0.49–1.53 GB).
  - **How it stayed bounded:** the server accepts byte ranges, so the ZIP's index and then **only three members** were fetched: 305,675 B in all. Each member matches the provider's own CRC-32 and size.
- **The sample reproduces the published entry, with one disclosed discrepancy.** Hupe et al. (2022, ESSD 14, 4201, §5.2) quote the IS26 maw entry at **07:30 UTC on 15 Feb 2013**, attributed in the paper to the **Chelyabinsk fireball**. The file gives the same values at the paper's precision:
  - back azimuth 54.7564° (published 54.8°), standard deviation 1.7059° (1.7°);
  - total duration 585 s, 5 detections;
  - Q 0.9388 (0.94);
  - period at maximum amplitude 18.6 / 30.0 s (minimum / maximum).
  - **Discrepancy:** the file's mean period is 24.87276 s; the paper prints 24.8 s. Truncation would give that figure, but the authors' reason is not verified. The period is not shown in this proposal.
- **What a detection summary is:** each window gives the **arrival direction, centre frequency, apparent speed, total duration and quality** of the detections from the **dominant arrival direction** (chosen by accumulated PMCC family size, not by amplitude) from PMCC array processing. **It is not a waveform or a recording.** There is no audio and nothing to sonify honestly. The direction is the **back azimuth at the station** (clockwise from north, where the signal arrived from), **not a source location**.
- **One real data problem found:** in 157 of 1,029 rows of the year, the peak-to-peak "amplitude" (Pa) is 50× or more above the window's maximum RMS amplitude, at values that look like periods in seconds (13–110). The cause is not established (§6.5). **Recommended: no amplitude in this section** (D2).
- **Proposal (for a later go; nothing is built):** one panel. It shows the 144 thirty-minute windows of 14–16 Feb 2013 at IS26 as time spans, with 10 detection entries plotted by direction (with spread), a keyboard and pointer readout, and three distinct states: entry, no detection in this band, no data.
  - **Meaning (rev 2, GPT R1):** a span is the 30-minute aggregation window, not a claim that a signal lasted throughout it. A spread bar is the family-size-weighted dispersion of all detections in the window about the dominant-direction mean, not a measurement uncertainty. A spread is shown whenever the window holds two or more detections (`n_all` ≥ 2).
  - **Rounding (rev 2, GPT R2):** each field is rounded once, from the source value, to its display precision.
  - **Attribution:** only the 07:30 entry carries an attribution, marked **published**. Every other entry, including the 08:00 entry from a similar direction, is **"source not identified"**.
  - **Estimated sizes:** data ≈ 2.7 KB; module ≈ 14 KB; first open ≈ 17 KB (D9).
- **Decisions D1–D11 for Chad after GPT's review:** §10.

## 1. What was done, by evidence level

| Level | What |
|---|---|
| Documentation read | Master spec §7, the access-audit row "BGR infrasound products", the shared implementation contract and the chunk order.<br>Hupe et al. 2022 (ESSD 14, 4201–4230, CC BY 4.0): a summarising fetch was used for discovery only. Then §2.2 (processing), §3.3 (Q), **§4 Data products in full (time, wavefront, quality and station parameters, format, coverage)**, §5.1–5.2 (Beirut, Chelyabinsk) and §6 (data availability) were **read directly in the publisher's full-text HTML** in the browser pane.<br>Table 1 is not text in that HTML (an image or XLSX); the variable definitions come from §4 and from the file's own attributes.<br>BGR Geoportal landing (mb_lf DOI) and its metadata JSON. BGR README and MATLAB reader (retained). |
| Responses read | BGR metadata JSON (200).<br>HEAD on all four product ZIPs (200; sizes, Last-Modified, ETag, `Accept-Ranges: bytes`).<br>Directory listing (403: listing refused, files not blocked). |
| Bytes fetched | With Chad's download go: maw ZIP tail 65,536 B and central directory 119,676 B (both 206), then three members, 120,463 B including headers. **Total 305,675 B.**<br>Fetched in Chad's Chrome from a `download.bgr.de` page (09:44:08–09:44:48 UTC), saved to Downloads, copied to `_source-data/signals-infrasound/` (09:45:23 UTC). |
| Data parsed | The IS26 2013 file was parsed in full by `analyse_infrasound.py` (netCDF4 1.7.5.1, h5py 3.16.0) in the cloud workspace, from staged read-only copies.<br>Checked: identity (sha256; CRC-32 equal to the ZIP index), all metadata, the time axis, the `num` column order, `flag`, value ranges, the published entry and amplitude plausibility. |
| Derivative validated | A candidate display JSON for 14–16 Feb was generated **in memory only** for sizing: rev 1: 2,316 B minified, 605 B **zlib** (mislabelled "gzip" in rev 1; GPT measured 617 B gzip for those bytes), sha256 `4e801723…efac`. **Rev 2** (fields rounded once to display precision, spreads null at one detection, a `rounding` key): 2,621 B minified, 688 B zlib, 700 B gzip (level 9, mtime 0), sha256 `cfcfb583…9e81`. **Not written to the site; not a build.** |

## 2. Retained sample (Mac `_source-data/signals-infrasound/`)

| File | Bytes | Check | SHA-256 |
|---|---|---|---|
| `IS26_2013_maw_20-70mHz_30min.nc` | 997,890 | CRC-32 `f554a88d` = ZIP index | `91c90098159d585040b74cb14710ea299fcd8224cecf99b3d2f494fa71a00d30` |
| `README__BGR__bgrseis_bblf-ifsd.txt` | 4,045 | CRC-32 `27402db5` = ZIP index | `70231e05fd2d3839a54ef66b34d7dae55c2625df5c9fcf1ae8b96c1f3f721211` |
| `MATLAB_read_maw_products_netcdf.m` | 3,014 | CRC-32 `ce48d0f4` = ZIP index | `221caa3bb0c17913244269e1fe07d3d6b1616549d79eca1103d74893ff4d4a45` |
| `BGR_infrasound_maw_product.zip.central-directory.135610009-135729684.bin` | 119,676 | the provider's index, as fetched | `9bd8d30d13cea56123ce2fa420231576a167ff2d283ee423fda617cef84fae46` |
| `BGR_infrasound_maw_product.zip.tail.135664171-135729706.bin` | 65,536 | contains the end-of-central-directory record at offset 65,514 | `67b8e66b6ac2bf6bb6a2bf4ea86dc8f26030d147aae53dd306d989b6bcc26a85` |

- `SHA256SUMS` sits beside the files.
- The Downloads copies stay until close-out and go after a byte comparison.
- **Not acquired:**
  - whole ZIPs, and any other member (957 other current `.nc` files, 32 archived);
  - the mb_lf, mb_hf and hf products;
  - CTBTO raw waveforms (§3).

## 3. Source, version and access (checked 4 Dec 2026)

- **Dataset:** "Very low frequency ('maw') data products of the International Monitoring System's infrasound stations", BGR, DOI `10.25928/bgrseis_bblf-ifsd`. It is one of four products:
  - maw: 0.02–0.07 Hz, 30 min
  - mb_lf: 0.15–0.35 Hz, 15 min
  - mb_hf: 0.45–0.65 Hz, 15 min
  - hf: 1–3 Hz, 5 min
- **Geoportal record:** for mb_lf, issued 08.11.2021, modified 25.11.2025, "open data". Its metadata access constraint is INSPIRE "noLimitations". The maw Geoportal page was opened by neither Claude nor GPT (GPT reports the application yielded no readable metadata); its README and in-file licence carry the same terms.
- **maw-specific catalogue record (read directly by GPT, review of rev 1):** the Lower Saxony NUMIS record `2c6e73de-ddf2-45bf-b049-aa127bd27769` (metadata supplied from BGR's GeoDaK catalogue) names the maw DOI, CC BY 4.0, both required citations, unrestricted public access and a dataset revision of 25 November 2025. Its 98.0 MB download label is stale against the measured ZIP size (135,729,707 B) and is not used. Credit to GPT for this read.
- **Download:** `https://download.bgr.de/bgr/geophysik/Infrasound_maw_product/netCDF/BGR_infrasound_maw_product.zip`.
  - 135,729,707 B; Last-Modified Mon, 24 Nov 2025 11:54:28 GMT; ETag `"0322016395ddc1:0"`; `Accept-Ranges: bytes`.
  - No login, cookie or key was needed.
  - The cloud workspace and the Mac shell cannot reach `download.bgr.de` (proxy allowlists). The browser pane and Chad's Chrome can.
- **ZIP contents (central directory, 1,018 entries, not ZIP64):**
  - yearly folders 2003–2024 with 960 current `.nc` files for 53 stations, among them **IS47 (South Africa)**;
  - `archived/v1.0/` with 32 superseded files (IS07, IS14, IS31, IS32, IS56);
  - the README and the MATLAB reader.
  - **IS26 2013 has not been superseded.** Its file says `product_version` 1.0 and `date_created` 20211201T131956, which matches the paper.
- **Version history (README change log):**
  - 2021 products added 3 Feb 2023;
  - archive folder introduced 3 Feb 2023;
  - IS56 2006 Q fix;
  - 2022 added 9 Aug 2023;
  - sensitivity corrections for IS07, IS14, IS31 and IS32, 9 Aug 2023;
  - **2023 and 2024 added 25 Nov 2025.**
  - None touches IS26.
- **Raw waveforms:** not openly available. Access goes through the CTBTO vDEC, needs an approved project and generally an organisational contract, and carries an embargo of at least three months (paper §6, §7). **No application is proposed.**

## 4. Rights, attribution and citation

- **Licence:** CC BY 4.0. It is stated in BGR's metadata use constraint, in the README and in the file's `license` attribute.
- **Required citation (README, metadata):**
  - cite the product DOI **and** the accompanying paper;
  - make clear which station(s), period and version are used.
- **Proposed credit line:** "Infrasound detection summaries: Hupe, P., Ceranna, L., Le Pichon, A., Matoza, R. S., Mialle, P., Very low frequency data products of the International Monitoring System's infrasound stations, BGR, doi:10.25928/bgrseis_bblf-ifsd (station IS26, 2013, v1.0), CC BY 4.0; method: Hupe et al. (2022), ESSD 14, 4201–4230, doi:10.5194/essd-14-4201-2022. Mother Earth selected one station and three days, kept the listed fields and rounded them to the stated display precision; no other change."
- **The paper:** CC BY 4.0. Nothing from it is reproduced on the page beyond the cited published numbers and short paraphrase.
- Source data and derivative are kept distinct: the source file's SHA-256 and CRC-32 identify the BGR bytes; the derivative carries its own hash.
- **Hosting:** a small derivative under CC BY 4.0 with attribution is permitted. No fees, quotas or embargo apply to these products.
- **REGISTER entry:** due at the RC, as in earlier sections. Commercial standing: "with attribution".

## 5. What the measurements are (paper §2.2, §3.3, §4; file attributes)

- **Processing:** BGR runs PMCC array processing (v5.7.4 per the file) over continuous IMS array data. It uses 26 one-third-octave bands from 0.01 to about 4 Hz, windows from 600 to about 23 s, and 90 % overlap. Detections ("families" of pixels) form broadband detection lists.
- **A product entry** summarises, for one window, the detections from the **dominant arrival direction** (selected by accumulated family size; no amplitude ranking):
  - Family sizes are stacked per 1° of back azimuth.
  - The maximum sets the dominant direction.
  - Detections within **±5°** of it are averaged, weighted by family size.
  - Standard deviations are the family-size-weighted dispersion of **all** detections in the window about that dominant-direction mean, so the spread can exceed ±5°. They describe how scattered the detections were, **not** a confidence interval, measurement error or source-location uncertainty (GPT R1). With one detection in the window (`n_all` = 1) the stored spread is 0 and means "not available".
- **Product membership** goes by each detection's **mean frequency**. A family's minimum and maximum frequencies are not a criterion and can lie outside 0.02–0.07 Hz.
- **Time:** each label is the **end** of its window. Paper §4.1.1: the label summarises all detections "since the last nominal time step".
  - The file's `time` runs from `20130101T003000` to `20140101T000000`: 17,520 steps of 1,800 s.
  - `time_p` lists the 1,029 labels with an entry.
  - The `time` attribute's `valid_min` reads `20130101T000000`, although the first label is 00:30. This is an attribute nit with no effect on the values.
- **Variables used and their stated units:**

| Variable | Meaning (file `long_name`) | Units | Proposed use |
|---|---|---|---|
| `azim` | station back-azimuth [mean, std]; comment "back-azimuth clockwise from north (0°)" | ° | direction and its spread |
| `freq` | centre frequency [mean, std] | Hz | frequency and spread |
| `vapp` | apparent velocity [mean, std] | m/s | readout (horizontal trace speed across the array) |
| `t_dur` | signal duration [sum] | s | readout: total duration of the dominant detections |
| `num` | number of detections [with the dominant azimuth ±5° \| within the time window] | — | readout counts; defines the "entry" state |
| `Q` | quality parameter [max], 0–1 | — | readout number; no threshold (§6.4) |
| `sens` | array size \| maximum number of sensors contributing to the dominant detections (not necessarily every sensor throughout the window) | — | readout |
| `flag` | 1 all sensors; 2 fewer but ≥ 3; 3 fewer than 3, no detection possible | — | the "no data" state |
| `lat`, `lon`, `elev` | station position, rounded to 0.01° | °, m | station text |
| `a_rms`, `a_p2p`, `p_max`, `f_size`, `corr`, `fish` | amplitudes, period at maximum amplitude, family size, correlation, Fisher ratio | Pa, s, — | **not shown** (D2) |

## 6. What the file contains (all from `infrasound-assessment-results.json`)

### 6.1 Identity and structure
- netCDF-4 classic model (HDF5); dimensions `N_time` 17,520 and `N_avail` 1,029. No NaN in any variable.
- **Station:** 48.85° N, 13.71° E, 1,110 m; array size 5 all year.

### 6.2 The published entry (D5)
- **Published values:** Hupe et al. (2022) §5.2: "for IS26 at 07:30 UTC from 54.8° (standard deviation 1.7°), with the total duration of five detections being 585 s and Q = 0.94". Period at maximum amplitude 18.6 and 30 s, mean 24.8 s.
- **The file**, matching the paper's stated values except the mean period:
  - `azim` 54.7564 / 1.7059°;
  - `t_dur` 585.0 s;
  - `num` 5 and 5;
  - `Q` 0.9388;
  - `p_max` mean, minimum and maximum 24.8728 / 18.6 / 30.0 s;
  - also `freq` 0.0662 Hz (SD 0.0023), `vapp` 331.1 m/s (SD 3.5), `sens` 5 and 5, `flag` 1.
- **Period discrepancy (rev 2 wording):** the file's `p_max` mean is 24.87276302851524 s; the paper prints 24.8 s. Truncation reproduces the printed figure, but the authors' reason is not verified. It does not affect the proposal: the period at maximum amplitude is not displayed.
- **What is published and what is not:** the attribution to the Chelyabinsk fireball (15 Feb 2013; the paper places the impact at about 03:20 UTC) is **the paper's**, made for this one entry. The paper does **not** attribute the 08:00 entry (46.6° ± 6.4°, 1 of 2 detections). Mother Earth must not either.

### 6.3 The `num` columns and `flag`
- **The paper's text and the file's attribute disagree on column order:**
  - Paper §4.1.3: the first column counts detections per window, the second those with the dominant azimuth.
  - File attribute: [dominant ±5° | within the window].
- **The data settles it:** column 2 ≥ column 1 at every step, and not the reverse. So **column 1 is the dominant-direction count and column 2 the window count**, as the attribute says. Both are positive at exactly the 1,029 `time_p` labels.
- **`flag` across 2013:** value 1 at 17,376 steps and value 3 at 144 (no value 2). No entry exists where `flag` is 3.
- The attribute calls `flag` "daily availability". It is stored per step and changes within 8 and 11 March 2013. Treat it as per step, as stored.

### 6.4 Q
- **Definition (§3.3):** the mean of the frequency-weighted correlation and the contributing-sensor ratio, times the Fisher ratio relative to the available sensors, capped at 1.
- BGR deliberately sets **no threshold**: a low Q can have many causes, and an anomaly may affect only some parameters.
- In 2013, Q runs from 0.128 to 0.983.
- **Proposal:** show Q as a number with that definition. No filtering or colour ranking that implies good versus bad (D6).

### 6.5 Peak-to-peak amplitude anomaly (not resolved)
- **The ratio `a_p2p` / max `a_rms`** is 0–2 in 1 row, 2–5 in 854, 5–10 in 17, 10–50 in 0, and **> 50 in 157 rows** (15 %).
- **Of the 157:** 152 have `a_p2p` in 13–110, and 53 equal one of the row's `p_max` values exactly. For example, 12 Feb 2013 14:30 has `a_p2p` 128.1 with `p_max` 128.1 / 128.1 / 128.1 and RMS 0.004 Pa.
- **The other rows** run from 0.0042 to 2.214 Pa. The published entry's ratio is 3.34 (0.388 Pa).
- **Reading:** this looks like a period written into the amplitude field in some rows, but **the cause is not established**. Mother Earth cannot tell which rows are right without the detection lists.
- **Consequences:**
  - no amplitude is shown (D2);
  - the builder must not carry `a_p2p` at all;
  - this is recorded for GPT.
- **No correspondence with BGR** is proposed. Raising it with BGR is Chad's call.

### 6.6 The candidate window: 14–16 Feb 2013
- **Labels:** 14 Feb 00:30 to 17 Feb 00:00 UTC, so 144 windows covering 14 Feb 00:00 to 17 Feb 00:00; all `flag` 1; **10 entries**.
- **Entries** (label, back azimuth ± spread, centre frequency, Q, detections dominant/all):

| Label (UTC, window end) | Back azimuth | Freq (Hz) | Q | num | Attribution |
|---|---|---|---|---|---|
| 14 Feb 06:30 | 305.2° ± 0.0 | 0.0692 | 0.49 | 1/1 | not identified |
| 14 Feb 07:00 | 303.1° ± 0.0 | 0.0681 | 0.50 | 1/1 | not identified |
| 15 Feb 04:00 | 286.9° ± 0.0 | 0.0553 | 0.49 | 1/1 | not identified |
| **15 Feb 07:30** | **54.8° ± 1.7** | 0.0662 | 0.94 | 5/5 | **published: Chelyabinsk fireball (Hupe et al. 2022 §5.2)** |
| 15 Feb 08:00 | 46.6° ± 6.4 | 0.0647 | 0.68 | 1/2 | not identified |
| 15 Feb 16:30 | 309.3° ± 0.0 | 0.0688 | 0.61 | 1/1 | not identified |
| 16 Feb 20:00 | 158.6° ± 23.0 | 0.0588 | 0.61 | 1/2 | not identified |
| 16 Feb 20:30 | 153.4° ± 0.0 | 0.0476 | 0.75 | 1/1 | not identified |
| 16 Feb 21:30 | 152.8° ± 0.0 | 0.0506 | 0.63 | 1/1 | not identified |
| 16 Feb 22:30 | 143.1° ± 0.0 | 0.0349 | 0.60 | 1/1 | not identified |

- A "± 0.0" spread in this assessment table means only one detection was in the window (`n_all` = 1). It is not a measurement of zero uncertainty, and the display shows "spread not available (one detection)" instead (§8.1).
- **Window states (rev 2):** 144 windows: 10 with an entry, 134 without an entry ("no detection in this band"), 0 without data (`flag` 3).
- **Values at display precision (rev 2, GPT R2; `infrasound-assessment-results-rev2.json`)**, each rounded once from the source value (half away from zero). Spreads appear whenever `n_all` ≥ 2. The period is computed by Mother Earth as 1 / source centre frequency, then rounded once, and is labelled as computed:

| Window end (UTC) | Direction | Spread | Freq (Hz) | Spread (Hz) | Speed (m/s) | Spread (m/s) | Duration (s) | Q | Period (s, computed) | Dominant/all |
|---|---|---|---|---|---|---|---|---|---|---|
| 14 Feb 06:30 | 305.2° | not available | 0.069 | not available | 451 | not available | 124 | 0.49 | 14 | 1/1 |
| 14 Feb 07:00 | 303.1° | not available | 0.068 | not available | 444 | not available | 229 | 0.50 | 15 | 1/1 |
| 15 Feb 04:00 | 286.9° | not available | 0.055 | not available | 476 | not available | 214 | 0.49 | 18 | 1/1 |
| 15 Feb 07:30 | 54.8° | 1.7° | 0.066 | 0.002 | 331 | 4 | 585 | 0.94 | 15 | 5/5 |
| 15 Feb 08:00 | 46.6° | 6.4° | 0.065 | below 0.001 | 341 | 2 | 167 | 0.68 | 15 | 1/2 |
| 15 Feb 16:30 | 309.3° | not available | 0.069 | not available | 476 | not available | 101 | 0.61 | 15 | 1/1 |
| 16 Feb 20:00 | 158.6° | 23.0° | 0.059 | 0.003 | 457 | below 1 | 209 | 0.61 | 17 | 1/2 |
| 16 Feb 20:30 | 153.4° | not available | 0.048 | not available | 491 | not available | 216 | 0.75 | 21 | 1/1 |
| 16 Feb 21:30 | 152.8° | not available | 0.051 | not available | 498 | not available | 135 | 0.63 | 20 | 1/1 |
| 16 Feb 22:30 | 143.1° | not available | 0.035 | not available | 454 | not available | 171 | 0.60 | 29 | 1/1 |

- **Acceptance examples:**
  - **15 Feb 08:00:** dominant/all 1/2; its 6.4° spread stays visible; no attribution.
  - **16 Feb 20:30:** source speed 491.45829 m/s displays **491**. Pre-rounding to 491.5 and then applying JavaScript `Math.round` would give 492 (GPT's case).
  - The premature-rounding control in the script finds four such cases in this window: that speed, two computed periods (14 Feb 06:30: 14.455 s → 14, not 15; 15 Feb 08:00: 15.455 s → 15, not 16) and one duration (14 Feb 07:00: 229.4999999999975 s → 229, not 230).
  - The duration is rounded from the stored value as it stands. No "presumed exact" value is substituted for near-half source values.
- No source value falls exactly on a half step at these precisions (`exact_ties_at_display_precision` is empty).
- A spread that rounds to zero with two or more detections (15 Feb 08:00 frequency, 16 Feb 20:00 speed) is a dispersion below half the display step, not a physical zero. **Both the static table (above, rev 2.1) and the readout** show it as "below 0.001 Hz" and "below 1 m/s". This condition stays distinct from a null spread at one detection ("spread not available").
- **Entries per day, 10–18 Feb:** 14, 0, 3, 8, 2, 4, 4, 4, 21. Wider windows remain possible (D1).

## 7. Delivery costs (measured or estimated)

- **Source acquisition:** 305,675 B over about 40 s of fetches in Chad's Chrome. A whole-ZIP route would be 135.7 MB for maw, or up to 1.53 GB for the others.
- **Candidate data file:** rev 2 sizing derivative 2,621 B minified, 688 B zlib, 700 B gzip (rev 1: 2,316 B, 605 B zlib, labelled "gzip" in error; GPT: 617 B gzip). The build adds integrity fields and wording keys; estimated ≤ 3,000 B.
- **Module:** estimated ≈ 14,000 B. Section 8's comparable chart module is 13,195 B, and there is no audio, map library or WebGL.
- **First open:** ≈ 17,000 B in 2 requests.
- **Static `signals.html` growth:** estimated ≤ 7,000 B (catalogue entry, panel shell, static table, wording).
- **Runtime:** no collector, no hub route, no polling. It is a pinned historical sample.
- **Maintenance:** check the Geoportal "Modified" date and the ZIP's Last-Modified before freezing any candidate. Proposed cadence: at each release touching section 7, and every 6 months. Keep the last-checked date in REGISTER.

## 8. Display contract (proposal)

### 8.1 What is shown (recommended D1, D3, D4, D5)
- **Title and framing:** "Infrasound: three days of detections at one station".
  - **Intro:** "Infrasound is sound in the air below the range of human hearing. An array of five microbarometers in Germany detects coherent infrasound arriving from many directions. For each half hour, this record summarises the detections between 0.02 and 0.07 Hz that arrived from the dominant direction (the direction with the most detected signal, not the loudest). It is a historical record from February 2013, not a live feed, and not a recording you can play."
- **Chart:** time from 14 Feb 00:00 to 17 Feb 00:00 UTC, against back azimuth on a fixed 0–360° axis with N, E, S, W ticks.
  - Each entry is drawn **as a 30-minute span ending at its label** (D3), at its mean direction. The span is the **aggregation window**, not a claim that a signal lasted the whole half hour. The summed duration of the dominant detections is a separate readout value (GPT R1).
  - A vertical **spread bar** shows the family-size-weighted dispersion of all detections in the window about the dominant-direction mean. It is drawn whenever the window holds two or more detections (`n_all` ≥ 2), even when the dominant count is 1 (15 Feb 08:00: 1/2, 6.4°). It is **not** a confidence interval, measurement error or source-location uncertainty, and the caption says so: "Bars show how scattered the detections in the half hour were, not an error range."
  - Windows with no entry are not drawn. A thin strip under the chart shows the three states (D7).
  - No lines join entries, and nothing is interpolated.
- **Readout (keyboard and pointer):**
  - window ("15 Feb 2013, 07:00–07:30 UTC");
  - arrived from 54.8° (north-east), spread 1.7°;
  - centre frequency 0.066 Hz (period 15 s, computed by Mother Earth from the source frequency);
  - apparent speed 331 m/s; total duration 585 s;
  - detections from the dominant direction 5, in the window 5; Q 0.94 (the window's maximum); up to 5 of 5 sensors contributed to the dominant detections;
  - attribution.
  - With one detection in the window (`n_all` = 1): "spread not available (one detection)". With two or more detections and a dispersion below half the display step: "below 0.1°", "below 0.001 Hz" or "below 1 m/s", never zero.
  - For a window without an entry: "no detection in this band" or "no data (fewer than three sensors)".
  - Precision: direction 0.1°, frequency 0.001 Hz, speed 1 m/s, duration 1 s, Q 0.01, computed period 1 s. **Each value is rounded once, in the builder, from the source value (round half away from zero).** The page shows the stored value at exactly its stored number of decimals and never rounds again (GPT R2).
- **Compass (D4):** a small static SVG rose for the selected entry. One arrow points **from** the arrival direction **to** the station, with the caption "Direction the signal arrived from at the station. The arrival bearing alone does not determine the source or its distance." (rev 2: no implied straight line to a source; propagation and refraction can alter the arrival direction.)
  - No map in this chunk. The station is given as text: "IS26, Freyung, Germany, 48.85° N 13.71° E (rounded), 1,110 m".
- **Static table** (works without the module): the 10 entries at display precision as in §6.6 (rev 2 table), plus the three-state counts (10 / 134 / 0).
- **Required wording:**
  - "Each point is a summary of detections, not a sound recording. There is nothing here to listen to."
  - "Direction is the bearing at which the infrasound arrived at the station. Winds and temperature layers bend its path, so the arrival bearing alone does not determine the source or its distance."
  - "Only one entry here has a published source. Everything else is unattributed: infrasound has many sources (ocean storms, weather, volcanoes, industry, explosions, meteors), and the direction alone does not tell them apart."
  - On the 07:30 entry: "Published attribution: arrival from the Chelyabinsk fireball of 15 February 2013, about 3,280 km away (Hupe et al. 2022)."
- **Not shown:**
  - amplitude, peak-to-peak, period at maximum amplitude, family size, correlation, Fisher ratio (D2);
  - the other three products;
  - any audio or sonification;
  - any map, great-circle line or source location;
  - any automatic event label.

### 8.2 Separation rules
- The page never calls these entries a waveform, spectrum, spectrogram or recording.
- The section 4–6 player is not offered here.
- The section stays distinct from section 6 (seismic: ground motion) and section 3 (ocean swell: water surface). There are no shared colours or axes suggesting the same quantity.
- The microbarom bands and their ocean source are mentioned only as an explanation, never as an attribution of any entry.

### 8.3 Data, loading and failure contract (the accepted section 2 / section 8 pattern)
- **One data file** `assets/signals/infrasound/is26-2013-02-14-16-maw.json` (name proposed). The module carries its sha256 and byte length and is SRI-pinned in `signals.html`.
- **Checks in order:** size before parse; then the hash; then parse. A mismatch, overrun or parse error is terminal: "Infrasound data failed its integrity check; nothing is drawn." No retry loop.
- **Schema checks:**
  - fixed `schema` string; `label_basis` exactly "end of 30-min window, UTC";
  - `first_label` `20130214T003000` and `last_label` `20130217T000000`;
  - exactly 144 `flag` values in {1, 2, 3};
  - entries strictly increasing, each at a label within the window, and each with `flag` 1 or 2;
  - back azimuth in [0, 360); frequency in [0.02, 0.07]; speed in [300, 500]; Q in [0, 1]; counts with dominant ≤ all;
  - exactly one entry with `attribution` "published", at `20130215T073000`; every other entry "unresolved";
  - **rounding (rev 2):** a `rounding` key naming the rule and the steps; every numeric field an exact multiple of its step (direction and spread 0.1, frequency and spread 0.001, speed and spread 1, duration 1, Q 0.01, computed period 1); spreads `null` exactly where `n_all` = 1.
- **Lifecycle:** the complete section 2 / section 8 contract (nothing loads until Open; generation token; one 15 s deadline; leave, close and `pagehide` invalidate it).
- **The builder** reads the retained `.nc` file and enforces its SHA-256 and the provider's CRC-32. It reads only the needed variables, **never `a_p2p`, `a_rms` or `p_max`**, and fails if its own output breaks any check above.
- **Rounding contract (rev 2, GPT R2):** the builder rounds each field **once**, from the source float's shortest decimal form, half away from zero, to the step above (as `analyse_infrasound.py` rev 2 does). The module formats each stored value with exactly its step's number of decimals, which cannot change it, and never calls `Math.round` or `toFixed` at a coarser precision. No intermediate precision is stored. No tolerance policy is needed for these ten entries: there are no exact ties and the near-half duration is rounded as stored (§6.6).

### 8.4 Validation set for the later build
- The published entry reproduced from the file: 54.8°, 1.7°, 585 s, 5/5, Q 0.94.
- Every entry equal to the file at display precision: the static table and the interactive readout both checked against **direct source-derived expectations** for all ten entries (the §6.6 rev 2 table), not against the derivative alone.
- Rounding: 16 Feb 20:30 speed shows 491; a deliberate premature-rounding break (store 0.1 m/s, round again in the page) must fail on it (492), and on the 14 Feb 07:00 duration (230), the 14 Feb 06:30 and 15 Feb 08:00 computed periods (15, 16).
- Spread availability: 15 Feb 08:00 (1/2) shows 6.4°; single-detection windows show "spread not available (one detection)"; the sub-step spreads (15 Feb 08:00 frequency, 16 Feb 20:00 speed) show "below …", never 0. A break that keys spread availability on `n_dom` instead of `n_all` must fail on 08:00.
- Quantised values are validated as decimals (for example, each value times the step's inverse within 1e-9 of an integer, or a string check), not by exact binary floating-point remainder equality (GPT rev 2 recheck).
- Meaning: the chart caption and the static explanation carry the window-span and dispersion wording of §8.1; a break that removes either must fail.
- The `num` column order pinned, with a break test that swaps the columns.
- Gap states: a deliberate-break `flag` 3 fixture must show "no data", never "no detection".
- Attribution: break tests that add an attribution to the 08:00 entry or remove it from 07:30.
- Time: a break test that plots at the label start instead of the window end.
- No audio element or player call in the section.
- Text and table usable without the module.

### 8.5 Caps (D9, estimates)
- data ≤ 3,000 B; module ≤ 14,000 B (estimate); first open ≤ 17,000 B; static `signals.html` growth ≤ 7,000 B (estimate, disclosed if exceeded, as in section 8).

## 9. Bounded build proposal (for a later go; nothing is authorised)
- **Branch preview** `signals-infrasound-ui`, page only:
  - `signals.html`: catalogue entry 7 live, plus the panel;
  - `sources.html`: `#signals-infrasound`;
  - new `signals-infrasound.js` and `assets/signals/infrasound/` (data + `SOURCE.json`);
  - `phase1/signals/build_infrasound.py` and its test;
  - the `phase1/signals-infrasound-ui.test.cjs` suite;
  - the shared catalogue pins (1e/1c) extended as before;
  - REGISTER and `release_manifest.mjs` coverage at the RC.
- **Tests, chosen per the standing rule:**
  - the new section suite with deliberate breaks;
  - the builder tests;
  - the shared Signals suites touched by the catalogue change;
  - the existing section 5 test 19b stays a disclosed historical gate.
  - No Animals checks (Animals is untouched) and no pin extensions.
- No hub change, collector or new acquisition. Production only on Chad's own Approve line naming the exact candidate.

## 10. Decisions for Chad (after GPT's review)

| # | Decision | Recommended | Alternatives |
|---|---|---|---|
| D1 | Product, station, interval | maw, IS26, 14–16 Feb 2013 (144 windows, 10 entries, one published entry) | 15 Feb only (48 windows, 4 entries); 10–18 Feb (60 entries, larger file); another station later as a separate proposal (e.g. IS47 South Africa, no published entry identified) |
| D2 | Parameters shown | direction ± spread, centre frequency, apparent speed, total duration, counts, Q, sensors; **no amplitude** (§6.5), no period at maximum amplitude, no correlation or Fisher ratio | add RMS amplitude only (its values look plausible, but §6.5 leaves the amplitude fields unresolved) |
| D3 | Time drawing | each entry as a span ending at its label (the label is the window end) | a point at the label with a caption |
| D4 | Direction display | time-versus-direction chart plus a small compass for the selected entry; station as text; no map | add a station locator on a static map (more bytes, later) |
| D5 | Attribution | only 07:30 "published (Hupe et al. 2022 §5.2)"; everything else "source not identified", including 08:00 | none at all (plain record) |
| D6 | Q | number with its definition; no threshold, filter or colour ranking | show only entries above a Q threshold (BGR sets none; not recommended) |
| D7 | States | three: entry; no detection in this band (`flag` 1/2, `num` 0); no data (`flag` 3) | two states (hides no-data) |
| D8 | Audio | none; no sonification (summaries, not a recording) | — |
| D9 | Caps | data ≤ 3,000 B, module ≤ 14,000 B est., first open ≤ 17,000 B, static growth ≤ 7,000 B est. | — |
| D10 | Later work | 2023–2024 years, other products and other stations as separate proposals; no CTBTO/vDEC route | — |
| D11 | Review cadence | recheck the Geoportal Modified date and ZIP Last-Modified at each release, and every 6 months | yearly |

## 11. Open items and limits
- **Peak-to-peak amplitude anomaly (§6.5):** not resolved; reproduced independently by GPT. A period written into the amplitude field is a hypothesis only. Amplitude is excluded. Nothing follows from these checks about the validity of the other parameters. No BGR contact without Chad.
- **Paper versus file:** the `num` column order differs. The file attribute is supported by the data (§6.3) and adopted. The `flag` "daily" wording is treated as per step, as stored. The `time` `valid_min` attribute reads 00:00 while the first label is 00:30. The azimuth comment carries a mis-encoded degree sign (`Â°`). Paper Table 1 was not readable as text. The `num` correction applies to this pinned file only; it is not generalised to uninspected products or files.
- **Station coordinates** are rounded to 0.01° by the provider.
- **Detection only:** an entry exists where PMCC detected coherent signals at this array. Absence means "no detection in this band", not silence, and depends on noise, wind and propagation conditions (paper §4.3: maw coverage is low at most stations).
- **The published attribution** rests on the paper's own analysis, not on Mother Earth's. Other publications on the event (Le Pichon et al. 2013, cited by the paper) were not read.
- **Source checks:** the maw Geoportal page was opened by neither reviewer with readable metadata. The maw-specific rights now rest on the retained README, the file's `license` attribute and the government NUMIS catalogue record GPT read directly (§3).
- **GPT's independent checks** (review of rev 1) reproduced the index, CRCs, time axis, window counts, `num` order, amplitude histogram and the published entry with its own restricted HDF5 reader. They did not re-fetch the ranges or validate the PMCC pipeline.
- **Not tested:** real phones, Safari, screen readers and slow networks. These come at the build, as in earlier sections.

## 12. Sources
- Master spec §7: `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.
- Hupe, P., Ceranna, L., Le Pichon, A., Matoza, R. S., Mialle, P. (2022): International Monitoring System infrasound data products for atmospheric studies and civilian applications, Earth Syst. Sci. Data 14, 4201–4230, https://doi.org/10.5194/essd-14-4201-2022 (CC BY 4.0). Full text: https://essd.copernicus.org/articles/14/4201/2022/essd-14-4201-2022.html
- Hupe et al. (2021): Very low frequency data products of the IMS infrasound stations, BGR, https://doi.org/10.25928/bgrseis_bblf-ifsd (CC BY 4.0).
- BGR Geoportal: https://geoportal.bgr.de/ (metadata record 631a56af-24ca-4b15-8c86-538f618fa677 for mb_lf).
- maw catalogue record (NUMIS, read by GPT): https://numis.niedersachsen.de/trefferanzeige?docuuid=2c6e73de-ddf2-45bf-b049-aa127bd27769
- CTBTO vDEC: https://www.ctbto.org/resources/for-researchers-experts/vdec (not used).

## 13. Changes
- Rev 1 (4 Dec 2026, `937ca38`): first assessment for GPT's independent review.
- Rev 2 (4 Dec 2026): answers GPT's review of rev 1. R1: "strongest detections" replaced by detections from the dominant arrival direction; aggregation-window spans and dispersion (not uncertainty) spread bars defined, with spread availability keyed on `n_all` (15 Feb 08:00 1/2 keeps 6.4°). R2: one rounding step from source (half away from zero), the display-precision table, the premature-rounding control (four cases, including the 16 Feb 20:30 speed 491 not 492), and the rounding contract and checks; the credit line no longer says values were unchanged. Record corrections: the 24.8 s period is a discrepancy of unverified cause; 605 B was zlib (rev 2 measures gzip); the maw-specific NUMIS record GPT read is added and the Geoportal statement corrected; direction wording no longer implies a source line; the `sens` meaning is stated. Script rev 2 and `infrasound-assessment-results-rev2.json`: every source-derived section is identical to rev 1. No new source bytes.
- Rev 2.1 (4 Dec 2026): GPT's focused recheck of rev 2 (`1b0451e`): **PASS, R1 and R2 closed** (269 assertions; derivative reproduced byte for byte). Filed unchanged: `reviews/2026-12-04-signals-section7-assessment-rev2-recheck-gpt.md` (`e30130f0…bb0d`). GPT reports its evidence zip could not be finalised after its workspace disconnected; none is filed. Nonblocking tidy applied: the §6.6 table shows "below 0.001" and "below 1" for the two sub-step spreads; §8.4 adds decimal validation of quantised values.
