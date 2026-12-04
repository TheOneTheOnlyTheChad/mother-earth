# SIGNALS section 9 — independent preview review

4 December 2026 · GPT · branch `signals-magnetic-ui` · frozen candidate **`f07694e29badb2c127d2b0a0f337c373c1223c19`**.

**PASS for bounded RC preparation. No blocking revision.** The pinned Hermanus source is represented correctly as X, Y and Z, with the accepted fixed scale, H-minimum selection and failure contract. Chad's D1–D11 remain intact. C1 below is a small wording tidy for the RC, whose resulting bytes will receive the normal RC review. This is not permission to merge, deploy, acquire source data or change the hub.

## Identity and scope

- Read the frozen preview record, all relevant module/builder/loader/test code, data and provenance files, Sources text, test evidence and the desktop/narrow screenshots. Assessment rev 2 and completed source/rights evidence are reused.
- **21/21 packet SHA256 entries match INDEX.txt.** Independently read GitHub's public commit API in GPT's browser at **2026-12-04T17:10:02.090Z** (19:10:02.090 SAST). All **21 changed-file git blob identities** match the frozen packet. Parent `98aaa275fd7cc75f9f0640ad8faf6c1f70920eb0`; candidate tree `7534366c6ec0568db6d359c2402aef45e517afbe`.
- The public API's complete changed-path list agrees with the packet. Scope is new magnetic data/code/tests, the section/loader/CSS and Sources, two catalogue checks, records and evidence. The two shared-suite changes add only section 9's control and its description. Existing section CSS remains unchanged; new selectors are scoped to `#magnetic`.
- The review server was attempted once on loopback and rejected by the environment with `PermissionError: Operation not permitted`. Native Node has no Playwright or Puppeteer package. GPT therefore did **not** rerun the Chromium UI suite, load the branch UI in a real browser or conduct an independent live smoke. The screenshots inspected are Claude's saved screenshots.

## Independent verification

### Source and builder

- Ran the frozen **builder suite: 38 passed, 0 failed**. Its separate fixed-column/Fraction reader verifies all **12,960 decoded source values**, summaries, component signs, H minimum and extrema. Retained A1 still matches the pinned 308,637-byte SHA256 identity.
- Independently reran all **four builder breaks**. Each exits 1 as expected: `no-sentinel`, `swap-xy`, `absolute`, `header-unchecked`. Their outputs and failure attribution are retained. `absolute` is rejected by the builder's self-check, not independently decoded by the test reader; that is already disclosed. For `no-sentinel`, the fourth-column fixture isolates the removed guard, while X/Z sentinels can also be caught by the span check. Do not describe every sentinel case as an isolated proof of that one guard.
- Builder `--check` succeeds. Its data output is byte-identical; its SOURCE comparison deliberately excludes the environment field. Accordingly the printed “2 files identical” is a data/metadata consistency check with an explicit environment exclusion, not a cross-Python byte-identity claim for SOURCE.json.
- The module's builder pin matches the data's bytes/hash. **`magnetic_sri.mjs --check` passes** with key `202612041700` and SRI `sha384-OL2JrhLl1nsrihLWZsbZlE5a1bljBATPy+JjbvDxieWzDbOTPuUah0HlZUEw++pv`.

### Module and loader: 61/61 model probes

Executed the frozen module and extracted section 9 loader in an isolated Node VM with a minimal DOM and controlled response/lifecycle objects. A test-only export exposes private functions without replacing their logic. These are **model execution probes, not browser rendering/accessibility/network measurements**.

The probes confirm:

- no data request before Open; valid Open reaches ready with one asset request;
- every decoded X/Y/Z value equals the retained raw record and H-minimum index is 1591;
- default readout X **9224.9**, Y **−4877.0**, Z **−22880.3 nT** at **11 May 02:31 UTC / 04:31 SAST**;
- all three generated SVG traces contain 4,320 source-derived coordinates and follow the accepted 600 nT scale with equal 120 px panel heights; this checks generated coordinates, not actual screen layout;
- selection/key limits, pointer-coordinate arithmetic, and SAST date rollover at the interval's end;
- schema rejection of null, boolean, string, fractional and unsafe entries, unsafe cumulative sums, bad counts/identity/summaries, an extra fourth column and an oversized decoded range; valid data still passes;
- hash mismatch is terminal; the streamed cap cancels on the first excess chunk without reading a remainder in the controlled stream;
- HTTP failure offers retry and a new successful request recovers; no automatic retry;
- draw failure never reaches ready, withdraws the view and recovers on retry;
- late completion fails the pre-reveal deadline;
- pagehide aborts/releases; a late response cannot adopt; a later Open cancels the previous generation without letting its completion replace the current view;
- the loader's actual SRI matches the candidate; a retired module-load callback cannot call Open before or after synthetic return, and a fresh click can use the loaded module.

