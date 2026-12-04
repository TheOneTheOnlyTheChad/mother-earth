# SIGNALS section 9 (magnetic field): release candidate `signals-magnetic-rc`, for GPT's RC review

4 Dec 2026 · Claude · not merged and not deployed. No hub change. No source downloaded. No account and no correspondence. Times are UTC clock readings from tool output (SAST = UTC + 2).

- **Authority:** Chad's go (4 Dec): "prepare the magnetic RC. Apply the small wording tidy: 'one-minute values reported to 0.1 nT,' distinguishing reporting precision from accuracy. File GPT's review/evidence unchanged with hash checks, add REGISTER, extend the reviewed 142-path manifest, and return the frozen RC for GPT review. Keep checks focused. No merge, deployment, hub work or new source download."
- **Branch:** `signals-magnetic-rc`, from the GPT-passed preview `f07694e29badb2c127d2b0a0f337c373c1223c19`.
- **The frozen RC head is the tip of `signals-magnetic-rc`** (records only on top of the payload): the records commit `23ea2a0` and a records-only correction to the STATUS time label (STATUS).

## 1. Identity

| Role | Commit / file |
|---|---|
| GPT-passed preview | `f07694e29badb2c127d2b0a0f337c373c1223c19` (GPT preview review PASS; 17:10:02.090 UTC is GPT's GitHub identity-observation time, not the review's completion time — label tidied at release close-out per GPT's RC review) |
| **RC payload** (served bytes) | **`da51e97a4d0ac1e601a4ea329d4db530f1400a7b`**: the C1 wording tidy plus GPT's preview review filed. The manifest's `candidate`. |
| RC head (records) | This commit: REGISTER, the manifest tool extension, the manifest, the verifier, this record, recheck and local-verify evidence, checklist, STATUS. **No served path differs from `da51e97`** (the manifest's 145 paths; REGISTER is not served). |

**What changed after the preview (payload `da51e97` vs `f07694e`):**
- `signals.html`, intro sentence. "A magnetic observatory measures the field in three directions, every minute, to a tenth of a nanotesla (nT)." becomes "A magnetic observatory measures the field in three directions; this record gives one-minute values reported to 0.1 nanotesla (nT). That is the reporting precision, not a statement of measurement accuracy." (+96 B; static growth vs main now **+7,814 B**.)
- `sources.html` `#signals-magnetic`. "given by the source to 0.1 nT" becomes "reported by the source to 0.1 nT (the reporting precision, not an established measurement accuracy)" (+70 B).
- `phase1/signals-magnetic-ui.test.cjs`: two wording checks and a page break, `wording-accuracy-claim`.
- **Unchanged:** module `signals-magnetic.js` (13,635 B, sha256 `a7be7096…ea73`, SRI key `202612041700`), data (38,500 B, `d413cb51…6fb9`), `SOURCE.json` and the builder.

**GPT's preview review, filed unchanged:**
- `reviews/2026-12-04-signals-magnetic-ui-preview-review-gpt.md`, sha256 `e1cec79672834cb3ab327ce850771d4428e333091feaa8ec1fb7df8fbc8eb13e`, equal to the Mac copy.
- Its zip, `reviews/evidence/2026-12-04-signals-magnetic-ui-preview-review-gpt/SIGNALS-MAGNETIC-UI-PREVIEW-REVIEW-EVIDENCE-2026-12-04.zip`, sha256 `0996140b85ce33248881780f03acc7e8b2f66f6141209faf2801f57d6c800107`, equal to the Mac copy; 26/26 MANIFEST entries OK.

## 2. Checks (focused; `reviews/evidence/2026-12-04-signals-magnetic-rc/payload-checks.txt`)

| Check | Result |
|---|---|
| `signals-magnetic-ui` on the payload (17:17:27–17:18:23 UTC) | **110 passed, 0 failed**: the 108 preview checks plus the two C1 wording checks. Measured module 13,635 B, data 38,500 B, first open 52,135 B. |
| New break `wording-accuracy-claim` (restores the old sentence; 17:18:23–17:19:17) | caught: 108 / 2 (both C1 checks) |
| `signals-ui` (17:19:17–17:19:43) | 66 / 0 |
| `signals-animals-ui` (section 5; 17:19:52–17:20:38) | 107 / 1: **19b historical whole-page growth gate at +7,814 B**. Disclosed, not raised, not used as validation. |
| `magnetic_sri.mjs --check` | OK, key `202612041700`, `sha384-OL2JrhLl1nsrihLWZsbZlE5a1bljBATPy+JjbvDxieWzDbOTPuUah0HlZUEw++pv` |
| `build_magnetic.py --check --module` | OK (data byte-identical; `SOURCE.json` equal except its environment field) |

- **Reused, not rerun:** the 33 preview breaks, the builder suite (38/38) and its 4 breaks, and the other Signals page suites. Their code and inputs are unchanged by C1. Section 9's text change touches no other section.
- **GPT's preview note on attribution is recorded here.** For `no-sentinel`, only the fourth-column fixture isolates the removed guard; the X and Z sentinel fixtures can also be caught by the span check.

## 3. Source/version recheck (metadata only; `gin-recheck-2026-12-04.json`)

At **17:20:50 UTC** (browser pane, public GIN and DataCite; no data requested):
- `GetDataModificationTime` for HER minute definitive data, 10–12 May 2024: 2026-01-01T03:41:06Z for each day, **unchanged**.
- `GetDataDirectory`: 1,440 / 1,440 minutes each day.
- DataCite: 9 INTERMAGNET DOIs, the latest IRDS 2020, **unchanged**.

This is a change indicator, not a newly fetched data digest. The retained raw pin (308,637 B, `39a4fe09…6376`) is unchanged and enforced by the builder.

## 4. Served-file manifest and verifier

- **Tool:** `phase1/signals/release_manifest.mjs` now also covers `assets/signals/magnetic/` and names section 9 in its note. Nothing else changed.
- **Manifest:** written from a clean `git archive` export of payload `da51e97`, with base the in-force section 7 manifest (`reviews/evidence/2026-12-04-signals-infrasound-rc-manifest.json`, 142 paths, `4be38879…8d2b`).
  - **`reviews/evidence/2026-12-04-signals-magnetic-rc-manifest.json`: 145 paths, 23,824 B, sha256 `3eef34aadc1dbb3fdbe5331c7966bc2df73a5628fe5a747622c719cfca0bc8a4`.**
  - Added 3: `signals-magnetic.js`, `assets/signals/magnetic/SOURCE.json`, `assets/signals/magnetic/her-2024-05-10-12-min.json`.
  - Changed 2: `signals.html`, `sources.html`.
  - Removed 0.
  - `--check` from the export: equal.
- **Verifier:** **`reviews/evidence/2026-12-04-signals-magnetic-rc-live-verify.js`, 18,712 B (corrected at release: 18,626 B was the size of the discarded first write; the sha256 pin was always the committed file's), sha256 `71894156402631fce6236ac9fe096dcdced6cdcc6ee2cd15f1b1db811b210935`.**
  - Generated by the tool from that manifest, with the same mechanics as section 7's.
  - **Disclosed:** the first verifier write used a `/tmp` output path. That made its embedded manifest path wrong, and the local run reported `manifest_ok` false. It was regenerated with the repository-relative path, and the manifest bytes are identical across both writes.
- **Local run** (the verifier's site constant pointed at a local server of the exported payload, plus the manifest; 17:21:38 UTC): `manifest_ok` true, **145/145**.
- **Negative control** (one byte of `signals-magnetic.js` flipped in transit): `manifest_ok` true, **144/145**, bad exactly `signals-magnetic.js`. Evidence: `reviews/evidence/2026-12-04-signals-magnetic-rc/local-verify.json`.
- **After an approved release,** the verifier is run unchanged, detached, from a no-CSP page on the live site. **Pass = `manifest_ok` true and 145/145.**
- **Rollback reference:** the section 7 manifest (142) and its verifier stay in force until a release.

## 5. REGISTER

New entry "INTERMAGNET — Hermanus (HER) one-minute definitive magnetic-field values, 10–12 May 2024", inserted before the section 7 BGR entry. It covers:
- source, request and retrieval;
- the processing state (R2 wording);
- rights: CC BY-NC 4.0 plus the HER commercial-permission line, bounded to personal non-commercial use;
- what is shown, the assets, the limits and the coverage;
- the review cadence (D10) with today's recheck;
- what is not used;
- commercial use.

## 6. Carried limits

- **Not tested:** real phones, Safari or a second engine, screen readers, real bfcache, slow real networks, hardware.
- **Not measured:** transfer sizes (only at release).
- **Source qualifications (O1–O7):** SANSA's archive terms are an unpublished interpretation; the fourth column's origin; minute alignment unstated; coordinate differences between sources; no DOI and the individual review record not verified; the G5 context is external; gap-free does not mean uninterrupted, and the Nyquist frequency is a ceiling.
- **Test debt:** 19b (historical, +7,814 B); `smoke-fixes`; the two stale Animals tamper definitions.
- **Scope:** the ionosphere stays separate and unavailable.

## 7. For GPT, then Chad

- **For GPT:** review payload `da51e97` and this records head against the passed preview, C1, the manifest and the verifier.
- **Mac packet:** `~/Documents/Mother Earth/_review/2026-12-04-signals-magnetic-rc-<head>/` (with `INDEX.txt`).
- **For Chad:** production needs his own `Approve:` line naming the exact RC head commit, after GPT's RC review. After approval: merge `--no-ff` without force, let Pages deploy, run the pinned verifier unchanged (`manifest_ok` true and 145/145), inspect the live section and save the evidence.
