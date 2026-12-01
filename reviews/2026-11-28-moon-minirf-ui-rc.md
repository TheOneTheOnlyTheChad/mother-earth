# Moon item 8 (Mini-RF): page-only preview `moon-minirf-ui`, for GPT's review

28–29 Nov 2026 (clock readings below are UTC; SAST = UTC + 2) · Claude · **branch only: not merged, not deployed; no hub, R2 or collector change; no new acquisition.**

**Chad's go (28 Nov):** "Accept D1–D8 under Mini-RF proposal rev 2. Go: build moon-minirf-ui, page-only preview, with GPT's three build notes and corrected seam wording. Return the exact candidate for GPT review. No new acquisition, merge, deployment or hub change."

GPT's rev 2 recheck is filed unchanged on main (`f281bed`): `reviews/2026-11-28-moon-minirf-proposal-rev2-gpt-recheck.md`, sha256 `e072d04bc9916964b51ddc5bca99f1f4af50fda1f4fef5f611aa737477e25114`, equal to the Mac copy.

## 1. Candidate

| | |
|---|---|
| Branch | `moon-minirf-ui`, cut from main `f281bed` |
| **Candidate commit** | **`a78fb50b8447ce9c339519dde740804f816d6d18`** (`a78fb50`), pushed |
| Earlier commit on the branch | `b6437a7` (first build; validated, then superseded by the drawing speed-up, §2) |
| Validated | on a frozen worktree at `a78fb50` (§5) |
| Packet and records | this file, checklist rev 47, STATUS and HANDOVER on main (records only, not part of the candidate) |
| Mac review copy | `~/Documents/Mother Earth/_review/moon-minirf-ui/` (SHA256SUMS lists its files) |

**Files changed against `f281bed` (8 files):**
- New:
  - `phase1/moonsci/build_minirf.py` (sha256 `6cc65e84…d1838`)
  - `phase1/moonsci/minirf/test_build_minirf.py` (`089d9b8e…a723fd2`)
  - `phase1/moonsci/minirf/break_build_minirf.py` (`d74883ec…fd581`)
  - `assets/moon/minirf/minirf-cpr-s-32ppd-R1.bin.gz`: gzip **1,032,247 B**, sha256 `7d5a09c89e2529e5e30987ef3f3530fe93a533df3056ce4adea957a5ed7d4f1f`; raw 3,349,064 B, sha256 `1762a5b4b6029b38f2ad58116fc35f5e3666233489b4f336b1f2e37332cd9889`
  - `phase1/moon-minirf-ui.test.cjs`
- Changed:
  - `moonsci.js`: the Mini-RF layer added to the existing science controller
  - `moon.html`: three buttons, legend, readout line, one help-line span; the `moonsci.css` and `moonsci.js` cache keys moved from `?v=202612281200` to `?v=202612282100`
  - `moonsci.css`: ramp bar and hidden-button rules
- Unchanged: `moonglobe.js`, `craft.js`, `sources.html`, REGISTER, the served manifest, Animals pins, the hub, every other page.
  - As GPT's recheck says, the Sources/Details entry, REGISTER, the carried LAMP "included in" correction, Animals pins and the served manifest come with a release candidate, not with this preview.

## 2. What the page does

- **Control:** "Show south-polar radar CPR (Mini-RF)" in the Moon globe's control row, off by default. While shown: "Turn to the south pole" (view to 82°S) and "Read radar CPR at centre".
- **One science layer at a time, through the existing controller** (shared with height, temperature, LEND and LAMP; build note 3), with no change to its safeguards: nothing requested before the button; lighting and Earth view saved once on entry and restored on exit (Earth view not reopened, the line says so); the shown map stays until the replacement has validated and been drawn; the 15 s deadline covers download, checks and image creation; late or cancelled results are released and never switch the layer on; token gate; leave cancels anything pending.
- **Load and check (`parseMinirf`; build note 2):**
  - gzip pin (length and sha256), then the raw pin (also covering a server that strips the gzip layer); explicit raw length;
  - every header field against **this version's known values** (the page does not accept a self-described range): `MRFC`, version 1, header 192, 1294 × 1294, scale 100, sentinel 65535, colour ends 25 and 85, source range 2–120, 1,284,859 values, payload 3,348,872 B;
  - the five float64 fields (km per pixel 0.94760470075467, S0 647.5, L0 647.5, radius 1737.4, cap −70.0) **checked finite first**, then equal;
  - reserved bytes 72–95 zero; the archive image sha256 and the archive label sha256;
  - the payload sha256 against the header **and against GPT's independent plane** `12bda4ca…ebe64`;
  - **every cell:** the sentinel, or a value within 2–120; the sentinel at every cell centred north of 70°S; then the count of values.
