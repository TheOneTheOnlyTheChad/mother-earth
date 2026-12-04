# SIGNALS section 2, Spectral fingerprints: assessment and bounded proposal (rev 2.1, for GPT's check of the data-size addendum)

4 Dec 2026, Claude. Docs-only assessment, on Chad's go of 4 Dec 2026 ("Go: section 2, Spectral fingerprints — docs-only assessment and bounded proposal for GPT review. Assess two or three documented USGS spectral-library samples … Before source downloads, tell me the exact files, purpose and expected total size. No whole-library download or build."). Times are UTC unless marked SAST (UTC + 2). **Nothing is built, merged or deployed. No samples are chosen: the three below are a recommendation (D1).**

> **Rev 2.1 (4 Dec 2026), addendum** answers GPT's focused recheck `reviews/2026-12-04-signals-section2-assessment-rev2-recheck-gpt.md` (sha256 `76e79649…d259`; feasibility PASS, R1 closed, R2 loading contract accepted, one data-size correction), relayed by Chad. GPT's evidence zip is filed unchanged in `reviews/evidence/2026-12-04-signals-section2-assessment-rev2-recheck-gpt/` (`380817c0…e5e`).
> - **Complete file measured:** `measure_schema.py` → `schema-size-rev2-1.json` builds the exact §8.4 representation in memory (fixed key order, schema value, sample IDs, records, metadata). **26,115 B with error arrays; 14,820 B without** (metadata adds 326 B to the 25,789 B arrays-only figure, which was not the complete file). That is over the 26,000 B data cap, so §7.4, §8.4 and D7 now use **data ≤ 26,500 B, module ≤ 18,500 B (preview target), first open ≤ 45,000 B**.
> - **Wording:** error-band label is now "USGS standard deviation of the mean; not total uncertainty"; "how USGS bridged the gap" is now "how USGS handled the missing channels".
> - No source, band or download work; R1's numbers are unchanged. Rev 2 was main `1c725e9` (assessment sha256 `a4d22931…7ad4`).

> **Rev 2 (4 Dec 2026)** answers GPT's review `reviews/2026-12-04-signals-section2-assessment-review-gpt.md` (sha256 `4f2ecda0…6998`; feasibility PASS, proposal REVISE R1–R2 plus record corrections), relayed by Chad. GPT's evidence zip is filed unchanged in `reviews/evidence/2026-12-04-signals-section2-assessment-review-gpt/` (`ddc7ed2e…054f`).
> - **No new source bytes.** Everything is recomputed from the retained files. Rev 1 was main `8d9dbf1` (assessment sha256 `d62e1b4c…ce4efe`); its script `assess_spectral.py` and `results.json` stay unchanged as history.
> - **R1 (band integration):** new `assess_spectral_rev2.py` → `results-rev2.json`. Splines stay inside contiguous valid runs; coverage is computed independently of the interpolator; integration keeps zero-response nodes; a band average is withheld unless coverage is complete. Kaolinite's OLI band 5 (4.654 % unsupported), Sentinel-2A B8 (19.278 %) and B8A (0.327 %) are now withheld. Four controls: rev 1's method fails all four, rev 2's passes all four. §7.3, §8.2, §8.5, D5.
> - **R2 (data and failure contract):** §8.4 rewritten: data identity pin, schema and validation, size limit before parsing, one deadline, ownership and cancellation, retry, fallbacks, and caps that add up. D7 revised.
> - **Record corrections:** rights now cite USGS's catalogue licence and policy (§4); description availability worded as "not obtained through the routes assessed" (§5); purity "a" described as USGS's spectral-purity assessment (§5); error bars described as the standard deviation of the mean only (§6.3, §8.1); reflectance factor separated from the plot range (§6.2); displayed range versus real endpoints (D3); Sentinel-2 named Sentinel-2A, ESA 2015 (§3.3); compression environment disclosed (§7.4); the red edge and rounding check are now emitted by the script. Full list in §13.

> **Sample:** Chad approved the download at the Mac on 4 Dec 2026 ("yes you can download all and i am at the mac"), replying to a stated list of files, purpose and size (under 1 MB if partial reads worked, about 29 MB if not).
> - Partial reads did not work (§3.2), so the fallback was used: the whole measured-spectra ASCII zip (21.8 MB), two resampled-sensor zips, two metadata XML files and the report PDF. **29,429,110 B in total.** The whole library (5.48 GB) and the 1.5 GB SPECPR bundle were **not** downloaded.
> - The three data zips match ScienceBase's published MD5s. The two XML files match ScienceBase's sizes but not its listed MD5s (§2.2).
> - Retained on the Mac in `_source-data/signals-spectral/` (`SHA256SUMS`; `extract-candidates/` holds 48 members unzipped unchanged, with `extract-candidates.SHA256SUMS`). The PDF stays on the Mac only (research stays text-only in the repo).
> - Evidence in the repo: `reviews/evidence/2026-12-04-signals-spectral-assessment/`: `SOURCE-HASHES.txt`; rev 2 `assess_spectral_rev2.py` → `results-rev2.json`; rev 1 `assess_spectral.py` → `results.json` (history); `signals_spectral_sample_check.png`.

## 0. Bottom line

