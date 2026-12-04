# SIGNALS section 9, Earth's magnetic field: assessment and bounded proposal (rev 1, for GPT's review)

4 Dec 2026 · Claude · docs only. No build, no page or hub change, no account, no provider correspondence, no production action. Times are UTC clock readings from tool output (SAST = UTC + 2). **The ionosphere is a separate subchunk and is not assessed here.**

- **Chad's go (4 Dec):** "start the bounded docs-only assessment and proposal for SIGNALS section 9, magnetic field—one observatory, one historical interval and named components in nT. Establish station-specific access/reuse terms, processing state and baseline, cadence, quality/gaps, retrieval route and acquisition size. Tell me the exact files, purpose and size before downloading. Keep ionosphere separate. No build, bulk acquisition, account, provider correspondence or production action. Reuse the completed orientation checks."
- **Orientation reused (not repeated):** main `95e29fc`; live manifest `4be38879…8d2b` gate true, 142/142 (13:53:39–13:54:37 UTC); hub 0.6.25 (13:53:50 UTC).
- **Download go:** Chad, in chat, "yes download", after the proposal of four named files (A1, A2, B1, C1; 1,131,953 B; cap 1.5 MB).
- **Evidence folder:** `reviews/evidence/2026-12-04-signals-magnetic-assessment/`:
  - `analyse_magnetic.py`: the script, standard library only, rerunnable on the retained files.
  - `magnetic-assessment-results.json`: its output (every number in §5–§6 comes from here).
  - `acquisition-and-retrieval.json`: documentation read, metadata responses, URLs, statuses, sizes, hashes and fetch times.

## 0. Bottom line

- **Feasible, small and anonymous.**
  - **Observatory:** **Hermanus (HER)**, South Africa. It is run by the **South African National Space Agency (SANSA) Space Science** and has been an INTERMAGNET member since 1993. It sits about 100 km south-east of Cape Town: the South African connection the master spec asks for.
  - **Route:** the official **INTERMAGNET data portal web service** (Edinburgh GIN, hosted by BGS). It is public and anonymous, needs no key, and returns one small IAGA-2002 text file per request.
  - **Acquisition:** four files, **1,131,953 B** in total, each hash-checked in the page and on the Mac.
- **Terms:** data downloaded through INTERMAGNET default to **CC BY-NC 4.0**. HER is not on INTERMAGNET's list of institutes with different conditions. INTERMAGNET's own HER record reads: *"South African National Space Agency (SANSA) Space Science (SSS). Permission must be obtained for commercial use."*
  - Mother Earth is non-commercial: no advertising and no charge. A three-day derivative is not bulk distribution.
  - SANSA's own archive (SANDIMS: registration, academic-research eligibility, a contract for commercial use) is **not** used. Whether SANSA's conditions reach INTERMAGNET-distributed HER data beyond the HER acknowledgement line above is **not established** (§3.3).
- **Processing state (the key finding):**
  - The GIN serves HER one-minute data for 2024 and 2025 as **"definitive"**. The file headers say so, with publication dates 2025-07-01 and 2026-06-01.
  - **INTERMAGNET's reviewed definitive catalogue, and its DOIs, end at 2020.** So 2024 and 2025 HER data are **definitive as declared by SANSA, not yet part of an INTERMAGNET-reviewed annual set and without a DOI**.
  - 2003 HER data are in the reviewed catalogue and under DOI 10.5880/INTERMAGNET.1991.2020 (IRDS 2020).
- **Quality of the sample:** every interval is complete: **0 missing values**, a regular one-minute series, and 1,440 records per day.
  - For 10–12 May 2024, the definitive and quasi-definitive values differ by **near-constant baseline offsets**: H −0.46 nT, D +0.47′, Z +0.82 nT, each with a standard deviation ≤ 0.06. This is well inside the 5 nT quasi-definitive target.
