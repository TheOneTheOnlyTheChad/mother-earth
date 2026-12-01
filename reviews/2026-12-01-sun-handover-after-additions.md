# Mother Earth: next-thread handover after the Sun additions release (next programme: Animals)

1 Dec 2026 · Claude · records only. Times: UTC clock readings or labelled commit times (SAST = UTC + 2). The main commit that carries this file is "this commit"; see `git log -1 -- reviews/2026-12-01-sun-handover-after-additions.md`. It supersedes `reviews/2026-11-30-sun-handover-after-release.md` and GPT's `reviews/2026-11-30-sun-additions-next-thread-handover-gpt.md` (both kept as history). Project copy: `claude/HANDOVER-SUN.md`.

**Bottom line:**
- **Sun additions A and C are live and verified** as one combined release: the radial proton temperature chart, the selected-hour highlight fix, and the dated WISPR still. The release is merge `c9c565a` of `bd81e54`.
- **Live checks, 71/71 four times:** Claude ×2, GPT ×1, and the close-out check at 02:56 UTC.
- **B (IS☉IS) stays private.** Its use enquiry has no reply recorded. **The overall Sun close-out stays held for B's disposition.**
- **The next programme is Animals.** The next thread only reads in, verifies and reports. It starts nothing until Chad says go.

## 1. Roles and talk style

- **Roles:**
  - **Chad** owns the project, chooses scope and approves production with his own "Approve: …" line naming the exact candidate commit.
  - **Claude** implements, tests and prepares candidates. It deploys only after that approval, verifies live and keeps the records.
  - **GPT** reviews independently and is spec partner. **GPT's suggested approval lines are never Chad's approval.**
- **Talk style:**
  - Call him "bro".
  - Bottom line first, then short sections.
  - Times he reads in SAST; science bin times in UTC, labelled.
  - No apologies or padding.
  - Say up front what needs him at the Mac, and warn before anything long.
  - He relays GPT's reviews and saves GPT's files in `~/Documents/ChatGPT/Mother Earth/`.
- **Records:**
  - Every time is a clock reading or a labelled commit time.
  - File GPT reviews unchanged in `reviews/`, with a sha256 check against the Mac copy.
  - Enquiry facts (recipient, sent time) come from the Sent headers, never from a relay.
  - Preserve before overwriting Mac copies (`_sync-preserved/<UTC>-<tag>/<path>`).
- **Housekeeping Chad wants done without asking:**
  - Delete merged branches after checking their tips are in main.
  - Clean up Mac and Project files that are safely retained elsewhere. He granted Mac delete permission again this session; it is per session in the tool.

## 2. Main, releases, live state and evidence

| | |
|---|---|
| Main at hand-over | **this commit** (records only). It follows `1d35856`, `a85b761`, `b458855` and `7a5cd07`, all records only. **Recheck with `git ls-remote origin main`.** |
| Release merge (A + C) | `c9c565a910539006de0768cce1699b747e91ef91`, `--no-ff`, parents `684f03f` + `bd81e54`; push completed 02:23:29 UTC. **Its tree equals candidate `bd81e5453e026dd1b1ee4b0279ef7721687128bf`**: reviewed = approved = merged = deployed. |
| Contains | A candidate `752eb0c351d94b65e6c40cfa7ac594789d64b624` (payload TP_MAIN `7f2f1b6`); C payload WI_MAIN `c6a3251` |
| Approval | Chad: "Approve: release the radial proton temperature chart, selected-hour cursor fix and dated WISPR still from sun-wispr-rc at bd81e5453e026dd1b1ee4b0279ef7721687128bf to main, page only; no hub deployment." **Used up by this release.** |
| GPT reviews | Round 2 recheck PASS: `reviews/2026-12-01-sun-additions-ac-r2-release-recheck-gpt.md` (`05c6c1c8…4d8e`). Independent live check PASS: `reviews/2026-12-01-sun-additions-ac-independent-live-check-gpt.md` (`fd09adf6…f608`). |
| Served comparison in force | `reviews/evidence/2026-11-30-sun-wispr-manifest.json`, **71 files**, sha256 `be759658fbcbeefcd1e37ed9cbcf509d0e6ed383fdf2ae59072934a127cb4692` |
| Pinned verifier | `reviews/2026-12-01-sun-additions-ac-live-verify-bd81e54.js`, sha256 `dc72771df70175278c7f3a598189cf438c87da9ab213103b5d16cbcfa75bc9f9`. Default target C (71); `globalThis.ME_SUN_VERIFY_TARGET='A'` selects 68. Run it unchanged in a browser tab on the live site. |
| Live checks | Manifest sha first, read 02:26:58 UTC. Then: Claude's verifier run 1, 02:28:11–02:28:37, **71/71**; run 2, 02:30:17–02:30:42, **71/71** (report filed byte-equal, `472bd68c…a091`); GPT's run, 04:43:26–04:43:52 SAST, **71/71**; close-out, 02:56:29–02:56:33 UTC, live manifest sha `be759658…` then each file, **71/71**. |
| Functional (live) | All four highlights show at stop 75 and hide after a hub selection. Temperature reads 182,754 K with the `q` wording. The WISPR still is dated 24 Dec 2024 11:50:47 UTC, arrow −9.62°, "◀ Sun (off the edge)", and independent of the slider. Reference/Recent switching works. GPT judged the still readable by eye (desktop Chrome). |
| Evidence | `reviews/evidence/2026-12-01-sun-additions-ac-live-verification.json`, `…-live-verify-run2.json`, `…-runners/` (final RC runners and summaries), `reviews/evidence/2026-12-01-sun-additions-review-logs.tgz` (96 review logs/diffs, `13cee91c…1677`) |
| Hub | **0.6.25, untouched** (`/status` read at 02:29 and 02:56 UTC, and by GPT) |
| Rollback | `git revert -m 1 c9c565a`, on Chad's authority, reviewed against later main. Reverting also brings back the hidden-highlight bug. |
| Release record | `reviews/2026-12-01-sun-additions-ac-release-record.md` |
| Earlier Sun release | merge `6e2e41a` of `9dac16c` (30 Nov); `reviews/2026-11-30-sun-release-record.md` |

