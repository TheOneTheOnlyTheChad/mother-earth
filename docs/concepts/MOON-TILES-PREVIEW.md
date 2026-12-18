# Moon viewer (tiles host): branch preview record, for GPT's review

Rev 3, 18 Dec 2026 · Claude. Times are SAST. Branch `moon-tiles-preview` from main `44a5f9ea05a123a4577ea877dbab51cd00ca2085`. **Not merged, not deployed.**

**Revision history.**
- Rev 1: preview `eac1aea1` (18 Dec).
- **Rev 2 (18 Dec)** answers GPT's preview review, **REVISE R1–R2** (`reviews/2026-12-18-moon-tiles-preview-review-gpt.md`, filed unchanged with its evidence zip; sha256 `46593315…` and `0bb79d20…` equal his originals):
  - **R1:** requested versus drawn state (§9);
  - **R2:** keyboard focus through scene-key updates (§9);
  - the memory evidence attribution, with an exact-main run added (§5);
  - qualified acceptance-coverage claims (§3, §6);
  - remeasured sizes and fingerprints (§4, **needs Chad's cap decision**).

  The texture growth stays a separate finding (§5).

**Rev 3 (18 Dec)** answers GPT's rev 2 recheck (`reviews/2026-12-18-moon-tiles-preview-rev2-recheck-gpt.md`, filed unchanged with its evidence zip; sha256 `5b37ab02…` and `d0331a34…` equal his originals). **R1 and R2 PASS, closed. R3 fixed (§10). Host JS cap recorded at 18,000 B** (Chad).

**Chad (18 Dec, rev 3), verbatim:** "Bro, record the host JS cap as 18,000 B. File GPT’s recheck and evidence unchanged. R1–R2 are closed; fix R3 only so the actual full-page link preserves the current selected time and query parameters. Add the focused round-trip check, showing it fails on the current head, then return the exact patched preview for recheck. Reuse unchanged evidence—no blanket BREAK rerun needed. No merge or deployment yet."

**Chad (18 Dec, rev 2), verbatim:** "Bro, GPT’s preview review is REVISE for R1–R2. Read and file his review and evidence unchanged. Fix requested-versus-drawn state reporting and keyboard focus during scene updates, with checks that fail on the current head. Correct the memory evidence attribution and qualify the acceptance-coverage claims as detailed in his review. Remeasure sizes and integrity values, then return the exact patched preview for focused recheck. Keep the texture-growth issue separate. No merge or deployment yet."

**Chad (18 Dec), verbatim:** "Bro, file GPT’s rev 2 PASS review and evidence unchanged and apply his two wording clarifications. I accept D1–D8 as recommended in rev 2 and choose D9: omit the reset. Go ahead with the bounded Moon layout preview on a fresh feature branch from current main. Follow the revised state, routing, loading, size-budget and memory-measurement requirements. Return the exact preview commit and focused test evidence for GPT review. No merge or deployment yet."

**Governing:** `docs/concepts/MOON-LAYOUT-ASSESSMENT.md` **rev 2.1** (branch `moon-layout-assessment` `258f1064`; GPT recheck PASS filed there, his two wording clarifications applied, Chad's decisions recorded). Decisions: D1–D8 as recommended; **D9 omit the reset.**

## 0. Bottom line (rev 2)
- The Moon page opens as a viewer: 11 tiles in two rails, one globe with its **scene key** (what is on the globe), and an **inspector** for the selected view. `moon.html?design=full` is the released page, and it is also the fallback.
- **R1 fixed:** the scene key, tile badges and inspector now use each module's own state. LRO's drawn path, the laser pass's shown state, lighting's on or unavailable state and the Apollo 11 locator are each reported as requested, loading, failed or unavailable, or drawn. Only drawn counts as "on the globe".
- **R2 fixed:** the scene-key list is updated in place, so controls survive and focus stays on them. When the acted-on control disappears (Off, Cancel), focus goes to the visible "On the globe now" heading.
- **Focused suite: 192 passed, 0 failed.** The new R1, R2 and A5 checks **fail against the previous head's host** (12 failures, then the run stops; §3).
- **11 BREAK modes:** 10 fail as they must. One (`stale`) still passes; §3 explains why.
- **Budgets (rev 3):** host JS is **17,827 / 18,000 B** (cap set by Chad on 18 Dec, replacing 16,000 B; 173 B spare). CSS is 4,138 / 6,000 B; `moon.html` growth 1,304 / 4,000 B; supporting modules +723 B (§4).
- **Memory (D6):** an **exact export of main** has now been measured too. Main, the full page and the viewer all give the same 56.5 MB backing store, stable after cycle 1, and the same texture counts. The viewer adds only its own DOM.
- **Texture count 1 → 9 → 17 on exact main as well:** a pre-existing module or library issue is suspected. It stays a separate finding for Chad (§5).

## 1. What was built
| File | What |
|---|---|
| `moon-tiles.js` (new) | The host. It moves released elements (never copies them); a tile opens an inspector; it reads the scene only from the modules' own state getters (rev 2; the CRaTER chart's open state from its button); it uses `replaceState` only; it fetches nothing and simulates no clicks. |
| `moon-tiles.css` (new) | Page-scoped to `body.mt-on`. Rails are 232 px at ≥ 1200 px and 184 px at 900–1199 px; below 900 px the page is one column with the viewer first and the tiles below. A container query places the inspector beside the globe when the viewer is ≥ 880 px wide and under it otherwise. |
| `moon.html` | A bootstrap after the released scripts, as on SIGNALS: the stylesheet with SRI, then the script with SRI. Either failing gives the full page with a notice. `?design=full` skips the host. The four changed modules get `?v=202612311300`. |
| `moonglobe.js`, `moonsci.js`, `moonpts.js`, `moonlroc.js` | **Public entry points only** (§4). No science, text or behaviour changes. |
| `phase1/moon-tiles-preview.test.cjs` (new) | Focused suite A1–A11, K1–K8, R1 and R2, with 11 BREAK modes and a fault-after-moves control. 10 of the BREAK modes are discriminating controls (each fails the suite); `stale` is a disclosed passing observer-scope ablation and is not counted as a control (§3). |
| `phase1/moon-tiles-memory.cjs` (new) | The §5 memory comparison. |

**Layout as built.**
- **Tiles:**
  - Left rail: *The surface* (Picture, Lit as now, Height, Temperature) and *South pole* (Neutron record, Far-UV albedo, Radar CPR).
  - Right rail: *LRO, the spacecraft* (Where LRO flew, CRaTER counts), *Close looks* (One laser pass, Apollo 11 site), and *Mission and sources ↓*.
  - Each tile shows its evidence chip and period. A small "on the globe" mark appears only when that view really is on the globe.
- **Viewer:**
  - The globe column holds `#moon-globe`, kept with its id. Inside it are the turn and zoom row (`#mg-ctl`, now holding only the eight turn and zoom buttons), then **On the globe now** (the scene key list with About this, Off and Cancel), then the released legends, readouts and date notes in released order.
  - The side column holds **About this view** (title, chip, date, one-line premise) and the inspector: an "on the globe now?" line, the view's released controls, a download note ("Pressing Show downloads … the first time. Choosing this view downloads nothing."), and a pointer to the key under the globe.
- **Stage** under both columns: *Where LRO flew* and *CRaTER counts* show `#craft-view` (drawing, slider and the CRaTER panel); *Apollo 11 site* shows `#mg-lroc-panel`.
- **Below the viewer:** the released how-to text (`.cscale`), then Mission and Sources, unchanged.

Screenshots: `reviews/evidence/2026-12-18-moon-tiles-preview/` (1440 Picture, 1440 K1, 1440 lit + LRO path, 1024, 390 top and tiles).

## 2. Requirements as built (rev 2.1)
- **Scene contract (§3.6):** S, M, L, O and P are kept separately. The scene key summary is computed only from M, L, O and P, each item with its own date. "Lit as now · paused while the map is shown" appears when the saved lighting will return.
  - A late commit under another inspector updates the key and announces once ("Height is now on the globe."), and S doesn't change.
  - The scene key's **Off** buttons call `MoonScience.off()` (the released Hide, `leave()`), `MoonScience.cancel()`, `MoonGlobe.litOff()`, `MoonGlobe.lroOff()`, `MoonPts.off()` and `MoonLroc.off()`. These are the released actions, reached without clicks.
  - **No reset (D9).**
  - **Requested versus drawn (rev 2, R1):** state comes only from the modules' own getters:
    - `MoonScience.state()` for the map and pending load;
    - `MoonGlobe.light().state` for lighting (`on`, `loading`, `unavailable`);
    - `MoonGlobe.lro()` for the path (`drawn`, `loaded`, `err`);
    - `MoonPts.state().state` for the laser pass (`shown`, `loading`, `failed`);
    - `MoonLroc.state()` for the locator (`loc` placed, waiting or unavailable; Earth view).

    Requested items stay listed with their Off control and a plain status (loading, could not be loaded, unavailable here, no dated position at this time, ring hidden in the Earth view). Only drawn or applied items get "on the globe" wording or a tile badge. The released messages and readouts stay where they were.
  - **Late changes (rev 2):** the observer now also watches childList and characterData under the shell, as well as the attributes. Writes happen only on change, so updates don't feed back into the observer.
  - **Focus (rev 2, R2):** scene-key items are keyed (`li[data-k]`) and updated in place; only items that leave the scene are removed. When a focused control is removed, or an Off or Cancel leaves focus on nothing visible, focus moves to the visible "On the globe now" heading (`#mt-sk-h`, `tabindex=-1`). This includes a released handler trying to focus a button in a hidden inspector. A check runs straight after the action and again after a 0 ms timeout, and only takes over when focus is on the body, disconnected or hidden; a released handler that focuses a visible control keeps it. Background updates never move focus from a surviving control.
- **Routing (§4):**
  - View fragments, the aliases `#moon-globe`, `#craft-view` and `#craft-controls`, and `#all` (`location.replace` to `?design=full`, query kept) work as specified. Unknown fragments open Picture; **no midnight alias**.
  - In-page links (tiles, About this, the chooser, Back to the viewer, Mission and sources, legend Sources links, and LRO links that the released handler leaves unhandled) are intercepted. They add no entries, and `replaceState` keeps the query and `history.state`.
  - The released LRO links: a capture-phase listener reveals the LRO stage first, then the released handler focuses `#craft-range` or `#craft-example`.
  - A `hashchange` (typed or changed by hand) selects S again and never changes the scene. The browser's own entry stays, which is the rev 2.1 exception.
- **Loading:** a tile, fragment, About this, `hashchange` or any link makes zero requests. Each Show makes its released requests.
- **Fallback:**
  - A stylesheet or script failure (fetch or fingerprint) leaves the released page with a notice.
  - A host fault after DOM moves restores the released order, also with a notice.
  - If the globe fails after the host has started (`#mg-ctl` hidden by `moonglobe.js`), the host restores the released page with "needs the globe".
  - If the globe is already unavailable at start, there is no host.
- **Globe size:** the globe sits in a square, container-sized box. A `ResizeObserver` calls `MoonGlobe.resize()`, the released resize handler factored out as `fit`, so the existing renderer follows its box. There is no second globe.

## 3. Focused test evidence
**Rev 2: `phase1/moon-tiles-preview.test.cjs`, 192 passed, 0 failed** (headless Chromium with SwiftShader, real Moon assets, hub catalogue from the repo; about 4 min). Log: `reviews/evidence/2026-12-18-moon-tiles-preview/rev2/suite-main.log`. Rev 1's 169 checks are unchanged and included; the rows marked **rev 2** are new.

| Area | What it proves |
|---|---|
| T0, A1 | Host starts and the full page has no host. Every released id is present exactly once and there are no duplicate ids. Legends, notes, panels, Sources and Mission are byte-identical (`outerHTML`) to the full page. The how-to text is identical. Each inspector holds its released controls. Every legend, readout and date note lives in the scene key, outside every inspector. Default view is Picture. |
| A2 | Tiles (all 11), About this, 4 fragment changes, Back/Forward and the Sources jumps make **0 requests**. Start fragments apply no map and load no optional data (9 cases). |
| A3 | Each tile and start fragment selects correctly (9 start cases). `?t=` and `history.state` survive tiles and About this, with no entries added. The only added entries are the 4 manual fragment changes. Sources jumps add none. `#all` → full page, query kept, no entry. |
| **A5 (rev 2)** | **Each map's data file answering 500** (height, temperature, LEND, LAMP, Mini-RF): no map; the map's released failure readout is visible under the globe; S unchanged; no badge. **CRaTER file 500:** Retry and the reason are visible in the viewer stage. **LROC area picture 500:** Retry and the reason are visible in the stage. Rev 1 covered only the height failure (K3b). |
| A6 / K8 | Stylesheet 404, stylesheet fingerprint, script fingerprint and the **fault after moves**: each gives a notice, the released order of `#craft-main`'s ids, and nothing newly hidden (the hidden-id list equals the full page's). Globe library failing at 1 ms and at 4 s: no host, released order; at 4 s, restored with the notice. |
| A7 | 1440, 1280, 1200, 1199, 1024, 900, 899, 390 and 360 px: no horizontal overflow; the globe is square and the canvas matches its box; the globe is at 560 px at ≥ 1200 px. **Container change without a window resize:** the renderer follows (420 px). Toggling Lit, LRO path, Mini-RF and Apollo 11 at 1440 and 390 px shifts the globe ≤ 2 px. |
| A8 | Focus goes to the About title after every tile; to `#craft-range` or `#craft-example` after the LRO links; to the tiles heading from the chooser; to the Sources heading from the Mission and sources jump. |
| A9 | The CRaTER chart and the LROC panel stay shown, with no Retry, after being hidden and shown again. |
| K1 | Height shown, then Temperature selected: the height legend (−9 to +11 km, the withheld north-cap key) stays visible under the globe; the scene key reads "Height · LOLA 2009–2016"; the inspector reads "Not on the globe now. Showing it replaces height."; the About line names only Temperature; 0 requests. |
| K2 | Lit → Height: lighting "paused while the map is shown". Ordinary Off restores Lit as now and releases the lock. No reset control exists (D9). |
| K3 | Height pending, then Neutron record selected: Loading with Cancel. **Late success** commits and announces once, S unchanged. **Late failure** shows height's failure readout under the globe, with no map, S unchanged. **Cancel**: the late answer changes nothing. |
| K4 | Lit + LRO path + laser pass, then Apollo 11 selected: the scene key lists the current UTC minute, 10–11 June 2026 and 4 Aug 2013. `#mg-both` and `#mg-pts-both` are visible. |
| K5, K5b | LRO path on, Height selected, stage hidden: "change the time" → LRO view, stage visible, `#craft-range` focused, no entry, `?t=` kept, 0 requests. "The spacecraft drawing" (no dated position) → `#craft-example` focused, no entry. |
| K6 | `#temperature-midnight` → Picture. With noon on, changing the fragment to it gives S Picture, the radio still on noon, the map still noon, 0 requests. |
| K7 | Phone, Sky stub → Moon → chooser → 3 tiles → Mission and sources → Back to the viewer → **Back to Earth returns to the Sky**. `history.length` is unchanged throughout. |
| Rule 4 | The scene key's Off turns off the Apollo 11 site, laser pass, LRO path and lighting through the released actions; the released buttons agree. |
| **R1 (rev 2)** | **Unsupported time** (`?t=2026-07-01`, LRO on): the inspector says "Requested · on, but no dated position at this time: nothing drawn"; no tile badge; the scene key keeps the item with Off; the released "No dated position…" text and drawing link remain. Following that link to the dated example makes the labels report the drawn path **without another tile click**. **LRO file held, then failing** (with another inspector selected): "loading" while held, then "could not be loaded" with Off kept and no badge. **Laser file held, then failing:** loading, then failed with no badge, Off kept, the released readout visible. **Lighting table failing:** "unavailable here", no badge, the picture still evenly lit, Off kept, the reason visible. |
| **R2 (rev 2)** | Keyboard (focus plus Enter): **Off on the LRO path** with Height selected; **Off on height** with Temperature selected; **Off on the Apollo 11 site**, whose released handler tries to focus its own now-hidden button; **Cancel** on a held height load. After each, focus is on the visible "On the globe now" heading and S is unchanged. **Asynchronous update:** with focus on the LRO item's Off button, the laser load completing (its item's text changes) leaves focus on that same element, and the laser item then reads as drawn. |

