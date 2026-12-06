# Mother Earth — SIGNALS §11 assessment rev 2 review

6 December 2026 · GPT independent reviewer · source checks completed about 14:36 SAST.

**Verdict: REVISE before preview. The reference-only first slice is appropriate and feasible. R1–R4 below are bounded assessment corrections, not a request for receiver collection, new infrastructure or provider correspondence.** Chad decides D1–D10 and gives any subsequent preview go. No production approval is proposed.

## 1. Identity, scope and review limits

- Reviewed the requested Mac packet directly: **20,904 B**, SHA256 **`9f3c7fa68ce3406247466820da86055d72da3bcb6aa405f683dd92a51dfb93bc`**.
- Independently read remote refs: `signals-radio-assess` = **`6d37817fdc140b3c04784fef6fb5dddd32c1fd2a`**; main = **`fdf63f675af229d802c5747f4c75aecc8c7d7739`**. The assessment Git blob is `5260d87a4004799d5f728fdce1e07d6d04287940`; the Mac packet matches it exactly.
- The head's actual parent is `edab26581140d9c26b5bd1a51a0a33b2303b0e16`. The branch changes only the assessment and STATUS against main. Read the branch STATUS through Git: the general Mac STATUS mirror still contains main's earlier close-out, so that copy was not used as the branch's newest entry.
- Five relevant file/blob comparisons pass, including the master spec, scope/sequence and in-force manifest. No served file changes are proposed or present in this assessment branch.
- Reuse and attribute **Claude's** orientation/live check: manifest/verifier pins checked first, manifest_ok true and 154/154 at **10:11:55–10:12:55 SAST**; ionosphere absent/404; hub 0.6.25. GPT did not repeat a live smoke or hub check.
- No Pi access, capture, receiver-data retention, collector change, feature build, deployment, account or correspondence occurred in this review. The cancelled capture remains cancelled; travel infrastructure remains deferred.

## 2. Required revisions

### R1 — Scope the field layout to DF17

**Where:** §2.3, F3 and the corresponding static table/test expectations.

The five-block layout with **CA = capability** and **ICAO aircraft address** is a DF17 teaching layout. The assessment also puts DF18 in its DF row, which makes those labels look applicable to DF18. In the pinned decoder, DF18 bits 6–8 are **CF, a control field**, and the meaning of the following address depends on CF; it is not always an ICAO aircraft address. Verified directly in `mode_s.c`, capability/control handling around lines 623–661 and `decodeExtendedSquitter` around lines 1454–1507. [S4]

**Smallest correction:** title the table and F3 **“One DF17 ADS-B extended-squitter frame”**. Keep widths 5/3/24/56/24, the nested type-code position and no message/address values. Mention DF18 only in a short note that it has different control/address semantics and is outside the illustrated layout. No second layout is necessary.

### R2 — Make F5 a scoped error-check explanation, with a conditional position branch

**Where:** §2.5, F5, its static explanation and checks.

The generator and default correction setting are correct, but the explanation needs these distinctions:

1. Call the common trailing field **24-bit CRC-based parity** when discussing Mode S generally. A raw zero-remainder test is not the universal acceptance rule for address/data-overlaid formats. Scope F5's zero-remainder branch to the DF17 example. [S3, S4]
2. Say **“CRC check passed”**, rather than implying zero remainder proves unchanged data or completes every decoder check. CRC detects many error patterns; some different bit patterns have the same remainder. An independent internal check demonstrates this.
3. The pinned readsb default **attempts one-bit repair**. Keep the verified rule: if a correction changes address bits, the corrected address must already pass the decoder's known-address filter. Do not imply every damaged message can be repaired. That actual branch is confirmed in `mode_s.c` lines 539–569. [S4]
4. After an accepted message, **inspect its message type**. Only position reports enter CPR position decoding, which also needs suitable pairing/reference and validity checks. Identification, velocity and status messages do not each yield a position. The assessment currently draws an unconditional “then position decoding” path.
5. Replace the unsupported prevalence claim “most candidates are noise or overlapping signals” with the supported possibility: noise or overlapping transmissions **can** produce unusable candidates. This slice has no measured candidate population.

