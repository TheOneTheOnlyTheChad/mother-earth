# Mother Earth: next-thread handover after SIGNALS section 12B (gravitational waves). Next recommended: §9 ionosphere, on Chad's go only

5 Dec 2026 · Claude · records only. Times are UTC clock readings or labelled commit times (SAST = UTC + 2).

- **Location.** "This commit" means the main commit that carries this file. Find it with `git log -1 -- reviews/2026-12-05-signals-handover-after-section12b.md`.
- **Supersedes** `reviews/2026-12-04-signals-handover-after-section9.md`. That file stays in the repo as history, and its facts for sections 1–10 still hold.
- **Project copy:** `claude/HANDOVER-SIGNALS.md`, replaced in place.

**Bottom line:**
- **SIGNALS section 12B (gravitational waves) is live, verified and closed out.**
  - **What it shows:** GW150914 as recorded by LIGO Hanford (H1) and Livingston (L1), from GWOSC GWTC-1 v3 R1 strain (4 kHz, 32 s files).
    - Two equal panels, −0.6 to +0.2 s around T_EVENT = GPS 1126259462.4 (09:50:45.4 UTC), 1,639 samples each.
    - The default view is filtered strain (35–350 Hz, in ×10⁻²¹). A whitened view (in σ) has an optional L1 alignment.
    - The published model is off by default and is never drawn on the whitened view.
    - Two spectrogram grids, H1 and L1.
    - Four explicitly processed 4.0 s clips at 8 kHz: H1 and L1 original, and each shifted +400 Hz. Each is fetched on its first Play.
    - It is a historical replay. It is not live and not a recording.
  - **Rights:** GWOSC data under CC BY 4.0. The Signals page carries the opening credit sentence; Sources carries the full acknowledgement paragraph verbatim. Everything loads only on Open.
