# Mother Earth: handover after the Moon viewer close-out (18 Dec 2026)

**The Moon viewer is live, verified and closed out.** Eleven tiles in two rails and one globe with a scene key and an inspector are the default view of `moon.html`; `?design=full` keeps the full page, which is also the fallback when the viewer can't load or start. It was released 18 Dec on Chad's Approve line (merge `ea84d311`, served candidate `0f40780d`) after GPT's final RC PASS; live 206/206 on the second pinned run; **GPT post-release PASS 18 Dec, no rollback.** The SIGNALS viewer, GloTEC, hub 0.6.26, SIGNALS' closed programme with C1 public carried as blocked, and the paused Unified Workspace are all unchanged. **Next (Chad, 18 Dec): Sun**, as its own bounded docs-only layout assessment for GPT, on Chad's go. No Sun build.

18 Dec 2026 · Claude. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**.
- **Supersedes** `reviews/2026-12-17-handover-signals-tiles-closeout.md` (stays in Git as the SIGNALS viewer reference; GloTEC, hub and organic-soil references as listed there).
- **Project copy:** `claude/HANDOVER-CURRENT.md`, replaced in place.
- **Close-out record:** `reviews/2026-12-18-moon-tiles-closeout.md`; release record `reviews/2026-12-18-moon-tiles-rc.md` (§9 approval, §10 release, §11 post-release).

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

## 2. Access (Chad, verbatim)
Standing authorization:
> Access (mine, standing): you may use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare for this project, including creating, editing and deleting within the agreed scope. Production still needs my own "Approve: …" line naming the exact candidate commit; GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted.

Earlier wording, still standing (C4 thread, 11 Dec):
> hey bro starting a new thread for mother earth, you have explicit permission from me for github, cloudflare, any documents and folders you need on the mac and in the project files, this macbook is purely for mother earth there is nothing you cannot access on it, send approvals up front and then orientate and we can carry on

**Access setup first (Chad, 14 Dec, verbatim):**
> Access setup first: GitHub and Cloudflare will be open and signed in in your browser pane. Discover and test your available tools, browser pane and Chrome extension before assuming access is missing. Connect `~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads` and `~/mother-earth` with the read/write access needed for your role; leave GPT’s originals untouched. Proactively attach `TheOneTheOnlyTheChad/mother-earth` with read and push access, then verify with `ls-remote` and an up-to-date push dry run. Check Cloudflare access without changing anything. Request all genuinely missing session permissions together up front, including delete permission for Mother Earth and Downloads where needed. Reuse existing grants; report any actual refusal precisely. Never print secrets, probe unrelated folders or empty Trash. Access setup authorises no production release. Finish orientation, report your actual access and limits, then HOLD.

**Repository attachment (standing since 11 Dec):** attach `TheOneTheOnlyTheChad/mother-earth` with read and push at setup; verify with `git ls-remote` and `git push --dry-run`; don't ask Chad again; if blocked, report the rejection and the step needed. Attachment authorises no release.

**Folders and delete (standing):** probe **only** `~/Documents/Mother Earth` and `~/Downloads`; delete needs a per-session grant (one batched request naming both). Never probe GPT's folder or `~/mother-earth`. Never empty Trash. `_to_delete/` is Chad's.

**What this thread (18 Dec) had, as a guide to what to test:**
- **Mac bridge:** the four folders mounted under `$HOME/mnt/` in `device_bash` (Linux, UTC) as `Documents--Mother Earth`, `ChatGPT--Mother Earth`, `Downloads`, `mother-earth`; delete worked in Mother Earth and Downloads once granted. Stage with `device_stage_files` (→ `/mnt/user-data/uploads/<mount>/`); write back with `device_commit_files` from `/mnt/user-data/outputs/` (≤ 25 MB per file: send a hash list and a delta tar for a mirror sync).
- **Built-in browser pane:** signed in to GitHub (TheOneTheOnlyTheChad) and Cloudflare. Used for the live verifier (fetch the pinned verifier from the site, check its sha256, run it unchanged with `(0,eval)`; the 206-path run takes about 1–1.5 minutes and outlasts the tool's 45 s wait, so read `window.<report>` afterwards rather than rerunning), the live smoke checks, and **branch deletion** (GitHub branches page, search the exact branch name; in the narrow pane widen the tab with `resize_window` 1400 × 900, then click the row's button whose `aria-labelledby` text is "Delete branch"; reset to desktop afterwards). A hidden pane defers animation frames: don't use it for timing claims.
- **Chrome extension:** not needed this thread. **Cloudflare:** not touched this thread (no hub, Worker or settings change).
- **Git proxy:** refuses ref deletes (403); pushes to main work. `gh run list` works; the Pages builds API path is refused by the proxy.
- **Workspace network:** allowlist; it cannot reach `*.github.io` or `*.workers.dev`; use the browser pane for live checks. `gh api …/actions/runs?head_sha=` works for Pages run status.
- **Project tool:** read, search, write.

