# Mother Earth: next-thread handover after SIGNALS section 1 (next proposed: section 2, Spectral fingerprints — on Chad's go only)

3 Dec 2026 · Claude · records only. Times are UTC clock readings or labelled commit times (SAST = UTC + 2).

- **Location.** The main commit that carries this file is "this commit"; see `git log -1 -- reviews/2026-12-03-signals-handover-after-section1.md`.
- **Supersedes** `reviews/2026-12-03-signals-handover-after-section10.md`. That file stays in the repo as history, and its section 3–6 and 10 facts still hold.
- **Project copy:** `claude/HANDOVER-SIGNALS.md`, replaced in place.

**Bottom line:**
- **SIGNALS section 1 (Electromagnetic frequencies) is live, verified and closed out:** one Landsat 9 overpass of Cape Town (25 Nov 2025, 08:35:58 UTC) in four 60 m views (natural colour, near infrared, shortwave infrared, surface temperature), with quality exclusions, high-aerosol marking on the three reflected-light views, and an eight-place table.
- **Release identity** (checked in git, release record §7):

  | Role | Commit |
  |---|---|
  | GPT-passed payload | `25e67bb5b3f4f3a522926fee936a8eabd9ceb612` |
  | GPT-passed RC | `85da331639c211c696dd3af578959f58fb8a8835` |
  | Chad-approved head | `272413fbb983ee90b6567ef99a8e761f759ff5cb` |
  | Release merge (deployed) | `049d1a3d2ce2dccb34e410cd8e47be4e397383b5`, tree `b0f8df95…` = the approved head's tree |
  | Main when GPT checked | `1c4bf526241463a196788ce4fa229b8713ebda70` |

  - All 133 served paths are the same git blob at all four commits.
  - Page only. Hub untouched: 0.6.25, read fresh at 18:33:48 UTC.
