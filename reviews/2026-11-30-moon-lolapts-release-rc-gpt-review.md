# Moon 12b — LOLA detector returns: release review
30 November 2026 • GPT independent review

**Verdict: PASS for release candidate `f7584e54741021845d39663cec4b44b7685e89f7` on `moon-lolapts-ui`, with the disclosed brief startup-picking limitation carried below. No further code change is required for this release review.**

This is a review verdict, not production authorisation. Chad's own Approve line must name the exact commit before merge/deployment. Page only; no hub change or new acquisition. Moon 12c remains queued.

## 1. Identity and scope

- Candidate: `f7584e54741021845d39663cec4b44b7685e89f7`.
- Payload: `7d41ab887e1dd6f9896730cc50a5a788130540ef`.
- Animals maintenance: `6ace024`.
- Final LROC harness change: `f7584e5`.
- Previously passed lifecycle-fix preview: `1ff8b9dcc3b3e1ad79b7033f9e73ae5708deeab9`.
- RC packet: `reviews/2026-11-30-moon-lolapts-release-rc.md`; records on main `148045a`.

I verified all **15 supplied SHA256SUMS entries**, safely unpacked the logs archive, and inspected the RC diff, new Sources section, REGISTER entry, Animals maintenance, LROC harness and test evidence.

I independently retrieved these ten files directly from GitHub at the exact candidate and compared them byte for byte with the Mac review copies: `moon.html`, `moonpts.js`, `moonglobe.js`, `moonsci.css`, `sources.html`, `REGISTER.md`, the Animals, LROC and 12b UI suites, and the new manifest. **All ten match.**

The runtime `moonpts.js` remains SHA256 `a6eda15dcffab2efab963ebe5e4854ab3244598b8ff39b3b4a17df4abb65f8f1`, identical to the lifecycle-fix candidate already passed. The dispatcher and CSS also retain their reviewed bytes. This RC adds the release material, small page wording/links, test maintenance and the LROC harness correction.

## 2. Manifest: PASS

Reviewed file: `reviews/evidence/2026-11-30-moon-lolapts-manifest.json`.

**SHA256: `dec135c95ff83e3eef6270111cea82779041bbd6de582ac94d047b8f1a06dacd`.**

It lists **61 files: 40 root page files and 21 assets**.

I independently compared it with the preceding 12a/P2 manifest:
- Added: `moonpts.js` and `assets/moon/lola/lolapts2-132161507-s28-R1.bin.gz`.
- Changed: `moon.html`, `moonglobe.js`, `moonsci.css`, `sources.html`.
- Removed: none.
- All remaining entries retain their preceding identities.

The new asset remains **81,554 B**, SHA256 `649accc363d99bd318684c83dda4931cd5f093458873360f4d8b84f773083d1a`; unpacked **113,418 B**, SHA256 `18927bba7f4ccfcdd682056d0f6260bed67069bda30c44d029038ec614553163`.

The supplied frozen-tree manifest check passes. My independent checks cover the manifest's identity, changes and the retrieved page-file entries; I did not download all 61 candidate files again. No live-site comparison has happened in this review.

## 3. Wording and scientific scope: PASS

The page's two Details links target `sources.html#moonlolapts`. The new Sources section and REGISTER carry the required distinctions:

- One dated orbit in 2013, not live LRO positions.
- 5,813 detector returns in 2,070 retained frames; every 28th frame is eligible; gaps reflect thinning and quality/position checks.
- Fixed, embedded V3.1 0.125° comparison identity as of 29 November 2026, not a dynamic request for the current height map.
- The difference is consistency between two LOLA products, not an accuracy estimate.
- Statistics explicitly refer to all 163,481 accepted full-orbit returns, rather than the thinned display.
- TT − UTC = **67.184 s** for the 2013 conversion; the unresolved **0.964 s** label-end check is disclosed as not passed.
- The June 2026 measured finding is confined to orbit 76313: **0 usable returns of 981,400 spot slots**. The other thirteen orbits have label evidence, not inspected data.
- Enlarged markers and outlines indicate positions and aid legibility; they are not footprints, surveyed strip width or continuous coverage.
- The 131-set rendering design and software-renderer scope are stated without a general device-performance claim.
- Failure withdrawal is distinguished from later asynchronous scene removal and graphics-resource disposal.
- Credit, product identity, source/derived-file fingerprints and unverified device/accessibility checks remain visible.

REGISTER is correctly marked **release candidate, not live**. Mark it live only after the authorised release.

## 4. LROC B2: harness finding accepted

The evidence now goes beyond saying the old preview also failed.

The supplied probes show one stable sampled camera position and quaternion prefix across **52 recorded samples**, while a globe-group ancestor rotates and the locator's DOM projection moves. In the first sample, its drawn x is about **423 px** while `getScreenCoords` returns **279 px**; by the final sample both are **279 px**, with the ancestor rotation at zero. This supports the reported intro-animation explanation for B2.

