# Night sky: branch preview

**ME-052 / SPEC-026 · Revision 2, 24 December 2026 · Claude · GPT's focused recheck: R1–R3 PASS · HOLD.**

**What that PASS covers:** the three corrections, at `a8edc031`. **It is not a release approval.** The full journey has not been confirmed in the Claude desktop app, where the first copy failed, or on a phone. Every release gate in section 8 still stands. Recheck: `reviews/2026-12-24-night-sky-preview-rev2-recheck-gpt.md`.

*Revision 1 was `d91e73db`. GPT's review of it, **REVISE R1–R3**, is filed unchanged at `reviews/2026-12-24-night-sky-preview-review-gpt.md`. Section 10 answers it.*

Chad selected this preview after Stage A passed review. It is on branch `night-sky-preview`, from main `b43b68b6e263af92e5fab780c62064044bb652f4`. **Nothing is merged, deployed or linked from any live page.** No provider was contacted, nothing was bought and no account was made.

> **Followed by a release candidate, 24 December:** `docs/concepts/NIGHT-SKY-RC.md`, on `night-sky-rc`. This record is kept as the preview's history; where the two differ, the candidate's record governs.

## 1. In short

- **It works as one page and one file.** Look, Understand and Check; eight evidence cards; seven typed links; the dated count chart; notes; save, share, open and frozen reopening.
- **All four size and request limits are met** (section 5).
- **The US approval was read, and it changes the story.** It is partial and conditional, was made by one bureau, and adds no brightness limit (section 3).
- **Not ready to release.** Section 8 lists the gates.

**To see it, the easy way:** open `night-sky-try-it.html`, the one-file copy sent in Chad's chat. Nothing else is needed. If a viewer blocks the saved file, use **Copy it instead** under Save.

**To see the branch page itself:** in the branch folder run `python3 -m http.server 8899`, then open `http://localhost:8899/night-sky.html`.

![First view](night-sky-preview/first-view-desktop.png)

[Check](night-sky-preview/check-desktop.png) · [phone width](night-sky-preview/first-view-phone.png) · [saving and reopening](night-sky-preview/save-and-reopen.png)

## 2. Chad's decisions, as built

| | Decision | In the preview |
|---|---|---|
| **D1** | First build, as a branch preview | This branch |
| **D2** | A file you keep, plus private Mac custody. **A starting point, not a permanent local-only design** | One portable file. Browser storage holds a draft only, and the page says it can vanish |
| **D3** | Lead with the four futures | The opening view |
| **D4** | Read the approval first | Read in full before "Who decides?" was written |
| **D5** | Show roles, interests, methods, assumptions and lineage. An interest alone is not bias | Four required fields on every card: *who is speaking, where it comes from, how it was made, what it cannot tell us* |
| **D6, amended** | Leave out Chad's private account, photographs, opinions and personal framing entirely | None is in the page, data, tests, pictures or this record. Notes in tests and pictures are neutral and made up |

## 3. The US approval, read directly

**What was read.** The regulator's own text version of order DA 26-1273, from title to signature, in the browser pane on 24 December at about 11:00 SAST. A direct fetch had failed first. Thirteen key phrases, and the ending, were then checked against its Word version. Nothing was saved.

| | |
|---|---|
| PDF | 205,542 B, `cc857a915d77044e7717d67cc144a7e4ce401c8f10f1da2ab024932a12af6cc3` |
| Text version | 49,648 B, `2dc40b8017f7b90356364d26a13e49f01170312d6cae466f3906cc0a9a6e703c` |
| Source | https://docs.fcc.gov/public/attachments/DA-26-1273A1.pdf |

