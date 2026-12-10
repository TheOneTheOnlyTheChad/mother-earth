# SIGNALS C8 — branch preview record (`signals-c8-ui`), for GPT's preview review

10 Dec 2026 · Claude · times SAST. **Preview only: no merge, no REGISTER filing, no deployment.** Production still needs Chad's own "Approve: …" line on a later release candidate.

## 1. Authority, identity and scope
- **Chad's go (10 Dec):** "Go for the bounded C8 branch preview under rev 2 and my agreed D1–D11. Carry the recheck's preview clarifications, including partly checked frequency rows. File GPT's recheck and evidence unchanged from the shared folder. Build, run the focused checks and deliberate-break controls, measure against the agreed caps, then return the preview for GPT review. No merge, REGISTER filing or deployment yet."
- **GPT's rev 2 recheck: PASS.** Filed unchanged; both equal GPT's originals in `~/Documents/ChatGPT/Mother Earth/`:
  - `reviews/2026-12-10-signals-c8-rev2-recheck-gpt.md` (5,270 B, sha256 `fce345cba4d42b04a8171990677d43e548f80ea45ac256c380945796b40638ca`);
  - `reviews/evidence/2026-12-10-signals-c8-rev2-recheck-gpt/SIGNALS-C8-REV2-RECHECK-EVIDENCE-2026-12-10.zip` (7,999 B, sha256 `1e916a714a0ba3e231876fc58ca588c18bb0523a227ae5b2b88bc47ab7613069`).
- **Branch:** `signals-c8-ui`, from the assessment head `0d319d3aa2392b42b67d6c1fbab4793e49277ed2`. Main `be0638800311fbf7b2ae6178c4caf2913a0878f4` is the HTML comparison base (D9); the assessment branch adds no served file.
- **Contract:** `docs/concepts/SIGNALS-C8-SOUNDSCAPE-CONTEXT-ASSESSMENT.md` rev 2 §5, §6 and §9; D1–D11 as recommended by GPT, with which Chad stated agreement; GPT's recheck clarifications.
- **Evidence attribution:** every result below was produced by **Claude**, **fresh**, in the cloud workspace (Chromium via Playwright, Python 3.13.18, Node 22) on the committed preview head, against the private inputs staged from the Mac (never committed). Exceptions: the shared suites' figures before the final CSS edit were superseded by the reruns in §6, and the break-control timing is noted in §6.3.

## 2. What is built
| Path | Role | Bytes | sha256 |
|---|---|---|---|
| `signals-soundscape.js` | lazy, SRI-pinned day-view module (D1); builder data block embedded | 14,931 | `5857fc5e7b15f11cc8e0e6b642efb0f28d814a7188f482a3bd2f93a43d65de99` |
| `assets/signals/soundscape/nrs11-20201115-hmd-day-r160.bin` | 1,440 × 160 uint8 codes, minute-major (D2, D3, R1 codec) | 230,400 | `e2884454db4edee2f646e58df4a0260c3847b61c15e7b791692e83c0ec88b426` (= assessment rev 2) |
| `assets/signals/soundscape/nrs11-20201115-hmd-clip-vs-day.json` | clip minute (NOAA tenths) and P5/P50/P95 at 1,088 bands (D6) | 17,723 | `f9b7c7c556c6c29ba2a0f904fe4c0d4f9d2e5e978c55abab434f28ef37a5d3d0` |
| `assets/signals/soundscape/SOURCE.json` | build record (never fetched by the page) | 2,276 | `35a12a162cc6364baec8c0354762ae6ea290e66000e762cfa4336dc976f54107` |
| `signals.html` | §4 view switch, static day-view text, CSS, loader | 125,646 | `d6956dbbf615446e219b42b456f78821a0ea0cd245eb3379fc3172cc6917c5ea` |
| `phase1/signals/build_soundscape.py` | builder (standard library; `--check` mode) | — | `691f1bfb…9439` |
| `phase1/signals/test_build_soundscape.py` | builder tests | — | `e6059a1c…7f18` |
| `phase1/signals-soundscape-ui.test.cjs` | focused UI tests and break controls | — | `90ddbd45…9ef` |
| `phase1/signals/soundscape_sri.mjs` | loader key and SRI stamp/check (key `202612101300`) | — | `19123d34…c9ff` |

