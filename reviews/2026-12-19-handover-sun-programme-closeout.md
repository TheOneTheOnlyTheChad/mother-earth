# Mother Earth: handover after the Sun programme close-out (19 Dec 2026)

**The Sun programme is closed.** Sun globe pausing is live: `sunglobe.js` draws only while the globe can be seen, hides its canvas while paused and shows it again only after a frame drawn at its box's size. It was released on 19 Dec on Chad's Approve line (merge `4f4f797d`, RC `7e4e36ea`, served candidate `ef83ebe4`) after GPT's RC PASS. The live check passed 208/208. **GPT's post-release review: PASS, no rollback.** Chad explicitly deferred the device checks (WP4) into backlog ME-014, so Safari, iPhone and VoiceOver are **untested, not passed**. B / IS☉IS stays **blocked** as ME-003. **The single backlog is now `docs/BACKLOG.md`** (GPT's 53-item master, adopted 19 Dec). The Sun viewer, Moon viewer, SIGNALS viewer, GloTEC and hub 0.6.26 are unchanged. SIGNALS stays closed with C1 public carried as blocked, and Unified Workspace stays paused. **HOLD before the next tab.**

19 Dec 2026 · Claude. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**.
- **Supersedes** `reviews/2026-12-18-handover-sun-tiles-closeout.md` (stays in Git as the Sun viewer reference; Moon viewer, SIGNALS viewer, GloTEC, hub and organic-soil references as listed there).
- **Project copy:** `claude/HANDOVER-CURRENT.md`, replaced in place.
- **Close-out record:** `reviews/2026-12-19-sun-programme-closeout.md`; release record `docs/concepts/SUN-PAUSE-RC.md` (§7 release, §8 reviews and correction, §9 dispositions).

## 1. Roles and how Chad works
- **Chad** owns scope and approves production with his own "Approve: …" line naming the exact candidate commit and action.
- **Claude** implements, tests and prepares candidates; deploys only after approval; verifies live; keeps the records.
- **GPT** reviews independently from `~/Documents/ChatGPT/Mother Earth/` and keeps the master backlog there (`MOTHER-EARTH-BACKLOG.md`). Its suggested approval lines are never Chad's approval.
- **Rules and process:** `docs/WORKING-RULES.md` (§4 evidence principle); `docs/workflow/MOTHER-EARTH-WORKFLOW.md` **v1.3** with `THREAD-CLOSEOUT-TEMPLATE.md` and `THREAD-OPENER-TEMPLATE.md` v1.3; hub changes follow `docs/HUB-DEPLOY-RULE.md`.
- **Working with Chad:** call him "bro", bottom line first; SAST from a real clock reading; warn before anything long; tell him before any download and whenever he's needed at the Mac; name a standard or warning only with its source.
- **Process rules carried:** GPT files filed unchanged (sha256 against the Mac originals, and each evidence zip's own manifest checked); Approve lines recorded verbatim; stage explicit paths only (`phase1/signals-swelldir-ui.test.cjs` rewrites `reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/c4-r1-390.png`); bounded acquisitions run as one reviewed Terminal command Chad runs himself.
- **Lesson from this thread (new):** before acting on an Approve line, and before writing that a GPT review is missing, list GPT's folder for a review of the exact head. GPT's RC PASS was on the Mac six minutes before the merge, unread, and the release record first said it "was not returned" (corrected in `SUN-PAUSE-RC.md` §8).
- **Travel:** Chad is in Durban 7–27 Dec with the MacBook. No hub, Pi or travel work beyond what he approves. An absent or offline OpenSky/receiver feed while he is away is **expected, not a fault**; raise it only if it persists after he is home.

## 2. Access (Chad, verbatim)
Standing authorization:
> Access (mine, standing): you may use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare for this project, including creating, editing and deleting within the agreed scope. Production still needs my own "Approve: …" line naming the exact candidate commit; GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted.

Earlier wording, still standing (C4 thread, 11 Dec):
> hey bro starting a new thread for mother earth, you have explicit permission from me for github, cloudflare, any documents and folders you need on the mac and in the project files, this macbook is purely for mother earth there is nothing you cannot access on it, send approvals up front and then orientate and we can carry on

**Access setup first (Chad, 14 Dec, verbatim):**
> Access setup first: GitHub and Cloudflare will be open and signed in in your browser pane. Discover and test your available tools, browser pane and Chrome extension before assuming access is missing. Connect `~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads` and `~/mother-earth` with the read/write access needed for your role; leave GPT’s originals untouched. Proactively attach `TheOneTheOnlyTheChad/mother-earth` with read and push access, then verify with `ls-remote` and an up-to-date push dry run. Check Cloudflare access without changing anything. Request all genuinely missing session permissions together up front, including delete permission for Mother Earth and Downloads where needed. Reuse existing grants; report any actual refusal precisely. Never print secrets, probe unrelated folders or empty Trash. Access setup authorises no production release. Finish orientation, report your actual access and limits, then HOLD.

**Repository attachment (standing since 11 Dec):** attach `TheOneTheOnlyTheChad/mother-earth` with read and push at setup; verify with `git ls-remote` and `git push --dry-run`; don't ask Chad again; if blocked, report the rejection and the step needed. Attachment authorises no release.

**Folders and delete (standing):** probe **only** `~/Documents/Mother Earth` and `~/Downloads`; delete needs a per-session grant. Never probe GPT's folder or `~/mother-earth`. Never empty Trash. `_to_delete/` is Chad's.

**What this thread (18–19 Dec, Sun completion) had, as a guide to what to test:**
- **Mac bridge:** the four folders under `$HOME/mnt/` in `device_bash` (Linux, UTC) as `Documents--Mother Earth`, `ChatGPT--Mother Earth`, `Downloads`, `mother-earth`. **Delete grants lapse within a long session** (a later `rm` gave "Operation not permitted"): re-request once for the folder at cleanup time. `device_commit_files` **refuses to overwrite a mirror file this chat hasn't staged**: stage it first and pass its `mtimeMs` as `expectedMtimeMs`. For a many-file mirror sync, commit a tar and a hash list into a scratch folder in Downloads, extract and compare in `device_bash` (preserve-first), verify every hash, then delete the scratch folder.
- **Built-in browser pane:** signed in to GitHub and Cloudflare. **Live verifier:** fetch the pinned verifier from the site, check its sha256, run it unchanged with `(0,eval)`; the 208-path run takes about a minute and outlasts the tool's 45 s wait, so call the `computer` `wait` action until it ends, then run `1` to collect the result (don't rerun). **Branch deletion:** GitHub branches page with `?query=<name>`; the trash icons are clickable by screenshot coordinates (the `find` refs sit off-screen); the row then reads "Deleted now".
- **Chrome extension:** used once for a Gmail search (enquiry reply check); a stale tab ID needed a fresh standalone navigate. **Cloudflare:** read only (hub 0.6.26, version `1da9aeba`); no change.
- **Git proxy:** refuses ref deletes (403); pushes to main work. `gh run list -R TheOneTheOnlyTheChad/mother-earth` works for Pages status; the Pages builds API path is refused.
- **Workspace network:** allowlist; it cannot reach `*.github.io` or `*.workers.dev`; use the browser pane for live checks. Local Playwright harnesses that map hosts must run with the proxy variables unset (`env -u HTTPS_PROXY -u https_proxy -u HTTP_PROXY -u http_proxy …`).
- **Project tool:** read, search, write. Replacing a Project doc whose current text isn't in context is refused once with the text shown; repeat the write to replace it.

## 3. State and in-force evidence (current pins)
| | |
|---|---|
| Main | The close-out, backlog and handover records commits after `2845bca739009f9dc503d17593bd4e288a65f854` (records only; the full final sha is in the close-out reply). Recheck with `git ls-remote`. |
| **Last page release** | **Sun globe pausing**, merge `4f4f797d9ca37bd4b0cb9897055a1a28b97dab78` (parents `e3fc3b51` and RC `7e4e36ea991ad14067b0c7af1b51700b1016bad5`; served candidate `ef83ebe40aefbf1b6bbcb611c72cdce98e1a5b03`), 19 Dec 09:23:54, Pages run `50459538498` (09:25:10). Approve line verbatim in the merge message and `docs/concepts/SUN-PAUSE-RC.md`. |
| **Manifest in force** | `reviews/evidence/2026-12-19-sun-pause-rc-manifest.json`: **208 paths**, 34,179 B, sha256 `e7c2547e8b5376ad3e717ca13a7b56227451a7bc6002d5b0cfcd8ab202682927` (base Sun viewer `6800446f…bfff0c`; added 0, changed 2, removed 0). |
| **Verifier in force** | `reviews/evidence/2026-12-19-sun-pause-rc-live-verify.js`: 25,853 B, sha256 `b1f62851abc27118987b38f4d113a21982f312be9b2a699182b12a5b7315fd4a`. Claude: **208/208 with manifest_ok** (09:25:27–09:26:30, raw result `reviews/evidence/2026-12-19-sun-pause-rc/live-verify-after-release.json`). GPT: fresh 208-path HTTP audit 208/208 (09:44:25–09:47:24) and a desktop Chrome functional look. |
| Page rollback | `git revert -m 1 4f4f797d` on a branch, released only on Chad's Approve line; then the Sun viewer pins (`6800446f…bfff0c`, `76c58a2d…cb86`) apply, 208/208. The pause is additive to `sunglobe.js`. |
| **Hub** | **0.6.26** unchanged (`a9f1529e…b616`, Cloudflare version `1da9aeba`); rollback and settings as `reviews/2026-12-16-handover-hub-forest-wording-closeout.md` §3. No hub, Worker or settings change this thread. |
| Sun viewer, Moon viewer, SIGNALS viewer, GloTEC | Live and unchanged (`reviews/2026-12-18-handover-sun-tiles-closeout.md` §4 and the handovers it lists). |
| **C1 (carried as blocked)** | Protected private preview `504a4ded` on `signals-c1-build` (records head `b1201089`); Worker `mother-earth-c1-preview` behind Cloudflare Access; private R2. Untouched. Gates: NOAA/NCEI answer (D4); XRS byte-identity check **due now (on or after 18 Dec)**; public RC; GPT final public review; Chad's public Approve line. |
| Unified Workspace (paused) | `unified-workspace-proposal` `b0b73a45`, `uw-stage2a-proof` `8108fe39`, `uw-stage2b-moon` `739f456c`, `uw-stage2c-animals` `6db20a99`, `uw-stage2d-earth` `38a7abeb`, `uw-stage2d-earth-draft` `b31991b2`. Untouched. |
| `sun-isois-proto` | `95115389` (B / IS☉IS private prototype; ME-003, O3): kept, untouched. |
| Branches | **Nineteen**: `main`; O3's seven (including `sun-isois-proto`); O8's two C13; O9's two C1; the six Unified Workspace; and `sun-completion-assessment` `712ef375` (records only, an ancestor of main with 0 commits outside; **retirement is Chad's call**). `sun-pause-preview` and `sun-pause-rc` were retired 19 Dec about 10:00 after the ancestry recheck (O19; `reviews/evidence/2026-12-19-sun-programme-closeout/branches-after.txt`). |
| **Backlog** | `docs/BACKLOG.md`: GPT's master filed unchanged at `96ca056d` (`f9e64814…0bf3`), then Sun close-out reconciled (now `ac52d399…a1ef`, 51,540 B). Old bodies in `docs/archive/backlog-2026-12-19/` with redirects. GPT synchronizes his copy from the reported head. |
| Organic-soil source | Zenodo 22137130 v1.0.1 pinned; next planned check around 25 Dec. |