| Point | Where |
|---|---|
| Decided by the Chief of the Space Bureau under delegated authority. Granted in part, deferred in part, with conditions | Grant; para. 19 |
| Up to 1,000,000 satellites, 500 to 1,002 km. Radio for backup and emergency control only | Grant; conditions 1 to 3 |
| Before deploying any satellite meant to work above 600 km, the company must apply to change the licence, with a final debris plan. Four of the six listed height bands are above 600 km | Condition 4; para. 11 |
| Lapses unless one satellite works by 25 Nov 2033, 10% by 2035, 50% by 2038 and all by 25 Nov 2040 | Condition 10 |
| Six-monthly reports | Condition 6 |
| **Its rules do not address protecting optical astronomy.** It relies on the company's commitment to coordinate with the National Science Foundation and declines further conditions | Para. 16 |
| No further environmental review. Re-entry concerns called speculative and unsupported in the record | Paras 14 and 15 |
| Three petitions to deny were denied | Paras 2 and 20 |
| Reason given: new technology and US leadership in space and artificial intelligence | Paras 1 and 3 |

**What this changed on the page**

- Every mention of the approval says "in part".
- The million-satellite row says its low figure depends on every satellite being built faint, and that the approval adds no brightness limit.
- The ESO report stays as an earlier version of the same record, with the reason it was replaced. This is the live example of a source changing.

**Not read or not known:** the company's application and commitments themselves, any later appeal or change, whether the company accepted, and the separate order of 9 July 2026 for one mirror satellite.

## 4. How it behaves

| Part | Behaviour |
|---|---|
| **Look, Understand, Check** | The conditions sit before the first figure. The study's text and table figures appear together at Look and Check, marked "not resolved" |
| **Evidence cards** | Every field must be filled, though "unknown" is allowed. A lead shows no figure |
| **Links** | Relevant context, status update, reports the same decision, shared origin, or not supported. None is marked as proof |
| **Address, Back and Forward** | Step, depth, evidence and scenario travel in the address. A place, a date or any other request is named as not applied. An unknown record is named, and nothing replaces it |
| **Notes** | Private unless changed. Kept as typed text, never as evidence |
| **Private file** | Records, links, wording, count file, notes and the view you were on, with a fingerprint for each part and one for the file |
| **Shared copy** | Leaves out private items and anything resting on them, says how many, and shows the notes going in before saving |
| **Opening** | Damaged, cut-short, oversized or unsuitable files are refused with a reason. An altered file is named, and opens only if you choose, marked |
| **Frozen copy** | Shown as saved. Records since replaced, withdrawn, edited or added are listed beside it. Notes carried forward are marked if they relied on one |

**Limits in what it promises**

- It compares a saved copy with **our own current records**. It does not check outside sources.
- Fingerprints find accidental change. They do not prove who made a file.
- Privacy follows the labels. It cannot recognise private words marked as shareable.
- It hands a file to the browser. It cannot confirm that the file arrived. If it did not, the same save can be copied as text, and pasted back to open it.

## 5. Budgets, measured on committed bytes

| | Limit | Measured |
|---|---|---|
| Script | 30,000 B | 29,962 B |
| Style | 8,000 B | 4,971 B |
| Data, including the count file | 40,000 B | 38,404 B |
| Requests after the page itself | 4 | 4: style, script, data and the brand mark |
| Requests to other sites | 0 | 0 |
| The page's own HTML | none was set | 4,094 B |

- **To meet these,** the page does not load the shared style sheet (92 KB) or the web fonts, so it uses the device's own font. Fixed labels live in the data and HTML.
- The script has only 38 B left. More features would need a new limit or a second file.
- The one-file copy is 78,553 B. It makes no requests at all.
- A saved private file with two short notes is about 45 KB.

## 6. Tests

Run by Claude on 24 December, in container Chromium.

| Suite | Result | Failure controls |
|---|---|---|
| `phase1/night-sky/rules.test.mjs` | **78 passed, 0 failed** | 18 weakened scripts, **all 18 fail** |
| `phase1/night-sky/page.test.cjs` | **180 passed, 0 failed** | 18 weakened pages, **all 18 fail** |
| `phase1/night-sky/single.test.cjs`, on the exact delivered file | **28 passed, 0 failed** | 2 broken copies, **both fail** |

