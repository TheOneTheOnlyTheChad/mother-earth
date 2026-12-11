# Mother Earth: next-thread handover after the SIGNALS C13 close-out (11 Dec 2026). No next item is selected. Orient, report and HOLD

11 Dec 2026 · Claude. Supersedes `reviews/2026-12-10-signals-handover-c8-to-next.md` (stays in Git). Project copy: **`claude/HANDOVER-CURRENT.md`** (replaced in place at each close-out). Close-out record: `reviews/2026-12-11-signals-closeout-c13.md`. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.2.

## 1. Roles and how Chad works
- **Chad** owns scope and approves production with his own "Approve: …" line naming the exact candidate commit (for a rebuilt candidate: the merge head and the served candidate, both named).
- **Claude** implements, tests, prepares candidates, deploys only after approval, verifies live and keeps the records.
- **GPT** reviews independently from `~/Documents/ChatGPT/Mother Earth/` and continues in its current thread. Its suggested approval lines are never Chad's approval.
- **Rules and process:** `docs/WORKING-RULES.md` (§4 is the standing evidence principle); `docs/workflow/MOTHER-EARTH-WORKFLOW.md` **v1.2**.
- **Working with Chad:** call him "bro", bottom line first, SAST times from a real clock, warn before anything long, tell him before downloads and whenever he's needed at the Mac.
- **Travel:** Chad is in Durban 7–27 Dec with the MacBook; no hub, Pi or travel work.

## 2. Access (Chad, verbatim)
> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted.

**Repository attachment (Chad, 11 Dec 2026, standing):** the authorization above covers attaching `TheOneTheOnlyTheChad/mother-earth` to the session with read and push access. Attach it proactively during initial access setup (repository attachment flow, push access) and verify with `git ls-remote` and `git push --dry-run` (up to date), changing nothing remote. Don't routinely ask Chad again. If blocked, report the actual rejection (tool, error or automatic safety-review reason) and the specific step needed from Chad, without repeating the question. Attachment authorises no production release.

**Folders and delete (standing):** Chad's authorization covers the connected Mac folders and deleting within the agreed scope. Delete still needs a per-session grant from the bridge. Check it up front: probe **only the cleanup folders** (`~/Documents/Mother Earth`, `~/Downloads`), and request **one** batched grant naming every folder that genuinely needs it. Never empty Trash. In the C13 thread, delete already worked in both cleanup folders from an earlier grant. A probe written into GPT's folder and `~/mother-earth` could not be removed until a second grant (12:11 SAST); don't probe folders that aren't being cleaned.

**Surfaces used in the C13 thread:**
- the Mac bridge with four connected folders (`~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads`, `~/mother-earth`): `device_bash` (a Linux shell: use `stat -c`, not `stat -f`), stage and commit transfer, and folder and delete requests;
- the built-in browser pane (preferred; signed in to GitHub and Cloudflare; tabs left open);
- the Chrome extension;
- the Cloudflare connector (read-only, deprecated);
- the Project tool, with the Project's documents mounted read-only at `/mnt/project`.

**Known limits:**
- The cloud proxy refuses `git push origin --delete` (11 Dec: "the remote end hung up"), GitHub API ref writes and the Pages API path. Delete branches in the pane's GitHub branches page: filter to the one branch, then click its Delete button. In a narrow pane the button sits off-screen; click the button whose `aria-labelledby` is the "Delete branch" tooltip, after confirming the row's name. Read deployments on the Deployments page.
- The live verifier takes about 52–55 s, longer than the pane's 45 s tool window. Start it without awaiting, store the report on `window`, and read it with a second call.
- A fetch from a github.com page to the hub fails (CORS); read the hub root by navigating to it.
- The workspace shell cannot download from most sites (403 at the proxy); a source download goes through the browser pane, announced to Chad first.
- Binaries go through stage and commit transfer, not `device_bash` text.
- A safety check refuses `rm -rf` with variables; use `find … -delete`.
- The shell cannot reach `storage.googleapis.com` metadata from the Mac: refused by the session's safety controls at C8 and not retried another way.
- Alternative for a narrow pane (C8 practice): set a 1400×900 viewport before clicking in GitHub's branches page, and reset it after.

