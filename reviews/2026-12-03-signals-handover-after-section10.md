# Mother Earth: next-thread handover after SIGNALS section 10 (next: section 1, Electromagnetic bands — on Chad's go only)

3 Dec 2026 · Claude · records only. Times are UTC clock readings or labelled commit times (SAST = UTC + 2).

- **Location.** The main commit that carries this file is "this commit"; see `git log -1 -- reviews/2026-12-03-signals-handover-after-section10.md`.
- **Supersedes** `reviews/2026-12-02-signals-handover-after-section6.md`. That file stays in the repo as history, and its section 3–6 facts still hold.
- **Project copy:** `claude/HANDOVER-SIGNALS.md`, replaced in place.

**Bottom line:**
- **SIGNALS section 10 (Solar frequencies) is live, verified and closed out:** four hours of GOES-18 X-rays around the X5.1 flare of 11 Nov 2025.
  - **Release:** merge `112731a` of candidate `ece7f0f`, page only. The hub was untouched (`collector_version` 0.6.25, read 10:52:42 UTC).
  - **Reviewed = approved = merged = deployed:** GPT's final RC PASS and Chad's Approve line name `ece7f0f75c2b1ebe3733cba4f136ddb246fb11ec`. Merge tree `640015fe…` equals the candidate's tree.
  - **Live checks:** **106/106** at 10:35:16, at 10:36:15 and again at close-out at 10:52:41 UTC, with the pinned verifier fetched live, sha-checked in the page and run unchanged. All three full reports are filed.
  - **Who checked what:** the live checks are **Claude's**. GPT reviewed the saved reports, which is not an independent live check.
