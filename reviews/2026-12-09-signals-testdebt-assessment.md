# Remaining test debt: shortlist and S12 (`smoke-fixes`) diagnosis (9 Dec 2026). For GPT's review

9 Dec 2026 · Claude · docs only. Branch `signals-testdebt-assess` from main `fb19437`. **Nothing repaired, repinned, built or deployed. No served file changes.** The only runs were `phase1/smoke-fixes.test.cjs` twice, plus one live read-only measurement in the browser pane. Everything else reuses filed evidence and reads the test code.

**Correction (9 Dec, after GPT's review):** the plain-server log holds ten failed assertions and **one** logged harness timeout (log line 19, raised at suite line 109) with no final summary, not two timeouts. The text below is corrected in place; GPT's review is filed as `reviews/2026-12-09-signals-testdebt-assessment-review-gpt.md`.

**Chad (9 Dec):** "Before C2, bring back a short, concrete shortlist of the remaining test debt: what each failing check originally protected, why it fails now, and the smallest justified repair or retirement. Start with `smoke-fixes` S12 diagnosis only. Keep served files unchanged; no blanket repinning, broad test run, feature build or handover yet."

## 1. S12 `smoke-fixes` diagnosis
**What it protects.** These are the guards for GPT's 6 Nov live-smoke findings:
1. FRP is shown as delivered on every surface (a positive value never reads as 0; a reported zero and a missing value stay distinct).
2. Sources and Details have no page-level horizontal overflow at 360/390/430 px, and no text laid out past the page edge.
3. The place view layout at 1280 px.
4. The buoy collection wording.

**Why it fails: two separate causes.**
| Run | Result | Cause |
|---|---|---|
| plain `python3 -m http.server` (how the S12 baseline was recorded) | 10 failed assertions (fire cell record list, record link, FRP row, the fire cell click) and one logged harness timeout (log line 19, from suite line 109), with no final summary | **Harness/run-lane fault.** Since Bare Earth (`43423b1`, 17 Nov) `index.html` has `const START_ON = [];`, so no layer is on at load and the fire layer the suite clicks is absent. START-HERE already says that pre-Bare-Earth page suites must be run against `phase1/serve-core-on.py`. S12 was recorded on the wrong server. |
| `python3 phase1/serve-core-on.py` (the documented server) | **107 passed, 6 failed** | All the FRP, place-view and buoy checks pass. The 6 failures are a **real page defect**: Sources at 360, 390 and 430 px has a page-level horizontal overflow, and text is laid out past the edge. |

**The defect, confirmed live** with real fonts (IBM Plex Mono and Barlow Condensed loaded) at a 390 × 844 emulated viewport, on the deployed `sources.html`:
- Exactly one text run is laid out past 390 px: the §9 ionosphere entry's "(PNG, 66,135 bytes, sha256 21eb509a…85aad, retrieved 6 December 2026)". It reaches 644 px, so the page's layout width becomes 644 px (`innerWidth` 644 against a visual viewport of 390).
- **Cause:** the 64-character hash is plain text in a `<p>`. The page's existing rule `.doc p code{overflow-wrap:anywhere}` (`style.css` line 209) wraps hashes only inside `<code>`.
- **Introduced:** with the §9 ionosphere release (merge `dd93a33`, 8 Dec).
- **Lesson:** because S12 was carried as a "baseline exception that fails identically on main", a new real failure inside it went unseen at the ionosphere release. A baseline exception must be re-read when its failure set changes, not only counted.

**Smallest justified actions:**
1. **Tests only:** make `smoke-fixes` refuse to run against a page whose `START_ON` is empty, with a one-line message naming `serve-core-on.py`. A wrong run lane then cannot report 10 false failures again. Expected afterwards: 113/113 once item 2 lands; until then, 107/6 on the right server.
2. **Served fix (needs Chad's separate go and its own small RC):** put the hash in `<code>…</code>` in the ionosphere Sources entry. One line of `sources.html`, covered by the existing `style.css` rule; no CSS change. Its checks: smoke-fixes Sources 360/390/430; the ionosphere boundary (`check-activated`); a manifest extended from `30138af2…e2b8`.
   - Other bare hashes on the page were not surveyed beyond this text-past-edge check. Only this one exceeds the edge.

## 2. Shortlist of the remaining failing checks
| # | Check (suite) | What it originally protected | Why it fails now | Smallest justified repair or retirement |
|---|---|---|---|---|
| 1 | **S12 `smoke-fixes`** | GPT's 6 Nov live-smoke fixes (see §1) | Wrong server for 10 failures plus one logged harness timeout. A **real** Sources overflow at phone widths for the other 6 (live, since 8 Dec). | Tests: a run-lane guard (§1, item 1). Served: the one-line `<code>` fix (§1, item 2), on Chad's go. |
| 2 | **sound `1c`** (`signals-sound-ui`) | The catalogue exposed exactly the released sections as controls; nothing linked early | A frozen list from before §11/§12A. **The same contract is owned and kept current by `signals-ui` 1e (66/66).** | **Retire 1c**, with a one-line pointer to `signals-ui` 1e as the catalogue's owner. No replacement list. |
| 3 | **activation `0g`, `0k`** (`signals-iono-activated`) | The ionosphere activation candidate's scope: the inverse restores its base exactly, and only the ionosphere files and the overview row change | Both default to "current tree against its own merge-base". On any later tree the scope is meaningless (0k now lists nothing; 0g cannot invert later features). | **Freeze the scope gates to the reviewed pair**: candidate `aed7627` against base `48ac68e`, unless overridden. The `check-activated` privacy scan keeps running on the current tree. Tests only. |
| 4 | **overview `0g`** (`signals-overview-ui`) | The overview payload stayed bounded against base `bdcea3b` (only the overview's own files and the enumerated ionosphere activation) | It measures the working tree, so every later approved change (F1, T1/T2, the repaired suites) is listed. | **Freeze to the reviewed pair:** the overview RC `2953308` (or the activation head `aed7627`) against `bdcea3b`. Tests only. |
| 5 | **radioastro `0b`** (`signals-radioastro-ui`) | `signals.html` static growth for §12A was above 0 and within its D12 budget | It measures the working tree against `origin/main`. After the merge, and with later features, this is no longer §12A's growth. | **Freeze both sides:** the §12A RC head `2622f9f` against its base. Tests only. |
| 6 | **animals `19b`** (`signals-animals-ui`) | `signals.html` growth for §5 stayed ≤ 3,500 B (shell plus loader) | The same pattern: working tree against `origin/main`. | **Freeze both sides** (the §5 candidate `302a370` against its base). Tests only. |
| 7 | **Animals 13\* preservation pins, 42 on main plus 13bf `signals-seismic.js` since F1** (`animals-tab-ui`) | While Animals was integrated (Nov–Dec), other features' files (Moon, Sun, Tides, Timeline, Signals pages) had to stay byte-identical to each feature's baseline | Every later approved release legitimately changed those files. Each release now carries its own served manifest and pinned live verifier, so these pins no longer guard anything current. | The small **test-only separation** already foreseen (plan §4): Animals functional checks stay as the gate; the 13\* pins move to a historical mode that checks each pin against its own frozen commits, or retire with the reason recorded. **No repinning to current files.** One bounded step, not an Animals expansion. |
| 8 | **Two stale Animals tamper definitions** (`tl-script-edited`, `mh-sources-section-edited`) | Mutation controls proving the 13\* pins bite on `timeline.js` and the Moon-height Sources paragraph | The target text no longer exists (`const MIN_SPAN = 1` is now `let MIN_SPAN = 1`; the Sources sentence was reworded), so the break does not apply. | **Go with item 7:** they move or retire with the pins they test. |

## 3. Proposed order (each step on Chad's go, one at a time)
1. **S12 run-lane guard** (tests only) **and the one-line Sources `<code>` fix** (served; its own small RC). This is the only item with a user-facing effect.
2. **Items 3–6, "freeze historical gates to their reviewed pair"**: one tests-only change across four suites, all with the same pattern. Each frozen gate must still fail on its own historical fault control.
3. **Item 2:** retire sound 1c.
4. **Items 7–8:** the Animals separation, as its own bounded step.

C2 band overlays and the handover stay held.

## 4. Evidence
`reviews/evidence/2026-12-09-signals-testdebt-assessment/`:
- `smoke-fixes-plain-server-0420c0a.log`: 10 failed assertions plus one logged harness timeout, no final summary.
- `smoke-fixes-serve-core-on-0420c0a.log`: 107 passed, 6 failed.
- The live 390 px measurement is recorded in §1. It was read only: the page was not changed, and the viewport was reset afterwards.

Reused, not rerun:
- The Animals main log (`reviews/evidence/2026-12-08-signals-polish-preview/animals-tab-ui-main-3d3c78d.log`; 349/42, all 13\*).
- The activation and overview logs (`reviews/evidence/2026-12-09-signals-tooling-preview/signals-iono-activated-public-efb4def.log`, `…/signals-overview-ui-main-8aa1d0a.log`, `…/signals-overview-ui-preview-efb4def.log`).
- The sound repair logs (1c).
