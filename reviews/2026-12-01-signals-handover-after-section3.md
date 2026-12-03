# Mother Earth: next-thread handover after SIGNALS section 3 (next: section 4, Underwater sound)

1 Dec 2026 · Claude · records only. Times are UTC clock readings or labelled commit times (SAST = UTC + 2).

- **Location.** The main commit that carries this file is "this commit"; see `git log -1 -- reviews/2026-12-01-signals-handover-after-section3.md`.
- **Supersedes** `reviews/2026-12-01-sun-handover-after-additions.md`, which is kept as history. Its Sun facts still hold and are carried in §4–§5.
- **Project copy:** `claude/HANDOVER-SIGNALS.md`. It replaces `claude/HANDOVER-SUN.md`.

**Bottom line:**
- **SIGNALS section 3, Ocean swell, is live and verified.**
  - Release: merge `2dc0942` of candidate `c7a4016`, page only. The hub was not touched (0.6.25).
  - Live checks: **76/76** by Claude, **76/76** by GPT's independent live check, and **76/76** again at close-out.
  - GPT closed R1 and passed the live check. No rollback is recommended.
- **Next: section 4, Underwater sound, docs-only assessment, on Chad's go only.**
- **Also for the next thread: retry CDIP with Chad's VPN on (Chad, 1 Dec), on his go.** It is not a dependency.
- **Unchanged:**
  - Animals stays parked for the IUCN Red List 2026-2 update (3 Dec).
  - Sun B (IS☉IS) stays private, and the overall Sun close-out stays held for B.

## 1. Roles and talk style

- **Roles:**
  - **Chad** owns the project, chooses scope, and approves production with his own "Approve: …" line naming the exact candidate commit.
  - **Claude** implements, tests and prepares candidates. It deploys only after that approval, verifies live and keeps the records.
  - **GPT** reviews independently and is spec partner. **GPT's suggested approval lines are never Chad's approval.**
- **Talk style:**
  - Call him "bro".
  - Bottom line first, then short sections.
  - Times he reads in SAST; science bin times in UTC, labelled.
  - No apologies or padding.
  - Say up front what needs him at the Mac, and warn before anything long.
  - He is often on his phone away from the Mac. Tell him before any download that needs him there, and send blocked links so he can try them in his own Chrome.
  - He relays GPT's reviews; GPT's files are in `~/Documents/ChatGPT/Mother Earth/`.
- **Records:**
  - Every time is a clock reading or a labelled commit time.
  - File GPT reviews unchanged in `reviews/`, with a sha256 check against the Mac copy.
  - Preserve before overwriting Mac copies (`_sync-preserved/<UTC>-<tag>/<path>`).
  - Never rewrite history in a record; append the chronology instead.
- **Housekeeping Chad wants done without asking:**
  - Delete merged branches after their tips are confirmed in main on full history.
  - Clean up Mac and Project files that are safely retained elsewhere.
  - Mac delete permission is per session (`device_request_delete_permission`); it was granted this session.

## 2. Main, release, live state and evidence

