# Mother Earth: handover after the R6 close-out; backlog on HOLD (22 Dec 2026)

> **Superseded 23 Dec 2026** by `reviews/2026-12-23-handover-me015-fixes-closed-hold.md`. Kept as the R6 / XRS reference.

> **Addendum, 22 Dec 2026, after this handover: Unified Workspace retired.** Read "paused" below as history. The programme is superseded for current needs by the released page-by-page viewers and was **not delivered in full**. Its three branches were retired after verified recovery: **10 remote heads**. The Project holds **eight** documents. The two REGISTER corrections were then merged on Chad's Approve line (`60ff1e46`) and their branch retired: `reviews/2026-12-22-register-corrections-closeout.md`. GPT's retirement review is PASS, and his reconciled master is adopted: 74,095 B, sha256 `10770dabb20bcacc005cf66dca42794ba6ed81d6f0759cf2658887eddbd81076` (this replaces the 71,115 B figure below). ME-014 is unchanged. Record: `reviews/2026-12-22-unified-workspace-retirement.md`. The rest of this handover is as written. **HOLD.**

> **Addendum, 23 Dec 2026: ME-015 health/freshness assessment complete and filed** (merge `c36ed5cf`, records only). **Fixes A–D were released the same day** (merge `233523aa`, live 214/214; pins now `100717bc…6842` / `976b17d1…9845`; record `docs/concepts/ME-015-FIXES-RC.md` §9), with GPT's post-release review pending. ME-015 stays open; ME-002 is unselected. The current backlog is GPT's master, 80,584 B, sha256 `87f1758398181e23e7586623d50b6f155cfea623dfcc533c8a88ef5dd92dbec9` (these replace the figures above and below). 12 remote heads until the close-out. Record: `reviews/2026-12-23-me015-assessment-closeout.md`. **HOLD.**

**Nothing is in progress and no next task is selected.** Chad chooses the next item from `docs/BACKLOG.md` after the new threads are oriented.
- **Last page release:** the bounded ME-013 UX tidy, 22 Dec (merge `5f84b953`). No served file has changed since.
- **R6 (ME-004 NOAA XRS recheck): completed, merged and closed 22 Dec.** The two GOES-18 files were byte-identical to the pins at retrieval. Whether NOAA's announced 18 Dec re-release occurred is unverified. No further R6 review round is needed.
- **C1 public stays blocked.** The source-body and version check must be repeated before any C1 RC freeze.
- **Backlog:** GPT's master, 71,115 B, sha256 `5864c9d7b49c528ada2712107d1e60fe139fd9e6c462a68910c06afd84015fa3`. New and **unselected**: Atlantic Sargassum (ME-047 / SPEC-016) and Mars HCl (ME-048 / SPEC-017). Neither has jumped the queue.
- **Branches:** 13 remote heads including main.
- **Next thread:** read in, bounded checks, report, HOLD (§10).

22 Dec 2026, 11:11 SAST (clock reading) · Claude. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**.
- **Supersedes** `reviews/2026-12-22-handover-ux-tidy-closed-xrs-next.md`, which stays the ME-013 reference. The Animals, Tides, Timeline, Sun, Moon, SIGNALS, GloTEC, hub and organic-soil references it lists still apply.
- **Project copy:** `claude/HANDOVER-CURRENT.md`, replaced with this file.
- **Close-out records:** `reviews/2026-12-22-thread-closeout-r6.md` (this thread); `reviews/2026-12-22-xrs-r6-closeout.md` (R6).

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

**Tools and surfaces checked in this thread (22 Dec), as a guide to what to test (prior grants are not proof for a new session):**
- **Repo attachment:** `add_repo` with push access was first denied by the auto mode classifier ("[Unauthorized Access]"), when the standing authorization was only inside an attached file. After Chad authorised it in his own chat message, the same request succeeded. **If it is blocked again, report the reason and ask for that one typed line.** Public read (`ls-remote`, clone) worked without attachment.
- **GitHub:** pushes and `gh run list` work. Branches are deleted on GitHub's branches page in the browser pane, not through git or the API.
- **Mac bridge (`device_bash`, Linux, UTC):** no folder was connected at the start. One batched grant connected `Documents--Mother Earth`, `ChatGPT--Mother Earth` and `Downloads`. Delete was refused until one batched grant for Mother Earth and Downloads, and still worked at close-out. `~/mother-earth` was not connected or probed.
  - `device_commit_files` writes only from `/mnt/user-data/outputs/`. Mirror syncs go as a tar into a Downloads scratch folder, are hash-checked, then copied.
