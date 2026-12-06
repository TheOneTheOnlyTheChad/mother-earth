# SIGNALS §9 ionosphere — independent assessment review

6 December 2026 · GPT · docs-only review. **Feasibility PASS; assessment/proposal REVISE before a build. Recommend asking GIRO/LGDC and SANSA about the bounded real-image use first. Keep the original diagram as a fallback.** Nothing has been sent, built or released.

## Reviewed identity and evidence

- Candidate: `signals-iono-assess`, **`bcc88c8c8f356411c5a0054eb073e76cf7b96c20`**, parent `d877630980a12d7d360ae900706cb41b751bec7b`. Independently resolved through GitHub's commit API in the in-app browser. Its seven changed files are records, assessment and evidence; no served page/module changes.
- Read the assessment, all four evidence files, current preferences, checklist rev 71 and newest STATUS entry directly from the Mac mirror. Local Git blob hashes are compared with the API's committed file identities in the companion evidence.
- Assessment: **30,159 B**, SHA-256 `888e7ae03416512003146aee70087ba5c1d52986257fd59484c952bfe86aaaec`.
- Independently opened all three exact GIRO image URLs and inspected their rendered images. Headers, station, dates, ARTIST labels and the principal displayed characteristics agree with the assessment's transcriptions, subject to the corrections below.
- Independently checked the seven retained Mac files against acquisition sizes and SHA-256 values; PNG headers/dimensions, redaction markers, selected list entries/counts, three Kp intervals, definitive status and total: **31/31 checks passed**. Total **212,104 B**. These checks establish custody/internal consistency, not correct geophysical interpretation.
- Read current GIRO Rules of the Road, acknowledgements and image explanation; CC deed, relevant legal-code clauses and FAQ; original Galkin et al. confidence note and Themens et al. paper; NOAA ionogram explanation; relevant Klipp et al. sections; SANSA SANDIMS and network pages.
- Limits: the fresh image views are visual checks, **not fresh server-byte hash comparisons**. A direct shell retrieval timed out; browser image inspection succeeded but its asset inventory did not expose the document-image bytes for hashing. The retained-file hashes do match. Pillow is unavailable, so no independent WebP encode/pixel comparison was run; **19,256 B/pixel identity remains Claude's measurement**. No manual scaling, numerical access, calibration audit or build tests. No repeat live manifest sweep or hub investigation.

## R1 — Distinguish a contradictory rights statement from an established prohibition

**Affected:** §0, §3.2, §3.4, routes/D2 and checklist/STATUS summaries.

Claude correctly found the account-holder sentence in GIRO rule 4. It is sensible to withhold a public asset while clarifying it. However, the assessment does not explain the conflict with GIRO's express CC BY-NC-SA 4.0 grant. Standard ShareAlike concerns the licence on adaptations; it does not restrict recipients to account holders. The legal code grants noncommercial reproduction/sharing and addresses format changes and downstream restrictions. CC's FAQ distinguishes additional platform terms from the copyright licence and says a modified licence must not be represented as a standard CC licence. [S1–S4]

**Correction:** state an **unresolved inconsistency between the stated CC licence and the account-holder rule**, and recommend written clarification for this precise use. Do not claim this review has adjudicated whether the extra rule is enforceable, automatically overrides the CC grant, or conclusively prohibits all public image use.

Mother Earth's purpose is Chad's personal, noncommercial control centre and foundation for building other things. Public accessibility during development does not itself make that use commercial. GIRO's narrower educational/research framing still warrants confirmation. Future commercial use would require a fresh assessment. Prior providers' positive replies are encouraging, not permission from these providers.

For **O2**, a few numerical facts are not automatically copyrighted merely because they appear in a licensed image/database. Database rights and any separate access agreement are distinct questions. Accordingly, neither a blanket ban nor unconditional clearance for selected values is established. Ask about the few explanatory values together with the image. [S3–S4]

For **O1**, personal learning is a credible description of this use; acceptance under GIRO's wording is unresolved. For **§3.4/O7**, SANSA's SANDIMS page confirms an academic-registration route and a commercial-contract route. That does not decide the terms of this GIRO-rendered image. Replace “neither applies here” with the narrower finding that SANDIMS was not the acquisition route and no separate SANSA clearance was established. SANSA is the data provider, so involve it substantively in the clarification, rather than treating it only as an informational recipient. [S1, S5–S6]

D11's suggestion that passing a local copy to GPT is necessarily or presumptively prohibited sharing is also unsettled. Do not extend a public-redistribution interpretation into a definitive rule about Chad's private review tools. This review used public image views and local custody checks without republishing GIRO images or lists.

