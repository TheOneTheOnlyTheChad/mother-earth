# Mother Earth: next-thread handover after SIGNALS section 9 (magnetic field) — nothing selected next; options on Chad's choice and go only

4 Dec 2026 · Claude · records only. Times are UTC clock readings or labelled commit times (SAST = UTC + 2).

- **Location.** "This commit" means the main commit that carries this file; see `git log -1 -- reviews/2026-12-04-signals-handover-after-section9.md`.
- **Supersedes** `reviews/2026-12-04-signals-handover-after-section7.md`. That file stays in the repo as history; its facts for sections 1–8 and 10 still hold.
- **Project copy:** `claude/HANDOVER-SIGNALS.md`, replaced in place.

**Bottom line:**
- **SIGNALS section 9 (Earth's magnetic field, magnetic part) is live, verified and closed out.**
  - **What it shows:** three days of one-minute X (north), Y (east) and Z (down) values in nT at the Hermanus Magnetic Observatory (HER, South Africa; SANSA Space Science), 10–12 May 2024 UTC (the G5 storm), distributed as definitive via the INTERMAGNET data portal (BGS Edinburgh GIN).
  - **Display:** three stacked traces of equal 120 px height and equal 600 nT span with absolute axes; keyboard and pointer readout; default selection the minute of lowest horizontal intensity H computed from X and Y (index 1591, 11 May 02:31 UTC). Values "reported to 0.1 nT (reporting precision, not accuracy)".
  - **Left out:** the fourth column (labelled G = ΔF but holding a total field), audio, spectrum, maps, indices, causal links, one-second data. **The ionosphere part of section 9 is separate and unassessed.**
  - **Rights:** CC BY-NC 4.0 (INTERMAGNET) plus INTERMAGNET's HER line "Permission must be obtained for commercial use"; credit = INTERMAGNET template 2; bounded to Chad's personal non-commercial use. Loads only on Open.
- **Release identity** (checked in git; release record §2 and §7):

  | Role | Commit |
  |---|---|
  | GPT-passed preview | `f07694e29badb2c127d2b0a0f337c373c1223c19` |
  | GPT-passed RC payload (served bytes; manifest candidate) | `da51e97a4d0ac1e601a4ea329d4db530f1400a7b` |
  | Chad-approved RC head (records on top of the payload) | `1808aebef8b809383fc4c1df3e8f54acc28fed2e`, tree `513f58c317a92814a201d3c9665bb8e59a564a8d` |
  | Release merge (deployed) | `73d4b11caae01af0e8e701a822b75fe05629c8dc`, tree = the approved head's |
  | Release records | `9ef7dbd1c0fd0b98a91afae01c2a92e23bdf6bcd` |

  - **All 145 served paths are the same git blob at `da51e97`, `1808aeb`, `73d4b11` and `9ef7dbd`.** This close-out commit is records only; its served paths are checked after the push (result in STATUS).
  - Page only. **Hub untouched:** 0.6.25, read 18:00:22.503 UTC.
- **Live checks (Claude):** pinned verifier sha-checked on the live site, then run unchanged and detached: `manifest_ok` true, **145/145**, all statuses 200 (17:58:47.974–17:59:43.572 UTC). Live inspection 18:00:08–18:00:09 UTC. Settle check after the records deploy 18:03:06–18:03:08 UTC (manifest sha and the 5 added or changed files equal).
- **GPT** passed the assessment (rev 2 recheck), the preview and the RC. Its close-out note (chat only, no file) found no blocking issue and confirmed the verifier-size correction. **GPT did not run an independent live smoke** (M13, optional).
- **Still live:** sections 1–8 and 10, the logo and the Animals assessment card.
- **Next: nothing is selected.** Read in, report, then **hold** for Chad's choice and go (§4, §10). "Underwater sound next" is obsolete.

## 1. Roles and talk style

- **Roles:**
  - **Chad** owns the project, chooses scope, and approves production with his own "Approve: …" line naming the exact candidate commit.
  - **Claude** implements, tests and prepares candidates. It deploys only after that approval, verifies live and keeps the records.
  - **GPT** reviews independently and is the spec partner. **GPT's suggested approval lines are never Chad's approval.**
- **Talk style:**
  - Call him "bro". Bottom line first, then short sections. No apologies or padding.
  - Times he reads are in SAST. Science times are in UTC, labelled.
  - Say up front what needs him at the Mac, and warn before anything long.
  - **Before any download,** tell him the exact files, purpose and size, and wait for his "yes download". He is often on his phone.
  - **Sites with a bot check:** open them in the browser pane first so he can see them; if needed his Chrome extension; tell him straight away so he can click verify himself. Never complete a CAPTCHA. If a site still rejects, he'll switch his VPN on for a retry.
  - He relays GPT's reviews. **Read GPT's files directly from `~/Documents/ChatGPT/Mother Earth/`.** Look there for new GPT files before writing "none filed".
- **Records:**
  - **Every time is a pasted clock reading or a labelled commit time.** Never type one (a "17:24 UTC" slip this thread was corrected by an appended note).
  - **Copy hashes and sizes from the committed bytes** (one `wc -c`/`sha256sum` run on the committed file; section 9 lesson 2). Abbreviate prefix and suffix from the same hash.
  - **Derive every count from the suite or run log,** never from memory.
  - File GPT reviews and evidence zips unchanged in `reviews/` and `reviews/evidence/<name>/`. Check sha256 against the Mac copy and the zip members against its MANIFEST.
  - Preserve Mac copies before overwriting them, into `_sync-preserved/<UTC>-<tag>/<path>`.
  - Never rewrite history in a record; append corrections.
  - No personal contact data in the repo (the INTERMAGNET HER record lists named contacts; they were deliberately not copied).
- **Housekeeping Chad wants done without asking:** delete merged branches once tips are confirmed in main on full history; clean up Mac and Project files that are safely retained elsewhere. Mac delete permission is per session (`device_request_delete_permission`).

## 2. Main, releases, live state and evidence

| | |
|---|---|
| Main at hand-over | **This commit**, records only. It follows `9ef7dbd` (release records) and `73d4b11` (release). **Recheck with `git ls-remote origin main`.** |
| Section 9 release merge | `73d4b11`, `--no-ff`, parents `98aaa27` (main, confirmed by `ls-remote`) and `1808aeb`. Commit time 17:56:02 UTC; pushed 17:56:10 UTC (clock) as a fast-forward `98aaa27..73d4b11`, no force. Pages "pages build and deployment" #1313: success, created 17:56:12, completed 17:58:15 UTC (`gh api`). Records `9ef7dbd`: Pages #1314 success, completed 18:02:40 UTC. |
| Approval | Chad, verbatim: "Approve: release `signals-magnetic-rc` at `1808aebef8b809383fc4c1df3e8f54acc28fed2e`. File GPT's review and evidence unchanged. Merge and deploy, then run the pinned checker unchanged, requiring `manifest_ok: true` and 145/145, inspect the live magnetic section and save the evidence. No hub change or source download. Apply GPT's small timestamp tidy during records close-out." **Used up by this release.** |
| Candidate history | 1. Assessment rev 1 (`448c1b5`): GPT feasibility PASS, REVISE R1–R3, C1.<br>2. Rev 2 (`fd4c73b`): GPT recheck PASS (72/72).<br>3. Chad accepted D1–D11 (incl. the H-minimum default) and gave the preview go.<br>4. Preview `f07694e`: GPT PASS for RC (C1 wording tidy).<br>5. RC payload `da51e97` (C1), RC records `23ea2a0`, STATUS time-label correction `1808aeb`: GPT RC PASS.<br>6. Chad's Approve line for `1808aeb`. |
| Chad's decisions, section 9 | Assessment rev 2 §10, D1–D11 all as recommended: D1 interval 10–12 May 2024; D2 X/Y/Z in nT; D3 fourth column excluded; D4 equal 600 nT span and plot height; D5 definitive only (comparison as text in Sources); D6 one-minute only; D7 H-minimum default; D8 one cited USGS sentence (G5 by NOAA SWPC); D9 caps data ≤ 42,000 B, module ≤ 18,000 B, first open ≤ 60,000 B; D10 yearly and pre-rebuild recheck; D11 credit (template 2) and licence. |
| Measured | Module `signals-magnetic.js` 13,635 B, sha256 `a7be7096…ea73`, SRI key `202612041700`. Data `her-2024-05-10-12-min.json` 38,500 B, `d413cb51…6fb9`. `SOURCE.json` 3,407 B. First open 52,135 B in 2 requests. Against `98aaa27`: `signals.html` +7,814 B (53,099 → 60,913), `sources.html` +5,964 B (216,996 → 222,960). |
| GPT reviews, section 9 | All filed unchanged, sha equal to the Mac copies; zips in `reviews/evidence/<same name>/`.<br>• Assessment review `reviews/2026-12-04-signals-section9-assessment-review-gpt.md` (`c82fee0c…8e6b`; zip `a07f9cf7…02d4`, 13/13).<br>• Rev 2 recheck PASS `…-section9-assessment-rev2-recheck-gpt.md` (`6dcb8c76…8336`; zip `e561bbe2…662c`, 15/15).<br>• Preview review PASS `…-signals-magnetic-ui-preview-review-gpt.md` (`e1cec796…eb13e`; zip `0996140b…0107`, 26/26).<br>• RC review PASS `…-signals-magnetic-release-rc-review-gpt.md` (`5f226e61…4cb2`; zip `1d6a4a80…0c56`, 23/23).<br>The close-out note was chat only. |
| Served comparison in force | `reviews/evidence/2026-12-04-signals-magnetic-rc-manifest.json`: **145 paths**, 23,824 B, sha256 `3eef34aadc1dbb3fdbe5331c7966bc2df73a5628fe5a747622c719cfca0bc8a4`. It extends the section 7 manifest `reviews/evidence/2026-12-04-signals-infrasound-rc-manifest.json` (142, `4be38879…8d2b`): added 3 (`signals-magnetic.js`, `assets/signals/magnetic/SOURCE.json`, `…/her-2024-05-10-12-min.json`), changed 2 (`signals.html`, `sources.html`), removed 0. Written by `phase1/signals/release_manifest.mjs` (base-extending, refuses overwrites; covers `assets/signals/landsat/`, `spectral/`, `schumann/`, `infrasound/`, `magnetic/`). |
| Reviewed verifier | `reviews/evidence/2026-12-04-signals-magnetic-rc-live-verify.js`, **18,712 B**, sha256 `71894156402631fce6236ac9fe096dcdced6cdcc6ee2cd15f1b1db811b210935`. (The RC record and GPT's RC prose first said 18,626 B, the discarded first write's size; corrected in the RC and release records; GPT confirmed.)<br>To run unchanged: open a no-CSP page on the site (the manifest URL), fetch the verifier's bytes and check the sha in the page, then `(0,eval)` them **detached**: store the result on `window` and poll. A run took about 56 s.<br>**Pass = `manifest_ok === true` AND 145/145.** |
| Live check | 17:58:47.974–17:59:43.572 UTC: manifest gate true, 145/145, bad none. Report `reviews/evidence/2026-12-04-signals-magnetic-live-verify-report.json` (30,585 B, `b05b865c…b2b8`), rebuilt from the manifest and the run's scalars and verified byte-identical to the pane's own `JSON.stringify(report, null, 2)` (length and sha256 in the page). |
| Live functional check | Claude, 18:00:08.716–18:00:09.732 UTC (`reviews/evidence/2026-12-04-signals-magnetic-release/live-inspection.json`): nothing fetched before Open; on Open exactly the module and the data; default 1591 with the exact readout (X 9224.9, Y −4877.0, Z −22880.3 nT, 04:31 SAST); three 120 px panels × 4,320 points; no audio; Home/End/Page Down; synthetic leave released the panel, reopening returned to 1591; Sources live with the C1 wording and CC BY-NC 4.0. No screenshot (the container cannot reach github.io). |
| Source recheck | GIN `GetDataModificationTime` (2026-01-01T03:41:06Z each day), `GetDataDirectory` (1,440/1,440 each day) and DataCite (9 INTERMAGNET DOIs, latest IRDS 2020) at 17:20:50.996 UTC: unchanged (`reviews/evidence/2026-12-04-signals-magnetic-rc/gin-recheck-2026-12-04.json`). **Metadata only**, a change indicator; custody rests on the retained raw hash. |
| Hub | **0.6.25, untouched.** Read 18:00:22.503 UTC. |
| Rollback | `git revert -m 1 73d4b11`, on Chad's authority, reviewed against later main. Then verify against the section 7 manifest (142 paths, `4be38879…8d2b`) with its verifier `…-infrasound-rc-live-verify.js` (`26b4634f…3197`). |
| Records | • Release record `reviews/2026-12-04-signals-magnetic-release-record.md` (§7 close-out).<br>• RC record `reviews/2026-12-04-signals-magnetic-release-rc.md`; preview record `reviews/2026-12-04-signals-magnetic-ui-preview.md`.<br>• Assessment `docs/concepts/SIGNALS-SECTION9-ASSESSMENT-AND-PROPOSAL.md` rev 2, evidence `reviews/evidence/2026-12-04-signals-magnetic-assessment/`.<br>• REGISTER entry "INTERMAGNET — Hermanus (HER)…" (live) and Sources `#signals-magnetic`. |
| Raw source (Mac) | `~/Documents/Mother Earth/_source-data/signals-magnetic/`: A1 `HER_20240510_3d_min_definitive.iaga2002.txt` (308,637 B, `39a4fe09…6376`, the pinned input), A2 quasi-definitive, B1 2003, C1 2025 (evidence only), `SHA256SUMS` (4/4 OK at close-out). |
| Sections 1–8, 10 (still live) | Section 7: merge `75b27dd` of `3304c7f`. Section 8: `20cefc9` of `74efdd7`. Section 2: `7886f89` of `ab5bb21`. Section 1: `049d1a3` of `272413f`. Section 10: `112731a` of `ece7f0f`. Section 6: `6b6ec58` of `6aa7ce4`. Section 5: `42fe011` of `302a370`. Section 4: `7e2cc53` of `437a362`. Section 3: `2dc0942` of `c7a4016`. All their files are in the 145. |

## 3. Reading order for the next thread

1. **`START-HERE.md`:** the §1 live lines at the top (section 9 first); the "SIGNALS SECTION 9 (MAGNETIC FIELD) RELEASED AND CLOSED OUT" pointer; the §2 standing rules incl. the testing rule; the lessons, newest first (4 Dec section 9, then 7, 8, …).
2. **`STATUS.md`**, newest entries (4 Dec).
3. **This file.**
4. **`docs/concepts/SIGNALS-CHECKLIST.md` rev 58.**
5. **`reviews/2026-12-04-signals-magnetic-release-record.md`** §2–§7.
6. **Only when Chad picks the next item:** `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md` (the chosen section, its access-audit rows, the shared implementation contract and the chunk order); `docs/concepts/SIGNALS-SCOPE-AND-SEQUENCE.md`; the section 9 assessment rev 2 for the latest pattern (source pins, processing-state wording, reporting precision, the §7.3 loading contract, measured costs and the decisions list).
7. **Background, only if raised:** Animals `claude/HANDOVER-ANIMALS.md` (standby; branch `animals-prep` `3760549`); Sun B `reviews/2026-12-01-sun-handover-after-additions.md` §4–§5 (branch `sun-isois-proto` `9511538`); Watkins `research/signals-correspondence/2026-12-03-watkins/CORRESPONDENCE-LOG.md` on the Mac.

## 4. Decisions and permissions in force

- **SIGNALS (Chad, 1 Dec)** is the active programme. Each chunk: assess → proposal → GPT → Chad's go → branch preview → GPT → RC → Chad's own Approve line → release → records. Passing one chunk approves no other.
- **Section 9 decisions:** §2. Headroom: data 3,500 B under 42,000; module 4,365 B under 18,000; first open 7,865 B under 60,000.
- **Testing workflow (standing rule, START-HERE §2):** select tests from the changed feature and its shared dependencies; Animals checks only when Animals or its dependencies change; **do not extend the historical Animals preservation pins**; reuse completed evidence when implementation and inputs are unchanged; rerun breaks only where code or assumptions changed; prove new tests bite with targeted break controls, each caught only by its rule; broader packs only with a stated reason; keep tests and disclose carried failures. **Test 19b** (`signals-animals-ui`, historical whole-page growth gate vs `origin/main`, +7,814 B for section 9): keep it and its failure evidence; don't raise it or use it as validation.
- **Next SIGNALS work — none selected.** GPT's carry-forward options (4 Dec), each on Chad's choice and go only, each starting as a bounded docs-only assessment:
  - **§9 ionosphere (separate subchunk):** one documented ionogram image explaining transmitted frequency and virtual height; virtual height is not automatically true altitude; image rights/access assessed separately; numerical DIDBase access and any account request are separate matters.
  - **§11 human-made radio:** a reference explanation plus a small sample of actual metrics from Chad's existing 1090 MHz receiver, if available. Inspect authorised outputs before naming files or promising metrics. Preserve station privacy; no raw identifiers, retuning or feeder reconfiguration. Message rates and coverage are not a calibrated RF spectrum; any IQ/waterfall work needs a separate assessment.
  - **§12A radio astronomy:** one reusable published/calibrated image or compact spectrum (MeerKAT a candidate); product rights/access, observing band, beam/resolution, units and sky coordinates; no raw interferometric pipeline or live-feed claim.
  - **§12B gravitational waves (independently releasable):** a short GW150914 detector-strain example after checking current products and quality intervals; record GPS/UTC conversion, detector/version, filtering, whitening and audio transformations; distinguish measurements from templates; this is processed strain rendered as audio.
  - Preserve all twelve catalogue labels and keep 12A and 12B separate.
- **Section 9 follow-ups:** recheck GIN `GetDataModificationTime` and the retained raw sha yearly and before any rebuild (D10); watch INTERMAGNET annual or incremental DOI publications and review the credit if HER 2024 is included; never silently replace the pinned source; no SANSA correspondence without Chad.
- **Section 7 follow-ups:** BGR recheck six-monthly and at any release touch; no CTBTO data or raw waveforms.
- **Section 8 follow-ups:** Zenodo recheck yearly and before any rebuild; 390 px caption clipping (later polish); long-term series and model panel are separate proposals.
- **Section 2:** ScienceBase recheck yearly; no band overlay (D5). **Section 1:** Sentinel-2 pairing and radar deferred; USGS checksum recheck yearly. **Section 10:** solar-image pairing (D5) later; NOAA re-release v2-2-2 on 18 Dec 2026: recheck bytes before any rebuild.
- **Watkins:** Chad's application went out 3 Dec 05:42 SAST; reply pending; no permission assumed; no correspondence without him. **Orcasound:** reply pending.
- **EarthScope:** dataselect needs an account from 15 Dec 2026. **No account without Chad.**
- **Parked:** CDIP parked; **Animals** on standby (own handover); **private Sun B** out of scope; Sun close-out held.
- **Hub observations:** the three hub jobs reported "down" stay **separate and uninvestigated**: opensky-bbox (31 Oct), history:drifter-fixes (3 Dec 22:08 SAST), firms:recovery (4 Dec 06:00 SAST).
- **Not authorised without Chad's go:** any build, merge, deployment, hub change, data download, broad test run, account, provider enquiry or correspondence, hardware change (incl. the receiver/feeder), assessment start or feature start. Production also needs his own Approve line.

## 5. Unresolved findings, verification gaps and testing limits (carried, not resolved)

- **Section 9, devices:** not tested on real phones, Safari or a second engine, screen readers, real bfcache, slow real networks or hardware; leave/keys synthetic. Transfer sizes not measured.
- **Section 9, source qualifications (assessment rev 2 O1–O7):**
  - O1 whether SANSA reads its SANDIMS terms as reaching INTERMAGNET-distributed data is an unpublished interpretation (no enquiry made or authorised);
  - O2 the fourth column labelled G holds a total field; scalar or computed not established;
  - O3 minute alignment not stated in the A1 header, not asserted;
  - O4 coordinates differ slightly between sources (A1 header used);
  - O5 the individual HER 2024 review record not separately verified; not in the listed IRDS 2020 DOI;
  - O6 the G5 context is external (USGS, attributing NOAA SWPC);
  - O7 gap-free published data does not prove uninterrupted recording; 8.3 mHz is a ceiling, not a validated passband.
- **Section 9 tests:** UI 110/110 (33 + 1 breaks; `draw-failure-ready` and `unequal-heights` initially uncaught, fixed in tests, disclosed); builder 38/38 and 4 builder breaks (`absolute` caught by the builder's own self-check; for `no-sentinel` only the fourth-column fixture isolates the guard). GPT could not run the Chromium suites; its checks were Node-VM model probes and offline verifier runs.
- **Section 9 live:** no independent GPT live smoke (M13, optional).
- **Section 7 (I10, I11), section 8 (R12), section 2 (F9–F14), section 1 (L9–L13), section 10 (X11–X16), section 6 (E13, E14), sections 3–5:** as in the earlier handovers' §5.
- **Test debt:** `smoke-fixes` (11 FAIL lines, identical on main); the two stale Animals tamper definitions; 19b.
- **Sun (carried):** A provider constants; C NRL equivalence; B unresolved.

## 6. Checklist status (`docs/concepts/SIGNALS-CHECKLIST.md` rev 58)

| Status | Items |
|---|---|
| Done | **Section 3:** G0–G8. **Section 4:** S0–S9. **Section 5:** A0–A7, A9. **Section 6:** E0–E3, E5–E12, E15. **Section 10:** X0–X10. **Section 1:** L0, L1, L2, L2a, L2b, L2c, L3, L3d, L5, L6, L7, L8. **Section 2:** F0, F1, F2, F2a, F2b, F2c, F3, F4a, F5, F6, F7, F8. **Section 8:** R0–R11. **Section 7:** I0, I1, I2, I2a, I3, I4a, I5, I6, I7, I8. **Section 9:** M0–M7, M8–M12 (incl. M3a). |
| Superseded | L3a–L3c; F4; I4 |
| Closed | G9; A13; E16 |
| Not done (optional) | Independent GPT live checks: A8, E17, X11, L9, F9, I9, **M13** |
| Remaining | Section **9 (ionosphere subchunk)**, 11, 12A, 12B — none selected |
| Deferred | G10, G13; S10; A10; E18; X12; X17; L4; L10; F10; R12 (devices etc.); I10 |
| Carried | G11, G12, G14; S11, S12; A11, A12; E4, E13, E14; X13–X16; L11–L13; F11–F14; R12 (390 px caption); I11 |

## 7. Access, tools and browser surfaces

**Chad's access paragraph, verbatim:**

> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

**Surfaces that worked this thread** (discover them again; many are deferred and load via ToolSearch):
- **Mac** (`mcp__remote-devices__*`): ask once with `device_request_folder_access` for `~/mother-earth`, `~/Documents` and `~/Downloads` (Chad approves; this thread it was granted at once). The mirror is `~/Documents/Mother Earth/` (mounted `~/mnt/Documents/Mother Earth`); GPT's folder `~/Documents/ChatGPT/Mother Earth/` (read GPT's files only). `device_bash` runs in a Linux VM with git and reaches github.com, **not** github.io, bgs.ac.uk or workers.dev. `device_stage_files` copies Mac → container uploads. Delete permission is per session (`device_request_delete_permission`; granted this thread for Documents and Downloads).
- **Browser pane** (`mcp__remote-devices__Claude_Browser__*`, preferred browser): tabs left open: GitHub (signed in), Cloudflare dashboard. Reaches github.io, the hub, INTERMAGNET/BGS GIN, DataCite, USGS, Copernicus. Downloads triggered from the pane (blob + anchor click) land in `~/Downloads` (a second quick click can be skipped — check and re-save from the in-page bytes). Calls time out at about 45–50 s, so run long work detached and poll. **Branch deletes** work on the branches page (`…/branches/all?query=<name>`: click the `octicon-trash` button in each row from page script); confirm with `git ls-remote`.
- **Chrome extension** (`mcp__claude-in-chrome__*`): connected ("Browser 1", macOS); not needed this thread.
- **Cloudflare:** hub `/status` public, read from the pane; no Cloudflare action this thread.
- **Container:** `git push` works after `mcp__claude-code-remote__add_repo` (`access: push`); **`git push --delete` is refused**; `gh api` works (Pages runs by `head_sha`); github.io, bgs.ac.uk and workers.dev are refused from the shell.
- **Real blockers:** none known.

## 8. Fresh-container test setup and baseline exceptions

Only needed when a change needs testing; select tests by §4. Run suites **serially** from the tree under test; never amend a commit once a logged run has used it.
- **Setup:** clone (attach for push first if commits will be pushed), `git fetch --depth=1000`. `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`. In `/home/claude/spike`: `npm init -y`, then `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/barlow-condensed @fontsource/ibm-plex-mono @fontsource/ibm-plex-sans @fontsource/inter @fontsource/space-grotesk` (without the fonts `signals-nav` stops). Static server `python3 -m http.server 8899 --bind 127.0.0.1` in the tree under test. Section 7 builder: `pip install --break-system-packages netCDF4 h5py`.
- **Section 9:** stage Mac `_source-data/signals-magnetic/` (read-only) and set `SIGNALS_MAGNETIC_SRC=<staged dir>`. `phase1/signals-magnetic-ui.test.cjs` **110** checks, **34** break definitions (25 module, 9 page); `node phase1/signals/magnetic_sri.mjs --check` (key `202612041700`); builder `python3 phase1/signals/build_magnetic.py assets/signals/magnetic --check --module signals-magnetic.js` and `python3 phase1/signals/test_build_magnetic.py` (**38**; builder breaks `no-sentinel`, `swap-xy`, `absolute`, `header-unchecked`).
- **Section 7:** `signals-infrasound-ui` 122 (35 breaks); `infrasound_sri.mjs --check`; builder 145. **Section 8:** `signals-schumann-ui` 98; `schumann_sri.mjs --check`; builder 32. **Section 2:** `signals-spectral-ui` 87. **Section 1:** `signals-landsat-ui` 95.
- **Signals, sections 3–6 and 10:** `signals-ui` 66; `signals-nav` 3,886; `signals-sound-ui` 86; `signals-animals-ui` **107/108** (19b, disclosed); `signals-seismic-ui` 71; `signals-seismic-targeted` 53; `signals-solar-ui` 76. Catalogue pins: `signals-ui` 1e and `signals-sound-ui` 1c list the ten sections with controls (now including `#magnetic`).
- **Manifest:** from a clean `git archive` export of a commit holding the 145 served files: `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-04-signals-infrasound-rc-manifest.json --out reviews/evidence/2026-12-04-signals-magnetic-rc-manifest.json --check` (expect equal, 145). **A new release extends this 145-path manifest as its base, with `--out`/`--verifier` at their final repo paths** (section 9 lesson 1). Extend the tool's directory list for any new asset folder.
- **Animals:** `animals-tab-ui` **349/42** (baseline, identical on main); `animals-assessment-ui` 51; `animals-census-ui` 71.
- **Baseline exceptions:** kept-ui 18/3; osmc-reliability-ui 40/1; quakes-ships-status-ui 123/1; ux-round1 33/1; timeline-mixed-assets 15/3; smoke-fixes (11 FAIL lines); `tides-ui` T1a fails by design on generator edits.

## 9. Cleanup done at this close-out

- **Branches:** `signals-magnetic-ui` (`f07694e`) and `signals-magnetic-rc` (`1808aeb`): each tip confirmed in main on full history (non-shallow clone, 0 ahead), deleted on GitHub (branches page) and locally; `git ls-remote` shows neither. **Kept** (other workstreams, unique commits): `animals-prep` `3760549` (3 ahead), `cape-town-public-proposal` `3608a5c` (1), `cape-town-station-rc` `8012a0f` (10), `earth-from-space-fixtures-rc` `9457622` (7), `earth-from-space-rc` `e9242a4` (73), `earth-from-space-stage-d-docs-r2` `496ec79` (1), `sun-isois-proto` `9511538` (5, private B), `widths-preview-rc` `2b20b0a` (3).
- **Mac Downloads:** 4 files, 1,131,953 B removed (the HER IAGA-2002 copies), each `cmp`-equal to the retained `_source-data/signals-magnetic/` copy just before removal; retained set `SHA256SUMS` 4/4 OK after. Other Downloads files left alone.
- **Mac `_review/`:** the two section 9 packets removed, **38 files, 5,303,674 B** (`…-magnetic-ui-preview-f07694e/` 22 files, `…-magnetic-rc-1808aeb/` 16 files); 36 were git blobs; the 2 `INDEX.txt` files (not in git) were kept first in `_preserved/2026-12-04-signals-magnetic-review-packet-indexes/` (with `SHA256SUMS.txt`). Other packets (Sun) kept.
- **`_sync-preserved/`:** 103 files checked against every git object; 0 byte-identical; **all 103 kept**. No new preserved copies were needed by this thread's mirrors (every Mac copy equalled the expected old blob); see STATUS for the close-out mirror.
- **Project:** before **1,802,984 / 2,000,000 B**. Removed, each read first and equal to git: the section 9 preview record and RC record. `claude/HANDOVER-SIGNALS.md` replaced in place. Size after: STATUS.
- **Container:** scratch removed; the working tree is clean (STATUS).
- **Kept on purpose:** all of `_source-data` incl. `signals-magnetic/` (4 files + `SHA256SUMS`); `_preserved`; `_brand`; the Sun `_review` packets; GPT's folder and all GPT reviews/zips; every release record, manifest, verifier and live report; Watkins correspondence; macOS `.DS_Store` files.

## 10. Next agreed action and its boundaries

1. **Read in:** START-HERE (the §2 rules, the live lines, the section 9 pointer, the lessons), STATUS (newest), this file, checklist rev 58. Also Chad's memory and past chats. Establish main with `git ls-remote origin main` and confirm a clean tree.
2. **Served-manifest check:** fetch the live `reviews/evidence/2026-12-04-signals-magnetic-rc-manifest.json` and confirm sha `3eef34aa…c8a4`; then run the reviewed verifier unchanged (detached) from a no-CSP tab on the live site. Pass = `manifest_ok` true and 145/145. Read the hub `/status` (expect 0.6.25).
3. **Access:** discover and check tools, deferred tools and browser surfaces; ask once for the Mac folders; name any session permission that genuinely needs renewing (folder access and delete permission are per session; the repo must be attached for push).
4. **Report to Chad when oriented,** in a few lines, then **hold.**
5. **Then, only on his choice and go:** one of the §4 options, as a bounded docs-only assessment. Tell him exact files, purpose and size before any download. No build.
6. **Boundaries:** no deploy, data download, broad test run, account, correspondence, provider contact, hardware change, build, assessment or feature start just because a handover exists. One item at a time; the next only on his go. Keep separate: the ionosphere subchunk, solar-image pairing, Sentinel-2/radar, spectral band overlay, section 8 long-term/model options. Watkins waits on permission. Animals standby; private Sun B out of scope. The three hub observations stay separate and uninvestigated.

## 11. Opening message for the next thread (copy and paste as one block)

```
Mother Earth, new thread. Programme: SIGNALS. Sections 1–10 are live and closed out for their released parts (section 9 = magnetic field only; the ionosphere subchunk is separate and unassessed). Nothing is selected next. GPT's carry-forward options, each on my choice and go only, each starting as a bounded docs-only assessment: §9 ionosphere (one documented ionogram image; virtual height is not true altitude), §11 human-made radio (reference explanation plus a small sample of metrics from my existing 1090 MHz receiver if available; station privacy, no retuning or feeder changes), §12A radio astronomy (one published/calibrated image or spectrum, MeerKAT a candidate), §12B gravitational waves (a short GW150914 strain example). "Underwater sound next" is obsolete. Tell me before any source download, naming files, purpose and size. Nothing starts until I say go.

Read START-HERE.md first (§2 standing rules, including the testing rule; the top live lines; the "SIGNALS SECTION 9 (MAGNETIC FIELD) RELEASED AND CLOSED OUT" pointer; lessons, newest first), then STATUS.md (newest first), then reviews/2026-12-04-signals-handover-after-section9.md (Project copy claude/HANDOVER-SIGNALS.md), then docs/concepts/SIGNALS-CHECKLIST.md rev 58, then reviews/2026-12-04-signals-magnetic-release-record.md §2–§7. Also read my memory and search past chats so you know who I am and what we've built.

State: section 9 (Earth's magnetic field: Hermanus HER one-minute X/Y/Z in nT, 10–12 May 2024 UTC, distributed as definitive via the INTERMAGNET portal, SANSA Space Science; equal 600 nT traces; default the H-minimum minute 11 May 02:31 UTC; fourth column G excluded; CC BY-NC 4.0 plus SANSA's commercial-permission line) is live. GPT-passed preview f07694e; payload da51e97; my Approve line on 1808aeb; release merge 73d4b11 (tree = 1808aeb's; all 145 served paths identical across da51e97, 1808aeb, 73d4b11 and records 9ef7dbd); page only; hub 0.6.25 untouched (read 18:00:22 UTC). Served comparison in force: reviews/evidence/2026-12-04-signals-magnetic-rc-manifest.json (145 paths, sha 3eef34aa…c8a4, extending the section 7 142-path manifest); verifier reviews/evidence/2026-12-04-signals-magnetic-rc-live-verify.js (18,712 B, sha 71894156…0935); saved live report …-signals-magnetic-live-verify-report.json (sha b05b865c…b2b8, byte-identical to the pane's JSON). Claude verified manifest_ok true and 145/145 live and inspected the section; GPT reviewed offline; no independent GPT live smoke. Carried: no real phones/Safari/screen readers/real bfcache/slow networks/hardware; source limits O1–O7 (SANSA archive-terms interpretation, G column origin, minute alignment unstated, coordinate differences, no DOI/individual review record unverified, G5 context external, gap-free ≠ uninterrupted, Nyquist a ceiling); yearly/pre-rebuild magnetic recheck; section 5 test 19b stays a disclosed historical gate at +7,814 B (no Animals cleanup or pin extension). Rollback: git revert -m 1 73d4b11.

Kept separate: the ionosphere subchunk; section 8 long-term series and model panel; solar-image pairing (section 10 D5); Sentinel-2/radar (section 1); any spectral band overlay (section 2 D5); Watkins (section 5 cuts) — my application went out 3 Dec, permission pending, no correspondence without me. Parked/standby: Animals, private Sun B, CDIP. No EarthScope account without me. No SANSA correspondence without me. The three hub jobs reported down (opensky-bbox 31 Oct, history:drifter-fixes 3 Dec, firms:recovery 4 Dec) stay separate and uninvestigated. Keep all twelve catalogue labels and 12A/12B separate.

Testing workflow (standing rule, START-HERE §2): select tests from the actual changed feature and its shared dependencies; Animals checks only when Animals or its dependencies change; don't extend the historical Animals preservation pins; reuse completed evidence when implementation and inputs are unchanged; rerun breaks only where code or assumptions changed; prove new tests bite with targeted controls; broader packs only with a stated reason; keep tests and disclose carried failures.

First, and only this: establish current main (git ls-remote) and a clean tree; run the served-manifest check against the live site (manifest sha first, then the reviewed verifier unchanged, detached; pass = manifest_ok true and 145/145); read the hub /status; discover and check your tools, deferred tools and browser surfaces; then report to me in a few lines when oriented and hold. Do not deploy, download data, run broad tests, or start an assessment or build just because you got a handover. One item at a time, the next only on my go. Tell me before any download.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.
```