- **Browser pane:** signed in to GitHub and Cloudflare.
- **Chrome extension:** connected ("Browser 1", macOS). Downloads open a Save box on the Mac and land in the last-used folder (today `Downloads/Books for Aiva`), so tell Chad first.
- **Cloudflare connector:** the read-only Worker list works.
- **Network:** the workspace and Mac bridge shells use an allowlist. The Mac bridge refused `data.ngdc.noaa.gov` (403); Chrome reached it.
- **Project tool:** reads and writes work.

## 3. State and in-force evidence (current pins)
| | |
|---|---|
| Main | The records close-out commit after `3008faf77ac0805d9a73d82db2016360260dc9bf` (records only; the full sha is in the close-out reply and the opener). Recheck with `git ls-remote`. |
| **Last page release** | **ME-013 UX tidy**: merge `5f84b953a2e81194ce68f074061cf482a1a7cca7` of RC `36a92e72b5086e968fd7c4cb7fced3b1e80aac3b`; served candidate `afe837bc7fe8b45e22d0b3b18e48ba74ac507676`; Pages run `50979332629`, success 07:17:42, 22 Dec. |
| **Manifest in force** | `reviews/evidence/2026-12-21-ux-tidy-rc-manifest.json`: **214 paths**, 35,351 B, sha256 **`f2ab5275f6456b13d449b464745f8ed13d087bdbc75de8341cae704cb3076cc5`** |
| **Verifier in force** | `reviews/evidence/2026-12-21-ux-tidy-rc-live-verify.js`: 26,414 B, sha256 **`7286553523e8058b2df247f0e7a219fbcac09811d874117cdb73932d5230eba7`** |
| **Live evidence and its limits** | Claude's 07:18 run on 22 Dec was 214/214; the retained report is a **reconstruction** with an equal hash, not a direct export. The 07:23 run is **summary only**. GPT's native-Chrome check was **bounded**. The live verifier has not been rerun since, because no served file changed. |
| Page rollback | `git revert -m 1 5f84b953` on a branch, released only on Chad's separate exact-candidate Approve line. The Animals pins then apply: manifest `reviews/evidence/2026-12-20-animals-viewer-rc-manifest.json` `3b8516442604d370636dd24cb58a38a9b788fadafe2af899837c36b87f674c68`; verifier `reviews/evidence/2026-12-20-animals-viewer-rc-live-verify.js` `5da628ca4b2399bc9d39aa14cd69ef212f2eff93ca025a02b98d0998b6a87f2d`. |
| **Hub** | **0.6.26**, unchanged (`a9f1529e…b616`, Cloudflare version `1da9aeba`). |
| **R6 (closed)** | Merge `0aeadbfb489e17bbd7509ffd29bbb2d712c2cb84`; close-out `b08a7ded`, pointer fix `18dd68b6`; GPT's close-out sync PASS filed at `3008faf7`. Record `reviews/2026-12-22-xrs-r6-recheck.md`. |
| **C1 (blocked)** | Protected private preview `504a4ded` on `signals-c1-build` (`b1201089`), untouched. Gates: the NOAA/NCEI answer (D4); the source-body and version check before any RC freeze; a public RC; GPT's final public review; Chad's public Approve line. GOES-19 was last checked 3 Dec. |
| **Sun B / IS☉IS (blocked, ME-003)** | `sun-isois-proto` `95115389`, kept and untouched. |
| **Unified Workspace (paused)** | `uw-stage2a-proof` `8108fe39`, `uw-stage2d-earth` `38a7abeb` (pause checkpoint), `uw-stage2d-earth-draft` `b31991b2`. |
| **Branches: 13 remote heads** | `main`; the seven kept: `animals-prep` `3760549f`, `cape-town-public-proposal` `3608a5c6`, `cape-town-station-rc` `8012a0fb`, `earth-from-space-fixtures-rc` `94576229`, `earth-from-space-rc` `e9242a4a`, `sun-isois-proto` `95115389`, `widths-preview-rc` `2b20b0ae`; `signals-c1-build` `b1201089`; `signals-c13-ui` `4ede7af4`; the three Unified Workspace heads above. `xrs-r6-recheck` (`87629458`) was retired 22 Dec and is inside main. |
| **Backlog** | `docs/BACKLOG.md`, GPT's master, 71,115 B, `5864c9d7b49c528ada2712107d1e60fe139fd9e6c462a68910c06afd84015fa3`. Nothing in it is selected. |
| **New planning specs (unselected)** | `docs/concepts/SARGASSUM-SPEC-REV3-2026-12-22.md`, `docs/concepts/MARS-HCL-SPEC-REV2-2026-12-22.md`. Index, hashes and private pointers: `docs/research/2026-12-22-sargassum-mars-hcl-intake/SOURCE-INDEX.md`. |
| Organic-soil source | Zenodo 22137130 v1.0.1 pinned; next planned check around 25 Dec. |

