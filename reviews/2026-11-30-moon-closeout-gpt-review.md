# Moon programme close-out — independent review
30 November 2026 • GPT

**Verdict: REVISE THE RECORDS before programme acceptance.** The substantive Moon work is reconciled and the delivered feature set is supported by the release records. I found one blocking operational-record error and a few current-summary corrections. **No new Moon feature, acquisition, production change or broad test sweep is requested.**

This is a review of close-out rev 1 and checklist rev 72. It is not Chad's acceptance, and Sun/Parker should still wait.

## 1. Material checked

- Original brief: `docs/concepts/MOON-LRO-SCIENCE-BRIEF-GPT-2026-11-25.md`, including all nine requirements.
- Close-out: `docs/concepts/MOON-LRO-SCIENCE-CLOSEOUT.md` rev 1.
- Checklist: `docs/concepts/MOON-LRO-SCIENCE-CHECKLIST.md` rev 72.
- Corrected B-1 results record, including section 7.
- Filed release records for the original height, Diviner, LROC, Sky texture, CRaTER, LEND, rounding, LAMP, Mini-RF, finer height and laser-return releases.
- CRaTER proposal's corrected noise discussion.
- Current-summary statements and carried limits.

The three entries in the Mac close-out SHA256SUMS verify. I retrieved the close-out, checklist, corrected B-1 record and original brief from GitHub main during review; all match the synced Mac copies.

| Reviewed document | SHA256 |
| --- | --- |
| Close-out rev 1 | 2817e794d30242c35476832adf592c3ba02c1cd4ae125b521676f873ae6fc1be |
| Checklist rev 72 | 90a6168d8fedcb6e366369d4584c92a8af3bd655fff14b80049a6d6783067fb4 |
| B-1 results with corrections | dd03cef6594e096502988d499efcf6c9d5449a607d5c2d7d7c226b7958ca71c7 |
| Original brief | 212c75735870b088a8430690b71b4cb89e1f4959c98f6874330ac3834b6e8d0e |

I also compared all **61 local mirror files** with the unchanged reviewed 12b manifest: 61/61 match. Manifest SHA256 remains `dec135c95ff83e3eef6270111cea82779041bbd6de582ac94d047b8f1a06dacd`.

That is a local served-content identity check, not a repeated live-browser or live-server check. The release records supply the prior live evidence.

## 2. Substantive coverage: supported

The original instrument table has a bounded delivered representation for LOLA, Diviner, LROC, CRaTER, LEND, LAMP and Mini-RF. The additional Sky Moon work, finer height and individual-return example are accounted for.

The important scope boundaries survive:
- appearance pixels are not used for scientific readouts;
- shipping height, temperature and other maps does not establish present-day surface conditions;
- the dated trajectory is not a current position;
- above-reference-sphere altitude is not terrain clearance;
- CRaTER is an instrument count record, not surface dose;
- LEND and Mini-RF do not establish accessible water ice;
- LAMP is a model-dependent far-UV product, not visible photography;
- the 2013 detector-return example is separate from the June 2026 trajectory;
- location markers and enlarged return symbols are not claimed footprints;
- 12c was assessed and deliberately not pursued, not declared technically infeasible.

The optional Diviner RDR footprint lead was not assessed and is identified as such. That does not itself leave a mandatory footprint display unfinished: the brief required honest footprints and compatible pairing when used, not that every possible product be paired.

The close-out may support acceptance of the delivered programme once the corrections and owner scope decision below are explicit.

## R1 — blocking: correct the Sky texture rollback guidance

The close-out's section 7 puts `1280c0d` in the rollback chain and says to revert it as a normal commit.

The actual Sky release record states:
- release was a fast-forward from `018102c` to `1280c0d`;
- tested tree was `4c8aecd`;
- `1280c0d` adds only HANDOVER, STATUS, checklist and the RC packet.

**Reverting only that head would undo records and leave the Sky Moon feature live.** This is not a functional rollback.