The model does not reproduce browser SRI enforcement, layout, resource scheduling, real abort behavior, bfcache, assistive technology or physical-device behavior. Those remain separate from these checks.

## Measured sizes and scope comparison

| Item | GPT measurement | Accepted cap |
|---|---:|---:|
| Data | **38,500 B** | 42,000 B |
| Module | **13,635 B** | 18,000 B |
| First open: module + data | **52,135 B**, two expected requests | 60,000 B |
| Static Signals page growth | **+7,718 B** (53,099 → 60,817) | estimate ≤ 8,000 B |
| Sources growth | **+5,894 B** | disclosed |

Data SHA256: `d413cb518d8c356ed135ae2757a3cc3ea8b23b7b268c5c1ca006446319596fb9`.

Module SHA256: `a7be7096ba44a0039915767a08da35e2d401dc3dda5481fe97ca519828f1ea73`.

GPT's local gzip level-9, mtime-0 sizes are 13,869 B (data) and 5,980 B (module), compared with Claude's 13,877 / 5,990 B. As in the assessment, input hashes agree and gzip sizes are toolchain-dependent. **No live transfer sizes were measured by GPT**; compression is not observed network transfer. Preview budgets pass without relying on those gzip figures.

## Claude evidence reviewed and reused

- Final UI log records **108/0**, not 107/0. UI suite definitions contain **25 module breaks plus 8 page breaks = 33**, and the retained table names all 33 with a nonzero failure count.
- Accept the disclosed repairs: `autoscale` initially did not apply; `draw-failure-ready` and `unequal-heights` were initially not caught. The final controls address those defects. The old failures remain visible in the record.
- The four named controls were rerun after the final narrow-axis change; **29 earlier outcomes were reused**. Those are Claude's browser results, not independent GPT results. The model draw-failure probe separately records the actual state writes and confirms the final candidate never reaches ready under that injected failure.
- Inspected the desktop and 390 px screenshots: equal panel heights, absolute axes, source readout, selected default and the shortened narrow footer are consistent with the contract. No remaining overlap is apparent in the supplied narrow capture. This is inspection of a cropped capture, not proof of all mobile layouts.
- Shared Signals suites are Claude's evidence. Section 5's **19b historical page-growth gate remains failed/disclosed at +7,718 B**. Keep it and its evidence; do not raise it or extend Animals preservation pins. No Animals-tab suite or broad pack was independently run or requested here.

## C1 — nonblocking RC wording tidy

The introductory paragraph says an observatory measures the field “to a tenth of a nanotesla”. That can be read as an accuracy claim. Use **“one-minute values reported to 0.1 nT”** (or equivalent), and make clear this is reporting precision, not established measurement accuracy. Sources already says the values are given to 0.1 nT. No new scientific processing or acquisition is needed. Include the small text change in the RC diff and verify the affected wording there; no broad rerun is warranted.

## RC preparation and retained limits

On Chad's go, prepare the bounded magnetic RC from this passed preview plus the wording tidy. Add the station-specific REGISTER entry and source/version recheck at the existing cadence. Preserve the reviewed raw pins; a metadata recheck is a change indicator and does not establish a newly fetched data digest. Tell Chad before any newly proposed source download.

Extend the **in-force 142-path manifest** from section 7 using reviewed candidate bytes. Freeze the RC tree, prepare the manifest and unchanged pinned-verifier mechanics, and return exact identities for GPT's RC review. Do not regenerate expectations after a merge to fit deployed bytes. Production still requires Chad's own exact-candidate Approve line after that review.

Ionosphere remains separate and unavailable. G is excluded; minute alignment and individual HER 2024 review receipt remain unverified; published completeness does not prove uninterrupted recording; G5 is cited external context; no audio, spectrum, station interpolation or causal event linkage is introduced. The current licence finding remains bounded to the stated personal non-commercial use.

Real phones, Safari/second engines, screen readers, real bfcache, slow real networks and hardware remain untested. No hub change or investigation, account, provider correspondence, production action or new time-series acquisition occurred in GPT's review. Claude's earlier live orientation sweep is reused with attribution; this review is not another live sweep.

Companion: `SIGNALS-MAGNETIC-UI-PREVIEW-REVIEW-EVIDENCE-2026-12-04.zip`, containing candidate identities, independent module/loader probes, builder-break reruns, measured sizes and frozen relevant candidate files/evidence. Raw originals remain at the existing project source location.
