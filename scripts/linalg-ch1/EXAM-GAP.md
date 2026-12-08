# LINALG1 vs. the attached first-year final — gap report (2026-12-07)

Internal note (not published). The reference is a 3-hour, 100-mark first-year final the owner supplied.
Nothing from it is copied into the course; it only sets the level.

## What the exam looks like

11 questions, 4–17 marks each (average about 9). Every question is **multi-part and linked**: part (b) reuses
part (a)'s result, the last part interprets it. It is **computational, not proof-based**: no proofs, no abstract
vector spaces (polynomials, matrices as vectors), no complex eigenvalues, no QR, no quadratic forms. The
difficulty comes from size, parameters and length.

| # | Marks | Topic | What makes it hard |
|---|---|---|---|
| 1 | 9 | 3×5 system by Gauss–Jordan, vector form; homogeneous solution read off; its dimension | 5 unknowns, 2–3 free variables, particular + null-space structure |
| 2 | 8 | linear map ℝ¹¹ → ℝ⁸ with dim Null = 3: size of A, dim Row, dim Col, dim Null(Aᵀ) | four fundamental subspaces, rank–nullity both ways |
| 3 | 10 | angle between vectors in ℝ⁴; parameter a in ℝ⁵ so the angle is π/3 | parameter in the dot product **and** in both norms → quadratic |
| 4 | 8 | subspace "(a − b + c, b + c, 2a − b + 3c)": spanning set, basis, dimension | spanning set is dependent, must be reduced |
| 5 | 12 | 3×3 inverse by [A\|I], then the full cofactor matrix, then A⁻¹ = adj A / det A | two complete methods on one matrix |
| 6 | 4 | chain of row operations A → B → C → D (scale, swap, replace): det of each | run the det rules backwards |
| 7 | 7 | 3×3 eigenvectors given the eigenvalues; diagonalise (P, D) | three full null-space computations |
| 8 | 8 | orthonormal basis (Gram–Schmidt) of a 3-vector span in ℝ⁴ | fractions, normalising, 3 vectors |
| 9 | 4 | eigenvectors given: orthogonally diagonalise A = QDQᵀ; [A]_B in the eigenbasis | normalising, connecting to the B-matrix |
| 10 | 17 | Markov word problem: transition matrix from percentages, diagonalise, populations after 4 years, lim Mⁿ, long-run numbers | real data (160 000 / 80 000), full chain |
| 11 | 13 | least-squares line through 5 data points (decimals); interpret (x-intercept); **write the MATLAB code** | 5×2 normal equations with decimals; code |

## Where LINALG1 stands (live DB audit)

Every chapter has 7 topics × (lesson with a 2+3 Hard level, worksheet with Level 1–3, 20 easy + 20 medium + 20 hard
bank, 2 long-answer, 12-question assignment). Coverage of the exam's **topics** is complete except MATLAB.
The shortfall is **level**:

- **Hard bank** — mostly one-step: T/F and MC facts, 2×2 matrices, "find entry (i,j)". Hard items with a 3×3 or
  larger matrix per chapter: ch.2 18/140, ch.3 20, ch.5 5, ch.6 41, ch.7 23, ch.8 40, ch.9 17 (ch.1 and ch.4 use
  vectors only). Almost none chain two computations.
- **Long answer** — 14 per chapter at 4–5 marks, mostly 2×2. The exam's questions are 8–17 marks.
- **Lesson Hard level** — the 2 worked challenges are fair, but the 3 checked hard questions are often one-liners
  (e.g. "a_k = 2^{k+1} − 1, find a_5").
- **Worksheet Level 3** — 5 short items (one line, one answer), several are mini-proofs; none at exam length.
- **Assignment Hard Level (Q11–12)** — mostly short proofs; no long linked computations.
- **Proofs** — the course has more proof work than the exam asks for. Keep it; it is not the gap.

## Chapter by chapter