- **Feasible, and small.** The USGS Spectral Library Version 7 (data release doi:10.5066/F7RR1WDJ, published 6 Apr 2017; report DS 1035, doi:10.3133/ds1035) publishes every spectrum as a one-column ASCII text file with a one-line header, beside one wavelength file and one bandpass file per instrument.
- **Recommended samples (D1):** three spectra measured on **the same laboratory instrument** (Beckman 5270, 480 channels, valid data from 0.2481 to 2.976 µm depending on the sample, absolute reflectance), so they compare on one wavelength grid with no resampling:

  | Role | Record (splib07a) | File (in `ASCIIdata_splib07a.zip`) | Spectral purity |
  |---|---|---|---|
  | Clay mineral | Record=5976 "Kaolinite CM9 BECKb AREF" | `ChapterM_Minerals/splib07a_Kaolinite_CM9_BECKb_AREF.txt` | b |
  | Iron oxide | Record=4865 "Hematite GDS27 BECKa AREF" | `ChapterM_Minerals/splib07a_Hematite_GDS27_BECKa_AREF.txt` | a |
  | Green vegetation | Record=21373 "Lawn_Grass GDS91 green BECKa AREF" | `ChapterV_Vegetation/splib07a_Lawn_Grass_GDS91_green_BECKa_AREF.txt` | a |

  Each has an error-bar file (standard deviation of the mean, per channel).
- **Band values, corrected in rev 2 (R1).** Rev 1 bridged deleted channels and claimed 100 % coverage everywhere; that was wrong. With splines kept inside valid runs and coverage computed separately:
  - **57 of 60** sample/band pairs are fully supported. Their averages agree with USGS's published resampled values to ≤ 0.0000055 (Landsat 8 OLI) and ≤ 0.00000019 (Sentinel-2A). This is numerical consistency under one stated method. It does not show how USGS handled gaps, which is undocumented.
  - **3 are withheld:** kaolinite in OLI band 5 (95.35 % covered), Sentinel-2A B8 (80.72 %) and B8A (99.67 %), because kaolinite's deleted run at 0.835–0.843 µm falls under those responses. USGS publishes numbers for them anyway; how USGS handled the missing channels is not documented.
- **The "band value is not the centre value" rule survives:** kaolinite in Landsat 8 band 7 is **0.40712** band-averaged (USGS 0.40712222; rev 2 0.40712251), but the spectrum reads **0.3013** at the band's nominal centre (2.202 µm), because the band straddles kaolinite's 2.165/2.205 µm absorption pair (§7.3, figure).
- **Access is the weak point, not the data.**
  - ScienceBase serves only whole zips. It ignored a 1-byte range request (HTTP 200, full length), so one spectrum cannot be fetched on its own through it. The smallest route to these three spectra is the 21.8 MB measured-spectra zip.
  - ScienceBase shows a bot check to the browser pane; Chad's Chrome passed it without any click from Claude.
- **Rights are now settled for these spectra (§4):** USGS's catalogue entry for this dataset lists public access and the U.S. public-domain licence label, and USGS policy states that USGS-produced data are U.S. public domain. Credit, change disclosure and no-endorsement conditions still apply.
- **Gap: Version 7 sample descriptions were not obtained through the routes assessed.** The downloaded ASCII archive has no HTML descriptions; the report's own website route was not tried. The superseded 2003 descriptions were read and are offered only as labelled fallback (§5, D6).
- **Delivery cost (measured, rev 2.1):** the complete proposed data file (§8.4 schema, all metadata) is **26,115 B raw** with error arrays and **14,820 B** without. Proposed caps: data ≤ 26,500 B, module ≤ 18,500 B (a preview target), first open ≤ 45,000 B (§8.4, D7).
- **Recommended: no band overlay in the first chunk (D5).** It avoids the gap policy, the response-curve bytes and the missing Landsat 9 response functions. If an overlay is wanted later, the rules are in §8.2.
- **Never implies identification.** These stay laboratory references only: no link from a reference curve to any Cape Town pixel, place or Landsat view, and wording that says so (§8.3).

## 1. What was done, by evidence level

| Level | What |
|---|---|
| Documentation checked | USGS Spectroscopy Lab library page; ScienceBase item JSON (parent `5807a2a2e4b0841e59e3a18d`, ASCII `586e8c88e4b0f5ce109fccae`, SPECPR `586e8bf2e4b0f5ce109fcca2`); the two FGDC XML metadata files; **DS 1035 read in full text** for Spectrometers, Sample Naming, Sample Documentation, Purity Codes, Keywords, Side Effects, Wavelength and Bandpass, Data Precision, SPECPR/ASCII formats, File Names (incl. resampling), and Appendix 1 entries for these samples; OFR 03-395 (2003) descriptions of the three samples. **Rev 2:** USGS Science Data Catalog entry for the dataset and USGS "Copyrights and Credits" policy (both read 4 Dec 2026) |
| Response read | ScienceBase HEAD on `ASCIIdata_splib07a.zip`: 200, `Content-Length` 21,812,828, no `Accept-Ranges`. Range `bytes=0-0`: **200 with full length**, connection aborted after headers. SPECPR file URL (other host): fetch refused by the browser (cross-origin), not pursued |
| Bytes fetched | 6 files, 29,429,110 B (§2.1), on Chad's go. None in rev 2 |
| Data parsed | 3 spectra + 3 error-bar files + Beckman wavelength and bandpass; Landsat 8 and Sentinel-2A resampled values, error bars, centres, FWHMs and response functions |
| Derivative validated | Candidate JSON built and measured; 5-decimal rounding error ≤ 0.000005 against the source values (now emitted by the script). Not built into the site |

