# Part V. The gallery

*Each section here reads a piece of physics as a statement about a matrix, using only what Parts II to IV built.*

## 16. Fields

### Maxwell's equations

[]{.assumes a="manifold smooth signature"}

In the language of forms, Maxwell's equations are two lines and a link between them.

$$dF = 0, \qquad dH = j, \qquad H = {\star}F.$$

$F$ is the electromagnetic field, a 2-form on spacetime: its parts are the electric and magnetic fields.
$H$ is the excitation, the field as sources see it, also a 2-form.
$j$ is the current written as a 3-form: the charge that crosses each small piece of spacetime of dimension 3.
${\star}$ is the Hodge star of [Chapter 12](#what-a-metric-adds), and in vacuum, in suitable units, $H = {\star}F$.
Combined, the last two give the familiar $d{\star}F = j$.

**What each needs.**
The first equation, $dF = 0$, needs nothing but the coboundary.
It says there are no magnetic charges and that changing magnetic flux makes electric circulation: Gauss's law for magnetism and Faraday's law together.
On a world it is $D^{\top}F = 0$, exact, for any cells.

The second, $dH = j$, needs nothing either: it is Gauss's law for electricity and Ampère's law with Maxwell's correction.
On a world, $H$ lives on the faces of the dual world, and its coboundary there is the dual world's; by the transpose rule of [Chapter 11](#its-blocks-are-transposes-in-reverse), that coboundary is $D$ itself, read on the primal world.
So on the primal world the equation is $D\,H = j$, with $H$ a chain on faces and $j$ a chain on edges, the current.

The link $H = {\star}F$ needs the star.
In four dimensions, the star on 2-forms depends only on angles, not lengths: it is unchanged when every length is scaled by the same factor at each point.
So Maxwell's equations need the **conformal** part of the metric and nothing more.
That would fail if the current were written as a 1-form $J$ with $j = {\star}J$, since the star on 1-forms depends on lengths; written as the 3-form $j$, the current needs no metric.

Charge conservation needs nothing: apply $d$ to the second equation, and $dj = d\,dH = 0$.
On the world it reads $D\,j = D\,D\,H = 0$: the current, as a chain, is a cycle, which is Kirchhoff's current law of [Chapter 2](#currents-in-a-circuit) exactly.

**A small world that shows it.**
On Yee's grid of [Chapter 18](#computation-codes-and-choices), $F$ lives on faces and $H$ on the faces of the dual grid; the two coboundary equations are exact sums around cells, and the star is a diagonal matrix of ratios of dual to primal sizes, the only place where the grid's spacing appears.

**How to compute it.**
Take turns.
From the electric field on the edges, change the magnetic field on each face by the sum around its boundary.
Then, half a time step later, change the electric field on each edge by the sum of the magnetic field around the edge's dual face.
Each face reads four edges and each edge reads four faces, so on a cubic grid every face can be updated at once, and then every edge.
The magnetic field only ever changes by coboundaries, so its total through any closed box never changes, whatever the time step and however rough the grid.

Friedrich Kottler (1922), Élie Cartan (1923), and David van Dantzig (1934) saw that the two field equations need no metric, and Friedrich Hehl and Yuri Obukhov set out this **premetric** form in 2003.

*In standard terms:* premetric electrodynamics; Maxwell theory is conformally invariant in four dimensions, and $dF = 0$ and $dH = j$ are metric-free.

### Monopoles and Dirac's quantization

[]{.assumes a="manifold smooth group whole quantum"}

[Chapter 2](#a-first-look-at-where-it-shows-up) met Dirac's magnetic monopole: a point with a net magnetic flux out of every sphere around it.

**What it means, in the language of holes.**
Remove the monopole's point.
The sphere around it is now a hole of depth 2, a closed surface that bounds nothing in what remains.
The magnetic field $F$ is closed, $dF = 0$, everywhere that remains.
It is not exact: its flux through the sphere is not zero, so no single potential $A$ with $F = dA$ covers the sphere.
$F$ is a closed value that pairs nonzero with a hole: a cohomology class.

Dirac's condition, $e\,g = \tfrac{n}{2}\hbar c$ in Gaussian units, says that this class, suitably normalized, takes a whole-number value on the hole.
The magnetic charge is the integer that the cohomology class assigns to the sphere.

The whole number has a name.
A phase field on a surface around a hole may twist as it goes around: patched together from pieces, the phases may fail to match up by whole turns.
The number of whole turns, counted over the sphere, is the **first Chern class** of the phase field, after Shiing-Shen Chern (1946).
It is the magnetic charge.

*In standard terms:* the first Chern class of a $U(1)$ bundle is an integral cohomology class; the monopole charge is its value on the sphere (Dirac 1931; Wu and Yang 1975 in the language of bundles).

### Vortex lines

[]{.assumes a="smooth"}

The vorticity of a fluid is the curl of its velocity, so its divergence is zero.

In 1858 Hermann von Helmholtz showed that a vortex line cannot end inside the fluid: it closes on itself or runs to the boundary.
That part holds in any fluid, viscous or not, because vorticity is a curl: it is the identity, read on the velocity field.
His second result, that vortex lines move with the fluid, needs an ideal fluid, one with no viscosity.
Smoke rings are the visible case.

**On a world.**
Put the velocity's circulation on edges.
Its coboundary, the circulation around each face, is the vorticity flux through that face.
The coboundary of that, the net vorticity out of each solid, is zero identically.

*In standard terms:* $d(du) = 0$ for the velocity 1-form $u$; Kelvin's circulation theorem for the second result.

### Yang–Mills theory, in summary

[]{.assumes a="group manifold smooth signature dynamics"}

The strong and weak forces are Yang–Mills fields: connections, in the sense of [Chapter 14](#connections), whose group is $SU(3)$ or $SU(2)$.

- The potential $A$ gives a covariant derivative $\nabla = d + A$.
- Its square is the field strength, $F = dA + A \wedge A$.
- The Bianchi identity $\nabla F = 0$ holds for every potential, by associativity.
- The field equation is $\nabla{\star}F = j$. Applying $\nabla$ once more gives $\nabla j = \nabla^2{\star}F = [F \wedge {\star}F] = 0$, so the current is conserved in the covariant sense. What does the conserving is that $\nabla^2$ is curvature, not the Bianchi identity, which plays that part only in gravity ([Chapter 14](#the-bianchi-identity-is-associativity)).
- Chen Ning Yang and Robert Mills wrote the theory down in 1954; Ronald Shaw found it independently in his thesis of 1955, and Ryoyu Utiyama gave it for any group, and for gravity, in 1956.

In 1974, Kenneth Wilson put a group element on every edge of a lattice and used each square's holonomy, the **plaquette**, as the field strength.
His strong-coupling expansion sums over surfaces whose boundary is the path of a quark: the identity at work, admitting a surface exactly when its boundary is the given path.

*In standard terms:* non-abelian gauge theory and its lattice formulation.

### Wilson loops

[]{.assumes a="group grading empty dynamics"}

A **Wilson loop** is the trace of the holonomy around a closed path.
It is gauge invariant, so it is something physics can measure, and it is a function of the loop alone.

In lattice computations of the strong force without dynamical quarks, the average of the Wilson loop around a large rectangle of width $R$ in space and length $T$ in time falls off like the exponential of minus the area of the smallest surface spanning it.
That behavior, the **area law**, means the energy of a quark and an antiquark held apart grows in proportion to their distance: they are confined.
With dynamical quarks, the string of flux between them breaks once its energy can make a new quark and antiquark, and at large sizes the fall-off follows the perimeter instead.

**On a world.**
The loop is a cycle of depth 1, and the Wilson loop is a number attached to it.
Its average is an integral over the group elements $U_e$ on every edge, each with the group's own uniform measure (Haar measure), weighted by an action summed over the faces, the plaquettes.
That average depends on the surfaces the loop bounds: at strong coupling, the leading terms are exactly the surfaces of smallest area, as in Wilson's expansion of 1974.

**How to compute it.**
Sample.
Pick an edge, propose a small random change to its $U_e$, and add up how much the action changes on the faces that touch it.
If the action falls, accept the change; if it rises by $a$, accept it with probability $e^{-a}$.
Sweep over all the edges many times, and average the Wilson loop along the way.
Nicholas Metropolis and coauthors introduced this rule in 1953, and Michael Creutz used it for the forces of particle physics in 1980.

Two edges that share no face do not affect each other's choice, so they can be changed at the same time.
On a square grid, four colors are enough: horizontal edges in even rows, horizontal edges in odd rows, and the same for vertical edges and columns.

One case can be checked exactly.
On a flat grid, with phases on the edges and the action $\beta\,(1-\cos\theta)$ on each face, where $\theta$ is the face's holonomy angle, the average of $\cos \theta$ is a ratio of two Bessel functions, $I_1(\beta )/I_0(\beta )$.
At $\beta =2$ that is 0.6978.
A run on a grid of 64 by 64 squares, with 4,000 sweeps, gave $0.6977\pm 0.0002$.

*In standard terms:* the Wilson loop and the area law for confinement in pure gauge theory; string breaking in full QCD.

### Lattice monopoles

[]{.assumes a="group grading whole manifold"}

In a lattice version of electromagnetism, the holonomy around each plaquette is a phase $e^{i\theta}$.
Read each phase as an angle between $-\pi$ and $\pi$.
Around the six faces of a cube, the angles add to a whole multiple of $2\pi$.

Thomas DeGrand and Doug Toussaint counted, in 1980, the cubes where that multiple is not zero, and called them magnetic monopoles.

**What they are and are not.**
On the lattice, $D^2 = 0$ throughout; nothing about the cells is defective, and a monopole is not a place where the rule breaks.
The cube bounds: it is filled.
So these are not holes in the sense of [Chapter 8](#holes-depth-by-depth).
They come from a value that is not closed.
Each plaquette angle, before it is read between $-\pi$ and $\pi$, splits into that reading plus $2\pi$ times a whole number $n$.
The whole numbers $n$ form an integer value on faces, the record of **Dirac strings**, and it is not closed: its coboundary $m = D_3^{\top} n$ on the cubes is the monopole number.

**Why they are conserved.**
$m$ is a coboundary, so its own coboundary is zero: $D_4^{\top} m = D_4^{\top} D_3^{\top} n = 0$.
On a four-dimensional lattice, a value on cubes is, by the duality of [Chapter 11](#duality), a chain of edges on the dual lattice.
So the monopoles trace lines on the dual lattice, and those lines close: monopole number is conserved because $D^{\top}D^{\top} = 0$.

**A small world that shows it.**
On a single cube, put the whole number 1 on one face, the top, and 0 on the other five.
The value is not closed: summed over the cube's boundary, with outward signs, it gives 1.
That cube holds one monopole.
Move the 1 to a different face of the same cube and the cube still holds one monopole; the string has moved, and the monopole has not.

**How to compute it.**
For each face, add the four edge angles with their signs, divide by $2\pi$, and round to the nearest whole number: that is $n$.
For each cube, add the six values of $n$ with outward signs: that is $m$.
On a grid of $16\times 16\times 16$ cubes, joined to itself on opposite sides, with every edge angle chosen at random, 1,791 of the 4,096 cubes held a monopole, and the monopole numbers added to exactly zero, as they must when the space has no boundary.

*In standard terms:* the monopole current is the integer 3-cochain $m = D_3^{\top} n$ on the lattice, a 1-chain on the dual lattice, conserved because $(D^{\top})^2 = 0$.

### Gravity, in summary

[]{.assumes a="group smooth manifold signature dynamics"}

In general relativity, the curvature of spacetime satisfies a Bianchi identity, and its contracted form forces the source of gravity, energy and momentum, to be covariantly conserved, $\nabla_\mu T^{\mu\nu} = 0$.
Einstein's equation, $G_{\mu\nu} = 8\pi G\, T_{\mu\nu}/c^4$, sets the source equal to the curvature.

That covariant conservation does not give a conserved total over a region, or even a conserved current, unless spacetime has a matching symmetry, a Killing field.
In general, there is no conserved total energy of a gravitating system.

Charles Misner, Kip Thorne, and John Wheeler devote a chapter of *Gravitation* (1973) to reading the Bianchi identity as the boundary of a boundary, through Élie Cartan's moment of rotation.
Warner Miller applied the same reading in 1986 to Regge's geometry, and Arkady Kheyfets and Miller carried it through electromagnetism, Yang–Mills theory, and gravity in 1991.

*In standard terms:* $\nabla_\mu G^{\mu\nu} = 0$ forces $\nabla_\mu T^{\mu\nu} = 0$.

### Regge calculus

[]{.assumes a="sizes manifold dynamics"}

In 1961 Tullio Regge rebuilt general relativity on a geometry of flat simplices glued together.
Each simplex is flat inside.
Curvature sits on the hinges, two dimensions down: in four dimensions, triangles.
The curvature at a hinge is its deficit angle, $2\pi$ minus the sum of the angles of the simplices around it, as at the corner of five triangles in [Chapter 14](#the-coframe-and-the-torsion-of-a-connection).

**What is counted and what is given.**
The combinatorics is exact: which simplices meet at which hinges is a world.
The geometry is given: the lengths of the edges are input, and the angles are computed from them.
So Regge calculus is a world with a metric, not a world from which the metric emerges.

**How to compute it.**
Find each angle from the lengths.
For a triangle, that is the law of cosines: with all sides 1, the cosine is $\tfrac12$ and the angle is 60 degrees.
Add the angles at each vertex, and subtract from 360.
Five such triangles leave 60 degrees.
The twelve corners of an icosahedron leave $12\times 60=720$ degrees, two full turns, which is $2\pi\chi$ for a sphere, as in [Chapter 12](#the-index-of-d-dtop).
In higher dimensions the angles between faces come from the lengths by a determinant, one simplex at a time.

*In standard terms:* simplicial gravity, with edge lengths as the dynamical variables.

### Feynman diagrams

[]{.assumes a="grading smooth signature quantum"}

A Feynman diagram is a graph, and momentum is conserved at every vertex: Kirchhoff's current law with momenta in place of currents.
The momenta that remain free are the **loop momenta**, one for each independent cycle of the graph: edges minus vertices plus one, its first Betti number in the ordinary count.

When the loop integrals are written in Feynman parameters, two polynomials appear, named for Kurt Symanzik (1958).
The first is a sum over spanning trees.
The second is a sum over spanning forests of two trees, each weighted by the momentum that flows between the two trees.
The first goes back to Kirchhoff's 1847 work on circuits.

![One Feynman diagram, its graph, and its eight spanning trees](figures/one_feynman_diagram_its_graph_and_its_eight_spanning_trees.svg)

*Figure 22. Left: a Feynman diagram of quantum electrodynamics, one of the two-loop corrections to the photon's propagator. A photon (wavy) of momentum $p$ becomes an electron and a positron (the arrowed loop), which exchange a second photon before they meet again. Middle: the eight spanning trees of its graph, each drawn in blue, with the edges it leaves out named below it. Right: the graph alone, with $p$ entering and leaving. Its first Symanzik polynomial $U$ has one term for each spanning tree: the product of the Feynman parameters of the two edges that tree leaves out.*

**What it assumes.**
Momentum conservation at a vertex comes from the symmetry of continuous space under translations.
A Feynman diagram carries that continuum with it; the graph alone does not supply it.

**How to compute it.**
Count the trees with a determinant.
Write the graph Laplacian, delete one vertex's row and column, and take the determinant of what is left: for the graph of Figure 22 it is 8.
To evaluate $U$ at given parameters $x_e$, give each edge the weight $1/x_e$, take the same determinant, and multiply by the product of all the $x_e$.
The number of trees grows exponentially with the number of loops; the determinant adds them all up without listing one.

*In standard terms:* graph polynomials, and the matrix-tree theorem.

### The Dirac equation

[]{.assumes a="manifold smooth group signature"}

Paul Dirac's equation of 1928, $(i\gamma^\mu\partial_\mu - m)\psi = 0$ in the Lorentzian convention of [Chapter 12](#what-a-metric-adds), describes the electron.
Its field $\psi$ is a spinor.

[Chapter 15](#spinors) gave the parts that a world with sizes supplies:

- a square root of the Laplacian, $D + D^{\top}$, which is the discrete Dirac–Kähler operator;
- on a hypercubic lattice, the staggered fermions of lattice computations, which that operator yields as four tastes (Becher and Joos, and Rabin);
- a count modulo 2, $w_2$, that says whether spinors can be defined at all.

And it named what a world does not supply: the spinors themselves, values in a Clifford module acted on by $Spin(n)$ or $SL(2, \mathbb C)$, which need a group on the edges and sizes as well as a spin structure.

*In standard terms:* the Dirac operator on a spin manifold, and its lattice discretizations.
