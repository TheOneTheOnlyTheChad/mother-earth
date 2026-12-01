# Moon item 8 — Mini-RF (LRO's imaging radar): assessment and proposal

Rev 2 · 28 Nov 2026, 18:47 UTC (clock reading; rev 1 18:35) · Claude · **docs only: no page build, new acquisition, merge, deployment or hub change.**
For GPT's recheck, then Chad's decisions (§12). Evidence: `docs/research/moon-minirf/` (README, `assess_minirf_1.py` rev 1 and `assess_minirf_2.py` rev 2 with outputs, `test_assess_minirf_2.py`, `checkpoints.jsonl`). Retained sources: Mac `_source-data/moon-lro-science-minirf/` (4 files, each checkpointed before the next). GPT's rev 1 review: `reviews/2026-11-28-moon-minirf-proposal-rev1-gpt-review.md` (REVISE BEFORE BUILD; R1–R3).

**Chad's go (28 Nov):** "Go: assess Moon item 8, Mini-RF. Read the archive documentation, choose one suitable product and fetch a bounded sample, retaining and verifying each file with a checkpoint before the next acquisition. Return a docs-only feasibility assessment and proposal for GPT. Keep radar measurements separate from interpretations about ice or other materials, and state coverage and resolution limits. No page build, bulk acquisition, merge, deployment or hub change." **For rev 2 (relayed with GPT's review):** docs-only rev 2 with the focused corrections, then GPT's recheck; no further radar downloads or broad testing.

## 0. Bottom line

