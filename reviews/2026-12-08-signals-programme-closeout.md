# SIGNALS programme close-out (8 Dec 2026)

Claude, 8 Dec 2026. Operational times are given in SAST (UTC + 2), with UTC in brackets where it is the recorded clock. Every commit, hash and size below was rechecked against the repository in this thread.

**Bottom line.**
- All twelve catalogue sections of GPT's master spec rev 1 have a released first slice, with two exceptions. §9 ionosphere has its tooling released, but the feature itself is disabled pending the providers (**deferred**). §11 is reference only (receiver capture **cancelled**, receiver data **deferred**).
- G8 is **closed**.
- **No next programme is selected.**
- The five hub observations remain separate and uninvestigated.
- OpenSky counts and positions are paused 7–27 Dec by Chad's choice, and there is no travel infrastructure work.

## 1. Verified identities (rechecked 8 Dec against `origin/main` and GitHub)

| Item | Identity | Check |
|---|---|---|
| G8 approved RC head | `3c2d884f03274a53c724eff9284f8cf3988b349b` (branch `signals-gw-g8`) | Chad's Approve line names it. GPT RC review PASS 54/54. |
| G8 manifest payload | `7c4280bafbc3fadb16b64ddf2eec02e28c051694` | The manifest's `candidate` field. RC `3c2d884` adds only records on top. |
| G8 implementation | `0f1938cd81b0d18cf2cdadfbdfef0ae95e56a1bb` | Changes `signals.html` and the gw-ui test only. |
| G8 release merge | `e73be9073eec753bea818f6bd7377430a7e6b0ff` | Parents `4429e5a` (main) and `3c2d884`. Tree `b7568835…f779`, identical to the RC tree. Pushed 05:33:09 SAST (03:33:09 UTC), 8 Dec. |
| G8 release records | `1b0eb0695145198f27ae960e091a6765f5ce3722` | Records only (release record, live-checks JSON, checklist **rev 90**, STATUS). Commit time 05:35:59 SAST. |
| Served bytes | `signals.html` 84,493 B, sha256 `9742824673f5…642e` | Identical at `7c4280b`, `3c2d884`, `e73be90`, `1b0eb06` and the close-out head. **All 158 manifest paths are byte-identical between the payload and current main.** |
| In-force manifest | `reviews/evidence/2026-12-07-signals-gw-g8-rc-manifest.json`, **158 paths**, 25,607 B, sha256 `844683cb28c17363ec2fc873a0d2507aaade34ddc38a2d77a200c988c0580100` | Base: the §12A manifest `751778a5…9452`. Added 0, changed 1, removed 0. |
| In-force verifier | `reviews/evidence/2026-12-07-signals-gw-g8-rc-live-verify.js`, 20,160 B, sha256 `64705db3f5ffe6869be67ad3ee288d872a2109319d79311a72ff090fd7b79d6a` | Pinned to the manifest above. |
| Claude's live verification | `manifest_ok` true, **158/158**, **05:34:21–05:35:12 SAST** (03:34:21–03:35:12 UTC), 8 Dec | Manifest and verifier were fetched from the live site and hash-checked first. The verifier ran unchanged and detached in a Chrome tab. |
| GPT's live G8 smoke | PASS, focused functional check, report 05:47 SAST | Filed unchanged (§4). It does not re-run the 158/158, which remains Claude's. |
| Hub | `collector_version` **0.6.25**, read only at 05:35:33 SAST (03:35:33 UTC), 8 Dec | Unchanged by any Signals release. |
| Rollback | `git revert -m 1 e73be90` | Returns to the §12A 158-path manifest and verifier. |
| §12A release | merge `c1c69c7fe415a4a6d2f1fd685967b47569d7c3db` of approved `2622f9ff2c09582afee671e617493f7e8618d10c` (payload `79934b2`) | Pushed 20:35:06 SAST (18:35:06 UTC), 7 Dec. Claude's 158/158, 20:36:42–20:37:47 SAST. GPT RC review PASS 52/52. **No GPT live smoke.** |
| §11 release | merge `16b50a0` of approved `b232e15f` (payload `df7da73`) | Claude's 155/155. **No GPT live smoke.** |

