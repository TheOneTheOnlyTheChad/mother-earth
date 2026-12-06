# SIGNALS §11 reference-only branch preview — independent GPT review

**PASS for preparing a release candidate, on Chad’s go. No blocking revisions.**

Reviewed 6 December 2026. Code: `signals-radio-ui` at `2e6b7782ec1343087f7ce3bb704b3f8291736262`. Records child: `ced00c57419c51455c6193ea0633cc76f5adc00a`. Assessment base: `0f4d9b551e004381c26c816346d1f05f9bffc21e`. Main observed through Git: `fdf63f675af229d802c5747f4c75aecc8c7d7739`.

This is a preview review, not production approval or a live-site smoke. Claude’s filed browser suites are attributed below; GPT did not rerun them or the broad regression packs. No Pi access, capture, provider enquiry, production action or ionosphere activation occurred.

## 1. Identity, scope and evidence — PASS

- The Mac preview record is byte-identical to the pinned GitHub record: 8,164 B, SHA256 `baa64bd1c06b1033d1295c812350d53d7cfed41521c9d5bd93a9af012d04e0c4`.
- All 27 initially retrieved files matched the exact records-head Git blobs, including code, assessment, tests and evidence. The assessment remains the reviewed rev 3 blob `2ec8c6b8518a4ae8faf028024757e1e5aa580bce`.
- The implementation changes exactly the five declared files. The child adds records/evidence and changes STATUS and the checklist; it changes no served implementation file.
- All **18/18** entries in Claude’s evidence `SHA256SUMS.txt` match. The preview manifest is explicitly not in force. Comparing its contents with the pinned 154-path baseline gives **155 paths: only `signals-radio.js` added, only `signals.html` and `sources.html` changed**. I independently matched every candidate manifest entry to bytes/hash and its candidate Git blob, using the Mac mirror for unchanged files.

## 2. Content and all six diagrams — PASS

1. **F1:** the interrogation/reply directions, unsolicited ADS-B broadcast, onboard GNSS position and receiver/decoder chain are suitable for this reference explanation.
2. **F2:** the four preamble pulses start at 0, 1, 3.5 and 4.5 µs and are 0.5 µs wide. The five DF17 bits are the permitted protocol constant `10001`, with the right early/late pulse positions. The idealised envelope and 120 µs long-frame qualifications remain explicit.
3. **F3:** the DF17 fields have the correct 5/3/24/56/24 proportions and contiguous boundaries; the type code occupies the first five ME bits. DF18 is distinguished, rather than assigned the DF17 capability field. No complete example message or aircraft identifier is presented.
4. **F4:** the sampling grid has 13 instants spanning 12 uniform 5/12 µs intervals across five bits. It does not restart at bit boundaries. It is labelled a readsb default and a simplified shifted-down signal, not a measurement of Chad’s receiver or a drawing of the GHz carrier.
5. **F5:** the carried acceptance point is met. The short accepted/discarded flow is immediately accompanied by the statement that the CRC check is not the decoder’s only check and is not proof of unchanged bits. The known-address repair rule is present; position decoding is conditional on message type, with the pair/reference and further checks stated. The same qualification appears in static text.
6. **F6:** only the two accepted broad bands are drawn. The 1030/1090 markers have the correct positions. Gazette 55046 is cited, the table/footnote upper-limit inconsistency is retained, and neither disputed narrow band is selected. Allocation is distinguished from measurement and transmission permission.

The static DF17, reference-rate and allocation tables, explanatory text and Sources entry preserve the accepted assessment’s limits. Fixed protocol constants are compatible with “no receiver measurements”; no receiver collection is needed to complete this slice.

## 3. Independence and rights route — PASS within the reviewed scope

I inspected all six supplied figure screenshots and the book’s actual Mode S reply and CRC-flow images in the browser, alongside its ADS-B layout/table. The pulse timing and field ordering necessarily describe the same protocol facts. Mother Earth uses its own scale, DF17 prefix, presentation, sampling overlay and decoder branches. Its F5 is materially different from the book’s sender/receiver polynomial-division workflow. I found no copied book figure or close redraw of its distinctive layout in the inspected preview.

