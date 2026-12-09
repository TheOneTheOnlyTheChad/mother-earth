# SIGNALS F1 `signals-polish` release record, 9 Dec 2026

9 Dec 2026 · Claude. Operational times are SAST (UTC + 2) unless marked.

## 1. Approval and review
- **Chad's own line (9 Dec):** "Approve: merge and release `signals-polish-rc` at RC head `a4609e4dc45d9c2078c0b0f9cdee09ebc7011741`, manifest payload candidate `755b37f873b1db71a96e8ea77d5c498b059f976f`, with the served bytes and manifest reviewed by GPT. File GPT's final review and evidence unchanged, then complete the pinned live verification and focused smoke."
- **GPT final RC review: PASS, filed unchanged.**
  - `reviews/2026-12-08-signals-polish-rc-final-review-gpt.md`: 7,726 B, sha256 `e9273b569aaa3479c6c63430d65ca57c315a8ed2d6b00cf3bc8129400e9770bc`.
  - Zip `reviews/evidence/2026-12-08-signals-polish-rc-final-review-gpt/SIGNALS-POLISH-RC-FINAL-REVIEW-EVIDENCE-2026-12-08.zip`: 124,220 B, sha256 `457ac928c9f29409c12721c46fbbb3dcfcc7fff829110639d9a863abd64ff878`.
  - Both equal GPT's originals in `~/Documents/ChatGPT/Mother Earth/` (left untouched).

## 2. Release
| | |
|---|---|
| Identities before merge | main `3d3c78d73fae0cc5fdc00cf67b6ffa9f7e930d5d`; `signals-polish-rc` `a4609e4dc45d9c2078c0b0f9cdee09ebc7011741` (`git ls-remote`, 03:44:47 SAST) |
| **Merge** | **`b76cf9c1b5c4123876c3a990c8da89b16e4c2297`** (commit time 01:45:03 UTC); parents `3d3c78d`, `a4609e4`; **tree = RC head's tree** |
| Push | returned 03:45:09 SAST; `git ls-remote origin main` = `b76cf9c` |
| Served bytes after merge | `signals.html` `f612e74d…a693`, `signals-seismic.js` `b387493d…8e5b`, `signals-schumann.js` `e6c16ea5…499f`: equal to the reviewed payload |
| Pages | the "pages build and deployment" run for `b76cf9c` completed successfully at 01:47:49 UTC (03:47:49 SAST) |
| Scope | page only; no hub, REGISTER, ionosphere, overview or Sources change |
| **Rollback** | **`git revert -m 1 b76cf9c`** (Chad's authority). It returns the served files to `3d3c78d` and the 162-path ionosphere manifest `756b72ab…a965`. |

**Disclosed:** the first merge attempt passed its message on stdin, which `git merge -F -` did not read. That attempt made no commit and pushed nothing (main stayed `3d3c78d`). The merge was then made with the message from a file.

## 3. Live verification (Claude, browser pane)
- **Pins:** manifest `reviews/evidence/2026-12-08-signals-polish-rc-manifest.json` served 200, 26,745 B, sha256 `30138af2…e2b8`; verifier served 200, 20,609 B, sha256 `a186c7bb…af44`. Both equal their pins, checked before the run.
- **Result:** verifier run unchanged, detached. **`manifest_ok` true, 162/162, candidate `755b37f`, 03:48:14–03:49:10 SAST on 9 Dec.**
- **Earlier fetch:** one fetch at about 03:46, before the build finished, got the Pages 404 page for both files. The verifier was not run on it.
- **Now in force:** the 162-path manifest `30138af2…e2b8` with verifier `a186c7bb…af44`. They supersede the ionosphere manifest `756b72ab…a965`, which stays as its release record.

## 4. Focused live smoke (real clicks in the pane)
- **F1b, Schumann at 390 px:** checked on the live module `?v=202612081900` with IBM Plex Mono loaded.
  - The caption shows on two lines, "February 2023, source UT labels" / "(day ticks at 00:00)".
  - It sits inside the chart (left 97.18 px, right 55.42 px, bottom 1.15 px) and 1.91 px clear of all eleven day labels. There is no page overflow.
  - These match GPT's preview measurements.
- **F1a, seismic:** checked at the pane's desktop size on the live module `?v=202612081900`.
  - The full hour plays to its natural end, the status reads "Finished. Press Play to hear it again." and the loop stops.
  - Play again restarts it (currentTime 0.93 s, playing); Stop reads "Stopped.".
  - The P-wave excerpt plays to its natural end with the same Finished status; Play again reads "Playing the P-wave excerpt …"; Stop reads "Stopped.".
- **E14:** `hasPool` is true while the chart is shown, and false after leaving (synthetic `pagehide`, persisted), with the state idle.
- **Console:** no errors on the smoke page. The three 404s are from the earlier pre-deploy manifest loads.
- **Hub:** read only (GET `/status`): 200, version 0.6.25. No mutation.

Details: `reviews/evidence/2026-12-08-signals-polish-release/live-verify-and-smoke.txt`.

## 5. Private-material boundary at the RC head (now merged)
These runs were made after the RC records commit and before review, and are filed here unchanged:
- standalone `check-activated` against `3d3c78d` and `48ac68e`: pass, `pre_existing_in_base` identical to the activation RC;
- `signals-iono-activated` in local mode: 54 passed, with 0g and 0k failing as they do on main.

Private inputs were staged for the runs and then removed from the container. Files are in `reviews/evidence/2026-12-08-signals-polish-release/`.

## 6. Carried, as GPT ruled
- **Animals 13bf:** `signals-seismic.js` held to `9ccf1f4` is a narrow disclosed exception. The pin chain is not extended, and the suite is not called green.
- **Activation 0g/0k:** they stay visible. The three-path F1 scope audit replaced them for this release only.
- **Schumann `draw-failure-ready`:** one false pass under parallel load; it bites 3/3 isolated. Cause unestablished.
- **Untested:** Safari/iPhone, VoiceOver, real bfcache, slow networks, hardware audio timing. No GPT live smoke yet; that is optional.
- **Unchanged:** T1–T3, Chad's two privacy decisions, the eleven merged branches for Chad, and the other baseline exceptions.
- **Branches `signals-polish` and `signals-polish-rc`:** merged; they go on the deletion list at close-out.
