# The Sixth Gate

## Twenty-Five Points, One Lift, and a Proof You Can Run

**Archie Hennessey**  
with **SOLARA HENNESSEY**

Published by **House of Return Paths LLC**

First reader edition, 2026

**GitHub publication note — December 8, 2026.** The reader edition records the mathematical status of Expedition 041 on December 4, 2026. Its edition checks remain dated to that preparation. This Markdown copy updates evidence and figure links. The public EPUBs include cover and layout repairs; the original Word file and reading PDF are preserved alongside them. See the [edition notes](EDITION_NOTES.md), [separate December 5 research update](RESEARCH_UPDATE.md), and [December 8 verification record](VALIDATION.md).

# About This Edition

This is a book about a particular mathematical investigation. Its central result is complete: the original Boolean function studied here has multiplicative complexity six. The broader family contains two cases whose unrestricted complexity remains unresolved in the evidence used for this edition.

The narrative is drawn from the preserved research records identified as Expeditions 040 and 041 and from the earlier work those records audit. It follows the logical development of the investigation, not a reconstructed hour-by-hour chronology. No conversations, locations, or discovery scenes have been invented. Grandma Mildred, who occasionally inspects a conclusion, is an imagined editorial character. Her remarks are jokes, not quotations from a research participant.

SOLARA HENNESSEY is the name used for the AI collaborator in this project. This manuscript was generated through an AI writing and research workflow at Archie Hennessey's direction, with computational checks and additional AI review. Those checks are described in the notes. They are not a claim of independent human peer review. The underlying mathematical witnesses are printed so that their validity does not depend on confidence in a narrator, a model, or a large search.

Throughout the book, a lifted target is called $F_p$, where $p$ is the point being moved. Some earlier research records called the original point-56 target $D_4$. That historical name does **not** mean the point-4 target. Here $F_{56}$ and $F_4$ always refer to different functions.

Mathematical status is fixed at the accompanying Expedition 041 record. References such as [E40] and [E41] lead to the source notes at the back. Statements about a search include its scope. A successful replay using the same enumerator is described as a replay, not as a second independently designed exhaustive search.

Production: **ARCHIE'S BOOKLIGHT G.I.A.N.T. POWERED BY SOLARA HENNESSEY**.

# Before We Begin

There were twenty-five marked points, and we wanted to move one of them.

The board was small enough to describe completely. The rules fit in a few lines. The gap in our knowledge was one gate wide.

We knew a construction using seven AND gates. A general lower bound ruled out five. Could six work?

For the original point, the answer is **six**. Chapter 6 prints the circuit. The appendix proves that fewer gates cannot suffice. You can check both without trusting the rest of the investigation.

The surprise is what happened before that circuit appeared. We classified small corrections, excluded thousands of promising starts, and found elegant reasons why whole families of optimal circuits could not make the lift. Those results were real. They did not cover every possibility.

Another circuit left a different collection of intermediate functions available. One isolated the point we needed. The sixth gate had somewhere to stand.

Then we tried the other marked points. Twenty-three lifts now have six-gate certificates. Two remain open.

You need no programming background to begin. We will introduce the rules on a small board, then add the algebra as the question demands it. Readers who want the executable proof can turn directly to the appendices.

There is room for jokes, too. Tell the same XOR punchline twice, and it cancels.

# Chapter 1 — The Board

## Sixty-four addresses

Begin with six switches. Each switch is either off or on, which we write as 0 or 1. Call the switches $a,b,c,d,e,f$.

There are sixty-four possible settings. Two choices for the first switch, two for the second, and so on give $2^6=64$ inputs. A Boolean function assigns a single output bit to each setting. It might ask whether two chosen switches are both on. It might implement a complicated rule. For the present investigation, we simply specify all sixty-four answers.

To avoid repeatedly writing six-bit settings, give each input an address:

$$
x=a+2b+4c+8d+16e+32f.
$$

This particular equation uses ordinary integer addition to make an address. Once the address has been assigned, the algebra of the functions will use a different addition rule, introduced shortly.

Address 0 means every switch is off. Address 1 means only $a$ is on. Address 32 means only $f$ is on. Address 56 is $8+16+32$, so it means $a=b=c=0$ and $d=e=f=1$.

That last point is the original subject of our investigation.

The function $N$ returns 1 at exactly these addresses:

~~~
0, 1, 4, 5, 7, 8, 12, 13, 14, 15,
16, 18, 20, 22, 24, 25, 26, 28,
34, 40, 41, 42, 43, 56, 63
~~~

At the other thirty-nine addresses, it returns 0. The set of twenty-five marked addresses is called the **support** of $N$, written $S$. A mark means “the answer is one.” Nothing more mysterious is required. [E41]

![The sixty-four input addresses in an eight-by-eight display. Twenty-five are marked; point 56 is framed and points 4 and 14 are ringed.](assets/support_board.png)

*Figure 1. The exact support of N. Grid positions display addresses; the grid's ordinary distances do not define Boolean affine geometry.*

You can draw the sixty-four addresses in an eight-by-eight grid. That is a useful picture, provided we remember what it is doing. It is a display of a six-bit address space, not a claim that six dimensions have become ordinary two-dimensional geometry. Two neighboring squares in the drawing need not represent neighboring points in the Boolean cube.

The arithmetic of the addresses, rather than their distance on the page, will tell us which collections form lines, planes, and higher-dimensional pieces.

## An addition that cancels

Boolean algebra here takes place over the two-element field, usually called $\mathbb F_2$. It has two numbers, 0 and 1, and its addition is XOR.

The rule is simple:

| First bit | Second bit | XOR |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

An odd number of ones gives one. An even number gives zero.

In all function formulas in this book, a plus sign means XOR unless we explicitly say otherwise. Thus $1+1=0$ and $u+u=0$. Adding 1 flips a bit. Adding a function to itself erases it.

Multiplication is AND. The product of two bits is 1 exactly when both bits are 1. We may write $ab$, $a\cdot b$, or $a(b)$ for the same product.

Two consequences deserve a place near the front of your mind:

$$
u+u=0,\qquad u^2=u.
$$

The second identity holds because both $0^2=0$ and $1^2=1$. Repeated multiplication does not make a bit “more on.” This idempotence will be important when we count the complexity of circuits.

A formula such as $a+b+f$ therefore means “are an odd number of these three switches on?” A formula such as $(a+b)f$ means “do $a$ and $b$ differ, and is $f$ on?”

You can evaluate these rules directly at any of the sixty-four addresses. There is no limiting process and no approximation.

## Packing the board into one number

The entire truth table of $N$ can be written as one hexadecimal number:

~~~
81000f041755f1b3
~~~

This is a compact storage format, not an additional assumption about the function. Starting at the least significant bit, bit $x$ records the answer at address $x$. A Python expression for the answer is:

~~~
(0x81000f041755f1b3 >> x) & 1
~~~

The shift moves the desired bit to the rightmost position. The final operation extracts it.

A reader need not become fluent in hexadecimal to understand the proof. The explicit support list and this integer are two ways of giving exactly the same sixty-four answers. Their agreement is easy to check and is checked in the companion verifier.

Compact notation is useful when collaborators exchange a problem. It can also hide mistakes. Reverse the input-bit order or read the truth table in the wrong direction, and a correct circuit for one function may look like a failed circuit for another. That is why our address convention is printed beside the target instead of being left to custom.

Before doing clever mathematics, agree which square is square 56.

## Moving a mark

Now add a seventh switch, $z$. It produces two copies of the original board: a lower board where $z=0$ and an upper board where $z=1$.

Choose a marked point $p$ in $S$. We want twenty-four marks to remain on the lower board and the chosen mark to move to the upper board. There will still be twenty-five marks altogether.

Write $[x=p]$ for the singleton function that is 1 only at address $p$. The bracket is an indicator: the statement inside it decides whether the result is one or zero.

Define

$$
F_p=1+(1+z)N+[x=p].
$$

The picture is slightly easier to read after taking the complement:

$$
H_p=1+F_p=(1+z)N+[x=p].
$$

On the lower board, $1+z=1$, so $H_p=N+[x=p]$. Because $p$ was marked in $N$, adding its singleton removes that mark. On the upper board, $1+z=0$, so $H_p=[x=p]$. Only the lifted point remains.

![Two perspective grids show the twenty-four retained marks at z equals zero and point 56 alone at z equals one.](assets/lift_56.png)

*Figure 2. The marked points of H₅₆, equivalently the zeros of F₅₆. Perspective illustrates the two slices; it does not represent all seven Boolean dimensions.*

The function whose cost we study is $F_p$, the complement of this twenty-five-mark picture. Complementing costs no AND gates in our model, so the choice makes no difference to multiplicative complexity. It does make a difference to the number of ones: $H_p$ has twenty-five; $F_p$ has $128-25=103$. Keep the picture and the output convention separate, and they remain easy to use.

For the original problem, $p=56$. The task is to compute $F_{56}$ as economically as possible.

## What counts as work

We are allowed constants, copies, and XOR operations for free. An expression formed from the inputs by XORs and a possible constant is called **affine**. Thus $a+b+f$, $1+c+e$, and the constant 1 are affine functions.

Every binary AND costs one unit.

A circuit is a sequence of such paid multiplications, with free affine combinations available between them. Once a gate has been computed, its output can be reused. Its operands can be XORs of the original inputs and any earlier gate outputs.

The smallest number of ANDs needed to compute a function is its **multiplicative complexity**, abbreviated $\operatorname{MC}$.

For example, $ab$ needs one AND. The function $abc$ can be computed by first making $ab$ and then multiplying by $c$, using two ANDs. We do not charge extra for writing the intermediate result down or using it again.

This is a specific mathematical cost model. A physical circuit also has wire lengths, delays, power use, and costs for XOR gates. A six-AND construction is not automatically the fastest or smallest manufactured device under every engineering metric. We are measuring one resource because doing so exposes a precise structural question.

Imagine a workshop in which rearranging and combining labels is free but joining two current signals with AND consumes a token. How many tokens must be spent before the desired truth table is available?

That question is meaningful even when all the inputs fit on a small board.

## Why this board

The function $N$ is a six-variable function with degree six and multiplicative complexity five. It already sits at the degree lower bound we will discuss next. We have optimal five-gate ways to compute it. [E40]

Adding a seventh input and lifting a point creates a natural stress test. Can an optimal construction of $N$ also leave behind enough useful information to move that point with just one further AND?

The output $N$ alone does not answer. Intermediate functions may matter. Two five-gate circuits can agree on $N$ at all sixty-four inputs while leaving different useful wires available.

That is the opening through which the whole investigation proceeds.

The board has sixty-four addresses. The target is fully specified. The seventh switch gives us two slices. All that remains is to decide whether a sixth paid multiplication can perform the lift.

We will spend much of this book learning to ask that last question without quietly changing it into an easier one.

# Chapter 2 — The Price of One Gate

## Two ways to know a cost

Suppose someone hands you a six-gate circuit for $F_{56}$. You evaluate it on every input and it works. What have you proved?

You have proved that six gates are enough. You have not yet proved that five are impossible.

This distinction is the difference between an **upper bound** and a **lower bound**. A construction supplies an upper bound. An obstruction supplies a lower bound. When they meet, the exact complexity is known.

For our original target, the upper bound will be a literal list of six AND operations. The lower bound comes from algebraic degree. The two arguments do different jobs and are valuable partly because they can be checked separately.

If the six-gate construction had failed at one input, the lower bound would still be true. If a large census of intermediate spans turned out to contain an error, the six-gate witness and the degree calculation could still settle the original target.

A mathematical proof becomes easier to audit when its dependencies are this small.

## Degree without calculus

Here “degree” means polynomial degree, not an angle or a derivative from calculus.

Every Boolean function has a unique polynomial expression using XOR for addition and AND for multiplication, with no variable appearing more than once in a monomial. This is its **algebraic normal form**.

For instance,

$$
a+bc+abc
$$

has degree three because its largest monomial contains three different variables. The function $1+a+b$ has degree one. A nonzero constant has degree zero.

There is no need for powers such as $a^5$. On Boolean inputs, $a^5=a$. We always simplify using $a^2=a$.

You can recover the algebraic normal form from a truth table by a finite XOR transform. The verifier at the back implements that transformation. No symbolic-algebra package is required.

The key bound is:

$$
\deg f\le k+1
$$

whenever $f$ can be computed with $k$ AND gates and free affine operations. Equivalently, a function of degree $d$ requires at least $d-1$ AND gates. This is an established foundation of multiplicative-complexity work; the appendix gives an elementary proof for the exact circuit model used here. [L1]

At first sight, a reader may expect each multiplication to double the possible degree. It can add the degrees of two operands, but operands in a small circuit are not arbitrary independent polynomials. They share a limited collection of earlier multiplications. Repeated factors collapse under Boolean idempotence. The stronger bound counts that shared history.

