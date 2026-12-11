# Mother Earth: next-thread handover after the SIGNALS C8 close-out (10 Dec 2026). No next item is selected. Orient, report and HOLD

10 Dec 2026 · Claude. Supersedes `reviews/2026-12-10-signals-handover-c3-to-next.md` (stays in Git). Project copy: **`claude/HANDOVER-CURRENT.md`** (replaced in place at each close-out). Close-out record: `reviews/2026-12-10-signals-closeout-c8.md`. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.1. **Updated 11 Dec 2026 (records only, on Chad's instruction):** workflow v1.2 (standing repository-attachment authorization, up-front capability checks, accurate reporting when blocked); §2, §3, §4, §10 amended; 0/172 served paths changed.

## 1. Roles and how Chad works
- **Chad** owns scope and approves production with his own "Approve: …" line naming the exact candidate commit.
- **Claude** implements, tests, prepares candidates, deploys only after approval, verifies live and keeps the records.
- **GPT** reviews independently from `~/Documents/ChatGPT/Mother Earth/` and continues in its current thread. Its suggested approval lines are never Chad's approval.
- **Rules and process:** `docs/WORKING-RULES.md`; `docs/workflow/MOTHER-EARTH-WORKFLOW.md` **v1.2**.
- **Working with Chad:** call him "bro", bottom line first, SAST times, warn before anything long, tell him when he's needed at the Mac.
- **Travel:** Chad is in Durban 7–27 Dec with the MacBook; no hub, Pi or travel work.

## 2. Access (Chad, verbatim)
> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted.

**Repository attachment (Chad, 11 Dec 2026, standing):** the authorization above covers attaching `TheOneTheOnlyTheChad/mother-earth` to the session with read and push access. Attach it proactively during initial access setup (repository attachment flow, push access) and verify with `git ls-remote` and `git push --dry-run` (up to date), changing nothing remote. Don't routinely ask Chad again. Check folder and delete capabilities up front and batch any genuinely required grants. If blocked, report the actual rejection (tool, error or automatic safety-review reason) and the specific step needed from Chad, without repeating the question. Attachment authorises no production release.
- 11 Dec record: without the attachment the git proxy refused a push dry run (HTTP 403, repository not in the session's authorized set). The first attachment attempt (10 Dec) was refused by the automatic safety review ("Unauthorized Access"); after Chad's explicit approval on 11 Dec the attachment succeeded and a push dry run reported up to date.

**Surfaces used in the C8 thread:**
- the Mac bridge with four connected folders (`~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads`, `~/mother-earth`): `device_bash`, stage and commit transfer, and folder and delete requests;
- the browser pane (preferred; signed in to GitHub and Cloudflare);
- the Chrome extension;
- the Cloudflare connector (read-only, deprecated);
- the Project tool, with the Project's documents mounted read-only at `/mnt/project`.

**Delete needs a session grant.** Test it with a probe and request one batched grant at the start of any cleanup (workflow practice 1). Never empty Trash.

**Known limits:**
- The cloud proxy refuses `git push --delete` (HTTP 403), GitHub API ref writes and the Pages API path. Delete branches in the pane's GitHub branches page; when the pane is narrow, set a 1400×900 viewport first and reset it after. Read deployments on the Deployments page.
- The shell cannot reach `storage.googleapis.com` metadata from the Mac: refused by the session's safety controls at C8 and not retried another way.
- Binaries go through stage/commit transfer, not `device_bash` text.
- A safety check refuses `rm -rf` with variables; use `find … -delete`.

## 3. State and in-force evidence
| | |
|---|---|
| Main | The 11 Dec records-only access update (workflow v1.2) after the C8 close-out records commit `140d4dfd920f1ec21cbd5d83427a016b18958cff`. A file cannot hold its own commit sha: the full sha is in the reply and the next STATUS entry. Recheck with `git ls-remote`. |
| Last page release | **SIGNALS C8:** merge `0154daeb2225e8addeaca1312843aeafcd04ee0e` of RC head `bba73d27679f3f3384dbd56732e3358b37b79845` (candidate `7a0bd17429fe38e41579a3b19fe7a2a989384f76`, clean history), 10 Dec, Pages #1388 |
| Manifest in force | `reviews/evidence/2026-12-10-signals-c8-rc-manifest.json`: 172 paths, sha256 `a896f02276ced66102c7c03ba0825b0817b6aff5a9e98e7785f12b07fc973213` |
| Verifier in force | `reviews/evidence/2026-12-10-signals-c8-rc-live-verify.js`: sha256 `1aa08b85b3cb769b5639fefa2923c464aa0f8698b82ea5d4219f2bea4c1f668e` |
| Last live results | Claude: 172/172, 18:47:16–18:48:12 and 18:52:21–18:53:17 (both raw reports in `reviews/evidence/2026-12-10-signals-c8-release/`). GPT, independently: 172/172, 18:59:59–19:01:23 |
| Served change since the release | none (records only) |
| Rollback of C8 | `git revert -m 1 0154dae`, on Chad's authority (C3's `859f77e9…6816` / `66d6acfd…3099` then apply) |
| Branches | `main` plus seven kept for Chad's decision (O3). The three C8 branches were deleted after containment. |
| Hub | 0.6.25, untouched (read back at the close-out) |
| **Open privacy item O7** | GitHub still serves the five pre-cleanup C8 commits by SHA (cached views). **Unresolved pending Chad's GitHub Support decision**; nothing has been sent. Originals are kept privately in `_private-history/2026-12-10-c8-original/`. |

## 4. Reading order
1. Memory, then the Project's `preferences.md` memory file.
2. `START-HERE.md` (compact current view; §6 is the complete open-items register).
3. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.2.
4. This handover.
5. `docs/PROJECT-INDEX.md`.
6. `STATUS.md`, top entries.
7. `docs/concepts/SIGNALS-COMPLETION-PLAN.md` rev 1.47 (§1, §3, §4c, §9), `docs/concepts/SIGNALS-CHECKLIST.md` rev 143 (compact), and the master spec `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.
8. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md` and `docs/archive/boot/`.

## 5. The lean Project
- **8 documents:** `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`, `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `claude/concepts/SIGNALS-CHECKLIST.md`, `claude/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.
- The C8 assessment was removed at this close-out, after proof it is identical to Git.

## 6. Folders
- **Repo** on GitHub (`TheOneTheOnlyTheChad/mother-earth`; Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth` (preserve-first):
  - `_review/_retained-*` holds unique packet files, now including `_retained-signals-2026-12-10-c8/`;
  - `_sync-preserved/`;
  - `_to_delete/` holds two older items for Chad;
  - **`_private-history/2026-12-10-c8-original/`** holds the original pre-cleanup C8 history bundle and the old packets' unique files. It is PRIVATE: never publish.
- **GPT's folder:** untouched.
- **Private, Mac only:** the material listed in `docs/WORKING-RULES.md` §8.
- **Collector folder:** `~/mother-earth` (KEYS.md).

## 7. Fresh-container setup and expected results
- **Setup:** a full-history clone; `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`; `npm install pngjs @fontsource/ibm-plex-mono @fontsource/barlow-condensed globe.gl@2.45.0` in `/home/claude/spike` (Playwright as provided).
- **Servers:** `python3 -m http.server 8899 --bind 127.0.0.1` for most suites; `python3 phase1/serve-core-on.py` for `smoke-fixes`.
- **Expected results** (rerun only when a change touches them):
  - **C8:** `signals-soundscape-ui` 80/0 (cap 4,600 B; `CAP_HTML=4596` gives 79/1, exactly 0f); `signals-c8-solar-ids` 29/0; builder `test_build_soundscape.py` 33/0 (needs the private HMD inputs staged from the Mac, deleted after use).
  - **Section suites:** `signals-solar-ui` 76/0; `signals-sound-ui` 87/0; `signals-ui` 66/0; `signals-animals-ui` 108/0; `signals-nav` 3,886/0; `brand-ui` 2,204/0; `animals-tab-ui` 315/0; `smoke-fixes` 114/0.
  - **Tooling:** `tooling-t1-t2` 14/14; `historical-gates.test.cjs` 22/22. C3 and earlier as in the previous handover §7.
  - **Ionosphere:** `signals-iono-activated` public 55/55; local 56/56 with the private inputs.
- **Served comparison on a clean export:** `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-10-signals-c3-rc-manifest.json --out reviews/evidence/2026-12-10-signals-c8-rc-manifest.json --check` gives "equal: 172 paths; added 4, changed 2, removed 0".
- **Live verifier:** check the pins first, then run the verifier unchanged (fetch the served copy, check its sha256, evaluate those bytes). Pass = `manifest_ok` true and 172/172. Never regenerate pins.

## 8. Exceptions, limits, owner decisions and remaining work
All are carried in **`START-HERE.md` §6**, with IDs and sources.
- **Owner decisions:** O1 Privacy 1; O2 Privacy 2; O3 the seven kept branches; O4 EarthScope (resolved: wait; account ready); O5 external routes; O6 ATAP (permission pending; follow-up only from mid-January on Chad's decision; details in the private Mac note); **O7 C8 cached old commits** (GitHub Support decision; unresolved).
- **SIGNALS remaining:** C1, C4–C7 and C9–C16, each on Chad's go. C10, C11, C14 and C15 are blocked by access or an external response, and C16 by evidence. C3b is optional and unselected. **No next item is selected.**
- **Limits:**
  - V1–V4 untested; G11, F11, L13, A12; the not-freshly-re-proven sets;
  - Sources overflow at 320 px;
  - C2 and C3 headroom; **C8:** 3 B static and 36 B module headroom, the recording module's redraw fragility (contained, not fixed), source freshness (retained 1 Dec copies; the recheck was refused and not retried), and accepted science limits.
- **Source rechecks:** NOAA GOES 18 Dec; Zenodo, ScienceBase and ICASA yearly; SARAO and NOAA NRS/HMD before any rebuild.
- Every other feature's queued, parked or held items.
- Nothing was resolved, reopened or dropped by this close-out, apart from deleting the three C8 branches.

## 9. Next agreed action
- **The next thread orients:**
  - preferences, memory, past chats and this handover;
  - main by `git ls-remote`, with a clean full-history tree;
  - the bounded served-manifest check (the two C8 pins and the 172-path comparison);
  - discovery of tools, deferred tools and browser surfaces;
  - a few-line report;
  - then **HOLD**.
- **What it does not authorise:** receiving this handover authorises no deploy, acquisition, contact, broad test run, assessment or feature. The next SIGNALS item, and anything else, starts only on Chad's go.
- GPT continues in its current reviewer thread.

## 10. Opener
In the close-out reply, and below.

```
Bro — new Mother Earth thread. Read in, check, report, then HOLD.

1. Read in: your memory (preferences first) and past chats; then the current governing records:
   START-HERE.md (current view), docs/WORKING-RULES.md, docs/workflow/MOTHER-EARTH-WORKFLOW.md (v1.2),
   the current handover reviews/2026-12-10-signals-handover-c8-to-next.md (Project copy
   claude/HANDOVER-CURRENT.md), docs/PROJECT-INDEX.md, STATUS.md (top entries only), and for the active
   programme docs/concepts/SIGNALS-COMPLETION-PLAN.md rev 1.47 (§1, §3, §4c, §9),
   docs/concepts/SIGNALS-CHECKLIST.md rev 143 and docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md.

2. Establish current state: main with git ls-remote. Main at hand-over was the 11 Dec records-only access update
   [FULL SHA, given in the reply]; explain anything newer before doing anything else. Use a clean,
   full-history clone (unshallow if needed).

3. Bounded check only: the in-force C8 pins — manifest reviews/evidence/2026-12-10-signals-c8-rc-manifest.json
   (172 paths, sha256 a896f022…3213) and verifier reviews/evidence/2026-12-10-signals-c8-rc-live-verify.js
   (sha256 1aa08b85…668e) — and that the served comparison is the C8 172-path one (pinned verifier unchanged on
   the live page with pins checked first, or release_manifest.mjs --check on a clean export). No broad test runs.

4. Discover and test your access before assuming anything is missing: tools and deferred tools, the Mac bridge
   (connected folders), the browser pane (GitHub and Cloudflare may already be signed in), the Chrome
   extension, Cloudflare, the Project (its docs are also mounted read-only at /mnt/project). Attach
   TheOneTheOnlyTheChad/mother-earth to the session with read and push access (my standing authorization;
   don't ask me again) and verify it with ls-remote and a push dry run, changing nothing remote. Test actual delete
   in each cleanup folder (Mother Earth, Downloads) with a probe file and record the result; delete needs a
   per-session grant. Request any genuinely missing session grant ONCE, batched for all folders that need it,
   and record the outcome. Never empty Trash. An access failure is reported as an access failure, never as
   "missing"; look up GPT reviews at their exact paths in ~/Documents/ChatGPT/Mother Earth/ before calling one
   missing. If the attachment or a grant is blocked, report the exact rejection and the specific step needed
   from me, without repeating the permission question.

5. Report in a few lines: your understanding, current main, the check result, your actual access and limits.
   Then HOLD.

Access (mine, standing): you may use the Mac files and folders, Chrome extension, browser pane, GitHub and
Cloudflare for this project, including creating, editing and deleting within the agreed scope. Production
still needs my own "Approve: …" line naming the exact candidate commit; GPT's suggested lines are never my
approval. Secrets are in KEYS.md: never typed, printed or pasted.

Receiving this handover does NOT authorise deploying, acquiring data, contacting anyone, running broad tests,
or starting an assessment or feature. SIGNALS C8 is released and closed out (C0, C2, C3, C8, C17, F1, S12
done); no next item is selected; C1, C4–C7 and C9–C16 each wait for my go, one at a time; C3b is optional and
unselected. GPT continues in its current thread.
Raise, don't act: O7 — GitHub still serves the pre-cleanup C8 commits by SHA; a GitHub Support request is my
decision, unresolved; ATAP permission is pending, with a possible follow-up only from mid-January on my
decision (details in the private Mac note); NOAA GOES re-release recheck on 18 Dec.
```