## 4. ME-013 UX tidy: what is live and what is not
- **Live files (sha256):**
  - `animals.html` 25,063 B (`1ea9dff6…2b80`);
  - `moon.html` 43,661 B (`fc4ad280…a0ec`);
  - `moon-tiles.css` 4,626 B (`eb2f4dc2…e564`);
  - `sun.html` 17,535 B (`f80af684…a68991`);
  - `signals.html` 149,391 B (`9e5e03cf…60a5`).
  - `moon-tiles.js` is byte-identical to the previous release; only its URL key changed.
- **Behaviour:**
  - Animals' archive paragraph uses GPT's wording, and the future-freshness sentence is kept verbatim.
  - At ≤899 px the Moon viewer draws title, evidence label and date, then the globe and its buttons, the inspector, then the longer text. Desktop and the 900–~1290 px band are unchanged. The separate LRO, CRaTER and Apollo 11 stages stay below the explanation, and controls do not reach the first phone screen.
  - `#gw-summary` starts closed in the default viewer, the full page and without JavaScript.
  - "Back to Earth now" leads to `index.html`, keeping the Sky return behaviour.
- **Tools:**
  - `phase1/me013-ux-tidy.test.cjs`: real Tab and Shift+Tab, visible focus, a Chromium ARIA comparison with main, and a compared set of **local fixture requests** (not an all-origin network audit).
  - `phase1/moon-ux-rc-cache.cjs`: 38/0 across 13 scenarios.
  - `phase1/signals-gw-ui.test.cjs`: its break has been updated for the closed markup.
- **Carried:**
  - Animals suite **133/1**: A22's historical scope gate is anchored to `00b9c778`. It is not a green suite; its successor check is T1 of the new suite.
  - Chromium ARIA evidence is not a screen-reader pass.
  - ME-014: device and browser checks untested.
- **Not approved:**
  - N1: trimming the header and intro text;
  - N2: the other SIGNALS event summaries;
  - moving the separate Moon stages;
  - any further ME-013 usability work.

## 5. Reading order
1. Memory, then the Project's `preferences.md` memory file and past chats.
2. `START-HERE.md`: §2 live state; §5 direction and next; §6 carried records.
3. **`docs/BACKLOG.md`**: the single queue; nothing is selected.
4. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3 (`docs/HUB-DEPLOY-RULE.md` before any hub work).
5. This handover and `reviews/2026-12-22-thread-closeout-r6.md`.
6. `docs/PROJECT-INDEX.md`; the top entries of `STATUS.md`.
7. Only if the subject comes up:
   - **R6 / C1:** `reviews/2026-12-22-xrs-r6-closeout.md`, `reviews/2026-12-22-xrs-r6-recheck.md`, `START-HERE.md` §6.2;
   - **ME-013:** `reviews/2026-12-22-handover-ux-tidy-closed-xrs-next.md`, `docs/concepts/UX-TIDY-RC.md`;
   - **Sargassum / Mars HCl:** `docs/research/2026-12-22-sargassum-mars-hcl-intake/SOURCE-INDEX.md`, then the two specs;
   - **earlier features:** the handovers listed in `START-HERE.md` §0;
   - **Unified Workspace (paused):** `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md` and spec rev 3.
8. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`.

## 6. The lean Project
- **Ten documents, unchanged in number:** `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`; the SIGNALS plan, checklist and master spec; the paused Unified Workspace spec rev 3 and pause checkpoint.
- The unselected Sargassum and Mars HCl specs are in Git only, because the Project holds active work.

## 7. Folders
- **Repo:** `TheOneTheOnlyTheChad/mother-earth` (Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth`: synced preserve-first (result in the close-out reply). `_to_delete/` is Chad's to empty. `KEYS.md` is in its root: never read, printed or synced.
  - **PRIVATE:** `_source-data/`, including `signals-goes/` (retained originals) and `signals-goes-r6-2026-12-22/` (R6 fresh files and C28 fixture). Never commit or publish.
