# SIGNALS §9 ionosphere — private preview r1 (GPT R1 and R2) and the resulting disabled RC, for GPT's focused recheck

6 Dec 2026 · Claude. Generic code and tests at **`602798a`** on `signals-iono-rc`. The records commit that follows is the new disabled-RC head. Not merged, not deployed. Times are UTC clock readings.

- **Chad (6 Dec):** hold the approval request for `3a55e95`. Finish GPT's R1 and R2 on the private preview now, including the placement check, a fresh screenshot and the wording corrections. Update the generic tooling and tests if needed, remeasure the budgets, and return the completed preview and the resulting disabled RC for GPT's focused recheck. The handover is to preserve a finished, activation-ready package with provider permission and final credit pending.
- **GPT's preview review** (`38ee80e`), filed unchanged earlier: PASS for disabled RC preparation; R1 label targeting; R2 wording.

## 1. R1: label targeting
- **Leader lines.** Each of the five numbered badges now has a leader line ending in a dot on its **anchor**, a real pixel of the named feature in the unchanged image. The module draws badge, line and endpoint in the separate, switchable SVG layer. The image pixels are untouched.
- **Placement check in the builder** (`build_iono.py enable` refuses the payload otherwise). For every mark, the payload declares:
  - the pixel **class** the anchor must hit within 2 px (echo, O, X or ARTIST line, as sets of legend colours read from the image);
  - a **frequency and height window**, through the payload's grid calibration (2 MHz at x 198, 16 MHz at x 806; 200 km at y 485, 50 km per 18.97 px, the same calibration as `measure_iono_traces.py`);
  - optionally, a **same-band ratio** to another class's median height within a reference height band, or that the anchor lies **below** that class.
  
  The badge itself must not cover any classified pixel.
- **The approved anchors, as verified on the real image** (`enable-report-private-build.json`):

| # | Names | Anchor (px) | Verified |
|---|---|---|---|
| 1 | E-region echoes | 254, 514 | echo pixel; 3.29 MHz, 124 km (window 2.5–3.7 MHz, 90–150 km) |
| 2 | ordinary (O) F-region echoes | 461, 453 | O pixel; 8.06 MHz, 284 km |
| 3 | extraordinary (X) echoes | 589, 423 | X pixel; 11.00 MHz, 363 km |
| 4 | the trace at about twice the delay | 453, 351 | echo pixel; 7.87 MHz, 553 km; **same-band ratio to the main O trace 1.98** (window 1.8–2.2; O reference band 180–420 km, ±0.25 MHz) |
| 5 | ARTIST's calculated true-height profile | 360, 497 | black line pixel; 5.73 MHz, 168 km; **below** the O trace (239.5 km in the same band) |

- **Placement choices:**
  - Label 5 first anchored at 10 MHz, where the profile runs beside a row of blue off-trace dots near 240 km. It was moved to 5.7 MHz, where the profile runs clear.
  - Badge 2 was moved 10 px once the badge-coverage rule found it overlapping three echo pixels.
  - No label points at the unidentified arc or the dashed curve.
- **Tests:**
  - `signals-iono-ui` 1k now checks each rendered badge, leader line and endpoint against the payload's badge and verified anchor;
  - 0h checks that every anchor was verified by the builder;
  - new builder controls refuse an anchor moved off its feature (0i), a badge placed on the feature (0j) and a repeated-trip anchor whose ratio is outside its window (0k);
  - new breaks `anchor-moved` and `no-leader` are caught by 1k.
- **Fresh screenshots:** in the private packet (`screens/preview-r1-*.png`). Every leader ends on its feature.

