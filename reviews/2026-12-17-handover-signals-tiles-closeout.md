# Mother Earth: handover after the SIGNALS tiles close-out (17 Dec 2026)

**The SIGNALS signal viewer is live, verified and closed out.** Fourteen subject tiles and one central viewer are the default view of `signals.html`; `?design=full` keeps the full page, which is also the fallback when the viewer can't load or start. It was released 17 Dec on Chad's Approve line (merge `d33dfd75`, served candidate `620da741`) after GPT's final focused recheck PASS; live 204/204; **GPT post-release PASS 17 Dec, no rollback.** GloTEC, hub 0.6.26, SIGNALS' closed programme with C1 public carried as blocked, and the paused Unified Workspace are all unchanged. **Next (Chad, 17 Dec): Moon, then Sun.** The next thread sets up access, orients on final main, reports, then prepares a **bounded docs-only Moon layout assessment** for GPT. No Moon build.

17 Dec 2026 · Claude. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**.
- **Supersedes** `reviews/2026-12-17-handover-glotec-closeout.md` (stays in Git as the GloTEC reference; the hub and organic-soil rules stay in `reviews/2026-12-16-handover-hub-forest-wording-closeout.md` §3–§4).
- **Project copy:** `claude/HANDOVER-CURRENT.md`, replaced in place.
- **Close-out record:** `reviews/2026-12-17-signals-tiles-closeout.md`; release record `reviews/2026-12-17-signals-tiles-rc.md` (§11 rev 2, §12 release, §13 post-release).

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

**What this thread (17 Dec) had, as a guide to what to test:**
- **Mac bridge:** the four folders mounted under `$HOME/mnt/` in `device_bash` (Linux, UTC) as `Documents--Mother Earth`, `ChatGPT--Mother Earth`, `Downloads`, `mother-earth`; delete worked in Mother Earth and Downloads once granted. Stage with `device_stage_files` (→ `/mnt/user-data/uploads/<mount>/`); write back with `device_commit_files` from `/mnt/user-data/outputs/` (≤ 25 MB per file: send a hash list and a delta tar for a mirror sync).
- **Built-in browser pane:** signed in to GitHub (TheOneTheOnlyTheChad) and Cloudflare. Used for the live verifier (fetch the pinned verifier from the site, check its sha256, run it unchanged with `(0,eval)`; the 204-path run takes about 1.5 minutes and outlasts the tool's 45 s wait, so read `window.<report>` afterwards rather than rerunning), the live smoke checks, and **branch deletion** (GitHub branches page, search the exact branch name; in the narrow pane widen the tab with `resize_window` 1400 × 900, then click the row's button whose `aria-labelledby` text is "Delete branch"; reset to desktop afterwards). A hidden pane defers animation frames: don't use it for timing claims.
- **Chrome extension:** connected; not needed this thread. **Cloudflare:** not touched this thread.
- **Git proxy:** refuses ref deletes (403); pushes to main work. `gh run list` works; the Pages builds API path is refused by the proxy.
- **Workspace network:** allowlist; it cannot reach `*.github.io` or `*.workers.dev`; use the browser pane for live checks. `gh api …/actions/runs?head_sha=` works for Pages run status.
- **Project tool:** read, search, write.

