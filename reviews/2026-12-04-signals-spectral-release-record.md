# SIGNALS section 2 (Spectral fingerprints): release record

4 Dec 2026 · Claude. Times UTC (clock readings) unless marked SAST. Written 05:59:48 UTC.

## 1. Approval and identities

- **Chad's Approve line (verbatim):** "Approve: release SIGNALS section 2 (Spectral fingerprints) from signals-spectral-rc at ab5bb21fef130c87a9e5db9b8049d9b2c76a86e0 — payload 2f2bb09, 136-path manifest 3825ca5f…7bc2, pinned verifier 3b1b2932…504d. Merge to main without force-push, deploy via Pages, run the pinned verifier unchanged and require manifest_ok true and 136/136, inspect the live section and save the evidence."
- **Approved head:** `ab5bb21fef130c87a9e5db9b8049d9b2c76a86e0` (records-only head after GPT's RC PASS for `5176ccf`).
- **Payload provenance:** `2f2bb0937ba6df51dcb608fe3d057390d450c6a6` (preview r1, passed by GPT). All 136 manifest paths have identical git blobs in `ab5bb21` and `2f2bb09`.
- **Release merge:** `7886f89c1f505f4e71ef4008d3542e822d4834a7`, `--no-ff` merge of `ab5bb21` into main `58f6a8f` (main unchanged since the RC; no force-push). Merge tree equals `ab5bb21`'s tree, checked before push. Pushed **05:51:14 UTC**.
- **Pages:** "pages build and deployment" for `7886f89`: success, completed 05:52:12 UTC (`gh run list`).

## 2. Pinned live verifier

- Fetched from the live site and sha-checked first: 17,695 B, sha256 `3b1b293250b0907a30e38242181d2cec1c0bcab923383e128cb511cd785b504d` = pinned. Run unchanged (evaluated as fetched), detached, in the browser pane on a no-CSP page of the site (the manifest JSON).
- **Result: `manifest_ok: true`, checked 136, ok 136, bad 0**, 07:56:36–07:57:29 SAST (05:56:36.117–05:57:29.072 UTC). Candidate field `2f2bb09` (payload provenance, as GPT noted).
- **Report:** `reviews/evidence/2026-12-04-signals-spectral-live-verify-report.json` (28,695 B, sha256 `01ef88cc5c25f1a72c299de1a3d84bfcf90525d8abb05329721f8c29a6ef6981`). It was written in the container from the manifest plus the run's own header values, and its length and sha256 equal those of `JSON.stringify(report, null, 2)` computed in the pane on the verifier's returned object, so it is byte-identical to the verifier's own output (not a browser export, but not a lossy reconstruction either).

## 3. Live inspection (`reviews/evidence/2026-12-04-signals-spectral-release/`)

- Before Open: no spectral request; static disclaimer ("Reference only: …"), sample and feature tables present.
- Open: exactly two requests, module (14,324 B decoded, `?v=202612040700`) and data (26,115 B); state ready.
- Three curves with gaps: line runs 3 / 1 / 3, dots 470 / 474 / 457. Default readout 2.2050 µm (136.0 THz), kaolinite 0.288 (feature table value).
- Keyboard readout: channel 1, 239 (kaolinite "deleted by USGS"), 480. Error band toggles on (7 shapes).
- R1 path (synthetic `pagehide`/`pageshow`, not a real bfcache restore): band on → leave → reopen gives band off, checkbox unchecked, no band shapes, curves redrawn; static tables kept.
- Drawing-failure → Try again: not exercised live (needs fault injection); covered by suite check 13b at `2f2bb09`.
- Sources `#signals-spectral` and its contents link live; catalogue item 2 links to `#spectral`.
- Screenshot `live-section-band-on-channel239.jpg`, looked at by eye.

## 4. Rollback (only on Chad's authorization)

`git revert -m 1 7886f89c1f505f4e71ef4008d3542e822d4834a7`, push, wait for Pages, then run the section 1 verifier `reviews/evidence/2026-12-03-signals-landsat-rc-live-verify.js` (133 paths) unchanged, subject to any intervening changes.

## 5. Not covered / carried

- Real phones, Safari/second engine, screen readers, real bfcache, slow real networks, hardware/performance: untested.
- Scientific qualifications (2003 descriptions superseded in Version 7; metadata XML MD5 differences; no identification implied) stay on the page and in Sources.
- `signals-animals-ui` 19b: 107/108 at `e766d19` (+8,521 B); current static growth +8,529 B; historical whole-page gate; no Animals run.
- No independent GPT live check of section 2 yet.

## 6. Close-out (appended 06:19 UTC, 4 Dec 2026)

### 6.1 Identity (checked in git at close-out, not recalled)

| Role | Commit | Tree |
|---|---|---|
| GPT-passed payload (preview r1) | `2f2bb0937ba6df51dcb608fe3d057390d450c6a6` | — |
| GPT-passed RC | `5176ccf900c9d562c73f0b4dd9da1024ce00bea6` | `f730a654…` (records differ) |
| Chad-approved head | `ab5bb21fef130c87a9e5db9b8049d9b2c76a86e0` | `6d495188684ba2a6cbb9cb1e2726b9d76bfbcf20` |
| Release merge (deployed by Pages) | `7886f89c1f505f4e71ef4008d3542e822d4834a7`, parents `58f6a8f` and `ab5bb21`; commit time 05:51:12 UTC; pushed 05:51:14 UTC | `6d495188684ba2a6cbb9cb1e2726b9d76bfbcf20` (= approved head's tree) |
| Main when GPT checked (records) | `333a61195e5b4b4e35ccdd79666b1a8bde3dbe6f` | — |

- The commits differ by role; what matters is the verified equality: **all 136 manifest paths are the same git blob at `2f2bb09`, `5176ccf`, `ab5bb21`, `7886f89` and `333a611`.**
- Pages deployed `7886f89` ("pages build and deployment" success, 05:52:12 UTC).

### 6.2 Served-file check against the reviewed manifest

- Manifest `reviews/evidence/2026-12-04-signals-spectral-rc-manifest.json` (136 paths, 22,406 B, sha256 `3825ca5fd7caa0122d7f9b038b54e9648f2d9c5fb38a00fa67e2278448037bc2`): the verifier fetched it from the live site first and confirmed its sha (`manifest_ok: true`), then fetched every path and checked status, bytes and sha: **136/136 ok, 0 bad**, 05:56:36.117–05:57:29.072 UTC.
- Verifier `reviews/evidence/2026-12-04-signals-spectral-rc-live-verify.js` (17,695 B, sha256 `3b1b2932…504d`), sha-checked on the site and run unchanged.
- **Report saving method (exact):** `reviews/evidence/2026-12-04-signals-spectral-live-verify-report.json` was **rebuilt** in the container from the manifest and the run's header values, then **verified byte-identical** to the pane's own `JSON.stringify(report, null, 2)` of the verifier's returned object by length (28,695 B) and SHA256 `01ef88cc5c25f1a72c299de1a3d84bfcf90525d8abb05329721f8c29a6ef6981`. It is neither a direct browser export nor an unverified reconstruction.

### 6.3 Attribution

- **Claude** authenticated and ran the live verifier (manifest_ok true, 136/136) and inspected the live section (§3).
- **GPT** reviewed the implementation and RC, and independently checked git identity, the saved report against all 136 manifest entries, and the saved screenshot (GPT's close-out notes, relayed by Chad, 4 Dec). **GPT has not independently inspected section 2 live.**

### 6.4 Hub

- **0.6.25, untouched** by this release (page only). Read fresh at close-out: `/status` `collector_version` 0.6.25, 06:16:09 UTC.

### 6.5 Rollback

- `git revert -m 1 7886f89c1f505f4e71ef4008d3542e822d4834a7`, on Chad's authorization, reviewed against later main; then verify against the section 1 manifest `reviews/evidence/2026-12-03-signals-landsat-rc-manifest.json` (133 paths, `61bffef2…57b7`) with its verifier `…-landsat-rc-live-verify.js` (`da35dd60…74fe`).

### 6.6 Carried (not resolved)

- Leave/reopen live check used **synthetic** `pagehide`/`pageshow`, not a real bfcache restore.
- Drawing-failure → Try again passed before release (suite 13b at `2f2bb09`); **not injected live**.
- Real phones, Safari or a second engine, screen readers, slow real networks, hardware and performance: untested.
- Science and source qualifications (assessment rev 2.1; on the page and in Sources as applicable): the 2003 descriptions are superseded in Version 7; the two metadata XMLs match ScienceBase in size but not MD5; the measurement-geometry qualification stays as recorded in the assessment; no identification is implied.
- `signals-animals-ui` test 19b: 107/108 at `e766d19` (+8,521 B; now +8,529 B), a disclosed historical whole-page gate. No Animals testing cleanup or preservation-pin extension required.
- No independent GPT live check of section 2 (optional).
