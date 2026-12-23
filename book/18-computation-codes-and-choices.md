## 18. Computation, codes, and choices

### Computation

[]{.assumes a="grading manifold sizes"}

In 1966 Kane Yee placed the electric field of a simulation on the edges of a grid of cells and the magnetic field on the faces.
With that placement the grid's divergence of its curl is exactly zero, so the simulation keeps the magnetic field free of sources exactly in exact arithmetic, and to rounding error in floating point.

![Yee's grid](figures/yee_s_grid.svg)

*Figure 25. Left: one cell of Yee's grid, with the electric field on edges and the magnetic field on faces. Middle: the change on a face is the sum around its edges. Right: two faces of a closed box go around their shared edge in opposite directions, so over a whole box every edge cancels.*

Whitney had built the same structure for geometry in 1957.
Enzo Tonti classified the equations of physics by the cells their quantities live on in the 1970s, and his cell method put that classification to computational use.
Jean-Claude Nédélec gave edge elements in 1980, Alain Bossavit recognized them as Whitney's in 1988, and Robert Kotiuga stressed the homological side of computational electromagnetism through the 1980s.
Anil Hirani developed a discrete exterior calculus in 2003.
Douglas Arnold, Richard Falk, and Ragnar Winther showed in 2006 that finite element methods for a wide range of equations are stable when they preserve this structure.
In solid mechanics, Arnold and Winther found the first stable mixed elements with polynomial shape functions for plane elasticity in 2002, after four decades of attempts, by keeping its own chain with a zero composite.

Yee's grid is stable only when the time step is small enough for the grid's spacing, $c\,\Delta t \le \Delta x/\sqrt 3$ on a cubic grid: the condition of Richard Courant, Kurt Friedrichs, and Hans Lewy (1928).
It is a causal cone set by a stability bound, not by $D$.

*In standard terms:* structure-preserving discretization, and finite element exterior calculus.

### A matrix that is mostly zeros

[]{.assumes a="rule"}

The worlds in this book fit on a page.
The ones used in practice have millions of cells, and their boundaries are no longer than before.

**A world to measure.**
Cut a cube into $128\times 128\times 128$ small cubes, and join each side to the side opposite.
That is a torus of dimension 3.
It has 2,097,152 vertices, three times as many edges, three times as many faces, and 2,097,152 solids; with $\varnothing$, it has 16,777,217 cells.
Its table $D$ has about 281 trillion entries.
Of those, 52,428,800 are not zero: about three for each cell.

**How to store it.**
Keep only those.
For each cell, list the cells in its boundary, with their signs, and put all the lists end to end.
A second list says where each cell's part begins.
For the filled triangle, number the cells from 0 to 7 in the order $\varnothing$, $v_0$, $v_1$, $v_2$, $e_{01}$, $e_{12}$, $e_{02}$, $f_{012}$:

| cell | begins at | its boundary |
|:---|---:|:---|
| 0, the empty cell | 0 | nothing |
| 1, 2, 3, the vertices | 0, 1, 2 | $+0$ each |
| 4, the edge $e_{01}$ | 3 | $+2$, $-1$ |
| 5, the edge $e_{12}$ | 5 | $+3$, $-2$ |
| 6, the edge $e_{02}$ | 7 | $+3$, $-1$ |
| 7, the face | 9 | $+4$, $+5$, $-6$ |

That is 12 entries in place of 64.
For the large torus, at four bytes for each entry, the lists take 210 million bytes, which fits in a phone.
The full table, at a single byte for each entry, would take 281 trillion.

![One world, in order and renamed](figures/one_world_in_order_and_renamed.svg)

*Figure 26. A torus of 5 by 5 squares, 101 cells. Left: its boundary matrix with the cells in order, blue for $+1$ and red for $-1$. Middle: the same matrix after the cells are renamed at random. Right: what a machine keeps, each cell's boundary as a list of cell numbers.*

**Keep the rows as well.**
A column looks down, to a cell's boundary, and a row looks up, to the cells it helps bound.
A machine that has only the columns must search all of them to find what lies above a cell.
So most programs store the lists twice, once by columns and once by rows, and never convert between them.
Those are $D$ and $D^{\top}$, or a world and its dual.

**Names cost time.**
By [Chapter 7](#renaming), renaming the cells changes nothing about a world.
It changes a great deal for a machine.
On the torus with 256 cubes to a side, one pass of the Laplacian over its 50 million edges took 0.18 seconds on one processor core with the cells listed in order, and 2.5 seconds after they were renamed at random: 14 times as long, for the same answer.
A processor does not fetch one number from memory.
It fetches a block of neighbors, and keeps the blocks it used last.
When cells that touch in the shape are also close together in the list, the next number is usually there already.
So the best order for the cells follows the shape, and a good way to find one is to walk outward from a cell, neighbor by neighbor.

*In standard terms:* compressed sparse columns and compressed sparse rows; Fred Gustavson (1978) gave the fast algorithm that turns one into the other.

### A million cells at once

[]{.assumes a="rule"}

The coboundary on an edge needs two numbers, and it does not need the answer from any other edge.
So every edge can be computed at the same time.
That is what a graphics processor is for: thousands of small arithmetic units that all take the same step, each on its own data.
The machines that train today's neural networks are built the same way.

**Read, do not write.**
Taking a coboundary is easy to share out: each edge reads the values at its two ends.
Taking a boundary looks harder, because each edge adds its current at two vertices, and two edges may reach for the same vertex at the same moment.
The cure is to turn it around, and let each vertex read from its edges.
Then no two units ever write to the same place.
That is why the rows are worth storing.

**What limits it.**
Not arithmetic.
One widely used processor, NVIDIA's H100, can do 67 trillion operations each second in single precision, and can read 3.35 trillion bytes from its memory, which is 0.84 trillion numbers.
To keep busy, it needs 80 operations for every number it reads.
Taking a boundary does about one.
So a computation on a world runs at a percent or two of the advertised speed, and spends the rest of its time waiting for memory.

This holds for the largest machines too.
Supercomputers are ranked by a test on a full matrix, and are also measured on a test with a sparse one, much like a large circuit.
On the list of November 2026, the fastest machine, LineShine in Shenzhen, scored 2,198 on the first test and 22 on the second, in the same units: one percent.

**What helps.**
Read less.
The entries of $D$ are mostly $+1$ and $-1$, so one bit can hold the sign and nothing need be multiplied.
On a regular grid, the neighbors' numbers can be worked out instead of read.
And when the same matrix is applied to several values, apply it to all of them together, so that the lists are read only once.

**Measured.**
One pass of the Laplacian over all the edges of a 3-torus, $D^{\top}D+DD^{\top}$, in thousandths of a second:

| edges | one core, in order | one core, renamed | graphics, in order | graphics, renamed |
|---:|---:|---:|---:|---:|
| 6,291,456 | 22 | 129 | 2.6 | 4.0 |
| 50,331,648 | 178 | 2,489 | 22 | 65 |

The machine was a desktop computer with an Apple M2 Ultra processor, with 60 graphics cores.
The cells were stored as lists, and the program did not know that they came from a grid.

**The same pattern, with learning.**
Let each cell collect values from its boundary, and from the cells it helps bound; multiply them by weights; and pass the sum through a simple nonlinear function.
Repeat, and adjust the weights until the output is useful.
That is a neural network whose wiring is $D$ and $D^{\top}$.
On graphs such networks are common, and Cristian Bodnar, Fabrizio Frasca, and coauthors extended them to cells of every depth in 2021.

*In standard terms:* sparse matrix–vector products, limited by memory bandwidth; Nathan Bell and Michael Garland (2009) worked them out for graphics processors, and Samuel Williams, Andrew Waterman, and David Patterson (2009) gave the picture of speed against operations for each byte.

### Two ways to count holes

[]{.assumes a="grading sizes whole"}

The holes of a small world come from Smith normal form.
For a large one there is a choice: work exactly with the entries, or let the world settle.

**Elimination.**
Row reduction gives exact ranks.
Its trouble is **fill**.
To remove an edge or a vertex from the equations is to join its neighbors to one another, and entries that were zero stop being zero.

![What elimination does to a sparse matrix](figures/what_elimination_does_to_a_sparse_matrix.svg)

*Figure 27. The matrix of a circuit of 12 by 12 junctions, before and after elimination. Blue entries were there from the start; gold ones were made on the way. Removing the junctions row by row fills the whole band. Removing first the junctions inside each half, then inside each quarter, and the ones on the cuts last, leaves less.*

For a circuit in the shape of a cube, with 40 junctions to a side, the matrix starts with 447,987 entries and ends with 99 million, 222 times as many, even in a carefully chosen order.
To find the best order is itself hard: Mihalis Yannakakis proved in 1981 that the problem is NP-complete.

Three things save it.

- Cancel pairs first. When a cell's boundary contains another cell with sign $\pm 1$, the two can be removed together, as in the [discrete flows](#discrete-flows) of Chapter 10, with no change to the holes. On most shapes nearly everything goes this way.
- Count modulo a prime, so that the numbers stay small. The answer is right for fractions unless the prime divides a torsion coefficient.
- Reduce only the columns that matter. Ulrich Bauer's program Ripser (2021) and its version for graphics processors, by Simon Zhang, Mengbai Xiao, and Hao Wang (2020), find most pairs at sight, each without looking at the others.

**Cooling.**
The second way never changes the matrix.
It only applies it, again and again.
Put random values on the edges, and let them spread by the heat equation of [Chapter 12](#heat-and-waves), with $\Delta$ in place of $L$.
A mode with eigenvalue $\lambda$ fades like $e^{-\lambda t}$.
The zero modes do not fade, and there is one for each hole.
So start with a few more random fields than there could be holes, wait, and count how many independent ones are left.

::: {.demo card="cool" title="Live: finding holes by cooling"}
Eight random fields are put on the edges of a sheet of squares, and left to cool.
Remove a few squares, press Play, and watch.
As many fields survive as the sheet has holes, and what is left of them runs around the holes.

A torus with nothing removed keeps two, one for each way around.

Press Try it to start.
:::

On the torus with 128 cubes to a side, five random fields on its 6,291,456 edges were projected onto the zero modes by the conjugate gradient method of the next section, which reaches the same end faster than waiting does.
The squared sizes of the independent fields that were left were 8.5, 3.5 and 0.44, and then nothing above a millionth.
Three survived, and the 3-torus has three holes of depth 1, one for each direction.
It took 15 seconds on the graphics processor of the last section.

|  | elimination | cooling |
|:---|:---|:---|
| what it gives | an exact rank | a count, with numbers close to zero read as zero |
| torsion | seen, over the whole numbers | not seen |
| memory | grows as it runs | stays the same |
| many units at once | hard: each step waits for the last | easy: every cell at once |
| what it leaves you with | a cycle for each hole | the smoothest field around each hole |

There is a middle way.
Douglas Wiedemann showed in 1986 how to find a rank modulo a prime from nothing but repeated products with the matrix.
The answer is a whole number, not an approximation, and the chance that it is wrong can be made as small as one likes.

*In standard terms:* sparse elimination and discrete Morse reduction, against iterative methods for the kernel of the Hodge Laplacian; Joel Friedman (1998) computed Betti numbers through combinatorial Laplacians.

### Solving a large circuit

[]{.assumes a="sizes grading"}

Heat, ranking, circuits and the harmonic split all come down to one equation, $Y\varphi = s$, with $Y$ the weighted graph Laplacian of [Chapter 12](#circuits-again).
For a grid of a million junctions, how it is solved matters more than the machine it is solved on.

**Averaging.**
Set each potential to the average of its neighbors, corrected for the current fed in there, and repeat.
Each pass reaches one junction further.
On a grid with $n$ junctions to a side, news has to wander across the grid, and settling takes about $n^2$ passes.

**Conjugate gradient.**
Magnus Hestenes and Eduard Stiefel found in 1952 that it is enough to remember one more thing, the direction of the last step.
Choose each new direction so that it does not spoil the ones before it, and every step gives the best answer that so many passes could give.
That takes about $n$ passes.

**Multigrid.**
Averaging is quick to remove rough errors, and slow to remove smooth ones.
But a smooth error can be seen just as well on a coarser grid, where it looks rough.
So average a little, pass what is left to a grid of half the size, solve it there in the same way, bring the correction back, and average a little more.
R. P. Fedorenko described the method in the early 1960s, and Achi Brandt showed how good it is in 1977.
The number of rounds does not grow with the grid.

::: {.demo card="solve" title="Live: three ways to solve a circuit"}
A grid of unit resistors, joined to itself on opposite sides, with one unit of current fed in at one junction and taken out at another.
Three methods find the potentials, side by side, with the same amount of work each.

Averaging spreads outward and stalls.
Conjugate gradient crosses the grid like a wave and then closes in.
Multigrid has the whole shape from its first round.

Press Try it to start.
:::

**Measured.**
Work needed to bring the error in the current law down a million times, on a grid joined to itself on opposite sides, with the current entering and leaving at the two junctions furthest apart:

| junctions | averaging, passes | conjugate gradient, passes | multigrid, rounds |
|---:|---:|---:|---:|
| 64 by 64 | 5,548 | 74 | 7 |
| 128 by 128 | 20,757 | 146 | 7 |
| 256 by 256 | 77,275 | 290 | 7 |
| 1,024 by 1,024 | not run | 1,131 | 7 |

A round of multigrid costs about as much as eight passes.
When the side doubles, averaging needs about four times as many passes, conjugate gradient twice as many, and multigrid the same.

**A check with a known answer.**
Every wire of this grid is like every other.
Ronald Foster proved in 1949 that in any connected circuit of $N$ junctions with unit resistors, the effective resistances between the two ends of each wire add up to $N - 1$.
The grid has $2N$ wires, so each of them must have effective resistance $(N-1)/2N$, a hair under one half.
On a grid of 4,096 by 4,096 junctions, with 33,554,432 resistors, the conjugate gradient method gave 0.499998 after 4,320 passes and 18 seconds on the graphics processor.
The exact value is 0.49999997; the difference is the rounding of single precision.
Foster's sum is Kirchhoff's theorem again: a wire's effective resistance is the fraction of the spanning trees that use it, and every spanning tree has $N - 1$ wires.

**What is special about a graph.**
In 2004 Daniel Spielman and Shang-Hua Teng showed that equations in any graph Laplacian can be solved in time nearly proportional to the number of edges.
One depth up, that is lost.
Ming Ding, Rasmus Kyng, Maximilian Probst Gutenberg, and Peng Zhang proved in 2022 that equations in the Laplacians of worlds with faces are as hard as sparse linear equations of any kind.
An edge has exactly two ends, one of each sign, and the fast methods live on that.

*In standard terms:* preconditioned iterative solvers for symmetric diagonally dominant systems, and their absence for higher Hodge Laplacians.

### Quantum codes

[]{.assumes a="grading quantum"}

A quantum error-correcting code of the kind named for Robert Calderbank, Peter Shor, and Andrew Steane uses two sets of parity checks, and every check of one kind must commute with every check of the other.
Modulo 2, the condition is $H_Z H_X^{\top} = 0$.

List the $X$ checks, then the qubits, then the $Z$ checks, from low depth to high.
The boundary takes each $Z$ check to the qubits it checks, the block $H_Z^{\top}$, and each qubit to the $X$ checks that touch it, the block $H_X$.
The single matrix built from these blocks squares to zero exactly when $H_X H_Z^{\top} = 0$, which is the same as $H_Z H_X^{\top} = 0$: exactly when the checks commute.
Every such code is a world of three depths, counted modulo 2.

Alexei Kitaev's toric code of 1997 is the cell structure of a torus: qubits on the edges, checks on the vertices and faces.
Its protected logical qubits are the holes of the torus, counted modulo 2: two.

**How to compute it.**
Mark each flipped qubit with a 1, and multiply by the checks, modulo 2.
The checks that come out 1 are the boundary of the error.
On the toric code, one flipped qubit trips two checks, one at each end.
A decoder sees only the tripped checks, and has to guess a chain with that boundary.
If the guess and the error differ by a boundary, nothing is lost; if they differ by a loop around the torus, the stored qubit is changed.
That is the difference between homologous chains and parallel ones, in [Chapter 4](#homologous-chains).

The number of protected qubits is the number of qubits minus the ranks of the two check matrices: on a torus of 3 by 3 squares, $18-8-8=2$.
Modulo 2, a machine packs 64 entries into one word and adds two rows with a single instruction for each word.

*In standard terms:* CSS codes are chain complexes over $\mathbb{Z}/2$; logical qubits are homology classes.

### Ranking

[]{.assumes a="grading sizes"}

Pairwise comparisons, such as which of two teams won or which of two products a reviewer preferred, are values on the edges of a graph whose vertices are the things compared.

Xiaoye Jiang, Lek-Heng Lim, Yuan Yao, and Yinyu Ye split such data in 2011 with the Hodge decomposition of [Chapter 12](#what-a-metric-adds).
The gradient part is the best consistent ranking: a score on each vertex whose differences fit the comparisons.
The circulating part is the inconsistency: loops of comparisons that no ranking can fit.

**How to compute it.**
Solve the graph Laplacian $L s = D_1 G\,y$ for the scores $s$, where $y$ holds the comparisons on edges and $G$ their weights.
What is left over, $y - D_1^{\top}s$, is the inconsistent part.

**A small world that shows it.**
Three teams, with margins $y = (2, 1, 4)$ on $e_{01}$, $e_{12}$, $e_{02}$: team 1 beat team 0 by 2, team 2 beat team 1 by 1, and team 2 beat team 0 by 4.
Around the loop the margins add to $2 + 1 - 4 = -1$, so no ranking fits them exactly.
With all weights 1, solving $L s = D_1 y$ gives scores $s = (-2, \tfrac13, \tfrac53)$, up to a constant.
Their differences are $(\tfrac73, \tfrac43, \tfrac{11}{3})$, the closest consistent margins.
What is left, $(-\tfrac13, -\tfrac13, \tfrac13)$, is $-\tfrac13$ times the loop: the whole inconsistency is one circulation around the triangle.

::: {.demo card="ranking" title="Live: ranking three teams"}
Enter three margins of victory.
The figure splits them into the part a ranking can explain, scores on the teams, and the part no ranking can: a circulation around the triangle.

Press Try it to start.
:::

*In standard terms:* HodgeRank, the combinatorial Hodge decomposition of edge flows.

### Voting

[]{.assumes a="grading"}

The simplest inconsistency is a cycle of three.
Among three candidates, a majority prefers $v_0$ to $v_1$, another majority prefers $v_1$ to $v_2$, and a third prefers $v_2$ to $v_0$.
The Marquis de Condorcet noticed in 1785 that majority preferences can cycle in this way.

**On a world.**
Put the margin of each majority on the edge between its two candidates.
Around the loop $v_0 \to v_1 \to v_2 \to v_0$, the margins add to a nonzero number.
That value is closed, since the graph has no faces, and not exact, since it pairs nonzero with the loop.
A Condorcet cycle is a value on a loop that no ranking can produce.

Filling the triangle with a face changes nothing about the votes, but it would allow a curl: the circulating part, measured on the face.

*In standard terms:* the cyclic component in the Hodge decomposition of pairwise preferences.

### Markets

[]{.assumes a="grading group"}

No arbitrage is the voltage law of [Chapter 9](#values-on-cells).

[Chapter 2](#double-entry-books) put the logarithm of each exchange rate on the edge between two currencies, and asked that every loop add to zero.
By the converse of the voltage law, that happens exactly when each number is the difference of a single log price on each currency: a gradient.
A triangular arbitrage is a nonzero sum around a loop of three currencies.

Kirill Ilinski and Pia Malaney developed this into gauge theories of markets in the 1990s, in which exchange rates and interest rates form a connection and arbitrage is its curvature.

**How to compute it.**
Choose one currency, and follow a spanning tree of quoted rates to price every other one.
Then compare every rate that was not used.
If all agree, there is no arbitrage.
If some do not, a profitable loop is one whose rates multiply to more than 1.
Give each edge the length $-\log (\text{rate})$, and that is a loop of negative length, which the shortest-path method of Richard Bellman and Lester Ford finds.
Suppose one $A$ buys $0.9\,B$, one $B$ buys $0.8\,C$, and one $A$ buys $0.75\,C$, with every trade possible both ways.
Buying $C$ through $B$ gives 0.72, which is too little, so go the other way around: $0.75\div 0.72=1.042$, a gain of 4.2 percent.

*In standard terms:* no arbitrage as exactness of a 1-cochain on the exchange graph.
