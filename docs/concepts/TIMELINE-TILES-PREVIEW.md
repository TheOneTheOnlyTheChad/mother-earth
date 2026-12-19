# Timeline viewer (tiles and one central viewer): branch preview record

**Rev 2, 19 Dec 2026 · Claude** (rev 1 at `1ee7d2aa`; §0 is the rev 2 change set, §§1–7 are rev 1 kept as history except where §0 supersedes them). Branch `timeline-tiles-preview` from fresh main `d0185dfada57064bf80c71770af8ed38c5194d86` (checked with `git ls-remote` first), with the assessment records merged in (`timeline-layout-assessment` rev 2 `dec3d3e5`). **Preview only:** no merge, no deployment, no hub, Worker, R2, catalogue or setting change. The live 208-path release and its pins (manifest `e7c2547e…2927`, verifier `b1f62851…fd4a`) are unchanged. Backlog item **ME-045**.


## 0. Rev 2: GPT's preview review (REVISE, R1) answered
**Chad (19 Dec), verbatim:**
> GPT's preview review at `1ee7d2aa…` is REVISE before RC, with one blocking finding. R1: In `applyMode()`, a throwing `place()` triggers teardown and released-mode reapplication, but the original call continues with cached `inl=true`… Fix that ordering on the existing preview branch. Add faults thrown from `place()` itself, both before and after normal placement, including a breakpoint transition. Assert the final released mode after the whole call returns, then test Close/Back and Changed-in. Keep the existing inline-throw control and add a fault control specific to this repair. The disclosed history refinements and D9(b) toolbar fallback are supported. Keep the agreed design and caps. Also measure the new navigation links against the target-size requirement; retain fresh/old-cache module-delivery checks for RC. File GPT's review and evidence unchanged. Read the latest master backlog and preserve ME-010/SPEC-013, which arrived while you built. Return the revised exact head, bytes and proportionate test evidence for recheck. Hold RC preparation and deployment.

**Filed unchanged:** `reviews/2026-12-19-timeline-tiles-preview-review-gpt.md` (sha256 `c108dd54…6fcb`) and `reviews/evidence/2026-12-19-timeline-tiles-preview-review-gpt/TIMELINE-TILES-PREVIEW-REVIEW-EVIDENCE-2026-12-19.zip` (sha256 `4006bef3…527e`; its own `SHA256SUMS` 98/98 OK). `docs/BACKLOG.md` = GPT's latest master (sha256 `b5e2bb4c…0645`, with ME-010 · SPEC-013), with only the ME-045 row then updated.

**R1 fix (`timeline.js`, `applyMode`).** After `hk('place', …)` returns, the function rereads the host: `if (!window.ME_TL) inl = false;`. A `place()` that threw (before or after its own move) has already run the teardown, which reapplied the released mode; the interrupted call now finishes in the released mode (panel above 720 px, sheet at 720 px and below) instead of reinstating the cached `tlinline`. No other behaviour changed.

**New tests (K11, all [H] for the host retirement, [R] for the released end state).** `place()` is made to throw **before** and **after** its normal move:
- at 1024 px while an entry opens (inline);
- across breakpoints with the entry open: 1440 → 1024 and 1024 → 800 (into or within the inline range, where `inline()` is still true when `place()` throws: the path R1 found), 1024 → 1440 (panel) and 1024 → 600 (sheet).
For each, after the whole call returns: detail is a direct child of `<body>`, never `tlinline`; panel = region with the panel margin, nothing inert, no lock; sheet = modal with inert page and lock. Then released Close returns focus to the mark, Back closes the entry, and Changed in opens and closes. The existing `inline()`-throw control is kept (relabelled).

**Fault controls (15 breaks; 14 from rev 1 plus one new).** New `place-cached-inl` removes the R1 line: **305 passed, 18 failed**, all in the K11 `place()` cases that end in the panel (final mode, Close reachable, Close → mark focused). The sheet cases pass under this break because the phone branch never uses `inl`; they guard the sheet path, not R1. `teardown-no-reapply` and `sheet-in-main` were rerun after the fix (each fails a named assertion); the other 12 breaks were rerun against this revision (logs in the r2 evidence folder).

**Negative control (main export, host absent):** host assertions **0 passed / 117 failed**; released assertions **199 passed / 0 failed**. On the first run 8 end-state or precondition assertions tagged [H] passed on main. They describe released behaviour, so they are now tagged [R]; the matching host-retirement assertions stay [H].

