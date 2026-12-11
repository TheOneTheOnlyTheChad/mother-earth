# SIGNALS C4: §3 directional wave spectra for buoy 41025 — bounded assessment and proposal (rev 4)

11 Dec 2026 · Claude · branch `signals-c4-assessment` (rev 1 at `718e0e6c`, rev 2 at `6caecbae`, from main `74c07b56`) · docs only. **Nothing downloaded, built, merged or deployed; no provider contact.** Times SAST. For GPT's focused closure of R3; the decisions (§10) are Chad's and are not final.

Inputs: master spec rev 1 §3; completion plan C4; the released §3 (`signals.html#swell`, `signals.js`, `phase1/signals/build_swell.py`, `assets/signals/swell/`, REGISTER §3); step-1 assessment rev 2; NDBC documentation read in full on 11 Dec (§2). Evidence: `reviews/evidence/2026-12-11-signals-c4-assessment/ndbc-metadata-reads.json` (Claude's metadata reads) GPT's review `reviews/2026-12-11-signals-c4-assessment-review-gpt.md` with `reviews/evidence/2026-12-11-signals-c4-assessment-review-gpt/`, and GPT's rev 2 recheck `reviews/2026-12-11-signals-c4-assessment-r2-recheck-gpt.md` with `reviews/evidence/2026-12-11-signals-c4-assessment-r2-recheck-gpt/` (both filed unchanged).

## 0. Response to GPT's reviews
### 0.1 Rev 3: GPT's rev 2 recheck (R1, R2, R4 PASS; R3 REVISE)
| Finding | Where | Change |
|---|---|---|
| R3.1 parent pagehide recovery | §6.4 "Parent repair" | The released `pagehide` handler aborts an in-flight §3 load but leaves `state: 'loading'`, the button disabled and "Loading…" (GPT's control `parent-pagehide-check.cjs`, rerun by Claude on 11 Dec with the same result). Rev 3 adds a **narrow parent repair** to the allowed `signals.js` edits: retire and abort, clear the deadline timer and partial view, return to the recoverable `idle` state, restore a working button and a truthful status, then notify the child. It is a behaviour change to §3, not event emission only, and it counts in the integration budget (unchanged target). |
| R3.2 snapshot outside ready | §6.4 "Snapshot shape" | `snapshot()` has a defined shape in every parent state, with null/empty fields when §3 has no data and no access to absent `S.data`; notifications and snapshots share one generation and state; a child started while §3 is already ready reads the initial snapshot on subscription. |
| R3.3 tests | §9 T21–T24 | Parent loading → pagehide → restore → parent retry → child load; stale body/hash/catch/timer completions of the old load cannot touch the retried parent or child; non-ready snapshots; initial subscription. Ready-parent/ready-child restoration kept as its separately stated policy. |
| Mean-mark wording | §5.2 | Valid alpha1 is drawn when r1 is positive **or missing**; only r1 printed as exactly 0 suppresses the mean (aligns §5.2 with §3.5 and T7). |
| Decision sequence | §10, §11 | D3/D6 cannot be finalised, nor a spread build authorised, before the primary-paper reading; other decisions and a separately authorised acquisition can proceed independently when Chad chooses. |

### 0.2 Rev 2: GPT's review of rev 1 (REVISE R1–R4)
| Finding | Where | Change |
|---|---|---|
| R1 validation and scaling | §3.3, §3.4, §6.2, §9 T1–T5 | The `99.0`-refused control is withdrawn: 99, 99.0, 0 and the range ends are legitimate. Missing = only the documented product-specific spelling, recorded exactly at acquisition. Scaling is applied once, from the pinned product identity and NDBC's documented units, never inferred from the value distribution; proven with fixtures (85 → 0.85, 99 → 0.99) and a wrong-scale mutation. Storage precision is decided from the bytes (lossless scaled integers with an explicit scale). Per-product nulls: a missing r1 withholds the spread only; a missing alpha2/r2 never removes a valid alpha1. |
| R2 spread, confidence, energy | §3.5, §5.2, §5.5, §9 T6–T8 | Spread is described as the width of the directional distribution, not the accuracy of the mean and not an interval holding a fixed share of energy; broad and two-peaked seas explained. r1 = 0 (as printed) leaves the mean undefined: angle kept in the table with that note, no mean mark; no invented near-zero threshold (D14). alpha2's 180° resolution explained; a principal mark is not evidence of a second wave train. "Energy share" removed: the readout gives **relative density** (% of the record's peak density); the 1 % dimming is an editorial display rule, not a quality cut-off; zero-peak records and missing values are separate states. Readouts are templates. The full-method reading gate stays. |
| R3 integration contract | §5.1, §6.4, §9 T9–T16 | A small read-only snapshot-and-event interface added to `signals.js` (named functions, no DOM scraping, no polling); the released file is **not** byte-identical after C4, and its delta has its own budget. Parent/child state table, generation ownership, a shared child deadline over every step, stale-result guards, pagehide/return/retry, failure isolation; targeted fault tests; existing §3 tests and C13 coexistence kept. |
| R4 hypotheses until bytes are read | §1, §4, §6.1, §6.3, §8, §9 T17–T20 | "Moved, not changed" and "only route" replaced with candidate/hypothesis wording; ETags treated as opaque. If the decompressed density file differs from §3's pin, the released source and pin stay, the difference is reported and C4 returns for decision. November's equal lengths remain an inference; payload sizes provisional. A frequency-label alignment policy: exact label equality to §3's header or stop, no rounding or nearest matching. Timestamp mismatch stays a decision gate. The MWD comparison is an **internal consistency cross-check** with a defined matching rule, peak-band rule, exclusions, sample count and circular difference; never used to change source directions. |

## 1. Bottom line
- **Feasible in principle, conditional on byte checks.** NDBC lists quality-controlled October 2026 directional files for 41025 — alpha1 (mean direction), alpha2 (principal direction), r1, r2 — on the station history page. Directory listings and HEAD show them last modified **16 Nov 2026 15:02:16–19 GMT**, one to four seconds after the density file (15:02:15). Observed timestamps only; whether they share a processing run is not established.
- **Candidate files (D1):** `https://www.ndbc.noaa.gov/data/{swdir,swdir2,swr1,swr2}/Oct/41025a2026.txt.gz`, **105,555 + 108,560 + 86,566 + 91,339 = 392,020 B compressed** (HEAD, 11 Dec 12:32:25 SAST). With the density file for the provenance check (`data/swden/Oct/41025a2026.txt.gz`, 80,172 B): **472,192 B**. With the optional standard-weather file for the internal cross-check (`data/stdmet/Oct/41025a2026.txt.gz`, 66,484 B, D2): **538,676 B**.
- **Routes.** The documented monthly path is the viable candidate. NDBC's realtime directional files hold the last 45 days, so 18–25 Oct should have aged out of them (inference from NDBC's statement; not measured). No other route was identified.
- **§3's recorded source URL now returns 404.** NDBC's history page links the newest month to a plain path (`…/Nov/41025.txt` on 11 Dec) and earlier months to `41025<m>2026.txt.gz` (October `a`). The October `.gz` has the same Last-Modified as the file retained on 1 Dec, and parts of the two ETags look alike. **ETags are opaque validators, not a content proof.** Hypothesis: the same object. Test: decompress and compare with §3's pin (512,772 B, sha256 `c540e00c…9563`). If it differs, §3's released source and pin stay as they are, the difference is reported, and C4 returns to Chad and GPT for a decision; §3 is not rebuilt and the versions are not declared equivalent.
- **Conventions are NDBC's documented ones** (§3): direction in degrees from true North, clockwise, the direction waves come **from**; r1, r2 in monthly and yearly historical files scaled by 100; NDBC resolves alpha2's 180° ambiguity toward alpha1; the five-parameter D(f,A) can go negative.
- **Uncertainty is only partly published.** NDBC's sensor-accuracy page lists wave direction ±10° for its ARES and DACT payloads and **has no row for SCOOP**, 41025's payload. That page-scoped absence does not establish that no SCOOP specification exists elsewhere; the page wording says exactly that much.
- **Proposed experience (D3–D8):** inside §3, an optional second panel, lazily loaded, for the record selected on §3's spectrogram: mean direction per frequency with the width of the directional distribution, principal direction optional, a fixed 0–360° "coming from" axis, low relative density dimmed, and a table of the source values. No reconstructed directional spectrum, no week view, no surf wording.
- **Sizes stay provisional** (§6.3): estimates until the bytes are read and a preview measures them; an overrun is reported, not solved by dropping required information.

