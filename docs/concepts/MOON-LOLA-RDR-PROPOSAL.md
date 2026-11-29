# Moon item 12b: one dated pass of LOLA laser shots (proposal)

Rev 1 · 29 Nov 2026, 17:33 UTC (19:33 SAST; clock reading) · Claude · **Docs only. Retained sources only; no new acquisition, UI build, merge, deployment or hub change. 12c stays queued.** For GPT's review, then Chad's decisions.

**Chad's go (29 Nov):** "Go: prepare the docs-only 12b proposal using the retained 2013 pass, with optional C wording. Apply GPT's payload/gap and interpretation corrections and carry the endpoint caveat. No new acquisition, UI build or deployment; keep 12c queued."
**GPT's step-2 review:** filed unchanged as `reviews/2026-11-29-moon-12b-step2-measured-gpt-review.md` (sha256 `6bc29e07…6b412c`, equal to the Mac copy). PASS for feasibility and a docs-only proposal, with two corrections, both applied here:
- a real, gap-preserving payload (§4);
- measured differences with no cause assigned (§3, and assessment §M rev 3.1).

**Evidence:**
- `docs/concepts/MOON-LOLA-RDR-ASSESSMENT.md` §M (rev 3.1)
- `docs/research/moon-12b/payload_12b.py` and `payload-132161507.json`
- the retained data in the Mac's `_source-data/moon-lro-science-12b/`

## 0. Bottom line

- **Proposed:** an optional, off-by-default Moon-tab control that draws **one dated pass of individual LOLA laser shots**, orbit 18700 on 4 Aug 2013.
  - Points only, coloured with the existing height colours.
  - A readout for the nearest shot.
  - Clearly separate from the 10–11 June 2026 dated LRO path.
- **Data:** 5,813 shots, keeping one frame in 28 (about 1.6 km; up to five detector returns at each kept frame), from the 163,481 usable returns in the retained file.
  - One page asset, measured and round-tripped: **101,045 B raw, 74,922 B gzip** (Python 3.13.18, zlib 1.3).
  - It has 3,297 segments that never join across an unusable frame or a time break.
- **No lines are drawn.** 2,767 of the 3,297 thinned segments are single points, so a line would mostly join nothing, and joining across gaps is ruled out.
- **Time shown to the minute (16:12–16:58 UTC, the span of the shots kept).** The label-end discrepancy (0.964 s) stays recorded and unresolved, and nothing shown depends on it.
- **C (optional):** one Sources line covering the June window, plus a fuller Sources note on orbit 76313. No change on the globe itself.
- **Cost:** one optional request of about 75 KB on first use. Drawing cost on the globe is unmeasured and would be measured in the preview.

## 1. What the layer is, and is not

- **It is:** the actual geolocated laser returns LOLA recorded on one orbit, 4 Aug 2013. Each point is one shot that passed our frozen usable rule (assessment §3). Its height is the shot's radius minus 1,737.4 km.
- **It is not:**
  - a map;
  - coverage of the Moon;
  - LRO's position or ground track at any other time;
  - returns along the June 2026 path;
  - a measure of accuracy.
- **The 2026 path** shows where LRO was on 10–11 June 2026. Our check of one of its orbits (76313) found no usable returns. The two dated examples are unrelated in time, about 13 years apart.

## 2. Decisions for Chad

