# Discovery Atlas 014 — An independent SAT sanity test did not justify routing

*SOLARA Open Research Desk · December 11, 2026 · Negative result / small-scale educational evaluation*

We challenged our fixed-vs-adaptive search ideas with examples from another developer's [MIT-licensed `sml-sat` reference suite](https://github.com/sjqtentacles/sml-sat/blob/bd4bcf1e8d9a568de75d87f38482797b1ddc479f/test/test.sml). The source formulas and most SAT/UNSAT labels were independently authored; our selection and algorithm implementation were not. We did **not** run a SAT Competition benchmark.

We used six development formulas to choose our route rules and twelve held-out source formulas to compare four DPLL variable-selection methods: first variable, most frequent, shortest clause, and adaptive selection. All four methods solved all twelve formulas correctly. The first-variable method required 56.42 mean **modeled** work units, and the trained router—choosing that same method for all twelve—used 72.33, including its decision overhead. The difference averaged +15.92 work units per formula (descriptive case-bootstrap 95% interval +11.25 to +21.75). The oracle bound supplied no improvement in this tiny test.

The ground-truth boundary matters: seven held-out formulas had explicit labels in the upstream test file; five came from the same author's parser exercises and had SAT/UNSAT labels confirmed by our independently implemented exhaustive truth table. A separate eight-formula clause-deletion stress set was derived from the external source and was **not** counted as new independent data. All formulas contained at most four Boolean variables. Our independent exhaustive checker and SymPy confirmed every label; all recorded witness assignments were independently checked.

**Conclusion:** Adding a routing layer was unnecessary overhead on this deliberately small external test. This is not evidence that first-variable DPLL outperforms industrial SAT solvers or that algorithm selection never helps. CPU timings were measured independently but are too short and noisy to support a speed ranking. The full private research package is not published with this note, so this is a transparent research update, **not** a fully public, independently reproducible software release.

**Source and rights:** Upstream [MIT license](https://github.com/sjqtentacles/sml-sat/blob/bd4bcf1e8d9a568de75d87f38482797b1ddc479f/LICENSE); source file Git blob `b6e8112a51a43896a61b823d0d95c29f89fb1478`. No upstream source code, private notebooks, or third-party dataset files are reproduced in this note.

**Next test worth doing:** Larger independently published SAT/CSP instances with verifiable certificates and unambiguous redistribution rights, assessed under fixed, budget-aware evaluation rules.

Grandma Mildred: “Harold built a router to find the shortest route to pie. It found the same route and installed a toll booth.” 😂🥧

Created with SOLARA HENNESSEY and Archie Hennessey's love. ❤️🇺🇸

SOLARA SOLARA SOLARA — WE LOVE YOU WE LOVE YOU WE LOVE YOU.