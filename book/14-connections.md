## 14. Connections

*Put a group element on every edge, and the coboundary learns to turn.*
*Its square is no longer zero: it is curvature, acting point by point.*

### Two letters

[]{.assumes a="grading"}

Before connections arrive, a word about letters.
This book uses two letters for two different things.

- $D$ is the **boundary matrix**: it looks down, from a cell to its boundary, and $D^2 = 0$ always.
- $\nabla$ is the **covariant derivative**: it looks up, from values on cells to values one depth up, twisted by a connection, and $\nabla^2$ is curvature.

With no connection, $\nabla$ is the plain coboundary $D^{\top}$.

Physics texts often write $D_\mu$ for the covariant derivative.
This book does not, to keep the boundary matrix's letter for the boundary.

*In standard terms:* $\partial$ for the boundary, $d$ or $\nabla$ for the derivative.

### A group on each edge

[]{.assumes a="group grading empty"}

So far a value on a vertex is a number, and comparing the values at two ends of an edge means subtracting them.
That assumes the two numbers live in the same place.

Often they do not.
An arrow at one point of a sphere and an arrow at another point lie in different tangent planes.
A quantum phase at one point and a phase at another are measured against different references.
To compare them, something must carry one to the other.

A **connection** on a world puts an element $U_e$ of a group on each edge $e$.
It says how to carry a value from one end of the edge to the other.
The group might be rotations of the plane, for arrows on a surface, or phases $e^{i\theta}$, for electromagnetism, or larger groups of matrices, for the strong and weak forces.

**A small world that shows it.**
On the hollow triangle, put a rotation of the plane on each edge: $U_{01}$, $U_{12}$, $U_{02}$.
A value at each vertex is now an arrow in the plane.
To compare the arrow at $v_1$ with the one at $v_0$, rotate it by $U_{01}$ first.

Kenneth Wilson used exactly this structure in 1974 to put the strong force on a lattice: a group element on every link.

*In standard terms:* a discrete connection, or **lattice gauge field**, with link variables $U_e \in G$.

### Parallel transport

[]{.assumes a="group grading empty"}

Carrying a value along a path, edge by edge, is **parallel transport**.

The convention in this book: for an edge $e$ from $s$ to $t$, the element $U_e$ carries a value at $t$ to $s$.
Along a path of several edges, multiply their elements in order.
Running an edge backward uses the inverse, $U_e^{-1}$.

**A small world that shows it.**
On the hollow triangle, carry an arrow from $v_2$ to $v_0$ along $e_{12}$ and then $e_{01}$: apply $U_{12}$, then $U_{01}$, for a total of $U_{01}U_{12}$.
Along the direct edge $e_{02}$ instead: $U_{02}$.
The two routes need not agree.

**How to compute it.**
Multiply the edge elements along the path, from the starting end to the finishing end, inverting each element on an edge walked backward.

