# Mother Earth: handover after the Sun viewer close-out (18 Dec 2026)

**The Sun viewer is live, verified and its release is closed out.** `sun.html` now opens with six tiles in two rails and one central viewer (the Sun globe, the Parker drawing or the WISPR still, each a released section moved whole), plus an inspector. `?design=full` keeps the full page, which is also the fallback when the viewer can't load or start. It was released on 18 Dec on Chad's Approve line (merge `c92b39db`, served candidate `31b87843`), after GPT's final RC PASS. The live check passed 208/208. **GPT's post-release review: PASS, no rollback.** The **Sun programme stays open**: S15 is held for B's disposition, and the deferred Sun work is carried (§9). The Moon viewer, the SIGNALS viewer, GloTEC and hub 0.6.26 are unchanged. SIGNALS stays closed with C1 public carried as blocked, and Unified Workspace stays paused. **HOLD for Chad's next instruction.**

18 Dec 2026 · Claude. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**.
- **Supersedes** `reviews/2026-12-18-handover-moon-tiles-closeout.md` (stays in Git as the Moon viewer reference; SIGNALS viewer, GloTEC, hub and organic-soil references as listed there).
- **Project copy:** `claude/HANDOVER-CURRENT.md`, replaced in place.
- **Close-out record:** `reviews/2026-12-18-sun-tiles-closeout.md`; release record `reviews/2026-12-18-sun-tiles-rc.md` (§0 approval, §10 release, §11 post-release).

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

