# Mother Earth: next-thread handover after SIGNALS section 2 (next proposed: section 8, Schumann resonances — on Chad's go only)

4 Dec 2026 · Claude · records only. Times are UTC clock readings or labelled commit times (SAST = UTC + 2).

- **Location.** The main commit that carries this file is "this commit"; see `git log -1 -- reviews/2026-12-04-signals-handover-after-section2.md`.
- **Supersedes** `reviews/2026-12-03-signals-handover-after-section1.md`. That file stays in the repo as history; its facts for sections 1, 3–6 and 10 still hold.
- **Project copy:** `claude/HANDOVER-SIGNALS.md`, replaced in place.

**Bottom line:**
- **SIGNALS section 2 (Spectral fingerprints) is live, verified and closed out:** three USGS Spectral Library Version 7 laboratory reference spectra (Kaolinite CM9, Hematite GDS27, Lawn grass GDS91 green; Beckman, absolute reflectance) on one graph, 0.25–3.0 µm. USGS's deleted channels show as gaps. There is a per-channel readout (µm and THz) and an optional error band (USGS standard deviation of the mean, off by default). Static disclaimer, sample table and feature table. Loaded only on Open.
- **Release identity** (checked in git, release record §6.1):

  | Role | Commit |
  |---|---|
  | GPT-passed payload (preview r1) | `2f2bb0937ba6df51dcb608fe3d057390d450c6a6` |
  | GPT-passed RC | `5176ccf900c9d562c73f0b4dd9da1024ce00bea6` |
  | Chad-approved head | `ab5bb21fef130c87a9e5db9b8049d9b2c76a86e0` |
  | Release merge (deployed) | `7886f89c1f505f4e71ef4008d3542e822d4834a7`, tree `6d495188684ba2a6cbb9cb1e2726b9d76bfbcf20` = the approved head's tree |
  | Main when GPT checked | `333a61195e5b4b4e35ccdd79666b1a8bde3dbe6f` (records) |

  - The commits differ by role; **all 136 served paths are the same git blob at all five.**
  - Page only. Hub untouched: 0.6.25, read fresh at 06:16:09 UTC.
