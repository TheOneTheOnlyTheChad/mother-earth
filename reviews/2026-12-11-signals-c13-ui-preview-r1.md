# SIGNALS C13 (§11 band chart) — branch preview r1, for GPT's focused recheck of R1–R3

11 Dec 2026 · Claude · times SAST unless marked UTC. **Branch preview only: no release candidate, merge, REGISTER filing, deployment, acquisition or provider contact.**

## 1. Identity and authority
- **Branch `signals-c13-ui`.** Preview r1 payload commit **`8195468bdc5ed02be5e9685b4782cb7e4a3307d1`**, on top of r0 records commit `c6d810e` (r0 payload `2d3bcab`). This record follows as a records-only commit. Main is unchanged at `c1d4fae80f225c52ebaaed1e1e24356335500bdb`.
- **Filed unchanged:** GPT's preview review `reviews/2026-12-11-signals-c13-ui-preview-review-gpt.md` (sha256 `c70c263c4db9f2b391a5f47a266c53d22b815a10e075f915cf3d0496d0439fbc`) and `reviews/evidence/2026-12-11-signals-c13-ui-preview-review-gpt/SIGNALS-C13-UI-PREVIEW-REVIEW-EVIDENCE-2026-12-11.zip` (`d78ecebe0026be6b93b3d81cd57ed8635e612b34630753b67c35e0eb4e385572`), both equal to GPT's originals.
- **Chad's decision (11 Dec 2026):** "Accept C13's module and first-Open caps at 20,000 B uncompressed; all other limits remain unchanged." His instruction: file GPT's review unchanged, address R1–R3, add checks proving those failures on the old preview, and return preview r1 with fresh measurements for GPT's focused recheck, preserving the required facts and qualifications.

## 2. Changes in r1 (served: `signals-bandplan.js`; `signals.html` loader SRI, cache version and size label only)
| Finding | Change |
|---|---|
| **R1** deadline crossed during drawing | After `draw()`, the chart check and the observer setup, `open()` checks the deadline again **immediately before** committing success (`clearTimeout`, `ready`, status). All construction, drawing and setup lie inside the one 15 s deadline. The pre-reveal check stays. |
| **R2** false ready state | Observer setup now happens **inside the building phase**, before the commit, so an exception reaches the failure path. **Deliberate policy:** with no `ResizeObserver` the chart keeps its first width (the box scrolls); an observer that throws is a failure. After the reveal, **redraw (observer callback), click and keyboard handling and the 1090 link all run through `guard(gen, …)`**: for the current generation in the ready state, an exception calls `fail()`, which retires only C13's work, withdraws its view, names the error in the status and offers a working Try again. Nothing touches the radio module or any other module. |
| **R3** key hidden | A visible key `#bp-key` with a solid and an outlined swatch sits directly after the chart. Its text is the **same constant `KEY`** that begins the first limitation (no duplicated wording). The longer interpretation stays in the disclosure. |
| Note: table completeness | Caption: "A summary: ranges, services (P primary, S secondary) and plan wording, the same values as the chart. Each entry's details add its qualifiers, footnote numbers and notes." |
| Note: link and header | The E7 link now centres `#ra-band` and focuses its summary without a second scroll. **The new check 2t showed that r0's `block: 'start'` really left the summary under the fixed site header** (`elementFromPoint` returned the header, not the summary). |
| Bytes | To fit the new cap with the fixes, without cutting any fact or qualification: shorter header and section comments (the data-format comment kept in one line), one shared footnote constant `F5`, the `bp-` classes no longer prefixed with `#bp-view` (they are unique on the page; generic selectors stay scoped), and a table-row helper. |

Required facts and qualifications are unchanged: the data block decodes to the same 20 rows and 21 application records (checks 2i/2j against the hand-authored fixture); headline, limitations and notes are verbatim.

