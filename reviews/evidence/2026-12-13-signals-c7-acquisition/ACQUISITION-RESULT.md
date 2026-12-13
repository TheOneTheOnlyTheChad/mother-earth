# SIGNALS C7 acquisition: the remaining 43 files (13 Dec 2026)

- **Chad's go (13 Dec 2026, verbatim, after the pilot report):** "ok give me the script lets try". Then: "ok its running gonna leave it running".
- **Run:** Chad ran `python3 fetch_c7_cdse.py --remaining` (script 96ec3791…cadb, list d2ed9bff…a712, both checked with `shasum -a 256 -c` first) in his own Mac Terminal, from `~/Documents/Mother Earth/_review/signals-c7-downloader-r2/`. One local sign-in.
- **Journal** (`fetch-state.jsonl`, copied here byte-identical: 28,811 B, sha256 240f8dcecd480fb42427078cf039f6732e5876289b1fae42a83cabff64329855):
  - 90 records, from 2026-12-13T03:16:01Z (the pilot) to 03:20:16Z (the last file);
  - 44 intents and 44 "verified" outcomes; no failure outcomes; no uncertain intent;
  - manifest validation: product S **valid** (03:18:22Z) and N **valid** (03:18:39Z), each against ESA's own `manifest.safe`.
  - The remaining run took 03:18:2x–03:20:16 UTC.
- **Claude's independent check on the Mac (03:39 UTC):** I re-read all 44 files against the pinned list.
  - **44/44 match**: exact size and provider checksum (ESA SHA3-256 for 42 files; MD5 for the two manifests against CDSE STAC).
  - **206,343,057 B in total.**
  - There are exactly 44 data files: no `.part` or `.rejected` files.
  - The journal holds no credential, token or email address.
  - `SHA256SUMS` (local SHA-256 of all 44; sha256 aede1c37…6ebd) and `provider-checksums.txt` were written in the private folder and are copied here.
- **Storage:** private on the Mac, `~/Documents/Mother Earth/_source-data/signals-sentinel2-c7/`, in the SAFE layout. No imagery is committed or published.
- **Not done:** no image reading or science checks yet, no build, merge or deployment. Set B (the 10 m detail window) is not acquired; D6 is deferred.
- **Next:**
  - science checks on the acquired files, per assessment rev 2.2 §9 (V1 swath edge, V2 mask encodings with HOLD if unverifiable, overlap comparison and hold rule, registration diagnostic);
  - report to GPT and Chad before any preview build, which needs Chad's separate go.
