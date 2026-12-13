# SIGNALS C7 Sentinel-2 assessment rev 1 — independent GPT review

12 December 2026 (SAST). **REVISE before D1–D10/acquisition are frozen.** Support the two-instrument experience, approximately 14-minute timing correction, B8A choice, explicit missing thermal band and native-grid display direction. No account creation, image acquisition or build is authorized by this review.

## Exact identity and work performed

- Branch `signals-c7-assessment`, head **`948cd7125602acd6c643a616e3206e4889d1e4bc`**.
- Main **`1338ff1e139abcaa6012f064d7ec4832daeb1cc9`**, independently confirmed on the remote.
- Assessment 30,445 B, sha256 **`4a3eeef22232e3b609ca46dab6f1b4db4189afcfcd9488623644a622925b6f72`**. Mac/Git byte identity and both evidence hashes pass. Seven changed files, documentation/evidence only.
- Independently read both tile metadata and both product metadata XMLs from the named Earth Search metadata route. SENSING_TIME values, EPSG:32734, baseline 05.11, quantification 10,000 and offsets −1,000 agree with the captured fields. No raster or imagery range request was made. Metadata summaries/hashes are retained in this review evidence; this is not verification of CDSE image checksums.
- Independently checked crop area, grid/window arithmetic and table totals. Read primary ESA/CDSE documentation and existing §1 module/builder. Did not independently reproduce footprint intersections: full footprint arrays and executable geometry code are absent from the submitted evidence.

## Supported direction

A same-morning optical comparison is useful. B8A is the sensible NIR counterpart for the proposed spectral pairing; use each instrument’s real band names and no thermal inference from MSI. The different atmosphere corrections, spectral responses, angles and scene times are properly identified as limits. Independent metadata readings support the roughly 08:50 tile times, so the old datatake-start label must not be presented as Cape Town’s observation time.

The proposed modified-data credit is consistent with the Copernicus legal notice. CDSE’s documented OData download route requires authorization; anonymous catalogue access does not establish download access. No permission enquiry is indicated on the licence evidence read here.

## R1 — Preserve auditable coverage/time evidence and qualify the time bounds (§1–§2, §13)

`metadata-capture.json` does not contain the product GeoFootprint arrays; `computations.txt` abbreviates the geometry code. A reference to an external Science run is not a reproducible evidence packet. Save the exact relevant catalogue/STAC geometries, asset URLs/checksums and sufficient timing/grid metadata, with source URLs, retrieval times and hashes, plus runnable calculation code. No imagery is required to do this.

Distinguish **catalogue footprint coverage** from valid pixels after masks. “Neither 0%” in footprint intersections cannot establish a hole-free, quality-valid image. Actual crop coverage remains conditional on acquired masks/bands.

ESA’s L2A specification defines SENSING_TIME as the tile’s **average sensing time**. It is not the first or last crop-pixel timestamp. The northern datastrip begins far outside the crop. Keep “about 14 minutes later /approximately 08:50 UTC,” but do not label the 14:03.8–14:21.8 interval as established per-pixel crop bounds. State each metadata timestamp’s scope; precise crop bounds require a relevant line/detector timing model. No need to acquire a 24-MB timing model merely to support the approximate wording. Add a dated cross-reference from current §1 records to this correction, preserving the historical record.

## R2 — Address baseline-specific validity and pin the mosaic/aggregation (§3, §5, D4–D5)

The current official S2 Products page documents a swath-edge nodata artefact for products before **PB05.13**, potentially leaving artificial low-reflectance pixels. It recommends per-band **MSK_DETFOO** filtering where applicable. This pair is **PB05.11**. SCL and DN0/65535 alone do not resolve that known edge case.

Check applicability to this crop and split boundary; specify suitable detector-footprint/quality masks or another justified, verified edge exclusion. Add any required mask assets, provenance and bytes to the acquisition proposal. Do not assert that every crop pixel is affected, or silently replace the chosen products; establish relevance first. Read the applicable quality guidance directly, not only snippets.

