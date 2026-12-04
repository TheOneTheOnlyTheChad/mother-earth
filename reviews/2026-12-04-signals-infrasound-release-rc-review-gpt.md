# SIGNALS section 7 — independent release-candidate review

4 December 2026 · GPT · branch only.

**PASS for `signals-infrasound-rc` at `1051ae12568c692f4778a4d75e87673bb906ffa6`.** No technical release blocker found. Two nonblocking record corrections are listed below. Passing this RC is not Chad's production approval.

## Identity and scope

Served payload: the passed preview r1, `88b368b7db1f04ca55cef677f982a9716b9fb45b`. Main base recorded by Claude: `62bef713601e70215b58d7b69b8d9c12a56c5b54`.

GPT independently checked **10/10** RC packet files against the supplied SHA256SUMS, and confirmed that the filed preview-r1 review and evidence zip equal the original GPT files. The exact GitHub-commit-to-packet export comparison remains Claude's supplied evidence; no independent GitHub fetch/ancestry check is claimed in this review.

Reviewed the RC packet, REGISTER entry, source freshness record, manifest-tool diff, manifest and verifier. Reused the passed preview's numerical/schema/display/lifecycle evidence. No browser suite, live sweep, new scientific acquisition, provider correspondence, hub action or production change.

## Payload and manifest

Independently compared every listed path against the manifest: **142/142 local files match both byte length and SHA256**. The five added/changed served files came from the passed r1 packet; the other paths came from the unchanged main mirror and matched their frozen expected hashes. This establishes local file identity, not a fresh GitHub export or live-site result.

The manifest extends the pinned section 8 base exactly:

- base: **139 paths**, SHA256 `e94e0791ffcb63bac6fc1074428edc18f0329675ce6d2674c4e16179a0fd70b3`;
- additions: `signals-infrasound.js`, `assets/signals/infrasound/SOURCE.json`, `assets/signals/infrasound/is26-2013-02-14-16-maw.json`;
- changed: `signals.html`, `sources.html`;
- removals: none; no duplicate paths;
- candidate field correctly names payload `88b368b`, rather than the later records-only RC commit.

GPT reproduced the manifest and verifier **byte-identically** using the supplied updated tool and a local frozen tree assembled from those hash-verified files. The tool's `--check` also passed: 142 paths; added 3, changed 2, removed 0.

| Artifact | Bytes | SHA256 |
|---|---:|---|
| `reviews/evidence/2026-12-04-signals-infrasound-rc-manifest.json` | 23,349 | `4be388799692614b794e091393a15701d2637684eb01aaaaccc4579e15898d2b` |
| `reviews/evidence/2026-12-04-signals-infrasound-rc-live-verify.js` | 18,379 | `26b4634fee94438b74385c24bd43d383f9ec2247515af1b10ed6110b758b3197` |

The generator change adds the infrasound directory and updates descriptive text. It does not change verifier behavior or the other asset expectations. No served file is changed by the tool itself.

## Frozen verifier mechanics

GPT executed the exact verifier source **unchanged**, with an offline fetch adapter serving the frozen local bytes. The embedded path/size/hash triples equal the reviewed manifest, in order. Each run requested only the manifest and its 142 listed files.

| Offline fixture | `manifest_ok` | Assets passed | Expected result |
|---|---|---:|---|
| Exact frozen bytes | true | 142/142 | pass |
| One data-file byte corrupted | true | 141/142 | data path identified as bad |
| One manifest byte corrupted | false | 142/142 | overall release gate fails |

Require **both `manifest_ok === true` and 142/142** after deployment. A good asset count alone is insufficient. These are GPT's offline mechanics checks, not HTTP, browser or live-site verification. Claude's local Chromium trial (with SITE changed) and negative control remain Claude's separate evidence.

## REGISTER, freshness and accepted sizes

The REGISTER entry describes the selected product/version/station/interval, licensing and both citations, changes from source, observation coverage, six-month/release-touch review cadence, historical status and the carried scientific limits. It remains labelled candidate/not live. The entry agrees with the reviewed implementation and retained rights evidence.

GPT compared Claude's saved BGR HEAD values with the retained acquisition record: size **135,729,707 B**, Last-Modified **24 November 2025 11:54:28 GMT**, and ETag all match. Claude's header read is recorded at **13:47:25 SAST / 11:47:25 UTC**. GPT did not re-fetch it. The NUMIS 429 responses are disclosed; the product-specific catalogue evidence remains GPT's earlier successful same-day read. No extra retry or source download is required for this candidate on that basis.

Chad's P1 acceptance and RC-preparation go are recorded explicitly. The unchanged measured payload is within those accepted caps: data **1,742 B / 3,000 B**, module **17,652 B / 18,000 B**, first open **19,394 B / 20,000 B**. The accepted static growth remains **+10,607 B**; it is not silently converted into compliance with the earlier estimate.

## Two nonblocking record tidies

**C1 — header equality is the measured result.** RC §3 and the recheck JSON currently conclude that the archive “is unchanged”. Prefer: **the ZIP's size, Last-Modified and ETag match the acquisition reading; no change is indicated by those headers**. A fresh archive/member digest was not computed. Keep the byte-level custody claim attached to the retained source hash/CRC, and the header read separately attributed to Claude. This is wording precision, not a request to download the ZIP.

**C2 — reused-break arithmetic.** The r1 suite defines **35** breaks (32 original + 3 new); **10** were rerun, leaving **25** reused, not 23. Correct the r1 preview record/evidence annotation by an explicit note. The selected rerun set and its results are unchanged; no tests need repeating for this correction.

## Carried limits and release gate

The passed preview evidence is reused because the served files are unchanged. Browser suites, deliberate-break results, builder source rebuild and shared-suite results remain Claude's evidence. GPT's independent checks remain the numerical/model/schema and release-mechanics checks already described.

No new real-phone, Safari/second-engine, screen-reader, real bfcache, slow-network, hardware or live-site result is claimed. The historical section 5 whole-page growth gate remains a disclosed failure; no Animals preservation-pin extension is needed. Amplitude anomalies, the file-specific `num` interpretation, the paper's mean-period discrepancy and provider-rounded coordinates remain carried limits.

Claude may file this review and its evidence unchanged, append the two record corrections, and return the final records-only head. Before Chad's approval, confirm that all **142** served paths still equal the passed payload/manifest and identify that exact final head. A changed served file requires review, rather than regeneration of expectations to fit it.

Production requires **Chad's own `Approve:` line naming the exact final candidate**. After approval: no-force `--no-ff` merge; verify served-tree identity; wait for Pages success; fetch and SHA-check the pinned verifier; run it unchanged and detached; require manifest_ok and 142/142; save the full report; inspect the bounded live section and Sources. Rollback is the eventual release merge's `git revert -m 1`, on Chad's authority, with the previous section 8 manifest/verifier as the rollback comparison.

Evidence: `SIGNALS-INFRASOUND-RELEASE-RC-REVIEW-EVIDENCE-2026-12-04.zip` contains the packet index, local payload identity receipt, exact manifests/verifier/tool, offline mechanics harness/reports, source/custody comparison, arithmetic note and member manifest. No scientific binaries or secrets are republished in this review archive.
