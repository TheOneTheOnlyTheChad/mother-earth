# SIGNALS C4: acquisition results, internal cross-check and methods reading (rev 2)

11 Dec 2026 · Claude · branch `signals-c4-assessment` · **no build, merge or deployment.** Times SAST unless marked UTC. For GPT's review. Governing assessment: `docs/concepts/SIGNALS-C4-DIRECTIONAL-SWELL-ASSESSMENT.md` rev 3 (GPT closure PASS, `reviews/2026-12-11-signals-c4-assessment-r3-closure-gpt.md`, filed unchanged with its evidence).

## 0. Chad's decisions and go (11 Dec 2026, his words)
- "Accept GPT's recommendations for D1–D14, with D3/D6 remaining conditional on full primary-paper reading."
- "Go for the six specified NDBC files, approximately 538,676 B compressed according to the recorded metadata. Announce the download first, retain the originals privately with hashes and provenance, and perform the assessment's acquisition checks."
- "Read the primary methods papers and return the acquisition results, measured sizes, internal cross-check and reading outcome for GPT's review. Stop and report any failed identity or alignment check. No preview build, merge or deployment yet."

So D1(a), D2(a), D4(a), D5(a), D7(a), D8(a), D9 yes, D10(a), D11(a), D12 yes, D13 yes and D14(a) are Chad's decisions; D3(a) and D6(a) stay conditional on the reading (§4 reports it; finalising them is Chad's, after GPT's review).

