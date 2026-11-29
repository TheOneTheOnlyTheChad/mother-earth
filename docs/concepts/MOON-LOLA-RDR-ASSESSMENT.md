# Moon item 12b: individual LOLA laser returns (assessment)

Rev 3 (measured) · 29 Nov 2026, 17:21 UTC (19:21 SAST; clock reading; rev 2 14:44, rev 1 14:32 commit time) · Claude · **Two bounded data files acquired and measured on Chad's go. No build, merge, deployment or hub change; no other orbit fetched.** For GPT's review, then Chad's classification.

**Chad's go (29 Nov):** "Go: 12b step 2 under GPT's recheck, exactly the two proposed files, one at a time, with retention, verification and a checkpoint before the next. Apply the execution notes and return the measured assessment. No extra orbits, build or deployment."
**GPT's rev 2 recheck:** filed unchanged as `reviews/2026-11-29-moon-12b-assessment-rev2-gpt-recheck.md` (sha256 `64511b1f…efa90b9c`, equal to the Mac copy). PASS for the bounded two-file step 2, with three execution notes.

## M. Measured results (rev 3; §0–§8 below are rev 2's plan, kept as the record)

### M1. Acquisition (both files; `docs/research/moon-12b/checkpoints.jsonl`)

| | File 1 | File 2 |
|---|---|---|
| Product | `lro_es_166/lolardr_261610003.dat` (orbit 76313, V2.0, label mode `NOFIRE`) | `lro_es_10/lolardr_132161507.dat` (orbit 18700, V1.04, label mode `FIRING`) |
| Bytes (label rows × 256) | 50,247,680 = 196,280 × 256 | 50,971,648 = 199,108 × 256 |
| sha256 (pane = Mac download = retained copy) | `1366533ca2ee44e24ada67b47734c43c16e8ed6140bd3dc548a1701c56f528d7` | `0dc7f7f1a3ad5fdc41fa753e29abdc962a725b09a5e92c81b7cc092832ec5d0b` |
| Labels | PDS3 `c73fcdcb…`, PDS4 `ac206b2b…` (`urn:…:lolardr_261610003_dat` v1.0) | PDS3 `b588175a…`, PDS4 `7056cf57…` (`urn:…:lolardr_132161507_dat` v1.0) |
| Checkpoint | seq 1, recorded 17:15:03Z | seq 2, recorded 17:19:10Z, after file 1's retained copy was rehashed |

- **Retained:** the Mac's `_source-data/moon-lro-science-12b/`: both `.dat` files, both labels in each form, and `lolardr.fmt` (`62855a24…`).
- **No publisher checksum** was found in the PDS3 labels, the PDS4 labels or the volume root. Hash agreement shows transfer identity only.
- **Order:** the labels and format were rechecked before each data fetch. File 2 was fetched only after file 1's checkpoint.
- **Saving:** the small-file bundle and file 1 needed Chad's save prompt at the Mac. File 2 landed without one.

### M2. Execution notes applied before interpreting data

`rdr_diag.py` rev 2.1 (`b21bfad0…`), with rev 2 kept as `rdr_diag_rev2.py` (`db8dc013…`):
- the policy is identical over 196,608 flag patterns;
- `selftest-rev2.1.log`: 35/35 checks pass, and the breaks score 33, 32 and 30 out of 35;
- the grid is pinned (raw `80decf67…`, gz `d38d9a9f…`; a same-shaped alternative is refused);
- leap seconds are checked: 37 s, per IERS Bulletin C 71 and 72.

The supplementary script `step2_extra.py` (`bb6b280e…`) imports the frozen rule and does not change it.

### M3. Time checks (execution note 1)

- **Inside each file:** both files are finite and strictly ordered, with **no gaps**.
  - 2026: median step 35.714 ms, max 35.715 ms.
  - 2013: median 35.714 ms, max 45.4 ms, within the 1.5-frame limit.
- **First record against the label START:** −0.19 ms (2026) and −0.36 ms (2013).
- **Last record against the label STOP: +0.964 s in both files**, so 26 records fall outside the declared 0.05 s tolerance. The script therefore reports `temporal_interpretation_ok: false`, and **that result stands as declared: the tolerance was not changed and no times were shifted.**
- **What the records show:**
  - all 26 late records sit in the MET second equal to the label's `SPACECRAFT_CLOCK_STOP_COUNT` (515239326 and 109818446);
  - each of those MET seconds holds 28 frames.
  - That is consistent with `STOP_TIME` marking the start of the last MET second rather than the last frame.
  - This explanation is offered for GPT's judgement; it is not adopted as a rule.