- **One source problem found:** in the 2024 and 2025 definitive files the fourth column is labelled **G**, which the INTERMAGNET format defines as **ΔF**, a small difference. It holds **about 25,000 nT, a total-field value**. **Recommended: show X, Y and Z only** (D3).
- **Proposal (for a later go; nothing is built):** one panel showing **Hermanus X (north), Y (east) and Z (down) in nT, one-minute values, 10–12 May 2024 UTC** (the G5 storm, D1). It has a shared time axis, three stacked traces at **equal nT span**, a keyboard and pointer readout, and a clear "historical definitive data" label.
  - **Estimated sizes:** data ≈ 38 KB raw (≈ 13 KB gzip); module ≈ 18 KB.
  - **Not shown:** no audio, no spectrum, no map interpolation, no Kp/Dst overlay and no causal labels.
- **Decisions D1–D11 for Chad after GPT's review:** §10.

## 1. What was done, by evidence level

| Level | What |
|---|---|
| Documentation read (in full, in the browser pane) | Master spec §9 (magnetic part), the INTERMAGNET and SANSA access-audit rows, the shared implementation contract and the chunk order.<br>INTERMAGNET **conditions of use** page (default licence, exceptions list, acknowledgement templates, embargo table).<br>INTERMAGNET **data download** page (portal, IRDS DOIs).<br>**GIN web service description** (requests, parameters, publication states, the best-available rule, embargoes).<br>**SANDIMS** home page (access terms).<br>INTERMAGNET technical manual **data formats** appendix, IAGA-2002 section (header records, Reported values with G = DF, data interval type, data type). |
| Responses read (metadata only, before the go) | GIN `GetDataDirectory` and `GetDataModificationTime` for HER (minute and second), `GetCapabilities`.<br>The INTERMAGNET metadata app's own sources at `wdcapi.bgs.ac.uk` (observatory record, definitive catalogue).<br>DataCite DOI list for `10.5880/INTERMAGNET*`.<br>HEAD on the four data URLs (sizes). |
| Bytes fetched (after the go) | A1, A2, B1 and C1 (§2): all status 200, 14:25:33–14:25:41 UTC. |
| Data parsed | All four files, by `analyse_magnetic.py`: headers, record counts, regularity, missing values, ranges and times of extremes, largest one-minute changes, the fourth-column test, and the definitive vs quasi-definitive comparison. |
| Derivative validated | Only a sizing test: delta-coded integers at the source precision (0.1 nT) for A1, with exact round trip. **No display derivative was built.** |
| Not done | No account, login, embargo username, SANDIMS registration or provider correspondence. No one-second data, IRDS archive or annual-archive download. No build. No hub or page change. |

## 2. Retained sample (Mac `_source-data/signals-magnetic/`)

All four files are HER, one-minute, `orientation=Native`, IAGA-2002 with UNIX line endings, from `GINServices?Request=GetData` (full URLs in `acquisition-and-retrieval.json`). `SHA256SUMS` (439 B) was checked 4/4 OK on the Mac and again after staging.

| ID | File | Interval (UTC) | Processing state | Bytes | SHA-256 |
|---|---|---|---|---|---|
| A1 | `HER_20240510_3d_min_definitive.iaga2002.txt` | 10–12 May 2024 | Definitive (SANSA; published 2025-07-01) | 308,637 | `39a4fe09…6376` |
| A2 | `HER_20240510_3d_min_quasi-def.iaga2002.txt` | 10–12 May 2024 | Quasi-definitive (published 2024-06-03) | 308,282 | `f7717c34…d7bc` |
| B1 | `HER_20031029_3d_min_definitive.iaga2002.txt` | 29–31 Oct 2003 | Definitive (reviewed; IRDS 2020 DOI; header publication 2023-01-24) | 308,637 | `5a35f5b6…bac8` |
| C1 | `HER_20251112_2d_min_definitive.iaga2002.txt` | 12–13 Nov 2025 | Definitive (SANSA; published 2026-06-01) | 206,397 | `096f2d98…9b49` |

- **Purpose of each:** A1 is the lead candidate. A2 measures what the final baseline changed. B1 is the reviewed, DOI-backed alternative. C1 is the alternative that follows section 10's 11 Nov 2025 X5.1 flare; it makes no causal claim.
- **Save note:** the pane's first save of A2 was skipped. It was re-saved at 14:25:51 UTC from the same in-page bytes, with no second fetch. The hash matched.

## 3. Source, version, access and rights (checked 4 Dec 2026)

### 3.1 Retrieval route