The revised harness:
- waits for a visible globe group, avoiding the hidden pre-animation state;
- waits for the animation's final rotation and scale;
- retains the existing pause and **2 px tolerance**;
- retains an assertion on the locator's actual position;
- includes a `nospinwait` control that restores premature sampling and fails B2.

The supplied final-harness results are **5/5 complete LROC runs passing on the candidate and 5/5 on current main `32ba17a`**. The separate D3 wait still lets its assertion fail when the locator never appears.

This is a justified measurement correction, not a tolerance relaxation or disabling a locator check.

### Startup picking: real, disclosed, non-blocking for this release

The intro explanation also exposes a short mismatch between displayed positions and untransformed screen-coordinate picking while the globe group animates. The new marker layer does not gate picking until that animation ends. Its exact click behaviour in that interval has not been measured.

I judge that brief initialisation limitation **non-blocking for this optional dated-record release**: it does not alter the archived values or the persistent post-animation picking implementation. It is nevertheless a user-interaction defect, not merely a test artefact. The documented picking guarantees should be understood as applying once the intro settles.

Keep this finding in the release/close-out record; do not declare startup picking verified or resolved. A later focused improvement could gate picking until the visible intro completes, or account for the animated transform. Such an improvement is separate work, not authorised by this review.

## 5. moon-lit exception: reported accurately, not attributed to the spin

The final exact-tree log reports **138/0**. The preceding run at `6ace024` had screenshot-difference failures, and two supplied main runs report **135/3**, with G10 and G15 failing their image-comparison assertions. Their accompanying state/reason evidence still reports unavailable shading and an off uniform where applicable.

The candidate's final commit differs from `6ace024` in the LROC test file only; the lighting runtime is unchanged. The current record therefore supports an intermittent/environment-sensitive baseline exception rather than an established lighting regression from this RC.

It does **not** establish the intro spin as the cause of those failures. Keep the logs and that uncertainty. Do not describe every run as green, and do not silently weaken the lighting tests.

## 6. Validation and pin maintenance: accepted

The final-run summary identifies the exact candidate and records the following:

| Check | Supplied final result |
| --- | --- |
| Builder rebuild / negative inputs | Byte-identical; 7/7 rejected |
| Existing V3.1 height rebuild | Both files byte-identical |
| Lifecycle | 41/41 |
| Restored lifecycle faults | All three exit 1 and fail intended cases |
| 12b UI suite | 125/125 |
| 12b deliberate breaks | 11/11 caught |
| Animals | 327/0 |
| Animals tamper controls | 31/31 caught at expected checks |
| LROC | 5/5 candidate runs 78/0; 5/5 main runs 78/0 |
| Height / globe / moon-lit | 120/0; 67/0; 138/0 |
| Other listed Moon, Sky, Sun and Sources-reading suites | Passing final logs |

The six documented exception suites remain exceptions, not clean passes. Five show corresponding baseline failures on main; the Tides branch-scope assertion fails on the feature branch and passes on main. Timeline-mixed-assets has the same failure classes but different element counts on the changed pages; “byte-identical failure output” would overstate that comparison.

The Animals changes preserve the earlier chain, hold the new page/dispatcher/section to `LP_MAIN`, and add scope and suite-only maintenance checks. The seven new tamper controls and re-pointed key controls are appropriately specific. The LAMP, Mini-RF and Diviner changes account narrowly for the new section/shortcut.

I inspected code and supplied run evidence. I did **not** rerun the complete browser suite, perform a new GPU benchmark, or test production. The independently executed lifecycle checks from the preceding recheck remain applicable because the runtime module is unchanged.

## 7. Authorised release procedure, once Chad approves

Suggested approval line:

> Approve: release Moon 12b LOLA detector returns from moon-lolapts-ui at f7584e54741021845d39663cec4b44b7685e89f7 to main, page only; no hub deployment.

After approval:
1. Recheck current main and reconcile any movement. Confirm the merged served content retains the reviewed identities; bring any served-file discrepancy back for review.
2. Publish page only.
3. Build the expected live comparison **directly from the reviewed manifest file above**, not by regenerating expectations from the current tree. Check all **61 live files**.
4. On a fresh page, let the intro finish before the bounded functional check: off by default/no return-file request; one first-use request; turn to pass; pick and step a frame/return; check embedded map height and difference; verify coexistence, closing and cached reopening; verify both Details links.
5. Mark REGISTER live, record merge identity, manifest result, live observations and rollback command. Keep the startup-picking and unexplained moon-lit findings.
6. File this review unchanged, sync/close out through the established process, and delete the branch only after confirming its work is retained on main.

Real phone, Safari, screen reader and hardware-GPU checks remain unverified. This PASS does not close Moon 12c or accept the full Moon programme on Chad's behalf.

