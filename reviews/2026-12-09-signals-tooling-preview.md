# SIGNALS tooling-only preview: T1 and T2 fixed; T3, X14 and Schumann `draw-failure-ready` diagnosed (9 Dec 2026). For GPT's review

9 Dec 2026 · Claude. Branch `signals-tooling` from main `8aa1d0ad8e8654f7b1d7d011f1dc2c5d583aa2fa` (F1 released, records). **No served file changes, no download, no deployment, no handover.** The completion plan moves to **rev 1.7**.

**Chad (9 Dec):** "From current main, prepare a bounded tooling-only preview fixing T1 and T2. Check canonical and symlinked Mac execution, preserve the generated served bytes, and confirm the progress message accurately describes coverage. Use focused checks. Update the completion plan to a new revision… reconcile it with checklist rev 103. Also give us a concise diagnosis and proposed next action for T3, the nine-markers harness error and the Schumann intermittent mutation result, reusing existing evidence where sufficient. Don't widen into a blanket test cleanup or repin historical tests merely to make them green… No served changes, downloads, deployment or handover. C2 spectral band overlays is the proposed next feature, on my separate go."

## 1. Identities and scope
- **Tooling commit:** `efb4def1eafd97b537f726b4f4e2c363c1492568`. The preview head is the records commit that carries this file.
- **Changed tooling:** `phase1/signals/build_overview.mjs` (T1), `phase1/signals/release_manifest.mjs` (T2), and the new `phase1/signals/tooling-t1-t2.test.mjs`.
- **Records:** this file, its evidence, plan rev 1.7, checklist rev 104, STATUS and START-HERE.
- **Served paths:** none of the 162 in the in-force manifest changes (`git diff 8aa1d0a efb4def` over the manifest's paths: 0).

## 2. T1: the overview builder silently did nothing through a symlink
- **Cause:** Node reports `import.meta.url` as the real path, but `process.argv[1]` keeps the path as typed. Through a symlink the old guard `process.argv[1] === fileURLToPath(import.meta.url)` was false, so the command did nothing and exited 0. This applies to a linked folder, a linked file, or macOS temp folders (`/var` → `/private/var`).
- **Fix:** `isMain(argv1)` compares `fs.realpathSync` of both sides; it is false for a missing or other file. It is exported for the test. Nothing else in the builder changes.
  - The same guard occurs nowhere else in `phase1/signals/`.
- **Checks** (`tooling-t1-t2.test.mjs`, 1a–1i), run in throw-away copies with a space in the path:
  - canonical relative and absolute runs (1a, 1b);
  - a symlinked folder, a symlinked file, and a relative path inside the link (1c–1e);
  - importing through the link runs nothing (1f);
  - `isMain` edge cases (1g);
  - a real difference still exits 1 through the link (1h);
  - **`--write 202612081300` through the link reproduces `signals.html`, `signals-overview.js` and `overview_rows.json` byte-identical to the repository (1i).** This is the "generated served bytes preserved" check.

## 3. T2: the manifest's progress line did not describe coverage
- **Cause:** the line was a hand-kept folder list that never gained `assets/signals/ionosphere/`. Coverage was always correct.
- **Fix:** the line names the folders whose files the script actually collected and counts the paths kept from the base manifest, so its parts add up. The header comment names the ionosphere folder. Manifest content and logic are unchanged.
- **Output now:** `162 paths (62 root page files; 28 SIGNALS data files in 8 folders: …landsat/, …spectral/, …schumann/, …infrasound/, …magnetic/, …gw/, …radioastro/, …ionosphere/; 72 further paths kept from the base manifest)`. The 72 include sections 3–6 and 10, Moon, Sun, Tides, Animals and other carried paths.
- **Checks (2a–2d):**
  - 2a: a manifest written from a copy of the current tree equals the in-force F1 manifest (same 162 paths, bytes and hashes; nothing added, changed or removed).
  - 2b: the line names every folder the script collects (read from its own `dirFiles` calls), ionosphere included, with the right counts.
  - 2c: the parts add up (62 + 28 + 72 = 162).
  - 2d: no folder is named that was not collected.

## 4. Results
| Run | Where | Result |
|---|---|---|
| `tooling-t1-t2` | container (Node 24) | **14/14** |
| `BREAK=old-guard` (pre-fix guard) | container | 10/14; fails 1c, 1d, 1h, 1i (silent exit 0, as reported) |
| `BREAK=old-message` (pre-fix line) | container | 12/14; fails 2b, 2c |
| `tooling-t1-t2` and both breaks | **Mac**, inside `~/Documents/Mother Earth/_review/t1t2 run/` (VM shell, Node 22; `git archive` of `efb4def`) | 14/14; breaks 10/14 and 12/14 |
| direct `build_overview.mjs --check` through a symlinked folder | Mac (same) | `OK: rows, module, table and SRI agree (42 rows; key 202612081300)`, exit 0 |
| `build_overview.mjs --check` | repository root | OK |
| `signals-overview-ui` | main `8aa1d0a` / preview `efb4def` | 45/46 / 45/46; builder break `quality-date-insensitive` still bites (43/46) |
| `signals-iono-activated`, public (includes `check-activated` and the overview check in an export) | preview `efb4def` | 53 passed; 0g/0k fail as on main (0k now lists no served file) |

- **Mac execution, stated precisely:** the Mac runs used the desktop app's shell, which is a Linux VM on the MacBook working directly in your Mother Earth folder. They were not native macOS. The T1 mechanism (`argv[1]` keeps the link while `import.meta.url` is resolved) is the same in both, and the symlinked-folder and symlinked-file cases reproduce it. A native macOS `/var` → `/private/var` run is not covered; it is one Terminal command for Chad if wanted (see §7).
- **Overview suite 0g:** its historical scope gate now also lists `phase1/signals/tooling-t1-t2.test.mjs`, alongside F1's four files, as on main. This is a by-construction exception and is not repinned.
- **Private-material scan:** only the public `check-activated` was run. The preview changes no image, served file or private-derived record, and the local private-input scan belongs to an RC.

## 5. Diagnoses and proposed next actions (none started)
**Correction (9 Dec, after GPT's review R1/R2; see `reviews/2026-12-09-signals-testdebt-repairs.md` §2):** the X14 proposal below was incomplete (14e's `readAt` and block 15 also abort on a missing chart), and in the Schumann row a later redraw does not make the mutation "look caught": it **masks** the broken first-draw route. All three items are now repaired on the same branch. The rows below are kept as first written.

| Item | Diagnosis | Evidence | Proposed next action (tests-only, on Chad's go) |
|---|---|---|---|
| **T3** sound suite, 12 failures | 11 of 12 (9 ×4, 10a, 10c–e, 11c, 11d, 13f): the suite re-stamps the **first** `s.integrity` in `signals.html` (line 67). Since the overview release (`66d8d11`, 8 Dec) that is the overview's loader, so an altered sound module is refused at its fingerprint and the failure path under test is never reached. 1 of 12 (1c): a frozen catalogue-control list from before §11/§12A. No product defect. | As committed: 74/86. A throw-away copy re-stamping the sound loader: 85/86, only 1c left (`diag-T3-*`). First loader at `c1c69c7` was sound's; at `66d8d11` the overview's. | One-line fix aiming the re-stamp at the sound loader, which restores real coverage of 11 failure paths. For 1c, keep it as a disclosed historical exception or replace the frozen list with a structural check. |
| **X14** `nine-markers` (solar) | The mutation is caught (20 failures). Then check 14 reads a chart path that correctly does not exist, and the helper `segs(d)` calls `d.match` on `undefined` (TypeError, line 88), so later checks never run under this mutation. No product defect; the normal run is unaffected. | `diag-X14-solar-ui-break-nine-markers.log` (rerun once) | Make `segs` count a missing path as failed (for example −1), so the run completes and reports every check; rerun `nine-markers` to completion. |
| **Schumann `draw-failure-ready`** | Two routes reach a drawing failure: the reveal draw (`signals-schumann.js` line 90; the mutation silences it) and the ResizeObserver redraw (line 180, which calls `fail(…, 'draw')`). Under the mutation the page briefly says `ready`, then the redraw can turn it into `failed: draw`. Check 12a reads the state once after `settle()`, so it races; under load the redraw can win and the mutation looks caught. Released code fails on the first route; no product defect. | Code reading; filed F1 logs (one parallel false pass, 3/3 isolated catches) | Record every state reached during check 12 and require that `ready` never appears; run the isolated control three times to show it is deterministic. |

None of these repins a historical test or changes an expectation merely to make it pass.

## 6. Plan and checklist
- **Plan rev 1.7:**
  - F1a, F1b and E14 are marked ☑, with an F1 row in the completed table.
  - The in-force comparison is the F1 manifest `30138af2…e2b8`.
  - T1 and T2 are fixed on this preview; T3, X14 and the Schumann item carry their diagnoses and proposals.
  - A §4a table reconciles with checklist rev 103.
  - C2 band overlays is the proposed next feature, on Chad's separate go.
- **Checklist rev 104:** Q4 updated to match (T1/T2 preview; T3 diagnosed).

## 7. For GPT's review, and carried items
1. The T1 guard (`isMain` real-path comparison) and whether the Mac-VM symlink evidence is sufficient. A native-macOS line, if wanted, for Chad's Terminal:
   `cd ~/Documents/Mother\ Earth/_review/t1t2\ run/me-efb4def && ln -sfn "$PWD" /tmp/me-link && node /tmp/me-link/phase1/signals/build_overview.mjs --check`
   It is expected to print `OK: …`. The old code printed nothing.
2. The T2 wording, and that 2a–2d tie the line to real coverage.
3. The three diagnoses and proposed actions.

**Carried, unchanged:** Chad's two privacy decisions; the eleven merged branches plus `signals-polish` and `signals-polish-rc` for Chad; Animals 13bf; activation 0g/0k; overview 0g; Safari, phone, VoiceOver, bfcache and transfer-size gaps.

The Mac folder `_review/t1t2 run/` and `_review/t1t2-mac-run.tgz` are test copies only; they go to `_to_delete/` at close-out.