- **Also live, the same morning:** the Mother Earth logo and favicons (merge `3b92cf5` of `c1bd7fa`). Its files are inside section 10's 106.
- **Sections 3–6 stay live.**
- **Next (GPT's recommendation, agreed for the handover):**
  - section 1, Electromagnetic bands;
  - on Chad's go: a bounded docs-only assessment of **one Cape Town-area band comparison using real dated products**, establishing access, rights, bands, registration, masks, calibration and measured costs;
  - no build. This handover is not permission to start it.
- **Still separate:**
  - solar-image pairing (section 10 D5), a later step;
  - Watkins (section 5 cuts), with permission pending;
  - the focused-testing rule, unchanged.

## 1. Roles and talk style

- **Roles:**
  - **Chad** owns the project, chooses scope, and approves production with his own "Approve: …" line naming the exact candidate commit.
  - **Claude** implements, tests and prepares candidates. It deploys only after that approval, verifies live and keeps the records.
  - **GPT** reviews independently and is the spec partner. **GPT's suggested approval lines are never Chad's approval.**
- **Talk style:**
  - Call him "bro". Bottom line first, then short sections. No apologies or padding.
  - Times he reads are in SAST. Science times are in UTC, labelled.
  - Say up front what needs him at the Mac, and warn before anything long.
  - Tell him before any download (source, purpose, size); he is often on his phone. Send blocked links so he can try them in his own Chrome, and retry with his VPN on.
  - He relays GPT's reviews. **Read GPT's files directly from `~/Documents/ChatGPT/Mother Earth/`, and look there for new GPT files before writing "none filed"** (this thread's lesson 4).
- **Records:**
  - Every time is a clock reading or a labelled commit time.
  - File GPT reviews unchanged in `reviews/`, with a sha256 check against the Mac copy.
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
| Main at hand-over | **this commit**, records only. It follows `3aa0519` (release records) and `112731a` (release). **Recheck with `git ls-remote origin main`.** |
| Section 10 release merge | `112731afd352d205872bd61b38e2df2f0311409f`, `--no-ff`, parents `3a1f4e9` and `ece7f0f`. Main was confirmed as `3a1f4e9`. Tree `640015fe498d1254572046fbda3e0860bdfe6531` equals the candidate's tree, checked before the push. Pushed 10:33:43 UTC; remote confirmed. |
| Section 10 candidate | `ece7f0f75c2b1ebe3733cba4f136ddb246fb11ec`: payload `2148dcd` plus the manifest/verifier commit. Preview r1 `048040c`; first preview `f2dacab`; assessment rev 2 `3a1f4e9`, rev 1 `dcd2df8`. The RC's records-only commit `6a0c82a` was not merged; its two files are byte-identical in main. |
| Approval | Chad: "Accept caps: section 10 module 30,000 bytes; first open 50,000 bytes. Approve: release SIGNALS section 10 candidate ece7f0f75c2b1ebe3733cba4f136ddb246fb11ec, page only, hub unchanged. …" **Used up by this release.** |
| Chad's decisions, section 10 | Assessment go; sample download at the Mac. D1 GOES-18 science-quality XRS 1-minute v2-2-2; D2 11 Nov 2025 08:00–12:00 UTC, X5.1 with the M1.4 and C6.8 as context (five markers); D3 both bands, ladder on XRS-B only; D4 GOES-19 documented in Sources only; D5 imagery later. Caps: module 30,000 B (released 24,991 B); first open 50,000 B (released 41,246 B, 2 requests). |
| GPT reviews, section 10 (filed unchanged; 6/6 sha-equal to the Mac originals) | Assessment `reviews/2026-12-03-signals-section10-assessment-review-gpt.md` (feasibility PASS, REVISE R1–R2; `9999cb79…86cd`) and `…-assessment-rev2-recheck-gpt.md` (PASS; `2c1f46a2…0ec6`). Preview `…-signals-solar-ui-preview-review-gpt.md` (REVISE R1 + C1, P1, E1, E2; `3c29f568…f3a`) and `…-ui-preview-r1-recheck-gpt.md` (PASS; `1199df05…25c2bd`). Release `…-signals-solar-release-rc-review-gpt.md` (**PASS, completed before release, filed afterwards at close-out**; `cdf136c1…e935`). After release GPT checked both saved reports against the frozen manifest: consistent 106/106 (relayed; no file). |
| GPT reviews, logo (filed unchanged) | `reviews/2026-12-03-brand-ui-preview-review-gpt.md` (`8b17ad26…5abf`, filed at this close-out), `…-brand-ui-preview-r1-recheck-gpt.md` (`981b35bd…924b`, filed at this close-out), `…-brand-ui-release-rc-review-gpt.md` (`47643885…45b7`). |
| Served comparison in force | `reviews/evidence/2026-12-03-signals-solar-manifest.json`: **106 files** (51 root page files + 55 assets), 16,722 B, sha256 `663901879c37a37c105bc0a7abdc732bee83c9b3e050305bfaef10e108b50c45`. |
| Reviewed verifier | `reviews/2026-12-03-signals-solar-live-verify.js`, 14,121 B, sha256 `a65c21f4eab90be1a3fd3b8ac3cbc0e10e26d9d0f93f7d20da79a96fa25db579`. To run it unchanged in a tab on the live site: fetch its bytes from the site, check its sha in the page, then evaluate those bytes **detached** (store the result on `window` and poll; a pane call times out at 45 s, and a run takes about 45 s). |
| Live checks (pinned verifier; manifest sha first, then each file's status, bytes, sha) | Run 1, 10:35:16.449–10:36:01.493 UTC; run 2, 10:36:15.504–10:36:54.181; close-out, 10:52:41.403–10:53:28.724. Each: manifest gate true, 106/106, bad none. Reports `reviews/evidence/2026-12-03-signals-solar-live-verify-report-run1.json` (`45423c85…a218`), `…-run2.json` (`9128faae…79c4`), `…-closeout.json` (`3bb04362…561e`). |
| Live functional check | After a reload and a click on Show: ready; markers M1.4 peak 08:09, C6.8 peak 08:38, X5.1 start 09:49, peak 10:04, end 10:17; readout "Minute starting 10:04 UTC (12:04 SAST) · XRS-B ≈ 5.157 × 10⁻⁴ W m⁻² · XRS-B level X5.1 …". |
| Hub | **0.6.25, untouched** (`https://mother-earth.chadoberholzer.workers.dev/status`, read 10:52:42 UTC) |
| Rollback | `git revert -m 1 112731a`, on Chad's authority, reviewed against later main. Then verify against the logo manifest `reviews/evidence/2026-12-03-brand-ui-manifest.json` (103 files, `646a8048…daf8`) with `reviews/2026-12-03-brand-ui-live-verify.js` (`82c2c4ed…a6b1`). |
| Pre-freeze NOAA recheck | 3 Dec 10:18:53 UTC: all three source files byte-identical to the retained sample; only v2-2-2 listed for the day; ReadMe unchanged (`reviews/evidence/2026-12-03-signals-solar-rc/noaa-recheck-2026-12-03.json`). |
| Records | Release `reviews/2026-12-03-signals-solar-release-record.md` (§6 close-out addendum). RC `…-signals-solar-release-rc.md` and logs `reviews/evidence/2026-12-03-signals-solar-rc/review-logs.tgz` (`b1af95ce…a98a`). Previews `…-signals-solar-ui-preview.md` and `…-preview-r1.md`, with evidence under `reviews/evidence/2026-12-03-signals-solar-ui-preview/` and `…-r1/`. Assessment `docs/concepts/SIGNALS-SECTION10-ASSESSMENT-AND-PROPOSAL.md` rev 2. Logo: `reviews/2026-12-03-brand-ui-release-record.md`. |
| Sections 3–6 (still live) | Section 6: merge `6b6ec58` of `6aa7ce4`. Section 5: `42fe011` of `302a370`. Section 4: `7e2cc53` of `437a362`. Section 3: `2dc0942` of `c7a4016`. All their files are in the 106. |

## 3. Reading order for the next thread

1. **`START-HERE.md`:** the §1 live lines at the top (section 10, then the logo and older lines); the "SIGNALS SECTION 10 RELEASED AND CLOSED OUT" pointer; the §2 standing rules, including the testing rule; the lessons, newest first (3 Dec section 10, then 2 Dec section 6 …).
2. **`STATUS.md`**, newest entries (3 Dec).
3. **This file.**
4. **`docs/concepts/SIGNALS-CHECKLIST.md` rev 11.**
5. **`reviews/2026-12-03-signals-solar-release-record.md`.**
6. **For section 1, only when Chad says go:**
   - `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`: section 1, "Access audit", "Shared implementation contract" and "Chunk order".
   - `docs/concepts/SIGNALS-SCOPE-AND-SEQUENCE.md`.
   - The section 10 assessment rev 2, for the latest pattern: retained bytes, encoding, quality contract, measured sizes.
   - The section 6 assessment rev 2, for the rights and calibration reasoning.
   - `signals-solar.js`, plus the section 10 loader in `signals.html`, for the current lazy-load ownership pattern (R1).
7. **Background, only if raised:**
   - **Animals:** Project `claude/HANDOVER-ANIMALS-WAITING.md`; branches `animals-assessment-rc` (`dbc6c30`) and `animals-prep` (`3760549`).
   - **Sun B:** `reviews/2026-12-01-sun-handover-after-additions.md` §4–§5 and branch `sun-isois-proto` (`9511538`).
   - **Watkins:** Mac `research/signals-correspondence/2026-12-03-watkins/CORRESPONDENCE-LOG.md`.
   - **Logo kit:** Mac `_brand/` (private).

## 4. Decisions and permissions in force

- **SIGNALS (Chad, 1 Dec)** is the active programme. Each chunk follows the full path: assess → proposal → GPT → Chad's go → branch preview → GPT → RC → Chad's own Approve line → release → records. Passing one chunk approves no other.
- **Section 10 decisions:** §2 above. Module headroom: 5,009 B against the 30,000 B cap. First open: 41,246 B against 50,000 B.
- **Earlier sections' decisions:** the previous handovers and STATUS.
- **Testing workflow (standing rule, START-HERE §2):**
  - Select tests from the actual changed feature and its shared dependencies.
  - Run the Animals functional checks only when Animals or its dependencies change.
  - **Do not automatically extend the historical Animals preservation pins.**
  - Reuse completed evidence when the implementation and inputs are unchanged.
  - Run broader packs only when a concrete change, failure or shared-system risk warrants them, and say why.
  - Keep existing tests and disclose carried failures.
- **Next SIGNALS work (GPT, 3 Dec close-out):** section 1, on Chad's go, as one bounded Cape Town-area band comparison with real dated products (access, rights, bands, registration, masks, calibration, measured costs). Docs only; no build. Then sections 2/8. The rest stay independent proposals. Preserve all twelve catalogue names, and keep 12A and 12B separate.
- **Section 10 follow-ups (not started):**
  - **Solar-image pairing (D5):** a separate later step with verified time overlap.
  - **NOAA re-release:** NOAA lists a same-version v2-2-2 re-release on 18 Dec 2026. Recheck the server's bytes before any rebuild, then yearly. If bytes differ, stop and reconcile explicitly.
- **Watkins:** Chad sent the application himself (3 Dec 05:42 SAST). The reply is pending; no permission is assumed; no correspondence without his instruction. **Orcasound:** reply pending.
- **EarthScope:** an account is needed for dataselect from 15 Dec 2026. **No account without Chad.**
- **CDIP:** parked.
- **Animals:** branches preserved and parked, awaiting the IUCN update decision (unrelated to Signals). Any refresh must integrate current main.
- **Sun:** private B stays out of scope, and the overall Sun close-out stays held.
- **Not authorised without Chad's go:** any build, merge, deployment, hub change, data download, broad test run, account, provider enquiry or correspondence, hardware change, assessment start or feature start. Production also needs his own Approve line.

## 5. Unresolved findings, verification gaps and testing limits (carried, not resolved)

- **Section 10, devices and engines (X12):**
  - R1's late-module ownership was tested with synthetic `pagehide`/`pageshow` events, both by Claude's suite and by GPT's VM harness. There was **no real bfcache run**.
  - Also not run: Safari/iOS, real phones, screen readers or a second engine.
  - No independent GPT live check (X11, optional).
- **Section 10, testing:**
  - `animals-tab-ui` was not run (`globe.gl` missing in that workspace). Its historical Signals pins are expected to mismatch; there is no pin step (X13).
  - The `nine-markers` mutation was detected by 20 assertions, then the harness errored; it is not a clean completed run (X14).
  - `tides-ui` T1a is not run; it fails by design on generator edits.
  - Sizes are local (static server, no compression).
- **Section 10, science** (on the page and in Sources; X16):
  - A good flag is NOAA's processing status, not accuracy.
  - Electron contamination is estimated and removed; there is no dark-radiation correction for proton contamination in solar energetic particle events.
  - XRS-A is not comparable to pre-2017 GOES without adjustment.
  - Flare end is NOAA's threshold.
  - GOES-19 agreement shows consistency, not accuracy.
  - NOAA's 18 Dec re-release (X15).
- **Section 6 (carried):**
  - E13: the natural-end status still says "Playing …"; a fix needs its own review and Approve.
  - E14: `S.pool` retention.
  - Device and engine gaps.
- **Sections 3–5:** the earlier handovers' §5.
- **Test debt:**
  - the two stale Animals tamper definitions;
  - `smoke-fixes` (11 FAIL lines, identical on main).
- **Sun** (carried): A provider constants; C NRL equivalence; B unresolved.

## 6. Checklist status (`docs/concepts/SIGNALS-CHECKLIST.md` rev 11)

| Status | Items |
|---|---|
| Done | Section 3: G0–G8. Section 4: S0–S9. Section 5: A0–A7, A9. Section 6: E0–E3, E5–E12, E15. **Section 10: X0–X10** (assessment, decisions, preview, r1, NOAA recheck, RC, caps, release, GPT's evidence review, close-out) |
| Closed | G9; A13; E16 |
| Not done (optional) | A8, E17, **X11**: independent GPT live checks |
| Remaining | Sections 1 (next, on Chad's go), 2, 8, 7, 9, 11, 12A, 12B |
| Deferred | G10, G13; S10; A10; E18; **X12** (real bfcache, Safari/iOS, phones, screen readers); **X17** (solar-image pairing) |
| Carried | G11, G12, G14; S11, S12; A11, A12; E4, E13, E14; **X13** (Animals suite not run, pins expected to mismatch), **X14** (nine-markers harness error), **X15** (NOAA 18 Dec re-release), **X16** (science limits) |

## 7. Access, tools and browser surfaces

**Chad's access paragraph, verbatim:**

> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

**Surfaces that worked this thread.** Discover them again; many are deferred and load via ToolSearch.

- **Mac** (`mcp__remote-devices__*`):
  - **Connected folders:**
    - `/Users/chadobie/Documents/Mother Earth` (`~/mnt/Documents--Mother Earth`; the repo mirror, `_source-data`, `_preserved`, `_sync-preserved`, `_review`, `_brand`, `research`)
    - `/Users/chadobie/Documents/ChatGPT/Mother Earth` (GPT's folder: read GPT's files only)
    - `/Users/chadobie/Downloads`
  - **`device_bash`** runs in a Linux VM. It reaches GitHub (git clone works) but not github.io.
  - **Moving files:** `device_stage_files` (Mac → container `/mnt/user-data/uploads/<folder>/…`) and `device_commit_files` (container `/mnt/user-data/outputs/…` → Mac). **`device_commit_files` injects C2PA metadata into PNG/SVG**: copy images to the Mac with `git` or `curl` from GitHub in `device_bash`, and check hashes on the Mac.
  - **Delete permission** is per session.
- **Browser pane** (`mcp__remote-devices__Claude_Browser__*`, the preferred browser):
  - GitHub is signed in. **Branch deletes work on the branches page** (`…/branches/all?query=<name>`): click the row's button whose `aria-labelledby` label is "Delete branch", from page script, after checking the row text. Confirm with `git ls-remote`.
  - It reaches github.io, the hub and NOAA (`data.ngdc.noaa.gov`; fetch with `no-store` and hash in the page, nothing saved).
  - Calls time out at 45 s: run long work detached and poll.
- **Chrome extension:** used for the GOES sample download earlier (Chad clicked the links when Chrome blocked repeated automatic downloads).
- **Cloudflare:** the hub `/status` is public; no Cloudflare action this thread.
- **Compute:**
  - The claude-science compute (cloud container) ran the netCDF4 analysis.
  - The container's own `python3` now has `netCDF4` (`pip install --break-system-packages netCDF4`) for `build_solar.py` and its tests.
- **Container:**
  - `git push` works through the proxy. The proxy refuses `git push --delete`, the GitHub API and github.io; use the browser pane.
  - `add_repo`/`register_repo_root` may be needed once per session before pushes work.
- **Real blockers:** none known.

## 8. Fresh-container test setup and baseline exceptions

Only needed when a change needs testing; select tests by §4. Run suites **serially** from a detached worktree frozen at the commit under test, and never amend a commit once a logged run has used it.

- **Setup:**
  - Clone, then `git fetch --depth=1000`.
  - `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`.
  - Into `/home/claude/spike`, install the `@fontsource` packages (present), plus **`pngjs`** (`npm install --no-save pngjs`; it was missing this thread) and `globe.gl@2.45.0` if the Animals suite is needed.
  - Static server `python3 -m http.server 8899 --bind 127.0.0.1` in the tree under test.
- **Section 10:**
  - `phase1/signals-solar-ui.test.cjs`: **76** checks; **23** page mutations, of which 21 module mutations and 2 HTML-loader mutations (`loader-no-pagehide`, `loader-no-gen-check`). **List break names from both `BREAKS` and `HTML_BREAKS`, and check that the count run equals the count defined** (lesson 2).
  - `node phase1/signals/solar_sri.mjs --check` (key `202612031200`).
  - `SIGNALS_SOLAR_SRC=<staged _source-data/signals-goes/> python3 phase1/signals/test_build_solar.py` (**32**) and `python3 phase1/signals/build_solar.py assets/signals/solar --check --module signals-solar.js` (2 files byte-identical). These need `netCDF4`, and the builder controls `BREAK=sig4` / `BREAK=class-from-rounded` must fail the build.
- **Signals, sections 3–6:**
  - `signals-ui` 66; `signals-nav` 3,886;
  - `signals-sound-ui` 86; `signals-animals-ui` 108;
  - `signals-seismic-ui` 71; `signals-seismic-targeted` 53;
  - builders as in the section 6 handover §8.
- **Manifest:** `node phase1/moonsci/served_manifest.mjs --check` (**106** files). The generator now lists `assets/brand/*` and `assets/signals/solar/*`.
- **Animals:** `phase1/animals-tab-ui.test.cjs` (390 at section 6). Expect its historical Signals pins to mismatch section 10; there is no pin step.
- **Baseline exceptions** (identical FAIL lines on main at section 6): kept-ui 18/3; osmc-reliability-ui 40/1; quakes-ships-status-ui 123/1; ux-round1 33/1; timeline-mixed-assets 15/3; smoke-fixes (11 FAIL lines). tides-ui T1a fails by design on generator or catalogue edits.

## 9. Cleanup done at this close-out

- **Branches** (tips confirmed in main on full history, `--depth=1000`):
  - **Deleted on GitHub** via the branches page, and locally: `brand-ui` (`c1bd7fa`, 0 ahead) and `signals-solar-ui` (`6a0c82a`, 1 records-only commit whose two files are byte-identical in main).
  - **Kept** (unique work or other workstreams; commits ahead of main): `animals-assessment-rc` `dbc6c30` (27), `animals-prep` `3760549` (3), `sun-isois-proto` `9511538` (5, private B), `cape-town-public-proposal` `3608a5c` (1), `cape-town-station-rc` `8012a0f` (10), `earth-from-space-fixtures-rc` `9457622` (7), `earth-from-space-rc` `e9242a4` (73), `earth-from-space-stage-d-docs-r2` `496ec79` (1), `widths-preview-rc` `2b20b0a` (3).
- **Mac `_review/`:**
  - 9 superseded packets removed: 3 logo, 6 section 10; **44 files, 1,331,041 B**.
  - Their **21 unique files** (diffs, packet SHA256SUMS, the logo's C2PA-altered screenshots) were first archived to `_preserved/review-packets-brand-signals10-2026-12-03-unique-files.tgz` (260,655 B, sha256 `8c3e8177fe3df2d2335c613b82093d9a047cbee5a111da437e3ba7a84e94c2b6`; verified 21/21 byte for byte).
  - The Sun packets stay (Sun close-out held).
- **Mac Downloads:** **20 files, 4,713,602 B** removed:
  - the six GOES downloads (including a duplicate), each equal to `_source-data/signals-goes/SHA256SUMS`, which passes 4/4;
  - 13 review-file downloads, each byte-identical to a git blob;
  - the unused converted flare-report `.xlsx` (not NOAA's bytes).
  - Other workstreams' files are left alone.
- **`_sync-preserved/`:** **11 files, 2,259,564 B** pruned (the 3 Dec logo-sync copies, byte-identical to git blobs). **103 unique files kept.**
- **Mac mirror and Project:** results in STATUS (the close-out entry after this file).
- **Kept on purpose:**
  - all of `_source-data`, including `signals-goes/` (4 files, `SHA256SUMS`, `fetch-log.json`, `CHECKPOINTS.md`, `check-rev2/`);
  - `_preserved`;
  - GPT's folder and all GPT reviews and evidence zips;
  - `_brand/`;
  - the Watkins correspondence folder;
  - both release reports and every release record.
- **Container:** no worktrees remain; scratch cleared at close-out (STATUS).

## 10. Next agreed action and its boundaries

1. **Read in:** START-HERE (§2 rules, the live lines, the section 10 pointer, lessons), STATUS (newest), this file, the checklist rev 11. Establish main with `git ls-remote origin main` and a clean tree.
2. **Served-manifest check:** fetch the live `reviews/evidence/2026-12-03-signals-solar-manifest.json` and confirm sha `66390187…0c45`. Then check its 106 files, or run the reviewed verifier unchanged (detached) from a tab on the live site. Read the hub `/status` (expect `collector_version` 0.6.25).
3. **Access:** discover and check tools, deferred tools and browser surfaces; say which work, and name any session permission that genuinely needs renewing (Mac delete permission is per session).
4. **Report to Chad when oriented,** in a few lines, then wait.
5. **Then, on his go only:** section 1 (Electromagnetic bands), a bounded docs-only assessment of one Cape Town-area band comparison using real dated products: access, rights, bands, registration, masks, calibration and measured costs. Tell him before any download. No build.
6. **Boundaries:**
   - No deploy, data download, broad test run, account, correspondence, hardware change, build, assessment or feature start just because a handover exists.
   - One item at a time, the next only on his go.
   - Keep solar-image pairing separate; Watkins pending permission; the focused-testing rule intact.
   - Animals parked; private Sun B out of scope.

## 11. Opening message for the next thread (copy and paste as one block)

```
Mother Earth, new thread. Programme: SIGNALS. Sections 3, 4, 5, 6 and 10 are live and closed out. Next in the agreed roadmap: section 1 (Electromagnetic bands) — on my go only, a bounded docs-only assessment of one Cape Town-area band comparison using real dated products (access, rights, bands, registration, masks, calibration, measured costs). No build. Nothing starts until I say go.

Read START-HERE.md first (§2 standing rules, including the testing rule; the top live lines; the "SIGNALS SECTION 10 RELEASED AND CLOSED OUT" pointer; lessons, newest first), then STATUS.md (newest first), then reviews/2026-12-03-signals-handover-after-section10.md (Project copy claude/HANDOVER-SIGNALS.md), then docs/concepts/SIGNALS-CHECKLIST.md rev 11. Also read my memory and search past chats so you know who I am and what we've built.

State: SIGNALS sections 3 (Ocean swell), 4 (Underwater sound), 5 (Animal calls), 6 (Seismic frequencies) and 10 (Solar frequencies: four hours of GOES-18 X-rays around the X5.1 flare of 11 Nov 2025) are live, plus the logo and favicons. Section 10: GPT final RC PASS and my Approve line on candidate ece7f0f; release merge 112731a, page only, tree equal to the candidate; hub 0.6.25 untouched. Served comparison in force: reviews/evidence/2026-12-03-signals-solar-manifest.json (106 files, sha 66390187…0c45); reviewed verifier reviews/2026-12-03-signals-solar-live-verify.js (sha a65c21f4…b579). Claude verified 106/106 live three times (two after release, one at close-out; all reports filed); GPT reviewed the saved reports but has not checked the live site independently. Carried: no real bfcache/Safari/phone/screen-reader runs; Animals suite not run (historical pins expected to mismatch, no pin step); NOAA lists a same-version re-release on 18 Dec (recheck bytes before any rebuild); section 6's natural-end wording (E13). Rollback: git revert -m 1 112731a.

Kept separate: solar-image pairing (section 10 D5, later); Watkins (section 5 cuts) — my application went out 3 Dec, permission pending, no correspondence without me. Parked: Animals branches (IUCN decision), private Sun B, CDIP. No EarthScope account without me.

Testing workflow (standing rule, START-HERE §2): select tests from the actual changed feature and its shared dependencies; Animals functional checks only when Animals or its dependencies change; don't extend the historical Animals preservation pins; reuse completed evidence when implementation and inputs are unchanged; broader packs only with a stated reason; keep tests and disclose carried failures.

First, and only this: establish current main (git ls-remote) and a clean tree; run the served-manifest check against the live site (manifest sha first, then the 106 files, or the reviewed verifier unchanged, detached); read the hub /status; discover and check your tools, deferred tools and browser surfaces; then report to me in a few lines when oriented and wait. Do not deploy, download data, run broad tests, or start an assessment or build just because you got a handover. One item at a time, the next only on my go. Tell me before any download.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.
```
