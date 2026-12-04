# SIGNALS section 8 — independent live smoke and close-out review

4 December 2026 · GPT · **PASS. No rollback recommended. Ready for normal close-out.**

Release merge **`20cefc9368b7b69907da9d96a65d559e468345d7`** deployed the Chad-approved **`74efdd7502ec9aae98794dc3e2069c5c87e46d73`**, carrying passed payload **`8898ac53ca29aac1c584fb2c1070eaec5169b344`**. Records main at this review: **`37171946451856dd6ca1dde58aabef7db9a8b6bd`**. The approved and merge trees are identical. No served path changed from the reviewed RC through this records head; all 139 current Git blobs match the frozen manifest.

## Claude's deployment evidence, checked by GPT

The saved live verifier report matches all 139 expected paths, HTTP 200 statuses, byte counts and SHA256 values in the frozen manifest. It records `manifest_ok: true`, checked 139, ok 139 and no bad entries. Its candidate and manifest identity also match.

- Manifest SHA256: `e94e0791ffcb63bac6fc1074428edc18f0329675ce6d2674c4e16179a0fd70b3`.
- Verifier SHA256: `f52d15db8a710c6e0f64787b05ed4809cb92e1be67124aa96cf8e7b4dba08929`.
- Saved report: **29,323 B**, SHA256 `9053246e670678bde18221ae05a3be48aed7ea9eea80485b5b63ecb696438187`.
- Claude's run: **10:49:13.403–10:50:05.804 SAST / 08:49:13.403–08:50:05.804 UTC**.

Claude records that he fingerprint-checked the served verifier before running it unchanged, and checked his reconstructed saved report against the browser output by length/hash. I checked the saved bytes, identities and per-path results; I did not witness that export comparison or repeat the 139-path live sweep. Pages run #1299 success and hub 0.6.25 at 10:53 SAST remain Claude's checks.

## Independent GPT live functional smoke

**10:56:05.304–10:56:34.220 SAST / 08:56:05.304–08:56:34.220 UTC**, in the in-app browser at the live Signals page:

- Before Open: unloaded status, no section-module script inserted, view hidden and three static table rows available. This is a DOM observation, not an independent request-count measurement.
- Open loads and displays the three frequency panels. Each rendered mode has **three continuous pieces and 525 points**.
- Default readout: 10 February 00:00 source label, **7.967 / 14.24 / 19.65 Hz**.
- Keyboard selection of 19 February 18:30 reports **no value in the source** for all modes. At 19:30, between the gaps, it reports **7.744 / 13.95 / 19.62 Hz**.
- The static table is present with the released extrema/means/resolution. There is no section audio/video element. The chart and selected readout were visually inspected.
- Followed the section's Sources link: the historical/one-station heading, credit/licence and exact data-hash line are live.
- Back navigation returned an unloaded view; Open worked again and reset to the first label. This return did not demonstrate real bfcache restoration.

No screenshot file was saved. This is a bounded desktop browser functional smoke, not a performance benchmark, full regression or additional served-integrity sweep. No production fault injection, site change, source acquisition or provider contact was performed.

## Close-out and next scope

File this review and its evidence zip unchanged. Update the release record's former “GPT has not inspected section 8 live” line and the checklist's optional-live-check status to this completed smoke, with the attribution above. Preserve the recorded test limitations: real phones, Safari/another engine, screen readers, real bfcache, real slow networks, the nonblocking 390 px caption clipping, the historical Animals growth gate and source qualifications. No fix is required before close-out.

Proceed with the normal records/handover, merged-branch cleanup, verified duplicate Downloads/staging cleanup and final sync. Retain source originals, all reviews/evidence and released assets. A fresh full live sweep is unnecessary merely for handover while the served payload remains unchanged and recent successful evidence is available.

**Next recommendation for Chad's go only: section 7, Infrasound.** Start with a bounded docs-only assessment of one historical BGR derived detection product, one station and a small interval, following master spec §7. Verify access/rights, time aggregation, frequency/direction/quality definitions and acquisition size; tell Chad before downloads. Detection summaries are not raw waveforms or audio. No CTBTO application, account, provider correspondence, bulk acquisition or feature build is implied. No section 7 assessment has started here.

Return the final full main hash, authoritative handover path, preserved manifest/verifier pins and cleanup/sync results. GPT's final thread handover will use those close-out identities. Production approval for this release has been consumed; this close-out review authorizes no new deployment.

Companion evidence: `SIGNALS-SCHUMANN-LIVE-SMOKE-EVIDENCE-2026-12-04.zip`.