| Ch. | Exam Qs | Gap |
|---|---|---|
| 1 Vectors in ℝⁿ | Q3 | Hard angle work stays in ℝ²/ℝ³ with numbers; missing: angles in ℝ⁴/ℝ⁵, a **parameter appearing in the norms** (quadratic), "find all a" with extraneous roots to reject. |
| 2 Systems | Q1 | Only 5 hard items have ≥ 5 columns. Missing: 3×5 / 4×6 systems in **vector form** x = p + s u + t w, then "state the homogeneous solution without more elimination" and its dimension; parameter-dependent consistency (no/one/infinitely many) on 3×3. |
| 3 Matrix algebra | (support) | Fine for the exam; add 3×3 product/transpose chains to the hard tier only. |
| 4 Span/independence | Q4, Q8 | Hard tier is 2–3 vectors in ℝ³. Missing: 4–5 vectors in ℝ⁴, pruning a dependent set to a basis with the pivot columns, dependence relations. |
| 5 Subspaces & dimension | Q2, Q4 | **dim Null(Aᵀ)** is not taught in 5.7 (only in 9.1); no "f: ℝⁿ → ℝᵐ, dim Null given, find the size of A and all four dimensions" items; "vectors of the form (…)" appears only as a 2-parameter, independent example — missing the 3-parameter **dependent** case that must be reduced. |
| 6 Inverses & dets | Q5, Q6 | Strongest chapter (41 hard 3×3). Missing: one matrix done **both ways** (Gauss–Jordan and full cofactor matrix → adjugate) as a long answer; **backwards det chains** through scale/swap/replace. |
| 7 Transformations | Q2, Q9b | Missing: "f: ℝ¹¹ → ℝ⁸" size/dimension items; [A]_B when B is an **eigenbasis** (= D). |
| 8 Eigen | Q7, Q9, Q10 (28 marks) | Hard practice and long answers mostly 2×2. Missing: full 3×3 eigenvector computation from given eigenvalues + P, D, check AP = PD; orthogonal diagonalisation **from given eigenvectors** (normalise, Q, D, rebuild A); **Markov word problem with real populations** (percentages → M, diagonalise, Mⁿx₀ at year n, lim Mⁿ, long-run numbers). |
| 9 Orthogonality & LSQ | Q8, Q11 | Gram–Schmidt hard items use 2 vectors; missing 3 vectors in ℝ⁴ with normalising. Least squares: missing 5+ points with decimal data and interpretation (zero, prediction). **MATLAB/Octave is absent from the whole course** — add a "computing it" box (A\b, rref, inv, eig, normal equations) and code-reading questions. |

## Upgrade recipe (per topic)

1. Lesson Hard level: both worked challenges at exam size (3×3+, linked parts, check step); 3 hard practice questions
   that each need a chained computation (no one-liners).
2. Worksheet Level 3: 5 multi-part exam-length problems (a)–(c), with full matrix-form solutions in the key.
3. Hard bank: replace the one-step T/F/MC items with computed chained items (keep about 4 conceptual items for variety).
4. Long answer: add one exam-length question (8–12 marks, 3–4 linked parts) per topic.
5. Assignment Hard Level Q11–12: exam-length linked computations.
6. All new numbers are original and appear in only one place (lesson / worksheet / bank / long answer / assignment).

Sample chapter: 8 (largest exam weight). Then 9, 2, 5, 6, 1, 4, 7, 3 if approved.

## Chapter 8 sample — done and loaded 2026-12-08