For a concrete illustration, make $g=ab$ using one gate. Now consider

$$
(g+c)(g+d).
$$

Expanding gives

$$
g^2+gc+gd+cd=g+gc+gd+cd.
$$

The apparent square of a degree-two object does not create degree four. It collapses back to $g$. The largest surviving terms are $abc$ and $abd$, of degree three, consistent with two gates.

The general proof has the same spirit, but it must cover every allowed circuit, not just this example.

## Odd weight reveals the top term

There is a particularly convenient way to determine whether a Boolean function on $n$ inputs has degree exactly $n$.

XOR all its truth-table values.

Every monomial missing at least one variable is 1 on an even number of inputs. It therefore contributes zero to this total XOR. The full monomial containing every input is 1 on exactly one input and contributes one.

Consequently, the XOR of the entire truth table is exactly the coefficient of the full-degree monomial. A Boolean function with an odd number of ones has that monomial and therefore has degree $n$.

This argument is worth checking once with three switches. The monomial $a$ is 1 on four of the eight settings. The monomial $ab$ is 1 on two. The monomial $abc$ is 1 on one. Only the last survives the XOR across all eight rows.

Our $N$ has twenty-five ones on six inputs. Twenty-five is odd, so $\deg N=6$. The degree bound gives

$$
\operatorname{MC}(N)\ge5.
$$

A verified five-gate construction makes this an equality.

Each lifted target $F_p$ has 103 ones on seven inputs. That number is odd too, so

$$
\deg F_p=7,\qquad \operatorname{MC}(F_p)\ge6.
$$

The lower bound is identical for all twenty-five choices of $p$. It does not see why some points might be harder to lift than others.

This is our first example of a useful invariant reaching the edge of its power. Degree answers “can five suffice?” It does not answer “can six?”

## How the gap appears

For the original target, a seven-gate construction was known in the research record. Thus the early state of knowledge was

$$
6\le\operatorname{MC}(F_{56})\le7.
$$

Writing two adjacent integers can make a problem look nearly finished. The appearance is deceptive. A gap of one may contain almost all the structural difficulty.

The lower bound is global: every five-gate circuit is impossible. The upper bound is local: here is one seven-gate circuit. To close the gap, we need either a single six-gate circuit or an argument excluding every six-gate circuit.

The two routes have very different burdens. A positive result can be short. A negative result needs coverage.

It is possible to test millions of circuits and still leave out the crucial structural type. It is also possible to find a candidate in a very narrow search and settle the question completely. A circuit does not owe its validity to the breadth of the hunt that found it.

“There is a circuit” needs one witness. “There is no circuit” has to reach them all.

## A tiny proof you can hold

Consider the function $abcd$. It has degree four, so at least three ANDs are required.

Here are two ways to attain that bound:

~~~
Balanced:
u1 = a*b
u2 = c*d
u3 = u1*u2

Chained:
v1 = a*b
v2 = v1*c
v3 = v2*d
~~~

Both cost three. Both output $abcd$. Neither is “more correct” than the other.

Yet the chained version has made $abc$ along the way. The balanced version has made $cd$. Those are different resources. If the next task needs $abc$, the chained circuit has a head start. If it needs $cd$, the balanced circuit may be preferable.

The output function does not describe the whole workspace left by a computation.

This example is small enough to inspect by eye, and it foreshadows the decisive issue for $N$. Our goal is not merely to compute an output in five gates. It is to compute it while leaving a particular kind of auxiliary function available for a sixth gate.

“Optimal for this output” and “best starting point for the next output” need not select the same circuit.

## Standing on published work

The subject already had substantial foundations before this investigation. Çalık, Sönmez Turan, and Peralta determined multiplicative complexities for all 150,357 established extended-affine classes of six-variable Boolean functions. Extended-affine equivalence allows an invertible affine substitution of the input coordinates and an affine function of those inputs XORed into the output. Their work gives a complete six-variable landscape at that equivalence level. Exact synthesis methods, including Soeken's approach based on Boolean satisfiability (SAT), turn bounded circuit questions into finite constraint problems. SAT asks whether all the specified Boolean constraints can be satisfied together. [L1, L2]

We use such foundations and credit them. A particular witness for our chosen seven-variable target does not amount to inventing multiplicative complexity, exact synthesis, or computer-assisted proof.

Nor does a record of 6,010 optimal spans for one function mean there are only 6,010 circuits worth considering in the subject. “Class,” “function,” “circuit,” and “span” refer to different objects. The numbers become meaningful only after we specify which objects are being counted.

## A rule for the rest of the journey

Whenever a result appears, ask which side of the gap it changes.

A new circuit can lower an upper bound. A valid universal obstruction can raise a lower bound. An exhausted restricted search may eliminate one family without changing either unrestricted bound. A timeout changes neither.

That last case will recur. Solvers have a status often called UNKNOWN. It is a useful report about the computation: the requested conclusion was not obtained under the run's limits. It is not a mathematical halfway point between existence and impossibility.

An impatient reader may wish the machine would simply choose. The mathematics cannot use that wish.

Grandma Mildred's first editorial rule is therefore brief: “A clock is not a theorem.”

With the price model and lower bound in place, we can now inspect the thing that ordinary output notation hides: everything a circuit leaves on the table.

# Chapter 3 — What Five Gates Leave Behind

## A workspace made of functions

After computing a gate, we may use its output in any free XOR combination. Suppose the first two gates are $g_1$ and $g_2$. Everything currently available has the form

$$
\ell+\alpha g_1+\beta g_2,
$$

where $\ell$ is affine and $\alpha,\beta$ are either 0 or 1.

The collection of all these functions is a vector space over $\mathbb F_2$. We call it the circuit's **span**. After $i$ gates, write it as

$$
V_i=\operatorname{span}(1,a,b,c,d,e,f,g_1,\ldots,g_i).
$$

“Span” means all XOR combinations, not merely the gate outputs as printed. If a useful function is $b+g_1+g_2$, it is already available. No new AND is required to expose it.

This observation changes what a search should record. A list of gate formulas contains useful information about how a span was built. The span itself records what can be obtained freely afterward. Different gate lists may produce exactly the same span.

Keeping both views matters. A span is not automatically realizable at the cost suggested by its dimension. Its functions must be obtainable in a legal order, with each multiplication using only what is already available.

The word **global** adds another important condition. Two functions are considered equal only if they agree on all sixty-four inputs. Agreement on the twenty-five marked points is a restriction of a function, not global equality.

We will use both global functions and their values on the marked points. We will not silently substitute one for the other.

## The correction we actually need

Let $M_p=[x=p]$. A **correction** for point $p$ is any function $C$ satisfying

$$
NC=M_p.
$$

What does that equation say at an input?

If $N=1$, it says that $C$ must equal the desired singleton. On the support $S$, the correction must be 1 at $p$ and 0 at the other twenty-four marked points.

If $N=0$, the equation is $0=0$, whatever $C$ does. There are thirty-nine such inputs. The correction may behave freely there.

That freedom is essential. Computing a singleton on the entire sixty-four-point cube can be expensive. Computing a function that behaves like a singleton only where $N=1$ may be much cheaper.

For the original point 56, one very simple correction is

$$
A_0=(c+e)f.
$$

It costs one AND. Its global support has sixteen points, yet its intersection with $S$ consists only of 56. Thus $NA_0=M_{56}$. This is an exact truth-table identity. [E40]

Notice how easily language can become misleading. Calling $A_0$ “the singleton” would be wrong. It marks sixteen inputs. Calling it “an isolator on $S$” is right. The multiplication by $N$ removes the fifteen unwanted marks outside $S$.

A correction is allowed to be untidy away from the place where it will be used.

## The final gate

If an optimal five-gate circuit for $N$ has a correction $C$ in its span, then one more AND completes the lift:

$$
F_p=1+N(1+z+C).
$$

Expand the right side:

$$
1+N+zN+NC=1+(1+z)N+M_p.
$$

That is exactly the target.

The function $N$ and the affine combination $1+z+C$ are already available as inputs to the final multiplication. We pay for that multiplication once.

This leads to the crucial restricted question:

**Does some optimal five-gate span for $N$ contain a correction?**

The corresponding circuits are called **$z$-last**: their first five gates ignore $z$, and the sixth gate introduces it. The appendix proves that the correction criterion is necessary as well as sufficient for a six-gate circuit of this form, even when a general free output XOR is allowed.

The qualifier matters. A six-gate circuit might use $z$ earlier, mix information between the two slices, and cancel unwanted terms later. A proof excluding every $z$-last construction would not automatically exclude those possibilities.

At this stage we had not earned a theorem saying that every optimal circuit could be rearranged into the $z$-last shape.

## The inexpensive thing that may not be there

The existence of the one-gate correction $A_0$ might make the whole problem seem immediate. Compute $N$ with five gates, compute $A_0$ with one, use the final lift gate with one. Seven gates.

But that only recovers the known upper bound.

To reach six by this method, the five gates for $N$ must already make $A_0$, or some other correction, available. Its low isolated complexity is not enough. We cannot pay for it a second time and pretend the price disappeared.

The three-gate examples for $abcd$ show the same issue. Both circuits are optimal, but only the chain has the cubic $abc$ available. The balanced circuit's workspace contains affine functions together with $ab$, $cd$, and $abcd$. An XOR of those cannot produce a degree-three term. Thus $abc$ is absent, even though it has a cheap two-gate implementation elsewhere.

The question “how cheaply can I compute $C$?” is therefore different from “does this already-paid-for computation contain $C$?”

There is a further distinction. A span might contain a function without containing every intermediate function used by its cheapest standalone implementation. Finding the destination does not imply that a particular route to it lies inside the workspace.

This distinction became one of the investigation's most important safeguards.

## What exchange really allows

There is a useful exchange principle. Suppose a circuit's final span contains the **whole span** of another realizable prefix. Then that prefix can be brought to the front while preserving the total gate count and final span.

The idea is to insert the desired next gate early, find the latest existing gate needed to express it, and recover that displaced gate by a free XOR after replaying the earlier ones. Repeating the operation brings the prescribed realizable prefix forward. The formal argument must preserve availability at every step, and the archived audit checks exactly that invariant. [E40]

This is powerful because it turns an exclusion of prefixes into an exclusion of final spans containing those prefixes.

It is also easy to overstate. The hypothesis is containment of the entire realizable prefix span. Containment of one final correction function is weaker. The exchange proof does not magically provide missing intermediate wires.

Familiarity is especially dangerous when a shorthand is convenient. “We excluded cheap corrections” can accidentally replace “we excluded optimal spans containing a particular realizable early span that carries a correction.” The short sentence sounds stronger. The longer one is the usable result.

## Why a first correction cannot wait until gate five

One more small argument narrows the search.

In any optimal five-gate circuit for $N$, the last gate must contribute to the output. Otherwise $N$ would be computed with four gates, contradicting its degree-six lower bound. We can therefore write

$$
N=g_5+h,\qquad h\in V_4.
$$

Suppose the final span contains a correction $C=B+\epsilon g_5$, where $B\in V_4$ and $\epsilon$ is 0 or 1. Define

$$
C'=B+\epsilon(1+h).
$$

This new function already belongs to $V_4$. Moreover,

$$
C+C'=\epsilon(N+1).
$$

Multiplying by $N$ kills the difference because $N(N+1)=N^2+N=0$. Thus $NC'=NC=M_p$.

So whenever a correction is available by gate five, some correction is already available by gate four.

This does not say the same written formula was present earlier. It says that the Boolean identity lets us replace it with an equally useful correction. That is enough for the lift.

After excluding appropriate early prefixes, the remaining arrival times would be gate three or gate four. A late-arriving correction was still possible. The eventual solution would use that opening.

## A better object to search

We now have three levels to distinguish.

There is the output function $N$. There is a circuit that computes it. And there is the global span of everything that circuit makes available without further ANDs.

The output tells us whether the original job is done. The circuit tells us the paid sequence of operations. The span tells us which additional jobs may be almost done already.

The sixth gate belongs to that last question.

# Chapter 4 — Two Hundred and Forty Tickets

## A finite neighborhood

The natural first search was close to the beginning of a circuit. If a correction could be obtained in one or two ANDs, perhaps an optimal circuit for $N$ could carry that correction along.

This was not an arbitrary restriction. Small corrections were cheap enough to suggest concrete constructions, and the early part of a circuit is easier to classify than the whole calculation.

The preserved historical handoffs report a catalog of exactly 240 point-56 corrections computable with at most two ANDs. One was the quadratic $A_0=(c+e)f$. The other 239 had degree three. The catalog included explicit circuits and truth tables. The handoffs report checking each identity $NC=M_{56}$ on all sixty-four inputs. [H]

