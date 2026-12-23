## 11. Duality

*Turn a closed surface inside out: faces become vertices, vertices become faces, and every edge crosses its dual edge.*
*The matrix of the new world is the transpose of the old one, read backward.*

### The Platonic duals

[]{.assumes a="complex"}

Put a vertex at the center of each face of a cube.
Join two of these vertices whenever their faces share an edge.
The new vertices and edges outline an **octahedron**: 6 vertices, one per face of the cube, and 12 edges, one per edge of the cube.
Each of the octahedron's 8 triangles sits over one corner of the cube.

The same construction on an octahedron gives back a cube.
On a dodecahedron it gives an icosahedron, and back.
On a tetrahedron it gives another tetrahedron.

The table in [Chapter 6](#the-platonic-solids-built) already shows the pairs.
The cube has 8 vertices and 6 faces, and the octahedron 6 and 8; the dodecahedron has 20 and 12, and the icosahedron 12 and 20; the tetrahedron has 4 and 4, and is its own dual.
Vertices and faces trade places; edges stay edges.
Euler's count is unchanged, since $V - E + F = F - E + V$.

*In standard terms:* the dual polyhedron, or polar polytope.

### The dual world

[]{.assumes a="grading"}

The construction works for any closed surface built from faces, not only the Platonic solids.

For each cell of the surface, the **dual world** has one cell of the complementary dimension.

| cell of the surface | its dual cell |
|:---|:---|
| a face | a vertex at its center |
| an edge | an edge crossing it, joining the centers of its two faces |
| a vertex | a face around it, bounded by the dual edges of the edges at that vertex |

In a solid of dimension $n$, a cell of depth $k$ has a dual cell of depth $n - k$.
For surfaces, $n = 2$.

The algebra needs no surface.
In any graded world, the transposed blocks taken in reverse order still square to zero, since the transpose of a product of two blocks is the product of their transposes in the other order, and that product is zero.
So the transpose, read backward, is a world of its own.
What needs a surface is reading that world as cells on the same shape.
Each edge must lie on exactly two faces, so that its dual edge has two ends.
The faces around each vertex must form one disc, so that the dual face is a polygon.
[Chapter 10](#surfaces)'s conditions are what that geometric reading requires.

**How to compute it.**
In each block, turn rows into columns, and take the blocks in reverse order.
There is no arithmetic.
A program that keeps both the columns of $D$ and its rows as lists already holds the dual: it reads the other set of lists.

*In standard terms:* the dual chain complex, for any complex; the **dual cell complex**, for a closed manifold.

### Its blocks are transposes in reverse

[]{.assumes a="manifold"}

This theorem gives the transpose its geometric meaning.

**The blocks of the dual world are the transposes of the original blocks, in reverse order.**

For a closed orientable surface, with the faces oriented coherently and one solid cell $s$ added whose boundary is the sum of all faces:

| block of the dual | equals |
|:---|:---|
| $D_0^{*}$, dual vertices to $\varnothing$ | $D_3^{\top}$, the solid's column transposed |
| $D_1^{*}$, dual edges to dual vertices | $D_2^{\top}$ |
| $D_2^{*}$, dual faces to dual edges | $D_1^{\top}$ |
| $D_3^{*}$, the dual solid | $D_0^{\top}$ |

In general, for a closed oriented manifold of dimension $n$, built as a world ([Chapter 10](#surfaces) says what a manifold is):

$$D_k^{*} = D_{n+1-k}^{\top}.$$

*Why.*
The column of an edge in $D_1$ lists its two ends.
The row of an edge in $D_2$ lists its two faces, with opposite signs because the faces are coherently oriented.
In the dual, that row becomes the column of the dual edge, and its two entries are the dual edge's two ends.
So the dual edge's boundary is the row of $D_2$, which is a column of $D_2^{\top}$.
The same reasoning applies one depth up and one depth down.

The rule $D^2 = 0$ for the dual follows at once: $D_k^{*} D_{k+1}^{*} = D_{n+1-k}^{\top} D_{n-k}^{\top} = (D_{n-k} D_{n+1-k})^{\top} = 0$.

*In standard terms:* the chain complex of the dual cell structure is isomorphic to the cochain complex of the original, with degrees reversed.

### Worked: the cube and the octahedron

[]{.assumes a="manifold"}

Take the cube with its eight corners, twelve edges, and six faces, each face turned outward.
Its block $D_2$ is $12 \times 6$: one row per edge, one column per face.
Its transpose is $6 \times 12$, and it is the octahedron's $D_1$: one row per octahedron vertex, one column per octahedron edge.

$$D_1^{\text{oct}} = (D_2^{\text{cube}})^{\top} = \begin{pmatrix*}[r]
1 & -1 & 0 & 1 & 0 & -1 & 0 & 0 & 0 & 0 & 0 & 0 \\
0 & 0 & 0 & 0 & 0 & 0 & 0 & 0 & -1 & 1 & -1 & 1 \\
-1 & 0 & 1 & 0 & -1 & 0 & 0 & 0 & 1 & 0 & 0 & 0 \\
0 & 0 & 0 & 0 & 0 & 1 & -1 & 1 & 0 & 0 & 0 & -1 \\
0 & 1 & -1 & 0 & 0 & 0 & 1 & 0 & 0 & -1 & 0 & 0 \\
0 & 0 & 0 & -1 & 1 & 0 & 0 & -1 & 0 & 0 & 1 & 0
\end{pmatrix*}$$

Read down any column: one $+1$ and one $-1$.
Each cube edge, transposed, is an octahedron edge with two ends.
Read across any row: four nonzero entries, the four edges of one square face of the cube, which are the four edges at one corner of the octahedron.

**How to compute it.**
Build the cube's blocks with coherent outward faces.
Transpose and reverse: $D_0^{\text{oct}} = (D_3^{\text{cube}})^{\top}$, $D_1^{\text{oct}} = (D_2^{\text{cube}})^{\top}$, $D_2^{\text{oct}} = (D_1^{\text{cube}})^{\top}$, $D_3^{\text{oct}} = (D_0^{\text{cube}})^{\top}$.
A computer checks that every product of consecutive blocks is zero, that every column of $D_1^{\text{oct}}$ has two ends, that every face of the octahedron has three edges, and that the octahedron's holes are those of a sphere.

In the continuum, the [Hodge star](#the-hodge-star-discrete) turns $k$-forms into $(n-k)$-forms; on a world it moves values from cells to their dual cells, as [Chapter 12](#what-a-metric-adds) shows.

### Poincaré duality of holes

[]{.assumes a="manifold"}

Duality is cleanest in the ordinary count, without the empty cell and without the added solid.
Use only the blocks between vertices and the top cells.
For a closed oriented surface these are $D_1$ and $D_2$, and the dual world's blocks are $D_1^{*} = D_2^{\top}$ and $D_2^{*} = D_1^{\top}$.

So the dual world's holes are the original's cohomology, read in reverse: the holes of the dual in depth $k$ are the cohomology of the original in depth $n - k$.
And a surface and its dual are the same surface: both have a common subdivision, the barycentric subdivision of the original, so by [invariance under subdivision](#invariance-under-subdivision) they have the same holes.
With fractions allowed, cohomology and holes have the same counts, and together:

$$\beta_k = \beta_{n-k} \qquad \text{(ordinary Betti numbers)}.$$

**What it means.**
On a closed oriented manifold of dimension $n$, the holes in depth $k$ and in depth $n - k$ come in equal numbers, counted the ordinary way: $\beta_0$ is the number of pieces.

The reduced count of this book, with the empty cell, changes only depth 0: there it is one less.
So in the reduced count the equality holds for every depth strictly between 0 and $n$, and fails at the two ends.
For a connected closed oriented manifold, the reduced count has $\beta_0 = 0$ and $\beta_n = 1$.

**A small world that shows it.**
For a closed oriented surface, $n = 2$.
The sphere, counted the ordinary way, has $\beta_0 = 1$ and $\beta_2 = 1$: they match.
In the reduced count, $\beta_0 = 0$ and $\beta_2 = 1$, and they do not.
The torus has $\beta_1 = 2$, matched with itself in either count.

Poincaré stated duality in 1895; Poul Heegaard's objection of 1898 to that proof led Poincaré to the proof by dual cells in his first complement (1899), where he also found the shift of torsion by one.

*In standard terms:* Poincaré duality, $H_k(M) \cong H^{n-k}(M)$ for a closed oriented $n$-manifold, and $\beta_k = \beta_{n-k}$ for ordinary, unreduced Betti numbers.

### Torsion shifts by one

[]{.assumes a="manifold whole"}

Over the whole numbers, Poincaré duality pairs holes with cohomology classes, and [Chapter 9](#values-on-cells) showed that cohomology carries torsion one depth higher than homology.

So in a closed oriented manifold of dimension $n$, torsion in depth $k$ is matched by torsion in depth $n - k - 1$.

**What it means.**
In a closed oriented surface, there is no torsion at all: depth 0 has none, so depth 1 has none.
In a closed oriented three-dimensional manifold, torsion can appear only in depth 1, matched by itself: $1 = 3 - 1 - 1$.

**A small world that shows it.**
The **lens space** $L(p, 1)$, found by Heinrich Tietze in 1908, has one cell in each dimension from 0 to 3: a vertex $v_0$, an edge $e_{00}$, a face $f$, and a solid $s$, with dimensions given.
Its face wraps the loop $e_{00}$ a total of $p$ times, and its solid's boundary meets the face once each way:

$$D_1 = (0), \qquad D_2 = (p), \qquad D_3 = (0).$$

Its holes, by Smith normal form: torsion of order $p$ in depth 1, nothing in depth 2, and one hole in depth 3, the whole space.
Depth 1 is matched with depth $3 - 1 - 1 = 1$, itself, as the count requires.
For $p = 2$ this is the space of rotations of [Chapter 15](#spinors).

Every lens space $L(p, q)$ has this same chain complex; only the way the solid is glued tells $q$ apart, and the matrix does not record it.

**How to compute it.**
Compute torsion from the invariant factors of $D_2$ for homology in depth 1.
On the cohomology side, the torsion in depth $k$ comes from the invariant factors of $D_k^{\top}$: here $D_2^{\top} = (p)$ gives torsion of order $p$ in cohomology of depth 2 $= n - 1$, which duality matches with homology in depth 1.
$D_3^{\top} = (0)$ contributes nothing.
The pairing that duality makes between the two, the linking form, takes the value $1/p$ (modulo whole numbers, up to sign) on a generator of $L(p, 1)$.

*In standard terms:* the torsion linking form; $\operatorname{Tors} H_k \cong \operatorname{Tors} H_{n-k-1}$.

### Intersection numbers

[]{.assumes a="manifold"}

Duality gives a way to count how two holes cross.

**What it means.**
On a closed oriented surface, two loops in general position cross at isolated points.
Count the crossings with signs: $+1$ where the second crosses the first from right to left, $-1$ the other way.
The total is the **intersection number**, and it depends only on the holes the two loops stand for, not on the loops themselves.

In this book's terms, the count is a pairing.
A loop drawn on the dual world is a cycle of dual edges, and by the transposes in reverse, a cycle of the dual world is a closed value on the original world: the value that records which edges it crosses, with signs.
The intersection number of a loop $z$ of the original with a loop $w$ of the dual is the pairing $\langle w, z \rangle$ of [Chapter 9](#values-on-cells).

**A small world that shows it.**
The square torus has edges $e_{00}$ and $e'_{00}$.
Its dual world has one vertex at the center of the face and two dual edges: $e_{00}^{*}$, which crosses $e_{00}$, and ${e'_{00}}^{*}$, which crosses $e'_{00}$.
As a value on the original, $e_{00}^{*}$ is 1 on $e_{00}$ and 0 on $e'_{00}$.
So $e_{00}$ and $e_{00}^{*}$ cross once, $\langle e_{00}^{*}, e_{00} \rangle = 1$, and $e'_{00}$ and $e_{00}^{*}$ do not cross, $\langle e_{00}^{*}, e'_{00} \rangle = 0$.
Drawn on the torus, $e_{00}^{*}$ runs around the same way as $e'_{00}$, so the two loops $e_{00}$ and $e'_{00}$ of the torus meet once: the familiar picture of a meridian and a longitude crossing at one point.

**How to compute it.**
Write the dual loop as a value on the original edges, and pair it with the original loop.
For two loops on the original world, first move one of them to the dual world; Poincaré duality says this can always be done, up to homology.

![A loop and a dual loop cross once](figures/a_loop_and_a_dual_loop_cross_once.svg)

*Figure 15. The square torus with its edges $e_{00}$ and $e'_{00}$ (solid) and its dual world, one vertex at the center and dual edges $e_{00}^{*}$ and ${e'_{00}}^{*}$ (dashed). $e_{00}^{*}$ crosses $e_{00}$ once and $e'_{00}$ never, so as a value it is 1 on $e_{00}$ and 0 on $e'_{00}$.*

*In standard terms:* the intersection pairing $H_k(M) \times H_{n-k}(M) \to \mathbb{Z}$ of a closed oriented $n$-manifold (Poincaré; Solomon Lefschetz, 1926), equal to the cup product pairing through Poincaré duality.

### Only for orientable worlds, over the whole numbers

[]{.assumes a="manifold whole"}

The construction of the dual's blocks used one fact: that the faces could be oriented coherently, so that each edge's two faces carry it with opposite signs.
On a non-orientable surface that fails.

**A small world that shows it.**
On the Klein bottle and the projective plane, some edge is carried by its two faces with the same sign, no matter how the faces are oriented.
Then the row of $D_2$ for that edge has two entries of the same sign, and its transpose is not the boundary of an edge.
And there is no solid cell to add: the sum of the faces, with any signs, has nonzero boundary.

Modulo 2, signs disappear, and the construction works again.
So for every closed surface, orientable or not, $\beta_k = \beta_{2-k}$ when holes are counted modulo 2.
The projective plane, counted the ordinary way modulo 2: one hole in depth 1, one in depth 2, and its single piece in depth 0 matched with the top.

*In standard terms:* Poincaré duality holds with $\mathbb{Z}/2$ coefficients for every closed manifold, and with $\mathbb{Z}$ coefficients only for orientable ones.

### What duality says about the transpose

[]{.assumes a="manifold"}

[Chapter 9](#values-on-cells) met the transpose as the coboundary: it acts on values on cells, and summing a value over a boundary is summing its coboundary over the inside.
Duality gives the transpose a second meaning.

**On a closed orientable world, the transpose is the boundary matrix of the dual world.**
Values on the cells of a surface are chains on the cells of its dual.
The coboundary on the surface is the boundary on the dual.

This is why the transpose so often looks like a boundary.
On a closed orientable world it is one, of a different world built from the same pieces.
On other worlds, a surface with an edge, a non-orientable surface, or a world with a four-ended cell, it is only a coboundary.

Physics uses the second meaning without saying so.
Yee's grid for electromagnetism puts the electric field on the edges of one grid and the magnetic field on the edges of a second grid, shifted by half a cell, each of whose edges crosses one face of the first.
That is duality: the values on one world are the chains on the other.

Yee's grid is the basis of the [finite-difference time-domain method](https://en.wikipedia.org/wiki/Finite-difference_time-domain_method).
