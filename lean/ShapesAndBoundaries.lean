/-!
Shapes and Boundaries: the machine-checked core

The statements of Part II that the book proves by algebra, stated for every world at once and proved here.
Lean 4, core library only.

A world with `n` cells is a square table `D` of whole numbers.  Column `j` is the boundary of cell `j`,
and `D i j` says how many times cell `i` occurs in it, with sign.
-/

namespace Shapes

/-! ## Sums, chains, and tables -/

/-- A chain on `n` cells: a whole number for each cell.  `Fin n` is the type of the numbers `0, 1, …, n - 1`. -/
abbrev Chain (n : Nat) := Fin n → Int

/-- A table with `m` rows and `n` columns.  Its shape is part of its type. -/
abbrev Table (m n : Nat) := Fin m → Fin n → Int

/-- Add up a chain's numbers. -/
def sum : {n : Nat} → Chain n → Int
  | 0,     _ => 0
  | _ + 1, f => f 0 + sum (fun i => f i.succ)

theorem sum_congr {n : Nat} {f g : Chain n} (h : ∀ i, f i = g i) : sum f = sum g :=
  congrArg sum (funext h)

theorem sum_zero {n : Nat} : sum (fun _ : Fin n => 0) = 0 := by
  induction n with
  | zero => rfl
  | succ n ih => simp [sum, ih]

theorem sum_add {n : Nat} (f g : Chain n) : sum (fun i => f i + g i) = sum f + sum g := by
  induction n with
  | zero => rfl
  | succ n ih => simp only [sum, ih]; omega

theorem sum_neg {n : Nat} (f : Chain n) : sum (fun i => - f i) = - sum f := by
  induction n with
  | zero => rfl
  | succ n ih => simp only [sum, ih]; omega

theorem mul_sum {n : Nat} (a : Int) (f : Chain n) : a * sum f = sum (fun i => a * f i) := by
  induction n with
  | zero => simp [sum]
  | succ n ih => simp only [sum, Int.mul_add, ih]

theorem sum_mul {n : Nat} (a : Int) (f : Chain n) : sum f * a = sum (fun i => f i * a) := by
  rw [Int.mul_comm, mul_sum]; exact sum_congr fun i => Int.mul_comm _ _

/-- The order of two sums does not matter. -/
theorem sum_swap {m n : Nat} (f : Table m n) :
    sum (fun i => sum (fun j => f i j)) = sum (fun j => sum (fun i => f i j)) := by
  induction m with
  | zero => simp only [sum]; exact sum_zero.symm
  | succ m ih => simp only [sum, ih]; exact (sum_add _ _).symm

/-- A sum in which only one term is not zero. -/
theorem sum_single {n : Nat} (q : Fin n) (f : Chain n) : sum (fun j => if j = q then f j else 0) = f q := by
  induction n with
  | zero => exact q.elim0
  | succ n ih =>
    refine Fin.cases ?_ (fun q => ?_) q
    · have : ∀ i : Fin n, (if i.succ = 0 then f i.succ else 0) = (0 : Int) := fun i => by
        split
        · next h => exact absurd h (Fin.succ_ne_zero i)
        · rfl
      simp only [sum, sum_congr this, sum_zero]; simp
    · have h : ∀ i : Fin n, (if i.succ = q.succ then f i.succ else 0) = if i = q then f i.succ else 0 := fun i => by simp
      simp only [sum, sum_congr h, ih q (fun i => f i.succ)]; simp [(Fin.succ_ne_zero q).symm]

/-- The table `A` applied to the chain `c`.  For a world's table `D`, `D ⬝ c` is the boundary of `c`. -/
def app {m n : Nat} (A : Table m n) (c : Chain n) : Chain m := fun i => sum (fun j => A i j * c j)
infixr:75 " ⬝ " => app

/-- The product of two tables. -/
def mul {m k n : Nat} (A : Table m k) (B : Table k n) : Table m n := fun i j => sum (fun t => A i t * B t j)
infixl:70 " ⬝⬝ " => mul

/-- The transpose: rows become columns. -/
def flip {m n : Nat} (A : Table m n) : Table n m := fun i j => A j i

/-- The pairing of a value with a chain. -/
def pair {n : Nat} (φ c : Chain n) : Int := sum (fun i => φ i * c i)

