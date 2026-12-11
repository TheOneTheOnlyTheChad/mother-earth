# SIGNALS C13: §11 spectrum-reference view: docs-only assessment

**Rev 1, 11 Dec 2026 · Claude. For GPT's review.** (Rev 0.1, earlier the same day, recorded the source and terms check and held at the download announcement; Chad gave the download go and the file was acquired, §4.) Branch `signals-c13-assessment` from main `c1d4fae80f225c52ebaaed1e1e24356335500bdb`. On Chad's go of 11 Dec 2026: "a bounded docs-only assessment on its own branch from current main. Confirm the exact ICASA source and terms first; announce any required download before acquiring it." **Nothing is built, acquired, contacted or deployed by this document.** Reference only: the §11 receiver capture stays cancelled, and receiver metrics, IQ and the waterfall stay out (plan rev 1.47 §2 C13).

**Evidence standard (WORKING-RULES §4, Chad, 11 Dec 2026):** claim strength matches the evidence; every statement on the view is either an allocation fact cited to its table page or a clearly labelled explanation; anything the plan does not say is not said.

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

## 4. Acquisition (done on Chad's go)
- **Chad's go:** 11 Dec 2026, "yeah you can download now i am at the mac".
- **Mac shell attempt** 2026-12-11T02:50:29Z (04:50:29 SAST): refused by the shell's proxy (`curl` error 56, HTTP 403 at CONNECT). Recorded as an access limit of that shell; not retried there.
- **Fetched once in the browser pane** (page context on gov.za), 04:50:45.863–04:50:58.430 SAST: HTTP 200, **5,213,149 B**, `last-modified` 24 Jul 2026 12:10:07 GMT, **sha256 `5cb728bcf75142492188e4914f607768906e5e6ad69f9531e3a123cbe18b0632`, equal to GPT's 6 Dec record.** Saved through Downloads, copied to `~/Documents/Mother Earth/_source-data/signals-c13/` with the hash rechecked, the Downloads duplicate removed. A private `SHA256SUMS` and `FETCH-LOG.md` sit beside it. Nothing committed.
- **Document facts:** 387 pages; produced with "Adobe Acrobat 26 Paper Capture Plug-in" (a scan with an OCR text layer). Page numbering: gazette page = PDF page + 575; the printed table page is the PDF page − 2 (e.g. PDF 145 = printed 143 = gazette 720).
- **Reading method:** `pdftotext -layout` on the Mac (private text, not committed) to locate rows; then the row is read on a rendered page image. Spot-checked so far: PDF pages 95 and 145 (renders at 90 dpi) match the text layer for every value used below. **Every selected row is to be verified on its page image before any build** (check K1).
- ICASA's 67 MB copy and the 2015/2023 regulations were not acquired.

## 5. Proposed band selection (South African column; reference only)
Chosen to answer "where do the things people use and the things Signals shows sit?", with 1090 MHz in context. Twelve rows in five families. Band edges and allocated services are the **South African column** as printed; "typical application" ranges are the plan's own Typical Applications column, shown as a distinct, labelled sub-range, never as the allocation. Row status: **V** = verified on the page image; **T** = read from the text layer, image check pending (K1).

