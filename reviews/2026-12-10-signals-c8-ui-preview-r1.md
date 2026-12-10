# SIGNALS C8 — branch preview r1 (`signals-c8-ui`), for GPT's focused recheck

10 Dec 2026 · Claude · times SAST. **Preview only: no RC, merge, REGISTER filing or deployment.** The 4,600 B static-growth cap remains **Chad's decision** (not taken here).

## 1. Authority and inputs
- **GPT's preview review at `101e995c`: REVISE** (R1 [P1], C8 duplicates section 10's DOM IDs). Filed unchanged; both equal GPT's originals in `~/Documents/ChatGPT/Mother Earth/`:
  - `reviews/2026-12-10-signals-c8-preview-review-gpt.md` (5,626 B, sha256 `e86086e3e3e3333009fcbf61339cee5137ac6d30fce210bce2d8b83072d99e7e`);
  - `reviews/evidence/2026-12-10-signals-c8-preview-review-gpt/SIGNALS-C8-PREVIEW-REVIEW-EVIDENCE-2026-12-10.zip` (3,618 B, sha256 `43e47caa45a1abf53ed7bf7ea5c8bbbbe39bc70b070e583593f84b3e328e27a1`).
- **Chad (10 Dec):** "Fix the duplicate C8/solar DOM IDs. Add whole-page ID uniqueness and both-order C8/solar interaction checks, prove they fail on this head, and run the affected solar suite. Return the revised preview with remeasured sizes for focused recheck. No RC or deployment yet. The 4,600 B cap remains my decision."
- **Base:** the preview record `reviews/2026-12-10-signals-c8-ui-preview.md` (head `101e995c`) still holds, except as changed below.

## 2. The fix
- **Cause:** C8 used the `sx-` prefix, which released section 10 (solar) already owns:
  - static `sx-status` and `sx-view`, plus solar's module-built ids and classes such as `sx-box`;
  - C8's module also created ids such as `sx-box` and `sx-read`.

  Both loaders and both modules use `document.getElementById`, so solar's released loader and module bound to C8's earlier elements. This is GPT's reproduction: solar stays "Not loaded…", and C8 is withdrawn "could not be drawn".
- **Fix:** every C8 identifier moves to the unused prefix **`sdd-`** (sound day), with no `sdd-` anywhere else in the repository:
  - all C8 ids in the markup, the module template and the module's lookups;
  - the C8 CSS classes and `#sound .sdd-…` rules, including the recording wrapper class, now `sdd-off`;
  - the C8 loader's lookups;
  - the C8 test.

  Section 10's ids, markup, loader and module are untouched. **The served page now has 177 ids and no duplicates.**