## 3. Reading order for the next thread

1. `START-HERE.md`: §1 live line (top), the Sun pointer line "SUN ADDITIONS A + C RELEASED", standing rules, and the lessons (newest: 1 Dec, Sun additions).
2. `STATUS.md`, newest entries (1 Dec).
3. This file.
4. `docs/concepts/SUN-CHECKLIST.md` rev 2.
5. `reviews/2026-12-01-sun-additions-ac-release-record.md`.
6. **For the Animals start, only when Chad says go:**
   - Project `claude/HANDOVER-ANIMALS-WAITING.md` (the latest Animals note);
   - the memory file on Animals;
   - `docs/research/animals-source-audit/ENQUIRIES-ANIMALS.md`;
   - `docs/concepts/ANIMALS-ASSESSMENT-CARD-BUILD-BRIEF.md` and `…-PROPOSAL.md`, which are **on branch `animals-assessment-rc` (`ab1a223`), not on main** (Project copies under `claude/concepts/`);
   - parked branch `animals-prep` (`3760549`).
7. **Background on B, only if Chad raises it:**
   - `docs/concepts/SUN-ADDITIONS-B-PRIVATE-BUILD-PROPOSAL.md`;
   - `docs/concepts/SUN-ADDITIONS-ASSESSMENT.md` rev 2 §4;
   - branch `sun-isois-proto`;
   - the Mac's `_review/sun-additions-candidates/B-private/` and `_source-data/sun-additions-b/`.

## 4. Decisions and permissions in force

- **C input:** the pinned NASA SDAC copy (FITS `c076f062…2794`). "Equivalence to NRL's current release is unverified"; never call the still "latest". Further NRL listing attempts stopped (Chad, 30 Nov).
- **B presentation:** hour-level context is accepted for B's first public version, disclosed as such. Exact epoch positioning may follow later (Chad, 30 Nov).
- **B data:** IS☉IS numeric assets stay out of public commits and the live site. On branch `sun-isois-proto` only, `.gitignore` covers `assets/sun/isois/`, `sun-isois-preview.html` and `phase1/isois-private/`. **Main has no such entries and no B code**: re-check `.gitignore` before any B work lands on main.
- **B enquiry**, from Gmail Sent headers read by GPT on 1 Dec:
  - The original went to `cjjoyce@princeton.edu` on 30 Nov at 19:36:30 SAST and **bounced ("User unknown")**.
  - The replacement went to `dmccomas@princeton.edu` (Prof. David McComas, IS☉IS PI) on 30 Nov at 22:18:21 SAST. **No reply is recorded.** Sending is not delivery or permission.
