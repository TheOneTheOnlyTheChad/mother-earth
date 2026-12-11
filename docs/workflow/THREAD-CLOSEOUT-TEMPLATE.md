# Thread close-out template (version 1.3, 11 Dec 2026)

Standard: `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3. Copy this checklist into the close-out record (`reviews/<date>-<name>-closeout.md`) and fill every line with evidence or "not applicable, because …".

## 0. First, before any other close-out work: delete capability (workflow practice 1)
- [ ] Repository `TheOneTheOnlyTheChad/mother-earth` attached with read and push access (standing authorization; attached proactively at setup); push verified by dry run. If blocked: the exact rejection and the step needed from Chad recorded, question not repeated.
- [ ] Actual delete tested in each cleanup folder (Mother Earth, Downloads, any other scoped cleanup folder) with a probe file; time and result for each. **Probe only the scoped cleanup folders:** never write a probe into GPT's folder, `~/mother-earth` or any folder not being cleaned (workflow practice 13).
- [ ] Where refused: **one batched session grant** requested for all of them, naming each folder. Grant result and time recorded; probe retest passes; probes removed. Skip the request if a grant is already active in the session, and say so.
- [ ] If declined or unavailable: blocker recorded; the reversible fallback (move to `_to_delete/`) is used instead. **Trash is never emptied.**

## 1. Release boundary (if anything was released)
- [ ] Merge, parents, approved head, payload; merge tree equals the approved tree.
- [ ] Deployments (ids and success times, SAST); served paths changed since the release: [n of N].
- [ ] In-force manifest and verifier (paths, sizes, sha256); rollback command.
- [ ] Final live run after the records build settled: who, when, result. Evidence labelled fresh, reused or composed.

## 2. Records
- [ ] Release record and any addenda; GPT files filed unchanged (sha256 equal to GPT's originals).
- [ ] Every expected GPT review looked up at its exact path, or in an unfiltered listing of GPT's folder, before any is called missing (workflow practice 11). Access failures are recorded as access failures, and checking errors as checking errors (practice 12).
- [ ] STATUS (newest first), plan and checklist revisions, START-HERE current view (§2 live state, §5 next action, §6 open items with IDs and sources).
- [ ] Private correspondence kept private on the Mac; public records hold a factual summary only, with nothing cleared that wasn't.

## 3. Branches
- [ ] Containment proof for each branch to delete (ancestor of main, or tree identical to a merged tree), recorded in evidence.
- [ ] Deleted in the GitHub branches page; `git fetch -p` shows the expected set.
- [ ] Kept branches listed with heads and why each stays.

## 4. Mac and Downloads
- [ ] Review copies out of `_review/`: Git-identical copies deleted (when delete is granted), unique files moved to `_review/_retained-<name>/` with a log, scratch removed.
- [ ] Mirror synced preserve-first at the final commit; differences reported.
- [ ] Downloads: only exact duplicates of preserved files removed; Trash and `_to_delete/` left for Chad.
- [ ] Measurements: files and bytes per action and location.

## 5. Container
- [ ] **Clean only identified project scratch paths** (workflow practice 13): list each path to remove before removing it (for example the session's export, staging and evidence-scratch directories it created), remove those paths by name, and never sweep `/tmp` or any other shared directory with a wildcard.
- [ ] **Environment tooling preserved:** `/tmp/code-sign` (the commit-signing link) and any other environment-provided path left untouched; checked present after cleanup (`ls -la /tmp/code-sign`) and before the final commit.
- [ ] Clone and toolchain kept; space freed measured.

## 6. Project (lean)
- [ ] Every Project document classified: keep (current governing or active), or remove after proof of preservation (identical Git blob, or archived first: public-safe to Git, private to the Mac).
- [ ] `claude/HANDOVER-CURRENT.md` replaced in place; superseded copies removed.
- [ ] Document count and the Project tool's knowledge figure before and after.

## 7. Handover
- [ ] Handover file: roles, access paragraph verbatim (with the standing repository-attachment authorization), state and pins, reading order, folders, setup and expected results, exceptions and limits, owner decisions, remaining work, next agreed action (orient and HOLD).
- [ ] One complete copy-and-paste opener from `THREAD-OPENER-TEMPLATE.md`.
- [ ] Clean tree, everything pushed; final main reported in full.

## 8. Final report to Chad
Final main; release and live state; cleanup measurements by location; Project before and after; anything that needs him; the opener.
