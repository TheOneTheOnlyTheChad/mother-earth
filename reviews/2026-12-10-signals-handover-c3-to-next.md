# Mother Earth: next-thread handover after the SIGNALS C3 close-out (10 Dec 2026). No next item is selected. Orient, report and HOLD

10 Dec 2026 · Claude. Supersedes `reviews/2026-12-10-project-lean-closeout-handover.md` (stays in Git). Project copy: **`claude/HANDOVER-CURRENT.md`** (replaced in place at each close-out). Close-out record: `reviews/2026-12-10-signals-closeout-c3.md`. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.0.

## 1. Roles and how Chad works
Chad owns scope and approves production with his own "Approve: …" line naming the exact candidate commit. Claude implements, tests, prepares candidates, deploys only after approval, verifies live and keeps the records. GPT reviews independently from `~/Documents/ChatGPT/Mother Earth/`; its suggested approval lines are never Chad's approval. Full rules: `docs/WORKING-RULES.md`. Process: `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.0. Call him "bro", bottom line first, SAST times, warn before anything long, tell him when he's needed at the Mac. Chad is in Durban 7–27 Dec with the MacBook; no hub, Pi or travel work.

## 2. Access (Chad, verbatim)
> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted.

**Surfaces used in the C3 thread:** the Mac bridge with four connected folders (`~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads`, `~/mother-earth`), `device_bash`, stage and commit transfer, folder and delete requests (delete is granted per session); the browser pane (preferred; signed in to GitHub and Cloudflare); the Chrome extension ("Browser 1"); the Cloudflare connector (read-only, deprecated); the Project tool, with the Project's documents also mounted read-only at `/mnt/project` (refreshed during the session in the C3 thread). Known limits:
- the cloud proxy refuses `git push --delete`, GitHub API ref writes and the Pages build API: delete branches in the pane's GitHub branches page (when the pane is narrow, the row's "Delete branch" button can be clicked from the page script by its `aria-labelledby` text), and read deployments on the repo's Deployments page;
- the device bridge can alter binary bytes in transit through `device_bash` text; for binaries use stage/commit transfer, or base64 with a hash check;
- the Project tool refuses to overwrite a document whose text isn't in context; repeat the same write after its refusal shows the current text;
- a safety check refuses `rm -rf` with variables; use `find … -delete`.

## 3. State and in-force evidence
| | |
|---|---|
| Main | The C3 close-out records commit (a file cannot hold its own commit sha: the full sha is in the close-out reply and the next STATUS entry). Recheck with `git ls-remote`. |
| Last page release | **SIGNALS C3**: merge `ca35c40515a0fa9b7dcc138de9d4f6f99dd07a4c` of RC head `8a86c9d234dbe85de50d9b26470d16c17c035bdc` (payload `c4e4bd9a43c5088aa4bde272ae25d29ca2fe7f5c`), 10 Dec, Pages #1384. |
| Manifest in force | `reviews/evidence/2026-12-10-signals-c3-rc-manifest.json`: 168 paths, sha256 `859f77e962382b0e63ea373dd04e62cf0b33f139b1f77e6f22efafe794736816` |
| Verifier in force | `reviews/evidence/2026-12-10-signals-c3-rc-live-verify.js`: sha256 `66d6acfd99bd0bc733a04cf17aad8cae5836fd3cee72bc721b7ca993f6a33099` |
| Last live result | Claude, 10 Dec: `manifest_ok` true, 168/168 (10:49:29–10:50:21 and 10:51:57–10:52:53); run 2's raw report in `reviews/evidence/2026-12-10-signals-c3-release/` |
| Served change since the release | none (records only) |
| Rollback of C3 | `git revert -m 1 ca35c40`, on Chad's authority (C2's `e199a154…f667` / `7f9af5b6…b3e1` then apply) |
| Branches | `main` plus seven kept for Chad's decision (O3); the three C3 branches were deleted after containment |
| Hub | 0.6.25, untouched |

## 4. Reading order
1. Memory, then the Project's `preferences.md` memory file.
2. `START-HERE.md` (compact current view; §6 is the complete open-items register).
3. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md`.
4. This handover.
5. `docs/PROJECT-INDEX.md`.
6. `STATUS.md`, top entries.
7. `docs/concepts/SIGNALS-COMPLETION-PLAN.md` rev 1.40 (§1, §3, §4c, §9), `docs/concepts/SIGNALS-CHECKLIST.md` rev 136 (compact), the master spec `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.
8. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md` and `docs/archive/boot/`.

## 5. The lean Project
8 documents: `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`, `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `claude/concepts/SIGNALS-CHECKLIST.md`, `claude/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`. The C3 assessment and the EarthScope decision note were removed at this close-out after proof they are identical to Git. A new programme item's working documents are added while active and removed at its close-out (workflow §2.7).

## 6. Folders
Repo on GitHub (`TheOneTheOnlyTheChad/mother-earth`; Pages serves main). Mac mirror `~/Documents/Mother Earth` (preserve-first; `_review/_retained-*` for unique packet files, now including `_retained-signals-2026-12-10-c3/`; `_sync-preserved/`; `_to_delete/` holds two older items for Chad). GPT's folder untouched. Private Mac-only material per `docs/WORKING-RULES.md` §8 (`_source-data/` private inputs, `_review/…-PRIVATE/`, `research/signals-correspondence/`, `research/animals-correspondence/` including the new `2026-12-10-atap/` note, `research/lockdown/`, `research/timeline-inbox/`). Collector folder `~/mother-earth` (KEYS.md).

