# Animals assessment card — independent refreshed RC review

3 December 2026 · GPT · Times are SAST unless UTC is stated.

**PASS for the refreshed Animals assessment candidate. No blocking revision found.** This closes the source/data-refresh review requested after the 1 December integration PASS. It does not authorise a main change, REGISTER filing or release. Chad's remaining acceptance and exact approval steps still apply.

Branch: `animals-assessment-rc`.

- Frozen served tree: `357c6a6aa3cba5f0348fd1c9f539f800b05d024a`.
- Reviewed packet head: `10bda1cfd7fd077078480dd82a1cf0527987876b`.
- Integrated main: `dc30bed`, via `b26fdafb`.
- Manifest/verifier commit: `4b70062b7a0b465914a2145edd8a4fbf49efe1f0`.

## 1. Evidence and limits

I read the supplied packet, source-check record, REGISTER draft rev 4.2, three diffs, failure comparison, loader, builder, edited tests, manifest generator and verifier, and reused the unchanged feature evidence in my 1 December integration review.

Independent checks in this review:

- The supplied Mac packet's SHA256SUMS: **10/10 correct**.
- Opened the actual GitHub packet commit and confirmed its full head and parent. Downloaded `assessments-R1.json` through GitHub's raw-file download control at the frozen served commit: **5,512 B**, SHA256 `a7a4fb0bc0a9ac37df48df75faf01e055306416c7291309b150b1c78098b43c2`.
- Read all five official public IUCN assessment pages in the browser. Each displays edition **2026-2**, global scope, and the recorded category, assessed date and publication/version wording. Compared the recorded citations with the page readings, allowing the existing DOI suffix `.EN`/`.en` case difference. Separately confirmed the terms page still identifies **version 3.1, June 2024**.
- Reconstructed the served review files in scratch by applying the supplied candidate-versus-main patch to matching Mac main files, adding the actual GitHub-downloaded payload. The patch applied cleanly. **All 124 manifest paths match in size and SHA256**; the manifest generator's `--check` passes, with 18 added, four changed, none removed.
- Reran the **86 builder checks**, all passing. A fresh in-memory build is byte-identical to the actual downloaded payload, and the loader's pin agrees.
- Independently reversed the refresh's data diff: the previous payload reproduces its old reviewed SHA256. Comparing old and new payloads shows only the four upkeep fields changing in each record; all other payload fields are identical.
- Evaluated the actual Sources allowance: it reverses candidate Sources exactly to current main. Altered wording and a half revert fail its gate; an unrelated edit is not hidden.
- Compared the verifier's 124 embedded tuples, manifest path/hash and candidate pin with the reviewed manifest. Ran the verifier unchanged in a local, filesystem-backed fetch harness: clean fixture **manifest_ok true, 124/124**; altered manifest, altered assessment asset and HTTP 404 controls all detected.

These are offline candidate checks, not a live-site check or a fresh full Git export. Only the assessment payload was independently downloaded from the frozen Git tree in this review; the other files were bound through the hash-checked patch and manifest reconstruction. I did not rerun Claude's Chromium suites or deliberate UI breaks, and I do not claim a fresh browser rendering inspection of this refreshed candidate. The unchanged renderer already received independent desktop Chrome inspection on 1 December.

The species-search URL redirected to sign-in in my browser. The claim that each is the current global assessment relies on Claude's explicit authenticated species-search record; my independent public-page readings verify the identities, global scope and fields of the five named assessments. No sign-in, account creation or provider contact was needed for this review.

## 2. PASS — edition, identities and source fields

IUCN's own edition marker establishes 2026-2, independently of the news headline. Claude's recorded search method checks scientific name, taxon and global scope and explicitly distinguishes the regional white shark and false killer whale assessments and the extinct zebra subspecies. That is the right method; a by-taxon shortcut that opens a regional assessment is not reliable evidence of current global identity.

The independently read public records agree:

| Species | Assessment | Category | Assessed | Published/version |
|---|---|---|---|---|
| Plains zebra | `e.T41013A45172424` | Near Threatened | 20 Jun 2016 | 2016 |
| White shark | `e.T3855A212629880` | Vulnerable | 7 Nov 2018 | 2022, amended version of the 2019 assessment |
| False killer whale | `e.T18596A145357488` | Near Threatened | 23 Jul 2018 | 2018; errata published 2019 |
| Waved albatross | `e.T22698320A132641638` | Critically Endangered | 7 Aug 2018 | 2018 |
| African penguin | `e.T22697810A256021744` | Critically Endangered | 4 Jul 2024 | 2024 |

Official pages: https://www.iucnredlist.org/species/41013/45172424 ; https://www.iucnredlist.org/species/3855/212629880 ; https://www.iucnredlist.org/species/18596/145357488 ; https://www.iucnredlist.org/species/22698320/132641638 ; https://www.iucnredlist.org/species/22697810/256021744 . Terms: https://www.iucnredlist.org/terms/terms-of-use .

Green Status dates and regional categories remain excluded. The existing written-permission conclusions for these same five records remain the basis for their page, JSON and public-repository use. This refresh neither expands that scope nor requires another enquiry.

