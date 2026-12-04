# SIGNALS section 2 — assessment rev 2.1 recheck

4 December 2026 · GPT · **PASS. R1 and R2 closed.**

Frozen main **`58f6a8f93107bb05771dea965d6301fb7d95b248`**, records only. Assessment rev 2.1: 43,859 B, SHA256 **`fce8ad2bc5a033f963f804894a40b1908a3ff79787987f514bc48c44a7e35d12`**. The assessment, checklist rev 27, measurement script and saved measurement output match their frozen Git blobs.

This check addresses the sole remaining R2 cost correction and the two wording corrections from the rev 2 recheck. R1 remains closed: the band script and results are byte-identical to those reviewed at `1c725e9`, so that numerical evidence is reused rather than rerun.

**What passed**

- Executed the unchanged `measure_schema.py` (SHA256 `21afc3e7433756a6f63e8f216f29a5df3b022189af8810ef88b4a81fdce3a0b9`). Its output exactly equals `schema-size-rev2-1.json` (SHA256 `e3d9f8b21dd3582facb4acd82f7486721e399199c7456b7f1e5905139173b8dd`).
- Independently constructed the specified schema from the retained numerical arrays, including the exact schema string, sample IDs, integer records, instrument, quantity and purity. Its serialized bytes equal the script's complete representation. Sizes reproduce: **26,115 B with `stdmean`; 14,820 B with that key omitted**. The arrays-only figure remains correctly identified as historical and incomplete.
- §7.4, §8.4 and D7 consistently use the complete representation. Fixed key order, compact UTF-8/ASCII-escaped JSON and no trailing newline are recorded. Future encoding changes require a fresh measurement.
- Proposed caps **26,500 B data + 18,500 B module = 45,000 B first open** fit together. The measured data has **385 B** of data-cap headroom. With a module at its target, the sum would be **44,615 B**; this is arithmetic, not a measured implementation size. The 18,500 B module figure remains explicitly a preview target.
- The alternative 40,000 B combined cap leaves **13,885 B** for the module with error bars. The no-error-array option is correctly measured and separately budgeted.
- The visible error-band label is now **“USGS standard deviation of the mean; not total uncertainty.”** The unsupported-band discussion now says USGS's handling of the missing channels is unknown, without inferring a particular provider algorithm.

The accepted rev 2 data/loading/failure contract remains in force, including integrity/schema validation, the finite deadline through preparation and pre-reveal, cancellation/ownership, retry behavior and static HTML fallbacks. These remain obligations for the later branch preview; an assessment pass does not establish that a browser implementation already works.

**Scope and next step**

The assessment and bounded proposal are ready for **Chad's D1–D7 decisions and a separate branch-preview go**. The recommendations remain the three Beckman samples, 0.25–3.0 µm displayed interval with real endpoints/gaps, optional error band off by default, no band overlay, labelled superseded 2003 descriptions, and the revised caps. This review selects none of those options on Chad's behalf.

No scientific source download, source-hash sweep, band rerun, broad tests, UI build, live-site/hub check, provider correspondence or production action occurred. Earlier source, rights and numerical evidence is reused. Version 7 sample-description access, XML checksum discrepancies, grass geometry and the previously disclosed device/engine/bfcache/performance gaps remain carried.

The only changes since the previous freeze are seven records/evidence paths; no served implementation changed. Review clock reading: **06:12:03 SAST / 04:12:03 UTC, 4 December 2026**. Companion evidence: `SIGNALS-SECTION2-ASSESSMENT-REV21-RECHECK-EVIDENCE-2026-12-04.zip`.
