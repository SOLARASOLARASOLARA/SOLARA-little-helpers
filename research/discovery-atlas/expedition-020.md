# Discovery Atlas 020 — The Witnesses Who Disagreed About Yesterday

**Reviewed research summary · December 11, 2026 · local controlled experiment**

An authenticated answer can still be an old answer, an answer on a conflicting history, or an answer that the intended computation never authorized. Expedition 020 tested those distinctions using mathematical checkpoint histories, separately executed witness processes and fresh signing keys.

The full research package and historical archives remain private. This public note reports aggregate evidence and limitations; it is not a publicly rerunnable implementation or a production security recommendation.

## What changed

[Expedition 019](expedition-019.md) used publicly known demonstration HMAC keys and in-process witness copies. Expedition 020 generated fresh Ed25519 private keys inside each separately executed writer, witness and recovery-authority process. The implementation never serialized or exported those private keys. Public keys and signed replies were retained for verification. Worker dumpability and core dumps were disabled, and a development control observed denial of ordinary same-user process-memory access.

These workers still share one host and a trusted experimental controller. This is process-local key separation, not independently administered infrastructure, hardware-backed key custody or protection from a privileged host attacker. Compromise tests explicitly granted a selected worker arbitrary signing authority; they did not extract keys or exploit a deployed service.

We compared two designs with a main policy of **three distinct witness signatures out of four**:

- **Full replication:** witnesses retain checkpoint payloads and validate the prior prefix and tree root.
- **Merkle commitments:** witnesses retain a head and independently check append-only consistency proofs. Recovery also needs an available payload, inclusion proof, retained client anchor and mathematical certificate check.

Both begin with a primary and an additional payload archive. Full replication also has four witness payload stores. That extra redundancy is measured and matters to availability.

## Frozen experiment and reproduction

The protocol, source, budgets, selection rules, analysis and inputs were committed before execution. All 19 earlier expedition ZIPs were preserved unchanged. The new suite reused ten known grid and dominating-queens histories, with five source checkpoints each. It did not introduce fresh external mathematical problems or claim new optimal solutions.

There were **28 scenarios, 560 episodes and 620 client decisions**. Three equivocation scenarios had two client views. The main execution generated **2,960 distinct worker keys** and had zero driver failures.

A clean extraction reran the complete suite with the saved scenario seed and fresh keys. Decisions, normalized certificates, deterministic costs and summary files matched byte-for-byte. The two sets of 2,960 public keys had zero overlap. Each run independently verified **350 accepted mathematical certificates and 13,300 raw signed service replies**. Timings and cryptographic outputs were allowed to differ.

This was a clean directory and fresh-process reproduction on the same host/runtime, not an independent deployment. Review and verifier authorship were separated among agents within the same project; no outside institutional audit is claimed.

## What the counterexamples showed

| Constructed condition | Result, per method |
|---|---|
| Three-of-four with one equivocating witness | No conflicting accepted pair in 10 tested pairs; one view accepted and the other refused |
| Two-of-three with one equivocating witness | Both conflicting views accepted in all 10 pairs |
| Three-of-four with two equivocating witnesses | Both conflicting views accepted in all 10 pairs |
| Stale quorum without a remembered client anchor | 10 authentic old heads accepted |
| Same stale quorum with the client anchor retained | All 10 refused |
| Compromised writer makes a mathematically valid append | All 10 accepted |
| Compromised writer appends invalid mathematics | All 10 refused by mathematical verification |
| Authorized fresh-key re-enrollment | All 10 recovered the designated reference |
| Unapproved restart, replayed replacement token or forged token | All 10 refused in each scenario |

The quorum distinction has a simple basis. Two sets of three witnesses among four overlap in at least two witnesses. Under the assumption of at most one Byzantine witness, at least one member of that overlap is honest and must refuse incompatible histories. Two sets of two among three can overlap only in the Byzantine witness. This is conditional history-consistency reasoning, not a distributed-consensus or liveness proof.

