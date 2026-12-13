# SIGNALS C6 boundary repair: one-command downloader and assembly, for GPT's narrow check

13 Dec 2026 · Claude · **prepared and tested offline; the ten repair requests have not been made.** Branch `signals-c6-assessment`. Science, preview and the outstanding rev 2 processing review stay held.

**Chad (13 Dec):** "Prepare ONE local command for the ten boundary requests … Maximum 8,192 B each; 81,920 B combined. Keep the original 16 files and journal unchanged. Save repairs separately, with pinned requests, hashes, checkpoints, deadlines and stop-on-failure behavior. No automatic retries or wider acquisition. Assembly must preserve actual corrected timestamps and the +0.0695-second phase, compare overlapping sample values exactly, and yield 432,000 unique samples per window without interpolation or shifting. Add offline regression checks reproducing this fractional-second boundary error and proving the repair, including conflicting overlaps and restart failures. … For the paper: retain one private research copy with its hash; move only a proven redundant Downloads copy to _to_delete."

**GPT's review** (PASS diagnosis and ten-request scope; A2/A3 HOLD), filed unchanged: `reviews/2026-12-13-signals-c6-acquisition-boundary-review-gpt.md` (`72d8aec9…ea48`) with its evidence zip (`13635034…4e1c`).

## Files (exact bytes)
| File | sha256 |
|---|---|
| `phase1/signals/c6_boundary.py` | `a7a68d0f1c603abacc3b780f5731521df90d0ffa7af9630f9f4d538c13fb2cd9` |
| `phase1/signals/c6-boundary-list.json` (sha256 pinned in the script) | `b0da55c755a6ba9bcf03cabf30970408264d9e1f254812b8994ab1f4773ab907` |

Mac packet: `~/Documents/Mother Earth/_review/signals-c6-boundary-r1/` (both files and `BOUNDARY-SHA256SUMS`). A first packet with a wrong repeat-file naming in the list was caught by the real-data `--verify` before review and moved to `_to_delete/c6-boundary-r1-draft-2026-12-13/`; it was never run against the network.

## What the list pins
- Ten GETs, `https://service.earthscope.org/fdsnws/dataselect/1/query?net=II&sta=SUR&loc=00&cha=LHZ&starttime=2011-03-DDT11:59:59&endtime=2011-03-DDT12:00:00&nodata=404`: event DD = 12–16, background DD = 4–8; target sample `2011-03-DDT11:59:59.069500`; 8,192 B each, 81,920 B combined.
- All 16 originals (name, size, sha256) and the original journal's sha256 `0f7182d9…5e9c`.

## The downloader (`--run`)
- **Before any request** it re-hashes the 16 originals and their journal; any difference is a HOLD. It never writes to the original folder; it checks the originals again after the batch.
- Repairs go to `_source-data/signals-seismic-c6/boundary-repair/` with their own `repair-state.jsonl` (intent/outcome, fsync'ed) and `SHA256SUMS`. The original downloader's folder check ignores this subfolder (its rule is for `c6-*` files).
- Same safeguards as the original downloader: HTTPS to one host, no redirects, no credentials, sequential, **no automatic retries**, deadlines 30 s connect / 60 s read / 120 s per request / 600 s per run, streaming per-request and aggregate limits (never more than one byte past), header allowlist, error bodies never stored, atomic `.part` files, uncertain/stopped requests held until Chad's `--resolve`, reconcile before any request. No account or identity switch, no widening, no AWS.
- **Acceptance per request:** whole miniSEED records of II.SUR.00.LHZ at 1 sample/s (blockette-100 rates must also be 1), record starts within the requested span (3-h allowance), and a sample at the exact target time computed from the **corrected** record time (time correction when not yet applied, plus blockette-1001 microseconds) + k s, within 1 µs.

## The assembly (`--assemble`, offline; Claude runs it after the repair)
- Decodes every record (Steim-1/2, Int16/32), checking each Steim record's forward/reverse integration constants.
- Half-open windows from W0 = 2011-03-11T12:00:00 (event) and 2011-03-03T12:00:00 (background); uses originals 1–5 and 7–11 only (the repeats were already proven byte-identical).
- One sub-second phase per window from the data (any record off by > 1 µs stops); each sample's index from its actual corrected time; samples outside the window are counted, never used; duplicate times must have identical values (a conflict stops).
- The originals' missing set must be exactly covered by the repair targets (any other gap holds). Each target must be present in its verified repair file; any other returned in-window sample must equal an original's value. Inserted samples are reported with time, value, file, file sha256, record and index.
- Writes `assembled-{event,background}-int32le.bin` (432,000 samples each) and `assembly-report.json` into the repair folder; an existing derived file is verified, never overwritten. Provenance states that the ten repair samples were fetched once (no independent repeat).

## Offline results
- **Self-test 47/47** in the cloud workspace (Python 3.13) and on the Mac's Claude VM (Python 3.10), `reviews/evidence/2026-12-13-signals-c6-boundary-repair-prep/`. It reproduces the +0.0695 s boundary loss (86,399 per chunk, hold), proves the repair (432,000 per window, equal to the synthetic truth, bounds and inserted times exact), and covers identical and conflicting overlaps, missing and wrong-phase targets, zero and +0.5 s phases, uncorrected time corrections and blockette-1001 offsets, an uncovered gap, a phase mismatch, a wrong rate, Steim-1 round trip and integrity failure, 401/403/429/404/500/redirect/oversize (streamed and announced)/HTML/interrupted transfer, aggregate ceiling, deadlines, original altered/missing/journal altered (held before any request), repair altered/missing/unrecorded/leftover `.part`/uncertain intent on restart, resume after `--resolve`, repeatable assembly, header hygiene and an edited list.
- **Real originals, offline:** `--verify` originals unchanged; `--decode-check` 15 files, 722 records, 1,295,985 samples, every integration constant consistent; `--assemble` holds at the first missing target, as designed; the missing set is **exactly the ten targets** (event 12–16 Mar, background 4–8 Mar at 11:59:59.069500), phase 69,500 µs, no duplicates, nothing outside the windows (`real-offline-checks.txt`).
- **Limit:** no independent ObsPy decode here (no ready-built ObsPy for the Mac VM). R3's processing needs ObsPy, so that step will need another environment (to be settled before the processing review).

## The single command (after GPT's narrow check and Chad's go; not before)
```
cd ~/Documents/Mother\ Earth/_review/signals-c6-boundary-r1 && shasum -a 256 -c BOUNDARY-SHA256SUMS && python3 c6_boundary.py --run
```

## The paper
`~/Downloads/admin-ingv,+AG_56.05.13_HAO_DING_finalonline.pdf` (2,838,241 B, sha256 `591af45fa388120f31f1c7e2e47d913715fe070951be6b918165d60fbbbd5f4b`) copied to the private `~/Documents/Mother Earth/research/signals-c6/Ding-Shen-2013-AnnGeophys-56-5-S0563-doi-10.4401-ag-6400.pdf` with `SHA256SUMS` and `README.txt` (research folder is not in Git); the copy compared byte-identical; only then was the Downloads copy moved to `_to_delete/c6-paper-downloads-copy-2026-12-13/` (15:44 SAST). Nothing deleted.