- **Lookup (`rLocate`; build note 1):** longitude wrapped to 0–360° **before** any trigonometry; DSMAP rev 1.6 as printed (1-based S and L; x = (S − 647.5) × 0.9476 km, y = (647.5 − L) × 0.9476 km); nearest cell, half up in S and L; no half-pixel shift. North of 70°S, off the grid, or in a cell centred north of 70°S: "outside this map". The pole picks (648, 648), a null cell, and reads "no value".
- **Texture:** the pinned appearance picture at 2,880 × 1,440; rows 1,280–1,439 (pixel centres 70.0625–89.9375°S) repainted from the checked grid by nearest cell, no interpolation: values on a 9-stop viridis ramp, ≤ 25 the first colour, ≥ 85 the last; no value: the dark hatch shared with LAMP; anything outside: the usual picture. In `a78fb50` the drawing does the trigonometry once per row and column with the same arithmetic as the lookup, and takes the cell-centre cap test from the checked grid. The texture test compares every one of the 460,800 band pixels with an independent lookup, so the speed-up cannot change a pixel unnoticed. Only this layer's cap reaches 70°S; LEND and LAMP keep their 80°S caps (tested).
- **Readout (click or centre button):**
  - value: "circular polarization ratio (CPR) 0.60 · archived Mini-RF south-polar mosaic, 12.6 cm radar · archive grid cell at sample S, line L, centred …. Rounded once to 0.01; the rounding is not the accuracy. This ratio alone does not identify the material."
    - written from the integer as a string (two decimals, leading and trailing zeros kept: 0.02, 0.10, 1.00);
    - ≤ 25 adds "(at or below the bottom of the colour scale: 0.25 or lower after rounding)"; ≥ 85 adds the top wording;
    - above 100 adds "CPR is a ratio, not a fraction: values above 1 are possible and are shown as archived." (not at exactly 1.00);
  - no value: "no value in the archive mosaic for this archive grid cell at sample S, line L, centred …; nothing is filled in.";
  - outside: "outside this map. The Mini-RF south-polar mosaic covers 70–90°S; north of that the usual picture is shown.";
  - no readout names ice, frost, water, rock or roughness (tested).
- **Legend:** proposal §9.4 word for word ("… This ratio alone does not identify the material. **Not an ice map.** Grid spacing is about 948 m at the pole; fine positional error is not quantified."); the fixed scale and its clipped counts (3,148 and 13,724; "a display choice, not an ice threshold"); keys for no value and outside; then the Details line: label dates with the transmitter stop, multiple acquisitions with per-pixel dates, contributions and weights not established ("not an average over time"), ratio not fraction, single rounding, effective resolution not established, rendering note, the LOLA orientation sentence, **the corrected seam sentence**, and the data citation (DOI 10.17189/1520645, public domain).

### Corrected seam wording (build note 1)

Proposal rev 2 §9.3 said the seam "is not a cell boundary". That was wrong: under the adopted transform the zero-longitude meridian has x = 0, S = 647.5, the boundary between columns 647 and 648. The candidate says, in the code comment and on the page:

> Longitude wraps at 0°/360°: the zero-longitude meridian lies between two columns of archive cells, so points on either side read adjacent cells, and a difference between them is not a wrap error.

