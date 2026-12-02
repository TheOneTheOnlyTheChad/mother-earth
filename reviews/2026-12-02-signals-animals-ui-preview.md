# SIGNALS section 5 (Animal calls): branch preview for GPT review

2 Dec 2026 · Claude · branch `signals-animals-ui` (from main `aae04b0`) · **page only; not merged, not deployed; no hub change; no additional science acquisition.**
Times are UTC unless marked SAST.

**Chad's go (2 Dec 2026, his own line):** "Go: build the SIGNALS section 5 branch preview per assessment rev 2, adopting GPT's D1–D9 recommendations and recheck build notes. Include all four recordings, relative levels only, original plus NOAA's 6× blue-whale version, the specified 8 kHz humpback derivative, no detection overlays, and a separate lazy module. Preserve section 4 and enforce one player across both sections. Branch from fresh main; return the frozen preview for GPT review. No merge, deployment, hub change or additional science acquisition."

**Inputs:**
- assessment `docs/concepts/SIGNALS-SECTION5-ASSESSMENT-AND-PROPOSAL.md` rev 2;
- GPT's rev 2 recheck, PASS with three build notes, filed unchanged as `reviews/2026-12-02-signals-section5-assessment-rev2-recheck-gpt.md` (sha256 `33e3dec5ecce30de989fcec8869a5c5eb600c11f848c49665caa74252e83bf71`, equal to the Mac copy);
- the 29 retained NOAA objects and the retained PAD policy (`_source-data/signals-animals/`, `_source-data/signals-sound/`), all pinned.

## 0. Bottom line

- **Built:**
  - Section 5 on `signals.html`: four NOAA SanctSound recordings (blue whale, humpback song, plainfin midshipman chorus, dolphins with species not identified), each opened on demand.
  - A spectrogram on one shared 10 Hz–24 kHz log axis, with honest cells, band states and quality indicators.
  - Relative levels only, a cell readout at real resolution, a per-second summary table, and one player with NOAA's 6× blue whale version.
  - A separate lazy module `signals-animals.js`. Section 4's code, the shared CSS and every other page are unchanged.
- **Tests:**
  - `signals-animals-ui` **98 passed, 0 failed**, and **all 18 deliberate breaks are caught**.
  - `test_build_animals.py` 17/0; builder `--check` byte-identical.
  - Regression: `signals-sound-ui` 86/0, `signals-ui` 66/0, `signals-nav` 3,886/0. The two catalogue checks were maintained in place (§7).
- **Two changes need Chad's decision** (both measured in this preview; details §3):
  - **P1. Blue whale playback at 4,000 samples/s.**
    - Measured: Chromium refuses audio at 2,000 samples/s (FLAC, WAV and Web Audio all fail; 3,000 and above play).
    - So the blue whale and NOAA's 6× file are doubled to 4,000 samples/s for playback only. A gated filter is flat to 950 Hz and reaches −89.7 dB or lower from 1,000 Hz, so no content is added above 1 kHz.
    - The spectrogram is still computed from NOAA's own 2,000 samples/s.
    - Cost: +36,735 B (blue whale) and +9,021 B (6×).
  - **P2. Module 52,533 B** against the assessment's 30,000 B estimate. That includes the 12,336 B data block, four recordings' text and the injected styles.
- **Not verified here:**
  - Browsers other than Chromium; real phones; Safari/iOS audio unlock; screen readers; hardware audio timing.
  - Listening by a person.
  - The Animals suite (its pin move is release-candidate work, as for section 4).

## 1. GPT's recheck build notes

| Note | Done |
|---|---|
| 1. Include exactly 4,000 Hz in the stopband gate; describe −61.7 dB as the sampled-grid result | The builder's gate sweeps 0–3,400 Hz (20,001 points) and 4,000–24,000 Hz (200,001 points), both including the exact boundary. Measured: **gain at 4,000 Hz −61.273 dB**, maximum over the dense stopband −61.273 dB, passband ripple 0.00042 dB; the gate is ≤ −60 dB. `SOURCE.json` › `filter.measured`. |
| 2. 2 kHz playback unverified until preview; report the actual browser result; disclose any compatibility resampling and its costs before a budget is accepted | **Result (Chromium 158, headless, 2 Dec):** `<audio>` FLAC and WAV at 2,000 samples/s fail with "DEMUXER_ERROR_NO_SUPPORTED_STREAMS"; Web Audio `decodeAudioData` fails for both; 3,000, 4,000 and 8,000 samples/s play. **P1** (§3) is the disclosed resampling and its cost, **pending Chad's acceptance**. |
| 3. One pixel rule with an honest pointer readout; complete byte accounting; hash failure separate from decode failure; one deadline across module and preparation; stale completions never revive | **Pixel rule:** each device pixel shows the highest code among the cells that overlap it (one rule, implemented in `drawGrid`). The pointer readout gives the one cell containing the pointer, with its real bounds and bin count, and says "this screen pixel covers N cells and shows the highest" when N > 1 (tests 5a, 5b, 2i, 8a0). **Bytes:** §4. **Failures:** a fingerprint failure shows nothing (11); verified audio that cannot decode or play keeps the verified picture (12a, 12b). **Deadline:** 20 s from the click, through module load and preparation to commit (13a, 11c). **Stale completions:** §6, tests 10a–10d and 13b. |