- Nothing below depends on the label STOP. Continuity and spacing use only the internal time steps, which pass.

### M4. File 1: orbit 76313, 10 Jun 2026 00:03:53 → 02:00:43 UTC (this orbit only)

- **No usable mapped returns: 0 of 981,400 spot slots** (196,280 frames × 5) under the frozen rule. The whole-word-zero count is also 0, as are the low-byte-zero and policy-pass counts.
- **Every flag word**, all five detectors, has bits 0, 1, 2, 11, 12, 13 and 15 set, and bit 6 on all but one frame. Phase-state bits (8) are set on 23 to 21,768 frames per detector. The upper 16 bits read a constant 45,493.
- **About 420 records per detector** (none for detector 3) pass the geometry test alone. They spread uniformly over our ±12.5 km radius domain, and every one is flag-rejected. No point passes the policy but falls outside our radius domain.
- **The "range" values are not surface ranges:** for spots 1, 2, 4 and 5 they are about **1,558–1,580 km** on every frame, while the spacecraft was **65–115 km** up. A value passing the sentinel check is not therefore physical.
- `RANGE_3` holds its published missing value (−1) on 196,233 frames. The undocumented `RANGE_2` 4294967295 pattern does not occur.
- **Transmit fields** (reported beside the flags; execution note 3):
  - `SUBSECONDS` sits exactly at a frame tick (k/28 s, within 1.4 µs) on **all 196,280** frames. The format says this is set to T0 "if no fire is detected".
  - `TRANSMIT_WIDTH` = 0 on all frames.
  - The transmit-edge flag bits 1 and 2 are set on all frames.
  - `LASER_ENERGY` reads a median 79,206 nJ (about 0.08 mJ), against 1.93 mJ while firing in 2013. The release notes record an upward bias of about 0.082 mJ in this conversion. The value is reported, not interpreted.
- **What can be said:** on orbit 76313 the RDR holds no usable geolocated topographic returns under our rule, and its transmit fields record no detected laser fire on any frame. This is the instrument's own record for one orbit. It is not a separate measurement of physical emission, and it says nothing about the other 13 orbits in the window.

### M5. File 2: orbit 18700, 4 Aug 2013 15:07:10 → 17:05:41 UTC (FIRING)

- **Usable mapped returns: 163,481** in 58,324 frames.

| Detector | Usable | Height range (m, 1,737.4 km sphere) | Spacing median (m) |
|---|---:|---|---:|
| 1 | 42,202 | −4,267 to +6,067 | 58.7 |
| 2 | 22,848 | −3,992 to +5,762 | 59.0 |
| 3 | 40,995 | −4,279 to +6,069 | 59.1 |
| 4 | 30,381 | −4,274 to +6,047 | 59.1 |
| 5 | 27,055 | −4,238 to +5,925 | 58.8 |

- **Spacing** is measured within continuous segments only (3,026 to 9,693 segments per detector). It runs 55.0–65.7 m, consistent with about 57 m per frame.
- **Extent:** a bounding range of 87.7°S to 4.3°N, with one point north of the equator; not continuous coverage. No point falls in the withheld north cap.
- **Transmit fields:**
  - 120,846 frames show a transmit offset of 9.67–9.71 ms after T0. The format's text says "roughly 9.4872 ms"; the measured value is about 0.2 ms later.
  - The other 78,262 frames sit at T0 with width 0 and the transmit-edge bits set.
  - Energy median 1.93 mJ; width median 12.4 ns.
- **Point height minus our served 0.125° cell** (`step2-pooled-differences.txt`; consistency between LOLA products that share instrument data, **not accuracy**):
  - pooled n = 163,481;
  - **median +0.4 m**, mean +5.7 m, SD 140 m;
  - 5th–95th percentile −214 to +237 m; 1st–99th −387 to +384 m;
  - 1,344 points differ by more than 500 m and 29 by more than 1 km.
  - These are the measured differences. Relief within a cell and processing differences may contribute; their individual contributions have not been separated, and no accuracy bound or "normal" spread is claimed. Point heights are not adjusted.
  - In the well-populated southern bands the medians run −2.3 to +1.5 m. One usable point lies north of the equator (−41 m); the extent 87.7°S–4.3°N is a bounding range, not continuous coverage.
