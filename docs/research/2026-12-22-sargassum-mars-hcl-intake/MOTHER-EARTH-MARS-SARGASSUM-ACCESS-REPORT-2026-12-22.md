# Mother Earth — Mars and Sargassum access report
22 December 2026 · Final report of this bounded access check

## Outcome and authority

Research tabs have been closed; the final extension listing contained no remaining research tabs. Unrelated user tabs were left alone. No payment, provider enquiry, code change, repository write or deployment was made. Chad created/signed into accounts himself during the browser session. This report does not select either feature for implementation.

The browser was verified by the extension as Chrome. Chad reported a Netherlands VPN connection. Results below establish what worked in that browser/session; they do not isolate VPN effects. There was no same-browser VPN-off comparison, and sign-in state changed during the tests.

## Verified results

| Source | Observed outcome | What this does not establish |
|---|---|---|
| Mars supplementary PDF | The paper's supplement opened in Chrome's PDF viewer; its title/cover and 44-page count were visible. No paid-access request was observed. | Table S1 and all figures were not inspected; numerical arrays and saved PDF bytes remain unverified. |
| ESA PSA | Public ACS search returned records while sign-in controls were visible. A raw MIR product reached a download confirmation displaying 40.93 MB. | This was a general archive-access sample, not one of the paper's verified observations. Transfer and scientific contents were not checked. |
| USF historical data | Signed-in dataset page exposed two files; XLSX and DOCX previews were readable and explicitly labelled CC BY 4.0. | No logged-out control was run. Registration has not been proved mandatory. Original file downloads/hashes were not independently validated. |
| Copernicus licence | Full English service/licence text opened through Chrome. | Product-specific upstream notices still need checking against chosen files. |
| Copernicus authentication | Download form initially required login; after Chad signed in it unlocked and displayed signed-in state. | Unattended Toolbox authentication has not been tested. |
| Copernicus subset | One-day, 1-degree-square subset was selected with nfai and flag_nfai; Download entered a downloading state. Site generated an automation command. | Saved NetCDF bytes, successful transfer and scientific content were not verified. |

### USF files

Source: https://digitalcommonsdata.usf.edu/datasets/zcyd5wvncc/1
DOI: https://doi.org/10.17632/zcyd5wvncc.1

Inventory displayed by provider:
- READ ME.docx — about 250 KB.
- Sargassum_biomass_subregions.xlsx — about 37.5 KB.

The workbook preview showed time plus NSS, SSS, GSR, ACR, GASB and NW_GoM biomass columns, with a stated unit of million metric tons; displayed records ran from March 2000 to February 2024. The README explained the estimation method and referred to a region figure. This supports a regional historical chart. It does not supply a historical gridded globe series.

Provider-displayed XLSX SHA-256:
2f3a57f3b9e2badf38eb70940c8bf3e4942f284fa17c625d49e4f5e49019878f

Provider-displayed DOCX SHA-256:
1f7b9d5b7d3886495dd03c60acecfe6e23ce4a613b2d7250bde3e87ddab2bea7

These are provider claims, not checksums computed from acquired local files.

Bulk ZIP navigation ended with Chrome ERR_BLOCKED_BY_CLIENT on the provider's storage destination. No browser protection was disabled and no workaround was used. This is not a payment demand.

### Copernicus

Product: MULTIOBS_GLO_BGC_SURFACE_NRT_015_016
DOI: https://doi.org/10.48670/mds-00363
Licence: https://marine.copernicus.eu/user-corner/service-commitments-and-licence

The licence grants free rights to make derivatives and redistribute products, subject to its conditions. Visible credit with product DOIs and records tracing usage are required. Retain the full notice at acquisition; no licence acceptance was submitted by the assistant.

Selected sample:
- Dataset: cmems_obs-mob_glo_bgc_nrt_mr_multi_P7D-m.
- Version exposed by the UI: 202611.
- Reference date: 21 December 2026.
- Longitude: -61 to -60; latitude: 10 to 11.
- Variables: nfai and flag_nfai.
- UI-estimated size: 80.81 kB, not measured downloaded bytes.

The selected version's available range ran from 1 October through 21 December 2026 in the unlocked form. Do not equate this version range with the entire product archive. The current service list included VIIRS and versioned endpoints beyond the older manual's inventory; recheck current versions and notifications before ingestion.

The generated command was inspected, not executed. The Automate dialog is instructions, not a payment screen or proof of a completed download.

### ESA

Archive: https://psa.esa.int/psa/
Supplement: https://www.science.org/doi/suppl/10.1126/sciadv.aeb9422/suppl_file/sciadv.aeb9422_sm.pdf

General access sample:
urn:esa:psa:em16_tgo_acs:data_raw:acs_raw_sc_mir_20260622t061947-20260622t063114-38269-1-1::4.0

The confirmation's 40.93 MB is file size. No ESA price/subscription was established. This result does not clear rights or identify the paper's final retrieved HCl profiles. A first CaSSIS-ID search returned no matches; that does not prove the observation is absent or proprietary. Bern's separate observation-browser navigation did not complete successfully.

## Remaining limits

- Browser PDF export could not save a local artifact in this runtime.
- Browser download-history inspection was rejected by the browser-control URL policy. No alternate method was used to bypass it.
- Therefore transfers lacking receipts remain unverified.
- No raw scientific data, browser screenshots or signed storage URLs are included in this packet.
- No real-phone, Safari, Firefox, performance or scientific-retrieval validation occurred.
- Other source questions in the specs remain open unless explicitly resolved above.

## Project use

Apply the factual access updates to the existing project baseline. Preserve its independent gates, rights checks, small first proof and review/approval process. Do not treat successful browsing as source ingestion or feature approval.
