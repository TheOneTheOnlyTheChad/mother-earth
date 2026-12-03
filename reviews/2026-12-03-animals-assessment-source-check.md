# Animals assessment card: source re-check after Red List edition 2026-2, 3 Dec 2026

Release checklist rev 2.1, step 3 ("Source re-check"), and GPT's integration review of 1 Dec 2026, step 1 of its remaining release path (`reviews/2026-12-01-animals-assessment-integration-gpt-review.md` §5). Done on Chad's go of 3 Dec 2026: "Go: refresh the five assessment records. First establish the edition/version and assessment identity from authoritative records; don't infer 2026-2 merely from today's news."

Read by Claude in the browser pane (Chad's signed-in Red List session), page text only, on 3 Dec 2026 between 14:01:21 and 14:20:07 UTC (clock readings from the pane and this session). No API, no token, no download, no PDF. The values are compared field by field with the hand-kept record `phase1/animals/red-list-assessments.json` as reviewed (`animals-assessment-rc` `dbc6c308`, edition 2026-1, checked 22 Nov 2026).

## Result

**Edition 2026-2 is published, and all five records are unchanged under it.** Each is still the species' current global assessment, with the same identifier, category, date assessed, year published, version note, scope and citation. Terms of use: still version 3.1 (June 2024).

## 1. The edition, from IUCN's own records

The edition was not taken from the news item. It was read in three places:

1. **On every assessment page read below, and on the terms page, the Red List's own version marker reads "2026-2"** in the page header (the first line of the page text after "Skip to main content").
2. **Each assessment page's own range-map citation ends "The IUCN Red List of Threatened Species. Version 2026-2"** (read on all five).
3. **The "Planned Red List Updates" page** (`/assessment/updates`), read at 14:01 UTC, no longer lists 2026-2 as upcoming; the next listed is 2027-1, 6 September 2027 (provisional). On 1 Dec and again on 2 Dec 2026 the same page listed 2026-2 for 3 December 2026.

Context only, not used as evidence of the edition: the Red List home page carries an IUCN news item dated 2026-12-03 about "today's update of The IUCN Red List" (sei whale and Arabian oryx).

## 2. Assessment identity: is each record still the current global assessment?

For each species, the Red List's species search (`/search?query=<scientific name>&searchType=species`) was read, listing the assessments the site currently publishes for the name, with scope:

| Species | Search result (3 Dec 2026, 14:17–14:19 UTC) | Current global assessment |
|---|---|---|
| Equus quagga | GLOBAL Plains Zebra `/species/41013/45172424` (NT); GLOBAL *Equus quagga* ssp. *quagga* `/species/7957/12876306` (EX, a subspecies, not this card's taxon) | `e.T41013A45172424`, ours |
| Carcharodon carcharias | Global (1) `/species/3855/212629880` (VU); regional Europe (1) and Mediterranean (1) | `e.T3855A212629880`, ours |
| Pseudorca crassidens | GLOBAL `/species/18596/145357488` (NT); EUROPE `/species/18596/213294401` (DD) | `e.T18596A145357488`, ours |
| Phoebastria irrorata | GLOBAL `/species/22698320/132641638` (CR), one result | `e.T22698320A132641638`, ours |
| Spheniscus demersus | GLOBAL `/species/22697810/256021744` (CR), one result | `e.T22697810A256021744`, ours |

No record was replaced or withdrawn, so no suppression or replacement rule applies. A by-taxon shortcut (`/species/<taxon>`) was also tried and is **not** a reliable test: for the white shark it opens the Mediterranean regional assessment. It is not used.

## 3. The five assessment pages, field by field

| Card | Category (global assessment) | Date assessed | Year published | Version note | Scope | Citation as the page prints it, our "Accessed" part set aside | Read (UTC) | Record |
|---|---|---|---|---|---|---|---|---|
| Plains zebra `e.T41013A45172424` | Near Threatened (ver 3.1) | 20 June 2016 | 2016 | none | Global | King, S.R.B. & Moehlman, P.D. 2016. Equus quagga. The IUCN Red List of Threatened Species 2016: e.T41013A45172424. https://dx.doi.org/10.2305/IUCN.UK.2016-2.RLTS.T41013A45172424.EN. | 14:16:49 | matches |
| White shark `e.T3855A212629880` | Vulnerable (ver 3.1) | 07 November 2018 | 2022 | "Amendment version"; citation: amended version of 2019 assessment | Global | Rigby, C.L., … & Winker, H. 2022. Carcharodon carcharias (amended version of 2019 assessment). … 2022: e.T3855A212629880. https://dx.doi.org/10.2305/IUCN.UK.2022-1.RLTS.T3855A212629880.EN. | 14:17:16 | matches |
| False killer whale `e.T18596A145357488` | Near Threatened (ver 3.1) | 23 July 2018 | 2018 | "Errata version"; citation: errata version published in 2019 | Global | Baird, R.W. 2018. Pseudorca crassidens (errata version published in 2019). … 2018: e.T18596A145357488. https://dx.doi.org/10.2305/IUCN.UK.2018-2.RLTS.T18596A145357488.EN. | 14:19:33 | matches |
| Waved albatross `e.T22698320A132641638` | Critically Endangered (ver 3.1) | 07 August 2018 | 2018 | none | Global | BirdLife International 2018. Phoebastria irrorata. … 2018: e.T22698320A132641638. https://dx.doi.org/10.2305/IUCN.UK.2018-2.RLTS.T22698320A132641638.EN. | 14:19:45 | matches |
| African penguin `e.T22697810A256021744` | Critically Endangered (ver 3.1) | 04 July 2024 | 2024 | none | Global | BirdLife International 2024. Spheniscus demersus. … 2024: e.T22697810A256021744. https://dx.doi.org/10.2305/IUCN.UK.2024-2.RLTS.T22697810A256021744.EN. | 14:19:57 | matches |

Notes:
- The full author list of the white shark citation was compared character for character with the record (same 16 authors, including "Lowe, C.G" without a final full stop, as before).
- The pages print the DOI with ".EN" in capitals; the record and the card use ".en" as the doi.org link form, unchanged since 22 Nov (case-insensitive; GPT's citation review of 23 Nov).
- The criteria strings shown on the pages (A2bd, A2d, B2ab(v), A3bce+4bce, none for the zebra) are not part of the record and not shown on the card, as designed.
- Each page's copy-citation box now prints "Accessed on 03 December 2026", the page's own date; it is not used. Our access date is our successful check.

## 4. Terms

`/terms/terms-of-use`, read 14:20:07 UTC: "The IUCN Red List Terms and Conditions of Use (version 3.1, June 2024*)". Unchanged. The Sources sentence's "version 3.1 (June 2024)" stays correct.

## 5. What this check moves (applied, in one change)

The record's rule (checklist step 3; builder rules 7–9) moves these together, and only these:

| Field (all five records) | Was (22 Nov 2026) | Now |
|---|---|---|
| `edition_at_check` | 2026-1 | **2026-2** |
| `last_successful_check` | 2026-11-22 | **2026-12-03** |
| `last_attempt` | 2026-11-22, ok | **2026-12-03, ok** |
| `next_check_due` (check + 6 months) | 2027-05-22 | **2027-06-03** |
| Citation "Accessed on" (written by the page from the check date) | 22 November 2026 | **3 December 2026** |

With them: the built file `assets/animals/assessments-R1.json` (`b1c7afa9…8265` → `a7a4fb0b…43c2`), its pin in `animals-assessment.js`, the script's `?v=` in `animals.html`, the test expectations typed from this record (not from the built file), and the REGISTER draft (rev 4.2). No category, identifier, date assessed, year published, version note, scope, citation text or "shown" sentence changed.

The 1 Dec 2026 check (edition 2026-1) stays as its own record and is not applied.

## 6. Permission basis

Unchanged: the five records' use stays within IUCN's written replies of 27 and 30 Nov 2026 (R1 closed for the page, the public repository and the served JSON; R2 closed), recorded in `docs/research/animals-source-audit/ENQUIRIES-ANIMALS.md` rev 8. A new edition with the same five assessments does not need a new enquiry (GPT, 1 Dec).
