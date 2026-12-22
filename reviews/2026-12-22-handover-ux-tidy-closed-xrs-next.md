# Mother Earth: handover after the ME-013 UX tidy close-out; NOAA XRS recheck next (22 Dec 2026)

**The bounded ME-013 UX tidy is live and closed. The next intended task is the bounded NOAA XRS recheck (ME-004), not started.**
- **What shipped (five served files):**
  - `animals.html`: the archive paragraph corrected and "Back to Earth now";
  - `moon.html`: "Back to Earth now", plus the Moon viewer stylesheet key `?v=202612211300` and its fingerprint;
  - `moon-tiles.css`: phone reading order at ≤899 px, with the globe before the longer text and DOM order unchanged;
  - `sun.html`: "Back to Earth now";
  - `signals.html`: the GW event summary starts closed, with all 8 rows kept.
- **Release:** Chad's Approve line on 22 Dec. Merge `5f84b953` of RC `36a92e72` (served candidate `afe837bc`; merge tree = RC tree); Pages run `50979332629`, success 07:17:42 SAST.
- **Checks:** GPT's assessment, preview, exact-RC and post-release reviews passed, and his close-out sync passed (22 Dec). Live 214/214: Claude's pinned verifier at 07:18:05–07:19:09, then 214/214 again at 07:23:50–07:24:58 (summary only). GPT ran a bounded native-Chrome check at 07:43:25–07:44:36.
- **Device smoke:** Chad explicitly deferred all of it into ME-014. Real-phone touch and rotation, Safari, Firefox, screen readers, physical wheel/trackpad and true browser zoom are **untested, not passed**.
- **Backlog:** `docs/BACKLOG.md` is GPT's master, 64,425 B (`b08b0023…c0a`), adopted unchanged. The bounded UX release is closed; broader ME-013 usability ideas stay open and unselected.
- **Branches:** 13 remote heads including main. The three UX branches were retired 22 Dec after recovery checks.
- **Unchanged elsewhere:**
  - the Animals, Tides, Timeline, Sun, Moon and SIGNALS viewers, and GloTEC, all live;
  - Sun closed, with B / IS☉IS blocked (ME-003);
  - SIGNALS closed, with C1 public carried as blocked;
  - Unified Workspace paused;
  - hub 0.6.26.
- **Next thread:** read in, bounded checks, report, HOLD (§10).

22 Dec 2026 · Claude. Times are SAST clock readings. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**.
- **Supersedes** `reviews/2026-12-20-handover-animals-closeout.md`, which stays in Git as the Animals reference. The Tides, Timeline, Sun, Moon, SIGNALS, GloTEC, hub and organic-soil references it lists still apply.
- **Project copy:** `claude/HANDOVER-CURRENT.md`, replaced in place with this file.
- **Close-out records:**
  - `reviews/2026-12-22-ux-tidy-closeout.md` (bounded release);
  - `reviews/2026-12-22-thread-closeout-ux-tidy.md` (this thread);
  - `docs/concepts/UX-TIDY-RC.md` §9 (release) and §10 (close-out);
  - evidence `reviews/evidence/2026-12-22-ux-tidy-closeout/` and `reviews/evidence/2026-12-22-ux-tidy-release/`.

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

**Tools and surfaces checked in this thread (20–22 Dec), as a guide to what to test (prior grants are not proof for a new session):**
- **Repo:** attached with push; `ls-remote` and a push dry run passed. The git and API proxy refuse ref deletes (`git push --delete`, `gh api -X DELETE`: 403), so retire branches on GitHub's branches page in the browser pane. `gh run list/view` works for Pages runs.
- **Mac bridge (`device_bash`, Linux, UTC):** no folder was connected at the start.
  - One batched grant connected `Documents--Mother Earth`, `ChatGPT--Mother Earth` and `Downloads`. **`~/mother-earth` was not connected** and never probed.
  - Delete needed a per-session grant at read-in. **It lapsed** before this wrap-up and was re-granted once (22 Dec 08:35 SAST). Probes were removed after the grant.
  - `device_commit_files` writes only from `/mnt/user-data/outputs/` and won't overwrite an unstaged file, so mirror syncs go as a tar into a Downloads scratch folder, are hash-checked, then copied. `device_stage_files` brings Mac files into the container.
