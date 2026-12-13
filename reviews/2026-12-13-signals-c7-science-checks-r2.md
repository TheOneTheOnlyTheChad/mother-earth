# SIGNALS C7: science checks r2, after GPT's science review (13 Dec 2026)

Claude · **for GPT's focused closure, before any build.** D11(a) and D12 are adopted by Chad on GPT's recommendation. No new download, no picture written or published, no build, merge or deployment. C1 and the C5 pins are unchanged.

- **Chad (13 Dec 2026, verbatim):** "Adopt GPT's D11 and D12 recommendations. File its review and evidence unchanged, update the assessment, and run the science-only follow-up on the retained files, including all six bands' quality masks and the coverage/alignment corrections. Return the revised results for focused closure before building. No new downloads or deployment."
- **GPT's review:** filed unchanged as `reviews/2026-12-13-signals-c7-science-review-gpt.md` (sha256 `2826e190…2074`), with its evidence zip in `reviews/evidence/2026-12-13-signals-c7-science-review-gpt/` (sha256 `93f8a5e1…4d01`; internal SHA256SUMS 6/6 pass).
- **Rules applied:** assessment rev 2.3 §3.3–§3.6 (QUALIT meanings from PSD 15.0 Table 107 as GPT read them; layers 1–4 → not acquired-valid; 5–8 → excluded in views using the band; any-of-four and any-of-nine; pinned reason precedence; 120 m boundary zone; named sign convention).
- **Inputs:** the same 44 verified CDSE files and §1's Landsat files, read-only on the Mac. **Where it ran:** Claude Science on the Mac's Claude VM (Python 3.10, rasterio 1.4.4, GDAL 3.10.3 JP2OpenJPEG, scipy, scikit-image).
- **Evidence:** `reviews/evidence/2026-12-13-signals-c7-science/r2/`:
  - `c7_science_checks_r2.py`: 21,488 B, sha256 `772a7188e402ecc0304d9f32ffb0c5c68fdc3131e91fbde0ab329da7033257f7`;
  - `c7-science-checks-r2.json`: 21,892 B, sha256 `119814778f7a4632dfdd1b5cda6cd9188a3794060d99c323ddac001a45f02ec0`.
- **Reproduction:** the script ran in **two separate fresh processes** (165 s and 164 s); both wrote byte-identical JSON with the hash above.
- **Validation result: no hold.** Every QUALIT file has the expected native grid, 8 layers, values 0/1 only. DETFOO values are 0, 3, 4, 5 in every band of both products. No DN 65535. No SCL code above 11.

The r1 report (`reviews/2026-12-13-signals-c7-science-checks.md`) is kept unchanged; where this report corrects it, this report says so.

## 1. Quality masks, all six bands (GPT item 1)

**Layers 1–4 (lost or degraded data): empty** in all six bands of both products. No cell loses acquired validity; the source map is unchanged (0 cells differ).

**Layers 5–8, set anywhere in the 20 m window** (native pixels → 20 m children; 10 m bands reduced any-of-four):

| Product · band | L5 defective | L6 no data | L7 cross-talk incomplete | L8 saturation |
|---|---|---|---|---|
| N · B02 (10 m) | 0 | 0 | 0 | 84 → 54 |
| N · B03 (10 m) | 0 | 0 | 0 | 99 → 65 |
| N · B04 (10 m) | 0 | 0 | 0 | 83 → 52 |
| N · B8A | 0 | 0 | 0 | 3 |
| N · B11 | 4,581 | 0 | 4,152 | 88 |
| N · B12 | 4,141 | 0 | 4,575 | 104 |
| S · B02 | 0 | 0 | 0 | 0 |
| S · B03 (10 m) | 0 | 0 | 0 | 2 → 1 |
| S · B04 (10 m) | 0 | 0 | 0 | 1 → 1 |
| S · B8A | 0 | 0 | 0 | 0 |
| S · B11 | 2,031 | 0 | 1,887 | 2 |
| S · B12 | 1,908 | 0 | 2,026 | 3 |

