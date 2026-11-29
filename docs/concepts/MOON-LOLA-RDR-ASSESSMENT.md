# Moon item 12b: individual LOLA laser returns (assessment)

Rev 1 · 29 Nov 2026, 14:40 UTC (16:40 SAST; clock reading) · Claude · **Docs only. Reading only: no data bytes requested, nothing saved from the archive, no build, merge, deployment or hub change.** For GPT's review, then Chad's classification.

**Chad's go (29 Nov):** "You can go", after confirming that this first pass only reads the sites ("for this first pass do you just need to read the sites or will things need to be downloaded").
**Evidence:** `docs/research/moon-12b/`. `READ-LOG.md` lists everything read, with sizes, hashes and the label table. Also there: `mode-scan-es20-es166.txt` and four screenshots of PDS's own browse pages.

## 0. Bottom line

- **The archive has what 12b needs.** The LOLA RDR is a per-shot product:
  - one 256-byte record per 28 Hz laser frame, five spots per frame;
  - for each spot: latitude, longitude, radius from the Moon's centre, range and a quality flag;
  - the spacecraft's position for each frame;
  - the "MEAN EARTH/POLAR AXIS OF DE421" frame;
  - coverage to 13 Jun 2026.
- **The finding that changes the item:** the checklist suggested 12b "perhaps as the dated-pass example in item 9", meaning LRO's 10–11 June 2026 path that is already on the globe. **All 14 RDR labels covering that window read `NOFIRE`.**
  - PDS's own preview plots for two of those orbits show no topography points from any detector.
  - The release notes say that in later mission phases LOLA has periods when "the laser is not firing".
  - So, on the archive's own metadata, **there are very probably no laser returns along our dated path.**
  - This comes from labels and previews only. The data's own quality flags and ranges have not been read.
- **The firing state across the later mission, from a sparse sample** (5 labels per mission phase, 735 labels, `ES_20`–`ES_166`):
  - `FIRING` was seen only in May 2014, Dec 2015 to Mar 2016, and one ten-minute file in Nov 2021.
  - Every other sampled label reads `NOFIRE`.
  - This is a sample, not a census.
- **What a page could honestly show** is points from a different, earlier pass when the laser was firing:
  - drawn as a separately labelled dated example, using that pass's own spacecraft positions from the RDR;
  - with each point's height set against the 0.125° height cell we already serve.
  - That comparison shows consistency, not accuracy.
- **Recommended classification: B, "assess further"**, with a bounded step 2 on Chad's separate go. Two files, one at a time, each checkpointed (§5):
  - one 10 June 2026 file, to confirm from the data that it holds no valid returns;
  - one firing pass from 2013, to measure valid returns, spacing and payload.
  - About 101 MB in total.
- **A, "not pursued", is a fair choice:** the pairing that motivated the item does not exist, and the height layer already shows these returns in gridded form.

## 1. Product (read 29 Nov; details and sources in `READ-LOG.md` §2–3)

