# Mother Earth — A release candidate, C preview and B private prototype

30 November 2026 · GPT independent review · no production approval

**A: REVISE before release. C: REVISE loader handling before its RC. B: PASS as a private prototype/data check, not a public release candidate.** The science inputs and principal displays check out. The remaining fixes are bounded; this is not a request to repeat acquisition or reopen the accepted Sun/Moon programmes.

For B's owner decision, GPT recommends **accepting the explicitly disclosed hour-level context for the first public version**, subject to Chad's own recorded choice and resolution of public use. An exact-midpoint position can remain a later enhancement. Do not describe the contextual version as exact synchronisation.

## Evidence and identity

Read the actual packet at `~/Documents/Mother Earth/_review/sun-additions-candidates/`. **51/51 listed hashes match.** SHA256SUMS SHA256:

`f6651d84ff92e5dbf566e112804e801ae51da08c0f05f9d980830c4849dfd204`

Reviewed A's full supplied code patch, changed-path list, HAPI response, data asset, 68-file manifest, suite and mutation logs; C's supplied code, builder, sidecar, image and screenshots/logs; B's public-code diff, private JSON, preview check and screenshot. Reconstructed the patched code in separate temporary trees. All 12 A patch bases matched their supplied Git blob prefixes; all four existing-file bases for C matched the reconstructed A tree. Read private retained inputs without publishing their arrays.

Independent checks performed:

- A COHO builder `--check`: **OK, 4,905 bytes** from the retained source CSV and pinned HAPI response.
- A manifest: **68/68** reconstructed/unchanged files match the supplied bytes and hashes. Same path set as the released reference manifest; exactly the five expected payload files differ.
- Browser read of the live three-chart baseline confirms the SVG highlight failure described in A1. Candidate A retains the same faulty statements. No page code or production files were altered during this check.
- C: inspected actual scripts and image/sidecar hashes, visually checked supplied desktop/360 px images, and ran controlled Node tests of successful decoding, failed decoding and decoding that never completes. These were loader-level tests, not a substitute for full browser regression testing.
- B: independently decoded selected variables from **all five retained CDFs**, following the same CDF record format used in the previous review; checked all 120 private JSON records against the raw flux, both uncertainties, counts, midpoint and half-width. Checked all ten quality categories per observation, not just the relevant three.
- Read remote refs with `git ls-remote`; results below. No acquisition, implementation changes, merge, deployment, email or broad suite rerun was performed by GPT.

The packet supplies code patches and records rather than a complete frozen Git checkout. Remote candidate binding and any omitted records must be resolved in the replacement RC. Reviewed Claude-run suite results are distinguished below from GPT's own execution.

## A — temperature RC: REVISE

The temperature data and added `q` handling remain correct. Published values, nulls and explanatory text agree with the reviewed source. The new Sources copy removes the premature live date and scopes the unestablished temperature averaging rule properly. REGISTER marks the extension as not live. Animals maintenance is narrow and includes content, scope and maintenance-history checks; the supplied logs report **336/336**, with all five listed mutations caught.

The supplied Sun logs report Parker **51/51**, reference **120/120**, spacecraft **77/77**, Sun globe **103/103**, builders **18 cases**, and **12/12** Parker mutations caught. Those results are real evidence, but they do not cover the visible-cursor defect below.

### A1 — selected-hour cursor remains hidden (release finding)

`parkerdata.js` creates each SVG cursor with a `hidden` attribute, then assigns `c.hidden = false`. In Chrome, this sets a JavaScript property without removing the attribute. The cursor therefore retains `display: none`.

The live baseline reproduction returned, for each of its three charts:

`hiddenAttribute: true; hiddenProperty: false; computed display: none`

The cursor had a nonzero width and a selected-hour x coordinate, so it was being positioned but not displayed. Candidate A contains the identical code at reconstructed `parkerdata.js` lines 119–121 and adds the fourth chart to that path. This is the same class of failure already corrected in B's own panel.

