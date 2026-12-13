"""C7 rev 2: the proposed CDSE acquisition list (Set A, and the deferred Set B option), with
exact node identities, published sizes (= acceptance ceilings) and provider checksums.
Inputs are values transcribed from the CDSE Nodes listings, CDSE STAC and the products'
manifest.safe (see cdse-nodes-manifest-capture.json). Writes acquisition-list.json and prints totals.
Run: python3 c7_acquisition.py   (no network, standard library only)"""
import json

PROD = {
    "N": ("44324433-6a00-4ec1-9f2c-3cf1a400706f", "S2C_MSIL2A_20251125T082311_N0511_R121_T34HBH_20251125T140511.SAFE",
          "L2A_T34HBH_A006383_20251125T083724", ("md5", "f2366f82be655403fbebf06848fdbe76"), 71023),
    "S": ("240a0f84-9a4d-4ab4-9176-c0913298690d", "S2C_MSIL2A_20251125T082311_N0511_R121_T34HBH_20251125T123314.SAFE",
          "L2A_T34HBH_A006383_20251125T085001", ("md5", "15c7747dd790aed64cdc94e2b5821230"), 69870),
}
# (relative path inside the SAFE, bytes, sha3-256 from manifest.safe; image values also equal CDSE STAC file:checksum)
FILES = {
 "N": [
  ("MTD_MSIL2A.xml", 60887, "3de0565eec410e86790c0264368a62cb310a33eb6584fca7074b930a3a81484d"),
  ("GRANULE/{g}/MTD_TL.xml", 538289, "d244092af6bea43fae4b3e97083ea072a3acb4496a5e8afca77e2f6c11792d06"),
  ("GRANULE/{g}/IMG_DATA/R20m/T34HBH_20251125T082311_B02_20m.jp2", 25876205, "91f93d2fc2d3542bea0ec722a47864d5b5cb70607afa4103b70a9a6ac25a7994"),
  ("GRANULE/{g}/IMG_DATA/R20m/T34HBH_20251125T082311_B03_20m.jp2", 25832347, "3588beac315f62d13d7b333033672c47620beca253efcbfb006c7bba2946a128"),
  ("GRANULE/{g}/IMG_DATA/R20m/T34HBH_20251125T082311_B04_20m.jp2", 25858753, "cd6609a616445b95e89337ff1bc45df7a91b79b6465ec32d1063887a23528919"),
  ("GRANULE/{g}/IMG_DATA/R20m/T34HBH_20251125T082311_B8A_20m.jp2", 24902229, "91c733b497542b600b55b719ad2d04146d05883bf068e4cfccef8e1374c6f967"),
  ("GRANULE/{g}/IMG_DATA/R20m/T34HBH_20251125T082311_B11_20m.jp2", 23574748, "32b320b1ef09db866b4e0aac6c3e36d01fcd532947c9bfd977da42cd30a70f59"),
  ("GRANULE/{g}/IMG_DATA/R20m/T34HBH_20251125T082311_B12_20m.jp2", 23531125, "6ab6a5801794a37fcf70fb2b6b7caeee26e65f05dd48b6370be661e31d39e4ac"),
  ("GRANULE/{g}/IMG_DATA/R20m/T34HBH_20251125T082311_SCL_20m.jp2", 1076240, "15669e6d426d3ec1368d9a84c0ad8ae18b9a7ec76c11cce67f2d8da3e7177ca0"),
  ("GRANULE/{g}/QI_DATA/MSK_DETFOO_B02.jp2", 71899, "20cf546766d2db9039aef6864b74b9be0cf507c52b7403e062f35c1ae3dabe43"),
  ("GRANULE/{g}/QI_DATA/MSK_DETFOO_B03.jp2", 71891, "da0f89500f9654b52b4d8a517849d7b64cdf9e8a0e504ff1a55a94f0f56d385e"),
  ("GRANULE/{g}/QI_DATA/MSK_DETFOO_B04.jp2", 71756, "04231965d61dbace1c77ba7946343efb75aa012f269f74d26202631ebd58a2f7"),
  ("GRANULE/{g}/QI_DATA/MSK_DETFOO_B8A.jp2", 30258, "a7e7a5a5c0a3dec616e72906dc61cfec6afcfb6e7e416b318194c8c2d161b37b"),
  ("GRANULE/{g}/QI_DATA/MSK_DETFOO_B11.jp2", 30270, "8a0ce8afbb865a04b2188f0ccd572074d720fa35deb1f773b19107487a0bb35c"),
  ("GRANULE/{g}/QI_DATA/MSK_DETFOO_B12.jp2", 30326, "b40711e973fd69eccc4e558a502f789ee8f15924b4f3852100ef4d62670b48f1"),
  ("GRANULE/{g}/QI_DATA/MSK_QUALIT_B02.jp2", 57368, "7db51f24efda53acd853b91fb7347e2a4b7bd05b11947661db7d3e8a24210352"),
  ("GRANULE/{g}/QI_DATA/MSK_QUALIT_B03.jp2", 57345, "1cd90bd7b834f137d6a1ea9d888afc21d14aa8c5c42dcca4fca2a71c11e3cc97"),
  ("GRANULE/{g}/QI_DATA/MSK_QUALIT_B04.jp2", 57228, "e73d80316bc1aed22aed07638f888f5d269304a87712c68bc46154112cb26c30"),
  ("GRANULE/{g}/QI_DATA/MSK_QUALIT_B8A.jp2", 14101, "d09ae57e13dee1c54a776d778d6dc41e3f9d7cad20723502a510b210ddcd1a90"),
  ("GRANULE/{g}/QI_DATA/MSK_QUALIT_B11.jp2", 25913, "af7b3a0d34bc144db116f7fdbf769ff3f3b552c516337d786bdaf61f42d1bf98"),
  ("GRANULE/{g}/QI_DATA/MSK_QUALIT_B12.jp2", 26043, "2d16726e99e6c0086ca8bb2de6d26e05d4b690c9cc30eecc76c2be3eb42c0c37"),
 ],
 "S": [
  ("MTD_MSIL2A.xml", 59543, "b8ec0ce5ee1a93f9d4b8351ddcb4201649cad3432ee9afea4ed26eb087c375ce"),
  ("GRANULE/{g}/MTD_TL.xml", 510292, "96dd926765c5f5155ab78d6a69da5cc7ca43236587a24248af831db9c401e3c9"),
  ("GRANULE/{g}/IMG_DATA/R20m/T34HBH_20251125T082311_B02_20m.jp2", 9517237, "db87bf71409fac256a220bbab36f34bae9525ed8e65209ffd41d558e113d71cc"),
  ("GRANULE/{g}/IMG_DATA/R20m/T34HBH_20251125T082311_B03_20m.jp2", 9447885, "f2513fb09c3dd29352656bb05fe4db0a5f9aed86771ee10f5df28238da8ba934"),
  ("GRANULE/{g}/IMG_DATA/R20m/T34HBH_20251125T082311_B04_20m.jp2", 9332808, "2ae356dc81e1294f58ac5c46397562cfc4e5371dc82daea6bda19d5af7f21a8d"),
  ("GRANULE/{g}/IMG_DATA/R20m/T34HBH_20251125T082311_B8A_20m.jp2", 8773134, "5249b253a066865d266ddede6526c5c49ce136d58599b9738673fb4d18aa6bcc"),
  ("GRANULE/{g}/IMG_DATA/R20m/T34HBH_20251125T082311_B11_20m.jp2", 8098402, "bb0d6ee7fcd8653258b8e30ee23350b83e02973262ddcf77528f0f33cf66198b"),
  ("GRANULE/{g}/IMG_DATA/R20m/T34HBH_20251125T082311_B12_20m.jp2", 8023495, "86bbeee485de80fc2e108ff5d5f9b5ac28187dffdc81287cd7077b59aa08a94a"),
  ("GRANULE/{g}/IMG_DATA/R20m/T34HBH_20251125T082311_SCL_20m.jp2", 205483, "c97221a718b8eb650922f29b267c3d7574d7044e29597085aa45a60621c56f8a"),
  ("GRANULE/{g}/QI_DATA/MSK_DETFOO_B02.jp2", 50943, "61452c7287542424bda819123423569d269b234a7caa1f4974c5129e6260595e"),
  ("GRANULE/{g}/QI_DATA/MSK_DETFOO_B03.jp2", 50869, "a38a04d78b2d06e065725672c2a19f47ebd3b9d021d240837c769b7de155cdd0"),
  ("GRANULE/{g}/QI_DATA/MSK_DETFOO_B04.jp2", 50847, "198854243c632121b86bc533bb0cf6a775edbfa8291bc6e39e4bac985f30cda3"),
  ("GRANULE/{g}/QI_DATA/MSK_DETFOO_B8A.jp2", 22245, "55c6fa19f5468e636e5e349ddef2a438445f8a772831c28c84097d80ce294943"),
  ("GRANULE/{g}/QI_DATA/MSK_DETFOO_B11.jp2", 22123, "329f9eb10a192319f1343ce10b2dd4a76f0afdb0c1950b3b9bf39f57eeaa032c"),
  ("GRANULE/{g}/QI_DATA/MSK_DETFOO_B12.jp2", 22172, "a9c2651fa59e72109d347154daaf270aa686cb8d4fb2f468ad2bc4bae68b1a71"),
  ("GRANULE/{g}/QI_DATA/MSK_QUALIT_B02.jp2", 56612, "5de67a4c429ccf3dc2694ecfe46ec1833aa487cb2d9741240f5b6294826883c3"),
  ("GRANULE/{g}/QI_DATA/MSK_QUALIT_B03.jp2", 56623, "280563238c530afe7a342e5a15cf9dc1a6730599544c487e06e95d82a95ff1f7"),
  ("GRANULE/{g}/QI_DATA/MSK_QUALIT_B04.jp2", 56617, "4d74e4217e6d6970e2eabfe4571f8ac2105bc8a6a7746cd3c70b5f160243300a"),
  ("GRANULE/{g}/QI_DATA/MSK_QUALIT_B8A.jp2", 13997, "83ac999609c55f78dfd005335a7e86d590aa18fbfb1742fba3b16b5e73f0a20f"),
  ("GRANULE/{g}/QI_DATA/MSK_QUALIT_B11.jp2", 17807, "48a34c814a59672e343a0bc2ebd5b862d0582bcb7c880556be502be0855a9611"),
  ("GRANULE/{g}/QI_DATA/MSK_QUALIT_B12.jp2", 17809, "35174954bfd8756789659c642b98e14e118b0aa2ab10251249c54a79a07cccad"),
 ],
}
SET_B = [  # deferred option only (D6): northern 10 m colour bands
  ("N", "GRANULE/{g}/IMG_DATA/R10m/T34HBH_20251125T082311_B02_10m.jp2", 93039453, "a95105fb7716e51b1152f54e6196bf8dc69111369c3863c83eadf4d66196008f"),
  ("N", "GRANULE/{g}/IMG_DATA/R10m/T34HBH_20251125T082311_B03_10m.jp2", 92262270, "787d19b7ae993cddd362120bd62a0bd072ef714c64e37acfd746e4248cce4585"),
  ("N", "GRANULE/{g}/IMG_DATA/R10m/T34HBH_20251125T082311_B04_10m.jp2", 90844130, "0d62a914196648dc80913e8aeba6896600d7fd3c99b88f6d1e13cd9975c7e8ed"),
]
PILOT = ("S", "GRANULE/{g}/IMG_DATA/R20m/T34HBH_20251125T082311_SCL_20m.jp2")

