# SIGNALS section 2 — independent assessment review

4 December 2026 · GPT · **Feasibility PASS; proposal REVISE (R1–R2).**

Reviewed frozen main **`8d9dbf161d1fb946cd942b81d9b4880d2ef663fe`**. Assessment rev 1: `docs/concepts/SIGNALS-SECTION2-ASSESSMENT-AND-PROPOSAL.md`, 27,521 B, SHA256 **`d62e1b4ca6b80c4c15b21ed436f14baad37cb2438e0efa1a229be25a39ce4efe`**. The local assessment, checklist and all four assessment evidence files equal their frozen Git blobs. The two commits since `f0f9457` change seven records/evidence paths; no served implementation changes. No feature build, production action or new scientific source acquisition by GPT.

The three native Beckman reference spectra are a feasible, small first chunk. Their identities, native wavelength grid, per-spectrum deletions and error-bar handling are supported. The kaolinite band-7 versus centre-value example is useful and survives this review. Two corrections are needed before the proposal is ready for Chad's build decision: the band validation must respect gaps and the response grid, and the loading/data contract must be made explicit. This is not a request to acquire the 1.5 GB bundle or add another instrument.

**What I independently checked**

- All **54 SHA256 entries** in `SOURCE-HASHES.txt`: six retained files and 48 extracted members, all correct. Each of the 48 extracted files is byte-identical to its member in the retained ZIP. All three data ZIP MD5s equal the published pins recorded in the packet. I did not independently refetch ScienceBase's checksum listing.
- Ran the **unchanged frozen `assess_spectral.py`** using existing local Python 3.9 / NumPy 2.0.2 / SciPy 1.13.1. All numerical JSON fields match the saved results except gzip byte counts. Raw sizes reproduce exactly: **25,789 B with error bars; 14,481 B without**. Here gzip is **7,744 / 5,158 B**, versus the cloud's **7,791 / 5,191 B**. Compression output depends on the environment; this is not evidence that the spectra changed.
- A separate checker verified hashes, ZIP-member identities, valid/error masks and rounding, then evaluated response support by contiguous valid runs and integrated on the complete response grids. It also reproduces the grass red-edge position near 0.730 µm. Source zero-error counts are confirmed: valid channels **0/0/0**, deleted channels **1/0/16** for kaolinite/hematite/grass.
- Read relevant sections of the retained DS 1035 PDF using local PDFKit text extraction: Beckman geometry, metadata/purity definitions, error metric, deleted-channel range and measured/oversampled/resampled distinctions. Inspected the check figure. Read the master spec's section 2, access audit, shared contract and chunk order, and the scope/sequence file.
- Independently viewed the dataset's **official USGS Science Data Catalog page in the browser**: exact dataset DOI, public access and a public-domain licence link. The general USGS reuse policy was retrieved through official-site search; direct browser navigation to that policy timed out. No browser functional test of Mother Earth or live-manifest sweep was performed.

**R1 — Correct the band integration, measured coverage and overlay policy**

Location: `assess_spectral.py` lines 83–87 and 94–102; assessment §§0, 7.3, 8.2 and 8.5.

`CubicSpline(wl[good], v[good], extrapolate=False)` spans internal deleted channels. Disabling extrapolation only protects the outside of the valid range. Consequently, `isfinite(y)` in `band()` cannot detect the internal gaps, and its reported 100% response coverage is false for affected kaolinite bands.

Using the response's piecewise-linear trapezoid area and withholding every interval between separate valid runs gives:

| Kaolinite band | Response area overlapping unsupported intervals |
|---|---:|
| Landsat 8 OLI band 5 | **4.654%** |
| Sentinel-2A band B8 | **19.278%** |
| Sentinel-2A band B8A | **0.327%** |

These are coverage calculations under the stated reviewer convention, not estimates of reflectance error. The checker records both the interval rule and the exact boundary integration. A control at 0.839 µm returns a finite value from the original spline even though that wavelength lies inside kaolinite's deleted run.

There is a second error in the same function: `m = s > 0` removes zero-response grid nodes before trapezoid integration. This changes integration intervals, can connect separate response lobes, and drops edge trapezoids. Keep zero-response nodes in the response quadrature; they are not missing measurements. For the completely supported grass Sentinel-2A B5 example, the original gives **0.118416321** against USGS **0.11850934**. A full-grid, within-valid-run calculation gives **0.118509403**. Across the supported Sentinel-2 pairs in this check, the maximum discrepancy falls below **1.82×10⁻⁷**. A small synthetic control gives **11.5** under the original mask and the correct **10.0** on the full grid.

Required revision:

1. Split source support into contiguous valid runs. Calculate response coverage independently of the interpolator; never bridge internal source gaps or renormalize away missing response and label the result a full-band average. Treat out-of-range support explicitly too.
2. Integrate over the full response grid, retaining zero nodes. Preserve separate valid intervals when integrating supported portions. Keep interpolation within a valid run explicitly identified as computational processing, separate from the native measured display curve.
3. Regenerate results and revise the blanket reproduction/100%-coverage claims. Preserve the earlier result as history. Agreement with a provider's processed number establishes numerical consistency under a method; it does not restore missing native observations or establish the provider's undocumented gap handling.
4. For any proposed overlay, state the affected-band policy. The simplest first chunk is **no overlay**. If an overlay remains an option, withhold affected numeric band averages or clearly distinguish a provider-processed value with native-support limitations; do not present every resampled number as an independently supported native-data average. Use the exact sensor identity **Sentinel-2A, ESA 2015** for that release, rather than a generic current Sentinel-2 response.
5. Add focused controls for an internal deleted run inside a nonzero response and for internal/edge zero-response grid nodes. The existing function must fail these controls; the corrected one must pass, with a fully supported control preserved.