- **Live check (Claude):** the pinned verifier was sha-checked on the live site and run unchanged: `manifest_ok` true, **133/133** (18:24:14–18:25:12 UTC). The section was then inspected live. **GPT has not inspected section 1 live**; it reviewed the preview, the RC, the merge identity and the saved report.
- **Sections 3, 4, 5, 6 and 10 stay live,** as do the logo and the Animals assessment card.
- **Next (GPT's proposal, agreed for the handover):**
  - section 2, Spectral fingerprints;
  - on Chad's go only: a docs-only assessment of two or three documented USGS spectral-library samples for a bounded reference-spectra comparison;
  - then section 8 (historical Schumann measurements), on his go.
  - This handover is not permission to start either.

## 1. Roles and talk style

- **Roles:**
  - **Chad** owns the project, chooses scope, and approves production with his own "Approve: …" line naming the exact candidate commit.
  - **Claude** implements, tests and prepares candidates. It deploys only after that approval, verifies live and keeps the records.
  - **GPT** reviews independently and is the spec partner. **GPT's suggested approval lines are never Chad's approval.**
- **Talk style:**
  - Call him "bro". Bottom line first, then short sections. No apologies or padding.
  - Times he reads are in SAST. Science times are in UTC, labelled.
  - Say up front what needs him at the Mac, and warn before anything long.
  - Tell him before any download (source, purpose, size); he is often on his phone. Send blocked links so he can try them in his own Chrome, or with his VPN on.
  - He relays GPT's reviews. **Read GPT's files directly from `~/Documents/ChatGPT/Mother Earth/` (connected as `ChatGPT--Mother Earth`), and look there for new GPT files before writing "none filed".**
- **Records:**
  - **Every time is a pasted clock reading or a labelled commit time. Never type one** (section 1 lesson 5).
  - File GPT reviews and their evidence zips unchanged in `reviews/` at each review, with a sha256 check against the Mac copy.
  - Preserve before overwriting Mac copies (`_sync-preserved/<UTC>-<tag>/<path>`).
  - Never rewrite history in a record; append corrections.
  - No personal contact data in the repo.
- **Housekeeping Chad wants done without asking:**
  - Delete merged branches once their tips are confirmed in main on full history.
  - Clean up Mac and Project files that are safely retained elsewhere.
  - Mac delete permission is per session (`device_request_delete_permission`). It was granted this session for the Mother Earth folder and Downloads.

## 2. Main, releases, live state and evidence

| | |
|---|---|
| Main at hand-over | **this commit**, records only. It follows `1c4bf52` (records), `d47ad5c` (release records) and `049d1a3` (release). **Recheck with `git ls-remote origin main`.** |
| Section 1 release merge | `049d1a3d2ce2dccb34e410cd8e47be4e397383b5`, `--no-ff`, parents `b447251` (main, confirmed by `ls-remote`) and `272413f`. Commit time 18:15:47 UTC; pushed 18:15:58 UTC (clock), no force. Tree `b0f8df9508b1906d32ac433b6002ce01ea75caf3` = `272413f`'s tree (0 paths differ, checked before the push). |
| Approval | Chad, verbatim: "Approve: merge signals-landsat-rc 272413fbb983ee90b6567ef99a8e761f759ff5cb into main". **Used up by this release.** |
| Candidate history | Preview `7084b18` (on `dc30bed`) → paused for Animals → integrated onto `b447251` (merge `b98ea3a`, frozen `4e56b25`) → GPT REVISE R1–R3 + C1 → `62242cd` → GPT REVISE (R1 drawing boundary) → `25e67bb` (PASS) → RC `85da331` (PASS) → records-only head `272413f` (two records commits: GPT files filed, identity note; clock-time correction). |
| Chad's decisions, section 1 | Assessment rev 2.3 §10: D1 Landsat 9 C2 L2 175/084, 25 Nov 2025, historical; D2 peninsula-wide crop extended to Robben Island, pinned on the native grid; D3 all four views, natural colour default; D4 60 m WebP q90 with transparency (thermal's 100 m stated); D5 eight places with markers; D6 native UTM 34 S, no reprojection; D7 Sentinel-2 and radar deferred; D8 caps module 30,000 B, first open 300,000 B; D9 quality exclusion on, with a reasons underlay; D10 aerosol QA acquired; D11 **Mark** high-aerosol areas (optical views only). |
| Measured | Module `signals-landsat.js` 24,231 B (gzip 9,748); first open 278,392 B (module + natural 220,860 + reasons 8,234 + aerosol 20,578 + places 4,489); other views on demand (NIR 204,140, SWIR 231,258, thermal 80,406). |
| GPT reviews, section 1 (all filed unchanged, sha equal to the Mac copies) | Assessment review `reviews/2026-12-03-signals-section1-assessment-review-gpt.md` (`507cfb8e…5bf5`); rev 2.2 recheck `…-section1-assessment-rev22-recheck-gpt.md` (`7eda7062…b3f5`); rev 2.3 R5 recheck PASS `…-section1-assessment-rev23-r5-recheck-gpt.md` (`a10691cd…4e41`); integrated preview REVISE `…-signals-landsat-integrated-preview-review-gpt.md` (`60352c18…778f`); R1-fixes recheck `…-signals-landsat-r1-fixes-recheck-gpt.md` (`590ade82…567b`); R1B recheck PASS `…-signals-landsat-r1b-recheck-gpt.md` (`0883a409…0c4f`); RC review PASS `…-signals-landsat-release-rc-review-gpt.md` (`caae4df2…09f8`). Evidence zips: `reviews/evidence/2026-12-03-signals-section1-assessment-gpt-zips/` (3), `…-landsat-integrated-preview-review-gpt/`, `…-landsat-r1-fixes-recheck-gpt/`, `…-landsat-r1b-recheck-gpt/`, `…-landsat-release-rc-review-gpt/`. |
| Served comparison in force | `reviews/evidence/2026-12-03-signals-landsat-rc-manifest.json`: **133 paths**, 22,390 B, sha256 `61bffef2bfb6a3d6e19eaa38f0bd2dd71888439bd2e2ef102dfffb2b46e857b7`. It extends the Animals manifest `reviews/evidence/2026-12-03-animals-assessment-refresh-manifest.json` (124, `277b086d…2361`): added 9, changed 2 (`signals.html`, `sources.html`). Written by `phase1/signals/release_manifest.mjs` (base-extending; refuses overwrites). |
| Reviewed verifier | `reviews/evidence/2026-12-03-signals-landsat-rc-live-verify.js`, 17,367 B, sha256 `da35dd605930d29646a2440b6be8e02718b318b3cafd382dac1ccd14d63274fe`. To run unchanged: from a no-CSP page on the site (e.g. the manifest URL), fetch its bytes, check the sha in the page, then eval those bytes **detached** (store on `window`, poll). A run takes about 60 s; pane calls time out at 45 s. **Pass = `manifest_ok === true` AND 133/133.** |
| Live check | 18:24:14.383–18:25:12.716 UTC: manifest gate true, 133/133, bad none. Report `reviews/evidence/2026-12-03-signals-landsat-live-verify-report.json` (26,352 B, `11e1b2a0…df9e`). **It is a reconstruction** (the pane cannot write files; see its note), not an untouched browser export. |
| Live functional check | 18:25:53–18:26:06 UTC: 0 Landsat requests before Open; all four views ready; hatching key on the three optical views, none on thermal (0 hatch pixels); natural colour 18,543 full-opacity hatch pixels; toggle off → 0, unchecked, legend says hidden; eight rows with Mitchells Plain's caution; marker placed. |
| L5 (USGS) | LandsatLook STAC SR/ST items read 18:02:48 UTC (metadata only): 12/12 checksums equal to the pins (`reviews/evidence/2026-12-03-signals-landsat-rc/`). |
| Hub | **0.6.25, untouched.** Last observed before release at section 10 close-out (10:52:42 UTC); **fresh read at this close-out 18:33:48 UTC: 0.6.25.** |
| Rollback | `git revert -m 1 049d1a3`, on Chad's authority, reviewed against later main. Then verify against the Animals manifest (124 paths, `277b086d…2361`) and its verifier. |
| Records | Release `reviews/2026-12-03-signals-landsat-release-record.md` (§7 close-out). RC packet `…-signals-landsat-release-rc.md`. Preview record `…-signals-landsat-ui-preview.md` (addenda 1–3). Assessment `docs/concepts/SIGNALS-SECTION1-ASSESSMENT-AND-PROPOSAL.md` rev 2.3. REGISTER Landsat entry (live). Sources `#signals-em`. |
| Sections 3–6, 10 (still live) | Section 10: merge `112731a` of `ece7f0f`. Section 6: `6b6ec58` of `6aa7ce4`. Section 5: `42fe011` of `302a370`. Section 4: `7e2cc53` of `437a362`. Section 3: `2dc0942` of `c7a4016`. All their files are in the 133. |