**Focused suite:** **317 passed, 0 failed** (H 116, R 201).

**Navigation link targets** (new `.tv-bar a,.tv-back a{display:inline-flex;align-items:center;min-height:44px}`; the phone rule for `.tv-jump` changed from `inline` to `inline-flex` so it no longer overrides). Each link was measured at 12 widths (box w×h, px):

| Width | Full page link (`#tv-full`) | Jump to the list (`#tv-jump`) | Back to the subjects (`#tv-back`) |
|---|---|---|---|
| 360, 390, 600, 720 | 117×44 | 55×44 | 212×44 |
| 721, 768, 899, 900, 1024, 1199, 1200, 1440 | 117×44 | not shown | not shown |

Every link meets the 44 px target height used for the released controls.

**Released Timeline suites** (host off and host on, rerun on this revision because `timeline.js` changed). Failures match rev 1 by name. These are the carried failures on main (timeline-ui 1, travel-ui 1, mixed-assets 11, finds-ui 3, with the build-key artefact), plus, with the host on, the 6 panel-layout checks that D3(d) replaces. The other seven Timeline suites pass. Logs and `summary.txt`: `reviews/evidence/2026-12-19-timeline-tiles-preview-r2/`.

**Bytes (rev 2; main → preview; caps unchanged):**

| File | Bytes | Change | Cap |
|---|---|---|---|
| `timeline.js` | 78,004 | +1,143 | ≤ +1,200 |
| `timeline.html` | 74,923 | +1,009 (outside the generated region; region regenerated for `data-build` only) | ≤ +1,800 |
| `timeline-tiles.js` | 11,671 | gzip −9: 4,573 | ≤ 14,000 |
| `timeline-tiles.css` | 3,161 | gzip −9: 1,347 | ≤ 5,500 |
| `style.css` | 92,447 | +0 | +0 |

`BUILD` 202612192100 (`timeline.js` = `?v=` = `data-build`; `build_timeline.py --check` passes). The host files keep `?v=202612191700` with recomputed SRI. Catalogue `tl-2026-11-R4.json` is unchanged and requested once.

**Also changed:** the host teardown now disconnects its MutationObserver and removes its named `focusout` listener.

**Carried to RC (not done here):** the fresh-cache and old-cache module-delivery checks (new page with old `timeline.js`/host files and the reverse), plus the manifest, the pinned verifier and the clean-export comparison. The limitations in §6 still apply.

## 1. Authority and inputs
**Chad (19 Dec), verbatim:**
> Claude — GPT's rev 2 recheck is PASS for preview preparation at dec3d3e5015ca3affafa955dedee02199b5ef712.
>
> I accept the recommended D1–D10 decisions, including inline entries above the list through 1199 px, side panel from 1200 px, the corrected wrapping toolbar and stated byte limits.
>
> Go ahead with the bounded timeline-tiles-preview branch from fresh main. File GPT's recheck and evidence unchanged, record my decisions and synchronize ME-045.
>
> Carry three clarifications into the preview:
>
> * Internal list exposure must preserve the exact entry/card/change fragment and existing history state.
> * Correct K3's stale "panel at 1024" expectation. Phone tests must respect the modal sheet's inert background.
> * Test a hook throwing after activation: it must trigger full teardown, followed by working released Back and Changed-in behaviour.
>
> No further assessment round is needed. Return the exact preview head, measured bytes, screenshots, request counts, focused tests, fault controls, regression evidence and limitations for GPT.
>
> Keep catalogue, hub and unrelated work unchanged. No merge or deployment; production still needs my exact-candidate Approve line.

**Decisions recorded (accepted 19 Dec):** D1(b) one tile strip under the axis; D2(a) four tiles; **D3(d)** inline 721–1199 px above the list (list stays rendered), released side panel ≥ 1200 px, released sheet ≤ 720 px; D4(a) phone order axis · tiles 2 × 2 · list · back link; D5(a) optional `ME_TL` hooks with a build-id regeneration; D6(a) axis off → all four lists; D7 caps (host JS ≤ 14,000 B, CSS ≤ 5,500 B, `timeline.html` ≤ +1,800 B outside the generated region, `timeline.js` ≤ +1,200 B, `style.css` +0); D8(a) tiles never move the window, default *Mass extinctions*; **D9(a) corrected, with D9(b) if the measured gain is negligible**; D10(a) real full-page link.

