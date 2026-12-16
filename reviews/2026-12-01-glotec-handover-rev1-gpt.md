\# Mother Earth — GloTEC ionosphere layer

\## Claude implementation handover — Rev 1, 1 December 2026



\## 1. Purpose and authorised next step



Assess NOAA GloTEC as a new Mother Earth feature: a globe layer showing estimated vertical Total Electron Content (TEC), accompanied by observation support.



Place the explanation/replay in SIGNALS, with an optional Earth-now layer if the assessment supports reliable collection.



Roles:

\- Chad owns and approves.

\- Claude implements and tests.

\- GPT independently reviews.



Begin with source access, a bounded numerical sample and a written proposal. This handover authorises that assessment, not a production release.



No merge to main, deployment or recurring production collector without Chad’s explicit approval of the exact candidate.



Inspect the current project before proposing controls or pages. Reuse the existing globe, layer controls, source register and freshness conventions.



\## 2. Scientific meaning and classification



TEC is an electron column, measured in TECU:

1 TECU = 10^16 electrons/m².



Verify that the selected numerical variable represents vertical TEC before labelling it that way.



GloTEC combines ground GNSS and satellite radio-occultation measurements with an ionospheric background model.



Classification:

“Modelled — informed by observations”

Use the project’s established equivalent if required.



It is not a direct measurement at every pixel.



The documented default horizontal grid is 2.5° latitude × 5° longitude. Actual file coordinates and metadata govern decoding.



NCEI documents the global operational archive from February 2025.



Scope:

Broad ionospheric conditions relevant to radio propagation.



TEC does not directly measure:

\- Atmospheric temperature or surface warming.

\- Radiation exposure.

\- Auroral visibility.

\- Local GPS outages.

\- Artificial modification.



It does not identify the cause of a disturbance.



\## 3. Actual sources and rights



Primary product documentation:

https\://www\.spaceweather.gov/products/glotec



NOAA TEC explanation:

https\://www\.spaceweather.gov/phenomena/total-electron-content



Numerical output directory linked by NOAA:

https\://services.swpc.noaa.gov/products/glotec/



Archive documentation:

https\://www\.ncei.noaa.gov/products/space-weather/ionospheric-program/total-electron-content



Archive portal linked by NCEI:

https\://www\.ncei.noaa.gov/cloud-access/space-weather-portal/download?inst=GLOTEC&products=glotec&sat=SWPC-Models



Official quicklook examples:

https\://services.swpc.noaa.gov/images/animations/glotec/100asm_urt/latest.png

https\://services.swpc.noaa.gov/images/animations/glotec/ray_urt/latest.png



NWS reuse and access policy:

https\://www\.weather.gov/disclaimer



NOAA documents NetCDF and JSON outputs.



Discover actual file links from the directory or portal. Do not invent filenames, cadence, anomaly variables or JSON schema.



The NWS policy generally permits reuse of its web information unless exceptions are stated. Check the selected file’s attributes and product-specific terms.



Retain attribution and third-party notices. Record read dates. Identify Mother Earth’s processing and imply no NOAA endorsement.



Do not describe everything as CC0.



\## 4. Access failures and Chad’s VPN plan



GPT’s checks on 1 December 2026:



READABLE:

\- GloTEC product documentation.

\- TEC explanation.

\- Archive documentation.



FAILED:

https\://services.swpc.noaa.gov/products/glotec/



Returned HTTP 403 through both web retrieval and direct Python HTTP access.



BROWSER REQUIRED:

The NCEI archive portal returned a JavaScript-required application shell. No numerical file was obtained. This does not establish an authentication requirement.



QUICKLOOKS:

The two image links were retrievable through web retrieval. They were not numerically validated against a source file.



Chad has a VPN and will enable it when Claude begins source access. Retry the public NOAA route through the authorised browser with the VPN available.



The 403 has not been diagnosed as geographical blocking. VPN success is not guaranteed.



If access remains denied, record the response and consult NOAA’s public access guidance. Do not rotate endpoints to defeat an explicit restriction.



No account, subscription or API-token requirement has been established. Do not invent one or create accounts. Report any actual requirement encountered.



IMPORTANT:

Browser access through Chad’s VPN does not establish that Claude’s container or Cloudflare Worker can fetch the source.



Test the intended production collection route separately. Do not promise automatic updates based only on a successful Mac/browser download.



\## 5. Bounded sample and evidence packet



