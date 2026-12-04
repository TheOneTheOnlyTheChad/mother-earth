# SIGNALS section 2 — release-candidate review

**PASS for `5176ccf900c9d562c73f0b4dd9da1024ce00bea6` on `signals-spectral-rc`.** The 136-file payload is identical to the passed preview r1. The manifest, pinned verifier, source-metadata comparison and bounded manifest-tool change check out. No further implementation round is requested. Chad alone approves production.

Reviewed 4 December 2026. GitHub refs independently read: RC as above; main `58f6a8f93107bb05771dea965d6301fb7d95b248`. Passed payload provenance: `2f2bb0937ba6df51dcb608fe3d057390d450c6a6`. The detached review checkout is at the exact RC, clean. Main is an ancestor of it, so the claimed clean/fast-forward integration is supported by Git ancestry. No production write, provider request or scientific source download occurred.

## Payload identity and manifest

For every manifest path I compared the RC and passed-preview Git blob identities, then checked actual locally retained file bytes against both the RC Git object identity and the new manifest's length/SHA256. All **136/136** match. The private fixture used for mechanics testing was assembled only from those checked files: RC checkout where present, otherwise retained Mac project copies verified against the exact RC object. It is not a live deployment.

The eleven changed paths after preview r1 are records/evidence and `phase1/signals/release_manifest.mjs`. No payload path changes. Shared styles and `phase1/worker.js` are unchanged from main. The prior source, graph, lifecycle and R1-closure evidence therefore remains applicable; no page suite or builder rerun was warranted here.

| Item | Verified result |
|---|---|
| In-force base | Section 1's 133-path manifest, unchanged from main |
| Base SHA256 | `61bffef2bfb6a3d6e19eaa38f0bd2dd71888439bd2e2ef102dfffb2b46e857b7` |
| New manifest | `reviews/evidence/2026-12-04-signals-spectral-rc-manifest.json`; 136 unique paths; 22,406 B |
| Manifest SHA256 | `3825ca5fd7caa0122d7f9b038b54e9648f2d9c5fb38a00fa67e2278448037bc2` |
| Verifier | `reviews/evidence/2026-12-04-signals-spectral-rc-live-verify.js`; 17,695 B |
| Verifier SHA256 | `3b1b293250b0907a30e38242181d2cec1c0bcab923383e128cb511cd785b504d` |
| Retained | All 133 base paths; 131 entries identical |
| Changed | Only `signals.html` and `sources.html` |
| Added | `signals-spectral.js`, `assets/signals/spectral/SOURCE.json`, `assets/signals/spectral/usgs-splib07a-beck-3.json` |
| Removed | Zero |

All root HTML/JS/CSS and all files in both relevant Signals asset directories are covered. Base provenance, path uniqueness, recorded change arrays and counts agree with the underlying tree. The manifest and verifier both name `2f2bb09` as **payload provenance**; the release candidate is `5176ccf9`. Preserve that distinction when recording approval and deployment.

Module remains **14,324 B**; data **26,115 B**; lazy first open **40,439 B**. HTML is **33,912 B**, +8,529 B against base main. SRI matches the actual module, key `202612040700`. The agreed 18,500 module target / 26,500 data cap / 45,000 lazy-first-open cap remain satisfied.

## Manifest tool and verifier mechanics

The manifest tool now discovers `assets/signals/spectral/` as well as Landsat. I read the full diff. The helper handles a missing optional directory, preserves inherited paths and retains overwrite refusals; labels/count metadata were also adjusted. Its expected bytes still come from the supplied local tree and base.

Independent bounded controls:

- Current tool on the checked RC fixture: **equal, 136 paths, added 3, changed 2, removed 0**.
- Actual old preview tool against that new manifest: **NOT EQUAL**, as expected because it omits the two spectral asset files.
- Current tool against a correctly reconstructed section 1 fixture and the Animals base: **equal, 133 paths**.

The backwards check establishes equality of the old **file/change arrays**, which is what `--check` compares. It does not mean the updated generator's differently worded serialized metadata would produce the old manifest's exact bytes. The old 133-path manifest itself is preserved unchanged. I independently checked the new provenance/count metadata as well, rather than relying on `--check` for fields it does not compare.

The verifier embeds exactly the frozen manifest's expected path/length/hash tuples and pins its own manifest path/hash. I executed the **exact committed verifier unchanged** in a Node VM with local fixture-backed `fetch`, no external requests:

| Fixture | Observed result |
|---|---|
| Correct files | Manifest true; 136/136; none bad |
| One byte changed, length unchanged | Exactly that spectral data file bad; 135/136 |
| Truncated data | Exactly that file bad; 135/136 |
| HTTP 503 with otherwise correct bytes | Exactly that file bad; 135/136 |
| Fetch exception | Exactly that file bad, error recorded; 135/136 |
| Wrong manifest bytes, correct payload | Manifest false; payload 136/136 |

Every case fetches the manifest first. Release success requires **both `manifest_ok === true` and 136/136 correct**. The last control deliberately demonstrates why the file count alone is insufficient. These are GPT's local verifier-mechanics checks, not a browser or live-site verification. Claude's earlier local server trial remains separately attributed evidence.

The companion evidence contains **435 successful mechanical identity/pin/tool assertions** plus the six verifier controls. This count is not a functional UI-suite claim.

## Source-metadata recheck and review filing

Accepted recent provider observation: Claude's Chrome read of ScienceBase item `586e8c88e4b0f5ce109fccae` at **07:31:38 SAST / 05:31:38 UTC**, recorded in `reviews/evidence/2026-12-04-signals-spectral-rc/sciencebase-recheck-2026-12-04.json`.

I independently compared the recorded file identity, listed **21,812,828 B** and MD5 **`bfe74068d85811e52e5e07d017720a17`** with the builder's actual pin tuple and accepted retained-source identity. The retained SHA256 pin is `d232645740869a82aafcad5839448c50b1dc72965ce042d1374f29b7a798a91c`. They agree. The extraction records the route, item, file and timing, with uploaded/updated dates; it is an attributed metadata extract, not an untouched full HTTP response. GPT did not re-fetch ScienceBase or download the zip again. REGISTER's pre-release-check line is updated.

The filed preview-r1 recheck and its evidence ZIP match the Mac originals byte for byte:

- MD: `3c9a3dfd5e3cbb597161f752d87954dbcac77a610a34416402d76b4f9c31e986`.
- ZIP: `55cccf0b6cf91bc22c7de910156dcd694193b290bba2a0f7d3c60724bee38fb3`.

The packet correctly records 22 break definitions, two affected band reruns plus 20 reused results, original-preview versus r1 sizes, and the previous review-hash correction. The checklist programme row now reflects the actual chosen/built RC state.

One **non-blocking records typo** remains: checklist F4 still abbreviates the first preview review as `23f86caa…024e`. That MD ends **03bd**; **024e** is the ZIP suffix. Correct that row when filing this review. The actual review/evidence files are intact. Keep the 19b **107/108** result explicitly attributed to the earlier e766d193 run at +8,521 B; current static growth is +8,529 B. No Animals run or pin update is requested.

## Approval and release boundary

File this review/evidence unchanged and make the small checklist correction. If that creates a later records-only head, provide a short final identity note naming it and confirming all 136 payload files and both manifest/verifier hashes remain identical to this reviewed RC, current main remains integrated and the working tree is clean. No new feature tests or full RC review are required for that records-only filing. Chad's `Approve:` must name the **actual final exact candidate head**.

After Chad approves: merge without force-pushing, verify deployed tree/payload identity, wait for Pages to serve the new files, fetch and SHA-check the reviewed verifier before running it unchanged, require manifest true plus **136/136**, and save the full result. Inspect the settled section: loading on demand, three curves with gaps, per-channel readout, band toggle, and the two fixed reopen/retry paths where practicable; keep synthetic versus real-bfcache distinctions explicit. Record approved head, merge/deployed commit and payload identity separately. If a report is reconstructed from pane observations, disclose that instead of calling it a raw export.

Keep rollback explicit in the eventual release record. For a merge commit: `git revert -m 1 <release-merge-sha>`, then verify against the preceding section 1 133-path manifest/verifier, subject to Chad's authorization and intervening changes. If a fast-forward strategy is used, record the corresponding actual release-range revert rather than claiming a nonexistent merge parent. No rollback or deployment is authorized by this review.

Real phones, Safari/second engine, screen readers, real bfcache, slow networks and hardware/performance remain untested. Scientific description/XML/geometry qualifications remain carried. No independent GPT live check of section 2 has occurred; it is not released. The section 5 historical gate and the Animals tab's separate baseline remain disclosed, with no testing detour introduced.