| Piece | Before | After |
|---|---|---|
| Lesson Hard level (7 lessons) | 2×2 worked challenges; checked questions like "a_k = 2^{k+1} − 1, find a_5" | 3×3 worked challenges with linked parts (8.4: eigenvectors from given eigenvalues → P, D → AP = PD → det/tr; 8.5: transit Markov with 400 000 people → M, diagonalise, x₃ = (110 240, 289 760), lim Mᵏ; 8.7: orthogonal diagonalisation from given eigenvectors, [A]_B, max of xᵀAx); 3 chained checked questions each (e.g. renters after 2 years = 42 500; first year below 40 100 = 7) |
| Worksheet Level 3 (8.1–8.5, 8.7) | 5 one-line items, mostly short proofs | 3 exam-length (a)–(d) problems per topic (2 in 8.7) + 2 proofs kept; new **"Level 3 — Full Solutions"** section with every row reduction in matrix form |
| Hard bank | 40/140 items with a 3×3 matrix; many one-line T/F/MC facts | 40 one-liners replaced: 58/140 now 3×3, Markov counts, A^k x via eigenvectors, building A = PDP⁻¹, spectral sums |
| Long answer | 14 questions, 4–5 marks, mostly 2×2 | +7 exam-length (9–17 marks): 3×3 eigenspaces, cofactor char. poly, defective case, full diagonalisation, 17-mark bike-share Markov, 3×3 complex block form, 11-mark orthogonal diagonalisation |
| Assignment Hard Level | Q11–12 both proofs | Q12 now an exam-length computation (8.6 unchanged) |

8.6 (complex eigenvalues) is not on the exam: only its hard practice and bank one-liners were upgraded, plus one long answer.
Pipeline: `scripts/linalg-ch8/xk.mjs` (exact eigen-work helpers + bank generators), `hard8.mjs`, `ws/l3_8.mjs`, `bank/x8.mjs`,
`written8x.mjs`, `asg/x8a.mjs`; `ws/build.mjs` prints full solutions for problems with `sol`.

## Chapter 9 — done and loaded 2026-12-08

| Piece | Before | After |
|---|---|---|
| Lesson Hard level (7 lessons) | checked questions like "Gram–Schmidt on (1,0,1),(1,1,1): 2nd entry of w₂"; 9.5 worked challenge on a plane in ℝ³; 9.7 a 4-point parabola | 3 chained checked questions each (dim Nul Aᵀ for ℝ⁹ → ℝ⁶, Householder entries, projection after Gram–Schmidt, QR r₂₂, MATLAB line choice); 9.5 challenge = 3-vector Gram–Schmidt in ℝ⁴ with normalising; 9.7 challenge = 5-point decimal price/sales fit, zero-sales interpretation and MATLAB code; new **"Computing it: MATLAB / Octave"** section in 9.7 (code + command table: rref, inv, det, eig, null, orth, qr, A\b, norm, dot) |
| Worksheet Level 3 (9.1, 9.3–9.5, 9.7) | 5 one-line items, mostly short proofs | 3 exam-length (a)–(d) problems + 2 proofs kept, with full solutions: four subspaces of a 3×5, f: ℝ⁷ → ℝ⁵ dimensions, W⊥ in ℝ⁴; projections in ℝ⁴ (incl. GS first, hyperplane via W⊥); P = A(AᵀA)⁻¹Aᵀ, 4×3 normal equations, plane projection two ways; 3- and 4-vector GS (dependent input), orthonormal basis of Nul A; 5-point boiling-point fit + MATLAB, parabola fit with SSE, plane fit z = a + bx + cy |
| Hard bank | 34 one-line facts/T-F/MC across 7 topics | 33 replaced by computed chained items (big-map dimensions, Householder/UUᵀ entries, GS → projection distance, hyperplane projection, normal-equation errors, 3-vector GS in ℝ⁴, QR of 4×3, decimal line slope/x-intercept, 2 MATLAB MCs); each topic keeps 2–3 conceptual items for variety |
| Long answer | 14 questions, 4–5 marks | +5 exam-length (8–13 marks): four subspaces + ℝ¹² → ℝ⁷; projection + W⊥ basis; 5×3 normal equations with Aᵀe = 0; 3-vector GS in ℝ⁴; 13-mark drug-concentration line fit with interpretation and MATLAB |
| Assignment Hard Level | Q11–12 both proofs | Q12 now an exam-length computation in 9.1, 9.3, 9.4, 9.5, 9.7 (9.2, 9.6 unchanged) |