**GPT's rev 2 recheck** (PASS for preview preparation) filed unchanged: `reviews/2026-12-19-timeline-layout-assessment-rev2-recheck-gpt.md` (sha256 `6aa7bc95…b283`) and `reviews/evidence/2026-12-19-timeline-layout-assessment-rev2-recheck-gpt/TIMELINE-LAYOUT-ASSESSMENT-REV2-RECHECK-EVIDENCE-2026-12-19.zip` (sha256 `7c783e37…0173`; its own `SHA256SUMS` 28/28 OK); both equal to the Mac originals. `docs/BACKLOG.md` = GPT's master after the recheck (sha256 `81a7b1ed…09b9`), with only ME-045 then updated for this preview.

## 2. What was built (served files)
| File | Change | Bytes (main → preview) | Cap |
|---|---|---|---|
| `timeline-tiles.js` (new) | host: subject bar, viewer, four tiles, moves of `#axis-wrap`, the counts line and the four list sections (whole), routing, history `tile` merge, hooks, ordered teardown | 0 → **11,514** (gzip −9: 4,506) | ≤ 14,000 |
| `timeline-tiles.css` (new) | `body.tv-on` only: viewer, strip, tiles, inline detail, flush phone frame, axis-off chips | 0 → **3,007** (gzip −9: 1,287) | ≤ 5,500 |
| `timeline.html` | outside the generated region: `timeline.js?v=202612191700` and the SRI bootstrap; inside it only `data-build` follows the new build (regenerated by `build_timeline.py`, catalogue unchanged) | 73,914 → **74,923 (+1,009)** | ≤ +1,800 |
| `timeline.js` | `ME_TL` hooks (`sync`, `expose`, `inline`, `place`, `axis`, `fail`), `MeTimeline.reapply`, `BUILD` `202612250900` → `202612191700`; no behaviour change without a host | 76,861 → **77,859 (+998)** | ≤ +1,200 |
| `style.css` | none | 92,447 → 92,447 (**+0**) | +0 |

- `build_timeline.py --check`: "timeline.html, tl-2026-11-R4.json (sha256 74b1f8b1…00ca) and timeline.js BUILD 202612191700 match the generator output". **Catalogue bytes, revision, hub route and R2 unchanged.**
- SRI: `timeline-tiles.css` `sha384-YpeCLB0Ztv5wUcvIV5ZB81IogjK/fM1PS5dDBoroYBX652z5ebfYNe7KERHi4Cr1`; `timeline-tiles.js` `sha384-BugqDaYaZ1T+JVF7KmMIjz4xe9lAzcGJed9MTcBRWVI3KIo1lFSyQGFIEk1Gptf5`.
- Served-path change against main: 2 added (`timeline-tiles.js`, `timeline-tiles.css`), 2 changed (`timeline.html`, `timeline.js`). The RC will carry a new manifest (208 → 210 paths) and verifier; none is made at preview.

## 3. Behaviour as built (and where it differs from the assessment text)
- **Hook contract (assessment §3.7) as built.** `sync(state)` is the first statement of `timeline.js`'s `popstate` handler; `expose(el)` runs before every opener visibility test (popstate close, change-jump Back, direct-link `userClose`), inside `cardTitle()`, and at the start of `reveal()`; `inline()`/`place()` run in `applyMode()` before inert is computed; `axis()` on axis on/off. Every call is wrapped: a throw clears `window.ME_TL` and calls the host's `fail` → full six-step teardown (§3.7), then the module continues on the released path.
- **Two details the assessment did not spell out, found while building (for GPT):**
  1. **Pushed states carry no `tile`** (they are written by `timeline.js`). The host therefore merges the current list into the state whenever it places the detail (each open, switch, resize) and whenever `expose` runs, always with `location.href` (URL and every released field kept). Without this, Back from a "Changed in …" jump could not restore the previous list (break `no-tile-merge` proves it).
  2. **A tile click while an entry or a jump is current keeps that URL** (the entry or `#change-…` fragment) and only merges `tile`; with no entry open the tile's own fragment is used, as specified. Rewriting an open entry's URL to `#finds` would break reload and the module's `fromHash`.
