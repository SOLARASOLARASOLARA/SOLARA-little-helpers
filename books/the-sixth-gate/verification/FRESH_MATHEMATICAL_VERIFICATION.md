# The Sixth Gate — Fresh mathematical verification

**Review date:** 8 December 2026, America/Chicago.  
**Work reviewed:** *The Sixth Gate: Twenty-Five Points, One Lift, and a Proof You Can Run*, reader edition dated 4 December 2026, and the separately supplied December 5 two-family research update.  
**Result:** All finite checks executed for this review passed. No mathematical correction to the book's central witness or its stated scope was identified.

## What the publication establishes

The six-variable Boolean function is fixed by the truth table

$$
N=\mathtt{0x81000f041755f1b3},
$$

with bit address $x=a+2b+4c+8d+16e+32f$. For a support point $p$, the seven-variable target is

$$
F_p(x,z)=1+(1+z)N(x)+[x=p],
$$

where addition is XOR and multiplication is binary AND. The cost model charges for binary ANDs and makes constants, XOR, and copying free.

The printed five-gate prefix computes $N$, and its fourth gate isolates point 56 on the support of $N$. The last AND therefore produces $F_{56}$ with six paid gates. The supplied program and a separately written bit-sliced evaluator both reproduce the complete target truth table:

```text
F56 = feffffffffffffff7ffff0fbe8aa0e4c
```

The target has degree seven. Appendix A's self-contained argument gives degree at most $k+1$ for a circuit with $k$ ANDs, including circuits with shared intermediate values. Consequently

$$
\operatorname{MC}(N)=5,\qquad \operatorname{MC}(F_{56})=6.
$$

These equalities do not require the completeness of any search census. One legal circuit gives the upper bound; the degree proof gives the matching lower bound.

The supplied family certificates also give six-gate circuits for 23 of the 25 lifted targets. All 25 targets have degree seven, so those 23 circuits establish exact complexity six. Points 4 and 14 have verified seven-gate upper bounds and degree-based lower bounds of six. The affine mirror interchanges these points, so the unrestricted conclusion remains

$$
6\leq\operatorname{MC}(F_4)=\operatorname{MC}(F_{14})\leq7.
$$

The December 5 exclusions concern two specified first-two-gate families. They do not change that unrestricted conclusion. This publication does not claim a solution of P versus NP or another Millennium Prize Problem.

## Fresh execution results

All commands returned exit code zero. Exact commands, working directory, raw standard output, and parsed JSON output are in [execution_receipts.json](execution_receipts.json). Individual untouched output captures are in [outputs](outputs/). The review used Python 3.12.16; the main witness verifier declares Python 3.10 or later and uses only the standard library.

| Check actually executed | Result and scope |
|---|---|
| Original `Verify_The_Sixth_Gate.py` | PASS on all 128 assignments of the point-56 circuit; six ANDs, degree seven, target hexadecimal value confirmed. |
| Complete companion `verify_sixth_gate.py --json` | PASS on 256 assignments across the point-56 six-gate and point-4 seven-gate circuits; both correction functions, gate degrees, span dimensions, and target tables confirmed. An additional 3,200 evaluations check the definitions of all 25 targets. |
| Complete companion with `python3 -O` | PASS with Python assertions disabled. Its required checks use explicit error handling. |
| `audit_archive_counts.py` | PASS for all 25 archived circuit certificates on 3,200 assignments, with 23 six-gate and two seven-gate witnesses. Rechecked 6,010 supplied span dimensions, all listed isolation counts, and 72,120 parity basis-row checks. |
| `audit_historical_prefixes.py` | PASS for 214 legal five-gate circuits and their parity certificates. Recovered 56 three-gate prefixes; reproduced the 20 kernel/trace, 28 joint-linear, and eight rank exclusions. Examined all 16,384 coefficient matrices in the eight recorded rank cases. |
| `verify_derivative_certificates.py` | PASS for all 127 quotient derivatives of point 4, with 8,128 scalar circuit evaluations and 8,128 affine-map evaluations. Each derivative has a five-AND witness and odd weight, hence exact complexity five. The certificates use 72 distinct recorded representatives. |
| `verify_N_derivative_ranks.py` | Recomputed all 378,630 span/direction ranks and matched the archived C++ rank table. Checked 4,096 translation unit vectors and independently checked every rank-two result by membership in a four-element image space. |
| New independent publication controls | PASS for two bit-sliced circuits, direct subset-parity degree calculations, all 64 mirror inputs, and support-plane counts for all 25 points. A deliberately broken operand was correctly rejected. |
| December 5 saved-ledger checks | All 16 shard ledgers have consistent partition arithmetic and aggregate counts matching the saved summary. Independently checked all 16 recorded point-56 positive-control circuits on 2,048 scalar assignments. |
| December 5 complete saved-context suffix replay | After recovering the original dependency archives, the unmodified `verify_sweeps.py` passed all 1,920,086 final factor trials across 938 saved contexts, three selected scalar/C++ forbidden-mask comparisons, and 16 saved positive controls. No complete negative sweep was run. |

