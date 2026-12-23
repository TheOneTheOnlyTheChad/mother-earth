# ME-002 / SPEC-001 — precipitation source-proof review

23 December 2026 · GPT independent review · **REVISE: bounded numerical/tool and evidence corrections before assessment sign-off.** The preserved sample's acquisition, decoding and aggregation pass. This is not a failed NASA source and does not authorise a preview, collector, merge or deployment.

## Exact scope and identity

Reviewed `precip-source-assessment` at `5fc9f6ed7ad6829e7f9a773a177e0deefb4eebee`, base/main `b43b68b6e263af92e5fab780c62064044bb652f4`. Fresh remote check at 12:41:37 SAST: both match; 11 heads. The 18-path delta contains only records, evidence and offline proof tools. All 214 in-force served Git blobs are identical to main; both in-force pins are unchanged. No new live-site check was needed for this non-served assessment.

Assessment: `docs/concepts/PRECIPITATION-SOURCE-ASSESSMENT.md`, 12,719 B, SHA256 `306e2155b11588569e7d0df9c0d81d1f24d36bd966fe0b5fc793abe0617474df`. Seventeen packet files match their Git blobs; STATUS is not included in the Mac packet and was read from Git. Branch master: 98,665 B, SHA256 `fdabc3187e677db239929205a80ce794573699221c3938fb0c02cc9c0008f003`; reviewer master v68 was preserved before reconciliation. Governing specification remains revision 2; this review recommends departures but does not approve them on Chad's behalf.

## What passes

- Independently hashed the privately preserved original: **6,879,366 B**, SHA256 `003149e2bdf34d3dc9fd83bf57f49b1a6350b6e3de8c4ada6c71dc73b0d69735`. No new granule was acquired. Original stays outside public Git and this review ZIP.
- Reran the committed real-file suite **16/0**, including equality of all **6,480,000 float32 values** between h5py and pyfive and equality with the **49 preserved NASA OPeNDAP values**. The latter is a fresh comparison against Claude's retained provider response, not a new request to NASA.
- Reran the committed synthetic suite **23/0**. The original seven deliberate-break results are retained and attributed to Claude, not rerun by GPT.
- Separate review harness independently checked native counts, peak/location, raw time bounds and twelve scalar area-weighted cells across 1° and 0.5°, including dateline and polar examples. **23/23 review checks**, including three expected counterexample findings; this number is not a claim that those three defects pass. Python 3.9.6, numpy 1.26.4, h5py 3.11.0, pyfive 0.4.0 differ from Claude's environment and are recorded.
- Counts agree: 5,966,135 zero, 508,059 positive, 5,806 missing. Native peak 83.220001 mm/h at 49.35° E, 23.25° S. Raw bounds decode to `[2026-12-21T23:30:00Z, 2026-12-22T00:00:00Z)`.
- Area weighting uses spherical latitude bands, includes valid zeros and excludes missing values from the numerator and valid-area denominator. Full-precision coverage is tested before percentage encoding. Actual payloads reproduce: **194,400 B at 1°; 777,600 B at 0.5°**.

## R1 — close two small numerical-tool gaps

These do not invalidate this pinned sample. Correct them before these proof tools seed the preview builder; do not start the UI while doing so.

1. `imerg_measure.encode()` takes `k.max()` even when no positive rates exist. Both an all-valid-zero array and an all-missing array raise `ValueError: zero-size array to reduction operation maximum which has no identity`. A valid all-zero frame must encode and round-trip as zero. An all-missing frame must have a deliberate tested no-data/refusal result, consistent with the spec's ban on publishing it as successful coverage; an incidental NumPy exception is not that contract. Preserve positive trace, missing and partial states.
2. `imerg_proof.interval()` never checks the filename's end field. The exact sample renamed to end `E000000` is accepted against bounds ending at midnight, even though the expected inclusive filename end is `E235959`. Validate the filename end against the normalised half-hour and reject inconsistent labels. Preserve the valid midnight case and accepted time-bound convention.

Add focused tests that fail on the reviewed head and pass after the repair. Also make the cutoff evidence precise: the current test named “exactly at the cutoff” uses **0.749995…**, just below it, and compares eligibility with the returned share. Keep that useful near-boundary case, and add an independent expected at-cutoff case rather than claiming it is exactly 75%.

## R2 — retain the evidence behind catalogue-dependent claims

The committed packet has the sample inventory and calculated reports, but **not the 682 catalogue records** behind the 14-day lag table, nor the metadata/query response behind the claimed V07B→V07C boundary and 14,122-file count. These detailed claims cannot currently be recalculated from the packet. The fact that the sample is V07C is independently established; the full collection history and lag distribution are not.

Retain the already retrieved, sanitised metadata plus query/time, exact timestamp-field definitions and a small recalculation script, or qualify/remove those figures as Claude-observed and not reproducible from retained evidence. No further upstream granule acquisition or repeated account setup is requested. Do not treat the unretained lag table as independent clearance of an operational 8/18-hour policy. Those thresholds are not needed for a dated fixture.

Similarly, distinguish the separately claimed 281 MB reader/report run from `measure.json`'s 454 MB broader measurement run. Supply the former run's retained measurement or remove/attribute it. The 0.18 ms Node unpack benchmark has no retained harness/result; retain it or mark it as an unverified observation. The external-processing boundary was already required by the spec; these unretained figures do not establish a universal limit on possible hub implementations.

## Scientific and access wording to carry

