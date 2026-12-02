# Mother Earth: next-thread handover after SIGNALS section 6 (next: recommend section 1 and/or 10, on Chad's go only)

2 Dec 2026 · Claude · records only. Times are UTC clock readings or labelled commit times (SAST = UTC + 2).

- **Location.** The main commit that carries this file is "this commit"; see `git log -1 -- reviews/2026-12-02-signals-handover-after-section6.md`.
- **Supersedes** `reviews/2026-12-02-signals-handover-after-section5.md`. That file stays in the repo as history; its section 3–5 facts still hold and are carried below.
- **Project copy:** `claude/HANDOVER-SIGNALS.md`, replaced in place.

**Bottom line:**
- **SIGNALS section 6, Seismic frequencies, is live and verified.**
  - Release: merge `6b6ec58` of candidate `6aa7ce4`, page only. The hub was not touched (`collector_version` 0.6.25 at 16:00:14 UTC).
  - Live checks: **99/99** at 15:53:50–15:54:28 UTC and again 15:59:06–15:59:50 UTC, with the pinned verifier fetched live and run unchanged.
  - Reviewed = approved = merged = deployed: the merge tree `d3157bcab61a6070a2411e46445c9cb3ba5b71ca` equals the candidate's tree, the tree GPT passed.
  - The short live functional check passed; one minor wording finding is carried (§5).
  - **Who checked what:** the live checks are **Claude's**. GPT's release review (PASS) was **pre-release**: GPT has **not** independently checked this release live.
- **Sections 3, 4 and 5 stay live.** Their files pass in the 99. Sections 4 and 5 were played against section 6 on the live page (one player).
- **Sections 3–6 are the completed sequence**, subject to the recorded release results.
- **Next in the agreed roadmap:** section 1 (Electromagnetic bands) and/or section 10 (Solar frequencies), choosing the better verified first. The new thread reads fresh main, the master spec, scope/sequence and the checklist, then **recommends** the next bounded assessment. This handover is not permission to start any assessment or build.
- **Testing workflow changed** (Chad raised it, GPT agreed): select tests for the changed feature, not blanket sweeps. See §4.
- **Unchanged:** the Animals feature branches stay preserved and parked, awaiting the separate IUCN update decision (that wait and its reminder have nothing to do with Signals testing). Private Sun B stays out of scope, and the Sun close-out stays held for B. CDIP stays parked.

## 1. Roles and talk style

- **Roles:**
  - **Chad** owns the project, chooses scope, and approves production with his own "Approve: …" line naming the exact candidate commit.
  - **Claude** implements, tests and prepares candidates. It deploys only after that approval, verifies live and keeps the records.
  - **GPT** reviews independently and is the spec partner. **GPT's suggested approval lines are never Chad's approval.**
- **Talk style:**
  - Call him "bro". Bottom line first, then short sections. No apologies or padding.
  - Times he reads are in SAST. Science times are in UTC, labelled.
  - Say up front what needs him at the Mac, and warn before anything long.
  - Tell him before any download (source, purpose, size); he is often on his phone. Send blocked links so he can try them in his own Chrome, and try again with his VPN on.
  - He relays GPT's reviews. Read GPT's files directly from `~/Documents/ChatGPT/Mother Earth/`.