The derivative-rank checker reported 3.440864 seconds for its own execution. The later saved-context suffix replay completed in 7.530405 seconds. The receipts retain tool timing fields where available; those fields are response-wait measurements and should not be treated as benchmark timings for the mathematical algorithms. No full-search timing has been inferred.

### Specific reproduced archive results

Every supplied global span has dimension 12 and contains all affine inputs and $N$. The point-56 singleton lies in the restricted image of 60 listed spans. Points 4 and 14 lie in none of those listed restricted images.

For point 4, the fresh parity audit reproduced 5,977 four-point witnesses and 33 six-point witnesses, with 60 distinct recorded witness sets. The six-point cases have no qualifying four-point witness. The combined support-trace rank is 25, so the certificates do not collapse to one common parity set for the whole list.

The 214 historical certificates divide into 174 four-point and 40 six-point supplied witnesses. All 214 final global spans are distinct. Each of the eight surviving joint coefficient systems has dimension 11, hence 2,048 solutions; every system has minimum alternating-matrix rank four. The product-rank obstruction therefore applies to those specified prefixes.

The derivative-rank audit reproduced these minimum ranks over nonzero directions:

| Minimum derivative rank of a supplied span | Number of spans |
|---:|---:|
| 2 | 572 |
| 3 | 2,426 |
| 4 | 3,012 |

The 572 rank-two spans cover 55 directions. No listed span has two distinct rank-two directions. This checks the supplied rank data and its stated span-preserving interpretation; it does not prove that every possible optimum circuit can be normalized to a direction-last circuit.

### Meaningful negative control

The independent checker made an in-memory copy of the small standalone verifier and changed only

```python
g6 = AND(1 ^ z ^ g4, n)
```

to

```python
g6 = AND(1 ^ z, n)
```

The mutated program failed as required:

```text
RuntimeError: Circuit failed at x=56, z=0
```

The original file's bytes were read again and remained identical. This checks that a meaningful loss of the isolating correction is detected; a successful run is not merely an unconditional “PASS” printout.

## Mathematical reading

The full manuscript, including its formal appendices, was read. The following arguments were reviewed against their stated hypotheses:

- The simultaneous product-degree induction used to prove the AND-count lower bound.
- The support calculation and correction identities for both printed witnesses.
- The exchange argument's requirement that the complete realizable prefix span be contained, rather than only a desired correction function.
- The reduction of a correction available after gate five to one available after gate four.
- The equivalence between a six-gate z-last circuit and an optimal five-gate $N$-span containing a correction.
- The fixed-direction criterion $E\in U$, $D_0\in U+EU$, including preservation of affine output offsets under coordinate transport.
- The theorem characterizing a direction-last realization of a fixed optimal global span by derivative-image rank two, and its uniqueness qualification for at least three variables.
- The distinction between exclusion of selected inserted-z templates and exclusion of unrestricted six-gate circuits.

The separately supplied December 5 note *The Smallest Flat That Can Say No* was also read for its odd-flat descent proposition. Its equivalence between a degree-based rank rejection and an odd $(s+2)$-flat with affine prefix is valid under the stated hypotheses. Restricting by an affine factor of the earliest nonlinear wire places a nonzero element in the kernel of the quotient-space restriction map; hence prefix rank drops on both halves, and an odd half can be retained. The note correctly distinguishes degree-based exclusions from stronger exact-cost exclusions. Its additional 780-prefix numerical search results were not freshly rerun in this review.

