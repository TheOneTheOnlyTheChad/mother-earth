# Moon 12b step 1: read log (reading only; nothing saved from the archive)

Read in the browser pane on 29 Nov 2026, 14:13–14:29 UTC (16:13–16:29 SAST; clock readings) under Chad's go ("You can go", after "for this first pass … just read the sites"). Every item below was read in page memory with `fetch()` and discarded. **No data (`.DAT`) bytes were requested.** No file was saved to the Mac or the workspace except the four browse screenshots of PDS's own preview pages (viewing only), kept as evidence.

Archive root: `https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/` (PDS3/PDS4 bundle `lro_lola_rdr`, data set `LRO-L-LOLA-3-RDR-V1.0`).

## 1. What was read

| Item | Bytes | Note |
|---|---|---|
| root, `data/`, `data/lola_rdr/`, `label/`, `document/`, `index/`, `browse/` listings | n/a | directory pages |
| `label/lolardr.fmt` | 26,916 (sha256 `62855a2463d09e53a198cf06ccb22726d20ca5999a872da02bb93e290688505f`) | RDR record format, v2.42 (2 Oct 2009) |
| `document/rdrsis.htm` (RDR SIS) | 512,146 | searched for frame, time, accuracy and mode text |
| `document/release_notes.txt` | 134,279 | release 67 (2026-09-15) at the top |
| `errata.txt` | 113,976 | searched |
| `index/rdrindex.lbl` | 5,110 | index layout (80,849 rows × 325 B) |
| `index/rdrindex.tab` | 26,275,925 | **only two Range reads**: the first 901 B and the last 65,000 B |
| labels `lro_es_166/lolardr_2616*.lbl` | 5,920 each | the 14 orbit files covering 10 Jun 2026 00:00 → 11 Jun 00:00 UTC |
| one label per sampled file, mode scan | 5,920–6,242 each | §4 |
| `browse/browinfo.txt` and four browse pages | n/a | §5 |

## 2. RDR record (from `lolardr.fmt` and one 2026 label)

