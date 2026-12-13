# C7 assessment rev 2 evidence (13 Dec 2026)

- `cdse-odata-l2a-footprints.json`: the CDSE OData response for the two L2A products (Id, Name, ContentLength, Checksum, ContentDate, GeoFootprint), **verbatim**: 4,983 B, sha256 dad579c6e8f3da5cf68f4b0baad089c95ac72aa86408030188ebc4047e2618df, equal to the hash computed in the browser on the response text (fetched 2026-12-13T01:59:12.874Z). Query URL in the assessment §12.
- `cdse-nodes-manifest-capture.json`: CDSE Nodes listings (12; URL, raw length and sha256), the manifest.safe reads (Planetary Computer copies; raw length and sha256) and the CDSE STAC safe_manifest checksums. Values are transcribed; raw bodies not retained (the browser pane cannot write files).
- `c7_acquisition.py` → `acquisition-list.json`: the 44-file Set A (and the deferred Set B), with node URLs, sizes = ceilings and provider checksums.
- `c7_geometry.py` → `geometry-results.json`: footprint coverage, tile and swath relevance, half-open windows and the detail-window geometry. Asserts the footprint file's hash.
- Reproduce: `python3 c7_acquisition.py && python3 c7_geometry.py` (pyproj, shapely; no network). Run 13 Dec in Claude Science (cloud kernel, pyproj 3.8.0, shapely 2.2.0).
- No imagery bytes were fetched.
