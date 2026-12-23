## 13. From cochains to forms

*Values on cells and differential forms agree exactly for the derivative, and only approximately for everything else.*
*The one construction that does not carry over is multiplication, and it is one reason why holes alone do not fix a shape.*

### Integrating a form over cells

[]{.assumes a="smooth complex"}

A differential form is a field that can be integrated: a 1-form along curves, a 2-form over surfaces, and so on.
Given a smooth shape cut into cells, any form gives a value on cells.
Integrate the form over each cell.

$$(R\,\omega)(\sigma) = \int_\sigma \omega.$$

This is the **de Rham map** $R$.
It turns a field on a smooth shape into a value on the cells of a world.

**A small world that shows it.**
Cut a circle into three arcs, at the angles $0$, $\tfrac{2\pi}{3}$, and $\tfrac{4\pi}{3}$: the hollow triangle, with $e_{01}$ and $e_{12}$ the first two arcs and $e_{02}$ the third arc run backward.
The form $\omega = d\theta / 2\pi$ integrates to $\tfrac13$ over each arc in the direction of increasing angle.
So $R\omega$ is $\tfrac13$ on $e_{01}$, $\tfrac13$ on $e_{12}$, and $-\tfrac13$ on $e_{02}$.
Around the loop $e_{01} + e_{12} - e_{02}$ it gives $\tfrac13 + \tfrac13 + \tfrac13 = 1$: once around the circle.

**How to compute it.**
Sample the form at a few points of each cell.
For a 1-form on a straight edge, one sample at the midpoint is exact when the form's coefficients are linear, as those of Whitney's forms are.
Take $x\,dy$ along the edge from $(1,0)$ to $(0,1)$: at the midpoint $x=\tfrac{1}{2}$, and $y$ rises by 1, so the integral is $\tfrac12$.
For $x^2\,dy$ the same rule gives $\tfrac{1}{4}$, and the true value is $\tfrac13$; two half edges give $\tfrac{5}{16}$, and Simpson's rule, which also samples the two ends, gives $\tfrac13$ exactly.
Every cell is integrated on its own.

*In standard terms:* the de Rham map $R : \Omega^k(M) \to C^k(K; \mathbb{R})$ from forms to real cochains on a triangulation $K$.

### It commutes with the derivative

[]{.assumes a="smooth complex"}

The de Rham map turns the derivative into the coboundary exactly:

$$R(d\omega) = D^{\top}(R\,\omega).$$

*Why.*
Evaluate both sides on a cell $\sigma$.
The left side is $\int_\sigma d\omega$.
The right side is $\langle R\omega, \partial\sigma \rangle = \int_{\partial\sigma} \omega$.
They are equal by Stokes' theorem.

**What it means.**
The derivative is not approximated by the coboundary.
For every form and every world cut from the shape, the two agree exactly once the form is integrated over cells.
A closed form goes to a closed value; an exact form goes to an exact value.

**A small world that shows it.**
The form $d\theta/2\pi$ on the circle is closed but not exact: there is no single-valued angle function.
Its image $(\tfrac13, \tfrac13, -\tfrac13)$ is closed, since the hollow triangle has no faces, and not exact, since it pairs to 1 with the loop.

*In standard terms:* $R$ is a cochain map, $R\,d=D^{\top}R$.

### De Rham's theorem

[]{.assumes a="smooth manifold"}

Georges de Rham proved in his thesis of 1931 that the de Rham map is an isomorphism on cohomology with real coefficients.

$$H^k_{\mathrm{dR}}(M) \cong H^k(M; \mathbb{R}).$$

**What it means.**
The holes of a smooth shape, counted by closed forms that are not exact, are the same as the holes of any world cut from it, counted by closed values that are not exact, with real numbers allowed.
Calculus and counting give the same answer.
The comparison is in ordinary counts, without the empty cell: $H^0_{\mathrm{dR}}$ of a connected shape is $\mathbb R$, the constant functions, while this book's reduced count gives no hole in depth 0.

