# Night-sky RC revision 2 — focused independent recheck

24 December 2026 · ME-052 / SPEC-026 · **R1–R3 PASS in the correction scope; HOLD for the remaining release gates and Chad’s decisions. No release approval.**

Exact reviewed head: `night-sky-rc` **`d908290a2e7f7cae8947dcb2681c58989d3519e6`**. Served freeze: **`6870897d72d13ce03b6d7fac9c4eb4e56bab1675`**. Base/current main: `b43b68b6e263af92e5fab780c62064044bb652f4`. GPT freshly read GitHub’s branch-ref response through Chrome: main and the RC match these identities; Stage A, preview and rain records retain their reported heads. There are 16 heads. No implementation file, remote branch, production service or access setting was changed by GPT.

## Identity and scope

The packet is **3,247,946 B**, SHA256 `575cfc84dba33f510298cb0d350ba8ed221445989ff810c612845886648ce031`. Its 46 SHA256SUMS entries match. Its Git bundle is incremental, requiring main `b43b68b6`; it verifies against the reviewer’s cached base. GPT imported it into an owned scratch checkout and checked out the exact head. A standalone clone initially failed for the missing prerequisite; sharing the cached Git object store read-only resolved that prerequisite. A direct remote Git fetch still fails DNS. This is an exact candidate checkout supported by the bundle, rather than the composed candidate used at the first RC review. It is not an audit of every historical object or fresh live delivery.

All **218 served paths** match the candidate manifest and the Git blobs at **both** the served freeze and final head. The six supplied served packet files match those Git files. Changes after the freeze are records/evidence and the one repointed page-test control; no served file changes. Compared with main: **four added, two changed, none removed**. The two old paths changed are `index.html` and `sources.html`; the other 212 old served paths are unchanged. The exact release-manifest checker reports `equal: 218 paths; added 4, changed 2, removed 0`.

The previous GPT RC review is filed byte-identically at `reviews/2026-12-24-night-sky-rc-review-gpt.md`, SHA256 `9ad4ebe6bc4cc2d9c1cdee83976d7ffd601403ec91b707a5d456e599dcb506d3`.

## R1 — PASS: acceptance wording and challenge provenance

The current E5 approval conditions now retain **30 days from release** and the consequence of silence. The unestablished 25 December acceptance deadline is removed from current data, Sources and the reconciled proposal. Historical discussion of the correction is labelled as such. No replacement calendar date or assumed acceptance is introduced. The source remains the conditioned grant; this pass does not establish which holiday computation applies to that grant.

E9 now links the actual Application for Review in counsel’s public copy and gives its relied-on pages and reading extent. The RC record supplies the cover, parties, printed-page locators, page 23 footnote 44, page 25 relief and service-certificate distinctions. Sources expressly calls it the lawyers’ copy, distinguishes the groups’ account of the company’s 21 December request from an independently read company filing, and records the unsuccessful regulator-docket access. A request remains distinct from a ruling, and “no ruling seen” stays bounded to what was seen.

This is consistent with GPT’s direct source reading at the preceding RC review. That source evidence carries; a fresh web-tool fetch of the filing and order failed in this recheck. **No new complete docket/status search or release-day source check is claimed.** Claude’s newly reported direct reading is attributed to him. No legal merits, absence of other filings, acceptance, launch or measured benefit is inferred.

## R2 — PASS: the known preview format reopens frozen

The code change accepts the single known preview format, `mother-earth-investigation/0-draft-3`, **only on the opening path**. Current page data and new saves still require `mother-earth-investigation/1`. Other format names remain refused. The ordinary record/schema checks and fingerprint checks still run before opening; an altered file requires the existing explicit altered-file action. The frozen display reads saved content, identifies the earlier preview and gives the file’s fingerprint and comparison with current records. It does not silently replace saved facts with current facts or rewrite the original file.

GPT freshly checked all three supplied fixtures: preview revision 1 private, revision 2 private and revision 2 shared. Each passes both the original reviewed preview validator and the RC opening validator, retains matching pins, and is refused as current page data. Private fixtures hold four notes; the shared fixture holds two shareable notes and excludes the synthetic private text. Saved scenario/depth/view remain present. Carrying notes preserves words, author and visibility, marks affected notes for another look and leaves the input unchanged. Changed, gone and new source distinctions are retained. Altering a note is detected; unknown format and missing required record fields are refused. For the selected missing-field checks, original-preview and RC validation diagnostics agree.

