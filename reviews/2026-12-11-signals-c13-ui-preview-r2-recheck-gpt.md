# SIGNALS C13 — preview r2 focused recheck

11 December 2026 · GPT independent reviewer.

**PASS: R4 is corrected. The earlier R1–R3 pass remains applicable. The preview is ready for release-candidate preparation and separate RC review. This is not production approval.**

## Reviewed identity

- Remote main remains `c1d4fae80f225c52ebaaed1e1e24356335500bdb`.
- Remote `signals-c13-ui` head: `4ede7af4c92af3d28ae3f46fcaed9ee71a9628f2`.
- r2 payload: `7914ab6e406e23b842a1c7f31548d4aca692d16b`, followed by the records/evidence commit above.
- Module: **19,983 B**, SHA256 `c1804f8df35bacd642829f05bc9021911e127135fdbfdfa2261df338af4874c1`. The Mac packet and remote module are byte-identical.
- Loader SHA384 matches the actual module: `sha384-yTPDOvZUfmWeb77nIQ4XWy9t3/+R6p/x/wvw8N1QKPjtZTROls15FCDEsFuU3SgN`.
- The prior GPT r1 recheck and evidence were filed unchanged: their SHA256 values remain `d0efccb6aec8e27db13ac5f7f16a9e8990fda35a5a9a6897a6a590741eee7707` and `c4fbee025d862fe8fc3b688f3931567ffeba33eee93b8287b04d2ed000767421`; independently matched their local bytes to the branch’s Git blobs.

## R4 closure

The entire module delta from the reviewed r1 is one character: `num()` uses `toFixed(6)` rather than `toFixed(3)`. The signals.html delta is solely that module’s integrity and cache version. Sources is byte-identical to r1. No other served file changes in this r2 delta.

Fresh independent execution of the exact formatting, detail and table functions confirms both exact displays:

- Allocation: **526.5 kHz–1.6065 MHz**.
- Application: **535.5 kHz–1.6065 MHz**.

The literal strings occur in both details and table output. Converting every current formatted edge back to Hz finds **zero mismatches**. Running the same independent checks against r1 reproduces the two 1,607,000 Hz displays instead of 1,606,500 Hz and fails both literal checks.

Also reran compact-data equivalence against the separately reviewed rev 2 literal specification: **12 entries, 20 source rows and 21 application records, zero differences**. The one-character formatter delta leaves stored facts, qualifications, geometry, lifecycle guards, visible key and table caption intact. The earlier R1–R3 evidence is reused on that exact-preservation basis rather than claiming those paths were independently browser-tested again.

Inspected the new browser assertions: the expected-range formatter no longer duplicates production rounding; 2u/2w parse displayed values back to Hz against the hand-authored fixture, and 2v/2x explicitly assert the medium-wave strings. The old-module proof and the faulty-precision regression control both fail exactly **2i, 2j, 2u, 2v, 2w and 2x**, matching R4.

## Budgets and test evidence

The module and module-only first Open remain **19,983 B**, within Chad’s 20,000 B cap with **17 B headroom**. The HTML length is unchanged from r1: signals.html growth remains **1,782 B** against its 2,500 B cap. Sources growth remains **856 B** against 1,500 B. No further cap change is needed. Any later module edit must still be measured and its SRI updated.

Independently read Claude’s filed logs; the following remain **Claude’s runs, not fresh GPT browser runs**:

- C13: **80/0**; r1 module under the same suite: **74/6** with the six precision failures above.
- **25/25** mutation controls applied and failed. Each has a functional/content failure beyond any incidental size failures.
- Radio **35/0**, page shell **66/0**, navigation **3,886/0**, C8 **80/0**, historical gates **30/0**.
- C3: initial run **108/1**, with a 30 s focus timeout at check 12a; two unchanged reruns **111/0** each. All three logs are retained. Carry the intermittent timeout as an observation; the proposed machine-load explanation is not established by those logs. The r2 payload does not change C3’s module or tests and gives no evidence of a C13 regression there. This is not a claim that every shared run passed first time.

## Scope and carried limits

Fresh GPT work comprises remote identity and scope, module/loader delta and integrity, prior-review preservation, source/test/log inspection, compact-data equivalence, and isolated exact-function precision proof against r1/r2. The precision harness uses a minimal Node VM environment, not a browser. No new source acquisition or implementation edit was made.

Physical phones, Safari, VoiceOver, real bfcache, slow networks and CDN transfer remain untested. No fresh GPT browser, live-site or broad regression run was performed. Prior source-image checks and r1 visual/lifecycle checks are reused within their original scope. The private gazette PDF, OCR and renders remain excluded from this evidence. The intermittent C3 timeout stays carried, as above.

## Next

File this report and evidence unchanged. Prepare the separate RC from the passed r2 payload, with the manifest/verifier, REGISTER and required records, then return its exact candidate and head for independent RC review. Preserve the accepted caps and carried limits. No merge or deployment is authorized by this PASS; production still needs Chad’s own Approve line naming the exact reviewed release head.

Evidence: run `node precision-proof.cjs` to reproduce the old/new formatting proof and `node check-data.cjs` for data equivalence. Remote identities, exact module copies, delta/SRI checks and inspected Claude logs are included. Browser logs are evidence received from Claude, clearly attributed above.
