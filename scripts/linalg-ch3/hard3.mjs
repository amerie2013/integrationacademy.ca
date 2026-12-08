// LINALG1 chapter 3 — exam-level Hard level for the lessons (2026-12 upgrade): 3 chained hard practice questions per
// lesson with 3×3 product / transpose chains, matrix equations solved entry-free, parameters with a rejected root,
// combinations of matrices found by row reduction, 3×4 systems in vector form, commuting with a parameter and AᵀA.
// New second challenges for 3.6 ((AB)ᵀ = BᵀAᵀ checked on 3×3 matrices, and AB ≠ BA) and 3.7 (powers of I + N with
// N³ = 0). Every value is computed from the matrices shown and checked here.
import { q, num, choice, vec, cv } from "./lib.mjs";
import { steps, autoPlan } from "./bank/la.mjs";
import { mul, T } from "./bank/gen3.mjs";
import { M, vt, info, mulv } from "./xk3.mjs";

const S = String.raw;
const must = (ok, msg) => { if (!ok) throw new Error(`hard3: ${msg}`); };
const same = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
const sameM = (A, B) => same(A.flat(), B.flat());
const lin = (cs, Ms) => Ms[0].map((r, i) => r.map((_, j) => Ms.reduce((s, X, k) => s + cs[k] * X[i][j], 0)));
const aug = (A, b) => A.map((r, i) => [...r, b[i]]);
const augS = (A, b, intro) => steps(aug(A, b), autoPlan(aug(A, b)), { intro }).steps;
const prodS = (A, x) => S`${M(A)}${cv(...x)}=${cv(...mulv(A, x))}`;
const I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];

// ---------- 3.1 ----------
const A11 = [[1, 0, 2], [-1, 3, 1], [0, 2, -2]], B11 = [[2, 1, 0], [0, -1, 3], [1, 1, 1]], X11 = lin([1, 3], [A11, B11]);
must(X11[1][2] === 10 && sameM(lin([2, 1], [X11, A11]), lin([3, -3], [X11, B11])), "3.1a");
const C1 = [[[1, 0], [1, 1]], [[0, 1], [1, 0]], [[1, 1], [0, 1]]], D1 = lin([2, -1, 3], C1);
must(sameM(D1, [[5, 2], [1, 5]]), "3.1b");
const A13 = [[1, 2], [0, -1]], B13 = [[1, 0], [3, 1]], C13 = lin([1, -2], [A13, B13]), D13 = lin([2, 1], [A13, B13]);
must(sameM(C13, [[-1, 2], [-6, -3]]) && sameM(D13, [[3, 4], [3, -1]]) && sameM(lin([0.2, -0.4], [D13, C13]), B13), "3.1c");
export const H31 = { qs: [
  q("hard", S`Solve \(2X+A=3(X-B)\) for \(X\), where \(A=${M(A11)}\) and \(B=${M(B11)}\). Give the \((2,3)\) entry of \(X\).`, num(10),
    "Collect X on one side before touching any entry.", [S`\(2X+A=3X-3B\Rightarrow X=A+3B\).`,
      S`\(X=${M(A11)}+3${M(B11)}=${M(X11)}\).`, S`Check entry \((2,3)\): \(2(10)+1=21\) and \(3(10-3)=21\) ✓.`], S`\(10\)`),
  q("hard", S`Find \(a,b,c\) with \(a${M(C1[0])}+b${M(C1[1])}+c${M(C1[2])}=${M(D1)}\). Enter \(c\).`, num(3),
    "Match the four entries: four equations, three unknowns.", [...augS([[1, 0, 1], [0, 1, 1], [1, 1, 0], [1, 0, 1]], [5, 2, 1, 5], S`Entries \((1,1),(1,2),(2,1),(2,2)\) give \([\,\cdot\mid\cdot\,]\)`),
      S`\(a=2\), \(b=-1\), \(c=3\) (the fourth equation repeats the first, so the system is consistent).`,
      S`Check: \(2${M(C1[0])}-${M(C1[1])}+3${M(C1[2])}=${M(D1)}\) ✓.`], S`\(3\)`),
  q("hard", S`\(A-2B=${M(C13)}\) and \(2A+B=${M(D13)}\). Find the \((2,1)\) entry of \(B\).`, num(3),
    "Eliminate A as you would in a 2×2 system of numbers.", [S`Twice the first equation: \(2A-4B=${M(lin([2], [C13]))}\). Subtract it from the second: \(5B=${M(D13)}-${M(lin([2], [C13]))}=${M(lin([5], [B13]))}\).`,
      S`\(B=${M(B13)}\), and \(A=(2A+B-B)/2=${M(A13)}\).`, S`Check: \(A-2B=${M(A13)}-${M(lin([2], [B13]))}=${M(C13)}\) ✓. Entry \((2,1)\) of \(B\) is \(3\).`], S`\(3\)`),
] };