- **Service:** `https://imag-data.bgs.ac.uk/GIN_V1/GINServices`, documented at `/GIN_V1/`.
  - `GetData` takes the observatory, `samplesPerDay` (minute or second), the start date, a duration (up to 366 days for minute data), `publicationState` (`best-avail`, `definitive`, `quasi-def`, `adjusted`, `reported`), the orientation and the format (`iaga2002`, `imagcdf`, `json` and others).
  - It works with **no key or login**. A login exists only to waive embargoes, and we don't need one.
- **Best-available rule (from the service page):** a request spanning several days returns **one publication state for the whole span**; states are never mixed. **A build should request `publicationState=definitive` explicitly** rather than relying on `best-avail`.
- **Reachability:**
  - The **browser pane** reaches the service, and it answers cross-origin `fetch` from other origins (CORS allowed).
  - **The container and Mac VM shells cannot reach it** (curl status 000). Acquisition therefore runs in the pane, with in-page hashing and a check on the Mac. The hub is not involved.
- **Embargo:** HER's data embargo is **744 h (31 days)**, with no plot embargo (`GetCapabilities`; the conditions page shows 31 days). This does not affect historical data.
- **Modification times** (`GetDataModificationTime`, read 14:20:59 UTC):

  | State | Interval | Modified |
  |---|---|---|
  | Definitive | 9–13 May 2024 | 2026-01-01T03:41:06Z |
  | Quasi-definitive | 9–13 May 2024 | 2024-06-03 (14:06Z) |
  | Definitive | 11–14 Nov 2025 | 2026-06-24T03:33:06Z |

  The service says observatories may resubmit data at any time. **This is the freshness check to repeat before any rebuild** (D10).

### 3.2 Processing state and baseline (service page, technical manual, file headers)

- **The four publication states, as the service defines them:**
  - **Reported:** newly recorded data, with no baseline.
  - **Adjusted:** provisional baseline; there is no guarantee how close the values are to the final ones.
  - **Quasi-definitive:** provisional baseline, with accuracy within a defined limit of the final value.
  - **Definitive:** all adjustments completed; the provider declares that no further changes will be made.
- **How the values are made:** continuous variometer measurements are combined with manual absolute observations, taken days to weeks apart, through a fitted baseline. New absolute measurements can change that baseline, which is why the states exist.
- **INTERMAGNET review and DOIs:**
  - The INTERMAGNET definitive catalogue (`wdcapi.bgs.ac.uk/metadata/intermagnet-definitive-catalogue`) lists years **1991–2020**; HER appears 1993–2020.
  - DataCite lists **9 INTERMAGNET DOIs**; the latest is **IRDS 2020** (`10.5880/INTERMAGNET.1991.2020`, published 2024). There is none for 2021 or later.
  - **Consequence:** A1 and C1 are labelled "Definitive" by their source (SANSA) and served as definitive by the GIN, but they have **not yet been admitted to an INTERMAGNET reviewed annual set** and have **no DOI**. B1 (2003) is in both.
- **One-second data:** for 10–11 May 2024 the GIN holds HER one-second data **only as "reported"** (no baseline). For 2003 there is none. **One-second data are out of scope** (D6).

### 3.3 Rights, attribution and citation

- **Licence:** INTERMAGNET's conditions page says that, unless otherwise noted, data downloaded through INTERMAGNET are licensed **CC BY-NC 4.0**, and that commercial use, sale or **bulk distribution to third parties** needs written permission from the operating institute. The exceptions list names **only BCMT and Geoscience Australia**; HER is not on it.
- **HER-specific line** (INTERMAGNET observatory record): "South African National Space Agency (SANSA) Space Science (SSS). Permission must be obtained for commercial use."
- **Fit with Mother Earth:** it is a personal, non-commercial control centre with no advertising and no charge. The proposed static derivative covers **three days of one station**, which is not bulk distribution. The page is publicly reachable, so the NC licence and the credit must appear on the page and in Sources, and the derivative carries the licence in its metadata.
- **File headers differ by vintage:**
  - B1 (converted from the CD-ROM era) carries an older comment: "CONDITIONS OF USE: These data are for scientific/academic use. For any other applications see the 'Conditions of Use' published on the INTERMAGNET web site". The quasi-definitive A2 carries the same older wording.
  - A1 and C1 point to the current conditions page.
  - **Reading:** the current site conditions govern data downloaded now. B1's older wording is a qualification to disclose if B1 is chosen.