- **Records:**
  - Every time is a clock reading or a labelled commit time.
  - File GPT reviews unchanged in `reviews/`, with a sha256 check against the Mac copy.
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
| Main at hand-over | **this commit**, records only. It follows `cb147b9` (release records), `b2c3e07` (records merge of `signals-seismic-ui` at `f5d77c5`) and `6b6ec58` (release). **Recheck with `git ls-remote origin main`.** |
| Section 6 release merge | `6b6ec58f0200718686afc082504f9e47052bcf78`, `--no-ff`, parents `48dd5a8` + `6aa7ce4`. Main reconfirmed `48dd5a8` at 15:51:30 UTC; pushed; `git ls-remote` showed it at 15:51:37 UTC. **Tree `d3157bca…71ca` = candidate tree.** |
| Section 6 candidate | `6aa7ce4718e30cebb9e7710578adb8430e03ec27`: payload `9ccf1f4` (SE_MAIN) plus the Animals maintenance commit. Preview r1 `fe304c4` (records head `32eb054`); first preview `f526aff` (records head `c7af2e2`). The broad sweep ran on `e3fb685` (pre-amend; served tree identical; only `phase1/animals-tab-ui.test.cjs` differs, by one break pattern). `e3fb685` was never pushed: it is preserved as `~/Documents/Mother Earth/_preserved/signals-seismic-sweep-e3fb685.bundle` (2,640,040 B, sha256 `e069e32314763a1a07e705921c17e19da0bda8f80f01487879999d55e94642b8`, prerequisite `48dd5a8`, verified on the Mac). |
| Approval | Chad: "Approve: release SIGNALS section 6, page only, by merging candidate 6aa7ce4718e30cebb9e7710578adb8430e03ec27 and pushing main." **Used up by this release.** |
| Chad's decisions, section 6 | Assessment go with small sample acquisition. Preview go with the recommended choices: event us6000jllz, station II.SUR.00.BHZ, padded 01:05–02:25 window, velocity default with a counts toggle, filter 0.004/0.008/8/9.5 Hz, 102.4 s / 25.6 s spectrogram, three spectra, predicted marks, full ×800 plus a P excerpt, a separate lazy module, one player across sections 4/5/6. He accepted the tested sound level. **P1:** fixed −200 to −60 dB. **P2:** 55,000 B module cap; 210,000 B first-open cap retained. |
| GPT reviews, section 6 (filed unchanged; 5/5 sha-equal to the Mac copies at close-out; **all pre-release**, none a live check) | Assessment: `reviews/2026-12-02-signals-section6-assessment-review-gpt.md` (REVISE R1–R4, `e5792237…943f`) and `…-section6-assessment-rev2-recheck-gpt.md` (PASS, `e3f0c144…fb93`). Preview: `…-signals-seismic-ui-preview-review-gpt.md` (REVISE R1–R3, `767ded4b…d14d`) and `…-ui-preview-r1-recheck-gpt.md` (PASS, `856c8ece…8593`). Release: `…-signals-seismic-release-rc-review-gpt.md` (**PASS**, `9b427cf4…6a3f`). |
| Served comparison in force | `reviews/evidence/2026-12-02-signals-seismic-manifest.json`: **99 files** (50 root page files + 49 assets), 15,679 B, sha256 `d66b56a2c1ed9f7ac1aeeab38a829cead48ec73f53fdad2b804dc741eba59619`. |
| Reviewed verifier | `reviews/2026-12-02-signals-seismic-live-verify.js`, 13,348 B, sha256 `719bdb7d57074340750a32bfcb7e537bba10298a493925d6ad91cc7b3e4f5916`. Run it unchanged in a tab on the live site: fetch its bytes, check the sha in the page, and evaluate those bytes **detached** (store the promise result on `window` and poll), because a browser-pane tool call times out at 45 s and a run takes about 40 s. |
| Live checks | Run 1 15:53:50–15:54:28 UTC and run 2 15:59:06–15:59:50 UTC: manifest gate true, 99/99, bad none (`reviews/evidence/2026-12-02-signals-seismic-live-verify-report.json`). |
| Functional (live, 15:55–15:59 UTC, real clicks) | Nothing fetched before Open. Open = 5 requests, ready. Full ×800 Play ran 0 → 4.5 s and ended (02:15:00 UTC); Stop → 0, 01:15:00. At volume 0.3, the P excerpt loads with one request and both elements sit at 0.3; it plays 01:28:40 → 01:38:00. Counts: one request, labelled "Raw digitiser output in counts…". Legend −200 … −60 dB; the pooled readout reads "highest of 7 cells drawn here". One player across sections 4/5/6. Sources `#signals-seismic`: 6 paragraphs, then Search; the shortcut is present. |
| Hub | **0.6.25, untouched** (`https://mother-earth.chadoberholzer.workers.dev/status`, read 16:00:14 UTC) |
| Rollback | `git revert -m 1 6b6ec58`, on Chad's authority, reviewed against later main. Then verify against section 5's manifest `reviews/evidence/2026-12-02-signals-animals-manifest.json` (91 files, `54f9ac44…2ae0`) with `reviews/2026-12-02-signals-animals-live-verify.js` (`2c85a767…60a2`). |
| Records | Release record: `reviews/2026-12-02-signals-seismic-release-record.md` (§6 close-out addendum). RC record: `reviews/2026-12-02-signals-seismic-release-rc.md`. Preview records: `reviews/2026-12-02-signals-seismic-ui-preview.md` and `…-preview-r1.md`. Assessment: `docs/concepts/SIGNALS-SECTION6-ASSESSMENT-AND-PROPOSAL.md` rev 2. RC logs: `reviews/evidence/2026-12-02-signals-seismic-rc/review-logs.tgz` (`bd9e45ac…0e3b`). Preview evidence: `reviews/evidence/2026-12-02-signals-seismic-ui-preview/` and `…-preview-r1/`. Assessment evidence: `reviews/evidence/2026-12-02-signals-seismic-step1/` and `…-step1-rev2/`. |
| Sections 3–5 (still live) | Section 5: merge `42fe011` of `302a370`; record `reviews/2026-12-02-signals-animals-release-record.md`. Section 4: merge `7e2cc53` of `437a362`. Section 3: merge `2dc0942` of `c7a4016`. Their manifests are superseded by section 6's (all 91 paths are in the 99). |

