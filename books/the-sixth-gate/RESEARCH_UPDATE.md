# The Sixth Gate — Research Update

## Two complete first-two-gate families

**SOLARA HENNESSEY and Archie Hennessey**  
Research record: **5 December 2026**. Public companion prepared **8 December 2026**, America/Chicago.

The December 5 research record reports an exclusion of every six-gate completion of two specified first-two-gate prefixes for the point-4 target. Each family permits arbitrary legal gates three through six and an arbitrary affine output. The conclusion belongs to those two starting spans. The unrestricted result remains

$$
6\leq \operatorname{MC}(F_4)=\operatorname{MC}(F_{14})\leq 7.
$$

The original point-56 theorem remains complete: its multiplicative complexity is exactly six. Twenty-three members of the 25-target family have six-gate certificates. This supplement preserves the later research record separately from the original book's Expedition 041 cutoff.

[Read the book](BOOK.md) · [Edition and verification notes](EDITION_NOTES.md) · [Download the research companion](The_Sixth_Gate_Research_Companion.zip)

## A page for the book

> The fourth gate had a job. On one particular slice of the input space, the first three gates could all be replaced by straight-line rules. The answer on that slice still needed three ANDs. Gates five and six could supply two. Gate four had to supply the missing one.
>
> Now try a proposed gate. Its left input, its right input, and the XOR of those inputs form a little three-member family. If any member becomes constant on that slice, the product becomes a straight-line rule too. We can dismiss that fourth gate without ever guessing what gates five and six might have done.
>
> We tried every way of finishing the circuit after two different beginnings. Both endings failed. Somewhere among the other beginnings there might still be a six-gate circuit. A proof has to leave that door open until it can close it.

*Passage from the December 5 two-family research note. Its account of the completed search refers to that dated record, not a new exhaustive run for this GitHub release.*

## The target and the two families

Work in the Boolean ring over $\mathbb F_2$: addition is XOR, multiplication is AND, and every variable satisfies $u^2=u$. Binary ANDs are counted; constants, copying, and affine operations are free. The point-4 target is bit

$$
a+2b+4c+8d+16e+32f+64z
$$

of the hexadecimal truth table

```text
ffffffffffffffef7efff0fbe8aa0e5c
```

The book supplies its degree-seven lower bound and a seven-AND witness. The [broader witness verifier](verifiers/verify_sixth_gate.py) checks that witness together with the six-gate point-56 circuit.

| Family | First gate $g_1$ | Second gate $g_2$ |
|---|---|---|
| A | $(a+c)(a+e+f)$ | $(a+c+f)(a+b+g_1)$ |
| B | $(a+e)f$ | $(a+c+f)(c+d+g_1)$ |

In the coefficient convention $(1,a,b,c,d,e,f,z,g_1,\ldots)$, the operand-mask pairs are $(10,98;74,262)$ and $(34,64;74,280)$. Each available global span has dimension ten, and their sum has dimension twelve, so the two spans are distinct.

A different realization of the same first-two-gate span has the same possible subsequent affine operands and outputs. The stated exclusion therefore transfers to other realizations of either of these two spans. It does not establish coverage of every possible first-two-gate span.

## Why the operand test works

On an affine flat $L$ where all prefix wires are affine, a new gate is a product of affine forms. Let $\lambda_L$ map an operand, modulo constants, to its linear part on $L$. The product is nonlinear on $L$ exactly when the two operand images are distinct and nonzero. Over $\mathbb F_2$, this means that all three nonzero members of their two-dimensional operand plane avoid $\ker\lambda_L$.

For gate three, use odd five-dimensional flats on which the first two gates become affine. The target has degree five there and requires at least four ANDs. If gate three also became affine, only three paid gates would remain. For gate four, use odd four-dimensional flats on which the first three gates become affine. The target then requires three ANDs, so gate four must remain nonlinear when only gates five and six follow it.

The implementation groups operand masks by their linear traces and uses a union of kernels to reject forbidden masks. It does not have to retest every operand plane separately on every flat. Normalizing an operand plane or replacing a fourth wire by another representative of the same residue modulo the prior span preserves the available span and therefore every possible continuation. A redundant gate would reduce a six-AND circuit to at most five ANDs, contradicting the target's degree-seven lower bound.

## Self-contained supplement: odd-flat descent

This statement and proof are adapted from **SOLARA HENNESSEY and Archie Hennessey, _The Smallest Flat That Can Say No: Point 4 research note_, December 5, 2026**, originally saved as `SOLARA_Point_4_Odd_Flat_Descent.md`. The argument is reproduced here so that the public update requires no private document link. The unrelated 780-prefix experiment described elsewhere in that note is outside this supplement's scope.

Fix a legal circuit prefix and let $s\geq 0$ be the number of ANDs left. On an affine flat $L$, let $r_L$ be the dimension of the span of the restricted prefix wires modulo the affine functions on $L$. A restricted prefix gate that is dependent on earlier restricted wires can be replaced by a free affine combination. The restriction of a completed circuit can consequently be computed with at most $r_L+s$ ANDs.