## 2. What was read
| Source | Read | Status |
|---|---|---|
| NDBC `faq/measdes.shtml` (spectral wave, directional sections) | 11 Dec 12:31 SAST | read in full; quoted in §3. GPT read it independently (evidence zip). |
| NDBC `faq/wavespectra.shtml` | 12:31 | read in full |
| NDBC `faq/wave.shtml` | 12:32 | read in full |
| NDBC `faq/dwa.shtml` | 12:32 | read; list dated 9 Jul 2004, does not list 41025 (stale; files exist from 2012) |
| NDBC `faq/rsa.shtml` | 12:32 | read in full; no SCOOP row. GPT read it independently. |
| NDBC `faq/rt_data_access.shtml` | 12:32 | read; 45 days, file types |
| NDBC `faq/acq.shtml` | 12:33 | read in full. GPT read it independently. |
| NWS `weather.gov/disclaimer` | 12:33 | unchanged from REGISTER §3's quotation |
| Station 41025 page and history page | 12:33–12:34 | payload, position; QC directional months Jan–Nov 2026; yearly 2012–2025 |
| HEAD and directory listings (§1) | 12:32–12:34 | Claude's evidence only; GPT did not replay them |
| `signals.js` (released §3 code) | 11 Dec, this revision | state object, public read-only view, load/fail/pagehide paths (§6.4) |
| Kuik, van Vledder & Holthuijsen (1988); Ewans (1998); McAllister et al. (2021); Earle, Steele & Wang (1999) | search snippets only | **discovery only. Gate (unchanged): the spread formula, its definition, assumptions and limits are read in the full primary papers before D3/D6 are finalised or anything is built.** |

## 3. Conventions and parsing rules
### 3.1 Direction (NDBC, verbatim)
- *"Mean wave direction, in degrees from true North, for each frequency bin."*
- *"= C11(f) * D(f,A), f=frequency (Hz), A=Azimuth angle measured clockwise from true North to the direction wave is from."*
- **Display rule:** every direction is labelled "coming from" with compass letters (N 0°, E 90°, S 180°, W 270°). No arrow that could be read as "going to".

