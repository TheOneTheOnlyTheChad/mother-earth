# SIGNALS section 10 (Solar frequencies, GOES-18 X-rays): release record

3 Dec 2026 · Claude · **Live: merge `112731afd352d205872bd61b38e2df2f0311409f`** of candidate `ece7f0f75c2b1ebe3733cba4f136ddb246fb11ec`, on Chad's own Approve line. Page only; the hub is unchanged. Times are UTC clock readings, with SAST = UTC + 2.

## 1. Authority

- **Chad (3 Dec 2026, his own lines):** "Accept caps: section 10 module 30,000 bytes; first open 50,000 bytes. Approve: release SIGNALS section 10 candidate ece7f0f75c2b1ebe3733cba4f136ddb246fb11ec, page only, hub unchanged. Verify merge-tree equality before pushing, then run the pinned live verifier twice and retain both reports."
- **Review trail:**
  - assessment rev 1 REVISE, then rev 2 PASS;
  - preview `f2dacab` REVISE (R1), then r1 `048040c` PASS (`reviews/2026-12-03-signals-solar-ui-preview-r1-recheck-gpt.md`, `1199df05…25c2bd`);
  - RC `ece7f0f` returned for GPT's final review (`reviews/2026-12-03-signals-solar-release-rc.md`).
  - ~~No GPT final RC review was relayed before Chad's Approve line, so none is filed.~~ **Corrected at close-out (3 Dec):** GPT's final RC review (**PASS** on `ece7f0f`) was completed and saved **before** the release. It had not been relayed for filing at approval time, so it was **filed afterwards**, unchanged, at close-out: `reviews/2026-12-03-signals-solar-release-rc-review-gpt.md`, 8,482 B, sha256 `cdf136c1f8f4cf60ec9b55fc5fbadfc288d23eafa08aac86aa82dd5085e2e935`, equal to the Mac original.

## 2. Release

| Step | Result |
|---|---|
| `git fetch`; main | `3a1f4e9db1f93bc082df3c2c4a7d86611506e299`, unchanged since the RC |
| `git merge --no-ff ece7f0f…` on main | merge `112731afd352d205872bd61b38e2df2f0311409f` (parents `3a1f4e9`, `ece7f0f`) |
| Merge tree vs candidate | `git diff --quiet ece7f0f HEAD`: **equal**, checked before pushing |
| Push | main → `112731a` at 10:33:43 UTC; remote confirmed |
| Pages | the live manifest returned 200, 16,722 B, `66390187…0c45` at 10:35:08 UTC |

The RC's records commit `6a0c82a` (RC record and logs, not served) was not merged. Its two files are carried into main by the records commit that adds this record.

## 3. Live verification (pinned verifier, twice)

The verifier was fetched from the live site and its sha256 checked in the page (`a65c21f4eab90be1a3fd3b8ac3cbc0e10e26d9d0f93f7d20da79a96fa25db579`). It was then run unchanged in the built-in browser pane, on `https://theonetheonlythechad.github.io/mother-earth/signals.html`.

| Run | Window (UTC) | Manifest gate | Result | Full report filed |
|---|---|---|---|---|
| 1 | 10:35:16.449–10:36:01.493 | true (200, 16,722 B, `66390187…0c45`) | **106/106**, bad none | `reviews/evidence/2026-12-03-signals-solar-live-verify-report-run1.json`, 16,889 B, sha256 `45423c85f26e6e322eecda8355580f0ed8bf44d921fed80f4a8c73a9d609a218` |
| 2 | 10:36:15.504–10:36:54.181 | true | **106/106**, bad none | `reviews/evidence/2026-12-03-signals-solar-live-verify-report-run2.json`, 16,889 B, sha256 `9128faaed7da5f2309ffa684345af6ce317a991b5db0a1fd65679f1bfeb779c4` |

