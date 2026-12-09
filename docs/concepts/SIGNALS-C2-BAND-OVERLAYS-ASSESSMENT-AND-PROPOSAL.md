# SIGNALS C2, §2 band overlays ("where real instrument bands sample the spectra"): assessment and bounded proposal (rev 1, for GPT's review)

9 Dec 2026 · Claude · **docs only**. Written 14:27 SAST (clock reading; 12:27 UTC), from main `e4e3e7574dbf0aea3fd8a1f90264a06159c49a69`, branch `signals-c2-assess`.

Chad's go (9 Dec 2026, verbatim): "Go: C2 spectral band overlays — bounded docs-only assessment from current main `e4e3e75`. Read the released §1/§2 assessments and inspect the retained USGS inputs. Verify the exact three Beckman samples, band definitions, response provenance/version, missing values and reuse terms. Propose the interaction and focused acceptance checks. Clearly distinguish band-convolved values from point samples, FWHM boxes from full response functions, and Landsat 8 OLI responses from our Landsat 9 OLI-2 scene. Preserve measured gaps and make no scene-material identification claim. Prepare the assessment for GPT review, with unresolved decisions stated plainly. No implementation, new data acquisition, provider contact, production change or broad test run. Reuse unchanged evidence with attribution."

**Nothing was built, downloaded, contacted, merged or deployed.** No served file changed (the S12 manifest `6c6197ec…5643` stays in force). The only inputs are the files retained on the Mac since 4 Dec (§2 below). Evidence: `reviews/evidence/2026-12-09-signals-c2-assessment/`.

## 0. Bottom line

- **Feasible from retained data, with no download.** The retained USGS Landsat 8 archive holds everything C2 needs for the three released samples: USGS's band values and band error bars, the seven OLI response functions on a 0.001 µm grid, and USGS's band-centre and FWHM files. The bytes match the 4 Dec hashes (48 members and 6 top-level files).
- **The three samples are exactly the released ones**, by record number and title: Kaolinite CM9 BECKb (splib07a record 5976), Hematite GDS27 BECKa (4865), Lawn grass GDS91 green BECKa (21373). In the Landsat 8 archive they are records 1841, 1521 and 6927; in the Sentinel-2 archive 1891, 1571 and 6977.
- **Provenance of the responses:** USGS says the OLI responses came from the spectral libraries shipped with ENVI 5.3, and that they were compared with the pre-launch responses (Barsi and others, 2014) and found identical. **They are Landsat 8 OLI's. They are not Landsat 9 OLI-2's**, and the §1 scene is OLI-2. No OLI-2 responses are retained, and none are proposed here.
- **Four distinctions the page must keep, each measured here:**
  1. **Band value ≠ curve value at the centre.** Kaolinite, OLI band 7: band value 0.40712; spectrum at the nominal centre 0.30127.
  2. **FWHM box ≠ full response.** Between 2.9 % and 8.4 % of each OLI band's response lies outside its FWHM box.
  3. **The box ≠ §1's printed band ranges.** §1 prints NASA's rounded ranges; the box edges differ from them by up to 0.0054 µm.
  4. **Band value ≠ a measured point.** USGS computed the band values from its cubic-spline-oversampled spectrum (splib07b), not from the plotted channels (splib07a).
- **One gap case:** under kaolinite OLI band 5, USGS publishes 0.79111 although 4.65 % of that band's response falls on deleted channels (0.835–0.843 µm). §2's accepted rule withholds such a value; this proposal keeps that rule.
- **The live graph is too narrow on phones for boxes alone.** At a 320 px screen, five of the seven boxes are under 6 px wide, and B1 and B2 centres are 3.8 px apart. **Proposal:** draw true-scale boxes on the main graph, plus a **band detail panel** for the selected band. The panel zooms to the band's response and shows the response curve, the box, each sample's measured channels, the band value as a bar across the box, and the centre value.
- **Recommended scope:** Landsat 8 OLI only (7 bands), off by default, inside §2. Sentinel-2A stays deferred (D1). §1 and the shared overview stay unchanged.
- **Twelve decisions are open** (§9). Recommendations are marked, and none is assumed.

## 1. What was done, by evidence level

