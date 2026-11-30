# Sun spec — assessment B: what Parker measured (released observations)

Rev 1 · 30 Nov 2026 · Claude · **docs only, for GPT's review.** Under GPT's spec rev 1 (`docs/concepts/SUN-REFERENCE-GLOBE-AND-PARKER-DATA-SPEC-REV1-2026-11-25.md`, filed unchanged) and Chad's scope (`docs/concepts/SUN-SCOPE-AND-SEQUENCE.md`). Four small requests were made, all identified by size and sha256, through the browser pane on Chad's Mac; the container and the Mac shell cannot reach CDAWeb. No page, hub or collector change. Evidence: `docs/research/sun-b/`.

## 0. Bottom line

- **The magnetic-field chart is feasible now, on the page's existing December 2024 example.** The starter product, `PSP_COHO1HR_MERGED_MAG_PLASMA` (DOI 10.48322/19ed-kz70), has field values for every hour of 20–30 Dec 2024, and for every hour within two days of each perihelion from 2020 to March 2026.
- **The plasma charts are not, in the way the spec hoped.** The product's speed, density and temperature come from the Solar Probe Cup ("only good quality"), and they are **mostly missing near perihelion**:
  - for the December 2024 example, plasma is missing from **22 Dec 13:00 to 26 Dec 13:00 UTC**, so 4 of its 5 days, including closest approach;
  - across 22 encounters, plasma covers 0–39 % of the hours within two days of perihelion, and 8 of them have none.
- **The hourly rows were reproduced from the named field source.** Each row is the plain mean of the hour **starting** at its time tag, within 0.01 nT. **B is the magnitude of that mean vector**, 12–16 % below the mean of the one-minute magnitudes in the four hours tested. The chart must say "strength of the hour's average field", not "average field strength".
- **The product's position also belongs to the start of the hour.** Against the page's Horizons example it agrees within the product's rounding in distance (|Δr| ≤ 0.0044 AU against 0.005 rounding). Longitude differs by up to 0.82°, the same size as the 0.85° frame difference already documented on the page. At the hour's centre the longitude differs by up to 3.68°. A chart cursor must therefore show the whole hour on the orbit (start to end), never a point at the current-time marker.
- **"Temperature" here is the radial temperature** from a one-dimensional fit of the radial thermal speed. It is not the Sun's surface temperature, not the spacecraft's, and not a scalar (isotropic) temperature. How speed was converted to kelvin is not stated. **Recommendation: leave temperature out of the first slice.**
- **Measured cost:**
  - ten days of all 15 variables is a 28,993 B CSV, fetched in 1.1 s;
  - the whole product, five variables over 2018–2026, is 4,375,492 B, fetched in 5.7 s;
  - a pinned page file for one encounter would be a few kilobytes;
  - no collector is needed.

## 1. The product as read and measured

**Read:**
- HAPI info (HAPI 2.0; contact Natalia Papitashvili, NASA/GSFC);
- CDAWeb notes `NotesP.html#PSP_COHO1HR_MERGED_MAG_PLASMA`;
- COHOWeb's coverage table and coordinate definitions.

All read 30 Nov 2026.

| Variable | Units | Source (per notes) | Printed precision | What it is (measured or read) |
|---|---|---|---|---|
| `BR`, `BT`, `BN` | nT | `PSP_FLD_L2_MAG_RTN_1MIN` (FIELDS fluxgate) | 0.01 | RTN components; mean of the hour starting at the tag (S2) |
| `B` | nT | same | 0.01 | "Magnitude, Avg. B field". Equals √(BR²+BT²+BN²) to 0.00025 (S1) and is **not** the mean of the one-minute magnitudes (S2) |
| `VR`, `VT`, `VN`, `ProtonSpeed` | km/s | `PSP_SWP_SPC_L3I` ("proton bulk velocity … 1-dimensional Maxwellian fitting … Only Good Quality") | 0.1 | ProtonSpeed = |(VR, VT, VN)| to 0.0004. **The time convention for plasma is not verified** (the SPC source was not sampled) |
| `protonDensity` | cm⁻³ | SPC L3i ("[total] proton density … Only Good Quality") | 0.1 | — |
| `protonTemp` | K | SPC L3i "radial [most probable] thermal speed"; notes: "scalar (radial component) temperatures" | 1 | A radial temperature; the conversion is not stated |
| `radialDistance`, `heliographicLatitude/Longitude` | AU, ° | HELIOWeb trajectory; HGI frame | 0.01 AU, 0.1° | At the time tag (§2). **Continues to 31 Dec 2026, past the last measurement**, so it is not itself a measurement |

