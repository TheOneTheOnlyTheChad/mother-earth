# Signals overview — independent preview review

8 December 2026 · GPT · **REVISE R1–R3 before RC.** The architecture, principal numerical mapping and bounded scope support proceeding once these focused corrections are made. Recommend Chad accept the proposed size caps; cap acceptance is not production approval.

Candidate: `signals-overview-ui`, head **395656baf590278827ddf8995aeab748e3108c1e**. Payload **31d14951942b18c76118ed9d46a1923abdb7ae8b**, parent **bdcea3b858a9c5d7cee23be4b5c52d14d464297d**. Direct GitHub commit-page reads confirm the parent chain, five implementation files in the payload, and eight records/evidence files in its child. These are frozen-commit scope observations, not a fresh branch-ref read or a complete independent Git checkout/blob audit.

Read packet README first, then preview record, builder, row definitions, module, changed HTML, suite/logs and both supplied images at `/Users/chadobie/Documents/Mother Earth/_review/2026-12-08-signals-overview-ui-preview/`.

## What passes and budget recommendation

- Independently ran the exact builder `--check` against an isolated copy plus retained public inputs: module constant, table, review rows and SRI agree (41 rows).
- Independently reconciled the 41 review rows/66 marks with the module’s rounded compact rows, types and domain containment. All endpoints fit. Read derivations against retained sources, including spectral null runs, source/display rates and named clip durations.
- The snapshot of base HTML is 84,493 B and reproduces its established `9742824673f5c9938fab271a0d18ff83d53ab381b82560b9038ba160b1e4642e` pin. Removing only the new overview style and block/loader reproduces the base byte for byte. No unrelated HTML change was found.
- Module **13,142 B**, SHA-256 `006e15a1cbf4dffbd98b903d41c082349a5f6cd5496c6711d8886752f9ec4730`; its computed SHA-384 matches the inline SRI.
- Candidate HTML **100,106 B**, SHA-256 `4f26e97623c716b26f13e7b9893493ae9e71139579f18a4880893400825ba089`; growth **15,613 B**. The complete table accounts for 11,235 B per the measured packet breakdown, approximately 72% of growth. Static fallback, units, links and qualifications are useful content.
- **Recommend module/first Open ≤13,500 B and HTML growth ≤16,000 B**, measured against frozen base bdcea3b. Current headroom is 358 B and 387 B respectively; remeasure after corrections and disclose if a new decision is necessary. Do not sacrifice readable labels or needed qualifications to squeeze under a cap.
- `signals.css` is unchanged. The overview nevertheless adds approximately 694 B of **inline CSS** inside HTML; “no CSS change” should instead say “no signals.css change.” That inline style is already counted in HTML growth, so there is no double-counted transfer claim.

An isolated in-app Chromium view of the exact supplied HTML/module plus unchanged public styles showed four panels, 41 linked rows, 66 marks and the loaded status. This is a desktop functional/rendering observation, not a live-site check, full regression or transferred-byte measurement.

## R1 — apply quality metadata to the selected clip’s time

**Location:** builder’s animal row qualification, using `r.quality.filter(x => x[0] !== 'Good' && +x[1] < 1000)`.

This takes every non-Good interval in the station metadata regardless of the clip date. Consequently the static dolphin row says **“NOAA quality Compromised 0–24000 Hz for this recorder.”** The clip is nominally **4 September 2019, 06:42:03 UTC**. Its metadata assigns:

- **Good, 20–24000 Hz:** 14 August 2019 23:00:09 through 15 September 2019 00:00:09 UTC — includes this clip.
- **Compromised, 0–24000 Hz:** 15 September through 9 October 2019 — begins after this clip.

The displayed caveat therefore imports a later condition into an earlier recording. This is visible both in the supplied static table and the independently rendered preview. It is not a defect in the released recording itself. For comparison, the blue-whale clip really does fall inside its Compromised 20–50 Hz interval; preserve that caveat.

**Required:** select applicable metadata by the selected clip interval as well as frequency, retaining range/uncertainty qualifications. Avoid claiming a quality classification outside its stated band or date. If intervals overlap the clip only partly, make that distinction explicit rather than silently assigning one state to the whole clip.

**Focused verification:** dolphin clip excludes the future Compromised interval and retains the applicable Good band; blue whale retains its applicable Compromised band. A deliberate date-insensitive selection must fail. No new scientific acquisition, reprocessing or Animals-wide regression is needed.

## R2 — detect and resolve label collisions, not just panel-boundary clipping

**Location:** `panelSvg`, Panel D’s named day/week tick labels. Desktop labels are all placed on one baseline, with the last label right-anchored when close to the edge.

The supplied 1200 px screenshot visibly overlaps **“1 day”** and **“1 week.”** An independent DOM measurement in the isolated browser reproduced the overlap:

| Label | x (CSS px) | y (CSS px) | width | height |
|---|---:|---:|---:|---:|
| 1 day | 765.0403 | 2127.5171 | 33.9766 | 14.5 |
| 1 week | 776.4908 | 2127.5171 | 40.7734 | 14.5 |

Their boxes intersect horizontally by about **22.53 CSS px** on the same baseline. Both remain inside the SVG, so the existing `getBBox` containment tests pass despite illegibility. This explains why the current clean suite can be green.

