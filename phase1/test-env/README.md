# Browser-test environment for the `phase1/` suites (recorded 14 Dec 2026, Stage 2.b recheck)

**Why this exists.** On 14 Dec a later `npm install --no-save <one package>` in `/home/claude/spike` removed every package that earlier `--no-save` installs had added. One suite set was running at the time and was rerun afterwards. GPT's Stage 2.b review asked for one complete, declared dependency set in place of repeated ad-hoc installs. This file and its manifest/lockfile are that set. They are reproducibility documentation, not a new framework.

## Install (fresh container)

```bash
mkdir -p /home/claude/spike
cp phase1/test-env/package.json phase1/test-env/package-lock.json /home/claude/spike/
(cd /home/claude/spike && npm ci)          # exact versions from the lockfile; never `npm install --no-save` here
export NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules
```

**To add a package:** add it to `package.json` with an exact version and run `npm install` in `/home/claude/spike`. Then copy both files back here and commit them.

| Package | Version | Used by |
|---|---|---|
| globe.gl | 2.45.0 (sha256 of `dist/globe.gl.min.js` starts `1e95489a5b90460a`) | every Moon, Sky and Earth globe suite (routed in place of unpkg) |
| pngjs | 7.0.0 | moon-lit, sky and several Signals suites |
| astronomy-engine | 2.1.19 | sky-zoom-ui, sky-moon-texture-ui |
| satellite.js | 6.0.2 | sky / spacecraft suites |
| @fontsource/ibm-plex-mono, barlow-condensed, ibm-plex-sans, inter, space-grotesk | 5.3.x (lockfile) | suites that inline the page fonts |

**From the container image (not installed here):**
- Playwright 1.63.0 and playwright-core, at `/opt/npm-tools/node_modules`;
- Node v22.23.5;
- Python 3.

**Verification:** `npm ci` was run from these two files into an empty directory, and gave the same `globe.gl.min.js` bytes (sha256 prefix `1e95489a5b90460a`).

## Private source inputs for the Moon suites (never in Git)

These files were staged read-only from the Mac with the device bridge. The Mac originals were not changed. They sit in the session upload cache at `/mnt/user-data/uploads/Documents--Mother Earth/_source-data/…`, outside the repository, and that cache goes when the container does.

| File (Mac `~/Documents/Mother Earth/_source-data/`) | Bytes | sha256 | Used by |
|---|---|---|---|
| `moon-lro-science-12a/ldem_16_float.img` | 66,355,200 | `c6b790f14409f0a74d6640b69ddb0c48b8cd3e330117366162669f85f567a432` | moon-height-ui (`LOLA_SRC=<that folder>`) |
| `moon-lro-science-12b/lolardr_132161507.dat` | 50,971,648 | `0dc7f7f1a3ad5fdc41fa753e29abdc962a725b09a5e92c81b7cc092832ec5d0b` (= `build_lolapts.py` pin) | moon-lolapts-ui (default `LOLA12B_SRC`) |
| `moon-lro-science-12b/lolardr_132161507.lbl` | 6,242 | `b588175a75e04f12f324e3a9501f37aa985bd1046a77c6cb991f44a4e250a93c` (= pin) | moon-lolapts-ui |
| `moon-lro-science-12b/lolardr.fmt` | 26,916 | `62855a2463d09e53a198cf06ccb22726d20ca5999a872da02bb93e290688505f` (= pin) | moon-lolapts-ui |

**Cleanup:** the cache needs no action on the Mac. If a container survives into a later session, delete `/mnt/user-data/uploads/Documents--Mother Earth/_source-data/` when the Moon work closes.

## Ports

- `moon-lit` and the sky suites always use `127.0.0.1:8899`.
- The other Moon suites take a base URL.
- Proof-forced runs serve the tree with `python3 phase1/uw/proof/forced-proof-server.py 8899`, which rewrites only the gate condition in `moon.html`.
- Released runs use `python3 -m http.server 8899 --bind 127.0.0.1`.
