## 15. Spinors

*Everything built so far turns by whole numbers: rotate it once and it comes back.*
*A spinor needs two full turns, and whether a shape can carry spinors at all is one more count modulo 2.*

### Forms have whole-number spin

[]{.assumes a="smooth manifold sizes group"}

Rotate space by a full turn, $360$ degrees.
A point comes back to itself.
An arrow comes back to itself.
A value on edges, faces, or solids comes back to itself.

Every object in Parts II to IV is built from cells and values on them.
Under a rotation, each transforms as a tensor: a combination of arrows.
So each comes back after one full turn.
In the language of physics, they all have **whole-number spin**.
The spin is not simply the depth.
A value on vertices has spin 0, and a value on edges has spin 1.
In four dimensions, a value on faces, a 2-form like the electromagnetic field, splits into two pieces of spin 1, its self-dual and anti-self-dual parts, as written here in Euclidean signature; in Lorentzian signature the two parts exist only after complex numbers are allowed, and they are complex conjugates, the two kinds of [two-component spinor](#two-component-spinors) field $\varphi_{AB}$ and its conjugate; a 3-form carries the same spin as a 1-form; and a 4-form has spin 0.
What every form shares is that its spin is a whole number.

Electrons do not behave this way.
Their quantum state changes sign under a full turn, and returns only after two.
They have **half-integer spin**, and the objects that describe them are **spinors**.

So nothing so far describes an electron.
This chapter says what spinors need, and what counting can and cannot say about them.

*In standard terms:* tensor representations of the rotation group have integer spin; spinors carry the representations of its double cover.

### A full turn is not nothing

[]{.assumes a="smooth group"}

Hold a cup on your flat palm and turn your hand a full turn under your arm, keeping the cup level.
Your arm ends twisted.
Keep turning the same way, a second full turn over your head, and your arm comes back untwisted.

**What it means.**
In the space of rotations, a single full turn is a loop that cannot be shrunk to nothing, and two full turns is a loop that can.
The space of rotations of ordinary space is the three-dimensional projective space of [Chapter 10](#surfaces)'s projective plane, one dimension up, and its loops have exactly the torsion of order 2 met in [Chapter 8](#holes-depth-by-depth).

A spinor is an object that remembers which of the two kinds of loop it has been carried around: it changes sign after one turn and returns after two.
Mathematically, spinors are acted on by the group $SU(2)$, which covers the rotations twice.

*In standard terms:* $\pi_1(SO(3)) = \mathbb{Z}/2$, and $SU(2) \to SO(3)$ is the double cover; the plate or cup trick, often credited to Feynman, and its relative, Dirac's belt or string trick.

### The Clifford algebra of forms

[]{.assumes a="sizes grading smooth"}

There is an algebra in which forms can be multiplied so that a square root of the Laplacian appears.

**What it means.**
William Clifford's algebra has generators $\gamma^\mu$ with $\gamma^\mu\gamma^\nu + \gamma^\nu\gamma^\mu = 2\delta^{\mu\nu}$.
That is the Euclidean form, with the identity matrix $\delta^{\mu\nu}$, and it is the one this chapter uses.
Dirac's matrices satisfy the Lorentzian form, $\gamma^\mu\gamma^\nu + \gamma^\nu\gamma^\mu = 2\eta^{\mu\nu}$, with the Lorentzian metric $\eta = \operatorname{diag}(1, -1, -1, -1)$ of [Chapter 12](#what-a-metric-adds); the two differ by a factor of $i$ on some generators.
Dirac used $4 \times 4$ matrices satisfying these rules to write his equation.
Dmitri Ivanenko and Lev Landau noticed in 1928 that a field made of forms of every degree can obey a first-order equation like Dirac's, and Erich Kähler worked it out in 1962: the forms themselves, with a suitable product, satisfy the same rules, the **Clifford product** of forms.
Then $d + \delta$, or $d - \delta$ with the other sign of $\delta$, acts on sums of forms of every degree as Dirac's operator acts on spinors, and its square is the Laplacian.

The discrete version is [Chapter 12](#what-a-metric-adds)'s $D + D^{\top}$, acting on chains of every depth at once.
It is a square root of $\Delta$ because $D^2 = 0$.

*In standard terms:* the exterior algebra with the Clifford product, $\Lambda(V) \cong \mathrm{Cl}(V)$ as vector spaces.

### The Dirac–Kähler field

[]{.assumes a="sizes smooth manifold"}

Kähler's field is a sum of forms of every degree: in four dimensions, $1 + 4 + 6 + 4 + 1 = 16$ components.
Dirac's spinor has 4.

Side by side, in Euclidean signature, the two equations read

$$(\gamma ^\mu\partial _\mu+m)\,\psi =0\qquad \qquad (d-\delta +m)\,\Phi =0.$$

On the left, $\psi$ is Dirac's spinor and the $\gamma^\mu$ are his four matrices.
On the right, $\Phi$ is Kähler's sum of forms, and $d - \delta$ is the exterior derivative minus its adjoint, acting through the Clifford product.
Each operator, $\gamma^\mu\partial_\mu$ and $d - \delta$, squares to the same second-order operator, $\partial ^\mu\partial _\mu$, so in flat space every component of either field obeys $(\partial ^\mu\partial _\mu-m^2)\,f=0$.

**What it means.**
The 16 components of Kähler's field are a spinor times a dual spinor: $4 \times 4$.
In flat space, the field splits into four pieces, each obeying the Dirac equation, four copies of a Dirac field.
Put on a hypercubic lattice, Kähler's equation becomes the **staggered fermions** of lattice computations, and the four copies are their four **tastes**; Peter Becher and Hans Joos, and independently Jeffrey Rabin, showed the equivalence in 1982.
John Kogut and Leonard Susskind introduced staggered fermions in 1975 in Hamiltonian form, on a lattice of space alone, where they describe two flavors; the four Euclidean tastes come from the four-dimensional form of Susskind (1977) and of H. S. Sharatchandra, H. J. Thun, and P. Weisz (1981).
The four tastes are exactly alike only in the limit of small spacing: on the lattice, taste symmetry is broken by terms proportional to the square of the spacing.

|  | Dirac (1928) | Dirac–Kähler (1962) |
|:---|:---|:---|
| the field | a spinor: 4 complex numbers at each point | a sum of forms of every degree: 16 components |
| how it turns | as a spinor: sign change after one full turn | as a tensor: returns after one full turn |
| the derivative part | $\gamma^\mu\partial_\mu$ | $d - \delta$, with the Clifford product |
| on a lattice | the direct version gives 16 particles, not one | staggered fermions: four tastes |

**What it does not do.**
Kähler's field turns as a tensor.
It is a spinor times a dual spinor, and the two sign changes cancel.
So it has whole-number spin, like everything built from forms.

*In standard terms:* $\Lambda^\bullet \otimes \mathbb{C} \cong S \otimes S^{*}$ in four dimensions.

### Where it fails

[]{.assumes a="sizes smooth manifold group"}

In flat space, the four pieces of the Kähler field can be taken apart as four separate Dirac fields.
In curved space they cannot.

Tom Banks, Yitzhak Dothan, and David Horn showed in 1982 that a Kähler field in curved space couples to gravity in a way that four Dirac fields do not: the split into four depends on a choice of frames, and curvature mixes the pieces.
So the Kähler field is not a substitute for spinors once gravity is present.

**What it means for counting.**
A world gives forms, and therefore Kähler fields, for free.
It does not give spinors.
To have spinors, a shape needs more structure, which the next section names.

*In standard terms:* the Dirac–Kähler equation is equivalent to four Dirac equations only on flat, parallelizable backgrounds.

### Spin structures

[]{.assumes a="manifold smooth group whole"}

To define spinors on a shape, the double cover of the rotations must be chosen consistently from point to point.
Such a choice is a **spin structure**.

In spacetime the same holds with the Lorentz group in place of the rotations: its double cover is $Spin(1, 3) \cong SL(2, \mathbb C)$, and Robert Geroch's theorem, below, says which spacetimes carry a spin structure; [Two-component spinors](#two-component-spinors) in Chapter 19 takes it up.
This chapter works in Euclidean signature throughout.

**What it means.**
A spin structure says, for each loop in the shape, whether carrying a frame around it counts as one full turn or as none, for the purpose of the sign of a spinor.
The choice must be consistent: on every small loop that bounds a disc, it must agree with the actual turning.

Not every shape allows a consistent choice.
Whether it does is decided by a count modulo 2, the **second Stiefel–Whitney class** $w_2$.
A shape that is orientable, so $w_1 = 0$, has a spin structure exactly when $w_2 = 0$.

**A small world that shows it.**
Every orientable surface has $w_2 = 0$, and so does every orientable three-dimensional space.
The complex projective plane of [Chapter 13](#from-cochains-to-forms) has $w_2 \ne 0$: it is orientable and has no spin structure.

| count | what it decides | Chapter |
|:---|:---|:---|
| $w_1$, modulo 2 | whether the shape can be oriented | [10](#counting-orientability) |
| $w_2$, modulo 2 | whether an oriented shape can carry spinors | [15](#combinatorial-stiefelwhitney-classes) |

**How to compute it.**
For an oriented triangulated manifold, compute $w_2$ by the combinatorial formula of the section on Stiefel–Whitney classes below, and check whether its class is zero modulo 2.

André Haefliger (1956) and John Milnor (1963) identified $w_2$ as the obstruction and the choices as a torsor.
Robert Geroch proved in 1968 that a non-compact spacetime of dimension 4 is spin exactly when it is parallelizable, when it carries a frame at every point at once.
A space with $w_2 \ne 0$, such as $\mathbb{CP}^2$, can still carry charged spinors, a **spin\^c structure**, as Stephen Hawking and Christopher Pope showed in 1978.

*In standard terms:* an oriented manifold is spin if and only if $w_2(M) = 0 \in H^2(M; \mathbb{Z}/2)$.

### Counting spin structures

[]{.assumes a="manifold"}

When a shape has spin structures, it usually has several.
The number is a count of holes modulo 2.

**What it means.**
Two spin structures differ by a choice, for each independent loop of depth 1, of whether to flip the sign.
So the spin structures are in one-to-one correspondence with the holes of depth 1 counted modulo 2, after one is fixed: there are $2^{b}$ of them, where $b$ is the number of holes of depth 1 counted modulo 2.

**A small world that shows it.**
The sphere has no loops that bound nothing, so it has exactly one spin structure.
The torus has two independent loops, so it has $2^2 = 4$ spin structures: around each loop, spinors may come back with the same sign or the opposite one.
In string theory these four are the periodic and antiperiodic boundary conditions of the fermions on a torus.

**How to compute it.**
Compute the holes of depth 1 modulo 2 from $D$, as in [Chapter 8](#holes-depth-by-depth).

*In standard terms:* the spin structures on a spin manifold form a torsor over $H^1(M; \mathbb{Z}/2)$.

### Combinatorial Stiefel–Whitney classes

[]{.assumes a="manifold"}

$w_1$ and $w_2$ can be computed from a triangulation, by counting.

**What it means.**
Eduard Stiefel (1935) and Hassler Whitney (1935–40) defined these classes, and Whitney announced in 1940 that they can be read from a triangulation.
Jeff Cheeger gave the first proof in 1969, and Stephen Halperin and Domingo Toledo made the recipe explicit in 1972: subdivide the triangulation once, barycentrically, and sum all the $k$-simplices of the subdivision modulo 2.
The sum is a cycle modulo 2, and its class is the Stiefel–Whitney class.

So $w_1$ and $w_2$ are, like the holes, things a world can compute from its own matrix, modulo 2, provided the world is a triangulated manifold.

**A small world that shows it.**
For a closed surface, the formula for $w_2$ is a count of vertices.
Subdivide once, putting a new vertex at the center of every vertex, edge, and face; the subdivision has $V + E + F$ vertices.
Their sum modulo 2 is the cycle, and its class is $w_2$ evaluated on the surface: $V + E + F$ modulo 2, which is $V - E + F = \chi$ modulo 2.
For every orientable surface $\chi = 2 - 2g$ is even, so $w_2 = 0$, as the section on spin structures said.
For the projective plane $\chi = 1$, so $w_2 \ne 0$.

**What counting gives and what it does not.**
A world can tell, by counting, whether spinors are possible on it, and how many ways there are to define them.
A spin structure itself is also discrete data, a choice modulo 2, and it has combinatorial descriptions: on a surface, as a **Kasteleyn orientation** of the edges of a graph drawn on it (David Cimasoni and Nicolai Reshetikhin, 2007), and in any dimension, in terms of a triangulation (Ryan Budney, 2018).
What a world does not give is the spinors themselves.
A spin structure acts on nothing; the group $Spin(n)$, or $SL(2, \mathbb C)$ in Lorentzian signature, acts on the space of spinors, a **Clifford module** on which the $\gamma$s act, and spinor fields are sections of the bundle built from the spin structure and that space.
[Chapter 14](#connections) already lets values be vectors carried by a group on the edges: with values in $\mathbb C^4$ and elements of $Spin(4)$ on the edges, that is Wilson's lattice fermions.
So in this book's own terms, the gap is three assumptions: **group**, with $Spin(n)$ or $SL(2, \mathbb C)$; **sizes**, since the relation $\gamma^\mu\gamma^\nu + \gamma^\nu\gamma^\mu = 2\eta^{\mu\nu}$ is the metric; and a chosen spin structure, which the world itself can carry.
Kähler's forms come closest, and [Where it fails](#where-it-fails) showed where they fall short.
So a world can carry the choice that spinors need, but not the spinors; supplying them is the gap this chapter names and leaves open.

*In standard terms:* combinatorial formulas for Stiefel–Whitney homology classes of triangulated manifolds.
