# Signals ionosphere activation — independent live smoke, 8 December 2026

**Verdict: PASS for the focused live check. No rollback recommended from this check. Proceed with records, preservation-first sync, cleanup and handover.**

- Main independently read as **`32da27b0b855788fd7af8680978e52678542dc34`**, the records follow-up after release merge **`dd93a331b0544a72101ee84cfac4136084ba4c48`**.
- Independently checked release merge parents (`48ac68e…`, approved RC `aed762711d8ca2c654236139d75e94334600ab70`) and equality of merge/approved-RC trees. Manifest payload is `35bf378ab8e82b2e58321dc117d0a8d14fbe2989`.
- All **162 served Git blob IDs** on current main equal the approved RC. The 12 changed paths since the RC are release records/evidence, not served code.
- Fetched the live manifest and checked its SHA **first**: `756b72ab766634a7f06d01b99b016494e6715e984c54efe570ec8d80c615a965`, 27,013 B, 162 declared paths. Then checked verifier SHA `b51e76b752c72d857e737564385ff16ab1017c1f558ecf230e618bc858305a52`, plus all six added/changed served paths: **7/7 selected responses** match expected HTTP status, bytes and SHA. This is not a fresh independent 162-file live run.
- Reuse and attribute **Claude's full pinned live verification**: `manifest_ok true`, **162/162**, **17:24:29–17:25:26 SAST**, 8 December. Read the committed release record at exact main. Hub 0.6.25 and the nuanced latest-job-row observations remain Claude's attributed read; GPT did not repeat the hub query.

Independent live browser check, fresh in-app Chromium tab:
- Before Open: no ionosphere/overview script loaded; exact acknowledgement and original LGDC source link present statically.
- Open: image reaches loaded state, **900 × 600**, with **five separate SVG label groups**. Off hides the label layer and leaves the image visible; on restores it.
- Overview: **67 marks in four panels**, **42 static table rows**, one ionosphere figure link. Clicking it reaches `#ionosphere` while the image remains shown.
- At emulated **390 × 844**: document remains **390 px** with values closed or open after image load; the approximately 419.2 px table stays inside its **358 px** local scroll container (`overflow-x: auto`). All ten values carry “autoscaled — not manually verified”.
- Sources page live bytes match the reviewed page; no separate fresh Sources UI walkthrough is claimed in this smoke.

No full regression, independent browser request-count/performance measurement, physical phone, Safari, VoiceOver, compressed transfer measurement, controlled real bfcache or hidden-page lifecycle check. No new image-pixel analysis was needed because the live asset matches the independently reviewed hash. Carry existing limits, sound-suite baseline failures, two tooling issues and two owner privacy decisions unchanged.

**Sync finding:** the Mac project mirror is still behind the repository: its completion plan read as rev 1.2 while current main has **plan rev 1.5 and checklist rev 99**. This is expected pending Claude's announced sync, but it must be completed and hash-checked before handover. Do not describe the mirror as current yet.

Update the release record's now-historical “No GPT live smoke” line with this dated result and its exact scope. Do not turn this selected-byte/functional check into a claim that GPT independently ran the full production manifest.

Chad has selected **F1 focused polish fixes** for the next Claude thread: seismic natural-end status, Schumann narrow caption and the planned `S.pool` clear. The new thread orients and holds before starting. The CLI symlink-path issue, manifest-console wording and 12 sound baseline failures remain named follow-ups; none is resolved by cleanup. Private originals, correspondence, source data and review evidence remain preserved.

Rollback remains `git revert -m 1 dd93a331b0544a72101ee84cfac4136084ba4c48`. No production, hub, email, repository or mirror change was made by GPT. The temporary browser tab was closed and viewport override reset.
