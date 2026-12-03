# SIGNALS section 1 (Electromagnetic frequencies, Landsat 9 Cape Town): release candidate packet

3 Dec 2026 · Claude · branch `signals-landsat-rc`. **Not merged, not deployed, not approved for release.** A release needs Chad's own "Approve: …" line naming the exact candidate commit. Times are UTC (clock readings). Written 18:05 UTC.

## 1. Candidate

- **Served tree:** `25e67bb5b3f4f3a522926fee936a8eabd9ceb612`, the preview GPT passed (R1 closed), unchanged.
  - The RC branch starts at that commit and adds records only: this packet, the manifest and verifier, the L5 evidence, the manifest tool, the filed GPT evidence zip, checklist and STATUS.
  - No served path differs from `25e67bb`. The manifest is written from a clean `git archive` export of `25e67bb` and checks equal to it.
- **Base on main:** `b447251` (Animals live). Main had no later commits when checked (`git ls-remote`, 3 Dec).
- **Merge:** the RC merges cleanly into main. The served change against main is exactly the 28-path section 1 preview diff, plus the review fixes.

## 2. GPT reviews on this candidate line

| Review | Result |
|---|---|
| Integrated preview (`4e56b25`) | REVISE R1–R3, C1. Filed `reviews/2026-12-03-signals-landsat-integrated-preview-review-gpt.md` (`60352c18…778f`) and evidence zip (`2902104a…3f05`) |
| R1–R3/C1 fixes (`62242cd`) | R2, R3, C1 closed; R1 drawing boundary REVISE. Filed `reviews/2026-12-03-signals-landsat-r1-fixes-recheck-gpt.md` (`590ade82…567b`); evidence zip filed now (`5cb554cf…d314`) |
| Final preview (`25e67bb`) | **PASS, R1 closed.** Filed `reviews/2026-12-03-signals-landsat-r1b-recheck-gpt.md` (`0883a409…0c4f`) and evidence zip (`35e9d0e1…140a`) |
| Release candidate (`85da331`) | **PASS.** Filed `reviews/2026-12-03-signals-landsat-release-rc-review-gpt.md` (`caae4df2…09f8`) and evidence zip (`46f2c25f…6724`) |

