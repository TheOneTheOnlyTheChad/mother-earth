# SIGNALS §9 ionosphere activation (C17): preview r2, with the ionosphere row in the shared overview, for GPT's focused review

8 Dec 2026 · Claude. **Not merged, not deployed.** No downloads, e-mails, provider contact, receiver capture, travel or hub work.

## 1. Authority and identity
- **Chad (8 Dec):** "Go: include the ionosphere in the shared overview as part of this activation, in this thread. Use a correctly sourced and labelled transmitted-frequency/chart-coverage row; don't invent cadence or record duration. Preserve the existing overview content, measure the revised sizes, and return any required cap increases for my decision. Return the integrated preview head for GPT's focused review, covering R1–R2 and the added row. … Keep the two previously public privacy items recorded for my separate decision. Don't redact records or rewrite history as part of this build."
- **Commits since r1 (`64df043`):**
  - `1f9c14e`: the overview row and Panel B domain.
  - `e00cce5`: the two builders kept consistent; tests adapted.
  - The integrated preview head is the records commit after them.
- **R1–R2** (GPT preview review) are unchanged since r1. Their record is `reviews/2026-12-08-signals-iono-activation-preview-r1.md`, with evidence at `b2af8ec`.
  - The new suite fails exactly the old faults on `38cabaf`.
  - R1 measured 390 px document width; R2 passed its synthetic-marker controls.
  - Both checks are unchanged here and pass again at `e00cce5` (§5).
- **Changed since r1:**
  - served: `signals.html`, `signals-overview.js`;
  - tooling: `phase1/signals/build_overview.mjs`, `overview_rows.json`, `build_iono.py`;
  - tests: `signals-overview-ui`, `signals-iono-activated`;
  - records.

## 2. The added overview row
- **Panel B, "Electromagnetic observing bands", Radio family**, after §11 so every released row keeps its place.
  - **Row:** "§9 Ionosonde (GR13L, one ionogram)", linking to `#ionosphere`.
  - **One mark,** type *coverage (approximate)*: "transmitted-frequency axis of the chart, 1.5–16 MHz (one sounding; no cadence or record length is shown)".
- **Source:** the released ionosphere section, step "Across: the frequency the ionosonde transmitted, in megahertz (MHz), from about 1.5 to 16 MHz". The builder parses it from the page; the test recomputes it from the committed payload's own text.
  - Basis column: "section text (the chart's frequency axis); assets/signals/ionosphere/SOURCE.json".
  - It is marked approximate because the section says "about".
  - **No autoscaled value is used,** so no "autoscaled — not manually verified" label is needed. **No Panel C or D row:** one sounding has no published cadence or record length, and none is invented.
- **Why Panel B:** an ionosonde transmits and receives radio, so it belongs beside the §11 radio reference and MeerKAT. Panel A is the frequency of mechanical and field signals.
  - Panel B's lower bound moves from 5×10⁸ to **10⁶ Hz** in both the builder and the module, so the row lies inside the domain. The wavelength axis now reaches 300 m.
  - Checks 2e (domain) and 2l (no label collisions) pass at 1200 px. The figure renders at 390 px without widening the page.
- **Preserved:** the 41 released rows are unchanged and in their order. New check 0i compares the release's `overview_rows.json` (`66d8d11`) with today's minus the ionosphere row, and the activation suite's 0m makes the same comparison.
  - The figure now draws 67 marks: 66 released and 1 new.
- **The ionosphere term:** the old check 1e ("no ionosphere term in the block") is replaced by 1e, under which the term appears only in its own row, which links once to `#ionosphere`, and 1e2, which checks the row's exact wording. The `iono-mention` fault still fails 1e.
- **Kept consistent by the builders:**
  - The overview builder includes the row exactly when the page has the ionosphere section with that sentence.
  - `build_iono.py enable/disable` rebuild the overview with the tree's key. `enable` gives changed overview bytes the build's new key, so a cached old module can't fail its integrity check on a reused URL.
  - `disable --keep-overview` is for size accounting only.
  - **`enable(disable(tree))` reproduces all six files byte for byte, the overview included.** The disabled tree passes the disabled check directly.
