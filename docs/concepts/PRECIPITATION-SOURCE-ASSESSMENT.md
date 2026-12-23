# ME-002 / SPEC-001: global precipitation, source-proof assessment

**Rev 2, 23 Dec 2026** · Claude · branch `precip-source-assessment` from main `b43b68b6e263af92e5fab780c62064044bb652f4` · **HOLD for GPT's focused R1/R2 recheck**

- **Rev 1:** reviewed by GPT at `5fc9f6ed`: sample numbers pass, assessment REVISE (`reviews/2026-12-23-precip-source-proof-review-gpt.md`). This revision closes R1 and R2 and carries his wording rulings.
- **Governing spec:** `PRECIPITATION-AND-REGIONAL-RADAR-SPEC-REV2-2026-12-19.md` (sha256 `5dc137fc…c49e`) and its source audit (`7d26d000…60d4`), in GPT's folder. Scope: spec §5 and §13 step 1. No UI, collector, merge or deployment.
- **Evidence:** `reviews/evidence/2026-12-23-precip-source-proof/` (rev 1) and `…-r1r2/` (this revision, `r1r2` below).

## 1. Result and decisions
**The preserved sample is read correctly.** Every value matches a second decoder, and 49 cells match NASA's own server. GPT reran both.

**Chad decided P3 and P5 on 23 Dec 2026:** 0.5° cells, and a ceiling of **800,000 decoded bytes** for the whole numerical frame, including state, coverage and any header. This replaces the spec's 1° start and 250,000-byte target. Compressed transfer size is reported separately and never counts as meeting the ceiling.

**The intended feature is an interactive, automatically updating precipitation layer on the existing globe.** People rotate, zoom and tap a cell for its estimate, time and coverage, and the layer says honestly when data is old or unavailable. The dated picture in §9 only validates the first step.

What else changes the spec:
- **The sample is V07C, not the V07B named in the spec**, and NASA plans a move to V08. GPT accepts this V07C sample as the proposed source basis.
- **"Zero" means zero estimated by this product, never "dry".**

## 2. Product
| | |
|---|---|
| Collection | GPM_3IMERGHHE, version 07, IMERG **Early** Run; CMR `C2723758340-GES_DISC`; DOI 10.5067/GPM/IMERG/3B-HH-E/07 |
| Field | `Grid/precipitation`, float32, **mm/hr: a rate, not an amount**; fill −9999.900390625; no scale or offset |
| Grid | 0.1°, 3600 × 1800; order time, longitude, latitude; south and west first; coordinates are cell centres |
| Time | One half-hour slot. NASA calls the value a **snapshot rate**, not a half-hour total or average |
| Sample's file version | **V07C** in the file name; `ProductVersion=07B` in the header |

- **Hybrid processing:** NASA's transition notice (28 Apr 2026) describes Early and Late as already hybrid: the V07 method fed with V08 microwave inputs, with a calibration change on 1 March. It warns the record may have discontinuities. The notice does not use the name "V07C".
- **V08:** the notice says Early and Late move no sooner than autumn 2026, after a reprocessed record. That is a plan, not a release date. V08 is never adopted silently.
- **Exact mismatch, now checked:** the file name ends `.V07C.HDF5`; the header says `ProductVersion=07B` and gives its own name as `….V07C.RT-H5`. The reader requires all three. The header version alone cannot identify V07C.

### Catalogue observations: seen by Claude, not reproducible
Claude tallied these in NASA's catalogue page on 23 Dec, but **did not keep the records**. They can't be recalculated and must not support a freshness policy, a collector design or a public statement.

| Observed | |
|---|---|
| First V07C file, last V07B file | 4 Mar 2026 00:00 UTC; 3 Mar 23:30 UTC |
| V07C files listed | 14,122 |
| Delay after the slot ends, 682 half hours from 9 Dec | archived: median 4.84 h, longest 5.55 h |
| File size | median 6.44 MiB, range 4.47–7.04 MiB |

One delay **is** reproducible: this file's header says it was produced at 04:05:25 UTC, 4.09 h after its slot ended. The unattended-access assessment must measure delay again and keep the records.

## 3. Source and access matrix
| Route | Gives | Access | Status 23 Dec |
|---|---|---|---|
| **GES DISC HTTPS** (recommended) | Whole file, original bytes | Free Earthdata Login plus the archive's agreement | **Proven, by hand, in Chad's signed-in browser** |
| GES DISC OPeNDAP | Server-made subset | Same login | **Proven for 49 cells.** Good for checks; does not preserve the original |
| GES DISC S3 | Same files | Same login; same cloud region only | Not tested; not suited here |
| PPS near-real-time HTTPS | Same product from its producer | Separate free registration | Not tested; fallback |
| NASA map images | Coloured pictures | Open | Excluded by the spec: they can't separate zero from missing |

