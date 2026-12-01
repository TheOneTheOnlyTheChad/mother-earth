# Sun additions A + C: release record

1 Dec 2026 · Claude · records only. Times are UTC clock readings or labelled commit times. SAST = UTC + 2.

The first two Sun additions are live and verified as one combined release:
- **A:** the radial proton temperature chart, and the fix that makes the selected-hour highlight show on the Parker charts.
- **C:** the dated WISPR still, "What Parker saw".

**B (IS☉IS) is excluded.** It stays private; its use enquiry is recorded in §5. **The overall Sun close-out is still held** until B has a disposition.

## 1. Identities (they match)

| | Commit |
|---|---|
| Reviewed: GPT round 2 recheck PASS for A `752eb0c` and C, `reviews/2026-12-01-sun-additions-ac-r2-release-recheck-gpt.md`, sha `05c6c1c8…4d8e` | `bd81e5453e026dd1b1ee4b0279ef7721687128bf` |
| Approved: Chad's own line, §2 | `bd81e5453e026dd1b1ee4b0279ef7721687128bf` |
| Merged | `c9c565a910539006de0768cce1699b747e91ef91`. `--no-ff`, parents `684f03f` + `bd81e54`. **Its tree equals the candidate's tree.** Push completed at 02:23:29 UTC (read just after the push). |
| Main before | `684f03f298b3d52f51d00bd087e15acfaa9d04e2`, rechecked against the remote immediately before the merge |
| Contains | A candidate `752eb0c` (TP_MAIN `7f2f1b6`) and WI_MAIN `c6a3251` |
| Deployed (GitHub Pages from `main`) | Merge `c9c565a`. Later commits are records only: `7a5cd07` (GPT's recheck and verifier, filed unchanged), `b458855` (release records), `a85b761` (close-out records, GPT's live check), `1d35856` (review-log archive), `e088f13` (handover) and the commit that last changed this file. **No page file changed after the merge** (checked with `git diff --name-only c9c565a` at each push). |

## 2. Owner decision

> "Approve: release the radial proton temperature chart, selected-hour cursor fix and dated WISPR still from sun-wispr-rc at bd81e5453e026dd1b1ee4b0279ef7721687128bf to main, page only; no hub deployment."

The route is GPT's recommendation of one combined release, since C contains the corrected A. It was not deployed twice. A's separate 68-path target was not used.

## 3. Served-file checks against the reviewed manifest

- **Manifest first.** `reviews/evidence/2026-11-30-sun-wispr-manifest.json` was fetched from the live site at 02:26:58 UTC.
  - HTTP 200, 10,729 B.
  - sha256 `be759658fbcbeefcd1e37ed9cbcf509d0e6ed383fdf2ae59072934a127cb4692`, equal to the reviewed manifest.
- **GPT's pinned verifier.** `reviews/2026-12-01-sun-additions-ac-live-verify-bd81e54.js`, sha `dc72771d…c9f9`, equal to the Mac original.
  - Its bytes were fetched from the live site and their sha was checked in the page.
  - It was run unchanged with its default target C (71 paths).
- **Run 1, 02:28:11–02:28:37 UTC: 71/71.** No failures.
  - The full report was read in the browser pane.
  - A page reload cleared it before its bytes were hashed, so it is not filed byte-for-byte. It is recorded in the evidence summary.
- **Run 2 (settled), 02:30:17–02:30:42 UTC: 71/71.** No failures.
  - Report: `reviews/evidence/2026-12-01-sun-additions-ac-live-verify-run2.json`, sha256 `472bd68c…a091`.
  - Neither the workspace nor the Mac VM can reach github.io, so the file was rebuilt from the verifier's own expected table and the run's timestamps.
  - Its sha equals the sha of `JSON.stringify(report)` computed in the page, so it is the live report byte-for-byte.
- **Summary:** `reviews/evidence/2026-12-01-sun-additions-ac-live-verification.json`.
- **Close-out check** (02:56:29–02:56:33 UTC, after the page settled): live manifest fetched first, HTTP 200, 10,729 B, sha `be759658…4692` equal; then each of its 71 paths with no-store: **71/71 status 200 with bytes and sha equal**. Hub `collector_version` 0.6.25.
- **GPT's independent live check** (`reviews/2026-12-01-sun-additions-ac-independent-live-check-gpt.md`, sha `fd09adf6…f608`, PASS, no rollback recommended):
  - The same unchanged verifier, run in Chrome: **71/71** at 04:43:26.987–04:43:52.567 SAST (02:43 UTC).
  - GPT confirmed the merge tree equals `bd81e54`, and that all 71 served blobs are unchanged through main `b458855`.
  - GPT inspected the WISPR still by eye on desktop Chrome: the image, north arrow, "Sun (off the edge)" label and caption are readable.

