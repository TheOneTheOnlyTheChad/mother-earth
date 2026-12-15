# SIGNALS C7 radar: method amendment A1 (zero-valued noise-corrected returns)

**Proposed, 15 Dec 2026** · Claude · **for GPT's focused review, then Chad's decision. Nothing has been reprocessed under it.**
- **Answers:** GPT's science review (filed unchanged: `reviews/2026-12-15-signals-c7r-science-review-gpt.md`, sha256 `7a84d470…d056`; evidence `reviews/evidence/2026-12-15-signals-c7r-science-review-gpt/SIGNALS-C7R-SCIENCE-REVIEW-EVIDENCE-2026-12-15.zip`, `f2070d1d…f27b`).
- **Chad, 15 Dec (verbatim):** "Please file GPT’s review and evidence unchanged and keep the HOLD. Prepare a bounded method amendment: separate zero/negative source counts, handle noise-corrected values appropriately during linear averaging, and check the log domain afterwards. Preserve r1 and its frozen-rule results. Also add the missing explicit HOLD for an oversized reasons PNG—the current script reports the failed cap but doesn’t add that hold. Return the amendment for focused review before reprocessing. Then remeasure affected ranges, exclusions and sizes. No cap increase, preview or deployment yet."
- **The §8 HOLD stands.** r1 (`reviews/evidence/2026-12-15-signals-c7r-science/c7r_science_checks.py`, `1dfb5f5d…9883`) and its results stay the record of the frozen rev 2.2 rules. A1 is a separate script; r1 is unchanged.

## 1. Sign diagnostic (done; read-only)
`reviews/evidence/2026-12-15-signals-c7r-method-a1/c7r_sign_diagnostic.py`, output `c7r-sign-diagnostic.json` (`37161d56…7db2`; byte-identical on the Mac VM and in the cloud). Counts are over r1's read windows; the JSON also has crop-centre counts.

| | MASK | Positive | **Exactly 0** | **Negative** | Not finite |
|---|---|---:|---:|---:|---:|
| VV S34E018 | 1 | 3,284,369 | **93** | **0** | 0 |
| VV S35E018 | 1 | 5,429,559 | **0** | **0** | 0 |
| VH S34E018 | 1 | 3,266,664 | **17,798** | **0** | 0 |
| VH S35E018 | 1 | 5,066,203 | **363,356** | **0** | 0 |
| VV / VH, both tiles | 2 (shadow) | 4,357 / 4,341 | 0 / 88 | 0 / 0 | 5,262 / 5,190 |
| all | 0 | none present | | | |

- **No negative values exist** in either polarisation or tile.
- Every non-positive value is **+0.0**. None has the sign bit set.
- r1's "381,154 non-positive VH source cells" are therefore all exact zeros in MASK = 1. That is consistent with GPT's cited provider statement that results ≤ 0 after noise reduction are returned as zero.
- The smallest positive values are tiny: VH 9.6 × 10⁻¹² and VV 4.1 × 10⁻⁸ in linear power.
- What is established here is the zero encoding, not a measured noise floor.

## 2. The amendment (replaces §5.2–§5.3 for the radar only if accepted)
**A1.1 Source classes, per polarisation (first that applies):**
1. MASK 0: no data.
2. MASK 2: radar shadow.
3. P not finite: not a number.
4. **P < 0: undefined. Any such value stops the run with a HOLD.** None exist (§1). Primary guidance gives no handling we could cite for this product, so A1 neither discards nor floors them; a new review decides.
5. **P = 0: zero.** A valid noise-corrected observation, the provider's zero-clipped result. It counts for linear averaging.
6. Otherwise: positive (valid).

Any MASK value outside {0, 1, 2} still stops the run.

**A1.2 Target cell T (3,600 m²; 900 m² on the §8.4 30 m grid):**
- **Valid area** v = positive area + zero area.
- **Valid fraction** f = v / cell area.
- **f < 0.5 → excluded.** The reason is the largest of: not covered, no data, radar shadow, not a number. Ties go in that order. Zero area is valid, so it is never a reason.
- **f ≥ 0.5 → linear mean m = Σ wᵢ·Pᵢ / v.** Zeros contribute 0 to the numerator and their area to the denominator.
  - **m > 0 → γ⁰_T = 10·log₁₀(m) dB.** The log is taken only after averaging.
  - **m ≤ 0 → excluded, reason "noise-corrected mean ≤ 0".** Under A1.1 this means all of the cell's valid area is zero. It is an honest non-numeric result, not a measured zero and not a fabricated floor.
