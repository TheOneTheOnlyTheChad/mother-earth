# HANDOVER — Mother Earth: after the Moon programme close-out (Moon spec CLOSED)

Written 30 Nov 2026 at the close of the Moon close-out thread (time in the change line at the end). Repo copy: `reviews/2026-11-30-moon-handover-after-closeout.md`. Project copy: `claude/HANDOVER-MOON-CLOSEOUT.md`. It supersedes `reviews/2026-11-30-moon-handover-after-12b.md` and every earlier Moon handover; those stay as history.

**What the next thread does first, and only this:**
1. Read in.
2. Establish current main and a clean tree.
3. Discover and check its tools and access.
4. Report to Chad when oriented.

- **The Moon spec is closed.** Do not reopen any Moon item unless Chad asks.
- **Sun and Parker are separate work and start only on Chad's own word**, under their own spec. Accepting the Moon close-out is not authority to build or deploy anything. No Sun/Parker upgrade spec exists yet. The earlier `docs/concepts/MOON-AND-SUN-*` and `MOON-SUN-GLOBES-PROPOSAL.md` cover the pages already released, not new work. Wait for Chad (and GPT's brief, if he brings one).
- **Do not** deploy, download data, run broad test suites, or start an assessment or feature just because a handover arrived.

## 1. Roles and talk style

- **Chad** owns and approves.
  - Production needs **his own line, "Approve: …", naming the exact candidate commit.** Production means merges, pushing `main` with page changes (pushing main publishes the page) and hub deploys.
  - GPT's suggested lines, relayed by Chad, are never his approval by themselves. A line Chad sends himself ("Go:", "Approve:", or an instruction in his own words) is his.
- **Claude** implements, tests, deploys only after approval, verifies and keeps the records.
- **GPT** reviews independently. Its reviews land as files in the Mac's `~/Documents/ChatGPT/Mother Earth/` and are filed unchanged in `reviews/`, with the sha256 checked against the Mac copy. Messages for GPT give paths and commits, not pasted content.
- **Talk style:**
  - call him "bro"; bottom line first; no apologies;
  - times in SAST from a real clock; in records, a clock reading or a time labelled "commit time", never an estimate;
  - say up front when he must be at the Mac, and warn early about long runs;
  - preserve Mac copies before overwriting;
  - delete fully merged branches without asking;
  - at thread close-out, move the Mac `_review/` copies to `_to_delete/` for him to empty.

## 2. Read in, in this order

1. Memory and past chats: this is not a fresh sandbox.
2. `START-HERE.md`:
   - the top "Live page" line (12b, merge `3685c6f`);
   - the **"MOON SPEC CLOSED"** line;
   - "Testing and acquisition rules added 26 Nov 2026";
   - the lessons blocks "Moon 12c and the programme close-out" and "Moon 12b".
3. `HANDOVER.md`: the top line "MOON SPEC CLOSED".
4. `STATUS.md`: the 30 Nov entries, newest first.
5. **`docs/concepts/MOON-LRO-SCIENCE-CLOSEOUT.md` rev 2.1**: the accepted programme record. It covers the delivered items, the decisions not to pursue, item 9, the deviations, and §6, the carried limits that any future globe work inherits.
6. `docs/concepts/MOON-LRO-SCIENCE-CHECKLIST.md` rev 74: the closed checklist. Read only as needed.
7. This note.

## 3. Live state at close-out

- **main:** the close-out commit that carries this note. Recheck with `git ls-remote origin main`, since other threads push docs to main.
- **Page:** merge `3685c6f` (Moon 12b), unchanged by every later commit, all of which are docs only.
- **Served comparison in force:** `reviews/evidence/2026-11-30-moon-lolapts-manifest.json`, 61 files (40 root page files plus 21 assets), sha256 `dec135c95ff83e3eef6270111cea82779041bbd6de582ac94d047b8f1a06dacd`. `node phase1/moonsci/served_manifest.mjs --check` matches at close-out. **Use only `--check` or `--pane`:** with no recognised flag it rewrites the manifest.
- **Hub:** 0.6.25, untouched by all Moon work.
- **Rollback:**
  - the merged Moon releases each have `git revert -m 1 <merge>` in their release record. None of these was dry-run at close-out.
  - **10a (Sky zoom-out Moon picture) has no single rollback command**; a reviewed plan would be needed (close-out §7).
- **Animals suite pins** (`phase1/animals-tab-ui.test.cjs`, 327 checks):
  - `LP_MAIN` `7d41ab8` / `LP_PARENT` `32ba17a` hold `moon.html`, `sources.html` and `moonglobe.js` (with 12b);
  - **any later edit to `index.html`, `skyscene.js`, `sources.html`, `moon.html`, `moonsci.js`, `moonglobe.js` or `craft.js` needs a narrow pin-maintenance commit** and an Animals rerun on full history (`git fetch --depth=1000`).

