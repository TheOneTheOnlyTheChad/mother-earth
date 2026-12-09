# SIGNALS remaining test debt: sound 1c repair (9 Dec 2026). Tests-only preview for GPT's review

9 Dec 2026 · Claude · **tests only.** Branch `signals-sound-1c` from verified main `9c56cd50c40279bf1d163556da3d9f840f9f8626` (`git ls-remote`, tree clean). Change commit `7cdb3d55295c2e174b3adc503a2ad84ba7a4d780` (one file: `phase1/signals-sound-ui.test.cjs`). This record and the evidence are in the records commit that follows it. **No served file changed. No release manifest, merge or deployment.** The Animals separation, C2 and the handover stay held.

This is a **separate repair** from the historical gates (merged `982dbd6`). Sound 1c was never a historical comparison. It was a frozen copy of a current contract, so it is retired rather than frozen to a pair.

**Chad (9 Dec):** "Go for sound 1c only, as a tests-only preview from verified main `9c56cd5…`. Remove the obsolete global catalogue-list comparison. Retain the section-specific 'historical recording' assertion as its own clearly named check. Point to `signals-ui` 1e as the owner of the current catalogue contract. Run the focused sound suite and prove that changing the section's historical-recording label fails the retained assertion specifically. Reuse unchanged shared-catalogue evidence where justified; no broad mutation pack."

## 1. What changed in `signals-sound-ui.test.cjs`
| Before (main) | After (`7cdb3d5`) |
|---|---|
| 1c compared every catalogue control with a list frozen before §11 and §12A (11 hrefs), **and** checked that the 4th list item's state contained "historical recording". It failed by construction (86/87). | **The global list comparison is removed.** 1c now holds only section 4's own assertion, named "1c section 4 catalogue entry: exactly one entry links to #sound and its state reads 'historical recording' (catalogue list: signals-ui 1e)". |
| The section was found by position (`li:nth-child(4)`) | The section is found by its own link (`a[href="#sound"]`) and must appear **exactly once**. This keeps the check independent of the catalogue order that `signals-ui` 1e owns. It is stricter, not weaker: a missing or duplicated entry fails. |
| Header comment: "1c … left as written: a disclosed historical exception" | Header comment: 1c repaired; signals-ui 1e owns the catalogue contract; the fault control is named. |
| No page-level fault control | New `BREAK=page-sound-label`: in the served `signals.html` (route copy, not the file), section 4's label "available: historical recording" becomes "available: recording". The edit must match exactly once (section 4's full link and state), otherwise the run exits 2. The unknown-BREAK exit 2 is kept. |

The assertion text is unchanged: the same `/historical recording/` test on section 4's state. Nothing else in the suite changed (87 checks before and after).

**Owner of the current catalogue contract:** `phase1/signals-ui.test.cjs` 1e asserts all 13 current controls in order (`#em` … `#gw`, including `#radio` and `#radioastro`). 1d covers the 12A/12B labels.

## 2. Results (container; Chromium 158 headless; runs one at a time; static server on 127.0.0.1:8899)
| Run | Result | Log |
|---|---|---|
| Main `9c56cd5`, unchanged suite (before) | 86/1, only the old 1c fails | `main-9c56cd5-signals-sound-ui.log` |
| Preview `7cdb3d5` | **87/0** | `signals-sound-ui-7cdb3d55.log` |
| Preview, `BREAK=page-sound-label` | **86/1, only the retained 1c fails** (`state4` "available: recording") | `signals-sound-ui-break-page-sound-label-7cdb3d55.log` |
| Preview, `BREAK=not-a-break` | exits 2 ("unknown BREAK"), no run | `signals-sound-ui-break-unknown-7cdb3d55.log` |
| `signals-ui` at `7cdb3d5` (owner of the catalogue contract) | **66/0** | `signals-ui-7cdb3d55.log` |

**On reusing the shared-catalogue evidence:**
- **Why I reran `signals-ui`:** the filed `signals-ui` 66/66 log (F1 polish preview) is marked "reused" there, and I could not show it was taken on the current `signals.html` (last changed `5345860`, 8 Dec). So I ran it once, unchanged, at the preview head.
- **Mutation controls:** no broad mutation pack was run. The sound suite's existing module BREAKs were not rerun. Their code paths are untouched, apart from the dispatch line that now tells module breaks from page breaks; the unknown-name exit shows that dispatch still refuses bad names.
- **Server root:** the routed files (`signals.html`, `signals-sound.js`, FLAC, PNG) come from the suite's own repository files. Everything else is byte-identical between main and the branch (§3), so which tree the static server was rooted at does not affect any result.

## 3. Scope check: zero served changes
From `reviews/evidence/2026-12-09-signals-sound-1c-preview/scope-check-7cdb3d55.txt`:
- **Files changed against main:** 1, `phase1/signals-sound-ui.test.cjs`.
- **The 162 in-force served paths:** `git diff --quiet` over them exits 0.
- **Outside `phase1/`, `reviews/`, `docs/` and `*.md`:** nothing changed.
- **`release_manifest.mjs --check`** on a clean export of `7cdb3d5`, against `2026-12-09-signals-s12-rc-manifest.json`: "equal: 162 paths". Its "changed 1" is S12's own recorded change.
- **The records commit** adds only this record, the evidence and the docs entries.

## 4. Carried, unchanged
- **Held, each on its own go:** the Animals 13\* preservation-pin / stale-mutation separation.
- **Held:** C2 and the handover.
- **Still open:**
  - Chad's two privacy decisions;
  - the older Sources overflow at 320 px;
  - untested surfaces: device, VoiceOver, bfcache, network, audio timing and transfer sizes;
  - activation local mode (last 54/2 at `85bf85a`; name the baseline explicitly next time).