## 3. State and in-force evidence (current pins)
| | |
|---|---|
| Main | The close-out records commits after `c3ec77ae215292d8eeedb928675b0dbeeb2dafb8` (records only; the full final sha is in the close-out reply and the STATUS addendum). Recheck with `git ls-remote`. |
| **Last page release** | **SIGNALS tiles (signal viewer)**, merge `d33dfd7542d1c45e379546586422ab9657edd769` (parents `d5a9e2f7` and the RC head `9c0045f8`; served candidate `620da741cf6da2b08eb68520e80e5f91ae66d8f1`), 17 Dec, Pages run `50108102405` (19:02:01). Approve line verbatim in `reviews/2026-12-17-signals-tiles-rc.md` §12. |
| **Manifest in force** | `reviews/evidence/2026-12-17-signals-tiles-rc2-manifest.json`: **204 paths**, 37,920 B, sha256 `d9e7780bb47bbf867d3d46b0ddbcb54249c81ab571f63fe113ef6262adf4b2cc` (base GloTEC `e90e809c…7b46`; added 2, changed 21, removed 0). |
| **Verifier in force** | `reviews/evidence/2026-12-17-signals-tiles-rc2-live-verify.js`: 25,501 B, sha256 `3ac4d1c69aae38de057866727770a07b9f408c86328770861bdf8dfeb88adfef`. Live 204/204 with manifest_ok (Claude, built-in browser, 17 Dec 19:03:56–19:05:32); GPT compared all 204 rows and re-fetched five files by direct HTTP 17 Dec. |
| Page rollback | `git revert -m 1 d33dfd75` on a branch, released only on Chad's Approve line; then GloTEC's pins (`e90e809c…7b46`, `ae1fabb4…4481`) apply, 202/202. Without a code change: `signals.html?design=full`. |
| **Hub** | **0.6.26** unchanged (`a9f1529e1a7f92b10015d30bdf63ccd5e4a008afd528d3eef1998600a202b616`, Cloudflare version `1da9aeba`); rollback and settings as `reviews/2026-12-16-handover-hub-forest-wording-closeout.md` §3. `phase1/worker.js` has no diff in this release. |
| GloTEC | Live since 16 Dec, unchanged (`reviews/2026-12-17-handover-glotec-closeout.md` §4). Private source `~/Documents/Mother Earth/_source-data/glotec-chunk-a/`. |
| **C1 (carried as blocked)** | Protected private preview `504a4ded` on `signals-c1-build` (records head `b1201089`); Worker `mother-earth-c1-preview` behind Cloudflare Access; private R2. Untouched. Gates: NOAA/NCEI answer (D4); XRS byte-identity check **on or after 18 Dec**; public RC; GPT final public review; Chad's public Approve line. |
| Unified Workspace (paused) | `unified-workspace-proposal` `b0b73a45`, `uw-stage2a-proof` `8108fe39`, `uw-stage2b-moon` `739f456c`, `uw-stage2c-animals` `6db20a99`, `uw-stage2d-earth` `38a7abeb`, `uw-stage2d-earth-draft` `b31991b2`. Untouched; nothing merged or deployed. |
| Branches | **Eighteen**: `main`; O3's seven; O8's two C13; O9's two C1; the six Unified Workspace (`reviews/evidence/2026-12-17-signals-tiles-closeout/branches-after.txt`). The five SIGNALS tiles branches were retired 17 Dec after custody (O16); their tips are in the private bundle `~/Documents/Mother Earth/_preserved/2026-12-17-signals-tiles-branches/` (`242d160f…c74c`). |
| Organic-soil source | Zenodo 22137130 v1.0.1 pinned; next planned check around 25 Dec (hub handover §4). |

## 4. SIGNALS tiles: what is live and what is not
- **Live:** `signals-tiles.js` (30,928 B) and `signals-tiles.css` (8,195 B), started by a bootstrap in `signals.html` (149,396 B) only after the style sheet has loaded and passed its SRI; a style-sheet or script failure keeps the full page with an honest notice; a startup fault rolls back to the full page. All fourteen subjects and the overview are hosted; old anchors (`#ionosphere`, `#glotec`, `#calls`, …) open their subject; catalogue anchors go to `?design=full`. Lifecycle adapters in 19 modules (pause, resume, release) and 22 loader cancel hooks.
- **Retention:** default 3 loaded subjects, `?cap` clamped 1–3; enforced on subject change (`show()`) and after observed loads (`refresh()` → animation frame → `enforceCap()`).
- **Tools:** focused suite `phase1/signals-tiles-proof.test.cjs` (550/0 at RC2; 46 BREAK modes); reviewed deltas `phase1/signals/tiles/reviewed-deltas.json` (+ `make_deltas.py`) behind the frozen-file successor gates; `phase1/signals/tiles/pins.py`; release tooling `phase1/signals/release_manifest.mjs` (`--note`); `reviews/evidence/2026-12-17-signals-tiles-rc/verifier_local_run.cjs`, `page_accounting.cjs`.
- **Not approved:** R12 (SIGNALS current feeds and bounded history, parked); side-by-side layouts for the twelve one-column subjects; the pattern on other pages (each its own decision; Moon is next).
- **Limits:** START-HERE §6.3b (caps with headroom; retention timing and memory unmeasured; untested platforms; carried suites; the excluded ionogram render).