## 3. Reading order for the next thread

1. **`START-HERE.md`:** the §1 live lines at the top (section 6, then 5, 4, 3); the "SIGNALS SECTION 6 RELEASED" pointer; the standing rules; the lessons, newest first (2 Dec, SIGNALS section 6; then section 5; then 1 Dec, sections 4 and 3).
2. **`STATUS.md`**, newest entries (2 Dec).
3. **This file.**
4. **`docs/concepts/SIGNALS-CHECKLIST.md` rev 10.**
5. **`reviews/2026-12-02-signals-seismic-release-record.md`.**
6. **For the next section, only when Chad says go:**
   - `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`: the section named, "Access audit", "Shared implementation contract" and "Chunk order".
   - The section 4, 5 and 6 assessments (`docs/concepts/SIGNALS-SECTION{4,5,6}-ASSESSMENT-AND-PROPOSAL.md`, rev 2 each): the pattern, the rights and calibration reasoning, and the evidence hierarchy.
   - `signals-seismic.js`, `signals-animals.js` and `phase1/signals/build_seismic.py`: the player and spectrogram contract, owned optional jobs, pooled pixel readout, unquantized winners and the streamed body cap.
7. **Background, only if raised:**
   - **Animals:** Project `claude/HANDOVER-ANIMALS-WAITING.md`; branches `animals-assessment-rc` (`dbc6c30`) and `animals-prep` (`3760549`).
   - **Sun B:** `reviews/2026-12-01-sun-handover-after-additions.md` §4–§5 and branch `sun-isois-proto` (`9511538`).

## 4. Decisions and permissions in force

