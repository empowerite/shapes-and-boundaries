## 7. Renaming and counting worlds

*Two worlds are the same when a change of names turns one matrix into the other.*
*Counting worlds up to renaming shows how few of them look like shapes.*

### Renaming

[]{.assumes a="rule"}

The names of cells are labels.
Two changes leave a world the same.

1. **Listing the cells in another order.** Swap two cells: swap their rows and their columns.
2. **Reversing a cell.** Flip its orientation: change the sign of its row and its column.

In matrix terms, a renaming replaces $D$ by $P D P^{-1}$, where $P$ is a permutation matrix with a sign on each entry.
For a world of $N$ cells there are $2^N N!$ such renamings: $N!$ orders, and a choice of sign for each cell.
Signed permutation matrices are exactly the integer matrices whose inverse is their transpose, so for them $P^{-1} = P^{\top}$.

**A small world that shows it.**
In the filled triangle, list $v_1$ before $v_0$.
The rows and columns of $v_0$ and $v_1$ swap places, and the column of $e_{01}$ now reads $+1$ in the second vertex row and $-1$ in the first.
Nothing else changes: the edge still leaves $v_0$ and arrives at $v_1$, wherever their rows are drawn.

Renaming keeps everything that this book computes: the rule, the order, the depths, and the holes that [Part III](#part-iii.-measuring-shape) counts.

*In standard terms:* an isomorphism of based chain complexes that maps basis to basis, up to sign.

### One cell, two readings

[]{.assumes a="rule empty"}

Reversing a cell is the renaming with the most to say.

**A small world that shows it.**
Start from the edge $e_{01}$, from $v_0$ to $v_1$, with boundary $v_1 - v_0$.
Reverse $v_1$.
Reversing a cell flips the sign of its row and its column, so $\bar v_1=-v_1$ has boundary $-\varnothing$: it is an antivertex.
In the renamed world the edge has boundary $-\bar v_1 - v_0$.
Reverse the edge too, and its boundary is $v_0 + \bar v_1$.
That is the cell $e_{0\bar 1}$ of [Vertices and antivertices](#vertices-and-antipoints-first-meeting), in Chapter 3, which makes a vertex and an antivertex together.

Going back takes the same two reversals.
Undo only the first, by reversing $\bar v_1$ alone, and the cell has boundary $v_0 - v_1$: it is the edge $e_{10}$, which is $e_{01}$ run the other way.

So the cell that makes a pair from nothing and the edge that runs from one vertex to another are the same cell.
Nothing in the matrix tells them apart; only the reading does.

![One cell, two readings](figures/one_cell_two_readings.svg)

*Figure 9. Left: the edge $e_{01}$ from $v_0$ to $v_1$, with $\partial e_{01}=v_1-v_0$. Right: the same cell after $v_1$ is reversed into the antivertex $\bar v_1$ and the edge is reversed too, read as the pair $e_{0\bar 1}$ made from nothing, with $\partial e_{0\bar 1} = v_0 + \bar v_1$. Each reversal flips the sign of that cell's row and column, so the entry where the two cross flips twice and stays the same. The dim lines are the links from the empty cell to the vertices, usually left out.*

*In standard terms:* a change of sign of one basis element.

### What the symmetry gives

[]{.assumes a="rule empty"}

Whatever reading is chosen, reversal has consequences inside a world.
[Part VI](#part-vi.-where-counting-stops) asks what physics adds to tell the two readings apart; this section stays inside the world.

- **Conservation of ends.** Every cell's boundary has as many vertices as antivertices, counted with signs, because the boundary of its boundary is zero. Whether one says "an edge has two ends" or "a pair has a particle and an antiparticle", it is the same statement, $D_0 D_1 = 0$.
- **Pairs from nothing.** Vertices can be made from nothing only as a vertex and an antivertex together.
- **One census.** Because reversal is a renaming, vertices and antivertices are counted as one kind of cell.

*In standard terms:* $\varepsilon\,\partial_1 = 0$, where $\varepsilon =D_0$ is the augmentation, which adds up the coefficients of a chain's vertices; read as conservation of a charge.

### A census of small worlds

[]{.assumes a="order empty"}

How many worlds are there with a few cells?

To count, fix the conventions.
The empty cell is listed first.
Entries of $D$ are $-1$, 0, or 1.
The world is ordered.
Two worlds count as one when a renaming turns one into the other.
Reversing a vertex turns it into an antivertex, so at this level the two are the same.

**How to compute it.**
Count the way attaching builds.
Every ordered world of $N$ cells comes from one of $N - 1$ cells by attaching one top cell along a cycle.
So list, for each world of $N - 1$ cells, every cycle with entries $-1$, 0, 1 that can be attached, attach it, and keep one world of each kind under renaming.

**A small world that shows it.**
With one cell there is one world: $\varnothing$ alone.
With two cells there are two: $\varnothing$ with a vertex, and $\varnothing$ with a cell whose boundary is zero.
With three cells there are five.
With four there are sixteen.
Figure 10 draws all of them.

![Every world of up to four cells](figures/every_world_of_up_to_four_cells.svg)

*Figure 10. Every world of up to four cells, up to renaming: 1, 2, 5, and 16 of them. Each card counts its cells depth by depth from the empty cell up, so $1+2+1$ is the empty cell, two cells of depth 0, and one of depth 1. Each shows its matrix, its holes, and whether it is graded (every boundary exactly one depth down) and proper (every cell but $\varnothing$ has a boundary); cells that are neither vertices nor edges are named $x$, $y$, $z$, and one with zero boundary acts as a second empty cell. Only one of the twenty-four, the edge, is both graded and proper with a cell above depth 0, and one, of four cells, already has torsion.*

Three properties sort the worlds.
A world is **graded by computed depth** when every boundary lies exactly one depth down, with the depth read from the cells and not given.
A world is **proper** when every cell other than $\varnothing$ has a nonzero boundary; a cell whose boundary is zero behaves like a second empty cell.
A world has torsion, as in [Chapter 4](#every-world-is-pairs-and-singles), when some cycle is not a boundary although a multiple of it is.
Graded worlds have an established name: with the empty cell left out, a graded world is a **Lefschetz complex**, introduced by Solomon Lefschetz in 1942.

These counts are a direct enumeration that any reader can repeat with the recipe above.
As far as this book can tell they are not in the published tables of integer sequences, so they are offered as an exercise, not as a result.

*In standard terms:* isomorphism classes of based, ordered, augmented chain complexes with entries in $\{-1, 0, 1\}$.

### The geometric worlds are few

[]{.assumes a="grading empty"}

The graded and proper worlds are the ones with a plain geometric reading.
They are few.
Up to six cells there are fifteen of them, and Figure 11 shows them all.

![The graded worlds of up to six cells in which every cell has a boundary](figures/the_graded_worlds_of_up_to_six_cells_in_which_every_cell_has.svg)

*Figure 11. The fifteen graded worlds of up to six cells in which every cell other than the empty cell has a boundary, each with its boundary matrix, its cells by depth from $-1$ up, and its holes, computed as [Chapter 8](#holes-depth-by-depth) shows. The empty cell alone has one hole, of depth $-1$: the empty cell is a cycle that bounds nothing.*

Most are what one would draw: vertices, an edge, a circle of two edges, a path, a lens.
One is not: the cell with four ends from [Chapter 3](#cells-and-the-boundary-matrix), whose boundary is $v_0 + v_1 - v_2 - v_3$.

The rest of the census, the worlds that are not graded or not proper, are legitimate chain complexes with no picture.
A cell with zero boundary at depth 0 sits beside the vertices as a second, independent empty cell.
A cell whose boundary mixes depths has no shape that would carry it.
They matter for algebra; this book's geometry uses the fifteen and their larger relatives.

*In standard terms:* graded proper worlds, a class that contains the regular CW complexes and more, are a thin slice of all based chain complexes.

### Where the larger counts are

[]{.assumes a="order"}

The same recipe, run by a computer, continues the counts, and they grow quickly.
This book does not print them: they are not in the published tables, and a survey is the wrong place to report counts that no one has published or checked independently.
They are collected, with the programs and methods that produced them, in a companion note, *Counting small worlds* (2026), listed in the [Sources](#sources); until someone checks them independently, they should be read as unconfirmed.

The nearest published sequence is the number of nilpotent square matrices with entries $-1$, 0, 1, [OEIS A306820](https://oeis.org/A306820) in the On-Line Encyclopedia of Integer Sequences, founded by Neil Sloane: 1, 9, 481, 148 817, … for sizes 1, 2, 3, 4.
Square zero is a stronger condition than nilpotent, so those counts bound the counts of square-zero matrices from above.

What this book needs from the counts is one qualitative fact, visible already in Figure 11: worlds with a geometric reading are a small minority of all worlds, and, in the counts up to six cells, the minority shrinks as worlds grow.