// ---------- 3.2 ----------
const A21 = [[1, 0, 2], [-1, 1, 3]], B21 = [[2, 1], [0, -1], [1, 4]], AB21 = mul(A21, B21);
must(sameM(mul(T(B21), T(A21)), T(AB21)) && AB21[1][0] === 1, "3.2a");
must([-2].every((a) => a * a === 4 && a + 5 === 3) && 2 * 2 !== 2 + 5, "3.2b");
const A23 = [[2, 1, -3], [4, 0, -1], [2, 5, 1]];
must((A23[0][2] - A23[2][0]) / 2 === -2.5, "3.2c");
export const H32 = { qs: [
  q("hard", S`\(A=${M(A21)}\), \(B=${M(B21)}\). Find the \((1,2)\) entry of \(B^TA^T\).`, num(1),
    "BᵀAᵀ = (AB)ᵀ, so its (1,2) entry is the (2,1) entry of AB.", [S`\(B^TA^T=(AB)^T\): entry \((1,2)\) of \(B^TA^T\) is entry \((2,1)\) of \(AB\).`,
      S`\(AB=${M(A21)}${M(B21)}=${M(AB21)}\); entry \((2,1)=(-1)(2)+1(0)+3(1)=1\).`, S`Check: \(B^TA^T=${M(T(B21))}${M(T(A21))}=${M(T(AB21))}\), entry \((1,2)=1\) ✓.`], S`\(1\)`),
  q("hard", S`\(${M([[1, "a^2", 3], [4, 2, "b+1"], ["a+5", "2b", 0]])}\) is symmetric. Find \(a+b\).`, num(-1),
    "Symmetric: entry (i, j) = entry (j, i) for all three pairs.", [S`\((1,2)\) and \((2,1)\): \(a^2=4\), so \(a=2\) or \(a=-2\).`,
      S`\((1,3)\) and \((3,1)\): \(a+5=3\), so \(a=-2\); this rejects \(a=2\) (it gives \(7\ne3\)).`, S`\((2,3)\) and \((3,2)\): \(b+1=2b\), \(b=1\). So \(a+b=-1\).`], S`\(-1\)`),
  q("hard", S`For \(A=${M(A23)}\), find the \((1,3)\) entry of the skew-symmetric part \(K=\tfrac12(A-A^T)\). (Decimal.)`, num(-2.5),
    "K_{13} = (a_{13} − a_{31})/2.", [S`\(A-A^T=${M(A23.map((r, i) => r.map((x, j) => x - A23[j][i])))}\).`,
      S`\(K=\tfrac12(A-A^T)\), entry \((1,3)=\tfrac12(-3-2)=-2.5\).`, S`Check: \(K^T=-K\) (entry \((3,1)=2.5\)) ✓.`], S`\(-2.5\)`),
] };