/-- The rule: the table times itself is zero. -/
def Rule {n : Nat} (D : Table n n) : Prop := ∀ i j, (D ⬝⬝ D) i j = 0

/-- Applying two tables in turn is applying their product. -/
theorem app_app {m k n : Nat} (A : Table m k) (B : Table k n) (c : Chain n) : A ⬝ (B ⬝ c) = (A ⬝⬝ B) ⬝ c := by
  funext i
  simp only [app, mul, mul_sum, sum_mul]
  rw [sum_swap]
  exact sum_congr fun j => sum_congr fun t => (Int.mul_assoc _ _ _).symm

theorem app_add {m n : Nat} (A : Table m n) (b c : Chain n) : A ⬝ (fun i => b i + c i) = fun i => (A ⬝ b) i + (A ⬝ c) i := by
  funext i; simp only [app, Int.mul_add, sum_add]

theorem app_neg {m n : Nat} (A : Table m n) (c : Chain n) : A ⬝ (fun i => - c i) = fun i => - (A ⬝ c) i := by
  funext i; simp only [app, Int.mul_neg, sum_neg]

theorem app_scale {m n : Nat} (A : Table m n) (c : Chain n) (a : Int) : A ⬝ (fun i => c i * a) = fun i => (A ⬝ c) i * a := by
  funext i
  simp only [app, sum_mul]
  exact sum_congr fun j => (Int.mul_assoc _ _ _).symm

theorem app_empty_row {m n : Nat} {A : Table m n} {q : Fin m} (h : ∀ j, A q j = 0) (c : Chain n) : (A ⬝ c) q = 0 := by
  have : ∀ j, A q j * c j = 0 := fun j => by rw [h j, Int.zero_mul]
  simp only [app, sum_congr this, sum_zero]

/-- The chain that is one copy of the cell `q`. -/
def cell {n : Nat} (q : Fin n) : Chain n := fun j => if j = q then 1 else 0

/-- The table applied to one cell is that cell's column. -/
theorem app_cell {m n : Nat} (A : Table m n) (q : Fin n) : A ⬝ cell q = fun i => A i q := by
  funext i
  have h : ∀ j, A i j * cell q j = if j = q then A i j else 0 := fun j => by unfold cell; split <;> simp
  simp only [app, sum_congr h, sum_single]

/-! ## The rule as a table (Chapter 3) -/

/-- The boundary of every boundary is zero exactly when the table squares to zero. -/
theorem boundary_of_boundary {n : Nat} (D : Table n n) : (∀ c, D ⬝ (D ⬝ c) = fun _ => 0) ↔ Rule D := by
  constructor
  · intro h i j
    have := congrFun (h (cell j)) i
    rwa [app_app, app_cell] at this
  · intro h c
    rw [app_app]
    funext i
    have : ∀ j, (D ⬝⬝ D) i j * c j = 0 := fun j => by rw [h i j, Int.zero_mul]
    simp only [app, sum_congr this, sum_zero]

/-! ## Values and Stokes' theorem (Chapters 4 and 9) -/

/-- Stokes on a world. -/
theorem stokes {m n : Nat} (D : Table m n) (φ : Chain m) (c : Chain n) : pair (flip D ⬝ φ) c = pair φ (D ⬝ c) := by
  simp only [pair, app, flip, mul_sum, sum_mul]
  rw [sum_swap]
  exact sum_congr fun i => sum_congr fun j => by rw [Int.mul_comm (D i j), Int.mul_assoc]

/-- The coboundary of a coboundary is zero. -/
theorem flip_rule {n : Nat} {D : Table n n} (h : Rule D) : Rule (flip D) := by
  intro i j
  have : ∀ t, flip D i t * flip D t j = D j t * D t i := fun t => Int.mul_comm _ _
  simp only [mul, sum_congr this]
  exact h j i

/-- Kirchhoff's voltage law: differences that come from a potential add to zero around every cycle. -/
theorem voltage_law {m n : Nat} (D : Table m n) (φ : Chain m) (z : Chain n) (hz : D ⬝ z = fun _ => 0) :
    pair (flip D ⬝ φ) z = 0 := by
  rw [stokes]
  rw [hz]
  simp only [pair, Int.mul_zero]
  exact sum_zero

/-! ## Attaching a cell (Chapter 6) -/

/-- Attach the chain `z` to the cell `q`: put `z` in column `q`. -/
def attach {n : Nat} (D : Table n n) (z : Chain n) (q : Fin n) : Table n n :=
  fun i j => D i j + z i * cell q j