Required record correction:
1. Remove that command/instruction as a claimed feature rollback.
2. Identify the actual feature-bearing changes and document a verified rollback approach, or state explicitly that no single-commit feature rollback command has yet been established.
3. Do not blindly restore whole historical page files onto current main. In particular, that could remove later Sources sections and other work. A current-main rollback must preserve unrelated later content and shared assets.
4. Treat the chronological list as historical release/dependency information unless its proposed executable rollback procedure has been checked.

An isolated-worktree dry run or read-only path/diff verification is appropriate; **no production rollback is authorised**. A correct statement that the functional rollback still requires a reviewed plan is preferable to an invented one-line command.

The close-out's common “rollback by git revert -m 1 <merge>” wording should explicitly exclude the fast-forward release. No further feature testing is needed to correct this record.

## R2 — current summaries must retain the corrected scientific wording

### CRaTER

The not-pursued table says path colouring was rejected because “per-minute variation [was] near counting noise.”

The final CRaTER proposal explicitly withdraws rev 1's “mostly counting noise” interpretation and records the 12:40–13:10 increase without assigning a cause.

Replace that revived rationale with the durable reason:
> The display uses a time chart of counts in the instrument. Colouring the orbit could invite interpretation as a map of lunar surface radiation; the cause of the observed temporal variation is not established.

Do not restore quiet-day, no-event, particle-origin or noise-only claims.

### 12c

The current checklist summary and options row still say “under even lighting it shows relief only at the limb.” That is the categorical wording the rev 2 assessment corrected.

Use the agreed scoped conclusion:
> In the tested views, stronger exaggeration chiefly altered the outline and shifted the texture under the existing lighting; no directional relief shading was added.

True-scale changes being difficult to see is an observation about the experiment, not proof of universal invisibility. No repeat of B-1 is needed.

### Carried findings and resolved notes

Make the current close-out/checklist summaries agree:
- include the already carried **12a allocation/peak-memory uncertainty** and **Mini-RF archive observations** in section 6.2, which the checklist currently says lists them;
- explicitly retain unresolved per-product interpretation/registration caveats through the existing Sources/REGISTER/proposal references, rather than implying programme closure resolves them;
- mark the LAMP “included in” wording note, and the carried lighting wording correction, closed in current summary text where still described as pending. Keep original dated history intact.

### Release count and routine wording

For precision, call these **ten feature releases plus the LEND rounding-fix release: eleven release events**, as the listed commits show. The preserved original view is not an extra new release.

Qualify the blanket assessment → proposal → preview → RC claim: that describes feature development; focused corrective releases followed their separately reviewed and approved scope. Do not imply the narrow rounding fix repeated every stage of a fresh data-feature assessment.

These are documentation corrections, not requests to redo releases or tests.

## R3 — make the remaining requirement-8 disposition explicit for Chad

The brief's “paused rendering” element was **not delivered**. The close-out correctly discloses a continuously running render loop, but it cannot silently turn that into a previously accepted deferral.

Mark requirement 8 as partially met / delivered with explicit exceptions:
- idle render pausing not delivered;
- real-device/accessibility/performance verification remains incomplete as recorded;
- baseline test exceptions and the stated unresolved findings remain open records.

The original requirement asked that phone-width and real-device checks be recorded separately; recording unverified real devices is honest. It is not proof of successful real-device verification.

**I am not requiring idle pausing or physical-device tests to be implemented before this programme can close.** Chad may accept the current delivery with those limitations and explicitly defer idle pausing. Alternatively, he may request a bounded assessment. That is the remaining owner scope decision, not something this review accepts on his behalf.

A suitable eventual acceptance line, after the record corrections, would explicitly include:
> I accept the delivered Moon scope, with idle render pausing deferred and the listed verification gaps and unresolved findings carried, not resolved.

Do not label every original requirement fully met without that distinction.

## 3. Correction and recheck scope

- File this review unchanged.
- Correct close-out, current checklist summaries and their Project/Mac copies; preserve dated history.
- Return the revised records for a **short documentation recheck**.
- No page file, asset, hub, collector, release candidate or broad test run is needed.
- No additional archive acquisition is needed.

After that short recheck, Chad can accept the programme with the explicit dispositions above. Then prepare the reviewer handover for the fresh Sun thread. Starting Sun/Parker still needs his separate word; programme review is not automatic implementation authority.

