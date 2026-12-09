# SIGNALS S12 preview — independent GPT focused review

9 December 2026 · operational times SAST.

**PASS at preview head `6eb6ddd5aec3456f85e85273999a5f7ddccaec4c`, served change commit `08e31434c455f2ab6ecd24ae5fa3fd345e7c817d`.** The hash wrapper, heading break opportunity and test run-lane guard are accepted. No blocking finding. This is a preview verdict, not production approval.

## Identity and scope

Authoritative Git trees and commits were checked against main `fb19437034c95d87f9c89e08ddf9d04e16716be2`, which remained the remote main during this review. The Mac packet passes **21/21** checksums. Its supplied implementation, assessment and preview record match the head's Git blobs; the supplied committed evidence matches its Git blobs too. GPT's assessment review and evidence are filed unchanged.

Exactly **one of the 162 in-force served paths changes: sources.html**, 242,292 to 242,310 bytes (+18), SHA-256 `4f83ff48d34473b5d1fa7d5ad3359d8dc83367dfe3a74016e2a421f8de7c8321`. There are no served additions or removals. Index/Bare Earth, CSS, other pages, modules and assets remain unchanged. Outside records, the supporting changes are the ionosphere payload and smoke suite.

## Hash markup and heading break

GPT independently verified that reversing only `<code>`, `</code>` around the exact ionosphere PNG hash and `<wbr>` after the heading's `Grahamstown/` restores the **entire base Sources file byte for byte**. The payload's `sources_html` has exactly the same edits and occurs verbatim in the page. Every other payload key is unchanged. This is stronger than a general stripped-text comparison: acknowledgement, source links, image pins, scientific wording and the rest of the page are untouched.

The `<wbr>` is accepted. It provides a natural break between the paired place names without replacing either name or adding a literal space/hyphen. It preserves the heading anchor and textContent. The hash remains one unchanged 64-character string, with the existing CSS allowing visual wrapping.

GPT independently inspected a local fixture using the reviewed page, its unchanged authoritative CSS/app blobs, and the Google Fonts stylesheet omitted to force fallback fonts. Results:

| Case | Viewport/client width | Document scrollWidth |
|---|---:|---:|
| Preview | 360 | 360 |
| Preview | 390 | 390 |
| Preview | 430 | 430 |
| Preview | 1200 | 1200 |
| Hash wrapper removed | 390 | 646 |
| Heading wbr removed | 390 | 442 |
| Both fixes removed | 390 | 646 |

Each independent fault affects the intended element: removing code markup expands the hash paragraph; removing wbr expands the heading while the hash paragraph still fits. The heading control differs numerically from Claude's container (442 versus 464), as expected with a different fallback font environment; both overflow. Viewport restored, temporary tab closed and local server stopped.

Claude's real-font lane is reviewed and reused, not independently rerun: it loads the Barlow Condensed and IBM Plex Mono families from @fontsource, checks loaded faces and text ranges, and records fit at 360/390/430/1200. Its older 320 px overflow in other entries remains carried; this preview does not claim a 320 px fix or real Safari/iPhone validation.

## Run-lane guard

The guard reads the actual served index before launching Chromium. It requires one matching declaration and all four required core layers; bare, missing, duplicate or incomplete declarations fail clearly, as do an HTTP error and a rejected fetch. The diagnostic names `python3 phase1/serve-core-on.py` and reports the summary. The disk index remains Bare Earth. Guard rejection still follows the 19 pure formatter/place assertions, which do not require a browser.

GPT extracted the submitted guard unchanged and independently ran **10/10 native Node probes**: adapter, bare, missing declaration, duplicate declaration, one missing core layer, reordered core layers, an extra layer, HTTP 404, rejected fetch and the deliberate off switch. Accepted/rejected results and rejection diagnostics match the required behavior. This verifies the guard logic with controlled fetch responses, rather than rerunning the complete browser suite.

Strictness is adequate for the diagnosed local-server mistake. Layer order and additional enabled layers are accepted intentionally by the membership test; this is a prerequisite check, not proof of a particular server executable or a general JavaScript parser/security boundary. The comment saying it refuses “any other server” is broader than its actual contract; describe it as refusing a served startup state without the four core layers in future documentation. No implementation change is needed for this wording point.

## Controls and reused evidence

The submitted faults target the exact ionosphere hash/heading, not the first unrelated hash on the page. Each isolated edit must apply; the combined pre-fix edit also verifies both are gone. Together with the independent markup reversal and layout observations, they establish the intended regressions rather than an unrelated failing assertion.

Claude's submitted runs are reused and attributed:

- Right server, clean: **114 passed, 0 failed**; existing checks preserved, plus guard 0.
- Plain server: guard stops browser work, **19 passed, 1 failed** with the required instruction. Defeating it restores the old ten assertion failures and one logged harness timeout.
- Each of bare-hash, no-wbr and pre-fix: **108 passed, 6 failed**, specifically narrow Sources overflow/text checks at 360/390/430.
- Builder round-trip: disable with each version's corresponding payload restores identical base pages; enable with the new payload reproduces the six activated outputs; the old payload reproduces the old Sources page.
- Local private-boundary checks pass against fb19437 and 48ac68e. Activation suites retain only the disclosed historical 0g/0k failures: local 54/2, final-head public 53/2. These remain failures, not a clean suite claim.

No independent full smoke, builder, private-input scan, broad regression, full 162-file integrity run or production smoke was performed by GPT for this preview. The scope/text checks and independent guard/layout probes above are the added GPT evidence; unchanged and Claude-run evidence is attributed.

## Next boundary

The reviewed served bytes can proceed to RC preparation on Chad's go. Keep them unchanged. Extend the in-force F1 manifest `30138af2…e2b8` to 162 paths with **one changed path**, generate its pinned verifier, run local integrity with relevant negative controls and the final private scan at the exact RC head. Return that RC for final review; no merge/deploy until Chad's own exact approval.

Keep later test debt, the old 320 px findings, privacy decisions, branch cleanup and device/accessibility/network limits carried. C2 and the handover remain held.
