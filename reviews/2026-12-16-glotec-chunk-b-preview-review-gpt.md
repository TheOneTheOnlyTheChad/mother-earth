# GloTEC Chunk B — independent GPT preview review

16 December 2026. Reviewed `glotec-preview` at **`d35429db1cce2d52f7698a8a49284d8d4b9e1a39`**, from assessment `fd43ea7d31206b71964d3d9a4669beefb91b21f3`. **REVISE R1–R2 before preparing an RC.** The numerical build passes and the rendered feature is useful. The two corrections are bounded to its integration/output behaviour; they do not require new data or a SIGNALS redesign. No production approval is given.

## Identity, scope and independent checks

Read POINTER first, the full preview record, changed-files zip, builder/controls, manifest, `glotec.js`, page integrations and authored test. A clean full-history, single-branch partial/sparse clone is at `glotec-preview-review/checkout` in GPT's reviewer folder; its HEAD is exactly the reviewed commit. Normal `git ls-remote` succeeded for main and the preview branch. Main remains `1476930533ab9d184ce5305bb32e53b0445a736d`. This review made no remote changes.

All **24 packet files match their exact Git blobs**. `git diff --check` passes and the checkout is clean. The changes remain the agreed static preview and records/test integration: no hub code, source acquisition, cron, Worker experiment, replay or anomaly. The SIGNALS ionogram section is independently byte-identical to main's. The raw NOAA sample remains private.

Fresh numerical checks:

- Reran the candidate builder controls against the pinned private NetCDF in an isolated reviewer environment: all **15 invalid-source controls rejected**, positive build passed.
- Independently encoded every frame-72 value from the original NetCDF: **all 5,184 TEC/support pairs produce the committed payload byte-for-byte**. Asset SHA256 `4e6d0af204017b47d603b57b94f469a053f3fe7943d3a148e7e2e9b952c5fec8`; 15,552 B. Support remains exact; maximum TEC error **0.0049991607666 TECU**.
- The manifest's source hash, frame and payload hash match. Its SHA256 is `4dd396dfe73d55d0ce37a6a5e25315912ba033a043070d154afb3e9910073770`. Rebuilding in GPT's environment reproduces every manifest field except the deliberately recorded environment versions (Claude: Python 3.10.12/numpy 2.2.6/netCDF4 1.7.4; GPT: Python 3.9.6/numpy 2.0.2/netCDF4 1.7.2). Thus the payload is reproduced; the full manifest identity is environment-specific, honestly recorded.
- Independently confirmed both class-boundary crossings caused by quantisation: (row 24,col 15) 19.99549675→20.00 and (24,41) 29.99542236→30.00. Colouring by the stored value is internally consistent and disclosed.

Fresh rendered checks in the actual in-app browser, local HTTP server, unmodified checkout:

- Layer starts off, enables to ready, shows the dated TEC and support views, and contributes one active layer. The texture is visibly on the Earth globe. Date, model classification, bin interpretation and current-day/night distinction are present.
- A real globe click produced the grid point **8.75°S,47.5°W**, **35.53 TECU**, support **0**. Independent NetCDF value **35.52644348 TECU**, same support. The DOM readout's model time, source, derived-bin bounds and processing text are present. The 4° containing-cell context differs from the finer TEC bin and remains separate.
- Tested desktop 1280×720 and desktop-browser viewport 390×844, including the mobile Key control; restored the viewport afterwards. These are browser viewport checks, not a real-phone/touch/Safari/accessibility certification.
- Switching off removes the visible overlay and Key contribution, but fails to clear the already-open DOM readout: R1 below.

Claude's 69 page checks, eleven UI deliberate breaks, regression suites and timing measurements are reviewed supplied evidence, **not independently rerun** here. The two unavailable suites (`oceanheat-ui`, `mobile-pass`) and all reported platform limits stay carried. GPT's own tests add the real DOM interaction and write-failure control described below.

## R1 — open inspector retains GloTEC values after switch-off

Relevant locations: `glotec.js` `setOn`/`fail`/`paint`; `index.html` `fillInspector` around lines 831–842; page test F1 around line 190.

Reproduction on the exact candidate:

1. Enable GloTEC and click the globe to open its readout.
2. Leave the inspector open and switch GloTEC off using its normal card switch.
3. The switch becomes `aria-checked=false`, card says off, globe overlay disappears and Key says no layers. **The inspector still displays Estimated vertical TEC 35.53, support, model time and the other GloTEC rows with no off-state qualification.**

The candidate test's “no rows” assertion calls `ME.glotec.rowsAt()` and checks its return value. It does not inspect the already-rendered inspector. `paintKeyExternal` refreshes the Key but does not rebuild/clear the inspector, so the state API test misses the integration bug.