## 3. Measurements (fresh, Claude, container Chromium, r1 payload `8195468`)
| Item | Cap | Measured |
|---|---|---|
| Module `signals-bandplan.js` (sha256 `061ead0c…17e7`) | ≤ 20,000 B (Chad, 11 Dec) | **19,983 B (17 B headroom)** |
| First Open (module only; one request, no external) | ≤ 20,000 B (Chad, 11 Dec) | **19,983 B** |
| Static `signals.html` growth vs `c1d4fae` | ≤ 2,500 B | 1,782 B (unchanged from r0: same-length SRI, version and label) |
| `sources.html` growth vs `c1d4fae` | ≤ 1,500 B | 856 B (unchanged) |
| Data block / fixed text / CSS | — | 5,498 / 1,458 / 1,038 B |
| gzip -9 (local, information only) | — | 8,443 B |

**Headroom note:** 17 B. Any later edit to the module needs remeasuring and, if over, a decision; nothing required was cut to make room.

## 4. Results (fresh runs, 11 Dec 2026, 06:53:50–07:20:41 SAST; clock readings in `runs.txt`)
| Suite | Result |
|---|---|
| `signals-bandplan-ui` (r1, default caps) | **76 passed, 0 failed** |
| **Same suite with the r0 module served** (`MODULE_FROM=2d3bcab`, loader SRI restamped) | **65 passed, 11 failed: exactly the new checks** 2r (key), 2s (table caption), 2t (link under header), 4k + 4k2 (R1), 4l + 4l2 (R2 setup), 4n + 4n2 (R2 redraw), 4o + 4o2 (R2 selection). 4m (no observer: shown at first width) passes on both, as intended. |
| 24 fault controls on r1 | **24 of 24 applied and failed** (the 19 from r0 with one replaced, plus five new: no-postdraw-check → 4k; ready-before-setup → 4l; unguarded-redraw → 4n; unguarded-select → 4o; key-in-disclosure → 2r, and also 0b/0c because its edit adds 41 B) |
| `signals-radio-ui` | 35 / 0 (released radio module bytes unchanged) |
| `signals-ui` | 66 / 0 |
| `signals-nav` | 3,886 / 0 |
| `signals-schumann-longterm-ui` (C3) | 111 / 0 |
| `signals-soundscape-ui` (C8) | 80 / 0 |
| `historical-gates.test` | 30 / 0 |
| Served comparison against the C8 172-path manifest | NOT EQUAL in exactly `signals.html`, `sources.html`, `signals-bandplan.js` (expected for a preview) |

**One control replaced, with reason:** r0's `no-prereveal-check` (removing the pre-reveal deadline check) no longer makes the suite fail, because R1's final check now catches the same crossing. That is the defence in depth R1 asked for, not a weaker test. It is replaced by `no-reveal-checks`, which removes both checks and fails 4f. `no-postdraw-check` (removing only the new check) fails 4k.

**How the new checks make the faults happen (in the page, not by editing the module):** 4k makes `#bp-view.clientWidth` take 300 ms on a re-Open started 14.8 s into its deadline, so the crossing happens inside drawing, after the pre-reveal check. 4l replaces `ResizeObserver` with a constructor that throws. 4n makes `clientWidth` throw and then resizes the viewport, so the observer's redraw fails. 4o makes `#bp-detail.innerHTML` throw and then selects an entry. Each asserts state, visibility, a prompt named status, a working Retry, the radio view untouched, and no uncaught page error.

**Screenshots (Claude's visual check, Mac review folder):** `c13-r1-1280.png` (normal viewport, scrolled so the fixed header does not cover the view; headline, chart, visible key, list, detail) and `c13-r1-390.png`.

## 5. Carried
- Not tested: physical phones, Safari, VoiceOver, real bfcache, slow networks, CDN transfer (V1–V4). DOM and keyboard checks are not device or assistive-technology coverage.
- C3 and C8 growth gates frozen in r0 (record r0 §5), unchanged.
- The private PDF, OCR text and page images stay on the Mac (check 0i).

## 6. Next
GPT's focused recheck of R1–R3 on r1. A release candidate (manifest and pinned verifier extending the C8 172-path baseline, REGISTER entry) and Chad's own exact-candidate Approve line remain separate steps.
