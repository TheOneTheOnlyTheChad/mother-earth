# SIGNALS section 9, Earth's magnetic field: assessment and bounded proposal (rev 2: GPT R1–R3 and C1 addressed; Chad accepted D1–D11; for GPT's focused recheck)

4 Dec 2026 · Claude · docs only. No build, no page or hub change, no account, no provider correspondence, no production action. Times are UTC clock readings from tool output (SAST = UTC + 2). **The ionosphere is a separate subchunk and is not assessed here.**

- **Chad's go (4 Dec):** "start the bounded docs-only assessment and proposal for SIGNALS section 9, magnetic field—one observatory, one historical interval and named components in nT. Establish station-specific access/reuse terms, processing state and baseline, cadence, quality/gaps, retrieval route and acquisition size. Tell me the exact files, purpose and size before downloading. Keep ionosphere separate. No build, bulk acquisition, account, provider correspondence or production action. Reuse the completed orientation checks."
- **Orientation reused (not repeated):** main `95e29fc`; live manifest `4be38879…8d2b` gate true, 142/142 (13:53:39–13:54:37 UTC); hub 0.6.25 (13:53:50 UTC).
- **Download go:** Chad, in chat, "yes download", after the proposal of four named files (A1, A2, B1, C1; 1,131,953 B; cap 1.5 MB). **No source was downloaded for rev 2.**
- **GPT's review of rev 1 (candidate `448c1b5`):** feasibility PASS; proposal REVISE:
  - **R1:** the baseline comparison and quality conclusion;
  - **R2:** separate individual data review from annual DOI publication;
  - **R3:** preserve the accepted loading and failure contract;
  - plus **C1** (sizing reproducibility) and a source-link tidy.
  - Filed unchanged: `reviews/2026-12-04-signals-section9-assessment-review-gpt.md` (sha256 `c82fee0c…8e6b`, equal to the Mac copy). Its evidence zip is `reviews/evidence/2026-12-04-signals-section9-assessment-review-gpt/SIGNALS-SECTION9-ASSESSMENT-REVIEW-EVIDENCE-2026-12-04.zip` (`a07f9cf7…02d4`); all 13 MANIFEST entries matched by size and sha256.
- **Chad's decisions (4 Dec, relayed with GPT's review):** **D1–D11 accepted as recommended, including the H-minimum default (D7).** This is acceptance of choices, not an approval of any candidate. The build still needs GPT's recheck and Chad's go.
- **Evidence folder:** `reviews/evidence/2026-12-04-signals-magnetic-assessment/`:
  - `analyse_magnetic.py` (rev 2): standard library only. `MAGNETIC_REV=1` reproduces the rev 1 output byte for byte; the default adds the two rev 2 sections.
  - `magnetic-assessment-results.json`: rev 1 output, unchanged.
  - `magnetic-assessment-results-rev2.json`: rev 2 output. It equals rev 1 plus `rev2_definitive_vs_quasidef_xyz_2024_05_10_12` (R1) and `rev2_sizing_A1` (C1). Re-running gives identical bytes.
  - `acquisition-and-retrieval.json`: unchanged.

## 0. Bottom line

- **Feasible, small and anonymous.**
  - **Observatory:** **Hermanus (HER)**, South Africa. It is run by the **South African National Space Agency (SANSA) Space Science** and has been an INTERMAGNET member since 1993. It sits about 100 km south-east of Cape Town.
  - **Route:** the official **INTERMAGNET data portal web service** (Edinburgh GIN, hosted by BGS). It is public and anonymous and needs no key.
  - **Acquisition:** four IAGA-2002 files, **1,131,953 B**, hash-checked in the page and on the Mac.
- **Terms:** data downloaded through INTERMAGNET default to **CC BY-NC 4.0**. HER is not on INTERMAGNET's list of institutes with different conditions. INTERMAGNET's HER record reads: *"South African National Space Agency (SANSA) Space Science (SSS). Permission must be obtained for commercial use."*
  - For Chad's personal, non-commercial use, this explicit grant supports a small credited derivative. It does not grant commercial reuse or bulk redistribution.
  - SANSA's own archive (SANDIMS) was not used. Its terms remain a disclosed uncertainty (O1). They don't justify assuming extra permission, and they don't require an enquiry.