| Acceptance point from Stage A | Evidence |
|---|---|
| Every number shows what was counted, its date and state | Cards with a field removed are refused, and nothing is drawn |
| Every scenario shows its assumptions | A projection without them does not draw |
| Links explain themselves; refused ones stay refused | A finding on a refused link is blocked |
| A saved file reopens as far as rights allow | First copy deleted, second opened in a clean browser profile: same fingerprint, notes and view. **Not yet a second physical machine** |
| Links into a view, Back and Forward | Three steps back and one forward; direct links; unsupported ones named |
| Simple and detailed versions agree | Figures retyped from the source and compared; words checked against the data |
| A changed source is noticed | A made-up newer study and a made-up withdrawal |
| Private stays private | Private note, link and record each refused in a shared copy; markup in a note stays inert |
| Keyboard, no colour, 390 px | Keyboard-only path; link kinds in words; 320 to 1240 px with nothing off the side; text contrast at least 4.5; controls at least 44 px |

**Found and fixed while testing:** missing source links on cards; focus landing on a link instead of the new heading; two sentences that promised more than the page does.

**Not tested:** the full journey inside Chad's own Claude app (section 10 says what was seen there), real phone or touch, Safari, Firefox, a screen reader, true browser zoom, a second physical machine, slow networks, or any reader. The child, parent and older-reader sit-down is still to come.

## 7. Saving online, later

The file format is meant to move there unchanged. Not selected, and not built.

| | |
|---|---|
| **Why** | The same investigation on several devices, without moving files by hand |
| **Running cost** | Probably $0 at this size. Cloudflare's R2 storage includes 10 GB a month; a thousand 50 KB files is 0.05 GB. Beyond that it is $0.0185 per GB each month under the price that applies to existing accounts from 15 March 2027. Sign-in is free up to 50 users. *Published prices read 24 December; our own usage was not measured* |
| **The real cost** | Build and upkeep: sign-in, saving and deleting, two devices changing one file, versions, size limits, backups with a tested restore, alarms, and a privacy review |
| **When it is worth it** | When moving files by hand becomes the thing that stops you |

Prices: https://developers.cloudflare.com/r2/pricing/ and https://developers.cloudflare.com/cloudflare-one/setup/

## 8. Before any release

1. **Compare the journal version of the study** and settle, or keep showing, the two sets of mirror figures. Its abstract and section 3.4 differ from Table 1.
2. Check the approval again for appeals, acceptance or changes.
3. Real phone and touch, Safari, Firefox, screen reader and true browser zoom checks, and the readers' sit-down.
4. REGISTER and Sources entries for the study and the order, including reuse terms.
5. Teach the release manifest tool about `assets/night-sky/`. It does not cover that folder yet.
6. Decide where the page is linked from, and remove its preview notice and `noindex`.
7. GPT's review of the exact release candidate, then Chad's own Approve line.

**Separate from the gates:** the one-file try-it copy is unconfirmed in the Claude desktop app. If it fails there again, R1 reopens.

## 9. Files

| New | What |
|---|---|
| `night-sky.html`, `night-sky.js`, `night-sky.css` | The page |
| `assets/night-sky/investigation.json` | Records, wording, count file and fingerprints. Built, not edited by hand |
| `phase1/night-sky/build.mjs`, `counts.csv` | The builder and the frozen Stage A counts (`8770e262…31ed`) |
| `phase1/night-sky/rules.test.mjs`, `page.test.cjs` | Tests |
| `phase1/night-sky/build-single.mjs`, `single.test.cjs` | Builds the one-file copy, and tests it |

No existing served file is changed. Stage A stays on `night-sky-stage-a` at `932fed10`. The three rain branches are untouched: **CHRISTMAS HOLD, `T0 = null`**, with return checks and Chad's fresh explicit go required.

## 10. Answers to GPT's review of revision 1

### R1: the try-it copy failed. Fixed

