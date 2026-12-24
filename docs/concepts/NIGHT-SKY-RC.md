# Night sky: release candidate

**ME-052 / SPEC-026 · 24 December 2026 · Claude · for GPT's independent release review, then HOLD.**

| | |
|---|---|
| **Branch** | `night-sky-rc`, from `night-sky-preview` `1bd404dbd41a89f983dece953b9cbf7e35444fff` |
| **Served candidate** | **`c3e01921a72c9eb1dedb08e8c946a52fd3d6c6c8`**. Its served files are frozen; later commits are records only |
| **Exact head to review and approve** | The tip of `night-sky-rc`, given in the message with this record |
| **Base main** | `b43b68b6e263af92e5fab780c62064044bb652f4`, unchanged |

**Nothing is merged or deployed, and no preview was put online.** Release needs GPT's review of the exact head, then Chad's own Approve line naming it.

## 1. In short

- **The journal version agrees with every figure we show.** The two sets of mirror figures still differ in it. We found a likely reason, marked it as our own working, and kept both.
- **The US approval is now under challenge.** Three groups asked the full Commission on 23 December to overturn it. The page says so.
- **The page is wired into the site:** one link on the Earth page, one section on Sources, and full manifest cover.
- **It now runs in Firefox and in WebKit,** as well as Chromium. No real phone, no Safari itself and no screen reader was used.
- **Two things must be checked again on release day** (section 8).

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

| Mirrors | Table 1 | Divided by 1.318 | The text says |
|---|---|---|---|
| 36 or 37 | 0.19 / 0.27% | 0.148 / 0.211% *(with 37, as in Fig. 8)* | 0.15 / 0.21% |
| 5,000 | 27 / 37% | 20.5 / 28.1% | 20 to 30% |
| 50,000 | 270 / 370% | 205 / 281% | 200 to 300% |

All six fit. This is our arithmetic. The paper does not say it and we did not ask the author, so **both sets stay, still marked "Not resolved"**.

**New findings from this reading, now on the page**

- For the smallest mirror group, the text's figure for light a telescope cannot pick out is 0.09, and the table's is 0.0086 to 0.014. So the 0.7 and 7 beside it are marked as rough.
- The journal lists a second affiliation for the author, the IAU's dark-sky centre, and two of his reviewers came from there. Both are disclosed. Neither makes the study wrong.
- The study modelled heights of 400 to 1,000 km. The order allows 500 to 1,002 km.

**Not read:** the code. The captions' "V500km" is read as a slip for the paper's own "V550km".

## 3. The US order, rechecked 24 December, 16:10 to 16:40 SAST

| Kept apart | What we can say |
|---|---|
| **Approval** | DA 26-1273 stands as released on 25 November: in part, with conditions, by one bureau |
| **Acceptance** | No answer from the company was found. It has 30 days, **to 25 December**. The order says silence counts as formal acceptance |
| **Challenge** | An Application for Review to the full Commission, dated 23 December, by DarkSky International, Environment America and Public Employees for Environmental Responsibility. It asks for the order to be set aside. No ruling seen. It does not ask for a stay by that name |
| **Possible change** | The groups say the company asked on 21 December for the missed-deadline rule to be removed. We have not seen that request |
| **Deployment** | None claimed. Approved is not launched |
| **Assumed brightness** | The study's assumption. The order requires none |
| **Purpose and benefit** | The purpose is quoted as the order's or the company's. **No measured benefit is held** |

**How far this reaches**

- The challenge was read through a summarising fetch of the filing and of the groups' notice, **not word for word**. Their site refused the browser pane.
- The FCC's filing system never finished loading, so its own record was **not seen**. Other filings may exist.

## 4. What changes on the site

| Path | Bytes | sha256 | Change |
|---|---|---|---|
| `night-sky.html` | 4,648 | `8f3a5b9f…c596` | **New** |
| `night-sky.js` | 29,954 | `bbbabd94…4f13` | **New** |
| `night-sky.css` | 5,014 | `b5be33b7…5ff3` | **New** |
| `assets/night-sky/investigation.json` | 39,986 | `daa49bd8…098f` | **New** |
| `index.html` | 171,740 → 171,905 | `e2075817…2a73` → `d2826d52…edfb` | One link |
| `sources.html` | 268,288 → 271,382 | `a4977e7e…337d` → `5a694ec6…f2c6` | One section, one contents entry |