- **Feasible.** The archive's **south polar circular polarization ratio (CPR) mosaic at 32 pixels per degree** (`LSZ_XXXXX_3CP_PFU_90S000_V1`, data set `LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0`, DOI 10.17189/1520645) is small (6.7 MB), MD5-verified against the volume's own list, has one null code and no NaN or negative values, and has values at 97.8% of its pixel centres from 70°S to the pole (a pixel-centre count, not a surface-area fraction).
- **Proposed (M1):** an optional, off-by-default south-polar layer on the Moon globe, like LEND and LAMP, showing the archived CPR mosaic values south of 70°S with a fixed colour scale (0.25–0.85, clipped ends labelled) and an unclipped numeric readout per archive pixel.
- **What it is and is not:** CPR is the ratio of same-sense to opposite-sense returned echo power at 12.6 cm. Roughness and viewing geometry affect it; ice can also produce high CPR. **This ratio alone does not identify the material. Not an ice map.** The layer names no material as the cause of any value.
- **Limits stated:** one archived mosaic (label dates 2009-07-19 to 2011-01-11; the transmitter stopped in December 2010), not live; assembled from multiple acquisitions, with per-pixel dates, contributions and weights not established; grid spacing about 948 m at the pole, effective resolution not established; the documented orientation is supported by LOLA slopes, fine positional error not quantified.
- **Numeric format:** one rounding, from the archive value straight to integer hundredths (rev 1's thousandths-then-hundredths chain would have changed 63,920 readouts).
- **Not recommended:** the global mosaic, S1, a north-polar layer now.

## 0a. GPT's R1–R3 and what rev 2 does

| Point | Rev 2 |
|---|---|
| R1.1 "average of many orbits" not established | Removed. "Mosaic assembled from multiple acquisitions; per-pixel dates, contributions and weights are not established" (§4.3, §9.2). |
| R1.2 CPR is a ratio, not a fraction | Definition and help text now say "compares same-sense with opposite-sense echo power"; values above 1 are possible and kept (§4.3, §9.2). |
| R1.3 resolution | "About 948 m grid spacing at the pole"; effective resolution not established; 3.8 km is nominal north–south texture sampling, not a proven detail limit (§8.1). |
| R1.4 dates | Label dates 2009-07-19 to 2011-01-11 kept with the transmitter-stop caveat; no "2009–2010 average" (§4.3, §9.2). |
| R1.5 position wording | "The documented map orientation is supported by a comparison with LOLA slopes. Fine positional error is not quantified." No 1 km limit; other mosaics' figures not imported (§7). |
| R1.6 global values | Negative values: incompatible with an ideal power ratio, cause not established. Above 10: possible with a small denominator. Counts reported separately as a descriptive screening threshold; the global coverage claim is not called false (§8.3). |
| R1.7 interpretation | Attributed to each study; Mini-SAR and Mini-RF parts of Eke et al. (2014) distinguished; no claim that lunar ice is unsettled or that no ice exists (§5). |
| R2 numeric and geographic contract | Native grid; one rounding to hundredths; header, states, validation, clipping order, coordinates, pole, seam and boundary frozen; existing science controller (§9.2, §9.3). |
| R3 evidence | `assess_minirf_2.py`: average ranks for ties (Spearman values unchanged to 4 d.p.), checks fail closed, smoothing comment corrected; `test_assess_minirf_2.py` 9/9; Fa & Eke (2018) read in full text (§2, §5). |

## 1. Scope

- Brief item 8: "radar observations and derived products. Signatures need product-specific interpretation: not every signal is ice."
- One product, one bounded sample, docs only. Any build waits for GPT's recheck and Chad's go.

## 2. What was read

- **Archive (retained byte for byte, checkpoint 1):** the PDS Geosciences Node Mini-RF page; volume `LROMRF_0005` (`AAREADME.TXT`, `ERRATA.TXT`, `VOLDESC.CAT`, `CATALOG/DSMAP.CAT` rev 1.6, `MRF_INST.CAT`, `MRF_REF.CAT`, the polar mosaic and map data set catalogs, the MD5 list and its label, `EXTRAS/PROCESSING_PARMS.TXT`, the Data Product SIS `MRFLRO_DP_SIS.HTM` of 25 Feb 2010, nine polar mosaic labels); bundle `urn:nasa:pds:lro_minirf_globalmosaic` (DOI 10.17189/y5w2-1x29; read me files, bundle label, user guide, parameters summary, `DSMAP.CAT`, data set catalog, references, index, the 32 ppd CPR and S1 labels in PDS3 and PDS4).
- **Read directly in full text:**
  - Spudis et al. (2013), JGR Planets 118, 2016–2029, doi:10.1002/jgre.20156: §1–5 (NTRS PDF).
  - Eke et al. (2014), Icarus 241, 66–78: abstract, §1–2 (arXiv:1312.4749v2 PDF).
  - **Fa & Eke (2018), JGR Planets, doi:10.1029/2018JE005668: abstract, plain-language summary, §2.1 (Mini-RF global mosaicking), §2.4 (registration), §3.2.2 (implications for water ice), §4.1 opening, §5 (conclusions)**, from the publisher's full-text page (read in the browser pane, 28 Nov 2026). The rev 1 attempt through the Durham repository was blocked. The UCF-hosted PDF GPT gave was also fetched (5,577,477 B, sha256 `ee1f948d…b0882`); it reached the Mac after Chad confirmed a pending save prompt (file time 18:43 UTC), and its §2.4 and §3.2.2 passages were checked against the publisher text. The PDF is not kept (research stays text only).
- **Abstract only:** Campbell et al. (2006), Nature 443, 835–837 (search results; not relied on beyond its title claim).

## 3. Acquisitions (each verified and checkpointed before the next; none new in rev 2)

| # | File | Bytes | Check | Checkpoint (UTC) |
|---|---|---|---|---|
| 1 | `minirf-docs-labels-2026-11-28.json` (46 items) | 4,206,478 | pane sha256 = Mac sha256; all 46 HTTP 200; every inner sha256 and length reproduces | 18:18:55 |
| 2 | `lsz_xxxxx_3cp_pfu_90s000_v1.img` | 6,697,744 | MD5 `b00bbb3e…84cc2e` = archive list; sha256 `bacf596e…897131` | 18:19:20 |
| 3 | `lsz_xxxxx_3s1_pfu_90s000_v1.img` | 6,697,744 | MD5 `47698064…35b3c1` = archive list; sha256 `a4f40bf1…3926ae` | 18:19:41 |
| 4 | `global_cpr_32ppd_lines-16-every-32.bin` (180 whole lines by byte range) | 8,294,400 | no archive checksum exists; three reads identical; one ETag | 18:24:50 |

- Total 25,896,366 B; nothing in bulk. Disclosed: for acquisition 4 the start time of the first two reads was not captured (they finished by the download at 18:22:10 UTC); a third read (18:23:04–18:24:34 UTC) was byte-identical.
- GPT independently matched all four retained sha256s, the two MD5s and all 46 embedded document hashes.

## 4. The product

### 4.1 Mini-RF in one paragraph (`MRF_INST.CAT` rev 2019; Spudis et al. 2013 Table 1)

A hybrid dual-polarimetric side-looking synthetic aperture radar: it transmitted circular polarization and received horizontal and vertical linear polarizations coherently, so all four Stokes parameters of the echo are recovered. S-band 2.38 GHz (12.6 cm) and X/C-band 7.14 GHz (4.2 cm); incidence angle about 48° (Fa & Eke give 49° ± 5°); "baseline" 150 m (16 looks) and "zoom" 15 × 30 m (8 looks). Monostatic imaging ran from July 2009 until the transmitter failed in December 2010; later data are bistatic, a different geometry.

### 4.2 Products considered

| Product | Size | Verdict |
|---|---|---|
| South polar CPR, 32 ppd (`…3CP_PFU_90S000`) | 6.7 MB | **chosen**: whole file, archive MD5, 70–90°S |
| South polar S1, 32 ppd | 6.7 MB | retained for context; not proposed (§9.4) |
| South polar CPR / S1, 256 ppd (`…PIU…`, about 118 m) | 428 MB each | bulk; not needed at globe scale |
| East- and west-looking south mosaics added 2014 (`…PHU…_E/_W`, `…PJU…`) | 107 MB / 1.7 GB | not in the MD5 list; look-direction studies only |
| Global mosaics, 32 / 128 ppd | 265 MB / 4.2 GB each | sampled by lines; not recommended (§8.3) |
| Level 1/2 strips, bistatic bundle | many files | per-strip or bistatic geometry; not a globe layer |

### 4.3 What the stored number is

- **CPR = same-sense ÷ opposite-sense returned echo power** (labels: "CPR = SC / OS", i.e. OC; the PDS4 global label writes (S1 − S4)/(S1 + S4), the same ratio). Dimensionless; a ratio, not a fraction: values above 1 are possible. Float32 per 948 m grid cell; null = ISIS `0xFF7FFFFB`.
- **Sample statistics (1,284,859 valid pixels):** median 0.480, 1st–99th percentile 0.285–0.850, maximum 1.205; 594 values above 1 (retained as archived); none negative or zero; no NaN, infinities or saturation codes. GPT reproduced these independently.
- **How the mosaic was made (as stated, not verified):** the data set catalog: Level 1 S1 and CPR products ingested into USGS ISIS and mosaicked manually; the labels: "orthorectifying them using a combination of spacecraft spice data and spatially tying the data to the LOLA base map", "combined East and West-looking mosaic". **Per-pixel dates, contributions and weights are not established.** Eke et al. (2014) describe the PDS Mini-RF mosaic as mostly the latest right-looking observation, about 5% left-looking (private communication cited there): one pixel may be one observation, not an average.
- **Strip gradients:** Spudis et al. (§3) report a range-direction intensity gradient from imperfect knowledge of the antenna pattern and took their quoted values from strip centres, not from the mosaic; the global user guide gives "on the order of ~0.3" in CPR for some strips. Sector medians at 76–86°S run from 0.384 to 0.567 (descriptive: terrain, look direction and processing are not separated).
- **Dates:** labels 2009-07-19T12:27:42 to 2011-01-11T01:32:12. The data set catalog: products made from data collected after 26 December 2010 "do not contain scientifically usefull data". Whether any entered this mosaic is not stated.

## 5. Measurement versus interpretation

- **Measured:** the polarization state of 12.6 cm radar echoes at about 48° incidence, as a ratio of two echo components, from one viewing geometry per contribution.
- **What raises CPR, per the sources read:** wavelength-scale roughness and rocks, surface or buried (block fields, fresh ejecta, impact melt), through double-bounce reflections; incidence angle and slope (CPR rises with incidence angle); and, in principle, low-loss ice through volume scattering and coherent backscatter (Spudis et al. 2013 §5; Fa & Eke 2018 §4.1).
- **What each study concludes (attributed, not adopted):**
  - **Spudis et al. (2013), Mini-RF team, Mini-RF data:** fresh craters show high CPR inside and outside the rim, consistent with roughness; some permanently shadowed polar craters show high CPR only inside, which they call "consistent with the presence of water ice". They state their radar "cannot uniquely determine the presence of ice".
  - **Eke et al. (2014):** the quantitative crater analysis uses the **Mini-SAR** (Chandrayaan-1) mosaic; they set the PDS Mini-RF mosaic aside for that part because of its look-direction mix. Their finding: in anomalous craters CPR rises with incidence angle and distance from the centre and does not track temperature; these craters are steeper; high CPR there is "not providing evidence of significant volumes of water ice".
  - **Fa & Eke (2018), their own controlled, orthorectified 100 m east- and west-looking Mini-RF mosaics (not the PDS product):** anomalous craters are spread across the Moon and not overabundant at the poles once coverage is accounted for; most are young craters at an intermediate stage; rocks and roughness are the major contributors. Their conclusion is limited to "large quantities of pure water ice": they state their results "do not preclude the existence of a few percent of water ice that fills the pores in the regolith", which Mini-RF could not detect.
  - Campbell et al. (2006) (abstract only): Earth-based 13 cm radar shows no evidence of thick ice deposits at the south pole.
- **Consequence for the page:** CPR is shown as CPR. No colour, legend or readout names ice, frost, water, rock or roughness. The explanation says that roughness and geometry affect CPR, that ice can also produce high CPR, and that this ratio alone does not identify the material. It does not say that lunar ice is in doubt in general, nor that these studies show there is no ice. LEND's and LAMP's layers keep their own wording; nothing combines them.

## 6. Disagreements in the archive and literature (recorded, not resolved)

1. **Tied to LOLA or not.** The polar mosaic labels say orthorectified and tied to the LOLA base map. Eke et al. (2014) write that the PDS Mini-RF mosaics (about 118 m pixels) "are neither controlled … nor orthorectified" and can be offset "by up to ∼2 km"; Fa & Eke (2018 §2.4) mention "misregistration that is present in the PDS data sets". Those figures concern other products and are not taken as this file's error.
2. **Frame.** SIS §4.5.3: archived coordinates are Mean Earth/Polar Axis (ME); the polar mosaic data set catalog: Level 1 inputs referenced to Principal Axis (PA). Not resolvable with this sample.
3. **Look direction.** Labels: combined east and west. Eke et al.: mostly right-looking, about 5% left.
4. **S1 label layout.** `RECORD_BYTES = 7936`, `FILE_RECORDS = 1984` (15,745,024 B) against its own image object and the file, 1294 × 1294 × 4 = 6,697,744 B. The CPR label is consistent.
5. **Dates** after the transmitter failure (§4.3).
6. **Label typos:** `CENTER_FREQUENCY = 2379.99968158 <GHz>` (MHz); `CPR = SC / OS` (OC); `DSMAP.CAT` `C = 2 * ARCTAN(P / 2 * R)` (P / (2R)); the global labels' `MISSING_CONSTANT = -1.7976931E+308` cannot be stored in float32 (no pixel equals it; nulls are `0xFF7FFFFB`); the global `DSMAP.CAT` printed inverse puts line 1's centre 1/32° above its own stated rule.
7. **Checksum list.** Nine volume documents differ from `LROMRF_0005_MD5.TXT` (seven revised after it; `EXTRAS/EXTRINFO.TXT` and the north S1 32 ppd label unexplained). The two images used and their labels match.
8. **Pole.** Spudis et al. describe a central coverage gap near each pole in their synoptic mosaics; this mosaic has values at 78.8% of pixel centres within 1° of the pole (the four pixels touching the pole are null). Source of the near-pole values not stated.

## 7. Orientation (coarse) — `assess_minirf_2.py` §D

- **Equations (DSMAP rev 1.6, south, adopted as printed):** x = (S − 647.5) × 0.94760 km, y = (647.5 − L) × 0.94760 km; latitude = −90° + 2·atan(ρ / 2R); longitude = atan2(x, y); R = 1737.4 km.
- **Declared test:** Spearman correlation (average ranks for ties) of CPR with LOLA slope (`LDEM_75S_240M`, documented south transform verified by landmarks for LAMP D6; 5 × 5 box mean, 1.2 km) over 716,961 valid pixels at 75–88°S, eight readings; the documented reading must rank first by at least 0.05 (a chosen diagnostic rule, not a confidence interval; neighbouring pixels are not independent).
  - **Result: PASS.** Documented 0.144; next (anti-transpose) 0.040. Unchanged to four decimals from rev 1 after the tie correction.
  - GPT's independent check (every seventh row and column, own slopes, average ranks, 14,611 pairs): documented 0.133, anti-transpose 0.054, +90° 0.038.
- **Labelled diagnostic:** Pearson of CPR (clipped 0–3) with LOLA slope over ±6 pixel shifts peaks at (0, 0); a known (+3, −2) shift is recovered; a shuffled map shows no peak.
- **Wording:** "The documented map orientation is supported by a comparison with LOLA slopes. Fine positional error is not quantified."

## 8. Coverage and resolution

### 8.1 Polar mosaic (chosen)

- Values at 97.8% of the 1,313,436 pixel centres from 70°S to the pole; 99.65% at 80–90°S; 100% at 80–88°S; 70–71°S ring 91.4%; 88–89°S 95.4%; 89–90°S 78.8%; none outside 70°S; 28,577 null cells inside the cap. Pixel-centre counts, not surface-area fractions.
- **Grid spacing about 948 m at the pole** (919 m at 70°S by the stereographic scale factor). **Effective resolution and the independent footprint per cell are not established.**
- **Globe:** the cap texture is 2880 × 1440, nominal north–south sampling about 3.8 km; on-screen detail near the pole depends on the projection and the graphics card, not proven uniform. The cap would start at 70°S, wider than LEND's and LAMP's 80°S caps.

### 8.2 Sizes (measured, `assess_minirf_2.py` §F)

- Native grid as uint16 integer hundredths (§9.2): numeric plane 3,348,872 B; **1,031,969 B gzip level 9** (plane only; the final file adds a header and may compress differently; not promised as the final request size).

### 8.3 Global mosaic (sampled, not recommended)

- Sample: 180 whole lines, one per degree; null at 36.6% of sampled pixels; latitude-weighted valid fraction of the sample 57.1% (54.6% between 70°N and 70°S), against the user guide's "approximately 66%" and Spudis et al.'s "about 68%". A line sample, not a full count; it does not show the archive's coverage figure to be wrong.
- **Screening threshold counts (descriptive):** 1,048 negative values and 74 above 10 among 1,315,408 valid samples. Negative values are incompatible with an ideal non-negative power ratio but can arise in processed estimates; their cause is not established. Values above 10 are possible when the opposite-sense echo is small. 5.6% exceed 1.
- Labelled "uncontrolled unorthorectified"; range gradients of about 0.3 in CPR (user guide).
- **Against the polar mosaic** on 220,436 co-located pixels poleward of 70°S: never the same number, median absolute difference 0.143, Spearman 0.130 (best of six longitude readings; lag peak at (1, 2) polar pixels, 0.138, labelled diagnostic). Different products that agree only weakly at about 1 km.
- Declined for this item on these grounds; the sample does not prove all its data unusable.

## 9. Proposal

### 9.1 Options

- **M0 — assessed, not shown.** Legitimate: the checklist closes item 8 with reasons.
- **M1 — south-polar CPR layer on the Moon globe (recommended; GPT supports).**
- **M2 — global CPR layer.** Not recommended (§8.3).
- **M3 — north pole.** Not in this item.

### 9.2 M1 numeric contract (frozen for the build; nothing built now)

- **One rounding.** For each archive value x (float32, read as float64): stored integer h = floor(|x| × 100 + 0.5) × sign(x), i.e. hundredths rounded half away from zero, done once. The readout prints h / 100 with two decimals from the integer (no floating-point formatting of a rescaled value). No raw value passes through an image encoding.
- **Why not rev 1's format:** storing thousandths and rounding again to hundredths for display changes 63,920 of 1,284,859 readouts (4.97%) against direct rounding (reproduced: `assess_minirf_2.py` §F).
- **Range:** h runs 2–120 for this source; 416 cells show above 1.00 after rounding (594 source values exceed 1; those between 1.000 and 1.005 round to 1.00).
- **File (format 1, little-endian):**
  - magic `MRFC` (4 B); format version uint16 = 1; header length uint16;
  - grid: width = height = 1294 (uint16 each); scale (float64, km per pixel, 0.94760470075467); S0 = L0 = 647.5 (float64 each); radius 1737.4 km (float64); cap boundary latitude −70.0 (float64);
  - value encoding: uint16 integer hundredths; sentinel 65535 = no value; allowed values 0–65534, of which this source uses 2–120;
  - fixed colour ends: low 25, high 85 (uint16 hundredths), immutable for this file version;
  - source pins: sha256 of the archive image and of its label; payload sha256 and payload length;
  - reserved bytes zero to a fixed header length, checked zero;
  - payload: 1294 × 1294 uint16, row = line L (1-based L = row + 1), column = sample S.
  - The page validates the whole file (magic, version, every header field, reserved bytes, payload length and hash, every value either 65535 or within 0–65534 and, for this version, within the header's stated range) before anything is shown.
- **Clipping order:** colour only, after the one rounding: h ≤ 25 takes the first colour (3,148 cells), h ≥ 85 the last (13,724 cells), 1,267,987 between. Readouts are never clipped. The scale is a display choice, never an ice threshold.
- **States:** shown (a value); "no value in the archive mosaic" (sentinel inside the cap); outside the mosaic (centre latitude > −70.0°).

### 9.3 M1 geographic contract

- **Adopted:** DSMAP rev 1.6 as printed. Sample S and line L are 1-based; array index = (L − 1, S − 1); no half-pixel shift is applied.
- **Pixel bounds:** a cell spans S − 0.5 to S + 0.5 and L − 0.5 to L + 0.5 in the (x, y) plane. A point is assigned to the cell whose centre is nearest (round half up in S and L, stated so that ties are deterministic).
- **Pole:** the pole is the corner shared by (S, L) = (647, 647), (647, 648), (648, 647), (648, 648); all four are null in this source, so the pole reads "no value". At the pole itself the tie rule above picks (648, 648); stated, and moot for this file.
- **Seam:** longitude from atan2(x, y) wrapped to 0–360°; the seam is not a cell boundary (3,111 valid cells lie within 0.5° of it); lookups from 359.99° and 0.01° at the same latitude are tested.
- **Boundary:** a cell is inside the cap when its centre latitude is at or south of −70.0°; points north of 70°S read "outside this map". 361,000 corner cells lie outside; none has a value.
- **Round trip:** forward and inverse equations agree to 9 × 10⁻¹³ pixels over every valid cell; this proves the implementation is self-consistent, not that the mosaic is aligned with LOLA.
- **Texture:** a separate coarse cap image painted from the numeric grid by nearest cell (as LAMP), on the existing 2880 × 1440 appearance texture, from 70°S; LEND and LAMP keep their 80°S caps.
- **Controller:** the existing transactional science controller in `moonsci.js`, not a new one: no request before the button; the current layer stays until the replacement has validated and rendered; bounded load including image creation; stale results rejected and cleaned up; lighting and Earth-view state saved once and restored on exit. Tests cover first entry and replacement (from height, temperature, LEND and LAMP).

### 9.4 Wording on the page (draft, GPT's text adapted)

> Archived south-polar radar mosaic (Mini-RF, 12.6 cm). CPR compares same-sense with opposite-sense echo power. Roughness and viewing geometry affect it; ice can also produce high CPR. This ratio alone does not identify the material. Not an ice map. Grid spacing is about 948 m at the pole; fine positional error is not quantified.

Details (page and Sources): label dates 2009-07-19 to 2011-01-11 with the transmitter-stop caveat; assembled from multiple acquisitions, per-pixel dates, contributions and weights not established; the §6 observations; the studies of §5 attributed by name; the archive citation and DOI.

### 9.5 Not proposed, with revisit conditions

- **S1:** absolute calibration not stated in the archive; revisit if Chad wants a "radar brightness" view with that caveat.
- **4 × 4 block means:** not needed with native lookup. If ever chosen: pad 1294 to 1296 (trimming to 1292 would drop 181 valid pixels), fixed 8-of-16 support, cell centres, states, and "our mean of archived ratios, not a ratio of pooled powers".
- **256 ppd, look-direction and strip products:** bulk; revisit with a regional panel on Chad's ask.
- **Bistatic data (2012–2026):** different geometry; its own assessment.
- **Any ice, frost or water layer or count:** not supportable from this product (§5).
- **North pole:** a later bounded file (6.7 MB, MD5 listed) on Chad's go.

## 10. Rights and citation

- PDS FAQ (as recorded for LAMP, read 28 Nov 2026): "Data sets archived in the PDS are in the public domain." Credit: NASA/JHU APL Mini-RF team, PDS Geosciences Node.
- Citation (data set catalog): "LRO Mini-RF Calibrated Level 3 Data Set V1.0, LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0, NASA Planetary Data System, 2008" (the catalog's year; released 2012-06-15); DOI 10.17189/1520645.
- Review cadence: yearly and at each build, compare the labels and the MD5 list with the retained copies. The two files used date from May 2012 (server dates); the volume's catalogs were revised as late as January 2021.

## 11. Verification limits (item 11)

- No page exists yet. At a build: no real phone, Safari, screen reader or hardware renderer unless done and recorded separately.
- This assessment: one product, one sample; the orientation test is coarse; the global comparison is a line sample. `test_assess_minirf_2.py` checks the input pins, a truncated DEM and the rank code; the MD5 and label-layout stops sit behind the sha256 pins and are reached only if the pins change (stated, not tested by altered inputs).

## 12. Decisions for Chad (after GPT's recheck)

| | Recommendation (Claude; GPT's rev 1 advice agrees) |
|---|---|
| **D1** outcome | M1 south-polar CPR layer; M0 remains legitimate |
| **D2** product | the pinned 32 ppd south polar CPR mosaic as archived |
| **D3** grid and numbers | native 1294 × 1294 lookup; one rounding to integer hundredths (§9.2) |
| **D4** colour scale | fixed 0.25–0.85, clipped ends labelled (3,148 and 13,724 cells); not an ice threshold |
| **D5** wording | §9.4 |
| **D6** S1 | not shown |
| **D7** north pole | not in this item |
| **D8** Fa & Eke (2018) | done: read in full text (§2) |

## 13. Records and delivery

- Checklist rev 46; STATUS and HANDOVER lines; Mac `_review/moon-minirf-rev2/` for GPT.
- Nothing built, merged or deployed. Live page unchanged (`bc657d0`). Hub untouched (0.6.25).

## Change log

- Rev 1 (28 Nov 2026, 18:35 UTC): assessment and proposal.
- Rev 2 (28 Nov 2026, 18:47 UTC): GPT's R1–R3 (§0a): quantity, date, resolution, position and interpretation wording; numeric and geographic contracts; tie-aware ranks, fail-closed checks and focused tests; Fa & Eke (2018) read in full text. No new acquisition.
