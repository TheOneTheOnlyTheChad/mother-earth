# SIGNALS §9 ionosphere activation (C17): preview, for GPT's focused review

8 Dec 2026 · Claude. Times UTC unless marked SAST. **Not merged, not deployed.** Production needs Chad's own `Approve:` line naming the exact RC head. No downloads, e-mails, provider contact, receiver capture, travel or hub work.

## 1. Authority and identity
- **Chad (8 Dec):** "Go: continue with C17 ionosphere activation in this thread, before cleanup and handover. Prepare the preview now; production still needs my exact-candidate approval. Start from current main and integrate the preserved ionosphere build without replacing the released overview. Apply both permissions: exact SANSA acknowledgement, original LGDC source link, pixel-identical image, visibly separate overlays, and "autoscaled — not manually verified" labels. Keep correspondence private. … Return the exact preview head and evidence for GPT review, then prepare the RC after it passes."
- **Branch `signals-iono-activate`** from main `48ac68e` (overview release `66d8d11` plus its close-out records):
  - `a1d55ac`: the reviewed completion-plan and overview-proposal records merged in from `signals-overview-assess` (`7053b4f`). STATUS and the checklist conflicted; both sides were kept, newest first, with checklist rev 94 above revs 93 and 92.
  - `01c1a9b`: records corrections (§2 below).
  - `61f9684` … `553143f`: the activation and its tests. **Served payload: `553143f`**; all served bytes are final there.
  - `6f2ec87`: test-only. Activation check 1h also requires one load generation per Open, because the eager-load fault was caught on one run and missed on another. The activation suite and its faults were rerun at `6f2ec87`; the other suites in §6 ran at `553143f`, and no byte they test changed after it.
  - **Preview head: the records commit after it** (this file and its evidence; no served or tooling byte changes).
- **Permissions** (summaries; the correspondence stays private on the Mac):
  - **SANSA Space Science, 8 Dec:** this one ionogram (GR13L, 2 May 2024, 10:25 UT) may be hosted on the site and kept in the public repository, as the original PNG or a pixel-identical lossless WebP, for noncommercial educational use, with no LGDC accounts needed. Conditions:
    - the exact acknowledgement;
    - a link to the original LGDC source page;
    - overlays visibly separate from the image;
    - quoted autoscaled values labelled as autoscaled and not manually verified.
  - **GIRO/LGDC, 7 Dec:** educational use is fine.

## 2. Records corrections (Chad's go, items 3–4)
- **Completion plan rev 1.3:**
  - **C0 completed** (the overview, merge `66d8d11`; added to the completed-foundation table). The in-force served comparison is now the overview's 159-path manifest.
  - **C1 stays §10 solar imagery.**
  - **C17 moves from held to in progress**, quoting this go.
- **Overview labelled C0.** The overview release record and checklist rev 94 first said "C1"; both are corrected in place.
- **Hub summary.** GPT's read-only triage is filed unchanged: `reviews/2026-12-08-hub-status-readonly-triage-gpt.md` (4,563 B, sha256 `6717d768…b825`).
  - **What the triage shows:** public `/status` lists the latest logged row per job, so it does not show the current health of each published layer.
    - opensky-bbox's row dates from 31 Oct, before the trip.
    - history:drifter-fixes' row is from 3 Dec, and drifter history has received data since.
    - firms:recovery is a separate recovery job; the main FIRMS runs are OK.
    - ships' last Mac attempt timed out, but the published envelope stayed OK through the cloud fallback.
  - **Corrected summaries:** the overview release record, its STATUS entry, the programme close-out and the current handover now say this, with a dated note in each.
  - Older records are history and were left as written.
  - No hub investigation or repair was done.

## 3. What the activation changes (served)
| Path | Before (main) | After |
|---|---|---|
| `signals.html` | 100,395 B `fcc2d11c…6c39` | 114,015 B `582ada9a…b82b`, +13,620 B |
| `sources.html` | 237,939 B `39403494…12db6` | 242,292 B `f4e7c4e1…9ccd` |
| `signals-iono.js` (new) | — | 6,189 B `87df399d…0ede`; SRI `sha384-mvUVRp/yU7wdgaTzyVvHEatRccOBIPByVmG5uyVT2ie9AEsgPc7zq9W1kdrLMhOC`; key `202612081300` |
| `assets/signals/ionosphere/signals-iono-GR13L_20240502_102500.webp` (new) | — | 19,256 B `6f36e687…f4f6`: the WebP GPT checked pixel-identical on 6 Dec (also checked with Pillow) |
| `assets/signals/ionosphere/SOURCE.json` (new) | — | 2,434 B `0c673d1b…0b9a` |