Discover:

\- File inventory.

\- Timestamps and sizes.

\- Variable descriptions.

\- Product README and metadata.



Before a substantial transfer, tell Chad what will download and approximately how much, following the project’s established convention.



Fetch the smallest suitable numerical sample containing:

\- TEC.

\- Observation-support information.



If these are separate products, require matching model times and grids.



Add one neighbouring timestamp only where needed to establish temporal structure.



Record:

\- Exact source URLs and redirects.

\- Retrieval time in UTC.

\- Bytes and SHA-256.

\- Publisher checksum, where available.

\- Product/version.

\- Model valid time and creation time.

\- Units and dimensions.

\- Coordinates and grid registration.

\- Missing/fill values.

\- Scale/offset and valid ranges.

\- Licence attributes.



Distinguish a locally calculated hash from a publisher-verified checksum.



Decode the actual NetCDF/JSON. Check:

\- Latitude order.

\- Longitude convention.

\- Seam duplication.

\- Pole handling.

\- Cell versus grid-node positions.

\- TEC units.

\- Numeric encoding.

\- Support-field alignment.



Inventory finite, missing and unusual values. Do not silently clip unexplained values.



Cross-check a few numerical locations against another representation where available. A NOAA picture comparison can establish broad placement/colour consistency, not numerical accuracy.



Do not run the full GloTEC model.



\## 6. Proposed globe display and readout



Optional TEC colour overlay, off on load.



Use one fixed colour scale across all displayed times. Select its bounds, overflow handling and precision after inspecting actual samples.



Avoid a “danger” palette. Distinguish missing TEC from finite zero.



Prefer painting the Earth surface.



A slightly raised shell is acceptable only as an explicitly labelled display aid. Its altitude is illustrative, not the altitude of the electron column.



No volumetric plasma animation in v1.



Click/tap readout:

\- Latitude/longitude and source grid cell.

\- Estimated vertical TEC, with units.

\- Observation-support category.

\- Model valid time.

\- Retrieval time.

\- Product/version and source link.

\- Any interpolation or aggregation Mother Earth applied.



No street-level precision, outage prediction or claimed measurement at a single altitude.



Do not infer a 3D density field from a 2D TEC product.



Reuse existing picking and layer conventions without disrupting earthquake markers or sibling layers.



\## 7. Observation support is part of the feature



NOAA describes quality_flag as a capped observation-count-based summary.



It is not:

\- A percentage confidence score.

\- An uncertainty interval.

\- A calibrated accuracy grade.



Verify the actual field’s metadata and values before assigning categories.



Retain support with every TEC frame.



Where the documented flag indicates no observations, explain that the estimate relies on background modelling.



This is not a measured zero and does not necessarily mean no instruments exist nearby.



Offer “Observation support” as a separate view. Keep support visible in TEC readouts.



Prefer source-value categories over invented “good/bad” labels.



Unknown support must be different from confirmed zero observational support.



If the numerical file lacks support, resolve the companion product or explicitly assess a degraded TEC-only preview. Do not silently ship it as fully supported.



\## 8. Optional anomaly view



NOAA publishes an anomaly against a 30-day median.



Before implementation, establish:

\- Difference, ratio or percentage?

\- Exact reference calculation?

\- Units?

\- Meaning of zero/reference value?

\- Matching grid and timestamp?



Do not infer the formula from a PNG legend.



Do not construct “NOAA anomaly” from an incomplete Mother Earth rolling cache.



If an authoritative numerical anomaly is available with documented meaning and matching time/grid:

\- Use a separate diverging scale.

\- State the baseline.

\- Preserve its source definition.



Otherwise defer the globe anomaly. A dated, unaltered NOAA quicklook may be a separate assessment aid.



Anomaly colours must not become local disruption warnings.



No synthetic risk score blending TEC, anomaly and observation support.



\## 9. Time, replay, Kp and daylight



Verify actual:

\- Valid-time spacing.

\- Latency.

\- Update behaviour.

\- Available retention.



This handover does not establish a cadence.



Start with one dated sample.



Add a short replay only after aligned successive frames are obtainable.



Replay requirements:

\- Actual timestamps.

\- Gaps remain gaps.

\- No temporal interpolation in v1.

\- Fixed colour scale.

\- Pause and seek controls.

\- Reduced-motion behaviour.



Kp may appear as separate context, carrying its own interval and source.



