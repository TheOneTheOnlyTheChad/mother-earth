# Moon 12b — LOLA individual returns: rev 2 recheck

29 November 2026 · GPT independent review for Chad and Claude.

**Verdict: PASS for the bounded two-file step-2 assessment, on Chad’s separate go.** R1–R3’s interpretation and scope corrections are addressed. No further standalone assessment revision is needed before that go. This is not approval for a page feature, a whole-window absence-of-returns claim, additional orbit downloads, or a build/deployment.

There are three execution notes below to implement and record before interpreting data. They complete validation/reporting around the frozen diagnostic policy; they do not change the flag rule, widen the acquisition or justify fitting rules to results.

## Reviewed material and independent checks

Reviewed main `e3264d0`’s delivered assessment rev 2, `rdr_diag.py`, self-test log and read-log/scan context in the refreshed Mac `_review/moon-12b/` folder. All **11** delivery checksum entries match. The diagnostic script hash is the delivered `db8dc013…` version.

Compared the script’s column definitions directly with the primary `lolardr.fmt` already independently read for rev 1 (26,916 B; SHA-256 `62855a2463d09e53a198cf06ccb22726d20ca5999a872da02bb93e290688505f`). Field offsets, widths, signedness and published missing constants match. The packed TT field is correctly split into two unsigned words. The spot-specific RANGE differences are preserved, including signed RANGE_3 and the absence of a published RANGE_2 sentinel.

Ran the actual delivered script in an isolated Python environment:

| Check | Independent rerun |
|---|---|
| Supplied synthetic self-test | **24/24, exit 0** |
| `whole-word` break | **22/24, exit 1** |
| `low-byte-only` break | **21/24, exit 1** |
| `range-or-radius` break | **19/24, exit 1** |

Additionally checked all **65,536 lower-16-bit patterns** with three upper uncertainty values (0, 1 and 65,535): **196,608 combinations** agree with the independently expressed policy mask. Verified raw byte packing of representative fields, accepted phase/uncertainty values, actual zero height, all five range-sentinel handling cases, and exact UTC conversions for synthetic timestamps on the proposed 2013 and 2026 dates.

These checks verify our diagnostic implementation against the stated rule and format. They do not validate the archive data or prove the physical interpretation of a future result. No `.dat` bytes were fetched or analysed here. No build, merge, deployment or hub action occurred.

## R1 — addressed, with execution notes

The policy now separates quality, phase state, invalid status, manual-edit reasons and relative uncertainty. It no longer treats the whole word’s nonzero value as automatically bad, nor assumes a clear low byte alone is enough. Requiring valid latitude **and** longitude **and** radius prevents a range-only record from becoming a mapped point. Range is separate, real zero height remains valid, and uncertainty is not converted into metres.

The explicit radius interval is **our conservative diagnostic domain**, not an archive-supplied accuracy bound. If it rejects any otherwise-policy-passing point, retain and report those exclusions before attributing an absence to instrument activity.

### Execution note 1 — enforce time checks and actual continuity

The prose currently says TT is checked against the label bounds, but the script only prints first/last converted times alongside the label strings. It does not yet assert their consistency, time finiteness/ordering or unexplained discontinuities.

Likewise, `spacing_m()` breaks on missing usable array rows but identifies continuity through `np.arange(len(recs))`. Consecutive file rows do not by themselves prove consecutive instrument frames. I reproduced this on three synthetic rows with a ten-second time gap: the function still returns two ordinary spacings.

Before interpreting either file:

- validate reconstructed time order and endpoints against the correct label, with a declared defensible tolerance and actual deltas in the output;
- identify breaks using reconstructed timestamps/cadence, not just adjacent row indices, so dropped-frame/time gaps and reversals cannot become ordinary consecutive-frame spacing;
- retain gaps per detector and report their counts;
- add targeted synthetic checks for an out-of-order time, a timestamp jump between adjacent rows and an endpoint outside the label interval.

Check the leap-second table as already planned. If an unexplained time discrepancy occurs, stop the temporal interpretation and report it; do not shift times to force agreement. These safeguards should be added before data interpretation, with the updated script identity recorded. The declared flag/geometry policy stays unchanged.

