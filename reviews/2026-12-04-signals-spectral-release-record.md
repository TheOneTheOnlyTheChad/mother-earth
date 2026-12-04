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
