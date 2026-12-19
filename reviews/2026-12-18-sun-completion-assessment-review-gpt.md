# Sun completion assessment rev 1 — independent GPT review

**Verdict: REVISE, focused docs-only corrections R1–R3.** 18 December 2026, SAST. The proposed order is sound. This review identifies no new demonstrated live-site defect and recommends no rollback. Build remains on HOLD until the revised assessment passes and Chad gives his decisions and go.

Reviewed packet supplied for branch `sun-completion-assessment`, stated head `cf5a591b4f3ce6bb7fdc79ec6d2cfee64e3527af`, based on main `e3fc3b51eb01afef7a30ce0c4306764253b9d447`. Packet: `/Users/chadobie/Documents/Mother Earth/_review/2026-12-18-sun-completion-assessment/`.

## Evidence and limits

- All four entries in the packet's SHA256SUMS pass. Assessment: 23,030 B, SHA256 `94afa6e93af9727e7b28377d71bcd39202e071c80c74288d783e51d0f7ac3dd7`.
- I ran the supplied time-shift script against the retained catalogue. Input SHA256 `5934263214741a21b11019fa55d326a5b0524274c3104a6a768fca4fd3149500`; exit 0; output byte-identical to the supplied output. Nine implied offsets span 8.91–9.61 minutes; fitted intercept 0.0035 degrees, coefficient 8.89 minutes, maximum residual 0.0029 degrees.
- I read the current `sunglobe.js`, viewer lifecycle code, relevant `skycraft-ui` sections, the saved exact-main failure log, and Animals retirement comments. The log stops in Moon before the Sun blocks. S14's obsolete definitions were retired; the checklist needs correction. Passing current Sun drawing coverage still requires a run.
- The packet's stated head is not present in the retained local Git object store. I have not independently fetched that head or proved packet-to-commit identity. Claude's exact-head, three-added-files and unchanged-manifest results remain attributed to him. This is a review of the hashed packet, not an exact release-candidate review.
- No browser UI, live-site, suite, private IS☉IS data or mailbox check was run by GPT here. The enquiry search is Claude's evidence; the prior 120/120 private-data match is reused evidence.
- Fresh primary-source documentation reads are listed below. No trajectory or instrument dataset was acquired, no provider contacted, and no implementation or production change made.

## R1 — separate the reproduced fit from an established cause or clearance

Sections 1 and 2.4 overstate the inference with “cause external,” “a frame rotation is ruled out” and “not a Mother Earth defect.” The script fits longitude difference against an estimated local longitude rate at nine retained checkpoints in three clusters. It does not perform a full shifted-state comparison, establish which processing convention explains the difference, or verify the whole coordinate transformation. A constant longitude-zero offset alone cannot explain the observed variation; a general frame rotation is not equivalent to a constant longitude offset. The fit does not clear every possible local transformation or comparison error.

Also, the retained catalogue already says the pattern resembles an 8–10 minute timing difference plus a small axis difference. The new contribution is the numerical fit, not first discovery of the timing interpretation.

**Fresh documentation materially improves the explanation:**

