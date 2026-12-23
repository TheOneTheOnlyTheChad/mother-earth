# Mother Earth — The Weight of Life

Revision 1 · 23 December 2026 · Research specification for backlog filing

Status: UNSELECTED. This document authorises neither implementation nor production changes. Backlog identifiers must be assigned or reused by the single-backlog thread after checking for overlap. No live repository audit or implementation test pass is claimed.

## 1. Purpose and bounded first release

Help a visitor understand how the estimated biomass of humans, domesticated mammals and wild mammals compares, what the estimates mean, and how researchers reconstruct historical change. A separate bird comparison can explain the widely quoted poultry claim.

Working title: **The Weight of Life**. Subtitle: **Humans, domesticated animals and wildlife, measured by biomass.** The title must not imply that the mammal display represents all life on Earth. Plants, microorganisms, invertebrates and other animals are outside this first release.

The first useful deliverable is a small, dated global mammal comparison with an absolute-mass table, a proportion chart, definitions and source inspection. It needs no global biomass raster, recurring collector, new top-level tab, species browser or IUCN account. Birds and historical reconstruction are independently selectable additions.

Questions the experience should answer:

- What is being weighed, in which units, and which groups are included?
- How much is inferred rather than directly counted?
- Why do figures from different publications differ?
- What can historical estimates support, and where do the baselines become uncertain?

This is an evidence display. It must not turn biomass into a biodiversity score, a count of species lost, or a causal allocation of environmental damage.

## 2. Scientific meaning and claim rules

Use **biomass**, not an unqualified “weight”. A biomass stock is the mass of living organisms represented at a reference time. It is different from annual meat production, slaughter totals, births, population growth or carbon emissions. Gt C means gigatonnes of carbon; Mt means million metric tonnes. Wet body mass includes water. Do not combine these units or apply a universal conversion factor.

Every display must carry its denominator: all included mammals worldwide, wild land mammals alone, or birds in the selected study. Land and marine mammals are distinct categories when their sum forms the wild-mammal group. “Domesticated mammals” may include pets and working animals; it cannot silently become “livestock for food”. Classification must follow the chosen source version, including its treatment of feral and human-associated animals.

Publication year, observation year, model year and access date are different fields. “2018 study” does not mean every organism was measured in 2018. A paper published in 2025 is not a live 2026 estimate.

The original 83% statement needs special treatment. The 2018 comparison combines different terrestrial and marine historical reference conditions; it is not a uniform time series starting when civilisation began. Do not write “83% of species went extinct”, “83% of individual mammals disappeared”, or “humans killed 83% since civilisation began”. Explain the baseline before showing that rounded figure. The later 1850 reconstruction must remain a separate product with its own scope.

An increased human or domestic share does not by itself establish recovery or decline in the absolute mass of wildlife. Likewise, different estimates published in different years are not a measured trend unless methods and reference periods support that comparison.

## 3. Evidence baseline and numerical candidates

These are educational reference values for source selection, **not an admitted production dataset**. The selected assessment must verify the exact edition, rounding, categories and reference periods before preparing the shipped data.

