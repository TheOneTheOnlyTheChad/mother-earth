# SIGNALS C7 radar: science checks on the acquired files (assessment rev 2.2 §8)

**15 Dec 2026** · Claude · on Chad's go ("go", after the acquisition receipt). For GPT's review, then Chad's decisions. Nothing is served, previewed, merged or deployed.

**Result: HOLD on two frozen rules (§8.2 VV/VH difference; §8.7 VH size cap). No defer trigger.** Everything else passes: headers, valid share, seam (number and my visual look), registration (measured 10.6 m), ranges, geometry.

## Inputs, method, reproducibility
- Acquired files: `_source-data/signals-sentinel1-c7r/` (14 verified, receipt `reviews/evidence/2026-12-15-signals-c7r-acquisition/`). Landsat 9 §1 files: `_source-data/signals-landsat/` (SR_B5, QA_PIXEL, QA_RADSAT).
- Script: `reviews/evidence/2026-12-15-signals-c7r-science/c7r_science_checks.py` (r1, sha256 `1dfb5f5d…9883`). The frozen rules are in its header; nothing was tuned after seeing results.
- **Exact area weighting (§5.3):** each source cell is the quadrilateral of its four corners, each corner transformed exactly EPSG:4326 → EPSG:32734. A C kernel, compiled at run time, clips each quadrilateral exactly against every target square it touches (Sutherland–Hodgman, shoelace area).
  - Fixtures pass: known overlaps (1,800/600/900/300 m²); a 45° diamond splitting 450 m² into each of four cells; a cell whose valid part (1,500 m²) is the largest single part but f < 0.5 takes "no data"; a partly uncovered cell takes "not covered" (1,800 m²); f = 0.5 exactly is kept; ties go to the listed order.
  - Area is conserved to 2.7 × 10⁻¹² m² per cell. Straight-edge error of the corner transform: max 1.2 × 10⁻⁵ m.
- **Run 0 and r1, same day:** run 0 (`run0/c7r_science_checks_run0.py`, `b0c30228…7dcc`, kept) found two implementation faults:
  - the area sums lost precision on UTM coordinates (~1 × 10⁻³ m², which falsely tripped the area-conservation hold);
  - a tie fixture was defeated by float noise.

  r1 clips relative to the target cell's corner and compares reason areas at 10⁻⁶ m². **No rule, threshold or parameter changed.** The counts in §8.2 are identical in run 0 and r1.
- **Ran twice, same numbers:** on the Mac VM (Python 3.10.12; r1 output sha256 `5d56f235…ca0a`, run 0 `930f12c4…397b`) and in the cloud workspace (Python 3.13; `c7r-science-checks-r1-cloud.json`, committed). Pinned libraries are identical in both: rasterio 1.4.4 / GDAL 3.10.3, pyproj 3.7.1, numpy 2.2.6, scipy 1.15.3, scikit-image 0.25.2, Pillow 12.3.0. All counts, decisions and sizes are identical; the only differences are a few float digits beyond the sixth place and the zlib size of the reasons PNG (17,632 vs 16,852 B; both over cap).

## §8.1 Files and headers: pass
- All eight rasters: EPSG:4326, 5000 × 5000, 0.0002°, pixel-is-area. VV/VH are float32 and MASK/ANGLE uint8. Tops are at −33.0 (S34E018) and −34.0 (S35E018).
- Sizes, ETag/MD5 and metadata byte identity were checked at acquisition and by `--verify`.
- MASK values in the windows are only 1 and 2; no 0 and nothing outside {0,1,2}. **No MASK = 1 cell lies more than one source cell outside its tile's polygon** (information, rev 2.2).

## §8.2 Valid share (938,025 cells): no defer trigger; **HOLD on the VV/VH difference**
| | Excluded | Share | By reason |
|---|---:|---:|---|
| VV | 1,053 | 0.11 % | radar shadow 1,053 |
| VH | 16,717 | 1.78 % | non-positive 15,662; radar shadow 1,055 |
| Union | 16,717 | 1.78 % | |

- Trigger threshold: 46,902 cells; neither polarisation comes near it.
- **VV/VH difference: 15,664 cells = 1.67 % of the population, above the 1 % HOLD line.** All are VH-only (0 VV-only). By Landsat QA they are **15,624 on water, 1 on land and 39 mixed or cloudy**. The reason is VH γ⁰ ≤ 0 at the source cells: 381,154 such source cells, almost all in S35E018, over the sea.
- In the review render (`VH-excluded-or-low-clip-red.png`, red marks both excluded and low-clipped cells) they form a speckle of holes over the calm, dark parts of False Bay and the open sea, matching the wind-shadow pattern visible in VV.
- **My reading, for GPT to check:** this is the cross-polarised return over smooth water falling to or below the noise floor. After thermal-noise removal, it comes out at zero or below in places. That is a known property of VH over calm sea, not an inconsistency between the two polarisations of one product, which is what the rule was written to catch. The frozen rule still says HOLD, and it is not mine to waive.

