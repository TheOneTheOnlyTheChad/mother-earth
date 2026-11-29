# Moon item 12b: one dated pass of LOLA laser returns (proposal)

Rev 2 · 29 Nov 2026, 17:46 UTC (19:46 SAST; clock reading; rev 1 17:33) · Claude · **Docs only. Retained sources only; no new acquisition, UI build, merge, deployment or hub change. 12c stays queued.** For GPT's recheck, then Chad's decisions.

**Chad's go (29 Nov):** "Go: prepare the docs-only 12b proposal using the retained 2013 pass, with optional C wording. Apply GPT's payload/gap and interpretation corrections and carry the endpoint caveat. No new acquisition, UI build or deployment; keep 12c queued."
**Chad, relaying GPT's rev 1 review:** "Revise before build, bro. The corrected payload checks out, including its raw hashes and gap markers. Three contracts need finishing: Difference readout … Selection … Integration … No new acquisition is needed."
**GPT's proposal review (rev 1):** filed unchanged as `reviews/2026-11-29-moon-12b-proposal-rev1-gpt-review.md` (sha256 `527158e8…a08b0c`, equal to the Mac copy). REVISE before UI build: R1 grid dependency, R2 selection and coexistence, R3 loading and validation, plus wording.
**Evidence:**
- `docs/research/moon-12b/payload_12b.py` (rev 2 adds the embedded comparison cell; 11/11 synthetic checks)
- `payload-132161507.json`
- `docs/concepts/MOON-LOLA-RDR-ASSESSMENT.md` §M (rev 3.1)

## 0. Bottom line

- **Proposed:** one off-by-default Moon-tab control showing **one dated pass of LOLA detector returns**: orbit 18700, 4 Aug 2013, about 16:12–16:58 UTC.
  - Drawn as enlarged position markers in the existing height colours, with no lines.
  - A grouped readout for the selected laser frame.
  - Separate from the June 2026 dated LRO path.
- **R1:** each point now **carries its containing grid-cell height** from the pinned 8 ppd plane.
  - The difference readout needs no 6.93 MB grid download and does not switch the height map on.
  - Thinned asset: **5,813 points, 3,297 segments, 113,113 B raw, 81,329 B gzip** (Python 3.13.18, zlib 1.3; this is a prototype measurement, and the production build pins its own bytes).
  - The cell taken from the stored coordinates equals the cell from the native coordinates for **all 5,813** points.
- **R2:** picking is bounded and visible-only (§4). The up-to-five returns of one frame are read as a group, with "next return" cycling. Keyboard access is by stepping along the pass. Click handling becomes additive, so the science readouts keep working.
- **R3:** an explicit load, cancel and validation contract (§5), with one 20 s deadline and a generation token. A late completion is discarded, and the layer owns its resources.
- **Opening or closing the layer changes nothing else:** not the camera, "Lit as now", Earth view, the science map, the June path or the LROC locator. An explicit "Turn to the pass" button is offered.

## 1. What the layer is, and is not (wording corrected per GPT §2)

- **It is:** LOLA detector returns (spots) recorded in laser frames on one orbit, 4 Aug 2013.
  - Each drawn point is one return that passed our frozen usable rule (assessment §3).
  - Its height is the return's radius minus 1,737.4 km, stored in whole metres.
- **Thinning:** only every 28th frame of the file is eligible, about once a second, or about every 1.6 km along the track.
  - An eligible frame contributes up to five detector returns.
  - Some eligible frames and detectors have no accepted return.
  - A lack of points therefore reflects both the thinning and the quality checks.
- **It is not:**
  - a map;
  - coverage;
  - LRO's position at any other time;
  - returns along the June 2026 path;
  - a separate count of emitted laser pulses;
  - a measure of accuracy.

## 2. Decisions for Chad

