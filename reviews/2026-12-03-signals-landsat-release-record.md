# SIGNALS section 1 (Electromagnetic frequencies, Landsat 9 Cape Town): release record

3 Dec 2026 · Claude. Page only; no hub change. Times are UTC clock readings, with SAST where noted.

## 1. Approval and merge

- **Chad's Approve line (3 Dec 2026), verbatim:** "Approve: merge signals-landsat-rc 272413fbb983ee90b6567ef99a8e761f759ff5cb into main".
- **Heads before merging** (`git ls-remote`): `signals-landsat-rc` = `272413fb…` (the approved head); main = `b447251`.
- **Merge commit `049d1a3d2ce2dccb34e410cd8e47be4e397383b5`** (`--no-ff`, no force-push).
  - Its tree equals the approved head's tree: 0 paths differ.
  - `release_manifest.mjs --check` on it: equal, 133 paths.
- **Pushed 18:15:58 UTC** (20:15:58 SAST): `b447251..049d1a3`.

## 2. Live verification (GPT's release boundary)

- **Deployment.** GitHub's Pages build API was not reachable through this workspace's proxy. Deployment was confirmed directly on the live site at 18:24:04 UTC: the verifier (17,367 B, `da35dd60…`), the manifest (22,390 B, `61bffef2…`) and `signals-landsat.js` (24,231 B, `3996622b…`) were served with the reviewed hashes.
- **Verifier run.** The verifier was fetched from the live site and its full sha256 was checked equal to `da35dd605930d29646a2440b6be8e02718b318b3cafd382dac1ccd14d63274fe` before it ran. It was then run unchanged in the browser pane, on a page with no content-security policy (the manifest JSON URL).
- **Result: `manifest_ok: true`, 133 checked, 133 correct, bad none.** Run 18:24:14–18:25:12 UTC (20:24:14–20:25:12 SAST).
- **Full report:** `reviews/evidence/2026-12-03-signals-landsat-live-verify-report.json` (26,352 B, sha256 `11e1b2a0…df9e`).
  - The pane cannot write files, so the report was rebuilt from the run, as for the Animals release; its note says how.
  - Spot-check: eight live sha256 values read in the pane equal the manifest, including `signals.html`, `sources.html`, the module, `places.json`, two pictures, `index.html` and the largest Moon file.

## 3. Live inspection of the settled section (18:25:53–18:26:06 UTC)

- Before Open, no Landsat file had been requested (0 resource entries). Open loaded and reported "Loaded: one Landsat 9 overpass of Cape Town, 25 November 2025, in four views, with values at eight places."
- **All four views ready**, each showing its picture and legend:
  - natural colour, near infrared and shortwave infrared show the aerosol row with the checkbox checked and the hatching key;
  - thermal shows no aerosol row.
- **Aerosol marking:**
  - natural colour has 18,543 full-opacity hatch pixels, consistent with the 2-in-6 hatch over the 55,453 marked cells;
  - toggled off, there are 0 hatch pixels, the box is unchecked and the legend says "marking hidden"; it was toggled back on afterwards;
  - thermal has 0 hatch pixels.
- **Table:** all eight rows have the reviewed values. Mitchells Plain shows "high — high aerosol: USGS cautions…". Selecting it places the marker at (504.25, 497.25) and shows the caution text.
- **Catalogue:** line 1 reads "available: historical image (one overpass)".
- **Bytes loaded per file:** as pinned (natural 220,860; reasons 8,234; aerosol 20,578; places 4,489; nir 204,140; swir 231,258; thermal 80,406).

## 4. Records

- **REGISTER:** the Landsat entry's status changed to live, with this release.
- **Checklist rev 23:** L7 done.
- **STATUS:** release entry added.
- **Branches kept for now:** `signals-landsat-ui` (`7084b18`), `signals-landsat-ui-r2` (`25e67bb`) and `signals-landsat-rc` (`272413f`). Deleting them is a close-out step, on Chad's word.

## 5. Rollback

- Revert merge `049d1a3` (`git revert -m 1`).
- The served comparison then returns to the Animals 124-path manifest (`277b086d…2361`).

## 6. Carried limits

- **Untested:** real phones, Safari or a second engine, screen readers, real bfcache, slow real networks, hardware performance.
- **Animals tab suite baseline:** 349 passed, 42 historical failures.
- **USGS caveats** are shown on the page, and there is no independent field validation.
- **GPT independent live check:** not done (optional).
