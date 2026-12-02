# SIGNALS section 5 (Animal calls): branch preview r1, for GPT recheck

2 Dec 2026 · Claude · branch `signals-animals-ui` (previous freeze `cae6ab5`; main `aae04b0`, unmoved) · **page only; not merged, not deployed; no hub change; no additional science acquisition.**
Times are UTC unless marked SAST.

**Input:** GPT's independent preview review, **REVISE** (R1–R4 plus wording and evidence corrections). It is filed unchanged as `reviews/2026-12-02-signals-animals-ui-preview-review-gpt.md`, with sha256 `15aa2d050886da14c5e6ba8783521f5607eaa4cd7944cd596d4b629401af02fe`, equal to the Mac copy. Chad relayed it with his REVISE. This r1 answers only that review; everything else in `2026-12-02-signals-animals-ui-preview.md` still stands except where stated here.

**P1 and P2 status:** GPT recommends yes to P1 (4 kHz playback) once R1 is fixed, and yes to P2 with a cap of 55,000 B. **Both decisions are Chad's. Neither is assumed.** This r1 is built so that both are satisfiable: R1 is fixed, and the module is 54,829 B.

## 0. Bottom line

| GPT finding | Fixed by | Proof |
|---|---|---|
| R1. The 4 kHz conversion adds +6.02 dB | `up2()` passes the gated filter unscaled. `resample_poly` applies the ×2 interpolation gain itself. Both blue whale playback files were rebuilt. | End-to-end gates in the builder: tones 20–900 Hz within ±0.0002 dB (gate ±0.01, edges excluded); images above 1 kHz ≤ −90.4 dB (gate −80); real material: served FLAC against NOAA's file −0.00004 dB (original) and 0.0000 dB (6×) RMS (gate ±0.05). Break: the preview's doubled gain is refused (builder tests 18, 19). An independent decode in test 21. |
| R2. Newly loaded 6× ignores the volume control | Each audio element takes the slider's value when it is created, and every variant switch re-applies it. | Tests 20a–20c on actual `audio.volume`: 0.15 before and while 6× loads with a 2 s delay; both elements at 0.15 when it arrives; 0.4 after switching both ways. Break `no-volume-inherit` fails 20b. |
| R3. A delayed 6× load overrides a newer Original choice; a recording switch leaves its download running | The 6× load is owned by `S.x6job` (AbortController, timer, cancelled flag). Original, a recording switch, page exit and retire all cancel it. It selects itself only if the 6× radio is still the choice. Audio preparation honours an abort signal, so its wait and timer end at once. A rejected `play()` from an earlier recording or variant writes nothing. | 20d: 6× then Original while pending → Original stays (radio, variant, clock "0:00.0 / 1:00.0", message, one 60 s element). 20e: the request is aborted, one object URL is alive, and there are no page errors. 20f: re-choosing 6× loads it and selects it. 20g: switching recording while pending → the 6× request is aborted, and B shows only its own audio and message. 20h: a late play() rejection from C does not reach D. Breaks `x6-no-cancel` (fails 20e and 20g), `x6-stale-select` (the preview's behaviour; fails 20d and 20e) and `play-reject-unguarded` (fails 20h). |
| R4. "Loudest cell" chosen by clipped, quantized code | The builder chooses each second's winner by **unquantized** PSD (before the 0.5 dB steps and the −40 dB cap) and pins `[row, code, column]`. The browser checks the pin against the verified grid: the column is in that second, the code matches, and no cell there shows a higher code. The table caption says the winner is chosen before rounding and capping, so "above −40 dB" can be the loudest. | Builder test 22 (two unequal above-scale cells), test 23 (a finite quantization tie), and test 24 (GPT's midshipman reproduction: s2 −39.07 dB at 96.680–102.539 Hz; s4 −36.35 dB at 196.289–202.148 Hz). UI 0b and 0g, where 0g also shows the old by-code rule picks other rows. UI 11: a pinned summary moved to another row is refused. Break `summary-unchecked` fails that case. |

- **Tests on the frozen bytes:**
  - `signals-animals-ui` **108 passed, 0 failed**, with all **23 deliberate breaks caught**.
  - `test_build_animals.py` **25/0**; builder `--check` OK.
  - Regressions: `signals-sound-ui`, `signals-ui` and `signals-nav` (§3).
- **Listening:** not yet. GPT advises listening after the gain and volume fixes, which are now done. A listening check supplements the numbers; it does not validate identification or calibration.

## 1. Wording and evidence corrections (GPT's list)

