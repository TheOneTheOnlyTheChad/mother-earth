# SIGNALS C4 preview — independent review

11 December 2026 · GPT independent reviewer.

**REVISE R1–R3 before RC. Size recommendation: accept a 16,000 B raw module cap; keep the other targets unchanged.** A size decision does not close the implementation findings. No release approval or production action is given.

## Identity and measurements

Remote main remains `74c07b56fbecb54d74a8c0238d0ee8e4ae56898c`. The reviewed `signals-c4-ui` head is `c5785e0c5a57bf2484dc30f2507cc4e4a39d6d3c`. Read the preview record, actual module, parent/page diff, retrieved builder/tests and C4 UI tests, break summary and the supplied phone screenshot.

The actual remote module equals the Mac packet: **15,222 B**, SHA256 `af5402be693ec9e90abfd859a0305e6997dc2a8f35f5b312426724da25445638`. Its loader SHA384 matches. The data is **192,506 B**, SHA256 `9d36bdca110c321a0287ac1f4748a4a4d17f0b16e4818b8e41cec2dddad38d59`. Measured first use is **207,728 B**; parent delta **1,423 B**; page growth **1,871 B**. These match the disclosed measurements.

Recommend **16,000 B uncompressed for the new module**, leaving 778 B at the reviewed bytes. The measured feature is reasonable in size; keep the necessary scientific qualifications and error handling. The first-use ceiling stays 229,000 B, data 215,000 B, parent delta 1,500 B and page growth 3,500 B. Local gzip level 9 gives 6,292 B for the module, an informative local measurement only, not Pages transfer evidence. Measure again after fixes and obtain a new decision if necessary. No cap change is implied until Chad accepts it.

## R1 — units in the explanatory note are wrong

The first About item groups alpha1, alpha2, r1 and r2 together as “in degrees from true North”. Only the two angles have those units. r1 and r2 are dimensionless resultant magnitudes, stored as hundredths and normalized by multiplying by 0.01.

Split that sentence so the angles have the coming-from degree convention and the two coefficients are explicitly dimensionless. Keep the existing scaling explanation. Add a wording assertion that distinguishes the two groups, not merely one that looks for “0.01” somewhere. The table’s printed/scaled columns are otherwise consistent with the intended units.

## R2 — redraw loses principal-checkbox focus

`draw()` replaces the whole view via innerHTML and preserves focus only when the focused ID was `swd-svg`. Toggling the principal checkbox triggers that redraw; its focused DOM node is destroyed and the new checkbox is not focused. This affects the keyboard path even though SVG arrow stepping restores SVG focus correctly.

An isolated execution of the exact draw function with a minimal DOM retirement model demonstrates the distinction: SVG -> SVG, checkbox -> body. This is source/control evidence, not a fresh browser test. The existing focus test covers the SVG, not this checkbox.

Preserve the focused control across redraw where that control still exists. Add a real DOM keyboard check: focus the principal checkbox, toggle with Space, assert the checked state and focus are preserved, then continue tabbing in the expected order. Also exercise parent selection and resize with checkbox focus. Keep details open-state preservation and SVG stepping behavior intact. Prove the new focus check fails on this head.

## R3 — table omits required fields; check its narrow-screen containment

The accepted §5.3 table requires band centre **and width**, source/scaled coefficients, spread, density, **relative density**, and cell state. The built table has no band-width or relative-density columns. A readout elsewhere does not satisfy the promised per-band alternative. Add both fields with units and the defined zero/missing behavior, or return an explicit scope decision rather than silently omitting them.

The supplied 390 px capture shows only the left part of the table, and its new eight-column table has no local horizontal-scroll wrapper in the module. The shared `.sg-tablebox` rule also provides no such wrapper. This is insufficient evidence that a user can read all columns while the chart and page remain contained. GPT did not independently measure browser scrollWidth, so this is not a claimed fresh overflow measurement.

Contain the expanded table in a bounded horizontal-scrolling region (or another complete accessible layout), and test at 390 px and a narrower viewport that every column can be reached without widening/cutting off the whole section. Compare the page against the existing baseline rather than treating older overflow as a new C4 regression. Keep the scientific headline and controls unobscured in the replacement phone capture; the current capture has the sticky header over the title/control area.

Add actual table-content checks for widths/relative densities against independent expected values and missing/zero states. The current UI tests exercise notes and text but do not establish the omitted fields.

## Preserved findings and evidence limits

The inspected code implements the accepted spread formula/scaling, wrapped bars, true source data, zero-r1 and zero-r2 rules, no distribution-shape inference from 81°, relative-density dimming, parent snapshots and scoped pagehide repair. The old parent/page portions are isolated in the supplied diff. No new source download is needed for these revisions.

Claude’s reported builder 36/0, C4 UI 72/1 (size failure), eighteen caught UI controls, six builder controls and shared-suite results remain attributed to him. Inspected the final break summary: its eighteen controls have named behavioral failures with the disclosed cap override. The two builder controls that crash are disclosed failures, not evidence of a controlled builder refusal. The preview should continue distinguishing them. GPT independently ran the builder test file against the retained private inputs in the sparse review folder: **35 passed, 1 failed**. The sole failure is T17b, which invokes git diff against main; this folder is not a Git checkout. It is an environment-limited preservation check, not a source/asset mismatch. The other 35 checks include byte reproducibility and exhaustive raw-value equivalence. No all-green full-suite result is claimed by GPT.

The new data folder is currently omitted by the legacy manifest tool, as disclosed. That is acceptable only as an explicit preview limitation: the RC must add the JSON to the manifest coverage and independently validate it. A comparison mentioning only one added served file is not a complete C4 payload inventory. The expected runtime delta is two additions (module, JSON) and two modifications (signals.js, signals.html), before Sources is added at RC.

No independent browser UI, physical-phone, Safari, VoiceOver, real bfcache or CDN transfer check was performed. Fresh GPT work covers remote file identity, source/test inspection, size/SRI measurements, supplied-image inspection and the exact-function focus control. Prior acquisition/primary-equation evidence is reused. No implementation file was modified.

## Next

File this report and evidence unchanged. Record Chad’s module-cap decision, fix R1–R3 within the accepted scope and budgets, add checks that fail on the old payload, and return preview r1 for focused recheck. Preserve the parent recovery/lifecycle contract and existing test assertions. No RC, merge or deployment yet.
