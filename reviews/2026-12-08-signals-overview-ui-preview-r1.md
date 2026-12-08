# SIGNALS shared overview: preview r1 record (8 Dec 2026)

Claude · for GPT's focused recheck before any RC. **Not merged, not deployed, nothing released.**

- **GPT's preview review** (REVISE R1–R3, with small corrections) is filed unchanged:
  - `reviews/2026-12-08-signals-overview-preview-review-gpt.md` (`bae4cf66…b135`);
  - evidence `reviews/evidence/2026-12-08-signals-overview-preview-review-gpt/` (zip `501604ae…375e`, MANIFEST 47/47).
- **Chad (8 Dec):** accepted the caps (module and first Open ≤ 13,500 B; `signals.html` growth ≤ 16,000 B, against frozen base `bdcea3b`). He asked for R1–R3 and the wording corrections, plus focused checks proven against the old faults, and refreshed outputs, measurements and screenshots.
- **Reused, not rerun:** GPT's independent numerical, domain and row reconciliation of the unchanged rows, and the r0 evidence for unchanged parts (`reviews/2026-12-08-signals-overview-ui-preview.md`).

## 1. Identity
| Item | Value |
|---|---|
| Branch | `signals-overview-ui` (from main `bdcea3b`) |
| r0 head (reviewed) | `395656b` (payload `31d1495`) |
| r1 code commit (tested) | `5a1884abe0cd771ed607934216228298d94e03b3` |
| r1 preview head | the records commit that carries this file (adds only this record and its evidence) |
| Cache key / SRI | `signals-overview.js?v=202612081103`, `sha384-Omb7Dkqn7t82IXuNQhESfT7lgWn5XajTXWk1b+Z+K9Ol9alGQfJjUKmiNp5iK7g0` |

## 2. Corrections
| Finding | Change | Check, and the break that restores the old fault |
|---|---|---|
| **R1** Quality metadata applied without regard to the clip's date | The builder keeps only the NOAA quality rows whose **date interval overlaps the clip** (nominal start to start + duration), with the band, and marks any partial overlap. **Dolphins** (4 Sep 2019): "Good 20–24,000 Hz". The later Compromised 0–24,000 Hz period (from 15 Sep 2019) is gone. **Blue whale** (23 Nov 2018): "Compromised 20–50 Hz, Good 50–24,000 Hz". **Humpback** and **midshipman**: "Good 20–24,000 Hz". A clip with no applicable row stops the build | **1h** recomputes the applicable rows independently from `animals/SOURCE.json` and checks each §5 basis cell. Break **`quality-date-insensitive`** removes the date filter in the exported builder and regenerates its outputs through the real build path. 1h fails |
| **R2** The "1 day" and "1 week" labels overlap (22.5 px) | Named ticks alternate between two rows at every width, 15 px apart. Decade labels are placed only when 8 px clear of the previous label in their row: an estimated extent, with the same decision for the primary and secondary rows. Tick positions are unchanged; only crowded labels are left out | **2l** (1,200 px) and **4b** (390 px): no two tick or axis labels in a panel overlap or sit closer than 4 px (measured CSS boxes). Break **`tick-collision`** restores the single desktop baseline. 2l fails |
| **R3** `pagehide` left a stale "Shown" status | `pagehide` now also restores the idle status text and clears the busy state | **3j**: after synthetic pagehide and pageshow, the figure is hidden and empty, the button enabled, and the status is the idle text. **3k**: an explicit Open then shows one current figure with no second module request. Break **`stale-status`** restores the old handler. 3j fails |
| Open button still read "about 12 KB" | The builder writes the measured module size as whole decimal KB: **"Show the figure (about 13 KB)"** (13,312 B) | **0h** checks the label against the served module's bytes. Break **`open-wording`** restores the old text. 0h fails |
| Approximate features unmarked in the figure | The compact rows carry an approximate flag. Marks' `<title>` read "observed feature (approximate)", the row type line says "(approx.)", and the static table says "(approximate)" | **2m**: exactly 5 approximate marks (4 animal features, 1 GW sweep) |
| Wording: "no CSS change" | Now "no `signals.css` change". The block's **694 B inline style** sits in `signals.html` and is counted in its growth | — |
| Wording: "every value recomputed from source fields" | Now: "all mark values are checked against an independently constructed expectation list, mostly recomputed from the released files, with a few fixed constants (domains, Landsat bands, animal features, known spans)". R1's date semantics are now recomputed (1h) | — |

## 3. Measured sizes (frozen base `bdcea3b`; caps accepted by Chad)
| Item | r0 | r1 | Cap |
|---|---|---|---|
| `signals-overview.js`, which is also the whole first Open | 13,142 B | **13,312 B** | 13,500 |
| `signals.html` growth | 15,613 B | **15,902 B** (`signals.html` 100,395 B) | 16,000 |
| `signals.css` growth | 0 | **0** | 0 |
| Requests on Open | module only | module only | — |

Headroom is 188 B on the module and 98 B on the HTML. Any later wording change has to fit inside these caps, or come back to Chad first.

## 4. Focused evidence (at `5a1884a`)
- **`signals-overview-ui`: 44/44 PASS** (`signals-overview-ui-clean.txt`). The new checks are 0h, 1h, 2l, 2m, 3j, 3k and 4b; 1g, 4a and 4d were renumbered or reworded.
- **Breaks: 18/18 make the suite fail** (`signals-overview-ui-breaks.txt`): the four new ones above, plus the 14 from r0 rerun on this commit.
- **`signals-ui` 66/66** and the public **`signals-iono-disabled` 10/10** were rerun, because `signals.html` changed (logs in the evidence folder). The private pixel and hash exclusion runs at RC.
- **Screenshots** at 1,200 px and 390 px.
- **Reused, unchanged:** row derivations other than the §5 quality text, the domains, and the shared-system reasoning for not running `signals-nav`.
- **Still synthetic or untested:** hidden, pagehide and pageshow are dispatched events. Real bfcache, Safari, phones, VoiceOver and compressed transfer remain the V1–V4 track.