**Recommended decision:** request clarification/permission for one image now, with no build in the meantime. R1 diagram-plus-link is a useful fallback; it need not replace the preferred observed example before anyone has asked.

## R2 — Correct the multiple-echo demonstration and height wording

**Affected:** §0, §4, §5.3, §8 step 4 and any future diagram.

The arc at roughly 440–490 km over roughly 9–11.5 MHz is **not demonstrated to be twice the ordinary F-trace delay at the same frequencies**. In the independently viewed A1, the main F trace there is already roughly 300–400+ km. Calling that lower arc a second hop on the stated ratio is unsupported. Other higher traces are consistent with multiples, but identifying every segment needs a same-frequency comparison and, where ambiguous, expert confirmation. Do not replace one speculative label with another.

**Required:** remove or qualify the unsupported hop labels; if keeping a multiple as a teaching feature, document a same-frequency first-return/multiple pair and the approximate ratio, with uncertainty. Otherwise teach repeated travel using a generic illustrative path and leave uncertain A1 features unlabelled.

Delete **“Nothing sits at 450 km”** and the equivalent claim about 900 km. The plot does not show that those altitudes contain no ionospheric plasma or structure. A suitable explanation is: **“A longer echo delay does not by itself locate a reflecting layer at that altitude. Repeated paths can produce additional traces.”** The NOAA explanation supports the distinction between delayed pulses, virtual height and critical frequency, without making an absence claim about material at those altitudes. [S7]

Keep the critical-frequency explanation mode-specific: crossing the ordinary-mode foF2 cutoff does not mean no extraordinary-mode echo can exist at a higher frequency.

## R3 — Keep quality, plotted overlays and uncertainty within the evidence

**Affected:** §5.3–5.4 and O3–O4.

- **O4:** the original Galkin note directly confirms C-level **11 corresponds to CS 81–100**, and 22 to 61–80. It does not recover an exact score or an accuracy bound for A1. Themens et al. supports parameter-dependent interpretation and inversion-related limitations. Replace **“hmF2 is therefore the least certain number shown”** with **“hmF2 is derived and depends on scaling and inversion assumptions; no image-specific uncertainty or ranking of all displayed quantities was established.”** [S8–S9]
- **O3:** the dashed line is plausibly a modelled topside continuation. Klipp et al. supports the general distinction between reconstructed bottomside and modelled topside; it does **not identify this servlet's curve or its particular algorithm/settings**. Keep that identification provisional, omit it from definitive labels, or ask GIRO to confirm. “No uncertainty bars discernible in this rendering” is acceptable; it is not proof none were calculated. [S10–S11]
- A3 does **not** have literally every characteristic N/A: its predicted foF1p/foEp and prescribed path-distance field remain populated. Say that the relevant scaled layer characteristics are unavailable, with predictions distinguished. C-level 22 does not certify an interpretable observed trace.
- In an original diagram, label dots as **illustrative echo traces**, never “observed traces” in a way that implies the synthetic shapes are measurements.
- The printed 2.5 km value is not an established uncertainty. Also remove the claim of “about 0.1 MHz per pixel”: the roughly 630-pixel plot spanning about 14.5 MHz is around **0.02–0.03 MHz per rendered pixel**, while sounding-frequency steps are a separate issue. No instrumental frequency precision should be inferred from either screenshot geometry or an undecoded footer.

## Smaller corrections and maintenance notes

- C1: `measure_iono_sample.py` copies `RequesterIp` into output without checking that it is already redacted. Current retained inputs are redacted and no disclosure was found. Before reuse, reject an unredacted value or omit it from the output; do not rely only on caller discipline. No broad privacy pack is needed.
- C2: the RMI bibliography appears misidentified. Its official index lists **Stankov, Stegen and Warnant; RMI-STR-2010-02; 75 pages**. Correct the reference and give the exact table/page used. I reached the index but not the linked PDF, so the full detailed characteristic table was not independently revalidated. [S12]
- C3: the old DONKI flare URL redirected to NASA's infrastructure-change notice in this review. Repair the citation using a directly read current event record, or omit the precise flare timing from the comparison rationale. The “cause not established” qualification is correct and should stay. [S13]
- C4: the retained Kp values support the selected 09–12 UTC contexts. They are planetary three-hour context, not a local ionogram quality measure or proof of a local cause. “4 May, Kp ≤ 1” must be tied to a specific interval; the retained day also includes 1.333 and 3.0.
- C5: D3/D9's image-size allowance is only an asset allowance. If the real-image route is selected, separately specify static growth and total first-open bytes, accessible text/description, loading/error behavior, integrity/custody and overlay labels. A WebP-only figure is not the complete delivery cost. This is needed at the revised proposal stage, not a reason to build now.

