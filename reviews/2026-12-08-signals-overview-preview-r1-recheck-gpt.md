# Signals overview preview r1 — focused independent recheck

8 December 2026 · GPT · **PASS. R1–R3 and the associated wording corrections are closed for this preview. No remaining required preview finding; bounded RC preparation can proceed on Chad’s go.** This is not production approval.

Reviewed head: **19b6c95ab6b70023c6e899721073d07abc36c0cd**, branch `signals-overview-ui`. Payload supplied as **5a1884abe0cd771ed607934216228298d94e03b3**. Direct GitHub read of the head confirms parent `5a1884a` and eight records/evidence files only. Main `bdcea3b` remains Claude’s reported integration base; no new current-ref/complete remote blob audit was performed.

Read the r1 packet README, record, diffs, sources, row JSON, module, HTML, suite and logs. Four checksum-listed text logs match. Both screenshots retain the disclosed transfer re-encoding difference; they are visual evidence, not byte-identical committed PNGs.

## Required findings closed

**R1 — quality by clip date: closed.** The builder intersects each NOAA metadata interval with the nominal clip interval, including duration, and labels partial coverage. The dolphin row now has its applicable Good 20–24,000 Hz classification and excludes the later Compromised interval. Blue whale retains Compromised 20–50 Hz, plus the applicable Good band. Independently checked all four clips; executed two additional isolated input controls: a clip straddling the metadata boundary labels both intervals as partial, while a clip outside every metadata interval stops the build. **7/7 independent quality probes pass.** Mutated review-copy inputs were restored afterward; no shared project input was changed.

**R2 — label collisions: closed.** Named duration labels use two rows at every width; crowding suppresses labels rather than moving ticks. Independently rendered the r1 snapshot in in-app Chromium at **1200×900** and **390×844**. Pairwise bounding-box checks of tick/axis labels found **no collisions or spacing violations** under the stated 4 px horizontal rule. At 390 px, all inspected SVG text remained inside its panel. Both widths showed four panels and 66 marks. The module’s breakpoint listener correctly redrew from wide to narrow. Supplied screenshots are consistent. This is Chromium emulation, not a phone/Safari result.

**R3 — stale restored status: closed.** The pagehide handler now clears the figure, resets busy/button state and restores the captured idle status. The independent loader probe that previously failed this assertion now passes **14/14 cases**, including the retained positive controls for stale callbacks, deadline overrun, retry and explicit reopen. The restoration case is synthetic; no real-device bfcache result is claimed.

## Wording, unchanged inputs and sizes

- Open now says **about 13 KB**, derived by the builder from actual module bytes. The builder’s `--check` validates the label as well as rows/table/module/SRI.
- All **five** approximate features carry the approximation flag into module marks/titles and row text; the independently rendered figure exposed five “approximate” mark titles.
- Record wording now distinguishes unchanged `signals.css` from inline CSS, and accurately describes fixed versus source-derived test expectations.
- Compared all 41 full row definitions with the reviewed r0: **only the four animal quality basis strings change**. Numerical mark definitions, domains, physical-family mapping and spectral gaps remain unchanged, so the prior numerical review is reused.
- **21 retained public dependency/input files** matched the previous frozen review snapshot byte for byte. No new science/source acquisition or processing was needed.
- Independently ran the exact r1 builder on an isolated copy: **rows, module, static table, Open label and SRI agree**.

| Item | Independently measured | Accepted cap | Headroom |
|---|---:|---:|---:|
| Module / first Open file bytes | 13,312 B | 13,500 B | 188 B |
| HTML growth against pinned 84,493 B base | 15,902 B | 16,000 B | 98 B |
| Candidate HTML | 100,395 B | — | — |
| `signals.css` growth | 0 B | 0 B | — |

Module SHA-256: `fc0976d795f219243a0525f3474bdb2f7af8a9c8fe1ef3a588c0066fe56ddddf`.

HTML SHA-256: `fcc2d11ca203ddcd2e819bc6f1191505de4c910208b39aa847cca6abb8d06c39`.

Computed module SHA-384 agrees with the updated SRI/cache key `202612081103`. The base HTML retains the established `9742824673f5c9938fab271a0d18ff83d53ab381b82560b9038ba160b1e4642e` pin. These are local file-byte measurements, not compressed transfer or runtime performance measurements. Remeasure if any served bytes change.

## Tests and limits

Inspected Claude’s new quality, geometry, restored-status, wording and approximation checks. The geometry checks now compare labels with one another, rather than only with the SVG boundary. The quality mutation enters through the real builder path and regenerates outputs. The stale-status mutation reinstates the failing handler. Logs show all **18** distinct fault runs exiting 1, including the four new faults at the intended assertions.

Claude’s **44/44 overview suite, 18/18 fault detection, shared Signals 66/66 and public ionosphere-disabled 10/10** are inspected and attributed, not GPT executions. GPT independently ran the builder, custody/diff/source checks, **21 targeted quality/lifecycle probes**, and the two-width DOM geometry/functional checks. No broad suite was repeated. The earlier redundant-busy-guard disclosure stands.

Carry Safari/real phone/VoiceOver, real hidden/bfcache lifecycle, slow-network and compressed-transfer limits. No new production/live-site check, original-PNG byte audit or full remote source-tree comparison is claimed. The temporary viewport override was reset, the temporary browser tab closed and the loopback server stopped. Only public preview files were served.

## Next

File this review and evidence unchanged. On Chad’s RC-preparation go, freeze the overview payload, prepare REGISTER/release records, extend the in-force G8 158-path manifest, pin its verifier and run the appropriate local integrity/negative control and private ionosphere-exclusion evidence. Keep ionosphere disabled in this overview candidate. Do not import the separate assessment/completion plan or parked work wholesale. Records filing should remain inside legitimate records scope without changing the reviewed served payload.

Return the exact RC head, ancestry/integration scope, changed served paths, final hashes/bytes and manifest/verifier for focused RC review. Production still requires Chad’s own exact-candidate `Approve:` line. No new source download, provider contact, hub/Pi change, deletion or production action occurred or is authorized by this review.

The separately received SANSA permission changes the permission dependency for one ionogram; it is not an overview payload change or an ionosphere activation approval. Preserve correspondence privately and handle activation as its own candidate after current-main integration.

Evidence/reproduction: `/Users/chadobie/Documents/ChatGPT/Mother Earth/reviewer/2026-12-08-signals-overview-preview-r1-recheck/`.
