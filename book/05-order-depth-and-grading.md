## 5. Order, depth, and grading

*Two assumptions that [Chapter 4](#what-the-rule-alone-gives) did without: that the cells can be built up in order, and that each cell sits one depth above the cells in its boundary.*
*With both, the matrix falls into blocks, one for each depth, and the world can be drawn.*

### Two assumptions, and what they cost

[]{.assumes a="order grading"}

[Chapter 4](#what-the-rule-alone-gives) used the rule, with whole numbers where torsion mattered and, in two sections, sizes; it never gave a cell a depth.
This chapter adds two assumptions, one after the other.
Each buys a great deal, and each sets some worlds aside.

**Order** asks that no cell lie in its own boundary, or in the boundary of a cell in its boundary, and so on down.
It buys a listing in which $D$ is strictly upper triangular, a depth for every cell, and, in [Chapter 6](#building-worlds), the fact that attaching one cell at a time builds every such world.
It sets aside worlds with self-reference, such as the [self-referent pair](#every-world-is-pairs-and-singles) of Chapter 4.
Holes cannot see that cost, since a change of cells makes that pair an ordinary one.
Order is a property of the cells chosen, not of the holes.

**Grading** asks that every cell's boundary lie exactly one depth below it.
It buys:

- **Blocks**, in this chapter, and with them the long exact sequences of [Chapter 8](#exact-sequences).
- **Holes depth by depth**, the Betti numbers of [Chapter 8](#holes-depth-by-depth). The hollow triangle and the hollow tetrahedron each have one hole; with depth, one is a loop and the other a surface.
- **Dimension**, and with it the manifolds of [Chapter 10](#surfaces).
- **Duality** between depth $k$ and depth $n - k$, in [Chapter 11](#duality), with its shift of torsion by one.
- **Products of values** that add depths, the cup product of [Chapter 13](#from-cochains-to-forms).

It sets aside worlds whose cells reach down two depths at once, and it needs depth either read from the cells or given as data, which the section on depth and dimension below explains.

From [Chapter 6](#building-worlds) on, worlds are ordered and graded unless a section says otherwise.
The line under each section's title says which assumptions it actually uses.

### Order

[]{.assumes a="order"}

Draw an arrow from each cell to each cell in its boundary.
In the filled triangle, $f_{012}$ points to its three edges, each edge points to its two ends, and each point points to $\varnothing$.
Following arrows always leads down, and it always stops.

A world is **ordered** when its arrows contain no closed path: no cell leads, by a path of arrows, back to itself.
Then the cells can be listed so that every cell in a boundary comes before the cell it bounds.
In that listing, $D$ is **strictly upper triangular**: every nonzero entry lies above the diagonal.

**A small world that shows it.**
The listing $\varnothing$, $v_0$, $v_1$, $v_2$, $e_{01}$, $e_{12}$, $e_{02}$, $f_{012}$ is already ordered, and the matrix of [Chapter 3](#cells-and-the-boundary-matrix) has all its entries above the diagonal.

**How to compute it.**
Repeatedly remove a cell that is in no remaining cell's boundary, that is, a cell whose row has no nonzero entry among the remaining columns.
If every cell can be removed this way, the world is ordered, and the order of removal, read backward, is a valid listing.
If the process gets stuck, the remaining cells contain a closed path of arrows.
This is a topological sort.

The order here is the order of **face inclusion**: which cell lies in the boundary of which.
It is not an order in time, and nothing in this book reads it as one.

*In standard terms:* an ordered world has an acyclic face relation, and its listing is a linear extension of that partial order.

### Depth

[]{.assumes a="order empty"}

In an ordered world every cell has a **depth**.
The empty cell has depth $-1$.
Any other cell has depth one more than the deepest cell in its boundary, or 0 if its boundary is 0.

**A small world that shows it.**
In the filled triangle, the vertices have depth 0, since their boundary is $\varnothing$, at depth $-1$.
The edges have depth 1, since their boundaries are vertices.
The face has depth 2.

**How to compute it.**
Go through the cells in an ordered listing.
Each cell's depth is one more than the largest depth among the cells in its column, with 0 for a cell whose column is empty.
Since every cell in a column comes earlier in the listing, its depth is already known.

Depth is read from each cell's own boundary, so it is the one degree that needs nothing from outside.
The next section shows why a degree is sometimes given instead, and the section after it says what a grading is.

**At scale.**
Depths are also a timetable.
Cells of the same depth do not bound one another, so whatever is computed from a cell's boundary can be computed for all the cells of one depth at once, as soon as the depth below is done.
A surface with a million cells takes four rounds, one each for $\varnothing$, the vertices, the edges and the faces, and so does the filled triangle.

*In standard terms:* depth plays the part of **degree**, the index $k$ of a chain group $C_k$.

### Depth and dimension

[]{.assumes a="grading complex"}

In every example so far, depth is the usual dimension: vertices 0, edges 1, faces 2, solids 3.
That holds for simplicial complexes, and for any cell structure in which every cell's boundary reaches all the way down.

It does not hold always.
A circle can be built from one vertex $v_0$ and one edge $e_{00}$ whose two ends are both $v_0$.
The edge's boundary is $v_0 - v_0 = 0$, so the depth rule puts the edge at depth 0, with the vertices, although it is a one-dimensional piece.
The smallest torus, one vertex, two edges, and one face, has the same feature twice: both edges and the face have boundary 0, and all sit at depth 0.
Read with depth alone, that torus would put four cells at depth 0, the vertex and three cells with boundary zero, and its counts would say four separate pieces, with nothing joining them.

A cell complex in topology carries dimension as data: a disc is a 2-cell however it is glued.
This book does the same.
**A world may come with a dimension for each cell, given as data, and when it does, that dimension is used, not depth.**
Such a world is graded by its given dimensions, and its blocks are cut by them.
When no dimension is given, depth is used, and for simplicial worlds the two agree.

There is a second way to make them agree, which is to subdivide.
Split each edge at its midpoint, and cone each face from a center vertex.
Every new cell then has a nonzero boundary, and depth equals dimension.
[Chapter 10](#surfaces) shows that subdivision does not change the holes, so both routes give the same counts.
The tables of Chapters [10](#surfaces) and [13](#from-cochains-to-forms), which use square forms and other small CW worlds, use given dimension.

**A small world that shows it.**
The smallest torus with its dimensions given: $v_0$ in dimension 0, $e_{00}$ and $e'_{00}$ in dimension 1, $f$ in dimension 2.
Its blocks are $D_0 = (1)$, $D_1 = (0 \;\; 0)$, and $D_2 = (0 \;\; 0)^{\top}$.
With dimensions given, [Chapter 8](#holes-depth-by-depth)'s counts come out as the torus's: two independent loops and one enclosed surface.

*In standard terms:* depth equals dimension for regular CW complexes, such as simplicial ones; in general a CW complex is given its grading, and its cellular chain complex is graded by that.

### Blocks

[]{.assumes a="grading"}

List the cells by depth: $\varnothing$ first, then the vertices, then the edges, then the faces.
Then $D$ breaks into blocks.
The block $D_k$ takes the cells of depth $k$ to those of depth $k-1$.

$$D = \begin{pmatrix*}[r]
0 & D_0 & 0 & 0 & \cdots \\
0 & 0 & D_1 & 0 & \cdots \\
0 & 0 & 0 & D_2 & \cdots \\
\vdots & & & & \ddots
\end{pmatrix*}$$

$D_0$ is the single row that takes vertices to $\varnothing$.
$D_1$ takes edges to vertices.
$D_2$ takes faces to edges.

**A small world that shows it.**
For the filled triangle:

$$D_0 = \begin{pmatrix*}[r] 1 & 1 & 1 \end{pmatrix*}, \qquad
D_1 = \begin{pmatrix*}[r] -1 & 0 & -1 \\ 1 & -1 & 0 \\ 0 & 1 & 1 \end{pmatrix*}, \qquad
D_2 = \begin{pmatrix*}[r] 1 \\ 1 \\ -1 \end{pmatrix*},$$

with rows and columns in the order of [Chapter 3](#cells-and-the-boundary-matrix).
These three small matrices hold every nonzero entry of the $8 \times 8$ matrix $D$.

Blocks are how the book's matrices are drawn from here on.
New vertices are listed together, new edges together, and so on, so that each block is one rectangle.

*In standard terms:* $D_k$ is the boundary map $\partial_k : C_k \to C_{k-1}$, and $D_0$ is the augmentation $\varepsilon$.

### Graded worlds

[]{.assumes a="grading"}

A **grading** is a degree for each cell, a whole number, with $\varnothing$ at $-1$, such that $D$ lowers it by exactly one: every cell's boundary lies in the cells one degree down.
A world is **graded** when it comes with one.
Then $D$ has the block form of the last section, and nothing else.

A grading is data, not something read off $D$.
Depth is the default choice, and it is a grading whenever every boundary lies exactly one depth down.
But that test says nothing about a cell with boundary zero, which may sit in any degree; so the smallest torus is graded by depth, with every cell but $\varnothing$ at depth 0, and that grading gives the wrong counts.
Its given dimensions are another grading, the right one.
A world may be graded in several ways, or in none.

**A grading describes the cells, not the holes.**
By [Chapter 4](#every-world-is-pairs-and-singles), every world becomes, after a change of cells that whole numbers can undo, a sum of singles and pairs.
A single can be put in any degree, and a pair in any two adjacent degrees.
So after such a change every world can be given an order, a parity, and a grading; none of the three is an invariant of the holes.
What they record is how the chosen cells sit, and what they cost is that the change of cells must keep them.

In a graded world the rule $D^2 = 0$ becomes a statement about consecutive blocks:

$$D_0 D_1 = 0, \qquad D_1 D_2 = 0, \qquad D_2 D_3 = 0, \qquad \dots$$

$D_0 D_1 = 0$ says that every edge has as many ends counted $+$ as counted $-$.
$D_1 D_2 = 0$ says that every face's boundary is a closed loop.
Each further product says the same one level up.

**A small world that shows it.**
For the filled triangle, $D_0 D_1$ adds the rows of $D_1$: $(-1 + 1 + 0, \; 0 - 1 + 1, \; -1 + 0 + 1) = (0, 0, 0)$.
And $D_1 D_2$ is $D_1$ applied to the loop: $(-1 + 0 + 1, \; 1 - 1 + 0, \; 0 + 1 - 1) = (0, 0, 0)$.

**How to compute it.**
Multiply each block by the next and check for zeros.
For large worlds this is far cheaper than squaring all of $D$, since each block is small.

*In standard terms:* a graded world is a chain complex $\cdots \to C_2 \to C_1 \to C_0 \to C_{-1} \to 0$, with $C_{-1}$ spanned by $\varnothing$.

### Ordered is more than square zero

[]{.assumes a="order"}

The rule $D^2 = 0$ does not by itself make a world ordered.

**A small world that shows it.**
The self-referent pair of [Chapter 4](#every-world-is-pairs-and-singles), $\partial x = \partial y = x - y$, has the matrix

$$D=\begin{pmatrix*}[r]1&1\\-1&-1\end{pmatrix*}.$$

Its square is zero, so the rule holds.
But $x$ lies in its own boundary.
No listing makes this matrix strictly upper triangular, and no shape has a piece whose edge contains the piece itself.
Worlds like this one have **self-reference**; they satisfy the rule and have no geometric reading.
Everything in [Chapter 4](#what-the-rule-alone-gives) holds for them; what follows in this chapter does not.

There is a related trap for matrices that break the rule.
For any square matrix, ordered implies **nilpotent**: some power of it is zero, because a strictly upper triangular matrix of size $N$ has $D^N = 0$.
So the loose ends of an ordered matrix run out: $D^2$ lists them, $D^3$ lists the loose ends of those, and the chain stops.
A zero diagonal is not enough.
The matrix $\begin{pmatrix*}[r] 0 & 1 \\ 1 & 0 \end{pmatrix*}$ has zeros on its diagonal, yet its square is the identity, and no power of it is zero.
Each of its two cells lies in the other's boundary, a closed path of arrows of length two.

*In standard terms:* a strictly triangular matrix is nilpotent; a matrix with zero diagonal need not be.

### Worlds that are not graded

[]{.assumes a="order"}

An ordered world need not be graded.
A cell's boundary may mix cells of different depths, as long as the rule holds.

**A small world that shows it.**
In the triangle's world, add a cell $x$ with

$$\partial x = e_{01} + e_{12} - e_{02} + v_0 - v_1.$$

The boundary of the loop part is zero, and the boundary of $v_0 - v_1$ is $\varnothing - \varnothing = 0$.
So the rule allows $x$, and it is ordered: every cell in its boundary comes before it.
Its depth is 2, one more than the edges.
But its boundary reaches down two depths at once, so the world is not graded.

Such worlds have no counterpart among shapes built from simplices.
They have one in algebra, and [Chapter 4](#what-the-rule-alone-gives) already holds for them: this world has eight cells and $\operatorname{rank} D = 4$, so it has no holes.
What it lacks is what a grading gives: blocks, holes depth by depth, and even a parity, as [Chapter 4](#what-the-rule-alone-gives) showed.
The rest of the book stays with graded worlds, and says so in the line under each section's title.
[Chapter 7](#renaming-and-counting-worlds) returns to ungraded worlds when it counts small worlds.

*In standard terms:* an ungraded world is a based **differential module**, the object of [Chapter 4](#what-the-rule-alone-gives): a free module with a square-zero endomorphism, and no grading.

### Seeing the blocks

[]{.assumes a="grading"}

A boundary matrix can be read at a glance once it is drawn in blocks.

List the cells by depth, $\varnothing$ first.
Draw a rectangle around each block $D_k$.
In a graded, ordered world every nonzero entry lies in one of the rectangles, and the rectangles climb from the top left to the bottom right, one step above the diagonal.

What the picture shows:

- **The staircase** is the order: everything lies above the diagonal.
- **The width of each step** is the number of cells at that depth.
- **An empty step** means no cells of that depth: a world of vertices and edges only has no $D_2$.
- **An entry outside the steps** means the world is not graded.
- **An entry on or below the diagonal**, in a depth listing, means a cell reaches up, and the world is not ordered.

**A small world that shows it.**
The filled triangle's $8 \times 8$ matrix has three steps: $D_0$, one row by three columns; $D_1$, three by three; and $D_2$, three by one.
Its 64 entries are 12 ones and minus ones, all inside the steps, and 52 zeros.

*In standard terms:* the block picture is the chain complex drawn as one matrix.

### What survives without a grading

[]{.assumes a="rule"}

A world with no grading, or one whose grading is not trusted, still has most of what the next chapters use.
This is the list, for a reader who will drop the grading, as the companion book on tangles does.
It looks ahead: apart from what [Chapter 4](#what-the-rule-alone-gives) gave, the results in it are still to come.

| result | needs, besides $D^2 = 0$ | where |
|:---|:---|:---|
| holes, their count $N - 2\operatorname{rank} D$, and torsion | whole numbers, for torsion | [Chapter 4](#counting-holes) |
| pairs and singles, and Smith normal form of all of $D$ | whole numbers | [Chapter 4](#every-world-is-pairs-and-singles) |
| values, the pairing, Stokes on a world, cohomology as a total count | nothing | Chapters [4](#values-and-the-transpose) and [9](#stokes-on-a-world) |
| maps, chain homotopy, homotopy invariance | nothing | Chapters [4](#maps-and-homotopy) and [6](#homotopy-invariance) |
| the cone, and Poincaré's lemma | the empty cell | [Chapter 6](#the-cone-is-poincarés-lemma) |
| the cylinder of a map | the empty cell | [Chapter 6](#the-cylinder) |
| the harmonic split, and Hodge's theorem as a total count | sizes | [Chapter 4](#the-harmonic-split) |
| the Euler count, and the index of $D + D^{\top}$ | a parity | Chapters [4](#what-needs-a-parity) and [12](#the-index-of-d-dtop) |
| canceling pairs, as in discrete Morse theory | an entry $\pm 1$ for each pair | [Chapter 10](#discrete-flows) |

What does not survive: holes depth by depth and the Betti numbers, exact sequences, products with the usual signs, duality, the blocks themselves, and everything that reads cells as vertices, edges, and faces, which includes connections ([Chapter 14](#connections)).
One warning in the other direction: the converse of Kirchhoff's voltage law, that a value with zero sum around every cycle is a gradient, needs more than a grading over the whole numbers ([Chapter 9](#kirchhoffs-voltage-law-correctly)).
