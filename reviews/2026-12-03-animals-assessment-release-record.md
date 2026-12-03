# Animals conservation assessment card: release record

3 Dec 2026 · Claude (Animals thread). Page only; hub unchanged.

## Identities

- **Chad's merge line (3 Dec 2026):** "Approve: merge animals-assessment-rc 4ef860f6326a947d3261d745d905afc9908f4e5d into main (Animals conservation assessment card goes live; served files equal to GPT-reviewed 357c6a6; release manifest sha256 277b086ddd078eddffd0c6e3c409f6a237fe07cf57a45630dc078ef88e852361)".
- **Earlier lines, same day:** the device decision ("I accept releasing the Animals conservation assessment card with real phones, Safari, screen readers, print and true 200% zoom untested.") and the REGISTER line for draft rev 4.2 (`56746f11…98ec1`), filed at main `9f700b92`.
- **Reviews:** GPT's integration review of `6f618e4` (PASS, `reviews/2026-12-01-animals-assessment-integration-gpt-review.md`) and refreshed-RC review of `357c6a6` (PASS, `reviews/2026-12-03-animals-assessment-refresh-rc-gpt-review.md`, `baee0c74…2a66`), both filed unchanged on the branch.
- **Release merge:** `e0de2e5f310ebb1e12e516a57dbedaea9e9a0cb5` (no-ff; parents main `9f700b92`, candidate `4ef860f6`; commit time 15:36:00 UTC). Its tree equals the candidate's tree. Main had not moved since the REGISTER commit. No force-push.
- **Served files:** equal to GPT-reviewed `357c6a6` (identity addendum `reviews/2026-12-03-animals-assessment-release-identity.md`).

## Live check (browser pane, 3 Dec 2026)

- Deployment seen live at 15:41:28 UTC (the served `animals-assessment.js` carries the new payload pin).
- **Pinned verifier, run unchanged** on a page without a content-security policy (`app.js?relcheck`), after confirming the served verifier's own sha256 is `4dc935208e700e754145fe12027a112f6906af836e82aeb1a778e10f614e63c5`, as reviewed. 15:41:35–15:42:31 UTC (17:41:35–17:42:31 SAST): **manifest_ok true; 124 checked, 124 ok, 0 bad; every path HTTP 200.**
- **Complete report:** `reviews/evidence/2026-12-03-animals-assessment-live-verify-report.json` (19,928 B, sha256 `d676fc08e67fb4d2c422614a27577f07c05df3412ea2e215aa2e39f9c97d7ffe`). The pane cannot write files, so the report was rebuilt in the workspace from the manifest and the run's own timestamps and outcomes; its sha256 equals the sha256 of `JSON.stringify` of the live report object computed in the page (`d676fc08…7ffe`, 19,928 characters), so the stored file is byte-identical to the live report.
- **The five cards on the live page** (`animals.html?rel=20261203a`, read 15:43:20 UTC): each shows its category, species, assessment date and publication wording, "Red List edition 2026-2. Checked by Mother Earth on 3 December 2026.", the full citation ending "Accessed on 3 December 2026.", the DOI and assessment-page links, its "what is shown" sentence and the trend line. Values as reviewed. Requests: `animals-assessment.js?v=202612310100` and `assets/animals/assessments-R1.json`; **no request to iucnredlist.org**.

## Carried, as accepted

