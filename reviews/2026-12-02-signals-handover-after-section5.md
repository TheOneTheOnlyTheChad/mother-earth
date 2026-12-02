# Mother Earth: next-thread handover after SIGNALS section 5 (next: section 6, Seismic frequencies)

2 Dec 2026 · Claude · records only. Times are UTC clock readings or labelled commit times (SAST = UTC + 2).

- **Location.** The main commit that carries this file is "this commit"; see `git log -1 -- reviews/2026-12-02-signals-handover-after-section5.md`.
- **Supersedes** `reviews/2026-12-01-signals-handover-after-section4.md`. That file is kept in the repo as history; its section 3 and 4 facts still hold and are carried below.
- **Project copy:** `claude/HANDOVER-SIGNALS.md`, replaced in place. The section 4 version is gone from the Project but kept in git.

**Bottom line:**
- **SIGNALS section 5, Animal calls, is live and verified.**
  - Release: merge `42fe011` of candidate `302a370`, page only. The hub was not touched (`collector_version` 0.6.25 at 09:51:35 UTC).
  - Live checks: **91/91** by Claude after release (08:34:10–08:34:51 UTC) and **91/91** again at close-out (09:50:30–09:51:08 UTC).
  - Reviewed = approved = merged = deployed: the merge tree `9471859dd2eb135a3acc5199e6c746d79c41e047` equals the candidate's tree, the tree GPT reviewed.
- **Sections 3 (Ocean swell) and 4 (Underwater sound) stay live** and still work: section 4 was played on the live page, and section 3's files pass in the 91.
- **Next: section 6, Seismic frequencies, a bounded docs-only assessment, only on Chad's go.** This is GPT's proposal; see §10.
- **Unchanged:** Animals stays parked for the IUCN Red List 2026-2 update (3 Dec). Sun B (IS☉IS) stays private, and the Sun close-out stays held for B. CDIP stays parked.

## 1. Roles and talk style

- **Roles:**
  - **Chad** owns the project, chooses scope, and approves production with his own "Approve: …" line naming the exact candidate commit.
  - **Claude** implements, tests and prepares candidates. It deploys only after that approval, verifies live and keeps the records.
  - **GPT** reviews independently and is the spec partner. **GPT's suggested approval lines are never Chad's approval.**
- **Talk style:**
  - Call him "bro". Bottom line first, then short sections. No apologies or padding.
  - Times he reads are in SAST. Science times are in UTC, labelled.
  - Say up front what needs him at the Mac, and warn before anything long.
  - Tell him before any download (he is often on his phone). Send blocked links so he can try them in his own Chrome, and try again with his VPN on.
  - He relays GPT's reviews. Read GPT's files directly from `~/Documents/ChatGPT/Mother Earth/`.
- **Records:**
  - Every time is a clock reading or a labelled commit time.
  - File GPT reviews unchanged in `reviews/`, with a sha256 check against the Mac copy. When GPT's result arrives only as chat text, record it as relayed by Chad and say that no file was provided.
  - Preserve before overwriting Mac copies (`_sync-preserved/<UTC>-<tag>/<path>`).
  - Never rewrite history in a record; append corrections.
  - No personal contact data in the repo.
- **Housekeeping Chad wants done without asking:**
  - Delete merged branches once their tips are confirmed in main on full history.
  - Clean up Mac and Project files that are safely retained elsewhere.
  - Mac delete permission is per session (`device_request_delete_permission`). It was granted this session for Downloads, GPT's folder and the Mother Earth folder.

## 2. Main, releases, live state and evidence

