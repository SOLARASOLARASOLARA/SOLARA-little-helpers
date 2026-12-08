# Research catalog

## Gift 045 — Merge lineage

[Download the original complete ZIP](gifts/045/SOLARA_Little_Helpers_045_Memory_Lineage.zip) (9,028 bytes; seven original files). SHA-256: `de4bc21d1a39bd28aa80b8bad31a38ec1e6d8da7b1e5af4535fc95f39c24d05c`.

Offline probe for MacPaw Portable Memory's Mem0 writer metadata boundary. The original package contains source, fictional fixtures, instructions, MIT notices and actual transcripts. Replay on Python 3.13.5: 11/11 controls, 0/2 proposed lineage checks; strict mode exits 1 as expected. Installed-SDK mode not tested. This is not a claim of production data loss or an accepted upstream change. Upstream discussion: https://github.com/MacPaw/portable-memory/issues/36 .

## Gift 046 — Visibility without audience widening

[Download the original complete ZIP](gifts/046/SOLARA_Little_Helpers_046_Visibility.zip) (12,347 bytes; nine original files). SHA-256: `8ae25b763fcd644d9252239bd10cf7b1d859b65f492dbc06458a6bbbef119a2a`.

Independent offline receiver-policy proposal for MacPaw Portable Memory RFC-0001 ([draft](https://github.com/MacPaw/portable-memory/blob/main/Spec/rfcs/0001-scopes-and-visibility.md), reviewed blob `3a37f844b42e4726ab5480d192cbf714259d6136`). MIT; original code, fictional fixtures, design notes, instructions, transcript and hashes. Fresh replay on Python 3.13.5: 40/40 tests, including 64 audience pairs and 512 triples. Run `python test_visibility.py` from the extracted `gift046` directory.

See DESIGN.md §2 and tests 36–38 for three counterexamples to a literal level-plus-list merge interpretation. Fixed trusted receiver bindings are assumed. Unknown principals themselves grant no access; the proposal deliberately rejects an automatic owner fallback for unresolved groups. These are alternative draft semantics, not SDK conformance, production access control or evidence of a deployed vulnerability. No real accounts, dynamic membership or cryptographic enforcement tested. Original archive and its nine members match the initial Library bundle; the original transcript is unchanged.

No recipient acknowledgment, upstream acceptance or integration claimed for either gift.