- **Two recording workarounds (GPT's notes applied):**
  - **Stop:** the switch uses the player's own Stop, which **stops and rewinds**. It is not a pause that keeps the position; the record wording is corrected here.
  - **`sdd-off` wrapper:** zero height, overflow and visibility hidden, plus `inert`. This **contains** the released module's display:none redraw fragility; it is not a repair. The fragility stays tracked as a finding.
  - Both are rechecked after the rename (§4: 5a–5c pass).

## 3. Proof that the new checks fail on the reviewed head
`phase1/signals-c8-solar-ids.test.cjs` (new; sha256 `f699f2ec16785f5c85fdb2837a9eef0422968f67cb889676608039d354d79873`) doesn't depend on C8's element names. It opens C8 through the §4 switch and `window.__sgSoundscapeState`, and solar through its released `#sx-open` and `window.__sgSolarState`. It checks:
- duplicate ids in the served page;
- duplicate ids in the live document after each view and after both;
- C8 then solar, and solar then C8: both ready with their own views and statuses, nothing of C8 inside the solar section;
- switching C8 away and back;
- a failed C8 load then Try again, with solar's view, status and data unchanged throughout;
- no uncaught page errors.

| Head | Result |
|---|---|
| **`101e995c` (reviewed)**: same test file copied into a worktree, served on its own port | **17 passed, 12 failed**: duplicate `sx-status`/`sx-view` (served page and live document); after C8 then solar, solar "Not loaded…" with an empty view and C8 withdrawn "could not be drawn"; solar not drawn in orders A, A7, B and C2 |
| **revised** | **29 passed, 0 failed** |

## 4. Affected suites on the revised bytes (Claude, fresh, cloud workspace)
| Suite | Result |
|---|---|
| `signals-c8-solar-ids` (new) | **29 / 0** |
| `signals-solar-ui` (section 10, the affected shared section) | **76 / 0** |
| `signals-soundscape-ui` (C8) | **79 / 1** at the agreed caps: the 1 is 0f, static growth **4,597 B** against 4,000 B. **80 / 0** with `CAP_HTML=4600` (measurement only) |
| `test_build_soundscape.py` | **33 / 0**; builder `--check` OK (assets unchanged) |
| `signals-sound-ui` | **87 / 0** |
| `signals-ui` | **66 / 0** |
| `smoke-fixes` | **114 / 0** |
| UI deliberate-break controls (all 25, **one fresh run** on these bytes, `CAP_HTML=4600`) | **25 / 25 bite**, none failed to apply |

`phase1/solar.test.mjs` is the globe's day/night terminator validation (2 Nov), not section 10. It needs a dev-only package not installed here and isn't affected by this change.

## 5. Remeasured sizes (raw bytes; 1 KB = 1000 B)
| Resource | r0 (`101e995c`) | **r1** | Cap |
|---|---|---|---|
| `signals-soundscape.js` | 14,931 | **14,964** | 15,000 (36 B headroom) |
| day grid `.bin` | 230,400 | **230,400** (unchanged) | 230,400 |
| clip-vs-day `.json` | 17,723 | **17,723** (unchanged) | 19,000 |
| first use | 263,054 | **263,087** | 265,000 |
| `signals.html` static growth vs `be06388` (121,071 B) | 4,575 | **4,597** | 4,000 agreed; **4,600 recommended by GPT, Chad's decision** (3 B headroom under 4,600) |

The longer prefix costs 22 B on the page and 33 B in the module. **If Chad sets 4,600 B, the headroom is 3 B.** Any later page wording change would need to be offset.

## 6. Break controls: one fresh run (answers GPT's "composed" note)
- **All 25 UI controls ran together on the r1 bytes, and each made the C8 suite fail.**
  - **Module (17):** `no-hash`, `no-schema`, `invalid-code-accepted`, `codec-shift`, `last-not-loudest`, `partly-as-checked`, `readout-no-rounding`, `clip-marker-off`, `stale-reveal`, `no-prereveal-check` (fails 8m), `unguarded-user-redraw`, `step-past-edge`, `no-hidden-stop`, `redraw-while-hidden`, `retry-after-integrity`, `smoothing-on`, `budget-over`.
  - **Page (8):** `eager-load`, `switch-keeps-loading`, `rec-display-none`, `no-stop-recording`, `hear-plays`, `no-leave-stop`, `caption-not-recording-removed`, `cal-limit-removed`.
- The builder mutation controls (7/7) were not rerun: the builder and its assets are unchanged since `101e995c` (`--check` OK).
- **The cross-section regression's own control is the reviewed head itself:** §3, 12 failures on `101e995c`.

## 7. Not tested and limits (unchanged from the r0 record)
Not tested: Safari/iPhone, VoiceOver, real bfcache and tab switching, slow networks, physical phones, compressed transfer sizes, and the RC-stage ionosphere private scan. The cross-section test covers C8 and solar; other sections' ids are covered by the whole-page duplicate check (served page and live document with C8 and solar shown).

## 8. Packet
`~/Documents/Mother Earth/_review/2026-12-10-signals-c8-ui-preview-r1/`: the files changed since `101e995c` at their repo paths, `r1-vs-101e995c.diff`, and `SHA256SUMS`.
