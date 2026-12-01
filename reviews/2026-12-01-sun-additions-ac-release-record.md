# Sun additions A + C: release record

1 Dec 2026 · Claude · records only. Times are UTC clock readings or labelled commit times. SAST = UTC + 2.

The first two Sun additions are live and verified as one combined release:
- **A:** the radial proton temperature chart, and the fix that makes the selected-hour highlight show on the Parker charts.
- **C:** the dated WISPR still, "What Parker saw".

**B (IS☉IS) is excluded.** It stays private, and its use enquiry is corrected in §5. **The overall Sun close-out is still held** until B has a disposition.

## 1. Identities (they match)

| | Commit |
|---|---|
| Reviewed: GPT round 2 recheck PASS for A `752eb0c` and C, `reviews/2026-12-01-sun-additions-ac-r2-release-recheck-gpt.md`, sha `05c6c1c8…4d8e` | `bd81e5453e026dd1b1ee4b0279ef7721687128bf` |
| Approved: Chad's own line, §2 | `bd81e5453e026dd1b1ee4b0279ef7721687128bf` |
| Merged | `c9c565a910539006de0768cce1699b747e91ef91`. `--no-ff`, parents `684f03f` + `bd81e54`. **Its tree equals the candidate's tree.** Push completed at 02:23:29 UTC (read just after the push). |
| Main before | `684f03f298b3d52f51d00bd087e15acfaa9d04e2`, rechecked against the remote immediately before the merge |
| Contains | A candidate `752eb0c` (TP_MAIN `7f2f1b6`) and WI_MAIN `c6a3251` |
| Deployed (GitHub Pages from `main`) | Merge `c9c565a`. Later commits are records only: `7a5cd07` (GPT's recheck and verifier, filed unchanged) and this records commit. **No page file changed after the merge.** |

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
- No screenshot. The pane was hidden, so the still's readability was not judged by eye here; the reviewed candidate screenshots stand.
- No phone, Safari or screen-reader check.
- The spacecraft-drawing suite was not rerun on C's tree, as recorded at the candidate.

**Rollback:** `git revert -m 1 c9c565a910539006de0768cce1699b747e91ef91`. It needs Chad's authority. Reverting also brings back the hidden-highlight bug of the first Sun release.

## 5. B (IS☉IS) enquiry: corrected record

- The first enquiry **bounced ("User unknown")**. That is failed delivery, not a message awaiting a reply. The earlier "sent; reply pending" wording is withdrawn and is not evidence of delivery or permission.
- **Chad, 1 Dec:** another contact was found, and a replacement with the same details as the first was sent to `cjjoyce@princeton.edu`. No reply yet.
- **Unresolved discrepancy:** GPT's recheck names `cjjoyce@princeton.edu` as the address that bounced, and says David McComas's address was supplied afterwards. Chad's message names the same address for the replacement. Which address bounced and which received the replacement is **to be confirmed by Chad**.
- No permission is inferred from sending or from silence. B stays private: no IS☉IS numbers in any public commit or on the live site.

## 6. Carried, not resolved

- **C:** equivalence of the pinned NASA SDAC file to NRL's current release is **unverified**. The still is a fixed dated picture, never "latest".
- **A:** the provider states neither its conversion constant nor its record-selection rule. Four sampled hours agree with averaging per-record temperatures, which is consistent but not proof. The 97-row gap cause is still not established.
- **Test evidence:** the clean-tree guard belongs to the outer test runner, not to the individual suite scripts, and GPT has not independently tested that it rejects a dirty tree. The two dropped WISPR mutations are not claimed as coverage.
- **Earlier limits:** the first Sun release's limits stand (`reviews/2026-11-30-sun-release-record.md` §4). So do the real-phone, Safari, screen-reader, hardware-graphics and idle-rendering limits.