## 5. Reading order
1. Memory, then the Project's `preferences.md` memory file and past chats.
2. `START-HERE.md` (§2 live state; §5 direction and next action; §6 open items, §6.3a GloTEC and §6.3b SIGNALS tiles limits, §6.4 Moon row).
3. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3; `docs/HUB-DEPLOY-RULE.md` before any hub work.
4. This handover and the close-out `reviews/2026-12-17-signals-tiles-closeout.md`; record `reviews/2026-12-17-signals-tiles-rc.md`; GPT's post-release review `reviews/2026-12-17-signals-tiles-post-release-review-gpt.md` (its "Next-page direction" section frames the Moon assessment).
5. **For the Moon assessment:** the SIGNALS tiles assessment rev 2 (`docs/concepts/SIGNALS-TILES-CENTRAL-VIEWER-ASSESSMENT.md`), D-1 proof and D-2 preview (lessons: lifecycle, anchors, retention, fallback, measurement); the Moon records (`docs/PROJECT-INDEX.md` Moon row; START-HERE §6.4 Moon carried findings); the paused `uw-stage2b-moon` branch is context only, not a base.
6. `docs/PROJECT-INDEX.md`; the top entries of `STATUS.md`.
7. Earlier references: GloTEC handover; hub 0.6.26 handover (hub and organic-soil rules); SIGNALS programme handover and close-out, plan rev 2.08, checklist rev 205, master spec.
8. Paused Unified Workspace, to orient only: `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`, the spec rev 3.
9. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`; this close-out's Project-only text `docs/archive/project-2026-12-17/`.

## 6. The lean Project
Ten documents: `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`; SIGNALS reference `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `…-CHECKLIST.md`, `…-MASTER-SPEC-REV1-2026-11-25.md` (kept while C1 public is tracked); paused Unified Workspace `claude/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md`, `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`. The four SIGNALS tiles documents were removed at this close-out after proof (in Git). The Moon assessment's documents join when it starts.