**Product facts:**
- **Fill:** `-1.0E31` for every variable. Missing hours are rows of fill, not absent rows.
- **Coverage:**
  - HAPI declares 2018-01-01 to 2026-12-31;
  - the last non-fill field row is **2026-04-30T23**, and the last non-fill plasma row is **2026-05-30T23** (S3). This matches COHOWeb's table (PSP Bale 2018/10/06–2026/04/30; Kasper 2018/10/31–2026/05/30).
- **Not stated anywhere read:**
  - the minimum number of source samples per hour;
  - the radial-thermal-speed-to-kelvin conversion;
  - a product version.
- **Rights:** GPT's spec reports the SPASE metadata as "Open/CC0" with provider/PI acknowledgements. I did not re-read the SPASE record (the summarising fetch was not used). Before release:
  - read the SPASE rights field and CDAWeb's acknowledgement text directly;
  - cite the DOI with "Accessed on <date>", as the notes ask;
  - credit FIELDS (Bale) and SWEAP/SPC (Kasper), the PIs COHOWeb names.

## 2. Requests and what each showed (full record `docs/research/sun-b/sample_record_1.json`)

| | Request | Size / sha256 | Result |
|---|---|---|---|
| S1 | COHO, all 15 variables, 20–30 Dec 2024 | 28,993 B, `68ead111…05fd`, 240 rows | Field complete. Plasma fill for 106 rows: 22 Dec 13:00 – 26 Dec 13:00 and 29 Dec 14:00–22:00. Ranges: B 11.1–1592 nT, speed 183–798 km/s, density 12–2305 cm⁻³, radial temperature 70,228–1,713,190 K. Minimum distance 0.05 AU (2 decimals) |
| S2 | FIELDS 1-min RTN, 19 Dec 23:00 – 20 Dec 04:00 | 18,100 B, `b9af5aa8…76d4`, 300 rows | The hour starting at the tag reproduces COHO's four rows within 0.01 nT. The hour centred on the tag does not (e.g. 00:00: 52.10/−23.31/−7.78 against 54.06/−16.38/−6.80). B = magnitude of the mean vector |
| S3 | COHO, 5 variables, whole product | 4,375,492 B, `f94837fc…aa30`, 73,535 rows | Last field 2026-04-30T23; last plasma 2026-05-30T23. Per-encounter coverage within ±2 days of perihelion: field 100 % for every encounter through 2026-03-11; plasma 0–39 % (best: 2023-03-17 39 %, 2022-09-05 36 %, 2022-02-25 37 %; December 2024 10 %) |
| S4 | SPAN-I partial moments (`PSP_SWP_SPI_SF00_L3_MOM`), 24 Dec 2024 10:00–13:00 | 576,128 B, `920888dc…f864`, 6,179 rows | Data exist at perihelion (about 1.75 s cadence), but **every row has QUALITY_FLAG 4336** (bits not decoded). The product calls its density, velocity and temperature "partial moments". Not usable until both are understood |

**Position check** (`docs/research/sun-b/position_check_1.py`, output `.out.json`):
- the inputs are COHO rows every 6 h from 22 to 26 Dec 2024 against the page's own Horizons example `craft-sun-2024-12-R1`, rotated by the page's documented view to solar-equator axes;
- **at the time tag:** |Δr| ≤ 0.0044 AU; latitude within 0.07°; longitude +0.06° to +0.82°;
- **at the tag + 30 min:** longitude +0.31° to +3.68°.

