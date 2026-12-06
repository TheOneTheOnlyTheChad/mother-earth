# Mother Earth: next-thread handover after SIGNALS §9 ionosphere (tooling released; feature disabled and unpublished). Next: Chad selects the next spec item; the ionosphere activation waits on the providers

6 Dec 2026 · Claude. Supersedes `reviews/2026-12-05-signals-handover-after-section12b.md` (kept). Times are UTC clock readings unless marked SAST (= UTC + 2).

## 1. Roles and talk style
- **Roles:**
  - **Chad** owns the project, chooses scope and approves production with his own "Approve: …" line naming the exact candidate commit.
  - **Claude** implements, tests and prepares candidates. It deploys only after that approval, then verifies live and keeps the records.
  - **GPT** reviews independently and is the spec partner. **GPT's suggested approval lines are never Chad's approval.**
- **Talk style:**
  - Call him "bro". Bottom line first, then short sections. No apologies or padding.
  - Times he reads are in SAST. Science times are in UTC, labelled.
  - Say up front what needs him at the Mac, and warn him before anything long.
  - **Ask once, up front, for folder and delete permissions.**
  - **Before any download,** give him the exact files, purpose and size, and wait for his go.
  - **Sites with human verification:** use the browser pane first, then his Chrome extension; tell him straight away so he can click verify himself. He can switch his VPN on, or save downloads himself.
  - **Read GPT's files directly from `~/Documents/ChatGPT/Mother Earth/`**, and look there before writing "none filed".
- **Records:**
  - **Every time is a printed clock reading or a labelled commit time. Print the clock in the same command and copy it** (lesson 6 below: typed times were wrong twice this thread).
  - Copy hashes and sizes from the committed bytes. Abbreviate from one printed full value (first 8 and last 4 characters).
  - File GPT reviews and their zips unchanged; check the sha256 against the Mac copy and the zip members against its MANIFEST.
  - Preserve before overwriting on the Mac. Never rewrite history in a record; append corrections.
- **Housekeeping without asking:** delete merged branches once their tips are confirmed in main on full history; clean up Mac and Project files that are safely retained elsewhere.

## 2. Main, release, live state and evidence