## 4. Sun globe pausing: what is live and what is not
- **Live:** `sunglobe.js` 33,594 B (+1,449 B, within Chad's accepted +1,450 B; **1 B spare**), loaded at `sunglobe.js?v=202612191300`; `sun.html` changes only that key (17,531 B, +0 B).
  - **Eligibility:** page visible and, where IntersectionObserver exists, the globe in view with a box. Without IntersectionObserver, page visibility only (as released before).
  - **Paused:** `pauseAnimation()`, canvas hidden, a generation counter retires older waits.
  - **Return:** the Recent picture's age is checked first (`tick()`), then size, then drawing; the canvas is shown only after a frame drawn at its box's size. After 80 failed sizing frames it stops drawing and reads "The globe could not be sized."
  - **Kept:** the Recent prefetch (E3), `SunGlobe._probe()` (E5).
- **Tools:**
  - `phase1/sun-pause-preview.test.cjs`: 46 checks (viewer, full page, expiry with clock, late start, fallbacks, size/draw guard, no-IO); `BREAK=` modes (11).
  - `phase1/sun-pause-cache.cjs`: real HTTP cache, scenarios A–F and N; `node phase1/sun-pause-cache.cjs <main export> <neg export> <candidate export>`.
  - `phase1/skycraft-ui.test.cjs` (WP2 harness repair): 88/0.
  - Release tooling: `phase1/signals/release_manifest.mjs`; `reviews/evidence/2026-12-19-sun-pause-rc/verifier_local_run.cjs`.
- **Not approved:** Moon idle pausing (separate decision); any B / IS☉IS work; collapsing the long globe notes on phones; any new data, source, provider contact or acquisition.
- **Limits:** START-HERE §6.3e (and §6.3d for the viewer).

## 5. Reading order
1. Memory, then the Project's `preferences.md` memory file and past chats.
2. `START-HERE.md`: §2 live state; §5 direction and next action; §6 (pointer to the backlog, carried records); limits §6.3e Sun pausing, §6.3d Sun viewer, §6.3c Moon viewer, §6.3b SIGNALS viewer, §6.3a GloTEC.
3. **`docs/BACKLOG.md`**: the single queue (ME IDs; old R/SPEC/S/C/T IDs as aliases). Nothing in it is selected.
4. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3; `docs/HUB-DEPLOY-RULE.md` before any hub work.
5. This thread's records: this handover; the close-out `reviews/2026-12-19-sun-programme-closeout.md`; `docs/concepts/SUN-PAUSE-RC.md`; `docs/concepts/SUN-PAUSE-PREVIEW.md`; `docs/concepts/SUN-COMPLETION-ASSESSMENT.md` rev 2 (§8, Chad's E1–E8); `docs/concepts/SUN-CHECKLIST.md` rev 6; GPT's reviews `reviews/2026-12-19-sun-pause-*-gpt.md` and `reviews/2026-12-19-sun-completion-assessment-rev2-recheck-gpt.md`.
6. `docs/PROJECT-INDEX.md`; the top entries of `STATUS.md`.
7. Earlier references: Sun viewer, Moon viewer, SIGNALS tiles and GloTEC handovers; hub 0.6.26 handover; SIGNALS programme handover and close-out, plan rev 2.08, checklist rev 205, master spec.
8. Paused Unified Workspace, to orient only: `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`, the spec rev 3.
9. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`.

## 6. The lean Project
Ten documents, unchanged in number:
- core: `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`;
- SIGNALS reference: `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `…-CHECKLIST.md`, `…-MASTER-SPEC-REV1-2026-11-25.md` (kept while C1 public is tracked);
- paused Unified Workspace: `claude/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md`, `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`.

