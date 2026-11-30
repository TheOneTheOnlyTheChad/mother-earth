# HANDOVER — Mother Earth: Moon spec after item 12b (one pass of LOLA laser returns released and closed)

Written 30 Nov 2026 at the close of the 12b thread (close-out served check 06:00:07 UTC / 08:00 SAST, clock reading).
- Repo copy: `reviews/2026-11-30-moon-handover-after-12b.md`. Project copy: `claude/HANDOVER-MOON-AFTER-12B.md`.
- It supersedes `reviews/2026-11-29-moon-handover-after-12a.md`, which stays in the repo as history. The older Project handovers (`claude/HANDOVER-MOON-AFTER-12A.md`, `-MINIRF`, `-LAMP`) can be removed to free Project space when Chad wishes.

**What the next thread does first, and only this:** read in, establish current main and a clean tree, discover and check its tools and access, and report to Chad when oriented.
- **Do not** deploy, download any data, run broad test suites, or start another assessment or feature just because a handover arrived.
- **Next agreed action:** Moon **12c** (terrain displacement), a **docs-only feasibility assessment**, then **GPT's review**, before any acquisition or build. Start it only when Chad sends his own go (§9). Then the Moon close-out record. **Sun and Parker wait until Chad accepts the full Moon close-out.**
- Work one item at a time.

## 1. Roles

- **Chad** owns the project and approves. Production actions need **his own line, "Approve: …", naming the exact candidate commit**. Production means merges, pushing `main` with page changes (pushing main publishes the page) and hub deploys.
  - GPT's text relayed by Chad, including its "suggested approval line", is never Chad's approval by itself. A line Chad sends himself ("Go:", "Approve:", or a message he sends as his instruction) is his.
- **Claude** implements, tests, deploys (only after approval), verifies and keeps the records.
- **GPT** reviews independently. Its reviews arrive as files in the Mac's `~/Documents/ChatGPT/Mother Earth/` and are filed unchanged in `reviews/`, with the sha256 checked against the Mac copy. Messages to GPT give paths and commits, not pasted content.
- **Talk style:**
  - call him "bro"; bottom line first; no apologies;
  - times in SAST taken from a real clock; in records, a clock reading or a time labelled "commit time", never an estimate;
  - say up front when he must be at the Mac;
  - warn early about long runs (a full release validation takes about 40–90 min in three lanes);
  - preserve Mac copies before overwriting; delete merged branches without asking; close-out stages superseded review copies for the Trash.

## 2. Read in, in this order

1. Memory and past chats: this is not a fresh sandbox.
2. `START-HERE.md`:
   - the top "Live page" line (12b, merge `3685c6f`);
   - "Testing and acquisition rules added 26 Nov 2026";
   - the lessons blocks **Moon 12b (1–7)** and Moon 12a (1–6), then Mini-RF, LAMP and LEND as needed;
   - the "Current Moon handover" line (points here).