## 3. Reading order for the next thread

1. **`START-HERE.md`:** the §1 live lines at the top (section 1 first); the "SIGNALS SECTION 1 RELEASED AND CLOSED OUT" pointer; the §2 standing rules, including the testing rule; the lessons, newest first (3 Dec section 1, then section 10 …).
2. **`STATUS.md`**, newest entries (3 Dec).
3. **This file.**
4. **`docs/concepts/SIGNALS-CHECKLIST.md` rev 24.**
5. **`reviews/2026-12-03-signals-landsat-release-record.md`** (§7 for identity, pins, attribution and carried limits).
6. **For section 2, only when Chad says go:**
   - `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md` (section 2, "Access audit", "Shared implementation contract", "Chunk order");
   - `docs/concepts/SIGNALS-SCOPE-AND-SEQUENCE.md`;
   - the section 1 assessment rev 2.3, for the latest pattern (source pins, quality contract, measured costs, decisions list).
7. **Background, only if raised:**
   - **Animals:** Project `claude/HANDOVER-ANIMALS.md` (standby); branch `animals-prep` (`3760549`).
   - **Sun B:** `reviews/2026-12-01-sun-handover-after-additions.md` §4–§5; branch `sun-isois-proto` (`9511538`).
   - **Watkins:** Mac `research/signals-correspondence/2026-12-03-watkins/CORRESPONDENCE-LOG.md`.

## 4. Decisions and permissions in force

- **SIGNALS (Chad, 1 Dec)** is the active programme. Each chunk follows the full path: assess → proposal → GPT → Chad's go → branch preview → GPT → RC → Chad's own Approve line → release → records. Passing one chunk approves no other.
- **Section 1 decisions:** §2. Headroom: module 5,769 B under 30,000 B; first open 21,608 B under 300,000 B.
- **Testing workflow (standing rule, START-HERE §2):**
  - Select tests from the actual changed feature and its shared dependencies.
  - Run Animals checks only when Animals or its dependencies change.
  - **Do not extend the historical Animals preservation pins.**
  - Reuse completed evidence when implementation and inputs are unchanged.
  - Rerun breaks only where code or assumptions changed.
  - Prove new tests bite on the old code.
  - Run broader packs only with a stated reason. Keep tests and disclose carried failures.
