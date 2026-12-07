# SIGNALS §12A radio astronomy — branch preview `signals-radioastro-ui` (for GPT's preview review)

7 Dec 2026 · Claude · **branch only: not merged, not deployed, no hub change.** Times UTC (SAST = UTC + 2).

- **Chad's go (7 Dec):** "Accept D1–D12 as recommended; go for the §12A branch preview".
- **Contract:** `docs/concepts/SIGNALS-SECTION12A-ASSESSMENT-AND-PROPOSAL.md` rev 2.1 (GPT PASS at assessment level, R1–R3 closed; recheck `reviews/2026-12-07-signals-section12a-assessment-rev2-recheck-gpt.md`).
- **Preview head (feature):** `5986ae462bfe6566efa45dd9c3f7b61ac900033d` (tree `09870686…763128f3`, commit time 15:32:36 UTC), on top of the assessment branch (`e116cf3`). Records follow in a separate commit; every check below ran on this tree.
- **No new download.** The builder reads the retained Mac source (`_source-data/signals-radioastro/`, header `c34231d0…ed51`, cutout `7bb7749b…aefe`), staged into the cloud workspace for the build and tests only.

## 1. What was built

| File | What |
|---|---|
| `phase1/signals/build_radioastro.py` | Builder: refuses any input whose length or SHA-256 differs; checks the header (BITPIX −64, 10,121 × 10,527, `JY/BEAM`, TAN, EQUINOX 2000, no RADESYS); 2 × 2 mean of native rows/columns 0–1,635; fixed asinh stretch (−1 mJy to 0.71 Jy/beam, softening 2 mJy/beam); 8-bit, rows reversed; lossless WebP; checks the decode equals the canonical raster; writes `SOURCE.json`; stamps the module's pins. `--check` verifies byte for byte. |
| `assets/signals/radioastro/gc-mk-1284-818.webp` | **184,656 B, `8c4b6a75…4200`**: byte-identical to the GPT-checked assessment trial. Decoded raster `950de363…26c6`. |
| `assets/signals/radioastro/SOURCE.json` | 2,700 B, provenance and pins (product, DOI, licence, acknowledgement, retained inputs, processing, WCS, ticks, Sgr A* reference, versions incl. libwebp 1.6.0). **Never fetched by the page** (§6.4). |
| `signals-radioastro.js` | Lazy module, **16,739 B**, SRI-pinned (loader key `202612071640`). |
| `signals.html` | `#radioastro` section before `#gw`; catalogue 12A "available: historical continuum image (one field)"; the 12B "not yet assessed" sentence updated; a scoped `<style>` line; the loader (20 s). **Static growth 7,491 B** vs main (cap 7,500). |
| `sources.html` | `#signals-radioastro` entry (source, processing, files and hashes, limits, credit and terms); the 12B entry's "12A not yet assessed" updated. +4,313 B (no cap set). |
| `phase1/signals/radioastro_sri.mjs` | Loader SRI stamp/check (as for 12B). |
| `phase1/signals-radioastro-ui.test.cjs`, `phase1/signals/test_build_radioastro.py` | Focused tests (§3). |
| `phase1/signals-ui.test.cjs`, `phase1/signals-gw-ui.test.cjs` | Pins updated **by design** for 12A (signals-ui 1d/1e; gw-ui 1a and the "12A separate" wording); both fail on main's page (§3.4). |

## 2. Behaviour (as the contract says)

- **Before Open:** nothing fetched. Static text, the facts table (six rows), "What this is, and what it isn't" and the credit are readable with JavaScript off.
- **Open:** exactly **two requests**, the module and the image (**201,395 B** first Open; cap 215,000). One 20 s deadline from the click (loader and module both measure from the same `t0`), never reset; the generation and the clock are rechecked just before reveal.
- **Shown:** caption in GPT's rev 2.1 wording; the image (north up, east left); a beam marker at true size (4″, radius 0.91 cell) and a 1′ scale bar; a toggle (off by default) for Galactic lines every 0.1° with labels and the Sgr A* label; a colour bar with ticks at −1, 0, 1, 3, 10, 30, 100, 300, 700 mJy/beam on the asinh scale; a readout line.
- **Readout:** pointer, touch or arrow keys (Shift for 10 cells). RA/Dec (FK5 J2000), Galactic l/b, and the containing cell's 8-bit encoding bin printed outward at 3 significant figures, labelled "encoding range of the 2 × 2 mean".
- **Geometry:** displayed (u, v) ↔ unflipped averaged pixel (u, 817 − v), averaged-grid WCS CRPIX (577, −84), CDELT doubled; gnomonic (TAN) inverse/forward in FK5 J2000; Galactic by the J2000 rotation matrix. Canvas/SVG coordinates are pixel centre + 0.5; the containing cell is `floor` of the image-pixel coordinate.
- **Fatal (never reveals; static stays; "Try again"):** HTTP status ≠ 200, Content-Length or streamed body over the pin, wrong length, wrong SHA-256, decode failure, decoded size ≠ 818 × 818, draw failure, the 20 s deadline; module SRI mismatch (loader).
- **Degraded (only exception):** an authenticated, correctly sized image whose canonical raster extraction or hash fails is shown with the brightness readout **disabled** and the reason stated; positions, grid and label stay.
- **Lifecycle:** each Open a new generation; leaving the section (hash change), the page becoming hidden, or `pagehide` retire pending work (fetch aborted, bitmap closed); a stale completion cannot commit.

## 3. Checks (all on tree `09870686…`; logs in `reviews/evidence/2026-12-07-signals-radioastro-ui-preview/`)

