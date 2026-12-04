# Mother Earth: next-thread handover after SIGNALS section 7 (next proposed: section 9, magnetic field — on Chad's go only)

4 Dec 2026 · Claude · records only. Times are UTC clock readings or labelled commit times (SAST = UTC + 2).

- **Location.** "This commit" means the main commit that carries this file; see `git log -1 -- reviews/2026-12-04-signals-handover-after-section7.md`.
- **Supersedes** `reviews/2026-12-04-signals-handover-after-section8.md`. That file stays in the repo as history, and its facts for sections 1–6, 8 and 10 still hold.
- **Project copy:** `claude/HANDOVER-SIGNALS.md`, replaced in place.

**Bottom line:**
- **SIGNALS section 7 (Infrasound) is live, verified and closed out.**
  - **What it shows:** three days of BGR "maw" infrasound detection summaries at IMS station IS26 (Germany), 14–16 Feb 2013 UTC, in the 0.02–0.07 Hz band. There are 144 half-hour windows, each ending at its label: 10 with a detection summary, 134 with no detection, 0 without data.
  - **Display:** time against arrival direction, with a window-state strip, a compass and a readout. The default selection is the published Chelyabinsk fireball arrival (15 Feb 07:00–07:30 UTC, window 63).
  - **Left out:** amplitude, audio, a map and source location.
  - **Source:** BGR doi:10.25928/bgrseis_bblf-ifsd v1.0, CC BY 4.0, with Hupe et al. 2022 (ESSD 14, 4201). It loads only on Open.
- **Release identity** (checked in git; release record §2 and §8):

  | Role | Commit |
  |---|---|
  | GPT-passed payload (preview r1) | `88b368b7db1f04ca55cef677f982a9716b9fb45b` |
  | GPT-passed RC | `1051ae12568c692f4778a4d75e87673bb906ffa6` |
  | Chad-approved head (records-only) | `3304c7fa9c2f76e3e0d6403dc45d2455563ed2fa` |
  | Release merge (deployed) | `75b27ddcea68570ea773941d76fae91e84c418d3`, tree `e283ed6f2d88a083becdaa84dafced42455b51d3` = the approved head's tree |
  | Release records | `c747491f29272b76a3c354214c724bda825d101b` |

  - The commits differ by role. **All 142 served paths are the same git blob at all five.** This close-out commit is records only; its 142 served paths are checked after the push (result in STATUS).
  - Page only. **Hub untouched:** 0.6.25, read 13:42:06 UTC.
- **Live checks (Claude):**
  - Pinned verifier: sha-checked on the live site, then run unchanged. Result: `manifest_ok` true, **142/142** (13:32:38.603–13:33:30.919 UTC).
  - Live inspection: 13:33:51–13:34:10 UTC.
  - Settle check: 13:42:17–13:42:19 UTC. The manifest sha and the 5 added or changed files matched.
