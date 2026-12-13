# SIGNALS C7 (§1 Sentinel-2 pairing): assessment and bounded proposal

**Rev 2.5, 13 Dec 2026** (GPT's preview r1 recheck, PASS) · Claude · **wording only.** Chad (13 Dec, his words): "Before freezing it, replace “values are shown as ESA delivered them” with “no brightness matching is applied.” Keep the explanation that pictures are averaged, stretched and compressed." §6.2's note text is changed accordingly; Sources now says that the readout's numbers are ESA's 20 m values and the pictures are 3 × 3 averages, stretched, clipped and lossily compressed. D11/D12, q89 and the caps unchanged.

**Rev 2.4, 13 Dec 2026** (preview review of `a2bdf817`) · Claude · **specification amendments only.** Chad's P1 decision (13 Dec, his words): "Keep q89 with the existing caps; record that as my P1 decision." GPT's preview review (REVISE R1–R3) is filed unchanged as `reviews/2026-12-13-signals-c7-preview-review-gpt.md` (`22b95ba0…af26`) with its evidence zip (`27224e49…1b66`). Changes: §3.5 step 7 (WebP q89), §3.5 "values as delivered" wording, §7.4 memory accounting, §10 P1 row. D11/D12 unchanged.

**Rev 2.3, 13 Dec 2026** (GPT's science review of `e671c3a5`) · Claude · **specification and science record only; no new download, no build, merge or deployment.** Chad adopted GPT's D11 and D12 recommendations. The 44 files acquired on his go (`reviews/evidence/2026-12-13-signals-c7-acquisition/`) stay private on the Mac; no image or derived picture was written or published. C1 and the C5 pins are unchanged.

**Chad (13 Dec 2026, his own words):** "Adopt GPT's D11 and D12 recommendations. File its review and evidence unchanged, update the assessment, and run the science-only follow-up on the retained files, including all six bands' quality masks and the coverage/alignment corrections. Return the revised results for focused closure before building. No new downloads or deployment."

**GPT's science review of `e671c3a5`:**
- Filed unchanged as `reviews/2026-12-13-signals-c7-science-review-gpt.md`: 7,009 B, sha256 `2826e1907f90cb0a121614192b459912099465b9e3da6b14bad91ac4a7e72074`, equal to the original in GPT's folder.
- Its evidence zip is filed unchanged in `reviews/evidence/2026-12-13-signals-c7-science-review-gpt/`: 18,092 B, sha256 `93f8a5e1dd0b904702b64b8483f29d33256ec8b373740066f9fdff99c57e4d01`; its internal SHA256SUMS pass (6/6).
- **Verdict: REVISE the science record and rerun with the confirmed quality policy before build.** D11(a) recommended; D12 layer meanings resolved from ESA PSD 15.0 Table 107, with a conservative policy.

## Rev 2.3 changes (GPT's science review)

| Item | Where | Change |
|---|---|---|
| D11 adopted | §3.4, §6.2, §6.3, §10 | **(a):** both products, one fixed source map, ESA values unchanged. **An explicit exception, for this product pair only**, to the 50 DN hold rule: the trigger and its result stay recorded; the general threshold is not raised. Boundary-outline toggle, a nearby note, source product in readouts, band statistics in Sources. No blending, normalising, shifting or per-product stretch |
| D12 adopted | §3.3, §3.5, §10 | QUALIT layer meanings pinned from PSD 15.0 Table 107. Layers 1–4 (any band) → not acquired-valid. Layers 5–8 → the child is excluded in any view that uses that band; the source map is unchanged. Any-of-four (10 m → 20 m), any-of-nine (20 m → 60 m). Reason precedence pinned. Unexpected mask values hold |
| 1. Six-band rerun | science r2 | All six bands' QUALIT, all 8 layers, both products: per-layer native counts, 20 m children and 60 m cells; shown coverage per view |
| 2. Final overlap | science r2 | Overlap statistics recomputed on the final valid population; the pre-QUALIT numbers are kept beside them |
| 3. Coverage populations | science r2 | Bounding window (8,477,577 cells) and fully-inside-crop (8,454,001) reported separately; "no source" is not presented as usable coverage |
| 4. Registration signs | §3.6, science r2 | Convention named (correction vs inferred displacement), tested on a known translated fixture |
| 5. Boundary zone and wording | §3.6, §6.2 | 120 m either side of the N/S source boundary excluded from the diagnostic; final quality mask used; "estimated median relative offset", not "agree within" |
| Per-view reasons | §3.5, §7.5 | Exclusions now differ by view, so each view has **its own reasons underlay**; the boundary outline travels in the place table. Planning caps adjusted (§7.5) |

**Rev 2.2 header (kept as written):** **Rev 2.2, 13 Dec 2026** (downloader R1 and P1 on rev 2.1 `ece18b7b`) · Claude · **docs only, plus a downloader drafted for review (not run).** Branch `signals-c7-assessment` from main `1338ff1e139abcaa6012f064d7ec4832daeb1cc9`; rev 1 was `948cd712`. **Nothing was downloaded:** no image band, no mask, no product, no range read of imagery, no account, no sign-in, no provider contact, no build, no merge, no deployment. Only catalogue, STAC, Nodes listings, metadata XML (tile, product, datastrip, `manifest.safe`) and HEAD sizes were read (§1). Sentinel-1 radar stays a separate later step. C1 stays protected and unchanged; the C5 release pins (178 paths, `11f49599…e836`; verifier `ecb69b0a…55c0`) are untouched.

**Chad's go (12 Dec 2026, his own words):** "Go ahead with C7's bounded docs-only Sentinel-2 assessment, on its own branch from main `1338ff1e139abcaa6012f064d7ec4832daeb1cc9`. Assess pairing the existing Cape Town Landsat example with the Sentinel-2 acquisition noted in §1's assessment. […] Read documentation and metadata as needed, but no imagery downloads, account creation, provider contact, build, merge or deployment yet. Acquisition needs my separate go."

**GPT's review of rev 1 (`948cd712`):**
- Filed unchanged as `reviews/2026-12-12-signals-c7-assessment-review-gpt.md`: 13,090 B, sha256 `56282ea9211c075d4ac0ce249e9e8b5acf0e3a747b0d428d0fb6279e329ebc30`, equal to the original in GPT's folder.
- Its evidence zip is filed unchanged in `reviews/evidence/2026-12-12-signals-c7-assessment-review-gpt/`: 29,774 B, sha256 `7e0f7e5e3f64d0b7a17ecb320259351f182d52d55cd795f83b868101875c32c1`. Its internal SHA256SUMS pass (9/9).
- **Verdict: REVISE (R1–R5) before D1–D10 or acquisition are frozen.** Direction supported: the two-instrument experience, the ≈ 14-minute timing correction, B8A, the explicit missing thermal band and native-grid display.

**Chad relayed (13 Dec):** "please file its review/evidence unchanged and address R1–R5 … Return rev 2 for focused recheck. Account setup, imagery downloads and build remain pending Chad's separate go. Keep C1 and C5 unchanged."

**GPT's focused recheck of rev 2 (`2184eea4`):**
- Filed unchanged as `reviews/2026-12-13-signals-c7-assessment-r2-recheck-gpt.md`: 8,818 B, sha256 `af45390965e9fb0b3e749f82ded5ad2150c1707d2f9afb701fdaa0888c6e3386`.
- Its evidence zip is filed unchanged in `reviews/evidence/2026-12-13-signals-c7-assessment-r2-recheck-gpt/`: 31,584 B, sha256 `77c40dd4f7fedfc9205dfd501dc53864a08a58b5700c344695c033fff9715920`; its internal SHA256SUMS pass (6/6).
- **Verdict: R1 and R3 closed; R5 supported (subject to the script review and Chad's go); narrow REVISE on R2 (SCL 0, unknown codes, hold rather than weaken on unverified masks) and R4 (host bytes, the snapshot, time origins, reopen accounting), plus softening the route wording.**

**Chad (13 Dec):** "My CDSE account is created and I'm already signed in through Chrome. Use that existing session where supported. Finish GPT's narrow corrections and prepare the downloader for review; explain any additional authentication it actually needs. No downloads until the script passes review and I give the acquisition go."

**GPT's downloader review of rev 2.1 (`ece18b7b`):**
- Filed unchanged as `reviews/2026-12-13-signals-c7-downloader-review-gpt.md`: 4,216 B, sha256 `0e86e1272f2dcc21c8a37740556316abcc50550eacdb78745b0738031d29b749`.
- Its evidence zip is filed unchanged in `reviews/evidence/2026-12-13-signals-c7-downloader-review-gpt/`: 17,126 B, sha256 `372d8a4769e86aa465ae0ea5c858cf65d0bc7c64beb521a1ce19dbcca4fb1e62`; its internal SHA256SUMS pass (6/6).
- **Verdict: REVISE the downloader** (R1: manifest validation and restart reconciliation; P1: one login for the remaining files). The R2/R4 assessment corrections are closed at specification level.

**Chad (13 Dec):** "fix the manifest-validation/restart issue, including checking previously verified files before resuming. Please also add one remaining-files command that runs all four batches sequentially after one local login, refreshing the token in memory. Keep the separate one-file pilot and stop, followed by my separate go for the remaining 43 files. Save directly to the Mac so I can leave it running without Chrome save prompts. … No downloads yet."

## Rev 2.2 downloader changes (GPT's downloader review)

| Item | Change in `phase1/signals/fetch_c7_cdse.py` |
|---|---|
| R1 manifest validation is its own journalled result | After a `manifest.safe` transfer is verified, its validation against the pinned list is journalled as a separate `manifest_check` event. **A mismatch is a lasting HOLD:** every later run, of any stage, stops before asking for credentials |
| R1 reconcile before resuming | Before any prompt or request, every run checks the folder against the journal: each file recorded as verified must still exist with its exact size and ESA's hash; retained manifests are re-validated; a file present without a verified record is a HOLD; earlier stages must be complete. **Nothing missing or altered is re-fetched automatically** |
| R1 product order | No file of a product (other than the pilot) is requested until that product's manifest is validated |
| P1 one login for the remaining files | New `--remaining`: batches 1→2→3→4 in one process under **one local sign-in**, with the token refreshed in memory (the refresh token rotates). It stops at the first failure or hold. If the sign-in session ends mid-run, verified files are kept and the same command continues after reconciliation |
| P1 unattended, saved on the Mac | The script writes straight to `~/Documents/Mother Earth/_source-data/signals-sentinel2-c7/` from Chad's Terminal. No browser and no save prompts, so it can be left running |
| Self-test | 23 checks, adding a whole-run flow on a synthetic copy of the 44-file list: pilot alone; remaining with one prompt, one login and refreshes; rerun after completion makes no requests; remaining before the pilot is refused; a manifest mismatch held across restarts and for a later single batch; a verified file missing or altered → hold; a retained manifest altered → hold; a network failure, then an explicit rerun resumes at the failed file without re-requesting verified ones; an unrecorded file present → hold |
| Wording | Credentials are typed **once per invocation** (pilot, then once for `--remaining`). The Chrome claim is narrowed (§5.3) |

## Rev 2.1 corrections (GPT's recheck)

| Item | Where | Change |
|---|---|---|
| R2 SCL 0 and unknown codes | §3.4, §3.5, §9, D4 | **SCL 0 (nodata) is excluded** in the per-child rule, the reason precedence, the fixtures and D4. Any SCL value outside 0–11 **fails validation and stops the build**; it is never treated as clear |
| R2 unverified masks | §3.3, §9 V1/V2 | If a DETFOO/QUALIT encoding or a required validity rule can't be established, the build **holds and reports to Chad and GPT**. Any weaker policy is an explicit reviewed decision, never an automatic fallback |
| R4 host bytes | §7.1, §7.5 | Host **data assets and request inventory** stay unchanged. The host **module grows** (≈ +600 B, measured at build) with a new SRI. Today's cold natural first open is **5 requests, 278,392 B** (module 24,231 + data 254,161); after the bridge it is re-measured against the **existing caps** (module 30,000 B, first open 300,000 B). No new cap is asked for |
| R4 snapshot and time origins | §7.1, §7.3, §7.4 | The host keeps a **retained frozen snapshot** readable through `__sgLandsatState.snapshot`, so a late consumer starts from it. An automatic view-change attempt's **t0 is when the Sentinel-2 module receives the committed host event** |
| R4 reopen | §7.5 | Reopen in the **same page** (module already loaded) = **3 data requests**; a **fresh page** = 4 with the module. Fault and retry traffic is reported separately from the payload caps |
| Route wording | §0, §4.1 | "Smallest" softened: CDSE is recommended for its **known complete original-file sizes and ESA provenance**. The windowed estimate isn't a lower bound |
| Downloader and authentication | §5.2, §5.3 | Account exists (Chad). **Why the Chrome session can't serve the download:** the download API needs an explicit Bearer token, which a website sign-in doesn't hand to other programs (§5.3). Downloader drafted for review: `phase1/signals/fetch_c7_cdse.py`, with an offline self-test. **Not run** |

## Response to GPT's review (R1–R5)

| Item | Where | What changed |
|---|---|---|
| R1 auditable coverage/time | §1, §2.2–§2.4, §13 | **Coverage evidence:** the verbatim CDSE OData footprint response (byte-identical, sha256 `dad579c6…18df`) is retained, with **runnable scripts** (`c7_geometry.py`, `c7_acquisition.py`) and their outputs, plus raw-response hashes for every listing and STAC read. Coverage is now called **catalogue-footprint coverage**, conditional on masks. **Time:** SENSING_TIME is the **tile average** (PSD, as GPT read it); no crop-pixel bounds are claimed. **Cross-reference:** a dated note in §1's record points here |
| R2 PB05.11 edges, masks, mosaic, aggregation | §3.3–§3.5, §5 | **Edge artefact:** the ESA S2 Products page was read in full and its relevance assessed (no swath edge crosses this tile, by footprint). Still adopted: per-band **MSK_DETFOO**, MSK_QUALIT, all-band validity and a one-cell guard at each product's nodata edge. **One source-selection map** for the whole band stack and its SCL, with nodata kept distinct from invalid. **Overlap:** comparison with a hold rule. **Aggregation:** the 20→60 m order is pinned, with the readout semantics and fixtures |
| R3 geometry, registration, detail window | §3.6, §6.4, §9 | Windows are **half-open** with pyproj-converted extents. "No resampling" is qualified honestly. A full **phase-correlation diagnostic** contract, including "inconclusive". **Detail window:** 84 × 84 Landsat pixels (2,520 m) on the Landsat grid, with the 253 × 253 Sentinel-2 cells that intersect it, exact edges and display scale. D6 stays optional |
| R4 bridge, transitions, loading | §7 | A read-only **event bridge** from `signals-landsat.js` (a host edit, with new SRI). Thermal → optical fallback with a return policy. Host/loading/failure/leave states. **One 20 s absolute deadline** per attempt through module, bodies, hashes, schema, decode and reveal. Retry allowance, memory caps, generations, an atomic commit, pinned assets and request inventories |
| R5 acquisition and fair comparison | §4, §5 | Complete **44-file list** with exact node URLs, sizes, ceilings and provider checksums (manifest SHA3-256 chain): **206,343,057 B**. The pilot is a required file, not an extra. Quotas read. A separately approved **setup and pilot stage** where Chad signs in and runs the fetch script himself (no credentials ever reach Claude), stopping on failure. Write-ahead and outcome checkpoints, batches, Mac SHA3 verification. **Fair route comparison:** whole-crop windowed COGs are not smaller (estimate); for the inset they are far smaller, so D6 is deferred with the windowed route preferred if chosen |

## 0. Bottom line

- **The pairing is feasible.** The acquisition is the one §1 noted: Sentinel-2C MSI, Level-2A, tile **34HBH**, datatake `GS2C_20251125T082311_006383_N05.11` (relative orbit 121, absolute orbit 6383), baseline **05.11**, 25 Nov 2025. The pass is split into **two L2A products** (two datastrips), and the crop needs both.
- **Time:** Sentinel-2C saw the area **at about 08:50 UTC, about 14 minutes after** Landsat 9's scene-centre time (08:35:57.99). The two tile-average sensing times are 14 min 3.8 s and 14 min 10.4 s later. They are averages; exact crop-pixel times aren't established and aren't claimed (§2.3). The 08:23:11 in §1 is the datatake start, not Cape Town.
- **No thermal band** on Sentinel-2. The thermal slot is explained, and the comparison falls back to an optical view (§7.3).
- **Validity:** per-band detector footprints, the quality masks, all-band validity and one source per cell. The PB05.11 swath-edge artefact is **not expected** here (no swath edge crosses the tile), but the guards are applied anyway (§3.3).
- **Acquisition (for Chad's separate go): 44 ESA original files, 206,343,057 B** (largest 25,876,205 B), every one checkable against ESA's own SHA3-256 values. Recommended for its known complete sizes and ESA provenance, not as a proven minimum transfer.
- **Route and account:** the route is the Copernicus Data Space Ecosystem, which **needs a free account Chad holds**. Chad runs the fetch script himself, so his credentials never reach Claude. The **pilot is a required file** (§5).
- **Rev 2.3 science (acquired files, `science r2`):** QUALIT 1–4 empty in all bands; QUALIT 5–8 newly exclude 63 (natural), 53 (NIR) and **3,431 (SWIR)** of the 938,025 fully-inside-crop 60 m cells (0.007 %, 0.006 %, 0.37 %), leaving 99.80 %, 99.80 % and 99.44 % shown after all exclusions; the overlap offset (B02 median |ΔDN| 59) stands under the D11 exception; estimated median relative offset to Landsat about 4 m in 20 tested land windows, no shift applied.
- **Detail window (D6):** recommended **deferred**. If chosen later, a windowed read is about 2–8 MB (estimate) against 276 MB of full ESA files.

## 1. What was done, by evidence level

| Level | Done |
|---|---|
| Read in full (12–13 Dec) | CDSE Terms and Conditions; the EU Legal Notice (HTML copy on ADS); CDSE OData documentation ("Product Download", "Nodes"); **CDSE Quotas page** (13 Dec); **ESA S2 Products page** (the sections "Datastrip overlap", "Valid pixels", "Isolated no data pixels", "Gradient crosstalk", "Artefacts at the edge of the swath due to L2A NoData mask", and the L2A resolutions, 13 Dec); AWS Registry `sentinel-2-l2a-cogs` |
| Relied on as **GPT's reading, relayed by Chad** | ESA PSD v15.0 §3.13.3.1, that L2A tile SENSING_TIME is the tile's average sensing time (I couldn't text-read the PDF in the pane); the CDSE Token page (10-minute access tokens) |
| Responses read, with raw-response sha256 retained | CDSE OData catalogue (footprints, **verbatim file kept**); CDSE STAC items; CDSE **Nodes listings** of both products (root, granule, QI_DATA, R10m, R20m, R60m: 12 listings); Earth Search and Planetary Computer STAC (rev 1); Planetary Computer HEAD sizes (rev 1) |
| Metadata read | `MTD_TL.xml` ×2 and `MTD_MSIL2A.xml` (north) via Earth Search (rev 1); `MTD_DS.xml` ×2 via Planetary Computer (rev 1); **`manifest.safe` ×2** via Planetary Computer (rev 2, for the per-file SHA3-256 values) |
| Imagery bytes | **None** |
| Computed | `c7_geometry.py` and `c7_acquisition.py` (rev 2, Claude Science, cloud kernel: pyproj 3.8.0, shapely 2.2.0; their outputs are retained); the rev 1 cells (Mac VM) are kept in `computations.txt` |

## 2. The acquisition

### 2.1 Identity

| | Northern product (N) | Southern product (S) |
|---|---|---|
| Name | `S2C_MSIL2A_20251125T082311_N0511_R121_T34HBH_20251125T140511.SAFE` | `S2C_MSIL2A_20251125T082311_N0511_R121_T34HBH_20251125T123314.SAFE` |
| CDSE Id | `44324433-6a00-4ec1-9f2c-3cf1a400706f` | `240a0f84-9a4d-4ab4-9176-c0913298690d` |
| Whole product | 869,003,017 B, MD5 `59958e5a…3f72f` | 303,956,640 B, MD5 `1eecc071…2cefa4` |
| Granule folder | `L2A_T34HBH_A006383_20251125T083724` | `L2A_T34HBH_A006383_20251125T085001` |
| Datastrip span (MTD_DS) | 08:37:24.106 → 08:50:08.953 UTC | 08:50:01.738 → 08:50:19.777 UTC |
| Tile-average sensing time (MTD_TL SENSING_TIME) | 08:50:01.797118 UTC | 08:50:08.400698 UTC |
| Cloud (product) / tile no-data (STAC) | 0.02841 % / 14.65 % | 0.03302 % / 67.64 % |
| Geometric refinement (MTD_DS) | `REFINED` | `REFINED` |
| Quality checks (MTD_MSIL2A) | six PASSED | read at acquisition |
| `MTD_MSIL2A.xml` / `manifest.safe` sizes (Nodes) | 60,887 / 71,023 B | 59,543 / 69,870 B |

- Rev 1 estimated the product XMLs at 60,861 / 59,517 B (Earth Search copies). The ESA files are 60,887 / 59,543 B, matching GPT's reads and the Nodes listings.

### 2.2 Catalogue-footprint coverage of the §1 crop (R1)

- **Crop:** the §1 rectangle in EPSG:32634 (x 250035…299595, y −3807585…−3739305), **converted with pyproj** to EPSG:32734: x 250035…299595, y 6192415…6260695. The false northing came out at exactly 10,000,000 m on both edges.
- **Footprints** are the CDSE OData `GeoFootprint` polygons. The response is kept **verbatim** (`r2/cdse-odata-l2a-footprints.json`, 4,983 B, sha256 `dad579c6e8f3da5cf68f4b0baad089c95ac72aa86408030188ebc4047e2618df`, byte-identical to the response's in-page hash). `c7_geometry.py` asserts that hash before computing.
- **Coverage by footprint (% of 3,383.9568 km²):**
  - north only 56.797;
  - south only 14.843;
  - both 28.360 (959.696 km², y 6197621…6226957);
  - neither 0.000.
- **What this is not:** footprints are catalogue polygons, simplified at their vertices; both reach 15.6 m and 20.7 m beyond the tile's west edge. They don't prove a hole-free or quality-valid image. **Valid-pixel coverage of the crop is unknown until the bands and masks are acquired** (§3.3, §9).

### 2.3 Time: what each timestamp means (R1)

| Timestamp | Value (UTC) | Scope |
|---|---|---|
| Datatake start (`ContentDate`, product name) | 08:23:11.025 | Start of the whole datatake, far north of Cape Town. **Not** the Cape Town time (§1 §3.4's wording) |
| N datastrip span | 08:37:24.106–08:50:08.953 | The whole northern processing unit, most of it outside the crop |
| S datastrip span | 08:50:01.738–08:50:19.777 | The whole southern unit; it extends south of the tile |
| N tile SENSING_TIME | 08:50:01.797 | **Average** sensing time of the product's part of the tile (PSD, GPT's reading) |
| S tile SENSING_TIME | 08:50:08.401 | Same, for the southern part |
| Landsat 9 scene centre | 08:35:57.99 | One time for the scene (§1 §5.4) |

- **Differences from Landsat's scene centre, tile averages only:** 14 min 3.807 s (N) and 14 min 10.411 s (S).
- These are **not** bounds on crop-pixel times. Exact crop timing would need the line and detector timing model (MTD_DS, 24 MB for N), which **isn't proposed** (D7).
- **Page wording (D7):** "Sentinel-2C passed about 14 minutes later (about 08:50 UTC, 10:50 SAST), on the same morning". Sources lists the tile-average times, with that label.
- **Cross-reference (R1):** §1's record (`SIGNALS-SECTION1-ASSESSMENT-AND-PROPOSAL.md` §3.4) now carries a dated note pointing here. Its original wording is kept.

## 3. Bands, validity, processing

### 3.1 Bands (S2C values from the product's `Spectral_Information`; MIN/MAX are the product's band limits, not FWHM)

| View role | S2C band | Native | MIN–MAX (nm) | Centre (nm) | Centre freq. | Landsat 9 (§1, NASA range) |
|---|---|---|---|---|---|---|
| Blue | B02 | 10 m (used as ESA's 20 m version) | 436–543 | 489.0 | 613.1 THz | B2 450–510 |
| Green | B03 | 10 m (20 m version) | 522–599 | 560.6 | 534.8 THz | B3 530–590 |
| Red | B04 | 10 m (20 m version) | 630–703 | 666.5 | 449.8 THz | B4 640–670 |
| Narrow NIR | **B8A** | 20 m | 834–898 | 865.6 | 346.3 THz | B5 850–880 |
| SWIR 1 | B11 | 20 m | 1540–1679 | 1612.0 | 186.0 THz | B6 1570–1650 |
| SWIR 2 | B12 | 20 m | 2066–2312 | 2191.3 | 136.8 THz | B7 2110–2290 |
| Thermal | **none** | | | | | B10 10.6–11.19 µm |

- **B02–B04 come from ESA's 20 m folder.** The S2 Products page says L2A outputs are "resampled at different spatial resolutions"; the method isn't stated there. They are used as ESA delivers them, and the page says so.
- B8A is chosen over broad B08 (§1 of rev 1, supported by GPT).
- **Band 12 gradient crosstalk:** the S2 Products page describes a parasitic B12 signal of about 10 digital counts near contrasted edges, typically coastlines, and says it isn't corrected. That is a stated limit of the SWIR view on this coastal scene.

### 3.2 Scaling, offset, fill, saturation

- Reflectance = (DN + BOA_ADD_OFFSET) / BOA_QUANTIFICATION_VALUE = (DN − 1000) / 10000, read from each product's own `MTD_MSIL2A.xml` at build. The offset is applied once.
- DN 0 = NODATA, 65535 = SATURATED.
- **Pixels set to 1 DN:** the S2 Products page sets reflectance to 1 DN for SZA > 89.9°. That is irrelevant here (sun zenith 26.3°), and checked anyway.

### 3.3 Validity per 20 m cell, per product (R2)

**The PB05.11 artefact.** The S2 Products page (read in full, 13 Dec) describes "Artefacts at the edge of the swath due to L2A NoData mask":
- the L2A nodata mask is common to all bands at 20 m;
- in rare cases, artificially created pixels with very low reflectance appear "at the edge of the swath", in 10 m bands and in their 20 m and 60 m downsampled versions;
- it was corrected in PB05.13 (21 Sep 2026);
- for older products the page recommends per-band `MSK_DETFOO` to keep only acquired pixels.

**Relevance, assessed rather than assumed:**
- Both footprints span the tile from its west to its east edge, and their union covers 99.999 % of the tile (`c7_geometry.py`). **So no swath edge crosses tile 34HBH.** The swath edges this text describes aren't expected in the crop.
- The product's only internal nodata boundary is the **datastrip split**, which the page doesn't name as affected. Because the same common-mask mechanism exists there, the split is guarded as if it were affected.
- This is footprint evidence. It is confirmed on the acquired masks (check V1, §9).

**A 20 m cell of product P is "acquired-valid" only if all of these hold** (my rules):
1. for each of the six bands, `MSK_DETFOO_Bxx` shows the band was acquired at every native pixel the cell covers (for B02/B03/B04, the four 10 m pixels; for B8A/B11/B12, the cell itself);
2. no band's DN is 0 (nodata);
3. the cell isn't within one 20 m cell (8-neighbourhood) of P's nodata region, which guards the split;
4. no band's `MSK_QUALIT` sets **layer 1, 2, 3 or 4** at any native pixel the cell covers (any-of-four for B02–B04).

**Mask encodings (D12, rev 2.3; ESA PSD issue 15.0, L2A QI_DATA printed p279 → Annex E Table 107, printed pp475–476, as read by GPT):**
- `MSK_QUALIT_Bxx` has **8 raster layers** (one-based), values 0/1, at the band's native resolution. A set value flags the condition. They are layers, not bits of one band.

| Layer | Meaning | Rule |
|---|---|---|
| 1 | Ancillary data lost | not acquired-valid (rule 4), all six bands |
| 2 | Ancillary data degraded | not acquired-valid (rule 4) |
| 3 | MSI data lost | not acquired-valid (rule 4) |
| 4 | MSI data degraded | not acquired-valid (rule 4) |
| 5 | Defective pixel | excluded in any view using that band (§3.5) |
| 6 | No data | excluded in any view using that band |
| 7 | Cross-talk correction incomplete | excluded in any view using that band. **Our cautious display policy, not an ESA statement that such pixels are unusable** |
| 8 | Saturation | excluded in any view using that band |

- `MSK_DETFOO_Bxx`: low four bits = detector identity; **0 = no detector, 1–12 = detector**. Observed here: 0, 3, 4, 5 in every band of both products.
- **Validated at build:** expected native grid and shape, 8 layers, binary QUALIT values, DETFOO values 0–12. **Anything unexpected holds** and reports to Chad and GPT; no weaker rule is applied by itself.
- The DN > 0 / DETFOO 0 cells found at the datastrip split (science r1 §1) are **consistent with the documented PB05.11 mechanism**, not uniquely proven by the diagnostic. Rules 1–3 exclude all of them.

### 3.4 One source per cell, overlap and conflicts (R2)

- **Source-selection map (20 m, one map for everything):**
  - source(cell) = **N** if N is acquired-valid; else **S** if S is acquired-valid; else **none**.
  - SCL, all six bands, QUALIT and the readout all come from that one source.
  - Selection uses **acquisition validity only, never SCL**, so a cloud or shadow flagged in N is never swapped for S's clear class. N's flag stands.
- **Reason classes stay distinct:**
  - *not acquired / outside products* (source none);
  - *excluded by classification*: **SCL 0 nodata**, SCL 1 saturated/defective, 3 cloud shadow, 8, 9 cloud, 10 thin cirrus, 11 snow/ice, or DN 65535 in a view band;
  - *marked, kept visible*: SCL 2 cast shadow, 7 unclassified.
  - **any SCL value outside 0–11 fails validation and stops the build.** It is never treated as clear.
- **Overlap comparison** (cells where N and S are both acquired-valid; footprint estimate 959.7 km²): the build reports
  - per band, the median and 99th-percentile |ΔDN| and the share with ΔDN ≠ 0;
  - the SCL confusion matrix;
  - the N–S shift by phase correlation. The S2 Products page says refinement may introduce "a small shift (a few meters)" between datastrips; both are REFINED here.
- **Hold rule (my thresholds, for GPT to challenge):** stop before any preview and return to GPT and Chad if any of these holds:
  - median |ΔDN| > 50 (0.005 reflectance) in any band;
  - SCL disagreement > 2 % of overlap cells;
  - an N–S shift > 10 m with a confident diagnostic (§3.6).
- **Result and D11 (rev 2.3):** the rule **triggered** on the acquired files (B02 median |ΔDN| 59 > 50; 59 before and after the quality masks). Chad adopted D11(a) on GPT's recommendation: **an explicit exception for this product pair only.** The triggered result and its reason stay in the record, and the general 50 DN rule is unchanged for any other pair.
  - What the exception allows: both products in one fixed source map, ESA values unchanged.
  - What it requires: the boundary-outline toggle and nearby note (§6.2), the product named in every readout (§3.5), the per-band statistics in Sources (§6.3), **one declared display mapping per view for both products**, and no blending, normalising, shifting or per-product stretch.
  - The haze/aerosol explanation remains an **unverified hypothesis**.
- **"Same datatake" isn't treated as a promise of identical values.**

### 3.5 Aggregation 20 → 60 m and the readout (R2)

- **The 60 m picture grid** is Sentinel-2's own 60 m grid: half-open columns [834, 1661) and rows [655, 1794), 827 × 1,139 cells, edges x 250020…299640, y 6192400…6260740. It is built from the half-open 20 m window columns [2502, 4983) and rows [1965, 5382), 2,481 × 3,417 cells: exactly 3 × 3 children per cell.
- **Order, pinned:**
  1. Build the 20 m source-selection map and per-cell reason (§3.3–§3.4).
  2. For a view, a 20 m child is *excluded* if its source is none, any of the view's three bands is DN 0 or 65535, its SCL class is excluded (0, 1, 3, 8, 9, 10, 11), or **the source product's QUALIT layer 5, 6, 7 or 8 is set for any of the view's three bands** (any-of-four for B02–B04). QUALIT is read from the source product only: **no view-dependent substitution from the other product.** It is *marked* if SCL is 2 or 7.
  3. **A 60 m cell is excluded if any of its nine children is excluded** (the conservative rule, as §1's any-of-four). Its reason is the highest-precedence child reason, **pinned (rev 2.3):** 1 not acquired (no source, SCL 0, QUALIT 6) > 2 saturated/defective (SCL 1, DN 65535, QUALIT 5 or 8) > 3 cross-talk correction incomplete (QUALIT 7) > 4 cloud (SCL 8, 9) > 5 cloud shadow (SCL 3) > 6 thin cirrus (SCL 10) > 7 snow (SCL 11). Otherwise it is marked if any child is marked.
  4. A non-excluded cell's band value is the **mean of the nine children's reflectances** ((DN − 1000)/10000, float64). Mixed-source cells are allowed: each child keeps its own single source.
  5. Apply the fixed stretch of the matching Landsat view (natural 0–0.30; NIR and SWIR 0–0.45, from §1 `build_landsat.py`), clip to [0, 1], and scale to 0–255 with round-half-even.
  6. Alpha 0 for excluded cells, 255 otherwise.
  7. Encode WebP **q89** RGBA (lossless alpha, method 6; **Chad's P1 decision, 13 Dec, rev 2.4**: q90 "as §1" made the natural view 256,466 B, over the 240,000 B view cap and the 275,000 B first use; caps unchanged). Like q90, this is lossy picture encoding. The reasons underlay is a palette PNG, **one per view** (rev 2.3): QUALIT exclusions differ by view, so a shared underlay could not give every excluded cell its own reason.
- **What "as ESA delivered" means (rev 2.4, GPT preview review):** the readout's DN and its converted reflectance are ESA's values for that 20 m pixel. The **pictures are not**: they are 3 × 3 means, stretched and clipped to 8 bits and lossily encoded (WebP q89). No value is normalised, blended or shifted between products (D11).
- **Readout:** each place shows the **20 m child pixel** that contains it: DN, reflectance per band, SCL class, source product and child row/column. It is labelled "20 m pixel values; the picture shows 60 m averages". The 60 m cell's own mean is shown beside it, labelled. **A DN is never presented as the 60 m value.**
- **Fixtures (builder tests, §9):**
  - one excluded child in an otherwise valid cell → the cell is excluded with that reason;
  - a cell straddling the split, one child not acquired → excluded as "not acquired";
  - an overlap cell with N cloud and S clear → N is selected and the cell is excluded (S never used);
  - a source-stack consistency check: every band, SCL and QUALIT read for a child comes from the same product;
  - **SCL 0 on a child whose bands are nonzero and acquired** → the cell is excluded as not acquired, never opaque;
  - **an SCL value of 12 or 255** in the input → the build stops with a validation error;
  - **QUALIT (rev 2.3):** layer 3 set at one 10 m pixel of a B03 child → the cell is not acquired-valid (source falls to the other product only if that product is acquired-valid); layer 7 set in B11 of the source → excluded in SWIR, shown in natural and NIR; layer 8 at one of the four 10 m pixels of a B02 child → excluded in natural (any-of-four); a QUALIT value of 2, a missing ninth-layer assumption or a DETFOO value of 13 → the build holds.

### 3.6 Registration and the diagnostic (R3)

- **Frames:** UTM zone 34, WGS84. Each extent is converted with pyproj (EPSG:32634 → 32734), not equated by code name.
- **Grid offsets (computed):** the crop edges sit 5 m inside the 10 m grid on every side. At 20 m they sit 15/5 m (west/east) and 15/5 m (south/north). At 60 m: 15/45 m (west/east) and 15/45 m (south/north).
- **What "no resampling" means, honestly:**
  - no cross-instrument warp of any served picture;
  - each picture is on its own native grid, placed by its UTM edges;
  - Sentinel-2's 60 m cells are 3 × 3 means of ESA's 20 m cells, and ESA's 20 m B02–B04 are themselves resampled from 10 m.
- **Diagnostic, Landsat B5 vs Sentinel-2 B8A (reported, never applied):**
  - **Inputs:** Landsat SR_B5 (30 m) and S2 B8A_20m (selected source), as reflectance.
  - **Diagnostic grid:** Landsat's 30 m crop grid. S2 is area-weighted onto it **for the diagnostic only**: each 30 m cell takes the overlap-area-weighted mean of the 20 m cells it covers, with no interpolation beyond that.
  - **Mask:** a pixel is used only if it is valid in both:
    - Landsat: QA clear and not water;
    - S2: acquired-valid with SCL 4 or 5;
    - neither within 120 m of a flagged pixel, the coastline or the split;
    - **rev 2.3:** the S2 side uses the final NIR-view mask (QUALIT 5–8 and DN 65535 in B8A/B04/B03), and **every 30 m cell touching the zone 120 m either side of the selected N/S source boundary is removed explicitly** (eroding clear land does not remove a boundary where both products are valid land).
  - **Windows:** non-overlapping 256 × 256 (7.68 km) windows with ≥ 70 % usable pixels.
  - **Method:** upsampled phase correlation (×20), with lags bounded to ±3 cells (±90 m).
  - **Confidence:**
    - per window: the peak-to-second-peak ratio is ≥ 2;
    - overall: ≥ 4 confident windows whose x and y estimates each lie within 0.2 cell (6 m) of their median.
  - **Result:** the median shift in metres, or **"inconclusive"** if the rules fail.
  - **Sign convention (rev 2.3, tested on a known translated fixture):** `skimage.registration.phase_cross_correlation(reference, moving)` returns (dy, dx), the translation that registers *moving* onto *reference* (rows down, columns right). **Correction east = dx × pixel, north = −dy × pixel.** The inferred displacement of the moving image is the negative. Both are reported, each labelled.
  - **Wording:** "estimated median relative offset about N m in the tested land windows". It is a relative offset between these two products, **not an absolute geolocation accuracy** of either, and not an upper bound ("agree within" is not used). The 0.05-cell sampling step is an increment, not an established accuracy.
- **N–S shift in the overlap:** the same method on B8A of the two S2 products, at 20 m, inside the overlap.

## 4. Access, accounts, rights (R5)

### 4.1 Routes, compared on equal terms

| Route | Account | What it gives for this crop | Bytes for the crop's inputs | Provenance |
|---|---|---|---|---|
| **R1 CDSE original files (recommended)** | **free CDSE account**; downloads need an access token (10 min); catalogue, STAC and Nodes are anonymous | ESA's JP2 files, including **20 m versions of B02–B04**, SCL, per-band masks, metadata | **206,343,057 B, exact** (44 files, §5) | **ESA SHA3-256 per file**, from `manifest.safe`, which is itself checkable by MD5 in CDSE STAC; image values also equal CDSE STAC |
| R1b CDSE ESA 60 m files | same | ESA's own 60 m bands and SCL (e.g. N B02_60m 3,323,474 B) | ≈ 30 MB (not itemised) | ESA checksums, but **ESA's 60 m resampling method isn't stated** and the SCL is pre-resampled, so §3.5's any-of-nine rule can't be applied. **Rejected** |
| R2 Planetary Computer | none (anonymous token) | converted COGs; **no 20 m B02–B04** (404), so 10 m colour files are needed | whole files: N B02/B03/B04_10m alone 604,732,647 B (HEAD) | No ESA checksum of converted bytes; recorded source, version and local hashes possible |
| R3 Earth Search windowed reads | none | converted COGs, native resolution only; range reads of the crop window | **Estimate ≈ 250–260 MB** (my area-proportional estimate from the Earth Search STAC sizes: N files × 0.280 + S files × 0.375, the crop's share of each product's footprint-valid area; N B11/B12/SCL sizes weren't captured and are assumed ≈ B8A's 41 MB; whole internal blocks are read, so the true figure is higher). **Not smaller than R1** for the crop, because colour must come at 10 m | No ESA checksum; range-request provenance and local hashes; not equivalent to ESA originals |

- **Conclusion:** for the whole-crop comparison, R1 is recommended because its complete sizes are known exactly and it is the only route verifiable against ESA. The R3 figure is an area-proportional **estimate**, not a lower bound, so no claim that R1 is the minimum transfer is made. **For the small detail window, windowed reads are far smaller (§6.4), so D6 is treated separately.**
- **CDSE quotas** (read 13 Dec, general users, S3/OData/STAC): 4 concurrent connections, 20 MB/s per connection, 12 TB per rolling 30 days, a 10-minute token, 100 active sessions. 206 MB is far inside them.

### 4.2 Rights and attribution (read in full, rev 1; unchanged)

- The EU Legal Notice grants free, full and open use.
- Credit: **"Contains modified Copernicus Sentinel data 2025 (Sentinel-2C MSI Level-2A, ESA). Pictures and readouts by Mother Earth."**, plus the L2A DOI `10.5270/S2_-znk9xsj`. GPT confirms consistency with the notice.
- CDSE portal content (not data) is non-commercial and not redistributable. Mother Earth uses none.
- **REGISTER:** a Sentinel-2 entry is needed before release; there is **no REGISTER change now**. No permission enquiry is indicated (GPT agrees).

## 5. Acquisition proposal (for Chad's separate go; nothing fetched)

### 5.1 The list (`r2/acquisition-list.json`, generated by `c7_acquisition.py`)

- **Set A, 44 files, 206,343,057 B** (largest 25,876,205 B):
  - bands and SCL 204,050,091 B;
  - masks 983,062 B;
  - metadata 1,309,904 B.
  - Per product: N 151,866,244 B, S 54,476,813 B.
- **Per product, 22 files:**
  - `manifest.safe`;
  - `MTD_MSIL2A.xml`;
  - `GRANULE/<g>/MTD_TL.xml`;
  - `IMG_DATA/R20m/…_{B02,B03,B04,B8A,B11,B12,SCL}_20m.jp2` (7);
  - `QI_DATA/MSK_DETFOO_{B02,B03,B04,B8A,B11,B12}.jp2` (6);
  - `QI_DATA/MSK_QUALIT_{same six}.jp2` (6).
- **Each row carries:**
  - its exact CDSE download node URL (`https://download.dataspace.copernicus.eu/odata/v1/Products(<Id>)/Nodes(<SAFE>)/…/$value`);
  - its byte size (from the Nodes listing, equal to the manifest's) as the **acceptance ceiling: exactly that size**;
  - its provider checksum.
- **Checksum chain:**
  - `manifest.safe` is checked by MD5 against CDSE STAC `safe_manifest` (N `f2366f82…fdbe76`, S `15c7747d…821230`);
  - every other file is checked by **SHA3-256 from that manifest** (Python `hashlib.sha3_256`).
  - The STAC `MTD_TL` prefix anomaly (`d50120`) is explained: the 32 bytes equal the manifest's SHA3-256, so MTD_TL is verified through the manifest, and the prefix is recorded as mislabelled.
- **Requests:** 44 (one per file).
- **Combined ceiling:** 206,343,057 B. A larger or smaller body is rejected, not kept.
- **Pilot = the first required file** (S `SCL_20m.jp2`, 205,483 B; ESA SHA3-256 `c97221a7…c56f8a`). It is retained as an input, not an extra request.
- **Set B (D6, deferred):** N 10 m B02/B03/B04, 276,145,853 B (3 files, same chain), listed only for completeness.

### 5.2 Stages and procedure (rev 2.1; nothing runs without Chad's acquisition go)

- **Stage 0, setup: done by Chad (13 Dec).** His free CDSE account exists and he is signed in in Chrome. Account setup doesn't authorise any download.
- **Downloader:** `phase1/signals/fetch_c7_cdse.py` (standard library only; drafted 13 Dec **for GPT's review; not run** against CDSE). It reads the pinned list `phase1/signals/c7-acquisition-list.json`, byte-identical to `r2/acquisition-list.json` (sha256 `d2ed9bff…a712`, pinned inside the script).
- **Stage 1, pilot (after review and Chad's go).** Chad runs `python3 fetch_c7_cdse.py --pilot` in his own Mac Terminal. It:
  1. signs in once (§5.3);
  2. fetches **only order 1** (southern `SCL_20m.jp2`, 205,483 B);
  3. verifies the exact size and ESA's SHA3-256;
  4. **stops.** Claude then re-verifies the file on the Mac and reports.
- **Stage 2, the other 43 files (206,137,574 B), on Chad's separate go:** **`python3 fetch_c7_cdse.py --remaining`**. One local sign-in runs the four batches in order:
  1. metadata and masks, both products (30 files, 2,292,966 B);
  2. southern bands (6 files, 53,192,961 B);
  3. northern B02–B04 (3 files, 77,567,305 B);
  4. northern B8A, B11, B12, SCL (4 files, 73,084,342 B).
  - The token is refreshed in memory, and the run stops at the first failure or hold. `--batch N` stays available to continue a single batch after a stop.
  - **Total with the pilot: 206,343,057 B.**
- **Rules the program enforces:**
  - **Pinned list only:** exactly the 44 pinned files, each URL checked against the expected host and form.
  - **Allowlist and redirects:** HTTPS to an allowlist only (token host plus the two file hosts). Redirects are followed by hand (≤ 3), only to allowlisted hosts, and the token goes only to the file hosts.
  - **One file at a time:** one connection.
  - **Write-ahead:** an fsync'ed "intent" record before each request and an "outcome" record after.
  - **Ceilings:** streaming with a hard ceiling at the pinned size; a mismatched `Content-Length`, oversize, short body or hash mismatch rejects the file (kept aside as `.rejected-<time>`, never used); HTTP errors, timeouts and network errors stop the run.
  - **Separate manifest validation:** each `manifest.safe` transfer is verified (MD5 vs CDSE STAC), then validated against the pinned list. That result is **journalled separately**, and a mismatch is a **lasting hold**.
  - **Reconcile first:** before asking for credentials, every run reconciles the folder with the journal (§ rev 2.2 table above). Holds stop the run before any prompt or request.
  - **No automatic re-fetch, ever.** A failed file is only requested again when Chad reruns the command. An intent without an outcome is an **uncertain outcome**: the next run stops before asking for credentials, until Chad inspects it and records `--resolve ORDER`.
  - **Product order:** no file of a product (except the pilot) is requested before that product's manifest is validated. Stages run in order, and earlier stages must be complete and verified.
  - **Verify mode:** `--verify` re-hashes everything present and writes `SHA256SUMS` and `provider-checksums.txt`.
- **Offline self-test** (`--self-test`; no network, no credentials): **23/23 pass** (13 Dec: cloud workspace Python 3.13, and the Mac's Claude VM Python 3.10). It covers:
  - the single-file failure modes;
  - redirects;
  - uncertain outcomes and `--resolve`;
  - token redaction;
  - the whole-run flow of the rev 2.2 table.
  - `--dry-run` lists the five stages and their exact byte totals.
- **If the pilot fails:** stop and report the exact error. **No automatic switch** to whole products, S3 keys or another source.
- **Storage:** private on the Mac, `~/Documents/Mother Earth/_source-data/signals-sentinel2-c7/`, mirroring the SAFE layout, with `fetch-state.jsonl`, `SHA256SUMS` and `provider-checksums.txt`. Never committed or published.

### 5.3 Authentication: what the Chrome session can and can't do

- **Chad's Chrome sign-in can't be reused by the downloader.** CDSE's documentation requires every OData download to carry an `Authorization: Bearer <access token>` header. The Token page and the OData page (read 12–13 Dec) describe obtaining that token only through the identity service's token endpoint, using username, password (and a `totp` 2FA code if enabled), `client_id=cdse-public` and `grant_type=password`.
- **What the browser session holds:** a website sign-in keeps the session inside the browser's own CDSE pages. It doesn't hand a token to other programs. No documented way of exporting it exists, and lifting a token out of a page's storage would be an undocumented workaround that puts a live credential through Claude's tools, so it's **not proposed**.
- **Whether a node download would work with browser cookies alone was not tested,** because testing it would be a download.
- **The one Chrome route found in the documentation read:** the Copernicus Browser can download **whole products** (1,172,959,657 B for the two). That isn't the reviewed per-file plan, so it's **not used**. (No claim is made that no other browser route exists.)
- **So the one additional authentication the downloader needs:** Chad types his **CDSE email and password at the script's local prompt, once per invocation** (the password is hidden), plus a **2FA code** if his account uses 2FA. That means once for the pilot, then once for `--remaining`.
  - The script exchanges them for a 10-minute access token and a refresh token.
  - It drops the typed credentials immediately and keeps the tokens **in memory only**, refreshing before expiry.
  - It never prints, logs or saves either. Its error messages carry HTTP codes, never tokens.
  - Nothing is typed into chat or records, and Claude never sees them. This follows CDSE's own advice not to hard-code credentials.
- **Workflow choice:** GPT notes that Chad permits authorised credential use for this service, so keeping the password inside the local prompt is a workflow choice rather than a new restriction. It is recommended because it keeps the password out of chat, records and Claude's tools.

## 6. The comparison experience

### 6.1 Placement

- The comparison sits inside §1, below the existing Landsat figure: a **"Compare with Sentinel-2C" panel** with its own button.
- **Layout:** side by side at ≥ 1,100 px; stacked below that.
- Landsat's figure, controls and first open (4 files, about 254 KB) are **unchanged**.

### 6.2 What it shows

- The Sentinel-2 picture **follows the Landsat view selector** through the bridge (§7): natural, NIR or SWIR, with the same fixed stretches.
- **Thermal selected in Landsat:** the Sentinel-2 panel shows **natural colour** with the line "Sentinel-2 has no thermal band; showing natural colour". When Landsat returns to an optical view, Sentinel-2 follows again (D2).
- **Selected place:** when one of the eight places is selected in Landsat, the Sentinel-2 panel marks the **same place** (its own 20 m pixel) and shows its readout (§3.5).
- **Always visible:**
  - both product identities;
  - "Sentinel-2C about 14 minutes later (≈ 08:50 UTC)";
  - "same morning, not the same moment";
  - UTM 34 S;
  - the diagnostic result ("estimated median relative offset about x m in tested land windows" or "inconclusive", with "no shift applied").
- **Product boundary (D11, rev 2.3):**
  - an accessible **"Show product boundary" toggle** (a real button with `aria-pressed`, off by default) draws the selected N/S source boundary as an outline;
  - a brief note beside it: "This pass was delivered as two ESA products. Where they overlap, the northern one reads slightly darker in visible light (median 0.006 reflectance in blue, about 5 of 255 display steps); no brightness matching is applied." (wording rev 2.5, Chad 13 Dec, on GPT's r1 recheck; was "values are shown as ESA delivered them");
  - the readout names the source product of the 20 m child (§3.5).

### 6.3 Text and limits

- **Instruments and processing:** two instruments; different atmospheric corrections (Sen2Cor and LaSRC); different band responses (§3.1).
- **Time and geometry:** about 14 minutes apart; different sun and view angles.
- **Masks:** SCL is a classification; exclusion is conservative at 60 m.
- **SWIR view:** B12 crosstalk near coasts (uncorrected, about 10 DN). ESA's quality masks flag defective or partially cross-talk-corrected pixels in B11/B12; those cells are left out of the SWIR picture (3,431 more 60 m cells, 0.37 % of the crop; 99.44 % of the SWIR picture is shown after all exclusions).
- **Two products (Sources):** the per-band overlap statistics (median and p99 |ΔDN|, signed medians on land and water), labelled typical statistics, not a maximum or a guarantee of visibility.
- **No thermal band.**
- **Dated:** historical, never live.

### 6.4 Detail window (D6: optional, recommended deferred) (R3)

- **Extent:** 84 × 84 **Landsat** pixels = 2,520 m square, on the Landsat grid. Landsat crop columns [338, 422) and rows [468, 552); EPSG:32734 x 260175…262695, y 6244135…6246655.
  - It is centred near the V&A Waterfront (my pick, 33.9050° S 18.4200° E).
  - It lies inside the crop and in the **north-only** area (`c7_geometry.py`).
- **Sentinel-2 cells:** the 10 m cells that intersect it are columns [6019, 6272) and rows [5338, 5591), 253 × 253. They overhang the extent by 5 m on every side.
- **Display:**
  - one canvas of 504 × 504 px at **1 px = 5 m**, nearest-neighbour, smoothing off;
  - Landsat cells drawn 6 × 6 px exactly;
  - Sentinel-2 cells drawn 2 × 2 px, offset by −1 px, and clipped to the 2,520 m extent, so its edge cells show half;
  - same extent, same scale; the 5 m half-cells are stated.
  - Nothing equates 85 × 30 m with 256 × 10 m.
- **Data and cost:** natural colour only, N product.
  - **R1 full files (Set B): 276,145,853 B**, ESA-verifiable.
  - **R3 windowed: about 2–8 MB** (estimate). The window touches 2 internal COG blocks per band at either a 512- or a 1,024-px block size; the estimate assumes uniform compression and is measured by a header-only read if chosen. Converted bytes would carry range provenance and local hashes, plus a cross-check: the 2 × 2 means of the window against ESA's verified 20 m B02–B04, reported as agreement statistics.
- **Recommendation:** defer D6 until Set A is built and reviewed; if chosen then, use R3 with the cross-check.

## 7. Host bridge, transitions and loading (R4)

### 7.1 Bridge (a host edit, read-only)

- `signals-landsat.js` today exposes `window.__sgLandsatState` (read-only getters) and `__sgLandsat.open()`, with **no change notifications**.
- **Proposal:** the host dispatches one **read-only event**, `sg:landsat`, on `document` with a frozen snapshot `{gen, state, view, vstate, sel, released}`:
  - after each committed render (success or failure);
  - after each place selection;
  - on the host's `pagehide` release.
- **The Sentinel-2 module never writes host state.** It reads the snapshot on load and then follows events.
- **Retained snapshot:** the host keeps the latest frozen snapshot, readable as `window.__sgLandsatState.snapshot`. The event carries the same object, so a Sentinel-2 module that loads after the last event starts from the snapshot.
- **Host cost:** the module grows by about +600 B (estimate) from 24,231 B (existing cap 30,000 B), with a **new SRI** and version in `signals.html`, and host tests for the event and the snapshot.
- **What does and doesn't change for §1:**
  - its **data assets and data-request inventory don't change**: the natural first open fetches 4 data files, 254,161 B;
  - its **complete cold first open is 5 requests, 278,392 B today** (module 24,231 + data 254,161), and that **does change** by the module's growth.
  - It is re-measured at build against the **existing caps** (module ≤ 30,000 B, first open ≤ 300,000 B); no new cap is requested.
  - Both scopes are tested: the data inventory unchanged, the total within its cap.

### 7.2 States

| Host state | Sentinel-2 "Compare" button / panel |
|---|---|
| idle (comparison never opened) | button disabled: "Open the Landsat comparison first" |
| loading | disabled: "Waiting for Landsat…" |
| failed | disabled: "Landsat couldn't load; the comparison needs it" |
| ready | enabled; first use starts an attempt |
| released (`pagehide`) or a new host generation | the panel retires (abort, close bitmaps, generation++) and returns to the button: "Released; open again to reload" |

- **Sentinel-2 attempt failure** (any step) shows one panel failure state with its reason and a **Try again** button, which starts a new attempt.
- **Partial pictures, wrong labels and mismatched underlays are never shown.**

### 7.3 Following views

- On `view` change:
  - optical → load or show the matching Sentinel-2 view;
  - thermal → keep or load natural colour with the no-thermal line;
  - optical again → follow.
- The Sentinel-2 panel has no independent view selector, so the two never disagree silently.
- **Time origin of an automatic attempt:** its t0 is the moment the Sentinel-2 module **receives the committed host event** (`performance.now()` in the handler). A view change starts a new 20 s deadline from then.
- **On failure** the previous complete Sentinel-2 view stays with **its own view label**, and the panel says the new view failed to load.

### 7.4 One attempt, one deadline

- **One absolute deadline:** each attempt has a **20-second absolute deadline** from its `t0`: the button click for a user-started attempt, or event receipt for an automatic view change (§7.3). It covers:
  - the module (if not yet loaded);
  - each pinned asset body, capped at **1.25 × its pinned size**;
  - the sha256 check of every asset against values pinned in the module, which is itself pinned by SRI;
  - JSON schema checks of the table;
  - image decode with exact dimension checks (827 × 1,139 for views and underlay);
  - drawing into a hidden figure;
  - the final reveal.
- **Retries:** at most one retry per file, and only on a network failure, inside the same deadline. A deadline crossing at any point fails the attempt, and the hidden figure is discarded.
- **Atomic commit:** picture, reasons underlay, instrument label and time line, legend and readout are revealed together, in one step, only if all belong to the same generation and view.
  - Switching views loads the new view into a hidden layer and swaps on success.
  - On failure the previous complete view **stays with its own label**, and the panel says the new view failed.
- **Memory (rev 2.4, GPT preview review R3):** one 827 × 1,139 RGBA buffer is 3,767,812 B.
  - **Bitmap bound (what this line always meant):** at most **two decoded view bitmaps** (current plus one cached; the other is closed before a third is decoded) and **one reasons bitmap**, which exists only while a view is composed and is closed at once (its hash-checked bytes, 3–7 KB, stay cached). That is ≤ about 11.3 MB of ImageBitmaps. D6 is deferred.
  - **Total panel pixel buffers (counting canvases), code-derived, not a measured heap:** steady state 2 view bitmaps + 3 panel canvases (picture, boundary, mark) ≈ 18.8 MB; during a view swap add the new composed canvas and the transient reasons bitmap ≈ 26.4 MB. Decoder and browser overhead, encoded bytes and delayed collection are not included.
  - Retired canvases release their backing stores deliberately (width and height set to 0 on swap and on release); tested (UI 20a, 20b).
- **Generations:**
  - every async step checks its generation before touching state;
  - `pagehide` and host release retire everything;
  - repeated evaluation of the module reuses one frozen controller (`window.__sgS2pair`, defined once; a second evaluation exits).

### 7.5 Request inventories and caps (estimates; measured at preview)

| Event | Requests | Cap |
|---|---|---|
| First use | 4: module, the view matching the host (natural if host is thermal), **that view's** reasons, place table (with the boundary outline) | **≤ 275,000 B** (rev 2.3; sum of response bodies as pinned; module ≤ 15,000, view ≤ 240,000, reasons ≤ 12,000, table ≤ 8,000) |
| Later view (first time) | 2: view and its reasons (rev 2.3) | ≤ 252,000 B |
| Reopen after release, **same page** (module already loaded) | 3: view, reasons, table | ≤ 260,000 B (rev 2.3) |
| Reopen in a **fresh page** | 4: module + the three data files | ≤ 275,000 B (rev 2.3) |
| Detail window (if D6) | 2 (S2 253² natural, Landsat 84² natural) | ≤ 90,000 B |
| `signals.html` / `sources.html` growth | | ≤ 2,500 B / ≤ 2,500 B |
| `SOURCE.json` (new) | | ≤ 6,500 B |
| §1 host, cold natural first open (unchanged data inventory) | 5: module + 4 data files (today 278,392 B) | existing ≤ 300,000 B; module ≤ 30,000 B |

- The caps are on normal payloads (decoded response bodies as pinned). **Fault and retry traffic is counted and reported separately**, not hidden in the caps.

## 8. Scientific limits (carried to the page and REGISTER)

1. Two instruments and two processing chains. Reflectance differences aren't surface change.
2. About 14 minutes apart. Clouds, shadows, waves, glint and traffic can differ.
3. Band responses differ (§3.1).
4. **No thermal information from Sentinel-2.**
5. SCL is a classification with known confusions, and exclusion is conservative at 60 m.
6. Registration is diagnosed, not corrected, and the diagnostic may be inconclusive.
7. B02–B04 are ESA's 20 m versions; 60 m cells are 3 × 3 means; B12 has uncorrected coastal crosstalk.
8. Two ESA products with a measured radiometric difference in their overlap (D11 exception, §3.4); the cause is not established. Coverage, overlap and shifts are measured (science r2), not guaranteed for other scenes.
9. Historical and dated, never live.

## 9. Focused checks for a later build (selected from the change)

- **Acquisition verification:** every file's exact size, ESA SHA3-256 (and MD5 for the manifests), and the write-ahead/outcome record pairs. The pilot is re-verified on the Mac.
- **V1, swath edge:** confirm from `MSK_DETFOO` that no swath edge lies in the crop. If one does, the §3.3 guard is reported as active, and its cell count is given.
- **V2, mask encodings:** **resolved (rev 2.3)** from PSD 15.0 Table 107 (GPT's reading) and checked on the acquired files (science r2: 8 binary layers in every band of both products, DETFOO 0/3/4/5). The builder re-validates and **holds** on anything unexpected.
- **Builder (`phase1/signals/build_s2pair.py`):**
  - inputs checked against the provider checksums;
  - views, underlay and table reproduced byte for byte;
  - the half-open windows of §3.5 and the 20 m window [2502, 4983) × [1965, 5382) checked;
  - the §3.5 fixtures;
  - overlap statistics and the hold rule;
  - the diagnostic report, including an "inconclusive" path test on a textureless synthetic pair.
  - **Breaks that must fail:**
    - offset not applied, or applied twice;
    - B08 used for B8A;
    - a mean that loses one excluded child;
    - per-band fallback between products;
    - SCL used to choose the source;
    - a dropped edge row or column;
    - SCL 3/8/9/10 kept;
    - a granule dropped;
    - an output warped onto the Landsat grid;
    - DETFOO ignored;
    - SCL 0 kept opaque;
    - an unknown SCL code accepted;
    - QUALIT 1–4 ignored, or QUALIT 5–8 kept in a view band (rev 2.3);
    - QUALIT used to change the source map, or read from the other product;
    - a 10 m flag reduced all-of-four instead of any-of-four;
    - a shared underlay that leaves a view-specific exclusion without its reason;
    - the registration sign reversed (the translated fixture).
- **UI suite (`phase1/signals-s2pair-ui.test.cjs`):**
  - **States:** the host state table (§7.2) and the bridge events; following view, thermal fallback and return; place mark and readout labels.
  - **Lazy loading:** no Sentinel-2 request before the button.
  - **Deadline and late failures:** the deadline across module, body, hash, decode and draw, including a late module, a late hash and a late decode.
  - **Tampering:** asset tamper (a hash mismatch); schema tamper of the table.
  - **Rapid switching:** across views and host generations, the label always matches the picture.
  - **Stale underlay:** an old underlay is never shown with a new view.
  - **Release:** release on `pagehide`; a second module evaluation reuses one controller; the memory cap (closed bitmaps).
- **Host:** `signals-landsat-ui` (first-open inventory unchanged; event dispatch), `signals-nav` and `signals-ui` (because `signals.html` changes), and `smoke-fixes`. Animals is not run.

## 10. Decisions for Chad (after GPT's recheck)

| # | Decision | Recommendation |
|---|---|---|
| D1 | Route | **R1 CDSE original files** via Chad's own account and his run of the fetch script (§5.2); stop on failure |
| D2 | Scope | Natural, NIR, SWIR; thermal → natural fallback with its line, returning when the host is optical again |
| D3 | Registration | Native grids, no output warp; the diagnostic is reported or "inconclusive", never applied |
| D4 | Validity | §3.3 acquired-valid rules (DETFOO, nodata, split guard, QUALIT); SCL exclusions **0, 1, 3, 8, 9, 10, 11** and marks 2, 7; unknown codes stop the build; any-of-nine; hold (not weaken) if a mask encoding can't be verified |
| D5 | Mosaic | One source-selection map (N if acquired-valid, else S); overlap report and hold rule |
| D6 | Detail window | **Defer.** If chosen later: R3 windowed (≈ 2–8 MB est.) with the 20 m cross-check, or R1 Set B (276 MB) |
| D7 | Time | "About 14 minutes later (≈ 08:50 UTC)"; tile averages in Sources with their scope |
| D8 | Stretch | Same fixed stretches as the Landsat views |
| D9 | Caps | §7.5 as planning targets, measured at preview |
| D11 | Overlap offset | **Adopted (a), 13 Dec** (Chad, on GPT's recommendation): both products, fixed source map, ESA values; explicit exception for this pair to the 50 DN rule; boundary toggle, note, product in readouts, statistics in Sources (§3.4, §6.2) |
| D12 | QUALIT rule | **Adopted, 13 Dec** (Chad, on GPT's recommendation): layers 1–4 → not acquired-valid; 5–8 → excluded in views using the band; any-of-four/any-of-nine; precedence pinned (§3.3, §3.5) |
| P1 | WebP quality | **q89 with the accepted caps unchanged** (Chad, 13 Dec; GPT preview review recommended) |
| D10 | Acquisition | Stage 0 done; after GPT's script review: Stage 1 pilot (`--pilot`) on his go, then Stage 2 (`--remaining`, 43 files, one sign-in) on **one** further go (§5.2) |

## 11. Open items and limits (carried)

- The 44 files are acquired and verified (13 Dec). Coverage, the swath-edge confirmation, overlap and shifts are measured (science r1, r2). **All sizes in §7.5 remain unmeasured** planning targets until a preview build.
- The PSD (sensing-time definition, mask encodings, Table 107) and the CDSE Token page are relied on as **GPT's reading**; the mask encodings are consistent with the acquired files. I didn't text-read the PDFs.
- The fetch script passed GPT's recheck and was run by Chad (pilot, then the remaining 43); 44/44 verified.
- Carried unchanged:
  - all other SIGNALS items (C1 protected and its gates, C6, C9–C12, C14–C16, C3b);
  - owner decisions O1–O3, O5–O9;
  - ATAP follow-up only after 15 Jan 2027;
  - the XRS re-release recheck on or after 18 Dec;
  - the C5 pins.

## 12. Sources

- CDSE OData (rev 2 footprint query, verbatim response kept): `https://catalogue.dataspace.copernicus.eu/odata/v1/Products?$filter=Collection/Name eq 'SENTINEL-2' and contains(Name,'T34HBH') and contains(Name,'MSIL2A') and ContentDate/Start gt 2025-11-25T00:00:00.000Z and ContentDate/Start lt 2025-11-26T00:00:00.000Z&$select=Id,Name,ContentLength,Checksum,ContentDate,GeoFootprint&$orderby=Name`
- CDSE Nodes listings: `https://download.dataspace.copernicus.eu/odata/v1/Products(<Id>)/Nodes(<SAFE>)/…/Nodes` (12 listings; URLs and hashes in `r2/cdse-nodes-manifest-capture.json`)
- CDSE STAC: `https://stac.dataspace.copernicus.eu/v1/collections/sentinel-2-l2a/items?bbox=18.3,-34.39,18.84,-33.76&datetime=2025-11-25T00:00:00Z/2025-11-25T23:59:59Z&limit=10`
- `manifest.safe` (Planetary Computer copies): `https://sentinel2l2a01.blob.core.windows.net/sentinel2-l2/34/H/BH/2025/11/25/<SAFE>/manifest.safe`
- ESA S2 Products: https://sentiwiki.copernicus.eu/web/s2-products
- CDSE Quotas: https://documentation.dataspace.copernicus.eu/Quotas.html
- CDSE OData documentation: https://documentation.dataspace.copernicus.eu/APIs/OData.html
- CDSE Terms: https://dataspace.copernicus.eu/terms-and-conditions
- EU Legal Notice: https://ads.atmosphere.copernicus.eu/licences/ec-sentinel
- AWS Registry: https://registry.opendata.aws/sentinel-2-l2a-cogs/
- ESA PSD v15.0 and the CDSE Token page: as cited in GPT's review (`reviews/2026-12-12-signals-c7-assessment-review-gpt.md`)
- Rev 1 query URLs: as in rev 1 (`948cd712`), §12

## 13. Evidence and reproduction

- **Rev 1:** `reviews/evidence/2026-12-12-signals-c7-assessment/`, holding `metadata-capture.json` and `computations.txt` (transcribed; unchanged).
- **Rev 2:** `reviews/evidence/2026-12-12-signals-c7-assessment/r2/`:
  - `cdse-odata-l2a-footprints.json`: verbatim response, sha256 `dad579c6…18df`;
  - `cdse-nodes-manifest-capture.json`: Nodes, manifest and STAC capture, with raw-response lengths and sha256, transcribed sizes and checksum notes;
  - `c7_geometry.py` → `geometry-results.json`;
  - `c7_acquisition.py` → `acquisition-list.json`;
  - `README.md`;
  - `SHA256SUMS`.
- **Reproduce:** `cd reviews/evidence/2026-12-12-signals-c7-assessment/r2 && python3 c7_acquisition.py && python3 c7_geometry.py` (pyproj and shapely; no network). The outputs equal the retained JSON files.
- **Science r1 and r2 (acquired files):** `reviews/2026-12-13-signals-c7-science-checks.md` (r1 report, unchanged) and `reviews/2026-12-13-signals-c7-science-checks-r2.md`, with `reviews/evidence/2026-12-13-signals-c7-science/` (r1) and `…/r2/` (`c7_science_checks_r2.py` → `c7-science-checks-r2.json`, reproduced byte for byte in two fresh processes).

## Revisions

| Rev | Date | Change |
|---|---|---|
| 1 | 12 Dec 2026 | First assessment for GPT's review (`948cd712`) |
| 2 | 13 Dec 2026 | GPT's review filed; R1–R5 addressed (verbatim footprints and runnable scripts; time scopes; PB05.11 relevance and masks; source map and aggregation order; half-open geometry, diagnostic and detail window; host bridge and loading contract; complete 44-file list with the ESA checksum chain, staged pilot and fair route comparison) |
| 2.1 | 13 Dec 2026 | GPT's focused recheck filed; SCL 0 and unknown codes; hold on unverified masks; host bytes, snapshot, time origins and reopen accounting; route wording softened; downloader drafted for review; authentication explained (§5.3) |
| 2.2 | 13 Dec 2026 | GPT's downloader review filed; downloader R1 (separate journalled manifest validation with a lasting hold; reconcile before any prompt) and P1 (`--remaining`: four batches under one sign-in with in-memory refresh; saved straight to the Mac); self-test 23/23; wording |
| 2.3 | 13 Dec 2026 | GPT's science review filed; D11(a) and D12 adopted by Chad; QUALIT meanings and rules pinned, reason precedence, per-view reasons underlays, boundary toggle and note, registration sign convention and 120 m boundary zone; planning caps adjusted; science r2 results |
| 2.4 | 13 Dec 2026 | GPT's preview review filed; Chad's P1 decision (q89, caps unchanged); "as delivered" scope; memory accounting split into the bitmap bound and total panel pixel buffers |
| 2.5 | 13 Dec 2026 | GPT's preview r1 recheck filed; the D11 page note reads "no brightness matching is applied"; the picture/readout explanation added to Sources |
