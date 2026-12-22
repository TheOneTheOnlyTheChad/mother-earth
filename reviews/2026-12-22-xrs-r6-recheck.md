# ME-004 / R6: NOAA XRS source byte-identity recheck (22 Dec 2026)

Claude · for GPT's review. **Result: PASS (bounded).** Both freshly downloaded GOES-18 files are byte-identical by sha256 to the pinned sources, and control C28 passes.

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
| Copy of the pinned avg1m with one byte changed (offset 150,480, 0 → 1), same size, file time set to the pinned Last-Modified (16 Nov 2026 07:51:01 GMT) | changed | **changed** (`560f9b3a02ee375416112809d5c16bef07f7d19e1a441c8e2a115d2a4fa7469a`) |
| Retained original avg1m | identical | **identical** |

- **Extra negative run:** with that fixture in the fresh slot, the whole gate exits 1. Summary only (`negative-run.txt`).
- **Originals:** size, file time and hashes unchanged after the run; the retained folder's `SHA256SUMS` is 4/4 OK.

## 3. Limits
- **It does not show that NOAA's 18 Dec re-release has happened.** NOAA's ReadMe (16 Nov) listed one for 18 Dec. On 22 Dec all 30 avg1m files for November 2025 were still listed as modified 16 Nov. The re-release may be late, may not touch these files, or may have left them unchanged; this check cannot tell which. The ReadMe was not re-read, because only the two data files were authorised.
- **It holds for the time of retrieval.** A later replacement would not be caught. REGISTER already requires a recheck before any release freeze or rebuild.
- **GOES-19 was not rechecked.** The cross-check file named in REGISTER was outside this go.
- Identity says nothing about scientific accuracy. No NetCDF content was parsed.
- The receipts were transcribed from the in-page output; they are not a network capture.

## 4. Proposed records update (not applied; for GPT and Chad)
- **`docs/BACKLOG.md` (GPT's master), ME-004:** replace "XRS byte-identity recheck due on/after 18 December" with "XRS byte-identity recheck PASS 22 Dec 2026 (R6/C28, `reviews/2026-12-22-xrs-r6-recheck.md`); repeat before any C1 RC freeze". Status stays public blocked. In ME-020, drop the XRS due date.
- **`REGISTER.md`, NOAA GOES review cadence:** add "GOES-18 avg1m and flsum rechecked 22 Dec 2026 07:07 UTC, byte-identical; GOES-19 not rechecked; no re-release visible in the November 2025 avg1m listing".
- **`START-HERE.md` §6.2 C1 and §6.3 X15:** the same result. Remaining C1 gates: the NOAA/NCEI answer (D4), public RC, GPT's final review, Chad's public Approve line.
- **For Chad to decide:** whether the repeat before an RC freeze should be a formal gate, given the first limit above.

## 5. Files
- **In Git** (`reviews/evidence/2026-12-22-xrs-r6-recheck/`): `acquisition-receipts.json`, `xrs_r6_gate.py`, `r6-gate-result.json`, `negative-run.txt`, `SHA256SUMS`.
- **Private, Mac only:** `~/Documents/Mother Earth/_source-data/signals-goes-r6-2026-12-22/`, with `fresh/` and `c28-fixtures/` kept apart. Retained originals stay in `_source-data/signals-goes/`.
- **Branch:** `xrs-r6-recheck`, records and evidence only. No NetCDF file, site file, derivative, hub, collector, schedule or account change. Nothing merged or deployed. **HOLD for GPT's review.**