- **Overall Sun close-out:** held for B's disposition (Chad, 30 Nov; GPT, 1 Dec).
- **Next programme: Animals** (Chad, 1 Dec). The earlier agreed order still applies: the assessment card first, then the IWC-only whale summary, then the control-centre tidy. Each item starts only on Chad's go.
- **Not authorised:** any build, merge, deployment, hub change, data download, broad test run, assessment or feature start without Chad's go. Production also needs his own Approve line.

## 5. Unresolved findings, verification gaps and testing limits (carried, not resolved)

- **A:**
  - The provider states neither its conversion constant nor its record-selection rule. Four sampled hours agree with averaging per-record temperatures (+0.11–0.13 %), which is consistent but not proof.
  - The 22 Dec 12:00 support is not verified (`q`).
  - The 97-row SPC gap cause is not established.
- **C:**
  - NRL current-release equivalence is unverified.
  - It is a fixed dated still; the clip was not pursued.
  - The SPASE link (hpde.io) was a parked domain page on 30 Nov and is not used.
- **B:**
  - The use question is unanswered.
  - The prototype is private.
  - B release brief work is outstanding: rebase onto current main, asset integrity pin, full row validation, synthetic edge-case tests, midpoint display precision.
- **Tests:**
  - The clean-tree guard is in the outer runners (`reviews/evidence/2026-12-01-sun-additions-ac-runners/`), not in the suites; GPT has not tested that it rejects a dirty tree.
  - The two dropped WISPR mutations (`late-reveal`, `keep-src`) are not claimed as coverage.
  - The spacecraft-drawing suite was not rerun on C's tree; its code is byte-identical.
- **From the first Sun release** (`reviews/2026-11-30-sun-release-record.md` §4):
  - reference-picture limits (one date per instrument, EUVI level 0.5, display normalisation, shift-only registration, about 5.4 % polar gap, plage 1489 unlocated);
  - a ~0.85° position-longitude offset against SPDF;
  - `SunGlobe._probe()` still in page code.
- **Platform:**
  - idle render pausing deferred;
  - no real-phone, Safari, screen-reader or hardware-GPU check.
- **Test debt:**
  - two stale Animals tamper definitions (`tl-script-edited`, `mh-sources-section-edited`);
  - the baseline exceptions in §8.

## 6. Checklist status (`docs/concepts/SUN-CHECKLIST.md` rev 2)

| Status | Items |
|---|---|
| Done | S0–S6 (first release); **S8 A** (live); **S10 C** (live) |
| Closed | S7 (Sky and Tides unchanged) |
| Remaining | **S9 B**: private prototype only, the use enquiry unanswered. **S11**: a B release needs the use answer, a B release brief, GPT review and Chad's Approve line. |
| Deferred | S12 idle pausing; S13 phone/Safari/screen-reader/GPU; S14 stale Animals tamper definitions |
| Carried | S14a clean-tree guard location; S14b spacecraft-drawing suite not rerun on C |
| Held | **S15 overall Sun close-out**, for B's disposition |

## 7. Access, tools and browser surfaces

**Chad's access paragraph, verbatim:**

> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