| Source product | Published aggregate values | Permitted interpretation |
| --- | --- | --- |
| Bar-On, Phillips & Milo, 2018, [DOI](https://doi.org/10.1073/pnas.1711842115) | About 0.06 Gt C humans, 0.10 livestock, 0.007 wild mammals | Approximately 36%, 60%, 4% of that combined carbon biomass. Wild includes land and marine mammals. |
| Same 2018 study, birds | About 0.005 Gt C poultry and 0.002 wild birds | Roughly 70% poultry by estimated bird biomass; not 70% of individual birds or bird species. Detailed bird inputs and supplement extraction remain to be checked. |
| Same 2018 study, historical comparison | Historical wild-mammal total approximately 0.04 Gt C versus approximately 0.007 | About 83% lower biomass under the source's mixed historical baselines; not a precisely dated civilisation-era loss series. |
| Greenspoon et al., 2023, [DOI](https://doi.org/10.1073/pnas.2204892120) | Rounded wet mass: humans 390 Mt, domesticated mammals 630 Mt, wild land 20 Mt, wild marine 40 Mt | Rounded wild share about 6% of these groups. Reported 95% intervals: land 13–38 Mt; marine 20–80 Mt. These are not intervals for the normalised share. |
| Greenspoon et al., 2025, [DOI](https://doi.org/10.1038/s41467-025-63888-z) | Approximate 1850 → recent wet mass: humans 50 → 420 Mt; domestic 130 → 650 Mt; wild land 50 → 20 Mt; wild marine 130 → 40 Mt | Historical reconstruction, with series-specific endpoints and methods. Rounded values are not exact totals or annual observations. |

For a first mammal panel, prefer one internally consistent wet-mass source edition after assessment. Offer the 2018 carbon comparison as a separately labelled study view or explanatory note if useful. Never create a trend line by joining the 2018 percentages to the 2023 share.

Important limits:

- The 2023 estimates combine population reports with modelling. A 2024 [critical letter](https://doi.org/10.1073/pnas.2308958121) challenges the population inputs and extrapolation; the [authors' reply](https://doi.org/10.1073/pnas.2316314121) defends their use and notes corrections. Keep both available in the source drawer. This debate is not a verified alternative global dataset.
- The 2025 land reconstruction covers historical changes for a subset of species and holds others constant. Its marine reconstruction uses exploitation and abundance evidence plus model assumptions. Its limitations do not support a complete causal account of every loss or recovery.
- 1850 is already a human-altered baseline, not an untouched planet. The older baseline debate includes this [2023 perspective](https://doi.org/10.1038/s44185-022-00005-z); treat it as methodological context.

The 2025 repository's marine output visibly includes years beyond 2020, through 2022. Do not label every series “1850–2020”. Choose a common supported comparison date only after inspecting all admitted series. Do not expose earlier raw-model years as part of the selected historical experience without separate justification.

## 4. Actual sources, permissions and registration

Access observations below were checked on 23 December 2026. Public-page access does not establish API availability, bulk-download reliability or redistribution rights. No account was created and no institution was contacted for this specification.

| Resource and actual endpoint | Access / registration | Rights and use decision |
| --- | --- | --- |
| 2018 paper: [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6016768/), [Caltech record](https://authors.library.caltech.edu/records/cgg81-yrq25), [primary PDF](https://www.rpgroup.caltech.edu/mpi-pboc/2024/papers/BarOn2018.pdf) | Public text/PDF was readable; no registration used. Some automated retrieval routes failed. | Article is CC BY-NC-ND 4.0. Link and cite. Do not copy, recolour or adapt article figures under an assumed CC BY licence. |
| 2018 supplement: [Caltech supplementary PDF](https://authors.library.caltech.edu/records/cgg81-yrq25/files/pnas.1711842115.sapp.pdf?download=1) | Identified primary record; direct supplement retrieval was not completed successfully in this review. | Inspect the actual supplement and any separate credits before extracting a bird dataset or reusing material. |
| 2018 research repository: [GitHub](https://github.com/milo-lab/biomass_distribution), [LICENSE](https://github.com/milo-lab/biomass_distribution/blob/master/LICENSE) | Public repository and licence text readable; no account used. Archive download not tested. | MIT notice verified. Retain notices for reused software/documentation. Inspect data-specific and upstream terms separately. |
| 2023 paper: [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10013851/), [PubMed](https://pubmed.ncbi.nlm.nih.gov/36848563/) | Full text readable through connected Chrome; no registration used. | CC BY-NC-ND 4.0 verified in article licence information. Original prose/charts from admitted numerical facts are preferable to figure adaptation. |
| 2023 repository: [GitLab](https://gitlab.com/milo-lab-public/mammal_biomass), [LICENSE.txt](https://gitlab.com/milo-lab-public/mammal_biomass/-/blob/master/LICENSE.txt) | Public project, full MIT text readable; no registration used. | MIT, copyright 2023 Milo Lab, Weizmann Institute of Science. This is a software/documentation grant; do not presume it overrides IUCN or other upstream data terms. |
| 2025 paper: [publisher](https://www.nature.com/articles/s41467-025-63888-z), [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12559707/), [Caltech](https://authors.library.caltech.edu/records/yfmh7-8bw75) | Full paper readable in connected Chrome without registration. Some web-fetch routes failed. | CC BY-NC-ND 4.0 verified. Figure credits include separately sourced icon material; do not import those assets by default. |
| 2025 repository: [GitLab](https://gitlab.com/milo-lab-public/mammal_biomass_since_1850), [LICENSE.txt](https://gitlab.com/milo-lab-public/mammal_biomass_since_1850/-/blob/main/LICENSE.txt?ref_type=heads) | Public repository and full MIT text readable without registration. | MIT text verified; inspect each selected output's origin and rights before redistribution. A repository badge alone is insufficient. |
| 2025 [results folder](https://gitlab.com/milo-lab-public/mammal_biomass_since_1850/-/tree/main/results?ref_type=heads) and [total_marine_biomass.csv](https://gitlab.com/milo-lab-public/mammal_biomass_since_1850/-/blob/main/results/total_marine_biomass.csv?ref_type=heads) | Rendered file listing and marine CSV table read publicly. Actual CSV bytes were not downloaded, parsed or checksummed. | Candidate output, not yet admitted. Pin an immutable full commit, preserve licence notices and establish output/upstream rights. |
| 2024 critique: [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10823252/); reply: [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10823233/) | Both full letters read without registration. | Cite and summarise in original words. Their individual reproduction terms were not separately audited; no figure/text republication is proposed. |
| IUCN [current terms](https://www.iucnredlist.org/terms/terms-of-use), [API home](https://api.iucnredlist.org/), [API help](https://api.iucnredlist.org/help) | Terms v3.1, June 2024, and API v4 instructions read. API use requires a Red List account and requested API key. Account creation, token approval, quotas and actual API requests were not tested. | Conditional upstream source only. Non-commercial restrictions, reposting/redistribution controls and waiver requirements apply. API page says obtain permission before caching. Attribution/version and product-copy obligations must be addressed if selected. |
| [CC BY-NC-ND 4.0 deed](https://creativecommons.org/licenses/by-nc-nd/4.0/), linked legal code | Public, no registration. Deed read. | Sharing licensed material requires the conditions stated there; shared adaptations are restricted. Applicable exceptions/public-domain elements are separate questions. |

Permission strategy:

1. For the first global summary, identify a small set of published aggregate numerical facts, write original explanatory text and draw an original chart. Record the factual extraction and citation. Do not trace the design of a restricted figure and call it an independent chart.
2. If using a repository output, establish the licence applying to that output and its inputs. MIT software can be usable while a bundled upstream dataset has restrictions. Record a concrete redistribution decision for the exact selected files.
3. Direct IUCN extraction, species ranges or raw assessment redistribution is a separate scope. Do not require it for the first aggregate panel. If selected later, confirm intended-use eligibility, current terms, caching, derivative/public-output permissions and any waiver with IUCN. The published paper's aggregate findings and raw IUCN records are different products.
4. Unchanged licensed figure reproduction, adaptation, commercial use, logos and third-party icons each need their own decision. Ad-free educational intent alone does not settle every licence question. Use an external source link if an asset cannot be admitted.

No mandatory paid service has been identified for the bounded paper-based summary. This is not a guarantee about later raw-data or commercial licensing. Optional commercial Red List access is directed by the API help to [IBAT](https://www.ibat-alliance.org); pricing and eligibility have not been assessed. No payment, account creation or external enquiry is authorised by filing this spec.

## 5. Data and provenance contract

Use a versioned, compact local dataset prepared during assessment. Each record needs the following fields or an equivalent documented schema:

| Field group | Required information |
| --- | --- |
| Identity | Dataset ID, schema version, source edition, metric ID, group ID, geographic scope, taxonomy/classification version where relevant. |
| Quantity | Original numeric value, source display value, unit, carbon/wet/dry mass basis, rounding policy, and whether source-reported or locally calculated. |
| Coverage | Included/excluded groups, land/marine status, treatment of pets/working animals/feral animals, and exact denominator membership. |
| Time | Publication date; reference period or explicit mixed/unknown status; per-series year coverage; observation/model/reconstruction distinction; access date. |
| Evidence | DOI, human-readable source URL, page/table/section or file/column/row locator, retrieval method and extractor/reviewer notes. |
| File lineage | For file-based inputs: full immutable revision, original filename, download time, SHA-256 and byte size; transformation version and output hash. Manual fact extraction must say so rather than invent a file checksum. |
| Uncertainty | Interval type, confidence level if supplied, endpoints and units, method/source; otherwise “not quantified in this product”. Assumptions and contested methods remain visible. |
| Rights | Rights holder, exact licence/terms URL and checked date, file-specific exceptions, attribution text, redistribution decision and permission reference if required. |
| Quality/state | Admitted / held / superseded, reason, last review, correction history and public explanation for limitations. |

Derived shares must reference their numerator and every denominator record. A source-provided share and a recomputed share are distinct fields. Store adequate calculation precision internally; use source-appropriate rounding publicly. Do not imply that 4% and 6% are exact observations.

Classification edge cases, including excluded commensal rodents in the 2023 wild estimate, must be checked against the exact selected version. A visually exhaustive chart must explain a source's residual exclusions rather than claim literally every mammal was counted.

## 6. Preparation and mathematical validation

For a selected edition, verify inputs independently against the primary paper and, where used, pinned repository outputs. Preserve a short extraction table that another reviewer can reproduce.

- Calculate share as group mass divided by the sum of compatible included group masses. Reject mixed units, incompatible reference periods or duplicated categories.
- Check that land and marine subtotals enter the wild total once. Confirm that the all-mammal and land-only views each construct their own correct denominator.
- Missing, withheld, unsupported or failed values remain missing. They must never become zero or disappear silently from the denominator.
- Do not subtract percentages from different studies and label the result environmental change. A change view must name its internally consistent series and baseline.
- Do not treat rounded source totals as exact. Record and explain minor rounding residuals instead of changing a category to force a sum of 100%.
- Reported mass intervals are not automatically intervals for shares. Normalising every group's lower or upper bound independently does not produce a valid joint confidence interval. Only show share intervals with a justified method and dependence assumptions.
- A point estimate without a quantified interval must not inherit another product's range. Historical land and marine uncertainty may need different treatment.
- Annual model output is not annual direct observation. Any interpolation for a display must be declared, reversible and confined to justified supported periods; leave gaps where appropriate.

Reproducing entire scientific models is not required for a manually sourced static comparison. If future work runs notebooks or rebuilds outputs, assess dependencies, computational cost, reproducibility and licence lineage as its own task.

## 7. Mother Earth experience and placement

Proposed home: a compact entry within the existing Animals experience, opening the existing reading/viewer or inspector pattern after a current-main placement check. Final placement belongs to implementation assessment. No new globe layer is needed for a non-spatial global total.

First-screen content:

1. Title, chosen study/edition and “global estimate” label.
2. One proportion bar with labelled categories and a matching absolute-mass table in the same mass basis.
3. Visible reference-period wording, including mixed input dates when necessary.
4. A short explanation that this is mass, not species richness or a headcount.
5. “How estimated”, “Definitions and uncertainty”, and “Sources and permissions” disclosures.

Suggested original introductory copy, subject to final source admission:

> Humans and domesticated mammals make up most of the mammal biomass in these global estimates. The totals combine population evidence with modelling. Open the source details to see the dates, definitions and uncertainty.

If the bird addition is selected, use a separate panel headed “Bird biomass — 2018 estimate”. Do not carry mammal reference years or uncertainty onto it. The poultry comparison must retain its carbon basis.

If history is selected, provide separate absolute-mass series and a clear baseline. A proportion view may be optional, but must not obscure absolute decline. Identify observed inputs, model estimates and reconstruction. Show supported uncertainty bands where available; do not invent them elsewhere. Marine recovery must remain a qualified result for the represented aggregate and interval.

Sources should lead directly to the paper, exact data file where used, methods debate and rights note. Avoid false precision, countdowns, “live census” badges, moral rankings or a synthetic planet-health score. Do not attach the aggregate to country polygons or infer local density from a species range. A range distributed uniformly over a map is a modelling assumption, not measured animal density.

Meet existing responsive and accessibility patterns: keyboard-operable controls, sensible focus return, accessible chart name and description, text/table equivalent, no colour-only distinctions, readable phone labels, adequate contrast, reduced-motion support and no autoplay. Exact production-device coverage must be reported with the candidate, not assumed by this spec.

## 8. Freshness, corrections and failure behaviour

Treat this as a versioned research summary. There is no recurring collector in the proposed first release. Review updates when a revised dataset, correction or suitable new study is deliberately selected.

Show publication date and data/reference period. “Source checked 23 December 2026” describes verification, not a new observation. A new access date must never make an old estimate look current.

If a source becomes unreachable, retain an admitted dated dataset with a clear source-access note and alternate primary link. If an input is scientifically invalidated or its required permission changes, hold the affected component and explain the reason. Preserve the reviewed previous version privately for traceability. Do not silently substitute another study, zero a category or rebrand a historical value as current.

Record corrections that affect mass, shares, categories, units or dates. Any update must rerun the relevant derivations and review its public wording.

## 9. Architecture, cost and file handling

Prepare small static JSON/CSV outputs plus source metadata; lazy-load the panel under the existing application pattern. Do not send raw scientific notebooks, sensitive species locations, complete IUCN extracts or large raster dependencies to visitors.

Measure actual output size, network transfer, parse/render cost and any effect on the served manifest. No recurring API or Worker/R2 expense is assumed. If a future spatial or automatically updating product adds storage, polling or paid access, measure those costs before selection.

Separate public assets from private research material. Public assets contain only admitted values, original charts/text and required credits. Private evidence may contain extraction notes, provenance decisions, hashes and permitted source snapshots. Do not publish private account details, tokens, personal paths or correspondence. A private storage location does not itself authorise redistributing upstream material.

Keep permanent deliverables in the saved-file/repository record used by the project. Downloads are temporary transport, not the canonical source. This research packet contains authored records only; no third-party scientific CSV/PDF was newly downloaded and preserved as a validated source payload for this spec. If later assessment downloads sources, record canonical location, size and checksum before authorised cleanup. Never claim a local raw file is available when only its web-rendered table was read.

## 10. Verification register and explicit uncertainties

| ID | Finding / open question | Status and next action |
| --- | --- | --- |
| V01 | Original quoted claims refer to biomass, with carbon units in 2018. | Verified at paper level; check selected production extraction and wording. |
| V02 | “83% since civilisation began” hides incompatible historical baselines. | Wording correction required. Do not admit that headline unchanged. |
| V03 | Later wet-mass estimates are methodologically different from the carbon comparison. | Verified distinction. No cross-study trend by subtraction. |
| V04 | 2023 population-report methods were contested and defended in 2024. | Both primary letters read. Keep debate and correction/version note accessible. |
| V05 | A complete bird data extraction from the primary supplement. | OPEN. Bird panel can wait independently of mammals. No claim of a new 2026 bird estimate. |
| V06 | Per-series endpoints and annual values for the 2025 history. | PARTIAL. Marine rendered CSV reaches 2022; all selected series still need byte-level validation and alignment. |
| V07 | Papers' licences versus repository software licences. | Verified CC BY-NC-ND article terms and MIT repository texts; no figure adaptation approved. |
| V08 | Rights to publish exact selected repository outputs and upstream-derived material. | OPEN by file/product. Write a specific rights decision or use an admitted aggregate-fact route; do not assert blanket clearance. |
| V09 | Direct IUCN registration and terms. | Account/key requirement and current terms verified; no account/key/API test or waiver. Conditional scope only. |
| V10 | Immutable source pins, downloaded file sizes and SHA-256 values. | OPEN for scientific input files. Browsing and short visible revisions are not byte-level proof. |
| V11 | Current-main placement, payload cost, accessibility and regression checks. | OPEN until implementation assessment; no production code reviewed here. |
| V12 | Exhaustiveness and coverage of category definitions, uncertainty and historical baseline. | Mandatory admission check for each chosen product. Unknowns remain explicit. |

The register is component-specific. An unresolved bird supplement or optional API waiver must not block a separately justified static mammal comparison. Conversely, filing this spec does not close any open item or grant source-proof PASS.

## 11. Delivery increments and backlog relationships

Keep one parent entry, with independently selectable increments:

| Increment | Concrete deliverable | Prerequisites |
| --- | --- | --- |
| A — bounded source assessment | Chosen mammal edition; extraction table; rights decision; pinned files only if needed; uncertainty and wording review; current placement proposal. | Explicit selection of this work. No production change. |
| B — static global mammals | Dated comparison, absolute table, original proportion chart and source drawer. | A passed for its selected inputs; normal candidate review/approval. |
| C — birds | Separately dated poultry/wild-bird biomass comparison. | Bird supplement/data and rights verified; does not require historical mammals. |
| D — mammals since 1850 | Reconstructed absolute series, supported intervals and dated explanatory context. | Historical outputs, definitions, temporal coverage and rights separately admitted. |
| E — optional later research | Species contributions, regional density or other life groups. | New bounded assessment; no inherited permission or resolution claim. |

The single backlog remains authoritative. Check for an existing biomass/Animals entry before assigning a new ME/SPEC number. Existing Animals UI work may supply the presentation pattern; global occurrence records cannot supply population or biomass totals. Evidence-inspector relationships, reconstructed geography, pollination and any paused workspace programme are not prerequisites for this panel.

This filing must not reorder or interrupt the active precipitation source-proof work or silently resume held programmes. The next action proposed here is source assessment when selected, not implementation approval.

## 12. Acceptance, review and handover

Before a preview can be presented as scientifically ready:

- A reviewer can reproduce every displayed number from the cited primary locator or admitted pinned file and documented calculation.
- Units, denominators, group exclusions, reference periods and study editions remain visible and consistent across chart, table, tooltips and mobile views.
- Deliberate incompatible-unit, duplicate-category, missing-input and wrong-reference-period cases fail admission; they cannot silently produce a plausible chart.
- Rounded shares reproduce the chosen input table within the documented rounding policy. Historical change uses a supported common series; no study-publication timeline is substituted.
- Intervals retain their actual meaning. No synthetic share interval, unsupported historical band or unexplained point precision is introduced.
- Bird and historical additions can be absent without broken controls or placeholders implying zero.
- Article/asset/output rights are recorded for the shipped material, required notices are included, and unadmitted upstream data are absent from public bundles.
- The source drawer includes the methods dispute in proportionate language, accessible citations and a source-access failure state.
- Responsive, keyboard, contrast, focus and table-equivalent checks pass on the reported device/browser scope. Existing Animals/application regression checks are appropriate to the actual code change.
- Payload/storage costs and served-manifest changes are measured; no unapproved collector or dependency is introduced.

The candidate packet must identify exact code/data revisions, source proofs, unresolved limits, checks performed and checks not performed. Follow the project's existing independent-review and exact-candidate approval process for any production action. A spec review, a browser access success and a numerical example are not a deployment approval.

Filing handover: store this spec and the accompanying source-check record, keep the authored evidence ZIP private, link them from one master-backlog row, preserve the uncertainty register and leave this work UNSELECTED until deliberately chosen.
