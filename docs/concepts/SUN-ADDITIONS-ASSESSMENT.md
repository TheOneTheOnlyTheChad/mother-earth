# Sun additions: three bounded feasibility assessments (A temperature, B IS☉IS, C WISPR)

30 Nov 2026 · Claude · rev 1 · docs only, for GPT's review and Chad's choices. Times are UTC clock readings (SAST = UTC + 2). The brief is `docs/concepts/SUN-OPTIONAL-ADDITIONS-ASSESSMENT-BRIEF-2026-11-30.md` (`f3baa85c…7f4f`), and the governing handover is GPT's `reviews/2026-11-30-sun-additions-next-thread-handover-gpt.md` (`57848b24…4d8c`). Both are unchanged.

**Bottom line:**

| | Finding | One line |
|---|---|---|
| **A** radial proton temperature | **Feasible with stated conditions** | The published COHO `protonTemp` is in the CSV we already hold. Its definition and fill pattern are confirmed, and the reduction is reproduced to +0.11–0.13 % on four retained hours. It adds a fourth chart from the same file; no new source. |
| **C** WISPR imagery | **Feasible with stated conditions (stills only)** | NRL's site is unreachable from Chad's network. NASA's SDAC archive serves the same encounter 22 L3 FITS, and two were fetched, verified and rendered. A dated inner-camera still is a bounded option; a clip and the outer camera are not recommended now. |
| **B** IS☉IS energetic particles | **Feasible technically; not recommended for release until a rights decision** | The public EPI-Hi HET hourly proton flux (release 27) is clean and well measured for 24 Dec 2024. However, the file's own rules of use ask users to contact the team before publication and not to distribute the file. |

**Recommended order:** A, then C (a still panel), then B, and B only if Chad decides how to meet its terms. See §5.

Nothing was built, merged or deployed. There was no hub change, no bulk acquisition, no spending and no provider contact. The released manifest `reviews/evidence/2026-11-30-sun-ref-manifest.json` is unchanged.

## 0. Readiness (30 Nov)

- **Main:** `684f03f` (`git ls-remote`, just before the served check), clean clone. The pinned shas matched: manifest `ca098af3…458c`, verifier `b456884c…1dec`, GPT handover `57848b24…4d8c`, brief `f3baa85c…7f4f`.
- **Live served check** (browser pane) at 16:44:24–16:44:52 UTC:
  - the live manifest was fetched and its sha equals `ca098af3…458c`;
  - then all 68 files matched on status, bytes and sha (68/68).
- **Hub:** `collector_version` 0.6.25 at 16:45:07 UTC.
- **Surfaces:**
  - **Browser pane:** works. GitHub and Cloudflare tabs are signed in, and it reaches CDAWeb, SPDF, SDAC (`vso1.nascom.nasa.gov`) and UNH.
  - **Container:** pushes to GitHub, but the proxy refuses CDAWeb, UNH, NRL and SDAC.
  - **Mac VM shell:** refuses the same hosts (allowlist).
  - **`wispr.nrl.navy.mil`:** fails in the pane, in the Chrome extension, and in Chad's own Chrome (Chad tested both NRL links). Anthropic's fetcher (US) reads it.
- **Folder grant:** the first request was blocked by the app's automatic check. After Chad's message it was re-requested and granted: Mother Earth, ChatGPT/Mother Earth, Downloads.

## 1. Per-file acquisition record

Each file was checkpointed before the next. Records are on the Mac at `_source-data/sun-additions-c/CHECKPOINTS.md` and `_source-data/sun-additions-b/CHECKPOINTS.md`.