- **`hashchange`:** if the state has a recorded `tile` it wins (it is what `sync` already showed); otherwise the fragment decides. A focusable fragment target (the `#change-…` records, `tabindex=-1`) is focused after its list is shown, as the browser does on the released page; `#card-…` and `#rel-…` are scrolled to without moving focus.
- **Focus rescue:** when a history step lands on a tile fragment, Chrome's own fragment handling can drop the focus `timeline.js` has just placed (the same effect `focusSoon` handles for entry links). The host puts it back once, on the next tick, only if focus fell to `<body>` within that step. Found by K4(a); the released page never has a tile fragment, so it never meets this.
- **D9 applied as (b).** Measured with the intended fonts, compact gaps inside the framed viewer gave **more** rows than the released page at 360 px (4 rows / 225 px against 3 / 181) and one more row at 600 px with the fallback fonts. Under D9 the released toolbar is kept unchanged; on phones the viewer frame is flush (no side padding or border), so the toolbar has the released width: rows and height now equal the released page at 360, 390 and 600 px with both font sets (§5.2).
- Axis off when the host starts, or later (`axis()` hook): all four lists are shown, tiles become jump links, chips hidden.
- Tile lines (counts and kinds only): "5 entries · the conventional Big Five on the ICS chart"; "4 dated finds · one row each"; "1 account · year unstated"; "4 revisions · latest tl-2026-11-R4". Counts are read from the released sections at start.

## 4. Tests (all logs in `reviews/evidence/2026-12-19-timeline-tiles-preview/logs/`)
### 4.1 Focused suite `phase1/timeline-tiles-preview.test.cjs`
- Run on this tree in container Chromium (Playwright routes; the hub catalogue answered with the committed R4 bytes; Google Fonts aborted): **PASS, 237 passed, 0 failed** (86 host assertions `[H]`, 151 released-behaviour assertions `[R]`).
- Cases K1–K16 as the assessment, with GPT's three clarifications:
  - **(1)** internal exposure keeps the exact fragment and state: K7 asserts `#change-…` hash, `change`/`from`/`tile` fields, the full-page link, and the same after reload and Forward; K8 asserts every arrival keeps its fragment and adds no history entry; break `expose-rewrites-url` fails 14 assertions.
  - **(2)** K3 is panel at 1440 and **inline at 1024**; K4 runs Close, Back, Forward per mode, with the tile switch while open only at 1440, 1024 and 768. At 390 it asserts the tiles are **inert behind the modal sheet**; no injected phone tile switch.
  - **(3)** hook faults: `sync` throwing after activation at 1024 (inline) and 390 (sheet), `expose` throwing during a "Changed in …" with the inline entry open, and `inline` throwing during a resize with the entry open. Each must give a full teardown: hooks off, `#detail` back under `<body>` in the released mode, no inert, no lock, no host node, released section order. Then the released Back and "Changed in …" are exercised, with a spy proving no call into the failed host afterwards.
- **Request counts** (K1, K16): one catalogue request at load; same-origin requests = the released page's 4 + exactly `timeline-tiles.css` and `timeline-tiles.js`; none on tile, pan, zoom, open or close (the story image only on first open). History lengths through K7's jump/Back sequence equal the released page's at every width.

### 4.2 Fault controls: 14 deliberate breaks (each must fail a named assertion)
| Break | Result | First named assertion that fails |
|---|---|---|
| `no-tile-merge` | 12 failed | K2 tile state; K7 jump state carries `tile`; K12 |
| `no-sync` | 8 failed | K7 "on Back the previous list is already shown when focus lands on the link" |
| `no-expose-opener` | 2 failed | K4 t5 "✕ after a direct link → list exposed, exact card focused" |
| `no-expose-reveal` | 14 failed | K7 "record visible and focused" |
| `inline-hides-list` | 23 failed | K3/K4 inline exact opener |
| `sheet-in-main` | stopped after its named failures | K4 390 "tiles inert behind the modal sheet"; Close unreachable |
| `teardown-no-reapply` | 1 failed | K11 "expose fault … entry stays open as the released panel (reapplied)" |
| `tile-moves-window` | stopped after its named failure | K2 "window unchanged by a tile" |
| `copy-section` | 2 failed | K1 "each id once" |
| `reorder-axis` | 1 failed | K1 "axis section order equals the released page" |
| `stale-full` | 9 failed | K7/K12 full-page link |
| `axis-off-one` | 1 failed | K10 "http 503 after the host started: all four lists shown" |
| `short-label` | 12 failed | K15 "toolbar labels equal the released page" |
| `expose-rewrites-url` | 14 failed | K7 exact `#change` fragment kept; K4 t5 |

