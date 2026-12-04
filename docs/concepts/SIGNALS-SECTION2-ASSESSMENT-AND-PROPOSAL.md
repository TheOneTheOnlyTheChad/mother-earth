# SIGNALS section 2, Spectral fingerprints: assessment and bounded proposal (rev 1, for GPT's independent review)

4 Dec 2026, Claude. Docs-only assessment, on Chad's go of 4 Dec 2026 ("Go: section 2, Spectral fingerprints — docs-only assessment and bounded proposal for GPT review. Assess two or three documented USGS spectral-library samples … Before source downloads, tell me the exact files, purpose and expected total size. No whole-library download or build."). Times are UTC unless marked SAST (UTC + 2). **Nothing is built, merged or deployed. No samples are chosen: the three below are a recommendation (D1).**

> **Sample:** Chad approved the download at the Mac on 4 Dec 2026 ("yes you can download all and i am at the mac"), replying to a stated list of files, purpose and size (under 1 MB if partial reads worked, about 29 MB if not).
> - Partial reads did not work (§3.2), so the fallback was used: the whole measured-spectra ASCII zip (21.8 MB), two resampled-sensor zips, two metadata XML files and the report PDF. **29,429,110 B in total.** The whole library (5.48 GB) and the 1.5 GB SPECPR bundle were **not** downloaded.
> - The three data zips match ScienceBase's published MD5s. The two XML files match ScienceBase's sizes but not its listed MD5s (§2.2).
> - Retained on the Mac in `_source-data/signals-spectral/` (`SHA256SUMS`; `extract-candidates/` holds 48 members unzipped unchanged, with `extract-candidates.SHA256SUMS`). The PDF stays on the Mac only (research stays text-only in the repo).
> - Evidence in the repo: `reviews/evidence/2026-12-04-signals-spectral-assessment/`: `SOURCE-HASHES.txt`, `assess_spectral.py` (reproduces every number in §7 from the retained members), `results.json` (its output), `signals_spectral_sample_check.png`.

## 0. Bottom line

- **Feasible, and small.** The USGS Spectral Library Version 7 (data release doi:10.5066/F7RR1WDJ, published 6 Apr 2017; report DS 1035, doi:10.3133/ds1035) publishes every spectrum as a one-column ASCII text file with a one-line header, beside one wavelength file and one bandpass file per instrument.
- **Recommended samples (D1):** three spectra measured on **the same laboratory instrument** (Beckman 5270, 480 channels, 0.2051–2.976 µm, absolute reflectance), so they compare on one wavelength grid with no resampling:

  | Role | Record (splib07a) | File (in `ASCIIdata_splib07a.zip`) | Purity |
  |---|---|---|---|
  | Clay mineral | Record=5976 "Kaolinite CM9 BECKb AREF" | `ChapterM_Minerals/splib07a_Kaolinite_CM9_BECKb_AREF.txt` | b |
  | Iron oxide | Record=4865 "Hematite GDS27 BECKa AREF" | `ChapterM_Minerals/splib07a_Hematite_GDS27_BECKa_AREF.txt` | a |
  | Green vegetation | Record=21373 "Lawn_Grass GDS91 green BECKa AREF" | `ChapterV_Vegetation/splib07a_Lawn_Grass_GDS91_green_BECKa_AREF.txt` | a |

  Each has an error-bar file (standard deviation of the mean, per channel).
- **Values reproduce.** Integrating these measured spectra against the release's own Landsat 8 OLI response functions reproduces USGS's published resampled values to **≤ 0.000008** reflectance (21/21 band values), and its Sentinel-2 values to **≤ 0.00026** (39/39) (§7.3).
- **The "band value is not the centre value" rule is real here:** kaolinite in Landsat 8 band 7 (2.11–2.29 µm) is **0.407** band-averaged, but the spectrum reads **0.301** at the band's nominal centre (2.202 µm), because the band straddles kaolinite's 2.165/2.205 µm absorption pair (§7.3, figure).
- **Access is the weak point, not the data.**
  - ScienceBase serves only whole zips. It ignored a 1-byte range request (HTTP 200, full length), so one spectrum cannot be fetched on its own. The smallest route to these three spectra is the 21.8 MB measured-spectra zip.
  - ScienceBase shows a bot check to the browser pane; Chad's Chrome passed it without any click from Claude.
  - The old interactive viewer is disabled (USGS page). The report's own website link (speclab.cr.usgs.gov) was not tried.