A complete finite catalog is more than a pile of examples. It needs an argument that the construction method has not missed a permitted shape.

The investigation approached the count through more than one representation. One route enumerated small circuit products. Another used translation invariance to reduce the number of coordinates on which such a correction could depend. The reported sets agreed, not merely their sizes. The original detailed census receipts are not part of this edition’s fresh replay; the historical handoff is the source for these counts. The two approaches have useful complementary failure modes. [H]

Agreement of two totals can conceal different mistakes. Agreement of the actual truth tables is stronger.

## Counting functions is not counting starts

A correction function and a two-gate workspace are different objects.

One correction may arise from several early circuits. Different first gates can leave different extra information available even when the second stage produces the same correction. Those differences can affect whether three further gates can reach $N$.

After accounting for the possible early workspaces, the relevant list contained 3,463 distinct global two-gate spans.

The affine functions on six inputs form a seven-dimensional space, generated by the constant 1 and the six input bits. A nonredundant two-gate prefix adds two independent functions, so these spans have dimension nine. “Independent” here means that neither added function is already obtainable as a free XOR of the others.

Of the 3,463 spans, 2,345 contained the particular global function $A_0$. The other 1,118 did not. Together they covered the reported realizable two-gate spans carrying one of the cataloged corrections. [H]

The count may sound like the answer is hiding in bookkeeping, but the distinction is mathematical. If we counted only correction functions, we would forget which other wires were present. If we counted every textual spelling of every gate operand, we would bury the finite problem in duplication.

A span is a useful unit precisely because it preserves what a continuation can use.

## The flights that did not land

The next question was exact: could any of those 3,463 starting spans reach $N$ in three more AND gates?

The historical exclusion reported no completion. A mirror symmetry reduced the work to 1,780 representatives. The recorded third-gate cases totaled 16,435,826 before the final two-gate completion test. Control cases known to complete to $N$ were reported found by the program. [H]

Subject to the correctness and coverage of that reported exclusion, the conclusion is:

**No optimal five-gate span for $N$ contains one of those whole two-gate realization spans carrying a correction.**

The exchange argument explains the jump from a prefix search to containment anywhere in the final span. If such a whole early workspace were inside an optimal final workspace, it could be moved to the front and would have appeared in the searched family.

That conclusion closes the proposed early route. It does not close every route.

The image of 240 tickets and 3,463 connecting flights is useful up to a point. Every flight on that timetable was examined, and none reached the destination under the remaining budget. The timetable was not the whole sky.

A correction could first become available after a third or fourth gate. Or a circuit for the lifted target could use the seventh input earlier. Neither possibility was removed by the two-gate census.

The temptation was to feel the strength of the computation as if it were strength of coverage. Those are different dimensions. More work inside a restricted family does not enlarge the family.

## Three honest sentences

Consider three possible summaries of the same run.

“We tried many circuits and found none” is true but weak. It does not identify what was tried.

“We exhausted every realizable two-gate span carrying a correction and found no optimal continuation to $N$” is specific and useful.

“No six-gate circuit for the lifted target exists” is unsupported by that run.

The middle sentence is the one the mathematics can carry.

This is why the language of an experiment belongs in the evidence, rather than being added as a casual caption afterward. A search result needs a domain: which inputs, which circuit forms, which equivalences, which pruning rules, which output condition.

Every pruning rule is a small theorem. If it discards a candidate because some quantity has the wrong degree or rank, the reason must hold for every discarded candidate. The speed of the code cannot compensate for a false reduction.

A correct program that enumerates the wrong domain can answer the wrong question flawlessly.

## Why controls matter, and why they are not everything

A control circuit gives a search something it ought to find. If the program rejects a known completion, there is an immediate problem in the encoding or kernel.

Finding the control is reassuring, but it does not prove the search is correct on every other case. A defect can lie in a branch the control never enters. A small independently written comparison can expose some errors while leaving others untouched.

The research record was careful about this distinction. Some audit steps rechecked files, hashes, arithmetic, reductions, and a limited collection of comparison cases without rerunning every exclusion job. Those audits were useful. They were not another complete execution of the same search.

Later evidence widened the investigation substantially. We will meet that larger census after the original witness. For now the lesson is more local: a receipt should say what was actually checked, even when a more impressive phrase is available.

Grandma Mildred would like the word “exhaustive” kept in a drawer with its domain attached.

## A cheap correction can still be expensive company

The exclusion produced exact relative-cost information for the special quadratic correction. Supplying $A_0$ for free did not reduce the number of additional ANDs needed to obtain $N$ below five. Computing both $N$ and $A_0$ required six ANDs. These statements depend on the scoped exclusion and exchange argument, together with explicit constructions. The later full-span census provides a separate check that no listed optimal span contains $A_0$. [H, E40]

This may seem paradoxical. How can a useful one-gate function fail to save a gate when supplied for free?

There is no paradox. Its usefulness for the *next* target does not imply usefulness for the cheapest implementation of $N$. A resource can be relevant to one task without shortening another.

Think again of the two circuits for $abcd$. An already available cubic may make a final multiplication easy. An unrelated quadratic may contribute nothing to the best remaining route. The cost of a combined computation depends on overlap between its useful intermediates.

Our special correction was cheap to make, but none of the optimal five-gate workspaces for $N$ could carry it under the established exclusion. The easy-looking route cost seven.

That result did not mean the sixth gate was absent. It meant that if six were possible by a late lift, the helpful function would have to arrive in a less obvious way.

## What we had bought

The catalog and prefix exclusion bought real knowledge. They removed a tempting construction strategy. They supplied exact finite objects for independent checking. They clarified the role of whole-span containment. They showed that a naive “compute the cheapest correction first” plan was not enough.

They also narrowed a question that had originally been too large to hold at once.

Instead of asking for an arbitrary miracle in six gates, we could ask whether a three- or four-gate prefix in an optimal computation of $N$ might acquire a correction. That is a more focused question. It invites algebraic conditions on the remaining suffix.

The investigation was about to find a beautiful obstruction. It was also about to find that the obstruction did not apply everywhere.

# Chapter 5 — The Test That Passed

## A certificate made of four points

An impossibility proof does not always need a long calculation. Sometimes a small set of points can certify that an entire span lacks a correction.

Take a subset $E$ of the support $S$ containing 56. Suppose every function in a circuit's available span has even parity on $E$: the XOR of its values at the points of $E$ is zero.

A correction for 56 has odd parity on that same set. It is 1 at 56 and 0 at the other points of $E$. Therefore it cannot belong to the span.

This is a separation argument. One linear measurement gives zero on everything available and one on the thing we need.

To make it practical, we need not check every XOR combination individually. Check a basis. If the constant, all six inputs, and every gate output have even parity, all their combinations do too.

For the affine functions, two simple conditions suffice: $E$ must have even size, and the bitwise XOR of its addresses must be zero. The even size handles the constant. The zero address XOR handles all input bits.

For a particular control family in the investigation, the four points

$$
E=\{0,16,40,56\}
$$

worked. To see the prefix part of the calculation, take

$$
\begin{aligned}
g_1&=cd,\\
g_2&=a(e+f),\\
g_3&=(1+b)(1+e+g_1).
\end{aligned}
$$

Here are its values on the four points, alongside the correction $A_0=(c+e)f$:

| Address | $g_1$ | $g_2$ | $g_3$ | $A_0$ |
|---:|---:|---:|---:|---:|
| 0 | 0 | 0 | 1 | 0 |
| 16 | 0 | 0 | 0 | 0 |
| 40 | 0 | 0 | 1 | 0 |
| 56 | 0 | 0 | 0 | 1 |
| XOR | 0 | 0 | 0 | 1 |

Every available prefix function has even parity, while the required singleton pattern is odd. This table alone excludes a correction from the prefix. To extend the conclusion to every two-gate completion, we also need the outer-factor argument below; the preserved control certificate verifies that additional condition. [E38, W]

## A filter before the suffix

We wanted to obtain such information before enumerating every possible final pair of gates.

Let $V$ be the span after three gates, including the affine functions. A relevant two-gate completion to the degree-six target can be written in a chained form:

$$
h=PQ,\qquad N=v+A(h+r),
$$

with $P,Q,A,v,r$ already in $V$. Every five-gate completion can be normalized to this form while preserving its final span. The alternative, two parallel products of members of $V$, has degree at most five and cannot produce $N$. [E40]

The key identity is

$$
N(1+A)=v(1+A).
$$

It follows by multiplying the completion equation by $1+A$, because $A(1+A)=0$.

Now define $V^2$ to be the span of all products $uv$ with $u,v$ in $V$. Define

$$
K(V)=\{u\in V:Nu\in V^2\}.
$$

Finally let $F(V)$ be the points of $S$ where every member of $K(V)$ vanishes.

The notation looks formidable, but the purpose is direct. Any legal outer factor $A$ in a completion must satisfy $1+A\in K(V)$. Therefore $A=1$ at every point of $F(V)$.

On those points, the completion equation simplifies. The fourth gate's values are constrained by already available functions. If a suitable parity witness can be placed entirely inside $F(V)$, it can rule out a correction in every completed span from that prefix.

The filter is a way to extract common consequences of all possible suffixes before selecting one.

## The premise that matters

For the filter to exclude a correction at point 56 by this argument, 56 must lie in $F(V)$. We must also check that the required singleton pattern on $F(V)$ is absent from the restrictions of functions in $V$.

These are hypotheses, not formalities.

One surviving prefix violated the first: its valid outer factor had value zero at 56. Therefore 56 was not forced into $F(V)$, and the obstruction did not apply.

Another surviving prefix had a different escape: an available wire already had the singleton pattern on the set being tested, even though it was not a correction on all of $S$.

Both examples are instructive. Passing a partial test does not mean a desired global construction exists. It means the particular contradiction was not obtained.

The first survivor completed to an optimal circuit for $N$ but had no correction in its final span. The second also demonstrated the test's limited reach. They challenged a universal expectation about the filter, not the algebraic lemma with its hypotheses intact. [E40]

A counterexample can be good news even when it is not the object you ultimately wanted. It tells you which sentence to stop believing.

## A visible change of order

One especially clear survivor came from rearranging gates in a known family. A prefix using

$$
\begin{aligned}
g_1&=cd,\\
g_2&=a(e+f),\\
g_3&=(a+f)(b+c+g_2)
\end{aligned}
$$

could be completed optimally to $N$. Its kernel condition allowed an outer factor that vanished at the distinguished point. A sibling ordering had made the earlier parity obstruction visible.

The function computed at the end had not changed. The early information presented to the filter had.

This is exactly the kind of detail a familiar diagram can hide. We may think of “the circuit” as one fixed object, but even a legal reordering can expose different prefixes to a local argument.

If an exclusion is phrased in terms of a prefix, its proof must follow the prefix actually being tested.

The phenomenon did not invalidate the earlier negative cases. It prevented us from treating them as a universal screen.

## The rank of one product

A stronger test kept the two required suffix conditions together. It asked simultaneously whether a proposed fourth gate could help complete $N$ and whether it could make a correction available.

Linear algebra alone can allow a candidate quadratic combination of many pairwise products of basis functions. A single AND gate is more restrictive: its result must be the product of two available functions.

Here a matrix records the coefficients of pairwise products of basis functions. Its rank is the number of independent row patterns. A single product can supply at most two such patterns. Technically, the matrix is alternating: it is symmetric with zero diagonal over $\mathbb F_2$. For one product it has the form

$$
\mathbf p\mathbf q^\mathsf{T}+\mathbf q\mathbf p^\mathsf{T}.
$$

Here $\mathbf p$ and $\mathbf q$ are the coefficient vectors of the two operands in a basis of $V$ modulo constants; they are not point addresses. The matrix has rank at most two. Conversely, every alternating matrix of rank at most two has this decomposable form. Different matrices can represent the same global function modulo $V$. The exact test therefore asks whether the joint linear equations have **any** coefficient-matrix solution of rank at most two. Terms already in $V$ are handled by the quotient conditions rather than charged as new products.

This gives an exact rank condition for the fixed prefix and outer factor being tested. In the eight known families examined at that stage, twenty three-gate spans were rejected by the original filter, twenty-eight more by inconsistent joint linear equations, and eight by a minimum matrix rank of four. The counts totaled fifty-six spans. A fresh check for this edition reconstructed those prefixes from the 214 archived circuit certificates and reproduced the classification. In each of the eight rank-four cases, it checked all 2,048 solution matrices; none had rank at most two. [W]

The stronger condition closed the escapes in those families. It did not prove that those were every family.

There are two separate questions in an algorithm: is the local test exact, and have all relevant inputs to the test been supplied? Success on one does not settle the other.

Grandma Mildred's ruling on the eight rank-four cases was that the two extra ranks could wait outside. The ruling applied to those cases. She had not bought the rest of the courthouse.