## 3. State and in-force evidence (current pins)
| | |
|---|---|
| Main | The close-out records commits after `e8cd2dee526aba3972bcccce0b352654a721b943` (records only; the full final sha is in the close-out reply and the STATUS addendum). Recheck with `git ls-remote`. |
| **Last page release** | **Moon viewer**, merge `ea84d3119f96ce3f36910208a115f428c2055ef2` (parents `44a5f9ea` and the RC head `455e3122`; served candidate `0f40780dcc0fff0b7a3a7bbd199ee4179e341dad`), 18 Dec, Pages run `50254895802` (10:14:09–10:15:37). Approve line verbatim in `reviews/2026-12-18-moon-tiles-rc.md` §9. |
| **Manifest in force** | `reviews/evidence/2026-12-18-moon-tiles-rc-manifest.json`: **206 paths**, 34,260 B, sha256 `c158d77f22fca9848d58634df0b409a90e9e2dc6bdb7a927816c361ca070a012` (base SIGNALS tiles `d9e7780b…2cc`; added 2, changed 5, removed 0). |
| **Verifier in force** | `reviews/evidence/2026-12-18-moon-tiles-rc-live-verify.js`: 25,675 B, sha256 `0ba4f2b2e738b99d9b27247ce3d8743922ecd61533b5392bd71e3f4b6d4d079a`. Claude: run 1 205/206 (recovered 503), run 2 **206/206 with manifest_ok** (10:18:03–10:19:10); GPT: direct HTTPS 205/206 and 204/206 with recovered 503s and timeouts on unchanged SIGNALS files, every path matched in at least one fresh full pass (composed coverage). |
| Page rollback | `git revert -m 1 ea84d311` on a branch, released only on Chad's Approve line; then the SIGNALS tiles pins (`d9e7780b…2cc`, `3ac4d1c6…eadfef`) apply, 204/204. Without a code change: `moon.html?design=full`. |
| **Hub** | **0.6.26** unchanged (`a9f1529e1a7f92b10015d30bdf63ccd5e4a008afd528d3eef1998600a202b616`, Cloudflare version `1da9aeba`); rollback and settings as `reviews/2026-12-16-handover-hub-forest-wording-closeout.md` §3. No hub, Worker or settings change in this release. |
| SIGNALS viewer, GloTEC | Live and unchanged (`reviews/2026-12-17-handover-signals-tiles-closeout.md` §4; `reviews/2026-12-17-handover-glotec-closeout.md` §4). |
| **C1 (carried as blocked)** | Protected private preview `504a4ded` on `signals-c1-build` (records head `b1201089`); Worker `mother-earth-c1-preview` behind Cloudflare Access; private R2. Untouched. Gates: NOAA/NCEI answer (D4); XRS byte-identity check **due now (on or after 18 Dec)**; public RC; GPT final public review; Chad's public Approve line. |
| Unified Workspace (paused) | `unified-workspace-proposal` `b0b73a45`, `uw-stage2a-proof` `8108fe39`, `uw-stage2b-moon` `739f456c` (the older paused Moon proof, kept), `uw-stage2c-animals` `6db20a99`, `uw-stage2d-earth` `38a7abeb`, `uw-stage2d-earth-draft` `b31991b2`. Untouched; nothing merged or deployed. |
| Branches | **Eighteen**: `main`; O3's seven; O8's two C13; O9's two C1; the six Unified Workspace (`reviews/evidence/2026-12-18-moon-tiles-closeout/branches-after.txt`). The three Moon viewer branches were retired 18 Dec after custody (O17): bundle `~/Documents/Mother Earth/_preserved/2026-12-18-moon-branches/` (`048298da…1041`, restore steps in `README-RESTORE.md`). |
| Organic-soil source | Zenodo 22137130 v1.0.1 pinned; next planned check around 25 Dec (hub handover §4). |

## 4. Moon viewer: what is live and what is not
- **Live:** `moon-tiles.js` (17,827 B) and `moon-tiles.css` (4,138 B), started by a bootstrap in `moon.html` (43,657 B) with SRI; any style-sheet, script or start fault keeps the full page. Eleven tiles in two rails (*The surface*, *South pole*; *LRO, the spacecraft*, *Close looks*) plus Mission and sources. A tile selects an inspector (S) and never changes the globe or fetches; the scene key under the globe shows the map (M), lighting (L), overlays (O) and pending load (P) from the modules' own getters, with About this, Off and Cancel. Navigation uses `replaceState`, so Back to Earth still returns to the Sky. The full-page link `#mt-full` keeps the current `?t=` and query. Public entry points added: `MoonGlobe.resize`, `lroOff`, `litOff`; `MoonScience.off`, `cancel`; `MoonPts.off`; `MoonLroc.off`.
- **Tools:** `phase1/moon-tiles-preview.test.cjs` (192 checks; `BREAK=` modes, `HOSTJS=`), `phase1/moon-tiles-fullpage-link.test.cjs` (9), `phase1/moon-tiles-memory.cjs` (main, released and preview modes); release tooling `phase1/signals/release_manifest.mjs`; `reviews/evidence/2026-12-18-moon-tiles-rc/verifier_local_run.cjs`.
- **Not approved:** a reset control (D9 omitted it); idle render pausing (D8); any disposal or eviction for the texture finding; the pattern on Sun or other pages (each its own decision).
- **Limits:** START-HERE §6.3c (173 B host headroom; texture finding; availability observations and evidence qualifications; layout measurements; untested platforms; carried Moon findings).

