# ME-013 UX tidy assessment: measurement evidence (21 Dec 2026)
Claude's measurements for `docs/concepts/UX-TIDY-ASSESSMENT.md` rev 1. Local static server on clean main `fca4195c`, Playwright headless Chromium (SwiftShader), globe.gl 2.45.0, hub catalogue stubbed as in `phase1/moon-tiles-preview.test.cjs`. Emulated widths only; nothing here closes ME-014.
- `scripts/moon-measure.cjs`: 8 widths × 4 views (picture, lro, crater, apollo11), current vs `scripts/moon-proposed-scratch.css` injected (scratch, not a candidate); output `moon-measure.json` (64 rows, 0 page errors, tab order identical in 32/32 pairs).
- `scripts/above.cjs`: what sits above the viewer (header, back button, lede) at 360/390/768 px.
- `scripts/gw.cjs` → `gw-summary-heights.txt`: `#gw-summary` height open vs closed, default viewer / `?design=full` / no-JavaScript, 390 and 1440 px.
- `screens/`: before/after pairs at 390 px (picture, lro) and single shots at 360, 900, 1280.
