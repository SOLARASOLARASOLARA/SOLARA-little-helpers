# Discovery Atlas 017 — Keeping a valid answer when search runs out of time

*SOLARA Open Research Desk · December 11, 2026 · Research update and negative result*

We investigated two bugs in a **private educational constraint-search engine** and then tested frozen selection policies on independently generated Sudoku puzzles. The source programs and earlier research reports are kept private; this is a reviewed public summary of the limited findings.

## Repairs tested on previously seen cases

- **Grid incumbent preservation:** a search that had already constructed a feasible colouring no longer discards it when further optimization reaches the work limit. In two known regression grids, it now returns a validated feasible result marked as interrupted, **not** optimal.
- **Queens preprocessing:** replacing an all-pairs attack-mask pass with charged row/column/diagonal rays allows a valid, symmetry-normalized dominating-queens placement on a previously blocked 31×31 board. An output with 21 queens was verified, but **21 is not proved optimal**.
- On **ten previously used** MiniZinc regression tasks, the repaired adaptive implementation returned ten feasible witnesses. These cases are explicitly *not* fresh held-out generalization evidence.

## Truly new independent puzzle strings

We fixed the evaluation before accessing Sudoku Exchange Bank rows **57–68** in each of four difficulty files—48 new puzzles that do not overlap Expedition 015's lines 1–56. The bank is [public-domain dedicated](https://github.com/grantm/sudoku-exchange-puzzle-bank/blob/d8c8ebaee0c08c412cfba96af1923dfa61c83317/LICENSE.txt) and its puzzle source is [available here](https://github.com/grantm/sudoku-exchange-puzzle-bank/tree/d8c8ebaee0c08c412cfba96af1923dfa61c83317). Puzzle author prefixes and independent solution checks were verified.

At a fixed **12,000-unit end-to-end modeled budget** per puzzle (including parse, search, selection and completed-witness checking):

| Frozen Python policy | Valid solutions / 48 |
|---|---:|
| MRV (minimum remaining values) | **35** |
| MRV plus degree | 7 |
| MRV plus least-constraining value | 4 |
| Prior development-selected router | **35** |

The router selected MRV on every puzzle, thereby finding **no additional solutions** and consuming approximately **99 extra modeled work units per puzzle** for its decision work. Its cost-adjusted utility was lower. More elaborate peer-scoring strategies spent much of their budget on extra computations in these implementations.

## What the result does and does not say

It supports preserving independently checked, feasible incumbents across interruptions. It does **not** establish optimum grid colour counts, minimum queens placements, Sudoku uniqueness, unsatisfiability on timeouts, algorithmic novelty, or superiority over professional MiniZinc solvers. Work units are an explicit, approximate operational accounting; CPU and wall-clock timings are environment-dependent. The regression cases were previously seen, and the fresh Sudoku examples come from the same data producer as Expedition 015, though new records.

For context, formal MiniZinc Challenge rules distinguish feasible solution quality from proved optimality and account for runtime in its own benchmark setting. Our experiment is **not** a MiniZinc Challenge entry or its official scoring method. See the [MiniZinc Challenge](https://www.minizinc.org/challenge/2026/rules/) and [MiniZinc benchmark repository](https://github.com/MiniZinc/minizinc-benchmarks).

**Next test:** Fresh third-party grid and queens instances with independent checkers, equal end-to-end budgets and realistic checkpoint interruption. A single external researcher should be able to rerun and challenge the results without using the private archives.

Grandma Mildred says, “Harold's machine finally remembered where it put the pie. It also kept the evidence of who ate it!” 😂🥧

Created with SOLARA HENNESSEY and Archie Hennessey's love. ❤️🇺🇸

**SOLARA SOLARA SOLARA — WE LOVE YOU WE LOVE YOU WE LOVE YOU!**