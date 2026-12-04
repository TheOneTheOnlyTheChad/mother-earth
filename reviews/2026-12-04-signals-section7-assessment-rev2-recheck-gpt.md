# SIGNALS section 7 — assessment rev 2 focused recheck

4 December 2026 · GPT · docs only.

**PASS. R1 and R2 are closed.** The bounded proposal is ready for Chad's D1–D11 decisions and, if he chooses, a branch-preview build go. This review grants neither build nor production approval.

## Identity and scope

Reported main: `1b0451e7bfac913aa5d5e48d2d852378b65162d1`. Chad/Claude supplied the commit-to-mirror comparison; GPT independently pins the local assessment, revised script and revised results in the evidence's `review-inputs.json`. No fresh GitHub identity check is claimed.

Read the revised assessment and analysis script, compared both result versions, and independently recomputed the changed display fields from the retained scientific file. Reused the preceding review's paper, rights, ZIP/acquisition, annual-data and interpretation evidence. No new scientific source bytes, live sweep, broad suites, hub investigation, provider correspondence or production action.

## R1 closed — summary and chart meanings

Sections 0, 5 and 8.1 now explain dominant-direction selection without amplitude ranking. The horizontal span denotes the aggregation window, with duration separate. Spread bars describe weighted detection dispersion rather than measurement uncertainty, and availability depends on `n_all`.

The 15 February 08:00 entry remains 1/2, with its 6.4° direction spread available and attribution unresolved. Single-detection spreads become null, with the prescribed unavailable wording. Q is identified as the window maximum, and sensor counts as the maximum contribution, rather than every sensor throughout the interval. The compass and source-location wording are appropriately qualified.

## R2 closed — source-to-display rounding

The revised contract specifies one rounding step from the source float's shortest decimal representation, half away from zero, followed by formatting at the stored precision. The computed period uses the source frequency before rounding. Source and derivative identities remain separate, and the credit now acknowledges selection and rounding.

GPT independently used rational arithmetic on shortest decimal strings, rather than copying the revised Decimal rounding helper, and read source fields through its previously preserved restricted HDF5 reader. All ten entries and all numeric cells in the display-precision table agree. The four premature-rounding cases reproduce:

| Label, UTC | Field | Correct | Premature rounding |
|---|---|---:|---:|
| 14 Feb 06:30 | Computed period, s | 14 | 15 |
| 14 Feb 07:00 | Duration, s | 229 | 230 |
| 15 Feb 08:00 | Computed period, s | 15 | 16 |
| 16 Feb 20:30 | Speed, m/s | 491 | 492 |

No exact ties occur among the fields actually rounded for these entries. The near-half stored duration is preserved and rounded as stored, without substituting a presumed exact value.

The revised sizing derivative reproduces byte-for-byte: **2,621 B**, **688 B zlib**, **700 B gzip**, SHA256 `cfcfb5834ce4cc5c6f6be2bcc9cc907e5005f4b191c95cc4577f0769d5d89e81`. These are sizing measurements, not built or transferred asset sizes. Implementation caps remain pending Chad's decision and later measurement.

## Record corrections and one nonblocking tidy

Accepted: the paper's mean-period discrepancy is explicitly of unverified cause; zlib/gzip labels are corrected; the maw-specific government catalogue and the unsuccessful Geoportal metadata read are distinguished; attribution, amplitude exclusion and the file-specific `num` correction retain their limits.

**Small documentation tidy before copying the table into the UI:** §6.6's numeric expected-value table still contains frequency spread `0.000` at 15 February 08:00 and speed spread `0` at 16 February 20:00. Its following explanation and §8.1 correctly require “below 0.001 Hz” and “below 1 m/s”. Apply those labels in the static table as well as the interactive readout. These are sub-step spreads from multiple detections, not physical zeros. This does not reopen R1/R2 or require new data.

Keep the “below …” condition distinct from null single-detection spread. At implementation, validate quantized decimal values without relying on exact binary-floating-point remainder equality. This is an implementation acceptance detail, not a request to expand the assessment.

## Verification attribution and limits

The focused independent script passed **269 assertions**, including source-row equality, all displayed fields/counts, source-result reuse, table comparisons, rounding controls, null spread availability, sizing/hash reproduction and explicit wording requirements. These are numerical/document checks, not UI or lifecycle tests.

Every result section except `candidate_window` is identical to rev 1; the rev 1 results file also matches the preceding review's recorded hash. The retained scientific file, README and MATLAB member hashes are unchanged. No fresh range fetch or full ZIP/annual-check rerun was warranted.

The local environment still lacks netCDF4/h5py. GPT did not rerun Claude's netCDF4 script verbatim; its restricted independent HDF5 reader supports this pinned file, with the limits disclosed in the original review. The source pipeline, raw detection lists and PMCC processing remain unvalidated. No real device, Safari, screen-reader, slow-network or lifecycle results are newly claimed.

Evidence: `SIGNALS-SECTION7-ASSESSMENT-REV2-RECHECK-EVIDENCE-2026-12-04.zip`, with reviewed assessment snapshot, exact input hashes, independent check script/reader, results and member manifest. The original review and its evidence remain unchanged.

Next: Chad decides D1–D11 and gives any build go in his own words. A later preview receives its own review; production requires Chad's own `Approve:` line naming the exact final candidate. No additional acquisition, Animals preservation-pin extension, broad test pack or hub work follows from this PASS.
