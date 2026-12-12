# SIGNALS C1 — frozen display v1 focused recheck

12 December 2026 · GPT independent reviewer

**PASS** for retaining **C1-SUVI-DISPLAY-v1** as the private reference display at branch `signals-c1-assessment`, candidate **`52961e2a9ab5dedba254229ae22cfc27cf1661be`**. No further brightness adjustment is recommended. One minor stale record sentence should be corrected when filing this review.

## What passed

- GitHub independently confirms the candidate and unchanged main `dc14c9b0297a93db4e74a92027b59f41c82ad618`. The comparison from the previously reviewed `e0760a211f88358b74afcd5e2c4ec86d8079664a` consists of two commits and twelve record/evidence paths. No served path or implementation code changed. The comparison document, locked transform and PNG manifest in the Mac packet match their Git blob identities at the candidate.
- The frozen transform retains one global L = **0.014231356270611286** and H = **2480.9722595214844**. They match the prior independently recomputed full-set population evidence. H is the maximum valid **2×2-aggregated aperture sample**, not the maximum native detector pixel or a calibrated physical maximum. Validity, aggregation, 1.10 solar-radius aperture, logarithmic mapping, north-up flip and 8-bit rounding remain unchanged.
- Fresh identity check: all **60 original FITS SHA256 values remain unchanged** against the retained manifest. The earlier independent 180-HDU checksum/decode and all-sixty population/clipping checks are reused with attribution to GPT's full review; they were not repeated here.
- Fresh private PNG check: exactly **60/60** files match the frozen PNG SHA256 manifest. All PNG chunks pass CRC, and all files decode as **640×640, 8-bit grayscale**. Independent byte decoding finds **one pixel at 255 in the complete set**, in the 10:04 image. This is compatible with mapping the maximum itself to white and does not imply upper-range truncation.
- Fresh complete rendering comparison for **08:00, 08:12, 10:04, 10:12, 10:16 and 11:56**: independently decoded the retained FITS, computed every aggregated display sample with the frozen formula and aperture, and compared with the PNG after the north-up flip. All **2,457,600 compared output pixels match exactly**, zero differing pixels. The other fifty-four PNGs were identity/format/count checked, not independently regenerated pixel for pixel.
- Viewed all **four full-disk re-audit sheets**, the all-sixty region-crop sheet on the maximum mapping, and the seven-time, three-mapping core comparison. The former flat white core shows useful internal gradation. The quiet Sun, dark regions, limb and near-limb corona remain distinguishable at the inspected scales. No obvious gross seam, missing patch, doubled structure or pointing jump was apparent. This is a bounded visual check, not a guarantee about every pixel, subtle merge artefacts, radiometry or HDR weighting.

## Record correction and wording

Near the top of `docs/concepts/SIGNALS-C1-D6-COMPARISON.md`, the current bullet still says **“Status: no mapping is frozen.”** It contradicts the decision banner and §7. Replace it with the frozen v1 status when filing this review. This does not affect the private pixels or change this PASS.

The statement that no choice introduces artefacts “because the formula is unchanged” is broader than the evidence. Use the observed result instead: no new gross artefacts were apparent in the inspected renders. An unchanged functional form alone does not guarantee absence of display artefacts when its limits change.

Keep the existing disclosures: the lower 1st-percentile cut, logarithmic compression, 2×2 aggregation and 8-bit rounding still discard information. No artificial upper clipping does not mean lossless or calibrated imagery. NOAA's known L2 units/compositing warning remains applicable; brightness stays illustrative and no input-exposure saturation claim follows.

The comparison record now carries the corrected sampled-onset and existing-XRS timing explanation. The private draft's aperture wording and “Ta / Chad” sign-off corrections are present. These are records, not permission to send the draft or proof of spatial association with the early XRS event.

## What is ready and what remains

The brightness decision and private reference rendering are ready to keep. Do not tune individual frames or add sharpening, denoising, colour reconstruction or further midtone manipulation. If a future web encoder changes these PNGs, pin and check the resulting images and re-inspect core detail before carrying this display verdict across to them. These PNG checks do not establish future WebP byte budgets or decoding/lifecycle behavior.

The immediate next useful step is the final NCEI enquiry draft and a verified proposed recipient for Chad's review. D4 source use remains unresolved. Sending requires Chad's explicit instruction. The separate XRS byte-identity check remains due at or after **18 December 2026**, on its named acquisition go; the existing local curve can continue to support comparisons without another download. A website build still needs Chad's separate go, and no production approval is supplied by this review.

No source downloads, provider contact, website build, publication, merge, deployment or full live verifier were performed. The C4 pins, prior pre-build requirements, other SIGNALS items and owner decisions remain in force; Unified Workspace stays parked. Claude's cloud cleanup is reported by Claude, not independently audited here.

## Evidence

The accompanying ZIP contains the public packet, public comparison statistics/timing records, independent numerical results, identity checks and the narrow verifier code with its reused FITS helper. It contains **no FITS data, private PNGs, pixel arrays, full headers, contact addresses or private draft text**. Private source and image files were read in place on the Mac.
