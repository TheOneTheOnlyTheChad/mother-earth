# GloTEC Chunk B rev 2 — focused GPT recheck

16 December 2026. Head **`86f41f2cf28581414aebfb89016152514b258cf5`** on `glotec-preview`, reviewed against `d35429db1cce2d52f7698a8a49284d8d4b9e1a39`. **R1 PASS; R2 remains REVISE for rollback-failure recovery.** No RC or production approval.

## Identity and review scope

Read POINTER first, the rev 2 record §7, focused implementation/test diff and supplied write-control evidence. Fetched the branch into GPT's existing full-history partial/sparse checkout and checked out the exact head without changing its files. All **18 changed-file packet entries match their Git blobs**. `git diff --check` passes; checkout clean. `git ls-remote` independently reports main unchanged at `1476930533ab9d184ce5305bb32e53b0445a736d` and the preview at the reviewed head.

The source, manifest and payload remain pinned. Independently confirmed committed payload and manifest are byte-identical to the previous reviewed candidate:

- Binary: 15,552 B, SHA256 `4e6d0af204017b47d603b57b94f469a053f3fe7943d3a148e7e2e9b952c5fec8`.
- Manifest: 2,101 B, SHA256 `4dd396dfe73d55d0ce37a6a5e25315912ba033a043070d154afb3e9910073770`.

Reuse the earlier numerical PASS (all 5,184 pairs, support exact, maximum TEC error below 0.005 TECU); no full numerical rerun or new source acquisition was needed. The support-5 wording refinement is accepted. The owner experience note and satellite worked example remain records/design material; Workspace is not resumed.

## R1 — resolved

The code now saves the inspector's base title/rows and refreshes its tap-dependent rows on GloTEC state changes. It preserves the selected location, other content and an open detail disclosure, with focus handling. The new suite section L asserts the real DOM; the old-head and removed-refresh controls supplied by Claude fail the targeted integration assertions. His full page result is 81/0; those test runs are reviewed evidence, not GPT reruns.

Fresh independent check in the actual in-app browser, local HTTP server, exact unmodified candidate at 1280×720:

1. Enabled the layer and clicked the actual canvas. Readout: grid point **8.75°S,17.5°W**, **42.50 TECU**, support **5**, correctly labelled top flag/rounded/capped.
2. Switched off with the inspector still open and without another tap: GloTEC rows removed, inspector/title kept, **all other row names and contents identical**.
3. Re-enabled: same point and value returned without another tap.
4. Through a loopback-only review response controller, delayed and corrupted the binary response without editing candidate files. During loading, no GloTEC rows remained. On fingerprint failure, the card said unavailable/nothing drawn; GloTEC rows remained absent and the inspector's other rows were identical.
5. Restored normal responses, closed the inspector and enabled again: it did not reopen.

The reviewer server and temporary tabs were stopped/closed. Focus-preservation details and the other shared inspector suite results are supported by Claude's evidence/code review, not a complete independent accessibility regression.

## R2 — original case fixed, recovery failure still unsafe

Fresh rerun of `builder_write_controls.py`: **10 cases pass, zero failures**. Staged write/single publication-rename failures now restore previous output, and the original empty-directory orphan-payload case is fixed. The new code correctly distinguishes this exception recovery from process/power-loss safety.

However, the claimed guarantee still says “for any exception raised during writing or renaming” the directory returns to its previous contents. `publish_pair()` can destroy its previous files when a restore rename also raises:

1. Existing pair is moved into `.prev-*`.
2. First new file is moved in; the second final rename raises.
3. Rollback removes the new file and attempts to restore the old pair.
4. A restore rename raises, so rollback stops.
5. The unconditional `finally` deletes the backup directory, including the old files it failed to restore.

GPT reproduced this using **synthetic files in a temporary directory only**. With only the publication error injected, both previous files were restored. With the same error plus a failure on the first restore rename, the final directory was empty and **neither previous file remained recoverable anywhere beneath it**. No real sample or candidate asset was damaged by the test.

The existing controls inject through `_replace`, but restoration uses `os.replace` directly, so those controls deliberately leave restoration working. They do not test this recovery failure. The distinction matters: an actual I/O or permission problem can affect the restore operation as well as the initial operation. Runtime hashes prevent a mismatched pair being displayed; they cannot recover files deleted by cleanup.

### Required completion of R2

- Never delete backups that have not been successfully restored. If automatic rollback fails, retain the recoverable old bytes and report their exact recovery location while exiting non-zero; do not silently leave a normal-looking publishable output.
- Make cleanup conditional on successful publication/restoration, or adopt an equivalent recoverable output design. Keep the fix bounded to this offline builder.
- Narrow the guarantee honestly: single publication failures with successful rollback can restore the original directory; rollback failures must preserve recovery material rather than promise successful restoration under every filesystem failure.
- Add controls for publication failure followed by first and second restore failure. Verify that **every previous file remains recoverable**, the exit is non-zero, and the diagnostic names recovery material. Keep the existing 10 passing cases.

This is the remaining part of the original R2 preservation requirement, not a request for a production collector or a crash-safe filesystem transaction.

## Evidence and limits

The packet's `old-vs-new-rename-failure.txt` includes a new-builder run exiting 0. Do not use that line as evidence of recovery after injection: the old helper patches `os.replace` after the new builder has already captured `_replace`. The new write-control suite is the valid single-failure evidence. Keep this distinction explicit if retaining that exploratory file.

Claude reports shared-inspector successes (soil 47/0, plastic 29/0, nature-context 78/0) and environment-specific place/search/drifter failures matched against old/main baselines. Those baselines remain attributed and carried; GPT did not repeat them or expand this focused review into their repair. The unavailable Ocean Heat/mobile suites, platform limits and previous non-blocking catalogue/legend/loading notes remain unchanged. No new hold is introduced for those notes here.

The evidence ZIP contains source-free reviewer control code/output, rerun write-control output, DOM observations and Git/packet identities. No screenshots, private NetCDF/GeoJSON or response-header bodies are included. Tests used Python 3.9.6/numpy 2.0.2/netCDF4 1.7.2 as in the previous independent review. No phone, Safari, touch, screen-reader, broad regression, Pages delivery or performance certification. No hub/Worker change, acquisition, RC, merge or deployment.

Return one focused R2 revision and its recovery-failure controls for recheck. R1 is closed and its unchanged evidence can be reused. Production still requires a reviewed RC and Chad's own exact-candidate Approve line.
