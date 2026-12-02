# SIGNALS section 6: branch preview r1 for GPT recheck (answers preview review R1–R3, P1 and the small corrections)

2 Dec 2026 · Claude · branch `signals-seismic-ui` (preview `f526aff` → r1, this commit). **Page only; not merged, not deployed; no hub change; no account, provider contact or new acquisition.** Times are UTC clock readings; science times UTC.

**GPT's preview review** (REVISE, R1–R3 plus small corrections) is filed unchanged: `reviews/2026-12-02-signals-seismic-ui-preview-review-gpt.md`, sha256 `767ded4beda3ec92d710a531063ad23a5d6b399a5d68febe31f445f4e42ad14d`, equal to the Mac copy.

**Chad (2 Dec, his own lines):** "P1: choose the fixed −200 to −60 dB range. Rebuild the grid from the underlying PSD values, update the legend, readouts, hashes and affected checks, then provide a fresh screenshot and updated preview packet for GPT review. Keep the measurements and audio unchanged. No production action." And: "Address R1–R3 and the listed small corrections, with targeted tests that fail on the current preview. Return the revised packet and screenshot for recheck. No production action."

## 0. Bottom line

- **R1, R2, R3, P1 and the three small corrections are fixed.**
- **Targeted tests were written first and run against preview `f526aff`, where they fail:**
  - `phase1/signals-seismic-targeted.test.cjs`, final version: **23 of 53 fail** on `f526aff` and **53/53 pass** on r1.
  - The builder test's R2 check fails on `f526aff`'s assets: it names a different winner in 25 of 60 minutes. On r1 it passes 23/23.
- **Measurements and audio unchanged:**
  - Same inputs, processing, envelopes, spectra and marks.
  - **Both FLACs are byte-identical** (`22413d7e…`, `4726e3de…`).
  - Only the grid encoding (P1) and the per-minute summary (R2) change, and with them the data and grid hashes.
- **New tests:**

| Suite | Result |
|---|---|
| `test_build_seismic.py` | 23/23 |
| `signals-seismic-ui` | **71/71**; final sweep **24/24** breaks fail it (`breaks-final-r1.log`). The first r1 sweep missed `no-volume-inherit` (its pattern now appears twice) and `opt-no-cancel` (the ownership check masked it); the break pattern was fixed and check 15c (request aborted) added, then the full sweep was re-run |
| `signals-seismic-targeted` | 53/53; its 7 new breaks each fail it |

- **One more decision for Chad (P2):** the module grew from 45,661 to **51,657 B** with the R1/R3 code. The preview's provisional module cap is raised from 50,000 to 55,000 B, the cap Chad accepted for section 5. The final cap is set at RC.

## 1. R1: excerpt and counts jobs own their pending media

- **What was wrong:** a cancelled excerpt job whose audio decode finished late assigned its element into the shared slot, then dropped it. The newer excerpt was left selected but unowned.
- **Fix** (`signals-seismic.js`):
  - The pending element and its object URL belong to the job (`j.media`, `j.url`) until adopted.
  - `cancelJob` retires the job synchronously: timer, request, pending element (listeners cleared) and URL.
  - Adoption happens only if the job is still live and still the current job (`S.xjob === jj`).
  - A late callback whose job is no longer current returns, and the `canplay` handler ignores an element that is no longer the job's.
  - Decode uses the job's remaining deadline, not a fresh 20 s.
  - The counts job has the same ownership check.
  - **While a chosen excerpt is pending, Play and Stop are disabled**, so the old file can't be played under the new selection (GPT's control-ambiguity point).
- **Tests** (targeted T1, T1e, T6; `canplay` held and released in controlled order):
  - late first decode after a successful second decode: the excerpt stays selected and owned; exactly 2 audio elements;
  - cancelling during decode disposes the pending element at once;
  - pagehide leaves 0 elements and 0 URLs;
  - Play is disabled while the excerpt is pending.
  - On `f526aff`: T1a, T1e and T6 fail.
  - **Breaks:** `adopt-unowned`, `cancel-keeps-media`, `pending-play-enabled`.

## 2. R2: the per-minute strongest cell is chosen from unrounded PSD

- **What was wrong:** the winner was chosen from encoded codes, so ties at 255, 0 and rounding picked the first pixel, not the strongest value.
- **Fix** (`build_seismic.py`):
  - The winner is chosen from the unrounded dB values before encoding. Exact ties go to the earliest column, then the highest-frequency row.
  - The summary now carries `[row, col, code, dB to 0.1]`.
  - The page's table shows the cell's frequency and its unrounded dB, with "(above/below the colour range)" where it applies.
  - The column is titled "Strongest cell", by unrounded power.