The unaffected kaolinite OLI band-7 example remains valid: published **0.40712222**, full-grid within-run result **0.407122513**, versus the assessment's approximately **0.3013** centre readout. No need to discard that example or replace the three native spectra.

**R2 — Define the small data and failure contract before the build**

Location: assessment §§8.1, 8.4–8.5, 9 and D7. “Reuse the section 10/1 contract” points in the right direction, but the proposal only explicitly commits to lazy loading, module SRI and a fallback table. Record the applicable obligations concretely so this chunk does not repeat the preceding loader/deadline findings.

- Pin the display data's identity/hash as well as the module's SRI. Specify the JSON schema and validation: expected sample IDs/instrument/quantity; equal 480-element arrays; finite, strictly increasing wavelengths; legal finite reflectance/error values; per-sample null masks; and the relationship between deleted reflectance and absent uncertainty. Define the maximum response/body size before parsing and the terminal state for integrity or schema failures.
- Specify a finite deadline covering fetch, hash, parsing and preparation, with an elapsed-time check before reveal. State ownership/cancellation before module evaluation as well as during data loading; leaving/pagehide must invalidate late results. State explicit retry/reopen behavior. This is a contract requirement, not a claim that a real bfcache restore has already been tested.
- Name what remains available after module, data or graph failure. If the feature/description table is the promised fallback, make it available without the failed lazy module/data request. A graph drawing failure must not erase truthful text or leave a successful-ready state.
- Explain the concurrent caps: **40,000 − 25,789 = 14,211 B** remains for the module and any extra first-open metadata/assets. A 25,000 B individual module cap does not itself fit a 40,000 B combined cap. This does not make the feature infeasible: retain the combined cap and fit the implementation, or propose a measured adjustment later. Do not promise that two independently maximal components fit together.
- If D5 offers shaded response curves, include the response-array delivery in the cost and loading proposal. The estimated sub-1-KB table of centres/FWHMs/band values does **not** contain the shaded response curves. This addition can be avoided by recommending no overlay in the first chunk; no new source acquisition is required.

Focused data/loader/graph controls suffice. No Animals preservation-chain extension or broad regression run is requested. Shared Signals checks apply when the later implementation actually changes those dependencies.

**Rights and metadata updates — evidence found, no provider enquiry needed**

The rights open item can now be closed for the three proposed **USGS-produced numerical reference spectra** with the correct source record. The official catalog entry for DOI `10.5066/F7RR1WDJ` visibly lists public access and this licence link: `http://www.usa.gov/publicdomain/label/1.0/`. USGS's general copyright policy describes USGS-produced data/information as U.S. public domain, while retaining exceptions for marked third-party material. Keep the release's credit, modification disclosure and no-endorsement conditions. Do not invent a CC licence, extend this finding to arbitrary third-party photographs, or apply the site's AGPL code licence to the source spectra.

Update §4/§11 and the eventual source/REGISTER wording with these authorities and scope:

- Dataset-specific record: https://data.usgs.gov/datacatalog/data/USGS%3A5807a2a2e4b0841e59e3a18d
- General policy: https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits
- FAQ: https://www.usgs.gov/faqs/are-usgs-reportspublications-copyrighted

The XML checksum mismatches remain unexplained. Do not claim those documents match the publisher's pins. Their local bytes can remain retained and labelled; independently authoritative catalogue/report/policy evidence supports the relevant interpretation. A new enquiry or replacement data acquisition is not a prerequisite.

**Other small corrections and carried limits**

- Distinguish “not obtained through the assessed routes” from “available only by downloading 1.5 GB.” The downloaded ASCII archive contains no HTML sample-description members, but the report's website route was not tested. No exhaustive unavailability claim is established. The explicitly superseded 2003 descriptions are an acceptable bounded fallback if chosen and labelled; do not present their grass-species guess or measurement date as newly verified Version 7 metadata. Unknown grass presentation geometry stays unknown.
- Describe purity **a** as USGS's spectral-purity assessment, not an absolute chemical-purity guarantee. The report explicitly allows spectrally inconsequential contaminants. The proposal already handles kaolinite's **b** usefully.
- The optional error band represents the provider's standard deviation of the mean, not total calibration, geometry, material variability or wavelength uncertainty. Keep that distinction visible. “Reflectance factor, dimensionless” should remain distinct from the chosen 0–1 plot range.
- §7's values reproduce, but the frozen script does not actually emit every claimed check: for example, it does not calculate the red-edge location or test the maximum rounding deviation. Add those checks to the saved output or narrow the “every number” statement. Report compression environment and raw bytes separately; the local gzip difference is disclosed above.
- D3's 0.25–3.0 µm is a sensible displayed interval, not literally the whole valid source range: hematite starts at **0.2481 µm**, and no source reaches 3.0 µm. Keep real endpoints/gaps; do not extrapolate to the axis limits.
- No Landsat 9 data, second engine, phone, screen reader, real bfcache, slow-network or hardware/performance validation is claimed. None is requested merely to revise this docs-only assessment.

**Next step**

Claude should revise the assessment and numerical evidence from the **already retained files**, then return a new frozen commit for a focused R1/R2 recheck. The same three Beckman samples remain a reasonable recommendation; none is selected by this review. Chad decides D1–D7 after the proposal is ready. This verdict authorizes no feature build, download, correspondence or release.

Evidence companion: `SIGNALS-SECTION2-ASSESSMENT-REVIEW-EVIDENCE-2026-12-04.zip`. It contains the unchanged assessment runner, its local output, the independent checker/output/log, frozen-file identities and source-observation notes. The review clock was read at **05:41:36 SAST / 03:41:36 UTC on 4 December 2026**; this labels a clock reading, not the end of every check.
