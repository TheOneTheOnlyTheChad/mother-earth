# Sun spec — assessment B: what Parker measured (released observations)

Rev 2.1 · 30 Nov 2026 · Claude · **docs only. GPT's recheck: PASS as a bounded assessment** (`reviews/2026-11-30-sun-step1-rev2-gpt-recheck.md`).
- **Under:** GPT's spec rev 1 (`docs/concepts/SUN-REFERENCE-GLOBE-AND-PARKER-DATA-SPEC-REV1-2026-11-25.md`, filed unchanged) and Chad's scope (`docs/concepts/SUN-SCOPE-AND-SEQUENCE.md`).
- **Answers:** GPT's review `reviews/2026-11-30-sun-step1-assessments-gpt-review.md` (B1–B4); the mapping is in §5.
- **Requests:** made through the browser pane on Chad's Mac; the container and the Mac shell cannot reach CDAWeb. Every request is identified by size and sha256. Rev 2 retains its field inputs on the Mac and adds executable code.
- **No change** to the page, hub or collector. Evidence: `docs/research/sun-b/`.

## 0. Bottom line

- **The magnetic-field chart is feasible on the page's existing December 2024 example.** The starter product `PSP_COHO1HR_MERGED_MAG_PLASMA` (DOI 10.48322/19ed-kz70) has field values for every hour of 20–30 Dec 2024.
- **How the field's hourly values were made, tested on seven hours.** Four hours on 20 Dec and three inside the example window on 24 Dec, at closest approach, were tested against the source's own one-minute vectors (`PSP_FLD_L2_MAG_RTN_1MIN`), with retained inputs and code. They agree with **the plain mean of the hour that starts at the time tag**. They do not agree with an hour centred on the tag.
  - **B** is the magnitude of that mean vector, below the mean of the one-minute magnitudes in every tested hour.
  - The documented minimum-sample rule is unknown. These seven hours each had 60 one-minute samples, which is not a promise for every hour.
- **Plasma** (speed, density, radial temperature; all from the Solar Probe Cup, "only good quality") is missing across closest approach in the December 2024 example:
  - row tags **22 Dec 13:00 to 26 Dec 13:00 UTC inclusive** (97 rows), first valid tag after the gap **26 Dec 14:00**;
  - and **29 Dec 14:00 to 22:00 inclusive** (9 rows), next valid **29 Dec 23:00**.
  
  Why these hours are missing is not established; the page would say "unavailable in this product".
- **Plasma near other perihelia** looks sparse in an exploratory scan (0–39 % of hourly rows within an approximate four-day window). That scan is approximate and not reproducible from retained inputs, so it is **not used to rank encounters** (B3).
- **Temperature stays out of the first slice.** This product's temperature is radial, from a one-dimensional fit, and the conversion to kelvin is not stated.
- **Position:** the product's own position agrees better with the page's Horizons example at the time tag than at tag + 30 min. The remaining longitude offset (up to 0.82°) is not explained here.
- **Cost:**
  - ten days of all 15 variables is a 28,993 B CSV, fetched in 1.1 s;
  - a pinned page file for one encounter would be a few kilobytes;
  - no collector is needed.

## 1. The product as read and measured

**Read 30 Nov 2026:**
- HAPI info (HAPI 2.0; contact Natalia Papitashvili, NASA/GSFC);
- CDAWeb notes `NotesP.html#PSP_COHO1HR_MERGED_MAG_PLASMA`;
- COHOWeb's coverage table and coordinate definitions.