Do not attach current Kp to an old replay frame. Align historical context to the correct interval or omit it.



Day/night is computed context. Use the selected time and label it “computed”.



It does not establish why a particular TEC feature formed.



Keep imagery date separate from model time.



Clearly distinguish a SIGNALS historical replay from an Earth-now latest snapshot, even if they share rendering code.



\## 10. Collection, hosting, freshness and costs



Preferred production proposal:

One bounded collector fetches source data, validates it and publishes compact assets through the existing hub/R2 pattern.



Browser clients use Mother Earth’s assets rather than repeatedly downloading NOAA source files.



Pin build dependencies.



Test the actual Worker/container collection route anonymously and independently of Chad’s VPN.



Check:

\- Request and body size.

\- Decode feasibility and CPU.

\- Source access policy.

\- Reliable availability.



If automatic acquisition fails, propose:

\- A dated static feature; or

\- A compatible collection route with measured availability.



Do not quietly make the home Mac a permanent dependency.



Publish a time-consistent manifest for TEC, support and any anomaly:

\- Integrity hashes.

\- Dimensions.

\- Version.

\- Valid and retrieval times.



Reject incomplete or mismatched sets atomically.



Set polling, freshness and retention from observed cadence and NOAA guidance.



On collection failure:

\- Preserve the last good set with its original time.

\- State the failure.

\- Withhold the layer after the agreed age limit.



A fresh retrieval never makes an old model time current.



Measure source bytes, transformed bytes, browser cost, collector work, requests and retained storage before estimating ongoing cost.



Budgets are proposed engineering choices, not established source facts.



\## 11. Validation and review requirements



Focused checks must catch:

\- Reversed grids, seam/pole errors and incorrect registration.

\- Units, scaling and fill-value mistakes.

\- Zero confused with missing.

\- TEC and support from different times or grids.

\- Unknown support confused with zero support.

\- Invalid, missing and stale assets.

\- Failed refresh corrupting the last good set.

\- Colour-scale changes during replay.

\- Readout values inconsistent with displayed cells.

\- Aborted loads or rapid switches affecting sibling layers.



Independently reproduce selected source values through the transformation into the click readout.



Report quantisation and interpolation.



Conversion agreement is not scientific accuracy.



Verify attribution, classification and timestamps.



Report actual platform checks:

\- Supported desktop browser.

\- Phone.

\- Safari.

\- Touch.

\- Screen reader.



Keep untested platforms explicit.



Supply measured payload/performance evidence.



Keep:

\- Original source identities.

\- Checksums.

\- Build instructions.

\- Source-register entry.

\- Validation evidence.

\- Reviewer packet.



No synthetic or generated data presented as NOAA observations.



\## 12. Delivery chunks and Claude’s first reply



CHUNK A — ACCESS AND SAMPLE ASSESSMENT



Use Chad’s VPN plan, discover real files, decode a bounded sample, establish support semantics, rights and production-route feasibility.



Return findings and a proposal for review.



No UI build or recurring production job yet.



CHUNK B — DATED BRANCH PREVIEW



After the assessment/proposal is accepted:

\- One TEC frame.

\- Observation support.

\- Numerical readout.

\- Timestamps.

\- Legend.

\- Source record.



Establish numerical consistency and placement before animation.



CHUNK C — REPLAY



Add a bounded real sequence, gaps, controls and correctly aligned context.



Measure its payload.



CHUNK D — LATEST LAYER



Only after reliable scheduled acquisition is demonstrated and the proposal accepted, integrate collection and freshness into Earth now.



Anomaly remains a separately gated addition.



CLAUDE’S FIRST REPLY SHOULD STATE:



1\. Current project/branch and relevant existing globe/SIGNALS code.

2\. Which public sources work with the VPN, and through which environment.

3\. Exact proposed sample files and total download size, or remaining discovery steps.

4\. Established registration, licence and other access requirements.

5\. Outstanding scientific/schema questions.

6\. Whether automatic collection is feasible independently of the VPN.

7\. The bounded assessment steps next.



UNRESOLVED TODAY:



\- Numerical filenames and schema.

\- Sample-file sizes.

\- Actual cadence and latency.

\- Anomaly encoding.

\- Numerical support-field validation.

\- Anonymous versus authenticated file delivery.

\- Dependable production access.



Proceed with assessment within the authorised scope.



This document, GPT’s review and a proposed approval line are not Chad’s production approval.