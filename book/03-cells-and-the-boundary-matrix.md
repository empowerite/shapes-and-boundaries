# Part II. Worlds

## 3. Cells and the boundary matrix

*A world is a set of cells and the boundary of each. Number the cells, and the boundaries become one table of whole numbers.*
*The single rule is that the table, multiplied by itself, gives zero.*

### Cells

[]{.assumes a="rule"}

The shapes of [Part I](#part-i.-the-idea) are built from pieces: vertices, edges, faces, and solids.
Call each piece a **cell**.

A **world** is a finite set of cells together with a **boundary** for each cell.
The boundary of a cell is a **chain**: a sum of cells with whole-number coefficients, such as $v_1 - v_0$, or $e_{01} + e_{12} - e_{02}$, or $2e_{01}$.
The boundary of a chain is the same sum of the boundaries of its cells.
One assumption ties it together: the boundary of every boundary is zero.

Cells get names from one rule, used throughout.

- Vertices are $v_0, v_1, v_2, \dots$.
- An edge from $v_i$ to $v_j$ is $e_{ij}$.
- A face is $f$ and a solid is $s$, each indexed by the vertices its boundary touches, as in $f_{012}$ and $s_{0123}$.
- A second cell with the same name gets a prime, as in $e_{01}$ and $e'_{01}$.
- Any other cell, one that is not a vertex, an edge, a face, or a solid, is $x$, and a second one $y$; a cell that would break the rule is also called $x$ where it first appears.

The names carry no meaning beyond convenience.
Renaming the cells changes nothing about a world, as [Chapter 7](#renaming-and-counting-worlds) shows.

**A small world.**
The filled triangle has eight cells: the empty cell $\varnothing$, three vertices, three edges, and one face.

| name | cell | its boundary |
|:---|:---|:---|
| the empty cell | $\varnothing$ | $0$ |
| vertex | $v_0$, $v_1$, $v_2$ | $\varnothing$ |
| edge | $e_{01}$ | $v_1 - v_0$ |
| edge | $e_{12}$ | $v_2 - v_1$ |
| edge | $e_{02}$ | $v_2 - v_0$ |
| face | $f_{012}$ | $e_{01} + e_{12} - e_{02}$ |

That table is the whole world.

Fill a tetrahedron instead, and a fourth kind of cell appears.
Its sixteen cells are the empty cell, four vertices, six edges, four faces, and one solid; each row below stands for all the cells of its kind.

| name | cells | boundary |
|:---|:---|:---|
| the empty cell | $\varnothing$ | $0$ |
| vertex | $v_0$, $v_1$, $v_2$, $v_3$ | $\varnothing$ |
| edge | $e_{ij}$, for $i < j$ | $v_j - v_i$ |
| face | $f_{ijk}$, for $i < j < k$ | $e_{jk} - e_{ik} + e_{ij}$ |
| solid | $s_{0123}$ | $f_{123} - f_{023} + f_{013} - f_{012}$ |

Nothing else is assumed: no positions, no lengths, no angles.

Nothing in the definition says what kind of piece a cell is, either.
Vertex, edge, and face are names borrowed from shapes for the examples.
Depth and dimension come later, in [Chapter 5](#order-depth-and-grading), as assumptions added on top, and [Chapter 4](#what-the-rule-alone-gives) shows how much the rule gives before them.

*In standard terms:* a world is a **chain complex**, the cells are its **basis**, and chains are its elements.

### The empty cell

[]{.assumes a="rule empty"}

One cell needs a word of its own.
The **empty cell** $\varnothing$ is the boundary of every vertex.

It lets a world count the ends of an edge.
With $\partial v = \varnothing$ for every vertex $v$, the boundary of the boundary of an edge is $\varnothing - \varnothing = 0$ exactly when the edge has one end arriving and one leaving.
Take the empty cell away and every vertex has boundary 0.
Then an edge with one end, or three, has a boundary whose boundary is still 0, and the rule no longer sees how many ends an edge has.

**A small world that shows it.**
Suppose a cell $x$ had boundary $v_0$ alone: an edge with one end.
With the empty cell, $\partial\partial x = \partial v_0 = \varnothing \neq 0$, and the rule refuses $x$.
Without it, $\partial\partial x = 0$, and $x$ slips through.

Its own boundary is 0.
Once [Chapter 5](#order-depth-and-grading) gives cells a depth, the empty cell sits at depth $-1$, one below the vertices.

*In standard terms:* the empty cell is the **augmentation**.
A chain complex with it is **augmented**, and its holes are the **reduced** holes of the usual theory.
[Chapter 4](#what-the-rule-alone-gives) shows the difference it makes: a single vertex, with the empty cell, has no holes at all.

### Vertices and antivertices, first meeting {#vertices-and-antipoints-first-meeting}

[]{.assumes a="rule empty"}

A vertex has boundary $\varnothing$.
A cell with boundary $-\varnothing$ is also allowed.
It is an **antivertex**: a vertex with the opposite orientation, written with a bar over the $v$, as in $\bar v_1$.

An edge has two orientations; so does a vertex.
A vertex counted with $+1$ is an end where something arrives.
A vertex counted with $-1$ is an end where something leaves.
Reversing the orientation of $v_1$ turns it into $\bar v_1$, and every cell that ended at $v_1$ now begins at $\bar v_1$.

**A small world that shows it.**
A single cell $e_{0\bar 1}$ with boundary $v_0 + \bar v_1$ makes a vertex and an antivertex together.
Its boundary's boundary is $\varnothing - \varnothing = 0$, so the rule allows it.
Read one way, it is an edge from $v_1$ to $v_0$ with $v_1$'s orientation reversed.
Read another way, it is a pair made from nothing.

In the name of a cell between vertices, a bar on an index marks the antivertex end, as in $e_{0\bar 1}$.

Vertices and antivertices return in [Part V](#part-v.-the-gallery), where Stueckelberg and Feynman read the same two ways in a pair of particles.
For now, one consequence is enough: vertices can be made from nothing only in pairs, one vertex and one antivertex, because the boundary of the boundary must be zero.

*In standard terms:* an antivertex is the negative of a basis element, $-v$, taken as a basis element in its own right.

### Numbering

[]{.assumes a="rule"}

To compute with a world, list its cells in some order.
This book lists the empty cell first, then the vertices, then the edges, then the faces, and so on up.
That order is borrowed from the shapes: the rule does not need it, and [Chapter 4](#what-the-rule-alone-gives) does not use it.

Vertices are numbered from $v_0$, as in every textbook.
That keeps the sign rule for a simplex, $\partial[v_0 \dots v_k] = \sum_i (-1)^i [\dots \widehat{v_i} \dots]$, in the form practitioners know, with no shift in any sign.
The empty cell's row and column in a matrix are labeled $\varnothing$, not 0, so the vertex $v_0$ and the empty cell never collide.

Matrices are indexed in the usual way: the entry in row $i$ and column $j$ is $D_{ij}$, rows counted down and columns counted across.

*In standard terms:* listing the cells is choosing an ordered basis.

### Reading a column

[]{.assumes a="rule"}

Write each boundary as a column of numbers, one row per cell.
Put the columns side by side, one per cell.
The result is the **boundary matrix** $D$.

Column $j$ of $D$ is the boundary of cell $j$.
The entry in row $i$ is how many times cell $i$ occurs in that boundary, with its sign.

**A small world that shows it.**
For the filled triangle, listing the cells as $\varnothing$, $v_0$, $v_1$, $v_2$, $e_{01}$, $e_{12}$, $e_{02}$, $f_{012}$:

$$D = \begin{array}{c|rrrrrrrr}
 & \varnothing & v_0 & v_1 & v_2 & e_{01} & e_{12} & e_{02} & f_{012} \\ \hline
\varnothing & 0 & 1 & 1 & 1 & 0 & 0 & 0 & 0 \\
v_0 & 0 & 0 & 0 & 0 & -1 & 0 & -1 & 0 \\
v_1 & 0 & 0 & 0 & 0 & 1 & -1 & 0 & 0 \\
v_2 & 0 & 0 & 0 & 0 & 0 & 1 & 1 & 0 \\
e_{01} & 0 & 0 & 0 & 0 & 0 & 0 & 0 & 1 \\
e_{12} & 0 & 0 & 0 & 0 & 0 & 0 & 0 & 1 \\
e_{02} & 0 & 0 & 0 & 0 & 0 & 0 & 0 & -1 \\
f_{012} & 0 & 0 & 0 & 0 & 0 & 0 & 0 & 0
\end{array}$$

Read down the column of $e_{12}$: $-1$ at $v_1$ and $+1$ at $v_2$.
The edge leaves $v_1$ and arrives at $v_2$.
Read down the column of $f_{012}$: the loop $e_{01} + e_{12} - e_{02}$.
Read down the column of a vertex: a single $+1$ in the row of $\varnothing$.

**How to compute it.**
To build $D$ from a list of simplices, apply the sign rule to each one and write the result into its column.
For a face $[v_a v_b v_c]$ with $a < b < c$, the column gets $+1$ at $e_{bc}$, $-1$ at $e_{ac}$, and $+1$ at $e_{ab}$.

**At scale.**
Nobody stores the zeros.
A machine keeps, for each cell, only the short list of the cells in its boundary, with their signs.
For a world with millions of cells that is the difference between possible and impossible, and [Chapter 18](#a-matrix-that-is-mostly-zeros) shows how it is done.

*In standard terms:* $D$ is the matrix of the **boundary operator** $\partial$ in the cell basis.

### Reading a row

[]{.assumes a="rule"}

The same matrix read across a row gives a different view.

Row $i$ of $D$ lists the cells whose boundaries contain cell $i$, and with which sign.
Where a column looks down, from a cell to its boundary, a row looks up, from a cell to the cells it helps bound.

**A small world that shows it.**
In the filled triangle, the row of $v_1$ has $+1$ under $e_{01}$ and $-1$ under $e_{12}$.
So $v_1$ is the arriving end of $e_{01}$ and the leaving end of $e_{12}$.
The row of $e_{02}$ has $-1$ under $f_{012}$: the face runs along $e_{02}$ against its direction.
The row of $\varnothing$ has $+1$ under every vertex.

Rows are where conservation is read.
Kirchhoff's current law at junction $v_1$ is the row of $v_1$ applied to the currents: the current on $e_{01}$ minus the current on $e_{12}$ must be zero.

**How to compute it.**
The rows come free once the columns are known.
Go through the columns once.
Whenever the column of cell $j$ has the number $a$ in the row of cell $i$, write the pair $(j,a)$ on a list kept for cell $i$.
At the end, each cell's list is its row.
Every entry is touched once, and no arithmetic is done.

Reading rows is reading the **transpose** $D^{\top}$, whose columns are the rows of $D$.
[Chapter 9](#values-on-cells) shows that the transpose acts on a different kind of object, values on cells, and that it needs nothing beyond $D$ to do so.

*In standard terms:* the transpose of the boundary matrix is the matrix of the **coboundary** operator.

### The rule as a matrix

[]{.assumes a="rule"}

Applying $\partial$ to a chain is multiplying its column of coefficients by $D$.
So applying it twice is multiplying by $D^2$, and the rule that the boundary of every boundary is zero becomes one equation:

$$D^2 = 0.$$

*Why.*
A chain with coefficient vector $a$ has boundary $Da$, and the boundary of that is $D(Da) = D^2 a$.
That is zero for every chain exactly when $D^2 = 0$.
This proof has been checked by machine: `boundary_of_boundary` in [Chapter 20](#the-machine-checked-core).

**A small world that shows it.**
Entry $(i, j)$ of $D^2$ is the coefficient of cell $i$ in the boundary of the boundary of cell $j$.
For the filled triangle, column $f_{012}$ of $D^2$ is $D$ applied to the loop $e_{01} + e_{12} - e_{02}$.
At $v_0$: $-1 - 0 + 1 = 0$.
At $v_1$: $1 - 1 - 0 = 0$.
At $v_2$: $0 + 1 - 1 = 0$.
Column $e_{01}$ of $D^2$ has, in the row of $\varnothing$, $-1 + 1 = 0$.
Every entry is zero, and a computer confirms it for the whole matrix.

**How to compute it.**
Multiply $D$ by itself and check that every entry is zero.
For a world of $N$ cells that is at most $N^3$ multiplications, and in practice far fewer, since most entries of $D$ are zero.

**At scale.**
There is a quicker test, and it needs no product of matrices.
Pick a random whole number for each cell, write them as a column $x$, and take the boundary twice: $D(Dx)$.
If the rule holds, the answer is zero.
If it fails anywhere, the answer can still be zero, but only by luck: with numbers drawn from a million values, the chance is at most one in a million.
In the filled triangle, change the last sign of the face's boundary, and take $x=(5,2,7,1,8,3,4,6)$.
Then $D(Dx)$ is $-12$ at $v_0$ and $+12$ at $v_2$, and the mistake is caught.
Rūsiņš Freivalds introduced checks of this kind in 1977.
On a desktop computer, it checked the hundred million edges and faces of the world in [Chapter 18](#a-million-cells-at-once) in six hundredths of a second.

The rule is a real restriction.
Most ways of filling a table with small whole numbers fail it.
Those tables are not worlds.

*In standard terms:* $\partial^2 = 0$ is the defining property of a chain complex.

### What the rule allows and refuses

[]{.assumes a="rule empty"}

Split each column into its negative and positive parts: where a cell leaves from and where it arrives.
The rule says that, for every cell, the two parts have the same boundary.
Call two chains with the same boundary **parallel**; a cell is something that goes between two parallel chains.
Their difference is then a chain with no boundary, a cycle.
(Parallel is not the standard word **homologous**, which [Chapter 4](#what-the-rule-alone-gives) defines: two chains are homologous when their difference is a boundary, which is stronger.)

So a line may split into two lines with the same ends, and the cell between them is a **lens**.
A cell may not go between two lines with different ends.
A vertex and an antivertex may be made together from nothing, since their boundaries, $\varnothing$ and $-\varnothing$, cancel.
A cell with a single vertex as its boundary is refused, and so is a cell whose boundary is two vertices with the same sign.

![What the rule allows and refuses](figures/what_the_rule_allows_and_refuses.svg)

*Figure 2. Allowed: a lens; a ring of three edges filled by a cell $f_{012}$ whose boundary is the ring; a vertex $v_0$ and an antivertex $\bar v_1$ made together by $e_{0\bar 1}$. Refused, each with its offending cell $x$: a cell from one edge to an edge with different ends; a cell whose boundary is a single vertex; a cell whose boundary is two vertices. Under each drawing are its matrix $D$ and its square $D^2$; in the refused worlds the nonzero entries of $D^2$ are outlined.*

**How to compute it.**
To test a proposed cell, compute the boundary of its boundary.
If any entry is nonzero, the cell is refused, and the nonzero entries say where its boundary fails to close.

*In standard terms:* a new cell may be attached only along a **cycle**, a chain with zero boundary.

### A cell with four ends

[]{.assumes a="rule empty"}

The rule allows more than shapes.

Take four vertices $v_0$, $v_1$, $v_2$, $v_3$, and one cell $x$ whose boundary is

$$\partial x = v_0 + v_1 - v_2 - v_3.$$

Its boundary's boundary is $\varnothing + \varnothing - \varnothing - \varnothing = 0$, so the rule allows it.
But no edge has four ends.
No shape built by gluing intervals, triangles, and solids together has such a cell.

This is the first place where worlds leave geometry.
The rule $D^2 = 0$ counts ends with signs.
It does not insist that a cell look like a ball whose boundary is a sphere.

A cell like $x$ can be read in other ways: as a reaction that turns two molecules into two others, or as a vertex where two particles meet and two leave.
Those readings matter in [Chapter 2](#a-first-look-at-where-it-shows-up)'s reactions and in [Part V](#part-v.-the-gallery).
For the shapes of Parts II to IV, it is a warning: a world is more general than a space.

*In standard terms:* not every based chain complex is the cellular chain complex of a CW complex in its given basis, and this is the smallest example in this book's terms.
A change of cells that whole numbers can undo, $v_0+v_1-v_2$ in place of $v_0$, makes $x$ an ordinary edge; [Chapter 4](#cells-with-many-ends) gives a world that no change of cells makes geometric.

### Where an expert can stop

[]{.assumes a="rule"}

A reader who knows algebraic topology can now place the book's objects exactly.

**A world is a finite, based, free differential module over the integers, with a distinguished cell $\varnothing$.**
The cells are the basis.
The boundary matrix $D$ is the differential written in that basis, and $D^2 = 0$ is $\partial^2 = 0$.
[Chapter 4](#what-the-rule-alone-gives) works with nothing more.

Two assumptions follow in [Chapter 5](#order-depth-and-grading), and the book is explicit about where each is used.
**Order** asks that the cells can be listed so that $D$ is strictly upper triangular; these are exactly the worlds built by attaching cells one at a time.
**Grading** asks for a degree on each cell, with each cell's boundary one degree below it.
With both, and the empty cell in degree $-1$, a world is a finite, based free chain complex over the integers, the object of algebraic topology; it is **augmented** in the standard sense when, in addition, every cell of degree 0 has boundary exactly $\varnothing$, as a vertex does.
A graded world may also have cells of degree 0 with boundary 0, or $k\varnothing$, and the census of [Chapter 7](#a-census-of-small-worlds) finds them.

Not every such complex comes from a space.
The four-ended cell is the first example.

The rest of the book uses standard names alongside its own wherever both exist: chain, cycle, boundary, homology, Betti number, torsion, cochain, cohomology.
Its own words are few: world, depth, attaching, antivertex, parallel and lens for chains with one boundary and a cell between them, value for a cochain, and size for the weight a metric gives a cell.
Each is used only where no standard word says the same thing as plainly.

### Cell complexes

[]{.assumes a="complex"}

Topologists build spaces the same way this book builds worlds: one cell at a time, each glued along its boundary.

A **CW complex**, introduced by J. H. C. Whitehead in 1949, is a space built in stages.
Start with a set of vertices.
Attach intervals by gluing their two ends to vertices.
Attach discs by gluing their boundary circles to loops already built.
Attach solid balls by gluing their boundary spheres, and so on up.
The cells are the open pieces, and each has a dimension given as data: a disc is a 2-cell however it was glued.

Every CW complex has a **cellular chain complex**: one basis element per cell, with a boundary matrix whose entries count, with signs, how many times each cell's boundary wraps around each cell one dimension down.
That is a world in this book's sense.

**A small world that shows it.**
The circle as a CW complex has one vertex $v_0$ and one interval $e_{00}$ whose two ends are both glued to $v_0$.
Its boundary is $v_0 - v_0 = 0$.
A disc glued along it, wrapping once, gives the filled circle; glued wrapping twice, it gives the projective plane, met again in [Chapter 8](#holes-depth-by-depth).

Write the disc as $f$, wrapping $k$ times.
The boundary matrix is

$$D=\begin{array}{c|rrrr} & \varnothing & v_0 & e_{00} & f\\ \hline \varnothing&0&1&0&0\\ v_0&0&0&0&0\\ e_{00}&0&0&0&k\\ f&0&0&0&0\end{array}$$

with $k = 1$ for the filled circle and $k = 2$ for the projective plane.
Drop the last row and column, and what is left is the circle alone, whose interval has a column of zeros.

The difference from simplices is economy.
A torus needs 14 triangles as a simplicial complex, but only one vertex, two edges, and one face as a CW complex.

[Cellular homology](https://en.wikipedia.org/wiki/Cellular_homology) computes the holes of a space from its cells alone.