theorem app_attach {n : Nat} (D : Table n n) (z : Chain n) (q : Fin n) (c : Chain n) :
    attach D z q ⬝ c = fun i => (D ⬝ c) i + z i * c q := by
  funext i
  have h : ∀ j, attach D z q i j * c j = D i j * c j + if j = q then z i * c j else 0 := fun j => by
    unfold attach cell; split <;> simp [Int.add_mul]
  simp only [app, sum_congr h, sum_add, sum_single q (fun j => z i * c j)]

/-- Attaching keeps the rule, under the three conditions of the text. -/
theorem attach_keeps_rule {n : Nat} {D : Table n n} {z : Chain n} {q : Fin n}
    (world : Rule D)                    -- D is a world
    (unused : ∀ j, D q j = 0)           -- no cell has q in its boundary yet
    (cycle : D ⬝ z = fun _ => 0)        -- z has no boundary
    (apart : z q = 0) :                 -- z does not contain q
    Rule (attach D z q) := by
  rw [← boundary_of_boundary] at world ⊢
  intro c
  rw [app_attach, app_attach, app_add, app_scale]
  funext i
  show (D ⬝ (D ⬝ c)) i + (D ⬝ z) i * c q + z i * ((D ⬝ c) q + z q * c q) = 0
  rw [congrFun (world c) i]
  rw [congrFun cycle i]
  rw [app_empty_row unused c]
  rw [apart]
  simp

/-- And a chain that is not a cycle cannot be attached: the rule would fail at the new cell. -/
theorem attach_needs_cycle {n : Nat} {D : Table n n} {z : Chain n} {q : Fin n}
    (empty : ∀ i, D i q = 0) (apart : z q = 0) (rule : Rule (attach D z q)) :
    D ⬝ z = fun _ => 0 := by
  have h := (boundary_of_boundary _).2 rule (cell q)
  have col : D ⬝ cell q = fun _ => 0 := by rw [app_cell]; exact funext empty
  have one : (attach D z q ⬝ cell q) = z := by rw [app_attach, col]; funext i; simp [cell]
  rw [one, app_attach] at h
  funext i
  have := congrFun h i
  simpa [apart] using this

/-! ## Maps and homotopies (Chapters 4 and 6) -/

/-- A map of worlds: it does not matter whether the boundary is taken before or after. -/
def Map {m n : Nat} (E : Table m m) (Φ : Table m n) (D : Table n n) : Prop := ∀ c, E ⬝ (Φ ⬝ c) = Φ ⬝ (D ⬝ c)

/-- A map sends cycles to cycles. -/
theorem map_cycle {m n : Nat} {E : Table m m} {Φ : Table m n} {D : Table n n} (h : Map E Φ D)
    {z : Chain n} (hz : D ⬝ z = fun _ => 0) : E ⬝ (Φ ⬝ z) = fun _ => 0 := by
  rw [h, hz]; funext i; simp only [app, Int.mul_zero, sum_zero]

/-- A map sends boundaries to boundaries. -/
theorem map_boundary {m n : Nat} {E : Table m m} {Φ : Table m n} {D : Table n n} (h : Map E Φ D) (y : Chain n) :
    ∃ x, Φ ⬝ (D ⬝ y) = E ⬝ x := ⟨Φ ⬝ y, (h y).symm⟩

/-- Homotopic maps send a cycle to homologous cycles: their difference is the boundary of `H ⬝ z`. -/
theorem homotopic_maps_agree {m n : Nat} {E : Table m m} {D : Table n n} {Φ Ψ H : Table m n}
    (homotopy : ∀ c i, (E ⬝ (H ⬝ c)) i + (H ⬝ (D ⬝ c)) i = (Φ ⬝ c) i - (Ψ ⬝ c) i)
    {z : Chain n} (hz : D ⬝ z = fun _ => 0) : ∀ i, (Φ ⬝ z) i - (Ψ ⬝ z) i = (E ⬝ (H ⬝ z)) i := by
  intro i
  have zero : (H ⬝ (D ⬝ z)) i = 0 := by rw [hz]; simp only [app, Int.mul_zero, sum_zero]
  rw [← homotopy z i]
  rw [zero]
  rw [Int.add_zero]