- **SIGNALS (Chad, 1 Dec)** is the active programme. Each chunk follows the full path: assess → proposal → GPT → Chad's go → branch preview → GPT → RC → Chad's own Approve line → release → records. Passing one chunk approves no other.
- **Section 6 decisions:** §2 above. The module is 51,657 B against a 55,000 B cap (**3,343 B headroom**). The first open is 199,668 B against 210,000 B.
- **Sections 3–5 decisions:** the previous handovers and STATUS.
- **Testing workflow: important change (2 Dec; Chad raised the time and thread-space cost, GPT agrees; now a standing rule in START-HERE §2):**
  - `phase1/animals-tab-ui.test.cjs` holds two separate concerns: the Animals functional checks, and historical whole-site preservation rules (the SG/SD/SA/SE pins and set-asides).
  - Select tests from the actual changed feature and the shared dependencies it affects.
  - Run the Animals functional checks when Animals or its dependencies change.
  - **Do not automatically extend the historical Animals pin and exception chain for every new feature.**
  - Reuse completed evidence when the relevant implementation and inputs are unchanged.
  - Run broader regression or deliberate-break packs when a concrete change, failure or shared-system risk warrants them, and explain why.
  - Preserve existing tests and disclose carried failures. This is not permission to hide failures or remove safeguards wholesale.
  - A small test-only separation can be proposed later. It is not another programme and not a prerequisite for anything (seismic is closed without it).
- **Next SIGNALS work (GPT, agreed roadmap):** section 1 (Electromagnetic bands) and/or section 10 (Solar frequencies), the better verified first; then sections 2/8 (reference spectra and Schumann resonances); the rest stay independent proposals. Preserve all twelve catalogue names, and keep 12A and 12B separate.
- **EarthScope:** FDSN dataselect needs an account from 15 Dec 2026 (station metadata stays anonymous; a separate anonymous AWS route exists for network II). The page uses retained derivatives only. **No account without Chad.**
- **Watkins and Orcasound:** enquiries sent by Chad; replies pending; no permission assumed; no correspondence without his instruction.
- **CDIP:** parked.
- **Animals:** the feature branches (`animals-assessment-rc`, `animals-prep`) stay preserved and parked, awaiting the separate IUCN update decision; that wait is unrelated to Signals testing. Any refresh must integrate current main (Signals navigation; Sources sections 3–6), not the parked snapshot.
- **Sun:** private B (IS☉IS) stays out of scope, with no public numbers. The overall Sun close-out stays held for B.
- **Not authorised without Chad's go:** any build, merge, deployment, hub change, data download, broad test run, account creation, provider enquiry or correspondence, hardware change, assessment start or feature start. Production also needs his own Approve line.

## 5. Unresolved findings, verification gaps and testing limits (carried, not resolved)

- **Section 6, live finding (checklist E13):** after a recording plays to its natural end, the status line keeps "Playing the …". The `ended` handler in `signals-seismic.js` stops the cursor loop but does not update `ss-pmsg`. Wording only; playback, Stop and the clock are correct. A fix changes the module and needs its own review and Approve. No suite checks the natural-end message.
- **Section 6, GPT's nonblocking note (E14):** `S.pool` keeps the latest pixel maps after `clearView` (bounded).
- **Section 6, devices and engines:** no second engine, real phone, Safari/iOS audio unlock, screen reader, hardware audio timing or real bfcache navigation. Headless Chromium and Claude's browser pane only. No independent GPT live check after release (GPT's release review is pre-release).
- **Section 6, science** (on the page and in Sources):
  - Absolute UTC accuracy is not independently established; "timing quality 100" and clock-locked are reported metadata.
  - Arrivals are iasp91 predictions from USGS origins, not picks. M6.7 aftershock waves overlap from about 01:38; the association is tentative.
  - Peaks are of the processed 0.008–8 Hz recording, not total or permanent ground motion. Magnitude is not station amplitude.
  - The digitiser's full scale is undocumented (no clipping found).
  - The spectrogram's bottom and top rows reach into the filter transition bands (stated on the page).
- **Section 6, testing:**
  - The broad sweep logged on `e3fb685`, then I amended to `6aa7ce4`. This repeats section 5's lesson 1, mitigated by re-running the Animals suite and all 102 breaks on `6aa7ce4`, an identical served tree, and the preserved bundle.
  - The leave-page release, delayed orderings, failure and text-only states and keyboard inspection were covered by the suites only, not repeated live.
  - Sizes are local (static server, no compression).
