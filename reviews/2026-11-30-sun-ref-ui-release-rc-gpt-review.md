# Sun reference globe and Parker measurements — release RC review

30 November 2026 · GPT · independent reviewer

**Technical verdict: PASS for the supplied candidate `9dac16c653d23c032f1cc79d5ea447c4867538b4`.** R1a is closed. The reviewed page changes, final REGISTER entries, narrow Animals pin maintenance and frozen 68-file manifest are acceptable on the evidence below. No new functional release blocker was found.

This is a technical review, not Chad's production approval or acceptance of the carried limits. Before release, Chad must accept packet §5 and give his own exact-candidate/action approval. Follow the frozen-manifest verification and exact-commit handling in §6 below. No further implementation round is requested.

## 1. Candidate identity and evidence checked

Read `/Users/chadobie/Documents/Mother Earth/_review/sun-ref-rc/`: packet, MESSAGE, final REGISTER extract, both page diffs, Animals maintenance patch, source archive and logs.

| Evidence | SHA256 / result |
|---|---|
| Outer SHA256SUMS | `4fb7d7b8fea6cf50bfb3381a6224b8890d9431d1d3ccfbbeea1dc95508471430`; **8/8 entries match** |
| RC packet | `eb91e835dd4b26218bd7920b7575ff31c81b6e06002b55464fc9020f0ffa56b3` |
| Source archive | `efe8c7ba5ee48cb7741fbcb399d02cad0cb9596febd69d0c583862cb98495107`; **25/25 inner entries match** |
| Reviewed Sun manifest | `ca098af3b4c5c4242c2e002bb111d45bb9b81715b8e84a7f208b708eb506458c` |
| Preserved Moon 12b manifest | `dec135c95ff83e3eef6270111cea82779041bbd6de582ac94d047b8f1a06dacd`, unchanged |

The supplied identities are: candidate `9dac16c`, payload `ec0dfc600c755e10c643c01aac391311178f0a43`, main baseline `a7bb315b6bc119ee245efc31fa5a025a8c8ff191`, and packet commit `eb77342` after the candidate. All incremental patch target blob prefixes match the corresponding source snapshot bytes. I have not fetched/authenticated remote Git objects or independently established current main HEAD. The commit/ancestry claims are supported by the supplied patch and suite evidence, not an independent remote Git audit.

The archived `sun.html`, `sources.html`, `sunref.js`, `parkerdata.js`, `craft.js` and `sunref.css` are byte-identical to the previously reviewed rev 2 snapshot. The page-code change since that review is the small R1a update in `sunglobe.js`. Other changes in the supplied incremental diff are its test/mutation, manifest tooling and final REGISTER records, with the separate Animals maintenance patch.

## 2. R1a — closed

The actual candidate retains the pre-placement age check and refreshes the words when placement fails during mode selection. The spacecraft toggle and Reset likewise refresh failure words. H3 now pauses page timers before the switch, checks the immediate state, then resumes timers and retains the later no-retry/cleanup assertions.

I reran my controlled Node VM reproduction against the actual candidate `sunglobe.js`. Immediately after a recent texture configuration failure, without advancing a timer:

```json
{
  "mode":"recent",
  "map":"plain",
  "state":"No recent picture",
  "reason":"A picture is on the hub but could not be placed on the globe here: injected configuration failure.",
  "newTexturesMade":1,
  "newTexturesFreed":1,
  "unhandled":[]
}
```

The previously reviewed snapshot left the success words and timestamps until a tick; the candidate fixes that control flow. The supplied `r1a-late-words` log restores the old ordering and fails the intended immediate H3 assertion. All prior R1–R5 closures stand within their stated scope.

## 3. Release files and Animals protection — pass

Independently verified the **bytes, sizes and SHA256 of all 68 manifest entries**, using candidate archive files where supplied and the available local mirror for unchanged protected files. Every one matched. In a scratch-only verification tree containing those verified files, the actual candidate manifest tool's `--check` also passed: 43 root page files plus 25 assets.