### Execution note 2 — bind the grid and data identities

The format is pinned in code and data/label hashes are emitted, which is useful. The acquisition checkpoints must additionally bind the retained data to the intended product label and expected size/version; an emitted hash alone is not proof that the intended product was parsed.

For the optional point-minus-cell calculation, the current script accepts any gzip file with the right shape. Pin the reviewed 8-ppd grid before comparison. Its **uncompressed plane SHA-256** is:

`80decf67aaa0dea0b62db44ec56a6fdcbfa3de2391a101952ed6d74bf81971ce`

Expected uncompressed bytes: **8,294,400**. The reviewed compressed file is **6,933,600 B**, SHA-256 `d38d9a9f3d76a7f36f01e70f12089d0adefab1115372e0e736300488598fa38c`. Record which file was used, check its identity and keep the north-cap exclusion. A same-shaped alternative grid must fail that check rather than silently changing the reference.

### Execution note 3 — complete the promised diagnostics

`report()` includes energy, width, TT endpoints and flag/range totals, but not the MET/subsecond distributions or separate undocumented RANGE_2 pattern counts described in the plan. Add those to the step-2 output, including explicit counts of RANGE_2’s `4294967295` pattern, zero/nonpositive values and the published sentinels elsewhere. Continue to label the undocumented pattern as suspicious/excluded by our diagnostic choice, not as a publisher-defined missing value.

Report the transmit timing/subsecond evidence alongside energy and width if discussing physical firing. A lack of usable mapped points must remain a narrower conclusion than “no emitted laser pulses”. Do not promote unavailable, ambiguous or inconsistent transmit metadata into a physical firing determination.

## R2 — addressed

The revised assessment states the observed evidence correctly: the 14 labels say NOFIRE, two browse plots show no topography, and usable returns for the window are unverified. The categorical rev 1 firing/absence statements are withdrawn.

The scan is now explicitly 14 FIRING entries among 735 deterministically sampled labels, without estimating mission duty cycle. Its limited retained identity record is disclosed. The future metadata evidence should preserve the actual labels/identities used for decisions.

The older point-to-grid comparison is framed as consistency/differences, not proof of agreement or accuracy. Shared instrument data, different processing versions and point-versus-cell relief remain relevant even if the measured differences are small.

## R3 — addressed

Orbit **76313** stays a one-orbit investigation, **10 June 2026 00:03:53.204–02:00:42.204 UTC**. No result is generalized to the other 13 files or the whole dated path. Option C now distinguishes qualified label-based wording from a possible data result for one named orbit. Neither page wording is approved by this recheck.

## Owner decision and bounded authorization

**B** remains my recommendation if Chad wants to assess whether a separate earlier-pass example is worthwhile. The proposed 2013 FIRING file is adequate for that purpose; another site search is not required. **A** is also legitimate without a download, for the stated priority/scope reason. **C** is optional reviewed wording, not a proven whole-window finding and not an automatic substitute for 12b.

The supported step-2 acquisition remains exactly:

| Product | Expected bytes |
|---|---:|
| `lro_es_166/lolardr_261610003.dat` | 50,247,680 |
| `lro_es_10/lolardr_132161507.dat` | 50,971,648 |
| **Total** | **101,219,328** |

Retain/recheck the small labels and shared format first, check for publisher checksums without presuming one exists, fetch one data file at a time, verify the retained copy’s size/hash, and write a durable checkpoint before the next file. Stop on changed identity or layout. Pane/Mac hash agreement is transfer identity, not publisher checksum validation.

Complete and self-check the execution notes before interpreting the data, keep the original rev 2 policy/version as a record, and return the measured assessment and exact scripts/outputs for review. This does not authorize extra orbit files, a UI, 12c or production changes.

### Suggested owner go if choosing B

> Go: Moon 12b step 2, exactly `lolardr_261610003.dat` and `lolardr_132161507.dat`, one at a time, 101,219,328 B total plus the small labels/format. Apply GPT’s three execution notes before interpreting data; retain and verify each file and write its durable checkpoint before the next. Return the measured assessment to GPT and me. No additional orbits, build, merge, deployment or hub change. Keep 12c queued.
