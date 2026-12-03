# SIGNALS section 10 — independent branch-preview review

3 December 2026, SAST · GPT · **REVISE: R1 before preview PASS / release-candidate preparation.**

Candidate: `signals-solar-ui` at **`f2dacabe50fcef7021562f5463d591cb49a5cbf9`**, reported base main `3a1f4e9`. No implementation edits, merge, deployment, provider contact or new NOAA source downloads by GPT. Review copies of committed project files were retrieved from GitHub at this exact commit.

The scientific derivative and normal module path pass the checks below. The blocking finding is confined to the inline lazy-module loader. Correct the small text and record issues alongside it. This review does not authorise production.

## R1 — the lazy module can start the panel after its opening intent has been retired

**Location:** `signals.html:215`–the section 10 inline loader; its `s.onload` and `pageshow` handlers. The module's own `pagehide` handler in `signals-solar.js:242` is too late to own the period before that module evaluates.

The loader has no `pagehide` handler. Its local generation remains current when the visitor leaves while the script is pending. If that script later evaluates and its load callback runs, the callback calls `window.__sgSolar.open(t0)` without a new click. A restored page's current `pageshow` condition also skips reset when the late module has already installed `window.__sgSolar`.

**Independent reproduction:** exact candidate inline loader and exact candidate module, in a controlled Node VM with minimal DOM/network stubs:

1. Evaluate the inline loader; click Open. One script is appended, no data request yet.
2. Dispatch `pagehide` before evaluating that script.
3. Evaluate the module and invoke the original script's `onload` callback.
4. Complete the real module's data/hash/schema/preparation path, then dispatch `pageshow({persisted:true})`.

Observed: **one data request after leave, state `ready`, view visible, Open hidden, status “Loaded: four hours …”**. Required: the retired opening cannot fetch/adopt the record or make a panel ready; returning offers a working explicit Open.

This proves the stale-callback defect in the code's event contract. It is **not an independently observed real browser bfcache run**; event/network suspension ordering in particular browsers remains untested. The existing suite tests delayed data with the module already loaded, so it misses this earlier phase. Normal module-level pagehide cancellation does work in the focused checks.

**Requested correction:** the inline loader must own and retire its pending generation on pagehide, clear its timeout, detach its pending script/handlers as appropriate, restore truthful retry/open UI, and prevent a late load/error callback from opening data. Removing a script is best effort; generation checks must remain decisive even if it still evaluates. A new click after return must work whether or not that late script installed the module global. Keep the absolute opening deadline.

**Focused verification:** hold the module response/callback, leave, then release it both before and after the return event. Assert no stale data request/adoption, no stuck disabled button and a successful fresh click. Add the corresponding old-fault negative control. Re-run the affected section 10 checks and update the module SRI if module bytes change; reuse unrelated evidence. No new whole-site or Animals sweep is requested.

## Small corrections for this revision

**C1 — keep the science caveats precise.** In the module's “What this is” list:

- Replace “there is no correction for solar energetic particle events” with **“there is no dark-radiation correction for proton contamination during solar energetic particle events.”** Electron contamination is separately corrected. This agrees with the already reviewed source ReadMe caveats 3–4 and with the more precise Sources text.
- Qualify the pre-2017 comparison caveat as **XRS-A**. The blanket wording currently sounds as if the stated 41% cross-generation discrepancy applies to both plotted bands. ReadMe caveat 1 explicitly distinguishes A from B. Sources already gives that distinction. The assessment itself has a generic shorthand in §8.5; align it when updating the wording.
- In the CARD cross-check, replace the unqualified “within about 2%” statement with a typical/percentile-qualified statement or the actual median and range. Independent full-window ratio GOES-18 / GOES-19 is **0.974187–0.998210**, median **0.987565**; the opposite-direction maximum discrepancy is about 2.65%. Sources already reports the full range correctly.

These are concise text corrections using existing evidence, not a request for another scientific assessment.

**P1 — remove the automatic Animals RC pin step.** The preview record §§6 and 8 and the relay say that a narrow historical preservation-pin update awaits the RC, despite quoting “no automatic Animals pin extension.” That is not the standing testing rule. Section 10 changes neither the Animals feature nor its shared header/dependencies. Record the skipped suite/tool limitation and expected historical pin mismatches accurately; do not silently add an RC pin exception chain. A separate small test-only separation can be proposed later, not made a prerequisite here. Do not remove tests wholesale.

**E1 — correct the mutation count.** Retrieved `breaks.log` and `BREAKS` in the suite contain **21 page mutations**, not 23. With the **two builder controls**, that is 23 total deliberate faults. Report 21 page + 2 builder, unless two additional actual page mutations and their evidence are supplied. The nine-markers mutation does produce genuine assertions before its later harness error, so it is detected; do not describe that run as a clean completed suite. No rerun of all mutations is required merely to correct the count.

**E2 — the prior assessment recheck is already saved.** The preview record says the rev 2 PASS only arrived in chat and no file was received. The original is:

`/Users/chadobie/Documents/ChatGPT/Mother Earth/SIGNALS-SECTION10-ASSESSMENT-REV2-RECHECK-2026-12-03.md`

6,876 bytes; SHA256 `2c1f46a281620a4d23dd145057166151ca73bf57b0f79f6fe05006616c570ec6`. File unchanged rather than reconstructing it from chat.

## Independent checks completed

### Exact reviewed inputs

The Mac packet's three SHA256SUMS entries pass. The GitHub candidate module is byte-identical to the packet module. The loader SRI matches that module:

| Item | Bytes | SHA256 |
|---|---:|---|
| `signals-solar.js` | 24,661 | `a152f93b724790c3cffed5b978d2a5228309bbd29dd661f6df779f4dd95becb2` |
| `goes18-xrs-20251111T0800-240m-R1.json` | 16,255 | `119e0586557610016713a3cae954c35ce625b41e502a9bb966dfc25270cd35ca` |
| `SOURCE.json` | 6,788 | `1751dbdd67c9cb6e4e1355970a4861dbf8b38d045b9c8807338bd21b6519efc3` |
| `build_solar.py` | 19,453 | `fe681dec734d50c2d3c48490a92e1bf59156c3a0976a239d92433f5ccf265d98` |
| `test_build_solar.py` | 6,413 | `113d130fee9872b818225eab5454c70b6d026a56b244b8e2f3ccd8b743881cad` |
| `signals-solar-ui.test.cjs` | 21,711 | `bdec8cd38d809a3659526af1c671132b3d8f381f3da309d5f26e740321ee5b08` |

SRI: `sha384-VTY6DE4D75gqL44CTlTkHBFuqXDK0CL7R7LuSifDRJuMwkbtYdRXhbCZxmD0pyRA`.

### Scientific derivative: 60 independently evaluated assertions passed

Reused the restricted HDF5 decoder from the prior scientific review, reading the retained NOAA bytes directly. Checked all three source sizes/hashes first. No netCDF4/ObsPy/TauP dependency or remote source refresh was involved.

- Noon epoch gives the correct 08:00–11:59 UTC stamps and 240 consecutive 60-second records.
- **All 480 flux values** reconstruct their corresponding native float32 exactly. The claim “up to 9 significant figures” is correct and needed.
- All six channel quality arrays and both shared arrays match the native source, including the reduced sampling counts and excluded-second masks.
- **All 240 stored B levels** match independent exact-rational truncation, including 08:18 C3.5 and 10:14 X2.9.
- All ten flare rows match their source times, statuses, identifiers, sequence numbers and NOAA classes. The three numerical event fields also round-trip exactly, with source fill retained as null.
- The module pin and derivative size/hash are correct. GOES-19 is not plotted. Both bands, fixed log scale, five markers, no imagery/audio and received irradiance without 1-AU normalisation match D1–D5.

### Actual module functions under controlled Node VM stubs

Ten positive checks passed, plus a deterministic reproduction of R1. These cover no eager data fetch, successful ready/commit, five markers, actual keyboard readouts at the two rounding controls, clear-on-pagehide, abort during data fetch, rejection of late data, and exactly one lazy script request. The eleventh result records the defect rather than claiming the expected contract passed.

Reviewed Claude's 390px and 1280px screenshots: the chart, readout and labels are readable. These are supplied screenshots; GPT did not independently render the preview. Their sticky-header-to-static capture adjustment remains disclosed.

### Evidence attribution and limits

Claude reports builder 32/32, page 63/63, the shared Signals suites and navigation results. GPT inspected the exact builder/test sources and retrieved normal page log and mutation log, but **did not rerun Claude's browser suites or the netCDF4 builder**. The independent direct-source comparison above supplies a separate data check. No real browser bfcache, phone hardware, Safari/iOS, screen reader or performance measurement was performed. No live section 10 verification is possible or claimed: this is an unreleased branch preview.

The preview's byte total is correct: **40,916 uncompressed file bytes in the successful two-request module + data path**, excluding existing page assets and transport overhead. I recommend the proposed 30,000-byte module and 50,000-byte first-open caps for Chad's RC decision; that recommendation is not his approval. After R1/text changes, measure the final bytes again.

Before RC freeze, retain the planned dated NOAA server version/byte recheck because the ReadMe advertises a same-version re-release. This does not require waiting until 18 December. If source bytes differ, stop and reconcile them explicitly rather than silently replacing the approved sample.

## Return requested

One revised preview with R1 corrected, the small text/record fixes above, focused late-module evidence and final byte/SRI values. Then GPT rechecks the changed paths and Claude prepares the frozen RC for Chad's eventual exact-candidate approval. No production action from this review.

Companion: `SIGNALS-SECTION10-PREVIEW-REVIEW-EVIDENCE-2026-12-03.zip`, containing review-only scripts/results, the restricted decoder and an input-hash receipt. Candidate sources remain referenced by their exact Git commit rather than duplicated as new implementation work.