- **Live check (Claude):** the pinned verifier was sha-checked on the live site and run unchanged: `manifest_ok` true, **136/136** (05:56:36–05:57:29 UTC). The section was then inspected live. **GPT has not inspected section 2 live**; it reviewed the implementation and RC and checked git identity, the saved report against all 136 entries, and the saved screenshot.
- **Sections 1, 3, 4, 5, 6 and 10 stay live,** as do the logo and the Animals assessment card.
- **Next (GPT's close-out proposal):** section 8, Schumann resonances. Read in, report, then **hold**. On Chad's go only: a bounded docs-only assessment of the historical Nagycenk measurements (§10). This handover is not permission to start it.

## 1. Roles and talk style

- **Roles:**
  - **Chad** owns the project, chooses scope, and approves production with his own "Approve: …" line naming the exact candidate commit.
  - **Claude** implements, tests and prepares candidates. It deploys only after that approval, verifies live and keeps the records.
  - **GPT** reviews independently and is the spec partner. **GPT's suggested approval lines are never Chad's approval.** (This thread Chad asked Claude to draft his Approve line; it became his approval only when he sent it himself.)
- **Talk style:**
  - Call him "bro". Bottom line first, then short sections. No apologies or padding.
  - Times he reads are in SAST. Science times are in UTC, labelled.
  - Say up front what needs him at the Mac, and warn before anything long.
  - Tell him before any download (source, purpose, size); he is often on his phone. Pages with a bot check: open them in his Chrome extension and tell him, so he can click the verify button himself (never complete a CAPTCHA). Use his VPN if a site rejects.
  - He relays GPT's reviews. **Read GPT's files directly from `~/Documents/ChatGPT/Mother Earth/` (connected as `ChatGPT--Mother Earth`), and look there for new GPT files before writing "none filed".**
- **Records:**
  - **Every time is a pasted clock reading or a labelled commit time. Never type one.**
  - **Copy hashes whole from tool output; abbreviate prefix and suffix from the same file** (section 2 lesson 2).
  - File GPT reviews and their evidence zips unchanged in `reviews/` at each review, with a sha256 check against the Mac copy.
  - Preserve before overwriting Mac copies, **into `_sync-preserved/<UTC>-<tag>/<path>`, never as `*.pre-*` beside the file** (section 2 lesson 1).
  - Never rewrite history in a record; append corrections.
  - No personal contact data in the repo.
- **Housekeeping Chad wants done without asking:**
  - Delete merged branches once their tips are confirmed in main on full history.
  - Clean up Mac and Project files that are safely retained elsewhere.
  - Mac delete permission is per session (`device_request_delete_permission`). It was granted this session for the Mother Earth folder and Downloads.

## 2. Main, releases, live state and evidence

| | |
|---|---|
| Main at hand-over | **this commit**, records only. It follows `333a611` (release records) and `7886f89` (release). **Recheck with `git ls-remote origin main`.** |
| Section 2 release merge | `7886f89c1f505f4e71ef4008d3542e822d4834a7`, `--no-ff`, parents `58f6a8f` (main, confirmed by `ls-remote`) and `ab5bb21`. Commit time 05:51:12 UTC; pushed 05:51:14 UTC (clock), no force. Tree `6d495188…` = `ab5bb21`'s tree (checked before the push). Pages "pages build and deployment" for `7886f89`: success, 05:52:12 UTC (`gh run list`). |
| Approval | Chad, verbatim: "Approve: release SIGNALS section 2 (Spectral fingerprints) from signals-spectral-rc at ab5bb21fef130c87a9e5db9b8049d9b2c76a86e0 — payload 2f2bb09, 136-path manifest 3825ca5f…7bc2, pinned verifier 3b1b2932…504d. Merge to main without force-push, deploy via Pages, run the pinned verifier unchanged and require manifest_ok true and 136/136, inspect the live section and save the evidence." **Used up by this release.** |
| Candidate history | Assessment rev 1 (`8d9dbf1`) → GPT REVISE R1/R2 → rev 2 → rev 2.1 (PASS) → Chad's D1–D7 and build go → preview `e766d19` → GPT REVISE R1 (band state after reopen/retry), C1, C2 → preview r1 `2f2bb09` (PASS) → RC `5176ccf` (PASS) → records-only head `ab5bb21` (GPT RC review filed, F4 hash fix, identity note). |
| Chad's decisions, section 2 | Assessment rev 2.1 §10, all as recommended, accepted 4 Dec: D1 samples Kaolinite CM9, Hematite GDS27, Lawn grass GDS91 green; D2 Beckman for all three (one grid); D3 display 0.25–3.0 µm, each curve only between its real valid endpoints, with its gaps; D4 error band available, off by default, labelled "USGS standard deviation of the mean; not total uncertainty"; D5 no band overlay in the first chunk; D6 record titles + DS 1035 definitions plus the 2003 descriptions labelled "superseded in Version 7"; D7 caps data ≤ 26,500 B, module ≤ 18,500 B (preview target), first open ≤ 45,000 B. |
| Measured | Module `signals-spectral.js` 14,324 B (gzip 5,964); data `usgs-splib07a-beck-3.json` 26,115 B (sha256 `5df38d22…8350`); first open 40,439 B in 2 requests; static `signals.html` growth +8,529 B against `58f6a8f` (outside the lazy cap by contract). SRI key `202612040700`. |
| GPT reviews, section 2 (all filed unchanged, sha equal to the Mac copies) | Assessment review `reviews/2026-12-04-signals-section2-assessment-review-gpt.md` (`4f2ecda0…6998`, zip `ddc7ed2e…054f`); rev 2 recheck `…-section2-assessment-rev2-recheck-gpt.md` (`76e79649…d259`, zip `380817c0…ae5e`); rev 2.1 recheck PASS `…-section2-assessment-rev21-recheck-gpt.md` (`37f5fa54…7b70`, zip `812906be…5b97`); preview review REVISE `…-signals-spectral-ui-preview-review-gpt.md` (`23f86caa…03bd`, zip `2229683a…024e`); preview r1 recheck PASS `…-signals-spectral-ui-preview-r1-recheck-gpt.md` (`3c9a3dfd…e986`, zip `55cccf0b…8fb3`); RC review PASS `…-signals-spectral-release-rc-review-gpt.md` (`2a431722…0dc4`, zip `07913812…c6bf`). Zips in `reviews/evidence/<same name>/`. |
| Served comparison in force | `reviews/evidence/2026-12-04-signals-spectral-rc-manifest.json`: **136 paths**, 22,406 B, sha256 `3825ca5fd7caa0122d7f9b038b54e9648f2d9c5fb38a00fa67e2278448037bc2`. It extends the section 1 manifest `reviews/evidence/2026-12-03-signals-landsat-rc-manifest.json` (133, `61bffef2…57b7`): added 3, changed 2 (`signals.html`, `sources.html`), removed 0. Written by `phase1/signals/release_manifest.mjs` (base-extending; refuses overwrites; now covers `assets/signals/landsat/` and `assets/signals/spectral/`). |
| Reviewed verifier | `reviews/evidence/2026-12-04-signals-spectral-rc-live-verify.js`, 17,695 B, sha256 `3b1b293250b0907a30e38242181d2cec1c0bcab923383e128cb511cd785b504d`. To run unchanged: from a no-CSP page on the site (e.g. the manifest URL), fetch its bytes, check the sha in the page, then `(0,eval)` those bytes **detached** (store the promise result on `window`, poll). A run took 53 s with the pane hidden; pane calls time out at 45 s. **Pass = `manifest_ok === true` AND 136/136.** |
| Live check | 05:56:36.117–05:57:29.072 UTC: manifest gate true, 136/136, bad none. Report `reviews/evidence/2026-12-04-signals-spectral-live-verify-report.json` (28,695 B, `01ef88cc…6981`): **rebuilt, then verified byte-identical** to the pane's own `JSON.stringify(report, null, 2)` by length and SHA256. Not a direct browser export, not an unverified reconstruction. |
| Live functional check | 05:58–05:59 UTC (`reviews/evidence/2026-12-04-signals-spectral-release/live-inspection.json`, screenshot `live-section-band-on-channel239.jpg`): 0 spectral requests before Open; on Open exactly module + data; ready; line runs 3/1/3 and points 470/474/457; default readout 2.2050 µm (136.0 THz), kaolinite 0.288; keyboard channel 1, 239 (kaolinite "deleted by USGS"), 480; band on → 7 shapes; synthetic leave/reopen → band off, unchecked, no shapes, curves redrawn; Sources `#signals-spectral` live. |
| Source recheck | ScienceBase item `586e8c88e4b0f5ce109fccae` read 05:31:38 UTC in Chad's Chrome (metadata only): `ASCIIdata_splib07a.zip` 21,812,828 B, MD5 `bfe74068…0a17`, equal to the retained file (`reviews/evidence/2026-12-04-signals-spectral-rc/sciencebase-recheck-2026-12-04.json`). |
| Hub | **0.6.25, untouched.** Fresh read at this close-out 06:16:09 UTC (`/status` `collector_version`). |
| Rollback | `git revert -m 1 7886f89`, on Chad's authority, reviewed against later main. Then verify against the section 1 manifest (133 paths, `61bffef2…57b7`) and its verifier `…-landsat-rc-live-verify.js` (`da35dd60…74fe`). |
| Records | Release `reviews/2026-12-04-signals-spectral-release-record.md` (§6 close-out). RC packet `…-signals-spectral-release-rc.md` (§8 final head). Preview record `…-signals-spectral-ui-preview.md` (r1 addendum). Assessment `docs/concepts/SIGNALS-SECTION2-ASSESSMENT-AND-PROPOSAL.md` rev 2.1 with evidence `reviews/evidence/2026-12-04-signals-spectral-assessment/`. REGISTER USGS Spectral Library entry (live). Sources `#signals-spectral`. |
| Sections 1, 3–6, 10 (still live) | Section 1: merge `049d1a3` of `272413f`. Section 10: `112731a` of `ece7f0f`. Section 6: `6b6ec58` of `6aa7ce4`. Section 5: `42fe011` of `302a370`. Section 4: `7e2cc53` of `437a362`. Section 3: `2dc0942` of `c7a4016`. All their files are in the 136. |

## 3. Reading order for the next thread

1. **`START-HERE.md`:** the §1 live lines at the top (section 2 first); the "SIGNALS SECTION 2 RELEASED AND CLOSED OUT" pointer; the §2 standing rules, including the testing rule; the lessons, newest first (4 Dec section 2, then 3 Dec section 1 …).
2. **`STATUS.md`**, newest entries (4 Dec).
3. **This file.**
4. **`docs/concepts/SIGNALS-CHECKLIST.md` rev 33.**
5. **`reviews/2026-12-04-signals-spectral-release-record.md`** (§6 for identity, attribution, report method and carried limits).
6. **For section 8, only when Chad says go:**
   - `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`: section 8 ("Schumann resonances"), the access-audit row "Nagycenk/Zenodo", the shared implementation contract and chunk order;
   - `docs/concepts/SIGNALS-SCOPE-AND-SEQUENCE.md`;
   - the section 2 assessment rev 2.1, for the latest pattern (source pins, data/failure contract §8.4, measured costs, decisions list).
7. **Background, only if raised:**
   - **Animals:** Project `claude/HANDOVER-ANIMALS.md` (standby); branch `animals-prep` (`3760549`).
   - **Sun B:** `reviews/2026-12-01-sun-handover-after-additions.md` §4–§5; branch `sun-isois-proto` (`9511538`).
   - **Watkins:** Mac `research/signals-correspondence/2026-12-03-watkins/CORRESPONDENCE-LOG.md`.

## 4. Decisions and permissions in force

- **SIGNALS (Chad, 1 Dec)** is the active programme. Each chunk follows the full path: assess → proposal → GPT → Chad's go → branch preview → GPT → RC → Chad's own Approve line → release → records. Passing one chunk approves no other.
- **Section 2 decisions:** §2. Headroom: data 385 B under 26,500 B; module 4,176 B under the 18,500 B target; first open 4,561 B under 45,000 B.
- **Testing workflow (standing rule, START-HERE §2):**
  - Select tests from the actual changed feature and its shared dependencies.
  - Run Animals checks only when Animals or its dependencies change.
  - **Do not extend the historical Animals preservation pins.**
  - Reuse completed evidence when implementation and inputs are unchanged.
  - Rerun breaks only where code or assumptions changed.
  - Prove new tests bite on the old code.
  - Run broader packs only with a stated reason. Keep tests and disclose carried failures.
  - **Test 19b (Chad and GPT, 4 Dec):** `signals-animals-ui` 19b is a historical whole-page growth gate that does not apply to later sections' budgets. Keep the test and its failure evidence; don't raise its allowance, don't use "passes after merge" as validation, and don't start a cleanup programme.
- **Next SIGNALS work (GPT, 4 Dec close-out), on Chad's go only:** section 8, Schumann resonances.
  - **What:** a bounded docs-only assessment of the **historical Nagycenk measurements** proposed in master spec §8.
  - **Establish:** licence and provenance; measured versus modelled files; units; cadence; aggregation; gaps; delivery costs. **Propose one historical example.**
  - **Amplitude** only with verified definitions; display only what the data supports. **No live-feed promise.**
  - **No section 8 files are selected or verified yet.**
  - **Limits:** tell Chad before source downloads. No build, whole-dataset acquisition, accounts or provider contact.
  - Preserve all twelve catalogue labels; keep 12A and 12B separate. Sections 7, 9, 11, 12A, 12B stay independent proposals.
- **Section 2 follow-ups:** ScienceBase metadata recheck yearly and before any rebuild (REGISTER). No band overlay (D5); any overlay would be a new proposal.
- **Section 1 follow-ups (not started):** Sentinel-2 pairing and radar/microwave (deferred). USGS checksum recheck yearly and at any Collection 2 notice.
- **Section 10 follow-ups:** solar-image pairing (D5), later. NOAA's same-version v2-2-2 re-release on 18 Dec 2026: recheck bytes before any rebuild.
- **Watkins:** Chad's application went out 3 Dec 05:42 SAST; reply pending; no permission assumed; no correspondence without him. **Orcasound:** reply pending.
- **EarthScope:** an account is needed for dataselect from 15 Dec 2026. **No account without Chad.**
- **CDIP** is parked. **Animals** is on standby (its own handover). **Private Sun B** is out of scope; the Sun close-out stays held.
- **Not authorised without Chad's go:** any build, merge, deployment, hub change, data download, broad test run, account, provider enquiry or correspondence, hardware change, assessment start or feature start. Production also needs his own Approve line.

## 5. Unresolved findings, verification gaps and testing limits (carried, not resolved)

- **Section 2 live check (F11):** leave/reopen used **synthetic** `pagehide`/`pageshow`, not a real bfcache restore. Drawing-failure → Try again passed in the suite before release (13b at `2f2bb09`); **not injected live**.
- **Section 2, devices and engines (F10):** real phones, Safari or a second engine, screen readers, slow real networks, hardware and performance.
- **Section 2 checks not done:** no independent GPT live check (F9, optional). GPT's own browser runs were not possible (its Playwright was unavailable); its checks were Node VM harnesses with DOM/SVG doubles.
- **Section 2 science and source (F12):** the 2003 descriptions are superseded in Version 7; the two metadata XMLs match ScienceBase in size but not MD5; the measurement-geometry qualification stays as recorded in the assessment; no identification is implied.
- **Section 2 test record (F13):** `signals-animals-ui` 107/108 at `e766d19` (19b, +8,521 B; now +8,529 B), disclosed historical gate.
- **Project:** two Project copies of section 2 GPT reviews (preview review, r1 recheck) could not be deleted (the session's safety check refused); they remain, identical to git.
- **Section 1 (carried):** L10 devices/engines/bfcache; L11 Animals baseline 349/42; L12 science limits (`stqa-positive` not run); L13 reconstructed live report; L9 no independent GPT live check.
- **Section 10 (carried):** X12–X16; X11 independent live check not done.
- **Section 6 (carried):** E13 (natural-end "Playing …" wording; a fix needs its own review and Approve); E14 (`S.pool` retention).
- **Sections 3–5:** the earlier handovers' §5.
- **Test debt:** `smoke-fixes` (11 FAIL lines, identical on main); the two stale Animals tamper definitions.
- **Sun** (carried): A provider constants; C NRL equivalence; B unresolved.

## 6. Checklist status (`docs/concepts/SIGNALS-CHECKLIST.md` rev 33)

| Status | Items |
|---|---|
| Done | Section 3: G0–G8. Section 4: S0–S9. Section 5: A0–A7, A9. Section 6: E0–E3, E5–E12, E15. Section 10: X0–X10. Section 1: L0, L1, L2, L2a, L2b, L2c, L3, L3d, L5, L6, L7, L8. **Section 2: F0, F1, F2, F2a, F2b, F2c, F3, F4a, F5, F6, F7, F8** |
| Superseded | L3a–L3c; **F4** (first preview, replaced by F4a) |
| Closed | G9; A13; E16 |
| Not done (optional) | A8, E17, X11, L9, **F9**: independent GPT live checks |
| Remaining | Sections **8 (next proposed, on Chad's go)**, 7, 9, 11, 12A, 12B |
| Deferred | G10, G13; S10; A10; E18; X12; X17; L4; L10; **F10** (devices, engines, bfcache, slow networks, hardware) |
| Carried | G11, G12, G14; S11, S12; A11, A12; E4, E13, E14; X13–X16; L11–L13; **F11** (synthetic leave/reopen; retry not injected live), **F12** (science/source qualifications), **F13** (19b), **F14** (ScienceBase recheck cadence) |

## 7. Access, tools and browser surfaces

**Chad's access paragraph, verbatim:**

> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

**Surfaces that worked this thread.** Discover them again; many are deferred and load via ToolSearch.

- **Mac** (`mcp__remote-devices__*`):
  - **Connected folders:**
    - `/Users/chadobie/Documents/Mother Earth` (`~/mnt/Documents--Mother Earth`): the repo mirror, `_source-data` (including `signals-spectral/`), `_preserved`, `_sync-preserved`, `_review`, `_brand`, `research`.
    - `/Users/chadobie/Documents/ChatGPT/Mother Earth` (`~/mnt/ChatGPT--Mother Earth`): GPT's folder; read GPT's files only, and leave its working folders for GPT.
    - `/Users/chadobie/Downloads`.
  - **`device_bash`** runs in a Linux VM with `git`. It reaches GitHub (a full clone at `/tmp/me` was used to mirror files with hash checks), not github.io or ScienceBase.
  - **Moving files:** `device_stage_files` (Mac → container `/mnt/user-data/uploads/<folder>/…`; `~/…` device paths work) and `device_commit_files` (container → Mac). The latter injects C2PA metadata into PNG/SVG; copy binaries with git or tar and hash-check on the Mac.
  - **Delete permission** is per session.
- **Browser pane** (`mcp__remote-devices__Claude_Browser__*`, the preferred browser):
  - GitHub is signed in. **Branch deletes work on the branches page** (`…/branches/all?query=<name>`): in each `tr` whose text starts with the branch name, click the button whose text is "Delete branch" from page script. Confirm with `git ls-remote`.
  - It reaches github.io and the hub. Fetch with `no-store`; hash in the page.
  - Calls time out at 45 s: run long work detached and poll. The pane is often hidden (background timing).
- **Chrome extension** (`mcp__claude-in-chrome__*`): used for ScienceBase (download at assessment, metadata recheck at RC); its bot check passed on its own this thread.
- **Cloudflare:** the hub `/status` is public; no Cloudflare action this thread.
- **Container:**
  - `git push` works through the proxy; `git push --delete` is refused (disconnect).
  - The GitHub API path for Pages builds is refused, but **`gh run list` worked** (deployment status by headSha). github.io and ScienceBase are refused.
- **Compute:** the claude-science compute ran the assessment analysis. The container's `python3` runs `build_spectral.py` (standard library only).
- **Real blockers:** none known.

## 8. Fresh-container test setup and baseline exceptions

Only needed when a change needs testing; select tests by §4. Run suites **serially** from the tree under test, and never amend a commit once a logged run has used it.

- **Setup:**
  - Clone, then `git fetch --depth=1000`.
  - `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`.
  - In `/home/claude/spike`: `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/barlow-condensed @fontsource/ibm-plex-mono @fontsource/ibm-plex-sans @fontsource/inter @fontsource/space-grotesk`.
  - Static server `python3 -m http.server 8899 --bind 127.0.0.1` in the tree under test. **It is stopped at session restarts and after about 30 minutes; restart it before UI suites** (a stopped server caused seismic suite errors this thread).
- **Section 2:**
  - `phase1/signals-spectral-ui.test.cjs`: **87** checks. **22** break definitions (19 module + 3 page/loader); loader breaks edit the **last** occurrence of their pattern (section 2's loader), with a guard.
  - `node phase1/signals/spectral_sri.mjs --check` (key `202612040700`).
  - Builder: stage Mac `_source-data/signals-spectral/` (read-only). Then `SIGNALS_SPECTRAL_SRC=<staged dir> python3 phase1/signals/build_spectral.py assets/signals/spectral --check --module signals-spectral.js` and `SIGNALS_SPECTRAL_SRC=<staged dir> python3 phase1/signals/test_build_spectral.py` (**27**).
- **Section 1:** `signals-landsat-ui` 95; `landsat_sri.mjs --check`; builder as in the section 1 handover.
- **Signals, sections 3–6 and 10:** `signals-ui` 66; `signals-nav` 3,886; `signals-sound-ui` 86; `signals-animals-ui` **107/108** (19b, disclosed); `signals-seismic-ui` 71; `signals-seismic-targeted` 53; `signals-solar-ui` 76. Builders as in the earlier handovers.
- **Manifest:** `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-03-signals-landsat-rc-manifest.json --out reviews/evidence/2026-12-04-signals-spectral-rc-manifest.json --check`, run from a clean export of a commit with the 136 served files (equal, 136 paths). A new release extends **this 136-path manifest** as its base; extend the tool's directory list if a new asset folder is added.
- **Animals:** `animals-tab-ui` **349/42** (baseline, identical on main); `animals-assessment-ui` 51; `animals-census-ui` 71.
- **Baseline exceptions** (earlier handovers): kept-ui 18/3; osmc-reliability-ui 40/1; quakes-ships-status-ui 123/1; ux-round1 33/1; timeline-mixed-assets 15/3; smoke-fixes (11 FAIL lines). `tides-ui` T1a fails by design on generator edits.

## 9. Cleanup done at this close-out

- **Branches:** tips confirmed in main on full history (`--depth=1000`), 0 commits ahead.
  - **Deleted on GitHub** (branches page) **and locally:** `signals-spectral-ui` (`2f2bb09`), `signals-spectral-rc` (`ab5bb21`). `git ls-remote` shows none.
  - **Kept** (other workstreams with unique commits; ahead of main): `animals-prep` `3760549` (3), `cape-town-public-proposal` `3608a5c` (1), `cape-town-station-rc` `8012a0f` (10), `earth-from-space-fixtures-rc` `9457622` (7), `earth-from-space-rc` `e9242a4` (73), `earth-from-space-stage-d-docs-r2` `496ec79` (1), `sun-isois-proto` `9511538` (5, private B), `widths-preview-rc` `2b20b0a` (3).
- **Mac Downloads:** **6 files, 29,428,556 B** removed (`ASCIIdata.xml`, `ASCIIdata_splib07a.zip`, the two `splib07b` zips, `USGS_Spectral_Library_Version_7_Data.xml`, `ds1035.pdf`), each byte-compared to the retained copy in `_source-data/signals-spectral/` just before removal. Other files left alone (not this workstream's, or not identical to anything retained: `REGISTER.md` of 3 Dec and `MotherEarth-signature-A@2x.png` differ from git and `_brand/`).
- **`_source-data/signals-spectral/_stage-extract.tgz`** (80,099 B), a transfer archive, removed: its 53 members were byte-identical to the retained `extract-candidates/` (48) and root files (5).
- **Mirror `*.pre-*` copies:** **12 files, 5,038,382 B** removed, each byte-identical to a git blob (`git hash-object` on the Mac); 0 unique.
- **`_sync-preserved/`:** **8 files, 4,467,153 B** pruned, each byte-identical to a git blob. **103 unique files kept** (6,428,675 B).
- **Project:** before **1,724,816 / 2,000,000 B**. Removed 2 section 2 docs safe in git (preview record, RC packet), each read first and its Project version equal to the git file's sha. Two GPT review copies could not be deleted (refused). The size after this close-out's writes is in STATUS.
- **Container:** scratch and stale remote-tracking refs cleared at close-out (STATUS).
- **Kept on purpose:**
  - all of `_source-data`, including `signals-spectral/` (6/6 `SHA256SUMS` OK; `extract-candidates/` 48/48 OK);
  - `_preserved`; `_review` (the Sun packets: the Sun close-out is held);
  - GPT's folder, its working folders and all GPT reviews and zips;
  - `_brand/`; the Watkins correspondence folder;
  - every release record and live report.

## 10. Next agreed action and its boundaries

1. **Read in:** START-HERE (§2 rules, the live lines, the section 2 pointer, lessons), STATUS (newest), this file, the checklist rev 33. Also Chad's memory and past chats. Establish main with `git ls-remote origin main` and a clean tree.
2. **Served-manifest check:** fetch the live `reviews/evidence/2026-12-04-signals-spectral-rc-manifest.json` and confirm sha `3825ca5f…7bc2`. Then check its 136 files, or run the reviewed verifier unchanged (detached) from a no-CSP tab on the live site. Pass = `manifest_ok` true and 136/136. Read the hub `/status` (expect 0.6.25).
3. **Access:** discover and check tools, deferred tools and browser surfaces; say which work, and name any session permission that genuinely needs renewing (Mac delete permission is per session).
4. **Report to Chad when oriented,** in a few lines, then **hold**.
5. **Then, on his go only:** section 8 (Schumann resonances), the docs-only assessment of historical Nagycenk measurements described in §4. Tell him before any download. No build.
6. **Boundaries:**
   - No deploy, data download, broad test run, account, correspondence, provider contact, hardware change, build, assessment or feature start just because a handover exists.
   - One item at a time, the next only on his go.
   - Keep solar-image pairing, Sentinel-2/radar and any spectral band overlay separate; Watkins pending permission; the focused-testing rule intact.
   - Animals on standby; private Sun B out of scope; other parked work stays separate.

## 11. Opening message for the next thread (copy and paste as one block)

```
Mother Earth, new thread. Programme: SIGNALS. Sections 1, 2, 3, 4, 5, 6 and 10 are live and closed out. Next proposed: section 8 (Schumann resonances) — on my go only, a bounded docs-only assessment of the historical Nagycenk measurements proposed in master-spec section 8: verify licence/provenance, measured versus modelled files, units, cadence, aggregation, gaps and delivery costs, and propose one historical example. Amplitude only with verified definitions; display only what the data supports; no live-feed promise. No section 8 files are selected or verified yet. Tell me before any source download. No build, whole-dataset acquisition, accounts or provider contact. Nothing starts until I say go.

Read START-HERE.md first (§2 standing rules, including the testing rule; the top live lines; the "SIGNALS SECTION 2 RELEASED AND CLOSED OUT" pointer; lessons, newest first), then STATUS.md (newest first), then reviews/2026-12-04-signals-handover-after-section2.md (Project copy claude/HANDOVER-SIGNALS.md), then docs/concepts/SIGNALS-CHECKLIST.md rev 33, then reviews/2026-12-04-signals-spectral-release-record.md §6. Also read my memory and search past chats so you know who I am and what we've built.

State: section 2 (Spectral fingerprints: three USGS Spectral Library 7 laboratory reference spectra — Kaolinite CM9, Hematite GDS27, Lawn grass GDS91 green — on one graph with USGS's deleted channels as gaps, a per-channel readout and an optional error band) is live. GPT-passed payload 2f2bb09; GPT-passed RC 5176ccf; my Approve line on ab5bb21; release merge 7886f89 (tree 6d495188 = ab5bb21's; all 136 served paths identical across 2f2bb09, 5176ccf, ab5bb21, 7886f89 and main 333a611); page only; hub 0.6.25 untouched (read 06:16:09 UTC at close-out). Served comparison in force: reviews/evidence/2026-12-04-signals-spectral-rc-manifest.json (136 paths, sha 3825ca5f…7bc2, extending the section 1 133-path manifest); verifier reviews/evidence/2026-12-04-signals-spectral-rc-live-verify.js (sha 3b1b2932…504d); saved live report …-signals-spectral-live-verify-report.json (sha 01ef88cc…6981, rebuilt and verified byte-identical to the pane's own JSON.stringify output). Claude verified manifest_ok true and 136/136 live and inspected the section; GPT reviewed implementation and RC and checked git identity, the saved report and screenshot, but has not inspected section 2 live. Carried: leave/reopen checked with synthetic events, not real bfcache; drawing-failure retry passed before release but was not injected live; no real phones/Safari/screen readers/slow networks/hardware runs; section 5 test 19b stays a disclosed historical gate (no Animals cleanup or pin extension). Rollback: git revert -m 1 7886f89.

Kept separate: solar-image pairing (section 10 D5); Sentinel-2/radar (section 1); any spectral band overlay (section 2 D5); Watkins (section 5 cuts) — my application went out 3 Dec, permission pending, no correspondence without me. Parked/standby: Animals, private Sun B, CDIP. No EarthScope account without me. Keep all twelve catalogue labels and 12A/12B separate.

Testing workflow (standing rule, START-HERE §2): select tests from the actual changed feature and its shared dependencies; Animals checks only when Animals or its dependencies change; don't extend the historical Animals preservation pins; reuse completed evidence when implementation and inputs are unchanged; rerun breaks only where code or assumptions changed; prove new tests bite on the old code; broader packs only with a stated reason; keep tests and disclose carried failures.

First, and only this: establish current main (git ls-remote) and a clean tree; run the served-manifest check against the live site (manifest sha first, then the 136 files, or the reviewed verifier unchanged, detached; pass = manifest_ok true and 136/136); read the hub /status; discover and check your tools, deferred tools and browser surfaces; then report to me in a few lines when oriented and hold. Do not deploy, download data, run broad tests, or start an assessment or build just because you got a handover. One item at a time, the next only on my go. Tell me before any download.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.
```
