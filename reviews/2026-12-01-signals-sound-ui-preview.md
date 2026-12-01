# SIGNALS section 4 (Underwater sound): branch preview for GPT review

1 Dec 2026 · Claude · branch `signals-sound-ui`.
- **Candidate:** the commit that carries this file (`git log -1 -- reviews/2026-12-01-signals-sound-ui-preview.md`).
- **Code, assets and tests frozen at `e1438cdc45212a6bc4a528ea0634091ce29c9aa5`.**
- Page only: nothing merged, deployed or changed on the hub. Main is `1d16544`, unchanged.
- Times are UTC clock readings; SAST = UTC + 2.

## 1. Authority and inputs

- **Chad's go (1 Dec 2026, his own line):** "Go: build the SIGNALS section 4 branch preview per assessment rev 2, with my D1–D8 choices and GPT's recheck build notes. Branch from fresh main; page only; no merge, deployment or hub change. Preserve section 3, parked Animals and private Sun B. Return the frozen preview for GPT review."
- **Chad's D1–D8** (STATUS 1 Dec): NRS11 via NOAA; the full 60 s; log 10–2000 Hz on real bin edges; fixed 40–120 dB with below/above/masked states; original speed and digital level with a volume control; a separate lazy module; FLAC subject to playback checks; the 1 s maxima summary plus the keyboard readout.
- **Assessment rev 2** (`docs/concepts/SIGNALS-SECTION4-ASSESSMENT-AND-PROPOSAL.md`, `e1738e64…`) and GPT's rev 2 recheck (`reviews/2026-12-01-signals-section4-assessment-rev2-recheck-gpt.md`, `c529b563…`), with its five build notes (§6).
- **Base:** branched from fresh main `1d16544` (checked with `git ls-remote`). `signals-sound-assess` (`ac1d82e`, records only) is merged in.
- Not touched: `animals-assessment-rc`, `animals-prep`, `sun-isois-proto`, live section 3.

## 2. What changed (page files against main)

| File | Change |
|---|---|
| `signals.html` | 10,683 → **13,007 B** (+2,324 B, budget ≤ 2,500 B). The catalogue entry 4 becomes a live link (`#sound`, "available: historical recording"). A section-4 shell: heading, tag, two short paragraphs, where-text, Open button, status line, credit. A ~760 B inline loader inserts `signals-sound.js?v=202612011530` with a **subresource-integrity pin** (`sha384-9mkL6LRw…Pb6`) only on Open. |
| `signals-sound.js` | **new, 24,988 B** (budget ≤ 25,000 B). It is the whole section-4 panel; its styles are injected on load, so the initial CSS is unchanged. |
| `signals.js`, `signals.css`, `style.css`, other pages | **byte-identical to main** |
| `assets/signals/sound/` | `nrs11-20201115T120600Z-60s-R1.flac` (344,241 B, `1903d768…cd1fc`), `nrs11-20201115T120600Z-60s-grid-R1.png` (168,305 B, `40d91b49…ab0f`), `SOURCE.json` (6,794 B, `3c3186a7…f0ff`; a record, never fetched by the page) |