| Item | Now |
|---|---|
| "NOAA adjusted the clip loudness" | "these are NOAA's processed clip levels (three clips peak at almost exactly −10 dBFS, consistent with normalisation; NOAA's processing is not documented)". Test 2d also rejects the old phrase. |
| 6× loudness | "about 21 dB by an RMS estimate, not a known NOAA setting". The builder now computes the estimate with the assessment rev 2 definition (mean-removed RMS against the original resampled by 1/6) and refuses unless it equals the assessed 21.45 dB. It is no longer hard-coded. |
| "Browsers do not play 2,000" | "the Chromium browser we tested refused audio at 2,000 samples/s (other browsers not checked)". `SOURCE.json` names Playwright Chromium and says other engines are not verified. |
| "Adding nothing above 1,000 Hz" | "keeps the clip flat to 950 Hz and softens 950–1,000 Hz (−6 dB at 975 Hz); the copies it creates above 1,000 Hz are suppressed (at least 89 dB by design; 90 dB or more measured on test tones). The playback level matches NOAA's clip; the samples are a filtered derivative, not NOAA's own." Test 2c requires this and rejects the old phrase. |
| Shell costs | "2 files, 0.13–0.44 MB; the first choice also loads this section's code, 0.05 MB." The 6× option's size comes from the data (30 KB), not hand-typed text. |
| `stale-adopt` | Unchanged and described precisely: it is caught at 10b (request abort); its adoption assertions (10a, 10d) keep passing under that mutation, because a separate guard stops stale continuations. It is not evidence that those assertions detect stale adoption independently. The new 6× breaks each fail their intended assertions (§0). |
| `--check` and SOURCE.json environment | `SOURCE.json` records software versions, so in another environment `--check` will differ in that file alone. Byte identity is claimed for the nine FLAC/PNG files and the module data block across environments, and for `SOURCE.json` only in the environment of `python-env.txt`. GPT's reproduction confirmed this for the previous freeze. |

## 2. Bytes and requests (1 KB = 1000 B; measured)

| | Requests | Bytes (r1) | Previous freeze |
|---|---|---|---|
| `signals.html` | 0 extra | +3,195 (13,175 → 16,370); shared CSS +0 | +3,145 |
| Module (first choice) | 1 | **54,829** (data block 12,784 B; the cap GPT suggests is 55,000) | 52,533 |
| A blue whale | 2 | 121,976 + 41,787 = 163,763 | 184,009 |
| A, NOAA's 6× (only when chosen) | +1 | 30,241 | 34,210 |
| B humpback | 2 | 437,392 (first choice 492,221, the largest) | 437,392 |
| C midshipman | 2 | 133,308 | 133,308 |
| D dolphins | 2 | 376,409 | 376,409 |
| **All four + 6× + module** | **10** | **1,195,942** | 1,217,861 |
| `SOURCE.json` (never fetched) | — | 19,130 (now holds the per-second winners with their levels, and the end-to-end gate results) | 12,861 |

The blue whale files are smaller because the corrected, 6 dB quieter PCM compresses better. The FLAC and grid budgets in the builder are unchanged.

**The module sits 171 B under the 55,000 B cap.** The fixes added about 2.3 KB. I trimmed comments only (no text, checks or failure handling) to stay under. Any later fix that adds code will need either a trim or Chad's decision on the cap.

## 3. Tests (logs in `reviews/evidence/2026-12-02-signals-animals-ui-preview-r1/`)

- Screenshots: `calls-*-open-{1280,390}.png` (as in the preview; A at 1280 px in 6× mode). The default selection is now each recording's pinned winner for its middle second.
- `signals-animals-ui.test.cjs`: 108/0 (98 → 108: 0g, the summary-tamper case in 11, and 20a–20h; 0b, 2c, 2d and 2f were changed for the pinned winners and the new wording).
- **Breaks: 23/23 caught** (`break-*.log`). The 18 earlier breaks still apply unchanged. The 5 new ones and the assertions they fail:
  - `no-volume-inherit` → 20b
  - `x6-no-cancel` → 20e, 20g
  - `x6-stale-select` → 20d, 20e
  - `play-reject-unguarded` → 20h
  - `summary-unchecked` → 11 (summary moved)
- `no-volume-inherit` removes both places that apply the volume, at creation and at a switch. Each alone is masked by the other in the tested orderings, so the two together are the protection being tested.
- `test_build_animals.py`: 25/0 (17 → 25: tests 18–25 above).
- Builder `--check`: OK.
- SRI: `animals_sri --check` OK (key `202612021300`); `sound_sri --check` OK.
- Regressions:
  - `signals-sound-ui`: 86/0
  - `signals-ui`: 66/0
  - `signals-nav`: 3,886/0
- Not run: the Animals suite (pin move is RC work, as before).

## 4. Not verified

- Browsers other than Chromium; real phones; Safari/iOS audio unlock; screen readers; hardware audio timing.
- **Listening by a person** (offered to Chad now that R1 and R2 are fixed).
- Bytes are as served by a local static server without compression.

## 5. Reproduce

As in the preview record §10, at the r1 freeze. The new breaks are run with `BREAK=no-volume-inherit|x6-no-cancel|x6-stale-select|play-reject-unguarded|summary-unchecked`.

## 6. Next

GPT rechecks this r1 and returns PASS or REVISE. Chad decides P1 and P2, and may do the optional listening check. Release-candidate work (Sources, REGISTER, the Animals pin move, the manifest and live verifier, and the affected sweep) waits for the recheck and Chad's go. No merge or deployment without his own Approve line naming the exact candidate commit.