## 2. What was built (files)

**New:**
- `signals-animals.js`: the lazy module, SRI-pinned, key `202612020600`, `sha384-tUAUFoml…wJDse`.
- `assets/signals/animals/`, ten files from `build_animals.py`:

| File | Bytes | sha256 |
|---|---|---|
| `sa-a-bluewhale-mb01-20181123T203257Z-60s-play4k-R1.flac` | 142,222 | `40fba212…c114` |
| `sa-a6-bluewhale-mb01-20181123T203257Z-noaa6x-play4k-R1.flac` | 34,210 | `4d87b69e…ebee7` |
| `sa-b-humpback-ci02-20200225T123154Z-35s-8k-R1.flac` | 383,639 | `6c2cd4f9…dc05` |
| `sa-c-midshipman-ci01-20200607T041302Z-5s-R1.flac` | 121,262 | `dcb66d4c…f20c` |
| `sa-d-dolphins-ci01-20190904T064203Z-5s-R1.flac` | 327,791 | `14663e4b…4ddb` |
| `sa-a-bluewhale-mb01-20181123T203257Z-grid-R1.png` | 41,787 | `d99a257a…a1f7` (equal to the assessment's evidence) |
| `sa-b-humpback-ci02-20200225T123154Z-grid-R1.png` | 53,753 | `fd7e79b8…3a2b` (computed from the served 16-bit derivative; the assessment computed it from the float derivative, 53,759 B) |
| `sa-c-midshipman-ci01-20200607T041302Z-grid-R1.png` | 12,046 | `b2c553ce…0de6` |
| `sa-d-dolphins-ci01-20190904T064203Z-grid-R1.png` | 48,618 | `47bd1a13…e62b` |
| `SOURCE.json` (record; never fetched by the page) | 12,861 | `eab1739b…3f77` |

- **Tools and tests:**
  - `phase1/signals/build_animals.py`: the strict builder. It reuses the check script's pins and metadata assertions and asserts the corroboration windows. It enforces both filters' gates, byte gates and code rules, plus a lossless FLAC round trip. `--check` covers byte identity of the assets and the module's data block.
  - `phase1/signals/test_build_animals.py` (17 checks); `phase1/signals/animals_sri.mjs`; `phase1/signals-animals-ui.test.cjs` (98 checks, 18 breaks).
- **Records:** this file; `reviews/evidence/2026-12-02-signals-animals-ui-preview/` (logs and screenshots).

**Changed:**
- `signals.html`: catalogue item 5 is live (`#calls`), plus the section 5 shell (four choices, status, view, credit) and a pinned loader. +3,145 B.
- `phase1/signals-ui.test.cjs` 1e and `phase1/signals-sound-ui.test.cjs` 1c: the catalogue now includes `#calls` (§7).

**Unchanged:** `signals-sound.js` (section 4; SRI check still OK), `signals.js`, `signals.css`, `style.css`, `sources.html`, all other pages, the hub.

**Not in this preview (release-candidate work):**
- `sources.html#signals-animals` (the shell already links it);
- the REGISTER entry;
- the Animals suite pin move;
- the served-file manifest and pinned live verifier;
- the final affected validation.

## 3. Decisions for Chad from the preview

**P1. Blue whale playback at 4,000 samples/s (playback only).**
- **Problem:** NOAA's blue whale clip and its 6× file are 2,000 samples/s, and Chromium refuses that rate (§1 note 2).
- **Builder:** polyphase ×2 with `firwin(601, 975 Hz, fs 4000, Kaiser β 8.6)`, gated: ripple ≤ 0.001 dB over 0–900 Hz (measured 0.00018), ≤ −60 dB from 1,000 Hz (measured −89.737 dB maximum on a dense sweep; −107.9 dB at 1,000 Hz).
- **What changes:** content between 950 and 1,000 Hz is softened (−6 dB at 975 Hz). Nothing above 1,000 Hz is added. The spectrogram, readout and table still come from NOAA's 2,000 samples/s.
- **Disclosure:** the blue whale's "Clip" and "NOAA's 6× version" entries say so (test 2c).
- **Cost:** blue whale audio 142,222 B instead of 105,487 B (+36,735); 6× 34,210 B instead of 25,189 B (+9,021).
- **Alternative:** keep 2,000 samples/s, with the blue whale audio unavailable in Chromium (picture, readout and table only).

**P2. Module size 52,533 B** (assessment estimate 30,000 B; preview gate ≤ 55,000 B).
- Contents: 12,336 B of builder data (row tables, summaries, pins, bands); the four recordings' card and label text; injected styles (so no shared CSS changes); the loader, failure, one-player and 6× logic.
- It is loaded once, on the first choice.

## 4. Bytes and requests (1 KB = 1000 B; measured)

| | Requests | Bytes |
|---|---|---|
| `signals.html` (initial page) | 0 extra | +3,145 (13,175 → 16,320); shared CSS +0 |
| First choice: module | 1 | 52,533 (includes the 12,336 B data block, text and styles) |
| A blue whale | 2 | 142,222 + 41,787 = 184,009 (first choice 236,542) |
| A, NOAA's 6× (only when chosen) | +1 | 34,210 |
| B humpback | 2 | 383,639 + 53,753 = 437,392 (first choice 489,925) |
| C midshipman | 2 | 121,262 + 12,046 = 133,308 (first choice 185,841) |
| D dolphins | 2 | 327,791 + 48,618 = 376,409 (first choice 428,942) |
| **All four + 6× + module** | **10** | **1,217,861** |
| `SOURCE.json` | never fetched | 12,861 |
| Third-party requests | 0 | — (test 7f) |

Against rev 2: 1,149,578 B was estimated with a 30,000 B module. The difference is P1 (+45,756 B) and P2 (+22,533 B), with the humpback grid 6 B smaller.

## 5. Display (as implemented; assessment rev 2 §7)

- **Cells:** real STFT cells only. Rows are whole-bin unions with max-pooling; the uncovered time and frequency edges are drawn as "no cell" stripes.
- **Band states:** distinct hatches for "not in NOAA's clip" (A above 1 kHz) and "removed by Mother Earth's resampling" (B above 4 kHz). B's 3.6–4 kHz band carries a "softened by Mother Earth's filter" overlay. Quality bars sit beside the axis: below 20 Hz "not stated by NOAA"; A 20–50 Hz "Compromised".
- **Codes:** 1 below, 2–162 valid (−120 to −40 dB, 0.5 dB steps), 255 above. 0 and 163–254 are refused, both in the builder and in the page.
- **Readout:** the cell interval in clip time and nominal UTC, the row range in Hz and its bin count, and the relative level. Pooled pixels are stated. In 6× mode it adds the played frequency and time (nominal), or "not in NOAA's 6× version" above about 167 Hz.
- **Not drawn:** no detection marks, no species claims beyond NOAA's labels, no location pins.

## 6. Loading, failures and playback (as implemented)

- **Deadline:** one generation per choice, one 20 s deadline from the click through module load (loader) and preparation to commit (module).
  - A second choice while the module is still loading updates the wanted recording and its click time, and fetches nothing twice.
  - Switching recordings aborts the previous fetches, revokes object URLs and releases audio.
- **Fingerprints:** a fingerprint mismatch (audio, grid or decoded codes), undeclared codes, a summary mismatch, an HTTP failure or the deadline give a terminal failure: nothing shown, nothing kept, choose again to retry.
- **Audio that fails after verification:** verified audio that will not decode, play or become ready in time keeps the verified picture, readout and table ("Audio unavailable…").
- **Stale completions:**
  - Retired generations are ignored at every await (`alive`, `gate`), their audio is released in `prepareAudio`, and `fail()` ignores stale generations.
  - The `stale-adopt` break (generation check and abort both removed) is caught by 10b (requests not aborted). The adoption checks 10a and 10d still pass under that break, because a second guard stops the stale continuation (its summary check runs against the current recording). This layering is recorded, not hidden.
- **One player across sections 4 and 5:** section 5 pauses any other `<audio>` before it plays, and a capture-phase `play` listener pauses section 5 when section 4 starts. Section 4's own `pause` listener stops its loop (14a, 14b). `signals-sound.js` is untouched.
- **Leaving the page:** a hidden page pauses with no auto-resume (15a, 15b); `pagehide` releases everything (9a); Back shows nothing loaded or playing (16a, 16b).

## 7. Tests (logs in `reviews/evidence/2026-12-02-signals-animals-ui-preview/`)

- **`signals-animals-ui.test.cjs`: 98 passed, 0 failed.**
  - **Expectations** are recomputed in Node from the committed assets: pngjs decodes each grid; the row rule comes from `SOURCE.json`'s STFT parameters; the pooled pixel code, colour ramp and summaries are recomputed.
  - **Coverage:**
    - builder data equal to the independent recomputation;
    - nothing loaded before a choice;
    - exact requests per choice;
    - card and limits wording;
    - the pixel rule on 120 + 3 × 80 sampled pixels;
    - band hatches and no-cell edges;
    - keyboard and pointer readouts at real bounds, with the pooled count;
    - real playback with the cursor at `currentTime`;
    - NOAA's 6× (one extra request; cursor at played × 6; readout mapping; seek ÷ 6);
    - B, C and D in the same page;
    - rapid switching;
    - eleven failure cases (module 404 and integrity; HTTP; fingerprints; pinned-but-bad grids: not a PNG, wrong size, other codes, code 200, code 0);
    - failure after preparation;
    - audio-only failures;
    - deadline through module load;
    - one player across sections;
    - hidden page; Back;
    - no canvas (text-only);
    - 390 and 320 px;
    - byte gates.
- **Breaks (18), each applied and failing the suite:**
  - eager-load, no-hash, allow-unused-code, fill-time, fake-row, no-band-states, removed-as-unrecorded;
  - stale-adopt (10b only; see §6), no-abort, no-revoke;
  - no-hidden-pause, no-leave-reset, two-players, x6-unmapped;
  - readout-overprecise, no-text-fallback, partial-panel, budget-over.
- **Builder:** `test_build_animals.py` 17/0, covering:
  - pins; the metadata, corroboration and position assertions;
  - the stopband, playback-upsampling and byte gates;
  - `--check` noticing an edited data block;
  - no contact fields in `SOURCE.json`.
  
  `build_animals.py --check`: CHECK OK.
- **Regression:**
  - `signals-sound-ui` 86/0, `signals-ui` 66/0, `signals-nav` 3,886/0; `sound_sri --check` OK (section 4 key unchanged).
  - The two catalogue checks (`signals-ui` 1e, `signals-sound-ui` 1c) asserted that only sections 3 and 4 were live. They now include `#calls`, edited in place with a dated note, as the section 4 preview did for 1e. Nothing else in those suites changed.
- **Not run:** the Animals suite (pins `SD_*` → a new pair at the RC, as for section 4); the baseline lanes in handover §8 (unaffected files).

## 8. Screenshots (real fonts: Barlow Condensed and IBM Plex Mono from @fontsource, served locally)

`reviews/evidence/2026-12-02-signals-animals-ui-preview/`: `calls-before-open-{1280,390}.png` and `calls-{A,B,C,D}-open-{1280,390}.png`. The A screenshot at 1280 px is in 6× mode, with a cell selected at 45 s, 42.5 Hz.

## 9. Not verified

- A second browser engine; real phones; Safari/iOS audio unlock; screen readers; hardware audio timing.
- Bytes are as served by a local static server without compression.
- **No person has listened yet.** Chad's listening check of the four recordings and the 6× version is a preview question.

## 10. Reproduce

```
git checkout <frozen commit>
python3 -m http.server 8899 --bind 127.0.0.1 &
export NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules    # playwright; pngjs, @fontsource/*
node phase1/signals-animals-ui.test.cjs            # BREAK=<name> for each break
node phase1/signals-sound-ui.test.cjs; node phase1/signals-ui.test.cjs; node phase1/signals-nav.test.cjs
node phase1/signals/animals_sri.mjs --check; node phase1/signals/sound_sri.mjs --check
python3 phase1/signals/build_animals.py <_source-data/signals-animals/> <_source-data/signals-sound/> --check
SIGNALS_ANIMALS_SRC=… SIGNALS_SOUND_SRC=… python3 phase1/signals/test_build_animals.py
```

Python environment: `python-env.txt`. FLAC and PNG byte identity is claimed in that environment only.

## 11. Next

1. GPT reviews this frozen preview.
2. Chad decides P1 and P2, and listens if he wishes.
3. Release-candidate work (§2) follows on his go.
4. Production needs his own Approve line naming the exact candidate commit.
