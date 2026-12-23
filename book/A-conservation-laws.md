# Appendix. Facts and tables

## A. Conservation laws in physics

*The named conservation laws, each with the symmetry that gives it, if one does, and with what the boundary of a boundary has to say about it.*

### What "conserved" means

A quantity is conserved when its total over all of space, at one time, is the same at every later time.
For most of the quantities in this appendix more is true: the quantity does not vanish here and appear there, it flows.
Write the flow as a chain $J$ on the edges of a world, or as a form $j$ on spacetime.
That nothing is made or lost at any vertex says $DJ = 0$; in the continuum, $dj = 0$.

**A small world that shows it.**
Take four vertices, with $v_0$ first, $v_1$ and $v_2$ next, and $v_3$ last, and four edges, $e_{01}$, $e_{02}$, $e_{13}$, and $e_{23}$.
Send 2 units by way of $v_1$ and 1 by way of $v_2$: $J=2e_{01}+e_{02}+2e_{13}+e_{23}$.
Its boundary is $3v_3 - 3v_0$: nothing is made or lost on the way.

Now cut the world in two, with $v_0$ on one side and $v_3$ on the other, and add up what crosses.
There are four ways to do it, and each of them gives 3.
Such a cut is a slice at one time, and slices may tilt: two of the four put one of the middle vertices early and the other late.
Moving a vertex from one side to the other changes the total by what is made at that vertex, which is nothing.

![One flow, and the four ways to slice it](figures/one_flow_and_the_four_ways_to_slice_it.svg)

*Figure 28. The flow $J$, and the four slices that separate $v_0$ from $v_3$. Edges that cross a slice are drawn in gold. Every slice counts 3.*

