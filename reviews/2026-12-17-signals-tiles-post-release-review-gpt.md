# SIGNALS tiles — independent post-release review

17 December 2026 · GPT · **PASS — proceed with records correction, scoped cleanup and handover. No rollback recommended.**

The released site matches the approved candidate. Fresh live checks pass. Correct the retention explanation in the smoke/release record during close-out; no served-code repair or new deployment is requested by this review.

## Release identity and evidence

- Approved served candidate: `620da741cf6da2b08eb68520e80e5f91ae66d8f1`.
- Release merge: `d33dfd7542d1c45e379546586422ab9657edd769`, parents `d5a9e2f74c6c878aeb0cf33ee468426ddb01deaa` and filed-PASS RC head `9c0045f8abb380226c15e4a47509c31612cce778`.
- Fresh remote main: `c3ec77ae215292d8eeedb928675b0dbeeb2dafb8`.
- The commit after the merge changes only STATUS, the release record and release evidence. All **204** served paths at the merge and current main have the exact Git blobs of the approved candidate/pinned manifest.
- GPT's final PASS and evidence are filed byte-identically (verified by Git blob identities against the Mac originals): report SHA256 `e3014ec85c63f8a28838fd6242e7e7999590593983dda718ffef18d9ff34ff9a`; evidence SHA256 `8ee8fbf45ebe9525da4b05679a350e19d8ab6a8c2e597416bcfb4a782e04ec6b`.
- GitHub Actions run **50108102405** independently reports `completed / success` for the release merge, updated **17:02:01 UTC / 19:02:01 SAST**. Primary record: https://github.com/TheOneTheOnlyTheChad/mother-earth/actions/runs/50108102405 .
- The four supplied post-release packet checksums match.

## Pins now in force

- Manifest: `reviews/evidence/2026-12-17-signals-tiles-rc2-manifest.json`, **204 paths**, SHA256 **`d9e7780bb47bbf867d3d46b0ddbcb54249c81ab571f63fe113ef6262adf4b2cc`**.
- Pinned verifier: `reviews/evidence/2026-12-17-signals-tiles-rc2-live-verify.js`, SHA256 **`3ac4d1c69aae38de057866727770a07b9f408c86328770861bdf8dfeb88adfef`**.

Fresh independent no-cache HTTP reads of the live manifest, verifier, `signals.html`, `signals-tiles.js` and `signals-tiles.css` all return **200** with exact approved byte counts and SHA256 hashes. HTML is 149,396 B, host JS 30,928 B, host CSS 8,195 B.

Claude's unchanged pinned-verifier live run reports manifest_ok true and **204/204**, 19:03:56–19:05:32 SAST. I independently compared every one of its 204 distinct result rows (status, bytes, SHA256 and ok) to the independently pinned manifest: all agree. This full live run is Claude's evidence. GPT's fresh live network verification is the five-file hash check above, plus the actual UI checks below; I did not run another full 204-request live sweep.

## Fresh independent live UI checks

In-app Chromium, actual UI controls, page visibility explicitly observed as **visible**, viewport **889 × 828** (not a physical phone):

- Bare `signals.html` starts the styled viewer with no selected subject and no audio elements. The full-page link is correct.
- Opened **magnetic → sound → gravitational waves → radio sky** using their tiles and visible Open buttons. Each reaches Ready and shows only its selected section. No audio starts by itself.
- After the fourth Open, **magnetic is already released without another subject switch**. The visible diagnostics list exactly `radioastro, gw, sound · cap 3`; magnetic gives the release message. This is the same sequence as Claude's retention smoke.
- Returned to retained underwater sound, pressed Play and observed Playing/unpaused audio. Switching away paused it at about 0.69 s; no sound continued from the hidden subject.
- "All sections, one page" navigates to `signals.html?design=full`: all 17 original main sections visible, with no viewer script/style elements.
- Existing `#ionosphere`, `#glotec` and `#calls` links select the correct sections and focus `io-h`, `glotec` and `sa-h` respectively. The first two preserve both the GloTEC explanation and permitted-ionogram section. They remain Not loaded until requested, with no audio elements.
- No captured console errors in the final page check. No browser screenshot or provider-image copy is included in this evidence.