Define “north where valid” precisely. Use one declared source-selection map for the band stack and its quality metadata; do not fall back independently by band or silently use a second product to evade a flagged pixel. Distinguish no-coverage/nodata from cloudy/invalid observations and predeclare how conflicting overlap masks are treated. Quantify overlap band and SCL differences and set a review/hold rule if they are substantial; “same datatake” alone does not promise identical Sen2Cor output.

Pin the 20→60-m processing order: mask the contributing native cells, combine reason flags, compute the declared band aggregation, apply the fixed reflectance stretch and clipping, then encode. Explain how the 20-m point readout relates to the 60-m picture; never imply its DN is the aggregate DN. Include fixtures for one excluded child, a split-edge hole, conflicting overlap classes and source-stack consistency.

## R3 — Finish the geometry/registration and optional-detail contract (§3.4, §6, §9, D3/D6)

The window arithmetic is sound **as half-open slices**: columns [834,1661), rows [655,1794), 827×1,139 cells; edges x250020–299640, y6192400–6260740. State the half-open convention explicitly. Preserve independent UTM extents, applying the false-northing conversion rather than equating the two EPSG codes blindly.

The 20-m colour-band products are already resampled from MSI’s native 10-m colour data; “no resampling” must mean no cross-instrument output warp. The proposed 3×3 aggregation and any diagnostic regridding should be stated honestly.

A phase-correlation diagnostic needs declared band inputs, land/cloud/edge masks, diagnostic grid and interpolation, windows, lag bounds and a confidence/consistency rule. Allow “inconclusive” when texture, masks or multiple peaks make it unreliable; it is not independent geolocation accuracy. Temporary 30-m diagnostic resampling is compatible with unshifted served pictures if explicitly separated.

A 2,560-m square is not an integer number of 30-m Landsat pixels (85⅓). Pin exact crop edges and each sensor’s intersecting cells; describe cropping/padding and nearest-neighbour display so the proposed 10-m/30-m inset truly shows the same extent/scale. Do not silently equate 85×30 m with 256×10 m. Keep D6 optional until its scope/route/cost is clear.

## R4 — Specify an implementable host bridge, transitions and load lifecycle (§6, §8–§9)

Current `signals-landsat.js` has read-only state getters and an `open()` action, but no subscribed view/cursor bridge or setter for the instrument-switch contract. Its state getter is not a complete synchronization protocol. Specify either a read-only event/snapshot bridge in the reviewed pattern or an equally concrete independent design. Identify required parent edits/SRI/budgets while preserving §1’s existing first-open asset requests.

Define switching while the host is loading/failed, cursor/view changes, hidden page/leave, retry and reopen. In particular “keep the view” cannot literally hold when switching from Landsat thermal to Sentinel-2: choose an explicit optical fallback with explanation and a return policy.

Carry a single absolute **20-second attempt deadline** through module, pinned asset bodies, hashes/schema, decode and final reveal; a bounded retry allowance per attempt; explicit failure states; capped decoded dimensions and concurrent image memory; generation retirement and one controller across repeated evaluation. Commit instrument/time/colour image/reasons/readout together, never a new sensor label over an old picture or mismatched underlay. “SRI + generation + pagehide” alone does not specify these guarantees.

Pin/check every image, reasons layer and table, not only the module. State first-use/reopen/per-view request inventories and 272,000-B planning cap semantics. Optional detail loads only on demand. Add targeted state-transition, tamper/schema, late module/hash/decode, rapid-switch and stale-underlay controls. This is an assessment contract, not a request to build now.

## R5 — Complete the bounded acquisition decision and compare regional routes (§4–§5, D1/D6/D10)

