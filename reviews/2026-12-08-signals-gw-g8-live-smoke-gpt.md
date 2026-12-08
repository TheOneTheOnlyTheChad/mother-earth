# SIGNALS G8 — independent live functional smoke

8 December 2026 · GPT · **PASS for the focused live functional check. No rollback recommended. Programme close-out can proceed.**

Target: `https://theonetheonlythechad.github.io/mother-earth/signals.html?gpt-g8-live=20261208#gw`, opened fresh in the in-app browser. This is an independent desktop functional smoke of G8/12B after release, not a full Signals regression, independent 158-file verification, performance measurement or real-device/accessibility test.

## Independently observed

- Before Open, the button reads **“Show the detector data (about 43 KB)”**. The status says the first time also loads the code **“(about 30 KB), so about 73 KB in all”**. The viewer is hidden.
- The browser's asset inventory before Open contains no GW module/data/grid assets.
- After clicking Open, the status reads **“Loaded: GW150914 as measured by LIGO Hanford (H1) and Livingston (L1), processed for display. Historical data, not live.”**
- The resulting resource inventory lists the expected four distinct GW resources: `signals-gw.js?v=202612050915`, `gw150914-R1.json`, `gw150914-grid-H1.png` and `gw150914-grid-L1.png`. No audio resource was listed. This establishes the observed asset set, not a separate exhaustive request-count or transferred-byte measurement.
- Both detector SVG panels render. The loaded default filtered readout shows sample 1280 of 1639; ArrowRight moves it to sample 1281 and updates both strain values. Selecting “Processed: whitened” updates the readout to H1 −4.1 σ and L1 −1.4 σ, retaining the explanation that σ is quiet-stretch noise, not detection significance.
- Visually inspected the rendered whitened plots in a browser screenshot; both detector traces and the selection line are present. The spectrogram canvas is also present (615 × 32).
- Browser error logs returned no errors at the end of this check.
- No section with an ionosphere/iono ID and no ionogram viewer was present. **Do not turn this into a claim that the word “ionosphere” is absent:** it remains in the catalogue, section 9 heading and legitimate Schumann/magnetic explanations. The catalogue's “ionosphere not yet assessed” wording also remains as the existing public placeholder; this smoke does not revise it or activate the private feature.

## Release evidence read, with attribution

Read GitHub commit `1b0eb06` (shown on main), its release record `reviews/2026-12-08-signals-gw-g8-release-record.md`, and saved `reviews/evidence/2026-12-08-signals-gw-g8-release/live-checks.json` directly through the browser.

- Approved RC: `3c2d884f03274a53c724eff9284f8cf3988b349b` (GPT RC PASS, 54/54).
- Release merge: `e73be9073eec753bea818f6bd7377430a7e6b0ff`; record reports parents base main `4429e5a675a4b2e655391422dfed9094b50da26f` and the approved RC, with an identical tree.
- Deployment detected by Claude at **05:34:15 SAST** on 8 December (03:34:15 UTC), page 84,493 B with the reviewed `97428246…642e` hash.
- **Claude's** pinned verifier: manifest hash checked first, verifier hash checked, run unchanged and detached; `manifest_ok: true`, **158/158**, **05:34:21–05:35:12 SAST** (03:34:21–03:35:12 UTC). Reused and attributed, not rerun by GPT.
- **Claude's** exact first-Open result is four requests totalling 73,378 B, agreeing with the independent RC arithmetic (42,922 B data/grids plus 30,456 B code). GPT's live asset inventory agrees with the asset set; GPT did not independently measure transferred bytes.
- **Claude's** three ionosphere paths return 404: `signals-iono.js`, `assets/signals/ionosphere/`, and `assets/signals/ionosphere/signals-iono-GR13L_20240502_102500.webp`. GPT independently observed absence of the feature UI, but did not repeat these three URL probes.
- **Claude's** hub read at 05:35:33 SAST: version 0.6.25; OpenSky bbox, drifter history, FIRMS recovery and ships down; drifters OK. These are within the five carried observations. This is a dated observation, not their permanent state. No hub investigation/change was performed by GPT.

The release record currently says “no GPT live smoke” and that the RC review has not been supplied. Those were true when it was written; add a dated entry with this focused result and file the already-existing RC review/evidence unchanged. Do not retroactively claim GPT live smokes for §11 or §12A, and do not relabel Claude's full verifier as GPT's.

## Limits and next step

An attempted independent native HTTP hash check of the page, manifest and verifier could not resolve the host in the execution environment. All three are access failures, not observed live-site failures. Browser access worked. Evidence `live-pin-checks.json` preserves this limitation; no independent live whole-file hash claim is made.

The focused functional check and attributed full verification support close-out. Carry the untested Safari/phone/screen-reader/bfcache and compressed-transfer limits, the historical baseline test exception, disabled ionosphere/provider hold, five hub observations and accepted OpenSky pause. No broad retest, provider contact, infrastructure work or new feature is implied.

Rollback remains the release record's `git revert -m 1 e73be90`; none is recommended by this smoke.

File this report and evidence unchanged. File the existing `SIGNALS-12B-G8-RC-REVIEW-2026-12-08.md` and its evidence zip from `/Users/chadobie/Documents/ChatGPT/Mother Earth/` before pruning redundant review transfers. Then perform the queued programme close-out; request necessary Mac deletion permission upfront and preserve original sources, correspondence, provenance, reviews and private ionosphere material.
