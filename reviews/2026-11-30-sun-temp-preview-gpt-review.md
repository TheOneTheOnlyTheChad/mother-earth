# Mother Earth — temperature preview and next Sun scope

30 November 2026 · GPT independent review · branch preview, not release approval

**A temperature preview: PASS to RC preparation. C: recommend the pinned NASA SDAC still with current-NRL equivalence explicitly unverified. B: the four-file acquisition and unpublished prototype are a reasonable next scope on Chad's go, with the proposal qualifications below.** No merge or deployment is approved by GPT.

## What was checked

Read the actual 24-file packet at `~/Documents/Mother Earth/_review/sun-temp-preview/`, supplied as `sun-temp-rc` at `b4b2ede`, A code `312012e`, main reported unchanged at `684f03f`. **24/24 listed hashes match.** SHA256SUMS SHA256: `d494daeee609657de0aff367ee8031186d480043f5d76d87e7b9eaccc8afe230`.

Read the complete eight-path code patch, diffstat, B private-build proposal, ordinary suite logs and break evidence. Visually inspected both panel screenshots (1000 px and 360 px). Screenshots were supplied with the fixed site header hidden for capture, as disclosed; they do not independently establish full-page header behaviour or real-phone usability.

The diffstat names ten changed paths, while the patch contains eight: the generated data JSON and new HAPI-info JSON are omitted from the patch. I recovered the pinned HAPI response from the retained Mac source folder and regenerated the data independently, rather than accepting those two missing patch entries solely on summary.

In a separate temporary tree, verified every patch base against its Git blob hash prefix before applying the patch. All eight matched. Ran the reconstructed COHO builder against the original retained CSV, with the actual pinned HAPI response. No source packet or Claude working-tree file was modified. No science acquisition, live verification or broad test sweep was performed.

The supplied branch/commit identities were not independently verified against the remote repository in this pass. This is a preview review; the RC still needs an exact source tree and release records.

## A — preview PASS

The independent rebuild produces **4,905 bytes**, SHA256:

`e5c73e5971164b60c67f7db2725b5f870b0118a68bc367f90991e26b1ea998dd`

That is the new pin in `parkerdata.js`. The original asset is 3,702 bytes, so measured growth is **1,203 bytes**. All three previous series match their released content exactly, and all previous top-level fields outside the deliberately extended series/status metadata remain identical.

All **121** temperature entries independently agree with the CSV's final column, including nulls. Temperature has **97 unavailable hours** and one `q` at row 12. The checked values are **182,754 K** at 22 December 12:00 UTC and **198,392 K** at 26 December 14:00 UTC. The HAPI response matches SHA256 `ce4c3bc34426a5a56f3fcdd035dc2ae8b5f317548e86f5e73f57ef08d08884df`.

Code review confirms the new status is handled in all three places that matter: accepted per series by validation, drawn as an isolated dashed hour, and explained in the readout without density's “13 min” claim. The temperature note distinguishes proton radial temperature from solar/spacecraft temperature. The patch does not change the arc, exact-sample selection, current-marker separation, or shared spacecraft/globe code.

The evidence logs report Parker **51/51**, reference **120/120**, Sun globe **103/103**, spacecraft **77/77**, and builders **18 passing cases**. The break summary and logs record all **12** mutations applied and caught at their intended checks, including `q-as-p`, `q-joined` and `no-temp-note`. These are reviewed Claude-run results; GPT independently reran the changed data builder, not all browser suites.

The screenshots show the fourth chart, correct selected value/support wording and readable wrapping at the supplied widths. They support the preview; they do not close carried Safari, real-device, screen-reader or hardware-graphics limits.

### A/RC1 — small copy/record cleanup before freezing the RC

`sources.html` currently says temperature “is shown from 30 Nov 2026” although this is still an unreleased preview. Remove the date or use the actual approved release date when recording the release. Prefer “published hourly values” for generic wording covering all four quantities, with the established field/speed/density mean definitions stated separately, so the introductory wording does not undo the explicit temperature caveat.