**Coverage, qualified (GPT):**
- The 192 checks are focused host checks; they are not proof of every acceptance criterion on every platform.
- A5's module-level failure messages, retries and late-result rules come from the released modules, with their own released suites (§6). The host suite freshly checks only what the host changes: that each failure stays visible where the viewer puts it, that S and the scene key stay truthful, and that no badge appears.
- Not covered: real phone, Safari, screen reader, network, performance.

**Checks against the previous head:** run with `HOSTJS` set to the rev 1 host (`eac1aea1`'s `moon-tiles.js`), the rev 2 suite fails **12 checks**: all 8 R1 checks and the 4 R2 Off/Cancel checks. It then stops, because the rev 1 list has no stable items for the asynchronous check. Log: `rev2/suite-against-eac1aea-host.log`.

**BREAK modes (rev 2, all rerun against the rev 2 host):** `rev2/breaks/`. Each serves a broken host with the page's fingerprint rewritten to match.

| BREAK | Result |
|---|---|
| `nolate` (scene key not updated) | **fails**: 15 checks, including K2 and K3 |
| `legend` (height legend left in its inspector) | **fails**: A1 rule 2, K1 |
| `about` (About line names the shown map) | **fails**: K1 |
| `both` (combined-date note moved into an inspector) | **fails**: A1 rule 2, K4 |
| `lrolink` (no reveal before the released handler) | **fails**: K5b, then the run stops |
| `push` (tiles push entries) | **fails**: 8 checks, including A3 and K7 |
| `fetch` (a fragment shows the height map) | **fails**: A2, then the run stops |
| `noresize` (no renderer resize) | **fails**: A7 container change |
| **`enabled`** (rev 2: LRO reported from the request, not the drawing) | **fails**: 5 R1 checks |
| **`rebuild`** (rev 2: the old rebuild-on-change list) | **fails**: R2 asynchronous focus |
| **`stale`** (rev 2: observer narrowed back to attributes) | **passes (192/0): not a discriminating control** |

**About `stale`:** in every tested late change, the released module also re-sets an observed attribute (for example `aria-pressed`, set again to the same value, which still produces a mutation record), so the narrower observer refreshes as well. The broader observer (childList and characterData) is kept as defence. Its necessity isn't demonstrated by a failing case.

The `about` and `rebuild` breaks were adjusted so they don't feed back into the broader observer (each writes only on change). As first written, they looped forever and their runs were killed.

`lrolink` fails only K5b. For "change the time" the host's own `#craft-controls` route also reveals and focuses, so K5 still passes without the capture listener.

## 4. Sizes and budgets (D7), remeasured for rev 2
| File | Base → preview (B) | gzip -9 delta (B) | Cap |
|---|---|---|---|
| `moon-tiles.js` | new **17,827** (rev 3) | 6,502 | **18,000 (Chad, 18 Dec; was 16,000)** |
| `moon-tiles.css` | new 4,138 | 1,496 | 6,000 |
| `moon.html` | 42,353 → 43,657 (**+1,304**) | +643 | 4,000 growth |
| `moonglobe.js` | 30,430 → 30,801 (+371) | +152 | reported (D7) |
| `moonsci.js` | 68,829 → 68,972 (+143) | +66 | reported |
| `moonpts.js` | 24,226 → 24,328 (+102) | +54 | reported |
| `moonlroc.js` | 10,817 → 10,924 (+107) | +56 | reported |

- **Fingerprints in `moon.html`, recomputed and equal to the files:**
  - CSS `sha384-cKSofmkXOhNWq89EoIFrO8vkU2f8GNx7W34ijZMxFYnSrO1Fy9svFofZYtXQYQpu`;
  - JS (rev 3) `sha384-F1X3VE7dhzzlXI927VUkDssbQSTjtEkNWp9kiDwsVReSJhL+dUNa9GlWrCFay8x/`.
- **First load:** released plus `moon-tiles.css` and `moon-tiles.js` (A10). The total added is 23,992 B uncompressed (rev 3), about 9.0 KB with gzip -9.
- **Cap decided (rev 3):** Chad set the host JS cap at **18,000 B**. The rev 2 options are kept below for the record.
- **Historical, resolved (rev 3): the rev 2 cap options**, kept for the record only: The R1/R2 fixes add 1,726 B to the host: state derivation for four modules, keyed list updates and the focus fallback. GPT's instruction was not to drop a necessary fix to fit. Options:
  - **(a)** Raise the host JS cap to **18,000 B** (397 B headroom over the measured 17,603). **Recommended.** The code stays maintainable, and the cost is about +650 B with gzip.
  - **(b)** Keep 16,000 B and cut user-facing text (the premises and status phrases) and readability by about 1.6 KB. Not recommended: that removes explanation the viewer relies on.

## 5. Memory (D6): measurement, attribution and disposition (rev 2)
- **Script:** `phase1/moon-tiles-memory.cjs`. Headless Chromium with SwiftShader, one run each, 1440 × 900. GC was forced before each reading.
- **Attribution (rev 2 correction):** rev 1's "released" mode loaded **this preview tree with `?design=full`**, which includes the four patched modules. It was not an export of main, so it isolated the host's incremental effect only. Rev 2 adds a **main** mode: an exact `git archive` of main `44a5f9ea`, served on its own port, i.e. today's page.
- **Raw output:** `rev2/memory-with-exact-main.json`. Rev 1's two-mode run stays in `memory.json`.

**Sequence**, run twice:
1. every map: height, temperature at noon, midnight, then noon again, LEND, LAMP, Mini-RF;
2. map off;
3. LRO path on, laser pass on, Apollo 11 area, then site, then area;
4. everything off.

| Mode | Point | JS heap | Backing store | Textures | DOM nodes | Requests | Browser-tree RSS |
|---|---|---|---|---|---|---|---|
| main (exact) | after load | 6.9 MB | 38.8 MB | 1 | 1,102 | 19 | 844 MB |
| main (exact) | after cycle 1 | 8.8 MB | 56.5 MB | 9 | 1,169 | 35 | 1,052 MB |
| main (exact) | after cycle 2 | 9.0 MB | 56.5 MB | 17 | 1,169 | 39 | 1,085 MB |
| full page (preview tree) | after load / 1 / 2 | 6.9 / 8.9 / 9.0 MB | 38.8 / 56.5 / 56.5 MB | 1 / 9 / 17 | 1,105 / 1,172 / 1,172 | 19 / 35 / 38 | 828 / 1,016 / 1,057 MB |
| viewer (preview) | after load / 1 / 2 | 7.0 / 9.0 / 9.2 MB | 38.8 / 56.5 / 56.5 MB | 1 / 9 / 17 | 1,349 / 1,448 / 1,448 | 21 / 37 / 41 | 816 / 1,047 / 1,085 MB |

In every mode there were no page errors and no lost WebGL context.

**Disposition:**
- In this headless test the viewer adds no retention beyond its own DOM (about 250–280 nodes) and 6 listeners. Heap is +0.1 to 0.2 MB and the embedder heap +0.3 to 0.5 MB.
- The decoded caches are identical in all three modes and stable from cycle 1, which supports keeping the released caching policy, with no eviction in this layout change.
- This does **not** establish that total runtime or device memory is stable. 56.5 MB is not the full footprint, and RSS includes SwiftShader's software GPU and is noisy.

**Texture count, a separate finding (owner decision, unchanged by this patch):**
- The three.js texture count grows **1 → 9 → 17** in this headless test in **all three modes, exact main included**. A pre-existing module or library issue is suspected: map and texture swaps not disposing earlier textures.
- This is not a measurement of the live production page on a real device, and not a causal proof of a GPU leak.
- It sits next to the carried 12c harness texture count (1 → 4, untriaged). No disposal fix or eviction is started here.

## 6. Released Moon suites
Each suite ran from a clean export of main (`44a5f9ea`) and of the preview tree with the bootstrap removed, which is the page `?design=full` serves. This is **bounded comparison evidence** that the module entry points left the released suites' results unchanged, not proof that every behaviour is unchanged. Rev 2 changes only `moon-tiles.js` and the test files, so these runs and their logs still apply unchanged.
- Results are **identical on both sides**, apart from moon-lit's known intermittent G10/G15, which fail on both.
- `moon-lit`, `skycraft-ui` and `sky-moon-texture-ui` hard-code port 8899 and ignore a base-URL argument. They were rerun with each export served on 8899; the first, invalid runs against the repo's own server are superseded.
- The released suites can't run against the host page itself: by design, the host hides, for example, the LRO stage until the LRO tile is chosen. As with the SIGNALS precedent, they run on the full page.
- The host page itself is covered by the focused suite.

Logs: `released-suites/`.

| Suite | Main | Preview (full page) |
|---|---|---|
| moon-globe | 67/0 | 67/0 |
| moon-lro-path | 68/0 | 68/0 |
| moon-lit (2 runs each) | 137/1 (G10), 137/1 (G15) | 136/2 (G10, G15), 137/1 (G10): the carried intermittent G10/G15 |
| moon-height-ui | 110/1 (private LOLA source file absent) | 110/1 (same) |
| moon-diviner-ui | 178/0 | 178/0 |
| moon-lend-ui | 89/0 | 89/0 |
| moon-lamp-ui | 108/0 | 108/0 |
| moon-minirf-ui | 117/1 (Sources LAMP-wording check F, carried) | 117/1 (same) |
| moon-lolapts-ui | stops: private 12b source absent | same |
| moon-lolapts-lifecycle | 41/41 | 41/41 |
| moon-lroc-ui | 78/0 | 78/0 |
| moon-crater-ui | 51/0 | 51/0 |
| skycraft-ui | 77/0 | 77/0 |
| sky-moon-texture-ui | stops: `astronomy-engine` module not installed | same |

## 7. Limits and carried items
- **Measured layout:**
  - At 390 px the first tile sits at about **1,478 px** (360 px: 1,518), against the assessment's 1,000–1,200 px estimate; the jump link reaches the tiles in one tap. Today the LRO drawing starts at 2,767 px, but that is a different target, so the two heights don't measure a gain in task speed (GPT).
  - At 900 px the globe is 446 px (narrower than released) because the rails take the width. At 899 px it is 560 px.
- **Untested:** real phone, Safari, Firefox, touch, screen reader, real bfcache, slow networks and Pages delivery. Only desktop Chromium was used, headless. Timings aren't claimed.
- The host source is compact (one-level indentation, few comments). The cap is 18,000 B (Chad, rev 3), with 173 B spare, so any later edit needs remeasuring (§4).
- **Carried and unchanged:**
  - picking during the intro spin;
  - the idle render loop (D8);
  - Moon close-out findings §6.2;
  - the texture-count growth in §5 (exact main as well; a pre-existing issue suspected; separate owner decision).
- Unchanged: SIGNALS closed; C1 public blocked and protected; Unified Workspace paused; Sun later.

## 8. Records
- No served file outside the Moon page and its four modules changed. Nothing was merged or deployed, no data was acquired and no one was contacted.
- Preview commit: given in the reply and the review packet's README (a file can't hold its own commit).
- Evidence: `reviews/evidence/2026-12-18-moon-tiles-preview/` (rev 1) and its `rev2/` folder. GPT's preview review and evidence are filed unchanged: `reviews/2026-12-18-moon-tiles-preview-review-gpt.md` and `reviews/evidence/2026-12-18-moon-tiles-preview-review-gpt/`.

