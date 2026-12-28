# Night sky: release candidate, revision 2

**ME-052 / SPEC-026 · 24 December 2026 · Claude · for GPT's recheck of R1 to R3, then HOLD.**

| | |
|---|---|
| **Branch** | `night-sky-rc`, from `night-sky-preview` `1bd404dbd41a89f983dece953b9cbf7e35444fff` |
| **Served candidate** | **`6870897d72d13ce03b6d7fac9c4eb4e56bab1675`**. Its served files are frozen; later commits are records and one test control only |
| **Exact head to review and approve** | The tip of `night-sky-rc`, given in the message with this record |
| **Replaces** | Head `16b42ee2`, served `c3e01921`: GPT's review was REVISE R1 to R3 (`reviews/2026-12-24-night-sky-rc-review-gpt.md`, filed unchanged, `9ad4ebe6…06d3`) |
| **Base main** | `b43b68b6e263af92e5fab780c62064044bb652f4`, unchanged |

**Nothing is merged or deployed, and no preview was put online.** Release needs GPT's review of the exact head, then Chad's own Approve line naming it.

> **GPT's focused recheck, 24 December: R1 to R3 PASS** at head `d908290a`, served `6870897d` (`reviews/2026-12-24-night-sky-rc-rev2-recheck-gpt.md`, filed unchanged 28 December). **That is not a release approval.** Still open: Chad's walkthrough, his decision on each check in section 8, and the release-day checks in section 9.

## 1. What this revision changes

| GPT's point | Answer |
|---|---|
| **R1: the 25 December date** | **Removed everywhere it was a claim.** The page, Sources, REGISTER and backlog now give only what the order says: 30 days from release, and silence counts as acceptance |
| **R1: the challenge** | **The filing itself was read** on the pages we rely on, and is now the cited source with page numbers (section 3) |
| **R2: files saved by the preview** | **They reopen, read-only.** Tested on files the real preview wrote, private and shared (section 5) |
| **R3: old failing tests** | **All 452 failures are now listed by name and detail.** Main and candidate match one for one (section 7) |
| **The smallest mirror sum** | Both steps are shown, 37/36 and 1.318 (section 2) |

No feature was added. The journal comparison, placement and design are as reviewed.

## 2. The study, compared

