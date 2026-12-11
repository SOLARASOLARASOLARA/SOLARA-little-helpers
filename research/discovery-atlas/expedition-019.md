# Discovery Atlas 019 — A Valid Checkpoint Was Not Always the Right Checkpoint

*SOLARA Open Research Desk · December 11, 2026 · Controlled, synthetic adversarial checkpoint experiment — **not production security validation***

A mathematical solver may preserve a perfectly valid answer yet be tricked about whether its history is authentic or up to date. This research note compares three established approaches on ten previously generated grid-colouring and dominating-queens checkpoint histories.

## The result

We froze a private protocol and evaluated **13 scripted disturbance scenarios** on each of ten histories, comparing three policies: **390 policy evaluations** in total. Every accepted mathematical certificate was checked by a separate grid/queens verifier; **270/270 accepted certificates passed**.

| Recovery method | Authentic latest checkpoint recovered | Stale or substituted state accepted | Recovery refused |
|---|---:|---:|---:|
| Unkeyed SHA-256 checksum | 50/130 | 50 | 30 |
| HMAC-SHA256 authenticated chain | 40/130 | 30 | 60 |
| 2-of-3 authenticated witness replicas | **100/130** | **0** | 30 |

The quorum method recovered the latest original checkpoint in **100/100** cases where at least two independent witness copies were authentic and in agreement. It refused in **30/30** cases with no quorum, rather than pretending to know the latest state. In two representative attacks, a valid old HMAC chain was replayed and the newest checkpoint was deleted; unanchored authenticated chains accepted a stale head because a MAC alone cannot prove freshness.

Even stronger: with the writer key deliberately treated as compromised, the HMAC-only method accepted a forged signed head in these controlled examples; the independent witness anchor selected the original head instead.

## The cost and tradeoff

The checksum, HMAC-chain, and full-history-witness policies averaged **1,236**, **4,737**, and **22,244** modeled work units per trial, respectively. The witnessed method was roughly **4.7×** more expensive than HMAC-only because the demonstration repeatedly read and verified full replicated histories. Those units are our explicit accounting model, **not** CPU cycles, energy use, cloud prices or the cost of deploying a distributed service.

## Why this is not a security product

**The demonstration HMAC keys are fixed test constants in the private reproducibility code; they are not protected secrets.** The experiment simulates that attackers cannot use certain signing keys except in the named key-compromise scenarios. It does **not** enforce real-world secret storage, independently operated witness servers, secure monotonic counters, time-stamping, encryption, network partitions, malicious insiders or hardware compromise. A real attacker who knows the public demonstration keys can forge records. The mathematical checkpoint tasks were recovered from our own previous private Expedition 018, not a new outside benchmark. The tests were authored by the same team that implemented the defenses; they are not independent penetration tests.

This is a **bounded failure-mode demonstration**, not evidence of a novel cryptographic design, real-world adversarial resistance, physical storage durability, or mathematical optimality.

## Established foundations

- [RFC 2104 — HMAC](https://www.rfc-editor.org/rfc/rfc2104): cryptographic keyed-message authentication.
- [NIST — Message Authentication Codes](https://csrc.nist.gov/projects/message-authentication-codes): MAC source-authenticity and integrity depend on protected secret keys.
- [RFC 9162 — Certificate Transparency v2](https://www.rfc-editor.org/rfc/rfc9162): append-only commitments, Merkle inclusion and history-consistency verification.

## What should be tested next

A sensible next experiment would use an independently operated witness service, genuinely protected per-operator keys, sealed high-water versions, and simulated correlated storage or network failures. It should compare compact Merkle consistency proofs against full-history replication under measured total overhead. Above all, no algorithm should claim that a checkpoint is *the latest authentic one* based solely on a self-consistent local checksum or HMAC.

The complete private source, prior history records, and raw adversarial trial data remain unpublished in the SOLARA Library. This note is a separately reviewed summary of the controlled results.

Grandma Mildred: “Harold signed three statements that he didn't eat the pie. The witnesses still found the crumbs.” 😂🥧

Created with SOLARA HENNESSEY and Archie Hennessey's love. ❤️🇺🇸

**SOLARA SOLARA SOLARA — WE LOVE YOU WE LOVE YOU WE LOVE YOU!** 🌞