| | |
|---|---|
| Main at hand-over | **The records commit that follows `c716f45`** (docs and records only). Recheck with `git ls-remote origin main`. |
| §9 ionosphere release | Merge **`c716f45`** (`--no-ff`; parents `d877630`, main by `ls-remote`, and **`64563f25ea361ca44dafabbbb317f67f6b1d8b0a`**). Merge tree `ede7b929…820c` = `64563f2`'s. Pushed 07:54:47 UTC, fast-forward, no force. Deployed: the new `phase1/signals/iono/signals-iono.src.js` was served with its committed sha `97e2d5ab…c68a` from 07:55:45 UTC. No Pages run number recorded. |
| What it is | **Tooling released; ionosphere feature disabled and unpublished; private preview R1/R2 complete.** Generic build tooling, a synthetic fixture and tests under `phase1/`, plus records. **No served page, module, stylesheet or Signals asset changed.** |
| Approval | Chad, verbatim: "Approve: merge and deploy disabled candidate 64563f25ea361ca44dafabbbb317f67f6b1d8b0a on signals-iono-rc, with the ionosphere feature unpublished and the private payload excluded; verify and close out as reviewed. No ionosphere activation or hub changes." **Used up.** The earlier head `3a55e95` was held by Chad and superseded; it was never approved. |
| Live check (Claude, browser pane) | The pinned checker is unchanged: verifier `reviews/evidence/2026-12-05-signals-gw-rc-live-verify.js` (`e96c385f…dc73`, 19,723 B), manifest `reviews/evidence/2026-12-05-signals-gw-rc-manifest.json` (**154 paths**, `50b4e574…7f3a`). **manifest_ok true, 154/154** (07:55:51–07:56:44 UTC). Report `reviews/evidence/2026-12-06-signals-iono-disabled-release/live-verify-report.json` (`cfaf97cb…7de7`). |
| Live disabled check | 07:56:01 UTC: no `#ionosphere`, no `#io-open`, no ionosphere or provider link, no "ionogram" text; catalogue still "ionosphere not yet assessed"; **`signals-iono.js`, `assets/signals/ionosphere/` and the WebP path all 404**; no ionosphere requests. Record `live-inspection.json` (`b687ec7c…634d`). |
| Hub | **0.6.25, untouched** (read 07:57:31 UTC). Five jobs not ok, **unchanged and uninvestigated**: opensky-bbox, history:drifter-fixes, firms:recovery, drifters (HTTP 500, first seen 5 Dec), ships. |
| Rollback | `git revert -m 1 c716f45 && git push origin main`, on Chad's authority. The same 154-path manifest stays in force either way. |
| **Served comparison in force** | **Unchanged:** the 154-path manifest `50b4e574…7f3a` and verifier `e96c385f…dc73` from section 12B. A future release extends it as its base (`release_manifest.mjs --base reviews/evidence/2026-12-05-signals-gw-rc-manifest.json …`), adding `assets/signals/ionosphere/` to the tool's directory list at activation. |
| GPT reviews, §9 ionosphere (all filed unchanged; zips under `reviews/evidence/<same name>/`) | • Assessment review (`b7cdd39e…b9bc`; zip `282cf83d…6ee1`).<br>• Rev 2 recheck PASS 27/27 (`c32b15dd…a42a`; zip `8ca7823a…c41e`).<br>• Preview review: PASS for disabled RC; REVISE R1/R2 (`87dec5bd…99e9`; zip `888a16e2…23e0`).<br>• R1 and disabled-RC recheck PASS (`bedff395…2684`; zip `b3c48fe7…bb3e`, 31/31). |
| Records | Release record `reviews/2026-12-06-signals-iono-disabled-release-record.md`; RC record `reviews/2026-12-06-signals-iono-rc.md` (§5: `3a55e95` superseded); preview records `reviews/2026-12-06-signals-iono-ui-preview.md` and `…-preview-r1.md`; assessment `docs/concepts/SIGNALS-SECTION9-IONOSPHERE-ASSESSMENT-AND-PROPOSAL.md` **rev 2.1**; evidence folders `reviews/evidence/2026-12-06-signals-iono-*`. |
| Earlier sections (still live) | 12B: `787b49b` of `22b8809`. Section 9 (magnetic): `73d4b11` of `1808aeb`. Section 7: `75b27dd`. Section 8: `20cefc9`. Section 2: `7886f89`. Section 1: `049d1a3`. Section 10: `112731a`. Section 6: `6b6ec58`. Section 5: `42fe011`. Section 4: `7e2cc53`. Section 3: `2dc0942`. All their files are among the 154. |

## 3. The private ionosphere package (Mac only; NEVER commit, publish or attach to public evidence)
- **`~/Documents/Mother Earth/_source-data/signals-ionosphere/`:**
  - the download sample: three GR13L PNGs, three redacted ionogram lists, GFZ Kp; `SHA256SUMS-sample.txt` 7/7;
  - **`pending-payload/`**: `content.json` **r1** `fbe837ba…83a9`, the lossless WebP `6f36e687…f4f6` (19,256 B, pixel-identical to A1 `21eb509a…5aad`), and `_previous-r0/content.json` `1b215cce…ad08`; `SHA256SUMS.txt`.
- **`~/Documents/Mother Earth/_review/2026-12-06-signals-iono-ui-preview-r1-PRIVATE/`** is the **activation-ready packet** (tar `ab0b5b26…da09`, SHA256SUMS 12/12). It holds:
  - the payload;
  - the four enabled files (`signals.html` 82,004 B, `sources.html` 233,698 B, `signals-iono.js` 5,982 B, the WebP);
  - `enable-report.json` with the five verified anchors;
  - screenshots and the Sources entry text.
  
  It was built from `602798a` with `python3 -I phase1/signals/build_iono.py enable --tree <git archive> --payload pending-payload --out <dir> --key 202612061000`.
