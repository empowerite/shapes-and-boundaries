# Part VI. Where counting stops

## 19. What counting does not give

*A world fixes its holes exactly, and a regular world fixes how its cells are glued.*
*Everything else a physical theory needs is extra data, and every earlier program that supplied that data from counting took some of it as given.*

### The list

[]{.assumes a="rule"}

Parts II to IV separated what a world gives from what must be added.
This is what must be added, and, row by row, how much a world already carries.

| structure | what it gives | does a world carry it? | where this book met it |
|:---|:---|:---|:---|
| a product on values | cup products, how cells are glued beyond their counts | yes for a simplicial world; not for a general CW world, which needs a diagonal chosen | [Chapter 13](#from-cochains-to-forms) |
| a spin structure | which frames count as the same after a full turn | whether one exists ($w_2$) and the choices of one are computable from the cells | [Chapter 15](#spinors) |
| spinor values | electrons, and all matter with half-integer spin | no: they need the group $Spin(n)$, or $SL(2, \mathbb C)$, and sizes | [Chapter 15](#spinors) |
| a connection | parallel transport, curvature, gauge fields | no: a group on each edge | [Chapter 14](#connections) |
| a metric: a Lorentzian conformal class, plus a volume | light cones and angles; with the volume, lengths and times | no; under the hypotheses of the theorems below, the conformal class is the causal order, and a causal set supplies the volume by number | Chapters [12](#what-a-metric-adds) and [16](#fields), and this chapter |
| a direction of time | the Stueckelberg–Feynman reading of antiparticles | no | this chapter |
| an action, or field equations | which fields actually occur | no | [Chapter 16](#fields) |
| quantum amplitudes and $\hbar$ | interference, and the sum over histories | no | Chapters [16](#fields) and [17](#mechanics-and-the-quantum) |

In the continuum each of these is supplied as part of a manifold's structure, or chosen on top of it.
A boundary matrix supplies the first row for simplicial worlds and part of the second; the rest it does not.

*In standard terms:* a world is a based chain complex; a spacetime is a Lorentzian spin manifold with a gauge bundle and an action, which carries far more.

### Which equations need what

[]{.assumes a="manifold smooth signature dynamics"}

The same split runs through physics.

| equation | needs |
|:---|:---|
| $dF = 0$: no magnetic charges, Faraday's law | nothing beyond the cells |
| charge conservation | nothing beyond the cells, given a field equation of the right form |
| $dH = j$: Gauss and Ampère–Maxwell | nothing beyond the cells |
| $H = {\star}F$: the vacuum's response | the conformal class, in four dimensions |
| the wave equation, the heat equation | the full metric |
| Yang–Mills equations | a connection and the conformal class |
| Weyl's equation, and the massless Dirac equation | the conformal class and a spin structure (Penrose, 1965): it is mass that brings in scale |
| Dirac's equation | a metric, a spin structure, and spinors, values in a Clifford module |
| Einstein's equations | the full metric, which is also the unknown |

The further down the table, the more a theory leans on structure that counting does not provide.

*In standard terms:* metric-free, conformally invariant, and fully metric field theories.

### Order is not causality

[]{.assumes a="order signature"}

[Chapter 5](#order-depth-and-grading) put an order on the cells of a world: a cell comes after the cells in its boundary.
It is natural to read that order as time.
This book does not.

The order of [Chapter 5](#order-depth-and-grading) is **face inclusion**.
An edge comes after its two vertices because they are its ends, not because they happen earlier.
In a filled triangle, the face comes after its three edges; nothing happens in sequence.

A **causal order** is a different relation: one event comes before another when a signal could travel from the first to the second.
In relativity it is fixed by light cones.
A face-inclusion order and a causal order can both be partial orders on a set; nothing in this book identifies the one with the other.
The order complex of a causal set, in [Order plus number](#order-plus-number) below, goes the other way: it builds a face order from a causal one.

*In standard terms:* the face poset of a cell complex versus the causal relation of a Lorentzian manifold.

### Causal order and conformal geometry

[]{.assumes a="signature manifold smooth"}

In relativity, the causal order carries a great deal of geometry, under stated conditions.

E. C. Zeeman showed in 1964 that in Minkowski space, of dimension at least 3, every bijection $f$ with $x \le y \Leftrightarrow f(x) \le f(y)$ is an orthochronous Lorentz transformation followed by a translation and a dilation.

For curved spacetimes, two topologies matter.
The **Alexandrov topology**, whose open sets are built from the chronological diamonds between pairs of events, equals the manifold's own topology exactly when the spacetime is **strongly causal**, with no closed or almost closed causal curves (Erwin Kronheimer and Roger Penrose, 1967; Penrose, 1972).
Stephen Hawking, A. R. King, and P. J. McCarthy introduced in 1976 a finer one, the **path topology**, and proved two things: in a strongly causal spacetime, a homeomorphism that preserves the causal structure is a smooth conformal diffeomorphism; and the homeomorphisms of the path topology are exactly the conformal diffeomorphisms.

David Malament showed in 1977 that for spacetimes of dimension at least 3 that are **past and future distinguishing**, two events with the same past or the same future being equal, a bijection that preserves the causal order in both directions is a homeomorphism.
With the theorem of Hawking, King, and McCarthy, it is then smooth and preserves the metric up to a factor at each point.

**What it means.**
If two such spacetimes have the same events and the same causal order, they have the same metric up to a factor at each point: the same angles and light cones, possibly different sizes.
Causal order fixes everything except volume.

**What it assumes.**
A smooth Lorentzian manifold, with its light cones, to begin with, of dimension at least 3, and causally well behaved.
The theorems recover the conformal geometry from the order; they do not produce the order.

**A small world that shows it.**
In two dimensions the hypothesis matters.
With light rays along the lines $t = x$ and $t = -x$, write $u = t + x$ and $v = t - x$, so that the metric is $du\,dv$.
Any map $(u, v) \mapsto (f(u), g(v))$ with $f$ and $g$ increasing preserves the causal order.
Where such a map is smooth it is conformal, since it multiplies the metric by $f'(u)\,g'(v) > 0$.
But $f$ and $g$ need only be increasing, not smooth, so the order does not fix the smooth structure; and even the smooth ones form an infinite family, not the Lorentz group with dilations.
So in two dimensions the order fixes much less, which is why the theorems ask for at least three.

*In standard terms:* the Zeeman, Kronheimer–Penrose, Hawking–King–McCarthy, and Malament theorems.

### Two-component spinors

[]{.assumes a="signature smooth group"}

The route from light cones to spinors is short, and it shows where the conformal class and the spinors meet.
Élie Cartan found spinors in 1913; Bartel van der Waerden wrote two-component spinors in 1929, and with Leopold Infeld carried them into curved space in 1933; Roger Penrose read them on the celestial sphere in 1959 and built general relativity on them in 1960.

**What it means.**
At an event, given a direction of time (the list's "direction of time" row), the future null directions, the directions of light rays into the future, form a sphere: the **celestial sphere**, the sky an observer sees.
Write a point of that sphere as a ratio $\zeta = \xi / \eta$ of two complex numbers, with $\zeta = \infty$ allowed; that sphere is the complex projective line $\mathbb{CP}^1$.
A pair $(\xi, \eta)$ is a **two-component spinor**, and the group that acts on such pairs by $2 \times 2$ complex matrices of determinant 1, $SL(2, \mathbb C)$, covers the restricted Lorentz group, its proper and orthochronous part, twice.
It acts on the sky by Möbius transformations, $\zeta \mapsto (a\zeta + b)/(c\zeta + d)$, which preserve angles on the sphere.

So the spinor and the conformal geometry of the sky are one structure: up to sign, a spinor is a future null direction with a scale and a phase, a **null flag**.
The sign is the double cover: $(\xi, \eta)$ and $(-\xi, -\eta)$ give the same flag.

**A small world that shows it.**
A rotation by an angle $\theta$ about the $z$-axis acts on spinors as $(\xi, \eta) \mapsto (e^{i\theta/2}\xi,\; e^{-i\theta/2}\eta)$, so it acts on the sky as $\zeta \mapsto e^{i\theta}\zeta$, a turn of the celestial sphere.
At $\theta = 2\pi$ every point of the sky is back where it started, but the pair is negated: $(\xi, \eta) \mapsto (-\xi, -\eta)$.
That is the sign change of [Chapter 15](#a-full-turn-is-not-nothing), seen on the sky.
A boost along $z$ with rapidity $\chi$ acts as $\zeta \mapsto e^{\chi}\zeta$, pushing the sky toward one pole: the aberration of starlight.

**What it assumes.**
Complex numbers, a four-dimensional Lorentzian signature, and a light cone at each event.
None of these is a count.

*In standard terms:* the two-spinor formalism of Penrose and Rindler (*Spinors and Space-Time*, 1984); $SL(2, \mathbb C)$ as the double cover of the restricted Lorentz group, acting on $\mathbb{CP}^1$.

### Twistors

[]{.assumes a="signature smooth group"}

Roger Penrose's **twistor theory** of 1967 takes the light rays of the last section, not the points, as primary.

**What it does.**
A twistor is, roughly, a light ray with a spin.
Points of spacetime become lines in a three-dimensional complex projective space, **twistor space**, and two points are joined by a light ray exactly when their lines meet.
Solutions of the massless field equations become cohomology classes on twistor space, by the **Penrose transform**, so that differential equations turn into complex geometry.
Penrose's **nonlinear graviton** of 1976 does the same for curved spacetimes whose curvature is anti-self-dual: each corresponds to a deformed twistor space.

**What it assumes.**
Complex numbers throughout, a conformal structure, and a spacetime of four dimensions; the full correspondence works for conformally flat or anti-self-dual spaces, and general curved spacetimes remain the open problem of the program.
It starts from the light cone; it does not produce it.

*In standard terms:* twistor theory (Penrose 1967); the Penrose transform; the nonlinear graviton (Penrose 1976).

### The metric from a Dirac operator

[]{.assumes a="sizes smooth group"}

Alain Connes's **noncommutative geometry** goes the other way from this book: it starts from an operator of the kind $D + D^{\top}$ and recovers the space and its metric.

**What it does.**
A **spectral triple** is an algebra of functions, a space it acts on, and a Dirac-type operator $\mathcal D$.
The distance between two points is the largest difference that a function can show between them while its commutator with $\mathcal D$ stays at most 1: Connes's distance formula of the late 1980s, set out in his book *Noncommutative Geometry* (1994).
His reconstruction theorem (2008, published 2013) says that a commutative spectral triple meeting his axioms, with a real structure, comes from a spin manifold and its Dirac operator.
Finite spectral triples, with finite matrices for $\mathcal D$, are studied on graphs and lattices, where $D + D^{\top}$ of [Chapter 12](#d-dtop) is a natural candidate.

**What it assumes.**
The Clifford module, the space on which $\mathcal D$ acts, is given, and so are several axioms, among them a first-order condition on how $\mathcal D$ meets the algebra.
So the spinors are put in, which is the gap [Chapter 15](#spinors) names.

*In standard terms:* spectral triples, Connes's distance formula, and the reconstruction theorem for commutative spectral triples.

### Order plus number

[]{.assumes a="order signature"}

The conformal factor that causal order leaves undetermined is the volume.
Supply volume by counting, and the whole metric is fixed.

Luca Bombelli, Joohan Lee, David Meyer, and Rafael Sorkin proposed in 1987 that spacetime at the smallest scales is a **causal set**: a locally finite set of elements with a partial order corresponding to the relation of past and future.
Volume is the number of elements in a region.
Sorkin's slogan is "order plus number is geometry".

**What it shows.**
A discrete structure need not break the symmetry of special relativity.
Causal sets are built by scattering elements at random into a spacetime, not by placing them on a lattice, and the result has no preferred direction.
Discrete does not mean lattice.

Luca Bombelli, Joe Henson, and Rafael Sorkin proved in 2009 that the scattering does more than avoid preferred directions: no rule that picks a direction at each element of a random causal set can do so in a way that respects the symmetry of special relativity.

A causal set is also a world in this book's sense, through its **order complex**: one cell for every chain $x_0 < x_1 < \dots < x_k$ of related elements, with the simplex sign rule of [Chapter 1](#no-loose-ends-1).
Its holes are then computable by the methods of [Part III](#part-iii.-measuring-shape), but they are generally not the holes of the spacetime.
When the causal order is directed, as in Minkowski space or the flat cylinder of a circle of space times a line of time, every finite set of elements has a common future, so the order complex is close to contractible and misses the spatial circle.
Spatial holes are recovered instead from thickened antichains, sets of mutually unrelated elements together with a little of their causal neighborhood (Seth Major, David Rideout, and Sumati Surya, 2007).

The census lesson of [Chapter 7](#the-geometric-worlds-are-few) has its sharpest form here.
Daniel Kleitman and Bruce Rothschild proved in 1975 that almost all partial orders on $n$ elements, as $n$ grows, have only three layers, nothing like a manifold.
A dynamics for causal sets has to overcome that count; the classical sequential growth models of David Rideout and Rafael Sorkin (2000) are one attempt.

**What it assumes.**
The partial order is given as causal from the start, and the manifold from which elements are scattered is given in order to compare the two.
Recovering a manifold from a causal set that was not made this way remains open.

*In standard terms:* causal set theory, with its correspondence between causal sets and Lorentzian manifolds by sprinkling.

### Spin networks

[]{.assumes a="group grading dynamics quantum"}

Roger Penrose asked in 1971 whether space could be built from something as simple as the rules for combining angular momentum.

**What it does.**
A **spin network** is a graph whose edges carry whole numbers, read as twice a spin, and whose vertices join three edges.
Penrose evaluated such networks by a purely combinatorial calculus of strands, his **binors**, in which a closed loop of one strand counts $-2$; no group, no continuum, and no angle appears in the rules.
He then argued that, for large networks, the probabilities of recombining strands define angles between directions, and that those angles behave like the angles of three-dimensional space.
The continuum of directions is the output.
John Moussouris proved this **spin-geometry theorem** in 1983.

**What it assumes.**
The rules themselves are the recoupling rules of $SU(2)$, the group of quantum angular momentum, in combinatorial dress: the choice of those rules, and not some other set, is put in by hand, and so is the passage to large networks.
The angles that emerge are angles of three-dimensional space because the rules were chosen to be the ones that know about three-dimensional rotations.
Spin networks became the states of loop quantum gravity, which keeps that choice and adds more: a given smooth 3-manifold in which the networks are embedded, counted up to its diffeomorphisms; Abhay Ashtekar's variables (1986); and the Barbero–Immirzi parameter.

*In standard terms:* Penrose's spin networks and binor calculus; the spin-geometry theorem (Moussouris 1983); spin network states in loop quantum gravity (Rovelli and Smolin 1995).

### Ponzano and Regge

[]{.assumes a="sizes manifold group dynamics quantum"}

Giorgio Ponzano and Tullio Regge found in 1968 that the $6j$ symbols of angular momentum, numbers that measure how three spins can be recombined, approximate, for large spins, a cosine of Regge's action for a tetrahedron, with a factor that depends on its volume.
The edge lengths of the tetrahedron are $j + \tfrac12$.
Justin Roberts proved the asymptotic formula in 1999.

**What it does.**
A sum over $6j$ symbols attached to the tetrahedra of a triangulation gives a model of three-dimensional quantum gravity.
Geometry, in the form of Regge's action, emerges in the limit of large spins.

**What it assumes.**
Again $SU(2)$, now with three-dimensional Euclidean signature, and a triangulation given in advance.
The sum also diverges, and making it finite was the start of the next program.
Extensions to four dimensions and to the signature of spacetime have been studied for decades, as spin foam models, and each adds structure of its own.

*In standard terms:* the Ponzano–Regge model, and spin foams.

### Turaev and Viro

[]{.assumes a="manifold group dynamics quantum"}

Vladimir Turaev and Oleg Viro made the Ponzano–Regge sum finite in 1992.

**What it does.**
Replace $SU(2)$ by its **quantum group** at a root of unity, which has only finitely many spins.
The sum over $6j$ symbols is then a finite sum, and its value does not depend on the triangulation: any two triangulations of a three-dimensional manifold are related by a finite sequence of local moves, the **Pachner moves** of Udo Pachner (1991), and the sum is unchanged by each.
So the sum is a number attached to the manifold itself, a topological invariant.

**What it means.**
This is the clean version of what [Part III](#part-iii.-measuring-shape) did for holes: a computation on cells whose answer does not depend on the cells.
It is a theory with no local degrees of freedom, as three-dimensional gravity is.

**What it assumes.**
The quantum group and its representations, and a root of unity, chosen in advance.

Nicolai Reshetikhin and Vladimir Turaev built invariants of 3-manifolds from the same quantum groups in 1991; the Turaev–Viro invariant is the square of the absolute value of theirs, as Turaev, Kevin Walker, and Justin Roberts showed in the mid-1990s.

*In standard terms:* the Turaev–Viro state sum invariant of 3-manifolds; Pachner moves.

### Spin foams

[]{.assumes a="manifold group dynamics quantum"}

A **spin foam** is the history of a spin network: a world of dimension 2, its faces labeled by representations of a group and its edges by the recoupling maps between them, and an amplitude assigned to the whole.
Ponzano and Regge's sum is the first example, in three dimensions.

**Who built them.**
Hirosi Ooguri gave a four-dimensional topological model in 1992, and in the same year Dmitri Boulatov wrote the three-dimensional sum as a field theory on a group, the start of **group field theory**.
John Barrett and Louis Crane proposed a model for four-dimensional gravity in 1998, and the models now most studied are those of Jonathan Engle, Roberto Pereira, Carlo Rovelli, and Etera Livine, and of Laurent Freidel and Kirill Krasnov, both of 2007–08.

**What they assume.**
A group, $SU(2)$, $Spin(4)$, or $SL(2, \mathbb C)$; constraints that turn a topological theory into gravity; the Barbero–Immirzi parameter; and a triangulation, or a sum over triangulations whose control is still open.

*In standard terms:* spin foam models of quantum gravity, and group field theory.

### Causal dynamical triangulations

[]{.assumes a="signature manifold dynamics quantum"}

Jan Ambjørn and Renate Loll began in 1998, in two dimensions, to compute quantum gravity as a sum over triangulations with a causal structure; Jerzy Jurkiewicz joined them in 2000 and 2001 for higher dimensions.

**What it does.**
Every simplex is built from edges of only two lengths, one for spacelike and one for timelike edges, so the geometry is fixed by counting: a triangulation is a list of which simplices meet.
The sum over triangulations is computed by computer, by Monte Carlo, after a rotation of the timelike edge lengths to Euclidean values, which the global slicing makes well defined.
In four dimensions, with the right couplings, the typical triangulation looks four-dimensional at large scales (Ambjørn, Jurkiewicz, and Loll, 2004), and its large-scale shape matches a de Sitter universe (2008).

**What it assumes.**
A Lorentzian signature, built in from the start through the two edge lengths, and a global time: the triangulations are stacked in slices of equal time, and topology change between slices is forbidden.
So the causal structure is assumed, as in causal sets, and in a stronger form.

*In standard terms:* causal dynamical triangulations (Ambjørn, Jurkiewicz, Loll); compare Euclidean dynamical triangulations (Ambjørn and Jurkiewicz, and Agishtein and Migdal, 1992), whose typical geometries do not look four-dimensional.

### Lattices and Lorentz

[]{.assumes a="group grading signature dynamics quantum"}

A regular lattice is the first discrete structure most physicists meet, in lattice gauge theory and in crystals.

**What it keeps.**
Gauge symmetry, exactly: Wilson's link variables respect it with no approximation.
The lattice's own translations and rotations, by whole steps and by right angles.

**What it loses.**
The continuous symmetries of space and time.
A lattice has preferred directions, the directions of its edges, so it breaks rotation symmetry and the symmetry of special relativity.
Lattice computations recover those symmetries only in the limit of small spacing, by taking that limit carefully.

**What it means.**
A regular lattice also loses something about matter.
Holger Nielsen and Masao Ninomiya proved in 1981 that a lattice theory of free fermions that is local, keeps a lattice's translations, has a Hermitian action, and has an exact chiral symmetry, with conserved, quantized chiral charges, cannot have a net handedness: fermions come in left- and right-handed pairs.
The chiral-symmetry hypothesis is the one that does the work: Wilson's extra term breaks it and removes the unwanted partners.
The staggered fermions of [Chapter 15](#spinors) and their four tastes are one way of living with that theorem.
The weak force acts on left-handed particles only, so this is a real obstruction, and the ways around it, such as the Ginsparg–Wilson relation of 1982 and the overlap operator of Herbert Neuberger (1998), all change the lattice's fermions in some way: David Kaplan's domain-wall fermions (1992) put them in a fifth dimension, and Martin Lüscher showed in 1998 that Ginsparg–Wilson fermions have an exact, modified lattice chiral symmetry.
A non-abelian chiral gauge theory such as the weak force has still not been fully constructed on a lattice.

A regular lattice is one discrete structure among many.
Causal sets show that a discrete structure can avoid preferred directions.
The worlds of this book are not lattices either: they have no positions, and no directions until a metric or a connection is added.

*In standard terms:* breaking of Poincaré symmetry by a lattice regulator, restored in the continuum limit.

### Discrete Noether

[]{.assumes a="group dynamics"}

Noether's theorems, [Chapter 1](#no-loose-ends-1) noted, need a continuous group of symmetries, not a continuous space.

**What is known.**
Discrete versions hold for any discrete action with a continuous symmetry.
In discrete mechanics, a variational integrator whose discrete action is invariant under a group conserves the corresponding momentum exactly, step by step.
In lattice gauge theory, the gauge symmetry gives exact discrete identities.
These results hold on irregular meshes as well as regular ones.

**What it means.**
A discrete theory conserves what its discrete action is symmetric under, when that symmetry is a continuous group.
On a regular lattice the symmetries of space are a discrete group, translations by whole steps and turns by right angles, and a discrete group gives no Noether charge.
It gives a conserved label instead: lattice momentum, defined only up to a whole step of the reciprocal lattice, not the momentum of special relativity.
To get the conservation laws of relativity from a discrete theory, its action must have the continuous symmetry of relativity, which a lattice does not.

The conservation laws of this book are of a different kind.
They come from the identity and need no symmetry of space or time, so they hold on every world.
Where a gauge symmetry is present, [Chapter 1](#no-loose-ends-1) showed that it and the identity are one fact, so the two accounts agree there.

*In standard terms:* discrete Noether theorems for variational integrators and lattice field theories.

### Stueckelberg and Feynman

[]{.assumes a="empty signature"}

[Chapter 7](#renaming-and-counting-worlds) showed that a vertex and an antivertex at the two ends of one cell are one cell read two ways.
Physics met the same duality in the 1940s.
In 1941 Ernst Stueckelberg described antiparticles as particles whose paths run backward in time.
In 1949 Richard Feynman built his theory of positrons on the same picture: pair creation is a single line that turns around, and the part running backward is the antiparticle.
John Wheeler had suggested the idea to Feynman in 1940, in a telephone call, as the one-electron universe.

A world has the formal half of this identification, exactly, as a renaming: reversing the orientation of a vertex makes it an antivertex, and a vertex and an antivertex at the two ends of one cell are that cell's two ends, read with one orientation or the other.
A world has no time, so the reading of the reversed end as a particle running backward in time needs a direction of time, which a world does not supply; the next section says what physics adds.

*In standard terms:* the Feynman–Stueckelberg interpretation of antiparticles.

### What tells them apart

[]{.assumes a="empty signature quantum"}

In a world, nothing does.

Reversing a cell is a renaming, and renamings change nothing in a world.
So a vertex and an antivertex are the same kind of thing, and the census of [Chapter 7](#renaming-and-counting-worlds) counts them as one.
Reversing the empty cell turns every vertex into an antivertex at once; a world and its antiworld are the same world.

In physics, particles and antiparticles are told apart: an electron is not a positron.
Part of what tells them apart is a convention: which charge is called positive.
Part of it is not.
Nature does not treat matter and antimatter alike.
Exchanging particles with antiparticles, the operation called **charge conjugation**, C, is not a symmetry: Tsung-Dao Lee and Chen Ning Yang proposed in 1956 that the weak force might distinguish left from right; Chien-Shiung Wu and her collaborators showed in 1957 that it does, and Richard Garwin, Leon Lederman, and Marcel Weinrich confirmed it the same year.
With it, the weak force distinguishes particles from antiparticles.
Combining C with a mirror reflection, P, was then hoped to be exact, as Lev Landau proposed in 1957, until James Christenson, James Cronin, Val Fitch, and René Turlay found in 1964 that neutral kaons violate CP as well.
CP violation distinguishes matter from antimatter in a way no convention removes: a physicist on another planet could tell, by experiment, whether its atoms are made of what we call matter.
What does hold exactly, in every local quantum field theory with the symmetry of special relativity, is the combination CPT, which adds a reversal of time; that is the theorem of Gerhart Lüders and Wolfgang Pauli (1954 to 1957), with earlier and parallel work by Julian Schwinger and John Bell, and a general proof by Res Jost (1957).

So the duality of [Chapter 7](#renaming-and-counting-worlds) has no physical content by itself, and physics supplies more than one thing to break it.
A time orientation is needed for Stueckelberg's and Feynman's reading of an antiparticle as a particle going backward.
The weak force, with its C and CP violation, distinguishes the two in a way that needs no reading at all.
This book supplies neither.

*In standard terms:* the Feynman–Stueckelberg interpretation needs a time orientation; C and CP are violated (Wu et al.\ 1957; Christenson, Cronin, Fitch, Turlay 1964), and CPT is exact (Lüders–Pauli).

### What is left to explain

[]{.assumes a="rule"}

This book has shown that the boundary of a boundary is zero can be written with whole numbers, exactly, and that the language of manifolds grows from it: chains and cochains, Stokes' theorem, holes and their torsion, orientation, duality, surfaces and their classification.

It has also shown what does not grow from it.

- Where lengths and angles come from, and why space has three dimensions.
- Where the causal order comes from, and why it has light cones.
- Where spinors come from, and why matter has half-integer spin.
- Why a world obeys $D^2 = 0$ at all: the rule was assumed, not explained.

Each earlier program that tried to supply these from counting took a piece of the answer as given: a choice of group or of its recoupling rules, a given order, a given triangulation, given lengths.
This book does not claim to remove those assumptions.
It names them, so that a reader knows exactly what each program took as given.

These are among the open problems of [quantum gravity](https://en.wikipedia.org/wiki/Quantum_gravity).
