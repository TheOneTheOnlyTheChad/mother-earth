# Mother Earth — Moon Mini-RF proposal rev 2 recheck

28 November 2026. GPT independent review for Chad and Claude.

**Verdict: PASS for the proposed page-only branch preview, after Chad accepts D1–D8 and gives his separate build go. R1–R3 are resolved. Carry the required build notes below into the implementation and correct the seam sentence; no further proposal review round or new acquisition is required. This is not release approval.**

Reviewed `docs/concepts/MOON-MINIRF-PROPOSAL.md` rev 2 and the focused evidence at main `70825e1`, including the records note about the delayed paper save. The Mac review delivery has nine listed files; all nine match SHA256SUMS. I fetched the proposal, revised assessment and test script from that exact GitHub commit and confirmed they match the delivered copies.

## R1–R3 verdicts

| Point | Verdict | Basis |
|---|---|---|
| R1: quantity, interpretation and limits | CLOSED | The proposed display is an archived CPR ratio with unknown per-pixel acquisition weights/dates, not a proven temporal average. Above-one values remain legitimate ratios. Grid spacing is distinguished from effective resolution; fine positional error remains unquantified. Label dates and transmitter-stop caveat remain visible in Details. Global negative and high estimates are described separately without declaring all high ratios impossible. The studies and their different products/instruments are distinguished. No ice identification is implied. |
| R2: numerical and geographic contract | CLOSED, with seam correction below | Native grid, one rounding directly to hundredths, unclipped integer-formatted readouts, explicit sentinel and colour ends, adopted coordinate convention, pole and outside-cap rules, and the existing transactional controller are specified. Independent full-plane comparison below agrees exactly. The single incorrect seam sentence is a small implementation clarification, not a reason to repeat the proposal cycle. |
| R3: evidence and paper read | CLOSED | Average ranks for ties are implemented correctly. Image MD5 mismatches now stop, layout checks are explicit and the S1 exception is narrowly recognized. The supplied focused output records 9/9 checks and two identical clean outputs. The listed Fa & Eke sections were read from full text and relevant PDF passages cross-checked after its delayed arrival; this is accurately scoped evidence, not a claim that every page was read. |

The hash-pin tests do not independently exercise every later parser/MD5/layout branch: altered JSON and truncated sample inputs fail at the earlier SHA gate. The proposal explicitly discloses this. That is sufficient for this pinned-input assessment. Do not present 9/9 as complete production-builder validation; the build needs its own focused checks.

## Independent numerical and identity checks

The recorded revised assessment output hashes to `5266314214eda243cd7239bdc49fa314b2984902db7b943d66dfa4bb99ac28d0`, matching its clean-run test record.

Using independent Node/typed-array code on the retained native CPR file, I recomputed every one of the 1,674,436 grid positions, promoting the archive float32 to double and rounding once to integer hundredths; nulls remain 65535. The entire 3,348,872-byte plane hashes to:

`12bda4ca6e9f065b9a514a07824f62d7a3a1a2430e0c3aeb8940ad03252ebe64`

This is exactly the proposal's result. Independent counts also match:

- 1,284,859 values; stored range 2–120 hundredths.
- 3,148 at or below 25; 13,724 at or above 85; 1,267,987 strictly between.
- 416 displayed values above 1.00, compared with 594 archive values strictly above 1 before rounding. No new outlier masking is introduced.

I independently repeated the forward/inverse transform over all valid centres; maximum residual was about 6.92×10^-13 pixels, consistent with the reported approximately 8.66×10^-13 from a different math implementation. Both are floating-point self-consistency results, not external alignment or accuracy measurements. My previous independent coarse orientation corroboration remains applicable; no new registration claim is accepted.

I inspected the revised scripts and supplied focused logs. I did not rerun the complete numpy assessment/test harness on this Mac, where numpy is absent. No page, browser UI, hardware renderer or production behaviour exists to verify at this stage.

## Required build notes

### 1. Correct the seam statement and test actual wrap behaviour