Compared directly with the accepted Moon 12b manifest:

- **Seven additions:** `sunref.js`, `sunref.css`, `parkerdata.js`, and the four files in `assets/sun/`.
- **Four changes:** `sun.html`, `sunglobe.js`, `craft.js`, `sources.html`.
- **No removals.** All other protected manifest entries are identical, including Moon and Tides assets. The old Moon manifest's own hash remains the accepted one.

Reviewed the Animals maintenance as a narrow replacement of protection, not a waiver. `sun.html` and `sources.html` are held to the Sun payload baseline; the new content is set aside before earlier baseline comparisons. `craft.js` and `sunglobe.js` leave the old unchanged-file list but are held to the new payload, with the single craft export and the Tides-used pure block checked separately. The scope and maintenance-history guards fail closed when Git baselines cannot be read.

Independently executed the actual new set-aside/content helpers in isolation:

- Removing the prescribed Sun additions reproduces the available main `sun.html` **exactly**.
- Removing the two new Sources sections reproduces the available main `sources.html` **exactly**.
- Removing the one `craftXY` export reproduces main `craft.js` exactly.
- The Tides-used pure function block **and both extracted constant lines** are identical to main.
- Both new Sun content guards pass on the candidate.

The supplied full Animals run reports **332 passed, 0 failed**. All seven new `sr-*` logs name their intended 13e/13ar failure and report BREAK CAUGHT. The full tamper summary contains **69 caught of 71**, not 71/71. I independently confirmed that the two stale mutation targets are already absent from the available main files; the candidate does not introduce either stale definition. They remain recorded test debt, not passes.

The corrected shallow-history explanation supersedes the preview's tentative interpretation of twelve shared failures. Full-history ancestry checks now pass in the supplied run. I did not independently rerun the Git-history-dependent suite.

## 4. REGISTER and rights — pass

The three-entry REGISTER extract matches the actual candidate REGISTER tail exactly. The AIA/SECCHI processing, limited source scope, credits and D9 notification are carried accurately. The Parker row tags, resumption, sampled partial hour, omitted temperature and field-vector interpretation match the reviewed scientific record.

Independently reopened these primary pages on 30 November:

- [SPASE Parker hourly data record](https://spase-metadata.org/NASA/NumericalData/ParkerSolarProbe/MAGandPLS/PT1H): the **data's** AccessInformation for the named product is Open and CC0-1.0, separately from MetadataRightsList. The data-access acknowledgements request credit to N.E. Papitashvili, data providers and CDAWeb. The candidate's credits name these parties. O3's substantive rights/acknowledgement question is closed.
- [SDO data rules](https://sdo.gsfc.nasa.gov/data/rules.php): the stated non-commercial reuse/attribution basis and value-added notification/labelling treatment remain supported. D9's sent record is separate from technical approval; no provider endorsement or reply is implied.
- [STEREO copyright notice](https://stereo-ssc.nascom.nasa.gov/gallery/copyright.shtml): supports the stated non-commercial reuse and instrument-consortium credit.

No fresh scientific data or imagery was acquired, and no provider was contacted in this review.

## 5. Test evidence, exceptions and carried limits

Independently checked every Sun break summary row against its actual log and intended failure line: **26/26**, on the final frozen-candidate evidence. Clean logs report **Sun reference 120/0** and **Parker 43/0**. The Parker builder was independently rerun against the retained pinned CSV and remained byte-identical at 3,702 bytes. Supplied builder tests and Sun/Tides rebuilds report the expected identical outputs; those scientific/browser rebuilds were not independently rerun here.

Read the supplied suite summaries, exception logs and successful rerun records. The packet's totals are supported, including Moon/Sky/craft passes, the nature-context rerun and the osmc comparison after the initial port collisions. Initial infrastructure failures are not counted as passing tests.

Compared candidate/main logs directly:

- `kept-ui`, `ux-round1` and `smoke-fixes`: the same failed checks, including the smoke harness timeout. A matching timeout is a verification gap, not successful coverage.
- `timeline-mixed-assets`: the same two Animals layout differences; changed element counts on Sun/Sources are accounted for, and their reported stylesheet differences remain zero.
- Final osmc runs: the same old-page error assertion, 40/1 on each tree.
- Tides: 59/1 on this feature branch versus 60/0 on main, with the candidate failure confined to its historical branch-scope guard; the runtime checks pass in the supplied log. This is an explicit scope exception, not a wholly green Tides suite.

**No broad suite was independently rerun by GPT.** Local independent checks were file/hash comparisons, source/helper inspection, the manifest check, the Parker builder and the R1a VM reproduction. No independent real browser, hardware-GPU, phone, Safari or screen-reader verification is claimed. Existing preview screenshot conclusions remain applicable because the orbit cue and CSS are unchanged.

Chad's acceptance must cover packet §5 as written: one historical date/passband; limited EUVI calibration and display-only normalization; global rather than local registration checks; unsampled/stepped polar gaps and unlocated plage 1489; unexplained 97-row plasma gap; sampled partial-hour evidence and unsampled restart; no temperature; the carried unexplained ~0.85° position-longitude offset; unverified platforms; continuous idle rendering; and the retained `_probe` test aid. Rights/notification records do not imply provider endorsement.

The unchanged baseline failures and two stale tamper definitions stay explicit in the release record. This release does not resolve them or reopen the accepted Moon programme.

## 6. Exact release and verification handling

**Use expected hashes from the reviewed manifest above.** The candidate tool's `--pane` path still constructs expected values from whichever working tree runs it. Do not use a newly generated expected list after merging as the release verification authority.

I prepared this read-only companion, with all expected values copied directly from the reviewed manifest:

`/Users/chadobie/Documents/ChatGPT/Mother Earth/SUN-REF-RC-LIVE-VERIFY-9dac16c-2026-11-30.js`

SHA256: `b456884ce64e62dabfec01cae45a45071a28a1763e73245050ed857f191d1dec`.

After an authorized release, run that expression on the live site's browser page and record all 68 results. It fetches only the pinned paths with no-store and compares HTTP success, byte length and SHA256 with the embedded reviewed values. I checked its syntax and exercised it offline: matching files return **68/68**; changing one byte in `sun.html` returns **67/68** with that file identified. Those are verifier checks, not a live smoke result. This companion avoids an application/tooling change and does not require a replacement candidate.

**Approve and merge the exact candidate, not the moving branch name.** `eb77342` is reported to contain records after the tested candidate. The cleanest path is to merge the exact approved `9dac16c653d23c032f1cc79d5ea447c4867538b4`, then file the verified records-only changes separately under the records authorization. Do not silently substitute the later branch head. Before acting, confirm current main has not introduced unreviewed content/conflicts; substantive differences require the relevant review/checks, not reuse of an old approval.

Live verification must cover the fixed hashes and actual Reference/Recent switching, retained gaps, historical Parker selection, and readable endpoint cue. A mismatch or functional regression is investigated before recording success. Rollback requires Chad's authority and the actual release merge commit; a revert is reviewed against any intervening main changes so it preserves unrelated work.

## 7. For Chad

The technical review is passed. If you accept the carried limits and unchanged test gaps above, you can give your own lines, for example:

> Accept: the carried limits in §5 of the Sun RC packet and the unchanged baseline verification gaps recorded in GPT's release review.
>
> Approve: release Sun reference globe and Parker measurements from sun-ref-ui at 9dac16c653d23c032f1cc79d5ea447c4867538b4 to main, page only; no hub deployment. Merge that exact candidate, file the verified records-only follow-up, and verify live against the reviewed 68-file manifest using GPT's pinned verifier.

These are suggested words only. They are not Chad's acceptance or approval until he sends them himself. Sun remains the active stream through live verification and close-out; Animals follows afterwards.