- **Built-in browser pane:** signed in to GitHub (profile settings loaded) and to Cloudflare (Workers & Pages loaded).
  - The pinned live verifier ran there: fetch with `no-store`, sha check, `(0,eval)`, result stored on `window`, polled in 10 s steps because `javascript_tool` times out at 45 s.
  - **A blob download from the pane does not save** (it raises a save dialog). Rebuild a report from the pinned rows and check its hash against the in-page hash, and state that provenance.
- **Chrome extension:** one browser connected ("Browser 1", macOS). It opened, loaded and closed a tab in its own group.
- **Cloudflare connector:** read-only `workers_list` works. It reports itself deprecated in favour of Cloudflare's API MCP server. Nothing changed.
- **Workspace network:** allowlist; cannot reach `*.github.io` or `*.workers.dev`. Run local Playwright with the proxy variables unset.
- **Project tool:** read, search, write. A `local_path` write over an unseen doc is refused until its current text has been read.

## 3. State and in-force evidence (current pins)
| | |
|---|---|
| Main | The thread close-out records commit after `b530d13ea5e565879a834a2e7d1a79cb5112b31a` (records only; the full final sha is in the close-out reply). Recheck with `git ls-remote`. |
| **Last page release** | **ME-013 UX tidy**: merge `5f84b953a2e81194ce68f074061cf482a1a7cca7`. Parents `fca4195c` and RC `36a92e72b5086e968fd7c4cb7fced3b1e80aac3b`; tree = RC tree; served candidate `afe837bc7fe8b45e22d0b3b18e48ba74ac507676`. Pushed 22 Dec 07:15:49; Pages run `50979332629`, success 07:17:42. Approve line and device deferral verbatim in `docs/concepts/UX-TIDY-RC.md` §9. |
| **Manifest in force** | `reviews/evidence/2026-12-21-ux-tidy-rc-manifest.json`: **214 paths**, 35,351 B, sha256 **`f2ab5275f6456b13d449b464745f8ed13d087bdbc75de8341cae704cb3076cc5`**. Base Animals `3b851644…4c68`; added 0, changed 5 (`animals.html`, `moon.html`, `moon-tiles.css`, `sun.html`, `signals.html`), removed 0. |
| **Verifier in force** | `reviews/evidence/2026-12-21-ux-tidy-rc-live-verify.js`: 26,414 B, sha256 **`7286553523e8058b2df247f0e7a219fbcac09811d874117cdb73932d5230eba7`**. |
| **Live evidence and its provenance** | **Claude, 07:18:05–07:19:09:** 214/214, `manifest_ok` true, every status 200, in-page report hash `4d6e38f2…9049`. The retained `reviews/evidence/2026-12-22-ux-tidy-release/live-verify-report.json` is a **reconstruction** from the pinned rows and page-read metadata with an equal hash, **not a direct export**.<br>**Claude, 07:23:50–07:24:58 (after the records commit):** 214/214, **summary only**.<br>**GPT, native desktop Chrome, 07:43:25–07:44:36:** a **bounded** check of the changed pages and Moon `?design=full`. Not exhaustive regression, device, Safari/Firefox, screen-reader, contrast, performance or power testing. |
| Page rollback | `git revert -m 1 5f84b953` on a branch, released only on Chad's separate exact-candidate Approve line. The Animals pins (`reviews/evidence/2026-12-20-animals-viewer-rc-manifest.json` `3b8516442604d370636dd24cb58a38a9b788fadafe2af899837c36b87f674c68`; verifier `5da628ca4b2399bc9d39aa14cd69ef212f2eff93ca025a02b98d0998b6a87f2d`) then apply, at 214/214. |
| **Hub** | **0.6.26**, unchanged (`a9f1529e…b616`, Cloudflare version `1da9aeba`). No hub, Worker, collector or model change this thread. |
| Animals, Tides, Timeline, Sun, Moon, SIGNALS viewers, GloTEC | Live. Unchanged apart from the five ME-013 files. |
| **C1 (carried as blocked)** | Protected private preview `504a4ded` on `signals-c1-build` (`b1201089`), untouched. Gates: the NOAA/NCEI answer (D4); **the XRS byte-identity check (due; the next intended task, §10)**; a public RC; GPT's final public review; Chad's public Approve line. |
| **Sun B / IS☉IS (blocked, ME-003)** | `sun-isois-proto` `95115389`, kept and untouched. |
| **Unified Workspace (paused)** | `uw-stage2a-proof` `8108fe39`, `uw-stage2d-earth` `38a7abeb` (pause checkpoint), `uw-stage2d-earth-draft` `b31991b2`. |
| **Branches: 13 remote heads** | • `main`<br>• the seven kept: `animals-prep` `3760549f`, `cape-town-public-proposal` `3608a5c6`, `cape-town-station-rc` `8012a0fb`, `earth-from-space-fixtures-rc` `94576229`, `earth-from-space-rc` `e9242a4a`, `sun-isois-proto` `95115389`, `widths-preview-rc` `2b20b0ae`<br>• `signals-c1-build` `b1201089`, `signals-c13-ui` `4ede7af4`<br>• `uw-stage2a-proof`, `uw-stage2d-earth`, `uw-stage2d-earth-draft`.<br>Retired 22 Dec 07:50–07:51 after recovery checks, all inside main: `ux-tidy-assessment` `86496831`, `ux-tidy-preview` `afe837bc`, `ux-tidy-rc` `36a92e72`. Evidence `reviews/evidence/2026-12-22-ux-tidy-closeout/`. |
| **Backlog** | `docs/BACKLOG.md` is GPT's master, 64,425 B, sha256 `b08b0023e9dad6f843166734c527e893cc12f6965061b630a5c0181334d2fc0a`, adopted unchanged 22 Dec. Only current-work, ME-013 and ME-018 changed from the preceding master. ME-014 carries all deferred device checks untested. Nothing in it is selected. |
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
5. This thread's records:
   - this handover;
   - `reviews/2026-12-22-thread-closeout-ux-tidy.md`;
   - `reviews/2026-12-22-ux-tidy-closeout.md`;
   - `docs/concepts/UX-TIDY-RC.md`, `UX-TIDY-PREVIEW.md` and `UX-TIDY-ASSESSMENT.md` rev 1.1;
   - GPT's `reviews/2026-12-2[12]-*ux*-gpt.md`;
   - the independent audit `reviews/evidence/2026-12-21-live-ux-audit/`.