- **Release identity** (checked in git; release record §2 and §6.1):

  | Role | Commit |
  |---|---|
  | GPT-passed preview | `cff261a975043e33942475cbae4a2fbd308252f7` |
  | Payload (served bytes; manifest candidate) | `5c743f2aa1dbd781df697260d517b17df43de850` |
  | Reviewed (GPT final RC recheck PASS) | `122e0092c95c9af8fc07f6f9fa4c7ab3b8034393` |
  | Approved (Chad's Approve line; records-only child of `122e009`) | `22b8809f690462dda3808341c95834b0da266fbb` |
  | Release merge (deployed) | `787b49b24478b15d54e8c654180a86d4028dc8e4`, tree = `22b8809`'s |
  | Release records | `d70d94c`, `cdfd51c` (records only) |

  - **All 154 served paths are the same git blob at `5c743f2`, `122e009`, `22b8809`, `787b49b`, `d70d94c` and `cdfd51c`.** This close-out commit is records only.
  - Page only. **Hub untouched:** 0.6.25, read 12:09:24 UTC.
- **Live checks (Claude):**
  - The pinned verifier was sha-checked on the live site, then run unchanged and detached: `manifest_ok` true, **154/154**, all 200 (11:58:08.462–11:59:13.552 UTC).
  - Live inspection 12:00:10–12:00:22 UTC.
  - Settle check after the records deploy, 12:02:33–12:02:38 UTC: the manifest sha and all 11 added or changed files were equal.
- **GPT** passed the assessment (rev 2 recheck), the preview (records recheck) and the RC (final recheck). Its final notes are in release record §6.4. **GPT ran no live smoke** (12B G10, optional).
- **Still live:** sections 1–10 (section 9 is the magnetic part only), the logo and the Animals assessment card.
- **Next: GPT recommends the §9 ionosphere subchunk** (one ionogram image). The next thread orients, reports and **holds**. The assessment starts only on Chad's go (§10).

## 1. Roles and talk style

- **Roles:**
  - **Chad** owns the project, chooses scope and approves production with his own "Approve: …" line naming the exact candidate commit.
  - **Claude** implements, tests and prepares candidates. It deploys only after that approval, then verifies live and keeps the records.
  - **GPT** reviews independently and is the spec partner. **GPT's suggested approval lines are never Chad's approval.**
- **Talk style:**
  - Call him "bro". Bottom line first, then short sections. No apologies or padding.
  - Times he reads are in SAST. Science times are in UTC, labelled.
  - Say up front what needs him at the Mac, and warn him before anything long.
  - **Ask once, up front, for the permissions the work will need** (folder access, delete permission), so he isn't left waiting on prompts.
  - **Before any download,** tell him the exact files, purpose and size, and wait for his go. He is often on his phone.
  - **Sites with human verification:** open them in the browser pane, or his Chrome extension if needed, and tell him straight away so he can click verify himself. Never complete a CAPTCHA. If a site still rejects, he can switch his VPN on, or save downloads himself.
  - He relays GPT's reviews. **Read GPT's files directly from `~/Documents/ChatGPT/Mother Earth/`.** Look there for new GPT files before writing "none filed".
- **Records:**
  - **Every time is a pasted clock reading or a labelled commit time.** Never type one from memory.
  - **Copy hashes and sizes from the committed bytes:** one `wc -c`/`sha256sum` run on the committed file. **Abbreviate a hash from one printed full value** (first 8 and last 4 characters; 12B lesson 8).
  - **Derive every count from the suite or run log,** never from memory.
  - File GPT reviews and evidence zips unchanged in `reviews/` and `reviews/evidence/<name>/`. Check the sha256 against the Mac copy, and the zip members against its MANIFEST.
  - Preserve Mac copies before overwriting them, into `_sync-preserved/<UTC>-<tag>/<path>`.
  - Never rewrite history in a record; append corrections.
- **Housekeeping Chad wants done without asking:**
  - Delete merged branches once their tips are confirmed in main on full history.
  - Clean up Mac and Project files that are safely retained elsewhere.
  - Mac delete permission is per session (`device_request_delete_permission`).

## 2. Main, releases, live state and evidence

| | |
|---|---|
| Main at hand-over | **This commit**, records only. It follows `cdfd51c` and `d70d94c` (release records) and `787b49b` (release). **Recheck with `git ls-remote origin main`.** |
| Section 12B release merge | `787b49b`, `--no-ff`, parents `8f9369f` (main, confirmed by `ls-remote`) and `22b8809`. Pushed 11:50:49 UTC (clock) as a fast-forward `8f9369f..787b49b`, no force. **Pages run number not recorded:** `gh api` returned no Actions data here. Deployment was established live at 11:57:54 UTC (module and manifest served with their pinned bytes, HTTP 200). |
| Approval | Chad, verbatim: "Approve: release SIGNALS section 12B signals-gw-rc at 22b8809f690462dda3808341c95834b0da266fbb (payload 5c743f2aa1dbd781df697260d517b17df43de850; manifest 50b4e574c1ccea268d95351dc8025bc8f26cba24559345d5dd43900841d17f3a, 154 paths; verifier e96c385fc9d3a55215e19334a7bd4b4d2e9062a2a9b65e2202d84110dee0dc73). Merge --no-ff into main, no force, Pages deploy, pinned verifier must pass manifest_ok true and 154/154. Page only, no hub change." **Used up by this release.** |
| Candidate history | 1. Assessment rev 1 (`49e3f19`): GPT feasibility PASS; proposal REVISE R1 (window), R2 (loader contract), C1.<br>2. Rev 2 (`cda0acd`): GPT focused recheck PASS.<br>3. Chad accepted D1–D12 and gave the preview go.<br>4. Preview `50f0a91`. Chad accepted P1 and P2b (caps) at `63778ef`. GPT preview review of `63778ef`: REVISE R1–R4.<br>5. Revision r1 `ae60314`. Chad raised the module cap to 30,500 B at `818d4c0`. GPT r1 recheck: R1–R4 closed; N1 and N2 requested.<br>6. `cff261a`: GPT records recheck PASS; preview review complete. Filed at `5c743f2` (= payload).<br>7. RC `86670f4`: GPT RC review REVISE, records only (RC-R1).<br>8. `122e009`: GPT final RC recheck PASS; filed at `22b8809`.<br>9. Chad's Approve line for `22b8809`. |
| Chad's decisions, section 12B | Assessment rev 2 §10, D1–D12 as recommended:<br>• D1 GWTC-1 v3 R1, 32 s, 4 kHz, H1 + L1.<br>• D2 both detectors.<br>• D3 noise from a 1024 s Welch of the retained 4096 s files, offline at build.<br>• D4 filtered (default) + whitened + spectrogram; no raw plot.<br>• D5 LIGO Fig. 1 model, filtered view only, off by default.<br>• D6 four clips (original and +400 Hz, labelled), 8 kHz, each fetched on first Play.<br>• D7 whitened STFT, 16–512 Hz, fixed 0–25.<br>• D8 one T_EVENT reference.<br>• D9 caps (amended, below).<br>• D10 GWTC-2.1 v4 values labelled with their version and check date.<br>• D11 sky location as text only.<br>• D12 yearly and pre-rebuild GWOSC recheck.<br>**Caps (Chad):** module 30,500 B (raised from 30,000, "for this one"), first open 80,000 B, audio 75,000 B total and 22,000 B per clip. Overruns against the original D9 recorded (G5a). |
| Measured | Module `signals-gw.js` 30,456 B, sha256 `100cd44b…7eee`, SRI key `202612050915` (**44 B headroom**).<br>Data `gw150914-R1.json` 24,031 B (`950f8875…5842`). Grids 9,639 + 9,252 B. `SOURCE.json` 6,753 B.<br>First open 73,378 B in 4 requests. Clips 15,106 / 19,469 / 16,044 / 21,498 B (72,117 total).<br>Against `8f9369f`: `signals.html` +9,123 B (60,913 → 70,036); `sources.html` +7,611 B (222,960 → 230,571). |
| GPT reviews, section 12B | All filed unchanged, with sha equal to the Mac copies; zips are in `reviews/evidence/<same name>/`.<br>• Assessment review `reviews/2026-12-05-signals-section12b-assessment-review-gpt.md` (`6f825b14…7610`; zip `1eb83110…dcb0`).<br>• Rev 2 recheck PASS `…-section12b-assessment-rev2-recheck-gpt.md` (`3218ef80…a8f6`; zip `503f2062…b3fe`).<br>• Preview review REVISE `…-signals-gw-ui-preview-review-gpt.md` (`0f107cf7…1526`; zip `e7147f7b…c3cf`).<br>• R1 recheck `…-gw-ui-preview-r1-recheck-gpt.md` (`c62ffa9d…7915`; zip `efa9e70d…88fb`).<br>• Records recheck PASS `…-gw-ui-preview-records-recheck-gpt.md` (`fb201117…b1b5`; zip `5940a049…e40f`).<br>• RC review REVISE (records only) `…-signals-gw-release-rc-review-gpt.md` (`c4de2ead…cb7d`; zip `2bff05c2…bf06`).<br>• Final RC recheck PASS `…-gw-release-rc-final-recheck-gpt.md` (`709708a6…0c91`; zip `58360f01…f397`).<br>GPT's final notes were in chat only (release record §6.4). |
| Served comparison in force | `reviews/evidence/2026-12-05-signals-gw-rc-manifest.json`: **154 paths**, 25,524 B, sha256 `50b4e574c1ccea268d95351dc8025bc8f26cba24559345d5dd43900841d17f3a`.<br>It extends the section 9 manifest (145 paths, `3eef34aa…c8a4`): 9 added (`signals-gw.js` and the 8 files in `assets/signals/gw/`), 2 changed (`signals.html`, `sources.html`), 0 removed.<br>Written by `phase1/signals/release_manifest.mjs` (base-extending, refuses overwrites; its directory list now includes `assets/signals/gw/`). |
| Reviewed verifier | `reviews/evidence/2026-12-05-signals-gw-rc-live-verify.js`, **19,723 B**, sha256 `e96c385fc9d3a55215e19334a7bd4b4d2e9062a2a9b65e2202d84110dee0dc73`.<br>**To run it unchanged:**<br>1. Open a no-CSP page on the site (the manifest URL).<br>2. Fetch the verifier's bytes and check the sha in the page.<br>3. `(0,eval)` the bytes **detached**: store the result on `window` and poll. A run takes about 65 s.<br>**Pass = `manifest_ok === true` AND 154/154.** |
| Live check | 11:58:08.462–11:59:13.552 UTC: manifest gate true, 154/154, bad none. Report `reviews/evidence/2026-12-05-signals-gw-live-verify-report.json` (32,475 B, `555c6aea…e3c0`). It was rebuilt from the manifest and the run's scalars and is byte-identical to the pane's own JSON. |
| Live functional check | Claude, 12:00:10–12:00:22 UTC, browser pane on Chad's Mac (Chrome engine); `reviews/evidence/2026-12-05-signals-gw-release/live-inspection.json`.<br>• Nothing loads before Open.<br>• On Open: the module, two grids and the data are fetched (4 requests); ready at generation 1; filtered view, model off, alignment off; two 1,639-point panels; readout at sample 1280 exact.<br>• First Play: one FLAC, decoded to 4.0 s, played. |
| Hub | **0.6.25, untouched.** Read 12:09:24 UTC. |
| Rollback | `git revert -m 1 787b49b && git push origin main`, on Chad's authority, reviewed against later main. Then the section 9 manifest (`reviews/evidence/2026-12-04-signals-magnetic-rc-manifest.json`, 145 paths, `3eef34aa…c8a4`) is back in force; run its verifier `…-magnetic-rc-live-verify.js` (`71894156…0935`) unchanged. |
| Records | • Release record `reviews/2026-12-05-signals-gw-release-record.md` (§6 close-out).<br>• RC record `reviews/2026-12-05-signals-gw-release-rc.md` (with the appended hash-abbreviation correction).<br>• Preview record `reviews/2026-12-05-signals-gw-ui-preview.md`.<br>• Assessment `docs/concepts/SIGNALS-SECTION12B-ASSESSMENT-AND-PROPOSAL.md` rev 2; evidence `reviews/evidence/2026-12-05-signals-gw-assessment/`.<br>• REGISTER GWOSC entry (live) and Sources `#signals-gw`. |
| Raw source (Mac) | `~/Documents/Mother Earth/_source-data/signals-gw/` holds:<br>• 6 HDF5 files: R1 32 s H1/L1 (the pinned display input); 2016 V2 32 s H1/L1; R1 4096 s H1/L1 (noise estimate only, 130,158,262 and 125,865,927 B).<br>• 6 LIGO Fig. 1 text files, the acknowledgement snapshot and the API evidence JSON.<br>• `SHA256SUMS-batchA.txt`, `-batchB.txt` and `-ack.txt`: 13/13 and 1/1 OK at close-out. |
| Earlier sections (still live) | Section 9: `73d4b11` of `1808aeb`. Section 7: `75b27dd` of `3304c7f`. Section 8: `20cefc9` of `74efdd7`. Section 2: `7886f89` of `ab5bb21`. Section 1: `049d1a3` of `272413f`. Section 10: `112731a` of `ece7f0f`. Section 6: `6b6ec58` of `6aa7ce4`. Section 5: `42fe011` of `302a370`. Section 4: `7e2cc53` of `437a362`. Section 3: `2dc0942` of `c7a4016`. All their files are among the 154. |

## 3. Reading order for the next thread

1. **`START-HERE.md`:**
   - the §1 live lines at the top (section 12B first);
   - the "SIGNALS SECTION 12B (GRAVITATIONAL WAVES) RELEASED AND CLOSED OUT" pointer;
   - the §2 standing rules, including the testing rule;
   - the lessons, newest first (5 Dec section 12B, then 4 Dec section 9, 7, 8, …).
2. **`STATUS.md`**, newest entries (5 Dec).
3. **This file.**
4. **`docs/concepts/SIGNALS-CHECKLIST.md` rev 70**: the 12B block and the programme rows.
5. **`reviews/2026-12-05-signals-gw-release-record.md`** §2–§6.
6. **For the recommended next item, only when Chad says go:**
   - `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`: §9, the access-audit row "GIRO DIDBase" and the first ionospheric chunk. Its sources are `https://giro.uml.edu/didbase/` and `https://giro.uml.edu/didbase/RulesOfTheRoad.html`.
   - `docs/concepts/SIGNALS-SCOPE-AND-SEQUENCE.md`.
   - The section 12B and section 9 assessments (rev 2 each), for the latest pattern: source pins, processing-state wording, reporting precision, the loading contract, measured costs and the decisions list.
7. **Background, only if raised:**
   - Animals: `claude/HANDOVER-ANIMALS.md` (standby; branch `animals-prep` `3760549`).
   - Sun B: `reviews/2026-12-01-sun-handover-after-additions.md` §4–§5 (branch `sun-isois-proto` `9511538`).
   - Watkins: `research/signals-correspondence/2026-12-03-watkins/CORRESPONDENCE-LOG.md` on the Mac.

## 4. Decisions and permissions in force

- **SIGNALS (Chad, 1 Dec)** is the active programme. Each chunk runs: assess → proposal → GPT → Chad's go → branch preview → GPT → RC → Chad's own Approve line → release → records. Passing one chunk approves no other.
- **Section 12B decisions:** see §2. Module headroom is 44 B, so any 12B module change must either remeasure within it or go back to Chad for a decision.
- **Testing workflow (standing rule, START-HERE §2):**
  - Select tests from the changed feature and its shared dependencies.
  - Run Animals checks only when Animals or its dependencies change.
  - **Do not extend the historical Animals preservation pins.**
  - Reuse completed evidence when implementation and inputs are unchanged; rerun breaks only where code or assumptions changed.
  - Prove new tests bite with targeted break controls, each caught only by its rule.
  - Run broader packs only with a stated reason. Keep tests and disclose carried failures.
  - **Test 19b** (`signals-animals-ui`, a historical whole-page growth gate against `origin/main`) is now at +9,123 B for section 12B. Keep it and its failure evidence; don't raise it or use it as validation.
- **Next SIGNALS work: GPT's recommendation (5 Dec), on Chad's go only:**
  - **§9 ionosphere subchunk, one ionogram image.** It starts as a bounded docs-only assessment.
  - Begin with the spec's GIRO/DIDBase sources.
  - State exact files, purpose and size before any download.
  - Use the browser for human verification and tell Chad when he is needed. He can also switch his VPN on or save downloads himself.
  - **No account requests, correspondence, bulk acquisition or build** within the initial assessment.
  - From the spec: GIRO DIDBase images can be browsed publicly; numerical access goes through SAOExplorer with a read-only account requested by email (CC BY-NC-SA 4.0 and provider rules). Do not promise an anonymous numerical API. Virtual height is not automatically true altitude.
- **Other options, unselected:**
  - **§11 human-made radio:** a reference explanation plus a small sample of metrics from Chad's existing 1090 MHz receiver, if available. Preserve station privacy; no retuning or feeder changes.
  - **§12A radio astronomy:** one published or calibrated image or spectrum; MeerKAT is a candidate.
  - Keep all twelve catalogue labels, and keep 12A and 12B separate.
- **Section 12B follow-ups:**
  - **G8:** a separate wording fix for the Open button. It needs its own change, check and review; it has not started.
  - **D12:** a GWOSC recheck yearly and before any rebuild, covering event versions, strain links, the licence and the acknowledgement text. Never silently replace the pinned R1 bytes.
- **Earlier sections' follow-ups** are as in the section 9 handover §4:
  - section 9: INTERMAGNET/GIN yearly recheck; no SANSA correspondence;
  - section 7: BGR six-monthly;
  - section 8: Zenodo yearly;
  - section 2: ScienceBase yearly;
  - section 1: USGS yearly;
  - section 10: NOAA re-release v2-2-2 on 18 Dec 2026, so recheck the bytes before any rebuild.
- **Watkins:** Chad's application went out 3 Dec; the reply is pending. No permission is assumed, and there is no correspondence without him. **Orcasound:** the reply is pending.
- **EarthScope:** dataselect needs an account from 15 Dec 2026. **No account without Chad.**
- **Parked:** CDIP. **Animals** is on standby with its own handover. **Private Sun B** is out of scope, and the Sun close-out is held.
- **Hub observations:** four stay **separate and uninvestigated**: `opensky-bbox`, `history:drifter-fixes`, `firms:recovery` and `ships` (not ok in `/status`).
- **Not authorised without Chad's go:** any build, merge, deployment, hub change, data download, broad test run, account, provider enquiry or correspondence, hardware change (including the receiver or feeder), assessment start or feature start. Production also needs his own Approve line.

## 5. Unresolved findings, verification gaps and testing limits (carried, not resolved)

- **12B G8 (wording):** the Open button's "(three files, about 43 KB)" leaves out the 30,456 B module. The first open is 73,378 B in four requests.
- **12B G10:** no independent GPT live smoke (optional).
- **12B devices:**
  - Safari, a second engine, real phones, screen readers, real bfcache and slow real networks are untested.
  - Transfer sizes were not measured.
  - Audio decoding was checked only in Chromium 158 (container) and in the Mac browser pane (Chrome engine; one clip, live).
- **12B source qualifications:**
  - agreement with LIGO Fig. 1 is close, not identical;
  - the calibration uncertainty is quoted from the detection paper;
  - the L1 continuous-wave hardware injections are disclosed with GWOSC's "probably too weak to detect";
  - the noise estimate uses the 4096 s files, which include the event;
  - the +400 Hz clips are transformed.
- **12B GPT limits (its own recheck):** GPT did no independent full NumPy/SciPy/HDF5 rerun, no PCM decoding or listening, and no feature-browser, Safari, phone, screen-reader or real-bfcache test. The DSP correlations, noise estimates, lags and peak measurements remain attributed to Claude.
- **12B Pages run number** is not recorded (`gh api` returned no data); the deployment was established by live probes.
- **Earlier sections** (section 9 O1–O7 and M13; section 7 I10, I11; section 8 R12; section 2 F9–F14; section 1 L9–L13; section 10 X11–X16; section 6 E13, E14; sections 3–5): as in the earlier handovers' §5.
- **Test debt:**
  - `smoke-fixes` (11 FAIL lines, identical on main);
  - the two stale Animals tamper definitions;
  - test 19b (+9,123 B).
- **Sun (carried):** A provider constants; C NRL equivalence; B unresolved.

## 6. Checklist status (`docs/concepts/SIGNALS-CHECKLIST.md` rev 70; parsed from the file)

| Status | Items |
|---|---|
| Done | **Section 3:** G0–G8. **Section 4:** S0–S9. **Section 5:** A0–A7, A9. **Section 6:** E0–E3 (incl. E2a, E2b), E5–E12 (incl. E9a, E11a), E15. **Section 1:** L0, L1, L2, L2a, L2b, L2c, L3, L3d, L5, L6, L7, L8. **Section 2:** F0, F1, F2, F2a, F2b, F2c, F3, F4a, F5, F6, F7, F8. **Section 8:** R0–R11. **Section 7:** I0, I1, I2, I2a, I3, I4a, I5, I6, I7, I8. **Section 9:** M0–M12 (incl. M3a). **Section 10:** X0–X10. **Section 12B:** G0, G1, G2, G2b, G3, G3b, G4, G5, G5a, G6, G6a, G6b, G6c, G6d, G6e, G7a, G7b, G7b2, G7c, G9 |
| Superseded | L3a–L3c; F4; I4 |
| Closed | Section 3 G9; A13; E16 |
| Not done (optional) | Independent GPT live checks: A8, E17, L9, F9, I9, M13, X11, **12B G10** |
| Remaining | Section **9 ionosphere subchunk** (GPT's recommended next), 11, 12A. None started |
| Deferred | Section 3 G10, G13; S10; A10; E18; L4, L10; F10; R12; I10; X12, X17 |
| Carried | Section 3 G11, G12, G14; S11, S12; A11, A12; E4, E13, E14; L11–L13; F11–F14; I11; X13–X16; **12B G8, G11** |

The 12B item IDs (G0–G11) are local to section 12B. Section 3 also uses G0–G14, so cite them as "12B G8" and so on.

## 7. Access, tools and browser surfaces

**Chad's access paragraph, verbatim:**

> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

**Surfaces that worked this thread.** Discover them again: many are deferred and load through ToolSearch.

- **Mac** (`mcp__remote-devices__*`):
  - **Folder access:** ask once with `device_request_folder_access` for `~/mother-earth`, `~/Documents` and `~/Downloads`. The mirror is `~/Documents/Mother Earth/` (mounted at `~/mnt/Documents/Mother Earth`).
  - **GPT's folder** is `~/Documents/ChatGPT/Mother Earth/`; read GPT's files only.
  - **`device_bash`** runs in a Linux VM with git. It reaches github.com, **not** github.io, gwosc.org or workers.dev.
  - **`device_stage_files`** copies Mac files into the container's uploads.
  - **Binaries:** `device_commit_files` corrupts them. Send a tar as base64 and decode it on the Mac, then write files in place with `tar -xOf` (12B lesson 2).
  - **Delete permission** is per session (`device_request_delete_permission`); it was granted this thread for Documents and Downloads. **Ask for it once, up front.**
  - **The auto-mode classifier** may refuse broad pattern deletes; delete by explicit names.
- **Browser pane** (`mcp__remote-devices__Claude_Browser__*`, the preferred browser):
  - GitHub is signed in. It reaches github.io, the hub and GWOSC.
  - Calls time out at about 45–50 s, so run long work detached and poll.
  - **Branch deletes** work on the branches page (12B lesson 1).
  - Downloads triggered from the pane land in `~/Downloads`.
- **Chrome extension** (`mcp__claude-in-chrome__*`): available; not needed this thread.
- **Cloudflare:** the hub's `/status` is public and was read from the pane. There was no Cloudflare action this thread.
- **Container:**
  - `git push` works after `mcp__claude-code-remote__add_repo` (`access: push`). **`git push --delete` is refused (403).**
  - `gh api` Actions queries returned no data this thread.
  - github.io, gwosc.org and workers.dev are refused from the shell.
- **Real blockers:** none known.

## 8. Fresh-container test setup and baseline exceptions

Only needed when a change needs testing; select tests by §4. Run suites **serially** from the tree under test, and never amend a commit once a logged run has used it.

- **Setup:**
  - Clone the repo (attach it for push first if commits will be pushed), then `git fetch --depth=1000`.
  - `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`.
  - In `/home/claude/spike`: `npm init -y`, then `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/barlow-condensed @fontsource/ibm-plex-mono @fontsource/ibm-plex-sans @fontsource/inter @fontsource/space-grotesk`. Without the fonts, `signals-nav` stops.
  - Static server: `setsid nohup python3 -m http.server 8899 --bind 127.0.0.1` in the tree under test. It dies on shell resets, so check it before each suite.
- **Section 12B:**
  - `phase1/signals-gw-ui.test.cjs`: **178** checks, with **57** break definitions. The suite routes all served files itself.
  - `node phase1/signals/gw_sri.mjs --check` (key `202612050915`).
  - Builder `SIGNALS_GW_SRC=<staged dir> python3 phase1/signals/build_gw.py assets/signals/gw --check --module signals-gw.js`, and its tests `python3 phase1/signals/test_build_gw.py` (**55** checks, 8 builder breaks; preview record §3.2). Both read the Mac `_source-data/signals-gw/` staged read-only, through `SIGNALS_GW_SRC=<staged dir>`.
  - The cap checks read Chad's amended caps.
- **Section 9:** `signals-magnetic-ui` **110**. It needs `SIGNALS_MAGNETIC_SRC` pointing at the staged Mac `_source-data/signals-magnetic/`.
- **Other sections:**
  - Section 7: `signals-infrasound-ui` 122. Section 8: `signals-schumann-ui` 98. Section 2: `signals-spectral-ui` 87. Section 1: `signals-landsat-ui` 95.
  - Sections 3–6 and 10: `signals-ui` 66; `signals-nav` 3,886; `signals-sound-ui` 86; `signals-animals-ui` **107/108** (19b, disclosed); `signals-seismic-ui` 71; `signals-seismic-targeted` 53; `signals-solar-ui` 76.
- **Manifest:**
  - From a clean `git archive` export of a commit that holds the 154 served files: `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-04-signals-magnetic-rc-manifest.json --out reviews/evidence/2026-12-05-signals-gw-rc-manifest.json --check`. Expect equal, 154.
  - **A new release extends this 154-path manifest as its base,** with `--out` and `--verifier` at their final repo paths. Extend the tool's directory list for any new asset folder.
- **Animals:**
  - `animals-tab-ui` **349/42** (baseline, identical on main); `animals-assessment-ui` 51; `animals-census-ui` 71.
  - **The Animals suites need git** (`git show origin/main`), so run them from the repo, not from an export (12B lesson 6).
- **Baseline exceptions:**
  - kept-ui 18/3; osmc-reliability-ui 40/1; quakes-ships-status-ui 123/1; ux-round1 33/1; timeline-mixed-assets 15/3;
  - smoke-fixes (11 FAIL lines);
  - `tides-ui` T1a fails by design on generator edits.

## 9. Cleanup done at this close-out

- **Branches:**
  - Deleted: `signals-gw-assess` (`5cdcd06`), `signals-gw-ui` (`5c743f2`) and `signals-gw-rc` (`22b8809`). Each tip was confirmed in main on full history (`fetch --depth=1000`, 0 ahead), then deleted on GitHub (branches page) and locally. `git ls-remote` shows none of them.
  - **Kept** (other workstreams, unique commits): `animals-prep` `3760549` (3 ahead), `cape-town-public-proposal` `3608a5c` (1), `cape-town-station-rc` `8012a0f` (10), `earth-from-space-fixtures-rc` `9457622` (7), `earth-from-space-rc` `e9242a4` (73), `earth-from-space-stage-d-docs-r2` `496ec79` (1), `sun-isois-proto` `9511538` (5, private B), `widths-preview-rc` `2b20b0a` (3).
- **Mac Downloads:**
  - Removed 14 GWOSC files, **261,253,963 B**: the six HDF5 files, the six Fig. 1 text files, the acknowledgement HTML and the API evidence JSON. Each was `cmp`-equal to its retained `_source-data/signals-gw/` copy just before removal. The retained set was 13/13 + 1/1 sha256 OK first.
  - Also removed `REGISTER.md` (275,098 B), a git blob (`14dfcb25…`).
  - Chad's other Downloads files were left alone.
- **Mac `_to_delete/`:** 25 files removed (the 12B base64 transfer files, the mirror tar and its sums, path lists, and the Animals close-out sum lists). Each base64 file decoded to a file retained in `_review/` or in git; the tar matched its recorded sha `f5891322…3550`. The folder is now empty.
- **Mac `_review/`:**
  - Removed the two 12B assessment packets (26 files, each a git blob or a member of GPT's filed evidence ZIPs) and 3 superseded preview ZIPs (`50f0a91`, `63778ef`, `818d4c0`, each byte-identical to a member of GPT's filed ZIPs).
  - With `_to_delete/`, **197,628 KiB** freed.
  - **Kept** as review evidence not held byte-for-byte elsewhere: the final preview packet (`cff261a` ZIP and record), the RC packets `2026-12-05-signals-gw-rc-86670f4/` and `…-122e009/`, and the superseded `ae60314` ZIP. The Sun packets are kept too.
- **`_sync-preserved/`:** 103 files checked against every git object. None was byte-identical, so **all 103 are kept** (6.5 MB).
- **Project:**
  - Before: **1,844,706 / 2,000,000 B**.
  - Removed, each read first and confirmed in GitHub with a later revision kept in the Project: `claude/reviews/2026-11-20-earth-from-space-probe-and-recovery.md`, `…-2026-11-19-earth-from-space-rc.md`, `…-2026-11-26-moon-diviner-ui-rc.md` and `…-2026-11-24-timeline-finds-rc.md`.
  - `claude/HANDOVER-SIGNALS.md` was replaced in place. The size after is in STATUS.
- **Container:** scratch exports, packets, staged uploads, test dependencies and the 8897/8899 servers were removed. The working tree is clean (STATUS).
- **Kept on purpose:**
  - all of `_source-data`, including `signals-gw/` (17 files: 14 data and evidence files plus 3 checksum lists);
  - `_preserved`, `_brand` and GPT's folder;
  - all GPT reviews and zips;
  - every release record, manifest, verifier and live report;
  - the Watkins correspondence;
  - macOS `.DS_Store` files;
  - the two chat attachments in the container.

## 10. Next agreed action and its boundaries

1. **Read in:**
   - START-HERE (the §2 rules, the live lines, the 12B pointer, the lessons), STATUS (newest), this file and checklist rev 70.
   - Chad's memory and past chats.
   - Establish main with `git ls-remote origin main` and confirm a clean tree.
2. **Served-manifest check:**
   - Fetch the live `reviews/evidence/2026-12-05-signals-gw-rc-manifest.json` and confirm sha `50b4e574…7f3a`.
   - Run the reviewed verifier unchanged (detached) from a no-CSP tab on the live site. Pass = `manifest_ok` true and 154/154.
   - Read the hub `/status` (expect 0.6.25).
3. **Access:** discover and check tools, deferred tools and browser surfaces. Ask once, up front, for the Mac folders and for any delete permission the work will need. Name any session permission that genuinely needs renewing; the repo must be attached for push.
4. **Report to Chad when oriented,** in a few lines, then **hold.**
5. **Then, only on his go:** the §9 ionosphere assessment, under §4's bounds (GIRO/DIDBase first; exact files, purpose and size before any download; no account, correspondence, bulk acquisition or build).
6. **Boundaries:**
   - No deploy, data download, broad test run, account, correspondence, provider contact, hardware change, build, assessment start or feature start just because a handover exists.
   - One item at a time; the next only on his go.
   - Keep separate: the 12B G8 wording fix, solar-image pairing, Sentinel-2/radar, the spectral band overlay, and section 8's long-term and model options.
   - Watkins waits on permission. Animals is on standby; private Sun B is out of scope.
   - The four hub observations stay separate and uninvestigated.

## 11. Opening message for the next thread (copy and paste as one block)

```
Mother Earth, new thread. Programme: SIGNALS. Sections 1–10 and 12B are live and closed out for their released parts (section 9 = magnetic field only; its ionosphere subchunk is separate and unassessed). Next recommended by GPT: the §9 ionosphere subchunk, one documented ionogram image, as a bounded docs-only assessment that starts only on my go. Begin with the spec's GIRO/DIDBase sources; state exact files, purpose and size before any download; use the browser for human verification and tell me straight away when I'm needed (I can switch my VPN on or save downloads myself); no account requests, correspondence, bulk acquisition or build in the initial assessment. Virtual height is not true altitude. Other options (§11 human-made radio, §12A radio astronomy) stay unselected. Nothing starts until I say go.

Read START-HERE.md first (§2 standing rules, including the testing rule; the top live lines; the "SIGNALS SECTION 12B (GRAVITATIONAL WAVES) RELEASED AND CLOSED OUT" pointer; lessons, newest first), then STATUS.md (newest first), then reviews/2026-12-05-signals-handover-after-section12b.md (Project copy claude/HANDOVER-SIGNALS.md), then docs/concepts/SIGNALS-CHECKLIST.md rev 70, then reviews/2026-12-05-signals-gw-release-record.md §2–§6. Also read my memory and search past chats so you know who I am and what we've built.

State: section 12B (gravitational waves: GW150914, GWOSC GWTC-1 v3 R1 strain, LIGO H1 and L1; filtered view by default, whitened view, model off by default, two spectrogram grids, four processed 4.0 s clips fetched on first Play; historical replay, not live, not a recording; CC BY 4.0 with GWOSC's acknowledgement in Sources) is live. GPT-passed preview cff261a; payload 5c743f2; GPT final RC recheck PASS at 122e009; my Approve line on 22b8809 (records-only child); release merge 787b49b (tree = 22b8809's; all 154 served paths identical across 5c743f2, 122e009, 22b8809, 787b49b and records d70d94c, cdfd51c); page only; hub 0.6.25 untouched (read 12:09:24 UTC). Served comparison in force: reviews/evidence/2026-12-05-signals-gw-rc-manifest.json (154 paths, sha 50b4e574…7f3a, extending the section 9 145-path manifest); verifier reviews/evidence/2026-12-05-signals-gw-rc-live-verify.js (19,723 B, sha e96c385f…dc73); saved live report reviews/evidence/2026-12-05-signals-gw-live-verify-report.json (sha 555c6aea…e3c0). Claude verified manifest_ok true and 154/154 live (11:58–11:59 UTC) and inspected the section; GPT reviewed before release; no GPT live smoke (12B G10, optional). Carried: 12B G8, the Open button's "three files, about 43 KB" leaves out the 30,456 B module (a separate wording fix, not started); module headroom 44 B under the 30,500 B cap I set; no Safari/real phones/screen readers/real bfcache/slow networks, transfer sizes unmeasured; source limits (Fig. 1 agreement close not identical, calibration uncertainty quoted, L1 CW injections disclosed, noise from 4096 s files that include the event, +400 Hz clips transformed); Pages run number not recorded; test 19b stays a disclosed historical gate at +9,123 B (no Animals cleanup or pin extension). Rollback: git revert -m 1 787b49b && git push origin main (my decision), then the section 9 manifest is back in force.

Kept separate: the 12B G8 wording fix; section 8 long-term series and model panel; solar-image pairing (section 10 D5); Sentinel-2/radar (section 1); any spectral band overlay (section 2 D5); Watkins (section 5 cuts), my application went out 3 Dec, permission pending, no correspondence without me. Parked/standby: Animals, private Sun B, CDIP. No EarthScope account without me. No SANSA correspondence without me. The four hub observations (opensky-bbox, history:drifter-fixes, firms:recovery, ships) stay separate and uninvestigated. Keep all twelve catalogue labels and 12A/12B separate.

Testing workflow (standing rule, START-HERE §2): select tests from the actual changed feature and its shared dependencies; Animals checks only when Animals or its dependencies change; don't extend the historical Animals preservation pins; reuse completed evidence when implementation and inputs are unchanged; rerun breaks only where code or assumptions changed; prove new tests bite with targeted controls; broader packs only with a stated reason; keep tests and disclose carried failures.

First, and only this: establish current main (git ls-remote) and a clean tree; run the served-manifest check against the live site (manifest sha first, then the reviewed verifier unchanged, detached; pass = manifest_ok true and 154/154); read the hub /status; discover and check your tools, deferred tools and browser surfaces; ask me once, up front, for any folder or delete permission you'll need; then report to me in a few lines when oriented and hold. Do not deploy, download data, run broad tests, or start an assessment or build just because you got a handover. One item at a time, the next only on my go. Tell me before any download.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.
```