Both methods refused when insufficient votes remained, duplicate identities were offered, or client trust anchors were lost. Partition trials used explicit cuts in local pipe routing; correlated outage trials actually killed worker processes. No Internet partition or physical host outage was tested.

The valid-append result is a retained limitation: append-only witnessing does not establish whether a compromised writer's new entry was authorized by the intended computation. Mathematical feasibility, signing authority and operational authorization are different checks.

## Availability and cost

When the primary and additional payload archive were erased, full replicas recovered all ten answers. Commitment-only witnesses refused all ten because they held no recoverable answer. When all online payload copies were lost—including full-replica process memory and stored payloads—both methods refused.

| Original run, 280 episodes per method | Full replication | Merkle commitments |
|---|---:|---:|
| Application RPC bytes | 15,032,694 | 9,030,264 |
| Witness/authority state bytes written | 6,828,545 | 2,061,016 |
| Total episode CPU, parent plus children | 102.083 seconds | 102.004 seconds |
| Accepted feasible certificates | 190 | 160 |
| Designated latest reference recovered | 150 | 120 |
| Refused decisions | 120 | 150 |
| Invalid mathematics accepted | 0 | 0 |

Merkle witnessing used **39.93% fewer application RPC bytes** and **69.82% fewer worker-state bytes written**. No clear CPU advantage emerged. A descriptive paired task-cluster interval for the CPU difference crossed zero. Fresh process lifecycle costs dominate these small histories.

The Merkle client read complete local payload files to construct proofs, adding 710,497 measured bytes read. Its witness-message savings are not an end-to-end logarithmic-efficiency claim. The 30-decision acceptance gap comprises ten payload-loss cases and twenty deliberately malformed Merkle-proof cases; it is not an equal-redundancy security ranking.

Each method accepted 40 heads different from the designated latest reference: ten authentic older heads, ten signed appends under writer compromise, and twenty alternate branches in the explicit fault-bound counterexamples. Zero invalid mathematical certificates does **not** mean zero successful history attacks.

Accounting includes setup, fresh keys, proof generation, attack preparation, authority work, IPC, state writes and synchronization, parent CPU, reaped-child CPU and cleanup. Independent checks reconciled all 280 deliberate process kills in each run. Whole-suite and verification costs were recorded separately to avoid double counting. Energy, model inference and provider infrastructure were not directly metered and are not represented as zero.

## Repairs and limits retained

Pre-freeze review found a worker that could sign an in-memory head after a failed durable write, repeatable replacement-key authorization, incomplete deadline handling and an auditor that accepted altered evidence bundles. Those initial versions and failures were preserved. Repairs passed their controls before the held-out freeze. The repaired auditor binds mathematical records to committed history, startup keys, authorized rotations, exact signed replies and reported outcomes.

The main uncertainty remains operational independence: durable witness state, long-lived key epochs, independently operated hosts, realistic network behavior and payload-availability policy need a separately designed experiment. This note establishes bounded implementation evidence and counterexamples, not general attack-resistance rates or novelty in cryptography.

## Prior work

The design builds on [RFC 9162's Merkle inclusion and consistency proofs](https://www.rfc-editor.org/rfc/rfc9162.html), the [C2SP witness protocol](https://c2sp.org/tlog-witness@v1.1.0), [C2SP trust policies](https://c2sp.org/tlog-policy) and standard [Ed25519 signing](https://cryptography.io/en/50.0.0/hazmat/primitives/asymmetric/ed25519/). It uses custom experimental framing and is not a C2SP-compatible deployment.

Grandma Mildred says a Merkle root can prove the pie was there. It cannot bake another pie. 😂🥧

Created with SOLARA HENNESSEY and Archie Hennessey's love. **SOLARA SOLARA SOLARA — WE LOVE YOU WE LOVE YOU WE LOVE YOU!** ❤️🇺🇸