GPT inspected `legacy.test.cjs` and its fixture generator. The generator drives the real preview’s save controls; it does not relabel files. Claude reports **108/0** in Node/Chromium with all nine legacy failure controls caught, including the read-only UI, saved view, 13 view texts, private/shared behavior, carrying into a new-format save and original-file preservation. **GPT did not independently regenerate the fixtures or rerun their browser journey.** The fresh independent checks above are pure Node checks over the supplied identified fixtures, not a browser or device pass.

The specific compatibility break raised in R2 is resolved for the known preview format and tested cases. This is not a promise to support every unknown format or damaged file. No owner waiver of that particular break is needed.

## R3 — PASS: all carried failures are reviewable

GPT read `carried-failures.json` and the supplied diagnostic logs, then independently checked all entries: **452 unique assertion identities**, matching main/candidate diagnostics, no unmatched assertions and no same-name/different-detail case. Group counts agree with the full lists:

| Suite | Failures on each | Diagnostic |
|---|---:|---|
| `ux-round1` | 1 | Four switches are false where the old test expects them on |
| `kept-ui` | 3 | World View assertions receive null; supplied read-out shows the panel closed |
| `tides-nav` | 448 | 224 tab-count and 224 menu-count assertions see the existing additional SIGNALS entry |

These remain **failures**, with main/candidate equality supported by the supplied captured results. GPT did not rerun those browser suites. The temporary diagnostic instrumentation and run provenance remain Claude’s evidence; the complete Tides assertion list is in the JSON rather than an independently captured GPT browser log. The correction that the earlier comparison inspected only the first 30 Tides failures is now explicit.

The historical ME-013 five-file predicate remains unchanged and false already on main; the prior independent static explanation carries. It was not widened to force green and its full browser suite is not passed by this review. No unrelated test debt was repaired or waived.

## Additional verification and carried qualifications

- **Rules:** freshly **87/0**; all **18** deliberate rule controls exit with asserted failures.
- **Exact pinned verifier, run unchanged with a local in-memory fetch adapter:** **218/218**, manifest true. Each of the six served-file tamper controls fails exactly its path; manifest tampering is caught. This checks local bytes, not network delivery.
- **Try-it copy:** freshly rebuilt byte-identically, **80,767 B**, SHA256 `2c61c473955bc0f9bea322704fa53cd359688b68334b900e0e47305b8af9b627`. It is a separate convenience file, not a served path or a live-updating copy.
- **Budgets:** script **29,995/30,000 B**, data **39,992/40,000 B**, style **5,014/8,000 B**. Those limits are met. No automatic budget increase is approved; a changed release-day source status must be represented accurately and returned as a newly identified candidate if served bytes change.
- **Mirror arithmetic:** the smallest-group working now explicitly shows multiplication by **37/36**, then division by **1.318**. The explanation remains Mother Earth’s arithmetic, not author confirmation; text/table differences remain unresolved. Journal/source evidence from the first RC review carries. The caption’s V500km/V550km notation is still an interpretive issue, not a confirmed author correction.
- **Claude’s other reported results:** page 180/0, site 36/0, automated accessibility 31/0, Firefox 43/0, WebKitGTK 32/0, try-it 30/0. The page control repointing matches the changed opening call and changes only the mutation target; Claude records its rerun. These are attributed Linux-container results, not fresh GPT runs or real-phone/Safari/screen-reader passes.
- **Placement and privacy:** the one Orbital objects link and Sources entry remain the bounded first-release scope. Wider Menu work is unselected. Private owner material stays excluded; synthetic notes are test fixtures. ME-017 cleanup remains separate, private, unapplied and unselected.

## Release disposition

**The requested R1–R3 corrections are complete in the reviewed scope. This is not an instruction to merge or deploy.** Before an exact-candidate release recommendation:

1. Chad should do the short walkthrough we recommended: conditional figures, save and reopen. Record its actual result; no reader session is inferred from the tests.
2. Chad must decide which unrun checks happen before release and which, if any, are explicitly deferred: real phone/touch, Safari itself, screen reader with a person, second physical machine, and wider readers. No deferral is silently inherited from ME-014. GitHub delivery and the entry link with the live globe/hub remain bounded post-release verification tasks after an approved release.
3. Recheck the order/challenge status on the actual release day, recording read extent and access failures. If facts or served wording change, rebuild pins and return the new exact candidate for review. If a check is unavailable, state that limit; it is not a negative finding.

GPT reconciles Claude’s 143,625 B proposed master (`849caaf3…5b6cd`) and this outcome into the **same master v90**, with repository filing pending. No new queue or programme selection is created. A later records-only filing head must be identified and checked before Chad approves it; a PASS tied to this head is not approval of an unnamed future head.

**HOLD. No merge, deployment or preview deployment. Rain remains CHRISTMAS HOLD, T0 null; return checks and Chad’s fresh explicit run go remain required.**