- **Nothing else served changes** (test 0k compares against the base).
- **The released overview is byte-identical:**
  - its block, module, rows and builder are unchanged;
  - `build_overview.mjs --check` passes;
  - it still draws 66 marks with one request, beside the ionogram.
- **Overview row:** the overview names no ionosphere term (its check 1e), and **no ionosphere row was added**. Adding one would rebuild the module just released. It can be a small follow-up if Chad wants it.
- **Budgets (D9):**
  - first Open (module + image): 25,445 B ≤ 26,000;
  - `signals.html` static growth: 13,620 B ≤ 14,000.

## 4. The providers' conditions: where each is met, and the check that bites
| Condition | Where on the page | Checked by (break that proves it bites) |
|---|---|---|
| Exact SANSA acknowledgement | The credit line directly under the image's place. It is static, so it is visible before anything loads. It is also in the Sources entry and in SOURCE.json. | Builder refuses a payload whose credit or Sources entry lacks it verbatim (0h). `check-activated` (control 0d). Browser 1c and 1q. Breaks `ack-changed`, `credit-hidden-until-load`. |
| Link to the original LGDC source page | "The original source page (LGDC)", beside the acknowledgement, to `lgdc.uml.edu/ionoweb/ionoimage?ursiCode=GR13L&mid=56584324&time=2024-05-02T10:25:00`, and in Sources. | Builder (0h). `check-activated`, which also refuses any provider link not in the reviewed content. Browser 1d. Break `no-source-link`. |
| Pixel-identical image | The 6 Dec WebP, unchanged. The retrieved PNG is not published. | `check-activated`: the permitted sha, once, at its path. A copy elsewhere, a re-encoding (compared by pixels) or an extra asset is refused (controls 0d). Browser 1i: the shown pixels equal a Pillow decode of the WebP. Break `labels-in-image`. |
| Overlays visibly separate | Mother Earth's labels are an SVG layer beside the `<img>`. The caption says the image is unchanged and that the circles and lines are Mother Earth's own separate layer. They can be switched off to show the original alone. | Browser 1j, 1k, 1l. Breaks `labels-not-switchable`, `labels-in-image`. |
| "autoscaled — not manually verified" | Each of the ten table values; the table caption, including the confidence code; the label marks quoting the program's numbers (2, 3, and 1's fmin); the intro's foF2; the description's foF2, fxI and hmF2; the credit; the Sources entry. | Builder: a number equal to a printed value must be followed within 80 characters of its sentence by the label (refusal controls 0h). Browser 1e, 1f, 1g. Break `no-auto-label`. |

Wording changes from r1, only where a condition required them:
- the credit and the Sources "Credit and terms" paragraph, which now state the permission and its limits;
- the labels;
- two of my own readings of the plot reworded so that they no longer look like the program's values ("near 100 km … below about 3.6 MHz", in place of "2.6–3.6 MHz");
- the caption about the separate layer.

The image, alt text, label positions, explanation steps, rows and kinds are unchanged.

## 5. Private material: what stays private and how it is protected
- **Never committed:**
  - the correspondence (Mac `research/signals-correspondence/`);
  - the retrieved A1 PNG;
  - A2 and A3 (9 and 11 May);
  - the three ionogram lists;
  - payload revisions r0 and r1.
  
  Private inputs were staged into the container's private folder, used and kept out of the repository. The usual removal is at cleanup.
- **`build_iono.py check-activated`** (replaces the disabled check for an activated tree):
  - eight hashes forbidden: A1 PNG, A2, A3, the three lists, r1 and r0;
  - A2 and A3 compared by pixels;
  - the permitted image allowed only by its sha, at its path; a re-encoding elsewhere is refused;
  - payload JSON allowed only at its two paths (synthetic fixture and the committed GR13L content);
  - with `--forbid-text-from` (local runs only), distinctive strings from the private correspondence files must not appear beyond what the candidate's base already held.
  
  The markers are read from the private files at check time. They are never stored in the repository, not even encoded.
- **Result in local mode:**
  - eight hashes;
  - two pixel references;
  - the permit reference;
  - five correspondence files, 78 markers;
  - exactly one copy of the permitted image;
  - **no new private material**.
