# ME-015: health and freshness assessment (Kp, Fires, Ships, and layers that draw nothing)

22 December 2026, **revision 2**. Read-only assessment by Claude, selected by Chad. **Nothing is changed or released. HOLD before implementation.**

Revision 2 answers GPT's review of `34db7fb9` (`reviews/2026-12-22-me015-health-assessment-review-gpt.md`). It adds the run records that were missing for the Fires recovery (R1) and the Kp run status (R2), and tightens related wording. The findings and fixes A–D have not changed.

Main was checked and had not moved: `dbc790454f500ba6a68b5fd3465311b91278f211`. Hub 0.6.26, Mac collector 0.3.5.

## Result

- **Kp, fires and ships were all working when captured (10:35–10:41 UTC), and their status badges matched the data.**
- **The recorded Kp false "degraded" is historical.** It was fixed on 8 November, and all 1,059 runs since the last affected one are ok.
- **Our Fires layer went about 37 h 45 min between successful run finishes, 19–21 December.** It recovered at 13:30 UTC on 21 December.
- **Four small presentation defects are current.** None changes data or collection. They fit in one small page-only release (`app.js`, `index.html`).

## Evidence table

All times are UTC on 22 December unless dated. "Live" is the public page; "fixture" is the same page code given test answers.

| Item | Observation / source time | Retrieved | Availability and rule | Displayed | Agree? | Evidence, uncertainty, proposal |
|---|---|---|---|---|---|---|
| **Kp** | Interval 06:00–09:00, value 1 | 10:07:58 | Available. Our copy must be under 2 h old; the value is marked degraded from 7.5 h after its interval starts | "Fresh copy", with interval and age | **Yes** | Live, and run log: all 251 hourly runs from 12 Dec 00:07 to 22 Dec 10:07 are ok. Separately, all 115 interval values from 8 Dec are present. Values arrived 3.1 h (108) or 4.1 h (7) after the interval start. The 7.5 h limit is still provisional. **No change** |
| **Fires, now** | Today from 00:00, 9,848 detections | 10:30:45 | Available. Copy must be under 40 min old | "Current", 9,848; all drawn when switched on | **Yes** | Live. **No change to status** |
| **Fires, 20–21 Dec** | No detections in the file | Every 15 min | **Unavailable to us.** The request succeeded (HTTP 200), but the file held only its header line. Last good run finished 19 Dec 23:45:46; next good run finished 21 Dec 13:30:44 | By code and fixture: "Unknown", no number, "collector reported down: empty response…" | **State yes, wording no** | Run log: 150 runs in a row without data. 32 of them fall in the normal early-day wait (00:00–04:00) and 118 came later in the day. The live page was not captured then. Our collector ran, so "collector reported down" blames the wrong part. Why the file was empty is not established. **Fix D** |
| **Ships, sample 1** | 10:07:02–10:08:02, 2,770 vessels | 10:08:02 | Available, degraded: 51 of 60 s connected, below our 90% standard. Usable for 3 h | "Degraded"; tooltip says messages flowed for 85%, "inferred from arrival gaps" | **Status yes, reason no** | Live. Measured message gaps were **0 s**; the socket was connected for only 51 s of the window. **Fix C** |
| **Ships, sample 2** | 10:39:04–10:40:05, 3,046 vessels | 10:40:05 | Available, ok: 55.4 of 60 s | "Current"; all drawn when switched on | **Yes** | Live. This is the last successful collection seen |
| **First load** | n/a | n/a | Answers still on their way | Red "Unknown · no snapshot from the hub" | **No** | Live: earthquakes 0.5 s, fires 1.1 s, ships 1.6 s. In a fixture it lasts as long as the hub is slow. **Fix A** |
| **Layer on, nothing drawn** | n/a | n/a | Depends on the case below | Globe area: "No layer data is drawn on the globe right now." | **True, but gives no reason** | Fixture, 1280 and 390 px. **Fix B** |

## What a reader sees when an enabled layer draws nothing

| Case | On the card | Near the globe |
|---|---|---|
| Valid empty | "Current", 0 | Generic sentence |
| Fires before the first pass of the day | "Unknown", "Today's detections aren't available yet." | Generic sentence |
| Fires file empty later in the day | "Unknown", "collector reported down…" | Generic sentence |
| Stale copy | "Unknown", states the limit and the age | Generic sentence |
| Ships: nothing usable kept, or sample over 3 h | "Unknown", states which | Generic sentence |
| Hub error (HTTP 404 or 500) | "Unknown", "no snapshot from the hub" for both | Generic sentence |
| Still loading | **The same words as a hub error** | Generic sentence |
| Records withheld | Outlines and count, with the reason | **"Cell outlines only (records withheld)": already clear** |
| Ships drawn, fires empty | Reason on the fires card | **Only ships is named; nothing says fires is missing** |

The cards keep the cases apart, except loading. The globe area does not. On a phone it shows "Key · 0 layers" beside "Layers · 1 on"; the sentence is inside the closed Key, and the fires and ships reasons are below the first screen. At 1280 × 900 the fires reason sits beside the globe, and the ships reason runs off the bottom.

## Findings by standing

**Current and reproducible**

