# Part I. The idea

## 1. No loose ends {#no-loose-ends-1}

*The boundary of a shape has no boundary of its own.*
*That one fact is the subject of this book.*

### Wheeler's idea

Physics is full of conservation laws; [Appendix A](#a.-conservation-laws-in-physics) lists them.
Electric charge is never created or destroyed.
The current flowing into a junction of wires equals the current flowing out.
Magnetic field lines never begin or end.
The energy and momentum of matter obey a local, covariant conservation law, even in curved spacetime.

Each law is usually derived on its own, from its own equations.
Yet they all say the same thing.
Élie Cartan's papers of 1922 to 1925 on the "moment of rotation", and his lectures of 1928 on the geometry of curved spaces, already held the geometric reading for gravity, but physicists largely overlooked it.
Charles Misner and John Archibald Wheeler brought it out in a paper for the memorial volume to Aleksei Petrov (Kiev, 1972), and in *Gravitation* (1973), written with Kip Thorne, they showed that the identities that make energy and momentum conserved in general relativity are a single geometric fact: **the boundary of a boundary is zero.**
The same fact gives conservation of charge in electromagnetism and of current in a circuit.

In a working paper of 1982, *Physics and Austerity: Law Without Law*, Wheeler went further.
He proposed the boundary of a boundary as the root of field theory, and asked how much physics could be deduced from it alone.
His phrase was "law without law": the laws of physics might be consequences of something too simple to be called a law.

In a paper of 1989, *Information, Physics, Quantum: The Search for Links*, he laid the program out as a list.

- **Three questions.** Why there is existence at all; why there is the quantum; and how many observers, each asking their own questions, come to share one world.
- **Four things to do without.** An endless stack of explanations, each resting on another; laws fixed in advance; the continuum; and space and time as things given.
- **Five clues.** That the boundary of a boundary is zero; that a question never asked has no answer; that no moment in time is privileged, just as Copernicus found no place to be; "consciousness", in his quotation marks; and that large numbers of simple things do what none of them does alone.

The first clue is the subject of this book, and doing without the continuum is where it starts.
The other clues, and the questions, it leaves alone.

The identity does not need smooth space and time.
It holds in discrete form, with no approximation, on the grids that computers use to simulate electromagnetism, on the lattices of particle physics, and in the networks of electrical circuits.
In each, it is a matter of counting ends.

If one identity sits under so many conservation laws, it makes sense to understand it completely, on its own terms, with nothing else added: without space, without time, without a metric, and without continuity.
That is what the following chapters do.
They write the identity with whole numbers, build the smallest object that carries it exactly, and follow how much of the language of smooth shapes grows out of it.
They also mark where the identity runs out, and what has to be added by hand.

### A closed loop has no ends

Draw a region on a sheet of paper and walk around its edge, keeping the region on your left.
The walk has a direction, and it never ends: every point you arrive at, you also leave.

This works in other dimensions, too.
The surface of a ball is a sphere, and a sphere has no edge at all.

So the edge of a region is a loop, and a loop has no edge.
The surface of a solid is closed, and a closed surface has no edge.
In short, **the boundary of a boundary is zero.**

That simple observation has profound implications.
It holds exactly, and much of physics is about what flows along edges or across surfaces.
A current that enters a region must leave it somewhere.
A field line that enters a closed surface must leave it.
A debit in one account is a credit in another.
Each of these is the boundary of a boundary, applied to a different kind of thing.

The rest of this chapter writes the identity with whole numbers and signs, starting with the smallest example.

### One edge

Start with the smallest shape that has a boundary: an edge.
It runs from a vertex $v_0$ to a vertex $v_1$, and it is written $e_{01}$.

Its **boundary** is its two ends, the places where you cannot go further along the edge without turning around.
They are counted with signs: plus the end it arrives at, minus the end it leaves.

$$\partial e_{01} = v_1 - v_0.$$

A vertex has a boundary too: the **empty cell**, written $\varnothing$.
Every vertex has boundary $\varnothing$.

$$\partial v_0 = \varnothing, \qquad \partial v_1 = \varnothing.$$

This is a choice, so it helps to say which parts are chosen and which are forced.
A vertex cannot be its own boundary: then the boundary of its boundary would be the vertex again, not zero, and a boundary should be one dimension lower than what it bounds.
That leaves two options.
The common one in textbooks gives every vertex boundary 0.
The other, used here, gives every vertex the boundary $\varnothing$, a single extra cell one dimension below the vertices.
Topologists call this the **augmented** form.
Both satisfy the rule; the augmented form also counts ends, as the next paragraphs show.
The two give the same holes except in the lowest dimensions, which [Chapter 8](#holes-depth-by-depth) compares.

Now take the boundary of the boundary of the edge.
The boundary is $v_1 - v_0$, a sum of two vertices with signs.
Its boundary needs one more rule: **the boundary of a sum is the sum of the boundaries.**
This is a definition, and this is what makes boundaries count ends.
Lay two paths end to end: the ends of the combined path are the ends of each path, added together, and the end where they meet appears once with each sign and cancels.
So boundaries add, and a minus sign in front of a cell puts a minus sign in front of its boundary.
In matrix language, [Chapter 3](#cells-and-the-boundary-matrix) says this in one line: the boundary is a matrix, and matrices act linearly.
With that rule:

$$\partial(\partial e_{01}) = \partial v_1 - \partial v_0 = \varnothing - \varnothing = 0.$$

The end that arrives and the end that leaves cancel.

Two things made it work.
The first is the signs: without them, the two ends would add to $2\varnothing$, not cancel.
The second is the empty cell: without it, a vertex would have boundary 0, and nothing would record that the edge has exactly two ends.
An edge with three ends, or one, would pass just as well.
With the empty cell, the count is exact: an edge's ends must arrive and leave in equal number.

Now string edges into a path that does not close: $v_0 \to v_1 \to \cdots \to v_n$, the chain $e_{01} + e_{12} + \cdots + e_{n-1,n}$.
Its boundary is the sum of the boundaries of its edges:

$$(v_1 - v_0) + (v_2 - v_1) + \cdots + (v_n - v_{n-1}) = v_n - v_0.$$

With three edges, regroup the same sum so that each middle vertex sits beside its partner:

```{=html}
<div class="tele" role="math" aria-label="(v1 minus v0) plus (v2 minus v1) plus (v3 minus v2) equals minus v0 plus (v1 minus v1) plus (v2 minus v2) plus v3, which equals v3 minus v0"><span></span><span>(<i>v</i><sub>1</sub> − <i>v</i><sub>0</sub>) + (<i>v</i><sub>2</sub> − <i>v</i><sub>1</sub>) + (<i>v</i><sub>3</sub> − <i>v</i><sub>2</sub>)</span><span>=</span><span><span class="k">−<i>v</i><sub>0</sub></span> + <span class="x">(<i>v</i><sub>1</sub> − <i>v</i><sub>1</sub>)</span> + <span class="x">(<i>v</i><sub>2</sub> − <i>v</i><sub>2</sub>)</span> + <span class="k"><i>v</i><sub>3</sub></span></span><span>=</span><span><i>v</i><sub>3</sub> − <i>v</i><sub>0</sub></span></div>
```

Every vertex in the middle is the end of one edge and the start of the next, so it appears once with each sign and cancels.
Only the two ends of the whole path survive.

That cancellation is where the [fundamental theorem of calculus](#stokes-on-a-world) comes from.
Cut the interval from $a$ to $b$ into small steps, and add up the change of a function $f$ over each step.
The changes in the middle cancel in the same way, and the total is $f(b) - f(a)$.
In the limit of small steps, that is $\int_a^b f'(x)\,dx = f(b) - f(a)$.

### A triangle

Three edges join three vertices into a loop: $e_{01}$ from $v_0$ to $v_1$, $e_{12}$ from $v_1$ to $v_2$, and $e_{02}$ from $v_0$ to $v_2$.

Walk the loop $v_0 \to v_1 \to v_2 \to v_0$.
The last step runs along $e_{02}$ backward, so it enters the walk with a minus sign.
The loop is the sum

$$\ell = e_{01} + e_{12} - e_{02}.$$

Its boundary is the sum of the boundaries:

$$\partial \ell = (v_1 - v_0) + (v_2 - v_1) - (v_2 - v_0) = 0.$$

Every vertex appears twice, once arriving and once leaving.
The loop has no ends.

Now fill the triangle.
The filled triangle is a **face**, written $f_{012}$ because it touches $v_0$, $v_1$, and $v_2$.
Its boundary is the loop around it, turning the way the walk turned:

$$\partial f_{012} = e_{01} + e_{12} - e_{02}.$$

So the boundary of the boundary of the face is $\partial \ell = 0$.
The face has a boundary; its boundary has none.

The pattern is the same as for the edge, one dimension higher.
The edge's boundary was two vertices that cancel.
The face's boundary is three edges whose ends cancel in pairs.

The same cancellation works for a region made of many faces.
Cover a square with a grid of four smaller squares, each turned the same way, and add their boundaries.
The grid has 12 edges.
The 4 edges inside the square each lie between two small squares, which run along them in opposite directions, so they cancel.
The 8 edges on the outside survive, and their sum is the loop around the big square.
So the sum of the boundaries of the pieces is the boundary of the whole.

That is where [Green's theorem](#stokes-on-a-world) comes from.
Add up the circulation of a field around each small square of a fine grid.
Circulation along the inside edges cancels, and what is left is the circulation around the edge of the region.
In the limit of small squares, the circulation around each square becomes the curl times its area, and the sum becomes the integral of the curl over the region.

### A tetrahedron

Add a fourth vertex $v_3$ above the triangle, and join it to the other three.
There are now four triangles and six edges.
Fill the inside, and the solid is a **tetrahedron**, written $s_{0123}$.

Its boundary is its four triangles, each turned to face outward:

$$\partial s_{0123} = f_{123} - f_{023} + f_{013} - f_{012}.$$

Every edge of the tetrahedron lies on exactly two of the triangles.
Turned outward, the two triangles run along their shared edge in opposite directions.
So when the boundaries of the four triangles are added, every edge appears once with a plus sign and once with a minus sign, and

$$\partial(\partial s_{0123}) = 0.$$

![The boundary of a boundary on a tetrahedron](figures/the_boundary_of_a_boundary_on_a_tetrahedron.svg)

*Figure 1. A tetrahedron drawn flat: $v_3$ sits above the middle of the triangle $v_0 v_1 v_2$. Left: edges only, with a closed loop in gold. Middle: the four triangles, hollow, with the boundary of $f_{013}$ in gold. Right: the solid, whose boundary is the four triangles.*

Three cases now share one pattern.
The edge's ends cancel.
The face's edges meet end to end.
The solid's faces meet edge to edge.
A tetrahedron is the three-dimensional **simplex**: the simplest solid, with the fewest corners a solid can have.
The vertex, the edge, and the triangle are the simplices of dimensions 0, 1, and 2.

Solids cancel the same way.
Put two cubes side by side, sharing one square face, and turn the faces of each cube outward.
Together they have 11 faces.
The shared face is outward for one cube and inward for the other, so it appears once with each sign and cancels.
The other 10 faces survive, and they are the closed surface of the box made of both cubes.
Stack many small cubes into any solid, and every face inside is shared by two cubes and cancels; only the outer surface is left.

That is where the [divergence theorem](#stokes-on-a-world) comes from.
Add up the flow of a field out of each small cube.
Flow through an inside face leaves one cube and enters its neighbor, so it cancels, and what is left is the flow out through the outer surface.
In the limit of small cubes, the flow out of each cube becomes the divergence times its volume, and the sum becomes the integral of the divergence over the solid.

### Signs are orientation

Each minus sign above records a direction.

An edge has two directions: from $v_0$ to $v_1$, or from $v_1$ to $v_0$.
Choosing one is choosing an **orientation**.
The edge with the other orientation is the same edge with a minus sign: running $e_{01}$ backward is $-e_{01}$, with boundary $v_0 - v_1$.

A face has two orientations too: the two ways of turning around it, which the right-hand rule turns into the two sides of the face.
A solid has two: its two senses of hand.
They show on its surface as outward and inward: choosing a hand for the solid chooses which way its faces turn.
In every case, reversing the orientation multiplies the cell by $-1$, and reverses every sign in its boundary.

There are always exactly two orientations, because reversing twice changes nothing: $(-1)^2 = 1$.
So reversing a cell is a **symmetry** of order two.
It changes how a shape is described, not the shape itself, and it leaves the rule $\partial\partial = 0$ untouched: reverse a cell, and every boundary that contains it changes sign along with it.
This is the first symmetry in the book, and it can be applied to each cell separately.
[Chapter 7](#renaming-and-counting-worlds) builds on it, and the section on shape and symmetry below asks how symmetries and the identity are related.

That is why the cancellations work.
Two triangles that share an edge, both turned outward on a solid, run along that edge in opposite directions.
One contributes the edge, and the other contributes minus the edge.
Without orientation there would be no minus sign, and every shared edge would be counted twice instead of canceling.

**The sign rule for a simplex.**
List the corners of a simplex in order, $[v_0 v_1 \dots v_k]$.
Its boundary is the sum of the faces you get by leaving out one corner at a time, with alternating signs:

$$\partial[v_0 v_1 \dots v_k] = \sum_{i=0}^{k} (-1)^i\, [v_0 \dots \widehat{v_i} \dots v_k],$$

where the hat marks the corner left out.
For an edge, $\partial[v_0 v_1] = [v_1] - [v_0]$.
For a triangle, $\partial[v_0 v_1 v_2] = [v_1 v_2] - [v_0 v_2] + [v_0 v_1]$, which is the loop of the earlier section.
For the tetrahedron it gives the four faces with the signs shown there.

The alternating signs are the ones in expanding a determinant along a row.
Both have the same source: swapping two corners of a simplex reverses its orientation, just as swapping two rows of a determinant changes its sign.
A determinant measures signed volume, and the boundary keeps track of the same signs, face by face.

For smooth shapes, the same idea is [orientability](#orientable).

### The identity in one line

You have seen this identity several times already, but each time for one particular shape.
What is new here is its reach.
With the signs fixed by the formula above, it holds for a simplex of any dimension, and so for every shape built from simplices, including those too large or too high-dimensional to draw:

$$\partial \partial = 0.$$

It says: take any shape, take its boundary, take the boundary of that, and the result is zero.
A chain whose boundary is zero is called a **cycle**, or **closed**: a loop, a closed surface.
So the identity says that every boundary is a cycle.
Read it as a rule about counting signed ends.
Every piece of a boundary that ends somewhere is met, at that place, by another piece that ends there with the opposite sign.

No shape has to be checked again, because one argument covers them all.
Leaving out corner $i$ and then corner $j$ gives the same face as leaving out $j$ and then $i$.
The two routes reach it with opposite signs, because removing the earlier corner shifts the position of the later one by one.
So every face of the boundary of the boundary appears twice, with opposite signs, and the total is zero.

This line is the rule that the rest of the book builds on.

Read on fields, the identity explains two facts of vector calculus.

**The curl of a gradient is zero.**
A gradient is made of differences: the change of a height $h$ from one end of each step to the other.
Add those changes around a closed loop, and they cancel, just as the middle vertices of a path did: you come back to the height you started from.
The curl measures circulation around small loops, so for a gradient it is zero.

**The divergence of a curl is zero.**
The curl of a field, summed over a patch of surface, is the circulation around the patch's edge.
Cover a closed surface with patches.
Each edge between two patches is run along once in each direction, so the circulations cancel, and the total over the closed surface is zero.
The divergence measures the net flow out through small closed surfaces, so for a curl it is zero.

Both are the identity: the first because the boundary of a path's boundary is zero, the second because a closed surface has no edge.
For the formulas, see [vector calculus identities](https://en.wikipedia.org/wiki/Vector_calculus_identities).

### Shape and symmetry

Deriving conservation from shape matters for two reasons.

The first is reach.
A single identity gives many conservation laws at once: of current at a junction, of magnetic field lines through a surface, of charge, and more, as [Chapter 2](#a-first-look-at-where-it-shows-up) shows.

The second concerns where symmetry comes from.
In the usual account, conservation laws are traced to symmetry; [Appendix A](#a.-conservation-laws-in-physics) sets the two accounts side by side, law by law.
Emmy Noether's first theorem (1918) says that each continuous symmetry of an action gives a conserved quantity, and for systems with an action the converse holds too.
Her second theorem covers local symmetries, such as those of the Standard Model, and shows that they force identities on the field equations.
Conservation of charge is one of those identities, and it is the same identity the boundary of a boundary gives.

Here shape and symmetry are not rivals.
In electromagnetism the field comes from a **potential**: a quantity whose differences around small loops give the field.
Add to the potential the differences of any quantity whatever, a value on each vertex, say, and the field does not change, because differences of differences around a loop add to zero.
That freedom to change the potential without changing the field is the gauge symmetry of electromagnetism, and it is the identity again.
Chapters [9](#values-on-cells) and [14](#connections) write it with matrices.
So the identity and the gauge symmetry are one fact.

Noether's theorems need a continuous group of symmetries, not a continuous space.
Discrete versions hold for any discrete action that has a continuous symmetry, on regular lattices and on irregular meshes alike (Marsden and West, 2001).
What a discrete space does not do by itself is supply the symmetry.
A regular lattice keeps only a discrete group of its own translations and rotations, not the continuous ones of special relativity.
A discrete group gives no Noether charge.
What it gives is a conserved label: lattice momentum, for example, is defined only up to a whole step of the reciprocal lattice, and it is not the momentum of relativity.
The conservation laws of this book need no symmetry at all; they come from the identity.
If symmetries appear in a discrete world, they appear later, as properties of large worlds.

For more, see [Noether's theorem](https://en.wikipedia.org/wiki/Noether%27s_theorem); in this book, [Discrete Noether](#discrete-noether) and [Yang–Mills theory](#yangmills-theory-in-summary).

### What the identity proves and what it does not

It is easy to claim too much for $\partial\partial = 0$, so this section says what it gives and what it does not.

**What it proves.**
Anything that is a boundary has no boundary of its own.
A flow that is the boundary of something, such as a current running around a loop, has no sources and no sinks.
At every vertex, what arrives equals what leaves.

**What it does not prove.**
It does not say which flows occur.
It does not say that a given current is a boundary.
That takes physics: a field equation that sets the current equal to the boundary of something.

Maxwell's equations are the clearest case.
One of them says the current is a combination of derivatives of the field.
Once that is assumed, the identity forces the current to be conserved.
The equation is physics; the conservation is then automatic.

This distinction has a name.
A statement that follows from the shape of things alone is **kinematic**.
A statement about which things actually happen is **dynamical**.
The boundary of a boundary is kinematic.
It turns every field equation of the right form into a conservation law, but it does not supply the field equation.

So Wheeler's idea, stated carefully, is this.
Wherever physics writes a source as a boundary, conservation of that source follows by counting, with no further assumption.