- **Payload (prototype estimates with placeholder segment lists; superseded).** GPT found that `step2_extra.py` wrote zeros for the segment list and broke thinned segments only on index steps. The round-trippable measurement is in the proposal (`MOON-LOLA-RDR-PROPOSAL.md` §4): thinned 101,045 B raw, 74,922 B gzip, 3,297 segments; full 2,565,783 B raw, 1,805,555 B gzip. The original figures (`step2-extra.json`): Each point is time offset, detector, latitude and longitude at 10⁻⁶°, and height in metres, at 15 B per point, plus a segment-start list:
  - **all usable:** 163,481 points, 28,226 segments, 2,565,119 B raw, **1,764,876 B gzip**;
  - **one frame in 28 (about 1.6 km; up to five detector returns at each kept frame):** 5,813 points, 1,106 segments, 91,619 B raw, **69,631 B gzip**.
  - Rendering cost on the globe is not measured.

### M6. What this means for the options

- **The June pairing (item 9):**
  - For orbit 76313 the data now confirm the label hypothesis, under our rule and on the instrument's transmit record.
  - The other 13 orbits remain unchecked, so only the metadata wording can cover the whole window.
- **A separate dated example is feasible and small.** A thinned 2013 pass is about 70 KB compressed; the full pass about 1.8 MB.
  - Points sit within about ±240 m of our grid for 90% of the pass, with a median offset under 1 m.
  - It would be a different date, about 13 years before the June path, with its own ground track from the RDR's spacecraft fields, and would need its own clear labelling.
- **Options now:**
  - **A, not pursued:** a separate older pass is not wanted. Fully legitimate.
  - **B, proposal for a page preview** of one thinned dated pass (this 2013 orbit or another firing orbit) as a separate, labelled "individual laser returns" example.
  - **C, wording on the existing dated path:**
    - metadata only, for the window: "The archive labels for these orbits say NOFIRE; usable returns have not been checked across this window";
    - and/or the measured line for one orbit: "On orbit 76313 (10 Jun 2026, 00:04–02:01 UTC) the archive holds no usable geolocated topographic returns, and its transmit record shows no detected laser fire on any frame."
    - Either needs reviewed wording and Chad's go.
  - **D:** unchanged, not recommended.
- **My recommendation:**
  - **B (a docs-only proposal next, then the usual path) together with C's metadata wording**, if Chad wants the Moon tab to show real laser shots beside the map. The cost is small and the measurement supports it.
  - **A plus C is equally defensible** if a second dated example would clutter the tab.

### M7. Verification limits (step 2)

- Two orbits only.
- The label-end check fails as declared (explanation offered in M3, not adopted).
- The mode meaning is still our reading; orbit 76313's transmit record agrees with it.
- The radius domain is ours.
- The point-minus-cell figures are consistency, not accuracy.
- No rendering test; no phone, Safari or screen-reader testing.

### M8. Evidence (`docs/research/moon-12b/`)

- `step2-diag-261610003.json` (`f97c7c00…`) and `step2-diag-132161507.json` (`181ba530…`): the frozen `rdr_diag.py` output, with identities for the data, label, format and grid
- `step2-extra.json` (`e09d3926…`)
- `step2-pooled-differences.txt`
- `checkpoints.jsonl` (`0693156f…`; Mac copy in `_source-data`)
- `rdr_diag.py`, `rdr_diag_rev2.py`, `step2_extra.py`, `selftest-rev2.1.log`

---

# Rev 2 record (plan before measurement)

## 0. Bottom line

- **The product fits 12b.** The LOLA RDR is per-shot:
  - one 256-byte record per 28 Hz frame, five spots;
  - each spot has latitude, longitude, radius from the Moon's centre, range and a 32-bit `SHOT_FLAG`;
  - the spacecraft's position;
  - the "MEAN EARTH/POLAR AXIS OF DE421" frame;
  - coverage to 13 Jun 2026.
