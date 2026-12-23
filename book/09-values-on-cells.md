## 9. Values on cells

*Chains are what a world is made of.*
*Values on cells are what measures them, and the transpose of $D$ acts on values with no help from anything else.*
*Summing a value over a boundary is Stokes' theorem.*

### Values on cells

[]{.assumes a="grading"}

Put a number on each cell of some depth.
A temperature on each vertex, a voltage on each edge, a flux through each face.
Such an assignment is a **cochain**, or more plainly, a **value on cells**.

A value $\varphi$ on the vertices of the triangle is three numbers: $\varphi(v_0)$, $\varphi(v_1)$, $\varphi(v_2)$.
A value on its edges is three numbers, one per edge.

A value and a chain look alike: both are a list of numbers, one per cell.
They are different kinds of thing.
A chain is something you have: a path, a surface, a flow.
A value is something that measures: given a chain, it returns a number.

Physics uses both, and keeps them apart.
A current is a chain: how much flows along each wire.
A voltage is a value: what you measure across each wire.
Their product, summed over the wires, is power.

[Chapter 4](#what-the-rule-alone-gives) met values with no depth, and showed that they have as many holes as chains, with the same torsion.
This chapter works with depth, where a value lives on the cells of one depth at a time.

*In standard terms:* a cochain of degree $k$ is a function on the cells of degree $k$; the cochains form the group $C^k = \operatorname{Hom}(C_k, \mathbb{Z})$.

### Two kinds of vector

[]{.assumes a="rule"}

The difference between chains and values is the difference between vectors and covectors.

A displacement in space is a vector: an arrow you can draw.
A gradient is a covector: it eats a displacement and returns the change in height along it.
Under a change of units, the two scale oppositely.
Double the unit of length, and a displacement's numbers halve while a gradient's numbers double.
That is why physics books write one with upper indices, $x^\mu$, and the other with lower ones, $\partial_\mu f$.

Chains are the vectors of a world, and values are its covectors.
A chain's coefficients say how much of each cell it holds.
A value's numbers say what each cell is worth.

In this book, both are written as columns of numbers indexed by cells.
That is a convenience, and it hides the difference.
The difference matters once, in [Chapter 12](#what-a-metric-adds): converting one kind into the other needs extra information, as raising or lowering an index needs a metric.

**A small world that shows it.**
Climb from $v_0$ to $v_2$ by way of $v_1$, along the path $e_{01} + e_{12}$.
Measure the rise along each edge in meters: 3 and 2.
Now measure in tenths of a meter.
The path does not change: it is still $e_{01} + e_{12}$, each edge taken once.
The value does: its numbers are now 30 and 20.
Adding the value along the path gives the total rise in the unit in use, 5 and then 50, as it should.
But a rule that turned the value into a chain by copying its numbers would give $3e_{01}+2e_{12}$ before the change and $30e_{01}+20e_{12}$ after it.
Copying is not a rule about the world, only about the unit, and making it one is what sizes do in [Chapter 12](#sizes-on-cells).

*In standard terms:* chains transform **covariantly** with maps of worlds, pushing forward; cochains transform **contravariantly**, pulling back.
Physics often uses the opposite names for the components, contravariant for vectors and covariant for covectors.

### The pairing

[]{.assumes a="rule"}

A value measures a chain by summing:

$$\langle \varphi, c \rangle = \sum_{\text{cells } \sigma} \varphi(\sigma)\, c_\sigma,$$

where $c_\sigma$ is the coefficient of cell $\sigma$ in $c$.

**A small world that shows it.**
Put a potential $\varphi$ on the vertices of the triangle: $\varphi(v_0) = 0$, $\varphi(v_1) = 3$, $\varphi(v_2) = 5$.
Pair it with the chain $v_2 - v_0$: $\langle \varphi, v_2 - v_0 \rangle = 5 - 0 = 5$.
That is the potential difference between the two ends.

Put a value $\omega$ on the edges: $\omega(e_{01}) = 3$, $\omega(e_{12}) = 2$, $\omega(e_{02}) = 5$.
Pair it with the loop $\ell = e_{01} + e_{12} - e_{02}$: $3 + 2 - 5 = 0$.
That is the total difference around the loop.

The pairing is the discrete form of integration.
Pairing a value on edges with a path is integrating a field along it.
Pairing a value on faces with a surface is integrating a flux through it.

*In standard terms:* the pairing is the evaluation of a cochain on a chain, $\langle \varphi, c \rangle = \varphi(c)$; in the continuum, $\int_c \varphi$.

### The coboundary

[]{.assumes a="grading"}

Given a value on the cells of one depth, there is a natural value on the cells of the next depth: sum the value around each cell's boundary.
That is the **coboundary**:

$$(D^{\top}\varphi )(\sigma )=\langle \varphi ,\partial \sigma \rangle .$$

As the symbol says, the coboundary is the transpose of $D$.

The column of $D$ for a cell lists its boundary; the row of $D^{\top}$ for that cell lists the same numbers, and multiplying it by $\varphi$ sums $\varphi$ over the boundary.

**A small world that shows it.**
With the potential $\varphi = (0, 3, 5)$ on the triangle's vertices, $D_1^{\top}\varphi$ gives each edge the difference of the potentials at its ends:

$$(D_1^{\top}\varphi )(e_{01})=3-0=3,\quad (D_1^{\top}\varphi )(e_{12})=5-3=2,\quad (D_1^{\top}\varphi )(e_{02})=5-0=5.$$

That is the value $\omega$ of the last section: the voltage differences of the potential, arriving minus leaving.
This book's $D_1^{\top}\varphi$ is a **rise**, arriving minus leaving; the drop of circuit language is its negative, and Ohm's law in [Chapter 12](#circuits-again) carries that sign, $J = -G\,D_1^{\top}\varphi$.
**How to compute it.**
One line for each cell: go around its boundary, and add up the values with their signs.
On edges, that is the value where the edge arrives minus the value where it leaves.
The matrix never has to be written down, and no cell has to wait for another, so a machine with ten thousand arithmetic units can use all of them at once.

The coboundary of a value on vertices is its discrete **gradient**.
On the next depth, the coboundary of a value on edges gives each face the circulation around it: a discrete **curl**.
One step further, a value on faces gives each solid its net outward flux: a discrete **divergence**.

Nothing here needed lengths, angles, or areas.
The coboundary is read off $D$ alone.

*In standard terms:* the coboundary operator, the discrete exterior derivative.
It is often written $\delta$ or $d$; this book writes $D^{\top}$, and from [Chapter 12](#what-a-metric-adds) on keeps $\delta$ for the adjoint of $d$.

### Stokes on a world

[]{.assumes a="rule"}

The definition of the coboundary, written once for every chain, is a theorem:

$$\langle D^{\top}\varphi, c \rangle = \langle \varphi, D c \rangle.$$

In words: summing the coboundary of a value over a chain is the same as summing the value over the chain's boundary.

**What it means.**
This is **Stokes' theorem**, exactly.
In the continuum it reads $\int_c d\varphi = \int_{\partial c} \varphi$.
For a value on vertices and a path, it is the fundamental theorem of calculus: the sum of the differences along a path is the potential difference between its ends.
For a value on edges and a surface, it is Green's and Stokes' theorems: the total circulation over a surface is the circulation around its edge.
For a value on faces and a solid, it is the divergence theorem.

**A small world that shows it.**
Take the path $e_{01} + e_{12}$ and the potential $\varphi = (0, 3, 5)$.
Left side: $\langle D^{\top}\varphi ,e_{01}+e_{12}\rangle =3+2=5$.
Right side: $\langle \varphi, v_2 - v_0 \rangle = 5 - 0 = 5$.

**How to compute it.**
It holds for every matrix, because $a^{\top}(D^{\top}b) = (Da)^{\top}b$ is the definition of the transpose.
The content is in the reading: the transpose of the boundary matrix is the derivative, and Stokes' theorem is the statement that they are transposes.

Stokes' theorem on a world has been checked by machine: `stokes` in [Chapter 20](#the-machine-checked-core).

In the continuum this is the [generalized Stokes theorem](https://en.wikipedia.org/wiki/Generalized_Stokes_theorem); Victor Katz traces its history from Gauss, Ostrogradsky, and Green to Kelvin and Stokes; it went on through Vito Volterra (1889) and Henri Poincaré (1899) to Élie Cartan's form for differential forms of every degree (1922, and in full in 1945).

### Closed and exact values

[]{.assumes a="rule"}

The identity has a mirror image for values.
Since $D^2 = 0$, also

$$(D^{\top})^2 = (D^2)^{\top} = 0.$$

The coboundary of a coboundary is zero.
Read in the old language: the curl of a gradient is zero, and the divergence of a curl is zero.

A value with zero coboundary is **closed**.
[Chapter 1](#no-loose-ends-1) used the same word for chains, where a closed chain is a cycle; for values it means zero coboundary, and the context always says which is meant.
A value that is the coboundary of something is **exact**.
Every exact value is closed.
The question that defines a hole, read on values, is the converse: is every closed value exact?

**A small world that shows it.**
In the filled triangle, the value $\omega = (1, 0, 0)$ on the edges, 1 on $e_{01}$ and 0 elsewhere, has coboundary $\langle \omega, \partial f_{012} \rangle = 1$ on the face.
It is not closed.

In the hollow triangle, with no face, every value on edges is closed.
The value $\omega = (1, 0, 0)$ is closed, and it is not exact.
An exact value $D^{\top}\psi$ gives the loop $\langle D^{\top}\psi ,\ell \rangle =\langle \psi ,\partial \ell \rangle =0$, by Stokes.
But $\langle \omega, \ell \rangle = 1$.

**How to compute it.**
To test whether a value is closed, take its coboundary and look for anything that is not zero.
To test whether it is exact, try to build the potential.
On edges that is a walk, given in the section on [potentials](#potentials) below; at other depths, solve $D^{\top}\psi =\omega$.

*In standard terms:* closed forms, $d\omega = 0$, and exact forms, $\omega = d\psi$.

### Cohomology

[]{.assumes a="grading whole"}

A closed value that is not exact, counted up to exact values, is a **cohomology class**: a hole seen from the side of values.

$$H^k = \frac{\text{closed values on depth } k}{\text{exact values on depth } k} = \frac{\ker D_{k+1}^{\top}}{\operatorname{im} D_k^{\top}}.$$

**What it means.**
A cohomology class is a measurement that a hole makes possible.
In the hollow triangle, the value $\omega$ measures how many times a loop winds around the missing face.
On any boundary it gives 0; on the loop it gives 1.
In the filled triangle there is no such measurement, because every loop bounds.

That reading is right for holes counted by Betti numbers, and wrong for torsion.
The face wrapped twice has a cohomology class in depth 2: the value 1 on its face is closed, since there is nothing above it, and it is not exact, since every coboundary from the edges gives the face an even number.
Yet it pairs to zero with every cycle of depth 2, because the face is not a cycle and there is no other.
So this class measures nothing by pairing.
It records instead that a loop goes around twice, which is a relation among chains, not a measurement of any one of them.

**How to compute it.**
The same way as homology, with the transposed blocks.
Counted with fractions, cohomology and homology have the same size in every depth: the Betti numbers count both.
Over the whole numbers they differ in where torsion appears.
For the face wrapped twice, homology has its torsion in depth 1, and cohomology has it in depth 2.

*In standard terms:* $H^k$ is the cohomology of the world; the universal coefficient theorem, $H^k \cong \operatorname{Hom}(H_k, \mathbb{Z}) \oplus \operatorname{Ext}(H_{k-1}, \mathbb{Z})$, relates it to homology, shifting torsion up by one degree; the classes from $\operatorname{Ext}$ pair to zero with every cycle.

### Kirchhoff's voltage law, correctly

[]{.assumes a="grading"}

Kirchhoff's voltage law says the voltage differences around every loop add to zero.
It is often read as $(D^{\top})^2 = 0$.
That reading is wrong, and the reason matters.

$(D^{\top})^2 = 0$ says that differences coming from potentials circulate to zero around the boundary of every **face**.
A circuit has no faces.
So that identity says nothing about a circuit.

The voltage law is stronger: differences add to zero around every **loop**, whether or not the loop bounds a face.
It follows from the pairing.
A loop $z$ is a cycle, $Dz = 0$.
If the differences come from a potential, $\omega = D^{\top}\varphi$, then

$$\langle \omega, z \rangle = \langle D^{\top}\varphi, z \rangle = \langle \varphi, Dz \rangle = 0.$$

**A small world that shows it.**
In the hollow triangle, the differences $(3, 2, 5)$ come from the potential $(0, 3, 5)$, and around the loop they give $3 + 2 - 5 = 0$.
The differences $(1, 0, 0)$ come from no potential, and around the loop they give 1.

The converse holds too, for every cell complex: differences that add to zero around every cycle come from a potential.
That is a statement about holes of depth 1: a closed value is exact when it pairs to zero with every cycle.
Over the whole numbers it needs one condition, that the holes of depth 0 have no torsion; in a cell complex they never do, since the reduced holes of depth 0 just count the extra pieces.
In a world that is not a cell complex it can fail.
The square of two cells of [Chapter 4](#cells-with-many-ends), with $x$ and $y$ at depth 1, has no cycles of depth 1 at all, so every value on $x$ and $y$ pairs to zero with every cycle; but $D_1^{\top}$ has invariant factors 1 and 2, so the value $(1,0)$ is not a coboundary of any whole-number potential.
With fractions allowed, the converse always holds.
**How to compute it.**
A large circuit has far too many loops to check them all, and there is no need.
Choose a spanning tree.
Each edge left out of it closes exactly one loop with the tree, and every other cycle is a sum of those loops, so the law holds everywhere if it holds around them.
In a connected circuit there are edges $-$ vertices $+\ 1$ of them.
The triangle has $3-3+1=1$.
A circuit with a thousand junctions and two thousand wires has 1,001.

The gap between "zero around every face" and "zero around every loop" is exactly the loops that bound no face.

*In standard terms:* $\operatorname{im} \partial_1^{\top} = (\ker \partial_1)^{\perp}$; the voltage law is orthogonality to cycles, not $d^2 = 0$.

### Potentials

[]{.assumes a="grading empty"}

When is a field the gradient of a potential?

**What it means.**
A value $\omega$ on the edges is a gradient, $\omega = D_1^{\top}\varphi$, exactly when it sums to zero around every cycle, in every cell complex; the last section showed the one condition, no torsion in depth 0, that whole numbers need beyond that.
If it is closed but some cycle gives a nonzero sum, the world has a hole of depth 1 there, and no potential exists.

**A small world that shows it.**
The differences $(3, 2, 5)$ on the triangle sum to zero around the loop, so they are a gradient: of $(0, 3, 5)$, or of $(7, 10, 12)$, or of any potential that differs by a constant.
The constant is invisible: adding the same number to every vertex's potential changes no difference.

**How to compute it.**
In a world whose depth-1 cells are ordinary edges, with two ends, pick a starting vertex and give it potential 0.
Walk out along edges; each new vertex gets the previous potential plus the difference along the edge walked.
If every cycle sums to zero, every route gives the same answer.
If one does not, the walk returns to a vertex with a different value.

Try it on the differences $(1, 0, 0)$.
Start with 0 at $v_0$; then $v_1$ must be 1, and $v_2$ must be 1, and then $e_{02}$ should carry 1, not 0.
The walk fails because the loop sums to 1.
In the hollow triangle the value is closed, and the loop is a hole.
Fill the triangle, and the value is no longer closed: the face carries $D_2^{\top}\omega =1+0-0=1$, the discrete curl, which records how far $\omega$ is from being a gradient.

::: {.demo card="cobound" title="Live: potentials, differences, and the loop"}
Set a potential on the three vertices of the triangle and watch the drops on the edges: they always add to zero around the loop.

Then switch to setting the drops yourself.
When they add to zero around the loop, the figure finds a potential for them; when they do not, no potential exists, and filling the face shows where the failure is recorded.

Press Try it to start.
:::

The constant that drops out has a source in the world: the empty cell.
$D_0^{\top}$ sends the value 1 on $\varnothing$ to the value 1 on every vertex, the constant potential, and its gradient is zero because $D_1^{\top}D_0^{\top} = 0$.

In physics these are [conservative fields](https://en.wikipedia.org/wiki/Conservative_vector_field); in the [Aharonov–Bohm effect](https://en.wikipedia.org/wiki/Aharonov%E2%80%93Bohm_effect), a closed field that is not exact has measurable consequences.

### What the transpose did not need

[]{.assumes a="rule"}

Everything in this chapter used only the matrix $D$.

- The pairing sums products of a value and a chain, cell by cell.
- The coboundary is the transpose of $D$, acting on values.
- Stokes' theorem is the definition of the transpose.
- Closed and exact values, and cohomology, are read from $D^{\top}$.
- The voltage law is orthogonality to cycles.

None of it used lengths, angles, areas, or volumes.
That is why these results are **topological**: they survive any stretching of a shape that keeps its cells.

What does need more is converting a value into a chain.
A voltage is a value; a current is a chain.
Turning one into the other is Ohm's law, and it needs a conductance on each wire.
In general, converting values into chains needs a size for each cell.
[Chapter 12](#what-a-metric-adds) shows that every Laplacian, every vibration, and every wave rests on that choice.

*In standard terms:* the exterior derivative and Stokes' theorem are metric-free; the Hodge star is not.

### Kirchhoff complete

[]{.assumes a="grading"}

Both of Kirchhoff's laws now have their matrix forms.

| law | statement | matrix form | what it uses |
|:---|:---|:---|:---|
| current | at every junction, current in equals current out | $D_1 J + s = 0$, with $s$ the current fed in from outside | the boundary $D_1$, acting on the chain $J$ |
| voltage | around every loop, differences add to zero | $V = D_1^{\top}\varphi$ for a potential $\varphi$ | the coboundary $D_1^{\top}$, acting on the value $\varphi$ |

The current law is the boundary acting on a chain.
The voltage law is the coboundary acting on a value.
They are transposes of one matrix.

To solve a circuit, one more law is needed: Ohm's law, which says how much current each voltage drives.
That law turns a value into a chain, and it needs a conductance on each wire.
[Chapter 12](#what-a-metric-adds) completes the circuit.

Gustav Kirchhoff also showed, in 1847, that the solution can be written as a sum over the spanning trees of the circuit: the sets of wires that reach every junction and close no loop.

*In standard terms:* a circuit is a one-dimensional chain complex with a metric; the current and voltage laws are its two halves.

### Forms in coordinates

[]{.assumes a="smooth"}

Differential forms are the continuum's values on cells, and they need a few symbols.
This section introduces them on the plane, with coordinates $x$ and $y$, as the continuum gloss on this chapter's values; [Chapter 13](#from-cochains-to-forms) puts the two side by side.

**The symbols.**
$dx$ is the form that eats a small displacement and returns its change in $x$; $dy$ returns its change in $y$.
A **1-form** is a combination $\alpha = P\,dx + Q\,dy$, with $P$ and $Q$ functions of position.
Integrating it along a curve adds up $P\,dx + Q\,dy$ over the small steps of the curve.

$dx \wedge dy$ eats a small parallelogram and returns its signed area: positive when its sides turn counterclockwise from the first to the second.
Swapping the sides swaps the sign, so $dy \wedge dx = -dx \wedge dy$ and $dx \wedge dx = 0$.
That rule, the **wedge**, is what makes forms oriented, as cells are.
A **2-form** on the plane is $F\,dx \wedge dy$.

**The derivative.**
For a function $f$, $df = \dfrac{\partial f}{\partial x}\,dx + \dfrac{\partial f}{\partial y}\,dy$: the change of $f$ along each small step.
For a 1-form, $d(P\,dx + Q\,dy) = \Bigl(\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y}\Bigr)\,dx \wedge dy$: the circulation around each small square.
The derivative of the derivative is zero, because mixed partial derivatives are equal: $d(df) = (f_{yx} - f_{xy})\,dx \wedge dy = 0$.

**Two more operations.**
The **pullback** carries a form along a map: if a curve is given by $x(t)$ and $y(t)$, the form $P\,dx + Q\,dy$ pulls back to $(P\,\dot x + Q\,\dot y)\,dt$ on the curve's parameter, and integrating it is integrating along the curve.
The **interior product** $i_X$ feeds a vector field $X$ into the first slot of a form: $i_X(dx \wedge dy) = X^x\,dy - X^y\,dx$.
[Chapter 17](#mechanics-and-the-quantum) uses it, with Cartan's formula $\mathcal{L}_X = i_X\,d + d\,i_X$ for the rate of change of a form carried along the flow of $X$.

**A small world that shows it.**
Take the unit square with corners $v_0 = (0, 0)$, $v_1 = (1, 0)$, $v_2 = (1, 1)$, $v_3 = (0, 1)$.
Its edges are $e_{01}$ along the bottom, $e_{12}$ up the right side, $e_{23}$ back along the top, and $e_{03}$ up the left side, and its face $f$ has boundary $e_{01} + e_{12} + e_{23} - e_{03}$.

Let $\alpha = x\,dy$.
Integrated over the edges: on $e_{01}$ and $e_{23}$, $y$ does not change, so 0; on $e_{12}$, $x = 1$ and $y$ rises by 1, so 1; on $e_{03}$, $x = 0$, so 0.
Integrating over each cell turns a form into a value on cells, written $R\alpha$, the de Rham map of [Chapter 13](#integrating-a-form-over-cells): here $R\alpha = (0, 1, 0, 0)$.
Its derivative is $d\alpha = dx \wedge dy$, which integrates to 1, the area, over the face.

Now check the coboundary: $D_2^{\top} R\alpha$ on the face sums $R\alpha$ around its boundary, $0 + 1 + 0 - 0 = 1$.
The two agree: integrating the derivative over the face gives what summing the integrals around its edges gives.

The same works one depth down.
Let $f = xy$, with values $0, 0, 1, 0$ at the four corners.
$df = y\,dx + x\,dy$ integrates to $0$ on $e_{01}$, $1$ on $e_{12}$, $-1$ on $e_{23}$, and $0$ on $e_{03}$.
The coboundary of the corner values gives the same four numbers: $0 - 0$, $1 - 0$, $0 - 1$, $0 - 0$.

[Chapter 13](#it-commutes-with-the-derivative) turns this into a theorem.

Differential forms of every degree and their derivative $d$ are Élie Cartan's, from 1899 ("Sur certaines expressions différentielles et le problème de Pfaff"); the wedge product goes back to Hermann Grassmann's *Ausdehnungslehre* (1844).

*In standard terms:* the exterior algebra of differential forms on $\mathbb{R}^2$, the exterior derivative, pullback, and interior product, as in Harley Flanders' *Differential Forms* (1963) and Theodore Frankel's *The Geometry of Physics*.
