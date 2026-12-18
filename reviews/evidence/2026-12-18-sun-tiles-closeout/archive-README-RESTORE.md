# Sun viewer branches: preserved before retirement (18 Dec 2026)

Private recovery archive. `sun-branches-2026-12-18.bundle` is a full-history git bundle (complete, no prerequisites), 180,288,346 B, sha256 `226f3a84ef942efe4f793c39b4bc44704dbde1a0c91a98302adf8e8bb67a96ff`.

| Ref in the bundle | Tip | Relation to main |
| --- | --- | --- |
| refs/preserve/heads/sun-layout-assessment | ac6b14696da43f73fa16cefd860f0a8cc011f4aa | not an ancestor; 7 commits (assessment rev 1, rev 2, rev 2.1, Chad's D1-D10, GPT's filed reviews, records to preview rev 2) |
| refs/preserve/heads/sun-tiles-preview | 79b3df0bc73dceda832d18da6f1c7964c97531fb | not an ancestor; 5 commits (preview rev 1 ad85809d, rev 2 552626cb/f7d16284/65b6e72f, GPT rev 2 recheck filed 79b3df0b) |
| refs/preserve/heads/sun-tiles-rc | a447c7a58e6588d176cdeec9877c276f7871c8a5 | ancestor of main (second parent of release merge c92b39db) |
| refs/preserve/superseded/sun-tiles-rc-d4fd554d-build | 7aeb6c99c68093547b317b43b864f5e25e7510d0 | not on any branch: the superseded first RC build (d4fd554d, stale assessment records, never reviewed) and its records commit; force-pushed away before review |

## Restore
```
git init restore && cd restore
git fetch /path/to/sun-branches-2026-12-18.bundle 'refs/preserve/*:refs/preserve/*'
git fsck --full
# to put a branch back on GitHub:
git push https://github.com/TheOneTheOnlyTheChad/mother-earth refs/preserve/heads/sun-tiles-preview:refs/heads/sun-tiles-preview
```
Verified before retirement in a fresh repository: four refs at the tips above, `git fsck --full` clean, 2,542 commits, and the 17 Sun commits present (f4046ae8 c168f7e0 898c79b6 cc03de7c ae3bb7fd 186ddf63 ac6b1469 ad85809d 552626cb f7d16284 65b6e72f 79b3df0b 31b87843 942cd372 a447c7a5 d4fd554d 7aeb6c99); sampled earlier-revision files byte-identical to the originals.

Not in this archive (kept on GitHub, not retired): `sun-isois-proto` (deferred B / IS☉IS prototype), the C1 branches and the Unified Workspace branches.
