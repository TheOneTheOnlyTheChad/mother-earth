# Mother Earth: handover after the ME-015 fixes A–D close-out; HOLD (23 Dec 2026)

> **Addendum, 23 Dec 2026, 11:34 SAST: the two jobs Chad then selected are closed** (records and tests only, no served change).
> - Moving Earth public spec corrected (`2d2280ea`). ME-014 carried-test pass merged (`6ee907d9`). Record: `reviews/2026-12-23-carried-test-repair-closeout.md`.
> - **Backlog now:** GPT's v67 plus close-out facts, 97,882 B, sha256 `6105af3dfe958b59a8d2306fd0af5ed8e4159ab9a6dd245c334ecf31c3ea0134`, awaiting his sync. This replaces the figure below.
> - **Suites now:** `quakes-ships-status-ui` 124/0, `osmc-reliability-ui` 42/0, `place-ui` 36/0. Animals stays 133/1 (A22, an explained historical release check; not green).
> - **Pins, live page and the ten branches are unchanged.** Main is the close-out records commit after `8d3d35af`; recheck with `git ls-remote`.
> - **Next: precipitation (ME-002), on Chad's go. Not started. HOLD.**

**Nothing is in progress.** Chad chooses the next item from `docs/BACKLOG.md` after the new thread is oriented.
- **Last page release:** ME-015 fixes A–D, 23 Dec (merge `233523aa`), live 214/214. GPT's post-release review is PASS, with no rollback recommended.
- **ME-015 itself stays open.** Only the health assessment and fixes A–D are closed.
- **ME-002 (precipitation) and Moving Earth (ME-049) are unselected.** Chad said on 23 Dec that ME-002's bounded data-access and readability proof would be considered after A–D closed. That is a consideration, not a go.
- **Backlog:** one master, 88,080 B, sha256 `e6a085bb6e11d59acd9e8c89f1dc4c72c058243655df877e4cc0cf54a4fc3679`: GPT's v64 plus the close-out facts. GPT synchronises his copy next.
- **Branches:** 10 remote heads including main.
- **Next thread:** read in, bounded checks, report, HOLD (§10).

23 Dec 2026, 10:11 SAST (clock reading) · Claude. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**.
- **Supersedes** `reviews/2026-12-22-handover-r6-closed-backlog-hold.md`, which stays the R6 / XRS reference. The ME-013, Animals, Tides, Timeline, Sun, Moon, SIGNALS, GloTEC, hub and organic-soil references listed in `START-HERE.md` §0 still apply.
- **Project copy:** `claude/HANDOVER-CURRENT.md`, replaced with this file.
- **Close-out record:** `reviews/2026-12-23-thread-closeout-me015.md`.

## 1. Roles and how Chad works
- **Chad** owns scope. He approves production with his own "Approve: …" line naming the exact candidate commit and action.
- **Claude** implements, tests and prepares candidates; deploys only after approval; verifies live; keeps the records.
- **GPT** reviews independently from `~/Documents/ChatGPT/Mother Earth/` and keeps the master backlog there (`MOTHER-EARTH-BACKLOG.md`). His suggested approval lines are never Chad's approval. Relay messages stay in chat.
- **Mother Earth** is Chad's personal control centre and a foundation for building tools: non-commercial, no advertising, no charge.
- **Rules and process:**
  - `docs/WORKING-RULES.md` (§4 is the evidence principle);
  - `docs/workflow/MOTHER-EARTH-WORKFLOW.md` **v1.3**, with `THREAD-CLOSEOUT-TEMPLATE.md` and `THREAD-OPENER-TEMPLATE.md` v1.3;
  - hub changes follow `docs/HUB-DEPLOY-RULE.md`.
- **Working with Chad:**
  - call him "bro" and give the bottom line first;
  - give SAST times from a real clock reading;
  - warn him before anything long;
  - tell him before any download and whenever he's needed at the Mac;
  - name a standard or warning only with its source.
