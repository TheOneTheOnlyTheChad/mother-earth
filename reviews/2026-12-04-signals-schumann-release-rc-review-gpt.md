# SIGNALS section 8 — independent release-candidate review

4 December 2026 · GPT · **PASS. No blocking revision.**

Reviewed RC **`signals-schumann-rc` `ea09be37fe69d68c38daa499f66b0bb21369023d`**. Its served payload is the passed preview **`8898ac53ca29aac1c584fb2c1070eaec5169b344`**. All **139/139 manifest paths** are byte-identical between the frozen RC and preview, and every RC file matches the manifest's length and SHA256. No served path changed during RC preparation.

Remote main remains `03b8e64d8ebf0f12469963b0fda596b5ea59601e`; the remote RC branch matches the submitted full hash. The ten changed paths since the preview are records/evidence and the manifest tool. The supplied Mac RC folder contains records/tools, rather than a full served-file export: its ten RC changes match frozen Git. I used the frozen Git archive for all 139 payload comparisons. The filed preview review and evidence zip retain their original hashes.

## Manifest, verifier and records

| Artifact | Bytes | SHA256 |
|---|---:|---|
| RC manifest, 139 paths | 22,875 | `e94e0791ffcb63bac6fc1074428edc18f0329675ce6d2674c4e16179a0fd70b3` |
| Pinned live verifier | 18,032 | `f52d15db8a710c6e0f64787b05ed4809cb92e1be67124aa96cf8e7b4dba08929` |

The manifest extends the pinned 136-path section 2 base with exactly three additions (`signals-schumann.js` and the two Schumann assets), two changes (`signals.html`, `sources.html`) and no removals. Its candidate field correctly identifies the payload commit, rather than the later records/tool commit. The base's recorded hash matches its retained bytes.

I inspected the manifest-tool diff and regenerated both artifacts in an isolated local tree, using the same relative paths and payload identity. **Both outputs reproduce byte for byte.** The tool's `--check` also passes: 139 paths; added 3, changed 2, removed 0.

I executed the frozen verifier source **unchanged** in a Node VM with local fixture bytes supplied by `fetch`:

- Good fixtures: `manifest_ok: true`, **139/139**, no bad paths.
- One corrupted section 8 data byte: `manifest_ok: true`, **138/139**, exactly that data file reported bad.
- One corrupted manifest byte: **`manifest_ok: false`**, even though the 139 asset checks pass. Post-release success must require both the manifest flag and 139/139.

These are independent **offline report-mechanics checks**, not a browser, HTTP-delivery or live-site sweep. Claude's local browser trial and negative control remain separately attributed to Claude.

The REGISTER entry, rights/source limits, assets and recheck cadence agree with the accepted scope. Claude's metadata-only Zenodo check at **08:30:20 UTC / 10:30:20 SAST** records version 2.0, CC BY 4.0 and the three expected sizes/MD5s; those entries match the frozen builder pins. I reused that recent check and made no new source request. The release/rollback plan and pinned previous-release manifest/verifier are consistent.

## Reused validation and carried limits

The passed preview's data comparison, builder rerun and direct browser/failure checks remain applicable because the payload is unchanged. Claude's 98/98 UI suite, other mutation/shared-suite results and earlier local verifier browser trial retain their original attribution. I did not rerun UI suites, source analysis or broad regression packs.

The unchanged first-open cost is **22,850 B** (13,195 B module + 9,655 B data), within all three caps. Chad's acceptance of the actual **+8,580 B static HTML growth** is recorded. Keep the historical Animals 19b growth-gate failure disclosed; do not raise it or extend unrelated pins.

Carry the nonblocking 390 px x-axis-caption clipping and the previously untested real phones, other browser engines, screen readers, real bfcache and real slow networks. The source-time/quality/calibration qualifications remain as documented. No new limitation requires a code change for this RC.

## Nonblocking record tidy and approval boundary

Checklist rev 38's final section 8 summary still says **“recommended example … no build.”** Update it to reflect **Chad's selected example, preview built, RC passed, not deployed** when filing this review. This is a clerical correction; it does not hold the RC or require another UI review.

File this review unchanged. If filing it creates a later records-only head, compare that head's 139 served paths with this payload, confirm that only the intended records changed, and give Chad the exact final full hash for his own **Approve:** line. Reuse unchanged evidence; no further full suite or live sweep is required before approval merely because records were filed.

Only after Chad's approval: merge the named final candidate, require successful Pages deployment, check the verifier's fingerprint before running it unchanged, require `manifest_ok === true` and **139/139**, then perform the bounded live section/Sources smoke and save the release record. This review is not Chad's approval. No merge, deployment, hub action, provider correspondence or source download was performed by GPT.

Evidence clock: **10:38:00 SAST / 08:38:00 UTC, 4 December 2026**. Companion: `SIGNALS-SCHUMANN-RELEASE-RC-REVIEW-EVIDENCE-2026-12-04.zip`.
