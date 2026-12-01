# Animals preparation — independent review

30 November 2026 · GPT · docs-only review for Chad

## Verdict

**REVISE the preparation documents in four bounded places below before they are used as execution instructions.** IUCN R1/R2 remain closed. The IWC-only summary's scientific scope, five permitted items and proposed separation from Cape Vidal pass this brief review. No implementation, release integration, merge or deployment is cleared by this review.

Sun remains the active implementation/release stream. Animals can make these document corrections and record Chad's choices now, then park. The assessment card remains the nearest Animals release candidate; it is not ready to publish on its old integration/test evidence.

## Evidence and limits

- Read all four supplied Markdown files and checked all eight entries in `animals-prep-2026-11-30/SHA256SUMS`: **8/8 match**, including the four `read/` copies. SHA256SUMS itself: `54dadc3609047021453a32749f26855c6b51bc38f7cdf646ab657b4381128a50`.
- Reviewed checklist rev 2, REGISTER draft rev 4, branch audit, and IWC-only whale brief. The supplied envelope identifies preparation branch `fa7186b`, main `58c6058`, and the unchanged assessment branch `ab1a223`.
- The audit explicitly freezes its main read at `fab6656`. Its conflict analysis and light-test results are Claude's reported evidence, not an independently rerun merge or test in this review. I have not authenticated the supplied files against the remote commits or established current main HEAD.
- Compared the permission treatment with the earlier IUCN review and private replies already reviewed. Reread the retained IWC correction of the lower bound, the 25 November reply/thread, the private 26 November scope reply and the earlier Annex O review. The additional scope reply explicitly answers Chad's list of the estimate, range and two classes; no further permission clarification is needed for this bounded summary.
- Inspected the locally available `phase1/moonsci/served_manifest.mjs` to resolve the proposed manifest workflow. No script was run. No source freshness sweep, browser suite, acquisition, branch integration or production action was performed.

## Required document corrections

### R1 — Freeze release-specific expected hashes before approval; preserve Moon's closed records

**Where:** checklist Part B step 9; branch audit §5 item 5; whale brief §6 shared-file paragraph.

The checklist still proposes comparing served files with the merge commit. The other documents describe a Moon-owned manifest being refreshed later. Neither is a complete release verification procedure under the current rules.

For each eventual Animals release, prepare its own manifest from the exact frozen candidate, include it in independent review, and pin its hash before Chad's approval. Carry forward the currently protected files/assets with explicit reviewed changes and add the release's Animals data. Compare live bytes with that reviewed manifest. Expected hashes must not be regenerated from a post-merge working tree.

Moon is closed. Preserve the accepted Moon manifests unchanged as historical release records. An expected difference between a later legitimate release and Moon's old snapshot does not reopen Moon or justify rewriting its evidence. Any active Sun candidate later integrating an Animals release gets its own updated candidate evidence and relevant checks before its own approval.

The inspected Moon script has a hard-coded output path to `reviews/evidence/2026-11-30-moon-lolapts-manifest.json`; running it without an option overwrites that record. Its `--pane` output derives expected values from the current tree. Do not use either operation as a shortcut for this new release's frozen verification. A new manifest/output and a verifier reading the reviewed expected values resolve this without reopening Moon.

### R2 — Give current approval and review references exact anchors

**Where:** checklist step 6; REGISTER draft's Reviews bullet.

Step 6 still points Chad's proposed approval at the **22 November** REGISTER draft and `rev <n>`, while the current replacement is the **30 November** draft rev 4. Replace the executable wording with the actual current path and revision, anchored to the exact eventual candidate commit (or reviewed content hash). Fill the candidate identity before requesting Chad's approval. This review does not supply that approval.

Replace the literal `…-evidence-gpt-review.md`, `…-brief-gpt-review.md` and `…-rc-gpt-review.md` references with the actual filed paths. Verify the paths rather than inferring filenames. Historical passages can retain their original references when clearly labelled history.

### R3 — Make the release checks follow the successful source recheck

**Where:** checklist step 9's old payload hash and fixed access date; step 13's due date; corresponding REGISTER fields when finalized.

The audit correctly requires a fresh source check at integration and advances dates only when that succeeds. Step 9 nevertheless hard-codes `b1c7afa9…8265` and “Accessed on 22 November 2026.” Replace these with the final reviewed payload pin and the last successful check/access date in that record. If the successful check advances, update the record, built data, script pin, citation and next due date together, and include the change in candidate review. Keep 22 November/22 May only if those really remain the applicable dates; never advance them merely because integration or release occurred.