- **Process rules carried:**
  - GPT files are filed unchanged: sha256 checked against the Mac originals, and each evidence zip checked against its own manifest.
  - Approve lines and deferrals are recorded verbatim.
  - Stage explicit paths only. Running the swelldir suite rewrites a committed C4 screenshot.
  - List GPT's folder for a review of the exact head before acting on an Approve line or calling a review missing.
  - Keep a live verifier's whole report before the tab navigates, and state plainly how any retained copy was produced.
- **Travel:** Chad is in Durban 7–27 Dec with the MacBook. An absent OpenSky or receiver feed is **expected, not a fault**. No hub, Pi or travel work.

## 2. Access (Chad, verbatim)
Standing authorization:
> Access (mine, standing): you may use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare for this project, including creating, editing and deleting within the agreed scope. Production still needs my own "Approve: …" line naming the exact candidate commit; GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted.

Earlier wording, still standing (C4 thread, 11 Dec):
> hey bro starting a new thread for mother earth, you have explicit permission from me for github, cloudflare, any documents and folders you need on the mac and in the project files, this macbook is purely for mother earth there is nothing you cannot access on it, send approvals up front and then orientate and we can carry on

**Access setup first (Chad, 14 Dec, verbatim):**
> Access setup first: GitHub and Cloudflare will be open and signed in in your browser pane. Discover and test your available tools, browser pane and Chrome extension before assuming access is missing. Connect `~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads` and `~/mother-earth` with the read/write access needed for your role; leave GPT’s originals untouched. Proactively attach `TheOneTheOnlyTheChad/mother-earth` with read and push access, then verify with `ls-remote` and an up-to-date push dry run. Check Cloudflare access without changing anything. Request all genuinely missing session permissions together up front, including delete permission for Mother Earth and Downloads where needed. Reuse existing grants; report any actual refusal precisely. Never print secrets, probe unrelated folders or empty Trash. Access setup authorises no production release. Finish orientation, report your actual access and limits, then HOLD.

**Repository attachment (standing since 11 Dec):** at setup, attach `TheOneTheOnlyTheChad/mother-earth` with read and push access, then verify with `git ls-remote` and `git push --dry-run`. Don't ask Chad again. If the attachment is blocked, report the rejection and the step needed. Attachment authorises no release.

**Folders and delete (standing):**
- Probe **only** `~/Documents/Mother Earth` and `~/Downloads`. Never probe GPT's folder or `~/mother-earth`.
- **Delete needs a per-session grant, and grants can lapse in a long session:** re-request once at cleanup time if `rm` fails.
- Never empty Trash. `_to_delete/` is Chad's.

**Tools and surfaces checked in this thread (22–23 Dec), as a guide to what to test (prior grants are not proof for a new session):**
- **Repo attachment:** `add_repo` with push access is sometimes refused by the auto mode classifier when the authorisation is only inside an attached file. It worked once Chad typed it in chat. If it is blocked again, report the reason and ask for that one typed line.
- **GitHub:** pushes and `gh run list` work. Branches are deleted on GitHub's branches page in the browser pane, by exact name.
- **Mac bridge (`device_bash`, Linux, UTC):** `Documents--Mother Earth`, `ChatGPT--Mother Earth` and `Downloads` were connected. The Mac went offline once and came back. **Delete grants lapsed during the thread** and were asked for again. `~/mother-earth` was not connected or probed.
  - `device_commit_files` writes only from `/mnt/user-data/outputs/`. Mirror syncs go as a tar into Downloads, are hash-checked, then copied preserve-first.
- **Browser pane:** signed in to GitHub. It also reads the live page and the hub.
- **Container network:** an allowlist. The live site and the hub are read through the browser pane.
- **Cloudflare connector:** read-only D1 queries work.
- **Project tool:** a write is refused once if the document's current text is not in view; repeating it works.