The PPM rule can remain a conceptual explanation. Do not present it as the literal implementation of readsb's sample comparisons: the 2.4 MS/s demodulator uses phase-dependent weighted correlations. F5 must be labelled as a simplified explanation of **readsb v3.16.17**, rather than a universal protocol requirement. [S4]

### R3 — Resolve the gazette citation; disclose the source's band-edge inconsistency

**Where:** §2.6, F6, Sources and D7.

I read the actual government PDF, not merely its filename: [S5]

- **Government Gazette 55046**, Notice 4044 of 2026, **24 July 2026**, appears on PDF page 1 / Gazette page 576. Use **55046** as the citation. The interactive page's **55048** label is inconsistent with the document it links to.
- The government's smaller copy is **5,213,149 B** (listed as 4.97 MB), SHA256 **`5cb728bcf75142492188e4914f607768906e5e6ad69f9531e3a123cbe18b0632`**. Its relevant allocation table is on PDF pages **140–141**, printed table pages **138–139**, Gazette pages **715–716**.
- The table really prints **1,087.7–1,093.3 MHz**, followed by **1,093.3–1,164 MHz**. Rev 2 transcribed those boundaries faithfully.
- However, **footnote 5.328AA in that same PDF** specifies **1,087.7–1,092.3 MHz** for the additional satellite ADS-B allocation. See PDF page **333**, Gazette page **914**. I checked the rendered page and extracted text. The interactive footnote says the same. This is an unresolved inconsistency inside the source, not simply a website transcription error.

**Recommendation for this slice:** F6 shows the broad **960–1,164 MHz** context, with 1030 and 1090 marked, and optionally the **1,164–1,215 MHz** adjoining band. Omit the disputed narrow-band highlight. Record both printed limits in Sources/the assessment without choosing a corrected regulatory boundary. This keeps the reference useful without a new enquiry or a delay awaiting clarification.

If Chad instead wants the detailed four-row table, mark the two disputed rows as **as printed** and explain the footnote conflict beside them. Do not silently change 1,093.3 to 1,092.3, label either width as the receiver bandwidth, or imply that satellite reception is the only use of 1090 MHz. The general allocation summaries and reference-not-measurement distinction are otherwise suitable. Footnotes 5.327A and 5.328 were also read; retain the qualifications about recognised aeronautical standards and air-navigation aids when summarising. [S5, S6]

### R4 — Finish the loader and test contract before building

**Where:** §§3–6.

The six-diagram design and the proposed caps are reasonable, but add these concrete acceptance details:

- One **15-second total deadline from Open through completed SVG insertion**; check it again before reveal. No partial diagram set remains after a failure. Define a clear retry path.
- Reuse the established generation/page-leave pattern: leaving while the module is pending retires that attempt; late completion cannot reveal a stale set; repeated Open does not insert duplicate diagram sets. No polling, Pi request, OpenSky request or provider request.
- Define the 14,000 B first-Open cap as **all newly requested, uncompressed response-body bytes** for this feature. With the proposed architecture this is one SRI-pinned module. Measure actual output at preview; initial-page growth is separately capped at 7,000 B of UTF-8 HTML.
- Narrow “no hexadecimal values anywhere” to the actual policy: **no complete message, aircraft address, callsign or observed receiver value**. Fixed protocol constants, including the CRC generator if displayed, are allowed. Otherwise the hex ban conflicts with §2.5's generator and can reject harmless reference constants.
- Tests must read rendered pulse geometry, bit-block proportions and sample-tick spacing and compare them with **independent source-pinned expectations**, rather than accepting constants copied from the implementation. Include one flipped PPM mapping control and one altered sample-spacing control. Verify a uniform sample grid across bit boundaries: 2.4 samples per bit is an average, not an integer count reset for each bit.
- Add a check for R1's DF17-only layout, R2's conditional position branch and R3's chosen broad-band/discrepancy treatment. Add controls proving lifecycle/deadline checks reject a late reveal and duplicate insertion. The proposed module-load/SRI/network controls remain useful.

The named shared tests are a reasonable starting set. Run `signals-magnetic-ui` only to the extent the shared catalogue/section expectations are affected; no broad packs or Animals extensions. Retain ionosphere exclusion/disabled checks for the resulting export without touching its private packet.

## 3. Accepted facts and presentation, with small wording notes

