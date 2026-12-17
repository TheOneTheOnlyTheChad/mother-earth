# SIGNALS tiles UI track — branch custody before retirement (17 Dec 2026)

**Bundle:** `signals-tiles-branches-2026-12-17.bundle`, sha256 `242d160f86b6f0a9f396eb740292b05c78ec883c987ba1aefb7c3da23e5fc74c`. Running `git bundle verify` gives "okay". It holds these five refs as `refs/heads/keep/<branch>`.

| Branch | Tip | Relation to main `c3ec77ae` |
|---|---|---|
| signals-design-assessment | 2dd13794e4687f81620b598570ab07da92d6e1ee | not an ancestor; carried into main by clean-history RC part 1 `8e45764e` (its records as at this tip) |
| signals-tiles-proof | 34fa62a7449945522c891278d5a273d81a05beee | not an ancestor; superseded by layout → D-2 → RC (content carried, clean history) |
| signals-tiles-layout | d6dde1d633b6cc9d9630b742898ed4468507e5bd | not an ancestor; superseded by D-2 → RC |
| signals-tiles-d2 | 3a0dc6951a931b23a5f17e0112e37ac5815d9776 | not an ancestor; its tree was carried by RC part 1 (served files byte-identical to the reviewed `ffd1c02c`); history includes `679f4071` |
| signals-tiles-rc | 9c0045f8abb380226c15e4a47509c31612cce778 | **merged** (second parent of release merge `d33dfd75`) |

**Custody check:**
- **Tip trees:** no path at any tip is missing from main. The remaining differences are older versions of files that main carries forward.
- **History:** files ever added on these branches and absent from main by path:
  - Eight rev 1 mockups. Their PNGs are blob-identical on main under `docs/concepts/signals-design/mockups/rev1/`. Three of the HTML files differ only by one extra `../` in an image path after the move.
  - `reviews/evidence/2026-12-17-signals-tiles-d2/d2-1440-ionosphere.png`, the opened-ionogram render. It is excluded from main by Chad's decision and our export safeguard. It is kept only in this private bundle and remains in the public history of the branches' objects.
- **Retirement:** deleting the branch refs does not purge any object already published. No force-push and no history rewrite.