- **Sections 3–5:** the earlier handovers' §5.
- **Test debt:** the two stale Animals tamper definitions (`tl-script-edited`, `mh-sources-section-edited`). `smoke-fixes` has 11 FAIL lines, identically on main.
- **Sun** (carried): A provider constants; C NRL equivalence; B unresolved; idle render pausing deferred.

## 6. Checklist status (`docs/concepts/SIGNALS-CHECKLIST.md` rev 10)

| Status | Items |
|---|---|
| Done | Section 3: G0–G8. Section 4: S0–S9. Section 5: A0–A7, A9. **Section 6: E0–E3, E5–E12 (assessment, preview, r1, RC, release), E15 close-out** |
| Closed | G9; A13; **E16 the pre-amend sweep commit `e3fb685` (bundle preserved)** |
| Not done (optional) | A8 and **E17**: independent GPT live checks of sections 5 and 6 |
| Remaining | Sections 1, 10, 2, 8, 7, 9, 11, 12A, 12B (next only on Chad's word; GPT's order 1/10 then 2/8) |
| Deferred | G10, G13; S10, A10 and **E18** (second engine, phones, Safari, screen readers, bfcache) |
| Carried | G11, G12, G14; S11, A11, **E4 (EarthScope account from 15 Dec), E13 (natural-end wording), E14 (`S.pool`)**; S12 smoke-fixes baseline; A12 listening note |

## 7. Access, tools and browser surfaces

**Chad's access paragraph, verbatim:**

> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

**Surfaces that worked this thread.** Discover them again; many are deferred and load via ToolSearch.

- **Mac** (`mcp__remote-devices__*`):
  - **Connected folders:**
    - `/Users/chadobie/Documents/Mother Earth` (`~/mnt/Documents--Mother Earth`; the repo mirror, `_source-data`, `_preserved`, `_sync-preserved`)
    - `/Users/chadobie/Documents/ChatGPT/Mother Earth` (GPT's folder: our packets go in it; GPT's files are read only)
    - `/Users/chadobie/Downloads`
    - `/Users/chadobie/mother-earth`
  - **`device_bash`** runs in a Linux VM with `git`. It reaches GitHub (clone there for blob and history checks), but not github.io.
  - **Moving files:** `device_stage_files` (Mac → container, `/mnt/user-data/uploads/<folder>/…`) and `device_commit_files` (container `/mnt/user-data/outputs/…` → Mac). Check hashes on the Mac.
  - **Delete permission** is per session; it was granted this session.
- **Browser pane** (`mcp__remote-devices__Claude_Browser__*`, the preferred browser):
  - GitHub is signed in. **Branch deletes work on the branches page**, because the push proxy refuses them. Set the viewport to 1400 × 900, filter with `?query=<prefix>`, click the trash icon by coordinate (refs were off-canvas), confirm with `git ls-remote`, then reset to `preset: desktop`.
  - It reaches github.io, the hub and EarthScope/USGS (used for the section 6 sample).
  - Tool calls time out at 45 s: run long work detached and poll.
  - **Clicking a radio's label ref can miss:** a ref click landed on the label's point and didn't select. Click the control itself, from a fresh screenshot.
- **Chrome extension:** available; not needed this thread.
- **Cloudflare:** the hub `/status` is public; the tools were not needed.
- **Compute:** the claude-science compute kernel (Python 3.13.18, ObsPy 1.5.2, NumPy, SciPy, soundfile, Pillow) runs `build_seismic.py` and its tests. It sees `/tmp` and `/mnt/user-data/uploads`. The container's own `python3` lacks ObsPy and soundfile.
- **Container:**
  - git push through the proxy works.
  - The proxy refuses `git push --delete`, hub reads (`workers.dev`) and github.io (curl returns 000). Use the browser pane for live checks.
  - `add_repo`/`register_repo_root` may be needed once per session before pushes work.
