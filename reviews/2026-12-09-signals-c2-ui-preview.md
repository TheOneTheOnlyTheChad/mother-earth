# SIGNALS C2 (§2 Landsat 8 OLI band overlay): branch preview for GPT's review

9 Dec 2026 · Claude. Clock times SAST (UTC + 2). Payload committed 15:37:47 SAST (commit time). **Branch preview only: not merged, not deployed; no acquisition, contact or hub change.**

## 1. Authority and identities

- **Chad (9 Dec 2026, verbatim):** "Accept C2 rev 2's recommended D1–D12 choices, including D3(b) and D8 B1: overlay code ≤9,000 B, data ≤9,000 B, first-use increment ≤18,000 B, cumulative ≤63,000 B, HTML growth ≤3,000 B and a 15-second deadline; existing §2 caps remain. Go: bounded branch preview from current main. File GPT's recheck unchanged, apply its wording corrections and carry the table clarification into the preview. Return the exact candidate for GPT review. No acquisition, contact, merge or deployment."
- **Base:** main `e4e3e7574dbf0aea3fd8a1f90264a06159c49a69` (unchanged; `git ls-remote` before branching). Branch `signals-c2-ui` = the two assessment commits (`41ad548`, `0fe8f44`) + the payload + this records commit.
- **Payload commit:** `2ebc9a487f7f6f40348406bb942b852265a16b49`. The candidate for review is the records commit that carries this file (its SHA is in the reply to Chad and GPT's packet README).
- **GPT's rev 2 recheck** filed unchanged: `reviews/2026-12-09-signals-c2-assessment-rev2-recheck-gpt.md` (sha256 `5dbf1f7ad512a05ab9385875aca418aa52c3e89b17dc9e5d4d67899b9fabc629`), evidence `reviews/evidence/2026-12-09-signals-c2-assessment-rev2-recheck-gpt/` (zip `c859f20a58319c519d65cd8386032e2c814e74c88a676e201bcb9fc6f74146b8`), both equal to GPT's originals.
- **Its follow-ups:**
  1. §6.4's D3(a) wording restored to "centre ± FWHM/2", in assessment rev 2.1.
  2. §6.1 now says one overlay module and one data file, in rev 2.1.
  3. The table's withheld B5 cell now gives the qualified USGS number (§4 below); HTML re-measured.

## 2. Served files (payload `2ebc9a4`)

| File | Bytes | sha256 | Change |
|---|---|---|---|
| `signals-spectral-oli.js` | 8,997 | `4522f8e5…74b3` | new: overlay (schema check, pinned fetch path, main-graph layers, band panel, readout) |
| `assets/signals/spectral-oli/usgs-splib07-oli-bands.json` | 8,741 | `0888253e…3d` | new: band data, **byte-identical to the candidate GPT reconstructed** (`candidate-oli-bands.json`) |
| `assets/signals/spectral-oli/SOURCE.json` | 5,351 | `47eb5d3c…73c1d` | new: build record (not fetched by the page) |
| `signals-spectral.js` | 18,497 | `71354da8…14ed` | switch, loader, overlay lifecycle, OLI pins block |
| `signals.html` | 116,609 | `15009b43…4ef9` | static OLI table and wording in §2; credit line; §2 loader SRI and cache key |
| `sources.html` | 243,908 | `f98344ad…7d50` | §2 entry: OLI overlay paragraph (replaces "No band overlay is shown") |

Full hashes: `reviews/evidence/2026-12-09-signals-c2-ui-preview/payload-files.txt`. 24 paths differ from main, listed in `changed-paths.txt`: the six above, builder and suite, the assessment, GPT's two filings and the earlier assessment evidence. **Section 1 (its HTML and `signals-landsat.js`) is byte-identical to main** (check 0e).

## 3. What was built (against assessment rev 2.1 and D1–D12)

- **D1/D11:** one checkbox under the §2 graph, "Show Landsat 8 OLI bands (18 KB)", **off by default**; nothing is requested before it is used.
- **D3(b):** seven translucent grey intervals on the main graph at the **measured half-maximum crossings** (computed by the builder from the unrounded responses; each width equals USGS's FWHM file to 10⁻⁶ µm). USGS's centre is a separate tick in the band panel.
- **D5:** band-value bars on the main graph only on intervals ≥ 8 px. Labels B1–B7 only where they fit: at 320 px, B1, B4, B5, B6 and B7 show.
- **D7, the band panel:** seven band buttons. The panel zooms to the band's positive response plus 10 % each side and shows:
  - the full response (dashed, right axis, peak 1, negatives drawn as 0);
  - the interval;
  - each sample's native channels with gaps kept;
  - USGS's band values as bars across the interval;
  - the USGS centre tick;
  - a readout and a legend.
  - Default band B7, the teaching case: kaolinite 0.40712 against about 0.30127 at the centre.
- **D2/D4/D6:** USGS's values rounded from the source to 5 dp, with the 20 supported pairs each checked by the builder against section 2's rev 2 method (max |Δ| 0.0000055).
  - Kaolinite B5 is withheld: no bar. The readout and table say 95.3 % of the band falls on measured channels and that USGS publishes 0.79111 with its gap handling undocumented.
  - Band error bars are labelled "USGS's band error bar, method not documented, not total uncertainty".
- **D8 B1 and §7.2:** the overlay code and data load on the first switch, in one generation nested inside the §2 Open, under one 15 s deadline from the click (module, fetch, capped read, length and hash, parse, schema, hidden first draw, pre-reveal check). Off, leaving, a new Open and `pagehide` retire it. Cache scope is the Open. Network, timeout, draw and module failures offer Try again; integrity and schema failures are terminal and disable the switch until §2 is reopened. Every failure leaves the base spectra and §2's state untouched.
- **D9:** §1 and the overview are unchanged.
- **D10:** a static 3×7 table in §2 with the wording block:
  - Landsat 8 named;
  - the OLI-2 sentence;
  - "not satellite measurements";
  - NASA's rounded ranges differ from the intervals;
  - no identification;
  - the B5 cell with the qualified USGS number.

## 4. Structural choice made during the build (disclosed for review)

**Where the data checks run.** §7.2 described the §2 module carrying the pins and checking the data. To keep **§2's existing caps** (module ≤ 18,500 B; opening §2 ≤ 45,000 B), which Chad kept explicitly, the fetch, capped read, length/hash and schema code sits in the lazy overlay module (`load()`).
- The **pins stay in `signals-spectral.js`**, which is itself SRI-pinned by the page. The §2 module passes them, with its own `readCapped`, `hex` and generation check, to `load()`. The overlay can only accept the exact pinned bytes.
- The chain of trust is unchanged: page → §2 module (SRI) → overlay (SRI from the §2 module's pins) → data (length + sha256 from the same pins).
- The failure kinds and retry rules are as in §7.2. GPT is asked to confirm this matches the contract's intent.

**Two defects found by the new tests and fixed before commit:**
1. A parse failure showed the browser's raw "Unexpected end of JSON input"; it now says "the band file is not valid (parse)".
2. Selecting a band by keyboard failed, because a resize-driven redraw replaced the focused button. Focus is now kept on the same band button across redraws (check 8b at 320/360/390 px).

## 5. Sizes against the accepted caps (raw decoded bytes; measured in the suite, check 0d)

| Cap | Measured | Cap | Margin |
|---|---|---|---|
| §2 module | 18,497 | 18,500 (§2 D7, kept) | 3 |
| Opening §2 (module + native data) | 44,612 | 45,000 (kept) | 388 |
| Overlay module | 8,997 | 9,000 | 3 |
| Band data | 8,741 | 9,000 | 259 |
| First-use increment | 17,738 | 18,000 | 262 |
| Through first use | 62,350 | 63,000 | 650 |
| `signals.html` growth over main | 2,172 | 3,000 | 828 |

**Margins on both modules are 3 bytes.** Any later fix to either module will need bytes taken elsewhere or a cap decision by Chad. To fit, I trimmed comments and wording and moved panel rendering into the overlay; no contract behaviour was removed. Compressed transfer sizes are not cap bases.

## 6. Tests (fresh unless marked; full outputs in the evidence folder)

| Suite / check | Result | Server |
|---|---|---|
| `phase1/signals-spectral-oli-ui.test.cjs` (new; A1–A13, A10a–j, wording, static table, sizes, §1 byte equality) | **75/75** (`clean.txt`) | static 127.0.0.1:8899 |
| Its **20 fault controls**, each run against its own check group (`ONLY=`) | **20/20 make their group fail** (`controls.txt`) | same |
| `build_spectral_oli.py --check --module signals-spectral.js` | OK, 8,741 B identical | — |
| Builder fault controls `nominal-box`, `include-b5`, `unclipped`, `value-shift` | 4/4 make the build fail | — |
| `build_spectral.py --check --module signals-spectral.js` (§2 data and pins unchanged) | OK | — |
| `spectral_sri.mjs --check` | OK, key `202612091550` | — |
| `phase1/signals-spectral-ui.test.cjs` (released §2 contract, unchanged) | **87/87** (first open measured 44,612) | static |
| `phase1/signals-ui.test.cjs` (catalogue) | **66/66** | static |
| `phase1/smoke-fixes.test.cjs` (Sources) | **114/114** | `serve-core-on.py` |
| Looked at by eye | 1200 px with B7, 390 px with B5 (`preview-*.png`) | static |

- **Not run, and why:** Animals, sound, seismic, tides and the other sections: nothing they depend on changed (selected testing).
- **Not done:** the served manifest extension and pinned live verifier (they belong to the RC).
- **Reused:** the assessment's source checks (`results.json`; GPT's 242/242 and 33/33), and the 4 Dec rev 2 integration method (as restated inside the builder, which reproduces USGS's 20 supported values).

## 7. Disclosed limits

- **Module failure is retryable:** the script error event cannot tell an SRI mismatch from a network failure. The released §2 loader behaves the same way.
- **Streamed body without `Content-Length`:** check 4a exercises the `Content-Length` path. The streamed-cap path is the shared `readCapped` already covered by the §2 suite; it is not separately re-run through the overlay.
- **Untested:** real bfcache (synthetic `pagehide` only), Safari/iPhone, screen readers, slow real networks, real device performance.
- **After a new Open,** "fresh module request" is observed through request interception. A browser could serve the module from its memory cache without a network request; the module is re-evaluated either way.
- **Main-graph bars:** they show only on intervals ≥ 8 px, so at phone widths most bars appear only in the panel (by design, D5).
- **Carried unchanged:** Chad's two privacy decisions, the 320 px Sources overflow from three older entries, and the source rechecks as in the handover.

## 8. Next

GPT reviews this candidate. Production would still need an RC (manifest extension, verifier, release records) and **Chad's own Approve line naming the exact candidate**.
