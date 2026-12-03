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

## 7. Close-out addendum (3 Dec 2026, written from 18:36:45 UTC clock reading)

**Release identity, recorded separately (checked in git at close-out, not recalled):**

| Role | Commit | What it is |
|---|---|---|
| GPT-passed payload | `25e67bb5b3f4f3a522926fee936a8eabd9ceb612` | Final preview: GPT R1B recheck PASS, filed `reviews/2026-12-03-signals-landsat-r1b-recheck-gpt.md` |
| GPT-passed RC | `85da331639c211c696dd3af578959f58fb8a8835` | Records on top of the payload: GPT RC review PASS, filed `reviews/2026-12-03-signals-landsat-release-rc-review-gpt.md` |
| Chad-approved candidate | `272413fbb983ee90b6567ef99a8e761f759ff5cb` | Records-only head after the RC review |
| Release merge (= deployed) | `049d1a3d2ce2dccb34e410cd8e47be4e397383b5` | Parents `b447251` (main) and `272413f`. Tree `b0f8df9508b1906d32ac433b6002ce01ea75caf3`, equal to `272413f`'s tree |
| Main when GPT checked | `1c4bf526241463a196788ce4fa229b8713ebda70` | Records only after the merge (`d47ad5c` release records; `1c4bf52` REGISTER heading fix) |

- **Payload equality:** all 133 manifest paths resolve to the same git blob at `25e67bb`, `272413f`, `049d1a3` and `1c4bf52` (133/133).
- **What differs between those commits** is only records, evidence, docs and the non-served manifest tool.
- **Deployment:** the deployed site served the manifest, the verifier and every payload file with the pinned bytes (§2). So reviewed = approved = merged = deployed, for every served path.

**Publication pins:**
- Manifest `reviews/evidence/2026-12-03-signals-landsat-rc-manifest.json`: 133 paths, sha256 `61bffef2bfb6a3d6e19eaa38f0bd2dd71888439bd2e2ef102dfffb2b46e857b7`.
- Verifier `reviews/evidence/2026-12-03-signals-landsat-rc-live-verify.js`: sha256 `da35dd605930d29646a2440b6be8e02718b318b3cafd382dac1ccd14d63274fe`.
- Saved live report `reviews/evidence/2026-12-03-signals-landsat-live-verify-report.json`: sha256 `11e1b2a05b016174b7edec09f56ecaca121cc41b78a54f700cc2f6f897d9df9e`.
  - **It is a reconstruction, not an untouched browser export.** Its note says how it was rebuilt: summary from the run, per-path values from the manifest after every live entry read 200/ok.
- **Served-file check order:** the verifier first fetches the manifest from the site and compares its sha256 (`manifest_ok`), then each file's status, bytes and sha256.

**Verification attribution:**
- **Claude:** checked the live verifier's fingerprint, ran it unchanged (`manifest_ok` true, 133/133), and inspected the settled live section (§3).
- **GPT, independently:**
  - reviewed the preview and the RC;
  - executed the verifier in a local VM against fixtures;
  - checked the merge identity;
  - compared the saved report with the frozen manifest (relayed by Chad).
- **GPT has not independently inspected section 1 live.** No repeat verifier run was made for the handover.

**Hub:**
- **Untouched by this release** (page only).
- **Last observed before release:** 0.6.25 (section 10 close-out, 10:52:42 UTC).
- **Fresh read at close-out:** `collector_version` 0.6.25 at 18:33:48 UTC.

**Rollback:** `git revert -m 1 049d1a3`, on Chad's authority, reviewed against later main. Then verify against the Animals manifest `reviews/evidence/2026-12-03-animals-assessment-refresh-manifest.json` (124 paths, `277b086d…2361`).

**Carried, not resolved:**

- **Untested:**
  - real phones, Safari or a second engine, screen readers;
  - a real bfcache restore: R1–R3 were tested with synthetic `pagehide` and controlled clocks only;
  - slow real networks; hardware and performance.
- **No independent GPT live check** (optional).
- **Animals tab suite:** 349 passed, 42 historical failures (baseline, identical on main); its pins were not extended.
- **Sizes** are local measurements (static server, no compression).
- **Science limits (on the page and in Sources):**
  - USGS caveats: band 2 not for analysis; overcorrection over water and under high aerosol; cloud and shadow flags can be wrong; surface temperature is blocky, can be wrong where vegetation has changed, and is less reliable near clouds.
  - ST_QA is estimated uncertainty, not a proven error bound.
  - The aerosol rating is qualitative.
  - There is no independent field validation.
- **Deferred (D7):** Sentinel-2 pairing; radar and microwave.
- **Builder control:** `stqa-positive` was not run (no ST_QA = 0 inside the crop).
- **Test debt carried from earlier sections:** `smoke-fixes`; the two stale Animals tamper definitions.
