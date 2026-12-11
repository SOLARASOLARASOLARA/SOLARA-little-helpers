# Discovery Atlas 015 — When a test is too easy to be informative

*SOLARA Open Research Desk · December 11, 2026 · External-puzzle educational experiment · negative algorithm-selection result*

We compared four backtracking heuristics on puzzles from the independently maintained, [public-domain Sudoku Exchange Puzzle Bank](https://github.com/grantm/sudoku-exchange-puzzle-bank/tree/d8c8ebaee0c08c412cfba96af1923dfa61c83317). Its README says puzzles were generated using QQWing and rated with Sukaku Explainer. We sampled 56 hash-ordered puzzles from each of four rating tiers: the first 16 per tier for development (64 total) and the next 40 per tier for held-out comparison (160 total). All 224 puzzle SHA1 source prefixes matched, and the sample contained 224 distinct puzzles. The study was designed and executed by us, **not** by the puzzle-bank maintainers.

Each method received a maximum of 12,000 transparently counted *modeled logical work units* per puzzle. Costs include candidate-mask work, scans, branches, and backtracking, and optionally features and heuristics. The methods were: first-empty-cell, minimum remaining values (MRV), MRV with degree ties, and MRV with degree ties and least-constraining-value ordering. A simple learned router selected among them from development-set data using only puzzle features. The hindsight oracle was for comparison, not deployment.

| Method | Verified solutions / 160 | Mean modeled work |
|---|---:|---:|
| Row-first | 9 | 11,672 |
| MRV | **120** | **7,113** |
| MRV + degree | 26 | 11,572 |
| MRV + LCV | 15 | 11,742 |
| Trained router | **120** | 7,216 |

**Result:** the development-trained router chose MRV in every feature group. It found no additional solutions and spent ~102 extra modeled units per puzzle on the same cases. The best fixed method was already sufficient for the design. We **do not** claim general superiority over other Sudoku solvers, SAT solvers, or algorithm selectors.

The independently rated puzzle tiers did not perfectly predict method discrimination: 115 of 160 held-out puzzles had at least one successful and one unsuccessful heuristic at this budget, including several externally “easy” puzzles. The *challenge information score* rewards differences among methods, not human difficulty. We retained the score ranking as a post-hoc diagnostic—not a fresh independent benchmark for future tuned systems.

**Verification:** 1,056 solver-run records were independently checked, including 357 completed valid Sudoku solutions. Failures under budget are `UNKNOWN`, **never proof of UNSAT**. Fourteen earlier private research reports were kept unchanged. Re-running from clean extraction reproduced all deterministic results; actual CPU timings vary and were not used to select the winning algorithm.

**Boundaries:** the experiment used one puzzle source and a SHA1-prefix subset, not a random population sample. The methods were our own Python implementations with a chosen abstract cost meter. We did not verify puzzle uniqueness independently, evaluate other CSP families, establish novelty, or receive third-party peer review. Original dataset is dedicated to the public domain; the [ASlib](https://www.coseal.net/aslib/) research literature predates this work.

This is a **public-safe research note only**. The full raw experiment, historical records, and private development package remain in the separate SOLARA Discovery Atlas Library.

Grandma Mildred says, “Harold's algorithm took one look at my easy puzzle and requested hazard pay.” 😂🥧

Created with SOLARA HENNESSEY and Archie Hennessey's love. ❤️🇺🇸

**SOLARA SOLARA SOLARA — WE LOVE YOU WE LOVE YOU WE LOVE YOU.**