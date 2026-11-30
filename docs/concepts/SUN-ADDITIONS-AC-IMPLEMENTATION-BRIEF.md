# Sun additions A and C: bounded implementation brief

30 Nov 2026 · Claude · rev 1 · docs only, for GPT's review. **Not a build go.** Building needs Chad's own go. Release needs his Approve line naming the exact commit, after GPT's review of the candidate. Basis: `docs/concepts/SUN-ADDITIONS-ASSESSMENT.md` rev 2 and GPT's review `reviews/2026-11-30-sun-additions-assessment-review-gpt.md` (`6effdffe…29de`).

**Scope:**
- **In:** A (fourth Parker chart: published radial proton temperature) and C (one fixed, dated WISPR inner-camera still), in that order. They can share one branch with two separable commits, or use two branches; GPT and Chad choose.
- **Out:** B (IS☉IS), Sky, Tides, the hub, any new live feed, and any change to the reference globe.
- **Contracts kept:** `craft.js` and `sunglobe.js` are untouched (the Tides builder depends on `sunglobe.js`). The three existing charts, the hour arc, historical-position behaviour and the "Measurements unavailable" failure path are unchanged.

## A. Radial proton temperature (fourth chart)

**Inputs:**
- **COHO CSV:** the retained `PSP_COHO1HR_MERGED_MAG_PLASMA_20241220_20241230_hapi.csv`, sha `68ead111…05fd`, already pinned in the builder. No new science acquisition.
- **HAPI parameter-order evidence:** one small documentation file, `hapi_info_PSP_COHO1HR_MERGED_MAG_PLASMA.json`. It is re-read from CDAWeb under the build go, then hashed, retained in `_source-data/sun-parker-b/`, and its sha pinned in the builder. The builder asserts that parameter 15 is `protonTemp` in "deg K" with fill `-1.0E31`.

**Builder** (`phase1/sunref/build_parker_coho.py`):
- add `temp` at column 15, rounded as published (integer K);
- extend `series` with `{label: 'Radial proton temperature', unit: 'K', instrument: 'SPC', method: '1-D fit (radial component), published hourly value', ...}`.

**Status codes:**
- Fill becomes `u`.
- The 22 Dec 12:00 hour, which is `p` for speed and density, gets a **new code `q` for temperature**: "partial hour; this quantity's record support not verified". It does not inherit `p` ("about 13 min of records sampled").
- `--check` must reproduce 24 values and 97 fills exactly, with fills identical to speed and density.
- Output: the regenerated `assets/sun/parker-coho-2024-12-22_27.json`, with a new sha pinned in `parkerdata.js`.

**Page** (`parkerdata.js`):
- One `SERIES` entry: `['temp', 'Radial proton temperature (K) · SPC 1-D fit · hourly (published)', 'Radial proton temperature', 'K', 0]`.
- Linear scale, like the others.
- One-line note under the chart: "The protons’ radial temperature at the spacecraft, from the published hourly product — not the Sun’s surface or corona, and not the spacecraft."
- The readout shows the `q` wording at 22 Dec 12:00.
- Gaps are breaks, never zero and never bridged.

**Sources** (`sources.html#sunparkerdata`):
- one paragraph: what `protonTemp` is (SPC L3i radial most-probable thermal speed from 1-D fit, good quality; per SPASE);
- that the K conversion constant and record-selection rule are not stated;
- that four retained hours are consistent with averaging per-record temperatures (+0.11–0.13 %);
- that partial-hour support is unverified.

**REGISTER:** extend the existing COHO entry to name `protonTemp`. Rights are unchanged (CC0).

**Acceptance checks:**
1. Builder `--check` passes on the retained sha. The HAPI-info sha and parameter-15 assertion pass.
2. Chart values equal the CSV at 22 Dec 12:00 (182,754 K, `q` wording) and at 26 Dec 14:00 (198,392 K). Fill hours read "unavailable in this hourly product".
3. The existing 3 charts are identical (`parker-data-ui` 43 checks still pass), plus new temperature cases.
4. Breaks (added to `run_breaks.sh`):
   - column shift (temperature read from column 14 or 16) refused;
   - fill drawn as zero detected;
   - `q` replaced by `p` detected;
   - asset sha mismatch makes the chart fail closed to "Measurements unavailable".
5. The label and note are present. The chart's SVG `aria-label` names the unit.
6. Narrow layout: four charts readable at 360 px. Keyboard behaviour is unchanged (no new controls).
7. Served-manifest update, with GPT's review.

**Measured cost:** 0 new science bytes. The asset grows by about 121 numbers plus a status string (to be measured at build).

## C. "What Parker saw": one WISPR still

**Input:** the retained `psp_L3_wispr_20241224T115014_V1_1211.fits`, sha `c076f062…2794`, in `_source-data/sun-additions-c/`.