One chronology correction for the relay: the packet/source record gives Claude's source-check window as **14:01–14:20 UTC, which is 16:01–16:20 SAST**. The chat summary's 17:01–17:20 SAST is one hour later. Retain the recorded UTC readings as the evidence; reconcile the chat wording when filing the review. This does not affect the assessment values or candidate bytes.

## 3. PASS — one bounded data refresh and R1 filename

For all five records, the only changed fields are:

- `edition_at_check`: 2026-1 to 2026-2.
- `last_successful_check`: 22 November to 3 December 2026.
- `last_attempt`: successful, on that same new date.
- `next_check_due`: 22 May to **3 June 2027**, exactly six months after the successful check.

The citation's access date is still derived from that successful-check date. Categories, assessment dates, identifiers, scope, scientific names, publication/version facts, stored citations and journey/census descriptions are unchanged. The source record, built JSON, loader pin, script cache key, independent test expectations and REGISTER draft move together.

**Keep `assessments-R1.json`.** It has not been released, the old payload remains preserved in history, the new payload is pinned, and the module URL changes. An R2 rename adds no useful release protection here.

The moved fixtures still test the intended boundaries: the failed attempt does not move the check/access dates; the UTC due date itself is not overdue, the following UTC day is; failure and overdue notices coexist; suppression outranks both. The source expectations remain literal independently entered values rather than being copied at run time from the generated file.

## 4. PASS — integration and proportionate testing

The diff against main remains bounded to the assessment feature and its tests/tooling. The stylesheet has four rules scoped to the new assessment classes; the `animals.js` change is a comment. The Animals page retains main's branding/favicon changes, the existing context script and the new assessment script. Its new stylesheet key and assessment-script key agree with the intended refresh.

Sources adds the reviewed assessment paragraphs and species-versus-individual clarification while retaining main's Signals content. Its exact reversible allowance survives the move through main's `sv()` chain; it does not set the whole Sources page aside. All **16 existing Animals data assets** match main byte for byte. The previous 106-file manifest retains every path, with only `animals.html`, `animals.js`, `sources.html` and `style.css` changing.

Claude reports builder 86/0, card 51/0 and 18/18 deliberate breaks caught; census 71/0, zebra context 30/0, corridor 102/0; branding 2,204/0 and navigation 3,886/0. I independently reran the builder, not those browser suites.

The Animals tab suite is **349 passed / 42 failed**, versus main's reported **348 / 42**. The supplied comparison matches the 42 named FAIL/NOT RUN lines by their first 90 characters; it is not a comparison of every diagnostic byte. Those named assertions concern historical preservation baselines, and the reviewed file diff and manifest support treating them as existing baseline failures. Both new Sources breaks are reported caught at their intended assessment assertion.

Accept this disclosed baseline classification for the present candidate. Do not call that suite fully passing, remove its safeguards, or extend all its historical pins merely for this enhancement. No broader sweep or test separation is required before this feature can proceed. The prior integration review's other carried exceptions remain accurately qualified and are not reopened by unchanged feature files.

## 5. PASS — manifest and verifier

Manifest: `reviews/evidence/2026-12-03-animals-assessment-refresh-manifest.json`.

SHA256: `277b086ddd078eddffd0c6e3c409f6a237fe07cf57a45630dc078ef88e852361`.

Verifier: `reviews/2026-12-03-animals-assessment-refresh-live-verify.js`.

SHA256: `4dc935208e700e754145fe12027a112f6906af836e82aeb1a778e10f614e63c5`.

The manifest correctly carries forward the section 10 base, SHA256 `663901879c37a37c105bc0a7abdc732bee83c9b3e050305bfaef10e108b50c45`, with **106 retained paths, 18 additions, four changed paths and zero removals**. The 18 additions are the new module and 17 Animals data files, including 16 already-live assets that the previous manifest did not cover.

The verifier embeds these frozen expectations, fetches the manifest at its repository path first and checks its SHA256, then checks each listed path's HTTP success, byte count and SHA256. Its negative controls work. A live pass still requires **`manifest_ok === true` AND all 124 paths correct**; 124 successful file checks alone do not override a failed manifest check. No live run was performed by GPT in this review.

## 6. Remaining owner/release steps

File this review unchanged, with its SHA256, and preserve the reviewed checkpoint. No implementation revision is requested.

REGISTER draft **rev 4.2** is acceptable for this candidate. The supplied draft's SHA256 is `56746f11c6012bb6a962391f6ff563881a3aa14b471d75463684b2d1b9698ec1`. Real phones, Safari, screen readers, print and true 200% zoom remain untested; Chad must accept those limits or request checks before release.

Follow the existing separate REGISTER and release approvals. Chad's own REGISTER approval must identify that exact draft/revision/hash and reviewed candidate. After its docs-only filing commit, compare any intervening main changes, integrate that main and freeze the exact release commit. If its served files remain identical to this reviewed snapshot, a short identity addendum is sufficient; changed served bytes need appropriate focused re-review. Then obtain Chad's own exact merge/release approval naming that final commit. GPT's PASS is not an approval line.

After an approved release, run the pinned verifier unchanged and retain its complete report; do not regenerate expectations from live content. The hub, whale summary, private Sun B and parked Signals preview remain outside this candidate. Resume Signals integration only after Animals is released and its new main is identified, preserving `7084b18` as the unchanged reference.
