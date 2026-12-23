# ME-002 / SPEC-001: global precipitation, source-proof assessment

23 Dec 2026 · Claude · branch `precip-source-assessment` from main `b43b68b6e263af92e5fab780c62064044bb652f4` · **Complete for review. HOLD for GPT.**

Governing spec: `PRECIPITATION-AND-REGIONAL-RADAR-SPEC-REV2-2026-12-19.md` (sha256 `5dc137fc…c49e`) and its source audit (`7d26d000…60d4`), in GPT's folder. Scope: spec §5 and §13 step 1 only. No UI, collector, merge or deployment. Evidence: `reviews/evidence/2026-12-23-precip-source-proof/`.

## 1. Result
**The source works for a dated preview.** One real NASA file was retrieved, preserved, recovered and read. Its values match a second decoder in every cell, and NASA's own server in 49 cells.

Three findings change the plan:
1. **Current files are V07C, not V07B** as the spec says, and NASA expects to move to V08.
2. **1° is good for broad patterns but poor for scattered showers.** Around Florida it spreads rain of 0.1 mm/h or more from 11.6% to 28.7% of the area. 0.5° is better, but its trial frame is 777,600 bytes decoded, over the spec's 250,000 target. **This needs a decision (P3 and P5).**
3. **"Zero" is often a weak statement.** In 19.9% of cells there is a value but no satellite rain input in that half hour. Wording must be "zero estimated", never "dry".

## 2. Product
| | |
|---|---|
| Collection | GPM_3IMERGHHE, version 07, IMERG **Early** Run; CMR `C2723758340-GES_DISC`; DOI 10.5067/GPM/IMERG/3B-HH-E/07 |
| Field | `Grid/precipitation`, float32, **mm/hr: a rate, not an amount**; fill −9999.900390625; no scale or offset |
| Grid | 0.1°, 3600 × 1800; order time, longitude, latitude; south and west first; coordinates are cell centres |
| Interval | Half an hour |
| File version | **V07C** since 4 Mar 2026 00:00 UTC (14,122 files); the last V07B file is 3 Mar 23:30 |
| File size | median 6.44 MiB, range 4.47–7.04 MiB (the catalogue page says 2.8 MB) |

- **V07C is a hybrid:** the V07 method fed with newer V08 microwave inputs, with a climatological calibration since 1 March. NASA warns of possible discontinuities.
- **V08:** NASA expects the Early and Late switch "no sooner than fall of 2026". None was found in this collection. The reader refuses any file name but V07C, so a switch stops it.
- **NASA's labels disagree:** the file name says V07C but the header says `ProductVersion=07B`. The reader reports this. The file name and the header must both be recorded, and the header alone cannot identify V07C.

### Delay, from NASA's timestamps
682 consecutive half hours, 9 Dec 00:00 to 23 Dec 04:30 UTC, no gaps. Hours after the interval **ends**:

| | min | median | 99th percentile | max |
|---|---|---|---|---|
| File produced | 4.06 | 4.11 | 4.58 | 4.60 |
| Recorded in the archive | 4.34 | 4.84 | 4.94 | 5.55 |

None passed the proposed 8-hour stale mark. This is 14 days of catalogue timestamps, not a download test or a service guarantee. The catalogue's "last revised" time ran up to 17.4 h late and must not be used as the delay.

## 3. Source and access matrix
| Route | Gives | Access | Status 23 Dec |
|---|---|---|---|
| **GES DISC HTTPS** (recommended) | Whole file, original bytes | Free Earthdata Login plus the archive's agreement | **Proven, by hand, in Chad's signed-in browser** |
| GES DISC OPeNDAP | Server-made subset | Same login | **Proven for 49 cells.** Good for checks; does not preserve the original |
| GES DISC S3 | Same files | Same login; same cloud region only | Not tested; not suited here |
| PPS near-real-time HTTPS | Same product from its producer | Separate free registration | Not tested; fallback |
| NASA map images | Coloured pictures | Open | Excluded by the spec: they can't separate zero from missing |

