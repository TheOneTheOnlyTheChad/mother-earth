# SIGNALS C7 final RC review

13 December 2026 · GPT independent reviewer · **PASS for the reviewed C7 release, subject to Chad’s own exact-commit approval.** No merge or deployment performed by GPT.

## Frozen identity

- Served candidate: `769964d8e6f54eb0f640a9afff7c1174155d101d`, signals-c7-build.
- RC/merge head: `70f025a4af63f4ecf2d06921fbd77e61c9629a78`, signals-c7-rc. All changes after the served candidate are records only.
- Main: `1338ff1e139abcaa6012f064d7ec4832daeb1cc9`, unchanged and an ancestor. Remote heads independently checked and agree.
- Manifest: `reviews/evidence/2026-12-13-signals-c7-rc-manifest.json`, 31,221 B, SHA256 `9ef3bd491a75158fc0616154556725b0316b961babb3abb8c933e4fd180a6def`.
- Verifier: `reviews/evidence/2026-12-13-signals-c7-rc-live-verify.js`, 23,547 B, SHA256 `d39f113d28a598c3dd88699fe6eae9e3e8c175ce7168a8b20b53a064a9a6b42f`. Mac packet hashes agree.

## Final change and scope

The module delta from passed preview r1 is exactly the requested D11 text clause: “no brightness matching is applied.” Sources now explicitly distinguishes source DN/reflectance from averaged, stretched/clipped, lossily compressed display images. The loader key/SRI are restamped. All derived pictures and masks, the host bridge and the builder retain their reviewed identity. q89, D11/D12, fixed source selection and all accepted caps are unchanged. D6 and Sentinel-1 remain outside this release.

Independent manifest comparison with C5: **187 total paths; 9 added, 3 changed, 0 removed**. Changed existing paths are exactly signals.html, sources.html and signals-landsat.js. No C1 asset or protected-preview code is introduced. Diff after the served candidate contains REGISTER, STATUS, docs and review/evidence records only.

## Independent checks

- Created a clean git-archive export of the **served candidate** and ran its manifest tool --check against the pinned RC manifest: **equal 187 paths; added9, changed3, removed0**.
- Checked the verifier’s complete embedded file list against the manifest and both SHA256 pins.
- Executed the **unchanged verifier** in a Node VM with fetch mapped to the local RC files: manifest_ok true, **187/187**. This is an offline logic/file check, not a browser/HTTP/live run.
- Five separate byte-tamper controls (module, natural picture, SWIR reasons, place table, Landsat host) each fail exactly the changed path:186/187. Altered-manifest control returns manifest_ok false while the unchanged files remain187/187. No actual file was modified.
- Both module loader SRIs match their bytes. S2 module14,986 B; independently summed first use262,057 B; signals.html growth2,119 B and Sources growth1,864 B. All within accepted limits. Later-view/reopen assets are unchanged.
- Fresh actual-module offline state probe at this head confirms failed SWIR → new host generation → natural reopen succeeds, preserving same-generation failure messages. Minimal DOM/decode fixtures; not browser rendering. Earlier preview checks for the unchanged behavior and assets carry with identity qualification.

The REGISTER entry records both products, checksum chain, derived files, credit, processing, limits and owner decisions, and correctly remains “release candidate, not live”. The dated note preserves the old Landsat deferred wording. The release record correctly leaves approval/merge/live sections pending. Rollback by reverting the no-ff merge’s first-parent change restores the prior C5 served tree/pins, followed by Pages and C5 verification.

## Approval identity and release procedure

Name **both** the served candidate and exact RC head in Chad’s line: the final hand-back says to name the candidate, while release step1 compares the RC merge head to the approval. Naming both removes that ambiguity. Recheck remote heads before merging. Merge the exact approved RC head with --no-ff into the unchanged main; verify merge tree identity and candidate served-byte identity, then deploy via Pages. If filing this review would move the RC branch, file it after the approved merge in the release records commit, or return the new exact head for approval; do not merge a moved head under the old line.

After Pages succeeds, fetch/hash the live manifest first, run the pinned verifier unchanged and require **manifest_ok true plus187/187**, then perform the listed focused live checks: host first use, S2 requests/views/thermal fallback, boundary/readout/credit and pagehide/reopen. Record actual merge, Pages run, times and live evidence; update REGISTER and in-force pins only for the actual released state. Roll back if a release-blocking mismatch remains. C1 stays protected; no hub deployment is part of this C7 approval.

## Limits and attribution

Claude’s Chromium89/0, builder38/0, other suites and break-sweep results remain attributed to Claude. Full browser and raster-builder suites were not independently rerun; the reviewer environment lacks those dependencies. No new phone, Safari, accessibility, real bfcache, slow-network, heap or compression evidence is claimed. No source data downloaded, provider contacted or raster rebuilt. Live verification necessarily follows the separately approved deployment; the187/187 here is local fixture/export evidence only. Scientific qualifications and all earlier owner decisions remain unchanged.

**Suggested owner approval:**

Approve: Release SIGNALS C7 served candidate `769964d8e6f54eb0f640a9afff7c1174155d101d` by merging `signals-c7-rc` at exactly `70f025a4af63f4ecf2d06921fbd77e61c9629a78` into main `1338ff1e139abcaa6012f064d7ec4832daeb1cc9`, deploy through GitHub Pages, then require the pinned manifest check and verifier with manifest_ok true and187/187, complete the focused live checks and record the release. Keep C1 protected and all accepted limits unchanged.

GPT’s suggested line is not Chad’s approval.
