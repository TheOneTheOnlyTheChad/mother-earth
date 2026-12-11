# SIGNALS C4 assessment rev 1 — independent review

11 December 2026 · GPT. **Direction and conditional feasibility supported; REVISE R1–R4 before decisions are finalized or a preview is commissioned. No data-download or build approval.**

## Identity and evidence

Remote main is `74c07b56fbecb54d74a8c0238d0ee8e4ae56898c`; assessment branch `signals-c4-assessment` is `718e0e6c0698ff1d6e2bce47c03884ec2e98ce91`. The remote assessment matches the Mac packet, 22,244 B, SHA256 `cc1ea766fa03d2d646f86f8ff4cb1b476951a709689ea39afa23c52643752d48`. Read the complete assessment and metadata evidence, the released signals.js, its builder and relevant test declarations.

Independently retrieved and read NDBC’s measurement, sensor-accuracy and acquisition-time documentation as HTML. The conventions supporting the direction of travel, historical coefficient scaling and the absence of a SCOOP row on that particular accuracy page are consistent with the proposal. This does not establish that no SCOOP accuracy specification exists anywhere. Keep the page-scoped qualification. Metadata sizes, directory availability and historical-file HEAD results remain Claude’s evidence; GPT did not fetch any directional, density or standard-weather file body. No source acquisition or implementation edit was made.

The methods papers remain discovery-only in this review. Failed publisher/browser-tool retrieval is not full reading. Preserve the gate requiring full primary-method reading before adopting the spread interpretation or building it.

## R1 — validation rules reject valid values and cannot prove scaling from magnitude

Section 9 says `99.0` is refused as an unknown sentinel, although it is within both stated physical ranges: it can mean 99 degrees or historical r = 99 hundredths (0.99). A value is not a sentinel merely because it contains nines. Remove that control; explicitly test legitimate 99, 99.0, zero and boundary values alongside the documented product-specific missing values.

A whole file whose r values happen to lie in 0–1 is not demonstrably already normalized: small historical coefficients are valid under the declared 0–100 range. Enforce scaling from the pinned product identity and documented units, exactly once, not from a distribution heuristic. Prove wrong/double scaling with known fixture values (for example historical 85 -> 0.85 and 99 -> 0.99), source pins and an intentional wrong-scale mutation. Unknown content is rejected by identity/schema checks, not by assuming low values are corrupt.

The derivative also needs a source-precision rule. Do not commit to integer r or angle storage until the bodies establish their actual decimal precision; lossless scaled integers are fine if their scale is explicit. Record exact sentinel spellings seen at acquisition and how legitimate numeric representations are parsed. Require per-product null handling: missing r1 with valid alpha1 withholds spread, not the published angle; missing alpha2/r2 must not erase valid mean-direction data.

## R2 — spread, confidence and energy must remain distinct

A directional width describes the directional distribution, not the accuracy or confidence interval of its estimated mean. The proposed vertical bars and “spread ±28°” need a visible explanation of that distinction and of the broad/multimodal case; they must not imply a guaranteed interval containing a fixed share of wave energy. Read the full cited methods and document the formula’s definition, limitations and its use with the published first moment before finalizing D3/D6.

Specify the zero-resultant case: when r1 = 0, the mean direction is undefined as a first-moment statistic. Preserve NDBC’s printed angle in the source table with that qualification, but do not present it as a meaningful mean marker. Decide and document any near-zero presentation rule rather than inventing a confidence threshold. For alpha2, explain the 180-degree ambiguity and that a principal mark is not evidence for a second wave train.

The example readout’s “energy share 14 %” is undefined. A density divided by the record’s maximum is a relative density, not a band’s energy share. Keep D5’s 1% rule only as an explicitly chosen display rule based on **spectral density relative to peak density**, with no claim of a validated signal-to-noise or accuracy cutoff. Low-density and missing are separate states; handle an all-zero record without dividing by zero.

If the readout shows band variance share, define it as density times band width divided by the chosen total, with coverage/denominator stated. Equal densities in 0.005 and 0.020 Hz bands contribute 20% and 80% in a two-band example, while both have 100% of peak density. Otherwise remove the share field or label it relative density. Numeric readouts should be format templates, not invented observations.

## R3 — the connection to the existing wave view needs a concrete contract

The released signals.js keeps data, axis and selection in a private closure. Its public __signals.data exposes only nslots; __signals.sel exposes selection, but it has no subscription or public density/frequency/axis snapshot. “The existing cursor drives it” is therefore not yet an implementation contract.

Specify a minimal reviewed integration: which signals.js functions may change, how C4 receives validated source identity, selected slot, frequencies/band widths, density and axis, and how it learns readiness, failure, cancellation and later changes. Prefer a small explicit read-only snapshot/event interface over scraping rendered text, observing arbitrary DOM mutations or polling test globals. Do not promise the released file is byte-identical if such a bridge needs a change. State and measure that delta separately from the new module budget.