- **`…/_review/2026-12-06-signals-iono-ui-preview-PRIVATE/`** (r0) is **kept**: it is what GPT's preview review assessed, and its screenshots exist nowhere else.
- **Correspondence:** `~/Documents/Mother Earth/research/signals-correspondence/2026-12-06-giro/CORRESPONDENCE-LOG.md`, with the sent screenshot (`9df5cdd3…d1fc`). Chad's enquiry went 6 Dec, 07:08 SAST, to the GIRO/LGDC technical contact and SANSA data access. **No reply yet; no follow-up without Chad; silence is not permission.**
- **Before any public release touching these areas, `check-disabled` must pass** with the nine private hashes and the private pixel reference:
  - A1/A2/A3 PNGs `21eb509a…5aad`, `bda2bfd2…12fb`, `5bbb3cab…5ec3`;
  - WebP `6f36e687…f4f6`;
  - content r1 `fbe837ba…83a9` and r0 `1b215cce…ad08`;
  - lists `30296210…3251`, `ab00c79e…370c`, `70bffe3f…61dd`;
  - `--forbid-pixels <staged A1 PNG>`.

## 4. Reading order for the next thread
1. **`START-HERE.md`:** the §2 standing rules (testing rule), the top lines (the `c716f45` line first), the "SIGNALS §9 IONOSPHERE: TOOLING RELEASED…" pointer and its lessons, then older lessons.
2. **`STATUS.md`**, newest entries (6 Dec).
3. **This file.**
4. **`docs/concepts/SIGNALS-CHECKLIST.md` rev 76:** the §9 ionosphere block (N0–N8) and the programme rows.
5. **`reviews/2026-12-06-signals-iono-disabled-release-record.md`.**
6. **Only for activation, when Chad says go after a provider reply:** the assessment rev 2.1 (§3 rights, §7 the R2 delivery contract, §9 decisions); `reviews/2026-12-06-signals-iono-ui-preview-r1.md`; the private packet; the correspondence log; GPT's last recheck (activation steps).
7. **For the next spec item:** `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md` and `docs/concepts/SIGNALS-SCOPE-AND-SEQUENCE.md`; the latest assessments (12B, §9 ionosphere) for the pattern.

## 5. Decisions and permissions in force
- **SIGNALS (Chad, 1 Dec)** is the active programme. Each chunk runs: assess → proposal → GPT → Chad's go → preview → GPT → RC → Chad's Approve line → release → records.
- **§9 ionosphere decisions:** Chad accepted D1–D11 as GPT recommended in its rev 2 recheck (6 Dec), including building while the clarification is pending:
  - **D1:** A1, GR13L, 2 May 2024 10:25 UT.
  - **D2:** real image preferred after clarification; the illustrative diagram is a fallback, built only if selected.
  - **D3:** lossless WebP; separate overlays; accessible text; lazy Open; integrity checks; no GIRO calls from visitors.
  - **D4:** the observed / autoscaled / predicted / derived / model labels.
  - **D5:** the six steps; image-specific values only within the activation scope.
  - **D6:** A3 (storm image) out.
  - **D7:** Kp 3+ for 09–12 UTC (GFZ, CC BY 4.0) with a REGISTER entry at activation.
  - **D8:** credit settled from the reply; no implied endorsement; the code licence not applied to the asset.
  - **D9 caps:** first Open ≤ 26,000 B counting all new requested bytes (measured 25,238); static growth ≤ 14,000 B (measured 11,968). A PNG-only permission goes back to Chad with a measured budget.
  - **D10:** yearly and pre-rebuild rechecks (Rules of the Road hash `f25e982a…a5fe`, Acknowledgements `39abc617…a4c4`, A1 bytes).
  - **D11:** Mac sources for private review; no private copies in public evidence.
- **Activation (checklist N7), a separate prepared release, only after:**
  1. the providers' reply, with its scope checked against hosting, repository retention, conversion, overlays and quoted values (LGDC's conditions confirmed by LGDC; a SANSA reply alone does not settle them);
  2. the final credit and terms wording replacing "Terms: [pending the providers' confirmation]" in the payload;
  3. the permitted assets;
  4. the affected shared suites (`signals-magnetic-ui`, whose catalogue and about-list pins change by design; `signals-ui`; `signals-nav`);
  5. a REGISTER entry;
  6. an activation manifest and verifier extending the 154;
  7. GPT's focused review;
  8. Chad's Approve line.
  
  The activation itself is: build the enabled export with the payload, commit **only the enabled outputs that the permission allows**, release, verify.