9.2 and 9.6 (orthogonal matrices, QR) are not on the exam: only their hard practice and bank items were upgraded.
Pipeline: `scripts/linalg-ch9/xk9.mjs` (exact GS / projection / normal-equation / line-fit steps + MATLAB lines + bank
generators), `hard9.mjs`, `ws/l3_9.mjs`, `bank/x9.mjs`, `written9x.mjs`, `asg/x9a.mjs`; `ws/build.mjs` prints `sol`.
MATLAB now appears only in ch.9 (9.7); other chapters could get a short "computing it" box later.

## Chapter 2 — done and loaded 2026-12-08

| Piece | Before | After |
|---|---|---|
| Lesson Hard level (7 lessons) | fair worked challenges (4×4, parameters); checked questions like "how many columns for 4 equations in 6 unknowns" | 3 chained checked questions each (line through two solutions, 3-ticket-type model, undoing row operations, 4×4 solve, RREF of a 3×5, parameter → no solution → solve, nontrivial-solution k, parabola value, alloy mix); 2.4 challenge = 3×5 Gauss–Jordan in vector form + homogeneous solution read off + dimension + product check; 2.6 challenge = 4×6 system, p + x_h, dimension 3, product checks |
| Worksheet Level 3 (2.3–2.6) | 5 items each; some short questions (RREF patterns, op counts, rounding) | 2 replaced per topic by exam-length (a)–(d) problems: 3×6 RREF + vector form; two-parameter 3×4; 3×5 and 4×5 Gauss–Jordan; (a,b) case analysis; rank condition with h; 4×6 structure; general-solution reasoning. The "Level 3 — Full Solutions" section now prints for every chapter-2 worksheet (the existing Level 3 problems already had worked solutions that were never printed) |
| Hard bank | 4×4 solves and parameter MCs already decent; some one-liners | 26 replaced: vector-form entries of 3×5, 4×5, 4×6 systems, h for consistency of a 4×4, (a,b) for infinitely many, rank/zero-row counts, nontrivial-solution k, 3-unknown models, reverse row operations |
| Long answer | 14, 4–5 marks | +4 exam-length (9–10 marks): 3×5 Gauss–Jordan (exam Q1 style), (a,b) case analysis with ranks, 4×6 structure with products, 5-flow traffic network with capacity limit |
| Assignment Hard Level | Q12 in 2.4, 2.5, 2.7 already exam-level | Q12 in 2.3 and 2.6 now long computations (3×5 vector form; 4×5 structure) |

Pipeline: `scripts/linalg-ch2/xk2.mjs` (vecForm: Gauss–Jordan steps → vector form → homogeneous read-off → product check; vecQ bank generator; mix(E, R) for designing data), `hard2.mjs`, `ws/l3_2.mjs`, `bank/x2.mjs`, `written2x.mjs`, `asg/x2a.mjs`. Builders (ch.2, 8, 9) now print full solutions only for Level 3 problems and let long answers wrap.

## Chapter 5 — done and loaded 2026-12-08