## 10. Rev 3: R3, the full-page link keeps the current time and query
- **Fault (GPT, reproduced in Chrome):** the subject bar's "All on one page" link (`#mt-full`) had its `href` set once at start. After the released craft code changed `?t=` with `replaceState` (the dated example or the slider), the link still pointed at the opening time.
- **Fix (`moon-tiles.js`, +224 B):**
  - `upFull()` recomputes the real `href` from the current URL: query kept, `design=full` set, fragment dropped.
  - It runs on every host render. Time changes redraw the drawing and its readout under the observed shell, so the link follows without any interaction.
  - It also runs on the link's `pointerdown`, `focus`, `mouseover` and `contextmenu`, so a copied link, a modified click and a keyboard Enter all use the current target.
  - `#all` already derived its URL at use and is unchanged.
- **Focused check:** `phase1/moon-tiles-fullpage-link.test.cjs`.
  - It starts at `?t=2026-07-01T00:00:00Z&keep=1`. After the start, after **View a dated example** (released UI) and after two slider steps by keyboard, it reads the link's real `href` with no pointer or focus on the link, and expects the current `?t=`, `keep=1` and `design=full`, with no fragment.
  - It then follows the link: the full page opens at the current time (12:02 on 10 June 2026, dated example selected), with `keep=1` and no host.
- **Results** (logs in `reviews/evidence/2026-12-18-moon-tiles-preview/rev3/`):

| Host | Result |
|---|---|
| rev 3 (this patch) | **9 passed, 0 failed** |
| previous head `5878ee5c` (`HOSTJS`) | **6 passed, 3 failed**: after the dated example, after the slider, and the followed link (July instead of 12:02 on 10 June) |
| rev 3, main focused suite rerun once (host file changed) | **192 passed, 0 failed** |

- **Evidence reused as is (GPT):**
  - The served change since `5878ee5c` is only `moon-tiles.js` and its SRI in `moon.html`. The CSS and the four modules are unchanged, so the released-suite comparisons, layout observations, memory runs and rev 2 BREAK results stand.
  - BREAK modes were not rerun: R3 touches only the full-page link, so none of their behaviours.
  - `stale` stays disclosed as a passing observer-scope ablation, not counted as a negative control.