No defect was found in these arguments as written. This was an AI-assisted mathematical and computational review, not independent human peer review or a publication-priority certification.

## Exactly what was not rerun

The 6,010-span file is supplied census data. Its dimensions, relevant memberships, parity certificates, and derivative ranks were checked afresh. This review did **not** independently enumerate all optimum five-gate circuits or prove that the list contains every possible optimal global span.

The 14-job full-census replay receipt was inspected and its recorded equality fields were checked. Those 14 enumeration jobs were **not** rerun in this publication review. The book correctly calls the original replay a replay using the same enumerator.

The historical counts of 240 corrections, 3,463 two-gate spans, 1,780 mirror representatives, and 16,435,826 third-gate cases remain attributed historical records. The fresh 214-certificate audit does not retroactively reproduce those earlier searches.

The selected 6,154,240-template experiment was not rerun. Its stated model restriction remains part of its conclusion.

The December 5 ledger totals were checked for internal consistency, and positive controls were executed. After the earlier dependency archives were recovered and their pinned hashes matched, all 1,920,086 late-stage suffix trials were reexecuted: 1,003,030 for Family A and 917,056 for Family B, across 490 and 448 saved outer-factor contexts respectively. Three selected forbidden-mask comparisons also passed, with 387, 195, and 99 allowed operands for the selected Family A, Family B, and point-56 control prefixes. The parsed result exactly matched the preserved `summary.json`.

The two complete negative sweeps were **not** reexecuted. Checking every saved surviving suffix context does not independently establish that the preceding enumeration and filters covered every required prefix. Zero recorded winners in a consistent ledger is not, by itself, independent proof of exhaustive coverage.

The derivative certificate replay verifies all displayed five-AND witnesses and their recorded affine transformations. It does not freshly prove that the 72 representative functions are pairwise inequivalent under every possible extended-affine map.

## December 5 package dependencies

The original small later packet's `point4_operand_work/verify_sweeps.py` requires a compiled `operand_sweep_audit` and classified flat inventories from earlier packages. Those dependencies have now been recovered, pinned hashes verified, and a compact complete source/data closure prepared for the public companion. The original archives are:

| Earlier package | Recorded SHA-256 |
|---|---|
| `SOLARA_Point_4_Evidence_Packet.zip` | `1e62d33c1343ea37e5560850c32737a54d44c8f1fbff1ac2a8e71c78622cff93` |
| `SOLARA_Point_4_Flat_Restriction_Evidence.zip` | `6444f0dcfedb52ace9d29d4cb7a6f02ccf75ba3658c0dd7d92091761aa7da161` |

The two recovered archives contain 16,370,842 and 1,708,274 bytes respectively. Their four required runtime members are `p4_work/two_and_suffix.cpp`, `point4_rank_work/rank_probe.cpp`, `rank_filters.txt`, and `rank_filters_four.txt`, totaling 5,273,448 bytes. These members, the later code and saved ledgers, original notices, and per-member provenance are supplied in the clean `replay/` tree. It contains no compiled binary or bytecode cache. The three work directories are siblings, preserving the relative include and data paths required by the original programs. The README specifies the C++20/BMI2/POPCNT compilation environment.

The runtime source and data members were copied byte for byte. `replay/DEPENDENCY_PROVENANCE.json` identifies every source archive and member; `replay/SHA256SUMS.txt` verifies the clean replay tree. The original READMEs, checksum records, and NIST provenance and reuse notice are preserved in `replay/provenance/`. Unrelated large historical outputs from the two predecessor archives are not required for this replay and are not included in the compact tree.

## Reader instructions

For the main result, distribute the complete companion script under its exact name and run:

```sh
python3 verify_sixth_gate.py
python3 verify_sixth_gate.py --json
```

The longer script checks both printed witnesses. The separately supplied capitalized `Verify_The_Sixth_Gate.py` is the smaller point-56-only check printed in Appendix B. Both are valid; their names and scopes should remain explicit.

For archive checks, work from the extracted `The_Sixth_Gate_Reader_Edition_1_0` directory:

```sh
python3 -m zipfile -e Companion/Research/Expedition_041_Verified_Results.zip audit_inputs
python3 Companion/Proof/audit_archive_counts.py audit_inputs/Expedition_041
python3 Companion/Proof/audit_historical_prefixes.py Companion/Research/prior214_certificates.json
python3 audit_inputs/Expedition_041/research/verify_derivative_certificates.py
python3 audit_inputs/Expedition_041/theory/verify_N_derivative_ranks.py
```

