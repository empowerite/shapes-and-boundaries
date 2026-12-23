## 6. Building worlds

*One move builds every ordered world: attach a new cell along a cycle.*
*Two standard constructions, the cone and the cylinder, are made of that move.*
*With maps between worlds and the chain homotopies between maps, they prove the first theorems about holes.*

### Attaching a cell

[]{.assumes a="order"}

To **attach** a new cell is to give it a boundary.
The boundary must be a **cycle**: a chain whose own boundary is zero.
Otherwise the rule would fail at the new cell.

In matrix terms, attaching the cycle $z$ to the new cell $q$ fills in column $q$ with $z$:

$$D\;\to\;D+z\,e_q^{\top},$$

where $e_q^{\top}$ is the row with a 1 in place $q$ and zeros elsewhere.
It is allowed when three things hold.

1. No cell has $q$ in its boundary yet: row $q$ of $D$ is zero.
2. The chain $z$ has no boundary: $Dz = 0$.
3. The chain $z$ does not contain $q$: $z_q=0$.

To **detach** a cell is to attach $-z$, emptying its column again.

**A small world that shows it.**
Build the filled triangle from nothing.
Attach $\varnothing$ to each of $v_0$, $v_1$, $v_2$: each vertex's column gets a 1 in the row of $\varnothing$.
Attach $v_1 - v_0$ to $e_{01}$, $v_2 - v_1$ to $e_{12}$, and $v_2 - v_0$ to $e_{02}$; each is a cycle, since $\varnothing - \varnothing = 0$.
Finally attach the loop $e_{01} + e_{12} - e_{02}$ to $f_{012}$.
Seven steps, seven columns, and the world of [Chapter 3](#cells-and-the-boundary-matrix) is built.

![Building the filled triangle](figures/building_the_filled_triangle.svg)

*Figure 3. The filled triangle built from the zero matrix: the vertices first, then the three edges, then the face. Each step adds one column.*

*In standard terms:* attaching a cell along a cycle is the algebraic form of attaching a cell along its boundary sphere in a CW complex.

### Attaching keeps the rule and the order

[]{.assumes a="order"}

Attaching never breaks a world.

*Why the rule holds.*
Expand the square of the new matrix:

$$(D+z\,e_q^{\top})^2=D^2+Dz\,e_q^{\top}+z\,e_q^{\top}D+z\,(e_q^{\top}z)\,e_q^{\top}.$$

The first term is zero because $D$ was a world.
The second is zero because $Dz = 0$.
The third is zero because row $q$ of $D$ is zero, so $e_q^{\top}D=0$.
The fourth is zero because $e_q^{\top}z=z_q=0$.
This is also the proof that [Chapter 20](#reading-the-lean-code) goes through line by line, in a form that a machine has checked.

*Why the order holds.*
No cell had $q$ in its boundary, so no arrow pointed to $q$.
The new arrows all leave $q$, and a closed path would need one to return.

Detaching undoes an attachment, as long as no cell has since taken $q$ into its boundary.
The same three conditions hold for $-z$, so detaching also keeps the rule.
So a world comes apart from the top down, in the reverse of the order it was built.

*In standard terms:* attaching a cell is an elementary extension of a chain complex.

### Attaching builds every ordered world

[]{.assumes a="order"}

Every ordered world can be built from the zero matrix by attaching cells one at a time.
No step needs an entry larger than the largest entry of the finished matrix.

*Why.*
Take the world apart from the top.
In an ordered listing, the last cell is in no boundary, so its row is zero.
Its column has zero boundary, since $D^2 = 0$, and does not contain the cell itself, since $D$ is strictly upper triangular.
So it can be detached.
What remains is an ordered world whose entries are some of the original ones.
Repeat until the matrix is zero, then read the steps backward.

So attaching is not one way among many to build worlds.
For ordered worlds it is the only way needed.
Every theorem that holds for the empty world and survives one attachment holds for every ordered world.
That is the pattern of proof used again and again in what follows.

A machine check agrees.
It counts the matrices with $N$ cells and entries from $-m$ to $m$ that are strictly upper triangular in their given order and square to zero, twice: once by testing every such matrix, and once by attaching one cell at a time and keeping only the columns that pass.
The two counts agree in every case run, so the table shows each number once; a disagreement would have been marked ✗.

| cells $N$ | entries $-1$ to $1$ | $-2$ to $2$ | $-3$ to $3$ |
|---:|---:|---:|---:|
| 1 | 1 | 1 | 1 |
| 2 | 3 | 5 | 7 |
| 3 | 15 | 45 | 91 |
| 4 | 153 | 1 145 | 4 081 |
| 5 | 2 625 | 55 465 | — |
| 6 | 81 099 | — | — |

A dash marks a case too large for the direct test, which tries every matrix.
The proof is complete without the table.

*In standard terms:* every finite CW complex is built by attaching cells in order of dimension; here the order need not even follow dimension.

### The cone

[]{.assumes a="rule empty"}

The first construction made of attachments is the **cone**.

Take a world that contains, with each cell, every cell in its boundary.
Add a new vertex $a$, the **apex**.
For each old cell $c$, add a new cell $\kappa c$: the cone on $c$, joining $c$ to the apex.
Its boundary is

$$\partial(\kappa c) = c - \kappa(\partial c), \qquad \kappa\varnothing = a.$$

**A small world that shows it.**
The cone on a vertex $v_0$ is an edge: $\partial(\kappa v_0) = v_0 - \kappa\varnothing = v_0 - a$, an edge from the apex to $v_0$.
The cone on an edge $e_{01}$ is a triangle: $\partial(\kappa e_{01}) = e_{01} - \kappa(v_1 - v_0) = e_{01} - \kappa v_1 + \kappa v_0$, the loop around the triangle with corners $a$, $v_0$, $v_1$.
The cone on a triangle is a tetrahedron.

**How to compute it.**
List the old cells in any order in which each comes after the cells in its boundary, by depth if there is one.
For each, compute $c - \kappa(\partial c)$; every cell in $\partial c$ is earlier, so its cone is already built.
Attach the result to $\kappa c$.
It is always a cycle, which the next section shows.
No depth is needed for the formula: $\partial\partial(\kappa c) = \partial c - \partial c + \kappa\partial\partial c = 0$ for any world, once $\kappa\varnothing = a$ and $\partial a = \varnothing$.
This is the cone of the identity map of [Chapter 4](#the-cone-of-a-map), with the apex $a = \kappa\varnothing$ added, and it has no holes for the same reason.

![The cone and the cylinder](figures/the_cone_and_the_cylinder.svg)

*Figure 4. Left: the cone on an edge $e_{01}$, with apex $a$, drawn at $v_2$. Right: the cylinder on $e_{01}$, which carries it to $e_{23}$.*

*In standard terms:* this is the algebraic cone, and on a simplicial complex it is the geometric cone, the join with a point.

### The cone is Poincaré's lemma

[]{.assumes a="rule empty"}

Rearrange the definition of the cone:

$$\partial(\kappa c) + \kappa(\partial c) = c.$$

As an identity on chains, $\partial \kappa + \kappa\partial = 1$.
It follows that **a cone has no holes.**

*Why.*
First extend $\kappa$ to the new cells by zero: $\kappa a = 0$ and $\kappa(\kappa c) = 0$.
Then the identity holds on every cell of the cone, old and new.
On the apex, $\partial(\kappa a) + \kappa(\partial a) = 0 + \kappa\varnothing = a$.
On a new cell, $\partial(\kappa\kappa c) + \kappa\partial(\kappa c) = 0 + \kappa(c - \kappa\partial c) = \kappa c$, since $\kappa$ applied twice is zero.
Now take any cycle $z$ of the cone, so $\partial z = 0$.
Then $z = \partial(\kappa z) + \kappa(\partial z) = \partial(\kappa z)$.
So $z$ is the boundary of $\kappa z$: every cycle of the cone bounds, including the cycles that run through the apex.

A [machine-checked proof](#the-machine-checked-core) of this, for the cone on any world, is in Chapter 20.

The same identity runs through calculus.
On a region shaped like a star, every closed differential form is exact: a field with zero curl is a gradient, a field with zero divergence is a curl.
This is **Poincaré's lemma**, and its proof builds an operator $\kappa$ from straight lines to the center, the cone construction, with $d\kappa +\kappa d=1$.
The discrete identity is the same statement with the boundary in place of the derivative.

The identity also shows why the attachment in the cone is allowed.
The boundary of $c - \kappa(\partial c)$ is $\partial c - \partial \kappa(\partial c) = \partial c - (\partial c - \kappa\partial\partial c) = 0$.

In calculus this is [Poincaré's lemma](https://en.wikipedia.org/wiki/Poincar%C3%A9_lemma), which Henri Poincaré used in 1886–87 and Vito Volterra proved in general in 1889.

### Maps between worlds

[]{.assumes a="grading empty"}

[Chapter 4](#maps-and-homotopy) defined a map as a matrix $\Phi$ with $D'\Phi = \Phi D$, showed that maps send holes to holes, and defined homotopy, all with the rule alone.
This section and the next two add what the empty cell and depth ask, and work the filled triangle.

**The empty cell** asks that a map keep it: $\Phi \varnothing =\varnothing '$.
**Depth** asks that a map of graded worlds send each cell to a chain of the same depth.

**A small world that shows it.**
Let the first world be the filled triangle and the second the same triangle.
The identity is a map.
So is the map $\Pi$ that sends every vertex to $v_0$, every edge and the face to 0, and $\varnothing$ to itself.
For an edge $e_{12}$, the boundary goes to $\Pi(v_2 - v_1) = v_0 - v_0 = 0$, which is the boundary of $\Pi e_{12} = 0$, so the two routes agree.
A machine check confirms $D\Pi = \Pi D$ on all eight cells.

*In standard terms:* a map of worlds is an augmentation-preserving **chain map**.

### Chain homotopy

[]{.assumes a="rule"}

Two maps are homotopic, as in [Chapter 4](#maps-and-homotopy), when some matrix $H$ satisfies $D'H + HD = \Phi - \Psi$.
In a graded world, $H$ is also asked to send each cell of the first world to a chain one depth higher in the second.
It uses the cells the second world already has; nothing new is built.

**A small world that shows it.**
In the filled triangle, the identity and the map $\Pi$ of the last section are homotopic.
Take $H$ to be the cone from $v_0$:

$$Hv_1 = e_{01}, \qquad Hv_2 = e_{02}, \qquad He_{12} = f_{012},$$

and zero on every other cell.
On $v_1$: $\partial(Hv_1) + H(\partial v_1) = (v_1 - v_0) + H\varnothing = v_1 - v_0$, which is $v_1 - \Pi v_1$.
On $e_{12}$: $\partial f_{012} + H(v_2 - v_1) = (e_{01} + e_{12} - e_{02}) + (e_{02} - e_{01}) = e_{12}$, which is $e_{12} - \Pi e_{12}$.
On the face: $0 + H(e_{01} + e_{12} - e_{02}) = f_{012}$, which is $f_{012} - \Pi f_{012}$.
The remaining cells check the same way, and a machine check confirms $DH + HD = 1 - \Pi$ as matrices.

The cone of the earlier section is the same thing on a larger scale: $\partial \kappa + \kappa\partial = 1$ says that, on the cone, the identity is homotopic to the zero matrix.
The zero matrix does not keep the empty cell, so it is not a map of worlds, but the algebra of the next section needs only that both matrices commute with the boundary.

![Two maps of the filled triangle that are homotopic](figures/two_maps_of_the_filled_triangle_that_are_homotopic.svg)

*Figure 5. Left: the identity. Middle: the map $\Pi$, which sends every vertex to $v_0$ and every edge and the face to 0. Right: the chain homotopy $H$, the cone from $v_0$, which sends $v_1$ to $e_{01}$, $v_2$ to $e_{02}$, and $e_{12}$ to the face, drawn in gold. $DH + HD = 1 - \Pi$ on all eight cells.*

*In standard terms:* $H$ is a **chain homotopy** between $\Phi$ and $\Psi$.

### Homotopy invariance

[]{.assumes a="rule"}

Homotopic maps send every hole to the same hole.
[Chapter 4](#maps-and-homotopy) proved it in one line: for a cycle $z$, $\Phi z - \Psi z = D'(Hz)$, a boundary.
With depth, it says more: each hole keeps its depth, and the two maps agree depth by depth.

**A small world that shows it.**
In the filled triangle, the identity is homotopic to $\Pi$, and $\Pi$ sends every cycle among the vertices and edges to a multiple of $v_0 - v_0 = 0$.
So the identity does too, up to boundaries: every cycle of the filled triangle bounds, and the filled triangle has no holes.

Continuous deformation is the source of this in topology.
Two maps that can be deformed into each other are homotopic, and a deformation between maps of cell complexes can be replaced by a chain homotopy built from cells that already exist.
That step, the **cellular approximation theorem**, is a theorem of topology, not of counting, and this book quotes it rather than proves it.

The cone is the special case in which the whole world is deformed to its apex.
That is why it has no holes.

In topology this is the statement that [homotopic](https://en.wikipedia.org/wiki/Homotopy) maps act the same way on holes.

### The cylinder

[]{.assumes a="rule empty"}

A map can also be drawn as a world of its own.

Take a map $\Phi$ from a world $X$ to a world $Y$.
The **cylinder** of $\Phi$ has every cell of $X$, every cell of $Y$, and, for each cell $c$ of $X$ other than $\varnothing$, a new cell $Hc$ that sweeps $c$ to its image:

$$\partial(Hc) = \Phi c - c - H(\partial c), \qquad H\varnothing = 0.$$

The empty cells of $X$ and $Y$ are identified, so the cylinder has one.
Rearranged, $\partial H + H\partial = \Phi - 1$ on the cells of $X$.

**A small world that shows it.**
Let $\Phi$ carry an edge $e_{01}$ to a second edge $e_{23}$, with $v_0 \mapsto v_2$ and $v_1 \mapsto v_3$.
The cylinder adds $Hv_0$, an edge from $v_0$ to $v_2$, and $Hv_1$, an edge from $v_1$ to $v_3$.
It adds $He_{01}$, a square, with boundary $e_{23} - e_{01} - Hv_1 + Hv_0$: across the top, back along the bottom, and up and down the sides.
The cylinder on an edge is a square.

The cylinder is also called the **prism**: on a triangle it is a triangular prism, and $H$ is what algebraic topology calls the prism operator.

**How to compute it.**
As for the cone: go up by depth, compute $\Phi c - c - H(\partial c)$, and attach it to $Hc$.

**What the cylinder shows, and what it does not.**
In the cylinder, every cycle $z$ of $X$ is homologous to $\Phi z$: they differ by the boundary of $Hz$.
That is a statement about the cylinder, a larger world with new cells.
It does not say that $z$ and $\Phi z$ were homologous before the new cells were added.
Every map has a cylinder, so if the cylinder proved homotopy invariance, every map would act on holes like the identity.
The next section shows that this is false.
Homotopy invariance needs the chain homotopy of the last section, built inside the worlds as they are.

*In standard terms:* this is the **mapping cylinder**, and $H$ is its prism operator.

### A world joined to itself

[]{.assumes a="rule empty"}

When $Y$ is $X$ itself, so that each cell is swept to its image in the same world, the construction changes the world.

**A small world that shows it.**
Take the circle with one vertex $v_0$ and one edge $e_{00}$, with $\partial e_{00} = 0$.
Its edge is a hole.

First let $\Phi$ be the identity.
The new cells are an edge $Hv_0$, with boundary $v_0 - v_0 - H\varnothing = 0$, and a face $He_{00}$, with boundary $e_{00} - e_{00} - H(\partial e_{00}) = 0$.
The world now has one vertex, two edges with zero boundary, and one face with zero boundary: the smallest torus, as [Chapter 10](#surfaces) builds it.
Reading it as a torus, with edges and a face, needs those dimensions given as data, as a cell complex has them; by computed depth all three new cells would sit at depth 0.
The holes, counted with no depth, are the same either way.

Now let $\Phi$ be the reflection, $\Phi e_{00} = -e_{00}$.
The new edge $Hv_0$ is as before, but the face now has boundary $\Phi e_{00} - e_{00} = -2e_{00}$.
That is the smallest Klein bottle of [Chapter 10](#surfaces).
In it, twice the loop $e_{00}$ bounds, a relation the circle never had.

The reflection is not homotopic to the identity on the circle: it reverses the circle's hole, sending $e_{00}$ to $-e_{00}$.
Joined to itself by the reflection, the circle becomes a new world in which $e_{00}$ and $-e_{00}$ are homologous, and that new world is a Klein bottle.

![The circle joined to itself by a map](figures/the_circle_joined_to_itself_by_a_map.svg)

*Figure 6. The circle has one vertex and one loop $e_{00}$. Joined to itself by the identity, it gains an edge $Hv_0$ and a face $He_{00}$ glued along $e_{00}$, $Hv_0$, $e_{00}$ backward, and $Hv_0$ backward: a torus. Joined by the reflection, the top side runs the other way, the face's boundary is $-2e_{00}$, and the result is a Klein bottle.*

*In standard terms:* a world joined to itself by $\Phi$ is the **mapping torus** of $\Phi$.

### When nothing is built over a fixed part

[]{.assumes a="rule empty"}

Sometimes a map fixes part of a world, and it is natural to build no cylinder there.
That can be done, with care.

Set $Hc = 0$ for the cells of a subworld that $\Phi$ fixes **cell by cell, boundaries included**.
Then the identity $\partial H + H\partial = \Phi - 1$ still holds there: on a fixed cell both sides are zero.

Fixing a cell alone is not enough.
Rotate a filled triangle by a third of a turn.
The face goes to itself, but each edge goes to the next one.
If $H f_{012} = 0$, the left side of the identity on $f_{012}$ is $H(\partial f_{012})$, a sum of squares joining each edge to the next, which is not zero.
The right side is $\Phi f_{012} - f_{012} = 0$.
The identity fails.

So build nothing over a part of the world only if the map leaves that whole part, all the way down, where it was.

*In standard terms:* the relative mapping cylinder collapses only over a subcomplex on which the map is the identity.

### Drawing a solid flat

[]{.assumes a="complex"}

The surface of a solid is a closed surface, and a closed surface cannot be drawn flat without a trick.
The trick, introduced by Victor Schlegel in 1886, is to look through one face.

Put your eye just outside one face of a convex solid, close enough that every other face is seen through it.
Project everything onto the plane of that face.
The chosen face becomes the outer boundary of the picture, and every other face is drawn inside it, without overlap.

**A small world that shows it.**
The tetrahedron of [Chapter 1](#no-loose-ends-1) is already drawn this way: the outer triangle $v_0 v_1 v_2$ is the face looked through, and $v_3$ sits inside it.
The cube becomes a square inside a square, with four quadrilaterals between them.

The picture keeps exactly what a world records: which cells meet which, and how.
It distorts lengths and angles, which a world does not record anyway.
So a Schlegel diagram is a faithful drawing of a world.
What it adds, the positions on the page, is for the reader's eye only.

*In standard terms:* a Schlegel diagram is a planar embedding of the boundary complex of a polytope minus one face.

### The Platonic solids built

[]{.assumes a="complex"}

The five Platonic solids are the convex solids whose faces are all the same regular polygon, with the same number meeting at every corner.
Each is a world: build its vertices, attach its edges, attach its faces, and, for the filled solid, attach one cell inside.

| solid | vertices | edges | faces |
|:---|---:|---:|---:|
| tetrahedron | 4 | 6 | 4 |
| cube | 8 | 12 | 6 |
| octahedron | 6 | 12 | 8 |
| dodecahedron | 20 | 30 | 12 |
| icosahedron | 12 | 30 | 20 |

![The five Platonic solids, turning and drawn flat](figures/the_five_platonic_solids_turning_and_drawn_flat.svg)

*Figure 7. Each solid turning slowly in space, with its hidden edges dashed, and below it the same solid drawn flat as a Schlegel diagram. In the flat drawing the shaded outer face is the face looked through; every other face appears inside it, with no two overlapping.*

![The five Platonic solids and their boundary matrices](figures/the_five_platonic_solids_and_their_boundary_matrices.svg)

*Figure 8. The five Platonic solids and their boundary matrices. Each matrix lists the empty cell, then the vertices, the edges, the faces, and the one cell inside, so every nonzero entry sits in a block just above the diagonal: blue for $+1$, red for $-1$. Gold lines separate the depths. Every matrix squares to zero. Hollow, each solid has one hole, of depth 2, as a sphere does; filled, it has none.*

For every row, vertices minus edges plus faces is 2.
That is **Euler's formula**, $V - E + F = 2$, which Euler stated in 1750.
[Chapter 8](#holes-depth-by-depth) shows that it is a statement about holes: the surface of a hollow solid is itself a hole of dimension 2, a closed surface that bounds nothing in the world.

**A small world that shows it.**
The cube's faces are squares, so each face is attached along a loop of four edges.
Each edge lies on exactly two faces, which run along it in opposite directions when both are turned outward.
So the six faces, added with outward signs, have boundary zero, and they can be filled by one solid cell: the filled cube.

The pairs in the table are telling.
The cube and the octahedron swap vertices and faces: 8 and 6, with 12 edges each.
So do the dodecahedron and the icosahedron.
The tetrahedron is paired with itself.
[Chapter 11](#duality) shows why: each is the other turned inside out, and its matrix is the other's transpose.

For more, see [regular polytopes](https://en.wikipedia.org/wiki/Regular_polytope) and [Poincaré duality](#poincaré-duality-of-holes).