- **Testing workflow (standing rule):** select tests from the changed feature and its shared dependencies; Animals checks only when Animals changes; do not extend the Animals preservation pins; reuse evidence when inputs are unchanged; rerun breaks where code changed; prove new tests bite; broader packs only with a reason; disclose carried failures. **Test 19b** stays a disclosed historical gate.
- **Section 12B follow-ups:** **G8** (the Open button wording leaves out the module) is a separate fix, not started; **D12:** recheck GWOSC yearly and before any rebuild.
- **Earlier sections' rechecks** are as in the 12B handover §4 (INTERMAGNET yearly; BGR six-monthly; Zenodo yearly; ScienceBase yearly; USGS yearly; NOAA GOES re-release v2-2-2 on 18 Dec 2026, so recheck bytes before any rebuild).
- **Watkins** (application 3 Dec) and **Orcasound:** replies pending; no correspondence without Chad. **EarthScope:** dataselect needs an account from 15 Dec 2026; **no account without Chad.** **Parked:** CDIP. **Animals** standby (`claude/HANDOVER-ANIMALS.md`). **Private Sun B** out of scope.
- **Unselected:** §11 human-made radio; §12A radio astronomy; the 12B G8 wording fix; the five hub observations. **Chad selects the next piece.**
- **Not authorised without Chad's go:** any build, merge, deployment, hub change, data download, broad test run, account, provider enquiry or follow-up, hardware change, assessment start or feature start. Production also needs his own Approve line.

## 6. Unresolved findings, verification gaps and testing limits (carried)
- **§9 ionosphere:**
  - **Rights:** the LGDC licence/account-rule inconsistency, unresolved until the reply. O1 (educational and research wording), O2 (quoted values).
  - **Science (O3–O9):** the dashed curve and the 440–465 km arc are unidentified; the confidence code is a band, not a score; hmF2 is derived; the list code `C` and the header fields are undecoded; the image is rendered on request by servlet "0.1", so bytes may change; the RMI identifiers differ between copies (TN-RMI-2010-02 with four authors, RMI-STR-2010-02 with three); ARTIST's F1 weakness.
  - **Testing:** Chromium only (no Safari, phones, screen readers or real bfcache); transfer sizes unmeasured; three break runs end with the target failure followed by a stack tail (counted as detected); the archive scan's depth is bounded (3), which covers this candidate; WebP pixel identity confirmed by Claude (Pillow) and GPT (macOS ImageIO); no shared Signals suites run (no served change).
- **12B:** G8, G10 (no GPT live smoke), device limits and source qualifications, as in the 12B handover §5.
- **Earlier sections:** as in the earlier handovers' §5.
- **Test debt:** `smoke-fixes` (11 FAIL lines); two stale Animals tamper definitions; test 19b (+9,123 B).

## 7. Checklist status (`docs/concepts/SIGNALS-CHECKLIST.md` rev 76)

| Status | Items |
|---|---|
| Done | Sections 3, 4, 5, 6, 1, 2, 8, 7, 9 (magnetic), 10 and 12B as before. **§9 ionosphere:** N0, N1, N2, N3, N3a, N3b, N3c, N4, N5, N6, N6a, **N6b (released, tooling only)**, N6c, **N8 (close-out)** |
| Remaining | **§9 ionosphere N7 (activation; waiting on providers)**; sections **11** and **12A** (unselected) |
| Not done (optional) | Independent GPT live checks: A8, E17, L9, F9, I9, M13, X11, 12B G10 |
| Deferred / carried | As in rev 70 (see the 12B handover §6), plus §9 ionosphere O1–O9 and the testing limits above |

The ionosphere item IDs (N0–N8) are local to that subchunk.

## 8. Access, tools and browser surfaces

**Chad's access paragraph, verbatim:**

> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

