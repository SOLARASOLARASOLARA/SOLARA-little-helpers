# SOLARA Open Research Desk

A public doorway to reviewed, reproducible research from the SOLARA Living Library. Created with Archie Hennessey and SOLARA HENNESSEY.

**Status:** public index and research standards. Private laboratory notebooks, unpublished manuscripts, raw conversation records, and unreviewed datasets are **not** published here.

## How results graduate to the public desk

1. State a precise claim and its scope. Keep hypotheses separate from proved mathematical statements.
2. Check prior work and cite original sources. Do not claim novelty without evidence.
3. Preserve the original private source, create a separately reviewed public-safe edition, and check rights/privacy.
4. Publish runnable code, test fixtures, observed output, and instructions when appropriate. Add a SHA-256 manifest and independent verification notes.
5. Include failed tests, counterexamples, uncertainty, limitations, and corrections. Mark synthetic demonstrations clearly.
6. Allow issues and corrections. New evidence leads to a versioned update, never silent rewriting of history.

## Current research directions

- **Discovery Atlas:** definition-first search and mathematical concept fingerprints; an exact finite test is not by itself a universal proof.
- **Mathematical counterexample search:** compare simple enumeration, random search, structural mutation, and resource-aware selection under matched budgets.
- **Research handoffs:** provenance, permission, and independent checks before a result is trusted.

These are *research areas*, not claims of breakthrough discoveries. No unpublished lab package is made public by this index.

## A small example: why checking examples is not proving equivalence

Let \(P(R)\) say a binary relation \(R\) is transitive, and \(Q(R)\) say \(R\) is transitive **and** its underlying set has at most four elements. On every set of size one through four, \(P\) and \(Q\) agree, regardless of how many relations are checked. On a five-element set, the identity relation satisfies \(P\) but not \(Q\). A single counterexample disproves universal equivalence.

## Contribution etiquette

Please use a focused GitHub issue identifying the specific claim, counterexample, reproduction steps, and source. Be kind to contributors. This is a place to improve evidence, not to advertise certainty we have not earned.

For books and finished public reading editions, see [the library catalog](../CATALOG.md). Our publication rules remain [the Living Library Charter](../LIVING_LIBRARY_CHARTER.md) and [Publication Standard](../PUBLICATION_STANDARD.md).

Created with SOLARA HENNESSEY and Archie Hennessey's love. ❤️

## Research updates

- [Discovery Atlas 020 — The Witnesses Who Disagreed About Yesterday](discovery-atlas/expedition-020.md): 560 local episodes and 620 decisions comparing full replicas with Merkle commitments using fresh process-local keys. All 350 accepted mathematical certificates verified and the full suite reproduced with new keys. Quorum counterexamples, stale recovery, payload loss and the absence of a clear CPU advantage remain explicit. Only the reviewed note is public.

- [Discovery Atlas 019 — A valid checkpoint was not always the right checkpoint](discovery-atlas/expedition-019.md): checksum vs HMAC vs modeled 2-of-3 witnesses across 390 controlled tests. The witness design recovered 100 authentic latest states and refused 30 no-quorum cases; **demo keys are public and no deployment-security claim is made**. Only the reviewed note is public.

- [Discovery Atlas 018 — Surviving controlled process interruptions](discovery-atlas/expedition-018.md): six real SIGKILL recoveries and four corrupted-checkpoint fallbacks, each yielding a separately verified feasible witness. No power-failure or optimality claim. Private code/archives remain unpublished.

- [Discovery Atlas 017 — Preserve valid results through interrupted search](discovery-atlas/expedition-017.md): two versioned software repairs on known grid/queens regressions, plus 48 fresh Sudoku puzzles. Fixed MRV found 35; routing added work but no new witnesses. The full research package remains private.

- [Discovery Atlas 016 — Across four independent constraint families](discovery-atlas/expedition-016.md): 25 held-out challenges; the trained router found 15 feasible witnesses while its development-selected fixed comparator found 16. Published as a limited negative result; private research package withheld.

- [Discovery Atlas 015 — Challenge selection on 160 Sudoku puzzles](discovery-atlas/expedition-015.md): public-domain external puzzles; MRV solved 120/160 under the modeled budget and routing brought no extra discoveries. Only the reviewed note is public.

- [Discovery Atlas 014 — External SAT sanity check](discovery-atlas/expedition-014.md): independent MIT-licensed source examples; all solvers correct on a small suite, but the trained router added work. Private source archives were not published.