| | |
|---|---|
| Main at hand-over | **this commit**, records only. It follows `a970b76` (release record), `64275bd` (records merge of `signals-ui` at `be9defb`) and `2dc0942` (release). **Recheck with `git ls-remote origin main`.** |
| Release merge | `2dc09429978f664e005905e04bbce3f10af22b94`, `--no-ff`, parents `c05744c` + `c7a4016`. Push completed 09:58:52 UTC. **Its tree `a5e2c7d7b16793caa795c20fe2b01301b434cbce` equals the candidate's tree**: reviewed = approved = merged = deployed. |
| Candidate | `c7a40168cdafd2a3ee74601ab77b4d00827c90e9`: payload `3c68a96` (SG_MAIN) plus the Animals maintenance commit |
| Approval | Chad: "I accept the carried limits recorded in the Signals RC packet. Approve: release SIGNALS section 3 (Ocean swell) from signals-ui at c7a40168cdafd2a3ee74601ab77b4d00827c90e9 to main, page only; no hub deployment." **Used up by this release.** |
| GPT reviews (all filed unchanged) | Step 1: `…-signals-step1-independent-review-gpt.md`, `…-step1-rev2-recheck-gpt.md`. Preview: `…-signals-ui-preview-review-gpt.md` (REVISE), `…-ui-r1r2-recheck-gpt.md` (PASS). Release: `…-signals-release-rc-review-gpt.md` (`d6828973…e498`, R1 only), **`…-signals-release-rc-r1-recheck-gpt.md` (`245f46dc…c17d`, PASS, R1 closed)**, **`…-signals-section3-independent-live-check-gpt.md` (`03daa5e2…5a54`, PASS)**. All are in `reviews/2026-12-01-*`. |
| Chronology | GPT's R1 PASS was saved on the Mac at 09:57:11 UTC (file time). It was relayed after the release. Chad approved without it in this thread (release record §2). |
| Served comparison in force | `reviews/evidence/2026-12-01-signals-manifest.json`: **76 files**, 11,477 B, sha256 `26265457cdea957f681a7fa7318111c61385fe3ca2493f906aff708b105aeb27` |
| Reviewed verifier | `reviews/2026-12-01-signals-live-verify.js`, sha256 `409f24fea7d8ffb60c676b44e90109b69e932983803a83f2d66e6bea4de90ac1`. Run it unchanged in a tab on the live site: fetch its bytes from the site, check the sha in the page, then evaluate those bytes. |
| Live checks | Claude 10:06:56–10:07:27 UTC: manifest gate true, 76/76 (`reviews/evidence/2026-12-01-signals-live-verify-run1.json`). GPT 12:19:40–12:20:19 SAST: 76/76. Close-out: see STATUS. |
| Functional (live) | Not loaded until asked. Default reading 19 Oct 19:10 UTC: Hm0 4.9 m, peak 12.9 s (0.0775 Hz), both computed. The 20 Oct 14:10 UTC half-hour shows Missing, with nothing filled in. The period axis keeps m²/Hz and says so. The Sources `#signals-swell` link works. All seven existing pages carry the Signals tab and Menu link; seven tabs fit at 588 px. |
| Hub | **0.6.25, untouched** (GPT read `/status` about 12:21 SAST; fires ok, ships degraded) |
| Rollback | `git revert -m 1 2dc0942`, on Chad's authority, reviewed against later main; then verify against `reviews/evidence/2026-11-30-sun-wispr-manifest.json` (71 files). |
| Release record | `reviews/2026-12-01-signals-release-record.md`: §7 carried items, §4a GPT's live check |
| Earlier live lines | START-HERE §1, from the Sun additions down |

## 3. Reading order for the next thread

1. **`START-HERE.md`:**
   - the §1 live line at the top;
   - the "SIGNALS SECTION 3 RELEASED" pointer;
   - standing rules;
   - the lessons, newest first (1 Dec, SIGNALS section 3).
2. **`STATUS.md`**, newest entries (1 Dec).
3. **This file.**
4. **`docs/concepts/SIGNALS-CHECKLIST.md` rev 1.**
5. **`reviews/2026-12-01-signals-release-record.md`.**
6. **For section 4, only when Chad says go:**
   - `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`, §4 (lines on Underwater sound), "Access audit", "Shared implementation contract" and "Chunk order";
   - GPT's live check §"Next in the master specification" (`reviews/2026-12-01-signals-section3-independent-live-check-gpt.md`), which lists what the assessment must establish;
   - `docs/concepts/SIGNALS-STEP1-ASSESSMENT-AND-PROPOSAL.md` rev 2: its audio-requirements notes and the §5.6 pattern.
7. **For the CDIP retry, only on Chad's go:** assessment rev 2 (CDIP section) and the release record §7.
8. **Background, only if raised:**
   - **Animals:** Project `claude/HANDOVER-ANIMALS-WAITING.md`, branches `animals-assessment-rc` (`dbc6c30`) and `animals-prep` (`3760549`).
   - **Sun B:** `reviews/2026-12-01-sun-handover-after-additions.md` §4–§5 and branch `sun-isois-proto` (`9511538`).

## 4. Decisions and permissions in force

- **SIGNALS (Chad, 1 Dec):**
  - SIGNALS is the active programme.
  - Each chunk follows the full path: assess → proposal → GPT → Chad's go → branch preview → GPT → RC → Chad's own Approve line → release → records. Passing one chunk approves no other.
  - Section 3 decisions D1–D9 are recorded in STATUS 1 Dec and the assessment §5.6.