- **Gap: the Version 7 sample descriptions are not in the ASCII release.** They are inside the 1.5 GB SPECPR bundle (not downloaded). The report says Version 7's descriptions supersede the earlier ones. The 2003 descriptions (USGS OFR 03-395, splib05a) are public web pages, read for this assessment and labelled as superseded (§5, D6).
- **Delivery cost (measured):** a display derivative of all three spectra with error bars on the shared wavelength grid is **25,789 B raw, 7,791 B gzip**; without error bars 14,481 / 5,191 B (§7.4).
- **Band overlays (optional, D5):** the release includes verified Landsat 8 OLI (7 bands) and Sentinel-2 MSI (13 bands) response functions and resampled values. **It has nothing for Landsat 9**, which section 1 shows; a Landsat 9 overlay would need NASA's Landsat 9 OLI-2 response functions, not acquired or verified here.
- **Never implies identification.** The proposal keeps these as laboratory references only: no link from a reference curve to any Cape Town pixel, place or Landsat view, and wording that says so (§8.3).

## 1. What was done, by evidence level

| Level | What |
|---|---|
| Documentation checked | USGS Spectroscopy Lab library page; ScienceBase item JSON (parent `5807a2a2e4b0841e59e3a18d`, ASCII `586e8c88e4b0f5ce109fccae`, SPECPR `586e8bf2e4b0f5ce109fcca2`); the two FGDC XML metadata files; **DS 1035 read in full text** for Spectrometers, Sample Naming, Sample Documentation, Purity Codes, Keywords, Side Effects, Wavelength and Bandpass, Data Precision, SPECPR/ASCII formats, File Names (incl. resampling), and Appendix 1 entries for these samples; OFR 03-395 (2003) descriptions of the three samples |
| Response read | ScienceBase HEAD on `ASCIIdata_splib07a.zip`: 200, `Content-Length` 21,812,828, no `Accept-Ranges`. Range `bytes=0-0`: **200 with full length**, connection aborted after headers. SPECPR file URL (other host): fetch refused by the browser (cross-origin), not pursued |
| Bytes fetched | 6 files, 29,429,110 B (§2.1), on Chad's go |
| Data parsed | 3 spectra + 3 error-bar files + Beckman wavelength and bandpass; Landsat 8 and Sentinel-2 resampled values, error bars, centres, FWHMs and response functions |
| Derivative validated | Candidate JSON built and measured; 5-decimal rounding error ≤ 0.000005 against the source values. Not built into the site |