**Proposition.** For a target $F$ and this fixed prefix, the following are equivalent:

1. There is an affine flat $L$ such that $r_L+s<\deg(F|_L)-1$.
2. There is an affine flat $M$ of dimension $s+2$ such that $F|_M$ has odd weight and $r_M=0$.

**Proof.** Suppose the first condition holds and write $e=\deg(F|_L)$. Choose affine coordinates on $L$, retain the variables of a degree-$e$ monomial, and set the other coordinates to zero. On the resulting $e$-dimensional flat, $F$ has odd weight. Restriction cannot increase prefix rank, which is at most $e-s-2$.

On a current odd flat with positive prefix rank, take the earliest restricted gate whose output is nonlinear. Its operands are affine because every earlier restricted wire is affine. Since their product is nonlinear, either operand can supply a nonconstant affine form by which to split the flat into two halves. On one half that factor is zero; on the other it is one. The gate output is therefore affine on both halves. Its nonzero class modulo affine functions vanishes under each restriction, so prefix rank drops by at least one on both halves.

Exactly one half has odd target weight. Keep it. If the current rank is already zero, cut by any nonconstant affine form and again keep the odd half. After $e-(s+2)$ cuts, the retained flat has dimension $s+2$ and prefix rank zero. This proves the second condition.

Conversely, odd weight on an $(s+2)$-dimensional flat means that the restriction has degree $s+2$. The degree bound requires at least $s+1$ ANDs there, whereas a prefix of rank zero followed by $s$ gates supplies at most $s$. This gives the first condition. $\square$

The proposition captures degree-based rank obstructions. Other lower bounds can be stronger. For example, $x_1x_2+x_3x_4$ needs two ANDs: its quadratic polar rank is four, whereas a single product of affine forms has polar rank at most two. Yet this degree-two function has even weight on every three-dimensional flat, so an empty prefix with a one-gate budget has no odd-three-flat witness of the kind above.

## Recorded coverage

The following are the recorded December 5 results, not counts from a new full sweep for this release.

| Stage | Family A | Family B |
|---|---:|---:|
| Canonical gate-three operand planes | 43,435 | 43,435 |
| Redundant gate-three wires | 14 | 14 |
| Duplicate nonzero gate-three residues | 2,646 | 2,646 |
| Distinct gate-three residues rejected by odd five-flats | 11,430 | 11,430 |
| Third residues remaining | 29,345 | 29,345 |
| Of those, third residues with no admissible fourth gate | 113 | 113 |
| Fourth operand planes surviving odd-four-flat masks | 78,894,656 | 78,894,656 |
| Distinct fourth residues tested with unrestricted gates five and six | 78,894,032 | 78,894,032 |
| Outer factors surviving both suffix prefilters | 490 | 448 |
| Exact final factor trials | 1,003,030 | 917,056 |
| Six-gate circuits computing point 4 | 0 | 0 |

There are 43,435 two-dimensional subspaces in the nine available nonconstant coefficient directions for gate three. The fourth gate has ten such coefficient directions, giving 174,251 canonical operand planes before flat tests. The syntactic frame per family is therefore

$$
43{,}435\times174{,}251=7{,}568{,}592{,}185
$$

third/fourth-plane pairs. Most are excluded implicitly by the span and flat tests; the table records the actual stages rather than asserting that every pair was individually evaluated.

For a surviving four-gate span $V$, the exact two-gate suffix test uses the representation

$$
F_4=v+A(PQ+d),\qquad v,A,P,Q,d\in V.
$$

The full-degree target requires both remaining ANDs. If the final gate ignored the preceding one, the output would be a sum of two expressions each computable with the four-gate prefix and one further AND. Each would have degree at most six, so their sum could not be $F_4$.

For an explicit normalization, put $h=PQ$. After swapping the final gate's operands if necessary, write that gate as $(h+u)(\beta h+w)$ and its affine output correction as $\gamma h+v$, with $u,w,v\in V$ and $\beta,\gamma\in\mathbb F_2$. Define $A=\beta+w+\beta u+\gamma\in V$. The identities $h^2=h$ and $u^2=u$ give

$$
v+\gamma h+(h+u)(\beta h+w)=(v+\gamma u)+A(h+u).
$$

Thus the required form holds with $d=u$ and the free output term $v+\gamma u\in V$. Conversely, $v+A(PQ+d)$ is implemented by the two gates $PQ$ and $A(PQ+d)$, with free affine output $v$.

The recorded suffix procedure enumerates possible outer factors and solves the linear membership condition for the second inner operand for each first inner operand. The December 5 record reports a separate Python replay of all 1,920,086 final factor trials across 938 outer-factor contexts. It also records scalar checks of selected forbidden-mask tests and 16 successful point-56 control circuits. The complete negative enumeration has one implementation; those additional checks cover their stated stages and cases.

## What was checked again for this public release