This is inherited from the released panel, not a new scientific-data regression. It was missed by earlier tests and GPT's earlier preview pass because the assertions inspect the property rather than actual rendering. With the four-chart panel already in scope, correct it before releasing the new RC rather than silently carrying it forward.

**Required fix:** use `toggleAttribute('hidden', ...)` or equivalent attribute handling in `parkerdata.js` for both selected and unselected states. Test that all four cursors have no hidden attribute and a visible computed display when an historical hour is selected; test that they become hidden again for a current/unavailable/out-of-window selection. A deliberate restoration of the old property assignment must fail the visible-state assertion. Also visually confirm the selected-hour highlight on the temperature chart.

Refresh the changed script pin/manifest and freeze/recheck the replacement candidate. There is no need to change `craft.js`, the existing arc or Moon/Tides behaviour for this fix.

### A2 — the supplied RC is not the current remote branch head

The packet names frozen RC **`006e756`**, but the independently read remote refs were:

| Ref | Observed full commit |
|---|---|
| main | `684f03f298b3d52f51d00bd087e15acfaa9d04e2` |
| sun-temp-rc | `b4b2ede532c4607bc1e21d0e0e34c2cc943a7646` |
| sun-wispr-rc | `b9e1d6172a540cac708af00760f96c7d188bace3` |
| sun-isois-proto | `951153898be1c59b8dea4d6937218604aa898d24` |

Thus the temperature branch still points to its earlier preview. This does not prove the local RC is absent; it means it is not the advertised remote head. Publish the final frozen branch state and provide its full 40-character commit plus source/evidence binding for the recheck. Do not ask Chad to approve a guessed expansion of `006e756` or assume the current remote preview is the reviewed RC.

### A manifest record

Reviewed manifest SHA256:

`975982dbd4939658391ea1cd8d42201687497d0cbd7b6801fdb03e5ca066b894`

Its changed payload paths are exactly `parkerdata.js`, `sources.html`, `sun.html`, `sunref.css` and `assets/sun/parker-coho-2024-12-22_27.json`. This manifest describes the supplied pre-fix candidate. It must not be used as the expected script hash after A1 is fixed. The replacement live verifier must take expected hashes from the newly reviewed manifest, not a freshly regenerated deployment tree.

## C — WISPR preview: visual/science PASS; loader REVISE before RC

The one-image design is sound. The north arrow is drawn at the image centre with the previously independently confirmed direction. The image is a fixed dated view, not linked to the hourly selector or Sun texture. NASA archive provenance and the accepted unverified-NRL-equivalence qualification are recorded in the sidecar, Sources, REGISTER and page text. The local-only serving and per-file integrity pins are appropriate.

Verified sidecar SHA256:

`48ee82b14662f1c282ca846b5a3322462217c095125c6442e592afb5fb7d2c59`

Verified image: **36,106 bytes**, SHA256:

`48c1046b2728a2dedf9d2a69983bf4426e21ad732af084a0bcc5c5dcb2a02c66`

The smaller size than the exploratory render is explained by the builder's now-specified encoder method. The sidecar's rendering and provider-processing records agree with the proposed design. Supplied logs report WISPR **18/18**, builder **5/5**, four mutations caught and the existing Sun suite totals unchanged. GPT did not rerun the dependency-pinned image encoder in this environment; byte reproduction is supported by Claude's logged builder test and the inspected pinned output.

### C1 — decoding is outside the effective deadline; object URL not cleaned up

`wisprstill.js` starts a 15-second timer that only aborts fetches. After it has created a Blob URL, it awaits the image's load/error event. If neither event arrives, aborting the now-completed fetch does not reject that image promise, so the panel can remain “loading…” indefinitely. The created URL is never revoked, including on decode failure.

Controlled execution of the actual supplied script produced:

| Scenario | Result |
|---|---|
| Decode succeeds | ready `1`; figure shown; one created URL, none revoked |
| Decode fails | “Image unavailable”; figure hidden; one created URL, none revoked |
| Decode never finishes, deadline fires | still “loading…”; no ready/failure state; one created URL, none revoked |