6. **For the XRS recheck, before any work:**
   - `START-HERE.md` §6.2 (C1 row: the XRS byte-identity gate, 346,913 B, sha256, changed-content control) and §6.3 (rechecks, X15);
   - the C1 records on `signals-c1-build` (read-only);
   - REGISTER's NOAA GOES entries.
7. `docs/PROJECT-INDEX.md`; the top entries of `STATUS.md`.
8. Earlier references:
   - the Animals handover `reviews/2026-12-20-handover-animals-closeout.md`;
   - the Tides and Timeline handovers;
   - the Sun programme handover;
   - the Sun viewer, Moon viewer, SIGNALS tiles and GloTEC handovers;
   - the hub 0.6.26 handover;
   - the SIGNALS programme records.
9. Paused Unified Workspace, to orient only: `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md` and spec rev 3.
10. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`.

## 6. The lean Project
- **Ten documents, unchanged in number:**
  - core: `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`;
  - SIGNALS reference: `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `…-CHECKLIST.md`, `…-MASTER-SPEC-REV1-2026-11-25.md`;
  - paused Unified Workspace: `claude/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md`, `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`.
- `claude/START-HERE.md`, `claude/PROJECT-INDEX.md` and `claude/HANDOVER-CURRENT.md` (now this full handover) were replaced at this close-out.
- `docs/BACKLOG.md` is read from the repo or the Mac mirror.