1. Loading is shown as "Unknown · no snapshot from the hub" (live and fixture).
2. The globe area does not say which enabled layer is missing, or why (fixture).
3. The ships reason points to arrival gaps when there were none (live).
4. An empty NASA file after 04:00 UTC is described as our collector being down (fixture; the same note was recorded on 20–21 December).

**Historical**

- **Kp:** the old rule expected values within 4 h of the interval start. Hub 0.6.1 replaced it on 8 November. The log shows six degraded runs that day, the last at 07:07 UTC, and none since. The oldest value seen since was 7.13 h old (3 December), close to the 7.5 h limit but inside it.
- **Fires:** the gap above. This is what our collector received; it does not show that NASA's service was down for everyone. All 85 runs since recovery are ok, apart from 12 in the normal early-day wait on 22 December. 20 December remains a recorded gap in our archive.
- **Ships:** between 8 and 12 December there were eight periods with no sample under 3 h old, about 19 h past the limit in total. There are no later ones in the checked log. This uses run notes and publication times, not a replay of every public sample. Mac connection failures were 272 in 8–18 December and 12 in 19–22 December. The second period is shorter and ends at 10:07 UTC on 22 December, so these are counts, not rates.

**Cause not established**

- Why the file we received was empty on 20–21 December.
- Why the Mac's connection timeouts were frequent, and why they dropped from 19 December.
- How often a degraded ships sample is only slow connection. The run log does not keep the split; this is shown for one sample.

**Belongs to ME-016, not here**

- `firms:recovery` can show "down" in `/status` all day, because it is an auxiliary log written mainly on retries and failures, so an old entry can stand for hours. The page does not show it, and it is not a fires failure.
- From 8 to 18 December the cloud backup for ships listened for its full minute in 208 of 264 runs, but the runs took too long overall and were rejected. Since 19 December, 18 of 19 were published.

## Smallest justified fixes

All are page-only. No hub, collector, data, limit or schedule change.

| Fix | Change | Files | Acceptance checks |
|---|---|---|---|
| **A. Loading** | Until a layer's first request has finished, show "loading" instead of "unknown". Draw nothing, as now | `app.js`, `index.html` | With a held answer: "loading", never "no snapshot". After success: normal badge. After 404, 500 or a network failure: "unknown". A later failed refresh does not go back to "loading", and keeps today's handling of retained data. Tracked per layer, until both its counts and records have been tried; the page-wide `ME.loadedAt` is not enough. Optional layers that are off never look stuck loading |
| **B. Reason near the globe** | One short line for each enabled data layer that draws nothing, using the card's own reason. Example: "Fire detections: not drawn. Today's detections aren't available yet." On phones it is visible without opening the Key | `index.html` | Every case in the table above gives its own line at 390 and 1280 px, including ships drawn with fires empty. A valid empty says zero, not a fault. The line goes when the layer draws or is switched off. "Records withheld" is unchanged. A layer that is off gets no line, and retained ships stay drawn with their own sample time. No overlap with the globe buttons |
| **C. Ships reason** | State connected time and message gaps separately. Example: "connected for 51 s of the 60 s sample; no message gaps over 10 s" | `app.js` | Tested with connection loss only, gaps only, both, and missing fields. A missing gap figure is never shown as zero, and no cause is given for the short connection. Cloud samples and older records still read correctly. The 90% and overlong rules and the badge do not change |
| **D. Empty fires file** | For the recorded "empty response" note, say the file we received contained no detections and that this is not a confirmed zero. Keep "collector reported down" for real collection failures | `app.js` | Tested with the exact recorded note, a failed fetch, and the before-04:00 note. The wording follows the run's own note, not the visitor's clock. All surfaces that share the wording agree |

**Suggested order:** A and B first, as they affect what a reader understands. C and D are wording and can go in the same release.

**Considered and not proposed:** separate wording for HTTP 404 and 500, since either way the reader has no usable copy. Changing the 7.5 h Kp limit or the ships 90% rule, since nothing here shows either is wrong.

**Checks if selected:** the cases above, plus the existing suites that cover this wording and the legend: `fire-status-ui`, `fires-wording-ui`, `freshness-wording-ui`, `quakes-ships-status-ui`, `ships-retain-ui`, `legend-active-ui`, `key-drawn-ui`, `optional-layers-status-ui`, `osmc-reliability-ui` and `place-ui`.

**Ownership:** fix B belongs to ME-015; ME-013/K3 points to it (GPT's ruling).

## Limits

- Fixture cases ran in headless Chromium at two widths. No physical phone and no screen reader.
- The live page's globe was checked with fires and ships on, at phone layout. The faults were not produced on the live site.
- Fix B was assessed for the six main data layers: fires, earthquakes and ships were run, the others read in code. Wind, aircraft and other layers with their own files are outside it.
- No provider was contacted and no source was downloaded. No collector or admin run was started.

- `loading-check.cjs` holds the answer for 12 s. The 4 s result came from the same script with the hold set to 4,000 ms and the first wait to 1,500 ms.

Evidence: `reviews/evidence/2026-12-22-me015-health-assessment/` (live captures, run history with its summary, fixture results, scripts, three screenshots). Added in revision 2: `d1-r1-firms-runs.json` (238 rows), `d1-r2-swpc-runs.json` (1,067 rows), each with its query limits, and `r1-r2-check.py`, which recalculates the figures above into `r1-r2-summary.txt`.
