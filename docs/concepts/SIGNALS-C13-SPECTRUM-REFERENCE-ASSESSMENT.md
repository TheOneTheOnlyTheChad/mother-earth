# SIGNALS C13: §11 spectrum-reference view: docs-only assessment

**Rev 2, 11 Dec 2026 · Claude. For GPT's focused recheck of R1–R4.** Branch `signals-c13-assessment`, from main `c1d4fae80f225c52ebaaed1e1e24356335500bdb`. **Nothing is built, acquired, contacted or deployed by this document.** Reference only: the §11 receiver capture stays cancelled; receiver metrics, IQ and the waterfall stay out (plan rev 1.47 §2 C13).

- **Rev history:** rev 0.1 (source and terms, held at the download announcement); rev 1 (`a50084c`, first full proposal); **rev 2** answers GPT's review `reviews/2026-12-11-signals-c13-assessment-review-gpt.md` (sha256 `0b7a5c97…6cd9`; evidence zip `b01c54d7…d7e0`, both filed unchanged and equal to GPT's originals). GPT's verdict: direction and feasibility PASS; REVISE R1–R4 before build.
- **Evidence standard (WORKING-RULES §4, Chad, 11 Dec 2026):** claim strength matches the evidence. Every statement on the view is either a fact read from a cited table page or a clearly labelled explanation; what the plan does not say is not said.
- **The literal data specification** is `docs/concepts/SIGNALS-C13-DATA-SPEC-REV2.json` (12 entries, 20 source rows, 21 application segments, integer Hz, per-page triplets). It is the authority for this rev; §5 summarises it.

## 1. What C13 is (plan rev 1.47 §2 C13, unchanged)
- **Experience:** where some communication, navigation and science bands sit, with 1090 MHz in context.
- **Deliverable:** a labelled reference chart of selected South African allocations from the National Radio Frequency Plan 2026. An allocation is shown as an allocation: not measured reception, not exposure, not permission to transmit.
- **Acceptance:** every value traceable to its table page; no receiver data.

## 2. Source confirmation (browser pane, 11 Dec 2026, about 04:30–04:48 SAST; reads only)
| Item | Finding |
|---|---|
| **Authoritative document** | National Radio Frequency Plan 2026, ICASA Notice 4044 of 2026, **Government Gazette 55046**, 24 July 2026: https://www.gov.za/sites/default/files/gcis_document/202607/55046gen4044.pdf |
| Its current state | HEAD 200, 5,213,149 B, `last-modified` 24 Jul 2026 12:10:07 GMT. |
| Government notice page | https://www.gov.za/documents/notices/electronic-communications-act-national-radio-frequency-plan-2026-24-jul-2026 lists that one PDF. |
| ICASA's own copy | https://www.icasa.org.za/legislation-and-regulations/national-radio-frequency-plan-2026 : 67,068,226 B, `last-modified` 24 Jul 2026 13:35:57 GMT. Not acquired. |
| ICASA interactive plan | https://app3.icasa.org.za/ : 611 bands; its heading reads "Government Gazette Number **55048**" and it links the **55046** PDF. Navigation aid only. |
| Supersession | No later plan, amendment or correction seen on the ICASA page or the government notice page. This is "none seen on those two pages", not a full gazette search. |

