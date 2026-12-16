# Mother Earth: handover after the hub 0.6.26 forest-wording close-out (16 Dec 2026)

**Hub 0.6.26 is live and landed:** the forest `quantity` wording and its source comment, code only, deployed 15 Dec on Chad's Approve line after GPT's RC PASS; GPT's post-release check PASS 16 Dec, no rollback. **The organic-soil version check is recorded** (GPT, 16 Dec): v1.0.1 is still the only and latest version; open 30 m outputs are still pending; cadence and rules below. **SIGNALS stays closed out** with C1 public carried as blocked. **Unified Workspace stays paused and preserved.** Nothing is started. **Chad selects the next spec.** The next thread reads in, checks access, reports and **HOLDS**.

16 Dec 2026 · Claude. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**.
- **Supersedes** `reviews/2026-12-15-signals-handover-programme-closeout.md` (stays in Git and stays the SIGNALS reference).
- **Project copy:** `claude/HANDOVER-CURRENT.md`, replaced in place.
- **Close-out record:** `reviews/2026-12-16-hub-forest-wording-closeout.md`.

## 1. Roles and how Chad works
- **Chad** owns scope and approves production with his own "Approve: …" line naming the exact candidate commit and action.
- **Claude** implements, tests and prepares candidates; deploys only after approval; verifies live; keeps the records.
- **GPT** reviews independently from `~/Documents/ChatGPT/Mother Earth/` and continues in its current reviewer thread. Its suggested approval lines are never Chad's approval.
- **Rules and process:** `docs/WORKING-RULES.md` (§4 evidence principle); `docs/workflow/MOTHER-EARTH-WORKFLOW.md` **v1.3** with `THREAD-CLOSEOUT-TEMPLATE.md` and `THREAD-OPENER-TEMPLATE.md` v1.3; hub changes follow `docs/HUB-DEPLOY-RULE.md`.
- **Working with Chad:** call him "bro", bottom line first; SAST from a real clock reading; warn before anything long; tell him before any download and whenever he's needed at the Mac; name a standard or warning only with its source.
- **Process rules carried:** GPT files filed unchanged (sha256 against the Mac originals); Approve lines recorded verbatim; stage explicit paths only (never `git add -A` after suites: `phase1/signals-swelldir-ui.test.cjs` rewrites `reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/c4-r1-390.png`); bounded acquisitions run as one reviewed Terminal command Chad runs himself.
- **Travel:** Chad is in Durban 7–27 Dec with the MacBook. No hub, Pi or travel work beyond what he approves. An absent or offline OpenSky/receiver feed while he is away is **expected, not a fault**; raise it only if it persists after he is home.

## 2. Access (Chad, verbatim)
Standing authorization:
> Access (mine, standing): you may use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare for this project, including creating, editing and deleting within the agreed scope. Production still needs my own "Approve: …" line naming the exact candidate commit; GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted.

Earlier wording, still standing (C4 thread, 11 Dec):
> hey bro starting a new thread for mother earth, you have explicit permission from me for github, cloudflare, any documents and folders you need on the mac and in the project files, this macbook is purely for mother earth there is nothing you cannot access on it, send approvals up front and then orientate and we can carry on

**Access setup first (Chad, 14 Dec, verbatim):**
> Access setup first: GitHub and Cloudflare will be open and signed in in your browser pane. Discover and test your available tools, browser pane and Chrome extension before assuming access is missing. Connect `~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads` and `~/mother-earth` with the read/write access needed for your role; leave GPT’s originals untouched. Proactively attach `TheOneTheOnlyTheChad/mother-earth` with read and push access, then verify with `ls-remote` and an up-to-date push dry run. Check Cloudflare access without changing anything. Request all genuinely missing session permissions together up front, including delete permission for Mother Earth and Downloads where needed. Reuse existing grants; report any actual refusal precisely. Never print secrets, probe unrelated folders or empty Trash. Access setup authorises no production release. Finish orientation, report your actual access and limits, then HOLD.

**Repository attachment (standing since 11 Dec):** attach `TheOneTheOnlyTheChad/mother-earth` with read and push at setup; verify with `git ls-remote` and `git push --dry-run`; don't ask Chad again; if blocked, report the rejection and the step needed. Attachment authorises no release.