| # | Family | South African allocation row (services as printed) | Typical application shown (plan's wording) | PDF / printed / gazette page | Status |
|---|---|---|---|---|---|
| 1 | Broadcasting | **526.5–1 606.5 kHz**: BROADCASTING | Medium Wave Sound Broadcasting (535.5–1 606.5 kHz) | 43 / 43 / 618 | T (printed page label to confirm) |
| 2 | Broadcasting | **87.5–100 MHz** and **100–108 MHz**: BROADCASTING | FM Sound Broadcasting (87.5–108 MHz) | 94–95 / 92–93 / 669–670 | 100–108 V; 87.5–100 T |
| 3 | Aeronautical | **108–112 MHz**: AERONAUTICAL RADIONAVIGATION; AERONAUTICAL MOBILE (R) (ground-to-air, ground-based transmitters for navigational information) | ILS localiser (108–112 MHz) | 95 / 93 / 670 | V |
| 4 | Aeronautical | **117.975–137 MHz**: AERONAUTICAL MOBILE (R) | Aeronautical mobile communications; aeronautical emergency frequency 121.5 MHz | 96 / 94 / 671 | T |
| 5 | Broadcasting | **470–606 MHz**: BROADCASTING (the ITU column is 470–694 MHz; the SA column splits it; the 606–694 MHz row to be read) | DTT Broadcasting (470–694 MHz) | 131 / 129 / 706 (+ next row) | T |
| 6 | Mobile | **890–942 MHz** and **942–960 MHz**: FIXED; MOBILE except aeronautical mobile | IMT900 (880–915 MHz paired with 925–960 MHz) | 138–139 / 136–137 / 713–714 | T |
| 7 | Aeronautical (1090 context) | **960–1 087.7 MHz** and the following SA rows up to **1 164 MHz** (as reviewed for §11; the 1 087.7–1 093.3 vs 5.328AA 1 092.3 MHz inconsistency carried, neither edge drawn as fact) | SSR / DME; 1090 MHz shown as a marker only, linking to §11 | 140–141 / 138–139 / 715–716 | §11 reviewed (GPT); re-read K1 |
| 8 | Navigation satellites | **1 164–1 215 MHz**: AERONAUTICAL RADIONAVIGATION; RADIONAVIGATION-SATELLITE | Galileo 1 164–1 214 MHz; GLONASS 1 190.3–1 213.8 MHz (as §11) | 141 / 139 / 716 | §11 reviewed; re-read K1 |
| 9 | Science (passive) | **1 400–1 427 MHz**: EARTH EXPLORATION-SATELLITE (passive); RADIO ASTRONOMY; SPACE RESEARCH (passive). Note in the plan: "All emissions are prohibited in this band" | Radio astronomy (Doppler-shifted radiation from hydrogen); passive sensing | 145 / 143 / 720 | V |
| 10 | Navigation satellites | **1 559–1 610 MHz**: AERONAUTICAL RADIONAVIGATION; RADIONAVIGATION-SATELLITE (space-to-Earth) (space-to-space) | GPS 1 563.42–1 587.42 MHz; Galileo 1 559.42–1 591.42 MHz; GLONASS 1 592.9–1 610.5 MHz (spelt "GLONAS" once in the plan) | 150–151 / 148–149 / 725–726 | T |
| 11 | Weather | **1 675–1 690 MHz**: METEOROLOGICAL AIDS; FIXED; METEOROLOGICAL-SATELLITE (space-to-Earth); MOBILE except aeronautical mobile | Radiosonde (1 668–1 700 MHz) | 158 / 156 / 733 | T |
| 12 | Everyday unlicensed | **2 300–2 450 MHz** and **2 450–2 483.5 MHz** (services as printed, to be read) | WLAN, FDDA and model control (2 400–2 483.5 MHz) | 168–169 / 166–167 / 743–744 | T |

**Not selected (and why):** HF broadcasting and amateur bands (many narrow rows; better as a later "HF" extension); maritime VHF (row structure dense around 156–174 MHz); 694–862 MHz mobile (row 6 already represents mobile); everything above 3 GHz (outside the chart range and outside what Signals currently shows). Each could be added later as its own reviewed row.

**Cross-links (labels only, no new data):** row 7 → §11 1090 MHz explanation; row 9 → §12A's MeerKAT 1.28 GHz image, with the qualification that a radio telescope's observing range is not limited to the bands allocated to radio astronomy and the plan's allocation is not what was observed; row 11 → none (§10's GOES X-ray data are not radio and must not be linked to row 11).

## 6. Presentation (proposal)
- **Placement:** inside §11, a second lazy view "Where bands sit (South African allocation plan)", opened by its own button, following the C3/C8 pattern (separate SRI-pinned module, nothing loads before Open).
- **Chart:** one horizontal **logarithmic frequency axis, 0.5 MHz to 3 GHz** (about 3.8 decades), ticks at 1, 10, 100 MHz, 1 GHz, with kHz/MHz/GHz labels. One lane per family (five lanes). Each allocation row is a solid bar from its printed edges; each typical-application range is a thinner outlined bar inside or beside it, labelled "typical application (plan's wording)". 1090 MHz is a vertical marker. Bars narrower than 3 px at 390 px get a minimum visual width with a "drawn wider than its true width" mark in the table.
- **Detail on selection:** band edges exactly as printed, the services in the plan's capitals, footnote numbers listed (not their text), typical-application wording, notes only where the plan states a restriction in plain words (row 9), and the citation "Gazette 55046, PDF p. x / printed p. y / gazette p. z".
- **Table alternative:** the same twelve rows as an HTML table (screen readers and 320 px), identical values from the same data object.
- **Wording (proposed headline):** "Where some radio bands sit in South Africa's frequency plan. These are allocations in the National Radio Frequency Plan 2026, not measurements: they do not show what is transmitted or received here, signal strength or exposure, or who may transmit."