- **Next SIGNALS work (GPT, 3 Dec close-out), on Chad's go only:** section 2, Spectral fingerprints.
  - **What:** a docs-only assessment of **two or three documented USGS library samples** for a bounded reference-spectra comparison.
  - **Establish:** sample identities; rights; small-file access; measured versus convolved spectra; wavelength and reflectance definitions; measurement context; gaps and bad-value markers; measured delivery costs. Instrument-band overlays are optional and need verified band information.
  - **No samples are selected or verified yet.**
  - **Limits:** tell Chad before source-file downloads. Do not download the whole library, build a feature, or imply that a reference sample identifies material in the Cape Town scene.
  - **Then:** section 8 (historical Schumann measurements), on his go. Preserve all twelve catalogue labels and keep 12A and 12B separate. The others stay independent proposals.
- **Section 1 follow-ups (not started):** Sentinel-2 pairing and radar/microwave (D7, deferred). USGS checksum recheck yearly and at any Collection 2 notice (REGISTER).
- **Section 10 follow-ups:** solar-image pairing (D5), later. NOAA's same-version v2-2-2 re-release on 18 Dec 2026: recheck bytes before any rebuild.
- **Watkins:** Chad's application went out 3 Dec 05:42 SAST; reply pending; no permission assumed; no correspondence without him. **Orcasound:** reply pending.
- **EarthScope:** an account is needed for dataselect from 15 Dec 2026. **No account without Chad.**
- **CDIP** is parked. **Animals** is on standby (its own handover). **Private Sun B** is out of scope; the Sun close-out stays held.
- **Not authorised without Chad's go:** any build, merge, deployment, hub change, data download, broad test run, account, provider enquiry or correspondence, hardware change, assessment start or feature start. Production also needs his own Approve line.

## 5. Unresolved findings, verification gaps and testing limits (carried, not resolved)

- **Section 1, devices and engines (L10):**
  - real phones, Safari or a second engine, screen readers;
  - **no real bfcache restore:** R1–R3 and C1 were tested with synthetic `pagehide`, controlled clocks and timers, a held decoder and injected draw faults;
  - slow real networks; hardware and performance.
- **Section 1 checks not done:** no independent GPT live check (L9, optional).
- **Section 1 records and tests:**
  - **L13:** the live report is a reconstruction (disclosed).
  - **L11:** Animals tab suite baseline 349/42 (historical failures, identical on main), pins not extended.
  - Sizes are local (static server, no compression).
  - Builder control `stqa-positive` not run (no ST_QA = 0 inside the crop).
- **Section 1 science (L12; shown on the page and in Sources):**
  - USGS caveats: band 2 not for analysis; negative reflectance over water is an artefact; overcorrection near large water bodies and under high aerosol; cloud and shadow flags can be wrong; surface temperature is blocky, can be wrong where vegetation has changed since 2000–2008, and is less reliable near clouds.
  - ST_QA is estimated uncertainty, not a proven bound.
  - The aerosol rating is qualitative; the bright-surface explanation for the Cape Flats ratings is a possibility, not a finding.
  - No independent field validation.
- **Section 10 (carried):** X12 (device and engine gaps), X13 (Animals pins), X14 (`nine-markers` harness error), X15 (NOAA 18 Dec re-release), X16 (science limits); X11 independent live check not done.
- **Section 6 (carried):** E13 (natural-end "Playing …" wording; a fix needs its own review and Approve); E14 (`S.pool` retention).
- **Sections 3–5:** the earlier handovers' §5.
- **Test debt:** `smoke-fixes` (11 FAIL lines, identical on main); the two stale Animals tamper definitions.
- **Sun** (carried): A provider constants; C NRL equivalence; B unresolved.

## 6. Checklist status (`docs/concepts/SIGNALS-CHECKLIST.md` rev 24)