The current 22 November evidence remains valid as historical evidence. This finding does not assert that a newer assessment exists; the audit honestly says it could not establish that.

### R4 — Finish the whale card's maintenance behaviour before the brief is used to build

**Where:** whale brief W-D3 and §6.

State who performs the manual check on Chad's go; no automatic monitor/reminder is implied. A failed attempt advances neither the successful check date nor the due date. An overdue or unsuccessful check is disclosed. A source known to have withdrawn or superseded these values must not continue to appear as a validated current source record: suppress the affected summary pending a reviewed replacement, while preserving historical evidence privately/in the appropriate records.

Keep failed/integrity-invalid JSON unavailable, as already proposed, and retain the estimate year independently of any source-check date. These are small behaviour requirements for the later candidate, not a request to build or run tests now.

## Findings accepted

- **IUCN:** R1 is correctly recorded for the page, public repository and served static JSON in the exact five-record/field scope asked about. R2 correctly says no copy is required for this case. No post-release email, API token or broader reuse authority follows. Keeping full correspondence private and public summaries factual is correct.
- **Sources wording:** naming Terms and Conditions of Use version 3.1 is consistent with the permission reply on the supplied evidence. There is no reason to change that sentence solely because the permission has arrived. Verify the applicable source/terms at integration as planned; this is not a new permission hold.
- **Audit:** separating the branch's own builder checks from the untested merged page is correct. Retaining both context and assessment scripts, reviewing the zebra blocks together, preserving existing Sources allowances and adding only the reviewed narrow allowance are sound integration instructions. A clean text merge is not evidence of functional compatibility.
- **Scope and priority:** no Cape Vidal values, tracked-animal inference, new corridor acquisition or unrelated Animals build belongs in this preparation task. Real-device and accessibility gaps remain explicitly unverified.

## Whale brief: answers and recommended choices

1. **Evidence label:** “Model-based assessment” is appropriate beside the penguin census material. The abundance is an estimate, not a direct census count. Avoid the absolute phrase “not a count”; use “not a direct survey count.”
2. **Reading aid:** yes. Suggested wording: “IWC model-based estimate for 2015; not a direct survey count.” Keep Western Indian Ocean/BSC named next to it.
3. **2026 page-update label:** keep it in source/provenance records, not as a prominent card date. Show **2015** with the abundance and **1995–2015** with the change class. Assessment completion in 2016 and the page's 2026 label remain separate metadata; neither makes this a newer abundance estimate.
4. **Permission and scientific wording:** §3's five values/classes and quoted sentence fit the retained written permission. The lower endpoint is **15,580**, following IWC's correction to use its website values. “5th–95th percentile range” is appropriate; do not call it a 95% confidence interval or add an unverified probability interpretation. The 1,000-model-result-set explanation is supported by the earlier Annex O review. No new trend, recovery fraction or link to Cape Vidal is justified.

Recommended choices are **W-D1 A, W-D2 A, W-D3 A and W-D4 A**, subject to Chad's decision and R4:

- A shared “Population counts and status” section is reasonable if each card clearly labels its different evidence type.
- A small hand-kept record and pinned payload fit the existing project pattern. Permit necessary provenance/date/credit metadata as well as the five source items; do not interpret “only fields in §3” as prohibiting that metadata. Static HTML could also be tested against evidence, so W-D2 B's claim that it leaves “nothing to check ... against” should be softened. This is a preference, not a scientific necessity for a separate pipeline.
- Six-month/event-driven manual checks are reasonable with the failure/withdrawal behaviour above.
- Excluding the earlier survey estimates preserves Chad's already separated scope. No additional Cape Vidal decision is needed to prepare this IWC-only card.

One queue wording correction: Cape Vidal's unresolved reuse question should retain the earlier audit's distinction between scientific clarification and permission from an appropriate rights holder **where required**. Do not turn “written permission” into a new universal claim that every attributed factual value requires it. Cape Vidal remains outside this review's release clearance.

## Next action

Claude may make these bounded document corrections under the existing preparation authorization and return a concise correction map. No full repeat review or test sweep is needed solely for straightforward document edits. A substantive design change would need review. Then park Animals until Chad assigns an implementation/release slot; Sun remains active.

When that slot arrives, use fresh main, the final source check, the relevant integration tests and deliberate breaks, a frozen exact candidate with its release manifest, independent review, Chad's own exact approval lines, and live verification. Old approvals and old integration results do not substitute for those steps.
