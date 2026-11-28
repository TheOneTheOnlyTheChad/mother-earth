# Mother Earth — Moon LAMP release-candidate review

28 November 2026. GPT independent review for Chad and Claude.

**Verdict: PASS for release of exactly `83fff725b20ae764469e01b35638a101d95eb4b7` on `moon-lamp-ui`, page only, subject to Chad's own Approve line. No required code changes. This review does not merge or deploy anything.**

## Identity and scope

Payload `24b4082875ba7e2460c557b132267bb6bdb94ac7`, followed by the narrow Animals-suite pin maintenance. Reviewed the RC packet, changed page files, REGISTER entry, builder/test changes, manifest, final logs and baseline comparisons. The Mac delivery's 176 listed files all match SHA256SUMS. Independently fetched the exact candidate's four changed served page files and manifest from GitHub; all match the delivered copies.

Manifest: `reviews/evidence/2026-11-28-moon-lamp-manifest.json`.

SHA-256: `05d9d7958a588c3448d370940e2ee88d00dee51893fbd8dd21cfa86a444c3abc`.

All 56 entries match the candidate asset/page files and the unchanged mirror files. Compared with the LEND rounding release, the served changes are `moon.html`, `moonsci.js`, `moonsci.css`, `sources.html`, plus the one new LAMP asset. No hub change.

## Data, scale and wording

The exact candidate gzip has 233,360 bytes and SHA-256 `cba80b893f2fb8c0723a4d0facaf3880ca12b669f7f861cf8a6498eb2e7d2e22`. Its unpacked 1,567,664 bytes hash to `f2a12abd6778d2f15238c865f1b6da4cbd59ad60be786fcb468aff38f959b21d`.

I compared the complete unpacked file against the independently verified preview: only bytes 8, 38 and 52 change (format version, upper colour end, lower colour end). All three numerical/support planes are byte-identical. Their combined SHA-256 is `7e85bbdf6b6025f86ecf0f12a48ada4e239650aea214ec26c1eb40c0d1dd3cae`. This preserves the earlier independent native-source recomputation; no new numerical reduction is being accepted on trust.

The format-2 validator and fixed 0.020–0.060 colour mapping agree. The 42 lower-end and 579 upper-end cells are counted after stored-value rounding; the unchanged readout reports the stored number. Outlier disclosure remains separate from colour clipping. The fixed support rule is explicitly at least 8 of 16 slots, including at the padded edge.

Sources and REGISTER cover the two date descriptions, nominal and operational band edges, illumination-model dependence, SNR limitations, outliers, grid support, rendering limits and source/derived hashes. The agreed registration statement remains appropriately limited: orientation supported; declared fine-registration test inconclusive; fine positional error not quantified; no shift applied. Neither this release nor my PASS establishes 240–480 m positional accuracy. The view remains a historical model-dependent albedo estimate, not a photograph, ice map or current measurement.

One minor editorial improvement may be made during a later Sources edit: use “included in the LAMP volume” rather than “copied into the LAMP volume” when describing the projection algebra. The latter implies a provenance history not demonstrated by the comparison. It does not alter the displayed method or block release.

## Verification and its limits

In a separate Node VM harness executing the candidate's actual `moonsci.js`, I checked all 391,876 decoded cells against the exact asset, pole/wedge/outside lookup, explanatory readout and cached reopening. I also checked appearance-file failure, bad bytes, image-decode failure, PNG-generation failure, cleanup and successful retry; and deadline/late-result cleanup both on first entry and while replacing temperature. All passed. This is a code/DOM fixture check, not a new browser or GPU measurement.

The supplied frozen-candidate evidence supports builder 27/0, nine rejected builder mutants, LAMP UI 107/0 and 29 applied behavioural breaks with exit 1, Animals 315/0 and its targeted tamper controls. The height suite now runs with the retained source and passes 110/0. The supplied Moon/Sky/Sun/shared-page logs support their reported passes. I have not independently repeated that entire browser sweep.

Keep the exceptions explicit:

- The Tides scope assertion is incompatible with this feature branch and passes on main.
- The timeline-mixed-assets, kept-ui and ux-round1 failures remain baseline exceptions, not passes.
- OSMC cannot complete because its historical `0386058` fixture commit is unavailable; the same failure on main shows a shared harness limitation, not successful behavioural verification.
- smoke-fixes retains the same fire assertions/timeout on main; its cause is not established here and the suite is not passed.

Real phone, Safari, screen reader, hardware rendering and performance remain unverified. Low contrast at normal globe zoom is an acknowledged display limitation, not grounds for an unapproved scale change. No further broad suite sweep or new acquisition is required for this unchanged candidate.

## Owner release line and follow-through

Chad may send:

> Approve: release Moon LAMP from `moon-lamp-ui` at `83fff725b20ae764469e01b35638a101d95eb4b7` to main, page only; no hub deployment.

Before merging, reconcile any intervening main changes; stop for review if served files differ materially from this reviewed candidate. After Pages publishes, build the expected 56-file live check directly from this reviewed manifest, not a regenerated working-tree list. Then perform a bounded live check: off by default/no eager request; load and legend; south-pole/centre readouts and representative support/outlier states; fixed clipped ends with unchanged numbers; switching layers and restoring the prior lighting choice; cached reopening; Details link.

Record the actual merge and live checks, mark REGISTER live, update the checklist/STATUS/HANDOVER/Project and Mac copies, preserve sources and historical manifests, and delete only the fully contained item branch after close-out. Item 8 (Mini-RF) remains unstarted pending Chad's choice. Sun/Parker continue waiting for full Moon-spec close-out.