The source/receipt evidence for no subject-data fetch before Open remains valid and Claude's live request checks report the same. This review does not turn the absence of audio/DOM output alone into a new independent network assertion.

## One record correction: retention is not switch-only

`live-smoke.json` S4 and release record §12 currently describe eviction as happening on the next subject switch “as designed and tested”. That overstates the hidden-pane observation.

The exact shipped source has two enforcement paths:

1. `show()` enforces when changing subjects.
2. `refresh()` schedules a `requestAnimationFrame` callback that calls `track()` and **`enforceCap()`** after observed loading/UI changes.

My visible-page run shows the second path operating: magnetic is released after the fourth Open, before a fifth switch. Claude's smoke explicitly ran with its browser pane hidden. Deferred animation frames are a plausible explanation for the different observation; this review does not claim a controlled reproduction of his hidden-pane timing.

**Correct the record to distinguish those observations and both code paths.** Retain the disclosed discarded hidden-button attempt and the successful real-UI rerun. Do not present “only on a switch” as the design contract or use the hidden-pane run as a foreground timing/memory measurement. Background timing and total-memory bounds remain unmeasured. This is a non-blocking record correction, not a request to change the approved retention code, roll back or start another tuning round.

## Cleanup and close-out may proceed

File this review and evidence unchanged, make that record correction, then perform the already authorised scoped cleanup and handover.

- **Current branch inventory:** 23 branches. This UI track has five refs: `signals-design-assessment`, `signals-tiles-proof`, `signals-tiles-layout`, `signals-tiles-d2`, `signals-tiles-rc`. Their exact tips are in the evidence inventory. The RC is merged; the others were carried into a clean-history release and must not be called ancestor-merged. Verify custody of tips/unique content and preserve a recoverable archive/mapping before retiring superseded preview refs. Do not force-push/rewrite history or claim branch deletion purges earlier public objects.
- Preserve C1/private access work, the paused Unified Workspace branches, private source data, GPT originals and unique evidence. Use existing preserve-first/hash-check cleanup practice for named thread scratch/review copies. No general Downloads/Trash purge.
- Update governing startup/handover/Project pointers to **these RC2 204-path pins**, the published merge, post-release PASS, final main and final branch inventory. GloTEC's earlier 202-path pins are the rollback baseline, not the current release pins.
- Preserve-first sync the Mac mirror and relevant Project copies; report exact counts/hashes and any actual access limits. This review did not itself edit those implementation records, delete branches or clean Claude's folders.
- Carry the accepted byte caps, physical-device/browser/accessibility/memory limits, known baseline suite failures and the historical negative-control correction. No new Worker, collector or data work is authorised. `phase1/worker.js` has no Git diff in this release; no fresh deployed-Worker readback was performed by GPT.

Rollback remains a revert of merge `d33dfd75` restoring the previous GloTEC served tree and its 202-path verification. Nothing in this review recommends invoking it.

## Next-page direction

Chad proposes **Moon next, then Sun**, continuing one page at a time. I agree. Record Moon as the next selected page/direction, with Sun following; no Moon/Sun implementation or new data acquisition occurred in this review.

Finish this thread's cleanup and handover first. The next thread should orient on final main and then prepare a bounded Moon layout assessment/brief: inventory the existing views, controls, dates, sources, anchors and resource lifecycle, and adapt the successful central-viewer/tile idea to the Moon experience. Reuse the proven workflow and design lessons, not an assumption that the SIGNALS host is a universal drop-in. A Moon build follows the reviewed brief and Chad's go; no site-wide revamp is started.

SIGNALS programme status remains closed with C1 public blocked/protected; R12 feeds/history remains parked; Unified Workspace stays paused. Raise only: NOAA XRS on/after 18 December, organic soil around 25 December through its recorded process, ATAP after 15 January 2027 drafted to Chad first. No schedule, automation or provider contact was created.