So the position, like the field, refers to the start of the hour. The remaining longitude offset matches the page's recorded cross-product note (HGI epoch and frame), whose cause is not established.

**Retention:**
- S1 is retained on the Mac at `~/Documents/Mother Earth/_source-data/sun-parker-b/PSP_COHO1HR_MERGED_MAG_PLASMA_20241220_20241230_hapi.csv` with `SHA256SUMS`. Its sha256 equals the in-page value (`68ead111…05fd`, 28,993 B). Chad allowed the held download, and it was filed 30 Nov 10:20 UTC (clock reading).
- S2–S4 are kept as size + sha + computed results only, because they are re-fetchable. The archive can be re-versioned, so a proposal pins the exact file it ships.

## 3. What this means for "What Parker measured"

**The field works now:**
- one chart of hourly field strength (|mean vector|, nT) for the December 2024 example's window;
- a cursor linked to the existing slider, with each hour drawn as a start-to-end arc on the orbit;
- missing hours drawn as breaks (there are none in this window for the field).

**Plasma for December 2024** is honest only as "missing at closest approach":
- speed and density exist on 22 Dec until 12:00 and from 26 Dec 13:00, at the ends of the example;
- the chart would show a four-day break across perihelion with the reason ("Solar Probe Cup values not released as good quality for these hours", once that cause is confirmed).

The spec forbids bridging the gap.

**Choices to put to Chad after GPT:**
- **P1:** field only for December 2024, with plasma left out and the gap explained in text.
- **P2:** field and plasma for December 2024 with the four-day break shown.
- **P3:** a different encounter with better plasma (2023-03-17 has the most, 39 % within ±2 days). This needs a second dated Horizons example. The current one is an R2 catalogue served by the hub, so this means either a new hub/R2 catalogue (production steps) or a page-pinned example file; the proposal would cost both.
- **P4:** SPAN-I partial moments at perihelion, a separate assessment (quality bits, partial-moment meaning, size about 190 kB per hour raw, our own hourly reduction). This is against the spec's preference for published reduced products.

**My lean:** P1 or P2 first. P2 shows exactly what the archive holds, with B as the reliable series. P3 or P4 can follow only on Chad's word.

**Rules carried into any proposal:**
- missing stays missing: fill → gap, never zero, never a line across a gap;
- archived values are never attached to the current-position marker;
- an hour outside the checked trajectory shows "position unavailable";
- no Earth arrival, storm or global-field inference.

**Labels:**
- "Field strength of the hour's average field (nT), FIELDS, hourly";
- "Proton speed (km/s), SPC, hourly".

Temperature is left out unless Chad asks, and then it is labelled "radial proton temperature at Parker".

**Delivery:**
- a pinned JSON in the page's assets, built by a script from one recorded HAPI request, with sha, product DOI, request URL, access date and the built-in fill map;
- no polling collector;
- a later check for new archive versions can be proposed as a manual step.

**Files likely touched in a build** (for the proposal to confirm):
- `sun.html`, `craft.js` (shared with the Moon page; Moon suites must stay green);
- a new small `parkerdata.js` and asset;
- `sources.html` (Animals pins), REGISTER.

## 4. Open before a proposal

- **O1:** the SPC time-tag and averaging convention, measured as S2 was for the field (one hour of `PSP_SWP_SPC_L3I`).
- **O2:** the cause of the perihelion plasma gaps. Is it an instrument mode, or the "good quality" rule? Read SPC documentation, don't guess.
- **O3:** the SPASE rights field and CDAWeb's acknowledgement wording, read directly.
- **O4:** closed. S1 is retained on the Mac and its sha checked (§2).
- **O5:** whether a source plot or readout can be reproduced beyond S2 (e.g. CDAWeb's own plot for the window), as the spec asks "where feasible".

## Change log

- Rev 1 (30 Nov 2026): first issue, for GPT's review. Same day, before GPT received it: S1 retention recorded (§2, O4); no other change.