## 7. Folders
- **Repo:** `TheOneTheOnlyTheChad/mother-earth` (Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth` mirrors **main**; synced preserve-first at this close-out (log in `_sync-preserved/`).
  - `_review/`: this thread's packets tidied; unique files in `_review/_retained-2026-12-17-signals-tiles/` (log inside). Kept on purpose: the private SIGNALS packets, the paused Unified Workspace packets, the Sun packets, earlier `_retained-*`.
  - `_preserved/2026-12-17-signals-tiles-branches/`: the private bundle of the five retired tiles branches (holds the excluded ionogram render; never publish).
  - **PRIVATE:** `_source-data/` (including `glotec-chunk-a/`, `signals-*`, the C1 sources and the organic-soil originals). Never commit or publish.
  - `_to_delete/` is Chad's to empty.
- **GPT's folder** `~/Documents/ChatGPT/Mother Earth/`: originals untouched.
- **Collector folder:** `~/mother-earth` (KEYS.md). Never probe it.

## 8. Fresh-container setup and expected results
- **Setup:** attach the repo, clone (`git clone --depth 1`, then `git fetch --unshallow origin main`); commit as `-c user.name=Claude -c user.email=noreply@anthropic.com`; push with `git -c push.negotiate=true push`. `NODE_PATH=/opt/npm-tools/node_modules` for Playwright (add `/usr/local/lib/node_modules_global` and an `npm install --prefix /tmp/npmx pngjs` where a suite needs pngjs); `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/…` in `/home/claude/spike` as before. The magnetic suite needs `SIGNALS_MAGNETIC_SRC` pointing at the staged private `_source-data/signals-magnetic/`.
- **Never delete `/tmp/code-sign`.** Clean only named scratch paths. Stage explicit paths (`signals-swelldir-ui` rewrites `reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/c4-r1-390.png`: restore it with `git checkout` before committing).
- **Section suites load the full page** (`signals.html?design=full`); the viewer's behaviour is in `signals-tiles-proof`.
- **Served comparison on a clean export:** `git archive HEAD | tar -x -C <dir>`, then in it `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-16-glotec-rc-manifest.json --out reviews/evidence/2026-12-17-signals-tiles-rc2-manifest.json --check` → "equal: 204 paths; added 2, changed 21, removed 0".
- **Expected results on main** (rerun only when a change touches them): `signals-tiles-proof` 550/0; `signals-iono-activated` 55/0; `signals-ui` 66/0; `signals-nav` 3886/0; `signals-overview-ui` 46/46; `glotec-ui` 102/0; `historical-gates` 66/0; section suites as record §5. Carried: `signals-s1pair-ui` 0e–0h, `timeline-ui` 1, `animals-tab-ui` (globe.gl) identical on main; `place-ui`, `search-ui` 113/4, `drifters-ui` 24/1 as before.

## 9. Direction notes, exceptions, limits, owner decisions and remaining work
All carried in **`START-HERE.md` §6** with IDs and sources.
- **Owner direction (Chad, 16 Dec; standing context, authorises no work):** `reviews/2026-12-16-chad-direction-current-state-and-history-gpt.md`.
- **SIGNALS experience direction (Chad, 16 Dec):** `reviews/2026-12-16-signals-experience-direction-gpt.md`; GPT's satellite worked example (`reviews/2026-12-16-signals-satellite-worked-example-DESIGN-PROPOSAL-gpt.md`) was the seed of the released viewer. Chad's recorded intention: adapt the proven pattern page by page, each its own decision.
- **SIGNALS tiles limits:** START-HERE §6.3b. **GloTEC limits:** §6.3a.
- **SIGNALS final statuses** as in the SIGNALS close-out §1; **C1 public carried as blocked**, protections unchanged.
- **Unified Workspace (O14):** paused and preserved; resumption is Chad's.
- **Owner decisions:** O1, O2, O3, O5, O6, O7, O8, O9, O14.
- **Rechecks / dated items (raise, don't act):** NOAA GOES XRS re-release **on or after 18 Dec 2026** (C1 gate); organic-soil version check **around 25 Dec** (records-only read; no new schedule or automation); ATAP only **after 15 Jan 2027**, drafted to Chad first.
- **Not authorised:** a Moon or Sun build, data acquisition or provider contact; any site-wide revamp; R12; Unified Workspace resumption; any C1 public step without its gates; hub, Worker, collector or settings changes.

## 10. Next agreed action
- **Chad's selection (17 Dec): Moon next, then Sun.**
- The next thread **sets up access first** (§2), reads in, checks main by `git ls-remote` and the in-force pins (manifest `d9e7780b…2cc`, 204 paths; verifier `3ac4d1c6…eadfef`), and reports its access and limits.
- Then it prepares a **bounded docs-only Moon layout assessment** for GPT's review, on its own branch from main: inventory the existing Moon views, controls, dates, sources, anchors and resource lifecycle, and adapt the central-viewer/tile idea to the Moon experience, reusing the proven workflow and design lessons rather than assuming the SIGNALS host is a drop-in. Carried Moon findings (START-HERE §6.4) are inputs.
- **No Moon build, acquisition or deployment** until the reviewed brief and Chad's separate go. Sun follows Moon as its own decision. No site-wide revamp.
- GPT continues in its current reviewer thread.

## 11. Opener
In the close-out reply, built from `docs/workflow/THREAD-OPENER-TEMPLATE.md` v1.3.
