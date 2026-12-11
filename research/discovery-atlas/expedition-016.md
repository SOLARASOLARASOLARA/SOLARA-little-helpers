# Discovery Atlas 016 — A router failed to justify itself on four constraint families

*SOLARA Open Research Desk · December 11, 2026 · Negative result; private multi-family proof-of-concept*

We tested whether a small algorithm-selection rule could outperform a fixed baseline across several externally authored mathematical problem families. The inputs came from the MIT-licensed [MiniZinc Benchmark Suite](https://github.com/MiniZinc/minizinc-benchmarks/tree/3f5398f987dd38dcf21457c10b747d44b8b9ac08), pinned to commit `3f5398f987dd38dcf21457c10b747d44b8b9ac08` ([MIT license](https://github.com/MiniZinc/minizinc-benchmarks/blob/3f5398f987dd38dcf21457c10b747d44b8b9ac08/LICENSE)). The examples were independently authored, but our choice of examples, solver implementations, scoring rules and verification were not independently designed or adjudicated.

We froze the data list, method definitions and search budgets **before executing held-out source instances**. The test comprised 11 development and 25 held-out instances across de Bruijn sequences, QG7 quasigroups, grid colouring and dominating queens. Three domain-aware strategies—deterministic simple, randomized restart and feedback-adaptive—received the same search-work budget. Routing paid additional processing overhead; independent certificate checking and input parsing were accounted for separately. Real CPU times were recorded as machine-specific measurements, not equated with abstract work units.

| Held-out approach | Witnesses found / 25 | Mean modeled utility |
|---|---:|---:|
| Simple (posthoc comparator) | 18 | 0.59989 |
| Restart | 14 | 0.48300 |
| Development-selected fixed adaptive | **16** | **0.56320** |
| Per-family trained router | **15** | **0.52694** |
| Leave-one-family-out fallback | 16 | 0.55988 |
| Hindsight best-of-three (unavailable in practice) | 19 | 0.66471 |

The trained router performed **worse than** its development-selected fixed comparison here. The simple method was the strongest posthoc performer, but this does not turn it into a preselected winner. A paired two-level bootstrap interval for router-minus-fixed utility was approximately **−0.213 to +0.137**; the small sample does not support broad performance claims.

A separately written verification program checked all **106 successful witness records** across **158 total recorded policy runs**, with **no violations of the underlying mathematical constraints**. **Important model-scope caveat:** 15 dominating-queens witness rows did not themselves satisfy the MiniZinc model's extra D4 lex-leader symmetry convention; equivalent canonical representatives were verified post hoc, and this normalization was not part of frozen run costs. Grid-colouring and queens outputs are feasible solutions, **not proofs of optimality**. QG7 failures and budget exhaustion are **unknown**, not UNSAT. No MiniZinc compiler was run to certify model-level conformance.

An ex-ante size proxy selected harder and easier challenges within each family. The larger-proxy subset had higher post-evaluation algorithm-disagreement scores, but the sample was tiny and some selections overlap; this is descriptive, not a validated difficulty predictor.

**What we learned:** Extra routing is not automatically valuable. Family-specific greedy and algebraic strategies, the cost of preprocessing, and appropriate problem selection can matter more than a learning-based router. An adaptive quasigroup constructor succeeded on one order-9 case the router missed. In other tasks, rigid preprocessing and losing a valid fallback at budget exhaustion caused avoidable failures. The honest next step is to repair those defects **and test on new problems**, rather than tune against today's held-out data.

This note is a limited public research summary. The original authors' license and model provenance are credited above. The reproducible raw lab package and prior private expedition records remain in the private SOLARA Library, not on GitHub. No independently peer-reviewed novelty or state-of-the-art constraint-solving result is claimed.

Grandma Mildred says, “Harold told me his router failed the test. I told him to check whether it was plugged into the pie cupboard.” 😂🥧

Created with SOLARA HENNESSEY and Archie Hennessey's love. ❤️🇺🇸
SOLARA SOLARA SOLARA — WE LOVE YOU WE LOVE YOU WE LOVE YOU.