# Mother Earth: next-thread handover after SIGNALS section 4 (next: section 5, Animal calls)

1 Dec 2026 · Claude · records only. Times are UTC clock readings or labelled commit times (SAST = UTC + 2).

- **Location.** The main commit that carries this file is "this commit"; see `git log -1 -- reviews/2026-12-01-signals-handover-after-section4.md`.
- **Supersedes** `reviews/2026-12-01-signals-handover-after-section3.md` (kept in the repo as history; its section 3 facts still hold and are carried below).
- **Project copy:** `claude/HANDOVER-SIGNALS.md` (replaced in place; the section 3 version is gone from the Project, kept in git).

**Bottom line:**
- **SIGNALS section 4, Underwater sound, is live and verified.**
  - Release: merge `7e2cc53` of candidate `437a362`, page only. The hub was not touched (`collector_version` 0.6.25 at 16:33:33 UTC).
  - Live checks: **80/80** by Claude after release (16:09:50–16:10:23 UTC), **80/80** by GPT's independent live check (relayed by Chad), **80/80** again at close-out (16:31:30–16:33:10 UTC).
  - Reviewed = approved = merged = deployed: merge tree `c2a616bd1e8dec25e2aad60d747f7245578b87f1` equals the candidate's tree, the tree GPT reviewed.
- **Section 3, Ocean swell, stays live** (merge `2dc0942`) and works on the live page.
- **Next: section 5, Animal calls, docs-only assessment, only on Chad's go** (GPT's proposal; §10).
- **Unchanged:** Animals stays parked for the IUCN Red List 2026-2 update (3 Dec). Sun B (IS☉IS) stays private, and the overall Sun close-out stays held for B. CDIP stays parked.

## 1. Roles and talk style

- **Roles:**
  - **Chad** owns the project, chooses scope, and approves production with his own "Approve: …" line naming the exact candidate commit.
  - **Claude** implements, tests and prepares candidates. It deploys only after that approval, verifies live and keeps the records.
  - **GPT** reviews independently and is spec partner. **GPT's suggested approval lines are never Chad's approval.**
- **Talk style:**
  - Call him "bro". Bottom line first, then short sections. No apologies or padding.
  - Times he reads in SAST; science bin times in UTC, labelled.
  - Say up front what needs him at the Mac, and warn before anything long. Tell him before any download (he is often on his phone); send blocked links so he can try them in his own Chrome, and try again with his VPN on.
  - He relays GPT's reviews; read GPT's files directly from `~/Documents/ChatGPT/Mother Earth/`.
- **Records:**
  - Every time is a clock reading or a labelled commit time.
  - File GPT reviews unchanged in `reviews/`, with a sha256 check against the Mac copy. When GPT's result arrives only as text in chat, record it as relayed by Chad and say no file was provided.
  - Preserve before overwriting Mac copies (`_sync-preserved/<UTC>-<tag>/<path>`).
  - Never rewrite history in a record; append corrections.
  - No personal contact data in the repo.
- **Housekeeping Chad wants done without asking:** delete merged branches after their tips are confirmed in main on full history; clean up Mac and Project files that are safely retained elsewhere. Mac delete permission is per session (`device_request_delete_permission`); it was granted this session.

## 2. Main, releases, live state and evidence

