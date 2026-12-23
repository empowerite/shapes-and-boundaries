## 10. Surfaces

*Glue the sides of a square in pairs and you get a closed surface.*
*Every closed surface comes this way, and counting tells them all apart.*

### Gluing a square

[]{.assumes a="complex"}

Take a square and label its four sides.
Glue the sides in pairs, matching arrows, and the square closes up into a surface.

The instructions fit in one line, the **gluing word**: walk around the square and write down each side as you meet it, with an exponent $-1$ when you walk against its arrow.
For the torus, the word is $a\,b\,a^{-1}\,b^{-1}$: the top side runs the same way as the bottom, and the left the same way as the right.
The letters name pairs of sides of the square, not cells of a world; once the square is glued, each letter becomes one edge, and the world names it as every edge is named, by its ends.

As a world, the glued square has very few cells.
Each pair of glued sides becomes one edge.
Corners glued together become one vertex.
The square itself becomes one face, whose boundary is the gluing word read as a chain: each side with its sign.

**A small world that shows it.**
For the torus, all four corners become one vertex $v_0$.
The two pairs of sides become two edges, $e_{00}$ from $a$ and $e'_{00}$ from $b$, each running from $v_0$ to $v_0$.
The face's boundary is $e_{00} + e'_{00} - e_{00} - e'_{00} = 0$.

![Surfaces as small worlds](figures/surfaces_as_small_worlds.svg)

*Figure 14. Eight surfaces, each a square or an octagon with its sides glued. Sides of one color and one arrow pattern are glued so that their arrows match; black sides are not glued and form the surface's edge. Corners of one color become one vertex. Under each are the counts of cells, the boundary of the face, and the holes found by computation.*

::: {.demo card="glue" title="Live: gluing the sides of a square"}
Choose which sides of the square are glued together, and click a side to reverse its arrow.
Every choice closes up into a sphere, a torus, a Klein bottle, or a projective plane.

Beside the square are the boundary matrix of the world it makes, its gluing word, its Euler count, whether it can be oriented, and its holes.

Press Try it to start.
:::

*In standard terms:* a surface given as a polygon with side identifications, the **polygonal presentation** used in every classification proof.

### The cylinder and the torus

[]{.assumes a="complex"}

