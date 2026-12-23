# ME-002: dated interactive precipitation preview

23 Dec 2026 · Claude · branch `precip-dated-preview`, from the assessed head `65daa6c3771df18adfa7755f87d86ec452341a3c`; main is `b43b68b6e263af92e5fab780c62064044bb652f4` · **Rev 2: HOLD for GPT's focused recheck**

**What changed in rev 2:** GPT reviewed `c9bbead7` and asked for one fix (`reviews/2026-12-23-precip-dated-preview-review-gpt-relayed.md`): the overlap warning was hidden in a closed disclosure. It now shows beside the legend; see §5. He accepted the colours, state patterns and preview limits. Evidence: `reviews/evidence/2026-12-23-precip-preview-r1/`.

**The layer works on the existing globe.** It shows one past half hour, 21 Dec 2026, 23:30–24:00 UTC. It is off by default, turns, zooms and answers taps. This is the first checkpoint of the intended automatically updating layer, not the finished feature.

**Where it can be seen:** only by serving this branch locally. The branch is public, so it is not private. There is no hosted preview, and the public site is unchanged. Pictures: `reviews/evidence/2026-12-23-precip-preview/`.

## 1. What was built
| File | |
|---|---|
| `precip.js` (new, 21,136 B) | The layer, following `glotec.js` |
| `assets/precip/imerg-early-20261221T2330Z.bin` (new) | **777,600 B** frame, SHA-256 `6f8662e1…dcead`: byte-identical to the one GPT rechecked |
| `assets/precip/imerg-early-20261221T2330Z.json` (new, 1,767 B) | Manifest: source, slot, grid, layout, counts, hash |
| `index.html`, `layers.js`, `sources.html` | Card, legend, Key count, inspector rows, Layers row, source entry |

- **Frame ceiling:** 777,600 of 800,000 decoded bytes. The frame has no internal header. It still fits with the separate manifest counted.
- **Other served files:** 211 of the 214 in force are identical to main. No release manifest or verifier was made; that belongs to an RC.
- **No NASA or hub request** is made for this layer.

## 2. What a person sees
**Two separate facts for every cell:**

| | On the globe | In the inspector |
|---|---|---|
| Zero | No colour | "Zero estimated by this product — this does not prove it was dry" |
| Above zero, below 0.03 mm/h | Grey-blue | "Above zero, but below the 0.03 mm/h display threshold", with its value |
| A rate | Eight fixed classes, dark to bright | "about 1.56 mm/h"; 20 or more is named as above the scale |
| Partly sampled | White corner over the estimate | The share, and that the estimate describes only that part |
| No usable estimate | Grey check | "No usable estimate here", with no rate |

- The slot shows in UTC and SAST in the card, legend and inspector, always as past and not live.
- Coverage is called completeness, not accuracy.
- The map and inspector read the same stored values by the same rule. There is no interpolation.

## 3. Checks
| | Result |
|---|---|
| New browser suite, `phase1/precip-ui.test.cjs` | **69/0**, three runs in a row |
| Deliberate breaks | **22 of 22 fail**, each on a named check |
| Twelve neighbouring suites | all pass (`regressions.log`) |
| `key-drawn-ui` | **not run:** needs a fixture file missing from this workspace; stops the same way on main |

- **Every cell:** all 259,200 painted cells match a separate unpacking of the frame.
- **Named taps:** 17 places match values computed from NASA's file by a different route (`make_expected_taps.py`: other decoder, one source cell at a time). They cover both dateline sides, both poles, trace, partial and missing.
- **2,000 random taps** read the cell they fall in.
- **Refusals:** 11 bad files or replies give "unavailable", with nothing drawn and no value.
- **The new overlap checks fail on the reviewed head:** the same suite gives 64 passed, 5 failed at `c9bbead7`.
- **Test tap corrected:** at phone width the test's instant tap sometimes missed. It missed with the layer off too, so the layer is not the cause. With a normal pause, 14 of 14 taps land. Emulated instant touches still miss about half the time, layer on or off, in this slow test browser (`tap-probe.txt`). **Check this on a real phone (ME-014).**
- **Changed test:** `bare-earth-ui` counted 18 layer switches and now expects 19.

## 4. Budgets, measured
| | Chad's Mac (Apple M3) | Headless, no graphics card | Headless, processor slowed 4× |
|---|---|---|---|
| Unpack and check every cell | 1.2–9 ms | 1.1–7.6 ms | 7.5–17.1 ms |
| Paint the picture | 4.1–19.2 ms | 11.7–27.6 ms | 51.5–78.5 ms |
| First draw | 6–16.1 ms | not measured | not measured |

- **Drawing cost on the Mac:** 2.1–2.9 ms a frame with the layer off, 2.6–3.0 ms with it on. With Ocean heat, GloTEC, Wind, Dust RGB and day/night also on: 2.7 ms.
- **Memory:** 4,147,200 bytes of graphics memory and the same again for the picture kept beside it. Both are calculated from its 1440 × 720 size. JavaScript memory rose about 1.6 MB while on.
- **No build-up:** six on/off rounds leave no extra graphics objects.
- **Method on the Mac:** the layer was run inside one already open tab of the live page, then the tab was reloaded. The page's Key, legend and inspector wiring was tested headless, not there (`mac-measurements.json`).

**Proposed limits for the RC:** 800,000 B decoded frame, 4,096 B manifest, 30 s to load, two requests, one picture of 1440 × 720.

## 5. Other layers
- All five other filled or shaded layers draw together with precipitation on the Mac. Switching precipitation off and on leaves them on.
- It sits above Ocean heat and GloTEC and beneath day/night shading.
- **Overlap (P8), rev 2:** when another layer that tints the globe is drawn, an amber line appears directly under the precipitation legend. It names the layers, says the colours can't be read against the scale, and offers the cell's number or switching the others off.
- It covers Forest disturbance, Day/night, Ocean heat, Ionosphere TEC, Night lights, Aircraft counts, Wind, Dust RGB and Organic-soil emissions. Tested in the browser with Ionosphere TEC and Day/night.
- **On a narrow screen** the legend sits behind the Key button, so a short warning stays on the globe while the Key is closed.
- It changes no switch, and each layer's number stays its own.

## 6. Limits and open points
- **Not tested:** real phones and touch, Safari, Firefox, screen readers, and smoothness in a visible window. The Mac pane was hidden, so the browser throttled it with the layer on or off.
- **Download size:** counted as 779,367 B. Whether our site compresses the frame is still unmeasured. First load on the Mac took 2.7 s, from GitHub's file host rather than our site.
- **Zero has no colour**, so it looks like bare globe. The legend and card say what it means.
- **Trace is faint over bright cloud.**
- **Near the poles** cells narrow to slivers, so the patterns crowd together.

## 7. Next, each on Chad's go
1. GPT review of this preview.
2. The unattended assessment: retrieval, processing, publication, recovery and cost, with delay records kept.
3. The updating layer, with honest age, stale and unavailable states. Radar and playback come later.

Whether the dated version is ever released by itself is Chad's choice.

## 8. Reproduce
`python3 phase1/precip/build_precip_frame.py FILE.HDF5 assets/precip` · `python3 -m http.server 8899`, then open `http://127.0.0.1:8899/index.html` · `node phase1/precip-ui.test.cjs` · `node phase1/precip/preview_bench.cjs`