- **GPT** passed the assessment, the preview r1 and the RC, and checked the RC's payload and verifier mechanics offline. **GPT did not run an independent live smoke** (I9, optional). Its close-out note came through Chad in chat, with no file.
- **Still live:** sections 1–6, 8 and 10, the logo and the Animals assessment card.
- **Next (GPT's close-out recommendation):** section 9, magnetic field. Read in, report, then **hold**. On Chad's go only, do the bounded docs-only assessment described in §4. This handover is not permission to start it.

## 1. Roles and talk style

- **Roles:**
  - **Chad** owns the project, chooses scope, and approves production with his own "Approve: …" line naming the exact candidate commit.
  - **Claude** implements, tests and prepares candidates. It deploys only after that approval, verifies live and keeps the records.
  - **GPT** reviews independently and is the spec partner. **GPT's suggested approval lines are never Chad's approval.** (This thread Claude drafted Chad's Approve line on request; it became his approval only when he sent it himself.)
- **Talk style:**
  - Call him "bro". Bottom line first, then short sections. No apologies or padding.
  - Times he reads are in SAST. Science times are in UTC, labelled.
  - Say up front what needs him at the Mac, and warn before anything long.
  - **Before any download,** tell him the exact files, purpose and size. He is often on his phone.
  - **Sites with a bot check:** open them in his Chrome extension and tell him straight away, so he can click the verify button himself. Never complete a CAPTCHA. If a site still rejects, tell him and he'll switch his VPN on for a retry.
  - He relays GPT's reviews. **Read GPT's files directly from `~/Documents/ChatGPT/Mother Earth/` (connected as `ChatGPT--Mother Earth`).** Look there for new GPT files before writing "none filed".
- **Records:**
  - **Every time is a pasted clock reading or a labelled commit time.** Never type one, not even as a placeholder.
  - **Copy hashes whole from tool output.** Abbreviate prefix and suffix from that same hash. **Hash manifests only from measured bytes** (section 7 lesson 4).
  - **Derive every count from the suite or run log,** never from memory (section 7 lesson 3).
  - File GPT reviews and their evidence zips unchanged in `reviews/` at each review. Check the sha256 against the Mac copy and the zip members against its MANIFEST.
  - Preserve Mac copies before overwriting them, into `_sync-preserved/<UTC>-<tag>/<path>`, never beside the file.
  - Never rewrite history in a record; append corrections.
  - No personal contact data in the repo.
- **Housekeeping Chad wants done without asking:**
  - Delete merged branches once their tips are confirmed in main on full history.
  - Clean up Mac and Project files that are safely retained elsewhere.
  - Mac delete permission is per session (`device_request_delete_permission`). It was granted this session for the Mother Earth folder and Downloads.

## 2. Main, releases, live state and evidence

| | |
|---|---|
| Main at hand-over | **This commit**, records only. It follows `c747491` (release records) and `75b27dd` (release). **Recheck with `git ls-remote origin main`.** |
| Section 7 release merge | `75b27dd`, `--no-ff`, with parents `62bef71` (main, confirmed by `ls-remote`) and `3304c7f`. Commit time 13:31:08 UTC; pushed 13:31:18 UTC (clock) as a fast-forward `62bef71..75b27dd`, no force. Tree `e283ed6f…` = `3304c7f`'s, checked before the push. Pages run "pages build and deployment" #1306 for `75b27dd`: success, created 13:31:19, completed 13:32:21 UTC (`gh api`). |
| Approval | Chad, verbatim: "Approve: release SIGNALS section 7 (Infrasound) from signals-infrasound-rc at 3304c7fa9c2f76e3e0d6403dc45d2455563ed2fa — payload 88b368b, 142-path manifest 4be38879…8d2b, pinned verifier 26b4634f…3197. Merge to main without force-push, deploy via Pages, run the pinned verifier unchanged and require manifest_ok true and 142/142, inspect the live section and save the evidence." **Used up by this release.** |
| Candidate history | 1. Assessment rev 1 (`937ca38`): GPT feasibility PASS, proposal REVISE R1/R2.<br>2. Rev 2 (`1b0451e`): GPT recheck PASS. Rev 2.1 tidy (`62bef71`).<br>3. Chad's D1–D11 and build go.<br>4. Preview `dc10163`: GPT REVISE R1 (schema).<br>5. Preview r1 `88b368b`: GPT recheck PASS.<br>6. Chad accepted P1 and the static growth, and gave the RC go.<br>7. RC `1051ae1`: GPT RC PASS, with C1/C2 record tidies.<br>8. Records-only head `3304c7f`. |
| Chad's decisions, section 7 | Assessment rev 2.1 §10, D1–D11 all as recommended, accepted 4 Dec. Then **P1**: module ≤ 18,000 B and first open ≤ 20,000 B, replacing D9's 14,000 B estimate and 17,000 B cap. He also accepted the static `signals.html` growth of **+10,607 B**, against an estimate of ≤ 7,000 B. |
| Measured | Module `signals-infrasound.js`: 17,652 B, sha256 `87bf11a2…0792`; 7,051 B gzip (level 9, mtime 0; preview record); 7,366 B transferred live.<br>Data `is26-2013-02-14-16-maw.json`: 1,742 B, sha256 `9e139cdf…6d64`; 983 B transferred live.<br>`SOURCE.json`: 2,363 B.<br>First open: 19,394 B in 2 requests.<br>Against `62bef71`: `signals.html` +10,607 B (42,492 → 53,099), `sources.html` +4,751 B. SRI key `202612041135`. |
| GPT reviews, section 7 | All filed unchanged, sha equal to the Mac copies. Zips are in `reviews/evidence/<same name>/`.<br>• Assessment review `reviews/2026-12-04-signals-section7-assessment-review-gpt.md` (`eb7d967f…75f9`; zip `123a656d…ba87`).<br>• Rev 2 recheck PASS `…-section7-assessment-rev2-recheck-gpt.md` (`e30130f0…bb0d`; zip `7c206fbf…0faf`, filed later with `88b368b`).<br>• Preview review REVISE `…-signals-infrasound-ui-preview-review-gpt.md` (`0df89180…b2e1`; zip `8f428d70…49e6`).<br>• r1 recheck PASS `…-signals-infrasound-ui-preview-r1-recheck-gpt.md` (`4a6612c7…dcd7`; zip `f56495f9…e326`).<br>• RC review PASS `…-signals-infrasound-release-rc-review-gpt.md` (`78d574c4…ead8`; zip `da12df71…29af7`).<br>The close-out note was chat only. |
| Served comparison in force | `reviews/evidence/2026-12-04-signals-infrasound-rc-manifest.json`: **142 paths**, 23,349 B, sha256 `4be388799692614b794e091393a15701d2637684eb01aaaaccc4579e15898d2b`.<br>It extends the section 8 manifest `reviews/evidence/2026-12-04-signals-schumann-rc-manifest.json` (139, `e94e0791…70b3`): added 3, changed 2 (`signals.html`, `sources.html`), removed 0.<br>Written by `phase1/signals/release_manifest.mjs`, which is base-extending, refuses overwrites, and covers `assets/signals/landsat/`, `spectral/`, `schumann/` and `infrasound/`. |
| Reviewed verifier | `reviews/evidence/2026-12-04-signals-infrasound-rc-live-verify.js`, 18,379 B, sha256 `26b4634fee94438b74385c24bd43d383f9ec2247515af1b10ed6110b758b3197`.<br>To run it unchanged: open a no-CSP page on the site (for example the manifest URL), fetch the verifier's bytes and check the sha in the page. Then `(0,eval)` those bytes **detached**: store the promise result on `window` and poll. A run took 52 s.<br>**Pass = `manifest_ok === true` AND 142/142.** |
| Live check | 13:32:38.603–13:33:30.919 UTC: manifest gate true, 142/142, bad none.<br>Report `reviews/evidence/2026-12-04-signals-infrasound-live-verify-report.json` (29,959 B, `045387cd…5926`): **rebuilt from the manifest and the run's scalars, then verified byte-identical** to the pane's own `JSON.stringify(report, null, 2)` by length and SHA256. All statuses were 200. |
| Live functional check | Claude, 13:33:51–13:34:10 UTC (`reviews/evidence/2026-12-04-signals-infrasound-release/live-inspection.json`):<br>• Nothing fetched before Open; on Open exactly the module and the data file.<br>• States line 10 / 134 / 0.<br>• The default readout is the published entry; Home gives window 1 and End window 144.<br>• No audio or video element.<br>• A synthetic leave released the panel, and reopening returned to window 63.<br>• Sources is live with the DOI, licence, citation and data hash.<br>No screenshot saved (the container cannot reach github.io). Settle check at 13:42 (above). |
| Source recheck | BGR ZIP headers at 11:47:25 UTC (pre-freeze): size 135,729,707 B, Last-Modified and ETag match the acquisition reading. That is **header equality only**; no fresh digest was computed. The NUMIS record returned 429 twice (`reviews/evidence/2026-12-04-signals-infrasound-rc/bgr-recheck-2026-12-04.json`). |
| Hub | **0.6.25, untouched.** Read 13:42:06 UTC (`/status` `collector_version`). |
| Rollback | `git revert -m 1 75b27dd`, on Chad's authority, reviewed against later main. Then verify against the section 8 manifest (139 paths, `e94e0791…70b3`) with its verifier `…-schumann-rc-live-verify.js` (`f52d15db…8929`). |
| Records | • Release record `reviews/2026-12-04-signals-infrasound-release-record.md` (§8 is the close-out).<br>• RC packet `…-signals-infrasound-release-rc.md` (§9 has the final head).<br>• Preview record `…-signals-infrasound-ui-preview.md` (§9 r1).<br>• Assessment `docs/concepts/SIGNALS-SECTION7-ASSESSMENT-AND-PROPOSAL.md` rev 2.1, with evidence in `reviews/evidence/2026-12-04-signals-infrasound-assessment/`.<br>• The REGISTER BGR entry (now live) and Sources `#signals-infrasound`. |
| Sections 1–6, 8, 10 (still live) | • Section 8: merge `20cefc9` of `74efdd7`.<br>• Section 2: `7886f89` of `ab5bb21`.<br>• Section 1: `049d1a3` of `272413f`.<br>• Section 10: `112731a` of `ece7f0f`.<br>• Section 6: `6b6ec58` of `6aa7ce4`.<br>• Section 5: `42fe011` of `302a370`.<br>• Section 4: `7e2cc53` of `437a362`.<br>• Section 3: `2dc0942` of `c7a4016`.<br>All their files are in the 142. |

## 3. Reading order for the next thread

1. **`START-HERE.md`:**
   - the §1 live lines at the top (section 7 first);
   - the "SIGNALS SECTION 7 RELEASED AND CLOSED OUT" pointer;
   - the §2 standing rules, including the testing rule;
   - the lessons, newest first (4 Dec section 7, then section 8, …).
2. **`STATUS.md`**, newest entries (4 Dec).
3. **This file.**
4. **`docs/concepts/SIGNALS-CHECKLIST.md` rev 51.**
5. **`reviews/2026-12-04-signals-infrasound-release-record.md`**: §2–§5 for identity and checks, §6 and §8 for carried items, §8 for the close-out.
6. **For section 9, only when Chad says go:**
   - `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`: section 9 (magnetic field and ionosphere), its access-audit rows, the shared implementation contract and the chunk order;
   - `docs/concepts/SIGNALS-SCOPE-AND-SEQUENCE.md`;
   - the section 7 assessment rev 2.1, for the latest pattern: source pins, byte-range acquisition, measured vs derived, single rounding, the data/failure contract, measured costs and the decisions list.
7. **Background, only if raised:**
   - **Animals:** Project `claude/HANDOVER-ANIMALS.md` (standby); branch `animals-prep` (`3760549`).
   - **Sun B:** `reviews/2026-12-01-sun-handover-after-additions.md` §4–§5; branch `sun-isois-proto` (`9511538`).
   - **Watkins:** Mac `research/signals-correspondence/2026-12-03-watkins/CORRESPONDENCE-LOG.md`.

## 4. Decisions and permissions in force

- **SIGNALS (Chad, 1 Dec)** is the active programme. Each chunk follows the full path: assess → proposal → GPT → Chad's go → branch preview → GPT → RC → Chad's own Approve line → release → records. Passing one chunk approves no other.
- **Section 7 decisions:** see §2. Headroom against the accepted caps: data 1,258 B under 3,000 B; module 348 B under 18,000 B; first open 606 B under 20,000 B.
- **Testing workflow (standing rule, START-HERE §2):**
  - Select tests from the actual changed feature and its shared dependencies.
  - Run Animals checks only when Animals or its dependencies change.
  - **Do not extend the historical Animals preservation pins.**
  - Reuse completed evidence when implementation and inputs are unchanged.
  - Rerun breaks only where code or assumptions changed.
  - Prove new tests bite with targeted break controls, each caught only by the rule it targets (section 7 lesson 5).
  - Run broader packs only with a stated reason. Keep tests and disclose carried failures.
  - **Test 19b:** `signals-animals-ui` 19b is a historical whole-page growth gate measured against `origin/main` (+10,607 B for section 7). Keep it and its failure evidence. Don't raise it, don't use it as validation, and don't start a cleanup programme.
- **Next SIGNALS work (GPT, 4 Dec close-out), on Chad's go only:** section 9, magnetic field.
  - **What:** a bounded docs-only assessment of **one observatory and one historical interval**, showing **named magnetic components in nT**.
  - **Establish:** the station's access and reuse terms, processing state (for example variation, provisional or definitive), baseline, cadence, quality and gaps, retrieval route and acquisition size.
  - **No observatory or files are selected yet.**
  - **The ionosphere is a separate subchunk.**
  - **Excluded:** global interpolation, an inferred high-frequency spectrum, accounts, provider correspondence and any build.
  - **Tell Chad before any source download,** naming the files, purpose and size.
  - Preserve all twelve catalogue labels and keep 12A and 12B separate. Sections 9, 11, 12A and 12B stay independent proposals, with magnetic and ionospheric work assessed separately.
- **Section 7 follow-ups:** recheck BGR at the REGISTER cadence (six-monthly and at any release touch). Do not request CTBTO data or raw waveforms.
- **Section 8 follow-ups:**
  - Zenodo metadata recheck yearly and before any rebuild.
  - 390 px caption clipping: later polish, with its own review.
  - The long-term series and model panel are separate future proposals.
- **Section 2 follow-ups:** ScienceBase recheck yearly and before any rebuild. No band overlay (D5).
- **Section 1 follow-ups (not started):** Sentinel-2 pairing and radar/microwave are deferred. USGS checksum recheck yearly and at any Collection 2 notice.
- **Section 10 follow-ups:** solar-image pairing (D5), later. NOAA re-releases v2-2-2 on 18 Dec 2026: recheck the bytes before any rebuild.
- **Watkins:** Chad's application went out 3 Dec 05:42 SAST. The reply is pending; no permission is assumed and there is no correspondence without him. **Orcasound:** reply pending.
- **EarthScope:** dataselect needs an account from 15 Dec 2026. **No account without Chad.**
- **Parked or out of scope:** CDIP is parked. **Animals** is on standby (its own handover). **Private Sun B** is out of scope, and the Sun close-out stays held.
- **Hub observations:** the three hub jobs reported "down" stay **separate and uninvestigated**: opensky-bbox (31 Oct), history:drifter-fixes (3 Dec 22:08 SAST) and firms:recovery (4 Dec 06:00 SAST).
- **Not authorised without Chad's go:** any build, merge, deployment, hub change, data download, broad test run, account, provider enquiry or correspondence, hardware change, assessment start or feature start. Production also needs his own Approve line.

## 5. Unresolved findings, verification gaps and testing limits (carried, not resolved)

- **Section 7, devices (I10):** not tested on real phones, Safari or a second engine, screen readers, real bfcache, slow real networks or hardware. Keys and leaving were checked with synthetic events only, in the suite and live.
- **Section 7, source qualifications (I11):**
  - Amplitude is excluded: the peak-to-peak value is implausible in 157 of 1,029 rows, and the cause is not established.
  - The `num` order follows the file attribute; the paper's prose reverses it.
  - The paper's 24.8 s mean-period figure is not reproduced by the data.
  - Coordinates are as rounded by the provider.
  - Direction is arrival direction, not source location.
  - A detection summary shows detection only, not silence.
  - BGR freshness rests on header equality.
- **Section 7 test record:** `signals-animals-ui` 107/108 (19b, +10,607 B), a disclosed historical gate. GPT could not rerun the headless browser suites. UI 122/122, the breaks (35 defined: 10 rerun, 25 reused), builder 145/145 and the shared suites are Claude's evidence.
- **Section 7 live:** no independent GPT live smoke (I9, optional).
- **Section 8 (R12):** devices, engines, bfcache, slow networks, hardware; the 390 px x-axis caption clipping; source qualifications (the averaging-interval position and the amplitude calibration are undocumented).
- **Section 2 (carried):**
  - F10: devices and engines.
  - F11: leave and reopen checked with synthetic events; retry not injected live.
  - F12: science and source qualifications.
  - F13: test 19b.
  - F14: ScienceBase recheck cadence.
  - F9: no independent GPT live check.
- **Section 1 (carried):**
  - L10: devices, engines, bfcache.
  - L11: Animals baseline 349/42.
  - L12: science limits.
  - L13: reconstructed live report.
  - L9: no independent GPT live check.
- **Section 10 (carried):** X12–X16; X11, the independent live check, not done.
- **Section 6 (carried):** E13, the natural-end "Playing …" wording (a fix needs its own review and Approve line); E14, `S.pool` retention.
- **Sections 3–5:** see the earlier handovers' §5.
- **Test debt:** `smoke-fixes` (11 FAIL lines, identical on main); the two stale Animals tamper definitions.
- **Sun (carried):** A provider constants; C NRL equivalence; B unresolved.

## 6. Checklist status (`docs/concepts/SIGNALS-CHECKLIST.md` rev 51)

| Status | Items |
|---|---|
| Done | **Section 3:** G0–G8.<br>**Section 4:** S0–S9.<br>**Section 5:** A0–A7, A9.<br>**Section 6:** E0–E3, E5–E12, E15.<br>**Section 10:** X0–X10.<br>**Section 1:** L0, L1, L2, L2a, L2b, L2c, L3, L3d, L5, L6, L7, L8.<br>**Section 2:** F0, F1, F2, F2a, F2b, F2c, F3, F4a, F5, F6, F7, F8.<br>**Section 8:** R0–R11.<br>**Section 7:** I0, I1, I2, I2a, I3, I4a, I5, I6, I7, I8. |
| Superseded | L3a–L3c; F4; **I4** |
| Closed | G9; A13; E16 |
| Not done (optional) | Independent GPT live checks: A8, E17, X11, L9, F9, **I9** |
| Remaining | Sections **9 (next proposed, on Chad's go)**, 11, 12A, 12B |
| Deferred | G10, G13; S10; A10; E18; X12; X17; L4; L10; F10; R12 (devices etc.); **I10** |
| Carried | G11, G12, G14; S11, S12; A11, A12; E4, E13, E14; X13–X16; L11–L13; F11–F14; R12 (390 px caption); **I11** |

## 7. Access, tools and browser surfaces

**Chad's access paragraph, verbatim:**

> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

**Surfaces that worked this thread.** Discover them again; many are deferred and load via ToolSearch.

- **Mac** (`mcp__remote-devices__*`):
  - **Connected folders.** Each new thread asks once with `device_request_folder_access`, and Chad approves the prompt.
    - `/Users/chadobie/Documents/Mother Earth` (`~/mnt/Documents--Mother Earth`): the repo mirror, `_source-data` (including `signals-infrasound/`), `_preserved`, `_sync-preserved`, `_review`, `_brand` and `research`.
    - `/Users/chadobie/Documents/ChatGPT/Mother Earth` (`~/mnt/ChatGPT--Mother Earth`): GPT's folder. Read GPT's files only, and leave its working folders for GPT.
    - `/Users/chadobie/Downloads`.
  - **`device_bash`** runs in a Linux VM with `git`. It reaches GitHub (clones under `/tmp`), but not github.io, bgr.de or workers.dev.
  - **Moving files:** `device_stage_files` copies Mac → container `/mnt/user-data/uploads/<folder>/…`. `device_commit_files` copies container → Mac, but it injects C2PA metadata into PNG/SVG, so copy binaries with git and hash-check them on the Mac.
  - **The Mac's Claude Science compute is a VM that cannot see connected folders.** Stage files into the container and use the container's compute (netCDF4 and h5py were pip-installed there).
  - **Control Chrome** (`mcp__remote-devices__Control_Chrome__*`) drives Chad's Chrome.
  - **Delete permission** is per session.
- **Browser pane** (`mcp__remote-devices__Claude_Browser__*`, the preferred browser):
  - It reaches github.io, the hub, BGR and Zenodo. Fetch with `no-store` and hash in the page. Calls time out at 45 s, so run long work detached and poll.
  - **Byte-range reads** from a same-origin `download.bgr.de` page worked for the ZIP index and members.
  - GitHub is signed in. **Branch deletes work on the branches page** (`…/branches/all?query=<name>`): in each `tr` whose text starts with the branch name, click the button whose icon is `octicon-trash` from page script. Confirm with `git ls-remote`.
- **Chrome extension** (`mcp__claude-in-chrome__*`): connected in earlier threads, but not needed this thread.
- **Cloudflare:** the hub `/status` is public and was read from the pane. No Cloudflare action this thread.
- **Container:**
  - **`git push` works only after the repo is attached for push** (`mcp__claude-code-remote__add_repo`, `access: push`). `git push --delete` is still refused.
  - **`gh api` worked this session** (Pages runs by `head_sha`).
  - github.io, bgr.de and workers.dev are refused from the shell.
- **Real blockers:** none known.

## 8. Fresh-container test setup and baseline exceptions

Only needed when a change needs testing; select tests by §4. Run suites **serially** from the tree under test, and never amend a commit once a logged run has used it.

- **Setup:**
  - Clone the repo (attach it for push first if commits will be pushed), then `git fetch --depth=1000`.
  - `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules` (Playwright and Chromium are in `/opt/npm-tools` and `/opt/pw-browsers`).
  - In `/home/claude/spike`: `npm init -y`, then `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/barlow-condensed @fontsource/ibm-plex-mono @fontsource/ibm-plex-sans @fontsource/inter @fontsource/space-grotesk`. Without the fonts, `signals-nav` stops before testing.
  - Static server: `python3 -m http.server 8899 --bind 127.0.0.1` in the tree under test. Restart it before UI suites; it stops at session restarts.
  - Section 7 builder: `pip install --break-system-packages netCDF4 h5py`.
- **Section 7:**
  - `phase1/signals-infrasound-ui.test.cjs`: **122** checks; **35** break definitions.
  - `node phase1/signals/infrasound_sri.mjs --check` (key `202612041135`).
  - **Builder:** stage Mac `_source-data/signals-infrasound/` (read-only). Then run `SIGNALS_INFRASOUND_SRC=<staged dir> python3 phase1/signals/build_infrasound.py assets/signals/infrasound --check --module signals-infrasound.js` and `SIGNALS_INFRASOUND_SRC=<staged dir> python3 phase1/signals/test_build_infrasound.py` (**145**).
- **Section 8:** `signals-schumann-ui` 98 (25 breaks); `schumann_sri.mjs --check`; builder 32.
- **Section 2:** `signals-spectral-ui` 87 (22 breaks; its loader breaks edit the last loader occurrence); `spectral_sri.mjs --check`.
- **Section 1:** `signals-landsat-ui` 95; `landsat_sri.mjs --check`.
- **Signals, sections 3–6 and 10:**
  - `signals-ui` 66; `signals-nav` 3,886; `signals-sound-ui` 86; `signals-animals-ui` **107/108** (19b, disclosed); `signals-seismic-ui` 71; `signals-seismic-targeted` 53; `signals-solar-ui` 76.
  - Catalogue pins: `signals-ui` 1e and `signals-sound-ui` 1c list the nine sections with controls (now including `#infrasound`).
- **Manifest:** run `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-04-signals-schumann-rc-manifest.json --out reviews/evidence/2026-12-04-signals-infrasound-rc-manifest.json --check` from a clean export of a commit holding the 142 served files (expect equal, 142 paths). A new release extends **this 142-path manifest** as its base. Extend the tool's directory list if a new asset folder is added.
- **Animals:** `animals-tab-ui` **349/42** (baseline, identical on main); `animals-assessment-ui` 51; `animals-census-ui` 71.
- **Baseline exceptions** (from earlier handovers):
  - kept-ui 18/3; osmc-reliability-ui 40/1; quakes-ships-status-ui 123/1; ux-round1 33/1; timeline-mixed-assets 15/3;
  - smoke-fixes (11 FAIL lines);
  - `tides-ui` T1a fails by design on generator edits.

## 9. Cleanup done at this close-out

- **Branches:** each tip was confirmed in main on full history (`--depth=1000`), 0 commits ahead.
  - **Deleted on GitHub** (branches page; `git push --delete` was refused) **and locally:** `signals-infrasound-ui` (`ea41743`) and `signals-infrasound-rc` (`3304c7f`). `git ls-remote` shows neither.
  - **Kept** (other workstreams, each with unique commits):
    - `animals-prep` `3760549` (3 ahead)
    - `cape-town-public-proposal` `3608a5c` (1)
    - `cape-town-station-rc` `8012a0f` (10)
    - `earth-from-space-fixtures-rc` `9457622` (7)
    - `earth-from-space-rc` `e9242a4` (73)
    - `earth-from-space-stage-d-docs-r2` `496ec79` (1)
    - `sun-isois-proto` `9511538` (5, private B)
    - `widths-preview-rc` `2b20b0a` (3)
- **Mac Downloads:** **5 files, 1,190,161 B** removed: the section 7 `.nc`, the two ZIP index ranges, the README and the MATLAB reader. Each was byte-compared (`cmp`) to the retained copy in `_source-data/signals-infrasound/` just before removal. The retained set rechecked after: `SHA256SUMS` 5/5 OK. Other Downloads files were left alone (not this workstream's).
- **Mac `_review/`:** the three section 7 packets removed, **65 files, 7,241,807 B**:
  - `2026-12-04-signals-infrasound-ui-preview-dc10163/`: 22 files;
  - `…-ui-preview-r1-88b368b/`: 30 files;
  - `…-rc-1051ae1/`: 13 files.
  - 57 were git blobs. 5 of the 8 packet indexes are inside GPT's filed zips.
  - **The 4 indexes held nowhere else were kept first** in `_preserved/2026-12-04-signals-infrasound-review-packet-indexes/` (3,723 B, with `SHA256SUMS.txt`).
  - The 11 Sun packets were kept (the Sun close-out is held).
- **`_sync-preserved/`:** 103 files checked against every git blob; **0 pruned**, since none is byte-identical. **All 103 unique files kept.** New preserved copies made by this close-out's mirror: see STATUS.
- **Project:** before **1,788,416 / 2,000,000 B**. Deleted, each read first and equal to git:
  - the section 7 preview record and RC packet;
  - the section 8 preview record and RC packet (refused last close-out, accepted now).
  - Together 51,052 B.
  - `claude/HANDOVER-SIGNALS.md` replaced in place. The size after this close-out's writes is in STATUS.
- **Container:** scratch removed (`/tmp` clones and extracted review zips). The working tree is clean (STATUS).
- **Kept on purpose:**
  - all of `_source-data`, including `signals-infrasound/` (5/5 sha256 OK);
  - `_preserved`, and the `_review` Sun packets;
  - GPT's folder, its working folders, and all GPT reviews and zips;
  - `_brand/` and the Watkins correspondence folder;
  - every release record, manifest, verifier and live report;
  - the macOS `.DS_Store` files (system files, not this workstream's).

## 10. Next agreed action and its boundaries

1. **Read in:** START-HERE (the §2 rules, the live lines, the section 7 pointer, the lessons), STATUS (newest entries), this file and the checklist rev 51. Also read Chad's memory and search past chats. Establish main with `git ls-remote origin main` and confirm a clean tree.
2. **Served-manifest check:**
   - Fetch the live `reviews/evidence/2026-12-04-signals-infrasound-rc-manifest.json` and confirm its sha is `4be38879…8d2b`.
   - Then check its 142 files, or run the reviewed verifier unchanged (detached) from a no-CSP tab on the live site. Pass = `manifest_ok` true and 142/142.
   - Read the hub `/status` (expect 0.6.25).
3. **Access:**
   - Discover and check the tools, deferred tools and browser surfaces.
   - Ask once for the three Mac folders.
   - Say which surfaces work, and name any session permission that genuinely needs renewing. Mac folder access and delete permission are per session, and the repo must be attached for push.
4. **Report to Chad when oriented,** in a few lines, then **hold**.
5. **Then, on his go only:** section 9 (magnetic field), the docs-only assessment described in §4. Tell him before any download. No build.
6. **Boundaries:**
   - No deploy, data download, broad test run, account, correspondence, provider contact, hardware change, build, assessment or feature start just because a handover exists.
   - One item at a time; the next only on his go.
   - Keep these separate: the ionosphere subchunk, solar-image pairing, Sentinel-2/radar, any spectral band overlay, and the section 8 long-term and model options. Watkins waits on permission. The focused-testing rule stays intact.
   - Animals stays on standby; private Sun B is out of scope; other parked work stays separate. The three hub observations stay separate and uninvestigated.

## 11. Opening message for the next thread (copy and paste as one block)

```
Mother Earth, new thread. Programme: SIGNALS. Sections 1, 2, 3, 4, 5, 6, 7, 8 and 10 are live and closed out. Next proposed: section 9 (magnetic field) — on my go only, a bounded docs-only assessment of one observatory and one historical interval showing named magnetic components in nT: establish station-specific access/reuse terms, processing state, baseline, cadence, quality/gaps, retrieval route and acquisition size. No observatory or files are selected yet. The ionosphere is a separate subchunk. No global interpolation, inferred high-frequency spectrum, account, provider correspondence or build. Tell me before any source download, naming files, purpose and size. Nothing starts until I say go.

Read START-HERE.md first (§2 standing rules, including the testing rule; the top live lines; the "SIGNALS SECTION 7 RELEASED AND CLOSED OUT" pointer; lessons, newest first), then STATUS.md (newest first), then reviews/2026-12-04-signals-handover-after-section7.md (Project copy claude/HANDOVER-SIGNALS.md), then docs/concepts/SIGNALS-CHECKLIST.md rev 51, then reviews/2026-12-04-signals-infrasound-release-record.md §2–§8. Also read my memory and search past chats so you know who I am and what we've built.

State: section 7 (Infrasound: BGR maw detection summaries at IMS station IS26, Germany, 14–16 Feb 2013 UTC, 0.02–0.07 Hz, 144 half-hour windows, 10 with a detection summary; default selection the published Chelyabinsk arrival; amplitude left out; BGR doi:10.25928/bgrseis_bblf-ifsd v1.0, CC BY 4.0) is live. GPT-passed payload 88b368b; GPT-passed RC 1051ae1; my Approve line on 3304c7f; release merge 75b27dd (tree e283ed6f = 3304c7f's; all 142 served paths identical across 88b368b, 1051ae1, 3304c7f, 75b27dd and records c747491); page only; hub 0.6.25 untouched (read 13:42:06 UTC). Served comparison in force: reviews/evidence/2026-12-04-signals-infrasound-rc-manifest.json (142 paths, sha 4be38879…8d2b, extending the section 8 139-path manifest); verifier reviews/evidence/2026-12-04-signals-infrasound-rc-live-verify.js (sha 26b4634f…3197); saved live report …-signals-infrasound-live-verify-report.json (sha 045387cd…5926, rebuilt and verified byte-identical to the pane's own JSON.stringify output). Claude verified manifest_ok true and 142/142 live and inspected the section; GPT checked the RC payload and verifier mechanics offline; no independent GPT live smoke. Carried: no real phones/Safari/screen readers/real bfcache/slow networks/hardware runs; source limits (amplitude excluded, file-specific num order, paper mean-period discrepancy, provider-rounded coordinates, header-equality freshness); section 5 test 19b stays a disclosed historical gate (no Animals cleanup or pin extension). Rollback: git revert -m 1 75b27dd.

Kept separate: the ionosphere subchunk; section 8 long-term series and model panel; solar-image pairing (section 10 D5); Sentinel-2/radar (section 1); any spectral band overlay (section 2 D5); Watkins (section 5 cuts) — my application went out 3 Dec, permission pending, no correspondence without me. Parked/standby: Animals, private Sun B, CDIP. No EarthScope account without me. The three hub jobs reported down (opensky-bbox 31 Oct, history:drifter-fixes 3 Dec, firms:recovery 4 Dec) stay separate and uninvestigated. Keep all twelve catalogue labels and 12A/12B separate.

Testing workflow (standing rule, START-HERE §2): select tests from the actual changed feature and its shared dependencies; Animals checks only when Animals or its dependencies change; don't extend the historical Animals preservation pins; reuse completed evidence when implementation and inputs are unchanged; rerun breaks only where code or assumptions changed; prove new tests bite with targeted controls; broader packs only with a stated reason; keep tests and disclose carried failures.

First, and only this: establish current main (git ls-remote) and a clean tree; run the served-manifest check against the live site (manifest sha first, then the 142 files, or the reviewed verifier unchanged, detached; pass = manifest_ok true and 142/142); read the hub /status; discover and check your tools, deferred tools and browser surfaces; then report to me in a few lines when oriented and hold. Do not deploy, download data, run broad tests, or start an assessment or build just because you got a handover. One item at a time, the next only on my go. Tell me before any download.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.
```