/-! ## The cone of a map, the cone, and the cylinder (Chapters 4 and 6)
A chain of the cone of a map has two parts: a chain `b` of the target world, and a chain `a` of the first. -/

/-- The boundary in the cone of a map: `(b, a)` goes to `(E b + Φ a, - D a)`. -/
def coneOf {m n : Nat} (E : Table m m) (Φ : Table m n) (D : Table n n) (c : Chain m × Chain n) : Chain m × Chain n :=
  (fun i => (E ⬝ c.1) i + (Φ ⬝ c.2) i, fun j => - (D ⬝ c.2) j)

/-- The cone of a map is a world. -/
theorem coneOf_rule {m n : Nat} {E : Table m m} {Φ : Table m n} {D : Table n n} (hE : Rule E) (hD : Rule D)
    (h : Map E Φ D) (c : Chain m × Chain n) : coneOf E Φ D (coneOf E Φ D c) = (fun _ => 0, fun _ => 0) := by
  have e := (boundary_of_boundary E).2 hE c.1
  have d := (boundary_of_boundary D).2 hD c.2
  simp only [coneOf, app_add, app_neg, e, d, h c.2]
  congr 1
  · funext i; omega

/-- The other way too: if the square is zero, `Φ` is a map. -/
theorem map_of_coneOf {m n : Nat} {E : Table m m} {Φ : Table m n} {D : Table n n}
    (h : ∀ c, coneOf E Φ D (coneOf E Φ D c) = (fun _ => 0, fun _ => 0)) : Map E Φ D := by
  intro a
  have := congrArg Prod.fst (h (fun _ => 0, a))
  funext i
  have := congrFun this i
  have z : E ⬝ (fun _ => 0) = fun _ => 0 := by funext i; simp only [app, Int.mul_zero, sum_zero]
  simp only [coneOf, app_add, app_neg, z] at this
  omega

/-- The boundary in the cone of a world: `κ c` has boundary `c - κ (∂ c)`.
The first part of a chain is made of old cells, and the second of the new cells `κ c`. -/
def cone {n : Nat} (D : Table n n) (c : Chain n × Chain n) : Chain n × Chain n :=
  (fun i => (D ⬝ c.1) i + c.2 i, fun i => - (D ⬝ c.2) i)

/-- `κ` sends each old cell to its cone, and each new cell to zero. -/
def κ {n : Nat} (c : Chain n × Chain n) : Chain n × Chain n := (fun _ => 0, c.1)

/-- The cone is a world. -/
theorem cone_rule {n : Nat} {D : Table n n} (h : Rule D) (c : Chain n × Chain n) :
    cone D (cone D c) = (fun _ => 0, fun _ => 0) := by
  have e := (boundary_of_boundary D).2 h
  simp only [cone, app_add, app_neg, e]
  congr 1
  · funext i; omega

/-- Poincaré's lemma on a world: `∂κ + κ∂ = 1` on the cone. -/
theorem cone_identity {n : Nat} (D : Table n n) (c : Chain n × Chain n) :
    (∀ i, (cone D (κ c)).1 i + (κ (cone D c)).1 i = c.1 i) ∧ (∀ i, (cone D (κ c)).2 i + (κ (cone D c)).2 i = c.2 i) := by
  have z : D ⬝ (fun _ => 0) = fun _ => 0 := by funext i; simp only [app, Int.mul_zero, sum_zero]
  constructor
  · intro i; simp only [cone, κ, z]; omega
  · intro i; simp only [cone, κ]; omega

/-- So a cone has no holes: every cycle is the boundary of its own cone. -/
theorem cone_has_no_holes {n : Nat} (D : Table n n) (c : Chain n × Chain n)
    (cycle : cone D c = (fun _ => 0, fun _ => 0)) : cone D (κ c) = c := by
  have h := cone_identity D c
  rw [cycle] at h
  apply Prod.ext
  · funext i; have := h.1 i; simpa [κ] using this
  · funext i; have := h.2 i; simpa [κ] using this

