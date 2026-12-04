# Mother Earth: next-thread handover after SIGNALS section 8 (next proposed: section 7, Infrasound — on Chad's go only)

4 Dec 2026 · Claude · records only. Times are UTC clock readings or labelled commit times (SAST = UTC + 2).

- **Location.** The main commit that carries this file is "this commit"; see `git log -1 -- reviews/2026-12-04-signals-handover-after-section8.md`.
- **Supersedes** `reviews/2026-12-04-signals-handover-after-section2.md`. That file stays in the repo as history; its facts for sections 1–6 and 10 still hold.
- **Project copy:** `claude/HANDOVER-SIGNALS.md`, replaced in place.

**Bottom line:**
- **SIGNALS section 8 (Schumann resonances) is live, verified and closed out:** Nagycenk (NCK, Hungary) vertical-electric-field peak frequencies of modes 1–3, 10–20 February 2023, one value per 30-minute source UT label (528 per mode), three stacked panels with the source's three missing labels (19 Feb 18:30, 19:00, 21:30 UT) as separate breaks; readout at the source's resolution (0.001 / 0.01 / 0.01 Hz); static explanation, illustrative diagram (schematic path only) and summary table; amplitude, models and event interpretation left out. Source: Zenodo record 13220677 v2.0 (Sátori, Bozóki, Prácser 2024), CC BY 4.0. Loaded only on Open.
- **Release identity** (checked in git, release record §2 and §8):

  | Role | Commit |
  |---|---|
  | GPT-passed payload (preview) | `8898ac53ca29aac1c584fb2c1070eaec5169b344` |
  | GPT-passed RC | `ea09be37fe69d68c38daa499f66b0bb21369023d` |
  | Chad-approved head (records-only) | `74efdd7502ec9aae98794dc3e2069c5c87e46d73` |
  | Release merge (deployed) | `20cefc9368b7b69907da9d96a65d559e468345d7`, tree `80a48213a5df791eea5731da89dab643327eac75` = the approved head's tree |
  | Records main when GPT checked | `37171946451856dd6ca1dde58aabef7db9a8b6bd` |

  - The commits differ by role; **all 139 served paths are the same git blob at all five.**
  - Page only. Hub untouched: 0.6.25, read 08:53:01 UTC.