- **Real blockers:** none known.

## 8. Fresh-container test setup and baseline exceptions

Only needed when a change needs testing. **Select tests by the §4 workflow:** the changed feature and its shared dependencies; Animals functional checks only when Animals or its dependencies change; no automatic extension of the Animals preservation pins; broader packs only with a stated reason. The full lists below are the inventory to choose from, not a checklist to run every time. Run suites **serially** from a detached worktree frozen at the commit under test, and **never amend a commit once a logged run has used it**: make a new commit instead.

- **Setup:**
  - Clone, then `git fetch --depth=1000`.
  - `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`.
  - Install into `/home/claude/spike`: `globe.gl@2.45.0` (missing in a fresh container: `npm install --no-save globe.gl@2.45.0`), Playwright, the `@fontsource` packages and `pngjs`.
  - Static server `python3 -m http.server 8899 --bind 127.0.0.1` in the tree under test.
- **Signals, section 6:**
  - `phase1/signals-seismic-ui.test.cjs`: **71** checks; **24** breaks (`BREAK=<name>`): eager-load, no-hash, stale-adopt, no-abort, counts-labelled-as-velocity, peak-as-total, missing-prefilter-note, transition-unstated, predicted-shown-as-pick, timing-claim, readout-overprecise, two-players, no-volume-inherit, autoplay, no-hidden-pause, no-leave-reset, speed-undeclared, gain-undeclared, partial-panel, summary-unchecked, opt-no-cancel, no-text-fallback, live-wording, budget-over.
  - `phase1/signals-seismic-targeted.test.cjs`: **53** checks; **7** breaks: adopt-unowned, cancel-keeps-media, pending-play-enabled, pointer-unpooled, pool-no-colmax, utc-no-round, cap-after-read.
  - `node phase1/signals/seismic_sri.mjs --check` (key `202612021600`).
  - In the claude-science kernel: `SIGNALS_SEISMIC_SRC=<staged _source-data/signals-seismic/> python phase1/signals/test_build_seismic.py` (**23**) and `python phase1/signals/build_seismic.py assets/signals/seismic --check --module signals-seismic.js` (7 files byte-identical).
- **Signals, sections 3–5:**
  - `signals-animals-ui` 108 (23 breaks).
  - `signals-sound-ui` 86 (19 breaks).
  - `signals-ui` 66; `signals-nav` 3,886.
  - `SIGNALS_SRC=<staged …/signals-ndbc/ndbc-41025-swden-2026-10-qc.txt> python3 phase1/signals/test_build_swell.py` 33. **The value is the file, not the folder.**
  - `test_build_animals.py` 25 (needs `SIGNALS_ANIMALS_SRC` and `SIGNALS_SOUND_SRC`).
- **Manifest:** `node phase1/moonsci/served_manifest.mjs --check` (**99** files).
- **Animals:** `phase1/animals-tab-ui.test.cjs` **390** checks.
  - Pins: SE_MAIN `9ccf1f4` / SE_PARENT `48dd5a8` (section 6); SA `7980d84`/`aae04b0`; SD `b8e6ab5`/`1d16544`; SG `3c68a96`/`c05744c`. Set-aside order is newest first: `sv = f => sgOff(f, sdOff(f, saOff(f, seOff(f, served(f)))))`.
  - Section-13 breaks with `SECTIONS=13 BREAK=<name>`: **100/102 caught** (the two stale ones "did not apply").
  - **After adding page text, grep every existing break string for uniqueness:** section 6's shell repeated section 4's status sentence.
- **Other inputs:**
  - `moon-height-ui` needs `LOLA_SRC=<staged _source-data/moon-lro-science-12a/>` (120/0).
  - `moon-lolapts-ui` defaults to the staged `…/_source-data/moon-lro-science-12b` (125/125).