- Untested: real phones, Safari, screen readers, print, true 200 % zoom (Chad's decision above).
- Animals tab suite: 42 historical preservation-pin failures, identical on main `dc30bed`; disclosed baseline (GPT §4), not fixed here.
- The 1 Dec carried exceptions stay as GPT qualified them.

## Upkeep

Next check of the five records due **3 Jun 2027**, or when IUCN announces an update naming one of the five. Nothing reminds anyone; the card shows when its check is overdue.

## Close-out addendum (3 Dec 2026, Claude, Animals thread)

### Identities, full hashes (resolved from the repository at close-out)

| What | Commit |
|---|---|
| GPT-reviewed served snapshot | `357c6a6aa3cba5f0348fd1c9f539f800b05d024a` |
| GPT-reviewed packet head | `10bda1cfd7fd077078480dd82a1cf0527987876b` |
| REGISTER filing on main (Chad's line; draft rev 4.2) | `9f700b928d8d2deabf025829b3fb503d025ad0b8` |
| Main integrated into the candidate (step 7) | `49bb211085d1778db0e381bbdf39cdb78baa01ad` |
| Approved final candidate (Chad's merge line) | `4ef860f6326a947d3261d745d905afc9908f4e5d` |
| Release merge on main | `e0de2e5f310ebb1e12e516a57dbedaea9e9a0cb5` (parents `9f700b92…`, `4ef860f6…`) |
| Main before this close-out | `6193657bc38f4cffbfe069e6a5a9592bce92e8a5` |

**Proofs (computed at close-out):**
- The release merge's tree equals the approved candidate's tree: both `7f4d9990db9bdc02d549f7aeb7a2a523d02f1a99`.
- `4ef860f` is an ancestor of main.
- Served files equal the reviewed manifest: `release_manifest.mjs --check` on a clean `git archive` export of main `6193657` against `reviews/evidence/2026-12-03-animals-assessment-refresh-manifest.json` gives "equal: 124 paths; added 18, changed 4, removed 0". Every `.html`, `.js` and `.css` file and every file under `assets/` is identical between `357c6a6` and `6193657`.
- Commits on main after the release merge are records only: `352fbf7c` (this record, the live report, REGISTER live header, STATUS), `bd2bf149` and `6193657b` (STATUS time wording), then this close-out. None changes a served file.

### Who verified what

- **GPT, independently:** the implementation and integration (1 Dec, PASS for `6f618e4`) and the refreshed source/data candidate (3 Dec, PASS for `357c6a6`, reviewed at `10bda1cf`; it re-read the five public IUCN pages, rebuilt the payload, checked the manifest offline 124/124 and ran the verifier against a local harness with negative controls). GPT's 3 Dec review (§6) set the rule that a short identity addendum suffices if served files stay equal to the reviewed snapshot; the addendum is `reviews/2026-12-03-animals-assessment-release-identity.md`. **No separate GPT text on the identity addendum or the final candidate `4ef860f` was relayed to this thread or filed.** If GPT gave one in chat, it should be filed unchanged when relayed.
- **Claude:** the post-release verifier run and the five-card live check above.
- **No independent GPT live check** of this release has been made.

### Source-check chronology

The source re-check ran **14:01:21–14:20:07 UTC on 3 Dec 2026 = 16:01–16:20 SAST** (`reviews/2026-12-03-animals-assessment-source-check.md`, recorded in UTC). A chat message from Claude on 3 Dec said 17:01–17:20 SAST; that was wrong by one hour (GPT's refreshed review §2). The record itself was always correct.

### Rollback (recorded only; doing it needs Chad's own Approve line)

The release is one no-ff merge. Two ways back, run in a clean worktree of current main, then `git -c push.negotiate=true push origin HEAD:main` (pushing main publishes the site):

1. **Narrow, recommended:** restore only the served files to their state before the merge and keep every record:
   `git checkout 9f700b928d8d2deabf025829b3fb503d025ad0b8 -- animals.html animals.js sources.html style.css && git rm animals-assessment.js assets/animals/assessments-R1.json && git commit -m "Rollback: Animals assessment card (served files to 9f700b9)"`.
   Effect: the four cards' blocks and the penguin section disappear; the Animals page, Sources and stylesheet return to their pre-release bytes, which are the bytes of the in-force Signals section 10 manifest (`663901879c37…0c45`). Tests, tools, records and the REGISTER entry stay in the tree; the REGISTER header would then need a "withdrawn" note in the same commit or right after. The Animals tests on main would then fail against the restored page until they are adjusted.
2. **Whole merge:** `git revert -m 1 e0de2e5f310ebb1e12e516a57dbedaea9e9a0cb5`. A throwaway trial at close-out (not pushed) applied cleanly and restored every `.html`, `.js`, `.css` and `assets/` file to `9f700b92`, but it also removes the 168 non-served files the branch brought (tests, tools, docs, review records and evidence; 174 files changed in all, 6 of them served). They stay in history. Re-releasing later would need a revert of the revert.

Either way the hub is not involved, and the 124-path manifest stops describing the live site; the served comparison returns to the Signals section 10 manifest.

### Hub

The Cloudflare hub was **untouched** by this release and close-out. Latest recorded reading: **hub 0.6.25**, read by the Signals thread on 3 Dec 2026 at 10:52:42 UTC (STATUS, Signals section 10 close-out). This thread did not read the hub itself.

### Carried, for the next thread

- Untested and accepted by Chad for this release: real phones, Safari, screen readers, print, true 200 % zoom.
- Animals tab suite on the candidate: **349 passed, 42 failed**; on main `dc30bed`: 348 passed, 42 failed. The 42 named FAIL/NOT RUN lines are identical by their first 90 characters (the comparison does not compare every diagnostic byte). They are historical preservation assertions (Moon, Sun, Signals 13aw–13bf, Timeline baselines) that fail because main moved on. The suite is **not** fully passing; its safeguards stay; its historical pins are not extended for every enhancement (testing rule of 2 Dec).
- From GPT's integration review (1 Dec) §3, unchanged and not reopened: Tides T1a (historical branch-scope assertion); Moon height (`LOLA_SRC` presence check incomplete, not a pass); Moon laser returns 125/125 only with staged inputs; Ships Sources (same assertion fails on main; the live-fires explanation is not established); Timeline mixed assets and OSMC (carried exceptions, not rerun by GPT); header suite not available.
- IUCN permission covers exactly the five records and the fields of point 1, non-commercial, with full citation and link (`ENQUIRIES-ANIMALS.md` rev 8). Not expanded.
- Next successful source check due **3 Jun 2027**. No reminder exists; the card shows its overdue state.