- Fixed 256-byte little-endian records; **one record = one 28 Hz LOLA minor frame with 5 spots**; 66 columns.
- Per record: MET and subseconds; `TRANSMIT_TIME` (TDT/TT seconds from J2000); laser energy and pulse width; spacecraft centre-of-mass longitude/latitude (degrees × 10⁷) and radius (mm) in Moon-fixed coordinates; selenoid radius at spot 1; then, for each of spots 1–5: planetocentric `LONGITUDE_n`/`LATITUDE_n` (degrees × 10⁷, −180…180, missing −2147483648), `RADIUS_n` (mm from the Moon's centre, missing −1), `RANGE_n` (mm, two-way range × c/2), `PULSE_n`, `ENERGY_n` (zJ), `BACKGROUND_n` (counts), `THRESHOLD_n`, `GAIN_n`, `SHOT_FLAG_n`; then off-nadir, emission, solar incidence and phase (radians × 20,000) and Earth-return fields.
- `SHOT_FLAG_n`: "Any values other than 0 should be regarded as an invalid measurement" (low byte: ground/not ground, transmit/receive edge flags, energy invalid, autoedit, no pointing from C-kernel; bits 8–15 phase status and manual-edit reasons; bits 16–31 "may be used as a relative indicator of range uncertainty").
- Frame (2026 label): `COORDINATE_SYSTEM_NAME = "MEAN EARTH/POLAR AXIS OF DE421"`; SPICE list includes `moon_pa_de421_1900-2050.bpc`, `moon_assoc_me.tf`, `de421.bsp`, `naif0012.tls`, `LRO_ES_166_GRGM1200B_L600.bsp`. The SIS states ME coordinates follow IAU/IAG recommendations as implemented by the LRO Data Working Group.
- Time: the SIS says the supplied MET–UTC conversions are "accurate within 3 ms", in which the ground track moves about 5 m, "or one laser spot diameter"; the RDR records a reconstructed time in MET and TDT.
- Size check: label `LOLARDR_261610003` has 196,280 rows × 256 B = 50,247,680 B, equal to the listed `.dat` size; 196,280 / 7,010 s (its start–stop span) = 28.0 per second.

## 3. Index and coverage

- `rdrindex.tab` (release 67): RDR coverage runs to **2026-06-13T07:54:44** (last row, `LRO_ES_166`, mission phase "SIXTH EXTENDED SCIENCE MISSION", product V2.0, created 2026-08-28).
- Release 67 notes: 1,001 new RDRs in `LRO_ES_164`–`166` (16 G, 16 G, 15.7 G) and 1,953 replacements in `ES_158`–`163`, geolocated with precision orbits (GRGM1200B); a gap in the precision orbit solution for `ES_158` leaves 46 older RDRs.
- `ES_166`: 334 `.dat` files, 50,247,680–50,276,352 B each, 16,788,101,120 B in total.

## 4. Laser-firing state from the labels (`INSTRUMENT_MODE_ID`, 4th element)

The SIS says only that `INSTRUMENT_MODE_ID` "is relevant to the slight offset in alignment of the two redundant lasers, for geolocation, and the timing source for firing". Its values seen here are `FIRING` and `NOFIRE`. Release notes (PRADR entry) say passive radiometry uses detector counts "when the laser is not firing", that this "is therefore available only in later mission phases", and that it covers periods "exclusive from the collection of active radiometry and topography data".

**The dated LRO path window (10 Jun 2026 00:00 → 11 Jun 00:00 UTC), all 14 covering labels:**

| File | Rows | Start → stop (UTC) | Mode | `.dat` B |
|---|---|---|---|---|
| 261602207 | 196,308 | 06-09T22:07:02 → 06-10T00:03:52 | SC_B, LASER_2, ENABLED, **NOFIRE** | 50,254,848 |
| 261610003 | 196,280 | 06-10T00:03:53 → 02:00:42 | **NOFIRE** | 50,247,680 |
| 261610200 | 196,280 | 02:00:43 → 03:57:32 | **NOFIRE** | 50,247,680 |
| 261610357 | 196,308 | 03:57:33 → 05:54:23 | **NOFIRE** | 50,254,848 |
| 261610554 | 196,280 | 05:54:24 → 07:51:13 | **NOFIRE** | 50,247,680 |
| 261610751 | 196,308 | 07:51:14 → 09:48:04 | **NOFIRE** | 50,254,848 |
| 261610948 | 196,280 | 09:48:05 → 11:44:54 | **NOFIRE** | 50,247,680 |
| 261611144 | 196,336 | 11:44:55 → 13:41:46 | **NOFIRE** | 50,262,016 |
| 261611341 | 196,308 | 13:41:47 → 15:38:37 | **NOFIRE** | 50,254,848 |
| 261611538 | 196,336 | 15:38:38 → 17:35:29 | **NOFIRE** | 50,262,016 |
| 261611735 | 196,308 | 17:35:30 → 19:32:20 | **NOFIRE** | 50,254,848 |
| 261611932 | 196,336 | 19:32:21 → 21:29:12 | **NOFIRE** | 50,262,016 |
| 261612129 | 196,336 | 21:29:13 → 23:26:04 | **NOFIRE** | 50,262,016 |
| 261612326 | 196,336 | 23:26:05 → 06-11T01:22:56 | **NOFIRE** | 50,262,016 |

All 14 read `SC_B, LASER_2, ENABLED, NOFIRE, GAINS_DIS, THRESHOLDS_DIS, RGATES_FSW, SWINPUTS_FSW`. Total 703,575,040 B.

**Sparse scan (5 labels per phase: first, quarter, half, three-quarter, last), `LRO_ES_20`–`ES_166`, 147 phases, 735 labels.** F = FIRING, N = NOFIRE, in that order:
- `ES_20` FFFFN (May 2014); `ES_42` FFFFN, `ES_43` FNFFN, `ES_44` NFFNN (Dec 2015–Mar 2016); `ES_109` FNNNN (Nov 2021).
- Every other phase `ES_21`–`ES_166`: NNNNN.
- `ES_109` follow-up: its first file `213232210` (2021-11-19T22:10:47, a ten-minute file) is FIRING; the next 11 are NOFIRE.
- Earlier spot checks (first, middle, last): `lro_co` N F N (Jul–Sep 2009); `sm_01` N F N; `sm_13` N F N; `sm_26` F F F; `es_01` F F N; `es_10` F F F; `es_14` F F N.
- **A sparse sample, not a census**: short firing periods between sampled files can be missed. A full census would read every label: 54,194 in `ES_20`–`ES_166` alone (sum of the phase counts in `mode-scan-es20-es166.txt`).

## 5. Browse previews (PDS's own plots; "not suitable for science use", `browinfo.txt`)

Each RDR has a preview page plotting lunar topography from detectors 1–5 against time, with spacecraft height and off-nadir angle.
- `LOLARDR_261610003` (2026-06-10 00:03, orbit 76313, NOFIRE): **no topography points from any detector**; only the off-nadir and height curves. `browse-261610003-2026-06-10-NOFIRE.jpg`.
- `LOLARDR_261611144` (2026-06-10 11:44, orbit 76319, NOFIRE): the same. `browse-261611144-2026-06-10-NOFIRE.jpg`.
- `LOLARDR_102591915` (2010-09-16, NOFIRE): the same. `browse-102591915-2010-09-16-NOFIRE.jpg`.
- `LOLARDR_132161507` (2013-08-04, orbit 18700, FIRING): dense topography points across about 3,300–6,900 s; colours of detectors 1, 3, 4 and 5 are visible (detector 2 may be hidden by overlap; not counted). `browse-132161507-2013-08-04-FIRING.jpg`. Its label: 199,108 rows, 2013-08-04T15:07:10 → 17:05:40, V1.04, orbits including `LRO_ES_10_201311_GRGM900C_L600.bsp`; `.dat` 50,971,648 B.
- In these four cases the label mode and the preview agree. That is consistency, not proof: the data's own `SHOT_FLAG_n` and `RANGE_n` were not read.

## 6. Not done
- No `.dat` bytes, and no Range read of data.
- No full label census.
- No contact with the LOLA team or PDS.
- Reuse terms not re-read: REGISTER already records the PDS Geosciences FAQ ("Data sets archived in the PDS are in the public domain"; cite appropriately), read 26 Nov 2026. It would be re-read before any release.
