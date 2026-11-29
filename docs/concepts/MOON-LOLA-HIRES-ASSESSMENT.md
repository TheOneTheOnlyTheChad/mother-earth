# Moon item 12a — higher-resolution LOLA grids: assessment

Rev 1 · 29 Nov 2026, 05:19 UTC (clock reading) · Claude · **docs only: no acquisition, build, merge, deployment or hub change.** For GPT's review, then Chad's classification.
Evidence: `docs/research/moon-12a/assess_12a_1.py` and `outputs/assess_12a_1.out.json` (retained sources only).

**Chad's go (29 Nov, relaying GPT's recommendation):** "File GPT's release review unchanged, then assess 12a first: higher-resolution LOLA grids. Docs only, reuse retained sources where possible, and explain what extra detail the current globe could actually show. Return the assessment for GPT review before any new acquisition or build. Keep 12b and 12c queued for their own bounded assessments. Then reconcile the full Moon checklist for my acceptance before Sun/Parker."

## 0. Bottom line

- **What the globe can show today is limited by its textures and the screen, not by the archive.** The live height layer reads a 0.25° grid (about 7.6 km north–south) and paints a 2048 × 1024 colour picture (about 5.3 km a pixel at the equator). The other science layers already paint 2880 × 1440 (8 pixels per degree, about 3.8 km rows). At the closest zoom one screen pixel is about 1.45 km (LROC assessment, 26 Nov).
- **So a finer grid helps up to about 8 pixels per degree (3.8 km) on today's globe, and a little beyond that only at the closest zoom.** Anything finer than about 1.5 km cannot be seen at globe scale.
- **There is real relief in that range.** On the retained south-polar 240 m DEM (76–88°S), going from 7.68 km to 3.84 km blocks adds 266 m RMS of height detail, and 44% of the 7.68 km blocks hold more than 500 m of internal relief at 3.84 km. Going further to 1.92 km adds little more (308 m RMS in total). On the live colour ramp (−9 to +11 km over 254 colours, about 79 m a colour step) that is a visible but modest change; the numeric readout gains more than the picture.
- **Recommended for Chad to classify as "assess further" (option B):** a global height grid at 8 pixels per degree, made from LOLA `LDEM_16_FLOAT` V3.1, drawn at the science-texture size and read out per 0.125° cell. It needs one bounded acquisition (66,355,200 B, plus its count grid), on Chad's go, after GPT's review. Estimated served size about 7 MB gzip (an estimate from the live grid's compression ratio, not measured).
- **Alternative with no acquisition (option D):** a south-polar height cap from the retained 240 m DEM, 75–90°S only, at the cap texture's resolution. "Not pursued" (option A) stays legitimate: the live layer already shows the large-scale shape honestly.

## 1. What the page has now (read from the code and records)

| Element | Grid or texture | Spacing |
|---|---|---|
| Appearance picture `lroc_color_2k.jpg` | 2048 × 1024 | about 5.3 km a pixel at the equator |
| Height readout grid `ldem4-m-R1.i16.gz` | 1440 × 720, 0.25° | 7.58 km north–south (east–west shrinks with latitude) |
| Height colour picture `ldem4-colour-R1.png` | 2048 × 1024 | about 5.3 km |
| Temperature, LEND, LAMP, Mini-RF textures | 2880 × 1440 | 8 px/deg, about 3.8 km rows |
| Screen at the closest zoom (`ALT_MIN = 0.5`) | — | about 1.45 km a screen pixel (LROC proposal rev 2, measured 26 Nov) |

- Live height layer data: LOLA `LDEM_4_FLOAT` V3.0, 2009-07-13 to 2016-11-29, values withheld north of 89.5°N; 1,776,231 B gzip; neighbour differences median 136 m, 95th percentile 1,101 m (`assess_12a_1.py`).

## 2. Products (from records; not re-fetched today)

- `LDEM_16_FLOAT` V3.1 (created 2019-03-15), 66,355,200 B, 1/16° (about 1.9 km); `LDEM_64_FLOAT`, 1,061,683,200 B (about 474 m); same data period as LDEM_4. Release 31 (2017-09-15) brought the improved grids with count grids at 4–512 ppd; no later release replaces them (SAMPLES §1 and §4, read 26 Nov 2026).
- Polar: `LDEM_75S_240M` (retained, 29,062,688 B; used for LAMP D6) covers 75–90°S at 240 m.
- **Not established here:** how many LDEM_16 cells are interpolated rather than measured (the count grid says; not read), and the effective resolution of any grid near the equator, where LOLA tracks are widest apart.

## 3. Measured proxy: how much relief lies between the scales (`assess_12a_1.py`)

Over 9,240 blocks of 7.68 km wholly inside 76–88°S on the 240 m DEM (block means; polar stereographic blocks are not equirectangular cells, so this measures how much relief lives between the scales, not a re-gridded LDEM_16):

| Finer field | RMS added over 7.68 km | 99th pct | 7.68 km blocks with internal relief > 500 m | Median slope |
|---|---|---|---|---|
| 3.84 km (8 px/deg, today's science textures) | 266 m | 828 m | 44% | 4.7° |
| 1.92 km (16 px/deg, near the closest-zoom screen) | 308 m | 1,011 m | 70% | 5.5° |
| 0.96 km | 320 m | 1,057 m | 80% | 6.3° |
| 0.24 km (the DEM itself) | 324 m | 1,069 m | 87% | 7.5° |
| 7.68 km (the live layer's scale) | — | — | — | 3.8° |

- Most of the extra relief visible on the globe (266 of 308 m RMS) arrives by 3.84 km. Finer than about 1.9 km adds little and is not visible.
- Limit: polar highlands only; the maria are smoother and the equatorial gain would be smaller in flat areas. A one-file equatorial check from LDEM_16 would measure it (part of B).

## 4. Options

- **A — not pursued.** The live 0.25° layer stays; reason recorded: the gain is modest on a colour ramp.
- **B — global 8 px/deg (recommended to assess further).** From `LDEM_16_FLOAT` by 2 × 2 block means (our averaging, stated), a 2880 × 1440 colour texture like the other science layers, and a readout grid at 0.125° (int16 whole metres, 2880 × 1440, raw 8,294,400 B, about 7.1 MB gzip estimated). Replaces the 0.25° grid in the same coordinator, or sits beside it (a decision). Needs: one acquisition of LDEM_16 (66 MB) and its count grid, checkpointed; the count grid read to disclose interpolated cells; GPT's review before the acquisition.
- **C — global 16 px/deg.** Not recommended: a 5760 × 2880 texture is larger than 4096 px, which some phone graphics may not accept (the devices' limits are not checked here); about 28 MB gzip estimated; visible only at the closest zoom.
- **D — south-polar height cap from the retained 240 m DEM.** No acquisition. Drawn like the LEND and LAMP caps (75–90°S), with a readout at a stated grid. Duplicates part of B's gain for the pole only; joins the existing polar layers.
- **E — regional panels (like LROC Apollo 11).** Covered by item 4's "other sites only if Chad asks"; not proposed here.

## 5. Decisions for Chad (after GPT's review)

- **12a classification:** "assess further" with option B (recommended), or D, or "not pursued" (A) with the reason in §4.
- If B: go for the one bounded acquisition (LDEM_16 and its count grid), then a proposal with the measured equatorial gain, sizes and the readout and texture design, for GPT.

## 6. Verification limits

- Proxy on polar terrain only; no device's maximum texture size was read; sizes for B and C are estimates; the closest-zoom screen figure is from 26 Nov and depends on the box size; no device testing.

## Change log

- Rev 1 (29 Nov 2026, 05:19 UTC): assessment from retained sources; no acquisition.
