# ME-015 fixes A–D — post-release review

23 December 2026 · GPT independent reviewer · **PASS within the stated scope. No rollback recommended.**

Main `3b20a812b20194fc70cdb4bd7532f161119cdf58`; release merge `233523aa5dc90bce505bfe667d4fd4ed9dbfea5c`; approved RC `4609af6b6797600b5fe96dcd34229ceb33c22643`; served candidate `b52a800d1dd29d03caf048cd55670cef23706df4`.

This closes GPT's bounded post-release review of A–D. **ME-015 itself stays open.** Records/branch close-out remains Claude's next step on Chad's instruction; no branch deletion, production change or next feature is authorised by this review. ME-002 and Moving Earth remain unselected. Additional Moving Earth research is awaited; its original/revision 2 are preserved.

## Independent release and live-file checks

- Fresh remote main and all 12 heads match the release checkpoint. Only main moved since the RC review; the other 11 heads, including the nine retained feature heads, are unchanged. Both ME-015 preview and RC tips are ancestors of main, with **0 commits outside main**. GPT changed no remote head.
- The release merge tree equals the exact approved RC tree. All **214 served Git blobs**, 24,410,735 B, on main equal the reviewed RC; later changes on main are records only. This also preserves the already-reviewed three-file served delta: `app.js`, `index.html`, and the Sources app cache key.
- Independently fetched the live manifest and verifier, checked their bytes/SHA256 first, and required both pins to match:
  - Manifest 34,908 B, SHA256 `100717bcc6bbdc7364c007c5ff0b91845adce7a6189583d4a1faba0fac416842`.
  - Verifier 26,422 B, SHA256 `976b17d14d01cb91567b11503dc4e204a0a5f499b17b2e71427eb214d6409845`.
- Then executed those **exact unchanged verifier bytes**, using a Node VM with actual live network fetches: **manifest_ok true, 214/214, all 200, bad []**, **09:41:32–09:42:44 SAST**. The complete directly returned report is saved. This is an independent live HTTP run, **not an in-page browser execution**. Claude's separate unchanged browser verifier run at 09:19–09:20 remains attributed to Claude.
- The original GPT RC review and evidence ZIP are filed byte-identically. An initial ZIP lookup used the wrong evidence folder; the exact Git path was then located and checked. No missing-file finding remains.

The read release record §9 preserves Chad's verbatim exact-candidate approval, accepted limits and reported successful Pages run 51274266327. GPT did not independently query that Actions run; the live payload checks above independently establish delivery of the reviewed served bytes.

## Fresh browser smoke against the real hub

Environment: ChatGPT in-app desktop browser through CUA, 1280 × 720 and temporary 390 × 844 viewport. This did not use or diagnose the Chrome extension. Screenshots were inspected internally; the saved browser record is an explicitly transcribed summary of tool observations, not a screenshot export or continuous event trace.

The first returned page state showed **LOADING** for Earthquakes, Fires, Ships, Forest and the three indices, with optional layers off. Subsequent checks showed loaded data. There was no visible “no snapshot” text in the checked loaded state. This is a bounded observation, not proof that every possible first-load race or transient was sampled.

Enabled the six affected data layers using their normal switches. The globe rendered and the key listed all six, with no missing-layer line in the checked usable-data state. At 1280 and 390 px, document width equalled viewport width; the phone-width key opened and remained readable. No console errors were returned. Every temporary data switch was restored to off, “Layers · none on” verified, and the viewport override reset.

| Layer/product | Fresh result, approximately 09:39–09:42 SAST | Qualification |
|---|---|---|
| Earthquakes | Current; 31 M2.5+ events | Actual loaded last-24-hour catalogue |
| Fires | Current; 7,284 detections | Per pass, not distinct fires; source processing delay remains |
| Ships | Degraded but drawing; 2,631 vessels | Short connection interval; detailed check below |
| Forest | Partial; 6,889,462 alert pixels, 559/559 tropical cells answered | Partial coverage/version/window semantics retained |
| Drifting buoys | Current; 1,298 buoys, newest fix 06:04 UTC | Every buoy retains its own fix time |
| Microplastic | Loaded; 1,145 dated samples, 2011–2024 | Historical samples, not a current-position feed |
| Kp | Fresh copy; 0.67, interval 03:00–06:00 UTC | Retrieval and observation age remain separate |
| CO2 | Fresh copy; 430.39 ppm for 21 Dec, preliminary | Dated daily mean |
| Sea ice | Fresh copy; 21 Dec extents 11.61 / 7.31 million km² | Dated Arctic/Antarctic values |

Fresh hub `/status` reports collector **0.6.26**, latest Fires run ok and Ships degraded with data. OpenSky's last recorded run remains **7 Dec 03:57 UTC**, consistent with the expected parked collection. Dust, Wind, night lights, orbital data and other viewers were not independently re-exercised in this smoke; their earlier RC feed observations remain earlier evidence, not new passes.

### Ships quality, and fix C on a real degraded sample

The public `/cells/ships` read succeeded in this environment. The 07:32–07:33 UTC sample reports **49.9 s connected of 60 s**, **message_gap_s = 0**, and flow fraction **0.8314166666666666**. It is not overlong. The browser's actual badge title says:

“connected for 49.9 s of the 60 s sample; no message gaps over 10 s; messages flowed for 83.1% of the 60 s sample, below our 90% standard — our sampling standard, not a statement about the source or the sea”

This matches the reported independent figures and the existing standard. The feed supplies data; it does not meet the full-sample quality threshold. **The cause of the shorter connected time is unknown.** No provider-wide outage, invented arrival gap, sleep cause or new release regression follows from this sample. The card's rounded “50 s” and title's 49.9 s are consistent.

## Reused evidence and remaining limits

Unchanged served bytes justify reusing the reviewed 203/0 fixture suite, deliberate breaks, independent fix-C logic recheck and cache evidence. GPT did not rerun those unchanged suites. Carried failures remain **quakes-ships-status-ui 123/1**, **osmc-reliability-ui 40/1**, and **place-ui stops early**, not passes or evidence by themselves of live outages.

Claude's release smoke exercises a frame-only empty Fires file at both widths and its restoration; that remains Claude-attributed evidence. GPT did **not** inject new failures, header-only responses, unavailable/withheld states or missing timing fields into the live page. The real six-layer smoke covers loaded-data behavior, and fix C additionally has the real degraded sample above. Do not generalise that to every exceptional path.

Real phone/touch, Safari, Firefox, screen reader, physical wheel/trackpad, true zoom and Pages performance remain **untested**, with Chad's release acceptance preserved. A 390 px desktop viewport is not a device pass. The accepted 320 px six-line overlay footprint and non-live-region behavior remain qualifications. No hub, collector, source, schedule, sampling limit or data policy changed.

## Records and close-out

The same master is refreshed from v62, preserving Moving Earth ME-049 / SPEC-018 and all other specifications. Only current-work, ME-015 and ME-018 lines change for this post-release PASS, actual Ships observation and pending records/branch close-out; all unrelated ME rows remain byte-identical. Main/Mac still have the earlier adopted v61 until Claude files the latest master.

File this review/evidence unchanged. Retain the new in-force pins above and the UX tidy rollback pins `f2ab5275…6cc5` / `72865535…eba7`. Branch containment is proven; **Claude waits for Chad's close-out instruction before retirement**. No next feature selected. **HOLD.**