## 3. Terms
- **gov.za terms of use** (https://www.gov.za/terms-and-conditions-use-0): content may be viewed, copied, downloaded to a local drive, printed and distributed "only for non-commercial informational or reference purposes"; commercial use needs GCIS's written permission; framing prohibited without approval. Mother Earth is non-commercial; this is a reference use.
- **ICASA website footer:** "All Rights Reserved"; no separate website terms page found.
- **Copyright Act s 12(8)(a)** (official texts): carried as GPT's §11 reading of a historical consolidated text, **not a current-law audit and not a blanket open licence**.
- **Route:** our own table and chart of official allocation facts (edges, services and status, short application wording), each cited to its table page. No reproduction of the plan's layout, the website's design or the interactive database. The PDF, its text layer and page images stay private on the Mac, outside Git and the served manifest. No enquiry.

## 4. Acquisition (done on Chad's go, 11 Dec 2026)
- Mac shell attempt 04:50:29 SAST refused by the shell's proxy (`curl` 56, HTTP 403 at CONNECT): an access limit of that shell, not retried there.
- Fetched once in the browser pane, 04:50:45.863–04:50:58.430 SAST: HTTP 200, **5,213,149 B, sha256 `5cb728bcf75142492188e4914f607768906e5e6ad69f9531e3a123cbe18b0632`**, equal to GPT's 6 Dec record and to GPT's independent hash of the retained copy (review, 11 Dec). Kept in `~/Documents/Mother Earth/_source-data/signals-c13/` with `SHA256SUMS` and `FETCH-LOG.md`. Downloads duplicate removed.
- **Document facts:** 387 pages, a scan with an OCR text layer ("Adobe Acrobat 26 Paper Capture Plug-in"). **Page citations are literal per-page triplets (PDF / printed / gazette).** There is no fixed offset: e.g. 43/43/618, 145/143/720, 298/297/876, 333/333/914 (rev 1's offset rules are withdrawn).

### 4.1 Claude's own source-image check (K1), completed
- **Method:** each cited page rendered from the pinned PDF at 110 dpi on the Mac (`pdftoppm`), cropped, and **read visually by Claude** (not from OCR text), 11 Dec 2026, **05:07–05:12 SAST**. The OCR text was used only to find pages.
- **Pages read:** 27 (status rule), 43, 44, 94, 95, 96, 131, 132, 133, 134, 137, 138, 139, 140, 141, 145, 150, 151, 158, 168, 169, 298 (NF9), 333 (5.327A–5.328B, incl. 5.328AA), 335 (5.340). Page 26 rendered, not needed.
- **Result:** every edge, service, status (case), qualifier, footnote ID, application range and page triplet in the data specification was taken from these reads. All of GPT's R1 findings were confirmed on the images (E4 satellite service; E5 continuation and 606–614 MHz RADIO ASTRONOMY; E6 secondary Radiolocation and the split application; E7 three subrows; E10 GLONASS to 1 610.5 MHz; E11 application across adjacent rows; E12 complete service lists). **Additional findings from Claude's reads:** E6's rows also list GSM-R and RMR/FRMCS applications (not selected); the 862–890 MHz row is added as a source subrow because the selected IMT900 uplink application begins there (880 MHz); E7's 1 087.7–1 093.3 MHz row continues on p.141 with AERONAUTICAL RADIONAVIGATION 5.328; the plan's hydrogen-line application text has no closing parenthesis ("Doppler shifted radiation from hydrogen") and is kept as printed. The private read log is in the source folder. GPT's audit is GPT's own and is not counted as Claude's.

## 5. The selection: twelve reference entries (R1)
These are **twelve editorial reference entries**, not twelve allocation rows. Each groups one or more **source rows** (South African column, edges as printed), lists **all services printed in those rows with their status** (UPPER-CASE primary, lower-case secondary, PDF p.27 §2.3.2), and adds **selected application segments** from the Typical Applications column (selected, not exhaustive). Footnote IDs are carried per row or per service exactly where printed. (P) primary, (S) secondary.

| Entry | Source rows (SA column) | Services, status as printed | Selected applications (plan's wording; independent geometry) | Pages (PDF/printed/gazette) |
|---|---|---|---|---|
| **E1** Medium-wave broadcasting | 526.5–1 606.5 kHz | BROADCASTING (P) | Medium Wave Sound Broadcasting 535.5–1 606.5 kHz | 43/43/618; 44/44/619 |
| **E2** FM broadcasting | 87.5–100; 100–108 MHz | BROADCASTING (P) in both | FM Sound Broadcasting 87.5–108 MHz | 94/92/669; 95/93/670 |
| **E3** ILS localiser | 108–112 MHz | AERONAUTICAL RADIONAVIGATION (P); AERONAUTICAL MOBILE (R) (P) "(ground to air) (ground-based TX and associated RX for navigational information for navigational functions)"; row fn 5.197A | ILS localiser 108–112 MHz; note "in the band 108-112 MHz AM(R)S limited to ground-based transmitters" | 95/93/670 |
| **E4** Aircraft voice radio | 117.975–137 MHz | AERONAUTICAL MOBILE (R) (P); **AERONAUTICAL MOBILE-SATELLITE (R) (P)**; fn 5.198A 5.198B 5.111 5.200 5.201 | Aeronautical mobile communications 117.975–121.450 and 121.550–137.000 MHz; emergency frequency 121.5 MHz (point) | 96/94/671 |
| **E5** Digital terrestrial TV | 470–606; 606–614; 614–694 MHz | BROADCASTING (P) and Land mobile (S) in all three; **RADIO ASTRONOMY (P) in 606–614**; fn 5.149 5.296 5.304 5.306 each | DTT Broadcasting 470–694 MHz; Radio Astronomy 606–614 MHz | 131/129/706; 132/130/707; 133/131/708; 134/132/709 |
| **E6** 900 MHz mobile (IMT900) | 862–890; 890–942; 942–960 MHz | FIXED (P); MOBILE except aeronautical mobile (P) [5.312B 5.317A NF9 NF10; in 942–960: 5.312B 5.317A NF9]; **Radiolocation (S) in 890–942** | IMT900 MTX 880–915 MHz and IMT900 BTX 925–960 MHz: **two segments, 915–925 MHz gap**; NF9 table "880- 915 MHz // 925-960 MHz" | 137/135/712; 138/136/713; 139/137/714; 140/138/715; NF9 298/297/876 |
| **E7** 1090 MHz context | 960–1 087.7; 1 087.7–1 093.3; 1 093.3–1 164 MHz | AERONAUTICAL MOBILE (R) 5.327A and AERONAUTICAL RADIONAVIGATION 5.328 (P) in all three; plus AERONAUTICAL MOBILE-SATELLITE (R) (Earth-to-space) (P) in 1 087.7–1 093.3 | Text only: DME / SSR (airborne aids); "Space station reception of ADS-B emissions from aircraft transmitters". **Display: a 1090 MHz point marker** (the frequency comes from §11's sources, not the plan). Note 5.328AA (ITU column, p.141; text p.333) gives 1 087.7–1 092.3 MHz: an unresolved difference with the table's 1 093.3 MHz; **no bar is drawn for E7's rows** | 140/138/715; 141/139/716; 333/333/914 |
| **E8** Satellite navigation, lower | 1 164–1 215 MHz | AERONAUTICAL RADIONAVIGATION 5.328 (P); RADIONAVIGATION-SATELLITE (space-to-Earth) (space-to-space) (P); row fn 5.328A | Galileo 1 164–1 214 MHz; GLONASS 1 190.3–1 213.8 MHz | 141/139/716 |
| **E9** Hydrogen line, passive | 1 400–1 427 MHz | EARTH EXPLORATION-SATELLITE (passive) (P); RADIO ASTRONOMY (P); SPACE RESEARCH (passive) (P); fn 5.340 5.341 | Text only: radio astronomy (hydrogen); passive sensing. Note "All emissions are prohibited in this band" (table) and 5.340 (lists 1 400–1 427 MHz), attributed to this dated plan | 145/143/720; 335/335/916 |
| **E10** Satellite navigation, GPS L1 band | 1 559–1 610 MHz | AERONAUTICAL RADIONAVIGATION (P); RADIONAVIGATION-SATELLITE (space-to-Earth) (space-to-space) 5.208B 5.328B 5.329A (P); fn 5.341 | GPS 1 563.42–1 587.42; Galileo 1 559.42–1 591.42; GLONASS 1 592.9–**1 610.5** MHz (printed "GLONAS"; unclipped, crossing into the 1 610–1 610.6 MHz row) | 150/148/725; 151/149/726 |
| **E11** Radiosondes | 1 675–1 690 MHz | METEOROLOGICAL AIDS; FIXED; METEOROLOGICAL-SATELLITE (space-to-Earth); MOBILE except aeronautical mobile (all P); fn 5.341 | Radiosonde 1 668–1 700 MHz (spans the adjacent rows; shown unclipped) | 158/156/733 |
| **E12** 2.4 GHz short-range | 2 300–2 450; 2 450–2 483.5 MHz | 2 300–2 450: FIXED (P); MOBILE 5.384A NF9 (P); Amateur, Radiolocation, Amateur-satellite (S); fn 5.150 5.282. 2 450–2 483.5: FIXED (P); MOBILE (P); Radiolocation (S); fn 5.150 | "WLAN, FDDA and model ctrl." 2 400–2 483.5 MHz only (the allocation is not labelled Wi-Fi) | 168/166/743; 169/167/744 |

**Data model (R1/R3).** Allocation rows and application segments are **independent geometry**: an application keeps its printed edges even where it starts inside, crosses or extends past the selected rows (E1, E6, E10, E11), and a multi-segment application is never filled across its gap (E6). Primary/secondary is an explicit `status` field, **and** the source wording is kept as printed (not normalised to capitals). Qualifiers (direction, passive, use restriction) are separate fields. "text-only" applications have no drawn segment. Integer Hz throughout.

**Not selected:** HF and maritime VHF; 694–862 MHz mobile; anything above 3 GHz; other applications printed in the selected rows (e.g. GSM-R, RMR/FRMCS, PMSE, TV white spaces, IMT TDD). Unselected is not declared absent.

## 6. Interpretation, footnotes and links (R2)
- **Allocation and application are different concepts.** The plan says the Typical Applications column gives a frequency range when a use covers more than one band or only part of one (p.27 §2.3.3). So E1's 535.5 kHz application edge inside the 526.5 kHz allocation, E10's GLONASS extent and E11's radiosonde extent are **presented normally, not as source errors**.
- **Unresolved source differences carried (no enquiry):** the interactive page's 55048 label vs the 55046 document; E7's table row 1 087.7–1 093.3 MHz vs footnote 5.328AA's 1 087.7–1 092.3 MHz.
- **Families (editorial groupings, not ICASA classes), five lanes:** Broadcasting (E1, E2, E5); Aviation and navigation (E3, E4, E7, E8, E10); Mobile and short-range (E6, E12); Passive science (E9); Weather (E11). "Everyday unlicensed" is withdrawn; licence-exemption regulations were not read and no exemption is claimed.
- **Footnote rule (D7 revised):** footnote IDs are listed exactly where printed. A footnote's text is read and summarised (short, sourced, applicability stated) **only where it qualifies a selected claim**: 5.328AA (E7 difference) and 5.340 (E9 prohibition), with NF9 (E6 pairing). All other IDs are listed without text, under a visible limitation: "Footnotes are listed by number; their text and other regulations are not summarised here, so this is not a complete regulatory statement."
- **Links:** E7 → §11's "Where 1090 MHz sits" table (`#ra-band`), opened and focused (§8.4). E9 → §12A with this wording: "§12A's MeerKAT picture is a full-band continuum image at nominal reference frequency 1.284 GHz, from L-band observations (receiver span 856–1712 MHz). It is not an image of the 1 400–1 427 MHz band, and not a hydrogen-line spectrum." No link from E11 to §10.

## 7. Geometry and selection (R3)
- **True positions only.** Every drawn allocation and application segment sits at its true logarithmic position and width, 0.5 MHz–3 GHz. **No minimum filled width.** At a 300 px plot, true widths include 1.254 px (108–112), 0.659 px (1 400–1 427), 0.452 px (606–614), 0.307 px (1 675–1 690) and 0.177 px (1 087.7–1 093.3, not drawn); these agree with GPT's independent geometry.
- **Narrow-band symbol.** Where a row is under 2 px wide at the current width, a small caret is drawn **above** the lane at the row's centre, in a separate layer, and the legend says "▾ marks a band narrower than this mark; the band itself is drawn at its true width". The caret never changes a bar's edges.
- **Interaction is separate from geometry.** Each entry has a hit target of at least 24 × 24 CSS px in an overlay layer; hit bounds are never used as frequencies. Where targets overlap at narrow widths (e.g. E7–E8, E9–E10–E11), a tap opens a small chooser listing the entries under the finger. **A complete entry list** (12 buttons in frequency order, keyboard reachable; arrow keys move, Enter selects) sits under the chart and is the guaranteed route on phone and keyboard; the **table alternative** lists every source row and application segment with the same values.
- **Selected detail panel:** entry name, every source row (edges as printed, services with status and qualifiers, footnote IDs), application segments, material notes, page triplets.
- **Proof at preview:** every entry and segment selectable and readable at 320 px, 390 px and 1280 px (DOM/keyboard checks; not a claim of physical-phone or VoiceOver coverage, which stay V1–V4).

## 8. Host and module lifecycle (R4)
1. **Separate loader and module.** New static block in §11: button `#bp-open`, status `#bp-status`, view `#bp-view`, with its own inline loader in the same pattern as the §11 radio loader; module `signals-bandplan.js` (SRI-pinned, cache-busted), global **`window.__sgBandPlan`** (frozen, `open(t0)` only). **Reserved prefix `bp-`** for IDs, classes and CSS (checked unused in all served HTML and JS at `a50084c`). All CSS scoped under `#bp-view`.
2. **One 15 s deadline** from the click (before the script request) through construction and reveal; expiry is checked again immediately before reveal. Network failure, SRI refusal, missing global, construction exception or expiry: incomplete content is withdrawn, the status says what failed, and the button becomes "Try again" (a fresh generation). A retired or late completion can never reveal itself (a generation check after every await).
3. **Coexistence, not switching.** The C13 view and the released radio diagrams are **independent**: either, both or neither may be open; neither loader calls the other's module; C13 does not need, and does not add, a cancel API to `__sgRadio`. **Leave policy:** C13 handles its own `pagehide` (retire, clear, reset its own button and status), as the radio module does; it never dispatches page events. On `pageshow` with `persisted`, a C13 load that was in flight is shown as stopped, with Retry. Round trips proven at preview: open radio → open C13 → leave → return → both usable; open C13 during the radio "Drawing…" state and the reverse; leave during a C13 load.
4. **Links that work:** the E7 link opens `#ra-band` (sets `open`), scrolls it into view and moves focus to its summary. The E9 link is an ordinary in-page link to `#radioastro`; once revealed, C13 has no in-flight work, so following it needs no retire.
5. **Affected checks (selected, not blanket):** a new `phase1/signals-bandplan-ui.test.cjs`; the existing **`phase1/signals-radio-ui.test.cjs`** (released radio view unchanged and usable after round trips); `signals-ui` and `signals-nav` (page shell and section navigation); a whole-page duplicate-ID check after **both** §11 views are open, and after also opening the §12A, §4 (C8) and §10 (solar) views, where IDs and lifecycle are shared. No unrelated suites.
6. **Negative controls (each must apply and fail its check):** SRI refusal; network error; stale completion after leave; Retry after failure produces one view; construction exception; deadline crossed during construction or reveal; duplicate ID; broken radio round trip; a shifted edge (1 400 → 1 401 MHz); an omitted service; a wrong status (Land mobile as primary); a missing subrow (606–614 MHz); a merged IMT900 application (gap filled); an application clipped to its row (GLONASS at 1 610 MHz); a minimum-width bar replacing a true-width bar; a missing citation; the qualification sentence removed; a second network request.
7. **Bases and preservation:** budgets and preservation are measured against the named integration main at build time (currently `c1d4fae`). Released radio bytes (`signals-radio.js`) and unrelated loader messages stay unchanged. The radio suite's static-growth check (0b, which measures against `origin/main`) is **frozen to its reviewed pair** (§11 candidate `b232e15f` against base `fdf63f67`, the first parent of merge `16b50a0`, to be confirmed against the §11 RC record) in `phase1/signals/historical-gates.cjs`, rather than raised or left to measure C13's growth. Historical gates keep their immutable pairs. The private PDF, OCR text and page images stay outside Git and the served manifest; only reference facts, the source pin and citations, and our own code are published.

## 9. Page wording and qualifications
- **Headline:** "Where some radio bands sit in South Africa's frequency plan. These are allocations in the National Radio Frequency Plan 2026 (Government Gazette 55046, 24 July 2026), not measurements: they do not show what is transmitted or received here, signal strength or exposure, or who may transmit."
- **Carried qualifications:** allocation ≠ use, reception, exposure or permission; UPPER-CASE primary / lower-case secondary, as in the plan; the South African column, which can differ from ITU Region 1; applications are the plan's selected examples, not proof of use; the dated plan as published, with only a limited supersession check; the footnote limitation (§6); the source differences (§6); values read from page images of a scanned document; 1090 MHz comes from §11's sources, not from the plan.

## 10. Budgets (preview targets; measured, never met by cutting qualifications)
| Item | Cap |
|---|---|
| `signals-bandplan.js` incl. embedded data | ≤ 12,000 B |
| First Open (module only; no other request) | ≤ 14,000 B |
| Static `signals.html` growth | ≤ 2,500 B |
| `sources.html` growth (one entry) | ≤ 1,500 B |
| Deadline | one 15 s deadline (§8.2) |
| Network | module only; no provider, Pi, OpenSky or hub request; no polling |

If a cap cannot be met with the required content, the preview reports the measured figure for Chad's decision; no cap is silently raised.

## 11. Checks (K-list)
- **K1 Source traceability:** done by Claude for this rev (§4.1). At build, the test holds an **independent fixture authored by hand from §5 and the data specification**, not imported or copied from the module. GPT is asked to recheck rows on the page images.
- **K2 Data contract:** module data equals the fixture field by field (edges in Hz, services, status, qualifiers, footnote IDs, applications and segments, page triplets).
- **K3 Geometry:** an independent log-axis computation; every drawn edge within 0.5 px at 320, 390 and 1280 px; widths equal true widths (no minimum); applications positioned independently of rows; E6's gap present.
- **K4 Distinction:** allocation and application have different classes, legends and text; status shown; E7 drawn as a point only.
- **K5 Wording:** headline and limitations present verbatim; no "measured", "received", "signal strength", "exposure", "licensed" or "Wi-Fi band" applied to allocations.
- **K6 Isolation and lifecycle:** §8.
- **K7 Access and layout:** the entry list, chooser and table reach all 12 entries and every segment; no horizontal overflow of `#bp-view` at 320/390 px; focus order.
- **K8 Caps:** §10.
- **Controls:** §8.6.
- **Not run:** broad regression, Animals checks, phone/Safari/VoiceOver (V1–V4 carried).

## 12. Decisions for Chad (after GPT's recheck)
| D | Decision | Recommendation (with GPT's) |
|---|---|---|
| D1 | Source | Gazette 55046 government copy, sha256 `5cb728bc…0632`, own fact summary; the interactive plan for navigation only; dated, limited supersession check |
| D2 | Selection | the twelve entries of §5; E7 as a 1090 MHz point/context entry |
| D3 | Axis and lanes | 0.5 MHz–3 GHz log axis; five editorial family lanes; true geometry with the narrow-band caret (§7) |
| D4 | Two concepts | allocation rows and selected applications, distinct, with independent edges and segmented pairs |
| D5 | Placement | a separate lazy SRI-pinned module and view in §11, coexisting with the radio diagrams (§8) |
| D6 | Links | E7 → §11 table (opened and focused); E9 → §12A with the continuum wording; no §10 link |
| D7 | Footnotes | IDs as printed; read and summarise only 5.328AA, 5.340 and NF9; a visible limitation for the rest |
| D8 | Differences | carry 55048/55046 and the 1 092.3/1 093.3 MHz difference; present allocation and application edges as distinct concepts |
| D9 | Caps | §10 as preview targets |
| D10 | Recheck | yearly and before any rebuild; last-checked date in REGISTER; "as published 24 July 2026" label |

**Next:** GPT's focused recheck of R1–R4. Then Chad's decisions and a bounded preview go. Nothing is built before that.

## 13. Records
- Branch `signals-c13-assessment`; changed paths are docs only (this file, the data specification, GPT's filed review and evidence). No served path changed.
- Private: `~/Documents/Mother Earth/_source-data/signals-c13/` (PDF, `SHA256SUMS`, `FETCH-LOG.md`, `nrfp-layout.txt`, `renders/`, `K1-READ-LOG.md`). Never committed.