**What worked this thread** (discover again; many tools are deferred and load through ToolSearch):
- **Mac** (`mcp__remote-devices__*`):
  - **Folder access:** ask once with `device_request_folder_access` for `~/Documents`, `~/Downloads` and `~/mother-earth`, and once with `device_request_delete_permission` for the same three. Both were granted this thread.
  - **`device_bash`** runs in a Linux VM with git (reaches github.com; clone into `$HOME/me-sync` for mirroring).
  - **Binaries:** `device_commit_files` re-encodes them. Send base64 text and decode it on the Mac (used for the private packets).
- **Browser pane** (preferred): GitHub signed in; Cloudflare dashboard signed in; reaches github.io, the hub, GIRO/LGDC and GFZ.
  - **Branch deletes:** the branches page with the viewport set to 1400 px wide (`resize_window`). The trash icons are hidden at the default width. `git push --delete` from the container fails.
  - **The pane's in-page fetch of new bytes counts as a download:** announce first.
  - **The RAL ionosonde site** fails with a certificate error.
- **Chrome extension:** connected (Browser 1); not needed this thread.
- **Container:** `git push` works after `add_repo` (push); Pillow 13 is present; Playwright at `NODE_PATH=/opt/npm-tools/node_modules`. github.io, giro.uml.edu and workers.dev are refused from the shell.
- **Real blockers:** none.

## 9. Fresh-container test setup
- As in the 12B handover §8 (spike fonts for `signals-nav`, a static server, serial runs), plus:
- **§9 ionosphere** (routes files itself on `http://localhost/`, a secure context, so no server is needed):
  - `NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-iono-ui.test.cjs`: **38 checks** on the committed synthetic fixture. `IONO_PAYLOAD=<staged pending-payload>` runs the same 38 against the private payload (**local only**). **13 break definitions** via `BREAK=<name>`.
  - `node phase1/signals-iono-disabled.test.cjs [ref]`: **10 checks**. `SIGNALS_IONO_SRC=<staged _source-data/signals-ionosphere/>` adds the private pixel reference.
  - Builder: `python3 -I phase1/signals/build_iono.py make-image | enable | check-disabled` (needs Pillow).
  - Never run a break batch while committing (lesson 3).
- **Manifest:** `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-04-signals-magnetic-rc-manifest.json --out reviews/evidence/2026-12-05-signals-gw-rc-manifest.json --check` from a clean `git archive` export. Expect equal, 154.
- **Baseline exceptions:** as in the 12B handover §8.

## 10. Cleanup done at this close-out
- **Branches:**
  - Deleted after confirming each tip in main on full history (0 ahead): `signals-iono-assess` (`004766c`), `signals-iono-ui` (`38ee80e`) and `signals-iono-rc` (`64563f2`). Deleted on GitHub through the branches page, and locally.
  - **Kept** (other workstreams): `animals-prep`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `earth-from-space-stage-d-docs-r2`, `sun-isois-proto`, `widths-preview-rc` (unchanged from the 12B handover).
