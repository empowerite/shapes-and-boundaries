## 20. Dates, proofs, and checks

### A timeline

The dates of the results this book uses, and of the work around them, from Descartes to the present.
Where a result had several discoverers, all are named.
The live timeline gives each field its own staircase: every event sits one step above the field's previous one, so each climb shows the pace of that field.
Under the chart, all entries are listed in date order; picking a dot or a line picks it in both.

::: {.demo card="timeline" start="live" title="Live: a timeline of the identity, and of the results this book uses"}
Moments in the history of the identity.
:::

### What is proved and what is checked

[About this book](#about-this-book) says that the theorems here are other people's, and where their names and dates are.
This section says how each kind of statement is supported.
The small counts of [Chapter 7](#a-census-of-small-worlds) are a direct enumeration that any reader can repeat; no result is claimed for them.

Every statement in this book is of one of three kinds.

- **Proved here.** The rule as a matrix, attaching, the cone identity, chain homotopy and homotopy invariance, the Euler count, Stokes on a world, the block form of duality. All but the Euler count and duality have also been proved in a form that a machine has checked, as [the next section](#the-machine-checked-core) says. Each proof is a few lines of algebra, given where the statement appears. These are standard proofs, in this book's notation, not new ones.
- **Standard, cited.** Theorems of topology and physics, such as de Rham's theorem, the classification of surfaces, Poincaré duality, Hodge's theorem, and Noether's theorems. Each is named and attributed; the book does not reprove them.
- **Checked by computer.** Every matrix, every count of holes, and every eigenvalue in the examples. Each was computed from the world's matrix, and the computation is part of the book's sources.

No statement in the book is of a fourth kind: a claim of the author's own about physics.

### The machine-checked core

[]{.assumes a="rule"}

A proof assistant is a program that checks proofs.
Every definition and every step has to be written in a language that leaves no room for "clearly" or "and so on", and the program accepts the file only if each step follows from what came before.

The algebra at the heart of this book has been checked in this way, in the proof assistant Lean 4.
These are not tests on examples.
Each statement in the first twelve rows below is proved for every world at once, with any number of cells; the last two are about one world each.

| statement | where the book has it | name in the Lean file |
|:---|:---|:---|
| The boundary of every boundary is zero exactly when $D^2 = 0$. | [The rule as a matrix](#the-rule-as-a-matrix) | `boundary_of_boundary` |
| Attaching a cycle to an unused cell keeps the rule. | [Attaching keeps the rule and the order](#attaching-keeps-the-rule-and-the-order) | `attach_keeps_rule` |
| A chain that is not a cycle cannot be attached. | [Attaching a cell](#attaching-a-cell) | `attach_needs_cycle` |
| Stokes' theorem: $\langle D^{\top}\varphi ,c\rangle =\langle \varphi ,Dc\rangle$. | [Stokes on a world](#stokes-on-a-world) | `stokes` |
| The coboundary of a coboundary is zero. | [Closed and exact values](#closed-and-exact-values) | `flip_rule` |
| Differences that come from a potential add to zero around every cycle. | [Kirchhoff's voltage law, correctly](#kirchhoffs-voltage-law-correctly) | `voltage_law` |
| A map sends cycles to cycles, and boundaries to boundaries. | [Maps and homotopy](#maps-and-homotopy) | `map_cycle`, `map_boundary` |
| Homotopic maps send a cycle to homologous cycles. | [Homotopy invariance](#homotopy-invariance) | `homotopic_maps_agree` |
| The cone of $\Phi$ is a world exactly when $\Phi$ is a map. | [The cone of a map](#the-cone-of-a-map) | `coneOf_rule`, `map_of_coneOf` |
| On a cone $\partial \kappa + \kappa\partial = 1$, so a cone has no holes. | [The cone is Poincaré's lemma](#the-cone-is-poincarés-lemma) | `cone_identity`, `cone_has_no_holes` |
| The cylinder of a map is a world. | [The cylinder](#the-cylinder) | `cylinder_rule` |
| $M\cdot M^2=M^2\cdot M$ for every square matrix. | [The Bianchi identity is associativity](#the-bianchi-identity-is-associativity) | `bianchi` |
| The loop of the hollow triangle is a cycle, and it is the boundary of nothing. | [Homology](#homology) | `loop_is_a_hole` |
| A circle that a face wraps twice is not a boundary, but twice the circle is. | [A hole only whole numbers see](#a-hole-only-whole-numbers-see) | `circle_is_torsion` |

**What is not in the file.**
Smith normal form and the theorem of pairs and singles, the Euler count, the classification of surfaces, invariance under subdivision, and everything with lengths, angles, or smooth functions.
Those rest on the proofs in the text, or on the sources it cites.
The file uses nothing but Lean's core library, so that all of it can be read in one sitting.
Lean's large library of mathematics, Mathlib, goes much further, and treats homology in far greater generality.

*In standard terms:* a formal proof in dependent type theory; N. G. de Bruijn began the first system of this kind, Automath, in 1967.

### Reading the Lean code

[]{.assumes a="rule"}

Lean is close enough to ordinary mathematics that a reader of this book can follow it, with a little help.
Start with the definitions, because everything else is about them.

**What a world is.**

::: {.lean show="Chain Table app Rule"}
:::

`Fin n` is the type of the numbers from 0 to $n - 1$, which here are the names of the cells.
So a chain is a rule that gives each cell a whole number, and a table is a rule that gives a whole number for each row and column.
The third definition applies a table to a chain: for each row $i$, add up $D_{ij}\,c_j$ over the columns.
For a world's table, that is the boundary, written `D ⬝ c`.
The last says that the table multiplied by itself is zero in every place: $D^2 = 0$.
The sign ∀ means "for all".

**A statement.**
Here is the claim that attaching keeps the rule, from [Chapter 6](#attaching-keeps-the-rule-and-the-order).
What is assumed comes before the last colon, each assumption with a name, and what is claimed comes after it.

::: {.lean show="attach attach_keeps_rule:statement"}
:::

The four assumptions are the three conditions of the text, and that $D$ is a world to begin with.
Nothing says how many cells there are, so the claim is made for every number of them.

**The proof.**

::: {.lean show="attach_keeps_rule"}
:::

Between one line and the next, Lean keeps a list of what is known and what is left to show, and each line changes it.
The line that begins with `show` writes out the square of the new matrix, with four terms: $D^2$, then $Dz$, then the row of $q$, then $z_q$.
The four lines after it turn those terms into zero, one after another, each with one of the four assumptions.
It is the same proof as in the text, term by term.

The demonstration shows what Lean had on its list at every line.
The last choice in its menu is the same proof with one condition taken away.

::: {.demo card="proof" title="Live: a proof, one line at a time"}
Choose a proof, and go through it line by line.
On one side is the proof; on the other is what is known at that point and what is still to be shown, exactly as Lean reported it.
What a line changed is marked in blue.

The last choice takes away a condition that is needed.
Lean gets as far as it can, and stops at the very thing that is missing.

Press Try it to start.
:::

**A few words of the language.**

| word | what it does |
|:---|:---|
| `theorem` | names a statement; its proof follows the sign `:=` |
| `by` | begins a proof given step by step |
| `intro c` | says: take any $c$ |
| `rw [h]` | rewrites the goal with an equation $h$ that is known |
| `have h : …` | proves a small fact on the way, and adds it to what is known |
| `simp` | simplifies, using many small equations at once |
| `omega` | settles questions about sums and orders of whole numbers |
| `decide` | settles a question by computing the answer |

*In standard terms:* tactic proofs in Lean 4; each tactic builds part of a proof term.

### One world, or every world

[]{.assumes a="rule"}

A computer can support a statement in two different ways, and the difference is easy to miss.
It can work out one case, or it can check an argument that covers them all.

**One case.**
For one world, Lean can multiply the table by itself and look.

::: {.lean show="triangle example1 broken example3"}
:::

The first example says that the filled triangle obeys the rule.
The second changes one sign, and says that the rule then fails.
Claim instead that the broken table obeys the rule, and Lean answers:

``` {.lean-says}
Tactic `decide` proved that the proposition
  Rule broken
is false
```

Nearly all of the computer checks in this book are of this kind: one matrix, one count of holes, one list of eigenvalues at a time.
They say nothing about the next world.

**Every case.**
The theorems of the last section are of the other kind.
No amount of trying worlds one after another could prove them, because there is no end to the worlds.

**Every chain on one world.**
Between the two is a statement that sounds like a computation and is not one: the hollow triangle has a hole.
It says that no chain has the loop as its boundary, and there are infinitely many chains.

::: {.lean show="hollow loop loop_is_a_hole"}
:::

The first half is computed.
The second half is an argument, and a short one: no cell of the hollow triangle has $e_{01}$ in its boundary, so the boundary of a chain never contains $e_{01}$, and the loop does.

The torsion of a face wrapped twice is settled in the same way.
If the circle were a boundary, then twice some whole number would be 1.

::: {.lean show="twice circle circle_is_torsion"}
:::

That is what it means for a hole to be seen only by whole numbers: the last step is false for fractions.

*In standard terms:* proof by decision procedure, for a finite check, against proof by induction and rewriting, for a universal statement.

### What a machine check is worth

[]{.assumes a="rule"}

**What has to be trusted.**
The steps that a person writes, such as `rw` and `simp`, are carried out by large and complicated programs, and they may have mistakes in them.
That does not matter.
All they do is build a complete proof in Lean's own language, and that proof is then checked by a small part of Lean called the **kernel**.
If a step went wrong, the kernel refuses the result.

A second program can check the kernel.
The proofs in this book's file were also given to nanoda, a checker for Lean proofs written separately, in another programming language.
It went through all 1,637 definitions and theorems that the file rests on, down to the first facts about whole numbers, and found no errors.

**What is assumed.**
Lean will list the axioms behind a theorem when it is asked.
For this file there are three, and nearly all mathematics done in Lean rests on the same three: that two statements which imply each other are equal, that things declared equivalent may be treated as equal, and that from a collection known not to be empty, something can be chosen.
A proof with a gap in it would be listed with a fourth, `sorryAx`.
None here has it.

**What a machine cannot check.**
It cannot tell whether the definitions say what they are meant to say.
If `Rule` had been defined wrongly, every theorem in the file would still be correct, and would be about something else.
That is why the four definitions that open [Reading the Lean code](#reading-the-lean-code) deserve more attention than all of the proofs: a reader has to look at those, and need not look at the rest.

Nor does it say anything about the world outside.
Lean has checked that a current built from cycles piles up nowhere.
Whether electric current behaves that way is a question for an experiment.

**Where this has mattered.**
Georges Gonthier finished a complete formal proof of the four-color theorem in 2005; the first proof, of 1976, had rested on a computer search too long for anyone to check by hand.
Thomas Hales and Samuel Ferguson announced a proof in 1998 that no packing of equal spheres is denser than the grocer's pyramid.
The referees could not be certain of it, so Hales and a team of coauthors wrote it out for a machine, and finished in 2014.
Leonardo de Moura began Lean in 2013.

**The whole file.**
It can be pasted into the [Lean web editor](https://live.lean-lang.org), which needs nothing installed.
Change a sign or drop a condition, and see where it stops.

::: {.lean show="*"}
:::

*In standard terms:* the de Bruijn criterion, that proofs be checkable by a small independent program; the axioms are propositional extensionality, soundness of quotients, and choice.

### Neighboring fields

The identity of this book is worked on, under other names, in several active fields.
Each takes the same matrix, or the same pair of a derivative and its transpose, and asks its own questions of it.

- **[Combinatorial topology](https://en.wikipedia.org/wiki/Combinatorial_topology).** The older name for topology done with cells and their incidences, from Poincaré's incidence matrices onward; [Chapter 8](#holes-depth-by-depth) follows it.
- **[Homological algebra](https://en.wikipedia.org/wiki/Homological_algebra).** Square-zero maps in the abstract, with no cells at all; Henri Cartan and Samuel Eilenberg's book of 1956 is where [Chapter 4](#what-the-rule-alone-gives) starts.
- **[Discrete calculus](https://en.wikipedia.org/wiki/Discrete_calculus).** The discrete counterpart of calculus: chains and cochains, the coboundary as the derivative, Stokes' theorem as a definition, and a discrete Laplacian built from the derivative and its adjoint; [Chapter 9](#values-on-cells) and [Chapter 12](#what-a-metric-adds) are this field in small.
- **[Discrete exterior calculus](https://en.wikipedia.org/wiki/Discrete_exterior_calculus).** Discrete calculus with a diagonal Hodge star from the sizes of cells and their duals, set out by Anil Hirani (2003) and by Mathieu Desbrun, Hirani, Melvin Leok, and Jerrold Marsden (2005); see [The Hodge star, discrete](#the-hodge-star-discrete).
- **[Finite element exterior calculus](https://en.wikipedia.org/wiki/Finite_element_exterior_calculus).** Douglas Arnold, Richard Falk, and Ragnar Winther's framework (2006) for stable numerical methods built on Whitney forms; see [Whitney forms](#whitney-forms).
- **[Discrete differential geometry](https://en.wikipedia.org/wiki/Discrete_differential_geometry).** Discrete versions of smooth geometry on meshes and simplicial complexes, built to keep the structure of the smooth theory exactly at the discrete level rather than only in the limit (Alexander Bobenko and Yuri Suris, *Discrete Differential Geometry: Integrable Structure*, 2008), and used in computer graphics and geometry processing. It adopted the cotangent weights of [Chapter 13](#from-cochains-to-forms), which go back to Richard MacNeal (1949) and Richard Duffin (1959), through Ulrich Pinkall and Konrad Polthier (1993).
- **[Spectral shape analysis](https://en.wikipedia.org/wiki/Spectral_shape_analysis).** Comparing shapes by the eigenvalues and eigenfunctions of their Laplacian, which do not change when a shape bends without stretching; its descriptors include ShapeDNA (Martin Reuter and collaborators, 2005–2006), the heat kernel signature (Jian Sun and collaborators, 2009), and the wave kernel signature (Mathieu Aubry and collaborators, 2011). [The rest of the spectrum depends on the metric](#the-rest-of-the-spectrum-depends-on-the-metric) is its starting point.
- **[Spectral graph theory](https://en.wikipedia.org/wiki/Spectral_graph_theory).** The eigenvalues of the graph Laplacian $D_1 D_1^{\top}$, or with weights $D_1 G D_1^{\top}$, and what they say about a graph, from Miroslav Fiedler's algebraic connectivity (1973) to Fan Chung's *Spectral Graph Theory* (1997); see [The Laplacian](#the-laplacian).
- **[Hodge theory](https://en.wikipedia.org/wiki/Hodge_theory).** Harmonic representatives of holes, from W. V. D. Hodge (1933–41) to Beno Eckmann's discrete version (1944); see [The harmonic split](#the-harmonic-split) and [Hodge's theorem](#hodges-theorem).
- **[Discrete Morse theory](https://en.wikipedia.org/wiki/Discrete_Morse_theory).** Robin Forman's and Kenneth Brown's combinatorial Morse theory: cells are paired along a discrete gradient, the unpaired cells are critical, and a smaller world on the critical cells has the same holes; it is used to compute homology and in data analysis. [Discrete flows](#discrete-flows) meets it.
- **[Computational topology](https://en.wikipedia.org/wiki/Computational_topology) and [topological data analysis](https://en.wikipedia.org/wiki/Topological_data_analysis).** Holes computed from data, most often as the persistent homology listed below; Herbert Edelsbrunner and John Harer's *Computational Topology* (2010) is the textbook. One application: Vin de Silva and Robert Ghrist showed in 2007 that sensors that know only which neighbors they can hear can still certify, by computing holes, that they cover a whole region.
- **[Topological combinatorics](https://en.wikipedia.org/wiki/Topological_combinatorics).** The traffic in the other direction: topology used to prove combinatorial theorems, starting with László Lovász's proof of the Kneser conjecture from the Borsuk–Ulam theorem in 1978, and Noga Alon's necklace splitting of 1987; discrete Morse theory is one of its tools.
- **[Lattice gauge theory](https://en.wikipedia.org/wiki/Lattice_gauge_theory).** Kenneth Wilson's group elements on edges (1974), the subject of [Chapter 14](#connections) and [Wilson loops](#wilson-loops).
- **Discrete quantum gravity.** Regge calculus, causal dynamical triangulations, and causal sets, which [Chapter 19](#what-counting-does-not-give) describes and which take discreteness as physics rather than approximation.
- **Random simplicial complexes and stochastic topology.** Worlds drawn at random, and the holes they have with high probability: Nathan Linial and Roy Meshulam's random 2-complexes (2006), Meshulam and Nathan Wallach (2009), Matthew Kahle's survey (2014), and random walks on complexes (Ori Parzanchevski and Ron Rosenthal, 2017; Sayan Mukherjee and John Steenbergen, 2016). This is the home field of the companion book's stochastic worlds.
- **Hodge Laplacians of graphs and complexes, and topological signal processing.** The Laplacians of [Chapter 12](#the-laplacian-at-every-depth) used on data: Joel Friedman (1998), Danijela Horak and Jürgen Jost (2013), Lek-Heng Lim's survey in *SIAM Review* (2020), Michael Schaub and collaborators (2020), and Sergio Barbarossa and Stefania Sardellitti (2020).
- **[Persistent homology](https://en.wikipedia.org/wiki/Persistent_homology).** Holes followed across a growing family of worlds, by a column reduction of the boundary matrix: Herbert Edelsbrunner, David Letscher, and Afra Zomorodian (2002), and Zomorodian and Gunnar Carlsson (2005); persistent Laplacians (Rui Wang, Duc Nguyen, and Guo-Wei Wei, 2020; Facundo Mémoli, Zhengchao Wan, and Yusu Wang, 2022).
- **Mimetic and compatible discretization.** Numerical methods built so that the discrete divergence of a curl is exactly zero: James Hyman and Mikhail Shashkov (1997), Pavel Bochev and Hyman (2006), and Enzo Tonti's cell method; see [Computation](#computation).
- **[Electrical network](https://en.wikipedia.org/wiki/Electrical_network) theory.** Kirchhoff's laws as homology, from Weyl (1923) to Smale (1972); see [The circuit as Hodge theory](#the-circuit-as-hodge-theory).
- **[Cellular sheaves](https://en.wikipedia.org/wiki/Sheaf_(mathematics)).** Values in a different space on each cell, joined by maps along the boundary: the twisted coboundary of [Chapter 14](#the-twisted-coboundary) in general (Justin Curry, 2014; Jakob Hansen and Robert Ghrist, 2019), and the connection Laplacian (Amit Singer and Hau-Tieng Wu, 2012), whose determinant counts spanning forests weighted by holonomy (Robin Forman, 1993; Richard Kenyon, 2011).
- **[Topological quantum field theory](https://en.wikipedia.org/wiki/Topological_quantum_field_theory).** Michael Atiyah's axioms (1988), the finite-group theories of Robbert Dijkgraaf and Edward Witten (1990), and the state sums of [Turaev and Viro](#turaev-and-viro).
- **Homological quantum codes.** The [toric code](https://en.wikipedia.org/wiki/Toric_code) of Alexei Kitaev (1997) and the surface codes with boundary of Sergey Bravyi and Kitaev (1998), the codes of Michael Freedman, David Meyer, and Feng Luo (2002), and the good codes of Pavel Panteleev and Gleb Kalachev (2022); see [Quantum codes](#quantum-codes).
- **[Chemical reaction network theory](https://en.wikipedia.org/wiki/Chemical_reaction_network_theory).** Stoichiometric matrices and their deficiency, from Fritz Horn and Roy Jackson (1972) and Martin Feinberg; see [Chapter 2](#reactions).
- **Geometric mechanics and [variational integrators](https://en.wikipedia.org/wiki/Variational_integrator).** Jerrold Marsden and Matthew West's discrete mechanics (2001); see [Discrete Noether](#discrete-noether).
- **[Matroids](https://en.wikipedia.org/wiki/Matroid) and [oriented matroids](https://en.wikipedia.org/wiki/Oriented_matroid).** The sign pattern of a graph's $D_1$ is a regular matroid (William Tutte); oriented matroids (Jon Folkman and Jim Lawrence, 1978; Robert Bland and Michel Las Vergnas, 1978).
- **Path homology of directed graphs.** A homology built on arrows rather than cells, by Alexander Grigor'yan, Yong Lin, Yuri Muranov, and Shing-Tung Yau (2012), the nearest relative of [Chapter 5](#order)'s order.
- **Lattice fermions and chiral symmetry.** [Fermion doubling](https://en.wikipedia.org/wiki/Fermion_doubling), staggered and Wilson fermions, and the Ginsparg–Wilson relation; see [Lattices and Lorentz](#lattices-and-lorentz).
- **[Noncommutative geometry](https://en.wikipedia.org/wiki/Noncommutative_geometry).** Space recovered from a Dirac operator; see [The metric from a Dirac operator](#the-metric-from-a-dirac-operator).

*In standard terms:* the applied and computational literature on chain complexes, cochains, and their Laplacians.

### A way onward

Every subject in this book has a standard textbook that goes further, with full proofs.

- **Algebraic topology.** Allen Hatcher's *Algebraic Topology* (2002) for chain complexes, homology, cohomology, and the cup product, with cell complexes throughout; James Munkres' *Elements of Algebraic Topology* (1984) for the simplicial side, subdivision, and simplicial approximation.
- **Forms and topology together.** Raoul Bott and Loring Tu's *Differential Forms in Algebraic Topology* (1982), which runs de Rham's theorem, Mayer–Vietoris, and characteristic classes in parallel.
- **Forms for physicists.** Harley Flanders' *Differential Forms with Applications to the Physical Sciences* (1963), short and concrete; Theodore Frankel's *The Geometry of Physics* (third edition, 2012), and Mikio Nakahara's *Geometry, Topology and Physics* (second edition, 2003), for connections, bundles, and their use in gauge theory and gravity; John Baez and Javier Muniain's *Gauge Fields, Knots and Gravity* (1994) for a gentle start.
- **Integration on cells.** Hassler Whitney's *Geometric Integration Theory* (1957), the source of Whitney forms.
- **Discrete calculus and computation.** Mathieu Desbrun, Anil Hirani, Melvin Leok, and Jerrold Marsden's *Discrete Exterior Calculus* (2005); Douglas Arnold's *Finite Element Exterior Calculus* (2018); Paul Gross and Robert Kotiuga's *Electromagnetic Theory and Computation: A Topological Approach* (2004); Herbert Edelsbrunner and John Harer's *Computational Topology* (2010); Leo Grady and Jonathan Polimeni's *Discrete Calculus* (2010), for graphs and images; Keenan Crane's notes *Discrete Differential Geometry: An Applied Introduction* (2018), the most direct way in to discrete exterior calculus; Enzo Tonti's *The Mathematical Structure of Classical and Relativistic Physics* (2013), which sorts physical quantities into chains and cochains and builds the cell method on them.
- **Gravity.** Misner, Thorne, and Wheeler's *Gravitation* (1973), especially Chapters 4 and 15, for forms and the boundary of a boundary.
- **Spinors and light cones.** Roger Penrose and Wolfgang Rindler's *Spinors and Space-Time* (1984).