The table correctly sums to **205,098,672 B for 16 named files**, and optional B to **276,145,853 B**. However the required set also needs two product XMLs, the proposed route pilot adds a **53,907-B SCL60m** file not in Set A, and R2 may require detector masks. Give every planned request an exact endpoint/node identity and a per-file acceptance ceiling, including metadata/pilot, with a correct request count and combined ceilings. Explain whether the pilot is an additional retained input or merely a route test. The current 481,244,525-B A+B sum excludes those extras.

CDSE original files offer strong per-file provenance. “Smallest complete set” should be qualified as full original-file acquisition, not minimum useful regional transfer. The assessment already acknowledges windowed COG access. Compare that option fairly, especially before recommending 276 MB of full-tile colour files for a 2.56-km inset. Converted data/subsets can have recorded source/version/range provenance and local hashes even without an ESA checksum of the converted bytes. Do not claim they are equivalent to ESA originals. It is fine to retain CDSE as the recommendation after an explicit integrity-versus-transfer comparison.

Read the quota page now: current general-user IAD limits include 4 connections, 20 MB/s per connection and 12 TB/30 days, with 10-minute access tokens. An authenticated browser session does not itself prove an OData per-file save route; the official API specifies token authorization. Propose a separately approved setup/small-pilot stage if needed, with Chad handling sign-in and any credentials. Stop rather than automatically escalating to whole products/S3 keys or another source.

Use the established durable write-ahead/outcome checkpoints, streaming/body ceilings where supported, completion inspection on timeout and no automatic re-fetch. Specify bounded save batches and Mac hash verification; Python’s standard-library SHA3-256 is available for ESA image checksums. Metadata with malformed provider checksum declarations needs clearly labelled local hashes/provenance rather than a false provider-verification claim. Preserve the single-account/no-secret-disclosure workflow.

## Recommendations on D1–D10

Support D2’s optical/no-thermal scope, D7’s approximate time statement and D8’s fixed stretches. Support D3/D4/D5 in principle after the rules above are explicit. CDSE D1 is reasonable but conditional on a practical authorized route and complete manifest; D6 remains optional pending a fair regional-transfer comparison. D9 caps remain planning estimates; their lifecycle/request contract needs R4. D10 is still Chad’s separate acquisition go after the focused rev 2 review. No provider email or account creation is needed for these documentation revisions.

## Sources and evidence limits

Primary documentation read:

- ESA S2 Products: https://sentiwiki.copernicus.eu/web/s2-products (PB05.13 edge correction, prior-baseline caution, resampled resolutions and offset formula).
- ESA PSD v15.0 §3.13.3.1 (L2A tile average sensing time): https://sentiwiki.copernicus.eu/__attachments/1692737/S2-PDGS-CS-DI-PSD%20-%20S2%20Product%20Specification%20Document%202024%20-%2015.0.pdf?inst-v=0f5b269b-1e8e-45fa-879c-4de81a2a8e80
- ESA 29 Oct 2018 baseline notice: https://sentinels.copernicus.eu/-/update-of-copernicus-sentinel-2-level-1c-and-level-2a-processing-baselines-2
- CDSE OData: https://documentation.dataspace.copernicus.eu/APIs/OData.html
- CDSE tokens: https://documentation.dataspace.copernicus.eu/APIs/Token.html
- CDSE quotas: https://documentation.dataspace.copernicus.eu/Quotas.html
- Copernicus Sentinel legal notice: https://ads.atmosphere.copernicus.eu/licences/ec-sentinel
- AWS COG registry: https://registry.opendata.aws/sentinel-2-l2a-cogs/

Fresh XML reads are summarized with hashes in `checks/metadata-reads.json`. Northern/southern product XML byte sizes on that route are now 60,887/59,543 (26 B more each than the assessment’s estimates); relevant radiometric fields agree. These are metadata observations, not provider-image integrity checks. The report does not certify the transcribed CDSE image hashes or exact footprint percentages. No raster bytes, range reads, account creation/sign-in, provider contact, build, broad tests, merge or deployment occurred. C1, C5 pins and carried programme decisions remain unchanged.