| Variable | Units | Source (per notes) | Printed precision | What it is (measured or read) |
|---|---|---|---|---|
| `BR`, `BT`, `BN` | nT | `PSP_FLD_L2_MAG_RTN_1MIN` (FIELDS fluxgate) | 0.01 | RTN components. In the seven tested hours, the mean of the hour starting at the tag (§2, S2 and S5) |
| `B` | nT | same | 0.01 | "Magnitude, Avg. B field". Equals √(BR²+BT²+BN²) within printed rounding across all 240 rows of S1 (ratio 0.99974765–1.00014762). With S2/S5 this supports **magnitude of the hour's mean vector** |
| `VR`, `VT`, `VN`, `ProtonSpeed` | km/s | `PSP_SWP_SPC_L3I` ("proton bulk velocity … 1-dimensional Maxwellian fitting … Only Good Quality") | 0.1 | ProtonSpeed = |(VR, VT, VN)| within printed rounding. **Plasma time convention not verified** (open O1) |
| `protonDensity` | cm⁻³ | SPC L3i ("[total] proton density … Only Good Quality") | 0.1 | — |
| `protonTemp` | K | SPC L3i "radial [most probable] thermal speed"; notes: "scalar (radial component) temperatures" | 1 | A radial temperature; conversion not stated |
| `radialDistance`, `heliographicLatitude/Longitude` | AU, ° | HELIOWeb trajectory, HGI frame | 0.01 AU, 0.1° | Closer to the Horizons example at the tag than at tag + 30 min (§2). **Continues to 31 Dec 2026, past the last measurement**, so it is not a measurement |

**Product facts:**
- **Fill:** `-1.0E31` for every variable. Missing hours are rows of fill.
- **Coverage:**
  - HAPI declares 2018-01-01 to 2026-12-31;
  - in the exploratory S3 response, the last non-fill field row was 2026-04-30T23 and the last plasma row 2026-05-30T23. COHOWeb's table independently gives PSP Bale 2018/10/06–2026/04/30 and Kasper 2018/10/31–2026/05/30. The last-hour values come from S3, which is not retained.
- **Not stated in anything read:**
  - the minimum number of source samples per hour;
  - the radial-thermal-speed-to-kelvin conversion;
  - a science-data product version. SPASE schema 2.7.2 is a metadata schema version, not a data version.
- **Rights and acknowledgement (O3):** GPT read the SPASE record directly. Its data AccessInformation RightsList states **Open/CC0**, separately from the metadata licence, and it requests acknowledgement of N.E. Papitashvili, the data providers and CDAWeb (`https://spase-metadata.org/NASA/NumericalData/ParkerSolarProbe/MAGandPLS/PT1H`). I have not re-read it. A release credits:
  - the DOI with "Accessed on <date>", as the CDAWeb notes ask;
  - N.E. Papitashvili and CDAWeb;
  - FIELDS (PI Bale) and SWEAP/SPC (PI Kasper), the PIs COHOWeb names.

## 2. Requests and what each showed

| | Request | Size / sha256 | Retained | Result |
|---|---|---|---|---|
| S1 | COHO, all 15 variables, 20–30 Dec 2024 | 28,993 B, `68ead111…05fd`, 240 rows | **Yes**, Mac `_source-data/sun-parker-b/` | Field complete. Plasma fill rows as in §0 (B1 table below). Valid ranges: B 11.1–1592 nT, speed 183–798 km/s, density 12–2305 cm⁻³, radial temperature 70,228–1,713,190 K. Minimum distance 0.05 AU (2 decimals) |
| S2 | FIELDS 1-min RTN, 19 Dec 23:00 – 20 Dec 04:00 | 18,100 B, `b9af5aa8…76d4`, 300 rows | **Yes** (re-fetched 30 Nov 10:30 UTC; byte-identical to the first fetch) | `field_hourly_check_2.py` on the retained bytes: start-of-hour rule, four hours, 60 samples each, worst residual 0.0097 nT; centred rule worst 8.67 nT |
| S5 (new) | FIELDS 1-min RTN, 24 Dec 2024 10:00–14:00 (inside the example, at closest approach) | 14,562 B, `399e69f4…69a5`, 240 rows | **Yes** | Same script: start-of-hour rule, hours 11:00–13:00 tested (10:00 lacks the half-hour before it). Start-of-hour residuals are at most 0.68 nT (0.34, 0.62, 0.68 for hours 11–13), against 41–60 nT for the centred rule. The larger residuals are consistent with the HAPI CSV printing three significant figures: at about 1,500 nT a one-minute value is rounded to the nearest 10 nT, so each printed value can be off by up to 5 nT. That is consistent with rounding; it is not shown to be the only cause. |
| S3 | COHO, 5 variables, whole product | 4,375,492 B, `f94837fc…aa30`, 73,535 rows | No (re-fetchable; summary only) | **Exploratory only** (B3) |
| S4 | SPAN-I partial moments (`PSP_SWP_SPI_SF00_L3_MOM`), 24 Dec 2024 10:00–13:00 | 576,128 B, `920888dc…f864`, 6,179 rows | No | Data exist at about 1.75 s, but every row has QUALITY_FLAG 4336 (bits not decoded) and the product calls its values "partial moments" |
| — | HAPI info for the 1-min product | 615 B, `b995da64…a98c` | **Yes** | Parameter, units, dates |