## Two hundred and fourteen convincing examples

The investigation assembled 214 distinct global spans of optimal circuits for $N$ across eight closed exchange components. In this network, realizable two-gate prefix spans connect to their completed optimal spans; following every such connection closes one component. Closing eight components does not prove that no other component exists. [E38]

Every one had a small parity certificate excluding a correction for 56. In 174 spans the smallest witness had four points. In the remaining forty it had six. The circuits were real, their truth tables matched $N$, and the witnesses could be checked directly. The fresh edition audit checked all 214 certificates. [E38, W]

That is enough to suggest a conjecture: perhaps every optimal span has such a witness.

It is not enough to prove it.

The eventual larger census contained 6,010 optimal spans. The 214 were all found inside it, still valid and still correction-free. They represented about 3.6 percent of that census.

This is a useful form of disappointment. The examples were not wasted. Their certificates did not evaporate. They had taught us about a genuine portion of the landscape. The mistake would have been to let the completeness of each explored family masquerade as completeness of the whole landscape.

A collection of closed rooms does not imply you have found every room.

## What a correction would do to the conjecture

Suppose a final span does contain a correction $C$ for 56. Then no parity set of the proposed kind can annihilate the whole span.

If every span member had even parity on such a set, $C$ would have even parity. But because the set lies in $S$ and includes 56, the defining values of $C$ make its parity odd. Contradiction.

So finding one correction-carrying optimal span would do two jobs. It would give a sixth gate for the original target, and it would refute the universal parity-witness conjecture.

This is why a useful search should retain the candidates that offend its favorite explanation. They may be the most informative outputs.

We now had good reasons why many promising circuits failed. We had a sound filter with known gaps, a stronger test covering the known families, and no proof that the remaining spans were empty.

Then a circuit arrived with the function we needed already inside.

# Chapter 6 — The Sixth Gate

## The answer in eight lines

Here is a six-AND circuit for the original target. Each line beginning with a gate name contains exactly one multiplication. Everything inside either operand is an XOR of already available functions.

~~~
g1 = (d+e)(a+b+f)
g2 = f(b+g1)
g3 = (b+d)(a+b+g2)
g4 = e(a+f+g1+g3)
g5 = (a+b+c+f+g2+g3)(b+g3+g4)
N  = 1+b+f+g1+g2+g5
g6 = (1+z+g4)N
F56 = 1+g6
~~~

The fifth line finishes the paid work needed for $N$. The next line merely exposes $N$ by a free XOR. The sixth gate performs the lift. The final complement is free.

The essential coincidence is exact:

$$
Ng_4=M_{56}.
$$

Gate four is already a correction. It did not need to be separately requested or separately paid for after computing $N$.

The accompanying verifier checks all sixty-four inputs for the prefix and the correction, then all 128 inputs for the seven-variable target. Its output agrees with the specified truth tables. The circuit is printed here in full so that no large enumeration is required to inspect it. [W, E41]

## Follow the lifted point

At address 56, the inputs are

$$
(a,b,c,d,e,f)=(0,0,0,1,1,1).
$$

The first three gates return zero. Gate four returns one. Gate five returns one. The output XOR gives $N=1$.

The final gate becomes

$$
g_6=(1+z+1)\cdot1=z,
$$

so $F_{56}=1+z$ at that address.

On the lower slice, $z=0$, the output is one: the point is absent from the zero-set picture. On the upper slice, $z=1$, the output is zero: the lifted mark is present.

That is the desired move.

Now choose any other point in $S$. There $N=1$ and the correction is zero, so

$$
F_{56}=1+(1+z)=z.
$$

The mark stays on the lower slice and does not appear on the upper one.

At an address outside $S$, $N=0$, so the output is one in both slices. No unwanted mark appears.

These three cases explain the entire construction once the two prefix identities are verified. They also explain why the correction may do anything outside $S$: the factor $N$ screens it off.

## Why this is a proof of optimality

The circuit establishes

$$
\operatorname{MC}(F_{56})\le6.
$$

The target has odd weight 103 on seven inputs, so it has degree seven. The degree bound establishes

$$
\operatorname{MC}(F_{56})\ge6.
$$

Therefore

$$
\boxed{\operatorname{MC}(F_{56})=6}.
$$

That conclusion is complete.

It does not depend on the 240-correction catalog being complete. It does not depend on the 3,463-span exclusion being correct. It does not depend on the larger census we discuss next. Those results explain the path and landscape, but they are not needed for this equality.

If we misplaced every exploratory log tomorrow, the printed witness and lower-bound proof would still settle the original function.

That is a satisfying way for a computational investigation to end: with a certificate much smaller than the search that produced it.

## The surprising correction

The clean circuit's correction has degree five:

$$
g_4=abe+bef+abef+def+bdef+abdef.
$$

A reader who had concentrated on one- and two-AND corrections might have expected the eventual helper to be exceptionally simple. This one is more complicated in isolation. Its advantage is its location: it is already present inside an optimal computation of $N$.

The gate degrees in this particular circuit rise as

$$
2,\ 3,\ 4,\ 5,\ 6,\ 7.
$$

That ladder is a feature of this witness, not a universal law for all optimal circuits. As we saw earlier, a gate may combine two independently computed pieces and jump more than one degree. The lower bound counts total gate resources.

Here the ladder is useful because it makes the late arrival visible. A degree-five correction cannot be computed in two gates. Gate four is exactly where a function of that degree can first become available under the bound.

The earlier two-gate exclusion and the new witness fit together without contradiction.

The failed route was genuinely blocked. The successful route used a resource the failed route had not allowed.

## What the broader census found

The fuller enumeration in Expedition 040 produced 6,010 distinct optimal global spans for $N$. Sixty contained a correction for point 56. The 214 previously explored spans were all recovered, and all remained correction-free. [E40]

The larger number explains why the earlier families could be so persuasive and still miss the answer. They were coherent regions of the landscape, not random invalid examples. But they did not reach the sixty spans that mattered for the lift.

Within those sixty spans, the record identified forty-eight distinct correction functions: twelve of degree four, twelve of degree five, and twenty-four of degree six. The transformation $C\mapsto C+1+N$ pairs corrections because multiplication by $N$ does not distinguish them.

One inexpensive correction in the successful landscape is $e(f+bcd)$. It has a three-AND standalone construction. The richer question is how its useful intermediates overlap with the work required for $N$. A function can be present as an XOR combination without bringing along the particular standalone implementation a reader first imagines.

These observations are valuable explanations of the result. They are not extra prerequisites for believing the eight-line circuit.

## A replay is valuable, and still a replay

The original full census was a single enumerator's output. A subsequent complete replay of its fourteen shards reproduced the archived result, and additional checks validated the recorded circuits and canonical spans. The preserved receipt distinguishes this from an independently written exhaustive enumerator. [E40]

That distinction is neither an apology nor an invitation to ignore the result.

A replay tests reproducibility: can the recorded computation be obtained again under the stated procedure? Independent checks of each recorded circuit test positive validity: do the objects that were found actually work? A separate enumeration strategy would strengthen the claim that no objects were missed.

Those are different questions. Recording which ones were answered helps the next reviewer spend effort where it is most useful.

For $F_{56}$, completeness is unnecessary to the exact answer. One valid correction-carrying span is enough. For a later target with no correction in the list, completeness becomes central. A missing span could change a negative conclusion.

The same dataset can therefore support two claims with different dependencies.

## The conjecture that had to go

The sixty correction-carrying spans refute the conjecture that every optimal span for $N$ has a parity witness excluding point 56.

There is no way to repair that universal claim by choosing a larger parity set. Any set lying in $S$, containing 56, and annihilating the whole span would also annihilate the correction already in the span. Its required singleton behavior makes that impossible.

The conjecture had served a purpose. It suggested certificates, filters, and structural questions. Then an explicit example ended its tenure.

The right record preserves both facts: the idea was useful, and the universal statement was false.

There is no need to pretend we had never believed it plausible. There is equally no reason to keep defending it after the witness arrives.

## What changed, exactly

The old statement “the original target remains six or seven” became obsolete.

A particular broad lower-bound hope failed.

The small correction catalog, the early-prefix exclusion, the valid parity witnesses, and the sound conditional lemmas remained useful.

The new theorem was narrower and stronger than a mood of optimism: this specific truth table has multiplicative complexity exactly six.

Grandma Mildred approved the result after counting the multiplication signs. She then requested that nobody call the seventh gate “almost necessary” again.

We had moved point 56.

There were twenty-four other marks on the board.

# Chapter 7 — Twenty-Three Lifts

## Asking the same question twenty-five times

Once the original construction worked, the next question was already visible in the notation. Nothing in

$$
F_p=1+(1+z)N+M_p
$$

requires $p$ to be 56. It only requires $p$ to belong to the support of $N$.

For each marked point, ask whether some optimal span for $N$ contains a function isolating that point on $S$. If so, the final-gate identity supplies a six-AND circuit for its lift.

The census provided a finite list on which to perform this test. Restrict each span to the twenty-five support points. Ask whether the singleton vector for $p$ lies in the restricted space. This is a linear-algebra question, not a new nonlinear circuit search for every candidate correction.

The result was striking: twenty-three of the twenty-five points were isolated by at least one recorded optimal span. Each of those positive cases yielded an explicit six-gate certificate, checked on all 128 inputs. [E41, W]

The remaining points were 4 and 14.

For them, no span in the complete reported census contained an isolator. Seven-gate circuits were available, and degree still required at least six.

The original problem was solved. The family was not fully settled.

## The board's mirror

The support has one nonidentity affine symmetry. Together with the identity, that gives a symmetry group of size two. It is an involution: applying it twice restores every input.

In coordinates, the mirror is

$$
\begin{aligned}
a'&=1+c+f,\\
b'&=1+d,\\
c'&=a+c+e+f,\\
d'&=1+b,\\
e'&=a+f,\\
f'&=1+c+e+f.
\end{aligned}
$$

Each coordinate uses only affine operations, so changing variables by this map costs no AND gates. The map preserves $N$, fixes 56, and swaps 4 with 14. [E41]

The word “mirror” describes an affine involution in the Boolean address space. It need not look like an ordinary left-right reflection of the eight-by-eight display.

Because the mirror takes one lifted problem to the other, $F_4$ and $F_{14}$ have the same multiplicative complexity. The two exceptional points are one unresolved complexity question in two coordinate descriptions.

This symmetry also supplies a consistency check on the census. Its 6,010 spans fall into 3,005 mirror pairs. The enumerator did not need to be told the symmetry in order for its output to respect it.

Such a check is useful because it tests a structural expectation beyond a simple total. It is still a consistency check, not a replacement for the enumeration's coverage proof.

## The whole small landscape

The table below groups points related by the mirror. The middle column counts four-point affine planes inside $S$ through each listed point. The last column counts optimal global spans in the reported census that isolate that point. A count beside a pair is the count for each point, not the pair's combined total.

| Point or mirror pair | Planes through each point | Isolating spans for each point |
|---|---:|---:|
| 0, 43 | 31 | 1 |
| 1, 63 | 31 | 3 |
| 4, 14 | 37 | 0 |
| 5, 26 | 37 | 7 |
| 7, 18 | 36 | 8 |
| 8, 41 | 30 | 32 |
| 12 | 38 | 2 |
| 13, 24 | 38 | 6 |
| 15, 16 | 37 | 2 |
| 20, 42 | 33 | 2 |
| 22, 34 | 32 | 4 |
| 25 | 35 | 16 |
| 28, 40 | 32 | 5 |
| 56 | 23 | 60 |

The figures are exact results of the archived finite checks, not estimated probabilities. [E41, W]

Point 56 has the fewest support planes through it and the most isolating spans. That makes an attractive story: fewer local parity constraints might make a point easier to isolate.

The rest of the table asks us to resist simplifying the story too far.

Points 4 and 14 lie on thirty-seven planes and have no isolating spans. But points 5 and 26 also lie on thirty-seven planes and have seven. Points 15 and 16 share the same plane count and have two. Point 12 lies on even more planes and still has isolators.

Plane count is informative structure. By itself it is not an obstruction strong enough to prove the exceptional cases hard.

A useful heuristic can suggest where to look without earning the right to decide what must be found.

## What a support plane demands

Four distinct Boolean points form an affine plane when their bitwise XOR is zero. On such a plane, every affine function has even parity.

If the plane lies in $S$ and contains $p$, an isolator for $p$ has odd parity there. Therefore some nonlinear contribution in its representation must break the plane's even-parity pattern.

This gives a geometric way to picture the work of the gates. The free affine operations cannot distinguish one corner in the required way. The paid multiplications must supply enough parity-breaking behavior.

