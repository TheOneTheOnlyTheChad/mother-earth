# SIGNALS section 7 — independent branch-preview review

4 December 2026 · GPT · branch only.

**REVISE R1 before RC preparation. P1 remains Chad's size decision.** The ten current data rows match the passed assessment. The blocking finding concerns malformed-data validation and failure classification; it does not allege that the retained scientific values are wrong.

## Candidate and verification attribution

Candidate reported by Claude/Chad: `signals-infrasound-ui` at `dc10163ebb7ecef0949dd918c42bc1cd69acbf1e`, based on main `62bef713601e70215b58d7b69b8d9c12a56c5b54`. GPT independently verified **20/20** files against the supplied packet's SHA256SUMS. GitHub-to-packet identity is Claude's supplied comparison; no independent GitHub fetch is claimed here.

Module: **17,224 B**, SHA256 `995dedfc5bb83390aa6bd51b483125dbaf1587ea9d60d7bbabbef81caa5a5b57`.

Data: **1,742 B**, SHA256 `9e139cdf0234050231f0cc0ce2cc9365b97fd6f0325bdb41161a1e92c3156d64`. The module's data pins match; the HTML loader's SHA384 SRI matches the module.

GPT read the module, new loader, builder, test definitions, data/SOURCE, preview record and retained suite summaries; inspected Claude's two desktop screenshots; independently checked data fidelity, sizes, mutation application and module state transitions under a DOM model. **Claude's 101/101 UI, 126/126 builder, shared-suite and 32 behavioral-break results remain Claude's evidence.**

The local server could not bind in this session (`PermissionError: Operation not permitted`). No independent browser-rendered run or full Playwright rerun is claimed. Model execution is not a browser, layout, accessibility or network-performance measurement. The existing browser surfaces were discovered; no production page or hub was exercised.

## R1 — reject malformed required fields before drawing

`signals-infrasound.js`'s `checkData` skips the numeric step/type check whenever a value is null, including fields that must always be numeric. Its range checks also omit nonnegative spreads/duration, positive computed period, and physically possible sensor counts.

GPT exercised the exact validator and then the complete module with repinned malformed fixtures, following the suite's method of isolating schema validation from byte-integrity checks. The module source was unchanged except for the fixture's length/hash pins. Results:

| Single-field/related fixture change at the published row | Validator | Module result in DOM model |
|---|---|---|
| `dur = -1` | accepts | `ready`; readout contains −1 s duration |
| `period = -1` | accepts | `ready`; readout contains −1 s computed period |
| `baz_sd = -1` | accepts | `ready`; readout contains −1.0° spread and the spread line is omitted |
| `sens_max = 0`, `sens_array = 0` | accepts | `ready`; readout says up to 0 of 0 sensors |
| `q = null` | accepts | fails as **draw**, offering retry, instead of terminal schema failure |
| `baz`, `dur` or `period` null | accepts in direct validator probe | required numeric field is not rejected by schema |

The count-only `6/5` fixture and the missing multi-detection spread both fail as schema, so these examples isolate additional missing checks rather than a disabled validator. JSON null values are real inputs, not NaN-only or non-JSON cases.

**Required correction:**

- Require finite numbers for every mandatory physical field. Permit null only for the three spread fields when `n_all === 1`; require finite numeric spread values otherwise.
- Reject negative spreads and duration; reject nonpositive computed period. Keep valid zero/sub-step spreads, Q=0 and the existing below-step wording intact. Do not impose a maximum duration equal to one window: this is a summed detection quantity.
- Validate sensor counts as safe integers with at least three contributing sensors, `sens_max <= sens_array`, and the pinned IS26 array size of five. Keep count fields safe positive integers and their existing ordering rule.
- Apply corresponding builder output-schema rules. Malformed fixtures must end as terminal `schema`, with an empty panel, no retry and static content intact.
- Add focused re-pinned cases for required numeric nulls, negative spread/duration/period and impossible sensors, with isolated deliberate controls showing each added rule bites. Keep the valid source rows and existing zero-spread/single-detection cases as positive controls.

No new scientific acquisition or change in displayed source values is needed. Rerun the changed section controls and clean affected suite, not all historical packs.

## Accepted implementation findings

**Numerical fidelity:** GPT compared all ten array entries, every stored field, count, sensor pair and attribution with the passed rev 2 source-derived expectations: **zero differences**. This includes 491 m/s, the four rounding examples, multi-detection spread availability, null single-detection spreads, and the two below-step sentinels. The static table now uses the requested below-step wording. No amplitude fields are present in the display data.

