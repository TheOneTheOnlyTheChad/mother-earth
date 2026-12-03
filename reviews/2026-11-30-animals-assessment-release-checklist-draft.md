# Animals assessment card: integration with current main, and release checklist (draft)

**Rev 2.3, 3 Dec 2026: step 14 complete (GitHub branch deleted).** **Rev 2.2, 3 Dec 2026 (Claude, Animals thread, close-out): RELEASED AND CLOSED OUT.** The card went live on Chad's merge line of 3 Dec 2026 (merge `e0de2e5`). Step status at close-out, against Part B below:

| Step | Status | Where |
|---|---|---|
| 1. R1 resolved | **DONE** 30 Nov | `docs/research/animals-source-audit/ENQUIRIES-ANIMALS.md` rev 8 |
| 2. Documents completed from R1 | **DONE** 30 Nov (REGISTER draft rev 4; later rev 4.1, rev 4.2) | `reviews/2026-11-30-animals-assessment-register-draft.md` |
| 3. Integrate and test; source re-check | **DONE** twice: 1 Dec (main `634374d`, edition 2026-1, not applied) and 3 Dec (main `dc30bed`, edition 2026-2, applied) | `reviews/2026-12-01-animals-assessment-release-rc.md`, `reviews/2026-12-03-animals-assessment-refresh-rc.md`, `reviews/2026-12-03-animals-assessment-source-check.md` |
| 3a. Frozen manifest | **DONE**: `reviews/evidence/2026-12-03-animals-assessment-refresh-manifest.json` (124 paths, `277b086d…2361`), verifier `4dc93520…63c5`; the 1 Dec manifest kept as a record of the intermediate candidate | same |
| 4. GPT release review | **DONE**: integration PASS (1 Dec, `6f618e4`) and refreshed-RC PASS (3 Dec, `357c6a6`) | `reviews/2026-12-01-animals-assessment-integration-gpt-review.md`, `reviews/2026-12-03-animals-assessment-refresh-rc-gpt-review.md` |
| 5. Chad's device decision | **DONE** 3 Dec: phones, Safari, screen readers, print, true 200 % zoom released untested, accepted | STATUS 3 Dec |
| 6. REGISTER line and filing | **DONE** 3 Dec, main `9f700b92`, draft rev 4.2 (`56746f11…98ec1`) | REGISTER.md |
| 7. Check after the REGISTER commit | **DONE**: main merged into the branch (`49bb2110`, REGISTER.md and STATUS.md only); served files equal to `357c6a6`; manifest `--check` equal | `reviews/2026-12-03-animals-assessment-release-identity.md` |
| 8. Merge line and merge | **DONE** 3 Dec: `4ef860f` merged, `e0de2e5` (no-ff; tree equal to the candidate's) | release record |
| 9. Served-file check | **DONE** 3 Dec 15:41:35–15:42:31 UTC: verifier run unchanged, manifest_ok true, 124/124; five cards read live; no Red List request | `reviews/2026-12-03-animals-assessment-release-record.md` |
| 10. Record | **DONE** (release record, REGISTER live header, STATUS, START-HERE, HANDOVER, close-out handover) | close-out commit |
| 11. GPT live smoke | **NOT DONE**: Chad's call; no independent GPT live check of this release | — |
| 12. R2 copy to IUCN | **CLOSED**, not required (IUCN, 27 Nov) | — |
| 13. Upkeep | **REMAINING**: next successful check due **3 Jun 2027**, or when IUCN announces an update naming one of the five; nothing reminds anyone; the card shows its overdue state | REGISTER entry |
| 14. Close-out | **DONE** 3 Dec: Mac review copies cleaned; `animals-assessment-rc` deleted locally at close-out and **on GitHub at about 16:22 UTC** by the new Animals standby thread on Chad's word (branches page in the browser pane; `git push --delete` again failed; confirmed gone by `git ls-remote`; it was an ancestor of main, 0 ahead) | handover §7, §10; STATUS 3 Dec |
| Rollback (Part B text below) | **Superseded** by the release record's rollback section (narrow restore recommended; whole-merge revert trial-run) | `reviews/2026-12-03-animals-assessment-release-record.md` |

Everything below is the checklist's earlier text, kept as history. Its "NOTHING IS RELEASED" lines describe the state when they were written.

**Rev 2, 30 Nov 2026 13:28 UTC (clock reading), Claude ("Animals 5" thread), on Chad's line of 30 Nov 2026** ("Go: Animals preparation only. Record R1/R2 closed under GPT's review, correct the release drafts, audit the parked assessment branch against current main without changing it, and prepare the IWC-only whale-summary brief. Return a readiness list. No implementation, heavy test runs, release integration, merge or deployment yet."). **R1 and R2 are closed** (IUCN's written replies of 27 and 30 Nov 2026; GPT's reviews of 27 and 30 Nov). Rev 2 corrects the stale instructions GPT listed on 27 Nov (steps 2, 5 and 12, the opening and Part C) and points to today's read-only audit. History below is kept as written. **This file supersedes rev 1.1, which stays unchanged on branch `animals-assessment-rc` (`ab1a223`); at integration this text replaces it.** Read with `reviews/2026-11-30-animals-assessment-branch-audit.md`.

**Rev 2.1, 30 Nov 2026 13:40 UTC (clock reading):** GPT's preparation review of 30 Nov (filed unchanged as `reviews/2026-11-30-animals-preparation-gpt-review.md`) asked for three corrections here: a frozen Animals release manifest pinned before approval (step 3a, step 9); exact paths and candidate anchors in the approval lines (steps 6 and 8); release hashes and dates that follow the final successful source check (steps 3, 9 and 13). Made below, each marked "rev 2.1". GPT's verdict: permissions stay cleared; no build or release clearance.

**STILL A DRAFT. NOTHING IS RELEASED.** The permission gate is closed; the release steps (3 onward) are not started, and the integration recorded in Part A is stale.

---

*Rev 1.1 as written on 23 Nov follows, with corrections marked "rev 2".*

Written by Claude, 23 Nov 2026, 04:47 UTC (workspace clock reading), "Animals assessment" thread. Branch `animals-assessment-rc` only. **Rev 1.1, 23 Nov:** GPT's document fixes applied (`reviews/2026-11-23-animals-assessment-release-prep-gpt-review.md`): the account wording, a check after the REGISTER commit (new step 7), and the rollback wording. GPT: the checklist order is sound; no further full review round for these edits.

*(23 Nov, history:)* A DRAFT. NOTHING IS RELEASED. R1 IS UNRESOLVED. No merge to main, no REGISTER filing, no IUCN message, no API token. This checklist cannot be run past step 1 while R1 is open. **(rev 2: R1 resolved 30 Nov 2026; step 1 is done.)**

Chad's line (his own message, 23 Nov): "Bring current main into `animals-assessment-rc`, resolve any conflicts and rerun the six required checks. Report any substantive changes for GPT review. Finish the REGISTER and release checklist as drafts, keeping R1 explicitly unresolved. Branch only; no merge, token or follow-up."

## Part A. Integration with current main (done)

| | |
|---|---|
| Branch before | `0ebe05e` |
| Main merged in | `7960335` |
| Merge commit on the branch | `70aeb62` |
| Conflicts | none |
| What main brought in | four files, all docs: `STATUS.md`, `HANDOVER.md`, `reviews/2026-11-22-earth-from-space-alarm-assessment.md`, `reviews/2026-11-23-earth-from-space-rehearsal-plan.md` (283 lines added) |
| Page, script, style, data or test files changed by the merge | none |

**Substantive changes for GPT: none from the merge.** Main had moved by docs only. The candidate's code is byte for byte what GPT reviewed: `animals-assessment.js` `2df25f9a…3a1a`, shipped file `b1c7afa9…8265`.

How the branch now differs from main, outside docs and reviews (twelve files; list kept as `reviews/evidence/2026-11-23-animals-assessment-integration/branch-vs-main.code-files.txt`):

- New: `animals-assessment.js`, `assets/animals/assessments-R1.json`, `phase1/animals/red-list-assessments.json`, `phase1/animals/build_assessments.py`, `phase1/animals/build_assessments.test.py`, `phase1/animals-assessment-ui.test.cjs`.
- Changed: `animals.html`, `animals.js` (header comment only), `style.css` (four added rules), `sources.html` (the Animals section), `phase1/animals-tab-ui.test.cjs`, `phase1/animals-census-ui.test.cjs`.

### The six required checks on the merged tree (Claude's runs, cloud workspace, each alone, on `70aeb62`)

| Check | Result | Time (UTC, 23 Nov) |
|---|---|---|
| `python3 -I phase1/animals/build_assessments.test.py` | 86 passed, 0 failed | 04:28:16 |
| `python3 -I phase1/animals/build_assessments.py --check` | identical, `b1c7afa9…8265` | 04:28:16 |
| `animals-assessment-ui` | 51 passed, 0 failed | 04:28:16 to 04:28:28 |
| `animals-census-ui` | 71 passed, 0 failed | 04:28:28 to 04:31:46 |
| `animals-tab-ui` | 277 passed, 0 failed | 04:31:52 to 04:38:45 |
| `animals-corridor-ui` | 102 passed, 0 failed | 04:38:45 to 04:47:26 |

Logs: `reviews/evidence/2026-11-23-animals-assessment-integration/`. Chromium through Playwright, software renderer, 2 cores. The 18 deliberate breaks were not rerun on the merged tree: they were all caught earlier the same day on the same code (`7be31cc`), and the merge changed no file a break edits.

**This integration goes stale.** Every commit to main after `7960335` reopens it. Step 3 below repeats it at release time.

### Three points for GPT's eye (documents, not code)

1. **REGISTER draft rev 3** (`reviews/2026-11-22-animals-assessment-register-draft.md`). One correction of fact: rev 2 said no account is used. Chad's Red List account was used for the subpopulation search and to open the "API access" page; no shown value comes from it, and no token was requested. Also added: the citation access date, the "ccessed" upkeep note, the four GPT reviews, and R1 split into the three places it must cover.
2. **The Sources page sentence** for the five cards (`sources.html`, Animals section) says the cards are shown "under its Terms and Conditions of Use, version 3.1". That wording was reviewed with the candidate. It names the terms and not whatever finally resolves R1. It should be read again against R1's actual resolution before release (step 2).
3. **Version stamps.** `animals.html` on the branch loads `style.css`, `animals.js` and `animals-assessment.js` with `?v=202612250100`. The stamp was set on 22 Nov and not moved for the 23 Nov citation change. The live site has never served `animals-assessment.js`, so no visitor holds an old copy. A browser that opened the Mac review copy before 23 Nov may. Proposed: leave it, and move all three stamps only if the code changes again before release.

## Part B. Release checklist (draft; not started)

Order matters. Each step names who does it. Steps 5, 6 and 8 need Chad's own words, written fresh; every earlier Approve line is spent.

**Gate: R1.**

1. **R1 is resolved.** *Chad brings the reply or the statement; GPT reviews what it covers first.* **[DONE, 30 Nov 2026 (rev 2).** IUCN's replies of 27 Nov (point 1 permitted) and 30 Nov (the permission also applies to keeping the data in the public repository) cover all three places and all three fields; GPT's review of 30 Nov closes R1 for the page, the public repository and the served static JSON, for the exact bounded use asked about. Record: `docs/research/animals-source-audit/ENQUIRIES-ANIMALS.md` rev 8. The full replies are kept privately, not filed in the repository, under the filing rule GPT set on 25 Nov 2026 and Chad followed for all correspondence since; the public record carries their facts.**]** *(23 Nov text of this step, kept:)*
   - Resolved by IUCN's reply, or by a clear IUCN statement that applies. No follow-up unless Chad decides to send one himself.
   - The reply or statement is filed unchanged on the branch, with its date.
   - It must cover all three places: the page's sentences, the served JSON file, the public repository; and all three fields: assessment date, publication year, scope.
   - **If it covers less:** stop. That is a design change with its own review against criterion C2. This checklist does not apply as written.
   - **If it allows the API:** a scripted check is a separate small proposal. It does not hold up this release.
   - **If nothing comes:** nothing is assumed. The card stays parked.

**Once R1 is resolved, and not before:**

2. **Complete the documents from R1's actual scope.** *Claude; then GPT.*
   - REGISTER draft: fill the three R1 fields and the reply record. ~~Leave R2 open.~~ **(rev 2: done in `reviews/2026-11-30-animals-assessment-register-draft.md` rev 4; R2 recorded closed, no copy required, written reply of 27 Nov 2026.)**
   - `sources.html`: read the five-cards sentence against the resolution; change it only if the basis or a condition requires it. A change to a page file reopens step 3. **(rev 2, Claude's reading for GPT: the sentence names the Terms and Conditions of Use, version 3.1; IUCN's reply says the use "fits within our Terms of Use". The basis is the terms, so no change appears needed. Confirm that the terms version is still 3.1 at integration.)**
   - Candidate packet: criteria C1, C2 and C6 moved from open to met, each with its evidence.
3. **Integrate and test again.** *Claude.*
   - Merge current main into the branch. Report every non-docs file it brings.
   - Rerun the six checks above, one at a time. If any page file changed since `70aeb62`, also rerun the 18 breaks.
   - If main brought changes to `style.css`, `sources.html` or the header, run the suites that cover them (`desktop-overflow`, `smoke-fixes`, and any header suite main carries by then) with the right local server.
   - **Source re-check (rev 2.1).** Read the Red List's assessment-updates page and the five assessment pages in the browser; confirm the terms are still version 3.1. Only a successful check moves the record's check date, access date and next due date. If it moves them, update together, in one reviewed change: the hand-kept record, the built `assets/animals/assessments-R1.json`, its pin in `animals-assessment.js`, the citation's access date, the next due date, the script's `?v=` and the REGISTER draft. If nothing moves, 22 Nov 2026 and 22 May 2027 stay, and say so.
   - **3a. Freeze the candidate and its release manifest (rev 2.1).** From the exact frozen candidate commit, write a new Animals release manifest: every path, size and sha256 the release must serve, carrying forward the currently protected files and assets with each change listed and reviewed, plus the Animals data. It is a new file (for example `reviews/evidence/<date>-animals-assessment-manifest.json`), written by an Animals script or one that takes its output path as an argument. **Never run `phase1/moonsci/served_manifest.mjs` for this**: run without an option it overwrites the Moon 12b record, and its `--pane` mode derives expected values from the current tree. The Moon manifests stay unchanged as closed historical release records; a later legitimate difference from them does not reopen Moon. Record the manifest's own sha256; it goes to GPT with the candidate and is pinned before Chad's lines are asked for.
   - Sync a review copy to the Mac for GPT.
4. **GPT's release review** of the final tree and documents. *Chad relays it; filed unchanged.* A relayed review is not Chad's approval.
5. **Chad's decisions, in his own words.** *Chad.*
   - That the card is released with phone, Safari, screen reader and print untested, or that one of them is tested first.
   - ~~That R2 follows after release.~~ **(rev 2: removed. R2 is closed: no copy is required, IUCN's reply of 27 Nov 2026. There is nothing to follow after release.)**
6. **Chad's line to file REGISTER.** *Chad, then Claude.* Proposed wording, not valid until R1 is resolved and the draft completed:
   *(23 Nov wording, history:)* `Approve: file the IUCN Red List entry in REGISTER as written in reviews/2026-11-22-animals-assessment-register-draft.md rev <n>`
   **Rev 2.1 wording, completed before it is put to Chad** (the bracketed parts are filled from the frozen candidate; this review supplies no approval):
   `Approve: file the IUCN Red List entry in REGISTER as written in reviews/2026-11-30-animals-assessment-register-draft.md rev <final rev> at animals-assessment-rc <candidate commit> (sha256 <draft file hash>)`
   - Pull main, add the entry after the Dryad penguin entry, commit, push. Docs only. REGISTER is filed before the release merge, as its own commit.
7. **Check again after the REGISTER commit.** *Claude.* That commit moves main, so before the merge line is used:
   - Merge the new main into the branch. Confirm it brings `REGISTER.md` and nothing unexpected; list every file.
   - Confirm the reviewed code is preserved: the page, script, style, data and test files hash the same as at GPT's release review.
   - Rerun the six checks if any file other than docs came in.
   - Give Chad the exact commit for his merge line.
8. **Chad's line to merge.** *Chad, then Claude.* Proposed wording, same condition:
   `Approve: merge animals-assessment-rc <commit> into main (Animals conservation assessment card goes live)`
   **(rev 2.1)** `<commit>` is the exact frozen candidate reviewed by GPT with its release manifest (sha256 stated in the line), filled before the line is put to Chad.
   - No-ff merge. No force-push. Push with `git -c push.negotiate=true push`.
9. **Served-file check.** *Claude, in Chrome; the workspace cannot reach the live site.*
   - *(23 Nov, history:)* ~~Hash every `.html`, `.js` and `.css` at the site root as served, with `no-store`, against the merge commit.~~
   - **(rev 2.1)** Fetch every path in the frozen, reviewed Animals release manifest (step 3a) as served, with `no-store`, and compare bytes and sha256 with that manifest's expected values. The expected values are never regenerated from the tree after the merge. The set includes `animals-assessment.js`.
   - Hash `assets/animals/assessments-R1.json` as served against the final reviewed payload pin in the manifest. **(rev 2.1: `b1c7afa9…8265` is that pin only if the source re-check in step 3 moved nothing.)**
   - Open the Animals page with a fresh query string. Read all five blocks: category, dates, citation ending "Accessed on <the last successful check date in the final record>." (22 November 2026 only if step 3's re-check moved nothing; rev 2.1), both links.
   - Confirm the page makes no request to `iucnredlist.org`.
10. **Record.** *Claude.* STATUS entry with the clock time; this thread's HANDOVER line; Project copies; Mac main synced, old files preserved first.
11. **GPT's live smoke**, if Chad wants one. *Chad's call.*

**After release:**

12. **R2: the copy to IUCN under section 5 of the terms.** **[CLOSED, not required (rev 2).** IUCN's reply of 27 Nov 2026: no copy of the materials is required in this case. Nothing is sent after release.**]** *(23 Nov text, kept:)* Chad sends; Claude tracks. Stays open in REGISTER until a copy or link in the form IUCN accepts has been sent, with its date, or IUCN has said it is not needed.
13. **Upkeep.** Next check of the five records due **22 May 2027** **(rev 2.1: or six months after the last successful check, if step 3's re-check succeeds with a later date; never moved by integration or release alone)**, and whenever IUCN announces an update naming one of the five. **(rev 2: IUCN says new assessments are released one to three times a year, dates on its assessment updates page; read that page at each check.)** Nothing reminds anyone. A citation caught by the "ccessed" rule needs review, not an edit of the rule.
14. **Close-out.** Delete the merged branch on GitHub; move the Mac review copies to `_to_delete/`.

**Rollback.** Revert the merge commit on main, on Chad's own line. That restores the four journey cards' placeholder ("Not available yet. No assessment source has been reviewed for display on Mother Earth.") and removes the separate African penguin assessment section, which does not exist on the page before release. REGISTER is corrected to match in the same step. No hub change is involved, so there is nothing to roll back on Cloudflare.

## Part C. What is true today

- The live page shows the "Not available yet" placeholder on the four journey cards and has no penguin assessment section. Nothing here changes it.
- The candidate is code-reviewed by GPT (22 Nov, and the citation diff on 23 Nov) and integrated with main as of `7960335`.
- The branch is in the public repository, so its five records can be read on GitHub now. Chad knows and chose to leave them.
- *(23 Nov, history:)* Open: R1; Chad's release decisions and lines; R2. IUCN enquiry: sent by Chad on 23 Nov 2026. No reply reported. No follow-up. No API token.
- **(rev 2, 30 Nov 2026):** R1 and R2 closed (IUCN replies of 27 and 30 Nov; GPT's reviews). Open: the release steps 2 to 11 (integration with current main is stale, 558 main commits since `7960335`; see the audit), Chad's release decisions and lines. Not tested: a real phone, Safari, a screen reader, print, a Mac or real-browser run of the citation change. No API token; a scripted re-check is a separate later proposal.