Two breaks first ran and passed. The suite was strengthened before the final runs, and the final logs above are from the final suite.
- `axis-off-one` passed because every K10 case failed before the host started. A delayed-failure case was added.
- The first `no-sync` edit did not disable the hook. Corrected, and the focus-moment assertion was added: event order measured, focus lands inside `popstate` before `hashchange`.

### 4.3 Negative control
The same suite on an exact export of main (no host) gives **101 `[H]` failed, 0 passed; 147 `[R]` passed, 0 failed**. Every new-host assertion fails by name, and every released-behaviour assertion holds on main. Assertions first tagged `[H]` that held on main were preservation checks and were retagged `[R]` (listed in the suite).

### 4.4 Released Timeline suites (three configurations; same container, same day)
| Suite | main (git worktree) | preview, host off (= `?design=full`)* | preview, host on |
|---|---|---|---|
| timeline-ui | 593 / 1 | 593 / 1 | 587 / 7 |
| timeline-axis | 97 / 0 | 97 / 0 | 97 / 0 |
| timeline-travel-ui | 208 / 1 | 208 / 1 | 208 / 1 |
| timeline-changes-ui | 173 / 0 | 173 / 0 | 173 / 0 |
| timeline-mixed-assets | 7 / 11 | 7 / 11 | 7 / 11 |
| timeline-story-ui | 127 / 0 | 127 / 0 | 127 / 0 |
| timeline-finds-ui | 275 / 4 | 276 / 3 | 276 / 3 |
| timeline-story-build | 99 / 0 | 99 / 0 | 99 / 0 |
| timeline-finds-build | 80 / 0 | 80 / 0 | 80 / 0 |
| timeline-changes-build | 49 / 0 | 49 / 0 | 49 / 0 |
| timeline-catalogue-hub | 75 / 0 | 75 / 0 | 75 / 0 |

\* The server served the preview's `timeline.html` with its bootstrap returning at once, which is exactly what `?design=full` does; these suites load `timeline.html` without a query.
- **Host off = main** in every suite and every failure name, except `timeline-finds-ui`, where the preview has one fewer failure. That check ("the new page with the released script (another build key) leaves the list as the only view") needs main and the working tree to have different build keys, so it can only fail on main itself: a carried artefact, not a fix.
- **Host on:** `timeline-ui`'s 6 extra failures are its released layout assertions that the panel opens beside the cards at 721, 800, 1024 and 1100 px. Under the accepted D3(d) the entry opens inline there; the suite's other 587 pass. Every other suite is identical.
- **Carried on main** (unchanged): `timeline-ui` no-fetch check sees the hub request; `timeline-travel-ui` "K 390 with WCAG text spacing" overflow (399 > 391); `timeline-mixed-assets` "mixed 390 … OLD stylesheet" overflow; `timeline-finds-ui` I-group cross-revision checks (3 or 4, as above).
- **Not run:** the Animals suites (no shared dependency changed; `style.css` +0; testing rule of 2 Dec), other pages' suites.

