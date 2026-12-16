# GloTEC Chunk B rev 3 — R2 completion recheck

16 December 2026. **PASS — R2 closed at `d49359afed88cba4518ed30160aa58dd10388a1e`.** R1 remains closed from the preceding independent browser recheck. The bounded Chunk B preview now passes its review. No RC, merge or deployment is authorised by this report.

## Identity and scope

Read the packet's POINTER first, preview record §8, builder/control diff from `86f41f2cf28581414aebfb89016152514b258cf5` and the supplied evidence. Updated GPT's existing full-history partial/sparse clone to the exact head; changed-file packet matches the corresponding Git blobs. Main remains `1476930533ab9d184ce5305bb32e53b0445a736d` by fresh `git ls-remote` in this review.

This revision changes the offline builder, write-failure controls and records only. `index.html`, `glotec.js`, the build requirements and both served data assets are byte-identical to rev 2. R1 browser/lifecycle evidence and the earlier full-frame numerical PASS are reused, not rerun. No preview interface or scientific interpretation change is inferred from this builder-only revision.

## R2 closure

The implementation now distinguishes a publication failure with successful rollback from incomplete rollback. It attempts the remaining recovery operations after one fails, preserves backups that could not be restored, names their recovery directory, writes recovery instructions and an incomplete-build marker where possible, and returns exit 3 through the command path. A failed removal of a new file does not cause its predecessor to be overwritten or deleted. Successful rollback still restores the original bytes and exits 1; successful publication exits 0.

The documentation accurately limits its guarantee: this is exception recovery, not a process/power-loss-safe transaction. If the filesystem itself prevents further operations, recovery cannot be promised to complete; old bytes are not deliberately purged by an unconditional backup cleanup. The diagnostic/marker creation is best effort, and the error reports the retained directory.

Fresh checks:

- Independently reran the exact candidate's `builder_write_controls.py` against the unchanged pinned private NetCDF: **17/17 pass, zero failures**, including **seven exit-3 recovery cases**. The successful build remains identical in data content; the reviewer environment is separately recorded in its generated manifest as before.
- Separately wrote a synthetic-file check that intercepts underlying OS operations before importing the builder, rather than depending on the builder's named test seams. Tested a publication-only failure, first restore failure, second restore failure, both restore failures, and failure removing a newly moved-in payload: **5/5 pass**.
- In every independent case, every previous file remains byte-identical and recoverable. Successful rollback restores the original pair. In incomplete rollback cases the error is `RecoveryError`, it names an existing recovery directory with instructions, and an incomplete-build marker is present; no staging directory remains.

This directly addresses the earlier reproduced defect in which recovery failure caused cleanup to delete all previous output. The raw NOAA source and real candidate assets were never modified by the synthetic checks.

## Unchanged scientific and interface evidence

The served binary remains 15,552 B, SHA256 `4e6d0af204017b47d603b57b94f469a053f3fe7943d3a148e7e2e9b952c5fec8`; manifest remains 2,101 B, SHA256 `4dd396dfe73d55d0ce37a6a5e25315912ba033a043070d154afb3e9910073770`. Earlier checks established all 5,184 TEC/support pairs, exact support and TEC error below 0.005 TECU. R1's off/loading/failed-response/re-enable DOM checks remain valid because those files are unchanged.

The evidence note correctly distinguishes the exploratory old-helper exit-0 result from real failure injection. The genuine command-path control suite and the reviewed-rev2 reproduction are the relevant supplied evidence.

## Remaining limits and next stage

No broader page suite or browser smoke was repeated for this builder-only change. Previous platform coverage and carried failures remain as recorded: desktop-first, no real-phone/Safari/touch/screen-reader certification, no Pages delivery/performance measurement, and supplied shared-suite environment failures are not repaired by this review. Catalogue navigation, legend size and an explicit loading deadline/body/abort contract remain the previously non-blocking notes; this recheck adds no new hold for them.

No new numerical acquisition, collector, Worker experiment, replay, anomaly, provider contact, automation, production settings change, merge or deployment. SIGNALS closure, C1 gates, the separate SANSA/GIRO permission and the Workspace pause remain intact. The experience direction and satellite worked example remain filed records/design proposals, not implementation permission.

Claude can file this PASS unchanged and hold for Chad's next instruction. A separately selected RC must identify its exact payload/head, carry the agreed engineering budgets and review limits, and generate the served comparison/pins for that candidate before final GPT review and Chad's own exact-candidate Approve line. This PASS is not that line.

Evidence: candidate/packet identity hashes; rerun 17-case output; independent synthetic control code/output. It excludes raw private data, source-header bodies and screenshots. Review runtime: Python 3.9.6, numpy 2.0.2, netCDF4 1.7.2, consistent with the preceding GPT checks.
