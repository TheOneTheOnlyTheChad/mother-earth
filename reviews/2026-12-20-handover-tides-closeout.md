# Mother Earth: handover after the Tides viewer close-out (20 Dec 2026)

**The Tides viewer is live and closed.**
- **What shipped:** an optional host on `tides.html` groups the released readout and explanation beside the scene (bands at ≤980, 981–1279 and ≥1280 px). `?design=full` is the released page and the fallback. Model, controls, keyboard, cross-section, reduced motion and pause, the untimed/not-a-prediction meaning, image dates and credits and the Mark Tobias dedication are unchanged.
- **Release:** Chad's Approve line on 20 Dec; merge `97a21ccb` of RC `9bde0f7c` (served candidate `2aa38ad9`).
- **Checks:** GPT's preview, RC and post-release reviews passed. Live 212/212 (Claude's pinned verifier, runs 2 and 3; GPT's fresh HTTPS audit).
- **Device smoke:** Chad explicitly deferred all of it into ME-014: real-phone touch and rotation, Safari, a screen reader, a physical wheel or trackpad and true browser zoom are **untested, not passed**.
- **Backlog:** `docs/BACKLOG.md` = GPT's 61,015 B master (refreshed after the close-out sync; top status none/HOLD), adopted unchanged. **No next task is selected.**
- **Branches:** 13 remote heads including main (8 retired 20 Dec after recovery checks).
- **Unchanged elsewhere:** Sun closed with B / IS☉IS blocked (ME-003); SIGNALS closed with C1 public blocked; Unified Workspace paused; hub 0.6.26.
- **Next thread:** read in, bounded checks, report, HOLD (§10).

20 Dec 2026 · Claude. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**.
- **Supersedes** `reviews/2026-12-20-handover-timeline-closeout.md`, which stays in Git as the Timeline reference; the Sun, Moon, SIGNALS, GloTEC, hub and organic-soil references it lists still apply.
- **Project copy:** `claude/HANDOVER-CURRENT.md`, replaced in place.
- **Close-out records:** `reviews/2026-12-20-tides-viewer-closeout.md` (feature and thread); `docs/concepts/TIDES-VIEWER-RC.md` §9 (release), §10 (close-out); evidence `reviews/evidence/2026-12-20-tides-closeout/`.

## 1. Roles and how Chad works
- **Chad** owns scope and approves production with his own "Approve: …" line naming the exact candidate commit and action.
- **Claude** implements, tests and prepares candidates; deploys only after approval; verifies live; keeps the records.
- **GPT** reviews independently from `~/Documents/ChatGPT/Mother Earth/` and keeps the master backlog there (`MOTHER-EARTH-BACKLOG.md`). Its suggested approval lines are never Chad's approval. Relay messages stay in chat.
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
  - Approve lines are recorded verbatim.
  - Stage explicit paths only. Running the swelldir suite rewrites a committed C4 screenshot.
  - List GPT's folder for a review of the exact head before acting on an Approve line or calling a review missing.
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

