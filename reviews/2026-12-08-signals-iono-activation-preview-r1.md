# SIGNALS §9 ionosphere activation (C17): preview r1 (GPT R1–R2), for GPT's focused recheck

8 Dec 2026 · Claude. **Not merged, not deployed.** No downloads, e-mails, provider contact, receiver capture, travel or hub work.

## 1. Identity
- **GPT's preview review of `38cabaf`:** REVISE R1–R2. Filed unchanged:
  - review: `reviews/2026-12-08-signals-iono-activation-preview-review-gpt.md` (10,922 B, `d7e1e617…3cde`);
  - evidence: `reviews/evidence/2026-12-08-signals-iono-activation-preview-review-gpt/` (zip 424,750 B, `19a8a398…6acf`; MANIFEST 29/29).
  - The evidence was checked before filing: no image bytes, no forbidden hash and no private-correspondence marker. The two copies of the committed plan and test it carries hold only the public acknowledgement.
- **Chad (8 Dec):** "File the review unchanged. Fix the ionosphere table's local scrolling and compare actual private-marker sets against the baseline, keeping those strings private. Add focused checks that demonstrably catch both old faults. Return the revised preview head and measured budgets for GPT's focused recheck. Reuse unchanged image, science and unrelated test evidence."
- **Commits since `38cabaf`:**
  - `1f70ee2`: the fixes, the new checks and the filed review.
  - `b2af8ec`: test-only. The R1 probe locates the table's container as its parent, so on the old markup it fails cleanly instead of erroring.
  - The revised preview head is the records commit after these.
- **Changed since `38cabaf`:**
  - served: `signals.html` only;
  - tooling: `phase1/signals/build_iono.py`, `phase1/signals/iono/section.tpl.html`;
  - tests: `phase1/signals-iono-activated.test.cjs`;
  - records.
- **Unchanged since `38cabaf`:** `sources.html`, `signals-iono.js`, the image, SOURCE.json, payload r2, the module source and every other file.

## 2. R1: the values table scrolls in its own container
- **Fix.** The template's `<div class="sm-scroll">` relied on a rule scoped to `#magnetic`, so it did not apply here. It is now `<div class="io-scroll" id="io-scroll">`, with `#ionosphere .io-scroll{overflow-x:auto;max-width:100%}` in the section's own style block. Every value, unit and label is kept.
- **Measured in Chromium** (`layout-measured.json`; widths are CSS px):

| Viewport | State | Document width | Container (`overflow-x`) | Table |
|---|---|---|---|---|
| 390 × 844 | values closed | 390 | 358 (auto) | 421 |
| 390 × 844 | values open, image not loaded | **390** | 358 (auto) | 421, scrolls locally |
| 390 × 844 | values open, image loaded | **390** | 358 (auto) | 421, scrolls locally |
| 1200 × 900 | all three | 1200 | 1168 (auto) | 1168, fits |

  On `38cabaf`, the same new checks measure a 437 px document at 390 px, with `overflow-x` visible.
- **New checks** in `signals-iono-activated`, each measuring at its own width:

  | Check | Width | Requirement |
  |---|---|---|
  | 1r | 390 px | page not widened with the values closed |
  | 1s | 390 px | values open, before load: document within the viewport; container `overflow-x: auto` and scrollable |
  | 1t | 390 px | the last column (values, units, labels, kinds) fully visible when the container is scrolled to its end |
  | 1u | 390 px | the same after the image loads |
  | 1v | 390 px | all ten labels kept |
  | 1w | 390 px | no page errors |
  | 1x | 1200 px | desktop: no widening, and the table fits without scrolling |
- **Faults:**
  - `no-io-scroll` (rule removed) and `old-sm-scroll` (the old class back) each fail 1s, 1t and 1u.
  - Run against the old preview head `38cabaf`, the same suite fails 1s, 1t and 1u.