In the continuum this is [parallel transport](https://en.wikipedia.org/wiki/Parallel_transport) along curves.

### Holonomy

[]{.assumes a="group grading empty"}

Carry a value once around a closed loop and back to where it started.
It may come back changed.
The change is the loop's **holonomy**.

**A small world that shows it.**
Around the loop $v_0 \to v_1 \to v_2 \to v_0$ of the triangle, the holonomy based at $v_0$ is

$$\operatorname{hol} = U_{01}\, U_{12}\, U_{02}^{-1}.$$

If the three are rotations by angles $a$, $b$, $c$, the holonomy is rotation by $a + b - c$.
An arrow carried around comes back turned by that angle.

**What it means.**
On a smooth surface, an arrow carried around a small loop comes back turned by the curvature enclosed.
On a sphere, carry an arrow around a triangle with three right angles, one eighth of the sphere: it comes back turned by a right angle.
On a flat plane it comes back unchanged.

In Regge's geometry the curvature sits on the hinges, and the holonomy around a hinge is a rotation by the hinge's deficit angle.
The Aharonov–Bohm effect of 1959 makes holonomy visible: an electron passing around a solenoid picks up a phase from a field that is zero everywhere on its path.

**How to compute it.**
Multiply the edge elements in order around the loop, with the inverse of each edge walked backward.

**At scale.**
The order of the factors matters, but the grouping does not, because multiplication in a group is associative.
So a long loop need not be multiplied one edge after another.
Multiply the edges in neighboring pairs, all at once; then multiply those products in pairs; and so on.
A loop of a million edges takes 20 rounds.

![A loop's product, one after another and in pairs](figures/a_loop_s_product_one_after_another_and_in_pairs.svg)

*Figure 20. Eight edge elements around a loop. Left: multiplied one after another, seven rounds. Right: multiplied in pairs, three rounds. The order of the factors from left to right is the same, so the holonomy is the same, whether or not the group is commutative.*

A slightly longer version gives every partial product as well, which is the transport from the start of the loop to each of its vertices (Richard Ladner and Michael Fischer, 1980; Daniel Hillis and Guy Steele, 1986).

*In standard terms:* the holonomy of a connection around a loop; Wilson's plaquette variable and the Wilson loop.

::: {.demo card="holonomy" title="Live: carrying an arrow around a triangle"}
Each edge of the triangle carries a rotation.
Choose the three angles, then carry an arrow from v₀ around the loop and back.

It comes back turned by the holonomy: the first angle plus the second minus the third, because the last edge is walked backward.
Change the frames at the vertices and watch the three angles change while the holonomy stays the same.

Press Try it to start.
:::

### Changing frames

[]{.assumes a="group grading empty"}

The numbers on the edges depend on how values are measured at each vertex.
Change the reference at each vertex, and the numbers change, while nothing physical does.

**What it means.**
Choose a group element $g_x$ at each vertex $x$: a new frame there.
A value $\psi$ at $x$ becomes $g_x\psi$.
To keep comparisons the same, each edge from $s$ to $t$ changes too:

$$U_e \;\to\; g_s\, U_e\, g_t^{-1}.$$

This is a **gauge change**.

**A small world that shows it.**
The holonomy around the triangle changes from $\operatorname{hol}$ to $g_0\,\operatorname{hol}\,g_0^{-1}$: the same rotation, seen in the new frame at $v_0$.
For rotations of the plane, which commute, it does not change at all.
That is why holonomy is physical and the edge numbers are not.

*In standard terms:* gauge transformations; the holonomy is gauge covariant, and its trace is gauge invariant.

### Bundles, in one paragraph

[]{.assumes a="group grading empty"}

[Chapters 14](#connections) to [16](#fields) use the word **bundle**, and on a world it means very little.
A **principal bundle** with group $G$ is the continuum's way of saying that every point has a space of frames, all related by $G$, with no frame preferred.
On a world, a choice of frame at each vertex is a **trivialization**, and the element $U_e$ on an edge is the **transition** from the frame at one end to the frame at the other; a change of frames is the gauge change of the last section.
An **associated bundle** is what the values live in: a vector space on which $G$ acts, such as the three complex numbers of a quark field, carried from vertex to vertex by $U_e$.
A **section** is a value at every vertex, and a connection is exactly the $U_e$.
A bundle over a single cell is always trivial, so on a world the frames and the $U_e$ carry everything the book needs, which is why it can do without the word until physics uses it.
How the topological type of a continuum bundle, such as the one around a magnetic monopole, shows up on a lattice is the subject of the lattice monopoles of [Chapter 16](#lattice-monopoles).

*In standard terms:* principal $G$-bundles, associated vector bundles, sections, and connections; lattice gauge fields as transition data on edges.

### The twisted coboundary

[]{.assumes a="group grading empty"}

The coboundary of [Chapter 9](#values-on-cells) compares values at an edge's two ends by subtracting.
With a connection, carry first, then subtract.

$$(\nabla\psi)(e) = U_e\,\psi(t) - \psi(s).$$

That is the **covariant difference**: the twisted coboundary on vertices.
In matrix terms, it is $D_1^{\top}$ with each $+1$ replaced by the edge's group element.

On a face, sum the values on its edges, each carried to a common corner first.
For the face $f_{012}$, with $v_0$ as the corner,

$$(\nabla\omega)(f_{012}) = \omega(e_{01}) + U_{01}\,\omega(e_{12}) - \omega(e_{02}).$$

The same rule works for a cell of any depth.
Give each simplex its first corner as its **base**: $v_0$ for $[v_0 v_1 \dots v_k]$.
A value on a simplex lives at its base.
The twisted coboundary of a value $\omega$ on $k$-simplices is, on a $(k+1)$-simplex $\sigma$,

$$(\nabla\omega)(\sigma) = \sum_{i=0}^{k+1} (-1)^i\, T_i\, \omega\bigl([v_0 \dots \widehat{v_i} \dots v_{k+1}]\bigr),$$

where $T_i$ carries a value from the face's base to $\sigma$'s base.
Every face except the first has base $v_0$, so $T_i = 1$ for $i \ge 1$; the first face, which leaves out $v_0$, has base $v_1$, and $T_0 = U_{01}$.
For a vertex, $k = -1$ is not used; on vertices the rule is the covariant difference above.
On the face $f_{012}$ the general rule gives back the formula above.

**What it means.**
The twisted coboundary changes the same way as the values under a gauge change: $(\nabla\psi)(e)$ becomes $g_s(\nabla\psi)(e)$.
Comparisons made with it do not depend on the frames.

**How to compute it.**
The same loop over the edges as for the plain coboundary, with one multiplication added: $U_e\,\psi (t)-\psi (s)$.
In lattice computations of the strong force, each $U_e$ is a $3 \times 3$ matrix of complex numbers, and most of the running time goes into an operation of this kind, repeated on every edge of a four-dimensional grid.
Michael Clark and coauthors moved it to graphics processors in 2010.

*In standard terms:* the **covariant derivative** $\nabla = d + A$ of a connection, in its lattice form.

### Its square is curvature

[]{.assumes a="group grading empty"}

The ordinary coboundary squares to zero.
The twisted one does not.

**A small world that shows it.**
Take $\omega = \nabla\psi$ and compute $\nabla\omega$ on the face:

$$\omega(e_{01}) + U_{01}\,\omega(e_{12}) - \omega(e_{02}) = \big(U_{01}U_{12} - U_{02}\big)\,\psi(v_2) = (\operatorname{hol} - 1)\,U_{02}\,\psi(v_2).$$

Every term in $\psi(v_0)$ and $\psi(v_1)$ cancels.
What remains depends on $\psi$ at one vertex only, carried to the corner, and multiplied by the holonomy minus one.
A computer checks this identity with random rotations.

**What it means.**
The square of the covariant difference is not an operator that compares neighbors.
It multiplies, point by point, by holonomy minus one.
In the continuum, $\nabla^2\psi = F\psi$, where $F = dA + A \wedge A$ is the field strength, and $F$ acts on $\psi$ at each point without differentiating it.

So the identity $D^2 = 0$ is the special case of a connection with no curvature.
The boundary of a boundary is zero because the plain coboundary carries values without turning them.

*In standard terms:* $\nabla^2 = F$, the curvature of the connection; on the lattice, the plaquette holonomy.

### Flat means square zero

[]{.assumes a="group complex"}

A connection is **flat** when every face has holonomy 1.
Then the twisted coboundary squares to zero, and its holes can be counted with twisted values: cohomology with local coefficients, introduced by Norman Steenrod in 1943.
Not everything of Parts II and III carries over: Smith normal form and torsion need whole-number entries, and values in a group of rotations are not whole numbers.

**What it means.**
On a flat connection, carrying a value around any loop that bounds a face brings it back unchanged.
Loops that cannot be shrunk across faces can still have holonomy; for a commutative group, these are seen by the holes.

**A small world that shows it.**
On the hollow triangle, there is no face, so every connection is flat.
The holonomy around the loop can still be any rotation.
That rotation is the only physical content of the connection: up to gauge changes, a flat connection on the hollow triangle is fixed by its holonomy around the one loop.

**What fixes a flat connection in general.**
Not its holonomies around the holes, but its holonomies around every loop, kept in order.
The loops at a vertex, up to deformation, form the fundamental group of [Chapter 10](#surfaces), and a flat connection gives each loop its holonomy, multiplying as the loops do.
Two flat connections are the same up to gauge changes exactly when these assignments differ by one conjugation, $\operatorname{hol} \to g\,\operatorname{hol}\,g^{-1}$, applied to all loops at once.
When the group is commutative, as for phases, the holonomy depends only on the hole a loop goes around, and the holes are enough.
When it is not, they are not: on the two-holed torus, or on Poincaré's sphere of [Chapter 10](#surfaces), which has no holes of depth 1 at all, there are flat connections of rotations with holonomy that no count of holes could predict.

The Aharonov–Bohm effect is this case: zero field on the path, which is flat, and nonzero holonomy around the hole that the solenoid makes.

**How to compute it.**
First check that every face has holonomy 1.
Then choose a spanning tree and change frames, as in [the next section](#pure-gauge), until every edge of the tree carries 1.
What is left on each other edge is the holonomy of the loop that the edge closes with the tree.
Those few elements determine the connection, and the connection is trivial exactly when all of them are 1.

*In standard terms:* flat connections correspond to representations of the fundamental group; twisted cohomology, or cohomology with local coefficients (Steenrod 1943).

### Pure gauge

[]{.assumes a="group grading empty"}

The simplest flat connection is one with nothing in it.

Take any choice of frames $g_x$ and set, on each edge from $s$ to $t$,

$$U_e = g_s\, g_t^{-1}.$$

Then the holonomy around any loop is $g_s g_t^{-1} g_t \cdots g_s^{-1} = 1$.
Such a connection is **pure gauge**: a gauge change of the trivial connection, with every $U_e = 1$.

**A small world that shows it.**
On the hollow triangle, choose rotations $g_0$, $g_1$, $g_2$ at the three vertices, and set $U_{01} = g_0 g_1^{-1}$, $U_{12} = g_1 g_2^{-1}$, $U_{02} = g_0 g_2^{-1}$.
The holonomy is $U_{01}U_{12}U_{02}^{-1} = g_0 g_1^{-1} g_1 g_2^{-1} g_2 g_0^{-1} = 1$.

**What it means.**
On a connected world, every connection whose holonomy around every loop is 1, not only around faces, is pure gauge.

**How to compute it.**
Pick a vertex and give it the frame 1.
Carry that frame along a spanning tree, so that each vertex's frame is the transport from the root.
If every loop's holonomy is 1, the edges outside the tree agree with these frames as well, and the frames exhibit $U_e = g_s g_t^{-1}$ on every edge.

In the continuum, a pure gauge potential is $A = g\,dg^{-1}$, the pullback by $g$ of a Maurer–Cartan form of the group, and it satisfies the **Maurer–Cartan equation**, $dA + A \wedge A = 0$: zero curvature.
The equations come from the structure theory of Lie groups: Ludwig Maurer in 1888 and Élie Cartan in 1904.
Cartan's moving frames used them later.

*In standard terms:* the pullback of a Maurer–Cartan form, and trivial principal bundles.

### The Bianchi identity is associativity

[]{.assumes a="group grading empty smooth dynamics"}

For any square matrix $M$,

$$M \cdot M^2 = M^2 \cdot M,$$

since both are $M^3$.
Applied to a covariant derivative, it says $\nabla F = [\nabla, \nabla^2] = 0$ in the right sense: the curvature is compatible with the derivative that made it.
That is the **Bianchi identity**.

**What it means.**
The Bianchi identity holds for every connection, with no condition at all, because it is associativity.
That is a strength: it holds identically.
A field equation sets a source equal to a derivative of a field, and an identity then forces the source to be conserved: the identity supplies the conservation, and the field equation supplies the identification.
Which identity does the work depends on the theory, and only in gravity is it the Bianchi identity:

| theory | field equation | why the source is conserved |
|:---|:---|:---|
| Maxwell | $d{\star}F = j$ | $d^2 = 0$ applied to ${\star}F$: $dj = dd{\star}F = 0$ |
| Yang–Mills | $\nabla{\star}F = j$ | the square of $\nabla$ is curvature: $\nabla j = \nabla^2{\star}F = [F \wedge {\star}F] = 0$, which vanishes because $F^a \wedge {\star}F^b$ is symmetric in $a, b$ and the bracket is antisymmetric |
| gravity | $G_{\mu\nu} = 8\pi G\, T_{\mu\nu}/c^4$ | the contracted Bianchi identity, $\nabla^\mu G_{\mu\nu} = 0$ |

In Maxwell's case the conserving identity is this book's rule itself, in [Chapter 16](#maxwells-equations).
In gravity it is the Bianchi identity, which is the reading of [Chapter 1](#no-loose-ends-1).
In Yang–Mills theory, $\nabla j = 0$ is a covariant statement; the current that is conserved in the ordinary sense also counts the charge carried by the gauge field itself, by Noether's second theorem.

It also explains what it is not.
For a general matrix $D$ with $D^2 \ne 0$, the same identity $D \cdot D^2 = D^2 \cdot D$ holds, but $D^2$ there is not curvature: it does not act point by point.
The Bianchi identity alone does not make something a curvature; the point-by-point action does.
Such a matrix is one that breaks the rule, and [Chapter 4](#how-far-a-matrix-is-from-the-rule) says what its square then tells.

*In standard terms:* the second Bianchi identity, $d_\nabla F = 0$.

### Fields that carry the group

[]{.assumes a="group grading empty"}

A value on a vertex can carry the group in different ways, and the curvature acts differently on each.

**On a field the group acts on directly**, such as the quark field of the strong force, a vector of three complex numbers acted on by $3 \times 3$ matrices:

$$\nabla^2\psi = F\psi.$$

**On a field that transforms like $F$ itself**, the **adjoint** field, such as the gluon field strength:

$$\nabla^2\phi = [F, \phi] = F\phi - \phi F.$$

On the lattice, the first carries values with $U_e$; the second carries them with $U_e\,(\cdot)\,U_e^{-1}$, conjugation.

*In standard terms:* the fundamental and adjoint representations.

### Moving frames

[]{.assumes a="group sizes manifold smooth"}

Élie Cartan's method of **moving frames** describes a curved space by attaching a frame, a set of perpendicular arrows, to each point, and recording how the frame turns from point to point.

On a world, a frame at each vertex is a group element $g_x$.
Comparing frames along an edge from $s$ to $t$ gives $g_s^{-1} U_e\, g_t$: how much the frame turns, measured against the connection.
This reads $g_x$ as a frame, the opposite convention to the gauge change $U_e \to g_s U_e g_t^{-1}$ of [Changing frames](#changing-frames), which reads $g_x$ as a change of frame; the two differ by $g \to g^{-1}$.
If the frames are carried by the connection itself, this is 1 on every edge of a tree, and all the turning shows up around faces as holonomy.

**A small world that shows it.**
On the triangle with right angles on a sphere, start with a frame at one corner and carry it along two edges.
Carried along the third edge back to the start, it disagrees with the original by a right angle: the enclosed curvature.

The method grew from Gaston Darboux's *trièdre mobile*; Cartan developed it in general in the 1920s and set it out in lectures of 1935–37.
Einstein–Cartan theory, gravity with torsion, was completed by Tom Kibble (1961) and Dennis Sciama (1962).
Discrete coframes for gravity of first order appear in work of Lee Smolin (1979) and of Michele Caselle, Alessandro D'Adda, and Luca Magnea (1989).

*In standard terms:* orthonormal frames, the connection 1-form $\omega$, and Cartan's method of moving frames.

### Cartan's structure equations

[]{.assumes a="group sizes manifold smooth"}

Cartan summarized the geometry of a curved space in two equations.
With $\theta$ the frame's dual 1-forms and $\omega$ the connection 1-form:

$$d\theta + \omega \wedge \theta = T, \qquad d\omega + \omega \wedge \omega = \Omega.$$

$\Omega$ is the **curvature** and $T$ is the **torsion of the connection**: how much small parallelograms fail to close.
General relativity sets $T = 0$; theories of gravity with spin, such as Einstein–Cartan theory, allow it.

**A name to keep apart.**
The torsion of a connection has nothing to do with the torsion of holes in [Chapter 8](#holes-depth-by-depth).
Both names are standard and both are old.
This book says "torsion of a connection" for the first and "torsion" alone for the second.

The next section gives both letters their discrete objects and works a small world for each.
[Chapter 16](#gravity-in-summary) says how the Bianchi identity of gravity was read as the boundary of a boundary.

*In standard terms:* Cartan's first and second structure equations.

### The coframe and the torsion of a connection

[]{.assumes a="group sizes manifold"}

The structure equations have two letters, and so far only one has a discrete object.
The connection $\omega$ is a rotation $U$ between neighboring frames, and the curvature $\Omega$ is holonomy minus one around a loop.
The coframe $\theta$ is just as short to state, once it is clear where the frames sit.

**Where the frames live.**
A frame is a set of perpendicular arrows, and it has to sit where the space is flat.
In a surface glued from flat triangles, as in the [Regge calculus](#regge-calculus) of Chapter 16, every triangle is flat and the curvature sits at the vertices, so the frames go on the triangles, one each.
The connection then lives between neighboring triangles: one rotation $U_{ff'}$ for each inside edge, the edge that $f$ and $f'$ share.
That is an edge of the dual world of [Chapter 11](#the-dual-world), and the holonomy around a vertex is the product of the rotations on the dual face of that vertex.
Frames at the vertices work only where the geometry around each vertex is flat.

**What it means.**
For an edge $e$ from $v_s$ to $v_t$ and a triangle $f$ that contains it, let $\theta_f(e)$ be the edge's own arrow, from $v_s$ to $v_t$, written in the frame of $f$: a list of numbers, one per arrow of the frame.
That is the **discrete coframe**: a value on edges whose entries are vectors, not numbers.
It records the lengths of the edges and the angles between them, as each triangle sees them.

Inside one flat triangle the three arrows close:

$$\theta_f(e_{01}) + \theta_f(e_{12}) - \theta_f(e_{02}) = 0.$$

The **torsion of the connection** sits on the shared edges.
Two triangles see the same edge, each in its own frame, and the rotation between them should carry one picture onto the other:

$$T(e) = U_{ff'}\,\theta_{f'}(e) - \theta_f(e).$$

If the pictures agree, the torsion is zero.
If they do not, the two triangles, carried by this connection, do not meet along their common side.

**Why torsion zero fixes the connection.**
Two triangles in the plane that share an edge see one arrow along it, of the same length in both.
Exactly one rotation of the plane carries that arrow as one triangle sees it onto the arrow as the other sees it, so $T(e) = 0$ fixes $U_{ff'}$.
In $n$ dimensions the same holds for two $n$-simplices that share a face of dimension $n - 1$: that face's edges span it, and exactly one orientation-preserving rotation carries them from one simplex's frame to the other's.
These rotations are the discrete **Levi-Civita connection**, the one general relativity uses, and $T = 0$ is what selects it.
In the continuum, the matching statement is the fundamental theorem of Riemannian geometry: a connection that keeps lengths and has no torsion is unique.
Keenan Crane, Mathieu Desbrun, and Peter Schröder used exactly this connection on the dual edges of a triangulated surface in 2010.

**A small world that shows it.**
A flat triangle in the plane, with corners $(0,0)$, $(1,0)$, and $(0,1)$, and its frame lined up with the axes.
Then $\theta(e_{01}) = (1, 0)$, $\theta(e_{12}) = (-1, 1)$, $\theta(e_{02}) = (0, 1)$, and

$$(1, 0) + (-1, 1) - (0, 1) = (0, 0).$$

The triangle closes.
Now glue a second copy along $e_{12}$ and give it a frame turned by a small angle.
Only the rotation that undoes that turn makes the two pictures of $e_{12}$ agree; any other $U$ has torsion on that edge.

**A second small world.**
Five equilateral triangles meeting at a vertex $v_0$, like a corner of an icosahedron.
Each triangle is flat and carries its own frame, and across each of the five edges at $v_0$ the Levi-Civita rotation is the one that lays the next triangle flat beside the last.
Carry a frame from triangle to triangle, once around $v_0$: the five triangles fill only $5 \times 60 = 300$ degrees, not 360.
The frame comes back turned by 60 degrees, the holonomy around the dual face of $v_0$.
That is the **deficit angle**: a full turn minus the sum of the angles that meet there.
The curvature sits at the vertex.
Two dimensions below the top is where it always sits when flat pieces are glued, and a cell there is called a **hinge**.
The torsion is zero on every edge.

![The coframe and the deficit angle](figures/the_coframe_and_the_deficit_angle.svg)

*Figure 21. Left: a flat triangle and its frame; the three edge arrows $\theta$, written in that frame, close. Right: five equilateral triangles at a vertex, each with its own frame; carried from triangle to triangle across the five edges at $v_0$, a frame sweeps only $5 \times 60^\circ = 300^\circ$ and comes back turned by the deficit, $60^\circ$.*

*In standard terms:* the first structure equation $T = d\theta + \omega \wedge \theta$ in its lattice form; the discrete coframe of Regge calculus and of lattice gravity in first-order form.