- **SANDIMS** (not used): free for academic research after registration; commercial use needs a contract. **Not established:** whether SANSA would consider its own archive terms to apply to HER data obtained through INTERMAGNET. Nothing on the INTERMAGNET pages says so, and this assessment makes **no provider contact** to find out (open item O1).
- **Credit (proposed, D11):**
  - **A1 or C1 (no DOI):** INTERMAGNET acknowledgement template 2, filled in: "The results presented rely on the data collected at Hermanus. We thank the South African National Space Agency (SANSA) Space Science for supporting its operation and INTERMAGNET for promoting high standards of magnetic observatory practice (www.intermagnet.org)." Add "CC BY-NC 4.0; data via the INTERMAGNET data portal (BGS Edinburgh GIN)".
  - **B1:** cite DOI 10.5880/INTERMAGNET.1991.2020 as well.
  - **No personal contact data** goes into the repo. The source record holds named contacts, and they were deliberately not copied.

## 4. What the measurements are

- **Quantity:** the geomagnetic field vector at the observatory, in **nanotesla (nT)**, as **one-minute values**.
- **Native components in the definitive files** (`Reported XYZG`, with the sensor oriented HDZF):
  - **X:** geographic north.
  - **Y:** geographic east.
  - **Z:** vertically down. Hermanus is in the southern hemisphere, so Z is negative (field pointing up).
- **Quasi-definitive file:** reports **H, D, Z, F**. D is in **minutes of arc**.
- **Cadence and bandwidth:** the digital sampling is 5 s (header) and the published value is a one-minute value. The **Nyquist limit is 1/120 Hz ≈ 8.3 mHz**: these data **cannot show anything faster than about 2-minute periods**. That excludes Schumann resonances (≈ 7.8 Hz, section 8), audio and any "spectrum" above that limit (master spec §9).
- **Time stamps:**
  - B1's interval type is "Average 1-Minute (00:30-01:29)", so the value stamped at a minute is centred on that minute.
  - **A1 and C1 say only "1-minute"**; the centring is not stated in the file (open item O3). A display should label values as "one-minute values stamped at the minute (UTC)" and make no sub-minute timing claims.
- **This is a local measurement.** It is the field at one site, and it includes contributions from the core, the crust and the ionospheric and magnetospheric currents of the moment. It is **not** a global storm index, and **no global interpolation** is proposed.

## 5. What the files contain (all from `magnetic-assessment-results.json`)

### 5.1 Structure and completeness

| File | Records | Expected | Regular 1-min | Missing (each component) | Header coordinates |
|---|---|---|---|---|---|
| A1 | 4,320 | 4,320 | yes | 0 | −34.425, 19.225, 26 m |
| A2 | 4,320 | 4,320 | yes | 0 | **−34.400, 19.200, 0 m** |
| B1 | 4,320 | 4,320 | yes | 0 | −34.425, 19.225, 26 m |
| C1 | 2,880 | 2,880 | yes | 0 | −34.425, 19.225, 26 m |

- The definitive files and `GetCapabilities` (−34.430, 19.230) disagree in the third decimal place, and A2's header is coarser still. **Show the definitive file's own coordinates, labelled as provider-reported.**
- **Precision:** X, Y and Z are given to **0.1 nT** (written with two decimals; the second is always 0). The G column has 0.01 nT.

### 5.2 Ranges over each interval (nT unless stated)

| Interval | X range (min at) | Y range | Z range | H = √(X²+Y²) range (min at) | Largest 1-min change (component, at) |
|---|---|---|---|---|---|
| A1, 10–12 May 2024 | 507.2 (11 May 02:36) | 307.2 | 388.0 | 457.8 (11 May 02:31) | 35.6 (X, 10 May 17:07) |
| B1, 29–31 Oct 2003 | 405.1 (30 Oct 23:36) | 458.5 | 436.6 | 455.0 (29 Oct 06:58) | 65.5 (X, 29 Oct 14:25) |
| C1, 12–13 Nov 2025 | 474.7 (12 Nov 11:46) | 224.7 | 323.6 | 449.0 (12 Nov 11:48) | 49.9 (X, 12 Nov 03:05) |