| Piece | Before | After |
|---|---|---|
| Lesson 5.7 notes | rank–nullity for A only; dim Null(Aᵀ) never taught (only met in 9.1) | new section "The fourth subspace: Null Aᵀ": definition, four-subspaces theorem (dimensions r, r, n − r, m − r; Null A ⊥ Row A, Null Aᵀ ⊥ Col A), diagram, how to find it (reduce Aᵀ), and reading sizes from f: ℝⁿ → ℝᵐ |
| Lesson Hard level (7 lessons) | worked challenges mostly proofs (kept); checked questions one-step ("A is 6×9 with rank 4, find nullity", "how many vectors in a basis of a plane") | 3 chained checked questions each (parameter subspace test, 4-D span membership with h, consistency entry, dependent 3-parameter "form" sets, pivot-column extension, coordinates in a 4-D basis, k for a dimension drop, orthogonal coordinates without solving, Row/Col/Null membership, f: ℝ¹¹ → ℝ⁸ → dim Null Aᵀ). 5.3 challenge 2 = "vectors of the form (a−b−c, b+2c, 2a−b, a+c)" reduced to a basis with the relation read off; 5.7 challenge 1 = all four subspaces of a 4×5 matrix, Aᵀ reduced, product checks |
| Worksheet Level 3 (5.2, 5.3, 5.4, 5.6, 5.7) | proofs (kept) plus short items (one h, one extension in ℝ³, list subspaces of ℝ², 2×2 examples) | 2 replaced per topic by exam-length (a)–(c) problems: consistency conditions for a 4×3 as a subspace; solution space of a 3×5; dependent 3-parameter set + membership; prune 5 vectors in ℝ⁴ and extend; k-parameter basis test in ℝ⁴; U = W by dimension; Col/Row/Null membership; h + p + Null; four subspaces of a 3×5 with Aᵀ; f: ℝ⁷ → ℝ⁵ dimension reasoning. Level 3 full solutions now print for all 7 chapter-5 worksheets |
| Hard bank | many one-line T/F | 29 replaced (4 per topic, 5 in 5.7): parameter subspace tests, consistency entries, "form" sets, pivot-column relations, dim with k, dim(U ∩ W) bound, 4-D orthogonal coordinates, membership in Col/Row/Null of a rank-2 4×4, dim Null Aᵀ from f: ℝⁿ → ℝᵐ, Null Aᵀ ⊥ Col A |
| Long answer | 14, 4–5 marks | +4 exam-length (9–10 marks): dependent "form" set → basis, membership, extension (exam Q4 style); k-dimension + U = W by dimension; Col/Row/Null with the consistency plane; four subspaces of a 4×5 with an inconsistent b justified by Null Aᵀ |
| Assignment Hard Level | Q12 short (find a matrix, one parameter, orthonormal basis of a plane) | Q12 in 5.3–5.7 now long computations (form set; k-dimension of a solution space; orthogonal basis of ℝ⁴ + coordinates; Col condition; f: ℝ⁶ → ℝ⁴ four subspaces) |

Pipeline: `scripts/linalg-ch5/xk5.mjs` (info: RREF, pivots, null basis with self-check; red; coords with check), `hard5.mjs`, `ws/l3_5.mjs`, `bank/x5.mjs`, `written5x.mjs`, `asg/x5a.mjs`.

## Chapter 6 — done and loaded 2026-12-08

| Piece | Before | After |
|---|---|---|
| Lesson Hard level (7 lessons) | good worked challenges (kept); checked questions often one step (det of a diagonal matrix, "is a product of elementary matrices elementary?") | 3 chained checked questions each (AX + B = 2X, (2Aᵀ)⁻¹ and (AB)⁻¹ entries, 3 × 3 inverse by [A \| I], Aᵀx = b from A⁻¹, elementary-matrix products and their inverses, A recovered from its reduction, 4 × 4 determinant by the best column, cofactors, backwards det chains, det(2A⁻¹B²Aᵀ), adjugate entries, Cramer, volume). 6.6 challenge 2 = determinant chain run backwards with A recovered and checked; 6.7 challenge 1 = one 3 × 3 inverted both ways (Gauss–Jordan and the full cofactor matrix → adjugate) |
| Worksheet Level 3 (6.1, 6.2, 6.3, 6.5, 6.6, 6.7) | mostly short proofs (kept 3 per sheet) | 2 replaced per sheet by exam-length (a)–(c) problems: AXA⁻¹ = B; 2 × 2 inverse with a parameter; [A \| I] then two systems; parameter 3 × 3 + Aᵀy = b; elementary factorisation of A and A⁻¹; recover A from PA = B; 4 × 4 with k + cofactor entry of A⁻¹; det as a polynomial + null vectors; backwards chain + recovery; det rules on a 4 × 4; inverse both ways; Cramer with a parameter. Level 3 full solutions now print for all 7 |
| Hard bank | already the strongest chapter | 21 replaced (3 per topic, weakest T/F and 2 × 2 items): matrix equations, 4 × 4 inverse entry, elementary chains, backwards det chains, 4 × 4 dets, adjugate entries |
| Long answer | 14 | +4 exam-length (9–10 marks): inverse both ways + Cramer check (exam Q5/Q6 style); det chain backwards with A recovered; 4 × 4 determinant with a parameter + null vector; matrix equation (A − 2I)X = B by Gauss–Jordan |
| Assignment Hard Level | Q12s were proofs | Q12 in 6.2, 6.3, 6.6, 6.7 now long computations (6.1, 6.4, 6.5 kept) |