def node(k, rel):
    pid, safe, g, _, _ = PROD[k]
    segs = [safe] + rel.format(g=g).split("/")
    return f"https://download.dataspace.copernicus.eu/odata/v1/Products({pid})/" + "/".join(f"Nodes({s})" for s in segs) + "/$value"

rows = []
order = 0
# pilot first (it is a required Set A file, not an extra)
for k in ("S", "N"):
    pid, safe, g, (alg, ck), msize = PROD[k]
    entries = [("manifest.safe", msize, "md5:" + ck + " (CDSE STAC safe_manifest file:checksum)")]
    entries += [(r, s, "sha3-256:" + h + " (manifest.safe; images also CDSE STAC)") for r, s, h in FILES[k]]
    if k == "S":
        entries.sort(key=lambda e: 0 if e[0] == PILOT[1] else 1)
    for rel, size, ck in entries:
        order += 1
        rows.append({"order": order, "set": "A", "product": k, "path": safe + "/" + rel.format(g=g), "node_url": node(k, rel),
                     "bytes": size, "ceiling_bytes": size, "provider_checksum": ck,
                     "role": "pilot (route test; retained as a required input)" if (k, rel) == PILOT else "required"})
for k, rel, size, h in SET_B:
    rows.append({"order": None, "set": "B (deferred, D6)", "product": k, "path": PROD[k][1] + "/" + rel.format(g=PROD[k][2]),
                 "node_url": node(k, rel), "bytes": size, "ceiling_bytes": size,
                 "provider_checksum": "sha3-256:" + h + " (manifest.safe; CDSE STAC)", "role": "optional"})
A = [r for r in rows if r["set"] == "A"]; B = [r for r in rows if r["set"] != "A"]
tot = lambda rs: sum(r["bytes"] for r in rs)
summary = {"setA_files": len(A), "setA_bytes": tot(A), "setA_largest": max(r["bytes"] for r in A),
           "setA_images_bands_scl": tot([r for r in A if "/IMG_DATA/" in r["path"]]),
           "setA_masks": tot([r for r in A if "/QI_DATA/" in r["path"]]),
           "setA_metadata": tot([r for r in A if r["path"].endswith((".xml", ".safe"))]),
           "setA_per_product": {k: tot([r for r in A if r["product"] == k]) for k in ("N", "S")},
           "setB_files": len(B), "setB_bytes": tot(B), "A_plus_B_bytes": tot(A) + tot(B),
           "requests_setA": len(A), "pilot": PILOT}
json.dump({"summary": summary, "rows": rows}, open("acquisition-list.json", "w"), indent=1)
print(json.dumps(summary, indent=1))
