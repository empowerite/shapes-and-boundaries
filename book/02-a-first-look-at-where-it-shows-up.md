## 2. A first look at where it shows up

*Four places where the identity can be seen before any machinery: a circuit, a magnet, a chemical reaction, and a ledger.*

### Currents in a circuit

A circuit is a set of junctions joined by wires.
Make each junction a vertex and each wire an edge, with a direction chosen once and for all.
A current on a wire is a number on its edge: positive if charge flows along the edge's direction, negative if against it.

Gustav Kirchhoff's **current law** (1845) says that at every junction, the currents add to zero: what flows in flows out.

**A small world that shows it.**
Take three junctions $v_0$, $v_1$, $v_2$ and three wires $e_{01}$, $e_{12}$, $e_{02}$: the triangle of [Chapter 1](#no-loose-ends-1).
Send a current of 1 around the loop $v_0 \to v_1 \to v_2 \to v_0$.
Along $e_{01}$ and $e_{12}$ it flows forward, so their currents are $+1$; along $e_{02}$ it flows backward, so its current is $-1$.
The current is the chain $e_{01} + e_{12} - e_{02}$, which is the loop $\ell$.
Its boundary is zero, as [Chapter 1](#no-loose-ends-1) showed, so at each junction the currents add to zero.

**How to compute it.**
Write the boundaries of the three edges as columns, one row per vertex:

$$D_1 = \begin{pmatrix*}[r] -1 & 0 & -1 \\ 1 & -1 & 0 \\ 0 & 1 & 1 \end{pmatrix*}
\quad \begin{matrix} v_0 \\ v_1 \\ v_2 \end{matrix}$$

with columns $e_{01}$, $e_{12}$, $e_{02}$.
For a vector $J$ of currents, the product $D_1 J$ is the net current into each junction: a wire counts $+1$ at the junction it runs to and $-1$ at the one it leaves.
The current law is $D_1 J = 0$.
For the loop current, $J = (1, 1, -1)$, and $D_1 J = (0, 0, 0)$.

A current that circulates around a loop always satisfies the law.
That is the identity at work: a loop is a chain with no boundary.

Kirchhoff's other law, about voltages around loops, is the same bookkeeping read on values instead of currents; [Chapter 9](#values-on-cells) gives it.

In the continuum, conservation of charge is the [continuity equation](https://en.wikipedia.org/wiki/Continuity_equation), $\partial_t \rho + \nabla \cdot J = 0$.

### No magnetic charges

The magnetic field has no sources.
Field lines never begin or end: they close on themselves or run off to infinity.
In the language of vector calculus, the divergence of the magnetic field is zero.

The reason is the identity.
The magnetic field is the curl of a potential, and the divergence of a curl is always zero.
In the language of forms, the electromagnetic field is $F = dA$, and $dF = d(dA) = 0$; the part of this equation that involves space alone says the magnetic field has no divergence.
Read on a closed surface: as much magnetic field enters as leaves.

Charge conservation comes the same way.
Maxwell's equation for the magnetic field says its curl equals the current plus the rate of change of the electric field.
Take the divergence of both sides.
The divergence of the curl vanishes, and what remains is that the current flowing out of any region equals the rate at which the charge inside it falls.
Charge conservation is forced by the form of the equation.

**When there is a hole.**
In 1931 Paul Dirac asked what happens if the magnetic field is the curl of a potential only piece by piece, and not everywhere at once.
Then there could be a point, a magnetic monopole, with a net flux out of every surface around it.
With the monopole's point included, a sphere around it bounds a ball, and the identity forces the flux to be zero.
Remove the point, and the sphere bounds nothing that is left: it surrounds a **hole**.
The flux through it is then free, and Dirac showed that quantum mechanics forces it to be a whole number of quanta.
No monopole has been found.
The idea that a hole can hold a whole-number charge returns throughout the book.

[Chapter 16](#fields) returns to [Maxwell's equations in the language of forms](#maxwells-equations); the holes are counted by [de Rham cohomology](#de-rhams-theorem).

### Reactions

Every balanced chemical reaction conserves atoms.
That is the identity again.

**A small world that shows it.**
Hydrogen burns in oxygen: $2\,\mathrm{H_2} + \mathrm{O_2} \to 2\,\mathrm{H_2O}$.
Treat the reaction as an edge from what is used up to what is made.
Its column lists each molecule with a sign: $-2$ for $\mathrm{H_2}$, $-1$ for $\mathrm{O_2}$, $+2$ for $\mathrm{H_2O}$.
That column is the **stoichiometric matrix** $S$, here with a single column.

Now count atoms.
The **composition matrix** $A$ gives the number of atoms of each element in each molecule:

$$A = \begin{pmatrix*}[r] 2 & 0 & 2 \\ 0 & 2 & 1 \end{pmatrix*}
\quad \begin{matrix} \mathrm{H} \\ \mathrm{O} \end{matrix}$$

with columns $\mathrm{H_2}$, $\mathrm{O_2}$, $\mathrm{H_2O}$.
Then $AS = 0$: hydrogen gives $2(-2) + 0(-1) + 2(2) = 0$, and oxygen gives $0(-2) + 2(-1) + 1(2) = 0$.
Each element's atoms used up equal those made.
A reaction is an edge whose two ends cancel, element by element.

Chemical reaction network theory, founded in 1972 by Fritz Horn and Roy Jackson and by Martin Feinberg, has its own alternating count, the **deficiency**.
It is the number of complexes (the combinations of molecules on either side of a reaction arrow), minus the number of connected pieces of the reaction graph, minus the rank of $S$.
A network of deficiency zero that is weakly reversible, so that every reaction lies on a cycle of reactions, has under mass-action kinetics with positive rates exactly one positive steady state for each set of conserved totals, and that state is locally stable.

Living cells run on the same bookkeeping.
Flux balance analysis models a cell's metabolism as a large matrix $S$ and asks for flows $v$ with $Sv = 0$: every internal molecule made as fast as it is used.

### Double-entry books

A ledger records each transaction twice: as a debit to one account and a credit to another.
Make each account a vertex and each transaction an edge from the account it leaves to the account it enters, carrying the amount.
Then each transaction is a cell whose two ends carry $-1$ and $+1$.

**A small world that shows it.**
Three accounts, cash $v_0$, inventory $v_1$, and sales $v_2$.
Buy goods for 100: an edge from cash to inventory, carrying 100.
Sell them for 150: an edge from sales to cash, carrying 150, and an edge from inventory to sales, carrying 100.
Each account's balance is what entered it minus what left it.
Cash: $150 - 100 = 50$.
Inventory: $100 - 100 = 0$.
Sales: $100 - 150 = -50$.
The balances add to zero.

They always do.
Each transaction adds its amount to one account and subtracts it from another, so it contributes zero to the total.
The trial balance of a whole ledger is the identity, read with amounts.
David Ellerman gave the mathematical treatment in 1985.

**How to compute it.**
Write the transactions as columns of a matrix with one row per account, as for the circuit.
Put the amounts in a vector $a$.
The balances are the product of the matrix with $a$, and adding the rows of the matrix gives zero in every column.

Markets add a second reading.
Put the logarithm of each exchange rate on the edge between two currencies.
There is no arbitrage, no loop of trades that returns more than it started with, exactly when these numbers add to zero around every loop.
That is Kirchhoff's voltage law, which [Chapter 9](#values-on-cells) derives.

### Why it keeps turning up

The examples in this book come from physics, chemistry, biology, economics, voting, and computing.
It is fair to ask why one identity should turn up in all of them.

The reason is bookkeeping.
Whenever things are recorded as leaving one place and arriving at another, each record has two ends, one counted with a minus sign and one with a plus.
A list of such records is a boundary matrix, and the two signs of each record cancel in the total.
Nothing about charge, or atoms, or money is used.

Two features come back every time.

**The balance holds whatever the numbers are.**
Change the currents, the reaction rates, or the prices, and the sums at the ends still cancel.

**Where something closed is not a boundary, there is something to look at.**
It is a hole in a shape, a magnetic monopole, a price loop that makes money, a vote that goes in a circle, or a protected bit in a quantum code.
The chapters ahead meet each of these.

What differs from one field to the next is everything else: which flows occur, how large they are, and what drives them.
The identity does not say.

### What comes next

Four examples, one identity.
In each, something flows along edges, and the identity says it cannot pile up at an end.

The rest of the book builds the identity from scratch and sees what it holds.

**[Part II](#part-ii.-worlds), Worlds,** turns shapes into worlds, sets of cells with a boundary for each, written as one table of whole numbers, the boundary matrix $D$, with the single rule $D^2 = 0$.
It shows how to read the table and what the rule allows and refuses.
Before any further assumption, it finds what the rule alone gives: holes and their torsion, values on cells and the transpose of $D$, a harmonic split, maps and homotopies.
Then it adds an order and a grading, says what each costs, shows how one operation, attaching a cell, builds every ordered world, and counts the small worlds up to renaming.

**[Part III](#part-iii.-measuring-shape), Measuring shape,** counts holes: loops that bound nothing, surfaces that enclose nothing.
It computes them from the matrix, including the holes only whole numbers can see.
It takes values on cells and the transpose of $D$ depth by depth, which turns Stokes' theorem into one line and Kirchhoff's laws into two.
It glues squares into tori, Klein bottles, and projective planes, tells by counting whether a surface can be oriented, and turns a world inside out to find its dual.

**[Part IV](#part-iv.-geometry-added), Geometry added,** says what counting alone does not give.
Lengths and angles add a Laplacian and its vibrations; a Lorentzian signature adds light cones.
Differential forms meet cells in de Rham's theorem, and Whitney's forms carry values back.
A group element on each edge adds parallel transport and curvature, and an arrow on each edge adds the coframe and its torsion.
Spinors need one more count, and something counting cannot give.

**[Part V](#part-v.-the-gallery), The gallery,** returns to physics, now with the tools to read each example as a statement about a matrix: Maxwell's equations, fluids, gauge fields, gravity, mechanics, and quantum mechanics.
It ends with computing: how a world of millions of cells is stored, how its holes are found, and how its equations are solved.

**[Part VI](#part-vi.-where-counting-stops), Where counting stops,** lists what a world does not determine, and what earlier programs assumed when they tried to supply it: causal sets, spin networks, Ponzano–Regge and Turaev–Viro, causal dynamical triangulations, and lattices.
It closes with a timeline, an account of what is proved and what is only checked, and the neighboring fields and books that go further.

The parts are meant to be read in order, but no part needs all of what comes before it.
For any one idea, the [Concepts](#concepts) view shows what it rests on and what it leads to, and the line under each section's title names the assumptions that section uses.