// ---------- 3.3 ----------
const U31 = [[1, 2, -1], [0, 3, 1], [0, 0, 2]], V31 = [[2, 0, 1], [0, 1, 4], [0, 0, -1]], UV = mul(U31, V31);
must(UV[0][2] === 10 && UV[1][0] === 0 && UV[2][1] === 0, "3.3a");
const A32 = [[1, 2, 0], [-1, 3, 1]], B32 = [[2, 1, 4], [0, -2, 5]];
must(A32.flat().reduce((s, x, i) => s + x * B32.flat()[i], 0) === 3 && mul(T(A32), B32).reduce((s, r, i) => s + r[i], 0) === 3, "3.3b");
const D33 = [[2, 0, 0], [0, -1, 0], [0, 0, 3]], A33 = [[1, 0, 2], [3, 1, 4], [0, 5, 1]];
must(mul(mul(mul(D33, D33), A33), D33)[1][2] === 12, "3.3c");
export const H33 = { qs: [
  q("hard", S`\(U=${M(U31)}\) and \(V=${M(V31)}\) are upper triangular. Find the \((1,3)\) entry of \(UV\).`, num(10),
    "Row 1 of U times column 3 of V.", [S`\((UV)_{13}=1(1)+2(4)+(-1)(-1)=1+8+1=10\).`,
      S`Whole product: \(UV=${M(UV)}\): upper triangular again, with diagonal \(1\cdot2,\ 3\cdot1,\ 2(-1)\).`, S`So the \((1,3)\) entry is \(10\).`], S`\(10\)`),
  q("hard", S`\(A=${M(A32)}\), \(B=${M(B32)}\). Find \(\operatorname{tr}(A^TB)\).`, num(3),
    "tr(AᵀB) is the sum of the products of matching entries.", [S`\(\operatorname{tr}(A^TB)=\sum_j(\text{column } j\text{ of }A)\cdot(\text{column } j\text{ of }B)=\sum_{i,j}a_{ij}b_{ij}\).`,
      S`\(1(2)+2(1)+0(4)+(-1)(0)+3(-2)+1(5)=2+2+0+0-6+5=3\).`, S`Check: \(A^TB=${M(mul(T(A32), B32))}\), trace \(2+(-4)+5=3\) ✓.`], S`\(3\)`),
  q("hard", S`\(D=\operatorname{diag}(2,-1,3)\) and \(A=${M(A33)}\). Find the \((2,3)\) entry of \(D^2AD\).`, num(12),
    "A diagonal matrix on the left scales rows; on the right it scales columns.", [S`\(D^2=\operatorname{diag}(4,1,9)\) scales row \(i\) by \(d_i^2\); \(D\) on the right scales column \(j\) by \(d_j\).`,
      S`\((D^2AD)_{23}=d_2^2\,a_{23}\,d_3=1\cdot4\cdot3=12\).`, S`Check with the full product: \(D^2AD=${M(mul(mul(mul(D33, D33), A33), D33))}\) ✓.`], S`\(12\)`),
] };

// ---------- 3.4 ----------
const A41 = [[1, 1, 1], [0, 1, -1], [2, 0, 1]], v41 = (k) => [1, k, k * k];
must(same(mulv(A41, v41(-2)), [3, -6, 6]) && !same(mulv(A41, v41(1)), [3, -6, 6]), "3.4a");
const A42 = [[1, 2, 0], [0, 1, 1], [2, 3, 1]];
must(same(mulv(A42, [2, 1, -1]), [4, 0, 6]) && info(A42).rank === 3, "3.4b");
must(same([-3 + 4, -6 + 6], [1, 0]) && same([-3 * 3 + 2 * 5, 0 + 2, -3 + 2], [1, 2, -1]), "3.4c");
export const H34 = { qs: [
  q("hard", S`\(A=${M(A41)}\). Find the value of \(k\) with \(A${cv(1, "k", "k^2")}=${cv(3, -6, 6)}\).`, num(-2),
    "Write Ax entry by entry; each entry gives an equation in k.", [S`\(A${cv(1, "k", "k^2")}=${cv("1+k+k^2", "k-k^2", "2+k^2")}\).`,
      S`Entry 1: \(k^2+k-2=0\), \(k=1\) or \(k=-2\). Entry 2 at \(k=1\): \(0\ne-6\), rejected.`, S`\(k=-2\): \((1-2+4,\ -2-4,\ 2+4)=(3,-6,6)\) ✓.`], S`\(-2\)`),
  q("hard", S`Write \(\vec b=(4,0,6)\) as a combination \(x_1\vec a_1+x_2\vec a_2+x_3\vec a_3\) of the columns of \(A=${M(A42)}\). Give \((x_1,x_2,x_3)\).`, vec(2, 1, -1),
    "This is the system Ax = b.", [...augS(A42, [4, 0, 6], S`Reduce \([\,A\mid\vec b\,]\)`),
      S`Check: \(2(1,0,2)+(2,1,3)-(0,1,1)=(4,0,6)\) ✓.`], S`\((2,1,-1)\)`),
  q("hard", S`\(A\) is \(3\times2\) with \(A(1,2)=(3,0,1)\) and \(A(2,3)=(5,1,1)\). Find \(A(1,0)\).`, vec(1, 2, -1),
    "Write (1,0) as a combination of (1,2) and (2,3).", [S`\(a(1,2)+b(2,3)=(1,0)\): \(a+2b=1\), \(2a+3b=0\Rightarrow a=-3\), \(b=2\).`,
      S`\(A(1,0)=-3(3,0,1)+2(5,1,1)=(-9+10,\ 0+2,\ -3+2)=(1,2,-1)\).`, S`This is column 1 of \(A\). (Column 2: \(A(0,1)=2(3,0,1)-(5,1,1)=(1,-1,1)\); check \(A(1,2)=(1+2,\ 2-2,\ -1+2)=(3,0,1)\) ✓.)`], S`\((1,2,-1)\)`),
] };

