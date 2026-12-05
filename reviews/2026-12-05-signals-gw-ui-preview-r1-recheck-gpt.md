# Signals §12B GW150914 — focused preview r1 recheck

5 December 2026 (SAST). Candidate **818d4c076ecab0eafc2c90c395d814495708e836**, branch `signals-gw-ui`.

**R1–R4 and C2 are closed. C1's implementation and focused checks address the reported gap, but its supplied narrow screenshot needs refreshing. No new functional blocker was found. Overall: two small records corrections before RC (N1 and N2 below).** This is a preview recheck, not an RC review or permission to prepare, merge or deploy an RC.

## Identity and independent checks

Read directly from the Mac packet `~/Documents/Mother Earth/_review/signals-gw-ui-preview/signals-gw-ui-preview-818d4c0.zip`, including preview record §7, test code, break logs, checklist rev 63a, STATUS and screenshots. Read the applicable AGENTS.md and current USER-PREFERENCES.txt. The Mac project mirror was not edited.

The packet is **10,611,317 B**, SHA-256 `78deeb5430d5d057eebbb62d93e6499c350ff1d57002de6e1118403255a405f7`; its ZIP CRC is clean. It contains 40 changed files from the assessment/records base `5cdcd06`.

GPT independently read the [GitHub comparison](https://api.github.com/repos/TheOneTheOnlyTheChad/mother-earth/compare/63778ef...818d4c076ecab0eafc2c90c395d814495708e836) through the in-app browser. It shows two commits after the reviewed preview: code revision `ae60314d03491b66d334de911fa9b42aa1d5a7df`, followed by `818d4c076ecab0eafc2c90c395d814495708e836`. The 16 revised/added paths match GitHub's returned Git blob identifiers. The remaining 24 packet paths match the independently verified prior packet and its committed identifiers. **All 40 candidate paths match**, including the code and test under review.

GPT's prior review is filed unchanged at `reviews/2026-12-05-signals-gw-ui-preview-review-gpt.md` (14,796 B, SHA-256 `0f107cf730f5b75c9a629458585c1c4c415125ba980d189e8743ccbd44441526`). Its filed evidence ZIP is unchanged (6,990,954 B, `e7147f7b61a9ad554bc277d28775306103b5c266523bb766318e9a648c70c3cf`); all 15 manifest entries verify.

Independent results:

- **40/40 focused Node VM logic probes pass** against the committed module and real pinned asset bytes. They cover the original failures, adjacent positive cases, cleanup, both retry slots, and narrow/desktop label generation.
- **10/10 new module break controls are independently caught** by relevant failed assertions in those probes. Each mutation applies to the candidate and exits 1 because a behaviour assertion fails; no size check is involved.
- The same probes against the original `63778ef` module produce **25 failing assertions**. This is GPT's own module-only negative control with current static HTML; it is distinct from Claude's 24 failures in the complete earlier-head page suite.
- **143 custody/records checks: 142 pass, 1 fails**. The failure is the printed Sources JSON fingerprint (N1). This count includes all 40 committed blobs/extracted files, unchanged scientific files, prior review custody, current pins/SRI, accepted budgets, printed asset fingerprints and author-log consistency. It is not a DSP suite.

## Closure of the requested fixes

| Item | Result | Independent evidence and test coverage |
| --- | --- | --- |
| R1: aligned L1 readout | Closed | Looks up the inverted trace at the cursor's displayed time, using detector time t − 6.9 ms and linear interpolation. Independently searched shifted sample times for indices 0, 14, 15, 16, 900, 1280 and 1638. The unsupported left edge says “no sample here”; index 1280 reports −4.9 σ with detector GPS 1126259462.4181. Unaligned output remains unchanged. |
| R2: hidden pending audio | Closed | Hiding during fetch aborts the job; hiding during decode removes the element and revokes its URL. Late completion starts nothing. The start guard also refuses hidden playback when no visibility event was delivered. Becoming visible starts nothing; explicit Play works. Existing playing audio still pauses on hide. |
| R3: delayed-watchdog deadlines | Closed | Grid and audio completion at a controlled 20,000 ms, before watchdog delivery, gives local timeout without adoption/playback. Late bitmaps close; audio element/URL cleanup occurs; required panel remains ready. At 14,000 ms both optional results succeed. Later watchdog delivery preserves either outcome; retry gets a fresh deadline. A clip fetch finishing late is rejected before decode/URL creation. |
| R4: sibling grid cancellation | Closed | H1 can fail and be retried while L1 remains pending without aborting or refetching L1. Both subsequently become ready with one L1 request. Leaving while the H1 retry and first L1 request are outstanding aborts both; late bitmaps also close after leave. |
| C1: narrow axis | Implementation/checks pass; evidence refresh needed | Narrow source output has five ticks without repeated units and omits the GPS caption suffix; desktop has nine ticks with units and the full caption. Readout GPS precision is retained. Claude's new browser check 17d measures all SVG text bounds. Supplied narrow screenshot still depicts the older caption (N2). |
| C2: injection wording | Closed | Static table and Sources both use the cautious “probably too weak to detect” wording. SOURCE.json already retains that qualification and is unchanged. |

The module now uses per-grid controller/timer/job ownership, an absolute deadline and a current-job identity check. This closes the demonstrated retry/late-result gaps without weakening generation retirement. Audio keeps both absolute deadline checks and its watchdog. The readout labels displayed time separately from interpolated detector time.

## New records corrections before RC

### N1 — printed JSON SHA-256 is stale on Sources

Location: `sources.html:472`, the §12B **Files** paragraph.

The paragraph prints the wrong SHA-256 for `gw150914-R1.json`:

```text
Printed: 6cedad7a76e84c8a33369f6549e06f44873d56956bb8996cbb0fce4570fc8bc8
Actual:  950f8875ce709314ee6a343d74630e2a681ac131f8ec4de6f6266d1ce74f5842
Bytes:   24,031 (printed byte count is correct)
```

The actual bytes, SOURCE.json, module pin and test pin agree on `950f8875…5842`. The other six printed asset fingerprints match their actual files. Thus the verifier/data are sound; the human-facing provenance string is wrong. It was already wrong at `63778ef`; this is newly identified in the recheck, not introduced by r1. GPT's first preview audit checked actual asset/module pins but missed this printed string.

Required: change that one Sources fingerprint to the actual retained asset hash. Add a focused check deriving the printed file size/hash from the committed asset or SOURCE.json, so a stale literal is caught. Keep the JSON and its working pins unchanged. This is a records correction, with no module-size impact and no need to rebuild the scientific assets.

### N2 — supplied narrow screenshot does not show the final caption fix

File: `reviews/evidence/2026-12-05-signals-gw-ui-preview/gw-r1-w390-filtered-chart.png`.

GPT visually inspected the supplied image. Its five tick labels are improved, but its bottom caption still visibly ends with a clipped opening “(GPS” at the right edge. The final narrow-mode source omits that suffix entirely. Therefore this image does not demonstrate the final caption correction described in §7.1. It appears to precede that last fix; the exact capture timing is not established.

Required: replace it with a capture from the frozen final code, or retain this image explicitly as superseded evidence and add a correctly labelled final-head capture. Verify the caption ends after the date and all chart text fits. The current implementation and Claude's 17d bounds check address the intended issue; no additional module change is requested on the basis of this stale image.

## Do the new tests and break controls target the gaps?

Yes. R1's page oracle searches shifted sample times instead of copying the module's fractional-index formula. Boundary and interior cases accompany the original −4.9 σ example. R2 exercises both pending fetch/decode and the separate hidden-without-event start guard, with explicit-play and existing-playing positive controls. R3 deliberately separates watchdog delivery from the monotonic clock, checks cleanup, tests late/inside completions and retry. R4 includes the missing failed/pending sibling case plus leave while both jobs are outstanding. C1 measures narrow labels and actual SVG text bounds; C2 asserts the cautious wording.

GPT independently applied the ten newly added module mutations from the candidate's own test definitions:

| Break | Relevant independent assertion failures |
| --- | ---: |
| readout-same-index | 8 |
| readout-no-edge | 2 |
| hide-keeps-job | 2 |
| start-ignores-hidden | 3 |
| grid-no-late | 3 |
| audio-no-late | 2 |
| retry-aborts-sibling | 2 |
| leave-keeps-grids | 1 |
| ticks-crowded | 2 |
| caption-overflows | 1 |

Claude's **177/177** current-cap browser result and **57/57** complete break-control run remain Claude's evidence. GPT did not rerun the entire Playwright suite. The 57 logged fault runs each have a non-size failure and server checks `200/200`, so the old module cap failure was not counted as catching a fault. Claude's new checks give 24 failures on `63778ef`; 17d was added after that older-head run, with a separate caption-overflows break demonstrating it.

The disclosed held-timer harness fix is appropriate: held callbacks have cancellable IDs, so cleared timers cannot later be delivered. GPT's own fixture separately tracks due timers and respects cancellation. The disclosed stopped-server runs were discarded and replaced in Claude's logs. Neither disclosure indicates an unresolved module failure.

## Unchanged assets, accepted caps and limits

Every GW asset, SOURCE.json, builder, builder tests and SRI helper is byte-identical to the original reviewed preview. No new DSP conclusion is inferred from that identity; it permits reuse of the existing scientific evidence. Module SHA-256 is `100cd44b9c945032c9580333f953a983b7bda55d0650fdb5b4f61be520207eee`; its SHA-384 matches the current page loader.

| Budget | Measured B | Chad's accepted cap B | Headroom B |
| --- | ---: | ---: | ---: |
| Module | 30,456 | 30,500 | 44 |
| First open: module + JSON + grids | 73,378 | 80,000 | 6,622 |
| Four 16-bit 8 kHz clips combined | 72,117 | 75,000 | 2,883 |
| Largest clip | 21,498 | 22,000 | 502 |

The module-cap increase is accepted on Chad's explicit decision. There is no outstanding size approval. The figures are raw asset byte sums, not measured transfer time or memory. Both requested records corrections leave the module and those asset budgets unchanged.

Independent execution was limited to Node VM/minimal DOM logic, actual pinned bytes/hashing, and standard-library records checks. Audio decode, bitmap pixels, rendering and visibility events in those probes are controlled fixtures. GPT inspected Claude's screenshots and used the in-app browser to read GitHub identity only; no independent preview browser playback, Safari, phone, screen-reader or real-bfcache check is claimed. The previous DSP/listening limitations remain: no new processing run, PCM decoding or listening was performed. No new source download, correspondence, broad regression pack, Animals pin extension, hub investigation, live smoke, RC preparation, merge or deployment occurred.

Shared suites and unchanged builder results remain attributed to Claude and reused. Animals 19b is still explicitly a historical failure, now +9,123 B; it is not represented as a clean Animals run. Main `8f9369f` is as reported by Chad/Claude, not a fresh GPT main/live verification. Production still requires Chad's own exact-candidate Approve line.

## Requested return

File this recheck and evidence unchanged. Correct N1 and refresh/label N2 on the preview branch, then return the frozen preview head, exact changed paths, printed-fingerprint check and final-head narrow capture for a brief records recheck. Reuse the passing R1–R4 evidence and unchanged scientific assets. No additional feature work or broad test pack is requested. This recheck authorises no RC, merge or deployment.

The companion evidence archive contains the frozen candidate ZIP, independent scripts/results, the baseline module recovered from the filed prior evidence, the GitHub blob-pin map, visual observation and a manifest. The README explains offline replay. Originals are saved in `~/Documents/ChatGPT/Mother Earth/` for Claude to read directly.
