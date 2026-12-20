# Mother Earth: handover after the Animals viewer close-out (20 Dec 2026)

**The Animals viewer is live and closed.**
- **What shipped:** an optional host on `animals.html`. Six tiles (four journeys, the corridor, the penguin census) choose what an inspector shows beside the globe; the study text moves into one reading view; live regions, status line and replay bar keep working; released nodes are moved whole and restored on retirement. `?design=full` is the released page and the fallback. Journeys, corridor, census, assessment card, sources and the NASA backdrop are unchanged.
- **Release:** Chad's Approve line on 20 Dec; merge `b31b86b7` of RC `28944962` (served candidate `7290e919`).
- **Checks:** GPT's assessment (rev 3), preview (rev 2), exact-RC and post-release reviews passed. Live 214/214 (Claude's pinned verifier; GPT audited the retained rows and ran a native Chrome functional smoke).
- **Device smoke:** Chad explicitly deferred all of it into ME-014: real-phone touch and rotation, Safari/Firefox, a screen reader, a physical wheel or trackpad and true browser zoom are **untested, not passed**.
- **Backlog:** `docs/BACKLOG.md` = GPT's 62,266 B master (`a29a0d1a…04fb`), adopted unchanged. **No next task is selected.**
- **Branches:** 13 remote heads including main (the three Animals branches retired 20 Dec after recovery checks).
- **Unchanged elsewhere:** Tides, Timeline, Sun, Moon and SIGNALS viewers live; Sun closed with B / IS☉IS blocked (ME-003); SIGNALS closed with C1 public blocked; Unified Workspace paused; hub 0.6.26.
- **Next thread:** read in, bounded checks, report, HOLD (§10).

20 Dec 2026 · Claude. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**.
- **Supersedes** `reviews/2026-12-20-handover-tides-closeout.md`, which stays in Git as the Tides reference; the Timeline, Sun, Moon, SIGNALS, GloTEC, hub and organic-soil references it lists still apply.
- **Project copy:** `claude/HANDOVER-CURRENT.md`, replaced in place.
- **Close-out records:** `reviews/2026-12-20-animals-viewer-closeout.md` (feature and thread); `docs/concepts/ANIMALS-VIEWER-RC.md` §9 (release), §10 (close-out); evidence `reviews/evidence/2026-12-20-animals-closeout/`.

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
  - Keep a live verifier's whole report (rows included) before the tab navigates, and say plainly how any retained copy was produced (GPT's provenance qualification, 20 Dec).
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