- **Baseline exceptions** (identical FAIL lines on main `48dd5a8`): kept-ui 18/3; osmc-reliability-ui 40/1; quakes-ships-status-ui 123/1 (live hub data); ux-round1 33/1; timeline-mixed-assets 15/3; smoke-fixes (11 FAIL lines).
- **By design:** tides-ui T1a fails on any branch that changes an existing file outside the Tides navigation list (main 60/0).
- **Sun suites and pip setup:** `reviews/2026-12-01-sun-handover-after-additions.md` §8.

## 9. Cleanup done at this close-out

- **Branches** (tips confirmed in main on full history, 0 ahead):
  - **Deleted on GitHub** via the branches page, and locally: `signals-seismic-ui` (`f5d77c5`) and `signals-seismic-assess` (`51fb612`).
  - **Kept** (unique work or other workstreams; commits ahead of main): `animals-assessment-rc` `dbc6c30` (27), `animals-prep` `3760549` (3), `sun-isois-proto` `9511538` (5, private B), `cape-town-public-proposal` `3608a5c` (1), `cape-town-station-rc` `8012a0f` (10), `earth-from-space-fixtures-rc` `9457622` (7), `earth-from-space-rc` `e9242a4` (73), `earth-from-space-stage-d-docs-r2` `496ec79` (1), `widths-preview-rc` `2b20b0a` (3).
- **Preserved:** `_preserved/signals-seismic-sweep-e3fb685.bundle` (see §2).
- **Mac Downloads:** **7 files, 633,558 B** removed: the six `sig6-*` downloads and a duplicate dataselect hour, each sha256-equal to an entry in `_source-data/signals-seismic/SHA256SUMS`, whose 6 files all pass.
- **GPT folder:**
  - Our **5 section 6 packet folders** removed (**114 files, 5,272,530 B**). 104 were byte-identical to git blobs.
  - The 10 unique files (five MESSAGE-FOR-GPT notes and five PACKET-SHA256SUMS) were archived first to `_preserved/gpt-packets-signals6-2026-12-02-unique-files.tgz` (7,685 B, sha256 `96663d9e03a6c3bb414015500b38829a001534fcd193c2ba9035806fa1f2a1dd`; verified 10/10 byte for byte).
  - **GPT's own five section 6 review files are kept.**
- **Mac mirror, `_sync-preserved` and Project:** results in STATUS (the close-out entry after this file).
- **Kept on purpose:**
  - All of `_source-data`, including `signals-seismic/` (6 data files, `CHECKPOINTS.md`, `SHA256SUMS`, `fetch-log.json`), `signals-animals/`, `signals-sound/` and `signals-ndbc/`.
  - `_preserved`.
  - GPT's review files.
- **Container:** worktrees (`/tmp/rc6tree`, `/tmp/rc6am`, `/tmp/rc6main`) removed; the rest of the scratch and the static server at close-out (STATUS).

## 10. Next agreed action and its boundaries

1. **Read in:** START-HERE (§2 standing rules, including the new testing rule; the live lines and section 6 pointer; lessons), STATUS (newest), this file, the checklist rev 10. Establish main with `git ls-remote origin main` and a clean tree.
2. **Served-manifest check:** fetch the live `reviews/evidence/2026-12-02-signals-seismic-manifest.json` and confirm sha `d66b56a2…9619`. Then check its 99 files, or run the reviewed verifier unchanged (detached) from a tab on the live site. Read the hub `/status` (expect `collector_version` 0.6.25).
3. **Access:** discover and check tools, deferred tools and browser surfaces; say which work, and name any session permission that genuinely needs renewing (Mac delete permission is per session).
4. **Report to Chad when oriented,** in a few lines, then wait. GPT's reviewer-thread handover follows separately, after the new Claude thread confirms its starting state.
5. **Then, as a recommendation only:** read fresh main, `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md` (§1, §10, "Access audit", "Shared implementation contract", "Chunk order"), `docs/concepts/SIGNALS-SCOPE-AND-SEQUENCE.md` and the checklist, and recommend the next bounded docs-only assessment: section 1 (Electromagnetic bands) and/or section 10 (Solar frequencies), whichever is better verified first, with reasons. Start nothing until Chad says go. Other options he may pick instead: the E13 wording fix (a small module change needing its own preview, review and Approve), a small test-only separation, or another workstream.
6. **Boundaries:**
   - No deploy, data download, broad test run, account, correspondence, hardware change, build, assessment or feature start just because a handover exists.
   - One item at a time, the next only on his go. Tell him before any download.
   - Testing is selected, not blanket (§4).
   - Animals branches stay preserved and parked (IUCN decision, unrelated to Signals); private Sun B out of scope; no EarthScope account without Chad.

