# SIGNALS C6 boundary repair result and offline assembly (13 Dec 2026) — records only, for GPT

## Run
- **Approved:** Chad's Approve line (13 Dec) for the single ten-request repair at `ec6fe6cb`, script `9dae17fc…37f3`, list `b0da55c7…b907`, ≤ 8,192 B each, ≤ 81,920 B total, originals unchanged.
- **Chad ran** `cd ~/Documents/Mother\ Earth/_review/signals-c6-boundary-r2 && shasum -a 256 -c BOUNDARY-SHA256SUMS && python3 c6_boundary.py --run` once; he reports nothing failed. Journal times 14:19:43.92–14:20:01.20 UTC (**16:19:43–16:20:01 SAST**). Packet hashes re-checked afterwards: both OK.
- **Outcome:** `repair-state.jsonl` 20 lines (10 intent, 10 outcome), all `verified`; no stop, hold, `.part` or `.rejected` file; anonymous; every response `application/vnd.fdsn.mseed`; **10 × 4,096 B = 40,960 B** (cap 81,920 B). Each body is one record holding one sample, starting exactly at its target `…T11:59:59.069500`. `repair-state.jsonl` sha256 `451633d1e2415687ae75cead0e7acf6c549cba1ace0402d74f1a806845ad9b7a`; repair `SHA256SUMS` `4f60cafe7e2d4c8712df1d03dad06289ae4ab2742ac3cd3fc53eae92914d1dd4`.
- **Originals unchanged:** `--verify` "originals unchanged; 10 repair file(s) verified; 40,960 B counted"; original journal `0f7182d9…5e9c` and `SHA256SUMS` `a93730e2…96a5` unchanged; 16 originals untouched (the script re-hashed them before and after the batch).

| # | Target (UTC) | Body | sha256 | Value (counts) |
|---|---|---|---|---|
| 1 | 2011-03-12T11:59:59.069500 | 4,096 B | 7e12a9c6704cacbb3ccf89ea3fa4d3ee71e1d180bb55d90243b570e4d736087a | −873 |
| 2 | 2011-03-13T11:59:59.069500 | 4,096 B | 1e56e90ce2bfcd60c4a3627aa16c20338a834e57a326c23fb45cb1ccdea7febc | −5,778 |
| 3 | 2011-03-14T11:59:59.069500 | 4,096 B | 83b1c2ea2fe53e0bcbbe40b1955b6d75163a596ff6b5429babaf7dc49f19c746 | 3,301 |
| 4 | 2011-03-15T11:59:59.069500 | 4,096 B | 0f78f89ca5b586dfd6e0ead37c598541ef234598557668e48b2cebda4f33cf8a | 1,676 |
| 5 | 2011-03-16T11:59:59.069500 | 4,096 B | 16654acdc35ce486b8f477a635e5ec75632bc8b6c29b29aaa38ad178a7419a0d | 2,659 |
| 6 | 2011-03-04T11:59:59.069500 | 4,096 B | 6489d42d069a114ef9943d53003702810f0b669dbdb41a45a83c262f4b4755f7 | −2,180 |
| 7 | 2011-03-05T11:59:59.069500 | 4,096 B | 125b616bc7aa3ece3d13331ce3c3ae5b213a21b3e98085a04a13b54d4783b7c8 | 5,810 |
| 8 | 2011-03-06T11:59:59.069500 | 4,096 B | cc2b7de86b4fda2d09e879f6aea174674b3d2eddb946c2b785919a79e588e510 | 5,953 |
| 9 | 2011-03-07T11:59:59.069500 | 4,096 B | 40e2141e5dd07e0d8837afe67a1923fd1f374450185475cbda6ff8f707054da4 | 3,136 |
| 10 | 2011-03-08T11:59:59.069500 | 4,096 B | a6dcadabadecfbb3adfe3c083e8b04a353b31ea9826da866c9b0e9ef4e5b0db4 | −4,809 |

## Offline checks (Mac's Claude VM, reviewed script, 16:20 SAST; no network)
- `--decode-check`: **25 files, 732 records, 1,295,995 samples** (15 originals + 10 repairs); every record's Steim integration constants consistent.
- `--assemble` (originals 1–5 / 7–11 plus the repairs; repeats not used): exit 0.

| | Event | Background |
|---|---|---|
| Samples | **432,000** | **432,000** |
| Sample phase | **+69,500 µs** (all records) | **+69,500 µs** |
| First sample | 2011-03-11T12:00:00.069500 | 2011-03-03T12:00:00.069500 |
| Last sample | 2011-03-16T11:59:59.069500 | 2011-03-08T11:59:59.069500 |
| Missing before repair | 5 (exactly the five targets) | 5 (exactly the five targets) |
| Inserted | 5, indices 86,399 / 172,799 / 259,199 / 345,599 / 431,999, each record 0 index 0 of its repair file | same indices |
| Identical overlaps | 0 (each repair returned only its target) | 0 |
| Conflicting overlaps | 0 | 0 |
| Gaps after repair | 0 | 0 |
| Dropped outside window | 0 | 0 |
| Derived int32 LE sha256 | `f005fd675fbf26d03cfb06716590529cca7d07c124563a5e17cd18832eb1b64a` | `07b74e73b9a25bd5851e2c567cc8ef4a5c958709d85e844392036c76e84f3f03` |

- `assembly-report.json` sha256 `93ba25ccbaa9b1915bbd5fb033806c2ab924a9f6db7a36534929b5f4f213585b`; derived files 1,728,000 B each, private in `boundary-repair/`.
- **Provenance:** the ten repair samples were each fetched once (no independent repeat); the event originals were transferred twice and byte-identical; the background originals were transferred once. **Wording slip:** the report's provenance string reads "for the event window" in both window entries; for the background window it should say the background originals had no repeat. The script is not changed for a wording fix; this record states it correctly.
- **Informational context (not validation; Claude Science run `run_nk73phbxqhbvk4sv3zgbg42t7m`):** at each inserted sample, the step to its neighbours is within the window's 99th-percentile absolute step (event p99 13,013 counts; background 8,555). Counts only; no response removal or science.

## Not done
No science, response removal, spectrum, mode test, preview, merge or deployment. A2–A5 transfer and timestamp checks are reported here for GPT; the rev 2 processing review (R1/R3 numerical evidence, ObsPy environment) remains outstanding.