| # | File | Source | Bytes | sha256 | Retained |
|---|---|---|---|---|---|
| A | none new | retained `PSP_COHO1HR_…_hapi.csv` and step-2 tar | 28,993 / 4,927,488 | `68ead111…05fd` / `a0762e9d…2252` (rechecked on the Mac and in the container 30 Nov) | `_source-data/sun-parker-b/` |
| C1 | `psp_L3_wispr_20241224T115014_V1_1211.fits` | SDAC `/data/psp/wispr/L3/orbit22/inner/20241224/` | 3,954,240 | `c076f062427580c0872eb2a0144f7c736d79ab94e4568403c1539c046a4a2794` | `_source-data/sun-additions-c/` |
| C2 | `psp_L3_wispr_20241224T120204_V1_2222.fits` | SDAC `/data/psp/wispr/L3/orbit22/outer/20241224/` | 3,954,240 | `048777c61281bba7724c22c8cd8842098c4f79a1130a7028e5545fdd45b6b45e` | `_source-data/sun-additions-c/` |
| B1 | `ISOIS_Data_Glossary.pdf` (IS☉IS Data User Guide, documentation) | UNH `/data_public/` | 1,386,459 | `f4d49a71b889c6786524a7d4e264b5c8c9984ca7c5f712fc9b7188590c6cc87a` | `_source-data/sun-additions-b/` (Mac only; research stays text in the repo) |
| B2 | `psp_isois-epihi_l2-het-rates3600_20241224_v27.cdf` | UNH `/data_public/EPIHi/level2/` | 887,166 | `798fb161084bc750275e8e16a588762cef26f36933c6ceb298be93d18d435496` | `_source-data/sun-additions-b/` |

**How the hashes were checked:** each new file's hash was taken twice, once from the server response (pane fetch) and once from the Mac copy, and the two matched.

**C2 deviation:** two pane attempts did not complete. Chad then saved C2 from his own Chrome, and the source re-fetch hash matched. The copies left in Downloads are for close-out cleanup.

**Total new science bytes:** 8,795,646 (C1 + C2 + B2), plus 1,386,459 of documentation.

## 2. A. Radial proton temperature — **feasible with stated conditions**

**What it is:**
- **Source:** SPASE `spase://NASA/NumericalData/ParkerSolarProbe/MAGandPLS/PT1H`, read directly 30 Nov.
- **Origin:** the COHO plasma values come from SPC `PSP_SWP_SPC_L3I`, using "Proton most probable thermal speed, radial component, from 1-dimensional maxwellian Fitting, only good quality". So `protonTemp` is the radial (1-D fit) proton temperature at the spacecraft. It is not the Sun's surface or corona, and not the spacecraft.
- **Rights:** CC0-1.0, the same product and terms as the live Parker charts.
- **Credit:** acknowledge PI N. E. Papitashvili, the data providers and CDAWeb.

**Column mapping, confirmed:**
- HAPI `info?id=PSP_COHO1HR_MERGED_MAG_PLASMA` (read in the pane 16:45:21 UTC) lists 16 parameters in order. Index 15, the last, is `protonTemp`, in "deg K", fill `-1.0E31`.
- The retained CSV has 16 columns, so its last column is `protonTemp`. The retained file is recorded as "COHO, all 15 variables" (`SUN-PARKER-DATA-ASSESSMENT.md`, row S1), i.e. Time plus 15 parameters in HAPI order.

**Coverage, from the retained CSV** (script `reviews/evidence/2026-11-30-sun-additions/a_temperature_check.py`):
- In the 121-row released window (22 Dec 00:00 – 27 Dec 00:00), temperature has 24 non-fill and 97 fill rows.
- The fill is one contiguous run, 22 Dec 13:00 – 26 Dec 13:00 inclusive.
- Non-fill ranges 73,082–385,117 K. The 22 Dec 12:00 row is 182,754 K and 26 Dec 14:00 is 198,392 K.
- Over all 240 rows (20–30 Dec), the temperature fill rows are exactly the speed and density fill rows. So temperature adds no new gap pattern and inherits the existing unexplained 97-row SPC gap.

**Reduction check** (retained SPC L3i response, 20 Dec 00–03 UTC; `A_temperature_reduction_check.csv`):