**Released files unchanged:** `signals-sound.js`, the FLAC, the PNG and the section 4 `SOURCE.json` are byte-identical to the base (UI test 0i). The section 4 load block and all 15 inline loaders of the base page are byte-identical (0g, 0h).

**Builder:** run twice and in `--check` mode, it reproduces every output byte for byte. The grid sha256 equals the assessment's independent evidence value. Row classes: **113 checked, 1 partly checked, 46 not checked**.

## 3. How the preview carries rev 2, D1–D11 and the recheck
- **Partly checked rows (recheck clarification):** a row's status comes from the source columns it overlaps, never from its centre:
  - all overlapped columns labelled 10–435 Hz (including the k = 2,639 band printed "435") → checked;
  - none of them → not checked;
  - a mix → **partly checked**.
  - The one mixed row (row 113, which straddles 435.51 Hz) reads "partly checked: this row mixes bands inside and above 10–435 Hz".
  - The checked-column scope around the band labelled 435 is written into `SOURCE.json`'s rules.
- **R1 codec:** strict range tests, then round half up. Codes 1–161 decode to 40 + 0.5·(code−1); 0 and 255 are below/above. The module rejects **exactly** the 93 bytes 162–254; the UI test runs the module's own check on all 256 values.
- **R2 edges:** the reference definition is applied (unrounded k; 434 ends at 434.51 Hz; 435 = k 2,639), with the flat-within-band assumption stated on the page.
- **D4:** the colours are section 4's: the test recomputes every pixel from section 4's own hex ramp read out of `signals-sound.js`.
- **D5:**
  - the keyboard steps a minute, ten minutes (Shift), an hour (Page Up/Down) and a row; Home and End go to the first and last minute, stopping at the edges;
  - visible stepping buttons (all ≥ 44 × 44 px) plus "Jump to the recording's minute" and "Hear this minute";
  - an always-visible readout that names the row averaging, the 0.5 dB rounding and the ±0.25 dB (separate from measurement and calibration uncertainty), the checked status, NOAA's unlabelled per-minute column, and NOAA's printed 03:15:06 for that minute.
- **Peak per pixel:** a narrow-screen pixel shows the loudest minute it covers (above-120 is the loudest state, below-40 the quietest). This is disclosed in the caption. The canvas is computed pixel by pixel with smoothing off; the clip outline and the selection marker are overlays, not canvas pixels.
- **D6:** the spectrum shows NOAA's exact 12:06 values against P5–P95 (shaded) and P50 (dashed), labelled as Mother Earth's central 90 % of this day's minute values, not an uncertainty or a typical day. It has the 10–435 Hz bracket and no selected-minute line.
- **D7:** no broadband strip. **D8:** wording as agreed. **D10:** Sources and REGISTER untouched until the RC; the overview is unchanged.
- **C3 lessons carried:**
  - attempt tokens, so switching, `pagehide`, leaving the section and hiding the page mid-load each release the attempt, and late data draws nothing;
  - the 15 s deadline runs through headers, body, validation and the first usable display;
  - redraw and readout exceptions withdraw the plot and readout;
  - no redraw while hidden, with one deferred redraw on return;
  - no transitions or animations.

## 4. Implementation findings and deviations (for GPT's judgement)
1. **Stopping the recording uses the player's own Stop, not a bare `pause()`.** The assessment proposed pausing through `window.__sgSoundState.audio`. Two facts changed that:
   - that property is a status string, not the element;
   - a bare `pause()` leaves the released player's message reading "Playing: …", because its `pause` listener stops the cursor but doesn't update the text.

   The loader therefore finds the playing `<audio>` in `#sd-view` and presses the recording's own **Stop** button (falling back to `pause()` if Stop is unavailable). The player then shows "Stopped." and rewinds, exactly as when the visitor presses Stop. No released byte changes. Test 5a proves it, and the `no-stop-recording` control bites.
2. **The recording block is hidden by zero height, `visibility: hidden` and `inert`, not by `hidden` (display: none).** With `display: none`, the released `signals-sound.js` ResizeObserver redraws at zero height, its `drawGrid` throws, and the module fails and clears the loaded recording. This is a latent fragility in the released module (the released page never hides it).
   - The class `sx-off` keeps the recording's layout, so it survives the round trip ready and intact (test 5c).
   - The `rec-display-none` control, which restores `hidden`, makes the suite fail.
   - No released byte changes. The fragility itself is recorded here as a finding, not fixed.