// ---------- 3.5 ----------
const A51 = [[1, 2, 0, 1], [2, 4, 1, 0], [1, 2, 1, -1]], b51 = [3, 7, 4];
must(same(mulv(A51, [0, 1, 3, 1]), b51) && same(mulv(A51, [3, 0, 1, 0]), b51), "3.5a");
const A52 = (k) => [[1, 1, 1], [1, 3, 2], [2, 4, k]];
must(info(aug(A52(3), [1, 2, 3])).rank === 2 && [2, 4, 0].every((k) => info(A52(k)).rank === 3), "3.5b");
must(same([1 + 3, 1 - 3, 0 + 3], [4, -2, 3]), "3.5c");
export const H35 = { qs: [
  q("hard", S`Solve \(A\vec x=\vec b\) for \(A=${M(A51)}\), \(\vec b=${vt(b51)}\) in vector form, and give the solution with \(x_2=1\), \(x_4=1\).`, vec(0, 1, 3, 1),
    "Reduce [A | b]; x₂ and x₄ are free.", [...augS(A51, b51, S`Reduce \([\,A\mid\vec b\,]\)`),
      S`\(x_2=s\), \(x_4=t\): \(\vec x=(3,0,1,0)+s(-2,1,0,0)+t(-1,0,2,1)\).`, S`\(s=t=1\): \(\vec x=(0,1,3,1)\). Check: \(${prodS(A51, [0, 1, 3, 1])}\) ✓.`], S`\((0,1,3,1)\)`),
  q("hard", S`\(A=${M([[1, 1, 1], [1, 3, 2], [2, 4, "k"]])}\) and \(\vec b=(1,2,3)\). For which \(k\) does \(A\vec x=\vec b\) have infinitely many solutions?`, num(3),
    "Reduce [A | b] with k in place.", [S`\(R_2\to R_2-R_1\): \([\,0\ 2\ 1\mid1\,]\). \(R_3\to R_3-2R_1\): \([\,0\ 2\ k-2\mid1\,]\). \(R_3\to R_3-R_2\): \([\,0\ 0\ k-3\mid0\,]\).`,
      S`If \(k\ne3\): three pivots, one solution. If \(k=3\): a zero row \([\,0\ 0\ 0\mid0\,]\) and a free variable.`, S`So \(k=3\) (and no value of \(k\) makes it inconsistent).`], S`\(3\)`),
  q("hard", S`\(A\) is \(3\times3\) and \(A\vec x=(1,2,3)\) has the two solutions \((1,1,0)\) and \((2,0,1)\). Find a solution with \(x_3=3\).`, vec(4, -2, 3),
    "The difference of two solutions solves Ax = 0.", [S`\(A\big((2,0,1)-(1,1,0)\big)=\vec b-\vec b=\vec 0\), so \(\vec d=(1,-1,1)\) solves \(A\vec x=\vec 0\).`,
      S`Then \((1,1,0)+t(1,-1,1)\) solves \(A\vec x=\vec b\) for every \(t\). \(x_3=t=3\).`, S`\(\vec x=(1,1,0)+3(1,-1,1)=(4,-2,3)\).`], S`\((4,-2,3)\)`),
] };

