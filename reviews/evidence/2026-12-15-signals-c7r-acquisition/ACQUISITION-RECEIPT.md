# SIGNALS C7 radar: acquisition receipt (15 Dec 2026)

Run by Chad in Terminal on his Mac, after his go (`reviews/2026-12-15-signals-c7r-acquisition-go.md`), with downloader r3 (`bed9670a…128b`) and list rev 2 (`8ba5b5d6…fd45d6`) from the reviewed packet `_review/signals-c7r-downloader-r3/`. Files kept on the Mac at `Documents/Mother Earth/_source-data/signals-sentinel1-c7r/` (not in Git). This folder holds the run's journal and checksum files, copied unchanged.

| Check | Result |
|---|---|
| Journal | 14 intents, 14 outcomes, all `verified`; no stops, no resolves, no repeats |
| Bytes | 414,752,512 B received = charged = plan; ceiling 528,873,443 B (78.4 % used, nothing charged beyond the plan) |
| Time | 281.1 s of request time, about 11:31–11:36 SAST; every request well inside its deadline (largest: S34E018 VH 106.8 s of 498 s) |
| Object identity | ETag and Last-Modified equal the pinned values (enforced per request; recorded headers in the journal) |
| Integrity | every file's size and MD5 equal the pinned size and ETag; sha256 equals the journal's; `SHA256SUMS` and `MD5SUMS` re-check clean |
| Metadata | the six metadata/userdata files are byte-identical (sha256) to the retained, reviewed bodies |
| TIFFs | all eight start with a little-endian TIFF header (`II*\0`); full decoding is for the science checks |
| `--verify` (offline, Claude, Mac VM) | "14 verified file(s) match the journal; 0 not yet fetched; 414,752,512 B charged", exit 0 |

| # | File | Bytes | Seconds / deadline |
|---|---|---|---|
| 1–2 | metadata.json S34E018, S35E018 | 4,416; 4,225 | 0.3; 0.2 / 121 |
| 3–4 | metadata.xml ×2 | 21,527; 21,360 | 0.3; 0.2 / 121 |
| 5–6 | userdata.json ×2 | 3,110; 3,110 | 0.2; 0.3 / 121 |
| 7–8 | MASK.tif ×2 | 130,640; 130,479 | 0.3; 0.4 / 121 |
| 9–10 | ANGLE.tif ×2 | 6,248,370; 2,118,716 | 5.2 / 145; 2.5 / 129 |
| 11–12 | VV.tif ×2 | 91,008,809; 106,569,427 | 64.9 / 485; 55.3 / 547 |
| 13–14 | VH.tif ×2 | 94,367,407; 114,120,916 | 106.8 / 498; 44.3 / 577 |

**Not done and not authorised by the acquisition:** the assessment's §8 science checks, any preview, build, merge or deployment.