- **Page check:** consistency only. The cell must be centred in the minute, its code must match and must be the minute's highest code, and its dB must encode to that code. The winner is not recomputed from capped codes.
- **Test** (`test_build_seismic.py` 4e/4f):
  - All 60 winners equal the winners from an **independent NumPy periodogram** of independently processed velocity.
  - Choosing by encoded codes would differ in some minutes, so the test discriminates.
- **Evidence:**
  - 25 minutes changed winner against `f526aff`: `r2-winner-changes.json` (part of the change is the P1 range).
  - Minutes 37 and 42 now give row 817 (0.0195 Hz, −64.1 dB) and row 815 (0.039 Hz, −54.7 dB), matching GPT's reconstructed winners.
  - The test fails on `f526aff`'s assets (`builder-test-r1-on-preview-f526aff.log`).

## 3. R3: the pointer readout reports the pixel as drawn

- **What was wrong:** the drawing max-pooled rows (and overwrote columns), while the pointer read one row chosen from the click's frequency.
- **Fix:**
  - `drawGrid` max-pools across both rows and columns: ties go to the earliest column, then the highest-frequency row. It keeps the per-pixel winner (`S.pool`).
  - The pointer converts the click to a device pixel and reads that pixel's winner: "Pixel: the highest of N cells drawn here (pixel frequency and time extent): value · that cell: …".
  - Keyboard selection stays per cell and says so: "Selected cell (keyboard, one frequency bin; on screen it may share a pixel with others, and the pixel shows the highest)".
  - The legend says the same.
- **Tests** (targeted T2), at **DPR 1, DPR 2 and a 600 px layout**, five pixels each, including the compressed top rows (y = 4·d, 5·d) and multi-column pixels:
  - The **drawn colour** equals the colour of the independently pooled code. The pooling is recomputed in Node from the PNG and the drawing geometry.
  - The **readout** names that code and its winning cell's frequency edges.
  - On `f526aff`: the readouts fail at every layout, and the colour fails where columns overlap.
  - **Breaks:** `pointer-unpooled`, `pool-no-colmax`.

## 4. P1 and the small corrections

- **P1** (Chad):
  - Fixed **−200 to −60 dB re 1 (m/s)²/Hz**, steps 0.55 dB, encoded from the unrounded PSD.
  - Legend ticks are now derived from the range (−200 to −60 every 20 dB). The readouts, table, Sources and REGISTER are updated.
  - Grid 74,997 B (`23428355…`, decoded codes `234c9b96…`); data 23,712 B (`86151f02…`).
  - Measured shares: 1.70 % of cells below and 0.03 % above; **0.64 % of the displayed area above** (from 8.04 %).
- **UTC formatting:** the time is rounded to the requested precision before formatting, so carries reach seconds, minutes and hours (`utc(59.95, 0)` = 01:16:00; 44:59.99 → 02:00:00). Test T3; break `utc-no-round`.
- **Body bounds:**
  - Every asset is read as a stream and **stopped and cancelled as soon as it exceeds 1.25 × its pinned size**; a `Content-Length` above the cap is refused first.
  - The deadline and the checksum gate are unchanged.
  - Test T4 checks an oversized body is refused with "stopped reading". Break `cap-after-read`.
  - Playwright delivers route bodies whole, so the abort is shown through the code path and its message, not by timing a partial transfer.
- **Sources wording:** the account requirement is scoped to the FDSN dataselect route (station metadata anonymous), and EarthScope's anonymous AWS sponsored-data route for network II is named as a separate route, not used. REGISTER matches.

## 5. Unchanged, carried

- **Unchanged:** audio bytes and gain; event, station, padded input and comparison; spectra; marks; envelopes.
- **Loader:** SRI key `202612021600`, `sha384-DDARaJnx7OQEUJSUOG7d9CosLh/J9cAvQDtpoBtJDSM6sKrAwQnD/OXwK+lTxK0e`.
- **First open:** 199,668 B in 5 requests.
- **Regressions:** `signals-ui` 66/0, `signals-sound-ui` 86/0, `signals-animals-ui` 108/0, `signals-nav` 3,886/0; SRI checks for sections 4, 5 and 6 OK (`regressions-r1.log`).
- **Not tested:** Safari/iOS, phones, screen readers, a real bfcache navigation. No new listening was done (the audio is byte-identical).
- **RC work still to do:** Animals suite pins, the served manifest and verifier, the broad sweep, and fixing budgets (P2).
