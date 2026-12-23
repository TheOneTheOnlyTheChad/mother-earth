# Weight of Life — source checks and evidence limits

Date: 23 December 2026. Companion to revision 1 of the Mother Earth specification. This is a research/access/rights record, not a scientific input-file validation or implementation review.

## What was checked

The three central papers (2018, 2023, 2025), the 2024 critique/reply and an older-baseline perspective were read through primary sources. Connected Chrome supplied readable full pages where ordinary web retrieval failed. Public access worked without creating an account. No VPN state or necessity was established by these checks.

The public 2018 repository's MIT licence was read. The 2023 and 2025 GitLab licence files were also read in full: both display MIT text with copyright 2023 Milo Lab, Weizmann Institute of Science. Article licence information for the three core papers is CC BY-NC-ND 4.0. These are different grants applying to different material.

The current IUCN terms page was readable in Chrome and labelled v3.1, June 2024. Its API v4 home and help pages were read. The home page requires a website account and requested key, restricts commercial API use, and directs users to check permission before caching. The terms restrict reposting/redistribution and include attribution/version and product-copy obligations. No account, key, token request, API call or permission waiver was obtained. This upstream route is conditional and is not necessary to read or cite a paper's global aggregate findings.

## Source ledger

| ID | Primary source | Observed access and boundary |
| --- | --- | --- |
| S01 | [2018 paper](https://doi.org/10.1073/pnas.1711842115), [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6016768/), [Caltech](https://authors.library.caltech.edu/records/cgg81-yrq25) | Main text/PDF read; licence checked. No new source payload archived in this evidence packet. |
| S02 | [2018 supplement](https://authors.library.caltech.edu/records/cgg81-yrq25/files/pnas.1711842115.sapp.pdf?download=1) | Identified through primary record. Detailed bird extraction and supplement retrieval remain open. |
| S03 | [2018 repository licence](https://github.com/milo-lab/biomass_distribution/blob/master/LICENSE) | Full MIT text read. No archive pinned or run. |
| S04 | [2023 paper](https://doi.org/10.1073/pnas.2204892120), [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10013851/) | Full paper and licence disclosure read in Chrome. Exact production extraction not admitted. |
| S05 | [2023 repository](https://gitlab.com/milo-lab-public/mammal_biomass), [licence](https://gitlab.com/milo-lab-public/mammal_biomass/-/blob/master/LICENSE.txt) | Public project and full licence text read. Visible root revision: 7dc16868e5962a0c9ab583cc540c943b8f066ca0, dated 25 October 2023. This records a displayed revision, not a downloaded-byte verification or selected data edition. |
| S06 | [2025 paper](https://doi.org/10.1038/s41467-025-63888-z), [publisher](https://www.nature.com/articles/s41467-025-63888-z), [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12559707/), [Caltech](https://authors.library.caltech.edu/records/yfmh7-8bw75) | Full text and article rights read. Figure assets not imported. |
| S07 | [2025 repository](https://gitlab.com/milo-lab-public/mammal_biomass_since_1850), [licence](https://gitlab.com/milo-lab-public/mammal_biomass_since_1850/-/blob/main/LICENSE.txt?ref_type=heads) | Root and full MIT licence read. Short visible main revision 737cbbbe is a lead, not an immutable full pin. |
| S08 | [2025 results](https://gitlab.com/milo-lab-public/mammal_biomass_since_1850/-/tree/main/results?ref_type=heads), [marine CSV](https://gitlab.com/milo-lab-public/mammal_biomass_since_1850/-/blob/main/results/total_marine_biomass.csv?ref_type=heads) | Rendered directory/table read, not raw CSV download/parse. Listing reported 29.31 KiB for the marine CSV. Observed Year and baseline/lower/upper mass columns, with last visible year 2022. No checksum supplied or validated. |
| S09 | [Santini et al. critique](https://doi.org/10.1073/pnas.2308958121), [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10823252/) | Full letter read; no reproduction licence audit or asset reuse proposed. |
| S10 | [Greenspoon et al. reply](https://doi.org/10.1073/pnas.2316314121), [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10823233/) | Full letter read; its correction/version implications need checking against the chosen outputs. |
| S11 | [Manzano et al. perspective](https://doi.org/10.1038/s44185-022-00005-z) | Primary paper read. Context for baseline uncertainty, not a replacement global census. |
| S12 | [IUCN terms](https://www.iucnredlist.org/terms/terms-of-use), [API home](https://api.iucnredlist.org/), [API help](https://api.iucnredlist.org/help) | Current rendered terms and registration instructions read. No authenticated access or upstream data collection. |
| S13 | [CC BY-NC-ND 4.0 deed](https://creativecommons.org/licenses/by-nc-nd/4.0/) | Deed read. Licence scope must be applied to the actual intended asset, not treated as universal data clearance. |

The 2025 results listing also exposed `human_and_domesticated/`, `marine_model_results/biomass/`, `wild_land/`, `observation years.csv`, and `wild_terrestrial_biomass.csv`. These are discovery leads only. No claim is made that every file was read, its data are sound, or its redistribution is cleared.

## Corrections and admission decisions

- The original percentages are proportions of estimated mass, not proportions of species or individual animals.
- The 2018 historical claim does not support a common “civilisation began” date. It needs explicit terrestrial/marine baseline wording.
- The 2023 paper's abstract rounds land/marine wild masses to 20/40 Mt. Detailed results use approximately 22/39 Mt. Do not mix those precision levels or use an erroneous 38 Mt marine point estimate.
- A 2025 publication date must not be used as the date of every input. In particular, the historical marine CSV extends through 2022; an all-series 2020 endpoint would be unverified.
- Current public repositories may contain revisions relative to the published analysis. The implementation assessment must select an internally consistent paper/output edition and explain corrections.
- The 2018 bird headline can be contextualised at paper level; a reproducible production bird extraction remains open.
- The method debate belongs in the evidence drawer. It does not justify replacing one uncertain total with an invented alternative.
- MIT repository licences do not silently grant rights to all upstream records. Original published-aggregate fact presentation and raw dataset redistribution require distinct decisions.

## Limits of this packet

This packet preserves authored specification and verification notes. It contains no full article reproductions, source PDF archives, raw scientific input CSVs, IUCN extracts, credentials, source screenshots or third-party software. Its manifest hashes only its own authored members. Those hashes do not prove that an upstream scientific input was downloaded or validated.

No account was created, no source code executed, no API data pulled, no scientific model replicated, no production code inspected, no application tests run, no site deployment performed, and no master backlog edited. The bounded backlog read used the current saved master to avoid duplicating related work; it is not a current-main audit.

The spec proposes a bounded, static global comparison first, with birds and history independently selectable. Source-specific open items remain open until the chosen assessment provides concrete evidence. File this research without changing the active work order.