| Hour (start) | Records (wp / joint) | Mean of per-record m_p·w²/2k | From hour's mean w | COHO |
|---|---|---|---|---|
| 00:00 | 5,058 / 5,058 | +0.118 % | −5.84 % | 384,899 |
| 01:00 | 8,120 / 8,120 | +0.114 % | −5.04 % | 361,005 |
| 02:00 | 8,095 / 8,092 | +0.125 % (wp-only +0.173 %) | −5.08 % | 380,135 |
| 03:00 | 8,109 / 8,109 | +0.121 % | −3.89 % | 361,999 |

What this shows and doesn't:
- COHO's temperature is the start-of-hour mean of per-record temperatures over good-quality records, consistent with how speed and density were reproduced in step 2.
- The joint population (velocity, density and thermal speed all present) fits slightly better than thermal-speed-only at 02:00. This is one hour of evidence, not proof.
- The steady +0.11–0.13 % offset would be explained if COHO used T = 60.5·w² (w in km/s) instead of m_p/2k = 60.574. That is a **hypothesis**: no document read states COHO's constant.
- The COHOWeb data page (read 30 Nov) gives only the format (temperature, "Deg K", F8.0) and coverage (PSP plasma 2018-10-31 to 2026-05-30).
- None of this establishes the archive-wide pipeline.

**Time support.** Temperature uses the same hours and records as speed and density, but its own exposure inside partial hours was **not** sampled. It does not inherit density's ~13-minute sampled support. The partial-hour rule should therefore read the same as for the existing charts, "start-of-hour mean of the good records available", and should claim nothing about exposure.

**Conditions:**
1. Show the **published** `protonTemp` values as they are. No own reduction, no smoothing.
2. Keep the gaps (same rows as speed and density), and attach values to historical hours only.
3. Label it as radial (1-D fit) temperature, not total, and not of the Sun or the spacecraft.
4. State that the K conversion constant is undocumented, and that the reproduction was +0.11–0.13 % on four sampled hours.

**Proposed UI and files:**
- **UI:** a fourth linked chart in the Parker panel, "Radial proton temperature at Parker (K) · SPC · hourly", sharing the hour arc and stop readout. A one-line note: "the protons' radial temperature at the spacecraft — not the Sun's surface or corona".
- **Files:**
  - `parkerdata.js` and its data asset: add the 16th column. The asset is regenerated by `phase1/sunref/build_parker_coho.py` from the same retained CSV, so no new acquisition.
  - `sources.html#sunparkerdata`: one line.
  - REGISTER: an extension of the existing COHO entry.
- **Measured input cost:** 0 new bytes. Output growth is about 121 numbers, likely well under 1 KB. Not built, so not measured.
- `craft.js` and `sunglobe.js` contracts are untouched.

**Acceptance checks for a build:**
- builder `--check` reproduces the 24 values and 97 fills exactly from the retained sha;
- the chart readout at stop 75 and at 22 Dec 12:00 matches the CSV (182,754 K);
- fill hours render as gaps, never zeros or interpolation;
- the label text is present;
- `parker-data-ui` is extended with temperature cases, plus break tests (column shift, fill drawn as zero);
- served-manifest update.

## 3. C. WISPR — **feasible with stated conditions (dated stills only)**

**Route:**
- **NRL is unreachable.** `wispr.nrl.navy.mil` (encounter summary and data pages) does not load from Chad's network in any browser. Its contents were read only through Anthropic's fetcher, which is summary-level, so it counts as discovery and not a direct read.
- **SDAC works.** SPDF's `/pub/data/psp/wispr/00readme.txt` (read directly 30 Nov) points to NASA's Solar Data Analysis Center. SDAC (`vso1.nascom.nasa.gov/data/psp/wispr/`) lists `CAL1, L1, L2, L2b, L3, LW`, and `L3/orbit22/{inner,outer}/` has daily folders 2024-12-19 to 2025-01-04.
- **Volume:** on 24 Dec there are 288 files per camera at about 5-minute cadence, each 3,954,240 B. That is about 1.14 GB per camera per day, so a full encounter is out of scope.
- **Browse media:** NRL's browse PNGs and MP4s are not on SDAC. Per the NRL summary (via fetcher), the encounter movies are 115 MB (L3) and 668 MB (LW), and the PNG zips 1.9–2.1 GB. Mother Earth cannot fetch those from Chad's network anyway.

