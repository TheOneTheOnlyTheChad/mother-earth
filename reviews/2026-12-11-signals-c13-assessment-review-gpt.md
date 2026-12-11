# SIGNALS C13 — assessment rev 1 review

11 December 2026 · GPT independent reviewer. **Direction and feasibility PASS; assessment REVISE before build (R1–R4 below).** The selected examples can make a useful reference view. Rev 1 is not yet a complete, internally consistent build specification. No acquisition, enquiry, implementation, merge or deployment is authorized by this review.

**Identity.** Reviewed `signals-c13-assessment` at `a50084c97eb5396ff4d77cc5ec443a728cdf0db9`, from main `c1d4fae80f225c52ebaaed1e1e24356335500bdb`. GitHub's read-only API confirms both refs and only one changed path, `docs/concepts/SIGNALS-C13-SPECTRUM-REFERENCE-ASSESSMENT.md`; zero served paths changed. The local assessment matches its remote Git blob `00fc9662b5c7f14afd59f8c7cd74e15ca9a36f16` (17,158 B; SHA256 `d637a02723eb60ea7162789d0ceca1b059daa6c97e1d78209e6246901556b4a2`). The two branch commits are docs only.

**Source and method.** Independently hashed the retained Gazette 55046 PDF: 5,213,149 B, SHA256 `5cb728bcf75142492188e4914f607768906e5e6ad69f9531e3a123cbe18b0632`; native PDFKit confirms 387 pages. Read all 15 supplied page images covering the twelve proposed examples. Used OCR only to locate further pages, then independently rendered and visually read continuation pages 44, 132–134 and 137, definitions 26–27, national footnote page 298, and footnote pages 333 and 335 from the pinned PDF. The evidence ZIP contains my own audit facts, identity and geometry calculations, not the PDF, OCR text or page images. The source remains private on the Mac.

Independently read the official government notice page and its website terms. The notice links the named PDF. The terms support noncommercial informational/reference use; the proposed original facts/table/chart with citation, without reproducing the PDF or website layout, is a reasonable route for this project. Do not describe it as a blanket open licence or a current-law audit. I did not download another source copy, read the entire 387-page plan, inspect all licensing regulations or establish the absence of every later amendment. Keep the dated-reference qualification. Official URLs are listed in the evidence provenance file.

## R1 — finish the source table, including continuations and service status

The proposal calls these twelve allocation rows, but they are twelve examples grouping multiple source rows, application intervals and a point marker. Describe them as twelve reference entries/examples and specify their exact subrows. Several service lists are incomplete, and row 7 is not yet specified. Do not build from placeholders or let “services as printed” imply a complete service list where it is selective.

PDF §2.3.2 (p.27 / printed 27 / gazette 602) states that case distinguishes primary and secondary allocations. Preserve this in explicit fields/labels as well as faithful source wording; do not normalise all service names to capitals. Read the relevant continuations before marking Claude's own K1 checks complete. GPT's audit does not retroactively turn Claude's pending checks into his own completed reads.

