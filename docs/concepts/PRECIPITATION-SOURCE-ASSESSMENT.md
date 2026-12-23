# ME-002 / SPEC-001: global precipitation, source-proof assessment

23 Dec 2026 · Claude · branch `precip-source-assessment` from main `b43b68b6e263af92e5fab780c62064044bb652f4` · **IN PROGRESS: no NASA file retrieved yet; waiting on an Earthdata login**

Governing spec: `PRECIPITATION-AND-REGIONAL-RADAR-SPEC-REV2-2026-12-19.md` (sha256 `5dc137fc…c49e`) and its source audit (`7d26d000…60d4`), in GPT's folder. Scope: spec §5 and §13 step 1 only. No UI, collector, merge or deployment.

## 1. Product, as NASA's catalogue described it on 23 Dec 2026
| | |
|---|---|
| Collection | GPM_3IMERGHHE, version 07, IMERG **Early** Run; CMR `C2723758340-GES_DISC`; DOI 10.5067/GPM/IMERG/3B-HH-E/07 |
| Grid and field | 0.1°, half-hourly; `Grid/precipitation`, float32, **mm/hr (a rate)**, fill −9999.900390625; axis order time, lon, lat |
| **File version** | **V07C, not V07B.** 14,122 V07C files, the first for 4 Mar 2026 00:00 UTC; the last V07B file is 3 Mar 23:30 |
| File size | median 6.44 MB, range 4.47–7.04 MB (the catalogue page still says 2.8 MB) |

**This updates the spec, which names V07B.** NASA's notices, read directly:
- V07C is a **hybrid**: the V07 method fed with newer V08 microwave inputs, with a seasonal climatological calibration since 1 March. NASA warns of possible discontinuities in the record.
- **V08 is coming.** NASA expects the switch for Early and Late "no sooner than fall of 2026" and plans to issue a reprocessed record first. No V08 or V07D Early file was found in this collection. The reader refuses any version but V07C, so a switch would stop it, not pass unnoticed.

## 2. Delay, from NASA's own timestamps
682 consecutive half hours, 9 Dec 00:00 to 23 Dec 04:30 UTC. No gaps. Hours after the interval **ends**:

| | min | median | 99th percentile | max |
|---|---|---|---|---|
| File produced | 4.06 | 4.11 | 4.58 | 4.60 |
| Recorded in the archive | 4.34 | 4.84 | 4.94 | 5.55 |

None passed the spec's proposed 8-hour stale mark. These are catalogue timestamps over 14 days, not a download test or a service guarantee. The catalogue record itself was sometimes revised much later (up to 17.4 h), so "last revised" must not be used as the delay.

## 3. Source and access matrix
| Route | What it gives | Access | Status |
|---|---|---|---|
| **GES DISC HTTPS** (recommended) | Whole HDF5 file, original bytes | **Earthdata Login** (free) | Neither browser is signed in; no account found in project records. **Not tested** |
| GES DISC OPeNDAP | Server-made subset | Earthdata Login expected | Not tested. A subset would not preserve the original file |
| GES DISC S3 | Same files | Earthdata Login; one-hour credentials; same cloud region only | Not suited to this proof |
| PPS near-real-time HTTPS | Same product from the producer | Separate free email registration with the "Near-Realtime Products" option | Not tested; fallback |
| Web map images | Coloured pictures | Open | **Excluded by the spec:** pictures can't separate dry from missing |

The container and the Mac shell can't reach these hosts, so the file has to come through the browser. Catalogue metadata was read without a login.

## 4. Use and credit
- **NASA Earthdata guidance** (read directly 23 Dec): data from a NASA-led mission is CC0 unless marked otherwise. NASA should be acknowledged, no endorsement implied. No use restriction is marked on this collection's record; its access constraint reads "None".
- **Requested acknowledgement** (collection record): credit NASA/Goddard's Mesoscale Atmospheric Processes Laboratory and PPS as developers, and GES DISC as the archive.
- **Dataset authors:** Huffman, Stocker, Bolvin, Nelkin and Tan; GES DISC; release date in the record 7 Jun 2024.
- Any terms shown when signing in or authorising GES DISC still have to be read.

## 5. The one proposed sample
`3B-HHR-E.MS.MRG.3IMERG.20261221-S233000-E235959.1410.V07C.HDF5`
- 6.56 MB in the catalogue, produced 22 Dec 04:05 UTC; CMR granule `G4470750827-GES_DISC`, revision 1.
- Chosen because it ends exactly at midnight UTC, so one file also tests the date boundary the spec asks for.

## 6. Reader, ready and tested on synthetic data only
`phase1/precip/imerg_proof.py`, with `imerg_proof.test.py`: **23/0**; four deliberate breaks all fail (missing counted as zero, axes swapped, equal instead of true areas, loose cutoff).
- It refuses the wrong run, version, units, fill, scale, axis order, latitude direction or interval.
- **This proves the arithmetic, not NASA's file.** Known-cell checks on real data are still to do.

## 7. Still to do once the file is here
Original bytes with size and SHA-256 in dated evidence storage and a recovery test; real attributes, counts and quality fields; independent known-cell checks; 1° against 0.5° usefulness; encoding error, payload and decode measurements; limitations; the preview proposal.
