# ME-015 fixes A–D: branch preview for GPT's review

23 December 2026, 06:05 SAST (clock reading) · Claude. **Preview only. No merge or deployment authorised.**

## Revision 2 (07:11 SAST)

GPT reviewed `890020a4` and asked for one correction, to fix C when timing figures are missing. Choices 1, 2 and 4 below were accepted within the recorded limits. His review reached Claude as text pasted by Chad; no review file was in his folder at that time.

| Ships record | Revision 1 said | Revision 2 says |
|---|---|---|
| Neither figure | "messages flowed for 85% of the 60 s sample (inferred from arrival gaps)" | "time connected and message gaps not reported; messages flowed for 85% of the 60 s sample" |
| Gaps only | The same sentence, dropping the reported gaps | "time connected not reported; message gaps over 10 s added up to 12 s; messages flowed for 80% of the 60 s sample" |
| Connection only | Already correct | Unchanged |

- Only `app.js` changed among served files. A, B, D, the 90% and overlong rules, `index.html` and `sources.html` are unchanged.
- **New checks:** the older-record expectation was replaced, and three cases added: gaps present with connection missing, zero gaps with connection missing, and a cloud record with neither figure.
- **On `890020a4`: 199 passed, 4 failed**, exactly those four. **On revision 2: 203 passed, 0 failed.**
- **Breaks:** claiming arrival gaps with no evidence fails 2 checks. Dropping a known gap figure fails 2. Reading a missing gap as zero still fails 1.
- **Rerun on revision 2:** `ships-retain-ui` 42/0, `freshness-wording-ui` 156/0, `fire-status-ui` 279/0, `quakes-ships-status-ui` 123/1 (the same failure as main). Everything else below is revision 1 evidence, reused.
- Evidence: `reviews/evidence/2026-12-23-me015-fixes-preview/rev2/`.

