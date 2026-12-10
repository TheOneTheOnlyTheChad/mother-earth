# SIGNALS C3 assessment rev 1 — independent GPT review

10 December 2026, SAST. **Feasibility/direction: PASS. Proposal: REVISE R1–R2 before owner decisions and build.** This is a docs-only review, not build or production approval.

Reviewed candidate `b60011861cbdd3addc95da141167c3d9c6ec2f68` on `signals-c3-assessment`; current main checked as `27cdeaf1091d2c4d7e3a6fd640196d2b38ec87ca`. Both have parent `6d1e7b8a2261804664be833ddddb195ac685097f`. Main adds the EarthScope note and tracking records; the C3 assessment remains on its branch.

## What passed independently

- The three Mac packet files match the candidate's Git blob IDs. The five changed main records also match their remote blobs. The candidate changes only its assessment, analysis script and results; main changes five Markdown records. None is a C2 served path.
- Both C2 pins match, and all 165 local Mac payload paths match their lengths and SHA-256. No full live run was made. The reused full live result remains **Claude: `manifest_ok: true`, 165/165, 05:10:35–05:11:27 SAST, 10 December**.
- GPT's separate Decimal/token parser confirms 252 ordered months, 24 values each, 6,048 values, range 7.747–8.044 Hz, and exactly 12 identical row-pairs involving 24 months. Claude's analysis was also rerun and its entire JSON output matches semantically, including the draft derivative size/hash and gzip size.
- Retained source: 62,894 B; SHA-256 `2e8bf7bfe41c5f7f470b33f178d415bb9e910c97ba59774f6caca5b811fad991`; MD5 `32a11369a58ad42a5848176b6d11211d`. The MD5 agrees with the current Zenodo file listing. Browser metadata lists versions 2.0 and 1.0, with 2.0 the newest listed. No scientific data file was downloaded.
- Direct primary-source reading supports the instrument-method and uncertainty qualifications. Paper §§2.1, 5.1 and 6/Figure 7 provide method and monthly/diurnal context; the record/file labels support the proposed organization. The exact aggregation recipe, sample counts, disturbance treatment and underlying completeness remain undocumented in the material checked. The file's end date is 2014; the paper's broader figures extend to 2015. Keep those distinct.

## R1 — distinguish identical published rows from an established copying/gap history

**Required in assessment §§1, 4.3, 7 and the current tracking summaries.**

The duplicate finding is correct and warrants a quality flag. The probability `0.025^24` is not established: it assumes independent, identically distributed matches across 24 hourly columns and uses adjacent-month matches to characterize comparisons with other months. The analysis supplies no such probability model. Remove the probability and the claimed statistical exclusion of chance; the exact repeated block is sufficient reason for caution.

Use **“12 identical month-pairs involving 24 months”**, not an asserted direction of copying. The evidence cannot identify an original, establish gap filling, determine true replacement values or measure statistical bias. Replace the categorical “gaps cannot be kept by showing the published file” and “any yearly reading would be biased” claims with the narrower finding: **underlying missingness cannot be verified, and unexplained identical rows may affect interpretation**. Keep any copying/filling explanation explicitly hypothetical. Preserve dated history; correct current summaries with an attributed clarification rather than silently rewriting old records.

**D1(b) is defensible as a Mother Earth precaution**, without waiting for author contact: withhold both members of all 12 pairs, retain 228 shown months (5,472 values), and make the reason specific. Example: “Withheld by Mother Earth: this published monthly row is identical to [paired month]; the source material checked does not explain the match.” This is our exclusion, not a source-marked missing month. A hatch/null must mean that exclusion, never zero or a reconstructed gap. State that remaining rows are not independently verified as complete or free of filling. Do not interpolate.

The proposed no-yearly-strip default is sensible. If Chad selects a yearly strip later, show the included-month count and label it a mean of the shown monthly summaries, not a complete calendar-year estimate; withholding nine months in 1995 and 1999 makes that distinction consequential.

## R2 — make the proposed grid and view switching concrete enough to build and test

**Required in §§5–6, D2/D3/D6 and §9.**