- **Processing state (rev 2, GPT R2):**
  - A1 (10–12 May 2024) and C1 are **distributed as definitive by the INTERMAGNET portal, supplied by SANSA**. Their headers say "Definitive", with publication dates 2025-07-01 and 2026-06-01.
  - They are **not included in the currently listed IRDS 2020 DOI**; the latest annual DOI covers 1991–2020.
  - **The individual HER 2024 review record was not separately verified.** INTERMAGNET documents review and approval **before** definitive data appear on the portal, and annual DOI publication is a **separate, later stage** (Reda et al. 2025, §4, §6 and Data availability). So missing from the annual DOI does **not** mean unreviewed, and this assessment claims neither a review nor its absence.
  - B1 (2003) falls in a catalogue year and station listed for IRDS 2020. The retained portal file was **not** compared byte for byte with the DOI archive.
- **Quality of the sample:** every interval is complete: **0 missing values**, a regular one-minute series, and 1,440 records per day.
  - **Definitive vs quasi-definitive, 10–12 May 2024 (rev 2, GPT R1),** in XYZ: X **+0.262 nT**, Y **+1.521 nT**, Z **+0.820 nT** (means; SD ≤ 0.055 nT). In native HDZ: H −0.461 nT, **D +0.474 arcmin (an angle, not nT)**, Z +0.820 nT.
  - These are **sample differences consistent with a small baseline revision**. They are small next to the storm's roughly 450 nT excursion. The comparison does not isolate every correction the provider applied. It **does not test INTERMAGNET's quasi-definitive criterion**, which concerns monthly XYZ means, so no compliance claim is made.
- **One source problem found:** in the 2024 and 2025 definitive files, the fourth column is labelled **G**, which the format defines as **ΔF**. It holds **about 25,000 nT, a total-field value**. Recommended and accepted: **show X, Y and Z only** (D3).
- **Accepted proposal (for a later build go; nothing is built):** one panel showing **Hermanus X (north), Y (east) and Z (down) in nT, one-minute values, 10–12 May 2024 UTC**. It has a shared time axis, three stacked traces at **equal 600 nT span and equal plot height**, a keyboard and pointer readout, and a default selection at the **minimum of H computed from X and Y** (11 May 2024 02:31 UTC). The loading contract is §7.3.

## 1. What was done, by evidence level

| Level | What |
|---|---|
| Documentation read (in full, in the browser pane) | Master spec §9 (magnetic part), the INTERMAGNET and SANSA access-audit rows, the shared implementation contract and the chunk order.<br>INTERMAGNET **conditions of use** page.<br>INTERMAGNET **data download** page.<br>**GIN web service description**.<br>**SANDIMS** home page.<br>INTERMAGNET technical manual **data formats** appendix (IAGA-2002).<br>**Rev 2:** Reda, Heumez & Matzka (2025), GI 14, 319–324, doi:10.5194/gi-14-319-2025: §4 (scope of control; accepted definitive data on the portal "following approval"), §6 (annual DOI waited for all observatories; becoming incremental) and Data availability ("Definitive data currently under peer review are not publicly available").<br>**Rev 2:** USGS "May 10, 2024 Magnetic Disturbance" (the URL GPT found readable). |
| Read through GPT's review (relayed, not re-read by Claude) | The technical manual's terminology page for the quasi-definitive criterion (monthly XYZ means). It is GPT's citation, labelled as such, and the R1 correction does not depend on it. |
| Responses read (metadata only, before the go) | GIN `GetDataDirectory`, `GetDataModificationTime` and `GetCapabilities`; the metadata app's `wdcapi.bgs.ac.uk` sources; DataCite; HEAD on the four data URLs. |
| Bytes fetched (after the go) | A1, A2, B1 and C1 (§2): all status 200, 14:25:33–14:25:41 UTC. **Nothing fetched for rev 2.** |
| Data parsed | All four files, by `analyse_magnetic.py`. **Rev 2 adds** the XYZ comparison (A1 − A2) and the sizing measurement. |
| Derivative validated | Only the sizing test: delta-coded integers at the source precision (0.1 nT) for A1, with an exact round trip. **No display derivative was built.** |
| Not done | No account, login, embargo username, SANDIMS registration or provider correspondence. No one-second data, IRDS archive or annual-archive download. No build. |

## 2. Retained sample (Mac `_source-data/signals-magnetic/`; unchanged since rev 1)

All four files are HER, one-minute, `orientation=Native`, IAGA-2002 with UNIX line endings, from `GINServices?Request=GetData` (URLs in `acquisition-and-retrieval.json`). `SHA256SUMS` was checked 4/4 OK on the Mac and after staging. GPT checked all four independently.