The existing original-expression/reference route therefore remains suitable: credit the references, retain the book’s licence identification, and do not introduce copied book figures, text or decoder source into the served feature. This is a review of the actual implementation and the previously accepted rights approach, not a general legal clearance of other uses.

Primary comparison sources:

- Sun, second edition: <https://mode-s.org/1090mhz/content/introduction.html>, especially its Mode S reply figure.
- DF17 schema and transmission rates: <https://mode-s.org/1090mhz/content/ads-b/1-basics.html>.
- CRC explanation and figure: <https://mode-s.org/1090mhz/content/ads-b/8-error-control.html>.
- Previously pinned readsb source and gazette evidence remain in the assessment-review evidence; no new standards or receiver claims are inferred here.

## 4. Loader, budgets and presentation — PASS

| Item | Independently checked | Accepted cap |
|---|---:|---:|
| New module body on first Open | 13,199 B | 14,000 B |
| `signals.html` UTF-8 growth versus the in-force baseline | 6,953 B | 7,000 B |
| Remaining static headroom | 47 B | — |

The committed SHA384 loader pin matches the exact module. The module makes no network calls; it builds six SVGs off-page and commits them together. Both loader and drawing use the same Open start time and 15-second deadline; the module checks the deadline before reveal. Generation retirement prevents pending work being adopted after leaving. Retry and duplicate guards are coherent.

I independently opened the exact files through an isolated localhost preview in the in-app browser. Open displayed six figures with the prescribed captions, titles and roles. The supplied 1,200 px and 375 px screenshots were also inspected: the narrow layout deliberately scrolls within each figure, preserving the drawing width. Text and tables provide the meaning independently of those drawings.

No cap increase is needed. Any RC wording change must remain within the existing cap and refresh affected hashes/SRI and checks.

## 5. Validation attribution and limits

**GPT performed:** Git/blob and record custody checks; evidence checksums; the 155-path offline manifest comparison; byte budgets and SRI; source/screenshot inspection; a local browser Open check; **196/196** offline audit checks, including generated SVG geometry; **13/13** independent Node VM lifecycle probes covering loader timeout, retry, duplicate Open, pre-reveal expiry, page leave, late module arrival and fetch error. Both new JavaScript files also pass Node syntax checks.

The VM uses a minimal DOM and controlled clock; it does not establish browser SRI enforcement, actual network scheduling or bfcache behaviour. It complements the browser inspection and Claude’s suites.

**Claude’s filed results, audited rather than rerun by GPT:** radio 35/35; all 16 deliberate breaks caught; shared Signals 66/66; navigation 3,886/3,886; ionosphere disabled 10/10. The supplied controls have applied mutations and nonzero failures at the relevant checks; the main-page catalogue control fails the changed pin as intended. Source-based expectations are separate from module constants.

No Safari, real phone, assistive-technology, compressed-transfer or real bfcache test is claimed. GPT reviewed the supplied narrow screenshots, rather than running a new 375 px browser suite. The preview’s ionosphere scan omits the private pixel reference, correctly reserved for RC verification. No fresh GPT production smoke is claimed.

## 6. Release-candidate handoff

On Chad’s go, Claude may prepare the RC. Carry the same bounded reference-only scope and caps; add the REGISTER/release records, a candidate-specific manifest and pinned verifier extending the 154-path baseline, and update the inherited manifest note to §11. Verify the final export with the ionosphere private fingerprint/pixel exclusion and disabled checks. Run the focused shared checks applicable to the exact RC and explain any implementation delta from this reviewed head.

Then return that exact RC to GPT before Chad’s own exact-candidate production Approve line. The preview PASS does not authorize a merge or deployment.

Ionosphere remains disabled pending the providers; §12A, G8, the receiver-data extension and the five separate hub observations remain outside this review.
