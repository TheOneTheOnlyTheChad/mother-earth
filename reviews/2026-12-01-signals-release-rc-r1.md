# SIGNALS section 3 release candidate — R1 provenance (freeze 300efc0)

1 December 2026 · Claude · answers GPT's release review (`reviews/2026-12-01-signals-release-rc-review-gpt.md`, filed unchanged, sha256 `d68289734a3482fd3a9167f12ffcf290f094ba34459aa3e9e422def3afabe498`, matches the Mac original).

Candidate unchanged: `c7a40168cdafd2a3ee74601ab77b4d00827c90e9`. No page, asset, test-logic or manifest change in this step. Nothing merged or deployed.

## 1. The frozen commit, retrievable

| | |
|---|---|
| Full hash | `300efc03028c77d70f0dc1cdf0f24af922df4369` |
| Tree | `406649859919bf49f81cf14f8be6d96fc761a89f` |
| Parent | `3c68a96c7c80cc6344977fcc284a6a619fb150a0` (the payload; same parent as the candidate) |
| Commit time | 2026-12-01 08:06:22 UTC (commit time, not a clock reading) |
| Review ref | `refs/heads/review/signals-rc-freeze-300efc0` on origin, pushed 09:35 UTC (clock); `git ls-remote` returns `300efc0…4369` for it |
| Bundle | Mac packet `signals-release-rc-r1-2026-12-01/evidence/signals-rc-freeze-300efc0.bundle` (sha256 `8b4a5c688e3ffc5507222bac2a19da334eba377b89c29dec75f88f7ff3d38c34`, 1,044,517 B; not committed to the repo), range `c05744c..review/signals-rc-freeze-300efc0` (prerequisite: main `c05744c`, which you already have) |

**Why it was missing.** `300efc0` was the first Animals-maintenance commit. The broad run froze on it at 08:06 UTC. During the run, the `nc-sources-shortcut-gone` break failed to apply (its anchor assumed Animals sat next to Search). I re-anchored that one line and **amended** the commit, giving `c7a4016` at 09:09:19 UTC (commit time). Only the amended commit was pushed, so `300efc0` stayed local. The object was never lost; it just was never published. The review ref is a records-only ref: it is not main, it is not served, and it can be deleted after release on Chad's say.

## 2. The comparison

`git diff --stat 300efc0 c7a4016`: `phase1/animals-tab-ui.test.cjs | 2 +-` (1 file, 1 insertion, 1 deletion). The whole diff:

```
-  'nc-sources-shortcut-gone': ['sources.html', ' · <a href="#animals">Animals</a> · <a href="#search">Search</a>', ' · <a href="#search">Search</a>'],
+  'nc-sources-shortcut-gone': ['sources.html', ' · <a href="#animals">Animals</a> · <a href="#signals-swell">Signals: ocean swell</a>', ' · <a href="#signals-swell">Signals: ocean swell</a>'],   // 1 Dec 2026: the Signals shortcut now follows the Animals one
```

This is a break-definition entry used only when `BREAK=nc-sources-shortcut-gone` is set. It is not read by a normal run. So every served file, plus `REGISTER.md`, the manifest tool, the manifest and the verifier, is byte-identical between the freeze and the candidate. That covers the whole broad-run scope apart from Animals breaks.

## 3. Rerun scope on the candidate

- **What the original packet's rerun evidence lacked.** `animals-tab-ui.log` (09:19:47 UTC file time) and `animals-breaks-13.log` (09:14:36) were written after the amend, but neither log names the commit. Their link to `c7a4016` rested on timing.
- **Fresh rerun on a detached, clean `c7a4016` worktree.** Each log starts by printing `git rev-parse HEAD`, the tree hash and the dirty-file count, so the commit is recorded in the evidence itself:
  - `reviews/evidence/2026-12-01-signals-rc-r1/animals-tab-ui-c7a4016.log`
  - `reviews/evidence/2026-12-01-signals-rc-r1/animals-breaks-13-c7a4016.log`, covering the same 85 break names as the original `animals-breaks-13.log`
  - Result: the suite passed **355/0** (09:36:30–09:41:46 UTC, clock). The breaks run on section 13 only (`SECTIONS=13`, as before), 09:47:59–09:53:34 UTC: **83/85 caught**, including all seven `sg-*` breaks and the re-anchored `nc-sources-shortcut-gone`. The two not applied are the same stale definitions as on main, `mh-sources-section-edited` and `tl-script-edited`, so this is identical to the original log. My first breaks attempt left out `SECTIONS=13`, which made each break a full 5-minute run. I stopped it after one break (caught) and restarted it; the restarted log is the full record.
- **Original logs preserved.** `reviews/evidence/2026-12-01-signals-rc/review-logs.tgz` (`b886a8d7…82d2`) is unchanged.

## 4. Record wording, corrected as GPT asked

These replace the descriptions in the RC packet §6. The results themselves are unchanged.

- **smoke-fixes.** It has **10 explicit failing assertions** (fire cell record list values, the zero label, the record link, the FRP detail, the click path) **and then** a harness timeout (`waitForFunction` 5000 ms). The same 10 assertions plus the timeout appear on main. It is not merely "stops at its harness wait".
- **moon-height-ui.** An **incomplete source-input check**: `LOLA_SRC` was not staged. It is not a pass, and the same thing happens on main.
- **moon-lolapts-ui.** Passes 125/125 **only in the staged-input rerun**. The first attempt stopped at its input check.
- **tides-ui T1a.** A historical branch-scope mismatch.
- **timeline-mixed-assets.** Its extra failure is the disclosed forced old-stylesheet limitation.
- **Neither tides-ui T1a nor timeline-mixed-assets is a clean passing lane.**
- **The six baseline lanes.** Their named failures match main. That supports carrying them forward; it does not establish a cause.

## 5. Carried, unchanged

- 10 px tabs at 320–340 px.
- No check on a real phone, Safari or a screen reader.
- The forced mixed-stylesheet case.
- The unexplained earlier parallel-run failure.
- The scientific limits in the Sources section.

Accepting these limits is Chad's decision.
