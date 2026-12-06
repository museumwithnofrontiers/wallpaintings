// The old addresses of this gallery's legacy site and the record each one
// opens here: a fixed list kept in the site (Inventory Principles, "Old
// legacy addresses are redirected from a fixed list kept in the site").
// Written once, on 2026-12-05, from the data package's legacy_paths.json
// (21 items, 10 partners) and its tags.json (35 tags). The ids are stable across re-imports, and
// a new record never has a legacy address, so the list doesn't grow.
//
// items: a legacy item page's uid path (/database-item/<uid>/<language>),
// segments joined by "/", lowercase. partners: "<country>/<legacy id>" of a
// legacy partner page (/partner/… and /partner-objects/…).
// tags: a legacy facet value in an old search address (?material=…), the
// tag's legacy id.
// countries: a legacy country code in an old address (?country=uk) that is
// not the country's ISO code, and the country id it stands for (pass 8, W1r;
// read by viewer-core 2.37.0 and later).
export const legacyPaths = Object.freeze({
  items: Object.freeze({
    "mwnf3/objects/bar/hr/mus11_a/26": "739d0ddb-7438-5fa6-b2ce-791163929d75",
    "mwnf3/objects/bar/it/mus11/20": "0c0f679d-8d6d-5029-909d-ce520571b901",
    "mwnf3/objects/bar/it/mus11/28": "1742423d-bc43-5549-97f2-886d73820309",
    "mwnf3/objects/isl/de/mus01/3": "0c3648d9-9762-55ae-85a2-34844ebd664f",
    "mwnf3/objects/isl/eg/mus01/26": "3c8378b6-b15a-5c21-874e-d7a334e3dab5",
    "mwnf3/objects/isl/jo/mus01/51": "97d73f3c-2c54-52b7-ad17-cfda861be46b",
    "mwnf3/objects/isl/jo/mus01_h/45": "4cd253cf-44cf-56c0-9d8c-9c6924980524",
    "mwnf3/objects/isl/jo/mus01_h/46": "3a0eac5c-b039-57d4-9958-f23bbfce364b",
    "mwnf3/objects/isl/jo/mus01_h/47": "952ab9d3-ae66-55d8-89bd-8e1f14d55203",
    "mwnf3/objects/isl/jo/mus01_h/48": "56acaf8e-1d2d-5882-9b67-7d024e5744ff",
    "mwnf3/objects/isl/jo/mus01_h/49": "3ef00d87-7d99-5046-8489-348689e5698a",
    "mwnf3/objects/isl/jo/mus01_h/5": "ab5f529a-54db-5914-b779-6e088fe95b11",
    "mwnf3/objects/isl/jo/mus01_h/50": "703bcca9-4c28-508b-8d25-b6f6138c138c",
    "mwnf3/objects/isl/sy/mus01/1": "5dcd5e36-d273-5b03-a8de-93f266c0b45c",
    "mwnf3/objects/isl/sy/mus01/2": "d861eea4-5eaf-5a74-81c8-1ecb64d9a358",
    "mwnf3/objects/isl/sy/mus01/3": "1db2b71c-1b13-500e-b0ba-c510c7396de5",
    "mwnf3/objects/isl/sy/mus01/45": "a821e620-0be1-566e-9efd-535d3a1c2fcd",
    "mwnf3_sharing_history/sh_objects/awe/at/35": "8c849c6a-3e58-57d8-b731-007ad15dcd18",
    "mwnf3_sharing_history/sh_objects/awe/at/36": "8985fc96-8186-5025-a7f2-72ef2dcdcfcb",
    "mwnf3_sharing_history/sh_objects/awe/de/7": "ea3a91f8-4029-5f91-8e55-44b4089bf748",
    "mwnf3_sharing_history/sh_objects/awe/uk/101": "ff2ee02d-c01b-55f1-8514-320080faaf5a",
  }),
  partners: Object.freeze({
    "at/at_01": "a3753de5-842a-5f0b-a8c7-50bb2e312ce6",
    "de/Mus01": "559ab197-7289-5af4-a295-1118bde9afce",
    "de/de_01": "8128a827-15fb-5166-902e-e23aab2a8fd7",
    "eg/Mus01": "f0c1b6b9-8198-5a97-9aea-8ebedfa90ca3",
    "hr/Mus11_A": "cc176d16-7f00-5907-8a82-b1f3d06b7d4d",
    "it/Mus11": "fae81dae-0250-52ec-acc1-171da28b9eef",
    "jo/Mus01": "33f89573-8b54-5c1a-86ba-1663e604740f",
    "jo/Mus01_H": "609d991f-8031-5bb5-a9b6-a18f8a52f5aa",
    "sy/Mus01": "f6a3053d-d710-547e-be54-96097d448f7a",
    "uk/uk_01": "af01a84d-b174-5718-b9a7-b741c8957086",
  }),
  tags: Object.freeze({
    "artist_1e5a": "0d2195de-ae82-556c-8e48-2cdf9e7cfeea",
    "artist_1e62": "84ab46af-c417-5ec7-869c-b5ffc6b3b63e",
    "dynasty_1b44": "efccf6b3-f0b0-5fde-890d-78cedce04177",
    "dynasty_1d7b": "0ed88afc-17e4-5f1b-9561-80dd6f10b8e4",
    "dynasty_1d8e": "93cef76f-e4af-51ba-95fb-ff8ed41fdd5c",
    "material_1a65": "b59fc744-962c-54ef-a0a3-3afe199c94a2",
    "material_1aa5": "32b71073-6192-5a24-8ba4-a57ac8f94c69",
    "material_1bc3": "66b436df-54d7-55ea-a9ce-b0dbba417fe8",
    "material_1c5e": "8a6c48ca-69b7-5fe1-9432-8c916f32a027",
    "material_1d78": "dbd69ebe-dd4f-54b2-9dc5-5d83f4a7d7df",
    "material_1d9f": "2dee11c8-d3ac-5907-b538-5bde783b5713",
    "material_1dac": "48260b4e-ed81-5cfb-9126-e71de4810981",
    "material_1de8": "4ea609d9-dcee-589c-b982-5c0c2a69b676",
    "material_1f89": "9dfe4fa2-4924-52fe-805c-e382b1e76812",
    "subject_1aa9": "e59cf7ef-c321-5024-8de8-3fc16e53e489",
    "subject_1ad7": "583183da-3d90-50e1-a5ac-3b26b76ddd57",
    "subject_1ad8": "fd45fd74-fc42-5df2-894e-8c948aafdda2",
    "subject_1ada": "d81a1dc7-4657-5cb2-a77e-f7f7f11697dd",
    "subject_1adb": "0a3e1257-4e18-5cb6-b167-76283c996d97",
    "subject_1af7": "a1b100f6-e824-56d7-8d94-aad5bfa516ee",
    "subject_1afa": "eed3b3c8-5f83-531e-bccf-c2bbbd9473f4",
    "subject_1b30": "ce5de689-0923-5aa2-9dc0-374230c8c13c",
    "subject_1b31": "1d1d6e9f-4e5d-503d-bee5-f8335534067a",
    "subject_1b63": "babea4b9-10ad-55d7-9bf4-f7bfbc6784dd",
    "subject_1b74": "29aabf8b-08bb-5923-8343-0b95153c7774",
    "subject_1bfe": "58a27427-3c25-56d9-bf0d-007ac4b64143",
    "subject_1c70": "d420f09f-a675-57a4-a7a9-b3c3108cdb5f",
    "type_1a74": "43ab617c-a481-537e-829d-3fd6ceb0f257",
    "type_1a9a": "845e6c7e-1e5f-5ee2-8b62-fecdd0d52548",
    "type_1aa6": "94d8b5df-2352-5ef1-adbe-5e3010509e2d",
    "type_1c60": "ae7effa4-04e3-5bfd-80f7-ab8bf825e0d8",
    "type_1f8a": "cb37a27c-e7f5-51fb-9859-f9283d3a2f98",
    "type_1f8b": "f7147748-9e1d-51b2-a04b-a327b27504ca",
    "type_1f8c": "1e83d3fe-b456-527d-9098-812f4c26ae7a",
    "type_1f9d": "a556c733-207a-56b8-b960-81184931dbd5",
  }),
  countries: Object.freeze({
    "pa": "pse",
    "qt": "qat",
    "rm": "rou",
    "sb": "srb",
    "ua": "are",
    "uk": "gbr",
  }),
})