The theorem had been conjectured by Élie Cartan, and it rests on Poincaré's lemma of [Chapter 6](#building-worlds).
It is the precise sense in which the discrete count of holes already holds what the continuum's closed forms count, with real coefficients.
It is an isomorphism of groups, of counts.
Forms carry more than counts: they can be multiplied, and the section on same matrix and different shape below shows that the products see what the boundary matrix of a CW world does not.

**What it does not cover.**
Torsion.
Forms take real values, so de Rham cohomology sees only the holes that fractions see.
The hole of order 2 in the projective plane has no differential form.

For more, see [de Rham cohomology](https://en.wikipedia.org/wiki/De_Rham_cohomology) and [characteristic classes](#combinatorial-stiefelwhitney-classes).

### Whitney forms

[]{.assumes a="smooth complex"}

The de Rham map goes from forms to values.
Hassler Whitney gave a way back, in his 1957 book *Geometric Integration Theory*.

On a triangulated shape, each vertex $v_i$ has a **hat function** $\lambda_i$: 1 at $v_i$, 0 at every other vertex, and linear on each simplex.
The **Whitney form** of an edge $e_{ij}$ is

$$W_{ij} = \lambda_i\, d\lambda_j - \lambda_j\, d\lambda_i.$$

For a cell of dimension $k$ with corners $v_0, \dots, v_k$ the general formula is

$$W_{[v_0 \dots v_k]} = k!\,\sum_{i=0}^{k} (-1)^i\, \lambda_i\, d\lambda_0 \wedge \cdots \wedge \widehat{d\lambda_i} \wedge \cdots \wedge d\lambda_k,$$

and for an edge, $k = 1$, it is the formula above.
The Whitney map $W$ sends a value on cells to the sum of each cell's value times its Whitney form.

**What it means.**
Whitney forms are the simplest fields that integrate to a chosen value on each cell.
They are not smooth: they are affine on each simplex, and across a shared edge or face only their tangential parts match.
That is exactly enough for their integrals over cells, and for Stokes' theorem, to make sense.
Two facts make them a bridge:

$$R\,W = 1, \qquad d\,W = W D^{\top}.$$

Integrating the Whitney form of a value gives back the value exactly.
And the derivative of a Whitney form is the Whitney form of the coboundary.

**Where they are used.**
Jean-Claude Nédélec introduced the same fields for electromagnetic computation in 1980, as **edge elements**, and Alain Bossavit recognized them as Whitney's forms in 1988.
Fields placed on edges and faces keep the structure of Maxwell's equations exactly, which is why such methods do not produce false solutions.
Arnold, Falk, and Winther built finite element exterior calculus on the same idea in 2006.

**A small world that shows it.**
Take the triangle with corners $v_0 = (0, 0)$, $v_1 = (1, 0)$, and $v_2 = (0, 1)$.
Its hat functions are $\lambda_0 = 1 - x - y$, $\lambda_1 = x$, and $\lambda_2 = y$.
The Whitney form of the edge $e_{01}$ is

$$W_{01} = \lambda_0\,d\lambda_1 - \lambda_1\,d\lambda_0 = (1 - x - y)\,dx + x\,(dx + dy) = (1 - y)\,dx + x\,dy.$$

Integrate it over the three edges.
Along $e_{01}$, $y = 0$ and $x$ runs from 0 to 1, so it gives 1.
Along $e_{02}$, $x = 0$ and $dx = 0$, so it gives 0.
Along $e_{12}$, from $(1,0)$ to $(0,1)$, put $x = 1 - t$ and $y = t$; then $dx = -dt$, $dy = dt$, and the form is $-(1 - t)\,dt + (1 - t)\,dt = 0$, so it gives 0.
So $W_{01}$ integrates to 1 on its own edge and 0 on the others, which is $R W = 1$ for this edge.
Its derivative is $dW_{01} = 2\,dx \wedge dy$, which integrates to 1 over the triangle of area $\tfrac12$: the coboundary of the value 1 on $e_{01}$, as $dW = W D^{\top}$ requires.

**The whole square, on this triangle.**
The other two edges have $W_{12} = -y\,dx + x\,dy$ and $W_{02} = y\,dx + (1 - x)\,dy$, and each integrates to 1 on its own edge and 0 on the others, so $R W = 1$ on all three.
The face's Whitney form is $W_{012} = 2\,(\lambda_0 + \lambda_1 + \lambda_2)\,dx \wedge dy = 2\,dx \wedge dy$.
Then, as forms and not only as integrals,

$$dW_{01} = dW_{12} = W_{012}, \qquad dW_{02} = -W_{012},$$

which is $dW = W D^{\top}$, since the face's boundary is $e_{01} + e_{12} - e_{02}$.
On vertices, $d\lambda_0 = -W_{01} - W_{02}$: the hat function's derivative is the Whitney form of the coboundary of the value 1 on $v_0$.

**The other order is not exact.**
$R$ then $W$ is not the identity on forms.
Take $\alpha = x\,dy$ on the triangle: its integrals are 0 on $e_{01}$, $\tfrac12$ on $e_{12}$, and 0 on $e_{02}$, so $W R\,\alpha = \tfrac12 W_{12} = -\tfrac{y}{2}\,dx + \tfrac{x}{2}\,dy$, which is not $x\,dy$.
But $W R$ is homotopic to the identity on forms, in the sense of [Chapter 4](#maps-and-homotopy), and that is the proof of de Rham's theorem through Whitney forms: André Weil (1952), Whitney (1957), and Jozef Dodziuk (1976).

|  | exact? |
|:---|:---|
| $W$ then $R$ | yes: $R W = 1$ |
| $R$ then $W$ | no: $W R$ is only homotopic to 1 |

Pierre-Arnaud Raviart and Jean-Marie Thomas gave the face elements in 1977, and Ralf Hiptmair the Whitney forms of higher order in 1999.

*In standard terms:* the Whitney map $W : C^k \to \Omega^k$, a right inverse of $R$ and a cochain map; $W R \simeq 1$ on forms.

### Where Whitney forms meet the metric

[]{.assumes a="smooth sizes manifold"}

The Whitney forms of vertices are the hat functions.
They give the standard way to put a metric on a triangulated surface, and it turns out to be a Hodge star of [Chapter 12](#what-a-metric-adds).

**What it means.**
For the hat functions $\lambda_i$, the **stiffness matrix** of the finite element method is $S_{ij} = \int \nabla\lambda_i \cdot \nabla\lambda_j$, the mixed energy of the two hat functions $\lambda_i$ and $\lambda_j$.
Work it out on one triangle, and the off-diagonal entry for an edge is $-\tfrac12 \cot\theta$, where $\theta$ is the angle opposite the edge.
Add over the two triangles at an edge, and the edge's weight is

$$w_{ij} = \tfrac12\,(\cot\theta + \cot\theta').$$

This is the **cotangent formula**, found by Richard MacNeal in 1949 and by Richard Duffin in 1959 for electrical networks, and made standard in geometry processing by Ulrich Pinkall and Konrad Polthier in 1993.
The same weight is the ratio of the dual edge's length to the edge's length, when the dual vertices sit at the centers of the triangles' circumscribed circles.
So the finite element Laplacian of hat functions is $D_1 {\star}_1 D_1^{\top}$, the graph Laplacian with the diagonal star of discrete exterior calculus as its weights; ${\star}_1$ is the matrix of edge weights that [Chapter 12](#sizes-on-cells) calls $W_1$, written here as a star so as not to be confused with the Whitney map $W$.

**A small world that shows it.**
On the triangle of the last section, the angle at $v_0$ is a right angle and the other two are half right angles.
The gradients are $\nabla\lambda_0 = (-1, -1)$, $\nabla\lambda_1 = (1, 0)$, and $\nabla\lambda_2 = (0, 1)$, and the triangle's area is $\tfrac12$.
So $S_{01} = -\tfrac12$, $S_{02} = -\tfrac12$, and $S_{12} = 0$.
The cotangent formula gives the same: the edge $e_{12}$ is opposite the right angle, whose cotangent is 0, and the edges $e_{01}$ and $e_{02}$ are opposite half right angles, whose cotangent is 1, so their weights are $\tfrac12$.
With ${\star}_1 = \operatorname{diag}(\tfrac12, 0, \tfrac12)$ on $e_{01}$, $e_{12}$, $e_{02}$, the matrix $D_1 {\star}_1 D_1^{\top}$ is the stiffness matrix $S$, entry for entry.

**What it needs.**
The angles of the triangles.
A weight can be zero, as here, or negative: on an inside edge, when the two angles opposite it add to more than $\pi$, and then the star is no longer positive.
A Delaunay triangulation, or the intrinsic Delaunay triangulation of a surface, avoids that (Alexander Bobenko and Boris Springborn, 2007).
Counting supplies none of this.

**The star for edges is not diagonal.**
For values on edges, the same construction gives the **Whitney mass matrix**, $M_{ab} = \int W_a \cdot W_b$, the Hodge star of finite element exterior calculus.
On this triangle, with rows and columns $e_{01}$, $e_{12}$, $e_{02}$,

$$M = \begin{pmatrix} \tfrac13 & 0 & \tfrac16 \\ 0 & \tfrac16 & 0 \\ \tfrac16 & 0 & \tfrac13 \end{pmatrix}.$$

The diagonal star of discrete exterior calculus is a cheaper stand-in for it: here it is $\tfrac12$, 0, $\tfrac12$, which matches the row sums of $M$ on $e_{01}$ and $e_{02}$ and not on $e_{12}$.
Alain Bossavit (*Computational Electromagnetism*, 1998) and Ralf Hiptmair ("Discrete Hodge operators", 2001) set out how the two are related.

![A Whitney form and the cotangent weights](figures/a_whitney_form_and_the_cotangent_weights.svg)

*Figure 18. Left: the Whitney form $W_{01} = (1 - y)\,dx + x\,dy$ on the triangle with corners $(0,0)$, $(1,0)$, $(0,1)$; it integrates to 1 along $e_{01}$ and to 0 along the other two edges. Right: the cotangent weights of the same triangle, and the graph Laplacian they give, which is the finite element stiffness matrix.*

*In standard terms:* the cotangent Laplacian, equal to the $P_1$ finite element stiffness matrix and to the circumcentric diagonal Hodge star of discrete exterior calculus.

### What is exact and what is a limit

[]{.assumes a="smooth"}

The previous three sections give the bridge from worlds to smooth shapes.
Some parts hold exactly, and some only as the cells shrink.

| construction | how the discrete matches the continuum |
|:---|:---|
| derivative $d$ and coboundary $D^{\top}$ | exactly, for every world, by Stokes |
| holes with real coefficients | exactly, by de Rham's theorem |
| holes with torsion | only on the discrete side; forms cannot see them |
| Hodge star | approximately; it needs sizes, and improves as cells shrink provided they keep a bounded shape, with no slivers (Dodziuk 1976); pointwise convergence of the cotangent Laplacian can still fail (Xu 2004; Wardetzky, Mathur, Kälberer, and Grinspun 2007) |
| Laplacian and its spectrum | approximately, by the same route |
| product of forms, the wedge | approximately, and with a change of properties |

So a statement like "the continuum is the discrete case with very small cells" is exact for $d$ and approximate for everything that uses lengths, angles, or products.
This book keeps the two kinds of statement apart.

*In standard terms:* the convergence theory of discrete exterior calculus and finite element exterior calculus.

### Multiplying values

[]{.assumes a="complex"}

Forms can be multiplied: two 1-forms give a 2-form by the wedge product, $\alpha \wedge \beta$.
The derivative obeys a product rule, the **Leibniz rule**:

$$d(\alpha \wedge \beta) = d\alpha \wedge \beta + (-1)^p\, \alpha \wedge d\beta$$

for a $p$-form $\alpha$.
Much of geometry rests on this product: curvature $F = dA + A \wedge A$, the Maurer–Cartan equation, and the Chern–Weil forms that count twisting.

Values on cells can be multiplied too.
On a simplicial world, the **cup product** of a value $\varphi$ on $p$-simplices and a value $\psi$ on $q$-simplices is a value on $(p+q)$-simplices:

$$(\varphi \smile \psi)[v_0 \dots v_{p+q}] = \varphi[v_0 \dots v_p]\;\psi[v_p \dots v_{p+q}].$$

Evaluate $\varphi$ on the front face and $\psi$ on the back face, and multiply.

**A small world that shows it.**
On the filled triangle, let $\varphi$ be 1 on $e_{01}$ and 0 elsewhere, and $\psi$ be 1 on $e_{12}$ and 0 elsewhere.
Then $(\varphi \smile \psi)(f_{012}) = \varphi(e_{01})\,\psi(e_{12}) = 1$.
But $(\psi \smile \varphi)(f_{012}) = \psi(e_{01})\,\varphi(e_{12}) = 0$.

The cup product obeys the Leibniz rule with $D^{\top}$, and it is associative.
It is not commutative, even with the sign that commutativity of forms would require.

Andrey Kolmogorov found the same product independently, announced in Moscow in 1935 and published in 1936.

**How to compute it.**
For each simplex, look up the value of $\varphi$ on its front face and the value of $\psi$ on its back face, and multiply.
The only preparation is two more lists, which say for each simplex which cells its front and back faces are.
[Same matrix, different shape](#same-matrix-different-shape) carries it out on a whole torus.

*In standard terms:* the Alexander–Whitney cup product on simplicial cochains, introduced by James Alexander, Eduard Čech, and Hassler Whitney between 1935 and 1938.

### Same matrix, different shape

[]{.assumes a="complex"}

The product sees things that $D$ cannot.

**A small world that shows it.**
Take two shapes.
The first is the torus.
The second is two circles and a sphere joined at one point, written $S^1 \vee S^1 \vee S^2$.

Each can be built from four cells besides $\varnothing$: one vertex, two edges $e_{00}$ and $e'_{00}$ from the vertex to itself, and one face.
In each, the vertex's boundary is $\varnothing$ and every other boundary is zero: the torus's face is glued along $e_{00}\,e'_{00}\,e_{00}^{-1}{e'_{00}}^{-1}$, whose chain is zero, and the sphere's face is glued to the vertex alone.
So their worlds have the same cells and the same matrix, zero except for the vertex's entry, and the same holes: two in depth 1 and one in depth 2.

They are not the same shape, and the cup product tells them apart.

**How to compute it.**
To use the cup product, cut each face into triangles with ordered corners.
The square torus becomes two triangles: a lower one $f$, with front edge $e_{00}$, back edge $e'_{00}$, and long edge $e''_{00}$, the diagonal; and an upper one $f'$, with front edge $e'_{00}$, back edge $e_{00}$, and the same long edge $e''_{00}$.
Both have boundary $e_{00} + e'_{00} - e''_{00}$, so the torus's surface is the cycle $f - f'$.

Take the values $\alpha$, equal to 1 on $e_{00}$ and on $e''_{00}$ and 0 on $e'_{00}$, and $\beta$, equal to 1 on $e'_{00}$ and on $e''_{00}$ and 0 on $e_{00}$.
Both are closed: each gives $1 + 0 - 1 = 0$ on the boundary $e_{00} + e'_{00} - e''_{00}$.
They measure the two loops: $\alpha$ pairs to 1 with $e_{00}$ and 0 with $e'_{00}$, and $\beta$ the other way round.

Their cup product on each triangle is front edge times back edge:

$$(\alpha \smile \beta)(f) = \alpha(e_{00})\,\beta(e'_{00}) = 1, \qquad (\alpha \smile \beta)(f') = \alpha(e'_{00})\,\beta(e_{00}) = 0.$$

On the surface $f - f'$ it gives $1 - 0 = 1$.
The product of the two loop measurements is the surface measurement: in the torus, the loops multiply.
Reversing the order gives $(\beta \smile \alpha)(f - f') = 0 - 1 = -1$, the sign that graded commutativity requires.
At the level of values, though, the two orders do not cancel: $\alpha \smile \beta + \beta \smile \alpha$ is 1 on $f$ and 1 on $f'$, not zero.
They cancel only on the surface $f - f'$, where the difference sums to $1 - 1 = 0$.
That is the failure of the cup product to commute, which the next section describes: the two orders agree on holes, not on cells.

In $S^1 \vee S^1 \vee S^2$ the product is zero.
The measurements of the two loops can be chosen to vanish on the sphere's cells, and no triangle of the sphere has a front edge on one circle and a back edge on the other.
So every product of the two depth 1 classes is zero.

The difference lies in how the face is glued to the edges, which a boundary matrix records only as a count, and here the count is zero both times.

A larger example of the same kind: the complex projective plane $\mathbb{CP}^2$ and $S^2 \vee S^4$ each have one cell in dimensions 0, 2, and 4, all boundaries zero, and the same holes; in $\mathbb{CP}^2$ the square of the depth 2 class is the depth 4 class, and in $S^2 \vee S^4$ it is zero.

![The cup product on the torus](figures/the_cup_product_on_the_torus.svg)

*Figure 19. The square torus cut along its diagonal $e''_{00}$ into triangles $f$ and $f'$, and the two closed values $\alpha$ and $\beta$ that measure its loops. Their cup product is front edge times back edge on each triangle; on the surface $f - f'$ it is 1 in one order and $-1$ in the other.*

*In standard terms:* $H^*(T^2) = \Lambda[\alpha, \beta]$ with $\alpha\beta$ generating $H^2$, while in $H^*(S^1 \vee S^1 \vee S^2)$ all products of degree 1 classes vanish; the cellular chain complexes agree.

### Associative or commutative, not both

[]{.assumes a="complex"}

The wedge of forms is associative and graded commutative: $\alpha \wedge \beta = (-1)^{pq}\,\beta \wedge \alpha$.
On cochains, no product has all the properties at once.

- The **cup product** is associative and obeys the Leibniz rule, but it is graded commutative only after passing to holes: for closed values $\varphi$ and $\psi$, $\varphi \smile \psi$ and $\pm\psi \smile \varphi$ differ by a coboundary.
- The **Whitney product**, which turns values into Whitney forms, wedges them, and integrates back, is graded commutative, but not associative.

Over the whole numbers, no cleverer product would fix this.
Norman Steenrod showed in 1947 that the failure of the cup product to commute is itself measured by operations on cohomology, his **squares**, which are nonzero on many spaces.
A product on integer cochains that was associative, graded commutative, and natural would force those squares to vanish.
With fractions allowed there is a way out, at a price.
Dennis Sullivan's piecewise polynomial forms (1977) are a commutative and associative model over the rational numbers, but they are not finite lists of numbers on cells: each cell carries a polynomial, of any degree.

**A small world that shows it.**
[The last section](#same-matrix-different-shape) computed the cup product of two loop measurements on the torus, in both orders.
On the torus's surface they give $1$ and $-1$, as graded commutativity requires; on its two triangles separately they give $(1,0)$ and $(0,1)$, which are not negatives of each other.

**What it means.**
Discrete fields can be multiplied in ways that agree with the continuum on holes, but not in every way at the level of values.
Any discrete theory of gauge fields or gravity must choose which property to keep.

*In standard terms:* the cochain algebra is $E_\infty$, commutative only up to coherent homotopy; Steenrod squares are the obstruction to strict commutativity.

### What a world fixes

[]{.assumes a="complex"}

[Same matrix, different shape](#same-matrix-different-shape) leads to a rule, and the rule needs one qualification.

**Holes do not fix a shape.**
The torus and the wedge of two circles and a sphere have the same holes.
So do $\mathbb{CP}^2$ and $S^2 \vee S^4$.
Even holes and loops together do not.
The lens spaces $L(5, 1)$ and $L(5, 2)$ of [Chapter 11](#torsion-shifts-by-one) have the same holes and the same fundamental group, of order 5, and they are different shapes: James Alexander showed in 1919 that no continuous deformation turns one into the other.
Kurt Reidemeister invented his torsion in 1935 to tell them apart by counting, from the cells and the way they are glued, and [Chapter 12](#zero-modes-count-rational-holes) meets it again through determinants of Laplacians.

**A regular world's matrix does.**
A world is **regular** when every cell is attached along a sphere without folding it, as every simplex is.
For a regular world, the pattern of nonzero entries of $D$, which cell lies in the boundary of which, determines the shape up to stretching.
That is a theorem about regular CW complexes, going back to the work of Albert Lundell and Stephen Weingram (1969) and set out by Anders Björner (1984): such a complex is the order complex of its face poset, up to homeomorphism.
So the 7-vertex torus's matrix fixes everything about its shape: its loops, its products, and its fundamental group.

**A small world's matrix need not.**
The square forms of [Chapter 10](#surfaces) are not regular: the torus's face is glued along its four sides onto two edges.
Their matrices count how many times each cell wraps each other cell, and forget the rest of the gluing.
That is why the square torus and the wedge share a matrix.

So the rule is: holes are a summary of shape; a regular world's matrix is not a summary but a full description; a small world's matrix can lose the gluing.
To recover a shape from a small world, more must be given: how the cells are glued, which the products of values reflect; sizes on cells, which give the metric; and, for physics, connections, which the next chapter adds.

The continuum has the same gap, filled the same way: a manifold is more than its homology, and a smooth manifold is more than a topological one.

The extra gluing data is the subject of [homotopy theory](https://en.wikipedia.org/wiki/Homotopy_theory).

### Pushing chains, pulling values

[]{.assumes a="complex"}

A map of worlds, as [Chapter 6](#building-worlds) defined it, pushes chains forward and pulls values back.

- **Chains go forward.** A chain $c$ in the first world goes to $\Phi c$ in the second.
- **Values come back.** A value $\alpha$ on the second world gives the value $\Phi^{*}\alpha$ on the first, with $(\Phi^{*}\alpha)(\sigma) = \alpha(\Phi\sigma)$. In matrix terms, $\Phi^{*} = \Phi^{\top}$.

The two are tied by the pairing, $\langle \Phi^{\top}\alpha, c \rangle = \langle \alpha, \Phi c \rangle$, in the same way as $D$ and $D^{\top}$.
And pulling back commutes with the coboundary, $\Phi^{\top} D'^{\top} = D^{\top}\Phi^{\top}$, which is the transpose of $D'\Phi = \Phi D$.

**A small world that shows it.**
The inclusion of an edge into a filled triangle sends each of its cells to itself.
A value on the triangle's cells pulls back to its restriction on the edge.
The cone of [Chapter 6](#building-worlds) includes a world into its cone, and the cylinder of a map includes both ends.

**What maps do to holes and to products.**
A map sends holes forward and cohomology classes back, and homotopic maps do both in the same way, by [Chapter 6](#building-worlds).
Pulling back also respects the cup product: $\Phi^{\top}(\alpha \smile \beta) = \Phi^{\top}\alpha \smile \Phi^{\top}\beta$, value by value, for maps that send simplices to simplices keeping the order of their vertices; for other maps it holds on holes, not value by value.
That is how the product of the last sections passes from world to world.

In the continuum the same operation is the pullback of forms, met in [Chapter 9](#forms-in-coordinates) for a curve: a smooth map $f$ carries a form on its target to a form on its source, with $f^{*}(d\omega) = d(f^{*}\omega)$ and $f^{*}(\alpha \wedge \beta) = f^{*}\alpha \wedge f^{*}\beta$.

*In standard terms:* push-forward $\Phi_*$ on homology, and pull-back $\Phi^*$ on cohomology, a ring map for the cup product.