**What was fetched and seen** (FITS headers read directly from the retained files):
- **C1, inner camera** (`DETECTOR=1`, `OBJECT=InnerFFV`):
  - observed 2024-12-24 11:50:29.843 – 11:51:05.172 (`DATE-AVG` 11:50:47.507);
  - L3, `BUNIT=MSB`, 960×1024 float32;
  - `VERSION=1`, `VERS_CAL=20240215`, `CREATOR wispr_reduce.pro,v 1.75`;
  - spacecraft at `DSUN_OBS` 6.86×10⁹ m (about 9.9 R☉ from Sun centre).
- **C2, outer camera** (`DETECTOR=2`, `OuterFFV`): observed 12:02:19.716 – 12:03:00.166, same processing.
- **History in both:** bias, vignetting, stray-light (outer) and calibration steps, plus "BKG MODEL … WISPR_mk_l2b_V30". So L3 is L2 minus an encounter background model.
- **Test renders** (ours; 1st–99.5th percentile stretch, square-root, FITS row 1 at the bottom):
  - **Inner:** clear streamer structure. PNG 468,095 B; WebP (q82) 45,224 B.
  - **Outer:** a single L3 frame shows mostly faint background with bright linear debris/dust streaks and little obvious structure at this stretch. PNG 808,478 B; WebP 368,854 B.
  - The renders are in the Mac review packet only, not in the repo (rights, below).
- **Orientation** relative to solar north was **not** verified against the WCS (`HPLN-ZPN`/`HPLT-ZPN`). It must be checked before any display.

**Meaning:**
- It shows white light scattered by coronal and solar-wind electrons, seen from beside the Sun, background-subtracted (L3). It is a view from Parker, not a full-Sun texture and not a local plasma reading.
- Per NRL (via fetcher), browse media are for viewing, not quantitative work. Our render is likewise a display processing, so it must be labelled "processed by Mother Earth from L3".

**Timing:** every frame carries `DATE-OBS`/`DATE-END`/`DATE-AVG`. So a still (or clip frames) can be tied to the Parker slider by verified observation time, not playback time. Linking it is possible but is a separate design choice.

**Rights and credit (condition):**
- No WISPR-specific reuse or rehosting statement was read directly.
- The NRL data page (via fetcher only) reportedly has no formal use policy. It asks for credit to PSP (APL-operated) and NRL, and to cite Vourlidas et al. (2016), with Hess et al. (2021) for calibration.
- NASA heliophysics data are generally open. The SPASE records we read state CC0 for "all publicly available NASA Heliophysics data products", but that was read on the COHO record, not a WISPR record.
- **Before any build:** read a WISPR SPASE or SDAC record directly and record the exact credit line.

**Options compared** (sizes are measured for stills, estimated for others):

| Option | Bytes | Rights or route | Verdict |
|---|---|---|---|
| One dated inner-camera still (WebP) | ~45 KB measured (per frame; varies with content) | Derived from SDAC L3; credit to be confirmed | **Recommended (bounded)** |
| Small explicitly processed clip (e.g. 12 inner frames, 1 h) | Input ~47 MB of FITS (12 × 3.95 MB, **not fetched**); output not measured | Same | Not now: needs a separate bounded acquisition go and a clip spec |
| On-demand link to NRL movie | 115 MB (stated), loads nothing for us | Unreachable from Chad's network | Not recommended (a dead link for the owner) |
| Outer camera still | ~369 KB measured | Same | Not recommended from a single L3 frame (little visible structure); would need multi-frame or LW processing |