**Surfaces that worked this thread** (discover them again; many are deferred and load via ToolSearch):
- **Mac** (`mcp__remote-devices__*`):
  - Connected folders: `/Users/chadobie/Documents/Mother Earth` (mounted at `~/mnt/Documents--Mother Earth`), `/Users/chadobie/Documents/ChatGPT/Mother Earth` (GPT's folder, `~/mnt/ChatGPT--Mother Earth`; read only by convention) and `/Users/chadobie/Downloads`.
  - `device_bash` runs in a Linux VM. It can `git clone` from GitHub but **cannot reach github.io**.
  - `device_stage_files` and `device_commit_files` move files between the Mac and the container. `device_commit_files` re-encodes images, so ship them inside a tgz.
  - Delete permission is per session (`device_request_delete_permission`). The first folder-access request may be blocked once by the app's automatic check.
- **Browser pane** (`mcp__remote-devices__Claude_Browser__*`, the preferred browser):
  - GitHub is signed in. **Branch deletes work on the branches page** by clicking a row's "Delete branch" button from page script.
  - It reaches github.io, the hub, CDAWeb, SPDF, SDAC (`vso1.nascom.nasa.gov`), UNH and data.gov.
  - `wispr.nrl.navy.mil` is unreachable from Chad's network on every surface.
  - Pane downloads sometimes stall; Chad can save them from his own Chrome.
  - A page reload clears `window` state.
- **Chrome extension:** available; GPT used desktop Chrome. Check `list_connected_browsers` first.
- **Cloudflare:** the hub's `/status` is public. Cloudflare tools are deferred and were not needed.
- **Container:**
  - git push through the proxy works.
  - The proxy refuses `git push --delete`, `gh` API writes and the Pages builds API.
  - The container cannot reach github.io.
  - Run `git fetch --unshallow` before any Animals history check, and never `--depth` afterwards.
- **Project tool:** `claude/HANDOVER-SUN.md` (this file), `claude/concepts/SUN-CHECKLIST.md`, `claude/reviews/2026-12-01-sun-additions-ac-release-record.md` and `claude/reviews/2026-11-30-sun-release-record.md`. The repo copies are authoritative.
- **Real blockers:** none known.

## 8. Fresh-container test setup and baseline exceptions

Only needed if Chad asks for a test run.

- **Setup:**
  - `git clone https://github.com/TheOneTheOnlyTheChad/mother-earth.git`, then `git fetch --unshallow` if the clone is shallow.
  - `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`. Install globe.gl@2.45.0 and the Playwright deps into `/home/claude/spike`.
  - pip: sunpy[map] 7.0.3, reproject 0.21.0, astropy 8.0.3, scipy 1.18.1, cdflib 1.3.16 (`--break-system-packages`).
  - Serve the repo on 8899 (`skycraft-ui` hard-codes it). Other trees go on 8896/8895.
  - Stage retained inputs from the Mac `_source-data/`: `sun-reference-a` (to `/tmp/sunin`), `sun-parker-b` (the COHO CSV), `sun-additions-c` (WISPR FITS, to `/tmp/wispr`).
- **Sun suites (C tree results):**
  - `phase1/wispr-still-ui.test.cjs` 22, with 6 breaks;
  - `phase1/parker-data-ui.test.cjs` 52, with 13 breaks via `phase1/sunref/run_breaks.sh … parker`;
  - `phase1/sun-reference-ui.test.cjs` 120;
  - `phase1/sun-globe.test.cjs` 103;
  - `skycraft-ui` 77 (A tree);
  - builders: `python3 phase1/sunref/test_builders.py` 18 and `test_wispr_builder.py` 5;
  - `node phase1/moonsci/served_manifest.mjs --check` 71/71.
- **Animals:**
  - `phase1/animals-tab-ui.test.cjs`: 340 checks on main.
  - Pins SR_MAIN `ec0dfc6`, TP_MAIN `7f2f1b6` / TP_PARENT `684f03f`, WI_MAIN `c6a3251` / WI_PARENT `752eb0c`.
  - Needs full history.
- **Baseline exceptions (identical on main):**
  - `timeline-mixed-assets` 16/2;
  - `kept-ui` 18/3;
  - `ux-round1` 33/1;
  - `osmc-reliability-ui` 40/1;
  - `smoke-fixes` stops at its harness wait;
  - `tides-ui` T1a fails on any branch by design;
  - the two stale Animals tamper definitions.
  - Run `nature-context-ui` and `osmc-reliability-ui` alone.

## 9. Cleanup done at this close-out

- **Branches** (tips confirmed in main on full history first):
  - **Deleted on GitHub** via the branches page: `sun-wispr-rc` (`bd81e54`), `sun-temp-rc` (`752eb0c`), `sun-additions-assess` (`c93a889`).
  - **Kept** (unique commits, other workstreams or open work):
    - `sun-isois-proto` `9511538` (B private prototype, 5 ahead, code only, based on the old C preview);
    - `animals-assessment-rc` (22 ahead) and `animals-prep` (3);
    - `cape-town-public-proposal` (1) and `cape-town-station-rc` (10);
    - `earth-from-space-fixtures-rc` (7), `earth-from-space-rc` (73) and `earth-from-space-stage-d-docs-r2` (1);
    - `widths-preview-rc` (3).
- **Mac:**
  - **Downloads:** 10 files, **14,629,715 B** removed: 6 IS☉IS CDFs (including a "(1)" duplicate), 2 WISPR FITS, `ISOIS_Data_Glossary.pdf` and `hapi_info_…json`. Each was byte-identical to its retained copy in `_source-data/`.
  - **Downloads, kept:** `BLD Bailey Feb 2026 Tax comp SARS.pdf` (not project).
  - **`_review`:** **151 files, 6,117,978 B** removed; folder 8,392 KB → 1,960 KB.
    - 49 files were identical to git blobs.
    - 96 logs and diffs went into `reviews/evidence/2026-12-01-sun-additions-review-logs.tgz` (in git, checked per file before deletion).
    - 5 old packet archives were removed after confirming every member was covered by git, that archive or a kept file.
    - The temporary archive was removed once it was in git.
  - **`_review`, kept:**
    - `sun-additions-candidates/B-private/` (B numbers, private);
    - `sun-additions/` (assessment packet with B sample CSVs and the C stills);
    - all small `MESSAGE-FOR-GPT.md` and `SHA256SUMS` files.
  - **`_sync-preserved`:** nothing was identical to git; its 102 unique files are kept. This sync's 16 preserved old copies all matched earlier git blobs, so its preserve folder was pruned. An empty `_to_delete/` (only `.DS_Store`) was removed.
  - **Kept on purpose:** all of `_source-data` (including `sun-additions-b`, `sun-additions-c`, `sun-parker-b` and `sun-reference-a`, with CHECKPOINTS.md and SHA256SUMS), `_preserved`, `Claude outputs`, and GPT's folder (untouched).
- **Mac mirror:**
  - Synced from main `1d35856`, preserve-first: 2,403 tracked files (2,336 equal, 16 updated, 51 new); **0 mismatches after**.
  - This commit's own files are synced after it (see STATUS).
- **Project:**
  - Removed after reading: `claude/reviews/2026-11-30-sun-additions-next-thread-handover-gpt.md` and `claude/concepts/SUN-OPTIONAL-ADDITIONS-ASSESSMENT-BRIEF-2026-11-30.md`. Both are in the repo and the assessment they governed is complete.
  - `claude/HANDOVER-SUN.md` is replaced by this file. The checklist and new release record copies were updated.
  - Size: 1,526,540 B before (sizes after are in STATUS).
- **Container:** clones, worktrees, scratch and local servers removed at the end.

## 10. Next agreed action and its boundaries

1. **Read in:**
   - START-HERE, STATUS (newest), this file, then the checklist.
   - Establish main with `git ls-remote origin main` and a clean tree; unshallow if needed.
2. **Served-manifest check:**
   - Fetch the live `reviews/evidence/2026-11-30-sun-wispr-manifest.json` and confirm its sha is `be759658…4692`.
   - Then check its 71 files (status, bytes, sha), or run the pinned verifier unchanged from a tab on the live site.
   - Read the hub `/status` (expect 0.6.25).
3. **Access:** discover and check tools, deferred tools and browser surfaces. Say which work; name any session permission that genuinely needs renewing.
4. **Report to Chad when oriented**, in a few lines, then wait.
5. **Boundaries:**
   - No deploy, data download, broad test run, assessment or feature start just because a handover exists.
   - One item at a time, the next only on Chad's go.
   - B stays private.
   - The Sun close-out stays held until Chad decides B.
   - The next programme is Animals, and it starts only on his go.

## 11. Opening message for the next thread (copy and paste as one block)

```
Mother Earth, new thread. Next programme: Animals (start nothing until I say go).

Read START-HERE.md (top live line, the "SUN ADDITIONS A + C RELEASED" pointer, standing rules and lessons), then STATUS.md (newest first), then reviews/2026-12-01-sun-handover-after-additions.md (Project copy claude/HANDOVER-SUN.md), then docs/concepts/SUN-CHECKLIST.md rev 2. Also read my memory and search past chats so you know who I am and what we've built.

State: Sun additions A (radial proton temperature + visible selected-hour highlight) and C (dated WISPR still) are live: merge c9c565a of sun-wispr-rc at bd81e54, page only, hub 0.6.25 untouched. Served comparison in force: reviews/evidence/2026-11-30-sun-wispr-manifest.json (71 files, sha be759658…4692); pinned verifier reviews/2026-12-01-sun-additions-ac-live-verify-bd81e54.js (sha dc72771d…c9f9). Verified 71/71 four times. B (IS☉IS) stays private: first enquiry to cjjoyce@princeton.edu bounced; replacement to dmccomas@princeton.edu sent 30 Nov 22:18:21 SAST, no reply recorded. The overall Sun close-out is HELD for B.

First, and only this: establish current main (git ls-remote) and a clean tree; run the served-manifest check against the live site (manifest sha first, then the 71 files, or the pinned verifier unchanged); read the hub /status; discover and check your tools, deferred tools and browser surfaces; then report to me in a few lines when oriented and wait. Do not deploy, download data, run broad tests, or start an assessment or feature just because you got a handover. One item at a time, the next only on my go.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.
```