| | |
|---|---|
| Main at hand-over | **this commit**, records only. It follows `acb0756` (release record, commit time 16:12:21 UTC), `f8809c1` (records merge of `signals-sound-ui` at `db64d77`) and `7e2cc53` (release). **Recheck with `git ls-remote origin main`.** |
| Section 4 release merge | `7e2cc536f42ceeb38ad17b0772a6131d03b1cf6e`, `--no-ff`, parents `1d16544` + `437a362`. Pushed; `git ls-remote` showed it at 16:08:48 UTC. **Tree `c2a616bd…87f1` = candidate tree.** |
| Section 4 candidate | `437a362db7c0eb4feeb2cc07970b162cb30452aa`: payload `b8e6ab5` (SD_MAIN) plus the Animals maintenance commit. Preview code `1d35092` (R1–R4 fixed), first preview `e1438cd`. |
| Approval | Chad: "Approve: release SIGNALS section 4 (Underwater sound) from signals-sound-ui at 437a362db7c0eb4feeb2cc07970b162cb30452aa to main, page only; no hub deployment." **Used up by this release.** |
| GPT reviews, section 4 (filed unchanged; sha rechecked against the Mac copies at close-out, 5/5 equal) | assessment `reviews/2026-12-01-signals-section4-assessment-review-gpt.md` (REVISE R1–R6, `a1ef0cc4…2cb6`); `…-section4-assessment-rev2-recheck-gpt.md` (PASS, `c529b563…50eb`); preview `…-signals-sound-ui-preview-review-gpt.md` (REVISE R1–R4, `0aeadba5…f46d`); `…-signals-sound-ui-preview-r1-recheck-gpt.md` (PASS, `380a16ac…1aec`); release `…-signals-sound-release-rc-review-gpt.md` (PASS, `dca13549…63a4`; one records correction, appended to the RC record). |
| GPT live check, section 4 | Relayed by Chad in chat, 1 Dec: "GPT independently verified the manifest gate and all 80 live files. Keep the recorded scientific and device-testing limits." **No review file was provided**; none is filed. |
| Served comparison in force | `reviews/evidence/2026-12-01-signals-sound-manifest.json`: **80 files** (48 root page files + 32 assets), 12,149 B, sha256 `00cf280408e2f73c4a37ab14fcf432435eda1937bfeaf16ca14290df5d0289cf` |
| Reviewed verifier | `reviews/2026-12-01-signals-sound-live-verify.js`, 10,725 B, sha256 `35041c9997502830abe002609f65c834b2045bc83a4fe0203b9ea4e6354f7337`. Run it unchanged in a tab on the live site: fetch its bytes, check the sha in the page, evaluate those bytes. In a hidden pane run it detached (store the result on `window`, poll), because a tool call times out at 45 s. |
| Live checks | Release 16:09:50–16:10:23 UTC: manifest gate true, 80/80 (`reviews/evidence/2026-12-01-signals-sound-live-verify-run1.json`, sha `d04873ba…316f`). Close-out 16:31:30–16:33:10 UTC: manifest gate true, 80/80, 0 bad. |
| Functional (live, 16:10–16:14 UTC) | Nothing for section 4 loads until "Show the recording"; then 3 requests (module, FLAC, PNG). Play at rate 1, volume 1.0; Stop back to 0:00.0. Click on the spectrogram seeks to 30 s; readout "Clip time 30.0544–30.1568 s (nominal UTC 12:06:30.1) · 139.2–144.0 Hz · ≈ 67.0 dB re 1 µPa²/Hz". Summary table 60 rows. Leaving while playing paused and reset at `pagehide`; Back showed "Not loaded", nothing playing. Sources `#signals-sound` (6 paragraphs, shortcut). Section 3 loads (4.9 m / 12.9 s). |
| Hub | **0.6.25, untouched** (`collector_version`, read 16:33:33 UTC) |
| Rollback | `git revert -m 1 7e2cc53`, on Chad's authority, reviewed against later main; then verify against section 3's manifest `reviews/evidence/2026-12-01-signals-manifest.json` (76 files, `26265457…7b27`) with `reviews/2026-12-01-signals-live-verify.js` (`409f24fe…90ac1`). |
| Records | release record `reviews/2026-12-01-signals-sound-release-record.md`; RC record `reviews/2026-12-01-signals-sound-release-rc.md` (with its correction appendix); preview records `reviews/2026-12-01-signals-sound-ui-preview.md`, `…-preview-r1.md`; assessment `docs/concepts/SIGNALS-SECTION4-ASSESSMENT-AND-PROPOSAL.md` rev 2; RC logs `reviews/evidence/2026-12-01-signals-sound-rc/review-logs.tgz` (`f4b99f5c…ee7a`) |
| Section 3 (still live) | merge `2dc0942` of `c7a4016`; record `reviews/2026-12-01-signals-release-record.md`. Its manifest is superseded by section 4's (all 76 paths are in the 80). |

## 3. Reading order for the next thread

1. **`START-HERE.md`:** the §1 live line at the top (section 4, then section 3); the "SIGNALS SECTION 4 RELEASED" pointer; standing rules; the lessons, newest first (1 Dec, SIGNALS section 4).
2. **`STATUS.md`**, newest entries (1 Dec).
3. **This file.**
4. **`docs/concepts/SIGNALS-CHECKLIST.md` rev 2.**
5. **`reviews/2026-12-01-signals-sound-release-record.md`.**
6. **For section 5, only when Chad says go:**
   - `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`, §5 (Animal calls), "Access audit", "Shared implementation contract" and "Chunk order";
   - `docs/concepts/SIGNALS-SECTION4-ASSESSMENT-AND-PROPOSAL.md` rev 2 (the pattern, rights and calibration reasoning, and the player contract to reuse);
   - `signals-sound.js` and `phase1/signals/build_sound.py` (the player and spectrogram to reuse), with `reviews/2026-12-01-signals-sound-release-rc.md` §3–§7.
