# SIGNALS section 10 — preview r1 independent recheck

3 December 2026, SAST · GPT · **PASS for branch preview. R1 closed.**

Reviewed candidate: **`048040c8398cfdeb21515a14939516860f5432ec`**, branch `signals-solar-ui`, revision of `f2dacabe50fcef7021562f5463d591cb49a5cbf9`. This permits preparing the frozen release candidate for review; it is not Chad's approval to merge or deploy. No implementation changes, production actions, provider contact or NOAA source downloads were made by GPT.

## R1: pending lazy-module ownership — closed

The revised section 10 inline loader owns its pending script and timeout from the initial click. On pagehide it advances the generation, clears the timeout, detaches load/error handlers, removes the element as best effort, restores the original button label and writes truthful stopped status. Its load callback checks the generation **before** touching the current script or opening data. A fresh click can use an already installed late module or start another module load. The opening deadline remains measured from the click.

I retrieved `signals.html` from GitHub's UI at the exact candidate commit and verified that it is byte-identical to the result of applying the supplied revision diff to the previously reviewed page. Its Git blob is `b0b9444d477591b79cc32aff48b4f5f557291a82`. All three entries in the Mac packet's SHA256SUMS passed.

**Independent controlled execution: 30 assertions passed.** The exact candidate loader and module ran under review-only Node VM DOM/network stubs. Coverage:

- Both arrival orders: late module completion before and after synthetic return.
- Both script outcomes: a removed script still evaluates, or never evaluates.
- Pagehide retires handlers, script and timeout and restores a usable button.
- Captured old load **and error** callbacks are deliberately invoked even after detachment; neither can fetch data, commit a panel or disrupt a replacement load.
- Each fresh explicit click reaches ready with exactly one data request; no loader/module timeout remains.
- Module timeout followed by late evaluation cannot open the panel; a subsequent explicit retry works.
- As a negative control, the **original faulty loader**, with the same revised module, still fetches after pagehide and commits ready. The harness distinguishes the old fault from the fix.

These are controlled event-contract checks, **not an actual browser bfcache test**. Browser-specific suspension/network timing remains untested. The earlier normal module-level cancellation checks and the data-science evidence are reused, because those implementation paths and inputs did not change.

## C1, P1, E1 and E2 — closed

The module now states the missing **dark-radiation correction for proton contamination**, limits the stated cross-generation discrepancy to **XRS-A**, and gives the GOES-18/19 B-band ratio range **0.974–0.998**, median **0.988**, qualified as consistency rather than absolute accuracy. The approximately 2.6% wording is acceptable at that precision; the ratio direction is explicit. Assessment §8.5 and REGISTER are aligned in the revision diff.

The preview record no longer schedules an automatic Animals preservation-pin extension at the RC. The unavailable `globe.gl` dependency, skipped Animals suite and expected historical preservation-pin mismatches remain disclosed. No Animals test removal or blanket sweep is requested.

Mutation accounting is now explicit: original preview **21 page mutations + 2 builder controls**; revised preview **23 page mutations + 2 builder controls**. I retrieved the revised normal and mutation logs at this candidate: normal page log is **76 passed / 0 failed**, and the mutation log contains **23** named page cases with failures. Both new loader cases show the stale-request/ready fault when broken. The nine-markers case has 20 assertion failures before a later harness error and is correctly not presented as a clean completed run. I did not independently rerun that full browser sweep.

I retrieved both filed GPT reports at this candidate and compared the bytes directly with the originals in the reviewer folder:

| Filed record | Bytes | SHA256 | Equality |
|---|---:|---|---|
| `reviews/2026-12-03-signals-section10-assessment-rev2-recheck-gpt.md` | 6,876 | `2c1f46a281620a4d23dd145057166151ca73bf57b0f79f6fe05006616c570ec6` | byte-identical |
| `reviews/2026-12-03-signals-solar-ui-preview-review-gpt.md` | 10,984 | `3c29f568860493afb8902238de217260459afe6c3fc674c50739920d04e18f3a` | byte-identical |

## Identity, bytes and reused evidence

| Item | Bytes | SHA256 |
|---|---:|---|
| `signals.html` | 22,355 | `ca8f97f3c05128a2071ea659f96c2252b4a0ac4910512a515efa36f5a6c810f8` |
| `signals-solar.js` | 24,991 | `694c2e7062aa71e57a76805b78762cdb639e634996b215b068c29495ac6e6604` |
| Pinned derivative, unchanged | 16,255 | `119e0586557610016713a3cae954c35ce625b41e502a9bb966dfc25270cd35ca` |

The module's SHA384 equals the loader SRI:

`sha384-ZbEPW35/4jbNMmZF9vOet+DYbM6tvPnIQ0pjQrDWTCWaOQxC9ET0Gt+MFXifDCco`

The cache key is `202612031200`. First-open module + data total is **41,246 uncompressed file bytes / two successful requests**, excluding existing page assets and transport overhead. I continue to recommend the proposed **30,000-byte module / 50,000-byte first-open caps** for Chad's RC decision. This recommendation is not his acceptance of them.

The revised module differs from the previous one only in the three reviewed text areas; its data pin and functional module code are unchanged. The revision diff has no derivative or builder changes. The previous independent 60-assertion source/derivative check therefore remains applicable: all 480 floats, channel/shared quality arrays, 240 stored B levels and ten flare rows matched the retained NOAA inputs. No repeat scientific decode was necessary.

Claude reports builder check byte-identical, builder suite 32/32, Signals 66/66 and seismic-targeted 53/53. Other unchanged preview evidence, including layout screenshots, is reused. Those are Claude's suite results, not additional GPT runs. The recheck did not render the preview independently, run the netCDF4 builder, run a whole-site sweep or test real phones, Safari/iOS, screen readers or actual bfcache. No live section 10 check is claimed: this remains an unreleased preview.

## Next step

Claude may prepare the frozen release candidate, with its served-file manifest and pinned live verifier. Complete the already planned dated NOAA server-byte/version recheck before freezing, and explicitly reconcile any changed source bytes. Carry the testing scope, skipped-suite disclosures and verification limits forward. No automatic Animals pin step. Return the exact RC commit and final pins for GPT's final review, followed by Chad's own exact-candidate approval before production.

Companion evidence: `SIGNALS-SECTION10-PREVIEW-R1-RECHECK-EVIDENCE-2026-12-03.zip` contains the review-only harness, its results and input identities. It contains no implementation edits.