Pipeline: `scripts/linalg-ch6/xk6.mjs` (gjInv, cofactors, adjInv with GJ cross-check, expand, D), `hard6.mjs`, `ws/l3_6.mjs`, `bank/x6.mjs`, `written6x.mjs`, `asg/x6a.mjs`.

## Chapter 1 — done and loaded 2026-12-08

| Piece | Before | After |
|---|---|---|
| Lesson Hard level (7 lessons) | angle work stayed in ℝ²/ℝ³; checked questions mostly one step | 3 chained checked questions each, all new data: "find all c" with a quadratic in a span condition, ℝ⁴ centroid, ℝ⁴ line intersection, plane membership with k², ℝ⁵ section point, distance with a parameter, equidistant point in ℝ⁴, ℝ⁵ angle (118.7°), 60° condition with the extraneous root rejected, ‖u + tv‖ quadratic, area/volume with |·| (four k), cross-product distance, plane ⊥ a line of intersection, angle between planes (k = ±1), line in a hyperplane of ℝ⁴, projection with sign, point at a distance, ℝ⁴ point-to-line distance. 1.3 challenge 2 = points of an ℝ⁴ line at a given distance + closest point; 1.4 challenge 2 = an ℝ⁵ angle condition whose second root is extraneous |
| Worksheet Level 3 (all 7) | proofs and word problems, no worked solutions | 2 replaced per sheet by exam-length (a)–(c) problems with full worked solutions (14 in all), figures on the ℝ³ ones; "Level 3 — Full Solutions" section added to the ch.1 builder by hand |
| Hard bank | many one-step items | 21 replaced (3 per topic, kept the conceptual T/F/MC): quadratic span condition, ℝ⁴ section point, 3-vector combination, ℝ⁴ line meeting with k, plane membership with k², parallel ℝ⁴ lines, distance with a parameter, norm = 2t − 3 (extraneous root), ℝ⁵ angle, 45° with two valid roots, orthogonality with a 120° angle (with figure), area/volume with k, skew-line distance, plane through O and a line of intersection, angle between planes, hyperplane meeting, distance sums, ℝ⁴ point-to-line distance, projection with sign |
| Long answer | 14 | +4 exam-length (9–10 marks): ℝ⁴ 120° condition with an extraneous root + projection + expansion check; ℝ⁴ line with distance, equidistance and closest point; tetrahedron with a parameter (coplanar, volume 1, face area, height checked by the plane); distance with a parameter + foot + reflection + point-to-line distance |
| Assignment Hard Level | 1.1, 1.5, 1.6 Q12s were routine | Q12 in 1.1, 1.5, 1.6 now multi-part exam-style (1.2, 1.3, 1.4, 1.7 kept) |

Pipeline: `scripts/linalg-ch1/hard1.mjs`, `ws/l3_1.mjs`, `bank/x1.mjs`, `written1x.mjs`, `asg/x1a.mjs` (all values checked by must() on load).

## Chapter 4 — done and loaded 2026-12-08

