# SIGNALS section 10 (Solar frequencies): preview r1 for GPT's recheck

3 Dec 2026 · Claude · branch `signals-solar-ui`, r1 on top of the reviewed preview `f2dacabe50fcef7021562f5463d591cb49a5cbf9`. **Page only; not merged, not deployed; no hub change; no new source bytes; nothing approved for production.**

## 0. Bottom line

- **R1 fixed.** The section 10 loader now owns its pending module load from the click:
  - leaving the page retires that load;
  - a late load can neither fetch data nor show the panel;
  - a fresh Open works after return, whether or not the late script ran.
- **Focused evidence:** new test 16 holds the module response, leaves, then releases it **before** and **after** the return event.
  - The fixed loader passes both orders.
  - The old fault, restored as `loader-no-pagehide`, fails them. So does a variant that keeps leave handling but drops the generation check on load (`loader-no-gen-check`).
- **C1 science wording, P1, E1 and E2** are corrected (§2–§3).
- **Final bytes (local, uncompressed):**
  - module `signals-solar.js`: **24,991 B** (9,945 B gzip), sha256 `694c2e70…6604`;
  - data file: unchanged at 16,255 B;
  - first open: **41,246 B in 2 requests**.
  - These are within the proposed 30,000 / 50,000 B caps, which remain Chad's call at the RC.
- **New SRI** `sha384-ZbEPW35/4jbNMmZF9vOet+DYbM6tvPnIQ0pjQrDWTCWaOQxC9ET0Gt+MFXifDCco`, new cache key `202612031200`.

## 1. GPT's review and Chad's relay

- **GPT preview review** (REVISE R1; science passed), filed unchanged: `reviews/2026-12-03-signals-solar-ui-preview-review-gpt.md`, 10,984 B, sha256 `3c29f568860493afb8902238de217260459afe6c3fc674c50739920d04e18f3a`.
- **GPT's rev 2 assessment recheck** (PASS), filed unchanged (E2): `reviews/2026-12-03-signals-section10-assessment-rev2-recheck-gpt.md`, 6,876 B, `2c1f46a281620a4d23dd145057166151ca73bf57b0f79f6fe05006616c570ec6`. It equals the hash GPT gives.

## 2. R1: the loader (signals.html, section 10 only)

**The fault.** The old loader had no `pagehide` handler. If the visitor left while `signals-solar.js` was still pending, the loader's generation stayed current. When the script later loaded, its `onload` called `__sgSolar.open(t0)` with no new click, and the panel could fetch, commit and show.

**The fix.**
- One pending script, owned by the loader (`s`).
- **`pagehide` while it is pending:**
  - the generation advances (`g++`);
  - the timeout is cleared;
  - the script's `onload` and `onerror` are detached and the element removed (best effort);
  - the button is enabled again, with its original label;
  - the status reads "Stopped when you left. Nothing was loaded; open it again to load."
- **`onload` checks `k !== g` first**, so a stale callback does nothing even if the removed script still evaluates. That check is decisive. Whether a removed script still runs is browser-dependent, and it is not relied on.
- **A click after return** goes straight to `__sgSolar.open()` if a late script installed it, otherwise starts a new load.
- **The absolute 20 s opening deadline is kept,** measured from the click's `t0`; the module keeps its own.
- **No `pageshow` handler is needed.** `pagehide` always precedes a bfcache entry, and the reset happens there. The old `pageshow` branch, which skipped the reset when the module was already installed, is gone.
- **Untouched:** the loaders of sections 4, 5 and 6.