| Entry | Independent result and required treatment | PDF pages (gazette pages) |
|---|---|---|
| 1 Medium wave | Allocation 526.5–1606.5 kHz and application 535.5–1606.5 kHz confirmed. Printed p.43 is correct. P.44 completes the row. | 43–44 (618–619) |
| 2 FM | Both SA subrows, 87.5–100 and 100–108 MHz, confirmed; the application spans 87.5–108 MHz. Keep the source split/citations in the data even if the visual groups them. | 94–95 (669–670) |
| 3 ILS | 108–112 MHz confirmed. Retain AERONAUTICAL RADIONAVIGATION and the complete restricted AERONAUTICAL MOBILE (R) ground-to-air/navigational-information qualifier, including associated RX. ILS is a selected application, not the only printed application. | 95 (670) |
| 4 Aviation voice | **Add AERONAUTICAL MOBILE-SATELLITE (R)**, which the assessment omits, alongside AERONAUTICAL MOBILE (R) at 117.975–137 MHz. The 121.5 MHz emergency marker is supported. | 96 (671) |
| 5 DTT | The 470–606 MHz SA row continues with secondary Land mobile. The next subrows are 606–614 and 614–694 MHz; **606–614 also includes primary RADIO ASTRONOMY**. If showing the full 470–694 DTT context, retain these distinctions. Alternatively show a clearly identified partial allocation selection and the separately sourced broader application; do not silently treat the whole interval as one broadcasting-only allocation. | 131–134 (706–709) |
| 6 IMT900 | **Add secondary Radiolocation in 890–942 MHz.** The complete application is two intervals, 880–915 and 925–960 MHz, not one 880–960 span. The application begins below the selected 890 MHz allocation edge; p.137 covers the preceding 862–890 row. NF9 independently lists the paired application. | 137–140 (712–715); NF9 p.298 (876) |
| 7 1090 context | The table has 960–1087.7, 1087.7–1093.3 and 1093.3–1164 MHz SA subrows, with additional satellite service in the middle. Footnote 5.328AA gives 1087.7–1092.3 MHz. **Choose a display policy:** do not promise both exact allocation bars and omission of the disputed edge. My conservative recommendation is a 1090 MHz point/context entry with the disagreement in the detail, omitting a disputed narrow filled bar. Any broad 960–1164 context must be labelled as context, not one uniform complete SA allocation row. | 140–141 (715–716); note p.333 (914) |
| 8 Lower GNSS | 1164–1215 MHz and the Galileo/GLONASS example intervals confirmed. Retain the RADIONAVIGATION-SATELLITE space-to-Earth and space-to-space qualifiers. | 141 (716) |
| 9 Passive science | 1400–1427 MHz and all three listed services confirmed. The table and footnote 5.340 support the stated emissions prohibition, attributed to this dated plan. | 145 (720); note p.335 (916) |
| 10 Upper GNSS | 1559–1610 MHz and the stated example ranges confirmed. **GLONASS extends to 1610.5 MHz**, beyond this allocation row; the next row also lists the application. Preserve that application extent separately, rather than clipping it. Retain the satellite direction qualifiers. | 150–151 (725–726) |
| 11 Radiosondes | The selected allocation and four services at 1675–1690 MHz are supported. The application is 1668–1700 MHz, spanning adjacent allocation rows; preserve the two meanings and intervals. | 158 (733) |
| 12 Short-range applications | Complete the service lists: 2300–2450 MHz has primary FIXED/MOBILE and secondary Amateur, Radiolocation and Amateur-satellite; 2450–2483.5 MHz has primary FIXED/MOBILE and secondary Radiolocation. The selected WLAN application spans 2400–2483.5 MHz. | 168–169 (743–744) |

Acceptance for rev 2: a completed literal data specification, with units, subrows, primary/secondary status, direction/use qualifiers, selected application segments and explicit page citations. An integer-Hz internal representation is recommended. The independent test fixture must be authored from these source facts, not generated by importing/copying the module's data. Add controls for an omitted service/status, missing subrow and a merged IMT900 application gap, beyond the proposed shifted-edge control.

## R2 — correct the interpretation, footnote policy and links

- The medium-wave lower-edge difference is **not a demonstrated inconsistency**: the application lies inside the wider allocation. P.27 explicitly explains that applications can cover only part of, or span more than one, allocation band. Present these distinct ranges normally. The GLONASS and radiosonde extents are further reasons to keep allocation and application geometry independent, rather than treating every mismatch as a source error.
- Replace the family label **“Everyday unlicensed”** with a neutral label such as “Short-range applications”. This assessment did not read the licence-exemption regulations and their conditions. A general “not permission to transmit” caption does not support a specific exemption label elsewhere. Use the plan's WLAN wording; do not label the whole 2300–2483.5 allocation as Wi-Fi.
- D7 needs a selective, material-footnote rule: IDs can be listed without reproducing all text, but read and retain a short sourced qualification wherever a note affects a selected claim. At minimum the 1090 disagreement and the passive-band prohibition depend on 5.328AA and 5.340, which I have now read visually; NF9 supports the IMT900 pair. Preserve applicability, not just an unordered list of numbers. This does not require interpreting every regulation or copying the whole footnote appendix.
- The table names seven family labels while the design says five lanes. Fix the mapping explicitly. Suggested five families: broadcasting; aviation/navigation; mobile/short-range; passive science; weather. These are editorial groupings, not additional ICASA classifications.
- The MeerKAT link must say the released view is a **full-band continuum image at nominal reference frequency 1.284 GHz**, from L-band observations with receiver span 856–1712 MHz. A 1400–1427 allocation bar must not imply this is an image of that band or a hydrogen-line spectrum. These existing image facts were checked in the released page; no new telescope claim is needed.
- Preserve the actual 55048-vs-55046 interactive-label discrepancy and the 1090 table/footnote disagreement as unresolved source differences. No enquiry is needed for this bounded view.
- Use literal per-page triplets. The assessment's global offset rules are not universal: PDF43/printed43/gazette618; PDF145/printed143/gazette720; PDF333/printed333/gazette914. Do not derive citations using one fixed offset.

## R3 — keep frequency geometry honest and selection usable

A 3 px minimum filled allocation width is a substantial distortion on this axis. At a 300 px plot width, independently calculated true widths are about 1.254 px for 108–112 MHz, 0.659 px for 1400–1427 MHz, 0.307 px for 1675–1690 MHz and 0.452 px for 606–614 MHz. The proposed minimum makes the radiosonde interval nearly ten times wider. A note only in the table is insufficient for a chart whose purpose is locating real band edges.