## 7. Qualifications carried on the page and in REGISTER
1. Allocation ≠ use, ≠ measured reception, ≠ exposure, ≠ licence or permission to transmit.
2. South African column shown; it can differ from ITU Region 1 (rows 3 and 5 show splits).
3. Typical applications are the plan's examples, not a complete list and not proof of use.
4. "As published 24 July 2026" (Gazette 55046, Notice 4044); later amendments not checked beyond the two official pages (§2); yearly recheck and before any rebuild.
5. Source inconsistencies recorded, not resolved by us: the interactive page's 55048 label; 1 087.7–1 093.3 vs 1 092.3 MHz (§11); MW allocation 526.5 kHz vs typical application 535.5 kHz (both printed; both shown as printed).
6. The source is a scanned document with an OCR layer; values were read from the page images (K1).
7. Footnote numbers listed without their text; nothing is inferred from a footnote we have not read.

## 8. Budgets (targets, measured at preview)
| Item | Proposed cap |
|---|---|
| New lazy module incl. embedded data (`signals-spectrum.js`) | ≤ 12,000 B |
| First Open of the new view (module only; no other request) | ≤ 14,000 B |
| Static `signals.html` growth (button, container, short intro, Sources entry link) | ≤ 2,500 B |
| `sources.html` growth (one entry: Gazette 55046 citation, terms note, recheck date) | ≤ 1,500 B |
| Open-to-render deadline | 15 s, with the established generation/page-leave pattern; failure shows a message and Retry, no partial chart |
| Network | Only the module; no provider, Pi, OpenSky or hub request; no polling |

The released §11 module (13,199 B) and its caps are untouched.

## 9. Meaningful checks (for the preview; selected, not blanket)
- **K1 Source traceability:** for each row, a page render read by Claude (recorded with page and time) and the values written into an **independent source-pinned constants file** in the test (not imported from the module). GPT is asked to check the rows on the page images independently.
- **K2 Data contract:** the module's rows equal the pinned constants (edges, services, application ranges, page triplets); every row has a citation; no row lacks a status of V at build time.
- **K3 Placement arithmetic:** log-axis x positions computed independently in the test, within 0.5 px at 390 px and 1280 px.
- **K4 Distinction:** allocation bars and application bars have different classes and legends; a deliberate break drawing an application range as an allocation fails.
- **K5 Wording:** the headline qualifications (§6) present verbatim; no words "measured", "received", "signal strength", "exposure", "licensed to" applied to bars.
- **K6 Isolation:** before Open nothing loads; on Open only the pinned module; zero requests to the Pi, OpenSky, the hub or any provider; ionosphere and other sections unaffected (affected shared checks only: `signals-ui`, `signals-nav` for §11).
- **K7 Accessibility and layout:** table alternative equals the chart data; 390 px and 320 px without horizontal overflow of the new view; keyboard focus order.
- **K8 Caps** measured against §8.
- **Deliberate breaks (must fail):** a shifted edge (e.g. 1 400 → 1 401 MHz), a missing citation, an application drawn as allocation, a second network request, the qualification sentence removed.
- **Not run:** broad regression, Animals checks (no shared dependency), phone/Safari/screen-reader (carried V1–V4 limits).

## 10. Decisions for Chad (after GPT's review)
| D | Decision | Recommendation |
|---|---|---|
| D1 | Source | Gazette 55046 (government copy, sha256 `5cb728bc…0632`), table pages cited per row; ICASA interactive plan as navigation only |
| D2 | Band selection | the twelve rows in §5 (or a smaller first set) |
| D3 | Chart range and axis | 0.5 MHz–3 GHz, logarithmic, five family lanes |
| D4 | Allocation vs typical application | both shown, visually distinct, with the plan's wording |
| D5 | Placement | second lazy view inside §11, separate SRI-pinned module |
| D6 | Cross-links | row 7 → §11; row 9 → §12A with the stated qualification; no link from row 11 to §10 |
| D7 | Footnotes | numbers only, no text, unless a footnote is read and needed |
| D8 | Inconsistencies | carried as printed and stated (§7.5); no enquiry |
| D9 | Caps | §8 targets, measured at preview |
| D10 | Recheck cadence | yearly and before any rebuild, with the last-checked date in REGISTER |

**Next:** this rev 1 goes to GPT for review (file path below). Nothing is built until GPT's review, any revision, and Chad's decisions and go.

## 11. Records
- Branch `signals-c13-assessment` (from main `c1d4fae8…`). No served path changed.
- Private source folder: `~/Documents/Mother Earth/_source-data/signals-c13/` (PDF, `SHA256SUMS`, `FETCH-LOG.md`, `nrfp-layout.txt`, `renders/`). Never committed.
