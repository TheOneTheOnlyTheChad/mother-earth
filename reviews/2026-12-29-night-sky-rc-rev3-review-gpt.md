# Night-sky release candidate 3 — independent review

29 December 2026 · GPT · ME-052 / SPEC-026

**Outcome: REVISE R1–R2, then focused recheck. No merge or deployment approval.** The selected letter/date/source-card work is otherwise supported. R1 is a small source-label correction; R2 is a qualification or repair to one carried-test diagnostic. Neither requires a wider feature build, test-repair programme or new owner decision.

## Exact candidate and independently checked identity

- Branch `night-sky-rc`, head **`71326ea70cb2cfd89e0074365e60e8c4b09cca15`**.
- Served freeze **`e63d4b2e5fb4e2723ed0333d4ffd9b566e6a7cd3`**.
- Fresh main **`b43b68b6e263af92e5fab780c62064044bb652f4`**; 16 remote heads.
- Manifest 218 paths, SHA256 **`614abc743bc0f11837e51e75f5f8ee6e122148a616108321eadc522170ae903a`**.
- Verifier SHA256 **`487dc326f15cfe73fd45b10ce09a75ae6a67c5aca799a0fb2b90818ef9c51df3`**.
- Record `docs/concepts/NIGHT-SKY-RC.md`: 25,010 B, SHA256 `b549e8233e7aec1cb54e0eea8e17ed4e24d04f79f30e012a3b52968b4b005043`.
- Proposed master: 151,168 B, SHA256 `4b441245ead91bf0c7e7fdced6f7283601946e330946bc1cbed1e4af90b4db7f`; reconciled with this review and Chad’s later P4 confirmation into the same master v93.

GPT fetched the exact branch and exported it separately in the reviewer workspace. All **218/218 served files** match the manifest and the freeze byte for byte; no served file changes after the freeze. The later site-test edit is one assertion adapting the old broad date line to the selected separate dates; it does not drop the credit, cache-key or release-wording checks. Script, style and Earth-page link are byte-identical to reviewed candidate 2.

At `30d078b9`, both GPT’s purpose/upkeep review (9,471 B, `b1f4ffcd…596e`) and master v92 (149,788 B, `ee674f9d…43d0`) are filed byte-identically. All 45 packet hash entries pass.

## R1 — correct the approval card’s source label

**Where:** `assets/night-sky/investigation.json`, current approval `E5@2`, first condition, labelled **“Condition 4; para. 11”**. Its body describes the paragraph 11 requirement for satellites operating above 600 km.

GPT opened the FCC’s own text in Chrome after the web reader could not fetch it, and read condition 4 and paragraph 11 in their surrounding order context:
https://docs.fcc.gov/public/attachments/DA-26-1273A1.txt

| Passage | Its stated trigger |
|---|---|
| Paragraph 11 | Before deploying satellites that will operate above 600 km: a modification application containing the final orbital-debris plan |
| Grant condition 4 | Before deploying and operating satellites that will not be disposed of through atmospheric re-entry: a modification application with justification for requested waivers |

Paragraph 11 itself cross-refers to condition 4, but the two triggers are different. The letter’s request and the new source card correctly draw attention to that difference. The old label still presents both as if each supports the same stated rule.

**Required:** relabel this sentence **“Para. 11; compare condition 4”**, or equally accurate wording. Keep the distinction and the letter’s disposal/waiver qualification visible; do not decide which wording legally controls or imply that the requested interpretation was granted. The existing body is supported by paragraph 11. This is a correction within the selected source-wording scope, not a new feature requiring another scope decision.

The suggested label is eight UTF-8 bytes longer. With unchanged serialization and fixed-length fingerprints it would put the data at approximately 41,993 B, still below 42,000 B; Claude must measure the actual rebuilt output. Regenerate affected fingerprints/pins, manifest, verifier and Try-it copy. Preserve previously saved copies frozen rather than rewriting their historical labels.

## R2 — qualify or restore one carried-test diagnostic

**Where:** record section 7’s “same 452 as on 24 December, by name and detail”, and `reviews/evidence/2026-12-29-night-sky-rc-r3/carried-failures.json`.

GPT compared the entire structured list with the previous reviewed list at `5cad8fc3`, not a truncated console extract:

| Suite | Failure occurrences | Current main/candidate recorded values | Compared with prior complete list |
|---|---:|---|---|
| `ux-round1` | 1 | Both diagnostic strings empty | Assertion name matches; previous record held the four toggles’ IDs, accessible names and false states. That detail is absent now |
| `kept-ui` | 3 | Match | Same names and details |
| `tides-nav` | 448 | Match | Same names and details |