## §8.3 Seam at −34.0°: pass (number); no visible step in my look; GPT's look pending
- Header check: S34E018's bottom edge and S35E018's top edge are both exactly −34.0.
- Seam medians (2,682 crop columns valid in both tiles) against the 200 control medians:

  | | Seam median \|ΔdB\| | Control p99 | Control range |
  |---|---:|---:|---|
  | VV | 1.237 | 1.324 | 0.924–1.358 |
  | VH | 1.285 | 3.722 | 1.142–3.880 |

  The VV seam sits inside the control range, near its top.
- The seam crosses target rows ≈ 437 (west) to ≈ 417 (east). In the 60 m lossless renders (`seam-inspection-*-x3.png`, and three 4× zooms per polarisation `seam-zoom-*.png`) I see no step, line or brightness change across it in either view. Urban texture, roads and the Table Mountain shadow holes continue straight through.

## §8.4 Registration (Landsat 9 B5 vs Sentinel-1A VV): measured, no defer trigger
- 20 windows; **13 confident** (peak ratio 2.04–2.78, inside the lag), **12 consistent within 0.5 cell**.
- **Median correction −7.5 m east, −7.5 m north (0.25 cell each); length 10.6 m**, against the 60 m trigger. Confident ranges: dx −0.85…0 cells, dy −0.10…+0.60 cells.
- Usable: 1,618,538 of 3,759,952 cells on the 30 m grid. Sign fixture passes. Diagnostic only, never applied. The figure is a relative cross-modal alignment at 0.05-cell sampling, not an accuracy claim.

## §8.5 Value ranges (styling; proposed, frozen only on decision)
| | Valid cells | p0.5 | p99.5 | Median | Land median | Water median |
|---|---:|---:|---:|---:|---:|---:|
| VV | 936,972 | −23.72 dB | +1.98 dB | −13.69 | −9.77 | −17.38 |
| VH | 921,308 | −40.71 dB | −7.01 dB | −24.27 | −15.70 | −32.08 |

- **Proposed display ranges:** VV −23.72…+1.98 dB, VH −40.71…−7.01 dB. Clipping is about 0.50 % at each end in both.
- Land and water use Landsat QA: a 60 m cell counts as land (water) when all nine 30 m cells it overlaps are clear land (clear water). That gives 433,668 land and 476,232 water cells. This is my rule, for styling only.

## §8.6 Local incidence (ANGLE; information only)
- 8,249,582 source cells in the crop are valid in VV.
- Median 43°; 5th–95th percentile 38–48°; 1st–99th 27–60°.
- **0.13 % (10,659 cells) are below 15°**, where foreshortening is strongest and layover becomes possible. The page carries the layover wording; nothing is masked.

## §8.7 Size and quality: **HOLD on the VH cap** (Chad decides)
| | q89 | q85 | q80 | Cap | Reasons PNG (cap 8,000 B) |
|---|---:|---:|---:|---:|---:|
| VV | 330,392 | 287,958 | **234,252** ✓ | 240,000 | 1,762–1,819 ✓ |
| VH | 373,232 | 318,054 | **271,118** ✗ | 240,000 | **16,852–17,632 ✗** |

- **VV** meets its cap only at q80, the last allowed level. In my side-by-side of lossless vs q80 (`q80-vs-lossless-VV.png`: city and sea crops at 3×), city structure and roads hold, and sea speckle is slightly smoothed, with no banding. GPT's look is pending.
- **VH** is over the view cap at q80, and its reasons underlay is over its own cap. Both come largely from the scattered sea holes in §8.2: the alpha mask is ragged, and the reasons map has thousands of isolated cells.
- The rule gives no further recompression, resizing or tiling.

## Decisions (GPT's review first; then Chad)
1. **§8.2 HOLD:** accept the VH sea exclusions as explained (VH below the noise floor over calm water), or treat them as a stop.
2. **§8.7 HOLD on VH:** the rule's options are **defer VH** or **raise the VH caps** (view 271,118 B at q80, reasons ≈ 17,600 B).
   - A third route would change the processing contract, so it is not mine to propose as a fix: for example, showing VH below the noise floor as a "below noise" class instead of excluding it. Any such change needs GPT and Chad (§5).
   - VV alone fits every cap at q80, subject to the quality look.
3. **§8.3** seam display and **§8.7** q80 quality: GPT's visual check of the renders.
4. **§8.5** display ranges to freeze, as proposed or adjusted.

Review renders (not served, not in Git): `Documents/Mother Earth/_review/signals-c7r-science/review-renders/`.
