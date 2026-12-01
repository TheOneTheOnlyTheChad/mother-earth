# Sun additions: three bounded feasibility assessments (A temperature, B IS☉IS, C WISPR)

30 Nov 2026 · Claude · **rev 2** · docs only, for GPT's recheck and Chad's choices. Times are UTC clock readings (SAST = UTC + 2). The brief is `docs/concepts/SUN-OPTIONAL-ADDITIONS-ASSESSMENT-BRIEF-2026-11-30.md` (`f3baa85c…7f4f`), and the governing handover is GPT's `reviews/2026-11-30-sun-additions-next-thread-handover-gpt.md` (`57848b24…4d8c`). Both are unchanged.

**Rev 2** answers GPT's review `reviews/2026-11-30-sun-additions-assessment-review-gpt.md` (filed unchanged, `6effdffe…29de`). Chad agreed: A first, then one WISPR still; IS☉IS needs clarification first; go for the bounded revisions and remaining checks, then an A/C implementation brief; no production approval.

| GPT item | Answered in |
|---|---|
| A1 | §2: softened averaging and same-record claims; the 60.5 constant kept unconfirmed; partial-hour support unverified |
| C1 | §3: full L3 processing history from the FITS header |
| C2 | §3: orientation measured from the WCS; release-version status; rights and credit from NASA's product record |
| B1 | §4: rights path revised (no self-declared route) |
| B2 | §4: interval, file count and time contract reconciled |
| B3 | §4: category-aware quality rule |
| B4 | §4: band label and uncertainty wording corrected |

The A/C implementation brief is the separate doc `docs/concepts/SUN-ADDITIONS-AC-IMPLEMENTATION-BRIEF.md`.

**Bottom line:**

| | Finding | One line |
|---|---|---|
| **A** radial proton temperature | **Feasible** (GPT: PASS) | The published COHO `protonTemp` is in the CSV we already hold, with its fill pattern confirmed. Four sampled hours are consistent with averaging per-record radial temperatures. It adds a fourth chart from the same file; no new source. |
| **C** WISPR, one dated inner-camera still | **Feasible** (GPT: PASS for one still) | Orientation is measured. Rights are public US government work (NASA record). One gate stays open: whether the SDAC file is the current release, checked against NRL's release folder. |
| **B** IS☉IS energetic protons | **Technically feasible for the sampled day; release scope revised; use question open** | The file asks users to contact the team before publication and not to distribute the file. B stays private and unbuilt until Chad decides about an enquiry. |

**Order:** A, then C (one still), then B after Chad's decision. A and C do not wait for B.

Nothing was built, merged or deployed. There was no hub change, no bulk acquisition, no spending and no provider contact. The released manifest `reviews/evidence/2026-11-30-sun-ref-manifest.json` is unchanged. Rev 2 acquired no new science files.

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

## 2. A. Radial proton temperature — **feasible** (GPT: PASS)

**What it is:**
- **Source:** SPASE `spase://NASA/NumericalData/ParkerSolarProbe/MAGandPLS/PT1H`, read directly 30 Nov.
- **Origin:** the COHO plasma values come from SPC `PSP_SWP_SPC_L3I`, using "Proton most probable thermal speed, radial component, from 1-dimensional maxwellian Fitting, only good quality". So `protonTemp` is the published hourly radial proton temperature from the SPC 1-D fit, at the spacecraft. It is not the Sun's surface or corona, and not the spacecraft.
- **Rights:** CC0-1.0, the same product and terms as the live Parker charts.
- **Credit:** acknowledge PI N. E. Papitashvili, the data providers and CDAWeb.

**Column mapping:**
- HAPI `info?id=PSP_COHO1HR_MERGED_MAG_PLASMA` (read in the pane 16:45:21 UTC) lists 16 parameters in order. Index 15, the last, is `protonTemp`, in "deg K", fill `-1.0E31`.
- The retained CSV is recorded as "COHO, all 15 variables" (`SUN-PARKER-DATA-ASSESSMENT.md`, row S1). That is Time plus 15 parameters, so its 16th column is `protonTemp`.
- Before a build, this parameter-order evidence is to be retained as a file (`hapi_info_PSP_COHO1HR.json`, re-read under the build go) and the builder keeps its input-hash check.