| Level | What |
|---|---|
| Read | §2 assessment rev 2.1 (§2–§8) and release record; §1 assessment rev 2.3 (§6.1 band table) and release record; completion plan rev 1.22 C2; DS 1035 (File Names section and references, from the retained PDF); both retained XML metadata files (`accconst`, `useconst`, `distliab`, the s07LSAT8/s07SNTL2 paragraphs); live `signals-spectral.js` (graph geometry) and the §1 and overview markup in `signals.html` |
| Verified bytes | On the Mac: the 6 top-level files and the 48 extracted members against their 4 Dec SHA256SUMS (6/6, 48/48). In the workspace: the same, after staging; each of the 48 members re-extracted from its zip and matched by sha256 |
| Reused unchanged (attributed) | §2 band-integration method and results: `assess_spectral_rev2.py` / `results-rev2.json` (Claude, 4 Dec; GPT's recheck PASS of rev 2.1). **Re-run unchanged on 9 Dec on the same members: identical method, controls, sample results and byte counts** (`rev2-rerun-check.json`). GPT's 4 Dec verification of the 54 hashes and 48 member identities is reused, not repeated |
| New measurements | `assess_c2.py` → `results.json`: response shape, half-maximum crossings, centroid, out-of-box share, box against NASA ranges, USGS values and error bars, centre values (no interpolation across gaps), one error-bar hypothesis test; plus box widths in pixels and a candidate data-size measurement (scratch only, §7) |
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

| OLI band | USGS centre (µm) | USGS FWHM (µm) | Box = centre ± FWHM/2 (µm) | Half-max crossings (µm) | Positive response (µm) | Response outside box | NASA range in §1 (µm) | Box − NASA (µm) |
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
  - So a box drawn as "centre ± FWHM/2" sits up to 0.0013 µm off the measured half-maximum crossings. That is under half a pixel at a 1000 px graph, so invisible, but a test must compare it to the right definition (D3).
- **"Positive response"** is where the response is above 0. Each band responds a little outside its box: 2.9–8.4 % of the integral.
- **§1's ranges are NASA's rounded band ranges**, for example band 7 "2.11–2.29 µm" in §1's view caption, and also in the shared overview. They are labels for orientation, not the response, and they do not equal the box. The page must not present the two as the same edges (§6.3).

### 5.2 Band value against the curve at the centre (`results.json` → `samples.*.oli.rows`)

"Centre value" means the native splib07a spectrum at USGS's band centre: linear between the two bracketing channels only when both are valid; otherwise none (a gap). USGS band values are printed to 5 decimals.

| OLI band | Kaolinite band / centre | Hematite band / centre | Grass band / centre |
|---|---|---|---|
| 1 | 0.68196 / 0.67966 | 0.02052 / 0.02076 | 0.03247 / 0.03173 |
| 2 | 0.71235 / 0.71327 | 0.02057 / 0.02106 | 0.03822 / 0.03667 |
| 3 | 0.75720 / 0.75665 | **0.04820 / 0.03639** | **0.08620 / 0.09488** |
| 4 | 0.76859 / 0.76920 | 0.20065 / 0.19965 | 0.04418 / 0.04375 |
| 5 | **withheld** (USGS 0.79111; §5.3) / 0.79095 | 0.23193 / 0.23148 | 0.70461 / 0.70437 |
| 6 | 0.79305 / 0.79348 | 0.83414 / 0.83488 | 0.31384 / 0.31741 |
| 7 | **0.40712 / 0.30127** | 0.81319 / 0.81371 | **0.15417 / 0.16509** |

- The largest differences are kaolinite band 7 (centre − band −0.106), hematite band 3 (−0.012), and grass bands 7 (+0.011) and 3 (+0.009). These match §2's rev 2 table (reused).
- **Kaolinite band 7 is the clearest teaching case:** the 2.2 µm absorption sits under the band, so the centre value is far below the band value.

### 5.3 Gaps under bands (reused from §2 rev 2; re-run 9 Dec identical)

- §2's method computes coverage as the share of a band's response that falls on valid native runs, and withholds the band average unless coverage is complete. For OLI, **one pair is incomplete: kaolinite band 5, coverage 0.953461** (4.65 % of the response lies over the 0.828–0.851 µm stretch, which contains the deleted channels 0.835–0.843 µm).
- USGS publishes 0.79111 for it. DS 1035 does not say how USGS handled the deleted channels; its band values come from the cubic-spline-oversampled splib07b, which may bridge them.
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
- Neither is a value at a single wavelength. The page should say "each dot is one laboratory channel (narrow); each bar is one satellite band (wide)", and never draw a band value as a dot.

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
- **Nothing extra loads before the control is used.** The first switch to OLI fetches one small data file (§7). Turning it off and on again reuses that file.

### 6.2 Main graph (true scale, no claims it cannot carry)

- Seven **FWHM boxes**: translucent vertical bands, full height, behind the curves. Edges are USGS centre ± FWHM/2 (D3). Neutral grey, never a sample colour.
- Box labels (B1…B7) only where there is room; otherwise the band selector carries the names. Band-value bars are drawn on the main graph only for boxes at least 8 px wide; the detail panel always has them (D5).
- **Band values:** for each sample, a **horizontal bar across the box at USGS's value**, in the sample's colour, with end ticks. **Never a dot at the centre wavelength.**
- **Kaolinite band 5 gets no bar** (§5.3; D4).
- The curves, dots, gaps, error band and readout of the released §2 stay exactly as they are.

### 6.3 Band detail panel (the teaching view; works at 320 px)

- **Band selector:** seven buttons (B1–B7), keyboard reachable. Selecting one opens a panel beneath the graph that zooms to that band's positive response plus a 10 % margin each side. In it:
  1. **The full response curve**, labelled "Landsat 8 OLI relative spectral response (peak = 1)" on its own right-hand axis. It is visibly not a reflectance; negatives are clipped at 0 for drawing, and the note says so.
  2. **The FWHM box**, shaded, labelled "half-maximum width (FWHM): the band also responds outside it — 4.9 % of its response for B7".
  3. **Each sample's native channels** (dots and line runs, gaps kept), in the released colours.
  4. **Each sample's band value** as a bar across the box (none for kaolinite B5).
  5. **The centre wavelength**, marked as a thin tick on the axis only, with each sample's centre value in the readout, not drawn as a band value.
- **Readout (text, aria-live):**
  - band name, USGS centre, FWHM, box edges, positive-response extent, share outside the box;
  - for each sample: band value (and band error bar if D6) and the spectrum at the centre, with the difference;
  - for kaolinite B5: "95.3 % of this band's response falls on measured channels; no band value is drawn. USGS publishes 0.79111; how USGS treated the deleted channels at 0.835–0.843 µm is not documented" (D4).
- **Fixed explanatory line:** "A satellite band records a weighted average over its whole response, not the value at one wavelength. Here kaolinite's band 7 value is 0.407, while the curve at the band centre is 0.301."

### 6.4 Wording that must be on the page (draft for GPT)

- **Instrument:** "These are **Landsat 8** OLI bands, using its pre-launch spectral responses (Barsi and others, 2014) as supplied with USGS Spectral Library Version 7. **Section 1's Cape Town image comes from Landsat 9's OLI-2**, a similar instrument whose responses are not shown and were not used here."
- **What a band value is:** "Band values are USGS's resampled numbers: USGS's cubic-spline-oversampled version of each laboratory spectrum, weighted by the band's response. They are computed, not measured points." For kaolinite band 5, no value is drawn (§5.3).
- **Box against §1's ranges:** "The shaded boxes are each band's half-maximum width from the response file. Section 1 prints NASA's rounded band ranges (for example 2.11–2.29 µm for band 7); the two differ slightly and neither is the full response."
- **No identification:** keep §2's disclaimer unchanged, and add: "These bands show how a satellite would sample a laboratory spectrum. They do not show what is in any satellite pixel, and no value here can be compared with section 1's image to identify a material." No link, marker, shared colour or value transfer between §1's views and §2.

### 6.5 Not proposed

- No Landsat 9 OLI-2 responses.
- No Sentinel-2 in the first chunk.
- No "match a pixel to a material" tool, no classification, no index (NDVI and the like) for the samples.
- No interpolation across gaps in the display.
- No change to §1, the overview, the catalogue or the hub.
- No new downloads.

## 7. Data, loading and size (measured on a scratch candidate; nothing written to the site)

- **Candidate file** `assets/signals/spectral/usgs-splib07-oli-bands.json` (name proposed). Contents:
  - per band: USGS centre and FWHM (5 decimals) and the response trimmed to its non-zero span plus one node each side, starting wavelength, 0.001 µm step, values at 4 decimals (880 nodes in all);
  - per sample: the 7 USGS band values and band error bars (5 decimals);
  - coverage, withheld flags, the provenance strings, and a source object like §2's `SOURCE.json`.
- **Measured** on the scratch candidate (Python `json`, compact separators; zlib 1.3.1.zlib-ng): **7,107 B raw, 2,295 B gzip −9**; without response curves, 769 B raw and 327 B gzip.
- With provenance strings and the source object, the file is estimated at **≤ 9,000 B raw**. The module growth for boxes, panel and readout is not measured (no code written); target **≤ 9,000 B** decoded (D8).
- **Loading:** one request on the first switch to OLI, fetched the way §2's data file is (`cache: 'no-cache'`, abortable), and schema-validated before "ready". Malformed data (wrong band count, non-monotonic grid, value out of 0–1, missing withheld flag) fails visibly with "Try again". It never shows partial bars.
- **Reset:** §2's existing reset on reopen and pageshow applies; the overlay returns to Off.
- **Rounding:** USGS band values at 5 decimals (maximum rounding deviation 5×10⁻⁶, as §2's rev 2 reports for the native data); responses at 4 decimals (drawing only; band values are not recomputed in the browser).

## 8. Focused acceptance checks (for the later build; selected, not blanket)

Run in `phase1/signals-spectral-ui.test.cjs` (extended), plus a new builder check. Every new check gets a fault control that must make it fail.

| # | Check | Pass condition | Fault control |
|---|---|---|---|
| A1 | Box edges | Drawn box edges equal USGS centre ± FWHM/2 from the retained files, to 0.00005 µm; the 7 half-max widths equal the FWHM file to 10⁻⁶ µm (builder) | shift one centre by 0.001 µm |
| A2 | Band values | 20 bars, each equal to USGS's printed value (5 decimals); builder recomputes with §2's rev 2 method and requires \|Δ\| ≤ 0.00001 | change one value in the data file |
| A3 | Withheld pair | Kaolinite B5 has no bar on the graph or in the panel; readout states 95.3 % and the USGS number with its caveat | add a B5 bar |
| A4 | No centre dots | Band values are horizontal bars spanning the box (DOM geometry), never point marks at the centre | render one as a dot |
| A5 | Centre ≠ band | Readout for kaolinite B7 shows band 0.407 and centre 0.301 | swap the two |
| A6 | Gaps kept | With the overlay on and off: line runs 3/1/3 and dots 470/474/457 (released counts) | bridge kaolinite's 0.835–0.843 µm run |
| A7 | Full response | Panel response points equal the retained response (trimmed span) to 4 decimals; outside-box share printed per band to 0.1 % | replace a response with its box |
| A8 | Instrument wording | The OLI-2 sentence present; no "Landsat 9" or "OLI-2" attached to any band value or response; "Landsat 8" on every band label group | rename the overlay "Landsat 9" |
| A9 | No identification | No link, shared colour or value between §1 and the overlay; §2 disclaimer and the added sentence present | add a link to `#em` |
| A10 | Loading | No overlay request before first use; exactly one on first use; malformed data → failed state and Try again; reopen → Off | corrupt the band count |
| A11 | Narrow widths | At 320, 360 and 390 px: no label overlap, no horizontal page overflow, the detail panel usable by keyboard | force labels at 320 px |
| A12 | Box against NASA ranges | The box wording names NASA's rounded ranges as different; §1's text is unchanged byte-for-byte | change §1's band 7 caption |

- **Also affected, and run only because these files change:** the served manifest extension, `smoke-fixes` (Sources entry), and the Signals catalogue checks (`signals-ui`).
- **Not run:** Animals, sound, seismic, tides and the rest. Nothing they depend on changes.
- **Reused:** §2's native-data checks, unchanged.

## 9. Decisions for Chad (after GPT's review; none assumed)

| # | Decision | Options | Recommendation |
|---|---|---|---|
| D1 | Which instruments | (a) Landsat 8 OLI only; (b) also Sentinel-2A (ESA 2015) | **(a)**: one instrument, linked to §1's family; S2A later as its own small step |
| D2 | Whose band values | (a) USGS's published values, with Mother Earth's rev 2 recomputation as a builder check; (b) Mother Earth's values, USGS cited | **(a)**: the provider's numbers, labelled as resampled by USGS; agreement ≤ 0.0000055 for the 20 supported pairs |
| D3 | Box definition | (a) USGS centre ± FWHM/2 (files); (b) measured half-max crossings | **(a)**, with the offset (≤ 0.0013 µm) recorded; the half-max crossings stay a builder check |
| D4 | Kaolinite band 5 | (a) no bar, coverage stated, USGS number in the readout with its caveat; (b) no bar, no USGS number | **(a)**: keeps §2's rule and stays transparent about the provider's number |
| D5 | Bars on the main graph | (a) only on boxes ≥ 8 px wide (panel always); (b) always; (c) panel only | **(a)** |
| D6 | Band error bars | (a) in the readout, labelled "method not documented; not total uncertainty"; (b) omit | **(a)** |
| D7 | Full response display | (a) in the band detail panel on its own axis; (b) box only; (c) all seven responses on the main graph | **(a)**: the box alone hides 2.9–8.4 % of each response |
| D8 | Size caps | Data ≤ 9,000 B raw; module growth ≤ 9,000 B decoded; `signals.html` growth ≤ 1,500 B | **as stated, to be measured at preview** |
| D9 | §1 and the shared overview | (a) unchanged; (b) add a note to §1 | **(a)**: §2 carries the comparison wording |
| D10 | Static table of band values | (a) none (readout and panel only); (b) a static HTML table in §2 | **(b)**: a 3×7 table (with the withheld cell explained) keeps the values readable without the graph; about 1,200 B |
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

## 13. Changes

- Rev 1 (9 Dec 2026): first version, for GPT's review.