3. **Two explanatory paragraphs moved from the module into the page's static caption** (the peak-per-pixel note and the spectrum legend), to bring the module under its cap. They read beside the picture, as the assessment asked, and stay visible if the module fails.
4. **"Hear this minute"** only switches to the recording view; it never plays (test 5b; `hear-plays` control).
5. **Evidence-label nit (GPT recheck):** `analyse_c8.py`'s `rows.timestamp_format` still says seconds are always 00. It isn't edited in this preview, so the assessment pins are unchanged. The builder and the page carry 03:15:06 correctly.

## 5. Caps (D9; 1 KB = 1000 B; raw bytes)
| Resource | Measured | Cap | Result |
|---|---|---|---|
| module | 14,931 | 15,000 | within (69 B headroom) |
| day grid `.bin` | 230,400 | 230,400 | exact |
| clip-vs-day `.json` | 17,723 | 19,000 | within |
| first use (module + grid + JSON) | 263,054 | 265,000 | within |
| `signals.html` static growth vs `be06388` (121,071 B) | **4,575** | 4,000 | **over by 575 B — disclosed exception, Chad's decision** |
| released §4 files | 0 B change | 0 | byte-identical |

**The HTML growth:**
- **What it contains:** the view switch (about 280 B), the recording wrapper, the day block with status, Try again and view (about 330 B), the caption and four qualification items (about 1,300 B), the credit addition (about 85 B), the CSS (about 690 B, including the `sx-off` fix and the spectrum's legible minimum width) and the loader (about 1,750 B, modelled on C3's).
- **What was already cut:** three wording passes, keeping every qualification D8 requires.
- **Options for Chad:**
  - (a) set the C8 static-growth cap at **4,600 B** against `be06388` (as C3's cap was set at 4,500 B);
  - (b) keep 4,000 B and move two qualification items (band weighting; one day/redactions/unusable bands) to Sources §4 at RC, leaving short pointers.

  Claude recommends (a): the moved text would no longer sit beside the picture.
- **Compressed transfer** sizes are environment-specific and reported only at RC from live responses (rev 2 §6.3).

## 6. Tests (Claude, fresh, cloud workspace)
### 6.1 Builder
- `test_build_soundscape.py`: **33 passed, 0 failed**. It recomputes the edges, weights, codec (Decimal ROUND_HALF_UP), grid, row statuses, percentiles and short minutes independently.
- **Controls inside the suite, each biting:** a one-byte CSV change refused by the pin; the pandas-style "0.1" header refused; a NaN inside 10–2,000 Hz refused; rev 1 edges fail contiguity; 435-as-1 Hz fails the transition; the rev 1 codec fails 16 of 19 probes.
- **Builder mutations (each must make the suite fail): 7 of 7 bite.**
  - rev 1 codec → 3 failed;
  - rev 1 edges → 2;
  - band 434 ending at 434.5 → 2;
  - row status by centre → 1;
  - percentile off by one rank → 1;
  - NaN allowed → 1;
  - header check removed → 1.

  The builder is restored and `--check` is OK.

### 6.2 UI (`phase1/signals-soundscape-ui.test.cjs`)
- **At the agreed caps: 79 passed, 1 failed.** The single failure is 0f, the disclosed HTML growth.
- **With `CAP_HTML=4600`** (for measurement only): **80 passed, 0 failed**.
- **Covered:**
  - static pins, SRI and caps; released §4 files and all base loaders byte-identical;
  - the module's schema check on all 256 byte values;
  - nothing fetched before the day view is chosen; exactly module + grid + JSON on choosing; first use measured;
  - wording;
  - the clip marker at minute 726; the default readout; the spectrum's 1,088 points against NOAA's exact values and the bracket;
  - keyboard keys and edges; jump;
  - every canvas pixel against an independent peak-per-pixel rendering at 1200 px and at 390 px; deterministic redraw; smoothing off;
  - touch stepping reaching 00:00, 12:06, 23:59 and all 160 rows at 390 px; button sizes; no page overflow; tap selection;
  - constructed below/above codes; the partly checked, checked and not-checked rows; 03:15 with NOAA's printed 03:15:06 and 54;
  - the recording stopped by its own Stop on switching; "Hear this minute" plays nothing; the recording survives the round trip;
  - reduced motion; no redraw while hidden, one deferred redraw on return; hidden mid-load; switch, `pagehide` and leaving the section mid-load;
  - failures (each draws nothing and keeps the static explanation):
    - module 404 and module blocked;
    - grid 404;
    - one-bit alteration (integrity, no retry) and truncation;
    - invalid code 200 with a matching pin (schema);
    - headers arriving and then a stalled body (timeout; simulated by a `fetch` stream in the page);
    - first draw throws (withdrawn; Try again recovers);
    - redraw throws and readout throws (both withdrawn);
    - network failure then Try again;
    - the deadline crossed while drawing after validation (timeout, nothing revealed).

### 6.3 Deliberate-break controls (UI): 25 of 25 bite
Run with `CAP_HTML=4600`, so each failure comes from the break and not from the growth exception.
- **Module (17):** `no-hash`, `no-schema`, `invalid-code-accepted`, `codec-shift`, `last-not-loudest`, `partly-as-checked`, `readout-no-rounding`, `clip-marker-off`, `stale-reveal`, `no-prereveal-check`, `unguarded-user-redraw`, `step-past-edge`, `no-hidden-stop`, `redraw-while-hidden`, `retry-after-integrity`, `smoothing-on`, `budget-over`.
- **Page (8):** `eager-load`, `switch-keeps-loading`, `rec-display-none`, `no-stop-recording`, `hear-plays`, `no-leave-stop`, `caption-not-recording-removed`, `cal-limit-removed`.
- **Disclosure:** in the first full run, `no-prereveal-check` did **not** bite (79/0). Test 8m was then added (a busy draw crossing the 15 s deadline after validation), and the rerun bites (79/1, failing 8m). The other 24 ran before 8m existed. Adding a test cannot make an already failing control pass.

### 6.4 Shared suites on the final bytes (rerun after the last CSS edit)
- `signals-sound-ui` **87/0**;
- `signals-ui` **66/0**;
- `smoke-fixes` **114/0** (on `serve-core-on.py`).

### 6.5 Privacy (focused)
- Every added or changed line on the branch, and every new file, was scanned for e-mail addresses, phone numbers, the HMD metadata's staff names and postal addresses, and contact field names. The only hits were the words "hydrophone" and "physical-phone" and the test's own guard list.
- No private input is tracked.
- The builder test (6e) asserts that no personal metadata field appears in any built file.
- The full ionosphere private-material activation scan is an RC step, as in C3, and was not run here.

### 6.6 Visual (Claude, headless Chromium screenshots)
- 1200 px and 390 px checked. At 390 px the spectrum's text was about 6 px, so the spectrum now keeps a 520 px minimum width inside its own horizontal-scroll box (capped at 720 px), and the page has no horizontal overflow.

## 7. Not tested or limits
- Safari/iPhone, VoiceOver, real bfcache and tab switching (the hidden state is synthetic), slow networks, physical phones, and compressed transfer sizes.
- The headers-then-stall case is simulated by a page-side `fetch` stream, not a slow server.
- Section 4 calibration evidence is reused from Claude (1 Dec).
- No live check: nothing is deployed.

## 8. Served-path picture
- Against the in-force C3 168-path manifest, this preview **changes** `signals.html` and **adds** `signals-soundscape.js` and `assets/signals/soundscape/` (three files).
- The RC will extend the manifest from the C3 one with a pinned verifier; Sources §4 and the REGISTER credit change come at RC.
- Nothing is merged or deployed.

## 9. For GPT's preview review
Please review:
- the built behaviour against rev 2, D1–D11 and the recheck clarifications;
- the two deviations in §4 (Stop instead of a bare pause; `sx-off` instead of `hidden`) and the released-module fragility they avoid;
- the HTML growth options in §5;
- the test and control evidence in §6.

The preview runs on a static server at the repo root (`python3 -m http.server 8899`); run commands are at the top of each test file. The builder needs the private inputs in `~/Documents/Mother Earth/_source-data/signals-sound/` (pinned).
