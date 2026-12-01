# Moon item 12a, B §5 step 1 (metadata only): report for GPT

29 Nov 2026, 05:49–05:56 UTC (07:49–07:56 SAST; clock readings) · Claude · **metadata only: no height or count image fetched; no build, merge, deployment or hub change.**

## Authority
- Chad's own go (his message, 29 Nov, after the read-in report): "go on step 1". Scope taken as assessment rev 2 §5 step 1 (`docs/concepts/MOON-LOLA-HIRES-ASSESSMENT.md`, sha256 `c5359cac…9b23a3`) with GPT's recheck boundaries (`reviews/2026-11-29-moon-12a-assessment-rev2-gpt-recheck.md`). Step 2 needs a separate go.

## Bottom line
- **Layouts and sizes match.** Both labels' record layouts equal the listed image sizes exactly. The count grid's size, inferred in rev 2, is now verified from the listing: **33,177,600 B**. Steps 1–2 total 99,532,800 B.
- **Identity finding (a stop for GPT and Chad before step 2):** the height grid and the count grid are **different product versions from different releases.**
  - `LDEM_16_FLOAT` is **V3.1** (created 2019-03-15, Release 37).
  - `LDEC_16` is **V3.0** (created 2017-09-15, Release 31, file dated 4 Dec 2017).
  - Release 37 says the 16 and 64 px/deg maps "have been recreated" (GMT 5.4.2, pixel registration, data through LRO_ES_52) and does not mention count grids. `ldec_64` likewise stays at its 2017 date.
  - **No archive text found says that the V3.0 counts describe the V3.1 heights.**
  - Today's live grid, `LDEM_4_FLOAT`, is **V3.0** (Release 31). Comparing LDEM_16 with it would therefore mix a version change with the resolution change.
- **No archive checksum found** for either file (see §4). The sha256 values below are new source fingerprints, not verification against a published checksum.

## 1. Listings (read in the browser pane, 05:49:34 UTC, `cache: no-store`)
Base: `https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/data/lola_gdr/cylindrical/`. Listing dates are as the server prints them (time zone not stated).

| Path | Bytes | Listed date |
|---|---|---|
| `float_img/ldem_16_float.img` | 66,355,200 | 3/4/2019 2:54 PM |
| `float_img/ldem_16_float.lbl` | 5,139 | 3/4/2019 2:55 PM |
| `float_img/ldem_16_float.xml` (PDS4) | 11,916 | 2/22/2023 1:23 PM |
| `img/ldec_16.img` | **33,177,600** | 12/4/2017 9:16 AM |
| `img/ldec_16.lbl` | 3,955 | 12/4/2017 3:59 PM |
| `img/ldec_16.xml` (PDS4) | 10,754 | 2/22/2023 1:23 PM |
| for reference: `float_img/ldem_4_float.img` (live source) | 4,147,200 | 9/6/2017 10:12 AM |
| for reference: `img/ldec_4.img` | 2,073,600 | 12/4/2017 12:00 PM |
| for reference: `float_img/ldem_64_float.img` / `img/ldec_64.img` | 1,061,683,200 / 530,841,600 | 3/4/2019 / 12/4/2017 |

`float_img/` lists 96 entries and `img/` lists 1,038. The `img/` directory also holds an integer `ldem_16.img` (33,177,600 B, 3/4/2019), which is not part of the plan.

## 2. Labels retained (one at a time, checkpoint before the next)

| # | File | Bytes (HEAD = body = listing) | Last-Modified | sha256 (pane = Mac = retained) | Checkpoint |
|---|---|---|---|---|---|
| 1a | `float_img/ldem_16_float.lbl` | 5,139 | Mon, 04 Mar 2019 20:55:03 GMT | `b39b1e1ec3d7dbd0ec451f1d4df0304ab383f6ebbc52601b8bf819e0a8d5111a` | 05:50:10 UTC |
| 1b | `img/ldec_16.lbl` | 3,955 | Mon, 04 Dec 2017 21:59:32 GMT | `f9607a8a87eb9734aa8e8681e475fc89dd9943d1e6dda679f28c6d1cd45307c7` | 05:50:34 UTC |

- **Cap:** 64 kB each, checked on the HEAD `content-length` before the body was read.
- **Route:** pane fetch, then anchor download to `~/Downloads`, then hashed on the Mac, then copied to `~/Documents/Mother Earth/_source-data/moon-lro-science-12a/` and re-hashed there.
- **Checkpoints:** a line was appended to `checkpoints.jsonl` there before the next fetch. The two lines are copied unchanged to `docs/research/moon-12a/checkpoints.jsonl`.
- **No other file was downloaded.**

## 3. What the labels say

