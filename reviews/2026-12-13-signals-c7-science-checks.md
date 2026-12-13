# SIGNALS C7: science checks on the acquired Sentinel-2 files (13 Dec 2026)

Claude · **for GPT's review and Chad's decision. Outcome: HOLD by the declared overlap rule (assessment rev 2.2 §3.4); one unverified-mask HOLD (QUALIT).** No preview, build, merge or deployment. C1 and the C5 pins are unchanged.

- **Chad's go (13 Dec 2026, verbatim):** "Go for the science checks."
- **Inputs:** the 44 verified CDSE files (`reviews/evidence/2026-12-13-signals-c7-acquisition/`) and §1's retained Landsat files (`SR_B5`, `QA_PIXEL`, `QA_RADSAT`), both private on the Mac.
- **Where it ran:** Claude Science on the Mac's Claude VM (Python 3.10, rasterio 1.4.4, GDAL 3.10.3 JP2OpenJPEG, scipy, scikit-image).
- **Evidence:** `reviews/evidence/2026-12-13-signals-c7-science/`:
  - `c7-science-checks.json`: 10,722 B, sha256 `a9cc916e…5bea`, the cells' output;
  - `c7_science_checks.py`: the cells concatenated, re-run in a clean process (rerun result in §8).
- **Window:** the half-open 20 m window [2502, 4983) × [1965, 5382) (2,481 × 3,417 cells), which encloses the §1 crop.

## 1. V1: swath edge (assessment §3.3, §9)

- **Detector footprints:** in the window, `MSK_DETFOO` holds only the values **0, 3, 4, 5** for every band in both products.
- **Coverage:** the acquired-valid source map covers **100 % of the crop's 8,454,001 fully inside cells** (0 cells with no source).
- **No swath edge lies in the crop.** The footprint inference of rev 2 is confirmed on the masks.
- **But the same mechanism appears at the datastrip split:**
  - in the northern product, 358 (B02), 388 (B03) and 515 (B04) cells of the 20 m versions of the 10 m bands have DN > 0 where their `MSK_DETFOO` says *not acquired*;
  - **all lie within 1.41 cells of the nodata region** (rows 2733–2982 of the window), i.e. on the split edge;
  - there are none in B8A, B11 or B12, and none in the southern product.
  - These are exactly the "artificially created" pixels the S2 Products page warns of. **The rev 2.1 rules (per-band DETFOO plus the one-cell guard) exclude every one of them.** The guard is justified empirically, not just as a precaution.
- **The reverse case:** DN 0 where DETFOO says acquired occurs in 2,839–35,487 cells per band. Every one is adjacent to the large nodata region (0 isolated), so these are cells where the detector footprint runs slightly past the datastrip cut. DN 0 excludes them anyway.

## 2. V2: mask encodings

- **SCL 0 ⇔ any band DN 0, exactly:** 0 discrepancies in either direction, in both products. The rev 2.1 SCL 0 exclusion is consistent with the data.
- **No unknown SCL codes** (all values within 0–11).
- **`MSK_DETFOO`** is a single-band uint8 per band (10 m for B02–B04, 20 m for the others).
  - Its values {0, 3, 4, 5} behave as "0 = not acquired; non-zero = detector index" (detectors 3–5 see the crop).
  - This is **an empirical reading consistent with the S2 Products page's use of MSK_DETFOO** ("keep only pixels for which data has been acquired"). The PSD's own definition wasn't text-readable for me, so GPT's PSD reading is asked for.
- **`MSK_QUALIT`** has **8 binary layers** per band. In the window:
  - layers 1–4 and 6 are empty for B02, B8A, B11 and B12 in both products;
  - layer 5 is set in B11/B12 (N 4,581/4,141 cells; S 2,031/1,908);
  - layer 7 is set in B11/B12 (N 4,152/4,575; S 1,887/2,026);
  - layer 8 has a few cells (N B02 84, B8A 3, B11 88, B12 104; S ≤ 3).
  - **The layer meanings are not established from a document I have read**, so under rev 2.1 the **QUALIT rule is on HOLD.** Nothing is silently weakened or applied.
  - **Ask to GPT:** the PSD v15.0 layer order for `MSK_QUALIT` in L2A PB05.11. Then decide which layers exclude.
- **Size and context:** the affected cells are at most ≈ 0.05 % of the window. The S2 Products page states that, since PB05.09, pixels affected by missing or degraded source packets are classified SCL 1, and SCL 1 is already excluded.

## 3. Coverage and classes (selected source, cells inside the crop)

- **Source map:** northern product 7,223,560 cells (85.2 %), southern 1,254,017 (14.8 %), none 0.
- **Guard cells:** N 3,024 and S 3,010 cells excluded by the one-cell split guard.
- **SCL shares (%):**
  - water 52.603;
  - not-vegetated 35.545;
  - vegetation 11.552;
  - unclassified 0.150;
  - cast shadow 0.078;
  - cloud medium 0.035, cloud high 0.023;
  - cloud shadow 0.013;
  - thin cirrus 0.0008;
  - snow 0.0000 (a handful of cells).

