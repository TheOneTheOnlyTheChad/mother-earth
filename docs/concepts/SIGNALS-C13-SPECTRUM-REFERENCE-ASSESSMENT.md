# SIGNALS C13: §11 spectrum-reference view: docs-only assessment

**Rev 0.1 (source confirmation only), 11 Dec 2026 · Claude.** Branch `signals-c13-assessment` from main `c1d4fae80f225c52ebaaed1e1e24356335500bdb`. On Chad's go of 11 Dec 2026: "a bounded docs-only assessment on its own branch from current main. Confirm the exact ICASA source and terms first; announce any required download before acquiring it." **Nothing is built, acquired, contacted or deployed by this document.** Reference only: the §11 receiver capture stays cancelled, and receiver metrics, IQ and the waterfall stay out (plan rev 1.47 §2 C13).

This revision records the source and terms check and stops at the download announcement (§4). Band selection, presentation, qualifications, budgets and checks (§5 onward) are written after Chad's download decision, from the table pages themselves, and the whole document then goes to GPT.

## 1. What C13 is (plan rev 1.47 §2 C13, unchanged)
- **Experience:** where selected communication, navigation and science bands sit, with 1090 MHz in context.
- **Deliverable:** a labelled reference chart of selected South African allocations from the National Radio Frequency Plan 2026. Allocation is shown as allocation: not measured reception, not exposure, not permission to transmit.
- **Acceptance:** every band traceable to the plan's table; no receiver data.

## 2. Source confirmation (read in the browser pane, 11 Dec 2026, about 04:30–04:48 SAST; reads only, nothing downloaded)

| Item | Finding |
|---|---|
| **Authoritative document** | National Radio Frequency Plan 2026, ICASA Notice 4044 of 2026, **Government Gazette 55046**, 24 July 2026, as published by the government: https://www.gov.za/sites/default/files/gcis_document/202607/55046gen4044.pdf |
| Its current state | HTTP HEAD (no body fetched): 200, `content-length` **5,213,149 B**, `last-modified` Fri 24 Jul 2026 12:10:07 GMT. Same length as the copy GPT hashed on 6 Dec (sha256 `5cb728bcf75142492188e4914f607768906e5e6ad69f9531e3a123cbe18b0632`, `reviews/2026-12-06-signals-radio-assessment-rev2-review-gpt.md` S5). The hash itself can only be confirmed after download. |
| Government notice page | https://www.gov.za/documents/notices/electronic-communications-act-national-radio-frequency-plan-2026-24-jul-2026 lists that one PDF. |
| ICASA's own copy | https://www.icasa.org.za/legislation-and-regulations/national-radio-frequency-plan-2026 offers "Published National Radio Frequency Plan 2026", `uploads/files/Published-National-Radio-Frequency-Plan-2026.pdf`: HEAD 200, **67,068,226 B** (the page says 63.96 MB), `last-modified` Fri 24 Jul 2026 13:35:57 GMT. Not proposed (see §4). |
| ICASA interactive plan | https://app3.icasa.org.za/ : "National Radio Frequency Plan of South Africa 2026", 611 bands, keyword and frequency filters, ITU Region 1 and South African columns, typical applications, notes. Its heading still reads **"Government Gazette Number 55048"** and links to the **55046** PDF above (the inconsistency recorded for §11 persists). It also links the Radio Frequency Spectrum Regulations (GG 38641, Notice 279 of 2015, Annex B as amended by GG 48643, Notice 1822 of 2023) in some rows. Proposed as a navigation aid only; every selected row is checked against the gazette table page. |
| Supersession | No later plan, amendment or correction notice was seen on the ICASA page or the government notice page; both documents still carry their 24 Jul 2026 modification dates. This is "none seen on those two pages", not a full gazette search. |

## 3. Terms (read in full on the pages named)
- **gov.za "Terms and conditions of use"** (https://www.gov.za/terms-and-conditions-use-0): users "may view, copy, download to a local drive, print and distribute the content of this website, or any part thereof only for non-commercial informational or reference purposes"; commercial use needs GCIS's prior written permission; other rights reserved; framing pages is prohibited without approval. Mother Earth is non-commercial and this is a reference use.
- **ICASA website footer:** "© Independent Communications Authority of South Africa. All Rights Reserved." No separate website terms page was found among its links (privacy statement and PAIA only).
- **Gazetted text:** as recorded for §11 (assessment §5, GPT's reading), South Africa's Copyright Act s 12(8)(a) addresses official legislative, administrative and legal texts. This was GPT's reading of a consolidated historical text, not a full current-law audit, and it is carried as such.
- **Proposed route (unchanged from §11 D7):** our own table and chart summarising official allocation facts (band edges, allocated services, short typical-application wording), each row cited to Gazette 55046 with its table page. No reproduction of the plan's layout, the website's design or the interactive database. The PDF itself is not redistributed: kept privately on the Mac, outside Git (research stays text only). No enquiry.

## 4. Download announcement (needs Chad's go; nothing acquired yet)
**Proposed:** one file, the government copy of Gazette 55046.
- **File:** `55046gen4044.pdf` from https://www.gov.za/sites/default/files/gcis_document/202607/55046gen4044.pdf
- **Size:** 5,213,149 B (about 5.0 MB).
- **Purpose:** traceability for every band row (acceptance: "every band traceable to the plan's table"); confirm the sha256 against GPT's 6 Dec record; read the table pages for the selected bands and their footnotes. GPT's §11 evidence holds only PDF pages 1, 140, 141 and 333, which cover 960–1 215 MHz alone.
- **Where it goes:** `~/Documents/Mother Earth/_source-data/signals-c13/` (private, never committed), with a SHA256SUMS file and a fetch log. Fetched once through the browser pane or the Mac, no repeat polling.
- **Not proposed:** ICASA's 67,068,226 B copy (same notice, about 13× larger, not needed once the gazette copy hashes as expected; it is kept as a fallback only if the gazette copy is unreadable); the 2015/2023 spectrum regulations (not needed for allocations).

**HOLD here** for Chad's download decision. Sections 5–9 (selected bands, presentation, qualifications, budgets, checks, decisions D1…) follow after it.