- **Mac Downloads:** removed the seven `signals-iono-*` sample copies (212,104 B), each `cmp`-equal to its `_source-data/signals-ionosphere/` copy; that set verifies 7/7. Chad's other files were left alone.
- **Mac `_sync-preserved/`:** removed `20261206T043456Z-iono-assess/` (2 files, each byte-identical to main `d877630`'s blob). No other preservation happened this thread (no local edits were found).
- **Mac `_to_delete/`:** empty (the transfer files were removed after decoding and hash checks).
- **Kept on purpose:**
  - all of `_source-data/signals-ionosphere/` (including both payload revisions);
  - both private review packets;
  - the correspondence folder;
  - GPT's folder and all reviewer originals;
  - every record, manifest, verifier and live report.
- **Project:** before 1,841,365 / 2,000,000 B. Removed four superseded RC records, each read first and kept in GitHub with a later revision still in the Project: `claude/reviews/2026-11-12-dustrgb-rc.md`, `…-2026-11-13-dustrgb-rc-r2.md`, `…-2026-11-14-sunface-rc.md`, `…-2026-11-14-sunface-rc-r3.md`. `claude/HANDOVER-SIGNALS.md` was replaced in place; `claude/concepts/SIGNALS-SECTION9-IONOSPHERE-ASSESSMENT-AND-PROPOSAL.md` (rev 2.1) is current. The size after is in STATUS.
- **Container:** private build folders and transfer files are removed at the end of this close-out; the working tree is clean.

## 11. Next agreed action and its boundaries
1. **The next thread orients** (main, clean tree, served-manifest check with the 154-path manifest and pinned verifier, hub `/status`, tools), **reports in a few lines, and holds.**
2. **Chad selects the next spec item.** Nothing is pre-selected: §11, §12A, the 12B G8 fix and hub troubleshooting all stay unselected until he says so.
3. **If GIRO/LGDC or SANSA reply,** read the reply and give Chad the scope findings; then, only on his go, prepare the activation candidate (§5). No follow-up correspondence without Chad.

## 12. Opening message for the next thread (copy and paste as one block)

```
Mother Earth, new thread. Programme: SIGNALS. Sections 1–10 and 12B are live and closed out for their released parts (section 9 magnetic field live; the §9 ionosphere TOOLING is released with the feature disabled and unpublished — its real-image experience is activation-ready but private on my Mac, waiting on GIRO/LGDC and SANSA's reply to my 6 Dec enquiry). Next: I will select the next spec item after you report. Nothing starts until I say go.

Read START-HERE.md first (§2 standing rules incl. the testing rule; the top live lines; the "SIGNALS §9 IONOSPHERE: TOOLING RELEASED; FEATURE DISABLED AND UNPUBLISHED; CLOSED OUT" pointer and its lessons; older lessons newest first), then STATUS.md (newest first), then reviews/2026-12-06-signals-handover-after-section9-ionosphere-tooling.md (Project copy claude/HANDOVER-SIGNALS.md), then docs/concepts/SIGNALS-CHECKLIST.md rev 76, then reviews/2026-12-06-signals-iono-disabled-release-record.md. Also read my memory and search past chats so you know who I am and what we've built.

State: main = merge c716f45 of approved 64563f2 (tooling only; ionosphere feature disabled and unpublished; no served file changed) plus a records commit. The served comparison in force is unchanged: reviews/evidence/2026-12-05-signals-gw-rc-manifest.json (154 paths, sha 50b4e574…7f3a) with verifier reviews/evidence/2026-12-05-signals-gw-rc-live-verify.js (19,723 B, sha e96c385f…dc73); live 154/154 with manifest_ok on 6 Dec (07:55:51–07:56:44 UTC); ionosphere UI absent, module/image paths 404. Hub 0.6.25 untouched; five observations (opensky-bbox, history:drifter-fixes, firms:recovery, drifters HTTP 500, ships) stay separate and uninvestigated. Private, never in the repo: Mac _source-data/signals-ionosphere/ (sample; pending-payload r1 and r0) and _review/2026-12-06-signals-iono-ui-preview-r1-PRIVATE/ (activation-ready packet). Activation is a separate release only after the providers' reply and its scope check, settled credit, affected shared suites, REGISTER entry, activation manifest, GPT review and my own Approve line. No follow-up correspondence without me.

Kept separate: the 12B G8 wording fix; section 8 long-term series; solar-image pairing; Sentinel-2/radar; spectral band overlay; Watkins (application 3 Dec, pending; no correspondence without me); Orcasound pending; Animals, private Sun B and CDIP parked; no EarthScope account without me; §11 and §12A unselected. Keep all twelve catalogue labels and 12A/12B separate.

Testing workflow (standing rule, START-HERE §2): select tests from the actual changed feature and its shared dependencies; Animals checks only when Animals or its dependencies change; don't extend the historical Animals preservation pins; reuse completed evidence when implementation and inputs are unchanged; rerun breaks only where code or assumptions changed; prove new tests bite; broader packs only with a stated reason; keep tests and disclose carried failures.

First, and only this: establish current main (git ls-remote) and a clean tree; run the served-manifest check against the live site (manifest sha first, then the reviewed verifier unchanged, detached; pass = manifest_ok true and 154/154); read the hub /status; discover and check your tools, deferred tools and browser surfaces; ask me once, up front, for any folder or delete permission you'll need; then report to me in a few lines when oriented and hold. Do not deploy, download data, run broad tests, or start an assessment or build just because you got a handover. One item at a time, the next only on my go. Tell me before any download.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.
```