**Folders and delete (standing):** probe **only** `~/Documents/Mother Earth` and `~/Downloads`; delete needs a per-session grant (one batched request naming both). Never probe GPT's folder or `~/mother-earth`. Never empty Trash. `_to_delete/` is Chad's.

**What this thread (15–16 Dec) had, as a guide to what to test:**
- **Mac bridge:** no folders connected at start; one `device_request_folder_access` for the four folders granted at once. `device_bash` (Linux, UTC) mounts them under `$HOME/mnt/` as `Documents--Mother Earth`, `ChatGPT--Mother Earth`, `Downloads`, `mother-earth`. Delete refused until one `device_request_delete_permission` naming Mother Earth and Downloads was granted. Stage with `device_stage_files` (→ `/mnt/user-data/uploads/<mount>/`); write back with `device_commit_files` from `/mnt/user-data/outputs/` (≤ 25 MB per file: for a mirror sync, send the hash list and a delta tar, not the whole tree).
- **Built-in browser pane:** tabs open and signed in to GitHub (TheOneTheOnlyTheChad) and Cloudflare. The account API works from the Cloudflare tab with `fetch('/api/v4/accounts/<acct>/…', {headers:{'x-atok':window.bootstrap.atok}})`: script `content/v2` read-back, `settings`, `schedules`, `deployments`, R2 object list, D1 query, and the code-only `PUT …/content` upload (used for 0.6.26). Branch deletion: GitHub branches page, search the branch, scroll the table right, click the trash icon (the pane is narrow).
- **Chrome extension:** connected ("Browser 1"); not needed this thread.
- **Cloudflare connector:** `workers_list` and `workers_get_worker` work; it reports itself deprecated.
- **Git proxy:** refuses ref deletes; `push.negotiate=true` pushes fine.
- **Workspace network:** allowlist; cannot reach `*.workers.dev` or `*.github.io` (raw.githubusercontent.com works); use the pane for the hub.
- **Project tool:** read, search, write.