## 3. State and in-force evidence (current pins)
| | |
|---|---|
| Main | The close-out records commit after `6d51e008e28d56ae87148c9254ade7c0407afe75` (records only; the full sha is in the close-out reply and the opener). Recheck with `git ls-remote`. |
| **Last page release** | **ME-015 fixes A–D**: merge `233523aa5dc90bce505bfe667d4fd4ed9dbfea5c` of RC `4609af6b6797600b5fe96dcd34229ceb33c22643`; served candidate `b52a800d1dd29d03caf048cd55670cef23706df4`; Pages run `51274266327`, success 09:18:44, 23 Dec. |
| **Manifest in force** | `reviews/evidence/2026-12-23-me015-fixes-rc-manifest.json`: **214 paths**, 34,908 B, sha256 **`100717bcc6bbdc7364c007c5ff0b91845adce7a6189583d4a1faba0fac416842`** |
| **Verifier in force** | `reviews/evidence/2026-12-23-me015-fixes-rc-live-verify.js`: 26,422 B, sha256 **`976b17d14d01cb91567b11503dc4e204a0a5f499b17b2e71427eb214d6409845`** |
| **Live evidence and its limits** | Claude's in-page run, 09:19–09:20 on 23 Dec: 214/214, `manifest_ok` true. Its retained report is a **reconstruction** with an equal hash. GPT's independent run, 09:41–09:42: 214/214 from Node, not in a page. The run after the final records build is in the close-out reply. |
| **Page rollback** | `git revert -m 1 233523aa` on a branch, released only on Chad's separate exact-candidate Approve line. The UX tidy pins then apply: manifest `reviews/evidence/2026-12-21-ux-tidy-rc-manifest.json` `f2ab5275f6456b13d449b464745f8ed13d087bdbc75de8341cae704cb3076cc5`; verifier `reviews/evidence/2026-12-21-ux-tidy-rc-live-verify.js` `7286553523e8058b2df247f0e7a219fbcac09811d874117cdb73932d5230eba7`. |
| **Hub** | **0.6.26**, unchanged (`a9f1529e…b616`, Cloudflare version `1da9aeba`). |
| **C1 public (blocked)** | Protected private preview `504a4ded` on `signals-c1-build` (`b1201089`), untouched. Gates: the NOAA/NCEI answer (D4); the source-body and version check before any RC freeze; a public RC; GPT's final public review; Chad's public Approve line. GOES-19 was last checked 3 Dec. |
| **Sun B / IS☉IS (blocked, ME-003)** | `sun-isois-proto` `95115389`, kept and untouched. |
| **Unified Workspace (retired 22 Dec)** | Superseded for current needs; **not delivered in full**. Its three branches live only in the Mac bundle `_preserved/2026-12-22-unified-workspace-branches/uw-branches-2026-12-22.bundle` (173,563,211 B, sha256 `636293e38dfd41ee2fc69288e90275f9c0e30081d1040e61585fbb29395d289e`, hash rechecked 23 Dec). **A second copy on another disk is outstanding.** |
| **Branches: 10 remote heads** | `main`; `animals-prep` `3760549f`, `cape-town-public-proposal` `3608a5c6`, `cape-town-station-rc` `8012a0fb`, `earth-from-space-fixtures-rc` `94576229`, `earth-from-space-rc` `e9242a4a`, `sun-isois-proto` `95115389`, `widths-preview-rc` `2b20b0ae`, `signals-c1-build` `b1201089`, `signals-c13-ui` `4ede7af4`. |
| **Planning specs (all unselected)** | Moving Earth `docs/concepts/MOVING-EARTH-SPEC-REV3-2026-12-23.md` (ME-049 / SPEC-018); Sargassum (ME-047); Mars HCl (ME-048). |
| Organic-soil source | Zenodo 22137130 v1.0.1 pinned; next planned check around 25 Dec. |