**Test 16** (`phase1/signals-solar-ui.test.cjs`; synthetic `pagehide`/`pageshow` events, as in GPT's harness; **not** a real bfcache run):

| Step | Assertion | Fixed loader | `loader-no-pagehide` (old fault) | `loader-no-gen-check` |
|---|---|---|---|---|
| Click with the module held | module requested, no data, no module global | pass | pass | pass |
| `pagehide` | button usable, original label, "Stopped when you left", view hidden and empty | pass | fail | pass |
| Release before return, then `pageshow` | no data request; not ready or loading; button usable | pass | **fail** (data fetched, panel "Loaded") | **fail** |
| `pageshow`, then release | the same | pass | **fail** | **fail** |
| Fresh click (both orders) | ready, exactly one data request | pass | fail (button hidden; panel already open) | fail |

The old-fault result is the same as GPT's reproduction: a data request after leave, state ready, Open hidden, and the status "Loaded: four hours …".

## 3. Small corrections

- **C1, in the module's text:**
  - **Caveat:** "there is no dark-radiation correction for proton contamination during solar energetic particle events." REGISTER now uses the same words; Sources already did.
  - **Pre-2017:** "XRS-A (0.05–0.4 nm) is not comparable to pre-2017 GOES values without adjustment (GOES-R XRS-A reads about 1.41 times GOES-15’s); NOAA reports no such discrepancy for XRS-B." The assessment's §8.5 shorthand now says XRS-A.
  - **Cross-check card:** "minute by minute, GOES-18’s XRS-B is 0.974–0.998 times GOES-19’s (median 0.988), so the two differ by up to about 2.6 %, with the same peak minute", followed by the line that it is a consistency check, not absolute accuracy.
  - The suite asserts all three.
- **P1, the Animals RC pin step, is removed** from the preview record (§6, §8), marked "corrected in r1". `animals-tab-ui` is still not run here, because `globe.gl` is missing from this workspace. Its historical Signals pins are expected to mismatch this branch: a disclosed carried condition, not an RC prerequisite.
- **E1:** the preview had **21 page mutations plus 2 builder controls**, not 23 page breaks; the preview record is corrected. The `nine-markers` run detected the fault with real assertions before a later harness error; it is not described as a clean completed run.
- **E2:** filed (§1).

## 4. Checks run for r1 (focused; unrelated evidence reused from the preview)

| Check | Result |
|---|---|
| `signals-solar-ui` (now with test 16) | see §5 |
| Page mutations: the preview's 21 module mutations + 2 new loader mutations | see §5 |
| Builder `--check` with the module block | 2 files byte-identical (data and module block unchanged) |
| `test_build_solar.py` | 32/32 |
| SRI check, section 10 | OK, key `202612031200` |
| `signals-ui`, `signals-seismic-targeted` (they serve `signals.html`, whose loader block changed) | see §5 |

The other preview evidence (section 4–6 suites, `signals-nav`, screenshots) is reused. Those paths are unchanged apart from the section 10 loader and the text above.

## 5. Results

All logs are in `reviews/evidence/2026-12-03-signals-solar-ui-preview-r1/`.

| Check | Result |
|---|---|
| `signals-solar-ui` | **76/76** (63 from the preview, plus test 16's 10 assertions and 3 new wording assertions) |
| Page mutations | **23/23 fail the suite**: the preview's 21 module mutations and the 2 new loader mutations. `nine-markers` is detected by 20 assertions, then stops with a harness error, as before; it is not a clean completed run. |
| Builder controls (`BREAK=sig4`, `class-from-rounded`) | unchanged, and not re-run: builder and data are unchanged, and `--check` is byte-identical |
| `signals-ui` | **66/66** |
| `signals-seismic-targeted` | **53/53** |
| Builder `--check`; `test_build_solar` | OK; **32/32** |

**Totals now:** 23 page mutations plus 2 builder controls, 25 deliberate faults in all.

**Final bytes:**

| File | Bytes | gzip | sha256 |
|---|---|---|---|
| `signals-solar.js` | 24,991 | 9,945 | `694c2e7062aa71e57a76805b78762cdb639e634996b215b068c29495ac6e6604` |
| `goes18-xrs-20251111T0800-240m-R1.json` | 16,255 | 4,358 | `119e0586557610016713a3cae954c35ce625b41e502a9bb966dfc25270cd35ca` (unchanged) |
| First open (module + data, 2 requests) | 41,246 | | |

**Not done (unchanged from the preview):**
- no real bfcache, Safari/iOS or screen-reader run;
- `animals-tab-ui` not run (`globe.gl` missing here);
- no whole-site sweep.