Independent recomputation finds **1,290,931 cells (19.9218% of native cells)** with a valid final estimate while both same-cell `Intermediate/IRprecipitation` and `Intermediate/MWprecipitation` are missing; 96.7809% of that subset are zero. This is a count of native grid cells, not an area-weighted fraction of Earth and not proof of no satellite information. Say this explicitly in place of the broad “no satellite rain input” shorthand. NASA describes propagated microwave estimates and neighbourhood effects in the combined result. Retain “zero estimated”, never “dry”; do not infer a confidence grade from this count.

NASA's ATBD calls the half-hour product a **snapshot rate**, not a measured half-hour accumulation. The normalised interval is the product's time slot; describe the coarsening as a **spatial** area-weighted mean. No accumulation is proposed. Use “precipitation”, since the field includes frozen precipitation expressed as water-equivalent rate.

Access findings are separate:

| Observation | What it establishes |
|---|---|
| Chad's Earthdata login/agreement followed by a complete file | Manual authenticated access works for this sample. |
| Workspace/Mac-shell host refusal recorded by Claude | Those execution routes were refused; not a NASA-wide outage or evidence the data are generally unavailable. GPT did not reproduce or bypass that refusal. |
| The archive agreement's linked policy returned 404 | That link was unavailable in Claude's session; not a general prohibition on GPM data use. |
| Browser-tool output filter blocked compression readout | Tool restriction; leave delivery compression unmeasured. GPT did not retry that restricted readout elsewhere. |
| No unattended retrieval tested | An updating feed remains unproven. No credentials go in the page/public repo. |

I opened NASA's working **GPM Data Usage Policy & Citation Instructions** and **Science Data Licenses** pages on 23 Dec. They support free use of the processed GPM data and CC0 for NASA-led scientific data absent a restrictive notice. Keep the product DOI, exact run/version, developers/archive acknowledgement, checked notices and commercial-standing record before release. This does not recover the dead archive page or replace the agreement Chad accepted.

## Rulings on P2/P3/P5 and §9

- **P2: accept the actual V07C sample as the proposed source basis.** Record both filename `V07C` and header `ProductVersion=07B`; explicitly validate the known contract rather than treating the header alone as a version detector. NASA's transition notice supports hybrid V07 processing with V08 inputs and possible discontinuities. Its April notice describes an anticipated transition, not a guarantee of the current V08 release date. Do not silently adopt V08 or assert every current archive file has been independently checked.
- **P3/P5 recommendation: 0.5° and an 800,000 B decoded numerical-frame ceiling**, including required numerical state/coverage and any frame header. This is a recommendation for Chad, not an approved cap change. The demonstrated channels take 777,600 B, leaving 22,400 B within that ceiling. The supplied comparison and region metrics support less smoothing than 1°, while still substantially smoothing the native 0.1° estimates. All results are from one half hour, not representative accuracy validation. If Chad keeps 250,000 B, use the 1° alternative; do not mislabel compressed size as compliance with a decoded-byte cap.
- **Keep 75% as the proposed usable-area cutoff and 0.03 mm/h as a proposed display threshold**, not NASA quality/detection standards. Partial coverage is independent of zero/trace/positive rate, not a mutually exclusive fifth bin. Keep approximate encoded values and displayed precision honest.
- **§9 is a sensible next bounded stage after corrections, owner choices and a separate preview go.** One pinned dated fixture; off by default; no upstream request from the page; bounded/cancellable fetch and decode; hash/contract refusal; matching map/inspector; independent overlaps; dateline/poles; no tap-catching shell; preserve existing layers. A branch in this public repository is not itself access-private: name the actual restricted preview surface or accurately describe branch-only visibility. Measure 0.5° browser decode, texture/GPU memory, drawing and lifecycle budgets. No new private-hosting deployment is authorised by this review.
- No recurring collector, automatic credential arrangement, freshness claim, radar, playback, spending or production is selected. Automated access/recovery/cost is a separate assessment. The successful manual file means that uncertainty need not block a genuinely dated fixture once its own gates pass.

## Sources and reproducibility limits

Primary NASA pages opened/read on 23 Dec 2026:

- https://gpm.nasa.gov/data/policy — processed-data availability and citation.
- https://science.data.nasa.gov/about/license — scientific-data licensing categories.
- https://gpm.nasa.gov/data/news/imerg-v08-transition-schedule — dated April 2026 transition notice.
- https://gpm.nasa.gov/sites/default/files/2025-02/FAQ%20for%20IMERG%20V07%20Applications%20Users_202502.pdf — main variable, extremes, polar/quality caveats.
- https://gpm.nasa.gov/sites/default/files/2026-08/IMERG_V07_ATBD_final_260813.pdf — Table 2, Table 3 and §§3.7, 3.13: snapshot, propagation and intermediate variables.

Companion `ME002-PRECIPITATION-SOURCE-PROOF-REVIEW-EVIDENCE-2026-12-23.zip` contains the exact 18 Git inputs, governing spec/audit, candidate/Mac hashes, identity/pin checks, fresh test logs, independent harness/results and before/after master/diff. Re-running the real-data checks also requires the privately preserved original identified above; it is intentionally not bundled. No automatic download, new live provider request, true phone/touch, browser rendering, live compression, performance, screen-reader or collector validation is claimed. No implementation mirror, code branch or production was changed by GPT.

**Return for a focused R1/R2 recheck on this same assessment branch. HOLD.**