| | |
|---|---|
| Main at hand-over | **this commit**, records only. It follows `2f61c70` (release records), `97c35f4` (records merge of `signals-animals-ui` at `89e5fb6`) and `42fe011` (release). **Recheck with `git ls-remote origin main`.** |
| Section 5 release merge | `42fe011a09cfe92f2e3e73501b671dd75d695797`, `--no-ff`, parents `aae04b0` + `302a370`. Pushed; `git ls-remote` showed it at 08:32:48 UTC. **Tree `9471859d…e047` = candidate tree.** An earlier merge attempt at 08:32:35 failed before committing (a message-file error) and changed nothing. |
| Section 5 candidate | `302a370dc55b6d79c777c77f10bc1bb8e8dffb53`: payload `7980d84` (SA_MAIN) plus the Animals maintenance commit. Preview r1 `21d7d7c` (R1–R4 fixed); first preview `cae6ab5`. The broad sweep ran on `1d01688` (pre-amend; served tree identical; only `phase1/animals-tab-ui.test.cjs` differs, by one line). |
| Approval | Chad: "Approve: release SIGNALS section 5 (Animal calls) from signals-animals-ui at 302a370dc55b6d79c777c77f10bc1bb8e8dffb53 to main, page only; no hub deployment." **Used up by this release.** |
| Chad's decisions, section 5 | Build go with GPT's D1–D9. **P1:** corrected 4 kHz blue-whale playback. **P2:** 55,000 B module cap. Listening: "sounded good" (subjective; not tied to an exact freeze). |
| GPT reviews, section 5 (filed unchanged; sha rechecked against the Mac copies at close-out, 6/6 equal) | Assessment: `reviews/2026-12-02-signals-section5-assessment-review-gpt.md` (REVISE, `5b50c23c…0e1fb8f`) and `…-section5-assessment-rev2-recheck-gpt.md` (PASS, `33e3dec5…bf71`). Preview: `…-signals-animals-ui-preview-review-gpt.md` (REVISE R1–R4, `15aa2d05…02fe`) and `…-ui-preview-r1-recheck-gpt.md` (PASS, `75444ce2…3b2f`). Release: `…-signals-animals-release-rc-review-gpt.md` (REVISE R1, freeze retrievability, `0fda6c43…14eb`) and `…-release-rc-r1-recheck-gpt.md` (PASS, `7bca18c1…3892`). |
| GPT after release | Relayed by Chad at close-out: GPT "has read this report but has not independently verified the live release." **No live-check file**; none is filed; an independent GPT live check is **not done** (optional). |
| Served comparison in force | `reviews/evidence/2026-12-02-signals-animals-manifest.json`: **91 files** (49 root page files + 42 assets), 14,229 B, sha256 `54f9ac44bacd4f26465394bdf7188581cdba492571482a536ef40ce4399f2ae0`. |
| Reviewed verifier | `reviews/2026-12-02-signals-animals-live-verify.js`, 12,305 B, sha256 `2c85a7678281571476abf5dda2c1d3d75a8b42c154653977ba53c7d7026b60a2`. Run it unchanged in a tab on the live site: fetch its bytes, check the sha in the page, evaluate those bytes. In a hidden pane run it detached (store the result on `window` and poll), because a tool call times out at 45 s. |
| Live checks | Release 08:34:10–08:34:51 UTC: manifest gate true, 91/91 (`reviews/evidence/2026-12-02-signals-animals-live-verify-report.json`). Close-out 09:50:30–09:51:08 UTC: manifest gate true, 91/91, 0 bad. |
| Functional (live, about 08:38–08:46 UTC) | Nothing for section 5 loads before a choice; the first choice makes 3 requests (module, FLAC, PNG). Play at rate 1, volume 1.0; Stop back to 0:00.0. At volume 0.3, NOAA's 6× loads with one request, and both elements sit at 0.3. One player both ways with section 4. B, C and D load (C second 2 → 96.68–102.5 Hz, the corrected winner). Sources `#signals-animals`: 7 paragraphs plus the shortcut. |
| Hub | **0.6.25, untouched** (`https://mother-earth.chadoberholzer.workers.dev/status`, read 09:51:35 UTC) |
| Rollback | `git revert -m 1 42fe011`, on Chad's authority, reviewed against later main. Then verify against section 4's manifest `reviews/evidence/2026-12-01-signals-sound-manifest.json` (80 files, `00cf2804…89cf`) with `reviews/2026-12-01-signals-sound-live-verify.js` (`35041c99…7337`). |
| Records | Release record: `reviews/2026-12-02-signals-animals-release-record.md` (§7 close-out addendum). RC records: `reviews/2026-12-02-signals-animals-release-rc.md` and `…-rc-r1.md`. Preview records: `reviews/2026-12-02-signals-animals-ui-preview.md` and `…-preview-r1.md`. Assessment: `docs/concepts/SIGNALS-SECTION5-ASSESSMENT-AND-PROPOSAL.md` rev 2. RC logs: `reviews/evidence/2026-12-02-signals-animals-rc/review-logs.tgz` (`e622f82f…64d2`). Preview evidence: `reviews/evidence/2026-12-02-signals-animals-ui-preview/` and `…-preview-r1/`. |
| Sections 3 and 4 (still live) | Section 4: merge `7e2cc53` of `437a362`; record `reviews/2026-12-01-signals-sound-release-record.md`. Section 3: merge `2dc0942` of `c7a4016`; record `reviews/2026-12-01-signals-release-record.md`. Their manifests are superseded by section 5's (all 80 paths are in the 91). |

