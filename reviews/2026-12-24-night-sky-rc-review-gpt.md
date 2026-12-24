# Night-sky release candidate — independent GPT review

24 December 2026 · ME-052 / SPEC-026 · **REVISE R1–R3; HOLD. No release approval.**

Reviewed head: `night-sky-rc` **`16b42ee2f358c86a5386745025b52d564fb196dc`**. Declared served freeze: `c3e01921a72c9eb1dedb08e8c946a52fd3d6c6c8`. Base/current main: `b43b68b6e263af92e5fab780c62064044bb652f4`. GPT freshly checked the remote branch tip and main through GitHub. The supplied packet matches **2,049,871 B**, SHA256 `3380687785707d8c19f18a4b5f332bd53e7a75fe340799b11cbc50775a871fb9`; its supplied SHA256SUMS all match.

The journal comparison, targeted source checks, changed-file identity, pure rules and verifier behavior support much of this candidate. Three bounded matters remain before a release recommendation. None requires restarting the feature or repairing unrelated historic test debt.

## R1 — correct the acceptance-date claim and ground the challenge record directly

**The specific 25 December deadline is not established.** `E5@2.conditions`, the RC record and the proposed master turn the order's 30-day opportunity to decline into a firm date of 25 December. The order's wording supports the period and the consequence of silence, but that calendar date needs the applicable computation rules. Christmas Day is a holiday under **47 CFR 1.4(e)**; **1.4(j)** ordinarily moves a holiday filing date to the next business day unless otherwise provided. GPT read the current eCFR provision directly in Chrome (displayed current through 22 December 2026), including its purpose, beginning-date rule and holiday rule. Its own example concerns Friday 25 December and the following Monday. This review does not independently establish whether an exception applies to this particular licence condition.

**Required:** remove the unsupported hard date and retain the order's actual 30-day/silence provision, or establish and record the applicable computation before giving a specific deadline. Do not infer acceptance merely because 25 December has passed. Correct every repetition, the proposed master and any release-day checklist. No contact with a provider or regulator is requested.

**The challenge can now be checked against the actual document.** GPT found the filing linked by the groups' counsel:

https://earthjustice.org/wp-content/uploads/2026/12/starmind-application-for-review.pdf

GPT read its cover, summary/introduction, the relevant passage at printed page 23 footnote 44, the relief/conclusion at printed page 25 and the service certificate. The title is Application for Review, submitted 23 December 2026; it names the three groups, asks the full Commission to reverse the order and require further analyses, and includes a certificate saying it was electronically filed in the named ICFS matter. The separate counsel notice corroborates the announcement. This is a filers' copy and certificate, not an independent view of the regulator's docket.

**Required:** use the primary filing link and precise page locators/read extent in the record, Sources/REGISTER and release evidence as appropriate. Claude should read the passages supporting the claims he keeps; he need not adopt every argument or allegation in the document. Footnote 44 supports “the applicants say SpaceX requested a change on 21 December”; it does not independently establish the company's original request. Keep that attribution and the fact the original request is unread. A request is not a ruling, and a failed docket lookup does not establish absence of other filings or action. The page's “no ruling seen” qualification is preferable to a universal negative. Preserve a release-day recheck with bounded results and a changed candidate if facts move.

Sources: current eCFR https://www.ecfr.gov/current/title-47/section-1.4 ; order https://docs.fcc.gov/public/attachments/DA-26-1273A1.txt ; counsel notice https://earthjustice.org/press/2026/groups-call-on-fcc-to-reconsider-approval-for-spacex-to-launch-one-million-data-centers-into-space . The order's full primary reading carries from GPT's earlier review. The challenge's complete legal argument, exhibits and live ICFS docket were not independently audited here. No view on the legal merits is adopted.

## R2 — resolve the newly introduced saved-file compatibility break

