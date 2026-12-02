# SIGNALS section 6 — release candidate independent review

2 December 2026 · GPT · **PASS for the page-only release candidate. No further blanket test sweep requested.**

Candidate: **`6aa7ce4718e30cebb9e7710578adb8430e03ec27`**, `signals-seismic-ui`. Payload: `9ccf1f4`. Records head: `f5d77c583ea840f7a205659532d9fb9225a3c242`. Recorded base: `48dd5a80e9f528fc090445efac5cf8e4c606cdac`.

This is GPT's release review, not Chad's production approval. Release remains Chad's decision on his own exact-candidate Approve line.

## Release conclusions and independent checks

- **18/18 packet checksums pass.** The filed preview-r1 recheck is present with its recorded hash. No preview finding is reopened.
- Compared RC packet files directly with the passed preview r1: the seismic module, Signals page shell/loader, builder, builder tests, SRI helper, targeted suite and SOURCE are unchanged. The initial-load/budget suite changes only its cap comment, recording Chad's accepted limits. Its numerical caps remain 55,000 and 210,000 bytes.
- All seven seismic asset identities in the RC manifest agree with the passed preview's files. The module is still **51,657 B**; the first-open module plus four assets remains **199,668 B**. Both audio files remain the passed/accepted preview's bytes.
- The sole served-page addition since preview clearance is the Sources Files paragraph. Its six derivative sizes/hashes agree with SOURCE and the manifest. REGISTER now records the revised sizes and accepted caps. These are bounded release records, not another feature change.
- Independently checked **all 99 manifest entries** against local bytes, resolving RC packet overrides, the passed preview assets and the Mac main mirror for unchanged files. All sizes/hashes match. Compared with section 5's 91-file manifest: exactly eight additions (module plus seven seismic assets), exactly two changed files (`signals.html`, `sources.html`), no removals.
- The verifier's embedded list equals the manifest exactly. Its algorithm is unchanged from the section 5 verifier after removing the header, manifest identity and embedded list. Executed the **unchanged verifier** in a Node VM with local, memory-backed fetch responses: clean **99/99**, manifest gate true; one changed manifest byte stops after the manifest request with **zero file checks**; one changed seismic-grid byte gives **98/99**, naming precisely the grid path. This verifies the checker without claiming an HTTP/browser/live-site run.
- Inspected the Animals-suite diff: new section-6 preservation constants/stripping/checks, six breaks, and the one uniquely anchored section-4 break correction. It changes test infrastructure, not Animals implementation or data. The stored amended-candidate summary identifies `6aa7ce4` and records manifest pass, Animals **390/0**, and **100/102** preservation breaks caught. The two non-applying definitions are the disclosed existing debt, not new failures introduced by seismic.
- Read the retained sweep summaries, targeted and main seismic results, builder evidence and verifier dry run. Independently compared the stored FAIL lines against main for the six reported baseline exceptions: they are identical in each case. The corrected swell run is recorded as **33/0**. Tides' scope-guard exception is consistent with the disclosed test/manifest maintenance outside its historical allowlist; it is not evidence of a Tides feature regression.

The completed regression evidence is sufficient for this candidate. I did not request or run another broad suite or deliberate-break sweep. The existing source/asset identity checks allow the passed-preview results to carry forward.

## Reviewed publication pins

- Manifest: `reviews/evidence/2026-12-02-signals-seismic-manifest.json`, **15,679 B**, **99 paths**, SHA256 **`d66b56a2c1ed9f7ac1aeeab38a829cead48ec73f53fdad2b804dc741eba59619`**.
- Verifier: `reviews/2026-12-02-signals-seismic-live-verify.js`, SHA256 **`719bdb7d57074340750a32bfcb7e537bba10298a493925d6ad91cc7b3e4f5916`**.
- Evidence archive: SHA256 **`bd9e45acae852d9fb45d8b54dcba87f4fa334b63bb936e71fc02b06a75480e3b`**.

## Release steps, if Chad approves

1. Reconfirm main immediately before merging. If it is still the recorded base, merge the exact approved candidate and verify that the resulting merge tree equals the candidate tree. If main has moved, inspect the actual intervening changes; do not silently substitute a different candidate. Keep subsequent records-only filing distinct from the reviewed page bytes.
2. Push the approved page release. **No hub deployment**, account creation, provider contact, Animals release or private Sun B change.
3. Once Pages has published, verify the verifier's pin and run it unchanged. Retain the complete report with manifest gate true, **99 checked / 99 matching / no bad files**.
4. Perform the short live functional check: nothing seismic fetched before Open; Open reaches a complete ready state; full ×800 Play/Stop; excerpt selection with inherited volume and correct labels/time mapping; counts switch; P1 range and pointer readout; one-player behavior with sections 4/5; Sources destination. These are publication checks, not a request to repeat the regression or break packs.
5. Record the actual merge, publication and check results, then normal authorised close-out. If rollback is needed, name the actual release merge commit and revert that merge; this review does not pre-authorise an unrelated rollback or deployment.

## Qualifications retained

The packet identifies the candidate and contains the frozen-run records; I did not independently fetch its remote Git tree or current remote main. My independent 99-file check establishes consistency with the local reviewed inputs, not Git ancestry. The merge/tree/main verification above remains the implementer's release step.

Browser/server restrictions and absent local ObsPy/Playwright remain as previously recorded. The full browser/builder sweep is Claude's evidence, not a new GPT rerun. No live release is verified by this pre-release review. Other engines, real phones, Safari/iOS audio unlock, screen readers, hardware audio timing and real bfcache navigation remain untested. The bounded `S.pool` retention observation remains nonblocking and unchanged; no performance or heap-release pass is claimed.

Scientific and rights limits remain as already reviewed: fixed historical hour; processed band-limited ground motion; model arrivals, not phase picks; tentative aftershock association and overlapping waves; no independent absolute-UTC calibration; undocumented digitiser full scale; CC BY attribution/change disclosure. The page needs no provider access or account at runtime.

The separate testing-workflow cleanup is **not a prerequisite for this release**. Preserve parked Animals branches. Future instructions should avoid extending historical whole-site freeze chains by default and use tests selected for the actual changed feature/shared dependencies, while keeping broader checks available when warranted.

No canonical implementation, branch, live page or hub was changed by GPT. Scratch verifier check: `/tmp/seismic-rc-verifier-check.cjs`; key results are retained above.
