# Sun reference globe and Parker measurements: branch preview, packet for GPT's review

30 Nov 2026 · Claude · **Branch `sun-ref-ui` only: not merged, not deployed; no hub, R2 or collector change; no new acquisition.**
Times are UTC (SAST = UTC + 2), from clock readings or labelled commit times.

**Go (Chad, 30 Nov):** "Go: Sun branch build per SUN-STEP2-VALIDATION-AND-PROPOSAL rev 2 with GPT's two qualifications. D3a ex2, D3b
which-spacecraft toggle, D7 Reference default, D8 arc. … Branch preview only; no merge, deployment or hub change."

**D9:**
- Chad chose (b) later the same day. It is recorded on its own in `docs/concepts/SUN-D9-SDO-RULE9-NOTIFICATION.md`.
- That file holds the draft note for Chad to send himself. The recipient is not yet verified, and the note has not been sent.
- It is not part of this technical review.

## 0. The candidate

| | |
|---|---|
| Tested head | `8e4026f` (commit time 12:31:17 UTC); this packet and the evidence are committed on top of it |
| Commits on main `f7b6382` | `d33826e` builders, assets, builder tests · `e08b114` page, suites, Sources, REGISTER · `d001ee5` data-map fix and break tightening · `8e4026f` D9 record (docs and REGISTER only) |
| Tested tree | page code as at `d001ee5`; `8e4026f` changes no page or test file |

## 1. What is built

**Offline builders (pinned inputs and environment):**
- `phase1/sunref/build_sun_reference_2012.py`. Python 3.13, sunpy 7.0.3, reproject 0.21.0, astropy 8.0.3, numpy 2.5.3, scipy 1.18.1, Pillow 12.3.0; it refuses a different set. `--check` rebuilds and compares bytes.
- `phase1/sunref/build_parker_coho.py`, standard library only.
- `phase1/sunref/test_builders.py`: **14/14**.
  - Reference refusals: wrong sha, a header not matching the table (EUVI-B relabelled STEREO_A), unknown instrument, unknown processing kind, mask wrong size, mask with an unknown value, gaps differing from the geometric non-coverage by one texel.
  - Parker: wrong sha, a missing row; the 29 Dec gap exercised as input (9 rows unavailable); the released window's statuses.
  - Both committed outputs equal their rebuilds.

**Assets (`assets/sun/`):**
- `sun-ref-2012-06-01-euv.jpg`: 268,968 B, `6773829e…`. Its pre-JPEG pixels are identical to the reviewed `ex2`.
- `sun-ref-2012-06-01-mask.png`: 6,334 B, `9034140a…`. Equal, value for value, to the reviewed `source_id_and_mask_2048x1024.npy` (+1, gaps 0).
- `SOURCE.json`: 4,312 B, `4315f63d…`.
- `parker-coho-2024-12-22_27.json`: 3,702 B, `84947a78…`. 121 rows. Field: 121 values. Speed and density: 23 values, 97 unavailable, 1 partial.

**Page:**
- `sun.html`: mode radios; the which-spacecraft toggle and key; Reset; reference help text; the "What Parker measured" section; two Sources lines.
- New files: `sunref.js` (pair loader), `parkerdata.js`, `sunref.css`.
- `sunglobe.js`: modes added; the pure functions are untouched.
- `craft.js`: **one read-only export**, `window.ME.craftXY(i)`.
- `sources.html`: sections `#sunreference` and `#sunparkerdata` after the Sun globe section.
- `REGISTER.md`: three entries, marked branch-only.

## 2. GPT's qualification 1: unsampled areas stay plain in the rendered views

**How gaps are kept plain:**
- The mask goes to the GPU as categories (R = category × 64), with NearestFilter, no mipmaps and no colour space.
- The globe material's fragment shader (`onBeforeCompile`, after `map_fragment`) sets the plain colour wherever the texel's category is 0.
- The decoded picture also has every gap texel rewritten to plain before upload. That is kept as a second guard, and it is tested separately.

**How it is tested (`phase1/sun-reference-ui.test.cjs` C), with no texel bound assumed:**
1. Each view renders one real frame.
2. The same camera then renders two texel-index frames: a texture whose colour encodes the texel column, and then the row. These use nearest filtering and linear output, and are read back with `readPixels` in the same task.
3. Each pixel is judged against the mask value of the texel the GPU itself used. Pixels whose 3 × 3 neighbourhood does not decode cleanly are skipped (the limb, and MSAA triangle edges).

**Results:**
- **Views:** both poles at the default distance, both poles at the closest zoom, across Carrington 0/360, and far zoom (mipmapped picture).
- **Gap pixels:** every rendered pixel on an unsampled texel is plain ±2, including more than 1,000 pixels on gap texels that touch sampled ones.
- **Which-spacecraft views:** every sampled pixel is exactly its own source's colour, and the gaps stay plain.