**Coverage, from the retained CSV** (`reviews/evidence/2026-11-30-sun-additions/a_temperature_check.py`; GPT recomputed independently):
- In the 121-row released window, temperature has 24 valid and 97 fill rows.
- The fill is one contiguous run, 22 Dec 13:00 – 26 Dec 13:00 UTC inclusive.
- Valid values range 73,082–385,117 K. The 22 Dec 12:00 row is 182,754 K and 26 Dec 14:00 is 198,392 K.
- Over all 240 rows, the temperature fill rows are exactly the speed and density fill rows. It inherits the unexplained 97-row SPC gap (carried).

**How the published values relate to SPC** (four retained hours, 20 Dec 00–03 UTC; `A_temperature_reduction_check.csv`):
- Averaging per-record m_p·w²/2k comes out +0.118, +0.114, +0.125 and +0.121 % against COHO.
- Converting the hour's mean thermal speed comes out 3.9–5.8 % low.
- **The four sampled hours are consistent with averaging per-record radial temperatures over available good-quality records. The precise conversion constant and record-selection rule were not established.**
- The joint-population comparison (velocity, density and thermal speed all present) is one piece of evidence, not proof of the rule used everywhere.
- A rounded coefficient (60.5 against m_p/2k = 60.574 for w in km/s) would produce an offset of this size. That is **unconfirmed**: no document read states COHO's constant, and it is not presented as the established or likely cause.

**Time support.** Whether temperature uses exactly the same records as speed and density within each hour was **not** established, and its exposure inside partial hours was **not** sampled. The page must not give temperature density's ~13-minute measured support. The chart's partial-hour wording stays "published hourly value; partial-hour support not verified".

**For the page:** use the published values as they are, with gaps kept and historical hours only. Label: "Radial proton temperature at Parker (K) · SPC 1-D fit · hourly (published)". The derivation comparison goes in Sources and research only, not in the chart label.

**Proposed UI, files and checks:** see the A/C implementation brief.

## 3. C. WISPR — **feasible for one dated inner-camera still** (GPT: PASS for one still)

**Route:**
- **NRL:** `wispr.nrl.navy.mil` does not load from Chad's network (pane, extension, his own Chrome). GPT could read it with its own web tool, which says nothing about Chad's browsers.
- **SDAC:** SPDF's `/pub/data/psp/wispr/00readme.txt` (read directly) points to NASA's Solar Data Analysis Center. The retained files came from SDAC (`vso1.nascom.nasa.gov/data/psp/wispr/L3/orbit22/…`).
- **Volume:** 288 files per camera on 24 Dec, about 5-minute cadence, 3,954,240 B each. A full encounter is out of scope.
- **Chosen asset:** the retained inner-camera file C1, `psp_L3_wispr_20241224T115014_V1_1211.fits` (`c076f062…2794`). The outer still (C2) is not proposed: it shows little structure at our stretch from one frame. That is no claim about the outer camera in general.

**C1. Processing provenance** (FITS header of C1, read directly; the whole HISTORY):
- **Pipeline:** `make_wispr_hdr.pro v1.63`; FSW version 932; `wispr_reduce.pro v1.75`; `wispr_readrawsci.pro v1.17`; `get_wispr_pointing.pro v1.34`; `wispr_correction.pro v1.13`.
- **Calibration steps:**
  - image divided by 4 for binning;
  - exposure normalised to 1 s;
  - calibration factor 2.65e-13 applied;
  - vignetting `WISPR_FredVignettingFitted_inner_20180809_01.fits`;
  - bias offset 1532 subtracted;
  - image resized (`shi_putin_array.pro v1.8`).
- **Background:** model stage 1 by `WISPR_mk_l2b_V30.pro` revision 3.0.
- **L3 steps:**
  - **L3 file processed with `WISPR_mk_L3.pro 3.0`**;
  - **Grand Minimum Model (0.10 percentile) created from orbits 020, 021 and 022**;
  - **image brightness corrected by (S/C distance)^2.3, normalised at 0.200 AU**;
  - **remnant bias correction applied**.
- **Header keys:** `LEVEL=L3`, `BUNIT=MSB`, `VERSION=1`, `VERS_CAL=20240215`; `NSUMEXP=5`; 960×1024 float32.
- **Times:** `DATE-OBS` 2024-12-24 11:50:29.843, `DATE-AVG` 11:50:47.507, `DATE-END` 11:51:05.172 UTC.
- **Recording:** all of this goes into the still's source sidecar and the research record, kept separate from Mother Earth's display stretch (1st–99.5th percentile, square root).
- **Page wording:** "processed, background-subtracted white-light image". No untouched-brightness, local-plasma or temperature wording, and no pixel-brightness readout.