**Not proven: any unattended download.** NASA's hosts are refused from both the workspace and the Mac shell. A collector needs its own credential and access proof.

## 4. Terms and credit
- **Data use:** NASA's Earthdata guidance puts data from NASA-led missions under CC0 unless marked otherwise, asks for acknowledgement and allows no implied endorsement. This collection's access constraint reads "None".
- **Archive agreement:** Chad created the account and accepted it himself. **Its GES DISC data-policy link returns 404**, so that page could not be read. The Copernicus terms it also cites cover Sentinel data, not this NASA product.
- **Requested acknowledgement:** credit NASA/Goddard's Mesoscale Atmospheric Processes Laboratory and PPS as developers, and GES DISC as the archive. Dataset authors: Huffman, Stocker, Bolvin, Nelkin and Tan.
- Still owed before release: the REGISTER and Sources entries, including commercial standing.

## 5. Sample inventory
**`3B-HHR-E.MS.MRG.3IMERG.20261221-S233000-E235959.1410.V07C.HDF5`**

| | |
|---|---|
| Size and SHA-256 | **6,879,366 bytes** · `003149e2bdf34d3dc9fd83bf57f49b1a6350b6e3de8c4ada6c71dc73b0d69735` |
| Interval | 21 Dec 2026 23:30 to 22 Dec 00:00 UTC; file bounds span exactly 1,800 s, so it also tests the midnight boundary |
| Granule | CMR `G4470750827-GES_DISC` revision 1; produced 22 Dec 04:05:25 UTC, archived 04:22:29 UTC |
| Retrieved | 23 Dec 12:25:31 SAST |
| Kept at | Mac, `Mother Earth/_source-data/precip-imerg-proof-2026-12-23/`, with `SHA256SUMS` and `PROVENANCE.txt`; private, not in Git |

- NASA publishes no checksum in the granule record. The size equals the catalogue's exactly.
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
| NASA OPeNDAP, 49 cells around the maximum | all equal to its 2 decimals; peak 83.22 mm/h at 49.35° E, 23.25° S |
| Eight 1° cells recomputed one source cell at a time | all agree: Cape Town, Durban, Miami, wettest cell, both dateline sides, two near the North Pole |
| Bad copies | refused: V07B, Late run, wrong half hour, truncated file, amount instead of rate |
| Real-file script / breaks | **16/0**; transposed, shifted by one and north-first copies all fail |
| Synthetic script / breaks | **23/0**; missing-as-zero, transposed, flat-area and loose-cutoff all fail |

- The OPeNDAP patch is strongly uneven, so it checks orientation and position as well as values.
- **The 75% rule meets a real edge case:** five polar cells have a valid share of 0.749995 and are refused. Rounded to a percentage they would read 75%, so the decision must be made before rounding.
- Rate and amount stay apart: nothing is multiplied by time. A half-hour amount would be the rate × 0.5 h, and is not proposed.

Reproduce: `python3 phase1/precip/imerg_realcheck.py FILE.HDF5 opendap-check-….csv` (Python 3.13.18, h5py 3.16.0 with HDF5 2.0.0, numpy 2.5.3, pyfive 1.3.1).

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

The area mean is unchanged at every size. What changes is that peaks fall and light rain spreads.

**Trial encoding, a proposal and not an approved schema:** three bytes a cell. Two hold the rate in steps of 0.004 mm/h; one holds the state (no estimate, or the valid-area share with 100 only when complete). It reaches 262 mm/h, above NASA's 200 mm/h cap, and stops rather than clips beyond that.

| | 1° | 0.5° | 0.1° |
|---|---|---|---|
| Decoded bytes | **194,400** | **777,600** | 19,440,000 |
| gzip / Brotli | 23,816 / 19,448 | 70,019 / 55,929 | 809,415 / 628,129 |
| Largest rounding error, rates of 0.002 mm/h or more | 0.002 mm/h | 0.002 mm/h | 0.002 mm/h |
| Tiny positives held at 0.004 so they never become zero | 1,654 | 2,008 | 0 |