**Breaks:**
- `no-shader`: fails 9 checks, through bilinear/mipmap bleed at the gap boundary.
- `linear-mask`: fails 9.
- `no-rewrite`: fails the composite check.

## 3. GPT's qualification 2: lifecycle

**Rules in the code:**
- One reference load runs at a time. Leaving Reference, or choosing it again, aborts the load in flight.
- The 15 s deadline runs from the start of the load. It is enforced by an abort timer, by `step()` after every stage inside `SunRef.prepare` (fetch, hashes, each decode, mask read, rewrite, texture creation), and by an absolute elapsed check in `sunglobe.js` before commit.
- Every selection, in either direction, is a new generation. A result for an old generation, or one arriving after the mode changed, is disposed and never shown.
- **Who frees what:** the loader closes every bitmap it decoded and disposes every texture it made unless it hands them over; after hand-over the caller disposes anything it does not commit. `SunRef.stats()` counts made and freed textures.
- An expired recent picture's texture is freed even while Reference is shown.

**Tests (E, F):**
- A delayed mask, leaving for Recent: nothing shown, nothing live.
- Recent → Reference → Recent with a slow picture: freed.
- Rapid switching: only the last load completes.
- A 17 s mask fails at about 15 s ("took longer than 15 seconds"), and its late arrival changes nothing.
- `SunRef.prepare` with a deadline that passes mid-fetch, and with an abort.
- The recent picture's three-hour limit passing while Reference is shown or loading.
- A recent picture landing during a reference load does not paint the globe.

**Breaks:**
- `no-abort`: 2 checks fail.
- `no-gen` (the generation check and the cancel removed together, because the cancel alone stops most late loads first): 3 fail.
- `no-deadline`: 2.
- `hidden-no-expiry`: 2.
- `recent-paints`: 2.

`recent-paints` first passed. The globe's `data-map` label was derived from the mode, not from the texture actually applied. Fixed in `d001ee5`: the label is now set in the same branch as the texture.

## 4. Parker (§5.2, D8 arc)

**`phase1/parker-data-ui.test.cjs` 42/42:**
- All 721 slider stops: row = floor to the hour; arc = that hour's 7 samples, clipped at 27 Dec 00:00; marker on top.
- The last stop collapses to a point labelled "hour continues beyond the checked path".
- The chart cursor covers the hour.
- Every series reads its own value and status from the file at 8 rows, including the partial 12:00 hour and the gap.
- The lines never cross the gap or the partial hour, and nothing is drawn at zero.
- **Never on the current marker:** this is tested with a real hub read moved in time to cover 24 Dec 2024. The hub position is chosen, and still no row or arc is attached.
- **Data-file failure** (404, one byte changed, wrong shape): "Measurements unavailable", and the slider and orbit keep working.
- 360 px.

**Breaks** (all fail): `round-bin`, `bridge` (a carry-forward across the gap), `zero-fill`, `on-current`, `no-clip`, `no-integrity`.

## 5. Other reference checks (`sun-reference-ui` 107/107, clean run at `d001ee5`)

**A. Modes and words:**
- Reference is the default and its radio is checked.
- Exact labels: "Reference composite — not the Sun now"; instruments and passbands; "1 June 2012, 00:05:30 to 00:06:09 UTC (a 38-second span…)"; "corona at about 1.5 million K; the recent mode shows the visible surface"; "EUV pictures for viewing; not calibrated brightness"; × 2.71 / × 2.45; false colour.
- Reset restores Reference and the home camera, and does not move the Parker slider or the link.

**B. Pair validation:** nine fault cases, each giving "Reference picture unavailable" with its reason and no live texture:
- missing (picture, mask, description);
- one byte changed (each);
- wrong-size mask or picture, and an unknown mask value, with the hashes made consistent so the size and value checks themselves are reached.

No automatic retry; the reader's next selection retries.

**D. Orientation:**
- "Earth-facing side on 1 June 2012" goes to Carrington 272.86° at B0 −0.63°.
- At six centres, including 359.95° and 0.05°, the GPU uses the expected texel (±1) and the drawn colour matches the file's.
- West is to the right.
- The West/East buttons step through 0/360 without a jump.
- Breaks `mirror` and `lng-offset` fail.

**G. Access:**
- Arrow keys on the radios; focus kept.
- The toggle and Reset work from the keyboard.
- Views jump with no animation.
- 360 px with no sideways scroll; controls at least 40 px.
- No WebGL: text only, and nothing loaded.

## 6. Regressions (branch, 30 Nov 12:25–12:58 UTC; main `f7b6382` from its own worktree on port 8898)

