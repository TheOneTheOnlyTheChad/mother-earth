# Mother Earth: next-thread handover after the lean-Project close-out (10 Dec 2026). No next item is selected. Orient, report and HOLD

10 Dec 2026 · Claude. Supersedes `reviews/2026-12-10-signals-handover-c2-to-next.md` (stays in Git). Project copy: **`claude/HANDOVER-CURRENT.md`** (replaced in place at each close-out). Close-out record: `reviews/2026-12-10-project-lean-closeout.md`. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.0.

## 1. Roles and how Chad works
Chad owns scope and approves production with his own "Approve: …" line naming the exact candidate commit. Claude implements, tests, prepares candidates, deploys only after approval, verifies live and keeps the records. GPT reviews independently from `~/Documents/ChatGPT/Mother Earth/`; its suggested approval lines are never Chad's approval. Full rules: `docs/WORKING-RULES.md`. Process: `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.0. Call him "bro", bottom line first, SAST times, warn before anything long, tell him when he's needed at the Mac. Chad is in Durban 7–27 Dec with the MacBook; no hub, Pi or travel work.

## 2. Access (Chad, verbatim)
> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

**Surfaces found in this thread:** the Mac bridge with four connected folders (`~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads`, `~/mother-earth`), `device_bash`, stage and commit transfer, folder and delete requests (delete is per session); the browser pane (preferred, signed in to GitHub); the Chrome extension and computer use as deferred tools; the Project tool; Cloudflare tools. The cloud proxy refuses `git push --delete` and GitHub API ref writes: delete branches in the pane's GitHub branches page (widen to 1400×900 if the trash icons are hidden). **New this thread:** the Project's documents are mounted read-only at `/mnt/project` in the container (names flattened, dots and slashes as underscores), so they can be hashed and compared without reading them into the conversation. The mount is a snapshot taken when the session starts; it does not show later Project writes.

## 3. State and in-force evidence
| | |
|---|---|
| Main | The close-out records commit directly after the docs commit `3d42af762b3608fbd3d3884d34987d7cb148c750` (a file cannot hold its own commit sha: the full sha is in the close-out reply and the next STATUS entry). Recheck with `git ls-remote`. |
| Last page release | SIGNALS C2: merge `5d5d2935d5863c0a77a4d30d01bd6f6bebf606de` of RC head `05ef23061323f7507b3bd77a2a0468f1e4430c2e` (payload `6678f0f`). |
| Manifest in force | `reviews/evidence/2026-12-09-signals-c2-rc-manifest.json`: 165 paths, sha256 `e199a154845604faa77d2e4a6bf4937d6107348804cb2944abb597031f30f667` |
| Verifier in force | `reviews/evidence/2026-12-09-signals-c2-rc-live-verify.js`: sha256 `7f9af5b69a4c57a45210375f10072fa61dd9133ba50dd3089b35ceef9314b3e1` |
| Served change this thread | none: docs only, 0 of 165 served paths changed (close-out record §2) |
| Rollback of C2 | `git revert -m 1 5d5d293`, on Chad's authority |
| Hub | 0.6.25, untouched |

## 4. Reading order
1. Memory, then the Project's `preferences.md` memory file.
2. `START-HERE.md` (compact current view; §6 is the complete open-items register).
3. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md`.
4. This handover.
5. `docs/PROJECT-INDEX.md`.
6. `STATUS.md`, top entries.
7. `docs/concepts/SIGNALS-COMPLETION-PLAN.md` rev 1.31 (§1, §3, §4c, §9), `docs/concepts/SIGNALS-CHECKLIST.md` rev 128 (compact), the master spec.
8. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md` and `docs/archive/boot/`.