- **Pre-existing on public main before this branch (not introduced here; reported for Chad):**
  - `reviews/2026-12-06-signals-ionosphere-assessment-review-gpt.md` (filed 6 Dec), and the same file in its evidence zip, contains the enquiry text that was later sent and the two provider contact addresses. That is 8 markers.
  - `REGISTER.md` contains Chad's own Gmail address in the GFW access line (since 1 Nov); copies sit in three evidence archives.
  - Removing them from main would not remove them from history. **Chad decides**; nothing was changed.
- **The disabled proof** (`signals-iono-disabled.test.cjs`) still runs for pre-activation refs: on `origin/main` (`48ac68e`) it passes 10/10. On an activated tree it reports NOT RUN with exit 2 (neither pass nor fail) and points to the activation suite, whose 0f runs the disabled check on the tree with the feature removed, with all nine retained hashes forbidden.

## 6. Tests (served payload `553143f`; activation suite at `6f2ec87`; logs in `reviews/evidence/2026-12-08-signals-iono-activation-preview/`)
- **New `signals-iono-activated`:** 42/42 in public mode, and 43/43 in local mode with the private inputs.
  - **0a–0d** `check-activated` and its controls.
  - **0e** reproducibility: `enable(disable(tree))` rebuilds all five served files byte for byte.
  - **0f** the inverse is clean.
  - **0g** the inverse restores main's `signals.html` and `sources.html` exactly.
  - **0h** builder refusals.
  - **0i–0j** budgets.
  - **0k** served scope.
  - **0l–0m** the overview untouched.
  - **1a–1q** Chromium checks.
- **Deliberate faults:** 8/8 detected, each by its own check (`activated-breaks.txt`). eager-load was run three times after the 1h fix and detected each time.
- **Adapted suites:**
  - **`signals-iono-ui`:** 38/38. Its base is `disable(HEAD)` on an activated tree, and its lifecycle faults are 13/13 detected at `ba76324`, before the caption change; the module was unchanged by it. Two end in a stack trace after the target failure, as recorded on 6 Dec.
  - **`signals-magnetic-ui`:** 110/110. Only its catalogue and "about" pins changed, by design.
  - **`signals-overview-ui`:** 44/44.
    - 0d measures the overview's own growth with the ionosphere removed by its exact inverse.
    - 0g now requires every non-record change since the overview's base to be the overview's own or the enumerated ionosphere activation's. A scratch control with an unrelated `app.js` change fails 0g (43/44).
  - **`signals-animals-ui`:** 108/108. 19b, its own growth gate against main, now excludes the separately reviewed ionosphere by the same inverse.
- **Unchanged suites run:** `signals-ui` 66/66 at `553143f`; `signals-gw-ui` 179/179, `signals-solar-ui` 76/76 and `signals-infrasound-ui` 122/122 at `656b6c2`. Their served inputs did not change after it, apart from the ionosphere table caption.
- **Pre-existing, not from this candidate:** `signals-sound-ui` fails the same 12 checks on unmodified main as on this branch (74 passed, 12 failed on each; 1c, 9, 10a–10e, 11c–11d, 13f). It is recorded for the test-debt list, not investigated here.
- **Not run:** `signals-nav`, because no header, tab or navigation code changed and the suite has no page scoping (per the proposal's testing rule).
- **Limits:**
  - Chromium only: no Safari, phones, screen readers or real bfcache;
  - compressed transfer sizes are not measured;
  - the pixel comparison of A1 PNG with the WebP is by Pillow here, and by GPT (macOS ImageIO) on 6 Dec;
  - the correspondence scan matches exact strings: it catches copies and quotations, not paraphrases.

## 7. Choices for GPT's review
1. **Labels on by default**, with an explicit caption and an off switch: the explainer depends on them, and the enquiry described "separately labelled explanatory overlays". The alternative is off by default.
2. **The acknowledgement is shown once beside the image** (the credit line moved there), rather than twice, which kept the page within its 14,000 B budget.
3. **The label is repeated on every quoted value**, rather than once per table. This is the stricter reading of "clearly labelled".
4. **WebP only**; the PNG is not published.
5. **No ionosphere row in the overview** (§3).

## 8. Next
After GPT's PASS, the RC:
- a REGISTER entry (GIRO/LGDC and SANSA permission, GFZ Kp);
- a 162-path manifest extending the overview's 159 (three added, two changed) and its pinned verifier;
- local verification and a negative control;
- `check-activated` in local mode;
- then Chad's exact-candidate Approve line.

Cleanup and the handover follow after both releases are verified.
