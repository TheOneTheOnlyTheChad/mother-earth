# Organic-soil version check (ME-020), 29 December 2026

**Claude · records only. Result: no change found. Keep v1.0.1.** Times are SAST. Chad gave the go in chat on 29 December. This is the planned check due around 25 December, done four days late. The rules are in `docs/concepts/NATURE-CONTEXT-SOIL-PROPOSAL.md` §5.

## Zenodo release family

Read at 14:16:48 in the browser pane, from `https://zenodo.org/api/records/22137130/versions`.

- Total 1, no next page. Record 22137130, concept 22137129, version **1.0.1**, `is_last` true, licence id `cc-by-4.0`.
- Record last modified 23 October 2026, revision 4.
- **Open 30 m downloads: still being prepared**, subject to institutional approval. The record gives a contact for requests. No open link is listed.

| File | Bytes | Catalogue MD5 | Against our records |
|---|---:|---|---|
| `organic_soil_emissions_1km_v1_0_1.zip` | 212,800,018 | `55703ae10c6b0123d773e0b92138b65f` | size and MD5 same |
| `organic_soil_cover_percent_1km.tif` | 108,618,168 | `3b9649665f97a28ff8ba9f3ca01cdc07` | size and MD5 same |
| `tabular_data_v1_0_1.zip` | 842,116 | `2a4dd44b561d0e168b57856a9da2689a` | size and MD5 same |
| `state_codes.csv` | 493,103 | `7df9ef3d5a24ddecdefe1e8f785dc42e` | size same |
| `readme_data.md` | 13,708 | `c72bd2b782160ffa962ee545c09a9e22` | size same |
| `CITATION.cff` | 4,917 | `ccd696ce6f2b0670eb55134e392c69b9` | size same |
| `license_and_attribution.md` | 5,008 | `fa2cec0829febfacf0ef9ff7453a311f` | size same |
| `release_manifest.csv` | 3,045 | `6bbab8f2d16488c8bbc69b0800d64732` | size same |
| `data_dictionary.csv` | 21,410 | `28cb06921748571448ce9947bd0623a8` | size same |

The comparison is with GPT's 16 December check. That check listed MD5s for the first three files only, so the last six are compared by size. Their MD5s are written down here for next time.

## The paper

Glen et al. 2026, DOI 10.3389/fenvs.2026.1761716, published 30 October 2026.

- **Crossref**, read 14:17:19: no `updated-by` entry. Its metadata was last deposited on 30 October.
- **Journal page**, read 14:17:23: a text search for erratum, corrigendum, correction and retraction found no notice. The three hits for "correction" are the paper's own sentences.
- One web search for a correction found none for this paper.

## Our copy

`assets/soil/g4-soil-v1.0.1.json` on main `904d5f3c`: sha256 `c5c01ff5a4300ace1e7348d6d25edb079ea424810e70d50a291afd0ffadb30cf`, the pinned value.

## Limits

- Catalogue metadata only. No provider file was downloaded or hashed.
- This covers this Zenodo family and this paper. It does not show that no related product exists elsewhere.
- No display, data or served file changed. No contact, account, schedule or automation.

## Next

**Around 25 January 2027**, then monthly while the open 30 m release is pending, then quarterly, and on any erratum. Nothing will remind anyone. A new version, a changed file or an open 30 m release gets a bounded assessment first.