/-- The cylinder is a world.  `W` holds the cells of both ends, `ι` puts the first end in it, and `Φ` its image.
Each cell `c` gets a new cell `H c` with boundary `Φ c - ι c - H (∂ c)`.  `D` is the first end without `∅`, which the
ends share, so all that is asked is that the two ends change in the same way when a boundary is taken. -/
theorem cylinder_rule {m n : Nat} {W : Table m m} {ι Φ : Table m n} {D : Table n n} (hW : Rule W) (hD : Rule D)
    (ends : ∀ c i, (W ⬝ (Φ ⬝ c)) i - (W ⬝ (ι ⬝ c)) i = (Φ ⬝ (D ⬝ c)) i - (ι ⬝ (D ⬝ c)) i) (c : Chain m × Chain n) :
    coneOf W (fun i j => Φ i j + - ι i j) D (coneOf W (fun i j => Φ i j + - ι i j) D c) = (fun _ => 0, fun _ => 0) := by
  refine coneOf_rule hW hD (fun c => ?_) c
  have split : ∀ c, (fun i j => Φ i j + - ι i j : Table m n) ⬝ c = fun i => (Φ ⬝ c) i + - (ι ⬝ c) i := fun c => by
    funext i; simp only [app, Int.add_mul, Int.neg_mul, sum_add, sum_neg]
  rw [split, split, app_add, app_neg]
  funext i
  have := ends c i
  show (W ⬝ (Φ ⬝ c)) i + - (W ⬝ (ι ⬝ c)) i = (Φ ⬝ (D ⬝ c)) i + - (ι ⬝ (D ⬝ c)) i
  omega

/-! ## Associativity, which is the Bianchi identity (Chapter 14) -/

theorem mul_assoc {m k l n : Nat} (A : Table m k) (B : Table k l) (C : Table l n) : A ⬝⬝ B ⬝⬝ C = A ⬝⬝ (B ⬝⬝ C) := by
  funext i j
  exact (congrFun (app_app A B (fun t => C t j)) i).symm

theorem bianchi {n : Nat} (M : Table n n) : M ⬝⬝ (M ⬝⬝ M) = M ⬝⬝ M ⬝⬝ M := (mul_assoc M M M).symm

/-! ## Small worlds, written out -/

/-- A table from its rows. -/
def rows {m n : Nat} (r : List (List Int)) : Table m n := fun i j => (r.getD i []).getD j 0

instance {n : Nat} (D : Table n n) : Decidable (Rule D) := inferInstanceAs (Decidable (∀ _ _, _ = _))

/-- The filled triangle.  Cells: ∅, v₀, v₁, v₂, e₀₁, e₁₂, e₀₂, f₀₁₂. -/
def triangle : Table 8 8 := rows
  [[0, 1, 1, 1,  0,  0,  0,  0],
   [0, 0, 0, 0, -1,  0, -1,  0],
   [0, 0, 0, 0,  1, -1,  0,  0],
   [0, 0, 0, 0,  0,  1,  1,  0],
   [0, 0, 0, 0,  0,  0,  0,  1],
   [0, 0, 0, 0,  0,  0,  0,  1],
   [0, 0, 0, 0,  0,  0,  0, -1],
   [0, 0, 0, 0,  0,  0,  0,  0]]

example : Rule triangle := by decide

/-- It is built from the zero table by attaching the boundary of each cell in turn. -/
def column {n : Nat} (r : List Int) : Chain n := fun i => r.getD i 0

example : ∀ i j,
    attach (attach (attach (attach (attach (attach (attach (fun _ _ => 0)
      (column [1]) 1) (column [1]) 2) (column [1]) 3)                    -- three vertices, each on ∅
      (column [0, -1, 1]) 4) (column [0, 0, -1, 1]) 5)                   -- e₀₁ and e₁₂
      (column [0, -1, 0, 1]) 6) (column [0, 0, 0, 0, 1, 1, -1]) 7        -- e₀₂, and the face
    i j = triangle i j := by decide

/-- The same table with one sign wrong is refused. -/
def broken : Table 8 8 := attach triangle (fun i => if i = 6 then 2 else 0) 7

example : ¬ Rule broken := by decide

/-- Two separate edges, e₀₁ and e₂₃.  Cells: ∅, v₀, v₁, v₂, v₃, e₀₁, e₂₃. -/
def twoEdges : Table 7 7 := rows
  [[0, 1, 1, 1, 1,  0,  0],
   [0, 0, 0, 0, 0, -1,  0],
   [0, 0, 0, 0, 0,  1,  0],
   [0, 0, 0, 0, 0,  0, -1],
   [0, 0, 0, 0, 0,  0,  1],
   [0, 0, 0, 0, 0,  0,  0],
   [0, 0, 0, 0, 0,  0,  0]]

