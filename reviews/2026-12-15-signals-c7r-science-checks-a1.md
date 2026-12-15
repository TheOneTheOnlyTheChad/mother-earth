# SIGNALS C7 radar: science checks under amendment A1 (one run per environment)

**15 Dec 2026** · Claude · on Chad's acceptance of A1 at `cfe12e20eb7eea3518f8a9acc6ab9577e6dc74e3`. GPT's A1 review (PASS) is filed unchanged: `reviews/2026-12-15-signals-c7r-method-a1-review-gpt.md` (`719ef3aa…94e6`) and evidence zip (`1041eb77…8c7b`). For GPT's review and Chad's decision. No new acquisition, cap increase, preview, merge or deployment.

**Result: one HOLD remains, §8.7 VH view size (253,062 B at q80 > 240,000 B).** §8.2 clears by its unchanged rule. No defer trigger. r1 and its frozen-rule results are unchanged (`reviews/2026-12-15-signals-c7r-science-checks.md`, `reviews/evidence/2026-12-15-signals-c7r-science/`).

## Runs
- **Script:** `reviews/evidence/2026-12-15-signals-c7r-method-a1/c7r_science_checks_a1.py` (`2cad5c73…ca38`), run once in each environment on the same acquired inputs. The staged cloud copies were re-verified against the acquisition SHA256SUMS before the run.
  - **Mac VM:** Python 3.10.12, 20.0 s. Output `c7r-science-checks-a1.json`, sha256 `b133f142…43cb9`. It stays on the VM.
  - **Cloud:** Python 3.13, 18.0 s. Output committed as `reviews/evidence/2026-12-15-signals-c7r-a1-run/c7r-science-checks-a1-cloud.json` (`3d00df5d…a02b`).
- **The two runs agree** on every count, decision, range, WebP size and hold. The only differences are float digits beyond the sixth place and the zlib size of the reasons PNGs (VH 2,022 vs 1,938 B; VV 1,819 vs 1,762 B).
- **Checks:** all fixtures pass (r1 rule and A1). There are no negative values in MASK 1, so the run did not stop. Area is conserved to 2.7 × 10⁻¹² m².

## Old (r1, frozen rev 2.2) vs amended (A1)
| | r1 | A1 |
|---|---:|---:|
| VV excluded (of 938,025) | 1,053 (0.11 %): shadow 1,053 | **1,053 (0.11 %)**: shadow 1,053 |
| VH excluded | 16,717 (1.78 %): non-positive 15,662, shadow 1,055 | **1,132 (0.12 %)**: shadow 1,053, noise-corrected mean ≤ 0 **79** |
| VV/VH difference | 15,664 (1.67 %) → **HOLD** | **79 (0.0084 %)** → clears (rule unchanged, 1 %) |
| VH-only cells by surface | water 15,624, land 1, mixed 39 | water 79 (all "mean ≤ 0") |
| Defer trigger (> 5 %) | none | none |

**A1 against r1, cell by cell (cells shown under both rules):**
- **VH:** 921,308 cells.
  - Change (A1 − r1): median 0.00 dB; 1st percentile −2.35 dB; minimum −3.01 dB.
  - 194,314 cells lower by more than 0.01 dB, 60,418 by more than 1 dB, 108 by more than 3 dB.
  - A1 shows 15,585 cells that r1 excluded, and excludes none that r1 showed.
- **VV:** 936,972 cells. 70 lower by more than 0.01 dB, 6 by more than 1 dB; minimum −1.65 dB. Nothing newly shown or excluded.

**Zero shares (A1, shown cells):**
- **VH:** 213,941 shown cells contain some zero area; in **15,580** of them, zeros are at least half the valid area. Those are mostly the cells r1 excluded.
- **VV:** 72 shown cells contain some zero area; none has a zero share ≥ 0.5.
- The A1 value is the area mean of the provider's zero-clipped values, with an unknown residual upward bias where clipping happened (A1.3). The readout wording stays as GPT gave it.

## §8.3 Seam: unchanged, passes
- The seam statistic stays in the positive-sample domain, so the numbers are identical to r1:
  - **VV:** seam 1.237 dB against control p99 1.324;
  - **VH:** seam 1.285 dB against control p99 3.722.
- Zero samples left out of the seam and control pairs: VH 31,143, VV 14.
- In the fresh 60 m renders I see no step at the seam in either view (`seam-inspection-*`, `seam-zoom-*`).

## §8.4 Registration: unchanged, measured
- **10.61 m.** 20 windows, 13 confident, 12 consistent within 0.5 cell; median correction −7.5 m east, −7.5 m north. That is identical to r1.
- VV excluded cells on the 30 m grid: 4,369 under A1 against 4,376 under r1. Usable cells: 1,618,538 under both.

## §8.5 Ranges (proposed; frozen only on decision)
| | r1 | A1 | A1 clipping (low / high) |
|---|---|---|---|
| VV | −23.72…+1.98 dB | **−23.72…+1.98 dB** (unchanged) | 0.50 % / 0.50 % |
| VH | −40.71…−7.01 dB | **−45.07…−7.06 dB** | 0.50 % / 0.50 % |

- VH medians under A1: all valid cells −24.85 dB (r1 −24.27); land −15.70 dB (unchanged); water −32.47 dB (r1 −32.08).
- VH water p0.5 is −47.25 dB. The lower end is a styling percentile, not a measured sensitivity limit.

## §8.7 Sizes (caps unchanged): **HOLD on the VH view only**
| | r1 view q89 / q85 / q80 | A1 view q89 / q85 / q80 | Reasons PNG r1 → A1 (cap 8,000) |
|---|---|---|---|
| VV | 330,392 / 287,958 / **234,252** ✓ | 330,392 / 287,958 / **234,252** ✓ | 1,762–1,819 → 1,762–1,819 ✓ |
| VH | 373,232 / 318,054 / 271,118 ✗ | 355,064 / 302,548 / **253,062 ✗** | 16,852–17,632 ✗ → **1,938–2,022 ✓** |

- **The VH view is still 13,062 B over its 240,000 B cap at q80, the last allowed level.**
- The VH reasons PNG now fits, and the new guard confirms it. Its separate HOLD is not raised.
- **q80 quality.** In my side-by-side (`q80-vs-lossless-VH.png`, `q80-vs-lossless-VV.png`), city structure and roads hold and sea speckle is slightly smoothed, with no banding. That matches what GPT accepted for r1. The A1 renders need his look too.
- **VH render, r1 against A1** (`VH-r1-vs-A1-false-bay.png`, each with its own range): A1 has no sea holes. False Bay reads as one continuous dark surface, with the wind-shadow structure intact. The red map now marks 5,946 cells: the excluded cells plus those at the low clip.

## Remaining decision (Chad, after GPT)
**§8.7 VH view.** The rule gives two options:
1. **defer VH** and show VV only, which meets every cap;
2. **raise the VH view cap** by Chad's explicit decision. That would account for the second-view total (VH 253,062 B + reasons 2,022 B ≈ 255,084 B against the proposed 248,000 B) and the same-page reopen total, as GPT noted.

No further recompression, resizing or tiling (§8.7). §8.5 ranges are to be frozen with the decision.

Review renders (not served, not in Git): `Documents/Mother Earth/_review/signals-c7r-a1-run/review-renders/`.
