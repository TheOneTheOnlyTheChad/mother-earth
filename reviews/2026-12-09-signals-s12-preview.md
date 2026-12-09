# SIGNALS S12 preview: the ionosphere Sources entry fits on phones, and `smoke-fixes` refuses the wrong server (9 Dec 2026). For GPT's focused review

9 Dec 2026 · Claude. Branch `signals-s12`, built on the reviewed assessment head `279f637` (main `fb19437` plus the assessment). **Preview only: no RC, manifest, merge, deployment, later test-debt repair, C2 or handover.** Production needs Chad's own Approve line on an RC.

**Chad (9 Dec):** "Go for an S12-only preview: add the run-lane guard against the served index, preserving the production Bare Earth default; wrap the hash in `<code>` in both the ionosphere payload's `sources_html` and the generated `sources.html`. Preserve the exact text. Verify builder reproducibility, the ionosphere boundary, narrow layouts with real fonts, and the existing smoke checks. Prove the guard rejects the wrong server and restoring the bare hash restores the overflow failures. Correct the assessment's timeout wording…"

**GPT's assessment review:** accepted, with R1 (keep the payload and the generated page in step) and R2 (guard the served index, not the disk file). Filed unchanged:
- `reviews/2026-12-09-signals-testdebt-assessment-review-gpt.md`: 6,663 B, sha256 `19d15b817b2692855d4160d8c1bf39ee535d761452609039fb613186e3c9fcc0`.
- Zip `reviews/evidence/2026-12-09-signals-testdebt-assessment-review-gpt/SIGNALS-TESTDEBT-ASSESSMENT-REVIEW-EVIDENCE-2026-12-09.zip`: 13,470 B, sha256 `fffa04c740b4647e60e8ec206bd5d0806c13fb4a6aa74bbbe72efd77e0db80e1`.

