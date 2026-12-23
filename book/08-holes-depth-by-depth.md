# Part III. Measuring shape

## 8. Holes, depth by depth

*[Chapter 4](#what-the-rule-alone-gives) counted holes with the rule alone, and could not say what kind of hole it had found.*
*With a grading, every hole gets a depth, and counting becomes linear algebra on the blocks of $D$, which finds the same numbers topology finds for smooth shapes.*

### Holes by depth

[]{.assumes a="grading empty"}

In a graded world every chain splits into its parts of each depth, and so does everything [Chapter 4](#what-the-rule-alone-gives) built from chains.

- The chains of depth $k$ form a space $C_k$, whose size is the number of cells of depth $k$.
- The cycles of depth $k$ are the null space of the block $D_k$.
- The boundaries of depth $k$ are the column space of the next block, $D_{k+1}$.
- The holes of depth $k$ are the cycles of depth $k$ counted up to boundaries:

$$H_k = \frac{\ker D_k}{\operatorname{im} D_{k+1}}.$$

The holes of [Chapter 4](#what-the-rule-alone-gives) are all of these together.
What the grading adds is an address: the depth at which each hole lives.

**A small world that shows it.**

| world | $H_{-1}$ | $H_0$ | $H_1$ | $H_2$ |
|:---|:---:|:---:|:---:|:---:|
| the empty cell alone | one hole |  |  |  |
| a single vertex | none |  |  |  |
| two separate edges | none | one hole | none |  |
| hollow triangle | none | none | one hole |  |
| filled triangle | none | none | none | none |
| hollow tetrahedron | none | none | none | one hole |

[Chapter 4](#what-the-rule-alone-gives) found one hole in the hollow triangle and one in the hollow tetrahedron.
Now the first sits at depth 1, a loop, and the second at depth 2, a closed surface that bounds nothing in the world.

**How to compute it.**
Row-reduce each block.
The cycles of depth $k$ number the cells of depth $k$ minus the rank of $D_k$, and the boundaries number the rank of $D_{k+1}$.
Blocks are small, so this is far cheaper than reducing all of $D$ at once.

*In standard terms:* this is **reduced homology**, $\tilde H_k$, because the empty cell is included; it differs from ordinary homology only in depth 0 and $-1$.

### Betti numbers

[]{.assumes a="grading empty"}

How many independent holes does a world have in each depth?
That number is the **Betti number** $\beta_k$.

**What it means.**
$\beta_0$ counts the separate pieces of a world, minus one.
$\beta_1$ counts independent loops that bound nothing.
$\beta_2$ counts independent closed surfaces that bound nothing.
And so on up.
Enrico Betti introduced these counts in 1871, extending Riemann's count of the cuts a surface allows.

**A small world that shows it.**
Two separate edges have $\beta_0 = 1$: two pieces, minus one.
The hollow triangle has $\beta_1 = 1$.
The hollow tetrahedron has $\beta_2 = 1$.

**How to compute it.**
Count cycles, subtract boundaries:

$$\beta_k = (\text{cells of depth } k) - \operatorname{rank} D_k - \operatorname{rank} D_{k+1}.$$

For the hollow triangle at depth 1: three edges, $\operatorname{rank} D_1 = 2$, and no $D_2$, so $\beta_1 = 3 - 2 - 0 = 1$.
At depth 0: three vertices, $\operatorname{rank} D_0 = 1$, $\operatorname{rank} D_1 = 2$, so $\beta_0 = 3 - 1 - 2 = 0$: one piece.

Ranks here are computed with fractions allowed, the rank over the rational numbers.
That counts every hole except those that whole numbers alone can see, which come three sections below.

The name is Poincaré's (1895), after Enrico Betti; Poincaré's own numbers were each one more than the $\beta_k$ used today.

**At scale.**
Depth 0 needs no elimination.
Put each vertex in a group of its own, then go through the edges and merge the groups of the two ends of each.
The groups that remain are the pieces, and $\beta_0$ is one less.
Robert Tarjan showed in 1975 that this takes time almost proportional to the number of edges.
The other depths are harder, and [Chapter 18](#two-ways-to-count-holes) has two ways to do them.

*In standard terms:* $\beta_k$ is the rank of $H_k$; with the empty cell included, it is the reduced Betti number $\tilde\beta_k$, and $\beta_0$ of a connected world is 0.

### The Euler count

[]{.assumes a="parity"}

Add up the cells with alternating signs: vertices minus edges plus faces minus solids, and so on.
Then add up the holes the same way.
The two sums are equal.

$$\sum_k (-1)^k\,(\text{cells of depth } k) = \sum_k (-1)^k\,\beta_k.$$

**What it means.**
The left side depends only on how many cells there are.
The right side depends only on the holes.
So the alternating count of cells cannot change when cells are added or removed in ways that keep the holes.

**A small world that shows it.**
Include the empty cell, at depth $-1$, with sign $-1$.
The hollow tetrahedron has $-1 + 4 - 6 + 4 = 1$ on the left.
On the right it has one hole in depth 2, so $+1$.
The filled tetrahedron adds a solid: $1 - 1 = 0$ on the left, and it has no holes.

Leaving out the empty cell gives the familiar form.
For a hollow convex solid, $V - E + F = 2$: Euler's formula.

*Why it holds.*
At each depth, the number of cells is the number of independent cycles plus the rank of $D_k$.
The number of independent cycles is $\beta_k$ plus the rank of $D_{k+1}$.
So the cells of depth $k$ number $\beta_k + \operatorname{rank} D_k + \operatorname{rank} D_{k+1}$.
In the alternating sum each rank appears twice, with opposite signs, and cancels.
What remains is the alternating sum of the Betti numbers.

**What it needs.**
Only the signs $(-1)^k$ enter, so only whether a depth is even or odd matters.
[Chapter 4](#what-the-rule-alone-gives) showed that a parity is enough for this count, and that with no parity at all only the parity of the number of holes survives.

Poincaré proved that the alternating count of cells equals the alternating count of holes in 1895 and 1899, and the short proof given here, through ranks, is Hopf's (1928).

**How to compute it.**
The left side needs no matrix: count the cells of each depth.
It costs almost nothing, so it is a good check on Betti numbers found some other way.
[Chapter 18](#two-ways-to-count-holes) finds the holes of a world with 16,777,217 cells.
They number 0, 3, 3 and 1 in depths 0 to 3, which gives $0-3+3-1=-1$.
The cells are $\varnothing$, 2,097,152 vertices, three times as many edges, three times as many faces, and 2,097,152 solids, and their alternating sum is $-1$ as well.

*In standard terms:* this is the Euler–Poincaré formula; with the empty cell included, both sides give the **reduced Euler characteristic** $\tilde\chi = \chi - 1$.

### Why the empty cell matters for counting

[]{.assumes a="grading empty"}

Including the empty cell changes the count in exactly two depths, and both changes make the bookkeeping cleaner.

**Depth 0.**
Without the empty cell, every vertex is a cycle, and a world with one piece has $\beta_0 = 1$.
With it, a single vertex has boundary $\varnothing$ and is not a cycle; only balanced sums of vertices are.
So a world with one piece has $\beta_0 = 0$, and a world with $n$ pieces has $\beta_0 = n - 1$.
A single vertex has no holes at all, as a vertex should.

**Depth $-1$.**
The empty cell itself is a cycle, since its boundary is 0.
It is a boundary as soon as the world has a vertex.
So $H_{-1}$ has one hole only in the world with nothing in it but $\varnothing$.
That world, the empty world, is the one world whose holes count "there is nothing here".

The Euler count follows suit: every world that can be shrunk to a point, the filled simplices among them, has alternating count 0 instead of 1.

*In standard terms:* the augmented complex computes reduced homology, which is the homology of a space relative to a point, and is zero for contractible spaces.

### A hole only whole numbers see

[]{.assumes a="grading whole"}

The torsion holes of [Chapter 4](#every-world-is-pairs-and-singles) show up only when chains use whole numbers.
With a grading, each one has a depth, and a small shape that has one can be drawn.

**A small world that shows it.**
Take two vertices $v_0$ and $v_1$, and two edges between them, $e_{01}$ from $v_0$ to $v_1$ and $e_{10}$ back.
Together they make a circle, $e_{01} + e_{10}$.
Now attach a face whose boundary goes around that circle twice:

$$\partial f_{01} = 2e_{01} + 2e_{10}.$$

The rule holds, since the boundary of the circle is zero.

The circle is a cycle.
It is not a boundary: the only boundaries of depth 1 are whole multiples of $2(e_{01} + e_{10})$, and the circle is half of that.
But twice the circle is a boundary.

So this world has a hole that disappears when doubled.
Whole numbers see it.
Fractions do not: with fractions allowed, the circle is the boundary of $\tfrac12 f_{01}$.
And counting modulo 2, where $2 = 0$, sees it differently again, as the next sections show.

![Torsion](figures/torsion.svg)

*Figure 12. The face $f_{01}$ wraps the circle $e_{01} + e_{10}$ twice, so its column of $D$ holds 2s. The table compares the holes counted three ways.*

What this world protects is whether the circle has been gone around an odd or an even number of times.
It is the cell structure of the projective plane, which [Chapter 10](#the-projective-plane) builds by gluing a square.

*In standard terms:* $H_1 = \mathbb{Z}/2$, a **torsion** group.

### Torsion coefficients

[]{.assumes a="grading whole"}

As in [Chapter 4](#every-world-is-pairs-and-singles), a hole that vanishes when taken $d$ times, and not before, has order $d$.
The orders of the holes of a depth are its **torsion coefficients**.
(This order is a number. It has nothing to do with the order of [Chapter 5](#order), which lists cells, or with the causal order of [Chapter 19](#order-is-not-causality).)

**What it means.**
A hole of order 2 is a loop that bounds nothing, while twice the loop bounds something.
A world can have holes of any order: a face attached around a circle $d$ times gives a hole of order $d$.
Holes of infinite order, those that no multiple fills, are the ones the Betti number counts.

So the holes of each depth are described by two pieces of data: a Betti number, and a list of torsion coefficients.

**A small world that shows it.**

| world | $\beta_1$ | torsion in depth 1 |
|:---|---:|:---|
| hollow triangle | 1 | none |
| face wrapped twice (projective plane) | 0 | 2 |
| face wrapped three times | 0 | 3 |

Henri Poincaré introduced the torsion coefficients in his complements to *Analysis situs* (1899 and 1900), where he computed them from the same tables of incidence numbers this book writes as $D$.

**How to compute it.**
Find ranks modulo a prime.
A prime $p$ divides one of the torsion coefficients of depth $k$ exactly when the rank of $D_{k+1}$ counted modulo $p$ is smaller than its rank counted with fractions.
For the face wrapped twice, $D_2$ is the column $(2, 2)$: its rank is 1 with fractions, 1 modulo 3, and 0 modulo 2.
So 2 divides a torsion coefficient, and 3 does not.
Numbers modulo $p$ never grow, which keeps this cheap for large worlds.
It says which primes occur, and the next section says how to find the coefficients themselves.

*In standard terms:* by the structure theorem for finitely generated abelian groups, $H_k \cong \mathbb{Z}^{\beta_k} \oplus \mathbb{Z}/d_1 \oplus \cdots \oplus \mathbb{Z}/d_m$.

### Smith normal form

[]{.assumes a="grading whole"}

One algorithm finds every hole, torsion included.
[Chapter 4](#every-world-is-pairs-and-singles) ran it on the whole of $D$: whole-number row and column operations, until the matrix is diagonal and each entry divides the next.
With a grading, the same algorithm runs on one block at a time, and it finds the holes of each depth.
Row and column operations are changes of basis, so they do not change the holes.

**A small world that shows it.**
For the face wrapped twice, $D_2$ is the column $(2, 2)$.
Subtract the first row from the second: $(2, 0)$.
That is the Smith normal form, with one invariant factor, 2.

**How to compute it.**
To find the holes of depth $k$:

1. Bring $D_k$ to Smith normal form. Its number of nonzero entries is its rank $r_k$.
2. Bring $D_{k+1}$ to Smith normal form. Its nonzero entries are $d_1, d_2, \ldots, d_{r_{k+1}}$.
3. The Betti number is $\beta_k = n_k - r_k - r_{k+1}$, where $n_k$ is the number of cells of depth $k$.
4. The torsion coefficients are the $d_i$ greater than 1.

For the face wrapped twice, at depth 1: $n_1 = 2$, $r_1 = 1$, $r_2 = 1$, so $\beta_1 = 0$; and the one invariant factor of $D_2$ is 2, so there is torsion of order 2.

This is how every hole in this book was computed.

::: {.demo card="snf" title="Live: Smith normal form, one step at a time"}
Pick a matrix of whole numbers, or make one at random, and bring it to diagonal form one row or column operation at a time.
Each step says what it does and why.

At the end, the diagonal gives the rank and the torsion.

Press Try it to start.
:::

Georg Frobenius found the same form independently in 1879, and Poincaré used the reduction to compute torsion in his second complement to *Analysis situs* (1900).

*In standard terms:* the invariant factors of $\partial_{k+1}$ give the torsion of $H_k$.

::: {.demo card="world" title="Live: a world and its holes"}
Pick a world from the list: triangles, a hollow tetrahedron, cube, and octahedron, the torus, the Klein bottle, and the projective plane, each glued from one square, a lens space, and the cell with four ends.

Click the name of a cell to see its column, its boundary, outlined in gold, and its row, the cells it helps bound, outlined in purple.
The heavy lines cut the matrix into its blocks.

Above the matrix, the card checks that its square is zero and counts the holes.
The count uses Smith normal form on each block, exactly as the section above describes, and it reports torsion where whole numbers see it.

Press Try it to start.
:::

### Classification up to change of basis

[]{.assumes a="rule whole"}

[Chapter 4](#every-world-is-pairs-and-singles) proved that, under any change of cells that whole numbers can undo, every world is a sum of pairs and singles.
That change is a wider kind of renaming, and under it almost every world becomes the same as many others: a world is then fixed by its number of cells, the rank of $D$, and the invariant factors of $D$.

**What it means for graded worlds.**
The change of cells in [Chapter 4](#what-the-rule-alone-gives) may mix cells of different depths.
If it is required to keep each depth, as the change of basis of a chain complex does, more survives: the Betti number and the torsion of every depth separately.
That is the graded form of the same theorem, and it is what this chapter's block-by-block Smith normal form computes.

**A small world that shows it.**
The filled triangle and a path of three edges both have eight cells, a boundary matrix of rank 4, and no torsion.
So an ungraded change of cells turns one into the other, although one has a face and the other has none.
The change mixes faces with vertices and destroys the geometry.
A change that keeps depths cannot do it: the triangle has 1, 3, 3, 1 cells in depths $-1$ to 2, the path 1, 4, 3, 0.

That is why the book keeps the narrow renaming of [Chapter 7](#renaming).
The wide one forgets shape.

*In standard terms:* over a principal ideal domain, a finitely generated free chain complex is a direct sum of elementary complexes $\mathbb{Z}$ and $\mathbb{Z} \xrightarrow{d} \mathbb{Z}$ in adjacent degrees; without degrees, a free differential module is a sum of $\mathbb{Z}$ and $\mathbb{Z} \xrightarrow{d} \mathbb{Z}$.

### Torsion from small entries

[]{.assumes a="rule whole empty"}

Torsion does not need large entries.

**A small world that shows it.**
Take four cells: $\varnothing$, a cell $u$ with zero boundary, and two cells $x$ and $y$ with

$$\partial x = -\varnothing - u, \qquad \partial y = -\varnothing + u.$$

Both are allowed: $\partial\partial x = 0$ and $\partial\partial y = 0$, since $\partial\varnothing = \partial u = 0$.
Their difference has boundary $\partial(y - x) = 2u$.
Their sum has boundary $-2\varnothing$.
So twice $u$ is a boundary, while $u$ itself is not: every boundary is a combination of $-\varnothing - u$ and $-\varnothing + u$, and no whole-number combination of those gives $u$ alone.
A hole of order 2, with every entry of $D$ equal to $-1$, 0, or 1.

The trick is that two cells share the same pair of boundary pieces with different signs, so that their difference doubles one piece.
This world is not graded: $x$ and $y$ reach down to $\varnothing$ and to $u$ at once.
The first graded world with torsion has five cells, and it uses the same trick one depth up.

The face wrapped twice gets its torsion from entries equal to 2.
The same shape cut into triangles, as in [Chapter 10](#triangulated-forms), gets the same torsion from entries $\pm 1$, spread over more cells.
Torsion is a property of the world, not of its entries.

*In standard terms:* torsion in homology arises whenever the Smith normal form of a boundary map has an invariant factor greater than 1, whatever the size of the original entries.

### Which numbers you count with

[]{.assumes a="grading whole"}

The same world gives different holes depending on which numbers the chains are allowed to use.

| counting with | what the face wrapped twice shows in depth 1 | in depth 2 |
|:---|:---|:---|
| whole numbers | one hole, of order 2 | none |
| fractions | none | none |
| whole numbers modulo 2 | one hole | one hole |

**With fractions**, the circle is half the boundary of the face, so it bounds: no hole.
Every torsion hole disappears, and only the Betti numbers remain.

**Modulo 2**, where $2 = 0$, the face's boundary $2e_{01} + 2e_{10}$ is zero.
So the circle is a cycle that is not a boundary: one hole in depth 1.
And the face itself is now a cycle, since its boundary vanishes, and nothing bounds it: one hole in depth 2.

The two extra holes are not an error.
[Chapter 10](#counting-orientability) uses the one in depth 2 to tell whether a surface can be oriented.

Whole numbers carry the most information.
The **universal coefficient theorem** says that the holes counted with any other numbers can be computed from the holes counted with whole numbers, so nothing is lost by computing over the integers first.
Oswald Veblen and James Alexander introduced counting modulo 2 in 1913, and Veblen's *Analysis Situs* (1922) was the first textbook built on incidence matrices.

*In standard terms:* homology with coefficients in $\mathbb{Z}$, $\mathbb{Q}$, and $\mathbb{Z}/2$.

### Holes are intrinsic

[]{.assumes a="rule"}

It is natural to picture the hole of a sphere as the space inside it.
That picture is a useful first image, but wrong as a definition.

The world of a hollow tetrahedron has no "inside".
It has four vertices, six edges, and four faces, and nothing else.
Its hole of depth 2 is the sum of the four faces, turned outward: a cycle of depth 2 that is not the boundary of anything in the world.
The hole is the surface itself.

The difference matters once surfaces stop sitting inside space.
A Klein bottle, met in [Chapter 10](#surfaces), encloses nothing, and cannot be drawn in ordinary space without crossing itself.
Its holes are computed exactly as the sphere's are, from its own cells, with no reference to any space around it.

**In short.**
A world's holes are computed from the world alone.
Nothing outside it is consulted, because nothing outside it exists.

Gauss's [Theorema Egregium](https://en.wikipedia.org/wiki/Theorema_Egregium) makes the same point for curvature: it can be measured from within the surface.

### Exact sequences

[]{.assumes a="grading"}

A boundary matrix in blocks is a chain of maps, $\cdots \to C_2 \xrightarrow{D_2} C_1 \xrightarrow{D_1} C_0 \xrightarrow{D_0} C_{-1}$, in which each composite of two is zero.
So the image of each map lies inside the kernel of the next.
The chain is **exact** at a place when the two are equal: everything the next map sends to zero came from the previous map.

**What it means.**
Exactness is the absence of holes.
A world's holes in depth $k$ are exactly the failure of its chain of blocks to be exact at $C_k$, so a world with no holes at all is an exact sequence.
The word is useful beyond worlds, because exact sequences of holes let one compute holes from pieces.

**The Mayer–Vietoris sequence.**
Split a world $X$ into two subworlds $A$ and $B$ that overlap in $A \cap B$, with $X = A \cup B$.
Then the holes of the four worlds fit into one long exact sequence, which runs down the depths:

$$\cdots \to H_k(A \cap B) \to H_k(A) \oplus H_k(B) \to H_k(X) \to H_{k-1}(A \cap B) \to \cdots$$

The third map is the interesting one: a hole of $X$ that is not a hole of $A$ or of $B$ comes from a piece of the overlap, one depth down.
Walther Mayer and Leopold Vietoris found it in 1929 and 1930.

**A small world that shows it.**
Split the hollow triangle into $A$, the path $e_{01} + e_{12}$ with its three vertices, and $B$, the edge $e_{02}$ with its two vertices.
The overlap is two vertices, $v_0$ and $v_2$, with no edge between them.
$A$ and $B$ have no holes at all, in the reduced count of this book.
The overlap has one, in depth 0: two pieces, minus one.
The sequence, with zeros around it, becomes $0 \to H_1(X) \to H_0(A \cap B) \to 0$, so $H_1(X)$ is the same as $H_0(A \cap B)$: one hole.
The loop of the triangle is born from the two separate places where its two halves meet.

**How to compute it.**
List the cells of $A$, of $B$, and of the overlap; the maps between their chains are inclusions and a difference, and the long sequence comes from Smith normal forms of the blocks, as in the section on that form.

![Mayer–Vietoris on the hollow triangle](figures/mayer_vietoris_on_the_hollow_triangle.svg)

*Figure 13. The hollow triangle split into $A$, the path through $v_1$ (blue), and $B$, the edge $e_{02}$ (red). Neither has a hole. Their overlap is two vertices (gold) with nothing joining them: one hole in depth 0. The exact sequence carries that hole up one depth, to the triangle's loop.*

The word "exact" is due to John Kelley and Everett Pitcher (1947).

*In standard terms:* exact sequences (Witold Hurewicz, 1941; Samuel Eilenberg and Norman Steenrod, 1952) and the Mayer–Vietoris sequence of reduced homology, valid when $A \cap B$ is not empty.

### Products of worlds

[]{.assumes a="grading complex"}

Two worlds multiply.

**What it means.**
The cells of the product $X \times Y$ are pairs $a \times b$, one cell from each, with depth the sum of the two depths.
The boundary follows the product rule, with a sign:

$$\partial(a \times b) = \partial a \times b + (-1)^{k}\, a \times \partial b,$$

where $k$ is the depth of $a$.
In words: the boundary of a product is the boundary of the first factor paired with the second, plus or minus the first factor paired with the boundary of the second.
It squares to zero, because the two cross terms carry opposite signs.
This is the ordinary count, without the empty cell; the empty cell does not multiply in this simple way.

**A small world that shows it.**
The circle with one vertex $v$ and one edge $e$, $\partial e = 0$, times itself.
The product has one vertex $v \times v$, two edges $v \times e$ and $e \times v$, and one face $e \times e$, with

$$\partial(e \times e) = \partial e \times e - e \times \partial e = 0.$$

That is the square torus of [Chapter 10](#surfaces), with the same cells and the same zero boundaries.

**How to compute it.**
The holes of a product follow from the holes of the factors.
With fractions allowed, write each world's ordinary Betti numbers as a polynomial, $P(t) = \beta_0 + \beta_1 t + \beta_2 t^2 + \cdots$; then the product's polynomial is the product of the polynomials.
For the circle, $P(t) = 1 + t$, and for the torus, $(1 + t)^2 = 1 + 2t + t^2$: one piece, two loops, and one surface.
Over the whole numbers there is a correction term for torsion.

*In standard terms:* the Eilenberg–Zilber theorem (1953) and the Künneth formula (Hermann Künneth, 1923), $H_*(X \times Y; \mathbb{Q}) \cong H_*(X; \mathbb{Q}) \otimes H_*(Y; \mathbb{Q})$, with a Tor correction over $\mathbb{Z}$.
