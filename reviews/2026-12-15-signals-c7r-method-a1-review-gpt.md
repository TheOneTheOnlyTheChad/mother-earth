# SIGNALS C7 radar method amendment A1 — focused review

15 December 2026 (SAST) · GPT.

**Verdict: PASS for the proposed amendment and reasons-size guard.** Exact candidate `cfe12e20eb7eea3518f8a9acc6ab9577e6dc74e3` on `signals-c7radar-assessment`, directly after science checkpoint `9485fba5ff697446a6c915108e3413a9137873c2`. Suitable for Chad to accept A1 and authorise the bounded comparison run. The existing science HOLD remains pending the resulting evidence; no cap increase, preview or production approval is given.

## Identity and preservation

Read the pointer, amendment, full A1 diff, sign diagnostic source/JSON and fixtures JSON. All packet SHA256SUMS entries are present and match. The amendment and all six amendment-evidence files match their candidate Git blob IDs. GPT's preceding science review and evidence zip are filed unchanged, independently matched against their original reviewer files and candidate blob IDs. The r1 script/results are not changed by this commit.

A1 script SHA256: `2cad5c73a6d66c5cbcbccaca77ee364e215e42d44ec135bd99db31601107ca38`. No served files change.

## Method — PASS

- Source MASK precedence remains no data → shadow → nonfinite → negative hold → zero/positive. A1 stops on negative MASK-1 values before calling the five-slot C accumulator, so the undefined negative code cannot index that kernel's area array.
- Zero area contributes to valid area and the linear-mean denominator. Its power contribution is zero. The numerator correctly remains the weighted positive sum, since all other contributing valid values are zero. The decision uses **(positive area + zero area) / target-cell area**, with the existing f≥0.5 rule.
- The log is taken only for a positive aggregate. A sufficiently covered all-zero aggregate is nonnumeric with its own **“noise-corrected mean ≤0”** reason. Zero area cannot win a geometric exclusion reason. No invented positive floor, interpolation or measured-noise threshold is introduced.
- The amendment correctly limits its claim to the area mean of the provider's zero-clipped values. It explicitly retains the unknown residual upstream clipping bias, rather than claiming an unbiased true scattering return.
- The seam statistic continues to use individual **positive** samples because of its log domain, with zero omissions recorded. Registration is recomputed using the amended 30 m values, without changing its acceptance method. Valid-share, difference, alignment and size thresholds remain unchanged.
- Old r1 values/counts are retained for comparison; new ranges are not yet frozen. No post-result tuning or automatic clearing of an existing hold is authorised.

## Kernel, fixtures and guard checks

The **C_SRC string is byte-identical to r1** (SHA256 of the extracted source `5a605a675c42d0cd6d3b6b2a9a836a859bda86b763f32ebeade842cf6d5ae416`). The prior independent C kernel overlap, translation, unequal-power and conservation checks remain applicable.

Independently recomputed the supplied A1 fixture means in scalar arithmetic:

| Fixture | Correct linear mean |
|---|---:|
| Equal positive/zero areas | 0.0001 (−40 dB) |
| Unequal positive/zero areas | 0.0002666666666666667 |
| Two positives, zero and shadow | 0.00022105263157894738 |
| Exactly half valid, small positive area | 0.00005555555555555556 |

These and their dB values match the fixture JSON. Inspected the zero-only, reason-tie and negative-classification cases. The supplied fixture summary reports all r1-rule and A1 fixtures passing.

Extracted and executed the **exact A1 cap_holds function** independently (no NumPy/data processing): view-only overage gives one view HOLD, reasons-only overage gives one reasons HOLD, both give two, and exact allowed boundaries pass. The actual size-measurement path now calls this function. The missing reasons-PNG guard finding is closed.

## Sign diagnostic — consistent, with scope qualification

The diagnostic's read windows match the r1 recorded windows. Its MASK-1 totals are internally consistent with r1's classifications:

| Polarisation | Positive | +0.0 | Negative | Nonfinite |
|---|---:|---:|---:|---:|
| VV | 8,713,928 | 93 | 0 | 0 |
| VH | 8,332,867 | 381,154 | 0 | 0 |

No negative value is reported in any inspected MASK class/region, and all reported zeros have a clear sign bit. **These are processing-window/crop diagnostics, not a scan of every pixel of the full tiles.** There are also **88 VH zeros under MASK 2**; those remain shadow-excluded. Thus the accurate wording is that the *MASK-1 values responsible for r1's non-positive category* are +0.0—not that every zero anywhere is in MASK 1. This qualification is already compatible with the detailed table and does not require another method review.

The diagnostic establishes encoding and counts; it does not measure a physical per-pixel noise floor. Actual raw-window decoding was carried from Claude's diagnostic evidence, not independently repeated by GPT.

## Limits and next step

No A1 real-data processing, source decoding, new acquisition, rendering, browser test or full NumPy fixture execution ran in this reviewer environment. NumPy/rasterio and the other pipeline libraries are absent. Review comprised exact-file checks, source/diff inspection, independent scalar fixture arithmetic, execution of the exact standalone cap guard, and reuse of the unchanged kernel's prior checks. Claude's reported Mac/cloud diagnostic agreement is carried evidence.

**Recommend:** Chad accepts A1 at this exact candidate and gives the bounded A1 run go: one run in each documented Mac/cloud environment, retain r1 unchanged, report old versus amended exclusions, zero shares, seam, registration, ranges/clipping, picture/reasons sizes and fresh review renders. Use the same acquired inputs and the unchanged thresholds/caps. Return all results/remaining holds for GPT and Chad before preview. No cap increase, provider contact, new data acquisition, preview, merge or deployment follows.