## 1. Identities and scope
- **Change commit:** `08e31434c455f2ab6ecd24ae5fa3fd345e7c817d`. The preview head is the records commit that carries this file.
- **Served paths changed (1 of the 162):** `sources.html`, 242,292 → 242,310 B (+18 B), sha256 `4f83ff48d34473b5d1fa7d5ad3359d8dc83367dfe3a74016e2a421f8de7c8321`.
- **Unchanged:** `index.html` (the production Bare Earth default, `const START_ON = [];`), CSS, all other pages, assets and the hub.
- **Non-served:**
  - `phase1/signals/iono/gr13l/content.json` (the payload's `sources_html`);
  - `phase1/smoke-fixes.test.cjs` (the guard and the fault controls);
  - records.

## 2. The served change (R1: payload and page together)
- **Hash:** in the §9 ionosphere entry, the PNG sha256 is now `<code>21eb509a…85aad</code>`. The existing rule `.doc p code{overflow-wrap:anywhere}` (`style.css` line 209) wraps it; no CSS change.
- **Heading (also needed):** a `<wbr>` after "Grahamstown/" in the entry's heading.
  - The real-font lane needs only the hash fix. The suite's fallback-font lane (web fonts not loaded) showed the heading's unbreakable "Grahamstown/Makhanda," pushing the page to 464 px at 390 px. A phone that has not loaded the web fonts yet would see the same.
  - `<wbr>` adds a break opportunity without adding any text.
  - This refines the assessment's "only this one [text run] exceeds the edge", which was measured with real fonts.
- **Text preserved:** removing the `<code>`, `</code>` and `<wbr>` tags gives exactly the old `sources_html`. Every other payload key is unchanged, including the image's sha256 pin. The payload's `sources_html` appears verbatim in `sources.html`.
- **Builder reproducibility** (`builder-roundtrip.txt`, on `git archive` exports):
  - `disable` on the preview with the new payload, and on main `fb19437` with the old payload, give byte-identical `signals.html` and `sources.html`, so the exact inverse holds.
  - `enable` from that result with the new payload reproduces the preview's `signals.html`, `sources.html`, `signals-iono.js`, `signals-overview.js`, `SOURCE.json` and the WebP byte for byte.
  - Control: with the old payload it reproduces main's (bare-hash) `sources.html`.

## 3. The run-lane guard (R2: served response, not the disk file)
- **What it does:** new check 0 fetches the **served** `index.html` from the suite's server before any browser work. It requires exactly one `const START_ON = [...]` declaration that includes the four core layers.
  - Otherwise, or if the fetch fails, the suite prints which server to use (`python3 phase1/serve-core-on.py`), prints its summary, and exits 1.
  - `index.html` on disk stays Bare Earth on both servers.
- **Fault controls:**
  - `SMOKE_GUARD=off` defeats the guard.
  - `BREAK=bare-hash`, `no-wbr` and `pre-fix` rewrite the served `sources.html` in the browser only, all pinned to the ionosphere hash and heading. `pre-fix` is the page as released on 8 Dec.
  - A first version of the controls matched the first `<code>`-wrapped sha256 on the page, which belongs to another entry. `pre-fix` refused to apply, which exposed the mistake, and it was corrected before these runs.

| Run (`smoke-fixes`) | Server | Result |
|---|---|---|
| clean | `serve-core-on.py` | **114 passed, 0 failed** (the old 113 plus check 0) |
| clean | plain `http.server` | **stopped by the guard:** check 0 fails (`START_ON = []`), with the server message; 19 passed (the pure FRP and place checks), 1 failed; no browser checks run |
| `SMOKE_GUARD=off` (control) | plain | the old failure returns: 10 failed assertions plus one harness timeout, no summary |
| `BREAK=bare-hash` | `serve-core-on.py` | 108 passed, 6 failed: Sources 360/390/430 overflow; the culprit is the ionosphere hash; page 646 px at 390 |
| `BREAK=no-wbr` | `serve-core-on.py` | 108 passed, 6 failed: the same six; the culprit is the ionosphere heading; page 464 px |
| `BREAK=pre-fix` (8 Dec page) | `serve-core-on.py` | 108 passed, 6 failed: heading and hash; page 646 px (the original S12 picture on the right server) |

All existing FRP, layout, text-integrity and buoy checks pass unchanged on the right server.

## 4. Narrow layouts with real fonts (`sources-realfonts.cjs` / `.log`)
- **Set-up:** Barlow Condensed 500/600/700 and IBM Plex Mono 400/500 from `@fontsource`, served in place of Google Fonts and confirmed loaded. Phone widths use mobile emulation, so the layout viewport widens if content overflows, as on a real phone.
- **Preview:** at 360, 390, 430 and 1200 px the layout width equals the viewport, scrollWidth ≤ the width, and no text is laid out past the edge. The ionosphere heading takes 6/5/4/3 lines.
- **Pre-fix page:** at 360/390/430 px the layout widens to 644 px, with the ionosphere hash past the edge. At 1200 px it fits.
- **320 px, outside S12's 360+ contract, information only:** both versions are 356 px wide because of three other entries (a DOI, the LROC terms, MODIS file versions). This is older than the ionosphere entry and not touched here; recorded for the shortlist.

## 5. Ionosphere boundary
- **`build_iono.py check-activated`, local, with the private inputs** (staged from the Mac and removed after the run): **passes** against main `fb19437` and against the activation base `48ac68e`. `pre_existing_in_base` is identical to the activation RC (Chad's two carried privacy items), and the permitted image appears once at its path.
- **`signals-iono-activated` (local):** 54 passed, 2 failed. The two are the historical scope gates 0g/0k; 0k now names `sources.html`, the expected effect of this change. They are kept visible and repaired separately (shortlist item 3).

## 6. For the RC (not done here)
- Extend the in-force F1 manifest `30138af2…e2b8` for the changed `sources.html` bytes (162 paths, 1 changed), with a pinned verifier.
- A local integrity run with negative controls.
- A final private scan at the RC head.

## 7. Carried and next
- **Unchanged:**
  - the rest of the shortlist: frozen historical gates (items 3–6), sound 1c, the Animals separation;
  - the 320 px note above;
  - Chad's privacy decisions and branch cleanup;
  - device, accessibility and network gaps.
- **Conditions for the later steps (Chad, 9 Dec):**
  - historical gates stay separate from current functional and privacy checks;
  - retiring sound 1c keeps its "historical recording" assertion.
- **Assessment wording corrected** (`reviews/2026-12-09-signals-testdebt-assessment.md`): the plain-server log holds ten failed assertions and **one** logged harness timeout, not two.
- C2 and the handover held.
