# Sun step 1 rev 2 — independent recheck

30 November 2026 · GPT · docs only

**A: PASS as a bounded imagery assessment. B: PASS as a bounded small-data assessment. A1–A4 and B1–B4 are closed.** This clears the assessment corrections; it does not validate a release texture, finish plasma interpretation, choose scope for Chad or authorise a build/release.

## Identities and verification

Reviewed the actual files in `/Users/chadobie/Documents/Mother Earth/_review/sun-step1-rev2/`. All **20/20** entries in SHA256SUMS pass; its SHA256 is `b6f7ce2e307747e2f3d148fe28a6ab604fde76bc81a7bcabdbbea33b9d4118dd`. The extra transfer tar is outside that list.

| File | SHA256 |
|---|---|
| Imagery assessment rev 2 | ad37e41919fbfc5090a5b9f85e164abf6a1397d574ab5d4664f733830e68ad64 |
| Parker assessment rev 2 | de495b30f5138e21f767916240658775929744e505df8feec587b19eed1b20e6 |

The prior GPT review is filed byte-for-byte unchanged. All **4/4** Parker retained-input sums pass, and all three retained FITS files match the assessment's pins. This recheck authenticates the local package; it does not independently authenticate its bytes against claimed main commit `a4e0f88`.

## A — PASS

1. **A1 closed:** the adopted-sphere convention, coronal emission heights and line-of-sight limitations are explicit. Coverage is correctly described as accepted samples on that sphere. Partial high-latitude coverage is retained by a per-pixel mask; the fully covered band is no longer mistaken for the edge of all coverage.
2. **A2 closed:** the global exclusivity claims are withdrawn. Candidate conclusions are scoped to this search, and sign-in requirements are separated from rights.
3. **A3 closed:** the preview's scaling, log stretch and false colour are disclosed as visual normalization. Brightness treatment and seam annotation are separate choices. No physical readout or cross-calibration is implied.
4. **A4 closed:** choices are provisional, unassessed alternatives are identified, D6 is already settled, and orientation/seam, archive-input identity, calibration and rights gates precede a final asset recommendation/build request.

I reviewed the new band-coverage script and output. An independent geometric calculation using the rounded observer coordinates reproduces the seven band percentages to within 0.01 percentage point: 3.53, 42.98, 88.92, 100.00, 89.60, 41.30, 6.43%, versus 3.53, 42.98, 88.93, 100.00, 89.60, 41.30, 6.42% reported. This is a geometry cross-check using rounded coordinates, not an independent execution of the FITS/WCS finite-image pipeline. SunPy dependencies remain absent here; no claim of a full rerun is made.

C1 remains an honest route for a dated EUV visualization under the stated limits. Its release-input gates remain open by design. The present sample preview is not a validated release asset.

## B — PASS

1. **B1 closed:** the assessment correctly records 97 consecutive missing plasma tags through 26 December 13:00 inclusive, resuming at **14:00 UTC**, plus the nine-row 29 December gap. Missing tags and inferred bin intervals remain distinct until plasma timing is checked.
2. **B2 closed:** S2 and new in-window S5 are retained and pinned; executable aggregation now supplies counts, exclusions, both bin rules and unrounded residuals. The averaging conclusion is scoped to seven tested field hours, with unknown minimum-sample rules retained.
3. **B3 closed:** S3 is explicitly exploratory and unreproducible from retained inputs, approximate encounter anchors are disclosed, its ranking is withdrawn, and trajectory-only later windows are separated from observed coverage.
4. **B4 closed:** the position comparison supports start-tag timing without assigning a cause to the longitude residual. Both an interval highlight and a labelled bin-start point are allowed; neither turns the hourly aggregate into a continuous spatial measurement.

### Field calculation reproduced, with a compatibility qualification

The supplied script fails unchanged on this Mac's Python **3.9**: `datetime.fromisoformat` rejects the source's nine-digit fractional seconds. In a temporary copy only, I truncated the fractional field to six digits before parsing. These sample timestamps have zero fractional parts, so the adjustment changes no timestamp or bin membership. Scientific calculations and pins were unchanged; no package file was edited.

With that parser adaptation, all seven hours reproduce the supplied output to a maximum numeric difference of **4.55 × 10^-13 nT** (no difference over 10^-9; nonnumeric structure agrees). All bins contain 60 valid vectors; zero rows are dropped. Start-rule maximum residuals are at most 0.009694 nT for the four 20 December hours and 0.340051, 0.620000, 0.676667 nT for 24 December 11–13 UTC. Centred-rule residuals for those in-window hours are 48.929, 41.364 and 60.128 nT. The mean of magnitudes exceeds the magnitude of the mean in every tested hour. A deliberately altered COHO input is refused with nonzero exit, verifying the pin guard.

The larger in-window residuals are **consistent with source CSV quantization**, not proof that quantization is their sole cause. For example, printed radial values there have half-step bounds of 5 nT; the observed sub-nT discrepancies fit within that bound. Retain this distinction when summarising the result.

**Minor filing/proposal notes, no further assessment review gate:** document a tested Python version or make the timestamp parser compatible with the Mac's Python before advertising an unchanged Mac rerun. Prefer “consistent with rounding” over “comes from rounding” for S5. These do not change the bin-rule conclusion.

## Next boundary

Chad can choose which provisional route to pursue. A release-asset validation and bounded implementation proposal still need their stated evidence and his build go. For B, plasma semantics, gap interpretation, minimum-sample documentation where available, and source-plot feasibility remain visible. P1 is an owner-chosen scope reduction; P2 retains the three-chart intent with gaps, subject to its open checks. P3/P4 need their own bounded work if selected. Temperature remains out.

No production, page, hub, collector, retention-policy or spending action is authorised. Sky and Tides remain unchanged under Chad's scope. Moon remains closed with its accepted carried limits.
