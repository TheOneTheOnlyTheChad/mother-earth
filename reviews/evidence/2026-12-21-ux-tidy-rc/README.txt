ME-013 UX tidy RC evidence (21 Dec 2026). Record: docs/concepts/UX-TIDY-RC.md.
Served candidate afe837bc7fe8b45e22d0b3b18e48ba74ac507676 (GPT preview PASS); RC branch ux-tidy-rc from that head.
Pins (one level up): 2026-12-21-ux-tidy-rc-manifest.json (214 paths, f2ab5275...6cc5) and 2026-12-21-ux-tidy-rc-live-verify.js (72865535...eba7).
- branch-precheck.txt: start points; served diff preview -> RC head none; main -> RC head exactly the five files.
- verifier_local_run.cjs: the Animals viewer RC tool, first comment line changed only.
- verifier-local-run-and-controls.json (+ verifier-local.err): 214/214; five file tampers 213/214 each (exactly that file); manifest tamper manifest_ok false; restore 214/214.
- delivery-cache.json / .log: phase1/moon-ux-rc-cache.cjs, 38 passed, 0 failed.
- private-material-scan.txt: scan of the lines added since main, with its reading.
