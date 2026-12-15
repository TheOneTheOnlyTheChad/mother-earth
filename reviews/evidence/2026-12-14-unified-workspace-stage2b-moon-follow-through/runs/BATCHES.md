# Moon follow-through raw receipts, by batch (filed 15 Dec 2026 after GPT's Stage 2.c review, R1)

| Folder | What | Suite bytes (sha256) | Preload | Status |
|---|---|---|---|---|
| `batch1-fu/` | first follow-through batch, 14 Dec ~22:11–22:38 SAST, plus the expected-mode demonstrations | suite before the drawn-place row was added | `expect-mode.cjs` rev 1 | **superseded** (markershift not caught: 69/0) |
| `batch2-fu2-final/` | final batch, 14 Dec 22:43–23:15 SAST; the results table in `STAGE-2B-MOON-FOLLOW-THROUGH.md` | `cb1decc4914c014646df7ffead9ddefcaa4e80cdd51c70091aa9f7e0b4491f7f` (= blob at `87b59952`) | rev 1 `71be7ea6…` | final; nothing rerun |
| `batch3-renamed/` | proof and released after the limb/label row renames (15 Dec) | `9e1537e94b8bfc85f5c41a5be53dbb81bc52c0c1f97a7f5c8b390c866b9ab01c` | rev 2 `21d1dc32f71abce9…` | fresh run because the suite bytes changed; no assertion changed; no fault reruns |

Commands: batch 2 `UW_EXPECT=proof|released NODE_OPTIONS="--require phase1/uw/proof/expect-mode.cjs" node phase1/moon-lro-path.test.cjs <base>`, proof on the forced-proof server (8899), released on the plain server (8897), `BREAK=<fault>` for the faults. Batch 3 is the same with rev 2 (`reviews/evidence/2026-12-15-unified-workspace-stage2c-recheck/rc.sh.txt`).
Logs are unedited apart from removing the sandbox's proxy notice lines. The top-level `runs/*.log` files from the earlier packet were a mix of batch 1 and batch 2; they are replaced by this split.
