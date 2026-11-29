# Moon item 12b: individual LOLA laser returns (assessment)

Rev 2 · 29 Nov 2026, 14:44 UTC (16:44 SAST; clock reading; rev 1 14:32 UTC, commit time of `af09892`) · Claude · **Docs only. No data bytes requested, nothing saved from the archive, no build, merge, deployment or hub change.** For GPT's recheck, then Chad's classification.

**Chad's go (29 Nov):** "You can go" (step 1 = reading the archive only).
**Chad, relaying GPT's rev 1 review:** "Revise before step 2 … B still makes sense, but three points need tightening … No larger download is needed. Claude can correct the plan and return rev 2."
**GPT's rev 1 review:** filed unchanged as `reviews/2026-11-29-moon-12b-assessment-rev1-gpt-review.md` (sha256 `d317b6b5…71de69`, equal to the Mac copy). REVISE before step 2 (R1–R3); B still sensible; no change to the two-file budget.
**Evidence** (`docs/research/moon-12b/`):
- `READ-LOG.md`: the step-1 reads
- `mode-scan-es20-es166.txt`
- four PDS browse screenshots
- **new in rev 2:** `rdr_diag.py` (the frozen diagnostic contract) and `selftest.log` (24 synthetic checks plus three deliberate breaks)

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