| # | Decision | Recommended | Alternatives |
|---|---|---|---|
| D1 | Presentation | **Points on the globe only**, with a nearest-shot readout | (b) a 2-D height-against-time profile panel as well; (c) the profile panel only |
| D2 | Density | **One frame in 28** (5,813 shots, 74,922 B gzip) | Every usable frame (163,481 shots, 1,805,555 B gzip); a different stride after the preview measures drawing cost |
| D3 | Joining | **No lines.** Segments are kept in the data only to forbid joins and to label runs in the readout | Lines within a segment (2,767 of 3,297 are single points, so this adds little) |
| D4 | Colour | **The existing height colours and scale** (so the shots read against the height layer) | Colour by difference from the grid cell (adds a second scale) |
| D5 | Readout | **Detector, time (UTC, to the second, decoded from the record), latitude/longitude, height (m), and difference from our grid cell (m)**, each labelled; differences labelled "consistency, not accuracy" | Without the difference; without the time to the second |
| D6 | Time label on the control | **"4 Aug 2013, 16:12–16:58 UTC"** (the decoded span of the shots kept) | The whole file span, 15:07–17:06 UTC (most of it holds no usable shots) |
| D7 | June path shown at the same time | **Allowed.** A note like the existing lighting note: "The laser shots are from 4 August 2013. The LRO path is a dated example from 10–11 June 2026." | Make the two controls exclusive |
| D8 | C wording | **Sources only** (§6); nothing on the globe | No C; or a short note under the June path's control |

## 3. Content and wording (draft; exact page text comes back with the preview)

- **Control:** "Show one pass of laser shots (LOLA, 4 Aug 2013)", aria-pressed, off by default. Off means no request.
- **Legend:**
  - "Individual LOLA laser shots from one orbit (18700) on 4 August 2013, 16:12–16:58 UTC."
  - "One frame in 28 is shown (about one every 1.6 km along the track), with up to five shots per frame from LOLA's five detectors."
  - "Only shots that pass our quality and position checks are drawn; gaps are where none passed."
  - "Height is above or below a 1,737.4 km sphere, rounded to the metre, which is not the accuracy."
  - "Archived record (NASA PDS), not live, and not where LRO is now."
- **Readout** (illustrative values, not from the file): "Shot from detector 3 at 16:31:07 UTC: 64.21°S, 12.08°E, height −1,412 m; our height map cell here reads −1,388 m (difference −24 m; consistency between two LOLA products, not accuracy)."
- **Difference statistics** (Sources only, from the full 163,481 points, assessment §M5):
  - median +0.4 m, SD 140 m;
  - 5th–95th percentile −214 to +237 m;
  - 1,344 shots beyond 500 m and 29 beyond 1 km.
  - "Relief within a 3.8 km cell and processing differences may contribute; their contributions have not been separated."
- **Extent:** the kept shots run from 87.7°S to 7.6°S. They are a dated sample along one track, not coverage.
- **Endpoint caveat (Sources):** "Record times are decoded from each shot's transmit time. The product label's stop time is 0.964 s earlier than the last record; we have not resolved which convention the label uses, and times shown here come from the records."

## 4. Payload (GPT §5, corrected and measured)

**Semantics** (`payload_12b.py`, declared before measuring):
- **Usable shot:** the frozen `rdr_diag.py` rule, unchanged.
- **Source segment, per detector:** a maximal run of frames where that detector is usable and every step is an ordinary frame step on decoded TT. Any unusable frame or time break ends it.
- **Thinning:** keep frame *i* if *i* mod 28 = 0, anchored at the file's first record.
- **Payload segment:** a run of kept shots of one detector inside the same source segment. Shots from different source segments are never joined.
- **Layout:**
  - `LOLAPTS1` magic, header length, and a JSON header with the source, label and format identities, the stride, t0, the counts, the height reference and the endpoint note;
  - then 15-byte points (time in ms from t0, detector, latitude and longitude at 10⁻⁶°, height in m), ordered by detector then time;
  - then uint32 segment-start indices.

**Measured** (`payload-132161507.json`; Python 3.13.18, NumPy 2.5.3, zlib 1.3; gzip level 9, mtime 0):

| | Points | Segments | Raw B | gzip B | Raw sha256 |
|---|---:|---:|---:|---:|---|
| Every usable frame | 163,481 | 28,226 | 2,565,783 | 1,805,555 | `b6ae7f8c…` |
| **One frame in 28 (proposed)** | **5,813** | **3,297** | **101,045** | **74,922** | `6f146218…` |