### 3.1 `signals-radioastro-ui` **49/49** (`ui.log`)

- **0a–0h build level:** committed SRI matches; static growth 7,491 ≤ 7,500; module 16,739 ≤ 20,000; image pins; module pins equal the image, 818 × 818 and the raster hash; 20 s pinned; no `SOURCE.json` or provider host in the module; stretch constants; `SOURCE.json` identity.
- **1a–1e static:** catalogue line; nothing fetched before Open; 30 required facts, limits and the verbatim acknowledgement; no "averaged over 856–1712 MHz"; 12B points to 12A; JavaScript-off readable.
- **2a–2g Open:** ready with verified readout; exactly two requests; first-Open bytes; caption; tick labels and positions (independent asinh); no external hosts (the page's pre-existing font link excepted) and no page errors.
- **3a–3g geometry:** all ten Astropy fixtures (corners, edge mid-points, centre, Sgr A*) within 0.1″ (pixel → FK5) and 0.0001° (Galactic); round trip within 0.01 cell; Sgr A* label at the fixture's cell centre + 0.5; grid on/off; image on screen at scale 1; **containing-cell boundaries** (300.02, 200.02 → cell 300, 200; 299.98, 199.98 → cell 299, 199).
- **4a–4d readout:** seven cells with grey codes read independently from the WebP with Pillow give their bins printed outward; all 256 printed intervals contain their bins at 3 significant figures; the assessment's examples reproduced; keyboard cursor.
- **5a–5j fatal:** 404; one byte longer; one byte shorter; one byte changed; bytes matching pins but not an image (decode); size pin 817; body after a shortened deadline; decode/raster past the deadline with the watchdog off (pre-reveal check); module failing SRI; retry after a 503 succeeds and reveals once.
- **6a degraded:** raster pin altered → image and coordinates shown, brightness readout disabled with the reason.
- **7a–7e lifecycle:** hash change while loading; page hidden while loading; pagehide after shown; stale completion after reopen (aborted); a retired load whose fetch still completes (abort neutralised for the test) is dropped by the generation check.
- **8a** 390 px screen: the image fits, no sideways scroll.
- Test-only variants (not committed code): a shortened deadline, the watchdog off, abort neutralised, pins pointing at other bytes. The committed module is checked separately to pin `MS = 20000`.

### 3.2 Each break definition bites (`breaks.log`): **14/14** applied and failed

`origin` (half-pixel origin) → 3a, 3b · `no-flip` → 3a, 3b · `canvas-offset` (label without + 0.5) → 3d · `cell-round` (round instead of floor) → 3g, 4a · `bin-inward` → 4a, 4b, 4c · `hash-skip` → 5d · `size-skip` → 5f · `raster-skip` → 6a · `no-prereveal-check` → 5h · `stale-adopt` → 7e · `no-leave-reset` → 7a · `old-caption` → 2d · `extra-request` (fetches `SOURCE.json`) → 2b · `deadline-long` (60 s) → 5g, 5h.

### 3.3 Builder `test_build_radioastro` **12/12** (`build.log`)

`--check` reproduces committed assets and module pins; two fresh builds byte-identical; image equals the GPT-checked trial; 818 × 818 lossless greyscale WebP; raster hash; averaged WCS (577, −84); ticks; module pins; `SOURCE.json` identity and libwebp version. Controls: a tampered input refused; a tampered committed image and a stale module pin reported by `--check`.

### 3.4 Shared, with reasons

- **`signals-ui` 66/66** (`signals-ui.log`): the catalogue changed. Pins 1d (12A line) and 1e (section controls now include `#radioastro`) updated by design; on main's page they fail (64/66; run in a worktree of `origin/main` with the updated test).
- **`signals-gw-ui` 178/178** (`signals-gw-ui.log`): the 12B paragraph's 12A sentence changed. Pins 1a and "12A separate" updated by design; on main they fail (176/178).
- **`signals-nav` 3,886/3,886** (`signals-nav.log`): the header is unchanged; run because `signals.html` changed (its `<head>` gained a style line).
- **`signals-iono-disabled` 10/10** (`signals-iono-disabled.log`): the ionosphere stays absent and disabled; run without the private source reference (as at the §11 preview); the private-hash and pixel check is for the release candidate.
- **Not run:** Animals (not touched); other Signals section suites (their files and pins are unchanged).

## 4. Measured against D12

| | Measured | Cap |
|---|---|---|
| Module | 16,739 B | 20,000 B |
| Image | 184,656 B | 190,000 B |
| First Open (two requests) | 201,395 B | 215,000 B |
| `signals.html` static growth | 7,491 B | 7,500 B (9 B to spare; trimmed wording to fit) |

## 5. For GPT to look at

- The screenshots in the Mac packet (desktop with grid and cursor at Sgr A*; 390 px).
- Wording: static text, caption, table, "What this is", credit, Sources entry.
- Contract points: two-file Open; 20 s deadline; fatal vs degraded; lifecycle; containing cell and + 0.5; outward bins.
- Disclosed: static growth sits 9 B under its cap; `sources.html` grows 4,313 B (no cap was set); the Sgr A* label uses the FK5-transformed SIMBAD/Petrov position with no proper motion; the canonical raster has been confirmed in Chromium (Playwright) only, not Safari or phones (O4; the degraded state covers a mismatch).

## 6. Not done (by scope)

No merge, deployment, hub work, REGISTER entry or manifest (those belong to the release candidate). No new acquisition, account or correspondence. Ionosphere unchanged and disabled. The five hub observations untouched.