## 7. Fresh-container setup and expected results
Full-history clone; `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`; `npm install pngjs @fontsource/ibm-plex-mono @fontsource/barlow-condensed globe.gl@2.45.0` in `/home/claude/spike` (Playwright as already provided there). Servers: `python3 -m http.server 8899 --bind 127.0.0.1` (most suites) and `python3 phase1/serve-core-on.py` (`smoke-fixes`). Expected, rerun only when a change touches them:
- C3: `signals-schumann-longterm-ui` 111/111 (cap 4,500 B; `CAP_HTML=4461` gives 110/1, exactly 0f); `test_build_schumann_longterm.py` 269/269;
- section 8 Schumann 153/153; `signals-ui` 66/66; C2 `signals-spectral-oli-ui` 85/85; native spectral 87/87; `signals-sound-ui` 87/87; `signals-overview-ui` 46/46; `signals-radioastro-ui` 57/57; `signals-animals-ui` 108/108; `tooling-t1-t2` 14/14; `historical-gates.test.cjs` 22/22; `smoke-fixes` 114/114; `animals-tab-ui` 315/0 by composition;
- `signals-iono-activated` public 55/55; local 56/56 with the private inputs (staged from the Mac, deleted after use).
- Served comparison on a clean export: copy the in-force manifest to a temp path and run `release_manifest.mjs --base <its base manifest> --out <copy> --candidate <its candidate> --check` (for C3: base `reviews/evidence/2026-12-09-signals-c2-rc-manifest.json`, candidate `c4e4bd9…`): "equal: 168 paths; added 3, changed 2, removed 0".
- Live verifier: pins first, verifier unchanged (fetch the served copy, check its sha256 against the pin, evaluate those bytes), `manifest_ok` true and 168/168; never regenerate pins.

## 8. Exceptions, limits, owner decisions and remaining work
All carried in **`START-HERE.md` §6** with IDs and sources:
- owner decisions O1 Privacy 1, O2 Privacy 2, O3 the seven kept branches, O4 EarthScope (resolved: wait; account ready), O5 external routes, **O6 ATAP** (latest reply relayed 10 Dec: she resumes in the new year and invited a follow-up from mid-January, exact date in the private Mac note; permission pending; no festive chase, no email; any follow-up is Chad's decision, drafted to him first);
- SIGNALS **C1, C4–C16** (each on Chad's go; C10, C11 route, C14 route, C15 blocked by access, C16 by evidence); **C3b** optional and unselected;
- V1–V4 untested; investigations G11, F11; disclosures L13, A12; not freshly re-proven: the full sound BREAK set, the Animals non-13 mutation controls; Sources overflow at 320 px; C2 headroom; **C3 limits** (module 5 B and static growth 38 B headroom; cell comfort at 390 px unproved; asymmetric cancellation from the February view; composed fault-control set; run 1's raw report not kept; accepted science limits per the release record §6);
- source rechecks (NOAA GOES 18 Dec; Zenodo, ScienceBase, ICASA yearly; SARAO before any rebuild), and every other feature's queued, parked or held items.
Nothing was resolved, reopened or dropped by this close-out, apart from deleting the three completed C3 branches.

## 9. Next agreed action
The next thread orients: preferences, memory, past chats, this handover; main by `git ls-remote` and a clean full-history tree; the bounded served-manifest check (the two C3 pins and the 168-path comparison); discovery of tools, deferred tools and browser surfaces; a few-line report; then **HOLD**. Receiving this handover authorises no deploy, acquisition, contact, broad test run, assessment or feature. The next Signals item, and anything else, starts only on Chad's go. GPT checks the new thread's orientation.

## 10. Opener
In the close-out reply, and below.

```
Bro — new Mother Earth thread. Read in, check, report, then HOLD.

1. Read in: your memory (preferences first) and past chats; then the current governing records:
   START-HERE.md (current view), docs/WORKING-RULES.md, docs/workflow/MOTHER-EARTH-WORKFLOW.md (v1.0),
   the current handover reviews/2026-12-10-signals-handover-c3-to-next.md (Project copy
   claude/HANDOVER-CURRENT.md), docs/PROJECT-INDEX.md, STATUS.md (top entries only), and for the active
   programme docs/concepts/SIGNALS-COMPLETION-PLAN.md rev 1.40 (§1, §3, §4c, §9),
   docs/concepts/SIGNALS-CHECKLIST.md rev 136 and docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md.

2. Establish current state: main with git ls-remote. Main at hand-over was the C3 close-out records commit
   [FULL SHA, given in the close-out reply]; explain anything newer before doing anything else. Use a clean,
   full-history clone (unshallow if needed).

3. Bounded check only: the in-force C3 pins — manifest reviews/evidence/2026-12-10-signals-c3-rc-manifest.json
   (168 paths, sha256 859f77e9…6816) and verifier reviews/evidence/2026-12-10-signals-c3-rc-live-verify.js
   (sha256 66d6acfd…3099) — and that the served comparison is the C3 168-path one (pinned verifier unchanged on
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
or starting an assessment or feature. SIGNALS C3 is released and closed out (C0, C2, C3, C17, F1, S12 done);
no next item is selected; C1 and C4–C16 each wait for my go, one at a time; C3b is optional and unselected.
Raise, don't act: ATAP permission is pending, with a possible follow-up only from mid-January on my decision
(details in the private Mac note); NOAA GOES re-release recheck on 18 Dec.
```