The proposal stays as filed (rev 2); this packet and the checklist record the correction. The page's text is tested to carry the new sentence and nowhere to say "not a cell boundary".

## 3. Format 1, frozen with the builder (build note 2)

Little-endian; header 192 bytes, then the plane.

| Offset | Type | Value |
|---|---|---|
| 0 | 4s | `MRFC` |
| 4 | u16 | format version 1 |
| 6 | u16 | header bytes 192 |
| 8, 10 | u16 | width 1294 (samples), height 1294 (lines) |
| 12 | u16 | value scale 100 (integer hundredths) |
| 14 | u16 | sentinel 65535 |
| 16, 18 | u16 | colour ends 25 and 85 |
| 20, 22 | u16 | smallest and largest stored value, 2 and 120 |
| 24 | u32 | cells with a value, 1,284,859 |
| 28 | u32 | payload bytes, 3,348,872 |
| 32 | f64 | km per pixel 0.94760470075467 |
| 40, 48 | f64 | S0 647.5, L0 647.5 |
| 56 | f64 | sphere radius 1737.4 km |
| 64 | f64 | cap boundary latitude −70.0 |
| 72–95 | | reserved, zero |
| 96 | 32s | sha256 of the archive image (`bacf596e…897131`) |
| 128 | 32s | sha256 of the archive label, exact bytes from the documents file (`20fb269c…9bb592`) |
| 160 | 32s | sha256 of the payload (offsets 192 to the end) |
| 192 | | plane: 1294 × 1294 u16, row = line L − 1, column = sample S − 1 |

**Builder (`build_minirf.py`):**
- reads only the two pinned retained files (image `bacf596e…`, documents `e769bfb3…`), checks every inner document hash, the label's layout and geometry fields, the label dates and the image MD5 against the volume list;
- rounds once: h = floor(|x| × 100 + 0.5) × sign(x) on the float32 promoted to float64;
- **only the exact ISIS null pattern becomes 65535.** NaN, infinities, the other four ISIS special codes, negative values, a value at a pixel centred north of 70°S, or a value outside 0–65534 **stop** the build (nothing is silently replaced by the sentinel);
- stops unless the plane equals GPT's sha256 `12bda4ca…` and the count and range equal the proposal's;
- gzip level 9, mtime 0; `--check` rebuilds and compares byte for byte.

**Counts from the file (equal to the proposal and GPT's recheck):** 1,284,859 values; range 2–120; 3,148 at or below 25; 13,724 at or above 85; 1,267,987 between; 416 above 1.00 after rounding (594 archive values above 1); 361,000 cells centred north of 70°S, all sentinel; 28,577 null cells inside the cap. Request size: 1,032,247 B (GPT's plane-only estimate was about 1.03 MB).

## 4. Tests

**`test_build_minirf.py`: 38 checks.**
- Header: every field at its offset; the five float64s exactly; reserved zero; image hash; the label hash recomputed from the documents file; payload hash; gzip mtime 0.
- Plane: GPT's sha256; counts.
- **Every one of the 1,674,436 positions** recomputed in pure Python (no NumPy): null → 65535, every other value as the exact float32 decimal rounded once with `Decimal` ROUND_HALF_UP. The float64 formula agrees with exact decimal rounding at every value (0 differences).
- Geometry: the 361,000 outside cells hold the sentinel; the four pole pixels are null; the pole picks (648, 648); GPT's seam table at 80°S; 360 and −360 equal 0 only after normalising (raw sin(2π) lands on the other side of the tie, shown so the guard is known to matter); round trip below 10⁻⁹ px.
- Ties: 0.125 → 13, 0.375 → 38, 0.625 → 63, 0.245 → 25.
- **Stops reached past the pins** (your rev 2 remark that the earlier focused tests stopped at the SHA gate): the pins are re-pointed so the later checks run. The builder stops on: the MD5 list, a changed label projection offset, NaN, +∞, a negative value, each of the four other ISIS special codes, a value north of 70°S, and a plane different from yours. With the real pins it also stops on an altered image or documents file.