Non-page files:
- `phase1/signals/build_sound.py` (builder);
- `phase1/signals/test_build_sound.py` (builder tests);
- `phase1/signals-sound-ui.test.cjs` (UI suite);
- `phase1/signals/sound_sri.mjs` (stamps or checks the loader's key and SRI);
- `phase1/signals/sound_measure.cjs` (measurements);
- `phase1/signals-ui.test.cjs`: one section 3 assertion widened (§5).

## 3. How it works

**Loading:**
- **Open:** the inline loader records `t0` and inserts the module (with SRI).
- **One generation,** under one absolute deadline of 20 s from the click, covers everything: module load, then FLAC and PNG fetched in parallel, then both sha256 pins, then PNG decode (`createImageBitmap`, no colour conversion), then grey and alpha checks, then the decoded codes' sha256 pin (`4d9a4b04…`), then reserved-code refusal (163–254), then the picture drawn while still "loading", then audio readiness.
- **Data or integrity failure:** the generation is retired. Both fetches are aborted, object URLs revoked, the audio element released and removed, and the view emptied. One "Try again".
- **Audio-only failure** (FLAC not supported, decode error, `canplay` not reached by the same deadline, or an unexpected duration) commits a **visual-only** observation: the verified picture, readout and table stay, and Play is disabled with the reason. A late audio event from a retired generation is ignored and its element released (GPT note 2).
- **Metadata** (pins, geometry, encoding, record card, credit) is embedded in the module; the page makes no metadata request.

**Picture:**
- **Geometry:** cells span their centre ± 0.0512 s (0.0512–59.8528 s), and rows lie between their real bin edges on a log axis from 10 to 2,000 Hz (12.2070–1999.5117 Hz covered).
- **Codes:** masked 0, below 1, valid 2–162 (40.0–120.0 dB, 0.5 dB steps), above 255. These are decoded only by this rule.
- **New rule, added in the build (for GPT):** where several cells share one device pixel, the pixel shows the **loudest** of them (max pooling). On a 300 px plot, rows above about 700 Hz are thinner than a pixel. Without a rule, the last-drawn row would win arbitrarily. The legend says "Where cells share a screen pixel, the loudest is shown". The readout and the table use every cell.
- **No-cell stripes:** a pixel that no cell touches shows the stripes. A pixel only partly covered shows its cell, so the 0.94 px leading strip at 1,104 px is not visible, but the pointer readout there says "no spectrogram cell here".

**Readout and controls:**
- **Keyboard on the canvas:** ←/→ time, ↑/↓ frequency, Page Up/Down ten rows, Home/End.
- **Pointer:** a click selects a cell and seeks the audio to that time.
- **The readout gives:** clip time, nominal UTC, the row's edges and the level or state, to 0.5 dB.
- **Table:** loudest cell in each second, labelled a summary.
- **Player:** Play, Stop (back to 0), and volume (1.0 = recorded level; it only turns the sound down).
  - The cursor is driven by `requestAnimationFrame` **only while playing**.
  - Hiding the page pauses playback, with no auto-resume. `pagehide` retires and releases.
  - Reduced motion moves the cursor in whole seconds.

## 4. Checks (frozen code `e1438cd`; static server on the repo, Chromium 158.0.8127.88)

| Suite | Result | Log |
|---|---|---|
| `test_build_sound.py` (needs `SIGNALS_SOUND_SRC` = Mac `_source-data/signals-sound/`) | **68/0**. Independent fixed-cell check: 36 cells across 14.6–1997 Hz, NumPy rfft with a hand-written periodic Hann and the MANTA Sensor + Preamp columns: worst \|decoded − independent\| **0.248 dB** (≤ 0.25 by the 0.5 dB steps). Encoding boundaries 39.74/39.75/40.24/40.25/120.24/120.25 dB, decode of 0/1/255/163 as no value. 16 refusals proven applied: a wrong pin on each of the 4 inputs, rate, channels, STREAMINFO MD5, out-of-file clip, consistency gate, non-finite, quality bands, method phrase, quality date range, reserved code, infinite level. | `test_build_sound.log` |
| `build_sound.py --check` | all three assets reproduce byte for byte | `build_sound-check.log` |
| `signals-sound-ui.test.cjs` | **62/0**; 14 deliberate breaks all caught (each fails ≥ 1 named check) | `signals-sound-ui.log`, `break-*.log` |
| `signals-ui.test.cjs` (section 3) | **66/0** (1e widened, §5) | `signals-ui.log` |
| `signals-nav.test.cjs` | **3,886/0** | `signals-nav.log` |
| `animals-tab-ui.test.cjs` | 354/1: **13aw** (`signals.html` byte pin at `3c68a96`). Moving the pin is RC work, as in section 3. | `animals-tab-ui.log` |

**What `signals-sound-ui` covers:**
- **Before Open:** nothing for section 4 fetched or loaded; the status says so; no audio element; only §3 and §4 in the catalogue.
- **On Open:**
  - **exactly three requests** (module, FLAC, PNG), then ready;
  - the default readout is the maximum cell, decoded independently (≈ 118.5 dB, 383.3–388.2 Hz, 42.6496–42.7520 s, nominal 12:06:42.7);
  - audio 60.0 s at volume 1;
  - the 60-row table equals an independent recomputation and is labelled a summary;
  - the card carries rights, nominal time, "not established", Navy, "10–435 Hz only", the citation and "not a sound source";
  - **no rAF while idle**; no page errors.
- **Picture:**
  - pixel colours equal the **independently recomputed max-pooled code** at 6 sample cells;
  - the 118.5 dB maximum survives pooling;
  - time-edge pixels: stripes where no cell touches, the cell where partly covered;
  - a stripe below 12.2 Hz;
  - the 102.5 Hz row at its log position.
- **Keyboard:** Home and End give the first and last cells; arrows and Page Down give the expected row; the readout equals the independent decode; focus is kept.
- **Pointer:** "no spectrogram cell here" at 0.02 s and at 10.6 Hz; a click at 30 s seeks the audio to 30 s.
- **Real playback:**
  - currentTime advances and the cursor stays within 3 px of it;
  - the loop runs only while playing; paused means no rAF;
  - Stop resets to 0:00.0.
- **Hidden page:** playback pauses with a message and does not auto-resume. `pagehide` releases the audio and revokes every object URL. Reduced motion steps the cursor in whole seconds.
- **Failures** (each leaves nothing shown, one Try again, no audio element, every URL revoked):
  - module 404;
  - module tampered (SRI refuses);
  - FLAC 404; PNG 404;
  - FLAC and PNG wrong bytes;
  - pinned but bad PNGs: not an image, wrong size, codes differing from the codes pin, reserved code 200.
- **Deadline:**
  - a stalled body fails at the deadline (shortened to 1.5 s for the test); the PNG sibling is not kept; a late completion afterwards changes nothing; Try again succeeds;
  - the **deadline counts from the click through the module load** (1.1 s + 0.7 s > 1.5 s fails).
- **Audio-only:** FLAC unsupported, a decode error and stalled `canplay` each give **visual-only** with the reason. A late `canplay` cannot revive. Audio ready after its generation was retired is not adopted.
- **Playback denied:** the panel stays ready and the message says "blocked by the browser (NotAllowedError)… Press Play again".
- **No 2D canvas:** a clean failure "could not be decoded", with the shell text kept (§7).
- **Widths 360, 768 and 1365:** no sideways scroll, picture drawn.

**Breaks** (each one edit of the served module, with SRI restamped so the break is what runs):

| Break | What it does |
|---|---|
| `eager-load` | opens on load |
| `no-hash` | skips the FLAC pin |
| `no-codes-hash` | skips the decoded-codes pin |
| `allow-reserved` | lets a reserved code through |
| `raf-loop` | runs an animation loop all the time |
| `no-hidden-pause` | keeps playing when the page is hidden |
| `cursor-offset` | draws the cursor 12 px off |
| `audio-fails-all` | an audio failure fails the whole panel |
| `late-revive` | a retired generation's audio is adopted |
| `no-revoke` | object URLs are not revoked |
| `linear-axis` | a linear frequency axis |
| `stop-no-reset` | Stop doesn't go back to 0 |
| `no-nocell` | no "no cell" readout at the edges |
| `shared-deadline` | the deadline doesn't run from the click |

## 5. Section 3 and shared files

- `signals.js`, `signals.css` and `style.css` are unchanged, so section 3's code and appearance are byte-identical.
- **Changed test:** section 3's suite check 1e asserted "only section 3 has a control in the catalogue". It now asserts exactly `#swell` and `#sound`, the one intended change. 1f is reworded "before anything is opened" (no audio element exists until §4 is opened).
- **Animals pin:** the Animals suite's byte pin on `signals.html` (13aw) fails as expected. Moving it with a narrow section-13 maintenance commit is RC work, as for section 3.

## 6. GPT's recheck build notes, how each is met

1. **Budget:** the total is ≤ 541,241 B (the assessment's "≤ 540,000 B" is corrected in STATUS).
   - **Measured** (static server, no compression): three optional requests, **537,534 B** (module 24,988 + FLAC 344,241 + PNG 168,305).
   - **Initial transfer** of `signals.html` + `style.css` + `signals.css` + `signals.js`: 133,273 B, of which `signals.html` +2,324 B is the only change. Styles ship inside the module, so the initial CSS is unchanged.
   - GitHub Pages' transfer encoding is not measured here.
2. **Audio-only state machine:** integrity and data failures go to "failed"; codec and playback failures to "visual-only". A late audio result can't revive. Cleanup on generic failure can't destroy a committed visual-only state, because failure only acts on the current generation, and visual-only is a committed state. Each outcome, Retry and the shared deadline are tested (§4).
3. **Encoding thresholds:**
   - rounding is before classifying;
   - below scale is < 39.75 dB and above scale ≥ 120.25 dB, tested at the boundaries;
   - the 1.27 % encoded below-scale cells are not the same measure as the 1.35 % raw values below 40 dB;
   - reserved, masked and no-cell states are tested even though this clip has no masked or above-scale cells.
4. **Semantic checks:** the builder asserts the exact HMD quality bands, channel and date range, and that the range covers the clip, as well as the method phrases and sample rate, the MANTA deployment sheet (NRS11, 2.5 V, 16 bits, 5000 Hz, gain 0) and the curve columns. The fixed-cell check is independent of the builder's FFT and calibration-column path.
5. **Record accuracy:** the "found no build blocker" description of GPT's rev 1 review is corrected in STATUS (appended).

## 7. Findings, deviations and corrections in this build (for GPT)

- **Correction to assessment rev 2 §5(a):** the MANTA curve is "3,206 points to 256 kHz" only as frequencies. **Values are defined for 1,195 points, 0–2,497.47 Hz**; the rows above carry no values. The builder at first refused on its own check; the check is now "defined from 0 Hz to at least 2,000 Hz", which is all the display needs. The assessment's numbers are unchanged, because both scripts drop the empty rows.
- **Max pooling** (§3) is a rule added in the build to make sub-pixel rows deterministic. It shows the loudest of several cells, so a quiet cell beside a loud one is not visible at that zoom. The readout and table give every cell.
- **No 2D canvas:** the proposal's "text alternative without canvas" is not met. Decoding the PNG needs a canvas, so without one, section 4 fails cleanly with its reason and the shell text, where-text and credit stay. A JavaScript PNG decoder would lift this but costs bytes; not added.
- **The 0.94 px leading no-cell strip** is not visible at 1,104 px (§3); the pointer readout covers it.
- **The shell wording** "on the sea floor mooring" was corrected before freezing to "on a mooring" (the hydrophone is 50 m above the 550 m sea floor).

## 8. Real-browser evidence

- **Chromium 158 (container, headless, real FLAC decode and playback):**
  - Open to ready in 530 ms at 1,280 px and 300 ms at 390 px; one redraw 30–31 ms.
  - 10 s of playback sampled each second: the cursor stays within **0.31 px** of `currentTime`.
  - A seek to 45.5 s gives the cursor 0 px off and the clock "0:45.5".
  - The clip plays to the end (`ended`, 60.0 s), and the loop stops.
  - The cursor is checked against `currentTime`, not against actual speaker output latency.
  - `measure.json`.
- **Second desktop engine: not tested.**
  - Firefox can't be downloaded in this container (Playwright's download fails).
  - The browser pane is Chromium too, and a commit-pinned githack mirror of the branch stopped at githack's own notice page in the pane.
  - Safari on Chad's Mac was not attempted. That needs computer-use access and somewhere Safari can reach the branch.
  - This gap is reported, not called tested.
- **Audibility (Chad, 1 Dec):** played the exact clip file (`nrs11-20201115T120600Z-60s-R1.flac`, the bytes the page plays at volume 1.0) on his own device and answered **"Comfortably audible"**. This is his listening judgement on the file, not a page playback check. The device is not recorded.
- **Not verified:** real phones, iOS Safari unlock, screen readers, hardware audio timing.

## 9. Screenshots (real fonts)

`reviews/evidence/2026-12-01-signals-sound-ui-preview/`: `sound-before-open-1280.png`, `sound-before-open-390.png`, `sound-open-1280.png`, `sound-open-390.png` (the details opened).

## 10. Not in this preview (RC work)

- `sources.html#signals-sound` (raw and HMD credits, the PAD policy line, limits).
- The REGISTER entry (§7 line of the assessment; yearly review).
- The served-file manifest and pinned live verifier (the three new files plus the changed `signals.html`).
- The Animals section-13 pin move (13aw).
- The final affected validation.

## 11. Reproduce

```
git checkout e1438cd
cd <repo> && python3 -m http.server 8899 --bind 127.0.0.1 &
export NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules   # playwright; pngjs, @fontsource/*
node phase1/signals-sound-ui.test.cjs                       # BREAK=<name> for each break
node phase1/signals-ui.test.cjs; node phase1/signals-nav.test.cjs
SIGNALS_SOUND_SRC=<Mac _source-data/signals-sound> python3 phase1/signals/test_build_sound.py
python3 phase1/signals/build_sound.py <same dir> --check
node phase1/signals/sound_sri.mjs --check
```

Python 3.13.18, NumPy 2.5.3, SciPy 1.18.1, soundfile 0.14.0 / libsndfile 1.2.2, Pillow 13.0.0, openpyxl 3.1.5, pandas 3.0.5 (`python-env.txt`). FLAC and PNG byte identity is claimed in this environment only.

## 12. Next

GPT reviews this preview. After that, Chad decides on a release candidate (§10). The release itself needs Chad's own Approve line naming the exact candidate commit.