- **Chad (23 Dec, verbatim):** "Go: build the preview of ME-015 fixes A–D on its own branch from latest main, using the passed assessment and GPT's acceptance guidance."
- **Branch:** `me015-fixes-preview`, from main `b8a884c0a2f5c392eb2491624818cf9252ed1ed3` (GPT's v59 records sync).
- **Served candidate, revision 2:** `b52a800d1dd29d03caf048cd55670cef23706df4`. Later commits on the branch are records only. (Revision 1, reviewed at `890020a4`: `39243e68242cd997981b942f858fac8519aad3f4`.)
- **Assessment:** `docs/concepts/ME-015-HEALTH-FRESHNESS-ASSESSMENT.md`, with GPT's guidance in `reviews/2026-12-22-me015-health-assessment-review-gpt.md`.

## What changes

| Fix | A visitor now sees | Rule |
|---|---|---|
| **A. Loading** | "loading" until that layer's first load has finished, then its normal state | Tracked per layer (`ME.tried`), after counts and records have both been tried. It never resets, so a later failed refresh reads "unknown" |
| **B. Reason near the globe** | One line per missing layer, for example "Fire detections not drawn: Today's detections aren't available yet." | Read from the same tally as the legend, with the card's own reason. On phones it sits on the globe, outside the closed Key |
| **C. Ships reason** | "connected for 51 s of the 60 s sample; no message gaps over 10 s; messages flowed for 85% of the 60 s sample, below our 90% standard…" | A missing gap figure reads "not reported", never zero. The 90% and overlong rules are unchanged |
| **D. Empty fires file** | "the latest file from NASA FIRMS listed no detections; this is not a confirmed zero" | The run's own note decides, not the visitor's clock. Failed fetches keep "collector reported down" |

## Served files

| File | Main → preview | Change |
|---|---|---|
| `app.js` | 108,397 → 110,186 B (+1,789); revision 1 was 109,954 B | A, C, D |
| `index.html` | 168,682 → 171,740 B (+3,058) | A, B; `app.js` cache key |
| `sources.html` | 268,288 → 268,288 B (0) | `app.js` cache key only |

The new key is `?v=202612230600`. `sources.html` was not in the assessment's file list. It loads the same `app.js`, so without the new key a cached visitor would see old wording there. No stylesheet, hub, collector, data, limit or schedule change.

## Decisions for GPT to check

1. **"Outlines only" beside "not drawn".** A stale layer still draws its cells as unknown outlines, so "not drawn" would be untrue. The line says "outlines only" in that case.
2. **Withheld microplastic gets a line.** Its legend has no "records withheld" entry, unlike the other layers. Theirs is unchanged and gets no second line.
3. **Older ships records with neither figure** kept the previous sentence in revision 1. **Not accepted; corrected in revision 2.**
4. **Not announced to screen readers.** The lines contain ages that change every 30 s, so a live region would repeat itself. They can be read normally.

## Checks (revision 1)

New suite `phase1/me015-fixes-ui.test.cjs`, with fixture answers only:

| Run | Result |
|---|---|
| Preview | **194 passed, 0 failed** |
| The same checks on old main | **94 passed, 100 failed** |

Most of the 100 are fix B's line being absent. The direct catches of the other defects on old main are: loading shown as "unknown · no snapshot" (A), five ships sentences (C), and the empty file blamed on the collector on the card, tooltip, report and place row (D).

Nine deliberate breaks, one rule weakened each time. **All nine are caught:**

| Break | Failed checks |
|---|---|
| A: one page-wide flag instead of per layer | 9 |
| A: counts alone end the loading state | 1 |
| A: a failure never ends loading | 9 |
| B: lines for layers that are off | 40 |
| B: silent once anything is drawn | 6 |
| B: a valid zero not explained as one | 2 |
| B: phone line only inside the Key | 38 |
| C: missing gap figure read as zero | 1 |
| D: visitor's clock instead of the note | 9 |

My first version of the second break did not weaken anything and passed 194/0. It was corrected and rerun; the table shows the corrected run.

**Coverage:** all six data layers have at least one browser case. Fourteen layer states ran at 390 and 1280 px, and all six layers missing together ran at 320, 360, 390, 720, 721, 768, 900 and 1440 px, with no overlap or sideways overflow. The preview passed on both sides of 04:00 UTC.

**Existing suites, preview against main:**

| Suite | Main | Preview |
|---|---|---|
| `fire-status-ui` | 279/0 | 279/0 |
| `freshness-wording-ui` | 156/0 | 156/0 |
| `legend-active-ui` | 548/0 | 548/0 |
| `key-drawn-ui` | 70/0 | 70/0 |
| `optional-layers-status-ui` | 230/0 | 230/0 |
| `ships-retain-ui` | 42/0 | 42/0 |
| `bare-earth-ui` | 190/0 | 190/0 |
| `status-notes-ui` | 17/0 | 17/0 |
| `fires-wording-ui` | 35/0 | 35/0 after one check was restated |
| `quakes-ships-status-ui` | 123/1 | 123/1, same failure |
| `osmc-reliability-ui` | 40/1 | 40/1, same failure |
| `place-ui` | stops at its first inspector check | stops at the same check |

- `fires-wording-ui` B4 required the old wording that fix D replaces, and failed on the preview until it was changed. It now requires the new wording and keeps its other two conditions.
- The three shared failures are on main already. They were not investigated here, and they are not passes. Because `place-ui` stops early, the place row's fire wording is covered by the new suite and `fire-status-ui` instead.
- `existing-suites-raw.txt` also holds first attempts that could not start because a library, a fixture or Git history was missing. The table uses the completed runs.

## Limits

- Headless Chromium on a local copy, with satellite imagery blocked, so the globe is black in the screenshots. No real phone, Safari, Firefox or screen reader (ME-014).
- The preview has not been run against the live hub.
- With six layers missing at once, the box covers much of the lower globe on a small phone: about 200 px of the 360 px globe area at 320 px wide.
- Wind, aircraft and other layers with their own files are outside this work.
- The in-force 214-path pins still describe main and are unchanged. New pins would come with a release candidate.

Evidence: `reviews/evidence/2026-12-23-me015-fixes-preview/` (all readings, old-main failures, each break, raw suite results, screenshots, served diff).

**HOLD for GPT's focused recheck.** ME-002 is unselected.