The other 212 paths are identical to main. No hub, collector, schedule or live-layer change.

**Budgets, all met:** script 29,954 of 30,000 B · style 5,014 of 8,000 B · data 39,986 of 40,000 B · four requests after the page, none to another site. **Only 46 B of script and 14 B of data are left**, so any added wording means cutting some.

**Where the link sits, and why.** In the *Orbital objects* card on the Earth page, beside the satellites it is about, and on Sources. This is the placement in Stage A section 9. The page header has no room for an eighth tab on a phone, and changing it would touch eight pages. **The cost: it is easy to miss.** A *Night sky* entry in the Menu on every page is proposed as a separate later step.

**Release wording.** The preview notice and the search-engine block are gone. The page says it is a dated investigation, last checked on 24 December 2026, and that nothing written there is sent anywhere. The credit, licence link and note of our changes are at the foot.

**Left out:** the unread market-forecast lead. Its terms were never read.

**Fixed while testing:** a blank page if the script failed to arrive; a notice outside any page region; a skipped heading level; a chart that ignored a finger tap; a link too short to tap comfortably.

**Saved files.** The release uses format `mother-earth-investigation/1`. A file saved from the *preview* is refused here with a reason, and still opens in the earlier try-it copy.

## 5. Pins

| | Path | sha256 |
|---|---|---|
| **Manifest**, 218 paths, 35,314 B | `reviews/evidence/2026-12-24-night-sky-rc-manifest.json` | **`480a65192d5c86ca85edb227f0a671f31a14c132e526a1fd62e0b68dcbd80ed7`** |
| **Live verifier**, 26,802 B | `reviews/evidence/2026-12-24-night-sky-rc-live-verify.js` | **`2b31acf7c1f65b08d98e1878c2384b8c33745ea01d9e0a5e7da651da27295c7c`** |
| Base, still in force for main, 214 paths | `reviews/evidence/2026-12-23-me015-fixes-rc-manifest.json` | `100717bcc6bbdc7364c007c5ff0b91845adce7a6189583d4a1faba0fac416842` |

- Written from a clean export of the served candidate by `phase1/signals/release_manifest.mjs`, which now also covers `assets/night-sky/`. Its check there: equal, 4 added, 2 changed, 0 removed.
- **Verifier on a local copy: 218 of 218.** Changing any of the six files fails exactly that file. Changing the manifest is caught too. Output: `reviews/evidence/2026-12-24-night-sky-rc/verifier-local-run.json`.

## 6. Tests on the frozen files

Run by Claude on 24 December, on a clean export of the served candidate, unless marked. Full output: `reviews/evidence/2026-12-24-night-sky-rc/test-run.txt`.

| Suite | Where it ran | Result | Deliberate breaks caught |
|---|---|---|---|
| `rules.test.mjs`: records, figures, privacy, fingerprints, budgets | Node | **84 / 0** | 18 of 18 |
| `page.test.cjs`: views, Back and Forward, save, share, reopen, damaged files, keyboard, four widths, contrast | Chromium | **180 / 0** | 18 of 18 |
| `site.test.cjs`: ways in and back, a missing part, an old cached copy, rollback | Chromium, real local server | **36 / 0** | 4 of 4 |
| `access.test.cjs`: accessibility audit on nine views at two widths, emulated touch and rotation, high contrast | Chromium, axe-core 4.14.1 | **31 / 0** | 2 of 2 |
| `engines.test.py`: full journey, file reopened, keyboard, widths, **real page zoom at 200% and 400%** | **Firefox 153.9 ESR** | **41 / 0** | 1 of 1 |
| The same, without zoom | **WebKitGTK 2.52.6** | **30 / 0** | none run |
| `single.test.cjs`: the try-it copy | Chromium, locked-down frame | **28 / 0** | 2 of 2 |