## 4. ME-015 fixes A–D: what is live and what is not
- **Live files:** `app.js` 110,186 B (`ef137cd2…8d74`), `index.html` 171,740 B (`e2075817…2a73`), `sources.html` 268,288 B (`a4977e7e…337d`, `app.js` key only).
- **A. Loading:** a layer says "loading" until its first counts and records have both been tried (`ME.tried`, per layer). A later failed refresh reads "unknown", never "loading" again.
- **B. Reason near the globe:** one line for each of the six data layers that is on and shows no usable data. "Outlines only" where a stale layer still draws outlines. On phones it sits outside the closed Key.
- **C. Ships reason:** connected time and message gaps are stated separately. A missing figure is named as not reported.
- **D. Empty fires file:** described as a file with no detections and not a confirmed zero, going by the run's own note.
- **Records:** assessment `docs/concepts/ME-015-HEALTH-FRESHNESS-ASSESSMENT.md`; preview `docs/concepts/ME-015-FIXES-PREVIEW.md`; RC, release and close-out `docs/concepts/ME-015-FIXES-RC.md`.
- **Known limits:**
  - with all six layers missing at 320 px wide, the box covers about 200 px of the 360 px globe area;
  - the lines are not announced automatically to screen readers;
  - wind, aircraft and other layers with their own files are outside this change.
- **If `app.js` changes again, its key must change in both `index.html` and `sources.html`.** With the old key, a returning visitor's page never finishes loading.
- **Ships:** GPT's 07:32 UTC sample was degraded (83.1%). The cause of short connections is unknown.

## 5. Reading order
1. Memory, then the Project's `preferences.md` memory file and past chats.
2. `START-HERE.md`: §2 live state; §5 direction and next; §6 carried records.
3. **`docs/BACKLOG.md`**: the single queue; nothing is selected.
4. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3 (`docs/HUB-DEPLOY-RULE.md` before any hub work).
5. This handover and `reviews/2026-12-23-thread-closeout-me015.md`.
6. `docs/PROJECT-INDEX.md`; the top entries of `STATUS.md`.
7. Only if the subject comes up:
   - **ME-015:** the four records in §4;
   - **Moving Earth:** its spec, and the SPEC-018 section of the backlog;
   - **R6 / C1:** `reviews/2026-12-22-handover-r6-closed-backlog-hold.md`;
   - **ME-013:** `reviews/2026-12-22-handover-ux-tidy-closed-xrs-next.md`;
   - **Sargassum / Mars HCl:** `docs/research/2026-12-22-sargassum-mars-hcl-intake/SOURCE-INDEX.md`;
   - **Unified Workspace:** `reviews/2026-12-22-unified-workspace-retirement.md`;
   - **earlier features:** the handovers listed in `START-HERE.md` §0.
8. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`.

## 6. The lean Project
**Eight documents, unchanged in number:** `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`, and the SIGNALS plan, checklist and master spec (kept while C1 public is tracked). Unselected specs stay in Git only.

## 7. Folders
- **Repo:** `TheOneTheOnlyTheChad/mother-earth` (Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth`: synced preserve-first (result in the close-out reply). Unique review files from this thread are in `_review/_retained-2026-12-23-me015/`. `_to_delete/` is Chad's to empty. `KEYS.md` is in its root: never read, printed or synced.
  - **PRIVATE:** `_source-data/` and any folder named PRIVATE. Never commit or publish.
- **GPT's folder** `~/Documents/ChatGPT/Mother Earth/`: originals untouched. **PRIVATE there:** `source-intake/…/raw/`, `source-intake/…/private/` and every `PRIVATE-*.zip`.
  - **Moving Earth intake:** `source-intake/2026-12-23-moving-earth/`. The exact private revision 3, the Chrome report and the evidence ZIP (319,116 B, `38d58573…bfc3`) stay private. The ADIS station sample is inside that ZIP (`samples/ADIS.tenv3`, 1,103,436 B, `8b77c1b2…d5fa`): **recover it from there, don't download it again.** The full GeoNet response was never archived.
- **Collector folder** `~/mother-earth`: holds KEYS.md. Never probe it.

