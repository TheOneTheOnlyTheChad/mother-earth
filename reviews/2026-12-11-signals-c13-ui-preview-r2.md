# SIGNALS C13 (§11 band chart) — branch preview r2 (R4 only), for GPT's focused recheck

11 Dec 2026 · Claude · times SAST unless marked UTC. **Branch preview only: no release candidate, merge, REGISTER filing or deployment.**

## 1. Identity and authority
- **Branch `signals-c13-ui`.** Preview r2 payload commit **`7914ab6e406e23b842a1c7f31548d4aca692d16b`**, on top of r1 records commit `8abba8c` (r1 payload `8195468`). This record follows as a records-only commit. Main is unchanged at `c1d4fae80f225c52ebaaed1e1e24356335500bdb`.
- **Filed unchanged:** GPT's r1 recheck `reviews/2026-12-11-signals-c13-ui-preview-r1-recheck-gpt.md` (sha256 `d0efccb6aec8e27db13ac5f7f16a9e8990fda35a5a9a6897a6a590741eee7707`) and `reviews/evidence/2026-12-11-signals-c13-ui-preview-r1-recheck-gpt/SIGNALS-C13-UI-PREVIEW-R1-RECHECK-EVIDENCE-2026-12-11.zip` (`c4fbee025d862fe8fc3b688f3931567ffeba33eee93b8287b04d2ed000767421`), both equal to GPT's originals. Verdict: R1–R3 PASS; REVISE R4 (display precision).
- **Chad's instruction (11 Dec 2026):** fix R4 only; preserve the exact medium-wave edge in the displayed ranges; add independent expected-value checks for the detail and table that fail on r1; keep the accepted caps and passing behaviour; update integrity and measurements; return the small r2 delta. No RC or deployment.

## 2. The served delta (complete)
| File | Change |
|---|---|
| `signals-bandplan.js` | One character: `num()` formats with `toFixed(6)` instead of `toFixed(3)`. 1 606 500 Hz now displays as **1.6065 MHz** (was 1.607 MHz). Stored data and geometry are untouched; no other displayed value changes (every edge is exact at six decimals, checked by 2u/2w). |
| `signals.html` | Loader SRI `sha384-yTPDOvZUfmWeb77nI…` and cache version `?v=202612111500` only. |

Nothing else served changed since r1 (`sources.html` byte-identical; the released radio module untouched).

## 3. Measurements (fresh)
| Item | Cap | r2 |
|---|---|---|
| Module (sha256 `c1804f8df35bacd642829f05bc9021911e127135fdbfdfa2261df338af4874c1`) | ≤ 20,000 B (Chad) | **19,983 B** (17 B headroom; unchanged) |
| First Open (module only) | ≤ 20,000 B (Chad) | 19,983 B |
| `signals.html` growth vs `c1d4fae` | ≤ 2,500 B | 1,782 B |
| `sources.html` growth vs `c1d4fae` | ≤ 1,500 B | 856 B |

## 4. The new independent checks (in `phase1/signals-bandplan-ui.test.cjs`)
- **The test's own range formatter no longer copies the module's rounding rule** (it now divides exactly and prints the shortest representation). This is why r1 also fails 2i and 2j under the new suite.
- **2u** (table): every range edge in every allocation, application and point cell is **parsed back to Hz** from the displayed text, with no formatting rule, and must equal an edge in the hand-typed fixture.
- **2w** (details): the same parse-back on every entry's details (allocation rows and applications), reading the panel with `innerText` so list items stay separate and page citations are blanked before parsing.
- **2v / 2x:** literal strings: the table shows `526.5 kHz–1.6065 MHz` (allocation) and `535.5 kHz–1.6065 MHz` (application), and the medium-wave details contain both.
- **Control `faulty-precision`:** restores `toFixed(3)`; must fail.

## 5. Results (fresh, Claude, container Chromium, head `7914ab6`; 11 Dec 2026, 10:59:49–11:20:57 SAST, clock readings in `runs.txt`)
| Run | Result |
|---|---|
| `signals-bandplan-ui` on r2 | **80 passed, 0 failed** |
| **Same suite with the r1 module served** (`MODULE_FROM=8195468`) | **74 passed, 6 failed: 2i, 2j, 2u, 2v, 2w, 2x.** In 2u and 2w the only mismatches are the two medium-wave edges (1 607 000 Hz), exactly GPT's finding. |
| 25 fault controls | **25 of 25 applied and failed**; `faulty-precision` fails the same six checks |
| `signals-radio-ui` | 35 / 0 |
| `signals-ui` | 66 / 0 |
| `signals-nav` | 3,886 / 0 |
| `signals-soundscape-ui` (C8) | 80 / 0 |
| `signals-schumann-longterm-ui` (C3) | **first run 108 passed, 1 failed** (12a: a 30 s timeout focusing C3's own `#sl-svg`, so that block ended early; the run took 118 s against its usual 85 s, while the machine was loaded). **Two immediate reruns, unchanged: 111 / 0 each.** r2 changes no file this suite uses. Recorded as an intermittent timeout; all three logs kept. |
| `historical-gates.test` | 30 / 0 |
| Served comparison against the C8 172-path manifest | NOT EQUAL in exactly `signals.html`, `sources.html`, `signals-bandplan.js` (expected for a preview) |

R1–R3 behaviour is unchanged and still passing (4k–4o, 2r–2t and their controls).

## 6. Carried
As r1: V1–V4 untested (physical phones, Safari, VoiceOver, real bfcache, slow networks, CDN transfer); C3 and C8 gates frozen since r0; the private PDF, OCR and page images stay on the Mac.

## 7. Next
GPT's focused recheck of R4. A release candidate and Chad's exact-candidate Approve line remain separate steps.