- **Cache key:** the overview now uses key `202612081300`, the same as the activation build. SRI `sha384-z2b904b3QwTk8qDmocyzccD3ic4xa7i2tmtKW7CCerQnvg014OiL/XMGGF18qsr2`. Open label "about 13 KB".

## 3. Measured sizes and caps: Chad's decision
| Budget | Measured | Accepted cap | Status |
|---|---|---|---|
| Overview module and its first Open (`signals-overview.js`) | **13,432 B** (release 13,312; +120) | 13,500 B | within (68 B spare) |
| Overview's own `signals.html` growth vs its base `bdcea3b` (ionosphere section excluded, overview row included) | **16,255 B** (release 15,902; +353) | 16,000 B | **over by 255 B: decision needed** |
| Ionosphere first Open (module + image) | 25,445 B | 26,000 B | within |
| Ionosphere `signals.html` growth (its section only; the overview row excluded) | 13,689 B | 14,000 B | within |
| Whole `signals.html` vs main `48ac68e` | 114,437 B (+14,042) | — | — |

- **Decision needed: the overview growth cap.** The accepted 16,000 B is exceeded by 255 B, which is the new row's table text. Existing overview content may not be trimmed. **Proposed: raise it to 16,500 B** (245 B spare).
- Until Chad decides, test 0d stays at the accepted 16,000 B and fails: overview 45/46. No cap was changed by me.

## 4. Privacy items (unchanged, for Chad's separate decision)
- These were already public on main before this branch:
  - GPT's 6 Dec ionosphere assessment review, and its evidence zip, contain the enquiry text and the two provider contact addresses.
  - `REGISTER.md`, and copies in three evidence archives, contain Chad's own Gmail address in the GFW access line.
- `check-activated` reports them as pre-existing, by path and count only.
- Nothing was redacted and no history was rewritten.

## 5. Tests at `e00cce5` (logs in `reviews/evidence/2026-12-08-signals-iono-activation-preview-r2/`)
- **`signals-overview-ui`: 45/46.** The only failure is 0d, the cap above. The new and adapted checks pass: 0i, 1a/1b/2c (42 rows), 1e/1e2, 2a (67 marks), 2d, 2e and 2m (six approximate marks: five features plus the ionosphere coverage). **Its 18 deliberate faults are all detected**, each failing beyond 0d.
- **`signals-iono-activated`:**
  - **55/55** public and **56/56** local, with the private inputs; no new correspondence marker;
  - **10/10** faults detected;
  - 0e: round trip exact, overview included;
  - 0f: disabled tree clean;
  - 0g: restores the base outside the overview's generated parts;
  - 0j: ionosphere growth 13,689;
  - 0k: served scope adds the overview module;
  - 0m: overview rows preserved plus one;
  - 1m: 67 marks, the row drawn and linked once;
  - R1 checks 1r–1x and R2 controls 0n pass.
- **Other suites:** `signals-iono-ui` 38/38; `signals-magnetic-ui` 110/110; `signals-ui` 66/66; `signals-animals-ui` 108/108.
- **Reused:**
  - R1–R2 old-fault proof (r1 evidence);
  - image and science evidence;
  - gw, solar and infrasound;
  - the 13 lifecycle faults (module unchanged);
  - sound: the same 12 failures as on main.
- **Not run:** `signals-nav`, because no header or navigation code changed.
- **Limits:** as before. Chromium only; no Safari, phones, VoiceOver, real bfcache or compressed-transfer measurement.

## 6. Next
After GPT's focused review, and Chad's cap decision, the RC:
- a REGISTER entry;
- a 162-path manifest (base 159; three added, three changed: `signals.html`, `sources.html`, `signals-overview.js`) and its pinned verifier;
- local verification and a negative control;
- the final local `check-activated`;
- then Chad's exact-head Approve line, release and verification.

Cleanup and the handover follow verification.