Required correction: refresh/remove this feature's rows in an open inspector when its availability changes, preserving the other layers' rows, selected location and focus. Apply the same unavailable-state handling to loading/failure transitions so obsolete ready-state values cannot remain represented as active. An explicit last-inspected/off presentation would require its own clear contract; the current preview promises removal/no rows.

Add a real DOM test that opens a tap readout, toggles off **without another tap**, and verifies the GloTEC rows disappear or become the agreed explicit unavailable/off state. Also check re-enable and the relevant failure transition. Prove the regression check fails against this candidate; do not satisfy it merely by checking the accessor again.

## R2 — paired builder output is not all-or-nothing on write failure

Relevant location: `phase1/glotec/build_glotec_frame.py` lines 140–153; preview file-role/atomicity claim and builder docstring.

Validation failures correctly occur before output writes. However, two sequential `os.replace` calls are not an atomic publication of a pair. GPT injected an OSError on the second final rename in an isolated empty scratch output directory. `build()` raised, but **`glotec-20261215T1205Z.bin` remained as a final file without its manifest**. The `finally` block cleans temporary paths only. With existing output, this pattern can leave a new payload beside an older manifest.

The runtime's pinned hashes prevent such a mismatched pair from being shown as valid, which limits the risk; the builder/publication claim is nevertheless stronger than the behaviour.

Correct the all-or-nothing publication behaviour (for example, staging/committing a complete output set with recovery), or explicitly narrow the guarantee to validation failures and ensure a failed/incomplete build cannot be accepted as a publishable pair. Preserve a pre-existing valid output pair on a failed replacement. Include a controlled failed-write/rename case that checks the final output directory and the build exit result; keep this test separate from the existing invalid-source controls. Update the record to describe the tested guarantee precisely.

## Accepted decisions and non-blocking notes

- **0.01 TECU readout:** accept the disclosed change from 0.1. It avoids the demonstrated double-rounding ambiguity and matches the stored representation. Keep the rounding/quantisation label; displayed decimals do not establish scientific accuracy.
- **Scale/classes:** fixed 10-TECU classes, explicit ≥70 class and classification by stored value are reasonable for this pinned frame. The bin boundaries, zero treatment and two threshold crossings are recorded. No per-frame rescaling is introduced.
- **Support:** count-summary definition, zero-versus-unknown distinction and model/background explanation are sound. Prefer “5 — top flag, rounded/capped” or another equally precise label to “5 or more”: the unrounded mean can be 4.1 and still round to flag 5. The existing rounded/capped definition limits the ambiguity; this is a wording improvement, not a new assessment hold.
- **Cost:** 17,653 data B in two requests, 19,196 B eager module and the declared page growth are within the proposed RC budgets. Keep initial module cost separate from switch-on data cost. The budgets are engineering proposals for Chad; local timing is not Pages/phone performance. There is no decompression dependency or new ongoing collector cost in this preview.
- **Own-feature discoverability:** the §9 catalogue still describes only the magnetic record and ionogram. Add a route to the new GloTEC explanation within that existing subject when preparing the feature for release; a direct anchor to its Earth card could help without auto-enabling it. This is not a request to redesign SIGNALS in this candidate.
- **Legend:** the default desktop support legend measured about 308×300 px and covers a substantial part of the globe; TEC's legend is also large and duplicates the card. A compact key with detail on demand would improve the current feature. The 390 px layout has an explicit Key toggle. Carry the broader experience work separately; do not make this feature depend on a whole-site redesign.
- **Loading:** the current loader has no explicit fetch abort, body limit or application deadline. The generation guard prevents late drawing after switch-off, but does not cancel its requests. Consider a bounded loading/failure contract before RC, especially for slow/hung requests; no slow-network reliability claim is supported here.

## Limits, next return and evidence

No fresh NOAA numerical download, Worker test, deployment, production settings change or live served-manifest sweep. Existing unrelated hub responses appeared during the local Earth page smoke; this is not a review of their scientific content or health. No real phone, touch, Safari, Firefox, VoiceOver, complete keyboard pass, memory or network/performance benchmark. The private C1 preview is not activated. No raw private source is included in the reviewer evidence ZIP.

Return a focused revision for R1–R2 with the new integration/write-failure evidence and exact candidate head. Reuse unchanged numerical and supplied test evidence; run the tests appropriate to the fixes and touched shared inspector path. Do not generate an RC or deploy from this reviewed head.

The confirmed SIGNALS experience direction and satellite worked example are separate GPT files. Their filing and discussion do not authorise Workspace resumption or changes to this candidate's scientific scope. Production remains subject to a reviewed RC and Chad's own exact-candidate Approve line.
