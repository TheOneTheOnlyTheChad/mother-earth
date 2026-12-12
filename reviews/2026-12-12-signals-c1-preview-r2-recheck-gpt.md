# SIGNALS C1 — private preview rev 2 focused recheck

12 December 2026 · GPT independent reviewer

**PASS for the protected private preview** at **`504a4ded598f5e955589fada755c160e6771e060`**, branch `signals-c1-build`. R1–R5 are addressed. I support retaining the lossless v1 images and accepting the revised measured caps below. This PASS is not approval to merge into main, publish the images or activate C1 publicly.

Remote main independently remains `dc14c9b0297a93db4e74a92027b59f41c82ad618`; the remote candidate equals the reviewed head. I fetched the candidate into the isolated reviewer checkout, inspected the complete diff from `c2c81add199b7145e68d75784aaa5eb2dd499631` and confirmed the tree is clean. Syntax and diff-whitespace checks pass. The previous REVISE review/evidence are filed unchanged in the candidate.

## R1–R5

| Finding | Recheck and result |
|---|---|
| **R1 bounded decode** | PASS. The module serializes decode calls through one outstanding promise and drops superseded waiters by token. In my repeated held-completion probe, five rapid further selections now start only **one** held decode, with the outstanding resource counted as **1**, rather than six calls and a misleading zero. Releasing it allows only the latest queued window to decode and show; all simulated bitmaps close, and retirement returns idle. The targeted browser source/logs additionally cover retirement, held timeout and reopening. |
| **R2 deadline after preparation** | PASS. The late/ownership/visibility checks now follow canvas preparation and precede the display commit. My 21-second drawImage clock-jump probe now reaches **failed with no image**, rather than showing it. Prior hash/decode deadline controls remain. |
| **R3 late module after section leave** | PASS. The loader captures the address at the actual press and passes it through the late callback. Current section state is checked at open, frame start and commit. My module-initialization probe with press address #solar but current address #radio now stays **pending, with zero index/frame requests and no image**. An explicit new press while the address still names another section is treated as presence, as newly documented; that positive control loads. This supports scrolling to the actual button without requiring the URL hash to change first. |
| **R4 withheld schema branch** | PASS. The actual validator now accepts a withheld record with reason/header/counts and no path/bytes/hash, while shown/degraded records still require asset identity. My previously failing valid-withheld probe passes. The browser test source and logs cover the no-request/table behavior and malformed combinations. No currently accepted image is withheld. |
| **R5 retry budget** | PASS. One allowance is shared between index and first frame. My two-stage network-failure probe now issues **index, index, frame**, then fails with **one retry**, rather than succeeding after four requests/two retries. A new frame attempt gets its own allowance. The targeted test source/logs cover explicit Try again and refusal to retry integrity/decode failures. |

The independent lifecycle probes run the candidate module in a small deterministic Node VM/DOM harness. They demonstrate state/control flow; they are not native browser memory/performance measurements. The revised browser suite is Claude's run, supported by the supplied logs. Its held-decode wrapper delays native invocation while counting outstanding operations; my probe holds completion after creating the simulated resource. Together with the serialization code these cover the previous unbounded-work failure. Neither establishes a browser-wide memory ceiling.

## Tests, logs and Worker

All packet checksum entries match. All **20 logs** name the exact candidate and carry their exit codes: six clean runs exit 0; fourteen applied negative controls exit 1. The provided records show SUVI 78/0, Worker 18/0, builder fixtures 17/0, solar 76/0, solar IDs 29/0 and Signals page 66/0. I reviewed the revised targeted browser tests and fault mutations; I did not rerun the full browser/Python suites on this host.

I independently ran the revised repository Worker suite: **18 passed, 0 failed**. I also repeated my generated-key/mocked-storage authorization probes: fifteen authorization/routing checks pass, and the root 302 now carries **private, no-store**. No production token or cookie was extracted. The Worker diff only changes that redirect response; the existing RS256/issuer/audience/expiry checks remain. Its file SHA256 is `6373a2b9d255c3cd2bb5d014b48e7c9ff04040497ac6c977fab78d10d8787c2c`.

**Small record correction, not a blocker:** more than two negative-control logs have fewer than 78 counted assertions. The actual totals are nearest-window 74, no-hash 77, no-late-check 77, retry-per-request 73 and withheld-strict 74. A thrown test stops its remaining assertions, as explained in the packet; every control is applied and exits 1. Correct the “two lower totals” shorthand when filing. This does not change the code or the PASS.

## Private assets and payload caps

Fresh checks: the index remains **25,569 B**, SHA256 `69073b8a1cbafed1b853c5c467b1b29f1ae8a0e7f6d57ea77dfa1aabb103da9c`; all **60** private frame sizes/hashes still match it. Both module SRI values match the HTML. The builder is unchanged. My previous full 60-frame native WebP-to-v1-PNG equality check (24,576,000 pixels, zero differences) is reused against these unchanged asset identities; no new encoding or brightness review is needed.

| Item | Fresh measured | Supported cap |
|---|---:|---:|
| Parent bridge delta | 671 B | 700 B |
| SUVI module | 15,640 B | 16,000 B |
| Index | 25,569 B | 26,000 B |
| Largest lossless frame | 64,654 B | 65,000 B |
| Worst-case first image | 105,863 B, 3 requests | 106,000 B, 3 requests |
| All frames stored | 3,840,846 B | 3,900,000 B |

The default 10:04 opening is 102,615 B. The worst-case cap above includes the largest frame and is measured in uncompressed file bytes; transfer compression does not replace it. There is only 137 B of headroom in that aggregate cap, so later code/index changes must be measured against the sum, not just each component cap. The XRS first-open is **41,917 B in two requests**, within its unchanged 50,000 B cap; its module remains under 30,000 B. Page growth is reported at 2,969 B, still under 3,000 B.

## Fresh signed-in smoke and carried privacy evidence

In a fresh tab using Chad's existing signed-in Chrome session, I opened the parent and image panel, saw the initial 10:04–10:08 image and exposure caption, used End to select 11:59, and confirmed the final **11:56–12:00** image, exposure interval and labelled time offset. No new sign-in or Access-setting change was needed. This is a bounded desktop smoke, not a fresh all-sixty browser walk or device audit.

The separate signed-out frame/index login checks from the previous review are carried. Claude records fresh signed-out checks, exact served-file hash checks at this candidate and Worker version 89de899b. I did not independently re-read live Cloudflare policy/R2 settings, deployed Worker text or COMMIT variables, or repeat an all-sixty authenticated walk. No content was deployed or settings modified by GPT.

## Approval scope

Chad may approve **accepting this exact candidate as the protected private C1 preview**, retaining display v1 and accepting the caps above. Filing this review unchanged and recording that private acceptance are appropriate. Keep the preview protected and keep its derived images/index out of the public repository and public Pages deployment.

**Public activation remains gated:** D4 response/usable source-use disposition, the separate byte-identity check at or after **18 December 2026**, final public-release review and Chad's exact public-candidate Approve line. This private approval must not authorize a merge to main, public hosting, Access removal, a new download or another email. No such action was performed here. All other SIGNALS scope/owner decisions and the parked Unified Workspace remain unchanged.

The accompanying public-safe evidence contains candidate code, the supplied packet/logs, independent probe code/results and identities. It contains no private images, raw FITS, full private image index, pixel arrays, authentication material or correspondence.