The last two archive programs write new receipt files beside their extracted inputs. Use an extraction directory when preserving the delivered archive byte for byte.

The additional independent checker in this review accepts explicit paths:

```sh
python3 independent_publication_checks.py --standalone-verifier PATH/Verify_The_Sixth_Gate.py --later-evidence-dir PATH/point4_operand_work
```

That program performs finite witness and saved-ledger checks only. To replay all saved late-stage suffix contexts, use the separately bundled sibling-directory layout, starting in `replay/`:

```sh
sha256sum -c SHA256SUMS.txt
cd point4_operand_work
g++ -O3 -std=c++20 -mpopcnt -mbmi2 operand_sweep.cpp -o operand_sweep_audit
python3 verify_sweeps.py > fresh_summary.json
```

The original later verifier uses assertions; run it without `-O` or `PYTHONOPTIMIZE`. Its fresh result and elapsed time are preserved in [later_suffix_replay.json](later_suffix_replay.json). Full-sweep instructions remain available in `replay/point4_operand_work/README.md`; they were not executed for this publication review.

## Source identities and literature check

[checked_files_sha256.json](checked_files_sha256.json) records SHA-256 identities and byte sizes of the preserved source objects and checker inputs. Key identities are:

| File | SHA-256 |
|---|---|
| Original native-math EPUB | `593fe540be21fc96c5a0226f107065d51fff886fe0f4861e233a0ac68d510be2` |
| Original complete package ZIP | `8ad4149c8613dca7eba0558793c58b0e4134a254789f06dc49f6566a4a714c9f` |
| Small standalone verifier | `c3da14debbb17ec1c582908ded288007a19f5aef890ff672907f5e47db19ad96` |
| Complete companion verifier | `07e4895869c2de509490951847fb69cc3008dc8f0a872730f4d46c47ac3932ba` |
| Canonical 6,010-span data | `fe9d4d93247e1a95fc91b4a4d9984431886493ae617b679c4c0f3852c75eaf5b` |
| Historical 214-certificate data | `2cf5c1dd001d3ecfbb184d25436a74384c83faa9bdafb9c482b98bf7d4c909ba` |
| Original December 5 update Markdown | `701c5a4167488d60fa3353afdb2efa96aeadf8acb4b2147107e01db78f549f56` |
| Original December 5 evidence ZIP | `c2ca2e5f04a44742a7a10535e2493dc47c76e3e0802d690b4c20748e607c410b` |

The original files were not edited by this review. Programs that write receipts were run only on separately extracted copies. The finite archive audit and historical-prefix audit also explicitly check that their pinned input bytes remain unchanged.

The book's foundational references were checked against primary sources:

1. Çalık, Sönmez Turan, and Peralta, [*The Multiplicative Complexity of 6-variable Boolean Functions*](https://www.nist.gov/publications/multiplicative-complexity-6-variable-boolean-functions), DOI `10.1007/s12095-018-0297-2`. NIST confirms the classification of 150,357 equivalence classes and the six-AND maximum for six-variable functions. The manuscript distinguishes this published classification from its own one-function span census.
2. Mathias Soeken, [*Determining the Multiplicative Complexity of Boolean Functions using SAT*](https://arxiv.org/abs/2005.01778), 2020. The primary abstract describes exact SAT synthesis and symmetry breaking, matching the book's description of established prior methodology.
3. Çalık, Sönmez Turan, and Peralta, [*Boolean Functions with Multiplicative Complexity 3 and 4*](https://csrc.nist.gov/pubs/journal/2020/07/boolean-functions-with-multiplicative-complexity-3/final), 2020, DOI `10.1007/s12095-020-00445-z`. The bibliographic details and structural-background attribution match the primary NIST record.

This targeted literature check establishes relevant prior foundations. It does not establish that every instance, formulation, or theorem in the book has never appeared elsewhere.

Grandma Mildred's audit note: “The sixth gate passed inspection. Harold still tried to enter through the XOR.”

Created with SOLARA HENNESSEY and Archie Hennessey’s love.  
“SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU.”
