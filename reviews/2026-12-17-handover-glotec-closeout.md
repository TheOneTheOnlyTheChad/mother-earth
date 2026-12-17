# Mother Earth: handover after the GloTEC close-out (17 Dec 2026)

**GloTEC is live, verified and closed out.** One dated NOAA SWPC GloTEC ionosphere model frame (15 Dec 2026 12:05 UTC; TEC and observation-support views) is an optional Earth-globe layer, off on load, with a SIGNALS §9 explanation. It was released 16 Dec on Chad's Approve line (merge `2d49037d`, served candidate `1a9fe407`) after GPT's final RC PASS; live 202/202; **GPT post-release PASS 17 Dec**. It is a dated frame, not a live collector: no updating capability is approved. **Hub 0.6.26 unchanged. SIGNALS stays closed out with C1 public carried as blocked. Unified Workspace stays paused and preserved.** Nothing is started. **Chad selects the next spec.** The next thread reads in, checks access, reports and **HOLDS**.

17 Dec 2026 · Claude. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**.
- **Supersedes** `reviews/2026-12-16-handover-hub-forest-wording-closeout.md` (stays in Git and stays the reference for hub 0.6.26 and the organic-soil maintenance rules, its §3–§4).
- **Project copy:** `claude/HANDOVER-CURRENT.md`, replaced in place.
- **Close-out record:** `reviews/2026-12-17-glotec-closeout.md`.

## 1. Roles and how Chad works
- **Chad** owns scope and approves production with his own "Approve: …" line naming the exact candidate commit and action.
- **Claude** implements, tests and prepares candidates; deploys only after approval; verifies live; keeps the records.
- **GPT** reviews independently from `~/Documents/ChatGPT/Mother Earth/` and continues in its current reviewer thread. Its suggested approval lines are never Chad's approval.
- **Rules and process:** `docs/WORKING-RULES.md` (§4 evidence principle); `docs/workflow/MOTHER-EARTH-WORKFLOW.md` **v1.3** with `THREAD-CLOSEOUT-TEMPLATE.md` and `THREAD-OPENER-TEMPLATE.md` v1.3; hub changes follow `docs/HUB-DEPLOY-RULE.md`.
- **Working with Chad:** call him "bro", bottom line first; SAST from a real clock reading; warn before anything long; tell him before any download and whenever he's needed at the Mac; name a standard or warning only with its source.
- **Process rules carried:** GPT files filed unchanged (sha256 against the Mac originals); Approve lines recorded verbatim; stage explicit paths only (`phase1/signals-swelldir-ui.test.cjs` rewrites `reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/c4-r1-390.png`); bounded acquisitions run as one reviewed Terminal command Chad runs himself.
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

