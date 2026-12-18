# Moon tiles preview — independent GPT review

18 December 2026 · GPT independent reviewer

**Verdict: REVISE for R1–R2.** The central globe/inspector separation works, but the host can claim an unavailable overlay is on the globe, and its scene-key updates discard keyboard focus. Both were reproduced in connected Mac Chrome against the exact preview source. Fix these before preparing the RC; no merge or deployment is approved by this review.

## Reviewed identity and evidence

- Preview: `eac1aea19c39ac17840d7cb7572ec4cfa91e9a7f`, `moon-tiles-preview`.
- Base/main: `44a5f9ea05a123a4577ea877dbab51cd00ca2085`; fresh remote checks agree and the merge base equals this base.
- Governing assessment: rev 2.1, `258f1064482fea9214e0f9ecc90baa8653afd7e3`, `moon-layout-assessment`. The preview record carries Chad's D1–D8 acceptance and D9 omission.
- Fresh committed-source comparison: only five previously served files change (`moon.html`, `moonglobe.js`, `moonsci.js`, `moonpts.js`, `moonlroc.js`) and two served files are added (`moon-tiles.js`, `moon-tiles.css`). Other changes are the preview record, checks and evidence. The remaining 199 existing manifest paths are untouched. No science asset changes.
- The local preview record equals its committed file. All 47 non-directory members of the supplied evidence ZIP equal their corresponding committed evidence blobs. All 18 manifest-listed Moon assets used by the local review site match their pinned hashes.
- Both new files match the bootstrap's declared SHA384 integrity values. Independently measured sizes: host 15,877 B; CSS 4,138 B; HTML +1,304 B; supporting modules +723 B. The named caps are currently met; JS headroom is just 123 B.

Fresh browser work: a local site using exact candidate source, existing hash-checked Moon assets, the ordinary globe library and ordinary hub route, in connected Chrome. I used real UI clicks and keyboard Tab/Enter, with read-only DOM/accessibility observations. No application-state injection, synthetic module calls or monkey-patching was used. The temporary tab was closed and the server stopped. I inspected the supplied desktop K1 and two phone screenshots. These are bounded functional observations, not a full suite, network, performance or accessibility audit.

Claude's 169/0, eight BREAK results, released-suite comparisons and memory figures are supplied evidence, reviewed as such. They are not GPT reruns. The unavailable standalone Playwright package here did not prevent the real-browser checks.

## R1 — requested/enabled overlays are reported as actually drawn

**Reproduced:** open `moon.html?t=2026-07-01T00:00:00Z`, select **Where LRO flew**, and press **Show LRO’s dated path**. The released module correctly says:

> No dated position on the globe for this time.

At the same time, the new inspector says:

> The dated path is on the globe now.

The LRO tile carries **ON THE GLOBE**, and the new **On the globe now** list includes “LRO dated path · 10–11 June 2026”. No dated position/path is drawn for the requested July time. This is a directly contradictory state presentation, not a data/trajectory defect.

**Cause:** `moon-tiles.js:30–44` and `:55–76` derive LRO state from the button's `aria-pressed`, and laser/locator state from each module's `on` flag. Those express an enabled request, not successful drawing. The released LRO state already distinguishes loaded/error/drawn data and clears `drawn` for an unsupported time (`moonglobe.js:81–124`). The laser module also leaves `on` true through loading and failure (`moonpts.js:204–224`). Lighting has its own unavailable state. The host must not flatten these distinctions into an unconditional drawn/visible claim.

**Required fix:** distinguish enabled/requested, loading, unavailable/failed and actually drawn/applied states. Use the modules' authoritative state, keeping their original messages and normal Off/cancel actions. Ensure scene summary, tile badge and inspector agree with the actual state. Keep an enabled-but-undrawn item controllable; do not conceal its error or imply a current position. Treat a hidden locator in Earth view and unavailable lighting honestly as well. These analogous cases are source findings; only the unsupported-time LRO contradiction was freshly reproduced by GPT.

**Focused checks:**

- Unsupported `?t=` + enabled LRO: no “on the globe” claim; the existing no-position explanation and drawing link remain usable.
- LRO loading/file failure and transition back to a valid dated example: the new labels follow the actual state without another tile click.
- Delayed/failed laser loading and unavailable lighting: no premature or failed “on the globe” claim; original messages and controls stay reachable.
- Add a deliberate break that substitutes enabled state for drawn state and show the new checks fail on this head/broken version.

Observe late state changes as well as initial clicks. The present observer watches a limited set of attributes; changing the state calculation alone must not leave labels stale when the underlying state/readout changes without one of those attributes changing.

## R2 — rebuilding the scene-key list loses keyboard focus

**Reproduced twice:**

1. With LRO enabled and **Height** selected, Tab from the scene key's LRO About button to its **Off** button, then press Enter. Before activation, the focused element is the visible button labelled “Turn off LRO’s path”. After activation, `document.activeElement` is **BODY**. The selected inspector remains Height.
2. Show height, select **Temperature**, then keyboard-activate height's scene-key **Off**. Before activation the focused button is labelled “Turn off height”; afterwards focus is again **BODY**, while Temperature remains selected and the map is off.