**C2.1. Orientation, measured** (astropy 8.0.3 WCS from C1's header: `HPLN-ZPN`/`HPLT-ZPN`, PC matrix, PV2_0–5):
- **Rendered image:** our render flips the FITS array vertically, so FITS row 1 is at the bottom and screen-up is +FITS y.
- **Solar north:** at the image centre (HPLN 31.59°, HPLT −5.83°), a step toward +HPLT (projected solar north) moves (−2.00, +11.78) FITS pixels. So north points **9.6° anticlockwise from screen-up**.
- **Not mirrored:** a step toward +HPLN moves (+11.71, +1.97) pixels, so west is to screen-right and the image is not mirrored.
- **Sun centre:** HPLN = HPLT = 0 maps to FITS pixel (−448.6, 508.6), about 449 px off the left edge at mid-height. That matches where the streamers converge.
- **Corners** (HPLN, HPLT in degrees): bottom-left (9.37, −21.01), bottom-right (47.80, −27.51), top-left (16.86, 16.00), top-right (52.76, 10.24).
- **Rule for the build:** either rotate 9.6° clockwise so solar north is up, or keep the frame and draw a north arrow. The brief proposes the arrow (no resampling). "Up" is to be stated in the caption.

**C2.2. Release version — open gate:**
- **What is established:**
  - The SDAC file is `VERSION=1`, `VERS_CAL=20240215`, last-modified (HTTP) 8 Sep 2025.
  - NASA's WISPR L3 product record (data.gov, DOI 10.48322/4hzk-mn18, "Dataset Last Updated" 17 Nov 2026, read directly) names NRL's `https://wispr.nrl.navy.mil/data/rel/fits/L3/` as the access route, not SDAC.
  - NRL's data page (read only via the summarising fetcher, so discovery level) says data in different orbits may carry different version numbers despite the same calibration procedure. It also quotes `VERS_CAL=20200915` as the most current revision. Per GPT, that older statement does not by itself invalidate this file's newer value, and we do not downgrade.
- **Not established:** whether NRL's release folder holds this same file (name and bytes) or a newer one. The fetch of NRL's `orbit22/inner/20241224/` listing needed an approval that went unanswered, so it was not retried.
- **To close the gate**, either:
  - (a) GPT reads NRL's listing for that folder directly, or
  - (b) Chad approves the one-off listing read.
  
  If the names and sizes match, the gate closes. If NRL holds a newer file, it is swapped in under a fresh checkpoint.

**C2.3. Rights and credit (direct evidence):**
- **NASA's product record** (data.gov raw harvest for "Parker Solar Probe, WISPR Level 3 Data", read directly): `license` https://www.usa.gov/government-works, `accessLevel` public, publisher NRL, identifier DOI 10.48322/4hzk-mn18. This is the data's licence route; COHO's rights entry is not borrowed.
- **The record's SPASE link** (`hpde.io/NASA/…/WISPR/FITS/Level3/PT30m`) now resolves to a parked domain-sale page (read 30 Nov). It is not used as evidence.
- **NRL acknowledgements** (via GPT's direct read and our discovery fetch):
  - mission credit to PSP (APL-built and operated) and NRL for WISPR;
  - the journal reference Vourlidas et al. (2016), *Space Sci. Rev.* 204, 88–130, doi:10.1007/s11214-014-0114-y;
  - Hess et al. (2021) for the calibration, doi:10.1007/s11207-021-01847-9 (also linked from NASA's record).
- **Proposed credit on the still:** "NASA/NRL/JHUAPL · display processing: Mother Earth". Sources carry the product (DOI), instrument (Vourlidas 2016) and calibration (Hess 2021) references.
- **Basis:** NASA's licence route plus NRL's acknowledgement guidance. The NRL movie compilers' credit is not copied, because this is a different derivative.

**Timing:**
- **Initial design:** a fixed dated panel showing `DATE-AVG` 2024-12-24 11:50:47.507 UTC, with start and end in the sidecar. It does **not** follow the hourly selector, and is not relabelled as a COHO hour.
- **Later option:** linking it to the selector would need its own reviewed rule. One possibility: show "nearest WISPR frame" only for the hour containing `DATE-AVG`, with Parker's position at that hour taken from the existing historical trajectory, and say so.

**Sizes (measured):** C1 WebP (q82) 45,224 B; PNG 468,095 B. These are sample costs, not a promise for other frames.

## 4. B. IS☉IS — **technically feasible for the sampled day; release scope revised; use question open**

**Route, version, product:** as rev 1.
- Release 27 (16 Nov 2026), EPI-Hi HET hourly `psp_isois-epihi_l2-het-rates3600` v27.
- `A_H_Flux` is hydrogen differential flux from HET side A, which looks sunward along the nominal Parker spiral (user guide §2.3).
- Units cm⁻² sr⁻¹ s⁻¹ MeV⁻¹; `Epoch` is the midpoint, with `Epoch_DELTA` 1,800 s.
- Sample: 24 Dec 2024, `798fb161…5496`.
- The checked flux fill pattern stands: bins 3–11 are valid at all 24 epochs, and bins 0–2 and 12–14 are fill all day (cause not established). GPT independently read the CDF and matched the bin-3 values exactly.
- Zero quality flags mean no flagged issue in this sample. They are not proof of complete coverage or of freedom from calibration uncertainty.

**B1. Use instructions (revised):**
- **What the provider says:**
  - The CDF's `Rules_of_use`: "contact the ISOIS instrument team before publication" and "Please do not distribute this file."
  - The Terms of Use page asks for the acknowledgement "Thanks to the Integrated Science Investigation of the Sun (IS☉IS) Science Team (PI: David McComas, Princeton University)" and McComas et al. (2016).
  - NASA's product record for this exact product (data.gov raw harvest, DOI 10.48322/ahkk-d044, read directly) gives `license` https://www.usa.gov/government-works and `accessLevel` public. It refers users to the IS☉IS user guide and names Colin Joyce as the contact for questions about use.
- **What these settle:**
  - Keeping the raw CDF out of the public repo meets "do not distribute this file" for the file itself.
  - The file instruction names the file. It is not a demonstrated blanket ban on derived charts.
  - Whether a small derived JSON and a chart on a publicly reachable Mother Earth page count as "publication", and what credit applies, is not settled by these records.
- **Rev 1's route of Chad declaring personal use and proceeding is withdrawn.** Calling Mother Earth personal does not settle the provider's intended meaning.
- **Practical next step, if Chad wants B:** a short enquiry or notification to the IS☉IS team about that exact use (one hourly flux chart from v27 HET data, small derived JSON, credit text). It is drafted for Chad to send himself, and only on his separate go, since provider contact is not authorised now.
- **"Contact before publication"** is a contact request, not automatically a requirement to wait for a permission letter. What Chad elects to wait for is his choice, recorded when made.
- **Until then:** B stays private and unbuilt, and its derived CSVs stay in the Mac packet only.

**B2. Interval, files and time contract (reconciled):**
- **The released Parker window** is the COHO hours 22 Dec 00:00 → 27 Dec 00:00 UTC (121 start-of-hour stamps).
- **IS☉IS records** have midpoints at HH:30:11.90 (24 Dec: 00:30:11.901640 → 23:30:11.922738), each covering ±1,800 s. On 24 Dec that is about HH:00:12 → HH+1:00:12.
- **Proposed interval:** whole IS☉IS records whose intervals lie within 22 Dec 00:00:12 → 27 Dec 00:00:12. That is the five days **22–26 Dec inclusive: 120 nominal hourly records** (not 121).
- **Files:**
  - 24 Dec is retained, so **four more daily files** (22, 23, 25, 26 Dec) are needed.
  - At the listed sizes (873K, 870K, 863K, 862K, in KiB) that is about **3.55 MB** of new input.
  - 27 Dec is not fetched. Including it would add a file and change the endpoint contract.
- **Time handling:**
  - The chart uses IS☉IS's own time axis (interval midpoints), drawn as hour-wide bars.
  - **No 121st value is invented, and epochs are not shifted to round hours.**
  - The hour arc's selected COHO hour H (start-of-hour) is shown against the IS☉IS record whose interval covers most of [H, H+1h), here the one centred at H+0:30:12. The readout states that record's own midpoint time.
  - At the window's last COHO stamp (27 Dec 00:00), no IS☉IS record is shown: "no IS☉IS record in this window", not a gap fill.
  - ~~Position for that record is the existing historical trajectory at its midpoint (interpolated as Parker's track already is).~~ **Corrected after GPT's rev 2 recheck (B5):** `craft.js` selects exact samples only and never interpolates. The record is shown against the COHO hour's existing arc, and its own midpoint and offset are stated; no new position is computed (see `docs/concepts/SUN-ADDITIONS-B-PRIVATE-BUILD-PROPOSAL.md` §4). The file's own `HCI_R` is a cross-check (0.0459–0.0580 AU on 24 Dec), not a replacement. The trajectory is not extended.

**B3. Quality rule (category-aware; replaces rev 1's blanket rule):**
- **The four used categories** (`Quality_Flag_LABL`): 0 Warmup, 1 Livetime, 2 Pitch angle or pointing, 3 Testing periods. Indices 4–9 are unused and ignored.
- **Severity bands** (user guide §3.2, printed p. 67):
  - Low 1–31: informational;
  - Medium 32–63: caution, contact the team;
  - High 64–95: not scientifically useful, removed from public release;
  - Severe 96–127: invalid, fluxes not calculated.
- **Relevant to unsectored `A_H_Flux`:**
  - **0 Warmup:** high-voltage ramp-up 110 (Severe) affects all counts and fluxes. Relevant.
  - **1 Livetime:** partial processing 45 and not calculated 55 (Medium) affect EPI-Hi rates and fluxes. Relevant.
  - **3 Testing:** ADC Stim 119 (Severe) affects all EPI-Hi rates and fluxes. Relevant.
  - **2 Pitch angle or pointing:** documented value 80 marks pitch angles as not suitable. That concerns pitch-angle variables, not unsectored flux, so it is not applied to `A_H_Flux`.
- **Display policy (Mother Earth's own, labelled as such):**
  - Fill flux is always a gap.
  - In categories 0, 1 or 3: 1–31 shown normally with the flag in the readout; 32–63 shown with a "caution (team flag)" marker; ≥ 64 is a gap even if a value were present (provider removes or doesn't compute these).
  - Category 2 is ignored for this variable.
  - All flags are preserved in the derived JSON.
- **Each future file** is checked individually under this rule, with no filling or interpolation. The all-zero 24 Dec sample cannot validate behaviour on other days.

**B4. Band and uncertainty wording (corrected):**
- **Band:** bin 3, exact edges **11.3137–13.4544 MeV** (centre 12.3377, geometric mean), kept in the sidecar. Label "**11.3–13.5 MeV**".
- **Uncertainty:**
  - The published values are symmetric (`A_H_Uncertainty_Plus` = `_Minus` on all 24 records) and equal 1/√counts to within 4e-9.
  - Relative published statistical uncertainty on 24 Dec: **2.37–9.58 %, median 4.59 %** (recomputed; matches GPT).
  - These are counting-statistical uncertainties, not total measurement accuracy. Rev 1's "about 3 % precision" summary is withdrawn.
  - Whiskers show the published ± values, labelled "counting uncertainty (published)".
- **Log axis:**
  - Zero or nonpositive valid flux (a valid zero-count hour) is drawn as a marker at the axis floor labelled "0 counts". It is never treated as an archive gap.
  - Fill stays a gap.
  - All 24 sample values are positive (minimum 109 counts).

**What B would be, once the use question is resolved** (unchanged in spirit, corrected in detail):
- one historical chart, "Energetic protons 11.3–13.5 MeV · IS☉IS EPI-Hi HET side A (sunward) · hourly (interval midpoints) · cm⁻² sr⁻¹ s⁻¹ MeV⁻¹", log scale;
- built from 5 retained files (120 records);
- the category-aware rule above;
- the credit above;
- no radiation-danger, forecast or whole-Sun wording.

## 5. Recommendation and order

1. **A:** build as the published-temperature fourth chart.
2. **C:** build one retained inner-camera still as a fixed dated panel, after gate C2.2 closes.
3. **B:** private and unbuilt until Chad decides whether to send the enquiry (§4 B1).

A and C go ahead independently of B. Each build gets its own reviewed candidate (one branch with separable commits, or separate branches), GPT review, Chad's Approve line naming the commit, and a reviewed served manifest. Sky, Tides and the hub stay unchanged. The overall Sun close-out stays **held**.

## 6. Unresolved and carried

- **A:**
  - the K constant and the record-selection rule are not established;
  - partial-hour support is not verified;
  - the cause of the 97-row SPC gap is unknown (carried).
- **C:**
  - SDAC versus NRL release currency (gate C2.2);
  - NRL is unreachable from Chad's network;
  - the NASA record's SPASE link is dead;
  - the clip and the outer camera are not assessed further.
- **B:**
  - the use question (B1);
  - the cause of the all-day fill in bins 0–2 and 12–14;
  - four daily files not fetched;
  - other days' flags unknown;
  - sectored-flux recalibration "in preparation" (R24; sectored data not used).
- **Discovery-only reads** (summarising fetcher): NRL's Encounter 22 summary and data page.
- **Carried release limits** (release record §4) are unchanged. This assessment adds no real-phone, Safari, screen-reader or hardware-GPU verification.