## 4. The Moon programme in one paragraph (for context only)

GPT's 25 Nov brief, widened by Chad to every page showing the Moon, was delivered as ten feature releases plus the LEND rounding fix: height (V3.0, then V3.1 0.125°), Diviner temperature, LROC Apollo 11, the Sky zoom-out Moon picture, CRaTER counts, LEND, LAMP, Mini-RF, and one 2013 pass of LOLA laser returns. All are optional, labelled, off by default and page only.
- **Not pursued:** 12c terrain displacement (assessed with an offline B-1 comparison; not pursued for this release, and not found infeasible).
- **Left unchanged:** the Tides Moon.
- **Outside scope:** current LRO position.
- **Accepted by Chad on 30 Nov** with **idle render pausing deferred** and the verification gaps and unresolved findings **carried, not resolved**.

## 5. Carried into any future globe work (close-out §6.2)

- **Idle render loop:** the Moon globe (like every globe page) redraws continuously. Pausing it is deferred by Chad's decision and is a separate question for him.
- **Startup picking:** during globe.gl's ~1.2 s intro spin, screen-coordinate picking is offset. Not gated, not measured; a real but non-blocking defect. A focused fix is separate work.
- **moon-lit G10/G15 and sky-moon-texture 8b/8c** picture checks are intermittent in the test container, on main too. The cause is not established. Do not weaken them; compare with main the same day.
- **Open records:**
  - the 12b label-end convention (0.964 s; no publisher checksum);
  - the 12a V3.1 label extremes; north of 89.5°N not re-examined;
  - 12a allocation and peak memory not measured;
  - Mini-RF archive observations;
  - the 12c harness texture count (1 → 4 across picture swaps; untriaged, not a confirmed defect);
  - per-product interpretation and registration caveats, kept on Sources and in REGISTER.
- **Never verified for any Moon feature:** a real phone, Safari, a screen reader, a hardware graphics renderer, device performance.
- **Baseline exception suites on main:**
  - `timeline-mixed-assets` 16/2;
  - `kept-ui` 18/3;
  - `ux-round1` 33/1;
  - `osmc-reliability-ui` 40/1 (needs port 8897; incomplete fixture history);
  - `smoke-fixes` (harness timeout);
  - `tides-ui` T1a fails on any branch by design.

**What was there before the Moon work, from the project records (check START-HERE and memory before relying on it):**
- `sun.html` has a Sun globe with an hourly NASA SDO picture through the hub (`SUNFACE_ENABLED`) and the Parker Solar Probe December 2024 example from NASA/JPL Horizons;
- the Sky zoom-out reaches both pages;
- the earlier agreement was that the Sun and its spacecraft get "the same kind of upgrade" under their own separate spec.
- None of this is authorised work until Chad says so.

## 6. Access, tools and surfaces

**Chad's authorization (carry forward verbatim):** "You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope."
- It does **not** authorize an unapproved production release or unrelated changes.
- **Secrets** are in `KEYS.md`: never typed, printed or pasted.
- Chad says this Mac is used only for this work and holds nothing sensitive.

**Discover before assuming access is missing:** check the tool list (including deferred tools via ToolSearch) and the browser surfaces. GitHub and Cloudflare are usually signed in in the browser pane.

| Surface | How | Notes |
|---|---|---|
| Repo (push) | `add_repo` (TheOneTheOnlyTheChad / mother-earth, access push); clone to `/home/claude/mother-earth` with `--depth 400` or more, then `git fetch --depth=1000 origin main`; `register_repo_root` | `git push` works (`-c push.negotiate=true`). **Branch deletes through the proxy fail:** delete on the GitHub branches page in the browser pane. |
| Mac folders | `device_request_folder_access` for `~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads`; mounted at `$HOME/mnt/Documents--Mother Earth`, `$HOME/mnt/ChatGPT--Mother Earth`, `$HOME/mnt/Downloads` | **The first request of a thread may be blocked by the automatic permission check** before Chad sees a prompt (it happened this thread). Tell him once; his explicit line in chat clears it; retry once. Deletion is off: write over files in place, move rather than delete. |
| Mac file transfer | `device_stage_files` / `device_commit_files` | Images are re-encoded: send binaries in a tar. Staged reads are capped at 25 MB per file: split larger archives and verify the whole-file sha on the Mac. |
| Browser pane (preferred) | `mcp__remote-devices__Claude_Browser__*` | Signed in to GitHub and Cloudflare (tabs left open). The only route to PDS. Repeated downloads from one site wait behind a prompt Chad must allow at the Mac. |
| Chrome extension | `mcp__claude-in-chrome__*` (deferred) | Connected ("Browser 1"). |
| Cloudflare | browser pane (full control for approved changes, including Deploy); connector for read-only checks (Worker `mother-earth`) | No Moon work touched it. |
| Computer use (Finder) | `mcp__remote-devices__computer_*` | The only route to the recoverable Trash; blocked when Chad's current Space is a full-screen app. |
| Project | `Projects` tool | The repo is authoritative. Read a Project doc's current text before replacing it. |