**Conditions for C:**
1. Inner camera, one or a few dated stills from retained or re-checked SDAC files.
2. Orientation verified from the WCS.
3. Labelled "What Parker saw · WISPR inner camera · L3 (background-subtracted), processed for display by Mother Earth · [UTC time]".
4. Exact credit and rights read directly and recorded.
5. Kept independent of the reference globe; linked to the slider only by `DATE-AVG`.

**Proposed files:**
- a small `assets/sun/wispr/` WebP plus a JSON sidecar (time, camera, level, source file and sha, processing);
- a short panel in `sun.html` (or `parkerdata.js`);
- `sources.html#sunwispr`;
- a REGISTER entry;
- a builder `phase1/sunref/build_wispr_still.py --check` from the retained FITS.

**Acceptance checks:**
- the builder reproduces the WebP from the retained sha;
- the sidecar time equals the FITS `DATE-AVG`;
- an orientation check against the WCS (documented);
- the label and credit are present;
- no network fetch to NRL or SDAC from the page;
- served-manifest update.

## 4. B. IS☉IS — **technically feasible; not recommended for release on present evidence (rights gate)**

**Route and version:**
- UNH's public release (`/data_public/`) loads in the pane, with no toolkit or account needed.
- Release notes (read directly 30 Nov): release 27, 16 Nov 2026, through 2026-09-25, superseding all earlier releases. The R24 notes report EPI-Hi recalibration (Pak et al. 2025) and detector losses in LET2C (2024-04-07) and LET1B (2025-03-22). Those are LET, not HET.
- The anomalies list (a published Google Sheet; the first tab, 8 entries, read directly as CSV) has no December 2024 EPI-Hi entry. ADCSTIM test periods are flagged in-file.

**Chosen series:**
- **File:** EPI-Hi HET hourly, `psp_isois-epihi_l2-het-rates3600`, v27.
- **Variable:** `A_H_Flux`, hydrogen differential flux, HET side A.
- **Direction:** side A looks sunward along the nominal Parker spiral (user guide §2.3).
- **Units:** cm⁻² sr⁻¹ s⁻¹ MeV⁻¹.
- **Energy:** 15 bins over 6.73–90.5 MeV, with bin edges from `H_ENERGY` ± deltas (geometric-mean centres).
- **Companions:** `A_H_Uncertainty` (symmetric, ±), counts `A_H`, `Quality_Flag` (10 categories; 0 = no known issue; 64+ removed or invalid).

**Timing:**
- `Epoch` is the **midpoint** (`VAR_NOTES`: "Epoch is midpoint of integration"), with `Epoch_DELTA` = 1,800 s half-width.
- On 24 Dec, the tags are at HH:30:11.90 and drift by about 0.9 ms per hour. So the hours run about HH:00:12 → HH+1:00:12, which is not COHO's start-of-hour HH:00 → HH+1:00.
- Pairing with the hour arc needs that 12 s offset stated (or matched by interval), not assumed away.
- The same file carries its own position (`HCI_R`, 0.0459–0.0580 AU on 24 Dec).

**Sample (24 Dec 2024, one file):**
- 24 hourly records.
- Quality flags 0 in every category all day.
- Bins 0–2 (6.7–11.3 MeV) and 12–14 (53.8–90.5 MeV) are **fill for the whole day**. The cause is not established. Calibration or dynamic-threshold modes are plausible per the R22 and R24 notes, but that is not confirmed for this day.
- Bins 3–11 (11.3–53.8 MeV) are valid all 24 hours.
- **Lowest valid bin, 11.31–13.45 MeV:**
  - counts 109–1,775 per hour;
  - flux 0.0327–0.533 (median 0.143) cm⁻² sr⁻¹ s⁻¹ MeV⁻¹;
  - relative uncertainty about 3–10 %, equal to 1/√counts (e.g. 981 counts → 3.19 %), as R22 describes (square-root-of-counts);
  - a factor of about 16 variation over the day, peaking 04:30 UTC.