## 8. Fresh-container setup and expected results
- Attach the repo and clone it (`git fetch --unshallow` if needed). Commit as `-c user.name=Claude -c user.email=noreply@anthropic.com`; push with `git -c push.negotiate=true push`.
- **Playwright:** `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`, with the proxy variables unset.
  - In `/home/claude/spike`, run one install naming every package together: `npm install --no-save pngjs globe.gl@2.45.0 satellite.js@<version the page uses> @fontsource/ibm-plex-mono @fontsource/barlow-condensed`.
  - `key-drawn-ui` also needs `mkdir -p /home/claude/fixtures && node phase1/orbital-fixture.build.mjs`.
  - Most older suites need a server for the tree on port 8899. **Page suites written before 17 Nov that don't turn the core layers on themselves need `python3 phase1/serve-core-on.py`, not a plain static server** (`ux-round1`, `search-ui`, `drifters-ui`, `kept-ui`, `terminator-ui`, `smoke-fixes`). `place-ui` now works on either. `ships-retain-ui` and `osmc-reliability-ui` need a real Git checkout, not an export.
- **Never delete `/tmp/code-sign`.** Clean only named scratch paths. Stage explicit paths.
- **Served comparison on a clean export:** `git archive HEAD | tar -x -C <dir>`, then in that directory run `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-21-ux-tidy-rc-manifest.json --out reviews/evidence/2026-12-23-me015-fixes-rc-manifest.json --check`. Expected: **"equal: 214 paths; added 0, changed 3, removed 0"**.
- **Expected on main.** Rerun only when a change touches them:

| Suite | Expected |
|---|---|
| `me015-fixes-ui` | 203/0 |
| `me015-rc-cache` | 48/0 over 13 scenarios (needs a main export, an RC export and a certificate folder) |
| `fire-status-ui` | 279/0 |
| `fires-wording-ui` | 35/0 |
| `freshness-wording-ui` | 156/0 |
| `ships-retain-ui` | 42/0 |
| `legend-active-ui` | 548/0 |
| `key-drawn-ui` | 70/0 |
| `optional-layers-status-ui` | 230/0 |
| `bare-earth-ui` | 190/0 |
| `status-notes-ui` | 17/0 |
| `quakes-ships-status-ui` | 124/0 since 23 Dec |
| `osmc-reliability-ui` | 42/0 since 23 Dec |
| `place-ui` | 36/0 since 23 Dec |

  Other suites are as in the R6 handover §8 and the feature handovers.

## 9. Limits, owner decisions and remaining work
**The status of every open item is in `docs/BACKLOG.md`.** Carried records, limits and branch custody are in `START-HERE.md` §6.
- **Who it is for (Chad, 23 Dec):** asked who he would help first with Mother Earth, he said "my kids and their future". Use it as context when he weighs what to build. It selects nothing.
- **Standing context:** Chad's direction notes of 16 Dec, `reviews/2026-12-16-chad-direction-current-state-and-history-gpt.md` and `reviews/2026-12-16-signals-experience-direction-gpt.md`, with GPT's satellite worked example, a design proposal only.
- **Untested, not passed (ME-014):** real phone and touch, Safari, Firefox, screen readers, physical wheel or trackpad, true browser zoom, for ME-015's fixes and the earlier viewers. Chad accepted these limits for the ME-015 release. Pages performance is also untested.
- **Carried suite result:** Animals 133/1. A22 is an explained historical release check, kept unchanged; the suite is not fully green.
- **ME-015 watch items still open:** short ships connections, the buoy source wording, sea-ice fallback, NSIDC attribution placement and the others listed in the backlog.
- **Blocked:** C1 public; Sun B (ME-003). **Unreleased or parked:** Earth from Space; Cape Town station.
- **Raise only, don't act:**
  - the organic-soil version check **around 25 Dec** (records-only read; no automation);
  - ATAP **only after 15 Jan 2027**, drafted to Chad first;
  - the second copy of the Unified Workspace bundle.
- **Not authorised:** any backlog item, assessment or feature, data acquisition, provider contact, new accounts, Unified Workspace resumption, or hub, Worker, collector, model, settings or spending changes.

## 10. Next: HOLD
**Chad (23 Dec), verbatim:** "The new thread reads in, checks current state, reports actual access and HOLDS. No automatic assessment, acquisition, correspondence or build."

## 11. Opener
In the thread close-out reply, built from `docs/workflow/THREAD-OPENER-TEMPLATE.md` v1.3 with the final main.