// ---------- 3.6 ----------
const A61 = [[1, 2, 0], [0, 1, -1], [2, 1, 3]], B61 = [[1, 0, 2], [3, 1, 1], [0, -2, 1]];
must(mul(A61, T(B61))[2][1] === 10, "3.6a");
const A62 = (k) => [[1, 2], [k, 3]], B62 = [[0, 2], [3, 2]];
must(sameM(mul(A62(3), B62), mul(B62, A62(3))) && [0, 1, 2, 4].every((k) => !sameM(mul(A62(k), B62), mul(B62, A62(k)))), "3.6b");
const A63 = [[2, 1, 0], [1, 0, 3], [-1, 2, 1]], B63 = [[1, 1], [0, -1], [2, 2]];
must(same(mul(A63, B63).map((r) => r[1]), [1, 7, -1]), "3.6c");
// the new second challenge
const A6 = [[1, 2, 0], [0, 1, 3], [2, -1, 1]], B6 = [[1, 0, 1], [2, 1, 0], [0, 1, -1]], AB6 = mul(A6, B6), BA6 = mul(B6, A6);
must(sameM(mul(T(B6), T(A6)), T(AB6)) && !sameM(AB6, BA6) && !sameM(mul(T(A6), T(B6)), T(AB6)), "3.6 item");
export const H36 = {
  item: ["The transpose of a product, on 3×3 matrices", S`\(A=${M(A6)}\), \(B=${M(B6)}\). (a) Compute \(AB\) and \(BA\); do they commute? (b) Compute \(B^TA^T\) and compare it with \((AB)^T\). (c) Show that \(A^TB^T\ne(AB)^T\) here, so the order really reverses.`,
    [S`(a) \(AB=${M(A6)}${M(B6)}=${M(AB6)}\) (e.g. entry \((2,3)=0(1)+1(0)+3(-1)=-3\)).`,
      S`\(BA=${M(B6)}${M(A6)}=${M(BA6)}\) (entry \((1,1)=1+0+2=3\ne5\)): \(AB\ne BA\).`,
      S`(b) \(B^TA^T=${M(T(B6))}${M(T(A6))}=${M(mul(T(B6), T(A6)))}\), which is \(${M(AB6)}^T=(AB)^T\) ✓.`,
      S`(c) \(A^TB^T=${M(T(A6))}${M(T(B6))}=${M(mul(T(A6), T(B6)))}=(BA)^T\), not \((AB)^T\) (entry \((1,1)\): \(3\ne5\)).`],
    S`\(AB\ne BA\); \(B^TA^T=(AB)^T\) while \(A^TB^T=(BA)^T\)`],
  qs: [
    q("hard", S`\(A=${M(A61)}\), \(B=${M(B61)}\). Find the \((3,2)\) entry of \(AB^T\).`, num(10),
      "Column 2 of Bᵀ is row 2 of B.", [S`\((AB^T)_{32}=(\text{row 3 of }A)\cdot(\text{column 2 of }B^T)=(\text{row 3 of }A)\cdot(\text{row 2 of }B)\).`,
        S`\((2,1,3)\cdot(3,1,1)=6+1+3=10\).`, S`Check: \(AB^T=${M(mul(A61, T(B61)))}\) ✓.`], S`\(10\)`),
    q("hard", S`For which \(k\) do \(A=${M([[1, 2], ["k", 3]])}\) and \(B=${M(B62)}\) commute?`, num(3),
      "Compute AB and BA with k in place and compare all four entries.", [S`\(AB=${M([[6, 6], [9, "2k+6"]])}\), \(BA=${M([["2k", 6], ["2k+3", 12]])}\).`,
        S`\((1,1)\): \(2k=6\); \((2,1)\): \(2k+3=9\); \((2,2)\): \(2k+6=12\). All give \(k=3\).`, S`Check \(k=3\): \(AB=BA=${M(mul(A62(3), B62))}\) ✓.`], S`\(3\)`),
    q("hard", S`\(A=${M(A63)}\), \(B=${M(B63)}\). Find column 2 of \(AB\).`, vec(1, 7, -1),
      "Column j of AB is A times column j of B.", [S`Column 2 of \(B\) is \((1,-1,2)\).`,
        S`\(${prodS(A63, [1, -1, 2])}\).`, S`Check one entry by rows: \((AB)_{22}=(1,0,3)\cdot(1,-1,2)=1+0+6=7\) ✓.`], S`\((1,7,-1)\)`),
  ] };