7. **Background, only if raised:**
   - **Animals:** Project `claude/HANDOVER-ANIMALS-WAITING.md`, branches `animals-assessment-rc` (`dbc6c30`) and `animals-prep` (`3760549`).
   - **Sun B:** `reviews/2026-12-01-sun-handover-after-additions.md` §4–§5 and branch `sun-isois-proto` (`9511538`).

## 4. Decisions and permissions in force

- **SIGNALS (Chad, 1 Dec):** the active programme. Each chunk follows the full path: assess → proposal → GPT → Chad's go → branch preview → GPT → RC → Chad's own Approve line → release → records. Passing one chunk approves no other.
- **Section 4 decisions** (STATUS 1 Dec): D1–D8 as recommended (NRS11 via NOAA; full 60 s; log 10–2000 Hz on real bin edges; fixed 40–120 dB with below/above/masked states; original speed and digital level with a volume control; separate lazy module; FLAC; 1 s maxima summary plus keyboard readout). Chad judged the clip "comfortably audible" (the file, not a cross-browser page test). RC: module budget 28,000 B accepted; optional-load budget 541,241 B kept.
- **Section 3 decisions** D1–D9: STATUS 1 Dec and the step 1 assessment §5.6.
- **Next (GPT's proposal, relayed by Chad at this close-out; Chad's own go still needed): section 5, Animal calls.** A **docs-only assessment** of a few **source-identified, appropriately licensed marine recordings**, reusing section 4's player and spectrogram component. **The existing section 4 clip must not be presented as a named species** (its tones' sources are not identified). Return exact recordings, identification evidence, rights, processing, costs and a bounded proposal for GPT review.
- **GPT's recommended order after section 5:** section 6 earthquake replay (EarthScope login required from 15 Dec 2026); sections 1/10 imagery bands or GOES; sections 2/8 reference spectra and Schumann resonances; the rest stay independent proposals. Preserve all twelve catalogue names and keep 12A/12B separate.
- **CDIP:** reachable through Chad's Netherlands VPN on 1 Dec (HTTP 200, site and THREDDS); the cause of the earlier 403 is unestablished; **parked**, not a dependency. Chad chose not to buy a VPN upgrade for it.
- **Animals:** parked pending the IUCN Red List 2026-2 update (3 Dec). Any later refresh must integrate current main (Signals navigation, both Sources sections), not the parked snapshot.
- **Sun:** B (IS☉IS) stays private, no public numbers; enquiry to `dmccomas@princeton.edu` 30 Nov, no reply recorded; the overall Sun close-out stays held for B.
- **Not authorised:** any build, merge, deployment, hub change, data download, broad test run, account creation, provider enquiry or correspondence, hardware change, assessment start or feature start without Chad's go. Production also needs his own Approve line.

## 5. Unresolved findings, verification gaps and testing limits (carried, not resolved)

- **Section 4 devices and engines:** no second browser engine (Firefox not installable in the container; githack mirror blocked); no real phone, Safari/iOS audio unlock, screen reader or hardware audio timing. Headless Chromium never uses the back/forward cache; the real restore was checked by GPT in Mac Chrome (preview R1 recheck) and the live Back above returned "Not loaded".
- **Section 4 science** (shown on the page and in Sources): nominal UTC from the file name, absolute accuracy not established; agreement with NOAA's HMD levels only over 10–435 Hz (median 0.00 dB, worst 0.18 dB), not compared above; levels include recorder and mooring self-noise; "Data include Navy redactions", how they appear undocumented; the tones' sources are not identified; display max-pools cells that share a pixel; 0–10 and 2000–2500 Hz unusable per NOAA (not shown); one hydrophone, one minute.
- **Section 4 measurements:** sizes and 651 ms click-to-ready are local (static server, no compression), not network or phone timings.
- **Section 3** (release record §7): 10 px tabs at 320–340 px with no real-device check; forced mixed-stylesheet case; unexplained earlier parallel-run failure of `signals-ui`; one buoy, one week, non-directional; archive Hm0 ≈ +1.8 % above realtime (cause not established); ±10 min timestamps; printed zeros 0.00; band 1 dropped; Hm0 and peak computed by Mother Earth.
- **Testing:** baseline lanes that fail identically on main (§8); two stale Animals tamper definitions (`tl-script-edited`, `mh-sources-section-edited`); `smoke-fixes` has ten failed assertions before its harness timeout, identically on main.
- **Sun** (carried): A provider constants; C NRL equivalence; B unresolved; idle render pausing deferred.

