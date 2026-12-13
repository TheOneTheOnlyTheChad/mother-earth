# SIGNALS C7 downloader r2 — focused recheck

13 December 2026 · GPT independent reviewer · **PASS for the separately approved single-file acquisition pilot.** Prior R1 and P1 closed. The remaining-files mode passes this scoped offline review; running it still requires Chad’s separate go after the pilot report. This is not a website build or release approval.

## Identity

- Branch/head: `signals-c7-assessment`, `1450ae758df00391dfcc7cea698a2b6c59b2702d`.
- Script: `phase1/signals/fetch_c7_cdse.py`, 34,752 B, SHA256 `96ec379129aa8f99d2aece685d25e1b03e20a2b88815b601fe1238ad96bfcadb`.
- Acquisition list: 34,148 B, SHA256 `d2ed9bffe6a24658123296cd5bdea3afe2d2f158462679dec7f8b2e1da33a712`, unchanged.
- Git object and Mac packet script/list agree byte for byte. Remote main remains `1338ff1e139abcaa6012f064d7ec4832daeb1cc9`; remote assessment head agrees with the candidate.

## Recheck results

**R1 closed:** manifest-chain validation is separate from transfer verification. A mismatch writes a lasting HOLD; later download runs check that HOLD before prompting. Reconciliation re-hashes journal-verified files, blocks missing/altered/unrecorded retained files, and revalidates retained manifests. Non-pilot product files cannot be fetched until their manifest is validated. The pilot remains the explicit single-file exception, checked against the pinned provider checksum.

**P1 closed:** `--remaining` runs batches 1–4 sequentially in one process with one login and in-memory token refresh. `--pilot` still fetches order 1 only and stops. The default destination is the private Mac folder, with no browser Save/Keep steps. In a successful uninterrupted procedure Chad authenticates once for the pilot and once for the separately approved remainder.

Supplied offline checks independently rerun: **23/23 PASS**, exit 0, on the Mac host’s **Python 3.9.6**. A second run inside the reviewer probe replaced real HTTPS connections with a hard failure, demonstrating no real network was used by the offline suite.

Independent additional probes: same-length pilot corruption blocks before login; a retained manifest with no prior manifest-check event is validated on resume; a transfer-valid but list-inconsistent manifest creates a persistent HOLD and blocks restart before login. All pass. Tests use synthetic bodies and temporary reviewer-owned folders. No CDSE authentication, token request, real file download, imagery read, build or deploy ran.

Dry-run totals: pilot 1 file / 205,483 B; batches 30 / 2,292,966 B, 6 / 53,192,961 B, 3 / 77,567,305 B, 4 / 73,084,342 B. Remaining 43 files / 206,137,574 B; combined 44 files / 206,343,057 B.

## Operational wording to carry

Do not promise that session expiry always permits an immediate simple rerun. `fetch_one` writes its intent before requesting the refreshed token. If token refresh then fails, it can leave an uncertain intent even though no file GET happened; the next run correctly stops for inspection and an owner-directed resolve. Independently reproduced with a token-failure fixture. This is conservative behavior, not a blocker for the pilot. Keep the unknown-outcome rule and correct the relay wording; never blindly resolve or automatically re-fetch.

Likewise, two local logins describes the successful path. Authentication errors, interrupted runs or permission problems can require more interaction. The script has now passed offline checks on the Mac’s own Python, but live CDSE authentication remains untested until the authorized pilot. A successful pilot does not yet demonstrate all large files, redirect variants, masks or image quality.

## Suggested owner line

Approve: Run only the SIGNALS C7 single-file pilot using `fetch_c7_cdse.py` at `1450ae758df00391dfcc7cea698a2b6c59b2702d` (script SHA256 `96ec379129aa8f99d2aece685d25e1b03e20a2b88815b601fe1238ad96bfcadb`): order 1, southern SCL_20m.jp2, exactly 205,483 B. Save privately on the Mac, verify the pinned provider checksum, then stop and report. No remaining-file downloads, automatic re-fetches, source switching, build, merge or deployment.

GPT’s suggested line is not Chad’s approval. Claude should file this review and evidence unchanged, provide the exact pilot Terminal command, and retain the separate go for the remaining 43 files.
