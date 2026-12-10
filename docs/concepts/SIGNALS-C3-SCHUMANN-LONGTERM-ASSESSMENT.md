# SIGNALS C3: Schumann long-term context — bounded assessment and proposal (rev 2)

Rev 2, 10 Dec 2026 · Claude · **docs only.** Nothing is built, acquired, contacted or deployed by this document. Times SAST.

- **Brief (Chad's go, 10 Dec):** start C3's bounded assessment using the retained inputs (plan §2 C3). C3's deliverable in the plan: a monthly × hour (UT) view of mode-1 mean peak frequency, 1994–2014, labelled as long-term summaries and not a waveform. Plan acceptance: the aggregation stated exactly as the source documents it; gaps kept; modelled data kept separate; no spectrogram built from peak columns.
- **Scope kept:** retained inputs only (Mac `_source-data/signals-schumann/`, retained 4 Dec for section 8). No download, no account, no provider contact, no build. The record metadata and the paper were read again for method text (§2).
- **Evidence folder:** `reviews/evidence/2026-12-10-signals-c3-assessment/` — `analyse_c3.py` (standard library; sha256 `d6e48765…a0a8`) and its output `c3-assessment-results.json` (sha256 `c7639dea…16a0`), both unchanged since rev 1. Every number below comes from that JSON unless marked otherwise.
- **GPT's review of rev 1** (filed unchanged): `reviews/2026-12-10-signals-c3-assessment-review-gpt.md` (9,737 B, sha256 `f95584da9744f249b77a115df2e69d0e0b66dfea8f746ce2f8ffbb21ac6d5b2c`) and its evidence `reviews/evidence/2026-12-10-signals-c3-assessment-review-gpt/SIGNALS-C3-ASSESSMENT-REVIEW-EVIDENCE-2026-12-10.zip` (12,355 B, sha256 `602b661b350904a38f130d68d5f1633292ee825507a9121520191963796cb6d9`); both equal GPT's originals in `~/Documents/ChatGPT/Mother Earth/`. Verdict: **feasibility/direction PASS; proposal REVISE R1–R2**, plus small record corrections and EarthScope wording. GPT's independent parser and its rerun of `analyse_c3.py` agree with every number here.
- **For GPT (focused recheck):** R1 and R2 are answered in §0; the changed sections are §1, §2, §4.2, §4.3, §5, §6, §7, §8 and §9.

## 0. Response to GPT's review

| Item | Where | Change |
|---|---|---|
| **R1** identical rows, not an established copying or gap history | §1, §4.3, §7, D1, D4; plan, checklist, START-HERE, STATUS (attributed clarification) | The `0.025^24` figure and the "chance is not credible" claim are **withdrawn** (no probability model supports them). The finding is now **"12 identical month-pairs involving 24 months"**, with no direction of copying asserted. "Gaps cannot be kept by showing the published file" and "any yearly reading would be biased" are replaced by **"underlying missingness cannot be verified, and the unexplained identical rows may affect interpretation"**. Copying or gap filling stays an explicitly hypothetical explanation. D1(b) is framed as **Mother Earth's own exclusion** (228 months, 5,472 values shown), with GPT's specific reason text; remaining rows are stated as not independently verified. D4, if chosen later, carries included-month counts. |
| **R2** concrete grid and view switching | §5, §6, D2, D3, D6, §9 | Orientation fixed (months left to right, UT hour on the vertical axis, 00 UT at the top). Narrow screens use **seven-year windows** with Earlier/Later controls (no 252 targets squeezed into 390 px). Keyboard selection, boundary behaviour, visible selection and focus, and an always-visible text readout specified; "pointer only" removed from D3. "Open" defined as opening the C3 view; switching between the Feb 2023 view and C3 defined, with invalidation and stale-completion rules carried through the full 15 s contract. A delayed-switch/return fault control added. The 52,000 B first-use limit scoped to the C3 module and data only. |
| Source hash suffix | §2 | `2e8bf7bf…7a3db` corrected to **`2e8bf7bf…ad991`** (full hash given). |
| Range wording | §4.2 | "Daily range" renamed **range across the monthly mean UT-hour profile**. |
| C3b | D9; plan §9; START-HERE | Stated as a **proposed optional addition**: not an accepted completion obligation and not a download authorisation. |
| Plan pointers | START-HERE §0, checklist §1 | Updated to the current plan revision (1.33). |
| EarthScope wording | `docs/concepts/SIGNALS-EARTHSCOPE-15DEC-DECISION.md` rev 2 (main) | Question reframed as GPT recommends; no promise of future availability; sizes labelled estimates. |

## 1. Bottom line

1. **Feasible, with one data-quality matter to decide before any build.** The retained file is intact (MD5 equal to Zenodo's for version 2.0, the newest listed version on 10 Dec), complete in form (252 months × 24 UT hours, 1994/01–2014/12, no `nan`, every value 7.747–8.044 Hz) and openly licensed (CC BY 4.0).
2. **The file contains 12 identical month-pairs involving 24 months.** In each pair, all 24 hourly values are equal token for token: **1994/12 and 1998/12; 1995/01–1995/09 and 1999/01–1999/09** (ten pairs, four years apart); **2008/02 and 2008/03**; **2012/08 and 2012/09**. Neither the record nor the paper mentions them. The material checked cannot say which member (if either) is the measured month, whether a gap was filled, or what the true values were. **Underlying missingness therefore cannot be verified, and the unexplained identical rows may affect interpretation.** Copying to fill gaps is one possible explanation and is only a hypothesis.
3. **The aggregation is only partly documented.** The source documents each value as a **monthly mean frequency for one UT hour** of the first E<sub>Z</sub> mode, built from hourly frequency averages (52 windows of 35.8 s per hour under locally undisturbed conditions; 60 from 2020). It does **not** document how many days or hours stand behind each monthly value, how disturbed hours are treated, or how missing data are handled. The page says so rather than inferring it.
4. **Recommendation (D1):** as a Mother Earth precaution, **withhold both members of all 12 pairs** (24 months) and show the other **228 months (5,472 values)**. Each withheld month carries a specific reason: "Withheld by Mother Earth: this published monthly row is identical to [paired month]; the source material checked does not explain the match." It is our exclusion, not a month the source marks as missing. The page also says the shown rows are not independently verified as complete or free of filling. Nothing is interpolated. State the documented aggregation exactly, and keep the section 8 release's other choices (lazy loading, fixed scale, no audio). An enquiry to the dataset contact is optional (D8, only on Chad's go); the build does not wait for it.
5. **Alternative if Chad prefers:** hold C3 ("blocked by evidence") until the authors explain, as for C16 amplitude. Either way C3 stays tracked.

## 2. Inputs and what was read

| Item | Detail |
|---|---|
| Data file | `NCK_f1_1994-2014.txt`, 62,894 B, sha256 **`2e8bf7bfe41c5f7f470b33f178d415bb9e910c97ba59774f6caca5b811fad991`** (equal to section 8's record), MD5 `32a11369a58ad42a5848176b6d11211d` computed from the bytes: **equal to the Zenodo export (retained 4 Dec) and to the Zenodo versions API read 10 Dec**. *(Rev 1 printed the sha256 suffix wrongly as `…7a3db`; corrected per GPT.)* |
| Also retained, not used | `NCK_f1_1996_03_05-10.txt` (no time column; section 8 §6.3), the Feb 2023 files already released in section 8, the record export JSON. |
| Not retained (not acquired) | `NCK_f2_1994-2009.txt` (47,954 B), `NCK_f3_2000-2009.txt` (30,026 B), `NCK_f1_ENSO.txt` (2,204 B), `model_f1–f3.txt` (25,129 B). See D9. |
| Version check (10 Dec) | Zenodo versions API for record 13220677, read raw in the browser pane before 06:48:02 SAST (clock reading taken after the read): **2 versions listed; 13220677 is version 2.0 with `is_last` true; record modified 2026-04-30T13:21:50Z** (unchanged since section 8's check); v1.0 (11064818) lists no files. GPT's browser read agrees (2.0 the newest listed). |
| Record metadata | Description read in full from the raw export and the API (method text: complex demodulation in the 7–9, 13–15 and 19–21 Hz ranges, 100 Hz sampling; 52 windows of 35.8 s per hour under locally undisturbed conditions, 60 from 2020; standard deviations of hourly averages ±0.008–0.012 Hz for mode 1 under locally undisturbed conditions). It lists the long-term files but says nothing more about them. |
| Paper | Sátori et al. 2024, JGR Atmospheres 129, e2024JD041455. **Claude read the publisher full text directly** (browser pane, page text in full): §2.1 (SR data), §5.1 and Figure 3's caption, §6 and Figures 7–8, the Data Availability statement. GPT also read the primary full text for this review. Article licence CC BY-NC-ND 4.0 (separate from the dataset's CC BY 4.0); no article text or figure is to be rehosted. |
| Licence | Dataset CC BY 4.0 (record `license` id `cc-by-4.0`), already in REGISTER for section 8. Reuse with attribution, licence link and indication of changes. |

## 3. What the source documents about aggregation (stated exactly; paraphrased, not quoted at length)

- **Each hourly frequency** comes from the complex-demodulation method evaluated in 52 time windows of 35.8 s within one hour (60 from 2020) **under locally undisturbed conditions** (record description; paper §2.1, same text).
- **Monthly values:** paper §5.1 describes Figure 3a as monthly mean frequency values of the first E<sub>Z</sub> mode at NCK, one value per month, over 1994–2015; Figure 3b–d use monthly means restricted to 07–10, 14–17 and 20–23 UT. The retained file carries **one monthly mean per UT hour** (24 per month). The paper does not say how its one-value-per-month series relates to this file, and **the file ends in 2014 while the paper's figures extend to 2015**; the two are kept distinct.
- **Not documented in the material checked:** the exact aggregation recipe; the number of days (or valid hours) in each monthly mean; whether or how disturbed hours are excluded; how months with missing data are handled; whether any month was filled. Data Availability points only to the Zenodo record.
- **Proposed page wording (D5):** "Each cell is the published monthly mean of the hourly mode-1 peak frequency at that UT hour. The source does not say how many days stand behind each month, or how disturbed or missing hours were handled."

## 4. Measured findings (`c3-assessment-results.json`)

### 4.1 Form
- Header `year/month`, then `0 UT` … `23 UT`, trailing tab. **252 rows, 1994/01 to 2014/12, every month present and in order**; 24 tokens per row; every token matches `d.ddde±dd`; **0 `nan`**; 0 malformed tokens.
- Values: 6,048; **min 7.747 Hz (2011/01, 08 UT); max 8.044 Hz (2002/05, 23 UT)**; mean of all cells 7.884 Hz; 0 outside the 7–9 Hz demodulation range. Printed precision 0.001 Hz (resolution, not uncertainty).

### 4.2 Computed by Mother Earth (context only; not source values)
- Yearly mean of the 24-hour row means (all 252 rows, before any withholding): lowest 2009 (7.8567) and 1996 (7.8591); highest 2002 (7.9257). Calendar-month means: lowest November–January (7.860–7.864), highest May (7.9149). These agree in direction with the paper's description of solar-cycle minima (1996, 2009/2010), maximum (2002) and NH-summer maxima; that is not a reproduction of Figure 3.
- **Range across the monthly mean UT-hour profile** (max − min of each month's 24 published values): 0.033–0.164 Hz, mean 0.100 Hz. This is not a measured individual day's range, nor a monthly mean of daily ranges. *(Rev 1 called it "daily range"; corrected per GPT.)*
- Hour of each month's profile minimum: mostly 07–08 UT (127 of 252) or 19 UT (38); maximum mostly 14 UT (83), 09–10 UT (68) or 13 UT (32).

### 4.3 Identical month-pairs
- **12 identical month-pairs involving 24 months** (`identical_row_groups`): every one of the 24 hourly tokens is equal within each pair:
  - 1994/12 and 1998/12; 1995/01–1995/09 and 1999/01–1999/09 (ten consecutive pairs, offset exactly four years);
  - 2008/02 and 2008/03;
  - 2012/08 and 2012/09.
- **Context measured:** a given hour's value equals the previous month's same-hour value in 152 of 6,024 month-to-month comparisons (2.5 %). Apart from the two adjacent pairs above, the most hours any month shares with the previous month is 5 (2008/02 against 2008/01). This is description, not a probability model: no claim is made about how likely the pairs are by chance. *(Rev 1 gave a `0.025^24` figure and called chance "not credible"; withdrawn per GPT R1, because it assumed independent, identically distributed matches that the analysis does not establish.)*
- **What cannot be told from the material checked:** which member of a pair is the measured month (if either); whether a gap was filled; what true values would have been; and therefore how much the pairs affect any long-term reading. Copying forward to fill gaps is one possible explanation and is **a hypothesis only**. The published Figure 3a, at the resolution available on the publisher page, does not settle the question (Claude looked; not a finding either way).
- **Effect:** underlying missingness cannot be verified, and the unexplained identical rows may affect interpretation (for example, of the years 1995, 1999, 2008 and 2012). No size of effect is claimed.

### 4.4 Candidate display derivative (draft schema, size only)
- Compact JSON with source identity, quantity, units, first month, 252 × 24 values exactly as printed: **36,365 B, 8,143 B gzip** (sha256 `bc96e2b7…171f`); every value equals its source token. The final schema (withheld cells as `null` plus reason codes) will be re-measured before any limit is frozen.

## 5. Proposed experience (for decisions; nothing is built)

### 5.1 Where it sits and how it opens
- **Inside the released section 8 panel, a second view** "21 years at one station (1994–2014)", reached by a view switch beside the released "11 days" (Feb 2023) view. The released view, its data, module and limits stay unchanged.
- **"Open" means opening the C3 view** (choosing "21 years"). Opening section 8, or the Feb 2023 view, loads **nothing** of C3. The C3 module and data are requested only when the C3 view is chosen.

### 5.2 The grid (D2)
- **Orientation:** months run **left to right** (1994/01 at the left); **UT hour on the vertical axis, 00 UT at the top, 23 UT at the bottom**; one cell per month and hour. Colour is mode-1 peak frequency on a **fixed** scale, proposed 7.74–8.06 Hz (covering every value with margin), with a labelled key in Hz. Year ticks on the horizontal axis; hour ticks every 3 h.
- **Wide screens** (chart area at least 756 px, i.e. 3 px per month): all 252 months in one view.
- **Narrower screens** (including 390 px): **seven-year windows** of 84 months — 1994–2000, 2001–2007, 2008–2014 — with **Earlier** and **Later** buttons and the window's years named in text (for example "Showing 2001–2007, window 2 of 3"). At 390 px this gives about 4 px per month. Buttons are disabled at the first and last window.
- **Withheld months:** a distinct hatched "withheld" state, never coloured as data, never zero, never interpolated. The key explains the hatch.
- **This is not a spectrogram.** The vertical axis is UT hour, not frequency; colour is the peak frequency of one mode, not power. Caption: "Long-term summaries: published monthly means of mode-1 peak frequency for each UT hour. Not a recording, waveform or spectrum."

### 5.3 Selection, keyboard and readout (D3)
- **One focusable chart** with a visible focus ring; the **selected cell** has a visible high-contrast outline that does not depend on its colour. Default selection on opening: the first shown (non-withheld) month of the current window at 00 UT.
- **Keys:** Left/Right move one month; Up/Down move one hour; Home/End go to the first/last month of the current window; PageUp/PageDown move 12 months. Movement **stops at the edges**: Up stops at 00 UT, Down at 23 UT; Left at 1994/01, Right at 2014/12. In windowed mode, moving past a window edge switches to the adjacent window and keeps the selection; at the first or last window it stops. Withheld months can be selected (so their reason can be read).
- **Pointer or touch:** a tap or click selects the nearest cell; hover alone never changes the readout.
- **Readout, always visible as text below the chart** (independent of colour and pointer): "March 2003, 14 UT: 7.951 Hz (published monthly mean)", or "June 1999: withheld by Mother Earth — this published monthly row is identical to June 1995; the source material checked does not explain the match." It updates on selection, and is exposed to assistive technology politely (device and VoiceOver testing remain carried as V1–V2; this proposal does not claim they ran).

### 5.4 Static text in `signals.html` (works without the module)
- The documented aggregation and what is not documented (§3); the withheld-month list with the reason, and the statement that it is Mother Earth's exclusion, not a source-marked gap; that the shown rows are not independently verified as complete or free of filling; the standard deviations of **hourly** averages with their "locally undisturbed" qualification, never drawn as error bars and never presented as the uncertainty of a monthly mean; the C16 statement that amplitude is not shown; "One station's view, not a global map"; "Not evidence of effects on health, mood or consciousness."

### 5.5 Not shown
- Computed context (D4: none by default); amplitude (C16); model files (none retained; modelled data never on measured axes); modes 2 and 3 long-term (D9); audio; the March 1996 file; any event attribution. A text note says the Feb 2023 example lies outside this file's 1994–2014 span; no marker is drawn for it.

## 6. Data, loading, switching, failure and limits (targets until a preview measures them)

- **One data file** (name proposed) `assets/signals/schumann/nck-f1-1994-2014-monthly-hourly.json`, and **one module** (proposed `signals-schumann-longterm.js`), separate from the released `signals-schumann.js` and its data. Builder `phase1/signals/build_schumann_longterm.py` (standard library) **enforces** the retained file's sha256 and MD5, the 252 × 24 shape and token-exact values, recomputes the identical-month groups and fails if they differ from the pinned D1 list, and writes `null` exactly at the D1 cells with a reason code naming the paired month; it fails on any other mismatch.
- **Loading contract (carried in full from sections 2 and 8):** a generation token is taken when the C3 view is chosen, **before the module script is inserted**, and checked when the module loads **before it activates**, after every await, after data verification (size → hash → parse → schema), after preparation, and **immediately before reveal**, together with the elapsed-time check against **one 15 s deadline** covering module insertion, verification, preparation and final reveal. Integrity, size or schema failure is terminal for that attempt (no retry loop; choosing the view again re-checks once); network failure or timeout is retryable ("Try again" starts a new generation); a drawing failure withdraws the grid and readout, never reports ready, and keeps the static content.
- **Switching and leaving:** switching to the Feb 2023 view, closing section 8, leaving the section, or `pagehide` **invalidates the outgoing C3 attempt** and aborts its fetches. A stale completion **must not** reveal a chart, change the active readout, change the view state, or clear a newer attempt's timer; it is dropped. Switching back to C3 starts a new generation (cached bytes may be reused only after the same verification). The released Feb 2023 view keeps its own contract and is not disturbed by C3 attempts.
- **Limits (D7, proposed; none of the existing caps is raised):** C3 data ≤ 38,000 B decoded (draft 36,365 B before nulls and reason codes); C3 module ≤ 14,000 B (section 8's module is 13,838 B); **first use of the C3 view ≤ 52,000 B, counting only the C3 module and C3 data**; any enclosing section or shared requests are reported separately; static `signals.html` growth ≤ 3,500 B. Data and module figures stay proposed limits until the final null/reason schema and the module are measured.
- **Cost:** none. Static files on GitHub Pages; no hub change.

## 7. Risks and limits

- **Identical month-pairs (§4.3):** showing them as data would present unexplained identical rows as independent observations; D1 decides the treatment. Even with D1(b), the 228 shown months are not independently verified as complete or free of filling, and the page says so.
- **Undocumented counts:** a month built from a few days and one built from thirty look the same. Stated, not hidden.
- **Undocumented time-label basis:** "0 UT" is taken as the label of the hour the source supplies; whether it is the start, centre or end of the hour is not documented. The caption says so (section 8 R1 precedent).
- **Solar-cycle and seasonal reading:** the page may describe lower values near solar minimum and higher values in NH summer only with the paper cited, never as Mother Earth's own finding, and never as a lightning-only cause (section 8 wording precedent).
- **Version drift:** Zenodo recheck stays yearly (next due Dec 2027) and before any candidate is frozen; the builder's duplicate guard catches a changed file.
- **Carried page limits** (Safari/iPhone, screen readers, bfcache, slow networks) stay as recorded (V1–V4).

## 8. Decisions for Chad (after GPT's focused recheck)

| # | Decision | Recommended | Alternatives |
|---|---|---|---|
| D1 | Identical month-pairs | **(b) Mother Earth withholds both members of all 12 pairs** (24 months: 1994/12, 1995/01–09, 1998/12, 1999/01–09, 2008/02–03, 2012/08–09); 228 months (5,472 values) shown; each withheld month reads "Withheld by Mother Earth: this published monthly row is identical to [paired month]; the source material checked does not explain the match."; shown rows stated as not independently verified | (a) withhold only the later member of each pair (12 months), which assumes the earlier one is the measured month; (c) show all 252 as published with a note; (d) hold C3 until the authors explain (contact only on Chad's go) |
| D2 | Grid | **§5.2: months left to right, UT hour vertical (00 UT top), fixed 7.74–8.06 Hz scale, all 252 months on wide screens, seven-year windows with Earlier/Later on narrow screens, hatched withheld state** | line chart of selected UT hours across years; 12-month climatology only; a different window length |
| D3 | Selection and readout | **§5.3: keyboard (arrows, Home/End, PageUp/PageDown, stopping at edges), tap/click to select, visible selection and focus, always-visible text readout with value to 0.001 Hz or the withheld reason** | the same with fewer keys (arrows only); no pointer-only option is offered |
| D4 | Computed context | **None by default** | a yearly strip labelled "mean of the shown monthly summaries", showing the included-month count for each year (for example 1995: 3 of 12; 1999: 3 of 12), never presented as a complete calendar-year estimate |
| D5 | Aggregation wording | **§3 proposed wording, plus the undocumented items listed** | shorter caption with the details in Sources only |
| D6 | Placement, opening and switching | **Second view inside section 8 behind a view switch; "Open" = choosing the C3 view; own lazy module and data; switching, close, leave and pagehide invalidate the outgoing attempt (§6); released Feb 2023 view unchanged** | extend `signals-schumann.js` (would change released bytes and the section 8 pins) |
| D7 | Limits | **§6 figures as proposed limits, measured at preview; first-use limit scoped to C3 resources** | Chad sets other figures |
| D8 | Enquiry to the dataset contact about the identical pairs and per-month counts | **Optional: draft only, sent by Chad only if he wants; no build dependency** | no enquiry; or D1(d), waiting on a reply |
| D9 | Modes 2 and 3 long-term files (not retained) | **Leave them out of C3.** "C3b" is recorded only as a **proposed optional addition**: not an accepted completion obligation and not a download authorisation; it would need Chad's choice, an announced ~78 KB download and the same duplicate checks | include in C3 (needs a download go) |

## 9. Tests that will prove a later build (obligations, not yet run)

- **Builder:** every non-withheld value equals its source token; withheld cells exactly the D1 set with reason codes naming the right paired month; any changed header, missing month, `nan`, out-of-range value, wrong hash or extra withheld cell fails. **Duplicate guard:** identical-month groups recomputed from the source must equal the pinned D1 list.
- **Loading and switching:** zero C3 requests when section 8 or the Feb 2023 view opens; on choosing C3 exactly the C3 module and C3 data; integrity, schema, size, timeout, abort and late-result states; **switch to Feb 2023 and back while C3 is delayed** (module and data each delayed in turn): the stale attempt never reveals, never changes the active readout or view state, never clears the newer attempt's timer, and the newer attempt completes; close, leave and pagehide during a delayed attempt behave the same; the released Feb 2023 view's tests unchanged.
- **Grid and readout:** 252 × 24 cells on a wide layout, 84 × 24 per window on a 390 px layout with working Earlier/Later controls and disabled end buttons; withheld cells in the hatched state and readable with their reason; keyboard movement and every edge stop (00/23 UT, 1994/01, 2014/12, window crossing); visible selection outline and focus; readout text and precision independent of colour and hover; static content without the module.
- **Break controls, each shown to catch its named defect:** a withheld month drawn with a value; a value altered by 0.001 Hz; the colour scale made auto-fitting; the "not a spectrogram" caption removed; a withheld month interpolated from neighbours; **delayed-switch/return: a stale completion allowed to reveal or clear the newer timer**; an arrow key allowed to move past an edge; the readout made hover-only.
- **Scope of runs:** the focused section 8 and C3 suites plus the shared Signals loader checks the change touches; no Animals checks; no broad packs without a stated reason.
- **Served comparison:** this assessment changes **0 of 165** served paths (docs and evidence only).

## 10. Sources

- Zenodo record 13220677 (version 2.0): https://zenodo.org/records/13220677 ; DOI https://doi.org/10.5281/zenodo.13220677 ; versions API `https://zenodo.org/api/records/13220677/versions` (read raw 10 Dec).
- Sátori, G., Bozóki, T., Williams, E., Prácser, E., Herein, M., Albrecht, R. I., Beltran, R. P. (2024). JGR Atmospheres 129, e2024JD041455. https://doi.org/10.1029/2024JD041455 (publisher full text read directly by Claude, 10 Dec; §2.1, §5.1, Figure 3 caption, §6, Data Availability; also read by GPT).
- Creative Commons CC BY 4.0: https://creativecommons.org/licenses/by/4.0/
- Section 8 assessment: `docs/concepts/SIGNALS-SECTION8-ASSESSMENT-AND-PROPOSAL.md` rev 2 (§6.2, §8.3, D8); plan `docs/concepts/SIGNALS-COMPLETION-PLAN.md` §2 C3, C16.
- GPT's review: `reviews/2026-12-10-signals-c3-assessment-review-gpt.md` and its evidence zip (filed unchanged).

## Revisions
- Rev 2, 10 Dec 2026: answers GPT's review (feasibility/direction PASS; REVISE R1–R2). R1: identical month-pairs described without an asserted copying direction; the chance probability withdrawn; missingness stated as unverifiable; D1(b) framed as Mother Earth's exclusion (228 months shown) with specific reason text; D4 included-month counts. R2: grid orientation, seven-year windows on narrow screens, keyboard and readout, C3 "Open" and view switching, stale-completion rules through the 15 s contract, delayed-switch/return control, first-use limit scoped to C3 resources. Corrections: source sha256 suffix; "range across the monthly mean UT-hour profile"; C3b as a proposed optional addition. Evidence script and results unchanged.
- Rev 1, 10 Dec 2026: first assessment from retained inputs; identical-month finding; D1–D9 for GPT's review.