| # | Decision | Recommended (GPT concurs except where noted) | Alternatives |
|---|---|---|---|
| D1 | Presentation | Points on the globe only | Add a 2-D height-against-time profile |
| D2 | Density | One frame in 28 (5,813 returns, 81,329 B gzip with cells) | Every usable frame (163,481 returns; 1,954,456 B gzip with cells) |
| D3 | Lines | None | Lines within segments (2,767 of 3,297 are single points) |
| D4 | Colour | The existing height colours and scale | Colour by difference |
| D5 | Difference readout | **Kept, using the embedded cell (R1 option 1, GPT's preference)** | R1 option 2 (load the grid lazily: +6,933,600 B, or +9,061,137 B with the picture); option 3 (omit until a grid is loaded) |
| D6 | Time label | **"about 16:12–16:58 UTC"** (nearest minute; first and last kept returns 16:11:58.374 and 16:58:18.374 UTC, decoded) | The enclosing minutes "16:11–16:59 UTC" |
| D7 | June path at the same time | Allowed, with a note naming both dates (§4.6) | Exclusive controls |
| D8 | C wording | Sources only (§7) | No C |
| D9 | Turn-to-pass | **A separate button**, "Turn to the 2013 pass"; opening the layer does not move the camera | Turn automatically on open |

## 3. R1: the comparison cell

**Schema `LOLAPTS2`** (`payload_12b.py` `encode2`), little-endian:
- `LOLAPTS2` magic, uint32 header length, UTF-8 JSON header;
- then 17-byte points: `t_ms` u32, `det` u8, `lat_e6` i32, `lon_e6` i32, `h_m` i16, `cell_m` i16;
- then u32 segment starts.

**The header** carries:
- the source, label and format identities;
- the stride, t0 TT and t0 UTC (decoded);
- the counts;
- the height reference, the longitude convention and the label-end note;
- `comparison_grid` (file `ldem8-v31-m-R1.i16.gz`, raw sha256 `80decf67…`, raw 8,294,400 B, gz sha256 `d38d9a9f…`, gz 6,933,600 B);
- `cell_rule` and `difference_rule`.

**Rules:**
- **Cell:** the containing 0.125° cell of the **stored** 10⁻⁶° coordinates, with longitude normalised to 0–360°. The same rule as the live height readout's grid indexing.
- **Measured for the proposed thinned file:** stored and native coordinates give the same cell for 5,813 of 5,813 points.
  - For the full file, 2 of 163,481 differ. The rule is the stored coordinates, and the count is recorded.
- **Withheld cells** (north of 89.5°N) would be stored as −32768 and read as "withheld", never as a height. None occur in this pass.
- **Difference shown** = `h_m − cell_m`, both whole metres as stored and as shown.
  - Thinned: median 0 m, 1st–99th percentile −374 to +386 m, extremes −734 / +732 m.
  - The full-pass statistics in Sources describe all 163,481 returns and are labelled as such.
- **Fixed to that grid version.** A later height-map release does not silently change this comparison: the readout names "V3.1 0.125° grid (our height layer as of 29 Nov 2026)".
- No colour sampling of any displayed texture is ever used to recover a height.

**Measured** (`payload-132161507.json`):

| | Points | Segments | Raw B | gzip B | Raw sha256 | gzip sha256 |
|---|---:|---:|---:|---:|---|---|
| rev 2, one frame in 28 (proposed) | 5,813 | 3,297 | 113,113 | 81,329 | `f56c5281…` | `41bdfe57…` |
| rev 2, every frame | 163,481 | 28,226 | 2,893,187 | 1,954,456 | `5d146322…` | `1f985ea2…` |
| rev 1 thinned (historical prototype) | 5,813 | 3,297 | 101,045 | 74,922 | `6f146218…` | n/a |

- **Checks:** both rev 2 forms round-trip against the independent frame-by-frame reference (all rev 1 field checks plus the cell values).
- **Synthetic checks, 11/11** (rev 1's 8 plus three new):
  - the cell is carried;
  - native and stored coordinates agree on the synthetic case;
  - a withheld cell is stored as −32768.
- **The production builder pins its own compressed bytes and environment.** The rev 1 hashes stay as the prototype record.

## 4. R2: selection, markers and coexistence

### 4.1 Markers

- One `THREE.Points` object owned by this layer, added to the globe scene and removed and disposed on switch-off.
- Fixed screen-size glyphs (4 px, 7 px for the selected point), labelled in the legend as **"enlarged position markers, not footprint size or coverage"**.
- **Height convention:** each glyph sits at a **fixed visual offset** of 0.3% of the radius above the unchanged reference-sphere mesh (about 5 km at globe scale), whatever its height.
  - Height is shown by colour and the readout, never by radial position.
  - This is not terrain displacement (12c stays queued).
- The selected frame gets a white outline ring, so it stays visible when its colour matches the height map underneath.
- The layer has its own small legend, shown while any science map is also displayed.

### 4.2 Picking (click or tap)

- **Eligible:** only markers on the side facing the camera, where the surface normal points toward the camera (dot product > 0).
- **Distance:** in screen pixels from the click to the marker's projected position.
- **Threshold:** 12 CSS px (touch: 20 CSS px).
- **The nearest eligible marker wins.** Ties go to the earlier time, then the lower detector number.
- **Nothing within the threshold:** the shots readout shows "No laser return within reach of that point." The click then passes on to the science readout as before (§4.4).
- Far-side markers can never be selected.

### 4.3 The grouped frame readout, and access to overlapping returns

- **Selecting any marker selects its laser frame.** That frame's returns, up to five, are 12–75 m apart (median 28 m), well below one screen pixel at globe scale, so they are not visually resolved.
- **The readout says so:** "Laser frame at 16:31:07 UTC — 3 of 5 detector returns passed our checks".
- **It then lists the frame's returns,** one line each:
  - detector;
  - latitude and longitude to 0.01°;
  - height (m);
  - V3.1 cell height (m) and difference (m), labelled "consistency between two LOLA products, not accuracy".
- **Kept frames:** 2,070 in total. 678 have one return, 446 two, 146 three, 195 four and 605 five.
- **"Next return in this frame"** cycles the outline among the frame's returns, for users who want to step through them.
- **Centre read:** a "Read laser return nearest the centre" button selects the nearest eligible marker to the screen centre within 24 CSS px. The readout states the distance from the centre point in km. If none is within reach it says so; it never reaches for a remote or far-side marker.
- **Keyboard and text alternative:**
  - "Previous frame" and "Next frame" step through the pass in time order, select each frame, and turn the globe to it (an explicit step action, never automatic). They work without a pointer.
  - The readout region is `aria-live="polite"`.
  - The legend gives the pass summary in text: date, time span, latitude span 87.7°S–7.6°S, counts and thinning.

### 4.4 Click ownership (fixing the single-callback hook)

- **Today** `MoonGlobe.height.onClick(cb)` holds one callback, used by the science layers (`moonsci.js` line 726).
- **Proposed:** replace it with an ordered dispatcher, `onClick(cb, {priority})`, which returns an unsubscribe function.
  - The shots layer subscribes at a higher priority. It consumes the click only when it selects a marker; otherwise the click passes to the science handler unchanged.
  - Unsubscribing on switch-off restores exactly the earlier behaviour.
- **Tests:**
  - the height, temperature, LEND, LAMP and Mini-RF readouts still work with shots on (away from markers) and after shots are off;
  - no handler leaks after an on/off cycle.

### 4.5 Effects of opening and closing

- **Opening:** no change to the camera, "Lit as now", Earth view, the science map, the June path (`pathsData`/`labelsData`) or the LROC locator.
- **Closing:** disposes only this layer's object, legend, readout and click subscription.
  - It never restores an earlier camera or lighting state over a later user choice.
  - It never clears the LRO paths or labels, the LROC ring or the science texture.
- **"Turn to the 2013 pass" (D9)** moves the camera to the pass's mid-point once, on request. It is not linked to the June time slider.

### 4.6 The both-dated-examples note (D7)

- **Shown only while both the shots layer and the June path are on:** "The laser returns are from 4 August 2013. The LRO path is a dated example from 10–11 June 2026. The two are unrelated in time."
- Removed as soon as either is switched off. The existing lighting note is unchanged.

## 5. R3: load, cancel and validation contract

- **States:** off → loading → shown, or failed. Off by default, and **no request until the control is opened**.
- **One deadline of 20 s** covers fetch, gzip decode, validation and geometry preparation. There is one `AbortController` and one generation token per open.
- **Cancel:** pressing the control while loading cancels. A late completion with an old token is discarded. It cannot draw, re-open the layer, alter the science map, leave a click subscription or leak geometry or materials.
- **Failure:** "Laser returns unavailable — [reason]. Everything else works as before." The control stays operable and closes cleanly. Retry is by switching it on again.
- **Globe not ready, or the globe library failed:** the control is disabled with the page's existing globe message, the same pattern as the science layers' `ready()` check. If the globe becomes ready later, it is enabled.
- **Cache:** after a first successful validation, the decoded arrays are kept in memory for re-entry on the page, with no second request. The HTTP cache is left to the browser. The geometry is rebuilt on each open and disposed on each close.
- **Validation before anything is drawn:**
  - **File identity:**
    - the exact gzip length and sha256, pinned in the page (the production values from the builder);
    - after decoding, magic `LOLAPTS2`, header length within bounds, and valid UTF-8 JSON;
    - the schema, stride, counts, source, label, format and grid identities each equal the pinned values;
    - the exact total length equals header + 17 × points + 4 × segments.
  - **Points:**
    - `det` is 1–5;
    - `t_ms` is strictly increasing within each detector and within 0 to 7,200,000;
    - t0 is finite;
    - `lat_e6` is within ±90°, and `lon_e6` within [−180°, 180°);
    - `h_m` is within −12,000 to +12,000 m;
    - `cell_m` is within the same range, or exactly −32768;
    - a stored zero height is valid.
  - **Segments:**
    - they start at 0, strictly increase and stay in range;
    - each segment holds one detector, in increasing time order;
    - the points are ordered by detector then time.
  - **Any failure:** the "failed" state, with nothing drawn.
- **Builder** (`phase1/moonsci/build_lolapts.py --check`, at build):
  - **enforces** the input pins: source `.dat` sha256 `0dc7f7f1…` and length 50,971,648; label `b588175a…`; format `62855a24…`; grid raw `80decf67…`;
  - runs the frozen rule, writes the asset reproducibly, and re-decodes it against the frame-by-frame reference.
  - The research scripts are not the production validator.

## 6. Wording (draft; exact text comes back with the preview)

- **Control:** "Show one pass of laser returns (LOLA, 4 Aug 2013)".
- **Legend:**
  - "Individual LOLA detector returns from one orbit (18700) on 4 August 2013, about 16:12–16:58 UTC (times decoded from the records)."
  - "Only every 28th laser frame is eligible (about one each 1.6 km along the track); each can give up to five detector returns, and only returns that pass our quality and position checks are drawn, so a lack of points reflects both thinning and the checks."
  - "Markers are enlarged positions, not footprint size or coverage; height is shown by colour above or below a 1,737.4 km sphere, rounded to the metre (not the accuracy)."
  - "Archived record (NASA PDS), not live, and not where LRO is now."
- **Readout:** as in §4.3. Differences are labelled "consistency between two LOLA products, not accuracy".
- **Sources:**
  - the full-pass statistics (163,481 returns; median +0.4 m, SD 140 m; 5th–95th −214 / +237 m), with "relief within a 3.8 km cell and processing differences may contribute; their contributions have not been separated";
  - **the endpoint caveat:** "Times come from each record's decoded transmit time. The product label's stop time is 0.964 s earlier than the file's last record; we have not resolved the label's convention, and second-resolution times here are not a statement of absolute timing accuracy. The returns shown end at 16:58:18 UTC, well before the file's end."

## 7. Option C (optional; Sources only)

- **Covering the June window:** "The archive labels mark these orbits NOFIRE; data have been checked only for orbit 76313."
- **Orbit 76313:** "For orbit 76313 (10 June 2026, 00:04–02:01 UTC) we read the archived laser record directly. Under our checks it holds no usable geolocated height returns (0 of 981,400 spot slots), and its transmit record shows no detected laser fire on any frame. This is the archive's own record for one orbit; the other thirteen orbits of that day were not checked."

## 8. Preview tests (after Chad's build go; page only)

- **Loading:**
  - off by default with no request;
  - one request on first open, none on re-entry;
  - cancel while loading;
  - a late completion discarded;
  - the deadline;
  - failure and recovery;
  - the globe-not-ready path.
- **Validation tamper breaks** for each rule in §5.
- **Picking:**
  - bounded, with the threshold, ties and the "nothing within reach" result;
  - far-side markers rejected;
  - centre read within 24 px, with the stated distance;
  - frame grouping and "next return";
  - keyboard frame stepping.
- **Coexistence:**
  - all science readouts work with shots on and after off;
  - "Lit as now", Earth view, the June path, the LROC ring and the camera are untouched by open and close;
  - the D7 note's appearance and removal.
- **Drawing:** the marker offset, size and outline; no line geometry; resources disposed.
- **The difference readout** equals `h_m − cell_m` from the decoded file. No grid request is made by this layer.
- **Measured on the exact preview:** draw cost, and load-and-apply time. Phone, Safari and screen-reader testing stay unverified.

## 9. Build plan, unchanged in shape

1. Builder and asset.
2. Page: `moon.html`, `moonsci.js` (dispatcher), `moonglobe.js` (dispatcher and Points layer).
3. REGISTER extension (LRO-L-LOLA-3-RDR-V1.0; public domain per the PDS Geosciences FAQ, re-read before release).
4. Sources section, Animals pins, served-file manifest.
5. Then a GPT preview review, the release candidate, a GPT release review, and Chad's Approve line naming the commit.

## 10. Unresolved, carried

- The label-end convention (`temporal_interpretation_ok: false`, unchanged).
- The mode-label meaning beyond orbit 76313.
- No assigned cause for point-versus-cell differences.
- Drawing cost and memory unmeasured.
- 2 of 163,481 full-pass returns change cell between native and stored coordinates (none in the proposed thinned file).
- Not verified: real phone, Safari, screen reader, hardware renderer.

## Change log

- Rev 1 (29 Nov 2026, 17:33 UTC): first proposal.
- Rev 2 (29 Nov 2026, 17:46 UTC):
  - GPT's rev 1 review filed.
  - R1: embedded comparison cell (`LOLAPTS2`, measured 81,329 B gzip thinned; native and stored cells agree for 5,813 of 5,813).
  - R2: markers, bounded picking, grouped frames, keyboard stepping, additive click dispatch, effects of open and close, the D7 note.
  - R3: load, cancel and validation contract, and the builder's enforced pins.
  - Wording: thinning versus quality, "detector returns", "about 16:12–16:58", the endpoint caveat, "spot slots".
  - D9 added.