Glue only one pair of opposite sides, top to bottom with arrows matching.
The square rolls into a **cylinder**: a tube with two circles as its edges.
The other two sides stay unglued and form those two circles.
It is also a cylinder in the sense of [Chapter 6](#the-cylinder): that of the identity map of a circle.

Now glue the circles too, end to end with arrows matching.
The tube closes into a **torus**, the surface of a doughnut.

**A small world that shows it.**

| surface | vertices | edges | faces | holes of depth 1 | holes of depth 2 |
|:---|---:|---:|---:|:---|:---|
| cylinder | 2 | 3 | 1 | 1 | none |
| torus | 1 | 2 | 1 | 2 | 1 |

The cylinder's one hole is the loop around the tube.
The torus has two independent loops, around the tube and around the hole of the doughnut, and one closed surface, itself.

**How to compute it.**
Write $D_1$ from where each edge's ends were glued, and $D_2$ from the gluing word.
For the torus, $D_1 = 0$, since both edges start and end at $v_0$, and $D_2 = 0$, since each side appears once forward and once backward.
So every edge is a cycle, nothing bounds anything, and the holes are two in depth 1 and one in depth 2.

In physics the torus is the shape of [periodic boundary conditions](https://en.wikipedia.org/wiki/Periodic_boundary_conditions).

### The Möbius strip and the Klein bottle

[]{.assumes a="complex whole"}

Glue the top and bottom of the square with a flip: arrows opposite.
The square twists into a **Möbius strip**, found independently by Johann Listing and August Möbius in 1858.
Its edge is a single circle that runs around twice.

Now glue the strip's remaining sides as for the torus.
The result is a **Klein bottle**, described by Felix Klein in 1882.
It cannot be built in ordinary space without passing through itself, but as a world it is no harder than the torus.

**A small world that shows it.**
The torus and the Klein bottle differ in one sign.
Walking around the torus meets each side once forward and once backward, so the face's boundary is 0.
Walking around the Klein bottle meets one side, $e'_{00}$, forward both times, so

$$\partial f = 2e'_{00}.$$

| surface | vertices | edges | faces | depth 1 | depth 2 |
|:---|---:|---:|---:|:---|:---|
| Möbius strip | 2 | 3 | 1 | 1 hole | none |
| Klein bottle | 1 | 2 | 1 | 1 hole, and torsion of order 2 | none |

The Klein bottle's face no longer closes, so its depth 2 hole is gone.
In its place, $e'_{00}$ is a loop that bounds nothing while $2e'_{00}$ bounds the face: torsion, the hole only whole numbers see.

### The projective plane

[]{.assumes a="complex whole"}

Glue both pairs of opposite sides with a flip.
The word is $a\,b\,a\,b$.
The result is the **real projective plane**: the set of lines through the center of a ball, each meeting the sphere in two opposite points.

**A small world that shows it.**
Diagonally opposite corners are glued together, so the four corners become two vertices, $v_0$ and $v_1$.
The two pairs of sides become two edges between them, $e_{01}$ from $a$ and $e_{10}$ from $b$.
The face meets each edge twice in the same direction:

$$\partial f_{01} = 2e_{01} + 2e_{10}.$$

That is the world of [Chapter 8](#holes-depth-by-depth)'s torsion section: a circle with a face wrapped around it twice.
Its holes: none in depth 0, torsion of order 2 in depth 1, and none in depth 2.
Counted modulo 2: one hole in depth 1 and one in depth 2.

The projective plane is the simplest closed surface with no consistent sense of hand.
It is where [Chapter 8](#holes-depth-by-depth)'s torsion lives in nature.

For more, see the [real projective plane](https://en.wikipedia.org/wiki/Real_projective_plane).
The rotations of space form a [three-dimensional projective space](https://en.wikipedia.org/wiki/3D_rotation_group), and its loop of order 2 is why spinors exist, as [Chapter 15](#spinors) shows.

### Square forms

[]{.assumes a="complex"}

The glued squares above are the **square forms** of their surfaces: one square, with its sides glued.
They are small, but not always the smallest.
The torus and the Klein bottle cannot be built with fewer cells than one vertex, two edges, and one face.
The projective plane can: one vertex $v_0$, one edge $e_{00}$ from $v_0$ to $v_0$, and one face with $\partial f = 2e_{00}$, glued along the word $e_{00}\,e_{00}$.
The sphere can too: one vertex and one face with boundary 0, and no edges at all.
So the smallest form of every closed surface has a single vertex.

Square forms are economical and a little strange.
In the torus, both edges run from $v_0$ to $v_0$, so each edge's boundary is zero.
The face's boundary is zero too.
Read by depth alone, all three would sit at depth 0, with the vertex, although one is two-dimensional; that is why, as [Chapter 5](#order-depth-and-grading) says, these worlds are given their dimensions as data.

Square forms also need entries larger than 1.
The Klein bottle's $D_2$ has a 2 in it, and so does the projective plane's.
That is because the face's boundary runs along one edge twice in the same direction.

None of this is wrong.
A square form is a CW complex: cells glued along their boundaries, with dimension given as data.
But it hides the geometry: from the matrix alone, nothing says the face is a face.

| surface | square form: $V$, $E$, $F$ | smallest form: $V$, $E$, $F$ |
|:---|:---|:---|
| sphere | 3, 2, 1 | 1, 0, 1 |
| torus | 1, 2, 1 | 1, 2, 1 |
| projective plane | 2, 2, 1 | 1, 1, 1 |
| Klein bottle | 1, 2, 1 | 1, 2, 1 |

*In standard terms:* the minimal CW structure of a closed surface has one 0-cell, $2g$ 1-cells for an orientable surface of genus $g$ or $k$ for a sphere with $k$ crosscaps, and one 2-cell.

### Triangulated forms

[]{.assumes a="manifold whole"}

Cutting the square into triangles gives a **triangulated form** of each surface.
Every cell is then a simplex: every edge has two different ends, every face three different edges.
Every entry of $D$ is $-1$, 0, or 1, and depth agrees with dimension.

The cost is size.
The smallest triangulation of the torus has 7 vertices, 21 edges, and 14 triangles.
Every edge lies on exactly two triangles.

**A small world that shows it.**
Number the vertices $0$ to $6$.
The 14 triangles are $\{i, i+1, i+3\}$ and $\{i, i+2, i+3\}$ for $i = 0, \ldots, 6$, with numbers taken modulo 7.

**How to compute it.**
Build $D_1$ and $D_2$ with the sign rule of [Chapter 1](#no-loose-ends-1), and compute the holes by Smith normal form.
The computer finds two holes in depth 1 and one in depth 2, the same as for the square form.

*In standard terms:* a triangulation is a simplicial complex homeomorphic to the surface; in this one, every two of the 7 vertices are joined by an edge.

### Invariance under subdivision

[]{.assumes a="complex whole"}

The smallest torus and the triangulated torus have different cells and different matrices, of sizes 5 and 43.
They have the same holes.

It is a theorem: **subdividing a world does not change its holes.**
Cut an edge in two at a new vertex, or cut a face in two along a new edge, or cone a cell from a new center vertex.
The new world's holes, counted over the whole numbers, are the old world's holes.

**A small world that shows it.**
Cut the edge $e_{01}$ of the hollow triangle at a new vertex $v_3$, into $e_{03}$ and $e_{31}$.
The world now has four vertices and four edges.
The Betti number is $4 - 1 - 3 = 0$ in depth 0, and $4 - 3 - 0 = 1$ in depth 1: still one loop.

::: {.demo card="cut" title="Live: cutting a shape, and counting again"}
Pick a shape.
Click an edge to cut it in two, or a face to cut it into triangles from a new vertex at its center.

The numbers of vertices, edges, and faces grow with every cut.
Their alternating sum, the number of pieces, and the number of loops that bound nothing stay where they started.

Press Try it to start.
:::

*Why.*
Two maps carry holes back and forth between the coarse world $X$ and its subdivision $X'$.

- **Subdividing, $S$.** Each cell of $X$ goes to the sum of the pieces it was cut into, with matching orientations. For the cut edge, $S e_{01} = e_{03} + e_{31}$. This is a map of worlds: cutting and then taking the boundary gives the same as taking the boundary and then cutting, because the inner pieces of a cut cell cancel in pairs.
- **Approximating, $T$.** Send each new vertex to one vertex of the smallest old cell that contains it, and each new cell to the old cell it lands on, or to 0 if it collapses. A new edge cut across an old face, between two old vertices, lands on no single old cell: send it to a path of old edges between the same two ends. For the cut edge, send $v_3$ to $v_0$; then $e_{03}$ collapses to 0, and $e_{31}$ goes to $e_{01}$.

Going down and back up changes nothing: $TS = 1$ on $X$.
For the cut edge, $TS e_{01} = T e_{03} + T e_{31} = 0 + e_{01}$.
Going up and back down is not the identity on $X'$, since it moves $v_3$ to $v_0$, but it is homotopic to the identity in the sense of [Chapter 6](#building-worlds).
Here the chain homotopy sends $v_3$ to $e_{03}$, and the check is a few lines: on $v_3$, $\partial(Hv_3) + H\varnothing = v_3 - v_0 = v_3 - ST v_3$.
In general it is built cell by cell inside the cells of $X$, each of which has no holes once subdivided, and that is enough to fill in each step.
So $S$ and $T$ carry holes to holes, each undoing the other, and the two worlds have the same holes.
This is the argument of every textbook, from Poincaré's own to Munkres', and the step that builds $H$ cell by cell is called the method of **acyclic carriers**.

A machine check computed the holes before and after every subdivision used in this book, and they agree.

This is what makes the counts **topology** and not bookkeeping.
Two worlds that differ by subdivision describe the same shape.
Renaming the cells, which [Chapter 7](#renaming-and-counting-worlds) treats, is a much finer relation: two worlds related by renaming have the same number of cells.

The map $T$ is a simplicial approximation, the tool of L. E. J. Brouwer (1911–12).

*In standard terms:* simplicial and cellular homology are invariant under subdivision, which is how they compute the homology of the underlying space.

### One shape, many worlds

[]{.assumes a="complex"}

Subdivision invariance says that a world and its subdivisions have the same holes.
That is not yet the statement that holes belong to a shape.

The gap is this.
A shape can be cut into cells in many ways.
Two such worlds need not have a common subdivision: there are spaces with two triangulations that no amount of further cutting makes the same.
John Milnor gave the first examples in 1961, refuting a conjecture, the **Hauptvermutung**, that had stood since 1908.
So subdivision alone cannot show that two triangulations of one space give the same holes.

They do, and the proof goes through a definition of holes that uses no cells at all.
James Alexander proved in 1915 that the holes of a triangulated space do not depend on the triangulation.
Today the standard route is **singular homology**, set out by Samuel Eilenberg in 1944: it counts holes using every continuous map of a simplex into the space, so there is no choice of cells to make, and it agrees with the holes of every cell structure.
That theorem is topology, not counting, and this book uses it without proof.

For surfaces there is one more fact behind the classification below: every surface can be triangulated, proved by Tibor Radó in 1925.
In three dimensions Edwin Moise proved the same in 1952.
In four and more dimensions it fails: there are spaces that look like ordinary space near each point and cannot be triangulated.
In dimension 4, Michael Freedman's $E_8$ manifold of 1982 is one, by an invariant of Andrew Casson's; in every dimension from 5 up, Ciprian Manolescu proved in 2016 that such spaces exist.
They can still be cut into cells of a looser kind: every compact manifold of dimension other than 4 has a CW structure (Robion Kirby and Laurence Siebenmann, 1969), and whether every 4-manifold has one is open.

**A small world that shows it.**
The square torus with 5 cells and the 7-vertex torus with 43 are never related by subdivision in this book.
Each has two holes in depth 1 and one in depth 2.
That they must agree is Alexander's theorem; that they do agree is a computation anyone can repeat.

*In standard terms:* homology is a topological invariant (Alexander 1915; singular homology, Eilenberg 1944); the Hauptvermutung fails for complexes (Milnor 1961); surfaces and 3-manifolds are triangulable (Radó 1925, Moise 1952); some manifolds are not (Freedman 1982 with Casson; Manolescu 2016), though outside dimension 4 every compact manifold is a CW complex (Kirby–Siebenmann 1969).

### Renaming is not topology

[]{.assumes a="complex"}

Renaming and subdivision are different relations, and the difference is large.

Renaming keeps the number of cells: two worlds related by renaming have matrices of the same size.
Subdivision changes the number of cells and keeps the holes.
The square torus, with 5 cells, and the 7-vertex torus, with 43, are not related by renaming.
They describe one shape, by Alexander's theorem in the last section; this book does not show a common subdivision of the two.

So there are three relations, from fine to coarse.

| relation | what it keeps |
|:---|:---|
| renaming | the whole matrix, up to order and signs |
| subdivision | the piecewise-linear shape: holes, orientability, and more |
| any integer change of basis | size, rank, and torsion |

Topology lives near the middle.
If one world can be subdivided into a renaming of a subdivision of the other, the two describe the same shape.
The converse holds for surfaces and for 3-manifolds (Radó, Moise), and it fails for complexes in general (Milnor, in the last section).

*In standard terms:* combinatorial (PL) equivalence of complexes; for surfaces and 3-manifolds it coincides with homeomorphism.

### What makes a surface

[]{.assumes a="manifold"}

Not every world is a surface.
A **closed surface** is a world in which every small piece looks like a piece of the plane.

For surfaces the condition is local and can be checked cell by cell.

1. **Each edge lies on exactly two faces, counted with multiplicity.** Two faces meeting along an edge make a strip of plane; three would make a fin, and one would make an edge of the surface. In a square form one face can meet an edge twice, and that counts as two.
2. **The faces around each vertex form one disc.** Going around a vertex, from face to face across shared edges, you must pass every face at that vertex and come back to where you started.

A surface **with boundary**, such as the cylinder or the Möbius strip, allows edges on one face only; those edges make up its boundary.

**A small world that shows it.**
In the 7-vertex torus, each of the 21 edges lies on exactly two of the 14 triangles.
Around each vertex there are 6 triangles, and they close up into one disc.

**How to compute it.**
For a world built from triangles, count the nonzero entries in each row of $D_2$: each must be 2, or 1 for a boundary edge.
For a square form, add the absolute values of the entries in each row instead, since one face can meet an edge twice: the row of $e'_{00}$ in the Klein bottle holds a single entry, 2.
For each vertex, list the faces that contain it and the edges between them, and check that they form one cycle.

The cell with four ends from [Chapter 3](#cells-and-the-boundary-matrix) fails at once: it has no faces at all, and no point near its ends looks like a line.

The same conditions, one dimension up, define a solid with no edge: every face lies on exactly two solids, and the cells around each vertex form one ball.
In general a world in which every small piece looks like a piece of ordinary space of dimension $n$ is an **$n$-manifold**; it is **closed** when it is finite and has no edge.
A closed surface is a closed 2-manifold.

**Higher up, the check is harder, and duality needs less.**
In a triangulated world of dimension $n$, the test is on **links**: the link of a cell is what sits opposite it in the simplices that contain it, and the world is a combinatorial manifold when every link of a vertex is a sphere of dimension $n - 1$.
So the check needs a way to recognize spheres.
For links of dimension 2 the classification of surfaces gives one, and for links of dimension 3 Hyam Rubinstein and Abigail Thompson gave one in 1994–95; for dimension 4 it is open, and from dimension 5 up no algorithm can exist, by a theorem of Sergei Novikov (in Ivan Volodin, Vladimir Kuznetsov, and Anatoly Fomenko, 1974).
So "checked cell by cell" holds for surfaces, solids, and worlds of dimension 4, is open in dimension 5, and fails from dimension 6 up.

A weaker condition is checkable from $D$ alone: that every link have the holes of a sphere.
A world that meets it is a **homology manifold**, and Poincaré duality of [Chapter 11](#poincaré-duality-of-holes) holds for it.
Not every homology manifold is a manifold: the suspension of Poincaré's sphere of [From loops to holes](#from-loops-to-holes), below, two cones on it glued along their bases, is a homology manifold of dimension 4 whose two cone points have links that are not spheres.

*In standard terms:* a simplicial complex is a closed surface exactly when the **link** of every vertex is a circle: the edges and vertices opposite the vertex in its triangles.
Homology manifolds and Novikov's unrecognizability of $S^n$ for $n \ge 5$.

### Orientable

[]{.assumes a="manifold"}

A surface is **orientable** when its faces can each be given a direction of turning so that every edge is run along in opposite directions by its two faces.

**What it means.**
Pick a sense of turning on one face, clockwise say.
Carry it across an edge to the next face, so that the shared edge is run in opposite directions.
Carry it on, face by face.
If you can cover the surface without ever arriving at a face with the opposite sense, the surface is orientable: it has a consistent sense of hand.

**A small world that shows it.**
On the torus, the carried sense never conflicts.
On the Möbius strip, carry the sense once around the strip and it comes back reversed.
A left hand slid once around a Möbius strip returns as a right hand.

**How to compute it.**
Do what the definition says.
Give one face a direction of turning, and visit its neighbors across each edge.
Give each new neighbor the direction that runs the shared edge the opposite way.
When an edge leads to a face that already has a direction, compare the two.
A single conflict means that the surface cannot be oriented.
If there is none, the signs are an orientation, and the faces added with those signs have boundary zero.
Each edge is crossed once.

Orientability is **intrinsic**: it is decided by the surface alone.
Whether a surface has one side or two is a different question, which depends on the space it sits in.
A Möbius strip in ordinary space happens to have one side, but the property that counts is that it cannot be oriented.

*In standard terms:* an orientation of a manifold is a coherent choice of orientation of its top cells.

### Counting orientability

[]{.assumes a="manifold whole"}

Orientability can be counted.

[Chapter 8](#which-numbers-you-count-with) found that the projective plane has a hole in depth 2 when it is counted modulo 2, and none over the whole numbers.
The extra hole looks like a mistake, but it is real, and comparing the two counts answers a question.
Modulo 2 every sign disappears, since $-1 = +1$, so counting modulo 2 is counting with no orientation at all.

**How to compute it.**
For a connected closed surface, compute the top hole twice: over the whole numbers and modulo 2.

| surface | top hole over whole numbers | top hole modulo 2 | orientable |
|:---|:---|:---|:---|
| sphere | 1 | 1 | yes |
| torus | 1 | 1 | yes |
| two-holed torus | 1 | 1 | yes |
| Klein bottle | none | 1 | no |
| projective plane | none | 1 | no |

The surface is orientable exactly when its top hole shows over the whole numbers.

*Why.*
Modulo 2 there are no signs, so the sum of all faces is always a cycle: each edge is met twice, and two is zero.
Over the whole numbers, the sum of all faces with chosen signs is a cycle exactly when every edge is met once with each sign: exactly when the signs form an orientation.

**A small world that shows it.**
For the Klein bottle, $\partial f = 2e'_{00}$, which is zero modulo 2 and not zero over the whole numbers.

This count is a test, not an object.
It says whether the obstruction to orientability vanishes, and the obstruction itself has a name: the **first Stiefel–Whitney class**, $w_1$.
It can be written down on the cells.

Give each face a sense of turning, any one.
Then give each edge a 1 if its two faces carry it the same way, and a 0 if they carry it in opposite directions.
Call that record $w_1$.
Now walk from face to face across edges, and come back to the face you started on.
The sum of the record along the walk, modulo 2, is 1 exactly when the walk brings a sense of turning back reversed.
Changing the chosen sense on one face flips the record on every edge it shares with a different face, and leaves the sum along every closed walk the same.
So the record depends on the choices, and its sums around closed walks do not; that is what makes it a class.
The surface is orientable exactly when some choice makes the record zero on every edge.

**A small world that shows it.**
In the Klein bottle's square form, the one face meets $e_{00}$ once each way and $e'_{00}$ twice the same way.
So $w_1$ is 0 on $e_{00}$ and 1 on $e'_{00}$.
The walk from the face across $e'_{00}$ back to itself sums to 1: it reverses the hand.
In the torus every edge is met once each way, and $w_1$ is zero everywhere.

A closed walk from face to face is a loop in the dual world of [Chapter 11](#duality), so $w_1$ is a value on the edges of the dual world.
[Chapter 15](#spinors) meets the second class, $w_2$, which decides whether spinors can live on a shape.

*In standard terms:* a connected closed $n$-manifold has $H_n(M; \mathbb{Z}/2) = \mathbb{Z}/2$ always, and $H_n(M; \mathbb{Z}) = \mathbb{Z}$ exactly when it is orientable; $w_1(M) \in H^1(M; \mathbb{Z}/2)$ is the obstruction, represented by the orientation cocycle on the dual cell structure, and the count above tests whether $w_1 = 0$.

### Euler count and genus

[]{.assumes a="manifold"}

For a closed surface with $V$ vertices, $E$ edges, and $F$ faces, the Euler count of [Chapter 8](#holes-depth-by-depth), left in its familiar form without the empty cell, is

$$\chi = V - E + F.$$

**A small world that shows it.**

| surface | vertices | edges | faces | $\chi$ |
|:---|---:|---:|---:|---:|
| sphere | 2 | 1 | 1 | 2 |
| torus | 1 | 2 | 1 | 0 |
| two-holed torus | 1 | 4 | 1 | $-2$ |
| projective plane | 2 | 2 | 1 | 1 |
| Klein bottle | 1 | 2 | 1 | 0 |
| 7-vertex torus | 7 | 21 | 14 | 0 |

The first five are single polygons with their sides glued: the sphere here is the two-sided polygon $a\,a^{-1}$, whose square form, with 3 vertices, 2 edges, and 1 face, gives the same count.
The two tori agree, as invariance under subdivision requires.

For an orientable surface, the **genus** $g$ counts its handles: 0 for the sphere, 1 for the torus, 2 for the two-holed torus.
Then $\chi = 2 - 2g$, and the surface has $2g$ independent loops: $\beta_1 = 2g$.
Bernhard Riemann measured the same thing by cutting, in 1857: a closed surface of genus $g$ can be cut along $g$ closed curves that do not meet without falling apart, and not along $g + 1$.

**How to compute it.**
Count the cells, then test orientability.
If the surface is orientable, $g=(2-\chi )/2$; if not, it is a sphere with $k=2-\chi$ crosscaps.
The 7-vertex torus has $7-21+14=0$ and is orientable, so $g=1$.
Two numbers, found by counting, name any connected closed surface.

*In standard terms:* $\chi = 2 - 2g$ for orientable closed surfaces, and $\chi = 2 - k$ for the connected sum of $k$ projective planes.

### Classification

[]{.assumes a="manifold"}

Two numbers tell every connected closed surface apart: whether it is orientable, and its Euler count.

- An orientable closed surface is a sphere with $g$ handles, for some $g \ge 0$, and $\chi = 2 - 2g$.
- A non-orientable closed surface is a sphere with $k$ crosscaps, for some $k \ge 1$, and $\chi = 2 - k$. One crosscap gives the projective plane; two give the Klein bottle.

A **handle** is a torus sewn in: cut a small disc out of the sphere and out of a torus, and glue the two along the circles left behind.
A **crosscap** is a Möbius strip sewn in the same way, along its one boundary circle.
Sewing two surfaces together along such circles is their **connected sum**, written $\#$: the two-holed torus, a sphere with two handles, is $T \# T$, and the Klein bottle is the projective plane twice, $P \# P$.

For a surface with boundary, add a third number: how many circles its boundary has.
The cylinder and the Möbius strip both have $\chi = 0$; the cylinder is orientable with two boundary circles, and the Möbius strip is not orientable, with one.

**How to compute it.**
Count orientability as in the section before last.
Count $\chi$ from the numbers of cells.
Count the boundary circles from the edges that lie on only one face.
Those three numbers name the surface.

This is a theorem, and it means the counts in this chapter are complete.
No two different surfaces share all three.

*In standard terms:* the classification theorem for compact surfaces.
Möbius (1863) and Camille Jordan (1866) classified the orientable ones, Walther von Dyck (1888) added the non-orientable ones, Max Dehn and Poul Heegaard gave the combinatorial proof in 1907, and Henry Brahana completed it rigorously in 1921; Tibor Radó's theorem of 1925, that every surface can be triangulated, makes it a classification of all compact surfaces.

### Normal forms

[]{.assumes a="manifold"}

Every closed surface can be glued from one polygon whose word takes one of three standard shapes.

| surface | normal form of the word |
|:---|:---|
| sphere | $a\,a^{-1}$ |
| orientable, genus $g$ | $a_1 b_1 a_1^{-1} b_1^{-1} \cdots a_g b_g a_g^{-1} b_g^{-1}$ |
| non-orientable, $k$ crosscaps | $c_1 c_1 \, c_2 c_2 \cdots c_k c_k$ |

The torus is $a\,b\,a^{-1}b^{-1}$, the two-holed torus is an octagon, the projective plane is $c\,c$, and the Klein bottle is $c_1 c_1 c_2 c_2$.

**What it means.**
Any gluing word can be brought to one of these by cutting the polygon along a diagonal and regluing the pieces along a side.
Each step changes the cells and keeps the surface.
The steps are the moves of the classification proof.

**How to compute it.**
The normal form can be read off the counts without doing the cutting: orientability chooses the shape, and $\chi$ gives $g$ or $k$.
For the Klein bottle word $a\,b\,a^{-1}\,b$: it is not orientable, since $b$ appears twice with the same sign, and $\chi = 0$, so $k = 2$, and its normal form is $c_1 c_1 c_2 c_2$.

*In standard terms:* the canonical polygonal presentations of closed surfaces.

### Loops up to deformation

[]{.assumes a="complex"}

There is a finer way to count loops than homology: keep track of the order in which they are traveled.

**What it means.**
Two loops starting and ending at one point are the same if one can be deformed into the other.
Loops can be followed one after another.
The loops at a point, up to deformation, form a group, the **fundamental group**, introduced by Henri Poincaré in 1895.
Unlike holes, loops need not commute: going around $a$ then $b$ can differ from going around $b$ then $a$.

**How to compute it.**
The gluing word gives it directly.
Each edge of the square form is a generator.
The face's boundary word is the one relation: traveling around the face is the same as staying put.

**A small world that shows it.**
For the torus, the generators are the loops $e_{00}$ and $e'_{00}$, and the relation is $e_{00}\,e'_{00}\,e_{00}^{-1}{e'_{00}}^{-1} = 1$, which says $e_{00}\,e'_{00} = e'_{00}\,e_{00}$.
So the loops on a torus commute, and the fundamental group is pairs of whole numbers: how many times around each way.
For the projective plane, there is one generator after the two vertices are joined, and the relation says that going around twice is staying put: a group of order 2.
For the two-holed torus, the loops do not commute.

*In standard terms:* $\pi_1$ of a CW complex has one generator for each 1-cell outside a spanning tree and one relation for each 2-cell.

### From loops to holes

[]{.assumes a="complex"}

The fundamental group and the holes of depth 1 are close relatives.

**What it means.**
Take the fundamental group and declare that all loops commute: $a\,b = b\,a$ for every pair.
What remains is the group of holes of depth 1.
In the world's matrix language, this is exactly what writing the face's boundary as a chain does: a chain adds its edges, and addition does not care about order.

**A small world that shows it.**
For the two-holed torus, the word $a_1 b_1 a_1^{-1} b_1^{-1} a_2 b_2 a_2^{-1} b_2^{-1}$ becomes, as a chain, $a_1 + b_1 - a_1 - b_1 + a_2 + b_2 - a_2 - b_2 = 0$.
So $D_2 = 0$, and the four edges are four independent holes of depth 1, while the fundamental group is not commutative.

**The warning.**
Holes can miss what loops see.
In 1904, in the fifth complement to *Analysis situs*, Poincaré built a three-dimensional shape with exactly the holes of a sphere and a fundamental group of 120 elements.
Its loops cannot all be shrunk, but every loop's commuting shadow is a boundary.
Holes are a coarse summary of shape, and the counts of holes computed from a matrix are only that summary; for a regular world the matrix itself fixes much more ([Chapter 13](#what-a-world-fixes)).

*In standard terms:* the Hurewicz theorem, $H_1 \cong \pi_1^{\mathrm{ab}}$ for connected spaces; the Poincaré homology sphere.

### Riemann surfaces

[]{.assumes a="manifold smooth"}

A **Riemann surface** is a surface on which complex numbers make sense locally: each small piece is a piece of the complex plane, and pieces overlap by maps that complex calculus can differentiate.

**What it means.**
Riemann introduced them in the 1850s to make sense of functions like $\sqrt{z}$, which take two values at each point.
Glue two copies of the plane, cut along a line, crosswise, and $\sqrt{z}$ becomes an ordinary function on the glued surface.

Every compact Riemann surface is an orientable closed surface, so it is a sphere with $g$ handles.
The genus is its main topological invariant, and it controls much of its analysis: for instance, the number of independent holomorphic differentials on it is $g$, half of $\beta_1$.

**What a world sees.**
A world sees the genus: it is half of $\beta_1$, read from $D$.
It does not see the complex structure, which is extra data in the same way that lengths and angles are.
[Part IV](#part-iv.-geometry-added) says what such extra data adds.

For more, see [Riemann surface](https://en.wikipedia.org/wiki/Riemann_surface).

### Flows and the Euler count

[]{.assumes a="manifold smooth"}

Draw a flow on a surface: an arrow at each point, varying smoothly.
Where the arrow vanishes, the flow has a **zero**.
Each zero has an **index**: how many times the arrow turns as you walk once around the zero.
A source or a sink has index $+1$; a saddle has index $-1$.

**What it means.**
The indices of the zeros always add up to the Euler count.
On a sphere, any flow has zeros with indices adding to 2: you cannot comb a hairy ball flat.
On a torus they add to 0, and a flow with no zeros at all exists.
This is the **Poincaré–Hopf theorem**.

The next section gives its discrete form, which needs much less.

*In standard terms:* the Poincaré–Hopf theorem (Henri Poincaré, 1885, for surfaces; Heinz Hopf, 1926, in every dimension).

### Discrete flows

[]{.assumes a="grading"}

Robin Forman gave a discrete form of the Poincaré–Hopf theorem in 1998, and it needs no surface and no smoothness, only a grading.
A **discrete flow** pairs some cells with cells one depth up in their coboundary, each cell in at most one pair, with no closed paths of pairs.
Each pair must be joined by an entry $\pm 1$ of $D$: in a simplicial world every entry is, and in a general world only such pairs can be canceled.
The unpaired cells are **critical**.
The alternating count of the critical cells equals the Euler count.

**A small world that shows it.**
In the hollow triangle, pair $\varnothing$ with $v_0$, $v_1$ with $e_{01}$, and $v_2$ with $e_{12}$.
Only $e_{02}$ is unpaired: one critical cell of depth 1.
The reduced Euler count is $-1 + 3 - 3 = -1$, and the critical count is $-1$.

**How to compute it.**
Choose the pairs greedily, cell by cell, checking for closed paths.
The fewer critical cells remain, the closer their count comes to the Betti numbers themselves.

**Beyond grading.**
Canceling a pair joined by an entry $\pm 1$ is a change of cells that whole numbers can undo, the same move as the pairs of [Chapter 4](#every-world-is-pairs-and-singles).
For any based chain complex, not only one that comes from cells, this is **algebraic discrete Morse theory**, of Manoj Chari (2000), Dmitry Kozlov (2005), Emil Sköldberg (2006), and Michael Jöllenbeck and Volkmar Welker (2009).
The cancellation step itself uses no grading at all, so it applies to every world of [Chapter 4](#what-the-rule-alone-gives); what the grading adds is the alternating count.

*In standard terms:* discrete Morse theory (Forman 1998) and its algebraic form; the weak Morse inequalities.
