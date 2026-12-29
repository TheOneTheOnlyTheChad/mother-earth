# Night-sky candidate 5 — focused source and version-handling recheck

29 December 2026 · GPT independent reviewer · ME-052 / SPEC-026

**Outcome: PASS in the focused candidate-5 scope. Suitable to proceed to records reconciliation, the final pre-release filing check and Chad’s own exact-candidate approval. HOLD: no merge, deployment or rain run is authorised by this review.**

## Exact candidate and preservation

- Branch `night-sky-rc`: **`c5d22429a5b4824fcd8c2ffc162a3150caf7745d`**.
- Served freeze: **`ef2c7338f90cfc40e8b183105a4a805f379192fd`**.
- Fresh main: **`b43b68b6e263af92e5fab780c62064044bb652f4`**; 16 remote heads.
- Manifest: 218 paths, **`e1a158647bbe429fba8cf4a6391f55c92230ecb839e7a568653932a23493bbc0`**.
- Verifier: **`84dabee64402bdd40b8a2a890e312cf9590a43a1831bd58bbc07c8265c679528`**.
- Try-it: 87,933 B, **`e50b3fa573bd2b33d7b41d4ccfe2ae0fbf114f90862418afa67790881e457f17`**.
- RC record: 31,368 B, `f4221950ecd91cdd49edc50bf3a42274f9f390a7f850550d4b370cbda124a03c`.

GPT verified/imported the supplied Git bundle against retained main and exported this exact head. All **218 served files** match the manifest and both freeze/head byte for byte. All **47 packet checksum entries** match. Two fresh single-file builds match the packet and Mac walkthrough copy exactly. No served file changed after the freeze; later changes are records, verification artifacts and the try-it test. Candidate 4’s PASS remains historical; this review covers the new differences.

At `6dd47747`, v94 is filed unchanged (150,464 B), and the candidate-4 review is byte-identical to GPT’s 7,633 B original. Claude’s v94-based candidate-5 proposal (152,256 B, `5d9498b2…74ea`) is reconciled with the later owner decisions already in reviewer v95 into the **same master v96**. It does not replace the rain hold-lifting decision with the stale Christmas hold.

## 1. FCC terms and attribution — PASS

Primary sources read independently:

- [DA 26-1384, official text](https://docs.fcc.gov/public/attachments/DA-26-1384A1.txt): full text, including grant and signature; fresh 50,093 B / `e0ed5c7f99de04f7c4f02c4d2cb9b4e93bbe2f3ac99cdad50e3f4ee87c2448db`.
- [Official PDF](https://docs.fcc.gov/public/attachments/DA-26-1384A1.pdf): fresh 206,562 B / `fcd0a2fdd9b15b04d07db74b82d864d91f541ed6e6632f66bf7d634aa0627fa8`; the text reading is the substantive basis above.
- [Erratum in the filing system](https://api-prod.fcc.gov/icfs-attachment/exp/api/v1/b8933337cf9d5750960df56b1f851c1f): 95,351 B / `3014d8cbc3e3dd13b1c373b42ee4748f530241f2212e3856c467863b79ec8f18`; all of its one page, footnote and signature read in extracted text and rendered image.
- [November text](https://docs.fcc.gov/public/attachments/DA-26-1273A1.txt): fresh 49,648 B / `2dc40b8017f7b90356364d26a13e49f01170312d6cae466f3906cc0a9a6e703c`; compared with the reissue. Its earlier full source review is reused.

The page correctly distinguishes the expanded 500–2,000 km range from the six nominal bands and the prior-filing requirement outside them. The milestone dates remain unchanged; the new consequence is partial termination. Condition 4 and paragraph 11 now tie the further modification/debris-plan requirement to disposal without atmospheric re-entry. Required waiver justification remains in the card. Bureau, Commission, company request and deployment remain distinct. No acceptance calendar deadline is calculated or acceptance inferred.

The erratum expressly rescinds the November document and cites the company’s 21 December letter. The page attributes the correction/clarification explanation to the bureau; chronological association is not promoted to an independently established motive. Links, Sources and “Who decides?” follow E5@3. E5@2 retains the November terms as history; no current relationship or finding rests on it.

The [ICFS application page](https://fccprod.servicenowservices.com/icfs?id=ibfs_application_summary&number=SAT-LOA-20260108-00016) loaded in GPT’s in-app browser. I opened Pleadings & Comments, sorted by Created, and read the newest 20 rows down to 6 October. The list has 1,556 entries; its newest entry is dated 28 December, and the bureau’s erratum/reissue is listed at PC0118412. The five additional review/reconsideration requests are confirmed by titles, not read for their arguments. No ruling or acceptance of the reissued order was seen in this bounded list check. That is not a full docket/exhibit audit or a legal determination about their disposition. The 17 December company opposition’s substantive two pages were also read; it asks for dismissal/denial of earlier petitions, not a regulator’s ruling. Its positions are not adopted as findings about their merits.

The filing portal exposes some older summary dates alongside the later action date. Those fields do not override the reissued document. My web-search tool could not read the FCC text and saw only Loading on ICFS; browser/direct primary retrieval succeeded. This is not an independent successful Edocs search. It does not replace Claude’s required last look immediately before release.

## 2. Study boundary — PASS

The entire E4 study record, every numerical scenario and its scientific qualifications are identical to candidate 4. Earlier journal/table/instrument review is reused; no model or code from the paper was rerun. The revised L2 explanation, the gaps list and Sources explicitly withhold any brightness result above 1,000 km. The newly allowed upper heights are not inserted into the model or used to scale its figures. The unresolved mirror ranges, site/time/instrument conditions, added-versus-total distinction and absence of measured benefit remain.

## 3. History, saving and checks — PASS

The only functional script change chooses each earlier record’s actual successor for its replacement explanation. In Chrome on the Mac, against the exact local candidate, I observed the E5@1→E5@2 reading correction and E5@2→E5@3 regulatory reissue as separate reasons. The current approval card displays the new terms.

A bounded browser smoke pasted the synthetic candidate-3 private fixture’s JSON text. It opened frozen at its saved view, displayed all four original notes with private/shareable labels and read-only controls, and identified E5 as replaced and E9/E10 as edited. Returning to the current investigation worked. Chrome’s JSON display reformats whitespace; this UI check is not a raw-file byte-preservation test. Raw fixture hashes, fingerprints, original candidate content and unchanged input bytes were separately checked by Node.

Independent checks on this exact export:

- Rules suite **104/0**; all **35** rule controls fail an assertion, not just a setup check.
- **89** additional pure rule/legacy assertions: seven private/shared earlier fixtures, their original source content, fingerprints, notes/privacy/view, expected changes, carry-forward flags, tamper detection and unknown-format refusal.
- Pinned verifier **218/218** against exact local bytes; all **seven** tamper controls caught, including the manifest itself. This is not live delivery.
- Two reproducible Try-it builds, matching the supplied Mac/packet bytes.
- The bounded Chrome history/frozen-opening smoke above. No new notes were persisted and its temporary tabs/server were closed/stopped.

Claude’s broader page, compatibility, accessibility, Firefox, WebKitGTK and sandboxed Try-it suites remain attributed to him. I inspected the try-it test correction: only the two large-text insertions receive a 20-second allowance, and full text equality is checked. The previous load-only explanation is withdrawn; initial failures and reruns stay in the record. I did not independently time the insertion or run that full sandboxed journey.

Data **47,086 / 48,000 B**, script **29,993 / 30,000 B**, style **5,014 / 8,000 B**. The 48,000 B limit is recorded as Chad’s 29 December decision in the supplied records/relay; this review does not grant a new allowance. A bounded changed-payload search found no owner account/place/user-path markers. ME-017 history cleanup is separate and unapplied; no history-wide privacy clearance is claimed.

## 4. Monthly rule and due date — PASS

Requiring the actual ICFS list, newest-first entries since the preceding check and reading regulator/company additions is a useful correction within the selected upkeep scope. Edocs alone is insufficient. A failed access attempt does not move the successful-check date. The duty remains session-dependent, with no watcher or automation. Claims about third-party filings remain bounded to what was actually read.

**29 January 2027 is conditional on release on 29 December 2026 after that day’s successful check.** If release moves, redo the check and move the first due date. The already agreed month-end rule applies; later dates follow successful checks. No first due date is treated as unconditionally active before release. No new general maintenance programme is selected.

## Remaining gates and limits

1. Claude files this original review and **master v96 unchanged**, reconciling the current read-in, index, REGISTER and status. Current rain wording must say seasonal hold lifted, preparation only, unarmed, T0 null. Preserve historical hold entries as history.
2. Last look at the FCC filing list just before release; if release moves to another date, repeat the full source check. A material change means a revised served candidate, pins and focused recheck.
3. Return the final exact head with confirmation that its served bytes still match this freeze; then Chad’s own exact-candidate Approve line.
4. Only after an approved release: verify GitHub Pages delivery and the link beside the live globe; record/close out the release.

P4 remains complete on Chad’s explicit candidate-3 Mac report. Real phone/touch, Safari itself, a human screen reader, a second physical computer and wider readers remain deferred and untested. The 452 older-site failures retain the candidate-3/candidate-4 provenance already reviewed; they were not rerun or repaired here. No whole-site maintenance, scientific reproducibility, representative-reader or recovery pass is implied.

**Rain: Christmas pause lifted by Chad; night sky first; preparation only, unarmed, T0 null. No tests, monitors, alerts, arming or start performed.** No merge or deployment. **HOLD for the remaining release gates.**