| ID | File | Interval (UTC) | Processing state (as distributed) | Bytes | SHA-256 |
|---|---|---|---|---|---|
| A1 | `HER_20240510_3d_min_definitive.iaga2002.txt` | 10–12 May 2024 | Definitive (header publication 2025-07-01) | 308,637 | `39a4fe09…6376` |
| A2 | `HER_20240510_3d_min_quasi-def.iaga2002.txt` | 10–12 May 2024 | Quasi-definitive (header publication 2024-06-03) | 308,282 | `f7717c34…d7bc` |
| B1 | `HER_20031029_3d_min_definitive.iaga2002.txt` | 29–31 Oct 2003 | Definitive (header publication 2023-01-24; a catalogue year listed for IRDS 2020) | 308,637 | `5a35f5b6…bac8` |
| C1 | `HER_20251112_2d_min_definitive.iaga2002.txt` | 12–13 Nov 2025 | Definitive (header publication 2026-06-01) | 206,397 | `096f2d98…9b49` |

- **Purpose of each:** A1 is the chosen interval (D1). A2 is the processing-state comparison. B1 and C1 were alternatives and are kept as assessment evidence only.
- **Save note:** the pane's first save of A2 was skipped. It was re-saved at 14:25:51 UTC from the same in-page bytes, with no second fetch. The hash matched.

## 3. Source, version, access and rights (checked 4 Dec 2026)

### 3.1 Retrieval route

- **Service:** `https://imag-data.bgs.ac.uk/GIN_V1/GINServices`, documented at `/GIN_V1/`.
  - `GetData` takes the observatory, the cadence, the start date, a duration, `publicationState`, the orientation and the format.
  - It works with no key or login. A login exists only to waive embargoes.
- **Best-available rule:** a multi-day request returns one publication state for the whole span. **A build requests `publicationState=definitive` explicitly.**
- **Reachability:** the browser pane reaches the service (CORS allowed). The container and Mac VM shells do not (curl status 000).
- **Embargo:** HER's data embargo is 744 h (31 days). This does not affect historical data.
- **Modification times** (read 14:20:59 UTC):

  | State | Interval | Modified |
  |---|---|---|
  | Definitive | 9–13 May 2024 | 2026-01-01T03:41:06Z |
  | Quasi-definitive | 9–13 May 2024 | 2024-06-03 |
  | Definitive | 11–14 Nov 2025 | 2026-06-24T03:33:06Z |

  The modification time is a **change indicator**. Byte custody rests on the **retained raw hashes**. A local hash is not a newly fetched remote digest, and a pinned source is never silently replaced (D10).

### 3.2 Processing state and baseline

- **The four publication states, as the GIN page defines them:**
  - **Reported:** no baseline.
  - **Adjusted:** provisional baseline, no guarantee of closeness.
  - **Quasi-definitive:** provisional baseline, accuracy within a defined limit of the final value.
  - **Definitive:** all adjustments completed; the provider declares that no further changes will be made.
- **How the values are made:** variometer recordings are combined with manual absolute observations through a fitted baseline.
- **Online definitive data and annual DOIs are separate stages (rev 2, GPT R2):**
  - **Review before the portal:** Reda et al. (2025, §4) say accepted definitive data are available on the GIN portal "following approval by a DCTT volunteer and the INTERMAGNET organization". Their Data availability statement says definitive data under peer review are not publicly available.
  - **Annual DOIs come later:** their §6 says the annual DOI historically waited until datasets from all observatories were finalised, and that DOI publication is becoming incremental.
  - **What was checked here:**
    - the definitive catalogue (`wdcapi.bgs.ac.uk/metadata/intermagnet-definitive-catalogue`) lists years 1991–2020, with HER in 1993–2020;
    - DataCite lists 9 INTERMAGNET DOIs, the latest IRDS 2020.
  - **Wording used:** A1 is "distributed as definitive by the INTERMAGNET portal, supplied by SANSA; not included in the currently listed IRDS 2020 DOI. The individual HER 2024 review record was not separately verified."
  - **No HER 2024 review receipt was obtained.** This assessment claims neither a verified review nor the absence of one.
- **B1:** its year and station are in the catalogue, which supports citing IRDS 2020 if B1 were ever used. The retained portal file was **not** compared byte for byte with the DOI archive, and that archive was not acquired.
- **One-second data:** 10–11 May 2024 HER one-second data exist only as "reported" (no baseline). They are out of scope (D6).

### 3.3 Rights, attribution and citation

