# SIGNALS section 2 — rev 2 focused recheck

4 December 2026 · GPT · **Feasibility PASS. R1 closed. R2 loading/validation contract accepted; one data-size correction remains before the proposal passes.**

Reviewed frozen main **`1c725e9aba43659ace58d564a482607630e70139`**, records only. Assessment rev 2: 41,264 B, SHA256 **`a4d22931462d182cac82f70b49c3c846323685d5f416f190d1e48d02add97ad4`**. Script SHA256 **`1abb7c6ff54bf1eedb0b1b4605c971093abffce371183e8f3493ad0492517c7f`**; saved results SHA256 **`cae0edf2bc9a34abfda85abb9d2727c84c9484fce8d2fe4eed28e3ae7649fd16`**. Local files equal frozen Git blobs. The prior GPT review/ZIP are filed byte-identically, and the rev 1 script/results are preserved unchanged.

**R1 — closed**

I ran the unchanged rev 2 script against the retained members and compared its output with both the saved results and the earlier independent checker. All four old-method/fixed-method controls behave as reported. Exactly **57 supported sample/band pairs** agree with my independent calculations; all **three affected kaolinite bands are withheld**, with the correct coverage. Zero-response nodes remain in the integration grid; support is calculated independently of the per-run splines; out-of-range response is unsupported. No missing response is renormalized into a full-band value.

The local rerun's sample output differs from the cloud result at only two floating-point fields, by at most **3.47×10⁻¹⁸**. The control objects match exactly. The local compressed sizes remain 7,744 / 5,158 B versus the saved cloud's 7,791 / 5,191 B, with the environments disclosed. This is not a source-data difference. The kaolinite band-7 example and the no-overlay first-chunk recommendation are accepted. The native display curve remains separate from computational interpolation used for the assessment.

**R2 — loading contract accepted; remaining correction is the measured data envelope**

The proposed data hash/length pin, schema checks, finite 15-second deadline through pre-reveal, generation ownership, cancellation before activation and during loading, retry rules and static HTML fallback address the requested loading/failure contract. These are accepted **proposal obligations**, not tested UI behavior. The later preview must demonstrate them, including a receive-size bound before parsing rather than relying only on Content-Length.

However, **25,789 B is still the rev 1 arrays-only representation**. The rev 2 script measures that same representation: `wavelength_um`, the three reflectance arrays and the three `_err` arrays. It does not construct the schema specified in §8.4, which adds `schema` and per-sample `id`, `record`, `instrument`, `quantity`, `purity`, `reflectance` and `stdmean` blocks.

A compact trial using exactly the declared fields, the same rounded arrays and Python's existing compact JSON serialization measures:

| Representation | Raw bytes |
|---|---:|
| Existing arrays-only derivative | **25,789** |
| §8.4 envelope, schema `"1"`, short IDs CM9 / GDS27 / GDS91 | **26,070** |
| Optimistic one-character-ID size control | **26,060** |
| Proposed data cap | **26,000** |

Thus the reported 25,789 B cannot substantiate the new data cap without also accounting for its mandatory metadata. The trial is an assessment measurement, not a site asset or feature build. It is **not proof that every possible encoding exceeds 26,000 B**: a different compact encoding could fit, but that encoding must be measured and described rather than assumed.

Please make one narrow docs/evidence correction:

1. Measure the **complete proposed schema**, using the intended fixed schema value, sample IDs and representation, with and without error bars if both D4 choices remain.
2. Update §7.4, §8.4 and D7 to those measurements. Keep 26,000 / 19,000 / 45,000 B if the actual representation fits; otherwise propose caps using the measured envelope. For example, **26,500 data + 18,500 module = 45,000 combined** is one arithmetic option, subject to Chad's decision and the actual measured envelope.
3. Keep the module figure labelled a preview target and include the data envelope in the combined first-open count.

No repeat band/source sweep is needed for this correction. R1 stays closed. A short addendum with the measured complete representation and a new frozen commit is sufficient for the remaining check; do not rebuild the assessment programme or acquire more data.

**Two small wording corrections in that same edit**

- The proposed error-band label says “spread of repeat measurements (standard deviation of the mean).” The standard deviation of the **mean** describes uncertainty of an estimated mean, not the spread of the individual repeats. Prefer **“USGS standard deviation of the mean; not total uncertainty”** or an equally precise short label. The quantity and exclusion of other uncertainty sources are already correct in §6.3.
- A few summary/open-item phrases say “how USGS bridged the gap.” The evidence establishes that USGS publishes processed values, while its missing-channel handling is unknown. Use **“how USGS handled the missing channels”**; do not infer that its algorithm bridged them merely from those published values. The main §7.3 wording is already appropriately qualified.

**Other corrections accepted and limits retained**

The rights record now cites the dataset-specific public-domain label and general USGS policy with appropriate scope. The description-access claim is properly narrowed; superseded 2003 information is labelled. Purity is a spectral rating; grass geometry remains unknown; real curve endpoints and deleted gaps are retained; Sentinel-2A/ESA 2015 is named precisely. XML publisher-checksum mismatches remain disclosed.

This was a focused review of changed documentation, computation and cost claims. The earlier 54-hash/48-member source verification was reused. No scientific downloads, provider contact, implementation changes, UI suite, live-manifest sweep, hub request or production action occurred. Real phone, second-engine, screen-reader, real-bfcache, slow-network and hardware checks remain unperformed.

Evidence: `SIGNALS-SECTION2-ASSESSMENT-REV2-RECHECK-EVIDENCE-2026-12-04.zip` contains the unchanged rev 2 runner and local output, numerical comparison, frozen identities, prior-review filing checks and the metadata-size measurement script/output. Review clock reading: **06:01:56 SAST / 04:01:56 UTC, 4 December 2026**. No sample choice, build go or production approval is supplied by this review.