// ---------- 3.7 ----------
const A71 = [[3, 2], [0, 1]], B71 = [[0, 1], [1, 0]];
const lhs = mul(lin([1, 1], [A71, B71]), lin([1, 1], [A71, B71])), rhs = lin([1, 2, 1], [mul(A71, A71), mul(A71, B71), mul(B71, B71)]);
must(lin([1, -1], [lhs, rhs])[0][0] === -2 && sameM(lin([1, -1], [lhs, rhs]), lin([1, -1], [mul(B71, A71), mul(A71, B71)])), "3.7a");
const A72 = [[1, 2, 0], [-1, 1, 3], [2, 0, 1]];
must(mul(T(A72), A72)[1][2] === 3, "3.7b");
must([0, 1].every((a) => a * a === a) && !sameM(mul([[0, 1], [0, 0]], [[0, 1], [0, 0]]), [[0, 1], [0, 0]]) && sameM(mul([[1, 1], [0, 0]], [[1, 1], [0, 0]]), [[1, 1], [0, 0]]), "3.7c");
// the new second challenge: powers of I + N
const N7 = [[0, 1, 2], [0, 0, 3], [0, 0, 0]], A7 = lin([1, 1], [I3, N7]), N2 = mul(N7, N7);
must(sameM(N2, [[0, 0, 3], [0, 0, 0], [0, 0, 0]]) && mul(N2, N7).flat().every((x) => x === 0), "3.7 N");
const powF = (n) => lin([1, n, (n * (n - 1)) / 2], [I3, N7, N2]);
let P = I3; for (let n = 1; n <= 6; n++) { P = mul(P, A7); must(sameM(P, powF(n)), `3.7 power ${n}`); }
export const H37 = {
  item: ["Powers of I + N when N³ = 0", S`\(A=${M(A7)}=I+N\) with \(N=${M(N7)}\). (a) Compute \(N^2\) and \(N^3\). (b) Explain why \(A^n=I+nN+\tfrac{n(n-1)}2N^2\). (c) Find \(A^{10}\) and check the formula for \(n=2\) by multiplying.`,
    [S`(a) \(N^2=${M(N7)}${M(N7)}=${M(N2)}\), \(N^3=N^2N=${M([[0, 0, 0], [0, 0, 0], [0, 0, 0]])}\).`,
      S`(b) \(I\) commutes with \(N\), so the binomial expansion is valid: \((I+N)^n=I+nN+\binom n2N^2+\binom n3N^3+\cdots\), and every term from \(N^3\) on is zero.`,
      S`(c) \(A^{10}=I+10N+45N^2=${M(I3)}+${M(lin([10], [N7]))}+${M(lin([45], [N2]))}=${M(powF(10))}\).`,
      S`Check \(n=2\): \(A^2=${M(A7)}${M(A7)}=${M(mul(A7, A7))}\), and \(I+2N+N^2=${M(powF(2))}\) ✓.`],
    S`\(N^3=0\), \(A^n=I+nN+\tfrac{n(n-1)}2N^2\), \(A^{10}=${M(powF(10))}\)`],
  qs: [
    q("hard", S`\(A=${M(A71)}\), \(B=${M(B71)}\). Find the \((1,1)\) entry of \((A+B)^2-(A^2+2AB+B^2)\).`, num(-2),
      "Expand (A+B)² = A² + AB + BA + B² without assuming AB = BA.", [S`\((A+B)^2-(A^2+2AB+B^2)=BA-AB\).`,
        S`\(AB=${M(mul(A71, B71))}\), \(BA=${M(mul(B71, A71))}\), so \(BA-AB=${M(lin([1, -1], [mul(B71, A71), mul(A71, B71)]))}\).`, S`Entry \((1,1)=0-2=-2\).`], S`\(-2\)`),
    q("hard", S`\(A=${M(A72)}\). Find the \((2,3)\) entry of \(A^TA\).`, num(3),
      "(AᵀA)_{ij} is column i of A dotted with column j of A.", [S`Column 2 of \(A\) is \((2,1,0)\), column 3 is \((0,3,1)\).`,
        S`\((A^TA)_{23}=(2,1,0)\cdot(0,3,1)=0+3+0=3\).`, S`Check: \(A^TA=${M(mul(T(A72), A72))}\), symmetric, entry \((3,2)=3\) too ✓.`], S`\(3\)`),
    q("hard", S`Find the value of \(a\) for which \(A=${M([["a", 1], [0, 0]])}\) satisfies \(A^2=A\).`, num(1),
      "Compute A² with a in place and compare all entries.", [S`\(A^2=${M([["a^2", "a"], [0, 0]])}\).`,
        S`\((1,1)\): \(a^2=a\Rightarrow a=0\) or \(a=1\). \((1,2)\): \(a=1\); this rejects \(a=0\) (then \(A^2=0\ne A\)).`, S`\(a=1\): \(A^2=${M([[1, 1], [0, 0]])}=A\) ✓.`], S`\(1\)`),
  ] };