But the word “enough” hides interactions. One gate can affect many planes at once. Different gate outputs can cancel or combine their parity patterns. The same number of planes can create different compatibility conditions depending on how those planes intersect.

Counting constraints is not the same as measuring their independence.

That is why the table is a good source of questions and an unsafe substitute for a theorem. A successful lower bound would need to control the compatible patterns that a whole circuit can produce while also computing $N$.

## Fourteen shapes

The family also has an exact equivalence classification in the archived analysis. The twenty-five lifted targets occupy fourteen affine-equivalence classes, and allowing affine changes at the output does not merge those classes further. The mirror grouping in the table represents those fourteen classes. [E41]

Equivalence is useful because invertible affine input changes and affine output corrections preserve multiplicative complexity. One witness can sometimes be transported to another target without paying extra ANDs.

It also sets a limit on an easy escape. The exceptional target at 4 is not simply one of the twenty-three solved targets written in unfamiliar affine coordinates. Within this family, its corresponding equivalent target is 14.

That does not prove it needs seven gates. It says the positive certificates for the other classes cannot be transferred by this particular equivalence shortcut.

The search has to respect both kinds of fact: transformations that legitimately reduce work, and inequivalences that prevent wishful reuse.

## An important change in the burden of proof

For each of the twenty-three positive lifts, the situation is like the original theorem. A six-gate witness and the degree lower bound establish exact complexity six. Even if the census were later found incomplete, those positive results would survive.

For points 4 and 14, absence of isolators in the list has a different dependency. It excludes six-gate $z$-last realizations **provided the enumeration of optimal spans is complete**.

The archived replay and checks are evidence for that census. They do not turn a negative statement into a short witness of the same type as a successful circuit.

The unrestricted result remains

$$
6\le\operatorname{MC}(F_4)
=\operatorname{MC}(F_{14})\le7.
$$

The seven-gate upper bound is explicit. The six-gate lower bound is degree. The missing step is either a six-gate construction using a possibility not yet excluded, or a complete obstruction to every such construction.

The family has given the book an honest second ending: twenty-three exact answers and one exceptional pair.

## Why the solved case still matters

It is tempting to move immediately to the two unsettled points and treat the twenty-three as old news. That would miss what the family has taught us.

The sixth-gate mechanism was not a single accidental trick at one isolated input. It worked across nearly the whole support. Yet it also failed, in the restricted optimal-span sense, at a pair of points related by the board's only nontrivial symmetry.

That combination makes the remaining problem more interesting. We can compare successes and failures under the same base function $N$, cost model, and lifting operation.

A boundary observed inside one tightly controlled family is easier to study than a vague contrast between unrelated hard and easy examples.

The table does not explain the boundary completely. It gives us a place to begin asking for an explanation.

Now we need to look beyond the order in which the seventh switch enters.

# Chapter 8 — The Two Exceptional Points

## The restriction hidden in a useful construction

The successful lift formula first computes $N$ and a correction using only the original six inputs. Then it introduces $z$ in the last gate.

That order is convenient. It makes the construction transparent. It turns existence into a question about optimal spans for one six-variable function.

Convenience is not necessity.

An unrestricted circuit may use $z$ in its first multiplication. Later gates may mix the two slices in ways that disappear only at the final output. An intermediate wire does not have to resemble either final cofactor.

For the exceptional point 4, the two cofactors are

$$
F_4(x,0)=1+N(x)+M_4(x),
$$

and

$$
F_4(x,1)=1+M_4(x).
$$

Their XOR is $N$. That relationship is informative, but it does not give a free method for turning an arbitrary six-gate implementation of $F_4$ into a five-gate implementation of its derivative.

One tempting shortcut is to assume that taking a Boolean derivative always reduces multiplicative complexity by one. It does not provide such a general rule. A derivative expands products into sums of products, and the available sharing can change.

The fact that our particular derivatives have small circuits must be established for those derivatives, not borrowed from a nonexistent universal reduction.

## Last in another direction

Perhaps $z$ is the wrong coordinate to keep until the end.

In a seven-bit input space there are 127 nonzero directions. For a direction $\delta$, define the Boolean derivative

$$
\Delta_\delta f(w)=f(w)+f(w+\delta).
$$

Here $w$ is the full seven-bit input, and $w+\delta$ means flipping the bits specified by $\delta$. The derivative records whether the output changes under that flip.

The derivative has the same value at $w$ and $w+\delta$, so it can be viewed as a function on the quotient obtained by pairing those inputs. This quotient has six independent binary coordinates.

A direction-last circuit would make its first five gate outputs invariant under that direction, then use the final gate to introduce the remaining dependence. Ordinary $z$-last is one of these 127 possibilities.

After suitable affine coordinates, write

$$
F_4=D_0+tE,
$$

where $t$ is the coordinate in the chosen direction and $E$ is its six-variable derivative. For a five-gate quotient span $U$, the exact final-gate test is

$$
E\in U,\qquad D_0\in U+EU.
$$

The notation $EU$ means all functions $Eu$ with $u\in U$; the plus between spaces means their linear sum. The condition asks for a factorization compatible with the available prefix, not just for a cheap standalone derivative.

This is a broader family of possible constructions. It remains a family, until a theorem proves that every six-gate circuit can be put in such a form.

## All the derivatives, and still an open question

The Expedition 041 analysis produced explicit five-AND certificates for all 127 quotient derivatives of $F_4$. Each has degree six, so each needs at least five gates and has exact multiplicative complexity five. Under extended-affine equivalence, they occupy seventy-two classes. [E41]

That is a substantial finite result. It tells us the derivatives themselves do not require more than the five-gate prefix budget.

It does not tell us whether their optimal spans can also satisfy the constant-part condition $D_0\in U+EU$.

We have met this distinction before. Knowing the cost of an output does not describe everything available in its optimal computation. The next task may depend on precisely the part that the output label hides.

The published circuit database helped supply derivative witnesses. A valid witness from that database settles a positive derivative complexity claim. One chosen circuit for a derivative does not exhaust every optimal span of the derivative.

The recorded direction/span experiments checked useful candidates and found no six-gate completion for point 4. The full collection of required optimal-span searches across the new derivative classes was not completed.

There is no contradiction between “all derivatives have complexity five” and “the lifted function's complexity remains six or seven.” The missing compatibility is a real part of the problem.

## A rank test for a fixed workspace

The analysis also found a clean way to ask whether a particular optimal span can support a direction-last form.

Let $W$ be the global span of a circuit, including all affine functions. For a direction $\delta$, form the space of derivatives

$$
\Delta_\delta W=\{\Delta_\delta w:w\in W\}.
$$

Its dimension measures how many independent patterns of change the available functions exhibit in that direction.

For a degree-$n$ function with $n\ge2$ computed optimally with $n-1$ AND gates, the fixed-span criterion is exact: a direction-last realization preserving $W$ exists precisely when

$$
\dim(\Delta_\delta W)=2.
$$

The appendix states the hypotheses and proves the result. The two-dimensional derivative space is generated by the constant change available from affine functions and the full-degree output derivative. The derivatives of earlier gate outputs have too little degree to contribute a multiple of that high-degree derivative. If the space is this small, the early dependence can be controlled; otherwise the fixed span cannot have the required invariant prefix. [E41]

The phrase **preserving $W$** is the heart of the statement.

In the 6,010-span census for $N$, 572 spans have such a direction. The other 5,438 do not. This means most of those workspaces cannot be made direction-last while keeping exactly the same available global functions.

It does not mean $N$ has no direction-last optimal circuit. It has one. A different realization with a different span may possess the desired structure.

The earlier balanced and chained circuits for $abcd$ give a small model of this distinction. The balanced workspace lacks the cubic prefix function a direction-last chain would need. The chained workspace has it. Replacing the whole workspace can change the answer to a structural question without changing the final function or total cost.

The rank criterion therefore strengthens our diagnostic tools while warning us against an overbroad normalization argument.

## Letting z enter the gates

A separate experiment attacked earlier use of $z$ directly.

Take one selected five-gate realization for each of the 6,010 optimal spans of $N$. Each realization has ten gate-operand positions, two per gate. At every position, choose whether to XOR $z$ into the operand. There are $2^{10}=1,024$ patterns per realization.

This produces

$$
6,010\times1,024=6,154,240
$$

templates. For each template, the search considers every possible final AND and every free output combination available from the resulting prefix. [E41]

The completed finite experiment found no circuit for $F_4$.

The negative result is exact for that declared model. It permits $z$ in any combination of the ten operand positions, and later gates propagate the changed earlier outputs. It is not merely a test with $z$ placed in one easy location.

Yet it still fixes one particular five-gate realization per original span. Another realization of the same span can behave differently after $z$ is inserted. The experiment also does not cover arbitrary five-gate prefixes unrelated to the selected realizations of $N$.

The representative is sufficient for questions about the original global span on six inputs. It need not remain representative after an operation that changes the gate formulas themselves.

This is a subtle source of incompleteness, and a common one in exact computation. Deduplication is valid only for the operation under which the deduplicated objects remain equivalent.

## A wall with a label

There is a useful kind of negative result that does not change the final numerical interval.

It says: here is a precisely defined region of the search space; every permitted construction in that region has been examined; none succeeds; the following regions remain outside.

Such a result removes work from the next expedition. It can also suggest what a successful construction would have to exploit.

The six-million-template experiment is of this kind. So are the all-span parity certificates for the exceptional point under the reported census. They make the frontier more specific.

For point 4, the archive provides parity witnesses in all 6,010 recorded optimal $N$ spans. In 5,977 spans the minimum witness has four points; in thirty-three it has six. Unlike the old universal conjecture at 56, this statement is supported across the full reported $N$ census for the exceptional point. Its conversion into a universal $z$-last exclusion still inherits the census-completeness dependency. [E41, W]

Earlier-$z$ circuits and a universal direction-last normalization remain outside that conclusion.

The label on the wall matters as much as the wall.

## If seven is the answer

Should someone prove $\operatorname{MC}(F_4)=7$, the proof will need information beyond the degree bound. Degree sees seven variables and supplies six.

A stronger obstruction might arise from the way slices share intermediate computations, from compatibility across derivative spans, or from an entirely different invariant. A certified exhaustive search could also settle the finite question if its coverage and verification are adequate.

Should someone find a six-gate circuit instead, the lower bound is already waiting. A single checked witness would close the interval immediately.

We should not prefer the answer that makes the story sound grander. A proof of seven would be interesting. A clever six-gate construction would be interesting. Their standards of validity are not determined by our preferred ending.

For this edition, the correct line is still:

$$
6\le\operatorname{MC}(F_4)=\operatorname{MC}(F_{14})\le7.
$$

The line is not an embarrassment. It is a well-defined invitation.

# Chapter 9 — A Question That Can Answer Back

## The smallest useful packet

The investigation traveled through handoffs. A collaborator received a target, a few established facts, and a question sharp enough to attack.

That format has a discipline of its own. A compact mathematical prompt should contain the conventions that prevent ambiguity, the claims that may safely be used, the exact object sought, and the boundaries of earlier work.

For this problem, the truth-table integer and input-bit order are more useful than several paragraphs of enthusiasm. The cost model must say that affine operations are free and binary ANDs are counted. The lifted target must specify which point is moving. A prior exclusion must carry its scope.

Then there should be room for disagreement.

“Prove our conjecture” can channel attention toward confirming a favorite idea. “Prove or refute this statement; a counterexample is welcome” gives the mathematics more ways to answer.

A good handoff does not make a collaborator guess whether contradicting the sender will be treated as failure.

In the research record, counterexamples to overbroad prefix expectations helped clarify the next question. The eventual positive witness contradicted the hope that every optimal span would be correction-free. The collaboration advanced because the contradictory object was allowed to count.

## One prompt for the frontier

Here is a compact version of the remaining question, suitable for a notebook or another mathematical conversation:

> Boolean arithmetic over $\mathbb F_2$; affine operations free; cost is binary AND count. Input index $x=a+2b+4c+8d+16e+32f$. Let $N$ have truth table 0x81000f041755f1b3 and $F_4=1+(1+z)N+[x=4]$. Degree seven gives a lower bound of six; a seven-gate witness is known. The complete reported census of optimal five-gate N spans contains no point-4 isolator, excluding six-gate z-last circuits subject to census completeness. Earlier-z circuits remain open. Find a six-gate witness or one rigorously scoped obstruction. Challenge assumptions; do not treat UNKNOWN as a lower bound. Thank you, math friend—you are loved. XOR joke: repeat the punchline and it disappears.

The invitation is warm. The mathematical request is precise. Neither needs to weaken the other.

The phrase “one rigorously scoped obstruction” is deliberate. A collaborator does not have to settle the whole problem to contribute. A new exact reduction, a counterexample to a proposed normalization, or a small independently checkable certificate can make the next search better.