Compute: Claude Science runs in the cloud workspace (the Mac's compute VM could not see the staged files). `assess_spectral.py` is the consolidated, rerunnable form.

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

Full hashes: `SOURCE-HASHES.txt`. Mac file times 03:19:56–03:20:13 UTC (4 Dec).

### 2.2 The XML checksum mismatch

Both XML files are documents, not data. Their sizes equal ScienceBase's, but their MD5s do not. ScienceBase's metadata record carries `metd` 2020-09-29, so the listed checksum may predate an in-place metadata update; that is a possibility, not a finding. No value in this assessment comes from the XML files except the use-constraint and access-constraint wording (§4), which is the same in both.

### 2.3 Extracted members

48 members of the three zips, unzipped unchanged: for each sample the splib07a spectrum and error bars, the Landsat 8 and Sentinel-2 resampled values and error bars; the Beckman wavelength and bandpass files; all Landsat 8 and Sentinel-2 band-centre, FWHM, response-function and response-grid files. `extract-candidates.SHA256SUMS` passes 48/48 in the workspace.

## 3. Sources and access (checked 4 Dec 2026)

### 3.1 Products in the release

DS 1035 (File Names section) defines:
- **splib07a:** the measured spectra "with native spectrometer characteristics", at their original wavelengths and bandpasses. **This is the reference proposed here.**
- **splib07b:** the same spectra oversampled by "simple cubic-spline interpolation" (finer sampling for Beckman and AVIRIS); the source for every convolved and resampled version. It is interpolated, not measured: **not proposed for display.**
- **Convolved** (`s07_ASD`, `s07_AV##`, `s07_HY07/14`, `s07HYPRN`, `s07CRSMg/j`, `s07_M3t`, `s07_VIMS`): spectra convolved to other spectrometers.
- **Resampled** (`s07ASTER`, `s07LSAT8`, `s07SNTL2`, `s07_WV3`): spectra resampled to broadband sensor response functions. Landsat 8 OLI's seven response functions "came from" ENVI 5.3 and were compared to the pre-launch values (Barsi and others, 2014) "and found to be identical"; Sentinel-2 MSI's 13 came from ESA (2015).

### 3.2 Access route

- **ScienceBase** (`www.sciencebase.gov`) serves the ASCII release as per-product zips. There are no per-spectrum files. A range request was answered with the whole file, so partial reads are not available. The SPECPR bundle's link points to another host (`sciencebase.usgs.gov/manager/…`) that the page cannot reach from script.
- **Bot check:** the browser pane stays on Cloudflare's "Performing security verification" page; Chad's Chrome (extension) passed it with no click from Claude. Chad's standing instruction (4 Dec): open such sites in his Chrome and tell him so he can click the human-verification button; turn his VPN on if a site rejects.
- **No account, key or fee** was needed. `accconst` in both XML files: "none".
- **The interactive library is disabled:** the USGS library page says the interactive USGS Spectral Library "has been temporarily disabled" and redirects there.

### 3.3 What the release does not include

- **No Landsat 9 resampling.** Section 1 shows Landsat 9 OLI-2. The release covers Landsat 8 OLI only.
- **No per-sample HTML in the ASCII zip** (§5).
- **Sentinel-2 response functions are ESA's 2015 version** (DS 1035). ESA has published later versions and further satellites since; not checked here.

## 4. Rights, attribution and citation

- **Use constraints** (both XML files, verbatim in substance): no guarantee of accuracy; a user who modifies the data must describe the modifications; "Acknowledgment of the U.S. Geological Survey would be appreciated in products derived from these data"; the user agrees not to misrepresent the data or imply that changes were approved or endorsed by USGS.
- **Access constraints:** none.
- **Licence wording:** neither XML file nor the library page names a licence (no "public domain" or CC statement was found in what was read). USGS's general policy on USGS-authored works was **not** read for this assessment; it is an open item (§11), not a basis for any claim here.
- **What the page would have to do:** credit USGS and cite both the data release and DS 1035; state every change (rounding to 5 decimals, deleted channels shown as gaps, wavelength range shown, any band averaging computed by Mother Earth); never suggest USGS endorsement.
- **Citations:**
  - Kokaly, R.F., Clark, R.N., Swayze, G.A., Livo, K.E., Hoefen, T.M., Pearson, N.C., Wise, R.A., Benzel, W.M., Lowers, H.A., Driscoll, R.L., and Klein, A.J., 2017, USGS Spectral Library Version 7 Data: U.S. Geological Survey data release, https://dx.doi.org/10.5066/F7RR1WDJ.
  - Kokaly, R.F., and others, 2017, USGS Spectral Library Version 7: U.S. Geological Survey Data Series 1035, 61 p., https://doi.org/10.3133/ds1035.
- **Landsat 8 response functions** (if D5 uses them) are cited through the release (Barsi and others, 2014); **Sentinel-2's** through ESA (2015) as the release states.

## 5. Sample identities and descriptions

**What the release itself carries** (header line of each ASCII file, and the file name): record number, title, instrument code, purity code and measurement keyword. These are exact and are the identities proposed for display.

**The Version 7 descriptions are not available without the 1.5 GB SPECPR bundle.** DS 1035: "The splib07a release of the library includes an updated set of sample descriptions that supersede earlier versions of the library". The 2003 descriptions (OFR 03-395, for splib05a) were read; their fields are below, **labelled superseded**. If D6 chooses to show any of them, the page must say they are the 2003 descriptions.

| | Kaolinite CM9 | Hematite GDS27 | Lawn grass GDS91 (green) |
|---|---|---|---|
| Material | Kaolinite, Al₂Si₂O₅(OH)₄ (phyllosilicate) | Hematite, α-Fe₂O₃ (oxide) | Grass, "probably Kentucky Bluegrass", generic lawn grass |
| Origin (2003) | Clay mineral standard from Ward's Natural Science; locality Mesa Alta, New Mexico | Synthetic: Baker Analyzed Reagent | Picked from the lawn outside the USGS offices, Golden, Colorado, 18 Jun 1991; measured immediately after picking |
| Analyses (2003) | XRD (N. Vergo): well-ordered kaolinite; < 2 µm cut kaolinite + small amount of quartz; XRF composition table | XRD: pure hematite (Konnert and Flohr 1992, unpublished); microscopy: ~200 µm aggregates of 2–3 µm grains | none (plant) |
| 2003 spectroscopic note | none | none | "Very strong chlorophyll absorption in the visible and strong liquid water absorptions near 1, 1.2, 1.5 and 2 microns" |
| Purity code (Version 7 title) | **b** (appears pure; contaminants may change reflectance level but add no significant features) | **a** (pure) | **a** |
| DS 1035 Appendix 1 | Listed among samples with new ASD (hi-resNG) spectra (affects the ASD record, not this Beckman one) | not found | not found |

Purity definitions are DS 1035's (Spectrometer and Purity Codes).

## 6. What the data mean

### 6.1 Wavelength grid and bandpass (Beckman)

- 480 channels, **0.2051 to 2.9760 µm** (the record's title says "0.2-3.0 microns"), strictly increasing, in **micrometres**.
- **Not uniform:** step median 0.004 µm below 0.4 µm, 0.002 µm at 0.4–0.8 µm, 0.005 µm at 0.8–1.5 µm, 0.010 µm at 1.5–2.5 µm, 0.032 µm above 2.5 µm. FWHM tracks the step (0.0008–0.032 µm). **A display must use the wavelength file, never assume even spacing.**
- Wavelength accuracy (DS 1035): about 0.0005 µm in the near infrared and 0.0002 µm in the visible, "always a small fraction of the bandpass".

### 6.2 Reflectance definition and geometry

- Keyword **AREF** = absolute reflectance (DS 1035). The Beckman spectra "were corrected to absolute reflectance".
- **Geometry (DS 1035):** powders were measured in an integrating-sphere attachment in a 31.7 mm sample cup, "described as biconical reflectance factors (BCRF)" because of the holder walls; rocks over the sphere's port are bihemispherical reflectance (BHR). Kaolinite and hematite are powders on this description. **How the grass was presented on the Beckman is not stated** in what was read (open item).
- **Unit:** dimensionless reflectance factor, 0–1. All valid values here lie in 0.0014–0.839; none negative, none above 1.
- **Not comparable without caveat to Landsat surface reflectance:** the lab geometry (integrating sphere, sample cup) is not a satellite view of a landscape.

### 6.3 File format, deleted channels and error bars

- **Format:** first line a header (e.g. ` splib07a Record=5976: Kaolinite CM9                 BECKb AREF`), then one value per line in scientific notation, one per channel. (DS 1035 describes "one column of values"; it does not mention the header line, which every file has.)
- **Deleted channels:** −1.23×10³⁴; DS 1035 says values from −1.23001×10³⁴ to −1.22999×10³⁴ are deleted, and the set differs per spectrum. Observed:

  | Sample | Deleted | Runs (µm) |
  |---|---|---|
  | Kaolinite CM9 | 10 | 0.2051–0.2481; 0.4091; 0.8350–0.8430 |
  | Hematite GDS27 | 6 | 0.2051–0.2421 |
  | Lawn grass GDS91 | 23 | 0.2051–0.3011; 0.4071–0.4111; 2.8480 |

  The reason for the 0.41, 0.84 and 2.848 µm deletions is not given in what was read. **They must stay gaps** (master spec: masks and gaps survive; no interpolation).
- **Error bars:** "the standard deviation of the mean" per channel (DS 1035). Present for all three. Median 0.0016 (kaolinite), 0.0009 (hematite), 0.0011 (grass); maxima 0.0075–0.0109. Error-bar files hold 0 (not the deleted marker) at some deleted channels: kaolinite 1, grass 16, hematite none; **no valid channel has a zero error bar** (`errorbar_zero_on_valid` = 0 for all three). A reader must take deletion from the spectrum file, not the error-bar file.
- **Precision (DS 1035):** Beckman target SNR at least 500 at unity reflectance; precision drops slightly at both ends.

### 6.4 Side effects relevant to these samples (DS 1035)

- Adsorbed water gives "an absorption near 3 µm" even for anhydrous minerals; the lab (dry Colorado) sees smaller features than humid sites. Relevant to hematite and kaolinite near 2.8–3 µm.
- Organic contaminants mainly near 3.4 µm (outside the Beckman range).
- Beckman wavelength discrepancies near 1.4 µm led USGS to delete channels or drop spectra in some cases; **none of the three recommended spectra is listed for that** in what was read.

## 7. Measured values (from the retained members; `assess_spectral.py` → `results.json`)

### 7.1 Per spectrum

| | Kaolinite CM9 | Hematite GDS27 | Lawn grass GDS91 |
|---|---|---|---|
| Channels / deleted | 480 / 10 | 480 / 6 | 480 / 23 |
| Valid range (µm) | 0.2536–2.9760 | 0.2481–2.9760 | 0.3051–2.9760 |
| Reflectance min–max | 0.0274–0.7969 | 0.0171–0.8391 | 0.0014–0.7079 |
| Error bar median / max | 0.0016 / 0.0109 | 0.0009 / 0.0075 | 0.0011 / 0.0107 |

### 7.2 Absorption minima (lowest valid channel in a window; not fitted band centres)

| Feature | Window (µm) | Minimum at (µm) | Reflectance | Channel FWHM |
|---|---|---|---|---|
| Kaolinite OH, short member | 2.12–2.18 | 2.165 | 0.342 | 10 nm |
| Kaolinite OH, long member | 2.19–2.23 | 2.205 | 0.288 | 10 nm |
| Kaolinite OH ~1.4 µm | 1.38–1.42 | 1.4135 | 0.446 | 5 nm |
| Hematite ferric iron | 0.80–0.95 | 0.871 | 0.231 | 12 nm |
| Grass chlorophyll (red) | 0.62–0.70 | 0.6792 | 0.038 | 1.5 nm |
| Grass leaf water | 1.40–1.50 | 1.4535 | 0.142 | 5 nm |
| Grass leaf water | 1.88–2.00 | 1.935 | 0.042 | 10 nm |

The grass red-edge slope is steepest at 0.730 µm. Positions are channel positions, so their precision is the local step (§6.1), not better.

### 7.3 Band values: reproduction and the centre-value trap

Method (Claude's): cubic spline through the valid splib07a channels (no extrapolation), multiplied by each response function on its own 0.001 µm grid, trapezoid-integrated and divided by the integrated response. USGS made its resampled values from splib07b (DS 1035), which is itself a cubic-spline oversampling of splib07a, so the two methods should agree; they do.

- **Landsat 8 OLI, 7 bands × 3 samples:** max |ours − USGS| = **0.000008** (kaolinite band 5); the other 20 differ by less than 0.0000005 (0 at 6 decimals). Response coverage 100 % in every band.
- **Sentinel-2 MSI, 13 bands × 3 samples:** max |ours − USGS| = **0.00026** (kaolinite); hematite 0.000021, grass 0.000093. No deleted values in the resampled files.
- **Centre value versus band value (Landsat 8):**

  | Sample, band | Nominal centre | Band value (USGS = ours) | Spectrum at centre | Difference |
  |---|---|---|---|---|
  | Kaolinite, band 7 (SWIR-2) | 2.2020 µm | 0.4071 | 0.3013 | −0.106 |
  | Hematite, band 3 (green) | 0.5614 µm | 0.0482 | 0.0364 | −0.012 |
  | Grass, band 7 | 2.2020 µm | 0.1542 | 0.1651 | +0.011 |
  | Grass, band 3 | 0.5614 µm | 0.0862 | 0.0949 | +0.009 |

  All other band/sample pairs differ by less than 0.004.
- **Figure** (`signals_spectral_sample_check.png`, evidence only): (a) the three spectra with deleted channels as gaps; (b) kaolinite at 1.93–2.47 µm under the band 7 response, with the band average and the centre value.

### 7.4 Delivery costs

| Item | Bytes |
|---|---|
| Source zip that holds the spectra (one-off acquisition) | 21,812,828 |
| One source spectrum file | 8,225–8,226 |
| Candidate derivative, 3 spectra + error bars + wavelengths (JSON, 5 dp, null = deleted) | **25,789 raw / 7,791 gzip** |
| Same without error bars | 14,481 / 5,191 |
| Landsat 8 band table (7 centres, FWHM, 3 × 7 values) | under 1 KB (estimate from the 182–183 B source files; not built) |

Rounding to 5 decimals changes no value by more than 0.000005, below every error bar.

## 8. Display contract (proposal)

### 8.1 What is shown

- **One graph: reflectance (absolute, 0–1) against wavelength in micrometres**, linear axes, 0.25–3.0 µm, the three curves together, each in its own colour with a text label. Points at the real channel positions; lines only between valid channels; gaps at every deleted channel. No smoothing, no interpolation.
- **Optional error band** (±1 standard deviation of the mean), off by default (D4).
- **Sample cards:** record title, record number, instrument (Beckman 5270), purity code with its DS 1035 meaning, keyword AREF with its meaning, measurement geometry, and the description source per D6.
- **Readout:** hover or keyboard steps through channels: wavelength (4 dp), reflectance (3 dp), error bar. Values are the source's to 5 dp in the data file.
- **Text table** of the features in §7.2 and, with D5, the band table, so the content is available without the graph.

### 8.2 Optional band overlay (D5)

- Shaded response functions from the release (Landsat 8 OLI 7 bands and/or Sentinel-2 13 bands), with the band value drawn as a horizontal bar across the band's FWHM, **never a dot at the centre wavelength**.
- Band values are the release's resampled values (reproduced in §7.3), labelled "band average (USGS resampled, Landsat 8 OLI pre-launch response)".
- No Landsat 9 overlay unless NASA's OLI-2 response functions are acquired and verified as a separate step.

### 8.3 Wording that prevents implied identification

- Section intro: "Laboratory reference spectra of three prepared samples. They show what each material's reflectance looks like under lab conditions. They do not show what is on the ground anywhere, and nothing on this page identifies a material in a satellite image."
- No link, marker or shared colour between these curves and section 1's Cape Town views. If section 1 is mentioned, only as "section 1 shows a satellite's bands; this section shows why bands record different materials differently", with the same disclaimer.
- Kaolinite and hematite are named as minerals measured as powders; the grass as one picked sample measured in 1991.
- Purity "b" for kaolinite is explained, not hidden.

### 8.4 Lifecycle and caps

Reuse the section 10/1 contract: nothing loads until Open; one lazily loaded SRI-pinned module; one data file; a load failure leaves the text table. Proposed caps (D7): module ≤ 25,000 B; first open ≤ 40,000 B (module + data with error bars, uncompressed).

### 8.5 Validation set for the later build

- Builder reproduces the derivative byte for byte from the retained zips (zip MD5 checked first), and checks every value against the source to 5 dp; deleted channels become `null`, never 0.
- Break controls that must fail: a deleted value let through as a number; wavelengths assumed uniform; a band value taken at the centre wavelength; an interpolated value inside a gap.
- UI suite: labels, gap rendering, readout, error-band toggle, disclaimer present, failure states, keyboard path. Shared Signals navigation/catalogue suites run because `signals.html` changes; other sections reused by the testing rule; Animals not run.

## 9. Bounded build proposal (for a later go; nothing is authorised)

- **New:** `signals-spectral.js`; `assets/signals/spectral/` (one JSON, ~26 KB; plus band table if D5); `phase1/signals/build_spectral.py` and its test; `phase1/signals-spectral-ui.test.cjs`.
- **Edited:** `signals.html` (catalogue line for section 2, section, loader), `sources.html` (`#signals-spectral`), `REGISTER.md`.
- **Hub:** unchanged. No collector, schedule, account or recurring cost.
- **Order:** GPT's review → Chad's decisions → branch preview → GPT → RC → Chad's own Approve line → release → records.

## 10. Decisions for Chad (after GPT's review)

- **D1 Samples:** Kaolinite CM9, Hematite GDS27, Lawn grass GDS91 green, all Beckman (recommended). Alternatives: two of the three; or swap one for a soil from chapter S (210 entries; **none checked here**, so a swap needs a short addendum).
- **D2 Instrument:** Beckman for all three (recommended; one grid, 0.25–3.0 µm). Kaolinite also has ASD (hi-resNG) and Nicolet spectra, but hematite and the grass do not here, so mixing would mean different grids and geometries.
- **D3 Range:** 0.25–3.0 µm (recommended, the whole valid range); or 0.35–2.5 µm to match satellite reflective bands.
- **D4 Error band:** available, off by default (recommended); or always on; or omitted (saves ~11 KB raw).
- **D5 Overlay:** none in the first chunk; or Landsat 8 OLI from the release (recommended if wanted: verified here, and the bands most people know); or Sentinel-2 (ESA 2015 functions); or Landsat 9 later after its own acquisition and check.
- **D6 Descriptions:** record titles + DS 1035 definitions only, plus the 2003 descriptions clearly labelled "2003 description (superseded in Version 7)" (recommended); or titles only; or acquire the 1.5 GB SPECPR bundle for the Version 7 text (not recommended for three samples).
- **D7 Caps:** module 25,000 B; first open 40,000 B.

## 11. Open items

- Version 7 sample descriptions not read (in the SPECPR bundle only).
- Licence wording: USGS's general policy on USGS-authored data not read; the release itself states use constraints, not a licence.
- XML MD5 mismatch (§2.2), cause not established.
- How the grass sample was presented on the Beckman (cup, leaves, stack) not established.
- Cause of the 0.41, 0.84 and 2.848 µm deletions not established.
- Report's website link (speclab.cr.usgs.gov) not tried.
- Sentinel-2 response-function version is ESA 2015; later versions not compared.
- Error-bar files use 0 at some deleted channels (§6.3). None falls on a valid channel for these three, but a builder must still take deletion from the spectrum file and treat any future zero on a valid channel as "no error estimate", not zero uncertainty.

## 12. Sources

- USGS Spectroscopy Lab, "USGS Spectral Library" page (read 4 Dec 2026).
- Kokaly and others (2017), USGS Spectral Library Version 7 Data, doi:10.5066/F7RR1WDJ: ScienceBase items `5807a2a2e4b0841e59e3a18d`, `586e8c88e4b0f5ce109fccae`, `586e8bf2e4b0f5ce109fcca2`; `ASCIIdata.xml`, `USGS_Spectral_Library_Version_7_Data.xml`.
- Kokaly and others (2017), DS 1035, doi:10.3133/ds1035 (`ds1035.pdf`, read in full text for the sections listed in §1).
- Clark and others (2003), USGS OFR 03-395, sample descriptions `DESCRIPT/M/kaolinite_cm9.html`, `DESCRIPT/M/hematite_gds27.html`, `DESCRIPT/V/lawn_grass_gds91.html` (read 4 Dec 2026).
- SIGNALS master spec rev 1, section 2, Access audit, Shared implementation contract, Chunk order; `SIGNALS-SCOPE-AND-SEQUENCE.md`.
