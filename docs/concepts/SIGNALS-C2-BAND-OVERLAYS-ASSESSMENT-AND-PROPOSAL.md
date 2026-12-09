# SIGNALS C2, §2 band overlays ("where real instrument bands sample the spectra"): assessment and bounded proposal (rev 2.1: GPT PASS; Chad's decisions D1–D12 accepted; preview go)

9 Dec 2026 · Claude · **docs only**. Rev 1 written 14:27 SAST (clock reading; 12:27 UTC); **rev 2 written 14:55 SAST (12:55 UTC)**, answering GPT's review of rev 1 (`reviews/2026-12-09-signals-c2-assessment-review-gpt.md`, filed unchanged, sha256 `8424617e…8005`; evidence zip `42b49299…9dbe`): feasibility and direction PASS, revise R1 (loading and failure contract) and R2 (complete budgets), clarifications C1–C3. Changes are listed in §13. **Rev 2.1 (15:13 SAST, 13:13 UTC):** GPT's focused recheck of rev 2 PASS (`reviews/2026-12-09-signals-c2-assessment-rev2-recheck-gpt.md`, filed unchanged, sha256 `5dbf1f7a…c629`; evidence zip `c859f20a…46b8`), with two wording edits applied here and one table note carried into the preview.

**Chad's decisions and go (9 Dec 2026, verbatim):** "Accept C2 rev 2's recommended D1–D12 choices, including D3(b) and D8 B1: overlay code ≤9,000 B, data ≤9,000 B, first-use increment ≤18,000 B, cumulative ≤63,000 B, HTML growth ≤3,000 B and a 15-second deadline; existing §2 caps remain. Go: bounded branch preview from current main. File GPT's recheck unchanged, apply its wording corrections and carry the table clarification into the preview. Return the exact candidate for GPT review. No acquisition, contact, merge or deployment."

From main `e4e3e7574dbf0aea3fd8a1f90264a06159c49a69`, branch `signals-c2-assess`.

Chad's go (9 Dec 2026, verbatim): "Go: C2 spectral band overlays — bounded docs-only assessment from current main `e4e3e75`. Read the released §1/§2 assessments and inspect the retained USGS inputs. Verify the exact three Beckman samples, band definitions, response provenance/version, missing values and reuse terms. Propose the interaction and focused acceptance checks. Clearly distinguish band-convolved values from point samples, FWHM boxes from full response functions, and Landsat 8 OLI responses from our Landsat 9 OLI-2 scene. Preserve measured gaps and make no scene-material identification claim. Prepare the assessment for GPT review, with unresolved decisions stated plainly. No implementation, new data acquisition, provider contact, production change or broad test run. Reuse unchanged evidence with attribution."

**Nothing was built, downloaded, contacted, merged or deployed.** No served file changed (the S12 manifest `6c6197ec…5643` stays in force). The only inputs are the files retained on the Mac since 4 Dec (§2 below). Evidence: `reviews/evidence/2026-12-09-signals-c2-assessment/`.

## 0. Bottom line

- **Feasible from retained data, with no download.** The retained USGS Landsat 8 archive holds everything C2 needs for the three released samples: USGS's band values and band error bars, the seven OLI response functions on a 0.001 µm grid, and USGS's band-centre and FWHM files. The bytes match the 4 Dec hashes (48 members and 6 top-level files).
- **The three samples are exactly the released ones**, by record number and title: Kaolinite CM9 BECKb (splib07a record 5976), Hematite GDS27 BECKa (4865), Lawn grass GDS91 green BECKa (21373). In the Landsat 8 archive they are records 1841, 1521 and 6927; in the Sentinel-2 archive 1891, 1571 and 6977.
- **Provenance of the responses:** USGS says the OLI responses came from the spectral libraries shipped with ENVI 5.3, and that they were compared with the pre-launch responses (Barsi and others, 2014) and found identical. **They are Landsat 8 OLI's. They are not Landsat 9 OLI-2's**, and the §1 scene is OLI-2. No OLI-2 responses are retained, and none are proposed here.
- **Four distinctions the page must keep, each measured here:**
  1. **Band value ≠ curve value at the centre.** Kaolinite, OLI band 7: band value 0.40712; spectrum at the nominal centre 0.30127.
  2. **Half-maximum interval (FWHM) ≠ full response.** Between 2.2 % and 8.3 % of each OLI band's response lies outside its measured half-maximum interval (2.9–8.4 % outside the nominal box, centre ± FWHM/2).
  3. **The interval ≠ §1's printed band ranges.** §1 prints NASA's rounded ranges; the measured half-maximum crossings differ from them by up to 0.0049 µm.
  4. **Band value ≠ a measured point.** The band values are **USGS response-weighted resamplings of laboratory reflectance**, computed by USGS from its cubic-spline-oversampled spectrum (splib07b), not from the plotted channels (splib07a). They are not satellite measurements.