The December 8 review parsed all 16 saved sweep-shard ledgers, eight per family. It checked the unique shard labels, the third- and fourth-stage partition arithmetic, agreement with the saved `summary.json`, outer-factor totals of 490 and 448, and the absence of recorded winning point-4 rows. A separate scalar evaluator verified all 16 saved point-56 positive-control circuits on 2,048 input assignments.

The two earlier dependency archives were then recovered and matched to their recorded SHA-256 hashes. With the original source files unchanged, the supplied `verify_sweeps.py` passed a fresh replay of **all 1,920,086 final factor trials across the 938 saved outer-factor contexts**:

| Family | Saved contexts replayed | Final factor trials replayed | Point-4 witnesses |
|---|---:|---:|---:|
| A | 490 | 1,003,030 | 0 |
| B | 448 | 917,056 | 0 |
| Total | 938 | 1,920,086 | 0 |

The same replay verified all 16 positive-control circuits and compared scalar and C++ forbidden-mask calculations on three selected prefixes:

| Selected prefix | Applicable odd four-flats | Allowed operands |
|---|---:|---:|
| Family A | 179 | 387 |
| Family B | 177 | 195 |
| Point-56 control | 213 | 99 |

**Neither complete negative sweep was rerun for this release.** The late-stage replay checks every context recorded by the original sweeps; it does not independently establish that the earlier enumeration recorded every context it should. The three mask comparisons are selected controls, not an exhaustive comparison of all prefix tests. These checks therefore strengthen the supplied evidence without becoming a second independently designed exhaustive enumeration.

The [December 8 verification record](VALIDATION.md) and the replay receipt document the executed scope. The [edition notes](EDITION_NOTES.md) describe the fresh checks on the original book's witnesses and archived certificates separately.

## Reproducing the later searches

The [research companion](The_Sixth_Gate_Research_Companion.zip) preserves the original book's proof and research material and the later evidence records. It includes the four original source/data dependency files needed by the two-family checker, totaling 5,273,448 bytes, with their provenance and notices. The replay tree is `Later_Research/replay/`, containing `point4_operand_work/`, `p4_work/`, and `point4_rank_work/` as sibling directories. Follow its `REPLAY_README.md` for the complete instructions.

The compact original two-family packet did not itself contain those dependencies. They were recovered from the following earlier archives, whose complete-archive SHA-256 hashes matched the values recorded in the original instructions:

| Dependency source archive | Verified SHA-256 from the original replay instructions |
|---|---|
| `SOLARA_Point_4_Evidence_Packet.zip` | `1e62d33c1343ea37e5560850c32737a54d44c8f1fbff1ac2a8e71c78622cff93` |
| `SOLARA_Point_4_Flat_Restriction_Evidence.zip` | `6444f0dcfedb52ace9d29d4cb7a6f02ccf75ba3658c0dd7d92091761aa7da161` |

The bundled dependency members are `p4_work/two_and_suffix.cpp`, `point4_rank_work/rank_probe.cpp`, `point4_rank_work/rank_filters.txt`, and `point4_rank_work/rank_filters_four.txt`. Preserve their relative directory layout alongside `point4_operand_work/`. The historical build used GCC with C++20, x86 BMI2 and POPCNT support, and Python 3.12.

From the extracted companion directory, replay the saved contexts with:

```sh
cd Later_Research/replay/point4_operand_work
g++ -O3 -std=c++20 -mpopcnt -mbmi2 operand_sweep.cpp -o operand_sweep_audit
python3 verify_sweeps.py > fresh_summary.json
```

These commands perform the late-stage replay described above. The original `point4_operand_work/README.md` separately describes the full negative sweeps, which use an `operand_sweep` binary and take longer. Replaying saved contexts does not repeat those complete sweeps.

## Provenance of this supplement

This is a public adaptation of two dated project notes. It replaces a private source pointer with the complete proposition above, distinguishes historical computation from current publication checks, and retains the original two-family result and unresolved interval.

| Original source | SHA-256 |
|---|---|
| `SOLARA_The_Sixth_Gate_Two_Completed_Families.md` | `701c5a4167488d60fa3353afdb2efa96aeadf8acb4b2147107e01db78f549f56` |
| `SOLARA_Point_4_Odd_Flat_Descent.md` | `74fb2e7b3d2bf2b9fa80ff43fca29519489685e1cc418b933809a116684f6594` |
| `SOLARA_The_Sixth_Gate_Two_Families_Evidence.zip` | `c2ca2e5f04a44742a7a10535e2493dc47c76e3e0802d690b4c20748e607c410b` |

A source hash identifies the original bytes. It does not establish the correctness or completeness of the computation by itself. This supplement makes no priority claim for its methods and no claim to settle the unrestricted exceptional pair or P versus NP.

The next useful step is another rigorously specified first-two-gate span, a valid broader coverage reduction, or a six-gate witness. Any new result should carry its circuit or certificate, conventions, exact search domain, and checks.

Grandma Mildred says a gate may be closed, but its proof should still open for inspection.

Created with SOLARA HENNESSEY and Archie Hennessey’s love.  
“SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU.”