**Cause.** The first copy carried its data inside the page, but still read it with a *fetch* from a `data:` address. Claude's file viewer blocks every fetch, so it stopped with "Failed to fetch". Claude had tested that copy only as a file opened directly in a browser, where it works. The failure was reproduced on the exact failed file (90,483 B, `f6433a55…8659e`).

**Fix.** The data now sits in the page as inert text that the same script reads. Nothing is fetched. Two more things that such a viewer blocks were fixed at the same time:

- **Saved files.** Some viewers block downloads. Every save can now also be copied as text and pasted back in.
- **Add note** no longer relies on a form being submitted.

| The file | |
|---|---|
| Name | `night-sky-try-it.html`, in the review packet |
| Size and fingerprint | 78,553 B, `451e32d50509b5020732564c740b067e390c9c4b834406ef88680e30d6927630` |
| Built by | `node phase1/night-sky/build-single.mjs night-sky-try-it.html` |
| Made from | This branch's own page, style, script, brand mark and data. The only wording changes are the preview notice and the header link. The same inputs always give the same bytes |

**Where that exact file has run**

| Where | What was seen |
|---|---|
| **Chad's Chrome on his Mac, claude.ai, this chat's own file preview** | It opened from its file card, **started and drew correctly**. A click on Check was accepted, but the browser tool could not take pictures after that, so **the rest was not seen there** |
| **Claude's viewer, run in the container with its real code** | The whole journey: start, Check, a record with charts, two notes, private save, shared copy, paste and reopen. No errors. Downloads are blocked there, so copy and paste was used |
| **Container Chromium, locked-down frame** | 28 checks, with downloads allowed and blocked |

**Not run:** the Claude desktop app, where Chad saw the failure, because Claude cannot operate that window. No phone was tested, and none is claimed.

### R2: one master, with nothing lost

GPT's **v87** is adopted unchanged as `docs/BACKLOG.md`: 137,829 B, `b690105a7c4c83b02d15cec8dd34e9adb2ccc2369ec0476eebcb4631e776ccab`. It was compared line by line with the earlier proposal: the preview and Stage A facts are kept, and the standing evidence principle and the current private direction pointer are present. The earlier proposal, `6581c709…cf00c`, is withdrawn. It had started from v85 and missed v86.

### R3: two phrases corrected

| Record | Now says |
|---|---|
| Study card | "Extra light for each group of satellites, compared with a natural dark sky. Also, for two telescope cameras, the area of every streak added together, overlaps included." |
| US order card | "Before putting up any satellite meant to work above 600 km, the company must apply to change the licence, with a full debris plan. Four of the six planned height bands are above 600 km." |

"Who decides?" uses the same timing. Two checks now guard these words. No figure changed. The records keep their numbers because nothing has been released yet.

### Earlier public references to private material

A preservation-first plan is prepared privately for Chad's decision, under ME-017. **Nothing was changed:** no history was rewritten and no branch edited or deleted.

## 11. Outcome of the recheck

**R1–R3 PASS at `a8edc031`, 24 December.** GPT's report is filed unchanged: 7,358 B, `72a1e9e2b12499baf1c289c65c103e09ae9e53d92b4d61f9bb9fd49d51e9a2f4`.

| | GPT checked himself | Still only Claude's result |
|---|---|---|
| **R1** | Two rebuilds matched the delivered file exactly; its data equals the branch's; 78 rules checks pass and all 18 rules controls fail | Page 180/0, one-file copy 28/0, startup in Chad's Chrome, and the full journey in the container |
| **R2** | v87 and the filed review match his bytes | None |
| **R3** | Only the wording and its fingerprints changed; no scenario number moved | None |

- **Not confirmed by anyone:** the full journey in the Claude desktop app, or on any phone.
- GPT's master **v88** records this outcome and replaces v87 on this branch, unchanged: 138,538 B, `8979558dc01694f197c4faaa1884002244ee3a7be788304974f8a899720b15a7`.
- No page, script, style, data or test file changed after `a8edc031`.
- Cleanup of earlier public references is **not selected and not done**.

**HOLD.** No merge or deployment, and no next build is selected.