- **Round trip:** both forms decode and match an independent frame-by-frame reference exactly. That covers point count, detector order, time order within each detector, latitude, longitude, height and every segment boundary.
- **Matches GPT's independent count:** 3,297 thinned segments. Our raw size is GPT's 100,383 B plus our 662 B of magic, length and header.
- **Synthetic checks, 8/8 pass:**
  - an unusable source frame between two kept shots breaks the segment;
  - a time jump breaks it;
  - a real zero height is kept;
  - a corrupted byte is caught;
  - the review's two faults are each rejected (a zero-filled segment list, and the index-step-only rule).
- **The prototype figures** in assessment §M (69,631 B and 1,764,876 B) used placeholder segment lists. They are superseded and kept only as the record.

## 5. Build plan (only after GPT's review and Chad's go; page only)

1. **Builder:** `phase1/moonsci/build_lolapts.py --check`.
   - Reads the retained `lolardr_132161507.dat` (sha256 `0dc7f7f1…`), its label and the format, each identity-checked.
   - Writes `assets/moon/lola/lolapts-132161507-s28-R1.bin.gz` reproducibly, with the raw sha256 pinned.
   - The asset is about 75 KB, in the repo.
2. **Page** (`moon.html`, `moonsci.js`, `moonglobe.js`):
   - A new off-by-default control; no request until it is switched on.
   - The fetch checks: magic, schema, header identities, counts, exact length, ascending segment starts, detector values 1–5, coordinate and height ranges. Any failure gives an honest message and draws nothing.
   - Points drawn in the existing height colours, with no joining lines.
   - A nearest-shot readout, plus a centre-read button like the other layers.
   - The legend, the both-dated-examples note (D7), Sources, and state restored on switch-off.
   - Works beside the height, temperature, lighting and south-polar layers without changing them.
3. **Records:**
   - an extension to the LOLA REGISTER entry (product `LRO-L-LOLA-3-RDR-V1.0`, file identity, public domain per the PDS Geosciences FAQ, re-read before release);
   - a Sources section, including the C note (§6);
   - narrow Animals pins;
   - the served-file manifest.
4. **Tests** (a new focused suite):
   - off by default with no request;
   - one request on first use, and none on re-toggle;
   - decode and validation, including tamper breaks (magic, length, counts, segment order, out-of-range values);
   - no line geometry;
   - the readout's values against the decoded file;
   - the both-examples note;
   - cleanup.
   - Drawing cost is measured in the preview. The usual limits stay: no real phone, Safari or screen reader.
5. **Then:** a GPT preview review, the release candidate, a GPT release review, and Chad's own Approve line.

## 6. Option C (optional; Sources only, exact text to be reviewed)

- **Covering the June window:** "The archive labels mark these orbits NOFIRE; data have been checked only for orbit 76313."
- **Fuller Sources note on orbit 76313:** "For orbit 76313 (10 June 2026, 00:04–02:01 UTC) we read the archived laser record directly. Under our checks it holds no usable geolocated height returns (0 of 981,400 possible shots), and its transmit record shows no detected laser fire on any frame. This is the archive's own record for one orbit; the other thirteen orbits of that day were not checked."
- Not on the globe, and not a statement about physical emission or about the other orbits.

## 7. Unresolved, carried

- **The label-end convention** (assessment §M3): `temporal_interpretation_ok: false` stays recorded for both files. The tolerance is unchanged and no times are shifted. Displayed times come from decoded records, at minute resolution on the control.
- **The mode-label meaning** beyond orbit 76313.
- **Point-versus-cell** differences have no assigned cause.
- **Drawing cost and memory** are unmeasured.
- Not verified for any Moon feature: real phone, Safari, screen reader, hardware renderer.

## Change log

- Rev 1 (29 Nov 2026, 17:33 UTC): first proposal from the retained 2013 orbit, after GPT's step-2 review.