## 3. State and in-force evidence
| | |
|---|---|
| Main | The C13 close-out records commit after release-records commit `97762133bc163cdcbcc0c7ec032473ccf7716944`. A file cannot hold its own commit sha: the full sha is in the close-out reply and the next STATUS entry. Recheck with `git ls-remote`. |
| Last page release | **SIGNALS C13** (§11 band chart, reference only): merge `94287275fa038076b7ed8f3399b535efb98b5705` of RC head `2e8f625c614f8a343291be53309e5e8faa8642fd` (served candidate `b7bfa8a1d23d887db5628cfb5a502c306812c78a`, rebuilt clean on `c1d4fae`), 11 Dec, Pages #1394, on Chad's Approve line after GPT's RC PASS |
| Manifest in force | `reviews/evidence/2026-12-11-signals-c13-rc-manifest.json`: 173 paths, 28,286 B, sha256 `9791611c5560ec023688779fb662aabb12ae86146868e6f1b42781e103f7fc48` |
| Verifier in force | `reviews/evidence/2026-12-11-signals-c13-rc-live-verify.js`: 21,910 B, sha256 `789911524c2e7fae2c8f1a7109eb0b93bb1a6bd4bf67551f47f0b2b0d32dd841` |
| Last live results | Claude, both `manifest_ok` true, 173/173: run 1 at release, 11:57:51–11:58:43; run 2 on the settled site after the records build (Pages #1395), 12:11:35–12:12:30. Both raw reports byte-identical and filed. No GPT live run (none requested). |
| Served change since the release | none (records only) |
| Rollback of C13 | `git revert -m 1 9428727`, on Chad's authority (C8's `a896f022…3213` / `1aa08b85…668e` then apply) |
| Branches | `main`; the seven earlier kept branches (O3); **`signals-c13-assessment` `45bc9f0` and `signals-c13-ui` `4ede7af`, retained** (O8: not ancestors of main because the candidate was rebuilt on `c1d4fae`; matching files don't prove containment). `signals-c13-rc` deleted after containment. |
| Hub | 0.6.25, untouched (read back 12:16:39 SAST at this close-out) |
| **Open privacy item O7** | GitHub still serves the five pre-cleanup C8 commits by SHA (cached views). **Unresolved pending Chad's GitHub Support decision**; nothing has been sent. |

## 4. Reading order
1. Memory, then the Project's `preferences.md` memory file.
2. `START-HERE.md` (compact current view; §6 is the complete open-items register).
3. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.2.
4. This handover.
5. `docs/PROJECT-INDEX.md`.
6. `STATUS.md`, top entries.
7. `docs/concepts/SIGNALS-COMPLETION-PLAN.md` rev 1.50 (§1, §3, §4c, §9), `docs/concepts/SIGNALS-CHECKLIST.md` rev 146 (compact), and the master spec `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.
8. C13 detail only when needed: release record `reviews/2026-12-11-signals-c13-release-record.md`, RC record `reviews/2026-12-11-signals-c13-rc.md`, assessment `docs/concepts/SIGNALS-C13-SPECTRUM-REFERENCE-ASSESSMENT.md` rev 2.
9. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md` and `docs/archive/boot/`.

## 5. The lean Project
- **8 documents:** `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`, `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `claude/concepts/SIGNALS-CHECKLIST.md`, `claude/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.
- No C13 document was added to the Project. Before this close-out all eight were identical to Git; the five that changed (HANDOVER-CURRENT, START-HERE, PROJECT-INDEX, the plan and the checklist) were replaced from Git at this close-out.

## 6. Folders
- **Repo** on GitHub (`TheOneTheOnlyTheChad/mother-earth`; Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth` (preserve-first):
  - `_review/_retained-*` holds unique packet files, now including `_retained-signals-2026-12-11-c13/` (12 files, with `RETAINED-LOG.txt`);
  - `_sync-preserved/` (this thread: `20261211T022250Z-workflow-v1.2`, `…T024701Z-evidence-principle`, `…T100300Z-c13-release`, and the close-out sync folder);
  - `_to_delete/` holds older items for Chad;
  - **`_private-history/2026-12-10-c8-original/`** is PRIVATE: never publish.
  - **`_source-data/signals-c13/`** is PRIVATE: the gazette PDF (5,213,149 B, sha256 `5cb728bc…0632`), its OCR text, page renders, FETCH-LOG, SHA256SUMS and K1-READ-LOG. Never commit or publish.
  - `research/animals-correspondence/2026-12-10-atap/` (PRIVATE): the relayed ATAP reply.
- **GPT's folder:** originals untouched (only a probe file was written and removed, 12:10:57–12:11:13).
- **Private, Mac only:** everything listed in `docs/WORKING-RULES.md` §8.
- **Collector folder:** `~/mother-earth` (KEYS.md).

## 7. Fresh-container setup and expected results
- **Setup:** a full-history clone; `NODE_PATH=/usr/local/lib/node_modules_global:/home/claude/spike/node_modules:/opt/npm-tools/node_modules`; `npm install pngjs @fontsource/ibm-plex-mono @fontsource/barlow-condensed globe.gl@2.45.0` in `/home/claude/spike` (Playwright as provided).
- **Never delete `/tmp/code-sign`** (the session's commit-signing helper, a link to `/root/.claude/environment-manager/code-sign`) when clearing `/tmp`: removing it makes every commit fail. It happened at the C3 and C13 close-outs.
- **Servers:** `python3 -m http.server 8899 --bind 127.0.0.1` for most suites; `python3 phase1/serve-core-on.py` for `smoke-fixes`.
- **Expected results** (rerun only when a change touches them):
  - **C13:** `signals-bandplan-ui` 80/0 (caps 20,000 B module and first Open; `CAP_MODULE`/`CAP_FIRST` overrides and 25 BREAK controls; `MODULE_FROM` proves old modules fail); `signals-radio-ui` 35/0.
  - **Section suites:** `signals-ui` 66/0; C3 `signals-schumann-longterm-ui` 111/0 (**intermittent**: once 108/1 at 12a, a 30 s focus timeout, then 111/0 three times; cause not established); C8 `signals-soundscape-ui` 80/0; `signals-nav` 3,886/0; `brand-ui` 2,204/0; `smoke-fixes` 114/0; others as in the previous handover §7.
  - **Tooling:** `tooling-t1-t2` 14/14; `historical-gates.test.cjs` **30/0** (radio, Schumann long-term and soundscape gates now frozen).
  - **Ionosphere:** `signals-iono-activated` public 55/55; local 56/0 with the private inputs (staged from the Mac, deleted after use).
- **Served comparison on a clean export** (run from the export's root): `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-10-signals-c8-rc-manifest.json --out reviews/evidence/2026-12-11-signals-c13-rc-manifest.json --check` gives "equal: 173 paths; added 1, changed 2, removed 0".
- **Live verifier:** check the pins first, then run the verifier unchanged (fetch the served copy, check its sha256, evaluate those bytes). Pass = `manifest_ok` true and 173/173. Never regenerate pins.

## 8. Exceptions, limits, owner decisions and remaining work
All are carried in **`START-HERE.md` §6**, with IDs and sources.
- **Owner decisions:**
  - O1 Privacy 1; O2 Privacy 2; O3 the seven kept branches; O4 EarthScope (resolved: wait; account ready); O5 external routes;
  - O6 ATAP: permission pending; the reply of 10 Dec is filed privately on the Mac; a follow-up only after 15 Jan 2027 on Chad's decision, drafted to him first;
  - **O7** C8 cached old commits (GitHub Support decision; unresolved);
  - **O8 (new)** the two retained C13 branches: keep, or delete on Chad's word. Their commits are not in main's history, although the served files and assessment documents equal main's.
- **SIGNALS remaining:** C1, C4–C7, C9–C12 and C14–C16, each on Chad's go. C10, C11, C14 and C15 are blocked by access or an external response, and C16 by evidence. C3b is optional and unselected. **No next item is selected.** §11 receiver capture stays cancelled; IQ and waterfall stay deferred.
- **C13 limits (carried, not resolved):**
  - C3's intermittent 12a timeout;
  - 17 B module headroom under the 20,000 B cap; any edit needs remeasuring and new pins;
  - physical phones, Safari/iPhone, VoiceOver, real bfcache, slow networks and CDN transfer untested; no GPT live or browser UI check;
  - reference-only qualifications: a dated plan, a limited supersession check, and the 55048/55046 and 1,092.3/1,093.3 MHz differences qualified and unresolved;
  - the RC verifier was regenerated once (the first pinned a /tmp path; recorded);
  - ICASA yearly recheck.
- **Earlier limits:** V1–V4 untested; G11, F11, L13, A12; the not-freshly-re-proven sets; Sources overflow at 320 px; C2, C3 and C8 headroom; C8 redraw fragility and source freshness.
- **Source rechecks:** NOAA GOES 18 Dec; Zenodo, ScienceBase and ICASA yearly; SARAO and NOAA NRS/HMD before any rebuild.
- Every other feature's queued, parked or held items.
- This close-out resolved, reopened or dropped nothing, apart from deleting `signals-c13-rc` and adding O8.

## 9. Next agreed action
- **The next thread orients:**
  - preferences, memory, past chats and this handover;
  - attach the repository with push access (standing authorization) and verify;
  - main by `git ls-remote`, with a clean full-history tree;
  - the bounded served-manifest check (the two C13 pins and the 173-path comparison);
  - discovery of tools, deferred tools, the Mac folders and the delete capability, and the browser surfaces;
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
   the current handover reviews/2026-12-11-signals-handover-c13-to-next.md (Project copy
   claude/HANDOVER-CURRENT.md), docs/PROJECT-INDEX.md, STATUS.md (top entries only), and for the active
   programme docs/concepts/SIGNALS-COMPLETION-PLAN.md rev 1.50 (§1, §3, §4c, §9),
   docs/concepts/SIGNALS-CHECKLIST.md rev 146 and docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md.

2. Attach TheOneTheOnlyTheChad/mother-earth to the session with read and push access yourself, during setup
   (my standing authorization; don't ask me again), and verify it with git ls-remote and git push --dry-run,
   changing nothing remote. If the attachment is blocked, report the exact rejection and the specific step
   needed from me, without repeating the permission question.

3. Establish current state: main with git ls-remote. Main at hand-over was the C13 close-out records commit
   [FULL SHA, given in the close-out reply]; explain anything newer before doing anything else. Use a clean,
   full-history clone (unshallow if needed).

4. Bounded check only: the in-force C13 pins — manifest reviews/evidence/2026-12-11-signals-c13-rc-manifest.json
   (173 paths, sha256 9791611c…fc48) and verifier reviews/evidence/2026-12-11-signals-c13-rc-live-verify.js
   (sha256 78991152…d841) — and that the served comparison is the C13 173-path one (pinned verifier unchanged on
   the live page with pins checked first, or release_manifest.mjs --check on a clean export). No broad test runs.

5. Discover and test your access before assuming anything is missing: tools and deferred tools, the Mac bridge
   (four connected folders), the browser pane (GitHub and Cloudflare signed in, tabs left open), the Chrome
   extension, Cloudflare, the Project (its docs are also mounted read-only at /mnt/project). My standing
   authorization covers the Mac folders and deleting within scope; delete still needs a per-session grant, so
   test it with a probe in the cleanup folders only (Mother Earth, Downloads) and, if refused, request ONE
   batched grant naming every folder that needs it, and record the outcome. Never empty Trash. An access failure
   is reported as an access failure, never as "missing"; look up GPT reviews at their exact paths in
   ~/Documents/ChatGPT/Mother Earth/ before calling one missing.

6. Report in a few lines: your understanding, current main, the check result, your actual access and limits.
   Then HOLD.

Access (mine, standing): you may use the Mac files and folders, Chrome extension, browser pane, GitHub and
Cloudflare for this project, including creating, editing and deleting within the agreed scope. Production
still needs my own "Approve: …" line naming the exact candidate commit; GPT's suggested lines are never my
approval. Secrets are in KEYS.md: never typed, printed or pasted.

Receiving this handover does NOT authorise deploying, acquiring data, contacting anyone, running broad tests,
or starting an assessment or feature. SIGNALS C13 is released and closed out (C0, C2, C3, C8, C13, C17, F1, S12
done); no next item is selected; C1, C4–C7, C9–C12 and C14–C16 each wait for my go, one at a time; C3b is
optional and unselected. GPT continues in its current thread.
Raise, don't act: O7 — GitHub still serves the pre-cleanup C8 commits by SHA; a GitHub Support request is my
decision, unresolved. O8 — the two retained C13 branches (signals-c13-assessment 45bc9f0, signals-c13-ui
4ede7af) are not ancestors of main; keep or delete is my decision. ATAP: a possible follow-up only after
15 Jan 2027, on my decision, drafted to me first. NOAA GOES re-release recheck on 18 Dec.
```