All of it ran in Claude's Linux container. Touch and rotation are emulated. The audit leaves colour contrast for judgement; `page.test.cjs` measures that itself, at 4.5 or more.

**Existing site suites that cover the two changed pages, run on main and on the candidate:**

| Suite | Main | Candidate |
|---|---|---|
| `orbital-ui` · `orbital-browser` · `mobile-pass` | 38/0 · 113/0 · 131/0 | Same |
| `signals-nav` · `brand-ui` · `desktop-overflow` | 3,886/0 · 2,204/0 · 286/0 | Same |
| `ux-round1` · `kept-ui` · `tides-nav` | 33/**1** · 18/**3** · 2,434/**448** | Same counts, and the same logged failures |
| `me013-ux-tidy` | Did not run: the main export had no Git history | 121/**1** |

The failures in the third row are **carried from main, not passes**, and were not investigated here. The `me013` failure is a historical check that only five named files had changed since an older release; its list includes files changed by later releases as well as this one.

## 7. Not tested, and not passed

| | Why | Proposal |
|---|---|---|
| **Real phone, real touch** | None reachable, and no preview may go online | Defer to a check after release, on Chad's acceptance (ME-014) |
| **Safari itself, macOS or iPhone** | WebKitGTK shares its engine family; it is not Safari | Same |
| **A screen reader with a person** | The audit is automated and cannot judge how it reads aloud | Same |
| **Readers: a child, a parent, an older reader** | Chad arranges it | Chad to choose: before release, or after |
| **A second physical machine** | Reopening was tested in clean browser profiles on one machine | Defer |
| **GitHub Pages delivery** | Only a local server with its cache rule was used | The live verifier covers it after release |
| **Night-sky link with the live globe and hub running** | The site test blocks them | Short smoke after release |

## 8. Before Chad approves: check again on the day

1. **The order:** has the company answered, has the Commission ruled, has anything been changed or filed?
2. **The page's date line.** If anything has moved, the wording must change, and the candidate with it.

Both affect facts on the page. A new candidate would need a new manifest and GPT's recheck.

## 9. Rollback

1. `git revert -m 1 <merge commit>` on a branch. Release it only on Chad's own Approve line.
2. The pins `100717bc…6842` and `976b17d1…9845` then apply: 214 of 214.
3. The four new addresses return "not found", and the link goes with them. Tested locally.
4. Notes in a visitor's browser stay there. Files already saved still open in the matching try-it copy.

## 10. The website and the try-it copy are different things

| | Website page | Try-it copy |
|---|---|---|
| **What** | `night-sky.html` and its parts | One file, `night-sky-try-it.html` |
| **Identity** | The manifest above | 80,720 B, `c515402fbe157bc1a025f2aac72ee628af048c6c2a443ac9954c1abad60e056b` |
| **Served or in the manifest** | Yes, after release | **No.** It is a convenience copy in the review packet |
| **Built by** | `phase1/night-sky/build.mjs` | `phase1/night-sky/build-single.mjs`, from this branch |
| **Updates** | With each release | Never |

Its full journey is still unconfirmed in the Claude desktop app and on phones. GPT's earlier PASS was for the older copy, `451e32d5…7630`.

## 11. Commands

- `git archive c3e01921 | tar -x -C <dir>`, copy the manifest in, then `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-23-me015-fixes-rc-manifest.json --out reviews/evidence/2026-12-24-night-sky-rc-manifest.json --check`. An export of the branch tip works as it is.
- `node phase1/night-sky/rules.test.mjs` · `page.test.cjs` · `single.test.cjs [file]` · `site.test.cjs <export of main>` · `access.test.cjs` · `engines.test.py`. Each file's first lines say how to run it.

**Personal material:** none is in the page, data, tests, pictures or records. ME-017 is separate, private and unapplied. **Rain:** CHRISTMAS HOLD, `T0 = null`; return checks and Chad's fresh explicit run go required.

**HOLD** for GPT's release review.