So "conserved" is itself a statement about boundaries.
Two slices are the ends of a region, and [Stokes](#stokes-on-a-world) turns the difference of their totals into the total of $DJ$ inside it.
Every law about a flow uses the identity in this sense, wherever the law comes from.
What the tables ask is the next question: what makes $DJ$ zero?

**When the flow is itself a boundary.**
If $J = DH$ for some $H$, then $DJ = DDH = 0$ with no further question.
Such a flow has a second property: its total in any region can be read off the region's surface, as Gauss's law reads the charge in a box from the field on the box.
On a closed space, which has no surface, the total is therefore zero.
A closed universe has no net electric charge.

*In standard terms:* conserved currents are $(n-1)$-forms closed on every solution, those that are exact count as trivial, and the quotient is the characteristic cohomology of the field equations (Vinogradov, 1984; Bryant and Griffiths, 1995; Barnich, Brandt, and Henneaux, 1995).
A gauge theory's own currents are trivial in this sense, and its charges appear one degree lower, as closed $(n-2)$-forms such as ${\star}F$ away from the sources.

### Four ways a law can arise

**From a symmetry.**
Emmy Noether's first theorem (1918) gives a conserved current for each continuous symmetry of an action, and for theories with an action the converse holds as well.
It needs an action, and it needs the symmetry to be continuous.

**From the identity.**
If a field equation writes a source as the boundary of a field, the source has no boundary.
No symmetry is mentioned.
In a gauge theory this is Noether's second theorem, seen from the other side: the freedom to change the potential and the identity are one fact, as [Chapter 1](#no-loose-ends-1) showed.

**From shape.**
A field that winds around something winds a whole number of times, and no continuous change can alter a whole number.
Neither an action nor a field equation is needed.

**From what can happen.**
List every event that is allowed.
The conserved quantities are the ones that no event on the list changes.
This says which quantities are conserved, and not why; [Numbers of particles](#numbers-of-particles) works an example.

These are not rivals, and electric charge comes from all but the third.

**How to read the tables.**
The second column gives the symmetry, in Noether's sense.
The third says what the identity does, and begins with one of three answers:

- **alone:** the law is $D^2 = 0$ or its transpose, and nothing else is needed beyond saying what the quantity is;
- **with a field equation:** the law follows from the identity once an equation of physics has written the source as a boundary, or the change as a derivative;
- **no:** the identity gives only the meaning of the word "conserved".

The last column says how far the law is known to hold.

### Space, time, and motion

| conserved | by symmetry | by the identity | how far it holds |
|:---|:---|:---|:---|
| [energy](https://en.wikipedia.org/wiki/Conservation_of_energy) | the laws do not change with time: translation in time | **no**. In gravity, Einstein's equation and the contracted Bianchi identity give the local law $\nabla_\mu T^{\mu\nu} = 0$ ([Gravity, in summary](#gravity-in-summary)), which is not yet a conserved total. | Exact wherever nothing outside changes with time. A curved spacetime in general has no conserved total. |
| [momentum](https://en.wikipedia.org/wiki/Momentum) | translation in space | **no**. The same local law in gravity. | Exact in empty space. On a lattice, only up to a step of the reciprocal lattice ([Discrete Noether](#discrete-noether)). |
| [angular momentum](https://en.wikipedia.org/wiki/Angular_momentum) | rotation | **no** | Exact for the sum of orbital and spin angular momentum. Neither part need be conserved by itself. |
| uniform motion of the center of energy | change to a moving frame: Lorentz boosts, or Galileo's in Newtonian physics | **no** | Exact for an isolated system. |
| mass, in Newtonian quantum mechanics | boosts together with translations: they close only up to a phase, and mass is its coefficient (Bargmann, 1954) | **no** | Exact there. In relativity the masses of the parts do not add to a conserved total; energy and momentum do. |
| scale and special conformal charges | changes of scale, and the special conformal maps | **no** | Only in a theory with no scale of its own. A mass breaks them, and quantum effects usually do too. |
| total energy and momentum of an isolated system with gravity (ADM) | translations far from everything, where space is flat (Arnowitt, Deser, and Misner, 1961) | **with a field equation**. Einstein's equation writes the total as an integral over a surface at infinity: a boundary term. | Exact when spacetime is flat far away. |
| Komar's current, one for each vector field $\xi$ | the freedom to change coordinates, by Noether's second theorem | **alone**. The current is $j = d{\star}d\xi$, so $dj = 0$ whatever the metric (Komar, 1959). | Always. It is a physical energy only when $\xi$ is a symmetry of the spacetime. |

This is the table where the identity gives least.
No world of cells has a translation or a rotation built in, and nothing in this book derives the conservation of energy, momentum, or angular momentum in flat spacetime.
Gravity comes closest, and what it gives is a balance at each point.
To get a total from it, a symmetry has to come back in.

A theory with supersymmetry has conserved supercharges too, which belong in this table with a **no**.
No sign of supersymmetry has been seen.

### Charges and gauge fields

| conserved | by symmetry | by the identity | how far it holds |
|:---|:---|:---|:---|
| [electric charge](https://en.wikipedia.org/wiki/Charge_conservation) | a common phase for all charged matter, by the first theorem; a phase chosen at each point, the gauge symmetry, by the second | **with a field equation**. The field equation writes the current as a boundary, $j = DH$, so $Dj = DDH = 0$ ([Maxwell's equations](#maxwells-equations)). | Exact, as far as anyone has seen. An electron takes longer than $6.6 \times 10^{28}$ years to decay to a neutrino and a photon, if it ever does (Borexino, 2015). |
| magnetic flux: no magnetic charges | none of the usual kind. In present terms it is a symmetry that acts on lines, not points (Gaiotto and collaborators, 2015) | **alone**. $F = D^{\top}A$, so $D^{\top}F = 0$ ([No magnetic charges](#no-magnetic-charges)). | Exact wherever there is a potential. No magnetic charge has been found. |
| magnetic charge, if there is any | none of the usual kind | **alone**. On a lattice the monopole number is $m = D^{\top}n$, so $D^{\top}m = 0$ ([Lattice monopoles](#lattice-monopoles)). | Exact on the lattice. |
| electric flux, where there is no charge | a symmetry that acts on lines: add to $A$ a value that is closed | **no**. It is the field equation itself with $j = 0$: $d{\star}F = 0$. | Only where there are no charges. |
| color | the group $SU(3)$, chosen at each point | **with a field equation**. $\nabla j = [F \wedge {\star}F] = 0$, the square of a covariant derivative in place of $D^2$ ([The Bianchi identity is associativity](#the-bianchi-identity-is-associativity)). The current conserved in the ordinary sense includes the gluons' own. | Exact. Only combinations with no net color are seen free. |
| weak isospin and hypercharge | the group $SU(2) \times U(1)$, chosen at each point | **with a field equation**. As for color. | Exact as an identity of the field equations. The Higgs field fills space and carries both, so among particles only one combination of the two is still conserved: electric charge. |
| axial charge | opposite phases for left-handed and right-handed matter without mass | **no**. But the identity describes the leak: it is proportional to $F \wedge F$, itself the derivative of $A \wedge dA$ (Adler, and Bell and Jackiw, 1969). | Broken by mass, and by a quantum effect, the anomaly. |

For electric charge and its relatives, the two columns say the same thing twice.
A gauge symmetry is the freedom to add $D^{\top}\lambda$ to the potential, and that freedom is invisible to the field because $D^{\top}D^{\top} = 0$.

### Numbers of particles

| conserved | by symmetry | by the identity | how far it holds |
|:---|:---|:---|:---|
| [baryon number](https://en.wikipedia.org/wiki/Baryon_number) | a common phase for all quarks. Nobody put it into the Standard Model; its most general renormalizable form has it anyway | **no** | Never seen to fail: a proton takes longer than $2.4 \times 10^{34}$ years to decay to a positron and a neutral pion, if it ever does (Super-Kamiokande, 2020). The Standard Model itself breaks it, by a quantum effect too rare to see ('t Hooft, 1976). |
| [lepton number](https://en.wikipedia.org/wiki/Lepton_number) | a common phase for all leptons, also not put in | **no** | Never seen to fail. The same quantum effect breaks it, and it would fail if neutrinos are their own antiparticles. |
| electron, muon, and tau number | a separate phase for each family of leptons, if neutrinos have no mass | **no** | Fail: neutrinos change family in flight (Super-Kamiokande, 1998; SNO, 2002). |
| baryon number minus lepton number | the two phases together | **no** | No gauge field of the Standard Model breaks it. Gravity may. |
| strangeness, charm, and the other flavors | a separate phase for each kind of quark | **no** | Conserved by the strong and electromagnetic forces, changed by the weak force. |
| [isospin](https://en.wikipedia.org/wiki/Isospin) | rotating up quarks into down quarks | **no** | Approximate: the two differ a little in mass, and they differ in charge. |
| whether the number of fermions is even or odd | a full turn, which multiplies the state by $-1$ when the number is odd ([A full turn is not nothing](#a-full-turn-is-not-nothing)) | **no** | Exact (Wick, Wightman, and Wigner, 1952). |
| probability | a constant phase for the wave function | **no** | Exact for a closed system in quantum mechanics. |

Every row of this table says no. The first six are conserved, where they are, because the laws happen to contain nothing that changes them.
The symmetry in the second column restates that, and does not explain it.
The best account of them is the fourth way: read them off the list of what happens.

**A small world that shows it.**
Take nine kinds of particle and six reactions that are seen in the laboratory:

$$\begin{aligned} n &\to p + e^- + \bar\nu_e & \mu^- &\to e^- + \bar\nu_e + \nu_\mu & \pi^- &\to \mu^- + \bar\nu_\mu \\ \pi^- + p &\to \pi^0 + n & \pi^0 &\to \gamma + \gamma & e^- + e^+ &\to \gamma + \gamma \end{aligned}$$

Make each kind of particle a row and each reaction a column, with $-1$ for a particle used up and $+1$ for one made.
An antiparticle counts as minus its particle, as an antivertex does.
That is one more boundary matrix, whose cells have many ends:

$$S = \begin{pmatrix*}[r] 1 & 0 & 0 & -1 & 0 & 0 \\ -1 & 0 & 0 & 1 & 0 & 0 \\ 1 & 1 & 0 & 0 & 0 & 0 \\ -1 & -1 & 0 & 0 & 0 & 0 \\ 0 & -1 & 1 & 0 & 0 & 0 \\ 0 & 1 & -1 & 0 & 0 & 0 \\ 0 & 0 & -1 & -1 & 0 & 0 \\ 0 & 0 & 0 & 1 & -1 & 0 \\ 0 & 0 & 0 & 0 & 2 & 2 \end{pmatrix*}
\quad \begin{matrix} p \\ n \\ e^- \\ \nu_e \\ \mu^- \\ \nu_\mu \\ \pi^- \\ \pi^0 \\ \gamma \end{matrix}$$

A conserved number is a value on the particles that no reaction changes: a row vector $y$ with $yS = 0$.
The matrix has nine rows and rank 5, so there are $9 - 5 = 4$ independent conserved numbers.
They are these:

|  | $p$ | $n$ | $e^-$ | $\nu _e$ | $\mu ^-$ | $\nu _\mu$ | $\pi ^-$ | $\pi ^0$ | $\gamma$ |
|:---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| electric charge | 1 | 0 | −1 | 0 | −1 | 0 | −1 | 0 | 0 |
| baryon number | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| electron number | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |
| muon number | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |

Nobody told the matrix about charge or baryons.
Four numbers are what the six reactions leave alone.

Now let more happen.
Add the change of an electron neutrino into a muon neutrino, which is seen.
The rank goes up to 6 and three numbers are left: electric charge, baryon number, and the sum of the two lepton numbers.
Add the decay of a proton to a positron and a neutral pion, which has been looked for and not seen, and two are left: electric charge, and baryon number minus lepton number.
Allowing more to happen can only lower the count.
Electric charge outlasts every reaction in this example, and it is the one of the four that the identity stands behind.

::: {.demo card="laws" title="Live: what can happen decides what is conserved"}
Choose which reactions can happen.
The figure finds every number that none of them changes.

Press Try it to start.
:::

**How to compute it.**
Reduce $S$ by rows, keeping a record of the steps.
Each row that becomes zero records a combination of particles that no reaction changes, and together these are a basis of the null space of $S^{\top}$.
In chemistry the same computation finds the conserved totals of a set of reactions, the elements among them.
Many different sets of conserved numbers fit the same reactions; Oliver Schulte asked in 2008 what singles out the ones that physicists chose.

*In standard terms:* the conserved charges are the left null space of the stoichiometric matrix.

### Labels from symmetries that jump

A mirror image, or a step from one site of a crystal to the next, is a symmetry with nothing between doing it and not doing it.
Noether's theorem needs a continuous symmetry, so it says nothing here.
Quantum mechanics still gives a conserved label: the factor by which a state is multiplied.
Labels multiply where charges add.
The identity gives none of these.

| label | symmetry | how far it holds |
|:---|:---|:---|
| parity | reflection in space | kept by the strong and electromagnetic forces and by gravity as Einstein wrote it; broken by the weak force (Lee and Yang, 1956; Wu and collaborators, 1957) |
| charge conjugation | exchange of particles and antiparticles | the same |
| the two together, CP | both at once | broken slightly by the weak force (Christenson, Cronin, Fitch, and Turlay, 1964) |
| lattice momentum | steps from site to site of a crystal | exact in a perfect crystal, up to a step of the reciprocal lattice |
| angular momentum up to a multiple of $n$ | an $n$-fold rotation of a crystal or a molecule | exact while the shape is |

Two more are often listed with these.
All three operations together, CPT, are a symmetry of every local quantum field theory that obeys special relativity, which is a theorem (Lüders, 1957, and others).
Reversal of time by itself is a symmetry of a different kind: it takes amplitudes to their complex conjugates, and so it gives no label at all.

### Numbers from shape

| conserved | by symmetry | by the identity | how far it holds |
|:---|:---|:---|:---|
| winding of a phase around a vortex line | none | **alone**. The vorticity is a coboundary, so vortex lines have no ends ([Vortex lines](#vortex-lines)). | While the phase is defined all around the line. |
| magnetic flux through a superconducting ring | none | **alone**. The phase winds a whole number of times around the ring. | Exact in a thick ring, in steps of $h/2e$ (Deaver and Fairbank, and Doll and Näbauer, 1961). |
| the Burgers vector of a dislocation in a crystal | none | **alone**. Lines of dislocation have no ends, and where they meet their Burgers vectors add to zero: Kirchhoff's current law for a value that is a vector (Frank, 1951). | Inside the crystal. A line may end at its surface. |
| the number of skyrmions | none | **alone**. The current is a closed form carried back by the field, and what is carried back is closed ([Pushing chains, pulling values](#pushing-chains-pulling-values)). | While the field stays smooth. Tony Skyrme proposed that this number is baryon number (1962). |
| the difference between the two ends of a line: the kink number | none | **alone**. The current is $j = D^{\top}\varphi$, so its total depends only on the two ends. | While the values at the ends stay put. |

No symmetry appears in this table.
Each number is a total of something closed, and it is a whole number because something winds.

### Fluids, plasmas, and phase space

| conserved | by symmetry | by the identity | how far it holds |
|:---|:---|:---|:---|
| strength of a vortex tube, the same all along it | none | **alone**. Vorticity is the derivative of velocity, $\omega = dv$, so $d\omega = 0$: vortex lines have no ends (Helmholtz, 1858). | Always, viscosity or not. |
| circulation around a loop that moves with the fluid | relabeling the fluid's particles (Salmon, 1988) | **with a field equation**. Euler's equation makes the acceleration a gradient, and a gradient adds to zero around a loop (Kelvin, 1869). | No viscosity, forces that have a potential, and pressure that depends only on density. |
| potential vorticity | disputed: relabeling the particles (Padhye and Morrison, 1996), or none needed (Charron and Zadra, 2018) | **alone**. Its amount per volume is a divergence, $\nabla \cdot (\theta\,\omega)$, so its total in a region changes only by what crosses the surface (Haynes and McIntyre, 1987). | The total, always. That each piece of fluid keeps its own value (Ertel, 1942) needs a flow with no friction and no heating. |
| helicity: how much vortex lines wind around one another | relabeling the particles | **with a field equation**. Its density is $v \wedge dv$, and its rate of change is a derivative. | As for circulation (Moffatt, 1969). |
| magnetic flux through a loop that moves with a perfect conductor | none needed | **with a field equation**. With no resistance, $dF = 0$ alone carries the flux along with the fluid (Alfvén, 1942). | No electrical resistance. |
| magnetic helicity | none needed | **with a field equation**. Its density is $A \wedge dA$, and its rate of change is a derivative (Woltjer, 1958). | No resistance, and field lines that do not cross the boundary. |
| area and volume in phase space | none: it holds for every Hamiltonian | **with a field equation**. Hamilton's equations are $i_X\omega = dH$, so the area form changes at the rate $d\,i_X\omega = ddH = 0$ ([Absolute and relative invariants](#absolute-and-relative-invariants)). | Exact for every Hamiltonian system. |

Fluids show best how the two accounts divide the work.
That vortex lines have no ends is the identity, and it holds in honey as well as in an ideal fluid.
That they move with the fluid is dynamics, and viscosity destroys it.

### Extra constants of motion

| conserved | by symmetry | by the identity | how far it holds |
|:---|:---|:---|:---|
| [the Laplace–Runge–Lenz vector](https://en.wikipedia.org/wiki/Laplace%E2%80%93Runge%E2%80%93Lenz_vector), along the long axis of an orbit | a rotation in four dimensions that acts on motions, not on space (Fock, 1935) | **no** | Only for a force that falls exactly as the square of the distance. It is why such an orbit closes. |
| [Carter's constant](https://en.wikipedia.org/wiki/Carter_constant) | a hidden symmetry of free fall, not of the spacetime (Carter, 1968; Walker and Penrose, 1970) | **no** | For free fall around a rotating black hole. |
| the endless list for the Korteweg–de Vries equation of shallow water | an endless list of symmetries, each a further equation that commutes with it | **with a field equation**. The equation says that a connection is flat, and the holonomy of a flat connection keeps its traces ([Flat means square zero](#flat-means-square-zero)). | Only for equations with this structure, called integrable (Miura, Gardner, and Kruskal, and Lax, 1968; Ablowitz, Kaup, Newell, and Segur, 1974). |
| adiabatic invariants, such as the area a pendulum's motion encloses in phase space | none that is exact | **no** | Approximate: the slower the change from outside, the better. |

A list of conserved quantities is never complete.
Any function of conserved quantities is conserved, and a system with enough of them, called integrable, may have an endless supply.
These tables hold the ones with names.

### Networks and ledgers

| conserved | by symmetry | by the identity | how far it holds |
|:---|:---|:---|:---|
| current at a junction | the phase behind electric charge | **alone**. A current made of loops has no boundary, $DJ = 0$ ([Currents in a circuit](#currents-in-a-circuit)). | Steady currents. |
| power in a circuit | none | **alone**. Voltages are $D^{\top}V$ and currents satisfy $DJ = 0$, so $\langle D^{\top}V, J\rangle = \langle V, DJ\rangle = 0$ (Tellegen, 1952). | Any circuit that obeys Kirchhoff's two laws, whatever its parts do. |
| momentum at a vertex of a Feynman diagram | translation in space and time | **no** | Exact ([Feynman diagrams](#feynman-diagrams)). |
| atoms of each element in a chemical reaction | none used | **alone**. A molecule is made of atoms and a reaction is made of molecules, and the two tables multiply to zero, $AS = 0$ ([Reactions](#reactions)). | In chemistry. A nuclear reaction changes the elements. |
| the total of a ledger | none | **alone**. Each entry has two ends, which cancel ([Double-entry books](#double-entry-books)). | Exact. |

### What the tables show

| the laws of | rows | the identity alone | with a field equation | no |
|:---|---:|---:|---:|---:|
| space, time, and motion | 8 | 1 | 1 | 6 |
| charges and gauge fields | 7 | 2 | 3 | 2 |
| numbers of particles | 8 | 0 | 0 | 8 |
| numbers from shape | 5 | 5 | 0 | 0 |
| fluids, plasmas, and phase space | 7 | 2 | 5 | 0 |
| extra constants of motion | 4 | 0 | 1 | 3 |
| networks and ledgers | 5 | 4 | 0 | 1 |
| all | 44 | 14 | 10 | 20 |

Counting rows proves nothing about nature, since how the laws are split into rows is a choice.
But the pattern does not depend on the splitting.

- **The identity gives the laws of flux and of winding.** Where a quantity is the boundary or the coboundary of something, it is conserved, and no symmetry is needed.
- **Symmetry gives the laws of motion.** Energy, momentum, and angular momentum come from the symmetries of space and time. To get them from cells alone, one would first have to get those symmetries, and [Discrete Noether](#discrete-noether) says why a lattice does not have them.
- **Gauge charges have both.** There the symmetry and the identity are one fact.
- **Baryon number, lepton number, and the flavors have neither explanation.** Their symmetries were noticed, not required, and several of them are already known to fail.

**What is not conserved.**
Entropy grows, or at best stays the same.
The number of photons changes whenever a lamp is lit.
Mechanical energy is lost to friction, though the energy of everything together is not.
The masses of the parts of an atom add to more than the mass of the atom.
And light that crosses an expanding universe loses energy to nothing in particular, because an expanding universe does not look the same at two times.