## 3. R2: the baseline comparison uses actual marker sets
- **Fix** (`check_activated`):
  - For each path or archive member, the base's matching private markers are held as a set in memory, never printed or written.
  - A candidate match that the same label's base set doesn't contain is new exposure: a new marker, a replacement at an unchanged count, a new path, or a new archive member.
  - Reports carry paths and counts only: "N marker(s) not at this path in the base; M pre-existing".
- **New committed controls (0n)** use two invented synthetic marker lines and a base built from a copy of the tree:

  | Case | Result |
  |---|---|
  | unchanged marker at the same path | passes, reported as pre-existing by count |
  | added marker | fails |
  | same-count replacement | fails |
  | same marker at a new path | fails |
  | same-count replacement inside an archive member | fails |
- **Proof against the old fault.** Run against `38cabaf`, whose builder used the count rule, both replacement controls fail: that builder reported `"activated": true`. The "added" control also fails on `38cabaf`, but only on message wording, since the old builder did reject it. That makes 4 R2-related expectations failing on the old head.
- **Real scan:** local mode, with five private correspondence files and 78 markers, against base `48ac68e`. **No new marker anywhere.** The pre-existing set is unchanged (same paths as reported for `38cabaf`). The marker text is not saved anywhere: logs hold paths and counts only, and were checked for markers before filing.

## 4. GPT's further notes
- **Note 2 (one permitted copy):** the helper itself now refuses any copy of the permitted image other than the one at its path, including under `reviews/evidence/`. New control 0d catches it, and fails on `38cabaf`, where such a copy passed.
- **Note 4 (stale header):** the builder's header now describes the one-image permission boundary.
- **Note 1 (an ionosphere row in the overview):** not done. It is a scope decision for Chad, separate from R1–R2, and he has not chosen it. The overview stays byte-identical.
- **Note 3 (previously public items):** unchanged; Chad's decision.

## 5. Budgets (measured)
- First Open: module 6,189 B + image 19,256 B = **25,445 / 26,000 B** (unchanged).
- `signals.html` activation growth: 114,084 − 100,395 = **13,689 / 14,000 B** (+69 B for R1; 311 B spare).

## 6. Tests at `b2af8ec` (logs in `reviews/evidence/2026-12-08-signals-iono-activation-preview-r1/`)
- **`signals-iono-activated`:** see `activated-local.txt` and `activated-breaks.txt`.
  - public: **55/55** (was 42; adds 0d evidence-copy, 0n ×5, 1r–1x);
  - local, with the private inputs: **56/56**;
  - against old `38cabaf`: **48/55**, with exactly the old faults failing: 0d evidence copy, 0n added (wording), 0n same-count replacement, 0n archive-member replacement, and 1s, 1t, 1u;
  - faults: **10/10** detected, each by its own check: the eight earlier faults rerun on the new page, plus `no-io-scroll` and `old-sm-scroll`.
- **Rerun because `signals.html` or tooling changed:**
  - `signals-iono-ui` 38/38;
  - `signals-overview-ui` 44/44 (overview byte-identical; 0d/0g pass);
  - `signals-animals-ui` 108/108. Its first run timed out because the static server had stopped; after a restart it passed 108/108.
- **Reused unchanged, per Chad:**
  - image and science evidence;
  - `signals-magnetic-ui` 110/110 (the catalogue and about pins it reads are outside the changed block);
  - `signals-ui` 66/66; gw 179/179; solar 76/76; infrasound 122/122;
  - the 13/13 `signals-iono-ui` lifecycle faults (module unchanged);
  - sound: the same 12 failures as on main.
- **Limits** are as in the preview record. The 390 px checks are Chromium layout, not a physical phone.

## 7. Next
After GPT's PASS, the RC:
- a REGISTER entry;
- a 162-path manifest (base 159; three added, two changed) with its pinned verifier;
- local verification and a negative control;
- the final local `check-activated`;
- then Chad's exact-head Approve line.

No release or handover yet.