- **Next (GPT's recommendation; Chad's own go still needed): section 4, Underwater sound.** A docs-only assessment of **one deployment and one short real hydrophone recording**. It must establish:
  - **Access.** Test NOAA's anonymous HTTPS object route first. Pin the exact small file, its deployment, time, channel, depth and identification.
  - **Rights.** Product-specific licence, public-repo and served-derivative rights, and credit. **An ONC registration or token, or any provider correspondence, is a separate action, not implied.**
  - **Audio and calibration.** Sample rate, duration, channel, calibration and processing, gaps, and which PSD or dB claims are allowed. **Without calibration, show relative digital level only.**
  - **Spectrogram.** Reproducible parameters, a cross-check against the source's values and times, and alignment between the playback cursor and audio time.
  - **Playback.** Original versus transformed labels; user-started only; one player; stop and volume; behaviour when the page is hidden; keyboard and text alternatives; a no-hearing fallback.
  - **Costs and scope.** Acquisition and transfer bytes, decode and draw costs, affected files, failure states, and a bounded test and build proposal.

  Section 5 (animal calls) may later reuse the player; it is not included now.
- **CDIP:** parked (D9). **Chad, 1 Dec: retry it with his VPN on in the next thread.** It is not a close-out condition. CDIP returned 403 from his network on every surface.
- **Animals:** parked pending the IUCN Red List 2026-2 update (3 Dec). Any later Animals assessment refresh must integrate current main, including the Signals navigation and Sources section, not the parked snapshot.
- **Sun:**
  - B (IS☉IS) stays private: no public numbers.
  - Enquiry: replacement sent to `dmccomas@princeton.edu` on 30 Nov at 22:18:21 SAST; no reply recorded.
  - The overall Sun close-out stays held for B.
- **Not authorised:** any build, merge, deployment, hub change, data download, broad test run, account creation, provider enquiry, assessment start or feature start without Chad's go. Production also needs his own Approve line.

## 5. Unresolved findings, verification gaps and testing limits (carried, not resolved)

Full list in the release record §7. In short:

- **Devices and display:**
  - 10 px tabs at 320–340 px with no real-device readability check.
  - No real phone, Safari, screen-reader or hardware-GPU check.
  - No live transfer, compression or performance measurement.
- **Compatibility:** the forced mixed-stylesheet case (old cached `style.css`).
- **Testing:**
  - The earlier parallel-run failure of `signals-ui` is unexplained.
  - Baseline lanes fail identically on main (§8).
  - Two stale Animals tamper definitions remain.
- **Science:**
  - One buoy and one week, non-directional.
  - Archive Hm0 is about +1.8 % above realtime; the cause is not established.
  - Timestamps are ±10 minutes.
  - Printed zeros show as 0.00.
  - Band 1 is dropped.
  - Hm0 and peak are computed by Mother Earth.
- **Sun** (carried from the Sun handover §5): A provider constants; C NRL equivalence; B unresolved; idle render pausing deferred.

## 6. Checklist status (`docs/concepts/SIGNALS-CHECKLIST.md` rev 1)