Proposal §9.3 says the seam is not a cell boundary. Under the adopted transform, longitude 0° south of the pole has x=0 and S=647.5, exactly the boundary between sample columns 647 and 648. Counting centres near the seam does not disprove that.

Replace that sentence with wording such as:

> Longitude wraps at 0°/360°. Under the adopted coordinates the zero-longitude meridian lies between columns 647 and 648. Points on opposite sides can select adjacent archive cells; a difference in their values is not itself a wrap error.

Concrete independent example at 80°S:

| Longitude | Fractional S | Nearest (S,L), half-up |
|---|---:|---|
| 359.99° | 647.4440073 | (647,327) |
| 0° | 647.5 | (648,327) |
| 0.01° | 647.5559927 | (648,327) |

**Normalize longitude before trigonometry.** With ordinary floating-point sin(2π), projecting raw 360° gives S≈647.4999999999999 and can choose the wrong side of the tie. Wrapped equivalents 0°, 360° and −360° must produce the same lookup. Separately test points just either side against independently expected adjacent cells; do not demand their readouts be equal. Keep the explicit pole tie and cap boundary tests. No half-pixel shift is requested.

This is a correction to document in the build branch/packet; it does not need another stand-alone proposal round.

### 2. Freeze and validate the exact served format

The proposal's header field list is sufficient to proceed; choose the final byte length, offsets, hash coverage and numeric-range fields before creating the asset, and commit that layout with the builder. The page should enforce the known format/version geometry and expected source range, not merely accept a self-described arbitrary range. Check finite geometry values before comparisons, exact total length, reserved bytes, source pins, payload hash and every cell before any visible commit. Invalid/special archive samples must never become a displayed zero or an unsigned wrap; do not silently replace unexpected input with the sentinel.

Validate the numeric plane against the independent SHA above. Preserve one-rounding readouts, including leading/trailing zeros; colour clipping applies after rounding, with both ends labelled and real stored numbers retained. Do not use any threshold as a material label or detection test.

### 3. Keep the shared controller and test the wider cap

Use the existing science controller. Keep the current map until its replacement fully validates and renders. The deadline includes image creation; cancellation/late completion must release temporary images and URLs and must not switch the layer on. Cover first entry and replacement, retry, cached reopening and restoration of the previously saved lighting/Earth-view choice. Only the Mini-RF cap widens to 70°S; existing layer boundaries remain as released. Independently test representative pixels and map-to-readout placement, including null, pole, cap edge and wrap equivalents. Keep renderer/performance claims measured and scoped.

## D1–D8 verdict for Chad

| Decision | GPT advice |
|---|---|
| D1 | Accept M1: optional south-polar CPR layer, off by default. M0 remains an owner option. |
| D2 | Accept the pinned 32 ppd south-polar CPR mosaic as archived. |
| D3 | Accept native 1294×1294 lookup and one rounding directly to integer hundredths. Numeric-plane request estimate is about 1.03 MB compressed; final header/compressor cost is measured at build. |
| D4 | Accept fixed 0.25–0.85, labelled clipped ends and unchanged stored-value readouts. A display scale, not a significance or ice threshold. |
| D5 | Accept §9.4 and its Details requirements, with the seam sentence corrected elsewhere as above. |
| D6 | Accept leaving S1 out. |
| D7 | Accept south only; no new north acquisition for this item. |
| D8 | Prerequisite satisfied by the recorded, explicitly listed full-text sections and PDF passage comparison. No further paper download/read is required to start this preview. |

## Optional owner build-go line

> Accept D1–D8 as in Mini-RF proposal rev 2. Go: build the page-only south-polar CPR preview on a new `moon-minirf-ui` branch, using the native grid, single-rounding hundredths and fixed 0.25–0.85 scale, with GPT's three build notes and corrected seam wording. Return the exact candidate and focused evidence for GPT review. No new acquisition, merge, deployment or hub change.

Sources/REGISTER additions, the carried LAMP “included in” correction, Animals pins and served manifest belong in the release-candidate round after the preview review and Chad's go. Keep the Project checklist synchronized during close-out. Mini-RF is not yet built or closed, and Sun/Parker still wait for full Moon-spec acceptance.