- All three intervals have H excursions of about 450 nT. The largest component range is **507.2 nT** (A1, X). **A fixed span of 600 nT per trace** fits every candidate with headroom (D4).
- **Context, not derived from these files:** USGS reports that NOAA SWPC classified the May 2024 disturbance as G5 and that the previous G5 was on 31 Oct 2003. Several news outlets attribute damaged South African transformers to the 2003 storm, quoting NOAA's prediction centre. **Neither statement is a finding of this assessment.** Any page text would cite them as published context, never as something Hermanus measured.

### 5.3 The fourth column (G) problem (not resolved)

- **The format definition:** the technical manual says data records carry DHIF, DHZF or XYZF, "or DHIG, DHZG, XYZG where G = DF". ΔF is a difference between the vector and scalar total field, normally a few nT.
- **What the files hold:** A1 and C1 declare `Reported XYZG` with a column `HERG`, but its values are **about 24,982–25,334 nT**, a total field.
- **Test** (fourth column minus √(X²+Y²+Z²)):
  - **A1:** mean +0.49 nT, standard deviation 0.40, range −0.4 to +2.3.
  - **C1:** mean +0.006, standard deviation 0.19, range −0.6 to +0.7.
  - **B1** (`XYZF`, F declared): mean +0.65, standard deviation 1.13, range −6.23 to +5.55.
- **Reading:** the A1 and C1 column is a total-field value that tracks the vector magnitude, not ΔF as labelled. Whether it is scalar F or computed F is **not established** (open item O2).
- **Recommendation:** **show X, Y and Z only**, and record the label conflict in Sources (D3). **The fourth column is not used in any derived value.**
- **Minor, also recorded:** the A1 and C1 headers give `D-conversion factor 10000`, while the manual's formula (H/3438 × 10000) would give about 31,000 at Hermanus. D is not displayed, so this has no effect.

### 5.4 Definitive vs quasi-definitive (A1 vs A2; 4,320 minutes compared)

| Quantity (definitive − quasi-definitive) | Mean | SD | Min | Max |
|---|---|---|---|---|
| H (definitive H from X, Y) | −0.461 nT | 0.056 | −0.57 | −0.34 |
| D (definitive D from X, Y), arcmin | +0.474′ | 0.015 | +0.43′ | +0.51′ |
| Z | +0.820 nT | 0.040 | +0.80 | +0.90 |
| Fourth column − quasi-definitive F | −1.018 nT | 0.047 | −1.16 | −0.93 |

- These are **near-constant baseline offsets** below 1 nT, while the storm signal is about 450 nT. The final baseline barely changes what a viewer would see.
- This supports showing **definitive** values and stating the state, without a comparison panel (D5).

## 6. Delivery costs (measured or estimated)

- **Source acquisition (measured):** 1,131,953 B in 4 requests, each under 1.2 s in the pane.
- **Display derivative, A1 (sizing test only):**
  - X, Y and Z as integers in 0.1 nT units (exact source precision), **delta-coded**: 37,433 B of compact JSON, **12,921 B gzip** (level 9, mtime 0).
  - Absolute integers: 90,739 B, 23,260 B gzip.
  - The round trip is exact. The largest absolute step is 356 (35.6 nT).
  - Add about 2 KB of metadata (source, state, licence, hashes): **estimated data file ≈ 40 KB raw.**
- **Module (estimate):** about 16–18 KB, on the pattern of the section 7 module (17,652 B).
- **First open (estimate):** about 58 KB raw in 2 requests (about 20 KB transferred).
- **Static `signals.html` growth (estimate):** ≤ 8,000 B (sections 7 and 8 grew 10,607 B and 8,580 B; this would be measured and disclosed).

## 7. Display contract (proposal)

### 7.1 What is shown (recommended D1, D2, D4)

- **One panel, "Earth's magnetic field at Hermanus: 10–12 May 2024 (UTC)".** Three stacked traces share a time axis: **X (north), Y (east), Z (down)**, in nT.
  - Each trace has the **same vertical span (600 nT)**, with its own offset, so a 100 nT change looks the same size in every trace.
  - Each trace's axis shows absolute nT. A text line states the span.
  - No autoscaling between panels and no normalisation.