- **What we know about the dated path (10–11 Jun 2026), and its limits:**
  - **the labels say `NOFIRE`** (all 14 covering the window);
  - **two inspected browse plots show no topography**;
  - **usable returns for the window remain unverified.**
  - This is a hypothesis to test. It is not a finding that the laser never fired, and it says nothing about orbits not checked.
- **Sparse label sample:** `FIRING` appeared in **14 of the 735 sampled labels**, in `ES_20`, `ES_42`–`44` and `ES_109`.
  - The sample is deterministic (five labels per phase) and not time-weighted.
  - It does not estimate how often the laser fired or how much of the mission has usable data.
- **The diagnostic contract is now frozen in code, before any data file is read** (§3, `rdr_diag.py`):
  - a usable-return rule decomposed from the flag word;
  - geometry valid only with latitude **and** longitude **and** radius;
  - range recorded separately;
  - time decoded as two unsigned words.
  - 24 synthetic checks pass, and each of rev 1's two faulty rules is caught by its deliberate break.
- **Recommended classification: B, "assess further"**, with the same two-file step 2 (101,219,328 B) on Chad's separate go.
  - The June file tests the hypothesis on **one named orbit only**.
  - The 2013 file measures what a separate dated example would offer and cost.
  - No other orbit is implied.
- **A is equally defensible.** Its owner reason would be: a separate older-pass example is not a priority, and the June pairing is unverified. Not "infeasible" and not "no data".

## 1. Product (unchanged from rev 1; details in `READ-LOG.md`)

| | |
|---|---|
| Data set | `LRO-L-LOLA-3-RDR-V1.0`, bundle `lro_lola_rdr`, PDS Geosciences Node (browser pane only) |
| Format | `label/lolardr.fmt` v2.42, 26,916 B, sha256 `62855a24…88505f`; 256 B little-endian records, 66 columns |
| Per spot | `LONGITUDE_n`/`LATITUDE_n` (signed, deg × 10⁷, missing −2147483648); `RADIUS_n` (signed mm, missing −1); `RANGE_n` (types differ by spot, see §3); pulse, energy, background, threshold, gain; `SHOT_FLAG_n` (32-bit) |
| Time | `TRANSMIT_TIME`: two unsigned 32-bit words (TT seconds from J2000, and a 32-bit fraction of a second); MET and subseconds separately |
| Frame | "MEAN EARTH/POLAR AXIS OF DE421" (label), the same named frame as our served grid; point agreement on our globe not verified |
| Size | one orbit about 50.2 MB; the 10 Jun window is 14 files, 703,575,040 B |
| Rights | PDS Geosciences FAQ (REGISTER, read 26 Nov): public domain, cite appropriately; re-read before any release |

## 2. R2: label mode, an empty plot and physical firing are kept distinct

- **The label mode.**
  - The SIS ties `INSTRUMENT_MODE_ID` to laser alignment and "the timing source for firing".
  - It does not say how one label value summarises changes within an orbit.
  - We read `NOFIRE` as a hypothesis about firing, not a record of it.
- **The release notes** establish that non-firing periods exist ("when the laser is not firing"). They do not establish that the label field is a complete firing record.
- **An empty browse plot** is evidence about *displayed topography*. Missing or edited ranges, failed geolocation or plot selection would also leave it empty.
- **Three different conclusions, never merged:**
  1. no usable mapped returns under the §3 rule;
  2. no ranges recorded;
  3. no laser emission.
  - Step 2 can support (1) or (2) for one orbit.
  - (3) needs the transmit fields (energy, width, transmit-time pattern) and is stated only if they support it.
- **Withdrawn rev 1 wording:**
  - "the pairing … does not exist"
  - "laser wasn't firing on our dated pass"
  - "a truthful page could not draw returns"
  - "firing is rare after 2014"
  - "the two products agree"
- **The scan stays a reported sparse scan.**
  - GPT reproduced its arithmetic (147 × 5 = 735; 14 FIRING; 54,194 files) but not the scan.
  - The table kept phase-level codes, not every filename. Any future metadata read used for a decision keeps its exact identities.

## 3. R1: the diagnostic contract (frozen before any data; `rdr_diag.py`)

**Flag decomposition** (from `lolardr.fmt`, `SHOT_FLAG_1`):
- low byte: bits 0–7 quality (ground/not ground, transmit and receive edges, transmit energy invalid, autoedit, no pointing);
- bits 8–9: phase **state**;
- bits 10–11: invalid **status** (TDC invalid, signal not acquired);
- bits 12–15: manual-edit reasons;
- bits 16–31: relative range-uncertainty indicator.