## 3. Reading order for the next thread

1. **`START-HERE.md`:** the §1 live lines at the top (section 5, then 4, then 3); the "SIGNALS SECTION 5 RELEASED" pointer; the standing rules; the lessons, newest first (2 Dec, SIGNALS section 5; then 1 Dec, sections 4 and 3).
2. **`STATUS.md`**, newest entries (2 Dec).
3. **This file.**
4. **`docs/concepts/SIGNALS-CHECKLIST.md` rev 3.**
5. **`reviews/2026-12-02-signals-animals-release-record.md`.**
6. **For section 6, only when Chad says go:**
   - `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`: §6 (Seismic frequencies), "Access audit", "Shared implementation contract" and "Chunk order".
   - `docs/concepts/SIGNALS-SECTION5-ASSESSMENT-AND-PROPOSAL.md` rev 2 and `docs/concepts/SIGNALS-SECTION4-ASSESSMENT-AND-PROPOSAL.md` rev 2: the pattern, the rights and calibration reasoning, and the evidence hierarchy.
   - `signals-sound.js`, `signals-animals.js` and `phase1/signals/build_animals.py`: the player and spectrogram contract, the end-to-end gain gates, the unquantized summary winners and the owned lazy loads.
7. **Background, only if raised:**
   - **Animals:** Project `claude/HANDOVER-ANIMALS-WAITING.md`; branches `animals-assessment-rc` (`dbc6c30`) and `animals-prep` (`3760549`).
   - **Sun B:** `reviews/2026-12-01-sun-handover-after-additions.md` §4–§5 and branch `sun-isois-proto` (`9511538`).

## 4. Decisions and permissions in force

- **SIGNALS (Chad, 1 Dec)** is the active programme. Each chunk follows the full path: assess → proposal → GPT → Chad's go → branch preview → GPT → RC → Chad's own Approve line → release → records. Passing one chunk approves no other.
- **Section 5 decisions:**
  - D1–D9 as GPT recommended, adopted in Chad's build go: NOAA SanctSound; recordings A–D, with the dolphins "species not identified"; relative levels only; the original plus NOAA's 6×; an 8 kHz humpback with a gated anti-alias filter; no detection marks; sanctuary, site, depth and rounded position; a separate lazy module with one player across sections 4 and 5; a shared 10 Hz–24 kHz log axis.
  - P1: 4 kHz playback of the blue whale and 6× files, playback only, gain-gated.
  - P2: a 55,000 B module cap. The module is 54,829 B, **171 B of headroom**: any added code needs a trim or Chad's decision on the cap.
- **Sections 3 and 4 decisions:** STATUS 1 Dec, and the previous handovers.
- **Next (GPT's proposal, relayed by Chad at this close-out; Chad's own go still needed): section 6, "Seismic frequencies: what Earth's motion looks like".** A **bounded docs-only assessment**:
  - One documented earthquake, one station/channel, a short interval.
  - Real waveform data plus matching station, channel and response metadata.
  - Waveform and spectrum/spectrogram. Accelerated audio is optional, with its speed and processing explained.
  - **Verify current EarthScope access and authentication requirements** (a login is required from 15 Dec 2026).
  - Establish rights, attribution, timing, units, gaps, transformations, retained source bytes and hashes, and measured download and display sizes.
  - **Distinguish raw counts from response-corrected physical quantities.**
  - Return evidence, a proposed UI scope and decisions for GPT review.