- **Readout (keyboard and pointer):** UTC time (with SAST secondary) and X, Y, Z to 0.1 nT. The readout shows the source value as given, with no smoothing.
  - Arrow keys step 1 minute; PageUp/PageDown step 1 hour; Home/End go to the first and last minute.
- **Labels:**
  - "Historical **definitive** data (SANSA), one-minute values, not live."
  - "Local measurement at one observatory, not a global map."
  - The state line notes that the data are "not yet in an INTERMAGNET reviewed annual set".
- **Station:** name, provider coordinates and elevation as text. No map overlay is needed. If one is used later, it shows only the station point.
- **Default selection:** the minimum of H (11 May 02:31 UTC) is a measured fact. Alternatively, the default could be the start of the interval (D7).

### 7.2 Separation rules

- No audio or sonification, no spectrum or spectrogram (Nyquist 8.3 mHz), no Schumann link and no interpolation between stations.
- No Kp, Dst or other index overlay. Storm-scale context (G5) appears only as cited text and is never computed from HER.
- No causal arrows to the section 10 flare or to infrastructure effects.
- The quasi-definitive file and the fourth column are not displayed.

### 7.3 Data, loading and failure contract (the accepted section 2, 7 and 8 pattern)

- A separate lazy module and one JSON data file load **only on Open**, each with SRI.
- The data file carries: source, observatory, interval, processing state and publication date, the GIN modification time, the request URL, the raw sha256, the licence and credit, the units, the encoding (delta-coded integers at 0.1 nT) and the component definitions.
- **Validation on load:**
  - schema and key set;
  - 4,320 records per component;
  - a regular one-minute series;
  - delta decoding reproduces checksum values held in the metadata (first, last, min and max per component);
  - units nT;
  - state "definitive".
- **Failure states:** "Data unavailable", with a retry. A missing value would be a **gap**, never a zero or an interpolation. The sample has none, but the contract handles it. Leaving the section releases the panel.

### 7.4 Validation set for the later build

- The builder reads the raw A1 bytes (sha checked), rejects any other state or interval, and rejects the sentinels 99999 and 88888 as values (they become gaps).
- It reproduces these values from the raw file: X min 9,217.4 at 11 May 02:36; Z max −22,631.0; H min 10,434.75 at 02:31.
- It checks the round trip for all 12,960 values and the fixed span (600 nT ≥ every range).
- UI tests: readout values against the raw file at chosen minutes; keyboard stepping and limits; the no-audio and no-spectrum guards; leave and reopen; failure and retry.
- Break controls for each rule, each caught only by the rule it targets.

### 7.5 Caps (D9, estimates)

Data ≤ 42,000 B; module ≤ 18,000 B; first open ≤ 60,000 B raw.

## 8. Alternatives considered

- **Interval:**
  - **B1, Oct 2003, the Halloween storms:** reviewed, with a DOI. It carries the older "scientific/academic" header wording and is 23 years old.
  - **C1, Nov 2025:** follows the section 10 flare. It invites a causal reading that this section must not make.
  - **A1, May 2024:** recommended as the clearest recent large disturbance, with complete, definitive, provider-declared data. The trade-off is no INTERMAGNET review or DOI yet (D1).
- **Observatory:**
  - **Hartebeesthoek (HBK)**, also SANSA, near Pretoria: similar terms, further from Cape Town.
  - **Observatories with broader licences** (for example Geoscience Australia or BCMT, on the exceptions list): they would trade the South African connection for clearer reuse terms. Not pursued, since HER's terms fit Mother Earth's non-commercial use.
- **Route:** SANDIMS would need registration and an eligibility judgement, so it was not used. The IRDS archives are bulk downloads, so not used either. The GIN `json`, `covJson` and `imagcdf` formats exist; IAGA-2002 was chosen because it is the documented exchange format with full headers.

## 9. Bounded build proposal (for a later go; nothing is authorised)