**The rule for usable topography (fixed now):**
- low byte = 0;
- bits 10–11 = 0;
- bits 12–15 = 0;
- bits 8–9 do not reject (state, not quality);
- bits 16–31 never reject and are **never converted to metres**.

| Reported per detector | Meaning |
|---|---|
| whole-word-zero count | **strict-subset diagnostic only**, not "all valid returns" |
| low-byte-zero count; count of each bit 0–15; counts with state, invalid-status or edit bits set | the separate parts of the word |
| upper-16 distribution | reported as-is |
| policy-pass count | the rule above |
| geometry-valid count | latitude **and** longitude **and** radius present; \|lat\| ≤ 90°, \|lon\| ≤ 180°; radius within 1,725.0–1,750.0 km (physical domain) |
| range-valid count | per spot, kept separate; never used to make a partial record into a mapped point |
| **usable mapped** | policy pass **and** geometry valid |

**Other rules fixed in the code:**
- **Signedness and sentinels follow the format file exactly.**
  - `RANGE_1`, `RANGE_4` and `RANGE_5` are unsigned with missing 4294967295.
  - `RANGE_3` is signed with missing −1.
  - `RANGE_2` documents no missing value, so 4294967295 there is counted, not trusted.
- **Height** = `RADIUS_n` − 1,737,400,000 mm. Never the selenoid or spacecraft radius. A real zero height is valid; rejected and missing values stay distinct from it.
- **Longitude** normalised to 0–360° before any grid lookup. The grid's withheld north cap (−32768) is skipped and counted.
- **Time:** TT = seconds + fraction/2³² (never a float64 read of the 8 bytes). UTC = TT − 32.184 s − (TAI−UTC) from a leap-second table (37 s since 2017; to be rechecked against IERS Bulletin C before step 2). Checked against the label's start and stop.
- **Spacing:** per detector, between consecutive usable points in consecutive frames only. A gap breaks the segment. The five beams are separate footprints, not successive samples.
- **Ambiguity:** if the distributions leave a field's meaning unclear, the result reports the ambiguity, not a zero total.

**Synthetic checks** (`selftest.log`, all synthetic, no data): **24/24 pass.** They cover:
- `0x00010000` (upper bits only) usable but failing whole-word zero;
- `0x00000100` (phase bit) usable;
- `0x00000400`, `0x00000800`, `0x00001000` and `0x00000001` not usable;
- missing longitude, latitude or radius, or a radius out of domain, rejecting geometry;
- a missing range leaving a mapped point usable while range is recorded invalid;
- `RANGE_3` −1 and `RANGE_4` 4294967295 both missing;
- a range alone not locating a point;
- a real zero height valid at 0 m;
- −10° normalising to 350°;
- the TT word pair decoding, while a float64 read of the same bytes does not;
- UTC with 37 s;
- spacing broken by a gap.

**Deliberate breaks** (each must fail, and does):
- rev 1's whole-word rule fails checks 01 and 03;
- a low-byte-only rule fails 04–06;
- rev 1's "range or radius" geometry fails 09–12 and 17.

## 4. R3: a one-orbit result stays one orbit

- File 1 covers **10 Jun 2026 00:03:53.204 → 02:00:42.204 UTC** (orbit 76313) only.
  - Its result describes that orbit under the §3 rule, with the transmit-field evidence beside it.
  - It does not describe the rest of 10 June or the other 13 labelled files.
  - The other 13 are **not** fetched by implication.