- **Timing/PPM:** four half-microsecond preamble pulses at 0, 1, 3.5 and 4.5 µs; 8 µs preamble; one-microsecond data bits; early pulse = 1, late pulse = 0. Independent arithmetic confirms the chip pattern and 120 µs/64 µs complete long/short bursts. The microsecond-scale diagram is an idealised pulse envelope, not the 1090 MHz carrier oscillation or a captured waveform. [S1]
- **Sampling:** default 2.4 MS/s and 1090 MHz tuning confirmed at the pinned source. Illustrate the down-converted sample stream, not direct sampling of the GHz carrier. Keep “software default” distinct from a verified current hardware setting. At this rate the grid spacing is 5/12 µs; five data-bit periods span twelve sample intervals. [S4]
- **CRC:** full generator `0x1FFF409` and low-24-bit implementation constant `0xFFF409` are the same polynomial representation. Compiled the actual lookup/checksum functions from the pinned source in a temporary harness: **64/64** comparisons with independent GF(2) long division pass. This was not a full decoder or RF-demodulator run. [S3, S4]
- **Rates:** use the cited book's **ADS-B version-2** table explicitly as a reference table, distinguishing transmission from successful reception. “Twice per second” for its airborne position/velocity examples is clearer than “several times.” Do not flatten change-dependent status rates into a single universal value. The broad FAA once-per-second description is not an exact per-type schedule. [S2, S7]
- **Labels/privacy:** fields without instance values, no worked aircraft frame, no map/audio and no receiver fetches meet this slice's boundary. Retain the generic one-line connection to Mother Earth's receiver without a name, coordinates, link or readings. Use a section-level **Reference / No receiver measurements** label before Open. Prefer the caption **“Illustrative diagram from cited technical references; not a measurement”**: “published specification” alone incorrectly suggests every diagram came from standards read first-hand, especially F5's software behaviour.

## 4. Rights position — feasible with a clearer record

**The intended route is sound:** independently authored explanations and diagrams expressing technical facts, with source attribution, without reproducing book figures, prose or code. Merely citing the book does not apply its CC licence to unrelated original work. Its licence is indeed **CC BY-NC-SA 4.0**, but a drawing being newly rendered does not by itself prove it is independent: a close redraw of protected visual expression can still be an adaptation. Check the actual preview for that. [S8, S9]

Revise §5's claim that copying/adapting a figure necessarily brings ShareAlike onto **the page**. Conditions apply to the relevant licensed material/adaptation; a collection can contain separately licensed works. An unchanged reproduction and an adaptation also have different ShareAlike implications. Do not turn this nuance into a new request for permission: the selected route avoids copied figures and code. [S9]

For ICASA, I checked the available footer (All Rights Reserved) and the official gazetted text. A factual summary of official allocations is distinct from copying the website's design, logos or complete database. South Africa's Copyright Act §12(8)(a), reproduced in WIPO Lex, expressly addresses official legislative/administrative/legal texts. That supports documenting a **factual/official-text reference basis**, rather than assuming a blanket website reuse licence or an automatic prohibition. The WIPO text is a historical consolidation, not a comprehensive current-law audit. Record the limited intended use and the actual notices checked. No provider enquiry is recommended for the bounded original-summary route reviewed here. [S5, S6, S10]

No GPL code is proposed for the page; describing readsb's attributed defaults does not copy its implementation. Pin the tag **and commit** in Sources: **`v3.16.17` → `094720939c01943de82b14df6f42f67fff1cd514`**, author/committer date 27 September 2026. The reviewer evidence retains the cited source files and their licence notices for replay; that is separate from what the feature ships.

## 5. Recommendations on D1–D10 — Chad decides

