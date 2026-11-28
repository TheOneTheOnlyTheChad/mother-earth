# Moon item 8 — Mini-RF (LRO's imaging radar): assessment and proposal

Rev 1 · 28 Nov 2026, 18:35 UTC (clock reading) · Claude · **docs only: no page build, bulk acquisition, merge, deployment or hub change.**
For GPT's review, then Chad's decisions (§12). Evidence: `docs/research/moon-minirf/` (README, `assess_minirf_1.py`, `outputs/assess_minirf_1.out.json`, `checkpoints.jsonl`). Retained sources: Mac `_source-data/moon-lro-science-minirf/` (4 files, each checkpointed before the next).

**Chad's go (28 Nov):** "Go: assess Moon item 8, Mini-RF. Read the archive documentation, choose one suitable product and fetch a bounded sample, retaining and verifying each file with a checkpoint before the next acquisition. Return a docs-only feasibility assessment and proposal for GPT. Keep radar measurements separate from interpretations about ice or other materials, and state coverage and resolution limits. No page build, bulk acquisition, merge, deployment or hub change."

## 0. Bottom line

- **Feasible.** The archive's **south polar circular polarization ratio (CPR) mosaic at 32 pixels per degree** (`LSZ_XXXXX_3CP_PFU_90S000_V1`, data set `LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0`, DOI 10.17189/1520645) is small (6.7 MB), MD5-verified against the volume's own list, clean (no NaN, no negative or impossible values, one null code) and covers 97.8% of the pixel centres from 70°S to the pole.
- **Proposed (M1):** an optional, off-by-default south-polar layer on the Moon globe, like LEND and LAMP, showing the archived CPR of 12.6 cm (S-band) radar echoes from 2009–2010, 70–90°S, with a fixed colour scale and a numeric readout.
- **What it is and is not:** CPR is a measured ratio of two radar echo components. High CPR is produced by surfaces that are rough at decimetre scales (blocks, fresh crater ejecta, steep walls) and could also be produced by ice; this radar cannot tell those apart (Spudis et al. 2013, a team paper that argues for ice in some craters, says so). Independent work attributes the high-CPR "anomalous" polar craters to roughness and crater age, not ice (Eke et al. 2014, read; Fa & Eke 2018, not yet read in full). **The layer is not an ice map** and says so. It names no material as the cause of any value.
- **Coverage and resolution limits:** one archived mosaic, not live; south pole only in this proposal; nominal 947 m pixels (919 m at 70°S), each an average of many radar looks from several orbits and two look directions, made in 2012 by hand in ISIS; the globe shows about 3.8 km rows, so finer detail is not visible there. Pixel values are not individual measurements at one place and time.
- **Archive disagreements are recorded, not resolved** (§6): whether the mosaic is tied to LOLA (its label says yes; Eke et al. 2014 say the PDS mosaics are neither controlled nor orthorectified, up to about 2 km off), the frame (ME or PA), the look-direction mix, the S1 label's layout, label typos and stop dates after the transmitter failed.
- **Orientation:** the documented polar stereographic reading ranks first of eight against LOLA slope (Spearman 0.144; next 0.040), and a labelled lag diagnostic peaks at zero shift while recovering a known artificial shift. No positional bound is claimed (§7).
- **Not recommended:** the global mosaic as a layer (in the sample it has impossible values, about 57% area coverage against the documented "approximately 66%", and is labelled uncontrolled and unorthorectified); S1 (total echo power, absolute calibration not stated); a north-polar layer now (one more 6.7 MB file on Chad's go).

## 1. Scope

- Brief item 8: "radar observations and derived products. Signatures need product-specific interpretation: not every signal is ice."
- One product, one bounded sample, docs only. The output is this feasibility assessment and a proposal; any build waits for GPT's review and Chad's go.

## 2. What was read

- **Archive (all retained byte for byte in the documents package, checkpoint 1):** the PDS Geosciences Node Mini-RF page; volume `LROMRF_0005` (`AAREADME.TXT`, `ERRATA.TXT`, `VOLDESC.CAT`, `CATALOG/DSMAP.CAT` rev 1.6, `MRF_INST.CAT`, `MRF_REF.CAT`, the polar mosaic and map data set catalogs, the MD5 list and its label, `EXTRAS/PROCESSING_PARMS.TXT`, the Data Product SIS `MRFLRO_DP_SIS.HTM` of 25 Feb 2010, and nine polar mosaic labels); bundle `urn:nasa:pds:lro_minirf_globalmosaic` (DOI 10.17189/y5w2-1x29; read me files, bundle label, user guide, parameters summary, `DSMAP.CAT`, data set catalog, references, index, and the 32 ppd CPR and S1 labels in PDS3 and PDS4).
- **Read directly in full text for interpretation limits:** Spudis et al. (2013), JGR Planets 118, 2016–2029 (§1–5); Eke et al. (2014), Icarus 241, 66–78 (abstract, §1–2).
- **Discovery material only (not relied on for any claim below without saying so):** Fa & Eke (2018), JGR Planets, doi:10.1029/2018JE005668, seen only through a fetch tool's extraction (the repository page sat behind a bot check in the browser pane; in Chrome the PDF was fetched but its download did not reach Downloads). Campbell et al. (2006), Nature 443, 835–837: abstract and publisher summary only.

## 3. Acquisitions (each verified and checkpointed before the next)

| # | File | Bytes | Check | Checkpoint (UTC) |
|---|---|---|---|---|
| 1 | `minirf-docs-labels-2026-11-28.json` (46 items) | 4,206,478 | pane sha256 = Mac sha256; all 46 HTTP 200; every inner sha256 and length reproduces | 18:18:55 |
| 2 | `lsz_xxxxx_3cp_pfu_90s000_v1.img` | 6,697,744 | MD5 `b00bbb3e…84cc2e` = archive list; sha256 `bacf596e…897131` | 18:19:20 |
| 3 | `lsz_xxxxx_3s1_pfu_90s000_v1.img` | 6,697,744 | MD5 `47698064…35b3c1` = archive list; sha256 `a4f40bf1…3926ae` | 18:19:41 |
| 4 | `global_cpr_32ppd_lines-16-every-32.bin` (180 whole lines by byte range) | 8,294,400 | no archive checksum exists; three reads identical; one ETag | 18:24:50 |

- Total 25,896,366 B. The global file itself (265,420,800 B) was not fetched; nothing was fetched in bulk.
- Disclosed: for acquisition 4 the start time of the first two reads was not captured (the pane call timed out while they ran; they finished by the download at 18:22:10 UTC); a third read (18:23:04–18:24:34 UTC) was byte-identical.
- PDS is reachable only from the browser pane (the workspace shell's proxy refuses it). Files reached the Mac through `~/Downloads`; the Downloads copies are staged in `~/Downloads/_to_delete-moon-minirf/` for Chad's Trash.

## 4. The product

### 4.1 Mini-RF in one paragraph (from `MRF_INST.CAT`, rev 2019, and Spudis et al. 2013 Table 1)

A hybrid dual-polarimetric side-looking synthetic aperture radar: it transmitted circular polarization and received horizontal and vertical linear polarizations coherently, so all four Stokes parameters of the echo are recovered. S-band 2.38 GHz (12.6 cm) and X/C-band 7.14 GHz (4.2 cm); incidence angle about 48°; "baseline" 150 m (16 looks) and "zoom" 15 × 30 m (8 looks) modes. Monostatic imaging ran from July 2009 until the transmitter failed in December 2010; later data are bistatic (Earth-based transmitters), a different geometry. Its primary objective was the search for polar water ice; elsewhere it characterized surface roughness at the wavelength scale.

### 4.2 Products considered

| Product | Size | Verdict |
|---|---|---|
| South polar CPR, 32 ppd (`…3CP_PFU_90S000`) | 6.7 MB | **chosen**: whole file, archive MD5, 70–90°S |
| South polar S1, 32 ppd | 6.7 MB | retained for context; not proposed for display (§9.3) |
| South polar CPR / S1, 256 ppd (`…PIU…`, about 118 m) | 428 MB each | a bulk acquisition; not needed at globe scale |
| East- and west-looking south mosaics added 2014 (`…PHU…_E/_W`, `…PJU…`) | 107 MB / 1.7 GB | not in the MD5 list; look-direction studies only |
| Global mosaics, 32 / 128 ppd (11 parameters) | 265 MB / 4.2 GB each | sampled by lines (acquisition 4); not recommended (§8.3) |
| Level 1/2 strips, bistatic bundle | many files | per-strip or bistatic geometry; not a globe layer |

### 4.3 What the stored number is

- **CPR = same-sense ÷ opposite-sense circularly polarized echo power** (labels: "CPR = SC / OS"; the PDS4 global label writes (S1 − S4)/(S1 + S4), the same thing). Dimensionless. In the polar mosaic, float32, one value per 947 m pixel; null = ISIS `0xFF7FFFFB`.
- **Sample statistics (polar, 1,284,859 valid pixels):** median 0.480, 1st–99th percentile 0.285–0.850, mean 0.495, sd 0.119, maximum 1.205; 0.046% above 1; none negative or zero; no NaN, infinities or saturation codes. This agrees with the published "0.48 ± 0.3 for most terrain" at the poles (Spudis et al. 2013 §4, from strip centres, not the mosaic).
- **The mosaic is an average, not a measurement at one pixel.** Each 947 m pixel combines many looks from several orbits (§6). Spudis et al. quote CPR precision of about 0.15 for 60 m averages; the mosaic's own per-pixel uncertainty is not given in the archive.
- **Processing (labels and catalog):** Level 1 data ingested into USGS ISIS, "orthorectifying them using a combination of spacecraft spice data and spatially tying the data to the LOLA base map", mosaicked by hand, "combined East and West-looking". Strips carry a known range-direction gradient from imperfect knowledge of the antenna pattern (Spudis et al. §3; the global user guide gives about 0.3 in CPR); Spudis et al. took their quoted values from strip centres, not from the mosaic, for that reason. Sector medians at 76–86°S run from 0.384 to 0.567 (descriptive: terrain, look direction and any processing pattern are not separated).

## 5. Measurement versus interpretation (the item's main limit)

- **What is measured:** the polarization state of 12.6 cm radar echoes at about 48° incidence, as a ratio.
- **What raises CPR, per the sources read:** wavelength-scale roughness (block fields, fresh ejecta, impact melt, steep walls) through double-bounce reflections; and, in principle, low-loss ice through volume scattering and coherent backscatter (Spudis et al. 2013 §5). Slope and incidence angle also change it (Eke et al. 2014).
- **What the sources conclude:**
  - Spudis et al. (2013, Mini-RF team): fresh craters show high CPR inside and outside the rim, consistent with roughness; some permanently shadowed craters show high CPR only inside ("anomalous"), which they call "consistent with" ice. They state their radar "cannot uniquely determine the presence of ice".
  - Eke et al. (2014): in look-direction-aware, rectified analysis the anomalous craters' CPR rises with incidence angle and distance from the centre, does not correlate with temperature, and these craters are steeper; "not providing evidence of significant volumes of water ice"; intermediate-age craters with exposed rough surfaces.
  - Fa & Eke (2018) (discovery only, to be read in full before any build): anomalous craters are found across the Moon, not overabundant at the poles; roughness and rocks are the major contributors.
  - Campbell et al. (2006) (abstract only): high CPR occurs on sunlit rough terrain too; Earth-based radar shows no evidence of thick ice deposits.
- **Consequence for the page:** CPR is shown as CPR. No colour, legend or readout names ice, frost, water, rock or roughness as the cause of a value. The explanation states both mechanisms and that the radar cannot separate them, and that the question is contested in the literature, with the sources named. LEND's and LAMP's layers keep their own wording; nothing combines them.

## 6. Disagreements in the archive (recorded, not resolved)

1. **Tied to LOLA or not.** The polar mosaic labels say the mosaics were orthorectified and tied to the LOLA base map. Eke et al. (2014, §2) write that the PDS Mini-RF mosaics (about 118 m pixels, i.e. the 256 ppd versions) "are neither controlled … nor orthorectified" and "can be spatially offset … by up to ∼2 km". Which applies to the 32 ppd product is not established.
2. **Frame.** The Data Product SIS (§4.5.3) says all archived latitudes and longitudes are Mean Earth/Polar Axis (ME); the polar mosaic data set catalog says the Level 1 inputs are referenced to the Principal Axis (PA) frame. The ME–PA difference is under a kilometre, about one pixel here; not resolvable with this sample.
3. **Look direction.** Labels: "a combined East and West-looking mosaic". Eke et al.: most pixels take the latest right-looking observation, about 5% left-looking (private communication cited there).
4. **S1 label layout.** The south S1 label gives `RECORD_BYTES = 7936`, `FILE_RECORDS = 1984` (15,745,024 B) while its own image object and the file are 1294 × 1294 × 4 = 6,697,744 B. The CPR label is consistent.
5. **Dates.** Labels `START_TIME 2009-07-19`, `STOP_TIME 2011-01-11`; the data set catalog says products made from data after 26 December 2010 "do not contain scientifically useful data". Whether any such data entered the mosaic is not stated.
6. **Label typos:** `CENTER_FREQUENCY = 2379.99968158 <GHz>` (the value is in MHz); `CPR = SC / OS` (OC); `DSMAP.CAT` writes `C = 2 * ARCTAN(P / 2 * R)` (should be P / (2R)); the global labels' `MISSING_CONSTANT = -1.7976931E+308` cannot be stored in float32 (no pixel equals it; nulls are the ISIS code `0xFF7FFFFB`); the global `DSMAP.CAT` printed inverse puts line 1's centre at 90.016°N, 1/32° (0.95 km) above its own stated rule.
7. **Checksum list.** Nine of the volume's documents differ from `LROMRF_0005_MD5.TXT`: seven were revised after the list (2013–2021), plus `EXTRAS/EXTRINFO.TXT` and the north S1 32 ppd label, unexplained. The two images used here and their labels match.
8. **Pole.** Spudis et al. describe a central coverage gap near each pole in the synoptic mosaics; this 32 ppd mosaic has values at 78.8% of pixel centres within 1° of the pole and 85.6% within 0.25°. Their source (other geometry, fill or interpolation) is not stated.

## 7. Orientation (coarse) — `assess_minirf_1.py` §D

- **Equations used (DSMAP rev 1.6, south):** x = (S − 647.5) × 0.9476 km, y = (647.5 − L) × 0.9476 km; latitude = −90° + 2·atan(ρ / 2R); longitude = atan2(x, y); R = 1737.4 km. The pole falls on the corner shared by four pixels; a half-pixel (0.47 km) convention question remains.
- **Declared test:** Spearman correlation of CPR with LOLA slope (`LDEM_75S_240M`, the documented south transform verified by landmarks for LAMP D6, 1.2 km box mean) over the 716,961 valid pixels at 75–88°S, under eight readings of the array; pass if the documented reading ranks first by at least 0.05.
  - **Result: PASS.** Documented 0.144; next (anti-transpose) 0.040; the others −0.044 to 0.035.
  - Rough, steep terrain having higher CPR is the expected physical link (§5); the test uses it only to tell readings apart.
- **Labelled diagnostic (not an outcome):** Pearson of CPR (clipped 0–3) with LOLA slope over ±6 pixel shifts peaks at (0, 0) (r 0.234). Controls: a known shift of (+3, −2) pixels is recovered exactly; a shuffled map gives no peak (r ≈ 0).
- **What this does not establish:** a positional accuracy. The peak is at whole-pixel steps of 947 m; a sub-pixel or ~1 km offset would not be resolved; Eke et al.'s up-to-2 km figure concerns the 118 m mosaics and is not tested here. Proposed wording: "The documented map orientation is supported by a comparison with LOLA slopes. Fine positional error is not quantified."

## 8. Coverage and resolution

### 8.1 Polar mosaic (chosen)

- Valid at 97.8% of the 1,313,436 pixel centres from 70°S to the pole; 99.65% at 80–90°S; 100% at 80–88°S; lowest ring 70–71°S at 91.4%; 88–89°S 95.4%; 89–90°S 78.8%. No values outside 70°S (the square's corners are null).
- **Pixel:** 947.6 m at the pole, 919 m at 70°S (stereographic scale). Underlying strips are 15 × 30 m zoom (Spudis et al.) averaged many times; the mosaic resolution is the pixel, not the strips'.
- **Dates:** a 2009-07-19 to 2011-01-11 compilation (§6.5); no per-pixel date.
- **Globe:** the existing cap texture is 2880 × 1440 (about 3.8 km rows); the cap for this layer would run from 70°S, wider than LEND's and LAMP's 80°S caps (a build change to state and test).

### 8.2 Payload (measured, `assess_minirf_1.py` §F)

- Native grid as uint16 thousandths (rounded half away from zero), null 65535: 1,784,684 B gzip; every value representable.
- 4 × 4 block means (3.8 km), shown where at least 8 of 16 pixels are valid: 114,779 B gzip, 80,624 cells.

### 8.3 Global mosaic (sampled, not recommended)

- Sample: 180 whole lines, one per degree. Null at 36.6% of sampled pixels; area-weighted valid fraction 57.1% (54.6% between 70°N and 70°S), against the user guide's "approximately 66%" and Spudis et al.'s "about 68%" (the sample is a line sample, not a full count).
- **Impossible values:** 0.08% of valid samples are negative and 1,122 lie below 0 or above 10 (range −2,702 to 9,633); 5.6% exceed 1. A ratio of powers cannot be negative.
- Labelled "uncontrolled unorthorectified"; range gradients of about 0.3 in CPR (user guide).
- **Against the polar mosaic** on 220,436 co-located pixels poleward of 70°S: never the same number, median absolute difference 0.143, Spearman 0.130 (the stated longitude reading is best of six; a lag search peaks at (1, 2) polar pixels, 0.138, labelled diagnostic). The two archived mosaics are different products that agree only weakly at 1 km; which is closer to the strip values is not established.

## 9. Proposal

### 9.1 Options

- **M0 — assessed, not shown.** A legitimate outcome: the record above stands; the checklist closes item 8 with reasons.
- **M1 — south-polar CPR layer on the Moon globe (recommended).** Optional, off by default, like LEND and LAMP; evenly lit while shown, the earlier lighting restored on leaving; one file fetched on first use.
- **M2 — global CPR layer.** Not recommended (§8.3).
- **M3 — north pole.** Not now; one more bounded 6.7 MB file (MD5 listed) on Chad's go.

### 9.2 M1 in detail (for the later build; nothing built now)

- **Data file (D3):** either the native grid (about 1.78 MB gzip) with a readout per archive pixel, or the 3.8 km block means (about 115 kB), with the shown-cell rule in the header. Header carries the source hashes, the grid geometry, the scale and the payload hash, checked by the page before anything is shown (as LAMP's format 2).
- **States:** shown value; no data in the archive (null); outside 70°S; (block option only) too few valid pixels.
- **Colour (D4):** a fixed scale chosen from the distribution, with labelled clipped ends and an unclipped numeric readout. Candidate: 0.25–0.85 (the 0.1st and 1st percentiles are 0.237 and 0.285; the 99th is 0.850). Values above 1 (0.046%) are real archive values and are shown as they are.
- **Readout:** "CPR 0.48 (ratio of same-sense to opposite-sense echo power, 12.6 cm radar, 2009–2010 average)". Rounding to 0.01 is not accuracy.
- **Wording on the page (D5), draft:** "Radar echo ratio (Mini-RF, 12.6 cm): how much of the returned signal keeps the sense of its circular polarization. Rough, blocky ground raises it; ice could also raise it; this radar cannot tell which, and whether polar craters hold ice is debated. This is not an ice map. Archived 2009–2010 mosaic, south of 70°S, about 1 km pixels shown at about 4 km on the globe; position not checked finer than about 1 km." Plus the Sources section with the archive citation, the DOI, the method and the §6 observations.
- **Not paired** with LRO's dated path (item 9): a multi-orbit average with no per-pixel time.
- **Tests (plan):** builder byte-identical from the retained file with hash pins and break mutants; page suite with header, state, scale, readout, cap geometry from 70°S, lighting save/restore and no-eager-request checks, each break proving it applied; Animals pins and the served manifest at the release candidate.

### 9.3 Not proposed, with revisit conditions

- **S1 (total echo power):** the archive does not state that it is calibrated reflectivity (the instrument catalog says scaling to σ⁰ needs absolute calibration); revisit if Chad wants a "radar brightness" view with that caveat.
- **256 ppd, look-direction and strip products:** need bulk acquisition and a finer view than the globe; revisit with a regional panel (like LROC Apollo 11) on Chad's ask.
- **Bistatic data (2012–2026):** different geometry and coverage; its own assessment.
- **Any ice, frost or water layer or count:** not supportable from this product (§5).

## 10. Rights and citation

- PDS FAQ (as recorded for LAMP, read 28 Nov 2026): "Data sets archived in the PDS are in the public domain." Credit: NASA/JHU APL Mini-RF team, PDS Geosciences Node.
- Citation (data set catalog): "LRO Mini-RF Calibrated Level 3 Data Set V1.0, LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0, NASA Planetary Data System, 2008" (the catalog's year; released 2012-06-15); DOI 10.17189/1520645 (PDS Geosciences DOI page).
- Review cadence: yearly and at each build, compare the labels and MD5 list with the retained copies; the two files used date from May 2012 (server dates) and their labels from 2012; the volume's catalogs were revised as late as January 2021.

## 11. Verification limits (item 11)

- No page exists yet. At a build: no real phone, Safari, screen reader or hardware renderer unless done and recorded separately.
- This assessment: one product, one sample; the orientation test is coarse; the global comparison is a line sample; Fa & Eke (2018) not read in full.

## 12. Decisions for Chad (after GPT's review)

- **D1** Outcome: M1 south-polar CPR layer (recommended) or M0 assessed, not shown.
- **D2** Product: the 32 ppd south polar CPR mosaic as archived (recommended).
- **D3** Served grid: native 947 m grid (about 1.78 MB, per-pixel readout) or 3.8 km block means (about 115 kB, matches what the globe can show). Claude leans to the native grid for an honest per-pixel readout; GPT's view wanted.
- **D4** Colour scale: fixed, candidate 0.25–0.85 with labelled clipped ends; confirm or set after seeing a preview.
- **D5** Wording: measurement first, both mechanisms named, "not an ice map", debate stated with sources (§9.2).
- **D6** S1 not shown (recommended).
- **D7** North pole not now (recommended); one bounded file later if wanted.
- **D8** Before any build: read Fa & Eke (2018) in full. Needs the PDF saved on the Mac (Chad: allow the Chrome download, or save it from the Durham repository yourself).

## 13. Records and delivery

- Checklist rev 45 (§8 assessed; proposal rev 1 with GPT); STATUS and HANDOVER lines; Mac `_review/moon-minirf-rev1/` for GPT.
- Nothing built, merged or deployed. Live page unchanged (`bc657d0`). Hub untouched (0.6.25).

## Change log

- Rev 1 (28 Nov 2026, 18:35 UTC): assessment and proposal.
