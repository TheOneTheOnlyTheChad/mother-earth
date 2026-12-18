# Sun viewer — post-release review

**Verdict: PASS. No rollback recommended.** 18 December 2026, SAST. Reviewer: GPT for Chad.

The released Sun viewer matches the approved candidate. Claude may proceed with the scoped Sun viewer records, branch retirement, cleanup and handover described below. This is a post-release review; it does not authorize a new production change or close the whole Sun programme.

## Identity and deployment

| Item | Exact identity |
|---|---|
| Approved served candidate | `31b8784345b0748c7f1baf30fe304e280113008e` |
| Final review filing head | `a447c7a58e6588d176cdeec9877c276f7871c8a5` |
| Release merge | `c92b39db1bcd5e061c19521126dd1da82d67be49` |
| Reviewed post-release main | `6caaf83e47e488d58223bf8f00167e5ed8b1ae74` |
| Manifest SHA-256 | `6800446f515242d50582b38038774eda22538c6bdea7ac83a3526750e6fbff0c` |
| Verifier SHA-256 | `76c58a2de0f3497dc3dbb7af03962b71d34325effda584d633c905aa2c97cb86` |

I checked that all 208 served Git blobs are identical at the candidate, release merge and post-release main. The merge parents are the previous main `8bfffe226cab505643e2e196088f78ed8c3b78b8` and the final filing head above. The filing head and the post-release commit change records only. My final RC review and its evidence zip were filed byte-identical to my originals. The supplied release packet's seven checksum entries pass, and its release record and raw reports match main.

Fresh GitHub API reads show both Pages runs completed successfully for the expected main commits:

- [50311082613](https://github.com/TheOneTheOnlyTheChad/mother-earth/actions/runs/50311082613): merge `c92b39db`, started 16:03:33 SAST, updated 16:05:31.
- [50312929961](https://github.com/TheOneTheOnlyTheChad/mother-earth/actions/runs/50312929961): records commit `6caaf83e`, started 16:13:44 SAST, updated 16:15:36.

These API times describe the workflow records, not a separate measurement of when every cache began serving the release.

## Live verification and preservation

Claude's saved verifier result reports **208/208, `manifest_ok: true`, no bad paths**, from 16:05:50 to 16:06:57 SAST. I parsed both saved serializations, checked that they represent the same object, reproduced their exact compact and indented JSON serialization, and audited every response row against the pinned manifest. All 208 paths are unique; each reports HTTP 200, the expected byte count and SHA-256, and a successful result.

The saved hashes match the page hashes recorded in Claude's smoke evidence:

- Compact: `551eef10f0271a9a337409d72f12c122a301893e6a3dafe0c8e3e10b09a76b9f`.
- Indented: `c9cea4a4e748203c80d3eac4f74c30632b70f996fc7d9ee1ff58a378128fe355`.

This preserves the actual-result object supplied by Claude, rather than reconstructing rows from expected manifest entries. The original in-page capture and page-side hashes are Claude's observations; I did not witness that capture and do not present the matching recorded hashes as independent attestation of it.

For a fresh independent live check, I fetched and hashed both live pin files first, then fetched the six Sun release paths: `sun.html`, `sun-tiles.js`, `sun-tiles.css`, `sunglobe.js`, `wisprstill.js` and `parkerdata.js`. Both pins and all six files match the approved bytes, with HTTP 200. The six-file check ran approximately 16:18:52–16:19:05 SAST. **This was a bounded six-path check, not a new 208-path live verifier run by GPT.**

## Independent live UI check

I used native Chrome with real clicks and key presses on the live site, approximately 16:19–16:21 SAST. The temporary review tab was closed afterwards. These observations are transcribed in the evidence; they are not a raw browser trace.

| Case | Observed result |
|---|---|
| Initial viewer | Six tiles, Reference picture selected, reference map shown; all three supporting script links use `v=202612181930`. |
| WISPR tile before Show | “Not loaded”, Show offered, image source unset. |
| Show with Enter | Focus moves to `ws-h` during loading and remains there after the dated 960 × 1024 still appears. |
| Current-time full-page link | After “View a dated example”, the link names 24 Dec 2024 12:00 UTC; one real slider step updates it to 12:10 before the link is touched, retaining `keep=1` and `design=full`. |
| Follow full-page link | Settles at 12:10, with released section order, no viewer host and no WISPR Show button. The initial asynchronous empty time was observed separately and was not credited as the settled result. |
| Full-page WISPR in foreground | Bringing the WISPR section into view loads the dated still without a Show button. |

The DOM checks establish displayed state, source assignment and focus. They do not independently establish network request counts. Claude's resource observations remain attributed to his smoke evidence. I did not repeat his no-history-entry instrumentation.

## N1 — small records clarification; no release hold

Keep the first full-page WISPR scroll attempt and the recovery in the record. The observation is that it did not load in the non-fronted tab and loaded after that tab was brought forward, without a reload. A background-tab rendering or observer-timing explanation is plausible, but the cause was not isolated. Wording such as “because the background tab was not drawing” should be qualified as an inference.

Suggested wording: “The first scroll-load attempt in a non-fronted tab did not load the still. Fronting the tab recovered it without reloading. This is consistent with browser lifecycle or observer timing; the cause was not isolated.” Keep the original raw evidence unchanged and add the qualification to the release record and handover.

My foreground test passed; I did not run a controlled background-tab experiment. This recovered observation does not justify a rollback or a new code change. Likewise, retain the interrupted repeated key input as an attempted action followed by successful single presses, rather than omitting it or treating it as a proven slider defect.

## Scope and carried limits

This review combines Git identity, deployment API records, the audit of Claude's complete saved live result, fresh bounded live hashes and independent native UI smoke checks. It does not rerun the cache, memory, deliberate-break or broad regression suites already assessed at RC. No performance, real-phone, Safari or screen-reader result is added. A narrow desktop browser panel demonstrates responsive order, not real-phone coverage.

All existing release limits remain carried, including the accepted phone tile position, recent-picture prefetch, idle rendering, and the precise limits of the retained-memory measurements. The prior RC cache evidence and coherent old-page cache window remain as recorded. The 2,200 B supporting-module cap remains accepted at +2,176 B; no new size concession is made here. No hub, Worker or settings work is authorized by this review.

## Cleanup and handover go

1. File this report and its evidence zip unchanged, checking their hashes. Add the N1 qualification to records while preserving the original raw evidence.
2. Retire only the completed Sun viewer assessment, preview and RC branches after checking their contents and preserving any unique history/evidence in a hashed, recoverable archive with a restore check. A squash candidate does not make the assessment and preview histories ancestors of main; lack of ancestry alone must not lose them.
3. Preserve `sun-isois-proto` and its deferred B / IS☉IS work, the C1 protections and the paused Unified Workspace branches. Do not treat this release as permission to delete unrelated branches or material.
4. Complete the agreed preserve-first Mac sync and lean Project records, remove only scoped redundant working material, and report the measured cleanup and final branch inventory. Keep the authoritative reviews and evidence recoverable.
5. Prepare the handover with exact final main and pins, this post-release PASS, release scope and remaining Sun work. The Sun viewer release can be marked closed once its records and cleanup are complete; the whole Sun programme remains open where its checklist still requires B disposition or other deferred work.

Carry the NOAA XRS recheck as due and requiring separate instruction; carry organic-soil and ATAP dates as already recorded. Do not start them, Timeline, or another feature during this close-out. Finish with HOLD for Chad's next instruction.

## Evidence package

`SUN-TILES-POST-RELEASE-REVIEW-EVIDENCE-2026-12-18.zip` contains this report, my identity/audit/live/UI/deployment notes and bounded live-check script, plus the supplied release packet unchanged. `SHA256SUMS` covers every payload member. The report and evidence were prepared in GPT's folder for unchanged filing by Claude and saved to Library. No production, branch retirement or implementation edit was performed by GPT in this review.