**B1: plasma gaps in S1, as row tags.** Inclusive missing tags are recorded separately from bin intervals.

| First missing tag (UTC) | Last missing tag, inclusive | Rows | First valid tag after |
|---|---|---:|---|
| 22 Dec 2024 13:00 | 26 Dec 2024 13:00 | 97 | **26 Dec 14:00** |
| 29 Dec 2024 14:00 | 29 Dec 2024 22:00 | 9 | **29 Dec 23:00** |

Plasma rows are **not** converted to bin intervals until O1 confirms plasma uses the same start-of-hour rule. If it does, the first gap is the interval [22 Dec 13:00, 26 Dec 14:00), 97 hours.

**B2: the averaging check**, `docs/research/sun-b/field_hourly_check_2.py` (standard library; refuses inputs whose sha256 is not pinned):
- one-minute rows are binned by their own tags (minute centres, HH:MM:30);
- fill and non-finite rows are dropped and counted (none here);
- each hour is reported with sample count, unrounded means, |mean vector|, mean of magnitudes, and residuals against COHO for both rules;
- output `field_hourly_check_2.out.json`.

The conclusion is scoped to these seven hours: they agree with the start-of-hour rule. It is not proof for every hour of the product, and it says nothing about plasma.

**B4: position check** (`position_check_1.py`, reproduced exactly by GPT):
- the inputs are COHO rows every 6 h from 22 to 26 Dec 2024 against `craft-sun-2024-12-R1`, rotated by the page's documented view to solar-equator axes;
- **at the tag:** |Δr| ≤ 0.0044 AU; latitude within 0.07°; longitude +0.06° to +0.82°;
- **at the tag + 30 min:** longitude +0.31° to +3.68°.

This supports a start-tag position. The remaining offset is unexplained. A similar 0.85° note on the page is not proof that the cause is the same.

**B3: S3, exploratory.**
- **Method:** encounter anchors were the **first row with the smallest distance rounded to 0.01 AU** in each group of rows ≤ 0.10 AU, and coverage was counted over the 97 hourly tags within ±48 h of that row.
- **Why it is only approximate:** ties at 2-decimal distance can move the anchor by hours, so this is not a verified perihelion-centred window.
- **What it showed:** plasma in 0–39 % of rows per window for 22 windows through March 2026, and field in all rows for those windows.
- **Not counted:** the three 2026 windows after the last measurements. They are trajectory-only rows, not encounters with missing observations.

The input is not retained. The table is not used to choose P3; any choice of a different encounter would first recompute from independently established perihelion times with retained inputs.

## 3. What this means for "What Parker measured"

- **Field chart, December 2024 example.** One chart of "strength of the hour's average field (nT), FIELDS, hourly", with a cursor linked to the existing slider. Two honest ways to show where the hour belongs on the orbit, for Chad to choose in the proposal (B4):
  - **(i)** a highlighted arc from the hour's start to its end;
  - **(ii)** a point at the hour's start, labelled "start of hour", with the hour shown in the readout.
  
  Neither implies the hourly mean was measured continuously along the arc. Archived values never attach to the current-position marker. Outside the checked trajectory the readout says "position unavailable".