Keep the data geometry at the true logarithmic positions. Use separate minimum-size interaction targets, plus a clearly identified narrow-band tick/symbol where necessary; any not-to-scale symbol is identified beside the chart and in its legend. Do not let interaction bounds become represented frequency bounds. Specify how overlapping targets can be reached on a phone and keyboard, with a complete textual selector/table as an alternative.

Application ranges must be independently positioned and can cross allocation-row boundaries. They must not be clipped to a parent allocation, stretched to match it, or filled across the 915–925 MHz IMT900 gap. Define this in the data model and K3/K4, and test it deliberately. At preview, prove every entry and subrange can be selected at 320/390 px and desktop sizes, with readable selected details. DOM/keyboard checks are not a claim of physical-phone or VoiceOver coverage.

## R4 — specify the host/module lifecycle and affected checks before build

The proposed single deadline and generation pattern is a good starting point, but the acceptance contract is incomplete. Rev 2 should define:

1. One 15 s deadline from before the module request through initial construction/reveal; pre-reveal expiry checks; a fresh generation for Retry. Network/SRI failure, drawing/construction exception and expiry withdraw incomplete content and restore an actionable status/button. Retired or late work cannot reveal itself.
2. Explicit page/section-leave and view-switch behavior in both directions, including leaving during load, returning, and an already-loaded existing radio view. The released module exposes `open` but no public cancel API. Choose and disclose a bounded policy for its in-flight work; do not manufacture a global pagehide event to stop just that view. Verify the original view remains usable after a round trip.
3. A unique reserved C13 DOM/CSS/global prefix, with duplicate-ID checks across the whole page after both views are opened, and scoped selectors. The C8/solar collision makes this a demonstrated shared dependency.
4. The 1090 link must actually reveal/focus the original explanation when needed; an anchor to the same section alone may leave the explanation hidden. The MeerKAT link must navigate normally and retire C13 work as specified.
5. The existing **`phase1/signals-radio-ui.test.cjs`** is an affected suite and must be included, alongside the current page-shell/navigation checks. Cover cross-view round trips, global IDs and another released section where host naming/lifecycle is shared. This remains targeted testing, not a mandate for unrelated broad suites.
6. Add meaningful negative controls for SRI refusal, stale completion after leave, retry, construction failure, deadline crossed during construction/reveal, duplicate IDs and a broken original-view round trip. Each mutation must demonstrably apply and fail its intended check.
7. Freeze the C13 budget/preservation base at the named integration main. Preserve released radio bytes and unrelated loader messages unless a separately reviewed change is justified. Keep historical feature-growth gates on their immutable reviewed pairs instead of silently raising old caps when this page gains C13. Keep the private PDF, OCR and page images outside Git and the served manifest; publish only the intended reference facts, source pin/citation and own code.

No functional suites or build were run by GPT: this is an assessment review, source audit and independent geometry check.

## D1–D10 recommendations for Chad, conditional on rev 2 passing

| D | Recommendation |
|---|---|
| D1 Source | Accept the pinned government Gazette 55046 copy and own fact summary. Interactive plan is navigation only; retain the dated-source and limited-supersession-check qualification. |
| D2 Selection | Keep the twelve useful reference examples with R1's complete subrow data. Treat 1090 as a point/context entry for this slice unless a clear, qualified alternative is reviewed. No need to add HF or maritime scope. |
| D3 Axis/lanes | Accept 0.5 MHz–3 GHz on a logarithmic axis, with an explicit five-family mapping and R3's honest narrow-band representation/access. |
| D4 Two concepts | Accept allocation plus selected application ranges, visually and textually distinct, with independent edges and segmented pairs. |
| D5 Placement | Accept a separate lazy SRI-pinned module/view in §11; satisfy R4 and preserve the released radio view. |
| D6 Links | Accept the 1090 explanation link with working view/focus behavior, and MeerKAT with the explicit continuum/reference-frequency qualification. No GOES/weather-radio link. |
| D7 Footnotes | Revise to read and summarise only the material qualifying notes; retain other IDs with an explicit incomplete-regulatory-summary limitation. |
| D8 Differences | Carry the real interactive-label and 1090 differences; present MW allocation/application limits as distinct concepts, not a demonstrated error. No enquiry. |
| D9 Caps | Accept as preview targets: module 12,000 B; module-only first use 14,000 B; signals.html +2,500 B; sources.html +1,500 B; one 15 s deadline. Measure; do not remove necessary qualifications to force a pass or silently increase a cap. |
| D10 Recheck | Accept yearly and before rebuild, last-checked date in REGISTER, and a dated published-plan label rather than a promise of complete current operating/transmission rules. |

These are GPT recommendations, not Chad's decisions or a build go. Claude should revise the assessment and source audit first, return it for a focused R1–R4 recheck, then obtain Chad's decisions and bounded preview go. Production remains a separate exact-candidate approval.