## 7. Folders
- **Repo:** `TheOneTheOnlyTheChad/mother-earth` (Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth`: synced preserve-first to the final records head (result in the close-out reply).
  - `_review/`: the UX packets (8 items, 12,124 KB) were moved to `_to_delete/2026-12-22-ux-tidy-review-packets/`. The one unique file (`served-delta-vs-main-fca4195.diff`) and the inventory are kept in `_review/_retained-2026-12-22-ux-tidy/`. Log: `reviews/evidence/2026-12-22-ux-tidy-closeout/mac-review-cleanup.md`.
  - `_preserved/`: unchanged (all retired tips are inside main).
  - `_to_delete/` is Chad's to empty. **PRIVATE:** `_source-data/`; never commit or publish. `KEYS.md` sits in the mirror's root and in `~/mother-earth`: never read, printed or synced.
- **GPT's folder** `~/Documents/ChatGPT/Mother Earth/`: originals untouched.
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

## 9. Direction notes, exceptions, limits, owner decisions and remaining work
**The status of every open item is in `docs/BACKLOG.md`.** Carried records, limits and branch custody are in `START-HERE.md` §6.
- **Standing context:**
  - owner direction (16 Dec): `reviews/2026-12-16-chad-direction-current-state-and-history-gpt.md`;
  - SIGNALS experience direction and GPT's satellite worked example: `reviews/2026-12-16-*`;
  - Chad's intention: adapt the proven viewer pattern page by page, each its own decision.
- **Explicitly untested (deferred by Chad into ME-014):**
  - ME-013 (22 Dec): real-phone touch and rotation, Safari, Firefox, screen readers, physical wheel/trackpad, true browser zoom.
  - Animals: real-phone touch and rotation, Safari/Firefox, a screen reader, a physical wheel or trackpad, true browser zoom.
  - Tides: real-phone touch and rotation, Safari, a screen reader, a physical wheel or trackpad, true browser zoom.
  - Timeline: Safari, real-phone touch and rotation, VoiceOver or another screen reader, a physical wheel, true browser zoom.
  - Sun WP4: Safari, iPhone touch and rotation, VoiceOver, hardware GPU, power and memory.
  - Plus the cross-site real-phone, Safari and screen-reader checks.
- **Blocked or paused:**
  - C1 public (gates §3);
  - Sun B / IS☉IS (ME-003);
  - Unified Workspace;
  - Earth from Space (unreleased);
  - Cape Town station (private, parked);
  - the kept branches (§3).
- **Feed health stays separate:** the Fires "unavailable" observation from the live audit is a correct state, not a demonstrated regression. Any check is a separately selected read-only item (ME-015/ME-016).
- **Dated items (raise, don't act):**
  - **The NOAA XRS recheck is due.** It is the next intended task, and Chad gives the go.
  - The organic-soil version check is due **around 25 Dec**: a records-only read, no schedule or automation.
  - ATAP only **after 15 Jan 2027**, drafted to Chad first.
- **Not authorised:**
  - any backlog item or feature;
  - data acquisition or provider contact;
  - starting the XRS recheck before Chad's go;
  - Unified Workspace resumption;
  - hub, Worker, collector, model, settings or spending changes.

## 10. Next: the bounded NOAA XRS recheck (ME-004), on Chad's go only (HOLD)
**Chad (22 Dec), verbatim:** "The new thread should read in, check, report and HOLD. Its intended next task is the bounded NOAA XRS recheck, still unstarted—not an email or C1 public clearance."

- The next thread reads in, establishes main, runs the bounded pin check, discovers and tests access, reports, and HOLDS for Chad's go.
- When he says go, the XRS recheck is a **source check only**:
  - read the prior source-byte, time and product gates first (§5 item 6);
  - compare against the recorded bytes and sha256 with the changed-content control;
  - report.
- **What it is not:**
  - not an email;
  - not provider contact;
  - not a NOAA permission answer, which stays the separate D4 gate;
  - not C1 public clearance.

## 11. Opener
The opener is in the thread close-out reply, built from `docs/workflow/THREAD-OPENER-TEMPLATE.md` v1.3 with the final records head.