Identities are distinct on purpose: candidate (RC head), payload (the manifest's candidate), merge and later records commits have different hashes. The served bytes must and do agree across them.

## 2. Master spec reconciliation (`docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`, GPT rev 1)

Status words used here:
- **done**: released and verified live;
- **closed**: finished without further action, or settled by decision;
- **deferred**: a named later step that needs Chad's go;
- **cancelled**: stopped by Chad's decision;
- **remaining**: open with a defined trigger.

### Sections

| § | Spec first chunk | Status | Released form and merge | Spec items not in the first slice |
|---|---|---|---|---|
| 1 | Band comparison of one region | **done, closed out** | Landsat 9 Cape Town, 25 Nov 2025, four views including surface temperature with QA. Merge `049d1a3`. | Microwave/radar and Sentinel-2 pairing (L4): **deferred**. |
| 2 | Two or three USGS reference spectra | **done, closed out** | Kaolinite, hematite, green grass; 0.25–3.0 µm. Merge `7886f89`. | Instrument-band overlays: **deferred** (D-choice "no band overlay"; overlays need verified band responses). |
| 3 | One buoy spectrum | **done, closed out** | NDBC 41025, 18–25 Oct 2026, frequency/period axes. Merge `2dc0942`. | South African coverage and directional spectra: **deferred**. CDIP access check: **closed** (G9). |
| 4 | One short hydrophone clip | **done, closed out** | NOAA NRS11, 60 s. Merge `7e2cc53`. | ONC route: not needed (**closed**). |
| 5 | A few licensed marine calls | **done, closed out** | Four NOAA SanctSound clips. Merge `42fe011`. | Terrestrial calls: **deferred**. Watkins collection application sent 3 Dec: **remaining**, awaiting the museum's reply; no permission assumed. Xeno-canto not used (**closed** for the first slice). |
| 6 | One earthquake, one station | **done, closed out** | M7.8 Türkiye at Sutherland (II.SUR). Merge `6b6ec58`. | Second station and Earth normal modes: **deferred**. EarthScope authentication from 15 Dec 2026 affects only a rebuild (data retained). |
| 7 | One BGR station and interval | **done, closed out** | BGR maw, IS26, 14–16 Feb 2013. Merge `75b27dd`. | Raw CTBTO data: **closed** (not pursued; no application). |
| 8 | Nagycenk peak frequencies and a cavity diagram | **done, closed out** | 10–20 Feb 2023, modes 1–3. Merge `20cefc9`. | Amplitude: **deferred** (157/1,029 implausible rows; definition unverified). |
| 9 magnetic | One observatory, X/Y/Z in nT | **done, closed out** | Hermanus HER, 10–12 May 2024. Merge `73d4b11`. | SANSA SANDIMS route: not used (**closed**). |
| 9 ionosphere | One documented ionogram | **tooling released; feature deferred** | Merge `c716f45`; feature disabled and unpublished. | **N7 activation deferred**, pending provider conditions: GIRO/LGDC replied 7 Dec (educational single-image use acceptable on their side); **SANSA has not replied**. The completed private r1 preview and all source material are preserved (§6). |
| 10 | One GOES X-ray interval | **done, closed out** | GOES-18, 11 Nov 2025 X5.1. Merge `112731a`. | Imagery pairing X17: **deferred**. e-CALLISTO solar-radio subchunk: **deferred** (host contact required before any use; none made). |
| 11 | Reference plus receiver metrics | **done (reference only), closed out** | Six illustrative diagrams. Merge `16b50a0`. | **Receiver capture cancelled** (6 Dec, never ran). Receiver data: **deferred**. Waterfall/IQ and the spectrum-reference view: **deferred**, as separate future projects. |
| 12A | One reusable MeerKAT image or spectrum | **done, closed out** | SARAO MeerKAT 1.28 GHz Galactic Centre continuum field, CC BY-NC 4.0. Merge `c1c69c7`. | A resolved spectrum: **deferred** (the continuum image is not a spectrum, and says so). |
| 12B | Short GW150914 example | **done, closed out**; **G8 closed** | GWTC-1 v3 R1 H1/L1 strain, spectrogram, processed audio. Merge `787b49b`; G8 wording merge `e73be90`. | Sky localisation is stated in text (long arc, 600 → 250 deg²), with no map marker: **closed**. |

### Shared contract and cross-cutting items

- **Closed (met):**
  - one Signals route with all twelve labels;
  - a lazy-loaded panel per section;
  - observation records in SOURCE.json and REGISTER;
  - pinned historical samples;
  - no pollers, no collector and no tokens in assets;
  - audio only on user action, one player at a time, with original and transformed playback labelled;
  - historical data never labelled live;
  - keyboard readouts and text without audio.
- **Deferred:** a shared logarithmic timescale overview (the spec says "may"; not built).
- **Remaining as testing limits (carried, §5):**
  - real-device Safari and phones;
  - screen readers;
  - real bfcache;
  - slow networks;
  - compressed transfer sizes.

### Process items

- **Closed:** every released slice followed assess → GPT → Chad's go → preview → GPT → RC → GPT → Chad's Approve line → release → records. Approve lines were used once each.
- **Not done (optional, not to be claimed):** independent GPT live smokes for §§5, 6, 1, 2, 7, 9 magnetic, 10, 11, 12A (A8, E17, L9, F9, I9, M13, X11, H-, K-). GPT live smokes exist only for §3 (G7), §4 (S8, relayed), §8 (R-) and G8 (this close-out).

## 3. Checklist reconciliation (rev 90 → rev 91)

Corrections and closures:
- The §12A row read "preview R1 frozen…": now **done, live, closed out**.
- 12B G8: **closed**; its GPT RC review and live smoke are filed.
- §9 ionosphere N7: **deferred**, pending provider conditions (was "remaining").
- §11: capture **cancelled**, receiver data **deferred**.
- The programme close-out is added as P1–P6.

Every item ID by status:

| Status | Items |
|---|---|
| Done | §3 G0–G8, G9 (closed); §4 S0–S9; §5 A0–A9; §6 E0–E12, E15, E16; §1 L0–L8; §10 X0–X10; §2 F0–F8; §8 R0–R11; §7 I0–I8; §9 M0–M12; §9-iono N0–N6c, N8; §11 H0–H7; §12A K0–K8; §12B G0–G9 and G8 |
| Deferred | L4; X17; F (band overlays); R (amplitude); §6 second station and normal modes; §5 terrestrial calls; §3 South African and directional; §11 receiver data, waterfall and spectrum reference; §10 e-CALLISTO; §12A spectrum; N7 activation; shared timescale overview; all device and accessibility testing (G10, S10, A10, E18, L10, F10, R12, I10, X12, 12A/12B/G8 device limits) |
| Cancelled | §11 receiver capture (H1) |
| Remaining (external trigger) | Watkins reply (§5); SANSA reply (§9 ionosphere) |
| Not done (optional) | GPT live smokes A8, E17, L9, F9, I9, M13, X11, §11, §12A |
| Carried findings | E13, E14; G11; S11, S12; A11, A12; L11–L13; F11–F14; I11; X13–X16; 12A and G8 limits (§5) |

## 4. GPT evidence filed in this close-out (unchanged; hashes equal to the Mac originals, which are kept)

- `reviews/2026-12-08-signals-gw-g8-rc-review-gpt.md` (7,341 B, `25f774aa…66e3`): **PASS 54/54.** One RC review suffices. Evidence zip `reviews/evidence/2026-12-08-signals-gw-g8-rc-review-gpt/` (124,775 B, `a7872a29…3b2c`; MANIFEST 28/28).
- `reviews/2026-12-08-signals-gw-g8-live-smoke-gpt.md` (5,694 B, `44dba17d…e42b`): **PASS**, focused live functional smoke. Evidence zip `reviews/evidence/2026-12-08-signals-gw-g8-live-smoke-gpt/` (4,318 B, `74964306…6c56`; MANIFEST 3/3). Added as a dated section to the G8 release record.

## 5. Unresolved findings and testing limits (carried, explicitly)

- **Device and accessibility testing:** all releases were tested in Chromium (desktop and emulated widths). Not tested: Safari/iOS, real phones, screen readers, real bfcache, slow real networks, hardware audio timing. GitHub Pages compressed transfer sizes are unmeasured.
- **Historical baseline exceptions (not regressions; identical on main):**
  - `signals-animals-ui` 19b, whole-page growth gate (+9,123 B);
  - `smoke-fixes`, ten failed assertions before its harness wait;
  - two stale Animals tamper definitions;
  - `animals-tab-ui` historical Signals pins (not extended, by the standing rule);
  - **`signals-radioastro-ui` 0b**, which measures `signals.html` growth against `origin/main`. Now that §12A is on main it reads 0 there and fails by construction. It passes on a branch only while that branch's growth is positive and ≤ 7,500 B. This is a historical gate like 19b, left as is.
- **Section findings:**
  - E13 (§6 status line keeps "Playing" after a natural end; wording only);
  - E14 (`S.pool` retention);
  - X14 (`nine-markers` harness error after detection);
  - F11 (synthetic pagehide/pageshow live);
  - L13 (live report reconstruction);
  - A12 (subjective listening);
  - S11, A11, F12, I11, X16 and L12 science limits, shown on the page.
- **Source rechecks due:**
  - NOAA GOES v2-2-2 re-release listed for **18 Dec 2026**: recheck bytes before any rebuild (X15);
  - ScienceBase metadata yearly (F14);
  - ICASA yearly;
  - Zenodo 13220677 v2.0 yearly;
  - the SARAO release page before any rebuild;
  - EarthScope authentication from 15 Dec 2026 (rebuild only).
- **§12A:** 7 B static headroom (`signals.html` 7,493 of 7,500 B; G8 then added +11 B as its own reviewed change, so `signals.html` is now 7,504 B above pre-§12A main; §12A's cap applied to §12A's own growth and was met). The Sgr A* label is a 0.24″ consistency check, not an accuracy claim.
- **G8:** GPT could not resolve the host from its native HTTP check (an access limit, not a live failure). No independent whole-file hash claim is made by GPT.
- **Hub observations (timestamped, not permanent states; separate and uninvestigated):** read at 05:35:33 SAST, 8 Dec: opensky-bbox down, history:drifter-fixes down, firms:recovery down, ships down; drifters OK at that read (HTTP 500 at 19:19:48 SAST, 6 Dec). At 20:38:49 SAST, 7 Dec, ships was degraded and drifters down. *Corrected 8 Dec (GPT's read-only triage, `reviews/2026-12-08-hub-status-readonly-triage-gpt.md`): public `/status` shows the latest logged row per job name, not current health of each published layer. Of these rows, opensky-bbox dates from 31 Oct (before the trip; the accepted OpenSky pause is separate) and history:drifter-fixes from 3 Dec 22:08 SAST (historical; drifter history has since received data). firms:recovery is a separate recovery job; main FIRMS runs were OK. ships' last Mac collection attempt failed (connect timeout), while the published ships envelope stayed ok through the cloud fallback. So these are not four dead feeds; no root cause beyond the Mac connect timeout is claimed, and nothing was investigated or repaired.*
- **OpenSky:** counts and positions are paused while Chad is away (7–27 Dec; the Pi stays home). Accepted. No travel infrastructure work. A more independent home setup is to be assessed after 27 Dec.

## 6. Preserved material (Mac only; never committed or published)

- **§9 ionosphere:**
  - `~/Documents/Mother Earth/_source-data/signals-ionosphere/`: sample 7 files with `SHA256SUMS-sample.txt` (7/7 OK on 7 and 8 Dec); `pending-payload/` r1 (content, WebP, `SHA256SUMS.txt` 3/3); `_previous-r0/`.
  - `_review/2026-12-06-signals-iono-ui-preview-PRIVATE/` (r0) and `…-r1-PRIVATE/` (activation-ready).
  - Before any public release, `check-disabled` must pass with the nine private hashes and `--forbid-pixels <A1 png>`. It passed for §12A (on `39d5122`) and G8 (on `7c4280b`), each with the re-encoded negative control caught.
- **§11:** `_source-data/signals-radio/` (`capture-stats.sh`, never run; `field-inventory.json`). No receiver coordinates, identifiers, names, serial, range figures or address anywhere public.
- **Sources, checkpoints and provenance:** every `_source-data/signals-*` folder, including the §12A MeerKAT header and cutout, and `_preserved/` (bundles and unique-file archives).
- **Correspondence:** `research/signals-correspondence/` (GIRO/LGDC reply and Chad's thanks; Watkins application and signed PDF). Private, off the public repo.

## 7. Cleanup at this close-out (see the handover §10 for the full report)

- **Mac:** 80 files, 81,984,067 B removed:
  - nine finished Signals review packets (71 files, 80,026,585 B), after proving every file committed or inside a filed GPT zip, and archiving the 7 unique files (1,395,906 B tgz, verified 7/7);
  - 6 byte-identical `_sync-preserved` duplicates (1,395,661 B);
  - the duplicate Watkins PDF in Downloads (479,283 B; identical copy kept in correspondence);
  - two temporary index files.
- **GitHub:** seven merged Signals branches. Deletion was **refused** by the session's safety check. That refusal was honoured, so they are listed for Chad.
- **Project:** two superseded docs removed (read first; kept in GitHub).