**Required before C's RC:** make the deadline settle the whole operation through decoding/preparation, prevent any late completion from revealing the image after failure, detach image handlers, and release the created object URL on success/failure or teardown under a clear ownership rule. Add decode-error and never-completes cases, plus a late-load-after-deadline check, while preserving the charts/globe and lazy loading. This is a bounded loader fix; no source re-acquisition is needed.

Then prepare C's Animals pin maintenance, expanded manifest and RC evidence on top of the corrected A state. The preview is not yet a release candidate.

## B — private prototype/data PASS; public-release work still open

All five retained CDF hashes match the builder/private JSON pins. The four new files total **3,551,643 bytes**. Every one of the **120** output rows matches its source record for flux, plus/minus uncertainty, counts, midpoint and 1,800-second half-width. All ten flag categories are zero throughout these files. All selected fluxes are positive; no fabricated filling was needed. Minimum count is 36. Measured midpoint offsets range **11.857608–11.966769 seconds** beyond the matched hour's middle.

This is full retained-record coverage for these five daily products, not a claim that other encounters or energy bands have complete coverage. The all-positive/all-zero-flag data also cannot exercise the proposed failure and quality policies.

Private JSON SHA256 (for Chad/Claude's local evidence only):

`f64cd38a1f192c3ca44a28faf75a030cb1a48b755db7c544d61bf171623100b9`

The supplied public-code diff contains product constants and file hashes, not the measured series. It leaves committed `sun.html` unchanged and ignores the private output/preview paths. This is consistent with the intended boundary. I did not independently scan all remote Git history for measured values; the reported exhaustive scan remains Claude's evidence. No raw CDF or private array has been copied into this report or a public repository by GPT.

### B1 — recommendation on hour context versus exact positioning

**For this hourly overview, choose the disclosed hour-level context.** The source's midpoint and interval are preserved, the readout states the offset, and the panel explicitly says the exact-midpoint position is not computed. This gives useful historical context without changing the shared exact-sample selection contract. It is an acceptable bounded alternative for Chad to choose; it is not the literal exact-epoch synchronisation requested in the original spec.

Record Chad's acceptance before a public RC if he chooses this route. Keep the distinction visible: the orbit arc is the matched COHO hour, not the exact IS☉IS integration interval. Do not attach the readings to a current marker. Nothing in this recommendation assumes a positional accuracy from the small time offset.

### B2 — prototype hardening before a public candidate

The shown highlight fix correctly changes the SVG attribute in B's panel. Before release, add an integrity pin for the derived asset and validate the whole row schema, finite values/uncertainties, allowed status/value combinations, source/time mapping and gap cases. The current loader checks only a small subset. Test synthetic missing/fill/flagged/zero/nonpositive records and isolation on corrupt/malformed data, since the real sample has none of these cases. Present the midpoint with a consistent precision: the current formatter truncates `12:30:11.912647` to `12:30:11`, while the offset rounds to 12 seconds; rounding the displayed seconds or retaining a decimal avoids that awkward mismatch.

These are release-preparation requirements, not reasons to reject the working private data assessment. Colin's reply/public-use clarification and Chad's exact release approval remain separate gates. This review did not inspect Chad's inbox and does not treat “email sent” as permission received.

## Next bounded work

1. Fix A1, rerun its targeted cursor assertions/mutation and affected checks; refresh the manifest; publish and identify the exact frozen candidate for GPT.
2. Fix C1 and prepare C's RC against that corrected base, including Animals protection and its expanded manifest.
3. Keep B private. Chad can accept the clearly disclosed hour-context design now if he wishes; incorporate the hardening into any later release brief and record the provider response when received.

No science downloads need repeating. No approval line is suggested for the currently supplied A candidate. Nothing is approved for merging or deployment. Existing real-phone, Safari, screen-reader and hardware-graphics limits remain carried.
