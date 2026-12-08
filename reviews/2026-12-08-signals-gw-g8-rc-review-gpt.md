# SIGNALS 12B G8 wording fix — independent RC review

8 December 2026 · GPT · **PASS. One RC review is sufficient; no separate preview step required.**

Reviewed head: **`3c2d884f03274a53c724eff9284f8cf3988b349b`**, branch `signals-gw-g8`. Manifest payload candidate: `7c4280bafbc3fadb16b64ddf2eec02e28c051694`. No merge or deployment performed. Production requires Chad's own approval of the exact candidate.

## Scope and identity

Read READ-ME first, then the record, payload diff, test, checksum list, manifests/verifier and evidence at `/Users/chadobie/Documents/Mother Earth/_review/2026-12-07-signals-gw-g8-rc/`. **All 17 checksum entries match.** Record SHA-256: `e143f5cdce89188113e75e986c76de12b5e11af9066065dc16ea6adf39a13a27`.

Direct browser reads of the three GitHub commit pages confirm this parent chain and scope:

- Base main: `4429e5a675a4b2e655391422dfed9094b50da26f`.
- Implementation `0f1938cd81b0d18cf2cdadfbdfef0ae95e56a1bb`: only `signals.html` and the GW UI test change.
- Payload `7c4280bafbc3fadb16b64ddf2eec02e28c051694`: only manifest-generator commentary/note changes.
- RC `3c2d884f03274a53c724eff9284f8cf3988b349b`: 16 records/evidence files, including STATUS and checklist rev 89; no served change.

The observed GitHub diffs agree with the supplied payload diff. These reads establish the frozen commit ancestry and disclosed scope; they are not a full independent checkout, a fresh current-main/branch-ref read or an independent whole-HTML hash verification.

## Wording and controls

The button now says **“Show the detector data (about 43 KB)”**. The adjacent initial status separately identifies the code at about 30 KB and states **“about 73 KB in all”** for the first Open. Sound remains explicitly fetched only on Play. Removing the button's file count removes the misleading implication that its three data files were the whole first load.

Independently read and SHA-256 checked the retained module, data JSON and two grid PNGs against the manifest:

| Component | Bytes |
|---|---:|
| Data JSON | 24,031 |
| Two grids | 18,891 |
| Data subtotal | **42,922** |
| Code | **30,456** |
| First Open total | **73,378** |

Nearest decimal KB gives **43 / 30 / 73**, exactly the new wording. This is file-byte arithmetic, not a measurement of compressed transfer or cache traffic. Successful first Open remains four requests, with audio excluded.

The served diff is exactly two replacement lines and independently sums to **+11 UTF-8 bytes**. New `signals.html`: **84,493 B**, manifest SHA-256 `9742824673f5c9938fab271a0d18ff83d53ab381b82560b9038ba160b1e4642e`.

Read check 1k in context: it captures button/status before Open, then compares their data/code/total figures with the successful Open's measured response bytes; it rejects a file count on the button. Its old-wording mutation restores both strings and fails specifically at 1k. Reversing the obsolete 12A catalogue mutation is appropriate now that 12A is live; the revised mutation is caught at 1a. The supplied log has **58 distinct mutation rows**, each applied, exiting 1 and triggering at least one assertion. Counts and described failures agree.

No viewer/module, SRI, assets, scientific content, credit, Sources or REGISTER change is necessary for this wording-only fix. No new behavioural or rights finding.

## Manifest and release evidence

- Manifest: **158 paths, 25,607 B**, SHA-256 **`844683cb28c17363ec2fc873a0d2507aaade34ddc38a2d77a200c988c0580100`**.
- Base: the previously reviewed 158-path §12A manifest, independently rehashed as `751778a57b1a396f3372864c7aff4b91d610b429ece7d6f488157d8256b39452`.
- Exactly one changed path, `signals.html`; **157 size/hash entries unchanged**; no additions or removals. Candidate and change metadata agree.
- Verifier: **20,160 B**, SHA-256 **`64705db3f5ffe6869be67ad3ee288d872a2109319d79311a72ff090fd7b79d6a`**. Its 158 embedded path/size/hash tuples, site, candidate and manifest path/hash match exactly. It checks the manifest first, then successful response status, length and SHA-256, with no-store and 20 s request timeouts.
- Claude's local export result is **manifest_ok true, 158/158**; the one-byte `signals.html` control is **157/158**, bad exactly that file. Inspected and attributed; not independently rerun by GPT.

Private ionosphere evidence on `git archive 7c4280b`: nine-hash exclusion passes; pixel exclusion has zero non-allowed same-size images to compare and four allowed synthetic fixtures; the re-encoded private A1 control correctly fails as pixel-identical; private-reference disabled suite **10/10**. The final RC adds only public records/evidence, consistent with the observed parent chain. No private image was inspected or copied by GPT. Staging/removal from Claude's container is his reported operation, not a GPT inventory result. Ionosphere remains disabled and unpublished.

Claude's supplied suites are attributed: GW **179/179**, Signals **66/66**, radio astronomy **57/57**, navigation **3,886/3,886**, ionosphere public/private **10/10** each, and mutations **58/58** detecting. No broad suite was independently repeated for two static strings.

## Decision and carried limits

Independent packet, manifest/verifier, byte-arithmetic and evidence-consistency audit: **54/54 passed**. **No required finding remains for G8.** This is a PASS for the candidate, not evidence that G8 is already live.

Carry the prior 12B/browser/testing limits, five hub observations, ionosphere provider hold and accepted OpenSky pause. No GPT live smoke has occurred for this candidate. Phones, Safari, screen readers and real bfcache remain unverified; compressed transfer is unmeasured.

Also carry the disclosed historical-baseline exception: radioastro-ui check 0b measures a positive delta against `origin/main`; it reports this branch's 11 B and would fail on main when the delta is zero. Its 57/57 result is not a fresh measurement of §12A's original static-growth allowance. Do not “fix” it or broaden this RC's scope during release; document it for the handover.

Before release, confirm main and the exact approved candidate have not changed. If implementation or served bytes change, return for review. After approval, use the documented release plan: merge the approved candidate, verify deployment identity, check the live manifest SHA first, run the unchanged pinned verifier for **manifest_ok true and 158/158**, inspect the two 12B strings and four-request Open, confirm ionosphere remains absent, and read hub status without changing it. Record the actual merge and concrete rollback command `git revert -m 1 <actual-merge>`.

Suggested approval wording, only if Chad chooses to send it himself:

> Approve: release the SIGNALS 12B G8 wording fix from `signals-gw-g8` at `3c2d884f03274a53c724eff9284f8cf3988b349b`, using the reviewed 158-path manifest and pinned verifier. Keep ionosphere disabled; no hub changes.

GPT's suggested line is not Chad's approval. File this review and evidence unchanged. Once the release is verified, proceed to the separately queued programme close-out, with any required Mac deletion permission requested upfront. Preserve source data, provenance, reviews and all private ionosphere material.

Evidence: `/Users/chadobie/Documents/ChatGPT/Mother Earth/reviewer/2026-12-08-signals-gw-g8-rc-review/`.