- The exact-area C kernel is **byte-identical to r1's** (GPT-reviewed). Zero cells already had their own area slot; only the Python decision changes.

**A1.3 What A1 claims, and what it doesn't:**
- A1 removes the conditional-on-positive bias that GPT demonstrated. In the fixture, equal areas of 0.0002 and 0 give −40.00 dB under A1 against −36.99 dB under r1, a **−3.0103 dB** difference.
- A1 is the area mean of the provider's **zero-clipped** values. Values that came out below zero upstream can't be reconstructed, so **the A1 mean is not an unbiased estimate of the true return**: where clipping happened it is still biased upward, by an unknown amount.
- **Readout wording (from GPT):** "non-positive noise-corrected return, consistent with a weak signal near the noise floor." No claim of zero scattering, a measured noise threshold, or calm water.
- No noise threshold, interpolation, noise reconstruction, new download or new processing chain.

**A1.4 Where each rule now looks:**
- **§8.2:** excluded = geometric exclusions + "mean ≤ 0" exclusions, per polarisation. The 5 % defer trigger and the 1 % VV/VH-difference HOLD are **unchanged** and apply to that set. The report shows r1's frozen-rule counts beside A1's.
- **§8.3 seam:** unchanged domain. The statistic uses the dB of individual **positive** source samples only, because a zero has no dB. The number of zero samples left out of the seam and control pairs is reported.
- **§8.4 registration:** radar VV on the 30 m grid by A1.2. VV has only 93 zeros, so little change is expected. It is remeasured all the same, with the method otherwise unchanged and no tuning.
- **§8.5 ranges:** recomputed from A1 values. r1's VV −23.72…+1.98 dB and VH −40.71…−7.01 dB stay in history. The new ranges are frozen only on decision.
- **§8.7 sizes:** remeasured on A1 views and reasons. **Caps unchanged.** No further recompression, and no excluded value is turned into a measured zero to shrink a file.
- **New, reported only (no display rule):** per shown cell, the zero share of its valid area. The report gives a count of shown cells with any zero area and with a zero share ≥ 0.5, plus the A1 − r1 dB change for cells shown under both rules.

**A1.5 Reasons-PNG guard (GPT's implementation finding).**
- `cap_holds()` adds a HOLD for the view when it is over its cap at every allowed quality, and **a separate HOLD whenever the reasons PNG is over its 8,000 B cap**, whether or not the view fits.
- Control fixtures cover: view fits but reasons over (one reasons HOLD); view over but reasons fit (one view HOLD); both over (two); both fit (none).

## 3. Script and fixtures (prepared; fixtures run, no data processed)
- `reviews/evidence/2026-12-15-signals-c7r-method-a1/c7r_science_checks_a1.py` (`2cad5c73…ca38`). A `--fixtures-only` mode reads no data. `c7r-a1-fixtures.json` shows all pass.
- **r1-rule fixtures, kept:** known overlaps, diamond quarters, the reason cases, ties.
- **A1 fixtures:**
  - equal positive/zero: −40.00 dB vs r1 −36.99 dB;
  - unequal 0.0004 × 2,400 m² + 0 × 1,200 m²: −35.74 dB;
  - two positives + zero + shadow: kept at f = 0.528, with the exact weighted mean;
  - zero 1,000 + shadow 2,600: excluded, radar shadow (zero is not a reason);
  - zero 2,400 + shadow 1,200: excluded, "noise-corrected mean ≤ 0";
  - f = 0.5 exactly with a small positive part: kept;
  - zero area doesn't win a reason tie: no data;
  - classification of [0.1, 0, −0.01, NaN, 0.2 (MASK 2), 0 (MASK 0), −0.0]: [positive, zero, negative→stop, not a number, shadow, no data, zero];
  - the cap-guard controls in A1.5.

## 4. After acceptance (not before)
1. Run A1 once on the acquired files, on the Mac VM and in the cloud.
2. Report old against amended for: §8.2 exclusions and the VV/VH difference, §8.3 seam, §8.4 registration, §8.5 ranges, §8.7 sizes, and the review renders.
3. The holds then stand or clear by the unchanged rules. Chad decides anything that still holds: for VH, defer, or a cap change by his explicit decision only, accounting for the second-view and reopen totals as GPT notes.

No preview, cap increase, merge or deployment follows from this amendment.
