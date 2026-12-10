# SIGNALS C3: Schumann long-term context — bounded assessment and proposal (rev 1)

Rev 1, 10 Dec 2026 · Claude · **docs only.** Nothing is built, acquired, contacted or deployed by this document. Times SAST.

- **Brief (Chad's go, 10 Dec):** start C3's bounded assessment using the retained inputs (plan rev 1.31 §2 C3). C3's deliverable in the plan: a monthly × hour (UT) view of mode-1 mean peak frequency, 1994–2014, labelled as long-term summaries and not a waveform. Plan acceptance: the aggregation stated exactly as the source documents it; gaps kept; modelled data kept separate; no spectrogram built from peak columns.
- **Scope kept:** retained inputs only (Mac `_source-data/signals-schumann/`, retained 4 Dec for section 8). No download, no account, no provider contact, no build. The record metadata and the paper were read again for method text (§2).
- **Evidence folder:** `reviews/evidence/2026-12-10-signals-c3-assessment/` — `analyse_c3.py` (standard library; sha256 `d6e48765…a0a8`) and its output `c3-assessment-results.json` (sha256 `c7639dea…16a0`). Every number below comes from that JSON unless marked otherwise.
- **For GPT:** review this file and the evidence folder. Decisions are D1–D9 in §8.

## 1. Bottom line

1. **Feasible, with one real problem that has to be decided before any build.** The retained file is intact (MD5 equal to Zenodo's for version 2.0, still the latest version on 10 Dec), complete in form (252 months × 24 UT hours, 1994/01–2014/12, no `nan`, every value 7.747–8.044 Hz) and openly licensed (CC BY 4.0).
2. **Twelve months in the file are exact copies of other months.** All 24 hourly values of each of these months equal, token for token, those of another month: **1998/12 and 1999/01–1999/09 repeat 1994/12 and 1995/01–1995/09** (ten months, four years apart), **2008/03 repeats 2008/02**, and **2012/09 repeats 2012/08**. Neither the record nor the paper mentions copying, filling or gaps. Chance is not a credible explanation (§4.3). **The plan's "gaps are kept" acceptance therefore cannot be met by showing the file as published**: if these are filled gaps, the file hides them.
3. **The aggregation is only partly documented.** The source documents each value as a **monthly mean frequency for one UT hour** of the first E<sub>Z</sub> mode, built from hourly frequency averages (52 windows of 35.8 s per hour under locally undisturbed conditions; 60 from 2020). It does **not** document how many days or hours stand behind each monthly value, how disturbed hours are treated, or how missing data are handled. That has to be said on the page, not inferred.
4. **Recommendation (D1):** build the view from the file with **both members of each identical pair withheld** (24 of 252 months, shown as a distinct "not shown" state with the reason), state the documented aggregation exactly and what is not documented, and keep the other choices of the section 8 release (lazy module, fixed scale, no audio). Optionally (D8, only on Chad's go) ask the dataset contact what happened in those months; the build does not wait for an answer.
5. **Alternative if Chad prefers:** hold C3 (status "blocked by evidence") until the authors explain, as was done for C16 amplitude. Both keep C3 tracked.

## 2. Inputs and what was read

| Item | Detail |
|---|---|
| Data file | `NCK_f1_1994-2014.txt`, 62,894 B, sha256 `2e8bf7bf…7a3db` (equal to section 8's record), MD5 `32a11369a58ad42a5848176b6d11211d` computed from the bytes: **equal to the Zenodo export (retained 4 Dec) and to the Zenodo versions API read 10 Dec**. |
| Also retained, not used | `NCK_f1_1996_03_05-10.txt` (no time column; section 8 §6.3), the Feb 2023 files already released in section 8, the record export JSON. |
| Not retained (not acquired) | `NCK_f2_1994-2009.txt` (47,954 B), `NCK_f3_2000-2009.txt` (30,026 B), `NCK_f1_ENSO.txt` (2,204 B), `model_f1–f3.txt` (25,129 B). See D9. |
| Version check (10 Dec) | Zenodo versions API for record 13220677, read raw in the browser pane before 06:48:02 SAST (clock reading taken after the read): **2 versions; 13220677 is version 2.0 with `is_last` true; record modified 2026-04-30T13:21:50Z** (unchanged since section 8's check); v1.0 (11064818) lists no files. |
| Record metadata | Description read in full from the raw export and the API (method text: complex demodulation in the 7–9, 13–15 and 19–21 Hz ranges, 100 Hz sampling; 52 windows of 35.8 s per hour under locally undisturbed conditions, 60 from 2020; standard deviations of hourly averages ±0.008–0.012 Hz for mode 1 under locally undisturbed conditions). It lists the long-term files but says nothing more about them. |
| Paper | Sátori et al. 2024, JGR Atmospheres 129, e2024JD041455. **Claude read the publisher full text directly this time** (browser pane, page text in full): §2.1 (SR data), §5.1 and Figure 3's caption, §6 and Figures 7–8, the Data Availability statement. Section 8 relied on GPT's direct reading of §2.1, §7 and Figure 9. Article licence CC BY-NC-ND 4.0 (separate from the dataset's CC BY 4.0); no article text or figure is to be rehosted. |
| Licence | Dataset CC BY 4.0 (record `license` id `cc-by-4.0`), already in REGISTER for section 8. Reuse with attribution, licence link and indication of changes. |

## 3. What the source documents about aggregation (stated exactly; paraphrased, not quoted at length)

- **Each hourly frequency** comes from the complex-demodulation method evaluated in 52 time windows of 35.8 s within one hour (60 from 2020) **under locally undisturbed conditions** (record description; paper §2.1, same text).
- **Monthly values:** paper §5.1 describes Figure 3a as monthly mean frequency values of the first E<sub>Z</sub> mode at NCK, one value per month, over 1994–2015; Figure 3b–d use monthly means restricted to 07–10, 14–17 and 20–23 UT. The retained file carries **one monthly mean per UT hour** (24 per month). The paper's one-value-per-month series is consistent with a mean over the 24 hours, but the paper does not say so for this file, and the file ends in 2014, not 2015.
- **Not documented anywhere read:** the number of days (or valid hours) in each monthly mean; whether disturbed hours are excluded or how; how months with missing data are handled; whether any month was filled. Data Availability points only to the Zenodo record.
- **Proposed page wording (D5):** "Each cell is the published monthly mean of the hourly mode-1 peak frequency at that UT hour. The source does not say how many days stand behind each month, or how disturbed or missing hours were handled."

## 4. Measured findings (`c3-assessment-results.json`)

### 4.1 Form
- Header `year/month`, then `0 UT` … `23 UT`, trailing tab. **252 rows, 1994/01 to 2014/12, every month present and in order**; 24 tokens per row; every token matches `d.ddde±dd`; **0 `nan`**; 0 malformed tokens.
- Values: 6,048; **min 7.747 Hz (2011/01, 08 UT); max 8.044 Hz (2002/05, 23 UT)**; mean of all cells 7.884 Hz; 0 outside the 7–9 Hz demodulation range. Printed precision 0.001 Hz (resolution, not uncertainty).

### 4.2 Computed by Mother Earth (context only; not source values)
- Yearly mean of the 24-hour row means: lowest 2009 (7.8567) and 1996 (7.8591); highest 2002 (7.9257). Calendar-month means: lowest November–January (7.860–7.864), highest May (7.9149). These match the paper's description of solar-cycle minima (1996, 2009/2010), maximum (2002) and NH-summer maxima; that is agreement in direction only, not a reproduction of Figure 3.
- Daily range per month (max − min of the 24 values): 0.033–0.164 Hz, mean 0.100 Hz.
- Hour of each month's minimum: mostly 07–08 UT (127 of 252) or 19 UT (38); maximum mostly 14 UT (83), 09–10 UT (68) or 13 UT (32).

### 4.3 Identical months
- **12 months equal another month exactly in all 24 tokens** (`identical_row_groups`):
  - 1994/12 = 1998/12; 1995/01–1995/09 = 1999/01–1999/09 (ten consecutive months, offset exactly four years);
  - 2008/02 = 2008/03;
  - 2012/08 = 2012/09.
- **Base rate:** a given hour's value equals the previous month's same-hour value in 152 of 6,024 month-to-month comparisons (2.5 %). A month matching another in all 24 hours by chance would be of the order of 0.025<sup>24</sup>, i.e. not credible. Apart from the two pairs above, the most hours any month shares with the previous month is 5 (2008/02 vs 2008/01).
- **Effect if shown as published:** 1999's yearly mean of row means (7.8772) sits below both 1998 (7.8967) and 2000 (7.9089) partly because nine of its months carry 1995's values (a solar-minimum-side year). Any yearly or long-term reading would be biased by the copies.
- **What cannot be told from the evidence:** which member of each pair is the measured month (if either), and why. Copying forward to fill a gap is a plausible explanation, but it is an inference and is not stated anywhere. The published Figure 3a, at the resolution available on the publisher page, cannot settle whether 1999 repeats 1995 (Claude looked; not a finding either way).

### 4.4 Candidate display derivative (draft schema, size only)
- Compact JSON with source identity, quantity, units, first month, 252 × 24 values exactly as printed: **36,365 B, 8,143 B gzip** (sha256 `bc96e2b7…171f`); every value equals its source token. The final schema (withheld cells as `null` plus reason codes) will be re-measured before any pin is frozen.

## 5. Proposed experience (for decisions; nothing is built)

- **Where:** inside the released section 8 panel, a second view "21 years at one station (1994–2014)" opened separately, after the Feb 2023 view. The released Feb 2023 view, its data and caps stay unchanged.
- **Chart (D2):** a month × UT-hour grid (252 columns or rows × 24 hours) coloured by mode-1 peak frequency on a **fixed** scale (proposed 7.74–8.06 Hz, covering every value with margin), with a labelled colour key in Hz. **Withheld months** drawn in a distinct hatched "not shown" state, never coloured as data and never interpolated. Year ticks; UT hour axis 0–23.
- **This is not a spectrogram.** The vertical axis is UT hour, not frequency; colour is the peak frequency of one mode, not power. Caption: "Long-term summaries: published monthly means of mode-1 peak frequency for each UT hour. Not a recording, waveform or spectrum."
- **Readout (D3):** keyboard and pointer step through cells: "March 2003, 14 UT: 7.951 Hz (published monthly mean)", or "June 1999: not shown — identical in the source to June 1995; the source does not explain why."
- **Static text in `signals.html` (works without the module):** the documented aggregation and what is not documented (§3); the withheld-month list with the reason; the standard deviations of **hourly** averages with their "locally undisturbed" qualification, never drawn as error bars and never presented as the uncertainty of a monthly mean; the C16 statement that amplitude is not shown; "One station's view, not a global map"; "Not evidence of effects on health, mood or consciousness."
- **Computed context (D4):** none by default. If Chad wants it, a side strip of yearly means of row means, labelled "calculated by Mother Earth from the shown months", recomputed **without** the withheld months.
- **Not shown:** amplitude (C16), model files (none retained; modelled data never on measured axes), modes 2 and 3 long-term (D9), audio, the March 1996 file, any event attribution.
- **Link back:** text noting that the Feb 2023 example (released) lies outside this file's 1994–2014 span; no marker is drawn for it.

## 6. Data, loading, failure and caps (estimates until a preview measures them)

- **One data file** (name proposed) `assets/signals/schumann/nck-f1-1994-2014-monthly-hourly.json`. Builder `phase1/signals/build_schumann_longterm.py` (standard library) **enforces** the retained file's sha256 and MD5, the 252 × 24 shape, token-exact values, and writes `null` exactly at the D1 cells with a reason code per withheld month; it fails on any other mismatch.
- **Loading and lifecycle:** the section 2 / section 8 contract unchanged (nothing loads until Open; generation token; one 15 s deadline; size → hash → parse; integrity, size or schema failure terminal; network failure retryable; drawing failure withdraws the view; late results dropped; static content stays).
- **Caps (D7, estimates):** data ≤ 38,000 B decoded (draft 36,365 B before nulls and reason codes); module ≤ 14,000 B (one grid, key and readout; section 8's module is 13,838 B); first use of this view ≤ 52,000 B; static `signals.html` growth ≤ 3,500 B; the released section 8 caps unchanged.
- **Cost:** none. Static files on GitHub Pages; no hub change.

## 7. Risks and limits

- **Copied months (§4.3)** are the main risk: showing them as data would present unexplained duplicates as observations. D1 decides the treatment.
- **Undocumented counts:** a month built from a few days and one built from thirty look the same. Stated, not hidden.
- **Undocumented time-label basis:** "0 UT" is taken as the label of the hour the source supplies; whether it is the start, centre or end of the hour is not documented. The caption says so (section 8 R1 precedent).
- **Solar-cycle and seasonal reading:** the page may say the values are lower near solar minimum and higher in NH summer only with the paper cited, never as Mother Earth's own finding, and never as a lightning-only cause (section 8 wording precedent).
- **Version drift:** Zenodo recheck stays yearly (next due Dec 2027) and before any candidate is frozen.
- **Carried page limits** (Safari/iPhone, screen readers, bfcache, slow networks) stay as recorded (V1–V4).

## 8. Decisions for Chad (after GPT's review)

| # | Decision | Recommended | Alternatives |
|---|---|---|---|
| D1 | Identical months | **(b) Withhold both members of each identical pair** (24 months: 1994/12–1995/09, 1998/12–1999/09, 2008/02–03, 2012/08–09), each marked "identical in the source to <month>; not explained by the source" | (a) withhold only the later copy (12 months), which assumes the earlier one is measured; (c) show all as published with a note; (d) hold C3 until the authors explain (contact only on Chad's go) |
| D2 | Chart form | **Month × UT-hour grid, fixed 7.74–8.06 Hz colour scale, distinct "not shown" state** | line chart of selected UT hours across years; 12-month climatology only |
| D3 | Readout | **Keyboard and pointer, value to 0.001 Hz "published monthly mean", reason text for withheld months** | pointer only |
| D4 | Computed context | **None by default** | yearly-mean strip recomputed without withheld months, labelled as calculated |
| D5 | Aggregation wording | **§3 proposed wording, plus the undocumented items listed** | shorter caption with the details in Sources only |
| D6 | Placement and loading | **Second view inside section 8, own lazy module and data file; released Feb 2023 view unchanged** | extend `signals-schumann.js` (would change released bytes and the section 8 pins) |
| D7 | Caps | **§6 figures as targets, measured at preview** | Chad sets other figures |
| D8 | Enquiry to the dataset contact about the identical months and per-month counts | **Draft only, sent by Chad only if he wants; no build dependency** | no enquiry; or D1(d) waiting on a reply |
| D9 | Modes 2 and 3 long-term files (not retained) | **Not in C3.** Tracked as an optional later extension (would need an announced ~78 KB download and the same duplicate checks) | include now (needs a download go) |

## 9. Tests that will prove a later build (obligations, not yet run)

- **Builder:** every non-withheld value equals its source token; withheld cells exactly the D1 set with the right reason codes; any changed header, missing month, `nan`, out-of-range value, wrong hash or an extra withheld cell fails.
- **Duplicate guard:** the builder recomputes identical-month groups from the source and fails if they differ from the pinned D1 list (catches a new Zenodo version silently changing the copies).
- **Page:** zero requests before Open; on Open exactly the module and the data file; 252 × 24 cells with withheld cells in the "not shown" state; readout text and precision; static content without the module; integrity, schema, timeout, abort and late-result states; keyboard; 390 px layout; the released Feb 2023 view's tests unchanged (focused section 8 suite only, plus the shared Signals loader checks the change touches; no Animals checks).
- **Break controls, each shown to catch its named defect:** a withheld month drawn with a value; a value altered by 0.001 Hz; colour scale made auto-fitting; the "not a spectrogram" caption removed; a withheld month interpolated from neighbours.
- **Served comparison:** this assessment changes **0 of 165** served paths (docs and evidence only).

## 10. Sources

- Zenodo record 13220677 (version 2.0): https://zenodo.org/records/13220677 ; DOI https://doi.org/10.5281/zenodo.13220677 ; versions API `https://zenodo.org/api/records/13220677/versions` (read raw 10 Dec).
- Sátori, G., Bozóki, T., Williams, E., Prácser, E., Herein, M., Albrecht, R. I., Beltran, R. P. (2024). JGR Atmospheres 129, e2024JD041455. https://doi.org/10.1029/2024JD041455 (publisher full text read directly by Claude, 10 Dec; §2.1, §5.1, Figure 3 caption, §6, Data Availability).
- Creative Commons CC BY 4.0: https://creativecommons.org/licenses/by/4.0/
- Section 8 assessment: `docs/concepts/SIGNALS-SECTION8-ASSESSMENT-AND-PROPOSAL.md` rev 2 (§6.2, D8); plan `docs/concepts/SIGNALS-COMPLETION-PLAN.md` §2 C3, C16.

## Revisions
- Rev 1, 10 Dec 2026: first assessment from retained inputs; identical-month finding; D1–D9 for GPT's review.