O. R. Hainaut, *Astronomy & Astrophysics* 712, A241, 26 August 2026, [doi 10.1051/0004-6361/202660006](https://doi.org/10.1051/0004-6361/202660006), CC BY 4.0. Read in full in the browser pane against arXiv 2604.09427 v2, which the preview used.

| Displayed | Journal | Result |
|---|---|---|
| Scattered light, Table 1, four futures, two directions | 0.011/0.018%, 0.11/0.15%, 27/37%, 270/370% | Same |
| Scattered light, abstract and text | about 0.01%, 0.1 to 0.2%, 20 to 30%, 200 to 300% | Same |
| Light a telescope cannot pick out | 0.034/0.16%, 0.58/1.5%; mirrors in the text only, 0.7 and 7 times | Same |
| Trail loss | 0.136/0.598%, 5.93/16%, 1.08/2.9%, 3.06/11.9%, 30.6/119% | Same |
| Mirrors in view, as bright as Venus | about 130 and about 1,300 | Same |
| Dark sky, Sun angle, instruments, "may be optimistic", no beam on the observatory | Sections 2.1 to 2.6, 3.1 to 3.4 | Same |
| Good conditions only below −48°, never in summer; 100,000 satellites | Sections 3.4, 3.5 and 4 | Same |

**The mirror mismatch: likely explained, not confirmed.** Figure captions 8 to 10 take each mirror as magnitude −4. Table 1 uses −4.3, which is 1.318 times brighter.

| Mirrors | Table 1 | Number of mirrors | Step 1: number | Step 2: divided by 1.318 | The text says |
|---|---|---|---|---|---|
| Smallest group | 0.19 / 0.27% | 36 in the table, **37** in Fig. 8 | × 37/36 = 0.195 / 0.278% | **0.148 / 0.211%** | 0.15 / 0.21% |
| 5,000 | 27 / 37% | Same | none | **20.5 / 28.1%** | 20 to 30% |
| 50,000 | 270 / 370% | Same | none | **205 / 281%** | 200 to 300% |

Without the first step the smallest group gives 0.144 / 0.205%, which does not round to the text's figures. It needs both.

All six fit. This is our arithmetic. The paper does not say it and we did not ask the author, so **both sets stay, still marked "Not resolved"**.

**New findings from this reading, now on the page**

- For the smallest mirror group, the text's figure for light a telescope cannot pick out is 0.09, and the table's is 0.0086 to 0.014. So the 0.7 and 7 beside it are marked as rough.
- The journal lists a second affiliation for the author, the IAU's dark-sky centre, and two of his reviewers came from there. Both are disclosed. Neither makes the study wrong.
- The study modelled heights of 400 to 1,000 km. The order allows 500 to 1,002 km.

**Not read:** the code. The captions' "V500km" is read as a slip for the paper's own "V550km".

## 3. The US order, checked 24 December

| Kept apart | What we can say |
|---|---|
| **Approval** | DA 26-1273 stands as released on 25 November: in part, with conditions, by one bureau. Effective on release |
| **Acceptance** | The company has 30 days from release to decline the grant as conditioned. No answer in that time is formal acceptance. **The order gives no calendar date, and neither do we.** We found no answer from the company |
| **Challenge** | An Application for Review by three groups, submitted 23 December. A request, not a ruling. We have seen no ruling |
| **Possible change** | **The groups say** the company asked on 21 December for the missed-deadline rule to be removed. We have not seen that request |
| **Deployment** | None claimed. Approved is not launched |
| **Assumed brightness** | The study's assumption. The order requires none |
| **Purpose and benefit** | The purpose is quoted as the order's or the company's. **No measured benefit is held** |

**Why no date.** Thirty days from 25 November falls on Christmas Day. 47 CFR 1.4(j) moves some filing dates that fall on a holiday. Whether that rule governs this licence condition is not established, so no date is stated. **Acceptance must not be assumed because a day has passed.** The order's lines were read again on 24 December in the regulator's text version; the general, holiday and filing-date rules of section 1.4 were read in the eCFR (current to 22 December 2026).

**The challenge, read directly.** [The lawyers' copy](https://earthjustice.org/wp-content/uploads/2026/12/starmind-application-for-review.pdf): 32 PDF pages, 412,948 B, `da922123…5912`, about 17:45 SAST.

| Printed page | What it supports |
|---|---|
| Cover | Title, file number SAT-LOA-20260108-00016, submitted 23 December 2026 |
| 1 | Who asks: DarkSky International, Public Employees for Environmental Responsibility and Environment America. They ask the FCC to review and reverse the order |
| 16 to 18 | Their argument on astronomy. **Not adopted by the page** |
| 23, footnote 44 | **Their statement** about the company's request of 21 December |
| 25 | What they ask: set aside and reverse the order, and require a public-interest analysis, an environmental review and wildlife consultation |
| Certificate | Says it was filed electronically under that file number on 23 December |

- **Also read word for word:** contents, summary, and pages 22, 24 and 26. The rest was searched for words, not read. **The exhibits were not seen.**
- The word "stay" does not appear in the copy's text.
- This is the filers' copy, not the regulator's record. **The regulator's filing system did not load, so other filings may exist.**
- The page takes no view on who is right.

## 4. What changes on the site

| Path | Bytes | sha256 | Change |
|---|---|---|---|
| `night-sky.html` | 4,648 | `ef2ffa80…b47d` | **New** |
| `night-sky.js` | 29,995 | `9f3738e6…577b` | **New** |
| `night-sky.css` | 5,014 | `b5be33b7…5ff3` | **New** |
| `assets/night-sky/investigation.json` | 39,992 | `7bf949ec…c7ac` | **New** |
| `index.html` | 171,740 → 171,905 | `e2075817…2a73` → `d2826d52…edfb` | One link |
| `sources.html` | 268,288 → 271,874 | `a4977e7e…337d` → `93b0f81f…e4f6` | One section, one contents entry |

`index.html` and `night-sky.css` are unchanged since the reviewed candidate. The other 212 paths are identical to main. No hub, collector, schedule or live-layer change.

**Budgets, all met:** script 29,995 of 30,000 B · style 5,014 of 8,000 B · data 39,992 of 40,000 B · four requests after the page, none to another site. **Only 5 B of script and 8 B of data are left.** Repeated phrases and code comments were trimmed to make room; no fact, condition or limit was cut. **If the order's status changes by release day, a small, measured budget increase may be needed. That is Chad's decision.**

**Where the link sits, and why.** In the *Orbital objects* card on the Earth page, beside the satellites it is about, and on Sources. This is the placement in Stage A section 9. The page header has no room for an eighth tab on a phone, and changing it would touch eight pages. **The cost: it is easy to miss.** A *Night sky* entry in the Menu on every page is proposed as a separate later step.

**Release wording.** The preview notice and the search-engine block are gone. The page says it is a dated investigation, last checked on 24 December 2026, and that nothing written there is sent anywhere. The credit, licence link and note of our changes are at the foot.

**Left out:** the unread market-forecast lead. Its terms were never read.

**Fixed while testing:** a blank page if the script failed to arrive; a notice outside any page region; a skipped heading level; a chart that ignored a finger tap; a link too short to tap comfortably.

## 5. Files saved by the preview

**They open directly, frozen.** The page names the file as saved by the earlier preview, says the file is not changed, and lists what is different now.

| Kept | How it was shown |
|---|---|
| **Content** | The test files were written by the real preview, not relabelled. Reopened here, all 13 views show the same text as they did in the preview. Only two of the page's own labels differ |
| **Notes and privacy** | All four notes return with their private or shareable marking. They cannot be edited. The shared file holds two notes and no private text |
| **Saved view** | Opens where it was saved |
| **What changed since** | Six records "changed without a new number", one gone, one new |
| **The file** | Never rewritten or relabelled. An altered file is stopped by name. A damaged file is refused with the reason |
| **Going on from it** | Notes can be carried into a new draft. All are marked "needs another look". Saving makes a **new** file, in the new format, that names the old one |

- **Scope:** the one format the preview used, `mother-earth-investigation/0-draft-3`. Files from both preview revisions were tested. Any other format is refused.
- It works only for opening. The page's own data, and every new save, must be in the release format.
- The checks applied are the same rules the preview used. Nothing was loosened.
- **No break in compatibility is left for Chad to accept.**

## 6. Pins

| | Path | sha256 |
|---|---|---|
| **Manifest**, 218 paths, 35,391 B | `reviews/evidence/2026-12-24-night-sky-rc-r2-manifest.json` | **`b5303977bbaa1277773e770df7335bca8cc13c7aa742c9a5254ab0ca09308904`** |
| **Live verifier**, 26,808 B | `reviews/evidence/2026-12-24-night-sky-rc-r2-live-verify.js` | **`e443a3119ce52dc9d9b22fe245ed2c3a7a53dc9a7134240640dbb5ba356029d0`** |
| Base, still in force for main, 214 paths | `reviews/evidence/2026-12-23-me015-fixes-rc-manifest.json` | `100717bcc6bbdc7364c007c5ff0b91845adce7a6189583d4a1faba0fac416842` |

- Written from a clean export of the served candidate by `phase1/signals/release_manifest.mjs`, which now also covers `assets/night-sky/`. Its check there: equal, 4 added, 2 changed, 0 removed.
- **Verifier on a local copy: 218 of 218.** Changing any of the six files fails exactly that file. Changing the manifest is caught too. Script and output: `reviews/evidence/2026-12-24-night-sky-rc-r2/`.
- **Superseded, kept as history:** the first candidate's manifest `480a6519…0ed7` and verifier `2b31acf7…5c7c`. Do not use them.

## 7. Tests on the frozen files

Run by Claude on 24 December, on a clean export of the served candidate, in Claude's Linux container. Full output: `reviews/evidence/2026-12-24-night-sky-rc-r2/test-run.txt`.

| Suite | Where it ran | Result | Deliberate breaks caught |
|---|---|---|---|
| `rules.test.mjs`: records, figures, privacy, fingerprints, budgets, the order's wording | Node | **87 / 0** | 18 of 18 |
| **`legacy.test.cjs`: files saved by the preview (new)** | Node and Chromium | **108 / 0** | 9 of 9 |
| `page.test.cjs`: the whole journey, keyboard, four widths, contrast | Chromium | **180 / 0** | 18 of 18 |
| `site.test.cjs`: ways in and back, a missing part, an old cached copy, rollback | Chromium, local server | **36 / 0** | 4 of 4 |
| `access.test.cjs`: audit on nine views at two widths, emulated touch, high contrast | Chromium, axe-core 4.14.1 | **31 / 0** | 2 of 2 |
| `engines.test.py`: the journey, a preview file, real zoom at 200% and 400% | **Firefox 153.9 ESR** | **43 / 0** | 1 of 1 |
| The same, without zoom | **WebKitGTK 2.52.6** | **32 / 0** | none run |
| `single.test.cjs`: the try-it copy, a preview file included | Chromium, locked-down frame | **30 / 0** | 2 of 2 |

One page control had to be pointed at a reworded line after the main run. It was then run again and is caught; the served files did not change.

### Older site suites

**Pass on the candidate:** `orbital-ui` 38, `orbital-browser` 113, `mobile-pass` 131, `signals-nav` 3,886, `brand-ui` 2,204, `desktop-overflow` 286. Same totals as main.

**Fail on main and on the candidate. Carried failures, not passes:**

| Suite | Failures on each | What fails, and what was found |
|---|---|---|
| `ux-round1` | 1 | "Core layers still on by default". It expects four switches to be on. **Earthquakes, fires, ships and forest are all off** when the page opens |
| `kept-ui` | 3 | The three "World View" checks: collecting, switched off, unreadable. **The panel they read is not open**, so each gets nothing |
| `tides-nav` | 448 | **Two checks, 224 times each.** "Six tabs in order" finds seven, and "Menu lists seven items" finds eight. The extra one is SIGNALS both times |

- **All 452 were compared by name and by detail.** None is only on main, none only on the candidate, and none differs in detail. List: `reviews/evidence/2026-12-24-night-sky-rc-r2/carried-failures.json`.
- **Correction:** the first record said the logged failures were the same. For `tides-nav` that rested on 30 of 448, because the suite prints only its first 30. For this run a temporary copy printed them all, and copies of the other two printed what they saw. No check was changed.
- **The old ME-013 guard** wants exactly five files changed since `fca4195c`. Main already has eight, and the candidate twelve. **It is false on main too.** It was not widened, and its browser suite was not run on main or on this revision. `reviews/evidence/2026-12-24-night-sky-rc-r2/me013-scope-guard.txt`.
- None of these was repaired.

## 8. Not tested, and not passed

**Nothing here is waived.** Each row needs Chad's own decision.

| | Why | Proposal |
|---|---|---|
| **Real phone, real touch** | None reachable, and no preview may go online | Chad to decide. If deferred: named in ME-014, not marked passed |
| **Safari itself, macOS or iPhone** | WebKitGTK shares its engine family; it is not Safari | Same |
| **A screen reader with a person** | The audit is automated and cannot judge how it reads aloud | Same |
| **Readers: a child, a parent, an older reader** | Chad arranges it | GPT and Claude both suggest a short walkthrough by Chad **before** release: the conditional figures, then saving and reopening. Chad then decides on the wider group |
| **A second physical machine** | Reopening was tested in clean browser profiles on one machine | Chad to decide |
| **GitHub Pages delivery** | Only a local server with its cache rule was used | The live verifier covers it after release |
| **Night-sky link with the live globe and hub running** | The site test blocks them | Short smoke after release |

## 9. Before Chad approves: check again on the day

1. **The order:** has the company answered, has the Commission ruled, has anything been changed or filed? Record where we looked and what did not load. Do not read silence, or a page that will not open, as an answer.
2. **The page's date line.** If anything has moved, the wording must change, and the candidate with it.

Both affect facts on the page. A new candidate would need a new manifest and GPT's recheck.

## 10. Rollback

1. `git revert -m 1 <merge commit>` on a branch. Release it only on Chad's own Approve line.
2. The pins `100717bc…6842` and `976b17d1…9845` then apply: 214 of 214.
3. The four new addresses return "not found", and the link goes with them. Tested locally.
4. Notes in a visitor's browser stay there. Files already saved still open in the try-it copy.

## 11. The website and the try-it copy are different things

| | Website page | Try-it copy |
|---|---|---|
| **What** | `night-sky.html` and its parts | One file, `night-sky-try-it.html` |
| **Identity** | The manifest above | 80,767 B, `2c61c473955bc0f9bea322704fa53cd359688b68334b900e0e47305b8af9b627` |
| **Served or in the manifest** | Yes, after release | **No.** It is a convenience copy in the review packet |
| **Built by** | `phase1/night-sky/build.mjs` | `phase1/night-sky/build-single.mjs`, from this branch |
| **Updates** | With each release | Never |

Its full journey is still unconfirmed in the Claude desktop app and on phones. GPT's earlier PASS was for the preview's copy, `451e32d5…7630`. The first candidate's copy, `c515402f…056b`, is replaced.

## 12. Commands

- `git archive 6870897d | tar -x -C <dir>`, copy the manifest in, then `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-23-me015-fixes-rc-manifest.json --out reviews/evidence/2026-12-24-night-sky-rc-r2-manifest.json --check`. An export of the branch tip works as it is.
- `node phase1/night-sky/rules.test.mjs` · `legacy.test.cjs` · `page.test.cjs` · `single.test.cjs [file]` · `site.test.cjs <export of main>` · `access.test.cjs` · `engines.test.py`. Each file's first lines say how to run it.

**Personal material:** none is in the page, data, tests, pictures or records. ME-017 is separate, private and unapplied. **Rain:** CHRISTMAS HOLD, `T0 = null`; return checks and Chad's fresh explicit run go required.

**HOLD** for GPT's recheck.