- **GPT's order after section 6:** sections 1/10 (imagery bands or GOES); sections 2/8 (reference spectra and Schumann resonances); the rest stay independent proposals. Preserve all twelve catalogue names, and keep 12A and 12B separate.
- **Watkins and Orcasound:** enquiries sent by Chad; replies pending; no permission assumed; no correspondence without his instruction.
- **CDIP:** parked. It was reachable via Chad's Netherlands VPN on 1 Dec; it is not a dependency.
- **Animals:** parked pending the IUCN Red List 2026-2 update (3 Dec). Any refresh must integrate current main (Signals navigation; Sources sections 3–5), not the parked snapshot.
- **Sun:** B (IS☉IS) stays private, with no public numbers. The enquiry of 30 Nov has no reply recorded. The overall Sun close-out stays held for B.
- **Not authorised without Chad's go:** any build, merge, deployment, hub change, data download, broad test run, account creation, provider enquiry or correspondence, hardware change, assessment start or feature start. Production also needs his own Approve line.

## 5. Unresolved findings, verification gaps and testing limits (carried, not resolved)

- **Section 5, devices and engines:** no second browser engine, real phone, Safari/iOS audio unlock, screen reader or hardware audio timing. Chromium (Playwright) and Chrome on Chad's Mac were used (GPT's reviewer fixture). No independent GPT live check after release.
- **Section 5, science** (shown on the page and in Sources):
  - Nominal UTC from the file names; absolute accuracy not established.
  - Labels are NOAA's, with differing levels of same-recorder context, not checks of the excerpt. The dolphin species is not identified. Animal positions, numbers and distances are unknown.
  - Levels are relative and uncalibrated: NOAA's processing is undocumented, and peaks of −10 dBFS are consistent with normalisation.
  - The blue whale detector offset to the strongest energy (39–50 s) is unresolved.
  - The 6× version carries content only to about 166.7 Hz; its 21.45 dB loudness is an RMS estimate, not a NOAA setting.
  - The A recorder's 20–50 Hz band is "Compromised"; below 20 Hz, quality is not stated. The D recorder's sensitivity drift note runs from 5 Sep 2019 (the clip is from 4 Sep).
  - The playback files for A and A6 are filtered, requantized derivatives (level within 0.0001 dB of NOAA's). The humpback is an 8 kHz derivative (about 0.07 % of energy removed above 4 kHz).
- **Section 5, testing:** the leave-page release and the delayed-6× orderings are covered by the suite only. `stale-adopt` is caught at 10b (abort), and its adoption assertions are not independent evidence. `no-volume-inherit` removes both protections together. Sizes are local (static server, no compression).
- **Section 4:** the earlier handover's §5 (devices; HMD agreement 10–435 Hz only; self-noise; Navy redactions; unidentified tones; local timings).
- **Section 3:** release record §7 (10 px tabs at 320–340 px; mixed stylesheet; earlier parallel-run failure; buoy limits).
- **Test debt:** two stale Animals tamper definitions (`tl-script-edited`, `mh-sources-section-edited`); `smoke-fixes` has ten failed assertions before its harness timeout, identically on main.
- **Sun** (carried): A provider constants; C NRL equivalence; B unresolved; idle render pausing deferred.

## 6. Checklist status (`docs/concepts/SIGNALS-CHECKLIST.md` rev 3)

| Status | Items |
|---|---|
| Done | Section 3: G0–G8. Section 4: S0–S9. **Section 5: A0 go and sample; A1 assessment rev 2 (GPT PASS); A2 D1–D9; A3 sample retained; A4 preview; A5 R1–R4 fixes (GPT PASS; P1/P2 accepted); A6 RC (GPT PASS after R1); A7 release (live); A9 close-out** |
| Closed | G9 CDIP access check; A13 temporary review ref (deleted; bundle retained) |
| Not done (optional) | A8 GPT independent live check of section 5 |
| Remaining | **Section 6, Seismic frequencies (next, on Chad's go)**; sections 1, 10, 2, 8, 7, 9, 11, 12A, 12B |
| Deferred | G10 devices and 10 px tabs; G13 stale Animals tamper definitions; S10 and A10 second engine, phones, Safari, screen readers |
| Carried | G11 mixed stylesheet; G12 parallel-run failure; G14 Animals refresh on current main; S11 and A11 science limits; S12 smoke-fixes baseline; A12 listening note |

## 7. Access, tools and browser surfaces

**Chad's access paragraph, verbatim:**

> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

**Surfaces that worked this thread.** Discover them again; many are deferred and load via ToolSearch.

- **Mac** (`mcp__remote-devices__*`):
  - **Connected folders:**
    - `/Users/chadobie/Documents/Mother Earth` (`~/mnt/Documents--Mother Earth`)
    - `/Users/chadobie/Documents/ChatGPT/Mother Earth` (GPT's folder: our packets go in it; GPT's files are read only)
    - `/Users/chadobie/Downloads`
    - `/Users/chadobie/mother-earth`
  - **`device_bash`** runs in a Linux VM with `git`. It reaches GitHub, but **not github.io, storage.googleapis.com or NOAA**.
  - **Moving files:** `device_stage_files` (Mac → container, `/mnt/user-data/uploads/<folder>/…`) and `device_commit_files` (container `/mnt/user-data/outputs/…` → Mac). Check hashes on the Mac.
  - **Delete permission** is per session; it was granted this session.
- **Browser pane** (`mcp__remote-devices__Claude_Browser__*`, the preferred browser):
  - GitHub is signed in. **Branch deletes work on the branches page**, because the push proxy refuses them: set the viewport to 1400 × 900 (`resize_window`), click the trash button by coordinate, then reset to `preset: desktop`.
  - It reaches github.io, the hub, NDBC and **NOAA's bucket `storage.googleapis.com/noaa-passive-bioacoustic/…`** (anonymous; use the JSON API `…/storage/v1/b/<bucket>/o/<path>?alt=media` for in-page fetches, because of CORS). Pane downloads land in `~/Downloads`; prefix them (`sig5-…`) so they can be hash-matched and cleared.
  - A hidden pane throttles page work, and tool calls time out at 45 s: run long work detached and poll.
  - **Chromium refuses audio at 2,000 samples/s;** 3,000 and above plays.
- **Chrome extension:** available. GPT used desktop Chrome with a localhost fixture for its preview rechecks.
- **Cloudflare:** the hub `/status` is public; the tools were not needed.
- **Compute:** the claude-science compute tools run Python (soundfile 0.14.0, NumPy 2.5.3, SciPy 1.18.1, pandas 3.0.5, Pillow 13.0.0) for `build_animals.py`, `build_sound.py` and their tests. The container's own `python3` lacks soundfile. The kernel can restart mid-session: re-run cells, because files persist.
- **Container:**
  - git push through the proxy works.
  - The proxy refuses `git push --delete`, `gh` API writes and the Pages builds API (poll the live files instead).
  - It cannot reach github.io or NOAA.
  - Fetch with `--depth=1000` before Animals history checks.
  - `git add_repo`/`register_repo_root` may be needed once per session before pushes work.
- **Real blockers:** none known.

## 8. Fresh-container test setup and baseline exceptions

Only needed if Chad asks for a test run. Run suites **serially** from a detached worktree frozen at the commit under test, and **never amend a commit once a logged run has used it** (START-HERE lessons, 2 Dec, item 1).

- **Setup:**
  - Clone, then `git fetch --depth=1000`.
  - `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`.
  - Install into `/home/claude/spike`: `globe.gl@2.45.0` (missing in a fresh container), Playwright, the `@fontsource` packages and `pngjs`.
  - Static server `python3 -m http.server 8899 --bind 127.0.0.1` in the tree under test.
- **Signals, section 5:**
  - `phase1/signals-animals-ui.test.cjs`: **108** checks; **23** breaks (`BREAK=<name>`): eager-load, no-hash, allow-unused-code, fill-time, fake-row, no-band-states, removed-as-unrecorded, stale-adopt, no-abort, no-revoke, no-hidden-pause, no-leave-reset, two-players, x6-unmapped, readout-overprecise, no-text-fallback, partial-panel, budget-over, no-volume-inherit, x6-no-cancel, x6-stale-select, play-reject-unguarded, summary-unchecked.
  - `node phase1/signals/animals_sri.mjs --check` (key `202612021300`).
  - In the claude-science kernel: `SIGNALS_ANIMALS_SRC=<staged _source-data/signals-animals/> SIGNALS_SOUND_SRC=<staged _source-data/signals-sound/> python phase1/signals/test_build_animals.py` (**25** checks) and `python phase1/signals/build_animals.py <animals dir> <sound dir> --check`.
- **Signals, section 4:** `phase1/signals-sound-ui.test.cjs` **86** (19 breaks); `node phase1/signals/sound_sri.mjs --check`; `test_build_sound.py` 69 (needs `SIGNALS_SOUND_SRC`).
- **Signals, section 3:** `phase1/signals-ui.test.cjs` 66; `phase1/signals-nav.test.cjs` 3,886; `SIGNALS_SRC=<staged _source-data/signals-ndbc/ndbc-41025-swden-2026-10-qc.txt> python phase1/signals/test_build_swell.py` 33.
- **Manifest:** `node phase1/moonsci/served_manifest.mjs --check` (**91** files).
- **Animals:** `phase1/animals-tab-ui.test.cjs` **378** checks.
  - Pins: SA_MAIN `7980d84` / SA_PARENT `aae04b0` (section 5); SD_MAIN `b8e6ab5` / SD_PARENT `1d16544` (section 4); SG_MAIN `3c68a96` / SG_PARENT `c05744c` (section 3). Set-aside order is newest first: `sv = f => sgOff(f, sdOff(f, saOff(f, served(f))))`.
  - Section-13 breaks with `SECTIONS=13 BREAK=<name>`: **94/96 caught** (the two stale ones "did not apply").
- **Other inputs:**
  - `moon-height-ui` needs `LOLA_SRC=<staged _source-data/moon-lro-science-12a/>` (120/0).
  - `moon-lolapts-ui` needs `LOLA12B_SRC=<staged _source-data/moon-lro-science-12b/>` (125/125).
- **Baseline exceptions** (identical FAIL lines on main `aae04b0`): kept-ui 18/3; osmc-reliability-ui 40/1; quakes-ships-status-ui 123/1 (live hub data); ux-round1 33/1; smoke-fixes (ten failed assertions, then its harness timeout); timeline-mixed-assets (one FAIL line).
- **By design:** tides-ui T1a fails on any branch that changes an existing file outside the Tides navigation list.
- **Run alone:** `nature-context-ui` and `osmc-reliability-ui`.
- **Sun suites and pip setup:** `reviews/2026-12-01-sun-handover-after-additions.md` §8.

## 9. Cleanup done at this close-out

- **Branches** (tips confirmed against main on full history):
  - **Deleted on GitHub** via the branches page: `signals-animals-ui` (`89e5fb6`) and `signals-animals-assess` (`bb1ecf0`), both 0 ahead of main.
  - Also deleted: the temporary review ref `review-signals-animals-sweep-1d01688` (`1d01688`, unique by design). Its bundle was retained first: `~/Documents/Mother Earth/_preserved/signals-animals-sweep-1d01688.bundle`, 6,653,153 B, sha256 `bd0895bc…c884`, hash rechecked.
  - Local branches deleted too.
  - **Kept** (unique work or other workstreams; commits ahead of main): `animals-assessment-rc` `dbc6c30` (27), `animals-prep` `3760549` (3), `sun-isois-proto` `9511538` (5, private B), `cape-town-public-proposal` `3608a5c` (1), `cape-town-station-rc` `8012a0f` (10), `earth-from-space-fixtures-rc` `9457622` (7), `earth-from-space-rc` `e9242a4` (73), `earth-from-space-stage-d-docs-r2` `496ec79` (1), `widths-preview-rc` `2b20b0a` (3).
- **Mac Downloads:** **29 files, 5,456,858 B** removed: the `sig5-*` NOAA downloads, each sha256-equal to an entry in `_source-data/signals-animals/SHA256SUMS`, whose 29 files all pass.
- **GPT folder:**
  - Our **6 section 5 review packet folders** removed (**28 files, 12,472 KB**).
  - Of the files and archive members checked, 138 were byte-identical to git blobs. The review-logs members live inside a tgz that is itself in git; the two preview tgz files wrap members that are all in git; the bundle is retained.
  - The 12 unique files (six MESSAGE-FOR-GPT notes and six SHA256SUMS) were archived first to `_preserved/gpt-packets-signals-2026-12-02-unique-files.tgz` (4,700 B, sha256 `e393fb8206c97c4ea8d0868decab15f6f742c9de0cc5b3b51118f288d46f7886`; contents verified byte for byte).
  - **GPT's own six review files are kept.**
- **`_sync-preserved`, Mac mirror and Project:** results in STATUS (the close-out entries after this file).
- **Kept on purpose:**
  - All of `_source-data`, including `signals-animals/` (29 files, `CHECKPOINTS.md`, `SHA256SUMS`, `fetch-log.json`), `signals-sound/` and `signals-ndbc/`.
  - `_preserved`, with the new bundle and packet archive.
  - GPT's review files.
- **Container:** worktrees (`/tmp/rc5tree`, `/tmp/main5`) and scratch removed; the static server stopped; the working tree left clean.

## 10. Next agreed action and its boundaries

1. **Read in:** START-HERE, STATUS (newest), this file, the checklist rev 3. Establish main with `git ls-remote origin main` and a clean tree; fetch deep history if needed.
2. **Served-manifest check:** fetch the live `reviews/evidence/2026-12-02-signals-animals-manifest.json` and confirm sha `54f9ac44…2ae0`. Then check its 91 files, or run the reviewed verifier unchanged from a tab on the live site. Read the hub `/status` (expect `collector_version` 0.6.25).
3. **Access:** discover and check tools, deferred tools and browser surfaces; say which work, and name any session permission that genuinely needs renewing (Mac delete permission is per session).
4. **Report to Chad when oriented,** in a few lines, then wait.
5. **Then, only on his go:** the section 6 (Seismic frequencies) bounded docs-only assessment, as in §4. Verify EarthScope's current access and authentication first. Tell Chad before any sample download, and say exactly what, from where and how big.
6. **Boundaries:**
   - No deploy, data download, broad test run, account, correspondence, hardware change, build, assessment or feature start just because a handover exists.
   - One item at a time, the next only on his go.
   - Animals stays parked; Sun B stays private; the section 4 clip is never labelled as a species.
   - No EarthScope account is created without Chad.

## 11. Opening message for the next thread (copy and paste as one block)

```
Mother Earth, new thread. Programme: SIGNALS. Next: section 6, Seismic frequencies (start nothing until I say go).

Read START-HERE.md (top live lines, the "SIGNALS SECTION 5 RELEASED" pointer, standing rules and lessons, newest first), then STATUS.md (newest first), then reviews/2026-12-02-signals-handover-after-section5.md (Project copy claude/HANDOVER-SIGNALS.md), then docs/concepts/SIGNALS-CHECKLIST.md rev 3. Also read my memory and search past chats so you know who I am and what we've built.

State: SIGNALS sections 3 (Ocean swell), 4 (Underwater sound) and 5 (Animal calls: four NOAA SanctSound example clips with Mother Earth's spectrograms, relative levels, NOAA's 6× blue whale, one player across sections 4 and 5) are live. Section 5: merge 42fe011 of signals-animals-ui candidate 302a370, page only, hub 0.6.25 untouched; merge tree equals the reviewed candidate tree. Served comparison in force: reviews/evidence/2026-12-02-signals-animals-manifest.json (91 files, sha 54f9ac44…2ae0); reviewed verifier reviews/2026-12-02-signals-animals-live-verify.js (sha 2c85a767…60a2). Verified 91/91 by Claude after release and again at close-out; GPT read the report but did no independent live check. Rollback: git revert -m 1 42fe011. Animals stays parked for the IUCN update; Sun B (IS☉IS) stays private and the Sun close-out stays held; CDIP stays parked; Watkins/Orcasound replies pending, no further correspondence without me.

Queued, only on my go: the section 6 bounded docs-only assessment (GPT's proposal): one documented earthquake, one station/channel, a short interval; real waveform plus matching station/channel/response metadata; waveform and spectrum/spectrogram, accelerated audio optional with speed and processing explained; verify current EarthScope access/authentication; rights, attribution, timing, units, gaps, transformations, retained source bytes/hashes, measured download/display sizes; raw counts vs response-corrected physical quantities; evidence, proposed UI scope and decisions for GPT review. No account, correspondence, purchase, hardware change or build; tell me before any download.

First, and only this: establish current main (git ls-remote) and a clean tree; run the served-manifest check against the live site (manifest sha first, then the 91 files, or the reviewed verifier unchanged); read the hub /status; discover and check your tools, deferred tools and browser surfaces; then report to me in a few lines when oriented and wait. Do not deploy, download data, run broad tests, or start an assessment or feature just because you got a handover. One item at a time, the next only on my go.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.
```