## 11. Opening message for the next thread (copy and paste as one block)

```
Mother Earth, new thread. Programme: SIGNALS. Sections 3–6 are live and closed out. Next in the agreed roadmap: section 1 (Electromagnetic bands) and/or section 10 (Solar frequencies), the better verified first. You recommend; nothing starts until I say go.

Read START-HERE.md first (§2 standing rules, including the new testing rule; the top live lines; the "SIGNALS SECTION 6 RELEASED" pointer; lessons, newest first), then STATUS.md (newest first), then reviews/2026-12-02-signals-handover-after-section6.md (Project copy claude/HANDOVER-SIGNALS.md), then docs/concepts/SIGNALS-CHECKLIST.md rev 10. Also read my memory and search past chats so you know who I am and what we've built.

State: SIGNALS sections 3 (Ocean swell), 4 (Underwater sound), 5 (Animal calls) and 6 (Seismic frequencies: one hour of GSN station SUR at Sutherland as the M7.8 Türkiye earthquake's waves arrived) are live. Section 6: Approve line on candidate 6aa7ce4; release merge 6b6ec58, page only, tree equal to the reviewed candidate; hub 0.6.25 untouched. Served comparison in force: reviews/evidence/2026-12-02-signals-seismic-manifest.json (99 files, sha d66b56a2…9619); reviewed verifier reviews/2026-12-02-signals-seismic-live-verify.js (sha 719bdb7d…5916). Claude verified 99/99 live twice and ran the short live functional check; GPT's release review (PASS) was pre-release and GPT has not checked this release live. Carried: after a natural end the section 6 status line keeps "Playing the …" (wording only; checklist E13), plus the limits in the handover §5. Rollback: git revert -m 1 6b6ec58.

Testing workflow (changed, standing rule in START-HERE §2): select tests from the actual changed feature and its shared dependencies; run the Animals functional checks only when Animals or its dependencies change; don't automatically extend the historical Animals preservation pins for every new feature; reuse completed evidence when the relevant implementation and inputs are unchanged; run broader regression or deliberate-break packs only when a concrete change, failure or shared-system risk warrants them, and say why; keep existing tests and always disclose carried failures.

Parked: the Animals feature branches stay preserved and parked, awaiting the separate IUCN update decision (unrelated to Signals testing). Private Sun B stays out of scope. CDIP parked. Watkins/Orcasound replies pending, no correspondence without me. No EarthScope account without me.

First, and only this: establish current main (git ls-remote) and a clean tree; run the served-manifest check against the live site (manifest sha first, then the 99 files, or the reviewed verifier unchanged); read the hub /status; discover and check your tools, deferred tools and browser surfaces; then report to me in a few lines when oriented and wait. After that, on my word, read fresh main, the master spec, scope/sequence and the checklist, and recommend the next bounded assessment (section 1 and/or 10), with reasons. Do not deploy, download data, run broad tests, or start an assessment or build just because you got a handover. One item at a time, the next only on my go. Tell me before any download. GPT's reviewer-thread handover follows separately.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.
```