**Scientific framing:** the panel distinguishes detection summaries from recordings, dominant-direction selection from loudness, aggregation windows from continuous signal duration, and detection dispersion from error ranges. Only 07:30 has the published attribution. The compass points from the arrival bearing towards the station and carries its source-location qualification. The supplied screenshots support the claimed desktop presentation; they are Claude's screenshots, not a new GPT device check.

**Lifecycle, bounded model check:** with DOM stubs, the exact module reaches ready on valid data, withdraws the panel on injected drawing failure, treats an HTTP failure as retryable network failure, and refuses reveal when the clock advances beyond the deadline after hashing. The drawing failure stays retryable; count-schema failure stays terminal. This supports the code reading but does not replace the browser suite, abort/late-module tests or real bfcache evidence.

**Mutation mechanics:** all **32** mutation definitions match and apply to the supplied candidate; page mutations remain scoped to the new loader or unique static text. GPT did not independently rerun all 32 behavioral controls.

## The two repaired controls

**`counts-unchecked`: accepted repair.** Removing the count-order guard originally still failed the swapped 08:00 fixture through spread availability. The new published-row dominant=6/all=5 case violates only the count-order rule while leaving spread availability unchanged. GPT independently confirmed that the real validator rejects this fixture as schema. The recorded rerun, 100 passed/1 failed for that mutation, now targets the intended guard.

**`eager-load`: accepted harness hardening.** Test 10b now checks for the retry button and records a named failure if absent, instead of clicking a hidden button and timing out. Test 12b has the same guard. The retained rerun reports five named failures and completion; its behavior is Claude's evidence. The earlier crash is disclosed, not counted as the final successful detection.

Reusing unaffected break evidence is appropriate here; R1 requires new focused controls for the newly identified gaps.

## P1 — sizes and approval status

| Item | Independently checked | Accepted D9 | Proposed P1 |
|---|---:|---:|---:|
| Data | 1,742 B | 3,000 B | unchanged |
| Module | 17,224 B | 14,000 B estimate | 17,500 B |
| First open, decoded module + data | 18,966 B | 17,000 B cap | 19,500 B |
| Static page growth against the current main mirror | +10,607 B | 7,000 B estimate | overrun disclosed |

Gzip level 9, mtime 0: module **6,894 B**, data **683 B**. These compression sizes are not an observed network transfer measurement. Moving CSS into static HTML also moves bytes into the always-loaded page; it does not remove their cost.

The 101/101 result uses proposed P1 thresholds; it therefore **does not demonstrate compliance with D9**. The record prints and discloses this correctly. No revised budget is approved by GPT's review or Claude's recommendation.

A roughly 2 KB decoded first-open increase is a reasonable proposal to put to Chad for this personal control centre, but first fix R1, remeasure the exact revised payload and then settle P1 on that candidate. The categorical claim that further reduction requires removing features/wording is not established by the supplied evidence; soften it to what was actually tried. No optimization programme is required by this review.

## Other records and limits

- The final packet contains real matching SHA256s; GPT found no placeholder line. The earlier invented hash was a process error that was corrected before this review. It is not an outstanding corrupt artifact in the supplied packet. Preserve the lesson: hash manifests come only from measured bytes.
- The builder's internal comparison calls the same `round_once` function used to produce values; it is a consistency check, not an independent rounding implementation. The separate builder test uses h5py and exact fractions and supplies the independent comparison claimed for that test. Adjust the builder/record wording about its internal self-check.
- The historical `signals-animals-ui` 19b failure remains disclosed at +10,607 B. No Animals pin extension or broad cleanup is needed.
- Real phones, Safari/another engine, screen readers, real bfcache, slow-network and hardware checks remain unperformed. Neither model checks nor supplied desktop screenshots close these gaps.
- REGISTER, release manifest/verifier, provider freshness recheck and exact-candidate production approval remain later RC work.

The unfinished assessment rev 2 recheck evidence archive has now been completed, with its preserved six-member manifest and CRC checks. It is separate from this preview review; the original recheck Markdown remains unchanged.

## Requested next step

Claude: fix R1 on the branch, add only its affected controls, correct the two record claims above and return a frozen revision with updated measurements. Keep P1 pending Chad's decision. No merge, deployment, hub action, new acquisition or provider contact follows from this review.