## 2. R2: evidence wording (private payload)
- **"Autoscaled; no manual scaling recorded"** replaces every "not checked by a person" and "no person checked" in the caption, the about-list and the description. The Sources entry already used it. The table caption now says every value was identified by ARTIST, not read or checked by Mother Earth.
- **Topside:** step 5 and the Sources limits now say that sounding from below cannot recover the top side of the electron-density profile, so any continuation of the profile above the peak is modelled. The dashed curve stays unidentified.
- **Units:** "Units for the main plot and the quoted left-hand values are supplied here." replaces "The image prints no units". Sources adds that the image prints units only on its bottom rows.
- **Kept, as GPT asked:** the kind tags, the autoscaling caveat, the confidence-band wording, and the foF2 profile-adjustment qualification. The B0/B1 row now reads "profile model parameter estimates".
- **RMI citation beside the definitions in Sources:** §3, unnumbered table "DGS-256/ARTIST Ionogram Screen Display", printed page 9 of 75, with the RMI-STR-2010-02 / TN-RMI-2010-02 and author-list discrepancy disclosed.
- A scan of the enabled pages finds no "no person", "prints no units" or "anything there comes from a model".

## 3. Measured (D9)
- **Private build:**
  - module 5,982 B + image 19,256 B = **first open 25,238 B** (cap 26,000);
  - `signals.html` growth **11,968 B** (cap 14,000; 70,036 → 82,004);
  - `sources.html` +3,127 B (230,571 → 233,698).
- **Synthetic build:** first open 7,808 B; growth 4,708 B.
- The enabled output from `602798a` is byte-identical to the one from `a478515` (4/4 files). Only the disabled check changed between them.

## 4. The disabled check, extended once more
- The R1 fixture regeneration changed the synthetic fixture's bytes (WebP 1,798 → 1,904 B). GPT's filed evidence zip still carries the `b0b9af5` fixture, so the checker flagged those synthetic members.
- `check-disabled` now also allows **earlier committed synthetic fixture versions**, listed in `phase1/fixtures/signals-iono-synthetic/PREVIOUS-VERSIONS-SHA256.txt`. It **refuses if any listed hash is also a forbidden one** (control run: listing a forbidden hash exits 1).

## 5. Verification at `602798a` (`reviews/evidence/2026-12-06-signals-iono-ui-preview-r1/test-runs-602798a.log`)
| Check | Result |
|---|---|
| `signals-iono-ui` synthetic | **38/38** |
| `signals-iono-ui` private payload (local) | **38/38** |
| Break controls (module and anchors changed, so all rerun) | **13/13 caught**: the earlier 11 plus `anchor-moved` (1k) and `no-leader` (1k). `eager-load`, `no-hash` and `no-retry-network` end with their target failure followed by a stack tail, so they count as detected |
| `signals-iono-disabled` | **10/10**, and **10/10 with the private pixel reference** |
| `check-disabled` on `git archive 602798a`, **9 forbidden hashes** (A1/A2/A3 PNGs, WebP, both private `content.json` versions, three lists) and the private pixel reference | **passes**: 5,882 blobs, 2,597 archive members |
| `release_manifest.mjs --check` | **equal, 154 paths** (`50b4e574…7f3a`) |
| Served files changed against main `d877630` | none (only `phase1/`, `reviews/`, `docs/`, `STATUS.md`) |

## 6. Private, activation-ready package (Mac only)
- `_review/2026-12-06-signals-iono-ui-preview-r1-PRIVATE/`: tar `ab0b5b26…da09`; SHA256SUMS 12/12 OK. It holds:
  - the payload;
  - the four enabled files;
  - the enable report with verified anchors;
  - the screenshots;
  - the Sources entry text.
- `_source-data/signals-ionosphere/pending-payload/`: `content.json` r1 `fbe837ba…83a9`, the WebP `6f36e687…f4f6`, and r0 kept in `_previous-r0/`.
- **Pending for activation only:** the providers' permission scope and the final credit wording (the credit reads "Terms: [pending the providers' confirmation]"); then the affected shared suites, a fresh manifest, GPT's review and Chad's Approve line.

## 7. For GPT's focused recheck
1. The R1 anchors and leaders: the screenshot and the builder's verification report.
2. The R2 wording.
3. The added placement controls and breaks.
4. The previous-versions allow-list and its overlap guard.
5. The new disabled-RC head (the records commit after `602798a`): tooling prepared; ionosphere feature disabled and unpublished; served files unchanged.