## 1. Bottom line
- **All identity and alignment checks pass; nothing stopped.** The six files arrived at exactly their HEAD sizes (total **538,676 B**). The October density file decompresses to **512,772 B, sha256 `c540e00c…9563`, byte-identical to §3's pinned source**, so the R4 hypothesis holds (D13 note: "bytes equal"). All four directional files have exactly §3's 47 header labels and exactly the density file's 1,481 stamps for the month, including the single absent half-hour (20 Oct 14:10) in the 336-slot window.
- **Values:** every cell is a plain integer (alpha in whole degrees 0–359, r in hundredths). **No missing values of any spelling** in the month (69,607 cells per product), none out of range. **r1 is never 0** (window minimum 0.03), so D14's zero-resultant case does not arise in this sample; the rule stays.
- **Internal MWD cross-check:** 333 records used (2 excluded as peak ties, 1 absent density record); **NDBC's MWD equals alpha1 at the peak-density band in all 333 (median, 90th percentile and maximum circular difference 0°)**. This confirms the parsing and the "coming from" orientation are consistent with NDBC's own summary field; it is not independent validation (same buoy, same processing — MWD appears to be alpha1 at the peak band).
- **Measured sizes:** decompressed products 512,772 B each (stdmet 396,851 B). Candidate data arrays (compact JSON, in memory only, no SOURCE block): **four products 189,462 B**; alpha1 + r1 94,573 B. Within the provisional ≤ 215,000 B / ≤ 110,000 B targets, leaving about 25 KB for the embedded SOURCE block (§3's is ≈ 4 KB). Module, first-use and `signals.js` delta remain unmeasured until a preview.
- **Methods reading: the spread is supported, with wording conditions.** Kuik, van Vledder & Holthuijsen (1988) read in full (scanned PDF, OCR): σ = {2(1 − m1)}^½ (their Eq. 34) is their chosen model-free circular directional width, with m1 = (a1² + b1²)^½ (Eq. 19) — the quantity NDBC publishes as r1. Ewans (1998) §§1–4a read in full: same definition (his Eq. 2.6), named "circular rms spreading", following Kuik. Conditions for the page wording are in §4.3. Recommendation: D6(a) and D3(a) can be finalised by Chad after GPT's review.

## 2. Acquisition record
- **Announced** to Chad before fetching (~16:35 SAST) and before the papers (~16:45).
- **Fetch 1 (browser pane, ndbc.noaa.gov page, `cache: no-store`), 14:35:28–14:35:34 UTC:** all six HTTP 200 with the sizes, Last-Modified and ETags recorded in `CHECKPOINTS.md`; sha256 computed in the page. **The pane's saves did not land in Downloads** (access limit, recorded).
- **Fetch 2 (Chad's Chrome via the extension), 14:36:34–14:36:40 UTC:** identical results; Chrome held the saves until Chad clicked Keep/Allow (~16:42 SAST); a repeat of five files (14:43:26–34 UTC) gave identical sizes and hashes. Both batches then landed (duplicates).
- **Retention:** each file in Downloads hashed equal to the page values; duplicates byte-compared and deleted; one copy each copied to the Mac's private `_source-data/signals-ndbc-dir/` (byte-compared, then removed from Downloads; Downloads holds none). `CHECKPOINTS.md` and `SHA256SUMS` (`sha256sum -c` OK for all eight files) sit beside them. Not committed.
- **Papers:** Kuik et al. (1988) and Ewans (1998) PDFs from journals.ametsoc.org through Chad's Chrome after his human-verification click; kept privately in `_source-data/signals-ndbc-dir/papers-PRIVATE/` with hashes; never committed or published.

## 3. Checks (script and report in `reviews/evidence/2026-12-11-signals-c4-acquisition/`)
`c4_acquisition_check.py` (read-only, no network) produced `acquisition-report.json`. Run by Claude in the cloud container on staged copies, 11 Dec; fresh.

| # | Check | Result |
|---|---|---|
| 1 | gz length = HEAD; decompresses | **pass**, all six |
| 2 | swden decompressed = §3 pin | **pass**: 512,772 B, `c540e00c…9563`, byte-equal to the retained file |
| 3 | header labels exactly equal to §3's | **pass**: all four, 47 labels `.0200 … .4850`, equal to `build_swell.py`'s list |
| 4 | stamps | **pass**: month stamps of all four equal swden's (1,481 records); window 335 records, absent only 20 Oct 14:10, none off-grid |
| 5 | representations and missing spellings | all 69,607 cells per product match `^\d+$`; **no cell ≥ 999 in any product** (no missing spellings to record) |
| 6 | ranges | alpha1, alpha2 0–359; r1 1–98 (window 3–98); r2 0–100; **none out of range** |
| 7 | measured sizes | §1 |
| 8 | MWD internal cross-check | §1; stdmet stamps every 10 min, MWD non-missing only at :10 and :40; exact-stamp matching only; circular difference rule checked (359° vs 1° → 2°) |

Descriptive (window, 15,410 cells): σ1 from r1 ranges 11.5°–79.8°, median 33.4°, 90th percentile 63.3° (Claude, container; for orientation only, not a page claim).

## 4. Methods reading outcome
### 4.1 What was read
- **Kuik, A. J., G. Ph. van Vledder and L. H. Holthuijsen (1988)**, "A method for the routine analysis of pitch-and-roll buoy wave data", J. Phys. Oceanogr. 18, 1020–1034. **Read in full** (15 pages, all sections, tables and appendices A–B) from an OCR of the AMS scan. OCR garbles some equations; each equation used below was checked against its surrounding text, and none is quoted beyond what the text confirms.
- **Ewans, K. C. (1998)**, "Observations of the directional spectrum of fetch-limited waves", J. Phys. Oceanogr. 28, 495–512. **Read in full: abstract and §§1–4a** (definitions, measurement and processing, model-independent estimates). The later sections (model comparisons, Maui results) were not read in full and are not relied on.
- Not read: Earle, Steele & Wang (1999) (cited by NDBC for negative D(f,A); not needed for the spread) and McAllister et al. (2021) (discovery-level context only, not used).

### 4.2 Findings (paraphrased; equation numbers are Kuik's unless stated)
1. **Definition.** From the first Fourier pair, the mean direction is the vectorial mean (Eq. 12/33) and the directional width is σ = {2(1 − m1)}^½ (Eq. 34), with m1 = (a1² + b1²)^½ (Eq. 19). Kuik chose this "circular width" over an alternative because it stays closest to the ordinary (line) rms angular width. **NDBC's r1 is this m1** (NDBC: R1 = √(a1² + b1²)/a0 with the same normalisation; its D(f,A) formula has the same (1/π)(½ + …) form), so σ1 = √(2(1 − r1)) is Kuik's width applied to NDBC's published value. Ewans (1998, Eq. 2.6) uses the same formula and calls it the "circular rms spreading".
2. **Meaning and limits.** It is model-free (no assumed shape). It approximates the rms angular deviation of energy about the mean only for narrow, unimodal distributions; the difference grows as the distribution broadens. Its bound is √2 rad ≈ 81.03°, reached when r1 = 0: by a uniform distribution, but also by non-uniform distributions with zero first moment such as equal opposing wave trains (correction 1, GPT's review); a large spread does not identify the shape.
3. **Two wave trains.** Kuik shows that a moderate secondary lobe far from the main one can shift the mean by about 10° and nearly double the width (about 22° → 45° in their example). They warn against reading mean and width as implying a symmetric, single-peaked distribution, and propose skewness and kurtosis (which need the second Fourier pair) as a unimodality warning. Ewans (abstract) reports bimodal distributions above the peak frequency in fetch-limited seas.
4. **Uncertainty.** In Kuik's simulations (40 degrees of freedom), sampling rms errors were about 5°–10° for the mean direction and about 10–15 % for the width; both scale with the record's degrees of freedom, which NDBC does not publish for 41025. Instrument noise, wavenumber errors and buoy response **inflate the width** (strongly for narrow distributions) while, under their assumptions, leaving the mean direction unaffected.
5. **Reconstruction.** Kuik advise against reconstructing D(θ) from the truncated Fourier series in routine work (negative values; smoothing broadens it): consistent with D7(a).

### 4.3 Consequences for the decisions (recommendations; Chad decides after GPT)
- **D6(a) supported:** show σ1 = √(2(1 − r1)) as "spread (circular width, Kuik et al. 1988), computed by Mother Earth from NDBC's r1". Wording must say:
  - it is the width of the direction distribution, close to an rms angular spread only when the distribution is narrow and single-peaked; it is bounded by about 81°, where the first resultant is zero (evenly spread directions or opposing wave systems; the number alone does not tell the shape);
  - a second wave train from another direction can broaden it greatly and shift the mean; a large spread does not say which;
  - it has sampling uncertainty and **can be overstated by instrument noise or buoy motion**, most for narrow spreads; no error bar is drawn because NDBC does not publish the degrees of freedom.
- **D3(a) supported** with that wording. The existing §3.5 text ("not an error bar", "not an interval of energy") stays.
- **Not proposed (would be new scope):** Kuik's skewness/kurtosis unimodality warning. It needs centred second-moment coefficients, which could in principle be formed from NDBC's alpha2 and r2 relative to alpha1, but the sign conventions would need their own reading and review. Recorded as a possible later extension only.
- **D14 unchanged:** no r1 = 0 in this sample; the rule stays for robustness.
- **Zero r2 (correction 2, GPT's review):** one reported r2 = 0 cell in the window (21 Oct 14:40 UTC, 0.0525 Hz): principal direction undefined there; its optional mark is withheld; alpha1 and spread unaffected.

## 5. What did not change
Scope, budgets (provisional), the R1–R4 contract, §3's released source and pin, and every other SIGNALS item. No served path changed (0/173 against the C13 manifest).

## 6. Next, on Chad's word
GPT's review of these results → Chad finalises D3/D6 → a bounded branch-preview go (build, tests T1–T24, measured caps) → GPT preview review → RC → Chad's exact Approve line.

## Revisions
- **rev 2** (11 Dec 2026): GPT's corrections applied (81° bound wording; zero-r2 cell). GPT reviewed and passed the acquisition (`reviews/2026-12-11-signals-c4-acquisition-results-review-gpt.md`).
- **rev 1** (11 Dec 2026): acquisition, checks, cross-check and reading on Chad's go of 11 Dec.