`claude/START-HERE.md`, `claude/PROJECT-INDEX.md` and `claude/HANDOVER-CURRENT.md` were replaced at this close-out. `docs/BACKLOG.md` is not in the Project (read it from the repo or the Mac mirror).

## 7. Folders
- **Repo:** `TheOneTheOnlyTheChad/mother-earth` (Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth` mirrors **main**: the 109 files changed since `e3fc3b51` were synced at this close-out (100 new, 9 updated, none preserved, all hashes verified); the later START-HERE, PROJECT-INDEX and handover edits too.
  - `_review/`: this thread's six packets (two completion assessment, three pause preview, one RC) are tidied: 15 Git-identical files deleted (155,106 B); 37 unique files kept in `_review/_retained-2026-12-19-sun-pause/` (`SHA256SUMS-RETAINED`, 37/37 OK; log `reviews/evidence/2026-12-19-sun-programme-closeout/mac-review-cleanup.md`). Kept on purpose: the older Sun packets, SIGNALS and Unified Workspace packets and the earlier `_retained-*`.
  - `_preserved/`: the Sun viewer, Moon viewer and SIGNALS tiles branch bundles as before (no bundle was needed this thread: the retired branches are inside main).
  - **PRIVATE:** `_source-data/`. Never commit or publish.
  - `_to_delete/` (top level) is Chad's to empty.
- **Downloads:** the temporary sync folder was deleted; nothing of this thread's left there.
- **GPT's folder** `~/Documents/ChatGPT/Mother Earth/`: originals untouched (also holds GPT's new spec drafts, e.g. Radio Silence and Earth Through Time, not filed: they are GPT's intake).
- **Collector folder:** `~/mother-earth` (KEYS.md). Never probe it.

## 8. Fresh-container setup and expected results
- **Setup:** attach the repo, clone, `git fetch --unshallow` before any bundle; commit as `-c user.name=Claude -c user.email=noreply@anthropic.com`; push with `git -c push.negotiate=true push`. `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules` for Playwright (browsers in `/opt/pw-browsers`); `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/ibm-plex-mono @fontsource/barlow-condensed` in `/home/claude/spike`. The cache harnesses need a self-signed cert in `/tmp/certs` (`k.pem`, `c.pem`) and port 8899 free. Full-page suites: `PORT=8902 node reviews/evidence/2026-12-18-sun-tiles-preview/fullpage-server.cjs`.
- **Never delete `/tmp/code-sign`.** Clean only named scratch paths. Stage explicit paths.
- **Served comparison on a clean export:** `git archive HEAD | tar -x -C <dir>`, then in it `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-18-sun-tiles-rc-manifest.json --out reviews/evidence/2026-12-19-sun-pause-rc-manifest.json --candidate ef83ebe40aefbf1b6bbcb611c72cdce98e1a5b03 --check` → "equal: 208 paths; added 0, changed 2, removed 0".
- **Expected results on main** (rerun only when a change touches them): `sun-pause-preview` 46/0; `sun-pause-cache` 17/0; `skycraft-ui` 88/0; `sun-tiles-preview` 173/0; `wispr-still-ui` 22/0; `sun-globe` 103/0, `sun-reference-ui` 120/0, `parker-data-ui` 52/0 (full page, via the full-page server: the default URL gives 102/1 and a crash on old main too); other suites as the Sun viewer handover §8. Carried: the no-IO late-start sizing delay (~4 s in full-order runs, also on old main; the suite's bound is 10 s); the `no-draw-wait` break is not caught.

## 9. Direction notes, exceptions, limits, owner decisions and remaining work
**Status of every open item: `docs/BACKLOG.md`.** Carried records, limits and branch custody: `START-HERE.md` §6.
- **Owner direction (Chad, 16 Dec; standing context, authorises no work):** `reviews/2026-12-16-chad-direction-current-state-and-history-gpt.md`.
- **SIGNALS experience direction (Chad, 16 Dec):** `reviews/2026-12-16-signals-experience-direction-gpt.md`; GPT's satellite worked example (`reviews/2026-12-16-signals-satellite-worked-example-DESIGN-PROPOSAL-gpt.md`). Chad's recorded intention: adapt the proven pattern page by page, each its own decision.
- **Sun (closed):** ME-001 closed; B / IS☉IS ME-003 blocked (prototype, private assets and all gates kept; a reply prompts Chad's decision, no restart); WP4 device checks in ME-014 (untested); scientific qualifications carried (A/C limits; the ~0.85° SPDF difference with reconciliation unverified and no empirical correction); S14b's dated history kept.
- **Limits:** START-HERE §6.3e, §6.3d, §6.3c, §6.3b, §6.3a.
- **Owner decisions:** O1, O2, O3, O5, O6, O7, O8, O9, O14; and `sun-completion-assessment` retirement.
- **Rechecks and dated items (raise, don't act):**
  - NOAA GOES XRS re-release, **due now (on or after 18 Dec 2026)**: a C1 gate needing a separate instruction.
  - Organic-soil version check **around 25 Dec** (records-only read; no new schedule or automation).
  - ATAP only **after 15 Jan 2027**, drafted to Chad first.
- **Not authorised:** the next tab or any backlog item; B / IS☉IS work, data acquisition or provider contact; the XRS recheck; Moon idle pausing; R12; Unified Workspace resumption; any C1 public step without its gates; hub, Worker, collector or settings changes.

## 10. Next agreed action
- **Chad (19 Dec): "Return the exact records head for synchronization, then HOLD before the next tab."**
- GPT synchronizes the master backlog from the reported head.
- The next thread **sets up access first** (§2), reads in, checks main by `git ls-remote` and the in-force pins (manifest `e7c2547e…2927`, 208 paths; verifier `b1f62851…fd4a`), reports its access and limits, and **holds for Chad's choice of the next tab**.

## 11. Opener
In the close-out reply, built from `docs/workflow/THREAD-OPENER-TEMPLATE.md` v1.3.