- *(Corrected: GPT's preview PASS was not on the Mac when this packet was first written; it has since been saved there and is filed above, its sha equal to the Mac copy and to the value GPT stated.)*

## 3. L5: USGS checksum recheck (metadata only)

- **Read:** the LandsatLook STAC items `…_T1_SR` and `…_T1_ST`, in the browser pane at **18:02:48 UTC**. Both returned HTTP 200; item `updated` stamps are 2026-01-18 and 2026-01-17, unchanged since the source fetch. No data file was downloaded.
- **Result: 12 of 12** `file:checksum` values (multihash prefix `1340` removed) equal the SHA-512 pins in `reviews/evidence/2026-12-03-signals-section1-assessment/source-SHA512-usgs-pins.txt`.
- **Evidence:** `reviews/evidence/2026-12-03-signals-landsat-rc/l5-usgs-stac-checksums.json` and `l5-result.json` (comparison). *(Corrected per GPT's RC review: the first file is a recorded extraction of item IDs, HTTP status, `updated` stamps and checksum fields, copied exactly. It is not the complete raw STAC response.)*

## 4. Served-file manifest and pinned verifier

- **Base:** the in-force Animals release manifest `reviews/evidence/2026-12-03-animals-assessment-refresh-manifest.json` (124 paths, sha256 `277b086d…2361`), kept unchanged as its own record.
- **Tool:** `phase1/signals/release_manifest.mjs`, a copy of `phase1/animals/release_manifest.mjs` (the tool that wrote that base). It is changed only to cover `assets/signals/landsat/` instead of `assets/animals/`, with section 1 wording. It refuses to overwrite the base or any existing file.
- **Manifest:** `reviews/evidence/2026-12-03-signals-landsat-rc-manifest.json`, **133 paths**, sha256 `61bffef2bfb6a3d6e19eaa38f0bd2dd71888439bd2e2ef102dfffb2b46e857b7`.
  - It keeps all 124 base paths: 122 byte-identical, 2 changed (`signals.html`, `sources.html`).
  - Added 9: `signals-landsat.js` and the 8 files of `assets/signals/landsat/`. Removed 0.
  - `--check` against the export: equal.
- **Verifier:** `reviews/evidence/2026-12-03-signals-landsat-rc-live-verify.js`, sha256 `da35dd605930d29646a2440b6be8e02718b318b3cafd382dac1ccd14d63274fe`.
  - Expected values are embedded from the manifest only.
  - It first checks the manifest's own sha256 on the site, then every path. Candidate `25e67bb…`.
  - To be run unchanged in a browser tab on the site after an approved deployment.
- **Local trial of the verifier mechanics** (not the live site): a copy with only `SITE` pointed at a local server of the export gave `manifest_ok: true, checked 133, ok 133`. A negative control that changes one byte of `places.json` in transit gives `ok 132`, bad = that path.

## 5. Evidence reused (served files unchanged since GPT's PASS)

- **Preview record** `reviews/2026-12-03-signals-landsat-ui-preview.md`, addenda 1–3. They cover:
  - builder `--check` (byte-identical) and builder tests 21/21;
  - section suite 95/95;
  - break sweep 25/25, plus the R1b reruns;
  - the shared Signals suites;
  - Animals tab baseline 349/42;
  - screenshots pixel-identical.
- **Measured:** module 24,231 B, first open 278,392 B, SRI `sha384-x8DAEz8/…1quW` (key `202612032000`).
- **Assessment rev 2.3** and source evidence, unchanged.

## 6. At release (after Chad's Approve line), not now

1. Merge `signals-landsat-rc` into main.
2. Change REGISTER's Landsat entry status from "branch preview only" to live, with the release time.
3. After deployment, run the pinned verifier unchanged on the live site and file its report.
4. Rollback: revert the merge. The served comparison then returns to the Animals 124-path manifest.

## 7. Limits

- **Untested:** Safari, real phones, screen readers, a real bfcache restore, slow real networks, hardware performance.
- **Not independently validated:** the values. USGS caveats are stated on the page.

## 8. Release identity addendum (records-only head), 3 Dec 2026

Written after GPT’s RC review (PASS for `85da331`). Clock reading 18:14:34 UTC (corrected from a mistyped 18:19).

- **Changes after `85da331`, records only:**
  - filed unchanged, each sha equal to the Mac copy:
    - GPT's final preview PASS (R1B) and its zip;
    - GPT's RC review and its zip;
    - the earlier assessment-stage GPT files not filed before: the rev 2.3 R5 recheck (`a10691cd…4e41`) and the three assessment evidence zips;
  - corrections to this packet: the missing-file note, and the L5 evidence description;
  - checklist rev 22: the section 1 summary row, L2a/L2c status, L3d/L6, new L7;
  - STATUS.
- **Identity, checked on the working tree before the commit:**
  - **All 133 payload files** listed in the manifest are byte-identical to `85da331` and to `25e67bb`, and match the manifest's bytes and sha256 (0 mismatches).
  - **Manifest** `61bffef2bfb6a3d6…57b7` and **verifier** `da35dd605930d296…74fe` are unchanged from `85da331`.
  - **Main** is still `b447251` (`git ls-remote`) and an ancestor of this head, so a fast-forward is possible.
  - **Tree:** clean apart from these records.
- **The release boundary is as GPT's RC review states.** After Chad's Approve line naming the final head:
  1. Merge without force-push.
  2. Confirm payload identity.
  3. After deployment, fetch and sha-check the verifier.
  4. Run the verifier unchanged. It must report **both** `manifest_ok === true` and 133/133 correct.
  5. Save the full report.
  6. Inspect the settled live section: four views, aerosol marking and legend, and the eight-place table.
