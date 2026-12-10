# SIGNALS C8: §4 soundscape context from NOAA's processed levels — bounded assessment and proposal (rev 1)

Rev 1, 10 Dec 2026 · Claude · **docs only.** Nothing is built, acquired, contacted or deployed by this document. Times SAST.

- **Brief (Chad's go, 10 Dec):** C8, §4 soundscape context. A bounded docs-only assessment on its own branch from current main, under workflow v1.0. Inspect the retained NRS11 daily millidecade CSV for 15 Nov 2020 and its metadata. Establish what they support before proposing the view: coverage, timestamps, frequency bins, units and reference pressure, quality and gaps, calibration limits, and the existing clip's exact position. Propose a way to explore the day and find the clip in it. Keep the processed levels distinct from the recording, and carry the 10–435 Hz calibration-check limit accurately. Return evidence, interaction, measured inputs, proposed byte caps, failure behaviour, focused tests and numbered owner decisions, for GPT's independent review. Retained inputs first; announce any new acquisition. No build, provider contact or production release.
- **Plan entry (rev 1.40, §2 C8):** one day of NOAA's hybrid millidecade (HMD) levels for NRS11, 15 Nov 2020, with the clip's minute marked. Acceptance: units and reference pressure kept; the 10–435 Hz calibration-check limit stated; the processed product kept distinct from the recording.
- **Scope kept:** retained inputs only. **No new acquisition is needed**, and none was made. Two documentation pages were read online (§2), not retained. No account, contact or build.
- **Branch:** `signals-c8-assessment` from main `be0638800311fbf7b2ae6178c4caf2913a0878f4`. **0 served paths changed** (§11).
- **Evidence folder:** `reviews/evidence/2026-12-10-signals-c8-assessment/`.
  - `analyse_c8.py`: Python standard library only; checks both input pins first. sha256 `6cfc8aabe786a9ce617fb7a3a745e1ac920e58257331c0a44e61812e489a3cf7`, 21,175 B.
  - Its output `c8-assessment-results.json`: sha256 `65ccfe45d4733cd9707985ba250da79d8eca947261b0c7d05e6f7fdf9935dc95`, 10,793 B.
  - Run by **Claude** in the cloud workspace on the two pinned files staged from the Mac, 10 Dec. **Fresh** run.
  - Every number below comes from that JSON unless it is marked as reused from the section 4 assessment.
- **For GPT:** please check:
  - the CSV readings in §3 (the second column, the 03:15:06 row, the NaN column, the bin definition);
  - the calibration wording in §4;
  - the split between NOAA's values and Mother Earth's computations in §5–§6;
  - the decisions in §10.

  Re-running `analyse_c8.py` on the retained folder should reproduce the JSON byte for byte, because its output is deterministic.

## 1. Bottom line

1. **Feasible, and nothing new is needed.** The retained HMD day file is intact and pinned (8,312,795 B, sha256 `c0d9ae83…59de`, the same bytes section 4 used). It holds **1,440 rows, one for every minute of 15 Nov 2020**, each with **1,195 frequency bins from 0 to 2,497.5 Hz**. Values are **dB re 1 µPa²/Hz**, printed to 0.1 dB, with no gaps in 10–2,000 Hz.
2. **The clip's place is exact.** The released clip is samples 15,185,000–15,484,999 of `NRS11_20201115_111523.flac`. The file name gives a start of 11:15:23 UTC, so the clip runs **12:06:00–12:07:00 UTC (nominal)**. That is exactly **one HMD row: row 727 of 1,440** (index 726), about halfway through the day. NOAA's per-minute count for that row is 60.
3. **The file carries a few undocumented details that the page must handle honestly:**
   - The second column has no NOAA label. Its values are consistent with "seconds recorded in the minute" (§3.3).
   - One row is printed **03:15:06**, not 03:15:00.
   - The top bin (2,497.5 Hz) is **NaN in every row**. It lies outside the proposed display.
   - Above 435 Hz the column labels match the **erratum-corrected millidecade centres** exactly (§3.2).
4. **Calibration limit, stated precisely.** NOAA computed these levels with its own calibration. Mother Earth's section 4 check covers one thing only: our computation from the recording, using NOAA's method and calibration curve, reproduced NOAA's published per-minute levels within **10–435 Hz**. It covered all 239 whole minutes of the source file and the clip minute itself. **No comparison was made above 435 Hz**, and the check does not establish NOAA's absolute calibration accuracy. The day view shows NOAA's values as published across 10–2,000 Hz (NOAA quality "Good"). The 10–435 Hz limit is stated wherever the day view and the recording's spectrogram are compared.
5. **Recommendation:**
   - **Placement:** a second view inside section 4, behind a view switch, with its own lazy module. signals-sound.js is at 27,851 B against its 28,000 B cap, so it cannot carry this, and the released recording view stays byte-identical.
   - **The day picture:** every minute of the day on a log-frequency axis of 160 display rows, coloured on section 4's fixed 40–120 dB scale, with the clip's minute marked.
   - **The comparison:** a spectrum panel with **NOAA's exact values for the clip minute** set against the day's spread at every bin. The spread is the 5th, 50th and 95th percentiles (L5, L50, L95), computed by Mother Earth.
   - **Readout:** an always-visible text readout, plus keyboard and tap selection.
   - **Size:** about **0.27 MB on first use**, and nothing is fetched until the view is chosen.

## 2. Inputs and what was read

| Input | Where | Bytes | sha256 | Use |
|---|---|---|---|---|
| `NRS11_H5R6.1.5000_20201115_DAILY_MILLIDEC_MinRes_v3.csv` (HMD v3 day file) | Mac `_source-data/signals-sound/` (retained 1 Dec for section 4; provider MD5 matched then, `CHECKPOINTS.md`) | 8,312,795 | `c0d9ae83e56f9926cccdfad7de90203698c8ac0980190581699400ab2c2459de` | parsed in full |
| `NRS_11_20191023-20211004_HMD_v3-metadata.json` (HMD collection metadata) | same | 18,459 | `aa3145f5222238fc42e452e7ba5f4886d182cdcfbb04a18f982f1e728f6ac20c` | method, quality, calibration state, time zone, citation. **It contains staff names and contact details; the script reads none of those fields, and nothing personal is in the results or this document.** |
| Released clip identity | `assets/signals/sound/SOURCE.json` (main) | — | — | file, first sample, sample count |
| Section 4 assessment rev 2 | `docs/concepts/SIGNALS-SECTION4-ASSESSMENT-AND-PROPOSAL.md` (main) | — | — | **reused** calibration and timing evidence (§4), named as such |
| Martin et al. (2021a), "Hybrid millidecade spectra…", JASA Express Lett. 1, 011203, doi:10.1121/10.0003324 (NOAA repository copy) | read online 10 Dec, **not retained** | — | — | stored values are mean PSD in dB re 1 µPa²/Hz; bands named by centre frequency; 1 Hz bins integer-centred |
| Erratum to Martin et al. (2021a), JASA Express Lett. 1, 081201, doi:10.1121/10.0005818 (NOAA's metadata calls this "Martin et al, 2021b") | read online 10 Dec, **not retained** | — | — | corrected millidecade centres f_c = 1000·10^((2x−1)/2000) Hz; transition at 435 Hz; edges half a band either side |

**Caveat on the two papers.** Both were read through a summarising web fetch, so under the project rule they count as discovery material only. The conclusion about bin centres in §3.2 rests on **our own match of all 759 labels against the erratum formula**, not on the summaries. A direct full-text read of the erratum (one page) is listed as open item O1 before any build, for Claude or GPT. Nothing else depends on the papers.

The other six files retained for section 4 (the FLAC, the MANTA sheet, the raw ancillary text and JSON, the README and the PAD policy) are not needed for C8. The PAD Open Data Policy already read in full for section 4 covers the HMD product as passive acoustic data (§8).

## 3. What the file supports (measured)

### 3.1 Shape and coverage
- **Rows:** 1,440, each with 1,197 cells (time, a second column, 1,195 bins). CRLF line endings, 1,441 lines.
- **Time:** printed as `DD-Mon-YYYY HH:MM:SS`. Steps between rows are 60 s, except **one row printed `15-Nov-2020 03:15:06`**: 66 s after the row before and 54 s before the row after.
  - With the seconds dropped, the rows are **exactly the 1,440 minutes 00:00–23:59, each once, in order**.
  - The time zone is UTC (metadata `ANALYSIS_TIME_ZONE` 0).
  - Times are nominal. The recordings carry no timestamp of their own, so the timeline rests on file names and the recorder clock. Section 4 found that the file-name timeline agrees with NOAA's minutes, but absolute UTC accuracy is not established (reused).
- **Coverage of the collection:** 23 Oct 2019 – 6 Oct 2021 (metadata). C8 uses only this one day.

### 3.2 Frequency bins
- **1,195 bins, strictly increasing.**
- **0–435 Hz:** 436 bins at whole hertz (0, 1, …, 435). NOAA's statement gives a DFT length equal to the sample rate (5,000), so these are 1 Hz bins centred on integers, with edges at half-integers per the paper's tables.
- **Above 435 Hz:** 759 bins from 436.0 to 2,497.5 Hz.
  - **Every label equals the erratum-corrected millidecade centre 10^((k−0.5)/1000) Hz rounded to 0.1 Hz**, for consecutive k = 2,640…3,398. The largest deviation is 0.0498 Hz, within rounding.
  - Against the uncorrected 2021a centres (10^(k/1000)), deviations reach 2.86 Hz. So the file follows the erratum.
  - The first millidecade (centre 436.0) spans 435.51–436.52 Hz, meeting the last 1 Hz bin (434.5–435.5).
- **Header quirk:** header cells 1 and 2 are both printed `0`. Cell 2 is the 0 Hz bin; cell 1 heads the second column. (A pandas reader renames the second `0` to `0.1`. A builder must read the header raw.)
- **Bins by band:** below 10 Hz: 10; **10–435 Hz: 426**; **435–2,000 Hz: 662** (last 1,997.6 Hz); above 2,000 Hz: 97. **The 10–2,000 Hz display has 1,088 bins.**

### 3.3 The second column (no NOAA label)
- **Values:** 60 in 1,430 rows. The rest:
  - 03:14 = 57, 03:15 = 54 (the 03:15:06 row);
  - 07:15 = 52, 11:15 = 51, 15:15 = 51, 19:15 = 52, 23:15 = 51;
  - 06:53, 11:19 and 14:23 = 59.
- **Reading, not established:** the drops fall exactly at the 4-hourly file joins. The audio files are 4 h long, with 6–12 s unrecorded between them (section 4 listing, reused). The 03:15:06 row has 54 = 60 − 6. That pattern is **consistent with the number of seconds recorded in that minute**.
- NOAA's processing statement and metadata **do not label or describe this column**. The three single 59 s minutes inside files are unexplained. Section 4 had already noted 11:19 and 14:23 without explaining them.
- The page would say "NOAA's per-minute count (likely seconds recorded)" and never "effort" as a fact.

### 3.4 Values, units and reference
- **Units:** sound pressure spectral density, **dB re 1 µPa²/Hz**. NOAA's statement says: 1 s Hann/Welch PSD, 50 % overlap; the 120 estimates in each minute averaged; then converted to HMD. Martin et al. recommend storing mean PSD (summary read; consistent).
- **Precision:** printed with 0 or 1 decimal place (171,459 and 1,547,901 cells), so a resolution of 0.1 dB.
- **Missing values:** the only non-numeric cells are `NaN` in the **2,497.5 Hz column, all 1,440 rows**. There are none in 0–2,000 Hz.
- **Ranges (all minutes):**

| Band | Bins | Min | L5 | Median | L95 | Max | NOAA quality |
|---|---|---|---|---|---|---|---|
| 0–10 Hz | 10 | 87.7 | 90.0 | 94.6 | 124.2 | 128.4 | **Unusable** |
| 10–435 Hz (1 Hz) | 426 | 58.6 | 63.4 | 76.6 | 93.1 | 120.6 | Good |
| 435–2,000 Hz (millidecades) | 662 | 46.8 | 52.2 | 62.0 | 79.1 | 101.0 | Good |
| 2,000–2,500 Hz | 97 | 48.6 | 50.2 | 55.6 | 66.9 | 89.5 | **Unusable** |

- **Display band 10–2,000 Hz:** 46.8–120.6 dB (L1 50.3, L99 97.1). Below 40 dB: none. Above 120 dB: **1 cell** (share 1×10⁻⁶). So section 4's fixed **40–120 dB** colour scale fits, keeping its "above 120 dB" state.
- **Simple screens:** no row repeats the one before it, and no row is constant over 10–2,000 Hz. The 0 Hz bin takes only six values (123.9–124.4) and lies in the unusable band.
  - These screens **cannot show that Navy redactions are absent**. NOAA's quality note says "Reviewed by Navy. Data include Navy redactions", and how redactions appear is not documented in what was read (as in section 4).

### 3.5 Quality and calibration state (metadata, verbatim)
- **Quality bands:**
  - "0 to 2000" Hz: **Good**;
  - "2000 to 2500": **Unusable**;
  - "0 to 10": **Unusable**;
  - each with "Reviewed by Navy. Data include Navy redactions."
  - The first and third overlap at 0–10 Hz as printed; we treat 0–10 Hz as unusable (as section 4 did).
- **Calibration state:** "Calibration applied before processing". The sensitivity, frequency, gain and comment fields are empty. The calibration curve used is the deployment-level MANTA sheet (section 4).
- **Method and software:** MANTA 9.6.12, analysis sample rate 5,000 Hz, analysis frequency 0–2,000 Hz. The nine method phrases checked are all present.
- **Citation (requested):** "NOAA OAR Pacific Marine Environmental Laboratory and Cooperative Institute for Marine Ecosystem and Resources Studies, National Marine Fisheries Service, NOS Office of National Marine Sanctuaries, and DOI NPS Natural Resource Stewardship and Science Directorate. (2023) Hybrid Millidecade Spectra at 1 Minute Resolution Recorded at the Ocean Noise Reference Station Network (NRS). NOAA National Centers for Environmental Information. https://doi.org/10.25921/tr4q-xa94. [access date]"

### 3.6 The clip's exact position
| Item | Value |
|---|---|
| Source file and nominal start (file name) | `NRS11_20201115_111523.flac`, 11:15:23 UTC |
| Clip | first sample 15,185,000 (3,037.000 s in), 300,000 samples at 5,000 Hz |
| Nominal clip time | **12:06:00–12:07:00 UTC** |
| HMD row | **index 726 (row 727 of 1,440)**, printed `15-Nov-2020 12:06:00`; covers exactly one HMD minute; second column 60 |
| Position in the day | 0.5042 of the way through; 51 rows after the 11:15 file-join row (second column 51) |
| Agreement (reused from section 4) | clip minute, 10–435 Hz, 426 bins: median \|Δ\| 0.022 dB, worst 0.065 dB; a 1 s timeline shift worsens the match about 4.6-fold |

The day file spans six audio files. Only the one holding the clip is retained. The view shows NOAA's levels for the whole day and plays nothing.

## 4. The calibration-check limit (wording to carry)

- **What NOAA did:** computed these levels from the calibrated recordings with MANTA ("calibration applied before processing").
- **What Mother Earth checked (section 4, reused, Claude):** applying NOAA's stated method and the MANTA calibration curve to the recording reproduced NOAA's published per-minute levels **over 10–435 Hz only**:
  - all 239 whole minutes of the source file × 426 bins: median 0.000 dB, 5–95 % within ±0.045 dB, worst 0.179 dB;
  - the clip minute: median 0.022 dB, worst 0.065 dB.
- **What it does not show:**
  - agreement above 435 Hz (no comparison was made there);
  - NOAA's absolute calibration accuracy;
  - the cause of the residuals above the ±0.05 dB rounding allowance (0.81 % of bin-minutes; unexplained).
- **Proposed page wording, in the day view's "How this was made" panel:**
  - "These are NOAA's published levels (Hybrid Millidecade Spectra), computed by NOAA from its calibrated recordings: sound pressure spectral density in dB re 1 µPa²/Hz, one row per minute. They are a processed product, not the recording."
  - "Mother Earth checked the link between this product and the one-minute recording only over 10–435 Hz: there our own computation from the recording, using NOAA's method and calibration curve, matches NOAA's published minute values to within 0.18 dB. Above 435 Hz no comparison was made. The absolute calibration is NOAA's and is not independently checked."
- **On the spectrum panel:** a bracket under 10–435 Hz labelled "checked against the recording", and nothing above.

## 5. Proposed experience (for decisions; nothing is built)

### 5.1 Where it sits and how it opens (D1)
- Section 4 gets a two-way view switch:
  - **"The recording (1 minute)"**: the released view, unchanged;
  - **"The whole day (NOAA levels)"**.
- Choosing the day view is the "Open" action: it fetches its own module and data, and nothing else.
- The released module `signals-sound.js`, the FLAC and the PNG stay byte-identical. Their SRI and pins are untouched.
- **Static text works without the module:** the switch, a one-line summary of where the clip sits, the caption and the "How this was made" panel. This follows the C3 pattern in section 8.

### 5.2 The day picture (D2, D3, D4)
- **Axes:** minutes across (00:00–24:00 UTC, every minute kept, no time averaging); log frequency up, 10–2,000 Hz.
- **Rows:** 160 log-spaced display rows. Each row holds the **bandwidth-weighted mean PSD of the NOAA bands it overlaps**, combined in power. This follows the band-combination rule the paper sets out, but it is **Mother Earth's display averaging**, stated as such.
  - 13 of the 160 rows each come from a single NOAA band (narrow rows at the bottom, where 1 Hz bands are wider than a row).
  - The widest row averages 16 bands.
- **Colour:** section 4's palette and fixed 40–120 dB scale, 0.5 dB steps, with the same "below 40" and "above 120" states. The two views therefore read alike.
- **The clip's minute:** an outlined column labelled "the recording's minute, 12:06 UTC", and a button **"Jump to the recording's minute"** that moves the selection there. A link **"Hear this minute"** switches to the recording view.
- **Minutes with a count below 60:** a thin strip under the picture marks the 10 minutes where NOAA's count is below 60, with the count in the readout. The 03:15 column shows its printed time, 03:15:06.
- **Captions:**
  - "NOAA's published levels for the whole day at this hydrophone — a processed product, not the recording. Colour shows sound pressure spectral density (dB re 1 µPa²/Hz). Rows are Mother Earth's averages of NOAA's frequency bands."
  - "Times are nominal UTC from the recorder's file names."

### 5.3 Selection, keyboard and readout (D5)
- **Keyboard on the focused picture:**
  - ←/→: one minute; Shift+←/→: ten minutes; PageUp/PageDown: one hour;
  - Home/End: 00:00 and 23:59, stopping at the edges;
  - ↑/↓: one display row.
- **Pointer:** tap or click selects.
- **Visible state:** selection and focus are both shown.
- **Readout (always visible text):**
  - format (template, values filled from the data): "[HH:MM] UTC (nominal) · [lo]–[hi] Hz row: [L] dB re 1 µPa²/Hz — Mother Earth's average of [n] NOAA bands · NOAA count [c]";
  - the 10–435 Hz / above-435 Hz status of that row;
  - "outside the checked band" above 435 Hz, wording only.

### 5.4 The spectrum panel: how the clip's minute compares with the day (D6)
- **x axis:** log frequency, 10–2,000 Hz. **y axis:** 40–120 dB re 1 µPa²/Hz.
- **Line:** NOAA's **exact published values for 12:06** (1,088 bands, as printed to 0.1 dB).
- **Shaded band and line:** the day's **L5–L95** with **L50**, computed by Mother Earth per band from the 1,440 published minutes. These are order statistics (nearest rank), so they are the same on dB or power scales. Label: "the day's range at each frequency (5th–95th percentile and median of NOAA's 1,440 minute values), computed by Mother Earth".
- **Bracket:** 10–435 Hz, "checked against the recording".
- **Optional (D6 b):** the currently selected minute's display-row profile as a second, thinner line, labelled as row averages.
- **Measured facts the static summary may state (computed by Mother Earth):**
  - In **300–1,200 Hz** (575 bands), the recording's minute sits at a median of the **69th percentile** of the day (10th–90th of bands: 32–99).
  - In 10–100 Hz and 100–300 Hz it is at the median (49th).
  - It is **above the day's 95th percentile in 173 of 1,088 bands** and below the 5th in none.
  - Proposed sentence: "Between about 300 and 1,200 Hz, where its downward-sweeping tones are, the recording's minute is above the day's median in most bands; lower down it is typical of the day."

### 5.5 Not shown
- Bands below 10 Hz and above 2,000 Hz (NOAA "Unusable"; the 2,497.5 Hz column is NaN).
- Any audio for the day, any detection, classification or source claim, and any live or real-time suggestion.
- **No broadband line by default (D7).** Measured for context only, with a stated bandwidth assumption: 10–2,000 Hz per-minute band level 109.6–125.6 dB re 1 µPa², median 113.3, clip minute 114.9 (rank 1,081 of 1,440). The 435 Hz junction is reproduced from the erratum definition, but the MANTA reference code was not read.

## 6. Data, loading, switching and failure (targets until a preview measures them)

- **Files (D3):**
  - `assets/signals/soundscape/nrs11-20201115-hmd-day-r160.bin`: uint8 codes, 1,440 × 160 = **230,400 B** measured. 0 = below 40 dB; 1–160 = 40.0–120.0 dB in 0.5 dB steps; 255 = above 120 dB. Minute-major order.
  - `nrs11-20201115-hmd-clip-vs-day.json`: tenths of dB for the clip minute and L5/L50/L95 at all 1,088 bands. Compact JSON measured at **17,459 B**, plus a small header.
  - The frequencies are not shipped. The module derives them from the stated rule (integers 10–435; erratum centres for k = 2,640…3,301), and the builder test checks them against the CSV header.
  - `SOURCE.json`: a build record, never fetched by the page.
- **Module:** `signals-soundscape.js`, loaded only when the day view is chosen, with a pinned URL and SRI. The sha256 of both data files is embedded in the module and checked before use. Display metadata (credit, wording, row edges) is embedded too, so there is no separate metadata request.
- **States:** "Not loaded" → "Loading…" → shown | failure, with a Retry button. **15 s deadline** from Open.
- **Invalidation:** switching back to the recording, closing, leaving or `pagehide` invalidates the outgoing attempt (attempt token), so a late completion is discarded silently. This is the C3 contract.
- **Failure messages:**
  - "The day view could not be loaded (network)", for 404, network failure or the deadline;
  - "The day view's data did not match its record", for a sha256 or length mismatch, or a schema check failing (1,440 × 160 codes; codes only 0–160 or 255; clip row index 726; 1,088 bands);
  - nothing partial is drawn after any failure.
- **The recording view is unaffected** by any day-view failure, and vice versa.
- **Proposed caps (D9), 1 KB = 1000 B:**

| Resource | Measured or estimated | Proposed cap |
|---|---|---|
| `signals-soundscape.js` | est. 12,000–14,000 (C3's comparable module: 13,995) | **15,000** |
| day grid `.bin` | 230,400 (measured; exact by construction) | **230,400** (exact) |
| clip-vs-day `.json` | 17,459 (measured body) + header | **19,000** |
| first use (module + both data files) | ≈ 261,900–263,900 (module est. + 230,400 + ≈ 19,000) | **265,000** |
| `signals.html` static growth | est. 2,500–3,500 | **4,000** |
| signals-sound.js, FLAC, PNG | unchanged | **0 B change** (byte-identical) |

- **Alternative encoding (D3 b):** the same codes gzip-compressed, **140,962 B** measured, inflated in the browser with `DecompressionStream`. That cuts the transfer by about 89 KB but adds a browser-support dependency and a failure path. The other row counts were measured too:
  - R = 115: 165,600 raw / 105,558 gzip;
  - R = 230: 331,200 raw / 191,428 gzip.
- **Why not the full NOAA grid:** lossless 0.1 dB codes for all 1,088 bands are 3,133,440 B raw, and 1,350,480 B even after a time-delta transform and deflate. Too heavy for this page.

## 7. Risks and limits

1. **Two layers of processing:** NOAA's product, then Mother Earth's row averaging for the picture. Mitigation: the readout names it, and the spectrum panel uses NOAA's exact values.
2. **Undocumented details:** the second column, the 03:15:06 label, and whether row times mark the start of the minute. Mitigation: shown as printed and stated as not documented. The clip-minute agreement supports the start-of-minute reading for that row only.
3. **Navy redactions:** possible and undetectable from the data; stated (as in section 4).
4. **Calibration:** only 10–435 Hz is linked to the recording (§4).
5. **Day choice:** one day, chosen in section 4 for its recording. It is not a typical day or a season. The static text says "one day at one station".
6. **Papers read via summaries:** open item O1.
7. **Phone fit:** 1,440 minute columns on a 390 px screen means about 3.7 minutes per pixel. In the picture, where several minutes share a pixel the **loudest** is drawn (as in section 4). The readout always gives the single selected minute, and keyboard steps are per minute. Comfort at 390 px is to be shown at preview, not assumed.

## 8. Rights, credit and records
- **Rights:** NOAA PAD Open Data Policy, already read in full for section 4 (retained; sha256 `1e758b76…1efc`): "nonproprietary, publicly available, and with no restrictions placed upon their use". It covers recordings, products, metadata and documentation. Not a Creative Commons licence, and none is claimed. The caution areas still hold: calibrated levels only (here NOAA's own), self-noise stated as a limit, no detection, classification or localisation.
- **Credit on the page:** "NOAA NCEI, NRS Hybrid Millidecade Spectra (doi:10.25921/tr4q-xa94). Day picture and percentiles by Mother Earth; no NOAA endorsement implied."
- **Records at the release candidate (not now):**
  - Sources §4: add the HMD product as **shown**, not only as the comparison, with the full citation (§3.5);
  - REGISTER: amend the NRS entry's credit line from "used for the calibration comparison" to also cover display;
  - the overview's §4 row can stay unchanged (D10).
  - Filing the REGISTER change needs Chad's own line, as usual.
- **Personal data:** none goes into the repo or onto the page. The metadata file stays private on the Mac.

## 9. Tests that will prove a later build (obligations; not run)
**Builder** (`phase1/signals/build_soundscape.py` + test):
- pins both inputs;
- raw header read (duplicate `0`), with a control that a pandas-style rename fails the check;
- 1,440 rows after dropping seconds, with 03:15:06 kept as printed in the metadata;
- the NaN column excluded, with a control that a NaN in 10–2,000 Hz fails;
- the erratum-centre rule equals the header for every band, with a control that a shifted label fails;
- row edges and weights recomputed independently in the test;
- codes match the recomputation, and boundary codes 0, 160 and 255 are exercised;
- clip row index 726 equals the CSV 12:06 row exactly (all 1,088 values);
- L5/L50/L95 reproduce the JSON numbers in §5.4;
- sizes are within the caps;
- deterministic output (two builds give byte-identical files).

**UI** (`phase1/signals-soundscape-ui.test.cjs`, focused):
- nothing is fetched before the day view is chosen;
- the switch round trip leaves the recording view's DOM and network behaviour unchanged;
- the clip column is at 12:06, and "Jump" and "Hear this minute" work;
- keyboard: every key, with edges stopping;
- the readout text format and the above/below-435 wording;
- the spectrum panel draws the exact clip values and the 10–435 Hz bracket;
- caption and credit present;
- the 390 px layout shows no overflow;
- the static text works with the module blocked.

**Failure controls, each shown to bite on a deliberately broken copy:**
- 404 module; 404 grid; wrong sha256; truncated grid; out-of-range code;
- stalled fetch past 15 s;
- a late completion after switching back, which must draw nothing;
- Retry after a failure;
- `pagehide` mid-load.

**Affected existing suites (rerun because shared):**
- `signals-sound-ui` 87/87, which must not change, with signals-sound.js, the FLAC and the PNG byte-identical (sha256 checked);
- `signals-ui` 66/66 (catalogue and section shell);
- `smoke-fixes` 114/114 (run-lane guard);
- the privacy scan (no metadata personal fields in any built file).

Not rerun unless touched: Animals, the other sections, the historical gates.

**Release:** the manifest is extended from the C3 168-path one (+ module, 2 data files, SOURCE.json; signals.html and sources.html changed), with a pinned verifier, as usual.

## 10. Decisions for Chad (after GPT's review)

| # | Decision | Recommended | Alternatives |
|---|---|---|---|
| **D1** | Placement and opening | **Second view inside section 4 behind a switch ("The recording (1 minute)" / "The whole day (NOAA levels)"); own lazy module and data; released recording view byte-identical** | extend `signals-sound.js` (not possible within its 28,000 B cap without raising it and changing released bytes); a separate new section |
| **D2** | Day picture rows | **160 log-spaced rows, bandwidth-weighted mean PSD of NOAA bands, stated as Mother Earth's averaging; every minute kept** | 115 rows (lighter, coarser); 230 rows (heavier); nearest-band sampling without averaging (drops up to 15 of 16 bands per row at the top; not recommended) |
| **D3** | Data encoding | **(a) raw uint8 codes, 230,400 B, no decompression dependency** | (b) gzip + `DecompressionStream`, 140,962 B |
| **D4** | Colour scale | **Section 4's fixed 40–120 dB palette and states**, so the two views read alike | a day-specific scale (e.g. 45–100 dB): more contrast, but not comparable with the recording view |
| **D5** | Selection and readout | **§5.3: per-minute keyboard (with 10 min and 1 h steps), tap/click, visible focus, always-visible text readout naming row averaging and NOAA's count** | arrows only |
| **D6** | Spectrum panel | **(a) clip minute (NOAA exact) vs the day's L5–L95 and L50 (Mother Earth), 10–435 Hz bracket** | (b) also draw the selected minute's row profile; (c) no spectrum panel (picture only) |
| **D7** | Broadband context | **None** | a per-minute 10–2,000 Hz band-level strip, labelled Mother Earth's with its bandwidth assumption |
| **D8** | Wording | **§4 calibration text, §5 captions, the second column as "NOAA's per-minute count (likely seconds recorded)", 03:15:06 shown as printed, times "nominal UTC"** | shorter captions with details in Sources only |
| **D9** | Caps | **§6 table as proposed limits, measured at preview** | Chad sets other figures |
| **D10** | Records | **Sources §4 and the REGISTER credit line updated at RC (REGISTER on Chad's own line); overview unchanged** | add a §4 "processed day product" row to the overview (extra scope) |
| **D11** | Papers (O1) | **Read the erratum in full text (direct, not summarised) before the preview, by Claude or GPT; the build does not otherwise depend on it** | accept the data match alone |

## 11. Records and served-path check
- Records updated on this branch: plan rev 1.41 (§2 C8 status, §9 row); checklist rev 137; START-HERE §6 C8 line; STATUS entry.
- **0 served paths changed.** The C3 168-path manifest `--check` on a clean export of the branch head gives "equal: 168 paths", recorded in STATUS.
- Mac mirror: this document and the evidence folder are copied preserve-first into `~/Documents/Mother Earth/` for GPT. The private inputs stay in `_source-data/signals-sound/`.
- **Remaining SIGNALS items stay tracked** (plan §9). C8 moves from "remaining" to "assessment rev 1 for GPT review". C1, C4–C7, C9–C16 and C3b are unchanged.

## 12. Sources
- NOAA NCEI, NRS raw passive acoustic data, doi:10.7289/V5M32T0D (section 4).
- NOAA NCEI, Hybrid Millidecade Spectra at 1 Minute Resolution, NRS, doi:10.25921/tr4q-xa94 (retained day file and metadata).
- NOAA, "Fair Use of NOAA's Passive Acoustic Data, Algorithms and Documentation" (retained; section 4).
- Martin et al. (2021a), JASA Express Lett. 1, 011203, doi:10.1121/10.0003324, and erratum, JASA Express Lett. 1, 081201, doi:10.1121/10.0005818 (read online via summaries, not retained; O1).

## Revisions
| Rev | Date | Change |
|---|---|---|
| 1 | 10 Dec 2026 | First assessment for GPT review |
