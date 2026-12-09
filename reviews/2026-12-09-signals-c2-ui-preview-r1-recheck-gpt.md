# SIGNALS C2 preview r1 — focused GPT recheck

9 December 2026, SAST. **PASS. Preview findings R1–R3 are closed.** Ready for release-candidate preparation on Chad's go. This is a preview recheck, not an RC review or production approval.

Branch `signals-c2-ui`, reviewed head **`f59928dffb8622a021012f95ec64f838c41840c9`**, fix payload **`c46befee1189b891075a8bb505c59562b095d65a`**, preceding preview `3bfa641`. GitHub REST references independently read in the browser confirm this head and unchanged main **`e4e3e7574dbf0aea3fd8a1f90264a06159c49a69`**. The branch-reference browser call stalled unusually long before returning; it did return the exact expected head. No production action occurred.

## Findings closed

- **R1:** each attempt captures its own timeout handle `tm`; its catch and commit clear that handle. Re-running both saved stale schedules against the unchanged revised scripts preserves the newer timer. After either an old abort or an old module error, the newer stalled attempt becomes `failed`/`timeout` and leaves base §2 `ready`. The old code stayed `loading` without a timer.
- **R2:** commit now reveals the prepared hidden groups and panel, with no second draw. In the independent clock-controlled reproduction the pending draw completes at 14,900 ms and is revealed at that time; there is exactly one, pending draw. The companion pending-draw case finishing at 15,100 ms still fails with `timeout`. The previous late visible-redraw symptom is absent.
- **R3:** runtime and builder enforce response lengths **35, 95, 101, 69, 74, 185, 321**. Runtime endpoint checks, together with finite endpoints, require exactly two values in each interval; the builder rejects malformed shapes too. Independent valid/extra-node/missing-node/three-value-halfmax/three-value-positive-span cases behave correctly in **both** schema functions.

The two released §2 call sites now delegating to `redraw()` are behaviorally equivalent to their former inline try/catch. The change is covered by Claude's fresh §2 suite and three nearby fault controls. Scientific data and the accepted loader architecture are not reopened.

## Fresh independent evidence

- **17/17 packet hashes** match.
- **7/7 lifecycle/schema scenarios and controls** have the expected corrected outcomes in the independent Node VM harness. Candidate JavaScript is evaluated unchanged, with a minimal DOM, controlled fetch/script events and a deterministic clock. These are not real-browser rendering or elapsed-device-time measurements.
- **10/10 direct schema cases** pass: five runtime cases plus five builder-schema cases. The builder's actual schema function was extracted with Python AST and evaluated with `math.isfinite` supplying the single numeric dependency. This is not execution of the full numpy/scipy scientific builder.
- Main-module SRI, overlay SRI, band-file length/hash and the unchanged band pin all agree. `signals.html` differs from the earlier preview only in the §2 loader key and SRI.

| Decoded budget | Measured | Cap |
|---|---:|---:|
| §2 module | 18,481 B | 18,500 B |
| Overlay module | 8,989 B | 9,000 B |
| Band data | 8,741 B | 9,000 B |
| Initial §2 open | 44,596 B | 45,000 B |
| First-use increment | 17,730 B | 18,000 B |
| Cumulative through first use | 62,326 B | 63,000 B |
| HTML growth over main | 2,172 B | 3,000 B |

All caps hold. The code margins remain 19 B and 11 B; no cap change is inferred.

## Attributed and reused evidence

Claude's filed fresh results are **C2 85/85**, **23/23 scoped faults caught**, **5/5 builder faults caught**, existing §2 **87/87** and Signals **66/66**. The new browser checks exercise the late old-script error and reveal-without-rebuild schedules. Updating the old `no-prereveal-check` mutation to the local timer name is appropriate; the filed output says it was rerun and caught. GPT inspected the changes and outputs but did not rerun those browser suites.

Sources `smoke-fixes` **114/114** is explicitly reused from the preceding preview, based on the declared unchanged Sources file. Band data/SOURCE/Sources are not recopied in this revision packet; their prior scientific and provenance evidence is reused, with final blob/manifest equality still required at RC. No new source acquisition or scientific recomputation was necessary for this recheck.

The previous verified screenshots remain evidence of the graph layout; no new visual-layout claim is made. The VM's minimal selector stub does not prove actual SVG visibility; Claude's browser check 9b supplies the fresh hidden-group/reveal evidence. GPT made no fresh interactive preview run. The previously recorded local-server bind restriction was not retried. Safari/iPhone, screen readers, real bfcache, real network/device performance, privacy decisions and all other carried limits remain unchanged.

No broad regression or full live verifier run was performed. Production remains S12 (`e8622a2`), under the existing S12 manifest/verifier. Claude's earlier attributed 162/162 live result is retained, not rerun or claimed as this preview's live result.

## Next

File this recheck and evidence unchanged. Chad may give the go to prepare the **C2 RC** from the passed preview: preserve reviewed served bytes, extend the in-force S12 manifest, prepare the pinned verifier and release records, run the selected local and explicit privacy-boundary checks with trusted comparison bases, and return the exact RC head for independent review. No merge, deployment or new acquisition is authorized by this PASS. Production still requires Chad's own exact-candidate `Approve:` line after RC review.

Companion: `SIGNALS-C2-UI-PREVIEW-R1-RECHECK-EVIDENCE-2026-12-09.zip`. Working evidence: `reviewer/2026-12-09-signals-c2-ui-preview-r1-recheck/` in GPT's shared folder.