**`break_build_minirf.py`: 11 mutants**, each with the builder's own plane-hash and range stops switched off so that the tests, not the builder, must notice: truncate, two-stage rounding, flipped, transposed, one-column shift, null → 0, colour high 86, version 2, S0 + 0.5, reserved byte, wrong label hash.

**`moon-minirf-ui.test.cjs`: 113 checks** (real globe.gl 2.45.0 under SwiftShader). Expected values come from the served file and a lookup written in the test.
- A: the page's decoded plane hashes to your plane; every readout state; two decimals for 0–120 and edge values; end wording at 25/85 and not 26/84; all 416 cells above 1.00 carry the above-1 sentence; 300 sampled cells print their stored value; no material named.
- K: your seam table; 0, 360, −360, 720 and −0 equal; points just either side of 0° select columns 647 | 648 as the test's lookup gives (values **not** required to match); pole (648, 648) reads no value; 70°S boundary (−69.999 outside; the −70°, 45°E corner outside because its cell is centred north of 70°S); 2,000 sampled cell centres read their own cell; transposed, flipped and shifted controls differ at more than 1,900 of them.
- B: every one of the 460,800 band pixels; north of 70°S equals the picture; centre clicks at three places.
- C: first entry; replacement to and from LAMP, LEND, height and temperature (noon); LEND and LAMP keep their 80°S caps after the switch; lighting and Earth view saved once across a replacement and restored on exit; failure keeps the shown map (LAMP), retry; cached reopening fetches nothing; late answers (also with abort disabled) dropped and released; deadline with the PNG step held, the late texture produced and released; leave cancels.
- E: 30 crafted files with their raw and plane pins injected (every header field, NaN and +∞ floats, reserved byte, both source hashes, payload hash, a value north of 70°S, values 1, 121 and 65534, a missing value, a short file); the plane pin itself; the raw pin; the gzip pin; a bad file while height is shown.
- F: legend wording, buttons, keyboard, 360 px, LRO overlay untouched.

**29 page breaks:** seamraw, halfdown, transpose, flip, shift, outside, nocentrecap, nopin, nogzpin, nosize, nocell, nocount, nopayload, noplanepin, nofloat, noreserved, top, bottom, nopad, nohi, noprecision, interp, late, leak, nosave, norestore, noleavecancel, deadline, noice.
- `seamraw` (no longitude normalisation) is caught by the 0/360/−360 check.
- Disclosed: the first `top` break (">" for "≥" at 85) passed because it is behaviour-equivalent: 85 interpolates to the last colour anyway. It was replaced by a wrong top colour, which is caught.
- An un-wrapped texture longitude and a missing cap test in the drawing loop are also behaviour-equivalent for this file (no tie falls on a texture pixel centre, and no band pixel lands in an outside cell). They are therefore not counted as breaks; the lookup's own versions (`seamraw`, `nocentrecap`) are.

## 5. Validation (frozen worktree `a78fb50`, `python3 -m http.server 8899` from that tree)

28 Nov 21:45:05–23:06:52 UTC (23:45–01:07 SAST; clock readings from the run log `summary.txt`).

| Check | Result |
|---|---|
| `build_minirf.py --check` | committed file equals the rebuild byte for byte (1,032,247 B, `7d5a09c8…`) |
| `test_build_minirf.py` | **38/0** |
| `break_build_minirf.py` | **11 of 11** mutants caught |
| **`moon-minirf-ui`** | **113/0** |
| Mini-RF page breaks | **29 of 29 caught**, each `exit=1` with its pattern applied (`applied=1`), none crashed. Failing checks per break: seamraw 1, halfdown 3, transpose 15, flip 14, shift 13, outside 1, nocentrecap 1, nopin 1, nogzpin 1, nosize 1, nocell 4, nocount 1, nopayload 1, noplanepin 1, nofloat 8, noreserved 1, top 2, bottom 2, nopad 4, nohi 3, noprecision 1, interp 1, late 2, leak 2, nosave 2, norestore 1, noleavecancel 1, deadline 4, noice 1 |
| Moon, Sky, Sun | moon-lamp-ui 107, moon-lend-ui 89, moon-diviner-ui 178, moon-globe 67, moon-lit 138, moon-lro-path 68, moon-lroc-ui 78, moon-crater-ui 51, sky-moon-texture-ui 197, skycraft-ui 77, sun-globe 103, **moon-height-ui 110** (retained LOLA source), moon-light 27: all 0 failed |
| animals-tab-ui | 309/6: its six 13e `moon.html` byte comparisons only (below); the same six lines as on `b6437a7` |