3. `HANDOVER.md`: the line "MOON 12b … CLOSED" and the "RELEASED" line beneath it.
4. `STATUS.md`: the 30 Nov entries, newest first, down to the 29 Nov 12a close-out.
5. **`docs/concepts/MOON-LRO-SCIENCE-CHECKLIST.md` rev 68** (the Project copy `claude/concepts/MOON-LRO-SCIENCE-CHECKLIST.md` carries the same text): the programme record; §12 holds 12a–c.
6. `reviews/2026-11-30-moon-lolapts-release.md` (release record), then `reviews/2026-11-30-moon-lolapts-release-rc-gpt-review.md` (GPT's release PASS and its carried limitation).
7. The 12b trail, only as needed:
   - `docs/concepts/MOON-LOLA-RDR-ASSESSMENT.md` rev 3.1, then `docs/concepts/MOON-LOLA-RDR-PROPOSAL.md` rev 2;
   - `reviews/2026-11-29-moon-lolapts-ui-preview.md` (preview; GPT HOLD), then `reviews/2026-11-30-moon-lolapts-ui-fix.md` (R1/R2; GPT PASS), then `reviews/2026-11-30-moon-lolapts-release-rc.md` (RC; GPT PASS);
   - the GPT reviews for each, and `docs/research/moon-12b/`.
8. For 12c:
   - checklist §12, row "12c Terrain displacement (requirement 4)";
   - the original brief `docs/concepts/MOON-LRO-SCIENCE-BRIEF-GPT-2026-11-25.md` (requirement 4, and its "state the exaggeration and measure performance");
   - `docs/concepts/MOON-LRO-SCIENCE-PROPOSAL.md` §9 (why displacement was excluded from the height release).
9. This note.

## 3. Live state (30 Nov, close-out)

- **main:** `d4704e2` (release records) plus the close-out commit that carries this note. Recheck with `git ls-remote origin main`: other threads push docs to main.
- **12b release:**

| | |
|---|---|
| Reviewed commit | **`f7584e54741021845d39663cec4b44b7685e89f7`**: GPT release review PASS (`reviews/2026-11-30-moon-lolapts-release-rc-gpt-review.md`, sha256 `ed51c97b…c491`) |
| Approved commit | the same. Chad: "Approve: release Moon 12b LOLA detector returns from moon-lolapts-ui at f7584e54741021845d39663cec4b44b7685e89f7 to main, page only; no hub deployment." |
| Merged / deployed | merge **`3685c6ffbef5e2ec5397babe2d16a87793c9b41d`** (`--no-ff` of `f7584e5` into main `148045a`, which held only records since the candidate's base `32ba17a`), pushed 05:42:30 UTC. Served files byte-identical to `f7584e5` |
| Served manifest (the comparison in force) | **`reviews/evidence/2026-11-30-moon-lolapts-manifest.json`, 61 files, sha256 `dec135c95ff83e3eef6270111cea82779041bbd6de582ac94d047b8f1a06dacd`** |
| Served checks | **61/61** at 05:44:49 UTC and again at close-out, 06:00:07 UTC, in the browser pane. Each time the live manifest's sha256 was checked first, then status, bytes and sha256 per file (no-store, cache-busting query) |
| Live check | after the intro settled: off by default with no request; one 81,554 B request on first use; a real marker click gave frame 16:32:44 UTC, all five returns equal to the reviewed file; stepping; LRO note and height coexistence; closing freed everything; cached reopening with no request; Details live |
| Rollback | `git revert -m 1 3685c6f` |
| Hub | untouched (0.6.25); no Moon work touches it |

- **What 12b is:**
  - LOLA RDR `LOLARDR_132161507.DAT` (orbit 18700, 4 Aug 2013, V1.04), frozen usable rule, every 28th frame: 5,813 returns in 2,070 frames, about 16:12–16:58 UTC;
  - markers in the height colours, with a dark outline for legibility only (not footprints, strip width or coverage);
  - a grouped frame readout: return height, its V3.1 0.125° cell (fixed identity as of 29 Nov, embedded at build) and the difference (consistency, not accuracy);
  - "Turn to the 2013 pass"; the June 2026 one-orbit NOFIRE finding in Sources only.
  - Files: `moonpts.js` (new), the `moonglobe.js` ordered click dispatcher, `moonsci.css`, `moon.html`, `sources.html#moonlolapts`, `assets/moon/lola/lolapts2-132161507-s28-R1.bin.gz` (81,554 B, `649accc3…`; raw 113,418 B, `18927bba…`).
  - Builder `phase1/moonsci/build_lolapts.py --check` / `--negative`, which needs the retained sources staged from the Mac.
  - 131 particle sets, about 132 draw calls on against 1 off (software renderer).
- **Earlier Moon releases** (page only; their manifests kept as records): height V3.0 `d6a26b6`; temperature `0622e80`; LROC `8e7d262`; Sky zoom-out picture `1280c0d`; CRaTER `ba41c8a`; LEND `25993bf` plus rounding `4b646ea`; LAMP `bc657d0`; Mini-RF `ad0dff9`; 12a V3.1 height `33b5c3c`.
- **Animals suite pins** (`phase1/animals-tab-ui.test.cjs`, **327 checks, 31 tamper breaks**):
  - `LP_MAIN` `7d41ab8` / `LP_PARENT` `32ba17a` hold 13e moon.html (12b), 13e sources.html (12b), 13q (moonglobe.js through `LP_MAIN` → `L8_MAIN` → `MH_MAIN`), 13am (44 literal files) and 13an;
  - the chain behind (`L8_MAIN`, `MR_MAIN`, …) is unchanged.
  - **Any later edit to `index.html`, `skyscene.js`, `sources.html`, `moon.html`, `moonsci.js`, `moonglobe.js` or `craft.js` needs a narrow pin-maintenance commit** (its parent the payload commit, touching this suite only) and an Animals rerun **on full history (`git fetch --depth=1000`)**.
- `node phase1/moonsci/served_manifest.mjs --check` on main: "moon lolapts manifest: 61 files (40 root page files + 21 assets) match this tree". **Use only `--check` or `--pane`:** with no recognised flag it rewrites the manifest.

## 4. Moon checklist status (rev 68)

| # | Item | Status |
|---|---|---|
| 1 | Existing appearance, orientation, polar disclosure, lighting, dated LRO path | **done: preserved** |
| 2 | LOLA height | **done: released and closed** (V3.0; superseded on the page by 12a) |
| 3 | Diviner temperature | **done: released and closed** |
| 4 | LROC regional imagery (Apollo 11) | **done: released and closed**; other sites only if Chad asks |
| 5 | CRaTER radiation | **done: released and closed** |
| 6 | LEND neutron / hydrogen | **done: released and closed** (with the rounding fix) |
| 7 | LAMP far-ultraviolet | **done: released and closed** |
| 8 | Mini-RF radar | **done: released and closed** |
| 9 | Science/trajectory pairing, footprints | only inside the item it serves (CRaTER pairing assessed; 12b's June 2026 NOFIRE finding recorded); summarise at close-out |
| 10a | Sky zoom-out Moon picture | **done: released and closed** |
| 10b | Tides Moon | closed decision: unchanged |
| 11 | Verification limits | open record carried with every item; summarise at close-out |
| 12a | Higher-resolution LOLA grids | **done: released and closed** (merge `33b5c3c`) |
| **12b** | Individual LOLA laser returns | **done: released and closed** (merge `3685c6f`) |
| **12c** | Terrain displacement | **next: docs-only feasibility assessment → GPT review, before any acquisition or build; not started; only on Chad's go** |
| 13 | Current LRO prediction or position | outside scope |

**To close the Moon spec:**
1. 12c: feasibility assessment → GPT → Chad's classification (and the usual build path only if he chooses it).
2. A Moon close-out record reconciling the whole checklist against GPT's original brief, with items 9 and 11 summarised and every carried limit listed.
3. Chad accepts it. Only then Sun and Parker.

**Every item goes through:**
1. bounded assessment (docs only; a checkpoint per acquired file)
2. GPT review and recheck
3. Chad's go
4. branch preview, then GPT review
5. release candidate: Sources, REGISTER, narrow Animals pins, served manifest, final validation on the frozen exact tree, exceptions compared with main the same day
6. GPT release review, then Chad's own Approve line
7. merge, served check from the reviewed manifest, live check (after the intro settles)
8. records, cleanup, checklist

## 5. Decisions already made

- **12b:**
  - Classified B. Step 2 used exactly two files: the June 2026 orbit 76313 and the 2013 orbit 18700.
  - Chad's D1–D9, recommended column: points only on the globe, no profile; one frame in 28; no lines; the existing V3.1 colours and scale; difference readout from the embedded cell; "about 16:12–16:58 UTC"; the June path may show at the same time with a both-dates note; C wording (June one-orbit finding) in Sources only; a separate turn button, and opening does not move the camera.
  - GPT's four implementation notes applied.
  - Accepted deviations: the dark outline, stacking by draw order, the +305 B pinned header, controls placed after the LROC panel, and 131 particle sets rather than one Points object.
  - Lifecycle R1/R2 fixed: commitment means the objects are made and in the scene; tagged ownership from hand-over; withdrawal whatever state a drawing reached; freed exactly once after leaving the scene, with no horizon.
- **LROC B2:** a measurement correction in the harness (wait for globe.gl's intro to start and finish), accepted by GPT. Not a tolerance change.
- **12c framing (GPT, 30 Nov):** a docs-only feasibility assessment followed by GPT's review before any acquisition or build.
- **Standing acquisition rule:** a durable checkpoint per file before the next acquisition. Research stays text only.

## 6. Unresolved findings and testing limits (carried)

- **Startup picking (12b, GPT: a real user-interaction defect, non-blocking).**
  - For about 1.2 s after the globe first appears, globe.gl's intro spin offsets screen-coordinate picking. That includes 12b's marker picking: its button is enabled once the globe starts, which may be before the intro ends.
  - Not gated and not measured. Do not declare it verified or resolved.
  - A later focused change could gate picking until the intro ends, or account for the transform. That is separate work and not authorised.
- **moon-lit picture checks (G10/G15) fail intermittently in the test container.**
  - Main `32ba17a`, run alone: 135/3 twice. An earlier candidate tree: one failure each, in lanes and alone. The final candidate tree: 138/0.
  - The cause is not established; the intro spin is a hypothesis only. Do not weaken the suite. Compare with main the same day.
  - sky-moon-texture-ui 8b/8c also failed once under parallel lanes, and passed alone.
- **12b open records:**
  - the 0.964 s label-end check is not passed, and the label's convention is unresolved;
  - no publisher checksum was found (pane/Mac agreement is transfer identity only);
  - the June 2026 finding covers one orbit only; the other thirteen were not checked.
- **Not verified, for any Moon feature:** a real phone, Safari, a screen reader, a hardware renderer, device performance. For 12a, allocation and peak memory are also unverified. Timings are single observations.
- **12a and Mini-RF open records:** as in the 12a handover §6 (V3.1 label extremes, north-of-89.5° withholding not re-examined, count grid untied; Mini-RF archive observations).
- **Baseline exceptions on main** (identical failing lines on candidate and main `32ba17a`, 30 Nov):
  - `timeline-mixed-assets` 16/2 (only the element counts differ);
  - `kept-ui` 18/3; `ux-round1` 33/1; `osmc-reliability-ui` 40/1;
  - `smoke-fixes` (harness timeout);
  - `tides-ui` T1a fails on any feature branch by design (main 60/0).
  - `osmc-reliability-ui` also needs port 8897 free: its fixture hub binds there.
- **Suite sizes now:**
  - `moon-lolapts-ui` 125 (11 breaks); `moon-lolapts-lifecycle` 41 (3 old-fault breaks); `moon-lroc-ui` 78 (`nospinwait` control);
  - `animals-tab-ui` 327 (31 tamper breaks);
  - `moon-height-ui` 120 (needs `LOLA_SRC` = the folder with `ldem_16_float.img`);
  - `moon-minirf-ui` 118; `moon-lamp-ui` 108; `moon-lend-ui` 89; `moon-diviner-ui` 178.
- **Fresh-container test setup:**
  - in `/home/claude/spike`: `npm i globe.gl@2.45.0 pngjs @fontsource/barlow-condensed @fontsource/ibm-plex-mono astronomy-engine satellite.js@6.0.2`;
  - `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`;
  - `python3 -m http.server 8899 --bind 127.0.0.1` on the tree under test (several suites are fixed to 8899);
  - stage the retained sources from the Mac for the builder suites.
  - The run script used for 12b is in `reviews/evidence/2026-11-30-moon-lolapts-rc-logs.tgz` (`rcv-run.sh`, three lanes).

## 7. Access, tools and surfaces

**Chad's authorization (30 Nov; carry it forward verbatim):** "You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope."
- It does **not** authorize an unapproved production release or unrelated changes. Production actions still need his own approval naming the exact candidate commit.
- **Secrets** live in `KEYS.md`: never typed, printed or pasted.

**Discover before assuming access is missing.** Check the tool list, including deferred tools via ToolSearch, and the browser surfaces. GitHub and Cloudflare may already be signed in in the browser pane. Grants do not carry over between threads by themselves; if a session-specific permission genuinely needs renewing, say exactly which one.

| Surface | How | Notes |
|---|---|---|
| Repo (push) | `add_repo` (TheOneTheOnlyTheChad / mother-earth, access push); clone to `/home/claude/mother-earth` with `--depth 400` or more, then `git fetch --depth=1000 origin main` before reading Animals results; `register_repo_root` | `git push` works. **Branch deletes through the proxy fail** (git push --delete and the GitHub API are both refused): delete on the GitHub branches page in the browser pane (filter, scroll the row right, trash icon). `gh api` reads of Pages builds are also refused. |
| Mac folders | device bridge: `~/Documents/Mother Earth` → `$HOME/mnt/Documents--Mother Earth`; `~/Documents/ChatGPT/Mother Earth` → `$HOME/mnt/ChatGPT--Mother Earth`; `~/Downloads` → `$HOME/mnt/Downloads` | They may not be connected at thread start. Request them (`device_request_folder_access`); ask Chad in chat if the request is refused. Deletion is off: write over files in place (lesson 12b-5). |
| Browser pane (preferred browser) | `mcp__remote-devices__Claude_Browser__*` | Signed in to GitHub (and Cloudflare). Reaches the live site, GitHub and **PDS (the only route to PDS)**. After one or two automatic downloads from a site, further saves wait behind a prompt Chad must allow at the Mac: warn him before any multi-file acquisition. |
| Chrome extension | `mcp__claude-in-chrome__*` | Present (deferred); same download-prompt behaviour. Not used this thread. |
| Cloudflare | browser pane; connector (Worker `mother-earth`, hub 0.6.25) | Not used. No Moon work touches the hub. |
| Computer use (Finder) | `mcp__remote-devices__computer_*`, Finder granted this thread | The only route to the recoverable Trash. **Blocked this close-out:** Chad's current Space was a full-screen app, so the Finder window could not be brought over and the move to Trash was not done. Retry when he is on a regular desktop Space, or he moves the staged folders himself. |
| Claude Science | `mcp__plugin_claude-science_code__*` | Available; this thread used `python3 -I` for its evidence scripts. |
| Project | `Projects` tool | The repo is authoritative. The Project is large: write only what belongs there. |

- **Actual blockers for 12c's docs-only assessment:** none. The Trash move is a cleanup blocker only (above).

## 8. Cleanup state at handover

- **Branches:**
  - `moon-lolapts-ui` deleted on GitHub (through the branches page; `git ls-remote` shows no such head) and locally, after confirming `f7584e5` is in main.
  - **Left on GitHub:** `main` and the 7 branches of other workstreams, untouched: `animals-assessment-rc`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `earth-from-space-stage-d-docs-r2`, `widths-preview-rc`.
- **Mac mirror:** all 87 files main changed since `33b5c3c` are synced and hash-checked, preserve-first. The 14 older versions are in `_sync-preserved/moon-12b-release-20261130T055014Z/`. Earlier preserve folders from this thread: `moon-12b-preview-*`, `moon-12b-fix-*`, `moon-12b-rc-*`. The close-out records commit is synced the same way (§ close-out folder `moon-12b-closeout-*`).
- **Retained, verified at close-out** (sha256 equal to the pins and `checkpoints.jsonl`):
  - `_source-data/moon-lro-science-12b/`: `lolardr_132161507.dat` `0dc7f7f1…`, `.lbl` `b588175a…`, `.xml` `7056cf57…`; `lolardr_261610003.dat` `1366533c…`, `.lbl` `c73fcdcb…`, `.xml` `ac206b2b…`; `lolardr.fmt` `62855a24…`; `checkpoints.jsonl` `0693156f…` (2 lines; the repo copy in `docs/research/moon-12b/` is the same).
  - `_source-data/moon-lro-science-12a/` and the other `_source-data/moon-lro-science-*` folders: untouched.
- **Kept on purpose:** `_sync-preserved/` (preserve-first records); the repo evidence (`reviews/evidence/2026-11-29-moon-lolapts-ui/`, `2026-11-30-moon-lolapts-ui-fix/`, `2026-11-30-moon-lolapts-rc-logs.tgz`, `2026-11-30-moon-lolapts-manifest.json`, `2026-11-30-moon-lolapts-live-height.jpg`, `docs/research/moon-12b/`).
- **Staged for Chad's Trash (recoverable; not emptied; the Finder move was blocked, see §7):**
  - `~/Documents/Mother Earth/_to_delete/moon-12b-to-trash-20261130/` (12 MB):
    - `review-copies/`: GPT's superseded review folders for the proposal, preview, fix and RC, plus the re-encoded-PNG set;
    - `transfer/`: the three transfer tars of this thread and the step-2 transfer folder.
  - `~/Downloads/_to_delete-moon-12b/` (97 MB): the browser-pane downloads of both `.dat` files (byte-identical to the retained originals) and the small-files transfer JSON.
  - Still there from the 12a thread, for Chad to empty: `~/Downloads/_to_delete-moon-12a/`, and the older `~/Downloads/_to_delete/` (17 Nov).
  - The Documents `_to_delete` folders from the 12a and Mini-RF threads are gone (emptied by Chad).
- **Finder:** two Finder windows ("Recents" and "_to_delete") opened by the Trash attempt were left open on another Space. They are harmless; close them at will.
- **Container:** worktrees, transfer and validation scratch removed; working tree clean.

## 9. Next agreed action and its boundaries

1. Read in (§2).
2. Attach the repo with push; clone with depth ≥ 400; fetch main with depth 1000; confirm current main and a clean tree.
3. Run `node phase1/moonsci/served_manifest.mjs --check` (expect "moon lolapts manifest: 61 files").
4. Check tools and access. Connect the three Mac folders if needed (ask Chad if the request is refused).
5. Report to Chad that you are oriented, with current main, in SAST.
6. **Only on Chad's own go:** 12c, a **docs-only feasibility assessment** of terrain displacement (raising the sphere's surface by height) for GPT. Cover:
   - what displacement would show and what it would not;
   - the exaggeration it needs and how the page would state it;
   - which height source (the released V3.1 0.125° grid already on the site) and at what mesh resolution;
   - effects on the existing layers (lighting, science textures, LRO path, LROC locator, 12b markers, picking, the intro spin);
   - performance and memory, as estimates to be measured later, not claims;
   - testing needs; risks; options A–D in the established style, with a recommendation.

   Boundaries: no acquisition, no prototype in the page, no build, merge, deployment or hub change. Returned for GPT's review; anything further only on Chad's go.
7. Then the Moon close-out record. Sun and Parker wait for Chad's acceptance of the full Moon close-out.

## 10. Opening message for the next thread (copy and paste)

> Mother Earth — continue the Moon spec. Read in first; do nothing else until you've reported.
>
> **Roles:**
> - I (Chad) own and approve. You (Claude) implement, test, deploy only after my approval, verify and keep records. GPT reviews independently.
> - GPT's reviews land in `~/Documents/ChatGPT/Mother Earth/` and are filed unchanged in `reviews/`, with a sha check.
> - Production (merges, pushing page changes to main, hub deploys) needs my own line "Approve: …" naming the exact candidate commit. GPT's suggested lines are never my approval.
>
> **Access:** You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This doesn't authorize an unapproved production release or unrelated changes. Discover and check your tools and browser surfaces before assuming access is missing; GitHub and Cloudflare may already be signed in. If a session-specific permission genuinely needs renewing, tell me exactly what. Secrets are in KEYS.md: never typed, printed or pasted.
>
> **Read, in order:**
> 1. memory and past chats;
> 2. `START-HERE.md`: the top live line, the 26 Nov testing and acquisition rules, the Moon lessons blocks starting with "Moon 12b", and the "Current Moon handover" line;
> 3. `HANDOVER.md`: the "MOON 12b … CLOSED" line;
> 4. `STATUS.md`: the 30 Nov entries;
> 5. `docs/concepts/MOON-LRO-SCIENCE-CHECKLIST.md` rev 68 (§12 for 12c);
> 6. `reviews/2026-11-30-moon-lolapts-release.md` and GPT's release review `reviews/2026-11-30-moon-lolapts-release-rc-gpt-review.md`;
> 7. for 12c: the brief `docs/concepts/MOON-LRO-SCIENCE-BRIEF-GPT-2026-11-25.md` (requirement 4) and `docs/concepts/MOON-LRO-SCIENCE-PROPOSAL.md` §9;
> 8. the handover `reviews/2026-11-30-moon-handover-after-12b.md` (Project copy `claude/HANDOVER-MOON-AFTER-12B.md`).
>
> **State:**
> - 12b is live and closed: one 2013 pass of LOLA laser returns on the Moon globe (merge `3685c6f` of `f7584e5`; 61/61 served from `reviews/evidence/2026-11-30-moon-lolapts-manifest.json`).
> - Moon items 1–8, 10a, 12a and 12b are done; 10b closed; 13 outside scope; 9 and 11 are summarised at close-out.
> - Carried, unresolved:
>   - picking during globe.gl's ~1.2 s intro spin is not gated or measured;
>   - moon-lit picture checks fail intermittently in the test container (on main too; cause not established);
>   - the 12b label-end convention is unresolved;
>   - phones, Safari, screen readers and hardware graphics are unverified.
> - Next: 12c terrain displacement, a docs-only feasibility assessment followed by GPT's review before any acquisition or build, only on my go. Then the Moon close-out record. Sun and Parker wait for my acceptance of the full Moon close-out.
>
> **First:**
> - establish current main and a clean tree (clone with depth ≥ 400 and fetch main with depth 1000);
> - run the served-manifest `--check` (61 files);
> - check tools and access (the Mac folders may need connecting);
> - report to me when oriented (SAST, bottom line first, call me bro).
>
> Don't deploy, download data, run broad tests or start any assessment or feature because of this handover. Work one item at a time; the next item only on my go.