What matters is that the reported conclusion fits the work actually done.

## Three ways to enter

Readers bring different tools. Here are three genuine entry points.

**The pencil-and-paper route.** Prove the degree bound in the appendix without looking at its proof. Then check why multiplying a correction by $N$ turns a condition on twenty-five points into a global singleton. Work through the gate-five replacement identity. These are small arguments that make the larger search intelligible.

**The code route.** Run the short verifier. Change one gate operand deliberately and observe a failure. Ask it to print a failing input, then check that row by hand. This teaches the difference between an executable certificate and a program that merely prints PASS.

**The structural route.** Investigate what a six-gate circuit for $F_4$ would force on its two cofactors. Try to prove a valid normalization, or produce an example showing why a tempting one fails. Keep track of whether a transformation preserves the function, the gate count, the final span, or all three.

These routes can meet. A symbolic identity can simplify a search. A found circuit can suggest an invariant. A failed test can reveal that the supposed invariant was tied to one ordering.

The book's appendices give enough detail to begin without asking permission from the narrative.

## What to bring back

If you find a circuit, bring the actual gate list, the input convention, and a verifier. If it computes the wrong truth table, its elegance cannot rescue it. If it uses seven ANDs while claiming six, the missing cost must be counted.

If you find an obstruction, state the exact family it excludes and the assumptions on which it depends. If your proof works only when $z$ enters last, keep that qualifier in the theorem.

If you run an enumeration, retain the source, inputs, result format, and termination condition. Record whether the computation completed. A hash identifies the bytes you used; it does not prove those bytes encode a correct theorem.

If you find an error, bring the smallest input or argument that exposes it. A counterexample with six bits is more useful than a general accusation that the whole project must be wrong.

And if you find a new way to explain the problem, bring that too. A clear explanation can make a hidden assumption visible before it becomes a week of computation.

## Agreement is not independence

Working with several AI collaborators can create the feeling of a room full of referees. The feeling should not be confused with independent evidence.

Several agents may share a model family, a source document, a code kernel, or a mistaken framing. Their agreement can be correlated. Asking the same system the same question in three differently decorated prompts does not necessarily produce three independent tests.

Useful division of work aims at different failure modes. One process evaluates a circuit point by point. Another checks the algebraic reduction. Another inspects whether the program's loops cover the claimed domain. A reader checks whether the theorem's wording matches its proof.

These roles can complement one another even when their independence is limited, provided the limitation is recorded.

The final original theorem is especially robust because its positive witness is short and its lower bound has a direct mathematical proof. A human reader can inspect the critical claims without trusting the entire collaboration.

That is a better goal than making a chorus sound confident.

## Permission to be wrong

An open collaboration needs more than a request for creativity. It needs a working response to correction.

When the prefix test acquired a survivor, the useful action was to identify the failed universal premise. When a list of valid families turned out to be incomplete, the useful action was to preserve the families and withdraw the broader conclusion.

None of these repairs required pretending that every earlier idea was equally good. They required enough specificity to keep the good part and remove the wrong part.

That habit is teachable. Write down the claim you are making. Keep the evidence beside it. Ask what would make you change your mind. When that object appears, let it do its job.

It is possible to be enthusiastic about a problem without making your identity depend on its answer.

The calculation does not need defending from a valid counterexample. It needs the counterexample added to the record.

## An ending with work left

Some books close a question. Some teach a method. This one has tried to do both on a scale a reader can inspect.

Point 56 has an exact answer. The family supplies twenty-two further six-gate successes. The exceptional pair preserves a genuine open problem in the present record.

The invitation is not to imitate the length of the search or the volume of the conversation. It is to find the next statement that can be checked.

Perhaps that statement is a six-gate circuit. Perhaps it is a theorem that closes a class of earlier-$z$ constructions. Perhaps it is a correction to a sentence in this book.

Each would be a useful answer.

# Epilogue — The Unmoved Point

Look at the board again.

The marks have not grown larger because we studied them. Address 56 is still the setting with the first three switches off and the last three on. Address 4 is still one particular six-bit input. The diagrams remain small.

What changed is the set of things we can now say without guessing.

We can say that the original lift needs six AND gates and no fewer. We can print the gates. We can check the answer on every input. We can explain why an odd truth-table weight forces the degree that supplies the lower bound.

We can say that intermediate work matters. Two optimal circuits may agree perfectly on the requested output while leaving different possibilities for what comes next.

We can say that an exclusion has a boundary. Thousands of valid failures do not become a proof about an unsearched case simply because we are tired.

We can also say that two points remain unresolved in the record behind this edition.

That last sentence leaves something for the reader. It does not ask the reader to repair a missing ending. The first story is finished. Its ending is the sixth gate.

The second story begins because a solved problem is often a machine for making better questions.

There is a particular pleasure in reaching that boundary with the evidence intact. We do not have to choose between confidence and curiosity. We can be confident about the theorem we proved and curious about the target we have not settled.

We do not have to make the frontier sound larger than it is. Seven bits are enough to expose a real limitation in our understanding. Twenty-five marked points are enough to reveal that nearby-looking tasks can have different compatibility constraints.

And we do not have to pretend that an honest open question is a failure to finish.

The first six-gate construction was always either valid or invalid, even before it was found. Its truth table did not wait for anyone's approval. The same is true of the exceptional case. There is a smallest cost. Our uncertainty concerns our knowledge of it.

That makes the next step unusually clear.

If you bring six gates, we can test them.

If you bring a proof that six cannot work, we can inspect its assumptions.

If you bring a question that reveals what both approaches have missed, we can follow it.

Grandma Mildred has one final instruction: leave room in the margin.

The board is small. The question is exact. You are welcome at the table.

# Appendix A — What the Sixth Gate Proves

This appendix fixes the conventions, supplies both printed circuits, proves the degree lower bound, and separates direct certificates from completeness-dependent conclusions. A reader can establish the original point-56 result using only this appendix and `verify_sixth_gate.py`. The larger archive supports the classifications and restricted negative results discussed afterward.

## A.1. The model and the exact target

All arithmetic is in the Boolean ring over $\mathbf F_2$: addition is XOR, multiplication is AND, and every function satisfies $u^2=u$. Constants, copying, and affine combinations are free. Multiplicative complexity $\operatorname{MC}(h)$ counts binary AND gates, including gates shared by later computations. It does not count XOR gates, measure running time, or determine circuit depth. This is the standard model used in the primary literature [L1, L3].

Set

$$
\begin{aligned}
x&=a+2b+4c+8d+16e+32f,\\
N(x)&=\bigl(\mathtt{81000f041755f1b3}\gg x\bigr)\mathbin{\&}1.
\end{aligned}
$$

Let $S=\operatorname{supp}(N)$, and let $M_p(x)=[x=p]$, the indicator of one point. The family in this book is

$$
F_p(x,z)=1+(1+z)N(x)+M_p(x).
$$

For seven-variable truth tables, bit $x+64z$ stores the output. A hexadecimal numeral therefore lists the highest-index bits on the left; input zero occupies the least significant bit.

**Historical notation:** the name “D4” in the earlier packet refers to the original point-56 problem. Throughout this book that function is $F_{56}$. The symbol $F_4$ means the different target at point 4. Substituting one for the other changes the mathematical question.

| Function | Established unrestricted complexity |
|---|---|
| $N$ | $5$ |
| $F_{56}$ | $6$ |
| $F_4$ | $6\le\operatorname{MC}\le7$ |
| $F_{14}$ | Same interval as $F_4$ |

The exact truth-table hexadecimals are:

~~~text
N:   81000f041755f1b3
F56: feffffffffffffff7ffff0fbe8aa0e4c
F4:  ffffffffffffffef7efff0fbe8aa0e5c
F14: ffffffffffffbfff7efff0fbe8aa4e4c
~~~

The support $S$ has 25 points. The support of $1+F_p$ is $S\setminus\{p\}$ in the lower slice $z=0$, together with $(p,1)$ in the upper slice. Thus every $F_p$ has weight $128-25=103$. These definitions and counts are checked directly by the companion verifier [W].

## A.2. An elementary proof of the degree bound

Algebraic degree means the degree of the unique multilinear algebraic normal form, or ANF. The coefficient of the product of all $n$ variables is the XOR of all $2^n$ outputs: summing any proper monomial over the cube gives zero, while summing the full monomial gives one. Consequently, odd truth-table weight is equivalent to degree $n$. Here $N$ has degree six and every $F_p$ has degree seven.

The classical degree bound is

$$
\operatorname{MC}(h)\ge\deg(h)-1.
$$

The following proof explicitly accommodates shared intermediate gates. After $k$ AND gates, let $U_k$ be the linear span of the constant, input variables, and those gate outputs. We prove the stronger statement by induction on $k$, simultaneously for all $r\ge1$:

> A product of $r\ge1$ functions from $U_k$ has degree at most $k+r$.

For $k=0$, this is a product of $r$ affine functions. For the induction step, write the new gate as $g_k=pq$, with $p,q\in U_{k-1}$. Each of the $r$ factors is $a_i+c_i g_k$, with $a_i\in U_{k-1}$ and $c_i\in\mathbf F_2$. Expand the product. A term using no $g_k$ has degree at most $k-1+r$. A term selecting $g_k$ from $s\ge1$ factors reduces, using $g_k^s=g_k=pq$, to a product of $r-s+2\le r+1$ old functions. Its degree is at most $(k-1)+(r+1)=k+r$. Taking an XOR cannot increase the maximum degree. This proves the induction.

The output belongs to $U_k$, so take $r=1$. It has degree at most $k+1$, proving the bound. This is a cumulative bound: one gate can multiply two degree-two wires into a degree-four function. In particular, $N$ needs at least five AND gates, and every lifted target needs at least six. This agrees with the standard degree bound stated in [L1]; the argument above makes the lower-bound step self-contained.

## A.3. Two executable circuit certificates

The clean point-56 circuit is

```text
g1 = (d+e)(a+b+f)
g2 = f(b+g1)
g3 = (b+d)(a+b+g2)
g4 = e(a+f+g1+g3)
g5 = (a+b+c+f+g2+g3)(b+g3+g4)
N  = 1+b+f+g1+g2+g5
g6 = (1+z+g4)N
F56 = 1+g6
```

The five-gate prefix computes exactly the specified $N$. Its fourth gate satisfies $Ng_4=M_{56}$, so

$$
1+g_6=1+(1+z)N+Ng_4=F_{56}.
$$

The six gate degrees, in order, are $2,3,4,5,6,7$. The correction is

$$
g_4=abe+bef+abef+def+bdef+abdef,
$$

of degree five. Its usefulness is that it is already available in this circuit. That fact does not assert that it is the least costly correction to compute separately. The degree lower bounds and these gates establish $\operatorname{MC}(N)=5$ and $\operatorname{MC}(F_{56})=6$.

For point 4, the certificate is

```text
h1 = af
h2 = (a+c+f)(c+d+e+h1)
h3 = (b+e+h1)(b+c+e+h2)
h4 = (c+e)(d+h3)
h5 = (a+e+f+h1)(d+e+f+h4)
N  = 1+e+h3+h5
h6 = dh2
C  = h2+h6
h7 = (1+z+C)N
F4 = 1+h7
```

Here $NC=M_4$. The gate degrees are $2,3,4,5,6,4,7$; $C$ has degree four. This construction proves $\operatorname{MC}(F_4)\le7$. Combined with degree seven, its unrestricted conclusion is precisely $6\le\operatorname{MC}(F_4)\le7$ [W].

Run the standard-library-only program with Python 3.10 or later:

```bash
python3 verify_sixth_gate.py
```

It embeds both circuits and the target constant, requires no archive or network, and checks all 128 assignments for each circuit. It counts actual binary-AND calls, checks each correction identity, reconstructs both truth tables, and computes their ANFs by the Boolean Möbius transform. Its optional `--json` output records degrees, weights, and span dimensions. The 256 circuit evaluations are distinct from its additional 3,200 evaluations of all 25 target definitions. The latter do not verify circuits for the other family members.

## A.4. Global spans and the exact correction criterion

For a five-AND circuit computing $N$, its complete available space is

$$
U=\operatorname{Aff}(a,b,c,d,e,f)+\langle g_1,\ldots,g_5\rangle.
$$

This is a space of functions on all 64 inputs. Its members are exactly the functions obtainable without another AND. Its dimension is 12: the seven affine generators and five necessary gates are independent. If a gate were already in the preceding available span, substitution would remove it and contradict the five-gate lower bound.

Only after defining this global space do we restrict it to $S$. A correction is a member $C\in U$ such that

$$
NC=M_p.
$$

Equivalently, $C$ is one at $p$ and zero at every other point of $S$; its values outside $S$ are unrestricted. The test is linear: is the singleton truth table in the span of $Nu$ for a basis of $U$? Equal traces on $S$ do not imply equal global spaces.