## 4. Live functional checks (about 02:29 UTC, fresh load)

- **Cache keys:** `sunref.css?v=202612302200`, `parkerdata.js?v=202612302101`, `wisprstill.js?v=202612302200`.
- **Parker, stop 75 (22 Dec 12:00–13:00):**
  - **All four chart highlights are displayed**, checked by attribute and computed display.
  - The reading includes "Radial proton temperature: 182,754 K — published hourly value; temperature's within-hour support not verified".
  - The temperature chart's status at that hour is `q`, and its note is present.
  - After a current-position (hub) selection, **all four highlights are hidden**, and the words say the measurements are not attached to it.
- **WISPR:**
  - Lazy-loaded on scroll, ready. The state reads "A dated view from Parker: 24 Dec 2024, 11:50:47 UTC".
  - The figure is shown at 960 × 1024, and the temporary image URL has been released.
  - North arrow at −9.62°, with the "◀ Sun (off the edge)" marker.
  - The caption carries the mid-exposure time and the NASA/NRL/JHUAPL credit.
  - Moving the hourly slider to stop 300 leaves the panel's HTML unchanged.
- **Globe:** switching Reference → Recent → Reference works, and the Reference words return.
- **Hub:** untouched. `/status` reads `collector_version` "0.6.25".

**Not done this pass:**
- No screenshot by Claude (pane hidden). GPT has since judged the still readable by eye on desktop Chrome; no screenshot is filed.
- No phone, Safari or screen-reader check.
- The spacecraft-drawing suite was not rerun on C's tree, as recorded at the candidate.

**Rollback:** `git revert -m 1 c9c565a910539006de0768cce1699b747e91ef91`. It needs Chad's authority. Reverting also brings back the hidden-highlight bug of the first Sun release.

## 5. B (IS☉IS) enquiry: corrected record

Corrected 1 Dec from GPT's independent live check (`reviews/2026-12-01-sun-additions-ac-independent-live-check-gpt.md`), which read the Gmail Sent messages' To, Date and Subject headers. This replaces an earlier version of this section that recorded the replacement as sent 1 Dec to `cjjoyce@princeton.edu` and flagged an address discrepancy; that discrepancy is resolved.

| Message | Recipient | Sent (SAST) | Status |
|---|---|---|---|
| Original enquiry | `cjjoyce@princeton.edu` (Colin Joyce, the contact on the IS☉IS terms page) | 30 Nov 2026, 19:36:30 | **Bounced ("User unknown"): delivery failed** |
| Replacement enquiry | `dmccomas@princeton.edu` (Prof. David McComas, IS☉IS PI) | 30 Nov 2026, 22:18:21 | Sent; no reply recorded |

Both carry the subject "IS☉IS hourly proton data — small chart and derived JSON on a personal site". The earlier "sent; reply pending" wording for the first message is withdrawn. Sent status is not proof of delivery or permission. **B stays private**: no IS☉IS numbers in any public commit or on the live site.

## 6. Carried, not resolved

- **C:** equivalence of the pinned NASA SDAC file to NRL's current release is **unverified**. The still is a fixed dated picture, never "latest".
- **A:** the provider states neither its conversion constant nor its record-selection rule. Four sampled hours agree with averaging per-record temperatures, which is consistent but not proof. The 97-row gap cause is still not established.
- **Test evidence:** the clean-tree guard belongs to the outer test runner, not to the individual suite scripts, and GPT has not independently tested that it rejects a dirty tree. The runners and their summaries are filed in `reviews/evidence/2026-12-01-sun-additions-ac-runners/`. The two dropped WISPR mutations are not claimed as coverage.
- **Earlier limits:** the first Sun release's limits stand (`reviews/2026-11-30-sun-release-record.md` §4). So do the real-phone, Safari, screen-reader, hardware-graphics and idle-rendering limits.
