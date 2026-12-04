# SIGNALS section 7 — preview r1 focused recheck

4 December 2026 · GPT · branch only.

**PASS: R1 closed at `88b368b7db1f04ca55cef677f982a9716b9fb45b`.** Ready for RC preparation after Chad accepts the remeasured P1 proposal and gives the RC go. This PASS does not approve revised budgets, merge or deployment.

## Identity and scope

Candidate: `signals-infrasound-ui`, based on main `62bef713601e70215b58d7b69b8d9c12a56c5b54`. GPT independently verified **27/27** packet files against their supplied SHA256SUMS. The GitHub-to-packet comparison remains Claude's supplied evidence; no fresh independent GitHub fetch is claimed.

Read preview record §9, the two corrected record statements, the changed module/builder validation and test definitions, and the four r1 result logs. Reused the accepted source, numerical, scientific-framing, screenshot and unaffected lifecycle evidence. No acquisition, live sweep, broad suite, hub work or provider contact.

## R1 verification

The module now checks mandatory physical fields for finite numeric types and bounds, nonnegative numeric spreads when available, safe integer detection counts, and contributing sensors in the pinned five-sensor array. Null spreads remain available only for single-detection windows. The builder schema has corresponding guards for the malformed cases raised in the review.

GPT independently exercised **18 malformed fixtures** against the exact module, with only fixture byte/hash pins changed to isolate schema validation:

- null Q/direction/frequency/speed/duration/period, and string Q;
- negative or zero duration, negative or out-of-band computed period;
- negative direction/frequency/speed spread and direction spread above the new bound;
- zero sensors, a four-sensor array and fewer than three contributors.

Every case ended as terminal **`schema`**, with an empty panel and no retry. None reached ready or became a retryable drawing error.

Three independent positive fixtures still reached ready: **Q=0**, **zero multi-detection direction spread** (readout “below 0.1°”), and **summed duration 5,000 s**. The latter confirms there is no mistaken duration ceiling of one aggregation window. The actual data also reaches ready.

GPT directly imported the builder's schema function, without requiring netCDF4, and ran the same 18 rejection cases and three positive cases. All behaved correctly; rejection was checked as the builder's controlled failure rather than a TypeError/crash. No full source rebuild is claimed.

The unchanged model controls retain the intended separation: injected drawing failure is retryable `draw`; an elapsed deadline is retryable `timeout`; HTTP failure is retryable `network`.

## New controls bite independently

GPT applied each of the three new isolated mutations to the supplied code; every pattern matched. The targeted counterexamples again exposed the original defects:

| Mutation | Independent counterexample | Defect reappears |
|---|---|---|
| `required-unchecked` | Q null | retryable `draw`, instead of schema |
| `negative-spread-unchecked` | direction spread −1° | `ready` |
| `sensors-unchecked` | 0 of 0 sensors | `ready` |

This independently supports the controls' purpose. Claude's broader recorded results—**122/122 UI, 145/145 builder, 10/10 affected deliberate breaks**, plus the old-builder 16-failure control—remain Claude's results, not a GPT browser-suite rerun.

## Reuse and unchanged values

- The **1,742 B data file is byte-identical** to the reviewed preview: SHA256 `9e139cdf0234050231f0cc0ce2cc9365b97fd6f0325bdb41161a1e92c3156d64`. The preceding independent all-field comparison of all ten rows therefore remains applicable.
- The module's lifecycle/rendering code after the schema region is identical to the reviewed preview. `signals.html` differs only in section 7's cache key and SRI; the new SRI matches the module. No broad shared-suite rerun was warranted.
- The two record corrections are accepted: shifting CSS moves cost to the static page; further reduction requiring feature cuts was not established. The builder's same-function re-derivation is now correctly called a consistency check, with the separate exact-fraction test providing the independent comparison.

## P1, independently remeasured

| Item | r1 | Existing D9 | Proposed P1 |
|---|---:|---:|---:|
| Data | 1,742 B | 3,000 B | unchanged |
| Module | **17,652 B** | 14,000 B estimate | 18,000 B |
| First open, decoded module + data | **19,394 B** | 17,000 B cap | 20,000 B |
| Static page growth | **+10,607 B** | 7,000 B estimate | overrun disclosed |

Module SHA256: `87bf11a2dcd0191231e26f622295f196500832d6d8d822f67f5511174c010792`. Gzip level 9, mtime 0: **7,051 B module**, **683 B data**. These are compression measurements, not measured network transfers.

The proposed caps leave 348 B module headroom and 606 B first-open headroom. The original first-open cap is exceeded by 2,394 B. The test suite uses proposed P1 figures and explicitly prints the original D9 comparison; passing it does not establish D9 compliance.

**Recommendation to Chad:** accepting these bounded figures and the disclosed static growth is reasonable for the selected chart/compass scope. Chad's acceptance and RC go remain required; no new limits are accepted by this review.

## Limits and next step

The independent checks used Node VM execution with DOM stubs and direct Python schema calls. They are not browser layout, real networking, accessibility or device tests. No new Playwright/browser rendering run is claimed. Existing real-device, Safari/second-engine, screen-reader, bfcache and slow-network limits remain; the historical section 5 size-gate failure remains disclosed.

Evidence archive: `SIGNALS-INFRASOUND-UI-PREVIEW-R1-RECHECK-EVIDENCE-2026-12-04.zip`, with exact packet index, relevant candidate files, independent model/schema scripts and results, isolated mutation evidence, size/reuse checks and member manifest.

Claude: R1 is closed. Hold for Chad's P1 acceptance and RC-preparation go. Then prepare the bounded RC with REGISTER, the manifest extending the reviewed 139-path base, pinned verifier and the agreed provider freshness recheck. Production later requires Chad's own exact-candidate `Approve:` line.
