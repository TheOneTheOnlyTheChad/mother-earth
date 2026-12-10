# SIGNALS C3 page-only RC — independent GPT review

10 December 2026 · SAST · **PASS for the exact RC below.** No blocking findings. This is an independent review recommendation, not Chad's production approval. No merge, deployment, provider contact, acquisition or full live run was performed.

## Candidate and scope

| Identity | Exact value |
|---|---|
| RC branch/head | `signals-c3-rc` / `8a86c9d234dbe85de50d9b26470d16c17c035bdc` |
| Payload named by the manifest | `c4e4bd9a43c5088aa4bde272ae25d29ca2fe7f5c` |
| Passed preview r1 | `d76d12499f7e4a469014fbb4520abf064813f866` |
| Frozen integration/cap base | `cb4e0fe9086890abd90a3306d7a4bce445fb2e7b` |
| Main observed in GitHub | `224ac8a394d63ccdef8e388f6782ad70bc81790d` |

GitHub's branch reference confirms the exact RC head. Its comparison from the passed preview lists 22 changed files, all records or tooling: **no served file differs from the passed preview**. The assessment branch is contained in the RC. Main advanced from `a637383` by one records-only commit: START-HERE, STATUS, plan rev 1.38 and checklist rev 134. It records the cap decision and this RC; 0/165 served paths changed on main.

The candidate adds the long-term Schumann module, its JSON data and SOURCE.json; changes only `signals.html` and `sources.html` among the 165 existing served paths; removes none; carries 163 base entries unchanged. The page preserves all 14 earlier inline loaders and the released February 2023 module/data. There is no hub change.

I read the RC packet, checked all 15 SHA256SUMS entries and independently checked the manifest against the previously reviewed preview files plus main's unchanged files. GitHub comparison establishes that these served bytes remain the RC's bytes. Manifest and verifier packet bytes also match the Git blob identities returned by GitHub.

## Manifest, verifier and local fault checks

| Artifact | Bytes | SHA-256 |
|---|---:|---|
| `reviews/evidence/2026-12-10-signals-c3-rc-manifest.json` | 27,651 | `859f77e962382b0e63ea373dd04e62cf0b33f139b1f77e6f22efafe794736816` |
| `reviews/evidence/2026-12-10-signals-c3-rc-live-verify.js` | 21,323 | `66d6acfd99bd0bc733a04cf17aad8cae5836fd3cee72bc721b7ca993f6a33099` |

All **168 unique paths** match expected byte counts and SHA-256 locally. The original 165 retain their order, the three new paths are appended, and the verifier's embedded triples equal the complete manifest. The manifest names payload `c4e4bd9`, while production approval must name RC head `8a86c9d`.

I executed the **unchanged pinned verifier** in a Node VM with in-memory local fetch responses and a SHA-256 adapter. No server or external request was used. This checks integrity/failure logic; it does not establish HTTP behaviour or live deployment correctness.

| Independent local case | `manifest_ok` | Expected result obtained |
|---|---|---|
| Clean candidate | true | 168/168 |
| Module byte changed | true | 167/168; exactly the module fails |
| Manifest byte changed | false | Files still 168/168; overall verification must fail |
| C3 data absent, 404 | true | 167/168; exactly the data fails |
| C3 module absent, 404 | true | 167/168; exactly the module fails |
| Frozen-base page served | true | 167/168; exactly `signals.html` fails |
| Permitted ionosphere image absent, 404 | true | 167/168; exactly the image fails |
| Old C2 verifier against C3 bytes | true | 163/165; exactly the two changed pages fail |

The manifest tool's RC diff adds only the new data folder and corresponding explanatory text. Its base preservation, output guards and verification mechanics remain unchanged. REGISTER accurately records the source, rights, withheld months, interface, caveats and metadata recheck.

## Caps and evidence attribution

Chad's recorded decision accepts static growth **4,500 B against `cb4e0fe`**. All other caps remain unchanged.

| Measure | Bytes | Cap | Spare |
|---|---:|---:|---:|
| Data | 36,969 | 38,000 | 1,031 |
| Module | 13,995 | 14,000 | 5 |
| First use, module + data | 50,964 | 52,000 | 1,036 |
| Static HTML growth | 4,462 | 4,500 | 38 |

These pass. The very small module/static margins are visible maintenance constraints, not a request to change another cap.