**Not proven: any unattended download.** The workspace and the Mac shell each refused NASA's hosts. That is a limit of those two routes, not a NASA outage. A collector needs its own access proof, and its credentials stay on the server side, never in the page or this repository.

## 4. Terms and credit
GPT opened the first two pages and the notice on 23 Dec. Claude read the same addresses that day through a tool that returned stored copies from Oct to Dec 2026.

| Page | What it supports |
|---|---|
| [GPM Data Usage Policy](https://gpm.nasa.gov/data/policy) | Processed GPM data is free to use. Always acknowledge the source; cite producers, date, title, version, archive, access date and DOI |
| [NASA Science Data Licenses](https://science.data.nasa.gov/about/license) | Data from NASA-led missions is CC0 unless a file carries a restrictive notice. None was found on this sample |
| [IMERG V08 transition notice](https://gpm.nasa.gov/data/news/imerg-v08-transition-schedule) | Hybrid processing and the V08 plan |

- **Archive agreement:** Chad accepted it himself. Its own data-policy link returned 404 in that session. The pages above do not replace that agreement or recover the dead page.
- **Citation to carry:** Huffman, G. J., E. F. Stocker, D. T. Bolvin, E. J. Nelkin and J. Tan: GPM IMERG Early Precipitation L3 Half Hourly 0.1 degree x 0.1 degree, version 07 (file version V07C), GES DISC, accessed 23 Dec 2026, https://doi.org/10.5067/GPM/IMERG/3B-HH-E/07.
- **Acknowledgement to carry:** developed by NASA/Goddard's Mesoscale Atmospheric Processes Laboratory and the Precipitation Processing System; archived at GES DISC. The 0.5° averages are Mother Earth's, and NASA does not endorse them.
- **Commercial standing:** no restriction found on the pages above. Recheck notices before any release. Draft entry: `REGISTER.md`.

## 5. Sample inventory
**`3B-HHR-E.MS.MRG.3IMERG.20261221-S233000-E235959.1410.V07C.HDF5`**

| | |
|---|---|
| Size and SHA-256 | **6,879,366 bytes** · `003149e2bdf34d3dc9fd83bf57f49b1a6350b6e3de8c4ada6c71dc73b0d69735` |
| Interval | 21 Dec 2026 23:30 to 22 Dec 00:00 UTC; file bounds span exactly 1,800 s, so it also tests midnight |
| Granule | CMR `G4470750827-GES_DISC` revision 1; produced 22 Dec 04:05:25 UTC (header); archived 04:22:29 UTC (catalogue, record not kept) |
| Retrieved | 23 Dec 12:25:31 SAST |
| Kept at | Mac, `Mother Earth/_source-data/precip-imerg-proof-2026-12-23/`, with `SHA256SUMS` and `PROVENANCE.txt`; private, not in Git |

- Claude saw no checksum in the catalogue record, and the size there matched. That record was not kept; the hash here is our own.
- **Recovery shown:** every result here was computed from a copy taken back out of that folder, with the same hash. The Downloads copies were then removed.

| In the file | |
|---|---|
| Cells | 6,480,000: 5,966,135 zero · 508,059 above zero · 5,806 missing |
| Missing | only between 88.9° and 90° N. The spec expected larger polar gaps |
| Values above zero | 0.01 to 83.22 mm/h, in steps of 0.01; 31,175 are below 0.03 |
| Quality index | 0 to 0.955; missing exactly where the rate is missing |
| Chance of liquid | 22.2% of cells with precipitation are below 50%, so likely frozen |

All datasets, attributes and headers are in `report.json`.

## 6. Checks
| Check | Result |
|---|---|
| Second decoder (pyfive, no HDF5 library) | all 6,480,000 cells bit-identical |
| NASA OPeNDAP, 49 kept cells around the maximum | all equal to its 2 decimals; peak 83.22 mm/h at 49.35° E, 23.25° S |
| Eight 1° cells recomputed one source cell at a time | all agree, including both dateline sides and two near the North Pole |
| Real-file script / breaks | **17/0**; three breaks fail |
| Reader, synthetic / breaks | **28/0**; four breaks fail |
| Frame and label rules, synthetic / breaks | **36/0**; four breaks fail |

### R1, closed
| Gap | On `5fc9f6ed` | Now |
|---|---|---|
| Frame with no positive rate | crashed | valid; every cell reads back as zero |
| Frame with no usable cell | crashed | refused: "no data"; the reader refuses an all-missing file the same way |
| File name ending at the wrong second | accepted | refused; `E235959` at midnight and at New Year still passes |
| Negative rate given to the encoder (found while fixing) | read as zero | refused |
| Frame over 800,000 decoded bytes | no limit | refused |

- The new tests give **25 passed, 11 failed** on the reviewed code and **36/0** now (`r1r2/before-5fc9f6ed.log`, `r1r2/synthetic-after.log`).
- **Exactly at the cutoff:** 15 of 20 equal-width columns are valid in every row, so the share is 3/4 whatever the row areas are. It is usable at the equator, both poles and 34–32° S. One source cell fewer is refused; one more is usable.
- **The real near miss is kept under its true name:** five polar 1° cells sit at 0.749995 and are refused, though they round to 75%.
- Rate and amount stay apart: nothing is multiplied by time, and no amount is proposed.

Reproduce: `python3 phase1/precip/imerg_measure.test.py`, `…/imerg_proof.test.py`, and `…/imerg_realcheck.py FILE.HDF5 opendap-check-….csv` (Python 3.13.18, h5py 3.16.0 with HDF5 2.0.0, numpy 2.5.3, pyfive 1.3.1).

## 7. Cell size and payload, measured
![Comparison at three cell sizes](../../reviews/evidence/2026-12-23-precip-source-proof/grid-comparison.png)

| Region | Highest rate 0.1° / 0.5° / 1° | Area at or above 0.1 mm/h, same order |
|---|---|---|
| Southern Africa | 83.2 / 45.4 / 32.8 | 9.1% / 13.3% / 17.1% |
| Florida | 19.6 / 7.2 / 3.5 | 11.6% / 19.3% / **28.7%** |
| Open Pacific | 41.8 / 14.7 / 9.6 | 8.7% / 11.6% / 14.6% |
| Across the dateline | 39.6 / 15.9 / 9.4 | 15.5% / 22.3% / 27.1% |
| High north | 10.3 / 6.2 / 3.3 | 7.0% / 7.7% / 8.6% |
| High south | 5.9 / 3.2 / 2.6 | 6.5% / 7.0% / 7.6% |

The averaging is **spatial** only, and each region's area mean is unchanged. Peaks fall and light precipitation spreads. 0.5° smooths less than 1° but still much more than NASA's 0.1°. This is one half hour, not an accuracy test.

**Trial encoding, a proposal and not an approved schema:** three bytes a cell. Two hold the rate in steps of 0.004 mm/h; one holds the state (no estimate, or the valid-area share with 100 only when complete). It reaches 262 mm/h, above NASA's 200 mm/h cap, and stops rather than clips beyond that.

| | 0.5° (chosen) | 1° |
|---|---|---|
| Decoded frame | **777,600 bytes**; 22,400 left under the ceiling for a header | 194,400 bytes |
| Compressed here, gzip / Brotli | 70,019 / 55,929 bytes | 23,816 / 19,448 bytes |
| Largest rounding error, rates of 0.002 mm/h or more | 0.002 mm/h | 0.002 mm/h |
| Smaller positives held at 0.004 so they never become zero | 2,008 cells | 1,654 cells |

- **Delivery size is unmeasured.** The compressed sizes were made offline. Whether our site compresses `.bin` files is unknown, because the browser tool blocked that readout. Until measured, assume 777,600 bytes travel.
- **Memory, five kept runs each (`r1r2/bench.json`):** the reader with its report peaked at a median 281 MB. The whole measurement tool, which does more, peaked at 455 MB. Rev 1's 281 MB and 454 MB were single runs of those two different jobs.
- **Unpacking 0.5° in Node, five kept runs:** medians 0.8 to 1.4 ms; first pass 4.6 to 27.7 ms. This replaces rev 1's unkept 0.18 ms figure for 1°.
- These are one machine's figures and set no general limit. Browser, phone, graphics memory and drawing are untested.

## 8. Scientific limits
- **A snapshot precipitation rate, estimated.** The half hour is the product's time slot, not a period we averaged over.
- **Missing same-cell inputs are not missing satellite information.** In 1,290,931 native cells (19.9218%), the final estimate is valid while both the same-cell infrared and microwave intermediate fields are missing; 96.7809% of those read zero. That counts grid cells, not area. NASA carries microwave estimates forward in the Early run and uses neighbouring data. We draw no confidence grade from it.
- **Poles:** the intermediate infrared field is absent poleward of 60°. Median quality index there is 0.27 north and 0.37 south. All 40,205 cells with a quality index of 0 are south of 80° S and read zero.
- **Frozen ground and snow:** NASA flags these as low quality and calls Antarctica especially difficult.
- **Extremes:** NASA describes large uncertainty in heavy rates.
- **Quality index:** NASA gives no settled guidance on averaging it to larger cells, so it does not become a badge.
- **"Precipitation", not "rain":** frozen precipitation is included as its water equivalent.
- **Our policy, not NASA's standards:** the 75% usable-area cutoff and the 0.03 mm/h display threshold.

Also read: [IMERG V07 applications FAQ](https://gpm.nasa.gov/sites/default/files/2025-02/FAQ%20for%20IMERG%20V07%20Applications%20Users_202502.pdf) and [V07 technical document, Aug 2026](https://gpm.nasa.gov/sites/default/files/2026-08/IMERG_V07_ATBD_final_260813.pdf) (part read by Claude; GPT read its Tables 2 and 3 and §§3.7 and 3.13).

## 9. Path to the updating layer
| Step | Proves | Status |
|---|---|---|
| 1. Source proof | NASA's numbers are read correctly | This packet; awaiting GPT's recheck |
| 2. **Dated interactive fixture** | Globe, tap, words and states are right | Not started; needs GPT's PASS and Chad's go |
| 3. Unattended assessment | Retrieval, processing, publication, recovery and measured costs | Not started; separate go, and any spending is raised first |
| 4. **Updating layer** | Current frames, with honest age, stale and unavailable states | The intended feature; own review and Chad's exact Approve line |
| Later | Radar and playback | Separate increments |

### Step 2: the smallest dated interactive fixture
One pinned past slot on the existing globe. The time and "past, not live" show wherever a value shows.

- **Interaction:** rotate, zoom and tap. The inspector gives the painted 0.5° cell's own rate, bounds, slot time in UTC and SAST, valid-area share and state.
- **Data:** this file only, as one numerical frame and one small manifest, both pinned by SHA-256. The page makes no NASA or hub request.
- **Pattern:** follow `glotec.js`: off on load, nothing requested until switched on, bounded and cancellable load, hash and contract checks, one texture on a shell that never catches taps.
- **Placement:** a World View card, and a row under Layers → Analysed and modelled: "Precipitation (satellite estimate) — dated".
- **Words:** "Snapshot precipitation rate estimated from satellites for one past half-hour slot, averaged across a 0.5° cell. Not live, and not a reading for your street."
- **Visibility:** a branch in this public repository is not private. The preview must name its real surface. No new hosting is proposed.
- **Checks:** map and tap agree; poles and dateline; off means no requests; a failure shows nothing, never zero; existing layers unchanged; 0.5° browser decode, graphics memory and drawing measured.

**Two separate facts per cell, never merged:**

| Estimate (one of) | Coverage (one of) |
|---|---|
| Zero estimated · above zero but below 0.03 mm/h · a rate | Complete · partly sampled, with its valid-area share |

A cell under the 75% cutoff has neither: "No usable estimate here", with no rate. A partly sampled cell can be zero, trace or a rate.

### Decisions
| | Status |
|---|---|
| P1 placement | Recommended as the spec: existing layer, card and inspector |
| P2 source | V07C sample accepted by GPT as the proposed basis. Unattended route unproven |
| **P3 cell size** | **Decided by Chad 23 Dec: 0.5°.** The 75% cutoff stays as proposed |
| P4 threshold | 0.03 mm/h proposed for display, always with its own "above zero" state |
| **P5 size** | **Decided by Chad 23 Dec: 800,000 decoded bytes for the whole frame.** Other caps are measured in step 2 |
| P6 freshness | 8 and 18 hours stay proposals, to be tested in step 3 with kept records |
| P7 collector | Step 3. Main unknown: unattended login |
| P8 other layers | Test overlap with Ocean heat, Wind, Dust RGB and GloTEC in step 2. Nothing is switched off silently |
| P9 playback, P10 radar | Later increments |

## 10. Zero served changes
Only `docs/`, `reviews/`, `phase1/precip/`, `REGISTER.md` and `STATUS.md` change. The served comparison result is in `STATUS.md`; the in-force manifest and verifier are untouched.