## 3. State and in-force evidence (current pins)
| | |
|---|---|
| Main | The close-out records commits after `f59bbfdfe4c62cfdbc52984eef2e0c9b2e6fdc32` (records only; full final sha in the close-out reply and the next STATUS entry). Recheck with `git ls-remote`. |
| **Hub** | **0.6.26**, deployed 15 Dec 20:44:36: `phase1/worker.js` 551,905 B, sha256 `a9f1529e1a7f92b10015d30bdf63ccd5e4a008afd528d3eef1998600a202b616`, Cloudflare version `1da9aeba-32af-4a6d-b069-9ff00e96ba28`; `phase1/DEPLOYED-HUB.json` records it. Release record `reviews/2026-12-15-hub-forest-wording-release-record.md`; GPT RC review and post-release review filed (`reviews/2026-12-15-hub-forest-wording-rc-review-gpt.md`, `reviews/2026-12-16-hub-forest-wording-post-release-review-gpt.md`). **Rollback** to 0.6.25 (`d5432318…e24d`, main's file at `a62c0e5a`, version `52a94772`) on Chad's authority; below 0.6.25 only with the Timeline thread's knowledge (R4). Settings unchanged: 25 bindings, `EARTHVIEW_ENABLED=manual`, crons `11,41`, `*/15`, `*/5`, `7`, compatibility date 2026-10-30. |
| Last page release | SIGNALS C7 radar, merge `99db054c4dc866264ea7fe92756d146de25e4e49` (15 Dec). No page file changed since. |
| **Manifest in force** | `reviews/evidence/2026-12-15-signals-c7r-rc-manifest.json`: 199 paths, 32,862 B, sha256 `8e3d8f2894a36be68a2b1be21834acf06406e84944c29a9d2ee2876c0d3873f7` (`--check` on a clean export of `a62c0e5a` at this thread's start: equal 199; no served path has changed since). |
| **Verifier in force** | `reviews/evidence/2026-12-15-signals-c7r-rc-live-verify.js`: 24,986 B, sha256 `bc821c1369a86ca2a4a43bc3a5ffda74cbd0e392f03e6fa1757e68e4e05b7175`. Last live run 199/199 on 15 Dec (C7 radar release). |
| Page rollback | `git revert -m 1 99db054c` on Chad's authority (C6 pins then apply). |
| **C1 (carried as blocked)** | Protected private preview `504a4ded` on `signals-c1-build` (records head `b1201089`); Worker `mother-earth-c1-preview` behind Cloudflare Access; private R2. Unchanged. Gates: NOAA/NCEI answer (D4); XRS byte-identity check **on or after 18 Dec**; public RC; GPT final public review; Chad's public Approve line. |
| Unified Workspace (paused) | `unified-workspace-proposal` `b0b73a45`, `uw-stage2a-proof` `8108fe39`, `uw-stage2b-moon` `739f456c`, `uw-stage2c-animals` `6db20a99`, `uw-stage2d-earth` `38a7abeb`, `uw-stage2d-earth-draft` `b31991b2`. Nothing merged or deployed. |
| Branches | **Eighteen**, unchanged in set: `main`; O3's seven; O8's two C13; O9's two C1; the six Unified Workspace. `hub-forest-wording-rc` was created and deleted in this thread after containment. |
| Organic-soil source | Zenodo 22137130 v1.0.1 pinned (`assets/soil/g4-soil-v1.0.1.json`, 790 cells, 684,135 B, `c5c01ff5…b30cf`). Last checks: Claude 25 Nov; GPT supplementary 16 Dec (`reviews/2026-12-16-organic-soil-version-check-gpt.md`). |

## 4. Organic-soil maintenance (Chad, 16 Dec; records `docs/concepts/NATURE-CONTEXT-SOIL-PROPOSAL.md` §5 and REGISTER)
- **Cadence:** monthly while the publishers' open 30 m outputs are pending, then quarterly, and on any erratum. **The 16 Dec check does not reset it: the next planned check is around 25 Dec 2026.** Not an automation: **no schedule or reminder exists or is to be created.** A check is one read of `https://zenodo.org/api/records/22137130/versions` (version identity, `is_last`, attached files and checksums, release/erratum notes, actual 30 m access links), recorded with its date.
- **Trigger rule:** a new version, a changed file or checksum, or a newly available 30 m release prompts a **bounded assessment** of methods, licence, coverage, units, periods, uncertainty and schema **before any large acquisition**. Any later comparison covers global and per-cell totals, mapped area, missingness, states and measured costs.
- **Separate decisions:** source adoption and display changes are separate. Better source data may improve the existing 4° aggregates; it does not require a global 30 m browser layer. **v1.0.1 stays until a replacement is reviewed and approved.**

## 5. Reading order
1. Memory, then the Project's `preferences.md` memory file and past chats.
2. `START-HERE.md` (§2 live state; §5 direction and next action; §6 open items).
3. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3; `docs/HUB-DEPLOY-RULE.md` before any hub work.
4. This handover and the close-out `reviews/2026-12-16-hub-forest-wording-closeout.md`.
5. `docs/PROJECT-INDEX.md`; the top entries of `STATUS.md`.
6. SIGNALS reference (closed out; C1 blocked): `reviews/2026-12-15-signals-handover-programme-closeout.md`, `reviews/2026-12-15-signals-completion-programme-closeout.md`, `docs/concepts/SIGNALS-COMPLETION-PLAN.md` **rev 2.08**, `docs/concepts/SIGNALS-CHECKLIST.md` **rev 205**, `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.
7. Paused Unified Workspace, to orient only: `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`, the spec rev 3.
8. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`.

## 6. The lean Project
Ten documents, unchanged in set: `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`; SIGNALS reference `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `…-CHECKLIST.md`, `…-MASTER-SPEC-REV1-2026-11-25.md` (kept while C1 public is tracked); paused Unified Workspace `claude/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md`, `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`. When Chad selects the next spec, its governing documents join and the SIGNALS three may retire from the Project (they stay in Git).

## 7. Folders
- **Repo:** `TheOneTheOnlyTheChad/mother-earth` (Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth` mirrors **main**; synced preserve-first at this close-out (logs in `_sync-preserved/20261216T0255Z-hub-forest-wording/` and the final-sync folder named in the close-out reply).
  - `_review/`: this thread's packets tidied; unique files in `_review/_retained-2026-12-16-hub-forest-wording/` (log inside). Kept on purpose: the three private SIGNALS packets, the paused Unified Workspace packets, the Sun packets, earlier `_retained-*`.
  - **PRIVATE:** `_source-data/` (including `signals-*`, the C1 sources and the organic-soil originals). Never commit or publish.
  - `_to_delete/` is Chad's to empty.
- **GPT's folder** `~/Documents/ChatGPT/Mother Earth/`: originals untouched.
- **Collector folder:** `~/mother-earth` (KEYS.md). Never probe it.

## 8. Fresh-container setup and expected results
- **Setup:** attach the repo, clone (`git clone --depth 1`, then `git fetch --unshallow origin main`); commit as `-c user.name=Claude -c user.email=noreply@anthropic.com`; push with `git -c push.negotiate=true push`. `NODE_PATH=/opt/npm-tools/node_modules` for Playwright; `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/barlow-condensed @fontsource/ibm-plex-mono @fontsource/ibm-plex-sans @fontsource/inter @fontsource/space-grotesk` in `/home/claude/spike` for suites that need them.
- **Never delete `/tmp/code-sign`.** Clean only named scratch paths. Stage explicit paths.
- **Served comparison on a clean export:** `git archive HEAD | tar -x -C <dir>`, then in it `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-13-signals-c6-rc-manifest.json --out reviews/evidence/2026-12-15-signals-c7r-rc-manifest.json --check` → "equal: 199 paths; added 7, changed 2, removed 0".
- **Hub checks** (only when a change touches the hub): `node --no-warnings phase1/hub-alignment.test.mjs` → 6/0 "worker.js = deployed hub 0.6.26". The 34 hub suites that load `worker.js` gave identical results on 0.6.26 and 0.6.25 except the alignment label; `oceanheat-hub` (needs `OH_SNAPSHOT_DIR`) and `orbital.test` (needs a GP CSV) cannot run without inputs; `firms-v2` carries seven skips (`reviews/evidence/2026-12-15-hub-forest-wording-rc/`).
- **Expected page results on main** (rerun only when a change touches them): `signals-s1pair-ui` 59/0; `historical-gates.test.cjs` 66/0; `signals-seismic-modes-ui` 104/0; `signals-s2pair-ui` 89/0; `signals-spectral-oli-ui` 85/0.

## 9. Exceptions, limits, owner decisions and remaining work
All carried in **`START-HERE.md` §6** with IDs and sources.
- **Hub 0.6.26 limits:** `window_days: 7`, `cell_window_note` and the comment's "inside the 7-day window" left unchanged by decision (GPT: no change requested); archived forest snapshots before 15 Dec 19:11 UTC keep the old wording (not rewritten). The run log's `bytes` is JavaScript string length, not UTF-8 bytes (existing behaviour).
- **Ships:** existing down/degraded attempts before and after the deploy (Mac connect timeouts, overlong cloud samples): a watch item, not a repair task.
- **SIGNALS final statuses** as in the SIGNALS close-out §1; **C1 public carried as blocked**.
- **Unified Workspace (O14):** paused and preserved; resumption is Chad's.
- **Owner decisions:** O1, O2, O3, O5, O6, O7, O8, O9, O14.
- **Rechecks / dated items (raise, don't act):** NOAA GOES XRS re-release **on or after 18 Dec** (C1 gate); organic-soil version check **around 25 Dec** (records-only read, per §4; no automation); ATAP only **after 15 Jan 2027**, drafted to Chad first; others as START-HERE §6.3.
- **Not authorised:** any new programme, acquisition, provider contact, infrastructure, hub or UI work; Unified Workspace resumption; any C1 public step without its gates; any organic-soil download or source adoption.

## 10. Next agreed action
- The next thread **sets up access first** (§2), reads in, checks main by `git ls-remote` and the in-force pins (manifest `8e3d8f28…73f7`, verifier `bc821c13…7175`; and the hub at 0.6.26 `a9f1529e…b616` if it reads back the hub), reports its access and limits, and **HOLDS** for Chad.
- **Chad decides next:** the next spec. C1 returns for a separate release decision when its gates clear.
- Receiving this handover authorises no deploy, acquisition, account action, contact, broad test run, build, assessment or feature. GPT continues in its current reviewer thread.

## 11. Opener
In the close-out reply, built from `docs/workflow/THREAD-OPENER-TEMPLATE.md` v1.3.