**Tools and surfaces checked this thread (20 Dec), as a guide to what to test:**
- **Repo:** attached with push. The git proxy refuses ref deletes (403): retire branches on GitHub's branches page in the browser pane. `gh api` works for Actions runs.
- **Mac bridge (`device_bash`, Linux, UTC):** connected `Documents--Mother Earth`, `ChatGPT--Mother Earth`, `Downloads` (**`~/mother-earth` not connected**). Delete probes in Mother Earth and Downloads passed after a batched grant; a probe in `_review/` passed again at close-out. `device_commit_files` writes only from `/mnt/user-data/outputs/` and refuses to overwrite a file this chat hasn't staged; large files go across in parts and are joined and hash-checked on the Mac.
- **Built-in browser pane:** signed in to GitHub; ran the pinned live verifier (fetch, sha check, `(0,eval)`, result stored on `window` and read afterwards; about 2 min per run) and the branch deletes (each row's `aria-labelledby` "Delete branch" button clicked from page JavaScript after checking the row name). Navigating the tab clears in-page results: save raw rows before navigating.
- **Workspace network:** allowlist; cannot reach `*.github.io` or `*.workers.dev`. Run local Playwright with the proxy variables unset.
- **Cloudflare:** not changed this thread. **Project tool:** read, search, write.

## 3. State and in-force evidence (current pins)
| | |
|---|---|
| Main | The close-out records commit after `fb814d7bd9c9dd56ece90bb6772f66371505cc34` (records only; the full final sha is in the close-out reply). Recheck with `git ls-remote`. |
| **Last page release** | **Tides viewer**: merge `97a21ccbbcb1d5ffd38025646db24f5609eebe4a` (parents `d8f0b4d8` and RC `9bde0f7cfcf1dfe5e95d9e0196842821c9d0fc00`; tree = RC tree; served candidate `2aa38ad9b6a636954595bec79a77d538f7115a78`). Pushed 20 Dec 09:09:42; Pages run `50594875833`, success 09:11:12. Approve line verbatim in `docs/concepts/TIDES-VIEWER-RC.md` §9. |
| **Manifest in force** | `reviews/evidence/2026-12-20-tides-viewer-rc-manifest.json`: **212 paths**, sha256 `3be9fa9d64d70cf27ff1462748227426715a6c12caa376a8f63cb0dba6df6b1a`. Base Timeline `670a11ea…9c11`; added 2 (`tides-viewer.js`, `tides-viewer.css`), changed 1 (`tides.html`), removed 0. |
| **Verifier in force** | `reviews/evidence/2026-12-20-tides-viewer-rc-live-verify.js`: 26,234 B, sha256 `2538411e7940ed9184074e4666d30652ec9d3975efc89596a6309d9f46d22267`.<br>• Claude: run 1 211/212 (transient CDN 503 on unchanged `assets/signals/seismic-modes/sur-lhz-20110311T1200-modes-R1.json`); **runs 2 and 3 212/212 with manifest_ok** (`reviews/evidence/2026-12-20-tides-viewer-rc/live-verify-after-release.json`; summaries and hashes kept, raw rows not preserved).<br>• GPT: fresh HTTPS audit of all 212 paths, 212/212, every row kept in his zip. |
| Page rollback | `git revert -m 1 97a21ccb` on a branch, released only on Chad's separate exact-candidate Approve line. The Timeline pins (`670a11ea…9c11`, `9239ce6b…f711`) then apply, at 210/210. Partial fallback without a code change: `tides.html?design=full`. |
| **Hub** | **0.6.26**, unchanged (`a9f1529e…b616`, Cloudflare version `1da9aeba`). No hub, Worker or model change this thread. |
| Timeline, Sun, Moon, SIGNALS viewers, GloTEC | Live and unchanged (see the earlier handovers). |
| **C1 (carried as blocked)** | Protected private preview `504a4ded` on `signals-c1-build` (`b1201089`). Untouched. Gates: the NOAA/NCEI answer (D4); the XRS byte-identity check, **due now**; a public RC; GPT's final public review; Chad's public Approve line. |
| **Sun B / IS☉IS (blocked, ME-003)** | `sun-isois-proto` `95115389` kept, untouched. |
| **Unified Workspace (paused)** | `uw-stage2a-proof` `8108fe39`, `uw-stage2d-earth` `38a7abeb` (pause checkpoint), `uw-stage2d-earth-draft` `b31991b2`. The proposal, Stage 2.b and 2.c tips are inside these (retired names, §7). |
| **Branches: 13 remote heads** | • `main`<br>• the seven parked: `animals-prep`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `sun-isois-proto`, `widths-preview-rc`<br>• `signals-c1-build`, `signals-c13-ui`<br>• `uw-stage2a-proof`, `uw-stage2d-earth`, `uw-stage2d-earth-draft`.<br>Retired 20 Dec after recovery checks: `tides-layout-assessment` `51aadd6e`, `tides-viewer-preview` `2aa38ad9`, `tides-viewer-rc` `9bde0f7c` (inside main); `signals-c1-assessment` `c20defa8` (in `signals-c1-build`), `signals-c13-assessment` `45bc9f0a` (in `signals-c13-ui`), `unified-workspace-proposal` `b0b73a45` (in `uw-stage2a-proof`), `uw-stage2b-moon` `739f456c` and `uw-stage2c-animals` `6db20a99` (in `uw-stage2d-earth`). Evidence `reviews/evidence/2026-12-20-tides-closeout/`; Mac bundle of the five older tips in `_preserved/2026-12-20-tides-closeout/`. |
| **Backlog** | `docs/BACKLOG.md` = GPT's master, 61,015 B, sha256 `d56b918a58a28111ee1db0f4c64ac9e673eb29f951a264202efbe41ef0721e40`, adopted unchanged 20 Dec after GPT's close-out sync (`reviews/2026-12-20-tides-closeout-sync-gpt.md`, PASS; only the top status paragraphs changed from the 61,432 B `0515aae6…4626` adopted at close-out). ME-014 carries all Tides device smoke untested. Nothing in it is selected. |
| Organic-soil source | Zenodo 22137130 v1.0.1 pinned; next planned check around 25 Dec. |

## 4. Tides viewer: what is live and what is not
- **Live files:** `tides-viewer.js` 2,568 B (`4529990b…b442`); `tides-viewer.css` 1,630 B (`0f8bdbf8…c887`); `tides.html` 24,132 B (`e906874e…71ac`; +742 B SRI bootstrap, key `?v=202612201000`). `tides.js`, `tides-model.js`, `tides.css` and `assets/tides/` unchanged.
- **Host contract:** `window.__tdv = {state, why, teardown}`; moves `#td-readout` and `#td-explain` whole into `.tdv-say` and back; scoped under `body.tides.tdv-on`; no timers, fetches or model calls. Fails closed to the released page (SRI, late or broken host).
- **Tools:** `phase1/tides-viewer.test.cjs` (A1–A18, 12 named breaks; 144/0); `phase1/tides-viewer-rc-cache.cjs` (18 scenarios, 63/0); `reviews/evidence/2026-12-20-tides-viewer-rc/verifier_local_run.cjs`.
- **Carried:** F5/F6 cross-section Moon label over the surface / clipped; F8 camera re-fit on resize; F9 no-3-D Camera group visible and focusable; F10 SVG `<title>` removed on first paint. No model or accessibility fix approved. `tides-nav`'s 448 carried failures not rerun. Container evidence is headless Chromium only; device smoke untested (ME-014).
- **Not approved:** any Tides model, imagery, accessibility or feature change; R7 (observed against predicted tide).

## 5. Reading order
1. Memory, then the Project's `preferences.md` memory file and past chats.
2. `START-HERE.md`: §2 live state; §5 direction; §6 carried records.
3. **`docs/BACKLOG.md`**: the single queue; nothing is selected.
4. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3 (`docs/HUB-DEPLOY-RULE.md` before any hub work).
5. This thread's records: this handover; `reviews/2026-12-20-tides-viewer-closeout.md`; `docs/concepts/TIDES-VIEWER-RC.md`, `TIDES-VIEWER-PREVIEW.md`, `TIDES-LAYOUT-ASSESSMENT.md` rev 2; GPT's `reviews/2026-12-20-tides-*-gpt.md`.
6. `docs/PROJECT-INDEX.md`; the top entries of `STATUS.md`.
7. Earlier references: the Timeline handover; the Sun programme handover; the Sun viewer, Moon viewer, SIGNALS tiles and GloTEC handovers; the hub 0.6.26 handover; the SIGNALS programme records.
8. Paused Unified Workspace, to orient only: `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md` and spec rev 3.
9. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`.

## 6. The lean Project
Ten documents, unchanged in number: core `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`; SIGNALS reference `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `…-CHECKLIST.md`, `…-MASTER-SPEC-REV1-2026-11-25.md`; paused Unified Workspace `claude/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md`, `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`. `claude/START-HERE.md`, `claude/PROJECT-INDEX.md` and `claude/HANDOVER-CURRENT.md` were replaced at this close-out. `docs/BACKLOG.md` is read from the repo or the Mac mirror.

## 7. Folders
- **Repo:** `TheOneTheOnlyTheChad/mother-earth` (Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth`: synced preserve-first to the final records head (result in the close-out reply).
  - `_review/`: the five Tides packets (166 files; 153 Git-identical) moved to `_to_delete/2026-12-20-tides-review-packets/`; the 13 unique metadata files kept in `_review/_retained-2026-12-20-tides/` (`SHA256SUMS-RETAINED`, 13/13 OK). Log: `reviews/evidence/2026-12-20-tides-closeout/mac-review-cleanup.md`.
  - `_preserved/2026-12-20-tides-closeout/retired-2026-12-20.bundle`: the five retired older tips (sha256 `ca74ec3c…eb7d`). Earlier bundles unchanged.
  - `_to_delete/` is Chad's to empty. **PRIVATE:** `_source-data/`; never commit or publish.
- **GPT's folder** `~/Documents/ChatGPT/Mother Earth/`: originals untouched.
- **Collector folder** `~/mother-earth`: holds KEYS.md. Never probe it.

## 8. Fresh-container setup and expected results
- Attach the repo and clone it (`git fetch --unshallow` if needed). Commit as `-c user.name=Claude -c user.email=noreply@anthropic.com`; push with `git -c push.negotiate=true push`.
- Playwright: `NODE_PATH=/opt/npm-tools/node_modules` (add `/home/claude/spike/node_modules` for the globe suites, after `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/ibm-plex-mono @fontsource/barlow-condensed` in `/home/claude/spike`); proxy variables unset. Cache harnesses need a self-signed certificate in `CERTS` and ports 8899 and 8443 free.
- **Never delete `/tmp/code-sign`.** Clean only named scratch paths. Stage explicit paths.
- **Served comparison on a clean export:** `git archive HEAD | tar -x -C <dir>`, then in that directory `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-19-timeline-tiles-rc-manifest.json --out reviews/evidence/2026-12-20-tides-viewer-rc-manifest.json --check`. Expected: "equal: 212 paths; added 2, changed 1, removed 0".
- **Expected on main** (rerun only when a change touches them): `tides-viewer` 144/0; `tides-viewer-rc-cache` 63/0; `tides-ui` 60/0; `tides-model` 42/0; other suites as in the Timeline handover §8.

## 9. Direction notes, exceptions, limits, owner decisions and remaining work
**The status of every open item is in `docs/BACKLOG.md`.** Carried records, limits and branch custody are in `START-HERE.md` §6.
- **Standing context:**
  - owner direction (16 Dec): `reviews/2026-12-16-chad-direction-current-state-and-history-gpt.md`;
  - SIGNALS experience direction and GPT's satellite worked example: `reviews/2026-12-16-*`.
  - Chad's intention: adapt the proven viewer pattern page by page, each its own decision.
- **Explicitly untested (deferred by Chad into ME-014):**
  - Tides: real-phone touch and rotation, Safari, a screen reader, a physical wheel or trackpad, true browser zoom.
  - Timeline: Safari, real-phone touch and rotation, VoiceOver or another screen reader, a physical wheel, true browser zoom.
  - Sun WP4: Safari, iPhone touch and rotation, VoiceOver, hardware GPU, power and memory.
  - Plus the cross-site real-phone, Safari and screen-reader checks.
- **Blocked or paused:** C1 public (gates §3); Sun B / IS☉IS (ME-003); Unified Workspace; Earth from Space (unreleased); Cape Town station (private, parked); the kept branches (§3).
- **Rechecks and dated items (raise, don't act):**
  - The NOAA GOES XRS re-release check is **due now**: a C1 gate that needs a separate instruction.
  - The organic-soil version check is due **around 25 Dec**: a records-only read, no schedule or automation.
  - ATAP only **after 15 Jan 2027**, drafted to Chad first.
- **Not authorised:** any backlog item or next feature; data acquisition or provider contact; the XRS recheck; Unified Workspace resumption; hub, Worker, collector, model or settings changes.

## 10. Next: nothing selected (HOLD)
**Chad (20 Dec), verbatim:** "Then HOLD—no next task selected."
The next thread reads in, establishes main, runs the bounded pin check, discovers and tests access, reports, and HOLDS for Chad's direction.

## 11. Opener
The opener is in the close-out reply, built from `docs/workflow/THREAD-OPENER-TEMPLATE.md` v1.3.