| | |
|---|---|
| Data set | `LRO-L-LOLA-3-RDR-V1.0`, bundle `lro_lola_rdr`, PDS Geosciences Node (the only route is the browser pane) |
| Format | `label/lolardr.fmt` v2.42, 26,916 B, sha256 `62855a24…88505f`; fixed 256 B little-endian records, 66 columns |
| One record | one 28 Hz minor frame: MET; `TRANSMIT_TIME` (TT seconds from J2000); spacecraft longitude/latitude (deg × 10⁷) and radius (mm); then for spots 1–5 latitude/longitude (deg × 10⁷), `RADIUS_n` (mm from the Moon's centre), `RANGE_n` (mm), pulse width, energy, background, threshold, gain, `SHOT_FLAG_n`; angles; Earth-return fields |
| Quality | `SHOT_FLAG_n`: "Any values other than 0 should be regarded as an invalid measurement"; bits 16–31 a relative range-uncertainty indicator (not an error in metres) |
| Missing values | longitude/latitude −2147483648; radius −1; some ranges 4294967295 |
| Frame | label: "MEAN EARTH/POLAR AXIS OF DE421" (PA→ME via `moon_assoc_me.tf`); the same named frame as the gridded height product we serve. Positional agreement on our globe has not been verified for points. |
| Time | the SIS gives the MET–UTC conversion as within 3 ms (about 5 m of ground track); the record carries a reconstructed TT time |
| Orbits | 2026 files: precision orbits `GRGM1200B` (release 67); 2013 example: `GRGM900C` |
| File size | one file per orbit (about 117 min): 196,280 rows × 256 B = 50,247,680 B (equal to the listing; 28.0 frames per second over its 7,010 s) |
| Volume | `ES_166` alone: 334 files, 16,788,101,120 B. The 10 Jun 2026 window: 14 files, 703,575,040 B |
| Coverage | index (release 67) to 2026-06-13T07:54:44 UTC |
| Rights | PDS Geosciences FAQ, recorded in REGISTER (read 26 Nov): "Data sets archived in the PDS are in the public domain"; cite appropriately. To be re-read before any release. |

**Arithmetic (not measured on data):** 5 spots × 28 Hz = 140 possible returns a second, about 981,000 a full orbit. At about 1.6 km/s ground speed (approximate) one frame advances about 57 m.

## 2. The dated pass (item 9) and the firing state (`READ-LOG.md` §4–5)

- **Window 10 Jun 2026 00:00 → 11 Jun 00:00 UTC:** files `261602207` to `261612326`. All 14 labels: `SC_B, LASER_2, ENABLED, NOFIRE, GAINS_DIS, THRESHOLDS_DIS, RGATES_FSW, SWINPUTS_FSW`.
- **What the mode means.**
  - The SIS ties `INSTRUMENT_MODE_ID` to the alignment of the two lasers and "the timing source for firing", and defines no values.
  - The release notes' passive-radiometry entry describes later-phase periods "when the laser is not firing", "exclusive from the collection of active radiometry and topography data".
  - Reading `NOFIRE` as "laser not firing" is our interpretation, consistent with both texts and with the previews.
- **Previews** (PDS says they are "not suitable for science use"):
  - orbits 76313 and 76319 (10 Jun 2026) are empty;
  - 16 Sep 2010 (`NOFIRE`) is empty;
  - 4 Aug 2013 (`FIRING`, orbit 18700) shows dense points (colours of detectors 1, 3, 4 and 5 visible; detector 2 may be hidden by overlap).
  - Label and preview agree in all four. That is consistency, not proof.
- **Sparse scan of `ES_20`–`ES_166`** (first, quarter, half, three-quarter and last label of each phase):
  - `FIRING` only in `ES_20` (May 2014), `ES_42`–`44` (Dec 2015 to Mar 2016) and the first, ten-minute file of `ES_109` (19 Nov 2021).
  - Short firing periods between sampled files would be missed. A census would mean reading 54,194 labels in those phases alone.
- **Consequence:** the item-9 pairing is very probably empty. A truthful page could not draw returns along the June 2026 path. At most it could say that LOLA was not ranging then, and only after the data confirm it (§5, file 1).

## 3. What a page could honestly show (if pursued)

- **A dated firing pass, shown on its own:**
  - points (one per valid spot, possibly thinned) placed at their latitude, longitude and radius;
  - coloured or read out as height above the 1,737.4 km reference sphere;
  - its own spacecraft ground track from the RDR's spacecraft fields;
  - date and time, orbit number and file name;
  - "individual laser returns: measured points, not a map".
- **Points against the grid:** each valid point's height minus our 0.125° cell value.
  - Described as **agreement between two LOLA products** (the grid is built from such points). It does not measure accuracy.
  - No accuracy figure: the archive gives only a relative uncertainty indicator.
- **Not:**
  - a continuous surface;
  - returns along the June 2026 path;
  - clearance above terrain;
  - any current position.
- **Display questions, for a proposal only:**
  - points on the globe versus a 2-D profile panel (height against time, like PDS's preview);
  - thinning;
  - what to do with invalid shots (left as gaps, counted, never filled).

## 4. Options

- **A, not pursued.**
  - Honest reason: the dated pass that motivated the item has, on the archive's metadata, no laser returns.
  - The live height layer already represents LOLA's returns in gridded form.
  - Not "infeasible" and not "no data".
- **B, assess further (recommended).** A bounded step 2 (§5) measures valid-return counts, spacing, frame consistency against our grid and real payload. Then a proposal for one separately labelled firing pass, if the numbers support it.
- **C, wording only on the existing dated LRO path:** a line such as "LOLA's laser was not ranging on these orbits (archive labels)".
  - No new layer.
  - Before any page wording it needs §5 file 1 (data confirmation) and Chad's go.
  - Can sit alongside B or A.
- **D, sampling-density context from the retained `LDEC_16` count grid (no acquisition).**
  - Not individual returns.
  - That count grid is V3.0 context and is not tied to the V3.1 heights (12a record).
  - Not recommended now.

## 5. Bounded step 2 for B (a plan only; nothing is fetched without Chad's separate go after GPT)

1. **File 1:** `data/lola_rdr/lro_es_166/lolardr_261610003.dat`, 50,247,680 B, with its label.
   - Exact size check.
   - Pane hash, then Mac hash.
   - Checkpoint (`docs/research/moon-12b/checkpoints.jsonl`) before the next file.
   - **Measure:** count spots with `SHOT_FLAG_n == 0` and a non-missing range or radius; expect zero.
   - **Stop** if the size or layout differs from the label.
2. **File 2:** `data/lola_rdr/lro_es_10/lolardr_132161507.dat`, 50,971,648 B (`FIRING`, 2013-08-04T15:07:10 → 17:05:40, label V1.04, orbits including `GRGM900C`), same handling.
   - **Measure:** valid-spot fraction per detector; along-track spacing; heights against our 0.125° cells (median, spread, outliers; described as agreement, not accuracy); payload after a stated thinning.
   - The choice of pass is open: GPT or Chad may prefer another firing pass, for example one over a named feature.
3. Total about 101 MB, through the browser pane. Downloads land in the Mac's `Downloads`.
   - The browser may hold the second save behind a prompt (12a lesson 1), so **Chad may need to be at the Mac** for step 2.
   - Retained copies go to `_source-data/moon-lro-science-12b/`.
4. Then a measured assessment for GPT. Any build only after that and Chad's go.

## 6. Cost and effort wording

- **Measured:** sizes from the archive listings and labels.
- **Estimated, not measured:** one 2013 orbit thinned to one frame in 28 (about 1.6 km along track) × 5 spots is at most about 35,600 points (199,108 frames ÷ 28 × 5). Stored as three int32 values that is about 0.43 MB raw, before compression and before removing invalid shots. Rendering cost on the globe is unmeasured.

## 7. Verification limits

- Label metadata and PDS preview plots only. No data bytes read, so no valid-shot count exists yet.
- The mode-value meaning is our reading of the SIS and release notes.
- The scan is sparse.
- Frame agreement for points on our globe is not verified.
- Not verified for any Moon feature: real phone, Safari, screen reader, hardware renderer, device performance.

## 8. Decisions for Chad (after GPT's review)

1. Classify 12b: **A**, **B** (with the §5 step 2) or **C** (alone or with B).
2. If B: the firing pass for file 2 (the 2013 candidate, or another).
3. If C: the wording comes back with the data confirmation, not before.

## Change log

- Rev 1 (29 Nov 2026, 14:40 UTC): first assessment from reading only.