- **Licence:** INTERMAGNET's conditions page says data downloaded through INTERMAGNET are licensed **CC BY-NC 4.0** unless otherwise noted. Commercial use, sale or bulk distribution to third parties needs the operating institute's written permission. The exceptions list names only BCMT and Geoscience Australia.
- **HER line:** "South African National Space Agency (SANSA) Space Science (SSS). Permission must be obtained for commercial use."
- **Fit (rev 2 wording, GPT D11):**
  - **The grant:** for Chad's stated personal, non-commercial use, the explicit INTERMAGNET grant supports a small derivative (three days, one station). It needs credit, source and licence links, and a record of the transformations.
  - **Public reachability** does not by itself make the use commercial. **Having no charge** does not settle every future use either.
  - **Limits:** this assessment grants no commercial reuse or bulk redistribution.
  - **Separate licences:** third-party data terms stay distinct from the repository's code licence. The derivative's metadata and Sources carry the CC BY-NC 4.0 data licence.
- **File-header vintages:** B1 and A2 carry an older "scientific/academic use" comment that defers to the INTERMAGNET site's conditions. A1 points to the current conditions page. The current site conditions govern data downloaded now.
- **SANDIMS:** not used. Whether SANSA would read its own archive terms as reaching INTERMAGNET-distributed HER data is an **unpublished provider interpretation**. It stays a disclosed uncertainty (O1); no enquiry is made or required, and no extra permission is assumed.
- **Credit (D11, accepted):** INTERMAGNET acknowledgement template 2: "The results presented rely on the data collected at Hermanus. We thank the South African National Space Agency (SANSA) Space Science for supporting its operation and INTERMAGNET for promoting high standards of magnetic observatory practice (www.intermagnet.org)." Add "CC BY-NC 4.0; data via the INTERMAGNET data portal (BGS Edinburgh GIN)". **No personal contact data** goes into the repo.

## 4. What the measurements are

- **Quantity:** the geomagnetic field vector at the observatory, in **nanotesla (nT)**, as **one-minute values**.
- **Native components in A1** (`Reported XYZG`, sensor orientation HDZF):
  - **X:** geographic north.
  - **Y:** geographic east.
  - **Z:** vertically down. Z is negative at Hermanus.
  - A2 reports H, D, Z, F, with **D in minutes of arc**.
- **Cadence and bandwidth:** 5 s digital sampling (header), published as one-minute values. **The Nyquist frequency of 1/120 Hz ≈ 8.3 mHz is a ceiling, not proof of a validated passband at that limit** (rev 2). These data cannot show Schumann resonances, audio or any spectrum above that ceiling.
- **Time stamps:**
  - B1 states "Average 1-Minute (00:30-01:29)".
  - **A1 states only "1-minute"**, so no minute alignment or centring is asserted. The display labels values as "one-minute values stamped at the minute (UTC)".
- **Coverage (rev 2):** a gap-free definitive file shows the published series is complete. It **does not prove uninterrupted raw instrument coverage**, because providers may fill definitive data from a backup system.
- **This is a local measurement** at one site. It is not a global storm index, and no global interpolation is proposed.

## 5. What the files contain (from `magnetic-assessment-results.json`, plus the two rev 2 sections of `…-rev2.json`)

### 5.1 Structure and completeness

| File | Records | Expected | Regular 1-min | Missing (each component) | Header coordinates |
|---|---|---|---|---|---|
| A1 | 4,320 | 4,320 | yes | 0 | −34.425, 19.225, 26 m |
| A2 | 4,320 | 4,320 | yes | 0 | −34.400, 19.200, 0 m |
| B1 | 4,320 | 4,320 | yes | 0 | −34.425, 19.225, 26 m |
| C1 | 2,880 | 2,880 | yes | 0 | −34.425, 19.225, 26 m |

- `GetCapabilities` gives −34.430, 19.230. The display shows A1's header coordinates, labelled as provider-reported.
- **Precision:** X, Y and Z are given to 0.1 nT.

### 5.2 Ranges over each interval (nT unless stated)

| Interval | X range (min at) | Y range | Z range | H = √(X²+Y²) range (min at) | Largest 1-min change (component, at) |
|---|---|---|---|---|---|
| A1, 10–12 May 2024 | 507.2 (11 May 02:36) | 307.2 | 388.0 | 457.8 (11 May 02:31) | 35.6 (X, 10 May 17:07) |
| B1, 29–31 Oct 2003 | 405.1 (30 Oct 23:36) | 458.5 | 436.6 | 455.0 (29 Oct 06:58) | 65.5 (X, 29 Oct 14:25) |
| C1, 12–13 Nov 2025 | 474.7 (12 Nov 11:46) | 224.7 | 323.6 | 449.0 (12 Nov 11:48) | 49.9 (X, 12 Nov 03:05) |

