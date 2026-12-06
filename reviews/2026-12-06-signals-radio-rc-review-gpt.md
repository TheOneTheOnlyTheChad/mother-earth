# SIGNALS §11 reference-only release candidate — independent GPT review

**PASS. No blocking revisions. Suitable for Chad’s exact-candidate production approval.**

Reviewed 6 December 2026. Exact RC: `b232e15f020c5f44eb8ac10514695b235efd7bb2` on `signals-radio-rc`. Payload named in the manifest: `df7da73ddf3c7da2b98cb1336d13a3abd964c6e9`. Main independently observed by `git ls-remote`: `fdf63f675af229d802c5747f4c75aecc8c7d7739`. Nothing was merged or deployed by GPT.

## 1. Candidate identity and unchanged implementation — PASS

The RC chain is `df7da73` → manifest/verifier commit `68909411fe564ad98377f264b305249a1d145383` → records head `b232e15`. The Mac RC record matches the exact branch blob: 8,045 B, SHA256 `b73417116e7900d2ad4a3e4bed5ec6426237258b703beb95f8f59374577d4373`.

All **155 manifest paths** match the passed preview’s Git blobs and the RC’s Git blobs, with independently verified bytes and SHA256. No served implementation changes occurred after preview `2e6b7782ec1343087f7ce3bb704b3f8291736262`. Scope since that preview is REGISTER, STATUS, checklist and review/evidence records, plus the manifest tool’s explanatory comment/note. The tool’s logic is unchanged.

The preview PASS therefore carries forward, including all six diagrams, the CRC qualification, original layouts, static alternatives and lifecycle behaviour. Caps remain **13,199 / 14,000 B** first Open and **6,953 / 7,000 B** static growth, with 47 B static headroom. No receiver capture is required.

## 2. Manifest and verifier — PASS

| Artifact | Bytes | SHA256 |
|---|---:|---|
| `reviews/evidence/2026-12-06-signals-radio-rc-manifest.json` | 25,342 | `e9099b0c4392b6aa65e7e111a22b09650a1e7614b9306a2b05c827fce9f9200c` |
| `reviews/evidence/2026-12-06-signals-radio-rc-live-verify.js` | 19,823 | `aa4a1eb8f9c12834855169a0fb28296fcddad2bdf0ae3be58bfd18ce5b3d0508` |

The manifest extends the pinned 154-path baseline (`50b4e574…7f3a`) with only `signals-radio.js` added and `signals.html` / `sources.html` changed; none removed. Every candidate root HTML/JS/CSS file is covered. The manifest names payload `df7da73`; its two descendants add verification/records rather than altering the served payload.

GPT independently ran the exact generator’s `--check` against reconstructed, Git-blob-verified served bytes: equal, 155 paths. Fresh generation at the same paths and candidate reproduces **both the manifest and verifier byte-for-byte**. Embedded verifier expectations equal the manifest exactly. Fetch/hash/result mechanics match the pinned 12B predecessor; the generator’s changed text now names §11.

GPT also ran four local HTTP replays using the generated verifier with only its SITE constant redirected in memory to an ephemeral localhost server:

1. Correct export: `manifest_ok: true`, **155/155**, no bad paths.
2. One flipped byte of `signals-radio.js`: `manifest_ok: true`, **154/155**, bad exactly that module.
3. Corrupted manifest byte: **manifest rejected**, even though all 155 payload paths match.
4. HTTP 404 for the module with its otherwise correct body: **154/155**, bad exactly that module.

Each replay requested only the manifest and 155 listed files. These are local Node/HTTP tests, not browser or production smoke tests. The committed verifier itself was not edited. No automatic broad packs or Animals pin extensions were run.

## 3. Filed originals and release records — PASS

GPT’s preview review and evidence zip are filed byte-identically to the preserved originals: SHA256 `17357518dad30ae6f4b46b764fbb6f57fa9c35f4afe18e760bb014bd8ed40241` and `679ee3a128fbef5baad95fd8b52a77f3e3683ae885ec1c2ef5f6184aa5302a69`. The zip’s manifest verifies **51/51** members.

REGISTER describes a reference-only slice, the pinned sources, own diagrams, limits, caps, exclusions and review cadence. The gazette-label and narrow-band inconsistencies remain recorded. Its reported ICASA recheck at **17:51:21 SAST** is Claude’s check, not a new GPT source visit. STATUS and checklist rev 78 mark the RC as awaiting review/approval, rather than released.

## 4. Ionosphere exclusion — PASS on audited Claude evidence

The final-export evidence reports:

- Manual `check-disabled`: nine forbidden private fingerprints plus the A1 pixel reference; pass over 6,054 blobs including 2,728 archive members.
- Re-encoded A1 planted as a negative control: rejected as pixel-identical to the private source.
- Disabled UI/export suite with the private pixel reference: **10/10**. Its internal scan reports seven fingerprints; the separate manual scan above supplies all nine, including both text versions.

Zero non-fixture images required same-dimension pixel comparison in the passing scan; the planted control demonstrates that the pixel path bites. Both the ionosphere build/checker and disabled-test code are unchanged from the reviewed preview. The checked `6890941` export’s child `b232e15` adds only STATUS/checklist/RC text and the displayed test outputs; it introduces no new image or archive payload.

These are **Claude’s runs, audited by GPT**, not GPT reruns using the private image. GPT did not access or copy private ionosphere source bytes for this review. Claude reports removing the temporary private inputs afterwards; GPT has not independently inspected Claude’s container cleanup.

## 5. Validation boundary and release instruction

GPT’s focused RC audit passed **170/170** checks, plus the four local verifier controls above. Claude’s RC radio suite **35/35** and reused preview suites/16 controls remain separately attributed. Reuse is justified by exact implementation and input identity. The prior Chromium-only, real-phone/screen-reader, Safari, compressed-transfer and real-bfcache limits remain; this review adds no claim of live UI testing.

The proposed release procedure is appropriate: merge this exact RC with `--no-ff`, allow Pages deployment, verify the live manifest pin first, then run the pinned verifier unchanged/detached. Required result: **`manifest_ok: true` and 155/155**. Check §11 Open/six figures, ionosphere absence and 404 paths; hub status is read-only. Keep rollback to the prior 154-path baseline available. The new manifest becomes authoritative only after the approved release and successful verification.

Ionosphere stays disabled pending the providers. §12A, G8, the receiver extension and the five separate hub observations remain outside scope. GPT’s PASS and suggested wording do not constitute Chad’s approval; any replacement candidate requires its own exact-head identification.