**Cause:** `moon-tiles.js:63–70` clears the entire list and recreates every button whenever its summary key changes. This removes the focused element. The delegated Off handler (`:170–175`) invokes the action and schedules rendering without establishing a surviving focus target. It can also remove an unaffected item's focused button when a different scene item changes asynchronously.

**Required fix:** preserve stable controls where possible, and provide a deliberate, visible, logical focus destination when the acted-on control disappears. Do not move focus out of an unrelated inspector/control merely because a background load completes. Cover Cancel, map Off and overlay Off; account for released handlers that may try to focus a control inside a now-hidden inspector. Keep selection, URL and explicit-loading behaviour unchanged.

Add keyboard assertions for both reproduced sequences, Cancel, and an asynchronous scene update while a surviving scene control has focus. The current/broken implementation must fail those assertions. This is a specific keyboard regression in the new host, not a demand for a full screen-reader certification.

## What passed and can be retained

- Fresh Chrome K1: height loaded successfully. Selecting Temperature left height active, kept its original legend/readout visible, showed “Not on the globe now. Showing it replaces height.” and focused `mt-title`. The core assessment correction is implemented.
- The served diff preserves science text/data and adds narrow public entry points. The resize factoring and ordinary Off/Cancel wrappers are consistent with their released actions on source inspection.
- Stylesheet-before-script startup and SHA384 declarations are correct on inspection. Claude supplies stylesheet/SRI/start-fault and late globe-failure tests. GPT did not independently rerun that fault matrix.
- The existing focused suite has useful fault controls. The packet contains eight failing BREAK logs. K5b specifically catches the missing LRO-stage reveal; the record correctly discloses that K5 can still pass through the alternative route.
- Phone chooser and breakpoint observations are disclosed honestly. First tile at roughly 1,478 px is outside the earlier estimate; the working jump link makes this a carried layout observation rather than a new blocker. A tile's position and the old spacecraft drawing's position are different targets, so their heights alone do not measure a task-speed improvement.

Keep the already passed evidence where bytes and inputs remain unchanged, and rerun the focused checks touched by these fixes. No blanket historical or unrelated-site reruns are needed.

## Memory: retain the measured result and qualify its reach

I inspected the raw memory JSON and the script, without making a fresh memory measurement. Both tested modes report approximately 56.5 MB of ArrayBuffer backing storage after each cycle, stable from cycle 1, and renderer texture counts **1 → 9 → 17**. This supports keeping cache eviction out of the layout patch while tracking the texture-growth finding separately. It does not establish that total runtime/device memory is stable or that 56.5 MB is the complete memory footprint.

An attribution correction is needed in the preview record: the script's `released` mode loads **the preview tree with `?design=full`**, including its four modified modules, rather than a separate exact-main export. It isolates the host's incremental effect. The narrow source diff makes an inherited texture issue plausible, and the earlier Moon close-out carried another texture-count observation, but this is not a fresh measurement of today's production page or a causal proof of a real-device GPU leak.

Use “the count grows in both full-page and viewer modes in this headless test; a pre-existing module/library issue is suspected” unless an exact-base run is supplied. Keep the 1 → 9 → 17 finding, the source identity, SwiftShader/forced-GC limitations and its owner-decision status in the handover. Do not silently start a texture-disposal repair, apply eviction code or close the finding as harmless.

## Evidence wording and RC preparation

- The committed focused suite injects a height-load failure and exercises successful CRaTER/LROC hide/show. It does not independently inject every map, CRaTER and LROC failure promised by A5. Do not claim that 169/0 alone proves every acceptance criterion. Complete the relevant host failure-visibility checks or identify precisely which unchanged module-level evidence is reused and what host behaviour remains freshly checked. Include the R1 loading/failure cases in this focused patch.
- The released-suite results are bounded comparison evidence, not proof of every behaviour being unchanged. The record's table correctly shows the intermittent moon-lit count differences and the carried Mini-RF Sources-wording failure, as well as missing private inputs/tooling. Keep all of them explicit.
- R1/R2 fixes may exceed the host's 123 B headroom. Remeasure final host/page/supporting-module totals and both integrity values. If the accepted cap cannot be met with a maintainable fix, present the measured cap decision to Chad; do not silently raise it or omit a necessary fix to fit.
- The supplied assessment rev 2 PASS and Chad's decisions stand. No new layout redesign, science acquisition, idle-pausing work or cache policy is requested here.

Next: file this review and evidence unchanged, fix R1–R2 on the preview branch, tighten the evidence attribution, and return the new exact preview head plus the focused results for recheck. Then prepare the RC only after the preview passes. Production remains gated by the reviewed RC and Chad's own exact-candidate Approve line.

SIGNALS stays closed; C1 public stays blocked/protected; Unified Workspace stays paused. No production action, external contact or new provider-data acquisition occurred during this review.
