# Signals ionosphere activation + overview — final RC review, 8 December 2026

**Verdict: PASS for RC head `aed762711d8ca2c654236139d75e94334600ab70` on `signals-iono-activate`. Ready for Chad's exact-head production approval. No further served-code revision or preview cycle is required. This review is not approval or deployment.**

## Exact release identity

- **Actual head to merge:** `aed762711d8ca2c654236139d75e94334600ab70`.
- **Manifest payload candidate:** `35bf378ab8e82b2e58321dc117d0a8d14fbe2989`.
- **Passed integrated preview:** `6fe0cb154fe13c76ea505a5a3ae726912b7bd142`.
- **Base main:** `48ac68e457e1edbbaef3351c041200c411f40ee5`.

Independently checked remote refs and commit ancestry: RC head's sole parent is the payload candidate; its sole parent is the passed preview. Keep the head frozen for approval. File this final review unchanged in release close-out, or return a changed exact head if filing it beforehand advances the branch. Do not substitute a later head under this approval wording.

Suggested line for Chad to issue himself if he approves:

> Approve: merge and deploy RC head `aed762711d8ca2c654236139d75e94334600ab70` on `signals-iono-activate`, with manifest payload `35bf378ab8e82b2e58321dc117d0a8d14fbe2989`, enabling the single permitted GR13L ionogram and the 67-mark overview. Run the reviewed live verification and focused smoke. No hub changes.

Immediately before merging, confirm main and branch still match the reviewed identities. The merge tree must equal this RC head's tree. Record the payload, approved head, resulting merge, actual Pages deployment and later records commits distinctly; verify their intended ancestry/tree/served-byte relationships rather than requiring every SHA string to be identical.

## Independent checks

- **Packet 13/13** checksums match. **Nine committed packet inputs** match their RC Git blobs. The three final-head privacy logs are intentionally external evidence, not claimed to be inside that same head.
- Exact RC snapshot: **3,515 tracked files**, all matched to the remote recursive Git tree (nine packet files, 3,501 reused verified-preview files and five missing committed files fetched at the frozen RC revision). No truncated tree.
- Against the passed preview: **14 changed paths, no removals**, confined to REGISTER, STATUS/checklist, the one cap constant, manifest generator and review/release evidence. **No served path changes.** All 162 served paths are byte-identical to the passed preview and match the new manifest.
- Filed GPT recheck and evidence are byte-identical to the retained originals: review SHA `5fc1a0d8da668328480d1761231c3df2156f653b8baf86ed45a617739e457698`; ZIP SHA `f3d08af97fd863e4fa1dec307f7d646defb764a74a58060a441205a9f25c113b`.
- The only overview-test change is the **accepted growth cap 16,000 → 16,500 B and its explanatory comment**. All other assertions are unchanged. The activation builder and activation suite are unchanged from the passed preview.
- REGISTER adds the one-image permission, exact acknowledgement, original LGDC link, separate overlay/autoscaled conditions, source and image pins, Kp attribution and limits; it records no broader permission. The dated overview update records its 42 rows/67 marks and accepted sizes. The preceding original overview bullets remain historical, superseded by the dated update.
- Manifest generator actually includes the ionosphere folder. Its independent `--check` returns **equal: 162 paths; added 3, changed 3, removed 0**. The stale console folder-list wording is cosmetic and does not change coverage.

## Manifest and verifier — pass

| Item | Bytes | SHA-256 |
|---|---:|---|
| RC manifest | 27,013 | `756b72ab766634a7f06d01b99b016494e6715e984c54efe570ec8d80c615a965` |
| Pinned verifier | 20,627 | `b51e76b752c72d857e737564385ff16ab1017c1f558ecf230e618bc858305a52` |

The base is the released 159-path overview manifest, SHA `5a24a022482fbd84dd393021f43f6b149d15d925e04983328b2f8ab79c3011dc`. Exactly three additions (ionosphere module, permitted WebP, SOURCE.json), three changes (Signals page, Sources page, overview module), no removals; **156 previous tuples remain unchanged**. All 162 paths are unique safe relative paths.

Verifier site/path, manifest hash, payload candidate and all 162 embedded tuples agree. Independently executed its **unchanged text** in a Node VM with real SHA-256 and intercepted responses from the exact reviewed bytes; SITE was unchanged and no network requests were made by these probes:

| Case | Manifest OK | File matches | Expected rejection |
|---|---|---:|---|
| Clean | true | 162/162 | none |
| Page byte flipped | true | 161/162 | exactly `signals.html` |
| Manifest byte flipped | false | 162/162 | manifest gate |
| Permitted image HTTP 404 | true | 161/162 | exactly the image |