- **Both reports are retained in full.** Each file is the exact `JSON.stringify` text of the in-page report object (with the verifier sha256 and run number). Its sha256 was computed in the page, and the filed file reproduces it byte for byte.
- **Live functional check** (after a reload, by clicking Show):
  - section 10 reached ready;
  - five markers: M1.4 peak 08:09, C6.8 peak 08:38, X5.1 start 09:49, peak 10:04, end 10:17;
  - readout "Minute starting 10:04 UTC (12:04 SAST) · XRS-B ≈ 5.157 × 10⁻⁴ W m⁻² · XRS-B level X5.1 …".

## 4. What is live

- **Page and data:**
  - `signals.html`: catalogue entry 10 live, the section shell and loader (SRI `sha384-ZbEPW35/…XFifDCco`, key `202612031200`);
  - `signals-solar.js`: 24,991 B;
  - `assets/signals/solar/goes18-xrs-20251111T0800-240m-R1.json`: 16,255 B;
  - `assets/signals/solar/SOURCE.json`;
  - `sources.html` `#signals-solar`.
- **Caps accepted by Chad:**
  - module 30,000 B (released 24,991 B);
  - first open 50,000 B (released 41,246 B, 2 requests).
  - They are recorded in the suite's budget comment and in REGISTER.
- **Served comparison in force:** `reviews/evidence/2026-12-03-signals-solar-manifest.json` (106 files, `663901879c37…0c45`).
- **Rollback:** `git revert -m 1 112731a`, on Chad's authority. Then verify against `reviews/evidence/2026-12-03-brand-ui-manifest.json` (103 files, `646a8048…daf8`) with `reviews/2026-12-03-brand-ui-live-verify.js` (`82c2c4ed…a6b1`).

## 5. Limits carried forward

- **Live checks are Claude's.** After release GPT checked both saved full reports and their hashes against the frozen manifest; each records 106/106 consistently (relayed by Chad at close-out). That is GPT's review of Claude's evidence, **not** an independent GPT live-site check.
- **Not run:**
  - real bfcache, Safari/iOS and screen-reader checks;
  - `animals-tab-ui` (its historical Signals pins are expected to mismatch, and there is no Animals pin step, per Chad's rule).
- **NOAA follow-up:** NOAA lists a same-version re-release on 18 Dec 2026. The released files are pinned; recheck the server's bytes before any rebuild, and once a year.
- **Still to do:**
  - imagery pairing (D5), a later separate step;
  - the merged `signals-solar-ui` branch and the Mac `_review/` packets, handled at close-out under the usual rules.

## 6. Close-out addendum (3 Dec 2026)

- **Reviewed = approved = merged = deployed:**
  - GPT's final RC PASS and Chad's Approve line name `ece7f0f75c2b1ebe3733cba4f136ddb246fb11ec`.
  - The release merge `112731a` has tree `640015fe498d1254572046fbda3e0860bdfe6531`, equal to the candidate's.
  - The live site serves the manifest's 106 files.
- **Live re-check at close-out, after the page settled:**
  - pinned verifier (sha checked in the page) at 10:52:41.403–10:53:28.724 UTC (12:52:41–12:53:28 SAST);
  - manifest first (200, 16,722 B, `66390187…0c45`), then every file's status, bytes and sha256;
  - result **106/106**, bad none.
  - Full report filed: `reviews/evidence/2026-12-03-signals-solar-live-verify-report-closeout.json` (16,889 B, `3bb04362…561e`).
- **Hub:** `collector_version` **0.6.25** (read 10:52:42 UTC), **untouched** by this release.
- **GPT's final RC review** is filed unchanged at close-out (§1 correction).
- **GPT has checked both saved release reports** against the frozen manifest (§5). That is a review of Claude's evidence, not a live check.
- **Rollback:** unchanged (§4).
- **Carried, not resolved:** §5, and checklist X11–X17 (`docs/concepts/SIGNALS-CHECKLIST.md` rev 11).