## 5. The lean Project (from 10 Dec 2026)
The claude.ai Project now holds only: `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`, `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `claude/concepts/SIGNALS-CHECKLIST.md`, `claude/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`. Templates, review rounds, release evidence and superseded documents live in Git (or privately on the Mac). Each close-out replaces `claude/HANDOVER-CURRENT.md` and removes superseded copies after proving preservation (workflow §2.7).

## 6. Folders
Repo on GitHub (`TheOneTheOnlyTheChad/mother-earth`; Pages serves main); Mac mirror `~/Documents/Mother Earth` (preserve-first; `_review/_retained-*` for unique packets; `_sync-preserved/`; `_to_delete/` empty); GPT's folder untouched; private Mac-only material per `docs/WORKING-RULES.md` §8 (now including `research/lockdown/` and `research/timeline-inbox/`); collector folder `~/mother-earth` (KEYS.md).

## 7. Fresh-container setup and expected results
Unchanged from the C2 handover §7 (`reviews/2026-12-10-signals-handover-c2-to-next.md`): full-history clone; `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`; `npm install pngjs @fontsource/ibm-plex-mono @fontsource/barlow-condensed globe.gl@2.45.0` in `/home/claude/spike`; servers `python3 -m http.server 8899 --bind 127.0.0.1` (most suites) and `python3 phase1/serve-core-on.py` (`smoke-fixes`). Expected, rerun only when a change touches them: C2 `signals-spectral-oli-ui` 85/85; native spectral 87/87; `signals-ui` 66/66; `signals-sound-ui` 87/87; `signals-iono-activated` public 55/55 (local 56/56 with private inputs); `signals-overview-ui` 46/46; `signals-radioastro-ui` 57/57; `signals-animals-ui` 108/108; `tooling-t1-t2` 14/14; `historical-gates.test.cjs` 22/22; `smoke-fixes` 114/114; `animals-tab-ui` 315/0 by composition. Live verifier: pins first, verifier unchanged and detached, `manifest_ok` true and 165/165; never regenerate pins.

## 8. Exceptions, limits, owner decisions and remaining work
All carried in **`START-HERE.md` §6** with IDs and sources: owner decisions O1 Privacy 1, O2 Privacy 2, O3 the seven kept branches, O4 EarthScope C5/C6 (15 Dec), O5 external routes, O6 ATAP; SIGNALS C1, C3–C16; V1–V4, G11, F11, L13, A12 and the other carried limits and rechecks (NOAA GOES 18 Dec); and every other feature's queued, parked or held items. Nothing was resolved, reopened or dropped by this close-out.

## 9. Next agreed action
The next thread orients: preferences, memory, past chats, this handover; main by `git ls-remote` and a clean full-history tree; the bounded served-manifest check (the two pins and the 165-path comparison); discovery of tools, deferred tools and browser surfaces; a few-line report; then **HOLD**. Receiving this handover authorises no deploy, acquisition, contact, broad test run, assessment or feature. The next Signals item, and anything else, starts only on Chad's go. The EarthScope 15 Dec decision is raised with Chad, not acted on.

## 10. Opener
In the close-out reply, and below.

```
Bro — new Mother Earth thread. Read in, check, report, then HOLD.

1. Read in: your memory (preferences first) and past chats; then the current governing records:
   START-HERE.md (current view), docs/WORKING-RULES.md, docs/workflow/MOTHER-EARTH-WORKFLOW.md (v1.0),
   the current handover reviews/2026-12-10-project-lean-closeout-handover.md (Project copy
   claude/HANDOVER-CURRENT.md), docs/PROJECT-INDEX.md, STATUS.md (top entries only), and for the active
   programme docs/concepts/SIGNALS-COMPLETION-PLAN.md rev 1.31 (§1, §3, §4c, §9),
   docs/concepts/SIGNALS-CHECKLIST.md rev 128 and docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md.

2. Establish current state: main with git ls-remote. Main at hand-over was the close-out records commit directly after
   3d42af762b3608fbd3d3884d34987d7cb148c750 (a file cannot hold its own commit sha: the full sha is in the close-out reply and the next STATUS entry); explain anything
   newer before doing anything else. Use a clean, full-history clone (unshallow if needed).

3. Bounded check only: the in-force C2 pins — manifest reviews/evidence/2026-12-09-signals-c2-rc-manifest.json
   (165 paths, sha256 e199a154…f667) and verifier reviews/evidence/2026-12-09-signals-c2-rc-live-verify.js
   (sha256 7f9af5b6…b3e1) — and that the served comparison is the C2 165-path one (pinned verifier unchanged on
   the live page with pins checked first, or release_manifest.mjs --check on a clean export). No broad test runs.

4. Discover and test your access before assuming anything is missing: tools and deferred tools, the Mac bridge
   (connected folders; delete needs a per-session grant), the browser pane (GitHub and Cloudflare may already be
   signed in), the Chrome extension, Cloudflare, the Project (its docs are also mounted read-only at /mnt/project).
   Name any session permission that genuinely needs renewing, together, once.

5. Report in a few lines: your understanding, current main, the check result, your actual access and limits.
   Then HOLD.

Access (mine, standing): you may use the Mac files and folders, Chrome extension, browser pane, GitHub and
Cloudflare for this project, including creating, editing and deleting within the agreed scope. Production
still needs my own "Approve: …" line naming the exact candidate commit; GPT's suggested lines are never my
approval. Secrets are in KEYS.md: never typed, printed or pasted.

Receiving this handover does NOT authorise deploying, acquiring data, contacting anyone, running broad tests,
or starting an assessment or feature. SIGNALS C2 is released and closed out; no next item is selected; the
remaining items each wait for my go, one at a time. The EarthScope 15 Dec decision (C5/C6) is separate —
raise it with me, don't act on it.
```