## 5. Measurements (`measurements.json`; Claude, container Chromium, intended fonts unless stated)
### 5.1 Layout at 12 widths (viewer vs released; px)
| Width | Explorer top (rel → viewer) | Lane (rel → viewer) | Tiles top | List top (rel `#dated` → viewer) | Page height | Entry opened from a card (rel → viewer) | No overflow |
|---|---|---|---|---|---|---|---|
| 360 | 836 → 892 | 326 → 326 | 2,081 | 2,008 → 2,330 | 6,151 → 3,286 | sheet → sheet | True |
| 390 | 777 → 806 | 356 → 356 | 1,908 | 1,862 → 2,117 | 5,806 → 3,074 | sheet → sheet | True |
| 600 | 635 → 664 | 566 → 566 | 1,527 | 1,481 → 1,697 | 4,341 → 2,421 | sheet → sheet | True |
| 720 | 576 → 605 | 686 → 686 | 1,400 | 1,355 → 1,570 | 3,934 → 2,294 | sheet → sheet | True |
| 721 | 538 → 590 | 687 → 657 | 1,413 | 1,344 → 1,551 | 3,923 → 2,250 | panel 361 (lane 327) → inline 659 (lane 657) | True |
| 768 | 538 → 569 | 734 → 704 | 1,392 | 1,344 → 1,529 | 3,938 → 2,229 | panel 384 (lane 350) → inline 706 (lane 704) | True |
| 899 | 451 → 531 | 865 → 835 | 1,336 | 1,238 → 1,453 | 3,769 → 2,153 | panel 420 (lane 445) → inline 837 (lane 835) | True |
| 900 | 451 → 531 | 866 → 836 | 1,336 | 1,238 → 1,455 | 3,769 → 2,155 | panel 420 (lane 446) → inline 838 (lane 836) | True |
| 1024 | 451 → 481 | 990 → 960 | 1,286 | 1,219 → 1,386 | 3,698 → 2,059 | panel 420 (lane 570) → inline 962 (lane 960) | True |
| 1199 | 451 → 481 | 1,165 → 1,135 | 1,267 | 1,219 → 1,367 | 3,666 → 2,013 | panel 480 (lane 685) → inline 1137 (lane 1135) | True |
| 1200 | 451 → 481 | 1,166 → 1,136 | 1,267 | 1,219 → 1,367 | 3,666 → 2,013 | panel 480 (lane 686) → panel 480 (lane 656) | True |
| 1440 | 451 → 481 | 1,366 → 1,336 | 1,248 | 1,201 → 1,348 | 3,626 → 1,995 | panel 576 (lane 830) → panel 576 (lane 800) | True |

All values from the final run (flush phone frame), `measurements.json`.
- The viewer adds a subject line and a frame, so the explorer starts 29–80 px lower than on the released page (80 px at 899–900, 52 px at 721). F1 (the phone axis starts below the first screen) is **not** improved by this layout.
- The page is shorter because only one list is shown (page height column).

### 5.2 Phone toolbar (D9), released vs viewer, final tree
| Fonts | 360 | 390 | 600 |
|---|---|---|---|
| intended | 3 rows / 181 px = 3 / 181 | 3 / 181 = 3 / 181 | 2 / 115 = 2 / 115 |
| fallback | 5 / 281 = 5 / 281 | 5 / 281 = 5 / 281 | 2 / 115 = 2 / 115 |

Every control is ≥ 44 px and every label is identical (K15). The compaction gain was negative, so D9(b) was applied (§3).

### 5.3 Screenshots (`shots/`, intended fonts)
- **Initial view:** `{1440,1024,768,600,390,360}-initial.png`, plus full-page `1440-initial-full.png` and `1024-initial-full.png`.
- **Entry opened from its axis mark:** `{w}-entry-open.png`. Panel at 1440, inline at 1024 and 768, sheet at 600, 390 and 360.
- **Its evidence** (sources list opened, claims in view): `{w}-evidence.png`.
- **List switched while the inline entry stays open:** `1024-tile-while-open.png` and `768-tile-while-open.png`.
- **Axis off (catalogue 503), fallback fonts:** `1440-axis-off-fallback-fonts.png`.

## 6. Limitations (not closed by this preview)
- **Container only.** Headless Chromium. No real phone, Safari, screen reader, physical wheel or true browser zoom (as since R4; ME-014 pattern). No live page or GitHub Pages check: nothing is deployed.
- **Fonts.** Intended fonts were served from `@fontsource` latin woff2, not Google's stylesheet; Google's subsetting can differ slightly.
- **Explorer position.** The explorer starts lower than on the released page at every width (§5.1). F1 remains.
- **Focus rescue.** The rescue (§3) depends on Chrome's fragment-handling behaviour as observed here; other engines are untested.
- **Fault suite.** `sheet-in-main` and `tile-moves-window` stop the suite after their named failures rather than running to the end.
- **Not a full regression.** The released-suite comparison (§4.4) covers the Timeline suites only.
- **Not in scope:** a release manifest, a pinned live verifier and GPT's review. Production needs an RC and Chad's own Approve line naming it.

## 7. Next
GPT reviews this preview at the head reported with it. Then come the RC (manifest, verifier, clean-export comparison), GPT's RC review, and Chad's exact-candidate Approve line. No merge or deployment before that.