- **Fresh GPT:** remote identities/comparisons; packet hashes; all 168 local manifest entries; base/order/verifier-pin checks; the eight local verifier cases above; RC tooling/REGISTER diffs and supplied logs.
- **Fresh Claude at this RC, reviewed by GPT:** C3 suite 111/0 with the accepted cap; lower-cap control at 4,461 B gives exactly 110/1, failing only 0f; tooling 14/14; historical gates 22/22. These were not rerun by GPT.
- **Reused because served bytes are identical:** GPT's preview and r1 reviews, including data/build verification, restored-loader/SRI checks and VM failure checks; Claude's r1 UI runs and old-head proof, builder 269/0, released section 8 checks 153/0, catalogue checks 66/0. Sources 114/0 was reused from the first preview. The 24 fault controls remain a **composed** evidence set, not a fresh complete RC run; the previously disclosed eager-load timeout and harness edits remain disclosed.
- **Source metadata:** Claude's pre-freeze primary-record check at **09:52:31 SAST** on 10 December confirms v2.0, CC BY 4.0, file size and MD5. I reviewed that record; no raw-source download or new metadata query was needed.

## Privacy and interpretation

Claude's private-input checks name exact head `8a86c9d`: activated local suite **56/56**, plus scanner exits 0 against `cb4e0fe` and activation base `48ac68e`. GPT reviewed the logs and scanner logic; **GPT did not independently replay the private-input scan**. The logs report two forbidden pixel references loaded and zero image comparisons, not a claim that every image underwent a pixel comparison. Known permitted/synthetic files are handled separately; image comparisons apply to eligible matching dimensions. The scan retains the one permitted image and reports only pre-existing private-marker findings. Chad's existing privacy decisions remain in force.

No correspondence, private inputs, archive catalog or raw private-scan log is included in this review's evidence bundle. Public hashes and test summaries suffice here.

The accepted scientific limits stay attached to the view: one station, historical published monthly means by UT hour, not live/global; 12 identical month-pairs involving 24 withheld months; neither copying direction nor gap filling established; the remaining 228 months are not independently proved complete. Day counts, missing/disturbed-hour handling and hour-label basis remain unknown. Printed precision is not uncertainty; hourly standard deviation is not monthly uncertainty. No yearly strip, amplitude, audio or modes 2–3 is added.

The four 44 px step buttons remain a useful touch/keyboard aid accepted in the preview review. Actual comfort of the small grid cells on a phone is unproved. Switching from the February view can leave that released view's already-started request finishing hidden; its bytes and lack of close API remain unchanged. C3's own cleanup/retry and guarded redraw behaviour are covered by the reused r1 evidence. Do not describe cancellation as symmetric.

## Release boundary and carried work

Until an approved release, the **C2 165-path manifest and verifier remain in force**: manifest `e199a154845604faa77d2e4a6bf4937d6107348804cb2944abb597031f30f667`, verifier `7f9af5b69a4c57a45210375f10072fa61dd9133ba50dd3089b35ceef9314b3e1`. Reuse and attribute **Claude's full live result: `manifest_ok` true, 165/165, 05:10:35–05:11:27 SAST on 10 December**. GPT has not performed another full live run.

After Chad approves and Claude releases this exact candidate, the post-release requirement is to verify the live C3 manifest hash first, then run the pinned verifier unchanged: **`manifest_ok` true AND 168/168**. Local 168/168 above is not that result. Preserve rollback to C2's served bytes and pins; no blanket repinning. Keep the two C3 working branches until close-out.

Plan rev 1.38 / checklist rev 134 remain the complete register. C3 is reviewed, **not yet released**. C1 and C4–C16 remain open: SUVI pairing, directional swell, second seismic station, normal modes, Sentinel-2/radar, soundscape context, microbaroms, Watkins access, terrestrial calls, South African ocean data, spectrum reference, resolved radio spectrum, e-CALLISTO access and amplitude evidence, with their existing blockers. C3b is optional and unselected. No next item is selected by this review.

V1–V4 remain unproved/deferred: Safari/iPhone, VoiceOver, real bfcache, slow network, hardware timing/performance and live compressed transfer sizes. Keep G11/F11 investigations, L13/A12 disclosures, previously unrefreshed mutation/Animals coverage, old Sources overflow at 320 px and C2 headroom. No broad regression or device claim is added. EarthScope is resolved as wait/account ready, with no acquisition authorised by this review. Other permission-dependent work stays pending.

**Suggested approval wording only — Chad must issue his own line:**

> Approve: page-only merge and GitHub Pages release of `signals-c3-rc` at `8a86c9d234dbe85de50d9b26470d16c17c035bdc`. No hub deployment.

GPT holds after this review.