## 4. Overlap: N vs S (both acquired-valid; 2,406,916 cells: water 1,942,607, land 457,659)

**SCL agreement is 99.64 %.** The largest disagreements are vegetation↔not-vegetated (3,272 / 3,180) and cloud-medium↔not-vegetated (360 / 242).

| Band | median \|ΔDN\| | p99 \|ΔDN\| | signed median N−S: all / land / water |
|---|---|---|---|
| B02 | **59** | 131 | −59 / −48 / −59 |
| B03 | 43 | 109 | −43 / −25 / −43 |
| B04 | 34 | 110 | −33 / −12 / −34 |
| B8A | 22 | 133 | −22 / +27 / −22 |
| B11 | 6 | 84 | −5 / +22 / −5 |
| B12 | 2 | 68 | −2 / +7 / −2 |

- **Hold rule triggered:** B02's median |ΔDN| of 59 exceeds the declared 50 (0.005 reflectance). Per rev 2.2 §3.4: **HOLD before any preview; back to GPT and Chad.**
- **The pattern:** the northern product is systematically darker in the visible bands. The offset is largest in blue and shrinks with wavelength, and the sign flips on land in NIR/SWIR.
- **Not geometry:** the N–S shift is ≈ 1 m (§5).
- **My hypothesis (not verified):** each datastrip was processed by Sen2Cor separately, with different aerosol and water-vapour estimates. The AOT and WVP layers weren't acquired, so this isn't established.
- **What it means on the page:**
  - in the natural-colour stretch (0–0.30 reflectance), 59 DN ≈ 0.0059 ≈ **5 of 255 levels**;
  - a seam may be visible in calm water along the product boundary (the split crosses the peninsula and False Bay);
  - readouts near the boundary would differ by up to that much depending on which product supplies them.

## 5. N–S shift (overlap, land, B8A, 20 m)

- **5 of 5 windows confident and consistent:** median (dy, dx) = (0.0, 0.05) cell, i.e. **≈ 1 m**.
- **Precision:** the upsampling gives 0.05-cell (1 m) steps, so this is at the measurement's resolution.
- **Sign:** skimage convention, as the translation that registers S onto N.
- **Against the hold rule:** far below the 10 m hold threshold. The few-metres datastrip shift mentioned by the S2 Products page is not material here.

## 6. Registration diagnostic: Landsat 9 B5 vs Sentinel-2 B8A (assessment §3.6)

- **Usable 30 m cells:** 1,559,884 of 3,759,952 (land, clear, 120 m from any flag, coast or split).
- **20 of 20 windows confident** (peak ratios 24–73) **and consistent:** median (dy, dx) = (+0.1, −0.1) **Landsat cell ≈ 3 m in each axis (≈ 4 m in total)**.
- **Convention:** skimage's, i.e. the translation that registers Sentinel-2 onto Landsat (rows down, columns right).
- **Resolution:** the measurement steps are 0.05 cell (1.5 m).
- **Result: "measured", a relative sub-pixel offset of a few metres.**
  - It is reported, not applied.
  - It is **not an absolute geolocation accuracy** of either product.
  - The page line would be "the two pictures agree to within about 4 m on land".

## 7. Decisions needed (new)

| # | Decision | Options | Claude's recommendation |
|---|---|---|---|
| D11 | The N/S radiometric offset (hold triggered) | (a) Keep the declared source map; disclose the product boundary and the measured offset (Sources plus a boundary-outline toggle); readouts name their product. (b) Use only the northern product, leaving the south of the crop (Cape Point, southern False Bay, ≈ 14.8 % of cells) transparent with the reason "outside this product". (c) Any blending or normalisation between products: **not recommended**, because it mixes processing runs and alters ESA values. | **(a)**: honest, complete, and the offset is quantified and small in absolute terms. (b) if you prefer no seam at all |
| D12 | `MSK_QUALIT` rule (HOLD) | After GPT confirms the PSD layer order, exclude the layers that mean defective, saturated or lost/degraded data in a band the view uses, and report the counts | Confirm the meanings first; the affected area is ≤ ≈ 0.05 % |

## 8. Reproduction

- `c7_science_checks.py` (sha256 `292f5180…8870`) concatenates the cells. It was re-run in a clean process on the Mac VM.
- **Result:** byte-identical output: 10,722 B, sha256 `a9cc916ee60164478e152606e2e503c9e209fb0f6edc36cb4a7e3a9d9f7d5bea`, equal to the filed JSON (fresh kernel, 92 s).
- **Inputs:** read-only from the private folders. No imagery or derived picture was written or published.