“252 columns or rows” leaves the layout undecided, while the following sentence fixes UT hour as the vertical axis. Choose the orientation and a bounded narrow-screen navigation strategy: scrolling, a year window, or another explicitly specified arrangement. Do not squeeze 252 month targets across 390 px. Specify month/hour selection, arrow-key boundary behavior, a visible selection/focus and a text value/reason readout independent of colour or pointer hover. Remove “pointer only” as a compliant D3 alternative. Device/VoiceOver testing remains carried; this requirement does not claim it ran.

Define “Open” as opening **C3**, and define switching between C3 and the existing February 2023 view. The new module/data must not load merely because section 8 or the old view opened. Switching, close, section leave and pagehide must invalidate the outgoing attempt; a stale completion must not reveal a chart, alter the active readout, or clear a newer attempt's timer. Carry the full existing 15-second contract through module insertion, verification, preparation and final reveal. Add a focused delayed-switch/return fault control alongside the planned integrity/schema/timeout controls.

Scope the 52,000 B first-use target to the named C3 resources, and report any enclosing section/shared requests separately. Keep data/module figures as proposed limits until the final null/reason schema is measured; no existing cap is raised by this review.

## Small record corrections

- Assessment §2 has the wrong source SHA suffix: `2e8bf7bf…7a3db` must be `2e8bf7bf…ad991` (full hash above).
- Update current plan revision pointers in START-HERE §0 and checklist §1 from 1.31 to 1.32 (or the revision containing these fixes).
- Call §4.2's max-minus-min quantity the **range across the monthly mean UT-hour profile**. It is not a measured individual day's range or the monthly mean of daily ranges.
- C3b is a **proposed optional addition**, not an accepted new completion obligation or a download authorization. D9 can leave it out of C3. Keep that distinction to avoid expanding the finish line silently.

## EarthScope — agree with waiting; tighten the decision note

The recommendation to do nothing before 15 December is reasonable if Chad accepts authentication later. I independently read the October notice and the current technical pages. The notice schedules authentication for downloads from 15 December; current documentation describes anonymous dataselect and sponsored S3 access. That is not necessarily a contradiction: current access instructions can coexist with a future policy. S3's post-change status is unconfirmed.

Reframe the owner's question as **“Are you comfortable waiting and using a free EarthScope account if the chosen acquisition route requires one?”** Avoid “without ever needing an account”, “a free account works whatever happens”, or “nothing is lost except a sign-up”: these promise future availability or successful acquisition beyond the evidence. A bounded pre-deadline acquisition also would not guarantee all future C5/C6 needs are covered. No rush acquisition or workflow bypass is necessary; station/event selection can follow the normal assessment when those items start. Keep the file-size figures labelled estimates, not download ceilings.

This review makes no owner decision. C5/C6 remain tracked. No acquisition, account, contact or scheduled action was initiated.

## Recommended next step and boundaries

Return a docs-only revision for a focused R1/R2 recheck, with the small corrections and EarthScope wording updated. Then present D1–D9 to Chad. My preferred direction is D1(b), a usable grid/readout, no computed yearly strip, explicit uncertainty, separate lazy C3 resources, existing limits intact, no author contact required and no modes 2/3 acquisition in C3. Chad's decisions and separate build go still follow the recheck.

No implementation/production file was edited by GPT; no broad suite, UI/live smoke, private-input activation or full live verifier ran. No underlying raw hourly observations were available to verify the duplicate provenance or monthly weighting. No claim of newly completed Safari/iPhone, VoiceOver, real bfcache, slow-network, hardware-performance or compressed-live-transfer coverage. Other Signals queues, privacy boundaries, ATAP hold and travel pause remain carried.

## Primary sources checked

- Zenodo record, current file checksum/licence and method description: https://zenodo.org/records/13220677 ; versions metadata: https://zenodo.org/api/records/13220677/versions
- Sátori et al. (2024), primary publisher full text, relevant methods/results/captions: https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2024JD041455
- EarthScope dated policy notice: https://ngf.earthscope.org/news/user-authentication-for-nsf-ngf-data-and-product-downloads
- EarthScope technical access documentation: https://docs.earthscope.org/user-limits/ and https://docs.earthscope.org/sponsored-open-data

Evidence: `SIGNALS-C3-ASSESSMENT-REVIEW-EVIDENCE-2026-12-10.zip` contains GPT's independent check/script, complete analysis rerun and source-check notes. It contains no raw source file, correspondence, paper or private catalog.