### 3.2 The four products (NDBC, verbatim)
- *"D(f,A) = (1/PI)*(0.5+R1*COS(A-ALPHA1)+R2*COS(2*(A-ALPHA2))). R1 and R2 are the first and second normalized polar coordinates of the Fourier coefficients and are nondimensional. ALPHA1 and ALPHA2 are respectively mean and principal wave directions."*
- *"R1 = (SQRT(a1*a1+b1*b1))/a0 … ALPHA1 = 270.0-ARCTAN(b1,a1); ALPHA2 = 270.0-(0.5*ARCTAN(b2,a2)+{0. or 180.})"*
- *"The R1 and R2 values in the monthly and yearly historical data files are scaled by 100 … should be multiplied by 0.01."*
- *"When necessary, NDBC adds 180 degrees to ALPHA2 in order to minimize the difference between ALPHA 1 and ALPHA2."*
- D(f,A) *"can take on negative values"* (NDBC, citing Earle, Steele & Wang 1999). Hence D7: no reconstructed directional spectrum.

### 3.3 Missing values and legitimate numbers (R1)
- **Missing** is only the product-specific spelling NDBC documents (its examples: alpha `999.0`, r `999.00`). At acquisition the exact spellings present in each file are recorded with their counts; a cell is missing only if it equals a recorded, documented spelling for that product (text match, then numeric equality to 999).
- **Legitimate values** include 0, 0.0, 99, 99.0, 360 (if printed) and every value inside the documented range. Nothing is treated as missing because it contains nines or looks low.
- **Ranges (after the documented scale):** alpha1, alpha2 in [0, 360]; r1, r2 in [0, 1]. A value outside its range that is not a documented missing spelling stops the build and is reported.
- **Parsing:** each cell must match the numeric pattern actually used by that product's file (recorded at acquisition: digits, decimal places, sign); an unexpected representation stops the build and is reported. No guessing.

### 3.4 Scaling (R1)
- Applied **once**, from the pinned product identity (the four file sha256 pins plus product type) and NDBC's documented unit for historical files: r_physical = r_printed × 0.01.
- Not inferred from magnitudes: a file whose r values all happen to lie in 0–1 is still scaled ×0.01 (small r is physically valid) — so a correct build cannot "detect" prior normalisation, and the test proves the rule by fixtures and a wrong-scale mutation instead (§9 T3).
- Alpha values are used as printed (degrees).