- **GPT's folder** `~/Documents/ChatGPT/Mother Earth/`: originals untouched. **PRIVATE there:** `source-intake/…/raw/` and every `PRIVATE-*.zip`.
- **Collector folder** `~/mother-earth`: holds KEYS.md. Never probe it.

## 8. Fresh-container setup and expected results
- Attach the repo and clone it (`git fetch --unshallow` if needed). Commit as `-c user.name=Claude -c user.email=noreply@anthropic.com`; push with `git -c push.negotiate=true push`.
- **Playwright:** `NODE_PATH=/opt/npm-tools/node_modules`, with the proxy variables unset.
  - For the globe suites, add `/home/claude/spike/node_modules`, after running `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/ibm-plex-mono @fontsource/barlow-condensed` in `/home/claude/spike`.
  - Cache harnesses need a self-signed certificate (`/tmp/certs/k.pem`, `c.pem` for `moon-ux-rc-cache.cjs`; `CERTS` for the older ones) and ports 8899 and 8443 free.
  - The Animals acceptance suite serves at `https://animals.test` (a secure context).
- **Never delete `/tmp/code-sign`.** Clean only named scratch paths. Stage explicit paths.
- **Served comparison on a clean export:** `git archive HEAD | tar -x -C <dir>`, then in that directory run `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-20-animals-viewer-rc-manifest.json --out reviews/evidence/2026-12-21-ux-tidy-rc-manifest.json --check`. Expected: **"equal: 214 paths; added 0, changed 5, removed 0"**.
- **Expected on main.** Rerun only when a change touches them; these are the preview's figures, served from a local copy of the code.

| Suite | Expected |
|---|---|
| `me013-ux-tidy` | 122/0 |
| `signals-gw-ui` | 179/0; `BREAK=static-table-hidden` must fail, 144/35 |
| `signals-tiles-proof` | 550/0 |
| `moon-tiles-preview` | 192/0 |
| `sun-tiles-preview` | 173/0 |
| `skycraft-ui` | 88/0 |
| `animals-viewer` | **133/1** (A22 historical) |
| `moon-ux-rc-cache` | 38/0 |

  Animals, Tides and earlier suites are as in the Animals handover §8. `animals-viewer` was 134/0 before ME-013.

## 9. Limits, owner decisions and remaining work
**The status of every open item is in `docs/BACKLOG.md`.** Carried records, limits and branch custody are in `START-HERE.md` §6.
- **Standing context:** Chad's direction notes of 16 Dec, `reviews/2026-12-16-chad-direction-current-state-and-history-gpt.md` and `reviews/2026-12-16-signals-experience-direction-gpt.md`, with GPT's satellite worked example (`reviews/2026-12-16-signals-satellite-worked-example-DESIGN-PROPOSAL-gpt.md`), a design proposal only.
- **Untested, not passed (ME-014, deferred by Chad):** all device and browser checks for ME-013 and the earlier viewers. The list per page is in the backlog and in the ME-013 handover §9.
- **Animals suite 133/1:** a historical scope gate (A22); not a green suite.
- **Blocked or paused:** C1 public; Sun B (ME-003); Unified Workspace; Earth from Space (unreleased); Cape Town station (private, parked).
- **Raise only, don't act:**
  - the organic-soil version check **around 25 Dec** (records-only read; no automation);
  - ATAP **only after 15 Jan 2027**, drafted to Chad first.
- **Not authorised:** any backlog item or feature, data acquisition, provider contact, new accounts, Unified Workspace resumption, or hub, Worker, collector, model, settings or spending changes.

## 10. Next: HOLD
**Chad (22 Dec), verbatim:** "New thread: orient, check, report and HOLD. We will choose the next backlog item afterward."

The next thread reads in, establishes main, runs the bounded pin check, tests access, reports, and HOLDS. It does not propose that Sargassum or Mars HCl come first.

## 11. Opener
In the thread close-out reply, built from `docs/workflow/THREAD-OPENER-TEMPLATE.md` v1.3 with the final main.
