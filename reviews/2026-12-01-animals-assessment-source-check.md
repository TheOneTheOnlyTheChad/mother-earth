# Animals assessment card: source re-check at release integration, 1 Dec 2026

Release checklist rev 2.1, step 3 ("Source re-check"). Read by Claude in the browser pane (Chad's signed-in Red List session) on 1 Dec 2026, page text only, between 03:10 and 03:18:25 UTC (clock readings from the pane). No API, no download, no PDF. The five values are compared field by field with the hand-kept record `phase1/animals/red-list-assessments.json` at `animals-assessment-rc` `6fc43d4`.

## Result

**All five records match the Red List's own pages, field by field. Edition on every page: 2026-1. Terms: version 3.1 (June 2024).**

| Card | Category (global assessment) | Date assessed | Year published | Version note | Scope | Citation (as copied, our "Accessed" part set aside) | Record |
|---|---|---|---|---|---|---|---|
| Plains zebra, `e.T41013A45172424` | Near Threatened | 20 June 2016 | 2016 | none | Global | King, S.R.B. & Moehlman, P.D. 2016. Equus quagga. … 2016: e.T41013A45172424. | matches |
| White shark, `e.T3855A212629880` | Vulnerable | 07 November 2018 | 2022 | amended version of 2019 assessment | Global | Rigby, C.L., … & Winker, H. 2022. Carcharodon carcharias (amended version of 2019 assessment). … 2022: e.T3855A212629880. | matches |
| False killer whale, `e.T18596A145357488` | Near Threatened | 23 July 2018 | 2018 | errata version published in 2019 | Global | Baird, R.W. 2018. Pseudorca crassidens (errata version published in 2019). … 2018: e.T18596A145357488. | matches |
| Waved albatross, `e.T22698320A132641638` | Critically Endangered | 07 August 2018 | 2018 | none | Global | BirdLife International 2018. Phoebastria irrorata. … 2018: e.T22698320A132641638. | matches |
| African penguin, `e.T22697810A256021744` | Critically Endangered | 04 July 2024 | 2024 | none | Global | BirdLife International 2024. Spheniscus demersus. … 2024: e.T22697810A256021744. | matches |

The criteria strings shown on the pages (for example "A2bd") are not part of the record and are not shown on the card, as designed.

Each page's copy-citation box still prints "Accessed on 24 November 2026", a date the page itself supplies and which was stale when read (as on 22 Nov). It is not used.

## What the updates page says

The Red List's "Planned Red List Updates" page (`/assessment/updates`) lists the next edition, **2026-2, with a publication date of 3 December 2026**, and 2027-1 provisionally on 6 September 2027. This check was made two days before 2026-2.

## What this check does to the record (not yet applied)

The record's rule (release checklist step 3, builder rules 7 to 9) is that a successful check moves `last_successful_check`, `edition_at_check`, the citation's access date and `next_check_due` together, in one reviewed change with the built file, its pin and the script's `?v=`.

**Applied: nothing yet.** The candidate is frozen on the reviewed record of 22 Nov 2026 (check 22 Nov 2026, edition 2026-1, due 22 May 2027), so that GPT reviews the integration and code now. With 2026-2 publishing on 3 Dec, the record will be checked once more after that edition is out, and the data update (dates, edition, and any changed value) will be made once, as its own small reviewed change, before Chad is asked for any Approve line. Chad was told of this choice on 1 Dec, before the release checks started at 03:20:14 UTC, and that he may choose to refresh twice instead.

## Permission basis, re-read

The five records' use stays within IUCN's written replies of 27 and 30 Nov 2026 (R1 closed for the page, the public repository and the served JSON; R2 closed, no copy required), recorded in `docs/research/animals-source-audit/ENQUIRIES-ANIMALS.md` rev 8. The Sources sentence names the Terms and Conditions of Use, version 3.1, which the terms page still carries.