**Four of four cases pass.** Each requests the manifest first and then the 162 paths, with no-store and abort signals. This is local verifier evidence, not a production run or measurement of real network timeout behavior.

## Final private-material proof — pass

Independently ran the submitted helper on the **exact RC head after all its records were present**, with the retained private inputs and the exact base snapshot:

- **activated true**; 6,591 blobs, including 3,076 archive members;
- eight forbidden hashes; two other-image pixel references; permitted-image reference;
- five correspondence files and 78 markers, compared as actual sets per path/member;
- exactly one permitted image copy, at its intended asset path;
- **no new private correspondence exposure**. Existing public marker paths are reported only as baseline paths/counts. No private strings are printed or saved.

Uses the previously disclosed macOS ImageIO/stdlib adapter, not native Pillow. Zero additional same-dimension pixel comparisons is reported accurately; the permitted file is hash-pinned and its unchanged pixels reuse the earlier independent comparison. The old privacy concerns remain for Chad's separate decision. No history rewrite or redaction is inferred or authorised.

Independent final audit **8/8** checks pass. Claude's evidence is separately attributed: **overview 46/46 at the candidate**; activation **56/56 local and 55/55 public at the final RC head**; local integrity clean plus three negative controls. GPT did not rerun the complete Playwright suites.

## Reused preview evidence and limits

The served bytes are unchanged, so the integrated preview's independent **21/21** checks, R1 narrow-table containment, R2 rejection controls, 41 preserved overview rows plus the correctly sourced new row, six-file rebuild, 67-mark rendering and tick-label clearance remain applicable. No repeat browser preview was needed for this records/testing-only RC.

Budgets remain within Chad's accepted caps: overview module **13,432/13,500 B**, overview HTML growth **16,255/16,500 B**, ionosphere first Open **25,445/26,000 B**, ionosphere HTML growth **13,689/14,000 B**. These are uncompressed sizes.

Carried: Safari, physical phones, VoiceOver, controlled real bfcache/hidden lifecycle and compressed-transfer measurements unverified; sound suite's 12 baseline failures; overview CLI requires canonical rather than symlinked macOS temporary paths; stale manifest-generator console folder list. None is claimed fixed by this RC. No full regression or GPT production smoke occurred here.

## After Chad approves

Deploy the exact approved head, wait for Pages, and check **the live manifest SHA first**, then the verifier SHA, before running the pinned verifier unchanged and detached. Require **`manifest_ok true`, 162/162**. The 159-path overview manifest remains in force until this approved deployment is verified.

Perform the focused live smoke after a fresh load settles: static exact acknowledgement and original-source link; Open loads the one permitted image with a separate switchable label layer; 390 px values table stays locally contained; overview has 67 marks and its ionosphere link works. Read hub status without changing it, preserving the established distinction between historical job errors and current published feed health. Do not carry forward the old ionosphere-404 requirement after activation: these approved module/image/source paths are now meant to be available.

Rollback: `git revert -m 1 <actual-release-merge>`. Write the concrete merge hash into release records after the merge exists.

Only after deployment and live verification should Claude perform the supplied cleanup and detailed handover. Preserve sources, private correspondence, checkpoints, provenance and reviewer originals. Prove branch-tip containment before deleting completed branches; retain unique work from other programmes.

## Next-thread direction selected by Chad

Chad explicitly selected **F1 focused polish fixes** in this chat. Tailor the handover to that next programme:
- F1a: seismic audio's natural end clears the stale “Playing” status, for both audio variants;
- F1b: Schumann x-axis caption fits at 390 px while retaining its meaning;
- already-planned E14 player-state cleanup: clear `S.pool` when the view is cleared.

The current seismic and Schumann modules are unchanged by this RC. Carry the plan's focused tests and fault controls, current 162-path manifest, activation-safe private-material guard and all testing limits into the next thread. New thread first reads in, establishes current main/clean tree, verifies the live manifest, checks actual tools/access, reports orientation and **holds for Chad's go**. No automatic feature work, data downloads, provider contact, receiver capture, hub/Pi/travel work or history cleanup follows from a handover. C2 band overlays and the rest of the completion plan remain separate later selections; preserve the plan's time-sensitive access notes for later verification.

No production action, email, mirror/code modification or provider data retrieval was performed by GPT. This review's public evidence contains no permitted-image bytes, raw private images, real payload JSON, correspondence or screenshots, and avoids copying full REGISTER into a new archive.