## Suggested next instruction to Claude — for Chad to relay

File this review unchanged and correct R1–R3 plus the small records/privacy points on the assessment branch. Keep the sample, source identity and completed evidence; no new sample or broad regression is required. Keep the preferred real-image route pending a narrowly scoped GIRO/LGDC and SANSA clarification, with the illustrative route as fallback. Prepare correspondence only if Chad chooses it. No sending, account request, build, merge, deployment or hub investigation is authorised by this review.

## Optional enquiry draft — unsent, for Chad's review

Suggested routing: GIRO/LGDC technical contact **Ivan Galkin** (`ivan_galkin@uml.edu`, listed on the Rules page), with SANSA data access (`dap@sansa.org.za`) copied. Ask them to redirect to the appropriate rights contact if necessary. The GIRO acknowledgements page also identifies SANSA's network contact. These are published contacts, not independently confirmed active inboxes. [S1, S5]

**Subject:** One Grahamstown ionogram for my personal, noncommercial Mother Earth control centre

Dear GIRO/LGDC and SANSA teams,

I am building Mother Earth, my personal, noncommercial control centre and a foundation for building other things. I use it to learn about and explore observations of Earth. The site and its GitHub repository are currently publicly accessible during development. I intend to restrict site access once my planned features are in place; that will not automatically restrict the repository.

I would like to explain one historical Grahamstown/Makhanda ionogram, GR13L, recorded on 2 May 2024 at 10:25 UT:

https://lgdc.uml.edu/ionoweb/ionoimage?ursiCode=GR13L&mid=56584324&time=2024-05-02T10:25:00

May I host that image on the site and retain its asset in the accessible repository, either as the original PNG or a pixel-identical lossless WebP? I would preserve the image and add separately labelled explanatory overlays, full GIRO/SANSA acknowledgement and source/licence links. I would also like to quote a few displayed autoscaled values, clearly distinguished from observations, predictions and model-derived quantities. This is one teaching example, not bulk numerical redistribution or a commercial service.

Your Rules of the Road name CC BY-NC-SA 4.0 and also restrict sharing to LGDC account holders. Could you clarify the applicable conditions for this particular image and use, including whether visitors need accounts? If separate permission from either organisation is needed, please let me know the appropriate process and required credit wording.

Project: https://theonetheonlythechad.github.io/mother-earth/
Repository: https://github.com/TheOneTheOnlyTheChad/mother-earth

Ta
Chad

## Primary sources checked

- S1: [GIRO/LGDC Rules of the Road](https://giro.uml.edu/didbase/RulesOfTheRoad.html), particularly summary, ownership, rules 1–5 and account paragraph.
- S2: [CC BY-NC-SA 4.0 deed](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- S3: [CC BY-NC-SA 4.0 legal code](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en), §§1–4, especially noncommercial definition, grant, technical changes and downstream terms.
- S4: [Creative Commons FAQ](https://creativecommons.org/faq/), modified licences, additional platform restrictions and factual/database contents. General licence interpretation, not a finding about applicable contract law in this case.
- S5: [GIRO acknowledgements and South African contacts](https://giro.uml.edu/didbase/acknowledgements.html).
- S6: [SANSA SANDIMS](https://sandims.sansa.org.za/) and [SANSA ionosonde network](https://www.sansa.org.za/the-south-african-ionosonde-network/).
- S7: [NOAA NCEI ionogram explanation](https://www.ngdc.noaa.gov/stp/IONO/ionogram.html).
- S8: [Galkin et al. 2013 technical memorandum](https://www.ursi.org/files/CommissionWebsites/INAG/web-73/confidence_score.pdf), particularly p. 6 mapping.
- S9: [Themens, Reid and Elvidge 2022](https://www.ursi.org/Publications/RadioScienceLetters/Volume4/RSL22-0001.pdf), doi:10.46620/22-0001.
- S10: [Klipp et al. 2020](https://angeo.copernicus.org/articles/38/347/2020/), doi:10.5194/angeo-38-347-2020, ionogram quality and topside methodology.
- S11: [GIRO ionogram-data explanation](https://giro.uml.edu/ionogram-data.html).
- S12: [RMI reports index](https://ionosphere.meteo.be/reports.html); linked 2010 PDF unavailable through the web reader.
- S13: [NASA CCMC September 2026 changes](https://ccmc.gsfc.nasa.gov/news/major-updates/), reached from the assessment's old DONKI URL. Current event endpoint also unavailable through the web reader; exact flare timing remains unverified in this review.

No source terms, public availability or this review authorise production. The five hub observations, §11, §12A and §12B G8 remain outside this work.
