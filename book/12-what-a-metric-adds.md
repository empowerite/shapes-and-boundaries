# Part IV. Geometry added

## 12. What a metric adds

*Counting gives the holes exactly.*
*Lengths and angles are extra data, and they give everything that vibrates: Laplacians, modes, and waves.*

### The silent choice

[]{.assumes a="sizes"}

[Chapter 9](#values-on-cells) kept values and chains apart.
A value measures; a chain is measured.
The coboundary $D^{\top}$ acts on values, and nothing more was needed.

Much of physics, and much of the literature on discrete models, lets $D$ and $D^{\top}$ act on the same vectors.
It multiplies $D$ by $D^{\top}$ and studies the result.
That is a choice, and this chapter makes it visible.

To let $D^{\top}$ act on chains, a chain must be turned into a value.
The simplest way is to give every cell the value equal to its coefficient: a chain $c$ becomes the value $\varphi$ with $\varphi(\sigma) = c_\sigma$.
That choice says that every cell has **size 1**: every edge the same length, every face the same area.

It is exactly the step that raising and lowering an index makes in physics.
In flat space with Cartesian coordinates, a vector's components and its covector's components are the same numbers, and the difference is easy to forget.
The identity matrix is quietly playing the part of the metric.
In curved space, or in other coordinates, the metric is not the identity, and forgetting it gives wrong answers.

**A small world that shows it.**
In the hollow triangle, make one edge twice the size of the others.
One eigenvalue of the Laplacian moves, and the number of zeros stays at one, the loop; [the Laplacian at every depth](#the-laplacian-at-every-depth) works it out.

So everything in this chapter depends on a choice of sizes for the cells.
The number of holes does not, and the chapter shows why.

*In standard terms:* identifying $C_k$ with $C^k$ through the cell basis is choosing the inner product in which the cells are orthonormal.

### Sizes on cells

[]{.assumes a="sizes"}

A **metric** on a world, in its simplest form, gives every cell a positive size.
A length for each edge, an area for each face, a volume for each solid.
Vertices get size 1.

From the sizes, build a positive **weight** $w_\sigma$ for each cell, and collect the weights of each depth in a diagonal matrix $W_k$.
The weights turn values into chains: a value $\varphi$ becomes the chain $c = W\varphi$, cell by cell, $c_\sigma = w_\sigma\,\varphi(\sigma)$.
That one rule fixes everything else, and this book uses no other:

$$(\varphi, \psi)_W = \sum_{\sigma} w_\sigma\, \varphi(\sigma)\, \psi(\sigma), \qquad (c, c')_W = \sum_{\sigma} \frac{c_\sigma\, c'_\sigma}{w_\sigma}.$$

The first is the **inner product** of two values, the second of two chains, and the two agree: $(W\varphi, W\psi)_W = (\varphi, \psi)_W$.
In discrete exterior calculus the weight of a cell is the ratio of the size of its dual cell to its own size, $w_\sigma = |\sigma^{*}|/|\sigma|$, which the next section uses.

**A small world that shows it.**
In a circuit, the weight on each wire is its conductance $g = 1/R$.
Turning a voltage, a value, into a current, a chain, is multiplying by the conductance: Ohm's law, one wire at a time, with the sign fixed in the section on circuits below.
The diagonal matrix $G = W_1$ of conductances is the circuit's metric.

The choice of sizes is free.
Counting supplies none of them.
Each physical setting brings its own: resistances in a circuit, lengths and angles in a mesh, the metric of spacetime in gravity.

*In standard terms:* a diagonal inner product on each chain group; in discrete exterior calculus, the weights come from the sizes of each cell and of its dual cell.

### The Hodge star, discrete

[]{.assumes a="sizes manifold smooth"}

In the continuum, the **Hodge star** turns a field on $k$-dimensional pieces into a field on the $(n-k)$-dimensional pieces perpendicular to them.
It is how lengths and angles enter field equations.

On a world, [Chapter 11](#duality)'s duality gives each cell a dual cell of the complementary dimension.
The discrete Hodge star is a diagonal matrix: for each cell $\sigma$, the ratio of the size of its dual cell to the size of $\sigma$.

$$({\star}\varphi)(\sigma^{*}) = \frac{|\sigma^{*}|}{|\sigma|}\,\varphi(\sigma).$$

**A small world that shows it.**
On a square grid with spacing $h$, an edge has length $h$, and its dual edge, which crosses it, also has length $h$, so the star on edges is 1.
A vertex has size 1 and its dual face has area $h^2$, so the star on vertices is $h^2$.
Change the spacing in one direction only, and the star on edges in that direction changes: the grid now distinguishes directions.

**How to compute it.**
One division for each cell.
On a surface made of triangles, put each dual vertex at the center of its triangle's circumscribed circle.
Then the star on an edge is half the sum of the cotangents of the two angles opposite it, a formula worked out in [Chapter 13](#where-whitney-forms-meet-the-metric).
For two equilateral triangles that share an edge it is $\tfrac{1}{2}(0.577+0.577)=0.577$.
That is right: the edge has length 1, and the two centers are $1/\sqrt3=0.577$ apart.

**What does not need it.**
The star enters Maxwell's equations in one place only, the law $H = {\star}F$ that ties one field to the other.
The two field equations, $dF = 0$ and $dH = j$, use the coboundary alone, and [Maxwell's equations](#maxwells-equations), in Chapter 16, works them out on a world.

*In standard terms:* the diagonal Hodge star of discrete exterior calculus, set out in Anil Hirani's thesis (2003) and by Mathieu Desbrun, Hirani, Melvin Leok, and Jerrold Marsden (2005), with roots in Alain Bossavit's work on computational electromagnetism.

### The Laplacian

[]{.assumes a="sizes grading"}

With sizes on the cells, the coboundary and its adjoint combine into the **Laplacian**.

For values on vertices, the Laplacian is

$$L = D_1\, G\, D_1^{\top},$$

with $G$ the diagonal matrix of edge weights.
Read from right to left: take a potential on the vertices, take its gradient on the edges, weigh each edge, and sum what arrives at each vertex.

**A small world that shows it.**
In the hollow triangle with all weights 1,

$$L = \begin{pmatrix*}[r] 2 & -1 & -1 \\ -1 & 2 & -1 \\ -1 & -1 & 2 \end{pmatrix*}.$$

Each vertex's row has its number of edges on the diagonal, and $-1$ for each neighbor.
This is the **graph Laplacian**, introduced by Kirchhoff in 1847.

**How to compute it.**
Multiply the three matrices.
The result is symmetric, its rows add to zero, and its eigenvalues are zero or positive.

The same construction works at every depth.
With all sizes equal to 1, the Laplacian of the whole world is

$$\Delta = D D^{\top} + D^{\top} D.$$

**At scale.**
Do not multiply the matrices, and do not store the result.
To apply $L$ to a potential, go through the edges: take the difference of the potentials at the two ends, multiply it by the weight, subtract the product at the end where the edge leaves, and add it at the end where the edge arrives.
Everything that follows, heat, waves and circuits, needs only this one step, repeated.

*In standard terms:* the combinatorial **Hodge Laplacian**, $\Delta = \partial\partial^{*} + \partial^{*}\partial$, here for the inner product in which cells are orthonormal.

### Two Laplacians and their sum

[]{.assumes a="sizes grading empty"}

$\Delta$ is the sum of two pieces, and each has a meaning.

**$DD^{\top}$ couples cells through what they help bound.**
On vertices it is the graph Laplacian: two vertices are linked when they are the two ends of an edge.
With a conductance on each edge it is the matrix of a circuit.
In diffusion it sets how fast heat flows from warm vertices to cool ones.

**$D^{\top}D$ couples cells through their own boundaries.**
On edges, two edges are linked when they share an end.
On vertices, it is all ones, because every two vertices share the empty cell in their boundaries.

**The sum** couples cells both ways.
On edges, it is the operator in the discrete wave equation for the electromagnetic potential: $D^{\top}D$ carries the gradient part and $DD^{\top}$ the curl part.

**A small world that shows it.**
For the hollow triangle, all seven cells, $\Delta$ has eigenvalues 0 once and 3 six times.
For the filled triangle, eight cells, it has 3 eight times, and no zero.

*In standard terms:* the up and down Laplacians, $L^{\mathrm{up}} = \partial_{k+1}\partial_{k+1}^{*}$ and $L^{\mathrm{down}} = \partial_k^{*}\partial_k$.

### The Laplacian at every depth

[]{.assumes a="sizes grading"}

Hodge's theorem, two sections on, varies the sizes at every depth, so the Laplacian at every depth should be written down with them first.

Take values on the cells of depth $k$.
The coboundary sends them up a depth, $D_{k+1}^{\top}$.
Its adjoint in the weighted inner products of the section on sizes sends them back down:

$$\delta_k = W_{k-1}^{-1}\, D_k\, W_k.$$

*Why.*
For values $\alpha$ on depth $k-1$ and $\beta$ on depth $k$, $(D_k^{\top}\alpha, \beta)_{W} = \alpha^{\top} D_k W_k \beta = (\alpha, W_{k-1}^{-1} D_k W_k \beta)_W$.

The Laplacian on values of depth $k$ is the sum of the two round trips:

$$\Delta_k = D_k^{\top}\, W_{k-1}^{-1}\, D_k\, W_k \;+\; W_k^{-1}\, D_{k+1}\, W_{k+1}\, D_{k+1}^{\top}.$$

With every weight equal to 1 this is the $\Delta$ of the earlier sections, cut into depths.
On vertices, leaving out the empty cell, the second term alone is the graph Laplacian $D_1 G D_1^{\top}$.

**A small world that shows it.**
The hollow triangle, with edge weights $G = W_1 = \operatorname{diag}(2, 1, 1)$ on $e_{01}$, $e_{12}$, $e_{02}$ and weight 1 on the vertices.
There are no faces, so on the edges only the first term acts, $\Delta_1 = D_1^{\top} D_1 G$.
Its eigenvalues are 0, 3, and 5; with equal weights they were 0, 3, and 3.
Its zero mode is the value $(\tfrac12, 1, -1)$: the loop, divided cell by cell by the weights.
With equal weights it was $(1, 1, -1)$.
The number of zero modes stayed at one; its shape moved with the weights.

**How to compute it.**
Multiply the five matrices of each term and add.
The result is symmetric in the weighted inner product, not as a plain matrix: $W_k\Delta_k$ is symmetric.

*In standard terms:* the weighted combinatorial Hodge Laplacian $\Delta_k = d^{*}_{k}d_{k} + d_{k-1}d^{*}_{k-1}$ on cochains, with the adjoint taken in the diagonal inner products of discrete exterior calculus.

### Zero modes count rational holes

[]{.assumes a="sizes grading whole"}

The modes of $\Delta$ are those of [the harmonic split](#the-harmonic-split), now with sizes: a vector $v$ with $\Delta v = \lambda v$ is a mode, and a zero mode when $\lambda = 0$.

**What it means.**
A zero mode is a chain that is a cycle and a cocycle at once: $Dv = 0$ and $D^{\top}v = 0$.
It has no boundary, and it is not the boundary of anything in a way the inner product can see.
The number of independent zero modes in each depth equals the number of holes in that depth, **counted with fractions**.

**A small world that shows it.**
The hollow triangle has one zero mode: the loop $e_{01} + e_{12} - e_{02}$, divided by its length.
That is its one hole.
The filled triangle has none, and no holes.

**How to compute it.**
For a small world, find the eigenvalues of $\Delta$ and count the zeros.
For a large one, let it cool.
Put random values on the cells of depth $k$, and let them spread as heat does, by $\Delta$.
Everything fades except the zero modes.
Start from several random values at once, more of them than there are holes, and the number of independent values left at the end is $\beta_k$.
[Chapter 18](#two-ways-to-count-holes) does this for a world of sixteen million cells, and has a demonstration to try.

**What the zero modes miss.**
Torsion.
The projective plane's square form has a hole of order 2 in depth 1.
Its Laplacian, computed on all six cells, has eigenvalues 2, 2, 4, 4, 8, 8, and no zero.
With fractions every torsion hole disappears, and so does every zero mode that might have carried it.
No zero mode, with any sizes, carries torsion.

**What the rest of the spectrum sees.**
The nonzero eigenvalues do feel torsion, through their products.
Compare the face of the projective plane, which wraps its circle twice, with the face of a disc, which wraps it once.
$D_2^{\top}D_2$ is a single number for each: $2^2 + 2^2 = 8$ for the projective plane and $1^2 + 1^2 = 2$ for the disc.
Their ratio is 4, the square of the order of the torsion.
In general, determinants of the Laplacians, taken over the right pieces, weight each spanning piece of a world by the square of its torsion; Gil Kalai proved this for simplicial complexes in 1983.
The same products, assembled across all depths, are the **Reidemeister torsion** of Kurt Reidemeister and Wolfgang Franz (1935), whose continuum form is the analytic torsion of Daniel Ray and Isadore Singer (1971).
Jeff Cheeger (1979) and Werner Müller (1978) proved that the two agree on closed manifolds.
To tell lens spaces apart, Reidemeister's torsion is taken with values twisted by the fundamental group, as in the connections of [Chapter 14](#the-twisted-coboundary).
Art Duval, Caroline Klivans, and Jeremy Martin (2009) gave the simplicial matrix-tree theorem that counts the spanning pieces with these weights.

*In standard terms:* by Hodge's theorem, $\ker \Delta_k \cong H_k(\,\cdot\,; \mathbb{R})$; torsion appears in determinants of Laplacians (Kalai 1983; Reidemeister–Franz torsion; Ray–Singer analytic torsion), not in kernels.

### Hodge's theorem

[]{.assumes a="sizes grading empty"}

The number of zero modes does not depend on the sizes chosen.

**What it means.**
Give the cells any positive sizes.
The Laplacian changes, and so do most of its eigenvalues.
The number of zero modes in each depth stays the same: it is the number of holes counted with fractions, which does not mention sizes at all.

*Why.*
Every chain splits uniquely into three parts: a boundary, a coboundary in the chosen inner product, and a zero mode.
The boundaries are fixed by $D$.
The zero modes are the cycles orthogonal to the boundaries.
Changing the inner product tilts which cycle is called orthogonal, but each hole still has exactly one zero mode.

**A small world that shows it.**
The weighted triangle of [the Laplacian at every depth](#the-laplacian-at-every-depth) showed it on the edges: a size changed, an eigenvalue moved, and one zero remained, the loop.

On the vertices of the same triangle, keep the empty cell in the count, as this book does.
Then the vertex block is the graph Laplacian plus $D_0^{\top}D_0$, its eigenvalues are 3, 3, 5, and there is no zero: the constant potential is $D_0^{\top}$ of the value 1 on $\varnothing$, so it is exact, and depth 0 has no hole.
The graph Laplacian alone, which leaves out $\varnothing$, keeps the constant as its one zero; that zero counts the ordinary $\beta_0 = 1$, one piece.

*In standard terms:* the Hodge decomposition, $C_k = \operatorname{im}\partial_{k+1} \oplus \operatorname{im}\partial_k^{*} \oplus \ker\Delta_k$, for any inner product.
W. V. D. Hodge proved the smooth version between 1933 and 1941; Beno Eckmann proved this combinatorial one in 1944, and Jozef Dodziuk and Vijay Kumar Patodi showed in 1976 that the combinatorial Laplacians of finer and finer triangulations converge to the smooth one.

### The rest of the spectrum depends on the metric

[]{.assumes a="sizes"}

Everything about $\Delta$ except its zero modes changes with the sizes.

That includes the frequencies of waves, the rates of diffusion, the shapes of the modes, and the split into gradient and curl parts beyond the zero modes.
In the weighted triangle, one size changed from 1 to 2, and one eigenvalue moved from 3 to 5.

So counting and geometry divide the work like this.

| from counting alone | needs sizes on cells |
|:---|:---|
| the holes, with torsion | the Laplacian's nonzero eigenvalues |
| the number of zero modes | the zero modes' shapes |
| the coboundary, Stokes, cohomology | waves, heat flow, Ohm's law |
| conservation laws | field equations with sources |

*In standard terms:* homology is a topological invariant; the spectrum of the Laplacian is a geometric one, and it can hear much, though not all, of the shape of a manifold.

### Lorentzian signature

[]{.assumes a="signature manifold smooth quantum"}

Every size so far has been positive.
Spacetime needs one more kind of metric, and much of [Part VI](#part-vi.-where-counting-stops) depends on it.

**What it means.**
In special relativity the squared interval between two events is

$$s^2 = c^2 t^2 - x^2 - y^2 - z^2,$$

and the matrix of that form is $\eta = \operatorname{diag}(1, -1, -1, -1)$.
It is not positive.
A displacement is **timelike** when $s^2 > 0$, **spacelike** when $s^2 < 0$, and **null**, or lightlike, when $s^2 = 0$.
The null displacements from an event form its **light cone**: the paths of light through it.
A metric with one sign of one kind and the rest of the other is **Lorentzian**; a metric with all signs positive is **Euclidean**, or Riemannian.
Some books write $\eta = \operatorname{diag}(-1, 1, 1, 1)$; the physics is the same.

**What changes with it.**
The Hodge star still exists, with one more sign: on $k$-forms in $n$ dimensions, ${\star}{\star} = (-1)^{k(n-k)+s}$, where $s$ is the number of minus signs in the metric.
A Euclidean star can already square to $-1$, as on 1-forms in two dimensions; Lorentzian signature adds one sign, so on 2-forms in four dimensions ${\star}{\star}$ is $+1$ for a Euclidean metric and $-1$ for a Lorentzian one.
The weights $w_\sigma$ of the section on sizes can be negative.
Then the inner product of [the section on sizes](#sizes-on-cells) is not positive, the Laplacian becomes the wave operator, and Hodge's theorem, which counts zero modes, no longer applies as stated.
A light cone is set by the metric's angles alone: two metrics that differ by a positive factor at each point have the same light cones.
That is the **conformal class** of a metric, and [Part VI](#part-vi.-where-counting-stops) asks how much of it an order can supply.

**Where each program stands.**
Most of the discrete physics in this book is Euclidean.
Wilson's lattice gauge theory, the staggered fermions of [Chapter 15](#spinors), and Regge calculus as usually computed all work in Euclidean signature, with imaginary time, $t = -i\tau$, a step called **Wick rotation** after Gian-Carlo Wick (1954).
They do not continue the lattice back to real time.
Lattice computations of the strong force read masses and matrix elements off Euclidean correlations, and the bridge to a quantum theory in real time is a theorem: Konrad Osterwalder and Robert Schrader showed in 1973 and 1975 that Euclidean correlations with **reflection positivity** reconstruct one, and Osterwalder and Erhard Seiler proved reflection positivity for lattice gauge theory in 1978.
Hamiltonian lattice gauge theory, of John Kogut and Leonard Susskind (1975), works in real time with only space discrete.
The Ponzano–Regge model of [Part VI](#part-vi.-where-counting-stops) is three-dimensional and Euclidean, and is not continued at all.
Rafael Sorkin gave a Lorentzian Regge calculus in 1975, and the causal dynamical triangulations of [Part VI](#part-vi.-where-counting-stops) are built with Lorentzian edges, though their sums are computed after a Wick rotation.

**A small world that shows it.**
In two dimensions, $\eta = \operatorname{diag}(1, -1)$.
The edge from $(0,0)$ to $(1, 1)$ in units with $c = 1$ has $s^2 = 1 - 1 = 0$: it is null, and its length is zero although the edge is not.
A Euclidean size on that edge would be $\sqrt 2$; a Lorentzian one cannot be used to divide by.
That is the first place where a discrete Lorentzian theory must make a choice the Euclidean one never meets.

*In standard terms:* pseudo-Riemannian metrics of Lorentzian signature, the light cone, conformal classes, and Wick rotation; Lorentzian Regge calculus (Sorkin 1975).

### Circuits again

[]{.assumes a="sizes grading"}

A circuit is now complete.
Kirchhoff's two laws were the boundary and the coboundary of one matrix $D_1$.
Ohm's law is the metric $G$.

Put them together, keeping track of signs.
Potentials $\varphi$ on the junctions give $D_1^{\top}\varphi$ on the wires: the potential where a wire arrives minus the potential where it leaves.
Current runs from high potential to low, so Ohm's law reads $J = -G\,D_1^{\top}\varphi$.
At each junction, $D_1 J$ is the net current arriving along the wires, and with the current $s$ fed in from outside, the current law is $D_1 J + s = 0$.
Together:

$$s = -D_1 J = D_1\, G\, D_1^{\top}\, \varphi = Y \varphi.$$

The two minus signs cancel, which is why the formula is often written without them, but a computed current needs both: leave either one out and every current comes out backward.

The matrix $Y$ is the circuit's **admittance matrix**: the weighted graph Laplacian.

**A small world that shows it.**
The triangle with three unit resistors.
Ground $v_0$, so $\varphi(v_0) = 0$, feed a unit current in at $v_2$, and let it leave at $v_0$.
Solving $Y\varphi = s$ gives $\varphi(v_1) = \tfrac{1}{3}$ and $\varphi(v_2) = \tfrac{2}{3}$.
So the effective resistance between $v_0$ and $v_2$ is $\tfrac23$: the direct wire in parallel with the two-wire path.
The currents are $J = -D_1^{\top}\varphi = \bigl(-\tfrac13, -\tfrac13, -\tfrac23\bigr)$ on $e_{01}$, $e_{12}$, $e_{02}$.
All three are negative: the current runs against each edge's direction, from $v_2$ back to $v_0$, with $\tfrac23$ on the direct wire and $\tfrac13$ on the long way round, as it should.

**How to compute it.**
Delete the grounded vertex's row and column from $Y$, and solve the remaining system.

Kirchhoff's matrix-tree theorem says that the determinant of $Y$ with one row and column deleted, all conductances 1, is the number of spanning trees: here 3.
With conductances, the same determinant is a sum over the spanning trees, each weighted by the product of the conductances it keeps.
The same triangle, read as a one-loop Feynman graph, has the same three trees, and its first Symanzik polynomial lists them again ([Chapter 16](#feynman-diagrams)).

![The triangle's spanning trees, read as a circuit and as a Feynman graph](figures/the_triangle_s_spanning_trees_read_as_a_circuit_and_as_a_fey.svg)

*Figure 16. Left: the triangle circuit and its three spanning trees. Deleting $v_0$'s row and column of the admittance matrix $Y$ leaves a determinant with one term for each tree, the product of the conductances that tree keeps. Right: the same triangle as a one-loop Feynman graph, with a Feynman parameter on each line and momenta entering at the corners. Its first Symanzik polynomial has one term for each of the same trees, the parameter of the line that tree leaves out; with each parameter the reciprocal of a conductance, the two differ only by a factor, the product of all three conductances.*

**At scale.**
Elimination is right for a few thousand junctions and hopeless for a few million.
[Solving a large circuit](#solving-a-large-circuit), in Chapter 18, compares what else can be done.

*In standard terms:* a resistor network is a one-dimensional chain complex with a metric, and its admittance matrix is the weighted Laplacian.

::: {.demo card="circuit" title="Live: a circuit of three resistors"}
One unit of current enters at v₂ and leaves at v₀.
Change the three conductances and watch the potentials, the currents with their signs, and the effective resistance.

A negative current runs against its edge's direction.
The status line checks Kirchhoff's current law, junction by junction, with both minus signs in place.

Press Try it to start.
:::

### Two resistors in parallel

[]{.assumes a="sizes grading"}

The rule every student learns for two resistors side by side is a one-line consequence of $Y=D_1\,G\,D_1^{\top}$.

Both resistors join the same two junctions, $v_0$ and $v_1$, so both are edges with the same boundary, $\partial e_{01}=\partial e'_{01}=v_1-v_0$.
Their resistances $R_1$ and $R_2$ go into $G$ as conductances:

$$D_1=\begin{pmatrix*}[r]-1&-1\\1&1\end{pmatrix*},\qquad G=\begin{pmatrix}1/R_1&0\\0&1/R_2\end{pmatrix},\qquad Y=\Bigl(\frac1{R_1}+\frac1{R_2}\Bigr)\begin{pmatrix*}[r]1&-1\\-1&1\end{pmatrix*}.$$

Ground $v_0$ by deleting its row and column.
What is left of $Y$ is a single number, and its inverse $Z$, the **impedance**, is the resistance between the two junctions:

$$Z=\frac{1}{\dfrac1{R_1}+\dfrac1{R_2}}=\frac{R_1R_2}{R_1+R_2}.$$

![Two resistors in parallel, and their matrices](figures/two_resistors_in_parallel_and_their_matrices.svg)

*Figure 17. Left: two resistors in parallel, fed by a source. Right: the boundary matrix, the conductances, and the admittance matrix they make. With the lower junction grounded, one entry of $Y$ is left, the sum of the two conductances.*

**A small world that shows it.**
For $R_1=2$ and $R_2=3$, $Y=\tfrac{1}{2}+\tfrac{1}{3}=\tfrac{5}{6}$, so $Z=\tfrac{6}{5}$.

**In series.**
Put the same two resistors end to end instead, $e_{01}$ from $v_0$ to $v_1$ and $e_{12}$ from $v_1$ to $v_2$, and ground $v_0$.
Then

$$Y=\begin{pmatrix}\frac1{R_1}+\frac1{R_2}&-\frac1{R_2}\\[2pt]-\frac1{R_2}&\frac1{R_2}\end{pmatrix},\qquad Z=Y^{-1}=\begin{pmatrix}R_1&R_1\\R_1&R_1+R_2\end{pmatrix}.$$

The last entry is the resistance from $v_2$ to ground, $R_1+R_2$.
So conductances add in parallel and resistances add in series, and neither rule had to be put in by hand.

**How to compute it.**
For any circuit, invert the grounded $Y$.
The diagonal entry of $Z$ at a junction is the resistance between that junction and ground.

### The circuit as Hodge theory

[]{.assumes a="sizes grading"}

The solved circuit is the harmonic split of [Chapter 4](#the-harmonic-split), in physical form.

**What it means.**
Many currents obey the current law $D_1 J + s = 0$: any one of them plus any current that circulates, any cycle $z$ with $D_1 z = 0$.
The current that actually flows is the one of least dissipated power,

$$P(J) = \sum_e J_e^2 / G_e,$$

which is **Thomson's principle**, after William Thomson, Lord Kelvin.
In the inner product that weights each wire by $1/G_e$, least power means orthogonal to every cycle; and the currents orthogonal to the cycles are exactly those of the form $G\,D_1^{\top}\varphi$.
So Ohm's law is not an extra rule here: it is what the split chooses.
The circulating part of the solved current is zero.

**A small world that shows it.**
In the triangle of unit resistors, with one unit fed in at $v_2$ and taken out at $v_0$, the current $(0, 0, -1)$, all of it on the direct wire, obeys the current law, and so does $(0, 0, -1) + t\,(1, 1, -1)$ for any $t$, since $(1, 1, -1)$ is the loop.
The power is $t^2 + t^2 + (1 + t)^2$, least at $t = -\tfrac13$, which gives $\bigl(-\tfrac13, -\tfrac13, -\tfrac23\bigr)$, the current of the last section.
The least power is $\tfrac23$, the effective resistance.

**How to compute it.**
Solve the circuit as in the last section; or project any current that obeys the current law onto the coboundaries, by least squares in the weighted inner product.
The same projection ranks teams in [Chapter 18](#ranking).

The first homological treatment of Kirchhoff's laws is Hermann Weyl's paper of 1923, *Repartición de corriente en una red conductora*.
Gabriel Kron (1939), Raoul Bott and Richard Duffin (1953), J. Paul Roth (1955), and Franklin Branin (1966), whose diagram of network and vector calculus came before Tonti's, built on it, and Stephen Smale (1972) set the mathematics of circuits on it.
Henri Poincaré showed in 1900 that the incidence matrix of a graph is totally unimodular: every square piece of it has determinant $-1$, 0, or 1, which is why a circuit's holes never have torsion.

*In standard terms:* the Hodge decomposition of 1-chains of a weighted graph; Thomson's principle as orthogonal projection onto the cut space.

### Heat and waves

[]{.assumes a="sizes grading"}

The Laplacian drives the two simplest equations of change.

**Heat.**
A temperature $u$ on the vertices spreads as $\dfrac{du}{dt} = -L u$.
Each mode with eigenvalue $\lambda$ decays like $e^{-\lambda t}$.
Zero modes do not decay: in a connected world, the constant temperature is the one state that heat flow leaves alone.

**Waves.**
A displacement $u$ on the vertices vibrates as $\dfrac{d^2u}{dt^2} = -L u$.
Each mode with eigenvalue $\lambda$ oscillates with angular frequency $\sqrt{\lambda}$.

**A small world that shows it.**
In the triangle with unit conductances, the nonzero eigenvalues are 3 and 3, so every non-constant temperature decays at rate 3, and every vibration has frequency $\sqrt 3$.
With one conductance doubled, the rates split into 3 and 5.

**How to compute it.**
Take small steps in time.
For heat, replace $u$ by $u-hLu$, again and again.
Each step multiplies a mode of eigenvalue $\lambda$ by $1-h\lambda$, so $h$ must be less than $2/\lambda$ for the largest eigenvalue; otherwise the fastest mode grows instead of fading.
In the triangle, $\lambda =3$, and $h$ must be less than $\tfrac23$.
Start with one unit of heat at $v_0$.
With $h=\tfrac{1}{4}$, the first step gives $(\tfrac{1}{2},\tfrac{1}{4},\tfrac{1}{4})$ and the second $(\tfrac{3}{8},\tfrac{5}{16},\tfrac{5}{16})$, on the way to $\tfrac13$ everywhere.
With $h=0.7$, the first gives $(-0.4,0.7,0.7)$ and the second $(1.14,-0.07,-0.07)$, and the swings get wider without end.
The largest eigenvalue is never more than twice the largest total conductance at a vertex, so a safe step can be chosen without finding it.

For waves, keep the last two states, and replace the older one by $2u-u_{\text{old}}-h^2Lu$.
The limit is then $h<2/\sqrt{\lambda}$, which on a grid is the condition of Courant, Friedrichs, and Lewy in [Chapter 18](#computation).

::: {.demo card="heat" title="Live: heat and waves on a graph"}
Click a vertex to warm it, press Play, and watch the heat spread along the edges until every vertex of a piece has the same temperature.
Switch to Waves, and the same start swings back and forth instead.

The bars show how much of each mode is left.
In heat, a mode with a larger eigenvalue fades faster; the zero mode, in gold, does not fade at all.

Press Try it to start.
:::

On edges, the same equations with $\Delta$ in place of $L$ give the discrete wave equation for the electromagnetic potential, as on Yee's grid.

How much of a shape its vibrations reveal is Mark Kac's question of [hearing the shape of a drum](https://en.wikipedia.org/wiki/Hearing_the_shape_of_a_drum).

### $D + D^{\top}$

[]{.assumes a="sizes"}

The Laplacian has a square root.

$$(D + D^{\top})^2 = D^2 + DD^{\top} + D^{\top}D + (D^{\top})^2 = \Delta,$$

since the outer terms vanish.

**What it means.**
Dirac found a square root of the wave operator using matrices that anticommute.
Here the identity $D^2 = 0$ does the same work: the square of $D + D^{\top}$ has no cross terms.

In the continuum, $D^{\top}$ plays the part of $d$, and $D$ plays its **adjoint**, written $\delta$.
So $D + D^{\top}$ matches $d + \delta$, whose square is $d\delta + \delta d$, the Laplacian.
Erich Kähler's 1962 version of the Dirac equation is written with $d - \delta$; with the usual sign of $\delta$, its square is the Laplacian with the opposite sign, matching Dirac's $(\gamma^\mu\partial_\mu)^2$.
The difference is a convention.

**A small world that shows it.**
In the hollow triangle, $D + D^{\top}$ is a symmetric matrix of size 7 with eigenvalues $0$ once, $+\sqrt3$ three times, and $-\sqrt3$ three times.
Squaring them gives $0$ once and $3$ six times: the eigenvalues of $\Delta$ in [the harmonic split](#the-harmonic-split).
The zero mode is the loop again.

**What it needs.**
The adjoint is taken in an inner product.
So $D + D^{\top}$ as a Dirac operator assumes sizes on the cells, here all equal to 1.

*In standard terms:* the Dirac–Kähler operator $d + \delta$ on the full exterior algebra; [Chapter 15](#spinors) says what it does and does not give.

### Telling the modes apart

[]{.assumes a="sizes grading"}

The difference of the two Laplacians separates the kinds of mode.

$$K = DD^{\top} - D^{\top}D.$$

[Chapter 4](#what-the-rule-alone-gives) met $K$ with no depth and every cell of size 1; here the sizes are free, and the split is taken depth by depth.

Every chain splits into a boundary part, a coboundary part, and a zero mode.
On a boundary only $DD^{\top}$ acts, so $K = +\Delta$ there.
On a coboundary only $D^{\top}D$ acts, so $K = -\Delta$.
On a zero mode, $K = 0$.

**What it means.**
On edges, $K$ separates circulating fields, the transverse part that light carries, from gradient fields, the longitudinal Coulomb part.

**The modes come in pairs.**
$D$ carries a coboundary mode to a boundary mode with the same eigenvalue of $\Delta$, and $D^{\top}$ carries it back.
So the nonzero eigenvalues of $K$ come in pairs, $+\lambda$ and $-\lambda$, and only the zero modes are unpaired.
This is the pattern of supersymmetric quantum mechanics, where an operator $Q$ with $Q^2 = 0$ pairs every state except those of zero energy; Edward Witten used it in 1982 to count zero-energy states by topology.

**A small world that shows it.**
For the hollow triangle, $K$ has eigenvalues $-3$ three times, $0$ once, and $+3$ three times.
The single zero is the loop.
Filling the triangle removes it: $-3$ four times and $+3$ four times.

These splits depend on the sizes of the cells; the number of unpaired modes does not.

*In standard terms:* the Hodge decomposition, and the Witten index.

### The index of $D + D^{\top}$

[]{.assumes a="sizes parity empty"}

Split a world's chains into those of even depth and those of odd depth, counting the empty cell, at depth $-1$, as odd.
$D$ and $D^{\top}$ each change depth by one, so $D + D^{\top}$ carries even chains to odd chains, and back.

Take the part that goes from even to odd.
Its **index** is the number of independent solutions of its equation, minus the number of independent equations it fails to reach: the size of its kernel minus the size of its cokernel.
(The index of a zero of a flow, in [Chapter 10](#flows-and-the-euler-count), is a different number with the same name; both add up to the Euler count.)

**What it means.**
The kernel and cokernel are exactly the zero modes, of even and of odd depth.
So the index is the even holes minus the odd holes, counted with fractions:

$$\operatorname{index}\bigl(D + D^{\top}\bigr)_{\text{even} \to \text{odd}} = \sum_k (-1)^k\,\beta_k,$$

the Euler count of [Chapter 8](#holes-depth-by-depth), in its reduced form: with the empty cell counted, it is $\tilde\chi = \chi - 1$.
For a finite matrix the index is also the size of its domain minus the size of its range, the alternating count of cells, which is the other side of the Euler count.
So the theorem is the Euler count once more, now read as a statement about an operator.

**A small world that shows it.**
The hollow triangle has three vertices at even depth, and the empty cell and three edges at odd depth.
$D + D^{\top}$ from even to odd is a matrix with 3 columns and 4 rows.
Its kernel is zero, and its cokernel is one-dimensional: the loop.
The index is $0 - 1 = -1$, and the alternating count of cells is $3 - 4 = -1$.
That is the reduced count of a circle: $\chi = 0$, and $\tilde\chi = -1$.
Leave the empty cell out and the index becomes 0, which is $\chi$; the hollow tetrahedron gives $+1$ with $\varnothing$ and 2 without, against $\chi(S^2) = 2$.

**Why it matters.**
In the continuum, $d + \delta$ from even forms to odd forms on a closed manifold has index equal to the Euler characteristic, which matches the count without $\varnothing$; and the **Atiyah–Singer index theorem** of Michael Atiyah and Isadore Singer, announced in 1963 and proved in 1968, computes such indices from local data: for a surface, the Euler characteristic is the integral of the curvature, divided by $2\pi$, which is the Gauss–Bonnet theorem.
On a world the same index is a count of cells, and the curvature integral has a discrete counterpart in the angle deficits of [Chapter 14](#connections): on a closed surface built from flat triangles, the deficits at the vertices add to $2\pi\chi$, as Descartes knew for polyhedra.
The analytic content of the theorem, that the index is stable under any continuous change of the operator, is what this finite version does not need: here the index is fixed because the matrix's size is.

*In standard terms:* the index of the de Rham operator $d + d^{*} : \Omega^{\text{even}} \to \Omega^{\text{odd}}$ is $\chi(M)$; the Atiyah–Singer index theorem; Descartes' theorem on total angular defect.