- **One gap case:** under kaolinite OLI band 5, USGS publishes 0.79111 (rounded from 0.79111445) although 4.65 % of that band's response falls outside the supported native runs, across 0.828–0.851 µm, a stretch that contains the deleted channels at 0.835–0.843 µm. §2's accepted rule withholds such a value; this proposal keeps that rule.
- **The live graph is too narrow on phones for boxes alone.** At a 320 px screen, five of the seven boxes are under 6 px wide, and B1 and B2 centres are 3.8 px apart. **Proposal:** draw true-scale half-maximum intervals on the main graph, plus a **band detail panel** for the selected band. The panel zooms to the band's response and shows the response curve, the half-maximum interval, USGS's supplied centre as a separate tick, each sample's measured channels, the band value as a bar across the interval, and the centre estimate.
- **Loading and size (rev 2):** the overlay code and data load **only on the first switch to OLI**, as a separate SRI-pinned module plus one pinned data file. They follow the released §2 contract: capped read, hash before parse, exact schema, one 15 s deadline, generation ownership, and terminal integrity/schema failures (§7.2). This keeps §2's accepted module (18,500 B) and first-open (45,000 B) caps untouched. New caps for the first OLI use are for Chad to accept (§7.3, D8).
- **Recommended scope:** Landsat 8 OLI only (7 bands), off by default, inside §2. Sentinel-2A stays deferred (D1). §1 and the shared overview stay unchanged.
- **Twelve decisions are open** (§9). Recommendations are marked, and none is assumed. Rev 2 changes the D3 recommendation to measured half-maximum crossings (GPT's C1) and rewrites D8 as a complete budget choice (R2).

## 1. What was done, by evidence level

| Level | What |
|---|---|
| Read | §2 assessment rev 2.1 (§2–§8) and release record; §1 assessment rev 2.3 (§6.1 band table) and release record; completion plan rev 1.22 C2; DS 1035 (File Names section and references, from the retained PDF); both retained XML metadata files (`accconst`, `useconst`, `distliab`, the s07LSAT8/s07SNTL2 paragraphs); live `signals-spectral.js` (graph geometry) and the §1 and overview markup in `signals.html` |
| Verified bytes | On the Mac: the 6 top-level files and the 48 extracted members against their 4 Dec SHA256SUMS (6/6, 48/48). In the workspace: the same, after staging; each of the 48 members re-extracted from its zip and matched by sha256 |
| Reused unchanged (attributed) | §2 band-integration method and results: `assess_spectral_rev2.py` / `results-rev2.json` (Claude, 4 Dec; GPT's recheck PASS of rev 2.1). **Re-run unchanged on 9 Dec on the same members: identical method, controls, sample results and byte counts** (`rev2-rerun-check.json`). GPT's 4 Dec verification of the 54 hashes and 48 member identities is reused, not repeated |
| New measurements | `assess_c2.py` → `results.json`: response shape, half-maximum crossings, centroid, out-of-box share, box against NASA ranges, USGS values and error bars, centre values (no interpolation across gaps), one error-bar hypothesis test; plus box widths in pixels. Rev 2: `measure_candidate_rev2.py` writes a **complete** candidate data file and draft static table (evidence only, not served) and measures them (§7.1) |
| Not done | Any page or module code; any test run of the site; any download, account or contact; any Landsat 9 OLI-2 response; any newer ESA Sentinel-2 response version |

## 2. Retained inputs (Mac `_source-data/signals-spectral/`, unchanged since 4 Dec)

| File | Bytes | sha256 (first 8) | Used for C2 |
|---|---|---|---|
| `ASCIIdata_splib07b_rsLandsat8.zip` | 1,366,336 | `638b66a3` | **yes**: band values, error bars, responses, centres, FWHM |
| `ASCIIdata_splib07b_rsSentinel2.zip` | 1,456,919 | `6fb23fce` | assessed only (D1) |
| `ASCIIdata_splib07a.zip` | 21,812,828 | `d2326457` | the released native spectra (centre values, gap positions) |
| `ds1035.pdf` | 4,684,529 | `ca2d25a0` | provenance text |
| `ASCIIdata.xml`, `USGS_Spectral_Library_Version_7_Data.xml` | 41,159; 66,785 | `73f129f8`; `18bb5360` | use constraints (their MD5 differs from ScienceBase's listing, as recorded on 4 Dec; not claimed to match the publisher's pins) |

Members used from the Landsat 8 archive: the three sample files and their error-bar files; `S07LSAT8_Wavelengths_Landsat8_(7_bands)_microns.txt` (record 68, centres); `S07LSAT8_Bandpass_(FWHM)_Landsat8_(7_bands)_um.txt` (record 69) and `…_nm.txt` (record 70, which equals record 69 to 2×10⁻⁹ µm); `S07LSAT8_Wavelengths_Landsat8oli_SpecRespFunction.txt` (record 19, the response grid); `S07LSAT8_SRF_Band_1…7_*.txt` (records 25, 31, 37, 43, 49, 55, 61, one per band). Copies of both SHA256SUMS files are in the evidence folder.

## 3. Sample identities (exact, from the files)

| Sample | Native (splib07a) | Landsat 8 file | Sentinel-2 file | Purity |
|---|---|---|---|---|
| Kaolinite CM9 | record 5976, `Kaolinite CM9 BECKb AREF` | record 1841; error bars 1842 | record 1891; 1892 | b |
| Hematite GDS27 | record 4865, `Hematite GDS27 BECKa AREF` | record 1521; 1522 | record 1571; 1572 | a |
| Lawn grass GDS91 green | record 21373, `Lawn_Grass GDS91 green BECKa AREF` | record 6927; 6928 | record 6977; 6978 | a |

The titles match the live §2 table character for character, apart from padding spaces. Every band file has one header line and then one value per band: 7 for Landsat 8, 13 for Sentinel-2. **No band value or band error bar is a deleted marker** (−1.23×10³⁴): 0 of 21 for Landsat 8 and 0 of 39 for Sentinel-2. USGS therefore publishes a number even where the native spectrum has a gap under the band (§5.3).

## 4. Response provenance and version

- **DS 1035, s07LSAT8** (read in the retained PDF; the ASCII XML repeats it): "spectra resampled to response functions of Landsat-8's OLI sensor", whose response functions "came from spectral libraries included as part of the ENVI 5.3 software release. The ENVI data were compared to values of the pre-launch sensor response functions (Barsi and others, 2014; spreadsheet with values was accessed December 27, 2016 …) and found to be identical."
- **Reference:** Barsi, J.A., Lee, K., Kvaran, G., Markham, B.L., and Pedelty, J.A., 2014, The spectral response of the Landsat-8 Operational Land Imager: Remote Sensing, v. 6, no. 10, p. 10232–10251.
- **Proposed label:** "Landsat 8 OLI, pre-launch spectral responses (Barsi and others, 2014), as supplied with USGS Spectral Library Version 7". USGS's own words keep the ENVI 5.3 detail.
- **Version facts not established:**
  - which file version of the NASA spreadsheet was compared;
  - whether any post-launch OLI response update exists that differs (not searched; this is docs-only from retained files).
- **Sentinel-2:** "response functions … came from the European Space Agency (ESA, 2015)". The cited document is titled for Sentinel-2A. Later ESA versions and Sentinel-2B/C are not represented (as recorded on 4 Dec).
- **Landsat 9 OLI-2:** not in the release, not retained, not compared. **No statement about how close OLI-2's responses are to OLI's is made or proposed.** Showing OLI-2 responses would need NASA's OLI-2 response data acquired and verified as its own announced step (D12).

## 5. What the files mean (measured)

### 5.1 The OLI response functions (`results.json` → `oli`)

- **Grid:** 1,941 nodes, 0.420–2.360 µm, step 0.001 µm (±10⁻⁷ from float printing), strictly increasing. Every response has the same length. The whole grid lies inside §2's 0.25–3.0 µm axis.
- **Peak-normalised:** each band's maximum is exactly 1.0.
- **Small negative values** on the edges of bands 2–7 (1 to 11 nodes per band, at most −0.00049, at most 0.01 % of a band's integral). These are the published numbers. A display would clip them at 0 when drawing and say so; band-value arithmetic (§2's method) keeps them.
- **One lobe each:** every OLI response has a single region above half maximum.

| OLI band | USGS centre (µm) | USGS FWHM (µm) | Nominal box = centre ± FWHM/2 (µm) | Measured half-max crossings (µm) | Positive response (µm) | Response outside nominal box | NASA range in §1 (µm) | Nominal box − NASA (µm) |
|---|---|---|---|---|---|---|---|---|
| 1 Coastal aerosol | 0.44299 | 0.01596 | 0.4350–0.4510 | 0.4349–0.4509 | 0.427–0.459 | 8.0 % | 0.43–0.45 (not shown in §1's views) | +0.0050 / +0.0010 |
| 2 Blue | 0.48326 | 0.06007 | 0.4532–0.5133 | 0.4520–0.5121 | 0.436–0.527 | 2.9 % | 0.45–0.51 | +0.0032 / +0.0033 |
| 3 Green | 0.56136 | 0.05738 | 0.5327–0.5901 | 0.5328–0.5901 | 0.513–0.600 | 3.4 % | 0.53–0.59 | +0.0027 / +0.0001 |
| 4 Red | 0.65470 | 0.03749 | 0.6360–0.6734 | 0.6359–0.6734 | 0.626–0.682 | 3.8 % | 0.64–0.67 | −0.0040 / +0.0034 |
| 5 NIR | 0.86447 | 0.02819 | 0.8504–0.8786 | 0.8505–0.8787 | 0.830–0.896 | 7.6 % | 0.85–0.88 | +0.0004 / −0.0014 |
| 6 SWIR-1 | 1.60958 | 0.08466 | 1.5672–1.6519 | 1.5665–1.6512 | 1.516–1.696 | 8.4 % | 1.57–1.65 | −0.0028 / +0.0019 |
| 7 SWIR-2 | 2.20203 | 0.18672 | 2.1087–2.2954 | 2.1073–2.2941 | 2.038–2.350 | 4.9 % | 2.11–2.29 | −0.0013 / +0.0054 |

Findings:
- **USGS's FWHM file equals the half-maximum width of the shipped response** (largest difference 1.8×10⁻⁸ µm, linear interpolation between nodes).
- **USGS's centre is neither exactly the half-maximum midpoint nor the response-weighted centroid.**
  - It differs from the midpoint by up to 0.0013 µm (band 7) and from the centroid by up to 0.0008 µm.
  - USGS does not say how the centre was defined.
  - So a **nominal box** drawn as "USGS centre ± FWHM/2" is **not** the half-maximum interval of the plotted response; it sits up to 0.0013 µm off the measured crossings. On the main graph that is under half a pixel at 1000 px. **In the zoomed detail panel it shows:** band 2 is offset 0.0012 µm, about 2.6 px in a 240 px panel spanning the positive response plus 10 % each side (GPT's C1; `measure_candidate_rev2.py` arithmetic: band 7 0.9 px, the others ≤ 0.8 px).
  - **Rev 2 therefore proposes drawing the measured, linearly interpolated half-maximum crossings** (columns 5 and 6 of the table), with USGS's supplied centre as a separate tick. The FWHM file stays a builder check on the crossing width (D3).
- **"Positive response"** is where the response is above 0. Each band responds a little outside its half-maximum interval: **2.2–8.3 %** of the integral, computed from the unrounded source (band 1 8.0 %, band 2 2.2 %, band 3 3.4 %, band 4 3.8 %, band 5 7.6 %, band 6 8.3 %, band 7 4.9 %). Outside the nominal box it is 2.9–8.4 % (table).
- **§1's ranges are NASA's rounded band ranges**, for example band 7 "2.11–2.29 µm" in §1's view caption, and also in the shared overview. They are labels for orientation, not the response. They differ from the measured half-maximum crossings by up to 0.0049 µm (band 1's lower edge) and from the nominal box by up to 0.0054 µm (band 7's upper edge). The page must not present them as the same edges (§6.4).

### 5.2 Band value against the curve at the centre (`results.json` → `samples.*.oli.rows`)

"Centre value" is a **linear estimate between the two adjacent valid native channels** that bracket USGS's band centre. It is not a separately measured channel, and there is none when either neighbour is deleted (a gap). USGS band values are **rounded from the USGS source to 5 decimals** (the source files carry more digits, for example 0.40712222).

| OLI band | Kaolinite band / centre | Hematite band / centre | Grass band / centre |
|---|---|---|---|
| 1 | 0.68196 / 0.67966 | 0.02052 / 0.02076 | 0.03247 / 0.03173 |
| 2 | 0.71235 / 0.71327 | 0.02057 / 0.02106 | 0.03822 / 0.03667 |
| 3 | 0.75720 / 0.75665 | **0.04820 / 0.03639** | **0.08620 / 0.09488** |
| 4 | 0.76859 / 0.76920 | 0.20065 / 0.19965 | 0.04418 / 0.04375 |
| 5 | **withheld** (USGS 0.79111, outside the supported series; §5.3) / 0.79095 | 0.23193 / 0.23148 | 0.70461 / 0.70437 |
| 6 | 0.79305 / 0.79348 | 0.83414 / 0.83488 | 0.31384 / 0.31741 |
| 7 | **0.40712 / 0.30127** | 0.81319 / 0.81371 | **0.15417 / 0.16509** |

- The largest differences are kaolinite band 7 (centre − band −0.106), hematite band 3 (−0.012), and grass bands 7 (+0.011) and 3 (+0.009). These match §2's rev 2 table (reused).
- **Kaolinite band 7 is the clearest teaching case:** the 2.2 µm absorption sits under the band, so the centre value is far below the band value.

### 5.3 Gaps under bands (reused from §2 rev 2; re-run 9 Dec identical)

- §2's method computes coverage as the share of a band's response that falls on valid native runs, and withholds the band average unless coverage is complete. For OLI, **one pair is incomplete: kaolinite band 5, coverage 0.953461**. The unsupported 4.65 % of the response falls outside kaolinite's supported native runs, across **0.828–0.851 µm** (between the last valid channel of one run and the first of the next). That stretch contains the deleted channels at 0.835–0.843 µm; the 4.65 % is not assigned to the narrower deleted interval alone.
- USGS publishes 0.79111 for it (source 0.79111445). DS 1035 does not say how USGS handled the deleted channels; its band values come from the cubic-spline-oversampled splib07b, which may bridge them.
- **The other 20 OLI pairs are fully supported.** Max |Mother Earth rev 2 − USGS| is 0.0000055 (hematite band 3); all others are ≤ 0.0000033. This shows numerical consistency with USGS's processing, not independent validation (§2 wording kept).
- Hematite and grass have no gap under any OLI band. Grass's gaps (0.4071–0.4111, 2.848 µm) and the short-wave deletions lie outside OLI's positive responses, or between bands. **None of the three curves changes**: their gaps stay gaps.

### 5.4 Band error bars

- USGS publishes one error bar per band value (records 1842, 1522, 6928), range 0.00053–0.00206.
- DS 1035 describes the native error bars as the standard deviation of the mean. **It does not say how the band error bars were computed.**
- **Hypothesis tested (not USGS's stated method):** a response-weighted mean of the native error bars over valid channels. It comes within 0.00001 for 17 of 21 pairs. The other four differ by 0.000011–0.000102: kaolinite band 1, hematite band 5, grass band 4, and grass band 5 (0.00136 against USGS's 0.00126). The method is therefore **not reproduced**.
- Any display of the band error bars must call them "USGS's band error bar (method not documented)". As with the native ones, they are not total uncertainty (D6).

### 5.5 Band value against a "point"

- A plotted §2 dot is one Beckman channel. It has its own bandpass: FWHM 0.0008–0.032 µm, for example 0.010 µm near 2.2 µm.
- An OLI band integrates over a much wider response: band 7's FWHM is 0.187 µm, and its positive response spans 0.312 µm.
- Neither is a value at a single wavelength. The page should say "each dot is one laboratory channel (narrow); each bar is USGS's resampling of the laboratory spectrum to one satellite band (wide)", and never draw a band value as a dot. The bars are not satellite radiance or reflectance measurements, and no Earth pixel is compared.

### 5.6 Sentinel-2A (assessed for D1, not proposed for the first chunk)

- **Grid:** 2,301 nodes, 0.300–2.600 µm, step 0.001 µm; 13 responses, each peak 1.0, no negatives.
- **B8 has two lobes above half maximum.** USGS's FWHM (0.1093 µm) differs from the outer half-maximum width (0.1155 µm). Its centre (0.8327 µm) is 0.0074 µm from the midpoint of the outer half-maximum crossings. **A single FWHM box misdescribes B8.**
- Outside-box response: 3.8–13.3 % (B2 13.3 %).
- **Kaolinite:** B8 and B8A are withheld (coverage 0.807218 and 0.996733; §2 rev 2). B8's centre falls in kaolinite's 0.828–0.851 µm gap, so it has no centre value.
- B10 (1.373 µm, cirrus) lies where the kaolinite and grass curves change steeply: centre − band is +0.020 and +0.009.
- **Reasons to defer:** S2A adds 13 more boxes in the same 0.4–2.5 µm span (more crowding on phones), a two-lobe band, and a second version-dated response set (ESA 2015, Sentinel-2A only). It does not connect to §1.

## 6. Proposed experience (for a later build go; nothing is authorised)

### 6.1 Where and how it opens

- **Inside §2, after the graph opens**, a control "Instrument bands: Off · Landsat 8 OLI". **Off by default** (D11).
- No new tab, no change to §1, the shared overview or the catalogue (D9, D10).
- **Nothing extra loads before the control is used.** The first switch to OLI loads **one overlay module and one data file** (§7.2, B1). Turning it off and on again within the same Open reuses both.

### 6.2 Main graph (true scale, no claims it cannot carry)

- Seven **half-maximum intervals**: translucent vertical bands, full height, behind the curves. Their edges are the measured, linearly interpolated half-maximum crossings of each response (D3(b)). Neutral grey, never a sample colour.
- Interval labels (B1…B7) only where there is room; otherwise the band selector carries the names. Band-value bars are drawn on the main graph only for intervals at least 8 px wide; the detail panel always has them (D5).
- **Band values:** for each sample, a **horizontal bar across the interval at USGS's value**, in the sample's colour, with end ticks. **Never a dot at the centre wavelength.**
- **Kaolinite band 5 gets no bar** (§5.3; D4).
- The curves, dots, gaps, error band and readout of the released §2 stay exactly as they are.

### 6.3 Band detail panel (the teaching view; works at 320 px)

- **Band selector:** seven buttons (B1–B7), keyboard reachable. Selecting one opens a panel beneath the graph that zooms to that band's positive response plus a 10 % margin each side. In it:
  1. **The full response curve**, labelled "Landsat 8 OLI relative spectral response (peak = 1)" on its own right-hand axis. It is visibly not a reflectance; negatives are clipped at 0 for drawing, and the note says so.
  2. **The half-maximum interval**, shaded, labelled "where the response is at least half its peak (FWHM): the band also responds outside it — 4.9 % of its response for B7".
  3. **Each sample's native channels** (dots and line runs, gaps kept), in the released colours.
  4. **Each sample's band value** as a bar across the box (none for kaolinite B5).
  5. **USGS's supplied band centre**, marked as a thin tick on the axis only and named as USGS's centre (not the interval's midpoint). Each sample's centre estimate is in the readout, not drawn as a band value.
- **Readout (text, aria-live):**
  - band name, USGS's supplied centre and FWHM, the measured half-maximum crossings, positive-response extent, share outside the interval;
  - for each sample: band value (and band error bar if D6) and the centre estimate ("linear estimate between neighbouring measured channels"), with the difference;
  - for kaolinite B5: "95.3 % of this band's response falls on measured channels; no band value is drawn. USGS publishes 0.79111; how USGS treated the deleted channels at 0.835–0.843 µm is not documented" (D4).
- **Fixed explanatory line:** "A satellite band records a weighted average over its whole response, not the value at one wavelength. Here USGS's band 7 resampling of the kaolinite spectrum is 0.407, while the curve at the band centre is about 0.301."

### 6.4 Wording that must be on the page (draft for GPT)

- **Instrument:** "These are **Landsat 8** OLI bands, using its pre-launch spectral responses (Barsi and others, 2014) as supplied with USGS Spectral Library Version 7. **Section 1's Cape Town image comes from Landsat 9's OLI-2**, a similar instrument whose responses are not shown and were not used here."
- **What a band value is:** "Band values are USGS's response-weighted resamplings of laboratory reflectance: USGS's cubic-spline-oversampled version of each laboratory spectrum, weighted by the band's response, rounded here to 5 decimals. They are computed, not measured points, and they are not satellite measurements." For kaolinite band 5, no value is drawn (§5.3).
- **Interval against §1's ranges:** "The shaded bands show where each response is at least half its peak, measured from the response file. Section 1 prints NASA's rounded band ranges (for example 2.11–2.29 µm for band 7). The two differ slightly, and neither is the full response." If Chad chooses D3(a) instead, the wording must say "nominal box: USGS's centre ± USGS's FWHM/2" and must not call its edges the half-maximum crossings.
- **No identification:** keep §2's disclaimer unchanged, and add: "These bands show how a satellite would sample a laboratory spectrum. They do not show what is in any satellite pixel, and no value here can be compared with section 1's image to identify a material." No link, marker, shared colour or value transfer between §1's views and §2.

### 6.5 Not proposed

- No Landsat 9 OLI-2 responses.
- No Sentinel-2 in the first chunk.
- No "match a pixel to a material" tool, no classification, no index (NDVI and the like) for the samples.
- No interpolation across gaps in the display.
- No change to §1, the overview, the catalogue or the hub.
- No new downloads.

## 7. Data, loading and size (rev 2: R1 and R2)

### 7.1 Data representation and measured sizes (`measure_candidate_rev2.py`; nothing served)

- **Candidate file** `assets/signals/spectral/usgs-splib07-oli-bands.json` (name proposed). The evidence folder holds the complete candidate (`candidate-oli-bands.json`) and the draft static table (`candidate-static-table.html`), so the measurement can be reproduced byte for byte.
- **Representation fixed for the builder** (a different encoding needs its own measurement): UTF-8 JSON, compact separators, ASCII-escaped, no trailing newline. Top-level keys in order: `schema` ("me-signals-spectral-oli-1"), `instrument`, `responses`, `values`, `not` (the provenance and "not OLI-2, not satellite measurements" strings), `bands`, `samples`.
  - **Per band:** `id`, `name`, `usgs_centre_um` and `usgs_fwhm_um` (5 dp), `halfmax_um` (measured crossings, 5 dp), `positive_um` (3 dp), `outside_halfmax_share` (4 dp, from the unrounded source), `response_start_um`, `response_step_um` (0.001), `response`. The response is trimmed to its non-zero span plus one node each side and **zero-clipped and rounded to 4 decimals, for drawing only** (880 nodes in all).
  - **Per sample:** `id`, `record`, `value` (7 numbers rounded from the USGS source to 5 dp; `null` for kaolinite B5), `errorbar` (5 dp), `centre_estimate` (5 dp; `null` in a gap), `withheld` (kaolinite: band B5, coverage 0.953461, USGS value 0.79111; empty for the others). The provider's B5 number sits only in `withheld`, outside the supported series.
- **Measured:** candidate **8,741 B raw** (2,992 B gzip −9, zlib 1.3.1.zlib-ng; compressed transfer size is not a cap basis); draft static table **1,055 B**. Rev 1's 7,107 B figure was a skeleton without metadata, centres, crossings or withheld records; it is superseded.
- **Not measured (no code written):** the overlay module, the §2 module's growth, and the wording paragraphs in `signals.html`. Their caps in §7.3 are targets to measure at preview.

### 7.2 Loading and failure contract for the overlay (answers R1; extends the released §2 contract, §8.4 of its assessment and `signals-spectral.js`)

**Pins and identity**
- The overlay is **one module** (`signals-spectral-oli.js`, name proposed) **and one data file**. The §2 module's builder block carries the overlay module's **SRI (sha384)** and the data file's **exact byte length and sha256**. The §2 module's own SRI in `signals.html` changes with it. All pins are updated together by the builder, which fails if any disagrees with the bytes it writes.
- **Data checks, in this order, before anything is shown:**
  1. `Content-Length` (if present) above the pinned length → stop without reading the body;
  2. read with a cap (streamed reading stops once over the pinned length);
  3. exact length and sha256;
  4. parse;
  5. exact versioned schema.
- **Schema:**
  - exact key order and `schema` value;
  - 7 bands with ids B1–B7 in order;
  - finite numbers;
  - each crossing pair increasing, inside its positive span, inside the response's span;
  - response arrays of the pinned lengths, with values in [0, 1] and at least one exactly 1;
  - `outside_halfmax_share` in [0, 1);
  - 3 samples with the exact ids and records;
  - 7 values each, in [0, 1] or `null`;
  - `null` exactly where `withheld` names the band, with kaolinite B5 the only withheld entry (coverage < 1 and a provider value present);
  - error bars finite and ≥ 0;
  - centre estimates in [0, 1] or `null`.

**One deadline**
- **15 s** (proposed, as §2; Chad decides it as part of D8) from the click that switches to OLI. It covers inserting and evaluating the overlay module, the data fetch, the capped read, length and hash, parse, schema, preparation and the first draw.
- Elapsed time is checked after every await, after the synchronous preparation and draw, and **again just before reveal**. Past the deadline, the result is discarded and the timeout state shown.

**Ownership and cache**
- Each switch to OLI that needs loading takes an **overlay generation token**, nested inside the current §2 Open generation. The token is checked when the module script loads, before the module runs, after each await, and before reveal.
- **Off, closing or leaving §2, a new §2 Open, and `pagehide` each retire the token** and abort in-flight fetches (`AbortController`). A late module load, fetch, hash or preparation result is then dropped silently. It can never turn the overlay on, replace a newer state or change the band selection.
- **A band selection made while loading** is stored as plain state and applied at reveal only from the current state. A stale generation never applies its own selection.
- **Cache:** after a successful reveal, the validated data and the loaded module are reused for Off → On within the same §2 Open (no new request). They are discarded when §2 is closed or left, on a new §2 Open, and on `pagehide` (§2's existing `clearView`). The next Open's first switch to OLI fetches again (`cache: 'no-cache'`, as §2).

**Failures**

| Kind | Examples | What the user gets | Retry |
|---|---|---|---|
| network | fetch error, HTTP error | overlay withdrawn; switch back to Off; "Couldn't load the bands (…)" | **Try again** (fresh generation, fresh fetches) |
| timeout | past 15 s at any check | as above, "it took longer than 15 seconds" | **Try again** |
| draw | an exception while drawing the intervals, bars or panel after valid data | all overlay elements removed; "Drawing the bands failed" | **Try again** |
| module | the overlay script fails to load or does not define its entry point | as above, "its code could not be fetched or did not match its fingerprint" | **Try again** (the script error cannot tell an SRI mismatch from a network failure; the released §2 module loader behaves the same way) |
| integrity | length over the pin, size or hash mismatch | as above | **none** for this attempt (the same bytes would fail again); a new §2 Open checks once more |
| schema | parse error or any schema rule broken | as above | **none**, as integrity |

- In every failure, the **valid base spectra, readout, error-band toggle and static text stay** exactly as they were, and §2's own state stays `ready`. There are no stale or partial intervals, bars or panel, and no "loaded" message.
- The overlay's own state (`off`, `loading`, `on`, `failed` + kind) is exposed separately from §2's, read-only, for tests.
- Real bfcache restore is a contract requirement, not a tested claim, as for §2.

### 7.3 Budgets (answers R2; Chad decides under D8)

**Current, measured on main:**
- §2 module `signals-spectral.js` 14,324 B and native data 26,115 B, so opening §2 costs **40,439 B** (module + data).
- **Accepted §2 caps (4 Dec, D7):** module ≤ 18,500 B, data ≤ 26,500 B, first open ≤ 45,000 B.

**Arithmetic ceilings from each option** (caps, not measurements; decoded bytes, not compressed transfer):

| Option | §2 module | Opening §2 (before OLI) | First switch to OLI (added) | Through first OLI use | `signals.html` growth | Effect on accepted caps |
|---|---|---|---|---|---|---|
| **B1 (recommended): separate lazy overlay module** | ≤ 18,500 (unchanged cap; target growth ≤ 1,500 for the switch and loader, about 15,800) | ≤ 45,000 (unchanged cap) | overlay module ≤ 9,000 + data ≤ 9,000 = **≤ 18,000** | **≤ 63,000** | ≤ 3,000 (static table 1,055 measured, plus wording) | **none raised**; three new caps for Chad |
| B2: overlay code bundled into the §2 module | **≤ 23,500** (raised by 5,000) | **≤ 50,000** (raised by 5,000) | data ≤ 9,000 | ≤ 59,000 | ≤ 3,000 | two accepted caps raised; every §2 open pays for the overlay code |
| B3: bundled, accepted caps kept | ≤ 18,500 (leaves **4,176 B** growth) | ≤ 45,000 | data ≤ 9,000 | ≤ 54,000 | ≤ 3,000 | none raised, but 4,176 B is unlikely to hold intervals, bars, panel and readout; the panel or the bars on the main graph would probably have to go |

- **Why B1:** the overlay is off by default, so most §2 opens never need its code. Moving only the data behind the switch would not defer bundled code (GPT's point), so the code moves too.
- **B1's added cost:** a second SRI-pinned script inside the §2 lifecycle, which §7.2 covers.
- **The same caps are measured at preview on the complete files:** module, data, metadata and static HTML. A cap is not raised without Chad's explicit acceptance.

## 8. Focused acceptance checks (for the later build; selected, not blanket)

Run in `phase1/signals-spectral-ui.test.cjs` (extended; its existing request-routing, delay, abort and `pagehide` helpers are reused where they cover this exact path), plus a builder check. Every new check gets a fault control that must make it fail.

| # | Check | Pass condition | Fault control |
|---|---|---|---|
| A1 | Interval edges | Drawn edges equal the measured half-maximum crossings to 0.00005 µm. The builder recomputes the crossings from the unrounded source, requires each width to equal USGS's FWHM file to 10⁻⁶ µm, and keeps USGS's centre as a separate tick | draw the nominal box (centre ± FWHM/2) instead: B2 moves 0.0012 µm |
| A2 | Band values | Across the seven detail-panel selections, **the 20 supported values** each equal the USGS source rounded to 5 decimals. The builder recomputes them with §2's rev 2 method and requires \|Δ\| ≤ 0.00001. The main graph shows only the subset on intervals ≥ 8 px (D5) at each tested width, and every one it shows matches | change one value in the data file |
| A3 | Withheld pair | Kaolinite B5 has no bar on the main graph or in the panel and is outside the supported series. The readout and the static table cell say "withheld", with 95.3 % and the qualified USGS number | add a B5 bar |
| A4 | No centre dots | Band values are horizontal bars spanning the interval (DOM geometry), never point marks at the centre | render one as a dot |
| A5 | Centre ≠ band | Readout for kaolinite B7: band 0.407, centre estimate 0.301, labelled as a linear estimate between neighbouring channels | swap the two |
| A6 | Gaps kept | **On the full graph**, with the overlay on and off: line runs 3/1/3 and source dots 470/474/457 (released counts). **In the panel**, the wavelength-clipped subset for each band equals the source channels inside the panel's range, and no run bridges a deleted channel | bridge kaolinite's 0.828–0.851 µm gap in the panel |
| A7 | Full response | Panel response points equal the documented drawing representation: the source response zero-clipped and rounded to 4 decimals, trimmed span. The outside-interval shares shown on the page equal the values computed from the **unrounded** source (to 0.1 %) | replace a response with its interval |
| A8 | Instrument wording | The OLI-2 sentence is present; no "Landsat 9" or "OLI-2" is attached to any band value or response; "Landsat 8" appears on every band label group; "not satellite measurements" is present | rename the overlay "Landsat 9" |
| A9 | No identification | No link, shared colour or value between §1 and the overlay; §2's disclaimer and the added sentence are present | add a link to `#em` |
| A10a | Requests | No overlay request before the first switch to OLI; exactly one module and one data request then; none on Off → On within the same Open; fresh requests after a new Open | serve from a stale cache across Opens |
| A10b | Size | `Content-Length` over the pin, and a streamed body over the pin: stopped before the end; terminal integrity; no Try again | raise the cap in the loader |
| A10c | Hash | Same length, one byte changed: terminal integrity, no Try again | skip the hash |
| A10d | Schema | Parse error; 6 bands; non-increasing crossings; a value of 1.2; a B5 value present while B5 is withheld; wrong `schema` string. Each is terminal schema, no Try again | drop one schema rule |
| A10e | Deadline | Data delayed past 15 s: timeout and Try again. A synchronous preparation delay that crosses 15 s is caught by the pre-reveal check | remove the pre-reveal check |
| A10f | Pending Off | Off during loading: the overlay never appears, the late result is dropped, state stays `off` | ignore the generation on the data path |
| A10g | Leave and pagehide | During loading and after reveal: overlay retired; a reopened §2 starts Off and refetches | keep the overlay cache across Opens |
| A10h | Stale result | Off then On quickly: the first generation's late module or data result cannot reveal or change the selection | apply a stale selection |
| A10i | Failure isolation | After each failure kind, the base graph is intact (counts as A6), §2's state is `ready`, and no overlay element remains | leave one interval drawn on failure |
| A10j | Module failure | Overlay script blocked: failed `module` state with Try again (disclosed limitation); base graph intact | treat it as ready |
| A11 | Narrow widths | At 320, 360 and 390 px: no label overlap, no horizontal page overflow, the detail panel usable by keyboard | force labels at 320 px |
| A12 | Interval against NASA ranges | The wording names NASA's rounded ranges as different; §1's text is unchanged byte for byte | change §1's band 7 caption |
| A13 | Budgets | Measured complete file sizes within the caps Chad accepts under D8 | exceed one cap by 1 byte |

- **Also affected, and run only because these files change:** the served manifest extension (two new served files plus the changed `signals-spectral.js`, `signals.html`, `sources.html`), `smoke-fixes` (Sources entry) and the Signals catalogue checks (`signals-ui`).
- **Not run:** Animals, sound, seismic, tides and the rest. Nothing they depend on changes.
- **Reused explicitly:** §2's native-data builder evidence and the 4 Dec rev 2 integration (re-run 9 Dec identical); this assessment's source checks (`results.json`, GPT's 242/242 independent source checks).

## 9. Decisions for Chad (after GPT's review; none assumed)

| # | Decision | Options | Recommendation |
|---|---|---|---|
| D1 | Which instruments | (a) Landsat 8 OLI only; (b) also Sentinel-2A (ESA 2015) | **(a)**: one instrument, linked to §1's family; S2A later as its own small step |
| D2 | Whose band values | (a) USGS's published values, with Mother Earth's rev 2 recomputation as a builder check; (b) Mother Earth's values, USGS cited | **(a)**: the provider's numbers, labelled as resampled by USGS; agreement ≤ 0.0000055 for the 20 supported pairs |
| D3 | Interval definition | (a) nominal box, USGS centre ± USGS FWHM/2, labelled as nominal; (b) measured, linearly interpolated half-maximum crossings, with USGS's centre as a separate tick and the FWHM file as a width check | **(b)** (changed in rev 2, as GPT recommends in C1): the nominal box is up to 2.6 px off the crossings in the zoomed panel |
| D4 | Kaolinite band 5 | (a) no bar, coverage stated, USGS number in the readout with its caveat; (b) no bar, no USGS number | **(a)**: keeps §2's rule and stays transparent about the provider's number |
| D5 | Bars on the main graph | (a) only on intervals ≥ 8 px wide (panel always); (b) always; (c) panel only | **(a)** |
| D6 | Band error bars | (a) in the readout, labelled "method not documented; not total uncertainty"; (b) omit | **(a)** |
| D7 | Full response display | (a) in the band detail panel on its own axis; (b) half-maximum interval only; (c) all seven responses on the main graph | **(a)**: the interval alone hides 2.2–8.3 % of each response |
| D8 | Budgets and deadline (rewritten in rev 2) | B1, B2 or B3 in §7.3, each giving §2 module, opening §2, first-OLI increment, cumulative and `signals.html` caps; plus the overlay deadline | **B1**: §2 module ≤ 18,500 and opening §2 ≤ 45,000 (both unchanged); overlay module ≤ 9,000; band data ≤ 9,000 (candidate measured 8,741); first-OLI increment ≤ 18,000; through first OLI ≤ 63,000; `signals.html` growth ≤ 3,000; **deadline 15 s**. All measured at preview on complete files |
| D9 | §1 and the shared overview | (a) unchanged; (b) add a note to §1 | **(a)**: §2 carries the comparison wording |
| D10 | Static table of band values | (a) none (readout and panel only); (b) a static HTML table in §2 | **(b)**: a 3×7 table keeps the values readable without the graph. The affected cell says "withheld" with the explanation. Draft measured at 1,055 B |
| D11 | Default | Off · OLI on | **Off** |
| D12 | Landsat 9 OLI-2 responses | (a) not now; (b) a later, separately announced acquisition and assessment | **(a)**; (b) only on a separate go |

## 10. Open items and carried facts

- **Undocumented by USGS:** the centre definition (§5.1), the band error-bar method (§5.4), and the gap handling for kaolinite B5 (§5.3).
- **Not checked:** newer OLI response revisions; newer ESA Sentinel-2 response versions; Landsat 9 OLI-2 responses. All need a separate go.
- **Rights:** unchanged from §2 (USGS public domain per the Science Data Catalog record for doi:10.5066/F7RR1WDJ; USGS's "Copyrights and Credits" policy). The XML use constraints also apply: describe modifications, acknowledge USGS, do not misrepresent the data or imply USGS approval. The new band data are USGS-produced numbers inside the same release.
  - **Proposed credit addition:** "Landsat 8 OLI band values and spectral responses as supplied in the same release (s07LSAT8); boxes, panel and readouts by Mother Earth."
  - Barsi and others (2014) is cited as USGS cites it. The responses themselves are taken from the USGS release, not from the paper.
- **Carried for the later preview:** Safari/iPhone, VoiceOver, real bfcache and slow networks stay untested, as for §2. The 320 px Sources overflow from three older entries is unrelated and unchanged.

## 11. Sources (all retained or in the repository; nothing fetched today)

- Kokaly, R.F., and others, 2017, USGS Spectral Library Version 7 Data: U.S. Geological Survey data release, doi:10.5066/F7RR1WDJ (retained ASCII zips and XML).
- Kokaly, R.F., and others, 2017, USGS Spectral Library Version 7: U.S. Geological Survey Data Series 1035, doi:10.3133/ds1035 (retained PDF; File Names section and References).
- Barsi, J.A., and others, 2014, Remote Sensing 6(10), 10232–10251 (cited through DS 1035; not read).
- ESA, 2015, Sentinel-2A spectral responses (cited through DS 1035; not read).
- Repository: `docs/concepts/SIGNALS-SECTION2-ASSESSMENT-AND-PROPOSAL.md` (rev 2.1), `docs/concepts/SIGNALS-SECTION1-ASSESSMENT-AND-PROPOSAL.md` (§6.1), `reviews/2026-12-04-signals-spectral-release-record.md`, `reviews/2026-12-03-signals-landsat-release-record.md`, `docs/concepts/SIGNALS-COMPLETION-PLAN.md` rev 1.22 (C2), `signals-spectral.js`, `signals.html`.

## 12. Evidence (`reviews/evidence/2026-12-09-signals-c2-assessment/`)

| File | What |
|---|---|
| `assess_c2.py` | New measurement script (numpy only). `python3 -I assess_c2.py <extract-candidates dir> <out.json>` |
| `results.json` | Its output |
| `rev2-rerun-check.json` | §2's `assess_spectral_rev2.py` re-run unchanged on 9 Dec: method, controls, samples and byte counts equal to the committed 4 Dec results |
| `SOURCE-SHA256SUMS.txt`, `EXTRACT-SHA256SUMS.txt` | Copies of the Mac's 4 Dec hash lists (6 and 48 entries), all verified on 9 Dec |
| `measure_candidate_rev2.py` (rev 2) | Writes and measures the complete candidate data file and the draft static table. `python3 -I measure_candidate_rev2.py <extract-candidates dir> results.json <out-dir>` |
| `candidate-oli-bands.json`, `candidate-static-table.html` (rev 2) | Its outputs: 8,741 B and 1,055 B. Evidence only; not served and not a build |

GPT's review evidence is filed unchanged at `reviews/evidence/2026-12-09-signals-c2-assessment-review-gpt/` (zip `42b49299…9dbe`: its standard-library checker, 242/242 source checks and pins).

## 13. Changes

- Rev 1 (9 Dec 2026, 14:27 SAST): first version, for GPT's review.
- **Rev 2 (9 Dec 2026, 14:55 SAST), answering GPT's review of rev 1 (feasibility and direction PASS):**
  - **R1:** §7.2 states the overlay's loading and failure contract explicitly, extending the released §2 contract. It covers pinned SRI, length and sha256; capped read and hash before parse; an exact versioned schema; one 15 s deadline with a pre-reveal check; generation ownership through Off, leave, new Open and `pagehide`; stale results dropped; cache scope; retry for network, timeout, draw and module failures only; and failure isolation. A10 is split into A10a–A10j with fault controls.
  - **R2:** §7.3 sets out complete budgets (§2 module, opening §2, first-OLI increment, cumulative, `signals.html`) for three options against the accepted §2 caps, recommending a separate lazy overlay module (B1) that raises no accepted cap. D8 is rewritten. A13 is added. The complete candidate data file (8,741 B) and the static table (1,055 B) are measured with a committed script; rev 1's 7,107 B skeleton figure is superseded.
  - **C1:** the D3 recommendation changes to measured half-maximum crossings, with USGS's centre as a separate tick. The nominal box is defined and kept distinct; the 2.6 px panel offset for B2 is recorded. Outside shares are given for both definitions (2.2–8.3 % and 2.9–8.4 %). The NASA-range comparison is given for both (≤ 0.0049 / ≤ 0.0054 µm).
  - **C2:** values are "rounded from the USGS source to 5 decimals"; centre values are a "linear estimate between adjacent valid native channels"; kaolinite B5's 4.65 % is placed across 0.828–0.851 µm (containing the deleted 0.835–0.843 µm); band values are "USGS response-weighted resamplings of laboratory reflectance", not satellite measurements.
  - **C3:** A2 counts the 20 supported values across all panel selections (the main graph shows a width-dependent subset); A6 keeps the full graph's 3/1/3 and 470/474/457 and checks the panel's clipped subsets; A7 compares to the four-decimal, zero-clipped drawing form, while shares come from the unrounded source.
- **Rev 2.1 (9 Dec 2026, 15:13 SAST):** GPT's focused recheck PASS filed unchanged. Wording edits from it: §6.4's D3(a) alternative restored to "centre ± FWHM/2"; §6.1 now says the first switch loads one overlay module and one data file. Carried into the preview (not changed here): the draft table's withheld B5 cell must also give the qualified USGS number (A3), and the final HTML is re-measured under the 3,000 B cap. Chad accepted D1–D12 as recommended (D3(b); D8 B1 with a 15 s deadline) and gave the bounded preview go.