## 5. Reading order
1. Memory, then the Project's `preferences.md` memory file and past chats.
2. `START-HERE.md` (§2 live state; §5 direction and next action; §6 open items, §6.3c Moon viewer, §6.3b SIGNALS viewer and §6.3a GloTEC limits, §6.4 Sun row).
3. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3; `docs/HUB-DEPLOY-RULE.md` before any hub work.
4. This handover and the close-out `reviews/2026-12-18-moon-tiles-closeout.md`; record `reviews/2026-12-18-moon-tiles-rc.md`; GPT's post-release review `reviews/2026-12-18-moon-tiles-post-release-review-gpt.md` (its close-out section frames the Sun step).
5. **For the Sun assessment:** the Moon assessment rev 2.1 (`docs/concepts/MOON-LAYOUT-ASSESSMENT.md`; the scene/inspector state contract §3.6, routing §4, acceptance cases §7.1) and preview record rev 3 (`docs/concepts/MOON-TILES-PREVIEW.md`) as lessons, not a template; the SIGNALS tiles assessment rev 2; the Sun records (`docs/PROJECT-INDEX.md` Sun rows; START-HERE §6.4 Sun row: B/IS☉IS held on `sun-isois-proto`, the ~0.85° longitude offset, `SunGlobe._probe()`, idle render pausing deferred; `reviews/2026-12-01-sun-handover-after-additions.md` §5–§6; `docs/concepts/SUN-CHECKLIST.md`).
6. `docs/PROJECT-INDEX.md`; the top entries of `STATUS.md`.
7. Earlier references: SIGNALS tiles handover; GloTEC handover; hub 0.6.26 handover (hub and organic-soil rules); SIGNALS programme handover and close-out, plan rev 2.08, checklist rev 205, master spec.
8. Paused Unified Workspace, to orient only: `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`, the spec rev 3.
9. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`.

## 6. The lean Project
Ten documents: `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`; SIGNALS reference `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `…-CHECKLIST.md`, `…-MASTER-SPEC-REV1-2026-11-25.md` (kept while C1 public is tracked); paused Unified Workspace `claude/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md`, `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`. The Moon assessment's Project copy (rev 2, superseded by rev 2.1 in Git) was removed at this close-out. The Sun assessment's documents join when it starts.

