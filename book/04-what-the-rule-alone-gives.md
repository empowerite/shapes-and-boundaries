## 4. What the rule alone gives

*Holes, their count, torsion, values, maps, and homotopy all come from $D^2 = 0$; the harmonic split adds only the silent choice of sizes.*
*No depth, no order, and no picture are needed, and this chapter uses none.*

### What this chapter assumes

[]{.assumes a="rule"}

This chapter uses one thing throughout, a set of cells, numbered, and a square matrix $D$ of whole numbers with $D^2 = 0$, and two more where its sections say so: whole numbers, not fractions, for torsion and for the results that rest on it, and, in two sections, sizes, an inner product, for the harmonic split and the measure of how far a matrix is from the rule.

It does not give cells a depth or a dimension.
It does not ask that the world can be drawn.
The examples still call cells vertices and edges, because most of them come from shapes, but those names are only for the reader: nothing in this chapter reads them.

What is set aside here, and where it comes back:

- **Order**: the cells can be listed so that each comes after the cells in its boundary. [Chapter 5](#order-depth-and-grading).
- **A parity**: each cell is even or odd, and $D$ always joins an even cell to an odd one. The end of this chapter.
- **A grading**: each cell has a depth, and $D$ lowers depth by exactly one. [Chapter 5](#order-depth-and-grading).
- **A picture**: the world comes from gluing balls, as a shape does. Chapters [10](#surfaces) and [11](#duality).
- **Sizes**: a length, area, or volume for each cell. [Chapter 12](#what-a-metric-adds).

From here on, each section says under its title which of these it uses, and the ledger at the front of the book says what each one buys and where it is first needed.
The point of this chapter is how much comes before any of them.

*In standard terms:* a world here is a finite, based, free **differential module** over the integers: a free abelian group with a chosen basis and an endomorphism that squares to zero.
Henri Cartan and Samuel Eilenberg treated such modules in *Homological Algebra* (1956), and Saunders Mac Lane's *Homology* (1963) opens its chapter on complexes with them, as differential groups, before any grading.

### Chains

[]{.assumes a="rule"}

Chains are the sums of cells that [Chapter 3](#cells) introduced, such as $2e_{01} - e_{12}$ or $v_0 - v_1$.
A chain is the thing a boundary is made of, and the thing a boundary acts on.

Chains can be added and subtracted, and multiplied by whole numbers.
The zero chain is the sum with no cells in it.
Nothing stops a chain from mixing kinds of cell: $e_{01} + v_2$ is as good a chain as any other, since this chapter does not know which cells are edges.

In matrix terms, a chain is a column of whole numbers, one entry per cell.
Its boundary is $D$ times that column.

**A small world that shows it.**
The hollow triangle has seven cells: $\varnothing$, three vertices, and three edges, with no face.
The chain $a\,e_{01} + b\,e_{12} + c\,e_{02}$ has boundary

$$(-a - c)\,v_0 + (a - b)\,v_1 + (b + c)\,v_2,$$

and the chain $p\,v_0 + q\,v_1 + r\,v_2$ has boundary $(p + q + r)\,\varnothing$.
The boundary of a mixed chain is the sum of the two.

Chains can be read as flows, as in [Chapter 2](#a-first-look-at-where-it-shows-up), where the coefficient of an edge is how much flows along it.
They can also be read as shapes counted with multiplicity: $2e_{01}$ is the edge traversed twice.

*In standard terms:* the chains form the free abelian group $C$ on the cells; in a graded world it splits into the chain groups $C_k$ of [Chapter 8](#holes-depth-by-depth).

### Cycles

[]{.assumes a="rule"}

A **cycle** is a chain with no boundary.
In matrix terms, it is a column $z$ with $Dz = 0$.

**A small world that shows it.**
In the hollow triangle, put the two boundaries of the last section together.
A chain $a\,e_{01} + b\,e_{12} + c\,e_{02} + p\,v_0 + q\,v_1 + r\,v_2 + s\,\varnothing$ is a cycle when $b = a$, $c = -a$, and $p + q + r = 0$; the coefficient $s$ is free, since $\varnothing$ has boundary 0.
So the cycles are built from three kinds:

- multiples of the loop $e_{01} + e_{12} - e_{02}$;
- **balanced** sums of vertices, whose coefficients add to zero, such as $v_1 - v_0$;
- multiples of $\varnothing$.

Every closed walk around the triangle is the loop taken some number of times in one direction or the other.

**How to compute it.**
The cycles are the null space of $D$.
Row-reduce $D$; each column without a pivot gives one independent cycle.
Their number is the number of cells minus the rank of $D$.

*In standard terms:* the cycles form the group $Z = \ker \partial$.

### Boundaries

[]{.assumes a="rule"}

A **boundary** is a chain that is the boundary of something.
In matrix terms, it is a column of the form $Dc$ for some chain $c$.

Every boundary is a cycle, since $D(Dc) = D^2 c = 0$.
That is the identity, read once more.
The question that defines a hole is the converse: is every cycle a boundary?

**A small world that shows it.**
In the hollow triangle, $\varnothing$ is the boundary of $v_0$.
$v_1 - v_0$ is the boundary of $e_{01}$, and $v_2 - v_1$ is the boundary of $e_{12}$, and every balanced sum of the three vertices is a combination of these two.
The loop is a cycle, but no chain has it as its boundary: there is no face.
It is a cycle that is not a boundary.

In the filled triangle the loop is the boundary of the face, and every cycle is a boundary.

**How to compute it.**
The boundaries are the column space of $D$.
Their number of independent directions is the rank of $D$.

*In standard terms:* the boundaries form the group $B = \operatorname{im} \partial$, and $\partial^2 = 0$ says $B \subseteq Z$.

### Homologous chains

[]{.assumes a="rule"}

Two cycles are **homologous** when their difference is a boundary.

The picture: two loops on a surface are homologous when together they bound a piece of the surface, so one can be swept across that piece to the other.

**A small world that shows it.**
Fill the triangle with its face $f_{012}$.
Then the loop $\ell = e_{01} + e_{12} - e_{02}$ and the zero chain are homologous: their difference, $\ell$, is the boundary of the face.
The loop can be shrunk across the face to nothing.

In the hollow triangle they are not homologous, since there is no face.
The loop cannot be shrunk.

Two different paths from $v_0$ to $v_2$ give another example.
The direct path $e_{02}$ and the long way around, $e_{01} + e_{12}$, have the same boundary, $v_2 - v_0$.
[Chapter 3](#cells-and-the-boundary-matrix) called such chains **parallel**.
Their difference, $e_{01} + e_{12} - e_{02}$, is the loop, a cycle.
They are homologous exactly when the loop is a boundary: in the filled triangle yes, in the hollow one no.

So homologous is stronger than parallel.
Parallel chains differ by a cycle; homologous chains differ by a boundary.
The gap between the two is the holes.

**How to compute it.**
To ask whether $z$ and $z'$ are homologous, try to solve $Dy=z-z'$.
The unknown $y$ is the piece that is swept across.
In the filled triangle, with $z=\ell$ and $z'=0$, the solution is $y=f_{012}$.
With fractions allowed, a failure always has a witness: a value that is zero on every boundary and not zero on $z-z'$.
In the hollow triangle, the value 1 on $e_{01}$ and 0 on every other cell is one.
Over the whole numbers, Smith normal form decides, as [the pairs and singles below](#every-world-is-pairs-and-singles) show.

*In standard terms:* homology is the equivalence relation $z \sim z'$ when $z - z' \in B$.

### Homology

[]{.assumes a="rule"}

A **hole** is a cycle that is not a boundary, counted up to boundaries.
Two cycles that are homologous count as the same hole.

So a hole is not one particular loop.
It is the whole family of cycles that can be swept into one another.
In the hollow triangle, the loop, the loop taken twice, and the loop taken backward are three cycles, and they are all multiples of one hole.

The holes of a world form its **homology**:

$$H = \frac{\text{cycles}}{\text{boundaries}} = \frac{\ker D}{\operatorname{im} D}.$$

The fraction bar means "counted up to": two cycles are the same element of $H$ when they differ by a boundary.

**A small world that shows it.**

| world | cells | holes |
|:---|:---:|:---|
| the empty cell alone | 1 | one: $\varnothing$, which bounds nothing |
| a single vertex | 2 | none: $\varnothing$ is now the boundary of the vertex |
| two separate edges | 7 | one: a vertex of one edge minus a vertex of the other |
| hollow triangle | 7 | one: the loop |
| filled triangle | 8 | none |
| hollow tetrahedron | 15 | one: its surface |

Each entry was computed from $D$ alone.
The hollow triangle's hole is a loop and the hollow tetrahedron's is a closed surface, but nothing in this table says so.
The count does not know which kind of hole it has found.
Telling a loop from a surface is what a grading adds, in [Chapter 8](#holes-depth-by-depth).

Treating holes as a group, not only as numbers, is due to Emmy Noether, around 1925, with Leopold Vietoris (1927) and Heinz Hopf (1928), who wrote it down; before them, Poincaré and his successors counted holes by numbers alone.

**How to compute it.**
The next sections count holes.
To find them, reduce the columns.
List the cells so that each comes after its boundary, and take the columns from left to right.
While the lowest nonzero entry of a column is in the same row as the lowest entry of an earlier column, subtract the multiple of the earlier column that removes it.
A column that becomes zero has shown a cycle: the cell, plus everything that was subtracted.
A column that does not is a boundary, and it fills the cycle that belongs to the cell of its lowest entry.
The cycles that are never filled are the holes.
In the hollow triangle, $v_0$ fills $\varnothing$; the columns of $v_1$ and $v_2$ become zero, and show the cycles $v_1 - v_0$ and $v_2 - v_0$; $e_{01}$ fills the first and $e_{12}$ the second.
The column of $e_{02}$ becomes zero after both are subtracted, and shows the cycle $e_{02}-e_{12}-e_{01}$.
Nothing fills it.
It is the loop, and it is the hole.
Fractions may be needed along the way; persistent homology, in [Neighboring fields](#neighboring-fields), is this computation with a record of when each hole appears and when it is filled.

*In standard terms:* the homology of a differential module, $H(C) = \ker \partial / \operatorname{im} \partial$.
For a graded world it is the sum of the reduced homology groups $\tilde H_k$ over all $k$.

### Counting holes

[]{.assumes a="rule"}

With fractions allowed, the number of independent holes is

$$\text{holes} = N - 2\operatorname{rank} D,$$

where $N$ is the number of cells.

*Why.*
The cycles fill $N - \operatorname{rank} D$ independent directions and the boundaries fill $\operatorname{rank} D$, so the holes fill the difference.

**A small world that shows it.**

| world | cells $N$ | $\operatorname{rank} D$ | holes |
|:---|:---:|:---:|:---:|
| the empty cell alone | 1 | 0 | 1 |
| a single vertex | 2 | 1 | 0 |
| hollow triangle | 7 | 3 | 1 |
| filled triangle | 8 | 4 | 0 |
| hollow tetrahedron | 15 | 7 | 1 |

**What it means.**
$N$ and the number of holes always have the same parity, since they differ by twice a rank.
A world with an odd number of cells always has a hole.
That is as much of Euler's alternating count as the rule gives with nothing added; the section on parity below says what the rest needs.

**How to compute it.**
Row-reduce $D$ with fractions allowed, count the pivots, and subtract twice that from $N$.

*In standard terms:* over a field, $\dim H = \dim C - 2\operatorname{rank}\partial$; this is the ungraded shadow of the Euler–Poincaré formula.

### Every world is pairs and singles

[]{.assumes a="rule whole"}

Over the whole numbers, every world comes apart into pieces of two kinds, once its cells are replaced by a suitable new set of chains:

- a **single**: one chain with boundary 0 that is not a boundary, which is a hole;
- a **pair**: two chains $c$ and $b$ with $\partial c=d\,b$ for a whole number $d \geq 1$, and $\partial b=0$.

The change of cells must be one that whole numbers can undo: a matrix of whole numbers whose inverse is also a matrix of whole numbers.

A pair with $d = 1$ contributes nothing: $b$ is a cycle and also a boundary.
A pair with $d > 1$ leaves $b$ a cycle that is not a boundary, although $d\,b$ is.
That is a **torsion hole** of order $d$: a hole that fractions cannot see, since with fractions $b=\partial (c/d)$.
So the holes of any world are one free hole for each single, and one torsion hole of order $d$ for each pair with $d > 1$.

**The numbers $d$ are the invariant factors of $D$ itself.**
Whole-number row and column operations bring any matrix of whole numbers to a diagonal, whose entries can be chosen so that each divides the next.
That diagonal is the **Smith normal form**, found by Henry Smith in 1861, and its nonzero entries are the **invariant factors**.

*Why.*
If some multiple of a chain is a cycle, the chain is a cycle too, so the cycles can be completed to a new set of cells with chains $c_1, c_2, \ldots$ outside them.
$D$ carries those chains into the cycles, one to one.
Smith normal form of that part of $D$ chooses both sets so that $Dc_i=d_ib_i$.

**A small world that shows it.**
Take two cells $x$ and $y$ with $\partial x = \partial y = x - y$; the book calls them the **self-referent pair**.
Each lies in its own boundary, and [Chapter 5](#order-depth-and-grading) sets such worlds aside.
But replace the cells by $b=x-y$ and $c = x$.
Then $\partial c=x-y=b$ and $\partial b=0$: one pair with $d = 1$, and no holes.
In the new cells the matrix is $\begin{pmatrix*}[r] 0 & 1 \\ 0 & 0 \end{pmatrix*}$, a vertex over its empty cell, in miniature: $b$ has boundary zero, as $\varnothing$ does, and $\partial c=b$, as $\partial v = \varnothing$.
The self-reference was in the choice of cells, not in the world, and holes cannot see it.

**How to compute it.**
Bring the whole of $D$ to its Smith normal form, by whole-number row and column operations: swap two rows or two columns, add a whole multiple of one to another, change a sign.
The nonzero diagonal entries are the invariant factors $d_i$, one for each pair; the number of singles is $N - 2\operatorname{rank} D$.
[Chapter 8](#smith-normal-form) runs the same algorithm block by block, once there are blocks.

The square of two cells in the next section has invariant factors $1$, $1$, and $2$.
In cells, its singles and pairs are:

- one single, $v_1 - v_0$, a free hole;
- the pair $(v_0, \varnothing)$ with $d = 1$, and the pair $(x, \partial x)$ with $d = 1$;
- the pair $(y - x,\; v_0 - v_3)$ with $d = 2$, since $\partial(y - x) = 2(v_0 - v_3)$: a torsion hole of order 2.

These seven chains are a set of cells that whole numbers can undo: the matrix of their coefficients has determinant $\pm 1$.
The more obvious choice $v_1 - v_2$ in place of $v_1 - v_0$ is not: its determinant is $\pm 2$, and with it the count would come out wrong.

::: {.demo card="ungraded" title="Live: holes with no depth"}
Pick a matrix from the list: worlds from shapes, worlds that no shape gives, a pair that lies in its own boundary, and two matrices that break the rule.

Click an entry to raise it by one, or shift-click to lower it.
The card squares the matrix after every change, and when the rule holds it counts the holes with no depth at all: the rank, the invariant factors, the pairs and singles, and whether the cells can be split into even and odd.

When the rule fails, it says by how much.

Press Try it to start.
:::

*In standard terms:* the structure theorem for finitely generated modules over a principal ideal domain, applied to the boundary map on a complement of its kernel, which H. J. S. Smith's normal form (1861) computes.
Over a field it is the Jordan form of a square-zero matrix, with every block of size 1 or 2, after Camille Jordan (1870).

### Cells with many ends

[]{.assumes a="rule whole empty"}

The rule counts ends with signs, and nothing more.
[Chapter 3](#cells-and-the-boundary-matrix) met a cell with four ends; here are two more worlds of that kind, worked to the end.

**A star.**
Four vertices, and one cell $x$ with

$$\partial x = v_1 + v_2 + v_3 - 3v_0.$$

Its boundary's boundary is $(1 + 1 + 1 - 3)\,\varnothing = 0$, so the rule allows it.
It has six cells and $\operatorname{rank} D = 2$, so it has $6 - 4 = 2$ holes.
Compare the star of three ordinary edges from $v_0$ to $v_1$, $v_2$, and $v_3$: the sum of the three edges has the same boundary as $x$, but that world has eight cells, rank 4, and no holes.
One cell with four ends joins the vertices less than three edges do.

**A square of two cells.**
Four vertices, and two cells

$$\partial x = v_1 + v_2 - 2v_0, \qquad \partial y = v_1 + v_2 - 2v_3.$$

Each column adds to zero, so the rule holds.
It has seven cells and $\operatorname{rank} D = 3$, so it has $7 - 6 = 1$ hole that fractions see.
It also has a hole that only whole numbers see.
The chain $z = v_1 + v_2 - v_0 - v_3$ is balanced, so it is a cycle, and $2z = \partial(x + y)$ is a boundary.
But $z$ itself is not: the coefficient of $v_0$ in $\partial(\alpha x + \beta y)$ is $-2\alpha$, which is never $-1$.
So the holes are one free hole and one of order 2.
The same four vertices joined instead by four ordinary edges, $v_0$ to $v_1$ and to $v_2$, and $v_3$ to $v_1$ and to $v_2$, make a ring with one loop and no torsion.

Such columns are the reactions of [Chapter 2](#a-first-look-at-where-it-shows-up): $\partial x = v_1 + v_2 - 2v_0$ is the reaction $2A \to B + C$, and a matrix of such columns is a stoichiometric matrix.
Signed incidence matrices of this kind are also studied as **oriented hypergraphs**, in the work of Nathan Reff and Lucas Rusnak (2012).

Neither world, in these cells, comes from gluing balls, as [Chapter 10](#surfaces)'s surfaces do.
Both are worlds all the same, and every result of this chapter holds for them.

The two differ in a way the cells hide.
The star becomes an ordinary world after a change of cells that whole numbers can undo: replace $v_1$ by $w = v_1 + v_2 + v_3 - 2v_0$, whose boundary is $\varnothing$, so that $w$ is a vertex.
Then $\partial x = w - v_0$, an ordinary edge, and the star is four points with one edge between two of them, which has exactly its two holes.
The square of two cells cannot be made ordinary by any such change.
Its torsion hole sits among the cells that $\varnothing$ bounds, the vertices; but in every space the holes of depth 0 just count the pieces, and have no torsion.
So no change of cells turns it into a space: it is this book's one genuinely non-geometric small world.

*In standard terms:* based differential modules that are not the cellular chain complex of any CW complex.

### Values and the transpose

[]{.assumes a="rule whole"}

A **value** puts a whole number on each cell.
Values and chains are paired: $\langle \varphi, c \rangle = \sum_\sigma \varphi(\sigma)\, c_\sigma$.
The transpose $D^{\top}$ acts on values, and the pairing turns one into the other:

$$\langle D^{\top}\varphi, c \rangle = \langle \varphi, D c \rangle.$$

That is Stokes' theorem, with no depth anywhere in it.
[Chapter 9](#values-on-cells) works it out at length.

Since $(D^{\top})^2 = (D^2)^{\top} = 0$, values have cycles, boundaries, and holes of their own.
There are as many as the chains have, since $D^{\top}$ and $D$ have the same rank.

They also have the same torsion.
In [pairs and singles](#every-world-is-pairs-and-singles), the transpose of a pair $\begin{pmatrix*}[r] 0 & d \\ 0 & 0 \end{pmatrix*}$ is $\begin{pmatrix*}[r] 0 & 0 \\ d & 0 \end{pmatrix*}$: the same pair, read the other way.

**A small world that shows it.**
The square of two cells has, on values as on chains, one free hole and one of order 2.

**How to compute it.**
Transpose $D$ and count its holes as for $D$: the rank is the same, so the free count is the same, and Smith normal form gives the same invariant factors.

[Chapter 9](#values-on-cells) shows that in a graded world the torsion of values sits one depth higher than the torsion of chains.
That shift is bookkeeping that the grading introduces; with no depth, there is nothing to shift.

*In standard terms:* the cohomology of the dual differential module $\operatorname{Hom}(C, \mathbb{Z})$; for a finite free module it has the same free rank and the same torsion as $H(C)$, and the degree shift of the universal coefficient theorem appears only with a grading.

### The harmonic split

[]{.assumes a="rule sizes"}

Let $D$ and $D^{\top}$ act on the same columns.
That is a choice: it treats every cell as having size 1, the silent choice that [Chapter 12](#what-a-metric-adds) brings into the open.
With it, build

$$\Delta = DD^{\top} + D^{\top}D, \qquad K = DD^{\top} - D^{\top}D.$$

Every column splits, in exactly one way, into three parts: a boundary, a **coboundary** (a column of the form $D^{\top}y$), and a **zero mode** of $\Delta$, a column that $\Delta$ sends to zero.
A column that $\Delta$ only multiplies by a number $\lambda$ is a **mode**, and $\lambda$ is its **eigenvalue**; a zero mode is a mode with eigenvalue 0.
The zero modes are the holes, counted with fractions: one for each free hole.
$K$ tells the other two parts apart.
On a boundary, $K = +\Delta$; on a coboundary, $K = -\Delta$; on a zero mode, $K = 0$.
No depth is used anywhere.

*Why.*
A boundary and a coboundary are always perpendicular, since $\langle Dx, D^{\top}y \rangle = \langle D^2 x, y \rangle = 0$.
What is perpendicular to both is a column $h$ with $Dh = 0$ and $D^{\top}h = 0$, which is exactly a zero mode of $\Delta$.
On a boundary $Dx$, the term $D^{\top}D$ gives $D^{\top}D^2x = 0$, so only $DD^{\top}$ acts; on a coboundary, only $D^{\top}D$ acts.

**A small world that shows it.**
An edge with its two ends has four cells: $\varnothing$, $v_0$, $v_1$, and $e_{01}$.
Its $\Delta$ is 2 times the identity.
$K$ is $+2$ on the boundaries $\varnothing$ and $v_1 - v_0$, and $-2$ on the coboundaries $v_0 + v_1$ and $e_{01}$.
There is no zero mode, and no hole.

In the hollow triangle, $\Delta$ has the eigenvalue 0 once and 3 six times, and $K$ has $-3$ three times, 0 once, and $+3$ three times.
The single zero mode is the loop $e_{01} + e_{12} - e_{02}$.

**How to compute it.**
Project by least squares.
In the hollow triangle, take the value $(1, 0, 0)$ on $e_{01}$, $e_{12}$, $e_{02}$.
Its zero-mode part is its projection on the loop $(1, 1, -1)$, which is $\tfrac13(1, 1, -1)$.
What is left, $(\tfrac23, -\tfrac13, \tfrac13)$, sums to zero around the loop, so it is a coboundary: the differences of a potential on the vertices.
Here no column is a boundary, since there are no faces; [Ranking](#ranking) in Chapter 18 is the same computation on more cells, and [the circuit as Hodge theory](#the-circuit-as-hodge-theory) is the same split with sizes.

*In standard terms:* the Hodge decomposition, $C = \operatorname{im}\partial \oplus \operatorname{im}\partial^{*} \oplus \ker\Delta$, which Beno Eckmann proved for combinatorial complexes in 1944; it needs an inner product but no grading.
[Chapter 12](#what-a-metric-adds) returns to it with sizes on the cells, and to the pairing of modes that Edward Witten used in supersymmetric quantum mechanics (1982).

### How far a matrix is from the rule

[]{.assumes a="sizes"}

A square matrix that breaks the rule is not a world, and nothing in this chapter applies to it.
It still says where the rule breaks: a nonzero entry $(i, j)$ of $D^2$ says that the boundary of cell $j$ does not close, and that cell $i$ is left over.
A cell whose boundary is a single vertex leaves $\varnothing$ uncanceled, a source with nothing to balance it.

How badly a matrix breaks the rule can be measured by one number.

For every square matrix $D$, with $\Delta$ and $K$ built as in the harmonic split,

$$\operatorname{tr}\Delta^2 - \operatorname{tr}K^2 = 4\,\lVert D^2 \rVert^2,$$

where $\lVert D^2 \rVert^2$ is the sum of the squares of the entries of $D^2$.

*Why.*
Expanding, $\Delta^2 - K^2 = 2\,DD^{\top}D^{\top}D + 2\,D^{\top}DDD^{\top}$, and moving factors around the trace turns each term into $\operatorname{tr}\bigl((D^2)^{\top}D^2\bigr)$.
It is an elementary identity of the Frobenius norm, $\operatorname{tr}(DD^{\top}D^{\top}D) = \lVert D^2\rVert^2$, which any linear-algebra text has; this book draws nothing from it beyond what it says.

**What it means.**
The rule holds exactly when $DD^{\top}$ and $D^{\top}D$ annihilate each other, which is the harmonic split seen from the other side.

**A small world that shows it.**
A single cell that is its own boundary, $D = (1)$, has $D^2 = 1$, $\operatorname{tr}\Delta^2 = 4$, and $\operatorname{tr}K^2 = 0$.
The square of two cells, with $\partial x$ changed to $v_1 + v_2 - v_0$, has one end left over: $\lVert D^2 \rVert^2 = 1$, $\operatorname{tr}\Delta^2 = 140$, and $\operatorname{tr}K^2 = 136$.

Like the harmonic split, the measure treats every cell as having size 1.
Changing $D$ slightly changes $\lVert D^2 \rVert^2$ at the rate $2(D^{\top}D^2 + D^2 D^{\top})$, so the transpose appears as soon as one asks how to remove what is left over.

**How to compute it.**
The entries of $D^2$ are not needed.
Give each cell $+1$ or $-1$ at random, write the signs as a column $x$, compute $D(Dx)$, and add up the squares of its entries.
Averaged over every choice of signs, the sum is exactly $\lVert D^2 \rVert^2$.
One choice costs two passes over the cells, and the average of a few choices is close.
Michael Hutchinson introduced random signs for sums of this kind in 1989.
For the broken square of two cells above, every choice of signs gives 1.

**What algebra knows about the square-zero matrices.**
Over a field, the square matrices of size $n$ with $D^2 = 0$ form an algebraic variety.
A change of basis, $D \to PDP^{-1}$, keeps it, and its orbits are fixed by the rank alone, from 0 up to $n/2$; each orbit's closure contains the orbits of smaller rank.
That is the square-zero case of the closure order on nilpotent matrices, proved by Murray Gerstenhaber (1959–61) and Wim Hesselink (1976).
The graded version, a sequence of matrices whose consecutive products vanish, is the **variety of complexes**, studied by David Buchsbaum and David Eisenbud and by George Kempf in 1975, and by Corrado De Concini and Elisabetta Strickland in 1981.

*In standard terms:* $\lVert D^2 \rVert_F^2 = \operatorname{tr}(DD^{\top}D^{\top}D)$, the squared Frobenius norm.
When $D^2$ is multiplication by a fixed element, algebra calls the object a curved complex, as in the matrix factorizations of David Eisenbud (1980); a general $D^2$ is not of that form.

### Maps and homotopy

[]{.assumes a="rule whole"}

A **map** from one world to another is a matrix $\Phi$ of whole numbers, one column for each cell of the first and one row for each cell of the second, with

$$D'\Phi = \Phi D.$$

Taking the boundary and then mapping gives the same as mapping and then taking the boundary.
So a map sends cycles to cycles and boundaries to boundaries, and holes to holes.

Two maps $\Phi$ and $\Psi$ are **homotopic** when some matrix $H$ satisfies

$$D'H + HD = \Phi - \Psi.$$

Homotopic maps do the same thing to every hole: for a cycle $z$, $\Phi z - \Psi z = D'(Hz)$, a boundary.

**A small world that shows it.**
In the edge with its two ends, let $H$ send $\varnothing$ to $v_0$ and $v_1$ to $e_{01}$, and every other cell to 0.
Then $DH + HD$ is the identity, cell by cell:

- on $\varnothing$: $\partial v_0 + 0 = \varnothing$;
- on $v_0$: $0 + H\varnothing = v_0$;
- on $v_1$: $\partial e_{01} + H\varnothing = (v_1 - v_0) + v_0 = v_1$;
- on $e_{01}$: $0 + H(v_1 - v_0) = e_{01}$.

So the identity is homotopic to the zero matrix, and every cycle is a boundary.

**What it means.**
Over the whole numbers, a world has no holes at all, free or torsion, exactly when its identity is homotopic to zero.
In pairs and singles: no holes means every piece is a pair with $d = 1$, and for a pair, $H$ sending $b$ to $c$ does the job.

**How to compute it.**
To test whether two maps are homotopic, solve $D'H + HD = \Phi - \Psi$ for the entries of $H$: it is a system of linear equations with whole-number unknowns, and Smith normal form decides whether it has a whole-number solution.
To test whether a world is **contractible**, its identity homotopic to zero, count its holes, torsion included: it is contractible exactly when there are none.

[Chapter 6](#building-worlds) adds what depth and the empty cell ask of a map, and works the filled triangle.

*In standard terms:* chain maps and chain homotopies of differential modules; a finite free differential module over the integers is contractible exactly when it is acyclic.

### The cone of a map

[]{.assumes a="rule"}

A map $\Phi$ from a world $A$ to a world $B$ builds a third world, its **cone**.
Its cells are the cells of $B$ and the cells of $A$ together, and its matrix is

$$C = \begin{pmatrix*}[r] D_B & \Phi \\ 0 & -D_A \end{pmatrix*}.$$

*Why it is a world.*
Squaring gives $D_B^2$ and $D_A^2$ on the diagonal, which are zero, and $D_B\Phi - \Phi D_A$ in the corner, which is zero exactly because $\Phi$ is a map.

**What it means.**
The holes of the cone measure what $\Phi$ fails to do.
$\Phi$ gives a one-to-one match of the holes of $A$ with the holes of $B$ exactly when the cone has no holes.
Around the triangle

$$\text{holes of } A \;\to\; \text{holes of } B \;\to\; \text{holes of the cone} \;\to\; \text{holes of } A,$$

what each arrow sends to zero is exactly what the arrow before it hits.

**A small world that shows it.**
The cone of the identity of the hollow triangle has 14 cells and rank 7, so it has $14 - 14 = 0$ holes, as it should.

Two maps of the circle show what the cone measures.
Take the circle with cells $\varnothing$, $v_0$, and $e_{00}$, where $\partial v_0 = \varnothing$ and $\partial e_{00} = 0$; its one hole is the loop $e_{00}$.

- The map that wraps the circle twice around itself, $\Phi e_{00} = 2e_{00}$ and $\Phi$ the identity on $\varnothing$ and $v_0$. Its cone has six cells and one torsion hole of order 2: the loop is hit only twice over. Those are the holes of the projective plane of [Chapter 10](#the-projective-plane), which is built the same way, by gluing a disc twice around a loop.
- The reflection, $\Phi e_{00} = -e_{00}$. Its cone has no holes at all, because $-1$ matches the one hole with itself one to one; yet the reflection is not homotopic to the identity. The cone sees what a map does to holes, and not more.

**How to compute it.**
Write the block matrix $C$, check that it squares to zero, and count its holes as in [Counting holes](#counting-holes), with Smith normal form for torsion.

With a grading, the triangle unrolls into the long exact sequence of [Chapter 8](#holes-depth-by-depth), one depth at a time.

That the cone is a world has been checked by machine: `coneOf_rule` in [Chapter 20](#the-machine-checked-core).

*In standard terms:* the mapping cone and its exact triangle; Dieter Puppe found the sequence for spaces in 1958, and Jean-Louis Verdier made exact triangles the basis of triangulated categories in his thesis of 1967.

### What needs a parity

[]{.assumes a="rule parity"}

Two things cannot be had from the rule alone.

**Products.**
Two worlds should have a product, whose cells are pairs of cells, one from each, with the boundary taken in each factor in turn.
The obvious matrix is $D \otimes 1 + 1 \otimes D$.
Its square is $D^2 \otimes 1 + 2\,D \otimes D + 1 \otimes D^2 = 2\,D \otimes D$, which is not zero.
For the edge with its two ends, times itself, 16 entries of the square are $\pm 2$.

There are two ways out.
Count modulo 2, where $2 = 0$, and the product is a world, but signs and orientation are lost.
Or give each cell a **parity**, even or odd, so that every nonzero entry of $D$ joins an even cell to an odd one.
Then the sign $\sigma$, $+1$ on even cells and $-1$ on odd ones, satisfies $\sigma D = -D\sigma$, and $D \otimes 1 + \sigma \otimes D$ squares to zero.
That sign is the $(-1)^k$ that [Chapter 8](#holes-depth-by-depth)'s products carry.
With $\varnothing$ among the cells of both factors, this signed product is the **join** of the two worlds, shifted by one, in John Milnor's sense (1956): the edge with its two ends, times itself, gives 16 cells with no holes, the filled tetrahedron with its empty cell.
[Chapter 8](#products-of-worlds)'s product of spaces is the other choice, which leaves the empty cell out of the factors.

**The Euler count.**
With a parity, the even cells minus the odd cells equals the even free holes minus the odd free holes, the holes counted with fractions; torsion holes do not enter.
Without one, only the parity of the count survives, as the section on counting holes showed.
And the count depends on the parity chosen: a single, by itself, may be called even or odd, so the Euler count is not an invariant of an ungraded world, only of a world with its parity.

The same count works for maps.
For a map $\Phi$ of a world to itself that respects the parity, the even trace minus the odd trace of $\Phi$ on the cells equals the same alternating trace on the free holes.
That is the **Hopf trace formula** (Heinz Hopf, 1929), and for spaces it gives the **Lefschetz number** of Solomon Lefschetz (1926): if it is not zero, every continuous map in its class has a fixed point.

**A small world that shows it.**
In the star, make $\varnothing$ odd, the vertices even, and $x$ odd.
Even minus odd is $4 - 2 = 2$, and the star's two holes are both even.
In the hollow triangle, with $\varnothing$ and the edges odd, it is $3 - 4 = -1$, and the one hole, the loop, is odd.

**Which worlds have one.**
A parity exists exactly when the cells, joined wherever $D$ has a nonzero entry, contain no closed path of odd length and no cell joined to itself.
The [self-referent pair](#every-world-is-pairs-and-singles) has none, since $x$ lies in its own boundary.
[Chapter 5](#order-depth-and-grading)'s mixed cell, whose boundary is the triangle's loop plus $v_0 - v_1$, has none either: it would have to be opposite to the edges and to the vertices, which are opposite to each other.
Parity, like order, is about the cells as they are listed: after its change of cells, the self-referent pair has one.

**How to compute it.**
Color one cell even.
Color every cell joined to it odd, every new neighbor of those even, and so on until nothing is left to color; if some cells were not reached, start again from one of them.
If a cell is ever asked to be both colors, there is no parity, and the steps that led to it are a closed path of odd length.
Each entry of $D$ is looked at once from each end.

A parity tells even from odd.
A grading tells every depth apart; [Chapter 5](#two-assumptions-and-what-they-cost) adds it, and says what it buys and what it costs.
Apart from the two results of this section, everything in this chapter holds for every world, graded or not.

*In standard terms:* a grading by $\mathbb{Z}/2$, as in a super vector space; the Euler characteristic is the supertrace of the identity, and the sign in the product is the Koszul sign rule.