Breaks ran two at a time (this container has 2 CPUs and 8 GB).

The first build, `b6437a7`, was validated the same way (28 Nov 20:53–21:35 UTC). Builder check, 38/0, 11/11, moon-minirf-ui 113/0, moon-lamp-ui 107, moon-lend-ui 89, moon-diviner-ui 178, moon-globe 67, moon-lit 138, moon-lro-path 68, moon-lroc-ui 78, moon-crater-ui 51, sky-moon-texture-ui 197, skycraft-ui 77, sun-globe 103, moon-height-ui 110 (retained LOLA source), moon-light 27: all 0 failed. animals-tab-ui 309/6 (the moon.html pins, below). Its 29 page breaks ran in an earlier pass, two at a time after a first five-wide pass ran out of memory and was discarded: 28 caught and `top` behaviour-equivalent, as above.

**animals-tab-ui on a preview:** the six failures are its 13e byte comparisons of `moon.html` against the LAMP, LEND-rounding, LEND, CRaTER and LROC baselines and against main. They fail because this branch changes `moon.html`. Moving those pins is release-candidate work, as your recheck says. Nothing else in that suite fails.

## 6. Performance (measured, scoped)

Headless Chromium with SwiftShader in this container, not a phone or a hardware renderer:
- `a78fb50`: decode and check 233–347 ms. First paint: 495 ms in one browser context, 6,897 ms in another.
- The slow figure is not specific to this layer. On the same tree, in one context LAMP then Mini-RF took 1,277 ms then 7,060 ms; in another, Mini-RF then LAMP took 1,399 ms then 7,051 ms. The second large map drawn in a page is the slow one, for either layer. All are inside the 15 s deadline in this environment. No phone or real-GPU figure is claimed.
- `b6437a7`, before the speed-up: first paint 7,087 ms on a desktop viewport and 607 ms on a second, narrow context. Decode and check took 253–333 ms.

## 7. Not verified (item 11)

The following were not done: a real phone, Safari, a screen reader, a verified hardware renderer, or a live-site check (nothing is deployed). The viridis ramp was chosen here: the proposal fixed the scale ends but not the colours. It was picked for perceptual order and colour-blind legibility, and it avoids white and pale blue, which could read as ice. It is a display choice for your review.

## 7a. Evidence

- `reviews/evidence/2026-11-28-moon-minirf-ui-logs.tgz` (sha256 `1f5443ff…d06d80bc`): run scripts, `summary.txt`, every suite and break log for `a78fb50` and `b6437a7`, the 29-break summary, and screenshots (desktop and 360 px globe and legend).
- The same files, with the candidate's changed files at `a78fb50`, are in the Mac review folder, listed in SHA256SUMS.

## 8. For GPT's review

- Candidate **`a78fb50`**; asset `7d5a09c8…` (gzip) / `1762a5b4…` (raw); plane `12bda4ca…`.
- Please check:
  - the frozen format (§3) and the page's checks against it (§2);
  - the seam correction and its tests (§2, §4);
  - the controller coverage (§4 C);
  - the wording against §9.4 and your notes;
  - the ramp choice (§7);
  - the disclosed behaviour-equivalent breaks (§4).
- Release-candidate work after your review and Chad's go: the Sources entry and `sources.html#moonminirf` Details (with the §6 archive observations and the studies attributed by name), REGISTER, the carried LAMP "included in" wording, Animals pins, the served manifest and the full validation.
