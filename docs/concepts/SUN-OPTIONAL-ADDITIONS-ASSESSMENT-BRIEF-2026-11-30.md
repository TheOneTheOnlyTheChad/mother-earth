# Sun additions — bounded feasibility assessment brief

30 November 2026 · GPT · for Chad and Claude

## Direction and authorization boundary

Chad asked to investigate **radial proton temperature, IS☉IS energetic particles and WISPR imagery/movies now**, before moving from Sun to Animals. This supersedes the recommendation to close the Sun workstream immediately. The already approved/released Sun reference and three-chart Parker slice remains accepted and live; its release evidence and accepted limits stand.

Assess all three additions separately, then return a bounded implementation recommendation for GPT review and Chad's choices. This brief is **not a feature-build, merge, deployment, spending or provider-contact authorization**. Sun remains the active workstream during this assessment; Animals follows the resulting Sun decisions. Do not silently turn feasibility assessment into a commitment to build all three.

## Preliminary evidence checked by GPT

These are viable routes to investigate, not validated new release candidates. I read official documentation and inspected an existing pinned local input. No new numerical science sample, FITS image, PNG or movie was downloaded in this pass.

### 1. Radial proton temperature — closest to the existing implementation

The [official SPASE record](https://spase-metadata.org/NASA/NumericalData/ParkerSolarProbe/MAGandPLS/PT1H) includes `protonTemp`, described as a radial-component proton temperature, with hourly cadence, kelvin units and fill values. This belongs to the same COHO product already used, rather than another collector.

I checked the retained S1 CSV against its existing SHA256:

`68ead111c2e90e47818c313f4cba8c76adac3e4e9bb349a02fe27742f74d05fd`

In the 121-row released display window, its final column (the temperature candidate, to be explicitly matched to the HAPI parameter order) contains **24 non-fill values and 97 fill rows**, with the fill interval from 22 December 13:00 through 26 December 13:00 inclusive. Non-fill values in that window range from **73,082 to 385,117**; the 22 December 12:00 row is **182,754**. These are input-inspection results, not ready-to-display validated readouts.

Reuse the previous step-2 temperature work before repeating acquisition. Its four sampled hours support averaging per-record thermal-speed-squared conversions more closely than converting an hourly mean speed, but do not establish exact constants, per-variable sample selection or the entire archive's pipeline. That is why temperature was previously omitted, not evidence that the feature is impossible.

**Assessment:** confirm parameter order/name, radial definition, unit, averaging/time support, quality rules, actual temperature coverage and treatment of the partial hour. Do not inherit density's approximately 13-minute sampled support as independently verified temperature exposure. Compare a few real values with an authoritative readout or source reduction where feasible. Prefer the published temperature values over inventing our own product.

**Potential presentation:** a fourth linked chart, “Radial proton temperature at Parker (K) · SPC · hourly,” with a short explanation that this is the proton distribution at the spacecraft, not the Sun's surface/corona temperature or the spacecraft's temperature. Preserve missing values and historical-only attachment.

### 2. IS☉IS — public science route exists; product interpretation is the main work

The [official science host](https://spp-isois.sr.unh.edu/) exposes public data independently of its optional visualization-tool access. Its [release notes](https://spp-isois.sr.unh.edu/Release-Notes.html) list release 27 on 16 November 2026, extending through 25 September 2026. They describe revised calibrations, quality flags and instrument-dependent caveats. [Use guidance](https://spp-isois.sr.unh.edu/ISOIS_Terms_of_Use.html) requests science-team acknowledgement and an instrument-paper reference. These establish a route, not continuous valid coverage for a chosen channel.

**Assessment:** choose one exact public calibrated product, initially one proton species/energy-band series rather than every instrument/species. Inspect its latest applicable release and dated anomaly notes; identify telescope/look direction, energy boundaries and units, flux versus counts/count rate, accumulation interval, timestamp convention, quality flags, fill values and uncertainties. Do not assume the existing COHO start-of-hour convention applies. Read the current user guide before choosing a variable.

Use the existing December 2024 interval if genuinely suitable. Otherwise explain what another interval would offer and the trajectory work it would require; do not silently expand the current orbit catalogue. A short actual numerical sample must establish per-variable usability, not just a quicklook picture. Verify reuse/retention and credit for the exact source product and any reproduced plot separately.

**Potential presentation:** one historical particle-flux chart with its particle species, energy band, detector/direction, units and coverage visible. No generic radiation-danger score, Earth forecast, or global-Sun interpretation. Quicklook/summary plots can demonstrate appearance but do not automatically qualify as numerical science data.

### 3. WISPR — real encounter imagery exists; choose a bounded display asset

The [official data page](https://wispr.nrl.navy.mil/wisprdata/) provides FITS products, browse PNGs and movies, and distinguishes their processing. Browse media are suitable for viewing, not quantitative measurement. [Encounter 22](https://wispr.nrl.navy.mil/encounter22-summary) covers the December 2024 encounter and lists a **115 MB** overview MP4, a **668 MB** LW version and much larger collections. The page contains some release-age/access wording that should be checked for the particular asset rather than treated as a current blanket restriction.

**Assessment:** start with individual browse stills and the metadata/size of one suitable short sequence. Establish exact file(s), camera, observation times, processing/version, dimensions, bytes, hash, required credit and rehosting/retention terms. Verify the chosen asset actually opens. Avoid downloading full-encounter FITS or PNG collections just to prove that imagery is available. Compare stills, a small derived clip and an on-demand source link as separate delivery choices, with actual sizes and rights consequences.

**Potential presentation:** a dated “What Parker saw” panel, camera/processing labels and honest field-of-view context. It is neither the reference globe texture nor a local plasma measurement. Any playback-to-position synchronization needs verified frame observation times; elapsed movie playback time alone does not establish an observation epoch. A numerical speed/brightness interpretation would be separate work.

## Acquisition and evidence boundaries

- Reuse retained temperature/source evidence first. New acquisitions only where needed for the small feasibility samples: one short IS☉IS interval/product and a couple of representative WISPR stills; inspect a movie's metadata/size before requesting its bytes. If the provider only offers a much larger file, report that and propose a smaller route rather than treating it as approved bulk acquisition.
- Use the project's per-file checkpoint discipline: source URL/request and product version, expected size when available, start/end/check outcome, hash and durable retained location before beginning the next file. Never claim failed or incomplete responses as samples.
- No complete encounters, full archives, fresh live polling, new hub jobs, collector/expiry changes, broad UI suite runs, account/toolkit requests or outbound enquiries in this assessment.

## Deliverable

Return three short assessments, each marked **feasible / feasible with stated conditions / not recommended on present evidence**, with actual source/file evidence, scientific meaning, quality/gap handling, rights/credit, measured input/output bytes, processing dependencies and cost, proposed files/UI, and unresolved points. Provide a recommended order and bounded acceptance checks for any proposed build.

Keep the current Sun release and its frozen manifest unchanged during assessment. If Chad chooses additions, each eventual exact candidate gets the usual independent review, current-main integration, release-manifest update, approval and live verification. Sky and Tides remain unchanged unless Chad explicitly includes them.

Suggested order for investigation is temperature first, then a WISPR still/sequence option, then a carefully chosen IS☉IS series; this is based on existing integration and interpretation work, not a measured implementation estimate. All three are assessed before deciding the final Sun scope and transition to Animals.