Compute: Claude Science runs in the cloud workspace (the Mac's compute VM could not see the staged files). `assess_spectral_rev2.py` is the rerunnable form of every §7 number except the §7.2 minima and the rev 1 history (`assess_spectral.py`) and the complete-file sizes in §7.4 (`measure_schema.py`, rev 2.1).

## 2. Retained sample (Mac `_source-data/signals-spectral/`)

### 2.1 Files

| File | Bytes | ScienceBase MD5 | Local MD5 | sha256 (first 8) |
|---|---|---|---|---|
| `ASCIIdata_splib07a.zip` (measured spectra, 3,156 entries) | 21,812,828 | `bfe74068…0a17` | equal | `d2326457` |
| `ASCIIdata_splib07b_rsLandsat8.zip` | 1,366,336 | `df28e91b…2c40` | equal | `638b66a3` |
| `ASCIIdata_splib07b_rsSentinel2.zip` | 1,456,919 | `30a9a7fe…86a7de` | equal | `6fb23fce` |
| `ASCIIdata.xml` (ASCII item metadata) | 41,159 | `5cb7185c…dfb8` | **`3c7be5f9…128c`** | `73f129f8` |
| `USGS_Spectral_Library_Version_7_Data.xml` (parent metadata) | 66,785 | `1390a653…eedca` | **`6a95341c…aab3`** | `18bb5360` |
| `ds1035.pdf` (pubs.usgs.gov) | 4,684,529 | — | — | `ca2d25a0` |

Full hashes: `SOURCE-HASHES.txt` (54 entries; GPT verified all 54 and the 48 zip-member identities). Mac file times 03:19:56–03:20:13 UTC (4 Dec).

### 2.2 The XML checksum mismatch

Both XML files are documents, not data. Their sizes equal ScienceBase's, but their MD5s do not, so **they are not claimed to match the publisher's pins**. ScienceBase's metadata record carries `metd` 2020-09-29, so the listed checksum may predate an in-place metadata update; that is a possibility, not a finding. The local bytes stay retained and labelled. The rights reading no longer rests on them (§4).

### 2.3 Extracted members

48 members of the three zips, unzipped unchanged: for each sample the splib07a spectrum and error bars, the Landsat 8 and Sentinel-2 resampled values and error bars; the Beckman wavelength and bandpass files; all Landsat 8 and Sentinel-2 band-centre, FWHM, response-function and response-grid files.

## 3. Sources and access (checked 4 Dec 2026)

### 3.1 Products in the release

DS 1035 (File Names section) defines:
- **splib07a:** the measured spectra "with native spectrometer characteristics", at their original wavelengths and bandpasses. **This is the reference proposed here.**
- **splib07b:** the same spectra oversampled by "simple cubic-spline interpolation"; the source for every convolved and resampled version. It is interpolated, not measured: **not proposed for display.**
- **Convolved** (`s07_ASD`, `s07_AV##`, `s07_HY07/14`, `s07HYPRN`, `s07CRSMg/j`, `s07_M3t`, `s07_VIMS`) and **resampled** (`s07ASTER`, `s07LSAT8`, `s07SNTL2`, `s07_WV3`) versions. Landsat 8 OLI's seven response functions came from ENVI 5.3 and were found identical to the pre-launch values (Barsi and others, 2014); Sentinel-2's 13 came from ESA (2015).

### 3.2 Access route

- **ScienceBase** serves the ASCII release as per-product zips. There are no per-spectrum files there. A range request was answered with the whole file. The SPECPR bundle's link points to another host that the page cannot reach from script.
- **Bot check:** the browser pane stays on Cloudflare's verification page; Chad's Chrome (extension) passed it with no click from Claude. Chad's standing instruction (4 Dec): open such sites in his Chrome and tell him so he can click the verification himself; turn his VPN on if a site rejects.
- **No account, key or fee** was needed.
- **The interactive library is disabled** (USGS library page). The report's website link (speclab.cr.usgs.gov) was not tried.

### 3.3 What the release does not include

- **No Landsat 9 resampling.** Section 1 shows Landsat 9 OLI-2; the release covers Landsat 8 OLI only.
- **No HTML sample descriptions in the ASCII zip** (§5).
- **Sentinel-2 is Sentinel-2A, ESA 2015 response functions** (DS 1035: 13 bands "from the European Space Agency (ESA, 2015)"; the release's band files are named "Sentinel2"). Later ESA versions and other Sentinel-2 satellites are not represented and were not compared.

## 4. Rights, attribution and citation (revised in rev 2)

- **Dataset-specific record:** USGS's Science Data Catalog entry for doi:10.5066/F7RR1WDJ lists access "public" and the licence `http://www.usa.gov/publicdomain/label/1.0/` (read 4 Dec 2026; GPT read the same entry).
- **General policy:** USGS's "Copyrights and Credits" page states that "USGS-authored or produced data and information are considered to be in the U.S. Public Domain", notes that not all information, illustrations or photographs on its sites are, and asks for credit ("Credit: U.S. Geological Survey").
- **Scope of that finding:** the three **USGS-produced numerical spectra** and their wavelength, bandpass, error-bar and resampled files. It is **not** extended to third-party material such as sample photographs (not used), and the site's own code licence does not apply to the source spectra. No CC licence is claimed.
- **Conditions kept** (release use constraints, both XML files): describe modifications; acknowledge USGS; do not misrepresent the data or imply USGS approval or endorsement. Access constraints: none.
- **What the page would do:** credit USGS; cite the data release and DS 1035; state every change (5-decimal rounding, deleted channels as gaps, displayed range, any band computation by Mother Earth); no endorsement wording.
- **Citations:**
  - Kokaly, R.F., Clark, R.N., Swayze, G.A., Livo, K.E., Hoefen, T.M., Pearson, N.C., Wise, R.A., Benzel, W.M., Lowers, H.A., Driscoll, R.L., and Klein, A.J., 2017, USGS Spectral Library Version 7 Data: U.S. Geological Survey data release, https://dx.doi.org/10.5066/F7RR1WDJ.
  - Kokaly, R.F., and others, 2017, USGS Spectral Library Version 7: U.S. Geological Survey Data Series 1035, 61 p., https://doi.org/10.3133/ds1035.

## 5. Sample identities and descriptions

**What the release itself carries** (header line of each ASCII file, and the file name): record number, title, instrument code, spectral-purity code and measurement keyword. These are exact and are the identities proposed for display.

**Version 7 descriptions were not obtained through the routes assessed.** DS 1035 says the splib07a release "includes an updated set of sample descriptions that supersede earlier versions of the library". The downloaded ASCII zip holds no HTML members; the descriptions are part of the SPECPR bundle (1.5 GB, not downloaded); the report's website route was not tried. **No claim is made that they are available only by downloading 1.5 GB.**

The 2003 descriptions (OFR 03-395, for splib05a) were read. Their fields are below, **labelled superseded**. If D6 uses any of them, the page must say "2003 description (superseded in Version 7)", and nothing in them (the grass-species guess, the picking date, the kaolinite locality) is presented as verified Version 7 metadata.

| | Kaolinite CM9 | Hematite GDS27 | Lawn grass GDS91 (green) |
|---|---|---|---|
| Material | Kaolinite, Al₂Si₂O₅(OH)₄ (phyllosilicate) | Hematite, α-Fe₂O₃ (oxide) | Grass; 2003 text: "probably Kentucky Bluegrass", generic lawn grass |
| Origin (2003) | Clay mineral standard from Ward's Natural Science; locality Mesa Alta, New Mexico | Synthetic: Baker Analyzed Reagent | Picked from the lawn outside the USGS offices, Golden, Colorado, 18 Jun 1991; measured immediately after picking |
| Analyses (2003) | XRD (N. Vergo): well-ordered kaolinite; < 2 µm cut kaolinite + small amount of quartz; XRF composition table | XRD: pure hematite (Konnert and Flohr 1992, unpublished); microscopy: ~200 µm aggregates of 2–3 µm grains | none (plant) |
| 2003 spectroscopic note | none | none | "Very strong chlorophyll absorption in the visible and strong liquid water absorptions near 1, 1.2, 1.5 and 2 microns" |
| Spectral purity (Version 7 title) | **b** | **a** | **a** |
| DS 1035 Appendix 1 | Listed among samples with new ASD (hi-resNG) spectra (affects the ASD record, not this Beckman one) | not found | not found |

**What the purity codes mean (DS 1035):** they are USGS's assessment of **spectral** purity in the 0.2–3 µm range, not a guarantee of chemical purity. "a": the spectrum and sample are pure on the supporting data; a detected contaminant that does not affect the spectrum still rates "a". "b": the spectrum appears pure, but other analyses show contaminants that may change reflectance levels without adding significant features (kaolinite CM9's analyses report a small amount of quartz in the < 2 µm cut).

## 6. What the data mean

### 6.1 Wavelength grid and bandpass (Beckman)

- 480 channels, **0.2051 to 2.9760 µm** (the record's title says "0.2-3.0 microns"), strictly increasing, in **micrometres**.
- **Not uniform:** step median 0.004 µm below 0.4 µm, 0.002 µm at 0.4–0.8 µm, 0.005 µm at 0.8–1.5 µm, 0.010 µm at 1.5–2.5 µm, 0.032 µm above 2.5 µm. FWHM tracks the step (0.0008–0.032 µm). **A display must use the wavelength file, never assume even spacing.**
- Wavelength accuracy (DS 1035): about 0.0005 µm in the near infrared and 0.0002 µm in the visible, "always a small fraction of the bandpass".

### 6.2 Reflectance definition and geometry

- Keyword **AREF** = absolute reflectance (DS 1035). The Beckman spectra "were corrected to absolute reflectance".
- **Geometry (DS 1035):** powders were measured in an integrating-sphere attachment in a 31.7 mm sample cup, "described as biconical reflectance factors (BCRF)" because of the holder walls; rocks over the sphere's port are bihemispherical reflectance (BHR). Kaolinite and hematite are powders on this description. **How the grass was presented on the Beckman is not stated** in what was read and stays unknown.
- **Quantity:** a reflectance factor, **dimensionless**. That is separate from the plot: a 0–1 axis is a display choice. All valid values here lie in 0.0014–0.839; none negative, none above 1.
- **Not comparable without caveat to satellite surface reflectance:** the lab geometry is not a satellite view of a landscape.

### 6.3 File format, deleted channels and error bars

- **Format:** first line a header (e.g. ` splib07a Record=5976: Kaolinite CM9                 BECKb AREF`), then one value per line in scientific notation, one per channel. (DS 1035 describes "one column of values"; it does not mention the header line, which every file has.)
- **Deleted channels:** −1.23×10³⁴; DS 1035 says values from −1.23001×10³⁴ to −1.22999×10³⁴ are deleted, and the set differs per spectrum. Observed, with the resulting valid runs:

  | Sample | Deleted | Deleted runs (µm) | Valid runs (µm, channels) |
  |---|---|---|---|
  | Kaolinite CM9 | 10 | 0.2051–0.2481; 0.4091; 0.8350–0.8430 | 0.2536–0.4071 (47); 0.4111–0.8280 (183); 0.8510–2.9760 (240) |
  | Hematite GDS27 | 6 | 0.2051–0.2421 | 0.2481–2.9760 (474) |
  | Lawn grass GDS91 | 23 | 0.2051–0.3011; 0.4071–0.4111; 2.8480 | 0.3051–0.4051 (34); 0.4128–2.8160 (419); 2.8800–2.9760 (4) |

  The reason for the 0.41, 0.84 and 2.848 µm deletions is not given in what was read. **They stay gaps** (master spec: masks and gaps survive; no interpolation).
- **Error bars:** the provider's **standard deviation of the mean** per channel (DS 1035). That is a repeat-measurement statistic. It does **not** include calibration, geometry, material variability or wavelength uncertainty, and the page must say so wherever the error band appears. Present for all three. Median 0.0016 (kaolinite), 0.0009 (hematite), 0.0011 (grass); maxima 0.0075–0.0109.
- **Error-bar zeros:** the error-bar files hold 0 (not the deleted marker) at some deleted channels: kaolinite 1, grass 16, hematite none; **no valid channel has a zero error bar** (GPT confirmed 0/0/0 valid, 1/0/16 deleted). A reader takes deletion from the spectrum file, never from the error-bar file.
- **Precision (DS 1035):** Beckman target SNR at least 500 at unity reflectance; precision drops slightly at both ends.

### 6.4 Side effects relevant to these samples (DS 1035)

- Adsorbed water gives "an absorption near 3 µm" even for anhydrous minerals; the lab (dry Colorado) sees smaller features than humid sites. Relevant to hematite and kaolinite near 2.8–3 µm.
- Organic contaminants mainly near 3.4 µm (outside the Beckman range).
- Beckman wavelength discrepancies near 1.4 µm led USGS to delete channels or drop spectra in some cases; **none of the three recommended spectra is listed for that** in what was read.

## 7. Measured values (from the retained members)

### 7.1 Per spectrum (`results-rev2.json`)

| | Kaolinite CM9 | Hematite GDS27 | Lawn grass GDS91 |
|---|---|---|---|
| Channels / deleted | 480 / 10 | 480 / 6 | 480 / 23 |
| Valid range (µm) | 0.2536–2.9760 | 0.2481–2.9760 | 0.3051–2.9760 |
| Reflectance min–max | 0.0274–0.7969 | 0.0171–0.8391 | 0.0014–0.7079 |
| Error bar median / max | 0.0016 / 0.0109 | 0.0009 / 0.0075 | 0.0011 / 0.0107 |
| Max 5-dp rounding deviation | 0.000005 | 0.000005 | 0.000005 |

### 7.2 Absorption minima (lowest valid channel in a window; not fitted band centres; `results.json`, rev 1, unchanged)

| Feature | Window (µm) | Minimum at (µm) | Reflectance | Channel FWHM |
|---|---|---|---|---|
| Kaolinite OH, short member | 2.12–2.18 | 2.165 | 0.342 | 10 nm |
| Kaolinite OH, long member | 2.19–2.23 | 2.205 | 0.288 | 10 nm |
| Kaolinite OH ~1.4 µm | 1.38–1.42 | 1.4135 | 0.446 | 5 nm |
| Hematite ferric iron | 0.80–0.95 | 0.871 | 0.231 | 12 nm |
| Grass chlorophyll (red) | 0.62–0.70 | 0.6792 | 0.038 | 1.5 nm |
| Grass leaf water | 1.40–1.50 | 1.4535 | 0.142 | 5 nm |
| Grass leaf water | 1.88–2.00 | 1.935 | 0.042 | 10 nm |

The grass red-edge slope is steepest at **0.730 µm** (central gradient over valid channels in 0.68–0.80 µm; `results-rev2.json`; GPT reproduced it). Positions are channel positions, so their precision is the local step (§6.1).

### 7.3 Band values (rewritten in rev 2; answers R1)

**What was wrong in rev 1 (kept as history in `results.json`):** one cubic spline was fitted across all valid channels, so it bridged kaolinite's internal deleted run at 0.835–0.843 µm; `extrapolate=False` only protects the outside of the valid range. Coverage was computed from that spline's finite values, so it reported 100 % everywhere. The integration also dropped zero-response nodes, which changes the trapezoid intervals and can join separate response lobes.

**Rev 2 method (`assess_spectral_rev2.py`):**
1. Split each spectrum into contiguous valid runs (§6.3). Fit a cubic spline **inside each run only**. This spline is computational processing for band integration; it is never shown as measured data.
2. **Coverage** = exact integral of the piecewise-linear response over the wavelength spans of runs with at least two channels ÷ its integral over the whole response grid. It does not depend on the spline. Out-of-range response counts as unsupported.
3. **Band average** = trapezoid integral over the **full response grid, zero-response nodes kept**, of (within-run spline × response) ÷ the response integral. **Reported only when coverage is complete** (shortfall ≤ 10⁻¹²); otherwise withheld, with its coverage. Nothing is renormalised over the supported part.

**Controls (`results-rev2.json` → `controls`):**

| Control | Rev 1 method | Rev 2 method | Verdict |
|---|---|---|---|
| C1 internal deleted run under a nonzero response (synthetic) | value 5.0, coverage reported 1.0 | withheld, coverage 0.508 | rev 1 fails, rev 2 passes |
| C2 internal zero-response nodes between two lobes (GPT's control, y = x²) | 11.5 | 10.0 (expected 10.0) | rev 1 fails, rev 2 passes |
| C3 zero-response edge nodes, asymmetric response | 2.4286 | 2.5 (expected 2.5) | rev 1 fails, rev 2 passes |
| C4 fully supported real band (grass, Sentinel-2A B5) | 0.1184163 (USGS 0.11850934) | 0.1185094 | rev 1 fails, rev 2 passes |

**Results:**
- **Withheld (coverage incomplete):** kaolinite **OLI band 5** (coverage 0.953461), **Sentinel-2A B8** (0.807218), **B8A** (0.996733). These equal GPT's unsupported fractions (4.654 %, 19.278 %, 0.327 %). USGS publishes values for them (0.79111, 0.79126, 0.79083); they are USGS's processed numbers, and how USGS handled the gap is not documented.
- **Fully supported (57 pairs):** max |rev 2 − USGS| is **0.0000055** for Landsat 8 OLI (hematite band 3; all other OLI pairs ≤ 0.0000033) and **0.00000019** for Sentinel-2A (all three samples). Agreement shows numerical consistency with USGS's processing under this method; it is not an independent validation of USGS's resampling.
- **Centre value versus band value (Landsat 8, fully supported bands):**

  | Sample, band | Nominal centre | Band value (rev 2) | USGS | Spectrum at centre | Centre − band |
  |---|---|---|---|---|---|
  | Kaolinite, band 7 (SWIR-2) | 2.2020 µm | 0.40712 | 0.40712 | 0.30127 | −0.106 |
  | Hematite, band 3 (green) | 0.5614 µm | 0.04819 | 0.04820 | 0.03639 | −0.012 |
  | Grass, band 7 | 2.2020 µm | 0.15417 | 0.15417 | 0.16509 | +0.011 |
  | Grass, band 3 | 0.5614 µm | 0.08620 | 0.08620 | 0.09488 | +0.009 |

  All other fully supported OLI pairs differ by less than 0.004.
- **Figure** (`signals_spectral_sample_check.png`, evidence only; its values are unchanged by rev 2): (a) the three spectra with deleted channels as gaps; (b) kaolinite at 1.93–2.47 µm under the band 7 response, with the band average (0.407) and the centre value (0.301).

### 7.4 Delivery costs

| Item | Bytes |
|---|---|
| Source zip that holds the spectra (one-off acquisition) | 21,812,828 |
| One source spectrum file | 8,225–8,226 |
| **Complete proposed data file** (§8.4 schema: `schema`, wavelengths, three sample blocks with id, record, instrument, quantity, purity, reflectance, stdmean; compact JSON; `measure_schema.py`, rev 2.1) | **26,115 raw** |
| Same without the `stdmean` arrays (D4 omitted) | **14,820 raw** |
| Arrays only, no metadata (rev 1 and rev 2 figure; not the complete file) | 25,789 / 14,481 raw |
| gzip -9 of the arrays-only form (workspace: Python 3.13.18, zlib 1.3.1.zlib-ng) | 7,791 / 5,191 |
| gzip -9 of the arrays-only form (GPT's run: Python 3.9, another zlib build) | 7,744 / 5,158 |
| Landsat 8 response curves, if ever overlaid (7 files on a 1,941-point grid) | not measured; the source files are 33,060 B each. Not proposed (D5) |

Raw sizes are environment-independent and are what the caps use. Compressed sizes depend on the zlib build.

## 8. Display contract (proposal)

### 8.1 What is shown

- **One graph: reflectance factor (dimensionless) against wavelength in micrometres**, linear axes, displayed interval 0.25–3.0 µm (D3), the three curves together, each in its own colour with a text label. Points at the real channel positions; lines only between consecutive valid channels inside a run; gaps at every deleted channel; each curve starts and ends at its real valid endpoints, with nothing extrapolated to the axis limits. No smoothing, no interpolation.
- **Optional error band** (±1 standard deviation of the mean), off by default (D4), with the label "USGS standard deviation of the mean; not total uncertainty".
- **Sample cards:** record title, record number, instrument (Beckman 5270), spectral-purity code with its DS 1035 meaning, keyword AREF with its meaning, measurement geometry (or "not stated" for the grass), and the description source per D6.
- **Readout:** hover or keyboard steps through valid channels: wavelength (4 dp), reflectance (3 dp), error bar. Values are the source's to 5 dp in the data file.
- **Text table** of the features in §7.2, so the content is available without the graph (§8.4 says where it lives).

### 8.2 Band overlay policy (revised in rev 2; D5)

- **Recommended: no overlay in the first chunk.**
- **If an overlay is chosen later:**
  - Only response functions from the release, named exactly: "Landsat 8 OLI (pre-launch response, via ENVI 5.3)" or "Sentinel-2A MSI (ESA 2015 response)". No Landsat 9 overlay unless NASA's OLI-2 response functions are acquired and verified as a separate step.
  - A band value is drawn as a horizontal bar across the band's FWHM, **never a dot at the centre wavelength**.
  - **Affected bands:** a band whose response is not fully covered by valid channels (rev 2 rule) shows **no numeric band average**, only the coverage ("80.7 % of this band's response falls on measured channels; no average shown"). USGS's published number for such a band is not shown as a supported native-data average.
  - Fully supported bands may show the value computed by Mother Earth (rev 2 method) and say so; USGS's resampled value can be cited beside it as the provider's processed number.
  - The response-curve bytes join the first-open budget (§8.4); they are not in the 26,115 B measured above.

### 8.3 Wording that prevents implied identification

- Section intro: "Laboratory reference spectra of three prepared samples. They show what each material's reflectance looks like under lab conditions. They do not show what is on the ground anywhere, and nothing on this page identifies a material in a satellite image."
- No link, marker or shared colour between these curves and section 1's Cape Town views. If section 1 is mentioned, only as "section 1 shows a satellite's bands; this section shows why bands record different materials differently", with the same disclaimer.
- Kaolinite and hematite are named as minerals measured as powders; the grass as one picked sample (2003 description, if D6 uses it).
- Purity "b" for kaolinite is explained, not hidden; "a" is described as USGS's spectral-purity rating, not chemical purity.

### 8.4 Data, loading and failure contract (new in rev 2; answers R2)

**Data identity and validation**
- One data file `assets/signals/spectral/usgs-splib07a-beck-3.json`. The module carries its **sha256 and byte length**; the module itself is SRI-pinned in `signals.html`.
- **Size limit before parsing:** reject when `Content-Length` (if present) or the received byte count exceeds the pinned length; then hash; then parse. A hash mismatch, size overrun or parse error is **terminal** for that open: "Spectral data failed its integrity check; nothing is drawn." No retry loop.
- **Schema checks (all must pass, or terminal "data not valid" state):**
  - top-level keys exactly: `schema` (string, fixed value), `wavelength_um`, and for each of the three samples a block with `id`, `record`, `instrument` = "BECK", `quantity` = "AREF", `purity`, `reflectance`, `stdmean`;
  - sample IDs exactly the three expected, in the expected order;
  - every array exactly 480 elements;
  - wavelengths finite and strictly increasing, first and last equal to the pinned 0.2051 and 2.976;
  - reflectance: `null` or a finite number in [0, 1.5] (a wide sanity bound, not a physical claim);
  - stdmean: `null` exactly where reflectance is `null` (deleted channels never carry an uncertainty), otherwise a finite number ≥ 0; a 0 on a valid channel is shown as "no error estimate", not zero uncertainty;
  - each sample's count of `null` values equal to the pinned deleted count (10, 6, 23).
- The builder writes the file from the retained zips (MD5-checked first) and fails if any of these checks fail on its own output.

**Lifecycle (reuses the section 10 and section 1 lessons)**
- Nothing loads until Open.
- **One deadline** (proposed 15 s) covers module fetch and evaluation, data fetch, size check, hash, parse, validation and graph preparation. Elapsed time is checked again **just before reveal**; past the deadline, the result is discarded and the timeout state shown.
- **Ownership:** each Open creates a generation token. The loader keeps the token before inserting the module script and checks it when the script loads, before the module runs, after each await, and before reveal. Leaving the section, closing it, or `pagehide` invalidates the token and aborts in-flight fetches (`AbortController`); late results are dropped silently and never reveal or change state.
- **Retry and reopen:** after a timeout or network failure the state offers "Try again", which starts a new generation (fresh fetches, `no-store` not required). After an integrity or schema failure, no retry button (the same bytes would fail again); reopening the section re-checks once.
- **What stays available when something fails:**
  - The section intro, the identification disclaimer, the sample cards and the §7.2 feature table are **static HTML in `signals.html`**, so they need neither the module nor the data file.
  - **Module failure:** the static text stays; the graph area shows "The spectrum viewer failed to load".
  - **Data failure (network, timeout, size, hash or schema):** the static text stays; the graph area shows the specific state.
  - **Graph drawing failure** (canvas error after valid data): the readout and graph are withdrawn, the state says "Drawing failed", the static text stays, and the section never shows a ready state.
- Real bfcache restore is a contract requirement here, not a tested claim; tests use synthetic `pagehide`.

**Caps (D7, revised):** the caps must add up.
- **Measured (rev 2.1), complete file in the exact representation below:** 26,115 B raw with error arrays; 14,820 B without.
- **Representation fixed for the builder:** UTF-8 JSON, compact separators, ASCII-escaped, no trailing newline; top-level keys in order `schema` ("me-signals-spectral-1"), `wavelength_um`, `kaolinite`, `hematite`, `grass`; each sample block in order `id` ("kaolinite-cm9", "hematite-gds27", "grass-gds91"), `record` (integer), `instrument` ("BECK"), `quantity` ("AREF"), `purity`, `reflectance`, `stdmean` (left out entirely if D4 omits error bars). A different encoding would need its own measurement.
- **Proposed: data ≤ 26,500 B, module ≤ 18,500 B, first open ≤ 45,000 B** (module + data file; the static text is part of `signals.html`, not first-open bytes). The two maxima add up to the combined cap. The data file's exact length is pinned anyway, so the data cap only bounds a later revision.
- **The module figure is a preview target, not a measurement.** The section 1 module (24,231 B) did more (four pictures, masks, overlays); this one draws one graph with a readout.
- **Alternatives:** without error bars, data ≤ 15,000 B and the same 18,500 B module (33,500 B first open); or a 40,000 B first-open cap, which leaves **13,885 B** for the module with error bars (40,000 − 26,115).

### 8.5 Validation set for the later build

- **Builder:** reproduces the data file byte for byte from the retained zips (zip MD5 first); checks every value against the source to 5 dp; deleted channels become `null`, never 0; runs the §8.4 schema checks on its own output.
- **Band function (only if D5 adds an overlay):** the four rev 2 controls (C1–C4), each proven to fail on rev 1's method.
- **Data-contract breaks that must fail:** a deleted value let through as a number; a `null` reflectance with a numeric stdmean; a 479-element array; non-increasing wavelengths; a wrong sample ID; a tampered byte (hash); an oversized body (size check before parse).
- **Display breaks that must fail:** wavelengths assumed uniform; a line drawn across a gap; a curve extended to the axis limits; a band value taken at the centre wavelength (if D5).
- **Lifecycle tests:** deadline including the pre-reveal check; generation invalidation on close, leave and `pagehide` before module evaluation and during data loading; retry after timeout; no retry after integrity failure; static text present after module, data and drawing failures; no ready state after a drawing failure.
- **Selection:** the shared Signals navigation and catalogue suites run because `signals.html` changes; other sections reused by the testing rule; Animals not run.

## 9. Bounded build proposal (for a later go; nothing is authorised)

- **New:** `signals-spectral.js`; `assets/signals/spectral/usgs-splib07a-beck-3.json` (~26 KB); `phase1/signals/build_spectral.py` and its test; `phase1/signals-spectral-ui.test.cjs`.
- **Edited:** `signals.html` (catalogue line for section 2, the static section text and table, the loader), `sources.html` (`#signals-spectral`), `REGISTER.md`, the release manifest.
- **Hub:** unchanged. No collector, schedule, account or recurring cost.
- **Order:** GPT's recheck → Chad's decisions → branch preview → GPT → RC → Chad's own Approve line → release → records.

## 10. Decisions for Chad (after GPT's recheck)

- **D1 Samples:** Kaolinite CM9, Hematite GDS27, Lawn grass GDS91 green, all Beckman (recommended). Alternatives: two of the three; or swap one for a soil from chapter S (210 entries; **none checked here**, so a swap needs a short addendum).
- **D2 Instrument:** Beckman for all three (recommended; one grid). Kaolinite also has ASD (hi-resNG) and Nicolet spectra, but hematite and the grass do not here, so mixing would mean different grids and geometries.
- **D3 Displayed interval:** 0.25–3.0 µm (recommended), with each curve shown only between its real valid endpoints (0.2481/0.2536/0.3051 to 2.976 µm) and its gaps; or 0.35–2.5 µm to match satellite reflective bands.
- **D4 Error band:** available, off by default, labelled as the standard deviation of the mean (recommended); or always on; or omitted (data 14,820 B instead of 26,115 B).
- **D5 Overlay:** **none in the first chunk (recommended)**; or later, Landsat 8 OLI or Sentinel-2A (ESA 2015) under §8.2's affected-band rule, with the response bytes added to the budget; or Landsat 9 after its own acquisition and check.
- **D6 Descriptions:** record titles + DS 1035 definitions, plus the 2003 descriptions clearly labelled "2003 description (superseded in Version 7)" (recommended); or titles only; or try the report's website route for Version 7 text as a separate small step.
- **D7 Caps (rev 2.1):** data ≤ 26,500 B, module ≤ 18,500 B as a preview target, first open ≤ 45,000 B (recommended); or, without error bars, data ≤ 15,000 B with the same module target; or first open ≤ 40,000 B with the module limited to 13,885 B (with error bars).

## 11. Open items

- Version 7 sample descriptions not obtained; the report's website route not tried.
- XML MD5 mismatch (§2.2), cause not established; the files are not claimed to match the publisher's pins.
- How the grass sample was presented on the Beckman not established.
- Cause of the 0.41, 0.84 and 2.848 µm deletions not established.
- How USGS handled the missing channels in its resampled values for kaolinite's OLI band 5, Sentinel-2A B8 and B8A is not documented (those values are withheld, §7.3).
- Sentinel-2 responses are Sentinel-2A, ESA 2015; later versions and satellites not compared.
- Landsat 9 OLI-2 response functions not acquired.
- **Closed in rev 2:** licence wording (§4).
- Not claimed: Landsat 9 data, second engine, phone, screen reader, real bfcache, slow-network or hardware validation.

## 12. Sources

- USGS Spectroscopy Lab, "USGS Spectral Library" page (read 4 Dec 2026).
- Kokaly and others (2017), USGS Spectral Library Version 7 Data, doi:10.5066/F7RR1WDJ: ScienceBase items `5807a2a2e4b0841e59e3a18d`, `586e8c88e4b0f5ce109fccae`, `586e8bf2e4b0f5ce109fcca2`; `ASCIIdata.xml`, `USGS_Spectral_Library_Version_7_Data.xml`.
- USGS Science Data Catalog entry for the dataset: https://data.usgs.gov/datacatalog/data/USGS%3A5807a2a2e4b0841e59e3a18d (read 4 Dec 2026).
- USGS, "Copyrights and Credits": https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits (read 4 Dec 2026). GPT also cites the USGS FAQ https://www.usgs.gov/faqs/are-usgs-reportspublications-copyrighted (not read by Claude).
- Kokaly and others (2017), DS 1035, doi:10.3133/ds1035 (`ds1035.pdf`, read in full text for the sections listed in §1).
- Clark and others (2003), USGS OFR 03-395, sample descriptions `DESCRIPT/M/kaolinite_cm9.html`, `DESCRIPT/M/hematite_gds27.html`, `DESCRIPT/V/lawn_grass_gds91.html` (read 4 Dec 2026).
- SIGNALS master spec rev 1, section 2, Access audit, Shared implementation contract, Chunk order; `SIGNALS-SCOPE-AND-SEQUENCE.md`.
- GPT's review and evidence (filed, §header).

## 13. Changes

**Rev 2.1 (addendum):** complete data file measured (`measure_schema.py` → `schema-size-rev2-1.json`: 26,115 / 14,820 B); §0, §7.4, §8.2, §8.4 (representation fixed, caps), D4, D7 updated; error-band label; "handled the missing channels" wording (§0, §11). Nothing else changed.

**Rev 2, from rev 1:**

- **R1:** §0, §7.3, §8.2, §8.5, D5 and §11; new `assess_spectral_rev2.py` / `results-rev2.json` with per-run splines, independent coverage, full-grid integration, withholding and controls C1–C4. Rev 1's claims "21/21 ≤ 0.000008", "39/39 ≤ 0.00026" and "Response coverage 100 % in every band" are withdrawn; they remain in rev 1 (`8d9dbf1`) and `results.json` as history.
- **R2:** §8.4 rewritten (identity pin, schema, size-before-parse, deadline, ownership, cancellation, retry, fallbacks, caps that add up); §8.5 data-contract and lifecycle breaks; §9 data file name; D7.
- **Rights:** §4 rewritten with the catalogue licence and USGS policy; §2.2 and §11 updated.
- **Records:** §5 description availability wording and purity meaning; §6.2 quantity versus plot range; §6.3 valid runs table, error-bar meaning; §7.1 rounding row; §7.2 red edge now emitted; §7.4 compression environments and response-curve bytes; D3 real endpoints; §3.3 and §8.2 "Sentinel-2A, ESA 2015"; §1 "every number" statement narrowed to what each script emits.