- **B03 and B04 are now sampled** (GPT's point): they carry only layer 8, a few dozen cells.
- **Union of all six bands and all eight layers, from the selected source:** 14,880 children (14,848 inside the crop; 0.18 % of the window), touching 3,497 of the 941,953 60 m display cells. This replaces r1's "≈ 0.05 %", which was not a verified union.

**Effect per view (60 m cells fully inside the crop: 938,025):**

| View (bands) | QUALIT 5–8 children (selected source) | 60 m cells newly excluded by QUALIT | Excluded, all reasons | **Shown** | Marked (SCL 2/7) |
|---|---|---|---|---|---|
| Natural (B04, B03, B02) | 109 (all layer 8) | 63 (0.007 %) | 1,842 | **936,183 (99.80 %)** | 6,328 |
| NIR (B8A, B04, B03) | 86 (all layer 8) | 53 (0.006 %) | 1,832 | **936,193 (99.80 %)** | 6,328 |
| SWIR (B12, B11, B04) | 14,841 (L5 9,771, L7 9,759, L8 158; they overlap) | 3,431 (0.37 %) | 5,210 | **932,815 (99.44 %)** | 6,285 |

- **Excluded by reason, crop, 60 m** (pinned precedence):
  - natural: cloud 1,600, cloud shadow 157, thin cirrus 19, snow 3, saturated/defective 63;
  - NIR: the same, with saturated/defective 53;
  - SWIR: cloud 1,587, cloud shadow 157, thin cirrus 8, snow 3, saturated/defective 2,892, cross-talk correction incomplete 563.
  - "Not acquired": 0 in every view.
- **Over all 941,953 display cells** (the 60 m grid reaches 15–45 m beyond the crop edges): shown 99.804 %, 99.805 % and 99.445 %.
- **Layer 7 exclusion is our cautious display policy**, not an ESA statement that those pixels are unusable (GPT's wording, kept).
- The SWIR view also carries the uncorrected B12 coastal crosstalk noted in §3.1 of the assessment; that is a separate effect from QUALIT layer 7.

## 2. Coverage populations, corrected (GPT item 3)

r1 mixed two populations: its N and S counts (7,223,560 + 1,254,017) were over the **bounding 20 m window**, which sums to 8,477,577, not over the 8,454,001 cells **fully inside the crop**.

| Population | Cells | N | S | No source |
|---|---|---|---|---|
| Bounding 20 m window | 8,477,577 | 7,223,560 (85.208 %) | 1,254,017 (14.792 %) | 0 |
| Fully inside the crop | 8,454,001 | 7,203,997 (85.214 %) | 1,250,004 (14.786 %) | 0 |

- **"No source = 0"** means every cell has an acquired-valid product (rules 1–4). It is **not** usable display coverage: after SCL, saturation and QUALIT exclusions the shown share is the per-view figure in §1 (99.80 / 99.80 / 99.44 % of crop 60 m cells).
- Guard cells and the split-edge findings of r1 §1 are unchanged (N 3,024 and S 3,010 guard cells). Following GPT, the DN > 0 / DETFOO 0 cells are described as **consistent with the documented PB05.11 mechanism**, not uniquely proven by this diagnostic; the guard excludes them.

## 3. Overlap on the final valid population (GPT item 2; D11 exception)

- **Pre-QUALIT population** (both products acquired-valid by rules 1–3, as r1): 2,406,916 cells. Recomputed here; equal to r1.
- **Final population, per band:** both acquired-valid (rules 1–4) **and**, in both products, own SCL not excluded, DN ≠ 65535 and QUALIT 5–8 clear in that band. Source selection stays independent of SCL; each product's bands and SCL come from that product.
- **SCL agreement** over the both-acquired-valid cells: 99.64 % (unchanged).

| Band | Final cells | median \|ΔDN\| final (pre) | p99 \|ΔDN\| final (pre) | signed median N−S: all / land / water (final) |
|---|---|---|---|---|
| B02 | 2,404,305 | **59** (59) | 128 (131) | −59 / −48 / −59 |
| B03 | 2,404,304 | 43 (43) | 107 (109) | −43 / −25 / −43 |
| B04 | 2,404,304 | 34 (34) | 107 (110) | −33 / −12 / −34 |
| B8A | 2,404,305 | 22 (22) | 131 (133) | −22 / +27 / −22 |
| B11 | 2,401,318 | 6 (6) | 82 (84) | −5 / +22 / −5 |
| B12 | 2,401,334 | 2 (2) | 66 (68) | −2 / +7 / −2 |

- **The 50 DN rule still triggers on B02** (59 > 50), before and after the quality masks. Under **D11(a)**, adopted, this is an **explicit exception for this product pair only**; the general threshold is not raised and this triggered result stays on record.
- Typical, not maximal: 59 DN = 0.0059 reflectance ≈ five 8-bit steps at the natural 0–0.30 stretch. It says nothing about the largest difference or about visibility.
- The haze/atmospheric-correction explanation remains an **unverified hypothesis**.

## 4. Registration convention (GPT item 4)

- **Convention:** `phase_cross_correlation(reference, moving)` returns (dy, dx), the translation that registers the moving image onto the reference (rows down, columns right). **Correction east = dx × pixel, north = −dy × pixel**; the inferred displacement of the moving image is the negative.
- **Fixture (in the script, must pass or the run holds):** moving content displaced 2 px east → dx −2.00, correction −2 px east (2 px west); displaced 2 px south → dy −2.00, correction +2 px north. **Pass.**
- **r1's labels were the inferred displacement, not the correction**, as GPT said. r1's numbers are unchanged; their names are corrected here.

## 5. Alignment with the final mask and the 120 m boundary zone (GPT item 5)

**N–S (reference N, moving S; B8A, 20 m; land in both, final QUALIT/saturation mask; 457,659 usable cells):**
- 5 of 5 windows confident (peak ratios 53–231) and consistent.
- Median (dy, dx) = (0.00, +0.05) cell: **correction ≈ 1 m east for S onto N** (S inferred ≈ 1 m west of N). Below the 10 m hold threshold.

**Landsat 9 B5 vs Sentinel-2 B8A (reference Landsat, moving S2 selected source; 30 m diagnostic grid):**
- Mask: Landsat QA clear land, S2 SCL 4/5 with the final NIR-view mask, eroded 120 m, then **every 30 m cell touching the zone 120 m either side of the N/S source boundary removed** (6,036 boundary cells at 20 m; zone 42,210 cells).
- Usable 30 m cells: 1,553,156 of 3,759,952 (1,556,199 before the boundary removal; r1 had 1,559,884 before the final mask).
- **20 of 20 windows confident** (peak ratios 25–74) and consistent within 0.2 cell; per-window dy 0.05–0.10, dx −0.15 to −0.05 cell.
- Median (dy, dx) = (+0.10, −0.10) Landsat cell:
  - **correction to put S2 onto Landsat: ≈ 3 m west and 3 m south**;
  - equivalently, S2's inferred displacement ≈ 3 m east and 3 m north;
  - length ≈ 4.2 m.
- **Wording for the page:** "estimated median relative offset about 4 m in the tested land windows; no shift applied". Not "agree within 4 m": that would imply an upper bound. The 0.05-cell (1.5 m) step is the sampling increment, not an established accuracy, and this is not an absolute geolocation accuracy of either product.

## 6. Status

- GPT's items 1–5 are addressed; D11 and D12 are recorded as adopted (assessment rev 2.3 §10).
- **Rules pinned before implementation:** QUALIT meanings and rules (§3.3), reason precedence and per-view reasons underlays (§3.5), sign convention and boundary zone (§3.6), boundary toggle and note (§6.2), and adjusted planning caps (§7.5: first use ≤ 275,000 B; later view ≤ 252,000 B; same-page reopen ≤ 260,000 B).
- **For GPT's focused closure.** A preview build still needs Chad's separate go.