Define the two-module state table: parent not loaded/loading/ready/missing-record/failed; child idle/loading/ready/failed/retired. Parent failure or withdrawal must clear stale child observations. A child failure must leave §3 usable. A selected-record or axis change during loading must resolve to the current valid selection, not stale captured values. Establish pagehide/return/retry and generation ownership, and a shared child deadline covering module request, data body, integrity, parse, setup and final draw. Guard post-load updates too.

Add targeted integration/fault tests for those paths, including the single missing half-hour, rapid selection, reversed period-axis geometry, stale completions, late synchronous drawing, parse/hash failures, retry, resize and duplicate IDs. Preserve existing §3 tests and C13 coexistence; name any historical gate treatment explicitly without weakening current functional checks.

## R4 — acquisition and alignment remain hypotheses until bytes are read

Replace unconditional “the source path has moved, not changed” and “the only route” claims. The documented monthly path is a viable candidate, but matching timestamp-like ETag components are not a content proof, and ETags are opaque validators. The assessment itself correctly requires the decompressed density SHA256; apply that uncertainty consistently in the headline and REGISTER proposal. If the new object differs, preserve the released source/pin, report the difference and return for a decision. Do not silently rebuild §3 or declare the versions equivalent.

Equal November lengths do not establish October headers, bands or timestamps. Preserve this as an inference, including provisional payload sizes. Write an explicit alignment policy for printed frequency labels versus §3’s WPM centres and widths: §3 uses 46 bands, excludes the 0.020 Hz noise band, and uses centres such as 0.0325 Hz. A rounded source label must not be silently treated as a new exact centre or mapped by nearest matching. Define the documented grid mapping after acquisition, and retain absent bands rather than extrapolating them.

Keep timestamp mismatches as a report/decision gate. The optional standard-weather MWD comparison is an **internal consistency cross-check**, not an independent instrument validation. Define actual usable stamp matching, the spectral peak-band rule, tie/zero/missing handling, sample count and circular angular difference (359° versus 1° differs by 2°, not 358°). A disagreement is reported, not used to rotate or overwrite the source directions.

## Recommended D1–D13 after those revisions

| Decision | Recommendation |
|---|---|
| D1 | (a), four directional products plus density provenance check; conditional on exact identity/alignment checks. Claude’s total: 472,192 B. |
| D2 | (a), standard-weather internal cross-check with the limits above; total acquisition including it: **538,676 B** compressed according to Claude’s HEAD evidence. |
| D3 | (a), conditional on the full-method reading and spread/zero-resultant wording in R2. |
| D4 | (a), selected-record view only in this slice. |
| D5 | (a), dim below 1% of peak density as an editorial display rule, never a quality certification; handle zero and missing separately. |
| D6 | (a) only after full-method reading establishes the interpretation; otherwise return with the blocker or propose (b), do not silently omit an accepted requirement. |
| D7 | (a), no reconstructed directional distribution. |
| D8 | (a), fixed coming-from axis with correct circular wrapping and explicit spread meaning. |
| D9 | Yes, actual supported bands with explicit mapping/exclusions and absence. |
| D10 | (a), alongside the existing spectrum, subject to R3’s integration contract. |
| D11 | (a) in principle; budgets remain **provisional targets**, not measured feasibility. Preserve source precision and measure after authorized acquisition; report an overrun rather than removing required information. Include integration cost. |
| D12 | Yes; any direction-coverage note must remain distinct from density coverage. |
| D13 | Yes, a dated and evidence-qualified provenance note after the byte check, retaining the original acquisition record. |

These recommendations are for Chad’s decisions after revision, not an acquisition authorization. The five/six-file request is small and reasonable in principle, but no data body has yet established its join, precision or derivative size.

## Evidence and limits

The evidence includes independent remote identities, retrieved documentation, exact reviewed assessment/metadata copies and numeric counterexamples. No builder/UI tests ran because there is no build. No full methods-paper reading, independent HEAD replay, private-source download, live check or device test is claimed. Existing source data, released pages and current pins stay unchanged.

Primary references read: https://www.ndbc.noaa.gov/faq/measdes.shtml ; https://www.ndbc.noaa.gov/faq/rsa.shtml ; https://www.ndbc.noaa.gov/faq/acq.shtml . Their retrieved bytes and hashes are retained in the evidence. The Kuik publisher result was discovery only; it does not close the paper-reading gate.

**Next:** file review/evidence unchanged, revise R1–R4 as an assessment-only change, and return rev 2 for focused recheck before Chad finalizes decisions or authorizes acquisition/build.