| Status | Items |
|---|---|
| Done | Section 3: G0–G8. Section 4: S0–S9. Section 5: A0–A7, A9. Section 6: E0–E3, E5–E12, E15. Section 10: X0–X10. **Section 1: L0, L1, L2, L2a, L2b, L2c, L3, L3d, L5, L6, L7, L8** |
| Superseded | **L3a–L3c** (the earlier preview rounds, each replaced by its successor) |
| Closed | G9; A13; E16 |
| Not done (optional) | A8, E17, X11, **L9**: independent GPT live checks |
| Remaining | Sections **2 (next, on Chad's go)**, 8, 7, 9, 11, 12A, 12B |
| Deferred | G10, G13; S10; A10; E18; X12; X17; **L4** (Sentinel-2, radar/microwave); **L10** (devices, engines, bfcache, slow networks, hardware) |
| Carried | G11, G12, G14; S11, S12; A11, A12; E4, E13, E14; X13–X16; **L11** (Animals baseline 349/42), **L12** (science limits; `stqa-positive` not run), **L13** (reconstructed live report) |

## 7. Access, tools and browser surfaces

**Chad's access paragraph, verbatim:**

> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

**Surfaces that worked this thread.** Discover them again; many are deferred and load via ToolSearch.

- **Mac** (`mcp__remote-devices__*`):
  - **Connected folders:**
    - `/Users/chadobie/Documents/Mother Earth` (`~/mnt/Documents--Mother Earth`): the repo mirror, `_source-data` (including `signals-landsat/`), `_preserved`, `_sync-preserved`, `_review`, `_brand`, `research`.
    - `/Users/chadobie/Documents/ChatGPT/Mother Earth` (`~/mnt/ChatGPT--Mother Earth`): GPT's folder; read GPT's files only, and leave its working folders for GPT.
    - `/Users/chadobie/Downloads`.
  - **`device_bash`** runs in a Linux VM with `git`. It reaches GitHub, not github.io.
  - **Moving files:** `device_stage_files` (Mac → container `/mnt/user-data/uploads/<folder>/…`) and `device_commit_files` (container → Mac). The latter injects C2PA metadata into PNG/SVG; copy binaries with git or tar and hash-check on the Mac.
  - **Delete permission** is per session.
- **Browser pane** (`mcp__remote-devices__Claude_Browser__*`, the preferred browser):
  - GitHub is signed in. **Branch deletes work on the branches page** (`…/branches/all?query=<name>`): click the row's button labelled "Delete branch" from page script, after checking the row text. Confirm with `git ls-remote`.
  - It reaches github.io, the hub, and USGS LandsatLook STAC (metadata). Fetch with `no-store`; hash in the page.
  - Calls time out at 45 s: run long work detached and poll.
- **Chrome extension:** used for the Landsat sample downloads (Planetary Computer mirror with an anonymous SAS token, never stored).
- **Cloudflare:** the hub `/status` is public; no Cloudflare action this thread.
- **Container:**
  - `git push` works through the proxy.
  - The proxy refuses `git push --delete`, the GitHub API (including the Pages build API) and github.io. Use the browser pane for those.
- **Compute:** the claude-science compute ran the assessment analysis earlier. The container's own `python3` has numpy, rasterio, Pillow and matplotlib for `build_landsat.py`.
- **Real blockers:** none known.

## 8. Fresh-container test setup and baseline exceptions

Only needed when a change needs testing; select tests by §4. Run suites **serially** from the tree under test, and never amend a commit once a logged run has used it.

- **Setup:**
  - Clone, then `git fetch --depth=1000`.
  - `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`.
  - In `/home/claude/spike`: `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/barlow-condensed @fontsource/ibm-plex-mono @fontsource/ibm-plex-sans @fontsource/inter @fontsource/space-grotesk`.
  - Static server `python3 -m http.server 8899 --bind 127.0.0.1` in the tree under test.
- **Section 1:**
  - `phase1/signals-landsat-ui.test.cjs`: **95** checks. **26** breaks defined (25 module, 1 HTML loader); list names from both `BREAKS` and `HTML_BREAKS`, and check ran = defined.
  - `node phase1/signals/landsat_sri.mjs --check` (key `202612032000`).
  - Builder: stage Mac `_source-data/signals-landsat/` (read-only). Then run `SIGNALS_LANDSAT_SRC=<staged dir> python3 phase1/signals/build_landsat.py assets/signals/landsat --check --module signals-landsat.js` (8 files + module block byte-identical) and `SIGNALS_LANDSAT_SRC=<staged dir> python3 phase1/signals/test_build_landsat.py` (**21**).
- **Signals, sections 3–6 and 10:**
  - `signals-ui` 66; `signals-nav` 3,886;
  - `signals-sound-ui` 86; `signals-animals-ui` 108;
  - `signals-seismic-ui` 71; `signals-seismic-targeted` 53; `signals-solar-ui` 76.
  - Builders as in the earlier handovers.
- **Manifest:** `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-03-animals-assessment-refresh-manifest.json --out reviews/evidence/2026-12-03-signals-landsat-rc-manifest.json --check` (equal, 133 paths). A new release extends **this 133-path manifest** as its base. (`phase1/moonsci/served_manifest.mjs` still holds the section 10 list.)
- **Animals:** `animals-tab-ui` **349/42** (baseline, identical on main); `animals-assessment-ui` 51; `animals-census-ui` 71.
- **Baseline exceptions** (earlier handovers): kept-ui 18/3; osmc-reliability-ui 40/1; quakes-ships-status-ui 123/1; ux-round1 33/1; timeline-mixed-assets 15/3; smoke-fixes (11 FAIL lines). `tides-ui` T1a fails by design on generator edits.

## 9. Cleanup done at this close-out

- **Branches:** tips confirmed in main on full history (`--depth=1000`), 0 commits ahead.
  - **Deleted on GitHub** (branches page) **and locally:** `signals-landsat-ui` (`7084b18`), `signals-landsat-ui-r2` (`25e67bb`), `signals-landsat-rc` (`272413f`). `git ls-remote` shows none.
  - **Kept** (other workstreams with unique commits; ahead of main): `animals-prep` `3760549` (3), `cape-town-public-proposal` `3608a5c` (1), `cape-town-station-rc` `8012a0f` (10), `earth-from-space-fixtures-rc` `9457622` (7), `earth-from-space-rc` `e9242a4` (73), `earth-from-space-stage-d-docs-r2` `496ec79` (1), `sun-isois-proto` `9511538` (5, private B), `widths-preview-rc` `2b20b0a` (3).
- **Mac Downloads:** **7 files, 82,666,619 B** removed, each hash-rechecked just before removal:
  - six GPT review copies, byte-identical to git blobs at `62242cd`;
  - GPT's repo ZIP of `4e56b25` (sha equal to GPT's stated value; rebuildable from the commit, which is in main's history).
  - Other workstreams' files left alone.
- **`_sync-preserved/`:** **24 files, 8,272,028 B** pruned, each byte-identical to a git blob (verified by `git hash-object` on the Mac before removal). **103 unique files kept** (6,436,355 B).
- **Project:** before **1,699,401 / 2,000,000 B**. 5 section 1 docs removed (integrated-preview review, R1-fixes recheck, R1B recheck, preview record, RC packet), each confirmed identical to its git copy by the Project content sha. The size after this close-out's writes is in STATUS.
- **Mac mirror and Project copies:** results in STATUS (the close-out entry after this file).
- **Kept on purpose:**
  - all of `_source-data`, including `signals-landsat/` (15/15 `SHA256SUMS` OK, 574,550,282 B, plus `check-rev1/`, `check-rev2/`);
  - `_preserved`; `_review` (the Sun packets: the Sun close-out is held);
  - GPT's folder and all GPT reviews and zips;
  - `_brand/`; the Watkins correspondence folder;
  - every release record and live report.
- **Container:** scratch cleared at close-out (STATUS).

## 10. Next agreed action and its boundaries

1. **Read in:** START-HERE (§2 rules, the live lines, the section 1 pointer, lessons), STATUS (newest), this file, the checklist rev 24. Establish main with `git ls-remote origin main` and a clean tree.
2. **Served-manifest check:** fetch the live `reviews/evidence/2026-12-03-signals-landsat-rc-manifest.json` and confirm sha `61bffef2…57b7`. Then check its 133 files, or run the reviewed verifier unchanged (detached) from a no-CSP tab on the live site. Pass = `manifest_ok` true and 133/133. Read the hub `/status` (expect 0.6.25).
3. **Access:** discover and check tools, deferred tools and browser surfaces; say which work, and name any session permission that genuinely needs renewing (Mac delete permission is per session).
4. **Report to Chad when oriented,** in a few lines, then wait.
5. **Then, on his go only:** section 2 (Spectral fingerprints), the docs-only assessment of two or three USGS spectral-library samples described in §4. Tell him before any download. No build.
6. **Boundaries:**
   - No deploy, data download, broad test run, account, correspondence, hardware change, build, assessment or feature start just because a handover exists.
   - One item at a time, the next only on his go.
   - Keep solar-image pairing and Sentinel-2/radar separate; Watkins pending permission; the focused-testing rule intact.
   - Animals on standby; private Sun B out of scope.

## 11. Opening message for the next thread (copy and paste as one block)

```
Mother Earth, new thread. Programme: SIGNALS. Sections 1, 3, 4, 5, 6 and 10 are live and closed out. Next proposed: section 2 (Spectral fingerprints) — on my go only, a docs-only assessment of two or three documented USGS spectral-library samples for a bounded reference-spectra comparison (sample identities, rights, small-file access, measured vs convolved spectra, wavelength and reflectance definitions, measurement context, gaps/bad-value markers, measured delivery costs; band overlays optional and only with verified band information). No samples are selected yet. No whole-library download, no build, and never imply a reference sample identifies material in the Cape Town scene. Nothing starts until I say go.

Read START-HERE.md first (§2 standing rules, including the testing rule; the top live lines; the "SIGNALS SECTION 1 RELEASED AND CLOSED OUT" pointer; lessons, newest first), then STATUS.md (newest first), then reviews/2026-12-03-signals-handover-after-section1.md (Project copy claude/HANDOVER-SIGNALS.md), then docs/concepts/SIGNALS-CHECKLIST.md rev 24, then reviews/2026-12-03-signals-landsat-release-record.md §7. Also read my memory and search past chats so you know who I am and what we've built.

State: section 1 (Electromagnetic frequencies: one Landsat 9 overpass of Cape Town, 25 Nov 2025, four views with high-aerosol marking and an eight-place table) is live. GPT-passed payload 25e67bb; GPT-passed RC 85da331; my Approve line on 272413f; release merge 049d1a3 (tree equal to 272413f; all 133 served paths identical across 25e67bb, 272413f, 049d1a3 and main 1c4bf52); page only; hub 0.6.25 untouched (read 18:33:48 UTC at close-out). Served comparison in force: reviews/evidence/2026-12-03-signals-landsat-rc-manifest.json (133 paths, sha 61bffef2…57b7, extending the Animals 124-path manifest); verifier reviews/evidence/2026-12-03-signals-landsat-rc-live-verify.js (sha da35dd60…74fe); saved live report …-signals-landsat-live-verify-report.json (sha 11e1b2a0…df9e, a reconstruction, see its note). Claude verified manifest_ok true and 133/133 live and inspected the section; GPT reviewed preview, RC, merge identity and the saved report but has not inspected section 1 live. Carried: no real phones/Safari/screen readers/real bfcache/slow networks/hardware runs; Animals tab suite 349/42 historical baseline (pins not extended); USGS science caveats; Sentinel-2/radar deferred. Rollback: git revert -m 1 049d1a3.

Kept separate: solar-image pairing (section 10 D5); Watkins (section 5 cuts) — my application went out 3 Dec, permission pending, no correspondence without me. Parked/standby: Animals, private Sun B, CDIP. No EarthScope account without me. After section 2 comes section 8 (historical Schumann measurements), on my go; keep all twelve catalogue labels and 12A/12B separate.

Testing workflow (standing rule, START-HERE §2): select tests from the actual changed feature and its shared dependencies; Animals checks only when Animals or its dependencies change; don't extend the historical Animals preservation pins; reuse completed evidence when implementation and inputs are unchanged; rerun breaks only where code or assumptions changed; prove new tests bite on the old code; broader packs only with a stated reason; keep tests and disclose carried failures.

First, and only this: establish current main (git ls-remote) and a clean tree; run the served-manifest check against the live site (manifest sha first, then the 133 files, or the reviewed verifier unchanged, detached; pass = manifest_ok true and 133/133); read the hub /status; discover and check your tools, deferred tools and browser surfaces; then report to me in a few lines when oriented and wait. Do not deploy, download data, run broad tests, or start an assessment or build just because you got a handover. One item at a time, the next only on my go. Tell me before any download.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.
```