| Suite | Branch | Note |
|---|---|---|
| sun-globe | 103/0 | the existing suite now chooses Recent first (the default changed, D7); button count 8 → 9 (Reset) |
| skycraft-ui (both craft pages) | 77/0 | |
| moon-globe 67, moon-lro-path 68, moon-lit 138, moon-diviner-ui 178, moon-lend-ui 89, moon-lamp-ui 108, moon-minirf-ui 118, moon-crater-ui 51, moon-lroc-ui 78, moon-lolapts-lifecycle 41 | all 0 failed | |
| moon-height-ui 120/0, moon-lolapts-ui 125/0 | 0 failed | after staging their retained Mac inputs; the first run failed only on the missing source files |
| sky-moon-texture-ui 197/0, tides-nav 2,882/0 | 0 failed | |
| tides-ui | 59/1 (T1a) | main 60/0; T1a is the branch-scope check, which fails on any feature branch by design |
| **Tides texture** | **byte-identical** | `build_sun_reference.cjs` run from the branch's `sunglobe.js` reproduces `assets/tides/sun-2026-11-25.jpg` (`62857fae…`); RGBA `0839efac…` |
| animals-tab-ui | 304/23 | main 315/12. The 11 extra are the expected byte pins: 13c, eight 13e `sources.html` chain checks, 13e `sun.html`. Narrow pin maintenance in its own commit at RC, as with every earlier feature. The 12 shared failures are identical on main |

## 7. Measurements (SwiftShader software renderer, headless Chromium, 1000 × 1000; `measure.json`)

- **Same-origin requests on first load:** 11 files, 457,828 B.
  - New: `sunref.js` 6,926, `parkerdata.js` 11,163, `sunref.css` 2,810, `SOURCE.json` 4,312, mask 6,334, picture 268,968, Parker JSON 3,702.
  - Plus globe.gl (1,774,253 B, from unpkg as before) and three hub requests.
- **Reference ready:** about 1.0 s after navigation, local server.
- **Textures live** (`renderer.info`): 4 (plain body, reference picture, mask, a 1 × 1 stub); 2 owned by the reference (`SunRef.stats`).
- **GPU upload estimate (RGBA8, not measured GPU memory):** picture about 11.2 MB with mipmaps, mask 8.4 MB, plain body about 11.2 MB.
- 1 draw call, 1 program. The idle render loop is unchanged (deferred by Chad).

## 8. Deviations and findings for GPT and Chad

1. **Gap enforcement in the shader** (beyond the proposal's canvas rewrite), to meet qualification 1 without a texel bound.
2. **`sunglobe.js` now owns the globe's map texture in both modes.** globe.gl's `globeImageUrl` is used once, at start, for the plain body. Its loader cannot be cancelled, can land out of order, and does not free old textures, so mode switching could not meet qualification 2 through it.
   - This changes the recent-mode path: the canvas is applied directly instead of a data URL.
   - The pure functions are untouched, and the recent-mode suite and the Tides rebuild pass.
3. **Mask format:** an 8-bit single-channel (greyscale) PNG with values 0–3, not palette-indexed. The page reads values directly; a palette would make it read colours.
4. **The picture is 268,968 B**, at the bottom of the proposal's 269–274 kB estimate (Pillow's default 4:2:0, as the examples).
5. **The D8 arc is barely visible at the drawing's scale.** One hour of orbit is about 3–6 px and lies largely under the 7 px marker (`craft-arc-26dec.png`). The readout and chart cursor carry the hour clearly; the orbit mark does not. Options for Chad: a wider arc stroke or ring, or accept it as is. Not changed here.
6. **At the closest zoom, gap edges show texel steps** (`ref-north-gap-close.png`). This is the categorical mask doing its job.
7. **A test aid in production code:** `SunGlobe._probe()` exposes the globe and the shader uniforms for the texel-index test. GPT may prefer it gated or removed at RC.
8. **The reference load starts once globe.gl is ready.** The 15 s clock starts then, not at navigation.
9. **No Sources shortcuts for the two new sections:** four Moon suites pin the shortcut order, and the Sun globe had none.
10. **Sources and REGISTER were written at preview** (earlier than 12b did), marked branch-only.
11. **COHO rights (O3):** GPT's SPASE reading is recorded, but I have not re-read SPASE or CDAWeb's acknowledgement page myself. To do before RC.
12. **`SOURCE.json` `span_s`** is written as 38.39. That equals the computed span; the builder states it rather than computing it.

## 9. Not verified

Real phones, Safari, a screen reader, hardware GPUs and device memory. All renders are SwiftShader. Local registration accuracy (single shifts only), the cause of the O2 gap, and the plage-1489 location stay open as in the proposal.

## 10. Next

GPT's preview review. Then, on Chad's word, the RC stage: Animals pin maintenance, the reviewed served-file manifest, O3 citation, and D9's sending record.