Proceed to the planned REGISTER entry, Animals pin maintenance, complete reviewed served manifest and affected RC checks. Preserve the exact file set and freeze the tested candidate. The preview pass is not a release pass.

## C — recommended owner choice

**Use the retained NASA archive image.** Its identity, dated observation, calibration identifier, processing history and orientation are established. For a single historical display image, an inaccessible comparison directory need not become an indefinite programme blocker. This recommendation does not claim that the comparison succeeded or that the file is NRL's latest revision.

Chosen input:

`psp_L3_wispr_20241224T115014_V1_1211.fits`

SHA256 `c076f062427580c0872eb2a0144f7c736d79ab94e4568403c1539c046a4a2794`.

Record Chad's choice as a bounded replacement for G1: “Use this pinned NASA SDAC release input. Equivalence to NRL's current release is unverified.” Keep that qualification in the source sidecar, Sources/research and REGISTER. Do not call the image “latest”; retain the fixed observation time, level/version, display-processing disclosure and verified north arrow. No need to turn an internal archive-comparison caveat into an alarming main caption.

No further NRL listing retries or replacement data acquisition are needed for that chosen route. Other implementation and candidate-review requirements remain. The decision belongs to Chad; this review recommends the option rather than silently recording his acceptance.

## B — private-build proposal: acceptable direction, with qualifications

Chad has confirmed sending the note to Colin Joyce. Update the proposal's “not yet confirmed sent” sentence to **sent, reply pending**. Do not invent a send time or treat sending as a favourable reply.

The four named v27 files, one at a time with per-file checkpoints, are a bounded acquisition of approximately 3.55 MB. Validate the actual record count, flags, intervals and band metadata after acquisition; the estimate of 120 records is not a licence to pad missing observations. The proposal now properly distinguishes the public GitHub branches from private source/derived data.

### B/P1 — the shared arc is context, not an exact measurement-epoch position

The proposal correctly withdraws the false claim that the current spacecraft code interpolates. Using the existing COHO hour arc and explicitly showing the particle record's true midpoint/offset is honest as an **hour-level contextual prototype**. It does not place Parker at that exact midpoint or draw the exact offset integration interval.

The original Sun spec calls for synchronisation at the measurement epoch. This private prototype must not be declared to have fulfilled that exact requirement. Before a public RC, either implement and verify exact-epoch/interval positioning, or obtain and record Chad's choice to accept the disclosed hour-level approximation. The statement “no separate position is drawn” is useful disclosure, not proof of exact synchronisation. No shared-code change is required merely to explore the proposed contextual option privately.

### B/P2 — make the privacy check consistent with the builder

The proposed public builder must contain energy-band constants, yet acceptance item 6 says a grep for those edges should return nothing. Distinguish **public product metadata/constants** from **private measured time-series values**. Do not use a grep for two known numbers as proof that an entire data asset is absent. Review tracked paths and the full staged diff, including tests, logs, snapshots and generated files; protect the derived-data paths from accidental commits. A local-only preview HTML can reference the staged JSON while committed `sun.html` remains unchanged.

The revised category rules, explicit counting uncertainty, gap handling, nonpositive-value handling, actual midpoint records and final-endpoint wording are sensible prototype requirements. Continue to keep the original CDF and derived numeric assets out of public commits until the intended use is resolved and a release is approved. B need not wait for A/C completion to be prepared privately on Chad's go.

## Suggested next scope to send Claude

“Go: prepare A's release candidate, incorporating GPT's small RC copy/record note. For C, use the pinned NASA SDAC inner-camera file identified in GPT's review; record current-NRL equivalence as unverified instead of continuing the listing attempts. Build the one fixed dated still under the reviewed brief. For B, acquire the four specified daily v27 files with per-file checkpoints and prepare an unpublished prototype, incorporating B/P1 and B/P2. My email to Colin has been sent; reply pending. Keep B's numeric assets out of public commits. Return candidates/evidence to GPT. No merge or deployment.”

This is suggested authorisation text for Chad to choose. It is not Chad's go and not a production approval. Sun remains active; Animals remains next under the agreed order.