**Test kit** (fresh container), only when a task needs it:
- `npm i globe.gl@2.45.0 pngjs @fontsource/barlow-condensed @fontsource/ibm-plex-mono astronomy-engine satellite.js@6.0.2` in `/home/claude/spike`;
- `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`;
- `python3 -m http.server 8899 --bind 127.0.0.1` on the tree under test;
- stage retained sources from the Mac for builder suites.

## 7. Cleanup state at handover

- **Branches:** none from the Moon close-out thread exist (none were created). On GitHub: `main` plus the 7 branches of other workstreams, untouched: `animals-assessment-rc`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `earth-from-space-stage-d-docs-r2`, `widths-preview-rc`.
- **Mac:**
  - **For Chad to empty:** `~/Documents/Mother Earth/_to_delete/moon-closeout-to-trash-20261130/` (209 MB): the 12c assessment, B-1 and close-out review folders, plus the duplicate. Everything in it is also in the repo, apart from the B-1 transfer parts and their unpacked copy.
  - **Kept, not trash:** the 381 lossless B-1 captures, as `_source-data/moon-lro-science-12c/b1-caps.tgz` (sha256 `d8056587…bf19`) with `b1-caps-SHA256SUMS`.
  - **Untouched:** all retained `_source-data/moon-lro-science-*` folders (12b pins re-verified this morning).
  - **Preserve folders:** `_sync-preserved/moon-12c-*` and `moon-closeout-*`.
  - An empty `_review/_to_delete/` folder of unknown origin was left alone.
- **Downloads:** the earlier `_to_delete-moon-12a/` and `-12b/` folders are gone (emptied by Chad). `~/Downloads/_to_delete/` remains for him.
- **Container:** scratch removed; working tree clean.

## 8. Opening message for the next thread (copy and paste)

> Mother Earth — new thread after the Moon close-out. Read in first; do nothing else until you've reported.
>
> **Roles:**
> - I (Chad) own and approve. You (Claude) implement, test, deploy only after my approval, verify and keep records. GPT reviews independently.
> - GPT's reviews land in `~/Documents/ChatGPT/Mother Earth/` and are filed unchanged in `reviews/`, with a sha check.
> - Production (merges, pushing page changes to main, hub deploys) needs my own line "Approve: …" naming the exact candidate commit. GPT's suggested lines are never my approval.
>
> **Access:** You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This doesn't authorize an unapproved production release or unrelated changes. Discover and check your tools and browser surfaces before assuming access is missing; GitHub and Cloudflare may already be signed in. If a session-specific permission genuinely needs renewing (the Mac folders are often blocked on the first request), tell me exactly what. Secrets are in KEYS.md: never typed, printed or pasted.
>
> **Read, in order:**
> 1. memory and past chats;
> 2. `START-HERE.md`: the top live line, the "MOON SPEC CLOSED" line, the 26 Nov testing and acquisition rules, and the lessons blocks "Moon 12c and the programme close-out" and "Moon 12b";
> 3. `HANDOVER.md`: the "MOON SPEC CLOSED" line;
> 4. `STATUS.md`: the 30 Nov entries;
> 5. `docs/concepts/MOON-LRO-SCIENCE-CLOSEOUT.md` rev 2.1 (§6 carried limits);
> 6. the handover `reviews/2026-11-30-moon-handover-after-closeout.md` (Project copy `claude/HANDOVER-MOON-CLOSEOUT.md`).
>
> **State:**
> - The Moon spec is closed. I accepted close-out rev 2 with idle render pausing deferred and the verification gaps and unresolved findings carried, not resolved.
> - Live page: merge `3685c6f` (61/61 against `reviews/evidence/2026-11-30-moon-lolapts-manifest.json`); hub 0.6.25.
> - Sun and Parker are separate work and start only on my word, under their own spec.
>
> **First:**
> - establish current main and a clean tree (clone with depth ≥ 400 and fetch main with depth 1000);
> - run the served-manifest `--check` (61 files);
> - check tools and access;
> - report to me when oriented (SAST, bottom line first, call me bro).
>
> Don't deploy, download data, run broad tests or start any assessment or feature because of this handover. The next item only on my word.

Change line: written 30 Nov 2026 at the close-out commit; time in STATUS.