- **Live check (Claude):** pinned verifier sha-checked on the live site and run unchanged: `manifest_ok` true, **139/139** (08:49:13.403–08:50:05.804 UTC); live inspection 08:51:08–08:51:31 UTC.
- **GPT independent live functional smoke: PASS, no rollback** (08:56:05–08:56:34 UTC; bounded desktop smoke, not a served-integrity sweep).
- **Sections 1–6 and 10 stay live,** as do the logo and the Animals assessment card.
- **Next (GPT's close-out recommendation):** section 7, Infrasound. Read in, report, then **hold**. On Chad's go only: a bounded docs-only assessment of one historical BGR derived detection product, one station, a small interval (§10). This handover is not permission to start it.

## 1. Roles and talk style

- **Roles:**
  - **Chad** owns the project, chooses scope, and approves production with his own "Approve: …" line naming the exact candidate commit.
  - **Claude** implements, tests and prepares candidates. It deploys only after that approval, verifies live and keeps the records.
  - **GPT** reviews independently and is the spec partner. **GPT's suggested approval lines are never Chad's approval.** (This thread Claude drafted Chad's Approve line on request; it became his approval only when he sent it himself.)
- **Talk style:**
  - Call him "bro". Bottom line first, then short sections. No apologies or padding.
  - Times he reads are in SAST. Science times are in UTC, labelled.
  - Say up front what needs him at the Mac, and warn before anything long.
  - Tell him before any download (exact files, purpose, size); he is often on his phone. Pages with a bot check: open them in his Chrome extension and tell him straight away so he can click the verify button himself (never complete a CAPTCHA). If a site still rejects, tell him and he'll switch his VPN on for a retry.
  - He relays GPT's reviews. **Read GPT's files directly from `~/Documents/ChatGPT/Mother Earth/` (connected as `ChatGPT--Mother Earth`), and look there for new GPT files before writing "none filed".**
- **Records:**
  - **Every time is a pasted clock reading or a labelled commit time. Never type one, not even as a placeholder** (section 8 lesson 7).
  - **Copy hashes whole from tool output; abbreviate prefix and suffix from the same hash.**
  - File GPT reviews and their evidence zips unchanged in `reviews/` at each review, with a sha256 check against the Mac copy and the zip members against its MANIFEST.
  - Preserve before overwriting Mac copies into `_sync-preserved/<UTC>-<tag>/<path>`, never beside the file.
  - Never rewrite history in a record; append corrections.
  - No personal contact data in the repo.
- **Housekeeping Chad wants done without asking:**
  - Delete merged branches once their tips are confirmed in main on full history.
  - Clean up Mac and Project files that are safely retained elsewhere.
  - Mac delete permission is per session (`device_request_delete_permission`); it was granted this session for the Mother Earth folder and Downloads.

## 2. Main, releases, live state and evidence

| | |
|---|---|
| Main at hand-over | **this commit**, records only. It follows `3717194` (release records) and `20cefc9` (release). **Recheck with `git ls-remote origin main`.** |
| Section 8 release merge | `20cefc9`, `--no-ff`, parents `03b8e64` (main, confirmed by `ls-remote`) and `74efdd7`. Commit time 08:47:05 UTC; pushed 08:47:17 UTC (clock), no force. Tree `80a48213…` = `74efdd7`'s (checked before the push). Pages "pages build and deployment" run #1299 for `20cefc9`: success, created 08:47:18, completed 08:48:38 UTC (GitHub API read in the pane). |
| Approval | Chad, verbatim: "Approve: release SIGNALS section 8 (Schumann resonances) from signals-schumann-rc at 74efdd7502ec9aae98794dc3e2069c5c87e46d73 — payload 8898ac5, 139-path manifest e94e0791…70b3, pinned verifier f52d15db…8929. Merge to main without force-push, deploy via Pages, run the pinned verifier unchanged and require manifest_ok true and 139/139, inspect the live section and save the evidence." **Used up by this release.** |
| Candidate history | Assessment rev 1 (`edd82c5`) → GPT feasibility PASS, REVISE R1/R2 → rev 2 (`45f0500`) → GPT recheck PASS → rev 2.1 D2 tidy (`03b8e64`) → Chad's D1–D9 and build go → preview `8898ac5` → GPT PASS for RC preparation → Chad accepted the static growth and gave the RC go → RC `ea09be3` → GPT RC PASS → records-only head `74efdd7` (GPT RC review filed, checklist summary corrected). |
| Chad's decisions, section 8 | Assessment rev 2.1 §10, all as recommended, accepted 4 Dec: D1 10–20 Feb 2023 f1–f3 30-min UT; D2 amplitude out (paper reports a.u.; calibration unverified); D3 plot at source labels with the "averaging interval's position … is not documented" caption; D4 no daily-cycle view; D5 static illustrative diagram, schematic path, no wavelength/mode shape; D6 no model files; D7 no 15 Feb interpretation; D8 long-term series later and separate; D9 caps data ≤ 11,000 B, module ≤ 16,000 B (estimate), first open ≤ 27,000 B. Plus: accepted the static `signals.html` growth of +8,580 B (1,580 B over the ≤ 7,000 B estimate). |
| Measured | Module `signals-schumann.js` 13,195 B (5,611 B gzip; live 5,898 B transferred); data `nck-2023-02-10-20-freq.json` 9,655 B (sha256 `6ae49fab…d6cd`; live 2,863 B transferred); first open 22,850 B in 2 requests; `signals.html` +8,580 B, `sources.html` +4,523 B against `03b8e64`. SRI key `202612040932`. |
| GPT reviews, section 8 (all filed unchanged, sha equal to the Mac copies) | Assessment review `reviews/2026-12-04-signals-section8-assessment-review-gpt.md` (`781072a0…cb85`, zip `fa1ac9d4…a359`); rev 2 recheck PASS `…-section8-assessment-rev2-recheck-gpt.md` (`272a2678…c63c`, zip `f901f878…320e`); preview review PASS `…-signals-schumann-ui-preview-review-gpt.md` (`961bf4c7…d62d`, zip `ca981094…1fc8`); RC review PASS `…-signals-schumann-release-rc-review-gpt.md` (`d6888be1…28e5`, zip `bb8cc78a…d8b1`); live smoke PASS `…-signals-schumann-live-smoke-gpt.md` (`cb397231…a788`, zip `66e86d3a…a1a7`). Zips in `reviews/evidence/<same name>/`. |
| Served comparison in force | `reviews/evidence/2026-12-04-signals-schumann-rc-manifest.json`: **139 paths**, 22,875 B, sha256 `e94e0791ffcb63bac6fc1074428edc18f0329675ce6d2674c4e16179a0fd70b3`. Extends the section 2 manifest `reviews/evidence/2026-12-04-signals-spectral-rc-manifest.json` (136, `3825ca5f…7bc2`): added 3, changed 2 (`signals.html`, `sources.html`), removed 0. Written by `phase1/signals/release_manifest.mjs` (base-extending; refuses overwrites; covers `assets/signals/landsat/`, `spectral/`, `schumann/`). |
| Reviewed verifier | `reviews/evidence/2026-12-04-signals-schumann-rc-live-verify.js`, 18,032 B, sha256 `f52d15db8a710c6e0f64787b05ed4809cb92e1be67124aa96cf8e7b4dba08929`. To run unchanged: from a no-CSP page on the site (e.g. the manifest URL), fetch its bytes, check the sha in the page, then `(0,eval)` those bytes **detached** (store the promise result on `window`, poll). A run took 52 s. **Pass = `manifest_ok === true` AND 139/139** (GPT showed a corrupted manifest byte gives `manifest_ok: false` while the 139 asset checks still pass). |
| Live check | 08:49:13.403–08:50:05.804 UTC: manifest gate true, 139/139, bad none. Report `reviews/evidence/2026-12-04-signals-schumann-live-verify-report.json` (29,323 B, `9053246e…8187`): **rebuilt from the manifest and the run's scalars, then verified byte-identical** to the pane's own `JSON.stringify(report, null, 2)` by length and SHA256 (all statuses 200). |
| Live functional check | Claude 08:51:08–08:51:31 UTC (`reviews/evidence/2026-12-04-signals-schumann-release/live-inspection.json`): nothing fetched before Open; on Open exactly module + data; 3 pieces and 525 points per mode; readouts at 10 Feb 00:00, 19 Feb 18:30 (no value) and 19:30 (valued); static table; no audio; synthetic leave → idle, reopen ready; Sources live. No screenshot file (the container cannot reach github.io). GPT's independent smoke 08:56:05–08:56:34 UTC repeated the functional points and followed the Sources link. |
| Source recheck | Zenodo record metadata 08:30:20 UTC (pre-freeze): v2.0, cc-by-4.0, updated 2026-04-30T13:21:50Z, the three used files' sizes and MD5s equal (`reviews/evidence/2026-12-04-signals-schumann-rc/zenodo-recheck-2026-12-04.json`). |
| Hub | **0.6.25, untouched.** Read at release 08:53:01 UTC (`/status` `collector_version`). |
| Rollback | `git revert -m 1 20cefc9`, on Chad's authority, reviewed against later main. Then verify against the section 2 manifest (136 paths, `3825ca5f…7bc2`) and its verifier `…-spectral-rc-live-verify.js` (`3b1b2932…504d`). |
| Records | Release `reviews/2026-12-04-signals-schumann-release-record.md` (§8 close-out). RC packet `…-signals-schumann-release-rc.md` (§9 final head). Preview record `…-signals-schumann-ui-preview.md`. Assessment `docs/concepts/SIGNALS-SECTION8-ASSESSMENT-AND-PROPOSAL.md` rev 2.1 with evidence `reviews/evidence/2026-12-04-signals-schumann-assessment/`. REGISTER Zenodo 13220677 entry (live). Sources `#signals-schumann`. |
| Sections 1–6, 10 (still live) | Section 2: merge `7886f89` of `ab5bb21`. Section 1: `049d1a3` of `272413f`. Section 10: `112731a` of `ece7f0f`. Section 6: `6b6ec58` of `6aa7ce4`. Section 5: `42fe011` of `302a370`. Section 4: `7e2cc53` of `437a362`. Section 3: `2dc0942` of `c7a4016`. All their files are in the 139. |

## 3. Reading order for the next thread

1. **`START-HERE.md`:** the §1 live lines at the top (section 8 first); the "SIGNALS SECTION 8 RELEASED AND CLOSED OUT" pointer; the §2 standing rules, including the testing rule; the lessons, newest first (4 Dec section 8, then 4 Dec section 2 …).
2. **`STATUS.md`**, newest entries (4 Dec).
3. **This file.**
4. **`docs/concepts/SIGNALS-CHECKLIST.md` rev 41.**
5. **`reviews/2026-12-04-signals-schumann-release-record.md`** (§2–§5 identity and checks, §7 carried limits, §8 close-out).
6. **For section 7, only when Chad says go:**
   - `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`: section 7 ("Infrasound"), the access-audit row "BGR infrasound products", the shared implementation contract and chunk order;
   - `docs/concepts/SIGNALS-SCOPE-AND-SEQUENCE.md`;
   - the section 8 assessment rev 2.1, for the latest pattern (source pins, measured vs derived, time-label caution, data/failure contract §8.3, measured costs, decisions list).
7. **Background, only if raised:**
   - **Animals:** Project `claude/HANDOVER-ANIMALS.md` (standby); branch `animals-prep` (`3760549`).
   - **Sun B:** `reviews/2026-12-01-sun-handover-after-additions.md` §4–§5; branch `sun-isois-proto` (`9511538`).
   - **Watkins:** Mac `research/signals-correspondence/2026-12-03-watkins/CORRESPONDENCE-LOG.md`.

## 4. Decisions and permissions in force

- **SIGNALS (Chad, 1 Dec)** is the active programme. Each chunk follows the full path: assess → proposal → GPT → Chad's go → branch preview → GPT → RC → Chad's own Approve line → release → records. Passing one chunk approves no other.
- **Section 8 decisions:** §2. Headroom: data 1,345 B under 11,000 B; module 2,805 B under the 16,000 B estimate; first open 4,150 B under 27,000 B.
- **Testing workflow (standing rule, START-HERE §2):**
  - Select tests from the actual changed feature and its shared dependencies.
  - Run Animals checks only when Animals or its dependencies change.
  - **Do not extend the historical Animals preservation pins.**
  - Reuse completed evidence when implementation and inputs are unchanged.
  - Rerun breaks only where code or assumptions changed.
  - Prove new tests bite on the old code (for a new feature, with targeted break controls; a whole new suite failing on a page without the feature proves nothing per control).
  - Run broader packs only with a stated reason. Keep tests and disclose carried failures.
  - **Test 19b:** `signals-animals-ui` 19b is a historical whole-page growth gate measured against `origin/main` (it reported +8,580 B for section 8). Keep it and its failure evidence; don't raise it, don't use it as validation, don't start a cleanup programme.
- **Next SIGNALS work (GPT, 4 Dec close-out), on Chad's go only:** section 7, Infrasound.
  - **What:** a bounded docs-only assessment of **one historical BGR derived detection product, one station and a small interval**, following master spec §7.
  - **Establish:** access and rights (the spec records CC BY 4.0 ZIP products, retrieval untested); time aggregation; frequency, direction and quality definitions; acquisition size.
  - Detection summaries are **not** raw waveforms or audio; no fabricated audio; an arrival direction is not a source location; no automatic event classification; historical, never current.
  - **No section 7 files are selected or verified yet.**
  - **Limits:** tell Chad before downloads. No CTBTO application, account, provider correspondence, bulk acquisition or build.
  - Preserve all twelve catalogue labels; keep 12A and 12B separate. Sections 9, 11, 12A, 12B stay independent proposals.
- **Section 8 follow-ups:** Zenodo metadata recheck yearly and before any rebuild (REGISTER). 390 px x-axis caption clipping: later polish, with its own review. Long-term 1994–2014 series (D8) and model panel (D6): separate future proposals, only on Chad's go.
- **Section 2 follow-ups:** ScienceBase metadata recheck yearly and before any rebuild. No band overlay (D5).
- **Section 1 follow-ups (not started):** Sentinel-2 pairing and radar/microwave (deferred). USGS checksum recheck yearly and at any Collection 2 notice.
- **Section 10 follow-ups:** solar-image pairing (D5), later. NOAA's same-version v2-2-2 re-release on 18 Dec 2026: recheck bytes before any rebuild.
- **Watkins:** Chad's application went out 3 Dec 05:42 SAST; reply pending; no permission assumed; no correspondence without him. **Orcasound:** reply pending.
- **EarthScope:** an account is needed for dataselect from 15 Dec 2026. **No account without Chad.**
- **CDIP** is parked. **Animals** is on standby (its own handover). **Private Sun B** is out of scope; the Sun close-out stays held.
- **Not authorised without Chad's go:** any build, merge, deployment, hub change, data download, broad test run, account, provider enquiry or correspondence, hardware change, assessment start or feature start. Production also needs his own Approve line.

## 5. Unresolved findings, verification gaps and testing limits (carried, not resolved)

- **Section 8 (R12):** real phones, Safari or a second engine, screen readers, real bfcache (synthetic `pagehide`/`pageshow` only, in the suite and live; GPT's Back navigation reloaded the page), slow real networks, hardware; the 390 px x-axis caption clipping (GPT, nonblocking).
- **Section 8 source qualifications:** the averaging interval's position relative to each 30-minute label is not documented; amplitude is in arbitrary units with no documented calibration (not shown); no per-value quality flags; one station; the 1994–2014 file has no per-month counts; the 1996 file has no time column. Latest-version discovery rests on Claude's versions-API read (GPT's versions widget failed).
- **Section 8 test record:** `signals-animals-ui` 107/108 (19b, +8,580 B), disclosed historical gate. GPT could not run the headless UI suite (its Chromium was missing); 98/98, the 25 breaks and the shared suites are Claude's evidence.
- **Project:** the section 8 preview record and RC packet could not be deleted from the Project (the session's safety check refused); they remain, identical to git. Same as the two section 2 GPT review copies.
- **Section 2 (carried):** F10 devices/engines; F11 synthetic leave/reopen, retry not injected live; F12 science/source qualifications; F13 19b; F14 ScienceBase recheck cadence; F9 no independent GPT live check.
- **Section 1 (carried):** L10 devices/engines/bfcache; L11 Animals baseline 349/42; L12 science limits (`stqa-positive` not run); L13 reconstructed live report; L9 no independent GPT live check.
- **Section 10 (carried):** X12–X16; X11 independent live check not done.
- **Section 6 (carried):** E13 (natural-end "Playing …" wording; a fix needs its own review and Approve); E14 (`S.pool` retention).
- **Sections 3–5:** the earlier handovers' §5.
- **Test debt:** `smoke-fixes` (11 FAIL lines, identical on main); the two stale Animals tamper definitions.
- **Sun** (carried): A provider constants; C NRL equivalence; B unresolved.

## 6. Checklist status (`docs/concepts/SIGNALS-CHECKLIST.md` rev 41)

| Status | Items |
|---|---|
| Done | Section 3: G0–G8. Section 4: S0–S9. Section 5: A0–A7, A9. Section 6: E0–E3, E5–E12, E15. Section 10: X0–X10. Section 1: L0, L1, L2, L2a, L2b, L2c, L3, L3d, L5, L6, L7, L8. Section 2: F0, F1, F2, F2a, F2b, F2c, F3, F4a, F5, F6, F7, F8. **Section 8: R0–R11** (R3 done by GPT; R11 GPT live smoke) |
| Superseded | L3a–L3c; F4 |
| Closed | G9; A13; E16 |
| Not done (optional) | A8, E17, X11, L9, F9: independent GPT live checks |
| Remaining | Sections **7 (next proposed, on Chad's go)**, 9, 11, 12A, 12B |
| Deferred | G10, G13; S10; A10; E18; X12; X17; L4; L10; F10; **R12** (devices, engines, bfcache, slow networks, hardware) |
| Carried | G11, G12, G14; S11, S12; A11, A12; E4, E13, E14; X13–X16; L11–L13; F11–F14; **R12** (390 px caption clipping) |

## 7. Access, tools and browser surfaces

**Chad's access paragraph, verbatim:**

> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

**Surfaces that worked this thread.** Discover them again; many are deferred and load via ToolSearch.

- **Mac** (`mcp__remote-devices__*`):
  - **Connected folders** (each new thread asks once with `device_request_folder_access`; Chad approves the prompt):
    - `/Users/chadobie/Documents/Mother Earth` (`~/mnt/Documents--Mother Earth`): the repo mirror, `_source-data` (including `signals-schumann/`), `_preserved`, `_sync-preserved`, `_review`, `_brand`, `research`.
    - `/Users/chadobie/Documents/ChatGPT/Mother Earth` (`~/mnt/ChatGPT--Mother Earth`): GPT's folder; read GPT's files only, and leave its working folders for GPT.
    - `/Users/chadobie/Downloads`.
  - **`device_bash`** runs in a Linux VM with `git`. It reaches GitHub (clones under `/tmp`), not github.io, Zenodo or ScienceBase.
  - **Moving files:** `device_stage_files` (Mac → container `/mnt/user-data/uploads/<folder>/…`) and `device_commit_files` (container → Mac; injects C2PA metadata into PNG/SVG — copy binaries with git and hash-check on the Mac).
  - **The Mac's Claude Science compute is a VM that cannot see connected folders;** stage files into the container and use the container's compute.
  - **Control Chrome** (`mcp__remote-devices__Control_Chrome__*`): drives Chad's Chrome; `open_url` with a `?download=1` file URL saved Zenodo files into Downloads.
  - **Delete permission** is per session.
- **Browser pane** (`mcp__remote-devices__Claude_Browser__*`, the preferred browser):
  - GitHub is signed in. **Branch deletes work on the branches page** (`…/branches/all?query=<name>`): in each `tr` whose text starts with the branch name, click the button whose icon is `octicon-trash` from page script. Confirm with `git ls-remote`.
  - Pages deployment status: `fetch('https://api.github.com/repos/TheOneTheOnlyTheChad/mother-earth/actions/runs?per_page=2')` from a github.com page.
  - It reaches github.io, the hub and Zenodo. Fetch with `no-store`; hash in the page.
  - Calls time out at 45 s: run long work detached and poll.
- **Chrome extension** (`mcp__claude-in-chrome__*`): connected, but its navigation hung this thread (tabs stayed on `chrome://newtab`); Control Chrome was used instead.
- **Cloudflare:** the hub `/status` is public (read from the pane); no Cloudflare action this thread.
- **Container:**
  - **`git push` works only after the repo is attached for push** (`mcp__claude-code-remote__add_repo`, `access: push`); `git push --delete` is refused.
  - `gh` has no valid token this session; github.io, Zenodo and ScienceBase are refused from the shell.
- **Real blockers:** none known.

## 8. Fresh-container test setup and baseline exceptions

Only needed when a change needs testing; select tests by §4. Run suites **serially** from the tree under test, and never amend a commit once a logged run has used it.

- **Setup:**
  - Clone (attach the repo for push first if commits will be pushed), then `git fetch --depth=1000`.
  - `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules` (Playwright and Chromium are in `/opt/npm-tools` and `/opt/pw-browsers`).
  - In `/home/claude/spike`: `npm init -y` then `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/barlow-condensed @fontsource/ibm-plex-mono @fontsource/ibm-plex-sans @fontsource/inter @fontsource/space-grotesk`.
  - Static server `python3 -m http.server 8899 --bind 127.0.0.1` in the tree under test (restart before UI suites; it stops at session restarts).
- **Section 8:**
  - `phase1/signals-schumann-ui.test.cjs`: **98** checks; **25** break definitions (19 module + 6 page); page loader breaks are applied inside section 8's own loader only.
  - `node phase1/signals/schumann_sri.mjs --check` (key `202612040932`).
  - Builder: stage Mac `_source-data/signals-schumann/` (read-only). Then `SIGNALS_SCHUMANN_SRC=<staged dir> python3 phase1/signals/build_schumann.py assets/signals/schumann --check --module signals-schumann.js` and `SIGNALS_SCHUMANN_SRC=<staged dir> python3 phase1/signals/test_build_schumann.py` (**32**).
- **Section 2:** `signals-spectral-ui` 87 (22 breaks; loader breaks edit the last occurrence — section 8's loader sits before section 2's, so they still land in section 2); `spectral_sri.mjs --check`; builder as in the section 2 handover.
- **Section 1:** `signals-landsat-ui` 95; `landsat_sri.mjs --check`.
- **Signals, sections 3–6 and 10:** `signals-ui` 66; `signals-nav` 3,886; `signals-sound-ui` 86; `signals-animals-ui` **107/108** (19b, disclosed); `signals-seismic-ui` 71; `signals-seismic-targeted` 53; `signals-solar-ui` 76. Catalogue pins: `signals-ui` 1e and `signals-sound-ui` 1c list the eight sections with controls (`#em,#spectral,#swell,#sound,#calls,#seismic,#schumann,#solar`).
- **Manifest:** `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-04-signals-spectral-rc-manifest.json --out reviews/evidence/2026-12-04-signals-schumann-rc-manifest.json --check`, run from a clean export of a commit with the 139 served files (equal, 139 paths). A new release extends **this 139-path manifest** as its base; extend the tool's directory list if a new asset folder is added.
- **Animals:** `animals-tab-ui` **349/42** (baseline, identical on main); `animals-assessment-ui` 51; `animals-census-ui` 71.
- **Baseline exceptions** (earlier handovers): kept-ui 18/3; osmc-reliability-ui 40/1; quakes-ships-status-ui 123/1; ux-round1 33/1; timeline-mixed-assets 15/3; smoke-fixes (11 FAIL lines). `tides-ui` T1a fails by design on generator edits.

## 9. Cleanup done at this close-out

- **Branches:** tips confirmed in main on full history (`--depth=1000`), 0 commits ahead.
  - **Deleted on GitHub** (branches page) **and locally:** `signals-schumann-ui` (`8898ac5`), `signals-schumann-rc` (`74efdd7`). `git ls-remote` shows none.
  - **Kept** (other workstreams with unique commits): `animals-prep` `3760549`, `cape-town-public-proposal` `3608a5c`, `cape-town-station-rc` `8012a0f`, `earth-from-space-fixtures-rc` `9457622`, `earth-from-space-rc` `e9242a4`, `earth-from-space-stage-d-docs-r2` `496ec79`, `sun-isois-proto` `9511538` (private B), `widths-preview-rc` `2b20b0a`.
- **Mac Downloads:** **10 files, 200,690 B** removed (the 8 section 8 data files, Chrome's duplicate `NCK_f1_2023_02_10-20 (1).txt` and `13220677.json`), each byte-compared to the retained copy in `_source-data/signals-schumann/` just before removal. Retained set rechecked after: `SHA256SUMS` 9/9 OK, `MD5SUMS` 8/8 OK. Other Downloads files left alone (not this workstream's).
- **Mac `_review/`:** the two section 8 packets removed, **30 files, 4,563,443 B** (`2026-12-04-signals-schumann-ui-preview-8898ac5/` 20 files, `2026-12-04-signals-schumann-rc-ea09be3/` 10 files), each file confirmed as a git blob first. The 11 Sun packets kept (the Sun close-out is held).
- **`_sync-preserved/`:** 103 files checked against git blobs; **0 pruned** (none byte-identical); **103 unique files kept** (6,428,675 B). No new preserved copies were needed this thread (every mirror target matched its prior git version). No `*.pre-*` files in the mirror.
- **Project:** before **1,748,632 / 2,000,000 B**. Deleting the superseded section 8 preview record and RC packet (each read first; Project versions equal to git) was refused by the session's safety check; both remain. `claude/HANDOVER-SIGNALS.md` replaced in place. Size after this close-out's writes: in STATUS.
- **Container:** scratch (`/tmp` clones, extracted review zips, trial exports) removed; working tree clean (STATUS).
- **Kept on purpose:**
  - all of `_source-data`, including `signals-schumann/` (9/9 sha256, 8/8 MD5 OK);
  - `_preserved`; `_review` Sun packets;
  - GPT's folder, its working folders and all GPT reviews and zips;
  - `_brand/`; the Watkins correspondence folder;
  - every release record, manifest, verifier and live report.

## 10. Next agreed action and its boundaries

1. **Read in:** START-HERE (§2 rules, the live lines, the section 8 pointer, lessons), STATUS (newest), this file, the checklist rev 41. Also Chad's memory and past chats. Establish main with `git ls-remote origin main` and a clean tree.
2. **Served-manifest check:** fetch the live `reviews/evidence/2026-12-04-signals-schumann-rc-manifest.json` and confirm sha `e94e0791…70b3`. Then check its 139 files, or run the reviewed verifier unchanged (detached) from a no-CSP tab on the live site. Pass = `manifest_ok` true and 139/139. Read the hub `/status` (expect 0.6.25).
3. **Access:** discover and check tools, deferred tools and browser surfaces; ask once for the three Mac folders; say which surfaces work, and name any session permission that genuinely needs renewing (Mac folder access and delete permission are per session; the repo must be attached for push).
4. **Report to Chad when oriented,** in a few lines, then **hold**.
5. **Then, on his go only:** section 7 (Infrasound), the docs-only assessment described in §4. Tell him before any download. No build.
6. **Boundaries:**
   - No deploy, data download, broad test run, account, correspondence, provider contact, hardware change, build, assessment or feature start just because a handover exists.
   - One item at a time, the next only on his go.
   - Keep solar-image pairing, Sentinel-2/radar, any spectral band overlay and the section 8 long-term/model options separate; Watkins pending permission; the focused-testing rule intact.
   - Animals on standby; private Sun B out of scope; other parked work stays separate.

## 11. Opening message for the next thread (copy and paste as one block)

```
Mother Earth, new thread. Programme: SIGNALS. Sections 1, 2, 3, 4, 5, 6, 8 and 10 are live and closed out. Next proposed: section 7 (Infrasound) — on my go only, a bounded docs-only assessment of one historical BGR derived detection product, one station and a small interval, following master-spec section 7: verify access and rights, time aggregation, frequency/direction/quality definitions and acquisition size. Detection summaries are not raw waveforms or audio; no fabricated audio; an arrival direction is not a source location. No section 7 files are selected or verified yet. Tell me before any source download. No CTBTO application, account, provider correspondence, bulk acquisition or build. Nothing starts until I say go.

Read START-HERE.md first (§2 standing rules, including the testing rule; the top live lines; the "SIGNALS SECTION 8 RELEASED AND CLOSED OUT" pointer; lessons, newest first), then STATUS.md (newest first), then reviews/2026-12-04-signals-handover-after-section8.md (Project copy claude/HANDOVER-SIGNALS.md), then docs/concepts/SIGNALS-CHECKLIST.md rev 41, then reviews/2026-12-04-signals-schumann-release-record.md §2–§8. Also read my memory and search past chats so you know who I am and what we've built.

State: section 8 (Schumann resonances: Nagycenk vertical-electric-field peak frequencies of modes 1–3, 10–20 February 2023, one value per 30-minute source UT label, three panels with the source's three missing labels as separate breaks; Zenodo 13220677 v2.0, CC BY 4.0) is live. GPT-passed payload 8898ac5; GPT-passed RC ea09be3; my Approve line on 74efdd7; release merge 20cefc9 (tree 80a48213 = 74efdd7's; all 139 served paths identical across 8898ac5, ea09be3, 74efdd7, 20cefc9 and records main 3717194); page only; hub 0.6.25 untouched (read 08:53:01 UTC). Served comparison in force: reviews/evidence/2026-12-04-signals-schumann-rc-manifest.json (139 paths, sha e94e0791…70b3, extending the section 2 136-path manifest); verifier reviews/evidence/2026-12-04-signals-schumann-rc-live-verify.js (sha f52d15db…8929); saved live report …-signals-schumann-live-verify-report.json (sha 9053246e…8187, rebuilt and verified byte-identical to the pane's own JSON.stringify output). Claude verified manifest_ok true and 139/139 live and inspected the section; GPT ran an independent live functional smoke (PASS, 08:56 UTC). Carried: no real phones/Safari/screen readers/real bfcache/slow networks/hardware runs; 390 px x-axis caption clipping (later polish); source qualifications (averaging-interval position and amplitude calibration undocumented); section 5 test 19b stays a disclosed historical gate (no Animals cleanup or pin extension). Rollback: git revert -m 1 20cefc9.

Kept separate: section 8 long-term series and model panel (future proposals); solar-image pairing (section 10 D5); Sentinel-2/radar (section 1); any spectral band overlay (section 2 D5); Watkins (section 5 cuts) — my application went out 3 Dec, permission pending, no correspondence without me. Parked/standby: Animals, private Sun B, CDIP. No EarthScope account without me. Keep all twelve catalogue labels and 12A/12B separate.

Testing workflow (standing rule, START-HERE §2): select tests from the actual changed feature and its shared dependencies; Animals checks only when Animals or its dependencies change; don't extend the historical Animals preservation pins; reuse completed evidence when implementation and inputs are unchanged; rerun breaks only where code or assumptions changed; prove new tests bite with targeted controls; broader packs only with a stated reason; keep tests and disclose carried failures.

First, and only this: establish current main (git ls-remote) and a clean tree; run the served-manifest check against the live site (manifest sha first, then the 139 files, or the reviewed verifier unchanged, detached; pass = manifest_ok true and 139/139); read the hub /status; discover and check your tools, deferred tools and browser surfaces; then report to me in a few lines when oriented and hold. Do not deploy, download data, run broad tests, or start an assessment or build just because you got a handover. One item at a time, the next only on my go. Tell me before any download.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.
```