- **Plasma, December 2024.** Speed and density exist on 22 Dec up to and including the 12:00 row, and again from the 26 Dec 14:00 row. Between them is a four-day break across closest approach, plus the 29 Dec break. Gaps are breaks, never zero, never bridged.
- **Choices for Chad after GPT:**
  - **P1:** field only for December 2024, plasma left out with the gap explained. This is a scope reduction from the spec's three charts, for Chad to choose, not an automatic fulfilment.
  - **P2:** field plus speed and density for December 2024, with both breaks shown. This keeps the spec's intent, subject to O1 and O2.
  - **P3:** a different encounter. It needs a checked interval (independent perihelion times, retained inputs) and a second dated trajectory, served either through the hub and R2 (production steps) or as a pinned page file.
  - **P4:** SPAN-I partial moments. This is a separate quality, partial-moment and reduction assessment, not needed now.
  
  **My lean:** P2, else P1.
- **Labels:**
  - "Strength of the hour's average field (nT) · FIELDS · hourly";
  - "Proton speed (km/s) · SPC · hourly";
  - "Proton density (cm⁻³) · SPC · hourly".
  
  Temperature is left out, and only added on Chad's word as "radial proton temperature at Parker".
- **Delivery:**
  - a pinned JSON in the page's assets, built by a script from one retained HAPI response, with sha, DOI, request URL, access date and an explicit missing-row map;
  - no polling collector;
  - a check for new archive versions can be proposed as a manual step.
- **Files likely touched in a build** (the proposal confirms):
  - `sun.html`, `craft.js` (shared with the Moon page; Moon suites must stay green);
  - a new small data module and asset;
  - `sources.html` (Animals pins), REGISTER.

## 4. Open before a proposal

- **O1:** plasma time and averaging convention. Check one hour of `PSP_SWP_SPC_L3I` as S2/S5 did for the field, with the same retention and code.
- **O2:** why perihelion plasma is missing. Read SPC documentation, don't guess; "unavailable in this product" until then.
- **O3:** rights. GPT's direct reading of SPASE is recorded in §1. Before release, the SPASE AccessInformation and CDAWeb's acknowledgement wording are cited by URL and access date.
- **O4:** closed. S1, S2 and S5 are retained with sha checks.
- **O5:** a source plot or readout beyond S2/S5 where feasible, e.g. CDAWeb's own plot for the window.
- **O6 (new):** the documented minimum-sample rule per hour, if published.

## 5. GPT's findings and where they are answered

| Finding | Answer |
|---|---|
| B1, gap boundaries | §0 and §2 B1 table (inclusive tags; first valid 26 Dec 14:00 and 29 Dec 23:00); half-open interval only after O1 |
| B2, reproducible averaging, scoped | S2 retained (byte-identical re-fetch), S5 inside the window, `field_hourly_check_2.py` with counts, edges, unrounded residuals; claims scoped to seven hours; O6 added |
| B3, encounter coverage qualified | §2 B3: exploratory, approximate anchors, not retained, not used to rank; trajectory-only 2026 windows excluded; COHOWeb endpoints cited separately |
| B4, position timing vs UI | §2 B4 and §3: start-tag supported, offset unexplained, arc or labelled start point both offered |
| Rights (O3) | §1 with GPT's direct SPASE reading |

## Change log

- Rev 2.1 (30 Nov 2026, after GPT's recheck PASS, `reviews/2026-11-30-sun-step1-rev2-gpt-recheck.md`): GPT's two filing notes, with no change to any result.
  - S5 residuals worded "consistent with rounding".
  - `field_hourly_check_2.py` timestamp parser made Python 3.9-compatible (nine fractional digits trimmed to six; all zero in these samples). Output on Python 3.13 is byte-identical to rev 2's. On Python 3.9.25 it agrees to 4.5 × 10⁻¹³ nT, the same difference GPT measured.
- Rev 2 (30 Nov 2026): answers GPT's B1–B4.
  - Retains S2 (byte-identical re-fetch) and new S5 on the Mac, with `field_hourly_check_2.py` and its output.
  - Corrects the plasma restart to 26 Dec 14:00.
  - S3 becomes exploratory.
  - Adds GPT's SPASE rights reading and O6.
- Rev 1 (30 Nov 2026): first issue; S1 retention recorded the same day.