/-- The square of Chapter 6: the cylinder that carries e₀₁ to e₂₃.  Its new cells are H v₀, H v₁, and H e₀₁. -/
def square : Table 10 10 := rows
  [[0, 1, 1, 1, 1,  0,  0,  0,  0,  0],
   [0, 0, 0, 0, 0, -1,  0, -1,  0,  0],
   [0, 0, 0, 0, 0,  1,  0,  0, -1,  0],
   [0, 0, 0, 0, 0,  0, -1,  1,  0,  0],
   [0, 0, 0, 0, 0,  0,  1,  0,  1,  0],
   [0, 0, 0, 0, 0,  0,  0,  0,  0, -1],
   [0, 0, 0, 0, 0,  0,  0,  0,  0,  1],
   [0, 0, 0, 0, 0,  0,  0,  0,  0,  1],
   [0, 0, 0, 0, 0,  0,  0,  0,  0, -1],
   [0, 0, 0, 0, 0,  0,  0,  0,  0,  0]]

example : Rule twoEdges ∧ Rule square := by decide

/-- The hollow triangle.  Cells: ∅, v₀, v₁, v₂, e₀₁, e₁₂, e₀₂. -/
def hollow : Table 7 7 := fun i j => triangle (i.castLE (by decide)) (j.castLE (by decide))

/-- Its loop, e₀₁ + e₁₂ - e₀₂. -/
def loop : Chain 7 := fun i => if i = 4 ∨ i = 5 then 1 else if i = 6 then -1 else 0

/-- The loop is a cycle, and no chain at all has it as its boundary: a hole. -/
theorem loop_is_a_hole : hollow ⬝ loop = (fun _ => 0) ∧ ∀ y, hollow ⬝ y ≠ loop := by
  constructor
  · funext i; revert i; decide
  · intro y h
    have row : (hollow ⬝ y) 4 = 0 := app_empty_row (by decide) y      -- no cell has e₀₁ in its boundary
    have here : (hollow ⬝ y) 4 = 1 := congrFun h 4                    -- but the loop has e₀₁ once
    omega

/-- A face wrapped twice around a circle.  Cells: ∅, v₀, v₁, e₀₁, e₁₀, f. -/
def twice : Table 6 6 := rows
  [[0, 1, 1,  0,  0, 0],
   [0, 0, 0, -1,  1, 0],
   [0, 0, 0,  1, -1, 0],
   [0, 0, 0,  0,  0, 2],
   [0, 0, 0,  0,  0, 2],
   [0, 0, 0,  0,  0, 0]]

/-- The circle, e₀₁ + e₁₀. -/
def circle : Chain 6 := fun i => if i = 3 ∨ i = 4 then 1 else 0

/-- Torsion: the circle is a cycle and not a boundary, but twice the circle is a boundary. -/
theorem circle_is_torsion : twice ⬝ circle = (fun _ => 0) ∧ (∀ y, twice ⬝ y ≠ circle) ∧
    twice ⬝ cell 5 = fun i => 2 * circle i := by
  refine ⟨?_, ?_, ?_⟩
  · funext i; revert i; decide
  · intro y h
    have row : ∀ j, twice 3 j * y j = if j = 5 then 2 * y j else 0 := fun j => by      -- only f has e₀₁, twice
      rw [show twice 3 j = if j = 5 then 2 else 0 by revert j; decide]; split <;> simp
    have here : (twice ⬝ y) 3 = 1 := congrFun h 3                    -- but the circle has e₀₁ once
    simp only [app, sum_congr row, sum_single 5 (fun j => 2 * y j)] at here
    omega                                                            -- and 2 times a whole number is not 1
  · funext i; revert i; decide

end Shapes

#print axioms Shapes.boundary_of_boundary
#print axioms Shapes.stokes
#print axioms Shapes.voltage_law
#print axioms Shapes.attach_keeps_rule
#print axioms Shapes.attach_needs_cycle
#print axioms Shapes.homotopic_maps_agree
#print axioms Shapes.coneOf_rule
#print axioms Shapes.map_of_coneOf
#print axioms Shapes.cone_identity
#print axioms Shapes.cone_has_no_holes
#print axioms Shapes.cylinder_rule
#print axioms Shapes.bianchi
#print axioms Shapes.loop_is_a_hole
#print axioms Shapes.circle_is_torsion