- A categorical whole-window statement would need more temporal coverage or an authoritative confirmation, on its own scope and go.
- **Option C wording, two kinds** (each needs reviewed wording and Chad's go):
  - **metadata only:** "The archive labels for these orbits say NOFIRE; usable returns have not been checked across this window";
  - **data for one orbit:** "On orbit 76313 (10 Jun 2026, 00:04–02:01 UTC), no usable geolocated topographic returns under [rule]". This names the orbit and the rule, and never becomes "no laser emission" or a statement about the other orbits.

## 5. Options

- **A, not pursued.** Owner reason: a separate older-pass example is not wanted, and the June pairing is unverified. Not "infeasible", not a proven absence of data.
- **B, assess further (recommended if Chad wants to learn whether a separate dated point example earns its place).** Step 2 as in §6, then a measured assessment.
- **C, wording on the existing dated path:** the metadata-only form, or a one-orbit form after step 2. Optional; not a substitute for 12b.
- **D, legacy count context** from the retained `LDEC_16` grid. Not individual returns, and not verified V3.1 support. Not recommended.

## 6. Bounded step 2 for B (a plan only; on Chad's separate go after GPT's recheck)

| File | Label rows | Expected bytes | Scope of the result |
|---|---:|---:|---|
| `lro_es_166/lolardr_261610003.dat` | 196,280 | 50,247,680 | one June orbit: tests the label, quality and geometry hypothesis |
| `lro_es_10/lolardr_132161507.dat` | 199,108 | 50,971,648 | one 2013 FIRING example: measures usable points and display cost |
| **Total** | | **101,219,328** | no other orbit implicitly authorised |

**Before each data fetch:**
1. Retain and recheck its label and `lolardr.fmt` (sha256 `62855a24…`; `rdr_diag.py` refuses any other).
2. Look for a publisher checksum, without assuming one exists.
3. Check the exact size against label rows × 256.
4. Check pane and Mac sha256 agree. That shows transfer identity, not archive validation.
5. Rehash the retained copy in `_source-data/moon-lro-science-12b/`.
6. Write a durable checkpoint (`docs/research/moon-12b/checkpoints.jsonl`) before the next file.
7. **Stop** on any changed identity, size or layout.

**Then `rdr_diag.py`** runs unchanged on each file. The output is recorded with the file, label and format identities. It reports:
- the transmit fields (energy, width) and time against the label bounds;
- the flag-word diagnostics per detector (§3);
- geometry and range counts, and usable mapped points;
- for 2013, heights against our 0.125° cells. These are reported as differences (median, spread, outliers) and described as consistency between products that share instrument data, not as accuracy. Processing versions, point-versus-cell support and relief within a cell all differ.

**Payload:** state the thinning rule, keep detector identity and gaps, and measure the serialised size (time, detector, position, height and gap markers, not three integers only) before any UI recommendation.

**Downloads:** about 101 MB through the browser pane. **Chad may need to be at the Mac** for the second save's prompt (12a lesson 1).

Then a measured assessment goes to GPT and Chad. No build go before that.

## 7. Verification limits

- No data bytes read yet: no valid-shot count exists.
- The mode meaning is a hypothesis.
- The scan is sparse and deterministic.
- The synthetic checks test our parser, not the archive.
- The leap-second table is to be rechecked before step 2.
- Point agreement on our globe is not verified.
- Not verified for any Moon feature: real phone, Safari, screen reader, hardware renderer, device performance.

## 8. Decisions for Chad (after GPT's recheck)

1. Classify 12b: **A**, **B** (§6 step 2) or **C** (alone or with B; metadata wording, or one-orbit wording after step 2).
2. If B: the 2013 pass stands (GPT: adequate), unless Chad prefers another.

## Change log

- Rev 1 (29 Nov 2026, 14:32 UTC, commit time; its header's "14:40, clock reading" was an estimate, corrected here): first assessment from reading only.
- Rev 2 (29 Nov 2026, 14:44 UTC):
  - GPT's rev 1 review filed.
  - R1: flag decomposition, a frozen usable-return rule, geometry requiring latitude, longitude and radius, separate range validity, two-word TT decoding, and segment-aware spacing, all in `rdr_diag.py`, with 24 synthetic checks and three deliberate breaks.
  - R2: categorical wording replaced by the evidence and its limits; "14 of 735 sampled labels"; "consistency, not agreement".
  - R3: the June result narrowed to orbit 76313; two kinds of C wording.
  - Step-2 files and budget unchanged.
- Rev 3 (29 Nov 2026, 17:21 UTC): step 2 acquired and measured (two files, retained, checkpointed); execution notes applied (`rdr_diag.py` rev 2.1); GPT's rev 2 recheck filed. Results in §M. Rev 2 text kept below §M as the record.
- Rev 3.1 (29 Nov 2026): GPT's step-2 review filed; corrections applied in §M: checkpoint times as recorded, measured differences without an assigned cause, bounding extent, payload figures marked as placeholder prototypes and superseded by the proposal's round-trip measurement.