**Tools and surfaces checked in the Animals thread (20 Dec), as a guide to what to test:**
- **Repo:** attached with push. The git proxy refuses ref deletes (403): retire branches on GitHub's branches page in the browser pane. `gh api` works for Actions runs.
- **Mac bridge (`device_bash`, Linux, UTC):** connected `Documents--Mother Earth`, `ChatGPT--Mother Earth`, `Downloads` (**`~/mother-earth` not connected**). Delete probes in Mother Earth and Downloads passed after a per-session grant at read-in; close-out cleanup used moves only. `device_commit_files` writes only from `/mnt/user-data/outputs/` and refuses to overwrite a file this chat hasn't staged; large files go across in parts and are joined and hash-checked on the Mac.
- **Built-in browser pane:** signed in to GitHub; ran the pinned live verifier (fetch, sha check, `(0,eval)`, result stored on `window` and read afterwards; about 2 min per run) and the branch deletes (search the branches page for the exact name, check it is the only row, then click that row's `aria-labelledby` "Delete branch" button from page JavaScript; the pane is narrow, so the button is off-screen for a coordinate click). Navigating the tab clears in-page results: read the whole report out (and record its hash) before navigating.
- **Workspace network:** allowlist; cannot reach `*.github.io` or `*.workers.dev`. Run local Playwright with the proxy variables unset.
- **Cloudflare:** not changed this thread. **Project tool:** read, search, write.

## 3. State and in-force evidence (current pins)
| | |
|---|---|
| Main | The Animals close-out records commit after `6d1d495eddafcc481904d08df3bfc4c7bcf4d5c1` (records only; the full final sha is in the close-out reply). Recheck with `git ls-remote`. |
| **Last page release** | **Animals viewer**: merge `b31b86b7244fa605b5d697ca9da1d25e448818d6` (parents `00b9c778` and RC `289449623b4eb2233d18163d241ed58d58690d62`; tree = RC tree; served candidate `7290e91935e1b90cc2d00c128a44780e4d78c1b0`). Pushed 20 Dec 16:45:55; Pages run `50639362191`, success 16:47:39. Approve line verbatim in `docs/concepts/ANIMALS-VIEWER-RC.md` §9. |
| **Manifest in force** | `reviews/evidence/2026-12-20-animals-viewer-rc-manifest.json`: **214 paths**, sha256 `3b8516442604d370636dd24cb58a38a9b788fadafe2af899837c36b87f674c68`. Base Tides `3be9fa9d…6b1a`; added 2 (`animals-viewer.js`, `animals-viewer.css`), changed 1 (`animals.html`), removed 0. |
| **Verifier in force** | `reviews/evidence/2026-12-20-animals-viewer-rc-live-verify.js`: 26,428 B, sha256 `5da628ca4b2399bc9d39aa14cd69ef212f2eff93ca025a02b98d0998b6a87f2d`.<br>• Claude: one run, 16:48:06–16:49:21, **214/214 with manifest_ok**, every status 200; report `48a54511…e507` (in page); retained `live-verify-report-raw.json` rebuilt from the pinned rows plus run metadata with an equal hash (GPT: keep that provenance stated; not an independently captured export).<br>• GPT: audit of the retained rows against the manifest; native Chrome functional smoke 16:57–16:58 (tiles, zebra replay, `?design=full`). |
| Page rollback | `git revert -m 1 b31b86b7` on a branch, released only on Chad's separate exact-candidate Approve line. The Tides pins (`3be9fa9d…6b1a`, `2538411e…2267`) then apply, at 212/212. Partial fallback without a code change: `animals.html?design=full`. |
| **Hub** | **0.6.26**, unchanged (`a9f1529e…b616`, Cloudflare version `1da9aeba`). No hub, Worker or model change this thread. |
| Tides, Timeline, Sun, Moon, SIGNALS viewers, GloTEC | Live and unchanged (see the earlier handovers). |
| **C1 (carried as blocked)** | Protected private preview `504a4ded` on `signals-c1-build` (`b1201089`). Untouched. Gates: the NOAA/NCEI answer (D4); the XRS byte-identity check, **due now**; a public RC; GPT's final public review; Chad's public Approve line. |
| **Sun B / IS☉IS (blocked, ME-003)** | `sun-isois-proto` `95115389` kept, untouched. |
| **Unified Workspace (paused)** | `uw-stage2a-proof` `8108fe39`, `uw-stage2d-earth` `38a7abeb` (pause checkpoint), `uw-stage2d-earth-draft` `b31991b2`. |
| **Branches: 13 remote heads** | • `main`<br>• the seven parked: `animals-prep`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `sun-isois-proto`, `widths-preview-rc`<br>• `signals-c1-build`, `signals-c13-ui`<br>• `uw-stage2a-proof`, `uw-stage2d-earth`, `uw-stage2d-earth-draft`.<br>Retired 20 Dec (17:10–17:11) after recovery checks, all inside main: `animals-layout-assessment` `eff29b6b`, `animals-viewer-preview` `ead1bb75`, `animals-viewer-rc` `28944962`. Evidence `reviews/evidence/2026-12-20-animals-closeout/`. Earlier retirements: Tides close-out handover §3. |
| **Backlog** | `docs/BACKLOG.md` = GPT's master, 62,266 B, sha256 `a29a0d1af71f744c822132cebdf8d0b3371b61ebdcae4bb40213a143883004fb`, adopted unchanged 20 Dec with GPT's Animals post-release PASS. ME-014 carries all Animals device/browser smoke untested; ME-046 is GPT's to mark closed after this close-out. Nothing in it is selected. |
| Organic-soil source | Zenodo 22137130 v1.0.1 pinned; next planned check around 25 Dec. |

## 4. Animals viewer: what is live and what is not
- **Live files:** `animals-viewer.js` 10,879 B (`4f7d0302…5cda`); `animals-viewer.css` 2,002 B (`6edcd79d…9fe3`); `animals.html` 25,043 B (`8becf7ac…f9a2`; +753 B SRI bootstrap, key `?v=202612201500`). The seven released Animals scripts, `style.css` and the animal data are unchanged.
- **Host contract:** `window.__anv = {state, why, sel, teardown}`; skips when a journey, corridor or census is already open or focus is in main (except the matching initial `#journey=` switch); moves released nodes whole into the rail, inspector and reading view and back; hides only with class `anv-x`; fails closed to the released page (SRI, missing file, late or broken host).
- **Tools:** `phase1/animals-viewer.test.cjs` (A1–A22 plus A13L, A14b, A9R, A15T; 134/0 at preview rev 2); `phase1/animals-viewer-rc-cache.cjs` (18 scenarios, 63/0); `reviews/evidence/2026-12-20-animals-viewer-rc/verifier_local_run.cjs`.
- **Carried:** F1–F7 of the assessment; the bootstrap comment still says "preview" (bytes kept as reviewed); the legacy Animals suites stop early with the host on (later assertions unexecuted); tab-ui's existing 13f failure. Container evidence is headless Chromium only; device smoke untested (ME-014).
- **Not approved:** any Animals data, journey, corridor, census or accessibility change; the queued IWC card and C1b journey context (`animals-prep`) stay queued.

## 5. Reading order
1. Memory, then the Project's `preferences.md` memory file and past chats.
2. `START-HERE.md`: §2 live state; §5 direction; §6 carried records.
3. **`docs/BACKLOG.md`**: the single queue; nothing is selected.
4. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3 (`docs/HUB-DEPLOY-RULE.md` before any hub work).
5. This thread's records: this handover; `reviews/2026-12-20-animals-viewer-closeout.md`; `docs/concepts/ANIMALS-VIEWER-RC.md`, `ANIMALS-VIEWER-PREVIEW.md`, `ANIMALS-LAYOUT-ASSESSMENT.md` rev 3; GPT's `reviews/2026-12-20-animals-*-gpt.md`.
6. `docs/PROJECT-INDEX.md`; the top entries of `STATUS.md`.
7. Earlier references: the Tides handover; the Timeline handover; the Sun programme handover; the Sun viewer, Moon viewer, SIGNALS tiles and GloTEC handovers; the hub 0.6.26 handover; the SIGNALS programme records.
8. Paused Unified Workspace, to orient only: `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md` and spec rev 3.
9. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`.

## 6. The lean Project
Ten documents, unchanged in number: core `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`; SIGNALS reference `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `…-CHECKLIST.md`, `…-MASTER-SPEC-REV1-2026-11-25.md`; paused Unified Workspace `claude/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md`, `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`. `claude/START-HERE.md`, `claude/PROJECT-INDEX.md` and `claude/HANDOVER-CURRENT.md` were replaced at this close-out. `docs/BACKLOG.md` is read from the repo or the Mac mirror.

## 7. Folders
- **Repo:** `TheOneTheOnlyTheChad/mother-earth` (Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth`: synced preserve-first to the final records head (result in the close-out reply).
  - `_review/`: the seven Animals packets (212 files, 63,648 KB; 190 Git-identical) moved to `_to_delete/2026-12-20-animals-review-packets/`; the 22 unique metadata files plus the inventory kept in `_review/_retained-2026-12-20-animals/` (`SHA256SUMS-RETAINED`, 22/22 equal). Log: `reviews/evidence/2026-12-20-animals-closeout/mac-review-cleanup.md`.
  - `_preserved/`: unchanged (no bundle needed this time: all three retired tips are inside main).
  - `_to_delete/` is Chad's to empty. **PRIVATE:** `_source-data/`; never commit or publish.
- **GPT's folder** `~/Documents/ChatGPT/Mother Earth/`: originals untouched.
- **Collector folder** `~/mother-earth`: holds KEYS.md. Never probe it.

## 8. Fresh-container setup and expected results
- Attach the repo and clone it (`git fetch --unshallow` if needed). Commit as `-c user.name=Claude -c user.email=noreply@anthropic.com`; push with `git -c push.negotiate=true push`.
- Playwright: `NODE_PATH=/opt/npm-tools/node_modules` (add `/home/claude/spike/node_modules` for the globe suites, after `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/ibm-plex-mono @fontsource/barlow-condensed` in `/home/claude/spike`); proxy variables unset. Cache harnesses need a self-signed certificate in `CERTS` and ports 8899 and 8443 free. The Animals acceptance suite serves at `https://animals.test` (secure context).
- **Never delete `/tmp/code-sign`.** Clean only named scratch paths. Stage explicit paths.
- **Served comparison on a clean export:** `git archive HEAD | tar -x -C <dir>`, then in that directory `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-20-tides-viewer-rc-manifest.json --out reviews/evidence/2026-12-20-animals-viewer-rc-manifest.json --check`. Expected: "equal: 214 paths; added 2, changed 1, removed 0".
- **Expected on main** (rerun only when a change touches them): `animals-viewer` 134/0; `animals-viewer-rc-cache` 63/0; `animals-assessment` 51/0, `animals-census` 71/0, `animals-context` 30/0, `animals-corridor` 102/0, `animals-tab-ui` 314/1 (13f, existing) under `?design=full`; Tides and earlier suites as in the Tides handover §8.

## 9. Direction notes, exceptions, limits, owner decisions and remaining work
**The status of every open item is in `docs/BACKLOG.md`.** Carried records, limits and branch custody are in `START-HERE.md` §6.
- **Standing context:**
  - owner direction (16 Dec): `reviews/2026-12-16-chad-direction-current-state-and-history-gpt.md`;
  - SIGNALS experience direction and GPT's satellite worked example: `reviews/2026-12-16-*`.
  - Chad's intention: adapt the proven viewer pattern page by page, each its own decision.
- **Explicitly untested (deferred by Chad into ME-014):**
  - Animals: real-phone touch and rotation, Safari/Firefox, a screen reader, a physical wheel or trackpad, true browser zoom.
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
**Chad (20 Dec), verbatim:** "Prepare the new-thread opener to read in, check, report and HOLD. No next backlog item is selected."
The next thread reads in, establishes main, runs the bounded pin check, discovers and tests access, reports, and HOLDS for Chad's direction.

## 11. Opener
The opener is in the close-out reply, built from `docs/workflow/THREAD-OPENER-TEMPLATE.md` v1.3.