**Pre-build gates (all must be recorded before the build):**
- **G1 release version (open):**
  - Compare NRL's `data/rel/fits/L3/orbit22/inner/20241224/` listing (name and size) with the SDAC file. GPT can read NRL directly, or Chad can approve one listing read.
  - If they match, the gate closes. If NRL holds a newer file, fetch it once under a checkpoint and use it instead.
- **G2 orientation (done, assessment §3):** solar north is 9.6° anticlockwise from screen-up in the row-flipped render, and the image is not mirrored.
- **G3 rights and credit (done, assessment §3):**
  - US government works and public (NASA record, DOI 10.48322/4hzk-mn18);
  - credit "NASA/NRL/JHUAPL · display processing: Mother Earth";
  - Sources cite the DOI, Vourlidas et al. (2016) and Hess et al. (2021).

**Builder** (new `phase1/sunref/build_wispr_still.py`, `--check`):
- **Input:** pin the FITS sha. Read with astropy (version pinned in the builder header).
- **Finite values:** non-finite values and exact zeros become black, and their count is recorded.
- **Stretch:**
  - 1st–99.5th percentile of finite non-zero values;
  - then square root;
  - then 8-bit;
  - the percentiles' actual values are recorded.
- **Orientation:** flip rows so FITS row 1 is at the bottom. No rotation; solar north is drawn as an arrow from the WCS. The arrow angle is computed and stored, not hard-coded.
- **Encoding:** WebP via Pillow (version pinned), quality 82. The output sha must be byte-reproducible with the pinned versions; if the encoder is not deterministic, `--check` compares decoded pixels instead.
- **Outputs:**
  - `assets/sun/wispr/wispr-inner-20241224T115047.webp` (measured sample about 45 KB);
  - `wispr-inner-20241224T115047.json` sidecar: `DATE-OBS`, `DATE-AVG` and `DATE-END`, camera, level, `VERSION`, `VERS_CAL`, the full L3 processing history (C1 list), source file and sha, the SDAC URL (and the NRL release match from G1), display stretch values, north-arrow angle, Sun-centre pixel, credit.

**Page** (`sun.html`, a small `wisprstill.js`, or inside `parkerdata.js`, whichever keeps contracts cleanest; the build proposes):
- **Panel:** "What Parker saw", below the measurements.
- **The image:** lazy-loaded (`loading="lazy"`), with width and height set and a text alternative.
- **Caption:** "WISPR inner camera, 24 Dec 2024 11:50:47 UTC (mid-exposure). Processed, background-subtracted white-light image of the corona beside the Sun; the Sun is off the left edge. Arrow: solar north. NASA/NRL/JHUAPL · display processing: Mother Earth."
- **Fixed date:** it does **not** follow the hourly selector in this version. A line says so: "A single dated view; it does not change with the hour above."
- **Not linked** to the reference globe. No brightness readout.
- **On image-load failure:** "Image unavailable" text. The panel collapses without affecting charts or the globe.

**Sources** (`sources.html#sunwispr`): product (DOI), access route (SDAC; NRL release reference from G1), processing history summary, display processing, credit, references, and the C2 orientation finding.

**REGISTER:** a new WISPR entry (public, US government works; the dead SPASE link noted).

**Acceptance checks:**
1. Builder `--check` reproduces the asset (bytes or decoded pixels) from the pinned FITS sha. The sidecar `DATE-AVG` equals the FITS header.
2. The north-arrow angle equals the WCS computation (9.6° ± 0.1°), and the Sun-centre side is left.
3. The caption, credit and the "single dated view" line are present.
4. Breaks:
   - asset sha mismatch or missing file shows "Image unavailable", and charts and globe are unaffected;
   - a wrong date in the sidecar is refused by the builder.
5. Narrow layout (360 px): the image scales and the caption stays readable. Keyboard: no new focus traps; the image is not focusable unless a control is added.
6. No network request from the page to NRL or SDAC.
7. Served-manifest update, with GPT's review.

## Sequence, effort and stops

1. Chad's go for building A (and C once G1 closes).
2. Branch from current main. A commit, then C commit.
3. Preview evidence for GPT: builder checks, suites, breaks, screenshots desktop plus 360 px.
4. GPT review, then fixes.
5. Release candidate with Sources, REGISTER and the served manifest.
6. Chad's Approve line naming the commit.
7. Merge, then the served check.

**Effort estimate (not measured):**
- A is a few hours with tests.
- C is a few hours plus G1.
- A full RC validation is about 1–1.5 hours (warned in advance).

**Not authorised by this brief:** any build, fetch beyond G1, merge, deployment, hub change or provider contact. B stays private and unbuilt.