- SPDF HelioWeb's [interface guide](https://omniweb.gsfc.nasa.gov/coho/helios/about_helioweb.html) explicitly states: “the times and dates are as corrected for one way light travel to Earth for all objects.” It also describes the intended accuracy as about 1% in radius and 0.1 degree in angles. Printed precision is not accuracy.
- The [PSP product skeleton](https://spdf.gsfc.nasa.gov/pub/software/cdawlib/0SKELTABLES/psp_helio1hr_position_00000000_v01.skt) identifies the product as originating from HelioWeb and links its documentation. Its Epoch description is “Time, beginning of interval”; this label alone does not supersede the light-travel convention.
- SPDF's [May 2025 announcement](https://spdf.gsfc.nasa.gov/news_announcements.html) says the hourly products are made from HelioWeb ASCII orbit data. The [HelioWeb landing page](https://omniweb.gsfc.nasa.gov/coho/helios/heli.html) says its original trajectories come from Horizons. Shared upstream service is therefore documented, although identical trajectory solution/version and processing are not established.
- JPL's [Horizons API documentation](https://ssd-api.jpl.nasa.gov/doc/horizons.html) distinguishes `VEC_CORR=NONE` geometric states from light-time-corrected states, and separately specifies time scales and reference frames.

**Required revision:** retain the fit; cite the documented Earth light-travel convention as support for a convention mismatch; distinguish that documented fact from the unverified attribution of every measured residual. Replace categorical clearance with “no Mother Earth position defect demonstrated by this comparison; exact reconciliation remains unverified.” Narrow the rotation conclusion to a constant longitude offset. Keep existing page wording unchanged for now; no empirical nine-minute correction to the catalogue, page or B matching. Preserve the frozen source catalogue and put the new documentation interpretation in research/assessment records.

The COHO 5.1–12.9 minute summary is not emitted by the supplied script or saved output. Either provide its reproducible calculation from retained inputs, or omit those extra numerical claims. No new acquisition is needed.

## R2 — make WP3 budgets and release scope explicit

The proposed “supporting-module delta ≤1,500 B” has no named base or unambiguous file set. The released viewer already uses +2,176 B of a 2,200 B supporting-module allowance, leaving 24 B. That previous allowance cannot silently become another 1,500 B. `sun-tiles.js` is separately 13,308/14,000 B; growth there needs accounting too.

**Required revision:** specify the exact base commit, module set and measurement rule; state whether 1,500 B is additional growth from current main or a replacement total, and identify the resulting proposed caps for Chad. Preserve unrelated caps and `craft.js` +0. Budget host growth separately and report resulting absolute sizes. A new cap is an owner decision, not established by this review.

WP3 currently names only `sunglobe.js` and `sun-tiles.js`, while the accepted release procedure also needs `sun.html` cache-key and SRI/bootstrap updates for any changed pinned host. Name that release wiring explicitly, preserve `?design=full` and startup fallback, and carry the old-cache/fresh-cache checks that caught the previous stale-module composition. Reconcile the acceptance statement about “only named files” with these necessary served changes and new release pin files. This requires no build to assess.

## R3 — specify pause eligibility, expiry ordering and meaningful controls

Pausing when hidden is a useful Sun-only improvement. However, “resume on any control use” can override hidden-stage, offscreen or hidden-document conditions, and saying the age timer keeps running cannot guarantee background timers execute on schedule. The current module already rechecks age on foreground events; the pause change must preserve that protection before visible rendering resumes.

**Required revision:**

1. Define one eligibility rule combining document visibility, actual viewer-stage visibility and viewport intersection. Startup, late library readiness, observer callbacks, controls and resize must obey it. Specify safe behavior if visibility APIs are unavailable and during startup/fallback.
2. On return, revalidate the Recent picture against the existing clock, remove expired content and update words/state, resize, then resume visible drawing. No expired Recent image may reappear because a background timer was delayed. Rendering suspension must not suspend data freshness logic.
3. Define a settled measurement window for the ≤2 frames/2 seconds criterion, and measure reveal latency using a running external/page clock rather than a paused renderer's own frame count. Separate emulated hidden-document tests from genuine background/browser lifecycle coverage.
4. Require repeated hide/reveal and scroll-away/return cycles, late initialization while hidden, expiry across a time jump while paused with delayed timers, correct first visible content and size, controls, and full-page/startup fallback. Include deliberate breaks for no pause, no resume and resume-before-expiry-revalidation; use existing relevant focus/cache/WISPR and drawing checks with attribution.

The proposed scope pauses hidden/offscreen rendering. It does not yet promise to stop the loop while the visible globe is static; name that narrower delivered behavior honestly. No Moon implementation change is needed.

## Small record clarifications

- K1 supports “no reply or replacement bounce found in Claude's searches,” not proof that none exists anywhere. Keep the search scope/result-list limitation; no repeated mailbox search is necessary solely for this wording.
- `_probe()` returns live globe/uniform references, not immutable snapshots. Keeping this test aid is reasonable, but describe it accurately. No new security concern or removal requirement is inferred.
- Preserve the old S14b evidence gap historically; after the repaired suite's Sun blocks pass, add the new dated result. One later run cannot establish continuous coverage since the viewer release.
- WP4 is a bounded device smoke checklist, not broad accessibility, compatibility or GPU-performance certification. A failed check needs an accessible record of steps and outcome; a screenshot alone cannot establish a screen-reader result. Its 20–30 minute duration is an estimate, subject to Chad's availability.

## Recommendations on E1–E7

These are recommendations, not Chad's decisions or build approval.

| Decision | Recommendation |
|---|---|
| E1 | **(b)** B to blocked backlog outside the programme, preserving prototype/private assets and all use/publication gates. A reply prompts Chad's decision; no automatic restart or follow-up. This closes programme scope, not B's implementation. |
| E2 | **(a)** Sun-only hidden/offscreen pausing, after the revised contract and repaired drawing checks. Moon stays a separate decision. |
| E3 | **(a)** Keep Recent prefetch as released for this work. Preserve its measured cost and prior owner acceptance. |
| E4 | **(a)+(c)** Research/records plus the primary documentation above. Keep live wording and data unchanged; do not claim exact reconciliation. |
| E5 | **(a)** Keep `_probe()` with accurate live-reference wording. |
| E6 | **(a)** Offer the bounded device smoke after the final candidate, at a time Chad chooses. If unavailable, record explicit deferral rather than treating access to devices as availability. |
| E7 | **Fuller**, in order records → harness → Sun pausing → device smoke → programme close-out, subject to findings and Chad's decisions. No automatic close-out on a failure. |

Next: file this review and evidence unchanged, revise the assessment for R1–R3, return the exact revised head and packet for focused recheck, then HOLD. No build, merge, deployment, acquisition or provider contact; B prototype, C1 and Unified Workspace stay untouched.