- **Branch:** `signals-magnetic-ui`, page only. No hub change. One SIGNALS catalogue entry (section 9) becomes live **for the magnetic subchunk only**. The ionosphere stays marked unavailable.
- **Files:**
  - builder `phase1/signals/build_magnetic.py` (reads the retained raw file via `SIGNALS_MAGNETIC_SRC`);
  - `assets/signals/magnetic/her-2024-05-10-12-min.json` and its `SOURCE.json`;
  - module `signals-magnetic.js`;
  - the SRI tool;
  - the UI test suite;
  - Sources `#signals-magnetic`;
  - a REGISTER entry.
- **Tests:** select by the testing rule. That means the new suites and the shared Signals navigation, catalogue and loader checks. Animals is untouched, and its pins are not extended.

## 10. Decisions for Chad (after GPT's review)

| # | Decision | Recommended |
|---|---|---|
| D1 | Interval | **A1: 10–12 May 2024** (definitive per SANSA; no INTERMAGNET review or DOI yet). Alternatives: B1 (Oct 2003, reviewed, with DOI) or C1 (Nov 2025). |
| D2 | Components | **X, Y, Z in nT** as distributed. Derived H/D not shown. |
| D3 | Fourth column (G) | **Exclude**, with the label conflict noted in Sources. |
| D4 | Vertical scaling | **Equal 600 nT span per trace**, stated on screen. |
| D5 | Processing state shown | **Definitive values only.** The quasi-definitive comparison goes in Sources as text, not as a panel. |
| D6 | Cadence | **One-minute only.** No one-second data, audio or spectrum. |
| D7 | Default selection | **H minimum, 11 May 02:31 UTC** (a measured fact), or the interval start. |
| D8 | Context text | **One cited sentence** (USGS: NOAA SWPC G5 classification). No overlays and no causal claims. |
| D9 | Caps | Data ≤ 42,000 B; module ≤ 18,000 B; first open ≤ 60,000 B. |
| D10 | Freshness and recheck | Recheck `GetDataModificationTime` and the raw sha before any rebuild and yearly. When INTERMAGNET publishes a reviewed 2024 set or DOI, review the credit (and the data, if changed) before updating. |
| D11 | Credit and licence | INTERMAGNET template 2 for Hermanus and SANSA Space Science, plus "CC BY-NC 4.0, via the INTERMAGNET data portal (BGS Edinburgh GIN)". For B1, add the IRDS 2020 DOI. |

## 11. Open items and limits

- **O1:** whether SANSA's own archive terms apply beyond INTERMAGNET's CC BY-NC 4.0 plus the HER commercial-use line is not established. No provider contact was made. **A question to SANSA would need Chad's say-so.**
- **O2:** the fourth column labelled G holds a total field. Whether it is scalar or computed F is not established.
- **O3:** the minute centring of the A1 and C1 values is not stated in their headers.
- **O4:** the coordinates differ slightly between the file headers, `GetCapabilities` and A2. The definitive header is used.
- **O5:** A1 and C1 have no DOI and no INTERMAGNET review yet. Provider resubmission is possible; the modification time is the check.
- **O6:** the context statements (G5 classification; 2003 transformer damage) come from published secondary sources, not from these data.
- **Not tested:** devices, engines, slow networks and screen readers. These apply only once something is built.

## 12. Sources

- INTERMAGNET, conditions of use: https://intermagnet.org/data_conditions.html
- INTERMAGNET, data downloads: https://intermagnet.org/data_download.html
- BGS Edinburgh GIN web service description: https://imag-data.bgs.ac.uk/GIN_V1/
- INTERMAGNET Technical Reference Manual, data formats (IAGA-2002): https://tech-man.intermagnet.org/stable/appendices/dataformats.html
- INTERMAGNET metadata app sources: `https://wdcapi.bgs.ac.uk/metadata/observatory-metadata?intermagnet=true`, `…/intermagnet-definitive-catalogue`
- IRDS 2020: https://doi.org/10.5880/INTERMAGNET.1991.2020
- SANSA SANDIMS: https://sandims.sansa.org.za/
- USGS, "Space Weather Events of May 10, 2024": https://www.usgs.gov/programs/geomagnetism/science/may-10-2024-magnetic-disturbance (context only)

## 13. Changes

- Rev 1 (4 Dec 2026): first issue, for GPT's independent review.