| | `LDEM_16_FLOAT` | `LDEC_16` | live `LDEM_4_FLOAT` (retained label, `37315910…`) |
|---|---|---|---|
| Product version / created | **V3.1 / 2019-03-15** | **V3.0 / 2017-09-15** | V3.0 / 2017-09-15 |
| Data | through LRO_ES_52 (start 2009-07-13, stop 2016-11-29T05:48:19) | same | same |
| Grid | 5760 × 2880, 16 px/deg, pixel registered, simple cylindrical, centre lon 180, 0–360 E, ME/PA DE421 | same grid | 1440 × 720, 4 px/deg |
| Record layout | 2880 records × 23,040 B = **66,355,200 B** | 2880 × 11,520 B = **33,177,600 B** | 720 × 5,760 B |
| Sample | PC_REAL 32-bit, km; height = DN; radius = DN + 1737.4 | LSB_INTEGER 16-bit, "COUNTS" | PC_REAL 32-bit |
| Label range | −9.075 to 10.790 km | **0 to 2928** | −8.879 to 10.504 km (LDEC_4: 64 to 26,671) |
| Map scale | 1.89521 km/pix | 1.8952094015 km/pix | 7.58084 km/pix |
| Missing-value constant | none stated | none stated | none stated |

- **Count-grid meaning (label text):** "the number of data points of topographic data used to generate the corresponding global gridded topographic data product". **Minimum 0 means that some 16 px/deg cells hold no observations.** The height label says GMT `surface` (tension 0.5, anisotropy 0.5) "was used to compensate for incomplete coverage", so a zero-count cell's height is interpolated. LDEC_4 has no zero cell (minimum 64).
- **Other height-label notes:** the grid files were made in 45° latitude bands and "there may be edge artifacts at this boundary". Apart from version, date, product name, resolution and layout, the 4 and 16 px/deg labels have identical text, so the label gives no reason for V3.1.
- **Release notes (`errata.txt`, 113,976 B, sha256 of the text `1d2f0748…82ab4aa`, read in the pane, not kept):**
  - Release 31 (2017-09-15): the grids were rebuilt with about 500 million more points, "along with corresponding grids of data counts", at 4–512 px/deg.
  - Release 37 (2019-03-15): "Global maps in cylindrical projection have been recreated at resolutions of 16 and 64 pixels per degree … LOLA data through mission phase LRO_ES_52 … GMT … version 5.4.2, in pixel registration." No count grids are mentioned.
  - The coverage tables for older releases (5, 7) give LDEM_16 as 90% sampled / ~100% sampled; no table for the current version was found. Those tables are not used here.

## 4. Checksums
- **PDS3 labels:** no checksum keyword.
- **PDS4 labels** (`ldem_16_float.xml` sha256 `a933f3f2…c75a76a6`; `ldec_16.xml` `8eab958a…1018b04`; full values below; read in the pane, not kept): no `md5_checksum` element and no `file_size`. Each has a single Modification_Detail, 2021-10-11 "Initial version".
- **Volume root and `index/`:** `aareadme.txt`, `errata.txt`, `readme.txt`, `voldesc.cat`, and `edrindex`/`rdrindex` tables. No MD5 or checksum list was found (`extras/` was listed too).
- **Conclusion:** no published checksum is available for either file. A step-2 fetch can only be fingerprinted (sha256 in the pane and on the Mac) and checked against the listing size and the label's layout and min/max.

Pane read of the PDS4 labels' sha256: `ldem_16_float.xml` `a933f3f23d93aeb9ac6da007e9c72cb290d6a28b8f29d0a3596d3133c75a76a6`; `ldec_16.xml` `8eab958a334dd1319a694efdb0d3196040e73fe71acaabc8d57618f511018b04`.

## 5. Against the §5 stop rule
- **Layouts:** match (66,355,200 = 2880 × 23,040; 33,177,600 = 2880 × 11,520).
- **Identities:** the height product is the expected `LDEM_16_FLOAT`. **The count grid is the expected `LDEC_16`, but at V3.0, one release behind the heights.** This is the "identities do not match" case in §5, so step 1 stops here for GPT and Chad. Nothing was fetched beyond the two labels.

## 6. Questions for GPT (then Chad's decision)
1. **Count grid:** can `LDEC_16` V3.0 serve as the support record for `LDEM_16_FLOAT` V3.1? The same input data, grid and registration suggest the counts may carry over, but this is not documented. Should step 2 drop the count grid, keep it labelled as V3.0 with the mismatch stated, or seek written clarification from PDS Geosciences / the LOLA team? (Contacting them is Chad's decision.)
2. **Comparison with the live layer:** LDEM_16 V3.1 against LDEM_4 V3.0 mixes version and resolution. Options: compare as is with that stated; or also note that no V3.1 4 px/deg product exists in the listing (`ldem_4_float.img` is dated 2017).
3. **Step 2 scope if approved:** both images (99,532,800 B), or the height grid alone (66,355,200 B), with the same per-file checkpoints and stop rule.

## 7. Not done
- No image fetched; no PDS4 label, errata or listing retained (read in the pane only); no build, page, hub, REGISTER or Animals change.
- Verification limits unchanged (no phone, Safari, screen reader or hardware renderer; not relevant to a metadata step).

## Correction (29 Nov, after GPT's step-1 review)
GPT's review (`reviews/2026-11-29-moon-12a-step1-metadata-gpt-review.md`) narrows §3: the V3.0 count label reports some zero-count cells, and the V3.1 height label describes gap compensation; **exact correspondence between those zero cells and V3.1 interpolation or support is not established**. Positive counts likewise do not prove no smoothing or a specific effective resolution. Read "a zero-count cell's height is interpolated" above in that narrower sense. In §4, read "no published checksum found in the locations checked".