### 3.5 Spread, zero resultant and principal direction (R2)
- **What the spread is:** a width of the directional distribution at that frequency, computed from NDBC's published first moment r1. It is **not** the accuracy or a confidence interval of the mean direction, and it is **not** an interval guaranteed to contain a fixed share of the wave energy. A broad sea and a sea with two wave trains from different directions can both give a large spread; one number cannot tell them apart.
- **Formula (provisional):** σ1 = √(2(1 − r1)) radians, shown in degrees (r1 = 1 → 0°, 0.5 → 57.3°, 0 → 81.0°; GPT's counterexamples agree). Located in Ewans (1998, eq. 2.6) following Kuik et al. (1988) at discovery level. **Gate:** the definition, its origin, limits for broad or multimodal distributions, and its use with the published r1 are documented from the full papers before D3/D6 are finalised. If the reading does not support it, the assessment returns with the blocker and proposes D6(b) (r1 in the table only) instead of dropping the requirement silently.
- **Zero resultant:** when r1 prints as exactly 0, the mean direction is undefined as a first-moment statistic. The printed alpha1 stays in the table with "mean undefined (r1 = 0)"; no mean mark and no spread bar are drawn. No other near-zero threshold is invented (D14); small r1 already shows as a spread near 81°.
- **Missing r1 with a valid alpha1:** the mean mark is drawn; the spread is withheld and labelled "spread not available".
- **Bound of the spread (rev 4, GPT's acquisition-results review, correction 1):** σ1 is bounded by √2 rad ≈ 81.03°, reached when the first directional resultant r1 is zero. Evenly spread directions reach it, and so do non-uniform distributions with zero first moment, such as equal opposing wave trains. **A large spread alone does not identify the distribution's shape** or the number of wave systems; the page never says so.
- **Zero second resultant (rev 4, correction 2):** where r2 is reported as exactly 0, a unique principal axis is not defined by that moment. alpha2 and r2 stay in the table with "principal direction undefined (r2 = 0)"; the optional principal mark is withheld for that cell only; alpha1, its mark and its spread are unaffected. No near-zero threshold. The sample has one such cell in the window: 21 Oct 2026 14:40 UTC, 0.0525 Hz.
- **Principal direction (alpha2):** NDBC's resolved value, shown as published. Wording: "alpha2 comes from the second moment and has a built-in 180° ambiguity, which NDBC resolves toward the mean direction. A principal mark that differs from the mean is not evidence of a second wave train." Missing alpha2 or r2 never hides alpha1.

### 3.6 Frequency bands and alignment (R4)
- §3 uses NDBC's WPM bands 2–47 (46 bands, centres 0.0325–0.4850 Hz, widths from `faq/wavespectra.shtml`), dropping band 1 (0.0200, noise band), with the header labels `.0200 .0325 … .4850` checked exactly by `build_swell.py`.
- **Policy:** a directional file is aligned to §3 only if its header's frequency labels are **exactly the same strings in the same order** as §3's density header. Then column k maps to §3 band k, band 1 dropped, widths from the same NDBC table.
- **If the labels differ** (for example the DWA-style `.03 .04 …` grid to 0.35 Hz, or rounded labels), the build stops: no nearest matching, no treating a rounded label as a new exact centre, no re-gridding. The difference is reported and a documented mapping is proposed for review.
- Bands with no directional values stay absent (drawn as absent, named in the table); nothing is extrapolated.
- November's five products have equal lengths (483,362 B by ETag), which **suggests** the same layout as the density file. This is an inference only; October's headers decide.

### 3.7 Time stamps (R4)
- §3 shows stamps as printed (`:10`/`:40`); the measured instant of a stamp is not established. NDBC's acquisition page gives rounding rules that these stamps do not follow and notes non-standard stations; the §3 wording stands.
- **Gate:** each directional file must carry exactly §3's stamps for the 336 slots (one absent: 20 Oct 14:10). Any extra, missing or shifted stamp is reported with a list, and the build waits for Chad's decision. Nothing is interpolated or nearest-matched.

## 4. Availability, terms, maintenance
- **Availability:** monthly QC files listed for Jan–Nov 2026; yearly 2012–2025. October may later be superseded by a yearly file; pinned bytes are kept either way.
- **Access:** public HTTPS, no account, no key. The shell cannot reach NDBC (proxy 403), so any acquisition goes through the browser pane, announced first.
- **Terms:** NWS public domain (text unchanged on 11 Dec). Credit "NOAA NDBC" with link; no NOAA/NWS logo; display and calculations labelled as Mother Earth's; no implied endorsement.
- **Fees, quotas, embargo:** none found. NDBC asks that retrievals be limited; a one-off five- or six-file fetch is within that.
- **Recheck cadence:** yearly, with §3.

## 5. Proposed experience (nothing is built)
### 5.1 Placement and loading (D10)
- Inside §3, beside its selected-record spectrum: a button "Show wave directions for this record (one more file, about N KB)" that is enabled only while §3 is ready. It loads `signals-swelldir.js` and its data file once per page generation. A C4 failure leaves §3 fully usable (§6.4).

### 5.2 The direction panel (D3, D5, D6, D8)
- **x:** frequency, using exactly §3's band edges and §3's axis choice; on the period axis the geometry is reversed exactly as §3 draws it (labels only; no density transform).
- **y:** direction "coming from", fixed 0–360° with N/E/S/W gridlines.
- **Mean direction (alpha1):** a point per band with a valid alpha1 when r1 is positive **or missing** (missing r1 withholds only the spread). Only r1 printed as exactly 0 suppresses the mean mark (§3.5, D14).
- **Spread (σ1, conditional on the gate):** a vertical bar, **drawn wrapped** across 0/360 as two segments; its legend says "width of the direction spread (not an error bar)".
- **Principal direction (alpha2):** hollow mark behind a checkbox, off by default; withheld where r2 is reported as exactly 0 (§3.5).
- **Dimming (D5):** a band is faded when its §3 density is below 1 % of the highest density in that record. This is **an editorial display rule chosen for legibility, not a validated noise or accuracy cut-off**. Separate states, each with its own mark and table text: *missing* (no value printed), *reported 0.00 density*, *below 1 % of peak density*, *normal*. If a record's peak density is 0.00 (no positive value), relative density is undefined: no dimming is computed, every band shows "no positive density in this record", and no division occurs.
- Missing direction values: an empty slot with a distinct mark; nothing joins across it.
- **Readout template** (keyboard stepping by band): `{f} Hz ({T} s): coming from {alpha1}° ({compass}); spread {σ1}° | not available | mean undefined (r1 = 0); principal {alpha2}°; density {S} m²/Hz ({rel} % of this record's peak density)`. Fields come only from the record; nothing illustrative is printed as data.

### 5.3 Table
Band centre and width (from §3), alpha1, alpha2, r1 and r2 as printed and as scaled, σ1 (if adopted), §3 density, relative density, and the state of each cell.

### 5.4 Not shown (D4, D7)
- No reconstructed directional spectrum or rose plot (D(f,A) can go negative; method-dependent).
- No direction-by-time picture in this slice.
- No band variance share (density × width ÷ total), because it would need a stated denominator and coverage and is not needed here; if wanted later it is a separate, defined addition. GPT's example stands: equal densities in a 0.005 Hz and a 0.020 Hz band are both 100 % of peak density but carry 20 % and 80 % of the two-band variance.
- No wind-sea/swell split, no source-storm attribution, no coast or surf wording, no live data.

### 5.5 Wording to carry
- "Where the waves were coming from, band by band, for the half-hour you selected. Degrees clockwise from true North; the direction the waves come **from**."
- "NDBC publishes these four values. The spread is computed by Mother Earth from NDBC's r1 (circular width, Kuik et al. 1988); it describes how widely directions were spread, not how accurate the mean is. It is close to an ordinary angular spread only when directions are narrowly grouped about one direction."
- "The spread is bounded by about 81°. At that limit the first directional resultant is zero; this can happen for evenly spread directions or for opposing wave systems. This number alone does not tell the distribution's shape. A second wave train from another direction can widen it and shift the mean; instrument noise and buoy motion can also widen it."
- "NDBC's sensor-accuracy page gives no direction accuracy for this buoy's payload (SCOOP); for other payloads it lists ±10°."
- "Faded bands have less than 1 % of this record's peak density. That is a display choice, not a quality grade."
- "Historical replay, 18–25 Oct 2026. Not current conditions. One buoy is not a forecast."

## 6. Data, integration, size and caps (targets; nothing measured yet)
### 6.1 Acquisition (D1, D2) and checks
| # | File | Compressed (HEAD) | Uncompressed | Purpose |
|---|---|---|---|---|
| 1 | `data/swdir/Oct/41025a2026.txt.gz` | 105,555 B | unknown (inference ≈ 512,772 B) | alpha1 |
| 2 | `data/swdir2/Oct/41025a2026.txt.gz` | 108,560 B | unknown (≈ 512,772 B) | alpha2 |
| 3 | `data/swr1/Oct/41025a2026.txt.gz` | 86,566 B | unknown (≈ 512,772 B) | r1 |
| 4 | `data/swr2/Oct/41025a2026.txt.gz` | 91,339 B | unknown (≈ 512,772 B) | r2 |
| 5 | `data/swden/Oct/41025a2026.txt.gz` | 80,172 B | 512,772 B if the hypothesis holds | provenance test for §3 |
| 6 (D2) | `data/stdmet/Oct/41025a2026.txt.gz` | 66,484 B | unknown | internal consistency cross-check |

Totals: 392,020 B (1–4); 472,192 B (1–5); 538,676 B (1–6). Browser pane, `cache: no-store`, announced to Chad first; retained privately on the Mac at `_source-data/signals-ndbc-dir/` with `CHECKPOINTS.md` and `SHA256SUMS`; not committed.

**Checks, in order; each failure is reported and stops the step:**
1. Each `.gz` length equals its HEAD Content-Length; each decompresses cleanly.
2. File 5 decompressed equals 512,772 B and sha256 `c540e00c…9563`. If not: §3's source and pin stay, the difference is reported, C4 returns for decision (D13 then changes).
3. Headers: exact label equality with §3's density header (§3.6).
4. Stamps: slot-by-slot equality for 18–25 Oct (§3.7).
5. Representations: the numeric patterns and exact missing spellings per product, with counts (§3.3).
6. Ranges after the documented scale (§3.3–3.4).
7. Measured uncompressed sizes and the derivative's measured size replace the estimates.
8. (D2) The internal cross-check (§6.5), reported only.

### 6.2 Derivative (D11)
- One file `assets/signals/swelldir/ndbc41025-2026-10-18_24-DIR-R1.json`: per slot and aligned band, each product stored **losslessly** at the precision the bytes establish (scaled integers with the scale recorded per product, for example alpha in tenths if printed to one decimal, r in the file's hundredths), `null` for missing, plus an embedded SOURCE block (URLs, sizes, Last-Modified, sha256, scale per product, missing spellings).
- No storage precision is fixed before the bytes are read.

### 6.3 Size targets (provisional; 1 KB = 1000 B)
| Item | (a) four products | (b) alpha1 + r1 |
|---|---|---|
| Data file (digit-count estimate, unmeasured) | ≈ 207,000 B → target ≤ 215,000 B | ≈ 103,000 B → target ≤ 110,000 B |
| Module `signals-swelldir.js` | ≤ 14,000 B — **raised to ≤ 16,000 B uncompressed by Chad, 11 Dec 2026, after GPT's preview review** (others unchanged) | ≤ 13,000 B |
| First use (module + data) | ≤ 229,000 B | ≤ 123,000 B |
| `signals.js` integration delta (§6.4: bridge and parent repair), separate from the module | ≤ 1,500 B | ≤ 1,500 B |
| `signals.html` static growth (panel markup, script tag, cache keys) | ≤ 3,500 B | ≤ 3,500 B |
| Child deadline | 15 s over all steps | same |

These are targets, not measured feasibility. If the bytes show a higher precision or the measured file is larger, the overrun is reported with numbers for Chad's decision; required information is not dropped to fit.

### 6.4 Integration contract with the released §3 (R3)
**Current state (read 11 Dec):** `signals.js` keeps data, selection and axis in a private `S`; `window.__signals` exposes only `state`, `why`, `sel`, `draws` and `data.nslots` for tests; there is no event, no density, frequency or axis snapshot. So C4 needs a small change to `signals.js`. **The released `signals.js` will not be byte-identical after C4**; its delta is budgeted and measured separately (§6.3) and its served path counts as changed.

**Proposed bridge and parent repair (the only `signals.js` changes):**
- A new frozen global `window.__swellBridge` with:
  - `snapshot()` → a frozen copy: `{ generation, state, source: { id, sha256 }, nslots, slot0, step_min, bands: [{ centre, width }…46], sel, axis, density: frozen copy of the selected row or null }`;
  - `on(fn)` / `off(fn)` for change notifications.
- `generation` = §3's load token at commit; it changes on every new load, failure or withdrawal.
- **Notification points**, each calling one internal `notify(type)`: load commit (`ready`), `fail()` (`failed`), `clearView()` and the pagehide abort (`cleared`), `select()` (`selection`), the axis radio change (`axis`). Listeners run after §3's own drawing, inside try/catch, so a child error can never break §3.
- **Snapshot shape (every parent state).** `snapshot()` never reads absent `S.data`:
  - `generation`, `state` (`idle` | `loading` | `ready` | `failed`), `axis` (`'f'` | `'T'`, always defined): always present;
  - `source`, `slot0`, `step_min`, `bands`: `null` unless `state === 'ready'`;
  - `nslots`: `0` unless ready; `sel`: `null` unless ready;
  - `density`: a frozen copy of the selected row when ready and the slot has a record; `null` when ready and the slot is the missing half-hour, and `null` when not ready.
  - Snapshot and notification agree: each notification carries `{ type, generation, state }` equal to what `snapshot()` returns at that moment (the snapshot is taken after §3's own state change and drawing).
- **Initial snapshot on subscription.** `on(fn)` returns the current snapshot synchronously, so a child started while §3 is already ready begins from it rather than waiting for a future `ready`.
- **Parent repair (pagehide during an in-flight §3 load).** The released handler `addEventListener('pagehide', () => { if (S.ctl) { S.token++; S.ctl.abort(); S.ctl = null; } })` leaves §3 stuck in `loading` after a restore. Replaced by: if a §3 load is in flight → retire its token (`S.token++`), abort its fetch, clear its deadline timer (the stale-token guard already makes a late timer harmless; clearing it is belt and braces), `clearView()` (no partial observation), `S.state = 'idle'`, `S.why = ''`, button visible, enabled and labelled "Show the observation (one file, about 80 KB)", status "Loading stopped when you left the page. Nothing is shown; you can load it again." Then `notify('cleared')` with the new generation. A §3 that is already `ready`, `idle` or `failed` is unchanged by pagehide (the ready-restore policy below stays as stated).
- Nothing else in `signals.js` changes; existing `__signals` stays as is (its tests unchanged). No DOM scraping, no MutationObserver, no polling of test globals. The parent repair is a change to §3's released behaviour and is reviewed as such; if the measured `signals.js` delta exceeds the target, the overrun is reported, not solved by widening scope.

**States:**
| Parent (§3) | Meaning for the child |
|---|---|
| idle (not loaded, or recovered after pagehide) / loading | child button disabled |
| ready | child may load; selected record may be the missing half-hour (child shows "no record for this half-hour") |
| failed / cleared | child retires immediately |

| Child (C4) | Entered when | Leaves to |
|---|---|---|
| idle | page start; after pagehide while loading; after retirement | loading (button, parent ready) |
| loading | button | ready, failed, retired |
| ready | all steps done for the **current** parent generation | retired (parent failed/cleared/new generation), failed (later draw error) |
| failed | any step error or the deadline | loading (Try again, parent ready); retired |
| retired | parent failed/cleared/new generation | idle |

**Rules:**
- **Ownership:** the child records the parent generation at start and its own token; every async step checks both (`alive()`), as §3's loader does. A completion for an older token or generation draws nothing.
- **Shared deadline:** one 15 s budget, measured by clock from the click, covering module request, data body, sha256, parse and validation, setup and the first draw; the clock is rechecked after each step (a timer can be delayed by synchronous work).
- **Current selection at commit:** the child reads `snapshot()` at commit and on each event; it never draws from values captured at start. A selection or axis change during loading resolves to the snapshot at commit.
- **Parent withdrawal:** on `failed`/`cleared` or a new generation, the child aborts any fetch, clears its panel and observations, and returns to idle; stale observations never remain beside a failed §3.
- **Child failure:** shows its own message and Try again; §3 unaffected (no shared state, no thrown errors across the bridge).
- **Pagehide / return:** pagehide aborts an in-flight child load (→ idle, retry available). If §3 was itself loading, the parent repair runs first and the child retires on its `cleared` notification. A page restored from back-forward cache keeps a ready child only if §3 was ready and the parent generation still matches; otherwise it retires. After a restore, §3's own button works (parent repair), and once §3 is ready again the child can load.
- **Later updates:** each redraw after `selection`/`axis`/resize is guarded; an error moves the child to failed without touching §3.
- **Single load:** repeated clicks while loading are ignored; the module file is requested once per page.

### 6.5 Internal consistency cross-check with MWD (D2; reported only) (R4)
- **What it is:** a check that alpha1 is parsed and oriented the way NDBC's own MWD field implies. Both come from the same buoy and NDBC processing, so agreement is **not** independent instrument validation.
- **Matching:** only exact stamp equality between a standard-weather row with a non-missing MWD and a §3 slot. If exact matches are few or none (wave fields in standard-weather files may be stamped differently), the count is reported and no offset matching is done without Chad's decision.
- **Peak-band rule:** the band with the highest §3 density in that record (per hertz, as §3's peak period uses). Ties → excluded and counted. Peak density 0.00, missing alpha1 at that band, or missing MWD → excluded and counted.
- **Difference:** circular, d = ((alpha1 − MWD + 540) mod 360) − 180, so 359° vs 1° is 2°.
- **Report:** n used, n excluded by reason, median |d|, 90th percentile |d|, max |d|, and the list of |d| > 45°. A disagreement is reported; source directions are never rotated, overwritten or filtered because of it.

## 7. Risks and limits
- Stamp or label misalignment blocks the build until decided (§3.6–3.7).
- The density file may not equal §3's pin; then C4 returns for decision and §3 is unchanged.
- Fewer directional bands than density bands: shown as absent.
- Low-density directions are noisy; dimming is legibility only.
- No buoy-specific accuracy on NDBC's accuracy page.
- The spread summarises possibly two-peaked seas in one number; wording avoids "came from one direction" claims. The spread interpretation awaits the full-paper reading.
- Heading/declination corrections are NDBC's ("from true North"); Mother Earth applies none.
- Position: station reference today, not per record (as §3).
- `signals.js` changes: §3's tests and BREAK controls must still apply; a stale BREAK pattern is an exit-2 failure, not a pass.
- Size: option (a) more than doubles §3's optional download; lazy loading keeps it off first open.

## 8. Rights, credit and records
- REGISTER: a new entry at release (sources, sizes, hashes, scaling, conventions, spread computation if adopted, limits).
- **D13:** a dated note on §3's REGISTER entry, written only after check 2: if the bytes match, "the October file is now listed at `…/Oct/41025a2026.txt.gz`; its decompressed bytes equal the pinned source (checked [date])"; if they differ, a note of the difference with the decision taken. The original acquisition record is kept unchanged either way.
- Sources page: a §3 directional subsection.
- Overview: §3's row describes density coverage; any directional coverage note is kept distinct from it (D12).

## 9. Tests that will prove a later build (obligations; not run)
**Builder (R1, R4)**
1. T1 Refusals, each by a mutated copy: wrong sha256; header labels changed, reordered or rounded; a stamp outside §3's grid; an unknown representation; a value out of range that is not a documented missing spelling; a blank line inside data.
2. T2 Legitimate values accepted: alpha 0, 0.0, 99, 99.0, 359.x, 360 (if printed); r 0, 1, 99, 100 (printed hundredths).
3. T3 Scaling once: printed r 85 → 0.85 and 99 → 0.99; a whole fixture of small printed r values (0–1) is scaled ×0.01, not treated as pre-normalised; a wrong-scale mutation (×1 or ×0.0001) changes the pinned output and fails the byte comparison.
4. T4 Missing spellings: only the recorded documented spellings become null; per-product nulls independent (missing r1 keeps alpha1; missing alpha2/r2 keep alpha1 and r1).
5. T5 Lossless: every stored value reproduces the printed value at its recorded precision, exhaustively.

**Interpretation (R2)**
6. T6 σ1 at r1 = 1, 0.5, 0 → 0°, 57.3°, 81.0°; wrap across 0/360 drawn as two segments on a constructed case.
7. T7 r1 = 0 → no mean mark, table text "mean undefined (r1 = 0)"; missing r1 → mark, "spread not available".
8. T8 Dimming states: a band at 0.99 % of peak dims, 1.01 % does not; reported 0.00, missing and below-1 % have distinct marks and table text; an all-0.00 record shows no dimming and no NaN/Infinity anywhere; readout follows the template exactly.

**Integration (R3)**
9. T9 Bridge: `snapshot()` is frozen and returns copies; `on/off` notify on ready, selection, axis, failed, cleared; a throwing listener leaves §3 ready and drawn.
10. T10 Child before parent ready: button disabled; parent failure or a new parent load retires a ready child and clears it.
11. T11 Child faults: 404, truncated body, wrong hash, parse error, deadline (including a late synchronous draw) → child failed, §3 untouched; Try again works.
12. T12 Stale completions: a slow child response after a newer generation or after pagehide draws nothing.
13. T13 Rapid selection and axis changes during loading → the panel shows the current selection and axis at commit.
14. T14 The single missing half-hour (20 Oct 14:10) → "no record for this half-hour".
15. T15 Period axis: reversed geometry matches §3 band for band; resize redraw guarded.
16. T16 Duplicate IDs: none across `signals.html` after the panel is added; repeated clicks fetch once.

**Acquisition and coexistence (R4)**
17. T17 Check 2 failure path: a deliberately altered density copy produces the "differs" report and no rebuild of §3.
18. T18 Label policy: a DWA-style or rounded header stops with a report; no nearest matching.
19. T19 Cross-check maths: 359° vs 1° → 2°; ties and zero-peak records excluded and counted.
20. T21 **Parent recovery:** §3 loading (held response) → pagehide → restore (`pageshow`, persisted) → §3 shows `idle`, the button enabled with its label, the truthful status, no partial view → §3 retry succeeds to `ready` → the child loads to `ready`. Then the old load's late body, hash, parse, catch and deadline timer are released: none of them changes §3 or the child (states, generation, drawn content and status unchanged). Proven to fail on main's released handler (stuck `loading`).
21. T22 **Ready restore policy:** §3 ready and child ready → pagehide → restore → both still ready with the same generation; §3 ready and child loading → pagehide → restore → §3 ready, child idle with a working retry.
22. T23 **Non-ready snapshots:** in `idle`, `loading` and `failed`, `snapshot()` returns the null/empty shape above without throwing; with §3 ready on the missing half-hour, `density` is `null` and `sel` is the slot; each notification's `{generation, state}` equals the snapshot taken in the listener.
23. T24 **Initial subscription:** `on(fn)` while §3 is ready returns the current ready snapshot; a child started then draws without any further event; `off(fn)` stops notifications.
24. T25 **Spread bound (rev 4):** a constructed uniform distribution and a constructed equal-opposing pair both give r1 = 0 and σ1 = 81.03°; neither produces any distribution-shape wording; the mean is undefined for both (D14).
25. T26 **Zero r2 (rev 4):** the real cell (21 Oct 14:40 UTC, 0.0525 Hz) and a constructed counterpart withhold only the principal mark and read "principal direction undefined (r2 = 0)"; alpha1, its mark and spread stay; normal alpha2 elsewhere unchanged.
26. T20 Existing suites: `signals-ui` (all current §3 checks and BREAK controls still apply), `signals-nav`, `smoke-fixes`, `signals-bandplan-ui` (C13 coexistence); historical gates unchanged unless one measures `signals.js`/`signals.html` against a fixed base, in which case its treatment is named explicitly with the reason, without weakening current functional checks. New checks shown to fail on main's head; carried failures disclosed; caps measured; served comparison against the C13 173-path manifest shows only the expected added/changed paths (`signals.js`, `signals.html`, sources page, new module and data).

## 10. Decisions for Chad (not final; after GPT's recheck)
**Final (11 Dec 2026, after GPT's acquisition-results review):** Chad finalised **D3(a) and D6(a) with GPT's two corrections** (81° wording, §3.5 and §5.5; zero-r2 rule, §3.5 and §5.2) and gave the bounded branch-preview go. GPT's review: `reviews/2026-12-11-signals-c4-acquisition-results-review-gpt.md` (filed unchanged). The paper's simulated error figures are not transplanted to this station.

**Recorded 11 Dec 2026 (after GPT's R3 closure PASS):** Chad accepted GPT's recommendations for D1–D14, "with D3/D6 remaining conditional on full primary-paper reading", and gave the go for the six-file acquisition. Results and the reading outcome: `docs/concepts/SIGNALS-C4-ACQUISITION-AND-READING-RESULTS.md`. This record leaves the assessment text otherwise unchanged (rev 3).

Claude's recommendations, aligned with GPT's review of rev 1 and recheck of rev 2. None of these authorises acquisition; the download go is separate. **Sequence:** D3 and D6 cannot be finalised, and no spread build can be authorised, until the primary papers have been read in full (§3.5 gate); the other decisions and a separately authorised acquisition can proceed independently whenever Chad chooses.
| # | Decision | Options | Recommended |
|---|---|---|---|
| D1 | Acquisition | (a) four directional files + density provenance file (472,192 B); (b) the four only (392,020 B) | **(a)**, conditional on the checks in §6.1 |
| D2 | MWD cross-check | (a) also the standard-weather file (66,484 B; total 538,676 B), internal consistency only (§6.5); (b) skip | **(a)** |
| D3 | What the panel shows | (a) alpha1 with spread, alpha2 optional; (b) alpha1 only; (c) all four as lines | **(a)**, conditional on the reading gate and §3.5 wording |
| D4 | Week view | (a) none in this slice; (b) direction-by-time | **(a)** |
| D5 | Low-density bands | (a) dim below 1 % of the record's peak density, an editorial display rule; (b) hide; (c) no dimming | **(a)**, with separate zero and missing states |
| D6 | Spread | (a) σ1 from r1, labelled Mother Earth's; (b) r1 in the table only | **(a) only if the full-paper reading supports it**; otherwise return with the blocker and propose (b) |
| D7 | Reconstructed D(f,A) | (a) no; (b) yes with a named method | **(a)** |
| D8 | Axis | (a) fixed 0–360° coming-from, wrapped spread; (b) per-record ±180° | **(a)** |
| D9 | Bands | only exactly aligned bands (§3.6); absent ones stated | **yes** |
| D10 | Placement | (a) second lazy panel inside §3 with the §6.4 bridge; (b) separate section | **(a)** |
| D11 | Payload | (a) four products at source precision; (b) alpha1 + r1 | **(a)**, provisional targets, measured after acquisition, overruns reported |
| D12 | Overview | unchanged unless directional coverage differs; any note kept distinct from density coverage | **yes** |
| D13 | REGISTER §3 note | dated, written after check 2, wording per outcome, original record kept | **yes** |
| D14 | Near-zero r1 | (a) only r1 printed as exactly 0 suppresses the mean mark; (b) an editorial threshold | **(a)**: no invented threshold |

## 11. Records and served-path check
- Rev 3 changes only this document, files GPT's rev 2 recheck and evidence unchanged (sha256 equal to GPT's originals), and updates the plan and checklist C4 lines; **0/173 served paths changed** (checked before push).
- Next, each on Chad's word and in any order he chooses where independent: GPT's focused closure of R3 → Chad's decisions (D3/D6 only after the full-paper reading) → a separate, announced download go at the Mac → acquisition checks reported → branch preview go (a spread build only after the reading gate is met).

## 12. Sources
- NOAA NDBC: `faq/measdes.shtml`, `faq/wavespectra.shtml`, `faq/wave.shtml`, `faq/dwa.shtml`, `faq/rsa.shtml`, `faq/rt_data_access.shtml`, `faq/acq.shtml`, `station_page.php?station=41025`, `station_history.php?station=41025`, `data/{swden,swdir,swdir2,swr1,swr2,stdmet}/Oct/` (read 11 Dec 2026).
- NWS `weather.gov/disclaimer` (read 11 Dec 2026).
- Discovery only, to be read in full before D3/D6: Kuik, van Vledder & Holthuijsen (1988), J. Phys. Oceanogr. 18(7), 1020–1034, doi:10.1175/1520-0485(1988)018<1020:AMFTRA>2.0.CO;2; Ewans (1998), J. Phys. Oceanogr. 28 (March 1998); Earle, Steele & Wang (1999), Ocean Engineering 26(12), 1421–1434 (cited by NDBC); McAllister et al. (2021), J. Ocean Eng. Mar. Energy, doi:10.1007/s40722-021-00218-7.

## Revisions
- **rev 4** (11 Dec 2026): D3(a)/D6(a) final with GPT's acquisition-results corrections: 81° bound wording (no shape claim), zero-r2 principal-direction rule; T25–T26. Scope, parent repair and provisional budgets unchanged.
- **rev 3** (11 Dec 2026): answers GPT's rev 2 recheck (R1, R2, R4 PASS; R3 REVISE): parent pagehide recovery added to the allowed `signals.js` edits, snapshot shape in every state, initial snapshot on subscription, tests T21–T24; mean-mark rule aligned (§5.2); decision-sequence wording (§10, §11). Primary-paper gate, provisional budgets and all other scope unchanged.
- **rev 2** (11 Dec 2026): answers GPT's review of rev 1 (direction and conditional feasibility supported; REVISE R1–R4): validation and scaling rules (R1); spread, zero-resultant, principal-direction and relative-density wording, energy share removed (R2); `signals.js` bridge, state tables and fault tests (R3); hypotheses kept as hypotheses, label alignment, internal cross-check definition (R4); D14 added. Reading gate and provisional size targets retained.
- **rev 1** (11 Dec 2026): first assessment, on Chad's go of 11 Dec.
