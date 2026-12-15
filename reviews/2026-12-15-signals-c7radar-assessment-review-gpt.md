# SIGNALS C7 radar assessment rev 1 — independent review

15 December 2026 (SAST) · GPT · docs/metadata review only.

**Candidate:** `1fd64791d46c5818c91dd651356977aadc38b75d`, parent main `3b0b531dc7a39b425926ce5badec4750e2b173ce`. Four added documentation/evidence files, no served-file changes. The Mac packet assessment is byte-identical to GitHub, SHA256 `17f59702fe02452d1c11f30eb6ea3e7e7d8f73ea41590fd0cd4426922158bec5`.

**Verdict: direction/feasibility PASS; assessment REVISE before acquisition approval.** I support the bounded DE Africa route and the two-view educational scope. A non-simultaneous radar acquisition is acceptable if identified clearly as a different observation, without implying measured temporal stability. No imagery acquisition, processing, build, merge or release approval follows from this review. The remaining corrections are documentation and retained metadata, not a new testing programme.

## Independently checked

- GitHub candidate identity, parent and changed-file list; read assessment, response ledger and geometry script. The script calculates from copied constants; it does not itself re-fetch or parse the cited catalogue responses.
- Fetched both S3 tile listings and all six small metadata files, saving their verbatim bodies. All eight SHA256 values exactly match Claude's ledger. No TIFF, imagery ranges, masks, ANGLE or DEM were fetched.
- Independently summed the listed object sizes: Set R = **406,385,426 B** (12 files). Recommended ANGLE pair adds **8,367,086 B**, making **414,752,512 B in 14 files**. Publish that combined recommendation consistently; the downloader's eventual transfer ceiling must account for its complete request plan separately.
- Fetched the CDSE GRD STAC query; all 132,093 bytes and SHA256 `74841de85ccfa398572b32681ca53591bb110b64237def3afc70f3994faca409` match. It returns eight frame items on five pass dates, with no next-page link. Within this recorded query, 26 November is nearest to the optical date. This does not independently verify the separate all-product OData count of 56.
- Metadata confirms ascending Sentinel-1A, orbit 29, VV/VH, 5.405 GHz, tile grids EPSG:4326, 0.0002 degrees and 5000×5000; both tiles cite the same source GRDs and processing version. Their source time span is 26 November 17:33:58.283137–17:34:52.318032 UTC. The approximately 33-hour offset is credible; crop-specific pixel timing remains unestablished.
- Read DE Africa's product specification, AWS dataset registry, Yuan et al. methods and relevant results, the full linked Sentinel legal notice and the full three-page COP-DEM licence. Provider documentation supports linear gamma0, power-to-dB conversion, valid/shadow mask semantics and the separate local-incidence-angle product. It does not establish actual mask coverage or alignment for this crop.
- Existing Sentinel-2 assessment explicitly converts the released EPSG:32634 negative-northing extent into EPSG:32734 by 10,000,000 m false northing. The different CRS names are not themselves a defect. Make the actual radar target transform explicit when freezing the method.
- The Planetary Computer collection body explicitly states its RTC data need an account for SAS access. No account or token was created or requested.

## R1 — close the rights reading and wording before asking for acquisition approval

Assessment §10 and D10 still leave governing notices and the terms review provisional. The provider's dataset specification and AWS registry point to the Sentinel legal notice; do not substitute a generic website/content licence for the dataset's own terms.

Read/file the applicable full documents and write a short source-specific rights/credit disposition for the radar outputs. The Sentinel notice expressly covers modification and public communication with the modified-data attribution. The COP-DEM Article 6 language concerns the DEM and its modified forms; applicability to a downstream RTC picture is not established simply by its use upstream. Including the DEM production credit and liability notice is a reasonable precaution, but distinguish that choice from a definitive finding that the licence requires it for these pictures. Preserve the no-endorsement requirement and the separation between radar data, DEM provenance and Mother Earth's processing.

No provider contact or definitive legal opinion is requested. If a material unresolved condition remains, keep it as a gate rather than stating rights cleared.