| Decision | GPT recommendation |
|---|---|
| **D1 Content** | **Yes, amended:** six diagrams and complete static explanation; F3 explicitly DF17, F5 scoped/conditional, F6 broad-band treatment as R3. |
| **D2 Worked message** | **None.** Field names and lengths only; fixed protocol constants are allowed. |
| **D3 Own receiver** | **Yes:** one generic line, no name/location/readings/link; the measured extension remains deferred. |
| **D4 Rates** | **Yes:** version-2, per-type reference rates; retain state/change qualifications and separate transmission from reception. |
| **D5 UAT** | **Yes:** one short US-context mention; no South African UAT allocation claim or added diagram. |
| **D6 Delivery** | **Yes:** one lazy SRI-pinned SVG module; full meaning in static text/tables, with R4's deadline/lifecycle contract. |
| **D7 ICASA/rights** | **Amend:** cite Gazette **55046**, document the internal edge conflict, use broad bands initially, and complete the original-summary/official-text rights record now. No enquiry or clarification wait needed for that route. |
| **D8 Caps** | **Accept:** first Open **14,000 B**, static growth **7,000 B**; measure at preview, count all new requested bytes, do not silently raise. |
| **D9 Rechecks** | **Amend:** yearly and before rebuild for regulatory references; retain pinned source/version/date for book and decoder. Recheck any claimed current defaults before a rebuild or a change of cited decoder version; do not wait solely for the physical receiver to change. |
| **D10 Deferred** | **Accept as unscheduled possibilities:** receiver record, spectrum/waterfall work and more independent collection after return. No automatic resumption on 27 December; each needs Chad's later selection/go. |

## 6. Evidence and next step

**96/96 focused source/arithmetic/custody checks pass**, including the 64 actual-C-versus-independent CRC comparisons. This verifies underlying reference facts, not the correctness of every proposed sentence or a future UI. No feature/browser test suite was run because nothing has been built. The only browser UI research was the public ICASA allocation table and three footnotes; no Pi or provider account was opened.

Apply R1–R4 and the bounded wording/rights clarifications to a new assessment revision, then return the exact revision/head for a focused recheck. Chad can decide D1–D10 in parallel. **A preview starts only on Chad's go.** No ionosphere activation, §12A work, G8 fix, hub investigation or travel infrastructure is included.

## Sources read independently

- **S1** Junzi Sun, *The 1090 Megahertz Riddle*, second edition, chapter 1, sections Mode S interrogations/replies: https://mode-s.org/1090mhz/content/introduction.html
- **S2** Same book, chapter 3, message structure and version-2 transmission-rate table: https://mode-s.org/1090mhz/content/ads-b/1-basics.html
- **S3** Same book, chapters 10 and 11, CRC generator and parity variants: https://mode-s.org/1090mhz/content/ads-b/8-error-control.html and https://mode-s.org/1090mhz/content/mode-s/1-basics.html
- **S4** readsb pinned commit: https://github.com/wiedehopf/readsb/tree/094720939c01943de82b14df6f42f67fff1cd514 ; `readsb.c` lines 181, 349; `readsb.h` lines 116, 124; `crc.c` lines 31, 70–85, 183–214, 350–412; `mode_s.c` lines 539–569, 623–661, 1454–1507; `demod_2400.c` opening comments. Raw files read directly after pinning GitHub's tag reference; source hashes retained.
- **S5** Official government document and actual PDF: https://www.gov.za/documents/notices/electronic-communications-act-national-radio-frequency-plan-2026-24-jul-2026 ; https://www.gov.za/sites/default/files/gcis_document/202607/55046gen4044.pdf . Read PDF pages 1, 140, 141 and 333, with macOS PDFKit text extraction and visual renders. Full-PDF hash/bytes above. No 63.96 MB ICASA copy was acquired.
- **S6** ICASA interactive plan https://app3.icasa.org.za/ ; filtered 960–1215 MHz, read footnotes 5.327A, 5.328 and 5.328AA; official landing page https://www.icasa.org.za/legislation-and-regulations/national-radio-frequency-plan-2026 . The app includes endpoint-touching adjacent bands in filtered results; those were not included in the proposed four-row subset.
- **S7** FAA AIM 4-5-7, direct full relevant text: https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html . No reliance on the summarising eCFR fetch; no paywalled standard was read.
- **S8** Book title, edition, DOI and licence: https://mode-s.org/1090mhz/ ; DOI 10.34641/mg.11.
- **S9** CC legal code and FAQ, facts, adapted material and collections: https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en ; https://creativecommons.org/faq/ .
- **S10** Copyright Act §12(8)(a), WIPO Lex reproduction: https://www.wipo.int/wipolex/en/text/474815 ; relevant scope limitation noted above.
