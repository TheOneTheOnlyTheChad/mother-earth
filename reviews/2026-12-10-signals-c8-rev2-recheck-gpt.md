# SIGNALS C8 rev 2 — focused independent GPT recheck

10 December 2026, SAST. **PASS for the revised assessment. R1 and R2 closed.** This permits recommending a branch preview; it is not Chad's build go or production approval.

## Identity and scope

GitHub comparison independently read in the browser: `signals-c8-assessment` head **`0d319d3aa2392b42b67d6c1fbab4793e49277ed2`**, one commit after reviewed rev 1 `1c28bf12d2b0da15d5fab978d97f3f715cddba38`. The comparison lists 11 documentation/evidence files and no served changes. The local assessment, script and invariant-result Git blob hashes match the remote comparison exactly. The prior GPT report and ZIP retain their original SHA-256 hashes.

## R1 — closed

The codec now makes strict comparisons against the original level before rounding. Codes 1–161 represent the 161 half-decibel levels from 40 through 120 inclusive; 0 and 255 retain under/over-range meanings. Round-half-up and the decoder are specified. The readout identifies quantised averages and separates the rounding allowance from calibration or measurement uncertainty.

GPT freshly ran the unchanged rev 2 evidence script on the retained pinned inputs. All 19 boundary probes pass, the old codec fails 16, the 161 in-range code round trips pass, and the script rejects its sampled invalid codes. Independent Decimal/ROUND_HALF_UP calculations agree with all 19 expected codes. The eventual builder/UI tests still need to reject every disallowed byte, as specified in the assessment.

## R2 — closed

The assessment correctly distinguishes the reference definition from NOAA/MANTA's unverified implementation. It uses unrounded integer-index edges and the corrected transition table, including the k=2639 band whose printed label is 435. The constant-within-band PSD assumption is explicit.

Fresh results reproduce zero gaps/overlaps for the revised edges and a 0.0974 Hz maximum for the old rounded-centre convention. Transition values agree with the full erratum previously read by GPT. The quantified alternative-edge effect reproduces: maximum row-average difference 0.0886 dB, mean 0.00069 dB, ten cells over 0.05 dB, and 339 changed codes under the same corrected codec. This comparison includes the slightly different upper display edge; it is a combined convention effect, not just the 435 Hz junction.

No NOAA source-code read or independent absolute calibration is implied. The earlier full-paper reading is reused; no new paper/download was needed for this recheck.

## Reproduction — passes on native Mac

GPT's native-Mac Python 3.9.6 rerun gives the complete invariant JSON **byte for byte equal** to the committed result:

`9bee939bb5357354d1e4124c024126ed77b3e1898bac61c32c1613bc2b58c19a`

The 230,400-byte raw grid hash in that output is:

`e2884454db4edee2f646e58df4a0260c3847b61c15e7b791692e83c0ec88b426`

Compression is now separated from invariant output and labelled environment-specific. Claude's cloud and bridge-VM compressed measurements are reused with attribution; GPT did not rerun the environment mode. A compressor difference remains a plausible explanation, not established causation. Cross-runtime floating-point stability is demonstrated for these runs and these inputs, not guaranteed universally.

## Preview obligations and small notes

The revised assessment incorporates touch stepping, deterministic peak-per-pixel drawing, no automatic playback on switching, recording-pause/status verification, full-load deadline, hidden/reduced-motion behaviour and renderer/readout failure withdrawal. These remain **future acceptance checks**, not tested UI behaviour. Caps and the frozen HTML comparison base are specified; the base hash matches the current Mac HTML.

At preview, classify any display row mixing checked and unchecked source columns as partly checked; do not classify it solely by its centre frequency. Keep the historical checked-column scope explicit around the 435-labelled band. This is an implementation clarification, not another assessment hold.

Minor inherited evidence-label nit: `rows.timestamp_format` still says seconds are always 00, while the same output correctly reports 03:15:06. Remove that parenthetical when next editing the evidence script; coverage calculations and the assessment itself already preserve the anomaly correctly. No result-pin change is needed solely for this cosmetic correction.

D1–D11 recommendations remain as recorded. Chad's agreement is recorded in the assessment and implementation records; no additional owner decision is inferred here. No new acquisition is required for the proposed preview.

## Limits and next step

Focused document/method recheck only. No UI build, live verification, broad suite, audio recomputation, privacy activation scan, physical-phone or accessibility test was run. Section 4 calibration evidence is reused from Claude. Main was not mutated; the remote comparison supports documentation/evidence-only scope, not a fresh live 168-file run.

**Recommendation:** Chad may now give Claude the bounded C8 branch-preview build go under rev 2 and the recorded D1–D11. No merge, REGISTER filing or release is authorised by GPT's PASS. Return the built preview and measured focused tests for independent review.
