# Mother Earth workflow standard

**Version 1.4, 30 Dec 2026** (v1.0: Chad's instruction at the lean-Project close-out; v1.1: Chad's instruction at the C8 close-out; v1.2: Chad's instruction of 11 Dec on repository attachment; v1.3: Chad's instruction of 11 Dec on bounded cleanup; v1.4: Chad's instruction of 30 Dec on messages for GPT). This file is the project standard for how work moves from an idea to a released, recorded feature. Standing rules (roles, access wording, privacy, testing principles) are in `docs/WORKING-RULES.md`. Templates: `docs/workflow/THREAD-OPENER-TEMPLATE.md` and `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md`.

**Precedence.** A feature spec supplies its own requirements, acceptance checks and caps. **A spec does not change this workflow.** If a spec or a thread needs the workflow to work differently, that is raised with Chad, agreed explicitly, and recorded as a new version of this file (change log at the end). Until then this version applies. What Chad says in the thread overrides both.

## 1. The sequence
| # | Stage | Output | Gate to the next stage |
|---|---|---|---|
| 0 | **Orientation** | Current state checked, governing records read, access discovered, a short report, then HOLD | Chad's go for a named item |
| 1 | **Bounded assessment or specification** | A docs-only assessment or proposal on its own branch: sources and terms, method, caps, risks, decisions needed (numbered D1…), the tests that will prove it | GPT review of the document; revisions until it passes |
| 2 | **Owner decisions and go** | Chad's choices on each decision and his go for a branch build | Chad's own words; GPT's recommendations are not his decisions |
| 3 | **Branch implementation and meaningful testing** | Code on a feature branch from current main; tests selected from the changed feature and its shared dependencies; new checks shown to bite; carried failures disclosed | A preview record with results |
| 4 | **Independent GPT review and fixes** | GPT reviews the preview; each finding fixed with a check that fails on the old head; focused recheck | GPT PASS on the preview |
| 5 | **Exact release candidate** | RC branch with frozen served bytes, REGISTER and Sources entries, a release manifest and a pinned live verifier, local verification with negative controls, private-material scan; GPT's RC review | GPT RC PASS |
| 6 | **Chad's own exact-candidate approval** | "Approve: …" in Chad's own words naming the exact candidate commit (one line per production action: REGISTER filing, merge, hub deploy) | Nothing reaches production without it |
| 7 | **Deployment and verification** | Before merging, GPT's RC review read from its exact path (practice 11); `--no-ff` merge and push; Pages deployment success (deployments API, or the Deployments page where the API path is refused, recorded as an access limit); live manifest and verifier sha256 checked first; pinned verifier run unchanged in the browser pane; focused live checks | `manifest_ok` true and full count; failure means stop and report, with the named rollback |
| 8 | **Records, preservation, cleanup and handover** | Release record, STATUS, plan and checklist, START-HERE current view; GPT files filed unchanged; branch containment and deletion; preserve-first Mac sync; lean Project; cleanup measurements; handover and opener | Chad's next go |

**Hub changes** follow the same stages with `docs/HUB-DEPLOY-RULE.md`: a named reviewed candidate, Chad's own line, fresh main and live drift checks, a rollback and read-backs.

### 1a. Docs-only and records-only work
Stages 0–2 and 8 apply unchanged. Stages 3–7 shrink to: write on a branch (or directly on main for records Chad has asked for), have GPT review where Chad wants it, show that **0 served paths changed** against the manifest in force, and push. No RC, manifest or verifier is needed, and no Approve line unless the change touches production behaviour, REGISTER filings or something Chad reserved. Docs that would publish private material are never pushed.

### 1b. Tests-only and tooling-only work
As 1a, plus the tests prove what they claim (controls that fail, results recorded), and the served comparison is unchanged. Merges to main of tests or tooling still go on Chad's line where he has asked for one.

## 2. Practices that apply at every stage
1. **Up-front discovery.** At the start of a thread, list the tools, deferred tools and browser surfaces actually present and test them before assuming anything is missing. Raise only **genuine session grants** (for example Mac delete permission or a new folder) together, once, at the start, naming each one. Never ask again for what the existing authorization covers, and never re-request a grant that is already active in the session.
   - **Delete capability is discovered and evidenced up front** in any thread that will clean up (always at a close-out, before any other close-out work). Test actual delete in each cleanup folder: Mother Earth, Downloads, and any other scoped cleanup folder. Use a probe file and remove it, and record the times and results. Where delete is refused, request **one batched session grant** for all of those folders, then record the grant and a passing retest.
   - **Repository attachment is part of initial access setup.** Chad's standing authorization covers attaching `TheOneTheOnlyTheChad/mother-earth` to the session with read and push access. Discover it and attach it proactively (the session's repository attachment flow, push access) without asking Chad again; then verify without changing anything remote (`git ls-remote`, and a `git push --dry-run` that reports up to date). Without the attachment the git proxy refuses pushes (HTTP 403, repository not in the session's authorized set).
   - **Folder and delete capabilities are checked up front** (connected folders, then the delete probe above). Any genuinely required session grants (folders, delete) are batched into one request each, never asked piecemeal or twice.
   - **If attachment or a grant is blocked,** report the actual rejection accurately (the tool, the exact error or the automatic safety-review reason) and the specific technical step needed from Chad. Do not repeat the same permission question, and do not get around the refusal another way.
   - Attachment and grants authorise no production release: production still needs Chad's own "Approve: …" line naming the exact candidate commit.
   - Chad's standing authorization is not a substitute for a missing technical grant.
   - A declined or unavailable grant is recorded as a blocker, with an allowed reversible fallback (move to `_to_delete/`), never a bypass.
   - **Never empty Trash.**
2. **Existing authorization.** Chad's standing access paragraph (`docs/WORKING-RULES.md` §2) covers creating, editing and deleting within the agreed scope. It does not cover production releases, unrelated changes, contacting anyone, downloads without notice, or spending.
3. **Private correspondence.** Provider emails, replies, attached papers and GPT's correspondence logs stay private on the Mac (`research/*-correspondence/`, `_review/…-PRIVATE/`). Public records get a factual summary only: who, when, what was asked or offered, what is cleared and what is not. A reply grants nothing until it says so in writing. Never chase, duplicate or send without Chad.
4. **Evidence attribution.** Every result says who ran it (Claude, GPT, Chad), where, on which commit, and whether it is **fresh**, **reused** (inputs unchanged, with the original run named) or **composed** (assembled from parts). A GPT smoke is never presented as a full run; a composed count is never presented as one run.
5. **Preserve-first sync.** Before overwriting any Mac file that differs from main, copy it to `_sync-preserved/<UTC timestamp>/<path>`, then copy and hash-check. Report every difference.
6. **Branch containment.** Before deleting a branch, prove its head is an ancestor of main (or that its tree is identical to a merged one) and record the proof. Branches with unique work stay until Chad decides. Delete in the GitHub branches page in the pane.
7. **Lean Project retention.** The claude.ai Project holds only current governing documents and active work (`docs/WORKING-RULES.md` §9.5). Before removing a Project copy, prove it is preserved: identical by hash to a Git blob, or archived first (public-safe to Git, private to the Mac). Each close-out replaces `claude/HANDOVER-CURRENT.md` in place.
8. **Cleanup measurements.** Report each cleanup with numbers: files and bytes deleted or moved, by location; Project document count and the Project tool's knowledge figure before and after; container space freed. Delete only Git-identical copies or scratch; move unique files to `_review/_retained-*` with a log.
9. **Records.** Measured clock times (SAST) or labelled commit times; hashes from committed bytes; GPT files filed unchanged with their sha256 checked against GPT's originals.
10. **One item at a time.** A handover, opener or close-out starts no new feature or assessment. The next item begins only on Chad's go.
11. **Reviews are looked up at their exact paths.** Before saying a GPT review is missing, check the exact expected paths in GPT's shared folder (`~/Documents/ChatGPT/Mother Earth/`): the file names Chad gave, the established pattern `SIGNALS-<ITEM>-<STAGE>-REVIEW-<date>.md` with its `-EVIDENCE-` zip, and known variants (CLEAN-RC, RC, RECHECK, POST-RELEASE). Use a direct `ls` of each exact name or an unfiltered listing, never a truncated one (`head` or `tail`). Report what was checked.
12. **Access failures are recorded as access failures.**
    - If a path, API or site cannot be reached (refused, not permitted, not connected), the record says exactly that, with the tool and error. It never says the thing does not exist.
    - If something was missed because of Claude's own checking error, the record says that instead, and keeps the chronology.
    - Nothing is re-tried another way to get around a refusal.
13. **Bounded cleanup** (lesson from the C3 and C13 close-outs, where a `/tmp` sweep removed `/tmp/code-sign` and the next commit failed).
    - Clean **only identified project scratch paths**: name each path before removing it, remove it by name, and never sweep `/tmp` or another shared directory with a wildcard.
    - **Preserve environment tooling**, including `/tmp/code-sign` (the session's commit-signing link); confirm it is still present after cleanup.
    - **Probe only scoped cleanup folders** (Mother Earth, Downloads, or another folder actually being cleaned). Never write a probe into GPT's folder, `~/mother-earth` or any folder not being cleaned.
14. **Messages for GPT are copy-and-paste blocks.** Chad relays them, often from his phone.
    - Give each one as **a single fenced code block**, complete and ready to send, with nothing to assemble and no edits listed separately. If it changes, give the whole block again.
    - It holds: the exact head and main, the Mac packet path and the file to start with, any GPT file filed with its bytes and hash, what GPT is asked to check, and what is not authorised.
    - It points to files rather than carrying their contents. Notes for Chad stay outside the block.

## 3. Thread types
- **Programme thread:** runs one item through the stages above, then closes out with `THREAD-CLOSEOUT-TEMPLATE.md`.
- **Mini thread** (a small fix or deployment): opened with `THREAD-OPENER-TEMPLATE.md` plus the task; the same gates apply in proportion; it closes with a short close-out (records, branch, sync, handover pointer).
- **Close-out thread or step:** follows `THREAD-CLOSEOUT-TEMPLATE.md` and ends with one copy-and-paste opener built from `THREAD-OPENER-TEMPLATE.md`.

## Change log
| Version | Date | Change | Agreed by |
|---|---|---|---|
| 1.4 | 30 Dec 2026 | Practice 14: every message for GPT is one complete copy-and-paste block. `docs/WORKING-RULES.md` §1 and the opener template follow | Chad (instruction of 30 Dec 2026) |
| 1.3 | 11 Dec 2026 | Practice 13 bounded cleanup: clean only identified project scratch paths; preserve environment tooling including `/tmp/code-sign`; probe only scoped cleanup folders. Close-out template §0 and §5 and the opener template follow | Chad (instruction of 11 Dec 2026, after the C13 close-out) |
| 1.2 | 11 Dec 2026 | Practice 1: repository attachment (`TheOneTheOnlyTheChad/mother-earth`, read and push) discovered and made proactively at initial setup under Chad's standing authorization, verified without remote changes; folder and delete capabilities checked up front with batched grants; a blocked attachment or grant reported with the actual rejection and the step needed from Chad, without repeating the question; production still needs Chad's exact-candidate Approve line | Chad (instruction of 11 Dec 2026) |
| 1.1 | 10 Dec 2026 | Delete capability discovered and evidenced up front, with one batched session grant (practice 1); reviews looked up at exact paths before being called missing (practice 11); access failures recorded as access failures, checking errors as checking errors (practice 12); stage 7 notes the Deployments page when the API path is refused | Chad (C8 close-out instruction of 10 Dec 2026), following GPT's post-release review |
| 1.0 | 10 Dec 2026 | First written standard, recording the sequence in use since November (orientation → assessment → decisions → branch build and tests → GPT review → RC → Chad's Approve line → deploy and verify → records and handover), with the docs-only adaptation and the practices list | Chad (instruction of 10 Dec 2026) |