## 7. Folders
- **Repo:** `TheOneTheOnlyTheChad/mother-earth` (Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth` mirrors **main**; synced preserve-first at this close-out (log in `_sync-preserved/`).
  - `_review/`: this thread's Moon packets tidied; unique files in `_review/_retained-2026-12-18-moon-tiles/` (`SHA256SUMS` inside; log `reviews/evidence/2026-12-18-moon-tiles-closeout/mac-review-cleanup.md`). Kept on purpose: the private SIGNALS packets, the paused Unified Workspace packets (including the 14 Dec `stage2b-moon` packets), the Sun packets, earlier `_retained-*`.
  - `_preserved/2026-12-18-moon-branches/`: the private bundle of the three retired Moon branches; `_preserved/2026-12-17-signals-tiles-branches/` as before (holds the excluded ionogram render; never publish).
  - **PRIVATE:** `_source-data/`. Never commit or publish.
  - `_to_delete/` is Chad's to empty.
- **GPT's folder** `~/Documents/ChatGPT/Mother Earth/`: originals untouched.
- **Collector folder:** `~/mother-earth` (KEYS.md). Never probe it.

## 8. Fresh-container setup and expected results
- **Setup:** attach the repo, clone (`git clone --depth 1`, then `git fetch --unshallow origin`; **a shallow clone makes incomplete bundles**: unshallow before any `git bundle`, as found at this close-out); commit as `-c user.name=Claude -c user.email=noreply@anthropic.com`; push with `git -c push.negotiate=true push`. `NODE_PATH=/opt/npm-tools/node_modules` for Playwright (add `/usr/local/lib/node_modules_global` and an `npm install --prefix /tmp/npmx pngjs` where a suite needs pngjs); `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/…` in `/home/claude/spike` as before. The magnetic suite needs `SIGNALS_MAGNETIC_SRC` pointing at the staged private `_source-data/signals-magnetic/`.
- **Never delete `/tmp/code-sign`.** Clean only named scratch paths. Stage explicit paths (`signals-swelldir-ui` rewrites `reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/c4-r1-390.png`: restore it with `git checkout` before committing).
- **Section suites load the full page** (`signals.html?design=full`, `moon.html?design=full`); the viewers' behaviour is in `signals-tiles-proof` and `moon-tiles-preview`. Moon suites need fonts `@fontsource/ibm-plex-mono` and `@fontsource/barlow-condensed` in `/home/claude/spike` and hard-code port 8899: run them one at a time against one static server.
- **Served comparison on a clean export:** `git archive HEAD | tar -x -C <dir>`, then in it `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-17-signals-tiles-rc2-manifest.json --out reviews/evidence/2026-12-18-moon-tiles-rc-manifest.json --candidate 0f40780dcc0fff0b7a3a7bbd199ee4179e341dad --check` → "equal: 206 paths; added 2, changed 5, removed 0".
- **Expected results on main** (rerun only when a change touches them): `moon-tiles-preview` 192/0; `moon-tiles-fullpage-link` 9/0; `brand-ui` 2204/0; `tides-nav` 2434/448 (carried, identical on old main); `signals-tiles-proof` 550/0; `signals-iono-activated` 55/0; `signals-ui` 66/0; `signals-nav` 3886/0; `signals-overview-ui` 46/46; `glotec-ui` 102/0; `historical-gates` 66/0; section suites as record §5. Carried: `signals-s1pair-ui` 0e–0h, `timeline-ui` 1, `animals-tab-ui` (globe.gl) identical on main; `place-ui`, `search-ui` 113/4, `drifters-ui` 24/1 as before.

## 9. Direction notes, exceptions, limits, owner decisions and remaining work
All carried in **`START-HERE.md` §6** with IDs and sources.
- **Owner direction (Chad, 16 Dec; standing context, authorises no work):** `reviews/2026-12-16-chad-direction-current-state-and-history-gpt.md`.
- **SIGNALS experience direction (Chad, 16 Dec):** `reviews/2026-12-16-signals-experience-direction-gpt.md`; GPT's satellite worked example (`reviews/2026-12-16-signals-satellite-worked-example-DESIGN-PROPOSAL-gpt.md`). Chad's recorded intention: adapt the proven pattern page by page, each its own decision (SIGNALS 17 Dec, Moon 18 Dec; Sun next).
- **Limits:** Moon viewer START-HERE §6.3c; SIGNALS viewer §6.3b; GloTEC §6.3a.
- **Texture count (separate finding, Moon):** 1 → 9 → 17 also on exact old main; real-device impact unproven; untriaged; Chad's decision.
- **SIGNALS final statuses** as in the SIGNALS close-out §1; **C1 public carried as blocked**, protections unchanged.
- **Unified Workspace (O14):** paused and preserved; resumption is Chad's.
- **Owner decisions:** O1, O2, O3, O5, O6, O7, O8, O9, O14.
- **Rechecks / dated items (raise, don't act):** NOAA GOES XRS re-release, **due now (on or after 18 Dec 2026)** (C1 gate; a Sun assessment or this close-out is no approval to perform it); organic-soil version check **around 25 Dec** (records-only read; no new schedule or automation); ATAP only **after 15 Jan 2027**, drafted to Chad first.
- **Not authorised:** a Sun build, data acquisition or provider contact; any site-wide revamp; R12; Unified Workspace resumption; any C1 public step without its gates; hub, Worker, collector or settings changes; a texture-finding fix.

## 10. Next agreed action
- **Chad (18 Dec): "Close Moon fully, then we’ll tackle the Sun layout assessment."**
- The next thread **sets up access first** (§2), reads in, checks main by `git ls-remote` and the in-force pins (manifest `c158d77f…a012`, 206 paths; verifier `0ba4f2b2…079a`), and reports its access and limits, then holds for Chad's go.
- On his go it prepares a **bounded docs-only Sun layout assessment** for GPT's review, on its own branch from main: inventory the existing Sun views, controls, dates, sources, anchors and resource lifecycle (the Sun globe, the reference image, Parker Solar Probe, WISPR still), and assess the tile/central-viewer idea for the Sun experience, reusing the Moon and SIGNALS lessons rather than assuming either host is a drop-in. The held Sun items (B/IS☉IS, carried findings) are inputs, not work.
- **No Sun build, acquisition or deployment** until the reviewed brief and Chad's separate go. No site-wide revamp.
- GPT continues in its current reviewer thread.

## 11. Opener
In the close-out reply, built from `docs/workflow/THREAD-OPENER-TEMPLATE.md` v1.3.
