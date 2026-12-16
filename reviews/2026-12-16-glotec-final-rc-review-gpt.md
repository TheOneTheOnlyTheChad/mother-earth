# GloTEC final RC review — 16 December 2026

**PASS for the exact candidate below, subject to Chad explicitly accepting the two revised size caps.** No blocking defect found. This review is not production authorization. No merge, push, deployment, provider contact or source acquisition was performed.

## Reviewed identity

| Item | Exact value |
|---|---|
| RC branch/head | `glotec-rc` at `e47437976b9eaa5fad1d5bb548cb6202fab0e4c9` |
| Served candidate | `1a9fe4077685e0ab10c0dc0d09791ae6ab5c3c85` |
| Main, independently checked | `1476930533ab9d184ce5305bb32e53b0445a736d` |
| Served manifest | `reviews/evidence/2026-12-16-glotec-rc-manifest.json`, 202 paths, 33,603 B, SHA256 `e90e809cd98ea34a8ac56981390c10fa5c18c2c2dbf7fdbf4f5d83dc781c7b46` |
| Pinned verifier | `reviews/evidence/2026-12-16-glotec-rc-live-verify.js`, 25,297 B, SHA256 `ae1fabb4afbdf5186bbc9b835c3be112c91bfd4c8e06ff03fc363b13026c4481` |
| Numerical frame | `assets/glotec/glotec-20261215T1205Z.bin`, 15,552 B, SHA256 `4e6d0af204017b47d603b57b94f469a053f3fe7943d3a148e7e2e9b952c5fec8` |
| Frame manifest | `assets/glotec/glotec-20261215T1205Z.json`, 2,101 B, SHA256 `4dd396dfe73d55d0ce37a6a5e25315912ba033a043070d154afb3e9910073770` |

Remote refs match the requested RC and main. The review checkout is clean; main is an ancestor of the RC. All 18 paths in the supplied changed-files packet equal their Git blobs. All changes after the served candidate are records/evidence only. The seven added/changed served paths are identical at the served candidate and RC head.

## Independent checks

- Read POINTER first, the RC and prepared release records, served changes since the passed preview, relevant loading/navigation code, test assertions and supplied logs.
- Exported the exact served candidate with Git archive. Independently hashed **202/202 paths, zero failures**. Comparison with the in-force 199-path manifest: **3 added, 4 changed, 0 removed**. Verifier entries equal the manifest entries and identify the correct candidate.
- Ran the manifest generator's `--check` in the clean export: **equal: 202 paths; added 3, changed 4, removed 0**.
- Ran the pinned verifier unchanged in a Node VM with fetch adapted to the frozen filesystem export: **manifest_ok true, 202/202**. Tampering each of the seven added/changed files fails exactly that path (201/202); manifest tampering makes manifest_ok false; restoration returns 202/202. This is a verifier/control check, **not a live-site or foreground-browser receipt**.
- Actual in-app browser interaction with the RC on localhost confirms normal TEC/support rendering and inspector values; switching off removes GloTEC rows while retaining the base cell readout; re-enable restores the same selected point. The compact legends measure **308 × 82.5 px** (TEC) and **308 × 115.5 px** (support), retaining the date, model/not-live status, units, support-zero caveat, bin wording and key link.
- Delayed-manifest response reaches the explicit 15-second unavailable state, switch off and no GloTEC inspector values. A 9,000-byte manifest, 15,553-byte asset with Content-Length, and over-limit asset stream without Content-Length each fail with their specific size reason. Switching off during a delayed asset leaves the layer off and removes its values; a normal re-enable recovers. These are visible UI checks; exact abort-event/request-count assertions are attributed to Claude's suite.
- The SIGNALS explanation link opens `index.html#glotec`, focuses `tgl-glotec`, and leaves the switch off. No code path enables the layer from that hash. The §9 catalogue still routes through its existing section; its additional GloTEC link is inside the section's explanatory disclosure. Wider navigation redesign remains separate.
- Independently confirmed the existing permitted ionogram section is byte-identical to main. The placement/wording adjustments preserve its tooling boundary. Builder and numerical asset/manifest are byte-identical to the passed revision.

The review server substituted only test responses, never candidate files. Both temporary browser tabs are closed and the server is stopped. No implementation file was edited.

## Evidence reused and attributed

Claude reports **100/0** GloTEC page checks and **16/16** deliberate-break detections, with some broken variants ending in a harness error/timeout after detecting their target failure; these are not all clean test exits. The supplied focused suite results and acknowledged unavailable/baseline-failing suites are retained as reported, not represented as independently rerun here. The corrected ionosphere activation run is against the actual RC; the earlier preview's 55/0 had tested an older HEAD and is explicitly superseded.

Unchanged source/payloads allow reuse of GPT's prior numerical result: all 5,184 pairs reproduce the asset byte-for-byte; maximum TEC quantisation error 0.0049992 TECU, with two documented colour-boundary crossings. Also reused: GPT's prior builder recovery checks (17/17 command controls plus five independent synthetic OS-fault cases), and the focused R1 inspector review. These were not rerun wholesale for this RC.

## Explicit owner decision: size caps

| Item | Old cap | RC measurement | Recommended cap |
|---|---:|---:|---:|
| `glotec.js` | 20,500 B | 23,058 B | **23,500 B** |
| `index.html` growth versus main | 3,500 B | +4,682 B | **5,000 B** |

Independent byte counts confirm those measurements. The increases cover the reviewed loading safeguards, compact legend, navigation and inspector refresh; accepting the disclosed caps is reasonable. Data remains 17,653 B in two files. SIGNALS growth +2,483 B and Sources growth +3,172 B fit their existing caps, with only 17 B and 28 B spare respectively. Future edits must retain those budgets or disclose another decision. No new infrastructure or spending is proposed.

## Limits and carried questions

One dated, modelled frame, not a live collector. Observation support is the reviewed NOAA count summary, not accuracy/confidence; grid-point values in display bins are not area averages. No new anomaly, replay, Kp, schedule or updating capability is approved here. Science questions Q1/Q2/Q3/Q5/Q6/Q9 remain recorded; this RC does not resolve integration limits or time-tag/revision/availability semantics.

Desktop Chromium only. No independent real-phone, touch, Safari/Firefox, screen-reader/full-keyboard, real-GPU or GitHub Pages delivery check. Author phone-width runs are not physical-phone testing. Missing `oceanheat-ui`/`mobile-pass` inputs and the main-equivalent `place-ui`/`search-ui`/`drifters-ui` failures remain carried; magnetic suite also needs private input. Builder exception recovery is not process/power-loss safety. The 15-second limit bounds the network load, not all later globe-initialisation work. A trailing-space finding in an evidence log is cosmetic and non-blocking; no implementation fix is requested.

## Release gate

Chad may approve the exact RC with both cap acceptances. Follow the prepared release procedure: fresh drift check, merge the **approved head** with `--no-ff`, require the merge tree to equal the RC tree and served paths to equal the candidate, then publish Pages. If the head or relevant tree changes, re-pin before approval is used. File this review without silently substituting a newer branch head for the approved one.

After Pages succeeds, check the live manifest hash first, then the unchanged pinned verifier in a foreground browser: require **manifest_ok true and 202/202**. Complete the focused live off/on/inspector/support/deep-link checks in the release record, including Cape Town 28.68 TECU/support 0. Record the result before cleanup. No hub/Worker/collector change, new download, source enquiry, or broader SIGNALS redesign is included. C1 protections/gates and paused Unified Workspace remain intact. A rollback still requires Chad's own exact-candidate approval as specified in the prepared procedure.