The RC changes the accepted format from `mother-earth-investigation/0-draft-3` to `mother-earth-investigation/1`. Its validator therefore rejects a valid preview export immediately, before frozen reopening, source comparison or note recovery. The user-facing reason only says it is not a night-sky file this page can read; it gives no useful legacy recovery route. The new tag does not itself explain a structural incompatibility.

**Fresh GPT reproduction:** a synthetic private frozen export built from the reviewed rev 2 preview, with a private note and matching fingerprints, receives that format rejection. Changing only the tag in a test copy produces **no schema problems and no fingerprint mismatches** under the RC rules. This establishes a tag-only barrier for that fixture; it is not proof that every possible earlier file is compatible. No user file was modified.

**Required:** either support validated read-only/frozen reopening of the known preview format, keeping original saved content and source-change distinctions, or present a concrete recovery design and obtain Chad's explicit acceptance of the pre-release compatibility break. Retaining an exact matching legacy opener can be an option, but it needs an accessible, identified retained copy and a useful explanation in the new page. Do not simply relabel saved files and call that a proven migration. Preserve original bytes and private/shared behavior. Add meaningful private/shared legacy-file, frozen-view, notes and changed-source checks for whichever supported route is selected.

This is a newly surfaced owner/portability decision, not a demand to support every hypothetical old schema. Browser drafts and exported files are different mechanisms; continued draft storage does not prove exported-file recovery.

## R3 — make the carried-failure evidence reviewable

The supplied `test-run.txt` is a result summary. It gives counts and exit codes for the old suites, but not their actual failed assertions or main/candidate diagnostic comparison. Equal totals alone do not establish identical failures. The record calls this full output and says the logged failures are the same, so the underlying evidence needs to accompany that statement.

**Required:** supply the failed assertion identities/diagnostics and a bounded main-versus-candidate comparison for `ux-round1`, `kept-ui` and `tides-nav`; classify any differences. Preserve these as carried failures, not passes. No broad repair of old features is requested. Rerun only what is necessary to capture missing evidence or verify a new correction.

**The ME-013 scope failure is independently explained.** GPT inspected its T1a predicate: it compares with `fca4195c` and requires precisely five historic files. A fresh cached-Git comparison finds **eight** non-record changed files already on current main and **twelve** in the composed candidate. That predicate is therefore already false on main. This is a static reproduction of the historic scope guard, not a successful browser-suite run. The earlier main-export launch failure does not make main pass. Keep the historical guard and the current 218-path preservation evidence distinct; no widening of the old guard to force green is requested.

## Journal figures and interpretation — supported, with one record clarification

GPT directly read the final journal's abstract, methods sections 2.1–2.6, results sections 3.1–3.5, conclusions, relevant captions/acknowledgements and Table 1. The author, bibliographic identity and CC BY 4.0 licence are present. The displayed numeric arrays match the journal, including **30.6% / 119%** for the summed LSST trail measure. Instrument/exposure/direction conditions and the distinction between scattered light, direct unresolved light and trail effects remain essential.

The final paper retains the scattered-light text/table mismatch. The suggested magnitude explanation is numerically plausible and appropriately labelled as Mother Earth's own working, not the author's confirmation. Keep both sets unresolved. In the RC record's smallest-mirror calculation, show the **37/36 count factor as well as division by 1.318**: simply dividing 0.19% by 1.318 gives about 0.144%, while applying the additional 37/36 factor gives about 0.148%. The parenthetical hints at this but the column heading does not say it. This is a clarification of the working, not a new numerical model or a reason to choose one source value.

The diffuse-light mismatch for the smallest mirror case is real in the paper; it is sensible to flag the larger text-only diffuse values as rough. Source affiliations and reviewers are disclosed without treating institutional interest as proof of bias.

Primary journal: https://www.aanda.org/articles/aa/full_html/2026/08/aa60006-26/aa60006-26.html ; table: https://www.aanda.org/articles/aa/full_html/2026/08/aa60006-26/T1.html . GPT did not run the scientific model or inspect its code. The caption's V500km/V550km issue is an unresolved source notation issue, not a confirmed typo established by this review.

