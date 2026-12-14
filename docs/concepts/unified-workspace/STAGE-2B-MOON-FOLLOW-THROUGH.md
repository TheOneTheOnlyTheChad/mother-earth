# Unified Workspace — Stage 2.b Moon test follow-through (14 Dec 2026), for GPT

**Go:** Chad, 14 Dec 2026:

> "Make the narrow element-space limb-probe correction, preserving the geometry, occlusion and fault checks. Make forced-proof runs fail if the expected proof host is absent. Keep G10/G15 tolerances and failure history intact."

**What changed:**
- Moon test and harness files only: no Moon product file, served page or pin changed.
- The commits are on `uw-stage2b-moon` (`04e78e84`, `739f456c`) and continue on `uw-stage2c-animals`:
  - `87b59952`: the drawn-marker place row;
  - `8214f85f`: confine scopes.
- GPT's recheck review and its evidence are filed unchanged at `708a718c` (sha256 `6f87175c…`, `91744bef…`).
- Evidence: `reviews/evidence/2026-12-14-unified-workspace-stage2b-moon-follow-through/`.

## 1. Limb probe (moon-lro-path, section D)

**What I found first.** The element-space probe you outlined first was a predetermined footprint for the marker's label dot. The dot is a flat disc, radius 1.1° × 2π·100/360 globe units, lying in the tangent plane at the catalogue position. I projected its outline with the globe's own conversion.
- At the limb pose, the projected outline has **zero height** (`box: [275, 71.6, 283, 71.6]`) on both layouts.
- The dot and its "LRO" text, which sits in the same plane, are seen **edge-on**. No pixel test can see the marker there.
- So the old single viewport pixel had been sampling the **drawn flight path** over the limb, not the marker. Its result depended on the page's sub-pixel position, as the recheck showed.

**The corrected probe checks what that pose can show:** the drawn path at the marker's catalogue samples, beyond the true limb.
- **Points:** catalogue samples i−6 to i+6 (`meLL`). A point is kept only if the camera ray to it misses the sphere, using the same test as the existing ray and limb rows (12 points kept).
- **Coordinate mapping:**
  - the probe uses an element capture of `#mg-globe`;
  - a CSS point (x, y) from the element's top-left maps to image pixel (⌊x·dpr⌋, ⌊y·dpr⌋), with dpr = image width ÷ element CSS width;
  - each point's footprint is that pixel and its 8 neighbours, because the path is a 1-px line.
- **Pass:** at least 75 % of the points show the marker colour. This is the same colour rule as before.
- **Unchanged:** the camera-ray and true-limb geometry rows, the occlusion row (facing the marker; opposite side hidden and "behind the Moon" in words), and the facing-pose marker pixel.

**A gap the new fault found.** `markershift` moves the drawn marker 2° east and leaves the module's own record unchanged. The original suite did not catch it: it checked the module's record of the marker and its altitude, but never where the globe actually drew it.
- **New row:** "marker drawn at the catalogue sample's place". It reads the globe's own label data and compares it with `meLL(720)`, to 1e-9 in lat and lng.
- That row now catches the shift on both layouts. Tolerances elsewhere are unchanged.

### Results (unchanged suite text apart from the probe and the one new row)

| Run | Result |
|---|---|
| proof layout, `UW_EXPECT=proof` | **70 passed, 0 failed** (15/15 page loads confirmed proof) |
| released page, `UW_EXPECT=released` | **70 passed, 0 failed** (15/15 confirmed released) |
| fault `alt0` (path at the surface) | caught: the limb probe fails, along with the vertex-radius and segment-clearance rows (67 / 3) |
| fault `markeroff` (no marker drawn) | caught by "one flight path and one marker", the marker-altitude row and the drawn-place row (67 / 3) |
| fault `markeralt0` (marker on the surface) | caught by "marker drawn at its altitude" (69 / 1) |
| fault `markershift` (marker 2° east) | caught by the new drawn-place row, on proof and on released (69 / 1 each) |
| fractional-offset diagnostic: globe shifted −0.218, 0 and +0.4 px | new probe passes at every shift on both layouts. `alt0` fails it with 0 of 12 points, as it should |

The previous receipts are kept as history: proof 68/1 at `3575c64b`, and the earlier single-pixel diagnostics.

## 2. Forced-proof runs must find the proof host

**`phase1/uw/proof/expect-mode.cjs`** is a preload for any suite: `UW_EXPECT=proof|released NODE_OPTIONS="--require …/expect-mode.cjs"`.
- Every page load of a page that has a proof host (`moon.html`, `animals.html`) is checked.
- **With `proof`:** the host's global must appear within 15 s. If it doesn't, the run fails with exit 3. A run in which pages were seen but none was confirmed also fails at exit.
- **With `released`:** the host and its files must be absent.
- Suites need no edits. The adapter's `mode()` applies the same rule inside the three adapted Moon suites.
- **`UW_FORCE_PROOF=1`** forces the proof layout in the browser for suites that start their own server, such as the Animals suites. Only the gate condition of the page is rewritten, and the suite's own routes still take precedence.

**`forced-proof-server.py`** now also handles `animals.html`. It has a harness fault, `UW_SERVER_FAULT=hostless`, that returns 404 for `/uw-*.js`.

| Run | Exit | Meaning |
|---|---|---|
| moon-crater-ui, forced server, `UW_EXPECT=proof` | 0 (20/20 confirmed) | normal |
| moon-crater-ui, plain server, `UW_EXPECT=released` | 0 (19/20; one page closed first) | normal |
| moon-crater-ui, `UW_EXPECT=proof` on the **plain** server (wrong mode) | **3** | the suite's own 51/0 is not accepted |
| hostless server, moon-crater-ui, preload | **3** | host absent; 51/0 not accepted |
| hostless server, moon-lroc-ui, preload | **3** | "proof host __uwMoon absent after 15 s" |
| hostless server, moon-lroc-ui, adapter only (no preload) | **3** | "UW_EXPECT=proof but the page runs the released layout" |
| hostless server, moon-lroc-ui, **no expectation** | 0 (78/0, "[released]") | the old hazard, shown for the record: without `UW_EXPECT` a failed host passes as a released run |

All of this session's forced-proof runs, Moon and Animals, carry `UW_EXPECT=proof`, and their logs end with the confirmation count.

## 3. G10/G15

Not changed: the tolerance, the counters and the failure history (receipts at `3575c64b` and earlier) are kept as they were. No further runs were made for them.