| Status | Items |
|---|---|
| Done | G0 spec and scope; G1 step 1; G2 D1–D9; G3 preview; G4 R1/R2 fixes; G5 RC (R1 closed); **G6 release (live)**; G7 GPT live check; G8 close-out |
| Remaining | **G9 CDIP retry with VPN** (next thread, on Chad's go); **section 4 assessment (next)**; sections 5, 6, 1, 10, 2, 8, 7, 9, 11, 12A, 12B |
| Deferred | G10 devices and 10 px tabs; G13 stale Animals tamper definitions |
| Carried | G11 mixed stylesheet; G12 parallel-run failure; G14 Animals refresh on current main |

## 7. Access, tools and browser surfaces

**Chad's access paragraph, verbatim:**

> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

**Surfaces that worked this thread.** Discover them again; many are deferred and load via ToolSearch.

- **Mac** (`mcp__remote-devices__*`):
  - **Connected folders:**
    - `/Users/chadobie/Documents/Mother Earth` (`~/mnt/Documents--Mother Earth`);
    - `/Users/chadobie/Documents/ChatGPT/Mother Earth` (GPT's folder; packets go in it, other files are read only);
    - `/Users/chadobie/Downloads`;
    - `/Users/chadobie/mother-earth`.
  - **First-time access.** The first folder request and `add_repo` were blocked once by the automatic check. Chad's explicit line in chat cleared it.
  - **`device_bash`** runs in a Linux VM. It can reach GitHub, but **not github.io or NOAA**.
  - **Moving files.** `device_stage_files` and `device_commit_files` move files. Ship images and binaries inside a tgz.
  - **Delete permission** is per session.
- **Browser pane** (`mcp__remote-devices__Claude_Browser__*`, the preferred browser):
  - GitHub is signed in. Branch deletes work on the branches page.
  - It reaches github.io, the hub, and **ndbc.noaa.gov**. Pane downloads land in `~/Downloads`.
  - **CDIP (cdip.ucsd.edu) returns 403 from Chad's network on every surface**; retry with his VPN on.
  - A page reload clears `window` state.
- **Chrome extension:** available. GPT used desktop Chrome.
- **Cloudflare:** hub `/status` is public; the tools were not needed.
- **Container:**
  - git push through the proxy works.
  - The proxy refuses `git push --delete`, `gh` API writes and the **Pages builds API** (poll the live files instead).
  - It cannot reach github.io or NOAA.
  - Run `git fetch --unshallow` before any Animals history check.
- **Real blockers:** none known. CDIP is a network block, not a project dependency.

## 8. Fresh-container test setup and baseline exceptions

Only needed if Chad asks for a test run.

- **Setup:**
  - Clone, then `git fetch --unshallow`.
  - `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`.
  - Install `globe.gl@2.45.0`, Playwright, `@fontsource` packages and `pngjs` into `/home/claude/spike`.
  - Run the suites serially. Each serves itself or uses 8899.
- **Signals:**
  - `phase1/signals-ui.test.cjs`: 66 checks, 12 breaks.
  - `phase1/signals-nav.test.cjs`: 3,886 checks.
  - `python3 phase1/signals/test_build_swell.py`: 33 checks, 11 refusal breaks. It needs `SIGNALS_SRC=<the retained 41025 October QC file>` from the Mac `_source-data/signals-ndbc/` (sha `c540e00c…9563`).
  - `python3 phase1/signals/build_swell.py --check`.
  - `node phase1/moonsci/served_manifest.mjs --check`: 76 files.
- **Animals:**
  - `phase1/animals-tab-ui.test.cjs`: 355 checks. Pins SG_MAIN `3c68a96` / SG_PARENT `c05744c`.
  - Section-13 breaks: `SECTIONS=13 BREAK=<name>`; 83/85 are caught.
  - Needs full history.
- **Other inputs:**
  - `moon-lolapts-ui` needs `_source-data/moon-lro-science-12b/` staged.
  - `moon-height-ui` needs `LOLA_SRC` (`_source-data/moon-lro-science-12a/`).
- **Baseline exceptions** (identical on main):
  - kept-ui 18/3;
  - osmc-reliability-ui 40/1;
  - quakes-ships-status-ui 123/1;
  - ux-round1 33/1;
  - smoke-fixes: 10 assertions, then a harness timeout;
  - moon-height-ui without input;
  - timeline-mixed-assets 15/3 (main 16/2; the extra failure is the disclosed mixed-stylesheet case);
  - tides-ui T1a, by design on any branch that edits `tides.html`;
  - tides-nav, superseded by signals-nav.
- **Run alone:** `nature-context-ui` and `osmc-reliability-ui`.
- **Sun suites and their pip setup** (sunpy, reproject, astropy, scipy, cdflib; staged `_source-data/sun-*` inputs): `reviews/2026-12-01-sun-handover-after-additions.md` §8.

## 9. Cleanup done at this close-out

- **Branches** (tips confirmed against main on full history first):
  - **To delete on GitHub:**
    - `signals-ui` (`be9defb`, in main);
    - `signals-assess` (`8f14b0f`, in main);
    - `review/signals-rc-freeze-300efc0` (`300efc0`, unmerged evidence ref; its bundle is preserved in git at `reviews/evidence/2026-12-01-signals-rc-r1/signals-rc-freeze-300efc0.bundle`, sha `8b4a5c68…8c34`).
  - The results of the deletes are in STATUS.
  - Local container branches are deleted too.
  - **Kept** (unique work or other workstreams):
    - `animals-assessment-rc` `dbc6c30` (27 ahead);
    - `animals-prep` `3760549` (3);
    - `sun-isois-proto` `9511538` (5, private B);
    - `cape-town-public-proposal` `3608a5c` (1);
    - `cape-town-station-rc` `8012a0f` (10);
    - `earth-from-space-fixtures-rc` `9457622` (7);
    - `earth-from-space-rc` `e9242a4` (73);
    - `earth-from-space-stage-d-docs-r2` `496ec79` (1);
    - `widths-preview-rc` `2b20b0a` (3).
- **Mac Downloads:** **12 files, 31,532,579 B** removed. Each was byte-identical (sha256) to a retained copy in the Mother Earth folder:
  - the 3 NDBC files (kept in `_source-data/signals-ndbc/`);
  - the zebra CSV, shark CSV and false killer whale `.nc` (kept in `_source-data/animals-journeys/`);
  - the Herries et al. PDF and the Nature supplement `.xlsx` (kept in `research/timeline-human-relatives/`);
  - the IWC Annex O PDF (`download.pdf`, kept in `research/animals-correspondence/`);
  - the dust storm image (kept in `research/follow-the-dust/`);
  - `PIA03379-fig1-800.jpg` (kept in `phase1/timeline/rehearsal/assets/`);
  - `LICENSE` (kept at the repo root).
  - Everything else in Downloads was left: it is personal, or has no retained identical copy (for example the soil `.tif`/`.zip`).
- **`_sync-preserved`:** all 103 files were checked against every git object (`git rev-list --objects --all`, all branches, full history). **None is in git**, so all are kept as unique. This sync's own preserve folder is pruned where its files match git blobs (see STATUS).
- **`_review`:** only Sun material, kept as before (B is private).
- **Kept on purpose:**
  - all of `_source-data`, including `signals-ndbc` with `CHECKPOINTS.md` and `SHA256SUMS`;
  - `_preserved` and `Claude outputs`;
  - GPT's folder, including the Signals review packets and the freeze bundle copy.
- **Project:** removed `claude/HANDOVER-SUN.md` (superseded by this file) and the intermediate Signals packets and reviews already in the repo, each read first. Sizes before and after are in STATUS.
- **Container:** worktrees and scratch removed; the tree is left clean.

## 10. Next agreed action and its boundaries

1. **Read in:** START-HERE, STATUS (newest), this file, the checklist. Establish main with `git ls-remote origin main` and a clean tree; unshallow if needed.
2. **Served-manifest check:**
   - Fetch the live `reviews/evidence/2026-12-01-signals-manifest.json` and confirm its sha is `26265457…7b27`.
   - Then check its 76 files, or run the reviewed verifier unchanged from a tab on the live site.
   - Read the hub `/status` (expect 0.6.25).
3. **Access:** discover and check tools, deferred tools and browser surfaces. Say which work, and name any session permission that genuinely needs renewing.
4. **Report to Chad when oriented,** in a few lines, then wait.
5. **Then, only on his go, one at a time:**
   - the CDIP retry with his VPN on, which is access only (no data use or download beyond what he approves);
   - the section 4 docs-only assessment.
6. **Boundaries:**
   - No deploy, data download, broad test run, account, enquiry, assessment or feature start just because a handover exists.
   - Animals stays parked.
   - Sun B stays private.

## 11. Opening message for the next thread (copy and paste as one block)

```
Mother Earth, new thread. Programme: SIGNALS. Next: section 4, Underwater sound (start nothing until I say go).

Read START-HERE.md (top live line, the "SIGNALS SECTION 3 RELEASED" pointer, standing rules and lessons), then STATUS.md (newest first), then reviews/2026-12-01-signals-handover-after-section3.md (Project copy claude/HANDOVER-SIGNALS.md), then docs/concepts/SIGNALS-CHECKLIST.md rev 1. Also read my memory and search past chats so you know who I am and what we've built.

State: SIGNALS section 3 (Ocean swell, NOAA NDBC buoy 41025, 18–24 Oct 2026) is live: merge 2dc0942 of signals-ui candidate c7a4016, page only, hub 0.6.25 untouched. Served comparison in force: reviews/evidence/2026-12-01-signals-manifest.json (76 files, sha 26265457…7b27); reviewed verifier reviews/2026-12-01-signals-live-verify.js (sha 409f24fe…90ac1). Verified 76/76 by Claude, by GPT's independent live check and at close-out; GPT's R1 recheck PASS. Animals stays parked for the IUCN update; Sun B (IS☉IS) stays private and the Sun close-out stays held.

Two things are queued, each only on my go: (1) retry CDIP with my VPN running (it was 403 from my network; not a dependency), and (2) the section 4 docs-only assessment of one deployment and one short hydrophone recording (test NOAA's anonymous object route first; rights, calibration, costs, reproducible spectrogram; no account, correspondence or build).

First, and only this: establish current main (git ls-remote) and a clean tree; run the served-manifest check against the live site (manifest sha first, then the 76 files, or the reviewed verifier unchanged); read the hub /status; discover and check your tools, deferred tools and browser surfaces; then report to me in a few lines when oriented and wait. Do not deploy, download data, run broad tests, or start an assessment or feature just because you got a handover. One item at a time, the next only on my go.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.
```
