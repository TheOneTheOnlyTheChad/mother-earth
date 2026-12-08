# SIGNALS §9 ionosphere activation, with the 67-mark overview: release record

8 Dec 2026 · Claude. Times are UTC; SAST = UTC + 2. In SAST: merge pushed 17:23:10; verifier 17:24:29–17:25:26; hub read 17:26:16.

## Authority and identity
- **Chad, verbatim:** "Approve: merge and deploy RC head `aed762711d8ca2c654236139d75e94334600ab70` on `signals-iono-activate`, with manifest payload `35bf378ab8e82b2e58321dc117d0a8d14fbe2989`, enabling the single permitted GR13L ionogram and the 67-mark overview. Run the reviewed live verification and focused smoke. No hub changes."
- **Identities:**

  | Role | Commit |
  |---|---|
  | approved RC head (merged) | `aed7627` |
  | manifest payload candidate | `35bf378` |
  | passed integrated preview | `6fe0cb1` |
  | base main | `48ac68e` |
- **Before merging,** `git ls-remote` showed main at `48ac68e` and the branch at `aed7627`, as reviewed. The head stayed frozen for the approval.
- **GPT's final RC review, filed unchanged:**
  - review: `reviews/2026-12-08-signals-iono-activation-rc-final-review-gpt.md` (10,154 B, sha256 `6606222187a6cc0066d46ebd6937c9ffa73605ea9a1445708f0f985fef5b7f10`): **PASS for RC head `aed7627`**;
  - evidence: `reviews/evidence/2026-12-08-signals-iono-activation-rc-final-review-gpt/` (zip 221,189 B, `62f09af002846ca27ff0ff7e1460839aa5e98f92ec225ec826508d1afe8b4725`; MANIFEST 28/28);
  - checked before filing: no image bytes, no forbidden hash, no private marker.

## Release
- **Merge `dd93a331b0544a72101ee84cfac4136084ba4c48`:** made with `--no-ff` and signed; parents `48ac68e` and `aed7627`. Its tree is identical to the RC head's. Pushed 15:23:10.
- **Deployment detected 15:24:22:** `signals-iono.js` served 200 with sha256 `87df399d…`. It was 404 on the polls before.
- **Served changes** (all equal to the reviewed preview `6fe0cb1`):
  - added: `signals-iono.js`; `assets/signals/ionosphere/signals-iono-GR13L_20240502_102500.webp` (the single permitted image); `assets/signals/ionosphere/SOURCE.json`;
  - changed: `signals.html`, `sources.html`, `signals-overview.js`.
  - No hub change.

## Live checks
These are Claude's checks. Evidence: `reviews/evidence/2026-12-08-signals-iono-activation-release/live-checks.json`.
- **Pins fetched live:**
  - manifest: 27,013 B, `756b72ab…a965`, checked first;
  - verifier: 20,627 B, `b51e76b7…5a52`.
- **Pinned verifier.** It was run unchanged and detached: **`manifest_ok` true, 162/162**, 15:24:29–15:25:26. **Passes.**
  - The page compared all 162 rows with the live manifest: no mismatch, and all returned 200. Report digest `d8f35cad…59c0`.
  - This manifest and its verifier are now in force; the overview's 159-path set is history.
- **Focused smoke, desktop, on a fresh load.** **Passes.**
  - Before Open, nothing is fetched. One ionosphere section; the acknowledgement verbatim and visible, directly under the image's place; the original LGDC link; all ten values labelled "autoscaled — not manually verified". Catalogue entry 9 names the one historical ionogram.
  - Open loads exactly the module (`?v=202612081300`) and the permitted WebP, in one generation. The image is 900 × 600 from verified bytes. The labels are a separate SVG layer with five groups; switched off, the original stands alone; switched on again, they return. The caption says the image is unchanged.
  - The overview, opened beside the ionogram: "Shown: 67 marks in four panels". 42 table rows; the ionosphere row drawn and linked once; one module request (`?v=202612081300`); "about 13 KB". The ionogram stays shown.
- **390 × 844** (emulated; reset to desktop afterwards). **Passes.**
  - The document stays 390 px with the values table closed, open, and open after the image loads.
  - The table (419 px) scrolls inside its 358 px container (`overflow-x: auto`), and its last column is reachable.
  - The overview shows 67 marks without widening the page.
- **Sources:** the entry carries the acknowledgement verbatim, the original link, the permission's limits and the label.
- **Hub `/status`, read only (15:26:16):** `collector_version` 0.6.25. Archive: none pending, no gaps.
  - The latest rows not OK: opensky-bbox (31 Oct row), history:drifter-fixes (3 Dec row), firms:recovery (separate recovery job), and ships, now degraded.
  - These are latest logged rows, not current feed health (GPT's triage). Nothing was changed or investigated.

## Final private-material checks (run on the RC head after all records were present)
These ran on `aed7627` before the approval, are filed here, and the merge tree is equal to it. Evidence: `reviews/evidence/2026-12-08-signals-iono-activation-release/`.
- `signals-iono-activated` in local mode, with the private inputs: **56/56**.
- In public mode: **55/55**.
- Standalone `check-activated` against base `48ac68e` (`check-activated-at-rc-head.txt`):
  - activated true; 6,591 blobs, 3,076 archive members;
  - eight forbidden hashes; two other-image pixel references and the permitted reference;
  - five private text files, 78 markers;
  - **exactly one permitted image copy, at its path; no new private material.**
- **The pre-existing public items, unchanged and for Chad's separate decision:**
  - GPT's 6 Dec assessment review and its evidence carry the enquiry text and the provider addresses;
  - REGISTER and three archived copies carry Chad's Gmail address in the GFW access line.
  
  Nothing was redacted and no history was rewritten.

## Rollback
`git revert -m 1 dd93a33` returns main to the overview release, with its 159-path manifest and verifier (`reviews/evidence/2026-12-08-signals-overview-rc-*`). The ionosphere routes then go back to 404.

## Limits
- Chromium only: no Safari, phones, VoiceOver, real bfcache or hidden-page lifecycle.
- Compressed transfer sizes were not measured.
- The 390 px check was emulated, not on a physical phone.
- The sound suite's 12 baseline failures carry over.
- **GPT live smoke, 8 Dec 2026: PASS** (`reviews/2026-12-08-signals-iono-activation-live-smoke-gpt.md`, filed unchanged, sha256 `1e646ded…4dcb`; evidence zip `reviews/evidence/2026-12-08-signals-iono-activation-live-smoke-gpt/`, sha256 `466745bf…b1df`, its MANIFEST 7/7).
  - **What GPT checked:** the manifest and verifier SHA pins first; the six release paths (7/7 selected responses); the focused UI: before Open; Open at 900×600 with five SVG groups; the labels toggle; the overview with 67 marks, 42 rows and one link; at 390 px, page width 390 with the table in a 358 px container; ten labels.
  - **What GPT did not do:** run all 162 production paths independently (Claude's 162/162 stands as the full served check); a full regression; Safari, phones, VoiceOver, real bfcache; compressed transfer sizes.

## Next
- C17 and the overview's ionosphere row are released.
- Cleanup and the handover: done 8 Dec on Chad's go (`reviews/2026-12-08-signals-iono-activation-closeout.md`; handover `reviews/2026-12-08-signals-handover-ionosphere-to-f1.md`).
- Carried into the handover:
  - the two privacy items (Chad's decision);
  - the overview builder's symlinked-path quirk on macOS (GPT r2 note);
  - the manifest script's console line not listing the ionosphere folder (cosmetic);
  - the private inputs staged in the container, to be removed at cleanup.
