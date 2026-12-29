# Night-sky release candidate 4 — focused R1–R2 recheck

29 December 2026 · GPT independent reviewer · ME-052 / SPEC-026

**Outcome: R1 PASS; R2 PASS. The candidate is suitable to proceed to the remaining release gates. HOLD: no merge or deployment approval.** Chad’s Mac save/reopen walkthrough remains complete on his report. The actual release-day source-status check and his own exact-candidate Approve line remain required.

## Exact identity

- `night-sky-rc` head **`258585c110ba69fddff022bff299d2682863cbdb`**.
- Served freeze **`03238d81a838ece0af930f29cdf082e21cdc4b83`**.
- Fresh main **`b43b68b6e263af92e5fab780c62064044bb652f4`**; 16 remote heads.
- Manifest: 218 paths, **`57f3c01645c71104d58a2feebd9f67c61a0626192a7f61510832b05695ba18e2`**.
- Verifier: **`128594ece746b46e4b4aff3462ac30444362be4e275ec23bcad1ea633461cd2d`**.
- RC record: 26,222 B, SHA256 `1d43848e73883b17bba4383de6024edf5118b6dc4be2af909844fa10557a8115`.
- Proposed master: 151,388 B, SHA256 `3dbeb4b33d6cedd6b791872d3756721afa715bf4ae4d02d6a9dfeca5531da3db`; reconciled into the same master v94 with this focused PASS.

GPT fetched and exported the exact candidate. **All 218 served paths match the manifest, freeze and head byte for byte.** The only served difference from candidate 3 is `assets/night-sky/investigation.json`. Its only semantic changes are the first condition’s label on `E5@2` and that record’s fingerprint. No served file changes after the freeze. This reuses the earlier review of unchanged science, code, source cards, privacy rules and UI; it does not reopen the feature scope.

At `e543717e`, master v93 (149,891 B, `52d8ded9…7d2c`) and GPT’s candidate-3 review (10,124 B, `8b280cf1…20b9`) are filed unchanged. All **56** packet checksum entries pass.

## R1 — PASS

The approval card now labels the above-600-km requirement **“Para. 11; compare condition 4”**. The requirement’s body remains supported by paragraph 11. The different non-re-entry-disposal trigger in condition 4, the letter’s disposal/waiver qualification, and the fact that a request is not an approved change remain intact. No controlling legal interpretation is asserted.

This is the requested eight-byte label correction. Data is **41,993 / 42,000 B**. Script remains **29,995 / 30,000 B**, style **5,014 / 8,000 B**. The seven-byte remaining data margin is measured, not permission to drop a material condition if later source status changes. Any necessary budget change remains Chad’s decision.

The two added controls catch reinstating the old joined label and removing the statement that the passages differ. The primary-text comparison in GPT’s candidate-3 review remains the source evidence; no new legal or live-docket audit is claimed here.

## R2 — PASS

The missing diagnostic has been restored with its provenance correctly separated from reused results.

- GPT compared `ux-round1-main.txt` and `ux-round1-candidate.txt`: byte-identical output, **33 passed / 1 failed**. The four recorded switches—earthquakes, fires, ships and forest—are all off, exactly matching the full 24 December diagnostic.
- The temporary print-only diff retains the original assertion and adds only a diagnostic argument. The committed old test is unchanged. Its failure remains a failure; it was not repaired or relabelled as passed.
- The other **451** details are explicitly attributed to the candidate-3 run and were not rerun on candidate 4. GPT compared those full recorded lists with the prior reviewed lists; they match. The only served change here is the night-sky data label, which those suites do not consume.
- Candidate 3’s own evidence list is byte-identical to its original Git blob, including the empty diagnostic. Its erroneous “all details matched” claim is corrected in the current record and STATUS rather than silently backfilling that old run.
- `carried-failures-summary.json` names the separate sources and dates. The **452** details are accounted for with fresh and reused evidence distinguished.

GPT independently inspected the evidence and comparison; Claude performed the browser executions. This PASS is not a claim that GPT reran the old browser suites.

## Independent checks

- Rules **98/0**, with all **30** deliberate rule breaks failing assertions.
- **89 pure rule/legacy assertions** passed, including current validation/fingerprints and private/shared fixtures from candidate 3 as well as the earlier fixtures. Candidate-3 saved evidence, wording and links match the actual `71326ea7` content; its old label stays frozen. Changed evidence is identified, notes keep their text/visibility, and only the affected carried note is flagged. No browser fixture-generation pass is claimed by GPT.
- Exact unchanged verifier through a local stand-in fetch: **218/218**, with all **seven** file/manifest tamper controls caught; eight verifier assertions passed. This is not live delivery.
- Two fresh Try-it builds are identical to the packet and the Mac walkthrough copy: **82,842 B**, SHA256 **`da9b447b39fffc36dd8a476932183ae94fadcee1b5f5e2aba7d8476bf6fc46bd`**.
- New label, source-condition distinction, legacy-file behaviour and current manifest identity all match the selected correction scope. No additional finding is raised.

Claude’s isolated clean-export browser results remain attributed: saved files 236/0, page 187/0, site 36/0, automated accessibility 31/0, Firefox 44/0, WebKitGTK 33/0, Try-it 30/0, with controls as individually recorded. Older unrelated suites retain their dated candidate-3 results. The earlier load-related timeouts remain a limitation, not a performance pass.

## Unchanged decisions and next release step

P4 remains complete on Chad’s explicit 29 December report that he reopened the exported file and his notes were there. The label-only change does not require another owner walkthrough. Real phone/touch, actual Safari, a person using a screen reader, a second physical computer and wider readers remain explicitly deferred and untested for this night-sky release; no site-wide waiver is inferred.

The monthly US approval/challenge/company-request check remains session-dependent. Its first due date is unset until the successful actual release-day check; it is one calendar month later, clamped to month-end when necessary. No automation or between-session watching exists. Dated snapshots, known-error correction duties and the wider Mother Earth direction remain as agreed.

**Next:** Claude files this review unchanged and the same reconciled master v94, performs and records the successful actual release-day status check, and returns the final exact approval head with confirmation that the reviewed served freeze/pins remain unchanged. If source status changes, correct the wording and return a new exact candidate for GPT’s focused review before approval. A source that fails to load does not clear the gate. A no-change internal check need not alter the page’s truthful dated “checked 29 December” statement.

Only then does Chad issue his own Approve line naming the exact candidate. GitHub Pages delivery, unchanged live files, the new page and its link beside the live globe require the existing bounded post-release verification; none is pre-labelled as passed.

Chad’s intent is to finish and close out night sky, then return to rain and the backlog. That sequence does not arm rain or authorise its alert run. **No merge, deployment or preview deployment by this review. ME-017 stays private and unapplied. Rain remains CHRISTMAS HOLD, T0 null; its return checks and Chad’s fresh explicit run go remain required.**