**What this thread (18 Dec, Sun) had, as a guide to what to test:**
- **Mac bridge:** the four folders mounted under `$HOME/mnt/` in `device_bash` (Linux, UTC) as `Documents--Mother Earth`, `ChatGPT--Mother Earth`, `Downloads`, `mother-earth`; delete worked in Mother Earth and Downloads once granted. Stage with `device_stage_files` (→ `/mnt/user-data/uploads/<mount>/`); write back with `device_commit_files` from `/mnt/user-data/outputs/` (≤ 25 MB per file: send a hash list and a delta tar for a mirror sync).
- **Built-in browser pane:** signed in to GitHub (TheOneTheOnlyTheChad) and Cloudflare. Used for the live verifier (fetch the pinned verifier from the site, check its sha256, run it unchanged with `(0,eval)`; the 206-path run takes about 1–1.5 minutes and outlasts the tool's 45 s wait, so read `window.<report>` afterwards rather than rerunning), the live smoke checks, and **branch deletion** (GitHub branches page, search the exact branch name; in the narrow pane widen the tab with `resize_window` (1280 × 900 worked), read the row's button whose `aria-labelledby` text is "Delete branch" by its position and click it after a screenshot; `find` refs to that button sit off-screen; reset to desktop afterwards). A background or hidden pane tab may not run page work as a fronted tab does (the Sun release's full-page scroll-load did not fire until the tab was fronted; cause not isolated): front the tab for UI checks and don't use it for timing claims. **In-page downloads can land in `~/Downloads` after a save dialog Claude can't see**: check later, by hash.
- **Chrome extension:** not needed this thread. **Cloudflare:** not touched this thread (no hub, Worker or settings change).
- **Git proxy:** refuses ref deletes (403); pushes to main work. `gh run list` works; the Pages builds API path is refused by the proxy.
- **Workspace network:** allowlist; it cannot reach `*.github.io` or `*.workers.dev`; use the browser pane for live checks. Local Playwright harnesses that map hosts with `--host-resolver-rules` must run with the proxy variables unset (`env -u HTTPS_PROXY -u https_proxy …`), or Chromium tunnels through the proxy and the mapping is ignored. `gh api …/actions/runs?head_sha=` works for Pages run status.
- **Project tool:** read, search, write.

## 3. State and in-force evidence (current pins)
| | |
|---|---|
| Main | The close-out records commits after `6caaf83e47e488d58223bf8f00167e5ed8b1ae74` (records only; the full final sha is in the close-out reply and the STATUS addendum). Recheck with `git ls-remote`. |
| **Last page release** | **Sun viewer**, merge `c92b39db1bcd5e061c19521126dd1da82d67be49` (parents `8bfffe22` and the final-review filing head `a447c7a5`; served candidate `31b8784345b0748c7f1baf30fe304e280113008e`), 18 Dec, Pages run `50311082613` (16:03:33–16:05:31). Approve line verbatim in `reviews/2026-12-18-sun-tiles-rc.md` §0. |
| **Manifest in force** | `reviews/evidence/2026-12-18-sun-tiles-rc-manifest.json`: **208 paths**, 34,458 B, sha256 `6800446f515242d50582b38038774eda22538c6bdea7ac83a3526750e6fbff0c` (base Moon tiles `c158d77f…a012`; added 2, changed 4, removed 0). |
| **Verifier in force** | `reviews/evidence/2026-12-18-sun-tiles-rc-live-verify.js`: 25,853 B, sha256 `76c58a2de0f3497dc3dbb7af03962b71d34325effda584d633c905aa2c97cb86`. Claude: **208/208 with manifest_ok** (16:05:50–16:06:57, one run, raw result saved). GPT: audit of that result and a fresh bounded six-path check with both pins. |
| Page rollback | `git revert -m 1 c92b39db` on a branch, released only on Chad's Approve line; then the Moon tiles pins (`c158d77f…a012`, `0ba4f2b2…079a`) apply, 206/206. Without a code change: `sun.html?design=full`. |
| **Hub** | **0.6.26** unchanged (`a9f1529e1a7f92b10015d30bdf63ccd5e4a008afd528d3eef1998600a202b616`, Cloudflare version `1da9aeba`); rollback and settings as `reviews/2026-12-16-handover-hub-forest-wording-closeout.md` §3. No hub, Worker or settings change in this release. |
| Moon viewer, SIGNALS viewer, GloTEC | Live and unchanged (`reviews/2026-12-18-handover-moon-tiles-closeout.md` §4; `reviews/2026-12-17-handover-signals-tiles-closeout.md` §4; `reviews/2026-12-17-handover-glotec-closeout.md` §4). |
| **C1 (carried as blocked)** | Protected private preview `504a4ded` on `signals-c1-build` (records head `b1201089`); Worker `mother-earth-c1-preview` behind Cloudflare Access; private R2. Untouched. Gates: NOAA/NCEI answer (D4); XRS byte-identity check **due now (on or after 18 Dec)**; public RC; GPT final public review; Chad's public Approve line. |
| Unified Workspace (paused) | `unified-workspace-proposal` `b0b73a45`, `uw-stage2a-proof` `8108fe39`, `uw-stage2b-moon` `739f456c`, `uw-stage2c-animals` `6db20a99`, `uw-stage2d-earth` `38a7abeb`, `uw-stage2d-earth-draft` `b31991b2`. Untouched; nothing merged or deployed. |
| `sun-isois-proto` | `95115389` (B / IS☉IS private prototype, code only; one of O3's seven): kept, untouched. |
| Branches | **Eighteen**: `main`; O3's seven (including `sun-isois-proto`); O8's two C13; O9's two C1; the six Unified Workspace (`reviews/evidence/2026-12-18-sun-tiles-closeout/branches-after.txt`). The three Sun viewer branches were retired 18 Dec after custody (O18): bundle `~/Documents/Mother Earth/_preserved/2026-12-18-sun-branches/` (`226f3a84…96ff`, restore steps in `README-RESTORE.md`, which also holds the superseded RC build `d4fd554d`/`7aeb6c99`). |
| Organic-soil source | Zenodo 22137130 v1.0.1 pinned; next planned check around 25 Dec (hub handover §4). |

## 4. Sun viewer: what is live and what is not
- **Live:** `sun-tiles.js` (13,308 B) and `sun-tiles.css` (3,206 B), started by an SRI bootstrap in `sun.html` (17,531 B) that sets `ME_WISPR_DEFER` unless `design=full`. Any style-sheet, script, fingerprint or start fault, or 15 s without a start, gives the full page (`__stFallback` releases the deferral and calls `WisprStill.auto()`).
  - **Tiles:** six, in two rails: *The Sun* (Reference picture, Recent picture, Which spacecraft) and *Parker Solar Probe* (Where Parker flew, What Parker measured, What Parker saw).
  - **Stages:** three, each a released section moved whole: globe `#sun-globe`; drawing `#craft-view` with `#pd-state`, `#pd-read` and the measurement caveat; still `#wispr-still`. Mission and Sources stay below.
  - **Behaviour:** tiles never fetch or change what is drawn. The WISPR still loads only on "Show the image (39 KB)", and focus moves to its heading. Badges use committed state only; a late chart failure repaints via `#parker-data[data-ready]`. Navigation uses `replaceState`.
  - **Full-page link:** "All on one page" (`#st-full`) is a real `href` that follows the slider's time and the query, and is translated to the released anchors.
  - **Public entry points:** `SunGlobe.drawn()`, `SunGlobe.resize()`, `me:sun-map`; `WisprStill.load/state/auto`, `me:wispr`.
  - **Module URLs:** the three changed modules load at `?v=202612181930`, distinct from the old main.
- **Tools:**
  - `phase1/sun-tiles-preview.test.cjs`: 173 checks; `BREAK=` modes (16), `ONLY=new`, `REVIEWED_HEAD=`, `STOP_FIRST`, `MEASURE_OUT`.
  - `phase1/sun-tiles-memory.cjs`: main, released and preview modes, with backing-store accounting.
  - `phase1/sun-tiles-rc-cache.cjs`: fresh, old-cache and `?design=full` checks on a real max-age server.
  - Release tooling: `phase1/signals/release_manifest.mjs`; `reviews/evidence/2026-12-18-sun-tiles-rc/verifier_local_run.cjs`.
- **Not approved:**
  - B / IS☉IS public numbers;
  - idle render pausing (D10, S12);
  - eviction of the released page's retained buffers;
  - collapsing the long globe notes on phones (a separate design change);
  - any new data, source, provider contact or acquisition;
  - the pattern on other pages (each its own decision).
- **Limits:** START-HERE §6.3d.

## 5. Reading order
1. Memory, then the Project's `preferences.md` memory file and past chats.
2. `START-HERE.md`:
   - §2 live state;
   - §5 direction and next action;
   - §6 open items;
   - limits: §6.3d Sun viewer, §6.3c Moon viewer, §6.3b SIGNALS viewer, §6.3a GloTEC;
   - §6.4 Sun row.
3. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3; `docs/HUB-DEPLOY-RULE.md` before any hub work.
4. The Sun viewer documents:
   - this handover and the close-out `reviews/2026-12-18-sun-tiles-closeout.md`;
   - the record `reviews/2026-12-18-sun-tiles-rc.md`;
   - GPT's post-release review `reviews/2026-12-18-sun-tiles-post-release-review-gpt.md`;
   - assessment `docs/concepts/SUN-LAYOUT-ASSESSMENT.md` rev 2.1 (D1–D10);
   - preview record `docs/concepts/SUN-TILES-PREVIEW.md` rev 2 (with the RC corrections).
5. **For any further Sun work:**
   - `docs/concepts/SUN-CHECKLIST.md` rev 4 (S9/S11 B, S12–S15);
   - `docs/concepts/SUN-ADDITIONS-B-PRIVATE-BUILD-PROPOSAL.md`;
   - `reviews/2026-12-01-sun-handover-after-additions.md` §5–§6.
6. `docs/PROJECT-INDEX.md`; the top entries of `STATUS.md`.
7. Earlier references:
   - Moon viewer handover; SIGNALS tiles handover; GloTEC handover;
   - hub 0.6.26 handover (hub and organic-soil rules);
   - SIGNALS programme handover and close-out, plan rev 2.08, checklist rev 205, master spec.
8. Paused Unified Workspace, to orient only: `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`, the spec rev 3.
9. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`.

## 6. The lean Project
Ten documents:
- core: `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`;
- SIGNALS reference: `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `…-CHECKLIST.md`, `…-MASTER-SPEC-REV1-2026-11-25.md` (kept while C1 public is tracked);
- paused Unified Workspace: `claude/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md`, `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`.

The Sun layout assessment and preview record were working copies for the reviews; they were removed at this close-out, and their final texts are on main.

## 7. Folders
- **Repo:** `TheOneTheOnlyTheChad/mother-earth` (Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth` mirrors **main**; it was synced preserve-first at this close-out (log in `_sync-preserved/`).
  - `_review/`: this thread's Sun viewer packets are tidied. Their unique files are in `_review/_retained-2026-12-18-sun-tiles/` (`SHA256SUMS` and `CLEANUP-LOG.txt` inside; log `reviews/evidence/2026-12-18-sun-tiles-closeout/mac-review-cleanup.md`). Kept on purpose: the older Sun packets, the private SIGNALS packets, the paused Unified Workspace packets and the earlier `_retained-*`.
  - `_preserved/2026-12-18-sun-branches/`: the private bundle of the three retired Sun viewer branches and the superseded RC build. `_preserved/2026-12-18-moon-branches/` and `_preserved/2026-12-17-signals-tiles-branches/` are as before (the latter holds the excluded ionogram render; never publish).
  - **PRIVATE:** `_source-data/`. Never commit or publish.
  - `_to_delete/` (top level) is Chad's to empty.
- **GPT's folder** `~/Documents/ChatGPT/Mother Earth/`: originals untouched.
- **Collector folder:** `~/mother-earth` (KEYS.md). Never probe it.

## 8. Fresh-container setup and expected results
- **Setup:** attach the repo, clone (`git clone --depth 1`, then `git fetch --unshallow origin`; **a shallow clone makes incomplete bundles**: unshallow before any `git bundle`, as found at this close-out); commit as `-c user.name=Claude -c user.email=noreply@anthropic.com`; push with `git -c push.negotiate=true push`. `NODE_PATH=/opt/npm-tools/node_modules` for Playwright (add `/usr/local/lib/node_modules_global` and an `npm install --prefix /tmp/npmx pngjs` where a suite needs pngjs); `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/…` in `/home/claude/spike` as before. The magnetic suite needs `SIGNALS_MAGNETIC_SRC` pointing at the staged private `_source-data/signals-magnetic/`.
- **Never delete `/tmp/code-sign`.** Clean only named scratch paths. Stage explicit paths (`signals-swelldir-ui` rewrites `reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/c4-r1-390.png`: restore it with `git checkout` before committing).
- **Section suites load the full page** (`signals.html?design=full`, `moon.html?design=full`; the Sun suites strip `sun.html`'s bootstrap or load `?design=full`); the viewers' behaviour is in `signals-tiles-proof`, `moon-tiles-preview` and `sun-tiles-preview`. Moon suites need fonts `@fontsource/ibm-plex-mono` and `@fontsource/barlow-condensed` in `/home/claude/spike` and hard-code port 8899: run them one at a time against one static server.
- **Served comparison on a clean export:** `git archive HEAD | tar -x -C <dir>`, then in it `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-18-moon-tiles-rc-manifest.json --out reviews/evidence/2026-12-18-sun-tiles-rc-manifest.json --candidate 31b8784345b0748c7f1baf30fe304e280113008e --check` → "equal: 208 paths; added 2, changed 4, removed 0" (run it in the export: in a working tree with other edits it reports them).
- **Expected results on main** (rerun only when a change touches them): `sun-tiles-preview` 173/0 (globe.gl and pngjs from `/home/claude/spike`); `sun-tiles-rc-cache` 46/0 (`node phase1/sun-tiles-rc-cache.cjs <main export> <old-URL export> <candidate export>`, self-signed cert in `/tmp/certs`, proxy variables unset); `wispr-still-ui` 22/0; `sun-globe` 103/0, `sun-reference-ui` 120/0, `parker-data-ui` 52/0 (full page); `moon-tiles-preview` 192/0; `moon-tiles-fullpage-link` 9/0; `brand-ui` 2204/0; `tides-nav` 2434/448 (carried, identical on old main); `signals-tiles-proof` 550/0; `signals-iono-activated` 55/0; `signals-ui` 66/0; `signals-nav` 3886/0; `signals-overview-ui` 46/46; `glotec-ui` 102/0; `historical-gates` 66/0; section suites as record §5. Carried: `signals-s1pair-ui` 0e–0h, `timeline-ui` 1, `animals-tab-ui` (globe.gl) identical on main; `place-ui`, `search-ui` 113/4, `drifters-ui` 24/1 as before.

## 9. Direction notes, exceptions, limits, owner decisions and remaining work
All carried in **`START-HERE.md` §6** with IDs and sources.
- **Owner direction (Chad, 16 Dec; standing context, authorises no work):** `reviews/2026-12-16-chad-direction-current-state-and-history-gpt.md`.
- **SIGNALS experience direction (Chad, 16 Dec):** `reviews/2026-12-16-signals-experience-direction-gpt.md`; GPT's satellite worked example (`reviews/2026-12-16-signals-satellite-worked-example-DESIGN-PROPOSAL-gpt.md`). Chad's recorded intention: adapt the proven pattern page by page, each its own decision (SIGNALS 17 Dec, Moon 18 Dec, Sun 18 Dec).
- **Limits:** Sun viewer START-HERE §6.3d; Moon viewer §6.3c; SIGNALS viewer §6.3b; GloTEC §6.3a.
- **Deferred Sun work (Sun programme open; `docs/concepts/SUN-CHECKLIST.md` rev 4):**
  - **S9/S11 B**, one IS☉IS energetic-particle series: a private prototype on `sun-isois-proto` only. Before any release it needs the use question answered, a B release brief (rebase onto main, asset integrity pin, full row validation, synthetic edge cases, midpoint precision), GPT review and Chad's Approve line. The enquiry to McComas (30 Nov) has no recorded reply.
  - **S12** idle render pausing (shared with Moon).
  - **S13** real-phone, Safari, screen-reader and hardware-GPU checks.
  - **S14, S14a, S14b** test debt.
  - **S15** overall Sun close-out, held for B.
  - Carried findings: F1 (recent prefetch in Reference mode); the ~0.85° longitude offset; `SunGlobe._probe()` in page code.
- **Texture count (separate finding, Moon):** 1 → 9 → 17, also on exact old main; Chad's decision.
- **SIGNALS final statuses** as in the SIGNALS close-out §1; **C1 public carried as blocked**, protections unchanged.
- **Unified Workspace (O14):** paused and preserved; resumption is Chad's.
- **Owner decisions:** O1, O2, O3, O5, O6, O7, O8, O9, O14.
- **Rechecks and dated items (raise, don't act):**
  - NOAA GOES XRS re-release, **due now (on or after 18 Dec 2026)**: a C1 gate needing a separate instruction.
  - Organic-soil version check **around 25 Dec** (records-only read; no new schedule or automation).
  - ATAP only **after 15 Jan 2027**, drafted to Chad first.
- **Not authorised:**
  - B / IS☉IS release work, data acquisition or provider contact;
  - the XRS recheck, Timeline or any other feature;
  - any site-wide revamp; R12; Unified Workspace resumption;
  - any C1 public step without its gates;
  - hub, Worker, collector or settings changes;
  - a texture-finding fix.

## 10. Next agreed action
- **Chad (18 Dec): "Close the viewer release, carry deferred Sun work, then HOLD."**
- The next thread **sets up access first** (§2), reads in, checks main by `git ls-remote` and the in-force pins (manifest `6800446f…bfff0c`, 208 paths; verifier `76c58a2d…cb86`), reports its access and limits, and **holds for Chad's next instruction**.
- Nothing starts without his go: no B work, no XRS recheck, no Timeline or other feature.
- GPT continues in its current reviewer thread.

## 11. Opener
In the close-out reply, built from `docs/workflow/THREAD-OPENER-TEMPLATE.md` v1.3.