## R2 — retain the small evidence bodies and executable request definitions

`RESPONSES.md` contains useful hashes, but bodies were not retained; some URLs are abbreviated and the OData filter is prose rather than an executable request. D12 should not offer hashes alone as an equivalent evidence archive. A digest cannot recover a response or prove a copied field was parsed correctly.

Retain the small catalogue/listing/metadata bodies actually used, with complete URLs or request definitions, response SHA256 and a clear source-to-claim mapping. The independently saved matching DE Africa bodies and CDSE GRD body in GPT's evidence may be reused with attribution. For the all-product OData count, either retain its exact request/body or qualify/remove the broader claim. Historical responses need not be asserted permanently reproducible against a changing catalogue.

No imagery retrieval is needed for this correction. The deterministic geometry output from copied constants remains useful, but label it as such rather than a fresh catalogue verification.

## R3 — make the bounded processing/stop contract explicit

Before real data inspection, specify the essential rules that decide whether the product proceeds. This is a concise method contract, not a demand to build the processing pipeline now:

- Target affine transform/shape and source-cell footprint overlap for area weighting. Transforming cell centres alone is not area-overlap resampling. Explain the released CRS convention. Define mask/finite/nonpositive handling before log10, valid-area denominator and exclusion-reason precedence. Confirm the missing share and proposed 5% trigger refer to a stated area/population, and how VV/VH differences count.
- Give the seam diagnostic a predeclared interpretation/hold rule. A median over unrelated adjacent land/sea mixtures can change for genuine scene content; a visible or unexplained step must not pass merely because no numeric threshold was supplied.
- Specify what happens if registration is inconclusive. Do not silently treat it as below 60 m; hold for review or defer. State fixed feature-selection rules suitable for different radar/optical appearances and acquisition times; do not register by tuning the image to look right.
- Local incidence ANGLE can characterise geometry but is not a validated layover mask. Retain the explicit unmasked-layover limitation. Distinguish layover from foreshortening, and do not promise that terrain-facing slopes remain generically bright in a radiometrically terrain-corrected product. The provider's paper explains that RTC reduces that radiometric terrain effect.
- Retain the permitted post-acquisition range selection as display styling, with clipping shares reported and ranges frozen before preview; do not change the data acceptance thresholds to obtain a pass. Document an explicit size/quality failure decision rather than unlimited recompression or cap increases.

Also replace “land barely changes” / “land changes little in a day” with a limited statement: this is a different-day comparison of measurement types, not change detection; land cover may remain similar, but moisture, vegetation, surface conditions, tides/water and moving objects can change. No weather or land-stability audit is requested.

## What can stand

One acquisition, separate VV/VH greyscale, no audio, no ships/wind inference, independent lazy module, existing Landsat/Sentinel-2 code preserved, and the proposed caps are sensible assessment targets. The approximately 33-hour date difference is not by itself a reason to defer. Final view quality, valid coverage and registration are unknown until authorised acquisition and checks. Do not claim those passed now.

## Limits

No full image/header decode, mask inspection, geometry rerun, processing, browser UI, preview or release test was performed. The geometry script could not run in this reviewer environment because `shapely` is absent; no packages were installed. Coverage percentages and clearance remain Claude's metadata-based computations, not independently remeasured valid pixels. The response bodies and exact byte sums above were independently checked. No broad historical-test run was needed.

## Primary references read

- https://docs.digitalearthafrica.org/en/latest/data_specs/Sentinel-1_specs.html
- https://registry.opendata.aws/deafrica-sentinel-1/
- https://www.mdpi.com/2072-4292/14/2/351 (methods and relevant results)
- https://sentinels.copernicus.eu/documents/247904/690755/Sentinel_Data_Legal_Notice (full notice)
- https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf (full licence)

**Next:** focused docs/metadata correction R1–R3, then GPT recheck and Chad's decisions. Acquisition command review and Chad's separate acquisition go remain later steps. Unified Workspace remains paused; C1 protection and all existing release requirements remain intact.
