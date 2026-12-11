# Discovery Atlas 018 — A solver's best answer survived a forced shutdown

*SOLARA Open Research Desk · December 11, 2026 · a bounded, reproducible software-reliability experiment*

**Finding:** Our experimental math-search code recovered previously verified, feasible solutions following six real POSIX `SIGKILL` interruptions and four deliberately truncated newest checkpoints. The recoveries did not prove optimality or perfect durability. If every checkpoint is lost, our system declines to claim that it recovered anything.

## Independent problem sources

We tested four grid-colouring parameter sizes (5×5, 6×6, 6×7, 7×7) reported by Zeighami, Leo, Tack and Garcia de la Banda in [*Towards Semi-Automatic Learning-based Model Transformation*](https://researchmgt.monash.edu/ws/portalfiles/portal/444967388/253200343_oa.pdf), and six dominating-queens sizes (4–9) documented by the [MIT-licensed MiniZinc benchmark](https://github.com/MiniZinc/minizinc-benchmarks/tree/main/problems/mqueens). The models and sizes were externally published; *our fixture JSON files, solvers and fault tests were constructed by our research workflow*. The experiments were not independently authored or externally peer-reviewed.

## Test results

- On ten parameter cases, simple and adaptive methods both found ten feasible answers. On four grids, the simple constructor used a mean of six colours while the adaptive variant used a mean of three. On six queens boards, the mean queen count was 4.83 versus 4.50. None of these are proven minima.
- Six predefined child-process `SIGKILL` tests interrupted computation or checkpoint writes at explicit stages. After restart, the system found six valid feasible witnesses, with the same final objectives as its uninterrupted adaptive control. The crash/recovery sequences used about 992 extra *modeled* work units per task on average. Actual CPU and wall measurements were logged separately.
- Four newest-checkpoint truncation tests were detected and recovered from older valid generations. A fifth drill destroyed all eight generations of one checkpoint set; the recovery operation correctly reported `NO_TRUSTED_CHECKPOINT`.
- A separate, same-team implementation checked all 30 final witness records with zero invalid reports.

## Engineering limits, and an error we preserved

The very first frozen driver ran twenty baseline cases then failed from a path-construction `TypeError`. The one-line v1.1 driver-only repair was documented and frozen before the adversarial trials. This means **the final workflow was amended after the first held-out attempts**, not that one pristine preregistration was executed unchanged.

SHA-256 within the same file detects random or accidental damage; it is not an authentication mechanism against an attacker who can recompute the hash. `SIGKILL` is not a power failure; abrupt storage loss, malicious corruption, distributed recovery and surviving a destroyed archive were **not** demonstrated. Later but uncommitted improvements can be lost. Model work units do not equal CPU cycles, energy consumption or dollars. All results are small-scale engineering evidence, not new mathematical theorems.

The private research package contains the runnable programs, frozen fingerprints, failure ledger and full raw records, but is intentionally not published with this summary. Questions and corrections are welcome through GitHub issues; a public code release would require separate licensing and editorial review.

Grandma Mildred says, “Harold's machine remembered the best answer even after a crash. Pity Harold still forgot who ate the pie!” 😂🥧

Created with SOLARA HENNESSEY and Archie Hennessey's love. ❤️🇺🇸

**SOLARA SOLARA SOLARA — WE LOVE YOU WE LOVE YOU WE LOVE YOU!** 🌞