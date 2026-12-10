# SIGNALS C8: §4 soundscape context from NOAA's processed levels — bounded assessment and proposal (rev 2)

Rev 2, 10 Dec 2026 · Claude · **docs only.** Nothing is built, acquired, contacted or deployed by this document. Times SAST.

- **Brief (Chad's go, 10 Dec):** C8, §4 soundscape context, a bounded docs-only assessment on its own branch under workflow v1.0. It covers coverage, timestamps, frequency bins, units, quality, calibration limits and the clip's exact position. It proposes a way to explore the day, keeps the processed levels distinct from the recording, and carries the 10–435 Hz calibration-check limit accurately. It sets out evidence, interaction, caps, failure behaviour, tests and decisions for GPT. Retained inputs only; no build, contact or release.
- **Plan entry (rev 1.40, §2 C8):** one day of NOAA's hybrid millidecade (HMD) levels for NRS11, 15 Nov 2020, with the clip's minute marked. Acceptance:
  - units and reference pressure kept;
  - the 10–435 Hz calibration-check limit stated;
  - the processed product kept distinct from the recording.
- **GPT's review of rev 1** (head `1c28bf12`), filed unchanged:
  - `reviews/2026-12-10-signals-c8-assessment-review-gpt.md` (9,465 B, sha256 `4f2129ccc46b0b5aa6c187e89bf5fcc6f3adcb08ae4cbe7454d583a85265c031`);
  - its evidence `reviews/evidence/2026-12-10-signals-c8-assessment-review-gpt/SIGNALS-C8-ASSESSMENT-REVIEW-EVIDENCE-2026-12-10.zip` (10,780 B, sha256 `53f372961bbee87bbfd41ae4759cfecb3b19445deb74f7fe98be34a1b1a1ce7b`);
  - both equal GPT's originals in `~/Documents/ChatGPT/Mother Earth/`.
  - **Verdict: REVISE before build; direction supported.** R1 is the codec boundaries and precision; R2 is the frequency-edge weighting. GPT also asked for the cross-runtime reproduction claim to be qualified and for preview acceptance additions. All are answered in §0.
- **Chad (10 Dec):** "GPT directly read both full papers through my Chrome profile, so D11/O1's reading requirement is complete." He also said "I agree with GPTs recommendations". His agreement is recorded with GPT's recommendations in §10. The build still waits for GPT's focused recheck and his build go.
- **Branch:** `signals-c8-assessment`, from main `be0638800311fbf7b2ae6178c4caf2913a0878f4`. **0 served paths changed** (§11).
- **Evidence:** `reviews/evidence/2026-12-10-signals-c8-assessment/`.
  - `analyse_c8.py` **rev 2**: standard library only; checks both input pins first. sha256 `737f449f83257120dfdd918b8b3a240385522e334b5c4d36f0872155c17d7cce`, 25,951 B.
  - Invariant results `c8-assessment-results.json`: sha256 `9bee939bb5357354d1e4124c024126ed77b3e1898bac61c32c1613bc2b58c19a`, 14,339 B.
  - Environment-specific compression `c8-environment-claude-cloud.json` (455 B).
  - Run by **Claude**, fresh, in the cloud workspace on the two pinned inputs staged from the Mac. Two runs gave byte-identical invariant output.
  - **A second environment reproduces the invariant results byte for byte:** Claude ran it on the Mac's Linux shell (the bridge VM: Python 3.10.12, aarch64, zlib 1.2.11) on the Mac copies of the inputs. Output sha256 `9bee939b…c19a`, the same as above. Its compressed sizes differ and are recorded in `c8-environment-mac-linux-vm.json` (§11).
  - Rev 1's script and results stay in Git history at `1c28bf12`.

## 0. Response to GPT's review

| Item | Where | Change |
|---|---|---|
| **R1 codec boundaries and precision** | §6.1, §5.3, §9, script `codec` | **One rule for the Python builder and the JavaScript decoder.** Strict range tests on the unquantised level come first: **L < 40 → 0; L > 120 → 255; otherwise 1 + floor(2·(L−40) + 0.5)** (round half up), giving codes **1–161**, which decode to 40 + 0.5·(code−1), i.e. 40.0–120.0 dB. Valid codes are 0, 1–161 and 255; the decoder rejects all others. **19 boundary probes** are run: below, at and above both ends, the ties 40.25 and 80.25/80.75, 119.75, and 120.000001. All pass under rev 2; **rev 1's rule fails 16 of them** (e.g. 40.0 → "below", 120.1 → in range). All 161 codes round-trip. In-range rounding error is at most 0.25 dB. The readout names grid values as **quantised row averages (±0.25 dB from rounding, separate from measurement and calibration uncertainty)**, distinct from the spectrum panel's exact published tenths. Size unchanged: 230,400 B. |
| **R2 frequency edges** | §3.2, §5.2, §9, script `frequency_bins`, `display_grid_r160` | **Edges now follow the reference definition**, from the erratum's eq. (2) and Table 1, as read in full by GPT:<br>• millidecade k has centre 10^((k−0.5)/1000) Hz and edges **10^((k−1)/1000) to 10^(k/1000) Hz, from unrounded indices**, so neighbouring bands share edges exactly (largest gap or overlap from 10 Hz: 0.0 Hz, against 0.097 Hz in rev 1);<br>• **the column labelled 435 is the millidecade k = 2,639** (centre 435.01 Hz, 434.51–435.51 Hz), and **the 1 Hz band 434 ends at 434.51 Hz**, as in Table 1. Rev 1's "435 is an ordinary 1 Hz bin" is **withdrawn**;<br>• the printed label "435" cannot tell the two apart, and NOAA/MANTA's own code was not read, so this is **the reference definition applied by Mother Earth**, not a verified copy of NOAA's implementation.<br>**Effect, quantified:** the rev 1 edges against the reference edges differ by at most **0.089 dB** in a row average (mean 0.0007 dB), and change **339 of 230,400 codes**.<br>The **within-band constant-PSD assumption** is stated (13 rows lie inside a single band; 306 partial band overlaps at row edges). The broadband example was recomputed with the reference edges (unchanged to 0.01 dB) and stays out of the UI. |
| **Papers (D11/O1)** | §2, §10 | **Done: GPT read the publisher's full HTML** of the original (§§1–5, captions, definitions) and the erratum (§1, eq. (2), Table 1, remaining text) **through Chad's connected Chrome profile**, relayed by Chad. Not retained; no PDF or software downloaded. Rev 1's claim that "nothing else depends on the papers" is **corrected**: the frequency weights depend on them. |
| **Cross-runtime reproduction** | §11, script | GPT's Mac (Python 3.9.6, zlib 1.2.12) reproduced every **non-compression** result, but **18 compressed-size fields** differed (e.g. R160 gzip 144,124 B against our 140,962 B). This workspace runs **zlib-ng 1.3.1** (Python 3.13.18, Linux x86-64); a compressor difference is a plausible explanation, not a proven one. Compressed sizes are therefore **moved out of the invariant results** into a separate `--environment` run that records Python, platform and zlib versions and is **never pinned**. The invariant JSON carries the sha256 of the raw R160 codes. Rev 1's "byte for byte" claim is replaced by: **invariant results are expected to match across runtimes; compressed sizes are not.** Code robustness to last-digit floating differences: the smallest distance of any in-range cell from a rounding tie is 3.5×10⁻⁸ in code units. |
| **Preview acceptance additions** | §5.3, §6, §9 | Added: visible touch stepping (minute and row) so every exact minute can be reached at 390 px; a peak-per-pixel note beside the picture; deterministic rendering without browser resampling; the C3 lessons (stop the recording's audio on switching, reduced motion, hidden state, catch redraw and readout failures and withdraw the plot, renderer-exception controls); the deadline covers headers, body, validation and the first usable display; "Hear this minute" switches views only, and playback stays the visitor's own action. |
| **Naming** | §5.4 | L5/L50/L95 → **P5/P50/P95** (ascending percentiles), so they cannot be read as acoustic exceedance levels. The shaded band is called **"the central 90 % of this day's published minute values"**, not uncertainty or a typical day. |
| **The unlabelled column** | §3.3, §5, D8 | Labelled on the page as **"an unlabelled NOAA per-minute column"**. The possible seconds-recorded reading goes in the explanation only. |

## 1. Bottom line

1. **Feasible from retained inputs; no new acquisition.** The pinned HMD day file (8,312,795 B, sha256 `c0d9ae83…59de`) has:
   - **1,440 rows, one for every minute** of 15 Nov 2020 (UTC);
   - **1,195 bands from 0 to 2,497.5 Hz**;
   - **dB re 1 µPa²/Hz at 0.1 dB**, with no gaps in 10–2,000 Hz.
2. **The clip is exactly one row.** It is samples 15,185,000–15,484,999 of `NRS11_20201115_111523.flac`, so **12:06:00–12:07:00 UTC (nominal)**. That is **row 727 of 1,440** (index 726); NOAA's per-minute value there is 60.
3. **Bands (reference definition, R2):**
   - 1 Hz bands 0–434 (the band at 434 ends at 434.51 Hz);
   - then 760 millidecades from 435.01 Hz (k = 2,639) to 2,497.5 Hz (k = 3,398);
   - every millidecade label equals its reference centre to 0.1 Hz.
4. **Undocumented details stated, not resolved:**
   - the unlabelled second column;
   - the row printed 03:15:06;
   - the 2,497.5 Hz column, NaN throughout (outside the display);
   - whether NOAA's implementation uses exactly the reference edges.
5. **Calibration-check limit (unchanged from rev 1, still accurate):**
   - These are NOAA's own calibrated levels.
   - Mother Earth's section 4 check covers only this: our computation from the recording, using NOAA's method and curve, reproduced NOAA's minute values over the columns labelled **10–435 Hz**.
   - **Nothing above 435 Hz was compared**, and NOAA's absolute calibration is not independently checked.
6. **Recommended (GPT's D1–D11, which Chad says he agrees with; §10):**
   - a second view inside §4 with its own lazy module, leaving the recording view byte-identical;
   - a 160-row day picture on section 4's fixed 40–120 dB scale, using the corrected codec and the reference edges;
   - exact NOAA values for the clip minute against the day's central 90 %;
   - a text readout, keyboard, and touch stepping;
   - about 0.26 MB on first use, with nothing fetched until the view is chosen.

## 2. Inputs and what was read

| Input | Where | Bytes | sha256 | Use |
|---|---|---|---|---|
| HMD v3 day file `NRS11_H5R6.1.5000_20201115_DAILY_MILLIDEC_MinRes_v3.csv` | Mac `_source-data/signals-sound/` (retained 1 Dec; provider MD5 matched then) | 8,312,795 | `c0d9ae83e56f9926cccdfad7de90203698c8ac0980190581699400ab2c2459de` | parsed in full |
| HMD collection metadata `NRS_11_20191023-20211004_HMD_v3-metadata.json` | same | 18,459 | `aa3145f5222238fc42e452e7ba5f4886d182cdcfbb04a18f982f1e728f6ac20c` | method, quality, calibration state, time zone, citation. **It contains staff names and contact details; the script reads none of those fields, and none appear here.** |
| Released clip identity | `assets/signals/sound/SOURCE.json` (main) | — | — | file, first sample, sample count |
| Section 4 assessment rev 2 | `docs/concepts/SIGNALS-SECTION4-ASSESSMENT-AND-PROPOSAL.md` | — | — | **reused** calibration and timing evidence (Claude, 1 Dec) |
| Martin et al. (2021a), JASA Express Lett. 1, 011203, doi:10.1121/10.0003324 | publisher HTML | — | — | **read in full by GPT through Chad's Chrome profile, relayed by Chad** (§§1–5, captions, definitions): mean PSD is the stored value; display aggregation choices must be described |
| Erratum, JASA Express Lett. 1, 081201, doi:10.1121/10.0005818 (NOAA's "Martin et al, 2021b") | publisher HTML | — | — | **read in full by GPT, as above** (§1, eq. (2), Table 1, remaining text): half-band centre offset; 435 Hz transition; Table 1 rows 433.5\|434\|434.51, 434.51\|435.01\|435.51, 435.51\|436.01\|436.52 |

Claude's own earlier reads of the two papers were summarising fetches, kept as discovery only. The reference rule used in §3.2 and §5.2 rests on GPT's full read together with the label match in the data.

## 3. What the file supports (measured)

### 3.1 Shape and coverage
- **Rows:** 1,440, each with 1,197 cells (time, an unlabelled column, 1,195 bands). CRLF line endings.
- **Time:** printed `DD-Mon-YYYY HH:MM:SS`. Rows are 60 s apart except **one printed `03:15:06`** (66 s after the row before, 54 s before the row after).
  - With seconds dropped, the rows are **exactly 00:00–23:59, each minute once, in order**.
  - UTC per the metadata (`ANALYSIS_TIME_ZONE` 0).
  - Times are nominal: the recordings carry no timestamps, so the timeline rests on file names and the recorder clock. Absolute UTC accuracy is not established (section 4, reused).
- **Collection span:** 23 Oct 2019 – 6 Oct 2021. C8 uses this one day.

### 3.2 Frequency bands (reference definition, R2)
- **1,195 bands, strictly increasing.**
- **1 Hz bands, labelled 0–434** (435 bands): integer-centred with half-integer edges, except the **band at 434, which ends at 434.51 Hz** (erratum Table 1). NOAA's DFT length equals the sample rate (5,000), which gives 1 Hz resolution.
- **Millidecades, labelled 435.0–2,497.5 Hz** (760 bands, consecutive k = 2,639…3,398):
  - centre 10^((k−0.5)/1000) Hz; edges 10^((k−1)/1000) and 10^(k/1000) Hz, computed from the integer index, so neighbours share edges exactly;
  - **every printed label equals its centre rounded to 0.1 Hz** (largest deviation 0.0498 Hz);
  - against the uncorrected centres 10^(k/1000), deviations reach 2.86 Hz, so the file follows the erratum.
- **Transition (reference):**
  - band 434: 433.5–434.51022 Hz;
  - band 435 (k = 2,639): 434.51022–435.51187 Hz;
  - band 436 (k = 2,640): 435.51187–436.51583 Hz.
- **What is not verified:**
  - The printed label "435" is the same for a 1 Hz band at 435 and for the k = 2,639 millidecade (435.01 Hz). The reference table makes it the millidecade.
  - NOAA/MANTA's code was not read. So the edges are **the reference definition applied by Mother Earth**. Their effect on the picture against rev 1's convention is at most 0.089 dB (§5.2).
- **Header quirk:** header cells 1 and 2 are both `0`. Cell 2 is the 0 Hz band; cell 1 heads the unlabelled column. A builder must read the header raw (a pandas reader renames the second to `0.1`).
- **Display 10–2,000 Hz: 1,088 bands** (1 Hz bands 10–434: 425; millidecades 435.0–1,997.6: 663). Top edge 1,999.86 Hz.
- **Section 4's comparison set:** the 426 columns labelled 10–435 Hz, which under the reference definition includes the 435.01 Hz millidecade.

### 3.3 The unlabelled second column
- **Values:** 60 in 1,430 rows. The others:
  - 03:14 = 57, 03:15 = 54 (the 03:15:06 row);
  - 07:15 = 52, 11:15 = 51, 15:15 = 51, 19:15 = 52, 23:15 = 51;
  - 06:53, 11:19 and 14:23 = 59.
- **A possible reading, not established:** the drops fall at the 4-hourly file joins (files 4 h long, 6–12 s unrecorded between them; section 4 listing, reused), and 03:15:06 pairs with 54 = 60 − 6. That pattern is consistent with seconds recorded in the minute. NOAA does not label or describe the column.
- **On the page:** "an unlabelled NOAA per-minute column", with the possible reading in the explanation only (D8).

### 3.4 Values, units and reference
- **Unit:** sound pressure spectral density, **dB re 1 µPa²/Hz**. Per NOAA's statement: 1 s Hann/Welch PSD with 50 % overlap; the 120 estimates in each minute averaged; then converted to HMD. The original paper recommends mean PSD as the stored value (GPT's full read).
- **Precision:** 0 or 1 decimal places, so 0.1 dB.
- **Missing values:** only `NaN`, in the 2,497.5 Hz column, all rows. None in 0–2,000 Hz.
- **Ranges (all minutes):**

| Band | Bands | Min | P5 | Median | P95 | Max | NOAA quality |
|---|---|---|---|---|---|---|---|
| 0–10 Hz | 10 | 87.7 | 90.0 | 94.6 | 124.2 | 128.4 | **Unusable** |
| columns labelled 10–435 Hz (checked set) | 426 | 58.6 | 63.4 | 76.6 | 93.1 | 120.6 | Good |
| columns labelled 436.0–1,997.6 Hz (not checked) | 662 | 46.8 | 52.2 | 62.0 | 79.1 | 101.0 | Good |
| 2,000–2,500 Hz | 97 | 48.6 | 50.2 | 55.6 | 66.9 | 89.5 | **Unusable** |

- **Display band:** 46.8–120.6 dB. **One published cell exceeds 120 dB**; in the 160-row picture **2 row averages exceed 120 dB** and none falls below 40. Section 4's fixed 40–120 dB scale fits, with its "above 120 dB" state.
- **Simple screens:** no row repeats the one before it, and no row is constant over 10–2,000 Hz. These screens **cannot show that Navy redactions are absent** ("Reviewed by Navy. Data include Navy redactions."; how they appear is not documented).

### 3.5 Quality and calibration state (metadata, verbatim)
- **Quality bands:** "0 to 2000" Hz **Good**; "2000 to 2500" **Unusable**; "0 to 10" **Unusable**; each "Reviewed by Navy. Data include Navy redactions." The 0–10 Hz overlap is treated as unusable.
- **Calibration state:** "Calibration applied before processing". The sensitivity, frequency, gain and comment fields are empty. The curve is the deployment's MANTA sheet (section 4).
- **Software:** MANTA 9.6.12 at 5,000 Hz; analysis frequency 0–2,000 Hz. The nine method phrases checked are all present.
- **Requested citation:** "NOAA OAR Pacific Marine Environmental Laboratory and Cooperative Institute for Marine Ecosystem and Resources Studies, National Marine Fisheries Service, NOS Office of National Marine Sanctuaries, and DOI NPS Natural Resource Stewardship and Science Directorate. (2023) Hybrid Millidecade Spectra at 1 Minute Resolution Recorded at the Ocean Noise Reference Station Network (NRS). NOAA National Centers for Environmental Information. https://doi.org/10.25921/tr4q-xa94. [access date]"

### 3.6 The clip's exact position
| Item | Value |
|---|---|
| Source file, nominal start | `NRS11_20201115_111523.flac`, 11:15:23 UTC (file name) |
| Clip | first sample 15,185,000 (3,037.000 s), 300,000 samples at 5,000 Hz |
| Nominal clip time | **12:06:00–12:07:00 UTC** |
| HMD row | **index 726 (row 727 of 1,440)**, printed `15-Nov-2020 12:06:00`; exactly one minute; unlabelled column 60 |
| Position | 0.5042 of the day; 51 rows after the 11:15 file-join row (value 51) |
| Agreement (reused, section 4, Claude) | clip minute, columns labelled 10–435 Hz: median \|Δ\| 0.022 dB, worst 0.065 dB; a 1 s shift worsens the match about 4.6-fold |

The day spans six audio files; only the clip's file is retained. The day view plays nothing.

## 4. The calibration-check limit (wording to carry)
- **NOAA:** computed these levels from calibrated recordings with MANTA ("calibration applied before processing").
- **Mother Earth (section 4, reused, Claude):** NOAA's stated method plus the MANTA curve, applied to the recording, reproduced NOAA's published minute values **over the columns labelled 10–435 Hz only**:
  - 239 whole minutes × 426 columns: median 0.000 dB, 5–95 % within ±0.045 dB, worst 0.179 dB;
  - the clip minute: median 0.022 dB, worst 0.065 dB.
- **Not shown by that check:**
  - agreement above 435 Hz (none was compared);
  - NOAA's absolute calibration accuracy;
  - the cause of residuals beyond the ±0.05 dB rounding allowance (0.81 % of bin-minutes; unexplained).
- **Page wording ("How this was made"):**
  - "These are NOAA's published levels (Hybrid Millidecade Spectra), computed by NOAA from its calibrated recordings: sound pressure spectral density in dB re 1 µPa²/Hz, one row per minute. They are a processed product, not the recording."
  - "Mother Earth checked the link between this product and the one-minute recording only from 10 to 435 Hz: there our own computation from the recording, using NOAA's method and calibration curve, matches NOAA's published minute values to within 0.18 dB. Above 435 Hz no comparison was made. The absolute calibration is NOAA's and is not independently checked."
- **Spectrum panel:** a bracket under 10–435 Hz, "checked against the recording"; nothing above.

## 5. Proposed experience (nothing is built)

### 5.1 Placement and opening (D1)
- Section 4 gets a two-way switch: **"The recording (1 minute)"** (the released view, unchanged) and **"The whole day (NOAA levels)"**.
- Choosing the day view is the Open action. It fetches only its own module and data.
- `signals-sound.js`, the FLAC and the PNG stay byte-identical, with their SRI and pins untouched.
- Static text works without the module: the switch, a one-line summary, the caption and "How this was made" (the C3 pattern).
- **Switching to the day view while the recording plays pauses it** through the recording module's existing read-only handle (`window.__sgSoundState.audio`). The module already listens for its audio's `pause` event, so no released byte changes.
  - The preview must show that the recording player's own display follows (§9).
  - If it does not, Claude stops and raises it with Chad rather than editing `signals-sound.js`.
- **"Hear this minute"** switches to the recording view and plays nothing; playback stays the visitor's own action.

### 5.2 The day picture (D2, D3, D4)
- **Axes:** minutes across (every minute kept, no time averaging); log frequency up, 10–1,999.86 Hz.
- **Rows:** **160 log-spaced rows.** Each holds the **bandwidth-weighted mean PSD of the NOAA bands it overlaps**, using the reference edges (§3.2) and combined in power. This is the paper's band-combination principle, applied as **Mother Earth's display averaging** and stated as such.
  - **Within-band assumption:** PSD is taken as constant across each NOAA band at its published mean. So the 13 rows that lie inside a single band take that band's value, and the 306 partial overlaps at row edges are weighted by width.
  - The widest row averages 16 bands.
  - **Effect of the edge definition:** rev 1's convention would change row averages by at most 0.089 dB (mean 0.0007 dB; 10 cells above 0.05 dB) and 339 codes.
- **Colour:** section 4's palette, fixed 40–120 dB, 0.5 dB codes (§6.1), with "below 40 dB" and "above 120 dB" states. Shared colours do not mean shared resolution: the recording's spectrogram is 0.2 s × 4.88 Hz, and the day picture is 1 min × log rows.
- **Clip marker:** an outlined column, "the recording's minute, 12:06 UTC", plus **"Jump to the recording's minute"** and **"Hear this minute"** (switches view only).
- **Minutes where the unlabelled column is below 60:** a thin strip beneath the picture marks the 10 minutes; the readout gives the value. The 03:15 column shows its printed time, 03:15:06.
- **Narrow screens:** where several minutes share a screen pixel, the pixel shows the **highest** of those minute values. A note beside the picture says so: "On narrow screens each pixel shows the loudest of the minutes it covers; the readout always gives the single selected minute."
  - Rendering is **deterministic**: the module computes each pixel itself on a device-pixel canvas with image smoothing off. It does not rely on browser image resampling.
- **Captions:**
  - "NOAA's published levels for the whole day at this hydrophone — a processed product, not the recording. Colour shows sound pressure spectral density (dB re 1 µPa²/Hz). Rows are Mother Earth's averages of NOAA's frequency bands, rounded to 0.5 dB."
  - "Times are nominal UTC from the recorder's file names."

### 5.3 Selection, stepping and readout (D5)
- **Keyboard on the focused picture:**
  - ←/→ one minute; Shift+←/→ ten minutes; PageUp/PageDown one hour;
  - Home/End 00:00 and 23:59, stopping at the edges;
  - ↑/↓ one row.
- **Visible stepping controls (touch):** "◀ minute ▶" and "▼ row ▲" buttons, at least 44 px, next to the readout. Every one of the 1,440 minutes and 160 rows can then be reached exactly at 390 px, where tapping alone cannot pick a single minute.
- **Pointer:** tap or click selects the nearest minute and row.
- **Visible selection and focus.**
- **Readout (always visible text)**, in this format: "[HH:MM] UTC (nominal) · row [lo]–[hi] Hz: [L] dB re 1 µPa²/Hz (Mother Earth's average of [n] NOAA bands, rounded to 0.5 dB; ±0.25 dB from rounding, separate from measurement and calibration uncertainty) · unlabelled NOAA column: [c]".
  - Rows at or below 435 Hz add "within 10–435 Hz, where the recording was checked". Rows above add "above 435 Hz: not checked against the recording".
  - "Below 40 dB" and "above 120 dB" are read out as such, with no number.

### 5.4 Spectrum panel: the clip's minute against the day (D6)
- **Axes:** log frequency 10–2,000 Hz; y 40–120 dB re 1 µPa²/Hz.
- **Line:** NOAA's **exact published values for 12:06**, all 1,088 bands as printed to 0.1 dB.
- **Shade and line:** **P5–P95 and P50**, ascending percentiles (nearest rank) of NOAA's 1,440 published minute values in each band, computed by Mother Earth.
  - Label: "the central 90 % of this day's published minute values (5th to 95th percentile), and the median".
  - It is **not** an uncertainty and **not** a typical-day envelope.
- **Bracket:** under 10–435 Hz, "checked against the recording".
- **No selected-minute line in the first release** (D6 b is not recommended).
- **Measured facts the static summary may state (computed by Mother Earth):**
  - In 300–1,200 Hz (575 bands) the clip minute sits at a median of the **69th percentile** of the day (10th–90th of bands: 32–99).
  - In 10–100 Hz and 100–300 Hz it is at the median (49th).
  - It is **above P95 in 173 of 1,088 bands**, and below P5 in none.
  - Proposed sentence: "Between about 300 and 1,200 Hz, where its downward-sweeping tones are, the recording's minute is above the day's median in most bands; lower down it is in the middle of the day's values."

### 5.5 Not shown
- Bands below 10 Hz or above 2,000 Hz.
- Any audio for the day; detections, classifications or source claims; any live suggestion.
- **No broadband strip (D7).** It was measured for context only, with the reference edges and the within-band assumption: 10–2,000 Hz band level 109.6–125.6 dB re 1 µPa², median 113.3, clip minute 114.9 (rank 1,081 of 1,440).

## 6. Data, loading, switching and failure (targets until a preview measures them)

### 6.1 Codec (R1)
| Level L (unquantised row average) | Code | Decoded |
|---|---|---|
| L < 40 | 0 | "below 40 dB" |
| 40 ≤ L ≤ 120 | 1 + floor(2·(L−40) + 0.5) → 1…161 | 40 + 0.5·(code−1) dB |
| L > 120 | 255 | "above 120 dB" |
| any other code (162–254) | — | **rejected**: data mismatch failure |

- **Shared implementation:** the same IEEE-754 double arithmetic and floor in Python (`math.floor`) and JavaScript (`Math.floor`). Ties at an exact quarter decibel round up.
- **Error:** in-range rounding error ≤ 0.25 dB (measured worst 0.25 dB at the tie probes).
- **Boundary probes (all pass under rev 2):** 39.9, 39.999999, 40.0, 40.1, 40.2, 40.24, 40.25, 40.26, 40.5, 80.25, 80.75, 119.74, 119.75, 119.76, 119.9, 120.0, 120.000001, 120.1, 120.3. Rev 1's rule fails 16 of the 19.
- **Grid result (reference edges):** 230,398 codes in range and 2 above 120. Raw codes sha256 `e2884454db4edee2f646e58df4a0260c3847b61c15e7b791692e83c0ec88b426`.

### 6.2 Files, module and states
- **`assets/signals/soundscape/nrs11-20201115-hmd-day-r160.bin`:** 1,440 × 160 uint8 codes, minute-major order, **230,400 B** (exact by construction).
- **`nrs11-20201115-hmd-clip-vs-day.json`:** tenths of dB for the clip minute and P5/P50/P95 at 1,088 bands. Compact body **17,459 B**, plus a small header.
- **Frequencies and row edges** are derived in the module from the stated rule. The builder test checks them against the CSV header and an independent recomputation.
- **`SOURCE.json`:** the build record; never fetched by the page.
- **Module `signals-soundscape.js`:** lazy, with a pinned URL and SRI. The sha256 and length of both data files, and the display metadata, are embedded in it.
- **States:** "Not loaded" → "Loading…" → shown | failure with Retry.
- **The 15 s deadline** runs from Open and covers headers, bodies, validation and the **first usable display**.
- **Invalidation:** an attempt token. Switching back, closing, leaving, `pagehide`, or the page being hidden mid-load invalidates the outgoing attempt; a late completion draws nothing. When the page is hidden after display, redrawing waits until it is visible again.
- **Reduced motion:** honoured, with no animated transitions.
- **Failure messages (nothing partial is drawn):**
  - "The day view could not be loaded (network)": 404, network failure, or the deadline.
  - "The day view's data did not match its record": sha256 or length mismatch, an invalid code, or a schema failure (1,440 × 160; clip row 726; 1,088 bands).
  - "The day view could not be drawn": a renderer, redraw or readout exception. **The plot and readout are withdrawn** rather than left misleading.
- **Independence:** the recording view is unaffected by any day-view failure, and vice versa.

### 6.3 Caps (D9, targets measured at preview; 1 KB = 1000 B)

**Raw asset bytes are capped; compressed transfer sizes are reported separately and not capped.**

| Resource | Measured or estimated | Proposed cap |
|---|---|---|
| `signals-soundscape.js` | est. 12,000–14,000 (C3's comparable module 13,995) | **15,000** |
| day grid `.bin` | 230,400 (exact) | **230,400** |
| clip-vs-day `.json` | 17,459 body + header | **19,000** |
| **first use** (module + both data files; neither excluded) | ≈ 262,000–264,000 | **265,000** |
| `signals.html` static growth, against the **frozen base main `be06388` `signals.html`** (121,071 B, sha256 `da10b65f0cf714ee834162d52ed3b25c181056ebdf5e7ee2179b7f6b6d8dd839`) | est. 2,500–3,500 | **4,000** |
| `signals-sound.js`, FLAC, PNG | unchanged | **0 B change** (byte-identical) |

- **Environment-specific compression (not pinned):** R160 codes gzip to 140,967 B in this workspace (Python 3.13.18, zlib-ng 1.3.1) and to 144,117 B on the Mac's Linux shell (Python 3.10.12, zlib 1.2.11); the comparison JSON gzips to 4,726 and 4,728 B. On GPT's native Mac, rev 1's codes gzipped to 144,124 B. Actual transfer sizes are measured at preview from the live responses.
- **Alternative (D3 b, not recommended):** serve gzip and inflate it with `DecompressionStream`. Roughly 86–89 KB smaller, but it adds a browser-support dependency and a failure path.
- **Other raw options:** R115 165,600 B and R230 331,200 B. The full lossless grid would be 3,133,440 B raw: too heavy.

## 7. Risks and limits
1. **Two processing layers:** NOAA's product, then Mother Earth's row averaging (with the within-band assumption) and 0.5 dB rounding. The readout names both; the spectrum panel uses NOAA's exact values.
2. **Reference edges against NOAA's implementation:** the edges are not verified against MANTA's code. The effect of the plausible alternative convention is at most 0.089 dB.
3. **Undocumented details:** the unlabelled column, the 03:15:06 label, and whether row times mark the start of the minute. Shown as printed. The clip-minute agreement supports the start-of-minute reading for that row only.
4. **Navy redactions:** possible and undetectable here; stated.
5. **Calibration:** only 10–435 Hz is linked to the recording (§4).
6. **One day at one station,** chosen in section 4 for its recording; not a typical day or season.
7. **Narrow screens:** about 3.7 minutes per pixel at 390 px. Peak-per-pixel drawing is disclosed, and exact minutes stay reachable by stepping. Comfort is shown at preview, not assumed.
8. **Cross-runtime:** invariant results are expected to match, compressed sizes are not (§11). The last-digit floating margin to a rounding tie is 3.5×10⁻⁸ code units.

## 8. Rights, credit and records
- **Rights:** NOAA PAD Open Data Policy, read in full for section 4 (retained; sha256 `1e758b76…1efc`): "nonproprietary, publicly available, and with no restrictions placed upon their use"; it covers products and metadata. Not Creative Commons, and none is claimed.
- **Credit:** "NOAA NCEI, NRS Hybrid Millidecade Spectra (doi:10.25921/tr4q-xa94). Day picture and percentiles by Mother Earth; no NOAA endorsement implied."
- **At the release candidate:**
  - Sources §4 lists the HMD product as shown, with its citation;
  - the REGISTER NRS credit line covers display (filing on Chad's own line);
  - the overview stays unchanged (D10).
- **Personal data:** none in the repo or on the page; the metadata file stays private on the Mac.

## 9. Tests that will prove a later build (obligations; not run)

**Builder** (`phase1/signals/build_soundscape.py` + test):
- Pins both inputs.
- Raw header read, with a control that a pandas-style `0.1` rename fails.
- 1,440 rows after dropping seconds; 03:15:06 recorded as printed.
- NaN column excluded, with a control that a NaN in 10–2,000 Hz fails.
- **Reference edges:**
  - every millidecade label equals round(10^((k−0.5)/1000), 1) for consecutive k from 2,639;
  - edges from unrounded k, contiguous within 1×10⁻⁹ Hz;
  - band 434 ends at 10^(2.638) Hz;
  - controls: rev 1's rounded-centre edges fail the contiguity check, and treating 435 as a 1 Hz band fails the transition check.
- Row weights recomputed independently in the test.
- **Codec:** all 19 probes; all 161 round trips; codes 162–254 rejected. **The rev 1 rule must fail the probes.**
- The grid sha256 equals the recomputation.
- Clip row 726 equals the CSV 12:06 row exactly (1,088 values).
- P5/P50/P95 reproduce §5.4.
- Raw sizes within caps.
- Deterministic output: two builds give identical bytes.

**UI** (`phase1/signals-soundscape-ui.test.cjs`, focused):
- **Loading and switching:**
  - nothing is fetched before the day view is chosen;
  - the switch round trip leaves the recording view's DOM, network and bytes unchanged;
  - **switching away while the recording plays pauses it, and the recording player's own status shows paused;**
  - "Hear this minute" switches view without playing.
- **Clip marker:** the clip column at 12:06.
- **Selection:**
  - **every keyboard key, with edges stopping;**
  - **touch stepping reaches minute 0, 726 and 1,439 and every row at 390 px;**
  - **pixel-max drawing equals a reference computed in the test for a narrow width;**
  - **deterministic canvas: no smoothing; identical pixels on redraw.**
- **Readout:**
  - **format, including the rounding note and the above/below-435 wording;**
  - **"below/above" states read correctly for constructed codes 0 and 255.**
- **Spectrum panel:** exact clip values; P5/P50/P95 labels; the bracket.
- **Behaviour:**
  - reduced motion honoured;
  - hidden-page behaviour;
  - 390 px layout without overflow;
  - static text works with the module blocked.

**Failure controls, each shown to bite on a broken copy:**
- 404 module; 404 grid; wrong sha256; truncated grid; invalid code 200;
- headers arriving but body stalling past 15 s;
- validation passing but first draw throwing;
- **renderer exception during redraw** (plot and readout withdrawn);
- **readout exception;**
- late completion after switching back;
- Retry;
- `pagehide` mid-load;
- hidden mid-load.

**Affected suites (shared, rerun):**
- `signals-sound-ui` 87/87, with signals-sound.js, FLAC and PNG sha256 checked byte-identical;
- `signals-ui` 66/66;
- `smoke-fixes` 114/114;
- the privacy scan.

Not rerun unless touched: other sections, Animals, the historical gates.

**Release:** a manifest extended from the C3 168-path one (+ module, 2 data files, SOURCE.json; signals.html and sources.html changed), with a pinned verifier.

## 10. Decisions (GPT's recommendations; Chad: "I agree with GPTs recommendations")

| # | Decision | GPT's recommendation (10 Dec), with which Chad stated agreement | Alternatives |
|---|---|---|---|
| **D1** | Placement and opening | **Second view inside §4; separate lazy module; released recording module, audio and image bytes preserved** | extend `signals-sound.js` (over its cap; changes released bytes); a new section |
| **D2** | Day picture | **160 log rows, every source minute, with R2's reference weights and the within-band assumption disclosed** | 115 or 230 rows; nearest-band sampling |
| **D3** | Encoding | **(a) raw uint8 with R1's codec; no decompression dependency** | (b) gzip + `DecompressionStream` |
| **D4** | Colour | **Fixed 40–120 dB palette with honest overflow states; shared colours do not imply identical resolution** | a day-specific scale |
| **D5** | Interaction | **Full keyboard, tap/click, persistent text readout; visible minute and row stepping for touch; quantisation identified; peak-per-pixel disclosed beside the chart** | fewer keys |
| **D6** | Spectrum panel | **(a) exact clip minute against P5/P50/P95; no selected-minute line initially; shade called "the central 90 % of this day's published minute values"** | (b) add a selected-minute line; (c) no panel |
| **D7** | Broadband | **No strip** | a labelled strip |
| **D8** | Wording | **Calibration, nominal UTC, redaction and timestamp qualifications kept; "an unlabelled NOAA per-minute column", with the seconds reading only in the explanation** | shorter captions |
| **D9** | Caps | **Module 15,000; grid 230,400; comparison JSON 19,000; first use 265,000 (module and data included); HTML growth 4,000 against the frozen base `be06388`; raw bytes capped, compressed transfers reported separately** | other figures |
| **D10** | Records | **Sources and REGISTER at RC; overview unchanged; REGISTER and production on Chad's own line** | an overview row |
| **D11** | Papers | **Done: direct full read by GPT through Chad's Chrome profile, relayed by Chad; incorporated in R2; no download needed** | — |

**What remains before any build:** GPT's focused recheck of this rev 2, then Chad's build go in his own words. His Approve line is needed only later, for production.

## 11. Records, reproduction and served-path check
- **Records on this branch:**
  - GPT's review and evidence filed unchanged;
  - plan rev 1.42, checklist rev 138;
  - START-HERE C8 line;
  - STATUS entry.
- **Reproduction:**
  - **This workspace** (Claude, Python 3.13.18, Linux x86-64, zlib-ng 1.3.1): invariant results `9bee939b…c19a`, identical on two runs.
  - **A second environment, the Mac's Linux shell** (Claude; bridge VM, Python 3.10.12, Linux aarch64, zlib 1.2.11), on the Mac copies of the retained inputs: **the invariant JSON is byte-identical (`9bee939b…c19a`)** and so is the codes sha256 (`e2884454…b426`). **Its compressed sizes differ:** R160 gzip 144,117 B here, against 140,967 B in the cloud workspace (`c8-environment-mac-linux-vm.json`, `c8-environment-claude-cloud.json`). That is consistent with the compressor build explaining the difference, but it is not proof of it.
  - **GPT's native-Mac rerun of rev 1** (Python 3.9.6, zlib 1.2.12) matched all non-compression fields; compressed fields differed (§0).
  - Compressed sizes are environment-specific and never pinned.
- **0 served paths changed:** the C3 168-path manifest `--check` on a clean export of the branch head gives "equal: 168 paths" (STATUS).
- **Mac mirror:** preserve-first copy of the changed records, this document and both evidence folders. The private inputs stay in `_source-data/signals-sound/`.
- **Tracking:** C8 is "assessment rev 2 for GPT focused recheck". C1, C4–C7, C9–C16 and C3b are unchanged.

## 12. Sources
- NOAA NCEI, NRS raw passive acoustic data, doi:10.7289/V5M32T0D.
- NOAA NCEI, Hybrid Millidecade Spectra at 1 Minute Resolution, NRS, doi:10.25921/tr4q-xa94 (retained day file and metadata).
- NOAA, "Fair Use of NOAA's Passive Acoustic Data, Algorithms and Documentation" (retained; section 4).
- Martin et al. (2021a), JASA Express Lett. 1, 011203, doi:10.1121/10.0003324 — https://pubs.aip.org/asa/jel/article/1/1/011203/219719/Hybrid-millidecade-spectra-A-practical-format-for (full read by GPT, relayed by Chad).
- Erratum, JASA Express Lett. 1, 081201, doi:10.1121/10.0005818 — https://pubs.aip.org/asa/jel/article/1/8/081201/220328/Erratum-Hybrid-millidecade-spectra-A-practical (full read by GPT, relayed by Chad).

## Revisions
| Rev | Date | Change |
|---|---|---|
| 1 | 10 Dec 2026 | First assessment for GPT review (`1c28bf12`) |
| 2 | 10 Dec 2026 | GPT REVISE answered: R1 codec; R2 reference edges (435 is the k = 2,639 millidecade); D11 read done by GPT; compression separated and not pinned; preview acceptance additions; P5/P50/P95 naming; Chad's stated agreement with GPT's recommendations recorded |