- **Span:** the largest component range is 507.2 nT (A1, X). **A fixed 600 nT span per trace** covers every candidate. GPT confirmed this independently.
- **The default selection (D7):** H minimum at index 1591 (zero-based), **11 May 2024 02:31 UTC**. H ≈ 10,434.75 nT, computed from X and Y; GPT computed 10,434.7453. H is not a plotted component. This is the H minimum, **not the minimum of every component** (X's minimum is at 02:36), and not a local G5 determination.
- **Context (D8, accepted), not derived from these files:** USGS reports that NOAA SWPC classified the 10 May 2024 disturbance as G5 (https://www.usgs.gov/programs/geomagnetism/science/may-10-2024-magnetic-disturbance-peak-dst-351-nt, read in the pane 4 Dec). **Rev 2:** the infrastructure context from rev 1 is dropped; the display does not need it.

### 5.3 The fourth column (G) problem (not resolved; D3 accepted)

- **The format definition:** the technical manual defines G as ΔF. Reda et al. (2025, §4) likewise describe G in the submitted binary definitive set as "the difference between vector and scalar observations".
- **What A1 and C1 hold:** their `HERG` column is about 24,982–25,334 nT. Fourth column minus √(X²+Y²+Z²):
  - **A1:** mean +0.49 nT, SD 0.40, range −0.4 to +2.3;
  - **C1:** mean +0.006, SD 0.19, range −0.6 to +0.7;
  - **B1 (F declared):** mean +0.65, SD 1.13, range −6.23 to +5.55.
- **Reading:** a total-field value, not ΔF as labelled. Whether it is scalar or computed F is **not established** (O2). **It is excluded, and no derived value uses it.**
- **Minor:** A1 and C1 give `D-conversion factor 10000`, against the manual's formula (about 31,000 at Hermanus). D is not displayed.

### 5.4 Definitive vs quasi-definitive (A1 − A2; 4,320 minutes; rev 2, GPT R1)

**In XYZ** (`rev2_definitive_vs_quasidef_xyz_2024_05_10_12`; A2 converted with Xq = Hq·cos Dq, Yq = Hq·sin Dq, with D converted from arcminutes to radians). This reproduces GPT's table exactly:

| Component | Mean (nT) | SD (nT) | Min (nT) | Max (nT) |
|---|---:|---:|---:|---:|
| X | +0.262 | 0.055 | +0.14 | +0.39 |
| Y | +1.521 | 0.050 | +1.38 | +1.64 |
| Z | +0.820 | 0.040 | +0.80 | +0.90 |

**In native HDZ** (rev 1 section, unchanged; each quantity in its own unit):

| Quantity | Unit | Mean | SD | Min | Max |
|---|---|---:|---:|---:|---:|
| H (A1 H from X, Y) | nT | −0.461 | 0.056 | −0.57 | −0.34 |
| D (A1 D from X, Y) | **arcmin (angle)** | +0.474 | 0.015 | +0.43 | +0.51 |
| Z | nT | +0.820 | 0.040 | +0.80 | +0.90 |
| Fourth column − A2 F | nT | −1.018 | 0.047 | −1.16 | −0.93 |

- **Rev 1's claim was wrong (GPT R1).** "All offsets below 1 nT" mixed an angle with nT. In XYZ, Y differs by +1.52 nT on average, and the fourth-column difference reaches −1.16 nT. **The rev 1 statement "well inside the 5 nT quasi-definitive target" is withdrawn.** That criterion concerns **monthly XYZ means**, and a three-day comparison cannot establish it.
- **Corrected reading:** these are **sample differences consistent with a small baseline revision**, nearly constant over the interval. They are small next to the storm's roughly 450 nT excursion. The comparison alone does not isolate every correction the provider applied.
- **D5 still stands:** show definitive values, with the state stated. The comparison goes in Sources as text, with its units.

## 6. Delivery costs (measured or estimated)

- **Source acquisition (measured):** 1,131,953 B in 4 requests.
- **Display derivative, A1, sizing test (rev 2: now reproducible, C1):** `rev2_sizing_A1` in `…-rev2.json`:
  - **Layout:** `{"x":[…],"y":[…],"z":[…]}`, integers in 0.1 nT units, compact JSON. Exact at source precision: true.
  - **Delta-coded:** 37,433 B, sha256 `739d1728…bf73`. **12,921 B gzip** (Python gzip level 9, mtime 0, zlib 1.3).
  - **Absolute:** 90,739 B, sha256 `b35447a7…fd36`; 23,260 B gzip.
  - **Round trip:** exact. Largest absolute steps: 356 / 254 / 275 units (X / Y / Z).
  - **GPT's measurement:** 12,916 / 23,242 B gzip, for **byte-identical layout files** (GPT's lowercase-key layouts have the same SHA-256 values). So the difference is only the gzip toolchain.
  - **These are estimates for the display file,** not measured implementation performance. Transfer sizes are estimates until observed.
- **Estimated data file:** about 40 KB raw, with metadata.
- **Module:** about 16–18 KB (estimate).
- **First open:** about 58 KB raw in 2 requests.
- **Static `signals.html` growth:** ≤ 8,000 B (estimate). It will be measured and disclosed at the preview.

## 7. Display contract (accepted D1–D11; rev 2 clarifications)

### 7.1 What is shown

- **One panel, "Earth's magnetic field at Hermanus: 10–12 May 2024 (UTC)".** Three stacked traces share a time axis: **X (north), Y (east), Z (down)**, in nT, with their source values, units and signs.
  - Each trace has an **equal 600 nT span and an equal plot height** (rev 2), with absolute axes, its own offset, and the span stated in text.
  - No autoscaling between traces and no normalisation.
- **Readout (keyboard and pointer):** UTC time (with SAST secondary) and X, Y, Z to 0.1 nT, exactly as distributed.
  - Arrow keys step 1 minute; PageUp/PageDown step 1 hour; Home/End go to the first and last minute.
- **Default selection (D7):** index 1591, 11 May 02:31 UTC. It is labelled **"lowest horizontal intensity (H, computed from X and Y) in this interval"**, and is not called the minimum of each component.
- **Labels:**
  - "Historical **definitive** one-minute values as distributed by INTERMAGNET (supplied by SANSA). Not live."
  - "Local measurement at one observatory, not a global map."
  - Sources carries the R2 wording about review and DOI.
- **Station:** name, provider coordinates and elevation as text.

### 7.2 Separation rules

- No audio or sonification, and no spectrum or spectrogram.
- No Schumann link and no interpolation between stations.
- No Kp, Dst or index overlay. The G5 context is one cited sentence (D8).
- No causal arrows to section 10 or to infrastructure.
- The quasi-definitive file and the fourth column are not displayed.

### 7.3 Data, loading and failure contract (rev 2, GPT R3: the accepted section 7 module behaviour, kept)

- **Nothing loads until Open.** After Open:
  - one SRI-pinned module;
  - one data file, `assets/signals/magnetic/her-2024-05-10-12-min.json` (name proposed). The module pins the data file's byte length and SHA-256.
- **Lifecycle (as in the section 7 module):**
  - **Generation token:** each Open increments it, and every await rechecks it (`alive()`), so a late result from an earlier Open is dropped.
  - **One AbortController** per Open.
  - **One overall 15 s deadline**, set at Open and rechecked before reveal.
  - **Leave, close and `pagehide`** retire the generation, abort the fetch, clear the view and offer a working Open again.
  - **Reveal happens only after** a hidden, inert build and draw succeed.
- **Checks in order:**
  1. **Capped read:** stop reading once the bytes exceed the pinned length (the Content-Length check and the streamed total).
  2. **Exact length and SHA-256** before parse.
  3. **Parse.**
  4. **Schema and encoding validation.**
  5. **Build and draw.**
- **Failure classes:**
  - **Terminal, with no retry** (the same pinned file would fail again): **integrity** (overrun, length or hash mismatch) and **schema** (parse error or any validation failure below). Message: "Couldn't load the magnetic-field data (…). Nothing is drawn. The same file would fail again, so there is no retry; reloading the page checks it once more."
  - **Retryable,** with a "Try again" button: **network** (fetch error, HTTP error, cancelled request), **timeout** (deadline passed) and **draw** (build or draw threw; the description and text stay available).
- **Schema and encoding validation (before anything is drawn):**
  - **Identity:**
    - fixed `schema` string; `observatory` "HER";
    - `interval` exactly 2024-05-10T00:00Z to 2024-05-12T23:59Z;
    - `cadence_s` 60; `units` "nT";
    - `state` "definitive";
    - the source request URL and the raw file SHA-256 equal to the pinned values;
    - `encoding` "delta-int-0.1nT".
  - **Arrays:**
    - `x`, `y` and `z` each exactly 4,320 entries;
    - every entry a **finite safe integer** (`Number.isSafeInteger`). `null`, booleans, strings, fractional numbers, NaN and Infinity are rejected and never coerced.
  - **Decoding:**
    - cumulative sums are computed and checked to stay finite and safe;
    - the decoded first, last, min and max per component must equal the values in the file's metadata. These summaries are **consistency checks, not a cryptographic checksum**; byte integrity comes from the pinned digest.
    - the decoded range per component must fit within the 600 nT span.
  - **Gaps:**
    - this pinned A1 file is gap-free, so **any gap marker is rejected** (a schema failure);
    - there is no null-gap or reset encoding in this build, so a missing delta can never zero or shift the rest of a series;
    - a general gap feature is out of scope and would need its own design and review.
- **The builder** reads the retained A1 bytes (SHA-256 checked), requests nothing, and rejects any other state, interval or orientation. It rejects the sentinels 99999 and 88888 and fails rather than encoding gaps. It also fails if its own output breaks any check above.

### 7.4 Validation set for the later build

- **Builder:**
  - reproduces from the raw file: X min 9,217.4 at 11 May 02:36; Z max −22,631.0; H min 10,434.75 at index 1591 (02:31);
  - round trip of all 12,960 values;
  - the 600 nT span holds;
  - sentinel and gap rejection.
- **UI:**
  - readout against the raw file at chosen minutes, including the default;
  - keyboard stepping and limits;
  - no-audio and no-spectrum guards;
  - leave and reopen;
  - late-result guard;
  - each failure class shows its message, with "Try again" present for network, timeout and draw failures and absent for integrity and schema failures.
- **Break controls,** each caught only by the rule it targets: length overrun, hash, parse, each identity field, array count, null / boolean / fractional / unsafe entry, decoded-summary mismatch, gap marker, deadline, abort and late result. Selected by the testing rule: no broad pack and no Animals pin extension.

### 7.5 Caps (D9, accepted; estimates)

Data ≤ 42,000 B; module ≤ 18,000 B; first open ≤ 60,000 B raw. Measured and disclosed at the preview.

## 8. Alternatives considered (unchanged in substance)

- **Interval:**
  - B1, Oct 2003: a catalogue year listed for IRDS 2020, but with older header wording.
  - C1, Nov 2025: it invites a causal reading of section 10.
  - **A1, May 2024 (chosen):** the clearest recent large disturbance, complete, distributed as definitive.
- **Observatory:** Hartebeesthoek (HBK, also SANSA) is further from Cape Town. Observatories on INTERMAGNET's exceptions list have clearer reuse terms but no South African connection.
- **Route:** SANDIMS needs registration and an eligibility judgement. The IRDS archives are bulk downloads.

## 9. Bounded build proposal (for a later go; nothing is authorised)

- **Branch:** `signals-magnetic-ui`, page only. No hub change. Section 9's catalogue entry becomes live **for the magnetic subchunk only**; the ionosphere stays marked unavailable.
- **Files:**
  - `phase1/signals/build_magnetic.py` (via `SIGNALS_MAGNETIC_SRC`);
  - `assets/signals/magnetic/her-2024-05-10-12-min.json` and `SOURCE.json`;
  - `signals-magnetic.js`;
  - the SRI tool;
  - the UI test suite;
  - Sources `#signals-magnetic`;
  - a REGISTER entry.
- **Tests:** select by the testing rule. That means the new suites plus the shared Signals navigation, catalogue and loader checks.

## 10. Decisions (Chad accepted D1–D11 as recommended, 4 Dec; rev 2 wording)

| # | Decision | Accepted |
|---|---|---|
| D1 | Interval | **A1: 10–12 May 2024**, distributed as definitive by the INTERMAGNET portal (SANSA). Not in the currently listed IRDS 2020 DOI; the individual review record was not separately verified. |
| D2 | Components | **X, Y, Z in nT** as distributed. |
| D3 | Fourth column (G) | **Excluded**, with the label conflict noted in Sources. |
| D4 | Vertical scaling | **Equal 600 nT span and equal plot height per trace**, stated on screen. |
| D5 | Processing state shown | **Definitive values only.** The comparison (§5.4, both tables with their units) goes in Sources as text. |
| D6 | Cadence | **One-minute only.** No one-second data, audio or spectrum. |
| D7 | Default selection | **H minimum (H computed from X, Y), index 1591, 11 May 2024 02:31 UTC.** |
| D8 | Context text | **One cited sentence:** USGS, attributing the G5 classification to NOAA SWPC (the `…-peak-dst-351-nt` URL). |
| D9 | Caps | Data ≤ 42,000 B; module ≤ 18,000 B; first open ≤ 60,000 B (estimates). |
| D10 | Freshness and recheck | Yearly and before any rebuild, recheck `GetDataModificationTime` (a change indicator) and the retained raw SHA-256 (custody). Watch new INTERMAGNET annual or incremental DOI publications and review the credit if HER 2024 is included. Never silently replace the pinned source; preserve earlier versions. |
| D11 | Credit and licence | INTERMAGNET template 2 for Hermanus and SANSA Space Science, plus "CC BY-NC 4.0, via the INTERMAGNET data portal (BGS Edinburgh GIN)". Data terms stay distinct from the code licence. |

## 11. Open items and limits

- **O1:** whether SANSA would read its archive terms as reaching INTERMAGNET-distributed HER data is an unpublished provider interpretation. It stays disclosed; no enquiry is made or required, and none is authorised.
- **O2:** the fourth column labelled G holds a total field; whether scalar or computed is not established.
- **O3:** the minute alignment of A1 values is not stated in the header and is not asserted.
- **O4:** the coordinates differ slightly between sources; A1's header is used.
- **O5 (rev 2):** the individual HER 2024 review record was not separately verified, and HER 2024 is not in the currently listed annual DOI. Provider resubmission is possible; the modification time indicates change.
- **O6 (rev 2):** the G5 context comes from USGS, attributing NOAA SWPC. It is not derived from these data.
- **O7 (rev 2):** gap-free definitive data do not prove uninterrupted raw instrument coverage. The 8.3 mHz Nyquist frequency is a ceiling, not a validated passband.
- **Not tested:** devices, engines, slow networks and screen readers. These apply once something is built.

## 12. Sources

- INTERMAGNET, conditions of use: https://intermagnet.org/data_conditions.html
- INTERMAGNET, data downloads: https://intermagnet.org/data_download.html
- BGS Edinburgh GIN web service description: https://imag-data.bgs.ac.uk/GIN_V1/
- INTERMAGNET Technical Reference Manual, data formats (IAGA-2002): https://tech-man.intermagnet.org/stable/appendices/dataformats.html; terminology (quasi-definitive criterion; via GPT's review): https://tech-man.intermagnet.org/stable/appendices/terminology.html
- Reda, J., Heumez, B., Matzka, J. (2025): The INTERMAGNET framework for peer-review and activities for improvement of 1 min Definitive Data quality and availability. Geosci. Instrum. Method. Data Syst. 14, 319–324. https://doi.org/10.5194/gi-14-319-2025
- INTERMAGNET metadata app sources: `https://wdcapi.bgs.ac.uk/metadata/observatory-metadata?intermagnet=true`, `…/intermagnet-definitive-catalogue`
- IRDS 2020: https://doi.org/10.5880/INTERMAGNET.1991.2020
- SANSA SANDIMS: https://sandims.sansa.org.za/ (not used)
- USGS, "May 10, 2024 Magnetic Disturbance": https://www.usgs.gov/programs/geomagnetism/science/may-10-2024-magnetic-disturbance-peak-dst-351-nt (context only)

## 13. Changes

- **Rev 1 (4 Dec 2026, `448c1b5`):** first issue, for GPT's independent review.
- **Rev 2 (4 Dec 2026):** GPT R1–R3, C1 and the source-link tidy; Chad's acceptance of D1–D11.
  - **R1:** XYZ comparison added and reproduced; D kept as an angle; the sub-1-nT and 5 nT compliance statements withdrawn (§0, §5.4, D5).
  - **R2:** review and annual DOI separated, with Reda et al. (2025) read directly; the "no INTERMAGNET review yet" wording removed (§0, §2, §3.2, §7.1, §8, D1, D10, O5); no byte comparison of B1 with the DOI archive claimed.
  - **R3:** §7.3 restates the section 7 contract: terminal integrity and schema failures; retryable network, timeout and draw failures; capped read; hash before parse; deadline, cancellation and generation guard; safe-integer delta and no-gap validation.
  - **C1:** the sizing code and output are in the script and the rev 2 results, with toolchain and layout hashes. GPT's layouts are byte-identical; gzip differs by toolchain.
  - **Tidy:** USGS URL corrected and transformer context dropped; equal plot heights; H-minimum explanation; the Nyquist ceiling and coverage notes; rights wording per GPT.
  - **No source download, no build.**