- Reading and checking the file took 0.14 s in the workspace; the reader and report peaked at 281 MB of memory. That rules out decoding inside the hub, as the spec assumed.
- Unpacking the 1° frame took a median 0.18 ms in Node. **Not measured:** 0.5° unpacking, any browser or phone, drawing time, and whether our site compresses `.bin` files. Until it is measured, count the full decoded size as the download.
- 0.5° can't meet 250,000 bytes even at one byte a cell (259,200).

## 8. Scientific limits
- **An estimate, not a measurement at each place.** 19.9% of cells hold a value with neither infrared nor microwave rain input in that half hour. Of those, 96.8% are zero. The Early run carries earlier satellite passes forward in time (`support.json`).
- **Poles:** infrared is absent poleward of 60°. Median quality index is 0.27 in the north and 0.37 in the south. All 40,205 cells with a quality index of 0 are south of 80° S, and all read zero.
- **Frozen ground and snow:** NASA flags these as low quality and calls Antarctica especially difficult.
- **Extremes:** NASA describes large uncertainty in heavy rates.
- **Quality index:** NASA gives no settled guidance on averaging it to larger cells. We should not turn it into a badge.
- **"Precipitation", not "rain":** part of it is snow.
- **One half hour on one day.** This proves the format and arithmetic, not typical weather, accuracy or reliability.

Sources read: NASA's IMERG V07 applications FAQ (Feb 2025) and V07 release notes (Feb 2024). The technical document could not be fetched.

## 9. Proposal: the smallest dated globe preview
**One pinned past half hour on the existing globe, marked as past, on a private preview branch.** Not started; needs GPT's review and Chad's go.

- **Data:** this file only, turned into one numerical frame and one small manifest, both pinned by SHA-256. No hub, no refresh, no NASA request from the page.
- **Pattern:** follow `glotec.js`: off on load, nothing requested until switched on, bounded and cancellable load, hash and contract checks, one texture on a shell that never catches taps.
- **Placement:** a card in World View; a row under Layers → Analysed and modelled, "Precipitation (satellite estimate) — dated".
- **Inspector:** the painted cell's own rate, bounds, interval, valid share and state.
- **Words:** "Estimated by satellites for one past half hour, averaged over a broad cell. Not live, and not a reading for your street."
- **Five states kept apart:** no usable estimate, zero estimated, above zero but below 0.03, partly sampled, and a rate. The picture in §7 is only a trial of the colours.
- **Checks:** map and tap agree; poles and dateline; off means no requests; failures show nothing rather than zero; existing layers unchanged.
- **Left out:** collector, "latest" label, playback, radar, amounts.

### Recommendations on the spec's decisions
| | Recommendation |
|---|---|
| P1 placement | As the spec: existing layer, card and inspector |
| P2 source | GES DISC HTTPS, Early, **V07C**; refuse anything else until reassessed |
| **P3 cell size** | **0.5° with the 75% cutoff.** 1° is the fallback if the byte target stays |
| P4 threshold | Keep 0.03 mm/h as a display threshold, always with its own "above zero" state. At 1° it covers 6,759 cells |
| **P5 size** | **Raise the decoded target to 800,000 bytes for 0.5°**, or keep 250,000 and use 1°. Set the other caps in the preview, by measurement |
| P6 freshness | 8 and 18 hours fit the measured delay. Not used by a dated preview |
| P7 collector | Separate assessment. Main unknown: unattended login |
| P8 other layers | Don't switch others off silently. Test overlap with Ocean heat, Wind, Dust RGB and GloTEC in the preview, then decide |
| P9 playback, P10 radar | Untouched; later increments |

## 10. Zero served changes
Only `docs/`, `reviews/`, `phase1/precip/` and `STATUS.md` change. The release-manifest comparison and its result are in `STATUS.md`; the in-force manifest and verifier are untouched.