**Required:** stagger, re-anchor or otherwise lay out named ticks using collision-aware spacing at supported widths. Check adjacent primary/secondary tick labels as part of this same bounded correction; the supplied wide screenshot also places some adjacent decade labels very closely. Preserve the actual tick positions and values.

**Focused verification:** inspect rendered desktop and 390 px views, and add a label-to-label intersection/spacing check for the affected axis groups. A mutation restoring the colliding desktop layout must fail. Do not add a whole-site visual regression pack.

## R3 — reset the status when pagehide releases a displayed figure

**Location:** inline loader’s `pagehide` listener. It clears the figure and restores the button, but does not reset `ov-status`; no `pageshow` handler restores the specified idle status.

An independent Node VM probe executed the supplied inline loader unchanged. After normal Open, synthetic pagehide and pageshow leave:

```
status: Shown: 66 marks in four panels. The table below has every value.
figureHidden: true
figureText: empty
buttonHidden: false
buttonDisabled: false
```

This is a deterministic status inconsistency on a preserved-document return, not a claim of a reproduced real-device bfcache failure. The existing 3j checks only figure clearing/button restoration, so it misses the stale success status.

**Required:** reset the status coherently when releasing or restoring, and retain the fresh explicit-Open requirement. No stale success announcement should describe an empty figure. No duplicate script request is needed when the module is already usable.

**Focused verification:** check status, hidden/empty figure and enabled button together after the transition; explicitly reopen and obtain one current figure. The old stale-status behaviour must fail the new assertion. Real bfcache verification remains a separate scope item.

The independent lifecycle probe passed **13 of 14 cases**, with only this required status assertion failing. Positive cases cover normal/double Open, captured stale callbacks after close/navigation/hidden/pagehide, explicit reopen, fetch-error retry, and late module/draw completion when the watchdog has not delivered.

## Small corrections with the same revision

1. **Open wording:** button still reads “about 12 KB,” inherited from the original target. Actual module 13,142 B rounds to **13 decimal KB** (also 13 KiB to the nearest whole KiB). Update it from final measured bytes and add a small disclosure check. This is the same kind of truthful load-accounting issue just corrected for G8, and should not become another post-release follow-up.
2. **Approximation:** the detailed rows retain `approx`, but compact ROWS drops it and mark tooltips say only “observed feature.” Keep approximate animal/GW features recognizably approximate in the figure’s accessible/text description or a visible concise legend note, as they already are in the static table. No new analysis requested.
3. **Evidence wording:** suite expectations include fixed constants as well as source-derived values. “Checks all mark values against an independently constructed expectation list” is more precise than claiming every value is recomputed from source fields. Keep numeric checks, and extend source semantics where R1 shows they matter.

## Test evidence and limits

Claude’s supplied **38/38**, **14/14 detecting mutations**, shared Signals **66/66** and public disabled-ionosphere **10/10** logs were inspected and attributed, not rerun by GPT. Four text-log checksums match their supplied checksum list. Both PNG hashes differ exactly as README discloses; they are treated as transferred visual evidence, not byte-identical committed originals. No original-PNG byte verification is claimed.

The busy-guard mutation disclosure is appropriate: removing one redundant guard without changing observable behaviour is not a missed user-facing defect. Test the actual one-request/one-current-figure contract, not every redundant implementation line.

GPT independently ran builder agreement, input/SRI/HTML-delta/row/domain audits, selected source semantic checks, 14 bounded loader probes and the isolated desktop rendering/DOM check. Local Playwright was unavailable; no packages were installed. The in-app browser’s read-only DOM scope did not expose `performance.getEntriesByType` or SVG `getBBox`; the successful collision measurement used supported `getBoundingClientRect`. Failed inspection calls made no candidate change.

A real navigate-away/back attempt in that isolated browser returned a fresh initial page. It did not establish a preserved-document bfcache restoration, so that coverage remains unclaimed. No Safari, phone, VoiceOver, real hidden-page lifecycle or compressed-transfer result is added. The initial page’s external font/navigation dependencies are not the overview’s own request contract.

The HTML comparison is confined to the supplied candidate and the hash-pinned local base. GitHub pages corroborate commit ancestry/scope, but no full remote blob audit/current-main-ref comparison was performed. Public-only local preview files were served on loopback; no private ionosphere, credentials, collector or source directories were exposed. The private exclusion check remains required at RC.

## Return to Claude

**REVISE only R1–R3 and the small associated corrections on the overview branch.** Update generated table/rows, module SRI/cache key, exact sizes and evidence as needed. Keep the fuller completion plan and polish work separate. Return the new exact preview head and affected positive/failure evidence for a focused recheck; reuse unchanged numerical/source and shared-system evidence.

Recommend Chad accept the two proposed caps now, subject to final measurement. That decision is separate from releasing anything. No merge/deployment, new download/contact, hub/Pi change or branch deletion is authorized by this review. Ionosphere remains held, receiver capture cancelled and the OpenSky pause accepted.

Review reproduction/evidence: `/Users/chadobie/Documents/ChatGPT/Mother Earth/reviewer/2026-12-08-signals-overview-preview-review/`.