## 6. Checklist status (`docs/concepts/SIGNALS-CHECKLIST.md` rev 2)

| Status | Items |
|---|---|
| Done | Section 3: G0–G8. Section 4: S0 go; S1 assessment rev 2 (GPT PASS); S2 D1–D8; S3 sample retained; S4 preview; S5 R1–R4 fixes (GPT PASS); S6 RC (GPT PASS); **S7 release (live)**; S8 GPT live check; S9 close-out |
| Closed | G9 CDIP access check (reachable via VPN; stays parked) |
| Remaining | **Section 5 Animal calls (next, on Chad's go)**; sections 6, 1, 10, 2, 8, 7, 9, 11, 12A, 12B |
| Deferred | G10 devices and 10 px tabs; G13 stale Animals tamper definitions; S10 second engine, phones, Safari, screen readers |
| Carried | G11 mixed stylesheet; G12 parallel-run failure; G14 Animals refresh on current main; S11 science limits; S12 smoke-fixes baseline |

## 7. Access, tools and browser surfaces

**Chad's access paragraph, verbatim:**

> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

**Surfaces that worked this thread.** Discover them again; many are deferred and load via ToolSearch.

- **Mac** (`mcp__remote-devices__*`):
  - **Connected folders:** `/Users/chadobie/Documents/Mother Earth` (`~/mnt/Documents--Mother Earth`); `/Users/chadobie/Documents/ChatGPT/Mother Earth` (GPT's folder; our packets go in it, GPT's files are read only); `/Users/chadobie/Downloads`; `/Users/chadobie/mother-earth`.
  - **`device_bash`** runs in a Linux VM. It reaches GitHub but **not github.io, storage.googleapis.com or NOAA**.
  - **Moving files:** `device_stage_files` (Mac → container, `/mnt/user-data/uploads/<folder>/…`) and `device_commit_files` (container `/mnt/user-data/outputs/…` → Mac). Ship images and binaries inside a tgz; check hashes on the Mac.
  - **Delete permission** is per session; granted this session for the three folders above.
- **Browser pane** (`mcp__remote-devices__Claude_Browser__*`, the preferred browser):
  - GitHub is signed in. **Branch deletes work on the branches page** (the push proxy refuses them): widen the viewport (e.g. 1400 × 900) so the trash buttons are on screen, click them, then reset the viewport to desktop.
  - It reaches github.io, the hub, `ndbc.noaa.gov` and **NOAA's passive-acoustic bucket at `storage.googleapis.com/noaa-passive-bioacoustic/…`** (anonymous). Pane downloads land in `~/Downloads`.
  - A hidden pane throttles page work; long in-page scripts must run detached and be polled.
- **Chrome extension:** available; GPT used desktop Chrome (and checked the real back/forward-cache restore there).
- **Cloudflare:** hub `/status` is public; the tools were not needed.
- **Compute:** the claude-science compute tools run Python with `soundfile` (needed by `build_sound.py`); the container's own `python3` lacks it.
- **Container:** git push through the proxy works. The proxy refuses `git push --delete`, `gh` API writes and the Pages builds API (poll the live files instead). It cannot reach github.io or NOAA. Fetch with `--depth=1000` (or unshallow) before Animals history checks.
- **Real blockers:** none known.

## 8. Fresh-container test setup and baseline exceptions

Only needed if Chad asks for a test run. Run suites **serially** from a detached worktree frozen at the commit under test.

- **Setup:** clone; `git fetch --unshallow` (or `--depth=1000`); `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`; install `globe.gl@2.45.0`, Playwright, `@fontsource` packages and `pngjs` into `/home/claude/spike`. Static server `python3 -m http.server 8899 --bind 127.0.0.1` in the tree under test.
- **Signals, section 4:**
  - `phase1/signals-sound-ui.test.cjs`: 86 checks; 19 breaks (`BREAK=<name>`: eager-load, no-hash, no-codes-hash, allow-reserved, raf-loop, no-hidden-pause, cursor-offset, audio-fails-all, late-revive, no-revoke, linear-axis, stop-no-reset, no-nocell, shared-deadline, late-adopt, early-unhide, no-leave-reset, no-text-fallback, no-summary-check).
  - `node phase1/signals/sound_sri.mjs --check` (key `202612011600`, `sha384-xqDhq0s5…AsIC`).
  - `SIGNALS_SOUND_SRC=<staged Mac _source-data/signals-sound/> python3 phase1/signals/test_build_sound.py` (69 checks) and `python3 phase1/signals/build_sound.py <same dir> --check`: need `soundfile`, NumPy, SciPy, Pillow, openpyxl, pandas (use the claude-science kernel).
  - `node phase1/signals/sound_measure.cjs [base]` for sizes and playback timing.
- **Signals, section 3:** `phase1/signals-ui.test.cjs` 66; `phase1/signals-nav.test.cjs` 3,886; `SIGNALS_SRC=<staged _source-data/signals-ndbc/ndbc-41025-swden-2026-10-qc.txt> python3 phase1/signals/test_build_swell.py` 33.
- **Manifest:** `node phase1/moonsci/served_manifest.mjs --check` (80 files).
- **Animals:** `phase1/animals-tab-ui.test.cjs` **363** checks; pins SD_MAIN `b8e6ab5` / SD_PARENT `1d16544` (section 4) and SG_MAIN `3c68a96` / SG_PARENT `c05744c` (section 3). Section-13 breaks with `SECTIONS=13 BREAK=<name>`: **88/90 caught** (the two stale ones "did not apply").
- **Other inputs:** `moon-lolapts-ui` needs `_source-data/moon-lro-science-12b/` staged; `moon-height-ui` needs `LOLA_SRC=<staged _source-data/moon-lro-science-12a/>` (with it: 120/0).
- **Baseline exceptions (identical FAIL lines on main `1d16544`):** kept-ui 18/3; osmc-reliability-ui 40/1; quakes-ships-status-ui 123/1; ux-round1 33/1; smoke-fixes (ten failed assertions, then its harness timeout); timeline-mixed-assets 15/3. **By design:** tides-ui T1a fails on any branch that changes an existing file outside the Tides navigation list; tides-nav is superseded by signals-nav.
- **Run alone:** `nature-context-ui` and `osmc-reliability-ui`.
- **Sun suites** and their pip setup: `reviews/2026-12-01-sun-handover-after-additions.md` §8.

## 9. Cleanup done at this close-out

- **Branches** (tips confirmed in main on full history, `--depth=1000`): **deleted on GitHub** via the branches page: `signals-sound-ui` (`db64d77`) and `signals-sound-assess` (`ac1d82e`); local branches deleted too. **Kept** (unique work or other workstreams; commits ahead of main): `animals-assessment-rc` `dbc6c30` (27), `animals-prep` `3760549` (3), `sun-isois-proto` `9511538` (5, private B), `cape-town-public-proposal` `3608a5c` (1), `cape-town-station-rc` `8012a0f` (10), `earth-from-space-fixtures-rc` `9457622` (7), `earth-from-space-rc` `e9242a4` (73), `earth-from-space-stage-d-docs-r2` `496ec79` (1), `widths-preview-rc` `2b20b0a` (3).
- **Mac Downloads:** **8 files, 85,389,473 B** removed: the `sig4-*` NOAA downloads, each sha256-equal to its retained copy in `_source-data/signals-sound/` (whose `SHA256SUMS` passes 8/8). Everything else in Downloads was left (personal, or no retained identical copy).
- **GPT folder:** our **11 Signals review packet folders** (sections 3 and 4; **84 files, 8,608 KB**) removed. 162 of the 188 files and archive members checked were byte-identical to git blobs; the other **26** (packet READMEs, SHA256SUMS, MESSAGE-FOR-GPT notes, diffs, checkpoint copies) were first archived to `_preserved/gpt-packets-signals-2026-12-01-unique-files.tgz` (51,024 B, sha256 `f12a59e304a1167df9eb351c6deef41480a32db38fbf1f361ab211505d52037d`, contents verified byte for byte). **GPT's own review files are kept.**
- **`_sync-preserved`:** all 103 existing files checked against every git blob (6,365, all branches and history): **none is in git**, so all are kept. This sync's own preserve folder is pruned where its files match git blobs (STATUS).
- **`_review`:** only Sun material, kept (B is private). **`Claude outputs`:** other workstreams' material, kept; this thread's temporary hash lists removed.
- **Kept on purpose:** all of `_source-data` (incl. `signals-sound/` and `signals-ndbc/` with `CHECKPOINTS.md` and `SHA256SUMS`), `_preserved`, GPT's review files.
- **Project:** removed the section 4 preview record, preview R1 record and GPT preview review (each read first; all in git); `claude/HANDOVER-SIGNALS.md` replaced by this file. Sizes before and after: STATUS.
- **Container:** worktrees (`/tmp/rcsd`, `/tmp/mainsd`) and scratch removed; the working tree is left clean.

## 10. Next agreed action and its boundaries

1. **Read in:** START-HERE, STATUS (newest), this file, the checklist rev 2. Establish main with `git ls-remote origin main` and a clean tree; fetch deep history if needed.
2. **Served-manifest check:** fetch the live `reviews/evidence/2026-12-01-signals-sound-manifest.json` and confirm sha `00cf2804…89cf`; then check its 80 files, or run the reviewed verifier unchanged from a tab on the live site. Read the hub `/status` (expect `collector_version` 0.6.25).
3. **Access:** discover and check tools, deferred tools and browser surfaces; say which work, and name any session permission that genuinely needs renewing (Mac delete permission is per session).
4. **Report to Chad when oriented,** in a few lines, then wait.
5. **Then, only on his go:** the section 5 (Animal calls) docs-only assessment as in §4: a few source-identified, appropriately licensed marine recordings; exact recordings, identification evidence, rights, processing, costs, a bounded proposal reusing section 4's player and spectrogram; for GPT review. Tell Chad before any sample download.
6. **Boundaries:** no deploy, data download, broad test run, account, correspondence, hardware change, build, assessment or feature start just because a handover exists. One item at a time, the next only on his go. Animals stays parked; Sun B stays private; the section 4 clip is never labelled as a species.

## 11. Opening message for the next thread (copy and paste as one block)

```
Mother Earth, new thread. Programme: SIGNALS. Next: section 5, Animal calls (start nothing until I say go).

Read START-HERE.md (top live lines, the "SIGNALS SECTION 4 RELEASED" pointer, standing rules and lessons), then STATUS.md (newest first), then reviews/2026-12-01-signals-handover-after-section4.md (Project copy claude/HANDOVER-SIGNALS.md), then docs/concepts/SIGNALS-CHECKLIST.md rev 2. Also read my memory and search past chats so you know who I am and what we've built.

State: SIGNALS sections 3 (Ocean swell, NOAA NDBC 41025) and 4 (Underwater sound, one minute from NOAA hydrophone NRS11 with Mother Earth's spectrogram) are live. Section 4: merge 7e2cc53 of signals-sound-ui candidate 437a362, page only, hub 0.6.25 untouched; merge tree equals the reviewed candidate tree. Served comparison in force: reviews/evidence/2026-12-01-signals-sound-manifest.json (80 files, sha 00cf2804…89cf); reviewed verifier reviews/2026-12-01-signals-sound-live-verify.js (sha 35041c99…7337). Verified 80/80 by Claude after release, by GPT's independent live check and again at close-out. Rollback: git revert -m 1 7e2cc53. Animals stays parked for the IUCN update; Sun B (IS☉IS) stays private and the Sun close-out stays held; CDIP stays parked.

Queued, only on my go: the section 5 docs-only assessment of a few source-identified, appropriately licensed marine animal recordings, reusing section 4's player and spectrogram (exact recordings, identification evidence, rights, processing, costs, a bounded proposal for GPT review). The section 4 clip must never be presented as a named species. No account, correspondence, purchase, hardware change or build; tell me before any download.

First, and only this: establish current main (git ls-remote) and a clean tree; run the served-manifest check against the live site (manifest sha first, then the 80 files, or the reviewed verifier unchanged); read the hub /status; discover and check your tools, deferred tools and browser surfaces; then report to me in a few lines when oriented and wait. Do not deploy, download data, run broad tests, or start an assessment or feature just because you got a handover. One item at a time, the next only on my go.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.
```