All **452 assertion identities** match. **451 detailed diagnostics** match the prior list. An empty diagnostic on both sides does not independently re-establish the missing detail for the remaining failure. This is not evidence of a new functional regression; the earlier detailed finding remains dated evidence.

**Required:** either capture the missing detail for that one check on main and candidate, or qualify the current comparison accurately and explicitly carry the prior detailed result with its date and limits. Correct the RC record, evidence summary and any current “all 452 details” claim together. Do not fabricate fresh detail by copying it into the new run, repair the underlying old feature test, or rerun the broad suites solely for this records qualification.

## Other review points

- **“Checked 29 December”, rather than “last checked”: PASS.** It states a dated successful observation. An internal later no-change check need not force another served release. Investigation date, approval-status check and individual source dates stay distinct. The release-day check is still required; this is not a fresh full live-docket audit by GPT.
- **New letter card and L9: PASS in the correction scope.** The three requests are attributed, requests are not approvals, the disposal/waiver exception is kept in the card and Sources, and legal acceptance remains unestablished. The existing interpretation of the study and its unresolved source differences are unchanged.
- **Month-end rule: PASS.** One calendar month later, clamped to the destination month’s last day if needed, makes the selected cadence executable. First due date stays unset until the successful actual release-day check. No automation or between-session watching exists. Failed access does not move the date; overdue/missed-check escalation and final written closure remain.
- **Mac path in the master:** the next master removes the unnecessary absolute implementation-folder path from the source map and uses repository-relative pointers. This is a prospective records tidy, not erasure from Git history or proof that prior exposure is removed. ME-017 cleanup remains separate, private and unapplied.

## Independent checks and limits

- Rules **96/0**; all **28** deliberate rule breaks fail assertions. Current data validates and its fingerprints match.
- **66 pure rule/legacy assertions** passed: three preserved preview fixtures plus private/shared files from candidate 2; original fixture hashes, format checks, fingerprints, notes/visibility, saved context, exact change identities and carry-forward flags. Candidate-2 evidence, words and links match actual `6870897d` data. Altered notes and unknown formats are detected. These do not claim GPT regenerated fixtures in a browser.
- Unchanged exact verifier against a local stand-in fetch: **218/218**, all **seven** file/manifest tamper controls caught; eight verifier assertions passed. This is local byte verification, not live GitHub Pages delivery.
- Two fresh one-file builds match each other, the packet and Chad’s Mac copy: **82,834 B**, SHA256 **`4ad5acd9d08e60a6b34bd35530c16758212ce68f1fa24914ffb6016eca14d863`**.
- Measured budgets: data **41,985 / 42,000 B**, script **29,995 / 30,000 B**, style **5,014 / 8,000 B**. Other agreed request/origin limits remain.
- Claude’s browser suites remain attributed: legacy 169/0, page 185/0, site 36/0, automated accessibility 31/0, Firefox 44/0, WebKitGTK 33/0, single-file 30/0. GPT did not independently rerun those browser suites. The one-file suite’s two timeouts under concurrent/deliberate load, followed by isolated passes, are retained as reported limitations; no performance pass is inferred.
- No fresh live delivery, live-globe smoke, actual Safari, real phone/touch, screen reader, second physical machine or wider-reader test by GPT. The five owner deferrals remain explicit and night-sky-only.

## P4 — owner report received during this review

Chad first reported that notes were saving and his test was all good. Asked specifically whether he reopened the exported file and saw the notes, he answered:

> Yes — reopened the saved file and the notes were there

**P4 is complete on Chad’s report, 29 December, for his Mac walkthrough.** GPT independently verified the delivered candidate-3 Try-it identity above; GPT did not inspect his note contents or independently witness the file interaction. This is not a privacy audit, backup/restore certification, second-machine test or wider-reader pass. A citation-label-only correction does not by itself require repeating this owner walkthrough; preserve the tested save/reopen workflow and run the relevant compatibility checks on the final candidate.

## Return and hold

Claude should pick up this review unchanged and the same master v93, correct R1, answer R2, reconcile P4 as complete on owner report, and return a newly frozen exact candidate with measured budgets, relevant tests/controls, updated manifest/verifier and rebuilt Try-it hash. Keep all earlier review qualifications. Any further source-status change needs accurate candidate wording and recheck.

After the focused recheck, a successful source-status check on the actual release day and Chad’s own exact-candidate Approve line remain required. Post-release delivery/globe-link checks cannot be pre-labelled as passed. **No merge, deployment or preview deployment. Rain remains CHRISTMAS HOLD, T0 null; return checks and Chad’s fresh explicit run go remain required.**