| Piece | Before | After |
|---|---|---|
| Lesson Hard level (7 lessons) | 2–3 vectors in ℝ³, one-step checks | 3 chained checked questions each, all new data, in ℝ⁴ with parameters: quadratic span conditions, spanning failing for two k, dependence with relations at each root, extending to a basis with pivot columns, pruning to a basis, coordinates and change of basis. 4.3 challenge 1 = a parameter in four vectors of ℝ⁴ (two roots, a relation for each); 4.5 challenge 1 = pruning five vectors of ℝ⁴ to a basis with both redundant vectors written out |
| Worksheet Level 3 (all 7) | proofs and ℝ³ exercises, no worked solutions | 2 replaced per sheet by exam-length (a)–(c) problems with full augmented-matrix solutions (14 in all), symbolic right-hand sides carried through the reduction, matrix figures; "Level 3 — Full Solutions" section added to the ch.4 builder |
| Hard bank | many one-step ℝ²/ℝ³ items | 21 replaced (3 per topic, kept the conceptual T/F/MC): parameter items (span, spanning, dependence, basis — two roots each), 4–5 vectors in ℝ⁴ through the row-reducing generators with full matrix feedback, dependence relations, pivot columns, redundancy, ℝ⁴ coordinates, change of basis; matrix figures added so every topic keeps ≥4 |
| Long answer | 14 | +4 exam-length (9–10 marks): prune five vectors of ℝ⁴ + membership + extension; dependence with k² (the span's equation found first); span collapsing to a plane for two k + its equation + a completing vector; two bases of ℝ³ with the change-of-basis matrix from [C \| B] |
| Assignment Hard Level | 4.1, 4.2 Q12s routine ℝ³; 4.6 a proof repeated from 4.4 | Q12 in 4.1, 4.2, 4.6 now multi-part ℝ⁴ parameter problems (4.3, 4.4, 4.5, 4.7 proofs kept) |

Pipeline: `scripts/linalg-ch4/hard4.mjs`, `ws/l3_4.mjs`, `bank/x4.mjs`, `written4x.mjs`, `asg/x4a.mjs`, helpers `xk4.mjs` (all values checked by must() on load).

## Chapter 7 — done and loaded 2026-12-08

| Piece | Before | After |
|---|---|---|
| Lesson Hard level (7 lessons) | 2×2 one-liners ("find the (2,2) entry") | 3 chained checked questions each, all new data: a 3×4 preimage in vector form, a range condition with a quadratic, the image of a line; a map on ℝ³ from three images, linearity with a rejected root; a standard matrix via [Xᵀ \| Yᵀ], a cross-product map's rank, projection onto a plane of ℝ³; a composite reflection's line, closest point by projection, area through a composite; det of S∘T through ℝ³, T⁻¹ by reduction, (S∘T)⁻¹; "T: ℝ⁹ → ℝ⁶" dimension count, onto with a parameter, T(x) = T(p) solutions; [T]_B from an eigenbasis, P⁻¹AP, coordinates in/out. 7.6 challenge 2 = a 3×5 map with kernel, range equation and all four dimensions; 7.7 challenge 2 = a 3×3 eigenbasis gives [T]_B = D, then [T(x)]_B and a rebuild |
| Worksheet Level 3 (all 7) | short proofs, no worked solutions | 2 replaced per sheet by exam-length (a)–(c) problems with full matrix-form solutions (14 in all): 3×4 range and preimages, none/one/infinitely many with k² in A, maps from three images, a reflection in a plane of ℝ³ (A² = I checked), two reflections composing to a 90° rotation, [A \| I] inverse, composites ℝ³ → ℝ² → ℝ³, a 4×6 kernel/range with all four dimensions, [T]_B by P⁻¹AP, an eigenbasis used for A⁶x; "Level 3 — Full Solutions" section added to the ch.7 builder |
| Hard bank | many one-step 2×2 items | 21 replaced (3 per topic, kept the conceptual T/F/MC/MS): quadratic range condition, 3×3 and 3×4 preimages, three-image maps, forced value from dependent inputs, projection/reflection with planes of ℝ³, mirror line from a point and its image, area through a composite, RP + P, det of S∘T, inverse through a composite, ℝ⁷ → ℝ⁴ dimension count, 4×5 kernel, onto test, eigenbasis [T]_B, T from eigen-data, ℝ³ coordinates |
| Long answer | 14 | +4 exam-length (9–10 marks): a 4×5 map (kernel, range equation, four dimensions, a preimage); a map rebuilt from three images that is singular (kernel, range); [A \| I], (S∘T)⁻¹ = A⁻¹B⁻¹ and a solve; a 3×3 eigenbasis with [T]_B, coordinates and A⁵x |
| Assignment Hard Level | 7.1, 7.3 routine 2×2; 7.6 a short proof | Q12 in 7.1, 7.3, 7.6 now multi-part (3×4 range with a parameter, ℝ³ → ℝ² from three images, f: ℝ⁸ → ℝ⁵ dimension counting); the other four proofs kept |

Pipeline: `scripts/linalg-ch7/hard7.mjs`, `ws/l3_7.mjs`, `bank/x7.mjs`, `written7x.mjs`, `asg/x7a.mjs`, helpers `xk7.mjs` (all values checked by must() on load). Two older worksheet overflows remain (7.2 notes theorem box, 7.7 worked example with PD⁴). Remaining: ch.3.

## Chapter 3 — done and loaded 2026-12-08 (all nine chapters now upgraded)

| Piece | Before | After |
|---|---|---|
| Lesson Hard level (7 lessons) | 2×2 entry look-ups | 3 chained checked questions each, all new data: matrix equations solved for X, combinations from four entry equations, (BᵀAᵀ) entries, symmetric parameters with a rejected root, D²AD, A(1,k,k²) with a rejected root, 3×4 systems in vector form, commuting with a parameter, AᵀA entries, A² = A. New second challenges: 3.6 "(AB)ᵀ = BᵀAᵀ on 3×3 matrices, AB ≠ BA, AᵀBᵀ = (BA)ᵀ"; 3.7 "powers of I + N with N³ = 0" (A¹⁰ by the binomial formula) |
| Worksheet Level 3 (all 7) | short proofs, no worked solutions | 2 replaced per sheet by exam-length (a)–(c) problems with full matrix-form solutions (14 in all): X, Y from two matrix equations; a combination with a quadratic condition; 3×3 S + K split with xᵀKx = 0; ABᵀ/BAᵀ/AᵀB chains; LU vs UL; matrices commuting with diag(1,2,3); columns from sums of images; dependent columns; none/one/infinitely many with k, h; a 3×4 system with its homogeneous part; 3×3 products both ways; the commutant of a 2×2 matrix as a homogeneous system; (2I + N)ⁿ; AᵀA vs AAᵀ |
| Hard bank | many one-step items | 21 replaced (3 per topic, kept the conceptual T/F/MC/MS): 2×3 matrix equations, combinations, BᵀAᵀ entries, symmetric parameters, sum of entries of S, triangular/diagonal products, tr(ABᵀ), maps from sums of images, consistency with a parameter, solution sets from two solutions, (AB − BA) entries, commuting with k, (I + N)⁶, Cayley–Hamilton A³ |
| Long answer | 14 | +4 exam-length (9–10 marks): two-parameter system classified and solved in vector form; 3×3 AB vs BA with traces and (A + B)²; a matrix rebuilt from three images with dependent columns (consistency condition); A² = 5A − 6I powers to A⁵ and (A − 2I)(A − 3I) = 0 |
| Assignment Hard Level | 3.2, 3.4, 3.6 routine | Q12 in 3.2, 3.4, 3.6 now multi-part (AᵀA/AAᵀ traces and X from X ± Xᵀ; a 3×3 matrix from three images via [Xᵀ \| Yᵀ]; k from AB/BA entries with full products) |

Pipeline: `scripts/linalg-ch3/hard3.mjs`, `ws/l3_3.mjs`, `bank/x3.mjs`, `written3x.mjs`, `asg/x3a.mjs`, helpers `xk3.mjs` (all values checked by must() on load). Worksheet build: no overflows over 5 pt. Data checked against every LINALG1 file for reuse. Nothing committed.