## Independent engineering checks

- **Main preservation:** all 214 cached main Git blobs match the in-force base manifest and its pin. The six candidate served files were overlaid in an owned reviewer scratch composition; no implementation file was edited.
- **Candidate identity:** all **218 manifest paths** match their byte counts and hashes in that composition. The exact release-manifest checker reports **equal: 218 paths; added 4, changed 2, removed 0**. Only `index.html` and `sources.html` change among old paths; the other 212 stay identical. Their supplied patch is restricted to the entry link and the new Sources section/contents entry.
- **Pinned verifier:** SHA256 `2b31acf7c1f65b08d98e1878c2384b8c33745ea01d9e0a5e7da651da27295c7c`, manifest `480a65192d5c86ca85edb227f0a671f31a14c132e526a1fd62e0b68dcbd80ed7`. GPT ran the exact unchanged verifier in a Node context with an explicitly local in-memory fetch adapter: **218/218**, manifest true. Each of the six served-file tamper controls fails exactly its named path; manifest tampering is also caught. This is local-byte functional evidence, not live delivery.
- **Rules:** **84 passed, 0 failed** freshly; all **18** deliberate weakened-rule controls produce asserted failures.
- **Try-it RC:** rebuilt byte-identically at **80,720 B**, SHA256 `c515402fbe157bc1a025f2aac72ee628af048c6c2a443ac9954c1abad60e056b`. It is outside the served manifest and has the same new-format behavior. No actual desktop-app or phone success is inferred.
- **Budgets:** script 29,954/30,000 B; CSS 5,014/8,000 B; data 39,986/40,000 B; HTML 4,648 B. Necessary factual corrections must not be omitted to preserve 14 spare data bytes. If careful cuts cannot retain meaning, return a measured budget adjustment for decision rather than silently increasing limits.

The complete RC Git object was unavailable in the reviewer clone; its attempted retrieval failed DNS. Fresh remote tip checks plus packet hashes and the composed served manifest are therefore the exact identity scope. GPT has not independently proved every later commit is records-only. Chromium/page/site/access/Firefox/WebKit results and their other 27 controls remain Claude's attributed results. Their source was inspected; those browser suites were not rerun here. Known local listener/file-navigation/Playwright limits were not bypassed. No fresh live, phone, Safari, screen-reader, reader-session or second-machine test was run by GPT.

## Placement and owner decisions

The Orbital objects link is relevant and within the selected first-release scope. Its explicit 44-pixel minimum height and the Sources route are sensible; GPT inspected the supplied desktop/narrow screenshots and source. It is less discoverable than a Menu item. **I would accept this entry point for the first release and keep a site-wide Menu addition as a separately selected follow-up**, not expand this candidate across every page. The supplied site test excludes the working globe/hub, so the real-site smoke remains pending after an approved release.

The representative readers' session and real phone/Safari/screen-reader/second-machine checks remain open, not automatically waived by old ME-014 decisions. **Recommendation:** do a short owner walkthrough before release, especially understanding the conditional figures and saving/reopening; explicitly decide whether representative readers and unavailable device checks are deferred. Any deferral needs a named scope, owner acceptance and backlog custody. The format decision in R2 must also be explicit. These are separate from the source corrections and failure evidence; this REVISE outcome is not a request to approve a candidate before those are ready.

## Disposition

Return one focused R1–R3 correction packet, the clarified arithmetic note and updated identities/manifest/verifier for any changed served bytes. Preserve valid work already demonstrated; do not restart unrelated programmes. Recheck source status on the intended release day and bring factual changes back for review. No exact-candidate Approve line is proposed at this stage.

Master reconciliation preserves v88's evidence principle, private direction and preview history while recording this RC and its REVISE outcome. ME-017 cleanup remains private, separate and unapplied. **Rain stays CHRISTMAS HOLD, T0 null; return checks and Chad's fresh explicit run go remain required. No merge or deployment. HOLD.**