**What this thread (16–17 Dec) had, as a guide to what to test:**
- **Mac bridge:** the four folders mounted under `$HOME/mnt/` in `device_bash` (Linux, UTC) as `Documents--Mother Earth`, `ChatGPT--Mother Earth`, `Downloads`, `mother-earth`; delete worked in Mother Earth and Downloads once granted. Stage with `device_stage_files` (→ `/mnt/user-data/uploads/<mount>/`); write back with `device_commit_files` from `/mnt/user-data/outputs/` (≤ 25 MB per file: send a hash list and a delta tar for a mirror sync).
- **Built-in browser pane:** signed in to GitHub (TheOneTheOnlyTheChad) and Cloudflare. Used for the live verifier (fetch the pinned verifier from the site, check its sha256, run it unchanged; a run can outlast the tool's 45 s wait, so read `window.<report>` afterwards rather than rerunning), the live GloTEC checks, and **branch deletion** (GitHub branches page, search the branch; in the narrow pane the "Delete branch" buttons are found by their `aria-labelledby` tooltip text).
- **Chrome extension:** connected; not needed this thread. **Cloudflare:** not touched this thread.
- **Git proxy:** refuses ref deletes (403); pushes to main work. `gh run list` works; the Pages builds API path is refused by the proxy.
- **Workspace network:** allowlist; it cannot reach `*.github.io`, `*.workers.dev` or NOAA (`services.swpc.noaa.gov` refused by the proxy); use the browser pane for live checks.
- **Project tool:** read, search, write.

## 3. State and in-force evidence (current pins)
| | |
|---|---|
| Main | The close-out records commit after `cd94e6047916853c9516f4d96ad5f88f54289322` (records only; full final sha in the close-out reply and the next STATUS entry). Recheck with `git ls-remote`. |
| **Last page release** | **GloTEC**, merge `2d49037dfb603563a265d9ffb8aabb7fca0fed12` of RC head `e47437976b9eaa5fad1d5bb548cb6202fab0e4c9` (served candidate `1a9fe4077685e0ab10c0dc0d09791ae6ab5c3c85`), 16 Dec, Pages run `49829355116` (17:13:04). Approve line verbatim in `reviews/2026-12-16-glotec-release-record.md` §3. |
| **Manifest in force** | `reviews/evidence/2026-12-16-glotec-rc-manifest.json`: 202 paths, 33,603 B, sha256 `e90e809cd98ea34a8ac56981390c10fa5c18c2c2dbf7fdbf4f5d83dc781c7b46` (base C7 radar `8e3d8f28…73f7`; added 3, changed 4, removed 0). |
| **Verifier in force** | `reviews/evidence/2026-12-16-glotec-rc-live-verify.js`: 25,297 B, sha256 `ae1fabb4afbdf5186bbc9b835c3be112c91bfd4c8e06ff03fc363b13026c4481`. Live 202/202 with manifest_ok (Claude, foreground pane, 16 Dec 17:17:27–17:18:37); GPT 202/202 by direct HTTP 17 Dec. |
| Page rollback | `git revert -m 1 2d49037d` on a branch, released only on Chad's Approve line; then C7 radar's pins (`8e3d8f28…73f7`, `bc821c13…7175`) apply, 199/199. |
| **Hub** | **0.6.26** unchanged (`a9f1529e1a7f92b10015d30bdf63ccd5e4a008afd528d3eef1998600a202b616`, Cloudflare version `1da9aeba`); rollback and settings as `reviews/2026-12-16-handover-hub-forest-wording-closeout.md` §3. |
| **C1 (carried as blocked)** | Protected private preview `504a4ded` on `signals-c1-build` (records head `b1201089`); Worker `mother-earth-c1-preview` behind Cloudflare Access; private R2. Unchanged. Gates: NOAA/NCEI answer (D4); XRS byte-identity check **on or after 18 Dec**; public RC; GPT final public review; Chad's public Approve line. |
| Unified Workspace (paused) | `unified-workspace-proposal` `b0b73a45`, `uw-stage2a-proof` `8108fe39`, `uw-stage2b-moon` `739f456c`, `uw-stage2c-animals` `6db20a99`, `uw-stage2d-earth` `38a7abeb`, `uw-stage2d-earth-draft` `b31991b2`. Nothing merged or deployed. |
| Branches | **Eighteen**: `main`; O3's seven; O8's two C13; O9's two C1; the six Unified Workspace. The three merged GloTEC branches were deleted 17 Dec after containment (O15). |
| GloTEC source (private) | `~/Documents/Mother Earth/_source-data/glotec-chunk-a/`: `GloTEC_TEC_2026_12_15.nc` (15,010,516 B, `5e7dc60e…434d`), GeoJSON (2,504,794 B), headers, retrieval note; SHA256SUMS OK 17 Dec. Never commit or publish. |
| Organic-soil source | Zenodo 22137130 v1.0.1 pinned; maintenance rules in the previous handover §4; next planned check around 25 Dec. |

## 4. GloTEC: what is live and what is not
- **Live:** `glotec.js` (23,058 B), `assets/glotec/glotec-20261215T1205Z.bin` (15,552 B, `4e6d0af2…fec8`) and `.json` (2,101 B, `4dd396df…3770`); Earth card `#card-glotec` (deep link `index.html#glotec` focuses the switch, never enables); SIGNALS §9 explanation `#glotec` before the ionogram section; Sources `#glotec`; REGISTER entry. Loading bounded: one 15 s deadline, byte limits 8,192 / 15,552 B, cancelled on switch-off.
- **Builder and controls:** `phase1/glotec/` (builder with all-or-nothing paired publication and recovery directory, exit 0/1/3; 15 invalid-source and 17 write/restore controls; `requirements.txt` numpy 2.2.6, netCDF4 1.7.4; `expected-taps.json`). Suite `phase1/glotec-ui.test.cjs` (100/0 at RC; 16 BREAK modes).
- **Not approved:** updating capability, collector, schedule, replay, anomaly, Kp integration, new acquisition, provider contact. Any updating proposal starts from the owner direction (§9) with measured collection, processing, storage and serving costs.
- **Limits:** START-HERE §6.3a (budgets with 17 B / 28 B spare on `signals.html` / `sources.html`; untested platforms; carried suites; builder not power-loss safe; science questions Q1/Q2/Q3/Q5/Q6/Q9).

## 5. Reading order
1. Memory, then the Project's `preferences.md` memory file and past chats.
2. `START-HERE.md` (§2 live state; §5 direction and next action; §6 open items, §6.3a GloTEC limits).
3. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3; `docs/HUB-DEPLOY-RULE.md` before any hub work.
4. This handover and the close-out `reviews/2026-12-17-glotec-closeout.md`; GloTEC release record `reviews/2026-12-16-glotec-release-record.md`.
5. `docs/PROJECT-INDEX.md`; the top entries of `STATUS.md`.
6. The previous handover `reviews/2026-12-16-handover-hub-forest-wording-closeout.md` for the hub and organic-soil rules.
7. SIGNALS reference (closed out; C1 blocked): `reviews/2026-12-15-signals-handover-programme-closeout.md`, `reviews/2026-12-15-signals-completion-programme-closeout.md`, plan rev 2.08, checklist rev 205, master spec.
8. Paused Unified Workspace, to orient only: `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`, the spec rev 3.
9. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`.

## 6. The lean Project
Ten documents, unchanged in set: `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`; SIGNALS reference `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `…-CHECKLIST.md`, `…-MASTER-SPEC-REV1-2026-11-25.md` (kept while C1 public is tracked); paused Unified Workspace `claude/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md`, `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`. GloTEC is closed, so its documents stay in Git only. When Chad selects the next spec, its governing documents join.

## 7. Folders
- **Repo:** `TheOneTheOnlyTheChad/mother-earth` (Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth` mirrors **main**; synced preserve-first at this close-out (log in `_sync-preserved/`, folder named in the close-out reply).
  - `_review/`: this thread's packets tidied; unique files in `_review/_retained-2026-12-16-glotec/` (log inside). Kept on purpose: the private SIGNALS packets, the paused Unified Workspace packets, the Sun packets, earlier `_retained-*`.
  - **PRIVATE:** `_source-data/` (including `glotec-chunk-a/`, `signals-*`, the C1 sources and the organic-soil originals). Never commit or publish.
  - `_to_delete/` is Chad's to empty.
- **GPT's folder** `~/Documents/ChatGPT/Mother Earth/`: originals untouched (GloTEC reviews and their working folders stay there).
- **Collector folder:** `~/mother-earth` (KEYS.md). Never probe it.

## 8. Fresh-container setup and expected results
- **Setup:** attach the repo, clone (`git clone --depth 1`, then `git fetch --unshallow origin main`); commit as `-c user.name=Claude -c user.email=noreply@anthropic.com`; push with `git -c push.negotiate=true push`. `NODE_PATH=/opt/npm-tools/node_modules` for Playwright; `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/barlow-condensed @fontsource/ibm-plex-mono @fontsource/ibm-plex-sans @fontsource/inter @fontsource/space-grotesk` in `/home/claude/spike` for suites that need them. Page suites serve the repo with `python3 -m http.server` (GloTEC suite: `ME_BASE` override).
- **Never delete `/tmp/code-sign`.** Clean only named scratch paths. Stage explicit paths.
- **Served comparison on a clean export:** `git archive HEAD | tar -x -C <dir>`, then in it `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-15-signals-c7r-rc-manifest.json --out reviews/evidence/2026-12-16-glotec-rc-manifest.json --check` → "equal: 202 paths; added 3, changed 4, removed 0" (all three flags are required).
- **Expected page results on main** (rerun only when a change touches them): `glotec-ui` 100/0; `signals-ui` 66/0; `signals-nav` 3886/0; `signals-overview-ui` 46/46; `signals-iono-activated` 55/0; `historical-gates` 66/0; `legend-active-ui` 548/0; `bare-earth-ui` 190/0 (18 switches); `soil-ui` 47/0; `nature-context-ui` 78/0. Carried: `place-ui` crash, `search-ui` 113/4, `drifters-ui` 24/1 (identical on main); `oceanheat-ui`, `mobile-pass`, `signals-magnetic-ui` need absent or private inputs.
- **GloTEC builder** (only if rebuilding): `pip install -r phase1/glotec/requirements.txt`; the source is the private NetCDF on the Mac; outputs must equal the pinned asset and manifest hashes.

## 9. Direction notes, exceptions, limits, owner decisions and remaining work
All carried in **`START-HERE.md` §6** with IDs and sources.
- **Owner direction (Chad, 16 Dec; standing context, authorises no work):** `reviews/2026-12-16-chad-direction-current-state-and-history-gpt.md`: latest trustworthy view with enough history to understand change; current enough for each quantity's purpose with its age clear; deliberate, measured retention (bounded history, summaries or selected event records); measure collection, processing, storage and serving costs; identify extra resources or spending where needed.
- **SIGNALS experience direction (Chad, 16 Dec; design exploration only):** `reviews/2026-12-16-signals-experience-direction-gpt.md`; **GPT's satellite worked example is a design proposal, not a go:** `reviews/2026-12-16-signals-satellite-worked-example-DESIGN-PROPOSAL-gpt.md`. Neither resumes Unified Workspace.
- **GloTEC limits:** START-HERE §6.3a.
- **SIGNALS final statuses** as in the SIGNALS close-out §1; **C1 public carried as blocked**, protections unchanged.
- **Hub 0.6.26 limits and ships watch item:** previous handover §9.
- **Unified Workspace (O14):** paused and preserved; resumption is Chad's.
- **Owner decisions:** O1, O2, O3, O5, O6, O7, O8, O9, O14.
- **Rechecks / dated items (raise, don't act):** NOAA GOES XRS re-release **on or after 18 Dec 2026** (C1 gate); organic-soil version check **around 25 Dec** (existing recorded process; records-only read; no new schedule or automation); ATAP only **after 15 Jan 2027**, drafted to Chad first; others as START-HERE §6.3.
- **Not authorised:** any new programme, acquisition, provider contact, infrastructure, hub or UI work; a GloTEC updating capability; Unified Workspace resumption; any C1 public step without its gates; any organic-soil download or source adoption.

## 10. Next agreed action
- The next thread **sets up access first** (§2), reads in, checks main by `git ls-remote` and the in-force pins (manifest `e90e809c…7b46`, 202 paths; verifier `ae1fabb4…4481`), reports its access and limits, and **HOLDS** for Chad.
- **Chad decides next: no next spec is selected.** C1 returns for a separate release decision when its gates clear.
- Receiving this handover authorises no deploy, acquisition, account action, contact, broad test run, build, assessment or feature. GPT continues in its current reviewer thread.

## 11. Opener
In the close-out reply, built from `docs/workflow/THREAD-OPENER-TEMPLATE.md` v1.3.