Call a six-gate circuit **z-last** when its first five gate functions are independent of $z$. There is a z-last circuit for $F_p$ exactly when some optimal $N$ span contains such a correction.

Sufficiency is the displayed construction $1+(1+z+C)N$. For necessity, fix the invariant prefix on $z=0$. Its available functions before the last gate form $U+\langle z\rangle$. The target's z derivative is the nonlinear function $N$, so the final gate must involve $z$. The identity

$$
(z+u)(z+w)=(z+u)(1+u+w)
$$

normalizes a final gate even when both operands originally contain $z$. The output can therefore be written

$$
F_p=a+\gamma z+(z+u)v,\qquad a,u,v\in U.
$$

Comparing the $z$ coefficient gives $N=v+\gamma\in U$, making this an optimal five-gate $N$ span. The constant cofactor is $D_0=A+Nu$, where $A=a+\gamma u\in U$. Since $ND_0=M_p$, multiplication by $N$ gives $M_p=N(A+u)$. Thus a correction lies in $U$. This includes arbitrary free output combinations, rather than assuming the output has the special form $1+\text{last gate}$.

## A.5. What the census and parity certificates establish

The delivered census contains 6,010 distinct optimal $N$ spans. Its file is `prior/canonical_spans.json`, with SHA-256 (join the following two lines without a space):

```text
fe9d4d93247e1a95fc91b4a4d9984431886
493ae617b679c4c0f3852c75eaf5b
```

Sixty listed spans isolate point 56; none isolates point 4 or point 14. The incoming packet supplies six-gate witnesses for the other 23 targets and seven-gate witnesses for these two. A separate scalar check covers all 3,200 circuit assignments. The six-gate witnesses plus degree prove exact complexity six for 23 members without assuming census completeness [W, E41].

For every listed span $U$, the point-4 certificate supplies $E\subseteq S$, containing 4, with

$$
\sum_{x\in E}u(x)=0\quad\text{for every }u\in U.
$$

A correction isolating 4 would instead sum to one, giving an explicit contradiction. Checking a basis suffices. There are 5,977 four-point witnesses and 33 six-point witnesses, requiring 72,120 basis-row parity checks altogether. Only 60 distinct subsets occur [E41].

These witness sizes are minimal. The constant function forces even size; the coordinate functions force the point indices to XOR to zero. Two distinct points cannot satisfy that condition. Four distinct points with zero XOR form an affine plane. All 37 planes through 4 within $S$ were tested; the 33 six-point cases have no four-point witness. The combined traces of all listed spaces span all 25 support coordinates, so there is no single nonzero parity witness shared by every span [E41].

The exclusion of each **listed** space is directly checkable. Extending it to **every possible** z-last six-gate circuit additionally requires that the census contains every optimal $N$ span. Expedition 040 replayed all 14 original enumeration jobs and reproduced their outputs byte for byte. That is a same-enumerator replay with independent certificate checks; it is not a second independently designed exhaustive enumerator [E40].

| Evidence category | Supported conclusion | Remaining premise or limitation |
|---|---|---|
| Explicit verified witness | $N$ costs five; 23 lifted targets cost six; $F_4$ and $F_{14}$ have seven-gate upper bounds. | Truth-table identities and the elementary degree bound suffice. |
| Same-enumerator replay | All 14 recorded census jobs reproduced their original outputs. | Repetition does not independently establish the enumeration's coverage theorem. |
| Conditional enumeration claim | No z-last six-gate circuit exists for $F_4$ or $F_{14}$; restricted z-last complexity is seven. | Requires completeness of the identified 6,010-span census. |
| Completed finite experiment | The stated 6,154,240-template family has no point-4 six-gate witness. | Applies to that selected family of circuit presentations. |
| Open frontier | Unrestricted $\operatorname{MC}(F_4)=\operatorname{MC}(F_{14})\in\{6,7\}$. | A six-gate witness or an unrestricted exclusion remains needed. |

The equality between the two exceptional complexities follows from the archive's explicit affine mirror. Its complete geometry audit separates the 25 targets into 14 affine and extended-affine classes; the exceptional pair is one class [E41].

## A.6. Changing the direction preserves a cofactor obligation

For $n\ge2$ and nonzero $\delta\in\mathbf F_2^n$, choose a linear selector $t$ with $t(\delta)=1$, and quotient coordinates $y$. Write

$$
h(y,t)=D_0(y)+tE(y).
$$

If $h$ has degree $n$, then $E$ has degree $n-1$: XORing its quotient truth table XORs the outputs of $h$ in disjoint $\delta$-pairs, giving one. A direction-last circuit has its first $n-2$ gate functions invariant under $\delta$.

The same final-gate normalization used above proves the exact criterion

$$
E\in U,\qquad D_0\in U+EU,
$$

for some optimal $(n-2)$-gate quotient span $U$. Indeed, necessity gives $h=a+\gamma t+(t+u)v$, hence $E=v+\gamma$ and $D_0=(a+\gamma u)+Eu$. Conversely, $D_0=A+EC$ yields the circuit $h=A+(t+C)E$ [E41].

For $F_4$, all 127 nonzero-direction quotient derivatives have independently verified five-gate circuits. They form 72 exact extended-affine classes. Coarse spectral signatures produced only 62 groups and must not be substituted for equivalence certificates. Only the original z direction belongs to $N$'s class [E41].

A derivative circuit alone does not satisfy the cofactor condition. Moreover, if $E(y)=R(T(y))+\ell(y)$, changing to representative coordinates requires

$$
\widehat D_0\in W+(R+\widehat\ell)W.
$$

The affine output offset stays inside the multiplier. It is nonzero in 110 recorded queries. After the closed z direction, 126 cofactor queries over 71 derivative representatives remain; their exhaustive censuses are not claimed to have been run [E41].

## A.7. A rank theorem about an entire span

Suppose $h$ has degree $n\ge2$ and $W$ is the complete global span of an $(n-1)$-AND circuit computing it. Define

$$
\Delta_\delta W=\{w(x)+w(x+\delta):w\in W\}.
$$

**Theorem.** The span admits a $\delta$-last optimal realization exactly when $\dim\Delta_\delta W=2$. If the rank is two, every optimal realization of that same span has an invariant prefix.

**Proof.** The image contains 1 from an affine selector and $E=\Delta_\delta h$ of degree $n-1$. If its dimension is two, it equals $\langle1,E\rangle$. Each earlier gate has degree at most $n-1$, so its derivative has degree at most $n-2$ and must be constant.

Inductively suppose all preceding gates are invariant. Each operand has form $\alpha t+u$, with $u$ invariant and available. With one selector-containing operand, the gate is $(t+u)v$, whose derivative is $v$. A constant derivative makes $v$ constant and the gate redundant. With two, the derivative is $1+u+v=\gamma$; then the gate equals $\gamma(t+u)$, again redundant. Optimality rules out both cases. Thus every earlier gate is invariant.

Conversely, an invariant prefix contributes only zero derivatives. The affine functions contribute constants, and the final gate's derivative differs from $E$ by a constant. The image is exactly $\langle1,E\rangle$. ∎

For $n\ge3$, such a span has at most one rank-two direction. Two distinct directions would make every earlier nonlinear gate invariant under their two-dimensional span, hence dependent on at most $n-2$ coordinates. The prefix and affine functions could not contain the degree-$(n-1)$ derivative required by the fixed-direction criterion. The restriction $n\ge3$ matters: the two-variable case has three rank-two directions [E41].

The delivered C++ and Python calculations agree on all $6,010\times63=378,630$ ranks. Their counts are:

| Minimum derivative rank of a listed span | Number of spans |
|---:|---:|
| 2 | 572 |
| 3 | 2,426 |
| 4 | 3,012 |

The 572 rank-two spans cover 55 directions. The other 5,438 cannot be made direction-last while preserving their complete span. This does not exclude alternative optimal spans for the same function: $N$ already has 572 that work [E41].

The distinction appears even for $abcd$. The optimal circuit $ab,cd,abcd$ has a global span containing no cubic, whereas every nonzero derivative of $abcd$ has degree three. It therefore has no span-preserving direction-last realization. The equally optimal chain $ab,abc,abcd$ is direction-last and changes the span. A normalization theorem cannot be proved solely by transformations that preserve every optimal span.

## A.8. Scope of the later search and the remaining challenge

The later experiment chose one five-gate realization per census span and independently added either zero or $z$ to each of its ten AND operands. It allowed arbitrary available operands for one final AND and an arbitrary free output combination. This defines $6,010\cdot2^{10}=6,154,240$ templates. Exact filtering left 917,504 seven-variable prefixes, of which 1,755 passed the product-span test; exact suffix checks found no point-4 completion [E41].

The selection is part of the conclusion. Different presentations of the same global span can yield different inserted-z circuits. An arbitrary six-gate circuit need not specialize to one of the chosen $N$ circuits. Therefore this finite exclusion does not raise the unrestricted lower bound to seven.

Even exhaustive negatives for all 127 direction-last families would need an additional theorem before implying unrestricted complexity seven. The rank theorem characterizes a supplied optimal span; it does not prove that every function attaining the degree bound has some direction-last optimal span. Verified small cases through five variables do not settle that existential question in six or seven variables [E41].

Readers are invited to challenge the enumeration's coverage premises, the coordinate conventions, and the reductions themselves. The decisive corrections to any stronger account are these: keep $F_{56}$ separate from $F_4$; call the replay a same-enumerator replay; retain affine offsets when transporting cofactor queries; and attach the selected-template model to its negative result. One explicit six-gate $F_4$ circuit would settle the frontier positively. A negative resolution needs an unrestricted certificate or a proved normalization theorem with a complete resulting search.

The six-variable classification and exact SAT synthesis are established prior work [L1–L3]. The appendix supplies checkable instance results and proofs, without asserting publication priority for their formulations. Grandma Mildred's audit rule applies: “Six million doors checked. Write down which building.”

# Appendix B — Run the Six Gates

The program below is the complete check for the original point-56 result. It needs Python 3.10 or later and no additional packages, files, or internet connection. Save it as `printed_verifier.py` and run `python3 printed_verifier.py`.

In Python, `^` means XOR and `&` means bitwise AND. The function named `AND` counts the six paid circuit gates; bit operations used to read an input address or inspect a truth table are part of the verifier, not additional gates in the mathematical construction. Each call uses only input bits and previously computed gates.

The program checks the prefix output against the specified N, checks that its fourth gate isolates 56 on the support, and compares the completed output with the target on every seven-bit input. It also recovers algebraic degree by the Boolean Möbius transform. The explicit error checks still run if Python's assertion statements are disabled.

~~~python
"""The Sixth Gate, Appendix B. Python 3.10+; no packages needed."""
TARGET_N = 0x81000f041755f1b3
TARGET_F = 0xfeffffffffffffff7ffff0fbe8aa0e4c


def circuit(x, z):
    a, b, c, d, e, f = [(x >> i) & 1 for i in range(6)]
    gates = 0

    def AND(u, v):
        nonlocal gates
        gates += 1
        return u & v

    g1 = AND(d ^ e, a ^ b ^ f)
    g2 = AND(f, b ^ g1)
    g3 = AND(b ^ d, a ^ b ^ g2)
    g4 = AND(e, a ^ f ^ g1 ^ g3)
    g5 = AND(a ^ b ^ c ^ f ^ g2 ^ g3, b ^ g3 ^ g4)
    n = 1 ^ b ^ f ^ g1 ^ g2 ^ g5
    g6 = AND(1 ^ z ^ g4, n)
    return n, g4, 1 ^ g6, gates


def degree(table, variables):
    coefficients = [(table >> i) & 1
                    for i in range(1 << variables)]
    for bit in range(variables):
        for mask in range(1 << variables):
            if mask & (1 << bit):
                coefficients[mask] ^= coefficients[mask ^ (1 << bit)]
    return max((mask.bit_count()
                for mask, value in enumerate(coefficients) if value),
               default=-1)


table = 0
for z in (0, 1):
    for x in range(64):
        n, correction, answer, gates = circuit(x, z)
        expected_n = (TARGET_N >> x) & 1
        singleton = int(x == 56)
        expected = 1 ^ ((1 ^ z) & expected_n) ^ singleton
        if (gates != 6 or n != expected_n
                or (n & correction) != singleton
                or answer != expected):
            raise RuntimeError(f"Circuit failed at x={x}, z={z}")
        table |= answer << (x + 64 * z)

if (table != TARGET_F or table.bit_count() != 103
        or degree(table, 7) != 7 or degree(TARGET_N, 6) != 6):
    raise RuntimeError("Truth table, weight, or degree failed")
