# Animals: read-only audit of `animals-assessment-rc` against current main, and the Animals queue

30 Nov 2026, 13:29 UTC (clock reading); **rev 1.1** 13:40 UTC, §5 item 5 and the Cape Vidal row corrected after GPT's preparation review (`reviews/2026-11-30-animals-preparation-gpt-review.md`). Claude ("Animals 5" thread), on Chad's line of 30 Nov 2026: "Go: Animals preparation only. Record R1/R2 closed under GPT's review, correct the release drafts, audit the parked assessment branch against current main without changing it, and prepare the IWC-only whale-summary brief. Return a readiness list. No implementation, heavy test runs, release integration, merge or deployment yet."

**Nothing was changed on the branch or on main's page files.** The trial merge was done in memory (`git merge-tree`), and the light checks ran in a separate read-only worktree of the branch. No browser suite was run. This packet goes with the corrected drafts on the same docs-only branch: `reviews/2026-11-30-animals-assessment-release-checklist-draft.md` (rev 2) and `reviews/2026-11-30-animals-assessment-register-draft.md` (rev 4).

## 1. Where things are

| | |
|---|---|
| Branch head | `ab1a223` (23 Nov 2026 04:53:42 UTC commit time), unchanged |
| Main read | `fab6656` (this thread's R1/R2 record, 30 Nov) |
| Merge base | `7960335` (23 Nov 2026 04:25:27 UTC) |
| Main commits since the base | 558 |
| Branch commits since the base | 22 |
| Permission | R1 and R2 closed, 30 Nov 2026 (`docs/research/animals-source-audit/ENQUIRIES-ANIMALS.md` rev 8) |

The integration recorded in checklist Part A (23 Nov) is stale.

## 2. What the branch changes, outside docs and reviews

Twelve files, as on 23 Nov:
- **New:** `animals-assessment.js`, `assets/animals/assessments-R1.json`, `phase1/animals/red-list-assessments.json`, `phase1/animals/build_assessments.py`, `phase1/animals/build_assessments.test.py`, `phase1/animals-assessment-ui.test.cjs`.
- **Changed:** `animals.html`, `animals.js` (header comment only), `style.css` (four added rules), `sources.html` (the Animals section), `phase1/animals-tab-ui.test.cjs`, `phase1/animals-census-ui.test.cjs`.

## 3. What main changed in the same files since the base

| File | Main since the base | Trial merge |
|---|---|---|
| `animals.html` | the zebra card's land-context block and its script (`animals-context.js`); stylesheet key moved | **conflict, two hunks**, both mechanical (below) |
| `sources.html` | Animals journey-context line; Moon and Sun sections | merges cleanly |
| `style.css` | +211 lines (Moon, Tides, Nature context and others) | merges cleanly |
| `phase1/animals-tab-ui.test.cjs` | +749 lines: new baselines (Moon, soil, Timeline) and check 13e's byte-for-byte Sources rule | merges cleanly as text; **needs review**, see §5 |

Main also added, in the Animals area, `animals-context.js`, `assets/animals/zebra-botswana-Z3866-context-R1.json`, `phase1/animals-context-ui.test.cjs` and the journey-context builders and fetchers. The branch touches none of them.

**The two conflict hunks in `animals.html`:**
1. The stylesheet link: main `style.css?v=202612250800`, branch `style.css?v=202612250100`. **Neither is right at release:** the merged file needs a key no page on main has used. Today main uses `202612250800` on six pages and `202612250900` on `timeline.html`. Choose the key on the day, after a fresh look.
2. The last script line: main adds `animals-context.js?v=202612250100`, the branch adds `animals-assessment.js?v=202612250100`. **Keep both**, context first, as the trial merge orders them.

Other keys: the branch's `animals.js?v=202612250100` stands, since main has not changed `animals.js` since the base. `animals-assessment.js` has never been served.

## 4. Light checks run today (read-only worktree of `ab1a223`)

| Check | Result |
|---|---|
| `python3 -I phase1/animals/build_assessments.test.py` | 86 passed, 0 failed |
| `python3 -I phase1/animals/build_assessments.py --check` | identical, `assessments-R1.json` `b1c7afa9…8265` |
| `animals-assessment.js` sha256 | `2df25f9a…`, the file GPT reviewed |

No browser suite and no break was run (Chad's line). These two checks show the branch's own data and builder still agree; they say nothing about the merged page.

## 5. What integration will have to do (for the release slot, not now)

1. **Merge current main** into the branch on the day. Resolve the two hunks as in §3. Report every non-docs file main brings.
2. **Rerun the six checks** of checklist Part A, one at a time, **and the 18 breaks**: page files changed through the merge.
3. **`animals-context-ui`**: the zebra card now carries both the land-context block and, after merge, the assessment block. The suite must pass on the merged page, and the two blocks' order and spacing should be looked at on a screenshot.
4. **`animals-tab-ui` check 13e**: main's 13e holds `sources.html` byte for byte to reviewed baselines, allowing exactly one reviewed Animals Sources line (`CTX_SOURCES`). The card adds the five-cards Sources sentence, so 13e needs a second reviewed allowance, made the same way, and its break rerun.
5. **Release manifest and shared files (corrected in rev 1.1, GPT's preparation review of 30 Nov).** The Animals release gets **its own manifest**, written from the exact frozen candidate (checklist step 3a): every served path, size and sha256, carrying forward the currently protected files and assets with each change listed and reviewed, plus the Animals data. It goes to GPT with the candidate and its hash is pinned before Chad's lines; the served check compares live bytes with it and never regenerates expected values after the merge. **Moon is closed:** its manifests (`reviews/evidence/2026-11-30-moon-lolapts-manifest.json` and earlier) stay unchanged as historical release records, and a later legitimate difference from them does not reopen Moon. `phase1/moonsci/served_manifest.mjs` is not run for this: without an option it overwrites the Moon 12b record, and `--pane` derives expected values from the current tree. Per GPT's sequencing advice, the card goes in its own release slot while the active stream's candidate is held; an active Sun candidate that later takes in the released main gets its own updated candidate evidence and checks before its own approval.
6. **Other suites** covering `style.css`, `sources.html` and the header (`desktop-overflow`, `smoke-fixes`, `header-tabs`), with the right local server.
7. **Source freshness.** The five records were last checked on 22 Nov 2026 against edition 2026-1. Today the Red List's assessment-updates page could not be read by a page fetch (client error), so whether a newer edition has been released is not known. At integration, read the updates page and the five assessment pages in the browser, confirm the terms are still version 3.1, and move the check and access dates only on a successful check.
8. **Sources sentence.** It names the Terms and Conditions of Use, version 3.1; IUCN's reply says the use "fits within" the terms. Claude reads no change as needed; GPT confirms at release review (checklist step 2).

## 6. The Animals queue (readiness list)

| Item | Permission | Proposal or brief | Code | Validation | Chad's decision | Left before release |
|---|---|---|---|---|---|---|
| **Assessment card** (five species, IUCN) | **Closed** (R1, R2; 30 Nov) | Build brief done, GPT-reviewed (22 Nov) | Built, `ab1a223`, GPT code review passed (22–23 Nov) | Stale (integration of 23 Nov) | Release decisions and lines not given | Checklist steps 2–11: §5 above, GPT release review, REGISTER line, merge line, served check |
| **IWC-only whale summary** (BSC humpbacks) | **Cleared in writing** (IWC, 25–26 Nov) | **Brief drafted today** (`docs/concepts/ANIMALS-WHALE-SUMMARY-BRIEF.md`), for GPT | None | None | Choices W-D1 to W-D4 in the brief; implementation go not given | GPT brief review, build, candidate review, REGISTER, release |
| **Cape Vidal panel** | Open: scientific clarification from the author, and reuse terms from the appropriate rights holder where required (not every attributed factual value needs permission); a call with the lead author was expected; anything agreed counts once in writing | Design fixed in `WHALE-RECOVERY.md` §4 | None | GPT verified the five values | None | Written permission, its own review and build |
| **ATAP / SAIAB** (duckbill rays first) | Offer to discuss from the data owner; no data or terms | None | None | None | Chad's reply drafted 26 Nov, his to send | Data, terms, a source audit, then a proposal |
| **NOAA bottlenose dolphins** | First reply only; fuller answer after Thanksgiving | None | None | None | Answering is Chad's | Everything |
| **African penguin enquiry** (Dr Sherley) | No reply | — | — | — | — | — |
| **East Walker corridor context (C1b)** | Not a permission question | Brief and budget written | Zebra tools only, by design | — | Go for the budget (585 FIRMS requests, about 708 MB of tiles) not given | Extraction, build, review, release |
| **Device checks, whole Animals page** | — | — | — | Phone, Safari, screen reader, print, true 200 % zoom: not tested | Chad's call when | — |

**The nearest release candidate is the assessment card.** It is not ready to publish today. Its only remaining blockers are the release work in §5 and Chad's lines.
