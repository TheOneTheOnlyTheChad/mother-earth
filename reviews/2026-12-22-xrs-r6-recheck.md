# ME-004 / R6: NOAA XRS source byte-identity recheck (22 Dec 2026)

Claude · **rev 2**, 09:29 SAST (clock reading), wording only, applying GPT's review. **Result: PASS (bounded).** At retrieval on 22 Dec 2026, the two GOES-18 file bodies were byte-identical by sha256 to the retained pins, and control C28 passes. Whether NOAA's previously announced 18 December re-release occurred, completed, affected these files or left their contents unchanged remains unverified.

**GPT's review: PASS** for the bounded source identity and C28, at `11a21eee40a49506cd2a41efde2ba722ebcc63bc` (rev 1). He hashed the private files directly and reran the gate, C28 and a failing end-to-end run. Filed unchanged: `reviews/2026-12-22-xrs-r6-recheck-review-gpt.md` (7,580 B, sha256 `04faecfbb631bec010e03dae8f12e8fa3e8ac5295f2c71f9bf9f865ef8043138`) and `reviews/evidence/2026-12-22-xrs-r6-recheck-review-gpt/XRS-R6-RECHECK-REVIEW-EVIDENCE-2026-12-22.zip` (16,961 B, sha256 `07e220ccc77d9ff1bf63a0221c1ab656f57d299c6a399202b7b02b6beffc9288`; 12/12 of its SHA256SUMS pass).

This is a source-identity result only. It is not an email, provider contact, a NOAA permission answer (D4), C1 public clearance or production approval. **C1 public stays blocked.**

**Basis:** Chad's go in chat, 22 Dec, for the two named files. Gate text: `docs/concepts/SIGNALS-C1-SUVI-PAIRING-ASSESSMENT.md` §13 on `signals-c1-build` at `b12010899abaf378419b09208383131698fd78d6` (read only, branch unchanged). Main at the start and end: `e4eae4cb836d215b1728d3e2b74d745780e3809b`, nothing newer than the handover.

## 1. Fresh files
Fetched from `data.ngdc.noaa.gov`, the host used on 3 Dec. HTTP 200, no redirect, no host change.

| File | Retrieved (UTC / SAST) | Bytes | sha256 of the fresh body | Pin |
|---|---|---|---|---|
| `sci_xrsf-l2-avg1m_g18_d20251111_v2-2-2.nc` | 07:07:36–07:07:39 / 09:07:36–09:07:39 | 300,960 | `81394ea3cb5c88ab79408c4517e626ab33a6a885ab9cac660418e16d8f87050a` | identical |
| `sci_xrsf-l2-flsum_g18_d20251111_v2-2-2.nc` | 07:07:44–07:07:45 / 09:07:44–09:07:45 | 45,953 | `cc36df6bb93f85f30cd31f94df111b630dc3ea0d11a1cb75d64800202411d47f` | identical |

Total 346,913 B. Each hash was computed twice: in the page from the response body, and on the Mac from the saved file. Full URLs and headers are in `acquisition-receipts.json`.

## 2. Gate and C28
- **Script:** `xrs_r6_gate.py`, sha256 `e0a4f67a599c692296e0e48b901d974d840e989b3dc5f2dfd39e62960fef8b94`. It is new: no C28 script for this gate was found on `signals-c1-build`. One comparison function serves the gate and both controls. Only sha256 of file bodies decides.
- **Run:** Mac bridge shell, Python 3.10.12, 07:09:07 UTC / 09:09:07 SAST, exit 0.

| Input | Expected | Reported |
|---|---|---|
| Copy of the pinned avg1m with one byte changed (offset 150,480, 0 → 1), same size, file time set to the HTTP Last-Modified value recorded for the pinned source (16 Nov 2026 07:51:01 GMT) | changed | **changed** (`560f9b3a02ee375416112809d5c16bef07f7d19e1a441c8e2a115d2a4fa7469a`) |
| Retained original avg1m | identical | **identical** |

- **About the fixture's time:** it is the archived HTTP header value, not the retained Mac file's own file time, which dates from its 3 Dec download. The script reports time but never uses it to accept a file.
- **Extra negative run:** with that fixture in the fresh slot, the whole gate exits 1. Summary only (`negative-run.txt`).
- **Originals:** size, file time and hashes unchanged after the run; the retained folder's `SHA256SUMS` is 4/4 OK.

## 3. Limits
- **NOAA's announced re-release is unverified.** Whether NOAA's previously announced 18 December re-release occurred, completed, affected these files or left their contents unchanged remains unverified. The ReadMe was not re-read, and no later version was assessed.
  - Context only: in Claude's reading of the November 2025 avg1m listing on 22 Dec, all 30 files were v2-2-2 with a modified date of 16 Nov. That does not show whether a version was completed or whether contents changed.
- **It holds for the time of retrieval only.** The source-body and version check must be repeated before any C1 RC freeze or relevant rebuild (§4).
- **GOES-19 was not rechecked.** Its file was outside this go, so its last recorded check stays 3 Dec 2026.
- Identity says nothing about scientific accuracy. No NetCDF content was parsed.
- The receipts were transcribed from the in-page output; they are not a network capture.

## 4. Records applied on this branch (rev 2)
- **`docs/BACKLOG.md`:** GPT's master adopted unchanged (65,000 B, sha256 `7739109979961340e8544e4d00c76c22591fc28a75dbdb35c0cd4f5b7aa9af94`). Only the current-work line, ME-004 and ME-020 changed. It says the wording qualifications are pending because it was written before this revision; this revision applies them.
- **`REGISTER.md`** (NOAA GOES-R XRS): a dated result for the two files only. The 3 Dec three-file check and GOES-19's date are unchanged.
- **`START-HERE.md`, `docs/PROJECT-INDEX.md`, `HANDOVER.md`, SIGNALS plan and checklist, `STATUS.md`:** the same bounded result.
- **The pre-freeze check stays required.** REGISTER already says to recheck server bytes and data version for its three files before any release freeze or rebuild, then yearly. That needs its own go from Chad when it falls due. No download, schedule or freshness period is set now. If a later check finds a change, C1 stops at preview and the §10 data decision goes to Chad.
- **C1 public stays blocked.** Outstanding: the NOAA/NCEI answer (D4), the pre-freeze source check, a public RC, GPT's final review and Chad's own exact-candidate Approve line.

## 5. Files
- **In Git** (`reviews/evidence/2026-12-22-xrs-r6-recheck/`): `acquisition-receipts.json`, `xrs_r6_gate.py`, `r6-gate-result.json`, `negative-run.txt`, `SHA256SUMS`.
- **Private, Mac only:** `~/Documents/Mother Earth/_source-data/signals-goes-r6-2026-12-22/`, with `fresh/` and `c28-fixtures/` kept apart. Retained originals stay in `_source-data/signals-goes/`.
- **Branch:** `xrs-r6-recheck`, records and evidence only. No NetCDF file, site file, derivative, hub, collector, schedule or account change. Nothing merged or deployed. **HOLD.**

## 6. Completed (added at the close-out, 22 Dec 2026)
GPT's focused recheck of rev 2 passed at `87629458`; on Chad's Approve line it was merged as `0aeadbfb489e17bbd7509ffd29bbb2d712c2cb84` and the branch was retired. The text above is as GPT reviewed it. Close-out: `reviews/2026-12-22-xrs-r6-closeout.md`. C1 public stays blocked, and the pre-freeze check stays required.