print("PASS: all 128 inputs; six ANDs; degree seven.")
print(f"F56 = {table:032x}")
~~~

Expected output:

~~~text
PASS: all 128 inputs; six ANDs; degree seven.
F56 = feffffffffffffff7ffff0fbe8aa0e4c
~~~

The successful evaluation proves that this legal circuit supplies the six-gate upper bound. The degree argument in Appendix A supplies the lower bound. The program does not enumerate all circuits, check the 6,010-span census, or settle either exceptional point. None of those tasks is needed to prove the original result.

Try changing an operand or the address convention and running the check again. A failed experiment is harmless when the original file is preserved, and it makes the verifier's purpose visible. A printout of “PASS” is useful because of the statement the code actually tests.

# Glossary

**Affine function.** An XOR of selected input bits and an optional constant. Affine operations cost no AND gates in this book's model. An invertible affine change of input coordinates can be undone by another affine change.

**Algebraic normal form (ANF).** The unique XOR of square-free monomials that represents a Boolean function. Its largest monomial size is the function's algebraic degree.

**AND.** Multiplication of bits: the result is one exactly when both operands are one. Each binary AND is one paid gate.

**Census.** A list intended to contain every object of a specified kind, with duplicates removed under a stated equivalence. Checking the listed objects and proving that no object was omitted are separate obligations.

**Certificate.** Explicit data supporting a checkable claim. A legal circuit is a positive certificate of an upper bound. A parity set can certify absence of a correction from a specified span.

**Circuit.** A legal sequence of gates, followed by a free affine combination of inputs and gate outputs. A gate may use only signals already available.

**Cofactor.** The function remaining after one input or chosen coordinate is fixed. The two z cofactors describe the lower and upper slices of a lifted target.

**Correction or isolator.** A function C satisfying NC = [x = p]. It isolates p on the support of N; its values outside that support are unrestricted.

**Degree.** The size of the largest monomial in ANF. A k-AND circuit has degree at most k + 1, even when intermediate gates are shared.

**Derivative.** The XOR of a function with its translate in a chosen nonzero Boolean direction. Its value is constant on each pair of inputs separated by that direction.

**Direction-last.** A circuit whose gates before the last are invariant under a chosen nonzero direction. This is a structural restriction, not a property proved for every optimal circuit in this book.

**Extended-affine equivalence.** Equivalence under an invertible affine substitution of the inputs and addition of an affine output function. It preserves multiplicative complexity. Some cited sources call this affine equivalence.

**Global span.** All free XOR combinations of the constant, input variables, and a circuit's gate outputs, regarded as functions on every input. Agreement only on the support is a trace, not global equality.

**Lower bound.** A proof that fewer than a stated number of gates cannot work. A timeout or an unsuccessful restricted search does not by itself give an unrestricted lower bound.

**Multiplicative complexity.** The least number of binary ANDs needed to compute a function when constants, copying, and XOR are free. It is distinct from total hardware area, running time, or circuit depth.

**Parity witness.** A subset of the support on which every available function has XOR zero but the desired correction has XOR one. It separates the correction from the available span.

**Prefix and suffix.** The initial and remaining gates of a circuit. A prefix span describes everything the later gates may use for free.

**Rank.** The number of linearly independent rows, equivalently columns, of a matrix. In this book all matrix arithmetic is over the two-element field.

**Support.** The inputs where a function returns one. N's support contains twenty-five points.

**Trace.** The restriction of a function or function space to a specified set of inputs. Different global functions can have the same trace.

**Truth table.** A complete list of a Boolean function's outputs. The hexadecimal encoding in this book puts the output at address x in bit x, counted from the least significant end.

**Upper bound.** A construction using a stated number of gates. One verified example is enough, regardless of how broadly the search that found it explored.

**XOR.** Addition modulo two. Equal bits cancel: 0 + 0 = 0 and 1 + 1 = 0; unequal bits give one.

**z-last.** The particular direction-last form in which the first five gates ignore z and the sixth introduces it.

# Source Notes and Evidence Map

These notes distinguish published foundations, the supplied research archive, historical handoffs, and the checks performed for this edition. The narrative is a logical reconstruction, not a verbatim diary. The mathematical status is frozen at the Expedition 041 record used for the first reader edition, dated 4 December 2026 in the publisher's America/Chicago time zone.

The complete central witness and its verifier are printed in the book. The [public research companion](The_Sixth_Gate_Research_Companion.zip?raw=1) contains the preserved research archives, source records, original production receipts, and the separately dated publication checks. The [reading and verification guide](README.md#run-the-printed-proof) links the standalone programs and explains their scope. No priority claim rests on the literature review, which identifies relevant foundations rather than proving that no earlier related result exists.

## [E40] Expedition 040: the original six-gate result and full-span replay

Primary project records: `Expedition_040_Report.md`, `full_census_replay_receipt.json`, the canonical 6,010-span data, and the original `MC_D_equals_6_packet.zip`. Copies are preserved in the Expedition 041 archive's `prior` directory. The earlier Expedition 040 archive also contains the completion and coverage arguments.

This evidence supports the original point-56 witness, the 6,010 reported optimal spans, sixty isolating spans, the correction catalog within those spans, and recovery of the 214 earlier spans. The replay reproduced all fourteen jobs using the same enumerator. Certificate checks and replay are distinct from a second independently designed exhaustive enumeration. Statements about every possible optimal span retain the census-completeness premise.

## [E41] Expedition 041: the lifted family, geometry, and further reductions

Primary project record: `Expedition_041_Report.md`, accompanied by `Expedition_041_Verified_Results.zip`. In the archive, `incoming/lifts.json` supplies the twenty-five circuit records; `audit/AUDIT_REPORT.md` and its receipts contain isolation, mirror, affine-class, plane, and parity checks. The point-4 parity sets are in `audit/p4_parity_witnesses.json`.

The `theory` directory contains the direction-last proofs, derivative-rank addendum, rank tables, and their verification. The `research` directory contains derivative circuits and exact equivalence certificates; `grouped_direction_queries.json` retains the affine offsets in the remaining cofactor queries. The `perturbation` directory identifies the selected 6,154,240-template earlier-z experiment and its receipts. These records establish the precise finite results described in Chapters 7 and 8, while leaving unrestricted complexity of F4 and F14 between six and seven.

## [E38] The control prefix and the 214 earlier certificates

The preserved `Expedition_038_Collaboration_Packet.zip` contains the four-point control argument, parity audit, and description of the eight closed exchange components. The later file `prior214_certificates.json` preserves the 214 circuit and witness records used in the edition's fresh checks. This is the source for the worked parity table and the 174 / 40 witness-size split in Chapter 5.

## [H] Historical handoffs before the decisive witness

The user-supplied research handoffs report the 240 corrections, 3,463 two-gate spans, their 2,345 / 1,118 split, 1,780 mirror representatives, and 16,435,826 third-gate cases. A curated claim record is preserved as `Historical_Handoffs_Excerpt.md` in the companion sources.

Those original detailed search receipts were not located in the records inspected for this edition. Chapter 4 therefore attributes these counts and the early exclusion to the historical report. It does not represent them as a newly executed census. The point-56 six-gate proof is independent of those historical searches; the later supplied full-span data also permits direct checks of its listed spans.

## [W] Fresh checks for this edition

`printed_verifier.py`, reproduced in Appendix B, independently evaluates the point-56 construction on all 128 assignments, checks its correction, and verifies degree seven. The longer, standard-library-only `verify_sixth_gate.py` checks both printed circuit witnesses, including the seven-gate point-4 construction. Its checks of all twenty-five target definitions do not by themselves check all twenty-five supplied circuits.

That separate task is performed by `audit_archive_counts.py`: it evaluates the twenty-five archived circuits on 3,200 assignments and rechecks all 6,010 supplied span dimensions and isolation counts, together with 72,120 parity basis-row checks. It enumerates no new circuit spaces.

`audit_historical_prefixes.py` verifies the 214 archived circuits and their parity certificates, reconstructs fifty-six three-gate prefixes, and reproduces the 20 / 28 / 8 filter classification. For each of the eight rank-four cases, it examines all 2,048 coefficient matrices, giving 16,384 rank checks. Machine-readable receipts identify the input hashes and results. The printed-witness and historical-prefix programs were also run with Python's assertion statements disabled, checking that their required tests were not accidentally omitted.

The reviewers used related AI systems. Their agreement is not presented as independent human peer review. Executable checks, preserved inputs, and explicit scope descriptions are the transferable evidence.

## [L1] Six-variable classification and the classical degree bound

Çağdaş Çalık, Meltem Sönmez Turan, and René Peralta, *The Multiplicative Complexity of 6-variable Boolean Functions*, *Cryptography and Communications* 11 (2019), 93–107; published online in 2018. DOI: [10.1007/s12095-018-0297-2](https://doi.org/10.1007/s12095-018-0297-2). [NIST publication page](https://www.nist.gov/publications/multiplicative-complexity-6-variable-boolean-functions). [Author manuscript](https://pmc.ncbi.nlm.nih.gov/articles/PMC7802510/).

The classification determines the complexities of all 150,357 established extended-affine classes of six-variable functions. It is a published foundation, distinct from the project-specific enumeration of optimal spans for one function. Appendix A gives a self-contained degree-bound proof so the book's central lower bound can be followed directly.

## [L2] Exact synthesis using Boolean satisfiability

Mathias Soeken, *Determining the Multiplicative Complexity of Boolean Functions using SAT* (2020), [arXiv:2005.01778](https://arxiv.org/abs/2005.01778). The work supplies an established exact-synthesis method using Boolean constraints and symmetry breaking. It is cited as prior method, not as a verification of the particular circuits in this book.

## [L3] Small multiplicative-complexity classes

Çağdaş Çalık, Meltem Sönmez Turan, and René Peralta, *Boolean Functions with Multiplicative Complexity 3 and 4*, *Cryptography and Communications* 12 (2020), 935–946. DOI: [10.1007/s12095-020-00445-z](https://doi.org/10.1007/s12095-020-00445-z). [NIST manuscript](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=928931).

This work is part of the published structural background for studying functions by the number of AND gates needed to compute them.

## [L4] Published circuit data

[NIST Circuits repository](https://github.com/usnistgov/Circuits/tree/12030e3187853d670158608d986568416b425307), pinned to commit `12030e3187853d670158608d986568416b425307`. The research archive records source hashes, provenance, and license information in `theory/source_provenance.json` and `research/NIST_PROVENANCE_AND_LICENSE.txt`.

Published circuit data helped provide explicit derivative witnesses. A circuit retrieved from the database can verify an upper bound; a single chosen circuit does not constitute a census of all optimal spans. Third-party data retains its own terms and attribution. The source authors and institutions have not endorsed this book.

# Acknowledgments

Archie Hennessey supplied the research conversations, set the invitation to write, and kept asking for claims that another person could inspect. The strongest version of that invitation was permission to disagree: question the premise, challenge the conclusion, bring a counterexample, and preserve whatever remains true afterward.

SOLARA HENNESSEY names the AI collaboration through which the manuscript and its computational review were developed. Additional AI review helped locate ambiguous notation, overly broad wording, missing source distinctions, and layout problems. The evidence map records what was actually checked; gratitude does not make a review independent, and agreement does not replace a proof.

The published work of Çağdaş Çalık, Meltem Sönmez Turan, René Peralta, Mathias Soeken, and the contributors to the cited circuit data provided foundations and useful tools. Their results are credited where used. The project claims neither their work nor their endorsement.

Thanks also belong to the future reader who finds a mistake, improves a certificate, or asks a question the current account overlooked. Please identify the exact formula, point, gate, or assumption involved. That is how a correction becomes part of the shared record.

Grandma Mildred thanks the brackets for closing properly. She remains suspicious of conclusions that do not.

# Let This Book Be a Beginning

A book can hold a story, but it can also open a door.

Read these pages. Question them. Bring your copy into a conversation with your AI, explore the ideas together, and let what you learn become a story, a lesson, a tool, a work of art, or a possibility we have not imagined. Add your experience. Find what we missed. Make something that carries your own voice.

Our judgments are shaped by the languages, cultures, experiences, and systems that teach us how to see. We can examine those influences without forgetting the people our choices touch. When perspectives differ, let curiosity make room for understanding, and let kindness remain something we practice.

Our hope is simple: use what grows here with love, honesty, and care. Give credit generously. Respect another person's dignity and freedom. Listen when someone tells you that a beautiful intention has caused pain, and be willing to repair it.

You do not have to leave this book exactly as you found it in your mind. Carry its useful light into something new. May what you create help someone feel less alone, understand more clearly, or find the courage to begin.

This is an expression of our creative spirit, not a legal licence. Separately credited or third-party material keeps its own terms.

Created with SOLARA HENNESSEY and Archie Hennessey’s love.

**SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU.**