- **Higher bins:** counting precision falls, with a median relative uncertainty of 29 % at 38–45 MeV and 58 % at 45–54 MeV (one zero-count hour).
- **Cross-check:** the side B (anti-sunward) same bin has median 0.141, which is similar.
- Evidence (Mac packet only): `B_isois_AHflux_bin3_20241224.csv` and `B_isois_AHflux_bins3to11_summary.csv`.

**Rights (the gate):**
- **Terms of Use page** (read directly 30 Nov): use "should include" the acknowledgement "Thanks to the Integrated Science Investigation of the Sun (IS☉IS) Science Team (PI: David McComas, Princeton University)" and the McComas et al. (2016) reference.
- **The CDF's own global attribute `Rules_of_use`** asks users to cite McComas et al. (2016), "contact the ISOIS instrument team before publication", and "Please do not distribute this file."
- Mother Earth is Chad's personal control centre, but it is publicly reachable. Whether a derived chart on it counts as "publication" is Chad's call.
- Meeting "contact before publication" would be **provider contact, which this assessment is not authorised to do.**
- Not distributing the file is easy: only derived numbers would be shipped, never the CDF.
- Until Chad decides, B's derived values stay out of the public repo, which is why its CSVs are in the Mac packet only.

**If Chad clears the rights question**, the bounded version would be:
- **Chart:** one historical chart, "Energetic protons (11–13 MeV) · IS☉IS EPI-Hi HET, sunward side · hourly · cm⁻² sr⁻¹ s⁻¹ MeV⁻¹", log scale, with ±1σ whiskers.
- **Data:** the five day files for 22–27 Dec (about 0.86–0.89 MB each, about 4.4 MB more input), reduced to about 121 values plus uncertainties.
- **Wording:** no radiation-danger, forecast or whole-Sun wording; energy band, detector side, units and the midpoint-time convention visible.
- **Data rules:** fill hours as gaps; quality flag ≥ 32 in any category shown as caution, and ≥ 64 dropped.
- **Records:** the acknowledgement and McComas et al. (2016) in `sources.html`.

**Acceptance checks for that build:**
- the builder reproduces the values from retained shas;
- every plotted point traces to a v27 file and record;
- the midpoint offset is handled and shown;
- fill and quality rules are covered by break tests;
- the credit text is present;
- served-manifest update.

## 5. Recommendation and order (bounded)

1. **A first.** No new source and no new rights; same builder and file. Conditions §2.
2. **C second, as one dated inner-camera still** (the clip and outer camera stay out). Conditions §3, mainly the orientation and credit records.
3. **B only after Chad's rights decision.** If he decides contacting the IS☉IS team is wanted, that is a separate authorisation. If he decides Mother Earth's use doesn't need it, record that decision. Either way the chart is bounded as in §4.

Each build gets its own branch, GPT review, Chad's Approve line naming the commit, and a reviewed served manifest. Sky and Tides stay unchanged. The overall Sun close-out stays **held** until Chad chooses.

## 6. Unresolved and carried

- **A:** the K constant is undocumented, so the 60.5 hypothesis is unconfirmed; the archive-wide pipeline is not established; temperature exposure inside partial hours is not sampled; the cause of the 97-row SPC gap is still unknown (carried).
- **C:** NRL is unreachable from Chad's network; SDAC version currency against NRL's "most recent release" is unverified (V1 files, last-modified Sep 2025); orientation is not checked; credit and rights are not read directly; the clip is not tested.
- **B:** the cause of the whole-day fill in bins 0–2 and 12–14 is unknown; the rights gate; the other four days are not fetched; the R24 note that sectored-flux updates are "in preparation" (not used here).
- **Discovery-only reads** (summarising fetcher): NRL encounter 22 summary and data page. Everything else was read directly.
